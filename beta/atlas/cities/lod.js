// Lod / Lydda / Diospolis / al-Ludd: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/lod.md). Never fill quotes in from memory.
// The town has stayed in one place; the ancient mound lies under its north-east. The expulsion of July 1948 has its own contested stop.
(function(){

const STOPS = [
  {name:"Canaanite", from:-1500, to:-1000, ruler:"Canaanite towns under Egyptian rule", tint:"#e6d3b0", note:"A settlement on the mound (Tel Lod) from early times. Lod is named in the list of towns of Pharaoh Thutmose III (15th century BCE)."},
  {name:"Iron Age and Persian", from:-1000, to:-332, ruler:"Israel and Judah, then Assyria, Babylon and the Persian Empire", tint:"#cba3b3", note:"The Bible counts Lod among the towns of Benjamin, and among the towns resettled by Jews returning from Babylon."},
  {name:"Hellenistic", from:-332, to:-63, ruler:"The Ptolemies and Seleucids, then the Hasmoneans (from 145 BCE)", tint:"#b7c8c0", note:"Lydda is in Samaria until the Seleucid king hands it to Judea in 145 BCE; it becomes a Jewish town under the Hasmoneans."},
  {name:"Roman", from:-63, to:330, ruler:"Rome (Herod, then the province of Judaea / Syria Palaestina)", tint:"#c5b1d8", note:"Lydda is a district capital and, after 70 CE, a centre of rabbinic learning. About 200 CE it becomes a Roman city named Diospolis. A large mosaic floor of a villa of about 300 CE was found here."},
  {name:"Byzantine", from:330, to:636, ruler:"The Eastern Roman (Byzantine) Empire", tint:"#d4bfd8", note:"Diospolis is a bishop's seat and the city of Saint George, whose tomb is venerated here. A church council meets here in 415."},
  {name:"Early Islamic", from:636, to:1099, ruler:"The caliphates (Rashidun, Umayyad, Abbasid, Fatimid)", tint:"#c9d6a6", note:"Al-Ludd is briefly the capital of the district of Filastin, until the new city of Ramla is founded nearby about 715; Lydda then declines."},
  {name:"Crusader to Mamluk", from:1099, to:1516, ruler:"The Kingdom of Jerusalem, then the Ayyubids and Mamluks", tint:"#d6b8a8", note:"The Crusaders rebuild the church of Saint George as a cathedral. Under the Mamluks Baybars builds a bridge (Jisr Jindas) on the road north of the town in 1273."},
  {name:"Ottoman", from:1516, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Al-Ludd is a market town of farmers and soap makers. The Greek Orthodox church of Saint George is rebuilt in 1870–74 beside the town's great mosque."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Lydda is the country's railway junction and, from 1936, the site of its main airport. It has some 17,000 people in 1945, Muslims and Christians."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War: the end of the Mandate and the 1948 war", tint:"#d6c2a0", note:"Israeli forces take Lydda on 11–12 July 1948 in Operation Dani. After fighting in the town, most of its people and the refugees in it, tens of thousands, leave on foot toward the Arab Legion's lines in great heat; about 1,000 remain. How and why they left is told differently."},
  {name:"Lod", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The remaining Arabs live under military rule; Jewish immigrants are settled in the town, renamed Lod. It grows to some 85,000 people, about a third of them Arab."}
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
  {id:"town", at:[34.8960, 31.9510], side:"left", phases:[
    {from:-1500, to:-1000, name:"Lod (Canaanite town)", state:"active", blurb:"A town on the mound under today's city.", known:"consensus", basis:"Thutmose III's list at Karnak (to quote); excavations on Tel Lod (to cite)."},
    {from:-1000, to:-332, name:"Lod", state:"active", blurb:"A town of Benjamin, resettled after the return from Babylon.", known:"consensus", basis:"1 Chronicles 8:12; Ezra 2:33 (to quote)."},
    {from:-332, to:-63, name:"Lydda", state:"active", blurb:"Handed to Judea in 145 BCE.", known:"consensus", basis:"1 Maccabees 11:34 (to quote)."},
    {from:-63, to:330, name:"Lydda / Diospolis", state:"active", blurb:"A Jewish town and rabbinic centre, a Roman city from about 200 CE.", known:"consensus", basis:"Josephus; coins of Diospolis; the Lod mosaic (to cite)."},
    {from:330, to:636, name:"Diospolis (Lydda)", state:"active", blurb:"A bishop's seat; the tomb of Saint George.", known:"consensus", basis:"The acts of the Council of Diospolis (415); the Madaba Map (to picture)."},
    {from:636, to:1099, name:"al-Ludd", state:"active", blurb:"Briefly the district capital, then overshadowed by Ramla.", known:"consensus", basis:"Arab geographers (al-Muqaddasi; to quote)."},
    {from:1099, to:1516, name:"Lydda / al-Ludd", state:"active", blurb:"A Crusader cathedral town, then a Mamluk town.", known:"consensus", basis:"Crusader charters; the cathedral's remains (to cite)."},
    {from:1516, to:1917, name:"al-Ludd (market town)", state:"active", blurb:"A market town of farmers and soap makers.", known:"consensus", basis:"Ottoman registers; Survey of Western Palestine (to quote)."},
    {from:1917, to:1948, name:"Lydda (town)", state:"active", blurb:"A town of about 17,000, Muslims and Christians.", basis:"Village Statistics 1945 (to quote)."},
    {from:1948, to:1949, exact:true, name:"Lydda (July 1948)", state:"active", blurb:"Taken by Israel; most of its people leave or are driven out on foot eastward. Contested: see the 1948 stop.", basis:"To anchor (Israeli and Palestinian primary accounts)."},
    {from:1949, to:2027, name:"Lod", state:"active", blurb:"The Israeli city; the old town with the church of Saint George and the great mosque.", basis:"General knowledge."}
  ]},
  {id:"bridge", at:[34.9020, 31.9680], side:"right", phases:[
    {from:1273, to:1516, name:"Jisr Jindās (Baybars' bridge)", state:"active", blurb:"A Mamluk bridge built in 1273, with an inscription and Baybars' lions.", known:"consensus", basis:"The bridge's building inscription (to quote)."},
    ...perPeriod(1516, 2027, {name:"Jisr Jindās (Baybars' bridge)", state:"active", blurb:"The Mamluk bridge, still standing.", known:"consensus", basis:"The bridge itself."})
  ]},
  {id:"airport", at:[34.8850, 32.0050], side:"right", phases:[
    {from:1936, to:1948, name:"Lydda Airport", state:"active", blurb:"The Mandate's main airport, opened in 1936.", basis:"General knowledge; to anchor."},
    {from:1948, to:1949, exact:true, name:"Lydda Airport (taken)", state:"active", blurb:"Taken by Israeli forces on 10 July 1948.", basis:"To anchor."},
    {from:1949, to:2027, name:"Ben Gurion Airport", state:"active", blurb:"Israel's main airport, renamed in 1973.", basis:"General knowledge."}
  ]}
];

const CITY_NAMES = [
  {from:-1500, to:-332, name:"Lod"},
  {from:-332,  to:200,  name:"Lydda"},
  {from:200,   to:636,  name:"Diospolis · Lydda"},
  {from:636,   to:1948, name:"al-Ludd · Lydda"},
  {from:1948,  to:2027, name:"Lod · al-Ludd"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:-63,  to:636,  ring:oval(34.8960, 31.9510, 0.0060, 0.0050)},
  {cls:"town",   from:1700, to:1948, ring:oval(34.8960, 31.9510, 0.0050, 0.0040)},
  {cls:"sprawl", from:1949, to:2027, ring:oval(34.8920, 31.9500, 0.0180, 0.0140)}
];

const NAMES = [
  {form:"Rtn (Lod)", lang:"Egyptian", when:"15th c. BCE", anchor:"Thutmose III's list of Canaanite towns at Karnak (number to quote)."},
  {form:"לֹד Lod", lang:"Hebrew (Bible, Mishnah)", when:"Biblical", anchor:"1 Chronicles 8:12; Ezra 2:33 (to quote)."},
  {form:"Λύδδα Lydda", lang:"Greek", when:"Hellenistic", anchor:"1 Maccabees 11:34; Acts 9:32 (to quote)."},
  {form:"Διόσπολις Diospolis", lang:"Greek", when:"From c. 200 CE", anchor:"Coins of the city (to picture)."},
  {form:"اللد al-Ludd", lang:"Arabic", when:"From the 7th c.", anchor:"Arab geographers (to quote)."},
  {form:"לוד Lod", lang:"Hebrew", when:"From 1948", anchor:"The Israeli city's official name (general knowledge)."}
];
const NAME_MORE = ["The Crusaders also called it Saint George (Saint-Georges de Lydde)."];
const NAME_ALT = "The meaning of the name is not known.";

ATLAS.addCity({
  id: "lod", name: "Lod", title: "Lod, Lydda and al-Ludd through time",
  tri: [{t:"לוד", lang:"he"}, {t:"اللد", lang:"ar"}, {t:"Lod · Lydda · al-Ludd"}],
  center: [34.8950, 31.9700], zoom: 12.6, start: 0.2,
  labelAt: [34.8800, 31.9450], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Lod · Lydda · Diospolis · al-Ludd · Lod"
});
})();
