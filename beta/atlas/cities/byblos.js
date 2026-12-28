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
  {name:"Gibelet", from:1104, to:1291, ruler:"The County of Tripoli (the Embriaco lords), with Ayyubid rule 1187–1197", tint:"#e5c686", note:"Crusaders and Genoese ships take Jubayl in 1104; the Genoese Embriaco family rules it as Gibelet and builds the castle (to anchor). Saladin takes it in 1187 and the Franks regain it in 1197 (to anchor). The Arab chroniclers say Jubayl surrendered in 1104 under a promise of safety that the Franks then broke; no source read says its people left."},
  {name:"Mamluk and Ottoman town", from:1291, to:1918, ruler:"The Mamluks, then the Ottoman Empire", tint:"#c9d4b0", note:"In 1289, after taking Tripoli, the sultan leaves Jubayl to its Frankish lord for a payment (al-Maqrīzī); it surrenders to the Mamluks in 1291 with the last coastal towns (Ibn Kathīr). A small town of Maronite Christians and Shiʿi and Sunni Muslims under the Ottomans (to anchor)."},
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

PERIOD_ANCHORS[5] = {"site": "tell", "status": "draft", shows:"Two Arab chroniclers say that the Franks promised the people safety and then tortured them for their money. A Latin chronicler speaks of a plan to drive the Muslims out, yet has the city handed over with its citizens in it.", "claim": "The Damascus chronicler Ibn al-Qalānisī, writing in the same century, says the Franks took Jubayl in 1104 under a promise of safety, then broke it and stripped its people of their wealth. He does not say that they left.", "quote": "ونزلوا على ثغر جبيل فقاتلوه وضايقوه وملكوه بالأمان، فلما حصل في ملكتهم غدروا بأهله، ولم يفوا بما بذلوه من الأمان، وصادروهم، واستنفذوا أحوالهم وأموالهم بالعقوبات وأنواع العذاب.", "rtl": true, "trans": "And they came down on the port of Jubayl, fought it and pressed it, and took it under safe-conduct. When it had come into their possession they betrayed its people, did not keep the safe-conduct they had granted, mulcted them, and extracted their goods and money by punishments and kinds of torture.", "transNote": "Arabic read by AI from the scan and translated by AI (Grok); not yet checked by a native reader.", "where": "Ibn al-Qalānisī, Dhayl taʾrīkh Dimashq, ed. H. F. Amedroz (Leiden 1908), p. 143, year 497 AH (1104).", "also": [{"claim": "Ibn al-Athīr tells the same: a safe-conduct, then broken.", "quote": "فلما رأى أهلها عجزهم عن الفرنج أخذوا أماناً وسلموا إليهم فلم تف الفرنج لهم بالأمان وأخذوا أموالهم واستنقذوها بالعقوبات وأنواع العذاب", "rtl": true, "trans": "When its people saw they could not withstand the Franks, they took a safe-conduct and surrendered to them; but the Franks did not keep the safe-conduct for them, and took their property, extracting it by punishments and kinds of torture.", "transNote": "Arabic read by AI from the scan and translated by AI (Grok); not yet checked by a native reader.", "where": "Ibn al-Athīr, al-Kāmil fī l-taʾrīkh, year 497 AH, ed. al-Qāḍī (Beirut), vol. 9, p. 72."}, {"claim": "Albert of Aachen, writing in the West, gives Count Raymond's aim.", "quote": "ut, civibus Sarracenis exterminatis, urbs Christianorum haberetur", "trans": "so that, the Saracen citizens being driven out (or destroyed), the city would be held by Christians", "transNote": "AI translation (Grok)", "where": "Albert of Aachen, Historia Ierosolimitana IX.26, RHC Occ. IV (1879), p. 605. He ends that the city was handed to Raymond ‘cum civibus suis’, with its citizens."}, {"quote": "ثم ملكوا جبيل، ومدينة عكّا، وأفامية، وسرمين من أعمال حلب؛ وبيروت، وصيدا، وبانياس، وحصن الأثارب", "rtl": true, "trans": "Then they took Jubayl, and the city of Acre, Apamea, and Sarmin in the district of Aleppo; and Beirut, Sidon, Banyas and the fortress of al-Athārib.", "transNote": "AI translation (Claude)", "claim": "al-Maqrīzī (15th century) only lists Jubayl among the Franks' later conquests, with no terms.", "where": "al-Maqrīzī, Ittiʿāẓ al-ḥunafāʾ, ed. Muḥammad Ḥilmī (Cairo 1973), vol. 3, p. 28 (al-Maktaba al-Shāmila, book 176, web page 723), in his summary of the reign of al-Mustaʿlī. His later line ‘they took Bāniyās and Jubayl under safe-conduct’ (vol. 3, p. 131) belongs to 1109, a second capture."}], "more": ["The Genoese annalist Caffaro says only that they took ‘Gibellum minorem’ by fighting and that the count gave a third of it to Genoa (Annali genovesi I, ed. Belgrano 1890, pp. 14, 120). In 1187 Jubayl's lord surrendered the castle to Saladin for his own release (Ibn al-Athīr, vol. 10, p. 152); in 1197 the Muslims handed it back (Gestes des Chiprois § 55). None of these says the townspeople left."]};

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
