// "The peoples of the land, moving through time": the dot map at the top of the peoples page (31 Dec 2026).
// Needs maplibregl, peoples.js (window.PEOPLES) and spread-data.js (window.SPREAD). Draws into #spread.
// Dots  = numbers (spread-data.js). Soft colour = where a people lived (its `places` in peoples.js), also for peoples with no number.
// Every dot is worked out once, at load, for all years; showing a year is then only drawing.
(function(){
"use strict";
const host = document.getElementById("spread"), S = window.SPREAD, P = window.PEOPLES;
if (!host || !S || !P) return;
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const yr = y => { y = y > 1800 ? Math.floor(y + 1e-6) : Math.round(y); return y < 0 ? `${-y} BCE` : y === 0 ? "1 CE" : y < 1000 ? `${y} CE` : `${y}`; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const Y0 = -1400, Y1 = 2026.9;
const ids = Object.keys(S.PEOPLE), page = {}; P.forEach(p => page[p.id] = p);
const nameOf = id => (S.PEOPLE[id] || {}).name || (S.PEOPLE[id] || {}).short || page[id].short || page[id].name;
// a people whose name changed: [[from year, name], …] in spread-data.js
const nameAt = (id, y) => { const L = (S.PEOPLE[id] || {}).names; if (!L) return nameOf(id); let n = L[0][1]; L.forEach(a => { if (y >= a[0]) n = a[1]; }); return n; };
const colorOf = id => (S.PEOPLE[id] || page[id]).color;

/* ---------- the time bar: recent centuries get more room, because more is known and more happens ---------- */
const TB = [[-1400,0],[-600,.17],[140,.36],[640,.46],[1300,.57],[1800,.67],[1900,.77],[1950,.87],[Y1,1]];
const lerpT = (v, a, b) => { for (let i = 1; i < TB.length; i++) if (v <= TB[i][a] || i === TB.length - 1){ const p = TB[i-1], q = TB[i]; return p[b] + (q[b] - p[b]) * (v - p[a]) / (q[a] - p[a]); } };
const uOf = y => clamp(lerpT(y, 0, 1), 0, 1), yOf = u => lerpT(clamp(u, 0, 1), 1, 0);

/* ---------- numbers ---------- */
const KEYS = {};
ids.forEach(id => { let w = {}, tot = 1; KEYS[id] = S.PEOPLE[id].k.map(([y, n, reg]) => {
  if (reg){ w = {}; tot = 0; reg.split(" ").forEach(t => { const v = parseFloat(t.slice(3)); w[t.slice(0, 3)] = v; tot += v; }); }
  return {y, n, w, tot}; }); });
function regionsAt(id, y){ // {region: thousands}
  const k = KEYS[id], out = {}; if (y < k[0].y) return out;
  let a = k[k.length-1], b = a, f = 0;
  for (let i = 1; i < k.length; i++) if (y <= k[i].y){ a = k[i-1]; b = k[i]; f = (y - a.y) / (b.y - a.y); break; }
  const n = a.n + (b.n - a.n) * f; if (n <= 0) return out;
  // the regional shares slide from one keyframe to the next, weighted by how many people each stands for
  const A = a.n * (1 - f), B = b.n * f; let s = A + B; if (s <= 0) return out;
  for (const r in a.w) out[r] = (out[r] || 0) + A * a.w[r] / a.tot; for (const r in b.w) out[r] = (out[r] || 0) + B * b.w[r] / b.tot;
  return out;
}
const totalAt = (id, y) => { const k = KEYS[id]; if (y < k[0].y) return 0; for (let i = 1; i < k.length; i++) if (y <= k[i].y) return k[i-1].n + (k[i].n - k[i-1].n) * (y - k[i-1].y) / (k[i].y - k[i-1].y); return k[k.length-1].n; };

/* ---------- the land: west of these lines is sea, east is the Jordan (lat, lon) ---------- */
const COAST = [[29.5,34.9],[31.2,34.25],[31.32,34.24],[31.5,34.45],[31.67,34.56],[31.8,34.645],[31.95,34.72],[32.05,34.757],[32.17,34.812],[32.33,34.862],[32.5,34.9],[32.62,34.927],[32.75,34.965],[32.825,34.972],[32.835,35.03],[32.9,35.09],[33.0,35.095],[33.1,35.12],[33.4,35.2]];
const EAST = [[29.5,34.97],[30.0,35.13],[30.5,35.2],[31.0,35.36],[31.3,35.38],[31.5,35.39],[31.72,35.45],[31.78,35.53],[32.1,35.53],[32.5,35.55],[32.7,35.56],[32.72,35.53],[32.8,35.535],[32.86,35.51],[32.9,35.58],[33.0,35.62],[33.3,35.63]];
const lineAt = (L, lat) => { if (lat <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (lat <= L[i][0]) return L[i-1][1] + (L[i][1] - L[i-1][1]) * (lat - L[i-1][0]) / (L[i][0] - L[i-1][0]); return L[L.length-1][1]; };
const inRing = (x, y, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y) && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
const onLand = (x, y, reg) => reg.east ? inRing(x, y, reg.poly) : x > lineAt(COAST, y) && x < lineAt(EAST, y);

/* ---------- one life for every dot ---------- */
let seed = 20261231; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(6.2831853 * rnd());
const SPOTS = (id, y) => id === "jews" ? (y > 1880 ? "jew" : "at") : id === "arabs" ? (y > 1949 ? "arab" : "at") : id === "others" && y > 1950 ? "jew" : /migrant|asylum/.test(id) ? "jew" : id;
function place(id, r, y){
  const reg = S.REG[r], at = reg[SPOTS(id, y)] || reg.at, xs = reg.poly.map(q => q[0]), ys = reg.poly.map(q => q[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  for (let n = 0; n < 60; n++){
    let x, la;
    if (rnd() < reg.base){ x = x0 + rnd() * (x1 - x0); la = y0 + rnd() * (y1 - y0); if (!inRing(x, la, reg.poly)) continue; }
    else { let t = rnd() * at.reduce((s, a) => s + a[3], 0), a = at[0]; for (const q of at){ a = q; if ((t -= q[3]) <= 0) break; }
      x = a[0] + gauss() * a[2] / 94.5; la = a[1] + gauss() * a[2] / 111; }
    if (onLand(x, la, reg)) return [x, la];
  }
  return [at[0][0], at[0][1]];
}
const mx = lon => (lon + 180) / 360, my = lat => .5 - Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) / (2 * Math.PI);
const DOTS = []; // {x, y (0..1 mercator), h:[[u, people index]…], end (u) or 9, rm}
(function live(){
  const years = []; for (let y = Y0; y < 1800; y += 10) years.push(y); for (let y = 1800; y <= 2027; y++) years.push(y);
  ids.forEach(id => KEYS[id].forEach(k => { if (!years.includes(k.y) && k.y > Y0 && k.y < 2027) years.push(k.y); })); years.sort((a, b) => a - b);
  const alive = {}; // alive[id][region] = [dots]
  ids.forEach(id => { alive[id] = {}; for (const r in S.REG) alive[id][r] = []; });
  let prev = Y0 - 1;
  years.forEach(y => {
    const lost = {}, won = {};
    ids.forEach(id => {
      const want = regionsAt(id, y), cur = {}; let sum = 0, have = 0;
      for (const r in S.REG){ cur[r] = alive[id][r].length; have += cur[r]; sum += want[r] || 0; }
      let T = sum > 0 && sum < 1 ? 1 : Math.round(sum);
      const gap = r => (want[r] || 0) - cur[r], best = s => { let b = null; for (const r in S.REG){ if (s < 0 && !cur[r]) continue; if (b === null || s * gap(r) > s * gap(b)) b = r; } return b; };
      const was = Object.assign({}, cur);
      while (have < T){ cur[best(1)]++; have++; } while (have > T){ cur[best(-1)]--; have--; }
      for (let n = 0; n < 4000; n++){ const up = best(1), dn = best(-1); if (dn === null || gap(up) < .6 || gap(dn) > -.6 || up === dn) break; cur[up]++; cur[dn]--; }
      lost[id] = {}; won[id] = {}; for (const r in S.REG){ const d = cur[r] - was[r]; if (d > 0) won[id][r] = d; else if (d < 0) lost[id][r] = -d; }
    });
    const when = () => uOf(prev < Y0 ? Y0 : prev + rnd() * (y - prev));
    const take = (id, r) => { const L = alive[id][r]; return L.splice(Math.floor(rnd() * L.length), 1)[0]; };
    const forced = id => S.REMOVED.some(m => m.p === id && y > m.y0 && y <= m.y1);
    S.INTO.forEach(([a, b, f, t]) => { if (y < f || y > t || forced(a)) return; for (const r in lost[a]) while (lost[a][r] > 0 && won[b][r] > 0){ const d = take(a, r); d.h.push([when(), ids.indexOf(b)]); alive[b][r].push(d); lost[a][r]--; won[b][r]--; } });
    ids.forEach(id => {
      for (const r in lost[id]) while (lost[id][r]-- > 0){ const d = take(id, r); d.end = when(); d.rm = forced(id); }
      for (const r in won[id]) while (won[id][r]-- > 0){ const at = place(id, r, y), d = {x:mx(at[0]), y:my(at[1]), h:[[prev < Y0 ? -1 : when(), ids.indexOf(id)]], end:9, rm:false}; alive[id][r].push(d); DOTS.push(d); }
    });
    prev = y;
  });
  DOTS.sort(() => rnd() - .5); // so that no people is always painted on top
})();

/* ---------- page ---------- */
const css = document.createElement("style"); css.textContent = `
#spread{background:var(--panel);border:1px solid var(--rule);border-radius:8px;margin:14px 0 8px;overflow:hidden;direction:ltr}
#spread .sp-main{display:grid;grid-template-columns:minmax(0,1fr) 300px}
#spread .sp-map{position:relative;height:min(660px,74vh);min-height:420px;background:#e6dcc4}
#spread .sp-map .m,#spread .sp-map canvas.dots{position:absolute;inset:0}
#spread .sp-map .m .maplibregl-canvas{filter:saturate(.62) brightness(1.06)}
#spread canvas.dots{width:100%;height:100%;pointer-events:none}
#spread .sp-names{position:absolute;inset:0;pointer-events:none;overflow:hidden}
#spread .sp-names span{position:absolute;transform:translate(-50%,-50%);font:600 14px var(--display);white-space:nowrap;text-shadow:0 0 3px #fff,0 0 4px #fff,0 0 7px #fff;transition:opacity .35s}
#spread .sp-names .town{font:500 11px var(--body);color:#4b463c;transform:translate(6px,-50%);display:block}
#spread .sp-names .town::before{content:"";position:absolute;inset-inline-start:-8px;top:50%;width:4px;height:4px;margin-top:-2px;background:#2c2924}
#spread .sp-key{position:absolute;left:10px;bottom:10px;background:rgba(251,247,238,.92);border:1px solid var(--rule);border-radius:6px;padding:6px 10px;font-size:12px;line-height:1.45;color:var(--ink);max-width:235px}
#spread .sp-key i{display:inline-block;border-radius:50%;vertical-align:middle;margin-inline-end:6px}
#spread .sp-side{border-inline-start:1px solid var(--rule);padding:14px 16px;display:flex;flex-direction:column;min-height:0;height:min(660px,74vh);min-height:420px;overflow:auto}
#spread .sp-year{font:600 34px/1.05 var(--display);font-variant-numeric:tabular-nums}
#spread .sp-tot{font-size:14.5px;margin:4px 0 6px}
#spread .sp-cert{align-self:flex-start;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;border:1px solid}
#spread .sp-cert.guess,#spread .sp-cert.mix{color:var(--warn);border-style:dashed}#spread .sp-cert.est{color:#5d6b3a}#spread .sp-cert.count{color:var(--accent)}
#spread .sp-list{margin:12px 0 0;display:flex;flex-direction:column;gap:1px}
#spread .sp-list button{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:12px 1fr auto;gap:2px 8px;align-items:center;padding:4px 6px;border-radius:5px;font-size:13.5px;line-height:1.25;width:100%}
#spread .sp-list button:hover{background:rgba(44,41,36,.06)}#spread .sp-list button[aria-pressed=true]{background:rgba(46,74,122,.13)}
#spread button:focus-visible,#spread input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
#spread .sp-list i{width:11px;height:11px;border-radius:50%}
#spread .sp-list b{font-weight:600;font-variant-numeric:tabular-nums}
#spread .sp-list .bar{grid-column:2/4;height:4px;border-radius:2px;min-width:1px}
#spread .sp-also{font-size:12.5px;color:var(--ink-soft);margin-top:12px;border-top:1px solid var(--rule);padding-top:8px}
#spread .sp-also div{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}
#spread .sp-also button{all:unset;cursor:pointer;display:inline-flex;gap:5px;align-items:center;font-size:12px;color:var(--ink);border:1px solid var(--rule);border-radius:999px;padding:1px 8px}
#spread .sp-also button[aria-pressed=true]{background:rgba(46,74,122,.13);border-color:var(--accent)}
#spread .sp-also i{width:8px;height:8px;border-radius:50%}
#spread .sp-go{font-size:13px;margin-top:8px}
#spread .sp-time{border-top:1px solid var(--rule);padding:10px 14px 4px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 14px;align-items:center}
#spread .sp-play{all:unset;box-sizing:border-box;cursor:pointer;width:46px;height:46px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center}
#spread .sp-track{position:relative;height:64px;touch-action:none}
#spread .sp-track canvas{position:absolute;left:0;top:14px;width:100%;height:34px;border-radius:4px}
#spread .sp-track input{position:absolute;left:-8px;top:10px;width:calc(100% + 16px);height:42px;margin:0;background:none;-webkit-appearance:none;appearance:none;cursor:pointer}
#spread .sp-track input::-webkit-slider-runnable-track{height:42px;background:none}
#spread .sp-track input::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:42px;border-radius:5px;background:rgba(255,255,255,.35);border:2.5px solid #2c2924;box-shadow:0 1px 4px rgba(0,0,0,.35)}
#spread .sp-track input::-moz-range-track{height:42px;background:none}
#spread .sp-track input::-moz-range-thumb{width:11px;height:37px;border-radius:5px;background:rgba(255,255,255,.35);border:2.5px solid #2c2924}
#spread .sp-track .ev{all:unset;position:absolute;top:0;width:13px;height:13px;margin-left:-6.5px;cursor:pointer;z-index:2}
#spread .sp-track .ev::after{content:"";position:absolute;inset:2.5px;background:#8a2f2f;transform:rotate(45deg)}
#spread .sp-track .tk{position:absolute;top:50px;transform:translateX(-50%);font-size:11px;color:var(--ink-soft);white-space:nowrap}
#spread .sp-ctl{grid-column:2;display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12.5px;color:var(--ink-soft);align-items:center;margin-top:2px}
#spread .sp-ctl button{all:unset;cursor:pointer;color:var(--accent);font-weight:600;padding:3px 0}
#spread .sp-ctl button[aria-pressed=true]{text-decoration:underline;text-underline-offset:4px}
#spread .sp-note{padding:8px 16px 14px;font-size:15px;min-height:88px}
#spread .sp-note p{margin:0 0 6px;max-width:860px}#spread .sp-note .src{font-size:12.5px;color:var(--ink-soft)}
#spread .sp-note .rem{color:var(--rem);font-weight:600}
#spread .sp-over{font:600 22px/1 var(--display);position:absolute;top:10px;left:10px;background:rgba(251,247,238,.92);border-radius:6px;padding:7px 11px;font-variant-numeric:tabular-nums;border:1px solid var(--rule);display:none}
#spread:fullscreen{overflow:auto;margin:0;border:0;border-radius:0}
#spread:fullscreen .sp-map,#spread:fullscreen .sp-side{height:calc(100vh - 205px)}
@media (max-width:820px){#spread .sp-main{grid-template-columns:1fr}#spread .sp-map{height:62vh;min-height:360px}#spread .sp-side{height:auto;min-height:0;border-inline-start:0;border-top:1px solid var(--rule);padding:10px 14px}
 #spread .sp-over{display:block}#spread .sp-main{display:contents}#spread{display:flex;flex-direction:column}#spread .sp-side{order:4}#spread .sp-note{order:3;min-height:128px}#spread .sp-time{order:2;padding:8px 14px 2px;border-top:0}#spread .sp-year{display:none}#spread .sp-key{font-size:11px;max-width:190px;padding:4px 8px}#spread .tk.sm{display:none}}
`; document.head.appendChild(css);
host.innerHTML = `<div class="sp-main"><div class="sp-map"><div class="m"></div><canvas class="dots"></canvas><div class="sp-names"></div><div class="sp-over"></div>
  <div class="sp-key"><div><i style="width:7px;height:7px;background:#2c2924"></i>One dot = 1,000 people</div><div><i style="width:16px;height:10px;border-radius:5px;background:#7a6a55;opacity:.45;filter:blur(1.5px)"></i>Soft colour = where they lived</div><div><i style="width:9px;height:9px;border:2px solid #a11d1d"></i>Killed, expelled or fled</div></div></div>
 <div class="sp-side"><div class="sp-year"></div><div class="sp-tot"></div><span class="sp-cert"></span><div class="sp-list" role="group" aria-label="Peoples in this year"></div><div class="sp-go"></div><div class="sp-also"></div></div></div>
 <div class="sp-time"><button type="button" class="sp-play" aria-label="Play"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M6 3l11 7-11 7z"/></svg></button>
  <div class="sp-track"><canvas></canvas><input type="range" min="0" max="1" step="0.0005" aria-label="Year"></div>
  <div class="sp-ctl"><span>Bar: each people's share of the land's population</span><button type="button" class="slow" aria-pressed="false">Slower</button><button type="button" class="full">Full screen</button></div></div>
 <div class="sp-note" aria-live="off"></div>`;
const q = s => host.querySelector(s), box = q(".sp-map"), cv = q("canvas.dots"), names = q(".sp-names"), slider = q("input");
let u = uOf(-750), sel = null, playing = false, slow = false, map = null, mapReady = false, dirty = true;

/* ---------- the time bar's picture: shares of the whole, and the removal stops ---------- */
function drawStrip(){
  const c = q(".sp-track canvas"), W = c.width = Math.round(c.clientWidth * Math.min(2, devicePixelRatio || 1)), H = c.height = 68, g = c.getContext("2d"); if (!W) return;
  for (let x = 0; x < W; x++){ const y = yOf(x / W), v = ids.map(id => totalAt(id, y)), t = v.reduce((a, b) => a + b, 0) || 1; let top = 0;
    ids.forEach((id, i) => { const h = v[i] / t * H; if (!h) return; g.globalAlpha = sel && sel !== id ? .22 : .9; g.fillStyle = colorOf(id); g.fillRect(x, top, 1.2, h + .5); top += h; }); }
}
const stops = {}; P.forEach(p => (p.events || []).forEach(e => { if (e.kind === "removal" && e.y >= Y0){ const k = Math.round(e.y) + "|" + (e.map || e.label); (stops[k] = stops[k] || {y:e.y, map:e.map, label:e.label, who:[]}).who.push(p.short || p.name); } }));
const STOPS = Object.values(stops).sort((a, b) => a.y - b.y);
STOPS.forEach(e => { const b = document.createElement("button"); b.type = "button"; b.className = "ev"; b.style.left = uOf(e.y) * 100 + "%"; b.title = `${yr(e.y)}: ${e.label} (${e.who.join(", ")})`; b.setAttribute("aria-label", b.title); b.onclick = () => { stop(); setU(uOf(e.y + (e.y > 1800 ? .6 : 1))); }; q(".sp-track").appendChild(b); });
[[-1400],[-1000,1],[-600,1],[-200,1],[140],[640,1],[1000,1],[1300],[1800],[1900,1],[1950],[1975,1],[2026]].forEach(([y, sm]) => { const t = document.createElement("span"); t.className = "tk" + (sm ? " sm" : ""); t.textContent = yr(y); t.style.left = clamp(uOf(y) * 100, 2.5, 98.5) + "%"; q(".sp-track").appendChild(t); });

/* ---------- soft colours: each snapshot of a people's places, painted once and small ---------- */
const smooth = ring => { let r = ring; for (let n = 0; n < 2; n++){ const o = []; r.forEach((a, i) => { const b = r[(i + 1) % r.length]; o.push([a[0]*.75 + b[0]*.25, a[1]*.75 + b[1]*.25], [a[0]*.25 + b[0]*.75, a[1]*.25 + b[1]*.75]); }); r = o; } return r; };
const washes = new Map();
function wash(p, i){
  const key = p.id + i; if (washes.has(key)) return washes.get(key);
  const sn = p.places[i], rings = (sn.areas || []).map((r, k) => [r, sn.faint || (sn.faintAreas || []).includes(k)]).filter(r => r[0].length > 2), towns = rings.length ? [] : (sn.towns || []).map(t => t[1]);
  const pts = [].concat(...rings.map(r => r[0]), towns); let out = null;
  if (pts.length){
    const xs = pts.map(a => mx(a[0])), ys = pts.map(a => my(a[1])), pad = .00035, x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad, y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
    const k = Math.min(150000, 420 / Math.max(x1 - x0, y1 - y0)), c = document.createElement("canvas"); c.width = Math.ceil((x1 - x0) * k); c.height = Math.ceil((y1 - y0) * k);
    const g = c.getContext("2d"), X = a => [(mx(a[0]) - x0) * k, (my(a[1]) - y0) * k], col = colorOf(p.id), B = .00011 * k;
    rings.forEach(([r, faint]) => { const s = smooth(r).map(X), path = () => { g.beginPath(); s.forEach((a, j) => j ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1])); g.closePath(); };
      if (sn.style === "bible"){ g.globalAlpha = .9; g.strokeStyle = "#3a352c"; g.lineWidth = 2; g.setLineDash([7, 5]); path(); g.stroke(); g.setLineDash([]); g.globalAlpha = .15; g.fillStyle = col; g.fill(); return; }
      // a blurred edge without canvas filters (Safari has none): the shape is drawn off the canvas and only its shadow lands on it
      g.save(); g.globalAlpha = faint ? .5 : 1; g.shadowColor = col; g.shadowBlur = B * 1.6; g.shadowOffsetX = 5000; g.translate(-5000, 0); g.fillStyle = col; path(); g.fill(); g.restore(); });
    towns.forEach(t => { const a = X(t), R = .00026 * k, gr = g.createRadialGradient(a[0], a[1], 0, a[0], a[1], R); gr.addColorStop(0, col); gr.addColorStop(.35, col); gr.addColorStop(1, col + "00"); g.fillStyle = gr; g.beginPath(); g.arc(a[0], a[1], R, 0, 7); g.fill(); });
    out = {c, x0, y0, x1, y1, cx:xs.reduce((a, b) => a + b) / xs.length, cy:ys.reduce((a, b) => a + b) / ys.length};
  }
  washes.set(key, out); return out;
}
const levelAt = (p, y) => { const k = p.presence; if (y < k[0][0]) return 0; for (let i = 1; i < k.length; i++) if (y <= k[i][0]) return k[i-1][1] + (k[i][1] - k[i-1][1]) * (y - k[i-1][0]) / (k[i][0] - k[i-1][0]); return y > k[k.length-1][0] + 1 ? 0 : k[k.length-1][1]; };
function snapsAt(p, y){ // one snapshot, or two while one gives way to the next
  const L = p.places || []; if (!L.length) return []; if (L.length === 1 || y <= L[0].y) return [[0, 1]];
  for (let i = 1; i < L.length; i++) if (y <= L[i].y){ const f = (y - L[i-1].y) / (L[i].y - L[i-1].y), s = f * f * (3 - 2 * f); return [[i - 1, 1 - s], [i, s]].filter(a => a[1] > .02); }
  return [[L.length - 1, 1]];
}

/* ---------- drawing ---------- */
const FADE = .007; let W = 0, H = 0, DPR = 1;
function view(){ // mercator 0..1 → screen
  const c = map.getCenter(), w = 512 * Math.pow(2, map.getZoom()); return {w, x:W / 2 - mx(c.lng) * w, y:H / 2 - my(c.lat) * w, z:map.getZoom()};
}
const cert = y => { let c = "guess"; S.CERT.forEach(([f, k]) => { if (y >= f) c = k; }); return c; };
function draw(){
  dirty = false; if (!map || !W) return;
  const g = cv.getContext("2d"), y = yOf(u), V = view(); g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, W, H);
  P.forEach(p => { const lv = levelAt(p, y); if (lv < .02) return; const n = S.PEOPLE[p.id] ? totalAt(p.id, y) : 0, on = sel === p.id;
    let a = (n >= 3 ? .2 : .42) * Math.sqrt(lv); if (sel) a = on ? .55 : a * .2;
    snapsAt(p, y).forEach(([i, f]) => { const w = wash(p, i); if (!w) return; g.globalAlpha = a * f; g.drawImage(w.c, V.x + w.x0 * V.w, V.y + w.y0 * V.w, (w.x1 - w.x0) * V.w, (w.y1 - w.y0) * V.w); }); });
  // dots
  let N = 0; ids.forEach(id => N += totalAt(id, y)); const c = cert(y), soft = c === "guess" || c === "mix" ? .72 : .92;
  const R = clamp(1.55 * Math.pow(2, (V.z - 7.3) * .55) * clamp(Math.pow(2200 / Math.max(N, 1), .2), .82, 2.1), .8, 7), paths = ids.map(() => new Path2D()), odd = [];
  const selI = sel ? ids.indexOf(sel) : -1, tiny = ids.map(id => { const n = totalAt(id, y); return n > 0 && n < 1 ? Math.max(.55, Math.sqrt(n)) : 1; });
  for (const d of DOTS){
    const born = d.h[0][0]; if (u < born || u > d.end + (d.rm ? FADE * 1.6 : 0)) continue;
    const X = V.x + d.x * V.w, Y = V.y + d.y * V.w; if (X < -8 || Y < -8 || X > W + 8 || Y > H + 8) continue;
    let k = 0; while (k + 1 < d.h.length && d.h[k+1][0] <= u) k++;
    const i = d.h[k][1], turn = k > 0 && u - d.h[k][0] < FADE;
    if (u > d.end || turn || u - born < FADE || (d.end < 9 && !d.rm && d.end - u < FADE)){ odd.push([d, X, Y, i, k, turn]); continue; }
    const r = R * tiny[i], pa = paths[i]; pa.moveTo(X + r, Y); pa.arc(X, Y, r, 0, 6.2832);
  }
  ids.forEach((id, i) => { g.globalAlpha = selI >= 0 && selI !== i ? .1 : soft; g.fillStyle = colorOf(id); g.fill(paths[i]); });
  odd.forEach(([d, X, Y, i, k, turn]) => { const dim = selI >= 0 && selI !== i ? .12 : 1; g.beginPath();
    if (u > d.end){ const f = (u - d.end) / (FADE * 1.6); g.globalAlpha = (1 - f) * dim; g.strokeStyle = "#a11d1d"; g.lineWidth = 1.4; g.arc(X, Y, R * (1.1 + f * 1.6), 0, 6.2832); g.stroke(); return; }
    let a = soft; if (turn){ const f = (u - d.h[k][0]) / FADE; g.globalAlpha = soft * dim * (1 - f); g.fillStyle = colorOf(ids[d.h[k-1][1]]); g.arc(X, Y, R, 0, 6.2832); g.fill(); g.beginPath(); a *= f; }
    else if (u - d.h[0][0] < FADE) a *= (u - d.h[0][0]) / FADE; else a *= (d.end - u) / FADE;
    g.globalAlpha = clamp(a, 0, 1) * dim; g.fillStyle = colorOf(ids[i]); g.arc(X, Y, R, 0, 6.2832); g.fill(); });
  g.globalAlpha = 1; label(y, V);
}

/* ---------- names on the map ---------- */
const TOWNS = [["Jerusalem",35.232,31.777],["Gaza",34.462,31.508],["Jaffa",34.752,32.053],["Akko",35.069,32.921],["Hebron",35.1,31.53],["Shechem / Nablus",35.265,32.215],["Beersheba",34.79,31.244]].map(t => { const e = document.createElement("span"); e.className = "town"; e.textContent = t[0]; names.appendChild(e); return {e, x:mx(t[1]), y:my(t[2])}; });
const tags = new Map();
function centre(p, id, y){ // where the name goes: the middle of the region that holds most of them, or of their soft area
  if (id && totalAt(id, y) >= 2){ const r = regionsAt(id, y); let sx = 0, sy = 0, s = 0; for (const k in r){ const po = S.REG[k].poly, w = y > 1800 ? r[k] : r[k] * r[k]; sx += w * po.reduce((a, b) => a + b[0], 0) / po.length; sy += w * po.reduce((a, b) => a + b[1], 0) / po.length; s += w; } return s ? [mx(sx / s), my(sy / s)] : null; }
  const s = p && snapsAt(p, y).sort((a, b) => b[1] - a[1])[0], w = s && wash(p, s[0]); return w ? [w.cx, w.cy] : null;
}
function label(y, V){
  const list = [], N = ids.reduce((s, id) => s + totalAt(id, y), 0); P.forEach(p => { const lv = levelAt(p, y), id = S.PEOPLE[p.id] ? p.id : null, n = id ? totalAt(id, y) : 0; if (sel !== p.id && (y > 1850 ? n < N * .008 : n ? n < N * .012 : lv < .25)) return; if (!id && !(p.places || []).some(s => (s.areas || []).length) && sel !== p.id) return;
    const c = centre(p, id, y); if (c) list.push([p.id, c, (sel === p.id ? 1e9 : 0) + n + lv * 8]); });
  list.sort((a, b) => b[2] - a[2]); const put = [], on = new Set(); if (V.z > 6.5) TOWNS.forEach(t => put.push([V.x + t.x * V.w + 6 + t.e.textContent.length * 2.8, V.y + t.y * V.w, t.e.textContent.length * 5.6]));
  TOWNS.forEach(t => { t.e.style.left = V.x + t.x * V.w + "px"; t.e.style.top = V.y + t.y * V.w + "px"; });
  list.forEach(([id, c]) => { const X = V.x + c[0] * V.w, nm = nameAt(id, y), w = nm.length * 7.4 + 6; let Y = V.y + c[1] * V.w, ok = false;
    if (X < w / 2 || X > W - w / 2 || Y < 14 || Y > H - 14) return;
    for (const dy of [0, 19, -19, 38, -38]){ if (!put.some(o => Math.abs(o[0] - X) < (o[2] + w) / 2 && Math.abs(o[1] - Y - dy) < 18)){ Y += dy; ok = true; break; } } if (!ok) return;
    put.push([X, Y, w]); on.add(id); let e = tags.get(id); if (!e){ e = document.createElement("span"); e.textContent = nm; e.style.color = `color-mix(in srgb, ${colorOf(id)} 62%, #14110c)`; e.style.opacity = 0; names.appendChild(e); tags.set(id, e); e.getBoundingClientRect(); }
    if (e.textContent !== nm) e.textContent = nm; e.style.left = X + "px"; e.style.top = Y + "px"; e.style.opacity = sel && sel !== id ? .35 : 1; });
  tags.forEach((e, id) => { if (!on.has(id)) e.style.opacity = 0; });
}

/* ---------- the panel and the line under the map ---------- */
const CERTS = {guess:"Our working guess", est:"Published estimates", mix:"Partly published, partly our guess", count:"Census and official figures"};
const big = t => t >= 1000 ? `${(t / 1000).toFixed(1)} million` : t >= 10 ? `${Math.round(t)},000` : t >= 1 ? `${(Math.round(t * 2) / 2 * 1000).toLocaleString("en")}` : "under 1,000";
const rows = new Map(), list = q(".sp-list"); let lastKey = "", lastAlso = "", lastNote = "", lastGo = null;
const pick = id => { sel = sel === id ? null : id; drawStrip(); setU(u); };
function panel(){
  const y = yOf(u), v = ids.map(id => [id, totalAt(id, y)]).filter(a => a[1] > 0), t = v.reduce((s, a) => s + a[1], 0), c = cert(y), txt = yr(y);
  q(".sp-year").textContent = txt; q(".sp-over").textContent = txt; slider.setAttribute("aria-valuetext", txt);
  q(".sp-tot").textContent = `About ${big(t)} people west of the Jordan`; const ce = q(".sp-cert"); ce.className = "sp-cert " + c; ce.textContent = CERTS[c];
  v.sort((a, b) => (a[0] === "others") - (b[0] === "others") || b[1] - a[1]); const max = Math.max(...v.map(a => a[1]));
  v.forEach(([id, n]) => { let r = rows.get(id); if (!r){ r = document.createElement("button"); r.type = "button"; r.innerHTML = `<i style="background:${colorOf(id)}"></i><span></span><b></b><div class="bar" style="background:${colorOf(id)}"></div>`; r.onclick = () => pick(id); rows.set(id, r); }
    r.children[1].textContent = nameAt(id, y); r.children[2].textContent = big(n); r.children[3].style.width = n / max * 100 + "%"; r.setAttribute("aria-pressed", sel === id); });
  const key = v.map(a => a[0]).join(); if (key !== lastKey){ lastKey = key; const f = document.activeElement; list.replaceChildren(...v.map(a => rows.get(a[0]))); if (f && list.contains(f)) f.focus(); }
  const also = P.filter(p => (!S.PEOPLE[p.id] || totalAt(p.id, y) <= 0) && levelAt(p, y) > .04), ak = also.map(p => p.id).join() + "|" + sel;
  if (ak !== lastAlso){ lastAlso = ak; const el = q(".sp-also"); el.style.display = also.length ? "" : "none"; el.innerHTML = `Also here, shown only as soft colour (some are counted inside the larger groups):<div>${also.map(p => `<button type="button" data-id="${esc(p.id)}" aria-pressed="${sel === p.id}"><i style="background:${esc(p.color)}"></i>${esc(p.short || p.name)}</button>`).join("")}</div>`; }
  if (sel !== lastGo){ lastGo = sel; q(".sp-go").innerHTML = sel && page[sel] ? `Showing <b>${esc(nameAt(sel, y))}</b> only. <a href="#${esc(sel)}">Read about them</a> · <a href="#" data-clear="1">Show everyone</a>` : sel ? `<a href="#" data-clear="1">Show everyone</a>` : ""; }
  const n = S.NOTES.find(a => y >= a[0] && y < a[1] + 1), s = S.SOURCES.find(a => y >= a[0] && y < a[1] + 1), ev = STOPS.filter(e => { const d = u - uOf(e.y); return e.y <= y + 1 && d < .011; }).sort((a, b) => Math.abs(a.y - y) - Math.abs(b.y - y)).slice(0, 2);
  const nk = (n || [""])[0] + "|" + (s || [""])[0] + "|" + ev.map(e => e.y + e.label).join(); if (nk === lastNote) return; lastNote = nk;
  q(".sp-note").innerHTML = (n ? `<p>${esc(n[2])}</p>` : "") + ev.map(e => `<p class="rem">◆ ${esc(yr(e.y))}: ${esc(e.label)}${e.map ? ` · <a href="../merged/#${esc(e.map)}">see it on the main map</a>` : ""}</p>`).join("") + (s ? `<p class="src"><b>Where the numbers come from:</b> ${esc(s[2])}${s[3] ? ` <a href="${esc(s[3])}">Source</a>` : ""}</p>` : "");
}
q(".sp-also").addEventListener("click", e => { const b = e.target.closest("button"); if (b) pick(b.dataset.id); });
q(".sp-go").addEventListener("click", e => { if (e.target.dataset.clear){ e.preventDefault(); pick(sel); } });

/* ---------- moving through time ---------- */
let queued = false; const ask = () => { dirty = true; if (!queued){ queued = true; requestAnimationFrame(() => { queued = false; if (dirty) draw(); }); } };
function setU(v){ u = clamp(v, 0, 1); slider.value = u; panel(); ask(); }
const icon = q(".sp-play path"); let last = 0;
function stop(){ playing = false; icon.setAttribute("d", "M6 3l11 7-11 7z"); q(".sp-play").setAttribute("aria-label", "Play"); }
function step(t){ if (!playing) return; const dt = Math.min(80, t - (last || t)); last = t; setU(u + dt / (slow ? 170000 : 75000)); if (u >= 1) stop(); else requestAnimationFrame(step); }
q(".sp-play").onclick = () => { if (playing) return stop(); if (u >= .999) setU(0); playing = true; last = 0; icon.setAttribute("d", "M5 3h4v14H5zM11 3h4v14h-4z"); q(".sp-play").setAttribute("aria-label", "Pause"); requestAnimationFrame(step); };
slider.addEventListener("input", () => { stop(); setU(+slider.value); });
slider.addEventListener("keydown", e => { const d = {ArrowRight:1, ArrowUp:1, ArrowLeft:-1, ArrowDown:-1, PageUp:10, PageDown:-10}[e.key]; if (!d) return; e.preventDefault(); stop(); const y = yOf(u); setU(uOf(y + d * (y >= 1850 ? 1 : y >= 1500 ? 5 : 10))); });
q(".slow").onclick = e => { slow = !slow; e.target.setAttribute("aria-pressed", slow); };
const full = q(".full"); if (!host.requestFullscreen) full.style.display = "none"; full.onclick = () => document.fullscreenElement ? document.exitFullscreen() : host.requestFullscreen();
document.addEventListener("fullscreenchange", () => full.textContent = document.fullscreenElement ? "Leave full screen" : "Full screen");

/* ---------- start ---------- */
const size = () => { DPR = Math.min(2, devicePixelRatio || 1); W = box.clientWidth; H = box.clientHeight; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); drawStrip(); ask(); };
const MODERN = /transport|road|rail|street|highway|aeroway|airport|building|boundary|admin|poi|place|housenumber|bridge|tunnel|aerialway|ferry|path|pier|landuse|residential|urban|industrial|commercial|label|shield/i;
const START = [[34.0, 30.75], [36.3, 33.35]];
function begin(){
  if (map) return; if (typeof maplibregl === "undefined"){ box.querySelector(".m").textContent = "The map library did not load."; return; }
  map = new maplibregl.Map({container:box.querySelector(".m"), style:"https://tiles.stadiamaps.com/styles/stamen_terrain.json", bounds:W < 560 ? [[34.15, 30.9], [35.9, 33.35]] : START, fitBoundsOptions:{padding:8}, minZoom:5.5, maxZoom:12, attributionControl:false, cooperativeGestures:true, dragRotate:false, pitchWithRotate:false, touchPitch:false});
  map.touchZoomRotate.disableRotation(); map.keyboard.disableRotation();
  map.addControl(new maplibregl.AttributionControl({compact:true}), "bottom-right"); map.addControl(new maplibregl.NavigationControl({showCompass:false}), "top-right");
  map.on("move", () => { dirty = false; draw(); }); map.on("resize", ask);
  map.on("load", () => { map.getStyle().layers.forEach(l => { const sl = l["source-layer"] || ""; if (l.type === "symbol" || MODERN.test(sl) || (l.type !== "raster" && l.type !== "hillshade" && l.type !== "background" && MODERN.test(l.id))) map.setLayoutProperty(l.id, "visibility", "none"); }); mapReady = true; });
  map.once("idle", () => { const a = box.querySelector(".maplibregl-ctrl-attrib"); if (a && W < 760){ a.classList.remove("maplibregl-compact-show"); a.removeAttribute("open"); } });
  ask();
}
size(); new ResizeObserver(size).observe(box); begin();
const asked = (location.hash.match(/^#spread=(-?\d+)/) || [])[1]; setU(uOf(asked != null ? +asked : -750));
if (asked != null) host.scrollIntoView();
window.SPREADMAP = {set:y => { stop(); setU(uOf(y)); }, pick, dots:DOTS};
})();
