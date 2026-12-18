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
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.util.List;
import java.util.Locale;
import java.util.function.IntSupplier;

import org.eclipse.jdt.annotation.NonNullByDefault;
import org.eclipse.jdt.annotation.Nullable;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * The {@link ImageStore} keeps the photos that are uploaded for photo tiles in the folder
 * {@code conf/html/dashboardgenerator}, which openHAB serves at {@code /static/dashboardgenerator/}.
 * <p>
 * Only an administrator may upload. The login is checked by asking openHAB itself: the request is repeated with the
 * same token against a REST address that only administrators may read.
 *
 * @author Pierrecinema - Initial contribution
 */
@NonNullByDefault
public class ImageStore {

    /** Largest accepted upload in bytes. The page shrinks photos before it sends them. */
    public static final int MAX_BYTES = 6 * 1024 * 1024;

    static final String URL_PREFIX = "/static/dashboardgenerator/";

    private static final String ADMIN_ONLY_PATH = "/rest/inbox";
    private static final int MAX_NAME = 40;
    private static final List<String> EXTENSIONS = List.of("jpg", "png", "webp");

    private final Logger logger = LoggerFactory.getLogger(ImageStore.class);
    private final Path folder;
    private final IntSupplier httpPort;
    private final HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(3)).build();

    public ImageStore(Path folder, IntSupplier httpPort) {
        this.folder = folder;
        this.httpPort = httpPort;
    }

    /** Creates the folder, so that it exists before the first upload. */
    public void ensureFolder() {
        try {
            Files.createDirectories(folder);
            logger.debug("Folder for photos: {}", folder);
        } catch (IOException e) {
            logger.warn("Cannot create the photo folder {}: {}", folder, e.getMessage());
        }
    }

    /** Returns true if openHAB accepts the token as administrator. */
    public boolean isAdmin(@Nullable String authorization) {
        if (authorization == null || !authorization.startsWith("Bearer ") || authorization.length() > 4096
                || authorization.indexOf('\n') >= 0 || authorization.indexOf('\r') >= 0) {
            return false;
        }
        try {
            HttpRequest request = HttpRequest
                    .newBuilder(URI.create("http://127.0.0.1:" + httpPort.getAsInt() + ADMIN_ONLY_PATH))
                    .timeout(Duration.ofSeconds(5)).header("Authorization", authorization).GET().build();
            return client.send(request, HttpResponse.BodyHandlers.discarding()).statusCode() == 200;
        } catch (IOException | IllegalArgumentException e) {
            logger.debug("Cannot check the login: {}", e.getMessage());
            return false;
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return false;
        }
    }

    /**
     * Saves a photo and returns its address below {@code /static}.
     *
     * @param rawName name chosen by the page, reduced here to letters, digits and dashes
     * @param data the image, only JPEG, PNG and WebP are accepted, recognised by their content
     * @throws IllegalArgumentException if the data is not an accepted image
     * @throws IOException if the file cannot be written
     */
    public String store(@Nullable String rawName, byte[] data) throws IOException {
        String extension = extensionOf(data);
        if (extension == null) {
            throw new IllegalArgumentException("not an accepted image");
        }
        String name = cleanName(rawName);
        Files.createDirectories(folder);
        for (String other : EXTENSIONS) {
            Files.deleteIfExists(folder.resolve(name + "." + other));
        }
        Path target = folder.resolve(name + "." + extension);
        Files.write(target, data);
        logger.info("Photo saved: {}", target);
        return URL_PREFIX + name + "." + extension;
    }

    static String cleanName(@Nullable String rawName) {
        String name = (rawName == null ? "" : rawName).toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-+|-+$", "");
        if (name.length() > MAX_NAME) {
            name = name.substring(0, MAX_NAME);
        }
        return name.isEmpty() ? "bild" : name;
    }

    static @Nullable String extensionOf(byte[] d) {
        if (d.length > 12 && (d[0] & 0xFF) == 0xFF && (d[1] & 0xFF) == 0xD8 && (d[2] & 0xFF) == 0xFF) {
            return "jpg";
        }
        if (d.length > 12 && (d[0] & 0xFF) == 0x89 && d[1] == 'P' && d[2] == 'N' && d[3] == 'G') {
            return "png";
        }
        if (d.length > 12 && d[0] == 'R' && d[1] == 'I' && d[2] == 'F' && d[3] == 'F' && d[8] == 'W' && d[9] == 'E'
                && d[10] == 'B' && d[11] == 'P') {
            return "webp";
        }
        return null;
    }
}
