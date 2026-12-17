// Herodium / Herodion / Jabal al-Fureidis: city data for the shared beta atlas map. Started 17 Dec 2026 (first lean pass, city pipeline).
// Herod's palace-fortress on a cone-shaped hill south-east of Bethlehem. Hard items for Grok (brief herodium): the contested
// identification of Herod's tomb (Netzer 2007), and a removal check for 135 CE. Routine stops: herodium-routine (HELD for ChatGPT).
// Positions: summit from OpenStreetMap; the tomb and Lower Herodium placed by eye (approximate).
// No quotes from memory: PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Herod", from:-23, to:-4, ruler:"Herod the Great, king of Judea under Rome", tint:"#c5b1d8", note:"Herod builds a palace-fortress on an artificial cone-shaped hill, with a palace complex and a pool at its foot, about 23–15 BCE, on the spot where he once won a battle in his flight from Jerusalem. Josephus says he was buried here in 4 BCE. Where exactly the tomb is, is debated."},
  {name:"Early Roman", from:-4, to:66, ruler:"Archelaus, then Roman governors", tint:"#c5b1d8", note:"After Herod, Herodium is the seat of one of the districts (toparchies) of Judea."},
  {name:"First Revolt", from:66, to:72, ruler:"Jewish rebels, then Rome", tint:"#d8b4b4", note:"Rebels hold the fortress during the revolt against Rome; after the fall of Jerusalem it surrenders to the Roman legate Lucilius Bassus, about 71 CE."},
  {name:"Roman", from:72, to:132, ruler:"Rome (province of Judaea)", tint:"#c5b1d8", note:"A Roman garrison post."},
  {name:"Bar Kokhba revolt", from:132, to:136, ruler:"Shimon bar Kosiba (Bar Kokhba)", tint:"#d8b4b4", note:"Herodium is a base of Bar Kokhba's rebellion; tunnels are dug inside the hill. After the revolt is crushed in 135, Jews are killed, enslaved or driven from much of Judea; what this meant at Herodium itself is to research."},
  {name:"Byzantine", from:136, to:700, ruler:"Rome, then the Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"In the Byzantine period monks and villagers settle at the foot of the hill; churches are built in Lower Herodium and on the summit."},
  {name:"Jabal al-Fureidis", from:700, to:1948, ruler:"The caliphates, Crusaders, Ayyubids, Mamluks, Ottomans, then the British Mandate", tint:"#cdb8a2", note:"The hill is a ruin known in Arabic as Jabal al-Fureidis, ‘the hill of the little paradise’; European travellers also call it the Frank Mountain (the origin of that name is to research)."},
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

const PERIOD_ANCHORS = [null, null, null, null, null, null, null, null, null];

const SITES = [
  {id:"summit", at:[35.2418, 31.6656], side:"left", phases:[
    ...perPeriod(-23, 136, {name:"Herodium (fortress-palace)", state:"active", blurb:"The round palace-fortress inside the artificial cone.", known:"consensus", basis:"Josephus, War 1.419–421 and Ant. 15.323–325 (to quote); excavations of Corbo and Netzer."}),
    ...perPeriod(136, 700, {name:"Herodium (Byzantine chapel)", state:"active", blurb:"A small Byzantine church and monks' cells on the summit.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(700, 1967, {name:"Jabal al-Fureidis (ruin)", state:"ruin", blurb:"The ruined fortress on the cone.", known:"consensus", basis:"Survey of Western Palestine (to cite)."}),
    ...perPeriod(1967, 2027, {name:"Herodium National Park", state:"ruin", blurb:"Excavated ruins on the summit.", basis:"General knowledge."})
  ]},
  {id:"tomb", at:[35.2426, 31.6661], side:"right", phases:[
    ...perPeriod(-4, 2027, {name:"Herod's tomb? (contested)", state:"ruin", blurb:"A mausoleum on the north-east slope, identified as Herod's by E. Netzer in 2007; the identification is debated. Position approximate.", known:"consensus", basis:"Netzer 2007 (to cite); the debate: see brief herodium."})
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
