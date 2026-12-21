# UnserTheaTer

Website der Theatergruppe UnserTheaTer, Mannheim. Einfaches HTML ohne Build-Schritt, ausgeliefert über Cloudflare Workers (static assets).

- `public/` enthält die Seiten, Bilder und Schriften. Aus `public/about.html` wird `/about`.
- Menü und Fußzeile stehen in jeder HTML-Datei. Eine Änderung daran muss in allen Dateien gemacht werden.
- `wrangler.jsonc` ist die Cloudflare-Konfiguration. Nach dem Verbinden des Repositorys wird jeder Stand von `main` automatisch veröffentlicht.

Lokale Vorschau: `npx wrangler dev`
