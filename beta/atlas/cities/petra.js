// Petra / Raqmu / Wadi Musa: the Edomite height, the Nabataean capital, the Roman city of Arabia, and the Bedouin who lived in its
// caves. Started 15 Dec 2026 (first lean pass, automatic pipeline; added from the borders map, Zev 13 Dec). Bar for each period
// (Zev, 7 Dec): the place existed then, where it stood, and who ruled it. Consensus / general-knowledge labels, no anchors yet;
// anchors to come (briefs/petra.md). Removals (Zev, 10, 12, 13 Dec): 1985, the Bdul moved out of the caves, has its own stop
// (bare frame until each side is anchored). Zev (13 Dec): David Ben-Gad HaCohen's identification of Kadesh near Petra and of
// Beer-lahai-roi is one view among others (Read more; see the separate Kadesh entry).
// 16 Dec: anchors applied from the ChatGPT report reports/petra-routine (quotes as reported, to check). 1985 stop stays a bare frame (Grok brief petra).
(function(){

const STOPS = [
  {name:"Edomite", from:-800, to:-550, ruler:"The kingdom of Edom, under Assyria", tint:"#cba3b3", note:"An Edomite settlement stands on the flat top of Umm el-Biyara, the mountain above the later city."},
  {name:"Persian to early Nabataean", from:-550, to:-312, ruler:"Babylon, then Persia; Arab tribes", tint:"#b9c79c", note:"Edom's kingdom is gone. People are active in the Petra basin; whether they are already Nabataeans is not known. Arab traders, the Nabataeans among them, come to control the incense routes."},
  {name:"Nabataean", from:-312, to:106, ruler:"The Nabataeans, a kingdom by the 2nd century BCE", tint:"#d9b38c", note:"In 312 BCE a Greek army attacks the Nabataeans at a rock refuge, often taken to be Petra. Petra (Raqmu) becomes the Nabataean royal city, with rock-cut tombs and temples."},
  {name:"Roman", from:106, to:363, exactFrom:true, ruler:"Rome (province of Arabia)", tint:"#d8a898", note:"Rome annexes the Nabataean kingdom in 106 CE; Petra is a city of the province of Arabia. An earthquake in 363 damages it badly."},
  {name:"Byzantine", from:363, to:640, ruler:"Byzantium (Palaestina Tertia)", tint:"#c5b1d8", note:"Petra is a bishop's see with churches; papyri of the 6th century from one church record its families and property."},
  {name:"Early Islamic to Crusader", from:640, to:1189, ruler:"The caliphates; from the early 12th century the Crusaders (Oultrejordain)", tint:"#c9d6a6", note:"The city dwindles. The Crusaders build small forts in the valley, al-Wuʿayra and al-Ḥabīs; they are lost about 1188."},
  {name:"Ayyubid to Ottoman", from:1189, to:1921, ruler:"The Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The ruins are known to local Bedouin; the Swiss traveller Burckhardt reaches them in 1812, and Western visitors follow."},
  {name:"Transjordan and Jordan", from:1921, to:1985, ruler:"Emirate of Transjordan (British Mandate), then the Kingdom of Jordan", tint:"#b9c9d6", note:"The Bdul Bedouin live in Petra's caves and tombs; the town of Wadi Musa grows by the spring at the valley's head."},
  {name:"1985", from:1985, to:1986, exact:true, ruler:"The Kingdom of Jordan", tint:"#d6c2a0", note:"The Bdul are moved from the caves of Petra to a new village, Umm Sayhoun, when the site becomes an archaeological park (UNESCO lists it in 1985). Whether the move was forced or agreed is told differently, also among the Bdul; the accounts are on the card. Some stayed in the caves or went back."},
  {name:"Jordan", from:1986, to:2026, ruler:"The Kingdom of Jordan", tint:"#a9c4b0", note:"Petra is a protected archaeological park and Jordan's best-known site; Wadi Musa and Umm Sayhoun live from tourism."}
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
  {site:"biyara", status:"draft",
   shows:"A clay seal found on the mountain above Petra names Qos-Gabr, king of Edom, and an Assyrian king lists a ruler of Edom by the same name.", claim:"In the 7th–6th centuries BCE an unwalled Edomite settlement of stone-built houses stood on the flat top of Umm el-Biyara, the mountain above the later city. A clay seal impression found there names Qos-Gabr, king of Edom; a king of that name appears in the inscriptions of Esarhaddon of Assyria.",
   quote:"qws [gbr] / mlk {dm}",
   trans:"Qos-Gabr, king of Edom", transNote:"the royal name is partly restored (the brackets); reading as reproduced by T. E. Levy and M. Najjar",
   where:"Clay bulla from C.-M. Bennett's excavations on Umm el-Biyara, 1965: P. van der Veen, ‘The Seal Material’, in P. Bienkowski (ed.), Umm al-Biyara: Excavations by Crystal-M. Bennett in Petra 1960–1965 (Levant Supplementary Series 10, 2011), pp. 79–84; reading as in Levy and Najjar, Biblical Archaeology Review 32.4 (2006), p. 30. (Gathered with an AI research assistant, ChatGPT, Dec 2026; the edition's own apparatus not yet seen. Photograph: no open licence found.)",
   also:[{quote:"mqa-uš-gab-ri LUGAL URU.ú-du-me", trans:"Qaʾuš-gabri, king of Edom",
     where:"Esarhaddon of Assyria, inscription 1, col. v, line 56 (a list of western kings who sent building materials; Manasseh of Judah is named just before him): E. Leichty, RINAP 4 (2011), no. 1, p. 23; ORACC Q003230."}],
   more:["The excavated remains: ‘a domestic, unwalled site of stone-built longhouses dating to the 7th-6th centuries’ (publisher's description of Bienkowski 2011); the pottery is the key stratified Edomite assemblage (ch. 4, pp. 55–78).", "That the king of the bulla and of Esarhaddon's list are the same man is likely, not certain. The finds do not show that Umm el-Biyara was Edom's capital (Bozrah, Buseirah, is usually taken to be)."],
   alt:"Biblical Sela, which King Amaziah of Judah took (2 Kings 14:7), is placed on Umm el-Biyara by N. Glueck (Explorations in Eastern Palestine I, 1934, p. 77), J. Simons (1959, pp. 364, 437) and F.-M. Abel (1967, II, p. 453); at es-Sela near Bozrah by J. Starcky (1966, col. 886), Y. Aharoni (1979, p. 441), J. R. Bartlett (Edom and the Edomites, 1989, pp. 52, 123) and B. MacDonald (East of the Jordan, 2000, p. 192), as MacDonald lists them (p. 192)."},
  {site:"city", status:"draft",
   shows:"Everyday pottery of the Persian and early Hellenistic periods was found under Petra's main street.", claim:"In the Persian and early Hellenistic periods people were active in the Petra basin: excavators under the later colonnaded street found Persian and early Hellenistic pottery and a North Arabian copy of an Athenian coin. Whether they were already Nabataeans is not shown by the finds.",
   quote:"a fairly large ceramic assemblage of common wares of the Persian and Early Hellenistic period",
   where:"D. F. Graf, S. Sidebotham, B. Dolinka, T. Erickson-Gini and A. Wasse, ‘The Hellenistic Petra Project: Excavations along the Colonnaded Street, Preliminary Report of the Third Season 2007’, Annual of the Department of Antiquities of Jordan, p. 448 (via an AI research assistant, ChatGPT; volume number to check).",
   more:["The same report: a Persian ‘torpedo’ jar and a North Arabian bronze imitation of an Athenian coin (locus 319), probably 4th or early 3rd century BCE.", "The Oxford Classical Dictionary (‘Petra’) calls Petra the Nabataean capital already before 312 BCE: the usual reconstruction, firmer than the local finds alone allow."],
   alt:""},
  {site:"city", status:"draft",
   shows:"Strabo describes the Nabataeans' capital ringed by rock. A Nabataean's own epitaph gives the city its local name, Raqmu.", claim:"Petra was the capital of the Nabataeans. Strabo, writing about the turn of the era, calls it their metropolis, a level city ringed by rock. In their own language the city was RQMW (Raqmu): a Nabataean epitaph names a man ‘who was in RQMW’.",
   quote:"μητρόπολις δὲ τῶν Ναβαταίων ἐστὶν ἡ Πέτρα καλουμένη· κεῖται γὰρ ἐπὶ χωρίου τἆλλα ὁμαλοῦ καὶ ἐπιπέδου, κύκλῳ δὲ πέτρᾳ φρουρουμένου",
   trans:"The capital of the Nabataeans is the city called Petra; for it lies on ground otherwise smooth and level, protected all around by rock", transNote:"AI translation; to check against the Loeb",
   where:"Strabo, Geography 16.4.21 (Casaubon 779), Greek as in Meineke's edition (Perseus).",
   also:[{quote:"hwh brqmw dy myt bgršw wqbyr tmb", trans:"who was in RQMW, who died in Gerasa and was buried there",
     where:"Nabataean epitaph of Petraios son of Threptos, found near the entrance to Petra in 1964: J. Starcky, Revue biblique 72 (1965), pp. 95–97, and ADAJ 10 (1965), pp. 43–49; transliteration as in M. Shaddel, Journal of Semitic Studies 62.2 (2017), p. 307 (to check against Starcky). No open-licence photograph found."},
    {quote:"οἱ δὲ περὶ τὸν Ἀθήναιον παρατηρήσαντες τοῦτον τὸν καιρὸν ὥρμησαν ἐπὶ τὴν πέτραν", trans:"Athenaeus and his men, watching for this opportunity, set out against the rock",
     where:"Diodorus Siculus 19.95.2: Antigonus' general attacks the Nabataeans' refuge, c. 312 BCE. Written about 250 years later. ‘The rock’ is often taken to be Petra (Umm el-Biyara); A. B. Bosworth (The Legacy of Alexander, 2002, pp. 202–203) places it at es-Sela (as reported by P. Wheatley, Histos 14, 2020, p. 160 n. 26)."}],
   more:["al-Khazna (the ‘Treasury’) has no dedication. N. Khairy (PEQ 143, 2011, pp. 167–175) argues for a royal tomb of the reign of Aretas IV (9 BCE–40 CE); J. McKenzie (The Architecture of Petra, 1990) for the 1st century BCE; G. R. H. Wright (ADAJ 6–7, 1962, p. 39) for a later date. The 2003 courtyard excavation (S. Farajat and S. al-Nawafleh, ADAJ 49, 2005, pp. 373–393) is cited for a date about the turn of the era (report not yet read)."],
   alt:""},
  {site:"city", status:"draft",
   shows:"Trajan's coin announces ‘Arabia acquired’, and Petra's own coins call it a metropolis. A Syriac letter says that the earthquake of 363 destroyed more than half of it.", claim:"Rome annexed the Nabataean kingdom in 106 CE and made it the province of Arabia. Petra kept the title of metropolis: its own coins of the 160s read ‘Petra, metropolis’. A Syriac letter reports that the earthquake of May 363 destroyed more than half of the city.",
   quote:"ΠΕΤΡΑ ΜΗΤΡΟΠΟΛΙϹ", trans:"Petra, metropolis",
   where:"Coin of Petra under Marcus Aurelius and Lucius Verus, 161–169 CE: Roman Provincial Coinage IV.3, no. 6629 (Oxford RPC online catalogue).",
   also:[{quote:"S P Q R OPTIMO PRINCIPI · ARAB ADQ", trans:"The Senate and People of Rome, to the best prince. Arabia acquired",
     where:"Silver denarius of Trajan, Rome, 112–114 CE: RIC II Trajan 244 (OCRE). ARAB ADQ stands for Arabia adquisita. Struck some years after the annexation of 106."},
    {quote:"rqm ytyr mn klh", trans:"more than half of RQM (Petra)",
     where:"Syriac letter attributed to Cyril of Jerusalem on the earthquake of 363: S. P. Brock, BSOAS 40 (1977), Syriac p. 271, English pp. 275–276. Brock dates its writing to the early 5th century. Transliteration as an AI research assistant reports it from Shaddel (2017), pp. 307–308; to check against Brock's Syriac."}],
   more:["P. C. Hammond, ‘New Evidence for the 4th-Century A.D. Destruction of Petra’, BASOR 238 (1980), pp. 65–67.", "Petra was the honorary metropolis; Bostra was the governor's seat."],
   alt:""},
  {site:"city", status:"draft",
   shows:"A burnt papyrus found in Petra's church is signed by an official of ‘the city of the Petraeans’.", claim:"In the 6th century Petra was still a city with its own officials and a bishop. Carbonized papyri found in 1993 in a room of the Petra Church record the property of a local family; one is posted by the defensor of ‘the city of the Petraeans’.",
   quote:"Φλ(άουιος) Οὐάλης Νόννου σὺν Θ(ε)ῷ ἔκδικος τῆς Πετραίων πόλεως προέθηκα",
   trans:"I, Flavius Valens son of Nonnos, by God's grace defensor of the city of the Petraeans, have posted it",
   transNote:"several letters damaged in the papyrus (dots under them in the edition)",
   where:"P.Petra V 78 (inv. 90), lines 2–3, sixth century CE: A. Arjava, J. Frösén and J. Kaimio (eds.), The Petra Papyri V (ACOR, 2018); papyri.info.",
   more:["More than 140 carbonized papyri, mostly the dealings of Theodoros son of Obodianos and his family (ACOR). The church is the Petra (Byzantine) Church; the Temple of the Winged Lions is a separate Nabataean building.", "Bishop Theodoros of Petra attended the synod of Jerusalem in 536 (B. MacDonald, The Southern Transjordan Edomite Plateau, 2015, p. 75; the synod's own list not yet seen). Asterius of Petra was at Serdica in 343."],
   alt:""},
  {site:"wuayra", status:"draft",
   shows:"The Franks had a fortress called the Valley of Moses, beside Petra, in the 1140s.", claim:"After the Arab conquest the city dwindled, though early Islamic inscriptions are cut in its rocks. In the early 12th century the Franks built a fort at al-Wuʿayra, ‘the Valley of Moses’; William of Tyre tells how it was lost in 1144 and won back. It surrendered to Saladin's forces, probably in 1188.",
   quote:"castrum quoddam nostrum, cui nomen Vallis Moysi, in Siria Sobal, quae est trans Jordanem",
   trans:"a certain fortress of ours, named the Valley of Moses, in Syria Sobal, which is across the Jordan", transNote:"AI translation",
   where:"William of Tyre, Chronicon XVI.6 (events of 1144), written about 1170–1184.",
   more:["Seven early Islamic inscriptions at Danqūr al-Khazna: Z. al-Salameen, Arabian Archaeology and Epigraphy 21.1 (2010), pp. 71–79 (wording not yet seen).", "When the fort was built is debated: 1107–1116 (G. Vannini and C. Tonghini 1997, p. 376 n. 17), early (P. Hammond 1970; P. Deschamps 1939; H. Kennedy 1994), about 1127 or later (H. E. Mayer 1990; S. Tibble 1989), later (D. Pringle 2001, p. 681), as listed by R. M. Brown and K. Rielly, ADAJ 54 (2010), p. 123 n. 1. No text of Fulcher dates it to 1116.", "The end of Frankish rule at al-Wuʿayra, 1188: Brown and Rielly, p. 123 (an Ayyubid account naming the fort not yet found)."],
   alt:""},
  {site:"city", status:"draft",
   shows:"An Egyptian writer marvelled that the whole place was carved, not built. In 1812 Burckhardt guessed that these were the ruins of Petra.", claim:"The ruins were never lost to the people of the region. In 1276 the Mamluk sultan Baybars rode through them on his way from Egypt to Karak; his chronicler describes the ‘cities of the Children of Israel’ cut into the mountains and the tomb of Aaron. In 1812 the Swiss traveller J. L. Burckhardt identified the ruins in Wadi Musa as ancient Petra.",
   quote:"وليس ذلك مبنيا بل جميعه منحوت بالحديد", rtl:"ar",
   trans:"None of it is built; all of it is carved with iron tools", transNote:"AI translation",
   where:"al-Nuwayrī (d. 1333), Nihāyat al-arab, year 674 AH (1276 CE), p. 230 of the digitized edition, abridging Ibn ʿAbd al-Ẓāhir, Baybars' biographer. On p. 229: ‘ونزل من نقوب الرباعي إلى مدائن بني إسرائيل’ (‘he came down from the passes of al-Rubāʿī to the cities of the Children of Israel’) and ‘وبها قبر هارون نبي اللَّه’ (‘there is the tomb of Aaron, God's prophet’).",
   also:[{quote:"it appears very probable that the ruins in Wady Mousa are those of the ancient Petra",
     where:"J. L. Burckhardt, Travels in Syria and the Holy Land (London, 1822), p. 431 (visit of 22 August 1812)."}],
   more:["F. Zayadine, ‘Caravan Routes between Egypt and Nabataea’, Studies in the History and Archaeology of Jordan 2 (1985), pp. 159–174, esp. 162–165, reconstructs Baybars' route from the manuscripts."],
   alt:""},
  {site:"city", status:"draft",
   shows:"Bdul families lived in Petra's caves for about 150 years, by one researcher's estimate. The photo shows a mother and baby at their cave.", claim:"Until the 1980s families of the Bdul lived in and around Petra, making homes of the rock-cut chambers.",
   quote:"The Bedul tribe of beduin lived within ancient Petra for about 150 years, occupying the caves carved by the Nabataeans.",
   where:"P. Bienkowski, ‘Architecture of the Petra Beduin: A Preliminary Report’, ADAJ 33 (1989), pp. 335–343, at p. 335 (fieldwork May–June 1983, before the move; plans of a cave home and of a family house in Umm Sayhoun, figs. 1–5).",
   also:[{photo:{src:"https://tile.loc.gov/storage-services/service/pnp/matpc/12300/12381r.jpg", find:true, caption:"‘Bdul … Mother and baby before their cave home in ed-Der Valley’ (American Colony photographers, catalogued as 1900–1936).", credit:"Library of Congress, Matson Collection, no known restrictions", href:"https://www.loc.gov/item/2019703507/"}, where:"Photograph: ‘Bdul … Mother and baby before their cave home in ed-Der Valley’, American Colony / Matson Photograph Collection, Library of Congress LC-DIG-matpc-12381 (catalogued as 1900–1936; no known restrictions on publication): loc.gov/item/2019703507."}],
   alt:""},
  {"site": "umm-sayhoun", "status": "draft", "contested": true, shows:"A sheikh of the Bdul says that the move was their own choice, and their chief that they were happy to go. UNESCO reports that they first refused, and that many still feel uncompensated.", "claim": "In April 1985, as Petra was nominated as a World Heritage Site, the Bdul moved from the caves of Petra to the new village of Umm Sayhoun, built by the Ministry of Tourism. Whether the move was forced or agreed is told both ways, also by Bdul speakers themselves. Some refused or went back to the caves.", "quote": "The Bdul refused at first to move out of Petra, then they argued about the site for the new village. Finally, they criticized the houses.", "rtl": "", "trans": "", "where": "UNESCO, Draft Management Plan for Petra Archaeological and Natural Park (FMR/CLT/CH/93/105, Paris 1993), p. 70; p. 76: they ‘moved into the new village in April 1985’; p. 70: ‘the complete project was realized by the Ministry of Tourism’.", "also": [{"quote": "the choice [to move to Umm Sayhoun] was the Bedouins'. It was not forced.", "rtl": "", "trans": "", "where": "A Bidūl sheikh (Participant 23), interviewed 2018–2020, in Reeves and Al-Husban, Abhath Al-Yarmouk 32.3 (2023), p. 674 (English translation as printed; the Arabic not seen). Another Bdul speaker (Participant 21, p. 675): ‘the government promised one thing by mouth but wrote something else on paper, taking advantage of the fact that many people [in the Bidūl] were illiterate at the time.’"}, {"quote": "We were happy to leave Petra and grow. Now (it's gone from) 265 people to 5,000 to 6,000. Where do you want them to go? The village must expand, there must be new lands.", "rtl": "", "trans": "", "where": "Salameh Eid Al-Fageer, chief of the Bdoul tribe, AP Television, 1 May 2016 (AP's translation from Arabic). In the same report Basma al-Bdoul, who went back to the caves: ‘We don't want Umm Sayhoun (village).’"}, {"quote": "the Bdul Bedouin community still claims to have traditional rights over the site where they used to live, and feel that they have not been granted fair compensation for the limitations following their displacement from the site", "rtl": "", "trans": "", "where": "UNESCO/ICOMOS Reactive Monitoring mission to Petra, 2017, p. 36."}], "more": ["The Jordanian government's own decision (cabinet, royal or ministry, 1984–85) has not been found; its wording is an anchor to come. AP (2016) says ‘the local authorities encouraged the Bdoul to move … in exchange for leaving the caves’; Reeves and Al-Husban say King Hussein visited Petra in 1984 ‘to negotiate the tribe's relocation’.", "Why: UNESCO's 1993 plan says the 1968 Jordanian-American master plan presented ‘the removal of the bedouin from Petra as a necessary pre-condition’, for the antiquities and for tourism. UNESCO's 2010 statement says the resettlement ‘was aimed in part at arresting’ erosion from grazing. The 1985 ICOMOS evaluation does not mention the inhabitants.", "Forced or agreed: ‘The Bdoul were forced to move into the new units over the next few years’ (C. C. Angel, ADAJ 55, 2011, p. 12); Al-Monitor (2013) and Human Rights Watch (2025) also say forced; The Guardian (2025) speaks of ‘a deal negotiated with community leaders’; the Jordanian site Watan (2022) of ‘a government settlement approved by consensus’.", "How many: 200 people (Petra authority figures via AP 2016); 265 people (the Bdul chief); about 250 families (Al-Monitor 2013); about 100 families, 120 houses (Angel 2011); about 150 families (Mofleh Bdoul, National Geographic 2017).", "Returns: Bdul went back to the caves in the winter of 1991–92 (UNESCO 1993, p. 78); 20–25 families lived in caves in the park in 2016 (AP); evictions of cave and tent dwellers resumed in 2024–25 (HRW; The Guardian)."], "alt": ""},
  {site:"umm-sayhoun", status:"draft",
   shows:"UNESCO matched Petra's boundaries to the national park in 1985. Jordan's figures give 14,641 people in Wadi Musa and 4,537 in Umm Sayhoun.", claim:"Petra became a UNESCO World Heritage site in 1985, its bounds those of Petra National Park. Since 2009 the Petra Development and Tourism Region Authority runs the region. At the end of 2025 Wadi Musa had about 14,600 people and Umm Sayhoun about 4,500.",
   quote:"The Committee noted that the boundaries of the site corresponded to those of the Petra National Park.",
   where:"UNESCO World Heritage Committee, 9th session (1985), decision 9 COM X.A: Petra, Jordan, property no. 326, criteria (i)(iii)(iv).",
   also:[{quote:"Wadi Moosa 14,641 · Um Sehoon 4,537", transNote:"the table's figures, in its own spelling",
     where:"Jordan, Department of Statistics, Estimated Population of Maʿan Governorate by Locality … end-year 2025, p. 31. Estimates, not a census."}],
   more:["Petra Development and Tourism Region Authority Law No. 15 of 2009 (قانون سلطة إقليم البترا التنموي السياحي), as named in the Jordanian General Budget Department's chapter 8129; the Official Gazette text not yet seen."],
   alt:""}
];

const SITES = [
  {id:"biyara", at:[35.43518, 30.32637], side:"left", phases:[
    ...perPeriod(-800, -550, {name:"Umm el-Biyara (Edomite settlement)", state:"active", blurb:"An unwalled settlement of stone houses on the mountain top, 7th–6th centuries BCE. Position: the site as gazetted.", known:"consensus", basis:"Excavations of C.-M. Bennett (1960s) and later (to cite)."}),
    ...perPeriod(-550, 2027, {name:"Umm el-Biyara", state:"ruin", blurb:"The mountain above the city, with the Edomite ruins on top.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"city", at:[35.44013, 30.32948], side:"right", phases:[
    ...perPeriod(-550, -312, {name:"Petra basin", state:"active", blurb:"People were in the valley before the Nabataean city was built."}),
    ...perPeriod(-312, 106, {name:"Raqmu / Petra", state:"active", blurb:"The Nabataean city in the valley. Position: the Qaṣr al-Bint temple.", known:"consensus", basis:"The city's monuments (to anchor)."}),
    ...perPeriod(106, 640, {name:"Petra", state:"active", blurb:"The Roman and Byzantine city.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(640, 2027, {name:"Petra (ruins)", state:"ruin", blurb:"The ruined city in the valley.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"treasury", at:[35.45154, 30.32208], side:"right", phases:[
    ...perPeriod(-312, 2027, {name:"al-Khazna (the ‘Treasury’)", state:"active", blurb:"The best-known rock-cut tomb front at the end of the Siq. Probably carved about the turn of the era (date debated; see the Nabataean card).", known:"consensus", basis:"The monument itself."})
  ]},
  {id:"wuayra", at:[35.46564, 30.33274], side:"left", phases:[
    ...perPeriod(1116, 1189, {name:"al-Wuʿayra (Crusader fort)", state:"active", blurb:"The Frankish fort ‘Vallis Moysi’ at the north-east of the valley, built in the early 12th century (date debated); surrendered about 1188.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1189, 2027, {name:"al-Wuʿayra (ruins)", state:"ruin", blurb:"The ruined Crusader fort.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"ain-musa", at:[35.49781, 30.32444], side:"right", phases:[
    ...perPeriod(-312, 2027, {name:"ʿAyn Mūsā (Moses' spring)", state:"active", blurb:"The spring at the head of Wadi Musa that fed Petra; local tradition ties it to Moses.", known:"consensus", basis:"The spring itself. David Ben-Gad HaCohen (TheTorah.com) places a second Kadesh, in the wilderness of Zin, here (Israel Knohl calls the vicinity of Petra ‘biblical Kadesh’, TheTorah.com 2019, without naming the spring), and Beer-lahai-roi at ʿAyn el-Ḥai beside it. For him this Kadesh is a different place from Kadesh-barnea in the wilderness of Paran (see the Kadesh-barnea entry). The main competing view holds that there was one Kadesh only, at ʿAyn el-Qudeirat in Sinai."})
  ]},
  {id:"umm-sayhoun", at:[35.45547, 30.34333], side:"left", phases:[
    ...perPeriod(1985, 2027, {name:"Umm Sayhoun", state:"active", blurb:"The village built for the Bdul when they left the caves. Position: village centre.", known:"general", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-800, to:-312, name:"Umm el-Biyara"},
  {from:-312, to:106,  name:"Raqmu · Petra"},
  {from:106,  to:640,  name:"Petra"},
  {from:640,  to:2027, name:"Petra · Wadi Musa"}
];

const EXTENTS = [
  {cls:"town", from:-100, to:640, ring:oval(35.4430, 30.3285, 0.0090, 0.0060)}
];

const NAMES = [
  {form:"Rqmw Raqmu", lang:"Nabataean Aramaic", when:"1st c. CE", anchor:"Epitaph of Petraios: ‘brqmw’, ‘in RQMW’ (Starcky 1965; see the Nabataean card)."},
  {form:"Πέτρα Petra", lang:"Greek", when:"Hellenistic on", anchor:"Strabo 16.4.21: ‘μητρόπολις δὲ τῶν Ναβαταίων ἐστὶν ἡ Πέτρα καλουμένη’."},
  {form:"Reqem", lang:"Aramaic and Hebrew (Josephus, rabbinic texts)", when:"Roman", anchor:"Josephus, Antiquities 4.161: ‘Ῥεκέμης καλεῖται, Πέτρα παρʼ Ἕλλησι λεγομένη’ (‘it is called Rekeme, Petra among the Greeks’). Targum Onkelos renders biblical Kadesh as רקם, e.g. Num 20:16 ‘ברקם, קרתא דבסטר תחומך’ (‘in Reqem, a city at the edge of your territory’), and Kadesh-barnea as ‘רקם גיאה’ (Num 32:8; Deut 1:2)."},
  {form:"وادي موسى Wādī Mūsā", lang:"Arabic", when:"Medieval to today", anchor:"al-Nuwayrī on Baybars (1276) and Burckhardt (1812) name Wādī Mūsā (see the Ayyubid–Ottoman card)."}
];
const NAME_MORE = ["Petra means ‘rock’ in Greek. Whether the biblical Sela (‘rock’) of Edom is Petra (Umm el-Biyara) or es-Sela near Bozrah is debated: who holds each view is on the Edomite card.",
  "David Ben-Gad HaCohen (TheTorah.com) distinguishes Kadesh-barnea (ʿAyn el-Qudeirat, in Sinai) from a Kadesh in the wilderness of Zin, which he places at ʿAyn Mūsā by Petra, with Beer-lahai-roi at ʿAyn el-Ḥai nearby. Josephus (Antiquities 4.82–83) already places Aaron's death by Petra. Each view, with who holds it, is in the Kadesh-barnea entry."];
const NAME_ALT = "Raqmu (Reqem) was the city's own name; Petra is the Greek one.";

ATLAS.addCity({
  id: "petra", name: "Petra", title: "Petra through time",
  tri: [{t:"פטרה", lang:"he"}, {t:"البتراء", lang:"ar"}, {t:"Petra"}],
  center: [35.4560, 30.3270], zoom: 13.4, start: 0.4,
  labelAt: [35.4430, 30.3330], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Raqmu · Petra · Reqem · Wādī Mūsā"
});
})();
