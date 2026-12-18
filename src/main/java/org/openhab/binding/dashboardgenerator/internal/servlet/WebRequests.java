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

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.Locale;

import org.eclipse.jdt.annotation.NonNullByDefault;
import org.eclipse.jdt.annotation.Nullable;

/**
 * The {@link WebRequests} serve the files of the generator page, which are inside the JAR under {@code /web}.
 * The page only reads and writes through the REST API of openHAB, with the login of the administrator who opened it,
 * so nothing here is secret and nothing changes in openHAB.
 * <p>
 * The answers do not depend on a servlet API: openHAB up to 5.2 serves them with {@code javax.servlet}, openHAB 5.3
 * and later with {@code jakarta.servlet}. A small servlet for each API passes the requests on to this class.
 *
 * @author Pierrecinema - Initial contribution
 */
@NonNullByDefault
public class WebRequests {

    static final int NOT_FOUND = 404;

    private static final String ROOT = "/web/";

    /**
     * One request and its answer, independent of the servlet API.
     */
    public interface Exchange {
        @Nullable
        String pathInfo();

        @Nullable
        String parameter(String name);

        @Nullable
        String queryString();

        String requestUri();

        void sendError(int status, @Nullable String message) throws IOException;

        void sendRedirect(String location) throws IOException;

        void contentType(String contentType);

        void header(String name, String value);

        void contentLength(long length);

        OutputStream body() throws IOException;
    }

    public void handle(Exchange exchange) throws IOException {
        String path = exchange.pathInfo();
        if (path == null) {
            // Relative addresses of the page need a trailing slash
            exchange.sendRedirect(exchange.requestUri() + "/");
            return;
        }
        if (path.equals("/") || path.isEmpty()) {
            path = "/index.html";
        }
        // Only plain file names in sub folders of /web, no way out of it
        if (path.contains("..") || path.contains("\\") || path.contains("//")) {
            exchange.sendError(NOT_FOUND, null);
            return;
        }
        try (InputStream in = WebRequests.class.getResourceAsStream(ROOT + path.substring(1))) {
            if (in == null) {
                exchange.sendError(NOT_FOUND, null);
                return;
            }
            byte[] bytes = in.readAllBytes();
            exchange.contentType(contentType(path));
            exchange.header("Cache-Control", path.endsWith(".html") ? "no-store" : "public, max-age=3600");
            exchange.contentLength(bytes.length);
            exchange.body().write(bytes);
        }
    }

    private static String contentType(String path) {
        String p = path.toLowerCase(Locale.ROOT);
        if (p.endsWith(".html")) {
            return "text/html; charset=UTF-8";
        } else if (p.endsWith(".json")) {
            return "application/json; charset=UTF-8";
        } else if (p.endsWith(".js")) {
            return "text/javascript; charset=UTF-8";
        } else if (p.endsWith(".css")) {
            return "text/css; charset=UTF-8";
        } else if (p.endsWith(".svg")) {
            return "image/svg+xml";
        } else if (p.endsWith(".png")) {
            return "image/png";
        }
        return "application/octet-stream";
    }
}
