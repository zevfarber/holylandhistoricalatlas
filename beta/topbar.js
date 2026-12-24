// The one top bar of every beta page (21 Dec 2026): site name, page links, and the "Beta" button with the note
// about the beta and the invitation to write. Put this first in <body>, naming the page:
//   <script src="../topbar.js?v=1" data-page="cities"></script>
// Languages (22 Dec 2026): English, Hebrew, Arabic. ?lang=he or ?lang=ar in the address chooses one and the browser
// remembers it. For Hebrew and Arabic this file loads i18n/ before the rest of the page, so T() is ready for it.
// TRANSLATED says how much of a page exists in them; bump I18N_V whenever i18n/*.js changes.
// To add a page (e.g. nations), add a line to PAGES. Pages sit one folder below beta/, so links start with "../".
(function(){
  const PAGES = [
    ["map", "Map", "../merged/"],
    ["cities", "Cities", "../cities/"],
    ["geography", "Geography", "../geography/"],
    ["names", "Names", "../names/"],
    ["peoples", "Peoples", "../peoples/"],
    ["terms", "Terms", "../terms/"]
  ];
  // "all" = the page calls T() itself; "auto" = i18n.js translates whatever text appears on it; "labels" = the map.
  // Translated, waiting for the Gemini check; add each when its texts leave HOLD in i18n/src/build.js:
  //   cities: "auto", geography: "auto", names: "auto", peoples: "auto"  (and the front page: the language switch in index.html)
  const TRANSLATED = {terms: "all", map: "labels"}, I18N_V = 2;
  const LANGS = [["en", "EN", "English"], ["he", "עב", "עברית"], ["ar", "عر", "العربية"]];
  const me = document.currentScript, page = me.dataset.page;
  const url = new URL(location.href), asked = url.searchParams.get("lang"), known = l => LANGS.some(x => x[0] === l);
  let lang = "en";
  try { lang = known(asked) ? asked : localStorage.getItem("atlas-lang"); if (known(asked)) localStorage.setItem("atlas-lang", asked); } catch(err){ lang = asked; }
  if (!known(lang)) lang = "en";
  window.ATLAS_LANG = lang; window.T = s => s;
  const other = lang !== "en";
  if (other && asked !== lang){ url.searchParams.set("lang", lang); try { history.replaceState(history.state, "", url); } catch(err){} }
  const inLang = (href, l) => { const u = new URL(href, location.href); u.searchParams.set("lang", l); return u.pathname + u.search + u.hash; };
  const MAIL = "connect@holylandhistoricalatlas.org";
  const css = `
.topbar{position:relative;z-index:20;flex:0 0 auto;display:flex;align-items:center;gap:26px;min-height:54px;padding:0 18px;background:#2c2924;color:#f2e9d6;font-family:"Figtree",var(--alt-body,"Segoe UI"),system-ui,sans-serif;font-size:15px;line-height:1.3}
.topbar *{box-sizing:border-box}
.topbar .tb-brand{font-family:"Spectral",var(--alt-display,Georgia),"Times New Roman",serif;font-size:19px;font-weight:600;color:#f2e9d6;text-decoration:none;white-space:nowrap}
.topbar .tb-brand:hover{color:#fff;text-decoration:underline;text-underline-offset:4px}
.topbar nav{display:flex;align-self:stretch;gap:4px}
.topbar nav a{display:flex;align-items:center;padding:0 13px;font-weight:500;color:#e9dfc9;text-decoration:none;white-space:nowrap;border:solid transparent;border-width:3px 0}
.topbar nav a:hover{color:#fff;background:rgba(255,255,255,.08)}
.topbar nav a[aria-current]{color:#fff;font-weight:600;border-bottom-color:#e8c98a}
.topbar .tb-beta{all:unset;box-sizing:border-box;cursor:pointer;background:#e8c98a;color:#2c2924;font-weight:600;font-size:14px;padding:6px 14px;border-radius:999px;white-space:nowrap}
.topbar .tb-beta:hover{background:#f2d9a4}
.topbar .tb-beta::after{content:" ▾"}
.topbar .tb-beta[aria-expanded=true]::after{content:" ▴"}
.topbar a:focus-visible,.topbar .tb-beta:focus-visible{outline:2px solid #fff;outline-offset:2px;border-radius:4px}
.topbar .tb-beta:focus-visible{border-radius:999px}
.topbar .tb-note{position:absolute;top:calc(100% + 8px);inset-inline-end:18px;width:380px;max-height:calc(100vh - 80px);overflow:auto;padding:18px 20px;background:#fbf7ee;color:#2c2924;border:1px solid rgba(44,41,36,.2);border-radius:8px;box-shadow:0 12px 36px rgba(44,41,36,.3);line-height:1.5}
.topbar .tb-note[hidden]{display:none}
.topbar .tb-note h2{font-family:"Spectral",var(--alt-display,Georgia),"Times New Roman",serif;font-size:20px;font-weight:600;line-height:1.2;margin:0 0 6px}
.topbar .tb-note p{margin:0 0 8px}
.topbar .tb-note ul{margin:0 0 16px;padding-inline-start:18px}
.topbar .tb-note li{margin:3px 0}
.topbar .tb-note .tb-write{display:inline-block;margin-top:4px;padding:8px 18px;border-radius:999px;background:#2e4a7a;color:#fff;font-weight:600;text-decoration:none}
.topbar .tb-note .tb-write:hover{filter:brightness(1.15)}
.topbar .tb-note a:focus-visible{outline-color:#2e4a7a}
.topbar .tb-note .tb-mail{margin:8px 0 0;font-size:13px;color:#6b6253;user-select:all}
.topbar .tb-lang{display:flex;gap:2px;margin-inline-start:auto}
.topbar .tb-lang a{min-width:30px;padding:5px 6px;text-align:center;border-radius:6px;font-size:14px;font-weight:500;color:#e9dfc9;text-decoration:none}
.topbar .tb-lang a:hover{color:#fff;background:rgba(255,255,255,.08)}
.topbar .tb-lang a[aria-current]{color:#fff;font-weight:600;background:rgba(255,255,255,.16)}
.i18n-strip{flex:0 0 auto;padding:7px 18px;background:#f3ead7;color:#5c4a1e;border-bottom:1px solid #e0cfa6;font-family:"Figtree",var(--alt-body,"Segoe UI"),system-ui,sans-serif;font-size:13.5px;line-height:1.45}
.i18n-strip a{color:#2e4a7a}
@media (max-width:1100px){ .topbar .tb-more{display:none} }
@media (max-width:930px){ .topbar{gap:14px} .topbar nav a{padding:0 9px} }
@media (max-width:760px){
  .topbar{flex-wrap:wrap;gap:0;padding:10px 12px 0}
  .topbar .tb-brand{font-size:17px}
  .topbar nav{order:3;width:100%;height:44px;margin-top:4px;gap:0;justify-content:space-between}
  .topbar nav a{padding:0 clamp(3px,1.8vw,12px);font-size:clamp(13.5px,3.9vw,15px)}
  .topbar .tb-lang a{min-width:26px;padding:5px 3px}
  .topbar .tb-beta{font-size:13px;margin-inline-start:8px;padding:6px 11px}
  .topbar .tb-note{left:12px;right:12px;width:auto;max-height:none}
}
@media print{ .topbar{display:none} }`
    + (lang === "he" ? `:root{--alt-display:"Frank Ruhl Libre";--alt-body:"Heebo"}` : lang === "ar" ? `:root{--alt-display:"Noto Naskh Arabic";--alt-body:"Noto Sans Arabic"}` : "");
  const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);

  function build(){
  const bar = document.createElement("div"); bar.className = "topbar";
  if (other){ bar.lang = lang; bar.dir = "rtl"; }
  bar.innerHTML = `<a class="tb-brand" href="/" title="${T("Home page")}">${T("HolyLand Historical Atlas")}</a>
<nav aria-label="${T("Pages of the atlas")}">${PAGES.map(([id, label, href]) => `<a href="${other ? inLang(href, lang) : href}"${id === page ? ' aria-current="page"' : ""}>${T(label)}</a>`).join("")}</nav>
<div class="tb-lang" role="group" aria-label="${T("Language")}">${LANGS.map(([l, short, full]) => `<a href="#" data-lang="${l}" lang="${l}" hreflang="${l}" title="${full}" aria-label="${full}"${l === lang ? ' aria-current="true"' : ""}>${short}</a>`).join("")}</div>
<button class="tb-beta" type="button" aria-expanded="false" aria-controls="tb-note">${T("Beta")}<span class="tb-more"> ${T("· help us improve it")}</span></button>
<div class="tb-note" id="tb-note" role="region" aria-label="${T("About this beta")}" hidden>
<h2>${T("This atlas is a beta")}</h2>
<p>${T("It is being built in the open, one place and one period at a time.")}</p>
<ul><li>${T("Borders are approximate, drawn from the sources. For most periods no exact line is known.")}</li>
<li>${T("Many quotes and translations, some made by AI and marked so, are still to be checked against the printed page.")}</li>
<li>${T("Scholars have not yet reviewed it.")}</li></ul>
<h2>${T("Help us improve it")}</h2>
<p>${T("See a mistake, know a better source, or want to take part? The goal is to partner with experts. Beside scholars, we are looking for language partners, Arabic first, for the English, Hebrew and Arabic atlas to come, and for other kinds of help.")}</p>
<a class="tb-write" href="mailto:${MAIL}?subject=${encodeURIComponent("Atlas beta: " + (PAGES.find(p => p[0] === page) || ["", "general"])[1])}">${T("Write to us")}</a>
<p class="tb-mail">${MAIL}</p>
</div>`;
  me.after(bar);
  // The links are made on click, so that they keep the place on the map (the part after #) as it is now.
  bar.querySelectorAll(".tb-lang a").forEach(a => {
    const to = () => { a.href = inLang(location.href, a.dataset.lang); };
    to(); ["pointerdown", "focus", "click"].forEach(ev => a.addEventListener(ev, to));
  });
  if (other){
    const strip = document.createElement("div"), how = TRANSLATED[page]; strip.className = "i18n-strip"; strip.lang = lang; strip.dir = "rtl";
    strip.textContent = (how === "labels" ? T("On the map, the buttons, the names and the text of each period are translated so far. The cards are still in English.") + " " : "") +
      T(how ? "Translated and cross-checked by AI; not yet reviewed by a native reader." : "This page is not translated yet. Only the top bar is in Hebrew.") + " ";
    const a = document.createElement("a"); a.href = `mailto:${MAIL}?subject=${encodeURIComponent("Atlas translation (" + lang + "): " + page)}`; a.textContent = T("Report a translation problem");
    strip.append(a); bar.after(strip);
  }

  const btn = bar.querySelector(".tb-beta"), note = bar.querySelector(".tb-note");
  const show = on => { note.hidden = !on; btn.setAttribute("aria-expanded", on); };
  btn.addEventListener("click", () => show(note.hidden));
  document.addEventListener("pointerdown", e => { if (!note.hidden && !note.contains(e.target) && !btn.contains(e.target)) show(false); }, true);
  // Capture, so that Esc closes the note first and does not also leave a city on the map.
  window.addEventListener("keydown", e => { if (e.key === "Escape" && !note.hidden){ e.stopImmediatePropagation(); show(false); btn.focus(); } }, true);
  }
  if (!other){ build(); return; }
  const font = document.createElement("link"); font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=" + (lang === "he" ? "Frank+Ruhl+Libre:wght@400;600&family=Heebo:wght@400;500;600" : "Noto+Naskh+Arabic:wght@400;600&family=Noto+Sans+Arabic:wght@400;500;600") + "&display=swap";
  document.head.appendChild(font);
  // A page that is translated in full turns right-to-left. The map keeps its layout; its translated texts turn one by one.
  if (TRANSLATED[page] === "all" || TRANSLATED[page] === "auto"){ document.documentElement.lang = lang; document.documentElement.dir = "rtl"; }
  window.ATLAS_BAR = () => {
    build();
    if (TRANSLATED[page] && TRANSLATED[page] !== "all" && window.I18N) I18N.auto(document.body);
  };
  // document.write keeps the order: the dictionary, then T(), then the bar, and only then the rest of the page.
  document.write(`<script src="../i18n/${lang}.js?v=${I18N_V}"><\/script><script src="../i18n/i18n.js?v=${I18N_V}"><\/script><script>ATLAS_BAR()<\/script>`);
})();
