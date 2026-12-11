// Modiʿin: ancient Modiʿin of the Maccabees and the modern city of Modiʿin-Maccabim-Reʿut. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/modiin.md). Never fill quotes in from memory.
// Where ancient Modiʿin stood is debated. The Arab village of al-Midya keeps the name; Umm el-ʿUmdan, inside the modern city,
// has a Hasmonean-era Jewish village with a synagogue; the "Tombs of the Maccabees" at Sheikh al-Gharbawi are a later tradition.
// Modern Modiʿin was founded in the 1990s. Whether any village lands under the city were emptied in 1948 or 1967 is asked in the brief.
(function(){

const STOPS = [
  {name:"Maccabees", from:-200, to:-63, ruler:"The Seleucid Empire, then the Hasmonean kingdom (from c. 140 BCE)", tint:"#b7c8c0", note:"Modiʿin is the village of the priest Mattathias, where in 167 BCE he and his sons begin the revolt against the Seleucid king Antiochus IV. Simon builds a tomb monument for his family here, seen from the sea."},
  {name:"Roman", from:-63, to:135, ruler:"Herod, then Rome", tint:"#c5b1d8", note:"A Jewish village at Umm el-ʿUmdan has a synagogue, ritual baths and, in the Bar Kokhba revolt (132–135 CE), hiding tunnels. It is abandoned after the revolt."},
  {name:"Byzantine to Ottoman", from:135, to:1917, ruler:"Rome, Byzantium, the caliphates, the Crusaders, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The hill villages around carry on. The village of al-Midya keeps the old name; a tomb of Sheikh al-Gharbawi nearby is later linked to the Maccabees."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Al-Midya is a small farming village of some 400 people in the Ramle district."},
  {name:"On the armistice line", from:1948, to:1967, ruler:"Israel to the west, Jordan to the east (al-Midya)", tint:"#c8b9a8", note:"The 1949 armistice line runs through the area; al-Midya is on the Jordanian side. The site of the future city is in Israel or in no-man's land."},
  {name:"Israel", from:1967, to:1993, ruler:"Israel (al-Midya: Israeli military rule over the West Bank)", tint:"#c9c0d8", note:"After the 1967 war the whole area is under Israeli control. Jewish settlements are founded nearby: Maccabim (1985), Reʿut (1987)."},
  {name:"Modiʿin", from:1993, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"A new planned city, Modiʿin, is begun in 1993 and its first people arrive in 1996; it is joined with Maccabim-Reʿut in 2003 and has some 100,000 people. Al-Midya, across the Green Line, is a Palestinian village of some 1,500."}
];

function perPeriod(from, to, f){
  return STOPS.filter(s => s.to > from && s.from < to).map(s => {
    const a = Math.max(from, s.from), b = s.to >= 2026 && to >= 2026 ? 2027 : Math.min(to, s.to);
    const p = Object.assign({}, f, {from:a, to:b});
    if (a === s.from && (s.exactFrom || s.exact)) p.exactFrom = true;
    if (b === s.to && (s.exactTo || s.exact)) p.exactTo = true;
    return p;
  });
}

const PERIOD_ANCHORS = STOPS.map(() => null);

const SITES = [
  {id:"umdan", at:[35.0080, 31.8870], side:"left", phases:[
    {from:-200, to:-63, name:"Umm el-ʿUmdan (Hasmonean village)", state:"active", blurb:"A Jewish village with one of the oldest known synagogues; one of the candidates for Modiʿin. Position approximate.", known:"consensus", basis:"Excavations of A. Onn and S. Weksler-Bdolah (IAA, 2000–01; to cite)."},
    {from:-63, to:135, name:"Umm el-ʿUmdan (Jewish village)", state:"active", blurb:"Synagogue, ritual baths, Bar Kokhba hiding tunnels; abandoned after 135 CE.", known:"consensus", basis:"IAA excavations (to cite)."},
    ...perPeriod(135, 2027, {name:"Umm el-ʿUmdan (ruin)", state:"ruin", blurb:"The ruined village, now an archaeological park in the modern city.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"midya", at:[35.0420, 31.9330], side:"right", phases:[
    ...perPeriod(-200, 135, {name:"al-Midya area (candidate for Modiʿin)", state:"active", blurb:"The modern village keeps the name; whether ancient Modiʿin stood here is debated. Position approximate.", known:"consensus", basis:"Name survival (Guérin 1869; the Survey of Western Palestine; to quote)."}),
    ...perPeriod(135, 1917, {name:"al-Midya (village)", state:"active", blurb:"A hill village that keeps the name of Modiʿin. Position approximate.", known:"consensus", basis:"Ottoman register 1596; Survey of Western Palestine (to quote)."}),
    ...perPeriod(1917, 2027, {name:"al-Midya (village)", state:"active", blurb:"A Palestinian village; Jordanian 1948–67, under Israeli rule since 1967.", basis:"General knowledge; to anchor."})
  ]},
  {id:"tombs", at:[35.0280, 31.9360], side:"left", phases:[
    ...perPeriod(1866, 2027, {name:"‘Tombs of the Maccabees’ (Sheikh al-Gharbāwī)", state:"ruin", blurb:"Rock-cut tombs called the Maccabees' tombs since the 1860s; the excavations show them to be later (Byzantine). Position approximate.", known:"consensus", basis:"To anchor (Sandreczki 1866; later excavations)."})
  ]},
  {id:"city", at:[35.0100, 31.8990], side:"right", phases:[
    ...perPeriod(1993, 2027, {name:"Modiʿin-Maccabim-Reʿut", state:"active", blurb:"The planned city begun in 1993.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-200, to:135,  name:"Modiʿin"},
  {from:135,  to:1993, name:"(al-Midya)"},
  {from:1993, to:2027, name:"Modiʿin · al-Midya"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"sprawl", from:1996, to:2027, ring:oval(35.0100, 31.8990, 0.0250, 0.0150)}
];

const NAMES = [
  {form:"Μωδεϊν Modein", lang:"Greek", when:"2nd c. BCE", anchor:"1 Maccabees 2:1; 13:25–30 (to quote)."},
  {form:"מודיעין / מודיעים Modiʿin, Modiʿim", lang:"Hebrew (Mishnah)", when:"Roman", anchor:"Mishnah Pesahim 9:2 (to quote)."},
  {form:"المدية al-Midya", lang:"Arabic", when:"Ottoman to today", anchor:"Ottoman register; Survey of Western Palestine (to quote)."},
  {form:"מודיעין Modiʿin", lang:"Hebrew", when:"From 1993", anchor:"The Israeli city's official name (general knowledge)."}
];
const NAME_MORE = ["Eusebius' Onomasticon places Modeeim near Lydda (to quote)."];
const NAME_ALT = "Candidates for ancient Modiʿin: al-Midya and nearby Khirbet el-Gharbawi (19th-c. identification by name), Umm el-ʿUmdan (excavated Hasmonean village), and Titura hill. None is proven.";

ATLAS.addCity({
  id: "modiin", name: "Modiʿin", title: "Modiʿin through time",
  tri: [{t:"מודיעין", lang:"he"}, {t:"المدية", lang:"ar"}, {t:"Modiʿin"}],
  center: [35.0200, 31.9120], zoom: 12.6, start: 0.2,
  labelAt: [35.0100, 31.9100], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Modein · Modiʿin · al-Midya · Modiʿin"
});
})();
