// Susya / Khirbet Susiya: city data for the shared beta atlas map. Started 17 Dec 2026 (first lean pass, city pipeline).
// Zev (14 Dec): "very controversial". DYNAMITE RULE for every removal stop: each its own stop, no unanchored claim,
// never one-sided. The 1986 and 2001 stops show only a bare frame until each side is anchored (brief susya, Grok).
// Three places: the ancient town and synagogue (Khirbet Susya, an archaeological park since 1986), the Palestinian
// village of Susiya south-east of it, and the Israeli settlement of Susya (1983). Positions from OpenStreetMap.
// No quotes from memory: PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Late Roman and Byzantine", from:300, to:640, ruler:"Rome, then the Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"A Jewish town of the southern Hebron hills, with a large synagogue with mosaic floors and Hebrew and Aramaic inscriptions."},
  {name:"Early Islamic", from:640, to:1100, ruler:"The caliphates", tint:"#c9d6a6", note:"The town lives on into the early Islamic period and then dwindles. Part of the synagogue is later used as a mosque."},
  {name:"Ruin", from:1100, to:1948, ruler:"The Crusaders, Ayyubids, Mamluks, Ottomans, then the British Mandate", tint:"#cdb8a2", note:"Khirbet Susya is a ruin in the hills south of Yatta. Who lived in and around its caves, and since when, is told differently."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed in 1950; contested)", tint:"#c8b9a8", note:"The area is part of the West Bank under Jordan."},
  {name:"Israeli rule", from:1967, to:1986, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. The synagogue is excavated from 1971, and the Israeli settlement of Susya is founded nearby in 1983. The terms used for this rule are contested."},
  {name:"1986", from:1986, to:1987, exact:true, ruler:"Israel (military government; contested)", tint:"#d6c2a0", note:"The ancient site is declared an archaeological park, and the people living there leave it. How and why is told differently; each side's account will be shown once anchored."},
  {name:"Israeli rule", from:1987, to:2001, ruler:"Israel (military government, Area C from 1995; contested)", tint:"#c9c0d8", note:"The Palestinian village of Susiya stands on farmland south-east of the ancient site; the settlement and the park stand beside it."},
  {name:"2001", from:2001, to:2002, exact:true, ruler:"Israel (Area C; contested)", tint:"#d6c2a0", note:"In 2001 residents of Susiya are removed again. How and why is told differently; each side's account will be shown once anchored."},
  {name:"Since 2001", from:2002, to:2026, ruler:"Israel (Area C; contested)", tint:"#c9c0d8", note:"The village, the settlement and the park stand side by side. Demolition orders and court cases over the village continue. Each side's account will be shown once anchored."}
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

const PERIOD_ANCHORS = [null, null, null, null, null, null, null, null, null];

const SITES = [
  {id:"ancient", at:[35.10185, 31.40632], side:"left", phases:[
    ...perPeriod(300, 1100, {name:"Susya (ancient town and synagogue)", state:"active", blurb:"A Jewish town with a large synagogue, later partly a mosque.", known:"consensus", basis:"Excavations from 1971 (S. Gutman, Z. Yeivin, E. Netzer; to cite)."}),
    ...perPeriod(1100, 1986, {name:"Khirbet Susya (ruin)", state:"ruin", blurb:"The ruined town and its caves.", known:"consensus", basis:"Survey of Western Palestine (to cite)."}),
    {from:1986, to:1987, exactFrom:true, exactTo:true, name:"Khirbet Susya (1986)", state:"ruin", blurb:"Declared an archaeological park. Contested: see the 1986 stop."},
    ...perPeriod(1987, 2027, {name:"Susya archaeological park", state:"ruin", blurb:"The ancient synagogue and town, an Israeli archaeological park.", basis:"General knowledge."})
  ]},
  {id:"village", at:[35.10870, 31.40111], side:"right", phases:[
    ...perPeriod(1986, 2027, {name:"Susiya (Palestinian village)", state:"active", blurb:"Tents, shelters and cisterns on farmland south-east of the ancient site. Contested: see the 1986 and 2001 stops. Position: OpenStreetMap.", basis:"General knowledge; to anchor."})
  ]},
  {id:"settlement", at:[35.11354, 31.39195], side:"right", phases:[
    {from:1983, to:1986, name:"Susya (Israeli settlement)", state:"active", blurb:"Founded in 1983. The terms used for settlements are contested.", basis:"General knowledge; to anchor."},
    ...perPeriod(1986, 2027, {name:"Susya (Israeli settlement)", state:"active", blurb:"Founded in 1983. The terms used for settlements are contested.", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:300,  to:1100, name:"Susya"},
  {from:1100, to:1983, name:"Khirbet Susya"},
  {from:1983, to:2027, name:"Susya · Susiya"}
];

const EXTENTS = [
  {cls:"town", from:300, to:1100, ring:oval(35.1020, 31.4060, 0.0030, 0.0022)}
];

const NAMES = [
  {form:"סוסיא Susya", lang:"Hebrew", when:"Modern", anchor:"The settlement's and the park's name (general knowledge); the ancient Hebrew name of the town is debated (to anchor)."},
  {form:"سوسيا Susiya", lang:"Arabic", when:"Modern", anchor:"Khirbet Susiya, the ruin's Arabic name, and the village (to anchor)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "susya", name: "Susya", title: "Susya and Susiya through time",
  tri: [{t:"סוסיא", lang:"he"}, {t:"سوسيا", lang:"ar"}, {t:"Susya · Susiya"}],
  center: [35.1075, 31.4000], zoom: 14.2, start: 0.1,
  labelAt: [35.1060, 31.4085], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Susya · Khirbet Susiya"
});
})();
