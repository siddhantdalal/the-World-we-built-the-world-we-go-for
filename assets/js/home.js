/* Home page: lists every trip in window.TRIPS (assets/js/trips.js). */
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const NAMES = ["Siddhant", "Samiksha"];
  const trips = [...(window.TRIPS || [])].sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  const now = Date.now();
  const state = (t) => (now < Date.parse(t.start) ? "upcoming" : now < Date.parse(t.end) ? "live" : "done");
  const fmt = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const left = (iso) => {
    let s = Math.max(0, Math.floor((Date.parse(iso) - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s -= d * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60);
    return `${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
  };

  $("#names").textContent = NAMES.join(" & ").toLowerCase();
  $("#yr").textContent = new Date().getFullYear();

  /* stats */
  const countries = new Set(trips.map((t) => t.country)).size;
  const cities = new Set(trips.flatMap((t) => t.cities)).size;
  const nights = trips.reduce((a, t) => a + (t.nights || 0), 0);
  $("#home-stats").innerHTML = [[trips.length, "trips"], [countries, "countries"], [cities, "cities"], [nights, "nights away"]]
    .map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");

  /* trip cards */
  const label = { upcoming: "upcoming", live: "● live now", done: "done" };
  $("#trip-grid").innerHTML = trips.map((t) => {
    const st = state(t);
    return `
    <a class="trip-card win" href="trips/${esc(t.slug)}/" style="--c:${esc(t.accent || "#4ADE80")}">
      <div class="win-bar"><span class="dots"><i></i><i></i><i></i></span><span class="file">trips/${esc(t.slug)}/</span><span class="meta">${t.provider ? `<span class="mmt-logo" title="Booked on ${esc(t.provider.name)}"><img src="${esc(t.provider.logo)}" alt="${esc(t.provider.name)}"></span>` : `<span class="tag dim">${esc(t.status)}</span>`}</span></div>
      <div class="ph"><img src="${esc(t.cover)}" alt="${esc(t.title)}" loading="lazy"><span class="tag acc st" style="color:${esc(t.accent)}">${label[st]}</span>${t.glyph ? `<span class="gl">${esc(t.glyph)}</span>` : ""}</div>
      <div class="bd">
        <h3>${esc(t.title)}</h3>
        <div class="dates">${fmt(t.start)} → ${fmt(t.end)} · ${t.nights}N</div>
        <p>${esc(t.tagline)}</p>
        <div class="foot"><span>${t.cities.map(esc).join(" → ")}</span><span class="go">open →</span></div>
      </div>
    </a>`;
  }).join("") + `<div class="trip-card win ghost"><div>+ next adventure<br><span style="color:var(--line)">// coming soon</span></div></div>`;

  /* terminal */
  const next = trips.find((t) => state(t) !== "done");
  const lines = [
    ["cmd", "whoami"],
    ["out", `${NAMES.join(" & ").toLowerCase()} · two people, one world`],
    ["cmd", "ls trips/"],
    ["out", trips.map((t) => `<a href="trips/${esc(t.slug)}/" class="d">${esc(t.slug)}/</a>`).join("   ") || "(empty)"],
    ["cmd", "next --countdown"],
    ["out", next ? (state(next) === "live" ? `<span class="c-green">● ${esc(next.title)} is happening right now</span>` : `<span id="cd" class="c-amber">${left(next.start)}</span> until ${esc(next.title)} ✈`) : "nothing planned… yet"]
  ];
  const term = $("#term");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const prompt = `<span class="p">➜</span> <span class="d">~</span> `;
  let i = 0;
  const render = (partial) => {
    term.innerHTML = lines.slice(0, i).map(([k, v]) => (k === "cmd" ? `<div>${prompt}${esc(v)}</div>` : `<div>${v}</div>`)).join("") + (partial ?? `<div>${prompt}<span class="cursor"></span></div>`);
  };
  const step = () => {
    if (i >= lines.length) { render(); return; }
    const [k, v] = lines[i];
    if (k === "out" || reduce) { i++; render(); setTimeout(step, reduce ? 0 : 260); return; }
    let j = 0;
    const type = () => {
      render(`<div>${prompt}${esc(v.slice(0, ++j))}<span class="cursor"></span></div>`);
      if (j < v.length) setTimeout(type, 45 + Math.random() * 50);
      else { i++; setTimeout(step, 220); }
    };
    type();
  };
  step();
  if (next && state(next) === "upcoming") setInterval(() => { const c = $("#cd"); if (c) c.textContent = left(next.start); }, 30000);
})();
