// Psagot, on Jabal al-Ṭawīl (Har Tawil) above al-Bireh and Ramallah: an Israeli settlement founded in 1981,
// with a winery; the hill's land is claimed by people of al-Bireh. The land dispute is given in each side's own words once anchored.
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Jabal al-Ṭawīl", from:1517, to:1967, ruler:"The Ottoman Empire, the British Mandate, then Jordan (from 1948)", tint:"#cdb8a2", note:"A hill east of al-Bireh, with fields and olive groves of the town (to anchor)."},
  {name:"Israeli military rule", from:1967, to:1981, exactFrom:true, ruler:"Israel (military government)", tint:"#c9c0d8", note:"In June 1967 Israel takes the West Bank; the hill comes under Israeli military rule (to anchor)."},
  {name:"Settlement", from:1981, to:2026, exactFrom:true, ruler:"Israel (Civil Administration); Area C from 1995", tint:"#c9c0d8", note:"In 1981 Israeli settlers found Psagot on the hilltop (to anchor). How its land was taken, and what the people of al-Bireh say about it, is still being researched; each side will be given in its own words. Under the Oslo accords it lies in Area C, beside al-Bireh in Area A (to anchor). Popular culture and memory, on every side (to anchor)."}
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
  {id:"town", at:[35.2241, 31.8987], side:"right", phases:[
    ...perPeriod(1981, 2027, {name:"Psagot", state:"active", blurb:"The settlement. Position: OpenStreetMap way 444788978.", known:"general", basis:"General knowledge."})
  ]},
  {id:"hill", at:[35.2241, 31.8987], side:"left", phases:[
    ...perPeriod(1517, 1981, {name:"Jabal al-Ṭawīl", state:"active", blurb:"The hill above al-Bireh. Position: OpenStreetMap way 444788978.", known:"consensus", basis:"Ottoman, Mandate and Jordanian records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:1981, name:"Jabal al-Ṭawīl"},
  {from:1981, to:2027, name:"Psagot"}
];

const EXTENTS = [];

const NAMES = [
  {form:"פסגות Psagot", lang:"Hebrew", when:"1981 to today", anchor:"To cite."},
  {form:"جبل الطويل Jabal al-Ṭawīl", lang:"Arabic", when:"The hill's name", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "pesagot", name: "Psagot", title: "Psagot through time",
  tri: [{t:"פסגות", lang:"he"}, {t:"بسغوت", lang:"ar"}, {t:"Psagot"}],
  center: [35.2241, 31.8987], zoom: 14, start: 0.5,
  labelAt: [35.2241, 31.9010], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Psagot · Jabal al-Ṭawīl · פסגות · جبل الطويل"
});
})();
