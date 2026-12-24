// Builds ../he.js and ../ar.js from ui.txt, patterns.txt and the content files (terms.txt, …).
//   node beta/i18n/src/build.js        build, then list what is missing or out of date
// One line per text: English|Hebrew|Arabic. The key is the English text exactly as the site shows it. If the
// English changes, its old translation no longer matches and the page falls back to English until it is redone.
// A value of "-" means: show nothing (e.g. a translation of an Arabic quote, on the Arabic page).
// A value starting with "=" is an original text in that language, not a translation.
// A "|" inside a text is written "¦" here.
// Gate (Zev, 14 Dec 2026): nothing goes in here before it has passed the Gemini cross-check
// (project files, translation-check/PROCESS.md).
const fs = require("fs"), path = require("path"), D = __dirname;
// A held file may be missing here: on the live site only checked texts are kept.
const rows = f => !fs.existsSync(path.join(D, f)) ? [] : fs.readFileSync(path.join(D, f), "utf8").split("\n").filter(l => l && !l.startsWith("#")).map(l => {
  const p = l.split("|"); if (p.length !== 3) throw new Error(f + ": not three parts: " + l.slice(0, 80)); return p.map(x => x.replace(/¦/g, "|")); });
// HOLD: translated, but not yet through both Gemini passes, so not built (ATLAS_HOLD=0 builds them too, for a local look).
const CONTENT = ["terms.txt", "names.txt", "eras.txt", "removals.txt", "stops.txt", "rulers.txt", "places.txt", "areas.txt", "areanotes.txt", "debates.txt", "mapquotes.txt", "blurbs.txt", "citynames.txt", "geo.txt", "pages.txt", "peoples.txt", "anchors.txt", "anchorquotes.txt", "anchormore.txt", "anchoralt.txt", "anchorwhere.txt", "anchoralsowhere.txt", "anchorsmall.txt", "anchorenquotes.txt", "mapenquotes.txt", "late.txt", "uinew.txt"];
const HOLD = process.env.ATLAS_HOLD === "0" ? [] : ["stops.txt", "rulers.txt", "places.txt", "areas.txt", "areanotes.txt", "debates.txt", "mapquotes.txt", "blurbs.txt", "citynames.txt", "geo.txt", "pages.txt", "peoples.txt", "anchors.txt", "anchorquotes.txt", "anchormore.txt", "anchoralt.txt", "anchorwhere.txt", "anchoralsowhere.txt", "anchorsmall.txt", "anchorenquotes.txt", "mapenquotes.txt", "late.txt", "uinew.txt"];
const FRONT = process.env.ATLAS_HOLD === "0" ? [] : ["front.txt"];   // the front page's texts, held in the same way
// held-texts.json: single texts (by their English) of a file that is otherwise checked, still waiting for Gemini.
const WAIT = new Set(process.env.ATLAS_HOLD === "0" ? [] : JSON.parse(fs.readFileSync(path.join(D, "held-texts.json"), "utf8")));
const text = ["ui.txt", ...CONTENT.filter(f => !HOLD.includes(f))].flatMap(rows).filter(r => !WAIT.has(r[0])), pats = rows("patterns.txt").filter(r => !WAIT.has(r[0]));
[["he", 1], ["ar", 2]].forEach(([lang, i]) => {
  const front = FRONT.length ? [] : rows("front.txt");
  if (front.length) fs.writeFileSync(path.join(D, "..", "front-" + lang + ".js"), "// Built by src/build.js from front.txt; do not edit by hand.\nwindow.I18N_DATA = " +
    JSON.stringify({t: Object.fromEntries(front.map(r => [r[0].trim(), r[i].trim()])), p: []}).replace(/","/g, '",\n"') + ";\n");
  const t = {}; text.forEach(r => { t[r[0].trim()] = r[i].trim(); });
  fs.writeFileSync(path.join(D, "..", lang + ".js"), "// Built by src/build.js; do not edit by hand.\nwindow.I18N_DATA = " +
    JSON.stringify({t, p: pats.map(r => [r[0], r[i]])}, null, 0).replace(/","/g, '",\n"') + ";\n");
});
// what the key terms page shows that has no entry, and entries no longer used
global.window = {}; require("../../terms/terms.js");
const used = new Set(), keep = s => { if (s && /[A-Za-z]/.test(s)) used.add(s.trim()); };
window.TERMS.forEach(t => {
  ["name", "orig", "lede", "absent", "readingsNote", "quotesNote", "open"].forEach(k => keep(t[k])); if (t.earlier) keep(t.earlier.t);
  t.senses.forEach(s => keep(s.label)); t.related.forEach(r => keep(r.t));
  t.anchors.forEach(a => ["date", "who", "orig", "trans", "text", "note", "where"].forEach(k => keep(a[k])));
  t.readings.forEach(r => ["who", "work", "when", "words", "note"].forEach(k => keep(r[k])));
  t.quotes.forEach(q => ["said", "who", "found"].forEach(k => keep(q[k])));
});
const have = new Set(text.map(r => r[0].trim())), old = rows("terms.txt").map(r => r[0].trim()).filter(k => !used.has(k));
console.log("No translation (English is shown; fine for titles of books):"); [...used].filter(k => !have.has(k)).forEach(k => console.log("  " + k.slice(0, 110)));
console.log("Out of date (the English has changed or gone):"); old.forEach(k => console.log("  " + k.slice(0, 110)));
