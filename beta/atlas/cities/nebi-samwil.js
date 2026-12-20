// Nebi Samwil / al-Nabi Samwil: city data for the shared beta atlas map. Started 19 Dec 2026 (first lean pass, city pipeline).
// Hill north-west of Jerusalem: one candidate for biblical Mizpah (see mizpah.js), the traditional tomb of the prophet Samuel,
// the Crusaders' Montjoie, and a village whose houses on the summit were demolished in 1971 (removal stop, dynamite rule:
// bare frame only). Hard items for Grok (brief nebi-samwil); routine stops in nebi-samwil-routine (HELD for ChatGPT).
// Summit from OpenStreetMap (village node); park from OSM protected area. No quotes from memory: PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Iron Age settlement", from:-750, to:-586, ruler:"The kingdom of Judah", tint:"#cba3b3", note:"Excavations on the summit (Y. Magen, 1992–2003) report remains of an Iron Age II settlement (to anchor). Some scholars identify the hill with Mizpah of Benjamin; most place Mizpah at Tell en-Nasbeh (see Mizpah)."},
  {name:"Not known", from:-586, to:-500, ruler:"Babylon, then Persia", tint:"#cdb8a2", note:"What stood on the hill right after 586 BCE is not known here."},
  {name:"Persian and Hellenistic village", from:-500, to:-37, ruler:"Persia, the Hellenistic kingdoms, then the Hasmoneans", tint:"#cfc6b0", note:"The excavators report a Persian-period settlement and a larger Hellenistic and Hasmonean village with rock-cut houses and quarries on the slopes (to anchor)."},
  {name:"Not known", from:-37, to:500, ruler:"Rome, then Byzantium", tint:"#cdb8a2", note:"Whether anyone lived on the summit in the Roman centuries is not known here."},
  {name:"Monastery of Samuel", from:500, to:638, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"Christian tradition places the tomb of the prophet Samuel here. Procopius says Justinian built a well and a wall for the monastery of Saint Samuel (to anchor). The Bible itself buries Samuel at Ramah (1 Samuel 25:1)."},
  {name:"Early Islamic", from:638, to:1099, ruler:"The caliphates", tint:"#c9d4b0", note:"What stood here in these centuries is to anchor."},
  {name:"Montjoie", from:1099, to:1187, ruler:"The Kingdom of Jerusalem", tint:"#c7b8d8", note:"Crusader writers call the hill Mons Gaudii, Montjoie, the ‘hill of joy’, from which the First Crusade first saw Jerusalem in 1099. In the 12th century a Premonstratensian abbey of Saint Samuel is built on the summit (year to anchor)."},
  {name:"Shrine and village", from:1187, to:1917, ruler:"Ayyubids, Mamluks, then the Ottoman Empire", tint:"#c9d4b0", note:"After 1187 the abbey church becomes a mosque over the tomb, a shrine for Muslims and a pilgrimage place for Jews. A village, al-Nabi Samwil, grows around it (dates to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"British and Ottoman forces fight for the hill in November 1917 and the mosque is damaged (to anchor). The Mandate counts the village (figure to anchor)."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed 1950; contested)", tint:"#c8b9a8", note:"The village lies on the Jordanian side of the 1949 line, north-west of Jerusalem."},
  {name:"Israeli rule", from:1967, to:1971, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. The terms used for this rule are contested."},
  {name:"1971", from:1971, to:1972, exact:true, ruler:"Israel (military government; contested)", tint:"#d6c2a0", note:"In 1971 the houses of the village on the summit are demolished. Accounts of what happened and why differ; the accounts are being gathered."},
  {name:"Since 1971", from:1972, to:2026, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"The summit becomes a national park (1995, to anchor). The village goes on below the mosque. The terms used for this rule, and the village's place beside the separation barrier, are contested. Jews visit the tomb on Samuel's day, 28 Iyar; Muslims pray at the mosque (to anchor)."}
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
  {id:"summit", at:[35.1841, 31.8338], side:"left", phases:[
    ...perPeriod(-750, -586, {name:"Nebi Samwil — Mizpah? (Iron Age)", state:"active", see:[{city:"mizpah", site:"nasbeh", label:"Tell en-Nasbeh — Mizpah? (most scholars)"}], seeHead:"Other candidates for Mizpah", blurb:"Iron Age II remains on the summit.", known:"consensus", basis:"Magen's excavations (to cite)."}),
    ...perPeriod(-500, -37, {name:"Nebi Samwil (village)", state:"active", blurb:"Persian and Hellenistic village.", known:"consensus", basis:"Magen and Dadon (to cite)."}),
    ...perPeriod(500, 1099, {name:"Tomb of Samuel (tradition)", state:"active", blurb:"Byzantine monastery of Saint Samuel; later history to anchor.", known:"consensus", basis:"Procopius, Buildings (to quote)."}),
    ...perPeriod(1099, 1187, {name:"Montjoie, abbey of Saint Samuel", state:"active", blurb:"Crusader abbey on the summit.", known:"consensus", basis:"Pringle, Churches of the Crusader Kingdom (to cite)."}),
    ...perPeriod(1187, 1971, {name:"al-Nabi Samwil (mosque and village)", state:"active", blurb:"Mosque over the traditional tomb, with the village around it.", known:"consensus", basis:"Not yet cited."}),
    ...perPeriod(1971, 2027, {name:"Nebi Samwil (mosque, tomb, park)", state:"active", blurb:"Mosque and tomb; excavated summit in a national park.", known:"general", basis:"The site today."})
  ]},
  {id:"village", at:[35.1825, 31.8322], side:"right", phases:[
    ...perPeriod(1972, 2027, {name:"al-Nabi Samwil (village today)", state:"active", blurb:"The village below the summit. Position approximate.", known:"general", basis:"The village today (position to check)."})
  ]}
];

const CITY_NAMES = [
  {from:-750, to:500, name:"Nebi Samwil"},
  {from:500, to:1099, name:"Saint Samuel"},
  {from:1099, to:1187, name:"Montjoie"},
  {from:1187, to:2027, name:"al-Nabi Samwil"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Mons Gaudii / Montjoie", lang:"Latin / Old French", when:"12th c.", anchor:"Crusader chronicles (to quote)."},
  {form:"النبي صموئيل al-Nabi Samwil", lang:"Arabic", when:"Medieval to today", anchor:"To quote."},
  {form:"נבי סמואל / קבר שמואל הנביא", lang:"Hebrew", when:"Modern", anchor:"To quote."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "nebi-samwil", name: "Nebi Samwil", title: "Nebi Samwil through time",
  tri: [{t:"נבי סמואל", lang:"he"}, {t:"النبي صموئيل", lang:"ar"}, {t:"Nebi Samwil"}],
  center: [35.1841, 31.8338], zoom: 14, start: 0.1, mapAt: [35.1841, 31.8338],
  labelAt: [35.1860, 31.8360], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Nebi Samwil · Montjoie · al-Nabi Samwil"
});
})();
