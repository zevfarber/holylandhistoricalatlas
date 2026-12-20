// Zikhron Yaʿakov (Zammarin): the Jewish colony of 1882 on the land of the village of Zammarin, Baron Rothschild's
// colony, the NILI ring of 1915–17, and two neighbouring Arab villages emptied in 1948 (Ṣabbārīn, Umm al-Zīnāt).
// Started 20 Dec 2026 (first lean pass, city pipeline; Zev's request, 15 Dec). Hard items in brief zikhron: 1948 (bare
// frame until each side is anchored), what became of Zammarin's tenant villagers in 1882 (a removal stop if they were
// moved), 1917 (NILI crackdown). Routine items in zikhron-routine (HELD). Positions: town and Ramat HaNadiv from
// OpenStreetMap (Nominatim, 20 Dec); Ṣabbārīn, Umm al-Zīnāt and the Aaronsohn house approximate. PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Village of Zammarin", from:1800, to:1882, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"A small Arab village, Zammārīn, stands on the ridge at the southern end of the Carmel (to anchor). When it began is not known here; older remains on the ridge are still being researched."},
  {name:"1882", from:1882, to:1883, exact:true, ruler:"The Ottoman Empire", tint:"#d8c4b4", note:"Jewish settlers from Romania buy the land of Zammarin and found a colony there (December 1882, to anchor). The village's tenant farmers lived on the land; what became of them is still being researched."},
  {name:"Rothschild's colony", from:1883, to:1915, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"Baron Edmond de Rothschild takes the colony under his care (1883) and it is named Zikhron Yaʿakov after his father, Jacob (James) (to anchor). Vineyards and a winery (1892) are its mainstay."},
  {name:"NILI", from:1915, to:1918, ruler:"The Ottoman Empire, then British conquest", tint:"#d8a898", note:"Aaron Aaronsohn, Sarah Aaronsohn and others of Zikhron run the NILI spy ring for the British. In autumn 1917 the Ottoman authorities uncover it and besiege the colony; Sarah Aaronsohn dies after torture in October 1917 (dates and accounts to anchor)."},
  {name:"British", from:1918, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"A Jewish town among Arab villages of the southern Carmel and Bilād al-Rūḥa (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"Contested, then Israel", tint:"#d6c2a0", note:"The Arab villages near Zikhron, among them Ṣabbārīn and Umm al-Zīnāt, are emptied of their people in 1948. When and how is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Rothschild and his wife are reburied at Ramat HaNadiv in 1954 (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"town", at:[34.95381, 32.57398], side:"left", phases:[
    ...perPeriod(1800, 1882, {name:"Zammārīn (village)", state:"active", blurb:"Arab village on the ridge. Position: the colony's centre, built on its land (approximate).", known:"consensus", basis:"Survey of Western Palestine (to cite)."}),
    ...perPeriod(1882, 1883, {name:"Zammarin (the new colony)", state:"active", blurb:"Land bought by settlers from Romania.", known:"consensus", basis:"Colony records (to cite)."}),
    ...perPeriod(1883, 2027, {name:"Zikhron Yaʿakov", state:"active", blurb:"The colony's main street (HaMeyasdim) and Ohel Yaʿakov synagogue. Position: OpenStreetMap.", known:"general", basis:"General knowledge; founding records to cite."})
  ]},
  {id:"aaronsohn", at:[34.9530, 32.5715], side:"right", phases:[
    ...perPeriod(1915, 2027, {name:"Aaronsohn house (NILI)", state:"active", blurb:"Home of the Aaronsohn family, today the NILI museum. Position approximate.", known:"general", basis:"General knowledge."})
  ]},
  {id:"nadiv", at:[34.94745, 32.55230], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Ramat HaNadiv", state:"active", blurb:"Memorial gardens and the tomb of Edmond and Adelaide de Rothschild.", known:"general", basis:"General knowledge."})
  ]},
  {id:"sabbarin", at:[35.0390, 32.5740], side:"right", phases:[
    ...perPeriod(1800, 1948, {name:"Ṣabbārīn", state:"active", blurb:"Arab village east of Zikhron. Position approximate.", known:"consensus", basis:"Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Ṣabbārīn (emptied 1948)", state:"ruin", blurb:"See the 1948 stop. Position approximate.", known:"consensus", basis:"To anchor."})
  ]},
  {id:"zinat", at:[35.0671, 32.6327], side:"right", phases:[
    ...perPeriod(1800, 1948, {name:"Umm al-Zīnāt", state:"active", blurb:"Arab village on the southern Carmel. Position approximate (at today's Elyakim).", known:"consensus", basis:"Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Umm al-Zīnāt (emptied 1948)", state:"ruin", blurb:"See the 1948 stop. Position approximate.", known:"consensus", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1883, name:"Zammarin"},
  {from:1883, to:2027, name:"Zikhron Yaʿakov"}
];

const EXTENTS = [];

const NAMES = [
  {form:"زمّارين Zammārīn", lang:"Arabic", when:"Ottoman", anchor:"Survey of Western Palestine (to cite)."},
  {form:"זכרון יעקב Zikhron Yaʿakov", lang:"Hebrew", when:"From 1883", anchor:"‘Memorial of Jacob’, after James (Jacob) de Rothschild (to anchor)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "zikhron", name: "Zikhron Yaʿakov", title: "Zikhron Yaʿakov through time",
  tri: [{t:"זכרון יעקב", lang:"he"}, {t:"زخرون يعكوف", lang:"ar"}, {t:"Zikhron Yaʿakov"}],
  center: [34.9950, 32.5950], zoom: 11.6, start: 0.1, mapAt: [34.95381, 32.57398],
  labelAt: [34.9600, 32.5800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Zammarin · Zikhron Yaʿakov"
});
})();
