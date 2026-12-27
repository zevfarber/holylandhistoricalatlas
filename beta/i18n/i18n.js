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
    if (s.includes("; ")){ const v = s.split("; ").map(years); return v.every(Boolean) ? v.join(he ? "; " : "؛ ") : null; }
    if (!/^(c\. )?\d+( BCE| CE)?(( ?– ?)(c\. )?\d+( BCE| CE)?| to today)?$/.test(s) || !/[a-z]|CE/.test(s)) return null;
    return s.replace(/c\. /g, W.c).replace(/ BCE/g, W.b).replace(/ CE/g, W.e).replace(/ to today/, W.t);
  }
  // Decades: "1920s", "c. 1830s"
  const DEC = he ? ["ה־10", "ה־20", "ה־30", "ה־40", "ה־50", "ה־60", "ה־70", "ה־80", "ה־90"] : ["عشر", "عشرينيات", "ثلاثينيات", "أربعينيات", "خمسينيات", "ستينيات", "سبعينيات", "ثمانينيات", "تسعينيات"];
  const CENT = {15: "السادس عشر", 16: "السابع عشر", 17: "الثامن عشر", 18: "التاسع عشر", 19: "العشرين"};
  function decade(s){
    const m = /^(c\. )?(1[5-9])([2-9])0s$/.exec(s); if (!m) return null;
    return (m[1] ? W.c : "") + (he ? "שנות " + DEC[m[3] - 1] + " של המאה ה־" + (+m[2] + 1) : DEC[m[3] - 1] + " القرن " + CENT[m[2]]);
  }
  // Dates with a month: "December 1110", "29 Nov 1947", "Aug–Sept 1950"
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MN = he ? ["ינואר", "פברואר", "מרס", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"]
    : ["كانون الثاني/يناير", "شباط/فبراير", "آذار/مارس", "نيسان/أبريل", "أيار/مايو", "حزيران/يونيو", "تموز/يوليو", "آب/أغسطس", "أيلول/سبتمبر", "تشرين الأول/أكتوبر", "تشرين الثاني/نوفمبر", "كانون الأول/ديسمبر"];
  const M = "((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*)";
  const mon = x => MN[MON.indexOf(x.slice(0, 3))];
  function dates(s){
    const m = new RegExp("^(\\d+ )?" + M + "(?:–" + M + ")? (\\d{3,4})$").exec(s);
    return m && (m[1] || "") + (m[1] && he ? "ב" : "") + mon(m[2]) + (m[3] ? "–" + mon(m[3]) : "") + " " + m[4];
  }
  function find(s){
    if (has(s)) return D.t[s].replace(/^=/, "");
    const y = years(s) || dates(s) || decade(s); if (y) return y;
    // "Akko · Acre": each name on its own; two that come out the same are shown once. All must be known.
    if (s.includes(" · ")){
      const v = s.split(" · ").map(x => /[A-Za-z]/.test(x) ? find(x.trim()) : x);
      if (v.every(x => x != null)) { const bare = x => x.replace(/[\u064b-\u0652\u05b0-\u05c7]/g, ""), b = v.map(bare); return v.filter((x, i) => b.indexOf(b[i]) === i).join(" · "); }
    }
    for (const [re, to] of pats){
      const m = re.exec(s); if (!m) continue;
      const part = m.map((x, i) => i && x != null ? (/[A-Za-z]/.test(x) ? find(x) : x) : "");
      if (to[0] === "!" && part.includes(null)) continue;
      return to.replace(/^!/, "").replace(/\$(\d)/g, (_, i) => part[i] == null ? "\u2068" + m[i] + "\u2069" : part[i]);
    }
    return null;
  }
  window.T = s => { if (!s) return s; const v = find(String(s).trim()); return v == null ? s : v; };
  // A quote whose original is in English: its translation, and whether that is an original text itself.
  const quote = s => has(s) ? {text: D.t[s].replace(/^=/, ""), original: D.t[s][0] === "="} : null;

  // Spaced-out letters are a Latin habit: they tear Arabic words apart and look odd in Hebrew.
  const css = document.createElement("style"); css.textContent = `[lang="${lang}"],[lang="${lang}"] *{letter-spacing:0 !important} #cm ol.names{direction:rtl;text-align:right;padding:0 18px 0 0}`; document.head.append(css);

  const ATTR = ["title", "aria-label", "placeholder", "alt"], SKIP = {SCRIPT: 1, STYLE: 1, TEXTAREA: 1};
  const done = new WeakMap();   // what was written here, so that the observer does not translate a translation again
  function node(n){
    const p = n.parentElement; if (!p || SKIP[p.tagName] || p.closest(".topbar,.i18n-strip,.keep")) return;
    const raw = n.data, s = raw.trim(); if (done.get(n) === raw || !/[A-Za-z]|\d/.test(s)) return;
    const v = find(s); if (v == null || v === s) return;
    done.set(n, n.data = raw.match(/^\s*/)[0] + (v === "-" ? "" : v) + raw.match(/\s*$/)[0]);
    if (p.classList.contains("tag")) return;   // a few words at the end of an English line keep its direction
    if (p.matches("#bgera, #bgera *, figcaption, .see")){   // a translated text among English ones: turn only itself
      const s = document.createElement("span"); s.lang = lang; s.dir = "rtl"; n.replaceWith(s); s.append(n);
    } else { p.lang = lang; p.dir = "rtl"; }
    // A source whose words the atlas gives in English: say that this is a translation of them, not the source itself.
    if (p.matches(".quote .orig, .anchor p.quote") && v !== "-" && D.t[s] && D.t[s][0] !== "="){
      const note = document.createElement("small"); note.textContent = lang === "he" ? " [תורגם כאן מאנגלית]" : " [تُرجم هنا عن الإنجليزية]"; p.append(note);
    }
  }
  function attrs(e){ if (e.closest(".topbar")) return; for (const a of ATTR){ const s = e.getAttribute(a); if (!s || s === (done.get(e) || {})[a]) continue; const v = find(s.trim()); if (v != null && v !== s){ done.set(e, Object.assign(done.get(e) || {}, {[a]: v})); e.setAttribute(a, v); } } }
  function walk(r){
    if (r.nodeType === 3) return node(r);
    if (r.nodeType !== 1 || SKIP[r.tagName]) return;
    attrs(r); r.querySelectorAll("[title],[aria-label],[placeholder],[alt]").forEach(attrs);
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
