// Ramallah / Rām Allāh: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/ramallah.md). Never fill quotes in from memory.
// A young town: a Crusader farm estate (Ramalie), then a Christian village from the 16th century, a Mandate town, and today
// the seat of the Palestinian Authority. Its own people were not removed in 1948; it took in refugees (al-Amari camp, 1949).
(function(){

const STOPS = [
  {name:"Crusader", from:1124, to:1187, ruler:"The Kingdom of Jerusalem (lands of the Holy Sepulchre)", tint:"#d6b8a8", note:"‘Ramalie’ is a farm estate of the canons of the Holy Sepulchre, near their new town of Mahomeria (al-Bira)."},
  {name:"Ayyubid and Mamluk", from:1187, to:1516, ruler:"The Ayyubids, then the Mamluks", tint:"#cfc59e", note:"Little is known of the site in these centuries."},
  {name:"Ottoman", from:1516, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"By tradition, Christian families of the Haddadin clan from Karak settle here in the 16th century. Ramallah grows into a large Christian village; American Quakers open a girls' school in 1869."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Ramallah becomes a summer resort and a town of some 5,000 people, mostly Christian. The Palestine Broadcasting Service builds its transmitter here in 1936."},
  {name:"Jordanian", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed in 1950)", tint:"#c8b9a8", note:"The Arab Legion holds Ramallah in the 1948 war. Tens of thousands of refugees from Lydda, Ramla and the coast arrive; the al-Amari camp is set up in 1949. Many of Ramallah's own people emigrate, to the Americas above all."},
  {name:"Israeli military rule", from:1967, to:1995, ruler:"Israel (military government, from 1981 the Civil Administration)", tint:"#c9c0d8", note:"Israel takes the West Bank in the June 1967 war. Ramallah is under military government; the Beit El base and settlement are set up nearby."},
  {name:"Palestinian Authority", from:1995, to:2026, ruler:"The Palestinian Authority (Area A), under Israeli overall control", tint:"#b4c6e0", note:"Under the Oslo II agreement the town passes to the Palestinian Authority in December 1995 and becomes the seat of its government. Israeli forces besiege the Muqataʿa compound in 2002; Yasser Arafat is buried there in 2004."}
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
  {id:"old", at:[35.1990, 31.9015], side:"left", phases:[
    {from:1124, to:1187, name:"Ramalie (Crusader farm estate)", state:"active", blurb:"A farm estate of the canons of the Holy Sepulchre. Position approximate: the old village core.", known:"consensus", basis:"Crusader charters of the Holy Sepulchre (to quote)."},
    {from:1187, to:1516, name:"Rām Allāh (site)", state:"ruin", blurb:"Little is known of the site in these centuries.", known:"consensus", basis:"To anchor."},
    {from:1516, to:1917, name:"Rām Allāh (Christian village)", state:"active", blurb:"A Christian village of farmers, by tradition founded by the Haddadin from Karak.", known:"consensus", basis:"Ottoman tax register 1596; Survey of Western Palestine (to quote)."},
    ...perPeriod(1917, 2027, {name:"Old town of Ramallah", state:"active", blurb:"The old village core of stone houses.", basis:"General knowledge."})
  ]},
  {id:"town", at:[35.2045, 31.9035], side:"right", phases:[
    {from:1917, to:1948, name:"Ramallah (Mandate town)", state:"active", blurb:"A summer resort and town of about 5,000.", basis:"Village Statistics 1945 (to quote)."},
    {from:1948, to:1967, name:"Ramallah (Jordanian West Bank)", state:"active", blurb:"A town swollen with refugees from 1948.", basis:"General knowledge; to anchor."},
    {from:1967, to:1995, name:"Ramallah (under Israeli military rule)", state:"active", blurb:"Under military government after the 1967 war.", basis:"General knowledge; to anchor."},
    {from:1995, to:2027, name:"Ramallah (al-Manara)", state:"active", blurb:"The city centre; seat of the Palestinian Authority's government.", basis:"General knowledge."}
  ]},
  {id:"amari", at:[35.2120, 31.8930], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"al-Amʿarī refugee camp", state:"active", blurb:"A camp for refugees of 1948 from Lydda, Ramla, Jaffa and nearby villages, set up in 1949.", basis:"UNRWA camp profile (to quote)."})
  ]},
  {id:"muqataa", at:[35.2155, 31.9090], side:"left", phases:[
    {from:1930, to:1948, name:"British police fort (Tegart)", state:"active", blurb:"A Mandate police fort. Date approximate.", basis:"General knowledge; to anchor."},
    {from:1948, to:1995, name:"The Muqāṭaʿa (government compound)", state:"active", blurb:"Used by the Jordanian and then the Israeli authorities.", basis:"General knowledge; to anchor."},
    {from:1995, to:2027, name:"The Muqāṭaʿa (Palestinian Authority headquarters)", state:"active", blurb:"Besieged in 2002; Arafat's tomb since 2004.", basis:"General knowledge."}
  ]}
];

const CITY_NAMES = [
  {from:1124, to:1187, name:"Ramalie"},
  {from:1187, to:1516, name:"(site of Ramallah)"},
  {from:1516, to:2027, name:"Ramallah · Rām Allāh"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:1800, to:1948, ring:oval(35.2010, 31.9020, 0.0040, 0.0030)},
  {cls:"sprawl", from:1948, to:2027, ring:oval(35.2050, 31.9020, 0.0150, 0.0130)}
];

const NAMES = [
  {form:"Ramalie", lang:"Latin / Old French", when:"12th c.", anchor:"Crusader charters of the Holy Sepulchre (to quote)."},
  {form:"رام الله Rām Allāh", lang:"Arabic", when:"From the 16th c.", anchor:"The Ottoman tax register of 1596 (to quote). ‘The height of God’."},
  {form:"רמאללה Ramallah", lang:"Hebrew", when:"Modern", anchor:"Hebrew usage of the Arabic name (general knowledge)."}
];
const NAME_MORE = ["Al-Bira, the town joined to Ramallah on the east, is the older place; it was the Crusader ‘Mahomeria’."];
const NAME_ALT = "Rām is the Aramaic/Arabic word for a height; some link the place to biblical Ramah or Ramathaim, but this is not accepted.";

ATLAS.addCity({
  id: "ramallah", name: "Ramallah", title: "Ramallah through time",
  tri: [{t:"רמאללה", lang:"he"}, {t:"رام الله", lang:"ar"}, {t:"Ramallah"}],
  center: [35.2060, 31.9030], zoom: 13.6, start: 0.2,
  labelAt: [35.2060, 31.9130], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ramalie · Rām Allāh · Ramallah"
});
})();
