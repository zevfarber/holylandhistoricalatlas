// Rahat / رهط / רהט: the largest Bedouin city in Israel, north of Beersheba. Started 11 Dec 2026 (first lean pass, automatic pipeline;
// put first in the queue by Zev). Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/rahat.md). Never fill quotes in from memory.
// Every removal of a population gets its own stop (Zev, 10 Dec). The Bedouin removals of 1948-49 and the move into the closed zone
// (the siyāj) in the early 1950s are contested: under Zev's rule of 11 Dec (Deir Yassin, "this is dynamite") these stops show only
// the bare frame until each side's account is anchored. No claim in either direction goes up unanchored, and none one-sided.
(function(){

const STOPS = [
  {name:"Farm village", from:600, to:900, ruler:"The Eastern Roman Empire, then the Umayyad and Abbasid caliphates", tint:"#c9d6a6", note:"Excavations inside today's city find a rural settlement of the late Byzantine and early Islamic centuries, with one of the earliest village mosques known in the land."},
  {name:"Bedouin land", from:900, to:1917, ruler:"The caliphates, Ayyubids, Mamluks, then the Ottoman Empire (from 1517)", tint:"#cdb8a2", note:"No permanent village is known here for a thousand years. The land north of Beersheba is grazed and farmed by Bedouin tribes. In 1900 the Ottomans found the town of Beersheba as the seat of government for the Negev tribes."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Beersheba sub-district)", tint:"#d8b4b4", note:"The area is tribal land of the Beersheba sub-district. Which tribes held this land is asked in the research brief."},
  {name:"1948", from:1948, to:1950, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"The northern Negev comes under Israeli control in the 1948–49 war, and the number of Bedouin in the Negev falls sharply. How and why this happened is told differently. The accounts are being gathered; each side's account will be shown here, in its own words, once it is anchored."},
  {name:"Closed zone", from:1950, to:1954, ruler:"Israel (the military government of the Negev)", tint:"#d6c2a0", note:"In the early 1950s the Bedouin who remain in the Negev are concentrated in a closed area northeast of Beersheba (the siyāj). How this happened and who was moved is told differently. The accounts are being gathered; each side's account will be shown here, in its own words, once it is anchored."},
  {name:"Military rule", from:1954, to:1966, ruler:"Israel (the military government of the Negev)", tint:"#c9c0d8", note:"The Negev Bedouin live under military rule, which ends in 1966."},
  {name:"After military rule", from:1966, to:1972, ruler:"Israel", tint:"#c9c0d8", note:"The state plans permanent towns for the Negev Bedouin; the first, Tel Sheva, is begun in the late 1960s."},
  {name:"Planned town", from:1972, to:1994, ruler:"Israel", tint:"#b4c6e0", note:"Rahat is founded in 1972 as a planned town for Bedouin families. How freely families moved into the towns is debated; it is asked in the research brief."},
  {name:"City", from:1994, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Rahat becomes a city in 1994. It is the largest Bedouin city in Israel, with some 80,000 people."}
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
  {id:"mosque", at:[34.7560, 31.3990], side:"left", phases:[
    ...perPeriod(600, 900, {name:"Early village and mosque", state:"active", blurb:"A rural settlement with a small early mosque, found in excavations inside the city. Position approximate.", known:"consensus", basis:"Israel Antiquities Authority excavations, 2019 (to cite)."}),
    ...perPeriod(900, 2027, {name:"Early village (ruin)", state:"ruin", blurb:"The remains of the early village. Position approximate.", known:"consensus", basis:"IAA excavations (to cite)."})
  ]},
  {id:"town", at:[34.7550, 31.3930], side:"right", phases:[
    ...perPeriod(900, 1948, {name:"Bedouin land north of Beersheba", state:"active", blurb:"Tribal grazing and farming land.", known:"consensus", basis:"To anchor (Ottoman and Mandate records)."}),
    ...perPeriod(1948, 1972, {name:"Bedouin land", state:"active", blurb:"See the period's note: the stops for 1948 and the closed zone are contested and show only what is anchored.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1972, 2027, {name:"Rahat", state:"active", blurb:"The planned town of 1972, a city since 1994.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:600,  to:900,  name:"(early village)"},
  {from:900,  to:1972, name:"(Bedouin land)"},
  {from:1972, to:2027, name:"Rahat"}
];

const EXTENTS = [
  {cls:"sprawl", from:1990, to:2027, ring:oval(34.7550, 31.3930, 0.0200, 0.0150)}
];

const NAMES = [
  {form:"رهط Rahaṭ", lang:"Arabic", when:"From 1972", anchor:"The town's official name (general knowledge)."},
  {form:"רהט Rahat", lang:"Hebrew", when:"From 1972", anchor:"The town's official name (general knowledge)."}
];
const NAME_MORE = ["Where the name comes from is asked in the research brief."];
const NAME_ALT = "Where the name Rahat comes from is asked in the research brief.";

ATLAS.addCity({
  id: "rahat", name: "Rahat", title: "Rahat through time",
  tri: [{t:"רהט", lang:"he"}, {t:"رهط", lang:"ar"}, {t:"Rahat"}],
  center: [34.7550, 31.3930], zoom: 12.8, start: 0.5,
  labelAt: [34.7550, 31.3930], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Rahat"
});
})();
