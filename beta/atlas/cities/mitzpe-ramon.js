// Mitzpe Ramon: city data for the shared beta atlas map. Started 19 Dec 2026 (first lean pass, city pipeline; Zev's request).
// Town on the north rim of Makhtesh Ramon; the Nabataean Incense Road crosses the crater (Mahmal ascent, Saharonim).
// Hard item for Grok (brief mitzpe-ramon): the 1950s Bedouin removals in the central Negev highlands (dynamite rule:
// bare frame only) and whether they touched the Ramon area. Routine stops: mitzpe-ramon-routine (HELD for ChatGPT).
// Town and Mahmal ascent from OpenStreetMap; Saharonim not placed yet (brief asks). PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Incense Road", from:-100, to:106, ruler:"The Nabataean kingdom", tint:"#d9c09a", note:"The Nabataean road from Petra to Gaza crosses the crater by the Mahmal ascent, with a fort and caravan stop at Saharonim (to anchor). The road and its forts are part of the UNESCO ‘Incense Route’ site (2005)."},
  {name:"Roman and Byzantine", from:106, to:640, ruler:"Rome (province of Arabia), then Byzantium", tint:"#d2c4a8", note:"Rome annexes the Nabataean kingdom in 106. How long the Ramon road stations stay in use is to anchor."},
  {name:"Not known", from:640, to:1917, ruler:"The caliphates, Crusaders and Ayyubids (border lands), Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"No town stands here in these centuries. Who grazed or camped in the Ramon highlands, and when, is not known here. The crater's name is taken from the Arabic Wadi Ruman (to anchor)."},
  {name:"British", from:1917, to:1949, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The central Negev is part of the Beersheba sub-district, with no town at the crater (to anchor)."},
  {name:"Israeli Negev", from:1949, to:1950, ruler:"Israel", tint:"#c9c0d8", note:"Israeli forces cross the central Negev to the Gulf of Aqaba in March 1949 (Operation Uvda, to anchor)."},
  {name:"Bedouin of the highlands", from:1950, to:1951, ruler:"Israel", tint:"#d6c2a0", note:"In the early 1950s Bedouin of the central Negev, among them ʿAzāzma, leave or are moved across the borders. Whether this touched the Ramon area, and how, is told differently; the accounts are being gathered."},
  {name:"Road camp", from:1951, to:1956, ruler:"Israel", tint:"#c9c0d8", note:"A camp for the workers building the road from Beersheba to Eilat stands on the crater's rim (year to anchor)."},
  {name:"Town", from:1956, to:2026, ruler:"Israel", tint:"#c9c0d8", note:"Families settle and the camp becomes a small development town (dates to anchor). The crater becomes a nature reserve. In Israeli culture the crater, its night sky and the town's quiet are a common subject of songs, films and travel writing (to anchor)."}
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
  {id:"mahmal", at:[34.9231, 30.6856], side:"right", phases:[
    ...perPeriod(-100, 640, {name:"Mahmal ascent (Incense Road)", state:"active", blurb:"The Nabataean road climbs out of the crater here.", known:"consensus", basis:"UNESCO World Heritage nomination 2005 (to cite)."}),
    ...perPeriod(640, 2027, {name:"Mahmal ascent (ancient road)", state:"ruin", blurb:"Remains of the built road.", known:"consensus", basis:"UNESCO 2005 (to cite)."})
  ]},
  {id:"town", at:[34.8019, 30.6124], side:"left", phases:[
    ...perPeriod(1951, 1956, {name:"Road-workers' camp", state:"active", blurb:"Camp on the crater rim.", known:"general", basis:"To anchor (brief mitzpe-ramon-routine)."}),
    ...perPeriod(1956, 2027, {name:"Mitzpe Ramon", state:"active", blurb:"Town on the north rim of the crater.", known:"general", basis:"The town today."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:1951, name:"Makhtesh Ramon"},
  {from:1951, to:2027, name:"Mitzpe Ramon"}
];

const EXTENTS = [];

const NAMES = [
  {form:"وادي رمان Wadi Ruman", lang:"Arabic", when:"Before 1949", anchor:"Mandate maps (to cite)."},
  {form:"מצפה רמון Mitzpe Ramon", lang:"Hebrew", when:"1950s to today", anchor:"Government Names Committee (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "mitzpe-ramon", name: "Mitzpe Ramon", title: "Mitzpe Ramon and the Ramon crater through time",
  tri: [{t:"מצפה רמון", lang:"he"}, {t:"متسبيه رامون", lang:"ar"}, {t:"Mitzpe Ramon"}],
  center: [34.8600, 30.6400], zoom: 11.2, start: 0.1, mapAt: [34.8019, 30.6124],
  labelAt: [34.8050, 30.6180], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Makhtesh Ramon · Mitzpe Ramon"
});
})();
