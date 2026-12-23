// Degania: the first kibbutz (kvutza), founded 1910 at Umm Juni where the Jordan leaves the Sea of Galilee; the Syrian
// attack of 20 May 1948 and the tank at the gate. Started 23 Dec 2026 (first lean pass, city pipeline, round 1).
// Brief degania asks whether Umm Juni's tenant farmers were moved when the land was bought (would be its own removal stop)
// and the 1948 battle in each side's words. Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Umm Juni", from:1800, to:1910, ruler:"The Ottoman Empire", tint:"#c9d4b0", note:"Umm Juni is a small Arab village of tenant farmers on the Jordan where it leaves the Sea of Galilee (to anchor). Its land is bought for the Jewish National Fund in the 1900s (to anchor); what became of its tenants is still being researched."},
  {name:"Degania founded", from:1910, to:1911, exact:true, ruler:"The Ottoman Empire", tint:"#b4c6e0", note:"In 1910 a group of young pioneers from the Hadera commune settles at Umm Juni and farms it together as a kvutza, the first collective settlement, later counted the first kibbutz (to anchor)."},
  {name:"The kvutza", from:1911, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#b4c6e0", note:"Degania moves in 1912 to its lasting site by the Jordan (to anchor); A. D. Gordon lives and works here, and Moshe Dayan is born here in 1915 (to anchor). A second kvutza, Degania Bet, is founded beside it in 1920 (to anchor)."},
  {name:"May 1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d8a898", note:"On 20 May 1948 the Syrian army, after taking nearby Samakh, attacks the Deganias with tanks; the attack is stopped at the gate of Degania Alef, where a Syrian tank still stands (to anchor). How it was stopped is told differently; each side's account is still being researched."},
  {name:"Kibbutz", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Degania Alef and Bet go on as kibbutzim; Degania Alef's industry and the move away from full collective life are part of the kibbutz movement's history (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"kibbutz", at:[35.5703, 32.7072], side:"right", phases:[
    ...perPeriod(1800, 1910, {name:"Umm Juni", state:"active", blurb:"Village of tenant farmers. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1910, 2027, {name:"Degania (Alef)", state:"active", blurb:"The first kvutza. Position approximate.", known:"general", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1910, name:"Umm Juni"},
  {from:1910, to:2027, name:"Degania"}
];

const EXTENTS = [];

const NAMES = [
  {form:"דגניה Degania", lang:"Hebrew", when:"From 1910", anchor:"From the word for grain (to cite)."},
  {form:"أم جوني Umm Jūnī", lang:"Arabic", when:"Before 1910", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "degania", name: "Degania", title: "Degania and Umm Juni through time",
  tri: [{t:"דגניה", lang:"he"}, {t:"دجانيا", lang:"ar"}, {t:"Degania"}],
  center: [35.5703, 32.7072], zoom: 14.4, start: 0.3,
  labelAt: [35.5703, 32.7055], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Umm Juni · Degania"
});
})();
