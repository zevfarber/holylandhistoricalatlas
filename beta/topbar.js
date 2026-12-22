// The one top bar of every beta page (21 Dec 2026): site name, page links, and the "Beta" button with the note
// about the beta and the invitation to write. Put this first in <body>, naming the page:
//   <script src="../topbar.js?v=1" data-page="cities"></script>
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
  const me = document.currentScript, page = me.dataset.page;
  const MAIL = "connect@holylandhistoricalatlas.org";
  const css = `
.topbar{position:relative;z-index:20;flex:0 0 auto;display:flex;align-items:center;gap:26px;min-height:54px;padding:0 18px;background:#2c2924;color:#f2e9d6;font-family:"Figtree","Segoe UI",system-ui,sans-serif;font-size:15px;line-height:1.3}
.topbar *{box-sizing:border-box}
.topbar .tb-brand{font-family:"Spectral",Georgia,"Times New Roman",serif;font-size:19px;font-weight:600;color:#f2e9d6;text-decoration:none;white-space:nowrap}
.topbar .tb-brand:hover{color:#fff;text-decoration:underline;text-underline-offset:4px}
.topbar nav{display:flex;align-self:stretch;gap:4px}
.topbar nav a{display:flex;align-items:center;padding:0 13px;font-weight:500;color:#e9dfc9;text-decoration:none;white-space:nowrap;border:solid transparent;border-width:3px 0}
.topbar nav a:hover{color:#fff;background:rgba(255,255,255,.08)}
.topbar nav a[aria-current]{color:#fff;font-weight:600;border-bottom-color:#e8c98a}
.topbar .tb-beta{all:unset;box-sizing:border-box;cursor:pointer;margin-left:auto;background:#e8c98a;color:#2c2924;font-weight:600;font-size:14px;padding:6px 14px;border-radius:999px;white-space:nowrap}
.topbar .tb-beta:hover{background:#f2d9a4}
.topbar .tb-beta::after{content:" ▾"}
.topbar .tb-beta[aria-expanded=true]::after{content:" ▴"}
.topbar a:focus-visible,.topbar .tb-beta:focus-visible{outline:2px solid #fff;outline-offset:2px;border-radius:4px}
.topbar .tb-beta:focus-visible{border-radius:999px}
.topbar .tb-note{position:absolute;top:calc(100% + 8px);right:18px;width:380px;max-height:calc(100vh - 80px);overflow:auto;padding:18px 20px;background:#fbf7ee;color:#2c2924;border:1px solid rgba(44,41,36,.2);border-radius:8px;box-shadow:0 12px 36px rgba(44,41,36,.3);line-height:1.5}
.topbar .tb-note[hidden]{display:none}
.topbar .tb-note h2{font-family:"Spectral",Georgia,"Times New Roman",serif;font-size:20px;font-weight:600;line-height:1.2;margin:0 0 6px}
.topbar .tb-note p{margin:0 0 8px}
.topbar .tb-note ul{margin:0 0 16px;padding-left:18px}
.topbar .tb-note li{margin:3px 0}
.topbar .tb-note .tb-write{display:inline-block;margin-top:4px;padding:8px 18px;border-radius:999px;background:#2e4a7a;color:#fff;font-weight:600;text-decoration:none}
.topbar .tb-note .tb-write:hover{filter:brightness(1.15)}
.topbar .tb-note a:focus-visible{outline-color:#2e4a7a}
.topbar .tb-note .tb-mail{margin:8px 0 0;font-size:13px;color:#6b6253;user-select:all}
@media (max-width:860px){ .topbar{gap:14px} .topbar nav a{padding:0 9px} .topbar .tb-more{display:none} }
@media (max-width:760px){
  .topbar{flex-wrap:wrap;gap:0;padding:10px 12px 0}
  .topbar .tb-brand{font-size:17px}
  .topbar nav{order:3;width:100%;height:44px;margin-top:4px;gap:0;justify-content:space-between}
  .topbar nav a{padding:0 clamp(3px,1.8vw,12px);font-size:clamp(13.5px,3.9vw,15px)}
  .topbar .tb-beta{font-size:13px}
  .topbar .tb-note{left:12px;right:12px;width:auto;max-height:none}
}
@media print{ .topbar{display:none} }`;
  const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);

  const bar = document.createElement("div"); bar.className = "topbar";
  bar.innerHTML = `<a class="tb-brand" href="/" title="Home page">HolyLand Historical Atlas</a>
<nav aria-label="Pages of the atlas">${PAGES.map(([id, label, href]) => `<a href="${href}"${id === page ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
<button class="tb-beta" type="button" aria-expanded="false" aria-controls="tb-note">Beta<span class="tb-more"> · help us improve it</span></button>
<div class="tb-note" id="tb-note" role="region" aria-label="About this beta" hidden>
<h2>This atlas is a beta</h2>
<p>It is being built in the open, one place and one period at a time.</p>
<ul><li>Borders are approximate, drawn from the sources. For most periods no exact line is known.</li>
<li>Many quotes and translations, some made by AI and marked so, are still to be checked against the printed page.</li>
<li>Scholars have not yet reviewed it.</li></ul>
<h2>Help us improve it</h2>
<p>See a mistake, know a better source, or want to take part? The goal is to partner with experts. Beside scholars, we are looking for language partners, Arabic first, for the English, Hebrew and Arabic atlas to come, and for other kinds of help.</p>
<a class="tb-write" href="mailto:${MAIL}?subject=${encodeURIComponent("Atlas beta: " + (PAGES.find(p => p[0] === page) || ["", "general"])[1])}">Write to us</a>
<p class="tb-mail">${MAIL}</p>
</div>`;
  me.after(bar);

  const btn = bar.querySelector(".tb-beta"), note = bar.querySelector(".tb-note");
  const show = on => { note.hidden = !on; btn.setAttribute("aria-expanded", on); };
  btn.addEventListener("click", () => show(note.hidden));
  document.addEventListener("pointerdown", e => { if (!note.hidden && !note.contains(e.target) && !btn.contains(e.target)) show(false); }, true);
  // Capture, so that Esc closes the note first and does not also leave a city on the map.
  window.addEventListener("keydown", e => { if (e.key === "Escape" && !note.hidden){ e.stopImmediatePropagation(); show(false); btn.focus(); } }, true);
})();
