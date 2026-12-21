// al-Fureidis: Arab village on the slope of the Carmel, about 3 km north of Zikhron Yaʿakov and older than it; it stayed in
// 1948 and took in the women, children and old people of Tantura (see dor.js). Started 21 Dec 2026 (first lean pass, city
// pipeline; Zev's request, 16 Dec). Hard items in brief fureidis: 1948 (why it stayed; Tantura's people brought here, and
// what then happened to them; bare frame beyond what dor.js anchors), any other removal. Routine items in fureidis-routine
// (HELD). Position: OpenStreetMap. PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1600, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the lower western slope of the Carmel, above the coastal road (to anchor). When it began is still being researched; older remains are reported nearby. Travellers of the 1870s describe it (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Haifa district)", tint:"#d8b4b4", note:"The village works the lands below the Carmel; many of its men work in nearby Zikhron Yaʿakov (to anchor). Figures in the Mandate statistics to anchor."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"British Mandate, then Israel", tint:"#d6c2a0", note:"Fureidis is not emptied in 1948. After Tantura is taken on 22–23 May 1948, its women, children and old people are brought to Fureidis, and many go on from there to Tulkarm (see Dor). Why Fureidis stayed, and what happened to Tantura's people here, is contested; each side's account is being gathered, and nothing more is shown until each side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"An Arab local council in Israel (year to anchor). Some of Tantura's families stay and live here (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"village", at:[34.95483, 32.59722], side:"left", phases:[
    ...perPeriod(1850, 1949, {name:"al-Furaydīs", state:"active", blurb:"The village on the Carmel slope. Position: OpenStreetMap.", known:"consensus", basis:"19th-century travellers and Mandate statistics (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Fureidis", state:"active", blurb:"Arab local council in Israel. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1600, to:2027, name:"al-Fureidis"}
];

const EXTENTS = [];

const NAMES = [
  {form:"الفريديس al-Furaydīs", lang:"Arabic", when:"Ottoman to today", anchor:"‘The little paradise’ (to cite)."},
  {form:"פוריידיס Fureidis", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "fureidis", name: "Fureidis", title: "al-Fureidis through time",
  tri: [{t:"פוריידיס", lang:"he"}, {t:"الفريديس", lang:"ar"}, {t:"Fureidis"}],
  center: [34.9548, 32.5972], zoom: 14.2, start: 0.1,
  labelAt: [34.9500, 32.6010], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "al-Furaydīs · Fureidis"
});
})();
