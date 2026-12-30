// Beit Sahour (Bayt Sāḥūr), east of Bethlehem: Arab town, mostly Christian, beside the fields that Christian tradition
// calls the Shepherds' Field (Luke 2:8–20); Byzantine monasteries there (to anchor). Ottoman village; Mandate town (Jerusalem
// district); Jordan 1948–67; Israel from 1967; the tax revolt of 1989 in the first intifada (own event stop); Palestinian
// Authority from 1995 (Area A). No mass removal known so far (to check in research).
// Started 30 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Shepherds' Field", from:350, to:640, ruler:"The Roman (Byzantine) Empire", tint:"#d8cfa6", note:"Christian tradition places the shepherds of Luke's Gospel in the fields east of Bethlehem, and monasteries and churches are built there (excavations, to anchor). Which field is meant is told differently by the churches (to anchor)."},
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A village east of Bethlehem, its people Christian and Muslim (Ottoman records and 19th-century travellers, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Jerusalem district)", tint:"#d8b4b4", note:"A small town of the Jerusalem district (figures to anchor)."},
  {name:"Jordan", from:1948, to:1967, exactFrom:true, exactTo:true, ruler:"Jordan", tint:"#c9d6a6", note:"After the 1948 war Beit Sahour is held by Jordan, which annexes the West Bank in 1950 (to anchor)."},
  {name:"Israeli rule", from:1967, to:1989, exactFrom:true, ruler:"Israel (military government; Civil Administration from 1981)", tint:"#c9c0d8", note:"Israel takes the West Bank in June 1967 (to anchor)."},
  {name:"Tax revolt", from:1989, to:1990, exact:true, event:true, ruler:"Israel (military government)", tint:"#d8a898", note:"In the first intifada many of Beit Sahour's people refuse to pay taxes to the Israeli authorities, and in autumn 1989 the army besieges the town and seizes property (to anchor). Each side's own words are still being gathered."},
  {name:"Palestinian Authority", from:1990, to:2026, ruler:"Israel, then the Palestinian Authority (Area A, from 1995)", tint:"#b4c6e0", note:"Under the Oslo Accords the town passes to the Palestinian Authority in 1995 (to anchor). Popular culture and memory, on every side (to anchor)."}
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
  {id:"town", at:[35.2297, 31.7021], side:"left", phases:[
    ...perPeriod(350, 640, {name:"Shepherds' Field", state:"active", blurb:"Churches and monasteries in the fields east of Bethlehem. Position approximate (the town's centre).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1500, 1948, {name:"Bayt Sāḥūr", state:"active", blurb:"The village. Position: OpenStreetMap relation 6770751.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Beit Sahour", state:"active", blurb:"The town. Position: OpenStreetMap relation 6770751.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:350, to:2027, name:"Beit Sahour"}
];

const EXTENTS = [];

const NAMES = [
  {form:"بيت ساحور Bayt Sāḥūr", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"בית סאחור Beit Sahur", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "beit-sahour", name: "Beit Sahour", title: "Beit Sahour through time",
  tri: [{t:"בית סאחור", lang:"he"}, {t:"بيت ساحور", lang:"ar"}, {t:"Beit Sahour"}],
  center: [35.230, 31.702], zoom: 13.8, start: 0.5,
  labelAt: [35.2297, 31.705], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Beit Sahour · Bayt Sāḥūr · בית סאחור · بيت ساحور"
});
})();
