// Yamit: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass, at Zev's request: the borders map's
// event dep1982 "Yamit evacuated" needed a place to click). An Israeli town in north-east Sinai, 1975–1982, now in Egypt.
// Hard items for Grok (brief yamit): the removal of Bedouin from the Rafah approaches (1972) and the evacuation of April 1982,
// both bare frames until every side is anchored. Routine stops: yamit-routine (HELD for ChatGPT).
// Position from OpenStreetMap (Egyptian locality "Yamit"); approximate. No quotes from memory: PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Egyptian Sinai", from:1949, to:1967, ruler:"Egypt", tint:"#d8c4b4", note:"The coast south-west of Rafah is land of Bedouin families of north-east Sinai, under Egypt. The Gaza Strip, under Egyptian administration, lies just to the north-east."},
  {name:"Israeli occupation", from:1967, to:1972, ruler:"Israel (military government of Sinai; contested)", tint:"#c9c0d8", note:"Israel takes Sinai from Egypt in June 1967. The terms used for this rule are contested."},
  {name:"1972", from:1972, to:1973, exact:true, ruler:"Israel (military government; contested)", tint:"#d6c2a0", note:"In early 1972 Bedouin families living in the Rafah approaches, between Gaza and el-Arish, are removed from land that Israel then fences off. How many, how, and on whose orders is told differently. Each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Yamit", from:1973, to:1982, ruler:"Israel (contested)", tint:"#b4c6e0", note:"The Israeli government plans a town here in 1973; Yamit is founded in 1975, on the sea, with Israeli farming villages around it in the Rafah approaches. Its people number in the low thousands. The Egypt–Israel peace treaty of 1979 returns all of Sinai to Egypt."},
  {name:"April 1982", from:1982, to:1983, exact:true, ruler:"Israel, then Egypt (25 April 1982)", tint:"#d6c2a0", note:"Before the handover the Israeli government removes Yamit's residents and those of the other Sinai settlements, some of them by force, and the town is demolished. Each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Egypt again", from:1983, to:2026, ruler:"Egypt (North Sinai Governorate)", tint:"#d8c4b4", note:"The rubble of Yamit lies on the Egyptian coast. The name survives on Egyptian maps of the area. In Israel the town lives on in memory and popular culture, among it a song, \"Yamit\", by the American Jewish band Safam (to anchor)."}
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

const PERIOD_ANCHORS = [null, null, null, null, null, null];

const SITES = [
  {id:"rafah-approaches", at:[34.2050, 31.2600], side:"right", phases:[
    ...perPeriod(1949, 1972, {name:"Rafah approaches (Bedouin lands)", state:"active", blurb:"Land of Bedouin families between Rafah and el-Arish. Position approximate.", known:"consensus", basis:"General knowledge; to anchor (brief yamit)."}),
    ...perPeriod(1972, 1973, {name:"Rafah approaches (1972)", state:"ruin", blurb:"See the 1972 stop: shown only as anchored.", known:"general", basis:"To anchor."})
  ]},
  {id:"town", at:[34.1680, 31.2740], side:"left", phases:[
    ...perPeriod(1973, 1982, {name:"Yamit", state:"active", blurb:"Israeli town on the Sinai coast, founded 1975.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1982, 1983, {name:"Yamit (1982)", state:"ruin", blurb:"Evacuated and demolished in April 1982: see the 1982 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1983, 2027, {name:"Yamit (ruins)", state:"ruin", blurb:"Rubble of the town on the Egyptian coast. Position approximate.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1949, to:1973, name:"Rafah approaches"},
  {from:1973, to:2027, name:"Yamit"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ימית Yamit", lang:"Hebrew", when:"1975–1982", anchor:"Israeli government decision (to quote)."},
  {form:"ياميت Yamit", lang:"Arabic", when:"Since 1982", anchor:"Egyptian maps (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "yamit", name: "Yamit", title: "Yamit through time",
  tri: [{t:"ימית", lang:"he"}, {t:"ياميت", lang:"ar"}, {t:"Yamit"}],
  center: [34.1850, 31.2680], zoom: 12.6, start: 0.1, mapAt: [34.1680, 31.2740],
  labelAt: [34.1600, 31.2800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Yamit"
});
})();
