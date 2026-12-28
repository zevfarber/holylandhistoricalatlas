// Masada: desert fortress above the Dead Sea; Herod's palaces; the rebels' last stronghold, taken by Rome in 73 or 74 CE;
// a Byzantine monastery (Marda); a modern symbol. Started 23 Dec 2026 (first lean pass, city pipeline, round 1).
// No removal stop: the end in 73/74 is a siege and mass death (war tint); the mass-suicide account (Josephus) is debated
// by scholars: brief masada asks each view with holders. Position from Wikipedia. No quotes from memory.
(function(){

const STOPS = [
  {name:"Hasmonean fortress", from:-100, to:-37, ruler:"The Hasmoneans", tint:"#cbb5c8", note:"Josephus says a high priest Jonathan first fortified the rock (to anchor); which Hasmonean he meant is debated. Herod leaves his family here in 40 BCE while he goes to Rome (to anchor)."},
  {name:"Herod's fortress", from:-37, to:66, ruler:"Herod, then Roman governors", tint:"#d2c4a8", note:"Herod builds a casemate wall, storehouses, cisterns and two palaces, one hanging over the northern cliff (excavations; Josephus, to anchor). A Roman garrison holds it after him."},
  {name:"Rebels' stronghold", from:66, to:73, ruler:"Jewish rebels (Sicarii) under Eleazar ben Yair", tint:"#d8c49c", note:"In 66 CE rebels take Masada; after Jerusalem falls in 70 it is the last stronghold (Josephus, to anchor). Their families live in the casemate rooms; a synagogue and ritual baths are found (excavations, to anchor)."},
  {name:"73 or 74 CE", from:73, to:74, exact:true, ruler:"Rome", tint:"#d8a898", note:"The Tenth Legion besieges Masada, builds a ring of camps and a great ramp, and breaks in. Josephus tells that the defenders, 960 people with their women and children, took their own lives first. The year (73 or 74) and how far his account can be trusted are debated; each view is still being researched."},
  {name:"Roman garrison", from:74, to:400, ruler:"Rome", tint:"#d2c4a8", note:"A Roman garrison stays for some decades (coins and papyri, to anchor); then the rock is empty."},
  {name:"Monastery of Marda", from:400, to:640, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"Monks build a small church and cells on the summit, likely the laura of Marda named in monastic sources (to anchor)."},
  {name:"Empty rock", from:640, to:1838, ruler:"The caliphates, Crusaders, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"No settlement is known on the rock in these centuries."},
  {name:"Rediscovered", from:1838, to:1963, ruler:"The Ottoman Empire, the British Mandate, then Israel", tint:"#d8b4b4", note:"Robinson and Smith identify the rock as Masada in 1838 from a distance; Wolcott and Tipping climb it in 1842 (to anchor). Youth movements of the Yishuv make the climb a pilgrimage from the 1920s–40s (to anchor). From 1949 the rock lies in Israel."},
  {name:"Excavated; a symbol", from:1963, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Yigael Yadin excavates the summit in 1963–65 with volunteers from many countries (to anchor). Masada becomes a national symbol: a line of Lamdan's poem taken up as a slogan, that Masada shall not fall again, and armoured corps oaths on the summit (to anchor), and also an object of criticism of the myth. A national park; a cable car opens in 1971; UNESCO World Heritage Site in 2001 (to anchor). Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[3] = {"site": "summit", "status": "draft", shows:"Josephus gives the number of the dead, 960, counting women and children, and the day of the month, but no year.", "claim": "Josephus, the only ancient account, tells that when the Romans were about to break in, the defenders killed their families and one another, 960 people, and that two women and five children who hid survived to tell it.", "quote": "Those others were nine hundred and sixty in number, the women and children being withal included in that computation.", "where": "Josephus, The Jewish War 7.400 (Whiston 7.9.1), tr. W. Whiston (Project Gutenberg 2850). In 7.401 Josephus dates it to the fifteenth of the month Xanthicus; ‘[Nisan]’ is Whiston's gloss, and no year is given.", "more": ["The year: 74 CE is argued from the career of the governor Flavius Silva in inscriptions from Urbs Salvia (Werner Eck 1969–70; Schürer, Vermes and Millar 1973; D. B. Campbell 1988); 73 CE by C. P. Jones (1973–74) and G. W. Bowersock (1975). Hannah Cotton (Zeitschrift für Papyrologie und Epigraphik 78, 1989, p. 162): ‘the evidence itself cannot decide the issue: only the weight the individual historian assigns to it.’", "Josephus was not at Masada. Shaye Cohen (Journal of Jewish Studies 33, 1982) compared his story with other ancient tales of group suicide. Jodi Magness (Ancient Jew Review, 2019): whether there was a mass suicide ‘is not a question archaeology is equipped to answer.’ Yadin's twelve name ostraca, one reading ‘ben Yair’, may or may not be the lots Josephus describes (Joseph Naveh, as summarised by Magness).", "The skeletons from the southern cave, buried by the state in 1969, may be Roman soldiers of the later garrison, Joseph Zias argued: pig bones lay with them (Archaeology 50.6, 1997). The Roman siege works, the ring of camps and the ramp, still stand around the rock."], "also": [{checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", "claim": "The same lines in Josephus' Greek.", "quote": "οἳ τὸν ἀριθμὸν ἦσαν ἑξήκοντα πρὸς τοῖς ἐνακοσίοις γυναικῶν ἅμα καὶ παίδων αὐτοῖς συναριθμουμένων. καὶ τὸ πάθος ἐπράχθη πεντεκαιδεκάτῃ Ξανθικοῦ μηνός.", "where": "Josephus, Jewish War 7.400–401 (Greek, ed. Niese; Perseus Digital Library)."}]};

PERIOD_ANCHORS[2] = {"site": "summit", "status": "draft", shows:"Josephus says that the men of Masada killed over seven hundred women and children in the raid on Ein Gedi.", "claim": "Josephus calls the men who held Masada Sicarii and tells of their Passover raid on Ein Gedi, when the town's women and children who could not flee were killed.", "quote": "As for such as could not run away, being women and children, they slew of them above seven hundred. Afterward, when they had carried every thing out of their houses, and had seized upon all the fruits that were in a flourishing condition, they brought them into Masada.", "where": "Josephus, The Jewish War 4.402–405 (Whiston 4.7.2). Greek: «γύναιά τε καὶ παῖδας, ὑπὲρ ἑπτακοσίους ἀναιροῦσιν» (ed. Niese, Perseus). He names their leader as Eleazar, a descendant of Judas (7.253)."};

PERIOD_ANCHORS[8] = {"site": "summit", "status": "draft", shows:"Lamdan's line of 1927 is the one that became a slogan. An American archaeologist asks how such a story came to stand for a state, and an Arab writer calls it a doubtful tale that serves Israel's army and politicians.", "claim": "Masada as a modern symbol: the line of Yitzhak Lamdan's poem of 1927 that became a slogan.", "quote": "שֵׁנִית מַסָּדָה לֹא תִּפֹּל!", "rtl": true, "trans": "Masada shall not fall again!", "transNote": "Translation: Claude", "where": "Yitzhak Lamdan, מסדה: פואימה (1927), Project Ben-Yehuda (benyehuda.org/read/52947). Armoured Corps recruits were sworn in on Masada by torchlight (Israel Film Archive newsreel, 1962).", "also": [{"claim": "An archaeologist on how the rebels became a national symbol.", "quote": "how did the site of a reported mass suicide of a band of Jewish rebels who terrorized other Jews become a symbol of the modern State of Israel?", "where": "Jodi Magness, Ancient Jew Review, 26 September 2019; her book Masada: From Jewish Revolt to Modern Myth (2019). Nachman Ben-Yehuda (1995, 2002) and Yael Zerubavel (1995) studied the myth."}, {"claim": "A Palestinian writer on the symbol.", "quote": "وصارت هذه الرواية المطعون في صحتها تاريخيا؛ حتى من مؤرخين يهود معاصرين، رمزا مهما عند إسرائيل جيشا وساسة", "rtl": true, "trans": "This story, whose historical truth is challenged even by contemporary Jewish historians, became an important symbol for Israel, its army and its politicians.", "transNote": "AI translation (Grok)", "where": "Sari Samour, Al Jazeera (Arabic) blog, 26 December 2019."}], "more": ["Travellers in the 19th century recorded the Arabic name of the rock as al-Sabba (Sebbeh), as in Edward Lear's painting of 1858."]};

const SITES = [
  {id:"summit", at:[35.3536, 31.3156], side:"right", phases:[
    ...perPeriod(-100, 74, {name:"Masada", state:"active", blurb:"The fortress on the rock. Position: Wikipedia coordinates.", known:"consensus", basis:"Excavations; Josephus (to cite)."}),
    ...perPeriod(74, 640, {name:"Masada", state:"active", blurb:"Roman garrison, then a monastery.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(640, 2027, {name:"Masada (ruins)", state:"ruin", blurb:"The ruins on the summit.", known:"consensus", basis:"To cite."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:2027, name:"Masada"}
];

const EXTENTS = [];

const NAMES = [
  {form:"מצדה Metzada", lang:"Hebrew", when:"Ancient and today", anchor:"‘Fortress’ (to cite)."},
  {form:"Μασάδα Masada", lang:"Greek", when:"Josephus", anchor:"Josephus (to cite)."},
  {form:"السبة al-Sabba", lang:"Arabic", when:"Ottoman period", anchor:"19th-century travellers (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "masada", name: "Masada", title: "Masada through time",
  tri: [{t:"מצדה", lang:"he"}, {t:"مسعدة", lang:"ar"}, {t:"Masada"}],
  center: [35.3536, 31.3156], zoom: 15.0, start: 0.4,
  labelAt: [35.3536, 31.3140], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Masada · al-Sabba"
});
})();
