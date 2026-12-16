// Ramla / al-Ramla / Ramleh: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/ramla.md). Never fill quotes in from memory.
// Ramla is the one city in the land founded by the early Muslim rulers (c. 715), on sand 4 km south-west of Lydda.
// The expulsion of July 1948 has its own contested stop.
// 16 Dec removal audit: new exact stop 1099 (Muslim population flees before the First Crusade). Brief ramla-2 also asks about 1187 and Saladin's razing of 1191.
(function(){

const STOPS = [
  {name:"Umayyad to Fatimid", from:715, to:1099, ruler:"The Umayyad, Abbasid, then Fatimid caliphates (capital of the district of Filastin)", tint:"#c9d6a6", note:"About 715 the Umayyad prince Sulayman ibn ʿAbd al-Malik founds al-Ramla, ‘the sand’, as the capital of the district of Filastin, with a palace, the White Mosque and cisterns. It becomes the largest city in the land, until earthquakes (1033, 1068) and war weaken it."},
  {name:"1099", from:1099, to:1100, exact:true, ruler:"The Fatimid caliphate, then the First Crusade", tint:"#d6c2a0", note:"As the army of the First Crusade comes up from the coast in June 1099, Ramla's Muslim people flee; the Crusaders find the town empty and take it without a fight. The chroniclers' words are to anchor."},
  {name:"Crusader", from:1100, to:1187, ruler:"The Kingdom of Jerusalem (lordship of Ramla)", tint:"#d6b8a8", note:"Taken by the Crusaders in 1099, it is the seat of a lordship and a bishop. Their church of Saint John later becomes the town's Great Mosque."},
  {name:"Ayyubid and Mamluk", from:1187, to:1516, ruler:"The Ayyubids, then the Mamluks", tint:"#cfc59e", note:"Saladin retakes Ramla in 1187. Under the Mamluks it is a town on the post road from Cairo to Damascus; the White Tower, the minaret of the White Mosque, is built in 1318."},
  {name:"Ottoman", from:1516, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Ramla is a country town on the road from Jaffa to Jerusalem, with a Franciscan hospice for pilgrims, soap works and olive groves."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Ramla is a district town of some 15,000 people in 1945, Muslims and Christians. A British war cemetery holds the dead of the First World War."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War: the end of the Mandate and the 1948 war", tint:"#d6c2a0", note:"Ramla surrenders to Israeli forces on 12 July 1948, in Operation Dani. In the days after, most of its people are taken by bus and truck or go on foot to the Arab lines; a few hundred remain. How and why they left is told differently."},
  {name:"Ramla", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Jewish immigrants are settled in the town; the remaining Arabs live under military rule until 1966. Ramla grows to some 80,000 people, about a quarter of them Arab."}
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

const PERIOD_ANCHORS = STOPS.map(() => null, null);

const SITES = [
  {id:"white", at:[34.8660, 31.9270], side:"left", phases:[
    {from:715, to:1099, name:"The White Mosque (al-Jāmiʿ al-Abyaḍ)", state:"active", blurb:"The Friday mosque of the Umayyad capital, begun about 715.", known:"consensus", basis:"The mosque's remains; Arab geographers (al-Muqaddasi; to quote)."},
    {from:1099, to:1187, name:"The White Mosque (in Crusader hands)", state:"active", blurb:"The old mosque in the Crusader town.", known:"consensus", basis:"To anchor."},
    {from:1187, to:1516, name:"The White Mosque and Tower", state:"active", blurb:"Rebuilt by Saladin; the White Tower built as its minaret in 1318.", known:"consensus", basis:"The tower's building inscription (to quote)."},
    ...perPeriod(1516, 2027, {name:"The White Tower (ruins of the White Mosque)", state:"ruin", blurb:"The tower stands; the mosque around it is in ruins.", known:"consensus", basis:"The tower itself."})
  ]},
  {id:"pool", at:[34.8730, 31.9310], side:"right", phases:[
    {from:789, to:1099, name:"The Pool of the Arches (Bīr al-ʿAnaziyya)", state:"active", blurb:"An underground cistern with an inscription of 789 (Hijri 172), in the reign of Harun al-Rashid.", known:"consensus", basis:"The cistern's inscription (to quote)."},
    ...perPeriod(1099, 2027, {name:"The Pool of the Arches", state:"active", blurb:"The Abbasid cistern, still standing.", known:"consensus", basis:"The cistern itself."})
  ]},
  {id:"town", at:[34.8705, 31.9285], side:"left", phases:[
    {from:715, to:1099, name:"al-Ramla (capital of Filastin)", state:"active", blurb:"The new capital, founded about 715.", known:"consensus", basis:"Al-Baladhuri on the founding (to quote)."},
    {from:1099, to:1187, name:"Ramla (Crusader town)", state:"active", blurb:"The seat of a lordship; the church of Saint John.", known:"consensus", basis:"Crusader charters; the church building (to cite)."},
    {from:1187, to:1516, name:"al-Ramla (Mamluk town)", state:"active", blurb:"A post-road town; the Crusader church is the Great Mosque.", known:"consensus", basis:"To anchor."},
    {from:1516, to:1917, name:"al-Ramla (country town)", state:"active", blurb:"A town on the Jaffa–Jerusalem road.", known:"consensus", basis:"Ottoman registers; Survey of Western Palestine (to quote)."},
    {from:1917, to:1948, name:"Ramla (district town)", state:"active", blurb:"About 15,000 people in 1945.", basis:"Village Statistics 1945 (to quote)."},
    {from:1948, to:1949, exact:true, name:"Ramla (July 1948)", state:"active", blurb:"Surrenders to Israel; most of its people leave or are driven out. Contested: see the 1948 stop.", basis:"To anchor (Israeli and Palestinian primary accounts)."},
    {from:1949, to:2027, name:"Ramla", state:"active", blurb:"The Israeli city; the old town with the Great Mosque and the Franciscan church.", basis:"General knowledge."}
  ]}
];

const CITY_NAMES = [
  {from:715,  to:1099, name:"al-Ramla"},
  {from:1099, to:1187, name:"Ramla · Rames"},
  {from:1187, to:1948, name:"al-Ramla"},
  {from:1948, to:2027, name:"Ramla · al-Ramla"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:715,  to:1099, ring:oval(34.8690, 31.9280, 0.0100, 0.0080)},
  {cls:"town",   from:1700, to:1948, ring:oval(34.8705, 31.9285, 0.0050, 0.0040)},
  {cls:"sprawl", from:1949, to:2027, ring:oval(34.8700, 31.9270, 0.0170, 0.0140)}
];

const NAMES = [
  {form:"الرملة al-Ramla", lang:"Arabic", when:"From c. 715", anchor:"Al-Baladhuri, Futuh al-Buldan, on the founding (to quote). The name means ‘the sand’."},
  {form:"Rames / Ramula", lang:"Latin, Old French", when:"Crusader period", anchor:"Crusader charters and chronicles (to quote)."},
  {form:"רמלה Ramla", lang:"Hebrew", when:"Medieval and modern", anchor:"Medieval Hebrew letters from Ramla in the Cairo Geniza (to quote); the Israeli city's official name."}
];
const NAME_MORE = ["Ramla was founded where no town stood before; Lydda, 4 km away, was the older city of the area."];
const NAME_ALT = "Christian tradition (from the Crusader period) identified Ramla with Arimathea, home of Joseph of Arimathea; scholars generally do not.";

ATLAS.addCity({
  id: "ramla", name: "Ramla", title: "Ramla through time",
  tri: [{t:"רמלה", lang:"he"}, {t:"الرملة", lang:"ar"}, {t:"Ramla · Ramleh"}],
  center: [34.8700, 31.9290], zoom: 14, start: 0.2,
  labelAt: [34.8700, 31.9360], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "al-Ramla · Rames · Ramla"
});
})();
