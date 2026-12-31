// Magdala / Tarichaeae / al-Majdal / Migdal: town on the west shore of the Sea of Galilee, north of Tiberias.
// Hellenistic–Roman fishing town (Josephus' Tarichaeae, widely identified with Magdala); 67 CE Roman capture (event stop; captives on the card);
// Mary Magdalene's town in Christian tradition; Arab village al-Majdal (1948: own exact stop, bare frame); moshava Migdal from 1910;
// excavations from 2009 (synagogue). Started 29 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Hellenistic and Roman town", from:-150, to:67, ruler:"The Hellenistic kingdoms, the Hasmoneans, Herod and his sons, then Rome", tint:"#d2c4a8", note:"A town of fishermen and fish-salting on the lake shore, with a harbour and, in the 1st century CE, a synagogue (excavations, to anchor). Most scholars identify it with Tarichaeae, the town Josephus describes (to anchor). In the Gospels Mary Magdalene, ‘Mary called Magdalene’, is named after a place Magdala (Luke 8:2; to anchor)."},
  {name:"67 CE: Roman capture", from:67, to:68, exact:true, ruler:"Rome (the Jewish revolt)", tint:"#d6c2a0", note:"In the Jewish revolt Vespasian and Titus take Tarichaeae, after a battle on the lake (Josephus, Jewish War 3). By Josephus' account 6,700 die in the town and on the lake; of the newcomers who had gathered there, 1,200 old and weak are killed at Tiberias, 6,000 young men sent to Nero at the Isthmus, and some 30,400 sold."},
  {name:"Roman and Byzantine", from:68, to:640, ruler:"Rome, then Byzantium", tint:"#d2c4a8", note:"The town goes on on a smaller scale (excavations, to anchor). Christian pilgrims visit Magdala as Mary Magdalene's home (to anchor)."},
  {name:"al-Majdal", from:640, to:1948, ruler:"The caliphates, the Crusaders, Ayyubids, Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"A small Arab village, al-Majdal, on the site (travellers and surveys, to anchor). About 360 people in 1945 (Village Statistics, to anchor). Jewish Migdal is founded to its north in 1910 (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, at the end of the British Mandate, then the State of Israel", tint:"#d6c2a0", note:"In 1948 the people of al-Majdal are no longer there. When and how they left is told differently; nothing more is shown until each side is anchored in its own words."},
  {name:"Migdal and the excavations", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The village site lies in ruins by the shore; Migdal grows to the north (to anchor). Excavations from 2009 uncover the 1st-century synagogue with the ‘Magdala stone’, and a pilgrim centre is built (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "magdala", "status": "draft", "claim": "In 67 CE, after a battle on the lake, Vespasian takes Tarichaeae. By Josephus' account the newcomers who had gathered there, not the townspeople, are led to Tiberias: 1,200 old and weak are killed, 6,000 young men are sent to Nero, and some 30,400 are sold.", shows:"Josephus' own Greek, written in Rome a few years after the war by a former rebel commander in Galilee who went over to the Romans. His figures are his own, and no other ancient source gives them.", "quote": "καὶ Οὐεσπασιανὸς ἐπελθὼν ἵστησι πάντας ἐν τῷ σταδίῳ, καὶ γηραιοὺς μὲν ἅμα τοῖς ἀχρήστοις διακοσίους ἐπὶ χιλίοις ὄντας ἀνελεῖν ἐκέλευσεν, τῶν δὲ νέων ἐπιλέξας τοὺς ἰσχυροτάτους ἑξακισχιλίους ἔπεμψεν εἰς τὸν ἰσθμὸν Νέρωνι, καὶ τὸ λοιπὸν πλῆθος εἰς τρισμυρίους καὶ τετρακοσίους ὄντας πιπράσκει χωρὶς τῶν Ἀγρίππᾳ χαρισθέντων·", "trans": "And Vespasian came and stood them all in the stadium, and ordered the old men, together with those of no use, twelve hundred in number, to be killed; and choosing the strongest of the young men, six thousand, he sent them to Nero at the Isthmus, and the rest of the crowd, some thirty thousand four hundred, he sold, apart from those given to Agrippa;", "transNote": "AI translation (Claude)", "where": "Josephus, Jewish War 3.539–540 (Greek text of the Perseus Digital Library, read). Before this he says 6,700 died in the town and the lake battle (3.531); that Vespasian sat in judgement at Tarichaeae ‘separating the incomers from the people of the place’, since the incomers were thought to have started the war (3.532); and that they were given an ‘ambiguous’ promise of safety to leave by the road to Tiberias, where they were shut in the city (3.537–538). The town fell on ‘the eighth of the month Gorpiaios’ (3.542). The stadium is at Tiberias.", "more": ["The identification of Tarichaeae with Magdala, its holders and those who doubt it, is still being researched."]};
const SITES = [
  {id:"magdala", at:[35.5150, 32.8247], side:"left", phases:[
    ...perPeriod(-150, 640, {name:"Magdala (Tarichaeae?)", state:"active", blurb:"The ancient town by the shore. Position approximate (excavation site).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(640, 1948, {name:"al-Majdal", state:"active", blurb:"The Arab village on the site. Position approximate.", known:"consensus", basis:"Village Statistics 1945 (to cite)."}),
    ...perPeriod(1948, 1949, {name:"al-Majdal", state:"active", blurb:"The village in 1948. Position approximate.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"Magdala (excavations)", state:"ruin", blurb:"The excavated site and the village ruins. Position approximate.", known:"general", basis:"General knowledge."})
  ]},
  {id:"migdal", at:[35.5085, 32.8364], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Migdal", state:"active", blurb:"Jewish village founded 1910. Position: OpenStreetMap relation 1387371.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-150, to:640, name:"Magdala"},
  {from:640, to:1949, name:"al-Majdal"},
  {from:1949, to:2027, name:"Magdala / Migdal"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Μαγδαλά Magdala", lang:"Greek", when:"Gospels (Magdalene)", anchor:"To cite."},
  {form:"Ταριχέαι Tarichaeae", lang:"Greek", when:"Josephus; identification with Magdala widely held", anchor:"To cite."},
  {form:"מגדל Migdal", lang:"Hebrew", when:"Rabbinic Migdal Nunayya (identification debated); modern Migdal", anchor:"To cite."},
  {form:"المجدل al-Majdal", lang:"Arabic", when:"Medieval to 1948", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "magdala", name: "Magdala", title: "Magdala through time",
  tri: [{t:"מגדל", lang:"he"}, {t:"المجدل", lang:"ar"}, {t:"Magdala"}],
  center: [35.512, 32.830], zoom: 13.6, start: 0.3,
  labelAt: [35.5150, 32.8280], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Magdala · Tarichaeae · al-Majdal · Migdal"
});
})();
