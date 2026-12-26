// Byblos / Jubayl: Gubla of the Bronze Age and the Amarna letters, Egypt's partner in the cedar trade, Ahiram's sarcophagus
// with an early Phoenician alphabetic inscription, Greek Byblos, Crusader Gibelet of the Embriaco lords, an Ottoman and
// Lebanese town. Started 23 Dec 2026 (first lean pass, city pipeline; from the borders map). No removal stop yet: brief
// byblos asks 1104, 1187/1197 and 1289 (did Franks or Muslims leave?), and the Lebanese civil war. Positions approximate.
(function(){

const STOPS = [
  {name:"Gubla", from:-3000, to:-1550, ruler:"Its own kings, close to Egypt", tint:"#c9b48a", note:"One of the oldest towns of the coast, with temples to the Lady of Gubla and the obelisks; it trades cedar to Egypt from the Old Kingdom on (excavations, to anchor)."},
  {name:"Rib-Hadda's city", from:-1550, to:-1150, ruler:"Egypt's empire, then the Hittite and Amorite wars", tint:"#d8c49c", note:"Rib-Hadda, king of Gubla, writes more than sixty letters to Pharaoh in the Amarna archive, pleading for help against his neighbours (to anchor)."},
  {name:"Phoenician Byblos", from:-1150, to:-332, ruler:"Its own kings, then Assyria, Babylon and Persia", tint:"#cba3b3", note:"The sarcophagus of King Ahiram bears one of the earliest inscriptions in the Phoenician alphabet (to anchor). The Greeks call the city Byblos, and papyrus, passing through it, ‘byblos’ (to anchor)."},
  {name:"Greek and Roman Byblos", from:-332, to:636, ruler:"Alexander and the Hellenistic kingdoms, Rome, then Byzantium", tint:"#d2c4a8", note:"A Roman city with a theatre and colonnades; Philo of Byblos writes on Phoenician history in the 2nd century CE (to anchor)."},
  {name:"Jubayl", from:636, to:1104, ruler:"The caliphates and the Fatimids", tint:"#cdb8a2", note:"Jubayl is a small port town (geographers, to anchor)."},
  {name:"Gibelet", from:1104, to:1289, ruler:"The County of Tripoli (the Embriaco lords), with Ayyubid rule 1187–1197", tint:"#e5c686", note:"Crusaders and Genoese ships take Jubayl in 1104; the Genoese Embriaco family rules it as Gibelet and builds the castle (to anchor). Saladin takes it in 1187 and the Franks regain it in 1197 (to anchor). What became of each town's people at these changes is still being researched."},
  {name:"Mamluk and Ottoman town", from:1289, to:1918, ruler:"The Mamluks, then the Ottoman Empire", tint:"#c9d4b0", note:"The Mamluks take Jubayl in 1289 (to anchor). A small town of Maronite Christians and Shiʿi and Sunni Muslims under the Ottomans (to anchor)."},
  {name:"Lebanese town", from:1918, to:2026, ruler:"French rule, then Lebanon (from 1943)", tint:"#c8b9a8", note:"Maurice Dunand excavates the old city from 1924 (to anchor). Byblos becomes a UNESCO World Heritage Site in 1984 (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[5] = {"site": "tell", "status": "draft", "claim": "The Egyptian historian al-Maqrīzī (15th century), in his history of the Fatimids, lists Jubayl among the coastal towns the Franks took after Tripoli; he gives no terms.", "quote": "ثم ملكوا جبيل، ومدينة عكّا، وأفامية، وسرمين من أعمال حلب؛ وبيروت، وصيدا، وبانياس، وحصن الأثارب", "rtl": true, "trans": "Then they took Jubayl, and the city of Acre, Apamea, and Sarmin in the district of Aleppo; and Beirut, Sidon, Banyas and the fortress of al-Athārib.", "transNote": "AI translation (Claude), not yet checked against the edition", "where": "al-Maqrīzī, Ittiʿāẓ al-ḥunafāʾ, vol. 3, ed. Muḥammad Ḥilmī, in his summary closing the reign of the caliph al-Mustaʿlī (d. 495 AH / 1101), which runs on to later Frankish conquests (al-Maktaba al-Shāmila, book 176, p. 723). Written about three centuries later.", "more": ["Whether Jubayl's Muslims could stay or had to leave in 1104, under what terms, is still being researched: Ibn al-Qalānisī, Ibn al-Athīr, Albert of Aachen and the Genoese Caffaro are the sources to read (wording not seen)."]};

const SITES = [
  {id:"tell", at:[35.6465, 34.1198], side:"left", phases:[
    ...perPeriod(-3000, 1104, {name:"Byblos", state:"active", blurb:"The ancient city by the harbour; the Temple of the Obelisks lies just south-east of the castle (OpenStreetMap way 569014077).", known:"consensus", basis:"Excavations (to cite); positions from OpenStreetMap."}),
    ...perPeriod(1104, 2027, {name:"Byblos (castle and ruins)", state:"ruin", blurb:"Crusader castle (OpenStreetMap relation 8211779) and the excavated city.", known:"consensus", basis:"Position from OpenStreetMap; to cite."})
  ]},
  {id:"town", at:[35.6490, 34.1230], side:"right", phases:[
    ...perPeriod(1104, 2027, {name:"Jubayl (town)", state:"active", blurb:"The medieval and modern town. Position approximate.", known:"consensus", basis:"To cite."})
  ]}
];

const CITY_NAMES = [
  {from:-3000, to:-1150, name:"Gubla"},
  {from:-1150, to:636, name:"Byblos"},
  {from:636, to:2027, name:"Jubayl"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Gubla", lang:"Akkadian (Amarna letters)", when:"14th century BCE", anchor:"To cite."},
  {form:"גבל Gebal", lang:"Phoenician / Hebrew", when:"Iron Age", anchor:"Ezekiel 27:9 (to cite)."},
  {form:"Βύβλος Byblos", lang:"Greek", when:"From the Iron Age", anchor:"To cite."},
  {form:"جبيل Jubayl", lang:"Arabic", when:"Islamic period to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "byblos", name: "Byblos", title: "Byblos and Jubayl through time",
  tri: [{t:"גבל", lang:"he"}, {t:"جبيل", lang:"ar"}, {t:"Byblos"}],
  center: [35.6470, 34.1210], zoom: 14.8, start: 0.3,
  labelAt: [35.6461, 34.1185], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Gubla · Gebal · Byblos · Jubayl"
});
})();
