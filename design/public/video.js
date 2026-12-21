// YouTube-Links spielen das Video direkt auf der Seite ab. Vor dem Klick wird nichts von YouTube geladen.
for (const link of document.querySelectorAll('main a[href*="youtube.com/watch"]')) {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${new URL(link.href).searchParams.get('v')}?autoplay=1`;
    frame.title = link.textContent;
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    link.replaceWith(frame);
  });
}
