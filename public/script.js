// Videos: erst nach dem Klick wird YouTube geladen.
for (const box of document.querySelectorAll('.video')) {
  box.querySelector('.play').addEventListener('click', (event) => {
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${box.dataset.video}?autoplay=1`;
    frame.title = box.dataset.title;
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    box.replaceChildren(frame);
    frame.focus();
  });
}

// Galerie: Pfeile blättern um ein Foto und laufen am Ende wieder zum Anfang.
for (const galerie of document.querySelectorAll('.galerie')) {
  const liste = galerie.querySelector('ul');
  const blaettern = (richtung) => {
    const anzahl = liste.children.length;
    const aktuell = Math.round(liste.scrollLeft / liste.clientWidth);
    liste.scrollTo({ left: ((aktuell + richtung + anzahl) % anzahl) * liste.clientWidth });
  };
  for (const [klasse, richtung] of [['.zurueck', -1], ['.weiter', 1]]) {
    const knopf = galerie.querySelector(klasse);
    knopf.hidden = false;
    knopf.addEventListener('click', () => blaettern(richtung));
  }
}
