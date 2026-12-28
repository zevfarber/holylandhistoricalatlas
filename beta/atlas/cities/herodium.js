// Herodium / Herodion / Jabal al-Fureidis: city data for the shared beta atlas map. Started 17 Dec 2026 (first lean pass, city pipeline).
// Herod's palace-fortress on a cone-shaped hill south-east of Bethlehem. Hard items for Grok (brief herodium): the contested
// identification of Herod's tomb (Netzer 2007), and a removal check for 135 CE. Routine stops: herodium-routine (HELD for ChatGPT).
// Positions: summit from OpenStreetMap; the tomb and Lower Herodium placed by eye (approximate).
// No quotes from memory: PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Herod", from:-23, to:-4, ruler:"Herod the Great, king of Judea under Rome", tint:"#c5b1d8", note:"Herod builds a palace-fortress on an artificial cone-shaped hill, with a palace complex and a pool at its foot, begun about 23 BCE and in use by 15 BCE, on the spot where he once won a battle in his flight from Jerusalem. Josephus says he was buried here in 4 BCE. Where exactly the tomb is, is debated."},
  {name:"Early Roman", from:-4, to:66, ruler:"Archelaus, then Roman governors", tint:"#c5b1d8", note:"After Herod, Herodium is the seat of one of the districts (toparchies) of Judea."},
  {name:"First Revolt", from:66, to:72, ruler:"Jewish rebels, then Rome", tint:"#d8b4b4", note:"Rebels hold the fortress during the revolt against Rome; after the fall of Jerusalem the Roman legate Lucilius Bassus takes it, about 71 CE; whether there was fighting is debated."},
  {name:"Roman", from:72, to:132, ruler:"Rome (province of Judaea)", tint:"#c5b1d8", note:"A Roman garrison post."},
  {name:"Bar Kokhba revolt", from:132, to:136, ruler:"Shimon bar Kosiba (Bar Kokhba)", tint:"#d8b4b4", note:"Herodium is a base of Bar Kokhba's rebellion; tunnels are dug inside the hill. After the revolt is crushed in 135, Jews are killed, enslaved or driven from much of Judea. No source names Herodium in this; the hill stands empty until the Byzantine period."},
  {name:"Byzantine", from:136, to:700, ruler:"Rome, then the Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"In the Byzantine period monks and villagers settle at the foot of the hill; churches are built in Lower Herodium and on the summit."},
  {name:"Jabal al-Fureidis", from:700, to:1948, ruler:"The caliphates, Crusaders, Ayyubids, Mamluks, Ottomans, then the British Mandate", tint:"#cdb8a2", note:"The hill is a ruin known in Arabic as Jabal al-Fureidis, ‘the hill of the little paradise’; European travellers call it the Frank Mountain, a name traced back to the late 17th century. Whether anyone lived on the hill in these centuries is not known here."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed in 1950; contested)", tint:"#c8b9a8", note:"Excavations on the summit begin in 1962 under the Franciscan V. Corbo."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (military government, Area C from 1995; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. E. Netzer excavates from 1972 and announces Herod's tomb on the slope in 2007. Herodium is an Israeli national park; the Palestinian village of Jubbet adh-Dhib and the Israeli settlements of Nokdim and Tekoa lie near it. The terms used for this rule are contested."}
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

const PERIOD_ANCHORS = [
  {"site": "summit", "status": "draft", shows:"Josephus describes the hill that Herod had raised, with its ring of towers and the palaces below, and says that Herod was buried here. Josephus wrote about eighty years after Herod's death.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", "claim": "Herod built Herodium on a breast-shaped hill raised by hand, sixty stadia from Jerusalem, ringed its top with round towers and built more palaces at its foot. He named it after himself.", "quote": "τὸν δὲ μαστοειδῆ κολωνὸν ὄντα χειροποίητον … στρογγύλοις μὲν γὰρ τὴν ἄκραν πύργοις περιέσχεν … κατεσκεύασεν δὲ καὶ περὶ τὰς ῥίζας ἄλλα βασίλεια", "rtl": "", "trans": "An artificial rounded hill … The crest he crowned with a ring of round towers … Around the base … other palaces", "transNote": "H. St. J. Thackeray's Loeb translation, as excerpted by an AI research assistant; to check", "where": "Josephus, Jewish War 1.419–421, Loeb Josephus II (LCL 203), pp. 198–199. War 1.265 (pp. 124–125): ‘called it after his own name Herodion’ (Ἡρώδειόν τε ἐκάλεσεν ἀπὸ ἑαυτοῦ), at the place of his victory in his flight.", "also": [{checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Antiquities, 28 Dec 2026.", "quote": "καὶ πόλιν περὶ αὐτὸ Ἡρωδίαν προσαγορεύσας", "rtl": "", "trans": "and founded a city round it, which he called Herodia", "transNote": "R. Marcus (1943); Loeb page to check", "where": "Josephus, Antiquities 14.360; 14.359 puts it ‘sixty stades from the city’."}, {"quote": "σταδίους δ᾽ ἐκομίσθη τὸ σῶμα διακοσίους εἰς Ἡρώδειον, ὅπου κατὰ τὰς ἐντολὰς ἐτάφη.", "rtl": "", "trans": "The body was thus conveyed for a distance of two hundred furlongs to Herodion, where, in accordance with the directions of the deceased, it was interred.", "transNote": "H. St. J. Thackeray (Loeb, 1927)", "where": "Josephus, Jewish War 1.673 (Loeb 203, pp. 320–321), at Herod's death in 4 BCE. Some manuscripts read ‘seventy’ furlongs (Niese). Antiquities 17.199 has the same burial ‘by his own order’. Josephus does not describe the tomb or say where on the site it was."}], "more": ["Herod's tomb, two views. E. Netzer, Y. Kalman, R. Porath and R. Chachy-Laureys (Journal of Roman Archaeology 23, 2010, pp. 87, 93) identify the mausoleum found on the north-east slope in 2007 as Herod's, and a deliberately smashed reddish limestone sarcophagus as his own: ‘Since no inscription has been found … this, together with the condition in which it was found, leads us to attribute the reddish sarcophagus to Herod.’", "J. Patrich and B. Arubas (Palestine Exploration Quarterly 147, 2015, pp. 299–315) argue that the mausoleum, built by Herod, ‘did not serve as his eternal resting place’: its moderate size, no fitting gateway or assembly space, the stairway to the summit overlying its garden pool, and an axis unrelated to the rest of Greater Herodium. In 2014 they wrote: ‘The tomb has not been uncovered so far; the mausoleum is not Herod's!’ D. M. Jacobson (PEQ 139, 2007) raised early doubts and suggested a family tomb (as cited by Patrich and Arubas; his own words not yet seen).", "When: Netzer (Herodium: An Archaeological Guide, p. 8) gives probably 23–20 BCE for the building; D. R. Schwartz (Herodium I, pp. 3–4, 10 n. 11) puts Josephus' foundation notice between 25/24 and 22 BCE; Palestine's UNESCO tentative-list entry (2026) gives 23–15 BCE. Herod hosted Agrippa here in 15 BCE (Ant. 16.13), so it was in use by then.", "Whether Josephus' §419 describes one Herodium or two (one facing Arabia) is debated (Schwartz, pp. 6–9)."], "alt": ""},
  {"site": "summit", "status": "draft", shows:"Pliny lists Herodium as one of Judaea's districts, with a well-known town of the same name.", "claim": "In the 1st century CE Herodium was the seat of one of the districts (toparchies) into which Judaea was divided.", "quote": "reliqua Iudaea dividitur in toparchias decem quo dicemus ordine: […] Herodium cum oppido inlustri eiusdem nominis.", "rtl": "", "trans": "The rest of Judaea is divided into ten toparchies in the order we shall give […] Herodium with the notable town of the same name.", "transNote": "AI translation (ChatGPT)", "where": "Pliny the Elder, Natural History 5.70. Josephus' list (War 3.54–55, Loeb pp. 592–593) also has ‘Idumaea, Engaddi, Herodion and Jericho’; he counts eleven districts, Pliny ten.", "more": ["Neither list says when the districts were set up; the stop's start at 4 BCE is Herod's death, not a date for the arrangement."], "alt": ""},
  {"site": "summit", "status": "draft", shows:"Josephus says that the Roman commander Bassus took Herodium and the people holding it. Josephus gives neither the year nor the terms.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", "claim": "After the fall of Jerusalem the Roman legate Lucilius Bassus took control of the fortress of Herodium and those holding it, about 71 CE.", "quote": "τὸ μὲν ἐν τῷ Ἡρωδείῳ φρούριον προσηγάγετο μετὰ τῶν ἐχόντων", "rtl": "", "trans": "He brought the fortress at Herodium under his control together with those who held it.", "transNote": "AI translation (ChatGPT)", "where": "Josephus, Jewish War 7.163 (subject: Lucilius Bassus). Josephus gives no year and no terms.", "more": ["Surrender or fight? Netzer (Guide, p. 9) reads a surrender without battle; Schwartz (Herodium I, pp. 5–6) points to weapons found as possible evidence of fighting."], "alt": ""},
  null,
  {"site": "summit", "status": "draft", shows:"A lease found in a desert cave says that it was written in the camp at Herodium, so Bar Kokhba's administration was at work here.", "claim": "In the second year of Bar Kokhba's revolt a land lease was written ‘in the camp’ at Herodis (Herodium).", "quote": "במחנה שיושב בהרודיס", "rtl": "rtl", "trans": "In the camp which is located in Herodium", "transNote": "B. Z. Wacholder's translation, as given by an AI research assistant; to check", "where": "Papyrus Murabbaʿat 24E, line 3, from the caves of Wadi Murabbaʿat; ed. J. T. Milik, DJD II (1961), p. 131 (the edition itself not yet seen); text as given by Wacholder (p. 177) and Porat et al., Israel Numismatic Journal 17, p. 98 n. 1. Dated by ‘Simon ben Kosiba’, year two.", "more": ["The tunnels inside the hill, cut from Herod's cisterns, allowed sorties; Netzer and Arzi, Qadmoniot 18 (1985), 33–38; Netzer, Guide, pp. 42–43.", "Corbo found 837 Bar Kokhba coins on the summit, 822 of them in one hoard (Porat et al., p. 98 n. 2).", "After the revolt: no source names Herodium. Cassius Dio (69.14.1–2, Loeb 176, pp. 449–451) says fifty outposts and 985 villages of Judaea were razed and ‘nearly the whole of Judaea was made desolate’; Eusebius (Ecclesiastical History 4.6.3, citing Aristo of Pella) says Hadrian barred the whole nation from ‘the district round Jerusalem’. Whether that zone reached Herodium, about 12 km south, is not said. The site lies empty until the Byzantine period (excavations of Corbo, Netzer, Porat).", "No mass removal at Herodium is recorded in any other period either: in 71 CE Josephus says only that Lucilius Bassus took the fortress ‘with its garrison’ (War 7.163)."], "alt": ""},
  {"site": "lower", "status": "draft", shows:"A prayer to Christ and Saint Michael, set in the floor of one of the churches below the hill.", "claim": "In the Byzantine period three churches stood at Lower Herodium. A mosaic in the Northern Church opens with a prayer to Christ and Saint Michael.", "quote": "Κ(ύρι)ε ʼΥ(ησοῦ)ς Χ(ριστὸ)ς κὲ ἅγιε Μηχαήλ", "rtl": "", "trans": "O Lord Jesus Christ and Saint Michael", "transNote": "L. Di Segni's translation, via P. Nowakowski", "where": "Mosaic inscription, Northern Church, Lower Herodium; ed. L. Di Segni in Christian Archaeology in the Holy Land (1990), 177–190 (not yet seen); SEG 37.1489, 40.1470; text via P. Nowakowski, pp. 245–246 n. 32.", "more": ["Netzer (Guide, pp. 44–45) dates the three churches from the later 5th to the later 6th century; a small chapel, probably of a monastery, stood on the summit (p. 17)."], "alt": ""},
  {"site": "summit", "status": "draft", shows:"Edward Robinson gives both 19th-century names: the Frank Mountain for Europeans, Jebel Fureidis for Arabs.", "claim": "In the 19th century the hill was known to the Arabs as Jebel Fureidis and to Europeans as the Frank Mountain.", "quote": "south-east from Bethlehem, is seen the Frank mountain, so called; known among the Arabs as Jebel Fureidis.", "rtl": "", "trans": "", "where": "Edward Robinson, Physical Geography of the Holy Land (1865), p. 40.", "more": ["The name: Robinson (Biblical Researches II, 1841, p. 172 nn. 2–5) traces the name ‘Frank Mountain’ back to C. Le Brun's Voyage (late 17th century), and separately reports Felix Fabri's tale (1483) of Franks holding out on the hill, which he takes as legend (Fabri's wording not yet seen).", "Whether anyone lived on the hill between c. 700 and 1948, and how old the Arabic name is, is not known here."], "alt": ""},
  null,
  {"site": "summit", "status": "draft", "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Herodium_tower_walls_2022.jpg?width=960", find:true, "caption": "The tower walls of Herod's summit palace, 2022.", "credit": "Middle East Minorities, CC BY 4.0, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:Herodium_tower_walls_2022.jpg"}, shows:"Ehud Netzer dates their own excavations here to 1972–2000. The photo shows the towers of Herod's palace on the summit.", "claim": "Ehud Netzer excavated Lower Herodium from 1972; the site is now Herodium National Park, run by the Israel Nature and Parks Authority.", "quote": "The excavations in Lower Herodium, under my direction, were conducted between the years 1972 and 2000.", "rtl": "", "trans": "", "where": "Ehud Netzer, The Architecture of Herod, the Great Builder (2006), ch. 8, p. 179.", "more": ["G. Foerster worked on the summit in 1969; Netzer's work paused after 1987 and resumed in 1997 (Guide, p. 47). The International Court of Justice's 2004 advisory opinion (§73) treats the West Bank as occupied territory; Israel disputes that term."], "alt": ""}
];

const SITES = [
  {id:"summit", at:[35.2418, 31.6656], side:"left", phases:[
    ...perPeriod(-23, 136, {name:"Herodium (fortress-palace)", state:"active", blurb:"The round palace-fortress inside the artificial cone.", known:"consensus", basis:"Josephus, War 1.419–421 and Ant. 15.323–325 (to quote); excavations of Corbo and Netzer."}),
    ...perPeriod(136, 700, {name:"Herodium (Byzantine chapel)", state:"active", blurb:"A small Byzantine church and monks' cells on the summit.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(700, 1967, {name:"Jabal al-Fureidis (ruin)", state:"ruin", blurb:"The ruined fortress on the cone.", known:"consensus", basis:"Survey of Western Palestine (to cite)."}),
    ...perPeriod(1967, 2027, {name:"Herodium National Park", state:"ruin", blurb:"Excavated ruins on the summit.", basis:"General knowledge."})
  ]},
  {id:"tomb", at:[35.24251, 31.66631], side:"right", phases:[
    ...perPeriod(-4, 2027, {name:"Herodium mausoleum — Herod's tomb? (contested)", state:"ruin", blurb:"A mausoleum on the north-east slope, found in 2007 and identified as Herod's by E. Netzer and his team; J. Patrich and B. Arubas argue it is not. See the Herod stop. Position: OpenStreetMap.", known:"consensus", basis:"Netzer et al., JRA 23 (2010); Patrich and Arubas, PEQ 147 (2015)."})
  ]},
  {id:"lower", at:[35.2405, 31.6680], side:"right", phases:[
    ...perPeriod(-23, 72, {name:"Lower Herodium (palace and pool)", state:"active", blurb:"Herod's palace complex and great pool at the foot of the hill. Position approximate.", known:"consensus", basis:"Netzer's excavations (to cite)."}),
    ...perPeriod(136, 700, {name:"Lower Herodium (Byzantine village)", state:"active", blurb:"A village with several churches.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(700, 2027, {name:"Lower Herodium (ruin)", state:"ruin", blurb:"Ruins at the foot of the hill.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-23, to:700, name:"Herodium"},
  {from:700, to:1967, name:"Jabal al-Fureidis"},
  {from:1967, to:2027, name:"Herodium · Jabal al-Fureidis"}
];

const EXTENTS = [
  {cls:"walled", from:-23, to:136, ring:oval(35.2418, 31.6656, 0.0008, 0.0007)}
];

const NAMES = [
  {form:"Ἡρώδειον Hērōdeion", lang:"Greek", when:"Herod and after", anchor:"Josephus (to quote)."},
  {form:"הרודיס Herodis", lang:"Hebrew", when:"Bar Kokhba", anchor:"Bar Kokhba-era documents from the Judean Desert (to quote)."},
  {form:"جبل الفريديس Jabal al-Fureidis", lang:"Arabic", when:"Later", anchor:"Survey of Western Palestine (to cite)."},
  {form:"הרודיון Herodion", lang:"Hebrew", when:"Modern", anchor:"The national park's name (general knowledge)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "herodium", name: "Herodium", title: "Herodium through time",
  tri: [{t:"הרודיון", lang:"he"}, {t:"جبل الفريديس", lang:"ar"}, {t:"Herodium"}],
  center: [35.2418, 31.6665], zoom: 15.2, start: 0.1,
  labelAt: [35.2400, 31.6700], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Herodium · Herodion · Jabal al-Fureidis"
});
})();
