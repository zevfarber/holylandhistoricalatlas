// Qalqilya: Arab town in the West Bank on the edge of the coastal plain, right on the 1949 line. Ottoman village; Mandate
// town of the Tulkarm district; in 1948–49 the line cuts it off from most of its lands; Jordanian rule; June 1967 (own exact
// removal stop, bare frame: people leave or are driven out and houses are demolished, then most return); Israeli rule;
// Palestinian Authority from December 1995 (Area A); the barrier around the town from 2003.
// Started 29 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ottoman village", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the edge of the plain, on the old road along the hills; Ottoman registers and 19th-century travellers record it (to anchor)."},
  {name:"British", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate (Tulkarm district)", tint:"#d8b4b4", note:"A large village of the Tulkarm district, its lands stretching west into the plain (figures to anchor)."},
  {name:"On the line", from:1948, to:1949, exact:true, ruler:"War; Iraqi, then Jordanian forces hold the town", tint:"#d6c2a0", note:"In 1948 the front runs past Qalqilya; under the 1949 armistice the line passes at the edge of the town, and most of its lands lie on the Israeli side (to anchor). Refugees from villages of the plain come to the town (to anchor)."},
  {name:"Jordanian rule", from:1949, to:1967, ruler:"Jordan", tint:"#d6c2a0", note:"A border town under Jordan; in October 1956 Israeli forces raid its police fort (to anchor)."},
  {name:"June 1967", from:1967, to:1968, exact:true, ruler:"War, then Israeli military rule", tint:"#d6c2a0", note:"In June 1967 Israeli forces take Qalqilya. Many of its people leave or are driven out, and many houses are demolished; later most are allowed to return. What happened and why is told differently; nothing more is shown until each side is anchored in its own words."},
  {name:"Israeli rule", from:1968, to:1995, ruler:"Israel (military government, then Civil Administration)", tint:"#c9c0d8", note:"The town under Israeli military rule; the first intifada from 1987 (to anchor)."},
  {name:"Palestinian Authority", from:1995, to:2026, exactFrom:true, ruler:"The Palestinian Authority (Area A), with Israel around it", tint:"#b4c6e0", note:"Israeli forces leave the town in December 1995 under the Oslo II agreement (to anchor). From 2003 Israel's barrier encloses the town almost entirely, with one road out to the east; each side's words on the barrier are to be added (to anchor). A zoo opened in 1986 (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"town", at:[34.9679, 32.1881], side:"right", phases:[
    ...perPeriod(1517, 2027, {name:"Qalqilya", state:"active", blurb:"The town. Position: OpenStreetMap way 346277986.", known:"consensus", basis:"Ottoman, Mandate and later records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:2027, name:"Qalqilya"}
];

const EXTENTS = [];

const NAMES = [
  {form:"قلقيلية Qalqīlya", lang:"Arabic", when:"Ottoman period to today", anchor:"To cite."},
  {form:"קלקיליה Kalkilya", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "qalqilya", name: "Qalqilya", title: "Qalqilya through time",
  tri: [{t:"קלקיליה", lang:"he"}, {t:"قلقيلية", lang:"ar"}, {t:"Qalqilya"}],
  center: [34.968, 32.189], zoom: 13.5, start: 0.5,
  labelAt: [34.9679, 32.1920], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Qalqilya · قلقيلية · קלקיליה"
});
})();
