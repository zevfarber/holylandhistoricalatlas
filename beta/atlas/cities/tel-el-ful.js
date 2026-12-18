// Tell el-Ful / Gibeah of Saul?: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass, city pipeline).
// A hilltop north of Jerusalem, between Shuʿfat, Beit Hanina and Pisgat Zeʾev. Hard item for Grok (brief tel-el-ful): the
// contested identification with biblical Gibeah (Albright) and its rivals, plus a check that no removal stop is missing.
// Routine stops: tel-el-ful-routine (HELD for ChatGPT). Position of the tell from OpenStreetMap; the palace placed by eye.
// No quotes from memory: PERIOD_ANCHORS all null. Where occupation is not known, the card says so (no "ruin" spans by guess).
(function(){

const STOPS = [
  {name:"Iron Age fort", from:-1150, to:-900, ruler:"Not known (the time the Bible gives to Saul and David)", tint:"#d9c7a0", note:"W. F. Albright dug the hill in 1922–23 and 1933 and found a fortified building, which he took to be the fortress of King Saul at Gibeah. Its date and plan were debated by later excavators. The identification of the hill with Gibeah of Saul is widely held but challenged: some scholars place Gibeah elsewhere, for example at Jabaʿ (Geba). The Bible's story of a war against Gibeah (Judges 19–21) is a later text and is not used here as evidence of an event."},
  {name:"Iron Age village", from:-900, to:-586, ruler:"Kingdom of Judah (Benjamin's land)", tint:"#d9c7a0", note:"A small settlement on the hill in the later Iron Age, in the hill country north of Jerusalem."},
  {name:"Babylonian and Persian", from:-586, to:-330, ruler:"Babylon, then Persia (province of Yehud)", tint:"#cfc6b0", note:"Whether, and for how long, people lived on the hill after the Babylonian conquest of 586 BCE is not known here yet: to research."},
  {name:"Hellenistic and Hasmonean", from:-330, to:-63, ruler:"Ptolemies, Seleucids, then the Hasmoneans", tint:"#c9bfd9", note:"A settlement and a small fort stand on the hill again in the late Hellenistic period."},
  {name:"Early Roman", from:-63, to:70, ruler:"Rome, Herod and his heirs, Roman governors", tint:"#c5b1d8", note:"A village on the hill. Josephus says that Titus camped at a place called Gabath Saul, ‘the hill of Saul’, near Jerusalem in 70 CE; whether that place is this hill is part of the identification debate."},
  {name:"No known town", from:70, to:1948, ruler:"Rome, Byzantium, the caliphates, Crusaders, Ayyubids, Mamluks, Ottomans, then the British Mandate", tint:"#cdb8a2", note:"No town is known on the hill after 70 CE; it lies on the lands of the nearby villages of Shuʿfat and Beit Hanina. The Arabic name Tell el-Ful means ‘hill of beans’. Whether anyone lived on the summit in these centuries is to research."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed in 1950; contested)", tint:"#c8b9a8", note:"P. Lapp excavates in 1964. In the mid-1960s King Hussein begins a palace on the summit; work stops with the war of June 1967 and the building is left unfinished."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (inside the Jerusalem municipal boundary drawn in 1967; contested)", tint:"#c9c0d8", note:"Israel takes the area in 1967 and places it inside the enlarged Jerusalem municipality, a step most states do not recognise. The neighbourhood of Pisgat Zeʾev is built nearby from the 1980s; Shuʿfat and Beit Hanina surround the hill. The unfinished palace still stands. The terms used for this rule are contested."}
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

const PERIOD_ANCHORS = [null, null, null, null, null, null, null, null];

const SITES = [
  {id:"tell", at:[35.2312, 31.8235], side:"left", phases:[
    ...perPeriod(-1150, -900, {name:"Tell el-Ful (Iron Age fort; Gibeah? contested)", state:"active", blurb:"Albright's fortified building on the summit.", known:"consensus", basis:"Albright's excavations (AASOR 4, 1924; to cite) and later re-studies; the identification is debated."}),
    ...perPeriod(-900, -586, {name:"Tell el-Ful (village)", state:"active", blurb:"A small Iron Age settlement.", known:"consensus", basis:"Excavation reports of Albright and Lapp (to cite)."}),
    ...perPeriod(-330, 70, {name:"Tell el-Ful (village and fort)", state:"active", blurb:"Late Hellenistic and Early Roman settlement.", known:"consensus", basis:"Lapp's excavation report (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Tell el-Ful (excavated hill)", state:"ruin", blurb:"The excavated summit.", basis:"General knowledge."})
  ]},
  {id:"palace", at:[35.2318, 31.8238], side:"right", phases:[
    ...perPeriod(1948, 2027, {name:"King Hussein's unfinished palace", state:"ruin", blurb:"Begun in the mid-1960s, left unfinished after June 1967. Position approximate.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-1150, to:70, name:"Tell el-Ful (Gibeah?)"},
  {from:70, to:2027, name:"Tell el-Ful"}
];

const EXTENTS = [];

const NAMES = [
  {form:"גבעת שאול Givʿat Shaʾul", lang:"Hebrew", when:"Bible (identification contested)", anchor:"Hebrew Bible, e.g. 1 Samuel (to quote); whether it is this hill is debated."},
  {form:"Gabath Saul (Greek spelling to quote)", lang:"Greek", when:"70 CE", anchor:"Josephus, Jewish War 5 (to quote)."},
  {form:"تل الفول Tell el-Ful", lang:"Arabic", when:"Modern", anchor:"Survey of Western Palestine (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tel-el-ful", name: "Tell el-Ful", title: "Tell el-Ful (Gibeah?) through time",
  tri: [{t:"תל אל-פול", lang:"he"}, {t:"تل الفول", lang:"ar"}, {t:"Tell el-Ful"}],
  center: [35.2315, 31.8235], zoom: 15.4, start: 0.1,
  labelAt: [35.2295, 31.8250], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tell el-Ful · Gibeah of Saul? · Gabath Saul?"
});
})();
