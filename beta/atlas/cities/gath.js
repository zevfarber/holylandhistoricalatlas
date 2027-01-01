// Tell es-Safi / Tel Tzafit, in the Shephelah by the Elah valley: widely identified as Philistine Gath, one of the five
// Philistine cities (identification per the disputed-identification rule: holders and any other candidates to be named by
// research). Destruction layer of the later 9th century BCE commonly tied to Hazael of Aram (2 Kgs 12:17); Crusader castle
// of Blanchegarde (1142); Arab village of Tell al-Safi, emptied in 1948 (own exact stop, bare frame until every side is
// anchored). Separate from the modern town of Kiryat Gat, further south-west.
// Started 1 Jan 2027 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Canaanite town", from:-2000, to:-1200, ruler:"Canaanite city-states, under Egypt in the Late Bronze Age", tint:"#d8cfa6", note:"A Bronze Age town on the hill; some scholars identify it with Gimti of the Amarna letters (to anchor, holders to name)."},
  {name:"Philistine Gath", from:-1200, to:-830, ruler:"The Philistine city of Gath", tint:"#d9c38f", note:"Gath of the Philistines, one of their five cities in the Bible, is widely placed here; excavations find a large Iron Age city (to anchor). The Bible tells of Goliath of Gath and of David among the Philistines of Gath (1 Samuel 17; 21; 27)."},
  {name:"Hazael's siege", from:-830, to:-829, exact:false, event:true, ruler:"Aram-Damascus (Hazael)", tint:"#d8a898", note:"The Bible tells that Hazael king of Aram fought against Gath and took it (2 Kings 12:17). Excavators find a siege trench and a destruction of the later 9th century BCE, which many scholars connect with this (to anchor, holders to name)."},
  {name:"After Gath", from:-829, to:1099, ruler:"Judah, Assyria, then the empires in turn", tint:"#cdb8a2", note:"Gath fades from the record after the 8th century BCE (to anchor); the hill is settled at times in later periods (to anchor)."},
  {name:"Blanchegarde", from:1142, to:1191, ruler:"The Kingdom of Jerusalem", tint:"#c8b8d8", note:"In 1142 the Crusaders build the castle of Blanchegarde, the ‘white fort’, on the hill (to anchor; the date is the traditional one, to check)."},
  {name:"Tell al-Safi", from:1191, to:1948, ruler:"The Ayyubids and Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"The Arab village of Tell al-Safi on the hill (Ottoman and Mandate records, to anchor)."},
  {name:"Tell al-Safi, 1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In 1948 the people of Tell al-Safi leave or are driven out (to anchor). Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Tel Tzafit", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The hill becomes Tel Tzafit national park; excavations since 1996 (to anchor). Popular culture and memory, on every side (to anchor)."}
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
  {id:"tell", at:[34.8474, 31.7020], side:"right", phases:[
    ...perPeriod(-2000, 1191, {name:"Tell es-Safi (Gath)", state:"active", blurb:"The tell. Position: OpenStreetMap node 4053615069.", known:"consensus", basis:"Excavations and the identification with Gath widely held by scholars (to cite, with holders)."}),
    ...perPeriod(1191, 1948, {name:"Tell al-Safi", state:"active", blurb:"The Arab village on the hill. Position: OpenStreetMap node 4053615069 (approximate).", known:"consensus", basis:"Village Statistics 1945 lists it (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Tel Tzafit", state:"ruin", blurb:"Tell and national park. See the 1948 stop. Position: OpenStreetMap node 4053615069.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-2000, to:-1200, name:"Tell es-Safi"},
  {from:-1200, to:-829, name:"Gath"},
  {from:-829, to:1142, name:"Tell es-Safi"},
  {from:1142, to:1191, name:"Blanchegarde"},
  {from:1191, to:1948, name:"Tell al-Safi"},
  {from:1948, to:2027, name:"Tel Tzafit"}
];

const EXTENTS = [];

const NAMES = [
  {form:"גת Gath", lang:"Hebrew (Bible)", when:"Iron Age", anchor:"To cite."},
  {form:"Blanchegarde", lang:"Old French / Latin", when:"Crusader castle", anchor:"To cite."},
  {form:"تل الصافي Tall al-Ṣāfī", lang:"Arabic", when:"the village, to 1948", anchor:"To cite."},
  {form:"תל צפית Tel Tzafit", lang:"Hebrew", when:"today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "gath", name: "Gath", title: "Tell es-Safi (Gath) through time",
  tri: [{t:"גת · תל צפית", lang:"he"}, {t:"تل الصافي", lang:"ar"}, {t:"Tell es-Safi (Gath)"}],
  center: [34.8474, 31.7020], zoom: 14, start: 0.2,
  labelAt: [34.8474, 31.7045], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Gath · Blanchegarde · Tell al-Safi · Tel Tzafit · גת · تل الصافي"
});
})();
