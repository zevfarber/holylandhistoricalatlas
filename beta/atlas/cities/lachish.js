// Lachish / Tel Lachish (Tell ed-Duweir): Canaanite city, second city of Judah, besieged by Sennacherib in 701 BCE. Started 12 Dec 2026
// (first lean pass, automatic pipeline). Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/lachish.md). Never fill quotes in from memory.
// The Arab village of al-Qubayba, whose lands took in the mound, was emptied in 1948: own stop (Zev, 10 Dec), shown only as a bare frame
// until each side's account is anchored; no unanchored or one-sided claim (Zev, 11 Dec). Position of the village to be fixed by Grok.
(function(){

const STOPS = [
  {name:"Middle Bronze", from:-1800, to:-1550, ruler:"A Canaanite city-state", tint:"#d9c9a8", note:"A Canaanite city with earth ramparts stands on the mound in the Shephelah, the low hills between the coast and the Judean highlands."},
  {name:"Late Bronze", from:-1550, to:-1150, ruler:"The kings of Lachish, under Egypt", tint:"#e3c3a3", note:"Lachish is a Canaanite city under Egyptian rule; its kings write to Pharaoh in the Amarna letters. The city is destroyed in the 12th century BCE."},
  {name:"Abandoned", from:-1150, to:-950, ruler:"No city", tint:"#d9c9a8", note:"For some two centuries the mound lies empty."},
  {name:"Judah", from:-950, to:-701, ruler:"The kingdom of Judah", tint:"#cba3b3", note:"Lachish becomes Judah's second city after Jerusalem, with a great palace-fort and double walls. In 701 BCE the Assyrian king Sennacherib besieges it and shows the siege on the walls of his palace at Nineveh."},
  {name:"701 BCE", from:-701, to:-700, exact:true, ruler:"Assyria", tint:"#d6c2a0", note:"Sennacherib takes Lachish. His palace reliefs show its people led away into exile, and his annals claim a great number of people carried off from the towns of Judah."},
  {name:"Last years of Judah", from:-700, to:-587, ruler:"The kingdom of Judah, under Assyria, then Babylon", tint:"#cba3b3", note:"The city is rebuilt on a smaller scale. Letters written on potsherds in its gate, the Lachish letters, come from the last days before the Babylonian conquest."},
  {name:"Babylonian conquest", from:-587, to:-586, ruler:"Babylon", tint:"#d6c2a0", note:"The Babylonians take and burn Lachish. The people of Judah are carried off to Babylon or flee."},
  {name:"Persian and Hellenistic", from:-586, to:-150, ruler:"Babylon, the Persian Empire, then the Hellenistic kingdoms", tint:"#b9c79c", note:"A Persian governor's residency and a small shrine stand on the mound. After the Hellenistic period the mound is left for good."},
  {name:"Ruin", from:-150, to:1917, ruler:"The Hasmoneans, Rome, Byzantium, the caliphates, the Crusaders, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The mound, Tell ed-Duweir, lies in the fields of the village of al-Qubayba."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"W. F. Albright identifies Tell ed-Duweir as Lachish. A British expedition under James Starkey digs it from 1932 and finds the Lachish letters; Starkey is killed on the road in 1938."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In 1948 the village of al-Qubayba is emptied of its people. How and why this happened is told differently. The accounts are being gathered; each side's account will be shown here, in its own words, once it is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The moshav of Lakhish is founded nearby in the 1950s. The mound is dug again from 1973 and is now a national park."}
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
  {id:"tell", at:[34.8490, 31.5650], side:"left", phases:[
    ...perPeriod(-1800, -1150, {name:"Canaanite Lachish", state:"active", blurb:"The Canaanite city on the mound.", known:"consensus", basis:"Excavation reports (Tufnell; Ussishkin; Garfinkel; to cite)."}),
    ...perPeriod(-1150, -950, {name:"Mound (abandoned)", state:"ruin", blurb:"No city on the mound.", known:"consensus", basis:"Excavation reports (to cite)."}),
    ...perPeriod(-950, -586, {name:"Lachish of Judah", state:"active", blurb:"Palace-fort, double walls and the city gate.", known:"consensus", basis:"Excavation reports (to cite)."}),
    ...perPeriod(-586, -150, {name:"Persian residency", state:"active", blurb:"A governor's residency on the mound.", known:"consensus", basis:"Excavation reports (to cite)."}),
    ...perPeriod(-150, 2027, {name:"Tel Lachish (Tell ed-Duweir)", state:"ruin", blurb:"The ruined mound; a national park today.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"siege", at:[34.8470, 31.5628], side:"right", phases:[
    ...perPeriod(-701, -586, {name:"Assyrian siege ramp", state:"ruin", blurb:"The ramp Sennacherib's army built against the southwest corner.", known:"consensus", basis:"Ussishkin's excavations (to cite); the Nineveh reliefs."}),
    ...perPeriod(-586, 2027, {name:"Assyrian siege ramp (remains)", state:"ruin", blurb:"Still visible on the mound's slope.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"qubayba", at:[34.8650, 31.5600], side:"right", phases:[
    ...perPeriod(1870, 1948, {name:"al-Qubayba (village)", state:"active", blurb:"Arab village whose lands took in the mound. Position approximate, to fix.", known:"consensus", basis:"SWP; Village Statistics 1945 (to cite)."}),
    ...perPeriod(1948, 1949, {name:"al-Qubayba (1948)", state:"ruin", blurb:"See the 1948 stop: shown only as anchored.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1949, 2027, {name:"al-Qubayba (site)", state:"ruin", blurb:"Site of the emptied village. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-1800, to:-150, name:"Lachish"},
  {from:-150,  to:1929, name:"(Tell ed-Duweir)"},
  {from:1929,  to:2027, name:"Tel Lachish"}
];

const EXTENTS = [
  {cls:"walled", from:-1800, to:-1150, ring:oval(34.8490, 31.5650, 0.0024, 0.0020)},
  {cls:"walled", from:-950,  to:-586,  ring:oval(34.8490, 31.5650, 0.0024, 0.0020)}
];

const NAMES = [
  {form:"La-ki-ša", lang:"Akkadian (Amarna letters)", when:"14th c. BCE", anchor:"Amarna letters EA 328–332 (to quote)."},
  {form:"לָכִישׁ Lakhish", lang:"Hebrew (Bible; Lachish letters)", when:"Iron Age", anchor:"Lachish letter 4; 2 Kings 18:14 (to quote)."},
  {form:"La-ki-su", lang:"Akkadian (Assyrian)", when:"701 BCE", anchor:"Caption of the Nineveh relief (to quote)."},
  {form:"تل الدوير Tell ed-Duweir", lang:"Arabic", when:"Ottoman and British", anchor:"Survey of Western Palestine (to quote)."},
  {form:"תל לכיש Tel Lakhish", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = ["Earlier scholars put Lachish at Tell el-Hesi; Albright's identification with Tell ed-Duweir (1929) is now accepted (to cite)."];
const NAME_ALT = "How the mound was identified as Lachish, and why the name did not survive locally, is asked in the research brief.";

ATLAS.addCity({
  id: "lachish", name: "Lachish", title: "Lachish through time",
  tri: [{t:"לכיש", lang:"he"}, {t:"تل الدوير", lang:"ar"}, {t:"Lachish"}],
  center: [34.8540, 31.5640], zoom: 14.6, start: 0.35,
  labelAt: [34.8490, 31.5650], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Lakiša · Lakhish · Lakisu · Tell ed-Duweir · Tel Lakhish"
});
})();
