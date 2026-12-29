// Avdat / Oboda (ʿAbda): Nabataean station on the Incense Road, named for a king Obodas; Roman temple and houses;
// Byzantine town of churches and wine presses; earthquake and slow abandonment (dating debated); ruin; Israel: excavations,
// national park, World Heritage (2005). No removal stop known: the brief asks. Started 28 Dec 2026 (first lean pass).
// PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Nabataean station", from:-300, to:106, ruler:"The Nabataean kingdom", tint:"#d9b99b", note:"A caravan station of the Nabataeans on the road carrying incense and spices from Arabia to the Mediterranean; it takes its name from a king Obodas, buried and worshipped here by Nabataean tradition (to anchor)."},
  {name:"Roman town", from:106, to:324, ruler:"Rome (province of Arabia, later Palaestina)", tint:"#c5b1d8", note:"After Rome annexes the Nabataean kingdom in 106, a temple and houses are built on the hill and a Roman army post nearby (to anchor)."},
  {name:"Byzantine town", from:324, to:636, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A town of churches, a fortress, cave dwellings and wine presses on the hilltop (excavations, to anchor)."},
  {name:"Last centuries", from:636, to:900, ruler:"The caliphates", tint:"#cdb8a2", note:"An earthquake damages the town in the early 7th century; when it was finally abandoned, and why, is debated by archaeologists (to anchor, holders named)."},
  {name:"Ruins of ʿAbda", from:900, to:1948, ruler:"The caliphates and later rulers, then the Ottoman Empire and the British Mandate", tint:"#cdb8a2", note:"The ruins, called ʿAbda by the Bedouin, stand empty on the hill (to anchor)."},
  {name:"Israel", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Excavated from the 1950s, restored and made a national park; part of the Incense Route World Heritage Site since 2005 (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"hill", at:[34.7735, 30.7940], side:"left", phases:[
    ...perPeriod(-300, 900, {name:"Oboda", state:"active", blurb:"The town on the hill. Position: OpenStreetMap relation 5927348 (approximate centre).", known:"consensus", basis:"Excavations of Avdat (A. Negev and others; to cite)."}),
    ...perPeriod(900, 2027, {name:"Avdat (ruins)", state:"ruin", blurb:"The ruined town, a national park.", known:"consensus", basis:"The site itself."})
  ]}
];

const CITY_NAMES = [
  {from:-300, to:900, name:"Oboda"},
  {from:900, to:2027, name:"Avdat (ʿAbda)"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Oboda (Ὄβοδα)", lang:"Greek", when:"Roman and Byzantine", anchor:"To cite."},
  {form:"عبدة ʿAbda", lang:"Arabic", when:"Bedouin name of the ruins", anchor:"To cite."},
  {form:"עבדת Avdat", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "avdat", name: "Avdat", title: "Avdat through time",
  tri: [{t:"עבדת", lang:"he"}, {t:"عبدة", lang:"ar"}, {t:"Avdat"}],
  center: [34.773, 30.794], zoom: 14.5, start: 0.3,
  labelAt: [34.7735, 30.7970], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Avdat · Oboda · ʿAbda · עבדת · عبدة"
});
})();
