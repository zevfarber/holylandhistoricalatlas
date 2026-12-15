// Peoples of the land: the third axis of the atlas. Started 14 Dec 2026, as its own page (not on the map yet).
// First round: the method, worked through on three peoples from different eras, so Zev can react to the shape.
//
// Same rules as the cities and the borders:
//   status "anchor"    = a primary source says it (quote + translation, or image).
//   status "consensus" = scholarly consensus, anchor to come.   status "general" = after 1900, general knowledge, anchor to come.
//   status "ancient"   = a figure given by an ancient writer: evidence, not an estimate (ancient numbers are often round or inflated).
//   anchor.check: absent = seen in the edition named; other text = what has not been seen yet. Nothing here is quoted from memory.
//   Dates are rounded ("c.") unless an anchor fixes them.
//
// presence: [year, level] keyframes. The level (0–1) is how clearly the sources show this people as a distinct group
//   in the land at that time. It is NOT their number (numbers are in "population"). A slope is a tapering, not a date.
// nameLives: after the people fades, the NAME can live on (as a place or a label for someone else). Drawn as a dotted line.
// phases: the names the band carries over time (one people can change name).
// events: kind "arrive" | "event" | "removal" (a removal stop on the main map; "map" gives its id there) | "outside" (happened outside the land).
// places: snapshots of where they lived, each with soft areas (rings of [lon, lat]) and towns.
window.PEOPLES = [

/* ======================================================================= */
{ id:"philistines", name:"Philistines", era:"Ancient", color:"#8a6fa8",
  lede:"Newcomers from the Aegean world who settled the southern coast early in the 12th century BCE, became five city-kingdoms, and faded into the coastal population after Babylon's conquest. Their name outlived them: Philistia became Palaistinē, Palestine.",
  domain:[-1300, 0],
  presence:[[-1200,0],[-1150,1],[-850,0.95],[-700,0.85],[-604,0.8],[-560,0.45],[-430,0.3],[-330,0.08],[-280,0]],
  nameLives:{ from:-330, to:0, label:"the name lives on as Philistia → Palaistinē (see the Names page)" },
  phases:[{from:-1180, to:-300, label:"Peleset · Pelishtim · Palastu"}],
  ending:{ type:"merged", label:"Merged into the coastal population; the name survived as a place-name" },

  q:{
    came:{ status:"anchor",
      text:"Early in the 12th century BCE (c. 1175 BCE, rounded). Ramesses III of Egypt, in his eighth year, lists the Peleset among the peoples of the sea who came against Egypt. Excavations at Ashkelon, Ashdod, Ekron and Gath show a new, Aegean-style pottery, cooking and building in the same decades. Where exactly they came from (Crete, Cyprus, the Aegean, western Anatolia) is still argued.",
      anchors:[
        { orig:"(The Egyptian text is not quoted here.)",
          trans:"“Their confederation was the Peleset, Theker, Shekelesh, Denye(n), and Weshesh, lands united. They laid their hands upon the lands to the (very) circuit of the earth…”",
          where:"Medinet Habu, Year 8 inscription of Ramesses III (Medinet Habu I, pl. 46, lines 16–18). Translation W. F. Edgerton and J. A. Wilson, Historical Records of Ramses III (Chicago 1936), p. 53" },
        { orig:"“…the early Iron Age population was genetically distinct due to a European-related admixture.”",
          trans:"Ancient DNA from Ashkelon: infants buried in the 12th century BCE carry ancestry from the west that the Bronze Age people of the city did not have.",
          where:"M. Feldman et al., “Ancient DNA sheds light on the genetic origins of early Iron Age Philistines”, Science Advances 5/7 (2019), eaax0061 (abstract)",
          kind:"science" }
      ] },

    names:{
      own:{ status:"none", text:"No name for themselves as one people survives. Their one long inscription names a king and a city, not a nation: “ruler of Ekron”. They may have thought of themselves first as people of their city." ,
        anchors:[
          { orig:"bt·bn·ʾkyš·bn·pdy·bn·ysd·bn·ʾdʾ·bn·yʿr·šr ʿqrn",
            trans:"“The temple which Achish son of Padi, son of Yasid, son of Ada, son of Yaʿir, ruler of Ekron, built…”",
            where:"Royal dedicatory inscription from Ekron (Tel Miqne), first half of the 7th century BCE, Israel Museum IAA 1997-2912. Reading of S. Gitin, T. Dothan and J. Naveh, IEJ 47 (1997)",
            check:"seen in a reproduction of the edition, not yet in IEJ 47 itself" }
        ] },
      others:[
        { n:"Peleset", orig:"(Egyptian)", by:"Egypt (Ramesses III)", status:"anchor", see:"came" },
        { n:"Pelishtim", orig:"פְלִשְׁתִּים", by:"the Bible", status:"anchor",
          anchor:{ orig:"וְאֵלֶּה טְחֹרֵי הַזָּהָב אֲשֶׁר הֵשִׁיבוּ פְלִשְׁתִּים אָשָׁם לַיהֹוָה לְאַשְׁדּוֹד אֶחָד לְעַזָּה אֶחָד לְאַשְׁקְלוֹן אֶחָד לְגַת אֶחָד לְעֶקְרוֹן אֶחָד", trans:"“And these are the golden emerods which the Philistines returned for a guilt-offering unto the LORD: for Ashdod one, for Gaza one, for Ashkelon one, for Gath one, for Ekron one.”", where:"1 Samuel 6:17. Hebrew (Miqra according to the Masorah) and JPS 1917, via Sefaria" } },
        { n:"Palastu / Pilistu", orig:"KUR.pa-la-as-tú", by:"Assyrian kings", status:"anchor",
          anchor:{ orig:"KUR.pa-la-as-tú", trans:"“…Tyre, Sidon, (Bīt-)Ḫumri (Israel), Edom, (and) Philistia (Palastu), as far as the Great Sea of the Setting Sun.”",
            where:"Calah (Nimrud) slab of Adad-nirari III, lines 12–13, c. 800 BCE. RIMA 3 A.0.104.8 (Grayson)" } },
        { n:"Ashdodites, Ekronites… (by city)", orig:"אַשְׁדּוֹדִים", by:"Assyria and the Bible, often", status:"anchor",
          anchor:{ orig:"וְהָעַרְבִים וְהָעַמֹּנִים וְהָאַשְׁדּוֹדִים", trans:"“…and the Arabians, and the Ammonites, and the Ashdodites…”", where:"Nehemiah 4:1 (4:7 in English Bibles). JPS 1917" } },
        { n:"allophyloi, “the other tribes”", orig:"ἀλλόφυλοι", by:"the Greek Bible (Septuagint), for the Philistines", status:"consensus" }
      ] },

    where:{ status:"anchor",
      text:"The southern coastal plain: the five cities of Gaza, Ashkelon, Ashdod, Ekron (Tel Miqne) and Gath (Tell es-Safi), with their villages, reaching up into the low hills (the Shephelah), where the border with Judah moved with each war. Gath was destroyed c. 830 BCE and Ekron grew into a great olive-oil town under Assyria." },

    population:[
      { y:-750, label:"c. 750 BCE", value:"about 36,000 in Philistia, and 11,250 in the Gaza region",
        status:"estimate", how:"Counted from the built-up area of known sites (Philistia: 47 sites, about 140 hectares) times a fixed number of people per hectare.",
        source:"M. Broshi and I. Finkelstein, “The Population of Palestine in Iron Age II”, BASOR 287 (1992), Table 1, p. 54",
        range:"One estimate so far; its method gives no range. A second estimate is still to find.", check:"numbers read from a scan with poor text; check against the article" }
    ],

    ending:{ status:"consensus",
      text:"No single end. Three things happened over about four centuries. (1) Mixing began at once: the western DNA of the first generations at Ashkelon can no longer be detected two centuries later. (2) Their way of life drew close to their neighbours' during the Iron Age (they wrote in a Phoenician-like script; their gods had local names), though Assyria still named them as a land. (3) Babylon destroyed Ashkelon in 604 BCE and carried off its king and people, and the Philistine cities never rose again as kingdoms. A last glimpse c. 430 BCE: children in Judah speaking “the speech of Ashdod”. After that the people are gone from our sources; the name stays on the land.",
      anchors:[
        { orig:"“…within no more than two centuries, this genetic footprint introduced during the early Iron Age is no longer detectable…”",
          trans:"The newcomers married into the local population within a few generations.",
          where:"Feldman et al., Science Advances 5/7 (2019), discussion", kind:"science" },
        { orig:"a-na (āl)iš?-qi?-il-lu-nu illik-ma … iṣ-ṣa-bat-su / šarra-šú ik-ta-šad … / āla ana tili u kar-me ut-tir",
          trans:"“He marched to the city of Askelon and captured it in the month of Kislev. He captured its king and plundered it … He turned the city into a mound and heaps of ruins.” (604 BCE; the city's name is read with question marks.)",
          where:"Babylonian Chronicle (BM 21946), obverse 18–20. Wiseman (1956), pp. 68–69" },
        { orig:"וּבְנֵיהֶם חֲצִי מְדַבֵּר אַשְׁדּוֹדִית",
          trans:"“…and their children spoke half in the speech of Ashdod.”",
          where:"Nehemiah 13:24 (c. 430 BCE). JPS 1917" }
      ],
      views:[
        { who:"Some archaeologists", says:"The Philistines were largely absorbed into the culture around them during the Iron Age (“acculturation”); the later “Philistines” are as much a political as an ethnic label.", status:"to quote" },
        { who:"Others", says:"They kept clear markers (for example, not circumcising, which the Bible stresses) until the Babylonian conquest, so the real break is 604 BCE.", status:"to quote" }
      ] }
  },

  events:[
    { y:-1175, label:"Peleset against Egypt", kind:"arrive", status:"anchor", text:"Ramesses III, year 8: the Peleset among the peoples of the sea." },
    { y:-830, label:"Gath destroyed", kind:"event", status:"consensus", text:"Gath (Tell es-Safi) destroyed, most likely by Hazael of Aram-Damascus (2 Kings 12:18; 12:17 in English Bibles)." },
    { y:-734, label:"Assyrian vassals", kind:"event", status:"anchor", text:"Tiglath-pileser III makes the Philistine kings tribute-payers. Shown on the main map (Assyria, 732 BCE)." },
    { y:-675, label:"Ekron inscription", kind:"event", status:"anchor", text:"Achish of Ekron dedicates a temple; the only long Philistine text, in a Phoenician-like dialect." },
    { y:-604, label:"Ashkelon destroyed; king and people carried off", kind:"event", status:"anchor", text:"Nebuchadnezzar II takes Ashkelon. On the main map as a city stop of Ashkelon. Captives taken in a conquest go on the event's card, not a removal stop of their own (Zev's rule of 13 Dec)." },
    { y:-430, label:"“the speech of Ashdod”", kind:"event", status:"anchor", text:"Nehemiah 13:24: the last sign of a living Philistine-city speech." }
  ],

  places:[
    { label:"c. 1150 BCE", y:-1150, status:"consensus", note:"The first settlements: the five cities and their villages on the coastal plain.",
      areas:[[[34.25,31.27],[34.42,31.22],[34.62,31.38],[34.82,31.58],[34.98,31.75],[34.92,31.92],[34.72,31.92],[34.52,31.72],[34.33,31.5]]],
      towns:[["Gaza",[34.462,31.504]],["Ashkelon",[34.546,31.664]],["Ashdod",[34.697,31.755]],["Ekron",[34.851,31.778]],["Gath",[34.848,31.700]]] },
    { label:"c. 700 BCE", y:-700, status:"anchor", note:"Assyrian vassal kingdoms. Gath is gone; Ekron is at its largest; after 701 BCE they receive Judah's lowland towns.",
      areas:[[[34.27,31.27],[34.43,31.23],[34.62,31.4],[34.86,31.62],[34.98,31.78],[34.85,31.9],[34.68,31.88],[34.5,31.7],[34.34,31.5]]],
      towns:[["Gaza",[34.462,31.504]],["Ashkelon",[34.546,31.664]],["Ashdod",[34.697,31.755]],["Ekron",[34.851,31.778]]] },
    { label:"c. 430 BCE", y:-430, status:"anchor", note:"Only “Ashdodites” remain as a named group, around Ashdod (Nehemiah). The coast is ruled by Persia, with Phoenician and Arab towns.",
      faint:true,
      areas:[[[34.55,31.62],[34.68,31.62],[34.8,31.75],[34.78,31.85],[34.66,31.85],[34.58,31.75]]],
      towns:[["Ashdod",[34.697,31.755]]] }
  ],

  related:[
    { t:"Names page: Philistia → Palaistinē → Palestine", href:"../names/" },
    { t:"Main map: Ashkelon, 604 BCE", href:"../merged/#bab586/ashkelon" }
  ],
  todo:[
    "Babylonian ration tablets naming people of Ashkelon in Babylon (Weidner 1939): read and quote.",
    "A second population estimate (e.g. from the Ashkelon or Ekron excavators), to give a range.",
    "Quote the two scholarly views on acculturation in their authors' own words.",
    "The Egyptian text of Medinet Habu pl. 46 (only the translation is given)."
  ] },

/* ======================================================================= */
{ id:"edomites", name:"Edomites → Idumeans", era:"Ancient", color:"#a8743f",
  lede:"One people under two names. Herders and then a kingdom south-east of the Dead Sea (Edom); after Judah fell they moved into the southern hills, which the Greeks called Idumea. Joined to the Jews under the Hasmoneans, by force or by choice depending on the source, they fought for Jerusalem in 66–70 CE and then disappear as a group.",
  domain:[-1300, 300],
  presence:[[-1260,0],[-1210,0.35],[-950,0.45],[-800,0.9],[-600,1],[-552,0.9],[-450,0.85],[-112,0.75],[-40,0.55],[66,0.5],[70,0.3],[130,0.08],[200,0]],
  nameLives:{ from:130, to:300, label:"Idumea lives on as a district name; in rabbinic writing “Edom” becomes a name for Rome" },
  phases:[{from:-1240, to:-520, label:"Edom"},{from:-520, to:130, label:"Idumea"}],
  ending:{ type:"merged", label:"Merged: in the west into the Jews, in the east into Arab and Nabataean peoples" },

  q:{
    came:{ status:"anchor",
      text:"Not a people who came from elsewhere in our sources. The earliest mention is Egyptian, c. 1200 BCE: “Shasu clans of Edom”, herders allowed into Egypt with their animals in a dry year. A kingdom of Edom is named by Assyria from c. 800 BCE. Their westward move into the southern hills of Judah came gradually, in the 7th–5th centuries BCE.",
      anchors:[
        { orig:"(The Egyptian text is not quoted here.)",
          trans:"“We have finished allowing the Shasu clans of Edom to pass through the fortress of Merneptah-Hetep-her-Maat … which is in Tjeku, to the pools of the House of Atum … to keep them and their herds alive…”",
          where:"Papyrus Anastasi VI (British Museum), letter of the scribe Inena, year 8 of Merneptah or Seti II, c. 1200 BCE. Translation Marc Brose (2018, CC BY-SA 4.0), via intertextual.bible" }
      ] },

    names:{
      own:{ status:"thin", text:"Their own writing rarely names their people. A 7th-century seal impression from Umm el-Biyara (near Petra) is read “(Belonging to) Qaus-gabar, king of Edom”, so the kings, at least, called their land Edom. Their god Qos (Qaus) is the surest mark of them: names built on Qos run from Edom in the 7th century BCE to Idumea in Herod's time.",
        anchors:[
          { orig:"(The seal's letters are not quoted here.)", trans:"“(Belonging to) Qaus-gabar, king of Edom.”",
            where:"Seal impression from Umm el-Biyara, 7th century BCE. Reading as given by B. L. Crowell, Edom at the Edge of Empire (SBL 2021), pp. 143–144",
            check:"seen only as a quotation of Crowell; the letters and how much is restored still to check" }
        ] },
      others:[
        { n:"Shasu of Edom", orig:"(Egyptian)", by:"Egypt", status:"anchor", see:"came" },
        { n:"Edom, “sons of Esau”", orig:"אֱדוֹם · בְּנֵי עֵשָׂו", by:"the Bible", status:"anchor",
          anchor:{ orig:"וַיָּשֶׂם בֶּאֱדוֹם נְצִבִים בְּכׇל־אֱדוֹם שָׂם נְצִבִים וַיְהִי כׇל־אֱדוֹם עֲבָדִים לְדָוִד", trans:"“And he put garrisons in Edom; throughout all Edom put he garrisons, and all the Edomites became servants to David.”", where:"2 Samuel 8:14. Hebrew (Miqra according to the Masorah) and JPS 1917, via Sefaria" } },
        { n:"Udumu", orig:"KUR.ú-du-mu", by:"Assyrian kings", status:"anchor",
          anchor:{ orig:"msa-ni-pu URU.É-am-ma-na-a-a msa-la-ma-nu KUR.ma-ʾa-ba-a-a … mqa-uš-ma-la-ka KUR.ú-du-mu-a-a", trans:"“Sanīpu of the land Bīt-Ammon, Salāmānu of the land Moab, … Qauš-malaka of the land Edom”, among the tribute-payers.", where:"Tiglath-pileser III 47, rev. 10′–11′ (RINAP 1)" } },
        { n:"Idumeans (Idoumaioi)", orig:"Ἰδουμαῖοι", by:"Greek writers, from c. 300 BCE", status:"anchor",
          anchor:{ orig:"κεῖται γὰρ κατὰ μέσην τὴν σατραπείαν τῆς Ἰδουμαίας", trans:"“(The lake) lies along the middle of the satrapy of Idumaea.”", where:"Diodorus of Sicily 19.98.1 (events of 312 BCE). Geer, Loeb vol. X, p. 99" } },
        { n:"“half-Jew”", orig:"(Greek not quoted here)", by:"Antigonus, the last Hasmonean king, of Herod", status:"anchor",
          anchor:{ orig:"(The Greek text is not quoted here.)", trans:"Antigonus said the Romans “would not do justly, if they gave the kingdom to Herod, who was no more than a private man, and an Idumean, i.e. a half Jew”.", where:"Josephus, Jewish Antiquities 14.403; translation Whiston", check:"Greek text still to quote from an edition" } }
      ] },

    where:{ status:"anchor",
      text:"First the highlands east of the Arava, south of the Dead Sea, with the copper mines of the Arava and a capital at Bozrah (Buseirah). From the 7th–6th centuries BCE also, and then mainly, the southern hills of Judah: Hebron, Maresha, Adora, down to Beersheba and Arad. By the 4th century BCE that area is the Persian district of Idumea; old Edom east of the Arava passes to Arab tribes and then to the Nabataeans." },

    population:[
      { y:-350, label:"4th century BCE", value:"No estimate found yet",
        status:"none", how:"Some 1,500 or more Aramaic tax receipts (ostraca) from Idumea list hundreds of personal names, mixed Edomite (with Qos), Arab, Jewish and Phoenician. They show who lived there, not how many.",
        source:"Ostraca published by I. Ephʿal and J. Naveh (1996), A. Lemaire, B. Porten and A. Yardeni (to read)" },
      { y:68, label:"68 CE", value:"20,000 armed men came to Jerusalem; 25,000 later faced Simon bar Giora",
        status:"ancient", how:"Figures given by Josephus for fighting men, not a count of the people. Ancient numbers like these are often round or inflated.",
        source:"Josephus, Jewish War, book 4, ch. 4.2 and ch. 9.5 (Whiston's chapters)" }
    ],

    ending:{ status:"anchor",
      text:"A long merging, with one hard moment. In the east, Edom's kingdom ended under Babylon (Nabonidus' campaign, c. 552 BCE) and its land went to Arabs and Nabataeans. In the west, John Hyrcanus conquered Idumea c. 112 BCE and the Idumeans became Jews; the ancient sources disagree whether by force or by their own choice (all three are on the main map's stop). Herod, an Idumean, was a king of the Jews, yet still a “half-Jew” to his rival. In 66–70 CE the Idumeans fought for Jerusalem as “their metropolis”; Vespasian's army killed, captured and drove out the people of two Idumean villages in 68 CE. After 70 CE no Idumean group appears again.",
      anchors:[
        { orig:"Ναβαταῖοι δʼ εἰσὶν οἱ Ἰδουμαῖοι, κατὰ στάσιν δʼ ἐκπεσόντες ἐκεῖθεν προσεχώρησαν τοῖς Ἰουδαίοις καὶ τῶν νομίμων τῶν αὐτῶν ἐκείνοις ἐκοινώνησαν",
          trans:"“The Idumaeans are Nabataeans. When driven from their country by sedition, they passed over to the Jews, and adopted their customs.”",
          where:"Strabo (Greek geographer, c. 20 CE), Geography 16.2.34; translation Hamilton and Falconer" },
        { orig:"ἐπέτρεψεν αὐτοῖς μένειν ἐν τῇ χώρᾳ, εἰ περιτέμνοιντο τὰ αἰδοῖα καὶ τοῖς Ἰουδαίων νόμοις χρήσασθαι θέλοιεν",
          trans:"Hyrcanus “permitted them to stay in that country, if they would circumcise their genitals, and make use of the laws of the Jews”.",
          where:"Josephus, Jewish Antiquities 13.257; translation Whiston" },
        { orig:"(The Greek text is not quoted here.)",
          trans:"The Idumeans “caught up their arms, in order to maintain the liberty of their metropolis. And twenty thousand of them were put into battle array, and came to Jerusalem.”",
          where:"Josephus, Jewish War, book 4, ch. 4.2 (67/68 CE); translation Whiston", check:"Greek text still to quote" },
        { orig:"(The Greek text is not quoted here.)",
          trans:"Seizing “two villages, which were in the very midst of Idumea, Betaris, and Caphartobas, he slew above ten thousand of the people; and carried into captivity above a thousand; and drove away the rest of the multitude”.",
          where:"Josephus, Jewish War, book 4, ch. 8.1 (68 CE); translation Whiston", check:"Greek text still to quote" }
      ],
      views:[
        { who:"Josephus, Antiquities", says:"Allowed to stay if they took up circumcision and the Jews' laws; they accepted out of love for their land.", status:"anchor" },
        { who:"Ptolemy (quoted by Ammonius)", says:"“Compelled to be circumcised … were called Jews.”", status:"anchor" },
        { who:"Strabo", says:"They “passed over to the Jews” of their own accord.", status:"anchor" }
      ] }
  },

  events:[
    { y:-1200, label:"“Shasu clans of Edom”", kind:"arrive", status:"anchor", text:"Papyrus Anastasi VI: Edomite herders let into Egypt's delta with their flocks." },
    { y:-800, label:"Edom named by Assyria", kind:"event", status:"anchor", text:"Adad-nirari III lists Edom (Udumu) among the western lands." },
    { y:-552, label:"Babylon ends Edom's kingdom", kind:"event", status:"consensus", text:"Nabonidus campaigns in Edom (c. 552 BCE). Edom east of the Arava passes to Arab tribes." },
    { y:-312, label:"“the satrapy of Idumea”", kind:"event", status:"anchor", text:"Diodorus: Idumea is a province reaching the Dead Sea." },
    { y:-112, label:"Hyrcanus: join the Jews or leave", kind:"removal", map:"depIdumea", status:"anchor", text:"Main-map removal stop “John Hyrcanus conquers Idumea” (c. 112 BCE): stay as Jews, or go." },
    { y:-37, label:"Herod, an Idumean, king of Judea", kind:"event", status:"anchor", text:"His rival calls him “a half Jew” (Antiquities 14.403)." },
    { y:68, label:"Idumea in the revolt; villages emptied", kind:"event", status:"anchor", text:"Idumeans fight for Jerusalem (War 4, ch. 4.2); Vespasian kills, enslaves and drives out the people of Betaris and Caphartobas (War 4, ch. 8.1)." }
  ],

  places:[
    { label:"c. 700 BCE", y:-700, status:"anchor", note:"The kingdom of Edom, east of the Arava, capital Bozrah.",
      areas:[[[35.38,31.0],[35.72,31.02],[35.8,30.6],[35.62,30.0],[35.32,29.62],[35.0,29.6],[35.12,30.2],[35.25,30.7]]],
      towns:[["Bozrah (Buseirah)",[35.605,30.735]],["Umm el-Biyara",[35.437,30.325]]] },
    { label:"c. 350 BCE", y:-350, status:"anchor", note:"Idumea: the southern hills, from south of Beth-zur to Beersheba and Arad. Old Edom is now Arab land.",
      areas:[[[34.75,31.62],[35.08,31.6],[35.3,31.55],[35.45,31.4],[35.38,31.12],[35.05,31.12],[34.75,31.3]],[[35.38,31.0],[35.72,31.02],[35.8,30.6],[35.62,30.0],[35.32,29.62],[35.12,30.2],[35.25,30.7]]],
      faintAreas:[1],
      towns:[["Maresha",[34.898,31.594]],["Hebron",[35.099,31.531]],["Beersheba",[34.84,31.245]]] },
    { label:"c. 30 BCE", y:-30, status:"anchor", note:"Idumea is part of Herod's kingdom, its people counted (by some) as Jews.",
      areas:[[[34.75,31.62],[35.08,31.6],[35.3,31.55],[35.45,31.4],[35.38,31.12],[35.05,31.12],[34.75,31.3]]],
      towns:[["Maresha",[34.898,31.594]],["Hebron",[35.099,31.531]],["Adora",[35.012,31.513]],["Betaris (Beth Guvrin)",[34.896,31.609]]] }
  ],

  related:[
    { t:"Main map: John Hyrcanus conquers Idumea (removal stop)", href:"../merged/#depIdumea" }
  ],
  todo:[
    "Arad ostracon 24 (“lest Edom should come there”): check the printed text.",
    "The Umm el-Biyara seal: read the letters and the restorations in an edition.",
    "Is Vespasian's emptying of Betaris and Caphartobas (68 CE) a removal stop of its own? (question for Zev)",
    "Rabbinic “Edom = Rome”: anchor the earliest clear case.",
    "A population estimate for Idumea (archaeological survey of the southern hills)."
  ] },

/* ======================================================================= */
{ id:"moabites", name:"Moabites", era:"Ancient", color:"#9a8a4e",
  lede:"The people of the plateau east of the Dead Sea, one of the few who name themselves in a long text of their own, the Mesha stele. The last dated mention of Moabites as a people so far found is Nehemiah's, in the 5th century BCE; after that they fade without an event. First pass, from sources already on the atlas; more research is under way.",
  domain:[-1300, 400],
  presence:[[-1150,0],[-1000,0.35],[-850,1],[-600,0.9],[-500,0.6],[-430,0.45],[-330,0.12],[-250,0]],
  nameLives:{ from:-250, to:400, label:"“Moabitis” lives on as a district name" },
  phases:[{from:-1000, to:-200, label:"Moab · Ma'ab · Muʾaba"}],
  ending:{ type:"merged", label:"Merged into the peoples around them" },
  q:{
    came:{ status:"consensus",
      text:"Not a people who came from elsewhere in our sources. A kingdom of Moab appears in the 9th century BCE, in its own king's inscription and in the Bible; earlier Egyptian mentions are still to check. Settled villages spread across the plateau in the Iron Age.",
      anchors:[] },
    names:{
      own:{ status:"anchor", text:"Moab (mʾb), in their own language. King Mesha calls himself “king of Moab, the Dibonite”: both a people's name and a town's.",
        anchors:[{ orig:"אנך·משע·בן·כמש[ית]·מלך·מאב·הדיבני", trans:"“I am Mesha, son of Kemosh[-yat], king of Moab, the Dibonite.”", where:"Mesha Stele, line 1 (Louvre AO 5066), c. 840 BCE. Cooke (1903), no. 1. Brackets = restored" }] },
      others:[
        { n:"Moab, Moabites", orig:"מוֹאָב", by:"the Bible", status:"anchor",
          anchor:{ orig:"וַתְּהִי מוֹאָב לְדָוִד לַעֲבָדִים נֹשְׂאֵי מִנְחָה", trans:"“And the Moabites became servants to David, and brought presents.”", where:"2 Samuel 8:2. Hebrew (Miqra according to the Masorah) and JPS 1917, via Sefaria" } },
        { n:"Maʾaba", orig:"KUR.ma-ʾa-ba-a-a", by:"Assyrian kings", status:"anchor",
          anchor:{ orig:"msa-ni-pu URU.É-am-ma-na-a-a msa-la-ma-nu KUR.ma-ʾa-ba-a-a … mqa-uš-ma-la-ka KUR.ú-du-mu-a-a", trans:"“Sanīpu of the land Bīt-Ammon, Salāmānu of the land Moab, … Qauš-malaka of the land Edom”, among the tribute-payers.", where:"Tiglath-pileser III 47, rev. 10′–11′ (RINAP 1)" } }
      ] },
    where:{ status:"anchor",
      text:"The plateau east of the Dead Sea, between the Zered (Wadi al-Hasa) in the south and, after Mesha's wars, north past the Arnon (Wadi al-Mujib) to Medeba. Towns: Dibon, Kerak (Kir-hareseth), Medeba, Ataroth." },
    population:[
      { y:-800, label:"Iron Age", value:"No estimate found yet", status:"none", how:"Surveys of the Kerak plateau counted sites; a population figure from them is still to find.", source:"To research (asked of our researcher)" }
    ],
    ending:{ status:"anchor",
      text:"A fade with no event. Moab stops being a kingdom under Babylon in the 6th century BCE. In the 5th century Moabites are still named as a people, among the foreign wives of Judah's men. That is the last dated mention found so far; how long a Moabite identity lasted after it is not known. In their land, Arabs and then Nabataeans followed. By about 100 CE they were certainly gone: the rabbis of that time debate when they disappeared (see the end-point below).",
      anchors:[
        { orig:"בּוֹ בַיּוֹם בָּא יְהוּדָה גֵּר עַמּוֹנִי … וְכִי עַמּוֹנִים וּמוֹאָבִים בִּמְקוֹמָן הֵן?", trans:"“On that day Judah, an Ammonite convert, came … But are the Ammonites and Moabites still in their own territory?” Used here ONLY as an end-point: the rabbis debate a theory of when these peoples vanished, which shows that by their time no Ammonites or Moabites were around as a people. Their explanation (Sennacherib “mingled all the nations”, c. 700 BCE) is legend, not evidence: it even runs against Nehemiah, who three centuries after Sennacherib still treats Ammonites and Moabites as living peoples.", where:"Mishnah Yadayim 4:4 (compiled c. 200 CE; the debate is set in the time of Rabban Gamaliel and Rabbi Joshua, c. 100 CE). Hebrew: Kehati edition; translation J. Kulp (Mishnah Yadayim, Mishnah Yomit), via Sefaria", kind:"tradition" },
        { orig:"גַּם בַּיָּמִים הָהֵם רָאִיתִי אֶת־הַיְּהוּדִים הֹשִׁיבוּ נָשִׁים אַשְׁדֳּדִיּוֹת עַמֳּנִיּוֹת מוֹאֲבִיּוֹת", trans:"“In those days also saw I the Jews that had married women of Ashdod, of Ammon, and of Moab.”", where:"Nehemiah 13:23 (c. 430 BCE). Hebrew (Miqra according to the Masorah, qere) and JPS 1917, via Sefaria" },
      ],
      views:[] }
  },
  events:[
    { y:-840, label:"Mesha's stele", kind:"event", status:"anchor", text:"Mesha, king of Moab, tells his wars with Israel in his own words." },
    { y:-734, label:"Assyrian tribute", kind:"event", status:"anchor", text:"Salamanu of Moab pays tribute to Tiglath-pileser III." },
    { y:-430, label:"Moabite wives", kind:"event", status:"anchor", text:"Nehemiah 13:23 still names Moabites as a people." },
    { y:100, label:"Gone by now (end-point)", kind:"event", status:"anchor", text:"By the time of Rabban Gamaliel (c. 100 CE) the rabbis debate when Ammonites and Moabites disappeared (Mishnah Yadayim 4:4): no later than this, they were not around as peoples. The passage's own explanation is legend." }
  ],
  places:[
    { label:"c. 840 BCE", y:-840, status:"anchor", note:"Mesha's Moab, from the Zered north past the Arnon to Medeba.",
      areas:[[[35.55,31.76],[35.95,31.8],[36.12,31.5],[36.02,31.0],[35.62,31.02],[35.52,31.3]]],
      towns:[["Dibon",[35.776,31.499]],["Kerak",[35.702,31.181]],["Medeba",[35.794,31.717]]] }
  ],
  related:[{ t:"Main map: Moab in the Iron Age", href:"../merged/#iron" }],
  todo:["Egyptian mentions of Moab before Mesha (Ramesses II): check.","Josephus on Nebuchadnezzar subduing Moab (Antiquities 10.181–182): quote.","A population estimate from the Kerak plateau survey.","When Moabitis stops being used as a district name."] },

/* ======================================================================= */
{ id:"ammonites", name:"Ammonites", era:"Ancient", color:"#7f8a5a",
  lede:"The people of Rabbah, today's Amman, at the desert's edge. A kingdom under Assyria and Babylon; in Nehemiah's day Tobiah \u201cthe Ammonite\u201d; in Greek times the district keeps the name, Ammanitis. Like the Moabites they fade out without an event. First pass, from sources already on the atlas; more research is under way.",
  domain:[-1100, 400],
  presence:[[-1050,0],[-950,0.4],[-853,0.9],[-734,1],[-580,0.85],[-445,0.7],[-330,0.3],[-200,0.08],[-150,0]],
  nameLives:{ from:-150, to:400, label:"Ammon lives on in Amman's name; Philadelphia is the city's Greek name" },
  phases:[{from:-950, to:-300, label:"bn ʿmn · Bīt-Ammon"},{from:-300, to:-150, label:"Ammanitis"}],
  ending:{ type:"merged", label:"Merged into the peoples around them" },
  q:{
    came:{ status:"consensus",
      text:"Not a people who came from elsewhere in our sources. Ammon first appears as a kingdom fighting Assyria in 853 BCE; the Bible places it earlier, in the time of Saul and David.",
      anchors:[{ orig:"šá ᵐba-aʾ-sa DUMU ru-ḫu-bi KUR.a-ma-na-a-a", trans:"“…troops of Baʾsa of Bīt-Ruḫubi, of the land Ammon.”", where:"Kurkh Monolith of Shalmaneser III, col. ii 94–95, 853 BCE. RIMA 3 A.0.102.2 (Grayson)" }] },
    names:{
      own:{ status:"consensus", text:"“The sons of Ammon” (bn ʿmn), on their own seals and inscriptions. The texts are still to be quoted here.", anchors:[] },
      others:[
        { n:"the sons of Ammon", orig:"בְּנֵי עַמּוֹן", by:"the Bible", status:"anchor",
          anchor:{ orig:"וְטֹבִיָּה הָעֶבֶד הָעַמּוֹנִי וְגֶשֶׁם הָעַרְבִי", trans:"“…Tobiah the servant, the Ammonite, and Geshem the Arabian.”", where:"Nehemiah 2:19. JPS 1917" } },
        { n:"Bīt-Ammon", orig:"URU.É-am-ma-na-a-a", by:"Assyrian kings", status:"anchor",
          anchor:{ orig:"msa-ni-pu URU.É-am-ma-na-a-a msa-la-ma-nu KUR.ma-ʾa-ba-a-a … mqa-uš-ma-la-ka KUR.ú-du-mu-a-a", trans:"“Sanīpu of the land Bīt-Ammon, Salāmānu of the land Moab, … Qauš-malaka of the land Edom”, among the tribute-payers.", where:"Tiglath-pileser III 47, rev. 10′–11′ (RINAP 1)" } },
        { n:"Ammanitis", orig:"Ἀμμανῖτις", by:"Greek documents", status:"anchor",
          anchor:{ orig:"ἐν Βίρται τῆς Ἀμμανίτιδος … τῶν Τουβίου ἱππέων κληροῦχος", trans:"“at Birta of the Ammanitis … a cleruch of Toubias' cavalry” (259 BCE) (translation by our researcher)", where:"Zenon archive: P.Cair.Zen. 1 59003, line 13" } }
      ] },
    where:{ status:"anchor",
      text:"Rabbah (Amman) and the upper Jabbok valley, at the edge of the desert. In Persian and Greek times the Tobiad family's estate west of Amman, with its fortress at ʿIraq al-Amir." },
    population:[
      { y:-700, label:"Iron Age", value:"No estimate found yet", status:"none", how:"", source:"To research (asked of our researcher)" }
    ],
    ending:{ status:"anchor",
      text:"No end event. The kingdom passes under Babylon; Tobiah “the Ammonite” is a power in Nehemiah's day, and his family still holds the Ammanitis under the Ptolemies, though by then “Ammanitis” is the name of a district, not proof of an Ammonite people. The last dated mention of Ammonites as a people found so far is Nehemiah's. The city becomes Greek Philadelphia, but the old name survives: Amman. By about 100 CE they were certainly gone: the rabbis of that time debate when they disappeared (see the end-point below).",
      anchors:[
        { orig:"בּוֹ בַיּוֹם בָּא יְהוּדָה גֵּר עַמּוֹנִי … וְכִי עַמּוֹנִים וּמוֹאָבִים בִּמְקוֹמָן הֵן?", trans:"“On that day Judah, an Ammonite convert, came … But are the Ammonites and Moabites still in their own territory?” Used here ONLY as an end-point: the rabbis debate a theory of when these peoples vanished, which shows that by their time no Ammonites or Moabites were around as a people. Their explanation (Sennacherib “mingled all the nations”, c. 700 BCE) is legend, not evidence: it even runs against Nehemiah, who three centuries after Sennacherib still treats Ammonites and Moabites as living peoples.", where:"Mishnah Yadayim 4:4 (compiled c. 200 CE; the debate is set in the time of Rabban Gamaliel and Rabbi Joshua, c. 100 CE). Hebrew: Kehati edition; translation J. Kulp (Mishnah Yadayim, Mishnah Yomit), via Sefaria", kind:"tradition" },
        { orig:"גַּם בַּיָּמִים הָהֵם רָאִיתִי אֶת־הַיְּהוּדִים הֹשִׁיבוּ נָשִׁים אַשְׁדֳּדִיּוֹת עַמֳּנִיּוֹת מוֹאֲבִיּוֹת", trans:"“In those days also saw I the Jews that had married women of Ashdod, of Ammon, and of Moab.”", where:"Nehemiah 13:23 (c. 430 BCE). Hebrew (Miqra according to the Masorah, qere) and JPS 1917, via Sefaria" }
      ],
      views:[] }
  },
  events:[
    { y:-853, label:"Ammon against Assyria", kind:"event", status:"anchor", text:"Shalmaneser III's Kurkh Monolith: troops of Ammon at Qarqar." },
    { y:-734, label:"Assyrian tribute", kind:"event", status:"anchor", text:"Sanipu of Bit-Ammon pays tribute to Tiglath-pileser III." },
    { y:-445, label:"Tobiah the Ammonite", kind:"event", status:"anchor", text:"Nehemiah's rival (Nehemiah 2:19)." },
    { y:-259, label:"Ammanitis under the Ptolemies", kind:"event", status:"anchor", text:"Zenon papyri: Toubias' cavalry settlers in the Ammanitis." },
    { y:100, label:"Gone by now (end-point)", kind:"event", status:"anchor", text:"By the time of Rabban Gamaliel (c. 100 CE) the rabbis debate when Ammonites and Moabites disappeared (Mishnah Yadayim 4:4): no later than this, they were not around as peoples. The passage's own explanation is legend." }
  ],
  places:[
    { label:"c. 734 BCE", y:-734, status:"anchor", note:"The kingdom around Rabbah (Amman).",
      areas:[[[35.75,32.18],[36.1,32.22],[36.22,31.95],[36.05,31.76],[35.78,31.8]]],
      towns:[["Rabbah (Amman)",[35.934,31.954]]] },
    { label:"c. 259 BCE", y:-259, status:"anchor", note:"The Ammanitis: the Tobiad estate, with Birta (likely ʿIraq al-Amir) and Rabbath-Ammon, soon Philadelphia.",
      areas:[[[35.68,32.1],[36.05,32.15],[36.15,31.9],[35.95,31.78],[35.7,31.82]]],
      towns:[["Philadelphia (Amman)",[35.934,31.954]],["ʿIraq al-Amir",[35.752,31.913]]] }
  ],
  related:[{ t:"Main map: Ammon in the Iron Age", href:"../merged/#iron" }],
  todo:["The last dated mention of Ammonites as a people after Nehemiah (e.g. 1 Maccabees 5:6, if it counts as evidence for its own time).","Their own name on Ammonite seals and the Tell Siran bottle: quote from an edition.","1 Maccabees 5:6–8 (Judas against the sons of Ammon): quote.","Justin Martyr, Dialogue 119, on Ammonites in his own day: check.","A population estimate."] },

/* ======================================================================= */
{ id:"phoenicians", name:"Phoenicians (Coastal Canaanites)", era:"Ancient", color:"#7d6f9a",
  lede:"The port peoples of Tyre and Sidon, who also lived along the coast of this land: at Akhziv and Akko in the Iron Age, and from Dor to Jaffa when the Persian king gave that coast to Sidon. “Phoenicians” is the Greeks' word for them; in their own writing they are Sidonians and Tyrians, and the Bible calls them the same. Whether they were a people apart, or the coastal part of one continuous Canaanite population that Greek traders gave a name of its own, is an open question shown here as such. This entry will become part of a single Canaanite line once that is researched. First pass, from sources already on the atlas; more research is under way.",
  domain:[-1200, 400],
  presence:[[-1150,0],[-1000,0.45],[-800,0.8],[-450,1],[-250,0.75],[-50,0.35],[150,0.1],[250,0]],
  nameLives:{ from:250, to:400, label:"“Phoenice” lives on as a Roman province name" },
  phases:[{from:-1100, to:-330, label:"Sidonians · Tyrians"},{from:-330, to:150, label:"Phoinikes"}],
  ending:{ type:"merged", label:"Merged into the Greek-speaking city populations" },
  q:{
    came:{ status:"consensus",
      text:"Native to the coast north of the land; in the land itself their towns and trade spread south along the coast from the Iron Age (Akhziv, Akko, Dor), and most of all in the Persian period (5th–4th centuries BCE).",
      anchors:[{ orig:"KUR.ṣur-ru KUR.ṣi-du-nu", trans:"“Tyre, Sidon…”", where:"Calah slab of Adad-nirari III, line 12, c. 800 BCE. RIMA 3 A.0.104.8" }] },
    names:{
      own:{ status:"anchor", text:"By their city: Sidonians, Tyrians. The Sidonian king's own coffin speaks of land given “to the Sidonians”. Whether they also called themselves “Canaanites” is still to check.",
        anchors:[{ orig:"ועד יתן לן אדן מלכם אית דאר ויפי ארצת דגן האדרת אש בשד שרן … לצדנם לעלם", trans:"“And further, the lord of kings gave to us Dor and Jaffa, the glorious corn-lands which are in the field of Sharon … that they might belong to the Sidonians for ever.”", where:"Sarcophagus of Eshmunazar II, king of Sidon, lines 18–20 (Louvre AO 4806), 5th century BCE. Cooke (1903), no. 5" }] },
      others:[
        { n:"Phoinikes", orig:"Φοίνικες", by:"Greek writers", status:"consensus" },
        { n:"Sidonians", orig:"צִידֹנִים", by:"the Bible", status:"consensus" },
        { n:"Tyre and Sidon", orig:"KUR.ṣur-ru KUR.ṣi-du-nu", by:"Assyrian kings", status:"anchor", see:"came" }
      ] },
    where:{ status:"anchor",
      text:"Tyre and Sidon, in today's Lebanon, and down the coast of the land: Akhziv, Akko, Shiqmona, Dor, Jaffa. In the Persian period the Sidonians held the Sharon plain with Dor and Jaffa. In Greek times a community of Sidonians lived as far inland as Maresha." },
    population:[
      { y:-450, label:"Persian period", value:"No estimate found yet", status:"none", how:"", source:"To research (asked of our researcher)" }
    ],
    ending:{ status:"consensus",
      text:"No end event. After Alexander the Phoenician cities and their people became Greek-speaking, by stages: Greek names, Greek on coins and gravestones, Phoenician fading from use by the Roman period. The people did not leave; they became part of the Greek-speaking population of the coastal cities. Dated points for the fade are still to gather.",
      anchors:[], views:[] }
  },
  events:[
    { y:-800, label:"Tyre and Sidon named by Assyria", kind:"event", status:"anchor", text:"Adad-nirari III's list of western lands." },
    { y:-800, label:"Tyrians found Carthage (outside the land)", kind:"outside", status:"consensus", text:"Settlers from Tyre found Carthage in North Africa, later the great rival of the Greeks and of Rome, and a large part of why Greek and Roman writers treat “Phoenicians” as a people of their own. Rounded to c. 800 BCE: the exact year in the books (814 BCE) comes from Greek writers centuries later, so it is not used here; the earliest finds at Carthage are still to cite." },
    { y:-450, label:"Dor and Jaffa given to Sidon", kind:"event", status:"anchor", text:"Eshmunazar II: “the lord of kings gave to us Dor and Jaffa”." },
    { y:-332, label:"Alexander takes Tyre", kind:"event", status:"consensus", text:"The start of Greek rule; the slow change to Greek begins." }
  ],
  places:[
    { label:"c. 800 BCE", y:-800, status:"consensus", note:"Strong colour: the coast ruled by Tyre and Sidon, down to Akko. Faint colour: the coast further south, with Dor and Jaffa. Its townspeople shared the same coastal Canaanite culture, but their rulers were others (Israel and then Assyria at Dor; Ashkelon at Jaffa). The map so far separates the two by who ruled, which is what the texts tell us; it does not mean the people were different.",
      areas:[[[35.08,32.9],[35.2,32.92],[35.32,33.3],[35.45,33.6],[35.4,33.65],[35.2,33.35],[35.07,33.0]],[[34.73,32.03],[34.84,32.03],[34.98,32.6],[35.0,32.75],[34.94,32.75],[34.86,32.5],[34.74,32.15]]],
      faintAreas:[1],
      towns:[["Tyre",[35.195,33.271]],["Sidon",[35.371,33.563]],["Akhziv",[35.102,33.048]],["Akko",[35.069,32.921]],["Dor",[34.915,32.617]],["Jaffa",[34.752,32.054]]] },
    { label:"c. 450 BCE", y:-450, status:"anchor", note:"Persian period: the king gives the Sharon coast, with Dor and Jaffa, to the Sidonians, so the whole coast is now under Tyre and Sidon. This is a change of ruler; the townspeople of Dor and Jaffa were coastal Canaanites before it too.",
      areas:[[[35.08,32.9],[35.2,32.92],[35.32,33.3],[35.45,33.6],[35.4,33.65],[35.2,33.35],[35.07,33.0]],[[34.73,32.03],[34.84,32.03],[34.98,32.6],[35.0,32.75],[34.94,32.75],[34.86,32.5],[34.74,32.15]]],
      towns:[["Tyre",[35.195,33.271]],["Sidon",[35.371,33.563]],["Akko",[35.069,32.921]],["Dor",[34.915,32.617]],["Jaffa",[34.752,32.054]]] }
  ],
  related:[{ t:"Main map: the Persian period (the Phoenician coast)", href:"../merged/#persian" }],
  todo:["Who lived at Dor and Jaffa before the Persian period: cite the excavations (Dor: Sikil, then Phoenician-style finds; Jaffa) rather than rest on consensus.","Carthage: cite the earliest archaeological dates, and the Carthaginians' own name for themselves (it bears on the Canaanite question).","Phoenician or Canaanite? Quote each scholarly view in its own words (e.g. J. Quinn, In Search of the Phoenicians, 2018, and her critics).","Maresha's “Sidonians” (Hellenistic tomb inscription): quote.","Did they call themselves Canaanites? (coins of Laodicea; Augustine): check.","The last Phoenician inscriptions on the coast of the land.","A population estimate for the coastal towns."] },

/* ======================================================================= */
{ id:"circassians", name:"Circassians", era:"Modern", color:"#3f7a6a",
  lede:"Muslim refugees from the north-west Caucasus, driven out by Russia in the 1860s and resettled by the Ottoman government in 1878. Two villages remain in Israel, larger communities in Jordan; most Circassians of the Golan left in the 1967 war.",
  domain:[1850, 2026],
  presence:[[1877,0],[1879,1],[2026,1]],
  phases:[{from:1880, to:2026, label:"Adyghe · Çerkes · Sharkas"}],
  ending:{ type:"here", label:"Still here; the Golan communities left in 1967" },

  q:{
    came:{ status:"anchor",
      text:"In 1878. Expelled from the Caucasus by Russia in and after 1864, they were first settled in the Ottoman Balkans; after the Russo-Turkish War of 1877–78 the Ottoman government moved them again, landing them at Akko in spring 1878 and giving them land in Galilee (Kafr Kama, Rehaniya), the Golan and the land east of the Jordan (Amman, Jerash, Wadi al-Sir).",
      anchors:[
        { orig:"As a consequence of the Russo-Turkish War, they wandered out of Bulgaria, and in spring, 1878, in a starving and pitiful condition, reached 'Akka, where the Turkish Government assigned them land in Western Palestine, and in Jerash and the Jaulan.",
          trans:"(Written in German, 1886; English translation published 1888.)",
          where:"G. Schumacher, The Jaulân (London 1888), p. 57" },
        { orig:"Here we were quickly surrounded by a group of Circassians who have been settled by the order of the Government amidst these ruins. … They said that 500 of them had arrived here about three months previously…",
          trans:"(At Amman, 1879.)",
          where:"L. Oliphant, The Land of Gilead (1880), pp. 251–252, a visit in spring, probably 1879 (also on the main map's Amman stop)" }
      ] },

    names:{
      own:{ status:"general", text:"Adyghe (Адыгэ), their own name, in their own language, which is still spoken at home in Kafr Kama and Rehaniya and taught in their schools." },
      others:[
        { n:"Tcherkes / Sharkas", orig:"شركس", by:"Arabic speakers (Ottoman Turkish Çerkes)", status:"anchor",
          anchor:{ orig:"Ah yä Tcherkes! ‘Woe to you Circassians,’ called out my Bedawin … ‘You rob us of all of our memorials, our consecrated places, and drive us back into the stony wilderness…’", trans:"Schumacher's Bedouin guides, on the Golan, 1880s.", where:"G. Schumacher, The Jaulân (1888), p. 69" } },
        { n:"Circassians", by:"European writers", status:"anchor", see:"came" },
        { n:"Tsherkesim", orig:"צ׳רקסים", by:"Hebrew", status:"general" }
      ] },

    where:{ status:"anchor",
      text:"In Galilee: Kafr Kama (lower Galilee, near Mount Tabor) and Rehaniya (upper Galilee, north of Safed). On the Golan: Quneitra and about a dozen villages around it. East of the Jordan: Amman, Wadi al-Sir, Naʿur, Jerash and later Zarqa. Schumacher saw the Golan villages grow fast and push the Bedouin off their pastures." },

    population:[
      { y:1879, label:"1879, Amman", value:"about 150 (of 500 who came)", status:"anchor",
        source:"Oliphant, The Land of Gilead (1880), p. 252", how:"An eyewitness count, at one place." },
      { y:1885, label:"1880s, Quneitra", value:"1,300 inhabitants, “principally Circassians”", status:"anchor",
        source:"Schumacher, The Jaulân (1888), p. 207", how:"Schumacher's count for the town, without soldiers and officials." },
      { y:1922, label:"1922, Palestine", value:"656 who spoke Circassian", status:"consensus",
        source:"Census of Palestine 1922 (J. B. Barron), as reported in secondary works", how:"A census count by language.", check:"read the census table itself" },
      { y:1945, label:"1945, Kafr Kama", value:"660", status:"consensus",
        source:"Village Statistics 1945, p. 12, as reported in secondary works", how:"Government estimate.", check:"read the table itself" },
      { y:2022, label:"2022, Kfar Kama", value:"3,412", status:"general",
        source:"Israel Central Bureau of Statistics, local authorities' figures (to link)", how:"Official count." },
      { y:2024, label:"Today, Israel", value:"about 4,000–5,000", status:"general",
        source:"Common estimate; to anchor", how:"Kfar Kama plus Rehaniya and a few elsewhere." }
    ],

    ending:{ status:"consensus",
      text:"Still here. In Israel the two villages kept their language and were not emptied in 1948; at the community leaders' request their men have been drafted into the army since 1958. On the Golan nearly all Circassians left in the June 1967 war, mostly for Damascus, and later many went on to the United States; only two of their villages east of the ceasefire line (Bir Ajam and Bariqa) were lived in again, after 1973. Their own accounts of 1967 are still to be found.",
      anchors:[],
      views:[] }
  },

  events:[
    { y:1864, label:"Expelled from the Caucasus", kind:"outside", status:"consensus", text:"Russia's conquest of the north-west Caucasus ends with the mass expulsion of the Circassians to the Ottoman Empire. Outside the land: not a stop on the main map." },
    { y:1878, label:"Landed at Akko; villages founded", kind:"arrive", status:"anchor", text:"Schumacher: they reached Akko in spring 1878 and were given land in Galilee, the Golan and Gilead." },
    { y:1879, label:"Amman", kind:"event", status:"anchor", text:"Oliphant meets 150 Circassians settled in the ruins of Amman." },
    { y:1948, label:"1948: stay", kind:"event", status:"consensus", text:"Kafr Kama and Rehaniya stay; the villages are not emptied." },
    { y:1958, label:"Drafted at their own request", kind:"event", status:"consensus", text:"Circassian men drafted into the Israeli army." },
    { y:1967, label:"Golan Circassians leave", kind:"removal", map:"dep1967", status:"consensus", text:"Part of the main map's stop “Flight from the West Bank and the Golan” (June 1967). The Circassians are not yet named on that stop." }
  ],

  places:[
    { label:"c. 1890", y:1890, status:"anchor", note:"Soon after the settlement of 1878: Galilee, the Golan, and the land east of the Jordan.",
      areas:[[[35.73,33.22],[35.92,33.2],[35.95,33.0],[35.86,32.9],[35.75,32.95],[35.7,33.08]]],
      towns:[["Kafr Kama",[35.443,32.721]],["Rehaniya",[35.489,33.05]],["Quneitra",[35.824,33.126]],["Amman · Wadi al-Sir",[35.9,31.952]],["Jerash",[35.891,32.28]]] },
    { label:"After 1967", y:1990, status:"consensus", note:"The Golan villages are empty (Bir Ajam and Bariqa resettled after 1973); the Galilee villages and the Jordan communities remain.",
      areas:[],
      towns:[["Kfar Kama",[35.443,32.721]],["Rehaniya",[35.489,33.05]],["Amman · Wadi al-Sir",[35.9,31.952]],["Jerash",[35.891,32.28]],["Zarqa",[36.088,32.072]],["Bir Ajam",[35.889,33.06]],["Quneitra (empty)",[35.824,33.126]]] }
  ],

  related:[
    { t:"Main map: Amman, Circassian village (1878)", href:"../merged/" },
    { t:"Main map: Flight from the West Bank and the Golan, 1967", href:"../merged/#dep1967" }
  ],
  todo:[
    "Kafr Kama in the Survey of Western Palestine (1881, I p. 360): about 200 Muslims. Before or after the Circassians came? Check the date of the visit.",
    "An Ottoman document on the 1878 settlement, and the Circassians' own account of it.",
    "Circassian accounts of leaving the Golan in 1967; add the Circassians by name to that stop.",
    "Jordan: published estimates range widely; collect them with their sources.",
    "Did the Golan settlements push out Bedouin on a scale that needs its own stop? (Schumacher, pp. 57–58, 69)."
  ] }
];

// Peoples on Zev's list not yet worked through. Shown as rows with no band, so nothing is drawn before it is researched.
window.PEOPLES_NEXT = [
  { name:"Canaanites / Amorites", era:"Bronze Age → Iron Age", hint:"The peoples of the land writ large. Names used by outsiders (Mesopotamia, Egypt) and in the Bible; what they called themselves is the open question. Planned as one line running on into the Iron Age coast, where the Greeks called them Phoenicians; scholars who see the Phoenicians as a culture of their own will be quoted beside those who do not." },
  { name:"Hurrians", era:"Bronze Age", hint:"Hurrian names among the land's rulers in the Amarna letters, and Egypt's name Ḫurru for the land. To check: the archaeological and genetic evidence for people of Caucasus-related ancestry in the Bronze Age, and whether it continues into the Iron Age." },
  { name:"Israelites", era:"Iron Age", hint:"Held for careful work. An identity that more than one later people claims: both Judeans and Samaritans consider themselves Israel." },
  { name:"Judeans / Jews", era:"Iron Age → today", hint:"Held for careful work. Overlaps with Israelites; when “Judean” becomes “Jew” is argued among scholars." },
  { name:"Samaritans", era:"Persian period → today", hint:"Held for careful work. They call themselves Israelites and “keepers” (Shamerim); others named them after Samaria. Still here." },
  { name:"Greeks of the classical period", era:"Classical", hint:"Settlers and soldiers versus local people who took up Greek ways: who counts as a Greek? Research under way." },
  { name:"Nabataeans", era:"Classical", hint:"Arab traders and herders with a kingdom at Petra; nbṭw in their own inscriptions. The question: are they distinct from the later Arabs of the land, or the same people under an older name?" },
  { name:"Arabs", era:"Antiquity → today", hint:"Held for careful work. What they have called themselves in each period, and when “Palestinian” comes to mark them off from other Arabs. That last question has its own research track, and nothing on it appears here before it is reviewed." },
  { name:"Druze", era:"Medieval → today", hint:"A closed community since c. 1043 CE; call themselves al-Muwaḥḥidūn. When they reached Galilee, the Carmel and the Golan. Research under way (the Carmel villages are already on the main map at Daliyat al-Karmil)." }
];
