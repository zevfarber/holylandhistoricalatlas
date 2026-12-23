// Pella / Ṭabaqat Faḥl: Pihilum of the Amarna letters, a Decapolis city in the Jordan Valley foothills, refuge of Jerusalem's
// Christians in the 66–70 war (Eusebius), the battle of Fahl (635), ruined by the earthquake of 749, a village and the Jordanian
// town of Tabaqat Fahl. Started 23 Dec 2026 (first lean pass, city pipeline; from the borders map). Removal stop: "c. 83 BCE"
// (Alexander Jannaeus destroys Pella because its people would not take up Jewish ways; Josephus). Positions approximate.
// No quotes from memory.
(function(){

const STOPS = [
  {name:"Bronze Age town", from:-1900, to:-1150, ruler:"Canaanite city-states; Egypt's empire", tint:"#c9b48a", note:"A walled town by a perennial spring; its ruler writes to Pharaoh in the Amarna letters as Pihilum (to anchor)."},
  {name:"Iron Age and Persian", from:-1150, to:-300, ruler:"Local kingdoms, Assyria, Babylon, then Persia", tint:"#cdb8a2", note:"Settlement goes on at a smaller scale (excavations, to anchor)."},
  {name:"Hellenistic Pella", from:-300, to:-83, ruler:"The Ptolemies, then the Seleucids", tint:"#d2c4a8", note:"The town takes the Macedonian name Pella (to anchor)."},
  {name:"c. 83 BCE", from:-83, to:-82, exact:true, ruler:"The Hasmoneans (Alexander Jannaeus)", tint:"#d8a898", note:"Josephus says Alexander Jannaeus destroyed Pella because its people would not take up the Jews' ancestral ways (to anchor). What became of them is still being researched."},
  {name:"Decapolis city", from:-82, to:324, ruler:"Rome (from 63 BCE; the Decapolis)", tint:"#d2c4a8", note:"Pompey frees Pella from Hasmonean rule; it is one of the cities of the Decapolis, with a theatre and civic buildings (to anchor). Eusebius tells that Jerusalem's Christians fled to Pella before the city fell in 70 (to anchor)."},
  {name:"Byzantine city", from:324, to:635, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A bishopric with several churches (excavations, to anchor)."},
  {name:"Fahl", from:635, to:749, ruler:"The caliphates", tint:"#cdb8a2", note:"In 635 the Arab army defeats the Byzantines at Fahl, opening the way to Damascus and Palestine (al-Balādhurī, to anchor). The town goes on under the Umayyads until the earthquake of 749 ruins it (to anchor)."},
  {name:"Village", from:749, to:1921, ruler:"The Abbasids, Fatimids, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A smaller village and a Mamluk mosque on the mound (excavations, to anchor)."},
  {name:"Ṭabaqat Faḥl", from:1921, to:2026, ruler:"The Emirate of Transjordan, then Jordan", tint:"#c8b9a8", note:"A village and later a small Jordanian town by the excavated site; the University of Sydney and Wooster excavations from 1979 (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"mound", at:[35.6170, 32.4510], side:"right", phases:[
    ...perPeriod(-1900, 749, {name:"Pella", state:"active", blurb:"The main mound and the civic centre by the spring. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(749, 2027, {name:"Ṭabaqat Faḥl", state:"active", blurb:"The village on the mound, later the town. Position approximate.", known:"consensus", basis:"To cite."})
  ]}
];

const CITY_NAMES = [
  {from:-1900, to:-300, name:"Pihil"},
  {from:-300, to:635, name:"Pella"},
  {from:635, to:2027, name:"Fahl"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Pihilum", lang:"Akkadian (Amarna letters)", when:"14th century BCE", anchor:"To cite."},
  {form:"Πέλλα Pella", lang:"Greek", when:"Hellenistic to Byzantine", anchor:"To cite."},
  {form:"طبقة فحل Ṭabaqat Faḥl", lang:"Arabic", when:"Islamic period to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "pella", name: "Pella", title: "Pella and Ṭabaqat Faḥl through time",
  tri: [{t:"פלה", lang:"he"}, {t:"طبقة فحل", lang:"ar"}, {t:"Pella"}],
  center: [35.6170, 32.4510], zoom: 14.6, start: 0.3,
  labelAt: [35.6170, 32.4495], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Pihilum · Pella · Fahl"
});
})();
