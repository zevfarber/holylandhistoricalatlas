// Deir Yassin: an Arab village west of Jerusalem, across a valley from the Jewish neighbourhood of Givat Shaul; attacked by
// Irgun and Lehi forces on 9 April 1948 and emptied; its surviving buildings became the Kfar Shaul mental health centre.
// Started 23 Dec 2026 (first lean pass, city pipeline, round 1). ZEV (11 Dec): very, very sensitive; DYNAMITE rule: the 1948
// stop is a bare frame, no claims, until every account is anchored in its own words (survivors; Kanaʿana/Bir Zeit 1987;
// Irgun/Lehi and Haganah reports; Tauber 2017/2021; Morris; Milstein). Tauber gets full play but no more weight than others.
// Hard items in brief deir-yassin; routine in deir-yassin-routine (HELD). Position approximate (Wikipedia). No quotes from memory.
(function(){

const STOPS = [
  {name:"Ottoman village", from:1800, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Deir Yassin is a small village on a hill west of Jerusalem (19th-century surveys, to anchor). When it began is still being researched."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"A village of stone-cutters and farmers, across the valley from the Jewish neighbourhood of Givat Shaul, founded in 1906 (to anchor). Its population in 1945 is to anchor."},
  {name:"9 April 1948", from:1948, to:1949, exact:true, ruler:"War, at the end of the British Mandate", tint:"#d6c2a0", note:"On 9 April 1948 forces of the Irgun and Lehi attack Deir Yassin, and the village is emptied of its people. What happened that day is among the most contested events of the war. Each side's accounts are being gathered, and nothing more is shown until every account is anchored in its own words."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Many of the village's stone buildings stand inside the grounds of the Kfar Shaul mental health centre, opened in the 1950s (to anchor). Jerusalem's Har Nof and Givat Shaul neighbourhoods grow around them. Popular culture and memory, on every side (to anchor)."}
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
  {id:"village", at:[35.1786, 31.7865], side:"right", phases:[
    ...perPeriod(1800, 1948, {name:"Deir Yassin", state:"active", blurb:"The village. Position approximate (Wikipedia coordinates).", known:"consensus", basis:"Surveys and Mandate statistics (to cite)."}),
    ...perPeriod(1948, 1949, {name:"Deir Yassin (1948)", state:"ruin", blurb:"See the 9 April 1948 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"Kfar Shaul (former Deir Yassin)", state:"active", blurb:"Village buildings inside a hospital's grounds. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1949, name:"Deir Yassin"},
  {from:1949, to:2027, name:"Deir Yassin (Kfar Shaul)"}
];

const EXTENTS = [];

const NAMES = [
  {form:"دير ياسين Dayr Yāsīn", lang:"Arabic", when:"Ottoman to 1948", anchor:"The village (to cite)."},
  {form:"דיר יאסין Deir Yassin", lang:"Hebrew", when:"Used today", anchor:"To cite."},
  {form:"כפר שאול Kfar Shaul", lang:"Hebrew", when:"From the 1950s (hospital, later neighbourhood)", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "deir-yassin", name: "Deir Yassin", title: "Deir Yassin through time",
  tri: [{t:"דיר יאסין", lang:"he"}, {t:"دير ياسين", lang:"ar"}, {t:"Deir Yassin"}],
  center: [35.1786, 31.7865], zoom: 15.2, start: 0.5,
  labelAt: [35.1786, 31.7865], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Deir Yassin · Kfar Shaul"
});
})();
