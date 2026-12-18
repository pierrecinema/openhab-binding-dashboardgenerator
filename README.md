# Dashboard Generator Binding (openHAB 5)

Build modular Main UI dashboards by clicking together layouts from small preview images.
Everything is inside the binding JAR: nothing else to download or install, and no API token is needed.
The page uses the login of the administrator who opened it, the same way Main UI does.

## Use

1. Install the binding (JAR in `addons`, or from the Marketplace) and add the thing **Dashboard Generator**.
2. Open the address shown in its channel **Generator Page**, for example `http://openhab:8080/dashboardgenerator/`, while logged in as administrator.
3. Click a layout, choose device and look, check the rooms and items, press **Seite in openHAB erstellen**.

Status: version 0.1.0, first test version. See [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md).

## Example dashboards

Dashboards built with the same style (these screens are not inside the JAR).
The home page follows the layout **19 Foto-Kacheln**, the room pages follow the layout **4 Raumseite**.

### Home (layout 19, Foto-Kacheln)

![Home](docs/screenshots/zuhause.webp)

### Living room (layout 4, Raumseite)

![Living room](docs/screenshots/wohnzimmer.webp)

### Kitchen (layout 4, Raumseite)

![Kitchen](docs/screenshots/kueche.png)

### Bedroom (layout 4, Raumseite)

![Bedroom](docs/screenshots/pidi.webp)

### Office (layout 4, Raumseite)

![Office](docs/screenshots/buero.png)

### Bathroom (layout 4, Raumseite)

![Bathroom](docs/screenshots/wc-bad.png)
