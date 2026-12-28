// Sderot and Najd: the Arab village of Najd on the coastal plain east of Gaza, emptied in May 1948 (own stop, bare frame);
// Sderot, a development town founded 1951 near its lands; rocket and mortar fire from Gaza from 2001 (own period);
// 7 October 2023 (own event stop, DYNAMITE: bare frame) and the evacuation of the town that followed (own stop, bare frame).
// Started 27 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Najd", from:1596, to:1917, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"A Muslim village on the plain east of Gaza, in the district of Gaza (Ottoman records and travellers, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Gaza district)", tint:"#d8b4b4", note:"A farming village of the Gaza district (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In May 1948 the people of Najd leave or are driven out, many to Gaza. Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Development town", from:1949, to:2001, ruler:"Israel", tint:"#b4c6e0", note:"A transit camp for immigrants is set up near Najd's lands in 1951 and grows into the town of Sderot, home to immigrants from North Africa, Kurdistan and Iran, and later from the former Soviet Union and Ethiopia (to anchor). Its music scene becomes known across Israel (to anchor)."},
  {name:"Under fire", from:2001, to:2023, ruler:"Israel", tint:"#c9c0d8", note:"From 2001 rockets and mortars fired from Gaza fall on Sderot; the town builds shelters at bus stops and playgrounds (to anchor). Each side's own words on the fire and the response are still being gathered."},
  {name:"7 October 2023", from:2023, to:2024, exact:true, event:true, ruler:"Israel", tint:"#d8a898", note:"On 7 October 2023 Hamas-led gunmen from Gaza enter Sderot and people are killed in the town and at its police station (to anchor). Each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Evacuated, then return", from:2024, to:2026, exactFrom:true, ruler:"Israel", tint:"#c9c0d8", note:"After 7 October most of Sderot's people are moved out by the government for months, and come back from 2024 (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"najd", at:[34.5700, 31.5290], side:"left", phases:[
    ...perPeriod(1596, 1948, {name:"Najd", state:"active", blurb:"The village. Position approximate (Wikipedia coordinates).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of Najd", state:"ruin", blurb:"See the 1948 stop. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"sderot", at:[34.5943, 31.5313], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Sderot", state:"active", blurb:"The town. Position: OpenStreetMap relation 13481563.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1596, to:1949, name:"Najd"},
  {from:1949, to:2027, name:"Sderot"}
];

const EXTENTS = [];

const NAMES = [
  {form:"نجد Najd", lang:"Arabic", when:"Ottoman period to 1948", anchor:"To cite."},
  {form:"שדרות Sderot", lang:"Hebrew", when:"From 1951", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "sderot", name: "Sderot", title: "Sderot and Najd through time",
  tri: [{t:"שדרות", lang:"he"}, {t:"سديروت", lang:"ar"}, {t:"Sderot"}],
  center: [34.585, 31.530], zoom: 13.4, start: 0.5,
  labelAt: [34.5943, 31.5345], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Sderot · Najd · שדרות · نجد"
});
})();
