// Merged map: the cities layer on the borders map, and the city view you enter from it (13 Dec 2026).
// Rules (Zev and the coordinator, 13 Dec 2026):
//  - One year axis. Every borders stop has a year (engine.js, eraYear); each city shows the period of its own
//    file (../atlas/cities/<id>.js) that covers that year. A city with no period covering the year is hidden.
//  - A handful of main cities per stop (main-cities.js); the others appear as you zoom in.
//  - Hidden is not "did not exist": a city whose every spot is a ruin in that year shows as a faint ruin mark,
//    only at close zoom. A city whose file does not reach that year (not yet researched) stays hidden.
//  - Click a city: a small card (its name in that period, one line, "Enter city"). Entering keeps the year;
//    going back returns to the same borders stop and view.
// The city view reuses the cities map's engine (beta/atlas/index.html): spots, town outlines, anchors.
(function(){
const CITY = ATLAS.cities;
const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const fmtY = y => y < 0 ? (-y) + " BCE" : y + " CE";
// Round only ancient years; a year after 1000 CE is shown as the data gives it (rounding 2023 to "c. 2020" misleads),
// and from 1800 on the dates are known, so no "c.".
const approx = y => { if (y >= 1000) return y; const r = Math.round(y / 50) * 50; return r === 0 ? 1 : r; };
function rangeText(a, b, exA, exB){
  if (exB === undefined) exB = exA;
  if (a >= 1800) exA = true; if (b >= 1800) exB = true;
  const same = !exA && !exB && approx(a) === approx(b);   // a short span: rounding would give "c. 650–650"
  const A = exA || same ? a : approx(a), B = b >= 2026 ? null : (exB || same ? b : approx(b));
  const cA = exA ? "" : "c. ", cB = exB ? "" : "c. ";
  if (B === null) return cA + fmtY(A) + " to today";
  if (A < 0 && B < 0) return cA + (-A) + "–" + (exA === exB ? "" : cB) + (-B) + " BCE";
  if (A > 0 && B > 0) return cA + A + "–" + (exA === exB ? "" : cB) + B + " CE";
  return cA + fmtY(A) + "–" + cB + fmtY(B);
}
const spanOf = o => o.exact && o.to - o.from === 1 ? (o.from < 0 ? -o.from + " BCE" : o.from >= 1000 ? String(o.from) : o.from + " CE") : rangeText(o.from, o.to, !!(o.exact || o.exactFrom), !!(o.exact || o.exactTo));
const phaseAt = (site, y) => site.phases.find(p => y >= p.from && y < p.to);
// Something to open: a picture or a quoted source, not only a claim whose source is still to come.
const hasEvidence = a => !!a && !!(a.quote || a.photo || (a.also || []).some(x => x.quote || x.photo));
// How complete an anchor is (27 Dec 2026). Said on the card for every piece, never guessed upwards:
//   checked:"27 Dec 2026"  the words shown were compared with the source or edition named in state
//   pending:true           the source is named but its words are not shown yet, even if a picture illustrates it
//   state:"..."           one line for this card only: what was compared, or what exactly is still missing
//   photo.find:true        the picture is of the evidence itself, not only of the place or of something similar
const levelOf = x => x.pending ? "pending" : x.quote ? (x.checked ? "checked" : "unchecked") : x.photo ? (x.photo.find ? "find" : "photo") : "named";
const LEVELS = {
  checked: ["Verified", "Every quote comes from the source named with it. Verified: an AI went back to that source and compared the words."],
  find: ["Photo evidence", "The picture shows the evidence itself."],
  photo: ["Photo only", "The picture shows the place. The evidence itself is still to come."],
  named: ["Source named", "The source is named, but nothing of it is shown yet."],
  pending: ["Quote pending", "The source is named. Its words are not shown until the edition has been seen."]
};
// Only a picture of the place, or a source still unread: the dot is pale.
// A card is badged only once it has been gone through (it then has its "shows" line): cards are done city by city.
const isPartial = a => hasEvidence(a) && !!a.shows && ![a, ...(a.also || [])].some(x => ["checked", "unchecked", "find"].includes(levelOf(x)));
// A quote not yet verified carries no badge: the map key says what "Verified" means (Zev, 28 Dec 2026).
function badge(x){
  const k = levelOf(x); if (!LEVELS[k]) return "";
  const b = mk("span", "badge b-" + k, LEVELS[k][0]);
  b.title = LEVELS[k][1]; return b;
}
// The anchor a spot shows in a period: its own, else the period's main anchor if it sits on this spot.
const anchorOf = (c, i, s, p) => (p && p.anchor) || (c.anchors[i] && c.anchors[i].site === s.id ? c.anchors[i] : null);
// The anchor to show first for a city in a year: the period's main one, else any spot's. {a, site} or null.
function firstAnchor(c, y){
  const i = c.stops.indexOf(stopAt(c, y)); if (i < 0) return null;
  const xs = c.sites.map(s => ({site: s.id, a: anchorOf(c, i, s, phaseAt(s, y))})).filter(x => hasEvidence(x.a));
  const m = c.anchors[i];
  return xs.find(x => m && x.site === m.site) || xs[0] || null;
}
// A one-off event, not a period: a short stop with exact dates, or one named by its date ("1099", "c. 722 BCE").
// A stop can say so itself with event:true or event:false.
const DATED = /^(c\. )?\d/;
const isEvent = s => s.event != null ? s.event : (!!s.exact && s.to - s.from <= 3) || (DATED.test(s.name) && s.to - s.from <= 6);
const stopSpan = s => isEvent(s) && DATED.test(s.name) ? s.name : spanOf(s);

// ---------- a city in a given year ----------
function stopAt(c, y){
  const st = c.stops, last = st[st.length - 1];
  return st.find(s => y >= s.from && y < s.to) || (y >= last.to && last.to >= 2026 ? last : null);
}
function cityAt(c, y){
  const stop = stopAt(c, y); if (!stop) return null;
  const ph = c.sites.map(s => phaseAt(s, y)).filter(Boolean);
  const cn = c.cityNames.find(n => y >= n.from && y < n.to);
  let name = (cn && cn.name) || c.name, ruin = ph.length > 0 && ph.every(p => p.state === "ruin");
  if (/^\(.*\)$/.test(name)){ name = c.name + " · " + name.slice(1, -1); ruin = true; }   // e.g. "(no town)"
  const fa = firstAnchor(c, y);
  return {stop, ruin, event: isEvent(stop), name, has: !!fa, part: !!fa && isPartial(fa.a)};
}

// Regions for the side list, from where the city lies.
const REGIONS = ["Galilee and the north", "Coast and lowlands", "Hill country", "Jordan valley", "South and Negev", "East of the Jordan", "Lebanon and Syria"];
function regionOf(c){
  const [x, y] = (c.mapAt || c.center);
  if (y >= 33.35) return REGIONS[6];   // Beirut, Sidon and Damascus (20 Dec 2026: Beirut fell into Galilee)
  if (y >= 33.1 && (x < 35.45 || x > 35.8)) return REGIONS[6];
  if (x > 35.8) return REGIONS[5];
  // East of the Jordan, the Dead Sea and the Arabah (28 Dec 2026: Petra, Kerak, Dibon, Gadara fell west). Golan stays in the north.
  if (y < 32.7 && x > (y >= 31.0 ? 35.58 : 35.0 + (y - 29.53) * 0.28)) return REGIONS[5];
  if (y < 31.45) return REGIONS[4];
  if (y >= 32.55) return REGIONS[0];
  if (x > 35.38) return REGIONS[3];
  if (x < 34.98) return REGIONS[1];
  return REGIONS[2];
}
CITY.forEach(c => c._region = regionOf(c));

function mainList(e){
  if (Array.isArray(e.main)) return e.main;
  const T = window.MAIN_CITIES || {};
  for (let k = ERAS.indexOf(e); k >= 0; k--) if (T[ERAS[k].id]) return T[ERAS[k].id];
  return [];
}

// ---------- which city a place on the borders map is ----------
// By name, never by nearness alone: Pella is not Beth-Shean though they lie 13 km apart (24 Dec 2026). A place whose
// name is not one of a city's own names (or, with spots, of a spot on that city's page) has no city here.
const NEAR = 0.2;   // degrees: keeps apart places that share a name
const ALIAS = {ashkelon: ["Ascalon"], metulla: ["Metula"], yamit: ["1972 removal"]};   // names used only on the borders map
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036fʿʾ'’‘?]/g, "").toLowerCase();
const words = s => " " + plain(s).replace(/[^\p{L}\p{N}]+/gu, " ").trim() + " ";
const parts = xs => [...new Set(xs.filter(Boolean).flatMap(x => x.split(/[·/,;()]|–(?=\p{Lu})/u)).map(words).filter(x => x.trim().length > 2))];
CITY.forEach(c => {
  c._own = parts([c.name, c.namesLine, ...c.cityNames.map(n => n.name), ...(ALIAS[c.id] || [])]);
  c._spots = parts(c.sites.flatMap(s => s.phases.map(p => p.name)));
});
function cityOf(text, at, spots){
  const t = words(text), far = n => Math.hypot((n.c.mapAt || n.c.center)[0] - at[0], (n.c.mapAt || n.c.center)[1] - at[1]);
  const pick = key => now.filter(n => far(n) < NEAR && n.c[key].some(x => t.includes(x))).sort((p, q) => far(p) - far(q))[0];
  return pick("_own") || (spots && pick("_spots")) || null;
}

// ---------- state ----------
let now = [];            // [{c, at}] for the current borders stop
let popup = null, inCity = null;
const marks = {};

function compute(){
  const e = ERAS[eraIx], y = e._y, main = mainList(e);
  // A city the borders map already names as a city-state in this stop keeps only its dot here (no second name).
  // The area's name then sits just above that dot.
  now = CITY.map(c => {
    const at = cityAt(c, y); if (!at) return null;
    at.main = main.includes(c.id) || at.event;
    return {c, at};
  }).filter(Boolean);
  e.features.filter(f => f.kind === "city" && f.label).forEach(f => {
    const n = cityOf(f.title, f.label.at); if (!n) return;
    n.at.dup = true;
    if (f._mk){ f._mk.setLngLat(n.c.mapAt || n.c.center); f._lab.classList.add("above"); }
  });
}

// ---------- markers ----------
function makeMarkers(){
  CITY.forEach(c => {
    const d = mk("div", "cmk"); d.tabIndex = -1; d.setAttribute("role", "button");
    d.append(mk("span", "cd"), mk("span", "cl", c.name));
    const go = ev => { ev.stopPropagation(); openCard(c); };
    d.addEventListener("click", go);
    d.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); go(ev); } });
    const w = mk("div"); w.appendChild(d);
    new maplibregl.Marker({element: w, anchor: "center"}).setLngLat((c.mapAt || c.center)).addTo(map);
    marks[c.id] = d;
  });
}

// Which city names show: main ones always, others from zoom 8.2, ruins from zoom 9 (a main ruin always).
// A name that would sit on an area's name or another city's name keeps only its dot (hover shows the name).
function labels(){
  if (!map || !Object.keys(marks).length) return;
  const z = map.getZoom(), shown = new Set();
  const rank = x => (x.at.main || x.at.dup ? 0 : 4) + (x.at.ruin ? 2 : 0) + (x.at.has ? 0 : 1);
  const order = now.slice().sort((a, b) => rank(a) - rank(b));
  const boxes = [];
  const grow = (r, p) => ({left: r.left - p, right: r.right + p, top: r.top - p, bottom: r.bottom + p});
  const hit = r => boxes.some(q => r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top);
  document.querySelectorAll(".alab.on:not(.hide), .arrow.on").forEach(a => boxes.push(a.getBoundingClientRect()));
  document.querySelectorAll(".panel").forEach(p => { const r = p.getBoundingClientRect(); if (r.width) boxes.push(grow(r, 4)); });
  order.forEach(({c, at}) => {
    // A city the borders map already draws as a city-state keeps its dot; the area's name stands for both.
    const vis = at.dup || (at.main || (at.ruin ? z >= 9 : z >= 8.2));
    if (!vis) return;
    shown.add(c.id);
    const d = marks[c.id];
    d.querySelector(".cl").textContent = window.T ? T(at.name) : at.name;   // translated here: the box below measures the name as shown
    d.className = "cmk on" + (at.main ? " main" : "") + (at.ruin ? " ruin" : "") + (at.event ? " ev" : "") + (at.has ? " has" : "") + (at.part ? " part" : "");
    d.tabIndex = 0; d.setAttribute("aria-label", at.name + (at.ruin ? " (ruin)" : "") + (at.has ? " (has an anchor)" : "") + ": open");
    if (at.dup){ d.classList.add("pr", "nolbl"); boxes.push(d.querySelector(".cd").getBoundingClientRect()); return; }
    // the name goes right of the dot, else left, above or below; if it fits nowhere only the dot shows
    const lbl = d.querySelector(".cl"), PL = ["pr", "pl", "pt", "pb"];
    let ok = null;
    for (const pos of PL){
      PL.forEach(k => d.classList.toggle(k, k === pos));
      const r = grow(lbl.getBoundingClientRect(), 2);
      if (!hit(r)){ ok = r; break; }
    }
    boxes.push(d.querySelector(".cd").getBoundingClientRect());
    if (ok) boxes.push(ok); else { PL.forEach(k => d.classList.toggle(k, k === "pr")); d.classList.add("nolbl"); }
  });
  CITY.forEach(c => { if (!shown.has(c.id)){ const d = marks[c.id]; d.className = "cmk"; d.tabIndex = -1; } });
}

// ---------- side list: the cities of this period, by region ----------
function sideList(){
  const box = $("clist"); box.textContent = "";
  const e = ERAS[eraIx];
  $("clisth").textContent = "Cities in " + e.year + " (" + now.length + ")";
  box.append(mk("p", "hint2", "Bold: the main cities of this period. Faint: in ruins then. Click one to fly there."));
  REGIONS.forEach(r => {
    const xs = now.filter(x => x.c._region === r).sort((a, b) => (b.at.main - a.at.main) || (a.at.ruin - b.at.ruin) || a.at.name.localeCompare(b.at.name));
    if (!xs.length) return;
    box.append(mk("h5", null, r));
    const ul = mk("ul");
    xs.forEach(({c, at}) => {
      const li = mk("li"), b = mk("button");
      b.type = "button"; b.className = (at.main ? "main" : "") + (at.ruin ? " ruin" : "") + (at.event ? " ev" : "") + (at.has ? " has" : "") + (at.part ? " part" : "");
      b.append(mk("span", "d"), mk("span", null, at.name));
      if (at.name !== c.name && !c.name.includes(at.name)) b.append(mk("small", null, "(" + c.name + ")"));
      b.addEventListener("click", () => {
        map.flyTo({center: (c.mapAt || c.center), zoom: Math.max(map.getZoom(), at.ruin ? 9.4 : 8.6), speed: 0.9, essential: true});
        map.once("moveend", () => openCard(c));
      });
      li.append(b); ul.append(li);
    });
    box.append(ul);
  });
  if (!now.length) box.append(mk("p", "hint2", "No city on the map has a period this early yet."));
}

// ---------- the small card ----------
function openCard(c){
  if (popup) popup.remove();
  const y = ERAS[eraIx]._y, at = cityAt(c, y); if (!at) return;
  const d = mk("div");
  d.append(mk("h3", null, at.name));
  if (at.name !== c.name) d.append(mk("div", "usual", "Today: " + c.name));
  d.append(mk("div", "per", stopSpan(at.stop) === at.stop.name ? at.stop.name : at.stop.name + " · " + stopSpan(at.stop)));
  const first = (at.stop.note || "").split(/(?<=[.!?])\s+/)[0];
  d.append(mk("p", "one", first));
  if (at.ruin) d.append(mk("div", "rn", "In ruins in this period."));
  const fa = firstAnchor(c, y);
  if (fa) d.append(anchorTeaser(fa.a, () => { enter(c, y); select(fa.site, false); }));
  else d.append(mk("p", "tocome", "Anchor still to come."));
  // "Enter" stays in Hebrew and Arabic until the new wording has been translated and checked.
  const b = mk("button", "enter", ((window.ATLAS_LANG || "en") === "en" ? "Explore " : "Enter ") + c.name + " →"); b.type = "button";
  b.addEventListener("click", () => enter(c, y));
  d.append(b);
  showPopup(d, c.mapAt || c.center);
}
function showPopup(d, at){
  if (popup) popup.remove();
  popup = new maplibregl.Popup({className: "cpop", offset: 12, maxWidth: "290px", focusAfterOpen: false}).setLngLat(at).setDOMContent(d).addTo(map);
  const el = popup.getElement(), first = d.querySelector("button"); if (first) first.focus({preventScroll: true, focusVisible: false});
  // Move the map just enough that no panel covers the card, now and again when its picture has loaded.
  const fit = () => {
    if (!popup || popup.getElement() !== el) return;
    const r = el.getBoundingClientRect(), m = $("map").getBoundingClientRect(), wide = innerWidth >= 760;
    const edge = (sel, side, def) => { const p = document.querySelector(sel), q = wide && p ? p.getBoundingClientRect() : null; return q && q.width ? q[side] : def; };
    const L = edge(".title", "right", m.left) + 8, R = edge(".card", "left", wide ? m.right : m.right - 44) - 8, B = edge(".time", "top", m.bottom) - 8, T0 = m.top + 8;
    const dx = r.left < L ? r.left - L : r.right > R ? r.right - R : 0, dy = r.top < T0 ? r.top - T0 : r.bottom > B ? r.bottom - B : 0;
    if (dx || dy) map.panBy([dx, dy], {duration: 350});
  };
  fit();
  const im = d.querySelector("img"); if (im) im.addEventListener("load", fit);
}
// The anchor in short: its picture and caption, or its words; then where it is from. A click opens it in full.
function anchorTeaser(a, open){
  const x = hasEvidence({quote: a.quote, photo: a.photo}) ? a : a.also.find(z => z.quote || z.photo);
  const cut = (s, n) => {   // end on a whole sentence when there is one of a fair length, else on a whole word
    if (s.length <= n) return s;
    const t = s.slice(0, n), m = /^.{40,}[.!?;](?=\s)/.exec(t);
    return m ? m[0].replace(/;$/, " …") : t.replace(/\s+\S*$/, "") + " …"; };
  const w = mk("button", "tease"); w.type = "button";
  const lr = mk("span", "lrow"); lr.append(mk("span", "label", "Anchor")); if (a.shows) lr.append(badge(x)); w.append(lr);
  if (x.role) w.append(mk("span", "role", ROLES[x.role] || x.role));
  if (x.photo){
    const im = document.createElement("img"); im.src = /^https?:|^\//.test(x.photo.src) ? x.photo.src : "../atlas/" + x.photo.src; im.alt = "";
    im.addEventListener("error", () => im.remove());
    w.append(im, mk("span", "cap", cut(x.photo.caption, 130)));
  } else {
    const q = mk("span", "q", "“" + cut(x.trans || x.quote, 150) + "”");
    if (!x.trans && x.rtl){ q.lang = x.rtl; q.dir = "rtl"; }
    w.append(q); if (x.where) w.append(mk("span", "cap", cut(x.where, 90)));
  }
  w.append(mk("span", "go", "Open the anchor →"));
  w.addEventListener("click", open);
  return w;
}
// A red event ring: the card of the city there, or, where the atlas has no city, a short note on the event.
function openPlace(e, a){
  const hit = cityOf(a.text, a.at, true);
  if (hit){ openCard(hit.c); return; }
  const d = mk("div");
  d.append(mk("h3", null, a.text), mk("div", "per", e.title + " · " + e.year), mk("p", "one", (e.note || "").split(/(?<=[.!?])\s+/)[0]));
  showPopup(d, a.at);
}

// ---------- hooks called by engine.js ----------
function onEra(quiet){
  if (popup && !quiet){ popup.remove(); popup = null; }
  compute(); sideList(); labels();
}
function mapReady(){
  makeMarkers();
  // placing the names is slow work, so while zooming do it a few times a second, not on every frame
  let last = 0;
  map.on("zoom", () => { const t = performance.now(); if (!inCity && t - last > 150){ labels(); last = performance.now(); } });
  compute(); labels();
  // #<era>/<city> enters the city in that era's year. #<city> alone (old cities-map links) enters it at its own start.
  // #y<year>/<city> (from the cities index, 20 Dec 2026) enters the city in that year. #geo/<id> is geo.js's.
  const parts = decodeURIComponent(START_HASH.slice(1)).split("/");
  if (parts[0] === "geo") return;
  const want = parts[1] || (!ERAS.some(e => e.id === parts[0]) ? parts[0] : null);
  const c = want && CITY.find(x => x.id === want);
  if (!c) return;
  const ym = /^y(-?\d+)$/.exec(parts[0]);
  setTimeout(() => {
    if (ym){
      const y = +ym[1], s = stopAt(c, y); if (!s) return;
      const k = eraFor(y, s); setEra(k, true); enter(c, y); return;
    }
    if (parts[1]){ if (cityAt(c, ERAS[eraIx]._y)){ enter(c, ERAS[eraIx]._y); return; }
      // the city begins later within this era (e.g. a village from c. 1600 in "Ottoman, 1520–1860"): enter at its first period there
      const s = c.stops.find(s => eraFor(s.from, s) === eraIx); if (s) enter(c, s.from); return; }
    const v = c.start != null ? c.start : 0.5, i = Math.min(Math.floor(v), c.stops.length - 1), s = c.stops[i];
    const y = Math.round(s.from + (v - i) * (s.to - s.from)), k = eraFor(y, s);
    setEra(k, true); enter(c, y);
  }, 300);
}
function areaHook(f, d){
  if (f.kind !== "city" || !f.label) return;
  const hit = cityOf(f.title, f.label.at, true);
  if (!hit) return;
  const b = mk("button", "debatebtn", "Enter " + hit.c.name + " in this period →"); b.type = "button";
  b.addEventListener("click", () => enter(hit.c, ERAS[eraIx]._y));
  const h3 = d.querySelector("h3"); h3.after(b);
}
window.CITIES = {onEra, areaHook, openPlace, mapReady, labels: () => { if (!inCity) labels(); }, inside: () => inCity, eventCount: () => evs.length, eventsToggled};
onEra(true);
if (ready) mapReady();

// ======================================================================================
// The city view: the cities map's engine, run inside this page for one city at a time.
// ======================================================================================
const EXT_PAINT = {
  walled:{fill:"#2c2924", fo:.22, line:"#4a4036", lw:1.6, lo:.9},
  town:  {fill:"#2c2924", fo:.20, line:"#2c2924", lw:1.2, lo:.6},
  sprawl:{fill:"#2c2924", fo:.09, line:"#2c2924", lw:1,   lo:.35, dash:[3,3]}
};
const cs = $("ct");
let cur = null, selected = null, lastSig = "", lastStop = -1, back = null, siteEls = {}, siteMarkers = [], extIds = [];

function shownYear(y, s){ return s && s.exact && s.to - s.from <= 5 ? fmtY(y) : "c. " + fmtY(approx(y)); }
// The slider runs over the city's periods only (per); an event (evs) is chosen from its own bar and held in evSel.
let per = [], evs = [], evSel = -1, stopBtns = [];
function nowAt(){   // the stop and year shown: {i, year}
  const st = cur.stops;
  if (evSel >= 0){ const s = st[evSel]; return {i: evSel, year: Math.min(Math.round((s.from + s.to) / 2), s.to - 1)}; }
  const v = parseFloat(cs.value), k = Math.min(Math.floor(v), per.length - 1), i = per[k], s = st[i];
  const y = Math.round(s.from + Math.min(v - k, 1) * (s.to - s.from));
  return {i, year: Math.min(i < st.length - 1 ? Math.min(y, s.to - 1) : y, 2026)};
}
// Where in a period its button lands: the middle, unless the spot of the period's main anchor is not on the map then
// (e.g. a village that begins late in a long period); in that case the middle of the spot's own time.
function restAt(i){
  const st = cur.stops[i], a = cur.anchors[i], s = a && cur.sites.find(x => x.id === a.site);
  if (!s || phaseAt(s, Math.round((st.from + st.to) / 2))) return 0.5;
  const p = s.phases.find(q => q.from < st.to && q.to > st.from); if (!p) return 0.5;
  return ((Math.max(p.from, st.from) + Math.min(p.to, st.to)) / 2 - st.from) / (st.to - st.from);
}
function goEvent(i){ evSel = i; cs.value = per.filter(k => k < i).length; }   // the thumb waits where the event falls
function goYear(year){
  const i = cur.stops.findIndex(s => year >= s.from && year < s.to);
  if (evs.includes(i)) return goEvent(i);
  evSel = -1;
  if (i >= 0){ const s = cur.stops[i]; cs.value = per.indexOf(i) + (year - s.from) / (s.to - s.from); return; }
  const k = per.filter(j => cur.stops[j].from <= year).length;   // no stop covers it: the end of the period before
  cs.value = k ? k - 0.001 : 0;
}
// The borders stop that goes with a year in a city: for a one-off event stop, the borders event of that year if
// there is one; otherwise the latest ordinary borders stop at or before the year.
function eraFor(year, stop){
  if (stop && isEvent(stop) && stop.to - stop.from <= 6){
    const k = ERAS.findIndex(e => e.kind === "event" && e._y >= stop.from && e._y < stop.to);
    if (k >= 0) return k;
  }
  let best = 0;
  ERAS.forEach((e, k) => { if (e.kind !== "event" && e._y <= year) best = k; });
  return best;
}
function beforeLayer(){
  const layers = map.getStyle().layers;
  const w = layers.find(l => /water|ocean|sea/i.test(l["source-layer"] || "") && l.type === "fill") || layers.find(l => /water|ocean/i.test(l.id) && l.type === "fill");
  return w ? w.id : undefined;
}

function enter(c, year){
  if (popup){ popup.remove(); popup = null; }
  if (inCity) leave(true);
  inCity = cur = c; selected = null; lastSig = ""; lastStop = -1;
  back = {era: eraIx, year, stop: stopAt(c, year), center: map.getCenter(), zoom: map.getZoom()};
  document.querySelector(".app").classList.add("incity");
  showDetail(null);
  $("maptitle").hidden = true; $("era").hidden = true; $("detail").hidden = true; $("cm").hidden = false;
  $("erarow").hidden = true; $("cityrow").hidden = false;
  // title panel
  const t = $("citytitle"); t.textContent = ""; t.hidden = false;
  const bb = mk("button", "backmap", "← Back to the whole map"); bb.type = "button"; bb.addEventListener("click", exitCity);
  // The way out stays on screen (even with the text hidden); Esc and the browser's Back button work too.
  const lb = $("leavebtn"); lb.textContent = "← Leave " + c.name + ", back to the whole map"; lb.append(mk("span", "k", "Esc")); lb.hidden = false;
  try { history.pushState({city: c.id}, "", location.href); } catch(err){}
  const h1 = mk("h1", null, c.title), tri = mk("div", "tri");
  c.tri.forEach((x, k) => { if (k) tri.append(" · "); const s = mk("span", null, x.t); if (!x.lang) s.className = "keep"; if (x.lang){ s.lang = x.lang; s.dir = "rtl"; } tri.append(s); });
  const nb = mk("button", "linkbtn", "The history of the name"); nb.type = "button"; nb.style.cssText = "all:unset;cursor:pointer;color:var(--accent);font-size:12.5px;text-decoration:underline;display:inline-block;margin-top:8px";
  nb.addEventListener("click", () => { if (selected !== "names") select("names", false); });
  const bg = mk("p", "bgera"); bg.id = "bgera";
  t.append(bb, h1, tri, nb);
  // A photo of the place as it looks (20 Dec 2026; data in ../atlas/city-photos.js). Not an anchor.
  const ph = (window.CITYPHOTOS || {})[c.id];
  if (ph){
    const fn = encodeURIComponent(ph.file.replace(/ /g, "_")), pg = "https://commons.wikimedia.org/wiki/File:" + fn;
    const f = mk("figure", "cph"), a = mk("a"), im = document.createElement("img");
    a.href = pg; a.target = "_blank"; a.rel = "noopener";
    im.src = "https://commons.wikimedia.org/wiki/Special:FilePath/" + fn + "?width=520"; im.alt = ph.caption; im.loading = "lazy";
    a.append(im); f.append(a);
    const fc = mk("figcaption", null, ph.caption + " "), cr = mk("a", null, "Photo: " + ph.credit + ", via Wikimedia Commons");
    cr.href = pg; cr.target = "_blank"; cr.rel = "noopener"; fc.append(cr); f.append(fc); t.append(f);
  }
  t.append(bg);
  // the city's own periods
  $("cstops").textContent = $("cevstops").textContent = "";
  evs = c.stops.map((s, i) => i).filter(i => isEvent(c.stops[i])); per = c.stops.map((s, i) => i).filter(i => !evs.includes(i));
  if (!per.length){ per = evs; evs = []; }
  stopBtns = c.stops.map((s, i) => {
    const ev = evs.includes(i), b = stopButton(ev, s.name, stopSpan(s), () => { if (ev) goEvent(i); else { evSel = -1; cs.value = per.indexOf(i) + restAt(i); } update(); });
    b.title = s.name === stopSpan(s) ? s.name : s.name + ", " + stopSpan(s);
    $(ev ? "cevstops" : "cstops").append(b);
    return b;
  });
  cs.max = per.length; goYear(year);
  // town outlines and spots
  const before = beforeLayer();
  c.extents.forEach((e, k) => {
    const p = EXT_PAINT[e.cls], id = "cx-" + c.id + "-" + k; delete e.on;
    map.addSource(id, {type:"geojson", data:{type:"Feature", properties:{}, geometry:{type:"Polygon", coordinates:[e.ring]}}});
    map.addLayer({id: id + "-f", type:"fill", source:id, paint:{"fill-color":p.fill, "fill-opacity":0, "fill-opacity-transition":{duration:900}}}, before);
    const lp = {"line-color":p.line, "line-width":p.lw, "line-opacity":0, "line-opacity-transition":{duration:900}};
    if (p.dash) lp["line-dasharray"] = p.dash;
    map.addLayer({id: id + "-l", type:"line", source:id, layout:{"line-join":"round"}, paint:lp}, before);
    extIds.push(id);
  });
  siteEls = {};
  c.sites.forEach(s => {
    const e = mk("div", "site"); e.setAttribute("role", "button");
    e.append(mk("span", "dot"), mk("span", "lbl"));
    const pick = () => select(s.id, false);
    e.addEventListener("click", ev => { ev.stopPropagation(); pick(); });
    e.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); pick(); } });
    const w = mk("div"); w.appendChild(e);
    siteMarkers.push(new maplibregl.Marker({element: w, anchor: "center"}).setLngLat(s.at).addTo(map));
    siteEls[s.id] = e;
  });
  map.flyTo({center: c.center, zoom: c.zoom, speed: 1.1, curve: 1.5, essential: true});
  map.once("moveend", () => { if (cur === c) declutter(); });
  update();
}

function leave(silent){
  if (!inCity) return;
  const c = cur, {year, i} = nowAt(), stop = c.stops[i];
  siteMarkers.forEach(m => m.remove()); siteMarkers = []; siteEls = {};
  extIds.forEach(id => { [id + "-f", id + "-l"].forEach(l => map.getLayer(l) && map.removeLayer(l)); if (map.getSource(id)) map.removeSource(id); });
  extIds = [];
  inCity = cur = null; selected = null; $("leavebtn").hidden = true;
  document.querySelector(".app").classList.remove("incity");
  $("maptitle").hidden = false; $("citytitle").hidden = true; $("cm").hidden = true; $("era").hidden = false;
  $("erarow").hidden = false; $("cityrow").hidden = true;
  if (silent) return;
  // Same period as when you entered: back to that borders stop and the same view. Moved in time: the stop of that year.
  const same = stop === back.stop;
  const k = same ? back.era : eraFor(year, stop);
  setEra(k);
  if (same){ map.stop(); map.flyTo({center: back.center, zoom: back.zoom, speed: 1.1, curve: 1.5, essential: true}); }
  map.once("moveend", () => { labels(); const b = marks[c.id]; if (b && b.classList.contains("on")) openCard(c); });
}

// Leaving goes through the browser's history, so Back, Esc and the buttons all end the same way.
function exitCity(){
  if (!inCity) return;
  if (history.state && history.state.city) history.back(); else leave(false);
}
$("leavebtn").addEventListener("click", exitCity);
window.addEventListener("popstate", () => { if (inCity) leave(false); });
document.addEventListener("keydown", ev => {
  if (ev.key !== "Escape") return;
  if (inCity){ ev.preventDefault(); exitCity(); }
  else if (popup){ popup.remove(); popup = null; }
});

function update(){
  const {i, year} = nowAt(), stop = cur.stops[i];
  const box = $("cm");
  if (i !== lastStop){
    lastStop = i;
    if (evs.includes(i)) evOpen = true;
    cs.classList.toggle("atev", evSel >= 0);
    timeBar(); markStops(stopBtns, i, nearStops(i));
    // the borders map underneath follows the year
    const k = eraFor(year, stop);
    if (k !== eraIx){ setEra(k, true); }
    const e = ERAS[eraIx];
    // what the lines and colours underneath are: no names are drawn on the map inside a city
    const sw = f => {
      const st = f.edge === "dashed" || f.edge === "plan" ? `border:2px dashed ${f.color};background:transparent`
        : f.edge === "dotted" ? `border:2px dotted ${f.color};background:transparent`
        : f.edge === "firm" ? `border:1.5px solid #3b3a36;background:${f.color}`
        : `background:${f.color};filter:blur(1.5px);opacity:.8`;
      return `<span style="display:inline-block;width:14px;height:10px;margin-right:6px;vertical-align:-1px;border-radius:2px;${st}"></span>`;
    };
    const keyFs = e.features.filter(f => f.kind === "unit" || f.kind === "wash" || /dashed|dotted|plan/.test(f.edge)).slice(0, 10);
    $("bgera").innerHTML = "Borders underneath: " + esc(e.tick) + " (" + esc(e.kind === "event" ? e.year : (e.range || e.year)) + ")." +
      (keyFs.length ? `<div style="margin-top:6px;line-height:1.55">` + keyFs.map(f => `<div>${sw(f)}${esc(f.title)}</div>`).join("") + `</div>` : "") +
      (e.debate ? `<div style="margin-top:6px">Debated by historians: “${esc(e.debate.title || "The debate")}” on the whole map gives each view.</div>` : "");
    try { history.replaceState({city: cur.id}, "", "#" + e.id + "/" + cur.id); } catch(err){}
  }
  cs.setAttribute("aria-valuetext", (isEvent(stop) ? stopSpan(stop) : fmtY(year)) + ", " + stop.name);
  cur.extents.forEach((e, k) => {
    const on = year >= e.from && year < e.to, p = EXT_PAINT[e.cls], id = "cx-" + cur.id + "-" + k;
    if (e.on === on) return; e.on = on;
    if (map.getLayer(id + "-f")){ map.setPaintProperty(id + "-f", "fill-opacity", on ? p.fo : 0); map.setPaintProperty(id + "-l", "line-opacity", on ? p.lo : 0); }
  });
  const visible = [];
  cur.sites.forEach(s => {
    const p = phaseAt(s, year), e = siteEls[s.id];
    if (e){
      e.classList.toggle("on", !!p); e.tabIndex = p ? 0 : -1;
      if (p){ e.querySelector(".lbl").textContent = p.name; e.classList.toggle("ruin", p.state === "ruin"); e.classList.toggle("has", hasEvidence(anchorOf(cur, i, s, p))); e.classList.toggle("part", isPartial(anchorOf(cur, i, s, p))); e.setAttribute("aria-label", p.name); }
      e.classList.toggle("sel", selected === s.id && !!p);
    }
    if (p) visible.push({s, p});
  });
  declutter();
  const cn = cur.cityNames.find(n => year >= n.from && year < n.to);
  const sig = cur.id + "#" + visible.map(v => v.s.id + v.p.name).join("|") + "#" + selected + "#" + i + "#" + shownYear(year, stop);
  if (sig === lastSig) return;
  lastSig = sig;
  box.textContent = "";
  // A period shows its range, an event its date (Zev, 16 Dec 2026): a single year picked off the slider means nothing.
  box.append(mk("p", "kindl" + (isEvent(stop) ? " ev" : ""), isEvent(stop) ? "Event" : "Period"));
  box.append(mk("div", "year", stopSpan(stop)));
  box.append(mk("div", "period", ((cn && cn.name) || cur.name) + (stopSpan(stop) === stop.name ? "" : " · " + stop.name)));
  const r = mk("div", "ruler"), sw = mk("span", "swatch"); sw.style.background = stop.tint; r.append(sw, mk("span", null, stop.ruler)); box.append(r);
  box.append(mk("p", "note", stop.note));
  box.append(mk("h2", null, isEvent(stop) ? "On the map at this time" : "On the map in this period"));
  const ul = mk("ul", "sites"), pa = cur.anchors[i], mainId = pa && pa.site;
  visible.sort((a, b) => (b.s.id === mainId) - (a.s.id === mainId) || hasEvidence(anchorOf(cur, i, b.s, b.p)) - hasEvidence(anchorOf(cur, i, a.s, a.p)));
  visible.forEach(({s, p}) => {
    const li = mk("li"), b = mk("button"), main = s.id === mainId;
    b.type = "button"; b.className = (p.state === "ruin" ? "ruin" : "") + (main ? " main" : "") + (hasEvidence(anchorOf(cur, i, s, p)) ? " has" : "") + (isPartial(anchorOf(cur, i, s, p)) ? " part" : "");
    b.setAttribute("aria-pressed", selected === s.id ? "true" : "false");
    const nm = mk("span", null, p.name); if (main) nm.append(mk("span", "tag", " · main entry"));
    b.append(mk("span", "d"), nm); b.addEventListener("click", () => select(s.id, true));
    li.appendChild(b); ul.appendChild(li);
  });
  box.append(visible.length ? ul : mk("p", "note", "No spot is marked for this period yet."));
  const det = mk("div", "detail"); det.hidden = true; box.append(det);
  renderDetail(det, year, i);
}
cs.addEventListener("input", () => { evSel = -1; update(); });
// The events that fall in, or right after, a period; for an event, the period before it.
function nearStops(i){
  if (evs.includes(i)) return per.filter(k => k < i).slice(-1);
  const next = per[per.indexOf(i) + 1];
  return evs.filter(k => k > i && (next == null || k < next));
}
function eventsToggled(on){
  if (!on && evSel >= 0){ cs.value = Math.max(0, per.filter(k => k < evSel).length - 0.5); evSel = -1; update(); return; }
  const i = nowAt().i; markStops(stopBtns, i, nearStops(i));
}

function declutter(){
  if (!cur) return;
  const on = cur.sites.map(s => ({s, e: siteEls[s.id]})).filter(x => x.e && x.e.classList.contains("on"));
  const pa = cur.anchors[nowAt().i], mainId = pa && pa.site;
  const rank = x => (x.s.id === selected ? 2 : 0) + (x.s.id === mainId ? 1 : 0) + (x.e.classList.contains("has") ? .5 : 0);
  on.sort((a, b) => rank(b) - rank(a));
  const pad = 3, boxes = [];
  const grow = r => ({l: r.left - pad, r: r.right + pad, t: r.top - pad, b: r.bottom + pad});
  const hits = r => boxes.some(o => r.l < o.r && r.r > o.l && r.t < o.b && r.b > o.t);
  on.forEach(x => { const r = x.e.querySelector(".dot").getBoundingClientRect(); boxes.push({l: r.left, r: r.right, t: r.top, b: r.bottom}); });
  document.querySelectorAll(".panel").forEach(pn => { const r = pn.getBoundingClientRect(); if (r.width) boxes.push(grow(r)); });
  const PL = ["pr", "pl", "pt", "pb", "ptr", "ptl", "pbr", "pbl"];
  on.forEach(({s, e}) => {
    const lbl = e.querySelector(".lbl"), prefs = s.side === "left" ? ["pl", "pr", "pt", "pb", "ptl", "ptr", "pbl", "pbr"] : PL;
    e.classList.remove("nolbl");
    let ok = null;
    for (const p of prefs){
      PL.forEach(k => e.classList.toggle(k, k === p));
      const r = grow(lbl.getBoundingClientRect());
      if (!hits(r)){ ok = r; break; }
    }
    if (ok) boxes.push(ok);
    else { PL.forEach(k => e.classList.toggle(k, k === prefs[0])); e.classList.add("nolbl"); }
  });
}
let dq = false;
map && map.on("zoom", () => { if (cur && !dq){ dq = true; requestAnimationFrame(() => { dq = false; declutter(); }); } });

function select(id, fly){
  selected = selected === id ? null : id;
  if (selected && fly){
    const s = cur.sites.find(x => x.id === id);
    if (s) map.flyTo({center: s.at, zoom: Math.max(map.getZoom(), cur.zoom + 1), speed: 0.6, curve: 1.4, essential: true});
  }
  lastSig = ""; update();
  if (selected){ const d = $("cm").querySelector(".detail"); if (d) d.scrollIntoView({block: "start", behavior: "smooth"}); }
}

const mailto = subj => "mailto:connect@holylandhistoricalatlas.org?subject=" + encodeURIComponent(cur.name + " beta " + subj);

function backButton(){
  const b = mk("button", "back", "← Back to " + cur.name + " in this period"); b.type = "button";
  b.addEventListener("click", () => { selected = null; lastSig = ""; update(); document.querySelector(".card").scrollTo({top: 0, behavior: "smooth"}); });
  return b;
}

function renderDetail(box, year, pi){
  if (!selected){ box.hidden = true; return; }
  if (selected === "names"){ renderNames(box); return; }
  const s = cur.sites.find(x => x.id === selected);
  if (!s){ box.hidden = true; return; }
  const p = phaseAt(s, year);
  box.hidden = false; box.textContent = ""; box.append(backButton());
  const h = mk("h3"), d = mk("div", "dates"), b = mk("p");
  if (p){ h.textContent = p.name; d.textContent = spanOf(p); b.textContent = p.blurb; }
  else {
    const first = s.phases[0];
    h.textContent = first.name; d.textContent = "Absent in " + shownYear(year);
    b.textContent = year < first.from ? "It appears on the map from " + (first.exact || first.exactFrom ? fmtY(first.from) : "c. " + fmtY(approx(first.from))) + "." : "It has left the map by this year.";
  }
  const pa = cur.anchors[pi], usePA = p && !p.anchor && pa && pa.site === s.id;
  if (usePA) b.textContent = pa.claim;
  box.append(h, d);
  // One plain line on what the anchor carries, before the fuller account. "Shows", not "proves" (Zev, 28 Dec 2026).
  const pv = (p && p.anchor) || (usePA && pa);
  if (pv && pv.shows){ const w = mk("div", "shows"); w.append(mk("div", "label", "What this shows"), mk("p", null, pv.shows)); box.append(w); }
  box.append(b);
  // Disputed identifications (Zev, 20 Dec): links to the other candidate spots for the same biblical name, in any entry.
  if (p && p.see && p.see.length){
    const sw = mk("p", "see"); sw.append(mk("span", "where", (p.seeHead || "Other candidates") + ": "));
    p.see.forEach((x, k) => {
      const l = mk("a", null, x.label); l.href = "#"; l.style.cssText = "color:var(--accent);text-decoration:underline;cursor:pointer";
      l.addEventListener("click", ev => { ev.preventDefault(); goSite(x.city, x.site); });
      if (k) sw.append(" · "); sw.append(l);
    });
    box.append(sw);
  }
  if (!(p && p.anchor) && !usePA){
    const general = p ? (p.known ? p.known === "general" : p.from >= 1900) : year >= 1900;
    box.append(mk("span", "chip", (general ? "General knowledge" : "Scholarly consensus") + " · anchor to come"));
    box.append(mk("p", "where", "Basis: " + ((p && p.basis) || "not yet cited.")));
  }
  const a = (p && p.anchor) || (usePA && pa);
  if (a) box.append(anchorBlock(a));
  else { const c = mk("a", "fix", "Suggest a source or correction"); c.href = mailto("source"); box.append(c); }
}

function goSite(cityId, siteId){
  if (cur && cur.id === cityId){ selected = null; select(siteId, true); return; }
  const c = CITY.find(x => x.id === cityId); if (!c) return;
  enter(c, nowAt().year); setTimeout(() => { selected = null; select(siteId, true); }, 500);
}

function renderNames(box){
  box.hidden = false; box.textContent = ""; box.append(backButton());
  box.append(mk("h3", null, "The history of the name"), mk("div", "dates", cur.namesLine));
  box.append(mk("p", null, "One city, many names. Each form below is shown with the anchor where it is first attested."));
  const ol = mk("ol", "names");
  cur.names.forEach(n => {
    const li = mk("li"), head = mk("div", "nform");
    head.append(mk("b", null, n.form), mk("span", "nmeta", " · " + n.lang + " · " + n.when)); li.append(head);
    const a = mk("div", "nanchor");
    if (n.quote){
      const q = mk("span", "orig", n.quote); if (n.rtl){ q.lang = n.rtl; q.dir = "rtl"; }
      a.append(q, mk("span", "trans", " (" + n.trans + ") "), mk("span", "nwhere", "— " + n.where));
    } else a.textContent = n.anchor;
    li.append(a);
    if (n.note) li.append(mk("div", "nnote", n.note));
    ol.append(li);
  });
  box.append(ol);
  const det = mk("details", "more"); det.append(mk("summary", null, "Read more"));
  const ul = mk("ul"); (cur.nameMore || []).forEach(m => ul.append(mk("li", null, m))); det.append(ul);
  if (cur.nameAlt){ det.append(mk("div", "label", "Etymology and alternatives")); det.append(mk("p", null, cur.nameAlt)); }
  const wrap = mk("div", "anchor"); wrap.append(det);
  const c = mk("a", "fix", "Suggest a correction"); c.href = mailto("name history"); wrap.append(c);
  box.append(wrap);
}

// Source-criticism rule (Zev, 14 Dec 2026): a late, legendary or traditional text is evidence only of what its own
// writers believed. Such a piece carries role:"tradition" (written long after; legend or later tradition) or
// role:"later" (an account written long after the events), and the card says so above it.
const ROLES = {
  tradition: "Later tradition · shows what its writers believed, not proof of the event",
  later: "Written long after the events · an account, not proof",
  bible: "Biblical text · scholarship has no firm date for the sources of this book, and suggested dates range widely; an account, not proof"   // Zev, 19 Dec 2026 (as in engine.js)
};
function evidence(wrap, a, badged){
  // The line beside the badge is written for this card (state:"..."), naming what is shown and what is missing.
  // No standard sentence stands in for it: stock wording costs trust (Zev, 28 Dec 2026). Without one, the badge stands alone.
  if (badged && (a.state || LEVELS[levelOf(a)])){
    const br = mk("div", "brow"); br.append(badge(a));
    if (a.state) br.append(mk("span", "bnote", a.state));
    wrap.append(br);
  }
  if (a.role) wrap.append(mk("div", "role", ROLES[a.role] || a.role));
  if (a.photo){
    const f = mk("figure", "photo"), im = document.createElement("img");
    im.src = /^https?:|^\//.test(a.photo.src) ? a.photo.src : "../atlas/" + a.photo.src;
    im.alt = "Photo: " + a.photo.caption; im.loading = "lazy"; f.append(im);
    const fc = mk("figcaption", null, a.photo.caption + " "), cr = mk("a", null, "Photo: " + a.photo.credit);
    cr.href = a.photo.href; cr.target = "_blank"; cr.rel = "noopener"; fc.append(cr); f.append(fc); wrap.append(f);
  }
  if (a.quote){
    const q = mk("blockquote", "quote"), o = mk("span", "orig", a.quote);
    if (a.rtl){ o.lang = a.rtl; o.dir = "rtl"; }
    q.append(o);
    if (a.trans) q.append(mk("span", "trans", " (" + a.trans + ")"));
    if (a.transNote) q.append(mk("span", "trans", " [" + a.transNote + "]"));
    wrap.append(q);
  } else if (!a.photo && (a.image || a.what)) wrap.append(mk("div", "imgslot", a.image || a.what));
  if (a.where) wrap.append(mk("div", "where", a.where));
}
function anchorBlock(a){
  const wrap = mk("div", "anchor"), also = a.also || [];
  wrap.append(mk("div", "label", also.length ? "Anchors" : "Anchor"));
  evidence(wrap, a, !!a.shows);
  also.forEach(x => { const piece = mk("div", "piece"); evidence(piece, x, !!a.shows); wrap.append(piece); });
  const det = mk("details", "more"); det.append(mk("summary", null, "Read more"));
  const ul = mk("ul"); (a.more || []).filter(Boolean).forEach(m => ul.append(mk("li", null, m))); det.append(ul);
  if (a.alt){ det.append(mk("div", "label", a.contested ? "Contested: how this is told" : "Alternatives")); det.append(mk("p", null, a.alt)); }
  wrap.append(det);
  const c = mk("a", "fix", "Suggest a correction"); c.href = mailto("correction"); wrap.append(c);
  return wrap;
}
})();
