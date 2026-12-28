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
  {name:"c. 331 BCE", from:-332, to:-331, exact:true, ruler:"Alexander the Great", tint:"#d8a898", note:"After Alexander's conquest the Samarians rise and kill his governor; Later writers say Alexander punished them and gave the city to Macedonian settlers. Whether its people were driven out, and how many, no ancient text says; the papyri and dead of a cave in Wadi ed-Daliyeh are often linked to these events by scholars."},
  {name:"Hellenistic city", from:-331, to:-108, ruler:"The Ptolemies, then the Seleucids", tint:"#d2c4a8", note:"A Macedonian city with round towers on the hill (excavations, to anchor)."},
  {name:"c. 108–107 BCE", from:-108, to:-107, exact:true, ruler:"The Hasmoneans", tint:"#d8a898", note:"John Hyrcanus' sons besiege and destroy Samaria; Josephus says its people were enslaved."},
  {name:"Sebaste", from:-107, to:324, ruler:"The Hasmoneans, then Rome and Herod", tint:"#d2c4a8", note:"Pompey and Gabinius restore the town; Herod rebuilds it on a grand scale as Sebaste, in honour of Augustus, with a temple of Augustus and a colonnaded street (Josephus, to anchor). A Roman city for three centuries."},
  {name:"Byzantine", from:324, to:636, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"Christians venerate here the tomb of John the Baptist; churches mark it and the place of his head (pilgrims, to anchor)."},
  {name:"Early Islamic", from:636, to:1099, ruler:"The caliphates", tint:"#cdb8a2", note:"Sabastiya is a small town of the district of Nablus (geographers, to anchor)."},
  {name:"Crusader", from:1099, to:1187, ruler:"The Crusader Kingdom of Jerusalem", tint:"#e5c686", note:"The Crusaders make Sebaste a bishopric and build a great cathedral of St John over the tomb (to anchor)."},
  {name:"Village of Nabi Yahya", from:1187, to:1917, ruler:"The Ayyubids, the Mamluks, then the Ottoman Empire", tint:"#c9d4b0", note:"After Saladin's conquest in 1187 the cathedral becomes the mosque of Nabi Yahya, the prophet John (to anchor); what became of the Frankish townspeople is still being researched. Sabastiya is a village of the Nablus hills."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Harvard (1908–10) and the Joint Expedition (1931–35) excavate the hill (to anchor). Village Statistics of 1945 give its population (to anchor)."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed 1950; contested)", tint:"#c8b9a8", note:"Sabastiya lies in the Jordanian-ruled West Bank."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. In 1974–75 the Gush Emunim movement tries again and again to settle at the old railway station near Sebastia; a compromise in December 1975 moves them to an army camp, later Kedumim. The village and the ancient hill fall in different Oslo areas, and the control and development of the archaeological site are disputed. In 2026 UNESCO lists it as a World Heritage site in danger, over Israel's objection. The terms used for this rule are contested. Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[1] = {"site": "acropolis", "status": "draft", shows:"Sargon II of Assyria claims the capture of Samaria in two inscriptions. One counts 27,290 people carried off, the other 47,280.", "claim": "Sargon II of Assyria says he took Samaria, carried off its people as booty, settled them in Assyria and brought in people from other conquered lands. The number on his Nimrud prism is partly broken.", "quote": "I foug[ht] them [and] counted [as] booty 47,280 people, together with [their] chariots", "where": "Sargon II, Nimrud Prism, col. iv lines 30–33: RINAP 2, Sargon II 074 (Oracc, Q006555). The first part of the number is restored: the signs read ‘[20?]+27 LIM 2 ME 80’, so 47,280 is a proposal (Naʾaman 2000), and the edition notes that the parallel he cites is itself wholly restored. The same passage: he settled ‘the remainder of them in Assyria’ (iv 35–36) and brought ‘people from the lands that I had conquered’.", "more": ["The Bible tells the fall in 2 Kings 17:6 and 17:24 (deportation to Halah, Habor and the cities of the Medes; people brought from Babylon, Cuthah and elsewhere); scholarship has no firm date for the sources of this book, and suggested dates range widely. Who took the city, Shalmaneser V or Sargon II, and how many of the land's people stayed, are debated (holders to name)."], "also": [{"claim": "Sargon's Great Display Inscription at Khorsabad gives a different number and says the rest were left at their work.", "quote": "I surrounded (and) conquered the city Samaria. I carried off as booty 27,290 of its inhabitants, conscripted fifty chariots from among them, and allowed the remainder to practice their (normal) occupations.", "where": "Sargon II, Great Display Inscription, lines 23–24: RINAP 2, Sargon II 007 (Oracc, Q006488). Copies differ: 27,290, 27,280 and perhaps 24,280; the translation of ‘their (normal) occupations’ is uncertain (Dalley, Cogan and Aster read it differently)."}]};
PERIOD_ANCHORS[5] = {"site": "acropolis", "status": "draft", shows:"Josephus tells it twice: in one book the city is demolished and its people enslaved, in the other its ruins are washed away by streams.", "claim": "John Hyrcanus' sons besieged Samaria until famine set in, took it, destroyed it and enslaved its people, as Josephus tells.", "quote": "and when they had taken the city, they demolished it, and made slaves of its inhabitants.", "where": "Josephus, The Jewish War 1.65, tr. W. Whiston (1.2.7). The Greek: «καὶ τὴν πόλιν ἑλόντες αὐτήν τε κατασκάπτουσιν καὶ τοὺς ἐνοικοῦντας ἐξηνδραποδίσαντο» (Niese; Perseus).", "more": ["The year is usually put at about 108–107 BCE (to anchor). The archaeology of the destruction is still being researched."], "also": [{"claim": "Josephus' longer account, in the Antiquities, says nothing of enslavement.", "quote": "he demolished it entirely, and brought rivulets to it to drown it, for he dug such hollows as might let the water run under it; nay, he took away the very marks that there had ever been such a city there.", "where": "Josephus, Antiquities 13.281, tr. W. Whiston. The Aramaic Megillat Taʿanit (25 Marḥeshvan) marks the day ‘the wall of Samaria was captured’."}]};

PERIOD_ANCHORS[3] = {"site": "acropolis", "status": "draft", shows:"Curtius Rufus, writing more than three centuries later, tells of the governor burned alive and the guilty handed over. Jerome, later still, adds that Alexander gave the city to Macedonian settlers.", "claim": "The Roman historian Curtius Rufus (1st century CE): the Samaritans burned Alexander's governor alive, and Alexander punished those responsible.", "quote": "Oneravit hunc dolorem nuntius mortis Andromachi, quem praefecerat Syriae: vivum Samaritae cremaverant. Ad cuius interitum vindicandum, quanta maxime celeritate potuit, contendit, advenientique sunt traditi tanti sceleris auctores.", "trans": "News of the death of Andromachus, whom he had set over Syria, added to this grief: the Samaritans had burned him alive. To avenge his death he hurried with all the speed he could, and on his arrival the authors of so great a crime were handed over to him.", "transNote": "AI translation (Grok)", "where": "Quintus Curtius Rufus, Histories of Alexander 4.8.10 (Latin, LacusCurtius).", "also": [{"claim": "Jerome's Latin version of Eusebius' Chronicle (4th century CE): the city was handed to Macedonian settlers.", "quote": "Therefore when he returned from Egypt Alexander punished the Samaritans severely, and handed over their city for the Macedonians to settle in.", "where": "Jerome, Chronicle, Olympiad 112.1, English tr. after Fotheringham (attalus.org); the Latin not seen here."}], "more": ["Neither text says the whole population was driven out. The papyri and skeletons of Wadi ed-Daliyeh, a cave north of Jericho, belong to well-off Samarians at the end of the Persian period (Jan Dušek, Religions 11, 2020); linking them to a flight from Alexander is a scholars' reading."]};

PERIOD_ANCHORS[10] = {"site": "village", "status": "draft", shows:"Saladin's secretary says that the town surrendered and that its church became a mosque again.", "claim": "Saladin's secretary, ʿImād al-Dīn, on the taking of Sebaste in 1187: it surrendered, its church's treasures were taken, and the shrine became a mosque again. He says nothing of the Franks' fate there.", "quote": "ووصل إلى (سمسطية) فتسلمها. وتعجل مغنمها. ووجد مشهد (زكريا) عليه السلام قد اتخذه القسوس كنيسة … وأعاده مشهدا، ورده مسجدا. ووضع فيه من بره بالإسلام منبرا", "rtl": true, "trans": "He reached Samasṭiya [Sebaste] and received its surrender, and was quick to take its spoils. He found that the priests had made the shrine of Zechariah, peace be upon him, into a church … and he made it a shrine again, returned it to being a mosque, and set a minbar in it.", "transNote": "AI translation (Grok)", "where": "ʿImād al-Dīn al-Iṣfahānī, al-Fatḥ al-qussī fī l-fatḥ al-qudsī (ed. 2004), p. 57; the commander was Ḥusām al-Dīn Muḥammad b. ʿUmar b. Lājīn.", "more": ["What became of the bishop and the Frankish townspeople is still being researched (Ibn al-Athīr, Abū Shāma, Ernoul: wording not seen). At nearby Nablus, ʿImād al-Dīn says, the Franks surrendered on terms and went out safely."]};

PERIOD_ANCHORS[13] = {"site": "acropolis", "status": "draft", shows:"Rabin says that the army camp given to the settlers in 1975 was not meant to become a settlement. One of the settlers calls it the first in Samaria. Fifty years on, Israeli and Palestinian officials each claim the ancient site's story.", "claim": "The Gush Emunim settlers' attempts at the old Sebastia railway station end, in December 1975, in a compromise. Prime Minister Yitzhak Rabin, the same week:", "quote": "The arrangement, as published, did indeed result in the transference of a group of people to a military camp which is under military authority … this does not involve any undertaking that the camp should become a settlement.", "where": "Yitzhak Rabin, interview on Israel Army Radio, 9 December 1975 (Israel Ministry of Foreign Affairs, gov.il).", "also": [{"claim": "One of the settlers, Rabbi Menachem Felix, looking back.", "quote": "הועברנו למחנה קדום, מערבית לשכם, וקראנו למקום קדומים. זה היה היישוב הראשון בשומרון.", "rtl": true, "trans": "We were moved to the Kadum camp, west of Nablus, and called the place Kedumim. It was the first settlement in Samaria.", "transNote": "AI translation (Grok)", "where": "Menachem Felix, interview in Giluy Daʿat, 21 August 2019."}, {"claim": "The site in 2023: Israel's cabinet funds work on the ancient city. The head of the Shomron Regional Council, Yossi Dagan:", "quote": "זוהי החלטה היסטורית, שעתידה לשנות אחת ולתמיד את פני שומרון העתיקה", "rtl": true, "trans": "This is a historic decision that will change the face of ancient Samaria once and for all.", "transNote": "AI translation (Grok)", "where": "Arutz 7, 7 May 2023 (inn.co.il)."}, {"claim": "Sebastia's mayor, Mohammad Azem, as reported by the Palestinian news agency.", "quote": "Azem stressed that the violations by the Israeli occupation forces and settlers aim to Judaize and seize the archaeological area", "where": "WAFA, 24 May 2023 (english.wafa.ps)."}, {"claim": "In July 2026 UNESCO puts Sebastia on the World Heritage List and the List in Danger, on Palestine's nomination. Israel's foreign ministry:", "quote": "Any discussion of Sebastia must recognize, explicitly, the ancient Jewish presence and connection to this land. Yet the Palestinian submission deliberately ignores this historic fact.", "where": "Nina Ben-Ami, Israel Ministry of Foreign Affairs, as reported by JNS, 24 July 2026."}], "more": ["Palestine's Minister of Tourism and Antiquities, Hani al-Hayek, called the listing ‘a triumph for Palestinian national identity’ (WAFA, 17 October 2026). Palestinian statements of 1974–75 in their own words are still being researched; JTA (9 December 1975) reports demonstrations in Nablus against the compromise."]};

const SITES = [
  {id:"acropolis", at:[35.1890, 32.2766], side:"left", phases:[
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
