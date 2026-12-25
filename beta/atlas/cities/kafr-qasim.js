// Kafr Qasim: Arab town on the edge of the Sharon plain, on the 1949 armistice line east of Petah Tikva. An Ottoman
// village; front line in 1948 (Iraqi, then Jordanian forces); passed to Israel under the armistice with Jordan (1949);
// military rule to 1966. On 29 October 1956, the first day of the Sinai war, Border Police shot villagers returning
// home after a curfew: own event stop, DYNAMITE (bare frame until every side is anchored). Not a removal stop: the
// alleged plan to expel the Triangle's people ("Hafarferet") is asked in the brief.
// Started 25 Dec 2026 (first lean pass, city pipeline; Zev asked for it, 25 Dec). PERIOD_ANCHORS all null.
// No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the first hills east of the Sharon plain, by the old road from Jaffa to Nablus (to anchor). Ottoman registers and 19th-century travellers record it (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Tulkarm district)", tint:"#d8b4b4", note:"A farming village of the Tulkarm district; the Jewish towns of Petah Tikva and Rosh HaAyin lie to the west (figures to anchor)."},
  {name:"War and Jordan", from:1948, to:1949, exact:true, ruler:"War; Iraqi, then Jordanian forces hold the village", tint:"#d6c2a0", note:"In 1948 the front line runs just west of the village, held by Iraqi and then Jordanian forces (to anchor). Kafr Qasim's people stay."},
  {name:"Handed to Israel", from:1949, to:1950, exact:true, ruler:"Israel (under the armistice with Jordan)", tint:"#d6c2a0", note:"Under the armistice agreement of April 1949 between Israel and Jordan, the village passes to Israel with the other villages of the ‘Triangle’ (to anchor). Its people stay and become citizens under military rule; much of their land lies on the other side or is taken (to anchor)."},
  {name:"Military rule", from:1950, to:1956, exactFrom:true, ruler:"Israel (military government)", tint:"#b4c6e0", note:"The village lives under military government, with permits for travel and work, as do the other Arab towns of Israel (to anchor)."},
  {name:"29 October 1956", from:1956, to:1957, exact:true, event:true, ruler:"Israel (military government)", tint:"#d6c2a0", note:"On 29 October 1956, the first day of the Sinai war, Israeli Border Police shoot dead villagers of Kafr Qasim coming home from work in the evening, during a curfew. What happened, why, how many died and who was responsible is told in each side's own words, which are being gathered; nothing more is shown until every account is anchored."},
  {name:"Israel", from:1957, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"The soldiers are tried in 1957–58; the court speaks of an order over which ‘a black flag’ flies (to anchor). A reconciliation ceremony (sulḥa) is held in 1957 (to anchor). Military rule ends in 1966 (to anchor). The town marks the day every year; Israeli presidents later apologise (to anchor). Kafr Qasim becomes a city in 2008 (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"town", at:[34.9753, 32.1152], side:"right", phases:[
    ...perPeriod(1500, 1949, {name:"Kafr Qāsim", state:"active", blurb:"The village on the hills east of the Sharon plain. Position: OpenStreetMap.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Kafr Qasim", state:"active", blurb:"Arab town in Israel, a city from 2008. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:2027, name:"Kafr Qasim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"كفر قاسم Kafr Qāsim", lang:"Arabic", when:"Ottoman period to today", anchor:"To cite."},
  {form:"כפר קאסם Kfar Qasem", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "kafr-qasim", name: "Kafr Qasim", title: "Kafr Qasim through time",
  tri: [{t:"כפר קאסם", lang:"he"}, {t:"كفر قاسم", lang:"ar"}, {t:"Kafr Qasim"}],
  center: [34.975, 32.115], zoom: 13.2, start: 0.75,
  labelAt: [34.9753, 32.1180], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kafr Qasim · كفر قاسم · כפר קאסם"
});
})();
