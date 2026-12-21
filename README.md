# UnserTheaTer

Website der Theatergruppe UnserTheaTer, Mannheim.

- **`inhalt/`**: die Texte als Markdown, eine Datei pro Seite. Bilder liegen in `inhalt/bilder/`.
- **`design/`**: das Aussehen. `seite.njk` ist der Rahmen für alle Seiten, `public/style.css` enthält Farben und Schrift.

## Texte ändern

Datei in `inhalt/` öffnen, Text ändern, speichern. Oben in jeder Datei stehen zwischen `---` die Angaben zur Seite:

| Angabe | Bedeutung |
| --- | --- |
| `titel` | große Überschrift |
| `menue` | Position im Menü; ohne diese Angabe fehlt die Seite im Menü |
| `menuetitel` | Name im Menü, falls anders als `titel` |
| `untertitel` | Zeile unter der Überschrift |
| `banner` | Foto hinter der Überschrift |
| `beschreibung` | Text für Suchmaschinen |

Eine neue `.md`-Datei ist eine neue Seite. Mehrere Bilder direkt untereinander werden zur Galerie. Ein Link auf ein YouTube-Video wird zum Abspielknopf.

## Veröffentlichen

Cloudflare baut jeden Stand von `main` mit `npm run build` und veröffentlicht ihn. Lokale Vorschau: `npm install`, dann `npm start`.
