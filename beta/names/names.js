// Names of the land as a whole, Bronze Age to today. Started 10 Dec 2026.
// Layer 1 of Zev's "land" layers: what the land was called. Borders come next; rulers after that.
// Same rules as the city stops:
//   label "anchor"    = a primary source that uses the name (quote + translation, or image).
//   label "consensus" = scholarly consensus, anchor to come.  label "general" = after 1900, general knowledge, anchor to come.
//   Dates are rounded ("c.") unless an anchor fixes them.
//   anchor.check: "to check" = quoted from memory, not yet seen in an edition. Never treat as verified until checked.
//   hard: a hard case. Notes on "Palestine"/"Palestinian" are PROVISIONAL (Zev plans that topic with us later).
//   usedBy: who used the name. A name of the land is always someone's name: insiders, neighbours, empires, travellers.
window.LANDNAMES = [

/* ---------- Bronze Age ---------- */
{ era:"Bronze Age", dates:"c. 2400–2200 BCE", name:"No name for the land as a whole",
  usedBy:"Egyptian royal inscriptions",
  note:"No source of the Early Bronze Age names the southern Levant as one land. Egyptian texts name its people instead, as “Sand-dwellers” (ḥryw-šꜥ) or “Asiatics” (ꜥꜣmw).",
  label:"anchor",
  anchors:[{ orig:"ꜥꜣmw ḥryw-šꜥ", trans:"“His Majesty made war on the Asiatic Sand-dwellers…”",
    where:"Autobiography of Weni, Abydos (Cairo CG 1435), reign of Pepi I", check:"to check" }] },

{ era:"Bronze Age", dates:"c. 1900–1500 BCE", name:"Retjenu", orig:"Rṯnw",
  usedBy:"Egyptian texts (an outsider's name, for a wide stretch of the Levant)",
  note:"Egyptians of the Middle Kingdom spoke of “Upper Retjenu” (the hill country and inland) and “Lower Retjenu.” The name covers more than the later Canaan, and its edges are vague.",
  label:"anchor",
  anchors:[{ orig:"ꜥmw-nnšj pw ḥqꜣ pw n Rṯnw ḥrt", trans:"“It was Amunenshi, he was ruler of Upper Retjenu.”",
    where:"Story of Sinuhe, lines B 30–31 (Middle Kingdom, c. 1900 BCE)", check:"to check" }] },

{ era:"Bronze Age", dates:"c. 1500–1150 BCE", name:"Canaan", orig:"Kinaḫnu / Kinaḫḫi (Akkadian) · pꜣ-Knꜥn (Egyptian)",
  usedBy:"Mesopotamian and Syrian scribes, the Amarna letters, Egyptian texts",
  note:"The first name in our sources for the land as a whole. Kings writing to Pharaoh in the 14th century BCE call his province in Asia “Canaan.”",
  label:"anchor",
  anchors:[
    { orig:"a-na KUR Ki-na-ni-im", trans:"“…I went to Ammiya in the land of Canaan.”",
      where:"Statue of Idrimi of Alalakh, lines 18–19 (British Museum 130738), c. 15th century BCE", check:"to check" },
    { orig:"KUR Ki-na-aḫ-ḫi KUR-ka u LUGAL.MEŠ-šu ÌR.MEŠ-ka", trans:"“Canaan is your land, and its kings are your servants.”",
      where:"Amarna letter EA 8, line 25 (Burna-Buriash of Babylon to Amenhotep IV), c. 1350 BCE", check:"to check" },
    { orig:"pꜣ-Knꜥn", trans:"“Canaan is plundered with every evil; Ashkelon is carried off; Gezer is seized; Yenoam is made nonexistent; Israel is laid waste, its seed is not.”",
      where:"Merneptah Stele, lines 26–28 (Cairo JE 34025), c. 1208 BCE", check:"to check" } ],
  future:"Earlier candidate: a Mari letter of the 18th century BCE naming “Kinaḫnum” people; if it holds, the name reaches back to c. 1750 BCE.",
  hard:"Israel and Canaan. The Merneptah Stele names “Israel” beside Canaan, but writes it as a people, not as a land or a city. So the first “Israel” is a group living in Canaan. When “Israel” becomes the name of a land is a later step (Iron Age)." },

{ era:"Bronze Age", dates:"c. 1500–1150 BCE", name:"Ḫurru (Kharu)", orig:"Ḫꜣrw",
  usedBy:"Egyptian texts of the New Kingdom",
  note:"Used beside “Canaan” for Egypt's Asian province; the name comes from the Hurrians. Its range overlaps Canaan.",
  label:"consensus", anchors:[],
  future:"Candidate anchor: Papyrus Anastasi I or the Amada stele of Merneptah, where Ḫurru is named." },

/* ---------- Iron Age ---------- */
{ era:"Iron Age", dates:"c. 900–720 BCE", name:"Israel (the kingdom)", orig:"ישראל · yśrʾl",
  usedBy:"Its own kings' neighbours (Moab, Aram); Assyrians called it “House of Omri”",
  note:"In the 9th century BCE “Israel” is the name of a kingdom in the north and centre of the hill country. It is one of several kingdoms in the land, not a name for all of it.",
  label:"anchor",
  anchors:[
    { orig:"עמרי. מלך. ישראל. ויענו. את. מאב. ימן. רבן", trans:"“Omri was king of Israel, and he oppressed Moab many days.”",
      where:"Mesha Stele, lines 4–5 (Louvre AO 5066), c. 840 BCE", check:"to check" },
    { orig:"מלך ישראל … ביתדוד", trans:"“…king of Israel … House of David.”",
      where:"Tel Dan Stele, lines 8–9 (Israel Museum), c. 840–800 BCE", check:"to check" } ],
  hard:"Israel, Judah, Canaan. In this period the land has no single name used by everyone. Israel and Judah are two kingdoms; Philistia, Ammon, Moab and Edom are others. The Bible's “land of Canaan” (for the land promised to Israel) and its later “land of Israel” are names that reach back over the whole area. The map will need to show the kingdoms and the larger, ideal land as different things." },

{ era:"Iron Age", dates:"c. 900–586 BCE", name:"Judah", orig:"יהודה · KUR Ia-ú-da-a-a",
  usedBy:"Its own scribes; Assyrian and Babylonian kings",
  label:"anchor",
  anchors:[{ orig:"ᵐḪa-za-qi-a-ú KUR Ia-ú-da-a-a", trans:"“As for Hezekiah the Judahite, who had not submitted to my yoke…”",
    where:"Annals of Sennacherib (Taylor Prism, British Museum 91032), col. iii, 701 BCE", check:"to check" }] },

{ era:"Iron Age", dates:"c. 1180–600 BCE", name:"Philistia", orig:"פלשת · Peleset · KUR Pa-la-as-tu",
  usedBy:"Egyptians (the people Peleset), the Bible, Assyrian kings",
  note:"The southern coastal plain of the Philistine cities (Gaza, Ashkelon, Ashdod, Ekron, Gath). This name is the root of the later Greek “Palaistinē.”",
  label:"anchor",
  anchors:[
    { orig:"KUR Pa-la-as-tu", trans:"“…Tyre, Sidon, Ḫumri [Israel], Edom, Palastu [Philistia], as far as the Great Sea of the setting sun.”",
      where:"Nimrud slab of Adad-nirari III, c. 800 BCE", check:"to check" },
    { orig:"שָׁמְעוּ עַמִּים יִרְגָּזוּן חִיל אָחַז יֹשְׁבֵי פְּלָשֶׁת", trans:"“The peoples heard, they trembled; anguish seized the dwellers of Philistia.”",
      where:"Hebrew Bible, Exodus 15:14", check:"to check" } ],
  hard:"Philistia and Palestine. The later name “Palestine” grows out of “Philistia.” But Philistia was only the southern coast. When and how the name came to cover the whole land is the next step (Herodotus, below), and it should not be read back into the Iron Age." },

{ era:"Iron Age", dates:"by c. 600–400 BCE (when the texts were written)", name:"Land of Israel", orig:"אֶרֶץ יִשְׂרָאֵל",
  usedBy:"The Hebrew Bible",
  note:"A name for the whole land as the land of the people Israel, not of one kingdom. The Bible uses it alongside “the land of Canaan.” The texts set the name in earlier times (Moses, Saul); that setting is their story, not a date for the name. The dates here are those of the writing, which are themselves debated.",
  label:"anchor",
  anchors:[
    { orig:"וְחָרָשׁ לֹא יִמָּצֵא בְּכֹל אֶרֶץ יִשְׂרָאֵל", trans:"“Now no smith was to be found in all the land of Israel.”",
      where:"1 Samuel 13:19", check:"to check" },
    { orig:"זֹאת הָאָרֶץ אֲשֶׁר תִּפֹּל לָכֶם בְּנַחֲלָה אֶרֶץ כְּנַעַן לִגְבֻלֹתֶיהָ", trans:"“This is the land that shall fall to you as an inheritance, the land of Canaan according to its borders.”",
      where:"Numbers 34:2", check:"to check" } ],
  hard:"Dating biblical texts is itself debated. The anchor shows the name exists in the Hebrew Bible; when a given verse was written is a scholarly question for “Read more.”" },

/* ---------- Persian ---------- */
{ era:"Persian", dates:"c. 539–332 BCE", name:"Beyond the River; Yehud", orig:"עֲבַר־נַהֲרָה · יהד",
  usedBy:"Persian administration (Aramaic); local coins",
  note:"The land is part of the Persian satrapy “Beyond the River” (west of the Euphrates). Jerusalem's small province is Yehud; Samaria, Ashdod and Idumea are others.",
  label:"anchor",
  anchors:[
    { orig:"בְּקִרְיָה דִּי שָׁמְרָיִן וּשְׁאָר עֲבַר־נַהֲרָה", trans:"“…in the city of Samaria and the rest of Beyond the River.”",
      where:"Ezra 4:10 (Aramaic)", check:"to check" },
    { orig:"יהד", trans:"“Yehud”, struck on small silver coins.",
      where:"Yehud coins, 4th century BCE (image to come)", check:"to check" } ] },

{ era:"Persian", dates:"c. 450–425 BCE", name:"Palestine (Syria called Palestine)", orig:"Συρίη ἡ Παλαιστίνη καλεομένη",
  usedBy:"Greek writers (an outsider's name)",
  note:"Herodotus is the first writer we have who uses “Palaistinē” for a wide area: the coast and land between Phoenicia and Egypt, and apparently inland as well.",
  label:"anchor",
  anchors:[
    { orig:"ἔστι δὲ ἐν τούτῳ τῷ νομῷ Φοινίκη τε πᾶσα καὶ Συρίη ἡ Παλαιστίνη καλεομένη καὶ Κύπρος· νομὸς πέμπτος οὗτος.", trans:"“In this province are all Phoenicia, the Syria that is called Palestine, and Cyprus. This is the fifth province.”",
      where:"Herodotus, Histories 3.91", check:"to check" },
    { orig:"τῆς δὲ Συρίης τοῦτο τὸ χωρίον καὶ τὸ μέχρι Αἰγύπτου πᾶν Παλαιστίνη καλέεται.", trans:"“This part of Syria, and all of it as far as Egypt, is called Palestine.”",
      where:"Herodotus, Histories 7.89", check:"to check" } ],
  hard:"Palestine (provisional). How far inland Herodotus' Palestine reaches, and whether he includes the Judeans, is debated. Provisional note only; the meaning of Palestine and Palestinian is a topic Zev will plan on its own." },

/* ---------- Hellenistic ---------- */
{ era:"Hellenistic", dates:"c. 300–63 BCE", name:"Coele-Syria and Phoenicia; Judea", orig:"Κοίλη Συρία καὶ Φοινίκη · Ἰουδαία",
  usedBy:"Ptolemaic and Seleucid administration; Jewish writers in Greek",
  note:"Under the Ptolemies and Seleucids the land sits in a province called “Coele-Syria and Phoenicia.” Judea (Ioudaia) is the Jewish district around Jerusalem, which the Hasmoneans later grow into a kingdom.",
  label:"anchor",
  anchors:[{ orig:"Ἀπολλώνιον Θαρσέου, τὸν κατ’ ἐκεῖνον τὸν καιρὸν Κοίλης Συρίας καὶ Φοινίκης στρατηγόν", trans:"“…Apollonius son of Tharseas, who at that time was governor of Coele-Syria and Phoenicia.”",
    where:"2 Maccabees 3:5", check:"to check" }] },

/* ---------- Roman ---------- */
{ era:"Roman", dates:"63 BCE – c. 135 CE", name:"Judaea", orig:"IVDAEA · Ἰουδαία",
  usedBy:"Roman administration; Jewish and Greek writers",
  note:"Rome's name for the Jewish kingdom (under Herod) and then the province. Galilee, Samaria and Idumea are regions within it.",
  label:"anchor",
  anchors:[{ orig:"IVDAEA CAPTA · S C", trans:"“Judaea captured.” Struck on coins after the fall of Jerusalem.",
    where:"Bronze sestertius of Vespasian, Rome, 71 CE (image to come)", check:"to check" }] },

{ era:"Roman", dates:"c. 135 CE – c. 400", name:"Syria Palaestina", orig:"Syria Palaestina",
  usedBy:"Roman administration",
  note:"After the Bar Kokhba revolt the province of Judaea is renamed Syria Palaestina. No decree survives; the date comes from inscriptions and military documents of the 130s.",
  label:"consensus", anchors:[],
  future:"Candidate anchor: Roman military diploma of 139 CE (CIL XVI 87), usually cited as the earliest dated use; photo and line to transcribe.",
  hard:"Palestine (provisional), told two ways. Many historians read the renaming as a punishment meant to erase Judea's name after the revolt; others point out that “Palaestina” was already the usual Greek name for the area (Herodotus, Philo, Josephus) and see an administrative step. Both readings to be set out in their own words, with sources, in Read more." },

{ era:"Roman", dates:"c. 200 CE onward", name:"Land of Israel (in rabbinic usage)", orig:"אֶרֶץ יִשְׂרָאֵל",
  usedBy:"Jewish sages (an insider's name)",
  label:"anchor",
  anchors:[{ orig:"עֶשֶׂר קְדֻשּׁוֹת הֵן. אֶרֶץ יִשְׂרָאֵל מְקֻדֶּשֶׁת מִכָּל הָאֲרָצוֹת", trans:"“There are ten degrees of holiness. The Land of Israel is holier than all other lands.”",
    where:"Mishnah Kelim 1:6, c. 200 CE", check:"to check" }] },

/* ---------- Byzantine ---------- */
{ era:"Byzantine", dates:"c. 400–640", name:"Palaestina Prima, Secunda, Tertia", orig:"Παλαιστίνη Α΄ Β΄ Γ΄",
  usedBy:"Roman (Byzantine) administration; Church councils",
  note:"The province is split into three: First Palestine (Caesarea, Jerusalem, the coast), Second Palestine (Scythopolis/Beth-Shean, Galilee) and Third Palestine (the Negev and south of the Dead Sea). “The Holy Land” becomes a common Christian name.",
  label:"consensus", anchors:[],
  future:"Candidate anchors: Theodosian Code 7.4.30 (409 CE), Hierocles' Synecdemus (c. 527), Notitia Dignitatum; Madaba map (image)." },

/* ---------- Early Islamic ---------- */
{ era:"Early Islamic", dates:"c. 640–1099", name:"Jund Filasṭīn and Jund al-Urdunn", orig:"جند فلسطين · جند الأردن",
  usedBy:"Umayyad and Abbasid administration; Arab geographers",
  note:"The new rulers keep the Byzantine shape: “Filasṭīn” (capital first Lydda, then Ramla) roughly matches First Palestine, and “al-Urdunn” (the Jordan; capital Tiberias) roughly Second Palestine. Both are districts of al-Shām (greater Syria).",
  label:"consensus", anchors:[],
  future:"Candidate anchors: al-Muqaddasī, Aḥsan al-taqāsīm (985), the chapter on the districts of al-Shām; Umayyad copper coins naming the mint “Filasṭīn”; al-Yaʿqūbī, Kitāb al-buldān (891)." },

{ era:"Early Islamic", dates:"7th century onward", name:"The Holy Land", orig:"الأرض المقدسة · אַדְמַת הַקֹּדֶשׁ · Terra Sancta",
  usedBy:"Jewish, Christian and Muslim scripture and tradition",
  note:"A name shared by all three traditions, each in its own words.",
  label:"anchor",
  anchors:[
    { orig:"يَا قَوْمِ ادْخُلُوا الْأَرْضَ الْمُقَدَّسَةَ الَّتِي كَتَبَ اللَّهُ لَكُمْ", trans:"“O my people, enter the Holy Land which God has ordained for you.” (Moses to the Israelites)",
      where:"Qurʾān 5:21", check:"to check" },
    { orig:"וְנָחַל יְהוָה אֶת־יְהוּדָה חֶלְקוֹ עַל אַדְמַת הַקֹּדֶשׁ", trans:"“The LORD will inherit Judah as his portion in the holy land.”",
      where:"Zechariah 2:16 (2:12 in English Bibles)", check:"to check" } ] },

/* ---------- Crusader ---------- */
{ era:"Crusader", dates:"1099–1291", name:"Kingdom of Jerusalem; Outremer", orig:"Regnum Hierosolymitanum · Outremer",
  usedBy:"Latin rulers and settlers; Europe (“the land beyond the sea”)",
  note:"The Frankish state takes its name from its capital. Latin writers still call the land “Palaestina” and its settlers sometimes “Palestinians.”",
  label:"anchor",
  anchors:[{ orig:"Nam qui fuimus Occidentales, nunc facti sumus Orientales. Qui fuit Romanus aut Francus, hac in terra factus est Galilaeus aut Palaestinus.", trans:"“For we who were Westerners have now become Easterners. He who was a Roman or a Frank has in this land become a Galilean or a Palestinian.”",
    where:"Fulcher of Chartres, Historia Hierosolymitana III.37, c. 1125", check:"to check" }],
  hard:"Palestinian (provisional). Here “Palestinian” names a Frankish settler. One of many meanings of the word over time, all for the separate topic." },

/* ---------- Ayyubid and Mamluk ---------- */
{ era:"Ayyubid and Mamluk", dates:"c. 1187–1516", name:"Part of al-Shām; “Filasṭīn” as a region", orig:"الشام · فلسطين",
  usedBy:"Arab geographers and historians; Mamluk administration (by provinces of Gaza, Safad, Damascus, Jerusalem)",
  note:"Mamluk government divides the land into provinces named for their cities. “Filasṭīn” lives on in geography books as the southern part of al-Shām.",
  label:"consensus", anchors:[],
  future:"Candidate anchors: Yāqūt, Muʿjam al-buldān, entry “Filasṭīn” (c. 1225); al-ʿUmarī or al-Qalqashandī on the Mamluk provinces; Mujīr al-Dīn, al-Uns al-jalīl (1496)." },

/* ---------- Ottoman ---------- */
{ era:"Ottoman", dates:"1516–1917", name:"Sanjaks of al-Shām; the Holy Land; “Palestine” in Europe", orig:"Kudüs-i Şerif · Arz-ı Filistin · Palestine",
  usedBy:"Ottoman administration (by districts); European travellers and mapmakers (“Palestine”); local writers",
  note:"There is no Ottoman province named Palestine. The land is split into districts (sanjaks) of Jerusalem, Gaza, Nablus, Safed and Acre, under Damascus or Sidon/Beirut. From 1872 Jerusalem is its own district answering to Istanbul. Europeans call the whole “Palestine” or “the Holy Land.”",
  label:"anchor",
  anchors:[{ orig:"…for the purpose of investigating the Archaeology, Geography, Geology and Natural History of Palestine.", trans:"(English original)",
    where:"Founding resolution of the Palestine Exploration Fund, London, 1865", check:"to check" }],
  future:"Ottoman anchors to find: an Ottoman document using “Arz-ı Filistin”; the 1872 order making Jerusalem an independent sanjak.",
  hard:"Palestine (provisional). Was “Filasṭīn” a living local name in the Ottoman centuries, or mainly a European and learned one? Sources on both sides to be gathered for the separate topic." },

{ era:"Ottoman", dates:"1911", name:"Filasṭīn (a newspaper's name)", orig:"فلسطين",
  usedBy:"Arab Christian journalists in Jaffa",
  note:"The newspaper Filasṭīn is founded in Jaffa in 1911.",
  label:"general", anchors:[],
  future:"Anchor: masthead of an early issue (scans exist).",
  hard:"Palestine (provisional). One marker in the growth of a local Arab Palestinian identity; for the separate topic." },

/* ---------- British ---------- */
{ era:"British", dates:"1920–1948", name:"Palestine (Mandate)", orig:"Palestine · فلسطين · פלשתינה (א״י)",
  usedBy:"British administration; League of Nations; all residents in official life",
  note:"For the first time in modern history, “Palestine” is the official name of a defined country. Its Hebrew form adds “(E.I.)”, Eretz Israel. Transjordan, east of the Jordan, is split off under the same mandate. In these years both Jews and Arabs of the country are “Palestinians” in law.",
  label:"anchor",
  anchors:[{ orig:"English, Arabic and Hebrew shall be the official languages of Palestine. Any statement or inscription in Arabic on stamps or money in Palestine shall be repeated in Hebrew and any statement or inscription in Hebrew shall be repeated in Arabic.", trans:"(English original)",
    where:"Mandate for Palestine, Article 22, League of Nations, 24 July 1922", check:"to check" }],
  future:"Image anchor to add: a Palestine Mandate coin or stamp with the three-language legend.",
  hard:"Palestine and Palestinian (provisional). Under the Mandate “Palestinian” is a legal nationality held by Jews and Arabs alike (e.g. The Palestine Post, the Palestine Philharmonic). Core material for the separate topic." },

/* ---------- 1948 onward ---------- */
{ era:"1948 onward", dates:"14 May 1948 –", name:"Israel; Land of Israel", orig:"מדינת ישראל · ארץ ישראל",
  usedBy:"The State of Israel",
  label:"anchor",
  anchors:[{ orig:"אנו מכריזים בזאת על הקמת מדינה יהודית בארץ-ישראל, היא מדינת ישראל.", trans:"“We hereby declare the establishment of a Jewish state in Eretz-Israel, to be known as the State of Israel.”",
    where:"Declaration of the Establishment of the State of Israel, Tel Aviv, 14 May 1948", check:"to check" }] },

{ era:"1948 onward", dates:"1948/1950–1967", name:"West Bank; Gaza Strip", orig:"الضفة الغربية · قطاع غزة",
  usedBy:"Jordan (which annexed the West Bank in 1950) and Egypt (which held Gaza)",
  note:"The rest of Mandate Palestine is held by Jordan and Egypt. In Gaza, an “All-Palestine Government” is declared in 1948 under Egyptian protection.",
  label:"general", anchors:[],
  future:"Anchors: Jordan's parliament resolution of 24 April 1950; the All-Palestine Government's declaration of 1 October 1948." },

{ era:"1948 onward", dates:"1967 –", name:"Judea and Samaria; occupied territories; West Bank", orig:"יהודה ושומרון · الأراضي الفلسطينية المحتلة",
  usedBy:"Israel (“Judea and Samaria,” “the territories”); the UN and most states (“occupied territories”); Palestinians (“occupied Palestinian territory,” “the West Bank”)",
  contested:true,
  note:"After the 1967 war Israel holds the West Bank, Gaza, Sinai and the Golan. The same land is named in different ways, each name carrying a view of its status.",
  label:"anchor",
  anchors:[{ orig:"Withdrawal of Israel armed forces from territories occupied in the recent conflict", trans:"(English original)",
    where:"UN Security Council Resolution 242, 22 November 1967, para. 1(i)", check:"to check" }],
  future:"Anchors to add side by side: the Israeli military order of 1968 naming the “Judea and Samaria” region; a Palestinian text of the period in its own words.",
  hard:"Contested. Each side's name for this land states a claim. The card should set the names side by side, each in its users' own words, without choosing between them." },

{ era:"1948 onward", dates:"1988 –", name:"State of Palestine", orig:"دولة فلسطين",
  usedBy:"The PLO and the Palestinian Authority; states that recognize it",
  label:"anchor",
  anchors:[{ orig:"The Palestine National Council… hereby proclaims the establishment of the State of Palestine on our Palestinian territory with its capital Holy Jerusalem (Al-Quds Ash-Sharif).", trans:"(English text; Arabic original to add)",
    where:"Palestinian Declaration of Independence, Algiers, 15 November 1988", check:"to check" }],
  future:"Add side by side: UN General Assembly Resolution 67/19 (29 November 2012), non-member observer State status.",
  hard:"Contested. What territory the name covers, and whether it is a state, are disputed; show the declaration, the recognitions and the objections each in their own words." },

{ era:"1948 onward", dates:"Today", name:"Names in use today, side by side", orig:"Israel · ארץ ישראל · Palestine · فلسطين · the Holy Land",
  usedBy:"Everyone, often for overlapping areas",
  note:"The same land is called Israel, the Land of Israel, Palestine, historic Palestine, the Holy Land, Israel and the Palestinian territories, and more. Which area each name covers is the subject of the next layer (borders).",
  label:"general", anchors:[] }
];
