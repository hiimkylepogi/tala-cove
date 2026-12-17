/* Phone menu: a "Menu" button that opens the section links below the masthead.
   On wide screens the button is hidden and the links are always shown. */
(() => {
  const btn = document.getElementById("menuBtn");
  const nav = document.getElementById("mainNav");
  const masthead = btn.closest(".masthead");
  const LABEL = { en: ["Menu", "Close"], fil: ["Menu", "Isara"] };
  const lang = () => document.documentElement.lang === "fil" ? "fil" : "en";
  const isOpen = () => btn.getAttribute("aria-expanded") === "true";

  function label() { btn.textContent = LABEL[lang()][isOpen() ? 1 : 0]; }

  function setOpen(open, returnFocus) {
    btn.setAttribute("aria-expanded", String(open));
    masthead.classList.toggle("is-open", open);
    label();
    if (open) nav.querySelector("a").focus();
    else if (returnFocus) btn.focus();
  }

  btn.addEventListener("click", () => setOpen(!isOpen(), false));
  nav.addEventListener("click", e => { if (e.target.closest("a") && isOpen()) setOpen(false, false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && isOpen()) setOpen(false, true); });
  document.addEventListener("click", e => { if (isOpen() && !masthead.contains(e.target)) setOpen(false, false); });
  // Close if the screen is widened past the phone layout while open.
  matchMedia("(min-width: 961px)").addEventListener("change", e => { if (e.matches && isOpen()) setOpen(false, false); });
  document.addEventListener("tc:lang", label);
  label();
})();
