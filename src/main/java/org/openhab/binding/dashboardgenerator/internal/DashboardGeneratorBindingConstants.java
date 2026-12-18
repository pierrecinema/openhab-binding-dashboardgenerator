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

import java.util.Set;

import org.eclipse.jdt.annotation.NonNullByDefault;
import org.openhab.core.thing.ThingTypeUID;

/**
 * The {@link DashboardGeneratorBindingConstants} class defines common constants, which are
 * used across the whole binding.
 *
 * @author Pierrecinema - Initial contribution
 */
@NonNullByDefault
public class DashboardGeneratorBindingConstants {

    public static final String BINDING_ID = "dashboardgenerator";

    public static final ThingTypeUID THING_TYPE_GENERATOR = new ThingTypeUID(BINDING_ID, "generator");
    public static final Set<ThingTypeUID> SUPPORTED_THING_TYPES = Set.of(THING_TYPE_GENERATOR);

    public static final String CHANNEL_PAGE_URL = "pageUrl";

    /** Path of the servlet serving the generator page. */
    public static final String SERVLET_PATH = "/dashboardgenerator";
}
