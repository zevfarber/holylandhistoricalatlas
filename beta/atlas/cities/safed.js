// Safed / Ṣafad / Tsfat: a Galilee hilltop with a Crusader and Mamluk citadel, a Mamluk provincial capital, the 16th-century centre
// of Jewish learning, a mixed town under the Mandate, and an Israeli town since 1948. Started 12 Dec 2026 (first lean pass, pipeline).
// Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/safed.md). Never fill quotes in from memory.
// The flight / expulsion of Safed's Arab majority in May 1948 gets its own stop (Zev, 10 Dec), shown only as a bare frame until each
// side's account is anchored; no unanchored or one-sided claim (Zev, 11 Dec).
(function(){

const STOPS = [
  {name:"Village", from:-100, to:1100, ruler:"The Hasmoneans, Rome, Byzantium, then the caliphates", tint:"#c5b1d8", note:"A village stands on the hilltop. The Jerusalem Talmud names Tsfat as one of the hilltops where fires were lit to announce the new month."},
  {name:"Crusader", from:1100, to:1266, ruler:"The Kingdom of Jerusalem (with Ayyubid rule 1188–1240)", tint:"#d4c5a0", note:"The Crusaders build a castle on the summit, which passes to the Knights Templar. Saladin takes it in 1188; the Templars rebuild it after 1240 as one of the largest castles in the land."},
  {name:"Mamluk", from:1266, to:1517, ruler:"The Mamluk Sultanate (Safad is the capital of a province)", tint:"#c9d6a6", note:"Sultan Baybars takes the castle in 1266, rebuilds it, and makes Safad the seat of a province of northern Palestine. A Muslim town grows below the citadel, with a Jewish community."},
  {name:"Ottoman", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"In the 16th century Jews from Spain make Safed a centre of Jewish learning and mysticism: Joseph Karo writes the Shulchan Arukh here, Isaac Luria teaches here, and a Hebrew press prints books. Earthquakes in 1759 and 1837 destroy much of the town."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Safed is a mixed town: most of its people are Muslim Arabs, with a Jewish quarter on the western slope. In the riots of August 1929 Jews of Safed are killed."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In May 1948 Jewish forces take Safed. Its Arab people, the majority of the town, flee or are driven out, and they do not return. How and why this happened is told differently. The accounts are being gathered; each side's account will be shown here, in its own words, once it is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Safed becomes a Jewish town of immigrants, with an artists' colony in the old Arab quarter. It has some 38,000 people."}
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
  {id:"citadel", at:[35.4985, 32.9660], side:"left", phases:[
    ...perPeriod(-100, 1100, {name:"Hilltop village", state:"active", blurb:"The early village on the summit. Position approximate.", known:"consensus", basis:"Jerusalem Talmud (to quote); excavations (to cite)."}),
    ...perPeriod(1100, 1266, {name:"Templar castle", state:"active", blurb:"Crusader castle on the summit, rebuilt by the Templars after 1240.", known:"consensus", basis:"De constructione castri Saphet (to quote)."}),
    ...perPeriod(1266, 1517, {name:"Mamluk citadel", state:"active", blurb:"Baybars' citadel, seat of the province.", known:"consensus", basis:"Mamluk chronicles (to quote)."}),
    ...perPeriod(1517, 2027, {name:"Citadel (ruin)", state:"ruin", blurb:"Ruined by the earthquakes; now a park on the summit.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"jewish", at:[35.4925, 32.9650], side:"left", phases:[
    ...perPeriod(1500, 1948, {name:"Jewish quarter", state:"active", blurb:"The synagogues of Karo and Luria's circle. Position approximate.", known:"consensus", basis:"Ottoman registers; synagogues themselves (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Old Jewish quarter", state:"active", blurb:"The synagogue quarter of today.", known:"general", basis:"General knowledge."})
  ]},
  {id:"redmosque", at:[35.4960, 32.9665], side:"right", phases:[
    ...perPeriod(1276, 1948, {name:"Red Mosque (al-Jāmiʿ al-Aḥmar)", state:"active", blurb:"Mosque built under Baybars. Position approximate.", known:"consensus", basis:"Its building inscription (to quote)."}),
    ...perPeriod(1948, 2027, {name:"Red Mosque (closed)", state:"ruin", blurb:"No longer a mosque since 1948.", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"arabq", at:[35.4945, 32.9625], side:"right", phases:[
    ...perPeriod(1266, 1948, {name:"Arab quarters", state:"active", blurb:"The Muslim town below the citadel. Position approximate.", known:"consensus", basis:"Village Statistics 1945; Survey of Palestine town plan (to cite)."}),
    ...perPeriod(1948, 1949, {name:"Arab quarters (1948)", state:"ruin", blurb:"See the 1948 stop: shown only as anchored.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1949, 2027, {name:"Artists' quarter", state:"active", blurb:"The old Arab quarter, now galleries and homes.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:1100, name:"Tsfat"},
  {from:1100, to:1266, name:"Saphet"},
  {from:1266, to:1948, name:"Ṣafad · Tsfat"},
  {from:1948, to:2027, name:"Tsfat · Ṣafad"}
];

const EXTENTS = [
  {cls:"town", from:1266, to:2027, ring:oval(35.4955, 32.9650, 0.0060, 0.0045)}
];

const NAMES = [
  {form:"צפת Tsfat", lang:"Hebrew / Aramaic (Jerusalem Talmud)", when:"Roman–Byzantine", anchor:"Jerusalem Talmud, Rosh Hashanah 2:2 (to quote)."},
  {form:"Saphet", lang:"Latin", when:"Crusader", anchor:"De constructione castri Saphet (to quote)."},
  {form:"صفد Ṣafad", lang:"Arabic", when:"From the Mamluks", anchor:"Mamluk chronicles; Ottoman registers (to quote)."},
  {form:"צפת Tsfat", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = ["Whether Josephus' 'Seph' in Upper Galilee is Safed is debated (to check)."];
const NAME_ALT = "The Hebrew name is often linked to tsafah, 'to look out', for its view; this is folk etymology unless a source says otherwise.";

ATLAS.addCity({
  id: "safed", name: "Safed", title: "Safed through time",
  tri: [{t:"צפת", lang:"he"}, {t:"صفد", lang:"ar"}, {t:"Safed"}],
  center: [35.4955, 32.9650], zoom: 15.0, start: 0.3,
  labelAt: [35.4955, 32.9650], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tsfat · Saphet · Ṣafad · Tsfat"
});
})();
