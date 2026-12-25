const $ = id => document.getElementById(id);
const ERAS = window.BORDERS.eras;
const STATUS = {anchor:"Anchor", consensus:"Scholarly consensus, anchor to come", general:"General knowledge · anchor to come"};
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

// A soft oval for a city's land; a slight wobble so it does not look like a drawn circle.
function blob(lon, lat, rx, ry){
  const kx = 111.32 * Math.cos(lat * Math.PI / 180), ky = 110.57, r = [];
  for (let i = 0; i <= 36; i++){
    const a = i / 36 * 2 * Math.PI, w = 1 + .08 * Math.sin(3 * a + lon) + .05 * Math.cos(5 * a + lat);
    r.push([lon + rx * w * Math.cos(a) / kx, lat + ry * w * Math.sin(a) / ky]);
  }
  return r;
}
// An event stop (a removal) can reuse the map of another era: copy its areas under new ids.
ERAS.forEach(e => { if (e.same){ const t = ERAS.find(x => x.id === e.same);
  e.features = JSON.parse(JSON.stringify(t.features)).map(f => Object.assign(f, {id: e.id + "~" + f.id})); } });
// An area in many pieces (e.g. Areas A and B) gives parts:[ring, ring, ...]; ring is then its first piece.
const RINGS = f => f.parts || [f.ring];
const fixRing = r => { r = r.map(([x, y]) => [x === 32.6 ? 30.2 : x === 37.45 ? 40.0 : x, y === 28.85 ? 27.0 : y === 34.45 ? 36.6 : y]);
  if (r[0][0] !== r[r.length-1][0] || r[0][1] !== r[r.length-1][1]) r.push(r[0]); return r; };
ERAS.forEach(e => e.features.forEach(f => { if (f.parts){ f.parts = f.parts.map(fixRing); f.ring = f.parts[0]; } }));
ERAS.forEach(e => e.features.forEach(f => {
  if (f.parts) return;
  if (f.blob){ f.ring = blob(...f.blob); f.label = f.label || {at:[f.blob[0], f.blob[1]], cls:"city"}; }
  f.ring = f.ring.map(([x, y]) => [x === 32.6 ? 30.2 : x === 37.45 ? 40.0 : x, y === 28.85 ? 27.0 : y === 34.45 ? 36.6 : y]);   // only the exact frame-edge values stretch past the frame
  const r = f.ring; if (r[0][0] !== r[r.length-1][0] || r[0][1] !== r[r.length-1][1]) r.push(r[0]);
}));

// An approximate (soft) area has no surveyed edge, so it must not end in a ruler-straight line
// out in the desert. Long inland segments are cut into short steps and nudged by one smooth field
// that depends only on position, so two areas that share an edge still share it.
const WOB = ([x, y]) => [x + .16 * Math.sin(2.3 * y + 1.1 * x) + .07 * Math.sin(5.1 * y - 2.0 * x),
                         y + .13 * Math.sin(2.1 * x - 1.3 * y) + .06 * Math.cos(4.7 * x + 1.9 * y)];
// roughly the Levant and north Sinai coastline: west of it (and north of Sinai) is the sea
const COAST = [[31.15, 34.22], [31.6, 34.5], [32.0, 34.73], [32.5, 34.86], [33.0, 35.08], [33.5, 35.3], [34.0, 35.48], [34.5, 35.8], [35.5, 35.9], [36.6, 35.9]];
function atSea([x, y]){
  if (y < 31.15) return false;
  for (let i = 1; i < COAST.length; i++) if (y <= COAST[i][0]){ const [y0, x0] = COAST[i-1], [y1, x1] = COAST[i];
    return x < x0 + (x1 - x0) * (y - y0) / (y1 - y0) + .05; }
  return x < 35.9;
}
function wobble(r){
  const out = [];
  for (let i = 0; i < r.length; i++){
    const a = r[i]; out.push(a);
    if (i === r.length - 1) break;
    const b = r[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    // leave short edges as drawn, and the coast (drawn out at sea): only when the whole edge is at sea,
    // so a long edge that runs along or across the coast is still broken up
    if (len < .5 || [0, .25, .5, .75, 1].every(t => atSea([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]))) continue;
    const n = Math.ceil(len / .15);
    for (let k = 1; k < n; k++) out.push(WOB([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]));
  }
  return out;
}
ERAS.forEach(e => e.features.forEach(f => { if (f.edge === "soft" && f.ring && !f.blob) f.ring = wobble(f.ring); }));

// A name belongs inside its area. If a unit's name was placed outside it, move it to the roomiest
// point inside; if the area is too thin to hold a name (a strip, a small zone), leave the name
// where it was and draw a thin leader line from it into the area.
function insideRing(pt, r){ let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++){
  const [xi, yi] = r[i], [xj, yj] = r[j];
  if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; }
function segDist(p, a, b, k){ const ax = a[0]*k, bx = b[0]*k, px_ = p[0]*k, dx = bx-ax, dy = b[1]-a[1];
  const t = Math.max(0, Math.min(1, ((px_-ax)*dx + (p[1]-a[1])*dy) / (dx*dx + dy*dy || 1)));
  return Math.hypot(px_ - (ax + t*dx), p[1] - (a[1] + t*dy)); }
function roomiest(f){
  const rs = RINGS(f), all = rs.flat(), k = Math.cos(all[0][1] * Math.PI / 180);
  let b = [180, 90, -180, -90]; all.forEach(([x, y]) => { b = [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)]; });
  let best = null, bestD = -1;
  for (let i = 1; i < 30; i++) for (let j = 1; j < 30; j++){
    const p = [b[0] + (b[2]-b[0]) * i / 30, b[1] + (b[3]-b[1]) * j / 30];
    const ring = rs.find(r => insideRing(p, r)); if (!ring) continue;
    let d = Infinity; for (let n = 1; n < ring.length; n++) d = Math.min(d, segDist(p, ring[n-1], ring[n], k));
    if (d > bestD){ bestD = d; best = p; }
  }
  return best ? {p: best, d: bestD} : null;
}
ERAS.forEach(e => e.features.forEach(f => {
  if (f.kind !== "unit" || !f.label || !f.label.at) return;
  if (RINGS(f).some(r => insideRing(f.label.at, r))) return;
  const r = roomiest(f); if (!r) return;
  if (r.d >= 0.06) f.label.at = r.p; else f._lead = [f.label.at, r.p];
}));

// Merged map (beta/merged/): this file is the borders map's engine (beta/borders/index.html, 13 Dec 2026),
// with hooks for the cities layer in cities.js. Marked "MERGED:" where it differs.
// MERGED: every era gets a number on one year axis, so any stop knows which city period to show.
// era.y (a number) wins if borders.js ever sets it; otherwise it is read from era.year, with a few fixes.
const Y_FIX = {dep1948a: 1948, bab586: -586, depFlight: 636, sas620: 620};
function eraYear(e){
  if (typeof e.y === "number") return e.y;
  if (Y_FIX[e.id] != null) return Y_FIX[e.id];
  const s = String(e.year), nums = (s.match(/\d+/g) || ["0"]).map(Number), big = nums.find(n => n >= 100);
  const n = big != null ? big : nums[0];
  return /BCE/.test(s) ? -n : n;
}
ERAS.forEach(e => e._y = eraYear(e));
// ---------- card ----------
let eraIx = 0, selected = null;
function eraCard(){
  const e = ERAS[eraIx];
  // Two kinds of stop (Zev, 16 Dec 2026): a border map holds from one year to another (range);
  // an event is one pivotal moment (year), shown on its period's map with its places marked.
  const isEv = e.kind === "event";
  let h = `<p class="kindl${isEv ? " ev" : ""}">${isEv ? "Event" : "Border map"}</p><div class="year">${esc(isEv ? e.year : (e.range || e.year))}</div><div class="etitle">${esc(e.title)}</div>${e.span ? `<p class="span">How long: ${esc(e.span)}</p>` : ""}<p class="note">${esc(e.note)}</p>`;
  if (isEv){
    const b = mapBefore(eraIx), a = mapAfter(eraIx);
    const m = b >= 0 ? ERAS[b] : null;
    // say plainly what the map is showing (Zev, 22 Dec 2026)
    h += `<p class="evwhat">${e.at && e.at.length ? `The red ${e.at.length > 1 ? "rings mark the places" : "ring marks the place"} named in this event. ` : ""}${m ? `The borders drawn are those of the period it falls in: ${esc(m.tick)}, ${esc(m.range || m.year)}. ` : ""}Click a coloured area or a city name for its own card; zoom out to see the whole region.</p>`;
    h += `<div class="evnav">${b >= 0 ? `<button type="button" class="evgo" data-k="${b}">← Map before: ${esc(ERAS[b].tick)}, ${esc(ERAS[b].range || ERAS[b].year)}</button>` : ""}${a >= 0 ? `<button type="button" class="evgo" data-k="${a}">Map after: ${esc(ERAS[a].tick)}, ${esc(ERAS[a].range || ERAS[a].year)} →</button>` : ""}</div>`;
  } else {
    const evs = eventsOf(eraIx);
    if (evs.length) h += `<div class="evnav"><span class="evh">Events in this period:</span>${evs.map(k => `<button type="button" class="evgo pin" data-k="${k}">${esc(ERAS[k].tick)}, ${esc(ERAS[k].year)}</button>`).join("")}</div>`;
  }
  if (e.removal){
    const r = e.removal;
    h += `<div class="removal"><p class="rl">Removal of a people</p><p><b>Who:</b> ${esc(r.who)}<br><b>By:</b> ${esc(r.by)}<br><b>To:</b> ${esc(r.to)}</p><p>${esc(r.text)}</p></div>`;
    r.anchors.forEach(a => h += anchorHtml(a));
  }
  if (e.anchors) e.anchors.forEach(a => h += anchorHtml(a));   // an event that is not a removal: its anchors
  if (e.debate) h += `<button class="debatebtn" type="button" id="debatebtn">${esc(e.debate.title)} →</button>`;
  if (e.era_anchor) h += anchorHtml(e.era_anchor, "Anchor for the whole map");
  const order = {wash:0, unit:1, city:2, neighbor:3}, head = {wash:"Empire", unit:"The land", city:"City-kings", neighbor:"Neighbours"};
  const fs = e.features.slice().sort((a, b) => order[a.kind] - order[b.kind]);
  let last = "";
  h += `<div class="areas">`;
  fs.forEach(f => {
    if (f.kind !== last){ h += `${last ? "</div>" : ""}<h4>${f.kind === "wash" && f.tag ? f.tag : f.kind === "city" && e.cityHead ? e.cityHead : head[f.kind]}</h4><div class="arow">`; last = f.kind; }
    h += `<button type="button" class="abtn ${f.kind}" data-id="${f.id}"><span class="sw" style="background:${f.color}"></span>${esc(f.kind === "wash" ? f.title : (f.label && f.label.text) || (f.kind === "city" ? f.title.split(":")[0] : f.names[0].n))}</button>`;
  });
  h += `</div></div><p class="hint">Or click an area or a name on the map.</p>`;
  $("era").innerHTML = h;
  $("era").querySelectorAll(".evgo").forEach(b => b.addEventListener("click", () => setEra(+b.dataset.k)));
  if (e.debate) $("debatebtn").addEventListener("click", () => showDebate(e));
  $("era").querySelectorAll(".abtn").forEach(b => b.addEventListener("click", () => showDetail(e.features.find(f => f.id === b.dataset.id))));
}
// The border map an event sits in: the one before it on the slider, and the one it leads to (its "same", or the next map).
const isMap = k => ERAS[k] && ERAS[k].kind !== "event";
function mapBefore(i){ for (let k = i - 1; k >= 0; k--) if (isMap(k)) return k; return -1; }
function mapAfter(i){
  const s = ERAS[i].same && ERAS.findIndex(x => x.id === ERAS[i].same);
  if (s > i && isMap(s)) return s;
  for (let k = i + 1; k < ERAS.length; k++) if (isMap(k)) return k; return -1;
}
function eventsOf(i){
  const out = [];
  ERAS.forEach((x, k) => { if (x.kind === "event" && (x.same === ERAS[i].id || (!x.same && mapBefore(k) === i))) out.push(k); });
  return out;
}
// Source-criticism rule (Zev, 14 Dec 2026): a late or legendary text is evidence only of what its writers believed.
const ROLES = {
  tradition: "Later tradition · shows what its writers believed, not proof of the event",
  later: "Written long after the events · an account, not proof",
  bible: "Biblical text · scholarship has no firm date for the sources of this book, and suggested dates range widely; an account, not proof"   // Zev, 19 Dec 2026
};
function anchorHtml(a, lbl){
  return `<div class="anchor"><p class="label">${esc(lbl || "Anchor")}</p>${a.role ? `<p class="role">${esc(ROLES[a.role] || a.role)}</p>` : ""}<p class="quote">${esc(a.orig)}</p>${a.trans ? `<div class="trans">${esc(a.trans)}</div>` : ""}${a.img ? `<a class="aimg" href="${esc(a.page || a.img)}" target="_blank" rel="noopener"><img src="${esc(a.img)}" alt="" loading="lazy" style="max-width:100%;margin:4px 0;border-radius:4px"></a>` : ""}<div class="where">${esc(a.where)}</div>${a.check ? `<div class="chk">${a.check === "to check" ? "Quoted from memory, to check" : "Not yet seen in full: " + esc(a.check)}</div>` : ""}</div>`;
}
// MERGED: holders' own words on the debate card (view.quote = [{q, where}])
function vq(v){ return (v.quote || []).map(x => `<blockquote dir="auto" style="margin:6px 0 6px 0;padding-left:8px;border-left:3px solid #ccc;font-style:italic">“${esc(x.q)}”<br><span style="font-style:normal;font-size:.85em;color:#666">${esc(x.where)}</span></blockquote>`).join(""); }
function showDebate(e){
  const d = e.debate;
  let h = `<button class="back" type="button" id="back">← ${esc(e.year)}: the whole map</button><h3>${esc(d.title)}</h3><p>${esc(d.intro)}</p>`;
  d.views.forEach(v => h += `<div class="view"><h4>${esc(v.name)}</h4>${v.who ? `<p class="who">${esc(v.who)}</p>` : ""}<p>${esc(v.holds)}</p>${vq(v)}${v.works ? `<p class="works">${esc(v.works)}</p>` : ""}</div>`);
  if (d.notes) d.notes.forEach(n => h += `<div class="view"><h4>${esc(n.name)}</h4>${n.who ? `<p class="who">${esc(n.who)}</p>` : ""}<p>${esc(n.text)}</p>${vq(n)}${n.works ? `<p class="works">${esc(n.works)}</p>` : ""}${n.toggle ? `<button class="debatebtn" type="button" id="wideBtn">${wide ? "Hide" : "Show"} this picture on the map</button>` : ""}</div>`);
  if (d.evidence && d.evidence.length) h += `<h4>${esc(d.evHead || "The evidence, and how each side reads it")}</h4><ul class="ev">` + d.evidence.map(x => `<li><b>${esc(x.item)}.</b> ${esc(x.reads)}</li>`).join("") + `</ul>`;
  h += `<p class="hint">${esc(d.hint || "Scholarship, not anchors: each view summarised in our words, with a short quote in its holders' own words and works to read.")}</p>`;
  selected = null; const det = $("detail"); det.innerHTML = h; det.hidden = false; $("era").hidden = true;
  $("back").addEventListener("click", () => showDetail(null)); det.parentElement.scrollTop = 0;
  const wb = $("wideBtn");
  if (wb) wb.addEventListener("click", () => { setWide(e, !wide); wb.textContent = (wide ? "Hide" : "Show") + " this picture on the map"; });
}
// An optional outline (e.g. the Bible's widest picture), never shown unless asked for.
let wide = false;
function setWide(e, on){
  wide = on;
  ERAS.forEach(x => { if (x.wide && map && ready) map.setLayoutProperty(x.id + "-wide", "visibility", on && x === e ? "visible" : "none"); });
  if (on && e.wide) frame([{ring: e.wide.ring, kind:"unit"}]);
  if (e._wideLab) e._wideLab.classList.toggle("on", on);
}
function showDetail(f, keep){   // keep: do not zoom out to show the whole area
  selected = f;
  document.querySelectorAll(".alab.sel").forEach(x => x.classList.remove("sel"));
  if (f && f._lab) f._lab.classList.add("sel");
  if (map && ready) ERAS.forEach(e => map.setFilter(e.id + "-sel", ["==", ["get","id"], f ? f.id : ""]));
  const d = $("detail");
  if (!f){ d.hidden = true; $("era").hidden = false; return; }
  const edge = f.kind === "wash" ? (f.tag ? f.tag + ": the frame over the parts" : "Empire wash") : f.edge === "firm" ? "Documented border" : f.edge === "dashed" ? "A text's description, not a drawn border" : f.edge === "plan" ? "A plan's line, never carried out" : f.edge === "dotted" ? "A text's description: ruled from outside, not part of the kingdom" : "Approximate edge";
  let h = `<button class="back" type="button" id="back">← ${esc(ERAS[eraIx].year)}: the whole map</button>`;
  h += `<h3>${esc(f.title)}</h3><span class="chip ${f.status === "anchor" ? "anch" : ""}">${esc(STATUS[f.status])}</span><span class="chip edge">${edge}</span>`;
  if (f.lasted) h += `<p class="span">How long: ${esc(f.lasted)}</p>`;
  h += `<h4>${f.names.length > 1 ? "Names, and who used them" : "Name"}</h4><ul class="nlist">` + f.names.map(n =>
    `<li><span class="nm">${esc(n.n)}</span><span class="or">${esc(n.orig)}</span><div class="by">used by ${esc(n.by)}</div></li>`).join("") + `</ul>`;
  h += `<h4>Why this shape</h4><p>${esc(f.shape)}</p>`;
  (f.anchors || []).forEach(a => h += anchorHtml(a));
  if (f.more) h += `<details class="more"><summary>Read more</summary><p>${esc(f.more)}</p></details>`;
  if (f.future) h += `<div class="future">To come: ${esc(f.future)}</div>`;
  d.innerHTML = h; d.hidden = false; $("era").hidden = true;
  if (f.kind !== "wash") frame([f], 0, keep);
  if (window.CITIES) CITIES.areaHook(f, d);   // MERGED: a city-state's card offers to enter the city
  $("back").addEventListener("click", () => showDetail(null));
  d.parentElement.scrollTop = 0;
}

// ---------- framing: hide the text panels, and move the map to what is being shown ----------
let bare = false;
function pad(){
  const w = innerWidth, narrow = w < 760;
  if (narrow) return {top:20, bottom:20, left:20, right:20};
  return {top:40, bottom:$("time").offsetHeight + 44, left: bare ? 30 : 370, right: bare ? 60 : 410};
}
function bbox(fs){
  let b = [180, 90, -180, -90];
  const edge = ([x, y]) => x <= 31.4 || x >= 39.35 || y <= 28.0 || y >= 34.45;   // points that only stretch an area off the map
  fs.forEach(f => RINGS(f).flat().forEach(([x, y]) => { if (fs.length > 1 && edge([x, y])) return; b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }));
  return [[Math.max(b[0], 30.3), Math.max(b[1], 27.3)], [Math.min(b[2], 41.7), Math.min(b[3], 36.7)]];
}
// keep = true: never pull a reader who has zoomed in back out to a wider view (a click on the ground, "Hide text")
const wouldZoomOut = (b, mz) => { const c = map.cameraForBounds(b, {padding: pad(), maxZoom: mz}); return !!c && c.zoom < map.getZoom() - .1; };
function frame(fs, mz, keep){
  if (!map || !fs.length) return;
  try {
    if (keep && wouldZoomOut(bbox(fs), mz || 9)) return;
    map.fitBounds(bbox(fs), {padding: pad(), duration: 900, maxZoom: mz || 9}); } catch(err){ console.error("frame", err.message); }
}
// The era's own areas (not the empire wash or neighbours) decide the view; if it has none, all of them.
function frameEra(e, keep){
  // an event with places: zoom to them, so the reader sees where it happened
  if (e.kind === "event" && e.at && e.at.length && map){
    let b = [180, 90, -180, -90];
    e.at.forEach(({ll: [x, y]}) => { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); });
    const m = 0.6;
    if (keep && wouldZoomOut([[b[0] - m, b[1] - m], [b[2] + m, b[3] + m]], 8.3)) return;
    try { map.fitBounds([[b[0] - m, b[1] - m], [b[2] + m, b[3] + m]], {padding: pad(), duration: 900, maxZoom: 8.3}); } catch(err){ console.error("frame", err.message); }
    return;
  }
  let fs = e.features.filter(f => f.kind === "unit" || f.kind === "city" || f.edge === "dotted");
  if (!fs.length) fs = e.features.filter(f => f.kind !== "wash");
  frame(fs, 7.6, keep);
}
$("textbtn").addEventListener("click", () => {
  bare = !bare;
  document.querySelector(".app").classList.toggle("bare", bare);
  $("textbtn").textContent = bare ? "Show text" : "Hide text";
  $("textbtn").setAttribute("aria-pressed", bare);
  if (window.CITIES && CITIES.inside()) return;
  if (selected) frame([selected], 0, true); else frameEra(ERAS[eraIx], true);
});

// ---------- time ----------
// Two bars (Zev, 24 Dec 2026): the periods are always open and the slider moves over them only; the one-off events
// (destructions, removals, conquests) sit in a bar of their own, opened with a button. On a phone there is room for
// one, so it is either the periods or the events. The same buttons serve the city view (cities.js).
const slider = $("t"), PERIODS = ERAS.map((e, i) => i).filter(isMap);
const shownMap = i => isMap(i) ? i : mapBefore(i) >= 0 ? mapBefore(i) : mapAfter(i);   // the border map drawn for a stop
// One button of a bar. A stop whose name is its date shows it once.
function stopButton(ev, name, when, go){
  const b = document.createElement("button"); b.type = "button"; b.className = ev ? "ev" : "map";
  const n = document.createElement("span"); n.className = "nm"; n.textContent = name; b.append(n);
  if (when && when !== name){ const w = document.createElement("span"); w.className = "rg"; w.textContent = when; b.append(w); }
  b.addEventListener("click", go);
  return b;
}
const eraBtn = ERAS.map((e, i) => {
  const ev = !isMap(i), b = stopButton(ev, e.tick, ev ? e.year : (e.range || e.year), () => setEra(i));
  $(ev ? "evstops" : "stops").appendChild(b);
  return b;
});
slider.max = PERIODS.length - 1;
slider.addEventListener("input", () => setEra(PERIODS[+slider.value]));

let evOpen = false;
function timeBar(){   // the buttons, for the whole map or for the city one is in
  const inC = !!(window.CITIES && CITIES.inside()), n = inC ? CITIES.eventCount() : ERAS.length - PERIODS.length, open = evOpen && n > 0;
  $("time").classList.toggle("evopen", open);
  $("tname").textContent = inC ? CITIES.inside().name : "Periods";
  $("tname").classList.toggle("city", inC);
  $("evtoggle").hidden = $("tabs").hidden = !n;
  $("evtoggle").setAttribute("aria-expanded", open);
  $("evword").textContent = open ? "Hide events" : "Show events";
  $("evcount").textContent = $("evcount2").textContent = n;
  $("tabper").setAttribute("aria-pressed", !open); $("tabev").setAttribute("aria-pressed", open);
}
function showEvents(on){
  if (on === evOpen) return;
  evOpen = on; timeBar();
  // closing the events while on one: back to the period it falls in
  if (window.CITIES && CITIES.inside()) CITIES.eventsToggled(on);
  else if (!on && !isMap(eraIx)) setEra(shownMap(eraIx));
  else markStops(eraBtn, eraIx, nearEra(eraIx));
}
$("evtoggle").addEventListener("click", () => showEvents(!evOpen));
$("tabper").addEventListener("click", () => showEvents(false));
$("tabev").addEventListener("click", () => showEvents(true));
// The bar's height, so the text panels end above it.
if (window.ResizeObserver) new ResizeObserver(() => document.querySelector(".app").style.setProperty("--tb", $("time").offsetHeight + 34 + "px")).observe($("time"));

// Centre a stop by moving its strip only. scrollIntoView also moved the whole page, so phones opened past the top.
function stripTo(b){
  const s = b.parentNode, r = b.getBoundingClientRect(), q = s.getBoundingClientRect();
  if (q.width) s.scrollTo({left: s.scrollLeft + r.left - q.left - (q.width - r.width) / 2, behavior: "smooth"});
}
// Mark the chosen stop (i). near: for a period, the events in it; for an event, the period it falls in.
function markStops(btns, i, near){
  btns.forEach((b, k) => { b.classList.toggle("on", k === i); b.classList.toggle("near", near.includes(k)); b.setAttribute("aria-current", k === i); });
  stripTo(btns[i]);
  if (near.length) stripTo(btns[near[0]]);
}
const nearEra = i => isMap(i) ? eventsOf(i) : [shownMap(i)];

function setEra(i, quiet){
  if (wide) setWide(ERAS[eraIx], false);
  eraIx = i;
  if (!quiet){ showDetail(null); eraCard(); }   // MERGED: quiet = only the map changes (inside a city)
  slider.value = PERIODS.indexOf(shownMap(i)); slider.classList.toggle("atev", !isMap(i));
  if (!quiet && !isMap(i)) evOpen = true;   // an event is chosen from a card, a link or the map: show its bar
  timeBar();
  markStops(eraBtn, i, nearEra(i));
  if (!quiet) try { history.replaceState(null, "", "#" + ERAS[i].id); } catch(err){}
  ERAS.forEach((e, k) => {
    const on = k === i;
    e.features.forEach(f => f._lab && f._lab.classList.toggle("on", on));
    (e._arrows || []).forEach(a => { a.classList.toggle("on", on); if (a.getAttribute("role")) a.tabIndex = on ? 0 : -1; });
    if (!map || !ready) return;
    if (on) softOn(e);
    for (const [id, prop, val] of LAYERS(e)) if (map.getLayer(id)) map.setPaintProperty(id, prop, on ? val : 0);
  });
  if (map && ready) softTrim();
  zoomLabels();
  if (window.CITIES) CITIES.onEra(quiet);
  if (window.GEO) GEO.onEra();
  if (map && ready && !quiet) frameEra(ERAS[i]);
}

// ---------- soft areas: painted on a canvas, blurred, then laid on the map ----------
// MapLibre cannot feather a polygon's edge, so each era's approximate areas are drawn here and blurred.
// Where two areas meet, their colours blend: the edge is a zone, not a line.
const EXT = {w:30.6, e:39.6, s:27.4, n:36.0}, CW = innerWidth < 760 ? 1200 : 1700;   // smaller on phones, to save memory
const my = lat => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));
const CH = Math.round(CW * (my(EXT.n) - my(EXT.s)) / ((EXT.e - EXT.w) * Math.PI / 180));
const KM = (EXT.e - EXT.w) * 111.32 * Math.cos(31.7 * Math.PI / 180) / CW;   // km per canvas pixel, roughly
const px = ([lon, lat]) => [(lon - EXT.w) / (EXT.e - EXT.w) * CW, (my(EXT.n) - my(lat)) / (my(EXT.n) - my(EXT.s)) * CH];
// Group: [kinds, opacity, blur in km]
const GROUPS = [[["wash"], .4, 16], [["neighbor"], .40, 11], [["unit"], .55, 9], [["city"], .6, 5]];
const hasFilter = (() => { try { const c = document.createElement("canvas").getContext("2d"); c.filter = "blur(2px)"; return c.filter === "blur(2px)"; } catch(e){ return false; } })();

function boxBlur(ctx, r){   // fallback where canvas filters are missing (older Safari): three box passes, premultiplied
  const w = ctx.canvas.width, h = ctx.canvas.height, img = ctx.getImageData(0, 0, w, h), d = img.data, n = w * h;
  const ch = [new Float32Array(n), new Float32Array(n), new Float32Array(n), new Float32Array(n)], tmp = new Float32Array(Math.max(w, h));
  for (let i = 0; i < n; i++){ const al = d[i*4+3] / 255; ch[3][i] = al; ch[0][i] = d[i*4] * al; ch[1][i] = d[i*4+1] * al; ch[2][i] = d[i*4+2] * al; }
  const pass = (a, len, cnt, stride, off) => {
    for (let l = 0; l < cnt; l++){
      const base = l * off; let acc = 0;
      for (let k = -r; k <= r; k++) acc += a[base + Math.min(len - 1, Math.max(0, k)) * stride];
      for (let k = 0; k < len; k++){
        tmp[k] = acc / (2 * r + 1);
        acc += a[base + Math.min(len - 1, k + r + 1) * stride] - a[base + Math.max(0, k - r) * stride];
      }
      for (let k = 0; k < len; k++) a[base + k * stride] = tmp[k];
    }
  };
  for (const a of ch) for (let t = 0; t < 3; t++){ pass(a, w, h, 1, w); pass(a, h, w, w, 1); }
  for (let i = 0; i < n; i++){ const al = ch[3][i]; d[i*4+3] = al * 255; if (al > 1e-4){ d[i*4] = ch[0][i] / al; d[i*4+1] = ch[1][i] / al; d[i*4+2] = ch[2][i] / al; } }
  ctx.putImageData(img, 0, 0);
}

function paintEra(e){
  const out = document.createElement("canvas"); out.width = CW; out.height = CH;
  const o = out.getContext("2d");
  GROUPS.forEach(([kinds, alpha, km]) => {
    const fs = e.features.filter(f => kinds.includes(f.kind) && f.edge === "soft");
    if (!fs.length) return;
    const c = document.createElement("canvas"); c.width = CW; c.height = CH;
    const g = c.getContext("2d"), blur = km / KM;
    if (hasFilter) g.filter = `blur(${(blur / 2).toFixed(1)}px)`;
    fs.forEach(f => {
      g.beginPath(); RINGS(f).forEach(r => { r.forEach((p, i) => { const [x, y] = px(p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); }); g.fillStyle = f.color;
      if (f.kind === "wash"){
        // An empire: a faint fill, plus a broad band along its edge so its reach stands out.
        g.globalAlpha = .55; g.fill(); g.globalAlpha = 1;
        g.strokeStyle = f.color; g.lineWidth = 14 / KM; g.lineJoin = "round"; g.stroke();
      } else g.fill();
    });
    if (!hasFilter) boxBlur(g, Math.max(1, Math.round(blur / 3)));
    o.globalAlpha = alpha; o.drawImage(c, 0, 0);
    c.width = 0; c.height = 0;   // let Safari free it now
  });
  // Neighbours with a documented border: flat colour (their borders are drawn as lines on the map).
  const nb = e.features.filter(f => f.kind === "neighbor" && f.edge === "firm");
  if (nb.length){
    o.globalAlpha = .38;
    nb.forEach(f => { o.beginPath(); RINGS(f).forEach(r => { r.forEach((p, i) => { const [x, y] = px(p); i ? o.lineTo(x, y) : o.moveTo(x, y); }); o.closePath(); }); o.fillStyle = f.color; o.fill(); });
  }
  // Nothing on this map has an edge out here: fade every colour out in a wide oval around the land,
  // so no area ends in a straight or square cut.
  o.globalAlpha = 1; o.globalCompositeOperation = "destination-in";
  const [cx, cy] = px([35.3, 31.8]), deg = CW / (EXT.e - EXT.w);
  o.save(); o.translate(cx, cy); o.scale(1, 1.12);   // reaches nothing at the drawing's top and right edges, so no colour ends in a straight cut
  const gr = o.createRadialGradient(0, 0, 2.7 * deg, 0, 0, 4.3 * deg);
  gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(.5, "rgba(0,0,0,.45)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  o.fillStyle = gr; o.fillRect(-CW * 2, -CH * 2, CW * 4, CH * 4);
  o.restore();
  o.globalCompositeOperation = "source-over";
  return out;
}

// Each era's drawing is about 13 MB (and as much again on the graphics chip), so only the last few shown
// are kept; the rest are let go once they have faded out, and painted again if their era comes back.
const SOFT_KEEP = 3, softShown = [];
function softOn(e){
  const i = softShown.indexOf(e); if (i >= 0) softShown.splice(i, 1);
  softShown.push(e);
  if (map.getSource(e.id + "-soft")) return;
  map.addSource(e.id + "-soft", {type:"canvas", canvas: paintEra(e), animate:false,
    coordinates:[[EXT.w, EXT.n], [EXT.e, EXT.n], [EXT.e, EXT.s], [EXT.w, EXT.s]]});
  map.addLayer({id: e.id + "-softr", type:"raster", source: e.id + "-soft",
    paint:{"raster-opacity":0, "raster-opacity-transition":{duration:900}, "raster-fade-duration":0, "raster-resampling":"linear"}}, e.id + "-wash");
}
function softTrim(){
  setTimeout(() => {   // after the fade
    while (softShown.length > SOFT_KEEP){
      const e = softShown.shift();
      if (e === ERAS[eraIx]){ softShown.push(e); continue; }
      const src = map.getSource(e.id + "-soft"), cv = src && src.getCanvas && src.getCanvas();
      if (map.getLayer(e.id + "-softr")) map.removeLayer(e.id + "-softr");
      if (src) map.removeSource(e.id + "-soft");
      if (cv){ cv.width = 0; cv.height = 0; }   // Safari frees a canvas's memory only when it is shrunk
    }
  }, 1000);
}

// ---------- map ----------
let map = null, ready = false;
const MODERN = /transport|road|rail|street|highway|aeroway|airport|building|boundary|admin|poi|place|housenumber|bridge|tunnel|aerialway|ferry|path|pier|landuse|residential|urban|industrial|commercial|label|shield/i;
// The colours are strongest at the wide view and fade as you zoom in, so that up close the terrain shows
// (23 Dec 2026). Documented areas and lines keep more of their strength than approximate ones.
const FADE = (...zv) => ["interpolate", ["linear"], ["zoom"], ...zv];
// The opacity each layer has when its era is showing.
const LAYERS = e => [
  [e.id + "-softr", "raster-opacity", FADE(7.6, 1, 9, .55, 10.5, .3, 12, .2)], [e.id + "-wash", "fill-opacity", 0],
  [e.id + "-nb", "fill-opacity", .38], [e.id + "-unit", "fill-opacity", FADE(7.6, .5, 9, .38, 11, .25)],
  [e.id + "-firm", "line-opacity", FADE(7.6, .8, 9.5, .6)], [e.id + "-dash", "line-opacity", .95], [e.id + "-dot", "line-opacity", .95], [e.id + "-plan", "fill-opacity", .32], [e.id + "-sel", "line-opacity", .95], [e.id + "-lead", "line-opacity", .85] ];

// Names must never sit on top of each other. Show them in order of importance (the land's units,
// then places, then empires and neighbours); a name that would overlap one already shown first drops
// its second line of other names, and if it still overlaps it is hidden until the map is zoomed in.
const PRI = {unit:0, city:1, wash:2, neighbor:3};
function zoomLabels(){
  if (!map) return;
  const e = ERAS[eraIx]; if (!e) return;
  const fs = e.features.filter(f => f._lab).sort((a, b) => PRI[a.kind] - PRI[b.kind]);
  const placed = [];
  const hit = r => placed.some(q => r.left < q.right + 4 && r.right > q.left - 4 && r.top < q.bottom + 2 && r.bottom > q.top - 2);
  (e._arrows || []).forEach(a => placed.push(a.getBoundingClientRect()));
  fs.forEach(f => {
    const d = f._lab; d.classList.remove("noalt", "hide");
    if (f === selected){ placed.push(d.getBoundingClientRect()); return; }
    if (hit(d.getBoundingClientRect())){
      d.classList.add("noalt");
      if (hit(d.getBoundingClientRect())){ d.classList.add("hide"); return; }
    }
    placed.push(d.getBoundingClientRect());
  });
  if (window.CITIES) CITIES.labels();   // MERGED: city names go after the area names
  if (window.GEO) GEO.labels();   // MERGED: geographic feature names (geo.js) go last
}

// The base map colours the ground by today's land use: planted forests, fields, parks, gardens, fishponds.
// At the wide view that reads as terrain; up close it is a patchwork of modern plots, wrong for the past and
// blotchy to look at (24 Dec 2026). So it fades out from zoom 9 to 12, and the relief carries the picture.
function quietGround(layers){
  const fadeTo0 = at9 => ["interpolate", ["linear"], ["zoom"], 9, at9, 12, 0];
  layers.forEach(l => {
    if (!/^(landcover|nature-reserve|landuse-greenspace|landuse-pitch|wetland)/.test(l.id) || !/^(fill|line)$/.test(l.type)) return;
    const at9 = /^landcover-low$/.test(l.id) ? .55 : /^landcover-low/.test(l.id) ? .4 : l.id === "landcover" ? .65 : l.id === "nature-reserve" ? .5 : .8;
    map.setPaintProperty(l.id, l.type + "-opacity", fadeTo0(at9));
    if (/^landcover-low/.test(l.id)) map.setFilter(l.id, ["!=", ["get", "class"], "urban"]);   // today's built-up areas
  });
  const has = id => map.getLayer(id);
  if (has("land")) map.setPaintProperty("land", "background-color", ["interpolate", ["linear"], ["zoom"], 9, "hsl(64,38%,82%)", 12, "hsl(52,50%,88%)"]);
  if (has("hillshade")){   // the same relief, a little warmer and deeper once the ground colours are gone
    const byZoom = (a, b) => ["interpolate", ["linear"], ["zoom"], 9, a, 12, b];
    map.setPaintProperty("hillshade", "hillshade-shadow-color", byZoom("hsl(115,0%,25%)", "hsl(88,22%,30%)"));
    map.setPaintProperty("hillshade", "hillshade-highlight-color", byZoom("hsla(48,70%,94%,0)", "hsla(48,70%,94%,.55)"));
    map.setPaintProperty("hillshade", "hillshade-accent-color", byZoom("hsla(80,30%,45%,0)", "hsla(80,30%,45%,.35)"));
    map.setPaintProperty("hillshade", "hillshade-exaggeration", ["interpolate", ["linear"], ["zoom"], 9, .6, 12, .7, 13.5, .5, 15, .38]);   // weaker up close, where it is stretched
  }
  // Water: the sea, rivers and streams, and the two old lakes. Not today's fishponds, reservoirs, pools, canals or drains.
  // A lake shape is kept if it touches the Sea of Galilee, the Dead Sea or its former southern basin.
  const SH = window.GEOSHAPES || {}, ring = id => SH[id] && SH[id][0];
  const lakes = [ring("8630890"), ring("9351124"), [[35.36, 31.0], [35.47, 31.0], [35.47, 31.3], [35.36, 31.3], [35.36, 31.0]]];
  if (lakes.every(Boolean)){
    const keep = ["any", ["match", ["get", "class"], ["ocean", "river"], true, false],
      ["all", ["==", ["get", "class"], "lake"], ["<", ["distance", {type:"MultiPolygon", coordinates: lakes.map(r => [r])}], 800]]];
    ["water", "water-shadow"].filter(has).forEach(id => map.setFilter(id, keep));
  }
  layers.filter(l => l["source-layer"] === "waterway" && l.type === "line").forEach(l => {
    map.setFilter(l.id, ["match", ["get", "class"], ["river", "stream"], true, false]);
    if (l.id === "waterway") map.setPaintProperty(l.id, "line-opacity", ["interpolate", ["linear"], ["zoom"], 10, 1, 13, .6]);
    if (l.id === "waterway-shadow") map.setPaintProperty(l.id, "line-opacity", ["interpolate", ["linear"], ["zoom"], 6, .6, 9, 1, 13, .3]);
  });
}

// The height data has a point about every 30 m, so close up the hill shading can only be a blur. Contour lines,
// computed in the browser from the same height tiles (maplibre-contour), stay sharp at any zoom (24 Dec 2026).
// Without the library, or if it fails, the map simply has no contours.
function contours(layers){
  if (typeof mlcontour === "undefined") return;
  try {
    const dem = new mlcontour.DemSource({url: "https://tiles.stadiamaps.com/data/terrarium/{z}/{x}/{y}.png", encoding: "terrarium", maxzoom: 13, worker: true, cacheSize: 60, timeoutMs: 15000});
    dem.setupMaplibre(maplibregl);
    // [every n metres, a stronger line every n metres], from that zoom on
    map.addSource("contours", {type: "vector", maxzoom: 15, tiles: [dem.contourProtocolUrl({
      thresholds: {11: [100, 500], 12: [50, 250], 13: [20, 100], 14: [10, 50]}, contourLayer: "contours", elevationKey: "ele", levelKey: "level", overzoom: 1})]});
    const water = layers.find(l => /water/.test(l["source-layer"] || "") && l.type === "fill"), strong = ["==", ["get", "level"], 1];
    map.addLayer({id: "contours", type: "line", source: "contours", "source-layer": "contours", minzoom: 11,
      // on the flat coast (0-20 m) the lines only trace noise in the data
      filter: ["any", ["<", ["get", "ele"], 0], [">", ["get", "ele"], 20]],
      layout: {"line-join": "round", "line-cap": "round"},
      paint: {"line-color": "#8a6a3c", "line-width": ["case", strong, 1.2, .7],
        "line-opacity": ["interpolate", ["linear"], ["zoom"], 11, 0, 12.5, ["case", strong, .7, .45]]}}, water && water.id);
  } catch(err){ console.error("contours", err.message); }
}

function startMap(){
  if (typeof maplibregl === "undefined"){ $("err").textContent = "The map library did not load. Check the internet connection and reload."; $("err").hidden = false; return; }
  map = new maplibregl.Map({
    container: "map",
    style: window.ATLAS_TEST_STYLE || "https://tiles.stadiamaps.com/styles/stamen_terrain.json",
    center: [35.4, 31.85], zoom: innerWidth < 760 ? 6.4 : 7.35, minZoom: 4.6, maxZoom: 17.5,
    maxBounds: [[25.0,24.0],[46.0,39.0]]
  });
  map.addControl(new maplibregl.NavigationControl({showCompass:false}), "top-right");
  map.addControl(new maplibregl.ScaleControl({unit:"metric"}), "bottom-left");
  map.on("error", e => { if (!ready){ $("err").textContent = "The terrain could not be loaded. Reload the page."; $("err").hidden = false; } });
  map.on("moveend", zoomLabels);

  map.on("load", () => {
    const layers = map.getStyle().layers;
    layers.forEach(l => {
      const sl = l["source-layer"] || "";
      if (l.type === "symbol" || MODERN.test(sl) || (l.type !== "raster" && l.type !== "hillshade" && l.type !== "background" && MODERN.test(l.id)))
        map.setLayoutProperty(l.id, "visibility", "none");
    });
    quietGround(layers);
    contours(layers);
    // Our areas go just beneath the water, so the coast and the lakes trim them.
    const water = layers.find(l => /water|ocean|sea/i.test(l["source-layer"] || "") && l.type === "fill")
               || layers.find(l => /water|ocean/i.test(l.id) && l.type === "fill");
    const before = water ? water.id : undefined;
    const T = {duration: 900};

    ERAS.forEach(e => {
      map.addSource(e.id, {type:"geojson", data:{type:"FeatureCollection", features: e.features.map(f => ({
        type:"Feature", properties:{id:f.id, kind:f.kind, edge:f.edge, color:f.color}, geometry: f.parts ? {type:"MultiPolygon", coordinates: f.parts.map(r => [r])} : {type:"Polygon", coordinates:[f.ring]}}))}});
      // Firm lines: drop the segments that only run along the edge of the drawing (they are not borders).
      const outer = ([x, y]) => x <= 31.4 || x >= 39.35 || y <= 28.0 || y >= 34.45;
      const lines = [];
      e.features.filter(f => f.edge === "firm").forEach(f => RINGS(f).forEach(ring => {
        let cur = [];
        for (let i = 1; i < ring.length; i++){
          const a = ring[i - 1], b = ring[i];
          if (outer(a) || outer(b)){ if (cur.length > 1) lines.push(cur); cur = []; continue; }   // a line that runs off the drawing stops at its edge
          if (!cur.length) cur.push(a);
          cur.push(b);
        }
        if (cur.length > 1) lines.push(cur);
      }));
      map.addSource(e.id + "-lines", {type:"geojson", data:{type:"FeatureCollection", features: lines.map(l => ({type:"Feature", properties:{}, geometry:{type:"LineString", coordinates:l}}))}});
      const kindIs = k => ["match", ["get","kind"], k, true, false];
      const add = (id, type, filter, paint) => map.addLayer({id: e.id + id, type, source: e.id, filter, paint:
        Object.assign(paint, {[type + "-opacity"]: 0, [type + "-opacity-transition"]: T}), layout: type === "line" ? {"line-join":"round"} : {}}, before);
      // The soft-area drawing is painted only when its era is shown (softOn), not here: 80 drawings at once
      // took about 1 GB and made iPhones close the page.
      add("-wash", "fill", kindIs("wash"), {"fill-color":["get","color"]});
      add("-nb", "fill", ["==", ["get","id"], "~none~"], {"fill-color":["get","color"]});   // firm neighbours are painted on the canvas now
      add("-unit", "fill", ["all", ["match", ["get","kind"], ["unit","city"], true, false], ["==", ["get","edge"], "firm"]], {"fill-color":["get","color"]});
      // invisible copies of every area, only to catch clicks
      add("-hit", "fill", true, {"fill-color":"#000"});
      add("-plan", "fill", ["==", ["get","edge"], "plan"], {"fill-color":["get","color"]});
      add("-dash", "line", ["match", ["get","edge"], ["dashed","plan"], true, false], {"line-color":["get","color"], "line-width":["interpolate", ["linear"], ["zoom"], 6, 2, 10, 3.5], "line-dasharray":[3, 2]});
      add("-dot", "line", ["==", ["get","edge"], "dotted"], {"line-color":["get","color"], "line-width":["interpolate", ["linear"], ["zoom"], 6, 2, 10, 3.5], "line-dasharray":[0.6, 2.2]});
      map.addLayer({id: e.id + "-firm", type:"line", source: e.id + "-lines", layout:{"line-join":"round"}, paint:{"line-opacity":0, "line-opacity-transition":T, "line-color":"#3b3a36", "line-width":["interpolate", ["linear"], ["zoom"], 6, 1, 10, 1.4, 13, 1.8]}}, before);
      if (e.wide){
        map.addSource(e.id + "-wide", {type:"geojson", data:{type:"Feature", properties:{}, geometry:{type:"LineString", coordinates:e.wide.ring.concat([e.wide.ring[0]])}}});
        map.addLayer({id: e.id + "-wide", type:"line", source: e.id + "-wide", layout:{visibility:"none", "line-join":"round"},
          paint:{"line-color": e.wide.color, "line-width":2.4, "line-dasharray":[3, 2]}}, before);
        const d = document.createElement("div"); d.className = "arrow"; d.textContent = e.wide.label;
        const w = document.createElement("div"); w.appendChild(d);
        new maplibregl.Marker({element: w, anchor: "center"}).setLngLat(e.wide.at).addTo(map); e._wideLab = d;
      }
      // leader lines from a name to a thin area it sits beside
      map.addSource(e.id + "-leads", {type:"geojson", data:{type:"FeatureCollection", features: e.features.filter(f => f._lead).map(f => ({type:"Feature", properties:{}, geometry:{type:"LineString", coordinates:f._lead}}))}});
      map.addLayer({id: e.id + "-lead", type:"line", source: e.id + "-leads", paint:{"line-opacity":0, "line-opacity-transition":T, "line-color":"#3b3a36", "line-width":1.2, "line-dasharray":[1, 1.5]}});
      add("-sel", "line", ["==", ["get","id"], ""], {"line-color":"#c0392b", "line-width":3, "line-blur":0.5});   // the clicked area: a plain red outline, so it is not mistaken for a kind of border
    });

    // Clicks: the smallest kind of thing under the pointer wins (a city over a kingdom over an empire).
    const RANK = {city:0, unit:1, neighbor:2, wash:3};
    map.on("click", ev => {
      if (window.CITIES && CITIES.inside()) return;   // MERGED: inside a city, the areas are background only
      const e = ERAS[eraIx];
      const hits = map.queryRenderedFeatures(ev.point, {layers:[e.id + "-hit"]});
      if (!hits.length){ showDetail(null); return; }
      hits.sort((a, b) => RANK[a.properties.kind] - RANK[b.properties.kind]);
      showDetail(e.features.find(f => f.id === hits[0].properties.id), true);
    });
    map.on("mousemove", ev => {
      const e = ERAS[eraIx];
      if (window.CITIES && CITIES.inside()){ map.getCanvas().style.cursor = ""; return; }
      map.getCanvas().style.cursor = map.queryRenderedFeatures(ev.point, {layers:[e.id + "-hit"]}).length ? "pointer" : "";
    });
    ready = true;
    if (window.CITIES) CITIES.mapReady();
    setEra(eraIx);
  });

  // Names on the map: HTML, so each can carry who used it.
  ERAS.forEach(e => {
    e.features.forEach(f => {
      if (!f.label) return;
      const d = document.createElement("div");
      const cls = f.kind === "wash" ? "wash" : f.kind === "neighbor" ? "nb" : f.kind === "city" ? "city" : "";
      d.className = "alab " + cls; d.tabIndex = 0; d.setAttribute("role", "button");
      let h = "";
      if (f.kind === "wash"){ h += `<div class="hd">${esc(f.tag || "Empire")} · ${esc(f.title)}</div>`; d.style.setProperty("--wc", f.color === "#c9a227" ? "#9a7a12" : f.color); }
      const main = f.label.text || (f.kind === "city" ? f.title.split(":")[0] : f.names[0].n);
      h += `<div class="n">${esc(main)}</div>`;
      if (f.names.length > 1 && f.names.every(n => n.t)){
        const rest = f.label.text ? f.names : f.names.slice(1);
        // long lists of names stay short on the map; the card has them all
        const many = rest.join && rest.reduce((k, n) => k + n.n.length + n.t.length, 0) > 70;
        const shown = many ? [] : rest;   // none picked out, so no side's term comes first
        h += `<div class="alt">` + shown.map(n => `<span class="ap"><i>${esc(n.n)}</i> (${esc(n.t)})</span>`).join(" · ")
          + (many ? `<span class="ap more">${rest.length} names, each side's own: click</span>` : "") + `</div>`;
      }
      d.innerHTML = h;
      d.setAttribute("aria-label", f.title);
      const go = ev => { ev.stopPropagation(); showDetail(f, true); };
      d.addEventListener("click", go);
      d.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); go(ev); } });
      f._lab = d;
      const w = document.createElement("div"); w.appendChild(d);   // MapLibre sets the wrapper's opacity; ours fades the inner element
      f._mk = new maplibregl.Marker({element: w, anchor: "center"}).setLngLat(f.label.at).addTo(map);
    });
    // an event's places: a red ring with the place's name
    (e.at || []).forEach(a => (e.arrows = e.arrows || []).push({at: a.ll, text: a.n, cls: a.side === "left" ? "evpin evl" : "evpin"}));
    e._arrows = (e.arrows || []).map(a => {
      const d = document.createElement("div"); d.className = "arrow" + (a.cls ? " " + a.cls : ""); d.textContent = a.text;
      const w = document.createElement("div"); w.appendChild(d);
      new maplibregl.Marker({element: w, anchor: a.cls === "evpin" ? "left" : a.cls === "evpin evl" ? "right" : "center"}).setLngLat(a.at).addTo(map);
      if (/^evpin/.test(a.cls || "")){   // the ring opens the card of its place
        d.setAttribute("role", "button"); d.tabIndex = 0;
        const go = ev => { ev.stopPropagation(); if (window.CITIES) CITIES.openPlace(e, a); };
        d.addEventListener("click", go);
        d.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); go(ev); } });
      }
      return d;
    });
  });
}

const start = Math.max(0, ERAS.findIndex(e => e.id === location.hash.slice(1).split("/")[0]));
eraIx = start; eraCard();
startMap();
setEra(start);
