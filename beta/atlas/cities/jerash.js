// Gerasa / Jerash: Hellenistic Antioch on the Chrysorhoas, a Decapolis city with one of the best preserved Roman street plans,
// Byzantine churches, an Umayyad town ruined by the earthquake of 749, a Crusader-era fort, and Jerash refounded by Circassian
// settlers in 1878; Jordanian city; Jerash (Gaza) camp of 1968. Started 23 Dec 2026 (first lean pass, city pipeline; from
// the borders map). No removal stop: the Jews of Gerasa who chose to leave in 66 CE were escorted to its borders (on the
// card; brief asks whether it counts); the Circassians are arrivals. Positions approximate.
(function(){

const STOPS = [
  {name:"Early settlement", from:-2500, to:-300, ruler:"Local peoples, then Ammon and the empires", tint:"#c9b48a", note:"Bronze and Iron Age remains lie under the later city (excavations, to anchor)."},
  {name:"Antioch on the Chrysorhoas", from:-300, to:-63, ruler:"The Ptolemies, the Seleucids, then the Hasmoneans", tint:"#d2c4a8", note:"A Hellenistic town named Antioch on the Golden River; about 83–80 BCE the Hasmonean king Alexander Jannaeus takes it after a siege (Josephus)."},
  {name:"Decapolis city", from:-63, to:324, ruler:"Rome (the Decapolis, then the province of Arabia from 106)", tint:"#d2c4a8", note:"Under Rome Gerasa grows into a great city with an oval plaza, colonnaded streets, temples of Zeus and Artemis, theatres and Hadrian's arch of 129 CE (inscriptions, to anchor). When the Jewish war breaks out in 66, Josephus says the Gerasenes harmed none of the Jews living among them and escorted those who wished to leave to their borders."},
  {name:"Byzantine city", from:324, to:635, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A bishopric with more than a dozen churches, many with dated mosaics (inscriptions, to anchor)."},
  {name:"Umayyad Jarash", from:635, to:749, ruler:"The caliphates", tint:"#cdb8a2", note:"The town goes on with a congregational mosque and shops until the earthquake of 749 ruins much of it (excavations, to anchor)."},
  {name:"Ruins and fort", from:749, to:1878, ruler:"The Abbasids, Fatimids, Seljuks, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A smaller settlement; William of Tyre tells that the city had long lain empty and that Baldwin II of Jerusalem took and pulled down a Damascene fort there in the 1120s; excavators place it in the temple of Artemis. Later the city lies in ruins; Seetzen recognises it in 1806 (to anchor)."},
  {name:"Circassian town", from:1878, to:1921, ruler:"The Ottoman Empire", tint:"#c9d4b0", note:"In 1878 Circassian refugees from the Russian conquest of the Caucasus are settled by the Ottomans on the east bank of the stream, beside the ruins, which peasants of the village of Suf and half-Bedouin partly farmed, as Baedeker's guide of 1876 says (to anchor)."},
  {name:"Jordanian town", from:1921, to:2026, ruler:"The Emirate of Transjordan, then Jordan", tint:"#c8b9a8", note:"Jerash grows as a market town and district seat; excavations and restorations from the 1920s; the Jerash Festival from 1981 (to anchor). In 1968 UNRWA sets up Jerash camp, ‘Gaza camp’, for 11,500 refugees and others displaced from the Gaza Strip by the war of 1967. Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "city", "status": "draft", shows:"Josephus says that Alexander Jannaeus built a triple wall around the garrison and took the place by force.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", "claim": "About 83–80 BCE the Hasmonean king Alexander Jannaeus takes Gerasa after a siege; Josephus says nothing of what became of its people.", "quote": "Ἀλέξανδρος δὲ Πέλλαν ἑλὼν ἐπὶ Γέρασαν ᾔει πάλιν τῶν Θεοδώρου κτημάτων γλιχόμενος, καὶ τρισὶ τοὺς φρουροὺς περιβόλοις ἀποτειχίσας διὰ μάχης τὸ χωρίον παραλαμβάνει.", "trans": "But Alexander, when he had taken Pella, marched to Gerasa again, out of the covetous desire he had of Theodorus's possessions; and when he had built a triple wall about the garrison, he took the place by force.", "where": "Josephus, The Jewish War 1.4.8 (1.104). Greek: Niese via Perseus; English: W. Whiston.", "more": ["The parallel in Antiquities 13.15.3 (13.393) names the place ‘Essa’ in the manuscripts; many read it as Gerasa. There Niese's Greek says he took the town ‘without fighting’ (ἀμαχὶ), where Whiston has ‘by fighting’."]};
PERIOD_ANCHORS[2] = {"site": "city", "status": "draft", shows:"Josephus says that the people of Gerasa did not harm their Jews and saw those who chose to leave safely to the border.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", "claim": "When the Jewish revolt broke out in 66 CE and many cities turned on their Jews, the people of Gerasa harmed none of the Jews who stayed among them, and escorted to their borders those who wished to leave, as Josephus tells. Some left; Josephus does not say how many, and the rest stayed.", "quote": "Γερασηνοί τε οὔτε εἰς τοὺς ἐμμείναντας ἐπλημμέλησαν καὶ τοὺς ἐξελθεῖν ἐθελήσαντας προέπεμψαν μέχρι τῶν ὅρων.", "trans": "As for the Gerasans, they did no harm to those that abode with them; and for those who had a mind to go away, they conducted them as far as their borders reached.", "where": "Josephus, The Jewish War 2.18.5 (2.480). Greek: Niese edition via Perseus (canonical-greekLit tlg0526.tlg004); English: W. Whiston.", "more": ["War 4.9.1 (4.487–488) tells that in 68 CE Vespasian sent Lucius Annius to a ‘Gerasa’, who killed a thousand young men, took their families captive and burned the houses. Most scholars hold that this was a place in Judaea, not Jerash: Khirbet Jurish near Tzur Hadassa (Ze'ev Safrai; Boaz Zissu 2007), Jurish in Samaria (Shalem 1940; Avi-Yonah 1976; Tsafrir 1994; Finkelstein 1997), Jarash near Hartuv (Isaiah Press 1951) or Gezer (Reland 1714; Schlatter 1913; Nestle; M. L. Fischer et al. 1996). H. St. J. Thackeray, in the Loeb translation, and John Kitto (1845) took it to be Jerash. So it has no stop here, for now."]};
PERIOD_ANCHORS[7] = {"site": "camp", "status": "draft", shows:"UNRWA dates the camp to 1968 and its people to the Gaza Strip. A Norwegian study explains why they are still counted as foreigners in Jordan.", "claim": "UNRWA describes how Jerash camp began.", "quote": "Jerash Camp was set up as an 'emergency' camp in 1968 for 11,500 Palestine Refugees and other people who were displaced from the Gaza Strip by the 1967 War. It is known locally as Gaza Camp.", "where": "UNRWA, ‘Jerash Camp’, unrwa.org/where-we-work/jordan/jerash-camp (page of 9 Jan 2026).", "more": ["Same page: ‘the original 1,500 tents were replaced with prefabricated shelters’; 2,000 shelters built 1968–71; 35,557 registered refugees as of April 2023, ‘most of them ‘ex-Gazans’’ (UNRWA notes that registration is not a count of those living there).", "Jordan's Department of Palestinian Affairs lists the camp: established 1968, 750 dunums (dpa.gov.jo).", "How and why people left the Gaza Strip in 1967 is told on the map's 1967 event (each side's words)."], "also": [{"claim": "A Norwegian study of the ex-Gazans in Jordan.", "quote": "There is no specific legislation pertaining to ex-Gazans’ status in Jordan as such; they remain classified as foreign Arabs but are recognized as permanent ‘temporary’ residents.", "where": "Fafo report 2019:34 (Kvittingen et al.), ‘Just getting by’: Ex-Gazans in Jerash and other refugee camps in Jordan, p. 19. The camp's people in their own words are still to come."}]};

PERIOD_ANCHORS[5] = {"site": "city", "status": "draft", shows:"William of Tyre says that the city had long been empty when the ruler of Damascus built a fort in its strongest part.", "claim": "William of Tyre tells that in the 1120s the city had long lain empty, that Ṭughtigin of Damascus had built a fort in its most defensible part, and that King Baldwin II took it, let its forty soldiers go unharmed, and had it pulled down.", "quote": "In hujus parte munitiore, quoniam reliqua civitas hostilitatis metu diu jacuerat desolata, castrum ex quadris et magnis lapidibus, cum multis sumptibus erigi sibi fecerat anno praeterito Doldequinus", "trans": "In its more fortified part, since the rest of the city had long lain desolate for fear of hostilities, Doldequinus [Ṭughtigin] had the year before built himself a fort of great squared stones at great expense.", "transNote": "AI translation (Grok)", "where": "William of Tyre, Historia rerum in partibus transmarinis gestarum XII.16 (Latin text, IntraText). He goes on: the forty men of the garrison were ‘allowed to depart unharmed’ under terms, and the fort was ‘destroyed completely’. That the fort stood in the temple of Artemis is the excavators' reading, not his."};

const SITES = [
  {id:"city", at:[35.8907, 32.2775], side:"left", phases:[
    ...perPeriod(-2500, 749, {name:"Gerasa", state:"active", blurb:"The ancient city west of the stream. Marker at the oval plaza (OpenStreetMap).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(749, 2027, {name:"Ruins of Gerasa", state:"ruin", blurb:"The excavated city. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"town", at:[35.8990, 32.2800], side:"right", phases:[
    ...perPeriod(1878, 2027, {name:"Jerash (town)", state:"active", blurb:"Town east of the stream, from 1878. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"camp", at:[35.8635, 32.2640], side:"left", phases:[
    ...perPeriod(1968, 2027, {name:"Jerash camp (Gaza camp)", state:"active", blurb:"UNRWA camp, 1968. Position: OpenStreetMap.", known:"general", basis:"UNRWA."})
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
