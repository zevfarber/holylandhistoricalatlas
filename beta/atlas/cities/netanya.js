// Netanya: founded 1929 by the Bnei Binyamin association on land bought from Umm Khalid, on the Sharon coast; diamond
// industry from 1939; city from 1948. Started 22 Dec 2026 (first lean pass, city pipeline; Zev's request, 21 Dec).
// Hard items in brief netanya: Umm Khalid 1947–48 (blockade and flight; bare frame), 1799 (village razed by Napoleon's
// troops?), the 1928 purchase (seller, tenants). Routine items in netanya-routine (HELD).
// Positions: city and Umm Khalid from Wikipedia coordinates (approximate). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ancient remains", from:-100, to:1099, ruler:"The Hasmoneans, Herod and Rome, then Byzantium and the caliphates", tint:"#d2c4a8", note:"Buildings and burial caves of the 1st century BCE are found at Umm Khalid, east of today's centre (excavations, to anchor). What stood here in later centuries is not known here."},
  {name:"Crusader castle", from:1099, to:1265, ruler:"The Crusader Kingdom of Jerusalem, then the Ayyubids", tint:"#e5c686", note:"A small castle, Castellum Rogerii Langobardi, ‘the castle of Roger the Lombard’, stands at Umm Khalid; it is named in 1135 (to anchor)."},
  {name:"Village of Umm Khalid", from:1265, to:1799, ruler:"The Mamluks, then the Ottoman Empire", tint:"#c9d6a6", note:"A village grows around the old castle, which stays in use (excavators' view, to anchor)."},
  {name:"1799", from:1799, to:1800, exact:true, ruler:"The Ottoman Empire; French invasion", tint:"#d8a898", note:"Napoleon's army passes along the coast in 1799 and is reported to have razed the village (to anchor). What became of its people is still being researched."},
  {name:"Ottoman village", from:1800, to:1917, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"Umm Khalid is a village of the Sharon coast among dunes and fields (19th-century surveys, to anchor)."},
  {name:"British", from:1917, to:1929, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"In 1928 members of the Bnei Binyamin association and the Hanotea company buy about 1,400 dunams of Umm Khalid's land (to anchor). Who sold it, and whether anyone lived on or farmed it, is still being researched."},
  {name:"Netanya founded", from:1929, to:1947, exactFrom:true, ruler:"British Mandate", tint:"#b4c6e0", note:"Netanya is founded on 18 February 1929 about a kilometre west of the village, and named after Nathan Straus (to anchor). The first diamond-polishing plant in Palestine opens here in 1939 (to anchor). Umm Khalid counts about 970 people in 1945 (to anchor)."},
  {name:"1947–1948", from:1947, to:1949, exact:true, ruler:"British Mandate, then Israel", tint:"#d6c2a0", note:"Umm Khalid is emptied of its people in the war of 1947–48; most of its land becomes part of Netanya and its neighbours (to anchor). When and how is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israeli city", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Netanya is declared a city on 3 December 1948 and grows with immigrants and a coastal resort (to anchor). In the Second Intifada it suffers suicide bombings, among them the Park Hotel attack at Passover 2002 (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"umm-khalid", at:[34.86528, 32.32917], side:"right", phases:[
    ...perPeriod(-100, 1099, {name:"Umm Khalid (ancient remains)", state:"ruin", blurb:"Buildings and burial caves. Position: Wikipedia coordinates (approximate).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1099, 1265, {name:"Castle of Roger the Lombard", state:"active", blurb:"Small Crusader castle. Position approximate.", known:"consensus", basis:"Pringle 1997 (to cite)."}),
    ...perPeriod(1265, 1947, {name:"Umm Khalid", state:"active", blurb:"The village. Position approximate.", known:"consensus", basis:"Surveys and Mandate statistics (to cite)."}),
    ...perPeriod(1947, 1949, {name:"Umm Khalid (1947–48)", state:"ruin", blurb:"Emptied in the war: see the 1947–1948 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"Site of Umm Khalid", state:"ruin", blurb:"Inside east Netanya; a few old houses remain.", known:"general", basis:"To anchor."})
  ]},
  {id:"city", at:[34.85667, 32.32861], side:"left", phases:[
    ...perPeriod(1929, 2027, {name:"Netanya", state:"active", blurb:"The town, from 1948 a city. Position: Wikipedia coordinates.", known:"general", basis:"General knowledge; founding date to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:1929, name:"Umm Khalid"},
  {from:1929, to:2027, name:"Netanya"}
];

const EXTENTS = [];

const NAMES = [
  {form:"נתניה Netanya", lang:"Hebrew", when:"From 1929", anchor:"After Nathan Straus (to cite)."},
  {form:"أم خالد Umm Khālid", lang:"Arabic", when:"Mamluk to 1948", anchor:"The village (to cite)."},
  {form:"Castellum Rogerii Langobardi", lang:"Latin", when:"1135", anchor:"The Crusader castle (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "netanya", name: "Netanya", title: "Netanya and Umm Khalid through time",
  tri: [{t:"נתניה", lang:"he"}, {t:"نتانيا", lang:"ar"}, {t:"Netanya"}],
  center: [34.862, 32.329], zoom: 13.4, start: 0.1,
  labelAt: [34.858, 32.322], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Umm Khalid · Netanya"
});
})();
