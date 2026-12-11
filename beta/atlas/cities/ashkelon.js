// Ashkelon / Ashqelon / ʿAsqalān / al-Majdal: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/ashkelon.md). Never fill quotes in from memory.
// The place moved: ancient Ashkelon is the great mound on the shore (now a national park). After its destruction in 1270
// the people of the area lived in al-Majdal, 4 km inland, and in al-Jura beside the ruins. Both were emptied in 1948–50
// (two stops: "1948" for al-Jura and the war, "1950" for the transfer of al-Majdal's remaining people to Gaza).
// Modern Ashkelon grew from Majdal (renamed Migdal Gad, then Ashkelon) and the new quarters toward the sea.
(function(){

const STOPS = [
  {name:"Middle Bronze", from:-2000, to:-1550, ruler:"A Canaanite city-state", tint:"#e6d3b0", note:"Ashkelon becomes one of the largest Canaanite cities on the coast, inside a great semicircle of earthen ramparts some 60 hectares across. Its mudbrick city gate has one of the oldest known arches."},
  {name:"Late Bronze", from:-1550, to:-1175, ruler:"Canaanite kings under Egyptian rule", tint:"#dcc79e", note:"A Canaanite city ruled by its own kings as vassals of Egypt. Its kings write to Pharaoh in the Amarna letters, and Pharaoh Merneptah boasts of taking it."},
  {name:"Philistine", from:-1175, to:-604, ruler:"The Philistines (one of their five cities); Assyrian vassal from 734 BCE", tint:"#cba3b3", note:"Philistines settle here early in the 12th century BCE and Ashkelon becomes one of their five chief cities. In the 8th–7th centuries it is a vassal of Assyria and a busy wine and trade port."},
  {name:"Babylonian destruction", from:-604, to:-539, ruler:"The Neo-Babylonian Empire", tint:"#c9b59e", note:"Nebuchadnezzar II takes and destroys Ashkelon in 604 BCE and carries off its people and king. The city lies largely empty for a generation."},
  {name:"Persian", from:-539, to:-332, ruler:"The Persian Empire, through Tyre", tint:"#b9c79c", note:"Ashkelon is rebuilt as a Phoenician harbour town under Tyre. A large cemetery of dogs belongs to this time."},
  {name:"Hellenistic and Roman", from:-332, to:390, ruler:"The Ptolemies and Seleucids, a free city from 104 BCE, then Rome", tint:"#b7c8c0", note:"A Greek-speaking city that keeps its independence from the Hasmonean kingdom and becomes a free city in 104 BCE. Herod, by some accounts born here, builds in it. Under Rome it is a rich city with a council house and theatre."},
  {name:"Byzantine", from:390, to:640, ruler:"The Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"A Christian city with a bishop, churches and a large Jewish and Samaritan community; Ashkelon wine is shipped across the Mediterranean."},
  {name:"Early Islamic and Fatimid", from:640, to:1153, ruler:"The caliphates (Rashidun, Umayyad, Abbasid), then the Fatimids", tint:"#c9d6a6", note:"ʿAsqalān comes under Muslim rule in the 640s. Under the Fatimids it is a walled frontier fortress, the last one on the coast to hold out against the Crusaders, and a shrine holds the head of al-Husayn."},
  {name:"Crusader and Ayyubid", from:1153, to:1270, ruler:"The Kingdom of Jerusalem, Saladin, Richard I, then the Ayyubids and Mamluks", tint:"#d6b8a8", note:"The Crusaders take the city in 1153. Saladin retakes it in 1187 and pulls down its walls in 1191; Richard I rebuilds them and they are razed again by treaty. In 1270 the Mamluk sultan Baybars has the ruins destroyed so no army can use them."},
  {name:"Ruins, villages around", from:1270, to:1917, ruler:"The Mamluks, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"The walled city is never rebuilt. Life moves to al-Majdal, a market town of weavers 4 km inland, and to al-Jura, a fishing and farming village at the edge of the ruins. Stone from the ruins is taken for building."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Gaza district)", tint:"#d8b4b4", note:"Al-Majdal is a district town of some 10,000 people, known for its weaving; al-Jura has about 2,400. The British dig at Ashkelon in 1920–22."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War: Egyptian forces, then Israel", tint:"#d6c2a0", note:"The Egyptian army holds al-Majdal from May 1948. When it withdraws in early November 1948 Israeli forces take the area. The people of al-Jura and most of al-Majdal's are gone, to Gaza; about 2,700 remain in Majdal. How and why they left is told differently."},
  {name:"Military rule", from:1949, to:1950, exact:true, ruler:"Israel (military government)", tint:"#c9c0d8", note:"Majdal, renamed Migdal Gad, is settled by Jewish immigrants. Its remaining Arab inhabitants are confined to a fenced quarter under military government."},
  {name:"1950", from:1950, to:1951, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"The Arabs who remained in Majdal live in a closed quarter under military rule. In 1950 they are transferred to the Gaza Strip, then held by Egypt. Whether they left by choice or were expelled is told differently."},
  {name:"Ashkelon", from:1951, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Majdal, renamed Migdal Gad (1949) and Migdal Ashkelon, is settled by Jewish immigrants. New quarters, Afridar first (1951), grow toward the sea and the city takes the name Ashkelon. It has some 150,000 people; the ancient mound is a national park."}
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

const TEL = [34.5470, 31.6630];     // Tel Ashkelon, Ashkelon National Park (approximate centre of the mound)
const SITES = [
  {id:"tel", at:TEL, side:"left", phases:[
    {from:-2000, to:-1550, name:"Ashkelon (Canaanite city)", state:"active", blurb:"A walled city of some 60 hectares within earthen ramparts, with an arched mudbrick gate.", known:"consensus", basis:"The Leon Levy Expedition (L. Stager, D. Master), Ashkelon 1985–2016; the Middle Bronze gate. Execration texts name the city (to quote)."},
    {from:-1550, to:-1175, name:"Ashkelon (Canaanite city under Egypt)", state:"active", blurb:"Ruled by its own kings as vassals of Egypt.", known:"consensus", basis:"Amarna letters EA 320–326 (to quote); the Merneptah Stele (to quote)."},
    {from:-1175, to:-604, name:"Ashkelon (Philistine city)", state:"active", blurb:"One of the five Philistine cities; a wine and trade port under Assyria.", known:"consensus", basis:"Excavations; the Bible (Judges 14:19, 1 Samuel 6:17); Assyrian royal annals (to quote)."},
    {from:-604, to:-539, name:"Ashkelon (destroyed)", state:"ruin", blurb:"Destroyed by Nebuchadnezzar II in 604 BCE.", known:"consensus", basis:"The Babylonian Chronicle (to quote); the destruction layer of 604 BCE in the excavations."},
    {from:-539, to:-332, name:"Ashkelon (Phoenician harbour town)", state:"active", blurb:"Rebuilt under Tyre; a large cemetery of dogs.", known:"consensus", basis:"Excavations; Pseudo-Scylax (to quote)."},
    {from:-332, to:390, name:"Askalon (Greek and Roman city)", state:"active", blurb:"A free city from 104 BCE, then a rich Roman city.", known:"consensus", basis:"Coins of the city's own era from 104 BCE; Josephus (to quote)."},
    {from:390, to:640, name:"Askalon (Byzantine city)", state:"active", blurb:"A Christian city with a bishop and churches.", known:"consensus", basis:"The Madaba Map shows Askalon (to picture); excavated churches."},
    {from:640, to:1153, name:"ʿAsqalān (walled frontier fortress)", state:"active", blurb:"Under the caliphates, then a Fatimid fortress city.", known:"consensus", basis:"Arab geographers (al-Muqaddasi, to quote); the Fatimid walls on the site."},
    {from:1153, to:1270, name:"Ascalon (Crusader and Ayyubid)", state:"active", blurb:"Taken by the Crusaders in 1153, walls razed and rebuilt, destroyed by Baybars in 1270.", known:"consensus", basis:"Chronicles of William of Tyre, Ibn al-Athir, Baha al-Din (to quote)."},
    ...perPeriod(1270, 1948, {name:"ʿAsqalān (ruins)", state:"ruin", blurb:"The walls and ruins of the old city on the shore, used as a quarry.", known:"consensus", basis:"Travellers and the Survey of Western Palestine (1881; to quote)."}),
    ...perPeriod(1948, 2027, {name:"Tel Ashkelon (national park)", state:"ruin", blurb:"The ancient city's mound, excavated by the Leon Levy Expedition 1985–2016.", basis:"General knowledge."})
  ]},
  {id:"jura", at:[34.5535, 31.6680], side:"right", phases:[
    ...perPeriod(1270, 1948, {name:"al-Jūra (village)", state:"active", blurb:"A fishing and farming village at the edge of the ruins, about 2,400 people in 1945. Position approximate.", known:"consensus", basis:"Village Statistics 1945; Survey of Western Palestine (to quote)."}),
    ...perPeriod(1948, 1949, {name:"al-Jūra (1948)", state:"ruin", blurb:"Its people leave or are driven out to Gaza in late 1948 and are not allowed back. Contested: see the 1948 stop.", basis:"To anchor (Israeli and Palestinian primary accounts)."}),
    ...perPeriod(1949, 2027, {name:"Site of al-Jūra", state:"ruin", blurb:"The village was razed; the area is now part of Ashkelon (the Afridar quarter and the park).", basis:"General knowledge; to anchor."})
  ]},
  {id:"majdal", at:[34.5745, 31.6685], side:"right", phases:[
    ...perPeriod(1270, 1948, {name:"al-Majdal (market town)", state:"active", blurb:"A town of weavers and a market, the district centre under the British (about 10,000 people in 1945).", known:"consensus", basis:"Village Statistics 1945; travellers' accounts (to quote)."}),
    ...perPeriod(1948, 1950, {name:"al-Majdal (1948–50)", state:"active", blurb:"Held by Egypt, then taken by Israel in November 1948; about 2,700 Arabs remain, in a closed quarter.", basis:"To anchor."}),
    ...perPeriod(1950, 1951, {name:"Majdal (1950)", state:"active", blurb:"The remaining Arab inhabitants are transferred to the Gaza Strip; Jewish immigrants settle in the town. Contested: see the 1950 stop.", basis:"To anchor."}),
    ...perPeriod(1951, 2027, {name:"Migdal (old town of Ashkelon)", state:"active", blurb:"The old market town, now the Migdal quarter of Ashkelon; the old mosque is a museum.", basis:"General knowledge."})
  ]},
  {id:"city", at:[34.5600, 31.6720], side:"left", phases:[
    ...perPeriod(1951, 2027, {name:"Ashkelon", state:"active", blurb:"The Israeli city, from Migdal and the new quarters toward the sea.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-2000, to:-604,  name:"Ashkelon"},
  {from:-604,  to:-539,  name:"Ashkelon (destroyed)"},
  {from:-539,  to:640,   name:"Askalon"},
  {from:640,   to:1270,  name:"ʿAsqalān · Ascalon"},
  {from:1270,  to:1948,  name:"al-Majdal · al-Jūra"},
  {from:1948,  to:1951,  name:"Majdal · Migdal Gad"},
  {from:1951,  to:2027,  name:"Ashkelon"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:-2000, to:-604, ring:oval(34.5470, 31.6630, 0.0045, 0.0040)},
  {cls:"walled", from:-539,  to:1270, ring:oval(34.5470, 31.6630, 0.0045, 0.0040)},
  {cls:"town",   from:1700,  to:1948, ring:oval(34.5745, 31.6685, 0.0040, 0.0030)},
  {cls:"sprawl", from:1951,  to:2027, ring:oval(34.5700, 31.6650, 0.0250, 0.0200)}
];

const NAMES = [
  {form:"Ashkelon (ʾIsqanu)", lang:"Egyptian", when:"Middle Bronze", anchor:"The Execration Texts (19th–18th c. BCE; to quote)."},
  {form:"Ašqaluna", lang:"Akkadian (Amarna letters)", when:"14th c. BCE", anchor:"Letters of the kings of Ashkelon to Pharaoh (EA 320–326; to quote)."},
  {form:"אַשְׁקְלוֹן Ashqelon", lang:"Hebrew (Bible)", when:"Biblical", anchor:"Judges 14:19; 1 Samuel 6:17 (to quote)."},
  {form:"Ἀσκάλων Askalon", lang:"Greek", when:"From the 4th c. BCE", anchor:"Coins of the city (to picture)."},
  {form:"عسقلان ʿAsqalān", lang:"Arabic", when:"From the 7th c.", anchor:"Arab geographers (to quote)."},
  {form:"المجدل al-Majdal", lang:"Arabic", when:"Middle Ages to 1948", anchor:"The town inland where life moved after 1270 (‘the tower’; to anchor)."},
  {form:"אשקלון Ashkelon", lang:"Hebrew", when:"From the 1950s", anchor:"The Israeli city's official name, after Migdal Gad (general knowledge)."}
];
const NAME_MORE = ["Majdal was renamed Migdal Gad in 1949, then Migdal Ashkelon, then Ashkelon (dates to anchor).", "The shallot (Allium ascalonicum) is named after the city."];
const NAME_ALT = "The name may come from the Semitic root š-q-l, ‘to weigh’, as in shekel; this is a guess.";

ATLAS.addCity({
  id: "ashkelon", name: "Ashkelon", title: "Ashkelon and al-Majdal through time",
  tri: [{t:"אשקלון", lang:"he"}, {t:"عسقلان · المجدل", lang:"ar"}, {t:"Ashkelon · Askalon · al-Majdal"}],
  center: [34.5620, 31.6660], zoom: 13, start: 0.2,
  labelAt: [34.5620, 31.6800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ashkelon · Askalon · ʿAsqalān · al-Majdal · Ashkelon"
});
})();
