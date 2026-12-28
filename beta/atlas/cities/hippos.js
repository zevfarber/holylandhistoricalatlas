// Hippos / Sussita: Hellenistic Antiochia Hippos on a saddle-backed hill east of the Sea of Galilee, a Decapolis city, a
// Byzantine bishopric with many churches, ended by the earthquake of 749; an Israeli army outpost (1949–67) above Kibbutz
// ʿEin Gev, near the Syrian line. Started 23 Dec 2026 (first lean pass, city pipeline; from the borders map). No removal stop:
// 66 CE killings and imprisonment of Hippos' Jews are on the Decapolis card (Josephus). Positions approximate.
(function(){

const STOPS = [
  {name:"Antiochia Hippos", from:-200, to:-63, ruler:"The Seleucids, then the Hasmoneans", tint:"#d2c4a8", note:"A Seleucid town, Antiochia ‘by Hippos’, on a hill shaped like a horse's back (excavations, to anchor); At some point the Hasmonean Jewish kings take it: Josephus says Pompey later freed it from the Jews, without saying who took it or when."},
  {name:"Decapolis city", from:-63, to:324, ruler:"Rome (the Decapolis), briefly Herod", tint:"#d2c4a8", note:"Pompey frees Hippos from the Jews; Augustus gives it to Herod, and after Herod's death it returns to the province of Syria (Josephus). A city with a forum, a basilica and a temple, rival of Jewish Tiberias across the lake. In 66 CE, Josephus says, Jewish bands raid the lands of Hippos, and Hippos and Gadara kill the boldest of their Jews and imprison the rest; after Tarichaeae in 67, men of Hippos are among the prisoners."},
  {name:"Byzantine city", from:324, to:636, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A bishopric with at least seven churches (excavations, to anchor)."},
  {name:"Early Islamic", from:636, to:749, ruler:"The caliphates", tint:"#cdb8a2", note:"The town goes on until the earthquake of 749 brings it down; it is never rebuilt (excavations, to anchor)."},
  {name:"Ruin of Qalʿat al-Ḥuṣn", from:749, to:1948, ruler:"The caliphates, Crusaders, Ayyubids, Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"The hill is a ruin, Qalʿat al-Ḥuṣn; Kibbutz ʿEin Gev is founded below it on the shore in 1937 (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, at the end of the British Mandate", tint:"#d6c2a0", note:"In the spring of 1948 the people of al-Nuqayb, the small Arab village on the shore just north of ʿEin Gev and below the hill (320 Arabs with ʿEin Gev's 420 Jews in one unit of the Village Statistics 1945, p. 72), leave their homes. Accounts differ on when (from the end of March to mid-May) and on how; nothing more is shown until each side is anchored in its own words."},
  {name:"Demilitarised zone", from:1949, to:1967, ruler:"Israel and Syria, armistice line", tint:"#b4c6e0", note:"Under the 1949 armistice the ʿEin Gev sector is part of the demilitarised zone. UN reports of 1951–52 describe villagers back in al-Nuqayb, clashes with Israeli police in April 1951, and women and children of the village who fled and were not returned (to anchor). By the village's own account, as retold, they stayed until June 1967. An Israeli army outpost holds the hill (to anchor)."},
  {name:"1967", from:1967, to:1968, exact:true, ruler:"War", tint:"#d6c2a0", note:"In June 1967 the remaining people of al-Nuqayb leave their village, by their own account as retold. Where they went, and how, is still being researched, and nothing more is shown until each side is anchored in its own words."},
  {name:"Dig and park", from:1968, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Excavations since 2000 (University of Haifa) uncover the city; a national park (to anchor). Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[1] = {"site": "hill", "status": "draft", shows:"Josephus names Hippos again and again: freed by Pompey, given to Syria after Herod, attacked by Jewish rebels, and then killing and jailing its own Jews.", "claim": "In 66 CE, as cities across Syria turned on their Jews, Hippos and Gadara killed the boldest and held the rest in custody, as Josephus tells.", "quote": "moreover, those of Hippos, and those of Gadara, did the like while they put to death the boldest of the Jews, but kept those of whom they were afraid in custody", "where": "Josephus, The Jewish War 2.18.5 (2.478), tr. W. Whiston (Project Gutenberg 2850), on the cities' attacks on their Jews in 66 CE after the killings at Caesarea and Scythopolis.", "also": [{checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", "claim": "The same passage in Josephus' Greek.", "quote": "Ἱππηνοί τε καὶ Γαδαρεῖς ὁμοίως τοὺς μὲν θρασυτέρους ἀπεσκευάσαντο, τοὺς δὲ φοβεροὺς διὰ φυλακῆς εἶχον", "where": "Josephus, Jewish War 2.478 (Greek, Perseus Digital Library, canonical-greekLit)."}, {checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", "claim": "Before 66: Pompey, in 63 BCE, frees Hippos from Jewish rule.", "quote": "ἠλευθέρωσεν δὲ ἀπʼ αὐτῶν καὶ τὰς ἐν τῇ μεσογείᾳ πόλεις, ὅσας μὴ φθάσαντες κατέσκαψαν, Ἵππον Σκυθόπολίν τε καὶ Πέλλαν…", "trans": "He also made other cities free from their dominion, that lay in the midst of the country, such, I mean, as they had not demolished before that time; Hippos, and Scythopolis, as also Pella…", "transNote": "Translation: William Whiston (1737)", "where": "Josephus, Jewish War 1.156 (Greek, Perseus Digital Library; Whiston 1.7.7). Also Antiquities 14.75."}, {checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", "claim": "Augustus gives Hippos to Herod (30 BCE); after Herod's death (4 BCE) it is cut off and added to Syria.", "quote": "τὰς γὰρ Ἑλληνίδας Γάζαν καὶ Γάδαρα καὶ Ἵππον ἀποτεμόμενος τῆς βασιλείας προσέθηκεν Συρίᾳ.", "trans": "but as to the Grecian cities, Gaza, and Gadara, and Hippos, he cut them off from the kingdom, and added them to Syria.", "transNote": "Translation: William Whiston (1737)", "where": "Josephus, Jewish War 2.97 (Greek, Perseus); the gift to Herod, War 1.396 and Antiquities 15.217."}, {checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", "claim": "The other side of 66 CE: just before, after the massacre of the Jews of Caesarea, Jewish bands attack the Syrian cities' lands, Hippos among them.", "quote": "ἔπειτα Γαδάροις καὶ Ἵππῳ καὶ τῇ Γαυλανίτιδι προσπεσόντες τὰ μὲν καταστρεψάμενοι, τὰ δʼ ὑποπρήσαντες…", "trans": "and after them Gadara, and Hippos; and falling upon Gaulonitis, some cities they destroyed there, and some they set on fire…", "transNote": "Translation: William Whiston (1737)", "where": "Josephus, Jewish War 2.459 (Greek, Perseus; Whiston 2.18.1)."}, {checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", "claim": "Captives on the card, not a removal: after the fall of Tarichaeae (67 CE), men of Hippos are among the prisoners. Josephus says Vespasian sold ‘the remaining multitude’ (3.540), then sets this group apart with ‘but’, without saying what was done with them.", "quote": "ὁ μέντοι γε ἄλλος ὄχλος Τραχωνῖται καὶ Γαυλανῖται καὶ Ἱππηνοὶ καὶ ἐκ τῆς Γαδαρίτιδος…", "trans": "but for the rest of the multitude, who were Trachonites, and Gaulanites, and of Hippos, and some of Gadara…", "transNote": "Translation: William Whiston (1737)", "where": "Josephus, Jewish War 3.542 (Greek, Perseus; Whiston 3.10.10)."}]};

const SITES = [
  {id:"hill", at:[35.6596, 32.7783], side:"left", phases:[
    ...perPeriod(-200, 749, {name:"Hippos", state:"active", blurb:"The city on the hill (OpenStreetMap outline of the site).", known:"consensus", basis:"Excavations (to cite); position from OpenStreetMap way 372451642."}),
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
