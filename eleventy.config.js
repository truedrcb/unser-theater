export default function (config) {
  config.addPassthroughCopy({ 'inhalt/bilder': 'bilder', 'design/public': '/' });

  // Jede .md-Datei bekommt dasselbe Design und eine Adresse ohne ".html".
  config.addGlobalData('layout', 'seite.njk');
  config.addGlobalData('permalink', () => (data) => `${data.page.filePathStem}.html`);
  config.addUrlTransform(({ url }) => url.replace(/\.html$/, ''));

  // Ins Menü kommen Seiten mit "menue: <Nummer>", sortiert nach der Nummer.
  config.addCollection('menue', (seiten) =>
    seiten.getAll().filter((s) => s.data.menue).sort((a, b) => a.data.menue - b.data.menue));

  return {
    dir: { input: 'inhalt', includes: '../design', output: '_site' },
    markdownTemplateEngine: false,
  };
}
