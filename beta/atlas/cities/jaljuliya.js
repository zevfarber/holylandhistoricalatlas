// Jaljuliya: Arab town on the Sharon plain east of Kfar Saba, on the old coastal road (Via Maris / the Mamluk post road).
// A Mamluk khan and a mosque stand in ruins in the old core. Front line in 1948; passed to Israel with the 'Triangle'
// under the armistice with Jordan (1949); military rule to 1966. Removals around the 1949 handover are asked in the brief.
// Started 26 Dec 2026 (first lean pass, city pipeline; Zev asked for more central Arab towns, 25 Dec). PERIOD_ANCHORS all null.
// No quotes from memory.
(function(){

const STOPS = [
  {name:"Mamluk khan", from:1260, to:1517, ruler:"The Mamluk sultanate", tint:"#cdb8a2", note:"A village on the post road between Cairo and Damascus, where it crosses the Sharon plain. A khan (roadside inn) stands here, said to be Mamluk work (to anchor)."},
  {name:"Ottoman village", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the plain by the old road. Ottoman registers and 19th-century travellers record it (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"A farming village of the Tulkarm district, near the Jewish towns of Kfar Saba and Petah Tikva (figures to anchor)."},
  {name:"War", from:1948, to:1949, exact:true, ruler:"War; Iraqi, then Jordanian forces hold the line", tint:"#d6c2a0", note:"In 1948 the front line runs by the village (to anchor). What happened to its people and to refugees who came here is still being researched."},
  {name:"Handed to Israel", from:1949, to:1950, exact:true, ruler:"Israel (under the armistice with Jordan)", tint:"#d6c2a0", note:"Under the armistice agreement of April 1949 between Israel and Jordan, the village passes to Israel with the other villages of the ‘Triangle’ (to anchor). Its people stay and become citizens under military rule; what happened to refugees staying here at the handover is still being researched."},
  {name:"Military rule", from:1950, to:1966, exactTo:true, ruler:"Israel (military government)", tint:"#b4c6e0", note:"The village lives under military government, with permits for travel and work, as do the other Arab towns of Israel, until 1966 (to anchor)."},
  {name:"Israel", from:1966, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"An Arab local council in central Israel, between Kfar Saba and Rosh HaAyin, beside Highway 6 (to anchor)."}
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
  {id:"khan", at:[34.9486, 32.1543], side:"left", phases:[
    ...perPeriod(1260, 1917, {name:"Khan Jaljuliya", state:"active", blurb:"The roadside inn on the old road. Position: OpenStreetMap node 8778895218.", known:"consensus", basis:"Surveys of the khan (to cite)."}),
    ...perPeriod(1917, 2027, {name:"Khan Jaljuliya (ruin)", state:"ruin", blurb:"Ruins of the khan in the old core. Position: OpenStreetMap node 8778895218.", known:"general", basis:"General knowledge."})
  ]},
  {id:"town", at:[34.9537, 32.1523], side:"right", phases:[
    ...perPeriod(1260, 1949, {name:"Jaljūliya", state:"active", blurb:"The village on the Sharon plain. Position: OpenStreetMap.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Jaljuliya", state:"active", blurb:"Arab local council in Israel. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1260, to:2027, name:"Jaljuliya"}
];

const EXTENTS = [];

const NAMES = [
  {form:"جلجولية Jaljūliya", lang:"Arabic", when:"Mamluk period to today", anchor:"To cite."},
  {form:"ג'לג'וליה Jaljulia", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = ["Some scholars link the name to a biblical Gilgal; this is still being researched."];
const NAME_ALT = "";

ATLAS.addCity({
  id: "jaljuliya", name: "Jaljuliya", title: "Jaljuliya through time",
  tri: [{t:"ג'לג'וליה", lang:"he"}, {t:"جلجولية", lang:"ar"}, {t:"Jaljuliya"}],
  center: [34.952, 32.153], zoom: 14, start: 0.75,
  labelAt: [34.9537, 32.1555], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Jaljuliya · جلجولية · ג'לג'וליה"
});
})();
