// Named geographic features on the merged map (14 Dec 2026): seas, lakes, rivers, wadis, mountains,
// valleys and deserts. Data in geo-data.js (window.GEOFEATURES), river and lake shapes in geo-shapes.js
// (OpenStreetMap). Runs after engine.js and cities.js and uses their globals (map, ready, ERAS, eraIx).
//
// Look: quiet cartographic labels in the terrain's own colours: water in blue italic, mountains in brown
// with a small triangle, regions in widely spaced small capitals. The names of areas and cities always win:
// a feature name that would touch one drops its second line, and if it still touches, it is hidden.
// Fewer at the wide view (the z value of each feature), more on zoom.
(function(){
const FS = window.GEOFEATURES || [], SH = window.GEOSHAPES || {};
const yearNow = () => (ERAS[eraIx] && ERAS[eraIx]._y != null) ? ERAS[eraIx]._y : 2026;
// On the Hebrew or Arabic map a name that was written in the reader's own letters shows in them.
const T = window.T || (s => s), LETTERS = {he: /[\u05d0-\u05ea]/, ar: /[\u0621-\u064a]/}[window.ATLAS_LANG];
const own = n => LETTERS && LETTERS.test(n.orig || "") ? n.orig : null;
const inUse = (n, y) => (n.when || []).some(([a, b]) => y >= a && y <= b);
const fmtY = y => y < 0 ? (-y) + " BCE" : y + " CE";
const KIND = {sea:"Sea", lake:"Lake", river:"River", wadi:"Wadi (seasonal stream)", peak:"Mountain", range:"Mountain range",
  region:"Region", valley:"Valley", crater:"Makhtesh (erosion cirque)"};
const CLS = {sea:"water sea", lake:"water", river:"water riv", wadi:"water riv", peak:"mtn", range:"rng", region:"reg", valley:"reg", crater:"reg"};
const STAT = {old:"Scholarly consensus, anchor to come", now:"General knowledge"};
let els = [], hlOn = null;

const css = document.createElement("style");
css.textContent = `
.glab{cursor:pointer;white-space:nowrap;text-align:center;opacity:0;pointer-events:none;transition:opacity .6s ease;
  text-shadow:0 0 3px #f2e9d6,0 0 3px #f2e9d6,0 0 5px #f2e9d6}
.glab.on{opacity:1;pointer-events:auto}
.glab .gn{font-family:var(--display);font-size:13px;line-height:1.1}
.glab .ga{font-family:var(--display);font-size:11.5px;line-height:1.2;opacity:.85}
.glab.noalt .ga{display:none}
.glab.water{color:#2f6690}
.glab.water .gn{font-style:italic}
.glab.sea .gn{font-size:14px;letter-spacing:.16em}
.glab.riv .gn{font-size:12px}
.glab.mtn{color:#6a4a26}
.glab.mtn .gn::before{content:"\\25B2";font-size:8px;margin-right:4px;vertical-align:1px}
.glab.rng,.glab.reg{color:#7a6448}
.glab.rng .gn,.glab.reg .gn{font-family:var(--body);font-size:10.5px;letter-spacing:.28em;text-transform:uppercase;font-weight:500}
.glab.reg .ga,.glab.rng .ga{letter-spacing:0}
.glab:hover .gn{text-decoration:underline dotted;text-underline-offset:3px}
.glab.sel .gn{text-decoration:underline;text-decoration-color:var(--accent);text-underline-offset:3px}
.glab:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:3px}
.app.incity .glab{opacity:0 !important;pointer-events:none !important}
.gcard .gkind{font-size:12.5px;color:var(--ink-soft);margin-top:2px}
.gcard .gnow{font-weight:600}
.gcard .gtag{display:inline-block;font-size:10.5px;font-weight:600;letter-spacing:.03em;color:var(--accent);border:1px solid var(--accent);border-radius:999px;padding:0 6px;margin-left:6px;vertical-align:1px}
.gcard .gst{font-size:11.5px;color:var(--ink-soft);font-style:italic}
.gcard .gchg{margin-top:10px;padding:8px 10px;border-left:3px solid #2f6690;background:rgba(47,102,144,.07);border-radius:0 4px 4px 0;font-size:13.5px}
.gcard .gchg b{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#2f6690}
.gcard .gph{margin:10px 0 4px}.gcard .gph img{display:block;width:100%;max-height:230px;object-fit:cover;background:#e9e4da;border-radius:4px}.gcard .gph figcaption{font-size:12px;color:var(--ink-soft);margin-top:4px}.gcard .gph a{color:var(--accent)}
.gcard .gsrc{font-size:12px;color:var(--ink-soft);margin-top:10px}
`;
document.head.appendChild(css);

function makeLabels(){
  FS.forEach(f => {
    const d = document.createElement("div");
    d.className = "glab " + CLS[f.kind]; d.tabIndex = 0; d.setAttribute("role", "button");
    d.setAttribute("aria-label", f.en + ": names through time");
    d.innerHTML = `<div class="gn">${esc(f.en)}</div><div class="ga"></div>`;
    if (f.rot) d.style.transform = `rotate(${f.rot}deg)`;
    const go = ev => { ev.stopPropagation(); open(f); };
    d.addEventListener("click", go);
    d.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); go(ev); } });
    const w = document.createElement("div"); w.appendChild(d);
    new maplibregl.Marker({element: w, anchor: "center"}).setLngLat(f.at).addTo(map);
    f._el = d; els.push(d);
  });
}

// The names in use at the map's year go under the label (from zoom 8; never the English label again).
function names(){
  const y = yearNow();
  FS.forEach(f => {
    // at most three, never the English label again
    const cur = f.names.filter(n => inUse(n, y)).map(n => own(n) || n.n).filter(n => n !== T(f.en) && !n.includes(f.en) && !f.en.includes(n.split(" / ")[0])).slice(0, 3);
    f._el.querySelector(".ga").textContent = cur.join(" · ");
  });
}

function place(){
  if (!map || !els.length) return;
  const z = map.getZoom(), boxes = [];
  const grow = (r, p) => ({left: r.left - p, right: r.right + p, top: r.top - p, bottom: r.bottom + p});
  const hit = r => boxes.some(q => r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top);
  document.querySelectorAll(".alab.on:not(.hide), .arrow.on, .panel, .leavebtn:not([hidden])").forEach(a => { const r = a.getBoundingClientRect(); if (r.width) boxes.push(grow(r, 3)); });
  document.querySelectorAll(".cmk.on .cd, .cmk.on:not(.nolbl) .cl").forEach(a => boxes.push(grow(a.getBoundingClientRect(), 2)));
  // the more important names first: lower z, then the order in the data
  FS.slice().sort((a, b) => a.z - b.z).forEach(f => {
    const d = f._el, vis = z >= f.z || f === hlOn;
    d.classList.toggle("on", vis);
    if (!vis) return;
    d.classList.toggle("noalt", z < 8 || !d.querySelector(".ga").textContent);
    d.classList.remove("hide");
    if (f !== hlOn && hit(d.getBoundingClientRect())){
      d.classList.add("noalt");
      if (hit(d.getBoundingClientRect())){ d.classList.remove("on"); return; }
    }
    boxes.push(d.getBoundingClientRect());
  });
}

// ---------- the card ----------
// Photos (20 Dec 2026): Commons files, loaded from Commons; the credit links to the file page.
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", CF = "https://commons.wikimedia.org/wiki/File:";
function photo(p){
  const f = encodeURIComponent(p.file.replace(/ /g, "_"));
  return `<figure class="gph"><a href="${CF + f}" target="_blank" rel="noopener"><img src="${FP + f}?width=640" alt="${esc(p.caption)}" loading="lazy"></a><figcaption>${esc(p.caption)} <a href="${CF + f}" target="_blank" rel="noopener">Photo: ${esc(p.credit)}, via Wikimedia Commons</a></figcaption></figure>`;
}
function open(f){
  const y = yearNow(), det = $("detail");
  if (window.CITIES && CITIES.inside()) return;
  showDetail(null);   // clears any area selection, shows the era card; we then take the detail panel
  let h = `<button class="back" type="button" id="gback">← ${esc(ERAS[eraIx].year)}: the whole map</button>`;
  h += `<div class="gcard"><h3>${esc(f.en)}</h3><div class="gkind">${esc(KIND[f.kind])}${f.elev ? ` · ${f.elev.toLocaleString("en")} m` : ""}</div>`;
  h += `<span class="chip">General knowledge · where it is and what it is</span>`;
  h += `<p>${esc(f.about)}</p>`;
  (f.photos || []).forEach(p => { h += photo(p); });
  h += `<h4>Names, and who used them</h4><ul class="nlist">` + f.names.map(n => {
    const now = inUse(n, y), modern = (n.when || []).length && n.when.every(([a]) => a >= 1850);
    return `<li${now ? ' class="gnow"' : ""}><span class="nm">${esc(n.n)}</span><span class="or" dir="auto">${esc(n.orig)}</span>${now ? `<span class="gtag">in use in ${esc(fmtY(y))}</span>` : ""}<div class="by">${esc(n.by)}</div><div class="gst">${modern ? STAT.now : STAT.old}</div></li>`;
  }).join("") + `</ul>`;
  if (f.changed) h += `<div class="gchg"><b>How it changed</b><p style="margin:4px 0 0">${esc(f.changed)}</p></div>`;
  if (f.future) h += `<div class="future">To come: ${esc(f.future)}</div>`;
  if (f.osm) h += `<p class="gsrc">Shape: OpenStreetMap (© OpenStreetMap contributors, ODbL), today's course or shoreline.</p>`;
  h += `</div>`;
  det.innerHTML = h; det.hidden = false; $("era").hidden = true; det.parentElement.scrollTop = 0;
  $("gback").addEventListener("click", () => showDetail(null));
  select(f);
}

// Highlight the chosen feature: its shape if we have one, and its name.
function select(f){
  hlOn = f;
  els.forEach(e => e.classList.toggle("sel", f && e === f._el));
  if (!map || !map.getSource("geo-hl")) return;
  const lines = f && f.osm && SH[f.osm] ? SH[f.osm] : [];
  map.getSource("geo-hl").setData({type:"Feature", properties:{}, geometry:{type:"MultiLineString", coordinates: lines}});
  if (f){
    if (lines.length){
      let b = [180, 90, -180, -90]; lines.flat().forEach(([x, y]) => { b = [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)]; });
      try { map.fitBounds([[b[0], b[1]], [b[2], b[3]]], {padding: pad(), duration: 900, maxZoom: 10}); } catch(err){}
    } else map.easeTo({center: f.at, zoom: Math.max(map.getZoom(), f.z || 7.6, 8.2), duration: 900});
  }
  place();
}

function mapReady(){
  // Rivers always drawn, thin and quiet; the chosen feature drawn bolder on top.
  const rivers = FS.filter(f => f.osm && (f.kind === "river" || f.kind === "wadi") && SH[f.osm]);
  map.addSource("geo-riv", {type:"geojson", data:{type:"FeatureCollection", features: rivers.map(f => ({type:"Feature", properties:{z: f.z}, geometry:{type:"MultiLineString", coordinates: SH[f.osm]}}))}});
  const rp = {"line-color":"#5b8db5", "line-opacity":.75, "line-width":["interpolate", ["linear"], ["zoom"], 6, .7, 9, 1.4, 12, 2.2]};
  map.addLayer({id:"geo-riv", type:"line", source:"geo-riv", filter:["==", ["get","z"], 0], layout:{"line-join":"round", "line-cap":"round"}, paint: rp});
  map.addLayer({id:"geo-riv2", type:"line", source:"geo-riv", minzoom: 7.8, filter:[">", ["get","z"], 0], layout:{"line-join":"round", "line-cap":"round"}, paint: Object.assign({}, rp)});
  map.addSource("geo-hl", {type:"geojson", data:{type:"Feature", properties:{}, geometry:{type:"MultiLineString", coordinates: []}}});
  map.addLayer({id:"geo-hl", type:"line", source:"geo-hl", layout:{"line-join":"round", "line-cap":"round"},
    paint:{"line-color":"#1f5a8a", "line-width":["interpolate", ["linear"], ["zoom"], 6, 2, 10, 3.5], "line-opacity":.9}});
  makeLabels(); names();
  map.on("zoom", place);
  map.on("moveend", place);
  // When the detail panel is closed or taken by an area, drop our highlight.
  new MutationObserver(() => { if (hlOn && ($("detail").hidden || !$("detail").querySelector(".gcard"))) select(null); })
    .observe($("detail"), {attributes: true, childList: true});
  place();
  // #geo/<id> (from the geography index, 20 Dec 2026) opens that feature's card.
  const m = /^#geo\/([\w-]+)/.exec(typeof START_HASH === "string" ? START_HASH : "");
  const f0 = m && FS.find(f => f.id === m[1]);
  if (f0) setTimeout(() => open(f0), 400);
}

window.GEO = {
  onEra(){ if (!els.length) return; names(); place(); },
  labels(){ if (els.length) place(); }
};
if (typeof map === "undefined" || !map) return;
if (ready) mapReady(); else map.once("load", mapReady);
})();
