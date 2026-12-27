// Arsuf / Apollonia: coastal town north of Jaffa. Persian and Hellenistic Arshuf/Apollonia, Roman Apollonia, Byzantine Sozousa,
// early Islamic Arsūf, Crusader Arsur (taken 1101: own removal stop; battle of 1191), Baybars' siege and razing 1265 (own stop),
// the shrine of Sidna ʿAli and the village al-Ḥaram, emptied 1948 (own stop, bare frame), Herzliya and the national park.
// Started 27 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Arshuf / Apollonia", from:-500, to:-63, ruler:"Persia, then Alexander's successors, then the Hasmoneans", tint:"#d2c4a8", note:"A Phoenician harbour town of the Persian period on the cliff; its name may come from the god Resheph, and the Greeks call it Apollonia (excavations, to anchor). Josephus lists it among coastal towns of the Hasmonean kingdom (to anchor)."},
  {name:"Roman Apollonia", from:-63, to:324, ruler:"Rome", tint:"#d2c4a8", note:"Pompey's settlement of 63 BCE and Gabinius restore the coastal towns; Apollonia is a small Roman port town with a seaside villa (Josephus, excavations, to anchor)."},
  {name:"Sozousa", from:324, to:640, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A walled Byzantine town called Sozousa, with a church and glass and wine industries; Samaritans live here too (excavations, to anchor)."},
  {name:"Arsūf", from:640, to:1101, ruler:"The caliphates, then the Fatimids", tint:"#cdb8a2", note:"Arsūf is a fortified coastal town and a frontier post against Byzantine raids from the sea (geographers, to anchor). The holy man ʿAlī ibn ʿUlaym, buried nearby, dies here in 1081 (to anchor)."},
  {name:"1101", from:1101, to:1102, exact:true, event:true, ruler:"The Kingdom of Jerusalem (Baldwin I)", tint:"#d8a898", note:"In spring 1101 Baldwin I and a Genoese fleet besiege Arsūf; its people surrender and are allowed to leave for Ascalon (chroniclers, to anchor). Who wrote what and on what terms is still being researched."},
  {name:"Arsur", from:1102, to:1265, ruler:"The Kingdom of Jerusalem, Saladin 1187–1191, then the Franks again", tint:"#e5c686", note:"A Frankish lordship with a castle by the sea; Saladin takes it in 1187, and Richard I wins a battle at Arsur in September 1191 (to anchor). In 1261 the Hospitallers take over the castle (to anchor)."},
  {name:"1265", from:1265, to:1266, exact:true, event:true, ruler:"The Mamluks (Baybars)", tint:"#d8a898", note:"Baybars besieges Arsur in spring 1265; the castle surrenders, its garrison is taken captive, and the town and castle are razed so that the Franks cannot return (Mamluk chroniclers, to anchor). The terms and the numbers are still being researched."},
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
