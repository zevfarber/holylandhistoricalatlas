// el-Ahwat, a fortified early Iron Age hilltop site by Nahal ʿIron near Katzir, excavated by Adam Zertal (1993–2000).
// Zertal identified it with Harosheth-hagoyim, Sisera's base in Judges 4, and linked its builders to the Sherden (Shardana);
// both disputed (Rainey and others, to check). Label "el-Ahwat — Harosheth-hagoyim?"; other Harosheth candidates only
// with named holders, once sourced. Started 2 Jan 2027 (first lean pass, city pipeline). PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Fortified hilltop", from:-1200, to:-1100, ruler:"Debated: Canaanite towns, newcomers, or the Sea Peoples (to anchor)", tint:"#d9c38f", note:"A walled site with unusual corridor-like passages in its wall, of the early Iron Age, lived in for a short time (Zertal's excavations, to anchor). Zertal identified it with Harosheth-hagoyim, the base of Sisera in the Bible (Judges 4:2), and linked its builders to the Sherden, one of the Sea Peoples, and to Sardinia. Both proposals are disputed (Rainey and others; holders to check)."},
  {name:"Abandoned", from:-1100, to:1948, ruler:"The empires in turn", tint:"#cdb8a2", note:"The site is left after a short life and not resettled (excavator, to anchor)."},
  {name:"Today", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"An excavated ruin on the hills above Nahal ʿIron (Wadi ʿAra), near Katzir (general knowledge). Popular culture and memory (to anchor)."}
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
  {id:"site", at:[35.0937, 32.4867], side:"left", phases:[
    ...perPeriod(-1200, -1100, {name:"el-Ahwat — Harosheth-hagoyim?", state:"active", blurb:"The fortified site. Zertal's identification with Harosheth-hagoyim and his Sherden link are disputed. Position: OpenStreetMap node 1450796868.", known:"consensus", basis:"Zertal's excavations (to cite); the identification is disputed."}),
    ...perPeriod(-1100, 2027, {name:"el-Ahwat", state:"ruin", blurb:"The ruin. Position: OpenStreetMap node 1450796868.", known:"consensus", basis:"Excavations (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:-1200, to:2027, name:"el-Ahwat"}
];

const EXTENTS = [];

const NAMES = [
  {form:"אל-אחוואט el-Ahwat", lang:"Hebrew", when:"today", anchor:"To cite."},
  {form:"الأحواط al-Aḥwāṭ", lang:"Arabic", when:"the Arabic name of the ruin (to check)", anchor:"To cite."},
  {form:"חרשת הגוים Harosheth-hagoyim?", lang:"Hebrew (Bible)", when:"Iron Age, if Zertal's identification holds", anchor:"To cite; disputed."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "el-ahwat", name: "el-Ahwat", title: "el-Ahwat through time",
  tri: [{t:"אל-אחוואט", lang:"he"}, {t:"الأحواط", lang:"ar"}, {t:"el-Ahwat"}],
  center: [35.0937, 32.4867], zoom: 14, start: 0.1,
  labelAt: [35.0937, 32.4893], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "el-Ahwat · Harosheth-hagoyim? · אל-אחוואט · الأحواط"
});
})();
