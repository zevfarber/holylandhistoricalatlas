// Iqrit: Greek Catholic (Melkite) village in the Upper Galilee hills near the Lebanese border. Taken in Operation Hiram
// (31 Oct 1948); its people moved to al-Rama in November 1948 with a promise of return; they win in the Supreme Court in
// July 1951, but the houses are blown up on 25 December 1951; the church stays, used for prayer, burials and, since 2012,
// by young people who live beside it. Twin of Kafr Birʿim. Started 24 Dec 2026 (first lean pass, city pipeline, round 2).
// Removal stop: "November 1948" (bare frame). The 1951 demolition is its own exact stop. PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Village", from:1550, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A village on a hill above the Wadi Qarn, in the hills of the Upper Galilee (Ottoman register and travellers, to anchor). By the 19th century its people are Greek Catholic Christians (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Acre district)", tint:"#d8b4b4", note:"A village close to the border with French Lebanon (1923), with its church of St Mary (figures to anchor)."},
  {name:"November 1948", from:1948, to:1949, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"After the Israeli army takes Iqrit on 31 October 1948, its people leave the village in early November 1948 for al-Rama. What they were told, by whom and why is told differently; each side's own words are being gathered."},
  {name:"Waiting to return", from:1949, to:1951, ruler:"Israel", tint:"#c9c0d8", note:"The villagers, now in al-Rama and elsewhere, ask to go home; on 31 July 1951 Israel's Supreme Court rules in their favour (case 64/51): no evacuation order had been issued by a responsible authority, as BADIL (2006) summarises the ruling. The ruling's own words are still being researched."},
  {name:"December 1951", from:1951, to:1952, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"In December 1951 the houses of Iqrit are blown up by the Israeli army; only the church is left. Israeli papers published by Akevot give the dates: an army engineer told the Eilon police on 17 December that the work would start on the 18th, and a 1977 Prime Minister's Office memo dates it 25 December. Each side's own words are still being researched."},
  {name:"The church and the return", from:1952, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The church stands on the hill; the villagers' descendants hold prayers, summer camps and burials there and keep asking to return; governments and committees consider it again and again (to anchor). Since 2012 young people of Iqrit stay beside the church (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"village", at:[35.2737, 33.0752], side:"right", phases:[
    ...perPeriod(1550, 1948, {name:"Iqrit", state:"active", blurb:"The village on its hill. Position: OpenStreetMap.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 1952, {name:"Iqrit (emptied)", state:"ruin", blurb:"See the 1948 and 1951 stops.", known:"general", basis:"To anchor."}),
    ...perPeriod(1952, 2027, {name:"Iqrit (church and ruins)", state:"ruin", blurb:"The church of St Mary (OpenStreetMap node 10726594468) and the ruined village. Position: OpenStreetMap.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1550, to:2027, name:"Iqrit"}
];

const EXTENTS = [];

const NAMES = [
  {form:"إقرث Iqrith", lang:"Arabic", when:"Ottoman period to today", anchor:"To cite."},
  {form:"איקרית Iqrit", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "iqrit", name: "Iqrit", title: "Iqrit through time",
  tri: [{t:"איקרית", lang:"he"}, {t:"إقرث", lang:"ar"}, {t:"Iqrit"}],
  center: [35.2737, 33.0752], zoom: 14.6, start: 0.5,
  labelAt: [35.2737, 33.0770], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Iqrit · إقرث · איקרית"
});
})();
