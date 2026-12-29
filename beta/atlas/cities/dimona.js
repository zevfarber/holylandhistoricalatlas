// Dimona: Negev development town founded in 1955, east of Beersheba; the Negev Nuclear Research Center to its south-east;
// Bedouin of the area before and after 1948 (the brief asks whether any removal touched this spot: own stop if so);
// immigrants from North Africa, later from India and the former Soviet Union; the African Hebrew Israelites since 1969.
// Started 29 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Bedouin grazing lands", from:1900, to:1948, ruler:"The Ottoman Empire, then the British Mandate (Beersheba district)", tint:"#cdb8a2", note:"The plain east of Beersheba is grazing and farming land of Bedouin tribes of the Negev; which tribes used this spot is still being researched. The name Dimona comes from a town of Judah listed in Joshua 15:22, whose site is not known (to anchor)."},
  {name:"After 1948", from:1948, to:1955, exactTo:true, ruler:"Israel (military government in the Negev)", tint:"#c9c0d8", note:"After the 1948 war the area lies inside Israel; most Negev Bedouin have left or been driven out, and those who stay are moved into a closed zone (the siyāj) to the east (to anchor). Whether this spot was part of any removal is still being researched."},
  {name:"Development town", from:1955, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Founded in 1955 as a development town, settled first by immigrants from North Africa, later from India and the former Soviet Union; its textile works employ many (to anchor). From 1958 the Negev Nuclear Research Center is built to the south-east (to anchor). The African Hebrew Israelites of Jerusalem settle here from 1969 (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"town", at:[35.0367, 31.0687], side:"right", phases:[
    ...perPeriod(1955, 2027, {name:"Dimona", state:"active", blurb:"The town. Position: OpenStreetMap relation 1376826.", known:"general", basis:"General knowledge."})
  ]},
  {id:"plain", at:[35.0367, 31.0687], side:"left", phases:[
    ...perPeriod(1900, 1955, {name:"(no town)", state:"ruin", blurb:"Open land of the Negev before the town. Position: OpenStreetMap relation 1376826.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1900, to:1955, name:"(Dimona)"},
  {from:1955, to:2027, name:"Dimona"}
];

const EXTENTS = [];

const NAMES = [
  {form:"דימונה Dimona", lang:"Hebrew", when:"From 1955, after a town of Judah in Joshua 15:22", anchor:"To cite."},
  {form:"ديمونا Dīmūnā", lang:"Arabic", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "dimona", name: "Dimona", title: "Dimona through time",
  tri: [{t:"דימונה", lang:"he"}, {t:"ديمونا", lang:"ar"}, {t:"Dimona"}],
  center: [35.037, 31.069], zoom: 13, start: 0.7,
  labelAt: [35.0367, 31.0720], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Dimona · דימונה · ديمونا"
});
})();
