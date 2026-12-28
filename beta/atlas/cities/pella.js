// Pella / Ṭabaqat Faḥl: Pihilum of the Amarna letters, a Decapolis city in the Jordan Valley foothills, refuge of Jerusalem's
// Christians in the 66–70 war (Eusebius), the battle of Fahl (635), ruined by the earthquake of 749, a village and the Jordanian
// town of Tabaqat Fahl. Started 23 Dec 2026 (first lean pass, city pipeline; from the borders map). Removal stop: "c. 83 BCE"
// (Alexander Jannaeus destroys Pella because its people would not take up Jewish ways; Josephus). Positions approximate.
// No quotes from memory.
(function(){

const STOPS = [
  {name:"Bronze Age town", from:-1900, to:-1150, ruler:"Canaanite city-states; Egypt's empire", tint:"#c9b48a", note:"A walled town by a perennial spring; its ruler writes to Pharaoh in the Amarna letters as Pihilum (to anchor)."},
  {name:"Iron Age and Persian", from:-1150, to:-300, ruler:"Local kingdoms, Assyria, Babylon, then Persia", tint:"#cdb8a2", note:"Settlement goes on at a smaller scale (excavations, to anchor)."},
  {name:"Hellenistic Pella", from:-300, to:-83, ruler:"The Ptolemies, then the Seleucids", tint:"#d2c4a8", note:"The town takes the Macedonian name Pella (to anchor)."},
  {name:"c. 83 BCE", from:-83, to:-82, exact:true, ruler:"The Hasmoneans (Alexander Jannaeus)", tint:"#d8a898", note:"Josephus says Alexander Jannaeus utterly destroyed Pella because its people would not change their religious rites for those of the Jews. He does not say what became of them."},
  {name:"Decapolis city", from:-82, to:324, ruler:"Rome (from 63 BCE; the Decapolis)", tint:"#d2c4a8", note:"Pompey frees Pella from Hasmonean rule; it is one of the cities of the Decapolis, with a theatre and civic buildings (to anchor). In 66 Jewish rebels lay waste the country round Pella; Eusebius tells that Jerusalem's Christians moved to Pella before the city fell in 70."},
  {name:"Byzantine city", from:324, to:635, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A bishopric with several churches (excavations, to anchor)."},
  {name:"Fahl", from:635, to:749, ruler:"The caliphates", tint:"#cdb8a2", note:"In 635 the Arab army defeats the Byzantines at Fahl, opening the way to Damascus and Palestine (al-Balādhurī, to anchor). The town goes on under the Umayyads until the earthquake of 749 ruins it (to anchor)."},
  {name:"Village", from:749, to:1921, ruler:"The Abbasids, Fatimids, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A smaller village and a Mamluk mosque on the mound (excavations, to anchor)."},
  {name:"Ṭabaqat Faḥl", from:1921, to:2026, ruler:"The Emirate of Transjordan, then Jordan", tint:"#c8b9a8", note:"A village and later a small Jordanian town by the excavated site; the University of Sydney and Wooster excavations from 1979 (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[3] = {"site": "mound", "status": "draft", shows:"Josephus says that Pella was destroyed for refusing Jewish customs. The excavator found a town that ended in ruin at about that date.", "claim": "Josephus lists Pella among the towns Alexander Jannaeus held, and says it was utterly destroyed because its people would not take up Jewish religious rites. He does not say whether they were killed, driven out or left.", "quote": "which last they utterly destroyed, because its inhabitants would not bear to change their religious rites for those peculiar to the Jews", "where": "Josephus, Antiquities 13.15.4 (13.397), tr. W. Whiston (Project Gutenberg 2848, which misprints the name as ‘Pollo’; the Greek has Πέλλαν). Whiston follows the manuscripts that read ‘would not promise’ (οὐχ ὑποσχομένων); Niese's edition prints the text without ‘not’ (ὑποσχομένων, manuscript P and the Epitome), which would mean the people promised to change (Niese, vol. 3, 1892, p. 225).", "also": [{"quote": "But Alexander, when he had taken Pella, marched to Gerasa again", "where": "Josephus, The Jewish War 1.4.8 (1.104), tr. W. Whiston (Project Gutenberg 2850). Greek: «Ἀλέξανδρος δὲ Πέλλαν ἑλὼν» (Niese, vol. 6, p. 25)."}, {"claim": "The excavators find a destruction across the whole mound at about this date.", "quote": "came to a sudden and disastrous halt around 83/82 b.c., with a site-wide destruction, generally attributed to the Hasmonaean king Alexander Jannaeus.", "where": "Stephen Bourke (University of Sydney excavations), ‘New Light on Classical and Late Antique Pella’, ACOR Newsletter 26.1 (2014), p. 3. A ‘break in settlement thereafter’ follows (same page)."}], "more": ["Josephus gives no year; the excavators date the destruction about 83/82 BCE (Bourke 2014; McNicoll, Smith, Hennessy et al., BASOR 240, 1980; Tidmarsh, Pella in Jordan 3, 2024)."]};
PERIOD_ANCHORS[4] = {"site": "mound", "status": "draft", shows:"Eusebius tells of Jerusalem's Christians moving to Pella before the war, and Josephus of Jewish rebels laying the city waste in 66 CE. The excavator has found no building of that century on the main mound.", "claim": "Eusebius, writing in the early 4th century, tells that before the war of 66–70 the Christians of Jerusalem were told by a revelation to move to Pella. An arrival at Pella, not a removal of its own people. In 66 CE Jewish rebels, enraged by the killing of the Jews of Caesarea, laid waste Pella among other Syrian cities.", "quote": "But the people of the church in Jerusalem had been commanded by a revelation, vouchsafed to approved men there before the war, to leave the city and to dwell in a certain town of Perea called Pella.", "where": "Eusebius, Church History 3.5.3, tr. A. C. McGiffert (NPNF 2nd series vol. 1, CCEL).", "also": [{"quote": "they divided themselves into several parties, and laid waste the villages of the Syrians, and their neighboring cities, Philadelphia, and Sebonitis, and Gerasa, and Pella, and Scythopolis", "where": "Josephus, The Jewish War 2.18.1 (2.458), tr. W. Whiston (Project Gutenberg 2850)."}, {"claim": "An excavator notes what has not been found.", "quote": "over 30 years of excavation on the main mound have not uncovered a single structure of 1st century a.d. date.", "where": "Stephen Bourke, ACOR Newsletter 26.1 (2014), p. 4: odd, he adds, since this is when the Christians ‘supposedly sought refuge at Pella’."}], "more": ["Eusebius' Greek: «Πέλλαν αὐτὴν ὀνομάζουσιν» (ed. E. Schwartz, GCS 9.1, 1903, p. 196). Epiphanius (Panarion 29.7, 30.2) repeats the story later.", "Doubting the flight: S. G. F. Brandon (1951), Gerd Lüdemann (1980), Georg Strecker (1958), Jozef Verheyden (1988, 1990), who holds that Epiphanius depends on Eusebius. Accepting a historical core: Sidney Sowers (1970), Marcel Simon (1972), Ray Pritz (1981, 1988), Richard Bauckham (1990), Jürgen Wehnert (1991), P. H. R. van Houwelingen (2003); Jonathan Bourgel (2010) sees a pragmatic move agreed with the Romans. As summarised by van Houwelingen, Westminster Theological Journal 65 (2003), pp. 181–200."]};

const SITES = [
  {id:"mound", at:[35.6170, 32.4510], side:"right", phases:[
    ...perPeriod(-1900, 749, {name:"Pella", state:"active", blurb:"The main mound and the civic centre by the spring. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(749, 2027, {name:"Ṭabaqat Faḥl", state:"active", blurb:"The village on the mound, later the town. Position approximate.", known:"consensus", basis:"To cite."})
  ]}
];

const CITY_NAMES = [
  {from:-1900, to:-300, name:"Pihil"},
  {from:-300, to:635, name:"Pella"},
  {from:635, to:2027, name:"Fahl"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Pihilum", lang:"Akkadian (Amarna letters)", when:"14th century BCE", anchor:"To cite."},
  {form:"Πέλλα Pella", lang:"Greek", when:"Hellenistic to Byzantine", anchor:"To cite."},
  {form:"طبقة فحل Ṭabaqat Faḥl", lang:"Arabic", when:"Islamic period to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "pella", name: "Pella", title: "Pella and Ṭabaqat Faḥl through time",
  tri: [{t:"פלה", lang:"he"}, {t:"طبقة فحل", lang:"ar"}, {t:"Pella"}],
  center: [35.6170, 32.4510], zoom: 14.6, start: 0.3,
  labelAt: [35.6170, 32.4495], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Pihilum · Pella · Fahl"
});
})();
