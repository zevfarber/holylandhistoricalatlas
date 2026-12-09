// Shechem and Nablus: city data for the shared beta atlas map. Started 9 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the town existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" or "to transcribe" have not been seen in the original yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
// Two sites: ancient Shechem is the mound of Tell Balata; Roman Neapolis (Nablus) was founded about 2 km to the west in 72/73 CE.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Middle Bronze",   from:-2000, to:-1550, ruler:"Canaanite city-states", tint:"#d9b38c", note:"Shechem, a walled Canaanite city in the pass between Mount Ebal and Mount Gerizim, at today's Tell Balata. An Egyptian army reaches it in the 19th century BCE."},
  {name:"Late Bronze",     from:-1550, to:-1150, ruler:"Canaanite city-states under Egypt", tint:"#e2b684", note:"Šakmu (Shechem), in the land of Labʾayu, a hill-country ruler who troubles his neighbours and Egypt's officials in the Amarna letters."},
  {name:"Iron Age",        from:-1150, to:-539,  ruler:"Kingdom of Israel, then Assyria and Babylon", tint:"#cba3b3", note:"A town of the hill country of Ephraim, where the Bible has Jeroboam set up the northern kingdom. Destroyed in the Assyrian conquest of the 720s BCE and then little settled."},
  {name:"Persian",         from:-539,  to:-332,  ruler:"Achaemenid Empire (province of Samaria)", tint:"#b9c79c", note:"The mound is almost empty. On Mount Gerizim above it a sanctuary of the Samaritans is built, by the excavator's dating in the mid-5th century BCE."},
  {name:"Hellenistic",     from:-332,  to:-63,   ruler:"Ptolemies, Seleucids, then the Hasmoneans", tint:"#a7c4d2", note:"Shechem is rebuilt as the chief town of the Samaritans, with their temple on Mount Gerizim. The Hasmonean John Hyrcanus destroys both in the late 2nd century BCE."},
  {name:"Roman",           from:-63,   to:324,   ruler:"Rome (with Herod's kingdom in between)", tint:"#d8a898", note:"Old Shechem lies in ruins. In 72/73 CE Rome founds a new city to its west, Flavia Neapolis: Nablus. The Samaritans keep Mount Gerizim as their holy mountain."},
  {name:"Byzantine",       from:324,   to:637,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"Neapolis, a city of Samaritans and Christians. Pilgrims are shown Jacob's Well and Joseph's Tomb at the foot of Gerizim; Samaritan revolts are crushed and a church is built on the mountain."},
  {name:"Early Islamic",   from:637,   to:1099,  ruler:"The caliphates", tint:"#a6cdb0", note:"Nābulus, a stone-built town of the province of Filasṭīn among olive groves, called ‘Little Damascus’."},
  {name:"Crusader",        from:1099,  to:1187,  ruler:"Kingdom of Jerusalem (royal domain)", tint:"#e5c686", note:"Nablus is taken in 1099 and held by the Franks; the kingdom's first written laws are issued at the Council of Nablus in 1120. Muslims, Christians and Samaritans live in the town."},
  {name:"Ayyubid–Mamluk",  from:1187,  to:1516,  ruler:"Ayyubids, then the Mamluk Sultanate", tint:"#cdb8a2", note:"Taken by Saladin's army in 1187 and Muslim-ruled from then on: a market town of olive oil and soap."},
  {name:"Ottoman",         from:1516,  to:1918,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"The chief town of Jabal Nābulus, the hill country of central Palestine, run by local clans; a centre of olive-oil soap."},
  {name:"British",         from:1918,  to:1948, exactFrom:true, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"British forces reach Nablus on 21 September 1918; under the Mandate it is the largest town of the Samaria district."},
  {name:"Jordanian rule",  from:1948,  to:1967,  ruler:"Jordan (annexed in 1950; contested)", tint:"#d4c9a8", note:"After the 1948 war Nablus is held by Jordan. Refugee camps (Balata, ʿAskar, ʿAyn Bayt al-Māʾ) are set up around it."},
  {name:"Israeli rule",    from:1967,  to:1995,  ruler:"Israeli military government", tint:"#b4c6e0", note:"Israel captures the West Bank in June 1967 and governs Nablus through a military government. The terms used for this rule are contested."},
  {name:"Palestinian Authority", from:1995, to:2026, exactFrom:true, ruler:"Palestinian Authority (Area A); Joseph's Tomb a contested holy site", tint:"#c9c2d6", note:"Under the 1995 interim agreement Nablus passes to the Palestinian Authority. Joseph's Tomb, at its eastern edge, is listed as a Jewish holy site; it has been the scene of clashes since."}
];

// Split one long phase along the period boundaries, so a card never shows a date from another period.
function perPeriod(from, to, f){
  return STOPS.filter(s => s.to > from && s.from < to).map(s => {
    const a = Math.max(from, s.from), b = s.to >= 2026 && to >= 2026 ? 2027 : Math.min(to, s.to);
    const p = Object.assign({}, f, {from:a, to:b});
    if (a === s.from && s.exactFrom) p.exactFrom = true;
    return p;
  });
}

const PERIOD_ANCHORS = [
  {site:"tel", status:"draft",
   photo:{src:FP+"Sebek-khu_Stele%2C_Manchester_Museum.jpg?width=960", caption:"The stela of Khu-Sebek (Sebek-khu), from his tomb at Abydos, Egypt; reign of Senusret III, 19th century BCE. Manchester Museum 3306.", credit:"Hyspaosines, CC BY-SA 2.0", href:C+"Sebek-khu_Stele,_Manchester_Museum.jpg"},
   claim:"Shechem stood in the Middle Bronze Age: an Egyptian officer, Khu-Sebek, records that the army of Senusret III marched against a place called Sekmem, usually read as Shechem. The walled city of that age is the excavated mound of Tell Balata.",
   quote:"His Majesty proceeded northward to overthrow the Asiatics. His Majesty reached a foreign country of which the name was Sekmem … Then Sekmem fell, together with the wretched Retenu",
   transNote:"English as quoted on Wikipedia (‘Sebek-khu Stele’), after T. E. Peet, The Stela of Sebek-khu (1914); to check against Peet. The hieroglyphic text (s-k-m-m) is still to transcribe (Thesaurus Linguae Aegyptiae, Manchester 3306)",
   where:"Stela of Khu-Sebek (Sebek-khu), Manchester Museum 3306. Found by J. Garstang in 1901 outside Khu-Sebek's tomb at Abydos, Egypt.",
   also:[{photo:{src:FP+"Tell_Balata.jpg?width=960", caption:"The city wall and gate of Tell Balata, ancient Shechem.", credit:"TrickyH, CC BY-SA 4.0", href:C+"Tell_Balata.jpg"},
     where:"Tell Balata, on the eastern edge of Nablus. The massive walls and gates are dated by the excavators to the Middle Bronze Age (G. E. Wright, Shechem: The Biography of a Biblical City, 1965; which phase of the gate this photo shows is to check)."}],
   more:["The Egyptian Execration Texts (19th–18th century BCE) also name a ruler of Skmm (to check: G. Posener, Princes et pays d'Asie et de Nubie, 1940, the Brussels figurines).", "The excavations: E. Sellin and G. Welter (1913–1934); the Drew–McCormick expedition under G. E. Wright (1956–1973); since 2010 a Palestinian–Dutch project (Leiden University and the Palestinian Department of Antiquities)."],
   alt:"Sekmem = Shechem is the usual reading, not a certainty (who says what, to cite). The stela names the place; it does not describe it."},
  {site:"tel", status:"draft",
   claim:"In the Late Bronze Age Shechem (Šakmu) was the land of Labʾayu, a ruler of the central hill country. Around 1350 BCE the ruler of Jerusalem complains to Pharaoh that Labʾayu ‘gave the land of Šakmu to the Hapiru’.",
   quote:"u₃ lu ni-pu-uš-mi e-nu-ma / ‹dumu-meš› {m}la-ab-a-ya / u₃ kur ša-ak-mi i-din-nu / a-na lu₂-meš ha-pi₂-ri{ki}",
   trans:"Are we to act like Labaya when he was giving the land of Šakmu to the Hapiru?",
   transNote:"English of W. L. Moran, The Amarna Letters (1992), as quoted on Wikipedia (‘Amarna letter EA 289’); to check against Moran",
   where:"Amarna letter EA 289 (Abdi-Heba of Jerusalem to Pharaoh), obverse lines 21–24. Transliteration as on CDLI (P271091), which supplies ‘dumu-meš’ (sons of) in line 22. Clay tablet found at el-Amarna, Egypt; Vorderasiatisches Museum, Berlin, VAT 1645 (number to check).",
   more:["Labʾayu's own letters to Pharaoh (EA 252–254) survive; they do not name Shechem (to check).", "The excavators found Late Bronze levels on the mound, after a destruction around 1550 BCE and a gap (Wright 1965; to cite pages)."],
   alt:"That Labʾayu ruled from Shechem itself is an inference from this letter; Shechem is named only here in the Amarna letters (to check). ‘Hapiru’ is a social term (people outside the city-state order), not an ethnic one; how it relates to the word ‘Hebrew’ is debated."},
  {site:"tel", status:"draft",
   claim:"In the Iron Age Shechem was a town of the hill country of Ephraim, in the kingdom of Israel. The Bible has Jeroboam, the first king of the northern kingdom, build it up as his seat; the town was destroyed in the Assyrian conquest of the 720s BCE.",
   quote:"וַיִּבֶן יָרׇבְעָם אֶת־שְׁכֶם בְּהַר אֶפְרַיִם וַיֵּשֶׁב בָּהּ", rtl:"he",
   trans:"Then Jeroboam built Shechem in the hill-country of Ephraim, and dwelt therein", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917",
   where:"1 Kings 12:25. The Book of Kings was edited in the 7th–6th century BCE, long after Jeroboam (late 10th century BCE).",
   also:[{quote:"וַיַּעֲבֹר אַבְרָם בָּאָרֶץ עַד מְקוֹם שְׁכֶם עַד אֵלוֹן מוֹרֶה", rtl:"he",
     trans:"And Abram passed through the land unto the place of Shechem, unto the terebinth of Moreh", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria); English: JPS 1917",
     where:"Genesis 12:6. A story set in an earlier age; it anchors that Shechem was a famous place to the writers of Genesis, not anything about Abram."}],
   more:["Excavated: the Iron Age town on the mound, and a destruction layer the excavators date to the Assyrian conquest (c. 724 BCE; Wright 1965, to cite pages).", "The Samaria ostraca (8th century BCE) list clans that bear the name Shechem (to check: ostracon numbers and text)."],
   alt:"How far the biblical stories of Shechem (Abimelech in Judges 9, the assembly in 1 Kings 12) reflect real events is debated. The town itself, and its destruction, are known from the excavations."},
  null,
  {site:"tel", status:"draft",
   claim:"In the Hellenistic period Shechem was rebuilt as the chief city of the Samaritans, below their temple on Mount Gerizim. The Hasmonean John Hyrcanus took and destroyed both in the late 2nd century BCE.",
   quote:"Σαμαρεῖται μητρόπολιν τότε τὴν Σίκειμαν ἔχοντες κειμένην πρὸς τῷ Γαριζεὶν ὄρει καὶ κατῳκημένην ὑπὸ τῶν ἀποστατῶν τοῦ Ἰουδαίων ἔθνους",
   trans:"The Samaritans, who then had Shechem as their metropolis, lying by Mount Gerizim and inhabited by apostates from the nation of the Jews", transNote:"literal translation",
   where:"Josephus, Jewish Antiquities 11.340 (written c. 93 CE), on the time of Alexander the Great. Greek: ed. B. Niese (via Perseus).",
   also:[{quote:"Σίκιμά τε πρὸς τούτοις καὶ Γαριζεὶν τό τε Κουθαίων γένος",
     trans:"and besides these, Shechem and Gerizim and the nation of the Cutheans", transNote:"literal translation; ‘Cutheans’ is Josephus' hostile name for the Samaritans",
     where:"Josephus, Jewish Antiquities 13.255 (Niese, via Perseus): John Hyrcanus ‘takes’ Shechem and Gerizim. In 13.256 Josephus adds that the temple was laid waste."}],
   more:["Excavated: the Hellenistic town on the mound, rebuilt in the late 4th century BCE and destroyed in the late 2nd (Wright 1965; to cite pages).", "Josephus' order of events puts Hyrcanus' conquest soon after 129 BCE; coins from the destruction levels on Gerizim point to about 111–110 BCE (Y. Magen; to cite)."],
   alt:"Josephus is hostile to the Samaritans: they are ‘apostates’ and ‘Cutheans’ (foreigners from Cuthah) in his telling. Samaritans see themselves as Israelites who kept the true place of worship (see the Mount Gerizim spot)."},
  {site:"neapolis", status:"draft",
   claim:"Old Shechem lay in ruins. In 72/73 CE the Romans founded a new city about 2 km to the west, Flavia Neapolis, the ‘new city’ of the Flavian emperors, which local people called Mabartha. The name Neapolis survives as Arabic Nablus.",
   quote:"διὰ τῆς Σαμαρείτιδος καὶ παρὰ τὴν Νέαν πόλιν καλουμένην, Μαβαρθὰ δ᾽ ὑπὸ τῶν ἐπιχωρίων",
   trans:"through Samaritis and past the town called Neapolis, but Mabartha by the locals", transNote:"literal translation",
   where:"Josephus, Jewish War 4.449 (written in the 70s CE), on Vespasian's march of 68 CE. Greek: ed. B. Niese (via Perseus).",
   also:[{quote:"Ἰουστῖνος Πρίσκου τοῦ Βακχείου, τῶν ἀπὸ Φλαουΐας Νέας πόλεως τῆς Συρίας Παλαιστίνης, εἷς αὐτῶν",
     trans:"I, Justin, son of Priscus son of Bacchius, of those from Flavia Neapolis in Syria Palaestina, one of them", transNote:"literal translation; the older English (Ante-Nicene Fathers) has ‘natives of Flavia Neapolis in Palestine’",
     where:"Justin Martyr, First Apology 1.1 (c. 150–155 CE), addressed to the emperor Antoninus Pius. Greek as on the Bibliothek der Kirchenväter (edition to name)."}],
   more:["Pliny the Elder, Natural History 5.69 (77 CE): Neapolis, ‘formerly called Mamortha’ (Latin to quote).", "The city's coins count their years from 72/73 CE (city era; to anchor with a coin and a catalogue number). This is the basis for the founding date on the map.", "Hadrian's time: a theatre and a hippodrome were built on the city's west side (excavated; to cite)."],
   alt:"Josephus names Neapolis while telling of 68 CE, a few years before its founding: he uses the name of his own day. Whether Mabartha (or Mamortha) was a village on the spot before the city is read differently (to cite)."},
  {site:"neapolis", status:"draft",
   photo:{src:FP+"Stadtvignette_Neapolis.jpg?width=960", caption:"Neapolis on the Madaba Map, the mosaic map of the Holy Land in St George's Church, Madaba (mid-6th century).", credit:"Ktiv, CC BY-SA 4.0", href:C+"Stadtvignette_Neapolis.jpg"},
   claim:"In the Byzantine period Neapolis was a walled city of Samaritans and Christians. The 6th-century Madaba Map shows it as a city, with old Shechem, Joseph's Tomb and Jacob's Well marked to the east.",
   quote:"Neapolis … Sychar, which is now Sycchora … The (place) of Joseph … Sychem, also Sikima and Salim … Here is Jacob's well",
   transNote:"English of the map's labels as given by ToposText (‘Madaba Mosaic Map’, §S5); the Greek labels are still to transcribe (H. Donner, The Mosaic Map of Madaba, 1992)",
   where:"Madaba Map, St George's Church, Madaba, Jordan, in place. Floor mosaic, mid-6th century.",
   more:["The Bordeaux Pilgrim (333) passes ‘Ciuitas Neapoli’ (see the Joseph's Tomb and Jacob's Well spots).", "The Samaritan revolts of 484 and 529 and the emperor Zeno's church on Mount Gerizim: Procopius, Buildings 5.7 (to quote; see the Mount Gerizim spot).", "Bishops of Neapolis at the church councils from 325 (to check)."],
   alt:"The Samaritan revolts are known mostly from Christian writers; the Samaritan chronicles tell them their own way (to cite)."},
  {site:"neapolis", status:"draft",
   claim:"Under the caliphates Nābulus was a stone-built town of the province of Filasṭīn, set among olive groves in the valley between two mountains. In 985 the Jerusalem geographer al-Muqaddasī describes it.",
   quote:"نابلس في الجبال كثيرة الزيتون يسمونها دمشق الصغرى، وهي في وادٍ قد ضغطها جبلان، سوقها من الباب إلى الباب وآخر إلى نصف البلد، والجامع وسطها، مبلطة نظيفة لها نهر جارٍ، بناؤهم حجارة ولهم دواميس عجيبة", rtl:"ar",
   trans:"Nablus, in the mountains, has many olive trees; they call it Little Damascus. It lies in a valley pressed between two mountains. Its market runs from gate to gate, and another to the middle of the town, and the Friday mosque is in its centre. It is paved and clean, with a running stream; their buildings are of stone, and they have remarkable cellars", transNote:"literal translation",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE), the section on Syria. Arabic as on Arabic Wikisource (which misprints ‘دمشف’ for ‘دمشق’); to check against M. J. de Goeje's edition, BGA III (1877), p. 174 (page to check).",
   more:["The Muslim conquest of Nablus (the 630s): source still to find.", "The Samaritans of Nablus under the caliphs: the Samaritan chronicle of Abū al-Fatḥ (1355) (to cite)."],
   alt:""},
  {site:"neapolis", status:"draft",
   claim:"The crusaders took Nablus in 1099; it was part of the royal domain of the Kingdom of Jerusalem, and in 1120 the Council of Nablus issued the kingdom's first written laws. A Muslim geographer writing in Sicily in 1154 calls it the city of the Samaritans.",
   quote:"ونابلس مدينة السامرية وبها البئر التي حفرها يعقوب عليه السلام وبها جلس السيد المسيح وطلب من المرأة السامرية الماء ليشرب وعليه الآن كنيسة حسنة ويزعم أهل بيت المقدس أن السامرية لا يوجد أحد منهم إلا بهذه المدينة", rtl:"ar",
   trans:"Nablus is the city of the Samaritans. In it is the well that Jacob dug, peace be upon him, where the Lord Messiah sat and asked the Samaritan woman for water to drink; over it now is a fine church. The people of Jerusalem claim that no Samaritans are found except in this city", transNote:"literal translation",
   where:"al-Idrīsī, Nuzhat al-mushtāq (1154), third clime, part five. Arabic as on Arabic Wikisource; edition and page to check.",
   more:["The canons of the Council of Nablus, 16 January 1120 (Latin text: B. Z. Kedar, Speculum 74, 1999; to quote).", "Benjamin of Tudela (c. 1170) on the Samaritans of Shechem (Hebrew and English: ed. M. N. Adler, 1907; to quote).", "Nablus was raided from Damascus in 1137 and 1184 (to anchor)."],
   alt:"al-Idrīsī wrote in Sicily from reports, not from a visit; the church over the well is confirmed by crusader-era pilgrims (to cite)."},
  null,
  {site:"neapolis", status:"draft",
   photo:{src:FP+"Napulus_and_Mount_Gerizim%2C_Napulus%2C_Holy_Land%2C_(i.e.%2C_Nablus%2C_West_Bank)-LCCN2002725043.jpg?width=960", caption:"‘Napulus and Mount Gerizim, Napulus, Holy Land.’ Photochrom print, 1890–1900.", credit:"Detroit Publishing Co., Library of Congress (LCCN 2002725043), public domain", href:C+"Napulus_and_Mount_Gerizim,_Napulus,_Holy_Land,_(i.e.,_Nablus,_West_Bank)-LCCN2002725043.jpg"},
   claim:"Under Ottoman rule, from 1516, Nablus was the chief town of Jabal Nābulus, the hill country of central Palestine, under its own leading families. By the 1890s the town filled the valley at the foot of Mount Gerizim.",
   where:"Photochrom print, Detroit Publishing Company, 1890–1900; Library of Congress, Photochrom Prints collection.",
   more:["The Ottoman tax register of 1596 lists Nablus with its quarters (Hütteroth and Abdulfattah, Historical Geography of Palestine, 1977; page and figures to check).", "The local leading families and the soap trade: B. Doumani, Rediscovering Palestine: Merchants and Peasants in Jabal Nablus, 1700–1900 (1995) (to cite).", "The earthquake of 11 July 1927 destroyed much of the old city (to anchor; British period)."],
   alt:"An Ottoman document for Ottoman rule (the 1596 register entry, or a court record of Nablus) is still to add; the photograph shows the town, not who ruled it."},
  {site:"neapolis", status:"draft",
   claim:"British and Allied forces took Nablus on 21 September 1918, in the offensive that ended Ottoman rule in Palestine; Britain then ruled it, under the League of Nations Mandate from the 1920s.",
   quote:"By the evening, the XXth Corps had reached the line Neby Belan, on the high ground northeast of Nablus, and Mount Ebal;",
   transNote:"original English; the sentence before it, on the troops entering Nablus ‘from the west’ and ‘from the south’, is to quote in full from the page image",
   where:"General Allenby's despatch, Supplement to the London Gazette, 30 December 1918 (issue 31087), p. 15187, on 21 September 1918.",
   more:["The censuses of 1922 and 1931 give Nablus' population by religion (figures to read from the scans).", "The earthquake of 11 July 1927 (to anchor)."],
   alt:"September 1918 marks the British military occupation. Civil government began in 1920, and the Mandate formally took effect in 1923."},
  {site:"neapolis", status:"draft", contested:true,
   claim:"After the 1948 war Nablus was held by Jordan. In April 1950 Jordan's parliament declared the union of the West Bank with the kingdom. Refugee camps were set up around the city.",
   quote:"يقرر مجلس الأمة الأردني الممثل للضفتين في هذا اليوم الواقع في (7 رجب سنة 1369 الموافق لتاريخ 24 نيسان 1950) ويعلن ما يأتي: أولاً ـ تأييد الوحدة التامة بين ضفتي الأردن الشرقية والغربية واجتماعهما في دولة واحدة هي (المملكة الأردنية الهاشمية)", rtl:"ar",
   trans:"The Jordanian National Assembly, representing the two banks, resolves on this day (7 Rajab 1369, corresponding to 24 April 1950) and declares the following: First, support for complete unity between the two banks of the Jordan, the East and the West, and their union in one state, the Hashemite Kingdom of Jordan", transNote:"literal translation",
   where:"Resolution of the Jordanian Parliament, 24 April 1950. Arabic as transcribed on Arabic Wikipedia, citing M. ʿAbd al-Hādī (1975), p. 193, and PalQuest no. 16343 (to check against an official text). The same anchor as on the Bethlehem map.",
   more:["The refugee camps around Nablus: Balata, ʿAskar and Camp No. 1 (ʿAyn Bayt al-Māʾ); founding years to quote from UNRWA's camp pages."],
   alt:"Recognition was limited: Britain recognized the union in April 1950 with a reservation on Jerusalem (House of Lords, 27 April 1950); which other states recognized it is to check. Jordan gave up its claim to the West Bank in 1988. Palestinians remember 1948 as the Nakba (the catastrophe); Israelis as the War of Independence."},
  {site:"neapolis", status:"draft", contested:true,
   claim:"Israel captured Nablus in the June 1967 war and governed it through a military government until December 1995, when Israeli forces left the city under the interim (Oslo II) agreement.",
   quote:"All authority of government, legislation, appointment and administration pertaining to the region or its residents will now be exclusively in my hands",
   transNote:"unofficial English translation; the official text is to check",
   where:"Proclamation No. 2 of the Israeli military commander of the West Bank, 7 June 1967, clause 3(A). Official text: Collection of Proclamations, Orders and Appointments, no. 1 (to check). The same anchor as on the Bethlehem map.",
   also:[{quote:"Israel shall transfer powers and responsibilities as specified in this Agreement from the Israeli military government and its Civil Administration to the Council in accordance with this Agreement.", transNote:"original English",
     where:"Israeli–Palestinian Interim Agreement on the West Bank and the Gaza Strip (Oslo II), Washington, 28 September 1995, Article I.1. Text: Jewish Virtual Library."}],
   more:["The date Israeli forces left: ‘Tulkarm on 10 December 1995, Nablus and other villages in the Tulkarm area on 11 December 1995’ (UN report A/51/135–E/1996/51, 17 June 1996, para. 8; wording to check). Other accounts give 12 December; an Israeli or Palestinian primary source to add."],
   alt:"The words differ. UN bodies, the International Court of Justice and most states call the West Bank occupied territory; Israeli governments have used terms such as ‘administered territories’ or ‘Judea and Samaria’, and dispute that it is occupied. In Hebrew, Nablus is usually called Shkhem (see the history of the name)."},
  {site:"neapolis", status:"draft", contested:true,
   claim:"Since December 1995 Nablus has been governed by the Palestinian Authority, as part of Area A, where the Palestinian Council holds internal security and public order. Joseph's Tomb, on the city's eastern edge, was listed as a Jewish holy site (see that spot).",
   quote:"The Council will, upon completion of the redeployment of Israeli military forces in each district, as set out in Appendix 1 to this Annex, assume the powers and responsibilities for internal security and public order in Area A in that district.",
   transNote:"original English",
   where:"Oslo II (28 September 1995), Annex I, Article V, ‘Area A’. Text: Jewish Virtual Library.",
   more:["Israeli forces have entered Area A since 2002 (Operation Defensive Shield, April 2002, and later operations in Nablus); each side's account of these operations is to anchor with pages."],
   alt:"Who says what. Palestinians describe the Israeli raids into Nablus since 2002 as violations of the agreements and of Palestinian self-rule; Israel says they target armed groups that the Palestinian Authority does not stop (statements to cite)."}
];

// el-Burnat, the Iron Age I site on Mount Ebal (Zertal's "altar"), added 9 Dec at Zev's request. Contested: who says what.
const EBAL = {
  photo:{src:FP+"Joshua's_Altar_20.jpg?width=960", caption:"The excavated structure at el-Burnat on Mount Ebal, 2013.", credit:"Hoshvilim, CC BY-SA 4.0", href:C+"Joshua's_Altar_20.jpg"},
  where:"el-Burnat, on the north-eastern spur of Mount Ebal, about 3 km north of Tell Balata. Found by A. Zertal in the Manasseh Hill Country Survey (1980) and excavated by him for the University of Haifa in 1982–1989. Dated by its pottery and two Egyptian scarabs to the late 13th and 12th centuries BCE (Zertal's dates, about 1250–1130 BCE; pages to cite).",
  also:[{quote:"אָז יִבְנֶה יְהוֹשֻׁעַ מִזְבֵּחַ לַיהֹוָה אֱלֹהֵי יִשְׂרָאֵל בְּהַר עֵיבָל", rtl:"he",
    trans:"Then Joshua built an altar unto the LORD, the God of Israel, in mount Ebal", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917",
    where:"Joshua 8:30 (see also Deuteronomy 27:4–8). The text Zertal linked the site with; it says ‘in Mount Ebal’, not where on the mountain."}],
  more:["Excavated finds: a stone structure about 9 by 7 m, about 4 m high, with no entrance, filled with layers of stones, earth, ash and burnt bones (cattle, sheep or goat, fallow deer), beside two paved courtyards and a ramp; collared-rim jars, offering vessels, two Egyptian scarabs dated by B. Brandl to the late 13th century BCE (A. Zertal, ‘An Early Iron Age Cultic Site on Mount Ebal: Excavation Seasons 1982–1987’, Tel Aviv 13–14, 1986–1987, pp. 105–165; to check).",
    "Deuteronomy 27:4 commands the stones and the altar ‘in mount Ebal’; the Samaritan Pentateuch reads Mount Gerizim at this verse (to check and quote).",
    "The ‘curse tablet’: a folded lead object reported from wet-sifting the site's old dump in 2019, said by S. Stripling, G. Galil and others to carry a Hebrew curse naming YHW (Heritage Science 11, 2023, article 105). Most scholars who answered see no writing on it: C. Rollston and A. Maeir (‘no writing … just random bumps and scratches’, Israel Exploration Journal 2023, as summarised on Wikipedia); A. Mazar read it as a net sinker. It is not used as an anchor here."],
  contested:true,
  alt:"Who says what. Most readings make it a place of worship, and differ on what kind. An altar: A. Zertal, the excavator, identified it with the altar of Joshua 8:30; Z. Gal defended this. A cult site: I. Finkelstein accepts a cult site but sees ‘considerable difficulties in identifying the main structure as an altar’ and holds that the Joshua story reflects a later reality; B. Mazar also took it as a cult site, and N. Naʾaman as the cult place of early Iron Age Shechem. A temple or sanctuary: (who argues this, to cite). A minority reading: A. Kempinski took the structure for a watchtower in a small Iron Age I village (his wording to quote). There is no consensus that it was Joshua's altar (views as summarised on Wikipedia, ‘Mount Ebal site’; pages to cite). Samaritans hold Mount Gerizim, not Ebal, to be the place of the altar."
};

const TEL = [35.28199, 32.21362];      // Tell Balata, ancient Shechem
const OLD = [35.26139, 32.21889];      // Old City of Nablus
const SITES = [
  {id:"tel", at:TEL, side:"left", phases:[
    {from:-1900, to:-1550, name:"Shechem (Sekmem)", state:"active", blurb:"A walled Canaanite city on the mound, with massive walls and gates."},
    {from:-1550, to:-1150, name:"Šakmu (Shechem)", state:"active", blurb:"A Canaanite town in the land of Labʾayu."},
    {from:-1150, to:-539,  name:"Shechem", state:"active", blurb:"A town of the kingdom of Israel, destroyed in the Assyrian conquest of the 720s BCE."},
    {from:-539,  to:-332,  name:"Shechem (almost empty)", state:"ruin", blurb:"A small settlement on the mound at most.", basis:"Excavations: a thin early Persian level, then a gap until the late 4th century BCE (Wright 1965; E. F. Campbell, Shechem III, 2002; pages to cite)."},
    {from:-332,  to:-110,  name:"Sikima (Shechem)", state:"active", blurb:"The Samaritans' chief town, below their temple on Gerizim."},
    {from:-110,  to:-63,   name:"Shechem (ruin)", state:"ruin", blurb:"Destroyed by John Hyrcanus in the late 2nd century BCE.", basis:"Josephus, Antiquities 13.255 (see the Hellenistic card); the excavated destruction."},
    ...perPeriod(-63, 2027, {name:"Tell Balata (ancient Shechem)", state:"ruin", blurb:"The mound of old Shechem, east of the new city. The village of Balata grew beside it; since the 1950s the Balata refugee camp lies nearby.", basis:"The mound itself; Bordeaux Pilgrim (333) still places ‘Sechim’ at the foot of Gerizim (see the Joseph's Tomb spot)."})
  ]},
  {id:"neapolis", at:OLD, side:"left", phases:[
    {from:72, to:324, exactFrom:true, name:"Flavia Neapolis", state:"active", blurb:"The new Roman city, founded 72/73 CE west of old Shechem.", basis:"The city's era on its coins (to anchor); Josephus, War 4.449 (see the Roman card)."},
    {from:324,  to:637,  name:"Neapolis", state:"active", blurb:"A walled city of Samaritans and Christians."},
    {from:637,  to:1099, name:"Nābulus", state:"active", blurb:"A stone-built market town among olive groves."},
    {from:1099, to:1187, name:"Naples (Nablus)", state:"active", blurb:"A town of the crusaders' royal domain."},
    {from:1187, to:1516, name:"Nābulus", state:"active", blurb:"A market town of olive oil and soap.", basis:"Ayyubid and Mamluk-period writers and buildings (to anchor: Yāqūt, Ibn Baṭṭūṭa 1326, al-Dimashqī)."},
    {from:1516, to:1918, name:"Nābulus", state:"active", blurb:"The chief town of Jabal Nābulus."},
    {from:1918, to:1948, exactFrom:true, name:"Nablus", state:"active", blurb:"The old city, rebuilt in part after the 1927 earthquake."},
    {from:1948, to:1967, name:"Nablus (old city)", state:"active", blurb:"The historic core of the town."},
    {from:1967, to:1995, name:"Nablus (old city)", state:"active", blurb:"The historic core of the town."},
    {from:1995, to:2027, exactFrom:true, name:"Nablus (old city)", state:"active", blurb:"The historic core of the city."}
  ]},
  {id:"gerizim", at:[35.27326, 32.20086], side:"left", phases:[
    {from:-450, to:-332, name:"Samaritan sanctuary on Gerizim", state:"active", blurb:"The first sacred precinct on the summit.", basis:"Excavations of Y. Magen, who dates the first phase to the mid-5th century BCE (‘The Dating of the First Phase of the Samaritan Temple on Mount Gerizim’, in Judah and the Judeans in the Fourth Century B.C.E., 2007, pp. 157–211). Josephus puts the temple's building in Alexander's time."},
    {from:-332, to:-110, name:"Samaritan temple on Gerizim", state:"active", blurb:"The temple of the Samaritans, enlarged in the 2nd century BCE.",
     anchor:{quote:"[οἱ ἐν Δήλῳ] Ἰσραηλῖται οἱ ἀπαρχόμενοι εἰς ἱερὸν ἅγιον Ἀργαριζεὶν ἐτίμησαν Μένιππον Ἀρτεμιδώρου Ἡράκλειον",
       trans:"The Israelites [on Delos] who make offerings to the holy temple (on) Argarizein honoured Menippos son of Artemidoros, of Herakleia", transNote:"English after P. Harland (Associations in the Greco-Roman World, no. 222a), adapted",
       where:"Marble slab from Delos, Greece, c. 250–175 BCE (IJO I Ach 66 = SEG 32.810). Text and translation: philipharland.com, AGRW 222a. ‘Argarizein’ is Hebrew har Gerizim, ‘Mount Gerizim’, written as one word.",
       more:["A second Delos inscription of the same group (IJO I Ach 67) may date after the temple's destruction.", "Hundreds of inscriptions in Aramaic and Hebrew from the precinct itself (Y. Magen, H. Misgav and L. Tsfania, Mount Gerizim Excavations I, 2004; to quote one)."],
       alt:"Who says what. The Samaritans call themselves Israelites and hold Mount Gerizim, not Jerusalem, to be the chosen place; this inscription shows them using that name abroad in the 3rd–2nd century BCE. Josephus, a Jew of Jerusalem, tells their temple's origin as a schism under Alexander; the excavator dates it a century earlier (Magen 2007)."}},
    {from:-110, to:-63, name:"Mount Gerizim (temple destroyed)", state:"ruin", blurb:"The temple laid waste by John Hyrcanus.", basis:"Josephus, Antiquities 13.256 (see the Hellenistic card); coins in the destruction level (Magen)."},
    {from:-63, to:324, name:"Mount Gerizim", state:"active", blurb:"The Samaritans' holy mountain; a Roman temple stands on its northern peak, shown on the city's coins.",
     anchor:{photo:{src:FP+"Volusian_Neapolis.jpg", caption:"A bronze coin of Neapolis under the emperor Volusian (251–253 CE): Mount Gerizim with a temple and an altar, held up by an eagle's wings.", credit:"CNG (Classical Numismatic Group), CC BY-SA 3.0", href:C+"Volusian_Neapolis.jpg"},
       where:"Coin of Neapolis, 251–253 CE (Rosenberger 125; BMC Palestine p. 73, no. 161), per the CNG description on Wikimedia Commons.",
       more:["The temple on Tell er-Ras, the northern peak, is usually dated to Hadrian or Antoninus Pius (2nd century CE; to cite).", "The Gospel of John 4:20: the Samaritan woman says ‘our fathers worshipped in this mountain’ (Greek to quote)."],
       alt:"Whether the temple on the coins is Zeus' (Roman) or stands for the Samaritans' holy place is discussed (to cite)."}},
    {from:324, to:637, name:"Mount Gerizim: church of Mary", state:"active", blurb:"The emperor Zeno builds a church to Mary Theotokos on the summit in 484, after a Samaritan revolt.", basis:"Procopius, Buildings 5.7 (to quote); the excavated octagonal church (Magen)."},
    ...perPeriod(637, 1918, {name:"Mount Gerizim", state:"active", blurb:"The Samaritans' holy mountain, where they hold their Passover.", basis:"To anchor (Samaritan chronicles; travellers)."}),
    ...perPeriod(1918, 2027, {name:"Mount Gerizim", state:"active", blurb:"The Samaritans' holy mountain and the site of their Passover sacrifice; since the late 20th century a Samaritan village (Kiryat Luza) on the summit.", basis:"To anchor (Mandate-era photographs of the Passover; the village)."})
  ]},
  {id:"ebal", at:[35.28740, 32.23946], side:"right", phases:[
    {from:-1250, to:-1150, name:"el-Burnat (Mount Ebal site)", state:"active", blurb:"A stone structure with courtyards, burnt animal bones and offering vessels, on the north-eastern spur of Mount Ebal.", anchor:EBAL},
    {from:-1150, to:-1100, name:"el-Burnat (Mount Ebal site)", state:"active", blurb:"A stone structure with courtyards, burnt animal bones and offering vessels; given up in the 12th century BCE.", anchor:EBAL},
    ...perPeriod(-1100, 2027, {name:"el-Burnat (Mount Ebal site, ruin)", state:"ruin", blurb:"The abandoned Iron Age I structure, buried under a heap of stones until its excavation in 1982–1989.", basis:"A. Zertal's excavations (see the Late Bronze or Iron Age card of this spot)."})
  ]},
  {id:"well", at:[35.28533, 32.20946], side:"right", phases:[
    {from:100, to:324, name:"Jacob's Well", state:"active", blurb:"A well near Sychar, shown as Jacob's.",
     anchor:{quote:"εἰς πόλιν τῆς Σαμαρείας λεγομένην Συχάρ, πλησίον τοῦ χωρίου ὃ ἔδωκεν Ἰακὼβ Ἰωσὴφ τῷ υἱῷ αὐτοῦ· ἦν δὲ ἐκεῖ πηγὴ τοῦ Ἰακώβ.",
       trans:"to a city of Samaria, which is called Sychar, near to the parcel of ground that Jacob gave to his son Joseph. Now Jacob's well was there.", transNote:"English: King James Version (to check)",
       where:"John 4:5–6 (the Gospel of John, written c. 90–110 CE). Greek as on Greek Wikisource (edition to name).",
       more:["Genesis 33:18–19 has Jacob buy the field at Shechem; Genesis does not mention a well there."],
       alt:"The Gospel names the well, not its place; the identification with this well is attested from 333 (see the Byzantine phase). Sychar is identified with ʿAskar or with Shechem itself (who says what, to cite)."}},
    {from:324, to:637, name:"Jacob's Well (church)", state:"active", blurb:"A pilgrims' place; a church is built over the well in the 4th century.",
     anchor:{quote:"Inde passus mille locus est, cui nomen Sechar, unde descendit mulier Samaritana ad eundem locum, ubi Iacob puteum fodit, ut de eo aquam impleret, et dominus noster Iesus Christus cum ea locutus est; ubi sunt et arbores platani, quas plantauit Iacob, et balneus, qui de eo puteo lauatur.",
       trans:"A thousand paces from there is a place called Sechar, from which the Samaritan woman came down to the same place where Jacob dug the well, to fill (her jar) with water from it, and our Lord Jesus Christ spoke with her. There are also plane trees there that Jacob planted, and a bath that is filled from that well.", transNote:"literal translation",
       where:"Itinerarium Burdigalense (the Bordeaux Pilgrim, 333 CE), ed. P. Geyer, CSEL 39 (1898), p. 20 (Wesseling 588). Latin from the archive.org scan's text layer, to check against the page image.",
       more:["Jerome, Letter 108.13 (404): Paula sees the church built around Jacob's well (Latin to quote).", "The Madaba Map (mid-6th century): ‘Here is Jacob's well’ (see the Byzantine card)."],
       alt:""}},
    {from:637, to:1099, name:"Jacob's Well", state:"active", blurb:"A church over the well.", basis:"To anchor (Arculf, c. 680, describes a cruciform church over the well; to quote)."},
    {from:1099, to:1187, name:"Jacob's Well (church)", state:"active", blurb:"A crusader church over the well.", basis:"al-Idrīsī (1154): ‘over it now is a fine church’ (see the Crusader card)."},
    ...perPeriod(1187, 1918, {name:"Jacob's Well (ruined church)", state:"ruin", blurb:"The church falls to ruin; the well is still visited.", basis:"To anchor (travellers)."}),
    {from:1918, to:1948, exactFrom:true, name:"Jacob's Well", state:"active", blurb:"Owned by the Greek Orthodox Church; a new church begun over it before the First World War stands unfinished.", basis:"To anchor."},
    {from:1948, to:1967, name:"Jacob's Well", state:"active", blurb:"In the unfinished Greek Orthodox church.", basis:"To anchor."},
    {from:1967, to:1995, name:"Jacob's Well", state:"active", blurb:"In the unfinished Greek Orthodox church.", basis:"To anchor."},
    {from:1995, to:2027, exactFrom:true, name:"Jacob's Well (Bir Yaʿqūb)", state:"active", blurb:"A Greek Orthodox monastery and church, completed in the 2000s.", basis:"The church itself (completion year to anchor)."}
  ]},
  {id:"joseph", at:[35.28506, 32.21328], side:"right", phases:[
    {from:333, to:637, exactFrom:true, name:"Joseph's Tomb", state:"active", blurb:"Shown to pilgrims at the foot of Gerizim by 333 CE.",
     anchor:{quote:"Ciuitas Neapoli … Ibi est mons Agazaren; ibi dicunt Samaritani Abraham sacrificium obtulisse … Inde ad pede montis ipsius locus est, cui nomen est Sechim. Ibi positum est monumentum, ubi positus est Ioseph in uilla, quam dedit ei Iacob pater eius.",
       trans:"The city of Neapolis … There is Mount Agazaren (Gerizim); there, the Samaritans say, Abraham offered the sacrifice … From there, at the foot of that mountain, is a place called Sechim (Shechem). There a tomb is placed, where Joseph was laid, in the estate that his father Jacob gave him.", transNote:"literal translation",
       where:"Itinerarium Burdigalense (the Bordeaux Pilgrim, 333 CE), ed. P. Geyer, CSEL 39 (1898), p. 20 (Wesseling 587–588). Latin from the archive.org scan's text layer, to check against the page image.",
       also:[{quote:"וְאֶת־עַצְמוֹת יוֹסֵף אֲשֶׁר־הֶעֱלוּ בְנֵי־יִשְׂרָאֵל מִמִּצְרַיִם קָבְרוּ בִשְׁכֶם בְּחֶלְקַת הַשָּׂדֶה אֲשֶׁר קָנָה יַעֲקֹב", rtl:"he",
         trans:"And the bones of Joseph, which the children of Israel brought up out of Egypt, buried they in Shechem, in the parcel of ground which Jacob bought", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917",
         where:"Joshua 24:32. The biblical tradition the pilgrims' tomb was identified with; it names Shechem, not this spot."}],
       more:["The Madaba Map (mid-6th century) marks ‘The (place) of Joseph’ (see the Byzantine card).", "Eusebius, Onomasticon (early 4th century), on Sychem and Joseph's tomb (Greek to quote)."],
       alt:"The tomb on the map is a tradition: the pilgrims of 333 were shown this place, and Jews, Samaritans, Christians and Muslims have honoured it since. Whether the biblical Joseph lies here cannot be shown; the present building is much later (dating to cite)."}},
    ...perPeriod(637, 1516, {name:"Joseph's Tomb", state:"active", blurb:"A tomb honoured by Samaritans, Jews, Christians and Muslims.", basis:"To anchor (travellers; Benjamin of Tudela c. 1170; Muslim writers on the tomb of Yūsuf)."}),
    {from:1516, to:1918, name:"Joseph's Tomb", state:"active", blurb:"A small domed tomb at the mouth of the valley.",
     anchor:{photo:{src:FP+"Tomb_of_Joseph_at_Shechem_1839%2C_by_David_Roberts.jpg", caption:"‘Tomb of Joseph at Shechem’, by David Roberts, 1839.", credit:"David Roberts, public domain", href:C+"Tomb_of_Joseph_at_Shechem_1839,_by_David_Roberts.jpg"},
       where:"Lithograph after David Roberts' drawing of April 1839, in The Holy Land, Syria, Idumea, Arabia, Egypt and Nubia (1842–1849; volume and plate to check).",
       more:["A Hebrew inscription at the tomb is recorded in 1847 (Commons file ‘Hebrew inscription at Joseph's Tomb, 1847’; source to check).", "The tomb was rebuilt in 1868 (date and source to check)."],
       alt:""}},
    {from:1918, to:1948, exactFrom:true, name:"Joseph's Tomb", state:"active", blurb:"A domed tomb visited by Jews, Samaritans and Muslims.", basis:"To anchor (Mandate-era records of the holy places)."},
    {from:1948, to:1967, name:"Joseph's Tomb", state:"active", blurb:"Under Jordanian rule.", basis:"To anchor."},
    {from:1967, to:1995, name:"Joseph's Tomb", state:"active", blurb:"Under Israeli rule; a Jewish study hall (yeshiva) is set up at the tomb in the 1980s.", basis:"To anchor."},
    {from:1995, to:2027, exactFrom:true, name:"Joseph's Tomb / Qabr Yūsuf", state:"active", blurb:"Listed by the 1995 agreement as a Jewish holy site in Area A; abandoned by the Israeli army in October 2000 and set on fire; since then visited by Jewish worshippers at night under army escort.",
     anchor:{quote:"While the protection of these sites, as well as of persons visiting them, will be under the responsibility of the Palestinian Police, a JMU shall function in the vicinity of, and on the access routes to, each such site, as directed by the relevant DCO.",
       transNote:"original English; ‘JMU’ is a joint (Israeli–Palestinian) mobile unit, ‘DCO’ a district coordination office",
       where:"Oslo II (28 September 1995), Annex I, Article V, ‘Jewish Holy Sites’. Appendix 4 lists them: ‘Joseph's Tomb (Nablus)’ and ‘Shalom Al Israel synagogue (Jericho)’. Text: Jewish Virtual Library.",
       more:["The same article: ‘Given the Jewish religious nature of such sites, Israeli plainclothes guards may be present inside such sites. The present situation and the existing religious practices shall be preserved.’", "October 2000: clashes at the tomb, an Israeli soldier killed, the army's withdrawal on 7 October and the burning of the site (each side's account to anchor).", "The tomb was set on fire again in October 2015 (to anchor)."],
       contested:true,
       alt:"Who says what. Jews and Samaritans hold it to be the tomb of the biblical Joseph, and Israeli governments have treated it as a Jewish holy site, as the 1995 agreement lists it. Some Palestinians identify it as the tomb of a local Muslim scholar, Shaykh Yūsuf Duwaykāt (who says so, and since when, to cite); Muslims have also honoured it as the tomb of the prophet Yūsuf. Palestinians object to the night visits as incursions into a Palestinian city; Israel says it is upholding access promised by the agreement (statements to cite)."}}
  ]}
];

const CITY_NAMES = [
  {from:-2000, to:-1550, name:"Sekmem (Shechem)"},
  {from:-1550, to:-1150, name:"Šakmu"},
  {from:-1150, to:-332,  name:"Shechem"},
  {from:-332,  to:-63,   name:"Sikima"},
  {from:-63,   to:72,    name:"Shechem (ruins)"},
  {from:72,    to:637,   name:"Neapolis"},
  {from:637,   to:1099,  name:"Nābulus"},
  {from:1099,  to:1187,  name:"Naples · Nābulus"},
  {from:1187,  to:1918,  name:"Nābulus"},
  {from:1918,  to:2027,  name:"Nablus · Nābulus · Shkhem"}
];

// All outlines are rough ovals, to replace with proper outlines.
// The town is on Tell Balata until the 2nd century BCE, and in the valley to the west from 72/73 CE: the map shows the move.
const EXTENTS = [
  {cls:"walled", from:-1900, to:-1150, ring:oval(35.2820, 32.2136, 0.0016, 0.0013)},
  {cls:"walled", from:-1150, to:-720,  ring:oval(35.2820, 32.2136, 0.0016, 0.0013)},
  {cls:"town",   from:-332,  to:-110,  ring:oval(35.2820, 32.2136, 0.0014, 0.0011)},
  {cls:"town",   from:72,    to:637,   ring:oval(35.2570, 32.2195, 0.0080, 0.0028)},
  {cls:"town",   from:637,   to:1918,  ring:oval(35.2614, 32.2190, 0.0045, 0.0020)},
  {cls:"sprawl", from:1918,  to:1948,  ring:oval(35.2600, 32.2195, 0.0090, 0.0040)},
  {cls:"sprawl", from:1948,  to:2027,  ring:[[35.2300,32.2300],[35.2550,32.2350],[35.2800,32.2280],[35.2950,32.2180],[35.2900,32.2060],[35.2650,32.2090],[35.2400,32.2120],[35.2280,32.2200],[35.2300,32.2300]]}
];

const NAMES = [
  {form:"Sekmem (s-k-m-m)", lang:"Egyptian", when:"19th c. BCE",
   anchor:"Stela of Khu-Sebek, Manchester Museum 3306 (see the Middle Bronze card). The hieroglyphs are still to transcribe; the reading as Shechem is usual, not certain."},
  {form:"Šakmu", lang:"Akkadian", when:"14th c. BCE",
   quote:"kur ša-ak-mi", trans:"the land of Šakmu", where:"Amarna letter EA 289, obverse 23 (CDLI P271091)"},
  {form:"שְׁכֶם Shekhem", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he",
   quote:"וַיִּבֶן יָרׇבְעָם אֶת־שְׁכֶם", trans:"Jeroboam built Shechem", where:"1 Kings 12:25",
   note:"Shekhem means ‘shoulder’ in Hebrew; Shechem is also the name of a man in Genesis 34."},
  {form:"Σίκιμα Sikima", lang:"Greek", when:"Hellenistic and Roman",
   quote:"Σίκιμά τε … καὶ Γαριζεὶν", trans:"Shechem and Gerizim", where:"Josephus, Antiquities 13.255",
   note:"Also Σίκειμα (Antiquities 11.340) and Συχέμ (Septuagint and Madaba Map)."},
  {form:"Μαβαρθά Mabartha", lang:"Aramaic (in Greek letters)", when:"1st c. CE",
   quote:"Μαβαρθὰ δ᾽ ὑπὸ τῶν ἐπιχωρίων", trans:"but Mabartha by the locals", where:"Josephus, Jewish War 4.449",
   note:"The local name of the place where Neapolis was founded; Pliny writes Mamortha (to check)."},
  {form:"Νεάπολις Neapolis", lang:"Greek (and Latin)", when:"From 72/73 CE",
   quote:"Φλαουΐας Νέας πόλεως τῆς Συρίας Παλαιστίνης", trans:"Flavia Neapolis in Syria Palaestina", where:"Justin Martyr, First Apology 1.1 (c. 150–155 CE)",
   note:"‘New city’; ‘Flavia’ for the Flavian emperors, Vespasian and his sons."},
  {form:"نابلس Nābulus", lang:"Arabic", when:"From the Early Islamic period to today", rtl:"ar",
   quote:"نابلس في الجبال كثيرة الزيتون", trans:"Nablus, in the mountains, has many olive trees", where:"al-Muqaddasī (985)",
   note:"Arabic has no p: Neapolis becomes Nābulus."},
  {form:"Naples, Neapolis", lang:"Crusader Latin and French", when:"12th c.",
   anchor:"The crusaders called the city Neapolis, in French Naples (to cite from the Council of Nablus canons, 1120, and William of Tyre)."},
  {form:"שכם Shkhem", lang:"Hebrew (modern)", when:"20th c. to today", rtl:"he",
   anchor:"Modern Hebrew usage calls Nablus by the biblical name (source to cite). Samaritans call it Shekhem too (to cite)."}
];
const NAME_MORE = [
  "Two places, two names: Shechem is the old city on the mound of Tell Balata; Nablus is the Roman new city of 72/73 CE, 2 km to the west. Modern Hebrew uses the old name for the new city.",
  "The Madaba Map (mid-6th century) labels the old site ‘Sychem, also Sikima and Salim’ (ToposText's English), linking it with the Salem of Genesis 33:18 as some read that verse.",
  "The nickname ‘Little Damascus’ (دمشق الصغرى) is already in al-Muqaddasī (985); the town is also called Jabal al-Nār, ‘mountain of fire’ (origin of the name to cite)."
];
const NAME_ALT = "Shekhem means ‘shoulder’ or ‘back’ in Hebrew, and is often taken to describe the city's place on the saddle between Ebal and Gerizim (who says so, to cite). The meaning of Mabartha (perhaps ‘passage’) is uncertain (to cite).";

ATLAS.addCity({
  id: "nablus", name: "Shechem–Nablus", title: "Shechem and Nablus through time",
  tri: [{t:"שכם", lang:"he"}, {t:"نابلس", lang:"ar"}, {t:"Shechem · Nablus"}],
  center: [35.2780, 32.2215], zoom: 13.4, start: 0.5,
  labelAt: [35.2560, 32.2265], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Shechem · Sikima · Neapolis · Nābulus · Nablus · Shkhem"
});
})();
