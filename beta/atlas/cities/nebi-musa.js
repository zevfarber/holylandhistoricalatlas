// Nebi Musa (al-Nabī Mūsā): Muslim shrine of Moses in the Judean desert, south of the Jericho road. Mamluk building
// (Baybars, 13th c.); Ottoman enlargements; the Nebi Musa festival (procession from Jerusalem); 1920 riots in Jerusalem
// during the festival (attributed note, the events were in Jerusalem, not here); Jordan 1948–67; Israel from 1967 (Area C).
// Started 30 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Mamluk shrine", from:1269, to:1517, ruler:"The Mamluk sultanate", tint:"#cdb8a2", note:"The Mamluk sultan Baybars builds a shrine here over the tomb that Muslim tradition gives to Moses (Arabic inscription, to anchor)."},
  {name:"Ottoman shrine and festival", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"The shrine is enlarged with rooms for pilgrims (to anchor). Each spring a procession goes out from Jerusalem to the shrine for the festival of Nabī Mūsā (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The festival becomes a large Palestinian Arab gathering. In April 1920, during the festival in Jerusalem, riots break out in the city (to anchor); how they began and who was to blame is told differently, and each side's words are being gathered."},
  {name:"Jordan", from:1948, to:1967, ruler:"Jordan", tint:"#d6c2a0", note:"The shrine is under Jordanian rule (to anchor)."},
  {name:"Israel (West Bank)", from:1967, to:2026, exactFrom:true, ruler:"Israel (the West Bank, Area C; its status is contested)", tint:"#b4c6e0", note:"From 1967 the shrine lies in the West Bank under Israeli rule (to anchor). The Palestinian Authority's Waqf restores it (to anchor). Popular culture and memory, on every side (to anchor)."}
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
  {id:"shrine", at:[35.4318, 31.7866], side:"left", phases:[
    ...perPeriod(1269, 2027, {name:"al-Nabī Mūsā", state:"active", blurb:"The shrine. Position: OpenStreetMap way 280964821.", known:"consensus", basis:"The building and its inscriptions (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1269, to:2027, name:"Nebi Musa"}
];

const EXTENTS = [];

const NAMES = [
  {form:"النبي موسى al-Nabī Mūsā", lang:"Arabic", when:"Mamluk to today", anchor:"To cite."},
  {form:"נבי מוסא Nebi Musa", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "nebi-musa", name: "Nebi Musa", title: "Nebi Musa through time",
  tri: [{t:"נבי מוסא", lang:"he"}, {t:"النبي موسى", lang:"ar"}, {t:"Nebi Musa"}],
  center: [35.432, 31.788], zoom: 14.5, start: 0.5,
  labelAt: [35.4318, 31.7885], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Nebi Musa · al-Nabī Mūsā · נבי מוסא · النبي موسى"
});
})();
