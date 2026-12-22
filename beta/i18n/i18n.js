// Hebrew and Arabic (started 22 Dec 2026). topbar.js loads this when the language is not English.
// The site is written in English; he.js and ar.js map each English text to its translation (sources and rules: src/build.js).
//   T("English")  the translation, or the English if there is none
//   I18N.auto(el) keeps translating the texts that appear inside el (used on the map, whose code stays English)
(function(){
  const D = window.I18N_DATA || {t: {}, p: []}, lang = window.ATLAS_LANG, he = lang === "he";
  const pats = D.p.map(([re, to]) => [new RegExp(re), to]);
  const has = s => Object.prototype.hasOwnProperty.call(D.t, s);
  // Years: "c. 1200–1000 BCE", "1517–1918 CE", "701 BCE", "1967 to today"
  const W = he ? {c: "בערך ", b: " לפנה״ס", e: " לספירה", t: " עד היום"} : {c: "نحو ", b: " ق.م", e: " م", t: " حتى اليوم"};
  function years(s){
    if (!/^(c\. )?\d+( BCE| CE)?(( ?– ?)(c\. )?\d+( BCE| CE)?| to today)?$/.test(s) || !/[a-z]|CE/.test(s)) return null;
    return s.replace(/c\. /g, W.c).replace(/ BCE/g, W.b).replace(/ CE/g, W.e).replace(/ to today/, W.t);
  }
  function find(s){
    if (has(s)) return D.t[s].replace(/^=/, "");
    const y = years(s); if (y) return y;
    for (const [re, to] of pats){
      const m = re.exec(s);
      if (m) return to.replace(/\$(\d)/g, (_, i) => { const v = find(m[i]); return v == null ? "\u2068" + m[i] + "\u2069" : v; });
    }
    return null;
  }
  window.T = s => { if (!s) return s; const v = find(String(s).trim()); return v == null ? s : v; };
  // A quote whose original is in English: its translation, and whether that is an original text itself.
  const quote = s => has(s) ? {text: D.t[s].replace(/^=/, ""), original: D.t[s][0] === "="} : null;

  const ATTR = ["title", "aria-label"], SKIP = {SCRIPT: 1, STYLE: 1, TEXTAREA: 1};
  function node(n){
    const p = n.parentElement; if (!p || SKIP[p.tagName] || p.closest(".topbar,.i18n-strip")) return;
    const raw = n.data, s = raw.trim(); if (!/[A-Za-z]|\d/.test(s)) return;
    const v = find(s); if (v == null || v === s) return;
    n.data = raw.match(/^\s*/)[0] + (v === "-" ? "" : v) + raw.match(/\s*$/)[0];
    if (p.classList.contains("tag")) return;   // a few words at the end of an English line keep its direction
    if (p.matches("#bgera, #bgera *, figcaption, .see")){   // a translated text among English ones: turn only itself
      const s = document.createElement("span"); s.lang = lang; s.dir = "rtl"; n.replaceWith(s); s.append(n);
    } else { p.lang = lang; p.dir = "rtl"; }
  }
  function attrs(e){ if (e.closest(".topbar")) return; for (const a of ATTR){ const s = e.getAttribute(a); if (!s) continue; const v = find(s.trim()); if (v != null && v !== s) e.setAttribute(a, v); } }
  function walk(r){
    if (r.nodeType === 3) return node(r);
    if (r.nodeType !== 1 || SKIP[r.tagName]) return;
    attrs(r); r.querySelectorAll("[title],[aria-label]").forEach(attrs);
    const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), all = []; while (w.nextNode()) all.push(w.currentNode);
    all.forEach(node);
  }
  function auto(el){
    walk(el);
    new MutationObserver(ms => ms.forEach(m => {
      if (m.type === "childList") m.addedNodes.forEach(walk);
      else if (m.type === "characterData") node(m.target);
      else attrs(m.target);
    })).observe(el, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR});
  }
  window.I18N = {lang, quote, walk, auto};
})();
