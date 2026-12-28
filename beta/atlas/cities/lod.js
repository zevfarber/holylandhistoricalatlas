// Lod / Lydda / Diospolis / al-Ludd: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// 15 Dec 2026: anchors applied from Grok's report (holylandatlas-research/reports/lod/), written through the xAI API as a test:
// no page scans, so quotes are as Grok saw them on the web pages named and are still to check on the printed page.
// Never fill quotes in from memory. Ottoman stop: nothing quotable found yet (left unanchored).
// 16 Dec removal audit: new stop 43 BCE (Cassius sells the people of Lydda; Antony frees them). Cestius 66 CE burning and Vespasian 68 CE stay on the Roman card. Brief lod-2.
// The town has stayed in one place; the ancient mound (Tel Lod) lies under its north-east. July 1948 has its own contested stop.
(function(){

const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Canaanite", from:-1500, to:-1000, ruler:"Canaanite towns under Egyptian rule", tint:"#e6d3b0", note:"A settlement stands on the mound of Tel Lod in the Late Bronze Age: its pottery, of about 1300 BCE, has been found there. Lod is usually recognised in the list of towns of Pharaoh Thutmose III (15th century BCE), though the reading is not certain."},
  {name:"Iron Age and Persian", from:-1000, to:-332, ruler:"Israel and Judah, then Assyria, Babylon and the Persian Empire", tint:"#cba3b3", note:"The Bible counts Lod among the towns of Benjamin, and ‘the children of Lod, Hadid, and Ono’ among those who returned from Babylon."},
  {name:"Hellenistic", from:-332, to:-63, ruler:"The Ptolemies and Seleucids, then the Hasmoneans (from 145 BCE)", tint:"#b7c8c0", note:"Lydda is a district of Samaria until the Seleucid king Demetrius II adds it to Judea in 145 BCE."},
  {name:"Roman (Hyrcanus II)", from:-63, to:-43, ruler:"Rome, through the high priest Hyrcanus II", tint:"#c5b1d8", note:"After Pompey's conquest Lydda stays a Jewish district town under Rome's client, the high priest Hyrcanus II."},
  {name:"43 BCE", from:-43, to:-42, ruler:"Rome (Cassius)", tint:"#d6c2a0", note:"The Roman general Cassius, raising money for the civil war, ‘reduces to servitude’ Lydda and three other Judean towns that were slow to pay. Josephus gives no number, and translators differ on whether whole towns or their officials were sold. In 41 BCE Mark Antony orders all those Cassius sold set free; no source says whether they came back."},
  {name:"Roman", from:-42, to:330, ruler:"Rome (Herod, then the province of Judaea / Syria Palaestina)", tint:"#c5b1d8", note:"Lydda is the head of one of Judea's districts and, after 70 CE, a seat of rabbinic learning. By 207/8 CE it is a Roman city, striking coins as Diospolis. A large mosaic floor of about 300 CE was found here."},
  {name:"Byzantine", from:330, to:636, ruler:"The Eastern Roman (Byzantine) Empire", tint:"#d4bfd8", note:"Diospolis is the city of Saint George: about 530 a pilgrim's guide says he was martyred here and that his body lies here. A synod of bishops meets here in the early 5th century and clears the monk Pelagius."},
  {name:"Early Islamic", from:636, to:1099, ruler:"The caliphates (Rashidun, Umayyad, Abbasid, Fatimid)", tint:"#c9d6a6", note:"Al-Ludd is overshadowed by the new capital, Ramla, founded a mile away in the early 8th century. About 985 al-Muqaddasi finds a great mosque here and the ‘wonderful church’ of Saint George."},
  {name:"Crusader", from:1099, to:1191, ruler:"The Kingdom of Jerusalem (Saladin from 1187)", tint:"#d6b8a8", note:"The Crusaders make Lydda, the town of Saint George, a bishop's seat. Saladin takes the area in 1187."},
  {name:"1191", from:1191, to:1192, exact:true, ruler:"The Ayyubids (Saladin), at war with the Third Crusade", tint:"#d6c2a0", note:"As the Third Crusade advances from Jaffa, Saladin has Lydda's church and Ramla's citadel torn down, and orders the people of both places to move to inhabited places; few remain."},
  {name:"Ayyubid and Mamluk", from:1192, to:1516, ruler:"The Ayyubids, then the Mamluks", tint:"#d6b8a8", note:"Under the Mamluks, Sultan Baybars builds the bridge of Jisr Jindas north of the town in 1273; its inscription still stands."},
  {name:"Ottoman", from:1516, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Al-Ludd is a market town of Muslims and Christians. The Greek Orthodox church of Saint George is rebuilt in the 1870s beside the town's great mosque."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Lydda is the country's railway junction and, from the 1930s, the site of its main airport. It is a town of Muslims and Christians: about 8,000 people in 1922 and about 17,000 in 1945 (figures to check on the page)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War: the end of the Mandate and the 1948 war", tint:"#d6c2a0", note:"Israeli forces take Lydda in Operation Dani, 10–14 July 1948. Within days nearly all its people and the refugees sheltering in it, some 50,000, go east on foot in great heat toward the Arab Legion's lines; about 1,000 remain. Yitzhak Rabin wrote that they were driven out on Ben-Gurion's signal; Yigal Allon called that account false. The card gives the words."},
  {name:"Lod", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The Arabs who remain live behind fences under military rule until 1949; Jewish immigrants are settled in the town, now called by its Hebrew name Lod. It has some 94,000 people today, over a quarter of them Arabs."}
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
  {site:"tel", status:"draft",
   shows:"Pottery and other finds told the excavator that people lived at Lod in the Late Bronze Age, a little west of where they were digging.", claim:"A Late Bronze Age settlement stood on Tel Lod, the mound under the north-east of today's city.",
   quote:"They indicate that a Late Bronze Age settlement existed at Lod; however, the finds show that the settlement was west of Area A.", rtl:"",
   where:"E. Yannai, ‘Archaeological Finds from the Biblical Periods at Lod (Bronze Age, Iron Age, and Persian Period)’, Lod, Lydda, Diospolis 2 (2024), of Late Bronze sherds, among them a Cypriot bowl with ‘parallels in various thirteenth-century BCE assemblages’; a tomb of ‘ca. 1300 BCE’ was dug nearby in 1991.",
   more:["Thutmose III's list of towns (15th century BCE): no. 64, Rṯn, is usually read as Lod. Seen only in a web transcription; the hieroglyphs are still to check, and the list numbers differ between editions.", "E. van den Brink et al., ‘Excavations at Tel Lod’, ʿAtiqot 82 (2015), pp. 141–218: the older layers of the mound."],
   alt:""},
  {site:"tel", status:"draft",
   shows:"The lists in Ezra and Chronicles name Lod together with its neighbour Ono, and count its people among those who came back from Babylon.", checked:"28 Dec 2026", state:"The Hebrew compared with Ezra 2:33 on Sefaria, 28 Dec 2026.", claim:"The Bible knows Lod as a town of Benjamin, grouped with Ono and Hadid, and as a home of those who came back from Babylon.",
   quote:"בְּנֵי-לֹד חָדִיד וְאוֹנוֹ, שְׁבַע מֵאוֹת עֶשְׂרִים וַחֲמִשָּׁה.", rtl:"he",
   trans:"The children of Lod, Hadid, and Ono, seven hundred twenty and five.", transNote:"JPS 1917, from Mechon-Mamre",
   where:"Ezra 2:33.",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with 1 Chronicles 8:12 on Sefaria, 28 Dec 2026.", quote:"וּבְנֵי אֶלְפַּעַל, עֵבֶר וּמִשְׁעָם וָשָׁמֶד; הוּא בָּנָה אֶת-אוֹנוֹ, וְאֶת-לֹד וּבְנֹתֶיהָ.", rtl:"he",
     trans:"And the sons of Elpaal: Eber, and Misham, and Shemed, who built Ono, and Lod, with the towns thereof.",
     where:"1 Chronicles 8:12 (JPS 1917). Also Nehemiah 11:35: ‘Lod, and Ono, Ge-harashim’."}],
   more:["Yannai (2024) reports Iron Age and Persian-period sherds in place at the bottom of a section on the mound, under Roman floors."],
   alt:""},
  {site:"town", status:"draft",
   shows:"A Seleucid king's letter, as First Maccabees gives it, moves the district of Lydda from Samaria to Judea.", claim:"In 145 BCE the Seleucid king confirmed the district of Lydda, until then part of Samaria, as belonging to Judea.",
   quote:"ἑστάκαμεν οὖν αὐτοῖς τά τε ὅρια τῆς Ἰουδαίας καὶ τοὺς τρεῖς νομοὺς, Ἀφαίρεμα καὶ Λύδδαν καὶ Ραμαθέμ, οἵτινες προσετέθησαν τῇ Ἰουδαίᾳ ἀπὸ τῆς Σαμαρείτιδος", rtl:"",
   trans:"We have confirmed as their possession both the territory of Judea and the three districts of Aphairema and Lydda and Rathamin; the latter … were added to Judea from Samaria.", transNote:"NRSV",
   where:"1 Maccabees 11:34: a letter of King Demetrius II, dated in the chapter to year 167 of the Seleucid era (145 BCE).",
   more:[], alt:""},
  null,
  {site:"town", status:"draft", contested:true,
   shows:"Josephus says that Cassius sold the people of Lydda into slavery. He also quotes a letter in which Mark Antony orders those whom Cassius had sold to be set free.", claim:"In 43 BCE Cassius, raising 700 talents from Judea, ‘reduced to servitude’ four towns, among them Lydda. Josephus gives no number, and no source says the people came back.",
   quote:"ἐπιπράσκοντο δ᾽ αὔτανδροι ὅσοι τῶν ἄλλων πόλεων ἐπιμεληταί, καὶ τέσσαρας πόλεις ἐξηνδραπόδισε τότε Κάσσιος, ὧν ἦσαν αἱ δυνατώταται Γόφνα τε καὶ Ἀμμαοῦς, πρὸς ταύταις δὲ Λύδδα καὶ Θάμνα.", rtl:"",
   trans:"But the officials of the other cities, every last man of them, were sold as slaves, and at that time Cassius reduced to servitude four cities, of which the most important were Gophna and Emmaus, the others being Lydda and Thamna.", transNote:"R. Marcus, Loeb Josephus VII (1943), pp. 595–597",
   where:"Josephus, Jewish Antiquities 14.275 (Loeb pp. 596–597). The parallel, Jewish War 1.222, names only Gophna and Emmaus and ‘two other places of less importance’.",
   also:[{quote:"ἐξέθηκα δὲ καὶ γράμματα κατὰ πόλεις, ὅπως εἴ τινες ἐλεύθεροι ἢ δοῦλοι ὑπὸ δόρυ ἐπράθησαν ὑπὸ Γαΐου Κασσίου ἢ τῶν ὑπ᾽ αὐτῷ τεταγμένων ἀπολυθῶσιν οὗτοι", rtl:"",
     trans:"And I have also sent notices throughout the cities that if any persons, whether freemen or slaves, were sold at auction by Gaius Cassius or by those subordinate to him, they shall be released", transNote:"R. Marcus, Loeb Josephus VII (1943), p. 615",
     where:"Mark Antony to Hyrcanus II, 41 BCE, in Josephus, Jewish Antiquities 14.313; the same order in his edict to Tyre, 14.321 (Loeb pp. 618–619)."}],
   more:["Whole town or only some? The sentence before is read two ways: Marcus has the officials sold, ‘every last man of them’; Whiston (1737) has ‘the curators of the other cities, with their citizens’. E. Schürer (1890, p. 386): ‘The inhabitants of the towns of Gophna, Emmaus, Lydda, and Thamna, because they could not contribute their share, were sold by Cassius as slaves.’", "Year: Schürer (pp. 337–338, 386) gives 43 BCE; Marcus (Loeb p. 597 n. g) says it may be 43 or the first half of 42 BCE.", "F. E. Udoh, To Caesar What Is Caesar's (2005; open access 2020), ch. 3, discusses the levy; page and wording not yet checked.", "66 and 68 CE: Cestius found Lydda empty because its people were in Jerusalem for Sukkot, killed fifty and burnt the town (War 2.515–516); Vespasian settled people who had surrendered there (War 4.444). Neither is a removal."],
   alt:""},
  {site:"town", status:"draft",
   photo:{src:FP+"Lod_Mosaic_19.jpg?width=960", find:true, caption:"The Lod mosaic, a Roman floor of about 300 CE found in 1996.", credit:"Talmoryair, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Lod_Mosaic_19.jpg"},
   shows:"Lydda headed a district of Judea, by Josephus' list. By 207/8 its coins carry a new name, Diospolis. The mosaic comes from a rich house of about 300.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", claim:"Lydda headed one of the districts of Judea on the eve of the revolt of 66 CE, and by 207/8 was a Roman city named Diospolis.",
   quote:"αἱ λοιπαὶ δὲ μετ’ αὐτὴν διῄρηνται τὰς τοπαρχίας, Γόφνα δευτέρα καὶ μετὰ ταύτην Ἀκράβετα, Θάμνα πρὸς ταύταις καὶ Λύδδα, Ἀμμαοῦς καὶ Πέλλη καὶ Ἰδουμαία καὶ Ἐνγαδδαὶ καὶ Ἡρώδειον καὶ Ἱεριχοῦς", rtl:"",
   trans:"in the case of the other minor districts the divisions coincide with the toparchies. Gophna is the second, then come Acrabeta, Thamna, Lydda, Emmaus, Pella, Idumaea, Engaddi, Herodion, and Jericho.", transNote:"H. St. J. Thackeray, Loeb Josephus II (1927), p. 21",
   where:"Josephus, Jewish War 3.54–55.",
   also:[{quote:"Λ Ϲ Ε Π Ϲ Ε ΟΥΗΡΙ ΔΙΟϹΠΟΛΙ, Ε Τ Θ", rtl:"",
     trans:"Lucia Septimia Severiana Diospolis, year 9",
     where:"Coin of the city under Septimius Severus, dated 207/8 CE: Roman Provincial Coinage V.3, type 68517. The earliest dated use of the name Diospolis found so far."}],
   more:["The sages of Lod (Rabbi Eliezer, Rabbi Tarfon) are well known from the Mishnah and Talmud, but no passage has been quoted from the page yet.", "The mosaic's date (about 300 CE) is as given on its captions; the Israel Antiquities Authority's publication is still to read."],
   alt:""},
  {site:"town", status:"draft",
   shows:"By about 530 pilgrims were told that Saint George was martyred and buried here.", claim:"In Byzantine times Diospolis was the city of Saint George, where pilgrims were shown his tomb.",
   quote:"De Emmau usque in Diospolim milia XII, ubi sanctus Georgius martyrizatus est; ibi et corpus eius est et multa mirabilia fiunt.", rtl:"",
   trans:"From Emmaus to Diospolis, 12 miles, where St George was martyred; his body is there too, and many wonders happen.",
   where:"Theodosius, De situ Terrae Sanctae 4 (about 530 CE). Read in a web transcription; the critical edition (P. Geyer, CCSL 175, p. 116) is still to check.",
   more:["The synod: Augustine, De gestis Pelagii (opening): ‘Pelagius ab episcopis quatuordecim provinciae Palaestinae catholicus est pronuntiatus’, ‘fourteen bishops of the province of Palestine pronounced Pelagius a catholic’. Jerome (Letter 143) calls it ‘the wretched synod of Diospolis’. The usual date, December 415, is not yet anchored.", "Whether Lydda survives on the Madaba mosaic map is not checked; no picture of it has been seen."],
   alt:""},
  {site:"town", status:"draft",
   shows:"About 985 crowds from the capital, Ramla, came to pray in Ludd's great mosque, and the town's church was famous too.", claim:"About 985 al-Ludd was a town a mile from the capital Ramla, with a great mosque and the church of Saint George.",
   quote:"Ludd lies about a mile from Ar Ramlah. There is here a great mosque, in which are wont to assemble large numbers of the people from the capital (Ar Ramlah), and from the villages round. In Lydda, too, is that wonderful church (of St. George) at the gate of which Christ will slay the Antichrist.", rtl:"",
   where:"al-Muqaddasī (c. 985), in the English of G. Le Strange, Palestine under the Moslems (1890), pp. 493–494, from de Goeje's edition p. 176. The Arabic is still to read.",
   more:["That Sulaymān ibn ʿAbd al-Malik founded Ramla and Ludd then declined is the usual reading of al-Balādhurī; his words are still to read."],
   alt:""},
  null,
  {site:"town", status:"draft",
   shows:"Saladin had the church of Lydda pulled down and ordered the townspeople to move away. Two Muslim writers tell of the demolition; one of them adds the order to leave.", claim:"On 3 Ramadan 587 (about 24 September 1191), as Richard's army stood at Jaffa, Saladin had the citadel of Ramla and the church of Lydda torn down and ordered the residents of both places to move to inhabited places; only a few people remained.",
   quote:"وامر من كان فيهما من المقيمين بالانتقال الى المواضع العامرة وما كان بقي في المكانين الا نفرا يسيرا", rtl:"rtl",
   trans:"and he ordered those who were residing in them [the two places] to move to the inhabited places; and only a few people remained in the two places.", transNote:"AI translation (Grok); the 1897 PEF version (p. 300) reads ‘The inhabitants were obliged to emigrate to other centres of population, and very few people remained in the place.’",
   where:"Bahāʾ al-Dīn Ibn Shaddād, al-Nawādir al-sulṭāniyya, year 587: RHC Historiens orientaux III (1884), p. 268; English in The Life of Saladin (PPTS, 1897), p. 300. The Arabic dual (‘the two places’) covers Lydda and Ramla.",
   also:[{quote:"فلمّا خربت عسقلان رحل صلاح الدين عنها ثاني شهر رمضان ومضى الى الرملة فخرّب حصنها وخرب كنيسة لدّ", rtl:"rtl",
     trans:"When Ascalon had been destroyed, Saladin left it on 2 Ramadan and went to al-Ramla, and destroyed its fortress and destroyed the church of Lydda", transNote:"AI translation (Grok)",
     where:"Ibn al-Athīr, al-Kāmil, year 587: RHC Historiens orientaux II/1 (1887), p. 52. He does not mention the inhabitants."}],
   more:["The Crusader chronicle Itinerarium peregrinorum (ed. Stubbs 1864, IV.23 p. 280 and IV.32 p. 298) tells of Saladin ordering Ramla and St George (Lydda) destroyed, and in November 1191 Ramla ‘razed to the ground’; it says nothing about the inhabitants.", "Date: the RHC editors put 2 Ramadan 587 at 23 September 1191; Stubbs (p. 298 n. 1) dates the order to dismantle Ramla to 25 September."],
   alt:""},
  {site:"bridge", status:"draft",
   photo:{src:FP+"135824_lod_bridge_jinds_beabers_PikiWiki_Israel.jpg?width=960", find:true, caption:"Jisr Jindas, Baybars' bridge north of Lod, with its Arabic inscription and lions.", credit:"Israel Preker, PikiWiki Israel, CC BY 2.5, via Wikimedia Commons", href:C+"135824_lod_bridge_jinds_beabers_PikiWiki_Israel.jpg"},
   shows:"Baybars' bridge still carries its inscription and its lions. William of Tyre, a century earlier, explains that Diospolis ‘is Lydda’.", claim:"In 1273 the Mamluk sultan Baybars built the bridge north of the town; a century and a half earlier the Crusaders knew the place as Diospolis, ‘which is Lydda’.",
   quote:"أمر بعمارة هذا الجسر المبارك مولانا السلطان الأعظم الملك الظاهر ركن الدين بيبرس بن عبد الله فى أيّام ولده مولانا السلطان الملك السعيد ناصر الدين بركة خان … فى شهر رمضان سنة أحد وسبعين وستمائة", rtl:"ar",
   trans:"Ordered to build this blessed bridge our Lord, the most August Sultan al-Malik al-Ẓāhir, Rukn al-dunyā wa-l-dīn, Baybars son of ʿAbdallāh, in the name of his son, our Lord the Sultan al-Malik al-Saʿīd Nāṣir al-dīn Baraka Khān … in the month of Ramaḍān 671 (began 22nd March 1273).", transNote:"Mamluk Emblems Online Corpus",
   where:"The building inscription of Jisr Jindas, as transcribed in the Mamluk Emblems Online Corpus. To check against the stone and against M. Sharon, Corpus Inscriptionum Arabicarum Palaestinae. The year is 671 AH, not 672 as sometimes given.",
   also:[{quote:"et Dispolim, quae est Lidda, ubi Petrus Aeneam virum paralyticum ab annis octo in grabato jacentem saluti restituit.", rtl:"",
     trans:"and Diospolis, which is Lydda, where Peter restored to health Aeneas, a paralytic who had lain on a bed for eight years.",
     where:"William of Tyre, Historia 8.1 (12th century)."}],
   more:["William of Tyre 7.22 tells that the church of Saint George was thrown down just before the First Crusade arrived, for fear its beams would serve as siege engines (seen only as retold by D. Pringle, The Churches of the Crusader Kingdom of Jerusalem II, 1998; the Latin is still to read)."],
   alt:""},
  null,
  {site:"airport", status:"draft",
   photo:{src:FP+"Lydda_Air_Port._Palestine_Airways_plane_in_front_of_building_LOC_matpc.18487.tif?width=960", find:true, caption:"‘Lydda Air Port. Palestine Airways plane in front of building’, between 1934 and 1939.", credit:"Matson Collection, Library of Congress, no known restrictions, via Wikimedia Commons", href:C+"Lydda_Air_Port._Palestine_Airways_plane_in_front_of_building_LOC_matpc.18487.tif"},
   shows:"The census of 1922 counted 926 Christians in Lydda. The photo shows the airport built beside the town in the 1930s.", claim:"Under the Mandate Lydda was a town of Muslims and Christians, with the country's main airport built beside it in the 1930s.",
   quote:"Lydda: 921 … 4 … 926", rtl:"",
   where:"J. B. Barron, Palestine: Report and General Abstracts of the Census of 1922, table of Christians by church (Orthodox 921, Roman Catholic 4; total 926), as far as the scan's text could be read.",
   more:["Figures as usually cited, still to check on the page: 1922 census, 8,103 people (7,166 Muslims, 926 Christians, 11 Jews); 1931 census, 11,250; Village Statistics 1945, 16,780 (14,910 Muslims, 1,840 Christians, 20 Jews).", "The airport's opening (usually dated 1936) is not yet anchored."],
   alt:""},
  {site:"town", status:"draft", contested:true,
   shows:"Rabin wrote, in a passage that Israel's censor cut, that the people of Lod were driven out. Allon, who commanded the operation, called that account false. A Palestinian historian, and the editor of a townsman's memoir, describe expulsion by force.", claim:"In mid-July 1948 nearly all the people of Lydda, with the refugees in the town, went east on foot. Whether they were driven out by order is told in opposite ways, even on the Israeli side.",
   quote:"Allon repeated his questions: ‘What is to be done with the population?’ B.G. waved his hand in a gesture which said, ‘Drive them out!’ … The population of Lod did not leave willingly. There was no way of avoiding the use of force and warning shots in order to make the inhabitants march the 10 to 15 miles to the point where they met up with the legion.", rtl:"",
   where:"Yitzhak Rabin, a passage cut by the Israeli censor from his memoirs (1979), as published in English by D. K. Shipler, New York Times, 23 October 1979 (read in a reprint; the newspaper page and the Hebrew are still to check).",
   also:[{quote:"Allon Brands As Totally False Account of Expulsion of Arabs in 1948 War", rtl:"",
     where:"Jewish Telegraphic Agency, 25 October 1979 (headline): Yigal Allon, the commander of the operation, rejecting Rabin's account. Allon's own sentences are still to read."},
    {quote:"the cataclysmic four days of Lydda's conquest by the Israeli army (10-14 July 1948) during which 49,000 of Lydda's 50,000 inhabitants (“swollen” with refugees) were forcefully expelled, the author himself being one of those few allowed to remain in his hometown.", rtl:"",
     where:"Walid Khalidi's summary introducing Spiro Munayyer, ‘The Fall of Lydda’, Journal of Palestine Studies 27/4 (1998), pp. 80–98. This is the editor's summary; the words of Munayyer, a townsman who stayed, are still to read."},
    {quote:"ولقد اخرجهم اليهود بعد احتلالهم المدينة ، قسراً … اجبرهم اليهود على الرحيل ولم يستثنوا من أوامرهم شيخاً ولا امرأة ولا طفلا . … وكان الحر يومئذ شديدا . فمات منهم في الطريق خلال الايام الثلاثة الاولى ثلاثمئة وخمسة وثلاثون شخصاً . مات اكثرهم عطشاً .", rtl:"ar",
     trans:"After they occupied the city the Jews drove them out by force … The Jews compelled them to leave, and their orders spared neither old man, woman nor child. … The heat that day was intense. In the first three days 335 of them died on the road, most of them of thirst.", transNote:"Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.",
     where:"ʿĀrif al-ʿĀrif, al-Nakba, vol. 3, p. 605 (scan on Palestine Remembered). A Palestinian historian, writing in the 1950s. He puts those who left on Tuesday 13 July at 50,000, townspeople and refugees from nearby villages together, and on pp. 604–605 also blames the Arab Legion for not acting."}],
   more:["Still to read on the page: Munayyer's own account (Arabic: al-Lidd fī ʿahd al-intidāb wa-l-iḥtilāl, 1997); the order of 12 July 1948 from Operation Dani headquarters (said to be in the IDF Archive, 922/1975, file 1182); J. B. Glubb, A Soldier with the Arabs (1957), on why the Arab Legion did not hold the town.", "Khalidi's introduction cites ʿĀrif al-ʿĀrif for about 350 dead of thirst and exhaustion on the march; al-ʿĀrif's own page (above) says 335.", "Rabin also wrote of ‘the civilian population of Lod and Ramle, numbering some 50,000’.", "Scholarship, pages still to check: B. Morris, The Birth of the Palestinian Refugee Problem Revisited (2004); A. Shavit, My Promised Land (2013), ch. 5; replies to both by M. Kramer and E. Karsh."],
   alt:"Rabin: Ben-Gurion signalled ‘drive them out’, and force and warning shots were used. Allon, in 1979: that account is ‘totally false’. The Palestinian account (Munayyer, as summed up by Khalidi): 49,000 of 50,000 were forcefully expelled. The sources agree that the people left eastward in those days; they do not agree on whether it was an ordered expulsion, a flight after the Arab Legion withdrew, or both."},
  {site:"town", status:"draft",
   shows:"In 1949 an Israeli official argued against keeping Lod's Arabs in fenced areas. That May, workers from Lydda and Ramla were protesting at the governor's house.", claim:"After July 1948 the Arabs who remained in Lod were held in fenced quarters under military rule, into 1949. Today Lod is a city of Jews and Arabs.",
   quote:"thinks it is no longer justified to hold the Arab residents in fenced concentration camps", rtl:"",
   where:"The view of Gad Machnes, director general of Israel's Ministry of Minority Affairs, as reported from the ministry's files by Adam Raz in Haaretz. This is a journalist's rendering of the file, not the document itself, which is still to find. Raz also reports that in January 1949 the ministry ‘demanded that the military authorities destroy the barbed-wire fence’ and that ‘freedom of movement was not restored until July’.",
   also:[{quote:"فاحتشد جمهور كبير من عمال اللد والرملة امام دار الحاكم العسكري متظاهرين احتجاجاً على تعيين لجنة البلدية", rtl:"ar",
     trans:"A large crowd of workers from Lydda and Ramla gathered in front of the military governor's house, demonstrating against the appointment of the municipal committee", transNote:"Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.",
     where:"al-Ittiḥād (Arabic newspaper of the Communist Party, Haifa), 29 May 1949, under the headline ‘What happened in Acre has happened in Lydda and Ramla’ (National Library of Israel newspaper archive)."}],
   more:["Population, as reported from the Central Bureau of Statistics' localities file for 2024 (the file itself still to check): 94,189 people, of whom 26,827 Arabs.", "No order renaming the town has been found: Lod is the biblical Hebrew name, used by the new administration.", "A fuller account by the Arab residents themselves of 1948–49 is still to find."],
   alt:""}
];

const SITES = [
  {id:"tel", at:[34.9058, 31.9571], side:"right", phases:[
    {from:-1500, to:-1000, name:"Tel Lod (Canaanite town)", state:"active", blurb:"The ancient mound, north of the old town: Late Bronze pottery of about 1300 BCE.", basis:"Yannai, Lod, Lydda, Diospolis 2 (2024)."},
    {from:-1000, to:-332, name:"Lod", state:"active", blurb:"A town of Benjamin, lived in again after the return from Babylon; Iron Age and Persian sherds on the mound.", basis:"Ezra 2:33; 1 Chronicles 8:12; Yannai (2024)."},
    ...perPeriod(-332, 2027, {name:"Tel Lod (mound)", state:"ruin", blurb:"The ancient mound, under the north-east of the modern city.", known:"consensus", basis:"ʿAtiqot 82 (2015)."})
  ]},
  {id:"town", at:[34.8995, 31.9530], side:"left", phases:[
    {from:-332, to:-63, name:"Lydda", state:"active", blurb:"A district town, added to Judea in 145 BCE. Position: the old town around the church of Saint George.", basis:"1 Maccabees 11:34."},
    {from:-63, to:330, name:"Lydda / Diospolis", state:"active", blurb:"Head of a Jewish district and a seat of the sages; a Roman city, Diospolis, by 207/8 CE.", basis:"Josephus, War 3.54–55; coin RPC V.3 68517."},
    {from:330, to:636, name:"Diospolis (Lydda)", state:"active", blurb:"The city of Saint George's tomb.", basis:"Theodosius, De situ Terrae Sanctae 4."},
    {from:636, to:1099, name:"al-Ludd", state:"active", blurb:"A town with a great mosque and the church of Saint George, a mile from Ramla.", basis:"al-Muqaddasī (c. 985), in Le Strange (1890), pp. 493–494."},
    {from:1099, to:1516, name:"Lydda / al-Ludd", state:"active", blurb:"A Crusader bishop's town, then a Mamluk town.", basis:"William of Tyre 8.1; the Jisr Jindas inscription."},
    {from:1516, to:1917, name:"al-Ludd (market town)", state:"active", blurb:"A market town of Muslims and Christians.", known:"consensus", basis:"Ottoman register of 1596 and the Survey of Western Palestine (both still to read)."},
    {from:1917, to:1948, name:"Lydda (town)", state:"active", blurb:"A town of Muslims and Christians, about 17,000 people in 1945.", basis:"Census of 1922; Village Statistics 1945 (to check)."},
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"Lydda (July 1948)", state:"active", blurb:"Taken by Israel on 10–14 July; nearly all its people go east on foot. Contested: see the 1948 stop.", basis:"Rabin (1979, via the New York Times); Munayyer (1998)."},
    {from:1949, to:2027, name:"Lod", state:"active", blurb:"The Israeli city; the old town with the church of Saint George and the great mosque.", basis:"General knowledge."}
  ]},
  {id:"bridge", at:[34.9002, 31.9688], side:"right", phases:[
    {from:1273, to:1516, name:"Jisr Jindās (Baybars' bridge)", state:"active", blurb:"A Mamluk bridge built in Ramadan 671 (1273), with an inscription and Baybars' lions.", basis:"The bridge's building inscription."},
    ...perPeriod(1516, 2027, {name:"Jisr Jindās (Baybars' bridge)", state:"active", blurb:"The Mamluk bridge, still standing.", basis:"The bridge itself."})
  ]},
  {id:"airport", at:[34.8850, 32.0050], side:"right", phases:[
    {from:1936, to:1948, name:"Lydda Airport", state:"active", blurb:"The Mandate's main airport, built in the 1930s. Position approximate.", basis:"Matson photograph, Library of Congress (1934–39)."},
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"Lydda Airport (taken)", state:"active", blurb:"Taken by Israeli forces in Operation Dani, July 1948.", basis:"To anchor."},
    {from:1949, to:2027, name:"Lod Airport (Ben Gurion Airport)", state:"active", blurb:"Israel's main airport, later named for Ben-Gurion.", basis:"GPO photograph, 5 July 1950 (‘International Lod Airport’); general knowledge."}
  ]}
];

const CITY_NAMES = [
  {from:-1500, to:-332, name:"Lod"},
  {from:-332,  to:200,  name:"Lydda"},
  {from:200,   to:636,  name:"Diospolis · Lydda"},
  {from:636,   to:1948, name:"al-Ludd · Lydda"},
  {from:1948,  to:2027, name:"Lod · al-Ludd"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:-63,  to:636,  ring:oval(34.8995, 31.9530, 0.0060, 0.0050)},
  {cls:"town",   from:1700, to:1948, ring:oval(34.8995, 31.9530, 0.0050, 0.0040)},
  {cls:"sprawl", from:1949, to:2027, ring:oval(34.8920, 31.9500, 0.0180, 0.0140)}
];

const NAMES = [
  {form:"Rṯn (Lod?)", lang:"Egyptian", when:"15th c. BCE", anchor:"Thutmose III's list of towns, no. 64 in one counting (seen in a web transcription only; hieroglyphs to check)."},
  {form:"לֹד Lod", lang:"Hebrew (Bible)", when:"Biblical", quote:"בְּנֵי-לֹד חָדִיד וְאוֹנוֹ", rtl:"he", trans:"The children of Lod, Hadid, and Ono", where:"Ezra 2:33; also 1 Chronicles 8:12 and Nehemiah 11:35."},
  {form:"Λύδδα Lydda", lang:"Greek", when:"Hellenistic and Roman", quote:"Ἀφαίρεμα καὶ Λύδδαν καὶ Ραμαθέμ", rtl:"", trans:"Aphairema and Lydda and Rathamin", where:"1 Maccabees 11:34; Josephus, War 3.55."},
  {form:"Διόσπολις Diospolis", lang:"Greek", when:"By 207/8 CE", quote:"ΔΙΟϹΠΟΛΙ, Ε Τ Θ", rtl:"", trans:"Diospolis, year 9", where:"Coin of Septimius Severus, RPC V.3 type 68517."},
  {form:"اللد al-Ludd", lang:"Arabic", when:"From the 7th c.", anchor:"‘Ludd’ in Le Strange's English of al-Muqaddasī (c. 985); the Arabic page is still to read."},
  {form:"Lidda · Dispolis", lang:"Latin", when:"Crusader", quote:"Dispolim, quae est Lidda", rtl:"", trans:"Diospolis, which is Lydda", where:"William of Tyre 8.1."},
  {form:"לוד Lod", lang:"Hebrew", when:"From 1948", anchor:"‘International Lod Airport’ in a Government Press Office caption of 5 July 1950; no renaming order found."}
];
const NAME_MORE = ["The Crusaders also called it Saint George (Saint-Georges de Lydde)."];
const NAME_ALT = "The meaning of the name is not known.";

ATLAS.addCity({
  id: "lod", name: "Lod", title: "Lod, Lydda and al-Ludd through time",
  tri: [{t:"לוד", lang:"he"}, {t:"اللد", lang:"ar"}, {t:"Lod · Lydda · al-Ludd"}],
  center: [34.8950, 31.9700], zoom: 12.6, start: 0.2,
  labelAt: [34.8800, 31.9450], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Lod · Lydda · Diospolis · al-Ludd · Lod"
});
})();
