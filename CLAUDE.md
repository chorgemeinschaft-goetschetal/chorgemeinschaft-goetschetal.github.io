# Arbeitsregeln für KI-Assistenten

- Dies ist eine statische, vollständig lokal lauffähige Chor-Website. HTML, CSS und klassische JavaScript-Dateien verwenden; keine zusätzliche Installation, kein Framework, keine Datenbank, kein Build, keine externen CDN-Abhängigkeiten.
- Die bestehende Gestaltung und Navigation beibehalten, außer der Mensch bittet ausdrücklich um eine Änderung.
- Änderungen gezielt durchführen: Termine in inhalte/termine.js, Nachrichten in inhalte/beitraege.js, öffentliche Mitgliedernamen in inhalte/mitglieder.js. Bilder unter bilder/ bzw. bilder/archiv/ speichern.
- Relative Pfade, UTF-8 und Windows-kompatible Dateinamen nutzen. Für neue Bilder möglichst kleingeschriebene ASCII-Namen und Bindestriche verwenden. Keine lokalen absoluten Pfade und keine Base64-Bilder.
- Termine als ISO-Datum YYYY-MM-DD mit Uhrzeit HH:MM ohne „Uhr“ erfassen. Nur bestätigte Daten verwenden, nichts erfinden. Neue Beiträge erhalten eine eindeutige ID, Datum, Titel, Beschreibung, Absätze (paras) und optionale Bildpfade (cover, images). Alte Beiträge nicht ungefragt löschen.
- Kein fetch() für lokale Projektdateien und keine ES-Module, damit Doppelklick auf index.html weiterhin funktioniert. Keine privaten Daten, Zugangsdaten oder geschützte Inhalte ergänzen.
- Vorhandene .nojekyll-Datei und ggf. CNAME unverändert lassen. .git niemals bearbeiten oder löschen.
- Prüfe geänderte Dateien auf Syntax, relative Pfade und mobile Lesbarkeit. Erkläre kurz, was geändert wurde und wie es sich testen lässt.
- Nichts selbstständig committen, pushen oder veröffentlichen. Der Chorleiter überprüft die Vorschau und entscheidet.
