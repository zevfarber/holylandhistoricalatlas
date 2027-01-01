// Tel ʿEton (Tell ʿAitun), in the southern Shephelah: an Iron Age town excavated since 2006. Identified by many scholars
// with biblical Eglon, but the identification is disputed: per the disputed-identification rule, each candidate is drawn at
// its own spot ("Tel ʿEton — Eglon?", "Tell el-Hesi — Eglon?") and the holders are to be named by research. The atlas takes
// no side (the excavation is tied to people close to the project: keep every candidate equal).
// Destruction of the late 8th century BCE (to anchor; whether people were deported from here is not known).
// Started 1 Jan 2027 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Canaanite town", from:-1600, to:-1150, ruler:"Canaanite city-states, under Egypt in the Late Bronze Age", tint:"#d8cfa6", note:"A town of the Late Bronze Age stands on the hill (excavations, to anchor)."},
  {name:"Iron Age town", from:-1150, to:-701, ruler:"The kingdom of Judah (from about the 10th–9th century BCE; to anchor)", tint:"#d9c38f", note:"A town of the Iron Age with large houses (excavations, to anchor). Which biblical town it was is debated: many scholars place Eglon here, others at Tell el-Hesi (holders to name). The Bible lists Eglon among the towns of the Shephelah (Joshua 10; 15:39)."},
  {name:"Destruction", from:-701, to:-700, event:true, ruler:"Assyria (Sennacherib?)", tint:"#d8a898", note:"The town is destroyed in the late 8th century BCE, a destruction many scholars link with the Assyrian campaigns in Judah (to anchor, holders to name). Whether its people were killed, deported or fled is not known from the site (to anchor)."},
  {name:"Later", from:-700, to:2006, ruler:"The empires in turn", tint:"#cdb8a2", note:"After the destruction the hill is settled only lightly at times (excavations, to anchor)."},
  {name:"Excavations", from:2006, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Excavations on the tell from 2006 (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"eton", at:[34.9284, 31.4897], side:"right", phases:[
    ...perPeriod(-1600, -1150, {name:"Tel ʿEton", state:"active", blurb:"The tell. Position: OpenStreetMap node 278473306.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(-1150, -700, {name:"Tel ʿEton — Eglon?", state:"active", blurb:"One candidate for biblical Eglon (holders to name). See also Tell el-Hesi. Position: OpenStreetMap node 278473306.", known:"consensus", basis:"Excavations (to cite); the identification is disputed."}),
    ...perPeriod(-700, 2027, {name:"Tel ʿEton", state:"ruin", blurb:"The tell. Position: OpenStreetMap node 278473306.", known:"general", basis:"General knowledge."})
  ]},
  {id:"hesi", at:[34.7307, 31.5471], side:"left", phases:[
    ...perPeriod(-1150, -700, {name:"Tell el-Hesi — Eglon?", state:"active", blurb:"Another candidate for biblical Eglon (holders to name). See also Tel ʿEton. Position: OpenStreetMap node 278469647.", known:"consensus", basis:"Excavations at Tell el-Hesi (to cite); the identification is disputed."})
  ]}
];

const CITY_NAMES = [
  {from:-1600, to:2027, name:"Tel ʿEton"}
];

const EXTENTS = [];

const NAMES = [
  {form:"תל עיטון Tel ʿEton", lang:"Hebrew", when:"today", anchor:"To cite."},
  {form:"تل عيطون Tall ʿAyṭūn", lang:"Arabic", when:"the Arabic name of the hill", anchor:"To cite."},
  {form:"עגלון Eglon?", lang:"Hebrew (Bible)", when:"Iron Age, if the identification holds", anchor:"To cite; disputed."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tel-eton", name: "Tel ʿEton", title: "Tel ʿEton through time",
  tri: [{t:"תל עיטון", lang:"he"}, {t:"تل عيطون", lang:"ar"}, {t:"Tel ʿEton"}],
  center: [34.86, 31.51], zoom: 11.5, start: 0.3,
  labelAt: [34.9284, 31.4925], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tel ʿEton · Eglon? · תל עיטון · تل عيطون"
});
})();
