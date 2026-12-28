// Abu Ghosh / Qaryat al-ʿInab / Kiryat Yeʿarim: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// Anchors from Grok's report (holylandatlas-research/reports/abu-ghosh, 11 Dec 2026), applied 11 Dec. Never fill quotes in from memory.
// Two places: the hill of Deir el-ʿAzar (biblical Kiryat Yeʿarim, where the Ark stayed) and the village by the spring below it
// (Roman post, Abbasid caravanserai, Crusader church). The village stayed in 1948, but villagers who came back were put over the
// border, and on 7 July 1950 105 people were deported (Knesset record): its own contested stop, 1948 to 7 July 1950.
// 21 Dec 2026: Grok report reports/abu-ghosh-2 applied (586 BCE: Ezra 2:25 + Neh 7:29 + excavators' no-destruction; no other removal found).
(function(){

const STOPS = [
  {name:"Iron Age", from:-1100, to:-586, ruler:"Israel, then Judah", tint:"#cba3b3", note:"Kiryat Yeʿarim, on the hill of Deir el-ʿAzar, is a town on the border of Judah and Benjamin. The Bible says the Ark of the Covenant stayed here for twenty years. Excavations found a great Iron Age platform on the hilltop."},
  {name:"586 BCE", from:-586, to:-585, ruler:"Babylon (Nebuchadnezzar II)", tint:"#d6c2a0", note:"Babylon destroys Jerusalem and takes much of Judah's people into exile. The returnees' list in Ezra (2:25; also Nehemiah 7:29), counts people of Kiryat Yeʿarim (Kiryat ʿArim) among those who came back, so its authors believed its people were among the exiles; scholarship has no firm date for the sources of these books, and suggested dates range widely. At the town itself the excavators found no destruction of 586: it went on for a while, was abandoned at some unknown point in the 6th century BCE, and had only meagre habitation in the Persian period."},
  {name:"Persian to Roman", from:-585, to:330, ruler:"Persia, the Hellenistic kingdoms, the Hasmoneans, then Rome", tint:"#b9c79c", note:"Men of Kiryat Yeʿarim return from Babylon. In Roman times a detachment of the Tenth Legion holds a post at the spring below the hill and leaves an inscription."},
  {name:"Byzantine", from:330, to:640, ruler:"The Byzantine Empire", tint:"#c5b1d8", note:"A church with a mosaic floor is built on the hilltop, at the place that tradition linked with the Ark."},
  {name:"Early Islamic", from:640, to:1099, ruler:"The caliphates", tint:"#c9d6a6", note:"The place is a station on the road from Ramla to Jerusalem, with a milestone of the caliph ʿAbd al-Malik and, in the 9th century, a caravanserai by the spring. It is called Qaryat al-ʿInab, ‘village of grapes’."},
  {name:"Crusader", from:1099, to:1187, ruler:"The Kingdom of Jerusalem", tint:"#d6b8a8", note:"The land of ‘Emaus’ is given to the Hospitallers in 1141, and they build a church over the spring, taking the place for Emmaus of the Gospel. Its wall paintings survive."},
  {name:"Mamluk and Ottoman", from:1187, to:1917, ruler:"The Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The village is the seat of the Abu Ghosh family, who in the 18th–19th centuries levy tolls on pilgrims to Jerusalem; the village takes their name."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Jerusalem district)", tint:"#d8b4b4", note:"The village, officially Qaryat el-ʿInab, has 860 people in 1945. A French church, Our Lady of the Ark of the Covenant, is built on the hilltop in 1924."},
  {name:"1948–1950", from:1948, to:1951, exactFrom:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"The village keeps good ties with the Jewish fighters and is not attacked. Yet many of its people go over to the Jordanian side; those who come back without permits are caught and put back over the border, and on 7 July 1950 police and soldiers deport 105 people. Some return later, others never. How this happened is told differently."},
  {name:"Israel", from:1951, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Abu Ghosh is an Arab town in Israel of some 8,700 people (2022), known for its restaurants and its churches."}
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
  {site:"hill", status:"draft",
   photo:{src:FP+"%C3%89glise_de_Notre_Dame_de_l%27Arche_d%27Alliance1.jpg?width=960", caption:"The church of Our Lady of the Ark of the Covenant (1924) on the hill of Deir el-ʿAzar, which stands on the Iron Age platform of Kiryat Yeʿarim.", credit:"Ori~, public domain, via Wikimedia Commons", href:C+"%C3%89glise_de_Notre_Dame_de_l%27Arche_d%27Alliance1.jpg"},
   shows:"The writers of Samuel remembered Kiriath-jearim as the hill town where the Ark was brought. The church in the photo stands on that hill today.", checked:"28 Dec 2026", state:"The Hebrew compared with 1 Samuel 7:1–2 on Sefaria, 28 Dec 2026.", claim:"Kiryat Yeʿarim stood on the hill of Deir el-ʿAzar. The Bible says the Ark of the Covenant stayed here for twenty years. Excavations in 2017 found that the hilltop was built up as a walled platform of about 150 × 110 m in the first half of the 8th century BCE.",
   quote:"וַיָּבֹאוּ אַנְשֵׁי קִרְיַת יְעָרִים וַיַּעֲלוּ אֶת־אֲרוֹן יְהֹוָה וַיָּבִאוּ אֹתוֹ אֶל־בֵּית אֲבִינָדָב בַּגִּבְעָה", rtl:"he",
   trans:"And the men of Kiriath-jearim came, and fetched up the ark of the LORD, and brought it into the house of Abinadab in the hill", transNote:"1 Samuel 7:1; Hebrew and English (JPS 1917) from Sefaria. Verse 2: ‘the time was long; for it was twenty years’",
   role:"tradition", where:"1 Samuel 7:1–2. Also Joshua 15:9 (‘Baalah, which is Kiriath-jearim’), 18:14, and Jeremiah 26:20.",
   more:["The platform: I. Finkelstein, T. Römer, C. Nicolle et al., ‘Excavations at Kiriath-jearim near Jerusalem, 2017’, Semitica 60 (2018), p. 42 (‘a rectangular, elevated, flat platform, ca. 150 × 110 m’) and p. 57 (‘Iron IIB (in the first half of the 8th century BCE): construction of the walls’, from OSL dates).", "The excavators (pp. 58–60) weigh an Assyrian builder after 720 BCE against a north Israelite one, and prefer Jeroboam II (788–747 BCE). This is their proposal."],
   alt:"Where Kiryat Yeʿarim was: Eusebius (see the Byzantine card) and the excavators place it here; C. R. Conder (Survey of Western Palestine, 1883) put it at Khirbet ʿErma (as cited on Wikipedia; to check)."},
  {"site": "hill", "status": "draft", "role": "bible", shows:"Ezra and Nehemiah count people of Kiriath-jearim among the returning exiles. The excavators found no sign that Babylon destroyed the town.", checked:"28 Dec 2026", state:"The Hebrew compared with Ezra 2:25 on Sefaria, 28 Dec 2026.", "claim": "The returnees' list in Ezra and Nehemiah counts 743 people of Kiryat Yeʿarim, Chephirah and Beeroth among those Nebuchadnezzar had exiled. The excavations found no destruction of 586 BCE at the town; it was abandoned later in the 6th century, at a date not known.", "quote": "בְּנֵ֨י קִרְיַ֤ת עָרִים֙ כְּפִירָ֣ה וּבְאֵר֔וֹת שְׁבַ֥ע מֵא֖וֹת וְאַרְבָּעִ֥ים וּשְׁלֹשָֽׁה׃", "rtl": "he", "trans": "the sons of Kiriath-arim: Chephirah and Beeroth—743;", "transNote": "NJPS (1985)", "where": "Ezra 2:25, within the list framed in Ezra 2:1 as exiles of Nebuchadnezzar who returned ‘each to his own city’.", "also": [{checked:"28 Dec 2026", state:"The Hebrew compared with Nehemiah 7:29 on Sefaria, 28 Dec 2026.", "quote": "אַנְשֵׁ֨י קִרְיַ֤ת יְעָרִים֙ כְּפִירָ֣ה וּבְאֵר֔וֹת שְׁבַ֥ע מֵא֖וֹת אַרְבָּעִ֥ים וּשְׁלֹשָֽׁה׃", "rtl": "he", "trans": "the men of Kiriath-jearim, Chephirah, and Beeroth—743;", "transNote": "NJPS (1985)", "where": "Nehemiah 7:29 (the full form of the name).", "role": "bible"}, {"quote": "First, there is no evidence of destruction of the site during the Babylonian assault on Judah and Jerusalem. This is in line with what we know from other places in the vicinity of Jerusalem, meaning that the hill country around the capital of Judah was not devastated in 586 BCE, and that settlements and farms continued to function for a while after this date.", "where": "I. Finkelstein, T. Römer, C. Nicolle et al., ‘Excavations at Kiriath-jearim near Jerusalem, 2017’, Semitica 60 (2018), p. 51; they add that the date of abandonment in the 6th century cannot be fixed. Tel Aviv 48 (2021), p. 59: activity in the Persian period ‘was weak’."}], "more": ["Who stayed in the land after 586 is debated: O. Lipschits (Transeuphratène 22, 2001, p. 5) finds no destruction in Benjamin and continuity through the 6th century; H. M. Barstad (The Myth of the Empty Land, 1996) holds that most Judeans stayed; A. Faust (Judah in the Neo-Babylonian Period, 2012, chs. 8–9) argues for widespread collapse, Benjamin included.", "On the list itself: B. Becking (The Bible and Interpretation, 2010) notes that the surveys show no growth of population in the early Persian period, as a mass return would lead one to expect; K. D. Schunck (Nehemia, 2009, pp. 212–13) reads the list as the towns of Judah before its fall."], "alt": "No source of the time records people being taken from Kiryat Yeʿarim; the stop rests on the returnees' list."},
  {site:"spring", status:"draft",
   photo:{src:FP+"Inscription_of_the_Roman_Legion_in_the_Crusader_Church_in_Abu_Ghosh.jpg?width=960", find:true, caption:"‘VEXILLATIO / LEG X FRE’: the inscription of a detachment of the Tenth Legion, built into the north wall of the Crusader church by the spring.", credit:"Avishai Teicher (Avi1111), public domain, via Wikimedia Commons", href:C+"Inscription_of_the_Roman_Legion_in_the_Crusader_Church_in_Abu_Ghosh.jpg"},
   shows:"Soldiers of the Tenth Legion carved their unit's name here, and the stone was later built into the Crusader church. Nehemiah counts the town's men among those who came back from Babylon.", claim:"Men of Kiryat Yeʿarim are counted among those who returned from Babylon. In Roman times a detachment of the Tenth Legion (Fretensis), the legion that held Jerusalem, built at the spring below the hill and left its name in stone.",
   quote:"VEXILLATIO / LEG(ionis) X FRE(tensis)", trans:"A vexillation of the tenth legion Fretensis (has built this)", transNote:"English of CIIP",
   where:"Corpus Inscriptionum Iudaeae/Palaestinae I.2 (2012), no. 722, p. 25 = AE 1902, 230 (first published by J. Germer-Durand, Échos d'Orient 5, 1901/02). The Commons page's ‘AE 1972, 670’ is a mistake.",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with Nehemiah 7:29 on Sefaria, 28 Dec 2026.", quote:"אַנְשֵׁי קִרְיַת יְעָרִים כְּפִירָה וּבְאֵרוֹת שְׁבַע מֵאוֹת אַרְבָּעִים וּשְׁלֹשָׁה", rtl:"he", trans:"The men of Kiriath-jearim, Chephirah, and Beeroth, seven hundred forty and three",
     where:"Nehemiah 7:29 (JPS 1917, from Sefaria). Ezra 2:25 lists the same men but spells the name ‘Kiriath-arim’ (קרית ערים)."}],
   more:["A second copy of the legion's inscription was found on the hilltop and is in the church there (CIIP no. 723, p. 26; F.-M. Abel, Revue biblique 34, 1925, p. 580).", "A building inscription of Vespasian and Titus (71/72 CE) comes from Deir el-ʿAzar (CIIP no. 712, p. 11; L.-H. Vincent, Revue biblique 16, 1907, p. 414ff.).", "The excavators of the hilltop (Finkelstein et al. 2018, pp. 63–64) discuss a Roman fort or camp there."],
   alt:""},
  {site:"hill", status:"draft",
   shows:"Eusebius placed Kiriath-jearim nine miles from Jerusalem on the Lydda road. A large church of the period was found on top of the hill.", claim:"In Byzantine times Kiryat Yeʿarim was a village on the road from Jerusalem to Lydda, and a large church, about 30 × 20 m, stood on the hilltop, at the place remembered for the Ark.",
   quote:"Καριαθιαρείμ … μεταξὺ Αἰλίας καὶ Διοσπόλεως ἐπὶ τῆς ὁδοῦ κειμένη ἀπὸ σημείων θ΄ Αἰλίας", rtl:"",
   trans:"Kariathiareim … lying on the road between Aelia and Diospolis, 9 miles from Aelia",
   where:"Eusebius, Onomasticon, ed. E. Klostermann (1904), p. 114 ll. 23–27. Another entry (p. 48 ll. 22–24) says ‘about 10 miles’; Jerome's Latin (p. 49): ‘et est usque hodie uicus … Cariathiarim in decimo miliario’ (‘and to this day there is a village … at the tenth milestone’).",
   also:[{quote:"Sur la fine pointe du coteau de Deir Azhar a été mise à jour une vaste église — 30m×20m en chiffres ronds —, apparemment entourée d'un monastère", rtl:"",
     trans:"On the very tip of the hill of Deir Azhar a large church has been uncovered, 30 m × 20 m in round figures, apparently surrounded by a monastery",
     where:"L.-H. Vincent, ‘Église byzantine et inscription romaine à Abou-Ghôch’, Revue biblique 16 (1907), p. 415. He dates it ‘no later than the end of the 5th century’ (p. 416)."}],
   more:["The church was found in about 1906–07, after the Sisters of St Joseph bought the hilltop (J. Germer-Durand, Revue biblique 1906, pp. 286–287), not in 1905 as first written here.", "Vincent (p. 416) thought it was restored after the Arab conquest, under the Umayyads."],
   alt:""},
  {site:"spring", status:"draft",
   shows:"A milestone of the caliph ʿAbd al-Malik marks seven miles from Jerusalem. In 1047 a Persian traveller drank at the spring and saw shelters built for people on the road.", claim:"Under the caliphs the place was a station on the road from Ramla to Jerusalem, called Qaryat al-ʿInab. A milestone of the caliph ʿAbd al-Malik (685–705) was found here, and the excavators of 1944 dated the caravanserai by the spring to the 9th century (Abbasid).",
   quote:"… الطر[يـ]ق وصنع[ة الاميال …] عبد الله عبد [الملك] امير المو[منين] رح[مت الله] عليه من ايليا الى [هذا الميل] سبعة ا[ميال]", rtl:"ar",
   trans:"[… ordered the making] of this road and the making of the milestones, the servant of God ʿAbd al-Malik, Commander of the Faithful, God's mercy be upon him. From Īliyā [Jerusalem] to this mile: seven miles",
   transNote:"Arabic as printed by Vincent, with his restorations in brackets; English from his French",
   where:"Milestone of ʿAbd al-Malik, found in 1902 in a medieval building next to the church: L.-H. Vincent, ‘Un nouveau milliaire arabe’, Revue biblique 12 (1903), pp. 271–273. Where it is shown today is to check.",
   also:[{quote:"Nous vîmes à Qariet el Anab une source jaillissant d'un rocher et dont l'eau avait un goût délicieux. On avait établi des vasques pour désaltérer les voyageurs et construit, dans un but pieux, des maisons pour leur fournir un abri.", rtl:"",
     trans:"At Qariet el Anab we saw a spring gushing from a rock, whose water tasted delicious. Basins had been set up to refresh travellers, and houses built, as a pious work, to give them shelter",
     where:"Nasir-i Khusraw, Safarnama, 1047 (French of C. Schefer, Sefer Nameh, 1881, p. 65; the Persian to quote)."}],
   more:["The earliest Arabic name found so far: Eutychius (Saʿid ibn Batriq, d. 940), Annales, ed. Cheikho (1906), p. 43: ‘اهل القرية المعروفة بقرية العنب’, ‘the people of the village known as Qaryat al-ʿInab’ (in his telling of the Ark story).", "The caravanserai: R. de Vaux and A.-M. Steve, Fouilles à Qaryet el-ʿEnab / Abū Gôsh (1950), preface p. 5 (‘le caravansérail arabe du IXe siècle’). Their dating argument is still to read."],
   alt:""},
  {site:"spring", status:"draft",
   photo:{src:FP+"Israel_Abu_Ghosh_BW_7.JPG?width=960", find:true, caption:"A Crusader wall painting in the church by the spring: the three patriarchs in Paradise.", credit:"Berthold Werner, public domain, via Wikimedia Commons", href:C+"Israel_Abu_Ghosh_BW_7.JPG"},
   shows:"In 1141 the Hospitallers were given the land of ‘Emaus’. Their church over the spring still has its painted walls.", claim:"In 1141 the land of ‘Emaus’ was given to the Knights Hospitaller, who built the church over the spring, which still stands with its wall paintings. The Crusaders took the place for the Emmaus of the Gospel.",
   quote:"donavit Hospitali … terram de Emaus cum suis casalibus et pertinentiis omnibus", rtl:"",
   trans:"gave to the Hospital … the land of Emaus with its villages and all its appurtenances",
   where:"Grant of Robert of Casale S. Egidii, 3 February 1141: J. Delaville Le Roulx, Cartulaire général de l'Ordre des Hospitaliers I (1894), no. 139, pp. 113–114. A grant of 1163–69 (no. 309, p. 222) names the ‘castellum Emaus’.",
   also:[{photo:{src:FP+"Jaffa_to_Jerusalem._Ruins_of_Crusader_Church_at_Abou_Ghosh_LOC_matpc.00842.jpg?width=960", find:true, caption:"The Crusader church at Abu Ghosh, about 1900, before restoration.", credit:"American Colony / Matson Collection, Library of Congress, public domain, via Wikimedia Commons", href:C+"Jaffa_to_Jerusalem._Ruins_of_Crusader_Church_at_Abou_Ghosh_LOC_matpc.00842.jpg"},
     where:"Library of Congress, matpc.00842."}],
   more:["The building date ‘about 1140’ is inferred from the 1141 grant; no source gives it directly.", "France obtained the church from the Sultan in 1873 (de Vaux and Steve 1950, p. 12); Benedictine monks keep it today.", "Masons' marks show the church is Frankish (Clermont-Ganneau, cited by de Vaux and Steve, p. 12)."],
   alt:"Whether Crusader ‘Emaus’ is Abu Ghosh: de Vaux and Steve (1950, p. 12) accept it, after Mauss; R. Ehrlich (ZDPV 112, 1996) disagrees (not yet read). Other places also claim to be the Gospel's Emmaus: Imwas (Nicopolis), el-Qubeibeh and Motza."},
  {site:"spring", status:"draft",
   shows:"In 1806 Chateaubriand wrote that the clan in this village could open and close the road to Jerusalem at will. By the 1880s the village was known by the family's name, Abu Ghosh.", claim:"Under the Ottomans the village, Qaryat al-ʿInab, was the seat of the Abu Ghosh family, who controlled the road from Jaffa to Jerusalem. By the 1880s the place was generally called by the family's name.",
   quote:"La tribu la plus puissante des montagnes de Judée fait sa résidence au village de Jérémie : elle ouvre et ferme à volonté le chemin de Jérusalem aux voyageurs. … Il avoit laissé son fils Utman sous la tutelle de son oncle Abou-Gosh", rtl:"",
   trans:"The most powerful tribe of the mountains of Judaea lives in the village of Jeremiah: it opens and closes the road to Jerusalem to travellers at will. … He had left his son Utman under the guardianship of his uncle Abou-Gosh",
   where:"F.-R. de Chateaubriand, Itinéraire de Paris à Jérusalem, 2nd ed. (1811), vol. II, p. 133 (journey of October 1806). ‘The village of Jeremiah’ is the old European name for Abu Ghosh.",
   also:[{quote:"Kŭryet el 'Enab … A large well-built stone village on a flat hill … The place is generally called either Abu Ghôsh, from the native family of the name who lived there, or el Kŭryeh, very rarely Kŭryet el 'Enab.", rtl:"",
     where:"C. R. Conder and H. H. Kitchener, Survey of Western Palestine, Memoirs III (1883), p. 18."}],
   more:["E. Robinson, Biblical Researches II (1841), p. 328: ‘the family of Abu Ghush, whose seat is at Kuryet el-'Enab’.", "Ibrahim Pasha's army destroyed the last huts on the hilltop in 1832 (Germer-Durand, Revue biblique 1906, p. 287).", "The Ottoman tax register of 1596 lists the village as ‘Inab’ (Toledano 1984, p. 294, as cited on Wikipedia); its entry is still to quote."],
   alt:"When the Abu Ghosh family came: de Vaux and Steve (1950, p. 7) say the sheikhs lived here ‘from the 18th century’; an Israeli Foreign Ministry article (2000) says the 16th century. Neither gives a primary source."},
  {site:"spring", status:"draft",
   photo:{src:FP+"Palestine_disturbances_1936._Arab_gathering_at_Abou_Ghosh_LOC_matpc.18052.jpg?width=960", find:true, caption:"‘Palestine disturbances 1936. Arab gathering at Abou Ghosh.’", credit:"Matson Collection, Library of Congress, public domain, via Wikimedia Commons", href:C+"Palestine_disturbances_1936._Arab_gathering_at_Abou_Ghosh_LOC_matpc.18052.jpg"},
   shows:"In 1945 the village had 860 people, 820 Muslims and 40 Christians. The photo shows a gathering there in 1936.", claim:"Under the Mandate the village, officially Qaryat el-ʿInab, grew from 475 people in 1922 to 860 in 1945, nearly all Muslims with a few Christians. A new French church of the Ark of the Covenant stood on the hilltop by 1925.",
   quote:"Qaryat el 'Inab (Abû Ghôsh): Moslems 820, Christians 40, total 860", rtl:"",
   where:"Government of Palestine, Village Statistics 1945, p. 25 (serial 75). Census of 1922 (Barron, Table VII): 475 (459 Muslims, 16 Christians); Census of 1931 (Mills, p. 40): 601 people in 138 houses.",
   more:["‘En creusant les abords de la nouvelle église de l'Arche d'alliance au sommet de la colline d'el-Azhar…’ (‘While digging around the new church of the Ark of the Covenant on the summit of the hill of el-Azhar…’): F.-M. Abel, Revue biblique 34 (1925), p. 580. The year 1924 is from secondary sources.", "Village land in 1945: 7,590 dunams, of which 818 Jewish-owned (Hadawi 1970, p. 58)."],
   alt:""},
  {site:"spring", status:"draft", contested:true,
   shows:"An Arab member of the Knesset and Ben-Gurion described the same police search of July 1950. One spoke of old people, women and children arrested; the other of people who had no permit to be there. A woman of the village explains how staying depended on connections.", claim:"In the 1948 war Abu Ghosh kept friendly ties with the Jewish fighters and was not destroyed, but many of its people left for the Jordanian side. Those who came back without permits were caught in raids and put back over the border. On 7 July 1950 police and soldiers searched the village and deported 105 people. The deportation was debated in the Knesset four days later.",
   quote:"בבוקר יום ששי, 7 ליולי 1950, הופתע הכפר על־ידי כוחות גדולים של משטרה וצבא … כתוצאה מסריקה זה נעצרו יותר מ־100 איש, כולם זקנים, נשים וטף, שנכנסו לארץ מזמן כדי להצטרף אל משפחותיהם וקרוביהם", rtl:"he",
   trans:"On the morning of Friday, 7 July 1950, the village was surprised by large forces of police and army … As a result of this search more than 100 people were arrested, all of them old people, women and small children, who had entered the country long ago to join their families and relatives",
   where:"MK Seif el-Din Zuabi (Democratic List of Nazareth), Knesset, 11 July 1950: Divrei HaKnesset, session 164, p. 2152 (translation ours). An Arab member of the Knesset, allied with the governing party.",
   also:[{quote:"בסריקה נמצאו 105 נפש אשר … לא היו רשומים לקבלת מזון ולא קיבלו שום רשות ממישהו להישאר במקום", rtl:"he",
     trans:"In the search 105 souls were found who … were not registered for food and had received no permission from anyone to stay in the place",
     where:"Prime Minister David Ben-Gurion, replying for the government, same session, p. 2153 (translation ours). He also said that 450 people were counted in Abu Ghosh in November [1948], about 100 who came back were allowed to stay, and over 800 lived there by July 1950."},
    {quote:"If you had connections with the Jews, or you were able to make connections, then you could get an identity card and stay. If not, the Jews would sooner or later catch you on one of their raids, and they'd dump you across the border again. They'd come in trucks, they'd load you up and dump you in Jordan.",
     where:"Umm Khaled (Amina), aged 72, of Abu Ghosh, interviewed in Arabic in M. Gorkin and R. Othman, Three Mothers, Three Daughters (University of California Press, 1996), English of the authors. A villager's own memory, told some 45 years later."}],
   more:["MK Moshe Erem (Mapam), opening the debate (p. 2152): ‘105 איש גורשו מאבו־גוש’ (‘105 people were deported from Abu Ghosh’); he spoke of mothers deported without their babies and reports of 5 children and 5 women dead. The Knesset removed the motion from its agenda, 44 to 20 (p. 2154).", "Umm Khaled also tells how in 1948 the villagers sheltering in the monastery were held for hours in the sun and then released, and how some deported families came back legally in ‘1953 or 1954’, her parents only in 1965.", "Lehi veterans and Uri Avnery recall campaigning against the expulsion (lehi.org.il; Avnery, Web of Stories, 2017, who dates it to 1949).", "Read more (not yet read): B. Morris, 1948 and After (1994), pp. 257–289, with the 1950 deportation at pp. 267–269; H. Cohen, Army of Shadows (2008), pp. 232–244. Wikipedia, after Morris, dates the deportation to June 1950; the Knesset record gives 7 July."],
   alt:"How this is told. In Israeli memory Abu Ghosh is the Arab village that stood by the Jews on the road to Jerusalem in 1948 and stayed; the government said in 1950 that those deported were infiltrators with no permit, and that some villagers had collaborated with the enemy. The villagers and their defenders in the Knesset said those deported were old people, women and children who had come home to their families, and that people died after being put over the border. How many of the village's people never came back is not known: 860 lived here in 1945, and 450 were counted in November 1948."},
  {site:"spring", status:"draft",
   shows:"The census of 2022 counted 8,657 people in Abu Ghosh.", claim:"Abu Ghosh is an Arab town in Israel of 8,657 people (2022 census), known for its churches, its restaurants and its music festival. It had a local council in 1950–73 and again from 1992.",
   quote:"אבו גוש: 8,657", rtl:"he", trans:"Abu Ghosh: 8,657 (population)",
   where:"Israel Central Bureau of Statistics, Census 2022, population by locality, code 472 (data.gov.il).",
   more:["Local council: first set up in 1950 and dissolved in 1973; re-established by order of the Interior Minister in November 1992 (Kovetz HaTakanot 5486, pp. 175–177, as cited on Hebrew Wikipedia; wording not yet seen)."],
   alt:""}
];

const SITES = [
  {id:"hill", at:[35.1040, 31.8094], side:"left", phases:[
    {from:-1100, to:-586, name:"Kiryat Yeʿarim (Deir el-ʿAzar)", state:"active", blurb:"An Iron Age town; a walled platform on the hilltop from the 8th century BCE."},
    {from:-586, to:330, name:"Kiryat Yeʿarim", state:"active", blurb:"Iron Age town lasting into the 6th century BCE, then meagre habitation in the Persian period.", known:"consensus", basis:"Finkelstein et al., Semitica 60 (2018), p. 51; Tel Aviv 48 (2021), p. 59."},
    {from:330, to:640, name:"Church at the Ark's traditional place", state:"active", blurb:"A large Byzantine church, found in 1906–07.", known:"consensus", basis:"L.-H. Vincent, Revue biblique 16 (1907), pp. 414–417."},
    ...perPeriod(640, 1924, {name:"Deir el-ʿAzar (ruin)", state:"ruin", blurb:"The ruined church on the hilltop.", known:"consensus", basis:"Survey of Western Palestine (to quote)."}),
    ...perPeriod(1924, 2027, {name:"Our Lady of the Ark of the Covenant", state:"active", blurb:"The French church of 1924 on the hilltop.", basis:"General knowledge."})
  ]},
  {id:"spring", at:[35.1076, 31.8080], side:"right", phases:[
    {from:-63, to:330, name:"Roman post at the spring", state:"active", blurb:"A post of the Tenth Legion, with its inscription."},
    ...perPeriod(330, 1099, {name:"Qaryat al-ʿInab (spring and khan)", state:"active", blurb:"A road station by the spring; an Umayyad milestone and a 9th-century caravanserai.", known:"consensus", basis:"Vincent 1903; de Vaux and Steve 1950."}),
    {from:1099, to:1187, name:"Crusader church (‘Emmaus’)", state:"active", blurb:"A Hospitaller church over the spring, about 1140.", known:"consensus", basis:"The church itself; Crusader charters (to quote)."},
    ...perPeriod(1187, 1948, {name:"Qaryat al-ʿInab / Abu Ghosh (village)", state:"active", blurb:"The village around the old church; seat of the Abu Ghosh family.", known:"consensus", basis:"Ottoman register 1596; Survey of Western Palestine (to quote)."}),
    {from:1948, to:1951, exactFrom:true, name:"Abu Ghosh (1948–1950)", state:"active", blurb:"Villagers who came back put over the border; 105 deported on 7 July 1950. Contested: see the 1948–1950 stop."},
    {from:1951, to:2027, name:"Abu Ghosh (village)", state:"active", blurb:"An Arab village in Israel; the Crusader church is a Benedictine monastery.", basis:"General knowledge."}
  ]}
];

const CITY_NAMES = [
  {from:-1100, to:640,  name:"Kiryat Yeʿarim"},
  {from:640,   to:1099, name:"Qaryat al-ʿInab"},
  {from:1099,  to:1187, name:"Emmaus (Crusader) · Qaryat al-ʿInab"},
  {from:1187,  to:1800, name:"Qaryat al-ʿInab"},
  {from:1800,  to:2027, name:"Abu Ghosh"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:1800, to:1948, ring:oval(35.1050, 31.8070, 0.0025, 0.0020)},
  {cls:"sprawl", from:1951, to:2027, ring:oval(35.1050, 31.8065, 0.0070, 0.0060)}
];

const NAMES = [
  {form:"קִרְיַת יְעָרִים Kiryat Yeʿarim", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he", quote:"וַיָּבֹאוּ אַנְשֵׁי קִרְיַת יְעָרִים", trans:"And the men of Kiriath-jearim came", where:"1 Samuel 7:1", note:"‘Town of forests’. Also called Baalah (Joshua 15:9) and Kiryat Baal (Joshua 18:14); Greek Kariathiareim (Eusebius)."},
  {form:"قرية العنب Qaryat al-ʿInab", lang:"Arabic", when:"By the 10th c.", rtl:"ar", quote:"القرية المعروفة بقرية العنب", trans:"the village known as Qaryat al-ʿInab", where:"Eutychius (d. 940), Annales, ed. Cheikho (1906), p. 43", note:"‘Village of grapes’. Still the official name under the Mandate (Census 1931, p. 40; Village Statistics 1945, p. 25)."},
  {form:"Abu Ghosh", lang:"Arabic (family name, then place name)", when:"From the 19th c.", quote:"The place is generally called either Abu Ghôsh, from the native family of the name who lived there, or el Kŭryeh, very rarely Kŭryet el 'Enab.", trans:"English original", where:"Survey of Western Palestine, Memoirs III (1883), p. 18", note:"The family name appears in Chateaubriand's account of 1806 (‘Abou-Gosh’). Abu Ghosh became the only official name under Israel."},
  {form:"אבו גוש Abu Ghosh", lang:"Hebrew", when:"Modern", anchor:"The council's official name (general knowledge)."}
];
const NAME_MORE = ["Europeans long called it ‘the village of Jeremiah’ (Chateaubriand 1811), after the church of St Jeremiah.", "The Crusaders took the place for Emmaus (Luke 24); other places claim that name too (Imwas, el-Qubeibeh, Motza)."];
const NAME_ALT = "";

ATLAS.addCity({
  id: "abu-ghosh", name: "Abu Ghosh", title: "Abu Ghosh and Kiryat Yeʿarim through time",
  tri: [{t:"אבו גוש", lang:"he"}, {t:"أبو غوش", lang:"ar"}, {t:"Abu Ghosh · Kiryat Yeʿarim"}],
  center: [35.1060, 31.8060], zoom: 14.6, start: 0.2,
  labelAt: [35.1060, 31.8100], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kiryat Yeʿarim · Qaryat al-ʿInab · Abu Ghosh"
});
})();
