// Even Yehuda, in the central Sharon: a moshava founded in 1932 and named after Eliezer Ben-Yehuda.
// Its Arab and Bedouin neighbours in 1948: own exact stop, bare frame until every side is anchored.
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Sharon lands", from:1517, to:1932, ruler:"The Ottoman Empire, then the British", tint:"#cdb8a2", note:"Sandy hills and farmland of the central Sharon, with Arab villages and Bedouin encampments around (which ones, to anchor)."},
  {name:"Moshava", from:1932, to:1948, exactFrom:true, ruler:"The British Mandate (Tulkarm subdistrict)", tint:"#d8b4b4", note:"In 1932 Jewish settlers found a farming village on bought land and name it after Eliezer Ben-Yehuda, who revived spoken Hebrew (to anchor). The 1945 village list counts Even Yehuda's land, most of it citrus (Village Statistics, to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"The war of 1948 reaches the Sharon. Which Arab and Bedouin neighbours lived around Even Yehuda, and how they left, is still being researched; accounts differ, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Even Yehuda grows as a local council of the Sharon (to anchor). Popular culture and memory, on every side (to anchor)."}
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
  {id:"town", at:[34.8868, 32.2725], side:"right", phases:[
    ...perPeriod(1932, 2027, {name:"Even Yehuda", state:"active", blurb:"The moshava, later a local council. Position: OpenStreetMap relation 1395619.", known:"general", basis:"General knowledge."})
  ]},
  {id:"land", at:[34.8868, 32.2725], side:"left", phases:[
    ...perPeriod(1517, 1932, {name:"(no village yet)", state:"active", blurb:"The land before the moshava. Position: OpenStreetMap relation 1395619.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1932, to:2027, name:"Even Yehuda"}
];

const EXTENTS = [];

const NAMES = [
  {form:"אבן יהודה Even Yehuda", lang:"Hebrew", when:"1932 to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "even-yehuda", name: "Even Yehuda", title: "Even Yehuda through time",
  tri: [{t:"אבן יהודה", lang:"he"}, {t:"إيفن يهودا", lang:"ar"}, {t:"Even Yehuda"}],
  center: [34.8868, 32.2725], zoom: 14, start: 0.5,
  labelAt: [34.8868, 32.2750], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Even Yehuda · אבן יהודה"
});
})();
