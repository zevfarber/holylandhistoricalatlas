// Timna: copper mines in the southern ʿArava, from the Chalcolithic to the 20th century. Started 15 Dec 2026 (first lean
// pass, automatic pipeline; from the borders map, twinning, 13 Dec). Bar for each period (Zev, 7 Dec): the place was in
// use then, where, and under whom. Consensus / general-knowledge labels, no anchors yet (briefs/timna.md). Contested: who
// ran the 11th–10th-century BCE copper industry (an Edomite or nomadic polity vs ties to Israel/Judah); each view with who
// holds it. No removal stop is known; the brief asks.
(function(){

const STOPS = [
  {name:"Early mining", from:-4500, to:-1300, ruler:"Local desert peoples", tint:"#e0c9a0", note:"Copper is mined and smelted in the Timna valley on a small scale from the Chalcolithic period on (dates to anchor)."},
  {name:"Egyptian mines", from:-1300, to:-1150, ruler:"New Kingdom Egypt, with local workers", tint:"#e5c686", note:"Egyptian expeditions work the mines with local people. A small shrine of the goddess Hathor stands at the foot of the great sandstone pillars. Later, local people reuse the shrine; a copper snake is found in it (to anchor)."},
  {name:"Iron Age copper industry", from:-1150, to:-850, ruler:"Contested: an Edomite or nomadic polity, or ties to Israel and Judah", tint:"#cba3b3", note:"Large-scale smelting at sites such as ‘Slaves' Hill’, dated by radiocarbon mainly to the 11th–10th centuries BCE. Who ran it is debated: an early Edomite or nomadic polity, or a link with the kingdom of David and Solomon. Each view will be given with who holds it."},
  {name:"Later use", from:-850, to:1949, ruler:"Edom, Nabataeans, Rome, Byzantium, the caliphates, Mamluks, Ottomans, then the British Mandate", tint:"#cdb8a2", note:"Little activity for long stretches. Roman and early Islamic copper working in the area is reported (to anchor). Bedouin graze the ʿArava."},
  {name:"Israel", from:1949, to:1955, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Israeli forces reach the southern ʿArava in March 1949. The valley becomes part of Israel."},
  {name:"Timna copper mine", from:1955, to:1980, ruler:"Israel", tint:"#b4c6e0", note:"A modern copper mine works the valley from the 1950s (dates of opening and closing to anchor). Beno Rothenberg's surveys and digs (from 1959) uncover the ancient mines and the Hathor shrine."},
  {name:"Timna Park", from:1980, to:2026, ruler:"Israel", tint:"#a9c4b0", note:"The valley is a park around the ancient mines, the pillars and the shrine. Excavations of the Iron Age smelting sites go on (Central Timna Valley Project, from 2013)."}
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
  {id:"pillars", at:[34.9620, 29.7740], side:"right", phases:[
    ...perPeriod(-1300, -1150, {name:"Hathor shrine at the pillars", state:"active", blurb:"The Egyptian mining shrine at the foot of the sandstone pillars. Position approximate.", known:"consensus", basis:"Excavated by B. Rothenberg, 1969 (to cite)."}),
    ...perPeriod(-1150, 2027, {name:"The pillars and the shrine (ruin)", state:"ruin", blurb:"Long called ‘King Solomon's Pillars’, a name from before the shrine was found to be Egyptian.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"slaves-hill", at:[34.9530, 29.7860], side:"left", phases:[
    ...perPeriod(-1150, -850, {name:"‘Slaves' Hill’ smelting camp", state:"active", blurb:"A walled smelting camp of the Iron Age, with heaps of slag. Position approximate.", known:"consensus", basis:"E. Ben-Yosef et al., radiocarbon studies (to cite)."}),
    ...perPeriod(-850, 2027, {name:"‘Slaves' Hill’ (ruin)", state:"ruin", blurb:"The smelting camp and its slag heaps.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"valley", at:[34.9450, 29.7980], side:"right", phases:[
    ...perPeriod(-4500, -1300, {name:"Early mines", state:"active", blurb:"Shafts and smelting sites across the valley. Area only.", known:"consensus", basis:"B. Rothenberg's surveys (to cite)."}),
    ...perPeriod(1955, 1980, {name:"Timna copper mine", state:"active", blurb:"The modern mine and its works. Position approximate.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1980, 2027, {name:"Timna Park", state:"active", blurb:"The park around the ancient mines.", known:"general", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-4500, to:2027, name:"Timna"}
];

const EXTENTS = [];

const NAMES = [
  {form:"תִּמְנָע Timnaʿ", lang:"Biblical Hebrew (a chief of Edom)", when:"Iron Age texts", anchor:"Genesis 36:40 (to quote). The valley's modern Hebrew name is taken from it."},
  {form:"وادي منيعية Wādī Manaʿiyya", lang:"Arabic", when:"Modern", anchor:"Survey maps (to anchor)."}
];
const NAME_MORE = ["The Hebrew name Timna was given to the valley in modern times after Timna, an Edomite chief and clan in Genesis 36. The ancient name of the mines is not known (to check)."];
const NAME_ALT = "‘King Solomon's Mines’ and ‘Solomon's Pillars’ are modern popular names.";

ATLAS.addCity({
  id: "timna", name: "Timna", title: "Timna through time",
  tri: [{t:"תמנע", lang:"he"}, {t:"تمناع", lang:"ar"}, {t:"Timna"}],
  center: [34.9530, 29.7850], zoom: 12.2, start: 0.35,
  labelAt: [34.9530, 29.8050], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Timna · Wādī Manaʿiyya"
});
})();
