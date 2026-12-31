// Ariel, in the hills of Samaria between Nablus and the coast: an Israeli settlement founded in 1978, declared a city
// in 1998, with a university; built on hill land claimed by the nearby Palestinian villages (Salfit, Iskaka, Marda, Kifl Haris).
// The land dispute is given in each side's own words once anchored. No removal of a population found so far (brief asks).
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village lands", from:1517, to:1967, ruler:"The Ottoman Empire, the British Mandate, then Jordan (from 1948)", tint:"#cdb8a2", note:"Hill land of olive groves and grazing between the villages of Salfit, Iskaka, Marda and Kifl Haris (which village's land lies where, to anchor)."},
  {name:"Israeli military rule", from:1967, to:1978, exactFrom:true, ruler:"Israel (military government)", tint:"#c9c0d8", note:"In June 1967 Israel takes the West Bank; the hills come under Israeli military rule (to anchor)."},
  {name:"Settlement", from:1978, to:1998, exactFrom:true, exactTo:true, ruler:"Israel (military government, then Civil Administration); Area C from 1995", tint:"#c9c0d8", note:"In 1978 Israeli settlers found Ariel on the ridge (to anchor). How its land was taken, and what the nearby villages say about it, is still being researched; each side will be given in its own words. Under the Oslo accords the town lies in Area C (to anchor)."},
  {name:"City", from:1998, to:2026, exactFrom:true, ruler:"Israel (Civil Administration; Area C)", tint:"#c9c0d8", note:"Ariel is declared a city in 1998 (to anchor); its college becomes Ariel University (to anchor). The separation barrier is planned to loop around it (to anchor). Popular culture and memory, on every side (to anchor)."}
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
  {id:"town", at:[35.1851, 32.1061], side:"right", phases:[
    ...perPeriod(1978, 2027, {name:"Ariel", state:"active", blurb:"The settlement, a city from 1998. Position: OpenStreetMap relation 10011903.", known:"general", basis:"General knowledge."})
  ]},
  {id:"hills", at:[35.1851, 32.1061], side:"left", phases:[
    ...perPeriod(1517, 1978, {name:"(no town yet)", state:"active", blurb:"Hill land of the nearby villages. Position: OpenStreetMap relation 10011903.", known:"consensus", basis:"Ottoman, Mandate and Jordanian records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1978, to:2027, name:"Ariel"}
];

const EXTENTS = [];

const NAMES = [
  {form:"אריאל Ariel", lang:"Hebrew", when:"1978 to today", anchor:"To cite."},
  {form:"أريئيل Ariel", lang:"Arabic", when:"1978 to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "ariel", name: "Ariel", title: "Ariel through time",
  tri: [{t:"אריאל", lang:"he"}, {t:"أريئيل", lang:"ar"}, {t:"Ariel"}],
  center: [35.1851, 32.1061], zoom: 14, start: 0.5,
  labelAt: [35.1851, 32.1085], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ariel · אריאל · أريئيل"
});
})();
