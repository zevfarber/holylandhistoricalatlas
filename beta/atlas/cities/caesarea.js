// Caesarea / Qayṣariyya / Qisarya: Straton's Tower, Herod's port city, capital of Roman and Byzantine Palestine, a Crusader town,
// a village of Bosnian Muslims, and the national park and town of today. Started 11 Dec 2026 (first lean pass, automatic pipeline).
// Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/caesarea.md). Never fill quotes in from memory.
// The emptying of the village of Qisarya in 1948 gets its own stop (Zev, 10 Dec). It shows only a bare frame until each side's
// account is anchored: no unanchored or one-sided claim (Zev, 11 Dec).
(function(){

const STOPS = [
  {name:"Straton's Tower", from:-300, to:-30, ruler:"Sidon under the Ptolemies and Seleucids, then the Hasmoneans (c. 100 BCE), then Rome (63 BCE)", tint:"#b7c8c0", note:"A small harbour town, Straton's Tower, stands on the coast. Alexander Jannaeus takes it for the Hasmonean kingdom; Pompey makes it a free city under Rome."},
  {name:"Herod's city", from:-30, to:6, ruler:"Herod the Great, client king of Rome, then his son Archelaus", tint:"#c5b1d8", note:"Augustus gives the town to Herod, who rebuilds it as Caesarea, in Augustus' honour, with a great artificial harbour, Sebastos, a temple to Rome and Augustus, a theatre and a palace on the sea."},
  {name:"Roman capital", from:6, to:66, ruler:"Rome (seat of the governors of Judaea, later Syria Palaestina)", tint:"#c5b1d8", note:"Caesarea is the seat of the Roman governors. Pontius Pilate is one of them. Riots between Jews and Greeks here in 66 CE open the Jewish revolt. Vespasian makes it a Roman colony."},
  {name:"66 CE", from:66, to:67, exact:true, ruler:"Rome", tint:"#d6c2a0", note:"When the Jewish revolt breaks out, the Jews of Caesarea are killed by their neighbours or driven out of the city, as Josephus tells."},
  {name:"Roman colony", from:67, to:330, ruler:"Rome (Colonia Prima Flavia Augusta Caesarensis)", tint:"#c5b1d8", note:"Vespasian makes Caesarea a Roman colony; it remains the seat of the governors."},
  {name:"Byzantine", from:330, to:640, ruler:"The Eastern Roman Empire (capital of Palaestina Prima)", tint:"#c5b1d8", note:"Caesarea is the capital of the province and a great Christian centre, the city of the historian Eusebius and of Origen's library, with Jews and Samaritans living there too."},
  {name:"Early Islamic", from:640, to:1101, ruler:"The Rashidun, Umayyad, Abbasid and Fatimid caliphates", tint:"#c9d6a6", note:"The city falls to the Arab armies after a long siege and shrinks to a small walled town, Qayṣariyya."},
  {name:"1101", from:1101, to:1102, exact:true, ruler:"The Kingdom of Jerusalem", tint:"#d6c2a0", note:"The Crusaders storm the town and kill or enslave many of its Muslim people."},
  {name:"Crusader", from:1102, to:1265, ruler:"The Kingdom of Jerusalem (with Ayyubid rule 1187–91)", tint:"#d4c5a0", note:"The town is a port of the Crusader kingdom. King Louis IX of France builds the moat and walls that still stand."},
  {name:"1265", from:1265, to:1266, exact:true, ruler:"The Mamluk Sultanate", tint:"#d6c2a0", note:"Baybars takes the town and razes it. Its Frankish people are killed or leave, and the town is left empty."},
  {name:"Ruin", from:1266, to:1880, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"For six centuries the walled town lies in ruins on the shore."},
  {name:"Bosnian village", from:1880, to:1948, ruler:"The Ottoman Empire, then British military rule and the British Mandate (from 1917–18)", tint:"#d8b4b4", note:"Muslim refugees from Bosnia, settled by the Ottomans about 1880, build the village of Qisarya inside the Crusader walls. In 1940 the kibbutz of Sdot Yam is founded just south of it."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In 1948 the village of Qisarya is emptied of its people and most of its houses are pulled down. How this happened is told differently. The accounts are being gathered; each side's account will be shown here, in its own words, once it is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The ancient city and the harbour are excavated and become a national park. A new town of Caesarea is built to the east, and the mosque and some village houses still stand by the harbour."}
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
  {id:"harbour", at:[34.8915, 32.5025], side:"left", phases:[
    ...perPeriod(-300, -30, {name:"Straton's Tower", state:"active", blurb:"The Hellenistic harbour town, under the north of the later city. Position approximate.", known:"consensus", basis:"Excavations (Hebrew University; to cite)."}),
    ...perPeriod(-30, 640, {name:"Harbour Sebastos and temple platform", state:"active", blurb:"Herod's harbour and the temple of Rome and Augustus.", known:"consensus", basis:"Josephus; excavations (to cite)."}),
    ...perPeriod(640, 1265, {name:"Walled town (Qayṣariyya)", state:"active", blurb:"The medieval town, walled by Louis IX in 1251–52.", known:"consensus", basis:"The walls themselves; excavation reports (to cite)."}),
    ...perPeriod(1265, 1880, {name:"Ruined town", state:"ruin", blurb:"The walled town in ruins.", known:"consensus", basis:"Travellers' accounts (to quote)."}),
    ...perPeriod(1880, 1948, {name:"Qisarya (village)", state:"active", blurb:"Village of Bosnian Muslims inside the Crusader walls.", known:"consensus", basis:"To anchor (Ottoman records; 1945 Village Statistics)."}),
    ...perPeriod(1948, 1949, {name:"Qisarya (1948)", state:"ruin", blurb:"See the 1948 stop: shown only as anchored.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1949, 2027, {name:"Caesarea harbour (national park)", state:"ruin", blurb:"Excavated city; the village mosque still stands.", known:"general", basis:"The site itself."})
  ]},
  {id:"theatre", at:[34.8908, 32.4960], side:"right", phases:[
    ...perPeriod(-30, 640, {name:"Theatre and palace on the sea", state:"active", blurb:"Herod's theatre and promontory palace, later the governors' seat.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(640, 2027, {name:"Theatre (ruin)", state:"ruin", blurb:"The Roman theatre, restored in the 20th century.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"aqueduct", at:[34.8935, 32.5150], side:"right", phases:[
    ...perPeriod(-30, 640, {name:"High-level aqueduct", state:"active", blurb:"Brings water from the springs of Mount Carmel.", known:"consensus", basis:"Excavations; Roman inscriptions on it (to cite)."}),
    ...perPeriod(640, 2027, {name:"Aqueduct (ruin)", state:"ruin", blurb:"The arches on the beach north of the city.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"sdotyam", at:[34.8925, 32.4890], side:"left", phases:[
    ...perPeriod(1940, 2027, {name:"Sdot Yam", state:"active", blurb:"Kibbutz founded in 1940. Position approximate.", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"town", at:[34.9100, 32.5000], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Caesarea (town)", state:"active", blurb:"The modern town east of the ancient city. Position approximate.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-300, to:-30,  name:"Straton's Tower"},
  {from:-30,  to:640,  name:"Caesarea"},
  {from:640,  to:1101, name:"Qayṣariyya"},
  {from:1101, to:1265, name:"Caesarea"},
  {from:1265, to:1880, name:"(Qayṣariyya, ruin)"},
  {from:1880, to:1948, name:"Qisarya"},
  {from:1948, to:2027, name:"Caesarea · Qisarya"}
];

const EXTENTS = [
  {cls:"walled", from:-30,  to:640,  ring:oval(34.8930, 32.4990, 0.0080, 0.0110)},
  {cls:"walled", from:640,  to:1265, ring:oval(34.8920, 32.5025, 0.0022, 0.0025)},
  {cls:"town",   from:1880, to:1948, ring:oval(34.8918, 32.5025, 0.0018, 0.0020)}
];

const NAMES = [
  {form:"Στράτωνος πύργος Stratōnos Pyrgos", lang:"Greek", when:"3rd c. BCE", anchor:"Zenon papyri (to quote)."},
  {form:"Καισάρεια Kaisareia", lang:"Greek", when:"From Herod", anchor:"Josephus; coins and inscriptions (to quote)."},
  {form:"קיסרין Qisrin", lang:"Hebrew / Aramaic (rabbinic)", when:"Roman and Byzantine", anchor:"Talmud and midrash (to quote)."},
  {form:"قيسارية Qayṣariyya", lang:"Arabic", when:"From 640", anchor:"Arabic geographers (to quote)."},
  {form:"קיסריה Qeisarya", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = ["Colonia Prima Flavia Augusta Caesarensis: Vespasian's colony (to quote, coins or inscription)."];
const NAME_ALT = "Caesarea Maritima ('by the sea') is a modern scholars' name, to tell it apart from Caesarea Philippi (Banias).";

ATLAS.addCity({
  id: "caesarea", name: "Caesarea", title: "Caesarea through time",
  tri: [{t:"קיסריה", lang:"he"}, {t:"قيسارية", lang:"ar"}, {t:"Caesarea"}],
  center: [34.8960, 32.5020], zoom: 14.2, start: 0.2,
  labelAt: [34.8930, 32.5010], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Straton's Tower · Caesarea · Qayṣariyya · Qisarya · Caesarea"
});
})();
