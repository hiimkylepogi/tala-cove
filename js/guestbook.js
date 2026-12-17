/* Guestbook: shows real entries from js/config.js (guestbook) in place of the
   labelled examples in index.html. With no real entries, the examples stay,
   each marked "Example, not a real guest". */
(() => {
  const entries = ((window.TALA_CONFIG || {}).guestbook || [])
    .filter(e => e && typeof e.quote === "string" && e.quote.trim());
  if (!entries.length) return;

  const list = document.getElementById("guestbookList");
  const el = (tag, text) => { const n = document.createElement(tag); if (text) n.textContent = text; return n; };

  list.replaceChildren(...entries.map(e => {
    const li = el("li"), fig = el("figure"), quote = el("blockquote"), cap = el("figcaption");
    quote.append(el("p", e.quote.trim()));
    cap.textContent = [e.names, e.stay].filter(Boolean).map(s => String(s).trim()).join(", ");
    fig.append(quote);
    if (cap.textContent) fig.append(cap);
    li.append(fig);
    return li;
  }));
  document.getElementById("guestbookNote").hidden = true;
})();
