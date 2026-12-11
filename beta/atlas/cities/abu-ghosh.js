// Abu Ghosh / Qaryat al-ʿInab / Kiryat Yeʿarim: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/abu-ghosh.md). Never fill quotes in from memory.
// Two places: the hill of Deir el-ʿAzar (biblical Kiryat Yeʿarim, where the Ark stayed) and the village by the spring below it
// (Roman fort, Crusader church). The village stayed in 1948, but many of its people were expelled in 1948–50 and some returned:
// its own contested stop.
(function(){

const STOPS = [
  {name:"Iron Age", from:-1100, to:-586, ruler:"Israel, then Judah", tint:"#cba3b3", note:"Kiryat Yeʿarim, on the hill of Deir el-ʿAzar, is a town on the border of Judah and Benjamin. The Bible says the Ark of the Covenant stayed here for twenty years. Excavations found a great Iron Age platform on the hilltop."},
  {name:"Persian to Roman", from:-586, to:330, ruler:"Persia, the Hellenistic kingdoms, the Hasmoneans, then Rome", tint:"#b9c79c", note:"Men of Kiryat Yeʿarim return from Babylon. In Roman times a detachment of the Tenth Legion holds a post at the spring below the hill and leaves an inscription."},
  {name:"Byzantine", from:330, to:640, ruler:"The Byzantine Empire", tint:"#c5b1d8", note:"A church with a mosaic floor is built on the hilltop, at the place of the Ark."},
  {name:"Early Islamic", from:640, to:1099, ruler:"The caliphates", tint:"#c9d6a6", note:"A khan (caravanserai) by the spring serves travellers on the road from Jaffa and Ramla to Jerusalem. The village is called Qaryat al-ʿInab, ‘village of grapes’."},
  {name:"Crusader", from:1099, to:1187, ruler:"The Kingdom of Jerusalem", tint:"#d6b8a8", note:"The Hospitallers build a church over the spring about 1140, taking the place for Emmaus of the Gospel. Its wall paintings survive."},
  {name:"Mamluk and Ottoman", from:1187, to:1917, ruler:"The Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The village is the seat of the Abu Ghosh family, who in the 18th–19th centuries levy tolls on pilgrims to Jerusalem; the village takes their name."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Jerusalem district)", tint:"#d8b4b4", note:"Abu Ghosh is a village of some 900 people. A French church, Our Lady of the Ark of the Covenant, is built on the hilltop in 1924."},
  {name:"1948–1950", from:1948, to:1951, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"The village keeps good ties with the Jewish fighters and is not attacked. Yet in July 1948 and again later, many of its people are expelled by Israeli forces; some come back, with help from friends among the fighters, others do not. How this happened is told differently."},
  {name:"Israel", from:1951, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Abu Ghosh is an Arab village, and since 1992 a local council, of some 8,000 people inside Israel, known for its restaurants and its churches."}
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
  {id:"hill", at:[35.1030, 31.8070], side:"left", phases:[
    {from:-1100, to:-586, name:"Kiryat Yeʿarim (Deir el-ʿAzar)", state:"active", blurb:"An Iron Age town with a great platform on the hilltop. Position approximate.", known:"consensus", basis:"Excavations of I. Finkelstein, T. Römer and C. Nicolle (2017–19; to cite)."},
    {from:-586, to:330, name:"Kiryat Yeʿarim", state:"active", blurb:"A small town on the hill.", known:"consensus", basis:"Ezra 2:25 (to quote); the excavations."},
    {from:330, to:640, name:"Church at the place of the Ark", state:"active", blurb:"A Byzantine church with a mosaic floor.", known:"consensus", basis:"Excavations (1905; to cite)."},
    ...perPeriod(640, 1924, {name:"Deir el-ʿAzar (ruin)", state:"ruin", blurb:"The ruined church on the hilltop.", known:"consensus", basis:"Survey of Western Palestine (to quote)."}),
    ...perPeriod(1924, 2027, {name:"Our Lady of the Ark of the Covenant", state:"active", blurb:"The French church of 1924 on the hilltop.", basis:"General knowledge."})
  ]},
  {id:"spring", at:[35.1085, 31.8055], side:"right", phases:[
    {from:-63, to:330, name:"Roman post at the spring", state:"active", blurb:"A post of the Tenth Legion, with its inscription. Position approximate.", known:"consensus", basis:"The Latin inscription of the Legio X Fretensis (to quote)."},
    ...perPeriod(330, 1099, {name:"Qaryat al-ʿInab (spring and khan)", state:"active", blurb:"A road station and khan by the spring.", known:"consensus", basis:"To anchor."}),
    {from:1099, to:1187, name:"Crusader church (‘Emmaus’)", state:"active", blurb:"A Hospitaller church over the spring, about 1140.", known:"consensus", basis:"The church itself; Crusader charters (to quote)."},
    ...perPeriod(1187, 1948, {name:"Qaryat al-ʿInab / Abu Ghosh (village)", state:"active", blurb:"The village around the old church; seat of the Abu Ghosh family.", known:"consensus", basis:"Ottoman register 1596; Survey of Western Palestine (to quote)."}),
    {from:1948, to:1951, exact:true, name:"Abu Ghosh (1948–1950)", state:"active", blurb:"Many villagers expelled, some return. Contested: see the 1948–1950 stop.", basis:"To anchor."},
    {from:1951, to:2027, name:"Abu Ghosh (village)", state:"active", blurb:"An Arab village in Israel; the Crusader church is a Benedictine monastery.", basis:"General knowledge."}
  ]}
];

const CITY_NAMES = [
  {from:-1100, to:640,  name:"Kiryat Yeʿarim"},
  {from:640,   to:1099, name:"Qaryat al-ʿInab"},
  {from:1099,  to:1187, name:"Emmaus (Crusader) · Qaryat al-ʿInab"},
  {from:1187,  to:1800, name:"Qaryat al-ʿInab"},
  {from:1800,  to:2027, name:"Abu Ghosh"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:1800, to:1948, ring:oval(35.1085, 31.8055, 0.0025, 0.0020)},
  {cls:"sprawl", from:1951, to:2027, ring:oval(35.1080, 31.8060, 0.0070, 0.0060)}
];

const NAMES = [
  {form:"קִרְיַת יְעָרִים Kiryat Yeʿarim", lang:"Hebrew (Bible)", when:"Biblical", anchor:"1 Samuel 7:1–2; Joshua 15:9 (to quote). ‘Town of forests’."},
  {form:"قرية العنب Qaryat al-ʿInab", lang:"Arabic", when:"From the Early Islamic period", anchor:"Arab geographers or the Ottoman register (to quote). ‘Village of grapes’."},
  {form:"أبو غوش Abu Ghosh", lang:"Arabic", when:"From the 18th–19th c.", anchor:"After the ruling family (travellers; to quote)."},
  {form:"אבו גוש Abu Ghosh", lang:"Hebrew", when:"Modern", anchor:"The council's official name (general knowledge)."}
];
const NAME_MORE = ["The Crusaders took the place for Emmaus (Luke 24); other places claim that name too (Imwas, el-Qubeibeh, Motza)."];
const NAME_ALT = "";

ATLAS.addCity({
  id: "abu-ghosh", name: "Abu Ghosh", title: "Abu Ghosh and Kiryat Yeʿarim through time",
  tri: [{t:"אבו גוש", lang:"he"}, {t:"أبو غوش", lang:"ar"}, {t:"Abu Ghosh · Kiryat Yeʿarim"}],
  center: [35.1060, 31.8060], zoom: 14.6, start: 0.2,
  labelAt: [35.1060, 31.8100], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kiryat Yeʿarim · Qaryat al-ʿInab · Abu Ghosh"
});
})();
