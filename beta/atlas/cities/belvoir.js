// Belvoir / Kawkab al-Hawa / Kokhav ha-Yarden: a Frankish fortress above the Jordan valley, sold to the Hospitallers in
// 1168, besieged by Saladin 1187–89; dismantled about 1219; the Arab village of Kawkab al-Hawa in its ruins; emptied in
// 1948; excavated and a national park. Started 23 Dec 2026 (first lean pass, city pipeline, round 2). Removal stop: "1948"
// (bare frame). The 1189 surrender (garrison leaves) goes on the card, not a stop. Positions approximate.
(function(){

const STOPS = [
  {name:"Frankish castle", from:1140, to:1187, ruler:"The Crusader Kingdom of Jerusalem (the Hospitallers from 1168)", tint:"#e5c686", note:"A Frankish lord builds a tower here; in 1168 it is sold to the Knights Hospitaller, who build a concentric castle, Belvoir, ‘fair view’ (to anchor)."},
  {name:"Siege", from:1187, to:1189, event:true, ruler:"The Hospitallers, besieged by Saladin", tint:"#d8a898", note:"After Ḥaṭṭīn, Saladin's forces besiege the castle for about a year and a half; the garrison surrenders in January 1189 and leaves for Tyre (to anchor)."},
  {name:"Ayyubid fort, then ruin", from:1189, to:1550, ruler:"The Ayyubids, then the Mamluks", tint:"#cdb8a2", note:"The Ayyubids hold it and dismantle it about 1219 for fear of the Fifth Crusade (to anchor). The Franks get it back by treaty in 1241 but do not rebuild it (to anchor)."},
  {name:"Kawkab al-Hawa", from:1550, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"An Arab village grows in the castle ruins, Kawkab al-Hawa, ‘star of the wind’ (Ottoman register and later counts, to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War", tint:"#d6c2a0", note:"The people of Kawkab al-Hawa leave or are driven out in 1948. Accounts differ; each side's own words are being gathered."},
  {name:"National park", from:1949, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"The castle is excavated from 1966 and becomes the Kokhav ha-Yarden national park (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"castle", at:[35.5210, 32.5950], side:"left", phases:[
    ...perPeriod(1140, 1219, {name:"Belvoir", state:"active", blurb:"The castle. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1219, 1550, {name:"Belvoir (ruins)", state:"ruin", blurb:"The dismantled castle. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1550, 1948, {name:"Kawkab al-Hawa", state:"active", blurb:"The village in the ruins. Position approximate.", known:"general", basis:"To anchor."}),
    ...perPeriod(1948, 2027, {name:"Kokhav ha-Yarden (Belvoir)", state:"ruin", blurb:"The excavated castle, a national park. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1140, to:1550, name:"Belvoir"},
  {from:1550, to:1948, name:"Kawkab al-Hawa"},
  {from:1948, to:2027, name:"Kokhav ha-Yarden"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Belvoir, Coquetum", lang:"French / Latin", when:"Crusader", anchor:"To cite."},
  {form:"كوكب الهوا Kawkab al-Hawā", lang:"Arabic", when:"From the 12th century", anchor:"To cite."},
  {form:"כוכב הירדן Kokhav ha-Yarden", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "belvoir", name: "Belvoir", title: "Belvoir and Kawkab al-Hawa through time",
  tri: [{t:"כוכב הירדן", lang:"he"}, {t:"كوكب الهوا", lang:"ar"}, {t:"Belvoir"}],
  center: [35.521, 32.595], zoom: 15.4, start: 0.3,
  labelAt: [35.5210, 32.5965], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Belvoir · Kawkab al-Hawa · Kokhav ha-Yarden"
});
})();
