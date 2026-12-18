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
package org.openhab.binding.dashboardgenerator.internal.handler;

import static org.openhab.binding.dashboardgenerator.internal.DashboardGeneratorBindingConstants.CHANNEL_PAGE_URL;

import java.util.function.Supplier;

import org.eclipse.jdt.annotation.NonNullByDefault;
import org.openhab.core.library.types.StringType;
import org.openhab.core.thing.ChannelUID;
import org.openhab.core.thing.Thing;
import org.openhab.core.thing.ThingStatus;
import org.openhab.core.thing.binding.BaseThingHandler;
import org.openhab.core.types.Command;
import org.openhab.core.types.RefreshType;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * The {@link GeneratorHandler} shows the address of the generator page. The page itself runs in the browser and is
 * served by the binding; the handler has nothing to configure.
 *
 * @author Pierrecinema - Initial contribution
 */
@NonNullByDefault
public class GeneratorHandler extends BaseThingHandler {

    private static final String PROPERTY_PAGE_URL = "pageUrl";

    private final Logger logger = LoggerFactory.getLogger(GeneratorHandler.class);
    private final Supplier<String> pageUrl;

    public GeneratorHandler(Thing thing, Supplier<String> pageUrl) {
        super(thing);
        this.pageUrl = pageUrl;
    }

    @Override
    public void initialize() {
        String url = pageUrl.get();
        updateProperty(PROPERTY_PAGE_URL, url);
        updateStatus(ThingStatus.ONLINE);
        publishUrl();
        logger.info("Dashboard Generator page: {}", url);
    }

    @Override
    public void handleCommand(ChannelUID channelUID, Command command) {
        if (command instanceof RefreshType) {
            publishUrl();
        }
    }

    private void publishUrl() {
        updateState(CHANNEL_PAGE_URL, new StringType(pageUrl.get()));
    }
}
