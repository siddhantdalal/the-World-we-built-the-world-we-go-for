/* Shared renderer for every trip page.
   A trip page loads its own data.js (window.TRIP), credits.js and vault.js,
   then this file. Sections without data are simply skipped. */
(() => {
  "use strict";
  const T = window.TRIP;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const img = (k) => `img/${k}.jpg`;
  const LS = { checks: `${T.slug}:checklist`, pass: `${T.slug}:vault` };
  const pad = (n) => String(n).padStart(2, "0");
  const tel = (p) => p.replace(/[^\d+]/g, "");

  /* Icons: paths from Lucide (ISC licence) */
  const P = {
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    train: '<path d="M8 3.1V7a4 4 0 0 0 8 0V3.1"/><path d="m9 15-1-1"/><path d="m15 15 1-1"/><path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"/><path d="m8 19-2 3"/><path d="m16 19 2 3"/>',
    hotel: '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',
    ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
    note: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    unlock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    web: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    idea: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    bag: '<path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2"/><path d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14"/><path d="M10 20h4"/><circle cx="16" cy="20" r="2"/><circle cx="8" cy="20" r="2"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    left: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    cal: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M8 18h.01"/>',
    up: '<path d="m18 15-6-6-6 6"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'
  };
  const ic = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.note}</svg>`;
  const winBar = (file, meta = "") => `<div class="win-bar"><span class="dots"><i></i><i></i><i></i></span><span class="file">${esc(file)}</span><span class="meta">${meta}</span></div>`;
  const secret = (path) => `<span class="secret locked" data-k="${esc(path)}" role="button" tabindex="0" title="In the encrypted vault: unlock to view">${ic("lock")}locked</span>`;
  const PV = T.provider;
  /* small badge for single booked items, full-logo chip for whole cards */
  const mmtBadge = (label = "booked") => PV
    ? `<span class="mmt" title="Part of our ${esc(PV.name)} booking"><img src="${esc(PV.icon)}" alt="${esc(PV.name)}">${esc(label)}</span>`
    : `<span class="tag booked">${ic("check")}${esc(label)}</span>`;
  const logoChip = () => PV
    ? `<span class="mmt-logo" title="Booked on ${esc(PV.name)}"><img src="${esc(PV.logo)}" alt="${esc(PV.name)}"></span>`
    : `<span class="tag booked">booked</span>`;
  /* things we reserve ourselves (not in the package): book: {...} until done, then booked: "us" */
  const toBook = (e) => e.book && e.booked !== "us";
  const bookTag = (opt) => `<span class="tag book">${ic("cal")}book ahead${opt ? " · optional" : ""}</span>`;
  const usTag = () => `<span class="tag booked">${ic("check")}booked by us</span>`;
  const KIND = { flight: "flight", train: "transit", hotel: "stay", ticket: "ticket", walk: "explore", food: "food", note: "note", alert: "todo" };

  /* ------------------------------------------------------------------ HERO */
  function hero() {
    document.title = `${T.title} · ${T.travellers.join(" & ")}`;
    $(".hero-bg").style.backgroundImage = `url("${img(T.heroImg || "hero")}")`;
    $("#hero-credit").textContent = T.heroCredit ? `photo: ${T.heroCredit}` : "";
    $("#hero-title").innerHTML = `${esc(T.title)}${T.glyph ? `<span class="glyph">${esc(T.glyph)}</span>` : ""}`;
    const stops = T.route.filter((r) => !r.home).map((r) => esc(r.city));
    $("#hero-route").innerHTML = stops.join('<span class="arr">→</span>');
    const d0 = new Date(T.departure), d1 = new Date(T.homecoming);
    const f = (d) => d.toISOString().slice(0, 10);
    $("#hero-meta").innerHTML = [`${f(d0)} → ${f(d1)}`, T.stats && T.stats[0] ? T.stats[0].n : "", T.travellers.join(" + ").toLowerCase()].filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join("");
    typeLine($("#term-line"), `cd ~/trips/${T.slug} && cat README.md`);
    tick(); setInterval(tick, 1000);
  }
  function typeLine(el, text) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.innerHTML = `<span class="p">➜</span> <span class="c-cyan">~</span> <span class="t"></span><span class="cursor"></span>`;
    const t = $(".t", el);
    if (reduce) { t.textContent = text; return; }
    let i = 0;
    const step = () => { t.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(step, 28 + Math.random() * 40); };
    setTimeout(step, 500);
  }
  function tick() {
    const now = Date.now(), dep = Date.parse(T.departure), back = Date.parse(T.homecoming);
    const el = $("#countdown");
    if (now < dep) {
      let s = Math.floor((dep - now) / 1000);
      const d = Math.floor(s / 86400); s -= d * 86400;
      const h = Math.floor(s / 3600); s -= h * 3600;
      const m = Math.floor(s / 60); s -= m * 60;
      const box = (v, l) => `<div class="cd"><b>${pad(v)}</b><span>${l}</span></div>`;
      el.innerHTML = box(d, "days") + box(h, "hrs") + box(m, "min") + box(s, "sec") + `<div class="cd-label">${esc(T.countdownLabel || "until we leave")}</div>`;
    } else if (now < back) {
      const td = todayDay();
      el.innerHTML = `<a class="cd-live" href="#day-${td ? td.n : 0}">${ic("sun")} live · day ${td ? td.n : "?"}${td ? ` · ${esc(td.title)}` : ""} →</a>`;
    } else {
      el.innerHTML = `<div class="cd-live">${ic("check")} trip complete · welcome home</div>`;
    }
  }
  const localDate = () => new Intl.DateTimeFormat("en-CA", { timeZone: T.timezone || "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const todayDay = () => T.days.find((x) => x.date === localDate());
  const live = () => Date.now() > Date.parse(T.departure) && Date.now() < Date.parse(T.homecoming);

  /* -------------------------------------------------------------- OVERVIEW */
  function overview() {
    $("#stats").innerHTML = (T.stats || []).map((s) => `<div class="stat"><b>${esc(s.n)}</b><span>${esc(s.label)}</span></div>`).join("");
    const modes = T.routeModes || [];
    $("#route").innerHTML = T.route.map((r, i) => `
      <div class="stop ${r.home ? "home" : ""}">
        <div class="node">${r.home ? esc(r.code) : `<span class="l">${esc(r.local || r.code)}</span>`}</div>
        <b>${esc(r.city)}</b><small>${r.nights ? r.nights + " nights" : esc(r.note || "")}</small>
      </div>${i < T.route.length - 1 ? `<div class="hop">${ic(modes[i] || "arrow")}</div>` : ""}`).join("");
    $("#chapters").innerHTML = (T.cities || []).map((c) => `
      <a class="chapter win reveal" href="#day-${c.day ?? 0}">
        ${winBar(`${c.id}.md`, `<span class="tag acc">${c.nights}N</span>`)}
        <div class="ph"><img src="${img(c.img)}" alt="${esc(c.name)}" loading="lazy">${c.local ? `<span class="l">${esc(c.local)}</span>` : ""}</div>
        <div class="bd"><div class="meta">${esc(c.dates)}</div><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p></div>
      </a>`).join("");
  }

  /* what's in the booking, and how to read the badges */
  function bookingInfo() {
    if (!PV) return;
    $("#booking-banner").innerHTML = `
      <div class="win-bar"><span class="dots"><i></i><i></i><i></i></span><span class="file">booking</span><span class="meta">${mmtBadge("confirmed")}</span></div>
      <div class="bb">
        <div class="bb-logo"><img src="${esc(PV.logo)}" alt="${esc(PV.name)}"></div>
        <div>
          <div class="bb-title">${esc(T.packageName)}</div>
          <div class="bb-meta">booked on ${esc(PV.name)} · confirmed ${esc(T.bookedOn)} · booking id ${secret("booking.mmtId")}</div>
          <div class="chips">${(PV.includes || []).map((i) => `<span class="chip">${ic("check")}${esc(i)}</span>`).join("")}</div>
        </div>
      </div>`;
    $("#legend").innerHTML = `
      <span>${mmtBadge()} part of our ${esc(PV.name)} booking</span>
      <span><span class="tag idea">${ic("idea")}idea</span> optional, not booked</span>
      <span>${bookTag()} not booked yet: we reserve it before we go</span>
      ${T.days.some((d) => d.events.some((e) => e.booked === "us")) ? `<span>${usTag()} we booked it ourselves</span>` : ""}
      <span><span class="tag dim">no badge</span> our own plan, nothing to book</span>`;
  }

  /* everything we still have to reserve ourselves, in one list */
  function toBookList() {
    const el = $("#tobook");
    if (!el) return;
    const rows = T.days.flatMap((d) => d.events.filter((e) => e.book).map((e) => ({ d, e })));
    if (!rows.length) { el.remove(); return; }
    const need = rows.filter(({ e }) => toBook(e) && !e.book.optional).length;
    el.innerHTML = winBar("to-book.todo", need ? `<span class="tag book">${ic("cal")}${need} still to book</span>` : `<span class="tag booked">${ic("check")}all booked</span>`) + `
      <div class="tb-lead">${ic("cal")}<span><b>Book these ourselves.</b> They are not in ${PV ? `our ${esc(PV.name)} booking` : "any booking yet"}, and some sell out.</span></div>
      <ul class="tb-list">${rows.map(({ d, e }) => {
        const done = e.booked === "us";
        return `
        <li class="tb ${done ? "done" : ""}">
          <span class="tb-st">${done ? usTag() : bookTag(e.book.optional)}</span>
          <div class="tb-b"><b>${esc(e.book.name)}</b>${done ? "" : `<p>${esc(e.book.how)}${e.book.link ? ` <a href="${esc(e.book.link)}" target="_blank" rel="noopener">booking page ↗</a>` : ""}</p>`}</div>
          <a class="tb-day" href="#day-${d.n}">day ${pad(d.n)} · ${esc(d.label)}${ic("arrow")}</a>
        </li>`;
      }).join("")}</ul>`;
  }

  /* ------------------------------------------------------------------ DAYS */
  /* Each day is a collapsed card (photo, title, summary). Opening one closes
     the others; a bar under the top bar says which day you are reading. */
  function days() {
    const today = localDate();
    $("#days").innerHTML = T.days.map((d, i) => {
      const cls = d.date === today ? "is-today" : live() && d.date < today ? "is-past" : "";
      const evs = d.events.map((e) => `
        <li class="ev ${e.type === "alert" ? "alert" : ""}">
          <span class="ev-time">${esc(e.time)}</span>
          <span class="ev-text"><span class="kind">[${KIND[e.type] || e.type}]</span>${esc(e.text)}${e.booked === true ? mmtBadge() : ""}${e.booked === "us" ? usTag() : toBook(e) ? bookTag(e.book.optional) : ""}${toBook(e) ? `<span class="ev-book">${ic("cal")}<span>${esc(e.book.how)}${e.book.link ? ` <a href="${esc(e.book.link)}" target="_blank" rel="noopener">booking page ↗</a>` : ""}</span></span>` : ""}</span>
        </li>`).join("");
      const ideas = (d.ideas || []).map((k) => T.ideas && T.ideas[k]).filter(Boolean);
      const nb = d.events.filter((e) => e.booked === true).length;
      const must = d.events.filter((e) => toBook(e) && !e.book.optional).length;
      const opt = d.events.filter((e) => toBook(e) && e.book.optional).length;
      const next = T.days[i + 1];
      const peek = [`${d.events.length} stops`, nb ? `${nb} booked` : "", ideas.length ? `${ideas.length} ideas` : ""].filter(Boolean);
      const bookPeek = must || opt ? `<span class="pk-book">${ic("cal")}${must ? `${must} to book ahead` : "optional booking"}</span>` : "";
      return `
      <article class="day ${cls}" id="day-${d.n}" data-n="${d.n}">
        <div class="day-meta" data-toggle>
          <div class="num"><small>day</small>${pad(d.n)}</div>
          <div class="date">${esc(d.label)}</div>
          <div class="city">${esc(d.city)}</div>
          <span class="tag acc today-tag">● today</span>
          ${d.glyph ? `<div class="gl">${esc(d.glyph)}</div>` : ""}
        </div>
        <div class="win reveal">
          <div data-toggle>${winBar(`day-${pad(d.n)}.md`, nb ? mmtBadge("in booking") : `<span class="tag idea">free day · nothing booked</span>`)}</div>
          <div class="day-head" data-toggle role="button" tabindex="0" aria-expanded="false" aria-controls="day-${d.n}-more">
            <div class="day-img"><img src="${img(d.img)}" alt="" loading="lazy"></div>
            <div class="day-body">
              <h3>${esc(d.title)}</h3>
              <p class="summary">${esc(d.summary)}</p>
              <div class="day-peek">${peek.map((x) => `<span>${esc(x)}</span>`).join("")}${bookPeek}<span class="day-toggle"><span class="o">open the plan</span><span class="c">close</span>${ic("down")}</span></div>
            </div>
          </div>
          <div class="day-more" id="day-${d.n}-more" inert>
            <div class="day-more-in"><div class="day-body">
              <ol class="events">${evs}</ol>
              ${ideas.length ? `<div class="ideas"><div class="h">${ic("idea")}// ideas, not booked</div><div class="idea-row">${ideas.map(ideaCard).join("")}</div></div>` : ""}
              ${d.tips && d.tips.length ? `<div class="tips"><div class="h">/* good to know */</div><ul>${d.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}
              <div class="day-foot">
                <button class="btn" type="button" data-close>${ic("up")}close day ${pad(d.n)}</button>
                ${next ? `<a class="btn" href="#day-${next.n}">day ${pad(next.n)} · ${esc(next.city)}${ic("arrow")}</a>` : ""}
              </div>
            </div></div>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  function dayNav() {
    const root = document.documentElement;
    const list = $("#days");
    const els = $$(".day", list);
    if (!els.length) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const topbar = $(".topbar");
    const setTop = () => root.style.setProperty("--top-h", `${topbar ? topbar.offsetHeight : 0}px`);
    setTop();
    if (topbar && window.ResizeObserver) new ResizeObserver(setTop).observe(topbar);

    /* the bar */
    const bar = document.createElement("nav");
    bar.className = "daybar"; bar.id = "daybar"; bar.inert = true;
    bar.setAttribute("aria-label", "Which day");
    bar.innerHTML = `
      <div class="wrap db-row">
        <button class="db-btn" type="button" data-step="-1" aria-label="Previous day">${ic("chevL")}</button>
        <button class="db-cur" type="button" title="Go to the top of this day">
          <b class="db-n"></b><span class="db-date"></span><span class="db-where"></span>
        </button>
        <span class="db-chips">${T.days.map((d) => `<button class="db-chip" type="button" data-n="${d.n}" title="Day ${d.n} · ${esc(d.label)} · ${esc(d.city)}">${d.n}</button>`).join("")}</span>
        <button class="db-btn" type="button" data-step="1" aria-label="Next day">${ic("chevR")}</button>
      </div>
      <div class="db-prog">${T.days.map(() => "<i></i>").join("")}</div>`;
    document.body.appendChild(bar);
    const segs = $$(".db-prog i", bar), chips = $$(".db-chip", bar);
    const offset = () => (topbar ? topbar.offsetHeight : 0) + bar.offsetHeight + 14;

    const jump = (y) => { root.style.scrollBehavior = "auto"; window.scrollTo(0, y); root.style.scrollBehavior = ""; };
    const toDay = (el, smooth = true) => {
      const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset());
      if (smooth && !reduce) window.scrollTo({ top: y, behavior: "smooth" }); else jump(y);
    };
    const setHash = (h) => { try { history.replaceState(null, "", h || location.pathname + location.search); } catch (x) { /* ignore */ } };
    const setOpen = (el, on, animate = true) => {
      if (!animate) el.classList.add("no-anim");
      el.classList.toggle("is-open", on);
      $(".day-head", el).setAttribute("aria-expanded", on ? "true" : "false");
      $(".day-more", el).inert = !on;
      if (!animate) { void el.offsetHeight; requestAnimationFrame(() => el.classList.remove("no-anim")); }
    };
    /* Open one day and close the rest. The others close instantly and the page
       is shifted back so the day you tapped stays where it was, then it scrolls
       to the top of that day. */
    const openDay = (n, { scroll = true, animate = true } = {}) => {
      const el = $(`#day-${n}`, list);
      if (!el) return;
      const before = el.getBoundingClientRect().top;
      els.forEach((x) => { if (x !== el && x.classList.contains("is-open")) setOpen(x, false, false); });
      const shift = el.getBoundingClientRect().top - before;
      if (Math.abs(shift) > 1) jump(window.scrollY + shift);
      if (!el.classList.contains("is-open")) setOpen(el, true, animate);
      setHash(`#day-${n}`);
      if (scroll) toDay(el, animate);
      update();
    };
    const closeDay = (el, scroll) => {
      setOpen(el, false);
      if (location.hash === `#${el.id}`) setHash("");
      if (scroll && el.getBoundingClientRect().top < offset()) toDay(el);
    };

    list.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const el = e.target.closest(".day");
      if (!el) return;
      if (e.target.closest("[data-close]")) { closeDay(el, true); return; }
      if (!e.target.closest("[data-toggle]")) return;
      if (el.classList.contains("is-open")) closeDay(el, false); else openDay(el.dataset.n);
    });
    list.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.matches(".day-head")) {
        e.preventDefault();
        const el = e.target.closest(".day");
        if (el.classList.contains("is-open")) closeDay(el, false); else openDay(el.dataset.n);
      }
    });
    /* every "#day-N" link on the page (overview cards, experiences, today) opens that day */
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#day-"]');
      if (!a || !$(a.getAttribute("href"), list)) return;
      e.preventDefault();
      openDay(a.getAttribute("href").slice(5));
    });
    window.addEventListener("hashchange", () => {
      const m = location.hash.match(/^#day-(\d+)$/);
      if (m) openDay(m[1]);
    });

    /* which day is under the reading line */
    let cur = -1, shown = false, ticking = false;
    function update() {
      ticking = false;
      const line = offset() + 24;
      const first = els[0].getBoundingClientRect(), last = els[els.length - 1].getBoundingClientRect();
      const show = first.top <= line && last.bottom > line;
      if (show !== shown) {
        shown = show; bar.classList.toggle("show", show); bar.inert = !show;
        document.body.classList.toggle("db-on", show);
      }
      let idx = 0;
      els.forEach((el, i) => { if (el.getBoundingClientRect().top <= line) idx = i; });
      if (idx !== cur) { cur = idx; paint(); }
      chips.forEach((c, i) => c.classList.toggle("open", els[i].classList.contains("is-open")));
    }
    function paint() {
      const d = T.days[cur];
      $(".db-n", bar).textContent = `day ${pad(d.n)}`;
      $(".db-date", bar).textContent = d.label;
      $(".db-where", bar).innerHTML = `${esc(d.city)}<span class="db-title"> · ${esc(d.title)}</span>${d.date === localDate() ? ' <span class="db-today">● today</span>' : ""}`;
      segs.forEach((s, i) => { s.className = i < cur ? "past" : i === cur ? "on" : ""; });
      chips.forEach((c, i) => c.classList.toggle("on", i === cur));
      $('[data-step="-1"]', bar).disabled = cur === 0;
      $('[data-step="1"]', bar).disabled = cur === els.length - 1;
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    bar.addEventListener("click", (e) => {
      const step = e.target.closest("[data-step]");
      const chip = e.target.closest(".db-chip");
      if (step) openDay(T.days[Math.min(els.length - 1, Math.max(0, cur + Number(step.dataset.step)))].n);
      else if (chip) openDay(chip.dataset.n);
      else if (e.target.closest(".db-cur")) openDay(T.days[cur].n);
    });

    /* start: the day in the link, or today while we're away; otherwise all closed */
    const m = location.hash.match(/^#day-(\d+)$/);
    const td = live() ? todayDay() : null;
    const start = m ? m[1] : td ? td.n : null;
    if (start != null && $(`#day-${start}`, list)) {
      openDay(start, { scroll: !!m, animate: false });
      let touched = false;
      ["wheel", "touchstart", "keydown"].forEach((ev) => window.addEventListener(ev, () => { touched = true; }, { once: true, passive: true }));
      if (m) window.addEventListener("load", () => { if (!touched) toDay($(`#day-${start}`, list), false); }, { once: true });
    }
    update();
  }
  const ideaCard = (i) => `
    <div class="idea">
      <img src="${img(i.img)}" alt="${esc(i.name)}" loading="lazy">
      <div class="idea-b"><b>${esc(i.name)}</b>${i.local ? `<span class="l">${esc(i.local)}</span>` : ""}
        <p>${esc(i.text)}</p>${i.book ? `<span class="near bk">${ic("cal")}${esc(i.book)}</span>` : ""}<span class="near">${ic("pin")}${esc(i.near)}</span></div>
    </div>`;

  /* --------------------------------------------------------------- FLIGHTS */
  function flights() {
    if (!T.flights) return;
    const logo = (f) => {
      const code = f.no.split(" ")[0];
      const bg = { AI: "#C8102E", NH: "#13448F" }[code] || "#334155";
      return `<span class="logo" style="background:${bg}">${esc(code)}</span>`;
    };
    $("#passes").innerHTML = T.flights.map((f) => `
      <article class="pass win reveal" id="flight-${esc(f.id)}">
        <div class="pass-main">
          <div class="pass-top">
            <div class="airline">${logo(f)}<div>${esc(f.airline)}<br><small>${esc(f.no)} · ${esc(f.cls)}</small></div></div>
            <div class="pass-tags">${logoChip()}${f.overnight ? `<span class="tag info">${ic("clock")}overnight</span>` : `<span class="tag dim">day ${f.day}</span>`}</div>
          </div>
          <div class="legs">
            <div class="leg"><div class="code">${esc(f.from.code)}</div><div class="time">${esc(f.from.time)}</div><div class="where">${esc(f.from.date)}<br>${esc(f.from.city)} · ${esc(f.from.terminal)}</div></div>
            <div class="fline"><div class="bar">${ic("plane")}</div><small>${esc(f.duration)}</small></div>
            <div class="leg to"><div class="code">${esc(f.to.code)}</div><div class="time">${esc(f.to.time)}</div><div class="where">${esc(f.to.date)}<br>${esc(f.to.city)} · ${esc(f.to.terminal)}</div></div>
          </div>
          <div class="pass-foot"><span>${ic("bag")}${esc(f.baggage)}</span><span>${ic("note")}${esc(f.note)}</span></div>
        </div>
        <div class="pass-stub kvs">
          <div><label>pnr</label>${secret("flights.pnr")}</div>
          <div><label>seats</label><span>web check-in</span></div>
          ${T.travellers.map((n, i) => `<div><label>e-ticket.${esc(n.toLowerCase())}</label>${secret(`travellers.${i}.eticket`)}</div>`).join("")}
        </div>
      </article>`).join("");
    $("#rules").innerHTML = (T.flightRules || []).map((r, i) => `<p><b>rule_${i + 1}</b><span>${esc(r)}</span></p>`).join("");
  }

  /* ---------------------------------------------------------------- HOTELS */
  function hotels() {
    if (!T.hotels) return;
    $("#stay-list").innerHTML = T.hotels.map((h) => `
      <article class="win reveal" id="stay-${esc(h.id)}">
        ${winBar(`stays/${h.id}.yml`, `${logoChip()}<span class="tag acc">${h.nights} nights</span>`)}
        <div class="stay-grid">
          <div class="stay-img"><img src="${img(h.img)}" alt="${esc(h.city)} neighbourhood" loading="lazy"><span class="cap">${esc(h.city)} · neighbourhood</span></div>
          <div class="stay-b">
            <div class="stars">${ic("star").repeat(h.stars || 0)}</div>
            <h3>${esc(h.name)}</h3>
            <div class="inout">
              <div><label>check_in</label><b>${esc(h.checkIn.time)}</b><small>${esc(h.checkIn.date)}</small></div>
              <div><label>check_out</label><b>${esc(h.checkOut.time)}</b><small>${esc(h.checkOut.date)}</small></div>
            </div>
            ${h.flag ? `<div class="warnbox">${ic("alert")}<span><b>WARN</b> ${esc(h.flag)}</span></div>` : ""}
            <dl class="props">
              <dt>room</dt><dd>${esc(h.room)} · ${esc(h.guests)}</dd>
              <dt>meals</dt><dd>${esc(h.meals)}</dd>
              <dt>address</dt><dd>${esc(h.address)}</dd>
              <dt>getting_there</dt><dd>${esc(h.access)}</dd>
              <dt>booked_via</dt><dd>${esc(h.vendor)}</dd>
            </dl>
            <div class="chips">${h.inclusions.map((i) => `<span class="chip">${ic("check")}${esc(i)}</span>`).join("")}</div>
            <p class="about">${esc(h.about)}</p>
            <div class="actions">
              <a class="btn primary" href="${esc(h.maps)}" target="_blank" rel="noopener">${ic("pin")}directions</a>
              <a class="btn" href="tel:${tel(h.phone)}">${ic("phone")}${esc(h.phone)}</a>
              <a class="btn" href="mailto:${esc(h.email)}">${ic("mail")}email</a>
            </div>
            <div class="refs"><span>hotel_ref: ${secret(`hotels.${h.id}.ref`)}</span><span>hotel_pnr: ${secret(`hotels.${h.id}.pnr`)}</span></div>
          </div>
        </div>
      </article>`).join("");
    if (T.hotelFinePrint) $("#hotel-fine").innerHTML = `${ic("note")}<span>// ${esc(T.hotelFinePrint)}</span>`;
  }

  /* ----------------------------------------------------------- EXPERIENCES */
  function experiences() {
    if (!T.experiences) return;
    $("#exps").innerHTML = T.experiences.map((x) => {
      const [dow, dd, mon] = x.date.replace(",", "").split(" ");
      return `
      <article class="exp win reveal" id="exp-${esc(x.id)}">
        ${winBar(`experiences/${x.id}.md`, logoChip())}
        <div class="exp-grid">
          <div class="exp-img"><img src="${img(x.img)}" alt="${esc(x.name)}" loading="lazy">
            <div class="date-tag"><small>${esc(dow.toUpperCase())}</small><b>${esc(dd)}</b><small>${esc(mon.toUpperCase())}</small></div></div>
          <div class="exp-b">
            <div class="eyebrow">day_${pad(x.day)} · ${esc(x.city.toLowerCase())}</div>
            <h3>${esc(x.name)}</h3>
            ${x.local ? `<div class="l">${esc(x.local)}</div>` : ""}
            <p class="about">${esc(x.about)}</p>
            <div class="diff">${x.includes.map((i) => `<div class="add">+ ${esc(i)}</div>`).join("")}${x.excludes.map((i) => `<div class="del">- ${esc(i)}</div>`).join("")}</div>
            <details open><summary><span>booking</span></summary>
              <p>${esc(x.plan)}</p>
              <p class="mono" style="font-size:.82rem">pnr: ${secret(`activities.${x.id}.pnr`)} · ref: ${secret(`activities.${x.id}.ref`)}</p>
              <ul>${x.redeem.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
            </details>
            <details><summary><span>getting there</span></summary><p>${esc(x.access)}</p></details>
            <details><summary><span>tips</span></summary><ul>${x.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></details>
            <div class="actions"><a class="btn" href="${esc(x.link)}" target="_blank" rel="noopener">${ic("ext")}official site</a><a class="btn" href="#day-${x.day}">${ic("arrow")}day ${x.day}</a></div>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  /* ------------------------------------------------------------------- MAP */
  let map;
  function mapInit() {
    const el = $("#map");
    if (!T.places) return;
    if (!window.L) { el.innerHTML = `<div class="map-fallback">// map needs an internet connection</div>`; return; }
    map = L.map(el, { scrollWheelZoom: false });
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 19, subdomains: "abcd",
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);
    if (T.journeyLine) L.polyline(T.journeyLine, { color: getComputedStyle(document.body).getPropertyValue("--accent").trim() || "#4ADE80", weight: 2, opacity: .7, dashArray: "5 7" }).addTo(map);
    const label = { hotel: "our hotel", booked: "booked", idea: "idea", air: "airport" };
    T.places.forEach((p) => {
      L.marker([p.lat, p.lng], { title: p.name, icon: L.divIcon({ className: "", html: `<span class="mk ${p.type}"></span>`, iconSize: [14, 14], iconAnchor: [7, 7] }) })
        .bindPopup(`<b>${esc(p.name)}</b><br><span style="color:#6C7A8E">${label[p.type] || p.type}</span><br><a href="https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}" target="_blank" rel="noopener">open in google maps ↗</a>`)
        .addTo(map);
    });
    const regions = T.regions || [{ id: "all", label: "All" }];
    $("#map-seg").innerHTML = regions.map((r, i) => `<button type="button" data-r="${esc(r.id)}" class="${i === 0 ? "on" : ""}">${esc(r.label.toLowerCase())}</button>`).join("");
    $$("#map-seg button").forEach((b) => b.addEventListener("click", () => {
      $$("#map-seg button").forEach((x) => x.classList.toggle("on", x === b));
      fit(b.dataset.r);
    }));
    fit("all");
  }
  function fit(r) {
    const pts = T.places.filter((p) => r === "all" || p.region === r).map((p) => [p.lat, p.lng]);
    if (pts.length) map.fitBounds(pts, { padding: [36, 36], maxZoom: 14 });
  }

  /* ---------------------------------------------------------- GOOD TO KNOW */
  function know() {
    $("#logs").innerHTML = (T.heads || []).map((h) => {
      const lv = h.icon === "alert" ? "warn" : "info";
      return `<div class="log ${lv}"><span class="lv">[${lv.toUpperCase()}]</span><div><h4>${esc(h.title)}</h4><p>${esc(h.text)}</p></div></div>`;
    }).join("");
    $("#env").innerHTML = (T.basics || []).map((b) => `<div><span class="k">${esc(b.k.toUpperCase().replace(/\W+/g, "_"))}</span><span class="eq">=</span><span class="v">"${esc(b.v)}"</span></div>`).join("");
    if (T.phrases) $("#phrases").innerHTML = T.phrases.map((p) => `<div class="phrase"><div class="j">${esc(p.local)}</div><div class="r">${esc(p.ro)}</div><div class="e">${esc(p.en)}</div></div>`).join("");
    else $("#phrases-win").remove();
  }

  /* ------------------------------------------------------------- CHECKLIST */
  function checklist() {
    if (!T.checklist) return;
    let state = {};
    try { state = JSON.parse(localStorage.getItem(LS.checks) || "{}"); } catch (e) { state = {}; }
    $("#todos").innerHTML = T.checklist.map((g) => `
      <div class="todo-group"><h3>${esc(g.group)}</h3><ul class="todos">
        ${g.items.map((it) => `<li class="todo"><input type="checkbox" id="t-${esc(it.id)}" data-id="${esc(it.id)}" ${state[it.id] ? "checked" : ""}><label for="t-${esc(it.id)}"><span class="box"></span><span class="t">${it.book ? `<span class="tag book">${ic("cal")}book</span> ` : ""}${esc(it.text)}</span></label></li>`).join("")}
      </ul></div>`).join("");
    const update = () => {
      const all = $$("#todos input"), done = all.filter((i) => i.checked).length, pct = Math.round((done / all.length) * 100);
      const n = 20, on = Math.round((done / all.length) * n);
      $("#prog-num").textContent = `${pct}%`;
      $("#prog-bar").innerHTML = `[${"█".repeat(on)}<span class="off">${"░".repeat(n - on)}</span>]`;
      $("#prog-text").textContent = done === all.length ? "all done. ready to fly ✈" : `${done}/${all.length} done · ${all.length - done} to go`;
    };
    $("#todos").addEventListener("change", (e) => {
      if (!e.target.matches("input")) return;
      state[e.target.dataset.id] = e.target.checked;
      try { localStorage.setItem(LS.checks, JSON.stringify(state)); } catch (err) { /* private mode */ }
      update();
    });
    update();
  }

  /* ----------------------------------------------------------------- VAULT */
  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  async function decrypt(pass) {
    const V = window.VAULT;
    if (!V) throw new Error("novault");
    const km = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64(V.salt), iterations: V.iter, hash: "SHA-256" }, km, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(V.iv) }, key, b64(V.ct));
    return JSON.parse(new TextDecoder().decode(pt));
  }
  const get = (o, path) => path.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
  const copyBtn = (v) => `<button class="copy" type="button" data-copy="${esc(v)}" aria-label="Copy">${ic("copy")}</button>`;
  const vrow = (k, v) => (v == null || v === "" ? "" : `<div class="vrow"><span>${esc(k)}</span><b>${esc(v)}</b>${copyBtn(v)}</div>`);

  function vault() {
    const form = $("#vault-form"), err = $("#vault-err");
    if (!window.VAULT) err.textContent = "// vault not set up yet";
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const pass = $("#vault-pass").value;
      if (!pass) return;
      err.className = "err ok"; err.textContent = "decrypting…";
      try {
        const data = await decrypt(pass);
        if ($("#vault-remember").checked) { try { localStorage.setItem(LS.pass, pass); } catch (x) { /* ignore */ } }
        openVault(data);
      } catch (x) {
        err.className = "err";
        err.textContent = x.message === "novault" ? "// vault not set up yet" : "error: wrong passphrase. try again";
      }
    });
    document.addEventListener("click", (e) => {
      if (e.target.closest(".secret.locked")) {
        $("#vault").scrollIntoView({ behavior: "smooth" });
        setTimeout(() => { const p = $("#vault-pass"); if (p) p.focus({ preventScroll: true }); }, 700);
      }
      const c = e.target.closest(".copy");
      if (c && navigator.clipboard) {
        navigator.clipboard.writeText(c.dataset.copy).then(() => {
          c.classList.add("done"); c.innerHTML = ic("check");
          setTimeout(() => { c.classList.remove("done"); c.innerHTML = ic("copy"); }, 1400);
        });
      }
      if (e.target.closest("#vault-lock")) { try { localStorage.removeItem(LS.pass); } catch (x) { /* ignore */ } location.reload(); }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches(".secret.locked")) e.target.click(); });
    let saved = null;
    try { saved = localStorage.getItem(LS.pass); } catch (x) { /* ignore */ }
    if (saved && window.VAULT) decrypt(saved).then(openVault).catch(() => { try { localStorage.removeItem(LS.pass); } catch (x) { /* ignore */ } });
  }
  function openVault(v) {
    $$(".secret").forEach((s) => {
      const val = get(v, s.dataset.k);
      s.classList.remove("locked"); s.removeAttribute("role"); s.removeAttribute("tabindex"); s.removeAttribute("title");
      s.textContent = val ?? "-";
    });
    const nameOf = (list, id) => ((T[list] || []).find((x) => x.id === id) || {}).name || id;
    $("#lock").hidden = true;
    $("#vault-open").hidden = false;
    const card = (title, rows) => `<div class="vcard win">${`<h4>${esc(title)}</h4>`}${rows}</div>`;
    $("#vault-grid").innerHTML = [
      v.booking && card("booking", vrow("booking_id", v.booking.mmtId) + vrow("confirmed", v.booking.confirmed) + vrow("package", v.booking.package)),
      v.flights && card("flights · all", vrow("pnr", v.flights.pnr) + (v.travellers || []).map((t, i) => vrow(`e-ticket.${(T.travellers[i] || "").toLowerCase()}`, t.eticket)).join("")),
      ...(v.travellers || []).map((t) => card("traveller", vrow("name", t.name) + vrow("age", t.age) + vrow("gender", t.gender))),
      ...Object.entries(v.hotels || {}).map(([k, h]) => card(nameOf("hotels", k), vrow("hotel_ref", h.ref) + vrow("hotel_pnr", h.pnr))),
      ...Object.entries(v.activities || {}).map(([k, a]) => card(nameOf("experiences", k), vrow("pnr", a.pnr) + vrow("ref", a.ref))),
      v.insurance && card("insurance", vrow("provider", v.insurance.provider) + vrow("plan", v.insurance.plan) + vrow("cover", v.insurance.cover))
    ].filter(Boolean).join("");
  }

  /* -------------------------------------------------------------- CONTACTS */
  function contacts() {
    $("#contacts").innerHTML = (T.contacts || []).map((c) => `
      <div class="contact win">
        <small>${esc(c.group.toLowerCase())}</small><b>${esc(c.name)}</b>
        ${c.detail ? `<p>${esc(c.detail)}</p>` : ""}
        ${(c.phones || []).map((p) => `<a href="tel:${tel(p)}">${ic("phone")}${esc(p)}</a>`).join("")}
        ${c.email ? `<a href="mailto:${esc(c.email)}">${ic("mail")}${esc(c.email)}</a>` : ""}
        ${c.web ? `<a href="${esc(c.web)}" target="_blank" rel="noopener">${ic("web")}${esc(c.web.replace(/^https?:\/\//, ""))}</a>` : ""}
      </div>`).join("");
    if (T.perks) $("#perks").textContent = `// ${T.perks}`;
  }

  function credits() {
    $("#credits").innerHTML = (window.CREDITS || []).map((c) =>
      `<li>${esc(c.label)}: <a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(c.author)}</a>, ${c.licenseUrl ? `<a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a>` : esc(c.license)}</li>`).join("");
  }

  /* ---------------------------------------------------------------- CHROME */
  function chrome() {
    const links = $$(".nav a");
    const spy = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      const act = $(".nav a.active");
      if (act) act.parentElement.scrollTo({ left: act.offsetLeft - 40, behavior: "smooth" });
    }), { rootMargin: "-45% 0px -50% 0px" });
    links.map((a) => $(a.getAttribute("href"))).filter(Boolean).forEach((s) => spy.observe(s));
    const rv = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach((el) => rv.observe(el));
    const td = todayDay();
    if (td && live()) { const fab = $("#fab"); fab.href = `#day-${td.n}`; fab.classList.add("show"); }
  }

  function boot() {
    if (T.accent) document.body.style.setProperty("--accent", T.accent);
    hero(); overview(); bookingInfo(); toBookList(); days(); dayNav(); flights(); hotels(); experiences(); know(); checklist(); contacts(); credits(); vault(); chrome();
    try { mapInit(); } catch (e) { $("#map").innerHTML = `<div class="map-fallback">// map failed to load</div>`; }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
