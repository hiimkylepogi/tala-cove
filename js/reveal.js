/* Scroll reveals: section photos unveil like the opening photo, and section
   headings (with the intro line after them) rise into place. Each plays once.

   Nothing is hidden unless this script runs, the browser can watch scrolling,
   and the visitor hasn't asked for reduced motion. Anything already on screen
   when the page loads is left alone, so nothing flashes away and back. */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches || !("IntersectionObserver" in window)) return;

  const photos = [...document.querySelectorAll(".cove figure, .night figure, .dusk figure")];
  const texts = [];
  document.querySelectorAll("main .section h2, main .close h2").forEach(h2 => {
    texts.push(h2);
    const next = h2.nextElementSibling;
    if (next && next.matches(".prose, .caption")) {
      next.classList.add("reveal--late");
      texts.push(next);
    }
  });

  const belowFold = el => el.getBoundingClientRect().top > innerHeight;
  const show = el => el.classList.add("is-in");

  const watcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      show(entry.target);
      watcher.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -12% 0px" });

  photos.filter(belowFold).forEach(el => { el.classList.add("reveal", "reveal--photo"); watcher.observe(el); });
  texts.filter(belowFold).forEach(el => { el.classList.add("reveal", "reveal--text"); watcher.observe(el); });

  // If reduced motion is switched on mid-visit, show everything at once.
  reduce.addEventListener("change", e => {
    if (!e.matches) return;
    watcher.disconnect();
    document.querySelectorAll(".reveal").forEach(show);
  });
})();
