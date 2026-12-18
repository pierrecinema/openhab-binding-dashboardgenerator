/*
 * Copyright (c) 2010-2026 Contributors to the openHAB project
 *
 * See the NOTICE file(s) distributed with this work for additional
 * information.
 *
 * This program and the accompanying materials are made available under the
 * terms of the Eclipse Public License 2.0 which is available at
 * http://www.eclipse.org/legal/epl-2.0
 *
 * SPDX-License-Identifier: EPL-2.0
 */
package org.openhab.binding.dashboardgenerator.internal.servlet;

import static org.junit.jupiter.api.Assertions.*;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.Map;

import org.eclipse.jdt.annotation.NonNullByDefault;
import org.eclipse.jdt.annotation.Nullable;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import com.sun.net.httpserver.HttpServer;

/**
 * Tests for {@link WebRequests}.
 *
 * @author Pierrecinema - Initial contribution
 */
@NonNullByDefault
class WebRequestsTest {

    @TempDir
    @NonNullByDefault({})
    Path folder;

    private @NonNullByDefault({}) HttpServer openhab;
    private @NonNullByDefault({}) WebRequests requests;

    @BeforeEach
    void setUp() throws IOException {
        openhab = HttpServer.create(new InetSocketAddress(InetAddress.getLoopbackAddress(), 0), 0);
        openhab.createContext("/rest/inbox", exchange -> {
            boolean admin = "Bearer admin".equals(exchange.getRequestHeaders().getFirst("Authorization"));
            exchange.sendResponseHeaders(admin ? 200 : 403, -1);
            exchange.close();
        });
        openhab.start();
        requests = new WebRequests(new ImageStore(folder.resolve("dashboardgenerator")));
    }

    @AfterEach
    void tearDown() {
        openhab.stop(0);
    }

    @Test
    void pageAndLayoutsAreServedFromTheJar() throws IOException {
        FakeExchange page = get("/");
        assertEquals(200, page.status);
        assertEquals("text/html; charset=UTF-8", page.contentType);
        assertTrue(page.text().contains("Dashboard Generator"));

        FakeExchange layouts = get("/layouts.json");
        assertEquals("application/json; charset=UTF-8", layouts.contentType);
        assertEquals("image/png", get("/previews/ruhe.png").contentType);
    }

    @Test
    void addressWithoutSlashIsRedirected() throws IOException {
        FakeExchange exchange = get(null);
        assertEquals(302, exchange.status);
        assertEquals("/dashboardgenerator/", exchange.redirect);
    }

    @Test
    void unknownFilesAndWaysOutAreNotFound() throws IOException {
        assertEquals(404, get("/nothing.html").status);
        assertEquals(404, get("/../index.html").status);
        assertEquals(404, get("/previews//ruhe.png").status);
    }

    @Test
    void uploadNeedsPostAndAdministrator() throws IOException {
        assertEquals(405, get("/upload").status);

        FakeExchange withoutLogin = upload(ImageStoreTest.JPEG, null);
        assertEquals(403, withoutLogin.status);
        assertEquals("{\"error\":\"forbidden\"}", withoutLogin.text());
        assertEquals(403, upload(ImageStoreTest.JPEG, "Bearer someone").status);
        assertFalse(Files.exists(folder.resolve("dashboardgenerator/wohnzimmer.jpg")));
    }

    @Test
    void administratorCanUploadAPhoto() throws IOException {
        FakeExchange done = upload(ImageStoreTest.JPEG, "Bearer admin");
        assertEquals(200, done.status);
        assertEquals("{\"url\":\"/static/dashboardgenerator/wohnzimmer.jpg\"}", done.text());
        assertTrue(Files.exists(folder.resolve("dashboardgenerator/wohnzimmer.jpg")));
    }

    @Test
    void otherFilesAndHugeFilesAreRefused() throws IOException {
        assertEquals(415, upload("<html></html>".getBytes(StandardCharsets.UTF_8), "Bearer admin").status);
        assertEquals(413, upload(new byte[ImageStore.MAX_BYTES + 1], "Bearer admin").status);
    }

    private FakeExchange get(@Nullable String pathInfo) throws IOException {
        FakeExchange exchange = new FakeExchange("GET", pathInfo, new byte[0], null);
        requests.handle(exchange);
        return exchange;
    }

    private FakeExchange upload(byte[] body, @Nullable String authorization) throws IOException {
        FakeExchange exchange = new FakeExchange("POST", "/upload", body, authorization);
        requests.handle(exchange);
        return exchange;
    }

    private class FakeExchange implements WebRequests.Exchange {
        private final String method;
        private final @Nullable String pathInfo;
        private final byte[] body;
        private final @Nullable String authorization;
        private final ByteArrayOutputStream out = new ByteArrayOutputStream();
        final Map<String, String> headers = new HashMap<>();
        int status = 200;
        @Nullable
        String contentType;
        @Nullable
        String redirect;

        FakeExchange(String method, @Nullable String pathInfo, byte[] body, @Nullable String authorization) {
            this.method = method;
            this.pathInfo = pathInfo;
            this.body = body;
            this.authorization = authorization;
        }

        String text() {
            return out.toString(StandardCharsets.UTF_8);
        }

        @Override
        public @Nullable String pathInfo() {
            return pathInfo;
        }

        @Override
        public @Nullable String parameter(String name) {
            return "name".equals(name) ? "Wohnzimmer" : null;
        }

        @Override
        public @Nullable String queryString() {
            return null;
        }

        @Override
        public String requestUri() {
            return "/dashboardgenerator" + (pathInfo != null ? pathInfo : "");
        }

        @Override
        public void sendError(int status, @Nullable String message) {
            this.status = status;
        }

        @Override
        public void sendRedirect(String location) {
            this.status = 302;
            this.redirect = location;
        }

        @Override
        public void contentType(String contentType) {
            this.contentType = contentType;
        }

        @Override
        public void header(String name, String value) {
            headers.put(name, value);
        }

        @Override
        public void contentLength(long length) {
        }

        @Override
        public OutputStream body() {
            return out;
        }

        @Override
        public String method() {
            return method;
        }

        @Override
        public @Nullable String requestHeader(String name) {
            return "Authorization".equals(name) ? authorization : null;
        }

        @Override
        public InputStream requestBody() {
            return new ByteArrayInputStream(body);
        }

        @Override
        public void status(int status) {
            this.status = status;
        }

        @Override
        public int localPort() {
            return openhab.getAddress().getPort();
        }
    }
}
