// Modiʿin: ancient Modiʿin of the Maccabees and the modern city of Modiʿin-Maccabim-Reʿut. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// 15 Dec 2026: anchors applied from the research report holylandatlas-research/reports/modiin/report.md. That report is a
// ChatGPT trial (second researcher), not Grok: no scans were saved, so every quote here is as that researcher gave it and is
// still to check on the page. The report file is cut off after section 9.1 (modern city details and coordinates missing).
// Where ancient Modiʿin stood is debated. Nine Arab villages on or by the modern city's land were emptied in July 1948: one
// exact "1948" stop, each village its own spot with what each side says. Four of them (Buwayra, Bayt Shanna, ʿAjanjul, ʿInnaba)
// may lie just outside the city limits: to check. Latrun's villages (ʿImwas, Yalu, Beit Nuba; 1967) belong to their own place.
(function(){

const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Maccabees", from:-200, to:-63, ruler:"The Seleucid Empire, then the Hasmonean kingdom (from c. 140 BCE)", tint:"#b7c8c0", note:"Modiʿin is the village of the priest Mattathias, where the king's officers come to force a sacrifice and the revolt against the Seleucids begins. Simon later builds a tomb monument for his family here. At Umm el-ʿUmdan, inside the modern city, a Jewish village of this time has been dug up, with a public hall that its excavators take to be a synagogue. Whether that village is Modiʿin is debated."},
  {name:"Roman", from:-63, to:135, ruler:"Herod, then Rome", tint:"#c5b1d8", note:"The village at Umm el-ʿUmdan has a larger synagogue from Herod's time and lives on to the Bar Kokhba revolt: a coin of the revolt's second year was found by the synagogue. The Mishnah uses ‘Modiʿim’ as a marker of distance from Jerusalem."},
  {name:"Byzantine to Ottoman", from:135, to:1917, ruler:"Rome, Byzantium, the caliphates, the Crusaders, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"About 300 CE Eusebius knows Modeeim as a village near Lydda where the tombs of the Maccabees are shown. The village of al-Midya keeps the name. In 1869–70 travellers identify it with Modiʿin and a burial structure nearby with the Maccabees' tomb; excavations there found Christian mosaics of the 6th–7th centuries, and its first date is open."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Ramle sub-district)", tint:"#d8b4b4", note:"The hills are farmed by Arab villages. In 1945 al-Midya has 320 people; Barfiliya 730, al-Burj 480, Bir Maʿin 510, Kharruba 170, al-Kunayyisa 40, Khirbat al-Buwayra 190, Bayt Shanna 210 and ʿInnaba 1,420."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"Israel in the west; the Arab Legion (Transjordan) in the east", tint:"#c9a0a0", note:"Between 10 and 16 July 1948, in Operation Dani, the Yiftah Brigade takes the villages on the land where the city now stands: ʿInnaba, Kharruba and al-Kunayyisa on 10 July, Barfiliya, al-Burj and Bir Maʿin on 15–16 July, and probably Khirbat al-Buwayra, Bayt Shanna and ʿAjanjul in the same days. All are left empty. Israeli records speak of capture and of houses blown up; the few villagers' accounts found so far speak of leaving in fear before the soldiers came, or of being forced out. Each village has its own spot on the map."},
  {name:"On the armistice line", from:1949, to:1967, ruler:"Israel to the west, Jordan to the east (al-Midya); no-man's-land between", tint:"#c8b9a8", note:"Most of the future city's land is on the Israeli side of the 1949 armistice lines. To the east the Israeli and Jordanian lines part and enclose a no-man's-land, where Maccabim will later stand. Al-Midya is on the Jordanian side."},
  {name:"Israel", from:1967, to:1993, ruler:"Israel (al-Midya: Israeli military rule over the West Bank)", tint:"#c9c0d8", note:"After the 1967 war the whole area is under Israeli control. Maccabim is founded in 1985 in the former no-man's-land, and Reʿut from 1987 on the site of Bir Maʿin. In December 1985 the government decides to build ‘an urban settlement in the Modiʿin area’."},
  {name:"Modiʿin", from:1993, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The city's cornerstone is laid in 1993 and its first people move in in 1996; it becomes a city in 2001 and is joined with Maccabim-Reʿut in 2003. Some 100,000 people live here. Al-Midya, across the Green Line, is a Palestinian village."}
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
  {site:"umdan", status:"draft",
   photo:{src:FP+"%D7%91%D7%99%D7%AA_%D7%9B%D7%A0%D7%A1%D7%AA_%D7%95%D7%9E%D7%A7%D7%95%D7%95%D7%94_%D7%98%D7%94%D7%A8%D7%94_%D7%90%D7%95%D7%9D_%D7%90%D7%9C_%D7%A2%D7%95%D7%9E%D7%93%D7%90%D7%9F%2C_%D7%9E%D7%95%D7%93%D7%99%D7%A2%D7%99%D7%9F.jpg?width=960", find:true, caption:"The synagogue and ritual bath of the Second Temple period at Umm el-ʿUmdan, Modiʿin.", credit:"Anatavital, CC BY-SA 4.0, via Wikimedia Commons", href:C+"%D7%91%D7%99%D7%AA_%D7%9B%D7%A0%D7%A1%D7%AA_%D7%95%D7%9E%D7%A7%D7%95%D7%95%D7%94_%D7%98%D7%94%D7%A8%D7%94_%D7%90%D7%95%D7%9D_%D7%90%D7%9C_%D7%A2%D7%95%D7%9E%D7%93%D7%90%D7%9F%2C_%D7%9E%D7%95%D7%93%D7%99%D7%A2%D7%99%D7%9F.jpg"},
   shows:"First Maccabees and Josephus both make Modiʿin the home of Mattathias. The photo shows a Jewish village of that time, found nearby.", claim:"Modiʿin was the village of Mattathias and his sons. A Jewish village of their time, with a public hall taken to be a synagogue, was excavated at Umm el-ʿUmdan; the texts give the name, not the site.",
   quote:"Ἐν ταῖς ἡμέραις ἐκείναις ἀνέστη Ματταθίας Ἰωάννου τοῦ Συμεὼν, ἱερεὺς τῶν υἱῶν Ἰωαρίβ ἀπὸ Ἱερουσαλήμ, καὶ ἐκάθισεν ἐν Μωδεΐν.", rtl:"",
   trans:"In those days Mattathias, son of John, son of Simeon, a priest of the sons of Joarib, arose from Jerusalem and settled in Modein.", transNote:"AI translation (ChatGPT)",
   where:"1 Maccabees 2:1 (Septuagint). Verse 15: the king's officers ‘came to the town of Modein’ to make the people sacrifice. 13:25–30: Simon buries Jonathan ‘in Modein, the town of his ancestors’ and builds the family monument with seven pyramids and carved ships.",
   also:[{checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Antiquities, 28 Dec 2026.", quote:"Κατὰ δὲ τὸν αὐτὸν καιρὸν ἦν τις οἰκῶν ἐν Μωδαῒ κώμῃ τῆς Ἰουδαίας", rtl:"",
     trans:"At this same time there was a man living in the village of Modai in Judaea, named Mattathias", transNote:"R. Marcus, Loeb Josephus VII (1943), p. 137",
     where:"Josephus, Jewish Antiquities 12.265. Josephus calls it a village (κώμη); 1 Maccabees says ‘town’ (πόλις)."}],
   more:["The excavation: S. Weksler-Bdolah, ‘Khirbat Umm el-ʿUmdan’, Hadashot Arkheologiyot 126 (2014): an early hall with benches of the ‘late second century or early first century BCE’, which the excavators interpret as a synagogue, under the larger hall of Herod's time.", "The excavators' case that this is Modiʿin: S. Weksler-Bdolah, A. Onn and Y. Rapuano, Cathedra 109 (2003), pp. 69–86.", "Marcus's note to Josephus (p. 137) places Modiʿin at ‘Ras Medieh or el-Medieh’, that is at al-Midya."],
   alt:"Where ancient Modiʿin stood: at or by al-Midya, which keeps the name (the 19th-century identification, followed by Marcus), or at Umm el-ʿUmdan (its excavators). Neither is proven."},
  {site:"umdan", status:"draft",
   shows:"For Rabbi Akiva, Modiʿim marked how far from Jerusalem counted as a long journey. A coin of the Bar Kokhba revolt was found near the synagogue at Umm el-ʿUmdan.", claim:"Jews lived at Umm el-ʿUmdan until the Bar Kokhba revolt, and the Mishnah (c. 200 CE) uses Modiʿim as a landmark on the road from Jerusalem.",
   quote:"איזו היא דרך רחוקה? מן המודיעים ולחוץ, וכמידתה לכל רוח, דברי רבי עקיבא.", rtl:"he",
   trans:"What constitutes a distant journey? From Modiʿim outward, and the equivalent distance in every direction, according to Rabbi Akiva.", transNote:"AI translation (ChatGPT)",
   where:"Mishnah Pesaḥim 9:2. Other manuscripts read מודיעית or מודעית (Safrai and Safrai, Mishnat Eretz Yisrael, on the passage).",
   also:[{quote:"מטבע משנה שתיים למרד בר כוכבא שנתגלתה סמוך לבית הכנסת", rtl:"he",
     trans:"A coin from the second year of the Bar Kokhba revolt discovered near the synagogue.",
     where:"S. Weksler-Bdolah, A. Onn and Y. Rapuano, Cathedra 109 (2003), p. 80: the excavators on Umm el-ʿUmdan."}],
   more:["A hiding complex of the 2nd century CE opens from a courtyard beside the synagogue (the government heritage programme ‘ציוני דרך’; the excavation report on it is still to find).", "The Mishnah was edited after this period; Rabbi Akiva's saying belongs to it."],
   alt:""},
  {site:"midya", status:"draft",
   shows:"Around 300 the tombs of the Maccabees were being shown in a village near Lydda. Recent excavators could not tell whether the tomb they dug is the real one.", claim:"From about 300 CE a village near Lydda was known as Modiʿin and the tombs of the Maccabees were shown there. The village of al-Midya carries the name.",
   quote:"Μωδεεὶμ … κώμη πλησίον Διοσπόλεως, ὅθεν ἦσαν οἱ Μακκαβαῖοι, ὧν καὶ τὰ μνήματα εἰς ἔτι νῦν δείκνυται.", rtl:"",
   trans:"Village near Diospolis. Home of the Maccabees where their tomb is pointed out even now.", transNote:"C. U. Wolf (1971)",
   where:"Eusebius, Onomasticon, ed. E. Klostermann (1904), p. 132, l. 16.",
   also:[{quote:"the archaeological finds are not sufficient to determine if this is indeed the Hellenistic-period burial place of the Maccabees.", rtl:"",
     where:"A. Reʾem and D. Shachar, ‘Horbat Ha-Gardi’, Hadashot Arkheologiyot 136 (2024): the excavators of the burial structure by Sheikh al-Gharbawi, where they found mosaics of the 6th–7th centuries with a cross, over a burial building that may be older."},
    {quote:"strongest claim to identity with the Modin of Eusebius", rtl:"",
     where:"C. Sandreczki, ‘The Rock Tombs of El Medyeh’, Palestine Exploration Fund Quarterly Statement 1870, p. 246, of el-Medyeh, after his visit of October 1869."}],
   more:["The Madaba mosaic map (6th century) marks the village: ‘Modiʿim is now Modita, from where the Maccabees came’ (as translated by Reʾem and Shachar 2024; the Greek not yet read).", "Ottoman register of 1596: ‘Midya as-Sarqiyya’, 25 Muslim households, in Hütteroth and Abdulfattah (1977), p. 154 (not yet read).", "V. Guérin dug at the tombs in 1870 and took them for the Maccabees' (Samarie II, 1875, pp. 55–64); C. Clermont-Ganneau found the Christian features in 1871 (Archaeological Researches II, 1896, pp. 358–374). Who first made the identification, Forner or Sandreczki, was disputed at the time.", "‘Tombs of the Maccabees’ has been used for more than one place: the structure by Sheikh al-Gharbawi (el-Qalʿa) and the rock tombs of Qubur el-Yahud on another ridge."],
   alt:""},
  {site:"midya", status:"draft",
   shows:"In 1945 al-Midya had 320 people, all of them Arabs.", claim:"Under British rule al-Midya was a small Arab village of the Ramle sub-district, among other villages on the land of today's city.",
   quote:"Midya, El: population 320 (Arabs 320, Jews —); land 7,020 dunams (Arab 7,018, public 2)", rtl:"",
   where:"Government of Palestine, Village Statistics, April 1945, Ramle sub-district, as given in S. Hadawi, Village Statistics 1945 (1970), p. 67 (row given as a line here). These are estimates of 1945, not a census.",
   more:["The other villages in the same table (Hadawi pp. 66–67): Barfîliya 730 people; Beit Shannâ 210; Bîr Ma'în 510; El Burj 480; 'Innâba 1,420; Kharrūba 170; Khirbat el Buweira 190; El Kunaiyisa 40; Beit Nûbâ and 'Ajanjûl together 1,240.", "Map: Survey of Palestine 1:20,000, sheets 15/14 and 14/14 (National Library of Israel, Laor collection)."],
   alt:""},
  {site:"birmain", status:"draft", contested:true,
   shows:"An Israeli brigade reported blowing up houses in two of the villages. A woman of Bir Maʿin says that people left on rumours, before the soldiers came; a man of ʿInnaba says that his village was forced out after a siege.", claim:"In July 1948 the villages on this land were taken by Israeli forces and left empty. Israeli records tell of capture; the villagers whose words are found tell of leaving in fear, or of being forced out.",
   quote:"פלוגה מהגדוד הראשון כבשה את הכפר ביר-מעין", rtl:"he",
   trans:"A company of the First Battalion captured the village of Bir Maʿin.",
   where:"Modiʿin Municipality, ‘חטיבת יפתח במבצע דני’ (The Yiftah Brigade in Operation Dani), night of 15–16 July 1948: a later history, not a document of 1948. Likewise there: ‘הגדוד הראשון כבש את ברפיליה’ and ‘פלוגה מן הגדוד השלישי כבשה את הכפר אל-בורג'’.",
   also:[{quote:"نحن لم ننتظر وصول اليهود إلينا، فقد كثرت الإشاعات في وقتها عن قدوم اليهود", rtl:"ar",
     trans:"We did not wait for the Jews to reach us. At the time, rumours of the Jews' arrival had multiplied.",
     where:"Labiba Khadr of Bir Maʿin, interviewed by al-Ghad (on Palestine Remembered). She tells of people arriving from other villages with what had happened there, and of her family leaving before the soldiers came. She speaks for her own family."},
    {quote:"After blowing up the houses and cleaning up the village-our troops occupied strongpoints overlooking the village.", rtl:"",
     where:"Yiftah Brigade report of July 1948 on Kharruba and al-Kunayyisa, in English as quoted from B. Morris, The Birth of the Palestinian Refugee Problem (1987), p. 185, by PalQuest. The Hebrew is not yet read."},
    {quote:"خرجنا قسراً في آب 1948 بعد حصار القرية دام اكثر من شهرين", rtl:"ar",
     trans:"We were forced to leave in August 1948 after a siege of the village lasting more than two months.",
     where:"Mahmud Mustafa Wahdan, born in ʿInnaba in 1926 (Palestine Remembered). The municipal history has ‘10.7.1948 הגדוד הראשון כבש את הכפר עינבה’ (‘the First Battalion captured the village of ʿInnaba’). The two dates are not reconciled."}],
   more:["Village by village, with what is still missing, on each spot on the map.", "For al-Kunayyisa, PalQuest says nothing is recorded of what happened to the villagers.", "Scholarship: W. Khalidi (ed.), All That Remains (1992), on each village; B. Morris (1987), p. 185.", "Still to find: the Yiftah Brigade's own reports in Hebrew, and villagers' accounts for Barfiliya (interviews exist), al-Burj, Kharruba, al-Kunayyisa, al-Buwayra, Bayt Shanna and ʿAjanjul."],
   alt:"Israeli sources (the municipal history, the brigade's report) speak of villages ‘captured’ and houses blown up, and do not say how the people left. Palestinian accounts found so far: one family left Bir Maʿin in fear before the army came; a man of ʿInnaba says they were forced out. For most of the nine villages no account by a villager has been read yet."},
  {site:"midya", status:"draft",
   shows:"The armistice of 1949 ran the line through this land, and the city's own history places one of its hills in no-man's-land.", claim:"From 1949 to 1967 the armistice lines ran through this land: Israel in the west, Jordan (with al-Midya) in the east, and a no-man's-land between the two lines.",
   quote:"shall follow the truce lines as certified by the United Nations Truce Supervision Organization", rtl:"",
   where:"Israel–Jordan General Armistice Agreement, Rhodes, 3 April 1949 (UN S/1302/Rev.1), Art. V.1(a), with its Map 1.",
   also:[{quote:"ח'רבת אום רוג'מן נשארה בתחום שטח-ההפקר כשהקו הישראלי נושק לגבעה ממערב.", rtl:"he",
     trans:"Khirbat Umm Rujman remained within no-man's-land, with the Israeli line bordering the hill on the west.",
     where:"Modiʿin Municipality, ‘גבעת הברושים’ (the hill's history)."}],
   more:["UN OCHA, The Humanitarian Impact on Palestinians of Israeli Settlements… (2007), appendix: ‘Maccabim built-up (located in No Man’s Land)’.", "The armistice map itself has not yet been traced onto this map."],
   alt:""},
  {site:"birmain", status:"draft",
   shows:"Israel's planning records date the settlement of Maccabim to 1985. The city's own history has building start at Reʿut in 1987.", claim:"After 1967 Israel built on both sides of the old lines: Maccabim (1985) in the former no-man's-land, and Reʿut (from 1987) on the site of Bir Maʿin.",
   quote:"היישוב מכבים הוקם בשנת 1985", rtl:"he",
   trans:"The settlement of Maccabim was established in 1985.",
   where:"Israel Planning Administration, Plan 420-0514364 (Modiʿin MD/2040), planning instructions, Maccabim area.",
   also:[{quote:"1987 - תחילת בניית היישוב רעות.", rtl:"he",
     trans:"1987 — Construction of the settlement of Reʿut begins.",
     where:"Modiʿin Municipality, ‘ציוני דרך בהקמת העיר’ (milestones). Also there: ‘קיץ 1991 - אכלוס רעות א'’ (summer 1991, the first people move into Reʿut A); a joint Maccabim-Reʿut council from April 1990."}],
   more:["1967: no further village inside today's city was found to have been emptied then. The three Latrun villages to the south, ʿImwas, Yalu and Beit Nuba, were emptied and destroyed in June 1967; they are a place of their own, not part of this timeline. The UN envoy N.-G. Gussing reported both sides (A/6797, 2 Oct 1967, paras 59–64): the Israeli Minister of Defence ‘had ordered the destruction of these damaged villages for strategic and security reasons’; villagers said ‘they were ordered under threat to leave in the direction of Ramallah’."],
   alt:""},
  {site:"city", status:"draft",
   shows:"Israel's government decided on the new city in December 1985, by the State Comptroller's account.", claim:"The government decided on a city in the Modiʿin area in December 1985; building began in the 1990s.",
   quote:"בדצמבר 1985 התקבלה החלטת ממשלה מספר 1196 לאשר הקמת ״יישוב עירוני באזור מודיעין״.", rtl:"he",
   trans:"In December 1985, government decision number 1196 was adopted to approve the establishment of “an urban settlement in the Modiʿin area.”",
   where:"Israel State Comptroller, report on local authorities (2005), section on Modiʿin, p. 460, n. 1. The cabinet decision itself (22 Dec 1985) is not yet read.",
   more:["Still to anchor: the cornerstone (December 1993), the first residents (July 1996), city status (November 2001), the 2003 union with Maccabim-Reʿut, and the latest population figure."],
   alt:""}
];

const SITES = [
  {id:"umdan", at:[35.0080, 31.8870], side:"left", phases:[
    {from:-200, to:-63, name:"Umm el-ʿUmdan — Modiʿin? (Hasmonean-period village)", state:"active", see:[{city:"modiin", site:"midya", label:"al-Midya — Modiʿin?"}], seeHead:"Other candidates for Modiʿin", blurb:"A Jewish village with a public hall its excavators take to be a synagogue; one of the candidates for Modiʿin. Position approximate.", basis:"Weksler-Bdolah, Hadashot Arkheologiyot 126 (2014)."},
    {from:-63, to:135, name:"Umm el-ʿUmdan (Jewish village)", state:"active", blurb:"A synagogue of Herod's time, ritual baths, a hiding complex and a coin of the Bar Kokhba revolt.", basis:"Cathedra 109 (2003), p. 80; Hadashot Arkheologiyot 126 (2014)."},
    ...perPeriod(135, 2027, {name:"Umm el-ʿUmdan (ruin)", state:"ruin", blurb:"The ruined village, now an archaeological site in the modern city.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"midya", at:[35.0420, 31.9330], side:"right", phases:[
    ...perPeriod(-200, 135, {name:"al-Midya — Modiʿin?", state:"active", see:[{city:"modiin", site:"umdan", label:"Umm el-ʿUmdan — Modiʿin?"}], seeHead:"Other candidates for Modiʿin", blurb:"The modern village keeps the name; whether ancient Modiʿin stood here is debated. Position approximate.", known:"consensus", basis:"Name survival; Marcus's note to Josephus, Ant. 12.265."}),
    ...perPeriod(135, 1917, {name:"al-Midya (village)", state:"active", blurb:"The village that keeps the name of Modiʿin; Eusebius knows a village Modeeim near Lydda. Position approximate.", basis:"Eusebius, Onomasticon 132.16; Sandreczki (1870)."}),
    {from:1917, to:1948, name:"al-Midya (village)", state:"active", blurb:"An Arab village of 320 people in 1945.", basis:"Village Statistics 1945."},
    ...perPeriod(1948, 2027, {name:"al-Midya (village)", state:"active", blurb:"A Palestinian village: on the Jordanian side of the line in 1949–67, under Israeli rule since 1967.", basis:"General knowledge; to anchor."})
  ]},
  {id:"tombs", at:[35.0280, 31.9360], side:"left", phases:[
    ...perPeriod(1869, 2027, {name:"‘Tombs of the Maccabees’ (Horbat Ha-Gardi)", state:"ruin", blurb:"A burial structure by the tomb of Sheikh al-Gharbawi, called the Maccabees' tomb since 1869–70. Excavations found Christian mosaics of the 6th–7th centuries; whether an older tomb lies under them is open. Position approximate.", basis:"Reʾem and Shachar, Hadashot Arkheologiyot 136 (2024)."})
  ]},
  {id:"barfiliya", at:[34.98833, 31.91083], side:"left", phases:[
    {from:1917, to:1948, name:"Barfīliya برفيلية", state:"active", blurb:"An Arab village of the Ramle sub-district. 730 people in 1945.", basis:"Village Statistics 1945 (as given in S. Hadawi, 1970, pp. 66–67)."},
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"Barfīliya (emptied, July 1948)", state:"active", blurb:"Taken by the First Battalion of the Yiftah Brigade on the night of 15 July 1948 (Operation Dani). Interviews with former villagers are recorded, but their words on leaving are not yet read.", basis:"Modiʿin Municipality, ‘חטיבת יפתח במבצע דני’; Palestine Remembered interviews (to read)."},
    ...perPeriod(1949, 2027, {name:"Barfīliya (emptied village)", state:"ruin", blurb:"Today Givʿat Barfiliya, in the west of the city.", basis:"Modiʿin Municipality's site descriptions; village position from historical gazetteers (approximate)."})
  ]},
  {id:"burj", at:[35.02056, 31.90194], side:"right", phases:[
    {from:1917, to:1948, name:"al-Burj البرج", state:"active", blurb:"An Arab village of the Ramle sub-district. 480 people in 1945.", basis:"Village Statistics 1945 (as given in S. Hadawi, 1970, pp. 66–67)."},
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"al-Burj (emptied, July 1948)", state:"active", blurb:"Taken by a company of the Yiftah Brigade's Third Battalion on the night of 15–16 July 1948; the Arab Legion counter-attacked afterwards. No villager's own account is found yet.", basis:"Modiʿin Municipality, ‘חטיבת יפתח במבצע דני’; PalQuest, ‘al-Burj’."},
    ...perPeriod(1949, 2027, {name:"al-Burj (emptied village)", state:"ruin", blurb:"Today Givʿat ha-Titura (Titura Hill), with its Crusader tower.", basis:"Modiʿin Municipality's site descriptions; village position from historical gazetteers (approximate)."})
  ]},
  {id:"birmain", at:[35.02000, 31.88806], side:"right", phases:[
    {from:1917, to:1948, name:"Bīr Maʿīn بئر ماعين", state:"active", blurb:"An Arab village of the Ramle sub-district. 510 people in 1945.", basis:"Village Statistics 1945 (as given in S. Hadawi, 1970, pp. 66–67)."},
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"Bīr Maʿīn (emptied, July 1948)", state:"active", blurb:"Taken by a company of the Yiftah Brigade's First Battalion on the night of 15–16 July 1948. Labiba Khadr of the village: her family left before the soldiers came, on the rumours and on what people fleeing other villages told them.", basis:"Modiʿin Municipality, ‘חטיבת יפתח במבצע דני’; Labiba Khadr, interview (Palestine Remembered)."},
    {from:1949, to:1987, name:"Bīr Maʿīn (emptied village)", state:"ruin", blurb:"The emptied village; in 1949–67 at the armistice line.", basis:"Modiʿin Municipality."},
    ...perPeriod(1987, 2027, {name:"Reʿut (on the site of Bīr Maʿīn)", state:"active", blurb:"Building of Reʿut begins in 1987; its first people move in in the summer of 1991. Joined with Maccabim in 1990 and with Modiʿin in 2003.", basis:"Modiʿin Municipality, ‘ציוני דרך בהקמת העיר’; Plan MD/2040."})
  ]},
  {id:"kharruba", at:[34.96056, 31.91222], side:"left", phases:[
    {from:1917, to:1948, name:"Kharrūba خروبة", state:"active", blurb:"An Arab village of the Ramle sub-district. 170 people in 1945.", basis:"Village Statistics 1945 (as given in S. Hadawi, 1970, pp. 66–67)."},
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"Kharrūba (emptied, July 1948)", state:"active", blurb:"Taken on 10 July 1948. A Yiftah Brigade report, as quoted by Benny Morris: ‘After blowing up the houses and cleaning up the village-our troops occupied strongpoints overlooking the village.’ No villager's own account is found yet.", basis:"Yiftah Brigade report, via B. Morris (1987), p. 185, as given by PalQuest (Hebrew not yet read)."},
    ...perPeriod(1949, 2027, {name:"Kharrūba (emptied village)", state:"ruin", blurb:"Today Givʿat Haruva, in the west of the city.", basis:"Modiʿin Municipality's site descriptions; village position from historical gazetteers (approximate)."})
  ]},
  {id:"kunayyisa", at:[34.95750, 31.88833], side:"left", phases:[
    {from:1917, to:1948, name:"al-Kunayyisa الكنيسة", state:"active", blurb:"An Arab village of the Ramle sub-district. 40 people in 1945.", basis:"Village Statistics 1945 (as given in S. Hadawi, 1970, pp. 66–67)."},
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"al-Kunayyisa (emptied, July 1948)", state:"active", blurb:"Taken on 10 July 1948, with Kharruba; its houses were blown up (the same Yiftah Brigade report). What happened to its people is not recorded.", basis:"Yiftah Brigade report, via Morris (1987), p. 185; PalQuest, ‘al-Kunayyisa’."},
    ...perPeriod(1949, 2027, {name:"al-Kunayyisa (emptied village)", state:"ruin", blurb:"Today Horbat Nekhes, by the Einav commercial area: ‘שרידי הכפר אל כונייסה’, ‘the remains of the village of al-Kunayyisa’ (Modiʿin Municipality).", basis:"Modiʿin Municipality's site descriptions; village position from historical gazetteers (approximate)."})
  ]},
  {id:"buwayra", at:[35.01444, 31.87417], side:"right", phases:[
    {from:1917, to:1948, name:"Khirbat al-Buwayra خربة البويرة", state:"active", blurb:"An Arab village of the Ramle sub-district. 190 people in 1945.", basis:"Village Statistics 1945 (as given in S. Hadawi, 1970, pp. 66–67)."},
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"Khirbat al-Buwayra (emptied, July 1948)", state:"active", blurb:"‘Probably seized … in mid-July 1948’ (PalQuest). No account from either side is found yet.", basis:"PalQuest, ‘Khirbat al-Buwayra’."},
    ...perPeriod(1949, 2027, {name:"Khirbat al-Buwayra (emptied village)", state:"ruin", blurb:"Today Horbat Be'erit, in the southern hills. Whether the village core lies inside the city limits is likely, not checked.", basis:"Modiʿin Municipality's site descriptions; village position from historical gazetteers (approximate)."})
  ]},
  {id:"shanna", at:[34.98694, 31.87750], side:"left", phases:[
    {from:1917, to:1948, name:"Bayt Shannā بيت شنة", state:"active", blurb:"An Arab village of the Ramle sub-district. 210 people in 1945.", basis:"Village Statistics 1945 (as given in S. Hadawi, 1970, pp. 66–67)."},
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"Bayt Shannā (emptied, July 1948)", state:"active", blurb:"Reported emptied on 15–16 July 1948. No account from either side is found yet.", basis:"Reported date only (to anchor)."},
    ...perPeriod(1949, 2027, {name:"Bayt Shannā (emptied village)", state:"ruin", blurb:"Today Horbat Beit Shanna, south-west of Givʿat Sher. Whether it lies inside the city limits is to check.", basis:"Modiʿin Municipality's site descriptions; village position from historical gazetteers (approximate)."})
  ]},
  {id:"ajanjul", at:[35.02389, 31.87139], side:"right", phases:[
    {from:1917, to:1948, name:"ʿAjanjūl عجنجول", state:"active", blurb:"An Arab village of the Ramle sub-district. In 1945 it is counted together with Beit Nuba (1,240 for both).", basis:"Village Statistics 1945 (as given in S. Hadawi, 1970, pp. 66–67)."},
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"ʿAjanjūl (emptied, July 1948)", state:"active", blurb:"Later Palestinian lists give 12 July 1948 for its emptying; the date, and whether it was a separate lived-in village then, are to check. No account from either side is found yet.", basis:"To anchor."},
    ...perPeriod(1949, 2027, {name:"ʿAjanjūl (ruin)", state:"ruin", blurb:"Ruins and a well in the southern hills, near the Beit Nuba lands. Whether it lies inside the city limits is to check.", basis:"Modiʿin Municipality's site descriptions; village position from historical gazetteers (approximate)."})
  ]},
  {id:"innaba", at:[34.94778, 31.90222], side:"left", phases:[
    {from:1917, to:1948, name:"ʿInnāba عنابة", state:"active", blurb:"An Arab village of the Ramle sub-district. 1,420 people in 1945.", basis:"Village Statistics 1945 (as given in S. Hadawi, 1970, pp. 66–67)."},
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"ʿInnāba (emptied, July 1948)", state:"active", blurb:"The Yiftah Brigade's First Battalion took the village on 10 July 1948 (municipal history). Mahmud Wahdan, born here in 1926: ‘We were forced to leave in August 1948 after a siege of the village lasting more than two months.’ The two dates are both kept.", basis:"Modiʿin Municipality, ‘חטיבת יפתח במבצע דני’; M. Wahdan, Palestine Remembered."},
    ...perPeriod(1949, 2027, {name:"ʿInnāba (emptied village)", state:"ruin", blurb:"At the western edge of the Modiʿin area; whether the village core lies inside the city limits is to check.", basis:"Modiʿin Municipality's site descriptions; village position from historical gazetteers (approximate)."})
  ]},
  {id:"city", at:[35.0100, 31.8990], side:"right", phases:[
    ...perPeriod(1993, 2027, {name:"Modiʿin-Maccabim-Reʿut", state:"active", blurb:"The planned city: cornerstone 1993, first residents 1996.", basis:"Modiʿin Municipality; State Comptroller (2005)."})
  ]}
];

const CITY_NAMES = [
  {from:-200, to:135,  name:"Modiʿin"},
  {from:135,  to:1993, name:"(al-Midya)"},
  {from:1993, to:2027, name:"Modiʿin · al-Midya"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"sprawl", from:1996, to:2027, ring:oval(35.0100, 31.8990, 0.0250, 0.0150)}
];

const NAMES = [
  {form:"Μωδεΐν Modein", lang:"Greek", when:"2nd c. BCE", quote:"καὶ ἐκάθισεν ἐν Μωδεΐν", rtl:"", trans:"and settled in Modein", where:"1 Maccabees 2:1. Josephus, Antiquities 12.265: ‘Μωδαῒ’."},
  {form:"מודיעים Modiʿim", lang:"Hebrew (Mishnah)", when:"Roman", quote:"מן המודיעים ולחוץ", rtl:"he", trans:"from Modiʿim outward", where:"Mishnah Pesaḥim 9:2; other manuscripts read מודיעית."},
  {form:"Μωδεεὶμ Modeeim", lang:"Greek", when:"c. 300 CE", quote:"Μωδεεὶμ … κώμη πλησίον Διοσπόλεως", rtl:"", trans:"Modeeim … a village near Diospolis", where:"Eusebius, Onomasticon, ed. Klostermann, p. 132, l. 16. The Madaba map (6th c.) has ‘Modita’ (Greek not yet read)."},
  {form:"المدية al-Midya", lang:"Arabic", when:"Ottoman to today", anchor:"‘Midya, El’ in Village Statistics 1945; ‘El Medyeh’ in Sandreczki (1870). The 1596 register entry is still to read."},
  {form:"מודיעין Modiʿin", lang:"Hebrew", when:"From 1985", quote:"יישוב עירוני באזור מודיעין", rtl:"he", trans:"an urban settlement in the Modiʿin area", where:"Government decision 1196 of December 1985, as quoted by the State Comptroller (2005), p. 460."}
];
const NAME_MORE = ["The emptied villages keep their names in the city's hills: Givʿat Barfiliya, Givʿat Haruva (Kharruba), Horbat Beit Shanna, Horbat Be'erit (al-Buwayra)."];
const NAME_ALT = "Candidates for ancient Modiʿin: al-Midya and the ruins beside it (the 19th-century identification by name) and Umm el-ʿUmdan (the excavated village). None is proven.";

ATLAS.addCity({
  id: "modiin", name: "Modiʿin", title: "Modiʿin through time",
  tri: [{t:"מודיעין", lang:"he"}, {t:"المدية", lang:"ar"}, {t:"Modiʿin"}],
  center: [35.0200, 31.9120], zoom: 12.6, start: 0.2,
  labelAt: [35.0100, 31.9100], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Modein · Modiʿin · al-Midya · Modiʿin"
});
})();
