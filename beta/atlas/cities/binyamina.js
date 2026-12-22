// Binyamina: moshava founded 1922 by PICA at the foot of the southern Carmel, east of the Kabara marshes, in the same
// Rothschild drive that drained them (links: jisr-zarqa, zikhron). Started 22 Dec 2026 (first lean pass, city pipeline;
// Zev's request, 21 Dec). Hard items in brief binyamina: the c. 1924 move of the Ghawarna marsh-dwellers (twin of
// jisr-zarqa's stop; bare frame), Khirbat al-Shuna (emptied 1948; bare frame). Routine items in binyamina-routine (HELD).
// Positions: town and Khirbat al-Shuna from Wikipedia coordinates; marsh point as in jisr-zarqa.js (approximate).
// PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Marshes and hills", from:1800, to:1922, ruler:"The Ottoman Empire, then British rule", tint:"#cdb8a2", note:"East of the coast, the Kabara marshes of the Zarqa river lie below the southern Carmel; the Ghawarna, buffalo herders and reed-mat makers, live by them (see Jisr az-Zarqa), and a small hamlet, Khirbat al-Shuna, stands on the slope (to anchor)."},
  {name:"Moshava founded", from:1922, to:1924, ruler:"British Mandate", tint:"#b4c6e0", note:"The Palestine Jewish Colonisation Association (PICA) founds Binyamina in 1922, named after Baron Edmond (Binyamin) de Rothschild, with settlers of the Third Aliyah and from Zikhron Yaʿakov (to anchor). PICA holds a 1921 concession to drain the Kabara marshes (Hope Simpson report, 1930: see Jisr az-Zarqa)."},
  {name:"c. 1924", from:1924, to:1925, exact:true, ruler:"British Mandate", tint:"#d6c2a0", note:"As the Kabara marshes are drained, the Ghawarna who lived there are moved to the coast at Jisr az-Zarqa after a dispute over the land (see Jisr az-Zarqa). Whether any of their land or homes lay within Binyamina's lands, and how and on what terms they were moved, is contested and still being researched; nothing more is shown until every side is anchored."},
  {name:"Moshava", from:1925, to:1948, ruler:"British Mandate", tint:"#b4c6e0", note:"A farming moshava of orchards and vineyards on the drained land, with a railway station on the coastal line (to anchor). The 1931 census counts Khirbat al-Shuna's Muslim inhabitants under Zikhron Yaʿakov (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"British Mandate, then Israel", tint:"#d6c2a0", note:"Khirbat al-Shuna, the hamlet beside Binyamina, is emptied of its people in March 1948 (to anchor). How and why is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Binyamina grows as a local council and merges with Givʿat ʿAda in 2003 as Binyamina-Givʿat ʿAda (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"town", at:[34.94500, 32.52222], side:"left", phases:[
    ...perPeriod(1922, 2027, {name:"Binyamina", state:"active", blurb:"The moshava, today Binyamina-Givʿat ʿAda. Position: Wikipedia coordinates.", known:"general", basis:"General knowledge; founding year to anchor."})
  ]},
  {id:"marsh", at:[34.955, 32.525], side:"right", phases:[
    ...perPeriod(1800, 1924, {name:"Kabara marshes", state:"active", blurb:"The marshes of the Zarqa river, home of the Ghawarna. Position approximate.", known:"consensus", basis:"Hope Simpson report 1930 (on the concession; see Jisr az-Zarqa)."}),
    ...perPeriod(1924, 1925, {name:"Kabara marshes (c. 1924)", state:"ruin", blurb:"Drained; the Ghawarna moved to Jisr az-Zarqa: see the c. 1924 stop. Position approximate.", known:"general", basis:"To anchor.", see:[{city:"jisr-zarqa", site:"marsh", label:"Jisr az-Zarqa: the same move"}], seeHead:"Twin stop"}),
    ...perPeriod(1925, 2027, {name:"Drained land of Kabara", state:"active", blurb:"Fields and fish ponds. Position approximate.", known:"general", basis:"General knowledge."})
  ]},
  {id:"shuna", at:[34.94750, 32.53472], side:"left", phases:[
    ...perPeriod(1800, 1948, {name:"Khirbat al-Shuna", state:"active", blurb:"Small Arab hamlet on the slope; 1922 census ‘Shuneh’. Position: Wikipedia coordinates (approximate).", known:"consensus", basis:"Census of 1922 and 1931 (to cite)."}),
    ...perPeriod(1948, 1949, {name:"Khirbat al-Shuna (1948)", state:"ruin", blurb:"Emptied in March 1948: see the 1948 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"Shuni (site of Khirbat al-Shuna)", state:"ruin", blurb:"Today Shuni park.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1922, name:"Kabara"},
  {from:1922, to:2027, name:"Binyamina"}
];

const EXTENTS = [];

const NAMES = [
  {form:"בנימינה Binyamina", lang:"Hebrew", when:"From 1922", anchor:"After Baron Edmond (Binyamin) de Rothschild (to cite)."},
  {form:"كبارة Kabāra", lang:"Arabic", when:"Ottoman and British", anchor:"The marshes east of the coast (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "binyamina", name: "Binyamina", title: "Binyamina through time",
  tri: [{t:"בנימינה", lang:"he"}, {t:"بنيامينا", lang:"ar"}, {t:"Binyamina"}],
  center: [34.948, 32.527], zoom: 13.4, start: 0.1,
  labelAt: [34.945, 32.517], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kabara · Binyamina"
});
})();
