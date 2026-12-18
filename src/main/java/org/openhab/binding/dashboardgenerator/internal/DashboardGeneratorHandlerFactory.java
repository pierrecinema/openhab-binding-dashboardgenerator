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
package org.openhab.binding.dashboardgenerator.internal;

import static org.openhab.binding.dashboardgenerator.internal.DashboardGeneratorBindingConstants.*;

import java.nio.file.Paths;

import org.eclipse.jdt.annotation.NonNullByDefault;
import org.eclipse.jdt.annotation.Nullable;
import org.openhab.binding.dashboardgenerator.internal.handler.GeneratorHandler;
import org.openhab.binding.dashboardgenerator.internal.servlet.ServletPublisher;
import org.openhab.binding.dashboardgenerator.internal.servlet.ImageStore;
import org.openhab.binding.dashboardgenerator.internal.servlet.WebRequests;
import org.openhab.core.OpenHAB;
import org.openhab.core.net.HttpServiceUtil;
import org.openhab.core.net.NetworkAddressService;
import org.openhab.core.thing.Thing;
import org.openhab.core.thing.ThingTypeUID;
import org.openhab.core.thing.binding.BaseThingHandlerFactory;
import org.openhab.core.thing.binding.ThingHandler;
import org.openhab.core.thing.binding.ThingHandlerFactory;
import org.osgi.framework.BundleContext;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Deactivate;
import org.osgi.service.component.annotations.Reference;

/**
 * The {@link DashboardGeneratorHandlerFactory} creates the generator thing and publishes the generator page
 * over HTTP.
 *
 * @author Pierrecinema - Initial contribution
 */
@NonNullByDefault
@Component(configurationPid = "binding.dashboardgenerator", service = ThingHandlerFactory.class)
public class DashboardGeneratorHandlerFactory extends BaseThingHandlerFactory {

    private static final int DEFAULT_PORT = 8080;

    private final NetworkAddressService networkAddressService;
    private final ServletPublisher publisher;
    private final BundleContext context;

    @Activate
    public DashboardGeneratorHandlerFactory(BundleContext bundleContext,
            @Reference NetworkAddressService networkAddressService) {
        this.context = bundleContext;
        this.networkAddressService = networkAddressService;
        ImageStore images = new ImageStore(Paths.get(OpenHAB.getConfigFolder(), "html", "dashboardgenerator"),
                () -> HttpServiceUtil.getHttpServicePort(bundleContext));
        images.ensureFolder();
        this.publisher = new ServletPublisher(bundleContext, new WebRequests(images), SERVLET_PATH);
        publisher.start();
    }

    @Deactivate
    public void deactivate() {
        publisher.stop();
    }

    @Override
    public boolean supportsThingType(ThingTypeUID thingTypeUID) {
        return SUPPORTED_THING_TYPES.contains(thingTypeUID);
    }

    @Override
    protected @Nullable ThingHandler createHandler(Thing thing) {
        if (THING_TYPE_GENERATOR.equals(thing.getThingTypeUID())) {
            return new GeneratorHandler(thing, this::pageUrl);
        }
        return null;
    }

    /** Returns http://&lt;home network address&gt;:&lt;HTTP port&gt;/dashboardgenerator/ of this openHAB instance. */
    private String pageUrl() {
        String host = HostAddress.find(networkAddressService.getPrimaryIpv4HostAddress());
        int port = HttpServiceUtil.getHttpServicePort(context);
        return "http://" + host + ":" + (port > 0 ? port : DEFAULT_PORT) + SERVLET_PATH + "/";
    }
}
