(() => {
  const CFG = window.TALA_CONFIG || {};
  const RATES = { shore: 18500, tide: 24600, cliff: 32000 };
  const NAMES = { shore: "Shore Villa", tide: "Tide Villa", cliff: "Cliff Villa" };
  const PLURAL = { shore: "Shore Villas", tide: "Tide Villas", cliff: "Cliff Villas" };
  const INVENTORY = { shore: 4, tide: 5, cliff: 3 };
  const VILLA_SEED = { shore: 1, tide: 2, cliff: 3 };
  // Extras are priced all in: service charge and VAT already included.
  const EXTRAS = { reef: 6500, massage: 4800, dinner: 7200 };
  const SERVICE = 0.10, VAT = 0.12, MIN_NIGHTS = 2, MAX_NIGHTS = 14;
  const peso = n => "₱" + Math.round(n).toLocaleString("en-PH");
  const $ = id => document.getElementById(id);

  /* ---------- Text ---------- */
  const TEXT = {
    defaultMsg: "Nothing is charged. We confirm by email within a day.",
    chooseBoth: "Choose both dates to see your total.",
    tomorrow: "Arrival needs to be tomorrow or later.",
    after: "Your leaving date needs to be after your arrival.",
    minNights: "Stays start at two nights, because of the boat.",
    maxNights: "For stays over two weeks, email us and we'll set a rate.",
    yourTotal: "Your total",
    nightsIncl: n => `${n} nights, everything included`,
    service: "Service charge 10%",
    vat: "VAT 12%",
    totalFor: g => g === "1" ? "Total for one" : "Total for two",
    free: (n, v) => n === 1 ? `Only one ${NAMES[v]} is still free for these nights.` : `${n} of ${INVENTORY[v]} ${PLURAL[v]} are free for these nights.`,
    full: (v, date, alt) => `Every ${NAMES[v]} is taken on ${date}.` + (alt ? ` The ${NAMES[alt]} is free for these dates.` : " Try moving your dates."),
    rowFree: n => `${n} free for your dates`,
    rowFull: "Full for your dates",
    rowAll: n => `${n} in the cove`,
    summary: (v, a, b) => `${NAMES[v]}, ${a} to ${b}.`,
    nameErr: "Add your names so we know who's coming.",
    emailErr: "That email doesn't look complete. Check it and try again.",
    sending: "Sending…",
    sendFail: "We couldn't send that. Check your connection and try again. Nothing was charged.",
    extraNames: { reef: "the reef trip", massage: "the deck massage", dinner: "the sunset dinner" },
    and: " and ",
    confirm: c => `${NAMES[c.villa]} for ${c.guests === "1" ? "one" : "two"}, ${c.a} to ${c.b} (${c.nights} nights)` +
      (c.extras ? `, with ${c.extras}` : "") +
      `, ${c.total} all in. We'll email ${c.email} within a day to confirm. Nothing is charged until then.`,
    ref: "Reference",
    contact: links => `Rather ask first? Message us on ${links}.`,
    shareText: (v, a, b, total) => `Tala Cove: ${NAMES[v]}, ${a} to ${b}, ${total} all in.`,
    copied: "Link copied. Paste it anywhere.",
    copyFail: "Copy the link from your browser's address bar.",
    or: " or ",
    calTitle: v => `Tala Cove: ${NAMES[v]}`,
    calBody: c => `Request ${c.ref}, waiting for our confirmation by email.\n` +
      `${NAMES[c.villa]} for ${c.guests === "1" ? "one" : "two"}, ${c.nights} nights, ${c.total} all in.` +
      (c.extras ? `\nWith ${c.extras}.` : "") +
      `\nThe boat leaves the mainland jetty at 9:00 and 13:00, and the cove at 11:00 and 15:30.`,
    calPlace: "Tala Cove, Isla Malinaw",
    yourDates: "Your dates",
    locale: "en-PH"
  };
  const t = (key, ...args) => { const v = TEXT[key]; return typeof v === "function" ? v(...args) : v; };
  const listJoin = items => items.length < 2 ? items.join("") : items.slice(0, -1).join(", ") + t("and") + items[items.length - 1];

  const checkin = $("checkin"), checkout = $("checkout"), villa = $("villa"), guests = $("guests");
  const bookForm = $("bookForm"), requestForm = $("requestForm"), confirmBox = $("confirm");
  const bookMsg = $("bookMsg"), requestMsg = $("requestMsg"), holdBtn = $("holdBtn"), sendBtn = $("sendBtn");
  const availLine = $("avail"), shareBtn = $("shareBtn");
  const extraBoxes = [...requestForm.querySelectorAll('input[name="extra"]')];

  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const parse = v => v ? new Date(v + "T00:00:00") : null;
  const fmt = d => d.toLocaleDateString(t("locale"), { weekday: "short", day: "numeric", month: "short" });

  /* ---------- Mock availability ----------
     Illustrative only: a fixed pseudo-random pattern, busier on Fridays and
     Saturdays, over Christmas, New Year and Valentine's, and quieter in the
     rainy months. The same date always gives the same answer. */
  function rand(n) {
    let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
    x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16;
    return (x >>> 0) / 4294967296;
  }
  function bookedOn(d, v) {
    const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    const m = d.getMonth(), dd = d.getDate(), dow = d.getDay();
    let p = 0.3;
    if (dow === 5 || dow === 6) p += 0.25;
    if ((m === 11 && dd >= 20) || (m === 0 && dd <= 3) || (m === 1 && dd === 14)) p += 0.3;
    if (m >= 5 && m <= 9) p -= 0.1;
    let booked = 0;
    for (let i = 0; i < INVENTORY[v]; i++) if (rand(day * 31 + VILLA_SEED[v] * 7 + i) < p) booked++;
    return booked;
  }
  function availability(v, a, nights) {
    let free = INVENTORY[v], fullNight = null;
    for (let i = 0; i < nights; i++) {
      const d = addDays(a, i), f = INVENTORY[v] - bookedOn(d, v);
      if (f < free) free = f;
      if (f === 0 && !fullNight) fullNight = d;
    }
    return { free, fullNight };
  }
  function alternative(v, a, nights) {
    const order = { shore: ["tide", "cliff"], tide: ["shore", "cliff"], cliff: ["tide", "shore"] }[v];
    return order.find(o => availability(o, a, nights).free > 0) || null;
  }

  /* ---------- Starting dates ----------
     A shared link (?in=2027-01-16&out=2027-01-20&villa=tide&guests=2) wins.
     Otherwise: the first open four nights about a month out. */
  const today = new Date(); today.setHours(0, 0, 0, 0);
  checkin.min = iso(addDays(today, 1));
  const params = new URLSearchParams(location.search);
  const isDate = v => /^\d{4}-\d{2}-\d{2}$/.test(v || "") && !isNaN(parse(v));
  if (RATES[params.get("villa")]) villa.value = params.get("villa");
  if (["1", "2"].includes(params.get("guests"))) guests.value = params.get("guests");
  const linkIn = params.get("in"), linkOut = params.get("out");
  if (isDate(linkIn) && isDate(linkOut) && parse(linkIn) >= addDays(today, 1)) {
    // Dates from a link are kept even if the stay is too short or too long:
    // compute() then explains what to change, instead of silently swapping them.
    checkin.value = linkIn;
    checkout.value = linkOut;
  } else {
    let start = addDays(today, 30);
    for (let i = 0; i < 60; i++) {
      const s = addDays(today, 30 + i);
      if (availability(villa.value, s, 4).free > 0) { start = s; break; }
    }
    checkin.value = iso(start);
    checkout.value = iso(addDays(start, 4));
  }

  // Keep the address in step with the quote, so a refresh or a shared link shows the same stay.
  function writeURL() {
    const p = new URLSearchParams(location.search);
    p.set("in", checkin.value); p.set("out", checkout.value);
    p.set("villa", villa.value); p.set("guests", guests.value);
    try { history.replaceState(null, "", "?" + p.toString() + location.hash); } catch (e) { /* some file:// setups refuse */ }
  }

  requestForm.querySelectorAll("[data-extra-price]").forEach(el => {
    el.textContent = "+" + peso(EXTRAS[el.dataset.extraPrice]);
  });

  let quote = null, lastConfirm = null;

  const chosenExtras = () => extraBoxes.filter(b => b.checked).map(b => b.value);
  const extrasTotal = () => chosenExtras().reduce((s, k) => s + EXTRAS[k], 0);
  const grandTotal = () => quote ? quote.total + extrasTotal() : 0;

  function updateVillaRows(stay) {
    document.querySelectorAll("[data-avail]").forEach(el => {
      const v = el.dataset.avail;
      el.classList.remove("villa__avail--low", "villa__avail--full");
      if (!stay) { el.textContent = t("rowAll", INVENTORY[v]); return; }
      const f = availability(v, stay.a, stay.nights).free;
      el.textContent = f === 0 ? t("rowFull") : t("rowFree", f);
      if (f === 0) el.classList.add("villa__avail--full");
      else if (f === 1) el.classList.add("villa__avail--low");
    });
  }

  function setError(msg) {
    bookMsg.textContent = msg;
    bookMsg.classList.add("msg--error");
    holdBtn.disabled = true;
  }

  /* ---------- When to come: mark the month of the chosen arrival ---------- */
  const yoursTag = document.createElement("p");
  yoursTag.className = "month__yours";
  yoursTag.textContent = t("yourDates");
  function markMonth() {
    document.querySelectorAll(".month.is-yours").forEach(li => li.classList.remove("is-yours"));
    yoursTag.remove();
    const a = parse(checkin.value);
    const li = a && document.querySelector(`.month[data-month="${a.getMonth()}"]`);
    if (!li) return;
    li.classList.add("is-yours");
    li.querySelector(".month__weather").after(yoursTag);
  }

  function compute() {
    quoteDates();
    markMonth();
  }

  function quoteDates() {
    const a = parse(checkin.value), b = parse(checkout.value);
    if (a) checkout.min = iso(addDays(a, MIN_NIGHTS));
    let error = "";
    if (!a || !b) error = "chooseBoth";
    else if (a < addDays(today, 1)) error = "tomorrow";
    else if (b <= a) error = "after";
    const nights = a && b ? Math.round((b - a) / 86400000) : 0;
    if (!error && nights < MIN_NIGHTS) error = "minNights";
    if (!error && nights > MAX_NIGHTS) error = "maxNights";

    document.querySelectorAll(".villa__choose").forEach(btn =>
      btn.setAttribute("aria-pressed", String(btn.dataset.villa === villa.value)));

    if (error) {
      quote = null;
      updateVillaRows(null);
      availLine.textContent = "";
      $("nightsLabel").textContent = t("yourTotal");
      $("totalSum").textContent = "—";
      $("breakdown").innerHTML = "";
      setError(t(error));
      checkout.setAttribute("aria-invalid", "true");
      shareBtn.hidden = true;
      return;
    }
    writeURL();
    shareBtn.hidden = false;
    checkout.removeAttribute("aria-invalid");
    updateVillaRows({ a, nights });

    const v = villa.value, rate = RATES[v];
    const room = rate * nights, service = room * SERVICE, vat = (room + service) * VAT;
    const total = room + service + vat;
    const av = availability(v, a, nights);
    quote = { villa: v, a, b, nights, rate, room, service, vat, total, full: av.free === 0 };

    // The price stays visible even when the villa is full: no surprises.
    $("nightsLabel").textContent = t("nightsIncl", nights);
    $("totalSum").textContent = peso(total);
    $("requestSum").textContent = peso(grandTotal());
    $("breakdown").innerHTML =
      `<dt>${NAMES[v]}, ${nights} × ${peso(rate)}</dt><dd>${peso(room)}</dd>` +
      `<dt>${t("service")}</dt><dd>${peso(service)}</dd>` +
      `<dt>${t("vat")}</dt><dd>${peso(vat)}</dd>` +
      `<dt class="sum">${t("totalFor", guests.value)}</dt><dd class="sum">${peso(total)}</dd>`;

    if (quote.full) {
      availLine.textContent = "";
      setError(t("full", v, fmt(av.fullNight), alternative(v, a, nights)));
      return;
    }
    availLine.textContent = t("free", av.free, v);
    availLine.classList.toggle("avail--low", av.free === 1);
    holdBtn.disabled = false;
    bookMsg.textContent = t("defaultMsg");
    bookMsg.classList.remove("msg--error");
  }

  [checkin, checkout, villa, guests].forEach(el => el.addEventListener("input", compute));
  checkin.addEventListener("change", () => {
    const a = parse(checkin.value), b = parse(checkout.value);
    if (a && (!b || b - a < MIN_NIGHTS * 86400000)) checkout.value = iso(addDays(a, MIN_NIGHTS));
    compute();
  });
  extraBoxes.forEach(b => b.addEventListener("change", () => { $("requestSum").textContent = peso(grandTotal()); }));

  shareBtn.addEventListener("click", async () => {
    if (!quote) return;
    writeURL();
    const url = location.href;
    const text = t("shareText", quote.villa, fmt(quote.a), fmt(quote.b), peso(quote.total));
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      try { await navigator.share({ title: "Tala Cove", text, url }); return; }
      catch (e) { if (e.name === "AbortError") return; }
    }
    let ok = false;
    try { await navigator.clipboard.writeText(url); ok = true; } catch (e) { /* no clipboard access */ }
    bookMsg.textContent = t(ok ? "copied" : "copyFail");
    bookMsg.classList.remove("msg--error");
  });

  const summary = () => t("summary", quote.villa, fmt(quote.a), fmt(quote.b));

  bookForm.addEventListener("submit", e => {
    e.preventDefault();
    compute();
    if (!quote || quote.full) return;
    bookForm.hidden = true;
    requestForm.hidden = false;
    requestMsg.textContent = summary();
    requestMsg.classList.remove("msg--error");
    $("requestSum").textContent = peso(grandTotal());
    $("name").focus();
  });

  $("backBtn").addEventListener("click", () => {
    requestForm.hidden = true;
    bookForm.hidden = false;
    checkin.focus();
  });

  function requestError(field, msg) {
    field.setAttribute("aria-invalid", "true");
    requestMsg.textContent = msg;
    requestMsg.classList.add("msg--error");
    field.focus();
  }

  /* ---------- Calendar file (.ics) ----------
     All-day, from arrival through the leaving day, so both boat days show. */
  const icsDate = d => iso(d).replace(/-/g, "");
  const icsText = v => String(v).replace(/[\\;,]/g, m => "\\" + m).replace(/\n/g, "\\n");
  const icsFold = line => {
    const out = [];
    for (let i = 0; i < line.length; i += 60) out.push((i ? " " : "") + line.slice(i, i + 60));
    return out.join("\r\n");
  };
  function calendarFile(c) {
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const extras = listJoin(c.extras.map(k => t("extraNames")[k]));
    return [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Tala Cove//Booking//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${c.ref}@tala-cove`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDate(c.a)}`,
      `DTEND;VALUE=DATE:${icsDate(addDays(c.b, 1))}`,
      `SUMMARY:${icsText(t("calTitle", c.villa))}`,
      `LOCATION:${icsText(t("calPlace"))}`,
      `DESCRIPTION:${icsText(t("calBody", { ...c, total: peso(c.total), extras }))}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT", "END:VCALENDAR"
    ].map(icsFold).join("\r\n") + "\r\n";
  }
  let calURL = null;

  function renderConfirm() {
    const c = lastConfirm;
    $("confirmText").textContent = t("confirm", {
      villa: c.villa, guests: c.guests, a: fmt(c.a), b: fmt(c.b), nights: c.nights,
      extras: listJoin(c.extras.map(k => t("extraNames")[k])), total: peso(c.total), email: c.email
    });
    $("confirmRef").textContent = t("ref") + " " + c.ref;
    if (calURL) URL.revokeObjectURL(calURL);
    calURL = URL.createObjectURL(new Blob([calendarFile(c)], { type: "text/calendar;charset=utf-8" }));
    const cal = $("calLink");
    cal.href = calURL;
    cal.download = `tala-cove-${c.ref}.ics`;
    cal.hidden = false;
  }

  requestForm.addEventListener("submit", async e => {
    e.preventDefault();
    if (!quote) return;
    const name = $("name"), email = $("email");
    name.removeAttribute("aria-invalid"); email.removeAttribute("aria-invalid");
    if (!name.value.trim()) return requestError(name, t("nameErr"));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) return requestError(email, t("emailErr"));

    const ref = "TC-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    const extras = chosenExtras();
    const total = grandTotal();
    // A filled-in spam trap means a bot: show the usual confirmation, send nothing.
    const isBot = $("hpField").value !== "";

    if (CFG.formEndpoint && !isBot) {
      sendBtn.disabled = true;
      requestMsg.textContent = t("sending");
      requestMsg.classList.remove("msg--error");
      const payload = {
        _subject: `Tala Cove request ${ref}: ${NAMES[quote.villa]}, ${iso(quote.a)} to ${iso(quote.b)}`,
        reference: ref,
        villa: NAMES[quote.villa],
        checkin: iso(quote.a),
        checkout: iso(quote.b),
        nights: quote.nights,
        guests: Number(guests.value),
        extras: extras.map(k => TEXT.extraNames[k].replace(/^the /, "")).join(", ") || "none",
        total: peso(total),
        name: name.value.trim(),
        email: email.value.trim(),
        note: $("note").value.trim(),
        _gotcha: $("hpField").value
      };
      try {
        const res = await fetch(CFG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
      } catch (err) {
        sendBtn.disabled = false;
        requestMsg.textContent = t("sendFail");
        requestMsg.classList.add("msg--error");
        return;
      }
      sendBtn.disabled = false;
    }

    lastConfirm = {
      villa: quote.villa, guests: guests.value, a: quote.a, b: quote.b, nights: quote.nights,
      extras, total, email: email.value.trim(), ref
    };
    renderConfirm();
    $("demoNote").hidden = Boolean(CFG.formEndpoint);
    requestForm.hidden = true;
    confirmBox.hidden = false;
    confirmBox.focus();
  });

  document.querySelectorAll(".villa__choose").forEach(btn => btn.addEventListener("click", () => {
    villa.value = btn.dataset.villa;
    if (!bookForm.hidden) compute();
    else { requestForm.hidden = true; confirmBox.hidden = true; bookForm.hidden = false; compute(); }
    $("booking").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    setTimeout(() => checkin.focus({ preventScroll: true }), 400);
  }));

  $("closeCta").addEventListener("click", e => {
    e.preventDefault();
    $("booking").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    const target = !bookForm.hidden ? checkin : !requestForm.hidden ? $("name") : confirmBox;
    setTimeout(() => target.focus({ preventScroll: true }), 400);
  });

  /* ---------- When to come: "See dates" picks the month's first open nights ----------
     Keeps the chosen villa and length of stay. Looks at the next time that month
     comes round, then the year after; if nothing is free, it shows the month's first
     night and compute() explains what's full. */
  function firstOpenIn(m) {
    const a0 = parse(checkin.value), b0 = parse(checkout.value);
    let nights = a0 && b0 ? Math.round((b0 - a0) / 86400000) : 4;
    if (!(nights >= MIN_NIGHTS && nights <= MAX_NIGHTS)) nights = 4;
    const first = addDays(today, 1);
    const startOf = year => { const d = new Date(year, m, 1); return d < first ? new Date(first) : d; };
    const year0 = first.getFullYear() + (m < first.getMonth() ? 1 : 0);
    for (const year of [year0, year0 + 1]) {
      for (let d = startOf(year); d.getMonth() === m; d = addDays(d, 1)) {
        if (availability(villa.value, d, nights).free > 0) return { a: d, nights };
      }
    }
    return { a: startOf(year0), nights };
  }

  document.querySelectorAll(".month__go").forEach(btn => btn.addEventListener("click", () => {
    const { a, nights } = firstOpenIn(Number(btn.dataset.month));
    checkin.value = iso(a);
    checkout.value = iso(addDays(a, nights));
    requestForm.hidden = true; confirmBox.hidden = true; bookForm.hidden = false;
    compute();
    $("booking").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    setTimeout(() => checkin.focus({ preventScroll: true }), 400);
  }));

  /* ---------- Messenger / Viber, shown only when configured ---------- */
  function renderContact() {
    const el = $("contact"), links = [];
    if (CFG.messenger) links.push(`<a href="https://m.me/${encodeURIComponent(CFG.messenger)}" target="_blank" rel="noopener">Messenger</a>`);
    if (CFG.viber) links.push(`<a href="viber://chat?number=${encodeURIComponent(CFG.viber)}">Viber</a>`);
    el.hidden = links.length === 0;
    if (links.length) el.innerHTML = t("contact", links.join(t("or")));
  }

  renderContact();
  compute();
})();
