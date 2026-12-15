// Kadesh (Kadesh-barnea) and Beer-lahai-roi: biblical places whose location is contested. Started 15 Dec 2026 (first lean
// pass, automatic pipeline; Zev, 13 Dec: one entry that shows every candidate location evenly, each with who holds it).
// Time stops follow the best-known candidate, Tell el-Qudeirat in north-east Sinai, because that is where the material
// record is; the candidates themselves are spots on the map. Consensus / general-knowledge labels, no anchors yet
// (briefs/kadesh.md). No removal stop is known; the brief asks. Zev (13 Dec): David Ben-Gad HaCohen's identification near
// Petra (TheTorah.com) is one view among others, given evenly.
(function(){

const STOPS = [
  {name:"The biblical Kadesh", from:-1500, to:-1000, ruler:"Egypt's reach in the south; desert tribes", tint:"#e0c9a0", note:"The Torah sets Israel's long stay in the wilderness at Kadesh. Where Kadesh was is debated, and so is whether the stories reflect any one time. At ʿAyn el-Qudeirat, the best-known candidate, no settlement of the Late Bronze Age has been found; this is part of the debate."},
  {name:"Iron Age fortresses", from:-1000, to:-586, ruler:"Judah's southern frontier (to anchor)", tint:"#cba3b3", note:"A series of fortresses stands at Tell el-Qudeirat, by the richest spring of north-east Sinai. Their dates (from the 10th or the 8th century BCE to the 6th) and who built them are debated."},
  {name:"Persian to Nabataean", from:-586, to:106, ruler:"Babylon, Persia, then the Nabataeans", tint:"#d9b38c", note:"The fortress is left; later occupation at the spring is small (to anchor). The Nabataeans control the routes between Petra and Gaza."},
  {name:"Roman and Byzantine", from:106, to:640, exactFrom:true, ruler:"Rome, then Byzantium (province of Arabia; Palaestina Tertia)", tint:"#c5b1d8", note:"Christian writers place Kadesh near Petra and show a tomb of Miriam there (to anchor). This is the earliest known identification."},
  {name:"Islamic to Ottoman", from:640, to:1906, ruler:"The caliphates, the Mamluks, then the Ottoman Empire", tint:"#c9d6a6", note:"The springs serve the Bedouin of north Sinai. In the 19th century Western travellers look for Kadesh: ʿAyn Qadeis is proposed for its name, ʿAyn el-Qudeirat for its water (who proposed which, and when, to anchor)."},
  {name:"Sinai under Egypt (British era)", from:1906, to:1956, exactFrom:true, ruler:"Egypt, under British control to 1922 (Ottoman–Egyptian line of 1906)", tint:"#b9c9d6", note:"The 1906 line puts the springs on the Egyptian side, a few kilometres from the later Israeli border. Woolley and Lawrence survey the area in 1914 (to anchor)."},
  {name:"Israel holds Sinai", from:1956, to:1957, exact:true, ruler:"Israel (military)", tint:"#c2cbe0", note:"Israel takes Sinai in the Suez war of 1956 and withdraws in March 1957."},
  {name:"Egypt", from:1957, to:1967, exactFrom:true, ruler:"Egypt", tint:"#b9c9d6", note:"Sinai is Egyptian again."},
  {name:"Israel holds Sinai", from:1967, to:1982, exact:true, ruler:"Israel (military)", tint:"#c2cbe0", note:"Israel takes Sinai in 1967. Rudolph Cohen excavates Tell el-Qudeirat (1976–1982). Sinai returns to Egypt in April 1982 under the peace treaty."},
  {name:"Egypt", from:1982, to:2026, exactFrom:true, ruler:"Egypt", tint:"#b9c9d6", note:"The springs are in Egypt's North Sinai, near the border with Israel."}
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
  {id:"qudeirat", at:[34.4230, 30.6470], side:"left", phases:[
    ...perPeriod(-1500, -1000, {name:"ʿAyn el-Qudeirat (candidate for Kadesh)", state:"active", blurb:"The richest spring of north-east Sinai. Candidate for Kadesh-barnea held by many archaeologists (who, to cite). No Late Bronze settlement found. Position approximate.", known:"consensus", basis:"Survey and excavation reports (to cite)."}),
    ...perPeriod(-1000, -586, {name:"Tell el-Qudeirat (fortress)", state:"active", blurb:"The Iron Age fortresses by the spring. Candidate for Kadesh-barnea. Position approximate.", known:"consensus", basis:"Excavations of M. Dothan (1956) and R. Cohen (1976–82) (to cite)."}),
    ...perPeriod(-586, 2027, {name:"Tell el-Qudeirat (ruin) and the spring", state:"ruin", blurb:"The fortress mound by the spring; candidate for Kadesh-barnea.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"qadeis", at:[34.4900, 30.5550], side:"right", phases:[
    ...perPeriod(-1500, 2027, {name:"ʿAyn Qadeis (candidate for Kadesh)", state:"active", blurb:"A smaller spring whose name echoes Kadesh; proposed in the 19th century and still held by some (who, to cite). Position approximate.", known:"consensus", basis:"The spring and its name (to anchor)."})
  ]},
  {id:"near-petra", at:[35.4700, 30.3200], side:"right", phases:[
    ...perPeriod(-1500, 2027, {name:"Near Petra (candidate for Kadesh)", state:"active", blurb:"Some place Kadesh in Edom near Petra and ʿAyn Mūsā: an early Christian tradition, and today e.g. David Ben-Gad HaCohen (TheTorah.com), who also discusses Beer-lahai-roi. Area only, no exact spot.", known:"consensus", basis:"Eusebius' Onomasticon (to quote); Ben-Gad HaCohen, TheTorah.com (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:-1500, to:2027, name:"Kadesh (contested)"}
];

const EXTENTS = [];

const NAMES = [
  {form:"קָדֵשׁ בַּרְנֵעַ Qadesh Barneaʿ", lang:"Biblical Hebrew", when:"Iron Age texts", anchor:"Numbers 32:8; Deuteronomy 1:2, 1:19 (to quote)."},
  {form:"קָדֵשׁ Qadesh", lang:"Biblical Hebrew", when:"Iron Age texts", anchor:"Numbers 20:1, 20:16 (to quote)."},
  {form:"Καδης Βαρνη Kadēs Barnē", lang:"Greek", when:"Roman", anchor:"Eusebius, Onomasticon (to quote)."},
  {form:"عين القديرات ʿAyn al-Qudayrāt", lang:"Arabic", when:"Modern", anchor:"Survey maps (to anchor)."},
  {form:"عين قديس ʿAyn Qadays", lang:"Arabic", when:"Modern", anchor:"Survey maps (to anchor)."}
];
const NAME_MORE = ["Where was Kadesh? Candidates: ʿAyn el-Qudeirat and ʿAyn Qadeis in north-east Sinai; a place in Edom near Petra; and others in the Negev or the ʿArava. Each view will be given with who holds it and why.",
  "Beer-lahai-roi (Genesis 16:14, ‘between Kadesh and Bered’) depends on where Kadesh is. Its candidates, among them David Ben-Gad HaCohen's (TheTorah.com), will be shown the same way."];
const NAME_ALT = "Qadesh means ‘holy’; Barneaʿ is unexplained.";

ATLAS.addCity({
  id: "kadesh", name: "Kadesh (contested)", title: "Kadesh: a contested location",
  tri: [{t:"קדש ברנע", lang:"he"}, {t:"قادش برنيع", lang:"ar"}, {t:"Kadesh-barnea"}],
  center: [34.9300, 30.4800], zoom: 8.6, start: 0.1,
  labelAt: [34.4230, 30.6800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Qadesh Barneaʿ · Kadēs · ʿAyn el-Qudeirat · ʿAyn Qadeis"
});
})();
