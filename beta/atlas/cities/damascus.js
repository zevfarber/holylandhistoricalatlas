// Damascus / Dimashq / ash-Shām: from the Amarna letters to today. Started 13 Dec 2026 (first lean pass, automatic pipeline; added
// from the borders map at Zev's request, 12 Dec). Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who
// ruled it. Anchors from Grok's report (holylandatlas-research/reports/damascus, 13 Dec 2026), applied 14 Dec. Never fill quotes in from memory.
// Removals, each its own stop (Zev, 10 and 12 Dec): 732 BCE (Tiglath-pileser III deports the people to Kir), 1401 (Timur sacks the
// city and carries off its craftsmen), 1860 (Christians killed, survivors flee), 2011–2024 (civil war; frame only, nothing claimed
// about who did what until each side is anchored, Zev 11 Dec). Jewish flight 1947–49 and the 1992 departure added 13 Dec at Zev's request; anchored from damascus-2, 14 Dec.
(function(){

const STOPS = [
  {name:"Bronze Age", from:-2000, to:-1000, ruler:"Local rulers, under Egypt in the Late Bronze Age", tint:"#e3c3a3", note:"A town stands in the Ghouta oasis on the Barada river. In the 14th century BCE the land of Upe and its town Dimashqa appear in the Amarna letters."},
  {name:"Aram-Damascus", from:-1000, to:-732, ruler:"The Aramaean kings of Damascus", tint:"#d4a8a8", note:"Damascus is the capital of an Aramaean kingdom, a rival and sometimes ally of Israel; its kings Hazael and Rezin appear in the Bible and in Assyrian records."},
  {name:"732 BCE", from:-732, to:-731, exact:true, ruler:"The Assyrian Empire", tint:"#d6c2a0", note:"The Assyrian king Tiglath-pileser III besieges Damascus in 733 BCE, deports people from the towns of its land, and in 732 annexes the kingdom. The Bible says he took the city, killed its king Rezin and carried its people to Kir."},
  {name:"Assyrian, Babylonian, Persian and Hellenistic", from:-731, to:-64, ruler:"Assyria, Babylon, Persia, then the Ptolemies and Seleucids", tint:"#c9b9a0", note:"Damascus is a provincial town under one empire after another; under the Seleucids it is rebuilt on a Greek grid plan."},
  {name:"Roman and Byzantine", from:-64, to:634, ruler:"Rome (from 64 BCE), then Byzantium", tint:"#c5b1d8", note:"A Roman city with a great temple of Jupiter and the colonnaded Straight Street. The Acts of the Apostles has Paul brought here after his vision on the road. The temple later becomes the church of John the Baptist."},
  {name:"Umayyad capital", from:634, to:750, ruler:"The Rashidun, then the Umayyad caliphs", tint:"#c9d6a6", note:"The Arabs take Damascus in 634–636. From 661 it is the capital of the Umayyad caliphate, and al-Walid I builds the Great Mosque on the site of the church (705–715)."},
  {name:"Abbasid to Mamluk", from:750, to:1401, ruler:"The Abbasids, Fatimids, Seljuks, Zengids, Ayyubids and Mamluks", tint:"#d4c5a0", note:"After 750 the capital moves to Iraq. Damascus withstands the Crusaders, is Nur al-Din's and Saladin's base, and under the Mamluks is the second city of their state."},
  {name:"1401", from:1401, to:1402, exact:true, ruler:"Timur", tint:"#d6c2a0", note:"Timur takes Damascus. His troops plunder it and the city burns; its scholars and craftsmen are carried off to Samarkand."},
  {name:"Late Mamluk and Ottoman", from:1402, to:1860, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"Damascus recovers. Under the Ottomans it is a provincial capital and the gathering point of the pilgrim caravan to Mecca."},
  {name:"1860", from:1860, to:1861, exact:true, ruler:"The Ottoman Empire", tint:"#d6c2a0", note:"In July 1860 the Christian quarter is attacked and burned; thousands of Christians are killed and many flee. The Ottoman government punishes those it holds responsible."},
  {name:"Late Ottoman", from:1861, to:1918, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Damascus is the capital of the province of Syria, linked by railway to the Hijaz and Beirut."},
  {name:"Faisal and the French Mandate", from:1918, to:1946, ruler:"The Arab government of Faisal (1918–20), then France", tint:"#b9c9d6", note:"Faisal rules from Damascus until the French take the city in July 1920. It is the capital of Syria under the French Mandate."},
  {name:"Syria", from:1946, to:1947, ruler:"The Syrian Republic", tint:"#a9c4b0", note:"Damascus is the capital of independent Syria from April 1946."},
  {name:"1947–1949", from:1947, to:1950, exact:true, ruler:"The Syrian Republic", tint:"#d6c2a0", note:"After the UN partition vote of November 1947 and through the 1948 war, Syria bars its Jews from leaving and restricts their property; a pogrom in Aleppo drives many Jews out of that city. In Damascus a Jew is killed by a mob in May 1948, and in August 1949 a bomb at the Menarsha synagogue kills twelve. Many of the city's Jews leave, most of them in secret."},
  {name:"Syria", from:1950, to:1992, ruler:"The Syrian Republic; from 1970 Hafez al-Assad", tint:"#a9c4b0", note:"Damascus is the capital of Syria. A small Jewish community remains in the old Jewish quarter, barred from emigrating."},
  {name:"1992", from:1992, to:1993, exact:true, ruler:"Hafez al-Assad", tint:"#d6c2a0", note:"Syria lifts the restrictions on travel for its Jews. By October 1994 nearly all of Syria's Jews, the community of Damascus among them, have left."},
  {name:"Syria", from:1993, to:2011, ruler:"Hafez al-Assad, then from 2000 his son Bashar", tint:"#a9c4b0", note:"Damascus is the capital of Syria; the old Jewish quarter is almost empty."},
  {name:"Civil war", from:2011, to:2024, ruler:"The Assad government", tint:"#d6c2a0", note:"War in Syria. Very many Syrians leave their homes, inside the country and abroad. In 2018, when government forces retake Eastern Ghouta, on the eastern edge of Damascus, tens of thousands leave the enclave. How it happened is told differently."},
  {name:"After Assad", from:2024, to:2026, ruler:"The Syrian transitional government", tint:"#a9c4b0", note:"In December 2024 Bashar al-Assad's government falls and he leaves the country."}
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

const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";
const PERIOD_ANCHORS = [
  {site:"city", status:"draft",
   shows:"Damascus is named in letters to Pharaoh in the 14th century BCE, and in Thutmose III's list of places a century earlier.", claim:"In the 14th century BCE Damascus appears in the Amarna letters, as Timašgi in the land of Ube and as Dimašqa. A century earlier Thutmose III lists it among the places of his campaign.",
   quote:"be-lí ki-i-me-e alu ti-ma-aš-gi i-na mâtu ú-be a-na šêpê-ka ḳa-ti-ḫi ù ki-ia-am alu ḳaṭ-na a-na šêpê-ka ḳa-ti-ḫu", rtl:"",
   trans:"O lord, as Timašgi in the land of Ube is at your feet, so too is Qaṭna at your feet", transNote:"from Knudtzon's German",
   where:"Amarna letter EA 53, lines 63–65 (Akizzi of Qaṭna to Pharaoh): J. A. Knudtzon, Die El-Amarna-Tafeln I (1915), p. 328 (transliteration), p. 329 (German).",
   also:[{quote:"[alu a-bi ù] alu di-maš-ḳa", rtl:"", trans:"and I stand in [Abi and] Dimašqa", where:"EA 197, line 21 (usually ascribed to Biryawaza): Knudtzon pp. 726–727."},
         {quote:"13 T-m-s-ḳu", rtl:"", trans:"no. 13, Damascus", where:"Thutmose III's list of places at Karnak, no. 13, as transcribed by W. M. Müller, Asien und Europa nach altägyptischen Denkmälern (1893), p. 162 (hieroglyphs not seen)."}],
   more:["W. L. Moran's English translation (The Amarna Letters, 1992) was not seen; his line numbers may differ slightly.", "Tell Ṣāliḥiyye, a Bronze Age mound in the eastern Ghouta, was excavated in 1952–53 (H. H. von der Osten, Die Grabung von Tell es-Salihiyeh, 1956; not seen)."],
   alt:""},
  {site:"city", status:"draft",
   shows:"Shalmaneser of Assyria calls Damascus the royal city of Hazael, whom he mocks as the son of a nobody. The Bible also knows Hazael as its king.", claim:"In the 9th century BCE Damascus is the royal city of an Aramaean kingdom. The Assyrian king Shalmaneser III names its king Hazael and says he shut him up in Damascus; the Bible tells of Hazael and of Israel's dealings with Damascus.",
   quote:"mḫa-za-aʾ-DINGIR DUMU la ma-ma-na", rtl:"",
   trans:"Hazael, son of a nobody, took the throne … I pursued (him) as far as Damascus, his royal city", transNote:"ORACC translation",
   where:"Shalmaneser III, statue from Assur, RIMA 3 A.0.102.40 i 25–ii 1 (A. K. Grayson 1996, pp. 117–119); ORACC RIAo Q004645. Older edition: R. W. Rogers, Cuneiform Parallels to the Old Testament (1912), p. 299.",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with 2 Kings 8:15 on Sefaria, 28 Dec 2026.", quote:"וַיָּמֹת וַיִּמְלֹךְ חֲזָהאֵל תַּחְתָּיו", rtl:"he", trans:"so that he died; and Hazael reigned in his stead", role:"later", where:"2 Kings 8:15 (JPS 1917, from Sefaria); Elisha in Damascus, 8:7."}],
   more:["The Tel Dan stela is often attributed to Hazael, but his name is not on the surviving stone; the attribution is an inference (A. Biran and J. Naveh, IEJ 45, 1995)."],
   alt:""},
  {site:"city", status:"draft", contested:true,
   shows:"Tiglath-pileser tells of a siege, of towns destroyed and of the land made into provinces. Only the Bible says that he took the city and sent its people to Kir.", claim:"In 733 BCE Tiglath-pileser III besieged Damascus and carried off people from the towns of its land; by 732 the kingdom was an Assyrian province. The Bible says he took the city, killed Rezin and carried its people to Kir. No Assyrian text describes the fall of the city itself or a deportation to Kir, and no Aramaean account survives.",
   quote:"For forty-five days I set up my camp around his city and confined him (there) like a bird in a cage … I carried off 800 people, with their possessions … Like tell(s) after the Deluge, I destroyed 591 cities of 16 districts of the land Damascus.", rtl:"", transNote:"translation of the editors",
   where:"Tiglath-pileser III, annals: H. Tadmor and S. Yamada, RINAP 1 (2011), no. 20, lines 1′–18′, p. 59; ORACC Q003433.",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with 2 Kings 16:9 on Sefaria, 28 Dec 2026.", quote:"וַיַּעַל מֶלֶךְ אַשּׁוּר אֶל־דַּמֶּשֶׂק וַיִּתְפְּשֶׂהָ וַיַּגְלֶהָ קִירָה וְאֶת־רְצִין הֵמִית", rtl:"he", trans:"and the king of Assyria went up against Damascus, and took it, and carried the people of it captive to Kir, and slew Rezin", role:"later", where:"2 Kings 16:9 (JPS 1917, from Sefaria)."},
         {quote:"[the land of Bīt-Ḫazāʾi]l (Damascus) in [its] en[tirety] … I annexed to the territory of Assyria … [eunuch]s of mine as provincial governors [over them]", rtl:"", where:"Tiglath-pileser III, summary inscription, RINAP 1 no. 42, lines 5′–8′, p. 105 (translation of the editors)."}],
   more:["The date 732 for the conquest comes from the Assyrian eponym chronicle (‘against Damascus’ for 733 and 732) and 2 Kings (RINAP 1, introduction)."],
   alt:"The Assyrian figures (800, 750, 550 captives) concern towns of the land of Damascus, not the city. The deportation of the city's people to Kir is told only in the Bible."},
  {site:"city", status:"draft",
   shows:"An Assyrian list names a governor of Damascus in 694 BCE. Strabo remembered the city as almost the most famous of the region under Persia.", claim:"After 732 BCE Damascus was the seat of an Assyrian governor. The Greek geographer Strabo, writing about 20 CE, calls it almost the most famous city of the region in Persian times.",
   quote:"ἔστι δὲ καὶ ἡ Δαμασκὸς πόλις ἀξιόλογος, σχεδόν τι καὶ ἐπιφανεστάτη τῶν ταύτῃ κατὰ τὰ Περσικά", rtl:"",
   trans:"Damascus too is a notable city, almost the most famous of those in this region in the Persian period",
   where:"Strabo, Geography 16.2.20 (Meineke's text, Perseus).",
   also:[{quote:"[m]⸢DINGIR⸣—[KI]-ia | [MIN] dim-maš-[qa]", rtl:"", trans:"Ilu-ittīya, [governor of] Damascus", where:"Assyrian eponym list, year 694 BCE (partly restored): SAAo Q004243."}],
   more:["The street grid of the old city is often called Hellenistic: J. Sauvaget, ‘Le plan antique de Damas’, Syria 26 (1949), pp. 314–358, reconstructed it from the modern street plan. A reconstruction, not a dated find."],
   alt:""},
  {site:"mosque", status:"draft",
   photo:{src:FP+"The_Jupiter_temple_in_Damascus.jpg?width=960", find:true, caption:"Columns of the propylaeum of the Roman temple of Jupiter, at the west end of Souq al-Hamidiyya.", credit:"Ai@ce, CC BY 2.0, via Wikimedia Commons", href:C+"The_Jupiter_temple_in_Damascus.jpg"},
   shows:"Columns of the temple of Jupiter still stand by the market. The book of Acts names the street called Straight.", claim:"Damascus was a Roman city with a great temple of Jupiter, whose gateway still stands. Acts names its ‘Straight’ street. The temple later became the church of John the Baptist.",
   quote:"Ἀναστὰς πορεύθητι ἐπὶ τὴν ῥύμην τὴν καλουμένην Εὐθεῖαν καὶ ζήτησον ἐν οἰκίᾳ Ἰούδα Σαῦλον ὀνόματι Ταρσέα", rtl:"",
   trans:"Arise, and go into the street which is called Straight, and enquire in the house of Judas for one called Saul, of Tarsus", transNote:"KJV",
   where:"Acts 9:11 (SBLGNT).",
   more:["No inscription naming Jupiter of Damascus was found in a free publication.", "The church of John (كنيسة يوحنا) is named by al-Balādhurī (see the Umayyad card)."],
   alt:""},
  {site:"mosque", status:"draft",
   photo:{src:FP+"The_Umayyad_Mosque,_Damascus,_Syria.jpg?width=960", find:true, caption:"The courtyard of the Umayyad Mosque.", credit:"Vyacheslav Argenberg, CC BY 4.0, via Wikimedia Commons", href:C+"The_Umayyad_Mosque,_Damascus,_Syria.jpg"},
   shows:"Al-Balādhurī preserves the promise of safety given to the people of Damascus and their churches. He also tells how a caliph later pulled down the church of John to enlarge the mosque.", claim:"The Arabs took Damascus in the 630s. al-Balādhurī, writing some 250 years later, gives the text of Khālid ibn al-Walīd's treaty, which promised its people safety for their lives, property and churches. Under the Umayyad caliph al-Walīd I the church of John was pulled down and taken into the Great Mosque, begun in 705.",
   quote:"هذا ما اعطى خلد بن الوليد اهل دمشق اذا دخلها اعطاهم امانا على انفسهم واموالهم وكنائسهم وسور مدينتهم لا يهدم ولا يسكن شىء من دورهم", rtl:"ar",
   trans:"This is what Khālid ibn al-Walīd would grant to the people of Damascus if he enters it: he gives them security for their lives, property and churches; the wall of their city shall not be demolished, nor shall any of their houses be occupied",
   role:"later", where:"al-Balādhurī, Futūḥ al-buldān, ed. M. J. de Goeje (1866), p. 121; English: P. K. Hitti, The Origins of the Islamic State (1916), p. 187.",
   also:[{quote:"ثمّ انّ الوليد بن عبد الملك جمعهم فى ايامه وبذل لهم مالا عظيما على ان يعطوه ايّاها فأبوا فقال لئن لم تفعلوا لاهدمنّها … فهدموها وادخلها فى المسجد", rtl:"ar", trans:"Then al-Walīd b. ʿAbd al-Malik, in his days, gathered them and offered them a great sum of money to give it to him, and they refused. He said: ‘If you do not, I shall demolish it’ … So they demolished it, and he brought it into the mosque.", where:"al-Balādhurī, ed. de Goeje, p. 125 (the church of John). An inscription of al-Walīd dated AH 86 (705 CE), as Balādhurī reports it: Hitti pp. 192–193."}],
   more:["Balādhurī gives two traditions of the conquest: the city surrendered on terms, or Khālid entered by force while Abū ʿUbayda entered by treaty; he judges the first more reliable (Hitti pp. 188–189).", "715, al-Walīd's death, as the completion date: no primary page seen."],
   alt:""},
  {site:"mosque", status:"draft",
   shows:"Ibn Baṭṭūṭa thought Damascus the most beautiful of cities.", claim:"Damascus remained a great city after the caliphs left. Ibn Baṭṭūṭa, arriving in 1326, wrote that it surpassed all lands in beauty.",
   quote:"ودمشق هى التى تفضل جميع البلاد حسنا وتتقدّمها جمالا وكلّ وصف وإن طال فهو قاصر عن محاسنها", rtl:"ar",
   trans:"Damascus is the city that surpasses all lands in beauty and goes before them in loveliness; every description, however long, falls short of its charms",
   where:"Ibn Baṭṭūṭa, Voyages, ed. and tr. C. Defrémery and B. R. Sanguinetti, vol. I (1853), pp. 187–188 (arrival 9 Ramaḍān 726 / August 1326). He quotes Ibn Jubayr (1184): ‘Damascus is the paradise of the East’.",
   alt:""},
  {site:"mosque", status:"draft", contested:true,
   photo:{src:FP+"Folio_358r._Siege_of_Damascus_in_1400_%28detail%29._Timur_watches_the_flames_as_the_city_burns._%E1%BA%92afarn%C4%81mah,_16th_century,_Shiraz_%28British_Library,_IO_Islamic_137%29.jpg?width=960", find:true, caption:"Timur watches Damascus burn: a painting in a Shiraz copy (1533) of Yazdī's Ẓafarnāma, the Timurid court history.", credit:"British Library, IO Islamic 137, f. 358r; public domain, via Wikimedia Commons", href:C+"Folio_358r._Siege_of_Damascus_in_1400_%28detail%29._Timur_watches_the_flames_as_the_city_burns._%E1%BA%92afarn%C4%81mah,_16th_century,_Shiraz_%28British_Library,_IO_Islamic_137%29.jpg"},
   shows:"Ibn Khaldūn says that Timur's men plundered Damascus and set it on fire. Timur's own court history and an Arab writer both tell of its craftsmen carried off.", claim:"In 1401 Timur took Damascus. The city was plundered and burned, and its scholars and craftsmen were carried off to Samarkand. No source gives their number. The Timurid court history calls the fire an accident; two Arabic writers, one of them Ibn Khaldūn, who was in Timur's camp, say the plunderers set it.",
   quote:"L'on sépara les gens de métier d'avec les autres, & on les partagea aux Emirs, avec ceux qu'on avoit tirés de la Ville, pour être conduits incessamment à Samarcande.", rtl:"",
   trans:"The craftsmen were separated from the others and divided among the emirs, with those who had been taken from the city, to be taken forthwith to Samarkand.",
   where:"Sharaf al-Dīn ʿAlī Yazdī, Ẓafarnāma (Timurid court history), French tr. Pétis de la Croix, Histoire de Timur-Bec III (1722), p. 340; on the fire, p. 345: ‘le feu se prit ainsi par accident dans la Ville’ (‘the fire thus started by accident in the city’).",
   also:[{quote:"ثم أطلق أيدي النّهّابة على بيوت أهل المدينة، فاستوعبوا أناسيها، وأمتعتها، وأضرموا النّار فيما بقي", rtl:"ar", trans:"Then he let loose the plunderers on the houses of the people of the city; they carried off all of its people and goods, and set fire to what remained", where:"Ibn Khaldūn, al-Taʿrīf, in Taʾrīkh Ibn Khaldūn (Dār al-Fikr), vol. 7, p. 735 (typed text, page image not seen)."},
         {quote:"وأخذ من دمشق أرباب الفضل وأهل الصنائع، وكل ماهر في فن من الفنون بارع", rtl:"ar", trans:"And he took from Damascus the men of learning and the craftsmen, everyone skilled and excellent in any art", where:"Ibn ʿArabshāh, ʿAjāʾib al-maqdūr (Calcutta 1817), p. 239; p. 240: ‘more than can be counted’ (typed text, page image not seen)."}],
   more:["W. J. Fischel, Ibn Khaldūn and Tamerlane (1952), translates Ibn Khaldūn's account (not seen)."],
   alt:"The Timurid history says the fire started by accident; Ibn Khaldūn and Ibn ʿArabshāh say the plunderers set it."},
  {site:"mosque", status:"draft",
   shows:"Ibn Ṭūlūn saw Sultan Selim arrive with his armies in 1516. In 1697 an English chaplain watched the great pilgrim caravan leave for Mecca.", claim:"In 1516 Damascus passed to the Ottomans. Under them it was a provincial capital and the starting point of the yearly pilgrim caravan to Mecca, which the English chaplain Henry Maundrell watched set out in 1697.",
   quote:"Very early this morning we went to see the yearly great pomp of the Hadgees setting out on their pilgrimage to Mecca", rtl:"", transNote:"original English",
   where:"H. Maundrell, A Journey from Aleppo to Jerusalem at Easter A.D. 1697 (1810 ed.), p. 171 (29 April 1697).",
   also:[{quote:"وفي بكرة يوم السبت مستهل رمضان منها، وصل ملك الروم سليم خان … إلى المصطبة لصيق القابون الفوقاني، في عساكر عظيمة لم نر مثلها", rtl:"ar", trans:"Early on Saturday, the first of Ramaḍān of this year, the king of the Rūm, Selīm Khān, arrived … at al-Maṣṭaba next to Upper al-Qābūn, with huge armies the like of which we had not seen", where:"Ibn Ṭūlūn, Mufākahat al-khillān (1998 ed.), p. 339 (typed text, page image not seen); 922 AH = September 1516."}],
   alt:""},
  {site:"city", status:"draft", contested:true,
   shows:"ʿAbd al-Qādir, who sheltered Christians, put the dead at 3,300. A Christian of the city put them at four to five thousand. The Ottoman envoy condemned the officials who had let it happen.", claim:"In July 1860 the Christian quarter of Damascus was attacked and burned. Thousands of Christians were killed; many took refuge in the citadel and in ʿAbd al-Qādir's houses, and many left. The numbers differ by source. The Ottoman government sent Fuad Pasha, who punished officials and rioters.",
   quote:"The number killed is not yet known, but it is estimated at 3,300.", rtl:"", transNote:"English translation as printed in 1860; Arabic original not seen",
   where:"Letter of ʿAbd al-Qādir al-Jazāʾirī (who sheltered Christians), in The Massacres in Syria (New York, 1860), p. 63. He says the outbreak began on 9 July after Muslims were punished for insulting Christians, and that Turkish soldiers made ‘common cause with the rioters’.",
   also:[{quote:"Dr. Meshakoh says that between four and five thousand have been butchered. Eleven or twelve thousand, mostly women and children, are in the great castle.", rtl:"", where:"Mikhāʾīl Mishāqa (US vice-consul, a Christian of Damascus), as relayed by the missionary W. M. Thomson, Beirut, July 1860: The Massacres in Syria, pp. 63–64."},
         {quote:"in allowing, or instigating, or even not preventing the outrages at Damascus, they had violated the law of the Koran, had trampled under foot the civil law of the empire", rtl:"", where:"Fuad Pasha, the Ottoman envoy, to the officials of Damascus, as reported in The Massacres in Syria, p. 86; ‘From 300 to 500 arrests were made’ (p. 87)."}],
   more:["C. H. Churchill, The Druzes and the Maronites under the Turkish Rule (1862), pp. 231–232 (OCR only): ‘6000’ killed and ‘20,000’ driven from their homes; the governor Ahmed Pasha shot, 56 citizens hanged.", "Scholarship on the causes: L. T. Fawaz, An Occasion for War (1994); E. Rogan, Arabica 51 (2004). Not seen. A Muslim Damascene account (al-Ḥasībī) is still to find."],
   alt:"Killed: about 3,300 (ʿAbd al-Qādir), 4,000–5,000 (Mishāqa), 6,000 (Churchill). Who was to blame is told differently: rioters and soldiers (ʿAbd al-Qādir), officials who allowed or instigated it (Fuad Pasha), ‘Mohammedan fanaticism’ (Churchill)."},
  {site:"city", status:"draft",
   photo:{src:FP+"T_E_Lawrence_and_the_Arab_Revolt_1916_-_1918_Q59646.jpg?width=960", find:true, caption:"Kadem (al-Qadam) station, the Damascus terminus of the Hijaz Railway, 1908.", credit:"J. H. Halladjian, Imperial War Museums Q 59646, public domain, via Wikimedia Commons", href:C+"T_E_Lawrence_and_the_Arab_Revolt_1916_-_1918_Q59646.jpg"},
   shows:"The station from which the Hijaz Railway ran to Medina, in the year that the line opened.", claim:"In the late Ottoman period Damascus was linked to Medina by the Hijaz Railway, opened on 1 September 1908.",
   quote:"Il primo settembre scorso segnò una data memorabile … di 1360 km. di strada ferrata da Damasco a Medina", rtl:"",
   trans:"Last 1 September marked a memorable date … 1,360 km of railway from Damascus to Medina",
   where:"A. Colasanti, Emporium XXIX (1909), p. 276.",
   more:["The opening date of the city-centre Hijaz station building was not found in a primary source."],
   alt:""},
  {site:"city", status:"draft", contested:true,
   photo:{src:FP+"Mouvement_d%27ind%C3%A9pendance_en_Syrie,_des_Arabes_se_joignent_aux_manifestations_de_Damas_-_btv1b53051456c.jpg?width=960", find:true, caption:"‘Independence movement in Syria’: a demonstration in Damascus, 1920.", credit:"Agence Rol, BnF Gallica, public domain, via Wikimedia Commons", href:C+"Mouvement_d%27ind%C3%A9pendance_en_Syrie,_des_Arabes_se_joignent_aux_manifestations_de_Damas_-_btv1b53051456c.jpg"},
   shows:"The Syrian Congress declared independence, for a Syria that included Palestine, and chose Faisal as king. Four months later a French general announced his victory.", claim:"On 7–8 March 1920 the Syrian Congress in Damascus declared Syria independent, with Faisal as king. In July 1920 French troops defeated the Syrian forces at Maysalun and entered Damascus, which became the capital of Syria under the French Mandate.",
   quote:"The complete and unblemished independence of our Syrian country in its natural boundaries including Palestine … We have chosen His Highness Amir Faysal … as the constitutional King of Syria", rtl:"", transNote:"English text as published by M. Khalil (1962); Arabic original dated 8 March",
   where:"General Syrian Congress, resolution of 7–8 March 1920: M. Khalil, The Arab States and the Arab League: A Documentary Record II (1962), pp. 4–7, via the Institute for Palestine Studies (palquest).",
   also:[{quote:"qui dans le dur combat du 24 Juillet, ont brisé la résistance de l'ennemi qui nous défiait depuis 8 mois", rtl:"", trans:"who in the hard fight of 24 July broke the resistance of the enemy who had defied us for 8 months", where:"General Gouraud, Ordre Général no. 22, Aley, 24 July 1920 (as transcribed on the Goybet family website; archival original not seen)."}],
   more:["October 1925: during the Syrian revolt, the French shelled quarters of Damascus. The French foreign ministry said shells were fired ‘at a very slow rate’ at rebel assembly points (communiqué of 4 Nov 1925); the war minister told parliament ‘La ville de Damas n'a pas été bombardée’ (20 Dec 1925); the Damascus municipality counted 1,456 victims. All quoted in A. Ruscio, histoirecoloniale.net (2025); originals not seen.", "M. Provence, The Great Syrian Revolt (2005)."],
   alt:"No Syrian statement of July 1920 or 1925 in its own words has been found yet."},
  {site:"city", status:"draft",
   shows:"The Syrian president's speech and a news report of April 1946 mark the departure of the last foreign troops.", claim:"On 17 April 1946 the last French troops had left and Syria celebrated its independence in Damascus.",
   quote:"The Associated Press Damascus correspondent reports that hundreds of thousands of cheering Syrians are celebrating the evacuation.", rtl:"", transNote:"original English (OCR corrected)",
   where:"Chronicle (Levin, New Zealand), 20 April 1946, p. 5, ‘Syria Free of Foreign Troops’ (AP), via Papers Past.",
   also:[{quote:"Today, the bright sun of liberty shines on your homeland, so only your flag flutters and only your banner rises high in its skies.", rtl:"", where:"President Shukri al-Quwatli, speech of 17 April 1946, in English translation (Damascus History Foundation); Arabic original not seen."}],
   alt:""},
  {site:"jewish", status:"draft", contested:true,
   photo:{src:FP+"Bait_Farhy_Al-Moalem_-_Jewish_Quarter_Damascus.jpg?width=960", caption:"Bayt Farḥī, a house of the old Jewish quarter of Damascus, in 2009.", credit:"kareem mayan, CC BY-SA 2.0, via Wikimedia Commons", href:C+"Bait_Farhy_Al-Moalem_-_Jewish_Quarter_Damascus.jpg"},
   shows:"The American Jewish Year Book reports arrests, confiscations and a proposed death penalty for fleeing to Palestine. Syria's prime minister condemned the bombing of the synagogue. A later Israeli law speaks of the ‘departure and expulsion’ of Jews from Arab countries.", claim:"In 1947–49 Syria barred its Jews from emigrating and restricted their property, while many left in secret. In August 1949 a bomb at the Menarsha synagogue in Damascus killed twelve Jews; the Syrian government condemned the attack and arrested suspects. No formal expulsion of Syria's own Jews has been found: Jewish reports of the time speak of flight and emigration, and an Israeli law of 2014 marks ‘the departure and expulsion’ of the Jews of the Arab countries.",
   quote:"Numerous arrests, confiscations of property, and a vicious anti-Jewish press attack culminated in the bombing on August 6, 1949, of the synagogue in the Jewish quarter of Damascus.", rtl:"", transNote:"original English",
   where:"American Jewish Year Book 52 (1951), p. 420. It counts the Jews of Damascus in July 1950 at ‘4,000-4,500’; AJYB 50 (1949), p. 441, had said ‘2,000 were still left in Damascus’ in 1947–48. The figures conflict.",
   also:[{quote:"He stated to a representative of the United States Legation at Damascus that the bombing was an attack on the authority of the government and an affront to its prestige. He asserted that every means was being employed to discover the criminals responsible and bring them to trial.", rtl:"", where:"Syrian Prime Minister Muḥsin al-Barāzī, as relayed by JTA, 8 August 1949 (from Reuters); the Arabic was not seen. JTA, 11 August 1949: police arrested 11 youths, and ‘some of the suspects had confessed’."},
         {quote:"The Syrian Government's fanaticism reached the point of introducing a Bill on March 23, 1947, recommending imposition of the death penalty on any Jew attempting to cross to Palestine illegally … The penalty was later changed to imprisonment with hard labor.", rtl:"", where:"American Jewish Year Book 49 (1948), p. 468. JTA, 23 December 1948 (Reuters, Damascus): ‘The Syrian Cabinet today decided to prohibit Syrian Jews from selling their property in Syria’."},
         {quote:"מדי שנה, ביום 30 בנובמבר, יקוים יום לציון היציאה והגירוש של היהודים מארצות ערב ומאיראן", rtl:"he", trans:"Every year, on 30 November, a day shall be held to mark the departure and expulsion of the Jews from the Arab countries and from Iran", where:"Israel, Law of the Day to Mark the Departure and Expulsion of the Jews from the Arab Countries and Iran, 5774–2014, Sefer ha-Ḥukkim 5774, p. 585, §1(a). It does not name Syria."}],
   more:["After the partition vote, AP reported from Damascus on 2 December 1947 that ‘Damascus, the capital, was quiet’; the violence of those days was in Aleppo (AJYB 50, p. 441). In Damascus ‘one Jew was killed by a “student” mob’ after 15 May 1948 (same page).", "Under Ḥusnī al-Zaʿīm in 1949 Jews were briefly allowed to emigrate, ‘but only to Lebanon’ (JTA, 8 May 1949).", "The bombing is dated 6 August (JTA, AJYB) or 5 August, the eve of the Sabbath (later accounts). First reports gave 6–7 dead, later ones 12.", "A Syrian outlet (Enab Baladi, 2021) names the attackers as members of the ‘Arab Redemption Phalanges’, released about a year later for lack of evidence.", "Scholarship: N. Stillman, The Jews of Arab Lands in Modern Times (1991); W. Zenner, A Global Community (2000); M. Laskier on Syria. Not seen."],
   alt:"Whether this was flight or expulsion is told differently. Contemporary Jewish reports speak of Jews fleeing and emigrating while Syria barred them from leaving; Israeli law speaks of ‘departure and expulsion’; a Syrian official later explained the ban: ‘If we let them go, they will go to Israel’ (JTA, 19 October 1994, at third hand)."},
  null, // Syria 1950–1992
  {site:"jewish", status:"draft", contested:true,
   shows:"The White House welcomed the end of Syria's travel limits on its Jews. Syria's foreign minister insisted that this was travel, not emigration. Two years later 3,800 of 4,000 had left.", claim:"In April 1992 Syria lifted the restrictions on travel and property for its Jews. Syria called it freedom of travel, not emigration; within two and a half years nearly all of Syria's Jews had left.",
   quote:"We are pleased to have obtained official confirmation from the Syrian Government on Saturday of the lifting of restrictions on travel and disposition of property for the Syrian Jewish community.", rtl:"", transNote:"original English",
   where:"Statement by White House Press Secretary Fitzwater, 27 April 1992, Public Papers of the Presidents: George Bush 1992, Book I, pp. 648–649.",
   also:[{quote:"The matter deals with the freedom of travel for Syrian citizens and not emigration.", rtl:"", where:"Syrian Foreign Minister Fārūq al-Sharʿ, quoted by SANA as relayed by JTA, 29 April 1992 (Arabic not seen). He said Assad had ‘directed the concerned authorities to facilitate the travel of all citizens regardless of their religion’."},
         {quote:"an emigration which began in April 1992 and has brought 3,800 of Syria's 4,000 Jews out of the country", rtl:"", where:"JTA, 18 October 1994. Figures are for all of Syria (Damascus, Aleppo, Qamishli); no Damascus-only count was found. US State Department, Country Reports 1994: ‘the remaining 300-member Jewish community’."}],
   more:["President Bush to Prime Minister Shamir, 28 April 1992: ‘the door will now be open for any members of the Syrian Jewish community to leave Syria if they desire to do so’ (Jewish Virtual Library transcription).", "The Syrian negotiator Muwaffaq al-ʿAllāf, 27 April 1992: ‘We do not have the so-called problem of the Jewish community in Syria … We do not classify our citizens on the basis of their religion’ (JTA, 28 April 1992)."],
   alt:"Syria described the change as freedom of travel for all citizens; Jewish and US sources describe it as the opening that let the community leave."},
  null, // Syria 1993–2011
  {site:"city", status:"draft", contested:true,
   shows:"The UN counted those who left Eastern Ghouta, and its commission saw a war crime in the evacuations. Syria's state news agency described terrorists and their families leaving.", claim:"In the war in Syria, very many people left their homes. When government forces retook Eastern Ghouta, east of Damascus, in 2018, some 92,000 people left through the corridors for camps near Damascus and some 66,000 were taken by bus to the north-west. The UN Commission of Inquiry called the forced evacuations a war crime; the government called them the departure of terrorists and their families.",
   quote:"since the onset of evacuations on 22 March some 66,000 evacuees have been transported to Idleb and Aleppo governorates … some 92,338 individuals have left the enclave through established corridors to nine IDP sites in Rural Damascus", rtl:"", transNote:"original English",
   where:"UN OCHA, Syrian Arab Republic: Response to the East Ghouta Crisis in Rural Damascus, Situation Report No. 4 (12–18 April 2018), ReliefWeb.",
   also:[{quote:"For each civilian in eastern Ghouta unable to decide freely on his or her movement or destination, there are reasonable grounds to believe that the agreement to evacuate him or her constitutes the war crime of forced displacement.", rtl:"", where:"UN Commission of Inquiry on Syria, The siege and recapture of eastern Ghouta, A/HRC/38/CRP.3 (20 June 2018), para. 70. Residents' testimony, paras 61–69: a woman in Douma said she and others ‘did not trust’ the government."},
         {quote:"Procedures to have the terrorists of ‘Jaish al-Islam’ and their families leave the city of Douma in Eastern Ghouta … in preparation for the clearing the city from terrorists and the return of all the state's institutions to it.", rtl:"", where:"SANA (Syrian state news agency), as carried by Syrian Times, 2 April 2018."}],
   more:["The same UN report (paras 56–58) records shelling of Damascus by the armed groups, e.g. at Kashkol on 20 March 2018 (‘At least 44 civilians were killed’), and arrests and torture by armed groups in Douma.", "Yarmouk and wider figures for Damascus: still to find."],
   alt:"The government and the UN describe the same departures differently: ‘terrorists and their families’ leaving (SANA) and forced displacement of civilians (UN Commission of Inquiry)."},
  {site:"mosque", status:"draft",
   photo:{src:FP+"Syrians_celebrate_the_fall_of_Assad_at_the_Umayyad_mosque,_14_December_2024.jpg?width=960", find:true, caption:"Friday prayers at the Umayyad Mosque, 14 December 2024, after the fall of Assad.", credit:"Voice of America, public domain, via Wikimedia Commons", href:C+"Syrians_celebrate_the_fall_of_Assad_at_the_Umayyad_mosque,_14_December_2024.jpg"},
   shows:"Russia's announcement that Assad had left the country, and the opposition's statement that Damascus was free. The photo shows Friday prayers a week later.", claim:"On 8 December 2024 opposition forces entered Damascus and Bashar al-Assad left the country.",
   quote:"В результате состоявшихся переговоров Б.Асада с рядом участников вооруженного конфликта на территории САР он принял решение оставить президентский пост и покинул страну, дав указание осуществить передачу власти мирным путем.", rtl:"",
   trans:"As a result of negotiations between B. Assad and a number of participants in the armed conflict on the territory of the SAR, he decided to leave the presidential post and left the country, giving instructions to carry out the transfer of power peacefully.",
   where:"Russian Foreign Ministry, statement no. 2396-08-12-2024, 8 December 2024 (mid.ru).",
   also:[{quote:"تحرير مدينة دمشق وإسقاط الطاغية بشار الأسد، وإطلاق سراح جميع المعتقلين المظلومين في سجون النظام", rtl:"ar", trans:"the liberation of the city of Damascus and the overthrow of the tyrant Bashar al-Assad, and the release of all the wrongly detained in the regime's prisons", where:"‘Statement no. 1’ of the opposition's operations room, read on Syrian state television on the morning of 8 December 2024, as quoted in the press (e.g. info3.com)."}],
   alt:""}
];

const SITES = [
  {id:"city", at:[36.3100, 33.5098], side:"right", phases:[
    ...perPeriod(-2000, -64, {name:"Damascus", state:"active", blurb:"The town in the Ghouta oasis on the Barada. Where exactly it stood before the Roman city is not known from excavation.", known:"consensus", basis:"Amarna letters and Assyrian texts name it; no Bronze or Iron Age levels have been published from under the old city."}),
    ...perPeriod(-64, 2027, {name:"The walled city", state:"active", blurb:"The old city within its walls.", known:"general", basis:"The site itself."})
  ]},
  {id:"mosque", at:[36.30667, 33.51139], side:"left", phases:[
    ...perPeriod(-1000, -64, {name:"Temple of Hadad", state:"active", blurb:"The temple of the Aramaean storm god is thought to have stood here. Position approximate.", known:"consensus", basis:"Scholarly reconstruction; no excavated evidence on the site."}),
    ...perPeriod(-64, 634, {name:"Temple of Jupiter, then church of St John", state:"active", blurb:"The Roman temple enclosure, later a church.", known:"consensus", basis:"Surviving walls and gates; to anchor."}),
    ...perPeriod(634, 2027, {name:"Umayyad Mosque", state:"active", blurb:"The Great Mosque of Damascus, built 705–715.", known:"general", basis:"The building itself."})
  ]},
  {id:"citadel", at:[36.30194, 33.51167], side:"left", phases:[
    ...perPeriod(1076, 2027, {name:"Citadel", state:"active", blurb:"The fortress at the northwest corner of the old city, rebuilt by the Ayyubids.", known:"consensus", basis:"The building itself; to anchor its dates."})
  ]},
  {id:"straight", at:[36.31739, 33.50949], side:"right", phases:[
    ...perPeriod(-64, 2027, {name:"Straight Street and Bab Sharqi", state:"active", blurb:"The Roman east–west street and its eastern gate.", known:"consensus", basis:"Acts 9:11; the gate itself (to anchor)."})
  ]},
  {id:"jewish", at:[36.31291, 33.50803], side:"right", phases:[
    ...perPeriod(1402, 2027, {name:"Jewish quarter (Harat al-Yahud)", state:"active", blurb:"The old Jewish quarter in the southeast of the walled city. Position approximate.", known:"general", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-2000, to:-64, name:"Dimashqa · Dammeśeq"},
  {from:-64,   to:634, name:"Damascus"},
  {from:634,   to:2027, name:"Dimashq · ash-Shām"}
];

const EXTENTS = [
  {cls:"walled", from:-64, to:2027, ring:oval(36.3080, 33.5105, 0.0090, 0.0045)}
];

const NAMES = [
  {form:"Timašgi / Dimašqa · T-m-s-ḳu", lang:"Akkadian / Egyptian", when:"15th–14th c. BCE", anchor:"EA 53:63 ‘ti-ma-aš-gi’ and EA 197:21 ‘di-maš-ḳa’ (Knudtzon 1915, pp. 328, 726); Thutmose III's list no. 13 (Müller 1893, p. 162)."},
  {form:"דַּמֶּשֶׂק Dammeśeq", lang:"Hebrew", when:"Iron Age", anchor:"2 Kings 16:9 ‘דַּמֶּשֶׂק’; Genesis 14:15; the form דַּרְמֶשֶׂק Darmeśeq, 1 Chronicles 18:5."},
  {form:"Δαμασκός Damaskos", lang:"Greek", when:"Hellenistic on", anchor:"Strabo 16.2.20 ‘ἡ Δαμασκὸς’; Acts 9:10 ‘ἐν Δαμασκῷ’."},
  {form:"دمشق Dimashq / الشام ash-Shām", lang:"Arabic", when:"From the 7th c.", anchor:"al-Balādhurī, ed. de Goeje p. 121 ‘اهل دمشق’; Ibn Baṭṭūṭa I p. 187 ‘مدينة دمشق الشام’."}
];
const NAME_MORE = ["The origin of the name is not known. W. M. Müller (Asien und Europa, 1893, p. 234) held that the form without r is the older, pre-Aramaic one, and that the Aramaic and biblical Darmeśeq inserted the r. Other views (e.g. in W. T. Pitard, Ancient Damascus, 1987) are not yet seen."];
const NAME_ALT = "Locally the city is often called ash-Shām, the name of the whole region of Syria.";

ATLAS.addCity({
  id: "damascus", name: "Damascus", title: "Damascus through time",
  tri: [{t:"דמשק", lang:"he"}, {t:"دمشق", lang:"ar"}, {t:"Damascus"}],
  center: [36.3080, 33.5105], zoom: 14.0, start: 0.3,
  labelAt: [36.3080, 33.5135], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Dimashqa · Dammeśeq · Damaskos · Dimashq · ash-Shām"
});
})();
