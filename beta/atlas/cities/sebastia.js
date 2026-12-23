// Samaria / Sebaste / Sabastiya: capital of the kingdom of Israel, Herod's Sebaste, the Crusader cathedral of John the
// Baptist (now the mosque of Nabi Yahya), a Palestinian village. Started 23 Dec 2026 (first lean pass, city pipeline, round 1).
// Removal stops: c. 722–720 BCE (Assyrian deportation), c. 331 BCE (Samaritan revolt; Macedonian colony; flight to Wadi
// ed-Daliyeh), c. 108–107 BCE (John Hyrcanus razes Samaria; twin of borders depSamaria). Brief sebastia asks 1187 and the
// modern contested items (1974–75 settlers at the station; the archaeological park). Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Capital of Israel", from:-880, to:-722, ruler:"The kingdom of Israel", tint:"#cba3b3", note:"Omri makes the hill of Samaria the capital of the northern kingdom (1 Kings 16:24; scholarship has no firm date for the sources of this book, and suggested dates range widely). Excavations find a royal palace enclosure, carved ivories and the Samaria ostraca; Assyrian texts call the kingdom ‘the house of Omri’ (to anchor)."},
  {name:"c. 722–720 BCE", from:-722, to:-720, exact:true, ruler:"Assyria", tint:"#d8a898", note:"Assyria takes Samaria after a siege; Sargon II claims to have carried off its people and settled others in their place, and 2 Kings 17 tells the same. How many left and who stayed is debated."},
  {name:"Provincial capital", from:-720, to:-332, ruler:"Assyria, Babylon, then Persia", tint:"#d2c4a8", note:"Samaria is the seat of a province; under Persia its governors include the house of Sanballat (Elephantine papyri; Wadi ed-Daliyeh papyri, to anchor)."},
  {name:"c. 331 BCE", from:-332, to:-331, exact:true, ruler:"Alexander the Great", tint:"#d8a898", note:"After Alexander's conquest the Samarians rise and kill his governor; Macedonian veterans are settled at Samaria, and refugees who fled to a cave in Wadi ed-Daliyeh with their papyri are found dead there (later histories and excavations, to anchor). Who was driven out, and how many, is still being researched."},
  {name:"Hellenistic city", from:-331, to:-108, ruler:"The Ptolemies, then the Seleucids", tint:"#d2c4a8", note:"A Macedonian city with round towers on the hill (excavations, to anchor)."},
  {name:"c. 108–107 BCE", from:-108, to:-107, exact:true, ruler:"The Hasmoneans", tint:"#d8a898", note:"John Hyrcanus' sons besiege and destroy Samaria; Josephus says its people were enslaved."},
  {name:"Sebaste", from:-107, to:324, ruler:"The Hasmoneans, then Rome and Herod", tint:"#d2c4a8", note:"Pompey and Gabinius restore the town; Herod rebuilds it on a grand scale as Sebaste, in honour of Augustus, with a temple of Augustus and a colonnaded street (Josephus, to anchor). A Roman city for three centuries."},
  {name:"Byzantine", from:324, to:636, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"Christians venerate here the tomb of John the Baptist; churches mark it and the place of his head (pilgrims, to anchor)."},
  {name:"Early Islamic", from:636, to:1099, ruler:"The caliphates", tint:"#cdb8a2", note:"Sabastiya is a small town of the district of Nablus (geographers, to anchor)."},
  {name:"Crusader", from:1099, to:1187, ruler:"The Crusader Kingdom of Jerusalem", tint:"#e5c686", note:"The Crusaders make Sebaste a bishopric and build a great cathedral of St John over the tomb (to anchor)."},
  {name:"Village of Nabi Yahya", from:1187, to:1917, ruler:"The Ayyubids, the Mamluks, then the Ottoman Empire", tint:"#c9d4b0", note:"After Saladin's conquest in 1187 the cathedral becomes the mosque of Nabi Yahya, the prophet John (to anchor); what became of the Frankish townspeople is still being researched. Sabastiya is a village of the Nablus hills."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Harvard (1908–10) and the Joint Expedition (1931–35) excavate the hill (to anchor). Village Statistics of 1945 give its population (to anchor)."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed 1950; contested)", tint:"#c8b9a8", note:"Sabastiya lies in the Jordanian-ruled West Bank."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. In 1974–75 the Gush Emunim movement tries again and again to settle at the old railway station near Sebastia, leading to the first settlements of the area (to anchor). The village and the ancient hill fall in different Oslo areas, and the control and development of the archaeological site are disputed (to anchor). The terms used for this rule are contested. Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[1] = {"site": "acropolis", "status": "draft", "claim": "Sargon II of Assyria says he took Samaria, carried off its people as booty, settled them in Assyria and brought in people from other conquered lands. The number on his Nimrud prism is partly broken.", "quote": "I foug[ht] them [and] counted [as] booty 47,280 people, together with [their] chariots", "where": "Sargon II, Nimrud Prism, col. iv lines 30–31: RINAP 2, Sargon II 074 (Oracc, Q006555). The first part of the number is restored: the signs read ‘[20?]+27 LIM 2 ME 80’, so the reading 47,280 is uncertain. The same passage: he settled ‘the remainder of them in Assyria’ and brought ‘people from the lands that I had conquered’ (iv 35–39).", "more": ["The Bible tells the fall in 2 Kings 17:6 and 17:24 (deportation to Halah, Habor and the cities of the Medes; people brought from Babylon, Cuthah and elsewhere); scholarship has no firm date for the sources of this book, and suggested dates range widely. Other inscriptions of Sargon give 27,290 (to quote). Who took the city, Shalmaneser V or Sargon II, and how many of the land's people stayed, are debated (holders to name)."]};
PERIOD_ANCHORS[5] = {"site": "acropolis", "status": "draft", "claim": "John Hyrcanus' sons besieged Samaria until famine set in, took it, destroyed it and enslaved its people, as Josephus tells.", "quote": "and when they had taken the city, they demolished it, and made slaves of its inhabitants.", "where": "Josephus, The Jewish War 1.2.7 (1.64–65), tr. W. Whiston (Project Gutenberg 2850). Antiquities 13.275–281 tells the siege at more length (to quote).", "more": ["The year is usually put at about 108–107 BCE (to anchor). The archaeology of the destruction is still being researched."]};

const SITES = [
  {id:"acropolis", at:[35.1897, 32.2766], side:"left", phases:[
    ...perPeriod(-880, -722, {name:"Samaria (royal acropolis)", state:"active", blurb:"Palace enclosure of the kings of Israel. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(-722, -107, {name:"Samaria", state:"active", blurb:"Provincial capital, then Hellenistic city. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(-107, 324, {name:"Sebaste (temple of Augustus)", state:"active", blurb:"Herod's city on the hill. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(324, 2027, {name:"Ruins of Samaria-Sebaste", state:"ruin", blurb:"The ancient hill west of the village. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"village", at:[35.1957, 32.2762], side:"right", phases:[
    ...perPeriod(324, 1099, {name:"Sebaste (tomb of John)", state:"active", blurb:"The town and the shrine of John the Baptist. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1099, 1187, {name:"Cathedral of St John", state:"active", blurb:"Crusader cathedral. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1187, 2027, {name:"Sabastiya (mosque of Nabi Yahya)", state:"active", blurb:"The village around the former cathedral. Position approximate.", known:"consensus", basis:"To cite."})
  ]}
];

const CITY_NAMES = [
  {from:-880, to:-107, name:"Samaria"},
  {from:-107, to:636, name:"Sebaste"},
  {from:636, to:2027, name:"Sabastiya"}
];

const EXTENTS = [];

const NAMES = [
  {form:"שֹׁמְרוֹן Shomron", lang:"Hebrew", when:"Iron Age", anchor:"1 Kings 16:24 (to cite)."},
  {form:"Samerina", lang:"Akkadian", when:"Assyrian period", anchor:"Assyrian texts (to cite)."},
  {form:"Σεβαστή Sebaste", lang:"Greek", when:"From Herod", anchor:"After Augustus (Greek Sebastos); Josephus (to cite)."},
  {form:"سبسطية Sabastiya", lang:"Arabic", when:"Islamic period to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "sebastia", name: "Samaria–Sebastia", title: "Samaria, Sebaste and Sabastiya through time",
  tri: [{t:"שומרון · סבסטיה", lang:"he"}, {t:"سبسطية", lang:"ar"}, {t:"Samaria–Sebastia"}],
  center: [35.1925, 32.2766], zoom: 14.6, start: 0.1,
  labelAt: [35.1925, 32.2745], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Samaria · Sebaste · Sabastiya"
});
})();
