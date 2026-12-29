// Kadesh in the wilderness of Zin, on Edom's border: split out of the Kadesh-barnea entry on 20 Dec 2026 at Zev's request
// ("Kadesh-barnea and the other Kadesh ... should be separate topics"). The view that this is a place distinct from
// Kadesh-barnea, at ʿAyn Mūsā by Petra, is David Ben-Gad HaCohen's (dissertation, Hebrew University 2010; TheTorah.com),
// credited to him and marked contested; the main competing view (plain "Kadesh" = Kadesh-barnea) is given beside it.
// Anchors moved from kadesh.js (Grok report reports/kadesh, ChatGPT kadesh-routine/petra-routine, the dissertation).
(function(){

const STOPS = [
  {name:"Kadesh in the Torah", from:-1500, to:-100, ruler:"In the Torah's story: on the border of Edom", tint:"#e0c9a0", note:"The Torah has Israel stay at Kadesh in the wilderness of Zin, where Miriam dies and Moses brings water from the rock, and from where Moses asks the king of Edom for passage, ‘in Kadesh, the town on the border of your territory’ (Numbers 20). Scholarship has no firm date for the sources of these books, and suggested dates range widely. Whether this Kadesh is a place of its own is disputed: many read every plain ‘Kadesh’ as short for Kadesh-barnea, in north-east Sinai (see that entry); David Ben-Gad HaCohen holds it is a different place, at ʿAyn Mūsā by Petra."},
  {name:"Reqem", from:-100, to:640, ruler:"The Nabataeans, then Rome and Byzantium (province of Arabia)", tint:"#d9b38c", note:"In Aramaic the Targums call Kadesh ‘Reqem’, the name Josephus gives Petra (‘Rekeme’). Josephus puts Aaron's death by Petra, and Eusebius places Kadesh(-barnea) in the wilderness by Petra, with Miriam's tomb there. Whether these writers meant the Kadesh of Zin, Kadesh-barnea, or both, is part of the dispute."},
  {name:"Moses' spring", from:640, to:2026, ruler:"The caliphates to the Ottomans, then Transjordan and Jordan", tint:"#c9d6a6", note:"The spring at the head of Wadi Mūsā, ‘Moses' valley’, is shown in a domed building as the place where Moses struck the rock (local tradition; when it began is still being researched)."}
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

const PERIOD_ANCHORS = [
  {site:"ayn-musa", status:"draft", contested:true, role:"bible",
   shows:"In Numbers, Moses sends messengers from Kadesh to the king of Edom and calls it a town on Edom's border. Ben-Gad HaCohen builds on this to separate it from Kadesh-barnea and place it at Petra.", checked:"28 Dec 2026", state:"The Hebrew compared with Numbers 20:16 on Sefaria, 28 Dec 2026.", claim:"The Torah places a Kadesh in the wilderness of Zin on the border of Edom. David Ben-Gad HaCohen reads it as a different place from Kadesh-barnea and locates it at ʿAyn Mūsā by Petra; most scholars take every plain ‘Kadesh’ as Kadesh-barnea.",
   quote:"וְהִנֵּה אֲנַחְנוּ בְקָדֵשׁ עִיר קְצֵה גְבוּלֶךָ", rtl:"he", trans:"Now we are in Kadesh, the town on the border of your territory", where:"Numbers 20:16, last clause: Moses' message to the king of Edom (NJPS, 1985). The verse behind the view that a Kadesh lay on Edom's border.",
   also:[
    {quote:"Kadesh and Kadesh-barnea are two different places; moreover, Kadesh is not in the Wilderness of Paran, but in the Wilderness of Zin.", where:"David Ben-Gad HaCohen, ‘Solving the Problem of Kadesh in the Wilderness of Paran’, TheTorah.com (2015). He places Kadesh-barnea at ʿAyn el-Qudeirat and Kadesh at ʿAyn Mūsā by Petra. Contested."},
    {quote:"Reqem-geiah is the Aramaic name for Kadesh-barnea in the Sinai, while the Aramaic/Nabatean Reqem is the Biblical Kadesh, the Hellenistic Petra, and the present-day Wadi Musa.", where:"David Ben-Gad HaCohen, Kadesh in the Pentateuchal Narratives (PhD dissertation, Hebrew University of Jerusalem, 2010; supervisor B. J. Schwartz), English abstract, p. 4. He finds the split in the Aramaic Targums, ‘in which every instance of Kadesh is rendered as “Reqem,” and Kadesh-barnea as “Reqem-geiah”’, and places Reqem-geiah at ʿAyn el-Qudeirat. His later TheTorah.com articles may refine details. Contested."}],
   more:["Was Kadesh the place where the law was given? J. Wellhausen held that the Torah keeps an alternative tradition placing the revelation and the giving of the laws at Kadesh (Prolegomena, pp. 342–347). Israel Knohl argues against it in ‘השערת ולהאוזן אודות ההתגלות בקדש והפרכתה’ (‘Wellhausen's hypothesis about the revelation at Kadesh and its refutation’), מן המעיין אל ההר (From the Spring to the Mountain), appendix B, pp. 103–104: he reads the Kadesh passages as stories of Israel testing God over food and water, not as a rival Sinai. These pages do not discuss where Kadesh was.", "Israel Knohl writes of ‘the vicinity of modern-day Petra, biblical Kadesh (Reqem in Aramaic)’ (TheTorah.com, 2019). No statement of his on two Kadeshes or on ʿAyn Mūsā has been found in print.", "Medieval readers who saw two places: Rashi on Num 32:8, Ibn Ezra on Num 20:14, Ramban on Num 12:16 (‘לא קדש אשר במדבר צין’, ‘not the Kadesh in the wilderness of Zin’). Modern: S. D. Isaacs (1917, pp. 22–24) and G. J. Wenham (Numbers, p. 152), as listed by Y. Levin (JANES 30, 2006, p. 65 n. 39); their places differ."],
   alt:"The main competing view: Y. Levin, JANES 30 (2006), p. 65: ‘most have assumed that there was, in fact, only one Kadesh.’ On that view every Kadesh is Kadesh-barnea, widely placed at ʿAyn el-Qudeirat in north-east Sinai (see the Kadesh-barnea entry)."},
  {site:"ayn-musa", status:"draft", role:"later",
   shows:"The Aramaic translation of the Torah calls this Kadesh ‘Reqem’, a name that Petra also carried.", claim:"The Aramaic Targums render Kadesh as ‘Reqem’, and Kadesh-barnea as ‘Reqem Geʾa’. Reqem is also the old name of Petra.",
   quote:"ברקם, קרתא דבסטר תחומך", rtl:"he",
   trans:"in Reqem, a city at the edge of your territory", transNote:"AI translation",
   where:"Targum Onkelos, Numbers 20:16 (Moses to the king of Edom). Kadesh-barnea is ‘רקם גיאה’ in Onkelos to Numbers 32:8 and Deuteronomy 1:2. Josephus names Petra ‘Rekeme’ and puts Aaron's death by it (Antiquities 4.82–83, 4.161).",
   more:["David Ben-Gad HaCohen (dissertation, 2010, abstract p. 4) finds that the Targums render every Kadesh as ‘Reqem’ and every Kadesh-barnea as ‘Reqem-geiah’, and that both names appear in Tannaitic literature: Reqem-geiah on the southern border of the Land of Israel, Reqem beyond it to the east.", "Eusebius, Onomasticon (ed. Klostermann, p. 112) puts Kadesh-barne in the wilderness by Petra, with Miriam's tomb there."],
   alt:""},
  {site:"ayn-musa", status:"draft", role:"tradition",
   shows:"Local tradition says that this is the spring that flowed when Moses struck the rock. The quote records the tradition as it is told today.", claim:"Today a domed building at the entrance to Wadi Mūsā houses the spring that, by local tradition, began to flow when Moses struck the rock.",
   quote:"בבניין זה נמצא המעיין, אשר לפי המסורת המקומית, החל לנבוע, כאשר משה הכה בסלע", rtl:"he",
   trans:"In this building is the spring which, according to local tradition, began to flow when Moses struck the rock", transNote:"our translation",
   where:"David Ben-Gad HaCohen, Kadesh in the Pentateuchal Narratives (Hebrew University, 2010), preface: what guides tell groups at the white building ‘with three white egg-shaped domes’ at the entrance to Wadi Mūsā. It records the tradition, not the event.",
   alt:""}
];

const SITES = [
  {id:"ayn-musa", at:[35.49781, 30.32444], side:"right", phases:[
    ...perPeriod(-1500, -100, {name:"ʿAyn Mūsā — Kadesh? · contested", state:"active", see:[{city:"kadesh", site:"qudeirat", label:"ʿAyn el-Qudeirat — Kadesh-barnea? (the view that every Kadesh is Kadesh-barnea)"}], seeHead:"Other candidates for Kadesh", blurb:"Kadesh in the wilderness of Zin on Edom's border (Numbers 20), placed at ʿAyn Mūsā by Petra by David Ben-Gad HaCohen. Others hold that every plain ‘Kadesh’ is Kadesh-barnea, in north-east Sinai. Position: the spring.", known:"consensus", basis:"Numbers 13:26 (Paran) and 20:1, 20:16 (Zin, Edom's border); Ben-Gad HaCohen, ‘Solving the Problem of Kadesh in the Wilderness of Paran’ (TheTorah.com, 2015), building on his dissertation, Kadesh in the Pentateuchal Narratives (Hebrew University, 2010), ch. 1. Medieval precedent for two Kadeshes: Rashi on Num 32:8, Ibn Ezra on Num 20:14, Ramban on Num 12:16 (‘לא קדש אשר במדבר צין’, ‘not the Kadesh in the wilderness of Zin’). Targum Onkelos calls Kadesh ‘Reqem’ and Kadesh-barnea ‘Reqem Geʾa’; Josephus names Petra ‘Rekeme’ and puts Aaron's death by it (Antiquities 4.82–83, 4.161); Eusebius' Onomasticon puts Kadesh-barne in the wilderness by Petra and shows Miriam's tomb there (ed. Klostermann, p. 112). In Deuteronomy, Ben-Gad HaCohen holds, the two names are merged and both placed at ʿAyn Mūsā (TheTorah.com, 2023, n. 6). Earlier modern holders of two Kadeshes: S. D. Isaacs (1917, pp. 22–24) and G. J. Wenham (Numbers, p. 152), as listed by Y. Levin (JANES 30, 2006, p. 65 n. 39); their places differ. No other modern scholar found who puts Kadesh at ʿAyn Mūsā itself (AI-assisted search, Dec 2026)."}),
    ...perPeriod(-100, 640, {name:"ʿAyn Mūsā — Kadesh? · contested", state:"active", see:[{city:"kadesh", site:"qudeirat", label:"ʿAyn el-Qudeirat — Kadesh-barnea? (the view that every Kadesh is Kadesh-barnea)"}], seeHead:"Other candidates for Kadesh", blurb:"The spring that fed Petra (Reqem). Whether ancient writers placed Kadesh here is part of the dispute.", known:"consensus", basis:"Targum Onkelos; Josephus; Eusebius (see the card)."}),
    ...perPeriod(640, 2027, {name:"ʿAyn Mūsā (Moses' spring)", state:"active", blurb:"The spring at the head of Wadi Mūsā, shown as the rock Moses struck.", known:"consensus", basis:"Local tradition (see the card)."})
  ]},
  {id:"lahai-roi", at:[35.4920, 30.3535], side:"left", phases:[
    ...perPeriod(-1500, 2027, {name:"Ḥai — Beer-lahai-roi? · contested", state:"active", blurb:"Hagar's well ‘between Kadesh and Bered’ (Genesis 16:14), placed at ʿAyn el-Ḥai beside ʿAyn Mūsā by David Ben-Gad HaCohen (dissertation 2010, p. 112; TheTorah.com). He takes Bered as Siq al-Bārid (‘Little Petra’), with Ḥai on the way between it and ʿAyn Mūsā: ‘an abandoned village with about 30 houses and a sealed spring’, hidden in a small inner valley, on the way from Siq al-Bārid to Shawbak noted by Braslavsky in 1924 as ‘ʿAin el-Ḥai’ (p. 112, our translation). Other proposals: ʿAyn el-Muweileh near ʿAyn Qadeis (J. Rowlands, in G. Williams, The Holy City, 1845, appendix p. 489; approved by Ritter, Tuch, Keil and Delitzsch, Wilton and Thomson, per Trumbull 1884, p. 64 n. 3; followed by G. A. Smith and H. Gunkel); ʿEn ʿAvdat or Beʾer Mashʾabbim in the Negev (Hebrew Wikipedia, no holder named); south of Kadesh (J. Simons 1959, p. 217); west or south-west of Beersheba toward Gerar (D. Jericke, WiBiLex ‘Beer Lahai-Roï’, 2011, §3.4). Onkelos renders Bered as Hagra. Other candidates are not yet placed on the map: ʿAyn el-Muweileh (position still being researched); ʿEn ʿAvdat and Beʾer Mashʾabbim (no holder named yet). The Jerusalem Targum puts the well ‘between Reqem and Ḥalutza’ (Gen 16:14). Position: his grid reference 1971/9738 (Palestine grid), converted; about 1.5 km from our earlier guess at Jabal al-Ḥayy.", known:"consensus", basis:"Genesis 16:14, 24:62, 25:11 (to quote); D. Ben-Gad HaCohen, Kadesh in the Pentateuchal Narratives (2010), p. 112 and English abstract p. 6 (‘the narrative of Beer-lahai-roi, which we situate in Ein Hai, between (Ein) Kadesh and (Siq el-) Bared’); ‘Locating Be'er Lahai Ro'i’, TheTorah.com."})
  ]}
];

const CITY_NAMES = [
  {from:-1500, to:-100, name:"Kadesh?"},
  {from:-100, to:640, name:"Reqem?"},
  {from:640, to:2027, name:"ʿAyn Mūsā"}
];

const EXTENTS = [];

const NAMES = [
  {form:"קָדֵשׁ Qadesh", lang:"Biblical Hebrew", when:"Torah", anchor:"Numbers 20:1: ‘וישב העם, בקדש’ (‘the people stayed at Kadesh’); 20:16: ‘בקדש עיר קצה גבולך’."},
  {form:"רְקַם Reqem", lang:"Aramaic (Targums)", when:"Roman to late antique", anchor:"Targum Onkelos, Numbers 20:16: ‘ברקם, קרתא דבסטר תחומך’ (‘in Reqem, a city at the edge of your territory’)."},
  {form:"عين موسى ʿAyn Mūsā", lang:"Arabic", when:"Today", anchor:"The spring and village at the head of Wadi Mūsā (general knowledge)."}
];
const NAME_MORE = ["Two Kadeshes? David Ben-Gad HaCohen (Dudu Cohen, TheTorah.com) reads the Torah as naming two places: Kadesh-barnea in the wilderness of Paran, and Kadesh in the wilderness of Zin on Edom's border, at ʿAyn Mūsā by Petra. Ben-Gad HaCohen first set this out in his Hebrew University dissertation, Kadesh in the Pentateuchal Narratives (2010). Israel Knohl writes of ‘the vicinity of modern-day Petra, biblical Kadesh (Reqem in Aramaic)’ (TheTorah.com, 2019). Medieval readers who saw two places: Rashi, Ibn Ezra, Nahmanides; modern: Isaacs (1917), Wenham. Most others take them as one place (Levin 2006, p. 65). Each view will be given with who holds it.", "Reqem (Rekem) is the Aramaic name of Kadesh in the Targums, and the old name of Petra. David Ben-Gad HaCohen (dissertation, 2010, abstract p. 4) finds that the Targums render every Kadesh as ‘Reqem’ and Kadesh-barnea as ‘Reqem-geiah’, and that both names appear in Tannaitic literature: Reqem-geiah on the southern border of the Land of Israel (he places it at ʿAyn el-Qudeirat), Reqem beyond it to the east (Petra / Wadi Mūsā).", "Beer-lahai-roi depends on where Kadesh is: at ʿAyn el-Ḥai by ʿAyn Mūsā (Ben-Gad HaCohen), or in north-east Sinai near ʿAyn el-Qudeirat (the other main candidate)."];
const NAME_ALT = "Qadesh means ‘holy’. Kadesh-barnea, in north-east Sinai, has its own entry.";

ATLAS.addCity({
  id: "kadesh-zin", name: "Kadesh (wilderness of Zin)", title: "Kadesh in the wilderness of Zin? (contested)",
  tri: [{t:"קדש", lang:"he"}, {t:"عين موسى", lang:"ar"}, {t:"Kadesh"}],
  center: [35.4800, 30.3400], zoom: 12.4, start: 0.1, mapAt: [35.49781, 30.32444],
  labelAt: [35.4700, 30.3150], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Qadesh · Reqem · ʿAyn Mūsā"
});
})();
