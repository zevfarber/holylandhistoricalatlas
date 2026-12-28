// Tayibe (al-Ṭayyiba, Triangle): Arab town of the southern Triangle on the edge of the Sharon plain; Ottoman village;
// Mandate village (Tulkarm district); 1948 front line; handed to Israel under the armistice of April 1949 (own exact stop);
// military government to 1966; city from 1990. Started 28 Dec 2026 (first lean pass, city pipeline).
// PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the low hills above the Sharon plain, in the district of Nablus and later Tulkarm (Ottoman register and 19th-century travellers, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Tulkarm district)", tint:"#d8b4b4", note:"One of the largest villages of the Tulkarm district (figures to anchor). In the revolt of 1936–39 some of its men join the rebel bands (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War; Iraqi, then Jordanian forces hold the area", tint:"#d6c2a0", note:"The village lies on the front line between the Israeli army and the Iraqi forces; its people stay (to anchor). Refugees from villages of the plain to the west come to it (to anchor). Each side's own words are being gathered."},
  {name:"Handed to Israel", from:1949, to:1950, exact:true, ruler:"Israel (under the armistice with Jordan)", tint:"#d6c2a0", note:"Under the armistice agreement of April 1949 between Israel and Jordan, the villages of the southern Triangle, Tayibe among them, pass to Israel; Israeli forces take over in May 1949 (to anchor). Its people stay and become citizens under military government. Whether refugees staying in the town were made to leave is still being researched."},
  {name:"Military rule and after", from:1950, to:1990, ruler:"Israel (military government over Arab areas until 1966)", tint:"#c9c0d8", note:"Military government ends in 1966 (to anchor). Much of the village's land in the plain is taken for state use (to anchor)."},
  {name:"City", from:1990, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Tayibe becomes a city in 1990 (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"town", at:[35.0086, 32.2628], side:"left", phases:[
    ...perPeriod(1500, 1949, {name:"al-Ṭayyiba", state:"active", blurb:"The village. Position: OpenStreetMap way 614222407 (approximate old core).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Tayibe", state:"active", blurb:"Arab town in Israel, a city from 1990. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:2027, name:"Tayibe"}
];

const EXTENTS = [];

const NAMES = [
  {form:"الطيبة al-Ṭayyiba", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"טייבה Tayibe", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tayibe", name: "Tayibe", title: "Tayibe through time",
  tri: [{t:"טייבה", lang:"he"}, {t:"الطيبة", lang:"ar"}, {t:"Tayibe"}],
  center: [35.009, 32.265], zoom: 13.8, start: 0.5,
  labelAt: [35.0086, 32.2660], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tayibe · al-Ṭayyiba · טייבה · الطيبة"
});
})();
