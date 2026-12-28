// Beth-Shean / Scythopolis / Baysān: city data for the shared beta atlas map. Started 10 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the town existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" have not been seen in the original edition yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
// The place moved, like Megiddo and Beersheba: the Bronze and Iron Age town is the mound (Tel Beth-Shean, Tell el-Husn);
// from Roman times the city of Scythopolis spread over the valley below it; after the earthquake of 749 the town
// shrank to the south, where the Crusader fort, the Ottoman saraya and the town of Baysān stood.
// 1948 has its own contested stop, as for every community displaced in 1948 (Zev, 10 Dec).
// 16 Dec removal audit: new stops c. 732 BCE (Assyrian conquest and deportations), c. 107 BCE (Hasmonean capture), 66 CE (Jews of Scythopolis killed). Brief beth-shean-3, applied 17 Dec 2026.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Early towns",   from:-4500, to:-1450, ruler:"Villages and Canaanite towns, before Egypt", tint:"#e6d3b0", note:"People live on the mound from the Chalcolithic period on, with long gaps. In the Middle Bronze Age a Canaanite town stands on it, at the meeting of the Jezreel and Jordan valleys."},
  {name:"Egyptian rule", from:-1450, to:-1130, ruler:"New Kingdom Egypt", tint:"#d9c38f", note:"After Thutmose III's campaigns Beth-shean becomes a base of Egyptian rule in Canaan: a garrison, a governor's house, temples, and stelae of the pharaohs Seti I and Ramesses II."},
  {name:"Iron Age",      from:-1130, to:-732,  ruler:"Canaanite town, then the Kingdom of Israel", tint:"#cba3b3", note:"After the Egyptians leave, a Canaanite town, then a town of the northern Kingdom of Israel. The Bible tells that the Philistines hung Saul's body on its wall. The Assyrians burn it in 732 BCE."},
  {name:"c. 732 BCE", from:-732, to:-731, ruler:"Assyria", tint:"#d6c2a0", note:"Tiglath-pileser III of Assyria conquers the north of the kingdom of Israel, the Jezreel Valley and Galilee among it, and says he brought ‘all of its people’ to Assyria. No Assyrian text names Beth-shean, but its excavator dates the burning of the last Iron Age town to this conquest; only squatters followed."},
  {name:"Assyrian–Persian", from:-731, to:-330, ruler:"Assyria, Babylon, then the Persian Empire", tint:"#c9c7a8", note:"After the Assyrian destruction the mound is almost empty for some four hundred years."},
  {name:"Hellenistic",   from:-330,  to:-107,  ruler:"The Ptolemies, then the Seleucids", tint:"#b9c79c", note:"A Greek city is founded here with a new name, Scythopolis (also called Nysa), fought over by the Ptolemaic and Seleucid kings."},
  {name:"c. 107 BCE", from:-107, to:-106, ruler:"The Hasmoneans", tint:"#d6c2a0", note:"The Hasmonean princes take Scythopolis. The Greek city on Tel Iztabba is abandoned. Josephus says the city was betrayed to them, but not what became of its people. A list of Jewish feast days of the 1st century CE (Megillat Taanit) marks 15–16 Sivan as the day ‘the people of Beth-shean and the people of the Valley were exiled’. The Greek town on Tel Iztabba was burned and never rebuilt."},
  {name:"Hasmonean",     from:-106,  to:-63,   ruler:"The Hasmonean kingdom", tint:"#b9c79c", note:"Scythopolis is a town of the Hasmonean kingdom until Pompey takes the region from the Hasmoneans in 63 BCE."},
  {name:"Roman",         from:-63,   to:66,    ruler:"Rome", tint:"#d8a898", note:"Rome rebuilds Scythopolis as the leading city of the Decapolis, the only one west of the Jordan. The city moves down from the mound into the valley: theatre, baths, colonnaded streets."},
  {name:"66 CE", from:66, to:67, exact:true, ruler:"Rome", tint:"#d6c2a0", note:"When the Jewish revolt breaks out, the Jews of Scythopolis are killed by their Gentile neighbours, as Josephus tells. Josephus gives ‘over 13,000’ dead in one book and ‘many tens of thousands’ in another. The Jewish community of the city ends for a time."},
  {name:"Roman (after 66)", from:67, to:324, ruler:"Rome", tint:"#d8a898", note:"Scythopolis goes on as a Roman city of the Decapolis: theatre, baths, colonnaded streets."},
  {name:"Byzantine",     from:324,   to:635,   ruler:"Eastern Roman Empire (capital of Palaestina Secunda)", tint:"#c5b1d8", note:"Scythopolis is the capital of a province and one of the largest cities in the land: Christian, with Jewish and Samaritan communities and many churches."},
  {name:"Early Islamic", from:635,   to:749,   ruler:"The caliphs (Rashidun, then Umayyad), district of al-Urdunn", tint:"#b8cda8", note:"After the Arab conquest the city is Baysān. The Umayyad caliph Hishām rebuilds its market street. In 749 a great earthquake throws down the city."},
  {name:"Baysān",        from:749,   to:1517,  ruler:"The Abbasids and Fatimids, the Crusaders (1099–1187), the Ayyubids and the Mamluks", tint:"#cdb8a2", note:"The ruined city is not rebuilt. A smaller town of Baysān grows to the south of it, among palms and rice fields; the Crusaders build a small fort there."},
  {name:"Ottoman",       from:1517,  to:1918,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"Baysān is a village of a few hundred people among the ruins, until the government house (saraya) and the Jezreel Valley railway of 1904 make it a small district town again."},
  {name:"British",       from:1918,  to:1948,  exactTo:true, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Beisan is the town of its district: an Arab town, mostly Muslim, with Christians and, until 1936, a few Jewish families. The 1947 UN plan places it in the Jewish state."},
  {name:"1948",          from:1948,  to:1949,  exact:true, ruler:"War: the Haganah, then the Israel Defense Forces", tint:"#d6c2a0", note:"Jewish forces take the mound on the night of 11 May 1948 and the town surrenders on 12 May. Within weeks its Arab people are gone, across the Jordan and to Nazareth. How they left is told differently."},
  {name:"Israel",        from:1949,  to:2026,  exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Beit She'an is resettled by Jewish immigrants, many from North Africa, Iraq and Iran, and grows into a town of some 20,000. The ruins of Scythopolis become a national park."}
];

// Split one long phase along the period boundaries, so a card never shows a date from another period.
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
  {site:"tel", status:"draft",
   photo:{src:"img/penn-34-20-362.jpg", find:true, caption:"A burnished, fluted pot of ‘Khirbet Kerak ware’ from the mound of Beth-Shean (Penn excavations, Level XII), Early Bronze III, c. 2700–2300 BCE.", credit:"Object 34-20-362. Courtesy of the Penn Museum", href:"https://collections.penn.museum/collections/object/316547"},
   shows:"This pot was made around the middle of the third millennium BCE. The excavators found ware like it in great quantity deep in the mound.", claim:"People lived on the mound from the Chalcolithic period on, with long gaps. In the Early Bronze Age it held a town, whose levels yield pottery like this pot; in the Middle Bronze Age a Canaanite town stood on it, at the meeting of the Jezreel and Jordan valleys.",
   quote:"We can now turn our attention to the burnished Khirbet Kerak ware, which is found in great profusion in Level XII and in the lower part of Level XI … The ware, which is not wheel-made, appears to have been introduced during the occupation of Level XII (presumably from the north, as it has not been noted in Southern Palestine)",
   where:"G. M. FitzGerald, ‘The Earliest Pottery of Beth-Shan’, The Museum Journal 24/1 (1935), pp. 5–32, at p. 18; the pot above is his Plate VII no. 6. ‘Level XII’ is the Penn expedition's numbering, not the strata of the later Hebrew University dig. The excavators' own report.",
   more:["FitzGerald (p. 5, from the scan's text layer) on the level above: Level XB held ‘pottery and objects dating from the second period of the Middle Bronze Age, somewhere about 1700 B.C.’", "Penn dates the pot to Early Bronze III (2700–2300 BCE); FitzGerald weighed late EB against early MB for this group and settled on EB III."],
   alt:""},
  {site:"tel", status:"draft",
   photo:{src:FP+"Victory_Stela_of_Seti_I_-_first_stela_-_Beth_Shean_-_1294_BCE.jpeg?width=960", find:true, caption:"The first stela of Seti I, from the mound of Beth-shean: a basalt monument of the pharaoh's first year.", credit:"Marsupium, CC0, via Wikimedia Commons", href:C+"Victory_Stela_of_Seti_I_-_first_stela_-_Beth_Shean_-_1294_BCE.jpeg"},
   shows:"A pharaoh's stone found on the mound tells how his army came to the town's aid. In a letter of the century before, the ruler of Jerusalem mentions a garrison there.", claim:"From the 15th century BCE Beth-shean was a base of Egyptian rule in Canaan, with a garrison, a governor's house and temples. In his first year (about 1290 BCE) the pharaoh Seti I set up a stela here telling how he sent an army to save the town.",
   quote:"The wretched foe who is in the town of Hamath is gathering to himself many people, while he is seizing the town of Beth-Shan. Then there will be an alliance with them of Pahel. … Thereupon his majesty sent … the first army of the Re, (named) “Plentiful of Valor,” to the town of Beth-Shan",
   transNote:"English of J. A. Wilson in ANET (3rd ed., 1969), p. 253 (page seen only in an unverified copy); the hieroglyphic text to quote",
   where:"The first stela of Seti I (year 1), basalt, found by the University of Pennsylvania on the mound in the 1920s (A. Rowe, The Topography and History of Beth-Shan, 1930). Now in the Rockefeller Museum, Jerusalem (ANET's ‘Palestine Museum’). Lines 14–21 in Wilson's numbering.",
   also:[{quote:"ma-ṣar-tú i-na bît-sa-a-ni i-ba-aš-ši",
     trans:"the men of Gath (Gimti) are the garrison in Beth-shean",
     transNote:"Akkadian as read by Knudtzon; English ours, after his German ‘die Leute von Gimti sind Besatzung in Bêtsâni’",
     where:"Amarna letter EA 289, lines 18–20, from ʿAbdi-Ḫeba of Jerusalem to the pharaoh, 14th century BCE: J. A. Knudtzon, Die El-Amarna-Tafeln I (1915), pp. 874–875 (checked in the scan); CDLI P271091."}],
   more:["Thutmose III's list of conquered towns at Karnak names Beth-shean (no. 110; spelling to check against an edition), after his campaign of about 1457 BCE.", "Commons has a close-up of the town's name in hieroglyphs on the first stela (CC0, Marsupium); a transliteration from an edition (KRI I) is still to see.", "A second stela of Seti I, a stela of Ramesses II and a statue of Ramesses III were also found here; so were over fifty clay coffins with faces (excavation reports, to cite).", "The ‘House of the Egyptian governor’ (Building 1500) of the 12th century BCE can be seen on the mound. The garrison town burned about 1130 BCE (A. Mazar's excavations, 1989–96; to cite)."],
   alt:"The second Seti stela mentions the ‘ʿApiru’; W. F. Albright read them as Hebrews. Most scholars today take ʿApiru as a social term for uprooted people, not a people (to cite)."},
  {site:"tel", status:"draft",
   photo:{src:FP+"Tel_Beisan_LOC_matpc.12231.jpg?width=960", caption:"The mound of Beth-shean (Tell el-Husn), photographed by the American Colony photographers (between 1898 and 1946; the exact date is not known).", credit:"Matson Collection, Library of Congress, public domain, via Wikimedia Commons", href:C+"Tel_Beisan_LOC_matpc.12231.jpg"},
   shows:"The Bible's writers place two scenes here: Saul's body hung on the wall, and a town in Solomon's tax district. The photo shows the mound itself.", checked:"28 Dec 2026", state:"The Hebrew compared with 1 Samuel 31:10–12 on Sefaria, 28 Dec 2026.", claim:"After the Egyptians left, a Canaanite town and then a town of the Kingdom of Israel stood on the mound. The Bible tells that after Saul's death on Mount Gilboa the Philistines hung his body on the wall of Beth-shan. The town was burned in the Assyrian conquest of 732 BCE.",
   quote:"וַיָּשִׂימוּ אֶת־כֵּלָיו בֵּית עַשְׁתָּרוֹת וְאֶת־גְּוִיָּתוֹ תָּקְעוּ בְּחוֹמַת בֵּית שָׁן", rtl:"he",
   trans:"They placed his armor in the temple of Ashtaroth, and they impaled his body on the wall of Beth-shan", transNote:"1 Samuel 31:10; Hebrew and English (JPS) from Sefaria",
   role:"tradition", where:"1 Samuel 31:10–12 (also 1 Chronicles 10:10, where the place is not named). Judges 1:27 says the tribe of Manasseh did not take Beth-shean.",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with 1 Kings 4:12 on Sefaria, 28 Dec 2026.", quote:"וְכׇל־בֵּית שְׁאָן אֲשֶׁר אֵצֶל צָרְתַנָה מִתַּחַת לְיִזְרְעֶאל", rtl:"he",
     trans:"and all Beth-shean, which is beside Zarethan, below Jezreel", transNote:"Hebrew and English (JPS) from Sefaria",
     role:"tradition", where:"1 Kings 4:12: Beth-shean in the district of Baana son of Ahilud, one of King Solomon's twelve districts."}],
   more:["Pharaoh Shoshenq I (biblical Shishak) lists Beth-shean among the towns of his campaign of about 925 BCE (Karnak, Bubastite Portal; number to check).", "The Assyrian destruction of 732 BCE is the excavators' dating of the burnt layer (Mazar, to cite); no Assyrian text names Beth-shean.", "No Philistine remains have been found at Beth-shean; the excavators see a Canaanite town in the 11th century (to cite)."],
   alt:"How much of the story of Saul and of Solomon's district list is history is debated; some date the lists to the 8th century or later (to cite). The anchor here is that the Bible knows Beth-shean as a walled town of the north."},
  {site:"tel", status:"draft",
   shows:"Assyria's king claims to have carried off Israel's people. He names no Beth-shean; the fire found on the mound is linked to him by its excavator.", claim:"Tiglath-pileser III says he brought ‘all of its people’ from the land of Israel to Assyria. No Assyrian text names Beth-shean; its excavator attributes the fire that ended the last Iron Age town (Stratum P-7) to this conquest of 732 BCE.",
   quote:"[... am]-ḫur KUR.É-ḫu-um-ri-a [... ti]-il-lut LÚ.[ERIM.ḪI.A-šu ...] ⸢pu⸣-ḫur UN.MEŠ-šu [... a-na] KUR aš-šur ú-ra-a",
   trans:"(As for) the land Bīt-Ḫumria (Israel), I brought [to] Assyria [..., its ‘au]xiliary [army’ ...] (and) all of its people", transNote:"Akkadian and English of H. Tadmor and S. Yamada, RINAP 1 (2011), via ORACC (CC BY-SA 3.0)",
   where:"Tiglath-pileser III, summary inscription from Calah: RINAP 1, no. 42, ll. 15′–17′, p. 106 (ORACC Q003455). The king's own claim, written in his reign.",
   more:["A. Mazar (the excavator), BZAW 405 (2010), p. 266: ‘The Iron Age II city at Beth-Shean came to an end in a violent destruction, as evidenced by the fierce fire that destroyed the dwelling in Area P. This destruction can be attributed to the Assyrian conquest in 732 BCE. It was followed by a meager squatters' occupation and then an occupation gap that lasted until the Hellenistic period.’ Also Mazar, ORA 45 (2022), pp. 13, 17. The final report (Mazar 2006) not yet read."],
   alt:"The deportation is the Assyrian king's claim for Israel as a whole; that Beth-shean's own people were taken is an inference from the destruction."},
  null,
  {site:"iztabba", status:"draft",
   shows:"Scythopolis was a landmark for the historian Polybius. Second Maccabees remembers its people as kind to the Jews who lived among them.", claim:"In the Hellenistic period a Greek city was founded here, called Scythopolis, ‘city of the Scythians’, and also Nysa. It changed hands in the wars of the Ptolemaic and Seleucid kings; the historian Polybius names it in the campaign of Antiochus III in 218 BCE. The Hasmoneans took it about 107 BCE.",
   quote:"ἡ δὲ Φιλοτερία κεῖται παρʼ αὐτὴν τὴν λίμνην, εἰς ἣν ὁ καλούμενος Ἰορδάνης ποταμὸς εἰσβάλλων ἐξίησι πάλιν εἰς τὰ πεδία τὰ περὶ τὴν Σκυθῶν πόλιν προσαγορευομένην.",
   trans:"Philoteria lies off the shore of the lake into which the river Jordan falls, and from which it issues again to traverse the plains round Scythopolis",
   transNote:"Greek of Büttner-Wobst via Perseus; English of W. R. Paton (Loeb), via LacusCurtius. The Greek writes two words, ‘the so-called city of the Scythians’",
   where:"Polybius, Histories 5.70.4–5 (Antiochus III in 218 BCE).",
   also:[{quote:"From thence they departed to Scythopolis, which lieth six hundred furlongs from Jerusalem. But when the Jews that dwelt there had testified that the Scythopolitans dealt lovingly with them, and entreated them kindly in the time of their adversity; they gave them thanks …",
     transNote:"King James Version (1611), via Wikisource. Greek (Rahlfs): ‘ὥρμησαν ἐπὶ Σκυθῶν πόλιν ἀπέχουσαν ἀπὸ Ιεροσολύμων σταδίους ἑξακοσίους’",
     where:"2 Maccabees 12:29–31 (Judah the Maccabee's campaign, about 163 BCE): a Jewish community living in Scythopolis."}],
   more:["The excavators place the Hellenistic city on Tel Iztabba, the hill north of the stream, and a temple on the old mound (N. Tsori; G. Mazor and R. Bar-Nathan; to cite with pages).", "Josephus: ‘Ἐπικράτης δὲ ὑπὸ φιλοχρηματίας τήν τε Σκυθόπολιν καὶ τὰ ἄλλα πρὸς ταύτῃ χωρία προύδωκε φανερῶς τοῖς Ἰουδαίοις’, ‘Epicrates, such a lover of money, openly betrayed Scythopolis and other places near it to the Jews’ (Antiquities 13.280, Whiston's English), in the war of John Hyrcanus' sons.", "The Seleucid town on Tel Iztabba was destroyed by the Hasmoneans ‘in spring/early summer 107 BC’ (O. Lichtenberger et al., Antiquity 96, 2022, pp. 1316–1323, open access).", "Why ‘Scythians’ is not known: Scythian soldiers settled here, or a memory of the Scythian raid of the 7th century BCE told by Herodotus (1.105), or a Greek form of the old name (to cite)."],
   alt:""},
  {site:"iztabba", status:"draft",
   shows:"Josephus says that Scythopolis was sold to the Jews by a general who wanted money. A Jewish list of feast days celebrates the exile of its people.", claim:"Josephus says Scythopolis was handed to the Hasmonean army but not what became of its people. A list of Jewish feast days says its people were exiled; the excavators found the Greek town on Tel Iztabba burned in spring or early summer 107 BCE and never rebuilt.",
   quote:"בחמשה עשר ביה ובשיתא עשר ביה גלו אנשי בית שאן ואנשי בקעתה", rtl:"he",
   trans:"On the fifteenth of it [Sivan] and on the sixteenth of it, the people of Beth-shean and the people of the Valley went into exile.", transNote:"Aramaic; literal AI translation (S. Zeitlin 1922: ‘the people of Bethshean and the valley were exiled’)",
   role:"later", where:"Megillat Taanit, 15–16 Sivan (compiled in the 1st century CE, over a century later), ed. A. Neubauer, Mediaeval Jewish Chronicles II (1895), p. 6. The later Hebrew commentary adds that the Hasmoneans ‘exiled them, and that day … they made a festival’.",
   also:[{checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Antiquities, 28 Dec 2026.", quote:"Ἐπικράτης δὲ ὑπὸ φιλοχρηματίας τήν τε Σκυθόπολιν καὶ τὰ ἄλλα πρὸς ταύτῃ χωρία προύδωκε φανερῶς τοῖς Ἰουδαίοις",
     trans:"As for Epicrates, out of greed for money he openly betrayed Scythopolis and other places near it to the Jews", transNote:"English of R. Marcus (Loeb, 1943), p. 369",
     role:"later", where:"Josephus, Jewish Antiquities 13.280 (c. 93 CE). In Jewish War 1.66 the Hasmonean army ‘overran’ the district. Neither says what happened to the people."}],
   more:["A. Lichtenberger, O. Tal et al., Antiquity 96 (2022), pp. 1316–1321 (open access): the town on Tel Iztabba was destroyed ‘in spring/early summer 107 BC’, using the Sivan date with the animal bones and snails.", "G. Mazor and W. Atrash, Bet She'an V (IAA Reports 74/2, 2025), ch. 11: ‘conquered, dismantled and burned by the Hasmoneans in 108/107 BCE and never restored and resettled’; they think its citizens ‘were exiled to other unconquered Greek poleis of the Decapolis’ (their interpretation; no ancient source cited). They hold that life on the old mound went on into the 1st century BCE."],
   alt:"Only the Jewish feast list says the people were exiled; Josephus is silent on them. Where they went is an inference."},
  null,
  {site:"centre", status:"draft",
   photo:{src:FP+"Roman_theatre,_built_at_the_end_of_the_2nd_century_on_the_remains_of_a_1st_century_AD_theatre,_which_could_seat_about_7,000_spectators,_Scythopolis_(Beth-She'an),_Israel_(15769227562).jpg?width=960", find:true, caption:"The Roman theatre of Scythopolis, built at the end of the 2nd century CE over a theatre of the 1st century.", credit:"Carole Raddato, CC BY-SA 2.0, via Wikimedia Commons", href:C+"Roman_theatre,_built_at_the_end_of_the_2nd_century_on_the_remains_of_a_1st_century_AD_theatre,_which_could_seat_about_7,000_spectators,_Scythopolis_(Beth-She'an),_Israel_(15769227562).jpg"},
   shows:"Pliny lists Scythopolis in the Decapolis, with a legend of how it got its name. Its theatre still stands.", claim:"After Pompey's conquest in 63 BCE Scythopolis was rebuilt as a free Greek city under Rome and became the leading city of the Decapolis, the league of ten cities, and the only one west of the Jordan. The city moved down from the mound into the valley below: theatre, baths, temples and colonnaded streets.",
   quote:"Iungitur et latere Syriae Decapolitana regio, a numero oppidorum … Scythopolim, antea Nysam, a Libero Patre sepulta nutrice ibi Scythis deductis",
   trans:"Joined to it on the side of Syria is the Decapolis region, named from the number of its towns … Scythopolis, formerly Nysa, (so called) from Father Liber, who buried his nurse there, Scythians having been settled there", transNote:"literal translation; Latin as on LacusCurtius (Mayhoff's text)",
   where:"Pliny the Elder, Natural History 5.74 (about 77 CE).",
   more:["The refounding under Gabinius (57–55 BCE): ‘καὶ ἀνεκτίσθησαν Σαμάρεια καὶ Ἄζωτος καὶ Σκυθόπολις’, ‘at which time were rebuilt Samaria, Ashdod, Scythopolis …’ (Josephus, Antiquities 14.88, Whiston).", "In 66 CE the Jews of Scythopolis sided with the city against the rebels and were then killed by their neighbours: ‘The number that was slain was above thirteen thousand, and then they plundered them of all that they had’ (Josephus, War 2.468, Whiston; Greek ‘ὑπὲρ μυρίους καὶ τρισχιλίους’).", "Coins name the city Nysa: a bronze of Nero, ‘ΝΕΡΩΝ ΚΛΑΥΔΙΟΣ ΚΑΙΣΑΡ ΣΕΒ’ / ‘ΝΥΣΑ, L ΡΛ’ (year 130 of the city's era, 66/67 CE): Bibliothèque nationale de France, RPC I 4834 (legend from the BnF record)."],
   alt:""},
  {site:"centre", status:"draft",
   shows:"Josephus tells of this massacre of the city's Jews in two books, with two very different numbers. No other account of it is quoted here.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", claim:"Josephus tells that at the start of the revolt the people of Scythopolis had their Jewish neighbours gather with their families in a grove and on the third night killed them all, ‘upward of thirteen thousand’. In his Life he says ‘many tens of thousands’.",
   quote:"τῇ δὲ τρίτῃ νυκτὶ παρατηρήσαντες τοὺς μὲν ἀφυλάκτους οὓς δὲ κοιμωμένους ἅπαντας ἀπέσφαξαν ὄντας τὸν ἀριθμὸν ὑπὲρ μυρίους καὶ τρισχιλίους, τὰς δὲ κτήσεις διήρπασαν ἁπάντων.",
   trans:"but on the third night, watching their opportunity when some were off their guard, and others asleep, they slaughtered them all to the number of upward of thirteen thousand, and pillaged all their possessions.", transNote:"English of H. St J. Thackeray (Loeb, 1927), p. 505",
   where:"Josephus, Jewish War 2.468 (written in the 70s CE), Loeb II pp. 504–505. 2.466: the Jews of Scythopolis had sided with the city against the Jewish rebels.",
   also:[{quote:"πάντας αὐτοὺς διεχρήσαντο πολλὰς μυριάδας ὄντας",
     trans:"put them all, to the number of many tens of thousands, to the sword", transNote:"literal; Thackeray (Loeb, 1926) softens it to ‘many thousands’",
     where:"Josephus, Life 26 (90s CE), Loeb I pp. 12–13. Here the Scythopolitans ‘compelled’ their Jews to fight the rebels before killing them."}],
   more:["Josephus is the only source; no account survives from the people of Scythopolis. Jews were in the city again later: the Talmud (Ḥullin 6b) tells of Rabbi Meir eating produce at Beit She'an, and the Byzantine ‘House of Leontis’ has a menorah mosaic."],
   alt:"Josephus' two books differ on the number and on whether the Jews of Scythopolis sided with the city freely or under compulsion."},
  null,
  {site:"centre", status:"draft",
   photo:{src:FP+"Rehov_Synagogue_Mosaic.jpg?width=960", find:true, caption:"The mosaic inscription from the synagogue at Rehov, 5 km south of Beth-shean, 6th–7th century: the longest Hebrew inscription found in the land. It lists which fruits are forbidden in Beth-shean in the Sabbatical year, and where the city's bounds lie.", credit:"Talmoryair, CC BY-SA 3.0, via Wikimedia Commons (Israel Museum, Jerusalem)", href:C+"Rehov_Synagogue_Mosaic.jpg"},
   shows:"A long Hebrew inscription from a synagogue floor nearby walks around Beth-shean gate by gate, to say where the rules of the sabbath year did not apply.", claim:"In the Byzantine period Scythopolis was the capital of the province of Palaestina Secunda and one of the largest cities of the land, mostly Christian, with Jewish and Samaritan communities. A Jewish legal inscription of the period names the city's gates and its bounds.",
   quote:"אילו המקומות המותרין סביבות בית שאן מן הדרום שהיא פילי דקמפון עד חקלה חיורתה … מן הצפון שהיא פילי דסכותה", rtl:"he",
   trans:"These are the places permitted around Beth Shean: on the south, that is the gate of the field (Kampon), as far as the White Field … on the north, that is the gate of Sukkot", transNote:"literal translation; text as given on he.wikipedia (after Y. Sussmann, Tarbiz 43, 1974), not yet checked against the edition. Guggenheimer's notes to Yerushalmi Demai 2:1 read ‘חלקה חיורתה’, ‘the white smooth place’, for ‘חקלה חיורתה’, ‘the White Field’",
   where:"The Rehov inscription, lines 12–14 (line numbers to check), mosaic floor of the synagogue at Rehov, found 1973; Israel Museum. It opens: ‘these fruits are forbidden in Beth Shean in the Seventh Year’.",
   more:["The same bounds in the Talmud: ‘עַד הֵיכַן. פּרשתא ורציפתא ונפשא דפנוטיה עד כפר קרנים וכפר קרנים כבית שאן’ (Yerushalmi Demai 2:1).", "Scythopolis became the capital of Palaestina Secunda about 400 CE (to cite).", "Cyril of Scythopolis (about 525–559), born here, wrote the lives of the monks of the Judaean desert (to quote).", "The House of Leontis with its menorah mosaic, a Samaritan synagogue, and the monastery of Lady Mary with its zodiac mosaic were all found in the city (to cite).", "Size: some 40,000 people in the 6th century, as often stated (to cite)."],
   alt:""},
  {site:"centre", status:"draft",
   photo:{src:FP+"Building_Inscription_from_Bazaar_Gate,_Beth_Shean,_738_AD,_Stone_%26_Gold-Glass_Mosaic_(43171012712).jpg?width=960", find:true, caption:"Hishām's building inscription from the market gate of Baysān (left pier), 737/8 CE, stone and gold-glass mosaic, now in the Israel Museum.", credit:"Gary Todd, CC0, via Wikimedia Commons", href:C+"Building_Inscription_from_Bazaar_Gate,_Beth_Shean,_738_AD,_Stone_%26_Gold-Glass_Mosaic_(43171012712).jpg"},
   shows:"The caliph Hishām's governor built this market and signed it in gold mosaic. An Arab historian confirms who that governor was.", claim:"After the Arab conquest (the battle of Fiḥl/Pella and Baysān, 635) the city kept its old name in Arabic, Baysān, and its Christian people lived on beside newcomers. The Umayyad caliph Hishām rebuilt its main market street; the mosaic over the market gate records it. In 749 an earthquake threw the city down.",
   quote:"بسم الله الرحمن / الرحيم أمر بهذ[ا] / البنيان عبد الله / هشام امير المؤمنين / على يد الامير اسحق / بن قبيصة وفي؟ سنة / [ ] ومئة", rtl:"ar",
   trans:"In the name of Allah, the Compassionate the Merciful. Ordered this building the servant of Allah Hisham, Commander of the Faithful, [to be built] by the governor Ishaq bin Qabisa (completed in) the year [ ] and one hundred.",
   transNote:"Arabic as transcribed by Early Islamic Inscriptions (quranmss.com, QMI-INS-093) after Khamis 2001; English of the University of Sussex Byzantine mosaics database",
   where:"Mosaic building inscription of the market (left pier of the gate), found 1996. Only ‘one hundred’ survives of the year; ‘AH 120’ (December 737 – December 738 CE) is Khamis's restoration: ‘there is room for only one word’ before ‘and one hundred’, and Isḥāq could have been governor only between ʿUbāda's death in AH 118 and Hishām's in AH 125, so ‘the only plausible solution is twenty’ (Khamis 2001, pp. 169–170; reading and translation p. 163). E. Khamis, ‘Two Wall Mosaic Inscriptions from the Umayyad Market Place in Bet Shean/Baysan’, BSOAS 64.2 (2001), pp. 159–176.",
   also:[{quote:"وسكن الأردن، ووليها لهشام بن عبد الملك", rtl:"ar",
     trans:"He settled in al-Urdunn and governed it for Hishām b. ʿAbd al-Malik",
     where:"Ibn Manẓūr, Mukhtaṣar Taʾrīkh Dimashq li-Ibn ʿAsākir, entry on Isḥāq b. Qabīṣa, vol. 4, p. 308 (edition to identify; translation ours). Baysān lay in the province (jund) of al-Urdunn."}],
   more:["The earthquake: ‘ἐγένετο σεισμὸς μέγας ἐν Παλαιστίνῃ καὶ τῷ Ἰορδάνῃ καὶ πάσῃ τῇ Συρίᾳ μηνὶ Ἰαννουαρίῳ ιη΄’, ‘there was a great earthquake in Palestine and the Jordan and all Syria, on 18 January’ (Theophanes, Chronographia, ed. de Boor 1883, p. 422, under A.M. 6238, that is 746/7; translation ours). Y. Tsafrir and G. Foerster date it to 18 January 749 from the excavation: a hoard of 31 gold dinars found in a collapsed shop has as its latest coin one minted in AH 131 (31 August 748 – 19 August 749), ‘a clear terminus post quem for the earthquake no earlier than the end of August 748’ (‘The Dating of the “Earthquake of the Sabbatical Year” of 749 C.E. in Palestine’, BSOAS 55, 1992, p. 234). The collapsed columns still lie where they fell.", "The day of the battle was remembered in Arabic as ‘the day of Baysān’ (al-Balādhurī; to quote).", "Al-Bakrī praised the wine of Baysān (to quote)."],
   alt:""},
  {site:"town", status:"draft",
   shows:"In 985 Baysān supplied rice to two provinces. In 1183 its people left everything behind and fled to Tiberias before Saladin's army. By about 1225 a visitor counted only two palm trees.", claim:"After the earthquake the great city was not rebuilt. A smaller town of Baysān grew to the south of it. In 985 the geographer al-Muqaddasī, from Jerusalem, describes it on the river, among palms and rice fields. The Crusaders built a small fort here; in 1183 its people left it before Saladin's army, which plundered it.",
   quote:"بيسان على النهر كثيرة النخيل وأرزاز فلسطين والأردن منها، غزيرة المياه رحبة، إلا أن ماءها ثقيل", rtl:"ar",
   trans:"Baysān is on the river, with many palms; the rice of Filasṭīn and al-Urdunn comes from it. Its water is plentiful, the town spacious, but its water is heavy", transNote:"literal translation",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE), ed. M. J. de Goeje, BGA III (1877), p. 162, lines 6–8 (checked in the scan). Le Strange's English (Palestine under the Moslems, 1890, pp. 410–411) adds ‘The Mosque stands in the market place, and many men of piety make their home in this town’, which translates one manuscript (MS C, de Goeje's note f), not the main text.",
   also:[{quote:"I, Yakut, who have been there many times (thirteenth century), never saw more than two palm-trees here",
     transNote:"English of G. Le Strange (1890), p. 411",
     where:"Yāqūt al-Ḥamawī, Muʿjam al-buldān (about 1225), entry Baysān: the town still stands, but its palms are gone."},
    {quote:"castrum deseruerant, relictis impedimentis omnibus, Tiberiadem se transferentes. Unde factum est, quod hostes ad prædictum accedentes locum, et vacuum reperientes, eum pro arbitrio tractaverunt, quicquid armorum, quicquid victus, quicquid utilium denique intus erat, secum deferentes.",
     trans:"they deserted the castle, leaving all their baggage, and moved to Tiberias. So the enemy came to the place, found it empty, and did with it as they pleased, carrying off whatever arms, food and useful things were inside",
     transNote:"translation ours",
     where:"William of Tyre, Chronicle XXII.26, on Saladin's campaign of 1183: Recueil des historiens des croisades, Historiens occidentaux I (1844), p. 1118 (checked in the scan). He calls the place ‘Bethsan, once the metropolis of all Galilee … now brought to nothing’, with ‘only a small fort set in the marshes’."}],
   more:["Tancred took Baysān in 1099; it became a lordship of the Kingdom of Jerusalem (Bessan), later part of the fief of Belvoir (to cite).", "The Crusader fort south-east of the Roman theatre: abandoned and plundered in 1183 (William of Tyre, above); he does not say it was destroyed.", "Ishtori Haparḥi, a Jewish scholar from Provence, settled in Beisan and finished his geography of the land, Kaftor va-Feraḥ, there in 1322 (to quote; the free copies on HebrewBooks need a browser).", "The Mamluk bridge Jisr al-Maqṭūʿa over the stream, and Baysān as a station of the Mamluk post road from Cairo to Damascus (to cite)."],
   alt:""},
  {site:"town", status:"draft",
   photo:{src:FP+"Plan_of_Beisan-Scythopolis_from_the_1871-77_Palestine_Exploration_Fund_Survey_of_Palestine.jpg?width=960", caption:"Plan of Beisan and the ruins of Scythopolis, from the Survey of Western Palestine (1871–77).", credit:"Palestine Exploration Fund, public domain, via Wikimedia Commons", href:C+"Plan_of_Beisan-Scythopolis_from_the_1871-77_Palestine_Exploration_Fund_Survey_of_Palestine.jpg"},
   shows:"In 1812 Burckhardt found seventy or eighty poor houses among large ruins.", claim:"Under the Ottomans Baysān was a poor village among the ruins, paying tribute to the Bedouin of the Jordan valley. The Swiss traveller J. L. Burckhardt passed through on 2 July 1812. At the end of the 19th century the government built a saraya here, and in 1904 the Jezreel Valley railway reached it.",
   quote:"The ruins of Scythopolis are of considerable extent … The present village of Bysan contains seventy or eighty houses; its inhabitants are in a miserable condition, from being exposed to the depredations of the Bedouins of the Ghor, to whom they also pay a heavy tribute.",
   where:"J. L. Burckhardt, Travels in Syria and the Holy Land (1822), p. 343, on 2 July 1812 (p. 342; checked in the scan).",
   more:["The saraya (government house) of basalt, beside the Crusader fort: built 1892 according to the heritage council's sign on Commons, ‘end of the 19th century’ in other accounts (to anchor).", "The Jezreel Valley railway (Haifa–Derʿa, part of the Hejaz railway system) opened its Beisan station in 1904 (to anchor).", "The Ottoman tax register of 1596 lists Baysān (Hütteroth and Abdulfattah 1977, to cite)."],
   alt:""},
  {site:"town", status:"draft",
   photo:{src:FP+"Air_films_(1937)._Beisan_mound_LOC_matpc.17062.jpg?width=960", find:true, caption:"Beisan from the air, 1937: the mound in front, the town behind it.", credit:"Matson Collection, Library of Congress, public domain, via Wikimedia Commons", href:C+"Air_films_(1937)._Beisan_mound_LOC_matpc.17062.jpg"},
   shows:"Allenby's cavalry reached Beisan on 20 September 1918. The census of 1922 found 1,941 people there, 41 of them Jews.", claim:"British forces took Beisan on 20 September 1918. Under the Mandate it was the town of the Beisan sub-district: 1,941 people in 1922, 3,101 in 1931 and 5,180 in 1945, almost all Arabs, Muslim and Christian. Its small Jewish community left in the riots of 1936. The UN partition plan of 1947 placed the town in the Jewish state.",
   quote:"BAISAN: Moslems 1,687; Jews 41; Christians 213; total 1,941",
   transNote:"the figures of the table, in its own words",
   where:"Palestine: Report and General Abstracts of the Census of 1922, ed. J. B. Barron (1923), Table IX, Sub-District of Baisan (checked on the scan). 1931: 857 houses, 3,101 persons (E. Mills, Census of Palestine 1931, p. 77, where the Hebrew name is printed ‘בֵּיסָן (בית-שאן)’). 1945: Beisan (Urban) 5,180: Moslems 4,730, Christians 430, others 20 (Village Statistics 1945, p. 6). The 5,540 often cited comes from a UN table not yet seen.",
   also:[{quote:"This brigade then marched to El Afule, arriving there as the 4th Cavalry Division rode down the Plain of Jezreel to Beisan, which it reached at 1630, having covered some eighty miles in thirty-four hours.",
     where:"General Allenby's despatch of 31 October 1918, on 20 September 1918, reprinted in A Brief Record of the Advance of the Egyptian Expeditionary Force (HMSO, 1919), p. 30."}],
   more:[ "The Jewish community, some 95–250 people, left in April 1936; the Jewish doctor who stayed, Dr Yosef Lehrs, was shot in 1937 (as given on Wikipedia; to anchor).", "UN General Assembly resolution 181 (29 November 1947), with its map (to quote)."],
   alt:""},
  {site:"town", status:"draft", contested:true,
   photo:{src:FP+"Beit_She'an_ii.jpg?width=960", caption:"Beit She'an, 1948: a photograph in the Palmach album of the Yiftach Brigade's 3rd Battalion, captioned ‘בית שאן - תחנה סופית’, ‘Beit She'an, last stop’. It does not show the capture, which was by Golani's 13th Battalion.", credit:"Palmach archive, public domain, via Wikimedia Commons (no date in the archive caption)", href:C+"Beit_She'an_ii.jpg"},
   shows:"An Israeli soldier and three people from Beisan all tell of buses that took the inhabitants away. The soldier recalls offering them a choice of where to go; one of the townspeople calls it a broken agreement.", claim:"In April and May 1948 Jewish forces surrounded Beisan; many of the well-off families had already left. On the night of 11 May the Haganah took the mound, and on 12 May the town surrendered. Most of its people fled across the Jordan; within days most of those who stayed were sent across the Jordan, and on 28 May the last, mostly Christians, were taken to Nazareth. A Jewish soldier and people of the town remember it.",
   quote:"We brought 10 buses to Beit She'an, and told the residents that they could go to Nazareth or to Jenin, or cross the Jordan River and go to the Hashemite kingdom, and that we would not interfere or intervene. … Most of them crossed the Jordan and we stayed in Beit She'an for another three months, with our main mission being to make sure they didn't come back.",
   transNote:"English as published by Haaretz; these words seen only in a repost (JVP, 2013), Haaretz being paywalled: unverified",
   where:"Israel Zamir, of the support company of the Golani Brigade's 13th Battalion, which took the town, as quoted by Y. Melman, ‘We put the Arabs on buses’, Haaretz, 11 February 2005. The article's opening, read on haaretz.com: ‘In fact, it was not a conquest, but rather occupation in the wake of surrender.’ He adds: ‘Nor can you forget that most of the Arabs in the Land of Israel were not expelled, but fled – as they were told to by the Supreme Arab Council.’ Zamir told the story in his book לכבות את השמש (To Put Out the Sun, Astrolog, 2004), which is subtitled ‘a novel’ and described as having autobiographical features; the page of the bus passage is still to find.",
   also:[{quote:"We had no army to protect us. There was no battle, no resistance, no killing, we were simply taken over, occupied, on Wednesday, May 12, 1948.",
     where:"Naim Ateek, born in Beisan in 1937, later an Anglican priest in Jerusalem; his family was sent by bus to Nazareth. As quoted by R. P. Sellers, Baptist News Global, 11 June 2021 (Ateek's own book or article not yet found)."},
    {quote:"في صباح 12 أيار، انتشر جيش الهاغاناه في المدينة … عشنا مع اليهود 15 يومًا … كثيرون من المدينة هربوا إلى الأردن … استمرت الحال هكذا حتى 26 أيار، حين وصلت دعوة من الحاكم العسكري في عمارة الشرطة، تطالب أهل المدينة، وبينهم والدي، بإخلاء البلدة خلال ساعتين", rtl:"ar",
     trans:"On the morning of 12 May the Haganah army spread through the town … we lived with the Jews for 15 days … Many from the town fled to Jordan … This went on until 26 May, when a summons came from the military governor in the police building demanding that the townspeople, among them my father, evacuate the town within two hours",
     transNote:"translation ours",
     where:"A letter left by Huda Esṭefān Ateek (evidently Naim Ateek's sister), as quoted in ‘أهلها يعشقون فيروز…’, Ehna.TV, 14 June 2015. She adds that the army brought buses and told ‘the Christians to go to Nazareth and the Muslims to go to … Jordan’, and that people who tried to come back were fired on. A woman of the town, in her own written words."},
    {quote:"جاءت الحافلات لتنقلنا، دون أي استعداد مسبق وتحت ذريعة أن المدينة ستتعرض لقصف الطيران العراقي والجيوش العربية، ناكثين بذلك اتفاقية تسليم المدينة وبقاء أهلها بأمان", rtl:"ar",
     trans:"The buses came to move us, without any prior preparation, on the pretext that the town would be bombed by the Iraqi air force and the Arab armies, thereby breaking the agreement for the surrender of the town and the safety of its people",
     transNote:"translation ours",
     where:"Muḥammad Sarḥān, expelled from Baysān at eighteen; he went to Syria and came back across the border in 1951, and lives in Fureidis. As quoted by O. Dalasha, ‘شهادة مُهجّر: رحلة إلى بيسان ما قبل النكبة’, arab48, 6 May 2018. A refugee of the town, in his own words."},
    {quote:"12.5 בית-שאן מ כבוש. פחד. השפעת חיפה. הפנוי נמשך עד 22.5", rtl:"he",
     trans:"12.5 Beit Shean F[ull] Occupation. Fear. Haifa effect. Evacuation lasted until 22.5",
     transNote:"English of Akevot (2019), p. 17",
     where:"IDF Intelligence Service (Arab Section), ‘Migration of Eretz Yisrael Arabs between December 1, 1947 and June 1, 1948’, 30 June 1948, annex, Gilboa district (Hashomer Hatzair Archive 95-35.27(3); scan of the Hebrew original published by Akevot). It gives the town's normal population as 5,000, notes partial flight from 1 May (‘to the Triangle and Transjordan’), and says that people who had fled to Beisan from nearby villages ‘had to flee from there when residents of Beit Shean themselves fled’ (p. 8). An Israeli military document of the time."}],
   more:["Morris on the fall of Beisan (B. Morris, The Birth of the Palestinian Refugee Problem Revisited, 2004; pages to check): the surrender of 12–13 May, the expulsion of most of those left on 14–15 May, and of the rest, mostly Christians, to Nazareth or across the Jordan on 28 May (as given on he.wikipedia; to quote).", "Yosef Weitz of the Jewish National Fund wrote in his diary on 4 May 1948 that the Beit Shean valley is ‘the gate for our state in the Galilee’ and its ‘clearing’ the need of the hour (as quoted in M. Shahin, Palestine: A Guide, 2005; the diary itself to quote).", "The Palestinian historian Saleh Abdel Jawad holds that the town was bombed from the air ‘as a tool of expulsion’ (as quoted on Wikipedia; to cite).", "Arnon Golan: the remaining residents were expelled ‘following the town's surrender on 13 May’ (Israel Affairs 9, 2002, as quoted on Wikipedia).", "Mustafa Kabha's interview with al-Ḥājj Aḥmad Sarḥān (arab48, 9 December 2008): about a thousand stayed for two months, then were gathered in the Saraya square and told: ‘إما الأردن أو الناصرة أو جنين’ (‘either Jordan, or Nazareth, or Jenin’). Kabha also interviewed the Israeli officer who organised the buses, Beltiel Sela, who explained the expulsion by the risk that the people would help the Arab armies. Whether this Sarḥān is the same man as Muḥammad Sarḥān above is not clear.", "The Golani report of the capture, the surrender terms, the Hebrew press of 13–14 May 1948, and a refugee who went across the Jordan, in their own words, are still to quote (Palestine Remembered holds video interviews, e.g. Nimr Abu Ḥassūna, not yet transcribed)."],
   alt:"Who says what. In Israel the taking of Beisan is remembered as part of Operation Gideon, opening the Beit Shean valley, the way in for the Arab Legion from Transjordan, on the eve of the Arab invasion; the town surrendered, and most of its people are said to have fled. Palestinians remember Baysān among the towns lost in the Nakba (the catastrophe) of 1948: a town that did not fight, whose people were driven out and never allowed back. The accounts quoted here agree that the town did not resist: ‘occupation in the wake of surrender’ (Melman), ‘no battle, no resistance’ (Ateek); the army's own report of June 1948 gives ‘occupation, fear, Haifa effect’ as the causes of flight, the soldier, the Ateeks and the Sarḥāns all speak of buses, and of the choice of Nazareth, Jenin or Jordan; the Sarḥāns and Huda Ateek say the townspeople were made to leave after the surrender, Muḥammad Sarḥān that this broke its terms; the soldier adds that most Arabs fled on their leaders' orders, a claim historians have long debated (see Read more)."},
  {site:"town", status:"draft",
   photo:{src:FP+"Beit_shean.jpg?width=960", find:true, caption:"Beit She'an from the air, 2014. The ruins of Scythopolis and the mound are at the top.", credit:"Omer berner, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Beit_shean.jpg"},
   shows:"Today's town from the air, with the Roman city and the ancient mound beside it.", claim:"From 1949 Beit She'an was resettled by Jewish immigrants, first in a transit camp (maʿabara) and then as a development town; many came from North Africa, Iraq and Iran. It became a city in 1999 and has about 20,000 people (2024). The ruins of Scythopolis were excavated from 1986 and opened as a national park.",
   where:"General knowledge (the photo); population from Israel's Central Bureau of Statistics (end of 2024: 20,252, as cited by Wikipedia; to check). The population register lists 21,985 residents (Population and Immigration Authority, data.gov.il, 2026; it counts residents living abroad too).",
   more:["The resettlement in June 1949, and the name Beit She'an (he.wikipedia; to anchor with the government decision or a newspaper).", "The town was shelled from Jordan in 1968–70, and attacked in 1974 and 2002 (to anchor).", "The ancient city has been on Israel's UNESCO tentative list since 2000 (to anchor)."],
   alt:"For Israelis Beit She'an is a development town of the Mizrahi immigration and the home of one of the country's great archaeological parks. For Palestinians it is Baysān, a town of 1948 whose people became refugees in Jordan and in Nazareth; a few of its old buildings, among them the saraya, still stand. See the 1948 card."}
];

const TEL = [35.50331, 32.50437];      // Tel Beth-Shean (Tell el-Husn), OpenStreetMap
const CENTRE = [35.50185, 32.50237];   // Palladius Street, centre of Scythopolis, OpenStreetMap
const IZTABBA = [35.50467, 32.50800];  // Tel Iztabba, OpenStreetMap
const TOWN = [35.50340, 32.49835];     // Crusader fort and saraya, from geotagged photos on Commons (approximate)
const SITES = [
  {id:"tel", at:TEL, side:"right", phases:[
    {from:-4500, to:-1450, name:"Beth-shean (the mound)", state:"active", blurb:"A settlement on the mound from the Chalcolithic period, with gaps; a Canaanite town in the Middle Bronze Age.", known:"consensus", basis:"Excavations: G. M. FitzGerald's deep cut (1933); A. Mazar (1989–96). To cite with pages."},
    {from:-1450, to:-1130, name:"Beth-shean (Egyptian garrison town)", state:"active", blurb:"A base of Egyptian rule: garrison, governor's house, temples, stelae."},
    {from:-1130, to:-732, name:"Beth-shean", state:"active", blurb:"A Canaanite town, then a town of the Kingdom of Israel; burned in 732 BCE."},
    {from:-732, to:-330, name:"Tel Beth-shean (almost empty)", state:"ruin", blurb:"Little building on the mound after the Assyrian destruction.", known:"consensus", basis:"Excavation reports (Mazar, to cite)."},
    {from:-330, to:-63, name:"Scythopolis: temple on the mound", state:"active", blurb:"A temple on the summit of the old mound in the Hellenistic period.", known:"consensus", basis:"Excavation reports (to cite)."},
    {from:-63, to:324, name:"Acropolis of Scythopolis", state:"active", blurb:"A temple on the summit above the Roman city (to which god, to check).", known:"consensus", basis:"Excavation reports (to cite)."},
    {from:324, to:635, name:"Acropolis of Scythopolis (round church)", state:"active", blurb:"A round church on the summit, inside the city wall.", known:"consensus", basis:"Penn excavations of the 1920s (to cite)."},
    {from:635, to:749, name:"The mound (Baysān)", state:"active", blurb:"The old acropolis of the Umayyad town.", known:"consensus", basis:"Excavation reports (to cite)."},
    ...perPeriod(749, 1948, {name:"Tell el-Ḥuṣn (ruin)", state:"ruin", blurb:"The ruined mound above the ruins of Scythopolis: ‘the hill of the fort’.", basis:"Burckhardt (1812) and the PEF Survey (see the Ottoman card)."}),
    {from:1948, to:1949, exact:true, name:"Tell el-Ḥuṣn (taken 11 May 1948)", state:"ruin", blurb:"Taken by the Haganah on the night of 11 May 1948, the day before the town surrendered (see the 1948 card)."},
    ...perPeriod(1949, 2027, {name:"Tel Beth Shean (national park)", state:"ruin", blurb:"The excavated mound, part of Beit She'an National Park.", basis:"General knowledge."})
  ]},
  {id:"iztabba", at:IZTABBA, side:"right", phases:[
    {from:-330, to:-106, name:"Nysa-Scythopolis (Tel Iztabba)", state:"active", blurb:"The Hellenistic city on the hill north of the stream; abandoned when the Hasmoneans took it, about 107 BCE. Position: Tel Iztabba.", known:"consensus", basis:"Excavations on Tel Iztabba (to cite)."},
    ...perPeriod(-106, 2027, {name:"Tel Iztabba", state:"ruin", blurb:"The hill north of the stream: the Hellenistic city, then a cemetery and a monastery (Lady Mary, to check).", basis:"Excavation reports (to cite)."})
  ]},
  {id:"centre", at:CENTRE, side:"left", phases:[
    {from:-63, to:324, name:"Scythopolis", state:"active", blurb:"The Roman city in the valley below the mound: theatre, baths, temples, colonnaded streets. Position: the city centre in the national park."},
    {from:324, to:635, name:"Scythopolis", state:"active", blurb:"The Byzantine capital of Palaestina Secunda, walled, with many churches."},
    {from:635, to:749, name:"Baysān", state:"active", blurb:"The Umayyad city; its market street rebuilt under the caliph Hishām."},
    ...perPeriod(749, 1949, {name:"Ruins of Scythopolis", state:"ruin", blurb:"The city thrown down by the earthquake of 749, under the later town's fields.", basis:"Burckhardt (1812): ‘heaps of black hewn stones’ (see the Ottoman card)."}),
    ...perPeriod(1949, 2027, {name:"Beit She'an National Park", state:"ruin", blurb:"The excavated centre of Scythopolis, with the columns as they fell in 749.", basis:"General knowledge."})
  ]},
  {id:"town", at:TOWN, side:"left", phases:[
    ...perPeriod(749, 1517, {name:"Baysān", state:"active", blurb:"The smaller town south of the ruined city; a Crusader fort here in the 12th century. Position approximate: the Crusader fort."}),
    {from:1517, to:1918, name:"Baysān (village, then district town)", state:"active", blurb:"A village among the ruins; the saraya and the railway at the end of the Ottoman period. Position approximate: the saraya."},
    {from:1918, to:1948, exactTo:true, name:"Beisan / Baysān", state:"active", blurb:"The town of the Beisan sub-district under the Mandate."},
    {from:1948, to:1949, exact:true, name:"Baysān / Beit She'an (surrendered 12 May 1948)", state:"active", blurb:"Surrendered to the Haganah; its Arab people fled or were sent away in May 1948."},
    ...perPeriod(1949, 2027, {name:"Beit She'an", state:"active", blurb:"The Israeli town, built around the old saraya and the Crusader fort."})
  ]}
];

const CITY_NAMES = [
  {from:-4500, to:-1450, name:"(the mound of Beth-shean)"},
  {from:-1450, to:-330,  name:"Beth-shean"},
  {from:-330,  to:635,   name:"Scythopolis · Nysa"},
  {from:635,   to:1948,  name:"Baysān · Beisan"},
  {from:1948,  to:1949,  name:"Baysān · Beit She'an"},
  {from:1949,  to:2027,  name:"Beit She'an"}
];

// All outlines are rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:-4500, to:-1450, ring:oval(35.5033, 32.5044, 0.0010, 0.0007)},
  {cls:"walled", from:-1450, to:-732,  ring:oval(35.5033, 32.5044, 0.0012, 0.0009)},
  {cls:"town",   from:-330,  to:-63,   ring:oval(35.5045, 32.5078, 0.0020, 0.0012)},
  {cls:"town",   from:-63,   to:324,   ring:oval(35.5020, 32.5025, 0.0050, 0.0040)},
  {cls:"walled", from:324,   to:749,   ring:oval(35.5020, 32.5025, 0.0065, 0.0050)},
  {cls:"town",   from:749,   to:1949,  ring:oval(35.5025, 32.4985, 0.0025, 0.0018)},
  {cls:"sprawl", from:1949,  to:2027,  ring:oval(35.4960, 32.4960, 0.0110, 0.0070)}
];

const NAMES = [
  {form:"Beth-shean (Egyptian Bt-šꜣr)", lang:"Egyptian", when:"From the 15th c. BCE",
   anchor:"In Thutmose III's list of towns at Karnak (no. 110) and on the stelae of Seti I found on the mound (see the Egyptian rule card). Transliteration to check against an edition; Commons has a CC0 detail of the name on Seti's first stela.",
   note:"Egyptian writes l and r alike, so the -r stands for the -n of the Hebrew."},
  {form:"bît-sa-a-ni Bêtsâni", lang:"Akkadian (Amarna letters)", when:"14th c. BCE",
   quote:"ma-ṣar-tú i-na bît-sa-a-ni", trans:"the garrison in Beth-shean", where:"EA 289:20 (Knudtzon 1915, p. 874)"},
  {form:"בֵּית שְׁאָן Beth-shean", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he",
   quote:"וְלֹא־הוֹרִישׁ מְנַשֶּׁה אֶת־בֵּית־שְׁאָן", trans:"Manasseh did not dispossess Beth-shean", where:"Judges 1:27",
   note:"Also spelled בֵּית שָׁן, Beth-shan (1 Samuel 31:10)."},
  {form:"Σκυθόπολις Scythopolis", lang:"Greek", when:"From the 3rd c. BCE",
   quote:"τὴν Σκυθῶν πόλιν προσαγορευομένην", trans:"the so-called city of the Scythians", where:"Polybius 5.70.4, of the year 218 BCE (two words; Josephus writes Σκυθόπολις as one)"},
  {form:"Nysa", lang:"Greek and Latin", when:"Hellenistic and Roman",
   quote:"Scythopolim, antea Nysam", trans:"Scythopolis, formerly Nysa", where:"Pliny, Natural History 5.74",
   note:"Named for Nysa, the nurse of Dionysus, who by the city's legend was buried here."},
  {form:"בית שאן Beit Shean", lang:"Hebrew (Rabbinic)", when:"Late Roman and Byzantine", rtl:"he",
   quote:"הפירות הללו אסורין בבית שאן בשביעית", trans:"these fruits are forbidden in Beth Shean in the Seventh Year", where:"The Rehov inscription, its opening words (6th–7th c.; see the Byzantine card)"},
  {form:"بيسان Baysān", lang:"Arabic", when:"From the 7th c.", rtl:"ar",
   quote:"بَيْسان على النهر كثيرة النخيل", trans:"Baysān is on the river, with many palms", where:"al-Muqaddasī (985), ed. de Goeje, p. 162",
   note:"The old Semitic name, not the Greek one, lived on in Arabic. Western travellers wrote Bysan, Beisan, Bisan."},
  {form:"בית שאן Beit She'an", lang:"Hebrew", when:"From 1949",
   anchor:"The Israeli town's official name (Bet She'an), taken from the Bible (general knowledge)."}
];
const NAME_MORE = [
  "The Semitic name survived the Greek one: Scythopolis was used for a thousand years, but the people of the land went on saying Beth-shean, and Arabic Baysān continues it.",
  "Rabbinic texts also call the city בישן and ‘Beth Shean’ in Aramaic forms (to cite)."
];
const NAME_ALT = "What ‘Beth-shean’ means is uncertain: ‘house of Shan’ (a god's name?) or ‘house of quiet’ have been proposed (to cite). Why the Greeks called it ‘city of the Scythians’ is also uncertain (see the Hellenistic card).";

ATLAS.addCity({
  id: "beth-shean", name: "Beth-Shean", title: "Beth-Shean, Scythopolis and Baysān through time",
  tri: [{t:"בית שאן", lang:"he"}, {t:"بيسان", lang:"ar"}, {t:"Beth-Shean · Scythopolis · Baysān"}],
  center: [35.5010, 32.5020], zoom: 14.6, start: 0.2,
  labelAt: [35.4960, 32.5080], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Beth-shean · Scythopolis · Nysa · Baysān · Beisan · Beit She'an"
});
})();
