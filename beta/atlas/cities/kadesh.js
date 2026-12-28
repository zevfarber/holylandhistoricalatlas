// Kadesh-barnea at ʿAyn el-Qudeirat (the mainstream identification), with a second, contested Kadesh "in the wilderness
// of Zin" at ʿAyn Mūsā by Petra, and Beer-lahai-roi. Started 15 Dec 2026 (automatic pipeline); reworked the same day at
// Zev's request: Qudeirat = Kadesh-barnea, not shown as contested; the two-Kadesh view of David Ben-Gad HaCohen (Dudu
// Cohen, TheTorah.com) gets its own contested dot, credited to them, with the main competing
// view beside it; Beer-lahai-roi at ʿAyn el-Ḥai gets its own contested dot. Consensus labels, no anchors yet.
// 19 Dec: Grok report reports/kadesh (scope: identification debate) applied: Knohl credited only with what he wrote
// (‘biblical Kadesh’ near Petra, 2019); Qudeirat to OSM; Beer-lahai-roi position from the Ḥayy place-names (a guess).
// 20 Dec: Ben-Gad HaCohen's 2010 dissertation (PDF from Zev) used: abstract pp. 4, 6 and p. 112 (Ḥai grid 1971/9738,
// Palestine grid -> 35.4920/30.3535). Knohl's מן המעיין אל ההר (print only) not yet read.
// 16 Dec: anchors applied from the ChatGPT report reports/kadesh-routine (9/10; quotes as reported, to check). Positions and holders of each view updated from the ChatGPT report reports/petra-routine (sections 12–17).
// 20 Dec (Zev): split. The Kadesh of Zin / ʿAyn Mūsā view and Beer-lahai-roi moved to kadesh-zin.js; this entry is
// Kadesh-barnea only, with ʿAyn el-Qudeirat (main) and ʿAyn Qadeis (alternative).
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Kadesh-barnea in the Torah", from:-1500, to:-1000, ruler:"Egypt's reach in the south; desert tribes", tint:"#e0c9a0", note:"The Torah sends the spies out from Kadesh-barnea (Numbers 32:8; Deuteronomy 1:2), and the book of Joshua sets it on the southern border of Judah. Most scholars place it at ʿAyn el-Qudeirat, the richest spring of north-east Sinai; others at ʿAyn Qadeis nearby, whose name echoes it. No Late Bronze Age settlement has been found at either. Passages that say only ‘Kadesh’ are often read as short for Kadesh-barnea, and many hold they are the same place; others hold that a separate Kadesh lay in the wilderness of Zin on Edom's border (see the entry Kadesh (wilderness of Zin))."},
  {name:"Iron Age fortresses", from:-1000, to:-586, ruler:"Judah's southern frontier (to anchor)", tint:"#cba3b3", note:"A series of fortresses stands at Tell el-Qudeirat, by the richest spring of north-east Sinai. Their dates (from the 10th or the 8th century BCE to the 6th) and who built them are debated."},
  {name:"Persian and Hellenistic", from:-586, to:106, ruler:"Babylon, Persia, the Hellenistic kingdoms, then the Nabataeans", tint:"#d9b38c", note:"A small unfortified settlement stands in the fortress ruins in the Persian period; Hellenistic sherds lie in the valley. The Nabataeans control the routes between Petra and Gaza, but no Nabataean settlement is known at the spring."},
  {name:"Roman and Byzantine", from:106, to:640, exactFrom:true, ruler:"Rome, then Byzantium (province of Arabia; Palaestina Tertia)", tint:"#c5b1d8", note:"A small village stands in the valley. Eusebius and Jerome place Kadesh-barnea in the wilderness by Petra, not here; theirs is the earliest known identification."},
  {name:"Islamic to Ottoman", from:640, to:1906, ruler:"The caliphates, the Mamluks, then the Ottoman Empire", tint:"#c9d6a6", note:"The springs serve the Bedouin of north Sinai. In the 19th century Western travellers look for Kadesh: ʿAyn Qadeis is proposed for its name, ʿAyn el-Qudeirat for its water (who proposed which, and when, to anchor)."},
  {name:"Sinai under Egypt (British era)", from:1906, to:1956, exactFrom:true, ruler:"Egypt, under British control to 1922 (Ottoman–Egyptian line of 1906)", tint:"#b9c9d6", note:"The 1906 line puts the springs on the Egyptian side, a few kilometres from the later Israeli border. Woolley and Lawrence survey the area in 1914 (to anchor)."},
  {name:"Israel holds Sinai", from:1956, to:1957, exact:true, ruler:"Israel (military)", tint:"#c2cbe0", note:"Israel takes Sinai in the Suez war of 1956. Moshe Dothan digs at Tell el-Qudeirat. Israel leaves this part of Sinai by 22 January 1957 (Gaza and Sharm el-Sheikh in March)."},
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

const PERIOD_ANCHORS = [
  {site:"qudeirat", status:"draft", role:"bible",
   shows:"Moses names Kadesh-barnea as the place the spies set out from. A scholar sums up why most of their colleagues look for it at this oasis.", checked:"28 Dec 2026", state:"The Hebrew compared with Numbers 32:8 on Sefaria, 28 Dec 2026.", claim:"The Torah sends the spies out from Kadesh-barnea, and the book of Joshua runs Judah's southern border by it. Most scholars place Kadesh-barnea at ʿAyn el-Qudeirat; no settlement of the Late Bronze Age has been found there.",
   quote:"כה עשו, אבתיכם, בשלחי אתם מקדש ברנע, לראות את-הארץ.", rtl:"he",
   trans:"Thus your ancestors did when I sent them from Kadesh-barnea to see the land", transNote:"AI translation",
   where:"Numbers 32:8; also Deuteronomy 1:2 and Joshua 15:3. Passages that say only ‘Kadesh’ (e.g. Numbers 20:1) are often read as the same place; for the view that they are not, see the entry Kadesh (wilderness of Zin). Scholarship has no firm date for the sources of these books, and suggested dates range widely. They anchor what their authors believed.",
   also:[
    {quote:"since the late nineteenth century most scholars of biblical historical geography have identified the site of Kadesh-barnea with the oasis of 'En el-Qudeirat and the nearby 'En el-Qudeis", where:"Y. Levin, JANES 30 (2006), p. 65; also: ‘most have assumed that there was, in fact, only one Kadesh.’"}],
   more:["Kadesh in the ʿArava: Edward Robinson placed Kadesh at ʿAyn el-Weibeh, on the western side of the ʿArava: ‘We were much struck while at el-Weibeh, with the entire adaptedness of its position to the scriptural account of the proceedings of the Israelites, on their second arrival at Kadesh’ (Biblical Researches in Palestine, 1841, vol. 2, p. 582). The spring, ʿEn Yahav, lies at about 30.617 N, 35.190 E (GeoNames 293246).", "Beer-lahai-roi at Muweileh: John Rowlands (letter of 1842, printed in G. Williams, The Holy City, 1845, appendix p. 489 ff.) proposed the well of Moilahi (al-Muwayliḥ) on the road from Egypt; H. C. Trumbull lists as approving it Ritter, Tuch, Keil and Delitzsch, Wilton and Thomson (Kadesh-Barnea, 1884, p. 64 n. 3). Rowlands: ‘the Arabs of the country call it Moilahhi Hadjar (Hagar)’, and they showed him a ‘house of Hagar’ nearby (Williams 1845, pp. 489–490). The waterhole lies at about 30.688 N, 34.333 E (GeoNames 6413425).", "C. L. Woolley and T. E. Lawrence, The Wilderness of Zin (1915), pp. 69–71, made the case for ʿAyn el-Qudeirat, adding: ‘should we assume—we cannot prove it—that the fort was already built when Moses came’.", "R. Cohen, ‘Did I Excavate Kadesh-Barnea?’, BAR (May/June 1981): ‘Thus far our excavations have yielded nothing earlier than the tenth century B.C.’ He still thought ʿAyn el-Qudeirat ‘probably is Kadesh-Barnea of the Exodus’ (seen only in a repost; to check).", "H. J. Bruins and J. van der Plicht, Radiocarbon 49.2 (2007), p. 482: the lack of 2nd-millennium remains poses ‘a serious problem’ for the identifications; a radiocarbon date from the lowest ash layer gives 1258–1022 BCE.", "Earlier proposals: ʿAyn Qadeis (J. Rowlands 1842, printed 1845; E. H. Palmer 1871; H. C. Trumbull 1884); in the ʿArava, ʿAin el-Ḥoṣb / ʿEn Ḥatzeva, the spring at about 30.809 N, 35.246 E (K. von Raumer, Beiträge zur biblischen Geographie, 1843, p. 9) and ʿAyn el-Weibeh / ʿEn Yaḥav (E. Robinson 1841, vol. 2, pp. 582–583); by Petra (Eusebius and Jerome)."],
   alt:"Against ʿAyn Qadeis: N. Schmidt (JBL 29, 1910, p. 73), ‘The name of Kadesh has, no doubt, been preserved in the name ʿAin Kdes. But it does not necessarily follow that Kadesh Barnea was located at or near ʿAin Kdes.’ See the Names card for the other places proposed, and who holds each."},
  {site:"qudeirat", status:"draft",
   photo:{src:FP+"PikiWiki_Israel_75836_the_oasis_of_kadesh_barnea.jpg?width=960", caption:"The oasis of ʿAyn el-Qudeirat, 1967.", credit:"Ronnie Kenigsberg, PikiWiki Israel, CC BY 2.5, via Wikimedia Commons (as reported; to check)", href:C+"PikiWiki_Israel_75836_the_oasis_of_kadesh_barnea.jpg"},
   shows:"Potsherds with Hebrew writing came out of this fortress: fourteen of them, and two later jar stamps, by the excavator's count. The photo shows the oasis it guarded.", claim:"In the Iron Age a fortress stood on Tell el-Qudeirat by the spring. Its last phase was destroyed about 600 BCE. Its excavators found Hebrew ostraca and accounts written with Egyptian hieratic numerals. How many fortresses there were, and who built them, is debated.",
   quote:"Kadesh Barnea produced sixteen inscriptions, of which fourteen are ostraca and two are yhd stamps.",
   where:"R. Cohen, ‘Inscriptions’, in R. Cohen and H. Bernick-Greenberg, Excavations at Kadesh Barnea (Tell el-Qudeirat) 1976–1982 (IAA Reports 34, 2007), ch. 15, p. 245 (as quoted by an AI research assistant, ChatGPT; to check). Most of the ostraca come from the last fortress (Stratum 2). They include numeral exercises, a six-column ostracon, Hebrew with hieratic numerals and the weight ‘grh’ (gerah), and an alphabet exercise. The wording of the ostraca themselves is not yet seen.",
   more:["Cohen: a lower oval fortress (from the 10th century), a middle solid-walled fortress (8th century) and an upper casemate fortress (late 7th–early 6th century), destroyed about 586 (NEAEHL 3, 1993, pp. 844–847; IAA Reports 34, 2007).", "M. Dothan (IEJ 15, 1965, pp. 134–151): one fortress, built in the 9th or 8th century."],
   alt:"D. Ussishkin (IEJ 45, 1995, pp. 118–127): the ‘middle’ solid wall was the foundation of the casemate wall above it. I. Finkelstein (Tel Aviv 37, 2010, pp. 111–125): one rectangular fortress, built under Assyrian rule in the late 8th century, with Egyptian influence in the late 7th, destroyed about 604/603; the pottery does not fix Judah's border."},
  {site:"qudeirat", status:"draft",
   shows:"A jar stamp of two letters, short for Yehud, ties the people in the ruins to the Persian province of Judah.", claim:"After the fortress fell, a small unfortified settlement stood in its ruins in the Persian period, with imported Greek pottery and a ‘Yehud’ stamp impression. Hellenistic sherds were found in the valley. No Nabataean settlement has been found at the spring.",
   quote:"יה", rtl:"he", trans:"Yh, short for Yehud (Judah, as a Persian province)", transNote:"the stamp's two Aramaic letters, as read by R. Cohen, who files it among the ‘yhd’ stamps",
   where:"Stamp impression from Tell el-Qudeirat: R. Cohen, ‘Inscriptions’ (IAA Reports 34, 2007), p. 253; NEAEHL 3, p. 847; I. Finkelstein, Tel Aviv 37 (2010), p. 122 and n. 9 (he dates it to the 4th–3rd century and doubts a second one).",
   more:["M. Dothan (IEJ 15, 1965, pp. 144–151): an Attic lekythos of the 5th century BCE; occupation may have gone on into the Hellenistic period.", "Woolley and Lawrence (1915), pp. 63–64: Hellenistic sherds washed down the valley."],
   alt:"A ‘Yehud’ stamp shows goods from the province, not that the oasis belonged to it."},
  {site:"qudeirat", status:"draft",
   shows:"Woolley and Lawrence saw the ruins of fifteen to twenty poor stone houses here. Eusebius, in the 4th century, looked for Kadesh-barnea elsewhere, in the wilderness that stretches to Petra.", claim:"In Roman and Byzantine times a small village stood on the north side of the Qudeirat valley. Water channels there were built in the 7th century. Christian writers of the time placed Kadesh-barnea near Petra, not here.",
   quote:"The remains now visible are those of from fifteen to twenty poor small houses, built in unshaped rubble.",
   where:"C. L. Woolley and T. E. Lawrence, The Wilderness of Zin (Palestine Exploration Fund Annual 3, 1915), pp. 62–64, on the Byzantine village in the valley. They dated it by its ribbed Gaza ware, and also found Roman terra sigillata.",
   also:[{quote:"Κάδης Βαρνή … ἔρημος ἡ παρατείνουσα Πέτρα πόλει τῆς Ἀραβίας, ἔνθα ἀναβάσα ἐτελεύτησεν Μαριάμ", trans:"Kadesh-barne … the wilderness that stretches to Petra, a city of Arabia, where Miriam went up and died",
     where:"Eusebius, Onomasticon, ed. Klostermann (1904), p. 112, lines 8–9 (one manuscript reads ‘Palestine’ for ‘Arabia’). Jerome's Latin: ‘et Cades Barne in deserto, quae coniungitur ciuitati Petrae in Arabia. ubi occubuit Maria’ (p. 113)."}],
   more:["H. J. Bruins and J. van der Plicht, Radiocarbon 49.2 (2007), pp. 481–497, at p. 489: charcoal in the mortar of two water installations gives 7th-century CE dates, which ‘would fit either the end of the Byzantine period or the beginning of the Early Muslim period’."],
   alt:""},
  {site:"qudeirat", status:"draft",
   shows:"Two 19th-century travellers describe the springs: Rowlands tells them apart by name in 1842, and Trumbull stands by a pool at ʿAyn el-Qudeirat.", claim:"The springs watered the Bedouin of north Sinai; the Guderat tribe buried its dead on the old mound. In the 19th century Western travellers came looking for Kadesh, and told the two springs, ʿAyn Qadeis and ʿAyn el-Qudeirat, apart.",
   quote:"Waving flags, four or five feet high, bordered this pool",
   where:"H. Clay Trumbull, Kadesh-Barnea (New York, 1884), p. 283, at ʿAyn el-Qudeirat (‘At 5.15 we descended into Wady Ayn el-Qadayrat’, about p. 278). He had reached ʿAyn Qadeis on 30 March 1881 (N. Schmidt, JBL 29, 1910, p. 69).",
   also:[{quote:"Kadeirat and Kaseimeh, now, and perhaps always, merely fountains or springs, lie to the west of Kades",
     where:"John Rowlands, 1842, as printed by Trumbull (1884), p. 215 (first in G. Williams, The Holy City, 1845, appendix)."}],
   more:["Woolley and Lawrence (1915), pp. 61–63: Muslim graves on the mound, among them graves of the Guderat. No continuous medieval village has been found.", "Schmidt (1910) and Woolley and Lawrence found Trumbull's account of ʿAyn Qadeis overdrawn. Whether E. H. Palmer (1870) reached ʿAyn Qadeis is disputed."],
   alt:""},
  {site:"qudeirat", status:"draft",
   shows:"The 1906 agreement draws the line, and a Lebanese historian writing in 1916 puts this spring on the Egyptian side of it. Woolley and Lawrence describe the fortress they measured.", claim:"The Ottoman–Egyptian line of 1906 left the springs on the Egyptian side. In early 1914 Woolley and Lawrence surveyed the fortress for the Palestine Exploration Fund.",
   quote:"وهذه العين وواديها للقديرات التياها، وقد دخلتا في حدِّ مصر", rtl:"ar",
   trans:"This spring and its valley belong to the Qudeirat of the Tiyaha, and both have come within the boundary of Egypt", transNote:"AI translation",
   where:"Naʿum Shuqayr, تاريخ سينا والعرب (History of Sinai and the Arabs, 1916), part 1, ‘في أوديتها ومياهها’, under وادي القديرات (Hindawi edition, unpaginated).",
   also:[{quote:"The administrative separating line, as shown on map attached to this Agreement, begins at the point of Ras Taba",
     where:"Agreement signed at Rafah, 1 October 1906, article 1, as reproduced in the Taba award of 29 September 1988 (Reports of International Arbitral Awards XX, p. 19, para. 46). The article does not name the springs."},
    {quote:"The design of the building was a long rectangle",
     where:"Woolley and Lawrence, The Wilderness of Zin (1915), p. 64 and fig. 8, on the fortress of Tell el-Qudeirat."}],
   alt:""},
  {site:"qudeirat", status:"draft",
   shows:"Moshe Dothan writes of surveying northern Sinai late in 1956. A UN report dates Israel's departure from this area to 22 January 1957.", claim:"Israel took Sinai in the Suez war of 1956. Late in 1956 Moshe Dothan made soundings at Tell el-Qudeirat for Israel's Department of Antiquities. Israel left this part of Sinai by 22 January 1957.",
   quote:"In the later parts of 1956, an archaeological survey was carried out in the northern Sinai Peninsula",
   where:"M. Dothan, ‘The Fortress at Kadesh-Barnea’, Israel Exploration Journal 15 (1965), p. 134.",
   also:[{quote:"evacuated by 22 January 1957, with the exception of the Sharm el Sheikh area and the Gaza Strip",
     where:"United Nations, Summary Study … of the [UN Emergency] Force, A/3943 (9 October 1958), p. 12. Gaza was left on 6–7 March and Sharm el-Sheikh on 8–12 March 1957."}],
   alt:""},
  null,
  {site:"qudeirat", status:"draft",
   shows:"The excavator counts ten seasons of digging between 1976 and 1982. The peace treaty of 1979 returns Sinai to Egypt.", claim:"Israel took Sinai again in 1967. Rudolph Cohen excavated Tell el-Qudeirat for Israel's Department of Antiquities from 1976 to 1982. Under the peace treaty of 1979 Israel left Sinai, completing the withdrawal on 25 April 1982.",
   quote:"Between 1976 and 1982, ten seasons of excavations took place at the site",
   where:"R. Cohen, ‘Kadesh-Barnea’, New Encyclopedia of Archaeological Excavations in the Holy Land 3 (1993), p. 844. The last field survey of the area was made in February–April 1982 (M. Haiman, IAA Reports 34, 2007, p. 307).",
   also:[{quote:"Egypt will resume the exercise of its full sovereignty over the Sinai.",
     where:"Treaty of Peace between Egypt and Israel, 26 March 1979, article I.2 (UN Treaty Series 1136, p. 116). Egypt marks 25 April 1982 as the day of the last withdrawal (State Information Service)."}],
   alt:""},
  {site:"qudeirat", status:"draft",
   shows:"Egypt's environment agency lists both springs, by their Arabic names, near al-Quseima on the border.", claim:"The springs of Qudeirat and Qadeis are in Egypt's North Sinai Governorate, near al-Quseima on the border, and still water fields and people.",
   quote:"توجد بشمال سيناء اثنان من العيون الطبيعية بمنطقة القسيمة على خط الحدود الدولية هما", rtl:"ar",
   trans:"In North Sinai there are two natural springs in the area of al-Quseima on the international border: [ʿAyn al-Judayrāt and ʿAyn Qudays]", transNote:"AI translation; the two names are the headings that follow",
   where:"Egyptian Environmental Affairs Agency, التوصيف البيئي لمحافظة شمال سيناء (Environmental Description of North Sinai Governorate), ch. 4, §4.1, p. 85. It gives flows of 60 and 5 cubic metres an hour.",
   alt:""}
];

const SITES = [
  {id:"qudeirat", at:[34.42250, 30.64801], side:"left", phases:[
    ...perPeriod(-1500, -1000, {name:"ʿAyn el-Qudeirat — Kadesh-barnea?", state:"active", see:[{city:"kadesh", site:"qadeis", label:"ʿAyn Qadeis — Kadesh-barnea?"}], seeHead:"Other candidates for Kadesh-barnea", blurb:"The richest spring of north-east Sinai, the mainstream identification of Kadesh-barnea. No Late Bronze settlement found. Position: the tell (OpenStreetMap).", known:"consensus", basis:"Survey and excavation reports (to cite)."}),
    ...perPeriod(-1000, -586, {name:"Tell el-Qudeirat fortress — Kadesh-barnea?", state:"active", see:[{city:"kadesh", site:"qadeis", label:"ʿAyn Qadeis — Kadesh-barnea?"}], seeHead:"Other candidates for Kadesh-barnea", blurb:"The Iron Age fortresses by the spring.", known:"consensus", basis:"Excavations of M. Dothan (1956) and R. Cohen (1976–82) (to cite)."}),
    ...perPeriod(-586, 2027, {name:"Tell el-Qudeirat (ruin) — Kadesh-barnea?", state:"ruin", see:[{city:"kadesh", site:"qadeis", label:"ʿAyn Qadeis — Kadesh-barnea?"}], seeHead:"Other candidates for Kadesh-barnea", blurb:"The fortress mound by the spring of ʿAyn el-Qudeirat.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"qadeis", at:[34.48417, 30.58361], side:"right", phases:[
    ...perPeriod(-1500, 2027, {name:"ʿAyn Qadeis — Kadesh-barnea?", state:"active", see:[{city:"kadesh", site:"qudeirat", label:"ʿAyn el-Qudeirat — Kadesh-barnea? (main view)"}], seeHead:"Other candidates for Kadesh-barnea", blurb:"A smaller spring, about 8 km from ʿAyn el-Qudeirat, whose name echoes Kadesh. Held to be Kadesh by G. I. Davies (The Way of the Wilderness, 1979, pp. 74–77, 88); D. Jericke (Die Landnahme im Negev, 1997, pp. 79–110) takes Kadesh as the oasis region of both springs. Position: Jericke's coordinates.", known:"consensus", basis:"The spring and its name (to anchor)."})
  ]}
];

const CITY_NAMES = [
  {from:-1500, to:2027, name:"Kadesh-barnea"}
];

const EXTENTS = [];

const NAMES = [
  {form:"קָדֵשׁ בַּרְנֵעַ Qadesh Barneaʿ", lang:"Biblical Hebrew", when:"Iron Age texts", anchor:"Numbers 32:8: ‘מקדש ברנע’; Deuteronomy 1:2: ‘עד, קדש ברנע’."},
  {form:"קָדֵשׁ Qadesh", lang:"Biblical Hebrew", when:"Iron Age texts", anchor:"Numbers 20:1: ‘וישב העם, בקדש’ (‘the people stayed at Kadesh’)."},
  {form:"רְקַם גֵּיאָה Reqem Geʾa", lang:"Aramaic (Targums)", when:"Roman to late antique", anchor:"Targum Onkelos renders Kadesh-barnea as ‘רקם גיאה’ (Numbers 32:8; Deuteronomy 1:2)."},
  {form:"Καδης Βαρνη Kadēs Barnē", lang:"Greek", when:"Roman", anchor:"Eusebius, Onomasticon, ed. Klostermann, p. 112, lines 7–8: ‘Κάδης’, ‘Κάδης Βαρνή’ (Jerome: ‘Cades’, ‘Cadesbarne’)."},
  {form:"عين القديرات ʿAyn al-Qudayrāt", lang:"Arabic", when:"Modern", anchor:"Naʿum Shuqayr (1916): ‘وفي رأسه «عين القديرات» المنسوبة إليه’ (‘at its head is the spring of al-Qudeirat, named after it’). Also Kadeirat (Rowlands 1842), Ayn el-Qadayrat (Trumbull 1884), Ain el Guderat (Woolley and Lawrence 1915), عين الجديرات (Egypt's EEAA)."},
  {form:"عين قديس ʿAyn Qadays", lang:"Arabic", when:"Modern", anchor:"Naʿum Shuqayr (1916), on Wadi Qudeis: ‘وفي رأسه «عين قُدَيس» المنسوبة إليه’ (‘at its head is ʿAyn Qudeis, named after it’); عين قديس in Egypt's EEAA survey (p. 85)."}
];
const NAME_MORE = [ "Kadesh-barnea is widely placed at ʿAyn el-Qudeirat (C. L. Woolley and T. E. Lawrence 1915, pp. 69–71; J. Simons 1959; F.-M. Abel 1967; R. Cohen 1993). G. I. Davies (1979) holds ʿAyn Qadeis, whose name echoes it; D. Jericke (1997) takes Kadesh as the oasis of both springs. Eusebius and Jerome placed Kadesh-barnea in the wilderness by Petra.",
  "Plain ‘Kadesh’: many take it as short for Kadesh-barnea; David Ben-Gad HaCohen (dissertation 2010; TheTorah.com) holds it is a separate Kadesh in the wilderness of Zin, at ʿAyn Mūsā by Petra. That view has its own entry, Kadesh (wilderness of Zin)."];
const NAME_ALT = "Qadesh means ‘holy’; Barneaʿ is unexplained.";

ATLAS.addCity({
  id: "kadesh", name: "Kadesh-barnea", title: "Kadesh-barnea through time",
  tri: [{t:"קדש ברנע", lang:"he"}, {t:"قادش برنيع", lang:"ar"}, {t:"Kadesh-barnea"}],
  center: [34.4550, 30.6150], zoom: 11.4, start: 0.1,
  mapAt: [34.42750, 30.64722],
  labelAt: [34.4230, 30.6800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Qadesh Barneaʿ · Reqem Geʾa · ʿAyn el-Qudeirat"
});
})();
