// Metulla / al-Mutilla: the Druze village on the ridge above the Ḥula valley, the moshava founded in 1896 on its land,
// the 1920 flight in the fighting of the French–Arab war, the border town, and the evacuation of 2023–2025.
// Started 21 Dec 2026 (first lean pass, city pipeline; Zev's request, 16 Dec). Hard items in brief metulla: the 1896
// departure of the Druze tenants (removal, bare frame), 1920 (removal, bare frame; twin of the borders map's dep1920),
// 2023–2025 evacuation (removal). Routine items in metulla-routine (HELD). Position: OpenStreetMap.
// PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"al-Mutilla (Druze village)", from:1800, to:1896, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A Druze village, al-Mutilla, stands on the ridge at the north end of the Ḥula valley; its people farm land held by an owner from outside the village (to anchor). When the village began is still being researched."},
  {name:"1896", from:1896, to:1897, exact:true, ruler:"The Ottoman Empire", tint:"#d6c2a0", note:"Baron Edmond de Rothschild's officials buy the land of al-Mutilla, and its Druze tenant farmers leave the village (to anchor). How they left, and on what terms, is contested and still being researched; each side's account is being gathered, and nothing more is shown until each side is anchored."},
  {name:"Moshava", from:1896, to:1918, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Jewish settlers found the moshava of Metulla in 1896 on the bought land (to anchor)."},
  {name:"1920", from:1920, to:1921, exact:true, ruler:"Contested (French and Arab forces; the Allied zones)", tint:"#d6c2a0", note:"In the fighting of early 1920 in the Upper Galilee, the time of Tel Ḥai, Metulla's Jewish settlers leave for a time (to anchor). What happened is contested; each side's account is being gathered, and nothing more is shown until each side is anchored."},
  {name:"British", from:1921, to:1948, ruler:"French zone until 1923, then the British Mandate", tint:"#d8b4b4", note:"The border agreed between Britain and France (1920, marked 1923) puts Metulla inside Palestine, at its northern tip (to anchor)."},
  {name:"Israel", from:1948, to:2023, ruler:"Israel", tint:"#b4c6e0", note:"A border town on the Lebanese line. The ‘Good Fence’ crossing opens here in 1976 (to anchor). Popular culture and memory (to anchor)."},
  {name:"2023 evacuation", from:2023, to:2025, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"In October 2023, during the exchanges of fire with Hezbollah, Metulla's residents are evacuated under a government decision; returns begin in 2025 (to anchor). Damage and the number who came back are still being researched."},
  {name:"After the return", from:2025, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Residents return to Metulla from 2025 (to anchor)."}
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
PERIOD_ANCHORS[6] = {"site": "town", "status": "draft", "claim": "By November 2024 Metulla, a town of about 2,000, had stood empty since the Hezbollah shelling began in October 2023; its council head said most of its buildings were destroyed.", "quote": "more than 350 — or some 60 percent — of homes and other municipal buildings have been totally destroyed.", "where": "Council head David Azoulai and residents to AFP, in ‘In the ghost town of Metula, over 60% of buildings have been destroyed by Hezbollah’, The Times of Israel (AFP and ToI Staff), 10 November 2024. A resident, Galit Yosef, says she left on 16 October 2023.", "more": ["The government decision ordering the evacuation (number and date), official figures for those who returned in 2025, and Hezbollah's own statements on firing at Metulla are still being researched."]};

const SITES = [
  {id:"town", at:[35.57795, 33.27998], side:"left", phases:[
    ...perPeriod(1800, 1896, {name:"al-Mutilla (Druze village)", state:"active", blurb:"The Druze village on the ridge. Position: today's town (approximate).", known:"consensus", basis:"19th-century travellers and the Survey of Western Palestine (to cite)."}),
    ...perPeriod(1896, 2027, {name:"Metulla", state:"active", blurb:"The moshava founded in 1896, then the border town. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1896, name:"al-Mutilla"},
  {from:1896, to:2027, name:"Metulla"}
];

const EXTENTS = [];

const NAMES = [
  {form:"المطلة al-Muṭilla", lang:"Arabic", when:"Ottoman", anchor:"‘The overlooking one’ (to cite)."},
  {form:"מטולה Metulla", lang:"Hebrew", when:"From 1896", anchor:"General knowledge."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "metulla", name: "Metulla", title: "Metulla through time",
  tri: [{t:"מטולה", lang:"he"}, {t:"المطلة", lang:"ar"}, {t:"Metulla"}],
  center: [35.5780, 33.2780], zoom: 13.6, start: 0.1, mapAt: [35.57795, 33.27998],
  labelAt: [35.5740, 33.2830], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "al-Mutilla · Metulla"
});
})();
