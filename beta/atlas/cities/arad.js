// Arad / Tel Arad / Tell ʿArād: city data for the shared beta atlas map. Started 10 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" have not been seen in the original edition yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
// The place moved, like Beersheba: ancient Arad is Tel Arad (an Early Bronze city below, a Judahite fortress on the hill);
// modern Arad was founded in 1962 about 8 km to the east. No town stood here in 1948, so there is no "1948" stop (no community
// is known to have been displaced from here in 1948). The Jahalin Bedouin, whose range reached Tell ʿArad, were removed
// from the Negev c. 1951–52, and Bedouin from elsewhere were moved to Tel Arad then: that is the contested "Bedouin removals" stop
// (Zev, 10 Dec: every removal of a population, Bedouin, Jewish or Arab, gets its own stop).
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Early Bronze",  from:-4000, to:-2650, ruler:"A city of its own, trading with Egypt; no ruler's name is known", tint:"#e6d3b0", note:"A village from about 4000 BCE grows into a walled city of some 10 hectares around 3000 BCE, with houses, a palace, temples and a water reservoir, on the copper trade between Sinai, the Negev and Egypt. It is abandoned about 2650 BCE (newer radiocarbon work dates the city's end earlier, about 2900 BCE)."},
  {name:"No town",       from:-2650, to:-950,  ruler:"No town on the site (Canaanite city-states, then Egypt, rule the land)", tint:"#d9c9a8", note:"For some 1,700 years nothing is built here. The Bible's ‘Canaanite king of Arad’ belongs to these centuries; where his town was is debated."},
  {name:"Iron Age",      from:-950,  to:-586,  ruler:"Kingdom of Judah", tint:"#cba3b3", note:"A village on the hill becomes a royal fortress of Judah on its southern frontier, rebuilt again and again for some 250 years. Inside it stands a shrine to YHWH, and its commanders' letters are written on potsherds."},
  {name:"Persian to Roman", from:-586, to:135, ruler:"Babylon, the Persian Empire, the Hellenistic kingdoms, the Hasmoneans and Herod, then Rome", tint:"#b9c79c", note:"Forts stand on the hill one after another, keeping its military role; Aramaic ostraca of the Persian period are found in them. The last fort ends about the time of the Bar Kokhba revolt (132–135 CE)."},
  {name:"Ruin, name remembered", from:135, to:650, ruler:"Rome, then the Eastern Roman Empire (Palaestina Tertia)", tint:"#c5b1d8", note:"The hill lies in ruins, but the name is not forgotten: Eusebius knows a village of Arad in this region, and a bishop ‘of Arad’ signs church letters in the 6th century."},
  {name:"Early Islamic", from:650,   to:860,   ruler:"The Umayyad, then Abbasid caliphates", tint:"#c9d6a6", note:"The old fort on the hill is rebuilt as a fortified station and used for about two centuries; after it, nothing more is built here."},
  {name:"Ruin and grazing land", from:860, to:1917, ruler:"The caliphates, the Crusader kingdom, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"For a thousand years Tell ʿArad is a bare hill in Bedouin grazing land, used as a burial ground. The Bedouin keep its name, Arad."},
  {name:"British",       from:1917,  to:1948,  ruler:"British military rule, then the British Mandate (Beersheba district)", tint:"#d8b4b4", note:"The hill lies in the range of the Jahalin Bedouin. In 1921 a small group of Jewish Legion veterans tries to settle the area and leaves after a few months, for lack of water."},
  {name:"Israel",        from:1948,  to:1951,  ruler:"Israel (the military government of the Negev)", tint:"#c9c0d8", note:"The area falls to Israel in the 1948–49 war and comes under the military government of the Negev. The Jahalin still graze around Tell ʿArad."},
  {name:"Bedouin removals", from:1951, to:1953, event:true, ruler:"Israel (the military government of the Negev)", tint:"#d6c2a0", note:"Between about 1949 and 1952 the Jahalin leave or are removed from the Tel Arad area and cross to the West Bank, then ruled by Jordan. In 1951–52 the military government moves Bedouin families from other parts of the Negev, mostly from around Laqiya, to Tel Arad. The Israeli government and the Bedouin tell this differently: see the card."},
  {name:"Military rule", from:1953,  to:1962,  ruler:"Israel (the military government of the Negev)", tint:"#c9c0d8", note:"The Bedouin who remain in the Negev live in a closed zone under military rule; those moved to Tel Arad stay there. In 1959 Ben-Gurion announces a plan to settle the Bedouin in permanent towns."},
  {name:"Arad",          from:1962,  to:2026,  ruler:"Israel", tint:"#b4c6e0", note:"A new planned town, Arad, is founded in 1962 on the hills to the east; the excavations at Tel Arad begin the same year. Arad grows to some 29,000 people. Near the ancient site, Bedouin live in Tel Arad, a village the state does not recognise."}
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
  {site:"lower", status:"draft",
   photo:{src:FP+"Street_in_the_Early_Bronze_Age_City_of_Arad_(19474373780).jpg?width=960", find:true, caption:"A street of the Early Bronze Age city of Arad, with houses on both sides. The Iron Age fortress is on the hill behind.", credit:"Ian Scott, CC BY-SA 2.0, via Wikimedia Commons", href:C+"Street_in_the_Early_Bronze_Age_City_of_Arad_(19474373780).jpg"},
   shows:"A street of the walled city of five thousand years ago, and a clay model of the kind of house that stood along it.", claim:"A village was first built here about 4000 BCE. Around 3000 BCE it became a walled city of some 10 hectares, with houses of one typical plan (the ‘Arad house’), a palace, temples and a reservoir in the middle that collected rainwater. It traded with Egypt and in copper. The city was destroyed and rebuilt, and abandoned about 2650 BCE.",
   where:"The remains themselves: the lower city of Tel Arad, excavated by Ruth Amiran from 1962 (Amiran et al., Early Arad I, 1978, and II, 1996; to cite with pages).",
   also:[{photo:{src:FP+"The_Arad_House.JPG?width=960", find:true, caption:"A clay model of a house, found at Tel Arad, of the same plan as the city's houses (about 3000–2650 BCE). Israel Museum, Jerusalem.", credit:"Hanay, CC BY-SA 3.0, via Wikimedia Commons", href:C+"The_Arad_House.JPG"},
     where:"Israel Museum, Jerusalem; lent by the Israel Antiquities Authority (inventory number not yet found). The museum dates it 3000–2650 BCE."}],
   more:["Egyptian pottery, and a sherd with the name (serekh) of the early pharaoh Narmer, show contact with Egypt (Amiran 1974; to cite and picture).", "When the city ended is debated. Amiran's excavation and the Israel Museum date the city to about 3000–2650 BCE. Newer radiocarbon work dates the walled town to about 3050–2900 BCE, lived in for some 150 years (Regev et al. 2017, p. 172, as quoted by Saidel 2024; page not yet seen). The map keeps the rounded older range and shows both.", "Regev et al. 2012 (Radiocarbon 54) list the old Arad radiocarbon dates (Table 1, p. 531) but did not use them: ‘Samples from Arad were not used since no basket numbers are given…’ (p. 545).", "Why it was abandoned (a drier climate, or the copper trade moving to the Negev highlands) is debated (Finkelstein et al. 2018; to cite)."],
   alt:""},
  {site:"lower", status:"draft",
   shows:"The Bible's writers knew of a king of Arad and of a region called the Negeb of Arad. No town of that age has been found on the hill.", checked:"28 Dec 2026", state:"The Hebrew compared with Numbers 21:1 on Sefaria, 28 Dec 2026.", claim:"After about 2650 BCE no town stood at Tel Arad until the Iron Age; the excavators found no Middle or Late Bronze remains. Yet the Bible tells of a ‘Canaanite king of Arad’ who fought the Israelites on their way from the desert.",
   quote:"וַיִּשְׁמַע הַכְּנַעֲנִי מֶלֶךְ־עֲרָד יֹשֵׁב הַנֶּגֶב כִּי בָּא יִשְׂרָאֵל דֶּרֶךְ הָאֲתָרִים וַיִּלָּחֶם בְּיִשְׂרָאֵל", rtl:"he",
   trans:"When the Canaanite, king of Arad, who dwelt in the Negeb, learned that Israel was coming by the way of Atharim, he engaged Israel in battle", transNote:"Numbers 21:1; Hebrew and English (JPS 2006) from Sefaria",
   role:"tradition", where:"Numbers 21:1 (also 33:40; Joshua 12:14 lists a king of Arad among those Joshua defeated).",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with Judges 1:16 on Sefaria, 28 Dec 2026.", quote:"מִדְבַּר יְהוּדָה אֲשֶׁר בְּנֶגֶב עֲרָד", rtl:"he", trans:"the wilderness of Judah … in the Negeb of Arad",
     role:"tradition", where:"Judges 1:16 (English: JPS Tanakh 1985, from Sefaria): ‘the Negeb of Arad’ as the name of a region."}],
   more:["‘Since no Late Bronze Age remains were encountered at Tel Arad, Aharoni suggested that the Canaanite cities of Arad and Hormah were identified, respectively, at Tel Malhata and Tel Masos … However, archaeologists ruled out this possibility, since the excavations at Tel Malhata yielded no remains from the Late Bronze Age either’ (Z. Herzog, Tel Aviv 29, 2002, p. 84). The Iron Age settlement was ‘built 1,500 years after the destruction of the Early Bronze Age city’ (p. 13).", "Pharaoh Shoshenq I (biblical Shishak, about 925 BCE) lists among the places of his campaign two named Arad: name-rings 107–112 of his list at Karnak (drawn in Epigraphic Survey, Reliefs and Inscriptions at Karnak III, OIP 74, 1954, pl. 4). They are commonly read ḥqrm ʿrd rbt, ‘the forts of Great Arad’ (107–109), and ʿrd n-bt Yrḥm, ‘Arad of the house of Yeroham’ (110–112) (readings after Kitchen and Aharoni; pages to cite).", "The identification of Canaanite Arad with Tel Malhata is Aharoni's (The Land of the Bible, 1967, p. 185, as cited by Herzog 2002, p. 84)."],
   alt:"How to fit the Bible's Canaanite Arad with an empty hill: (1) ‘Arad’ was then the name of the region, not of a town (the ‘Negeb of Arad’); (2) Canaanite Arad was elsewhere, often Tel Malhata, 13 km to the southwest, where Middle Bronze fortifications were found, and the Shishak list's two Arads would be the two sites (Aharoni, among others); (3) the story reflects the Iron Age, when the fortress stood, not an earlier time. The map shows only the empty hill."},
  {site:"fort", status:"draft",
   photo:{src:FP+"%D7%9E%D7%9B%D7%AA%D7%91_18_%D7%9E%D7%A2%D7%A8%D7%93,_1.jpg?width=960", find:true, caption:"Arad ostracon 18: a letter in ink on a potsherd, about 600 BCE, found in the fortress. Its last line names ‘the house of YHWH’.", credit:"פעמי-עליון, CC BY-SA 4.0, via Wikimedia Commons", href:C+"%D7%9E%D7%9B%D7%AA%D7%91_18_%D7%9E%D7%A2%D7%A8%D7%93,_1.jpg"},
   shows:"A letter in ink, sent to the fort's commander about 600 BCE, mentions ‘the house of YHWH’. The second photo shows the shrine found in the fort, with replicas in place of the original stones.", claim:"In the Iron Age the hill became a fortress of the Kingdom of Judah on its southern frontier: first a village (10th–9th century BCE), then a walled fort, rebuilt some six times until the Babylonian conquest about 586 BCE. Over 100 Hebrew letters and lists on potsherds (ostraca) were found in it, many addressed to its commander Eliashib, and inside it stood a small shrine to YHWH.",
   quote:"אל אדני . אלישב . יהוה ישאל לשלמכ . ועת תנ . לשמריהו … . ולקרסי תתנ … ולדבר . אשר . צותני . שלמ . בית . יהוה . הא . ישב .", rtl:"he",
   trans:"To my lord Eliashib: May Yahweh grant thy welfare! And (as) of now, give Shemariah half an aroura (of ground)! and to Kerosi give a quarter aroura and to the sanctuary (give) what thou didst recommend to me. As for Shallum, he shall stay at the temple of Yahweh.",
   transNote:"English of W. F. Albright, ANET (3rd ed., 1969), p. 568, his letter ‘A’ (footnote marks left out; not yet checked against ANET). Hebrew after Aharoni, Arad Inscriptions (Hebrew ed., 1986), no. 18, as given on Hebrew Wikipedia (not yet checked in the book); line breaks removed. The signs shown as … are numerals or measures in hieratic",
   where:"Arad ostracon 18, from the last Judahite fortress (about 600 BCE); Israel Museum, Jerusalem. First published by Y. Aharoni (IEJ 16, 1966; BASOR 184, 1966).",
   also:[{photo:{src:FP+"Tel_Arad_280321_01_Temple_Dvir.jpg?width=960", find:true, caption:"The inner room of the shrine in the fortress, with a standing stone (massebah) and two incense altars. These are replicas on the site; the originals are in the Israel Museum.", credit:"Oren Rozen, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Tel_Arad_280321_01_Temple_Dvir.jpg"},
     where:"The shrine (‘temple’) in the northwest corner of the fortress, excavated by Y. Aharoni in 1962–64."}],
   more:["Two inscriptions of the fortress name Arad itself, which makes the identification of the Iron Age fortress secure: ostracon 24 (‘מערד’, ‘from Arad’) and no. 99, a bowl with ‘ערד’ scratched inside it eight times (Aharoni, Arad Inscriptions, 1981, pp. 46, 112, 145; seen only in an unverified copy).", "Ostracon 24 orders men from Arad and Kinah sent to Ramat-negeb ‘פֶּן תָבֹא אֱדֹם שָמָה’ (‘lest Edom should come there’) (vocalised reading of B. Oded, as given on Hebrew Wikipedia; Aharoni's text not yet seen).", "Residue on the two altars: frankincense on the larger one and cannabis on the smaller (Arie, Rosen and Namdar, Tel Aviv 47, 2020).", "Dates follow Herzog's revised (‘low’) chronology (Tel Aviv 29, 2002); Aharoni dated the first fortress to the time of Solomon.", "Albright's reading of this letter: Aharoni cites it as ANET Suppl., p. 569 (Arad Inscriptions, p. 37, n. 17); the map's ‘p. 568, letter A’ is still to check."],
   alt:"Whose ‘house of YHWH’? Aharoni's final reading is ‘And as to the matter which you have commanded me — it is well; he sits in the house of the Lord’ (Arad Inscriptions, 1981, p. 37; seen only in an unverified copy), and he took it to mean the Temple in Jerusalem; Albright (above) reads a name, Shallum; others think of the shrine at Arad itself. When the shrine went out of use is also debated. Aharoni: it stood until Stratum VII and ‘was destroyed finally during the reign of Josiah’ (1981, p. 36, same copy). Herzog: ‘the temple went out of use by Stratum VIII, at the end of the 8th century BCE’, buried on purpose, with ‘no signs of destruction by fire’ (Tel Aviv 29, 2002, pp. 11, 34, 44, 65; pages from the text layer)."},
  null,
  {site:"fort", status:"draft",
   shows:"The name lived on after the fort was gone: Eusebius knew a village called Arad, and a bishop of Arad signed a church document in 536.", claim:"After the last Roman fort, about 135 CE, the hill lay in ruins for some 500 years. The name lived on: Eusebius, writing about 300 CE, knows a village of Arad in this region, and in the 6th century a bishop of Arad, Stephen, signed church letters.",
   quote:"Ἀράδ. πόλις Ἀμορραίων παρακειμένη τῇ ἐρήμῳ ⟨τῇ⟩ καλουμένῃ Κάδης. καὶ ἔστιν εἰς ἔτι νῦν κώμη ἀπὸ τετάρτου σημείου Μαλααθῶν, τῆς δὲ Χεβρὼν ἀπὸ κʹ. φυλῆς Ἰούδα.",
   trans:"Arad. City of the Amorrites near the desert of Cades. There is now (shown) a village four miles from Malaatha, and twenty from Hebron. Tribe of Juda.",
   transNote:"English of C. Umhau Wolf (1971)",
   where:"Eusebius of Caesarea, Onomasticon, entry Arad: ed. E. Klostermann, Eusebius Werke III.1 (1904), p. 14, lines 1–3 (checked in the archive.org scan). Whether his village stood on the hill or near it is not clear: the distances do not fit Tel Arad exactly (see Read more).",
   also:[{quote:"Arad ciuitas Amorraeorum uicina deserto Cades, et usque nunc ostenditur uilla ab oppido Malathis quarto lapide, a Chebron uicesimo, in tribu Iudae.",
     trans:"Arad, a city of the Amorites near the desert of Cades; and to this day a village is shown four miles from the town of Malatha, twenty from Hebron, in the tribe of Judah",
     where:"Jerome's Latin version of the same entry, Klostermann (1904), p. 15, lines 1–3 (translation ours)."},
    {quote:"Στέφανος ἐπίσκοπος Ἀράδων, ὁρίσας ὑπεσημηνάμην.",
     trans:"Stephen, bishop of the Aradites [of Arad], having defined, I have signed",
     where:"Signatures of the synod of Jerusalem of 536 under Patriarch Peter: J. D. Mansi, Sacrorum conciliorum … collectio VIII (Florence, 1762), col. 1171 (Latin col. 1172: ‘Stephanus episcopus Aradorum, diffinivi & subsignavi’); checked in the archive.org scan (translation ours)."}],
   more:["Eusebius gives 20 miles from Hebron, which fits Tel Arad (about 19 Roman miles), and 4 miles from Malaatha, which does not if Malaatha is Tel Malhata (about 8 Roman miles). The Survey of Western Palestine already noted it: ‘Tell 'Arâd is 16 English miles from Hebron, and 7½ English miles from Tell el Milh’ (Conder and Kitchener, Memoirs III, 1883, p. 403).", "A second entry: ‘Ἀράδ … ὅριον καὶ αὐτὸ τῆς Ἰουδαίας … ἀπέχει δὲ Χεβρῶνος σημείοις κʹ πρὸς νότον’ (‘Arad: this too a boundary of Judaea … 20 miles south of Hebron’), Klostermann p. 14, lines 14–15.", "The Madaba mosaic map (6th c.) has ‘ΑΡΑΔ ΕΞ ΗΣ ΟΙ ΑΡΑ[ΔΙΟΙ]’ (‘Arad, whence the Aradites’), with a gate between two towers (Studium Biblicum Franciscanum, legend 105; last word not yet seen in full).", "Stephen of Arad is also said to have signed the synodal letter of Jerusalem against Severus of Antioch in 518 (Le Quien, Oriens Christianus III, cols 727–730, as cited on Italian Wikipedia; the acts not yet seen).", "The wider region belonged to Palaestina Tertia (Salutaris)."],
   alt:""},
  null,
  {site:"fort", status:"draft",
   photo:{src:FP+"Tell_Arad_in_the_Survey_of_Western_Palestine_1880.25_(cropped).jpg?width=960", caption:"‘Tell Arad’ on sheet 25 of the Survey of Western Palestine map (1880), with no village or ruin marked.", credit:"Palestine Exploration Fund, public domain, via Wikimedia Commons", href:C+"Tell_Arad_in_the_Survey_of_Western_Palestine_1880.25_(cropped).jpg"},
   shows:"The hill still had its name, Tell ʿArād, when Robinson saw it from afar in 1838 and when British surveyors mapped it.", claim:"From the 9th century CE nothing more was built on the hill. For a thousand years it was a bare mound in the grazing land of the Bedouin, who used it to bury their dead and kept its name. The American scholar Edward Robinson saw it from a distance on 28 May 1838.",
   quote:"Here too a hill called Tell 'Arâd, which we had seen for some time in the S. S. W. seemed not more than an hour distant; a barren looking eminence rising above the country around. This marks, without much doubt, the site of the ancient city Arad … The Arabs said indeed, that there were now no ruins upon or near it, but only a cavern. We did not visit it, but the name is too decisive to admit of question.",
   where:"E. Robinson and E. Smith, Biblical Researches in Palestine, vol. 2 (1841), p. 473 (28 May 1838; checked in the archive.org scan).",
   also:[{quote:"Tell 'Arâd (L z).—A large rounded natural hill, with traces of ruins.",
     where:"C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs III (1883), p. 415 (checked in the archive.org scan)."}],
   more:["The same volume names the tribes around it: ‘The Arab tribes on this Sheet are the Dhullâm, whose country includes the Sahel Farâh, and all from Tell 'Arâd to Tell el Milh, and southwards into the desert; and the Jâhalin, whose country extends north-east from Tell 'Arâd’ (Memoirs III, p. 417).", "No Arabic-script source naming Tell ʿArad has been found yet.", "The Early Islamic station was destroyed about the 9th century (Herzog 2002; to cite with page); the latest layer on the hill is a Bedouin burial ground.", "The Survey of Western Palestine map (Conder and Kitchener, 1880) marks Tell Arad on sheet 25."],
   alt:""},
  {site:"fort", status:"draft",
   shows:"A British handbook of 1920 gives Tell ʿArād as one edge of the Jahalin's grazing lands.", claim:"Under British rule Tell ʿArad, in the Beersheba district, lay where the grazing lands of Bedouin tribes met. A British handbook of 1920 names it as one end of the range of the Jahalin; the 1883 Survey puts the hill in the country of the Dhullam, with the Jahalin to its north-east.",
   quote:"Jāhalīn. Range from Wādi el-Ghār to Tell 'Arād and Wādi Zuweireh. According to Musil, some 50 families.",
   where:"Naval Intelligence Division, A Handbook of Syria (including Palestine) (London, 1920), p. 461 (checked in the archive.org scan). The next entry: ‘Dhullām. Range, south of the Jāhalīn, between Beersheba and the Dead Sea.’",
   also:[{quote:"'Arab el Jahhâlîn: Dawâhik, Ed; Dhalâmât, Edh; Sarâyi'a, Es",
     where:"Village Statistics 1945, Hebron Sub-District (Hadawi reprint, 1970, p. 51): the Jahalin, listed with the Kaʿabina, about 2,000 people in all. The Dhullam are listed in the Beersheba Sub-District (p. 42), with no figures per tribe."}],
   more:["In 1921–22 a small group of Jewish Legion veterans tried to settle in the area, with the Mandate government's leave, and left after some months for lack of water (as given on Wikipedia and in a Hebrew history of Negev settlement; a primary source not yet found).", "Consul Finn's return of 1850–51, quoted in the Survey: ‘The Jâhalin have about 100 tents, or 500 souls … The Jâhalin are bounded on the north by Wâdy el Ghâr’ (Memoirs III, 1883, p. 381)."],
   alt:"Whose land was the hill? The sources do not agree: the Survey (1883) gives Tell ʿArad to the Dhullam, the 1920 handbook has the Jahalin ranging to it, and the Jahalin's own memory places their lands in the ‘Tal ʿArad’ district (see the Bedouin removals card). The map shows these side by side."},
  null,
  {site:"village", status:"draft", contested:true,
   shows:"Ben-Gurion told the Knesset that the tribes had agreed to move. Their own letter, as an opposition member summed it up, says that it was against their will. A man of the Jahalin and kibbutz members describe removals by force.", claim:"In the early 1950s the military government of the Negev moved Bedouin tribes around the Tel Arad area. The Jahalin, who grazed near the hill, left for the Jordanian-ruled West Bank; their own accounts date this between 1949 and 1951, at harvest time. In 1951–52 tribes from other parts of the Negev, mostly from around Laqiya, were moved to Tel Arad. The government said the tribes moved of their own free will; the tribes said they were moved against it.",
   quote:"ראשי השבטים המועברים חתמו ביום 17 באוקטובר 1951 במשרד המושל הצבאי בנגב על הצהרה שהם מוכנים לעבור מרצונם הטוב תמורת תשלום מיוחד. המושל הצבאי היה מעוניין בהעברה זו, כי האזור שבו ישבו המועברים מקודם שימש צומת של דרכי ההברחה בין עזה וחברון, והבדווים המקומיים השתתפו בפעולות הברחה אלו. ראשי השבטים עצמם בחרו בשטח אליו יעברו. הממשלה חרשה להם האדמות וכן סיפקה להם מים עד למילוי בורות המים בסביבה על־ידי הגשמים.", rtl:"he",
   trans:"The heads of the transferred tribes signed, on 17 October 1951, at the office of the Military Governor in the Negev, a declaration that they are prepared to move of their own free will in return for a special payment. The Military Governor was interested in this transfer because the area in which those transferred had previously lived served as a junction of the smuggling routes between Gaza and Hebron, and the local Bedouin took part in these smuggling activities. The heads of the tribes themselves chose the area to which they would move. The government ploughed the lands for them and also supplied them with water until the cisterns in the area were filled by the rains.",
   transNote:"translation ours",
   where:"Minister of Defence and Prime Minister David Ben-Gurion, reply in the Knesset, 6 February 1952: Divrei HaKnesset, Second Knesset, 52nd sitting, p. 1223 (read on the Knesset's scan). He adds that they were given a loan for seed. Neither he nor the question names the place the tribes were moved to; Israeli military papers of the time name Tel Arad (Algazi 2024).",
   also:[{quote:"במכתבם טוענים הנ\"ל, כי העברה זו היתה בניגוד לרצונם; … כי נושלו מאדמותיהם שעיבדו במשך שנים רבות והכשירון לחקלאות; כי השטח שניתן להם בחלק המזרחי של האזור אינו ראוי לעיבוד", rtl:"he",
     trans:"In their letter the above-named claim that this transfer was against their will; … that they were dispossessed of lands which they had worked for many years and made fit for agriculture; that the area given to them in the eastern part of the region is not fit for cultivation",
     where:"MK Emile Habibi (Maki), question to the Minister of Defence, 12 December 1951, summing up a letter from the heads of three Bedouin tribes (al-ʿUqba, al-Talalʿa, al-Afinish), who were made to leave their lands north of Beersheba on 2 November 1951: Divrei HaKnesset, same sitting, pp. 1222–1223 (translation ours). The tribes also say they took no part in the war and were promised in 1948 that they could stay on their lands."},
    {quote:"None of us left [Tal 'Arad] on account of the massacres that [the people] heard about. We only left when they expelled us. From 1950, I mean in 1951 not one of us remained in the area. When they [the soldiers] came the people escaped.",
     where:"Hajj Salim ʿOwda Salim Abu Dahuk of the Jahalin (born 1917), interviewed 2007–08, in H. Hunaiti, ʿArab Jahalin: from the Nakba to the Wall (Stop the Wall, Ramallah, 2008), p. 27. English as published; the Arabic not seen. The publisher is a Palestinian campaign group."},
    {quote:"[the encampment] was surrounded by the military government police in military vehicles. People fled, the encampment was dismantled, and those who were captured were also loaded onto vehicles and taken to Tel Arad.",
     where:"Members of Kibbutz Shoval on the moving of the al-Talalqa, in Aharon Cohen's note of a conversation, 10 January 1952 (HaShomer HaTzair Archive, Yad Yaari, file 95-11.10(1)), as quoted in English by Algazi (2024), note 97."}],
   more:["Moshe Dayan, head of Southern Command, letter of 25 September 1951 (IDF Archives 54-7/1954), as quoted by Algazi: moving the tribes would free ‘about 60 thousand dunams’, and ‘Transferring the Bedouins to new territories will annul their rights as owners of land, and they will become lessees [of] government lands’ (notes 43–49).", "Sheikh Ibrahim al-Sani', at a Negev military government meeting of 8 November 1951 (IDF Archives 133-834/1953), would not leave ‘of his own will, but either with an explicit written order or by force’ (Algazi, note 100); the war diary of 9 November 1951 calls the eviction ‘not successful’ (note 99).", "The only Israeli papers found so far that name the Jahalin: the military governor Michael Hanegbi's report ‘Displacement of the Bedouins’ (IDF Archives 54-848/1959), in which the tribes moved east would ‘fill the void’ against ‘foreign Bedouins’ (Algazi, note 48; Algazi's own gloss adds that the Jahalin ‘had shortly before been expelled’). Yahel and Kark (Israel Affairs 21, 2015) do not mention the Jahalin; they put tribes of the Zullam (Dhullam) in the eastern Negev in 1948, and the area taken in Operation Lot, 23–25 November 1948, ‘without a battle’.", "Other Jahalin elders interviewed for the same report date their leaving ‘about 1949 – 1950 … it was the beginning of the harvest’ (Abu Falah, p. 28) and ‘in the 1950s’ (Mukhtar Abu Dawood, p. 29); the report says they ‘disagreed on the exact date’. Other sources give 1948 or 1952.", "Families moved to Tel Arad then are still there: ‘In 1952 … the Israeli military government expelled the Al-Nabari family from the village of Lakiya and transferred them nearby to Tel Arad’ (O. Ziv, +972 Magazine, 24 June 2026).", "Not yet found: an Israeli document on the removal of the Jahalin themselves (leads: the Hanegbi and Dayan files; the Hebrew press of 1949–52).", "Read more: G. Algazi, ‘Nomadizing the Bedouins’, Journal of Palestine Studies (2024), open access; the author is critical of the policy."],
   alt:"How this is told. The Israeli government said in 1952 that the tribes moved to Tel Arad agreed in writing to move, for payment, chose their new land themselves, and were given water and loans; it gave smuggling across the Gaza–Hebron routes as the reason. The tribes, and the Jahalin who left for the West Bank, say they were driven out against their will, with soldiers, lost sheep and burned tents; Israeli military reports quoted by Algazi also speak of force and resistance. The Jahalin's leaving and the moves to Tel Arad are two events, and the sources do not always keep them apart."},
  null,
  {site:"town", status:"draft",
   photo:{src:FP+"Arad_region_(997009453056905171.jpg?width=960", find:true, caption:"The Arad region in March 1962, before the town was founded: a new road with a bus, power lines and a tall round structure with a mast.", credit:"Boris Carmi, National Library of Israel (997009453056905171), CC BY 4.0, via Wikimedia Commons", href:C+"Arad_region_(997009453056905171.jpg"},
   shows:"The empty hills in March 1962, a postmark for the town's founding day that November, and the town fifty years later.", claim:"In 1962 Israel founded a new planned town, Arad, on the hills about 8 km east of the ancient site, named after it. The excavations at Tel Arad began the same year. Arad grew with immigrants, many from the former Soviet Union, to some 29,000 people, and became a city in 1995.",
   where:"The photograph: Boris Carmi, March 1962 (catalogued by the National Library of Israel as ‘אזור חבל ערד’, ‘Arad region area’; what the round structure is, perhaps a water tower, is not known). For the founding day see the postal cancel beside it.",
   also:[{photo:{src:FP+"Arad_Aerial_View.jpg?width=960", find:true, caption:"Arad from the air, 2012.", credit:"Amos Meron, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Arad_Aerial_View.jpg"},
     where:"General knowledge (the photo). Population 29,504 in 2024 (Israel's Central Bureau of Statistics, as cited; to check)."},
    {photo:{src:FP+"Israel_Commemorative_Cancel_1962_Arad-Settlement_Day.jpg?width=960", find:true, caption:"The Israel Post cancel for Arad's ‘Settlement Day’: ‘יום ההתנחלות’, ‘ARAD · 21.11.62’, with the name in Hebrew and Arabic.", credit:"Israel Post, public domain, via Wikimedia Commons", href:C+"Israel_Commemorative_Cancel_1962_Arad-Settlement_Day.jpg"},
     where:"The founding day, 21 November 1962 (24 Heshvan 5723). The Arad region directors' report no. 21 (Oct–Dec 1962), as summed up by the Arad Historical Museum: ‘חגיגות ההתנחלות התקיימו ב־21.11.62 בהשתתפות בן גוריון’ (‘the settlement celebrations took place on 21.11.62 with the participation of Ben-Gurion’), and 70 families lived in the first asbestos houses by 11.11.62."}],
   more:["The town was planned for 10,000–20,000 people by a team under Aryeh Eliav; the chief architect was Yona Pitelson (as given on Wikipedia; to anchor).", "Tel Arad is now a national park, with the lower city and the fortress partly restored.", "Tel Arad, the Bedouin village near the site, is unrecognised by the state. Its size is given as about 1,700 (Negev Coexistence Forum) or ‘around 3,500 residents’ (+972 Magazine, 24 June 2026, which reports that about 200 members of the Al-Nabari family pulled down their own homes in June 2026 after a court ruling). An Israeli government statement on its status is not yet found."],
   alt:"For Israelis Arad is a desert town of the 1960s, named after the biblical city. For the Negev Bedouin the area is part of their land: the Jahalin, removed in the early 1950s, remember Tel Arad as their home, and the Bedouin of the Tel Arad village ask to be recognised where they live. See the Bedouin removals stop."}
];

const FORT = [35.1261, 31.2808];      // the Iron Age fortress and shrine (geotagged Commons photos of the shrine)
const LOWER = [35.1232, 31.2782];     // the Early Bronze lower city (geotagged Commons photos; approximate centre)
const SITES = [
  {id:"lower", at:LOWER, side:"left", phases:[
    {from:-4000, to:-2650, name:"Arad (Early Bronze city)", state:"active", blurb:"A village from about 4000 BCE, a walled city of some 10 hectares from about 3000 BCE, abandoned about 2650 BCE."},
    ...perPeriod(-2650, 1962, {name:"Tel Arad, lower city (ruin)", state:"ruin", blurb:"The walls and houses of the Early Bronze city, under the hill of the later fortress.", basis:"The remains themselves (Amiran's excavations from 1962)."}),
    ...perPeriod(1962, 2027, {name:"Tel Arad, lower city (national park)", state:"ruin", blurb:"Excavated by Ruth Amiran from 1962; part of Tel Arad National Park.", basis:"General knowledge."})
  ]},
  {id:"fort", at:FORT, side:"right", phases:[
    ...perPeriod(-2650, -950, {name:"The hill (empty)", state:"ruin", blurb:"The highest point of the abandoned Early Bronze city; nothing built here.", known:"consensus", basis:"The excavations (Aharoni; Herzog 2002): no Middle or Late Bronze remains."}),
    {from:-950, to:-586, name:"Arad fortress (Judah)", state:"active", blurb:"A village, then a royal fortress of Judah with a shrine to YHWH."},
    {from:-586, to:135, name:"Arad (Persian, Hellenistic and Roman forts)", state:"active", blurb:"A series of forts on the hill; Aramaic ostraca of the Persian period.", known:"consensus", basis:"The excavations (Aharoni; Herzog 2002, strata V–III; to cite with pages)."},
    {from:135, to:650, name:"Tel Arad (ruin)", state:"ruin", blurb:"The ruined forts; a village named Arad was still known in the region."},
    {from:650, to:860, name:"Arad (Early Islamic fort)", state:"active", blurb:"The old fort rebuilt as a fortified station, used for about two centuries.", known:"consensus", basis:"The excavations (Herzog 2002, stratum II; to cite with page)."},
    ...perPeriod(860, 1962, {name:"Tell ʿArad (ruin)", state:"ruin", blurb:"A bare mound in Bedouin grazing land, used as a burial ground.", basis:"Robinson (1838); Survey of Western Palestine (1883); A Handbook of Syria (1920)."}),
    ...perPeriod(1962, 2027, {name:"Tel Arad fortress (national park)", state:"ruin", blurb:"Excavated by Yohanan Aharoni from 1962; the fortress walls and shrine are partly restored.", basis:"General knowledge."})
  ]},
  {id:"village", at:[35.1450, 31.2919], side:"right", phases:[
    ...perPeriod(1951, 1962, {name:"Tel Arad area (Bedouin moved here)", state:"active", blurb:"In 1951–52 the military government moved Bedouin families from other parts of the Negev, mostly from around Laqiya, to the Tel Arad area. Contested: see the Bedouin removals stop. Position: the village of today (en.wikipedia).", basis:"Ben-Gurion in the Knesset, 6 Feb 1952, and Israeli military reports, as quoted in G. Algazi, Journal of Palestine Studies (2024)."}),
    ...perPeriod(1962, 2027, {name:"Tel Arad (unrecognised Bedouin village)", state:"active", blurb:"A Bedouin village that the state does not recognise; estimates of its size range from about 1,700 to 3,500 people.", basis:"Negev Coexistence Forum (dukium.org); +972 Magazine (24 June 2026)."})
  ]},
  {id:"town", at:[35.2153, 31.2611], side:"left", phases:[
    ...perPeriod(1962, 2027, {name:"Arad", state:"active", blurb:"The Israeli town founded in 1962, a city since 1995."})
  ]}
];

const CITY_NAMES = [
  {from:-4000, to:-2650, name:"Arad"},
  {from:-2650, to:-950,  name:"(no town)"},
  {from:-950,  to:135,   name:"Arad"},
  {from:135,   to:650,   name:"Arad (ruin)"},
  {from:650,   to:860,   name:"Arad"},
  {from:860,   to:1948,  name:"Tell ʿArad (ruin)"},
  {from:1948,  to:1962,  name:"Tel Arad"},
  {from:1962,  to:2027,  name:"Arad · Tel Arad"}
];

// All outlines are rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:-3000, to:-2650, ring:oval(35.1232, 31.2782, 0.0019, 0.0015)},
  {cls:"walled", from:-950,  to:-586,  ring:oval(35.1261, 31.2808, 0.0004, 0.0003)},
  {cls:"sprawl", from:1962,  to:2027,  ring:oval(35.2050, 31.2590, 0.0180, 0.0110)}
];

const NAMES = [
  {form:"עֲרָד ʿArad", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he",
   quote:"הַכְּנַעֲנִי מֶלֶךְ־עֲרָד יֹשֵׁב הַנֶּגֶב", trans:"the Canaanite, king of Arad, who dwelt in the Negeb", where:"Numbers 21:1",
   note:"The Hebrew Bible also speaks of ‘the Negeb of Arad’ (Judges 1:16). Ostracon 24 from the Iron Age fortress begins ‘מערד’, ‘from Arad’."},
  {form:"ʿrd (Egyptian)", lang:"Egyptian", when:"About 925 BCE",
   anchor:"Name-rings 107–112 in the list of Shoshenq I (Shishak) at Karnak (OIP 74, 1954, pl. 4), read ‘the forts of Great Arad’ and ‘Arad of the house of Yeroham’ (readings after Kitchen and Aharoni)."},
  {form:"Αραδ Arad", lang:"Greek (Septuagint, Eusebius)", when:"From the 3rd c. BCE",
   anchor:"Eusebius' Onomasticon, ‘Ἀράδ … ἔστιν εἰς ἔτι νῦν κώμη’, ‘there is still now a village’ (Klostermann 1904, p. 14); a bishop ‘Ἀράδων’, ‘of the Aradites’, in 536 (Mansi VIII, col. 1171)."},
  {form:"تل عراد Tell ʿArād", lang:"Arabic", when:"Kept by the Bedouin", rtl:"ar",
   quote:"a hill called Tell ‘Arad", trans:"Robinson's spelling of the Arabic name", where:"E. Robinson, Biblical Researches II (1841), p. 473",
   note:"The Bedouin kept the name for over a thousand years with no village on the site; this is how Robinson identified it. No Arabic-script source for the name has been found yet."},
  {form:"ערד Arad", lang:"Hebrew", when:"From 1962",
   anchor:"The Israeli town's official name, taken from the ancient site (general knowledge)."}
];
const NAME_MORE = [
  "The name stayed with the hill, Tell ʿArad, though no one lived on it; the modern town took it from there and stands 8 km to the east.",
  "Some scholars think ‘Arad’ first named the whole region (‘the Negeb of Arad’); see the No town card."
];
const NAME_ALT = "The meaning of the name is not known. Arad in Syria (Arwad, Greek Arados) is a different place.";

ATLAS.addCity({
  id: "arad", name: "Arad", title: "Arad and Tel Arad through time",
  tri: [{t:"ערד", lang:"he"}, {t:"عراد", lang:"ar"}, {t:"Arad · Tel Arad"}],
  center: [35.1750, 31.2730], zoom: 12.2, start: 0.2,
  labelAt: [35.1750, 31.2960], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "ʿArad · Arad · Tell ʿArād · Tel Arad"
});
})();
