// Megiddo: city data for the shared beta atlas map. Started 9 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the town existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" have not been seen in the original edition yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
// Megiddo is a mound (Tel Megiddo, Tell el-Mutesellim) with some twenty-five cities one above the other, abandoned in the 4th century BCE.
// After that the settlement moved south: Kefar Othnai and the Roman legionary camp (Legio), then the Arab town and village of al-Lajjun, depopulated in 1948.
// 17 Dec 2026: megiddo-2 (Grok) applied: c. 732 BCE anchored (RINAP 1 no. 42; 2 Kgs 15:29; SAA 11 2). 1457 BCE: no mass removal (340 prisoners, chiefs reappointed).
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Early Bronze",    from:-3300, to:-2000, ruler:"Canaanite towns", tint:"#e0c9a6", note:"One of the first walled towns of the land, with a series of temples on the mound, among them a great round altar."},
  {name:"Middle Bronze",   from:-2000, to:-1550, ruler:"Canaanite city-states", tint:"#d9b38c", note:"A fortified Canaanite city with a palace and city gate, guarding the pass from the coast into the Jezreel Valley."},
  {name:"Late Bronze",     from:-1550, to:-1150, ruler:"Canaanite city-states under Egypt", tint:"#e2b684", note:"Thutmose III defeats a coalition of Canaanite rulers here and takes the city after a siege; in the Amarna letters its ruler Biridiya writes to Pharaoh."},
  {name:"Iron Age",        from:-1150, to:-732,  ruler:"Kingdom of Israel", tint:"#cba3b3", note:"An Israelite royal city with gates, palaces and large pillared buildings; after 732 BCE the seat of the Assyrian province of Magidu. King Josiah of Judah falls here in 609 BCE."},
  {name:"c. 732 BCE", from:-732, to:-731, ruler:"Assyria", tint:"#d6c2a0", note:"Tiglath-pileser III of Assyria conquers the north of the kingdom of Israel, the Jezreel Valley and Galilee among it, and says he carried off ‘all of its people’ to Assyria. No text names Megiddo among the places deported from; the town is rebuilt on a new plan as Magiddû, seat of an Assyrian province. Whether its own people were taken is not known."},
  {name:"Assyrian–Babylonian", from:-731, to:-586, ruler:"Assyria, then Egypt and Babylon", tint:"#cba3b3", note:"Megiddo is the seat of the Assyrian province of Magiddû, rebuilt with new buildings. In 609 BCE King Josiah of Judah dies at Megiddo facing Pharaoh Necho (2 Kings 23:29)."},
  {name:"Persian–Hellenistic", from:-586, to:-63, ruler:"Babylon, the Persian Empire, then the Hellenistic kingdoms", tint:"#b9c79c", note:"The last small settlement on the mound is given up in the 4th century BCE; the hill has been a ruin since."},
  {name:"Roman",           from:-63,   to:324,   ruler:"Rome", tint:"#d8a898", note:"South of the mound lies the village of Kefar Othnai and, from the early 2nd century CE, the camp of a Roman legion: Legio. A Christian prayer hall of the 3rd century has been found there."},
  {name:"Byzantine",       from:324,   to:637,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"The town by the old camp, called Legio and Maximianoupolis, is a road station and bishopric."},
  {name:"Early Islamic",   from:637,   to:1099,  ruler:"The caliphates", tint:"#a6cdb0", note:"al-Lajjūn (from Legio), a town of the province of al-Urdunn at the edge of Filasṭīn, with running water, and a stage on the road from Tiberias to Ramla."},
  {name:"Crusader",        from:1099,  to:1187,  ruler:"Kingdom of Jerusalem", tint:"#e5c686", note:"A crusader village and estate, Legio, with its own viscount."},
  {name:"Ayyubid–Mamluk",  from:1187,  to:1516,  ruler:"Ayyubids, then the Mamluk Sultanate", tint:"#cdb8a2", note:"al-Lajjūn, a village in the district of Jīnīn, with a shrine of Abraham (Maqām al-Khalīl) and a halt for rulers on the road."},
  {name:"Ottoman",         from:1516,  to:1918,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"al-Lajjūn, for a time the seat of a district (sanjak), then a village. In 1903–1905 the German Schumacher digs into the mound."},
  {name:"British",         from:1918,  to:1948, exactTo:true, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Allenby's cavalry rides through the Musmus pass past al-Lajjūn in September 1918, the battle he later takes as his title. From 1925 to 1939 the University of Chicago excavates the mound."},
  {name:"1948",            from:1948,  to:1949, exact:true, ruler:"War: the end of the Mandate and the 1948 war", tint:"#d6c2a0", note:"Between April and the end of May 1948 al-Lajjūn is attacked and then taken by Israeli forces; its people go mainly to Umm al-Fahm and are not allowed back. How and why they left is told differently."},
  {name:"Israel",          from:1949,  to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"In 1949 the kibbutz later named Megiddo is founded beside the village site. The mound is a national park and, since 2005, a World Heritage site."}
];

// Split one long phase along the period boundaries, so a card never shows a date from another period.
function perPeriod(from, to, f){
  return STOPS.filter(s => s.to > from && s.from < to).map(s => {
    const a = Math.max(from, s.from), b = s.to >= 2026 && to >= 2026 ? 2027 : Math.min(to, s.to);
    const p = Object.assign({}, f, {from:a, to:b});
    if (a === s.from && s.exactFrom) p.exactFrom = true;
    if (b === s.to && s.exactTo) p.exactTo = true;
    if (s.exact) p.exact = true;
    return p;
  });
}

const PERIOD_ANCHORS = [
  {site:"tel", status:"draft",
   photo:{src:FP+"Rounded_altar_in_megiddo_temple.jpg?width=960", find:true, caption:"The great round altar of the Early Bronze Age temple area on Tel Megiddo.", credit:"Avishai Teicher, public domain", href:C+"Rounded_altar_in_megiddo_temple.jpg"},
   shows:"A great stone altar built for a temple on this mound in the Early Bronze Age.", claim:"In the Early Bronze Age Megiddo was already a town on the mound, with a series of temples; the stone round altar of the sacred area still stands.",
   where:"Tel Megiddo, Area J (sacred area), excavated by the University of Chicago (1925–1939; altar 4017) and the Tel Aviv University expedition (I. Finkelstein, D. Ussishkin, B. Halpern; since 1992). The Chicago report: ‘At the highest point of Stratum XVII (see Fig. 416) lie the lowest courses of a rounded structure (4017) which we unhesitatingly term an altar… it continues to occupy this exact site through Stratum XIV’ (G. Loud, Megiddo II, OIP 62, 1948, p. 73).",
   more:["The ‘Great Temple’ of about 3000 BCE (Early Bronze I), excavated by the Tel Aviv expedition in 1996–1997 (Adams, Finkelstein, Ussishkin; to cite with pages)."],
   alt:"The dating has been revised. Loud's Chicago chronology put Strata XVII–XIV at about 2500–1800 BCE (OIP 62, p. 5); the Tel Aviv expedition dates the altar to Early Bronze III (wording to quote)."},
  null,
  {site:"tel", status:"draft",
   photo:{src:FP+"ThutmosesIII-AnnalsOfThutmosesIII-Karnak.png?width=960", find:true, caption:"The Annals of Thutmose III on the walls of the Temple of Amun at Karnak, Egypt.", credit:"Jon Bodsworth, copyrighted free use", href:C+"ThutmosesIII-AnnalsOfThutmosesIII-Karnak.png"},
   shows:"Pharaoh's own record of the siege says that taking Megiddo was like taking a thousand cities. A century later its ruler was writing to Egypt for help against Labʾayu.", claim:"In the Late Bronze Age Megiddo was a Canaanite city under Egyptian rule. In his 23rd year (mid-15th century BCE) Thutmose III defeated a coalition of Canaanite rulers led by the king of Kadesh outside Megiddo and took the city after a siege. About 1350 BCE its ruler Biridiya wrote to Pharaoh that Labʾayu was set on taking Magidda.",
   quote:"Had ye captured [this city] afterward, behold, I would have given —— Re this day; because every chief of every country that has revolted is within it; and because it is the capture of a thousand cities, this capture of Megiddo (My-k-ty).",
   transNote:"English of J. H. Breasted, Ancient Records of Egypt II (1906), §432, p. 185 (‘The Rebuke’). The gap: ‘Three or four words are lacking, probably: “[very many offerings to] Re this day”’ (his note)",
   where:"Annals of Thutmose III, Karnak, Temple of Amun, Hall of Annals. The battle is dated ‘Year 23, first (month) of the third season… twenty-first day’ (§430, p. 184): about 1457 BCE in the usual (low) chronology, about 1482 BCE in the high one. (1479 BCE is his accession in the low chronology, not the battle.) Hieroglyphic text: K. Sethe, Urkunden IV (1907), p. 660.",
   also:[{quote:"u₃ a-nu-um#-ma# / ta!#-ri-iṣ pa-ni-[šu] / a-na la-qi₂-i / iri ma-gi-id-da{ki}",
     trans:"And now his face is set on taking Magidda (Megiddo)", transNote:"literal translation; ‘his’ is Labʾayu's; # marks damage and ! an emendation (CDLI). J. A. Knudtzon (1915, pp. 790–791): ‘[U]nd siehe, [fürwa]hr ist [sein] Antlitz darauf gerichtet, zu nehmen Magidda’",
     where:"Amarna letter EA 244 (Biridiya of Megiddo to Pharaoh), obverse 21 to reverse 3. Transliteration as on CDLI (P270997). Clay tablet, Egyptian Museum, Cairo, CM 04768."}],
   more:["Excavated: the Late Bronze palace near the city gate, with the hoard of carved ivories (Chicago, Stratum VIIA; G. Loud, The Megiddo Ivories, 1939).", "Cuneiform from the mound itself: a fragment of the Gilgamesh epic found at Megiddo in 1955 (to cite)."],
   alt:"The battle is the first in history described in detail. The city was taken by siege, not stormed, after the Egyptian army looted the field (Annals; who reads it how, to cite)."},
  {site:"tel", status:"draft",
   photo:{src:FP+"Shema_Seal_(Replica).jpg?width=960", find:true, caption:"A cast of the seal of ‘Shema, servant of Jeroboam’, found at Megiddo in 1904 (a private cast, not the Israel Museum's). The original jasper seal, 3.7 × 2.7 cm, is lost.", credit:"Fred Cherrygarden, CC BY-SA 4.0", href:C+"Shema_Seal_(Replica).jpg"},
   shows:"A seal found here in 1904 belonged to a servant of a king Jeroboam. The book of Kings has King Josiah killed at Megiddo.", checked:"28 Dec 2026", state:"The Hebrew compared with 2 Kings 23:29 on Sefaria, 28 Dec 2026.", claim:"In the Iron Age Megiddo was a royal city of the kingdom of Israel, with large gates, palaces and pillared buildings. A seal of an official of King Jeroboam was found there. After the Assyrian conquest of 732 BCE it was the seat of the Assyrian province of Magidu; the Bible has King Josiah of Judah killed there in 609 BCE.",
   quote:"וַיֵּלֶךְ הַמֶּלֶךְ יֹאשִׁיָּהוּ לִקְרָאתוֹ וַיְמִיתֵהוּ בִּמְגִדּוֹ כִּרְאֹתוֹ אֹתוֹ", rtl:"he",
   trans:"and king Josiah went against him; and he slew him at Megiddo, when he had seen him", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917",
   where:"2 Kings 23:29 (Pharaoh Necho II, 609 BCE). The Book of Kings was completed in the 6th century BCE.",
   also:[{quote:"Über der Löwenfigur steht in althebräischen Buchstaben die Legende לשמע = lᵉschemaʿ und darunter die weitere עבד ירבעם = ʿebed järobʿām",
     trans:"Above the lion stands in Old Hebrew letters the legend לשמע, ‘(belonging) to Shema’, and below it עבד ירבעם, ‘servant of Jeroboam’", transNote:"translation of the excavator's German",
     where:"G. Schumacher, Tell el-Mutesellim I (1908), p. 100; drawing of the original and a plaster cast, Abb. 147, p. 99. Found in the palace court. He adds that the seal went not to the Imperial Ottoman Museum but to the Sultan's private treasury; it is lost. Usually dated to Jeroboam II (8th century BCE)."}],
   more:["The list of Shoshenq I (biblical Shishak) at Karnak: ‘No. 27, Megiddo (M-k-d-yw, מגדו)’ (Breasted, Ancient Records IV, §§712–713, pp. 350–351). A fragment of a stela of Shoshenq was found on the mound, ‘which must be dated to about 930 B.C.’ (R. S. Lamon and G. M. Shipton, Megiddo I, 1939, p. 61).", "The Assyrian province of Magidu (Megiddo) after 732 BCE: a governor of Magidu is eponym for 679 BCE (text to quote).", "Judges 1:27 lists Megiddo among the Canaanite cities Manasseh did not take; 1 Kings 9:15 has Solomon build ‘Hazor, and Megiddo, and Gezer’ (Sefaria; JPS 1917)."],
   alt:"Who built the great gate and the ‘stables’ is one of the best-known debates in biblical archaeology. The Chicago excavators dated the stables ‘to about the time of Solomon’ (Lamon and Shipton 1939, p. 61). Y. Yadin dated the six-chambered gate to Solomon (10th century BCE); I. Finkelstein's ‘low chronology’ dates these buildings to the Omride kings of Israel (9th century). Whether the pillared buildings were stables or storehouses (J. B. Pritchard) is also debated. These views are still to quote with pages."},
  {site:"tel", status:"draft",
   shows:"Assyria's king claims to have carried off Israel's people, and the Bible lists the northern towns that were taken. Megiddo is on neither list; an Assyrian list has it as the seat of a province.", claim:"Tiglath-pileser III says he brought ‘all of its people’ from the land of Israel to Assyria, and lists 13,520 captives from Galilee towns. No text names Megiddo among them; afterwards Megiddo (Magiddû) appears as the seat of an Assyrian province.",
   quote:"[... am]-ḫur KUR.É-ḫu-um-ri-a [... ti]-il-lut LÚ.[ERIM.ḪI.A-šu ...] ⸢pu⸣-ḫur UN.MEŠ-šu [... a-na] KUR aš-šur ú-ra-a",
   trans:"(As for) the land Bīt-Ḫumria (Israel), I brought [to] Assyria [..., its ‘au]xiliary [army’ ...] (and) all of its people", transNote:"Akkadian and English of H. Tadmor and S. Yamada, RINAP 1 (2011), via ORACC (CC BY-SA 3.0)",
   where:"Tiglath-pileser III, summary inscription from Calah: RINAP 1, no. 42, ll. 15′–17′, p. 106 (ORACC Q003455). The annals (nos. 21–22, pp. 60–63) list captives from Galilee towns, 13,520 in all, from ‘sixteen districts’ of a land whose name is restored as Israel.",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with 2 Kings 15:29 on Sefaria, 28 Dec 2026.", quote:"וַיִּקַּח אֶת עִיּוֹן וְאֶת אָבֵל בֵּית מַעֲכָה וְאֶת יָנוֹחַ וְאֶת קֶדֶשׁ וְאֶת חָצוֹר וְאֶת הַגִּלְעָד וְאֶת הַגָּלִילָה כֹּל אֶרֶץ נַפְתָּלִי וַיַּגְלֵם אַשּׁוּרָה", rtl:"he",
     trans:"and took Ijon, and Abel-beth-maacah, and Janoah, and Kedesh, and Hazor, and Gilead, and Galilee, all the land of Naphtali; and he carried them captive to Assyria", transNote:"JPS 1917, via Sefaria",
     role:"later", where:"2 Kings 15:29 (finished after 560 BCE). Megiddo is not named."},
     {quote:"URU.sa-me-ri-na / URU.di-maš-qa / URU.du-uʾ-ri* / URU.ma-gi-du-ú",
     trans:"Samaria / Damascus / Dor / Megiddo", transNote:"ORACC (CC BY-SA 3.0)",
     where:"Assyrian list of provinces, SAA 11 2, obv. ii 1–4 (undated). The eponym list for 679 BCE names a governor of Megiddo (KAV 20, title partly restored)."}],
   more:["I. Finkelstein, The Forgotten Kingdom (2013), p. 153: after 732 ‘groups of its elite population were deported to Mesopotamia, and foreign groups were settled’ (for the kingdom as a whole). Most scholars tie the end of Stratum IVA to this conquest; the planned Stratum III is the Assyrian town.", "The 1939 excavators (Lamon and Shipton, Megiddo I, pp. 61–62, 74) put a gap of ‘two or three decades’ before c. 780 BCE, a dating no longer used. Who lived in Assyrian Megiddo is still debated (Kleiman et al., Ägypten und Levante 34, 2024)."],
   alt:"The deportation is stated for Israel and Galilee as a whole; for Megiddo itself there is only the change from an Israelite town to an Assyrian provincial seat."},
  null,
  {site:"tel", status:"draft",
   shows:"The excavators of the 1930s concluded that the town on the mound came to its end in this period.", claim:"After the Assyrians a small settlement remained on the mound under Babylon and Persia. It was given up in the 4th century BCE, and Megiddo has been a ruin since. No text of these periods names it.",
   quote:"The presence of MI forms in Stratum I inevitably places its beginning close to 600 B.C. … with no true Hellenistic culture, we are forced to the conclusion that Megiddo ceased to be occupied as a town site shortly after the middle of the 4th century B.C.",
   transNote:"original English (from the OCR text of the report; page image to check)",
   where:"R. S. Lamon and G. M. Shipton, Megiddo I (Oriental Institute Publications 42, 1939), p. 91: Stratum I, about 600–350 BCE. The latest datable finds are Greek lamps of pre-Hellenistic types.",
   alt:"This is the excavators' dating from pottery; it anchors the end of the town, not a text."},
  {site:"church", status:"draft",
   photo:{src:FP+"Legion_VI_Megiddo_070715_03.jpg?width=960", find:true, caption:"Excavation of the camp of the Sixth Legion (Legio), south of Tel Megiddo, 2015.", credit:"Oren Rozen, CC BY-SA 3.0", href:C+"Legion_VI_Megiddo_070715_03.jpg"},
   shows:"The rabbis told a story of Rabban Gamaliel set at Kefar Othnai, the village beside the mound, with Samaritans as witnesses. The photo shows the Roman legion's camp being dug.", checked:"28 Dec 2026", state:"The Hebrew compared with Mishnah Gittin 1:5 on Sefaria, 28 Dec 2026.", claim:"Under Rome the settlement moved south of the old mound: the village of Kefar Othnai and, from the early 2nd century CE, the camp of the Roman legion that gave the place its later name, Legio. In the village a Christian prayer hall of the 3rd century was found in 2005, with a mosaic naming ‘God Jesus Christ’.",
   quote:"מַעֲשֶׂה, שֶׁהֵבִיאוּ לִפְנֵי רַבָּן גַּמְלִיאֵל לִכְפַר עוֹתְנַאי גֵּט אִשָּׁה וְהָיוּ עֵדָיו עֵדֵי כוּתִים, וְהִכְשִׁיר", rtl:"he",
   trans:"It once happened that they brought before Rabban Gamaliel at Kefar ʿOtnai a woman's bill of divorce whose witnesses were Samaritan witnesses, and he declared it valid", transNote:"literal translation; Hebrew: Torat Emet (via Sefaria)",
   where:"Mishnah Gittin 1:5 (redacted c. 200 CE). In Gittin 7:7 a man ‘going from Galilee to Judea’ who ‘reached Kefar ʿOtnai and turned back’ (‘וְהִגִּיעַ לִכְפַר עוֹתְנַאי וְחָזַר’): the village marked the boundary between Galilee and the south.",
   more:["The prayer hall in the village, found in 2005 in the Megiddo prison compound (Y. Tepper and L. Di Segni, IAA, 2006). Its mosaic of Akeptous reads, in a common English rendering, ‘The God loving Aketous has offered this altar to the God Jesus Christ as a memorial’ (Greek to quote from Di Segni; the hall is commonly dated c. 230 CE). The photo on Commons is probably an Israel Antiquities Authority photo, so it is not shown until its licence is checked.", "The legionary camp: Legio II Traiana and then Legio VI Ferrata were based here (Y. Tepper and M. J. Adams, excavations from 2013; to cite with pages)."],
   alt:"Whether the hall is the earliest Christian prayer hall yet found, and its exact date, are debated (who says what, to cite)."},
  {site:"lajjun", status:"draft",
   shows:"In the early 4th century Eusebius measured the road to a village from Legio, so the name of the old legion camp was a known point on the map.", claim:"In the Byzantine period the town by the old camp, Legio, was a landmark from which Eusebius measured the distances to the villages of the Great Plain (the Jezreel Valley).",
   quote:"καὶ ἔστι νῦν Καμμωνὰ κώμη ἐν τῷ μεγάλῳ πεδίῳ, ἀπέχουσα Λεγεῶνος σημείοις ϛ ἐν βορείοις ἀπιόντων εἰς Πτολεμαΐδα",
   trans:"and there is now Kammona, a village in the Great Plain, six milestones from Legio to the north as one goes to Ptolemais (Akko)", transNote:"literal translation",
   where:"Eusebius, Onomasticon (early 4th century), on Kamōn; ed. P. de Lagarde, Onomastica sacra (2nd ed., 1887), p. 272. On Taanach (p. 261) Eusebius gives 4 miles from Legio, Jerome's Latin ‘milibus tribus’, three.",
   more:["Maximianoupolis. The Bordeaux Pilgrim (333) has a ‘Ciuitas Maximianopoli’ on his road (Geyer, CSEL 39, p. 19). Jerome (on Zechariah 12:11) says Hadadrimmon ‘et hodie vocatur Maximianopolis in campo Mageddon’; he and the Catholic Encyclopedia (1911) place it at Rummāna, south of al-Lajjūn, while most modern scholars equate it with Legio. Bishops of Maximianoupolis: Paul (325), Megas (518), Domnus (536)."],
   alt:"Whether Legio and Maximianoupolis are one place is disputed (see above)."},
  {site:"lajjun", status:"draft",
   shows:"In 985 al-Lajjūn was a pleasant hill town with running water, on the border between two provinces.", claim:"Under the caliphs the town by the old Roman camp was al-Lajjūn, from Latin Legio. In 985 the geographer al-Muqaddasī, describing the province of al-Urdunn, calls it a town at the edge of the border of Filasṭīn, in the hills, with running water.",
   quote:"واللّجّون مدينة على راس حدّ فلسطين فى الجبال بها ماءٌ جارٍ رحبة نزيهة", rtl:"ar",
   trans:"al-Lajjūn is a town at the edge of the border of Filasṭīn, in the hills; it has running water, and it is spacious and pleasant", transNote:"literal translation",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE), ed. M. J. de Goeje, BGA III (1877), p. 162 ll. 8–9, under al-Urdunn. On p. 190: ‘وتأخذ من اللجون الى قلنسوة مرحلة’, ‘from al-Lajjūn to Qalansuwa is one stage’.",
   more:["Ibn Khurradādhbih (9th century) has al-Lajjūn only as a stage on the road: ‘من طبرية الى اللجون عشرون ميلا، ثم الى قلنسوة عشرون ميلا’, ‘from Tiberias to al-Lajjūn twenty miles, then to Qalansuwa twenty miles’ (BGA VI, p. 78). Neither he nor al-Yaʿqūbī lists a district (kūra) of al-Lajjūn."],
   alt:""},
  {site:"lajjun", status:"draft",
   shows:"A man called Hubert of Legio witnessed a royal charter in Nablus in 1147.", claim:"The crusaders held Legio from about 1099 to 1187, a village and estate with its own lord and viscount, whose tithes were disputed with the neighbouring Taanach.",
   quote:"Hubertus de Legione",
   trans:"Hubert of Legio", transNote:"name as given in Röhricht's Latin summary",
   where:"Charter of King Baldwin III, Nablus, 4 July 1147 (witness list), summarized in R. Röhricht, Regesta Regni Hierosolymitani (1893), no. 245, p. 62. Röhricht's summaries are not the charters' own wording.",
   more:["Later charters: ‘Legione et pertinentiis’ (1168, no. 447); ‘Eustachius, vicecomes Legionis’ (Tyre, October 1187, no. 665); a dispute ‘de decimis casalium Legionis et Thannoc’, over the tithes of the villages of Legio and Taanach (1263, no. 1323, p. 346)."],
   alt:"The name ‘Lyon’ in the index of Röhricht belongs to a Templar officer's surname, not to this place."},
  {site:"lajjun", status:"draft",
   shows:"Around 1412 al-Lajjūn was an old village with a shrine of Abraham and a stopping place for rulers on the road.", claim:"From 1187 Muslim rule returned. Under the Mamluks al-Lajjūn was a village in the district of Jīnīn, with a shrine of Abraham (Maqām al-Khalīl) and a bench where rulers halted on the road.",
   quote:"ومن أعمالها (اللجون) … وهي قرية قديمة في جهة الغرب عن بيسان، على نصف مرحلة منها … وباللجون مقام الخليل عليه السلام، وبها ينزل الملوك على مصطبة هناك معدة لذلك", rtl:"ar",
   trans:"Among its (Jīnīn's) districts is al-Lajjūn … an ancient village west of Baysān, half a stage from it … At al-Lajjūn is the shrine of al-Khalīl (Abraham), peace be upon him, and kings halt there on a bench prepared for that", transNote:"literal translation",
   where:"al-Qalqashandī, Ṣubḥ al-aʿshā (c. 1412), vol. IV, about p. 160 (digital edition; printed page to check).",
   more:["The Mamluk post road (barīd) from Gaza to Damascus ran Qāqūn, Faḥma, Jīnīn, not through al-Lajjūn (al-ʿUmarī, al-Taʿrīf, 14th century).", "Treaties: ‘وقلعة الطور واللجون’ (1229) and ‘واللجون وأعماله’ (Qalāwūn's truce) (al-Qalqashandī, vols. III and XIV)."],
   alt:""},
  {site:"lajjun", status:"draft",
   photo:{src:FP+"Khan_al-Lajjun.jpg?width=960", find:true, caption:"The khan of al-Lajjūn, photographed by C. W. Wilson, c. 1870.", credit:"C. W. Wilson, public domain", href:C+"Khan_al-Lajjun.jpg"},
   shows:"The khan of al-Lajjūn about 1870, and the ancient mound as British surveyors measured it a decade or so later.", claim:"Under Ottoman rule, from 1516, al-Lajjūn gave its name to a district (liwāʾ); by the 19th century it was a small village by the khan and the ruined mound, which the Survey of Western Palestine called Tell el Mutasellim. G. Schumacher dug into the mound in 1903–1905.",
   quote:"Tell el Mutasellim (L j).—A long, flat-topped mound about 200 yards by 100 (or four acres).",
   transNote:"original English",
   where:"C. R. Conder and H. H. Kitchener, Survey of Western Palestine, Memoirs II (1882), p. 70: the earliest use of the mound's Arabic name found so far. The same volume reports that ‘Dr. Robinson identified Megiddo with Lejjun, the ancient Legio’ (about pp. 96–97).",
   more:["In 1596 al-Lajjūn was a village in the nahiya of Shaʿra, ‘liwa' of Lajjun’, with 226 people (W. Khalidi, All That Remains, 1992, as reproduced by PalQuest; the register itself, Hütteroth and Abdulfattah 1977, to see).", "Schumacher's trench through the mound: Tell el-Mutesellim I (1908), Abb. 195, p. 132."],
   alt:""},
  {site:"lajjun", status:"draft",
   shows:"Allenby's cavalry fought its way past al-Lajjūn in September 1918, and he took Megiddo into his title. The village had 417 people in 1922.", claim:"British, Australian and Indian cavalry rode through the Musmus pass and past al-Lajjūn into the Jezreel Valley in September 1918, in the battle that ended Ottoman rule in Palestine; Allenby later took the title Viscount Allenby of Megiddo. Britain then ruled the area, under the Mandate from the 1920s.",
   quote:"The valley gradually narrows as the pass at Musmus is reached. … Overcoming its resistance, the cavalry encountered the remainder of the battalion at El Lejjun. The 2nd Lancers charged, killed forty-six with the lance, and captured the remainder, some 470 in number.",
   transNote:"original English (checked against the Gazette)",
   where:"General Allenby's despatch, Supplement to the London Gazette, 30 December 1918 (issue 31087), p. 15187, para. 17. The paragraph's only date is 19 September; the fight at El Lejjun was the night after, and ‘September 20th’ first appears in para. 18.",
   also:[{quote:"Viscount Allenby of Megiddo and of Felixstowe in the County of Suffolk",
     transNote:"original English",
     where:"London Gazette no. 31610, 21 October 1919, p. 12890 (Whitehall, 18 October 1919): Allenby's peerage."},
    {quote:"Lajjun: Mohammedans 407; Christians 10; total 417",
     transNote:"figures from the table",
     where:"Census of Palestine 1922, ed. J. B. Barron, Table IX, Jenin sub-district, p. 30. In 1931 ‘Lajjun, El’ had 857 persons in 162 houses: 829 Moslems, 26 Christians, 2 Jews (E. Mills, Census of Palestine 1931, p. 69)."}],
   more:["The University of Chicago's Oriental Institute excavated the mound from 1925 to 1939 (P. L. O. Guy; G. Loud)."],
   alt:""},
  {site:"lajjun", status:"draft", contested:true,
   shows:"An Arab paper of April 1948 reports an attack on al-Lajjūn that ended when Arab reinforcements came. The Israeli and Arab army accounts of its fall are quoted here through Walid Khalidi's book. No villager's own account is here yet.", claim:"In the 1948 war al-Lajjūn, on the road from the coast to Jenin, was attacked in April and taken by Israeli forces (the Golani brigade) at the end of May 1948. Its people went mainly to Umm al-Fahm, a few kilometres away, and were not allowed to return. The accounts differ on how they left.",
   quote:"The official Israeli account states that al-Lajjun was occupied shortly before 1 June 1948, following the 'clearing' of the Baysan Valley and prior to the (unsuccessful) Israeli attack on Jenin.",
   transNote:"original English; Khalidi's summary of the Israeli official history",
   where:"W. Khalidi (ed.), All That Remains (Institute for Palestine Studies, 1992), entry al-Lajjūn, as reproduced by the publisher on PalQuest (print page to check). The Israeli source he summarizes is the IDF's History of the War of Independence, which has the village holding out until late May (Hebrew to quote).",
   also:[{quote:"ALA commander Fawzi al-Qawuqji states that attacks resumed the following month, on 6 May, when ALA positions in the area of al-Lajjun were attacked by Haganah forces.",
     transNote:"original English; Khalidi's summary of the Arab Liberation Army commander's account",
     where:"Same entry. Khalidi also cites New York Times reports of an April attack in which ‘27 buildings were blown up by the Haganah in al-Lajjun and other villages nearby’."},
    {quote:"وشرع اليهود صباح امس بهجوم على قرية اللجون (جنين) ثم انسحبوا عندما تلقى العرب نجدة ولم ترد تفاصيل اخرى والحالة الآن هادئة في المنطقة", rtl:"ar",
     trans:"Yesterday morning the Jews began an attack on the village of al-Lajjūn (Jenin), then withdrew when the Arabs received reinforcements. No further details have come in, and the area is now quiet", transNote:"Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.",
     where:"Filasṭīn (Arabic daily, Jaffa), 14 April 1948, giving the official communiqué (National Library of Israel newspaper archive)."}],
   more:["On how the people left, Khalidi writes only: ‘It is possible that the Golani's Fourth Battalion expelled the villagers directly’ (same entry); he does not say it is proven. A Palestinian website (pal48.ps) speaks of a massacre of 13 people on 13 April 1948; its primary basis is not yet checked.", "Still to quote: the Israeli primary report, the Golani brigade's history, B. Morris (The Birth of the Palestinian Refugee Problem Revisited, 2004), and refugees' testimony (Palestine Remembered oral histories)."],
   alt:"Who says what. The Israeli official history tells the capture as part of the fighting on the Jenin front; Arab accounts (al-Qawuqji) tell of Haganah attacks on the Arab Liberation Army's positions; the expulsion of the villagers is described as possible, not proven, by Khalidi. Palestinians remember al-Lajjūn among the villages of the Nakba (the catastrophe), whose people were not allowed to return; Israelis remember 1948 as the War of Independence."},
  {site:"lajjun", status:"draft",
   shows:"UNESCO listed Megiddo with Hazor and Beersheba in 2005 as one World Heritage site.", claim:"Since 1949 the village site has been empty but for a few buildings; the kibbutz later named Megiddo was founded beside it in 1949. The mound is a national park, and in 2005 UNESCO inscribed it, with Hazor and Beersheba, as a World Heritage site.",
   quote:"Inscribes The Biblical Tels and Ancient Water Systems - Megiddo, Hazor and Beer Sheba (Israel) on the World Heritage List on the basis of cultural criteria (ii), (iii), (iv) and (vi)",
   transNote:"original English",
   where:"UNESCO World Heritage Committee, decision 29 COM 8B.40 (2005), para. 2; para. 3 renames it ‘The Biblical Tels - Megiddo, Hazor, Beer Sheba’. The decision concerns the ancient tels only; it says nothing about al-Lajjūn or 1948.",
   more:["Khalidi (1992, via PalQuest): ‘In 1949 Israel established the settlement of Yosef Kaplan, which was later renamed Kibbutz Megiddo, about 0.5 km to the northeast of the village site’; he adds that the land ‘may have belonged to a neighboring village in earlier times’. The kibbutz's own founding account is still to quote."],
   alt:""}
];

const TEL = [35.18444, 32.58528];     // Tel Megiddo (Tell el-Mutesellim)
const SITES = [
  {id:"tel", at:TEL, side:"right", phases:[
    {from:-3300, to:-2000, name:"Megiddo (Early Bronze town)", state:"active", blurb:"A walled town with temples on the mound."},
    {from:-2000, to:-1550, name:"Megiddo", state:"active", blurb:"A fortified Canaanite city with a palace and city gate.", basis:"Excavations (Chicago Strata XIII–X; Tel Aviv expedition), to cite with pages."},
    {from:-1550, to:-1150, name:"Megiddo (Magidda)", state:"active", blurb:"A Canaanite city under Egypt, with a palace and ivories."},
    {from:-1150, to:-586,  name:"Megiddo", state:"active", blurb:"A royal city of Israel, then an Assyrian provincial seat."},
    {from:-586,  to:-350,  name:"Megiddo (last settlement)", state:"active", blurb:"A small settlement on the mound (Chicago Stratum I).", basis:"Excavations: Stratum I, Babylonian–Persian (to cite with pages)."},
    {from:-350,  to:-63,   name:"Tel Megiddo (ruin)", state:"ruin", blurb:"The mound is given up.", basis:"Excavations: no settlement after the 4th century BCE (to cite)."},
    ...perPeriod(-63, 1918, {name:"Tell el-Mutesellim (ruin of Megiddo)", state:"ruin", blurb:"The abandoned mound above the road through the Musmus (ʿIron) pass.", basis:"The mound itself; identified with Megiddo by E. Robinson (1838), after Eusebius placed it near Legio (to cite)."}),
    ...perPeriod(1918, 2027, {name:"Tel Megiddo", state:"ruin", blurb:"Excavated by Chicago (1925–1939), Yadin (1960s) and Tel Aviv University (since 1992); a national park and World Heritage site.", basis:"General knowledge; UNESCO 2005 (see the Israel card)."})
  ]},
  {id:"church", at:[35.19131, 32.57117], side:"right", phases:[
    {from:100, to:324, name:"Kefar Othnai: Christian prayer hall", state:"active", blurb:"A village beside the legionary camp, with a Christian prayer hall."},
    ...perPeriod(324, 2027, {name:"Kefar Othnai (site)", state:"ruin", blurb:"The site of the village and its prayer hall, found in 2005 inside the Megiddo prison compound.", basis:"The excavation (Tepper, 2005)."})
  ]},
  {id:"legio", at:[35.17028, 32.57222], side:"left", phases:[
    {from:120, to:324, name:"Legio: Roman legionary camp", state:"active", blurb:"The camp of the Second Trajanic and then the Sixth Ironclad Legion.", basis:"Excavations of Y. Tepper and M. J. Adams (from 2013; to cite)."},
    ...perPeriod(324, 2027, {name:"Legio camp (ruin)", state:"ruin", blurb:"The remains of the camp, which gave the place its later name.", basis:"The excavations (to cite)."})
  ]},
  {id:"lajjun", at:[35.17778, 32.57472], side:"left", phases:[
    {from:324, to:637, name:"Legio", state:"active", blurb:"A town by the old camp; perhaps the bishopric of Maximianoupolis (disputed).", basis:"Eusebius' Onomasticon (see the Byzantine card)."},
    {from:637, to:1099, name:"al-Lajjūn", state:"active", blurb:"A town at the edge of Filasṭīn, with running water."},
    {from:1099, to:1187, name:"Legio (al-Lajjūn)", state:"active", blurb:"A crusader village and estate.", basis:"Röhricht, Regesta (see the Crusader card)."},
    {from:1187, to:1516, name:"al-Lajjūn", state:"active", blurb:"A village of the district of Jīnīn, with the Maqām al-Khalīl.", basis:"al-Qalqashandī (see the Ayyubid–Mamluk card)."},
    {from:1516, to:1918, name:"al-Lajjūn", state:"active", blurb:"A village by the khan, for a time giving its name to an Ottoman district.", basis:"See the Ottoman card."},
    {from:1918, to:1948, exactTo:true, name:"al-Lajjūn", state:"active", blurb:"An Arab village of some 400–850 people under the Mandate.", basis:"Censuses of 1922 and 1931 (see the British card)."},
    {from:1948, to:1949, exact:true, name:"al-Lajjūn (depopulated)", state:"ruin", blurb:"Taken by Israeli forces in May 1948; its people went to Umm al-Fahm and were not allowed back.", basis:"See the 1948 card."},
    {from:1949, to:2027, exactFrom:true, name:"al-Lajjūn (site) / kibbutz Megiddo nearby", state:"ruin", blurb:"A few buildings of the village remain; kibbutz Megiddo was founded nearby in 1949.", basis:"Khalidi (1992); see the Israel card."}
  ]}
];

const CITY_NAMES = [
  {from:-3300, to:-1550, name:"Megiddo"},
  {from:-1550, to:-1150, name:"Magidda · Megiddo"},
  {from:-1150, to:-350,  name:"Megiddo · Magidu"},
  {from:-350,  to:120,   name:"(Megiddo in ruins)"},
  {from:120,   to:637,   name:"Legio · Kefar Othnai"},
  {from:637,   to:1948,  name:"al-Lajjūn"},
  {from:1948,  to:2027,  name:"Tel Megiddo · Megiddo"}
];

// All outlines are rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:-3300, to:-350, ring:oval(35.1844, 32.5853, 0.0022, 0.0018)},
  {cls:"town",   from:120,   to:637,  ring:oval(35.1740, 32.5730, 0.0035, 0.0025)},
  {cls:"town",   from:637,   to:1948, ring:oval(35.1778, 32.5747, 0.0025, 0.0018)}
];

const NAMES = [
  {form:"Magidda", lang:"Akkadian", when:"14th c. BCE",
   quote:"iri ma-gi-id-da{ki}", trans:"the town of Magidda", where:"Amarna letter EA 244 (CDLI P270997)"},
  {form:"Megiddo", lang:"Egyptian (in Breasted's English)", when:"15th c. BCE",
   quote:"this capture of Megiddo (My-k-ty)", trans:"", where:"Breasted, Ancient Records II, §432 (the Annals of Thutmose III)",
   note:"Egyptian Mkty; the hieroglyphs (Urkunden IV, p. 660) are still to transcribe."},
  {form:"מְגִדּוֹ Megiddo", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he",
   quote:"וַיְמִיתֵהוּ בִּמְגִדּוֹ", trans:"and he slew him at Megiddo", where:"2 Kings 23:29",
   note:"Also ‘בְּבִקְעַת מְגִדּוֹן’, ‘in the valley of Megiddon’ (Zechariah 12:11). Revelation 16:16: ‘εἰς τὸν τόπον τὸν καλούμενον Ἑβραϊστὶ Ἁρμαγεδών’, ‘to the place called in Hebrew Armageddon’, usually read as Har Megiddo, ‘mountain of Megiddo’."},
  {form:"Legio", lang:"Latin and Greek", when:"From the 2nd c. CE",
   quote:"ἀπέχουσα Λεγεῶνος σημείοις ϛ", trans:"six milestones from Legio", where:"Eusebius, Onomasticon (Lagarde p. 272)",
   note:"After the Roman legion camped here."},
  {form:"اللجون al-Lajjūn", lang:"Arabic", when:"From the 7th c. to 1948", rtl:"ar",
   quote:"واللّجّون مدينة على راس حدّ فلسطين", trans:"al-Lajjūn is a town at the edge of the border of Filasṭīn", where:"al-Muqaddasī (985), BGA III p. 162",
   note:"From Latin Legio."},
  {form:"تل المتسلم Tell el-Mutesellim", lang:"Arabic", when:"Ottoman to 20th c.", rtl:"ar",
   quote:"Tell el Mutasellim", trans:"", where:"Survey of Western Palestine, Memoirs II (1882), p. 70 (earliest found)",
   note:"‘Mound of the governor’: the Arabic name of the mound."}
];
const NAME_MORE = [
  "The settlement moved: the mound of Megiddo was given up in the 4th century BCE, and later towns grew 1–2 km to the south (Kefar Othnai, Legio, al-Lajjūn).",
  "Allenby took the title ‘Viscount Allenby of Megiddo and of Felixstowe’ in 1919 (London Gazette 31610)."
];
const NAME_ALT = "";

ATLAS.addCity({
  id: "megiddo", name: "Megiddo", title: "Megiddo through time",
  tri: [{t:"מגידו", lang:"he"}, {t:"مجدو · اللجون", lang:"ar"}, {t:"Megiddo · al-Lajjūn"}],
  center: [35.1800, 32.5765], zoom: 14.0, start: 0.2,
  labelAt: [35.1600, 32.5800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Megiddo · Magidda · Magidu · Legio · al-Lajjūn"
});
})();
