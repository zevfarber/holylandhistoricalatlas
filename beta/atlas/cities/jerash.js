// Gerasa / Jerash: Hellenistic Antioch on the Chrysorhoas, a Decapolis city with one of the best preserved Roman street plans,
// Byzantine churches, an Umayyad town ruined by the earthquake of 749, a Crusader-era fort, and Jerash refounded by Circassian
// settlers in 1878; Jordanian city; Jerash (Gaza) camp of 1968. Started 23 Dec 2026 (first lean pass, city pipeline; from
// the borders map). No removal stop: the Jews of Gerasa who chose to leave in 66 CE were escorted to its borders (on the
// card; brief asks whether it counts); the Circassians are arrivals. Positions approximate.
(function(){

const STOPS = [
  {name:"Early settlement", from:-2500, to:-300, ruler:"Local peoples, then Ammon and the empires", tint:"#c9b48a", note:"Bronze and Iron Age remains lie under the later city (excavations, to anchor)."},
  {name:"Antioch on the Chrysorhoas", from:-300, to:-63, ruler:"The Ptolemies, the Seleucids, then the Hasmoneans", tint:"#d2c4a8", note:"A Hellenistic town named Antioch on the Golden River; Alexander Jannaeus takes it (Josephus, to anchor)."},
  {name:"Decapolis city", from:-63, to:324, ruler:"Rome (the Decapolis, then the province of Arabia from 106)", tint:"#d2c4a8", note:"Under Rome Gerasa grows into a great city with an oval plaza, colonnaded streets, temples of Zeus and Artemis, theatres and Hadrian's arch of 129 CE (inscriptions, to anchor). When the Jewish war breaks out in 66, Josephus says the Gerasenes harmed none of the Jews living among them and escorted those who wished to leave to their borders."},
  {name:"Byzantine city", from:324, to:635, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A bishopric with more than a dozen churches, many with dated mosaics (inscriptions, to anchor)."},
  {name:"Umayyad Jarash", from:635, to:749, ruler:"The caliphates", tint:"#cdb8a2", note:"The town goes on with a congregational mosque and shops until the earthquake of 749 ruins much of it (excavations, to anchor)."},
  {name:"Ruins and fort", from:749, to:1878, ruler:"The Abbasids, Fatimids, Seljuks, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A smaller settlement; a fort in the temple of Artemis is taken and destroyed by Baldwin II of Jerusalem in the 1120s (William of Tyre, to anchor). Later the city lies in ruins; Seetzen recognises it in 1806 (to anchor)."},
  {name:"Circassian town", from:1878, to:1921, ruler:"The Ottoman Empire", tint:"#c9d4b0", note:"In 1878 Circassian refugees from the Russian conquest of the Caucasus are settled by the Ottomans on the east bank of the stream, beside the ruins (to anchor)."},
  {name:"Jordanian town", from:1921, to:2026, ruler:"The Emirate of Transjordan, then Jordan", tint:"#c8b9a8", note:"Jerash grows as a market town and district seat; excavations and restorations from the 1920s; the Jerash Festival from 1981 (to anchor). Jerash camp, ‘Gaza camp’, is set up in 1968 for refugees from Gaza after the war of 1967 (to anchor). Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[2] = {"site": "city", "status": "draft", "claim": "When the Jewish revolt broke out in 66 CE and many cities turned on their Jews, the people of Gerasa harmed none of the Jews living among them, and escorted to their borders those who wished to leave, as Josephus tells.", "quote": "As for the Gerasans, they did no harm to those that abode with them; and for those who had a mind to go away, they conducted them as far as their borders reached.", "where": "Josephus, The Jewish War 2.18.5 (2.480), tr. W. Whiston (Project Gutenberg 2850)."};

const SITES = [
  {id:"city", at:[35.8910, 32.2780], side:"left", phases:[
    ...perPeriod(-2500, 749, {name:"Gerasa", state:"active", blurb:"The ancient city west of the stream. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(749, 2027, {name:"Ruins of Gerasa", state:"ruin", blurb:"The excavated city. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"town", at:[35.8990, 32.2800], side:"right", phases:[
    ...perPeriod(1878, 2027, {name:"Jerash (town)", state:"active", blurb:"Town east of the stream, from 1878. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-2500, to:635, name:"Gerasa"},
  {from:635, to:2027, name:"Jerash"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Ἀντιόχεια ἡ πρὸς τῷ Χρυσορόᾳ", lang:"Greek", when:"Hellenistic", anchor:"‘Antioch on the Golden River’, inscriptions (to cite)."},
  {form:"Γέρασα Gerasa", lang:"Greek", when:"Roman and Byzantine", anchor:"To cite."},
  {form:"جرش Jarash", lang:"Arabic", when:"Islamic period to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "jerash", name: "Jerash", title: "Gerasa and Jerash through time",
  tri: [{t:"ג'רש", lang:"he"}, {t:"جرش", lang:"ar"}, {t:"Jerash"}],
  center: [35.894, 32.279], zoom: 14.4, start: 0.4,
  labelAt: [35.8910, 32.2765], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Antioch on the Chrysorhoas · Gerasa · Jerash"
});
})();
