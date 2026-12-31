# Chorgemeinschaft Götschetal – Website

Statische Website für GitHub Pages. Der Projektordner enthält alles, was zum lokalen Anschauen nötig ist. Keine Installation für die Vorschau, kein Server, kein Build, keine Paketverwaltung.

## 1. Sofort ansehen

1. ZIP vollständig entpacken (Windows: Rechtsklick → Alle extrahieren).
2. Den entpackten Ordner öffnen.
3. Doppelklick auf **index.html**. Die Website erscheint im normalen Browser.
4. Nach Änderungen im Browser F5 drücken.

Die Inhalte und Fotos funktionieren offline. Externe Links, Karten und das E-Mail-Programm benötigen gegebenenfalls Internet bzw. ein eingerichtetes Mailprogramm. Nicht direkt aus dem ZIP öffnen, sonst sind relative Pfade zu Bildern und Daten nicht verlässlich verfügbar.

## 2. Aufbau

- index.html: Startseite mit allen öffentlichen Bereichen (Aktuelles, Über uns, Chor, Mitsingen, Kontakt).
- css/style.css: Design für die gesamte Website.
- js/website.js: Interaktionen und automatische Darstellung der Inhalte.
- inhalte/termine.js: bestätigte Konzerttermine.
- inhalte/beitraege.js: Nachrichtenarchiv, importiert 52 Beiträge 2013–2026.
- inhalte/mitglieder.js: öffentlich freigegebene Namen in Stimmgruppen.
- bilder/: Originalaufnahmen und Archivbilder.
- AGENTS.md, CLAUDE.md, .github/copilot-instructions.md: Hinweise für die KI.
- .nojekyll: GitHub Pages stellt die Dateien direkt bereit.
- Die Ordner ueberuns, proben, kontakt, start und archiv leiten zur passenden Stelle der Startseite. 404.html enthält eine Weiterleitung für bekannte historische Artikelpfade (Client-Weiterleitung, kein serverseitiger 301).

## 3. Einmalig mit GitHub Desktop einrichten (empfohlen)

1. Auf https://github.com/signup einen eigenen kostenlosen Account anlegen und 2FA einrichten. Für den Chor kann zusätzlich eine kostenlose Organisation mit mindestens zwei Eigentümern angelegt werden. Keine gemeinsamen Anmeldedaten.
2. In GitHub ein öffentliches Repository namens BENUTZERNAME.github.io bzw. ORGANISATION.github.io anlegen. README initialisieren; die Beispielnamen durch den tatsächlich verfügbaren Namen ersetzen.
3. GitHub Desktop von https://desktop.github.com/ installieren und anmelden.
4. File → Clone Repository wählen, das neue Repository markieren und einen lokalen Ordner festlegen.
5. Die **Inhalte des entpackten Website-Ordners** (nicht den übergeordneten Ordner selbst) in den geklonten Ordner kopieren. README ersetzen. .git niemals löschen oder überschreiben.
6. GitHub Desktop: Changes überprüfen, Summary z. B. „Website erstmals einrichten“, Commit to main, Push origin.
7. Auf GitHub im Repository unter Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save einstellen.
8. Warten, bis die Bereitstellung erfolgreich ist (Actions / Settings → Pages). Website über die dort angezeigte URL öffnen.

### Danach bei jeder Änderung

1. GitHub Desktop öffnen. Fetch origin, gegebenenfalls Pull origin. Bei unklaren Konflikten nicht blind überschreiben.
2. Repository → Show in Explorer (Strg+Umschalt+F). Diesen Ordner in der KI freigeben bzw. Dateien bearbeiten.
3. index.html doppelklicken; nach Änderungen im Browser F5 drücken. Desktop und Smartphone-Ansicht prüfen.
4. In GitHub Desktop unter Changes prüfen, ob wirklich nur gewollte Dateien verändert, ergänzt oder gelöscht wurden.
5. Eine sinnvolle Zusammenfassung eingeben (z. B. „Konzerttermin ergänzt“), Commit to main und Push origin anklicken.
6. Öffentliche Website nach erfolgreicher Pages-Bereitstellung kontrollieren.

Commit = einen überprüften Änderungsstand lokal speichern. Push = den gespeicherten Stand zu GitHub hochladen. GitHub Pages veröffentlicht anschließend automatisch. Falls etwas Falsches veröffentlicht wurde: History → betreffenden Commit rechts anklicken → Revert Changes in Commit → Push origin.

## 4. Alternative ohne GitHub Desktop, nur Browser

### Ersteinrichtung

1. GitHub-Account und öffentliches Repository wie oben erstellen.
2. ZIP vollständig entpacken, darin den Ordner öffnen, in dem index.html liegt.
3. Auf GitHub in das Repository auf oberster Ebene wechseln. Add file → Upload files.
4. Die Ordner und Dateien **innerhalb** des entpackten Projektordners (nicht die ZIP und nicht den Projektordner als zusätzliche Ebene) vom Explorer in die Upload-Fläche ziehen. Darauf achten, dass index.html im Repository auf oberster Ebene erscheint. Auch .nojekyll und .github berücksichtigen. GitHub erlaubt bis zu 100 Dateien in einem Upload und 25 MiB pro Datei.
5. Eine Zusammenfassung eingeben und bei einem einfachen, ungeschützten Repository direkt auf main committen; alternativ einen neuen Branch + Pull Request verwenden.
6. Pages wie unter Punkt 3 aktivieren. Online gibt es keinen separaten Push-Schritt.

### Danach bei jeder Änderung (ohne Installation)

1. Auf GitHub: Code → Download ZIP; immer den aktuellen Stand herunterladen und vollständig entpacken.
2. KI die Dateien/den ZIP-Ordner bearbeiten lassen. Die neue ZIP entpacken.
3. index.html lokal im Browser öffnen und prüfen.
4. GitHub → Add file → Upload files; nur die geänderten Ordner/Dateien mit korrektem relativem Pfad hochladen. Beispiel: inhalte/termine.js und bilder/neues-konzert.jpg. Alternativ alle Projektinhalte erneut hochladen, solange das 100-Dateien-Limit eingehalten wird.
5. Commit changes (direkt auf main, sofern erlaubt). Die Bereitstellung erfolgt automatisch.
6. **Achtung:** Uploads ergänzen oder ersetzen Dateien. Dateien, die in der neuen ZIP fehlen, werden nicht automatisch aus GitHub gelöscht. Löschungen und Umbenennungen ausdrücklich nachziehen. CNAME für die bestehende Domain, .nojekyll und sonstige Konfiguration nicht versehentlich entfernen.

Ein ZIP-Upload wird von GitHub nicht automatisch entpackt! Dateien in einer ZIP bleiben ein Archiv. Für häufige oder umfangreiche Ordneränderungen ist GitHub Desktop deshalb bequemer.

Geheimtipp: Im GitHub-Repository die Taste Punkt (.) drücken. Das öffnet github.dev, den kostenlosen Browser-Editor. Dort können mehrere Textdateien geändert und gemeinsam committet werden. Für eine vollständige Vorschau weiterhin index.html lokal öffnen; github.dev ist kein lokaler Server.

## 5. KI verwenden – alternative Wege

- Mit lokaler KI (z. B. Claude mit entsprechender Ordnerberechtigung oder einem lokalen Coding-Agenten): nur diesen öffentlichen Website-Ordner öffnen/freigeben. Die KI bearbeitet die Dateien; Steffen prüft die Änderungen und veröffentlicht sie. Für Claude Cowork/Code ist ein kostenpflichtiger Tarif erforderlich; kostenlose Alternativen wie Copilot Free haben Nutzungslimits.
- Ohne KI mit lokalem Ordnerzugriff: aktuellen Projektordner als ZIP komprimieren, der KI geben und geänderte Dateien bzw. aktualisierte ZIP zurückfordern. Dateien in den eigenen Projektordner kopieren bzw. im Browser hochladen. Keine Zugangsdaten mitgeben.

Beispielauftrag für die KI:
> Ergänze unser neues Konzert mit Datum, Uhrzeit, Ort und meinem Foto. Nutze das vorhandene Design. Ändere inhalte/termine.js und lege das Foto relativ unter bilder/ ab. Ändere nichts anderes. Keine Veröffentlichung. Liste die geänderten Dateien auf.

Ein Terminobjekt sieht beispielsweise so aus (nur Muster, nicht auf der Website veröffentlicht):

```js
window.CHOR_TERMINE = [
  {
    "datum": "2027-12-12",
    "uhrzeit": "15:00",
    "titel": "Adventskonzert",
    "ort": "Kirche Teicha",
    "text": "Weitere Informationen zum Konzert.",
    "bild": "bilder/adventskonzert.jpg"
  }
];
```

Uhrzeit ohne „Uhr“ eintragen. Das Bild ist optional; dann das Feld bild weglassen. Vergangene Termine verschwinden automatisch aus den kommenden Konzerten. Bei Bedarf separat einen Beitrag für das Archiv erstellen.

## 6. Vor dem echten Domainumzug

Diese Website ist eine Ausgangsversion. Vor Veröffentlichung aktuelle Angaben, insbesondere Probentermin, Chormitglieder, Impressum, Datenschutz, Bildrechte sowie Einwilligungen prüfen. Das Kontaktformular öffnet einen E-Mail-Entwurf; es speichert und versendet keine Daten selbst. Es gibt keinen internen Mitgliederbereich und keinen Mailserver. Keine privaten Daten oder Anmeldedaten ins öffentliche GitHub-Repository laden.

Die bestehende Domain zuerst bei GitHub verifizieren, Custom domain einrichten, DNS beim Anbieter umstellen, HTTPS aktivieren, Website und E-Mail testen. Bestehende MX-/Mail-Einträge und Domainregistrierung erhalten. Erst danach den alten Hostingvertrag kündigen. Falls der Anbieter auch E-Mail oder Domain verwaltet, diese Leistungen separat sichern. Wenn GitHub eine CNAME-Datei angelegt hat, muss sie erhalten bleiben.

## Links

- GitHub Desktop: https://desktop.github.com/
- GitHub Pages: https://docs.github.com/de/pages/quickstart
- Browser-Upload: https://docs.github.com/de/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
- Browser-Editor: https://docs.github.com/en/codespaces/the-githubdev-web-based-editor
- Domain: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
