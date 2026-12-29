// Montfort / Qalʿat al-Qurayn / Starkenberg: castle of the Teutonic Knights on a ridge above Wadi al-Qarn (Nahal Kziv),
// Western Galilee. Built from about 1226 on land the Order bought in 1220; taken by Baybars in June 1271 after a siege, the
// garrison leaving under terms (on the card: a garrison, not a people) and the castle slighted; a ruin; dug by the
// Metropolitan Museum in 1926. No removal stop. Started 29 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Frankish estate", from:1187, to:1226, ruler:"The Kingdom of Jerusalem (from 1192 its Acre-based second kingdom)", tint:"#e5c686", note:"The ridge lies in a Frankish estate of the de Milly family, which the Teutonic Knights buy in 1220 (to anchor)."},
  {name:"Teutonic castle", from:1226, to:1271, ruler:"The Teutonic Order (Kingdom of Jerusalem)", tint:"#e5c686", note:"The Teutonic Knights build their castle on the ridge, calling it Starkenberg, Montfort in French; it is their seat in the East and holds their archive and treasury (to anchor). Baybars' army attacks the area in 1266 (to anchor)."},
  {name:"1271", from:1271, to:1272, exact:true, event:true, ruler:"The Mamluks (Baybars)", tint:"#d8a898", note:"In June 1271 Baybars besieges Montfort; after the outer works fall, the garrison surrenders and is allowed to leave for Acre, and the castle is pulled down (Mamluk and Frankish chroniclers, to anchor). The terms are still being researched."},
  {name:"Ruin", from:1272, to:1926, ruler:"The Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"The ruin on its ridge, called Qalʿat al-Qurayn, \"castle of the little horn\" (to anchor); 19th-century surveyors describe it (to anchor)."},
  {name:"Excavated", from:1926, to:1948, exactTo:true, ruler:"The British Mandate", tint:"#d8b4b4", note:"In 1926 the Metropolitan Museum of Art, New York, digs at Montfort under Bashford Dean; finds go to New York and Jerusalem (to anchor)."},
  {name:"Nature reserve", from:1948, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"The ruin stands in the Nahal Kziv nature reserve; new excavations and conservation work go on (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"castle", at:[35.2266, 33.0444], side:"right", phases:[
    ...perPeriod(1226, 1272, {name:"Montfort (Starkenberg)", state:"active", blurb:"The Teutonic castle on its ridge. Position: OpenStreetMap way 29990335.", known:"consensus", basis:"Frankish charters and excavations (to cite)."}),
    ...perPeriod(1272, 2027, {name:"Montfort (Qalʿat al-Qurayn)", state:"ruin", blurb:"The ruined castle. Position: OpenStreetMap way 29990335.", known:"consensus", basis:"Surveys and excavations (to cite)."})
  ]},
  {id:"ridge", at:[35.2266, 33.0444], side:"left", phases:[
    ...perPeriod(1187, 1226, {name:"Ridge above Wadi al-Qarn", state:"active", blurb:"Before the castle. Position: OpenStreetMap way 29990335.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1187, to:1272, name:"Montfort"},
  {from:1272, to:1948, name:"Qalʿat al-Qurayn (Montfort)"},
  {from:1948, to:2027, name:"Montfort"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Starkenberg", lang:"German", when:"Teutonic Order, 13th century", anchor:"To cite."},
  {form:"Montfort", lang:"French/Latin", when:"13th century", anchor:"To cite."},
  {form:"قلعة القرين Qalʿat al-Qurayn", lang:"Arabic", when:"Mamluk period to today", anchor:"To cite."},
  {form:"מבצר מונפור Mivtzar Monfor", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "montfort", name: "Montfort", title: "Montfort through time",
  tri: [{t:"מונפור", lang:"he"}, {t:"قلعة القرين", lang:"ar"}, {t:"Montfort"}],
  center: [35.2266, 33.0444], zoom: 14.5, start: 0.3,
  labelAt: [35.2266, 33.0470], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Montfort · Starkenberg · Qalʿat al-Qurayn · מונפור · قلعة القرين"
});
})();
