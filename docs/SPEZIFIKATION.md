# Spezifikation Dashboard Generator Binding

## Ziel
Jeder soll ohne Vorkenntnisse schöne, modulare Dashboards bauen können: Layout und Module aus kleinen Vorschaubildern
anklicken, der Generator fragt nach den nötigen Angaben und legt Seiten und Widgets selbst in openHAB an.

## Grundsätze
- Alles steckt im JAR (Vorlagen als JSON/YAML, kleine Vorschaubilder). Nichts zusätzlich laden oder installieren.
- Kein API-Token: das Binding arbeitet in openHAB direkt mit der Registry für `ui:page` und `ui:widget`.
- Läuft auf openHAB 5.x (Importbereich `[5.0,6)`), Aufbau und Pipeline wie die Bindings Photoframe, Google Drive, SoundCloud.
- Klein bleiben: Vorschaubilder ca. 200x130 px, WebP/PNG, gesamt unter 1 MB.

## Bausteine
1. **Layouts**: mindestens die 21 Entwürfe (Ruhe, Grundriss, Szenen, Raumseite, Medien, Bento, Ausnahmen, Wandtablet,
   Editorial, Haus-Schnitt, Morgen, Tag, Abend, Nacht, Wetter, Minimal, Zweispaltig, Jetzt aktiv, Foto-Kacheln,
   Foto gross + klein, Handy-Fassungen), später mehr. Jedes für Tablet, Handy und Browser, quer und hochkant, hell und dunkel.
2. **Module**: Begrüssung, Raum-Kachel, Licht, Klima, Szenen, Medien, Wetter, Sicherheit, Status ... Jedes Modul beschreibt
   seine Eingaben (Item, Thing, Text, Zahl) in einer kleinen Schema-Datei.
3. **Dashboard** = Layout + Module in dessen Plätzen.

## Bedienung
- Eine Webseite des Bindings (im JAR) zeigt die Bilder zum Anklicken und führt Schritt für Schritt durch die Eingaben.
- Items und Things werden wie in anderen Bindings gesucht und ausgewählt (Suchfeld, Filter nach Typ); im Thing-Dialog
  über die Kontexte `item` und `thing` der Konfigurationsbeschreibung.
- Ergebnis wird direkt als Seite in Main UI angelegt; bestehende Seiten werden nie ohne Rückfrage überschrieben.

## Offene Punkte (vor dem Bau prüfen)
- Anmeldung der Web-Seite am Binding (Administratorrechte, Zusammenspiel mit Main UI).
- Exakte Schnittstellen der Registry in openHAB 5.0.3.
- Wie viele Module in Version 1.0.
