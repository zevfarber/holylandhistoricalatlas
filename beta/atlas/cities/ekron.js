// Ekron / Tel Miqne (Khirbat al-Muqannaʿ): Philistine city founded c. 1175 BCE, the city of the olive-oil industry under
// Assyria (7th c. BCE), the royal inscription of Achish son of Padi; destroyed by Babylon (own exact stop: the end of the
// city; whether its people were deported is asked in the brief); a ruin on farmland; 1948 frame for the villages around.
// Started 28 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Philistine city", from:-1175, to:-1000, ruler:"The Philistines", tint:"#e3c3a3", note:"Newcomers with pottery and customs from the Aegean world build a large city here on the remains of a small Canaanite town; scholars identify them with the Philistines of the Bible and Egyptian texts (excavations of T. Dothan and S. Gitin, to anchor)."},
  {name:"Iron Age town", from:-1000, to:-701, ruler:"The Philistine kings of Ekron", tint:"#cba3b3", note:"The city shrinks to its upper mound. Ekron is one of the five Philistine cities of the Bible (to anchor)."},
  {name:"Under Assyria", from:-701, to:-604, ruler:"The kings of Ekron, vassals of Assyria", tint:"#c9b9a0", note:"In 701 BCE Sennacherib takes Ekron, punishes the officials who had handed over their king Padi to Hezekiah, and puts Padi back on the throne (Assyrian annals, to anchor). Under Assyrian rule Ekron becomes the largest olive-oil centre known from the ancient Near East, with over a hundred presses; a temple inscription names its king Achish son of Padi (excavations, 1996, to anchor)."},
  {name:"604 BCE", from:-604, to:-603, exact:true, ruler:"Babylon", tint:"#d6c2a0", note:"The Babylonian army of Nebuchadnezzar destroys Ekron, about the time it takes Ashkelon; the city is not rebuilt (to anchor). Whether its people were deported, as the Babylonian Chronicle tells of Ashkelon, is still being researched."},
  {name:"Ruined mound", from:-603, to:1917, ruler:"Babylon, Persia, the Hellenistic kings, Rome, Byzantium, the caliphates and the Ottoman Empire", tint:"#cdb8a2", note:"Only a small settlement returns on part of the mound for a time (to anchor). The name lives on in the village of ʿĀqir to the north; the mound itself is known as Khirbat al-Muqannaʿ (to anchor)."},
  {name:"British", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The mound lies in the farmland of the Arab villages of the coastal plain (to anchor which)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, at the end of the British Mandate, then the State of Israel", tint:"#d6c2a0", note:"In 1948 the Arab villages around the mound, among them ʿĀqir, are emptied of their people (which, when and how is still being researched). Accounts differ; nothing more is shown until each side is anchored in its own words."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Kibbutz Revadim is built nearby (to anchor). Excavations from 1981 to 1996 uncover the Philistine city and the inscription (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"tel", at:[34.8502, 31.7785], side:"left", phases:[
    ...perPeriod(-1175, -603, {name:"Ekron", state:"active", blurb:"The city on the mound of Tel Miqne. Position: OpenStreetMap node 278473183.", known:"consensus", basis:"Excavations of Tel Miqne-Ekron (T. Dothan and S. Gitin, 1981–1996; to cite)."}),
    ...perPeriod(-603, 2027, {name:"Tel Miqne (Khirbat al-Muqannaʿ)", state:"ruin", blurb:"The mound of Ekron.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"revadim", at:[34.8153, 31.7730], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Revadim (kibbutz)", state:"active", blurb:"Kibbutz near the mound. Position: OpenStreetMap way 82284957.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-1175, to:-603, name:"Ekron"},
  {from:-603, to:2027, name:"Tel Miqne (Ekron)"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ʿqrn (Ekron)", lang:"Phoenician-script inscription", when:"7th century BCE", anchor:"To cite (Ekron royal inscription)."},
  {form:"Amqarruna", lang:"Akkadian", when:"Assyrian annals", anchor:"To cite."},
  {form:"עקרון Ekron", lang:"Hebrew", when:"The Bible; today", anchor:"To cite."},
  {form:"خربة المقنع Khirbat al-Muqannaʿ", lang:"Arabic", when:"Ottoman and Mandate", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "ekron", name: "Ekron", title: "Ekron through time",
  tri: [{t:"עקרון", lang:"he"}, {t:"عقرون", lang:"ar"}, {t:"Ekron"}],
  center: [34.845, 31.777], zoom: 14, start: 0.3,
  labelAt: [34.8502, 31.7815], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ekron · Tel Miqne · Khirbat al-Muqannaʿ · עקרון · عقرون"
});
})();
