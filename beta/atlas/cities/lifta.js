// Lifta / Mei Neftoah: a village at the western entrance to Jerusalem, emptied in the winter of 1947–48, whose stone houses still
// stand. Started 12 Dec 2026 (first lean pass, automatic pipeline; 1948-villages subcategory).
// Pattern (Zev, 10 Dec): before → own stop for the emptying → after. The emptying stop shows only a bare frame until each side's
// account is anchored; no unanchored or one-sided claim (Zev, 11 Dec). Never fill quotes in from memory.
// Anchors come from Grok's report (brief: holylandatlas-research/briefs/lifta.md).
(function(){

const STOPS = [
  {name:"Spring of Nephtoah", from:-1000, to:-586, ruler:"The kingdom of Judah", tint:"#cba3b3", note:"The Book of Joshua draws the border between Judah and Benjamin past 'the spring of the waters of Nephtoah'; the spring at Lifta is usually identified with it."},
  {name:"Spring and fields", from:-586, to:1517, ruler:"Babylon, Persia, the Hellenistic kingdoms, Rome, Byzantium, the caliphates, the Crusaders, Ayyubids, then the Mamluks", tint:"#cdb8a2", note:"What stood here in these centuries is little known; it is asked in the research brief."},
  {name:"Ottoman village", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Lifta is a farming village of stone houses on the slope above the spring, in the district of Jerusalem."},
  {name:"British", from:1917, to:1947, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Lifta grows with Jerusalem, its neighbour to the east; some of its people build houses toward the city. It is one of the larger villages around Jerusalem."},
  {name:"1947–48", from:1947, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In the winter of 1947–48 Lifta is emptied of its people, who do not return. How and why this happened is told differently. The accounts are being gathered; each side's account will be shown here, in its own words, once it is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Many of the stone houses still stand empty on the slope, below the main road into Jerusalem. Plans to build a new neighbourhood in the village have been fought in court."}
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
  {id:"spring", at:[35.1970, 31.7950], side:"left", phases:[
    ...perPeriod(-1000, 2027, {name:"The spring (ʿAyn Lifta / Mei Neftoah)", state:"active", blurb:"The village spring and its pool. Position approximate.", known:"consensus", basis:"Identification with Joshua 15:9 (to quote); the spring itself."})
  ]},
  {id:"village", at:[35.1985, 31.7958], side:"right", phases:[
    ...perPeriod(1517, 1947, {name:"Lifta (village)", state:"active", blurb:"Stone houses on the slope above the spring. Position approximate.", known:"consensus", basis:"Ottoman register 1596; Survey of Western Palestine; Village Statistics 1945 (to cite)."}),
    ...perPeriod(1947, 1949, {name:"Lifta (1947–48)", state:"ruin", blurb:"See the 1947–48 stop: shown only as anchored.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1949, 2027, {name:"Lifta (empty houses)", state:"ruin", blurb:"Some of the village's houses still stand, empty.", known:"general", basis:"The site itself."})
  ]}
];

const CITY_NAMES = [
  {from:-1000, to:-586, name:"Nephtoah"},
  {from:-586,  to:1517, name:"(spring)"},
  {from:1517,  to:2027, name:"Lifta"}
];

const EXTENTS = [
  {cls:"town", from:1517, to:1949, ring:oval(35.1982, 31.7956, 0.0025, 0.0018)}
];

const NAMES = [
  {form:"מֵי נֶפְתּוֹחַ Mei Neftoaḥ", lang:"Hebrew (Bible)", when:"Iron Age", anchor:"Joshua 15:9; 18:15 (to quote)."},
  {form:"لفتا Lifta", lang:"Arabic", when:"Ottoman to today", anchor:"Ottoman register 1596; SWP (to quote)."},
  {form:"ליפתא Lifta / מי נפתוח", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = ["Whether the name Lifta keeps the old name Nephtoah is debated (to check)."];
const NAME_ALT = "Some link Lifta's name to Nephtoah; others do not. The brief asks who holds which view.";

ATLAS.addCity({
  id: "lifta", name: "Lifta", title: "Lifta through time",
  tri: [{t:"ליפתא", lang:"he"}, {t:"لفتا", lang:"ar"}, {t:"Lifta"}],
  center: [35.1978, 31.7955], zoom: 15.6, start: 0.7,
  labelAt: [35.1978, 31.7955], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Nephtoah · Lifta"
});
})();
