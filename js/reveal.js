/* Scroll reveals: section photos unveil like the opening photo, section
   headings (with the intro line after them) rise into place, and the rows of
   the villa list, the boat timetable and the month strip come in one by one.
   Each plays once.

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

  const rows = [...document.querySelectorAll(".villa-list > .villa, .timetable tbody tr, .months > .month")];

  const belowFold = el => el.getBoundingClientRect().top > innerHeight;
  const show = el => el.classList.add("is-in");

  const watcher = new IntersectionObserver(entries => {
    // Rows that arrive together are staggered, in page order.
    let step = 0;
    entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)
      .forEach(entry => {
        if (entry.target.classList.contains("reveal--row")) entry.target.style.setProperty("--delay", `${step++ * 70}ms`);
        show(entry.target);
        watcher.unobserve(entry.target);
      });
  }, { rootMargin: "0px 0px -12% 0px" });

  photos.filter(belowFold).forEach(el => { el.classList.add("reveal", "reveal--photo"); watcher.observe(el); });
  texts.filter(belowFold).forEach(el => { el.classList.add("reveal", "reveal--text"); watcher.observe(el); });
  rows.filter(belowFold).forEach(el => { el.classList.add("reveal", "reveal--row"); watcher.observe(el); });

  // If reduced motion is switched on mid-visit, show everything at once.
  reduce.addEventListener("change", e => {
    if (!e.matches) return;
    watcher.disconnect();
    document.querySelectorAll(".reveal").forEach(show);
  });
})();
