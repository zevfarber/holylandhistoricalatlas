// Majd al-Krum (Majd al-Kurūm): Arab town in the Bet HaKerem valley, western Galilee. Ottoman village; Mandate village (Acre
// district); taken by Israeli forces in October 1948 (own exact stop, DYNAMITE: the killings of autumn 1948 and the expulsion
// attempts are a bare frame until every side is anchored); military government to 1966; Karmiel founded on its lands 1964.
// Started 30 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A village of olive groves on the north side of the Bet HaKerem valley (Ottoman register and 19th-century travellers, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Acre district)", tint:"#d8b4b4", note:"A village of the Acre district (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In late October 1948 Israeli forces take the village. Killings of villagers and attempts to expel its people follow in the autumn of 1948 (to anchor). Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Military rule", from:1949, to:1966, exactTo:true, ruler:"Israel (military government over Arab areas until 1966)", tint:"#c9c0d8", note:"The village lives under military government until 1966 (to anchor). Much of its land is taken for state use (to anchor)."},
  {name:"Karmiel beside it", from:1966, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The city of Karmiel, founded in 1964 on land of Majd al-Krum and neighbouring villages, grows across the valley (to anchor). Popular culture and memory, on every side (to anchor)."}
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
  {id:"town", at:[35.2580, 32.9226], side:"left", phases:[
    ...perPeriod(1500, 1949, {name:"Majd al-Kurūm", state:"active", blurb:"The village. Position: OpenStreetMap relation 1387992 (approximate old core).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Majd al-Krum", state:"active", blurb:"Arab town in Israel. Position: OpenStreetMap relation 1387992.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:2027, name:"Majd al-Krum"}
];

const EXTENTS = [];

const NAMES = [
  {form:"مجد الكروم Majd al-Kurūm", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"מג'ד אל-כרום Majd al-Krum", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "majd-al-krum", name: "Majd al-Krum", title: "Majd al-Krum through time",
  tri: [{t:"מג'ד אל-כרום", lang:"he"}, {t:"مجد الكروم", lang:"ar"}, {t:"Majd al-Krum"}],
  center: [35.258, 32.922], zoom: 13.8, start: 0.5,
  labelAt: [35.2580, 32.9255], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Majd al-Krum · Majd al-Kurūm · מג'ד אל-כרום · مجد الكروم"
});
})();
