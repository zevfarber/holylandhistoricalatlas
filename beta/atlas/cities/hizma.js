// Hizma, a Palestinian village north-east of Jerusalem, often identified with biblical Azmaveth (holders to check).
// Ottoman and Mandate village; under Jordan 1948–67; after 1967 beside Pisgat Zeʾev and Route 437, with a checkpoint and the
// separation barrier. Bedouin communities of the area and demolitions: brief asks; any removal gets its own exact stop
// (bare frame until every side is anchored). Started 2 Jan 2027 (first lean pass, city pipeline). PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Azmaveth?", from:-700, to:-400, ruler:"Judah, then Babylon and Persia", tint:"#d9c38f", note:"The Bible lists the men of Azmaveth (Beth-azmaveth) among those who returned from Babylon (Ezra 2:24; Nehemiah 7:28); the name is often placed at Hizma (holders to check)."},
  {name:"Village", from:1517, to:1948, ruler:"The Ottoman Empire, then the British Mandate (Jerusalem district)", tint:"#cdb8a2", note:"An Arab village of the Jerusalem hills, Hizma (Ottoman and Mandate records, to anchor)."},
  {name:"Under Jordan", from:1948, to:1967, exactFrom:true, ruler:"Jordan", tint:"#cdb8a2", note:"After the 1948 war the village is in the West Bank, ruled by Jordan (to anchor)."},
  {name:"Under Israeli rule", from:1967, to:2026, exactFrom:true, ruler:"Israel (military government, then Civil Administration); Areas B and C from 1995", tint:"#c9c0d8", note:"In June 1967 Israel takes the West Bank. Some of Hizma's land lies inside Jerusalem's new municipal boundary; the Jerusalem neighbourhood of Pisgat Zeʾev is built beside it, and later Route 437, a checkpoint and the separation barrier (to anchor). Bedouin communities of the area face demolition orders; whether any were moved, and each side's words, is still being researched. Popular culture and memory, on every side (to anchor)."}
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
  {id:"village", at:[35.2636, 31.8339], side:"right", phases:[
    ...perPeriod(-700, -400, {name:"Hizma — Azmaveth?", state:"active", blurb:"The village site, often identified with biblical Azmaveth (holders to check). Position: OpenStreetMap node 334466941.", known:"consensus", basis:"Biblical lists; identification to check."}),
    ...perPeriod(1517, 2027, {name:"Hizma", state:"active", blurb:"The village. Position: OpenStreetMap node 334466941.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:2027, name:"Hizma"}
];

const EXTENTS = [];

const NAMES = [
  {form:"حزما Ḥizmā", lang:"Arabic", when:"the village's name", anchor:"To cite."},
  {form:"עזמות Azmaveth?", lang:"Hebrew (Bible)", when:"if the identification holds", anchor:"To cite; identification to check."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "hizma", name: "Hizma", title: "Hizma through time",
  tri: [{t:"חיזמה", lang:"he"}, {t:"حزما", lang:"ar"}, {t:"Hizma"}],
  center: [35.2636, 31.8339], zoom: 14, start: 0.7,
  labelAt: [35.2636, 31.8365], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Hizma · حزما · חיזמה · Azmaveth?"
});
})();
