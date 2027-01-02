// Tell Halif (Tell Khuweilfe), by Kibbutz Lahav at the meeting of the Shephelah, the Judean hills and the Negev: excavated by
// the Lahav Research Project from the 1970s. Its biblical name is disputed: Rimmon (Borowski, Biblical Archaeologist 51:1,
// 1988), Ziklag (Alt, an older proposal; the standard Ziklag candidate today is Tel Seraʿ, a newer one Khirbet al-Raʿi),
// Hormah (Naʾaman, ZDPV 1980). Label "Tell Halif — Rimmon?"; every holder named, none favoured (the project's leader is tied
// to people close to the atlas: keep every candidate equal). Holders to check in the originals.
// Started 2 Jan 2027 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Bronze Age town", from:-3300, to:-1150, ruler:"Canaanite towns, under Egypt in the Late Bronze Age", tint:"#d8cfa6", note:"A town of the Early Bronze Age, and later of the Late Bronze Age, on the hill (Lahav Research Project, to anchor)."},
  {name:"Iron Age town", from:-1150, to:-701, ruler:"The kingdom of Judah (to anchor)", tint:"#d9c38f", note:"A town of Judah in the Iron Age (excavations, to anchor). Which biblical town it was is debated: Rimmon (Oded Borowski, 1988), Ziklag (Albrecht Alt, an older proposal), or Hormah (Nadav Naʾaman, 1980); holders to check in the originals."},
  {name:"Destruction", from:-701, to:-700, event:true, ruler:"Assyria (Sennacherib?)", tint:"#d8a898", note:"The Iron Age town is destroyed in the late 8th century BCE, a destruction the excavators link with the Assyrian campaign of 701 BCE (to anchor). Whether its people were killed, deported or fled is not known from the site (to anchor)."},
  {name:"Later", from:-700, to:1952, ruler:"The empires in turn", tint:"#cdb8a2", note:"The hill is settled again at times, in the Persian, Roman and Byzantine periods among others (excavations, to anchor). In Arabic it is called Tell Khuweilfe (to anchor)."},
  {name:"Lahav", from:1952, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Kibbutz Lahav is founded beside the tell in the early 1950s (to anchor); excavations from the 1970s (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"tell", at:[34.8669, 31.3827], side:"left", phases:[
    ...perPeriod(-3300, -1150, {name:"Tell Halif", state:"active", blurb:"The tell. Position: OpenStreetMap way 576454146.", known:"consensus", basis:"Lahav Research Project excavations (to cite)."}),
    ...perPeriod(-1150, -700, {name:"Tell Halif — Rimmon?", state:"active", blurb:"Proposed as Rimmon (Borowski, 1988); also proposed as Ziklag (Alt) and Hormah (Naʾaman, 1980). For Ziklag see also Tel Seraʿ. Position: OpenStreetMap way 576454146.", known:"consensus", basis:"Excavations (to cite); the identification is disputed."}),
    ...perPeriod(-700, 2027, {name:"Tell Halif", state:"ruin", blurb:"The tell (Arabic Tell Khuweilfe). Position: OpenStreetMap way 576454146.", known:"general", basis:"General knowledge."})
  ]},
  {id:"lahav", at:[34.8701, 31.3794], side:"right", phases:[
    ...perPeriod(1952, 2027, {name:"Lahav", state:"active", blurb:"The kibbutz. Position: OpenStreetMap way 91731397.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-3300, to:2027, name:"Tell Halif"}
];

const EXTENTS = [];

const NAMES = [
  {form:"תל חליף Tel Halif", lang:"Hebrew", when:"today", anchor:"To cite."},
  {form:"تل الخويلفة Tall al-Khuwaylifa", lang:"Arabic", when:"the Arabic name of the hill", anchor:"To cite."},
  {form:"רמון Rimmon?", lang:"Hebrew (Bible)", when:"Iron Age, one proposal among several", anchor:"To cite; disputed."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tell-halif", name: "Tell Halif", title: "Tell Halif through time",
  tri: [{t:"תל חליף", lang:"he"}, {t:"تل الخويلفة", lang:"ar"}, {t:"Tell Halif"}],
  center: [34.8685, 31.381], zoom: 14, start: 0.3,
  labelAt: [34.8669, 31.3850], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tell Halif · Tell Khuweilfe · Rimmon? · תל חליף · تل الخويلفة"
});
})();
