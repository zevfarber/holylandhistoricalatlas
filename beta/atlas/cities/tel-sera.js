// Tel Seraʿ (Tell esh-Shariʿa), on Nahal Gerar in the western Negev: excavated by Eliezer Oren (1972–79), who identified it
// with Ziklag, the town the Bible says the Philistine king Achish gave to David. The standard Ziklag candidate, but disputed:
// Khirbet al-Raʿi (Garfinkel and Ganor, 2019) and Tell Halif (Alt, older; see the Tell Halif entry). Label "Tel Seraʿ —
// Ziklag?"; al-Raʿi to be drawn at its own spot once its position is sourced. Any 1948 removal of the area's people: brief.
// Started 2 Jan 2027 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Canaanite town", from:-1650, to:-1150, ruler:"Canaanite towns, under Egypt in the Late Bronze Age", tint:"#d8cfa6", note:"A town of the Middle and Late Bronze Ages, with an Egyptian governor's residence in the Late Bronze Age (Oren's excavations, to anchor)."},
  {name:"Iron Age", from:-1150, to:-586, ruler:"The Philistines, then Judah or its neighbours (to anchor)", tint:"#d9c38f", note:"Iron Age settlement on the tell (excavations, to anchor). The excavator, Eliezer Oren, identified it with Ziklag, the town the Bible says Achish king of Gath gave to David (1 Samuel 27:6); other scholars place Ziklag at Khirbet al-Raʿi (Garfinkel and Ganor, 2019) or at Tell Halif (Alt) (holders to check)."},
  {name:"Later", from:-586, to:1948, ruler:"The empires in turn", tint:"#cdb8a2", note:"The tell is settled at times in the Persian, Hellenistic, Roman and Byzantine periods (excavations, to anchor). In Arabic it is called Tell esh-Shariʿa (to anchor)."},
  {name:"Today", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Whether Bedouin or villagers lived by the tell before 1948, and what happened to them, is still being researched (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"tell", at:[34.6802, 31.3911], side:"left", phases:[
    ...perPeriod(-1650, -1150, {name:"Tel Seraʿ", state:"active", blurb:"The tell. Position: OpenStreetMap node 2295479949.", known:"consensus", basis:"Oren's excavations (to cite)."}),
    ...perPeriod(-1150, -586, {name:"Tel Seraʿ — Ziklag?", state:"active", blurb:"The standard candidate for Ziklag (Oren). Other candidates: Khirbet al-Raʿi (Garfinkel and Ganor, 2019) and Tell Halif (Alt); see the Tell Halif entry. Position: OpenStreetMap node 2295479949.", known:"consensus", basis:"Excavations (to cite); the identification is disputed."}),
    ...perPeriod(-586, 2027, {name:"Tel Seraʿ", state:"ruin", blurb:"The tell (Arabic Tell esh-Shariʿa). Position: OpenStreetMap node 2295479949.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-1650, to:2027, name:"Tel Seraʿ"}
];

const EXTENTS = [];

const NAMES = [
  {form:"תל שרע Tel Seraʿ", lang:"Hebrew", when:"today", anchor:"To cite."},
  {form:"تل الشريعة Tall al-Sharīʿa", lang:"Arabic", when:"the Arabic name of the hill", anchor:"To cite."},
  {form:"צקלג Ziklag?", lang:"Hebrew (Bible)", when:"Iron Age, if the identification holds", anchor:"To cite; disputed."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tel-sera", name: "Tel Seraʿ", title: "Tel Seraʿ through time",
  tri: [{t:"תל שרע", lang:"he"}, {t:"تل الشريعة", lang:"ar"}, {t:"Tel Seraʿ"}],
  center: [34.6802, 31.3911], zoom: 14, start: 0.3,
  labelAt: [34.6802, 31.3940], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tel Seraʿ · Tell esh-Shariʿa · Ziklag? · תל שרע · تل الشريعة"
});
})();
