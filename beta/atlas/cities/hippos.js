// Hippos / Sussita: Hellenistic Antiochia Hippos on a saddle-backed hill east of the Sea of Galilee, a Decapolis city, a
// Byzantine bishopric with many churches, ended by the earthquake of 749; an Israeli army outpost (1949–67) above Kibbutz
// ʿEin Gev, near the Syrian line. Started 23 Dec 2026 (first lean pass, city pipeline; from the borders map). No removal stop:
// 66 CE killings and imprisonment of Hippos' Jews are on the Decapolis card (Josephus). Positions approximate.
(function(){

const STOPS = [
  {name:"Antiochia Hippos", from:-200, to:-63, ruler:"The Seleucids, then the Hasmoneans", tint:"#d2c4a8", note:"A Seleucid town, Antiochia ‘by Hippos’, on a hill shaped like a horse's back (excavations, to anchor); Alexander Jannaeus takes it (Josephus, to anchor)."},
  {name:"Decapolis city", from:-63, to:324, ruler:"Rome (the Decapolis), briefly Herod", tint:"#d2c4a8", note:"Pompey frees Hippos; Augustus gives it to Herod and after his death it returns to Syria (Josephus, to anchor). A city with a forum, a basilica and a temple, rival of Jewish Tiberias across the lake. In 66 CE, Josephus says, Hippos and Gadara killed the boldest of their Jews and imprisoned the rest."},
  {name:"Byzantine city", from:324, to:636, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A bishopric with at least seven churches (excavations, to anchor)."},
  {name:"Early Islamic", from:636, to:749, ruler:"The caliphates", tint:"#cdb8a2", note:"The town goes on until the earthquake of 749 brings it down; it is never rebuilt (excavations, to anchor)."},
  {name:"Ruin of Qalʿat al-Ḥuṣn", from:749, to:1949, ruler:"The caliphates, Crusaders, Ayyubids, Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"The hill is a ruin, Qalʿat al-Ḥuṣn; Kibbutz ʿEin Gev is founded below it on the shore in 1937 (to anchor)."},
  {name:"Outpost and dig", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"From 1949 to 1967 an Israeli army outpost holds the hill beside the demilitarised zone of the Syrian armistice line (to anchor). Excavations since 2000 (University of Haifa) uncover the city; a national park (to anchor). Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[1] = {"site": "hill", "status": "draft", "claim": "In 66 CE, as cities across Syria turned on their Jews, Hippos and Gadara killed the boldest and held the rest in custody, as Josephus tells.", "quote": "moreover, those of Hippos, and those of Gadara, did the like while they put to death the boldest of the Jews, but kept those of whom they were afraid in custody", "where": "Josephus, The Jewish War 2.18.5 (2.478), tr. W. Whiston (Project Gutenberg 2850), on the cities' attacks on their Jews in 66 CE after the killings at Caesarea and Scythopolis."};

const SITES = [
  {id:"hill", at:[35.6610, 32.7790], side:"left", phases:[
    ...perPeriod(-200, 749, {name:"Hippos", state:"active", blurb:"The city on the hill. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(749, 2027, {name:"Hippos / Sussita (ruins)", state:"ruin", blurb:"The ruined city. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"ein-gev", at:[35.6400, 32.7830], side:"right", phases:[
    ...perPeriod(1937, 2027, {name:"ʿEin Gev", state:"active", blurb:"Kibbutz founded 1937. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-200, to:749, name:"Hippos"},
  {from:749, to:2027, name:"Hippos (Sussita)"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Ἵππος Hippos", lang:"Greek", when:"Hellenistic to Byzantine", anchor:"‘Horse’ (to cite)."},
  {form:"סוסיתא Sussita", lang:"Aramaic / Hebrew", when:"Rabbinic texts; today", anchor:"‘Mare’ (to cite)."},
  {form:"قلعة الحصن Qalʿat al-Ḥuṣn", lang:"Arabic", when:"Islamic period", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "hippos", name: "Hippos", title: "Hippos and Sussita through time",
  tri: [{t:"סוסיתא", lang:"he"}, {t:"قلعة الحصن", lang:"ar"}, {t:"Hippos"}],
  center: [35.655, 32.780], zoom: 14.4, start: 0.3,
  labelAt: [35.6610, 32.7775], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Hippos · Sussita · Qalʿat al-Ḥuṣn"
});
})();
