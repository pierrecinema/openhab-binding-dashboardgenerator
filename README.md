# Dashboard Generator Binding [5.0.0.0;6.0.0.0)

Build modular Main UI dashboards by clicking together layouts from small preview images.
Everything is inside the binding JAR: nothing else to download or install, and no API token is needed.
The page uses the login of the administrator who opened it, the same way Main UI does.

## Use

1. Install the binding (JAR in `addons`, or from the Marketplace) and add the thing **Dashboard Generator**.
2. Open the address shown in its channel **Generator Page**, for example `http://openhab:8080/dashboardgenerator/`, while logged in as administrator.
3. Go through the five steps below. Nothing is created in openHAB until the last one.

Status: version 0.7.2. See [docs/SPEZIFIKATION.md](docs/SPEZIFIKATION.md).

### 1. Choose a layout

Pick one of the 22 layouts. Every layout shows a preview image. An existing generated dashboard can be loaded from the list on top and changed.

<img src="docs/screenshots/schritt-1.png" width="480" alt="Step 1: choose a layout">

### 2. Settings

Choose the device (all devices, tablet only, phone only, browser only), the look (as in the layout, light, dark, automatic), one tile color and one page color for everything (ready-made colors, brushed metal looks or your own), the number of tiles per row in landscape, icons, the menu entry and the greeting name and page name.

<img src="docs/screenshots/schritt-2.png" width="480" alt="Step 2: settings">

### 3. Rooms and modules

The rooms come from the semantic model of openHAB. Tick the rooms you want, rename them, choose the items of each room from a dropdown with search, add a temperature item and a thermostat, give each room its own color, or add rooms that are missing in your model.

<img src="docs/screenshots/schritt-3.png" width="480" alt="Step 3: rooms and modules">

Further down in step 3: scenes (switches that send a command), own tiles that show any item value, own widgets from your widget library, media devices, the security tile with open windows and doors, thermostat presets, header buttons, an alarm item and the outside temperature item.

<img src="docs/screenshots/schritt-4.png" width="480" alt="Step 3: scenes, tiles, widgets and header">

### 4. Preview

The preview shows the dashboard with your tiles, items and pages, built the same way as the real page: the start page and one page per room, for phone, tablet and landscape. Click a tile to see its room page. Confirm the preview before you continue.

<img src="docs/screenshots/schritt-5.png" width="480" alt="Step 4: preview">

### 5. Create

Press **Seite in openHAB erstellen**. The page is created directly in openHAB, with the login of the administrator. An existing page is only replaced after you confirm.

<img src="docs/screenshots/schritt-6.png" width="480" alt="Step 5: create">

## Several items per room

In step 3 every room has a dropdown with a search field: tick all items that belong to the room. The generator creates one page per room with a switch or display for each item, and the room tile opens it.

## Own widgets

In step 3 you can add widgets from your own openHAB widget library. Pick a widget, fill in its fields and choose whether it takes a full row or one tile.

## Colors

Each layout brings the colors of its design. In step 2 you can set one tile color and a page color for everything, in step 3 you can color every tile on its own: pick a ready-made color or your own.

## Room pages

Every room gets its own page with sections for light, climate, sensors and media, built from the items of the semantic model. Lights glow when on, open windows turn orange, and a thermostat with plus, minus and presets appears when the room has a target temperature item. The start page can have a header bar with greeting, date, alarm and outside temperature.

## Media, security and metal looks

Media devices get on/off, volume, play/pause and an optional remote control popup. The security tile lists open windows and doors. Besides colors, every tile can have a brushed metal look (aluminium, silver, stainless steel, titanium, gold, rose gold, brass, copper). Dashboards made with the generator can be loaded again in step 1 and changed.

## Photos for photo tiles

Layouts with photo tiles let you upload a photo for each room. The binding saves the photos in the folder `conf/html/dashboardgenerator` of your openHAB installation (it creates the folder) and openHAB serves them at `/static/dashboardgenerator/`. Only administrators can upload. Photos are shrunk in the browser before they are sent.

## Preview and creating

Step 4 shows the dashboard with all your tiles, items and pages before anything is created. Step 5 creates the page in openHAB, after you confirmed the preview.

## Layouts

The 22 layouts you can choose from in step 1. The same preview images are inside the JAR.

### 1. Ruhe

Hell, ruhig, Räume nach Stockwerk

<img src="src/main/resources/web/previews/ruhe.png" width="480" alt="Ruhe">

### 2. Grundriss

Räume als Plan, Auswahl rechts

<img src="src/main/resources/web/previews/grundriss.png" width="480" alt="Grundriss">

### 3. Szenen zuerst

Begrüssung und grosse Szenen

<img src="src/main/resources/web/previews/szenen.png" width="480" alt="Szenen zuerst">

### 4. Raumseite

Foto-Kopf, Räume als Reiter

<img src="src/main/resources/web/previews/raumseite.png" width="480" alt="Raumseite">

### 5. Medien dunkel

Musik und Fernseher im Mittelpunkt

<img src="src/main/resources/web/previews/medien.png" width="480" alt="Medien dunkel">

### 6. Bento-Raster

Gemischte Karten wie ein Mosaik

<img src="src/main/resources/web/previews/bento.png" width="480" alt="Bento-Raster">

### 7. Ruhige Zentrale

Zeigt nur, was Aufmerksamkeit braucht

<img src="src/main/resources/web/previews/zentrale.png" width="480" alt="Ruhige Zentrale">

### 8. Wandtablet

Fest montiert, grosse Flächen

<img src="src/main/resources/web/previews/wandtablet.png" width="480" alt="Wandtablet">

### 9. Editorial

Magazin-Look mit Serifenschrift

<img src="src/main/resources/web/previews/editorial.png" width="480" alt="Editorial">

### 10. Haus-Schnitt

Das Haus als Querschnitt

<img src="src/main/resources/web/previews/hausschnitt.png" width="480" alt="Haus-Schnitt">

### 11. Morgen

Warme Begrüssung am Morgen

<img src="src/main/resources/web/previews/morgen.png" width="480" alt="Morgen">

### 12. Tag

Hell und luftig am Tag

<img src="src/main/resources/web/previews/tag.png" width="480" alt="Tag">

### 13. Abend

Dunkle Dämmerung, Glas-Kacheln

<img src="src/main/resources/web/previews/abend.png" width="480" alt="Abend">

### 14. Nacht

Sehr dunkel, nur das Nötigste

<img src="src/main/resources/web/previews/nacht.png" width="480" alt="Nacht">

### 15. Wetter im Kopf

Wetter gross neben der Begrüssung

<img src="src/main/resources/web/previews/wetter.png" width="480" alt="Wetter im Kopf">

### 16. Minimal gross

Sehr wenig, sehr gross

<img src="src/main/resources/web/previews/minimal.png" width="480" alt="Minimal gross">

### 17. Zweispaltig

Links Gruss, rechts Räume

<img src="src/main/resources/web/previews/zweispaltig.png" width="480" alt="Zweispaltig">

### 18. Jetzt aktiv

Zeigt, was gerade läuft

<img src="src/main/resources/web/previews/aktiv.png" width="480" alt="Jetzt aktiv">

### 19. Foto-Kacheln

Jeder Raum als Foto

<img src="src/main/resources/web/previews/foto.png" width="480" alt="Foto-Kacheln">

### 20. Foto gross + klein

Aktueller Raum gross, andere klein

<img src="src/main/resources/web/previews/fotogross.png" width="480" alt="Foto gross + klein">

### 21. Handy Morgen

Für das Handy, hochkant, morgens

<img src="src/main/resources/web/previews/handymorgen.png" width="240" alt="Handy Morgen">

### 22. Handy Nacht

Für das Handy, hochkant, nachts

<img src="src/main/resources/web/previews/handynacht.png" width="240" alt="Handy Nacht">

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
