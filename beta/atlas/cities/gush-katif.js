// Gush Katif / Neve Dekalim: the coastal dunes west of Khan Yunis; Egyptian-run Gaza Strip 1948–1967; Israeli settlement
// bloc from the 1970s (Neve Dekalim 1983); the disengagement of August 2005; then Gaza under the Palestinian Authority,
// Hamas from 2007, and the war from October 2023. Started 23 Dec 2026 (first lean pass, city pipeline, round 2).
// Removal stops "2005" (settlers removed) and "2023–2025" (Khan Yunis area displacement): DYNAMITE bare frames.
// Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Dunes by Khan Yunis", from:1517, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"Sand dunes and al-Mawāṣī farms on the coast west of Khan Yunis (to anchor)."},
  {name:"Gaza Strip under Egypt", from:1948, to:1967, ruler:"Egypt (administration)", tint:"#c8b9a8", note:"After 1948 the Strip is run by Egypt; refugee camps grow at Khan Yunis (to anchor)."},
  {name:"Israeli rule", from:1967, to:2005, ruler:"Israel (military government; from 1994 alongside the Palestinian Authority)", tint:"#b4c6e0", note:"Israel takes the Strip in June 1967. From the 1970s Israeli settlements are built on the dunes; Neve Dekalim is founded in 1983 and becomes the bloc's centre (to anchor). Each side's view of the settlements is still being researched."},
  {name:"2005", from:2005, to:2006, exact:true, ruler:"Israel", tint:"#d8a898", note:"Israel removes its settlements and settlers from the Gaza Strip under the disengagement plan, in August 2005. Accounts of the removal differ; each side's own words are being gathered."},
  {name:"After disengagement", from:2006, to:2023, ruler:"The Palestinian Authority, then Hamas (from 2007)", tint:"#c8b9a8", note:"The settlement houses are demolished; the land later holds Hamas-run compounds and farms (to anchor). Former residents resettle in Israel (to anchor)."},
  {name:"2023–2025", from:2023, to:2026, exact:true, ruler:"Hamas, then Israel's forces in parts", tint:"#d8a898", note:"In the war that began in October 2023, the Khan Yunis area is fought over and most of its people are displaced, many to al-Mawāṣī. Accounts differ; each side's own words are being gathered."}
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
  {id:"neve-dekalim", at:[34.2730, 31.3540], side:"left", phases:[
    ...perPeriod(1983, 2006, {name:"Neve Dekalim", state:"active", blurb:"The bloc's main town. Position approximate.", known:"general", basis:"To anchor."}),
    ...perPeriod(2006, 2027, {name:"(Neve Dekalim, removed)", state:"ruin", blurb:"Site of the former town. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"mawasi", at:[34.2640, 31.3460], side:"right", phases:[
    ...perPeriod(1517, 2027, {name:"al-Mawāṣī", state:"active", blurb:"Coastal farmland. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:1967, name:"Dunes of Khan Yunis"},
  {from:1967, to:2006, name:"Gush Katif"},
  {from:2006, to:2027, name:"Former Gush Katif"}
];

const EXTENTS = [];

const NAMES = [
  {form:"גוש קטיף Gush Katif", lang:"Hebrew", when:"1970s–2005", anchor:"To cite."},
  {form:"נווה דקלים Neve Dekalim", lang:"Hebrew", when:"1983–2005", anchor:"To cite."},
  {form:"المواصي al-Mawāṣī", lang:"Arabic", when:"Throughout", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "gush-katif", name: "Gush Katif", title: "Gush Katif and al-Mawasi through time",
  tri: [{t:"גוש קטיף", lang:"he"}, {t:"المواصي", lang:"ar"}, {t:"Gush Katif"}],
  center: [34.270, 31.350], zoom: 13.4, start: 0.5,
  labelAt: [34.2730, 31.3560], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "al-Mawasi · Gush Katif · Neve Dekalim"
});
})();
