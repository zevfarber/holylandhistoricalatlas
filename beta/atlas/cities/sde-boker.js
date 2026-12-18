// Sde Boker / Midreshet Ben-Gurion: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass, city pipeline).
// A kibbutz in the central Negev highlands, founded 1952; Ben-Gurion's home and grave. The ancient stops are regional (the
// Nabataean town of Avdat/Oboda lies about 9 km south). Hard item for Grok (brief sde-boker): the removal of the ʿAzāzma
// Bedouin of the central Negev, a bare frame until each side is anchored. Routine stops: sde-boker-routine (HELD for ChatGPT).
// Positions: kibbutz and hut from OpenStreetMap; the grave and Avdat placed by eye (approximate). No quotes from memory.
(function(){

const STOPS = [
  {name:"Nabataean", from:-300, to:106, ruler:"The Nabataean kingdom", tint:"#d9c7a0", note:"The incense road from Petra to Gaza crosses the central Negev. The Nabataeans found Oboda (Avdat), about 9 km south of today's kibbutz, as a road station; it grows into a town."},
  {name:"Roman and Byzantine", from:106, to:650, ruler:"Rome (province of Arabia, later Palaestina Tertia), then the Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"Avdat is a Byzantine town with churches. Farms with terraces and runoff fields spread through the wadis around it, including near Sde Boker."},
  {name:"Early Islamic", from:650, to:1000, ruler:"The caliphates", tint:"#cdb8a2", note:"The towns of the central Negev shrink and are abandoned over the following centuries; when and why is debated."},
  {name:"Bedouin lands", from:1000, to:1948, ruler:"The caliphates, Ayyubids, Mamluks, Ottomans (district of Beersheba from 1900), then the British Mandate", tint:"#cdb8a2", note:"No town stands here. The land is grazing ground of Bedouin; by the 19th century the central Negev highlands are the land of the ʿAzāzma confederation. Who grazed here before that is not known here yet."},
  {name:"War of 1948", from:1948, to:1950, ruler:"Contested, then Israel", tint:"#d8b4b4", note:"Israeli forces take the Negev between October 1948 and March 1949."},
  {name:"ʿAzāzma removals", from:1950, to:1952, ruler:"Israel (military rule)", tint:"#d6c2a0", note:"Many of the ʿAzāzma Bedouin of the central Negev are no longer here by the mid-1950s. How and why they left is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Kibbutz and Ben-Gurion", from:1952, to:1973, ruler:"Israel", tint:"#b4c6e0", note:"Kibbutz Sde Boker is founded in 1952. Prime Minister David Ben-Gurion joins it in December 1953 and lives in a hut here in 1953–55 and again after he leaves office in 1963. Midreshet Sde Boker, a school campus at the edge of the Zin canyon, is founded in the 1960s."},
  {name:"Since 1973", from:1973, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Ben-Gurion dies in December 1973 and is buried beside his wife Paula above the Zin canyon. His hut is a museum; Midreshet Ben-Gurion holds institutes of Ben-Gurion University."}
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

const PERIOD_ANCHORS = [null, null, null, null, null, null, null, null];

const SITES = [
  {id:"avdat", at:[34.7728, 30.7943], side:"left", phases:[
    ...perPeriod(-300, 106, {name:"Oboda (Avdat), Nabataean road station", state:"active", blurb:"About 9 km south of the kibbutz. Position approximate.", known:"consensus", basis:"Excavations at Avdat (to cite)."}),
    ...perPeriod(106, 650, {name:"Oboda (Avdat), Byzantine town", state:"active", blurb:"Churches, houses and farms around it. Position approximate.", known:"consensus", basis:"Excavations at Avdat (to cite)."}),
    ...perPeriod(650, 1948, {name:"ʿAbda (ruin)", state:"ruin", blurb:"The ruined town; when it was finally abandoned is debated.", known:"consensus", basis:"Excavations; Survey of Western Palestine (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Avdat National Park", state:"ruin", blurb:"Excavated ruins.", basis:"General knowledge."})
  ]},
  {id:"kibbutz", at:[34.7926, 30.8737], side:"right", phases:[
    ...perPeriod(1952, 2027, {name:"Kibbutz Sde Boker", state:"active", blurb:"Founded 1952.", basis:"General knowledge."})
  ]},
  {id:"hut", at:[34.7903, 30.8737], side:"left", phases:[
    ...perPeriod(1952, 1973, {name:"Ben-Gurion's hut", state:"active", blurb:"His home in 1953–55 and from 1963.", basis:"General knowledge."}),
    ...perPeriod(1973, 2027, {name:"Ben-Gurion's Desert Home (museum)", state:"active", blurb:"The hut kept as he left it.", basis:"General knowledge."})
  ]},
  {id:"grave", at:[34.7834, 30.8509], side:"right", phases:[
    ...perPeriod(1973, 2027, {name:"Graves of David and Paula Ben-Gurion", state:"active", blurb:"Above the Zin canyon, beside Midreshet Ben-Gurion. Position approximate.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-300, to:1952, name:"Central Negev highlands"},
  {from:1952, to:2027, name:"Sde Boker"}
];

const EXTENTS = [];

const NAMES = [
  {form:"שדה בוקר Sde Boker", lang:"Hebrew", when:"From 1952", anchor:"The kibbutz's name (general knowledge); its meaning, ‘field of the herdsman’ or a Hebrew form of an Arabic place name, is to check."},
  {form:"Oboda / عبدة ʿAbda", lang:"Greek / Arabic", when:"Ancient and later (Avdat, nearby)", anchor:"Inscriptions and later maps (to quote)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "sde-boker", name: "Sde Boker", title: "Sde Boker through time",
  tri: [{t:"שדה בוקר", lang:"he"}, {t:"سديه بوكير", lang:"ar"}, {t:"Sde Boker"}],
  center: [34.7840, 30.8350], zoom: 11.8, start: 0.1, mapAt: [34.7926, 30.8737],
  labelAt: [34.8000, 30.8800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Sde Boker · Midreshet Ben-Gurion"
});
})();
