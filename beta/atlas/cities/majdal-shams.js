// Majdal Shams: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass, city pipeline).
// A Druze town on the southern slope of Mount Hermon, in the Golan. Hard items for Grok (brief majdal-shams): the rocket strike of
// 27 July 2024 (DYNAMITE: bare frame until every side is anchored), 1967 (did anyone leave?), and the terms of rule since 1967.
// Routine stops: majdal-shams-routine (HELD for ChatGPT). Position of the town from OpenStreetMap; the football field not placed
// yet (the brief asks). No quotes from memory: PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Ottoman Druze village", from:1800, to:1918, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A Druze village high on the slope of Mount Hermon. When Druze families first settled here is not known here yet. In the 1840s the Druze of Daliyat al-Carmel are said to have fled to their co-religionists at Majdal Shams (see Daliyat al-Carmel)."},
  {name:"Arab government and French Mandate", from:1918, to:1946, ruler:"Faysal's Arab government in Damascus, then French Mandate Syria", tint:"#d8c4b4", note:"The Golan falls inside Syria. The Druze of the Hermon take part in the Great Syrian Revolt against France in 1925–27; what happened at Majdal Shams itself is to research."},
  {name:"Syria", from:1946, to:1967, ruler:"The Syrian Republic", tint:"#d8c4b4", note:"Majdal Shams is a Syrian Druze village in the Quneitra district."},
  {name:"1967", from:1967, to:1968, exact:true, ruler:"War, then Israel", tint:"#d8b4b4", note:"In June 1967 Israel takes the Golan from Syria. Most of the Golan's villages are emptied of their people (see the borders map); Majdal Shams and four other Druze villages keep theirs. Families are split by the new ceasefire line."},
  {name:"Israeli rule", from:1968, to:2024, ruler:"Israel (military rule to 1981, then Israeli law; contested)", tint:"#c9c0d8", note:"In 1981 Israel applies its law to the Golan; the UN Security Council calls the step null and void, and most residents keep Syrian identity. In 1982 the Druze villages hold a long general strike against Israeli identity cards. The terms used for this rule are contested."},
  {name:"27 July 2024", from:2024, to:2025, exact:true, ruler:"Israel (contested)", tint:"#d8b4b4", note:"On 27 July 2024 a rocket hits a football field in Majdal Shams and kills children of the town. Who fired it, and why, is told differently. Each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Since 2025", from:2025, to:2026, ruler:"Israel (contested)", tint:"#c9c0d8", note:"Majdal Shams is the largest Druze town of the Golan. Since December 2024 Israeli forces also hold ground on the Syrian side of the Hermon (see the borders map)."}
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

const PERIOD_ANCHORS = [null, null, null, null, null, null, null];

const SITES = [
  {id:"town", at:[35.7694, 33.2684], side:"left", phases:[
    ...perPeriod(1800, 1918, {name:"Majdal Shams (village)", state:"active", blurb:"A Druze village on the Hermon slope.", known:"consensus", basis:"Travellers and the Ottoman records (to cite)."}),
    ...perPeriod(1918, 1967, {name:"Majdal Shams (Syrian village)", state:"active", blurb:"A Druze village of the Quneitra district.", known:"consensus", basis:"Mandate and Syrian records (to cite)."}),
    ...perPeriod(1967, 2027, {name:"Majdal Shams", state:"active", blurb:"The largest Druze town of the Golan.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:2027, name:"Majdal Shams"}
];

const EXTENTS = [];

const NAMES = [
  {form:"مجدل شمس Majdal Shams", lang:"Arabic", when:"Ottoman to today", anchor:"Ottoman, Mandate or traveller record (to quote); the meaning, ‘tower of the sun’, is to check."},
  {form:"מג'דל שמס Majdal Shams", lang:"Hebrew", when:"Since 1967", anchor:"General knowledge."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "majdal-shams", name: "Majdal Shams", title: "Majdal Shams through time",
  tri: [{t:"מג'דל שמס", lang:"he"}, {t:"مجدل شمس", lang:"ar"}, {t:"Majdal Shams"}],
  center: [35.7694, 33.2684], zoom: 14.5, start: 0.1,
  labelAt: [35.7660, 33.2720], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Majdal Shams"
});
})();
