// Ashdod / Azotus / Isdud: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/ashdod.md). Never fill quotes in from memory.
// Three places: Tel Ashdod (the ancient city, inland) with the Arab village of Isdud beside it, emptied in 1948 ("1948" stop);
// Ashdod-Yam / Azotus Paralios / Minat al-Qalʿa, the harbour on the coast; and modern Ashdod, founded in 1957 to the north-west.
(function(){

const STOPS = [
  {name:"Canaanite", from:-1650, to:-1175, ruler:"A Canaanite city under Egyptian rule (from c. 1550 BCE)", tint:"#e6d3b0", note:"A fortified town on the mound from the end of the Middle Bronze Age. In the Late Bronze Age it trades with Ugarit; its merchants appear in Ugaritic texts."},
  {name:"Philistine", from:-1175, to:-711, ruler:"The Philistines (one of their five cities)", tint:"#cba3b3", note:"Philistines settle on the mound early in the 12th century BCE; Ashdod becomes one of their five chief cities and grows into a lower city. The Bible places the temple of Dagon here."},
  {name:"Assyrian", from:-711, to:-604, ruler:"The Assyrian Empire (a province from 711 BCE)", tint:"#c9b59e", note:"Ashdod rebels and Sargon II takes it in 711 BCE; pieces of his victory stele were found on the mound. A fortress is built on the coast at Ashdod-Yam."},
  {name:"Babylonian and Persian", from:-604, to:-332, ruler:"The Neo-Babylonian, then the Persian Empire (the province of Ashdod)", tint:"#b9c79c", note:"Ashdod is the seat of a province. Nehemiah complains that children of Judah speak ‘the language of Ashdod’."},
  {name:"Hellenistic", from:-332, to:-63, ruler:"The Ptolemies and Seleucids, then the Hasmoneans (from c. 147 BCE)", tint:"#b7c8c0", note:"Greek Azotus. The Hasmonean Jonathan burns its temple of Dagon about 147 BCE, and the city comes under Hasmonean rule."},
  {name:"Roman and Byzantine", from:-63, to:640, ruler:"Rome, then the Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"Inland Azotus declines while the harbour town on the coast, Azotus Paralios, grows. Both appear on the Madaba Map of the 6th century."},
  {name:"Early Islamic to Mamluk", from:640, to:1516, ruler:"The caliphates, the Crusader kingdom, the Ayyubids, then the Mamluks", tint:"#c9d6a6", note:"Isdud is a village and road station on the way from Egypt to Syria. On the coast a fortress (Minat al-Qalʿa) guards the shore and is used to ransom captives from Byzantine ships."},
  {name:"Ottoman", from:1516, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Isdud is a large village of farmers beside the ancient mound, on the road from Gaza to Jaffa; a khan serves travellers."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Gaza district)", tint:"#d8b4b4", note:"Isdud has some 4,600 people in 1945, with a school and a railway station."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War: Egyptian forces, then Israel", tint:"#d6c2a0", note:"The Egyptian army's northward advance stops at Isdud in late May 1948. When it withdraws at the end of October Israeli forces take the area; the people of Isdud are gone, mostly to Gaza, and are not allowed back. How and why they left is told differently."},
  {name:"Israel", from:1949, to:1957, ruler:"Israel", tint:"#c9c0d8", note:"The village is razed. The sand dunes to the north-west stay empty until a new town is planned."},
  {name:"Ashdod", from:1957, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"A new planned city and port, Ashdod, is founded in 1957 on the dunes. Its deep-water port opens in 1965. It grows to some 230,000 people."}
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

const TEL = [34.6655, 31.7530];     // Tel Ashdod (approximate centre of the mound)
const YAM = [34.6290, 31.7760];     // Ashdod-Yam / Minat al-Qalʿa fortress (approximate)
const SITES = [
  {id:"tel", at:TEL, side:"left", phases:[
    {from:-1650, to:-1175, name:"Ashdod (Canaanite town)", state:"active", blurb:"A fortified town on the mound; trade with Ugarit.", known:"consensus", basis:"Excavations of M. Dothan (1962–72); Ugaritic texts naming men of Ashdod (to quote)."},
    {from:-1175, to:-711, name:"Ashdod (Philistine city)", state:"active", blurb:"One of the five Philistine cities, with a large lower city.", known:"consensus", basis:"Excavations; the Bible (1 Samuel 5; to quote)."},
    {from:-711, to:-604, name:"Ashdod (Assyrian province)", state:"active", blurb:"Taken by Sargon II in 711 BCE.", known:"consensus", basis:"Sargon II's annals and the stele fragments from the mound (to quote)."},
    {from:-604, to:-332, name:"Ashdod (Persian province)", state:"active", blurb:"Seat of a province.", known:"consensus", basis:"Nehemiah 13:23–24 (to quote)."},
    {from:-332, to:-63, name:"Azotus", state:"active", blurb:"A Greek city; its temple burned by Jonathan the Hasmonean.", known:"consensus", basis:"1 Maccabees 10:84 (to quote)."},
    {from:-63, to:640, name:"Azotus (inland)", state:"active", blurb:"The inland town, smaller than the harbour town by Byzantine times.", known:"consensus", basis:"The Madaba Map (to picture)."},
    ...perPeriod(640, 1948, {name:"Isdūd (village beside the mound)", state:"active", blurb:"A farming village and road station; the ancient mound beside it.", known:"consensus", basis:"Arab geographers; Ottoman tax registers; Survey of Western Palestine (to quote)."}),
    ...perPeriod(1948, 1949, {name:"Isdūd (1948)", state:"ruin", blurb:"Its people leave or are driven out, mostly to Gaza, and are not allowed back. Contested: see the 1948 stop.", basis:"To anchor (Israeli and Palestinian primary accounts)."}),
    ...perPeriod(1949, 2027, {name:"Tel Ashdod and the site of Isdūd", state:"ruin", blurb:"The mound and the razed village, south-east of the modern city.", basis:"General knowledge."})
  ]},
  {id:"yam", at:YAM, side:"right", phases:[
    {from:-711, to:-604, name:"Ashdod-Yam (Assyrian-era fortress)", state:"active", blurb:"A fortified harbour on the coast.", known:"consensus", basis:"Excavations of A. Fantalkin and others (to cite)."},
    ...perPeriod(-604, -63, {name:"Ashdod-Yam (harbour)", state:"active", blurb:"The coastal harbour of Ashdod.", known:"consensus", basis:"Excavations (to cite)."}),
    {from:-63, to:640, name:"Azotus Paralios (Azotus by the sea)", state:"active", blurb:"The harbour town, a bishop's seat in Byzantine times.", known:"consensus", basis:"The Madaba Map (to picture)."},
    {from:640, to:1516, name:"Mīnat al-Qalʿa (coastal fortress)", state:"active", blurb:"A fortress on the shore from the Early Islamic period.", known:"consensus", basis:"The fortress walls on the site; Arab geographers (to quote)."},
    ...perPeriod(1516, 1957, {name:"Mīnat al-Qalʿa (ruin)", state:"ruin", blurb:"The ruined coastal fortress in the dunes.", known:"consensus", basis:"Survey of Western Palestine (to quote)."}),
    ...perPeriod(1957, 2027, {name:"Ashdod-Yam fortress (ruin)", state:"ruin", blurb:"The ruined fortress at the southern edge of the modern city.", basis:"General knowledge."})
  ]},
  {id:"city", at:[34.6500, 31.8030], side:"left", phases:[
    ...perPeriod(1957, 2027, {name:"Ashdod", state:"active", blurb:"The Israeli city and port, founded in 1957.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-1650, to:-332, name:"Ashdod"},
  {from:-332,  to:640,  name:"Azotus"},
  {from:640,   to:1948, name:"Isdūd"},
  {from:1948,  to:1957, name:"(Isdūd emptied)"},
  {from:1957,  to:2027, name:"Ashdod"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:-1175, to:-604, ring:oval(34.6655, 31.7530, 0.0060, 0.0050)},
  {cls:"town",   from:1700,  to:1948, ring:oval(34.6680, 31.7560, 0.0030, 0.0025)},
  {cls:"sprawl", from:1957,  to:2027, ring:oval(34.6500, 31.8000, 0.0250, 0.0250)}
];

const NAMES = [
  {form:"ʾaddd / Ašdadu", lang:"Ugaritic, Akkadian", when:"Late Bronze to Iron Age", anchor:"Ugaritic texts; Sargon II's annals (to quote)."},
  {form:"אַשְׁדּוֹד Ashdod", lang:"Hebrew (Bible)", when:"Biblical", anchor:"1 Samuel 5:1; Nehemiah 13:24 ‘the language of Ashdod’ (to quote)."},
  {form:"Ἄζωτος Azotos", lang:"Greek", when:"From the 4th c. BCE", anchor:"1 Maccabees; the Madaba Map (to quote)."},
  {form:"إسدود Isdūd", lang:"Arabic", when:"From the 7th c. to 1948", anchor:"Arab geographers; Ottoman registers (to quote)."},
  {form:"אשדוד Ashdod", lang:"Hebrew", when:"From 1957", anchor:"The Israeli city's official name, after the ancient city (general knowledge)."}
];
const NAME_MORE = ["The modern city lies some 5 km north-west of the ancient mound."];
const NAME_ALT = "The meaning of the name is not known.";

ATLAS.addCity({
  id: "ashdod", name: "Ashdod", title: "Ashdod and Isdud through time",
  tri: [{t:"אשדוד", lang:"he"}, {t:"إسدود", lang:"ar"}, {t:"Ashdod · Azotus · Isdud"}],
  center: [34.6520, 31.7760], zoom: 12.3, start: 0.2,
  labelAt: [34.6520, 31.7950], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ashdod · Azotus · Isdūd · Ashdod"
});
})();
