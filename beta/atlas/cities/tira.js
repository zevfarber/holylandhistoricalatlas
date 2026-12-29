// Tira (al-Ṭīra, Triangle): Arab town of the southern Triangle on the edge of the Sharon plain; Ottoman village;
// Mandate village (Tulkarm district); 1948 front line; handed to Israel under the armistice of April 1949 (own exact stop);
// military government to 1966; city from 1991. Started 29 Dec 2026 (first lean pass, city pipeline).
// PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the eastern edge of the Sharon plain, in the district of Nablus and later Tulkarm (Ottoman register and 19th-century travellers, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Tulkarm district)", tint:"#d8b4b4", note:"A large village of the Tulkarm district (figures to anchor). Jewish villages grow on the plain to its west (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War; Iraqi, then Jordanian forces hold the area", tint:"#d6c2a0", note:"The village lies on the front line; Israeli forces attack it and fail to take it (to anchor). Refugees from villages of the plain come to it (to anchor). Each side's own words are being gathered."},
  {name:"Handed to Israel", from:1949, to:1950, exact:true, ruler:"Israel (under the armistice with Jordan)", tint:"#d6c2a0", note:"Under the armistice agreement of April 1949 between Israel and Jordan, the villages of the southern Triangle, Tira among them, pass to Israel in May 1949 (to anchor). Its people stay and become citizens under military government. Whether refugees staying in the village were made to leave, and how much of its land in the plain was taken, is still being researched."},
  {name:"Military rule and after", from:1950, to:1991, ruler:"Israel (military government over Arab areas until 1966)", tint:"#c9c0d8", note:"Under military government the village lives under curfews and permits until 1966 (to anchor); a search operation in 1953 is remembered in the village (to anchor). Much of its land is taken for state use (to anchor)."},
  {name:"City", from:1991, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Tira becomes a city in 1991 (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"town", at:[34.9504, 32.2330], side:"left", phases:[
    ...perPeriod(1500, 1949, {name:"al-Ṭīra", state:"active", blurb:"The village. Position: OpenStreetMap way 604402902 (Tira; approximate old core).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Tira", state:"active", blurb:"Arab town in Israel, a city from 1991. Position: OpenStreetMap relation 1389567.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:2027, name:"Tira"}
];

const EXTENTS = [];

const NAMES = [
  {form:"الطيرة al-Ṭīra", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"טירה Tira", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tira", name: "Tira", title: "Tira through time",
  tri: [{t:"טירה", lang:"he"}, {t:"الطيرة", lang:"ar"}, {t:"Tira"}],
  center: [34.952, 32.234], zoom: 13.8, start: 0.5,
  labelAt: [34.9504, 32.2365], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tira · al-Ṭīra · טירה · الطيرة"
});
})();
