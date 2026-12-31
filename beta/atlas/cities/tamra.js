// Tamra (Ṭamra, western Galilee): Arab town on the hills east of Acre. Ottoman village; Mandate village (Acre district);
// 1948: taken by Israeli forces in July 1948 (own exact stop, bare frame until every side is anchored); refugees from
// nearby villages (al-Damun, al-Ruways, Miʿar and others) settle in it; military government to 1966; city from 1996.
// Started 30 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A village on the low hills east of Acre (Ottoman register and 19th-century travellers, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Acre district)", tint:"#d8b4b4", note:"A village of the Acre district: 1,830 people in 1945 by the government's count."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In July 1948 Israeli forces enter Tamra (on 19 July, a platoon of the Tsidoni battalion, by the historian Binyamin Geshur's account, Cathedra 178, 2021, p. 136). What happened to its people, and to the people of the nearby villages who came to it, is told differently; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Military rule", from:1949, to:1966, exactTo:true, ruler:"Israel (military government over Arab areas until 1966)", tint:"#c9c0d8", note:"Refugees from villages around, emptied in 1948, settle in Tamra and stay; the historian Adel Manna counts Tamra, with Nazareth and Shefa-ʿAmr, among the places that took in thousands (Nakba and Survival, 2022, p. 176). The town lives under military government until 1966 (to anchor)."},
  {name:"Town and city", from:1966, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Tamra grows into one of the larger Arab towns of Galilee and becomes a city in 1996 (to anchor). Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "town", "status": "draft", "claim": "In 1945 the Mandate government counts 1,830 people at Tamra, all Muslims, with 30,559 dunams of land.", shows:"The government's own village list of 1945: one line of its population and land table for the Acre sub-district.", "quote": "Tamra   1,830   1,830   30,549   10   30,559", "trans": "Tamra: population, Arabs 1,830, total 1,830; land in dunams, Arab-owned 30,549, public (in Hadawi's grouping) 10, total 30,559.", "where": "Government of Palestine, Village Statistics, 1945, as reprinted by Sami Hadawi (PLO Research Center, Beirut, 1970), Acre Sub-District, Table I, p. 41, where his ‘public’ 10 dunams are the original's roads, railways, rivers and lakes. The original edition (as at 1 April 1945), p. 5, entry 45: 1,830 Moslems; land 1,564 plantations, 206 built-on, 14,434 taxable cereal, 14,345 uncultivable, all Arab-owned."};
const SITES = [
  {id:"town", at:[35.1979, 32.8535], side:"left", phases:[
    ...perPeriod(1500, 1949, {name:"Ṭamra", state:"active", blurb:"The village. Position: OpenStreetMap relation 1386851 (Tamra; approximate old core).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Tamra", state:"active", blurb:"Arab town in Israel, a city from 1996. Position: OpenStreetMap relation 1386851.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:2027, name:"Tamra"}
];

const EXTENTS = [];

const NAMES = [
  {form:"طمرة Ṭamra", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"טמרה Tamra", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tamra", name: "Tamra", title: "Tamra through time",
  tri: [{t:"טמרה", lang:"he"}, {t:"طمرة", lang:"ar"}, {t:"Tamra"}],
  center: [35.198, 32.855], zoom: 13.8, start: 0.5,
  labelAt: [35.1979, 32.857], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tamra · Ṭamra · טמרה · طمرة"
});
})();
