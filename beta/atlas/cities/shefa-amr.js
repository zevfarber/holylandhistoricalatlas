// Shefa-ʿAmr / Shefar'am: Galilee town of Muslims, Christians and Druze. Shefarʿam of the rabbinic sources (seat of the
// Sanhedrin in tradition); Crusader Saphoram; the fort of Zahir al-ʿUmar's time; taken in July 1948 (own exact stop, bare
// frame: who left and how is contested); military rule to 1966; the bus shooting of August 2005 (card note).
// Started 28 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Shefarʿam", from:135, to:640, ruler:"Rome, then Byzantium", tint:"#c5b1d8", note:"A Jewish town of western Galilee. In rabbinic tradition the Sanhedrin sits here for a time after the Bar Kokhba revolt, between Usha and Beth Shearim (to anchor; a tradition written down later)."},
  {name:"Medieval village", from:640, to:1517, ruler:"The caliphates, the Crusaders (as Saphoram), Ayyubids and Mamluks", tint:"#c9d6a6", note:"A village on the hills above the plain of Acre. The Crusaders know it as Saphoram, with a small fort (to anchor)."},
  {name:"Ottoman town", from:1517, to:1917, ruler:"The Ottoman Empire; Zahir al-ʿUmar's realm in the 18th century", tint:"#cdb8a2", note:"In the 18th century the town is part of Zahir al-ʿUmar's realm in Galilee, and a fort is built on the hill in his time (builder and date to anchor). Muslims, Christians and Druze live here (to anchor)."},
  {name:"British", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate (Haifa district)", tint:"#d8b4b4", note:"A town of the Haifa district (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, at the end of the British Mandate, then the State of Israel", tint:"#d6c2a0", note:"In July 1948 Israeli forces take Shefa-ʿAmr. Who left the town then, and how, is told differently; nothing more is shown until each side is anchored in its own words."},
  {name:"Military rule", from:1949, to:1966, exactTo:true, ruler:"Israel (military government over Arab areas)", tint:"#c9c0d8", note:"The town stays under military government until 1966 (to anchor); refugees from nearby villages live here (to anchor)."},
  {name:"City", from:1966, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"A city of Muslims, Christians and Druze. In August 2005 a soldier opposed to the Gaza pullout opens fire on a bus in the town, killing four; he is then killed by a crowd (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"town", at:[35.1724, 32.8046], side:"right", phases:[
    ...perPeriod(135, 2027, {name:"Shefa-ʿAmr", state:"active", blurb:"The town on the hill. Position: OpenStreetMap relation 1386845.", known:"consensus", basis:"Rabbinic sources, Ottoman and Mandate records (to cite)."})
  ]},
  {id:"fort", at:[35.1686, 32.8054], side:"left", phases:[
    ...perPeriod(1700, 2027, {name:"The fort (Qalʿat Ẓāhir al-ʿUmar)", state:"active", blurb:"The fort on the hill, 18th century. Position: OpenStreetMap way 560822455.", known:"consensus", basis:"Surveys (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:135, to:640, name:"Shefarʿam"},
  {from:640, to:2027, name:"Shefa-ʿAmr"}
];

const EXTENTS = [];

const NAMES = [
  {form:"שפרעם Shefarʿam", lang:"Hebrew", when:"Rabbinic sources; today", anchor:"To cite."},
  {form:"Saphoram", lang:"Latin", when:"Crusader period", anchor:"To cite."},
  {form:"شفا عمرو Shafā ʿAmr", lang:"Arabic", when:"Medieval to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "shefa-amr", name: "Shefa-ʿAmr", title: "Shefa-ʿAmr through time",
  tri: [{t:"שפרעם", lang:"he"}, {t:"شفا عمرو", lang:"ar"}, {t:"Shefa-ʿAmr"}],
  center: [35.171, 32.805], zoom: 14, start: 0.5,
  labelAt: [35.1724, 32.8080], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Shefa-ʿAmr · Shefarʿam · שפרעם · شفا عمرو"
});
})();
