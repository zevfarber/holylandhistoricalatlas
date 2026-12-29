// Arsuf / Apollonia: coastal town north of Jaffa. Persian and Hellenistic Arshuf/Apollonia, Roman Apollonia, Byzantine Sozousa,
// early Islamic Arsūf, Crusader Arsur (taken 1101: own removal stop; battle of 1191), Baybars' siege and razing 1265 (own stop),
// the shrine of Sidna ʿAli and the village al-Ḥaram, emptied 1948 (own stop, bare frame), Herzliya and the national park.
// Started 27 Dec 2026 (first lean pass, city pipeline). Claude research applied 29 Dec 2026: 1101, 1265, 1945 anchored; 1948 still a bare frame.
(function(){

const STOPS = [
  {name:"Arshuf / Apollonia", from:-500, to:-63, ruler:"Persia, then Alexander's successors, then the Hasmoneans", tint:"#d2c4a8", note:"A Phoenician harbour town of the Persian period on the cliff; its name may come from the god Resheph, and the Greeks call it Apollonia (excavations, to anchor). Josephus lists it among coastal towns of the Hasmonean kingdom (to anchor)."},
  {name:"Roman Apollonia", from:-63, to:324, ruler:"Rome", tint:"#d2c4a8", note:"Pompey's settlement of 63 BCE and Gabinius restore the coastal towns; Apollonia is a small Roman port town with a seaside villa (Josephus, excavations, to anchor)."},
  {name:"Sozousa", from:324, to:640, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A walled Byzantine town called Sozousa, with a church and glass and wine industries; Samaritans live here too (excavations, to anchor)."},
  {name:"Arsūf", from:640, to:1101, ruler:"The caliphates, then the Fatimids", tint:"#cdb8a2", note:"Arsūf is a fortified coastal town and a frontier post against Byzantine raids from the sea (geographers, to anchor). The holy man ʿAlī ibn ʿUlaym, buried nearby, dies here in 1081 (to anchor)."},
  {name:"1101", from:1101, to:1102, exact:true, event:true, ruler:"The Kingdom of Jerusalem (Baldwin I)", tint:"#d8a898", note:"In spring 1101 Baldwin I and a Genoese fleet besiege Arsūf by land and sea. On the third day its people surrender the town and leave for Ascalon with what they can carry, under the king's escort (Fulcher of Chartres, Albert of Aachen); the Damascus chronicler Ibn al-Qalānisī writes that the Franks took Arsūf by capitulation and drove its inhabitants out."},
  {name:"Arsur", from:1102, to:1265, ruler:"The Kingdom of Jerusalem, Saladin 1187–1191, then the Franks again", tint:"#e5c686", note:"A Frankish lordship with a castle by the sea; Saladin takes it in 1187, and Richard I wins a battle at Arsur in September 1191 (to anchor). In 1261 the Hospitallers take over the castle (to anchor)."},
  {name:"1265", from:1265, to:1266, exact:true, event:true, ruler:"The Mamluks (Baybars)", tint:"#d8a898", note:"Baybars besieges Arsur from the start of Jumādā II 663 (spring 1265); after weeks of siege the outer wall falls and the Franks in the castle ask for quarter and are led away captive. His biographer Ibn ʿAbd al-Ẓāhir writes that the towers were shared out among the emirs to pull down and the captives were set to demolish them, and that once Caesarea and Arsūf were razed, the castle of Qāqūn was rebuilt to shelter the country people. Frankish accounts of the terms are still being researched."},
  {name:"Ruins and Sidna ʿAli", from:1266, to:1948, ruler:"The Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"The town lies in ruins; a shrine and mosque grow at the tomb of ʿAlī ibn ʿUlaym, Sidna ʿAli, and the village of al-Ḥaram beside it (to anchor). Herzliya is founded nearby in 1924."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War", tint:"#d6c2a0", note:"The people of al-Ḥaram (Sidna ʿAli) leave or are driven out in 1948. Accounts differ; each side's own words are being gathered."},
  {name:"Herzliya and the park", from:1949, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"The Sidna ʿAli mosque still stands and is used for prayer; the Crusader castle and Roman villa are excavated and become Apollonia National Park, inside Herzliya (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[4] = {"site": "tel", "status": "draft", "claim": "In 1101 the people of Arsūf surrendered to Baldwin I on the third day of the siege and left for Ascalon with their goods.", shows:"A Frankish eyewitness, Fulcher of Chartres, Baldwin's chaplain, writing within a few years: the townspeople bargained, gave up the walls and left for Ascalon under escort. Albert of Aachen, writing in Europe from crusaders' reports, agrees; the Damascus chronicler Ibn al-Qalānisī, writing a generation later, calls it driving them out.", "quote": "Sed quum inhabitatores Sarraceni sentirent nullo modo a Christianis se posse defendi, prolocutione apud regem callide facta, die in tertia muros regi reddiderunt, pecuniam autem suam exeuntes detulerunt. Quos Ascalonem abeuntes rex conviari tristissimos fecit.", "trans": "But when the Saracen inhabitants realised that they could in no way defend themselves against the Christians, they shrewdly came to terms with the king and on the third day handed the walls over to him, but took their money with them as they went out. The king had them escorted, most sorrowful, as they went away to Ascalon.", "transNote": "AI translation (Claude)", "where": "Fulcher of Chartres, Historia Hierosolymitana II.8, in Recueil des historiens des croisades, Historiens occidentaux III (Paris 1866), p. 388 (archive.org).", "also": [{"claim": "ALBERT OF AACHEN.", "quote": "Rex quidem, suorum consilio, pepercit viris, pacifice eos prodire permittens cum omnibus quae collo deferre poterant; et usque in Ascalonam conductum eis sine respectu periculi largitus est.", "trans": "The king, on the advice of his men, spared them, letting them go out in peace with all they could carry on their necks, and granted them safe conduct as far as Ascalon without risk.", "transNote": "AI translation (Claude)", "where": "Albert of Aachen, Historia VII.54, RHC Occ. IV (1879), pp. 542–543."}, {"claim": "IBN AL-QALĀNISĪ OF DAMASCUS.", "quote": "In this year the Franks captured Haifa, on the sea coast, by assault, and Arsuf by capitulation, and they drove its inhabitants out of it.", "where": "Ibn al-Qalānisī, Dhayl taʾrīkh Dimashq, year 494 (1100–1101), in H. A. R. Gibb's translation, The Damascus Chronicle of the Crusades (London 1932), p. 51. The Arabic original was not read here."}], "more": ["Ibn al-Athīr's account (al-Kāmil, year 494) was not read here."]};
PERIOD_ANCHORS[6] = {"site": "tel", "status": "draft", "claim": "After taking Arsur in 1265, Baybars had its towers pulled down by his emirs and set the Frankish captives to demolish it.", shows:"Baybars' own secretary and biographer, Ibn ʿAbd al-Ẓāhir, writing in the sultan's lifetime as court history: the captives were 'thousands', and the razing was meant to leave the Franks nothing. No Frankish account of the terms has been read yet.", "quote": "وشرع السلطان في تقسيم أبراج أرسوف على الأمراء، وجعل هدمها دستورهم؛ ورسم بإحضار الأسارى لإخرابها", "rtl": true, "trans": "The sultan began to share out the towers of Arsūf among the emirs, and made pulling them down their charge; and he ordered the captives to be brought to lay it waste.", "transNote": "AI translation (Claude)", "where": "Ibn ʿAbd al-Ẓāhir, al-Rawḍ al-zāhir fī sīrat al-Malik al-Ẓāhir, chapter on the conquest of Arsūf (OpenITI digital text, page markers vol. 1 pp. 242–243 of the printed edition).", "also": [{"claim": "THE FALL AND THE CAPTIVES.", "quote": "والأسارى يؤتى بهم ألوف [بعد ألوف]", "rtl": true, "trans": "and the captives were brought, thousands [upon thousands]", "transNote": "AI translation (Claude)", "where": "Same work, p. 241 (printed pages per OpenITI): the Franks lay down their arms when given the sultan's banner as a pledge of quarter; the assault was on Monday 8 Rajab 663."}, {"claim": "AFTER THE RAZING.", "quote": "لما فتح السلطان قيسارية وأرسوف، وهدمهما احتاج الرعية إلى مكان يحفظهم، فرسم بعمارة قلعة قاقون", "rtl": true, "trans": "When the sultan had taken Caesarea and Arsūf and razed them, the country people needed a place to protect them, so he ordered the castle of Qāqūn to be built.", "transNote": "AI translation (Claude)", "where": "Same work, chapter on the building of the castle of Qāqūn (p. 274 per OpenITI)."}], "more": ["Frankish accounts (the Templar of Tyre in the Gestes des Chiprois; the continuations of William of Tyre) and al-Maqrīzī's al-Sulūk were not read here."]};
PERIOD_ANCHORS[7] = {"site": "sidna-ali", "status": "draft", "claim": "The Government of Palestine's figures of 1945 count 520 Arabs and 360 Jews at al-Ḥaram, with 8,065 dunams of land.", shows:"The Mandate government's own village table, published in 1945: one line for al-Ḥaram (Sidna ʿAli) in the Jaffa sub-district. Population figures are the government's estimates for the end of 1944.", "quote": "Haram, El  520  360  880  2,681  4,745  639  8,065", "where": "Government of Palestine, Village Statistics 1945, Jaffa Sub-District, Table I, p. 52 of the facsimile edited by Sami Hadawi (1970) (columns: Arabs, Jews, total population; Arab-owned, Jewish-owned, public land, total dunams)."};
const SITES = [
  {id:"tel", at:[34.8066, 32.1953], side:"left", phases:[
    ...perPeriod(-500, 1266, {name:"Apollonia / Arsuf", state:"active", blurb:"The town and, from the 12th century, the castle on the cliff. Position: OpenStreetMap way 685115758.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1266, 2027, {name:"Arsuf (ruins)", state:"ruin", blurb:"Position: OpenStreetMap way 685115758.", known:"consensus", basis:"Excavations (to cite)."})
  ]},
  {id:"sidna-ali", at:[34.8058, 32.1878], side:"right", phases:[
    ...perPeriod(1266, 1948, {name:"Sidna ʿAli / al-Ḥaram", state:"active", blurb:"Shrine, mosque and village. Position: OpenStreetMap relation 13435489 (mosque).", known:"general", basis:"To anchor."}),
    ...perPeriod(1948, 2027, {name:"Sidna ʿAli mosque", state:"active", blurb:"The mosque still stands; the village is gone. Position: OpenStreetMap relation 13435489.", known:"general", basis:"General knowledge."})
  ]},
  {id:"herzliya", at:[34.8440, 32.1660], side:"right", phases:[
    ...perPeriod(1924, 2027, {name:"Herzliya", state:"active", blurb:"Founded 1924. Position approximate.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-500, to:324, name:"Apollonia"},
  {from:324, to:640, name:"Sozousa"},
  {from:640, to:1102, name:"Arsūf"},
  {from:1102, to:1266, name:"Arsur"},
  {from:1266, to:1948, name:"Sidna ʿAli (Arsuf)"},
  {from:1948, to:2027, name:"Apollonia (Herzliya)"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Ἀπολλωνία Apollonia", lang:"Greek", when:"Hellenistic and Roman", anchor:"To cite."},
  {form:"Σώζουσα Sozousa", lang:"Greek", when:"Byzantine", anchor:"To cite."},
  {form:"أرسوف Arsūf", lang:"Arabic", when:"From the early Islamic period", anchor:"To cite."},
  {form:"Arsur", lang:"Latin / French", when:"Crusader period", anchor:"To cite."},
  {form:"ארסוף Arsuf", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "arsuf", name: "Arsuf", title: "Arsuf / Apollonia through time",
  tri: [{t:"ארסוף", lang:"he"}, {t:"أرسوف", lang:"ar"}, {t:"Arsuf"}],
  center: [34.812, 32.188], zoom: 14.2, start: 0.5,
  labelAt: [34.8066, 32.1975], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Arsuf · Apollonia · Arsur · ארסוף · أرسوف"
});
})();
