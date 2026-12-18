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

import java.io.IOException;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.nio.file.Files;
import java.nio.file.Path;

import org.eclipse.jdt.annotation.NonNullByDefault;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import com.sun.net.httpserver.HttpServer;

/**
 * Tests for {@link ImageStore}.
 *
 * @author Pierrecinema - Initial contribution
 */
@NonNullByDefault
class ImageStoreTest {

    static final byte[] JPEG = image(0xFF, 0xD8, 0xFF, 0xE0);
    static final byte[] PNG = image(0x89, 'P', 'N', 'G');

    @TempDir
    @NonNullByDefault({})
    Path folder;

    private @NonNullByDefault({}) HttpServer openhab;

    @BeforeEach
    void startFakeOpenhab() throws IOException {
        // Answers like openHAB: only the administrator token may read the inbox
        openhab = HttpServer.create(new InetSocketAddress(InetAddress.getLoopbackAddress(), 0), 0);
        openhab.createContext("/rest/inbox", exchange -> {
            boolean admin = "Bearer admin".equals(exchange.getRequestHeaders().getFirst("Authorization"));
            exchange.sendResponseHeaders(admin ? 200 : 403, -1);
            exchange.close();
        });
        openhab.start();
    }

    @AfterEach
    void stopFakeOpenhab() {
        openhab.stop(0);
    }

    @Test
    void namesAreReducedToLettersAndDigits() {
        assertEquals("wohnzimmer", ImageStore.cleanName("Wohnzimmer"));
        assertEquals("k-che-1", ImageStore.cleanName("  Küche 1! "));
        assertEquals("bild", ImageStore.cleanName(null));
        assertEquals("bild", ImageStore.cleanName("../.."));
        assertEquals(40, ImageStore.cleanName("a".repeat(100)).length());
    }

    @Test
    void imagesAreRecognisedByTheirContent() {
        assertEquals("jpg", ImageStore.extensionOf(JPEG));
        assertEquals("png", ImageStore.extensionOf(PNG));
        assertEquals("webp", ImageStore.extensionOf(image('R', 'I', 'F', 'F', 0, 0, 0, 0, 'W', 'E', 'B', 'P')));
        assertNull(ImageStore.extensionOf("<html>not an image at all</html>".getBytes()));
        assertNull(ImageStore.extensionOf(new byte[0]));
    }

    @Test
    void photoIsSavedAndReplacesAnOlderOneOfTheSameName() throws IOException {
        ImageStore store = new ImageStore(folder.resolve("dashboardgenerator"));
        assertEquals("/static/dashboardgenerator/wohnzimmer.png", store.store("Wohnzimmer", PNG));
        assertTrue(Files.exists(folder.resolve("dashboardgenerator/wohnzimmer.png")));

        assertEquals("/static/dashboardgenerator/wohnzimmer.jpg", store.store("Wohnzimmer", JPEG));
        assertTrue(Files.exists(folder.resolve("dashboardgenerator/wohnzimmer.jpg")));
        assertFalse(Files.exists(folder.resolve("dashboardgenerator/wohnzimmer.png")), "old photo is replaced");
    }

    @Test
    void otherFilesAreRefused() {
        ImageStore store = new ImageStore(folder);
        assertThrows(IllegalArgumentException.class, () -> store.store("x", "<script>".getBytes()));
    }

    @Test
    void folderIsCreated() {
        Path target = folder.resolve("conf/html/dashboardgenerator");
        new ImageStore(target).ensureFolder();
        assertTrue(Files.isDirectory(target));
    }

    @Test
    void onlyTheAdministratorTokenPasses() {
        ImageStore store = new ImageStore(folder);
        int port = openhab.getAddress().getPort();
        assertTrue(store.isAdmin("Bearer admin", port));
        assertFalse(store.isAdmin("Bearer someone", port));
        assertFalse(store.isAdmin("Basic admin", port));
        assertFalse(store.isAdmin("Bearer admin\r\nX-Evil: 1", port));
        assertFalse(store.isAdmin(null, port));
    }

    static byte[] image(int... head) {
        byte[] bytes = new byte[64];
        for (int i = 0; i < head.length; i++) {
            bytes[i] = (byte) head[i];
        }
        return bytes;
    }
}
