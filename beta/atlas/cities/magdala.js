// Magdala / Tarichaeae / al-Majdal / Migdal: town on the west shore of the Sea of Galilee, north of Tiberias.
// Hellenistic–Roman fishing town (Josephus' Tarichaeae, widely identified with Magdala); 67 CE Roman capture (event stop; captives on the card);
// Mary Magdalene's town in Christian tradition; Arab village al-Majdal (1948: own exact stop, bare frame); moshava Migdal from 1910;
// excavations from 2009 (synagogue). Started 29 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Hellenistic and Roman town", from:-150, to:67, ruler:"The Hellenistic kingdoms, the Hasmoneans, Herod and his sons, then Rome", tint:"#d2c4a8", note:"A town of fishermen and fish-salting on the lake shore, with a harbour and, in the 1st century CE, a synagogue (excavations, to anchor). Many scholars identify it with Tarichaeae, the town Josephus describes; others place Tarichaeae south of Tiberias (see the card). In the Gospels Mary Magdalene, ‘Mary called Magdalene’, is named after a place Magdala (Luke 8:2; to anchor)."},
  {name:"67 CE: Roman capture", from:67, to:68, exact:true, ruler:"Rome (the Jewish revolt)", tint:"#d6c2a0", note:"In the Jewish revolt Vespasian and Titus take Tarichaeae, after a battle on the lake (Josephus, Jewish War 3). By Josephus' account 6,700 die in the town and on the lake; of the newcomers who had gathered there, 1,200 old and weak are killed at Tiberias, 6,000 young men sent to Nero at the Isthmus, and some 30,400 sold."},
  {name:"Roman and Byzantine", from:68, to:640, ruler:"Rome, then Byzantium", tint:"#d2c4a8", note:"The town goes on on a smaller scale (excavations, to anchor). Christian pilgrims visit Magdala as Mary Magdalene's home (to anchor)."},
  {name:"al-Majdal", from:640, to:1948, ruler:"The caliphates, the Crusaders, Ayyubids, Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"A small Arab village, al-Majdal, on the site (travellers and surveys, to anchor). About 360 people in 1945 (Village Statistics, to anchor). Jewish Migdal is founded to its north in 1910 (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, at the end of the British Mandate, then the State of Israel", tint:"#d6c2a0", note:"In 1948 the people of al-Majdal are no longer there. Each side's own account of when and how they left is being gathered; nothing more is shown until every side is anchored."},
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

PERIOD_ANCHORS[1] = {"site": "magdala", "status": "draft", "claim": "In 67 CE Titus takes Tarichaeae for his father Vespasian, and the Romans win a battle on the lake. By Josephus' account the incomers who had gathered there are then sent along the road to Tiberias and shut in the city: 1,200 old and weak are killed, 6,000 young men are sent to Nero, and some 30,400 are sold.", shows:"Josephus' own Greek. He had commanded the rebels in Galilee before going over to the Romans, and the figures are his.", "quote": "καὶ Οὐεσπασιανὸς ἐπελθὼν ἵστησι πάντας ἐν τῷ σταδίῳ, καὶ γηραιοὺς μὲν ἅμα τοῖς ἀχρήστοις διακοσίους ἐπὶ χιλίοις ὄντας ἀνελεῖν ἐκέλευσεν, τῶν δὲ νέων ἐπιλέξας τοὺς ἰσχυροτάτους ἑξακισχιλίους ἔπεμψεν εἰς τὸν ἰσθμὸν Νέρωνι, καὶ τὸ λοιπὸν πλῆθος εἰς τρισμυρίους καὶ τετρακοσίους ὄντας πιπράσκει χωρὶς τῶν Ἀγρίππᾳ χαρισθέντων·", "trans": "And Vespasian came and stood them all in the stadium, and ordered the old men, together with those of no use, twelve hundred in number, to be killed; and choosing the strongest of the young men, six thousand, he sent them to Nero at the Isthmus, and the rest of the crowd, some thirty thousand four hundred, he sold, apart from those given to Agrippa;", "transNote": "AI translation (Claude)", "where": "Josephus, Jewish War 3.539–540 (Greek text of the Perseus Digital Library, read; the same in Niese's edition, vol. 6, 1894, p. 345). Before this he says 6,700 died in the town and the lake battle (3.531); that Vespasian sat in judgement at Tarichaeae ‘separating the incomers from the people of the place’, since the incomers were thought to have started the war (3.532); and that they were given an ‘ambiguous’ promise of safety to leave by the road to Tiberias, where they were shut in the city (3.537–538). He dates their capture to ‘the eighth of the month Gorpiaios’ (3.542; the editor Niese marks the passage as faulty). The stadium is, from the context of 3.538–539, at Tiberias. During the taking of the town (3.498–502) Josephus also tells of killing in the city, of incomers and of townspeople who did not fight, until Titus, ‘pitying the locals’, stopped it.", "more": ["Suetonius (Titus 4.3) also mentions the taking of Tarichaeae; his wording not checked here."]};
PERIOD_ANCHORS[0] = {"site": "magdala", "status": "draft", "claim": "Ancient writers place Tarichaeae on the Sea of Galilee: Josephus thirty stadia from Tiberias and across the lake from Gamala, Pliny at its southern end. Which site it was is disputed.", shows:"The ancient texts on where Tarichaeae lay. None of them names Magdala; the identification with Magdala is a modern one.", "quote": "ab oriente Iuliade et Hippo, a meridie Tarichea, quo nomine aliqui et lacum appellant, ab occidente Tiberiade", "trans": "on the east by Julias and Hippos, on the south by Tarichea (by which name some also call the lake), on the west by Tiberias", "transNote": "AI translation (Claude)", "where": "Pliny the Elder, Natural History 5.71, on the lake (Latin text of Mayhoff, 1906, vol. 1, p. 391, Perseus Digital Library).", "also": [{"claim": "JOSEPHUS, LIFE 157.", "shows": "Josephus on the distance from Tiberias; he gives no direction.", "quote": "εἰς Ταριχέας ἀπερχομένου μου τῆς Τιβεριάδος ἀπεχούσας στάδια τριάκοντα", "trans": "as I was going to Tarichaeae, which is thirty stadia distant from Tiberias", "transNote": "AI translation (Claude)", "where": "Josephus, Life 157 (Greek text of Niese, Perseus Digital Library; printed page not seen). In the Jewish War (4.2) Gamala lies ‘opposite Tarichaeae, above the lake’."}], "more": ["Holders of Tarichaeae = Magdala (el-Mejdel): Charles Wilson (1877), as cited by Stefano De Luca and Uzi Leibner, who say the thirty stadia ‘exactly fits the site of el-Mejdel’ and call the identification ‘widely accepted’ (Journal of Roman Archaeology 32, 2019).", "Holders of a southern site: Edward Robinson put Tarichaea at Kerak, at the lake's southern end (Biblical Researches, vol. 3, 1841, p. 263), and took Mejdel for the Magdala of the Gospels (p. 278); Nikos Kokkinos (Palestine Exploration Quarterly 142, 2010) puts it 1–1.5 km north and north-west of Tel Bet Yerah.", "H. H. Kitchener (PEF Quarterly Statement 1878, pp. 165–166) put it north of Tiberias, at Kh. Kuneitriah and the plain beside it; that spot is not drawn here.", "Joan E. Taylor (Palestine Exploration Quarterly 146, 2014) argues that the name Magdala for this site continues a Byzantine identification."]};
const SITES = [
  {id:"magdala", at:[35.5150, 32.8247], side:"left", phases:[
    ...perPeriod(-150, 640, {name:"Magdala — Tarichaeae?", state:"active", blurb:"The ancient town by the shore, identified with Tarichaeae by many (see the card); a southern site is the other candidate. Position approximate (excavation site).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(640, 1948, {name:"al-Majdal", state:"active", blurb:"The Arab village on the site. Position approximate.", known:"consensus", basis:"Village Statistics 1945 (to cite)."}),
    ...perPeriod(1948, 1949, {name:"al-Majdal", state:"active", blurb:"The village in 1948. Position approximate.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"Magdala (excavations)", state:"ruin", blurb:"The excavated site and the village ruins. Position approximate.", known:"general", basis:"General knowledge."})
  ]},
  {id:"tarichaeae-south", at:[35.5660, 32.7260], side:"right", phases:[
    ...perPeriod(-150, 68, {name:"South of Tiberias — Tarichaeae?", state:"active", blurb:"The southern candidate for Tarichaeae: Kerak at the lake's south end (Edward Robinson, 1841), or 1–1.5 km north and north-west of Tel Bet Yerah (Nikos Kokkinos, 2010). Position approximate, from Kokkinos's description.", known:"consensus", basis:"Pliny, Natural History 5.71 (see the Magdala card)."})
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
