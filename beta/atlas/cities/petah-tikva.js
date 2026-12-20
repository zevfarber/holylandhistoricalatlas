// Petah Tikva (Mulabbis): the Jewish colony of 1878 on the land of Mulabbis by the Yarkon springs, abandoned and refounded
// in 1883; the attack of May 1921; the village of Fajja, emptied in 1948. Started 20 Dec 2026 (first lean pass, city
// pipeline; Zev's request, 15 Dec). Hard items in brief petah-tikva: 1948 Fajja (bare frame until each side is anchored),
// 1921, whether the Ottomans moved people out in 1917–18 (a removal stop if so), the people of Mulabbis in 1878. Routine
// items in petah-tikva-routine (HELD). Positions: town from OpenStreetMap; Fajja approximate, to check. PERIOD_ANCHORS null.
(function(){

const STOPS = [
  {name:"Mulabbis", from:1800, to:1878, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"A small Arab village, Mulabbis (Umm Labbis), stands near the Yarkon springs in a marshy land (to anchor). When it began is not known here."},
  {name:"First colony", from:1878, to:1882, ruler:"The Ottoman Empire", tint:"#d4c3a4", note:"Jews from Jerusalem buy the land of Mulabbis and found Petah Tikva, ‘door of hope’ (Hosea 2:17), in 1878 (to anchor). Malaria, drought and debt soon drive most settlers away (to anchor). What became of the people of Mulabbis is still being researched."},
  {name:"Refounded", from:1882, to:1917, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"Settlers come back in 1882–83, first living at Yehud and then on the old site, helped from 1883 by Baron Edmond de Rothschild (dates to anchor). The colony grows into the ‘mother of the colonies’ with orange groves and Arab and Jewish workers."},
  {name:"War and Ottoman front", from:1917, to:1918, ruler:"The Ottoman Empire, then British conquest", tint:"#d8a898", note:"Jews expelled from Jaffa and Tel Aviv in April 1917 find shelter in Petah Tikva and nearby colonies. Late in 1917 the front between the Ottoman and British armies runs along the Yarkon close by; whether the colony's people were made to leave is still being researched."},
  {name:"British", from:1918, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Petah Tikva becomes a large town of citrus groves (figures to anchor). On 5 May 1921, in the days of the Jaffa riots, Arab villagers attack the colony and are driven back by its defenders and British forces; several are killed on both sides (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"Contested, then Israel", tint:"#d6c2a0", note:"The Arab village of Fajja, beside Petah Tikva, is emptied of its people in 1948 (to anchor). When and how is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Petah Tikva grows into one of Israel's largest cities (population to anchor). Popular culture and memory (to anchor)."}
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
  {id:"town", at:[34.88600, 32.08776], side:"left", phases:[
    ...perPeriod(1800, 1878, {name:"Mulabbis (village)", state:"active", blurb:"Arab village on the land later bought for the colony. Position: the colony's centre (approximate; the village's own spot to check).", known:"consensus", basis:"Survey of Western Palestine (to cite)."}),
    ...perPeriod(1878, 1949, {name:"Petah Tikva (colony)", state:"active", blurb:"The Jewish colony, from 1878.", known:"consensus", basis:"Founding records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Petah Tikva", state:"active", blurb:"City centre. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]},
  {id:"yarkon", at:[34.90209, 32.12253], side:"right", phases:[
    ...perPeriod(1800, 2027, {name:"Yarkon springs (Raʾs al-ʿAyn)", state:"active", blurb:"The springs and marshes north of the colony; part of the Yarkon national park today. Position: OpenStreetMap (park).", known:"general", basis:"General knowledge."})
  ]},
  {id:"fajja", at:[34.9050, 32.1000], side:"right", phases:[
    ...perPeriod(1800, 1948, {name:"Fajja", state:"active", blurb:"Arab village beside the colony. Position approximate, to check.", known:"consensus", basis:"Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Fajja (emptied 1948)", state:"ruin", blurb:"See the 1948 stop. Position approximate, to check.", known:"consensus", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1878, name:"Mulabbis"},
  {from:1878, to:2027, name:"Petah Tikva"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ملبّس Mulabbis", lang:"Arabic", when:"Ottoman", anchor:"Survey of Western Palestine (to cite)."},
  {form:"פתח תקוה Petah Tikva", lang:"Hebrew", when:"From 1878", anchor:"‘Door of hope’, after Hosea 2:17 (to quote)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "petah-tikva", name: "Petah Tikva", title: "Petah Tikva through time",
  tri: [{t:"פתח תקווה", lang:"he"}, {t:"بيتح تكفا", lang:"ar"}, {t:"Petah Tikva"}],
  center: [34.8950, 32.1000], zoom: 12.4, start: 0.1, mapAt: [34.88600, 32.08776],
  labelAt: [34.8800, 32.0800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Mulabbis · Petah Tikva"
});
})();
