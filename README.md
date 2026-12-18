# Dashboard Generator Binding (openHAB 5)

Build modular Main UI dashboards by clicking together layouts from small preview images.
Everything is inside the binding JAR: nothing else to download or install, and no API token is needed.
The page uses the login of the administrator who opened it, the same way Main UI does.

## Use

1. Install the binding (JAR in `addons`, or from the Marketplace) and add the thing **Dashboard Generator**.
2. Open the address shown in its channel **Generator Page**, for example `http://openhab:8080/dashboardgenerator/`, while logged in as administrator.
3. Click a layout, choose device and look, check the rooms and items, press **Seite in openHAB erstellen**.

Status: version 0.1.0, first test version. See [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md).
