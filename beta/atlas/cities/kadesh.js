// Kadesh-barnea at ʿAyn el-Qudeirat (the mainstream identification), with a second, contested Kadesh "in the wilderness
// of Zin" at ʿAyn Mūsā by Petra, and Beer-lahai-roi. Started 15 Dec 2026 (automatic pipeline); reworked the same day at
// Zev's request: Qudeirat = Kadesh-barnea, not shown as contested; the two-Kadesh view of David Ben-Gad HaCohen (Dudu
// Cohen), Israel Knohl (TheTorah.com) gets its own contested dot, credited to them, with the main competing
// view beside it; Beer-lahai-roi at ʿAyn el-Ḥai gets its own contested dot. Consensus labels, no anchors yet.
// 16 Dec: positions and holders of each view updated from the ChatGPT report reports/petra-routine (sections 12–17).
(function(){

const STOPS = [
  {name:"The biblical Kadesh", from:-1500, to:-1000, ruler:"Egypt's reach in the south; desert tribes", tint:"#e0c9a0", note:"The Torah sets Israel's long stay in the wilderness at Kadesh-barnea, widely identified with ʿAyn el-Qudeirat, the richest spring of north-east Sinai; no Late Bronze Age settlement has been found there. Some scholars read the texts as speaking of two places: Kadesh-barnea in the wilderness of Paran, and a second Kadesh in the wilderness of Zin, on Edom's border (see the dot at ʿAyn Mūsā)."},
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
  {id:"qudeirat", at:[34.42750, 30.64722], side:"left", phases:[
    ...perPeriod(-1500, -1000, {name:"Kadesh-barnea (ʿAyn el-Qudeirat)", state:"active", blurb:"The richest spring of north-east Sinai, the mainstream identification of Kadesh-barnea. No Late Bronze settlement found. Position approximate.", known:"consensus", basis:"Survey and excavation reports (to cite)."}),
    ...perPeriod(-1000, -586, {name:"Kadesh-barnea: Tell el-Qudeirat fortress", state:"active", blurb:"The Iron Age fortresses by the spring. Position approximate.", known:"consensus", basis:"Excavations of M. Dothan (1956) and R. Cohen (1976–82) (to cite)."}),
    ...perPeriod(-586, 2027, {name:"Kadesh-barnea: Tell el-Qudeirat (ruin)", state:"ruin", blurb:"The fortress mound by the spring of ʿAyn el-Qudeirat.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"qadeis", at:[34.48417, 30.58361], side:"right", phases:[
    ...perPeriod(-1500, 2027, {name:"ʿAyn Qadeis (alternative)", state:"active", blurb:"A smaller spring, about 8 km from ʿAyn el-Qudeirat, whose name echoes Kadesh. Held to be Kadesh by G. I. Davies (The Way of the Wilderness, 1979, pp. 74–77, 88); D. Jericke (Die Landnahme im Negev, 1997, pp. 79–110) takes Kadesh as the oasis region of both springs. Position: Jericke's coordinates.", known:"consensus", basis:"The spring and its name (to anchor)."})
  ]},
  {id:"kadesh-zin", at:[35.49781, 30.32444], side:"right", phases:[
    ...perPeriod(-1500, 2027, {name:"Kadesh in the wilderness of Zin? (ʿAyn Mūsā) · contested", state:"active", blurb:"A second Kadesh, on Edom's border (Numbers 20), placed at ʿAyn Mūsā by Petra by David Ben-Gad HaCohen (Dudu Cohen, TheTorah.com); Israel Knohl also places a Kadesh there (his exact view to check). The main competing view: Kadesh of Zin and Kadesh-barnea are one place, at ʿAyn el-Qudeirat. Position: the spring.", known:"consensus", basis:"Numbers 13:26 (Paran) and 20:1, 20:16 (Zin, Edom's border); Ben-Gad HaCohen, ‘Solving the Problem of Kadesh in the Wilderness of Paran’ (TheTorah.com, 2015). Medieval precedent for two Kadeshes: Rashi on Num 32:8, Ibn Ezra on Num 20:14, Ramban on Num 12:16 (‘לא קדש אשר במדבר צין’, ‘not the Kadesh in the wilderness of Zin’). Targum Onkelos calls Kadesh ‘Reqem’ and Kadesh-barnea ‘Reqem Geʾa’; Josephus names Petra ‘Rekeme’ and puts Aaron's death by it (Antiquities 4.82–83, 4.161); Eusebius' Onomasticon also links Kadesh with Petra (entries not yet read). No other modern scholar found yet who holds the whole reconstruction (research pass, 16 Dec)."})
  ]},
  {id:"lahai-roi", at:[35.4800, 30.3450], side:"left", phases:[
    ...perPeriod(-1500, 2027, {name:"Beer-lahai-roi? (ʿAyn el-Ḥai) · contested", state:"active", blurb:"Hagar's well ‘between Kadesh and Bered’ (Genesis 16:14), placed at ʿAyn el-Ḥai beside ʿAyn Mūsā by David Ben-Gad HaCohen (TheTorah.com). He takes Bered as Siq al-Bārid (‘Little Petra’), with al-Ḥai between it and ʿAyn Mūsā. Other proposals: ʿAyn el-Muweileh near ʿAyn Qadeis (J. Rowlands, PEF QS 1884, p. 177; followed by G. A. Smith and H. Gunkel); south of Kadesh (J. Simons 1959, p. 217); west or south-west of Beersheba toward Gerar (D. Jericke, WiBiLex ‘Beer Lahai-Roï’, 2011, §3.4). Onkelos renders Bered as Hagra. Position very approximate: between ʿAyn Mūsā and Siq al-Bārid, to fix.", known:"consensus", basis:"Genesis 16:14, 24:62, 25:11 (to quote); Ben-Gad HaCohen, ‘Locating Be'er Lahai Ro'i’, TheTorah.com."})
  ]}
];

const CITY_NAMES = [
  {from:-1500, to:2027, name:"Kadesh-barnea"}
];

const EXTENTS = [];

const NAMES = [
  {form:"קָדֵשׁ בַּרְנֵעַ Qadesh Barneaʿ", lang:"Biblical Hebrew", when:"Iron Age texts", anchor:"Numbers 32:8; Deuteronomy 1:2, 1:19 (to quote)."},
  {form:"קָדֵשׁ Qadesh", lang:"Biblical Hebrew", when:"Iron Age texts", anchor:"Numbers 20:1, 20:16 (to quote)."},
  {form:"רְקַם Reqem", lang:"Aramaic (Targums)", when:"Roman to late antique", anchor:"Targum Onqelos and the Palestinian Targums on Kadesh (to quote)."},
  {form:"Καδης Βαρνη Kadēs Barnē", lang:"Greek", when:"Roman", anchor:"Eusebius, Onomasticon (to quote)."},
  {form:"عين القديرات ʿAyn al-Qudayrāt", lang:"Arabic", when:"Modern", anchor:"Survey maps (to anchor)."},
  {form:"عين قديس ʿAyn Qadays", lang:"Arabic", when:"Modern", anchor:"Survey maps (to anchor)."}
];
const NAME_MORE = ["Kadesh-barnea is widely placed at ʿAyn el-Qudeirat; ʿAyn Qadeis, whose name echoes it, was an older proposal.",
  "Two Kadeshes? David Ben-Gad HaCohen (Dudu Cohen, TheTorah.com) reads the Torah as naming two places: Kadesh-barnea in the wilderness of Paran, and Kadesh in the wilderness of Zin on Edom's border, at ʿAyn Mūsā by Petra. Israel Knohl also places a Kadesh at ʿAyn Mūsā (whether he takes Kadesh-barnea to be there too is to check). Most others take them as one place. Each view will be given with who holds it.",
  "Reqem (Rekem) is the common Aramaic name, in the Targums, of at least one of these Kadeshes; it is also the old name of Petra. Which Kadesh each Targum passage means is to anchor from the texts.",
  "Beer-lahai-roi depends on where Kadesh is: at ʿAyn el-Ḥai by ʿAyn Mūsā (Ben-Gad HaCohen), or in north-east Sinai near ʿAyn el-Qudeirat (the other main candidate)."];
const NAME_ALT = "Qadesh means ‘holy’; Barneaʿ is unexplained.";

ATLAS.addCity({
  id: "kadesh", name: "Kadesh-barnea", title: "Kadesh-barnea and the other Kadesh",
  tri: [{t:"קדש ברנע", lang:"he"}, {t:"قادش برنيع", lang:"ar"}, {t:"Kadesh-barnea"}],
  center: [34.9300, 30.4800], zoom: 8.6, start: 0.1,
  labelAt: [34.4230, 30.6800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Qadesh Barneaʿ · Reqem · ʿAyn el-Qudeirat"
});
})();
