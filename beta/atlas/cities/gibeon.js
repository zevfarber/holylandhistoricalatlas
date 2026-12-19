// Gibeon / al-Jib: city data for the shared beta atlas map. Started 19 Dec 2026 (first lean pass, city pipeline; Zev's
// request, 15 Dec). The village al-Jib keeps the name and stands on the ancient mound (Pritchard's excavations 1956–62).
// No removal stop yet: the brief asks whether 586 BCE or any later period saw a mass removal here, and about the barrier
// enclave since the 2000s. Hard items in brief gibeon; routine in gibeon-routine (HELD for ChatGPT). Village and Givon
// HaHadasha from OpenStreetMap; the pool is not placed separately yet. PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Iron Age town", from:-1150, to:-586, ruler:"Not known, then the kingdoms of Israel and Judah", tint:"#cba3b3", note:"A walled town stands on the hill, with a great rock-cut pool and stair shaft, a stepped water tunnel and many wine cellars; jar handles stamped gbʿn, ‘Gibeon’, come from the site (to anchor). The Book of Joshua tells of the Gibeonites' treaty with Israel (Joshua 9), and 2 Samuel of a fight ‘by the pool of Gibeon’ (2 Samuel 2); scholarship has no firm date for the sources of these books, and suggested dates range widely. A town list of Pharaoh Shoshenq I (c. 925 BCE) at Karnak is read by many as naming Gibeon (to anchor)."},
  {name:"Babylonian and Persian", from:-586, to:-330, ruler:"Babylon, then Persia (province of Yehud)", tint:"#cfc6b0", note:"Whether the town was destroyed in 586 BCE or went on is debated (to anchor). The Book of Jeremiah sets a clash ‘by the great waters that are in Gibeon’ after Gedaliah's murder (Jeremiah 41:12), and Nehemiah names men of Gibeon among the wall-builders of Jerusalem (Nehemiah 3:7) (to quote)."},
  {name:"Hellenistic and Roman", from:-330, to:324, ruler:"The Hellenistic kingdoms, the Hasmoneans, Herod, then Rome", tint:"#d2c4a8", note:"Josephus says the Roman governor Cestius Gallus camped at Gabao, near Jerusalem, in 66 CE (to quote). Roman-period tombs and remains on the hill (to anchor)."},
  {name:"Not known", from:324, to:1517, ruler:"Byzantium, the caliphates, Crusaders, Ayyubids, then Mamluks", tint:"#cdb8a2", note:"Whether a village stood on the hill in these centuries is not known here."},
  {name:"Ottoman village", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#c9d4b0", note:"The village al-Jib appears in the Ottoman tax register and in the Survey of Western Palestine (entries to anchor). Edward Robinson tied its name to Gibeon in 1838 (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The Mandate counts the village (figure to anchor)."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed 1950; contested)", tint:"#c8b9a8", note:"James B. Pritchard of the University of Pennsylvania excavates the mound (1956–1962) and finds the gbʿn jar handles (to anchor)."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. Givon HaHadasha is built beside the village (year to anchor). In the 2000s the separation barrier encloses al-Jib with neighbouring villages, linked to Ramallah by a road (to anchor). The terms used for this rule, the settlement and the barrier are contested."}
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
  {id:"jib", at:[35.1823, 31.8510], side:"left", phases:[
    ...perPeriod(-1150, 324, {name:"Gibeon", state:"active", blurb:"The town on the hill of al-Jib, with its pool and wine cellars.", known:"consensus", basis:"Pritchard's excavations and the gbʿn handles (to cite)."}),
    ...perPeriod(1517, 2027, {name:"al-Jib", state:"active", blurb:"The village on the ancient mound keeps the name Gibeon.", known:"consensus", basis:"Robinson 1838; SWP (to cite)."})
  ]},
  {id:"givon", at:[35.1576, 31.8482], side:"right", phases:[
    ...perPeriod(2025, 2027, {name:"Givon HaHadasha", state:"active", blurb:"Israeli settlement beside al-Jib. Status contested.", known:"general", basis:"The settlement today; shown only for today until its founding year is anchored."})
  ]}
];

const CITY_NAMES = [
  {from:-1150, to:324, name:"Gibeon"},
  {from:324, to:1517, name:"Gibeon?"},
  {from:1517, to:2027, name:"al-Jib"}
];

const EXTENTS = [];

const NAMES = [
  {form:"גִּבְעוֹן Givʿon", lang:"Biblical Hebrew", when:"Bible", anchor:"Joshua 9; 2 Samuel 2:13 (to quote)."},
  {form:"gbʿn", lang:"Hebrew (stamped jar handles)", when:"Iron Age", anchor:"Pritchard, Hebrew Inscriptions and Stamps from Gibeon (1959) (to quote)."},
  {form:"Gabaō", lang:"Greek", when:"1st c. CE", anchor:"Josephus, Jewish War 2.516 (to quote)."},
  {form:"الجيب al-Jib", lang:"Arabic", when:"Ottoman to today", anchor:"Ottoman register; SWP (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "gibeon", name: "Gibeon", title: "Gibeon / al-Jib through time",
  tri: [{t:"גבעון", lang:"he"}, {t:"الجيب", lang:"ar"}, {t:"Gibeon"}],
  center: [35.1720, 31.8500], zoom: 13.6, start: 0.1, mapAt: [35.1823, 31.8510],
  labelAt: [35.1840, 31.8550], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Gibeon · al-Jib"
});
})();
