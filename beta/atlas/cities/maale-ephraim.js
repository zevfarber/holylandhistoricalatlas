// Maʿale Efrayim, on the ridge above the Jordan valley, east of the hills of Samaria: an Israeli settlement founded
// in 1978 on the Allon Road. The Bedouin and villagers of the area and any removal: brief asks (own exact stop if any).
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ridge above the valley", from:1517, to:1967, ruler:"The Ottoman Empire, the British Mandate, then Jordan (from 1948)", tint:"#cdb8a2", note:"Grazing land on the eastern slopes above the Jordan valley, used by Bedouin and by villagers of the hills (which, to anchor)."},
  {name:"Israeli military rule", from:1967, to:1978, exactFrom:true, ruler:"Israel (military government)", tint:"#c9c0d8", note:"In June 1967 Israel takes the West Bank; the Jordan valley comes under Israeli military rule (to anchor)."},
  {name:"Settlement", from:1978, to:2026, exactFrom:true, ruler:"Israel (military government, then Civil Administration); Area C from 1995", tint:"#c9c0d8", note:"In 1978 Israel founds Maʿale Efrayim on the ridge, by the Allon Road (to anchor). How its land was taken, and what the Bedouin and villagers of the area say about it, is still being researched; each side will be given in its own words. Popular culture and memory, on every side (to anchor)."}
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
  {id:"town", at:[35.4034, 32.0708], side:"right", phases:[
    ...perPeriod(1978, 2027, {name:"Maʿale Efrayim", state:"active", blurb:"The settlement, a local council. Position: OpenStreetMap relation 11994847.", known:"general", basis:"General knowledge."})
  ]},
  {id:"land", at:[35.4034, 32.0708], side:"left", phases:[
    ...perPeriod(1517, 1978, {name:"(no village yet)", state:"active", blurb:"Grazing land above the Jordan valley. Position: OpenStreetMap relation 11994847.", known:"consensus", basis:"Ottoman, Mandate and Jordanian records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1978, to:2027, name:"Maʿale Efrayim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"מעלה אפרים Maʿale Efrayim", lang:"Hebrew", when:"1978 to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "maale-ephraim", name: "Maʿale Efrayim", title: "Maʿale Efrayim through time",
  tri: [{t:"מעלה אפרים", lang:"he"}, {t:"معاليه أفرايم", lang:"ar"}, {t:"Maʿale Efrayim"}],
  center: [35.4034, 32.0708], zoom: 14, start: 0.5,
  labelAt: [35.4034, 32.0730], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Maʿale Efrayim · מעלה אפרים"
});
})();
