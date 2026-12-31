// Rimonim, on the eastern ridge of the Benjamin hills above the Jordan valley rift, between Rammun and Taybeh:
// an Israeli settlement founded in 1977. The land is given in each side's own words once anchored. Bedouin of the
// area and any removal: brief asks (own exact stop if any).
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village lands", from:1517, to:1967, ruler:"The Ottoman Empire, the British Mandate, then Jordan (from 1948)", tint:"#cdb8a2", note:"Grazing land on the eastern slopes, between the villages of Rammun and Taybeh, used by villagers and Bedouin (which, to anchor)."},
  {name:"Israeli military rule", from:1967, to:1977, exactFrom:true, ruler:"Israel (military government)", tint:"#c9c0d8", note:"In June 1967 Israel takes the West Bank; the ridge comes under Israeli military rule (to anchor)."},
  {name:"Settlement", from:1977, to:2026, exactFrom:true, ruler:"Israel (military government, then Civil Administration); Area C from 1995", tint:"#c9c0d8", note:"In 1977 Israeli settlers found Rimonim on the ridge (to anchor). How its land was taken, and what the people of Rammun and Taybeh and the Bedouin of the area say about it, is still being researched; each side will be given in its own words. Popular culture and memory, on every side (to anchor)."}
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
  {id:"town", at:[35.3401, 31.9345], side:"right", phases:[
    ...perPeriod(1977, 2027, {name:"Rimonim", state:"active", blurb:"The settlement. Position: OpenStreetMap way 542264081.", known:"general", basis:"General knowledge."})
  ]},
  {id:"land", at:[35.3401, 31.9345], side:"left", phases:[
    ...perPeriod(1517, 1977, {name:"(no village yet)", state:"active", blurb:"Grazing land between Rammun and Taybeh. Position: OpenStreetMap way 542264081.", known:"consensus", basis:"Ottoman, Mandate and Jordanian records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1977, to:2027, name:"Rimonim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"רימונים Rimonim", lang:"Hebrew", when:"1977 to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "rimonim", name: "Rimonim", title: "Rimonim through time",
  tri: [{t:"רימונים", lang:"he"}, {t:"ريمونيم", lang:"ar"}, {t:"Rimonim"}],
  center: [35.3401, 31.9345], zoom: 14, start: 0.5,
  labelAt: [35.3401, 31.9368], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Rimonim · רימונים"
});
})();
