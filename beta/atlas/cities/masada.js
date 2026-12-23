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
PERIOD_ANCHORS[3] = {"site": "summit", "status": "draft", "claim": "Josephus, the only ancient account, tells that when the Romans were about to break in, the defenders killed their families and one another, 960 people, and that two women and five children who hid survived to tell it.", "quote": "Those others were nine hundred and sixty in number, the women and children being withal included in that computation.", "where": "Josephus, The Jewish War 7.9.1 (7.400–401), tr. W. Whiston (Project Gutenberg 2850). He dates it to ‘the fifteenth day of the month Xanthicus [Nisan]’; the year is not given there.", "more": ["Josephus was not at Masada; how far his account, and the speeches he gives Eleazar ben Yair, can be trusted is debated by scholars, and so is the year, 73 or 74 CE (holders and pages still being researched). The Roman siege works, the ring of camps and the ramp, still stand around the rock."]};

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
