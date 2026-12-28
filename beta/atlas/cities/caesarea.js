// Caesarea / Qayṣariyya / Qisarya: Straton's Tower, Herod's port city, capital of Roman and Byzantine Palestine, a Crusader town,
// a village of Bosnian Muslims, and the national park and town of today. Started 11 Dec 2026 (first lean pass, automatic pipeline).
// Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/caesarea.md). Never fill quotes in from memory.
// The emptying of the village of Qisarya in 1948 gets its own stop (Zev, 10 Dec). It shows only a bare frame until each side's
// account is anchored: no unanchored or one-sided claim (Zev, 11 Dec). 13 Dec: Grok's report applied (all stops but 66 CE and 1948);
// 13 Dec: caesarea-2 applied (66 CE, 1101 and 1265 now with both sides). 1948 HELD as a bare frame: only an Israeli archive summary and compiled Palestinian claims were found, no villager testimony
// (lead: AUB oral-history record jb_0043, Karimah Bushnaq, untranscribed). 66 CE awaits briefs/caesarea-2.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Straton's Tower", from:-300, to:-30, ruler:"Sidon under the Ptolemies and Seleucids, then the Hasmoneans (c. 100 BCE), then Rome (63 BCE)", tint:"#b7c8c0", note:"A small harbour town, Straton's Tower, stands on the coast. By the end of Alexander Jannaeus' reign it is held by the Hasmonean kingdom; Pompey makes it a free city under Rome."},
  {name:"Herod's city", from:-30, to:6, ruler:"Herod the Great, client king of Rome, then his son Archelaus", tint:"#c5b1d8", note:"Augustus gives the town to Herod, who rebuilds it as Caesarea, in Augustus' honour, with a great artificial harbour, Sebastos, a temple to Rome and Augustus, a theatre and a palace on the sea."},
  {name:"Roman capital", from:6, to:66, ruler:"Rome (seat of the governors of Judaea, later Syria Palaestina)", tint:"#c5b1d8", note:"Caesarea is the seat of the Roman governors. Pontius Pilate is one of them. Riots between Jews and Greeks here in 66 CE open the Jewish revolt. Vespasian makes it a Roman colony."},
  {name:"66 CE", from:66, to:67, exact:true, ruler:"Rome", tint:"#d6c2a0", note:"When the Jewish revolt breaks out, the Jews of Caesarea are killed by their neighbours or driven out of the city, as Josephus tells."},
  {name:"Roman colony", from:67, to:330, ruler:"Rome (Colonia Prima Flavia Augusta Caesarensis)", tint:"#c5b1d8", note:"Vespasian makes Caesarea a Roman colony; it remains the seat of the governors."},
  {name:"Byzantine", from:330, to:640, ruler:"The Eastern Roman Empire (capital of Palaestina Prima)", tint:"#c5b1d8", note:"Caesarea is the capital of the province and a great Christian centre, the city of the historian Eusebius and of Origen's library, with Jews and Samaritans living there too."},
  {name:"Early Islamic", from:640, to:1101, ruler:"The Rashidun, Umayyad, Abbasid and Fatimid caliphates", tint:"#c9d6a6", note:"The city falls to the Arab armies after a long siege and shrinks to a small walled town, Qayṣariyya."},
  {name:"1101", from:1101, to:1102, exact:true, ruler:"The Kingdom of Jerusalem", tint:"#d6c2a0", note:"The Crusaders storm the town and kill or enslave many of its Muslim people."},
  {name:"Crusader", from:1102, to:1265, ruler:"The Kingdom of Jerusalem (with Ayyubid rule 1187–91)", tint:"#d4c5a0", note:"The town is a port of the Crusader kingdom. King Louis IX of France builds the moat and walls that still stand."},
  {name:"1265", from:1265, to:1266, exact:true, ruler:"The Mamluk Sultanate", tint:"#d6c2a0", note:"Baybars takes the town; its people hold out in the citadel for a week, then surrender, and by a Frankish chronicle sail away to Acre. Baybars razes the town and it is left empty."},
  {name:"Ruin", from:1266, to:1884, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"For six centuries the walled town lies in ruins on the shore."},
  {name:"Bosnian village", from:1884, to:1948, ruler:"The Ottoman Empire, then British military rule and the British Mandate (from 1917–18)", tint:"#d8b4b4", note:"Muslim refugees from Bosnia, given the ruin by the Ottoman government in 1884, build the village of Qisarya inside the Crusader walls. In 1940 the kibbutz of Sdot Yam is founded just south of it."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In 1948 the village of Qisarya is emptied of its people and most of its houses are pulled down. How this happened is told differently. The accounts are being gathered; each side's account will be shown here, in its own words, once it is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The ancient city and the harbour are excavated and become a national park. A new town of Caesarea is built to the east, and the mosque and some village houses still stand by the harbour."}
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
  {site:"harbour", status:"draft",
   shows:"An Egyptian official's travel accounts of the 3rd century BCE record flour bought ‘at Straton's’. Josephus later lists Straton's Tower among the coast towns that the Jews held.", claim:"In the 3rd century BCE the travel accounts of an official of Ptolemaic Egypt list 'Straton's' among the towns where flour was bought, with Jerusalem and Jericho. By the end of Alexander Jannaeus' reign (76 BCE) Straton's Tower is one of the coastal towns held by the Jews.",
   quote:"ἐν Στράτ[ων]ος πυ(ροῦ) ἀρ(τάβαι) ε", rtl:"", trans:"At Straton's: wheat, 5 artabas", transNote:"AI translation (Grok)",
   where:"Zenon papyrus P.Cair.Zen. I 59004, line 2: C. C. Edgar, Zenon Papyri I (Cairo 1925), p. 7. Dated perhaps 259 BCE (the papyri database gives the year with a question mark).",
   also:[{checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Antiquities, 28 Dec 2026.", quote:"πόλεις εἶχον οἱ Ἰουδαῖοι πρὸς θαλάσσῃ μὲν Στράτωνος πύργον Ἀπολλωνίαν Ἰόππην", rtl:"", trans:"Now at this time the Jews were in possession of the following cities … At the sea-side, Strato's Tower, Apollonia, Joppa, …", where:"Josephus, Antiquities 13.395 (Greek: Niese; English: Whiston)."}],
   more:["The papyrus says only 'at Straton's': the word 'tower' is not in it. 'Straton's Tower' is the editors' identification (Edgar 1925).", "Josephus (Antiquities 13.324–335) says the tyrant Zoilus held Straton's Tower and Dora, and that it was Ptolemy Lathyrus, not Jannaeus, who subdued him. How the town came into Jewish hands is not told; first written here as 'Jannaeus takes it', now corrected."], alt:""},
  {site:"harbour", status:"draft",
   photo:{src:FP+"96300_caesarea_national_park_PikiWiki_Israel.jpg?width=960", find:true, caption:"The vaults on the western front of Herod's temple platform for Rome and Augustus.", credit:"israel zeller, via PikiWiki Israel, CC BY 2.5, via Wikimedia Commons", href:C+"96300_caesarea_national_park_PikiWiki_Israel.jpg"},
   shows:"Josephus tells that Herod rebuilt a run-down town in white stone and gave it a harbour. The vaults of his temple platform still stand.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", claim:"Herod rebuilt the decayed town of Straton's Tower in white stone, with a harbour larger than the Piraeus and a temple of Caesar facing its mouth, and named it Caesarea.",
   quote:"πόλιν ἤδη μὲν κάμνουσαν, Στράτωνος ἐκαλεῖτο πύργος … πᾶσαν ἀνέκτισεν λευκῷ λίθῳ", rtl:"", trans:"And when he observed that there was a city by the sea-side that was much decayed, (its name was Strato's Tower,) … he rebuilt it all with white stone",
   where:"Josephus, Jewish War 1.408 (Greek: Niese; English: Whiston). 1.410: a harbour 'larger than the Piraeus'; 1.414: 'Καισάρειαν γοῦν ὠνόμασεν αὐτήν' (‘he named it Caesarea’). Also Antiquities 15.331–339.",
   also:[{quote:"τῷ Σεβαστῷ λιμένι λεγομένῳ, ὃν κατασκευάσας Ἡρώδης … καλεῖ Σεβαστόν", rtl:"", trans:"the haven called Sebastus, which Herod had built … and called Sebastus", where:"Josephus, Antiquities 17.87; also Jewish War 1.613. Whiston's English, slightly shortened."}],
   more:["The harbour: photo of the mole, PikiWiki 125426 (CC BY 2.5), and Matson 1937 (public domain), both on Wikimedia Commons."],
   alt:"Who named the city: Josephus says Herod named it for Augustus (War 1.414; Antiquities 15.339). Justinian's Novel 103 (536 CE) says Straton founded it and Vespasian gave it its name after the Caesars."},
  {site:"theatre", status:"draft",
   photo:{src:FP+"Dedicatory_inscription_found_reused_in_the_staircase_of_the_theatre_of_Caesarea%2C_the_first_and_only_mention_of_Pontius_Pilates%27_name_ever_unearthed%2C_26-36_AD%2C_Israel_Museum%2C_Jerusalem_%2815655925251%29.jpg?width=960", find:true, caption:"The Pilate stone, found reused in a staircase of the theatre of Caesarea; Israel Museum.", credit:"Carole Raddato, CC BY-SA 2.0, via Wikimedia Commons", href:C+"Dedicatory_inscription_found_reused_in_the_staircase_of_the_theatre_of_Caesarea%2C_the_first_and_only_mention_of_Pontius_Pilates%27_name_ever_unearthed%2C_26-36_AD%2C_Israel_Museum%2C_Jerusalem_%2815655925251%29.jpg"},
   shows:"A stone found in the theatre names Pontius Pilate and calls him prefect of Judaea.", claim:"Caesarea was the seat of the Roman governors of Judaea. A stone from the city names Pontius Pilate, prefect of Judaea (26–36 CE), and the emperor Tiberius.",
   quote:"[---]S TIBERIEVM / [----]NTIVS PILATVS / [-----]ECTVS IVDA[--]E / [-----]E[-------]", rtl:"", trans:"… building in honor of] Tiberius … Pon]tius Pilate … Praef]ect of Judea", transNote:"the Israel Museum's translation",
   where:"Pilate inscription, Israel Museum, IAA 1961-529 (found in 1961). CIIP II 1277; AE 1963, 104. Text as preserved, without restorations.",
   more:["The missing words are restored differently: '[Nauti]s Tiberieum' (a building for sailors) or '[Dis Augusti]s Tiberieum' (for the divine Augusti). Who holds which is still to check (G. Alföldy, SCI 18, 1999, is named for 'nautis')."], alt:""},
  {site:"harbour", status:"draft",
   shows:"Josephus tells of a massacre of Caesarea's Jews, and later has a speaker recall the old quarrel behind it. The number of dead is his.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", claim:"When the revolt broke out in 66 CE, the Gentile people of Caesarea killed the Jews of the city, and the Roman governor Florus put those who fled in chains. By Josephus' account the city was emptied of Jews; the figure of more than twenty thousand is his.",
   quote:"ἀνῄρουν Καισαρεῖς τοὺς παρʼ ἑαυτοῖς Ἰουδαίους, ὡς ὑπὸ μίαν ὥραν ἀποσφαγῆναι μὲν ὑπὲρ δισμυρίους, κενωθῆναι δὲ πᾶσαν Ἰουδαίων τὴν Καισάρειαν· καὶ γὰρ τοὺς διαφεύγοντας ὁ Φλῶρος συλλαβὼν κατῆγεν δεσμώτας εἰς τὰ νεώρια.", rtl:"", trans:"the inhabitants of Caesarea massacred the Jews who resided in their city; within one hour more than twenty thousand were slaughtered, and Caesarea was completely emptied of Jews, for the fugitives were arrested by orders of Florus and conducted, in chains, to the dockyards.", transNote:"H. St J. Thackeray's translation (Loeb, 1927)",
   where:"Josephus, Jewish War 2.457 (Loeb II, 1927, pp. 500–501). ‘The same day’ as the killing of the Roman garrison in Jerusalem (2.456).",
   also:[{checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", quote:"ἀλλὰ φήσει τις ὅτι Καισαρεῦσιν ἦν ἀεὶ διαφορὰ πρὸς τοὺς παρʼ αὐτοῖς, καὶ τοῦ καιροῦ λαβόμενοι τὸ παλαιὸν μῖσος ἀπεπλήρωσαν.", rtl:"", trans:"But I shall be told that the Caesareans had a standing quarrel with their Jewish residents and seized that opportunity to satisfy their ancient hate.", where:"Josephus, Jewish War 7.363, in the speech he gives Eleazar at Masada (Loeb III, 1928, pp. 606–607)."}],
   more:["The quarrel before it: in May 66 a Greek of Caesarea sacrificed birds at the entrance of the synagogue (War 2.284–292).", "The date: Thackeray (Loeb II p. 500 n. a) suggests 17 Elul, after Megillat Taʿanit; S. Zeitlin (1922) links that day to another event (War 2.437)."],
   alt:"Only Josephus tells this story; no account by Caesarea's Greeks and Syrians survives. As he reports them, they held that the city was Greek, since its founder had set up statues and temples in it (War 2.266), and that when it was Straton's Tower no Jew lived there (Antiquities 20.173). Nero's letter of about 60 CE took away the Jews' equal citizen rights in the city (Antiquities 20.183–184).", contested:true},
  {site:"harbour", status:"draft",
   photo:{src:FP+"JUDAEA%2C_Caesarea_Maritima%2C_Samaria._Hadrian._117-138_CE._%C3%86_17_mm_%2850590443792%29.jpg?width=960", find:true, caption:"Bronze coin of Caesarea under Hadrian, struck as a Roman colony.", credit:"Carole Raddato, CC BY-SA 2.0, via Wikimedia Commons", href:C+"JUDAEA%2C_Caesarea_Maritima%2C_Samaria._Hadrian._117-138_CE._%C3%86_17_mm_%2850590443792%29.jpg"},
   shows:"Caesarea's own coins under Hadrian call it a Roman colony.", claim:"After the revolt Caesarea became a Roman colony, and its coins name it so.",
   quote:"CI F AVG CAESAR", rtl:"", trans:"Colonia Prima Flavia Augusta Caesarea",
   where:"Bronze coin of Hadrian (117–138 CE), 17 mm; SNG ANS 771. The legend is as given on Wikimedia Commons and has not yet been read on the coin itself.",
   more:[], alt:""},
  {site:"harbour", status:"draft",
   photo:{src:FP+"Birds_mosaic_%28Caesarea%29_2014.jpg?width=960", find:true, caption:"The Birds Mosaic of Byzantine Caesarea.", credit:"Assayas, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Birds_mosaic_%28Caesarea%29_2014.jpg"},
   shows:"An imperial law of 536 calls Caesarea the metropolis that leads First Palestine. Eusebius, its bishop, wrote of martyrs who died there.", claim:"In Byzantine times Caesarea was the capital (metropolis) of the province of Palaestina Prima and a great Christian city, the city of the bishop and historian Eusebius.",
   quote:"ἡ Καισαρέων μητρόπολις ἡ Παλαιστίνης ἡγουμένη τῆς πρώτης", rtl:"", trans:"the metropolis of Caesarea, which leads First Palestine", transNote:"our translation of the Latin version",
   where:"Justinian, Novel 103, preface (536 CE): Corpus iuris civilis III, ed. Schoell & Kroll (1895), p. 496. Latin: ‘Caesariensium metropolis Palaestinae praesidens primae’.",
   also:[{quote:"ἤγετο πρὸς τοῦ θείου πνεύματος χειραγωγούμενος ἐπὶ τὴν Καισαρέων πόλιν, ἔνθα ἡτοίμαστο αὐτῷ ὁ τοῦ μαρτυρίου τῆς θεοσεβείας στέφανος", rtl:"", trans:"he was led by the Divine Spirit to the city of Cæsarea, where was prepared for him the crown of martyrdom for piety", where:"Eusebius, Martyrs of Palestine 4.5 (Greek: Dindorf 1871; English: McGiffert, NPNF II.1, 1890). He goes on: ‘Abiding with us there’, that is, with Eusebius at Caesarea."}],
   more:["Hierocles' list of cities (6th c.; Wesseling 1735, pp. 717–718) puts ‘Caesarea, metropolis’ first in the province of Palestine."], alt:""},
  {site:"harbour", status:"draft",
   shows:"Al-Balādhurī dates the fall of Caesarea to the year 19, after a siege of years. In 985 al-Muqaddasī found it the most beautiful and best supplied of cities.", claim:"Muʿāwiya took Caesarea after a long siege, in the year 19 of the Hijra (640 CE). Three centuries later the geographer al-Muqaddasī describes it as a rich walled town with a busy suburb and a fine mosque.",
   quote:"لمّا ولّى عمر بن الخطّاب معوية الشام حاصر قيسارية حتّى فتحها وقد كانت حوصرت نحوًا من سبع سنين وكان فتحها فى شوّال سنة ١٩", rtl:"ar", trans:"When ʿUmar ibn al-Khaṭṭāb made Muʿāwiya governor of Syria, the latter besieged Kaisariyah until he reduced it, the city having been under siege for seven years. Its conquest took place in Shawwāl, year 19.", transNote:"P. K. Hitti's translation",
   where:"al-Balādhurī (d. 892), Futūḥ al-buldān, ed. M. J. de Goeje (Leiden 1866), p. 141; P. K. Hitti, The Origins of the Islamic State (1916), p. 217.",
   also:[{quote:"وقَيْسارِيّة ليس على بحر الروم بلد اجلّ ولا اكثر خيرات منها … عليها حصن منيع وربض عامر قد ادير عليه الحصن … ولها جامع حسن", rtl:"ar", trans:"Kaisariyyah … There is no city more beautiful, nor any better filled with good things … To guard the city is a strong wall, and without it lies the well-populated suburb, which the fortress protects … Its great mosque is very beautiful.", where:"al-Muqaddasī (985), ed. de Goeje, BGA III (1877), p. 174; G. Le Strange, Palestine under the Moslems (1890), p. 474. Le Strange's ‘buffalo-milk and white bread’ is from one manuscript only and is left out here."}],
   more:["Balādhurī tells that a Jew named Yūsuf showed the Muslims a way in through a water tunnel, in return for safety for himself and his family (p. 141; Hitti p. 217).", "The numbers of defenders Balādhurī gives are legendary; Hitti misprints his ‘200,000 Jews’ as 20,000."], alt:"Balādhurī himself gives other views on who took Caesarea (Muʿāwiya, ʿIyāḍ ibn Ghanm, ʿAmr) and when (year 18, 19 or 20; p. 140; Hitti p. 219)."},
  {site:"harbour", status:"draft",
   shows:"A Frankish chronicler and two Arab ones all tell of a slaughter when Caesarea fell. The Frank adds that many women were kept alive as slaves.", claim:"In 1101 King Baldwin I besieged Caesarea for fifteen days and took it by ladders over the wall. The Crusader chronicler says the attackers killed those they met, left few men alive, and spared many women to grind at hand-mills as slaves.",
   quote:"… per eas muri fastigium conscenderunt, et quos sibi tunc obvios invenerunt gladiis illico peremerunt … Pauci quidem de masculino sexu vitae reservati sunt. Feminis quampluribus pepercerunt, ut molas manuales volviturae semper ancillarentur.", rtl:"", trans:"… they climbed to the top of the wall by them and at once killed with the sword those they met … Few of the male sex were left alive. They spared very many women, to turn the hand-mills as slaves for ever.", transNote:"AI translation (Grok)",
   where:"Fulcher of Chartres (an eyewitness of the kingdom), Historia Hierosolymitana II.9: Recueil des historiens des croisades, Historiens occidentaux III (1866), pp. 388–389.",
   also:[{quote:"وفيها في رجب ملكوا مدينة قيسارية بالسيف وقتلوا اهلها ونهبوا ما فيها", rtl:"ar", trans:"and in it, in Rajab [May 1101], they took the city of Caesarea by the sword, killed its people and plundered what was in it", transNote:"AI translation (Grok)", where:"Ibn al-Athīr (d. 1233), al-Kāmil, year 494 AH: Recueil des historiens des croisades, Historiens orientaux I (1872), p. 208."},
     {quote:"وفي اخر رجب منها فتحوا قيسارية بالسيف وقتلوا اهلها ونهبوا ما فيها واعانهم الجنويون عليها", rtl:"ar", trans:"At the end of Rajab of that year they took Caesarea by the sword, killed its people and plundered what was in it; the Genoese helped them against it.", transNote:"AI translation (Grok)", where:"Ibn al-Qalānisī (d. 1160), Dhayl taʾrīkh Dimashq, ed. H. F. Amedroz (Beirut 1908), p. 139."}],
   more:["Fulcher goes on (p. 390): the captives were sold among the victors; the king kept the emir and the qadi alive for ransom; he saw the bodies of many Saracens burned on a heap to find the gold coins they had swallowed.", "Frankish and Muslim sources agree that the town was taken by the sword and its people killed; they differ in detail. Fulcher dates it to a Friday after a fifteen-day siege; Ibn al-Qalānisī to the end of Rajab (late May 1101)."], alt:""},
  {site:"harbour", status:"draft",
   photo:{src:FP+"Caesaria_Crusader_city_moat_0619c_%28494547117%29.jpg?width=960", find:true, caption:"The moat and sloping wall of the Crusader town, built for Louis IX.", credit:"James Emery, CC BY 2.0, via Wikimedia Commons", href:C+"Caesaria_Crusader_city_moat_0619c_%28494547117%29.jpg"},
   shows:"Joinville, who was with King Louis, tells how the king came to rebuild Caesarea's walls. The moat and sloping wall are still there.", claim:"Caesarea was a town of the Crusader kingdom. In 1251 King Louis IX of France came to refortify it, after the Muslims had pulled down its walls.",
   quote:"A l'entrée de quaresme, s'atira li roys, atout ce que il ot de gent, pour aler fermer Sezaire, que li Sarrazin avoient abatue, qui estoit à douze lieues d'Acre par devers Jérusalem.", rtl:"", trans:"At the beginning of Lent the king prepared, with all the forces he had, to go and fortify Caesarea, which the Saracens had destroyed, and which was twelve leagues from Acre, on the way towards Jerusalem.", transNote:"E. Marzials' translation (1908)",
   where:"Jean de Joinville, Vie de saint Louis §470, ed. N. de Wailly (1874), pp. 256–258. Lent 1251 began on 1 March.",
   more:[], alt:""},
  {site:"harbour", status:"draft",
   shows:"Al-Maqrīzī tells that Baybars himself took a pick to Caesarea's walls. A chronicle from Acre says that the people escaped by ship.", claim:"In 1265 the Mamluk sultan Baybars took Caesarea. Its people fled to the citadel, which the Franks surrendered a week later; Baybars then razed the town, taking a pick to it with his own hand.",
   quote:"ففر أهلها إلى قلعتها … سلم الفرنج القلعة … وشرع في الهدم ونزل وأخذ بيده قطاعة وهدم بنفسه … وكمل هدمها حتى لم يدع لها أثرا", rtl:"ar", trans:"its people fled to its citadel … the Franks surrendered the citadel … he began the demolition, dismounted, took a pick in his own hand and demolished in person … and he completed its demolition until he left no trace of it", transNote:"AI translation (Grok)",
   where:"al-Maqrīzī (d. 1442), al-Sulūk, year 663 AH, ed. M. ʿA. ʿAṭā (Beirut 1997), vol. II, pp. 19–20. 9 Jumādā I 663 is about 27 February 1265.",
   also:[{quote:"à v jors de mars fu pris le castel; mès les gens se recueillirent en vaissiaus et vindrent en Acre par mer", rtl:"", trans:"on 5 March the castle was taken; but the people gathered into ships and came to Acre by sea", transNote:"AI translation (Grok)", where:"Annales de Terre Sainte, version B, ed. R. Röhricht and G. Raynaud, Archives de l'Orient latin II (1884), pp. 451–452."}],
   more:["Abū l-Fidāʾ (al-Mukhtaṣar, year 663; RHC Or. I, 1872, p. 150): Baybars took the town six days after he arrived and had it destroyed.", "Dates: the Arabic sources put the arrival on 9 Jumādā I 663 (26 or 27 February 1265) and the surrender of the citadel about 5 March; the Gestes des Chiprois give 7 March.", "Ibn ʿAbd al-Ẓāhir, Baybars' own secretary, is still to quote."],
   alt:"Whether the Franks left alive: the Annales de Terre Sainte say they sailed to Acre, and R. Röhricht (1884, p. 378) says Baybars let them go freely. In his note 52 Röhricht mentions a report, which he says is from Abū l-Fidāʾ, that Baybars broke the surrender terms and killed them as they left; he calls it rightly rejected by G. Weil. That report is not in the printed text of Abū l-Fidāʾ we have checked."},
  {site:"harbour", status:"draft",
   shows:"British surveyors of the 1870s saw no town here, only fallen stone and the broken towers of the Crusader fortress.", claim:"For six centuries the Roman and Crusader town lay in ruins among the dunes.",
   quote:"The existing ruins are of two periods—1st, the Roman town, with walls, theatre, hippodrome, the mole, the temple, the aqueducts; 2nd, the Crusading town, with walls, castle, cathedral, a northern church, and harbour.", rtl:"", trans:"",
   where:"C. R. Conder and H. H. Kitchener, Survey of Western Palestine, Memoirs II (1882), p. 14.",
   also:[{quote:"the whole extent, within the Roman enceinte, is now but a mass of fallen masonry, excepting the dark, dismantled towers and scarps of the thirteenth-century fortress, and the shapeless tower on the mole.", rtl:"", where:"C. R. Conder, Tent Work in Palestine I (1879), p. 211."}],
   more:["SWP Memoirs II p. 13 dates Baldwin's capture to 1102 and Nāṣir-i Khusraw's visit to 1035; the right years are 1101 and 1047."], alt:""},
  {site:"harbour", status:"draft",
   photo:{src:FP+"Caesarea_LOC_matpc.16538.jpg?width=960", find:true, caption:"The village of Qisarya with its minaret, seen from the shore, 1934–39.", credit:"Matson Collection, Library of Congress, public domain, via Wikimedia Commons", href:C+"Caesarea_LOC_matpc.16538.jpg"},
   shows:"In 1884 Oliphant met the first refugees from Bosnia, who had just been given the ruins to settle. By 1945 their village had 1,120 people.", claim:"In 1884 Muslim refugees from Bosnia and Herzegovina, given the ruin and its lands by the Ottoman government, began building the village of Qisarya inside the old walls. In 1945 it had 1,120 people.",
   quote:"about six months ago the first instalment of a band of refugees from Bosnia and Herzegovina arrived here, having been allotted this ruin and the lands surrounding it by the government, as the nucleus of a new colony.", rtl:"", trans:"",
   where:"Laurence Oliphant, Haifa, or Life in Modern Palestine (1887), p. 182, in a letter of 11 September 1884.",
   also:[{quote:"Qisâriya: Moslems 930, Jews 160, Christians 30, total 1,120. Land (dunams): Arab 20,959; Jewish 874; public 9,851; total 31,786.", rtl:"", where:"Government of Palestine, Village Statistics, April 1945, p. 14 (Haifa sub-district)."}],
   more:["G. Schumacher, PEF Quarterly Statement 1888, pp. 134–135: ‘forty-five families of Bosniaks’ on a town laid out in 75 lots, with his plan ‘Cæsaraea restored 1888’.", "Censuses: 1922, 346 people (Barron, Table XI); 1931, 706 people in 143 houses (Mills, p. 95).", "The year was first written here as about 1880; some sources give 1878, the year Austria-Hungary occupied Bosnia, not a dated arrival.", "Sdot Yam: its first members went up to Caesarea on 2 May 1940, on PICA land (Haganah heritage site; a primary 1940 report is still to find)."], alt:""},
  null,
  {site:"harbour", status:"draft",
   photo:{src:FP+"Bosnian_mosque_in_Caesarea.JPG?width=960", find:true, caption:"The mosque of the Bosnian village by the harbour, 2011.", credit:"Prokurator11, public domain, via Wikimedia Commons", href:C+"Bosnian_mosque_in_Caesarea.JPG"},
   shows:"Israel declared the ancient city a national park in 1968. The mosque of the Bosnian village stands by the harbour.", claim:"In 1968 the ancient city north of Sdot Yam was declared a national park. The village mosque still stands by the harbour.",
   quote:"השטח הנמצא צפונית לשדות-ים, שגבולותיו מסומנים בקו כחול בתשריט מס' ג/32/16 … הוא גן לאומי.", rtl:"he", trans:"The area north of Sdot-Yam, whose boundaries are marked by a blue line on plan no. G/32/16 … is a national park.", transNote:"AI translation (Grok)",
   where:"Declaration of a national park (Caesarea), 1968: Kovetz HaTakkanot 2240, 13 June 1968, p. 1717.",
   more:["The Caesarea Development Corporation (Edmond Benjamin de Rothschild) was registered on 7 November 1952 (registry data via an aggregator; to check).", "The underwater harbour became a marine national park on 25 November 2024 (news reports)."], alt:""}
];

const SITES = [
  {id:"harbour", at:[34.8910, 32.5015], side:"left", phases:[
    ...perPeriod(-300, -30, {name:"Straton's Tower", state:"active", blurb:"The Hellenistic harbour town, under the north of the later city. Position approximate.", known:"consensus", basis:"Excavations (Hebrew University; to cite)."}),
    ...perPeriod(-30, 640, {name:"Harbour Sebastos and temple platform", state:"active", blurb:"Herod's harbour and the temple of Rome and Augustus.", known:"consensus", basis:"Josephus; excavations (to cite)."}),
    ...perPeriod(640, 1265, {name:"Walled town (Qayṣariyya)", state:"active", blurb:"The medieval town, walled by Louis IX in 1251–52.", known:"consensus", basis:"The walls themselves; excavation reports (to cite)."}),
    ...perPeriod(1265, 1884, {name:"Ruined town", state:"ruin", blurb:"The walled town in ruins.", known:"consensus", basis:"Travellers' accounts (to quote)."}),
    ...perPeriod(1884, 1948, {name:"Qisarya (village)", state:"active", blurb:"Village of Bosnian Muslims inside the Crusader walls.", known:"consensus", basis:"To anchor (Ottoman records; 1945 Village Statistics)."}),
    ...perPeriod(1948, 1949, {name:"Qisarya (1948)", state:"ruin", blurb:"See the 1948 stop: shown only as anchored.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1949, 2027, {name:"Caesarea harbour (national park)", state:"ruin", blurb:"Excavated city; the village mosque still stands.", known:"general", basis:"The site itself."})
  ]},
  {id:"theatre", at:[34.8910, 32.4961], side:"right", phases:[
    ...perPeriod(-30, 640, {name:"Theatre and palace on the sea", state:"active", blurb:"Herod's theatre and promontory palace, later the governors' seat.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(640, 2027, {name:"Theatre (ruin)", state:"ruin", blurb:"The Roman theatre, restored in the 20th century.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"aqueduct", at:[34.8968, 32.5133], side:"right", phases:[
    ...perPeriod(-30, 640, {name:"High-level aqueduct", state:"active", blurb:"Brings water from the springs of Mount Carmel.", known:"consensus", basis:"Excavations; Roman inscriptions on it (to cite)."}),
    ...perPeriod(640, 2027, {name:"Aqueduct (ruin)", state:"ruin", blurb:"The arches on the beach north of the city.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"sdotyam", at:[34.8926, 32.4921], side:"left", phases:[
    ...perPeriod(1940, 2027, {name:"Sdot Yam", state:"active", blurb:"Kibbutz founded in 1940. Position approximate.", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"town", at:[34.9100, 32.5000], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Caesarea (town)", state:"active", blurb:"The modern town east of the ancient city. Position approximate.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-300, to:-30,  name:"Straton's Tower"},
  {from:-30,  to:640,  name:"Caesarea"},
  {from:640,  to:1101, name:"Qayṣariyya"},
  {from:1101, to:1265, name:"Caesarea"},
  {from:1265, to:1884, name:"(Qayṣariyya, ruin)"},
  {from:1884, to:1948, name:"Qisarya"},
  {from:1948, to:2027, name:"Caesarea · Qisarya"}
];

const EXTENTS = [
  {cls:"walled", from:-30,  to:640,  ring:oval(34.8930, 32.4990, 0.0080, 0.0110)},
  {cls:"walled", from:640,  to:1265, ring:oval(34.8920, 32.5025, 0.0022, 0.0025)},
  {cls:"town",   from:1884, to:1948, ring:oval(34.8918, 32.5025, 0.0018, 0.0020)}
];

const NAMES = [
  {form:"Στράτωνος πύργος Stratōnos Pyrgos", lang:"Greek", when:"3rd–1st c. BCE", anchor:"Josephus, Antiquities 13.324: ‘τὸν Στράτωνος πύργον’; the Zenon papyrus of c. 259 BCE has only ‘ἐν Στράτ[ων]ος’, ‘at Straton's’ (P.Cair.Zen. I 59004)."},
  {form:"Καισάρεια Kaisareia", lang:"Greek", when:"From Herod", anchor:"Josephus, War 1.414: ‘Καισάρειαν γοῦν ὠνόμασεν αὐτήν’ (‘he named it Caesarea’)."},
  {form:"קיסרין Qisrin", lang:"Hebrew / Aramaic (rabbinic)", when:"Roman and Byzantine", anchor:"Jerusalem Talmud, Demai 2:1: ‘אמר רבי מנא אזלית לקיסרין’ (‘R. Mana said: I went to Caesarea’); Mishnah Oholot 18:9 spells it קסרין."},
  {form:"قيسارية Qayṣariyya", lang:"Arabic", when:"From 640", anchor:"al-Balādhurī, Futūḥ al-buldān (ed. de Goeje), p. 141: ‘حاصر قيسارية’ (‘he besieged Qaysāriyya’)."},
  {form:"קיסריה Qeisarya", lang:"Hebrew", when:"From the Mandate", anchor:"Census of Palestine 1931 (Mills), p. 95, Hebrew name column."}
];
const NAME_MORE = ["Colonia Prima Flavia Augusta Caesarensis: Vespasian's colony; a coin of Hadrian reads ‘CI F AVG CAESAR’ (as read on Commons; to check).", "Justinian's Novel 103 (536 CE) says Straton founded the city and Vespasian named it after the Caesars; Josephus gives the name to Herod."];
const NAME_ALT = "Caesarea Maritima ('by the sea') is a modern scholars' name, to tell it apart from Caesarea Philippi (Banias).";

ATLAS.addCity({
  id: "caesarea", name: "Caesarea", title: "Caesarea through time",
  tri: [{t:"קיסריה", lang:"he"}, {t:"قيسارية", lang:"ar"}, {t:"Caesarea"}],
  center: [34.8960, 32.5020], zoom: 14.2, start: 0.2,
  labelAt: [34.8930, 32.5010], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Straton's Tower · Caesarea · Qayṣariyya · Qisarya · Caesarea"
});
})();
