// Tzur Hadassah, in the Judean hills west of Bethlehem, on the Israeli side of the 1949 armistice line: a community founded in
// 1960, named for the Hadassah women's organisation. Neighbours across the line: the Palestinian villages of Wadi Fukin and
// Husan. Wadi Fukin's people were emptied from it in 1948-49 (own exact stop, bare frame until every side is anchored) and
// came back in 1972 (to anchor). Land questions are given only in each side's own words.
// Started 1 Jan 2027 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Hill villages", from:1517, to:1948, ruler:"The Ottoman Empire, then the British Mandate (Jerusalem district)", tint:"#cdb8a2", note:"The hills here belong to the lands of Arab villages, among them Wadi Fukin and Husan (Ottoman and Mandate records, to anchor)."},
  {name:"Wadi Fukin, 1948", from:1948, to:1950, exact:true, ruler:"War; the armistice line of 1949", tint:"#d6c2a0", note:"In 1948–49, around the war and the drawing of the armistice line, the people of Wadi Fukin leave their village or are driven out (to anchor). Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"On the line", from:1950, to:1967, ruler:"Israel (west of the line); Jordan (east of it)", tint:"#b4c6e0", note:"The armistice line runs between these hills. In 1960 the community of Tzur Hadassah is founded on the Israeli side, named for the Hadassah women's organisation (to anchor)."},
  {name:"After 1967", from:1967, to:2026, exactFrom:true, ruler:"Israel; the villages east of the line under Israeli rule, then partly the Palestinian Authority", tint:"#b4c6e0", note:"After 1967 the line is open; people of Wadi Fukin return to their village in the early 1970s (to anchor). Tzur Hadassah grows into a large community; land, water and the separation barrier are contested, and are given only in each side's own words (to anchor). Popular culture and memory, on every side (to anchor)."}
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
  {id:"town", at:[35.0948, 31.7157], side:"left", phases:[
    ...perPeriod(1950, 2027, {name:"Tzur Hadassah", state:"active", blurb:"The community. Position: OpenStreetMap relation 15979563.", known:"general", basis:"General knowledge."})
  ]},
  {id:"wadi-fukin", at:[35.1035, 31.7074], side:"right", phases:[
    ...perPeriod(1517, 2027, {name:"Wadi Fukin", state:"active", blurb:"The Palestinian village across the line. Position: OpenStreetMap node 431633191.", known:"consensus", basis:"Village Statistics 1945 lists it (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:1950, name:"Wadi Fukin lands"},
  {from:1950, to:2027, name:"Tzur Hadassah"}
];

const EXTENTS = [];

const NAMES = [
  {form:"צור הדסה Tzur Hadassah", lang:"Hebrew", when:"1960 to today", anchor:"To cite."},
  {form:"وادي فوكين Wādī Fūkīn", lang:"Arabic", when:"the neighbouring village", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tzur-hadassah", name: "Tzur Hadassah", title: "Tzur Hadassah through time",
  tri: [{t:"צור הדסה", lang:"he"}, {t:"تسور هداسا", lang:"ar"}, {t:"Tzur Hadassah"}],
  center: [35.099, 31.712], zoom: 14, start: 0.5,
  labelAt: [35.0948, 31.7185], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tzur Hadassah · Wadi Fukin · צור הדסה · وادي فوكين"
});
})();
