// Petra / Raqmu / Wadi Musa: the Edomite height, the Nabataean capital, the Roman city of Arabia, and the Bedouin who lived in its
// caves. Started 15 Dec 2026 (first lean pass, automatic pipeline; added from the borders map, Zev 13 Dec). Bar for each period
// (Zev, 7 Dec): the place existed then, where it stood, and who ruled it. Consensus / general-knowledge labels, no anchors yet;
// anchors to come (briefs/petra.md). Removals (Zev, 10, 12, 13 Dec): 1985, the Bdul moved out of the caves, has its own stop
// (bare frame until each side is anchored). Zev (13 Dec): David Ben-Gad HaCohen's identification of Kadesh near Petra and of
// Beer-lahai-roi is one view among others (Read more; see the separate Kadesh entry).
(function(){

const STOPS = [
  {name:"Edomite", from:-800, to:-550, ruler:"The kingdom of Edom, under Assyria", tint:"#cba3b3", note:"An Edomite settlement stands on the flat top of Umm el-Biyara, the mountain above the later city."},
  {name:"Persian to early Nabataean", from:-550, to:-312, ruler:"Babylon, then Persia; Arab tribes", tint:"#b9c79c", note:"Edom's kingdom is gone. Arab traders, the Nabataeans among them, come to control the incense routes."},
  {name:"Nabataean", from:-312, to:106, ruler:"The Nabataeans, a kingdom by the 2nd century BCE", tint:"#d9b38c", note:"In 312 BCE a Greek army attacks the Nabataeans at a rock refuge, often taken to be Petra. Petra (Raqmu) becomes the Nabataean royal city, with rock-cut tombs and temples."},
  {name:"Roman", from:106, to:363, exactFrom:true, ruler:"Rome (province of Arabia)", tint:"#d8a898", note:"Rome annexes the Nabataean kingdom in 106 CE; Petra is a city of the province of Arabia. An earthquake in 363 damages it badly."},
  {name:"Byzantine", from:363, to:640, ruler:"Byzantium (Palaestina Tertia)", tint:"#c5b1d8", note:"Petra is a bishop's see with churches; papyri of the 6th century from one church record its families and property."},
  {name:"Early Islamic to Crusader", from:640, to:1189, ruler:"The caliphates; from 1116 the Crusaders (Oultrejordain)", tint:"#c9d6a6", note:"The city dwindles. The Crusaders build small forts in the valley, al-Wuʿayra and al-Ḥabīs; they are lost after 1189."},
  {name:"Ayyubid to Ottoman", from:1189, to:1921, ruler:"The Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The ruins are known to local Bedouin; the Swiss traveller Burckhardt reaches them in 1812, and Western visitors follow."},
  {name:"Transjordan and Jordan", from:1921, to:1985, ruler:"Emirate of Transjordan (British Mandate), then the Kingdom of Jordan", tint:"#b9c9d6", note:"The Bdul Bedouin live in Petra's caves and tombs; the town of Wadi Musa grows by the spring at the valley's head."},
  {name:"1985", from:1985, to:1986, exact:true, ruler:"The Kingdom of Jordan", tint:"#d6c2a0", note:"The Bdul are moved from the caves of Petra to a new village, Umm Sayhoun, when the site becomes an archaeological park (UNESCO lists it in 1985). How the move happened is told differently; each account will be shown once anchored."},
  {name:"Jordan", from:1986, to:2026, ruler:"The Kingdom of Jordan", tint:"#a9c4b0", note:"Petra is a protected archaeological park and Jordan's best-known site; Wadi Musa and Umm Sayhoun live from tourism."}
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
  {id:"biyara", at:[35.4335, 30.3240], side:"left", phases:[
    ...perPeriod(-800, -550, {name:"Umm el-Biyara (Edomite settlement)", state:"active", blurb:"A settlement on the mountain top. Position approximate.", known:"consensus", basis:"Excavations of C.-M. Bennett (1960s) and later (to cite)."}),
    ...perPeriod(-550, 2027, {name:"Umm el-Biyara", state:"ruin", blurb:"The mountain above the city, with the Edomite ruins on top.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"city", at:[35.4415, 30.3290], side:"right", phases:[
    ...perPeriod(-312, 106, {name:"Raqmu / Petra", state:"active", blurb:"The Nabataean city in the valley, by the later Qaṣr al-Bint temple. Position approximate.", known:"consensus", basis:"The city's monuments (to anchor)."}),
    ...perPeriod(106, 640, {name:"Petra", state:"active", blurb:"The Roman and Byzantine city.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(640, 2027, {name:"Petra (ruins)", state:"ruin", blurb:"The ruined city in the valley.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"treasury", at:[35.4515, 30.3222], side:"right", phases:[
    ...perPeriod(-312, 2027, {name:"al-Khazna (the ‘Treasury’)", state:"active", blurb:"The best-known rock-cut tomb front at the end of the Siq. Its date (1st century BCE or CE) is to anchor.", known:"consensus", basis:"The monument itself."})
  ]},
  {id:"wuayra", at:[35.4620, 30.3345], side:"left", phases:[
    ...perPeriod(1116, 1189, {name:"al-Wuʿayra (Crusader fort)", state:"active", blurb:"A Crusader fort at the north-east of the valley. Position approximate.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1189, 2027, {name:"al-Wuʿayra (ruins)", state:"ruin", blurb:"The ruined Crusader fort.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"ain-musa", at:[35.4965, 30.3175], side:"right", phases:[
    ...perPeriod(-312, 2027, {name:"ʿAyn Mūsā (Moses' spring)", state:"active", blurb:"The spring at the head of Wadi Musa that fed Petra; local tradition ties it to Moses. Position approximate.", known:"consensus", basis:"The spring itself. David Ben-Gad HaCohen, Israel Knohl and others (TheTorah.com) place a second Kadesh, in the wilderness of Zin, here, and Beer-lahai-roi at ʿAyn el-Ḥai beside it; most place Kadesh-barnea at ʿAyn el-Qudeirat in Sinai (see the Kadesh-barnea entry)."})
  ]},
  {id:"umm-sayhoun", at:[35.4550, 30.3420], side:"left", phases:[
    ...perPeriod(1985, 2027, {name:"Umm Sayhoun", state:"active", blurb:"The village built for the Bdul when they left the caves. Position approximate.", known:"general", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-800, to:-312, name:"Umm el-Biyara"},
  {from:-312, to:106,  name:"Raqmu · Petra"},
  {from:106,  to:640,  name:"Petra"},
  {from:640,  to:2027, name:"Petra · Wadi Musa"}
];

const EXTENTS = [
  {cls:"town", from:-100, to:640, ring:oval(35.4430, 30.3285, 0.0090, 0.0060)}
];

const NAMES = [
  {form:"Rqmw Raqmu", lang:"Nabataean Aramaic", when:"1st c. CE", anchor:"A Nabataean inscription naming the city (to quote)."},
  {form:"Πέτρα Petra", lang:"Greek", when:"Hellenistic on", anchor:"Greek authors, e.g. Strabo 16.4.21 (to quote)."},
  {form:"Reqem", lang:"Aramaic and Hebrew (Josephus, rabbinic texts)", when:"Roman", anchor:"Josephus; Targumim (to quote)."},
  {form:"وادي موسى Wādī Mūsā", lang:"Arabic", when:"Medieval to today", anchor:"Arabic geographers and travellers (to quote)."}
];
const NAME_MORE = ["Petra means ‘rock’ in Greek. Its relation to the biblical Sela (‘rock’) of Edom is debated (to cite each side).",
  "David Ben-Gad HaCohen (TheTorah.com) identifies biblical Kadesh, and Beer-lahai-roi, near Petra and ʿAyn Mūsā; others place Kadesh-barnea at ʿAyn el-Qudeirat or ʿAyn Qadeis in Sinai and Beer-lahai-roi in the Negev. Each view is given, with who holds it, in the Kadesh entry."];
const NAME_ALT = "Raqmu (Reqem) was the city's own name; Petra is the Greek one.";

ATLAS.addCity({
  id: "petra", name: "Petra", title: "Petra through time",
  tri: [{t:"פטרה", lang:"he"}, {t:"البتراء", lang:"ar"}, {t:"Petra"}],
  center: [35.4560, 30.3270], zoom: 13.4, start: 0.4,
  labelAt: [35.4430, 30.3330], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Raqmu · Petra · Reqem · Wādī Mūsā"
});
})();
