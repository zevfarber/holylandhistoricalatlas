// Jisr az-Zarqa: the Arab village on the coast at the mouth of the Zarqa (Crocodile) river, settled in the 1920s by the
// Ghawarna of the Kabara marshes when the marshes were drained, and one of the few coastal Arab villages not emptied in 1948.
// Started 21 Dec 2026 (first lean pass, city pipeline; Zev's request, 16 Dec). Hard items in brief jisr-zarqa: the move
// from the marshes, c. 1924 (removal, bare frame; Bentley, Jerusalem Quarterly 88, citing Forman and Kedar 2003, to read),
// 1948 (bare frame), the Caesarea earth wall. Routine items in jisr-zarqa-routine (HELD). Position: OpenStreetMap; the
// marsh position approximate. PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"People of the marshes", from:1800, to:1924, ruler:"The Ottoman Empire, then British rule", tint:"#cdb8a2", note:"The Ghawarna, buffalo herders and reed-mat makers, live by the Kabara marshes of the Zarqa river, south of the Carmel (to anchor). When they came here is still being researched."},
  {name:"c. 1924", from:1924, to:1925, exact:true, ruler:"British Mandate", tint:"#d6c2a0", note:"The Palestine Jewish Colonisation Association drains the Kabara marshes, and the Ghawarna who lived there are moved to the coast at Jisr az-Zarqa after a dispute over the land (to anchor). How and on what terms they were moved is contested and still being researched; each side's account is being gathered, and nothing more is shown until each side is anchored."},
  {name:"British", from:1925, to:1948, ruler:"British Mandate (Haifa district)", tint:"#d8b4b4", note:"The village of Jisr az-Zarqa, ‘the bridge over the Zarqa’, grows on the coast by the river mouth (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"Contested, then Israel", tint:"#d6c2a0", note:"In 1948 most Arab villages of this coast, among them Tantura and Kabara, are emptied of their people, while Jisr az-Zarqa and al-Fureidis remain (to anchor). Why these two stayed, and what happened to their neighbours, is contested; each side's account is being gathered, and nothing more is shown until each side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Jisr az-Zarqa is today the only Arab locality on Israel's Mediterranean coast (to anchor). It becomes a local council (year to anchor); an earth bank built about 2002 separates it from Caesarea to the south (to anchor; each side's words to gather). Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[2] = {"site": "marsh", "status": "draft", "claim": "A British government report of 1930 says the Palestine Jewish Colonisation Association received a concession in 1921 to drain the Kabara swamp, and that by 1930 the drained land was under crops; it does not mention the people who had lived by the marsh.", "quote": "In 1921 the Association obtained a concession for the manufacture of salt at Athlit, for the drainage of the Kabbara swamp and for the development of the Caesarea sanddunes.", "where": "Sir John Hope Simpson, Palestine: Report on Immigration, Land Settlement and Development, Cmd. 3686 (London, 1930), ch. V, ‘The Kabbara concession’ (scan: content.ecf.org.il M00925).", "also": [{"claim": "The same report gives the size of the concession.", "quote": "The total extent of land included in the Kabbara concession was 5,170 dunams, and in addition the P.I.C.A. already owned 2,300 dunams adjoining.", "where": "Hope Simpson report, ch. V."}]};

const SITES = [
  {id:"village", at:[34.91137, 32.53775], side:"left", phases:[
    ...perPeriod(1924, 2027, {name:"Jisr az-Zarqa", state:"active", blurb:"The village on the coast by the mouth of the Zarqa. Position: OpenStreetMap.", known:"consensus", basis:"Mandate records and general knowledge (to cite)."})
  ]},
  {id:"marsh", at:[34.955, 32.525], side:"right", phases:[
    ...perPeriod(1800, 1924, {name:"Kabara marshes (Ghawarna)", state:"active", blurb:"The marshes of the Zarqa where the Ghawarna lived. Position very approximate.", known:"consensus", basis:"To cite (Bentley, Jerusalem Quarterly 88)."}),
    ...perPeriod(1924, 2027, {name:"Kabara (drained marsh)", state:"ruin", blurb:"Drained in the 1920s. Position very approximate.", known:"consensus", basis:"To cite."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1924, name:"Kabara marshes"},
  {from:1924, to:2027, name:"Jisr az-Zarqa"}
];

const EXTENTS = [];

const NAMES = [
  {form:"جسر الزرقاء Jisr az-Zarqāʾ", lang:"Arabic", when:"From the 1920s", anchor:"‘The bridge over the Zarqa’, the blue river (to cite)."},
  {form:"ג'סר א-זרקא Jisr a-Zarqa", lang:"Hebrew", when:"Today", anchor:"General knowledge."},
  {form:"נחל תנינים Naḥal Tanninim", lang:"Hebrew", when:"Today (the river)", anchor:"The Crocodile river (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "jisr-zarqa", name: "Jisr az-Zarqa", title: "Jisr az-Zarqa through time",
  tri: [{t:"ג'סר א-זרקא", lang:"he"}, {t:"جسر الزرقاء", lang:"ar"}, {t:"Jisr az-Zarqa"}],
  center: [34.9300, 32.5320], zoom: 13.0, start: 0.1, mapAt: [34.91137, 32.53775],
  labelAt: [34.9080, 32.5430], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kabara · Jisr az-Zarqa"
});
})();
