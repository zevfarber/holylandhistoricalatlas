// Hebron (al-Khalil): city data for the shared beta atlas map. Started 9 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the town existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" have not been seen in the original edition yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
// Two places: the ancient town on the hill of Tel Rumeida, and the later town in the valley around the Haram (Cave of the Patriarchs).
// Benjamin of Tudela (c. 1170) already says the old town on the hill is in ruins and the town of his day is in the valley.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Middle Bronze",   from:-2000, to:-1550, ruler:"Canaanite city-states", tint:"#d9b38c", note:"A walled Canaanite town on the hill of Tel Rumeida, above the valley where the old city of Hebron stands today."},
  {name:"Late Bronze",     from:-1550, to:-1150, ruler:"Canaanite city-states under Egypt", tint:"#e2b684", note:"Little is known. The hill was thinly settled, if at all; Hebron is not named in the Amarna letters."},
  {name:"Iron Age",        from:-1150, to:-586,  ruler:"Kingdom of Judah", tint:"#cba3b3", note:"A town of the hill country of Judah. The Bible makes it David's first royal seat; in the late 8th century BCE its name is stamped on the royal jars of Judah."},
  {name:"Persian",         from:-586,  to:-332,  ruler:"Babylonian, then Persian rule (Idumea)", tint:"#b9c79c", note:"After the fall of Judah the southern hill country is settled by Edomites (Idumeans); that Hebron lay in Idumea is an inference. Nehemiah lists Judahites living in Kiriath-arba."},
  {name:"Hellenistic",     from:-332,  to:-112,  ruler:"Ptolemies, then Seleucids", tint:"#a7c4d2", note:"A town of Idumea. Judas Maccabeus attacks it in the 160s BCE."},
  {name:"c. 112 BCE",      from:-112,  to:-111,  ruler:"Hasmonean Judea", tint:"#d6c2a0", note:"The Hasmonean John Hyrcanus conquers Idumea. Josephus says he let the Idumeans stay only if they were circumcised and kept the Jews' laws; most converted, and some may have left. The date is approximate (c. 112–108 BCE)."},
  {name:"Hasmonean",       from:-111,  to:-63,   ruler:"Hasmonean Judea", tint:"#9fbccb", note:"Idumea, Hebron with it, is part of the Hasmonean state; its people are now counted as Jews."},
  {name:"Roman",           from:-63,   to:324,   ruler:"Rome (with Herod's kingdom in between)", tint:"#d8a898", note:"Herod's monumental enclosure is built over the traditional tombs of the patriarchs. The town is taken and burned in the Jewish revolt of 66–70 CE."},
  {name:"Byzantine",       from:324,   to:637,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"A Christian pilgrim town. Constantine builds a basilica at Mamre; the patriarchs' tombs are shown inside the great enclosure."},
  {name:"Early Islamic",   from:637,   to:1099,  ruler:"The caliphates", tint:"#a6cdb0", note:"Ḥabrā, ‘the village of Abraham al-Khalīl’, grows up around the enclosure, which becomes a mosque with lodgings for pilgrims."},
  {name:"Crusader",        from:1099,  to:1187,  ruler:"Kingdom of Jerusalem", tint:"#e5c686", note:"Saint Abraham, a crusader town and castle; the enclosure becomes a church. The old town on the hill lies in ruins."},
  {name:"Ayyubid–Mamluk",  from:1187,  to:1516,  ruler:"Ayyubids, then the Mamluk Sultanate", tint:"#cdb8a2", note:"Muslim-ruled from 1187. al-Khalīl is a pilgrimage town around the mosque of Abraham, with a public kitchen for visitors."},
  {name:"Ottoman",         from:1516,  to:1918,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"al-Khalīl, a market town of glass, leather and grapes, with a small Jewish quarter near the mosque."},
  {name:"British",         from:1918,  to:1929,  ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"British forces pass Hebron in December 1917. Under the Mandate it is the main town of the Hebron sub-district, with an old Jewish community near the mosque."},
  {name:"1929",            from:1929,  to:1930,  exact:true, ruler:"British Mandate", tint:"#d6c2a0", note:"In the riots of 24 August 1929 Jews of Hebron are killed (the British commission's report is quoted on the British card), and the British move the survivors to Jerusalem. How it happened is told differently; each side's account will be shown once anchored."},
  {name:"British",         from:1930,  to:1936,  ruler:"British Mandate", tint:"#d8b4b4", note:"A few Jewish families return to Hebron in the early 1930s."},
  {name:"1936",            from:1936,  to:1937,  exact:true, ruler:"British Mandate", tint:"#d6c2a0", note:"At the start of the Arab revolt of 1936 the British authorities move the remaining Jews out of Hebron. Each side's account will be shown once anchored."},
  {name:"Late Mandate",    from:1937,  to:1948,  ruler:"British Mandate", tint:"#d8b4b4", note:"Hebron is an Arab town with no Jewish residents."},
  {name:"Jordanian rule",  from:1948,  to:1967,  ruler:"Jordan (annexed in 1950; contested)", tint:"#d4c9a8", note:"After the 1948 war Hebron is held by Jordan. Refugee camps (al-ʿArrub, al-Fawwar) are set up nearby."},
  {name:"Israeli rule",    from:1967,  to:1997, exactTo:true, ruler:"Israeli military government", tint:"#b4c6e0", note:"Israel captures the West Bank in June 1967. Jewish settlers return to Hebron (Kiryat Arba from 1968, then the old city). The terms used for this rule are contested."},
  {name:"Divided city (H1/H2)", from:1997, to:2000, exactFrom:true, ruler:"Palestinian Authority (H1) and Israel (H2); contested", tint:"#c9c2d6", note:"Under the 1997 Hebron Protocol the city is split: most of it (H1) passes to the Palestinian Authority; Israel keeps security control of H2, which includes the old city, the Haram and the Jewish settlements."},
  {name:"Closures in H2 (2000s)", from:2000, to:2007, ruler:"Palestinian Authority (H1) and Israel (H2); contested", tint:"#d6c2a0", note:"During and after the second intifada Israel closes streets of H2 to Palestinians, Shuhada Street among them, and many Palestinian residents of the old city's centre leave. Why, and how many, is told differently; each side's account will be shown once anchored."},
  {name:"Divided city (H1/H2)", from:2007, to:2026, ruler:"Palestinian Authority (H1) and Israel (H2); contested", tint:"#c9c2d6", note:"Under the 1997 Hebron Protocol the city is split: most of it (H1) passes to the Palestinian Authority; Israel keeps security control of H2, which includes the old city, the Haram and the Jewish settlements."}
];

// Split one long phase along the period boundaries, so a card never shows a date from another period.
function perPeriod(from, to, f){
  return STOPS.filter(s => s.to > from && s.from < to).map(s => {
    const a = Math.max(from, s.from), b = s.to >= 2026 && to >= 2026 ? 2027 : Math.min(to, s.to);
    const p = Object.assign({}, f, {from:a, to:b});
    if (a === s.from && s.exactFrom) p.exactFrom = true;
    if (b === s.to && s.exactTo) p.exactTo = true;
    return p;
  });
}

const PERIOD_ANCHORS = [
  {site:"tel", status:"draft",
   photo:{src:FP+"Ancient_walls_near_olive_trees_in_Hebron's_Tel_Hevron_-_Admot_Yishai_neighborhood.jpg?width=960", caption:"Ancient walls in the olive grove on Tel Rumeida (Tel Hevron), Hebron, 2016.", credit:"CarlSerafino, CC BY-SA 4.0", href:C+"Ancient_walls_near_olive_trees_in_Hebron's_Tel_Hevron_-_Admot_Yishai_neighborhood.jpg"},
   claim:"In the Middle Bronze Age Hebron was a walled town on the hill of Tel Rumeida, west of the valley where the later town grew. The excavators found a massive city wall of that age.",
   where:"Tel Rumeida (Tel Hevron), Hebron. Excavations: P. C. Hammond (1964–1966); A. Ofer (Judean Hills Survey, 1984–1986); J. R. Chadwick; E. Eisenberg and D. Ben-Shlomo for the Israel Antiquities Authority (2014; The Tel Hevron 2014 Excavations, 2017). The photo probably shows the ‘cyclopean’ wall in Area 53B (to confirm).",
   also:[{quote:"וְחֶבְרוֹן שֶׁבַע שָׁנִים נִבְנְתָה לִפְנֵי צֹעַן מִצְרָיִם", rtl:"he",
     trans:"Now Hebron was built seven years before Zoan in Egypt.", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917",
     role:"tradition", where:"Numbers 13:22. A biblical note on Hebron's great age, written centuries later; it anchors that Hebron was remembered as very old, not a date."}],
   more:["The excavators' report: ‘MB II cyclopean city wall… width of upper part 3.6 m, preserved height 4.1 m… constructed on the bedrock, of polygonal blocks’ (E. Eisenberg and D. Ben-Shlomo, Hadashot Arkheologiyot–ESI 128, 2016). In Area 53B about 70 m of it are exposed.", "A cuneiform tablet of the Old Babylonian period, an account of sheep and goats, was found on Tel Rumeida in 1986 (M. Anbar and N. Na'aman, ‘An Account Tablet of Sheep from Ancient Hebron’, Tel Aviv 13, 1986, pp. 3–12; CDLI P567407, Israel Museum). It does not name the town; its text and an open photo are still to find.", "The Bible's older name for Hebron is Kiriath-arba (Genesis 23:2; Joshua 14:15)."],
   alt:"The date of the great wall is disputed. P. C. Hammond, E. Eisenberg and D. Ben-Shlomo date it to Middle Bronze II (the majority view); D. Ussishkin dates it to Iron IIB, the 8th century BCE (2016, pp. 148–150; ZDPV 137, 2021, pp. 125–136). Ben-Shlomo (Judea and Samaria Research Studies 34/1, 2025) finds that both datings rest more on parallels than on clear stratigraphy. That the Middle Bronze town was called Hebron is an inference from the site and the biblical name; no text of that age names it."},
  {site:"tel", status:"draft",
   claim:"Little is known of Hebron in the Late Bronze Age. No Egyptian or Amarna text names it. The Bible remembers it as a Canaanite town with a king, Hoham, at the time of the conquest; the hill seems to have been thinly settled.",
   quote:"אֶל־הוֹהָם מֶלֶךְ־חֶבְרוֹן", rtl:"he",
   trans:"…unto Hoham king of Hebron…", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917",
   role:"tradition", where:"Joshua 10:3. A biblical tradition written down centuries later; it anchors how Hebron was remembered, not a date.",
   more:["Late Bronze II levels on Tel Rumeida: J. R. Chadwick (2018, pp. 175–179), cited by Ben-Shlomo (2025). The Late Bronze was a low point for settlement in the central hill country."],
   alt:"No text of the Late Bronze Age names Hebron; any claim that one does is unverified."},
  {site:"tel", status:"draft",
   photo:{src:FP+"LMLK_seal_(Hebron)._Israel_Museum%2C_Jerusalem.JPG?width=960", caption:"A jar handle stamped lmlk ḥbrn, ‘belonging to the king, Hebron’. Late 8th century BCE, found at Lachish. Israel Museum, Jerusalem.", credit:"Chamberi, CC BY-SA 3.0", href:C+"LMLK_seal_(Hebron)._Israel_Museum,_Jerusalem.JPG"},
   claim:"In the Iron Age Hebron was a town of the kingdom of Judah. Its name is one of four place names stamped on the handles of Judah's royal storage jars in the late 8th century BCE; the Bible makes it David's first royal seat.",
   quote:"למלך חברן",
   rtl:"he",
   trans:"(Belonging) to the king. Hebron", transNote:"Paleo-Hebrew letters, written here in square script; ḥbrn without the vowel letter. Reading as given by the Israel Museum (‘belonging to the king, Hebron’); letters to check on the handle",
   where:"LMLK seal impression on a jar handle, late 8th century BCE (reign of Hezekiah). This handle: Israel Museum, Jerusalem (from Lachish; inventory number to check). The four LMLK place names are Hebron, Ziph, Socoh and mmšt.",
   also:[{quote:"וַיְהִי מִסְפַּר הַיָּמִים אֲשֶׁר הָיָה דָוִד מֶלֶךְ בְּחֶבְרוֹן עַל־בֵּית יְהוּדָה שֶׁבַע שָׁנִים וְשִׁשָּׁה חֳדָשִׁים", rtl:"he",
     trans:"And the time that David was king in Hebron over the house of Judah was seven years and six months.", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917",
     role:"tradition", where:"2 Samuel 2:11. The Book of Samuel was edited long after David's time (10th century BCE)."}],
   more:["Excavated: Iron Age houses (a four-room house of Hezekiah's time is shown on the site), and a tower and glacis of the 8th–7th centuries BCE dated by pottery and a Hebrew seal (Eisenberg and Ben-Shlomo, HA-ESI 2016; Ofer; Chadwick).", "This handle's museum number, and whether its stamp reads ḥbrn, are still to check against the Israel Museum record.", "Why Hebron is on the royal jars (a royal estate, a district centre or a storehouse) is debated (who says what, to cite)."],
   alt:"How far the stories of David at Hebron are historical is debated; the LMLK stamps show Hebron as a royal centre of Judah two and a half centuries later."},
  {site:"tel", status:"draft",
   claim:"After the fall of Judah the southern hill country came under Edomite (Idumean) settlement and Persian rule; Hebron was probably part of it. The Book of Nehemiah still lists Judahites living in Kiriath-arba, the old name of Hebron.",
   quote:"וְאֶל־הַחֲצֵרִים בִּשְׂדֹתָם מִבְּנֵי יְהוּדָה יָשְׁבוּ בְּקִרְיַת הָאַרְבַּע וּבְנֹתֶיהָ", rtl:"he",
   trans:"And for the villages, with their fields, some of the children of Judah dwelt in Kiriath-arba and the towns thereof", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917",
   where:"Nehemiah 11:25 (5th–4th century BCE). Whether this list describes the Persian period or an older ideal of Judah's lands is debated.",
   more:["Aramaic ostraca of the 4th century BCE from Idumea (the ‘Idumean ostraca’, probably from Khirbet el-Kom, west of Hebron) show an Edomite and Arab population in the region (I. Eph'al and J. Naveh 1996; A. Lemaire; to cite).", "Persian-period finds on Tel Rumeida are few (to check)."],
   alt:"Scholars differ on whether Hebron was inside or outside the Persian province of Yehud; most put it in Idumea, south of Yehud's border (who says what, to cite). No ancient text found so far names Hebron as part of Idumea in this period, and the Idumean ostraca do not name it."},
  {site:"tel", status:"draft",
   claim:"In the Hellenistic period Hebron was a town of Idumea. 1 Maccabees tells that Judas Maccabeus struck Hebron in the 160s BCE; later in the 2nd century the Hasmonean John Hyrcanus annexed Idumea.",
   quote:"καὶ ἐξῆλθεν Ιουδας καὶ οἱ ἀδελφοὶ αὐτοῦ καὶ ἐπολέμουν τοὺς υἱοὺς Ησαυ ἐν τῇ γῇ τῇ πρὸς νότον καὶ ἐπάταξεν τὴν Χεβρων καὶ τὰς θυγατέρας αὐτῆς καὶ καθεῖλεν τὰ ὀχυρώματα αὐτῆς καὶ τοὺς πύργους αὐτῆς ἐνεπύρισεν κυκλόθεν",
   trans:"And Judas and his brothers went out and fought the sons of Esau in the land toward the south, and he struck Hebron and its villages, pulled down its strongholds and burned its towers all around", transNote:"literal translation",
   where:"1 Maccabees 5:65 (written c. 100 BCE). Greek: Septuagint, ed. A. Rahlfs (via Wikisource).",
   more:["John Hyrcanus' conquest of Idumea, which names Adora and Marisa but not Hebron: ‘Ὑρκανὸς δὲ καὶ τῆς Ἰδουμαίας αἱρεῖ πόλεις Ἄδωρα καὶ Μάρισαν, καὶ ἅπαντας τοὺς Ἰδουμαίους ὑπὸ χεῖρα ποιησάμενος ἐπέτρεψεν αὐτοῖς μένειν ἐν τῇ χώρᾳ, εἰ περιτέμνοιντο τὰ αἰδοῖα καὶ τοῖς Ἰουδαίων νόμοις χρήσασθαι θέλοιεν’; Whiston: ‘Hyrcanus took also Dora and Marissa, cities of Idumea, and subdued all the Idumeans; and permitted them to stay in that country, if they would circumcise their genitals, and make use of the laws of the Jews’ (Josephus, Antiquities 13.257–258)."],
   alt:"1 Maccabees is a Hasmonean court history; ‘the sons of Esau’ are the Idumeans. That Hebron was in Idumea is an inference (Josephus, War 4.529, has Simon bar Giora enter Idumea and take Hebron first); no source says Hyrcanus took Hebron."},
  null, null,
  {site:"haram", status:"draft",
   photo:{src:FP+"Western_Wall_of_Hebron_(Cave_of_the_Patriarchs)_SDC10426.JPG?width=960", caption:"The west wall of the enclosure over the Cave of the Patriarchs, of dressed and drafted blocks, 2009.", credit:"Djampa, CC BY-SA 4.0", href:C+"Western_Wall_of_Hebron_(Cave_of_the_Patriarchs)_SDC10426.JPG"},
   claim:"In the Roman period Hebron was a small town. Josephus, writing in the 70s CE, says the tombs of Abraham's family were still shown there, ‘of fine marble’: the great enclosure over the cave, built in Herod's time, still stands. In 68–69 CE the town was taken by Simon bar Giora and then burned by the Romans.",
   quote:"ὧν καὶ τὰ μνημεῖα μέχρι νῦν ἐν τῇδε τῇ πολίχνῃ δείκνυται πάνυ καλῆς μαρμάρου καὶ φιλοτίμως εἰργασμένα",
   trans:"whose tombs are shown in this small town to this day, of very fine marble and lavishly worked", transNote:"literal translation; Whiston: ‘whose monuments are to this very time showed in that small city; the fabric of which monuments are of the most excellent marble, and wrought after the most elegant manner’",
   where:"Josephus, Jewish War 4.532 (written in the 70s CE). Greek: ed. B. Niese (via Perseus).",
   also:[{quote:"Κερεάλιος δὲ … ἐπὶ Χεβρὼν ἑτέρας πόλεως ἀρχαιοτάτης ἐχώρει … βιασάμενος δὲ τὰς εἰσόδους τὸ μὲν ἐγκαταληφθὲν πλῆθος ἡβηδὸν ἀναιρεῖ, τὸ δ᾽ ἄστυ καταπίμπρησι",
     trans:"Cerealis marched on Hebron, another very ancient city … and forcing the entrances he killed the whole population he caught there, young and old, and burned the town", transNote:"literal translation",
     where:"Josephus, Jewish War 4.554 (Niese, via Perseus), on 69 CE. In War 4.529 Simon bar Giora ‘takes the small town of Hebron’ (πρώτην αἱρεῖ τὴν πολίχνην Χεβρών)."}],
   more:["Josephus' Greek for ‘fine marble’ (War 4.532) is checked against Niese. In War 4.530 he adds that Hebron is older ‘than Memphis in Egypt’. The online Whiston text runs one of Whiston's own notes into 4.533; it is not Josephus.", "E. Robinson, who saw the enclosure in 1838: ‘The walls are built of very large stones, all bevelled and hewn smooth; and similar in all respects to the most ancient parts of the walls around the Haram at Jerusalem’ (Biblical Researches in Palestine II, 1841, p. 434).", "Herodian date: L.-H. Vincent and E. J. H. Mackay, Hébron: le Haram el-Khalîl (1923); D. M. Jacobson, PEQ 113 (1981), pp. 73–80; G. Bar Cochva and H. Shkolnik (2025), with a new radiocarbon date; G. Bar Cochva (2026): ‘The enclosure is widely attributed to Herod on architectural, stylistic, and archeological grounds.’", "Coins and pottery of the Roman period on Tel Rumeida and its slopes (to cite)."],
   alt:"No ancient source names the builder: Josephus does not say who built the tombs he saw, and there is no inscription. The Herodian date is a scholarly consensus on architectural grounds. Medieval Muslim tradition calls it the ‘Solomonic wall’ (al-sūr al-sulaymānī), built by Solomon (Mujīr al-Dīn, al-Uns al-jalīl, 1496, II p. 77)."},
  {site:"haram", status:"draft",
   claim:"In the Byzantine period Hebron was a Christian pilgrimage town. The Bordeaux Pilgrim (333) saw at Cebron a square monument of wonderful stones over the tombs of the patriarchs and their wives, and at the Terebinth (Mamre) two miles away a basilica built by Constantine.",
   quote:"Inde Terebintho Cebron milia II. Ubi est memoria per quadrum ex lapidibus mirae pulchritudinis, in qua positi sunt Abraham, Isaac, Iacob, Sarra, Rebecca et Lia.",
   trans:"From the Terebinth to Cebron, 2 miles. There is a square monument of stones of wonderful beauty, in which Abraham, Isaac, Jacob, Sarah, Rebecca and Leah are laid.", transNote:"literal translation",
   where:"Itinerarium Burdigalense (the Bordeaux Pilgrim, 333 CE), ed. P. Geyer, Itinera Hierosolymitana, CSEL 39 (1898), p. 25.",
   also:[{quote:"in quo loco iacent Abraham et Isaac et Iacob et Sarra, sed et ossa Ioseph, basilica aedificata in quadriporticus, in medio atrio discopertus, per medio discurrit cancellus et ex uno latere intrant christiani et ex alio latere Iudaei, incensa facientes multa.",
     trans:"in that place lie Abraham, Isaac, Jacob and Sarah, and also the bones of Joseph. A basilica has been built with four porticoes, its central court open to the sky; a screen runs through the middle, and Christians enter on one side and Jews on the other, burning much incense.", transNote:"literal translation; Latin from the OCR text of Geyer, page image to check",
     where:"The Piacenza Pilgrim (c. 570), ch. 30, ed. Geyer, CSEL 39, pp. 178–179. The earliest description found of Christians and Jews sharing the site."}],
   more:["Eusebius, Life of Constantine 3.51–53 (ed. Heikel, GCS 7, 1902, pp. 98–100): Constantine's order to clear the pagan altar at Mamre and build a church there (see the Mamre spot)."],
   alt:""},
  {site:"town", status:"draft",
   claim:"Under the caliphs Ḥabrā (Hebron) was ‘the village of Abraham al-Khalīl’: the town grew around the enclosure, now a mosque over the tombs, with lodgings for pilgrims and free meals for the poor.",
   quote:"هي قرية إبراهيم الخليل عم، فيها حصن منيع يزعمون أنه من بناء الجن من حجارة عظيمة منقوشة وسطه قبة من الحجارة اسلامية على قبر إبراهيم، وقبر إسحاق قدام في المغطى، وقبر يعقوب في المؤخر حذاء كل نبي امرأته", rtl:"ar",
   trans:"It is the village of Abraham al-Khalīl, peace be upon him. In it is a strong fortress which they claim was built by the jinn, of huge dressed stones; in its middle is an Islamic dome of stone over the tomb of Abraham, with the tomb of Isaac in front in the covered hall and the tomb of Jacob at the back, each prophet facing his wife", transNote:"literal translation",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE), on Ḥabrā, ed. M. J. de Goeje, BGA III (1877), p. 172 ll. 7–13 (checked against the edition).",
   more:["al-Muqaddasī goes on: ‘the mosque has been made of the enclosure, and houses for visitors built around it’; and of the free meals of lentils in oil: ‘most people think it is from Abraham's own villages, but it is the endowment of Tamīm al-Dārī and others’ (same passage).", "The tradition that the Prophet granted Hebron to Tamīm al-Dārī: ‘…أن يقطعه قريات بالشأم عينون وفلانة والموضع الذي فيه قبر إبراهيم وإسحق ويعقوب…’ (‘…that he grant him villages in Syria: ʿAynūn, such-and-such, and the place where the tomb of Abraham, Isaac and Jacob is…’; Abū ʿUbayd, Kitāb al-Amwāl, no. 683, 9th century). Whether the grant is historical is doubted."],
   alt:""},
  {site:"town", status:"draft",
   claim:"The crusaders held Hebron, which they called Saint Abraham, from 1099 to 1187; the mosque became a church. About 1170 a Jewish traveller found the old town on the hill in ruins and the town of his day in the valley by the field of Machpelah.",
   quote:"ומשם שש פרסאות לש' אברם דברון היא חברון. אבל מדינת חברון היתה בהר והיא חריבה היום. ובעמק בשדה המכפלה שם העיר היום", rtl:"he",
   trans:"From there it is six parasangs to St. Abram de Bron, which is Hebron. The old city of Hebron stood on the mountain, and it is in ruins today; and in the valley, by the field of Machpelah, is the city today", transNote:"literal translation. Adler's English (p. 25): ‘the old city stood on the mountain, but is now in ruins; and in the valley by the field of Machpelah lies the present city’",
   where:"Benjamin of Tudela, Travels (c. 1170), ed. M. N. Adler (1907), Hebrew pp. 26–27, English p. 25.",
   more:["Benjamin goes on (his claim): ‘Here there is the great church called St. Abram, and this was a Jewish place of worship at the time of the Mohammedan rule’ (Adler p. 25; Hebrew: ‘ושם הבמה הגדולה שקורין ש' אברם והיא היתה כנסת היהודים בימי ישמעאלים’).", "In 1119 the canons of Saint Abraham opened the cave (on ‘vij kal. julii’, 25 June) and reported finding the bones of Jacob, Abraham and Isaac; they call the town ‘Cariatarbe’ (Canonici Hebronensis tractatus, RHC Occ. V, 1895, pp. 302–314). Yāqūt, quoting al-Harawī, also tells of the Franks entering the cave in 513 AH (1119), under King Baldwin.", "‘Balduinus Sancti Abrahe’, lord of Saint Abraham, witnesses royal charters of 1126–1136 (cited in RHC Occ. V; charter wording still to see)."],
   alt:""},
  {site:"town", status:"draft",
   claim:"Hebron was Muslim-ruled from 1187. The Mamluk sultans endowed the mosque of Abraham; in 1326 Ibn Baṭṭūṭa found a small town of great standing in a valley, with a mosque of dressed stone over the cave of the patriarchs.",
   quote:"ثم سافرت من غزة إلى مدينة الخليل … وهي مدينة صغيرة الساحة كبيرة المقدار مشرقة الأنوار حسنة المنظر عجيبة المخبر، في بطن واد، ومسجدها أنيق الصنعة محكم العمل بديع الحسن سامي الارتفاع، مبني بالصخر المنحوت", rtl:"ar",
   trans:"Then I travelled from Gaza to the city of al-Khalīl (Hebron) … It is a city small in area but great in standing, radiant, fair to see and wonderful within, in the bottom of a valley. Its mosque is elegantly made, solidly built, of rare beauty and lofty height, built of dressed stone", transNote:"literal translation",
   where:"Ibn Baṭṭūṭa, Tuḥfat al-nuẓẓār (dictated 1355; visit of 1326). Arabic as on Arabic Wikisource; checked against C. Defrémery and B. R. Sanguinetti, Voyages d'Ibn Batoutah I (1853), p. 114 ll. 7–12, continued on p. 115.",
   also:[{quote:"وبلغه أن اليهود والنصارى تؤخذ منهم حقوق عن زيارة الخليل… فأنكر ذلك وكتب مرسوماً يمنع النصارى واليهود من دخول المقام الشريف", rtl:"ar",
     trans:"It reached him that fees were being taken from Jews and Christians for visiting al-Khalīl… he disapproved of this and wrote a decree forbidding Christians and Jews from entering the noble shrine", transNote:"literal translation; Arabic from a digital (OCR) text, to check against the printed page",
     where:"Ibn ʿAbd al-Ẓāhir, al-Rawḍ al-zāhir (life of the sultan Baybars), ed. al-Khuwayṭir (1976), p. 251, on 664 AH / 1266. Later echoed by al-Maqrīzī, al-Sulūk II p. 33."}],
   more:["After Baybars' decree Jews could pray only at the steps outside the Haram (the ‘seventh step’), until 1967 (later sources; to cite).", "Mujīr al-Dīn (1496) lists the town's quarters, among them ‘حارة النصارى’ (the Christian quarter) and ‘حارة اليهود’ (the Jewish quarter) (al-Uns al-jalīl II p. 78; digital text, to check)."],
   alt:""},
  {site:"town", status:"draft",
   photo:{src:FP+"General_view%2C_Hebron%2C_Holy_Land%2C_(i.e._West_Bank)-LCCN2002724987.jpg?width=960", caption:"‘General view, Hebron, Holy Land.’ Photochrom print, 1890–1900.", credit:"Detroit Publishing Co., Library of Congress (LCCN 2002724987), public domain", href:C+"General_view,_Hebron,_Holy_Land,_(i.e._West_Bank)-LCCN2002724987.jpg"},
   claim:"Under Ottoman rule, from 1516, al-Khalīl was a market town in the valley around the mosque of Abraham, with a small Jewish quarter. By the 1890s it filled the valley and the slopes beside it.",
   where:"Photochrom print, Detroit Publishing Company, 1890–1900; Library of Congress, Photochrom Prints collection.",
   also:[{quote:"there were at the time fifteen hundred taxable Muhammedans, and forty-one Jews who paid taxes, besides some two hundred Jews who had European protections… He estimated the whole population at ten thousand souls",
     transNote:"original English",
     where:"E. Robinson, Biblical Researches in Palestine II (1841), p. 453, reporting what Elias, the only Christian in Hebron, told him in 1838. On p. 435 he notes that ‘the jealous bigotry of the Mussulmans of Hebron precludes all admittance to Franks and Christians’ to the Haram."}],
   more:["The Ottoman tax register of 1596 lists Hebron (Hütteroth and Abdulfattah, Historical Geography of Palestine, 1977; page and figures to check).", "The Jewish quarter (Ḥārat al-Yahūd), with the Avraham Avinu synagogue, from the 16th century (to cite)."],
   alt:"An Ottoman document for Ottoman rule (the 1596 register entry, or a sharia court record of Hebron) is still to add; the photograph shows the town, not who ruled it."},
  {site:"town", status:"draft",
   claim:"British forces passed Hebron on their way to Jerusalem in December 1917; Britain then ruled it, under the League of Nations Mandate from the 1920s. In the riots of August 1929 Jews of Hebron were killed and the old Jewish community left the town.",
   quote:"Welsh troops, with a Cavalry regiment attached, had advanced from their positions north of Beersheba up the Hebron-Jerusalem road on the 4th. No opposition was met, and by the evening of the 6th the head of this column was ten miles north of Hebron.",
   transNote:"original English (checked against the Gazette)",
   where:"General Allenby's despatch of 16 December 1917, Supplement to the London Gazette, 25 January 1918 (issue 30492), p. 1194, para. 21.",
   also:[{quote:"Hebron: Moslems 16,074; Jews 430; Christians 73; total 16,577",
     transNote:"figures from the table",
     where:"Census of Palestine 1922, ed. J. B. Barron, Table III, p. 6. In 1931: 17,531 persons, of them Moslems 17,276, Jews 135, Christians 112, Bahais 8 (Census of Palestine 1931, ed. E. Mills, p. 32)."},
    {quote:"About 9 o'clock on the morning of the 24th of August, Arabs in Hebron made a most ferocious attack on the Jewish ghetto and on isolated Jewish houses lying outside the crowded quarters of the town. More than 60 Jews—including many women and children—were murdered and more than 50 were wounded.",
     transNote:"original English",
     where:"Report of the Commission on the Palestine Disturbances of August 1929 (the Shaw Report), Cmd. 3530 (1930), p. 64."}],
   more:["Who says what on 1929. The Shaw Commission found: ‘There is no evidence that the Mufti issued any requests to Moslems in Palestine to come up to Jerusalem on the 23rd of August…’; ‘The charges of premeditation and of organization of the disturbances are not proved against the Palestine Arab Executive…’; but ‘…neither the Mufti nor the Palestine Arab Executive can be acquitted of blame’ (Conclusions 8, 10, 13, pp. 158–159). The Zionist side held that the riots were incited and the Mufti responsible; the commissioner Harry Snell's Note of Reservations leans that way (wording to quote). The Arab side, as the Commission summed it up, put the cause in fear of Jewish immigration and land purchase (wording to quote).", "Jewish survivors' accounts and Palestinian accounts both tell of Arab families who sheltered Jews (to cite each). The remaining Jews left Hebron in 1936 (source to find)."],
   alt:"December 1917 marks the British military occupation. Civil government began in 1920, and the Mandate formally took effect in 1923."},
  null, null, null, null,
  {site:"town", status:"draft", contested:true,
   claim:"After the 1948 war Hebron was held by Jordan. In April 1950 Jordan's parliament declared the union of the West Bank with the kingdom. Refugee camps were set up near the city.",
   quote:"يقرر مجلس الأمة الأردني الممثل للضفتين في هذا اليوم الواقع في (7 رجب سنة 1369 الموافق لتاريخ 24 نيسان 1950) ويعلن ما يأتي: أولاً ـ تأييد الوحدة التامة بين ضفتي الأردن الشرقية والغربية واجتماعهما في دولة واحدة هي (المملكة الأردنية الهاشمية)", rtl:"ar",
   trans:"The Jordanian National Assembly, representing the two banks, resolves on this day (7 Rajab 1369, corresponding to 24 April 1950) and declares the following: First, support for complete unity between the two banks of the Jordan, the East and the West, and their union in one state, the Hashemite Kingdom of Jordan", transNote:"literal translation",
   where:"Resolution of the Jordanian Parliament, 24 April 1950. Arabic as transcribed on Arabic Wikipedia, citing M. ʿAbd al-Hādī (1975), p. 193, and PalQuest no. 16343 (to check against an official text). The same anchor as on the Bethlehem and Nablus maps.",
   also:[{quote:"In the BETHLEHEM-HEBRON area, wherever positions are held by Egyptian forces, the provisions of this Agreement shall apply to the forces of both Parties in each such locality",
     transNote:"original English",
     where:"Israel–Egypt General Armistice Agreement, 24 February 1949 (UN S/1264/Corr.1), Article VI.4. Egyptian forces held the Hebron area at the armistice, before Jordan took over."}],
   more:["The camps near Hebron: ‘Arroub Camp was established in 1949’; ‘Fawwar Camp was established in 1949’ (UNRWA camp pages)."],
   alt:"Recognition was limited: Britain recognized the union (‘His Majesty's Government have decided to accord formal recognition to this union’, House of Lords, 27 April 1950) with a reservation on Jerusalem; most states did not recognize the annexation, and Arab League members objected at the time (wording to quote). Jordan gave up its claim to the West Bank in 1988. Palestinians remember 1948 as the Nakba (the catastrophe); Israelis as the War of Independence."},
  {site:"town", status:"draft", contested:true,
   claim:"Israel captured Hebron in the June 1967 war and governed it through a military government. Jewish settlement returned: Kiryat Arba was founded beside the city, and from 1979 settlers lived in the old city.",
   quote:"All authority of government, legislation, appointment and administration pertaining to the region or its residents will now be exclusively in my hands",
   transNote:"unofficial English translation; the official text is to check",
   where:"Proclamation No. 2 of the Israeli military commander of the West Bank, 7 June 1967, clause 3(A). Official text: Collection of Proclamations, Orders and Appointments, no. 1 (to check). The same anchor as on the Bethlehem and Nablus maps.",
   also:[{quote:"On February 10, 1980, the Israeli Cabinet released a communiqué stating that the Israeli Government has 'no objections' to Jews living in the West Bank city of Hebron, 'as in any other part of the land of Israel.'",
     transNote:"original English (a US government summary; the communiqué itself is still to see)",
     where:"Foreign Relations of the United States 1977–1980, vol. IX, doc. 338 (editorial note). The decision followed the killing of a Jewish student in the Hebron market, claimed by a PLO faction."}],
   more:["Passover 1968: a group led by Rabbi Moshe Levinger stayed in Hebron's Park Hotel (primary source to find). The Knesset debated ‘establishing a town near Hebron’ on 2 December 1970 (wording to quote); Kiryat Arba followed.", "Settlers moved into Beit Hadassah in the old city in 1979 (to anchor)."],
   alt:"Who says what. UN bodies, the International Court of Justice and most states call the West Bank occupied territory and the settlements illegal under international law; Israeli governments have used terms such as ‘administered territories’ or ‘Judea and Samaria’, dispute that it is occupied, and say Jews have a historic right to live in Hebron. Palestinians see the settlements in the old city as taking over a Palestinian city; settlers see them as the return of the community driven out in 1929 (statements of each side to cite)."},
  {site:"town", status:"draft", contested:true,
   claim:"Since January 1997 Hebron has been divided. Under the Hebron Protocol about 80% of the city (H1) passed to the Palestinian Authority, while Israel kept security control of H2, about 20%, which includes the old city, the Haram al-Ibrāhīmī (Cave of the Patriarchs) and the Jewish settlements.",
   quote:"The Palestinian Police will assume responsibilities in Area H-1 similar to those in other cities in the West Bank; and Israel will retain all powers and responsibilities for internal security and public order in Area H-2. In addition, Israel will continue to carry the responsibility for overall security of Israelis.",
   transNote:"original English",
   where:"Protocol Concerning the Redeployment in Hebron, 17 January 1997, ‘Security Arrangements Regarding Redeployment in Hebron’, 2(a)–(b). Text: Jewish Virtual Library; also UN UNISPAL. The 80/20 split is the usual press description (its source not traced).",
   more:["The Protocol also says: ‘The movement of vehicles on the Shuhada Road will be gradually returned, within 4 months, to the same situation which existed prior to February 1994.’", "An observer force, TIPH (from Norway, Italy, Denmark, Sweden, Switzerland and Turkey), was set up in 1997 to help ‘maintain normal life in the City of Hebron, thus creating a feeling of security among Palestinians’. Israel ended its mandate in January 2019. Netanyahu: ‘We will not allow the continuation of an international force that acts against us.’ The PA's Nabil Abu Rudeineh said Israel was ‘abandoning the implementation of internationally-brokered signed agreements’ (both as reported by the Times of Israel).", "In July 2017 UNESCO ‘Inscribes Hebron/Al-Khalil Old Town on the World Heritage List’, under the State of Palestine and on the List in Danger (decision 41 COM 8B.1). Netanyahu: ‘Yet another delusional decision by UNESCO. This time they've decided that the Tomb of the Patriarchs in Hebron is a Palestinian site, meaning not a Jewish one…’ The Palestinian foreign minister Riyad al-Mālikī: ‘العالم أقر بحقنا في تسجيل الخليل والحرم الابراهيمي تحت السيادة الفلسطينية’ (‘the world has recognised our right to register Hebron and the Ibrahimi Mosque under Palestinian sovereignty’) (both as reported; official texts to see)."],
   alt:"Who says what. Palestinians and many human-rights groups describe the closed streets of H2 (such as Shuhada Street) as segregation that has emptied the old city; Israel says the restrictions protect the Jewish residents and visitors from attack (statements to cite). In 2024 the UN human rights office counted about ‘700 Israeli settlers’ and ‘around 33,000 Palestinians’ in H2 (OHCHR, 26 August 2024)."},
  null, null
];

// The Haram al-Ibrāhīmī / Cave of the Patriarchs (Me'arat ha-Makhpela). Contested in modern times.
const HARAM_1994 = {
  quote:"Shocked by the appalling massacre committed against Palestinian worshippers in the Mosque of Ibrahim in Hebron, on 25 February 1994, during the holy month of Ramadan",
  transNote:"original English",
  where:"UN Security Council resolution 904 (18 March 1994), preamble. Text: UN documents S/RES/904(1994).",
  also:[{quote:"Strongly condemns the massacre in Hebron and its aftermath which took the lives of more than 50 Palestinian civilians and injured several hundred others;",
    transNote:"original English", where:"UN Security Council resolution 904, operative paragraph 1. The figure counts the killings in the mosque and in the clashes that followed."}],
  more:["On 25 February 1994 Baruch Goldstein, a settler from Kiryat Arba, shot dead Muslim worshippers at prayer in the mosque; 29 is the figure usually given for the dead in the mosque (its wording in the Shamgar report not yet seen).", "The Israeli commission of inquiry (Shamgar Commission, 1994): ‘Dr. Baruch Goldstein bears direct responsibility for the massacre… his actions were premeditated’; ‘The evidence presented to us indicates that he acted alone’; ‘The massacre at the Tomb of the Patriarchs in Hebron was a base and murderous act, in which innocent people bending in prayer to their maker were killed’ (paras. 9, 10, 163; English excerpt in UN CERD/C/282). Its recommendations led to the division of the building into a mosque and a synagogue, with separate entrances (Hebrew full text to cite)."],
  contested:true,
  alt:"Who says what. Hebron's mayor Mustafa Natshe (1994): ‘I accept that he did it alone. But the atmosphere which was created by his colleagues, the settlers, has helped him commit his crime.’ For Muslims the building is the Ibrāhīmī Mosque, a mosque since the 7th century; Palestinians object to the division of 1994 and to Israeli control of entry. For Jews it is the Cave of Machpelah, the second holiest site in Judaism, closed to Jews (beyond the seventh step) from the 13th century to 1967. Both sides' official statements to cite."
};

const TEL = [35.1031, 31.5236];   // Tel Rumeida (Tel Hevron)
const HARAM = [35.1108, 31.5247]; // Haram al-Ibrahimi / Cave of the Patriarchs
const TOWN = [35.1078, 31.5268];  // the old city in the valley
const SITES = [
  {id:"tel", at:TEL, side:"left", phases:[
    {from:-1900, to:-1550, name:"Hebron (Tel Rumeida)", state:"active", blurb:"A walled Canaanite town on the hill."},
    {from:-1550, to:-1150, name:"Tel Rumeida", state:"ruin", blurb:"Thinly settled, if at all.", basis:"Excavations: little Late Bronze material on the hill (Ofer; Chadwick; Eisenberg and Ben-Shlomo 2017; to cite with pages)."},
    {from:-1150, to:-586,  name:"Hebron", state:"active", blurb:"A town of Judah on the hill."},
    {from:-586,  to:-332,  name:"Hebron (Kiriath-arba)", state:"active", blurb:"A small settlement among Edomite (Idumean) neighbours."},
    {from:-332,  to:-63,   name:"Hebron", state:"active", blurb:"A town of Idumea."},
    {from:-63,   to:324,   name:"Hebron (on the hill)", state:"active", blurb:"The small Roman town, on the hill and its slopes.", basis:"Josephus calls it a ‘small town’ (War 4.529); Roman remains on the hill (to cite)."},
    {from:324,   to:637,   name:"Hebron (on the hill)", state:"active", blurb:"The town on the hill and its slopes.", basis:"To anchor (Byzantine finds on Tel Rumeida)."},
    ...perPeriod(637, 1099, {name:"Tel Rumeida", state:"ruin", blurb:"The old hill is left as the town moves down into the valley around the Haram.", basis:"Benjamin of Tudela (c. 1170): ‘the old city of Hebron stood on the mountain, and it is in ruins today’ (see the Crusader card). When the hill was given up is to anchor."}),
    ...perPeriod(1099, 1967, {name:"Tel Rumeida", state:"ruin", blurb:"The ancient hill, with olive groves and a few houses; the shrine of Jesse and Ruth (Dayr al-Arbaʿīn) on its slope.", basis:"Benjamin of Tudela (c. 1170); the hill itself."}),
    ...perPeriod(1967, 2027, {name:"Tel Rumeida", state:"ruin", blurb:"The ancient hill, with Palestinian homes; a Jewish settlement (Admot Yishai) on it since 1984 and an archaeological park since 2018.", basis:"General knowledge; dates to anchor."})
  ]},
  {id:"haram", at:HARAM, side:"right", phases:[
    {from:-20, to:324, name:"Enclosure over the Cave of Machpelah", state:"active", blurb:"A monumental walled enclosure over the traditional tombs of the patriarchs, from Herod's time."},
    {from:324, to:637, name:"Tombs of the patriarchs", state:"active", blurb:"The enclosure, with a church inside, visited by pilgrims."},
    {from:637, to:1099, name:"Mosque of Abraham (al-Ḥaram al-Ibrāhīmī)", state:"active", blurb:"The enclosure made a mosque, with a dome over Abraham's tomb.", basis:"al-Muqaddasī (985); see the Early Islamic card."},
    {from:1099, to:1187, name:"Church of Saint Abraham", state:"active", blurb:"A crusader church inside the enclosure.", basis:"Benjamin of Tudela (c. 1170); see the Crusader card."},
    {from:1187, to:1516, name:"al-Ḥaram al-Ibrāhīmī", state:"active", blurb:"The mosque of Abraham; non-Muslims barred from 1266.", basis:"Baybars' decree (Ibn ʿAbd al-Ẓāhir) and Ibn Baṭṭūṭa (1326); see the Ayyubid–Mamluk card."},
    {from:1516, to:1918, name:"al-Ḥaram al-Ibrāhīmī", state:"active", blurb:"The mosque of Abraham; Jews pray at the seventh step outside.",
     anchor:{photo:{src:FP+"Tombs_of_the_patriarchs%2C_Hebron%2C_Holy_Land%2C_(i.e.%2C_West_Bank)-LCCN2002724989.jpg?width=960", caption:"‘Tombs of the patriarchs, Hebron, Holy Land.’ Photochrom print, 1890–1900.", credit:"Detroit Publishing Co., Library of Congress (LCCN 2002724989), public domain", href:C+"Tombs_of_the_patriarchs,_Hebron,_Holy_Land,_(i.e.,_West_Bank)-LCCN2002724989.jpg"},
       where:"Photochrom print, Detroit Publishing Company, 1890–1900; Library of Congress.", alt:""}},
    {from:1918, to:1948, name:"al-Ḥaram al-Ibrāhīmī", state:"active", blurb:"The mosque of Abraham; Jews still kept to the seventh step.", basis:"To anchor (Mandate-era photographs and reports)."},
    {from:1948, to:1967, name:"al-Ḥaram al-Ibrāhīmī", state:"active", blurb:"The mosque of Abraham, under Jordanian rule.", basis:"To anchor."},
    {from:1967, to:1994, exactTo:true, name:"Ibrāhīmī Mosque / Cave of the Patriarchs", state:"active", blurb:"Under Israeli control; Jews and Muslims both pray inside, at set times.", basis:"To anchor (Israeli arrangements of 1967–68)."},
    {from:1994, to:1997, exactFrom:true, exactTo:true, name:"Ibrāhīmī Mosque / Cave of the Patriarchs", state:"active", blurb:"After the massacre of 25 February 1994, divided into a mosque and a synagogue.", anchor:HARAM_1994},
    {from:1997, to:2027, exactFrom:true, name:"Ibrāhīmī Mosque / Cave of the Patriarchs", state:"active", blurb:"In H2, under Israeli security control; divided into a mosque and a synagogue.", anchor:HARAM_1994}
  ]},
  {id:"mamre", at:[35.1047, 31.5536], side:"left", phases:[
    {from:-20, to:324, name:"Mamre (Ramat al-Khalil)", state:"active", blurb:"A walled enclosure of Herod's time around a sacred tree and well, 3 km north of Hebron.", basis:"Excavations of E. Mader (1926–1928) and Y. Magen (1980s), who date the enclosure to Herod's time (Vincent dated the present wall later); the site is Josephus' great terebinth ‘six furlongs from the city’ (War 4.533) by tradition (Greek to quote)."},
    {from:324, to:637, name:"Mamre: Constantine's basilica", state:"active", blurb:"Constantine has a church built at the oak of Mamre.",
     anchor:{quote:"Inde Terebintho milia VIIII. Ubi Abraham habitauit et puteum fodit sub arbore terebintho et cum angelis locutus est et cibum sumpsit, ibi basilica facta est iussu Constantini mirae pulchritudinis.",
       trans:"From there to the Terebinth, 9 miles. There Abraham lived, dug a well under the terebinth tree, spoke with the angels and ate with them. There a basilica of wonderful beauty was built by order of Constantine.", transNote:"literal translation",
       where:"Itinerarium Burdigalense (the Bordeaux Pilgrim, 333 CE), ed. P. Geyer, CSEL 39 (1898), p. 25.",
       also:[{quote:"וַיֶּאֱהַל אַבְרָם וַיָּבֹא וַיֵּשֶׁב בְּאֵלֹנֵי מַמְרֵא אֲשֶׁר בְּחֶבְרוֹן", rtl:"he", trans:"And Abram moved his tent, and came and dwelt by the terebinths of Mamre, which are in Hebron", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria); English: JPS 1917", role:"tradition", where:"Genesis 13:18. The biblical tradition the site was identified with."}],
       more:["Eusebius, Life of Constantine 3.51–53 (ed. Heikel, GCS 7, 1902, pp. 98–100), Constantine's letter to Macarius: ‘Τὸ χωρίον, ὅπερ παρὰ τὴν δρῦν τὴν Μαμβρῆ προσαγορεύεται…’ (‘The place called “at the oak of Mamre”…’); he orders the idols cleared and a church built there.", "The date of the enclosure is disputed: E. Mader and Y. Magen date it to Herod's time; L.-H. Vincent dates the present wall to the Byzantine period."],
       alt:"Which place is biblical Mamre is a tradition; Ramat al-Khalil is the site the Roman and Byzantine pilgrims were shown. A later tradition shows ‘Abraham's Oak’ (Ballūṭat Sibtā) at the Russian Orthodox church in western Hebron (to cite)."}},
    ...perPeriod(637, 2027, {name:"Ramat al-Khalil (ruin)", state:"ruin", blurb:"The ruined enclosure of Mamre, ‘the height of al-Khalīl’.", basis:"The excavated ruins (Mader; Magen)."})
  ]},
  {id:"town", at:TOWN, side:"left", phases:[
    {from:637,  to:1099, name:"Ḥabrā / al-Khalīl", state:"active", blurb:"A town around the mosque of Abraham."},
    {from:1099, to:1187, name:"Saint Abraham (Hebron)", state:"active", blurb:"A crusader town in the valley."},
    {from:1187, to:1516, name:"al-Khalīl", state:"active", blurb:"A pilgrimage town around the mosque."},
    {from:1516, to:1918, name:"al-Khalīl", state:"active", blurb:"The old city, with its covered markets and the Jewish quarter."},
    {from:1918, to:1948, name:"Hebron (al-Khalīl)", state:"active", blurb:"The old city in the valley; new quarters on the hills around."},
    {from:1948, to:1967, name:"Hebron (al-Khalīl), old city", state:"active", blurb:"The historic core of the city."},
    {from:1967, to:1997, exactTo:true, name:"Hebron (al-Khalīl), old city", state:"active", blurb:"The historic core; settlers in Beit Hadassah from 1979."},
    {from:1997, to:2027, exactFrom:true, name:"Hebron (al-Khalīl), old city (H2)", state:"active", blurb:"The historic core, in H2; many shops and streets closed."}
  ]}
];

const CITY_NAMES = [
  {from:-2000, to:-1150, name:"Hebron (Tel Rumeida)"},
  {from:-1150, to:-332,  name:"Hebron · Kiriath-arba"},
  {from:-332,  to:324,   name:"Chebrōn"},
  {from:324,   to:637,   name:"Cebron · Chebrōn"},
  {from:637,   to:1099,  name:"Ḥabrā · al-Khalīl"},
  {from:1099,  to:1187,  name:"Saint Abraham · Hebron"},
  {from:1187,  to:1918,  name:"al-Khalīl"},
  {from:1918,  to:2027,  name:"Hebron · al-Khalīl · Ḥevron"}
];

// All outlines are rough ovals, to replace with proper outlines.
// The town is on Tel Rumeida until late antiquity, and in the valley around the Haram from the Early Islamic period: the map shows the move.
const EXTENTS = [
  {cls:"walled", from:-1900, to:-1550, ring:oval(35.1031, 31.5236, 0.0018, 0.0012)},
  {cls:"walled", from:-1150, to:-586,  ring:oval(35.1031, 31.5236, 0.0018, 0.0012)},
  {cls:"town",   from:-586,  to:-63,   ring:oval(35.1031, 31.5236, 0.0012, 0.0009)},
  {cls:"town",   from:-63,   to:637,   ring:oval(35.1055, 31.5240, 0.0035, 0.0015)},
  {cls:"town",   from:637,   to:1918,  ring:oval(35.1085, 31.5258, 0.0030, 0.0020)},
  {cls:"sprawl", from:1918,  to:1948,  ring:oval(35.1080, 31.5270, 0.0080, 0.0060)},
  {cls:"sprawl", from:1948,  to:2027,  ring:oval(35.0990, 31.5300, 0.0230, 0.0170)}
];

const NAMES = [
  {form:"קִרְיַת אַרְבַּע Kiriath-arba", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he",
   quote:"בְּקִרְיַת אַרְבַּע הִוא חֶבְרוֹן", trans:"in Kiriath-arba, the same is Hebron", where:"Genesis 23:2",
   note:"‘Town of the four’, or of Arba, a hero of the Anakim (Joshua 14:15)."},
  {form:"חברן ḥbrn", lang:"Hebrew (Iron Age)", when:"Late 8th c. BCE", rtl:"he",
   quote:"למלך חברן", trans:"(belonging) to the king, Hebron", where:"LMLK jar-handle stamps (see the Iron Age card)"},
  {form:"חֶבְרוֹן Ḥevron", lang:"Hebrew", when:"Biblical to today", rtl:"he",
   quote:"דָוִד מֶלֶךְ בְּחֶבְרוֹן", trans:"David was king in Hebron", where:"2 Samuel 2:11",
   note:"Usually tied to the root ḥ-b-r, ‘to join, ally’ (who says so, to cite)."},
  {form:"Χεβρών Chebrōn", lang:"Greek", when:"Hellenistic and Roman",
   quote:"ἐπάταξεν τὴν Χεβρων", trans:"he struck Hebron", where:"1 Maccabees 5:65; Josephus, War 4.529"},
  {form:"Cebron", lang:"Latin", when:"333 CE",
   quote:"Inde Terebintho Cebron milia II", trans:"from the Terebinth to Cebron, 2 miles", where:"Bordeaux Pilgrim (333)"},
  {form:"حبرى Ḥabrā", lang:"Arabic", when:"10th c.", rtl:"ar",
   quote:"هي قرية إبراهيم الخليل", trans:"it is the village of Abraham al-Khalīl", where:"al-Muqaddasī (985)"},
  {form:"Saint Abraham", lang:"Crusader Latin and French", when:"12th c.",
   quote:"ש' אברם דברון היא חברון", trans:"St. Abram de Bron, which is Hebron", where:"Benjamin of Tudela (c. 1170)", rtl:"he",
   note:"The canons of 1119 call it Cariatarbe (Kiriath-arba); its lord is ‘Balduinus Sancti Abrahe’ in charters of 1126–1136 (RHC Occ. V)."},
  {form:"الخليل al-Khalīl", lang:"Arabic", when:"From the Middle Ages to today", rtl:"ar",
   quote:"مدينة الخليل", trans:"the city of al-Khalīl", where:"Ibn Baṭṭūṭa (1326)",
   note:"‘The Friend’: Abraham, ‘the friend of God’ (Khalīl Allāh), after Qur'an 4:125. Yāqūt (13th c.) on Ḥabrūn: ‘وقد غلب على اسمها الخليل، ويقال لها أيضا حبرى’, ‘al-Khalīl has prevailed over its name; it is also called Ḥabrā’ (Muʿjam al-buldān II pp. 212–213)."}
];
const NAME_MORE = [
  "Two names for one city: Hebrew and English keep the biblical Hebron; Arabic names the city after Abraham, al-Khalīl, ‘the Friend (of God)’.",
  "Two places: the ancient town stood on Tel Rumeida; the medieval and modern old city lies in the valley below, around the Haram. Benjamin of Tudela saw the move already about 1170."
];
const NAME_ALT = "The meaning of Kiriath-arba is read as ‘town of four’ (four quarters or four clans) or ‘town of Arba’, as Joshua 14:15 has it (who says what, to cite).";

ATLAS.addCity({
  id: "hebron", name: "Hebron", title: "Hebron through time",
  tri: [{t:"חברון", lang:"he"}, {t:"الخليل", lang:"ar"}, {t:"Hebron · al-Khalīl"}],
  center: [35.1060, 31.5330], zoom: 13.2, start: 0.5,
  labelAt: [35.0985, 31.5190], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kiriath-arba · Hebron · Chebrōn · Ḥabrā · Saint Abraham · al-Khalīl"
});
})();
