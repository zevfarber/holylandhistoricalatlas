// Jenin: Ginae of Josephus at the southern edge of the Jezreel Valley; Mamluk khan; Ottoman and Mandate market town; the
// front of 1948; the refugee camp of 1953; the battle of April 2002; the army operation of 2025 that emptied the camp.
// Started 23 Dec 2026 (first lean pass, city pipeline, round 1). Removal stops, all bare frames (2002 DYNAMITE per Zev,
// Dec 11): "1938" (British demolitions in the town), "April 2002" (camp), "2025" (camp emptied). Positions approximate.
// No quotes from memory.
(function(){

const STOPS = [
  {name:"Ginae", from:-100, to:640, ruler:"The Hasmoneans, then Rome and Byzantium", tint:"#d2c4a8", note:"Josephus names Ginae as a village on the border of Samaria and the Great Plain, where Galileans going to Jerusalem were attacked in the 50s CE (to anchor)."},
  {name:"Jinin", from:640, to:1517, ruler:"The caliphates, the Crusaders (Le Grand Gérin), the Ayyubids, then the Mamluks", tint:"#cdb8a2", note:"A small town on the road from Damascus to Egypt; the Mamluks build a khan here (to anchor)."},
  {name:"Ottoman town", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#c9d4b0", note:"Jenin is a market town and district seat; a mosque is founded in 1566 by a Mamluk-Ottoman lady (to anchor)."},
  {name:"British", from:1917, to:1938, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"A town of the northern West Bank hills; in the Arab revolt of 1936–39 it is a centre of the rebels (to anchor)."},
  {name:"1938", from:1938, to:1939, exact:true, ruler:"The British Mandate", tint:"#d6c2a0", note:"In 1938 British forces blow up a large part of Jenin's houses as a collective punishment during the revolt (to anchor). How many houses, and what became of their people, is still being researched; each side's words are being gathered."},
  {name:"War and Jordan", from:1939, to:1953, ruler:"The British Mandate, then the Iraqi army, then Jordan", tint:"#c8b9a8", note:"In June 1948 the Iraqi army holds Jenin against an Israeli attack (to anchor). Refugees from villages of the Haifa and Jezreel areas gather here."},
  {name:"The camp", from:1953, to:2002, ruler:"Jordan, then Israel (from 1967, military government; contested), then the Palestinian Authority (from 1995)", tint:"#c9c0d8", note:"UNRWA sets up Jenin refugee camp in 1953 beside the town (to anchor). Israel takes the West Bank in 1967; Jenin passes to the Palestinian Authority in 1995 (to anchor). The terms used for this rule are contested."},
  {name:"April 2002", from:2002, to:2003, exact:true, ruler:"Israel and the Palestinian Authority (contested)", tint:"#d6c2a0", note:"In April 2002, in Operation Defensive Shield, the Israeli army fights its way into Jenin camp; the centre of the camp is destroyed and its people are displaced. What happened, and how many died, are among the most contested questions of that war; each side's accounts are being gathered, and nothing more is shown until every account is anchored."},
  {name:"Town and camp", from:2003, to:2025, ruler:"The Palestinian Authority, with Israeli raids (contested)", tint:"#c9c0d8", note:"The camp is rebuilt with UN aid (to anchor). The Freedom Theatre is founded in the camp in 2006 (to anchor). Armed groups in the camp and Israeli raids, among them the operation of July 2023, mark these years (to anchor)."},
  {name:"2025", from:2025, to:2026, exact:true, ruler:"Israel and the Palestinian Authority (contested)", tint:"#d6c2a0", note:"From January 2025 an Israeli army operation empties Jenin camp of its people, and many buildings are demolished (to anchor). Why, and whether and when they may return, is told differently; each side's accounts are being gathered, and nothing more is shown until every side is anchored. Popular culture and memory, on every side (to anchor)."}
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
  {id:"town", at:[35.3027, 32.4603], side:"right", phases:[
    ...perPeriod(-100, 2027, {name:"Jenin", state:"active", blurb:"The town. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"camp", at:[35.2900, 32.4610], side:"left", phases:[
    ...perPeriod(1953, 2025, {name:"Jenin refugee camp", state:"active", blurb:"UNRWA camp, 1953. Position approximate.", known:"general", basis:"To anchor."}),
    ...perPeriod(2025, 2027, {name:"Jenin camp (emptied)", state:"ruin", blurb:"See the 2025 stop.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:640, name:"Ginae"},
  {from:640, to:2027, name:"Jenin"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Γιναία Ginaia", lang:"Greek", when:"Josephus", anchor:"To cite."},
  {form:"جنين Jinīn", lang:"Arabic", when:"Islamic period to today", anchor:"To cite."},
  {form:"Le Grand Gérin", lang:"French", when:"Crusader period", anchor:"To cite."},
  {form:"ג'נין Jenin", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "jenin", name: "Jenin", title: "Jenin through time",
  tri: [{t:"ג'נין", lang:"he"}, {t:"جنين", lang:"ar"}, {t:"Jenin"}],
  center: [35.297, 32.460], zoom: 14.2, start: 0.7,
  labelAt: [35.3027, 32.4585], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ginae · Jenin"
});
})();
