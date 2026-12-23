// Shivta / Subeita: a Nabataean foundation that grew into a Byzantine farming village of the Negev with three churches and
// a mosque beside the south church; abandoned in the early Islamic period; surveyed 1870 and 1914; a national park within
// the Incense Route World Heritage Site. Started 23 Dec 2026 (first lean pass, city pipeline, round 2). No removal stop:
// brief asks how and why it was abandoned, and whether any Bedouin were moved from around it after 1948. Positions approximate.
(function(){

const STOPS = [
  {name:"Nabataean beginnings", from:-30, to:300, ruler:"The Nabataean kingdom, then Rome (the province of Arabia from 106)", tint:"#d2c4a8", note:"A Nabataean station or village in the central Negev, with a reservoir (excavations, to anchor)."},
  {name:"Byzantine village", from:300, to:640, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"Shivta grows into a farming village with stone houses, terraced fields, cisterns and three churches, one with a painted apse (excavations; the Nessana papyri name Sobata, to anchor)."},
  {name:"Early Islamic village", from:640, to:900, ruler:"The caliphates", tint:"#cdb8a2", note:"Christians and Muslims live side by side for a time: a small mosque is built beside the south church (to anchor). The village is slowly abandoned between the 8th and 10th centuries (excavators, to anchor); why is still being researched."},
  {name:"Ruin of Subeita", from:900, to:1948, ruler:"The caliphates, Crusaders, Ayyubids, Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"The ruins stand in the desert, a landmark for Bedouin of the ʿAzāzma. E. H. Palmer describes them in 1870, and Woolley and Lawrence survey them in 1914; the Colt expedition digs in the 1930s (to anchor). The UN partition plan of 1947 places Subeita in the Arab state's southern strip (to anchor)."},
  {name:"Israel", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"A national park; part of the Incense Route World Heritage Site since 2005 (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"village", at:[34.6310, 30.8809], side:"right", phases:[
    ...perPeriod(-30, 900, {name:"Shivta", state:"active", blurb:"The village and its churches. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(900, 2027, {name:"Shivta (ruins)", state:"ruin", blurb:"The excavated village. Position approximate.", known:"consensus", basis:"To cite."})
  ]}
];

const CITY_NAMES = [
  {from:-30, to:900, name:"Sobata"},
  {from:900, to:1948, name:"Subeita"},
  {from:1948, to:2027, name:"Shivta"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Σοβατα Sobata", lang:"Greek", when:"Byzantine", anchor:"Nessana papyri (to cite)."},
  {form:"السبيطة al-Subayṭa", lang:"Arabic", when:"Later centuries", anchor:"Palmer 1871 (to cite)."},
  {form:"שבטה Shivta", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "shivta", name: "Shivta", title: "Shivta and Subeita through time",
  tri: [{t:"שבטה", lang:"he"}, {t:"السبيطة", lang:"ar"}, {t:"Shivta"}],
  center: [34.6310, 30.8809], zoom: 15.4, start: 0.4,
  labelAt: [34.6310, 30.8795], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Sobata · Subeita · Shivta"
});
})();
