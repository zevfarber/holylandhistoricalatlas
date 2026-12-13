// Gaza City: city data for the shared beta atlas map. Started 7 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the city existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" or "to transcribe" have not been seen in the original yet. Never fill them in from memory.
(function(){
const W = "https://upload.wikimedia.org/wikipedia/commons/", FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Early Bronze",    from:-3300, to:-2000, ruler:"An Egyptian outpost, then a Canaanite town", tint:"#d6cfa0", note:"Before Gaza: the first town in the area stands at Tell es-Sakan, 5 km south of today's city, on the Wadi Gaza."},
  {name:"Middle Bronze",   from:-2000, to:-1550, ruler:"Canaanite city-states", tint:"#d9c58f", note:"The great walled town of the area is Tell el-Ajjul, at the mouth of the Wadi Gaza. Whether Gaza's own mound was settled yet is unknown."},
  {name:"Late Bronze",     from:-1550, to:-1150, ruler:"Egyptian New Kingdom", tint:"#e2b684", note:"Gaza appears by name, as Egypt's base on the coast road into Canaan."},
  {name:"Iron Age",        from:-1150, to:-539,  ruler:"Philistine kings, then Assyria's vassals", tint:"#cba3b3", note:"One of the five Philistine cities, on its mound inland from the sea."},
  {name:"Persian",         from:-539,  to:-332,  ruler:"Achaemenid Empire", tint:"#b9c79c", note:"A large trading city at the end of the incense road from Arabia."},
  {name:"332 BCE",         from:-332,  to:-331,  exact:true, ruler:"Alexander the Great", tint:"#d6c2a0", note:"Alexander takes Gaza after a siege of about two months. Its defenders are killed and the women and children are sold into slavery; Alexander resettles the city with people from the area."},
  {name:"Hellenistic",     from:-331,  to:-96,   ruler:"Alexander, the Ptolemies, then the Seleucids", tint:"#a7c4d2", note:"Alexander takes the walled city after a siege; it changes hands between the Macedonian kingdoms."},
  {name:"96 BCE",          from:-96,   to:-95,   exact:true, ruler:"The Hasmonean king Alexander Jannaeus", tint:"#d6c2a0", note:"After a year-long siege the Hasmonean king Alexander Jannaeus takes Gaza by treachery, and his troops kill its people and destroy the city."},
  {name:"Hasmonean",       from:-95,   to:-63,   ruler:"The Hasmonean kingdom", tint:"#a7c4d2", note:"Gaza lies largely in ruins under Hasmonean rule, until the Romans take the region and the city is rebuilt."},
  {name:"Roman",           from:-63,   to:324,   ruler:"Roman Empire", tint:"#d8a898", note:"A Greek city of the Roman East, with its port at Maiumas on the coast."},
  {name:"Byzantine",       from:324,   to:637,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"A Christian city with schools of rhetoric, shown on the Madaba mosaic map."},
  {name:"Early Islamic",   from:637,   to:1100,  ruler:"The caliphates", tint:"#a6cdb0", note:"A town on the high road to Egypt, remembered as the burial place of the Prophet's great-grandfather."},
  {name:"Crusader–Ayyubid",from:1100,  to:1260,  ruler:"Kingdom of Jerusalem, then the Ayyubids", tint:"#e5c686", note:"The Franks refortify Gaza and build a church; Saladin takes it in 1187."},
  {name:"Mamluk",          from:1260,  to:1516,  ruler:"Mamluk Sultanate", tint:"#cdb8a2", note:"Seat of a Mamluk province, with new mosques, schools and baths."},
  {name:"Ottoman",         from:1516,  to:1917,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"A district town on its hill, among gardens and sand dunes."},
  {name:"1917",            from:1917,  to:1918,  exact:true, ruler:"The Ottoman Empire, then British military rule", tint:"#d6c2a0", note:"With the front line at Gaza in spring 1917, the Ottoman authorities order its people out of the town. Britain takes the emptied town in November 1917, after three battles."},
  {name:"British",         from:1918,  to:1929,  exactTo:true, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Taken by British forces in 1917 after three battles; part of Mandatory Palestine."},
  {name:"1929",            from:1929,  to:1930,  exact:true, ruler:"British Mandate", tint:"#d6c2a0", note:"In the riots of August 1929 the small Jewish community of Gaza is taken out of the city under police guard, on 25 August, and the community is not re-formed. How it happened is told differently."},
  {name:"Late Mandate",    from:1930,  to:1948,  exactTo:true, ruler:"British Mandate", tint:"#d8b4b4", note:"Gaza is the main town of the Mandate's southern district, an Arab town with almost no Jewish residents."},
  {name:"Egyptian rule",   from:1948,  to:1967,  ruler:"Egypt (military administration; not annexed)", tint:"#d4c9a8", note:"After the 1948 war, Gaza is the main city of the Gaza Strip, held by Egypt; its population swells with refugees."},
  {name:"Israeli rule",    from:1967,  to:1994,  ruler:"Israeli military government", tint:"#b4c6e0", note:"Israel captures the Strip in June 1967 and governs it through a military government. The terms used for this rule are contested."},
  {name:"Self-rule",       from:1994,  to:2023,  exactFrom:true, ruler:"Palestinian Authority, then Hamas (from 2007); contested", tint:"#c9c2d6", note:"Palestinian self-rule begins in 1994. Israel withdraws in 2005; Hamas takes control in 2007."},
  {name:"2023–2025",       from:2023,  to:2025,  exact:true, ruler:"Contested (war)", tint:"#d6c2a0", note:"War from 7 October 2023. Most of the people of Gaza City leave their homes, many of them more than once. How and why is told differently; each side's account will be shown once anchored."},
  {name:"Ceasefire",       from:2025,  to:2026,  exactFrom:true, ruler:"Contested: Hamas in part of the Strip, Israeli forces in the rest; a UN-endorsed transitional plan", tint:"#c9c2d6", note:"Much of the city is destroyed. A ceasefire has held, with violations, since October 2025, and the city's future is unsettled."}
];

const PERIOD_ANCHORS = [
  {site:"sakan", status:"draft",
   photo:{src:W+"thumb/a/a6/The_frontier_of_Egypt_in_the_Early_Bronze_Age_-_preliminary_soundings_at_Tell_es-Sakan_%28Gaza_Strip%29%2C_fig_19.2.png/960px-The_frontier_of_Egypt_in_the_Early_Bronze_Age_-_preliminary_soundings_at_Tell_es-Sakan_%28Gaza_Strip%29%2C_fig_19.2.png", caption:"Tell es-Sakan, view to the east (original caption).", credit:"P. de Miroschedji and M. Sadeq, CC BY 4.0", href:C+"The_frontier_of_Egypt_in_the_Early_Bronze_Age_-_preliminary_soundings_at_Tell_es-Sakan_%28Gaza_Strip%29%2C_fig_19.2.png"},
   claim:"The first town in the Gaza area stood at Tell es-Sakan, 5 km south of today's city: an Egyptian fortified post founded around 3300 BCE, then, from about 2650 BCE, a Canaanite town, abandoned around 2250 BCE.",
   where:"Tell es-Sakan, in place. Excavated remains (soundings of 2000, after the site was found during building work).",
   more:["P. de Miroschedji and M. Sadeq, ‘The frontier of Egypt in the Early Bronze Age: preliminary soundings at Tell es-Sakan (Gaza Strip)’, in J. Clarke (ed.), Archaeological Perspectives on the Transmission and Transformation of Culture in the Eastern Mediterranean (Levant Supplementary Series 2, Council for British Research in the Levant, 2005), pp. 155–169; open access (CC BY 4.0) on JSTOR, j.ctv310vqks.24.", "The excavators date the sequence ‘between c.3300 BC, the approximate date of the foundation of the site, and c.2250 BC, the estimated date of its abandonment’, in two main phases, ‘the first being Egyptian and the second Canaanite’ (p. 157). The Canaanite Early Bronze III town dates ‘from about 2650 BC onward’ (p. 168); between the two phases the site may have declined or been abandoned, a hypothesis the authors leave to future excavation (p. 168).", "Among the surface finds is ‘a sherd with a fragmentary serekh, possibly bearing the name of ‘Nar(mer)’’, the first king of united Egypt (p. 163, fig. 19.9.2a). A surface find, so not tied to a layer."],
   alt:"This is not Gaza itself. No Early Bronze remains are known from Gaza's own mound, which lies under the Old City and has hardly been excavated."},
  {site:"ajjul", status:"draft",
   photo:{src:W+"thumb/2/20/Tell_al-Ajjul_997009157557905171.jpg/960px-Tell_al-Ajjul_997009157557905171.jpg", caption:"Tell el-Ajjul, photographed in January 1954 (National Library of Israel).", credit:"Benno Rothenberg, CC BY 4.0", href:C+"Tell_al-Ajjul_997009157557905171.jpg"},
   claim:"In the Middle Bronze Age the main city of the area was Tell el-Ajjul, a large walled town at the mouth of the Wadi Gaza, 6 km south-west of the later city.",
   where:"Tell el-Ajjul, in place. Excavated remains: W. M. F. Petrie (1930–1934), with new work in 1999–2000.",
   more:["W. M. F. Petrie, Ancient Gaza I–IV (1931–1934). The gold hoards he found are in the British Museum and the Rockefeller Museum."],
   alt:"Petrie named his reports ‘Ancient Gaza’, but the site is not Gaza. It has been identified with Sharuhen (A. Kempinski) and with Beth-Eglaim (Petrie's later view); the question is open."},
  {site:"gaza", status:"draft",
   photo:{src:W+"d/df/ThutmosesIII-AnnalsOfThutmosesIII-Karnak.png", caption:"Part of the Annals of Thutmose III on the walls of Karnak temple.", credit:"Jon Bodsworth, free use", href:C+"ThutmosesIII-AnnalsOfThutmosesIII-Karnak.png"},
   claim:"Gaza appears by name as Egypt's base on the road into Canaan: Thutmose III's army reached it on the anniversary of his coronation, in his 23rd year (c. 1457 BCE), on the way to the battle of Megiddo.",
   quote:"Year 23, first (month) of the third season (ninth month), on the fourth day, the day of the feast of the king's coronation, (he arrived) at the city, ‘the possession of the ruler,’ Gaza (G-ḏ-tw).",
   transNote:"English of J. H. Breasted (1906); the hieroglyphic text is still to add",
   where:"Annals of Thutmose III, Karnak temple, Thebes, in place. Translation: J. H. Breasted, Ancient Records of Egypt II (1906), §417.",
   more:["A local ruler, Yaḫtiru, writes to Pharaoh that he guards ‘ka2-gal iri az-za-ti’, the gate of the city of Azzati (Gaza), and the gate of Yapu (Jaffa): Amarna letter EA 296, reverse lines 14–15 (CDLI P270942).", "Breasted reads the epithet as ‘That-which-the-ruler-seized’."],
   alt:"The year BCE depends on Egyptian chronology: about 1457 BCE on the usual ‘low’ dating, some two decades earlier on the ‘high’. Late Bronze Gaza itself is unexcavated, under the modern city."},
  {site:"gaza", status:"draft",
   claim:"In the Iron Age Gaza was a Philistine city, one of the five cities of the Philistines on the southern coast, the land the Hebrew Bible calls Peleshet (Philistia). In the 730s BCE its king, Hanunu, fled to Egypt before Tiglath-pileser III of Assyria, who took the city.",
   quote:"חֲמֵשֶׁת סַרְנֵי פְלִשְׁתִּים הָעַזָּתִי וְהָאַשְׁדּוֹדִי הָאֶשְׁקְלוֹנִי הַגִּתִּי וְהָעֶקְרוֹנִי", rtl:"he", trans:"the five lords of the Philistines: the Gazite, and the Ashdodite, the Ashkelonite, the Gittite, and the Ekronite",
   where:"Joshua 13:3. Hebrew: Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917.",
   also:[{quote:"mḫa-a-nu-ú-nu URU.ḫa-az-za-at-a-a [šá la-pa-an GIŠ].TUKUL.MEŠ-ia ip-par-ši-[du-ma a-na KUR].mu-uṣ-ri in-nab-tú URU.ḫa-az-zu-tu [URU LUGAL-ti-šú ak-šud]",
     trans:"(As for) Ḫanūnu of the city Gaza, [who] fle[d before] my weapons [and] escaped [to] Egypt — [I conquered] the city Gaza, [his royal city]",
     where:"Tiglath-pileser III, inscription 42, lines 8′–10′ (a summary inscription from Nimrud). H. Tadmor and S. Yamada, RINAP 1 (2011); text and translation on ORACC (Q003455). Square brackets mark restored text."}],
   more:["1 Samuel 6:17 lists the gifts ‘which the Philistines returned’, one for each city: ‘לְאַשְׁדּוֹד אֶחָד לְעַזָּה אֶחָד לְאַשְׁקְלוֹן אֶחָד’ (for Ashdod one, for Gaza one, for Ashkelon one …).", "Judges 16:21: ‘וַיֹּאחֲזוּהוּ פְלִשְׁתִּים וַיְנַקְּרוּ אֶת־עֵינָיו וַיּוֹרִידוּ אוֹתוֹ עַזָּתָה’ (And the Philistines laid hold on him, and put out his eyes; and they brought him down to Gaza).", "Amos 1:6–8 condemns Gaza, Ashdod, Ashkelon and Ekron together, ending ‘וְאָבְדוּ שְׁאֵרִית פְּלִשְׁתִּים’ (and the remnant of the Philistines shall perish).", "Line 13′ of the Assyrian text: Hanunu ‘flew (back) [from Egypt] like a bird’ and the king ‘returned him to his position’ (ORACC translation). He also appears in a tribute list: ‘[Ḫa]nūnu of the city Gaza: gold, silver, tin …’ (Tiglath-pileser III 47, reverse 12′; ORACC Q003460). The campaign is usually dated 734 BCE (the texts give no year).", "Assyria names the region too: Adad-nārārī III (c. 800 BCE) lists ‘KUR.pa-la-as-tú’, Philistia (Palastu), among the lands he made pay tribute (Adad-nārārī III 8, line 12; ORACC Q004756).", "The name, in brief (a fuller history of ‘Palestine’ is planned as its own topic): Hebrew Peleshet and Assyrian Palastu name the Philistines' coast. Herodotus (5th c. BCE) calls the people of this coast ‘Syrians called Palestinians’ (3.5; Greek to quote), and the name Palaistinē came to cover the wider land. In the 2nd century CE the Roman province of Judaea was renamed Syria Palaestina (source to anchor).", "How much has been dug: the ancient mound, about 10 m high, lies under the Old City and is densely built over. The only excavation, Phythian-Adams's soundings of the 1920s at its northern edge, reached walls with Late Bronze pottery. A 1998 survey judged further fieldwork there ‘essentially unviable’ (J. Clarke, L. Steel and M. Sadeq, ‘Gaza Research Project: 1998 Survey of the Old City of Gaza’, Levant 36, 2004, pp. 31–36, at pp. 32–34)."],
   alt:"No Philistine pottery or other Iron Age remains have been reported from Gaza's own mound, because almost none of it has been excavated. Philistine material culture is well known from Ashdod, Ashkelon, Ekron and Gath (Tell es-Safi), but those finds are not evidence for Gaza itself."},
  {site:"gaza", status:"draft",
   photo:{src:W+"thumb/0/01/Monnaie_-_Drachme%2C_argent%2C_Gaza%2C_Philistie_-_btv1b8534411j_%282_of_2%29.jpg/960px-Monnaie_-_Drachme%2C_argent%2C_Gaza%2C_Philistie_-_btv1b8534411j_%282_of_2%29.jpg", caption:"A silver drachm struck at Gaza under Persian rule, c. 450–331 BCE: an owl, with the city's name ʿZH (ʿAzzah) in Phoenician-Aramaic letters (BnF, L 2480; Gitler & Tal 2006, V 3D).", credit:"Bibliothèque nationale de France, public domain", href:C+"Monnaie_-_Drachme%2C_argent%2C_Gaza%2C_Philistie_-_btv1b8534411j_%282_of_2%29.jpg"},
   claim:"Under Persian rule Gaza struck its own silver coins, with its name on them. At the end of Persian rule, in 332 BCE, Gaza was held by a eunuch named Batis, who shut the city against Alexander and hired Arab mercenaries for the siege.",
   quote:"εὐνοῦχος δέ τις, ᾧ ὄνομα ἦν Βάτις, κρατῶν τῆς Γαζαίων πόλεως, οὐ προσεῖχεν Ἀλεξάνδρῳ", trans:"a certain eunuch, named Batis, who was in possession of the city of Gaza, paid no heed to him",
   where:"Arrian, Anabasis of Alexander 2.25.4 (written 2nd c. CE). Greek: Mnemosyne library, Centre for the Greek Language; English: E. J. Chinnock (1884).",
   more:["Herodotus (2.159; 3.5) describes a great city, Kadytis, on this coast, ‘not much smaller than Sardis’; most scholars take it to be Gaza (wording to transcribe).", "Quintus Curtius (4.6.7) calls the commander Betis and stresses his loyalty to Darius (to check).", "The coin's legend, as catalogued by the BnF: ‘°ZH (caractères phéniciens)’; dated ‘c. 450–331 avant J.-C. (Gitler-Tal)’."],
   alt:"Some older scholars identified Herodotus' Kadytis with Jerusalem rather than Gaza."},
  null, // 332 BCE (removal), anchors from Grok (gaza-2)
  {site:"gaza", status:"draft",
   claim:"Gaza was a large walled city on a high mound, about 20 stades (some 3.5 km) from the sea. Alexander took it after a siege of about two months in 332 BCE.",
   quote:"μεγάλη δὲ πόλις ἡ Γάζα ἦν καὶ ἐπὶ χώματος ὑψηλοῦ ᾤκιστο καὶ τεῖχος περιεβέβλητο αὐτῇ ὀχυρόν", trans:"The city of Gaza was large, and had been built upon a lofty mound, around which a strong wall had been carried",
   where:"Arrian, Anabasis of Alexander 2.26.1. Greek: Mnemosyne library, Centre for the Greek Language; English: E. J. Chinnock (1884).",
   more:["The same passage gives the distance from the sea: ‘Ἀπέχει δὲ ἡ Γάζα τῆς μὲν θαλάσσης εἴκοσι μάλιστα σταδίους’ (Gaza is about twenty stades from the sea).", "Ptolemaic and Seleucid rule: Polybius 16.22a on Gaza's loyal resistance to Antiochus III (to check).", "The Hasmonean king Alexander Jannaeus took and sacked Gaza around 96 BCE (Josephus, Antiquities 13.358–364; to check)."],
   alt:"Arrian wrote four centuries later, from lost histories by Ptolemy and Aristobulus. The ‘mound’ is Gaza's ancient tell, now under the Old City. Strabo (16.2.30) says Gaza stayed deserted after its destruction; later sources show it was rebuilt (to check)."},
  null, // 96 BCE (removal)
  null, // Hasmonean
  {site:"gaza", status:"draft",
   photo:{src:W+"thumb/b/b3/Monnaie_-_Bronze%2C_Gaza%2C_Jud%C3%A9e%2C_Hadrien_-_btv1b8498931p_%282_of_2%29.jpg/960px-Monnaie_-_Bronze%2C_Gaza%2C_Jud%C3%A9e%2C_Hadrien_-_btv1b8498931p_%282_of_2%29.jpg", caption:"A bronze coin of Gaza under Hadrian, 133/134 CE. Reverse legend, as catalogued: ΓΑΖΑ ΜΑΡΝΑ (Gaza, Marnas), the city and its god (BnF; RPC III 12706).", credit:"Bibliothèque nationale de France, public domain", href:C+"Monnaie_-_Bronze%2C_Gaza%2C_Jud%C3%A9e%2C_Hadrien_-_btv1b8498931p_%282_of_2%29.jpg"},
   claim:"Gaza was a Greek city under Rome. After Herod's death (4 BCE) Augustus detached it from the Jewish kingdom and attached it to the Roman province of Syria.",
   quote:"τὰς γὰρ Ἑλληνίδας Γάζαν καὶ Γάδαρα καὶ Ἵππον ἀποτεμόμενος τῆς βασιλείας προσέθηκεν Συρίᾳ", trans:"but as to the Grecian cities, Gaza, and Gadara, and Hippos, he cut them off from the kingdom, and added them to Syria",
   where:"Josephus, Jewish War 2.97 (written in the 70s CE); the same in Antiquities 17.320. Greek: B. Niese; English: W. Whiston (1737); both via the Perseus Digital Library.",
   more:["Pompey freed Gaza from Hasmonean rule in 63 BCE and Gabinius rebuilt it (Josephus, Antiquities 14.76, 14.88; to check).", "Acts 8:26 names ‘the way that goeth down from Jerusalem unto Gaza’.", "A colossal statue of Zeus, 2nd century CE, found near Gaza, is in the Istanbul Archaeological Museums.", "Gaza's chief god was Marnas; his temple, the Marneion, was destroyed in 402 CE according to Mark the Deacon's Life of Porphyry, whose reliability is debated."],
   alt:"Where the Roman city spread beyond the old mound is not known from excavation."},
  {site:"gaza", status:"draft",
   photo:{src:W+"5/5c/Stadtvignette_von_Gaza.jpg", caption:"Gaza on the Madaba Map, the 6th-century mosaic map of the Holy Land in the floor of St George's Church, Madaba (Jordan), in Paul Palmer's colour copy of 1906.", credit:"Paul Palmer (1906), public domain", href:C+"Stadtvignette_von_Gaza.jpg"},
   claim:"In the 6th century Gaza was a large Christian city, drawn as one of the main cities of the region on the Madaba mosaic map.",
   where:"Madaba Map, St George's Church, Madaba, Jordan, in place. Floor mosaic, mid-6th century.",
   more:["M. Avi-Yonah, The Madaba Mosaic Map (1954) (Gaza section to check).", "Gaza's port, Maiumas, was made a city of its own under Constantine and named Constantia (Sozomen, Church History 5.3; to check).", "The teachers of the ‘school of Gaza’, Procopius and Choricius, wrote here in the 6th century."],
   alt:"The Gaza vignette is damaged; readings of the buildings it shows differ."},
  {site:"gaza", status:"draft",
   claim:"In 985 the geographer al-Muqaddasī describes Gaza as a large town on the high road to Egypt, near the sea, with a fine mosque, the birthplace of the jurist al-Shāfiʿī and the burial place of Hāshim, the Prophet's great-grandfather.",
   quote:"Ghazzah is a large town lying on the high-road into Egypt, on the border of the desert. The city stands not far from the sea. There is here a beautiful mosque …",
   transNote:"English of G. Le Strange (1890); the Arabic text is still to transcribe",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE), ed. M. J. de Goeje, BGA III (1877), p. 174. Translation: G. Le Strange, Palestine under the Moslems (1890), pp. 441–442.",
   more:["He goes on: ‘this city was the birthplace of (the great Traditionist) Ash-Shafi'i, and it possesses the tomb of Hashim ibn 'Abd Manaf (the great-grandfather of the Prophet)’ (Le Strange, same page).", "The conquest: Gaza fell to the Muslim armies in the 630s (al-Balādhurī, Futūḥ al-buldān; to check)."],
   alt:""},
  {site:"mosque", status:"draft",
   photo:{src:W+"thumb/2/2f/Vue_du_portail_crois%C3%A9e_de_la_mosqu%C3%A9e_al_Umari.jpg/960px-Vue_du_portail_crois%C3%A9e_de_la_mosqu%C3%A9e_al_Umari.jpg", caption:"The Crusader-period portal of the Great Mosque, photographed by Father Raphaël Savignac in October 1920.", credit:"Raphaël Savignac, public domain", href:C+"Vue_du_portail_crois%C3%A9e_de_la_mosqu%C3%A9e_al_Umari.jpg"},
   claim:"In the 12th century Gaza was in Frankish hands. The Crusaders refortified it in 1149–50 and built a church, later the Great Mosque. Saladin took the city in 1187.",
   quote:"Ghazzah is to-day very populous, and is in the hands of the Greeks (Crusaders). The port of Ghazzah is called Tida (or Taida).",
   transNote:"al-Idrīsī (1154), in the English of G. Le Strange (1890); the Arabic text is still to transcribe",
   where:"al-Idrīsī, Nuzhat al-mushtāq (1154). Translation: G. Le Strange, Palestine under the Moslems (1890), p. 442. The church itself stands in place.",
   more:["William of Tyre, Chronicle 17.12: King Baldwin III rebuilds Gaza and gives it to the Templars (Latin to transcribe).", "D. Pringle, The Churches of the Crusader Kingdom of Jerusalem, vol. 1 (1993), s.v. Gaza (to check).", "Le Strange's ‘Greeks’ renders the Arabic Rūm, here meaning the Franks."],
   alt:"M. A. Meyer (History of the City of Gaza, 1907) credits the Templars with building the church; others give it to the city's Latin bishop. The building was heavily damaged in an Israeli strike in December 2023."},
  {site:"gaza", status:"draft",
   claim:"In 1326 Ibn Baṭṭūṭa found Gaza the first city of Syria on the way from Egypt: large, populous, with fine markets. Its Friday mosque had been built by the Mamluk emir al-Jāwlī.",
   quote:"ثم سرنا حتى وصلنا إلى مدينة غزة، وهي أول بلاد الشام مما يلي مصر متسعة الأقطار، كثيرة العمارة حسنة الأسواق", rtl:"ar",
   trans:"Then we travelled until we reached the city of Gaza, the first of the lands of Syria next to Egypt: wide in extent, well built up, with fine markets", transNote:"literal translation",
   where:"Ibn Baṭṭūṭa, Tuḥfat al-nuẓẓār (dictated 1355), vol. 1. Text as on Arabic Wikisource (p. 23 of its edition); to collate with Defrémery and Sanguinetti's edition, vol. 1 (1853).",
   more:["The same page: the mosque ‘بناه الأمير المعظم الجاولي’ (built by the great emir al-Jāwlī), i.e. Sanjar al-Jāwlī, governor of Gaza under the Mamluks (his dates to check).", "Under the Mamluks Gaza was the seat of a province (niyāba)."],
   alt:"Texts differ on whether Gaza had walls. The Wikisource text reads ‘والأسوار عليها’ (with walls around it); the Defrémery and Sanguinetti edition reportedly reads ‘ولا سور عليها’ (it has no wall), as Gibb translates (to check on the scan)."},
  {site:"gaza", status:"draft",
   photo:{src:W+"thumb/5/54/Southern_Palestine._Gaza%2C_from_the_east._LOC_matpc.01377.jpg/960px-Southern_Palestine._Gaza%2C_from_the_east._LOC_matpc.01377.jpg", caption:"‘Southern Palestine. Gaza, from the east.’ American Colony photograph, about 1900.", credit:"Library of Congress, Matson Collection, public domain", href:C+"Southern_Palestine._Gaza%2C_from_the_east._LOC_matpc.01377.jpg"},
   claim:"Under Ottoman rule, from 1516, Gaza was a district town on its old hill. In 1799 it was held by the troops of Jazzār Pasha, the Ottoman governor at Acre, when Napoleon's army took it on its way north.",
   quote:"Si je viens avec mon armée à Gaza, c'est pour en chasser les troupes de Djezzar-Pacha et le punir d'avoir fait une invasion dans l'Égypte.",
   trans:"If I come to Gaza with my army, it is to drive out the troops of Djezzar Pasha and to punish him for invading Egypt",
   where:"Bonaparte, letter ‘To the sheikhs and ulema of Gaza’, Khan Yunis, 6 ventôse an VII (24 February 1799): Correspondance de Napoléon Ier, vol. 5 (1860), no. 3991. Photograph: American Colony Photo Department, about 1900; Library of Congress, Matson Collection, matpc.01377.",
   more:["The Ottoman tax register of 1596 lists Gaza's quarters (W.-D. Hütteroth and K. Abdulfattah, Historical Geography of Palestine, 1977; to check).", "The next day's letter (no. 3992, Gaza, 8 ventôse an VII): ‘le général Kleber prenait possession de la ville de Gaza’ (General Kléber was taking possession of the town of Gaza).", "Qasr al-Basha in the Old City served as a governor's residence (to anchor)."],
   alt:"An Ottoman document for Ottoman rule (a firman, or the 1596 register itself) is still to add; Napoleon's letter shows it from outside."},
  null, // 1917 (removal)
  {site:"gaza", status:"draft",
   photo:{src:W+"e/ee/RuinsOfGaza.jpg", caption:"‘Ruins of Gaza at the time of the great attack, 1917.’", credit:"American Colony Photo Department, public domain", href:C+"RuinsOfGaza.jpg"},
   claim:"In 1917 Gaza was on the Ottoman front line. British forces took it in November 1917, after three battles; Britain then ruled it, under the League of Nations Mandate from the 1920s.",
   where:"Photograph: American Colony Photo Department, 1917 (Library of Congress number to confirm).",
   more:["The 1922 census of Palestine gives Gaza's population (J. B. Barron, Table III; figure to read from the scan).", "The date the British took Gaza, 7 November 1917, is to anchor from Allenby's despatch (London Gazette)."],
   alt:"1917 marks the British military occupation. Civil government began in 1920, and the Mandate formally took effect in 1923."},
  {site:"gaza", status:"draft", contested:true,
   claim:"In the riots of August 1929 the Jews of Gaza, a community of about fifty, were sheltered first in the police station and then in the Jewish hotel beside it. On Sunday 25 August a crowd attacked the hotel; with the help of the British police and of a local notable, Saʿid al-Shawwa, and his sons, they were taken to a special train that evening and brought to Tel Aviv. The community was not re-formed, though a few Jews lived and worked in Gaza in the 1930s.",
   quote:"אולם ה׳ סעיד אפנדי אל שואא ובניו עכבו את ההמון ממעשה זה. הצטיינו בהגנה על היהודים ביחוד בניו של שואא: עז אל דין וסעדי. […] במאמצי האופיצר הבריטי של המשטרה הועברו היהודים לרכבת מיוחדת, שבאה בשעה תשע. הרכבת לא התעכבה בשום תחנה, מלבד לוד, ובאה לתל־אביב בשעה 11,30.", rtl:"he",
   trans:"But Mr Saʿid Effendi al-Shawwa and his sons held the crowd back from this. Especially outstanding in defending the Jews were Shawwa's sons, ʿIzz al-Din and Saʿdi. […] Through the efforts of the British police officer the Jews were brought to a special train, which came at nine o'clock. The train stopped at no station except Lod, and reached Tel Aviv at 11.30.", transNote:"translation ours",
   where:"‘How the Jews of Gaza were saved’, told by ‘one of the refugees of Gaza’, Haaretz, 1 September 1929, p. 2 (National Library of Israel, Historical Jewish Press). A Jewish refugee's account, a week after the event. Read from the page image; the library's OCR is unreliable.",
   also:[{quote:"…that during the disturbances in Gaza, Jews fired and threw acid on the Arabs from an hotel until the police threatened to fire upon them.",
     where:"Official communiqué of the Palestine Government, Jerusalem, 1929 (exact date to confirm), suspending the Arabic paper al-Jāmiʿa al-ʿArabiyya for a week for publishing, among other reports, this one; the Government called them ‘false news calculated to arouse racial hatred’. League of Nations Archives, Mandates file S238/1/27/8 (press telegrams and communiqués), via the Internet Archive; OCR slips corrected. The Arab paper's own report, in its own words, is still to find."}],
   more:["The same refugee's account: on Saturday 24 August the Jews shut themselves in their houses while Arabs closed their shops and anti-Jewish cries were heard; on a Jew's suggestion 44 Jews were taken to the police station and then to the Jewish hotel next to it. At 11.30 on Sunday a crowd carrying a flag and armed with swords stoned the hotel crying ‘Allahu akbar! Slaughter the Jews!’; the police guarding it fled, all but one, and the Jews were taken back to the police station by car, where they stayed until seven in the evening (Haaretz, 1 Sept. 1929, p. 2).", "Size of the community: a letter of 1926 from the secretary of Gaza's Hebrew community council gives 51 people, Ashkenazim and Sephardim (Moshe David Gaon archive, National Library of Israel; as summarised by A. Kitsis, ‘The Final Days of the Jewish Community in Gaza’, NLI blog, 19 Feb. 2024; letter to read).", "After 1929: a Jewish agronomist, Eliyahu Kapsuto, worked for the Gaza municipality in 1933, and Jewish tour groups kept visiting the city (same NLI article, citing the Holtzman and Gaon archives). So Jews did not vanish from Gaza at once, but the community as such ended.", "Later Jewish settlement nearby, not in the city: Kfar Darom, south of Gaza, founded in 1946 on land bought around 1930, abandoned in the 1948 war; and Israeli settlements in the Gaza Strip from the 1970s (Gush Katif and others), evacuated in August 2005 (sources to anchor)."],
   alt:"Who says what. The Jewish refugee's account in Haaretz tells of a mob attacking Jews who had taken refuge, the police guard fleeing, and their rescue by the British police and the al-Shawwa family. The Arabic paper al-Jāmiʿa al-ʿArabiyya reported instead that Jews fired and threw acid at Arabs from the hotel; the Government suspended it, calling the report false. The refugee's account does not mention any shooting. But a National Library of Israel article, citing Haaretz of 1 September 1929 and a later recollection by Sara Yaffe (Maʿariv, 9 December 1956), says one of the Jews fired a gun and others poured acid on an intruder to drive the attackers back, which partly matches the Arab report (both still to read). Both sides tell of Arab notables who protected the Jews."},
  {site:"gaza", status:"draft",
   photo:{src:FP+"Gaza_minaret_LOC_matpc.21483.tif?width=960", caption:"‘Gaza minaret’, photographed between 1940 and 1946.", credit:"G. Eric and Edith Matson Photograph Collection, Library of Congress, public domain", href:C+"Gaza_minaret_LOC_matpc.21483.tif"},
   claim:"Under the later Mandate Gaza was an Arab town, the main town of its district, with almost no Jews living in it after 1929.",
   where:"Photograph: Matson Photo Service, 1940–1946 (Library of Congress, matpc 21483).",
   more:["The 1931 census and the 1945 Village Statistics give Gaza's population by religion (figures to read from the scans)."],
   alt:""},
  {site:"gaza", status:"draft", contested:true,
   claim:"After the 1948 war Gaza was the main city of the Gaza Strip, held by Egypt. The Egypt–Israel armistice of 24 February 1949 drew the line around it.",
   quote:"In the GAZA-RAFAH area the Armistice Demarcation Line shall be as delineated in paragraph 2.B (i) of the Memorandum of 13 November 1948 …", transNote:"original English",
   where:"Egyptian–Israeli General Armistice Agreement, Rhodes, 24 February 1949, Article VI.1. Text: Avalon Project, Yale Law School.",
   more:["Article V.2 adds that the line ‘is not to be construed in any sense as a political or territorial boundary’.", "Refugees from the 1948 war many times outnumbered the Strip's earlier residents; the UNRWA camps date from this time (figures to anchor).", "Israel held the Strip briefly in 1956–57, during the Suez war (to anchor)."],
   alt:"Egypt administered the Strip but did not annex it; the All-Palestine Government proclaimed in Gaza in 1948 had little power. Palestinians remember 1948 as the Nakba (the catastrophe); Israelis as the War of Independence."},
  {site:"gaza", status:"draft", contested:true,
   claim:"Israel captured Gaza in the June 1967 war and governed it through a military government until 1994.",
   quote:"Israel shall transfer authority as specified in this Agreement from the Israeli military government and its Civil Administration to the Palestinian Authority, hereby established", transNote:"original English",
   where:"Agreement on the Gaza Strip and the Jericho Area (the Cairo Agreement), 4 May 1994, Article III.1.",
   more:["A primary document for the start of military rule in June 1967 is still to add (the military proclamations for the Gaza Strip).", "Israeli settlements were built in the Strip from the 1970s (to anchor).", "The first Intifada broke out in Gaza in December 1987 (to anchor)."],
   alt:"The words differ. UN bodies, the International Court of Justice and most states call the Strip occupied territory; Israeli governments have used terms such as ‘administered territories’, and dispute that the occupation continued after 2005."},
  null, // Self-rule (1994–2023)
  null, // 2023–2025 (displacement; frame only until each side is anchored)
  {site:"gaza", status:"draft", contested:true,
   photo:{src:W+"thumb/2/27/Great_Mosque_of_Gaza_%28Omari_Mosque%29.jpg/960px-Great_Mosque_of_Gaza_%28Omari_Mosque%29.jpg", caption:"The Great Mosque of Gaza in November 2022, before the war.", credit:"Dan Palraz, CC BY-SA 4.0", href:C+"Great_Mosque_of_Gaza_%28Omari_Mosque%29.jpg"},
   claim:"Palestinian self-rule began in 1994. Since the war that began in October 2023, the city's future has been unsettled. In November 2025 the UN Security Council endorsed a transitional plan for Gaza.",
   quote:"Welcomes the establishment of the Board of Peace (BoP) as a transitional administration with international legal personality that will set the framework, and coordinate funding for, the redevelopment of Gaza … until such time as the Palestinian Authority (PA) has satisfactorily completed its reform program … and can securely and effectively take back control of Gaza.", transNote:"original English",
   where:"UN Security Council, resolution 2803 (2025), operative paragraph 2; adopted 17 November 2025 by 13 votes to none, China and Russia abstaining (UN summary SC/16225). Text: UNISPAL. The mandate runs until 31 December 2027 (paragraph 8).",
   more:["1994: the Palestinian Authority is established by the Cairo Agreement of 4 May 1994 (Article III.1).", "2005: an IDF proclamation dated 12 September 2005 declares the end of the military government in the Gaza Strip (HaMoked, item 7931; Hebrew text to transcribe).", "2007: President Abbas declared a state of emergency on 14 June 2007 (Decree No. 9 of 2007; text to transcribe), after Hamas took control of Gaza.", "As of early December 2026 (news reports): a ceasefire since October 2025, broken by repeated strikes; Israeli forces hold a large part of the Strip behind the ceasefire's ‘Yellow Line’; most residents live in a narrow coastal area under Hamas control; an international stabilization force is expected."],
   alt:"Every step here is told differently. On 7 October 2023 a Hamas-led attack on southern Israel killed about 1,200 people and took some 250 hostages; the Israeli campaign that followed killed tens of thousands in Gaza, by the count of Gaza's health ministry, whose figures Israel disputes. South Africa's case charging Israel with genocide is before the International Court of Justice; Israel rejects the charge. Hamas calls its rule legitimate after its 2006 election win; the Palestinian Authority called the 2007 takeover a coup. On Gaza after 2005, Israel's Supreme Court held that Israel no longer had effective control there (HCJ 9132/07, al-Bassiouni, 2008); the UN Security Council and most states treat it as part of the territory occupied in 1967. The International Court of Justice, in a non-binding advisory opinion of 19 July 2024, called the Gaza Strip ‘an integral part of the territory that was occupied by Israel in 1967’ and found that ‘Israel's withdrawal from the Gaza Strip has not entirely released it of its obligations under the law of occupation. Israel's obligations have remained commensurate with the degree of its effective control over the Gaza Strip’ (paras. 88 and 94). Israel rejected the opinion."}
];

const CITY_NAMES = [
  {from:-1550, to:637,  name:"Gaza"},
  {from:637,   to:1100, name:"Ghazza"},
  {from:1100,  to:1187, name:"Gaza"},
  {from:1187,  to:1917, name:"Ghazza"},
  {from:1917,  to:2027, name:"Gaza · Ghazza"}
];

const MOUND = [34.4660, 31.5050];
const EXTENTS = [
  {cls:"town",   from:-3300, to:-2250, ring:oval(34.4047, 31.4758, 0.0012, 0.0009)},
  {cls:"walled", from:-2000, to:-1150, ring:oval(34.4043, 31.4677, 0.0019, 0.0013)},
  {cls:"walled", from:-1550, to:-63,   ring:oval(MOUND[0], MOUND[1], 0.0045, 0.0035)},
  {cls:"town",   from:-63,   to:637,   ring:oval(34.4640, 31.5050, 0.0080, 0.0060)},
  {cls:"town",   from:637,   to:1917,  ring:oval(MOUND[0], MOUND[1], 0.0060, 0.0045)},
  {cls:"town",   from:1917,  to:1948,  ring:oval(34.4630, 31.5055, 0.0090, 0.0070)},
  {cls:"town",   from:1948,  to:2023,  ring:[[34.4250,31.5450],[34.4750,31.5450],[34.4950,31.5150],[34.4850,31.4750],[34.4500,31.4700],[34.4200,31.5000],[34.4250,31.5450]]},
  {cls:"sprawl", from:2023,  to:2027,  ring:[[34.4250,31.5450],[34.4750,31.5450],[34.4950,31.5150],[34.4850,31.4750],[34.4500,31.4700],[34.4200,31.5000],[34.4250,31.5450]]}
];

const SITES = [
  {id:"sakan", at:[34.4047,31.4758], side:"right", phases:[
    {from:-3300, to:-2250, name:"Tell es-Sakan", state:"active", blurb:"An Egyptian post, then a Canaanite town."},
    {from:-2250, to:2027, name:"Tell es-Sakan (ruin)", state:"ruin", blurb:"Abandoned around 2250 BCE.", basis:"de Miroschedji and Sadeq (2005), from the excavated sequence."}
  ]},
  {id:"ajjul", at:[34.4043,31.4677], side:"left", phases:[
    {from:-2000, to:-1150, name:"Tell el-Ajjul", state:"active", blurb:"A large walled town at the mouth of the Wadi Gaza."},
    {from:-1150, to:2027, name:"Tell el-Ajjul (ruin)", state:"ruin", blurb:"The town is abandoned by the end of the Late Bronze Age.", basis:"W. M. F. Petrie, Ancient Gaza I–IV (1931–1934); dating to check."}
  ]},
  {id:"gaza", at:MOUND, side:"right", phases:[
    {from:-1550, to:-1150, name:"Gaza (the mound)", state:"active", blurb:"Egypt's base on the road into Canaan, on its mound under today's Old City."},
    {from:-1150, to:-539, name:"Gaza (the mound)", state:"active", blurb:"The Philistine city on its mound, under today's Old City."},
    {from:-539, to:-332, name:"Gaza (the mound)", state:"active", blurb:"The trading city on its mound, under today's Old City."},
    {from:-332,  to:-63,  name:"Gaza", state:"active", blurb:"The walled city on its mound."},
    {from:-63,   to:324,  name:"Gaza", state:"active", blurb:"The city on and around the mound."},
    {from:324,   to:637,  name:"Gaza", state:"active", blurb:"The Christian city on and around the mound."},
    {from:637,   to:1100, name:"Ghazza", state:"active", blurb:"The town on the old mound."},
    {from:1100,  to:1260, name:"Gaza", state:"active", blurb:"The town on the old mound."},
    {from:1260,  to:1516, name:"Ghazza", state:"active", blurb:"The town on the old mound."},
    {from:1516,  to:1917, name:"Ghazza", state:"active", blurb:"The town on the old mound."},
    {from:1917,  to:1929, exactTo:true, name:"Gaza (old town)", state:"active", blurb:"The town on the old mound."},
    {from:1929,  to:1930, exact:true, name:"Gaza (old town)", state:"active", blurb:"The town on the old mound. Its Jewish community leaves on 25 August 1929."},
    {from:1930,  to:1948, exactTo:true, name:"Gaza (old town)", state:"active", blurb:"The town on the old mound."},
    {from:1948,  to:1967, name:"Old City of Gaza", state:"active", blurb:"The historic core of Gaza City."},
    {from:1967,  to:1994, name:"Old City of Gaza", state:"active", blurb:"The historic core of Gaza City."},
    {from:1994,  to:2027, exactFrom:true, name:"Old City of Gaza", state:"active", blurb:"The historic core of Gaza City."}
  ]},
  {id:"mosque", at:[34.46447,31.50420], side:"left", phases:[
    {from:1150, to:1187, name:"Crusader church", state:"active", blurb:"The church of the Frankish city."},
    {from:1187, to:2023, name:"Great Mosque (al-ʿUmarī)", state:"active", blurb:"The church, rebuilt as the city's main mosque.", basis:"The building itself; D. Pringle, The Churches of the Crusader Kingdom of Jerusalem, vol. 1 (1993)."},
    {from:2023, to:2027, name:"Great Mosque (damaged)", state:"ruin", blurb:"Heavily damaged in an Israeli strike in December 2023.", basis:"News reports and heritage surveys, December 2023 (a UNESCO or other survey to cite)."}
  ]},
  {id:"maiumas", at:[34.4332,31.5308], side:"left", phases:[
    {from:-63, to:637, name:"Maiumas (Gaza's port)", state:"active", blurb:"Gaza's harbour town on the coast; made a separate city, Constantia, under Constantine. Position on the map is approximate.", basis:"Sozomen, Church History 5.3 (to check); Arrian 2.26.1 puts Gaza about 20 stades from the sea. Position: Pleiades 687903 (DARMC point)."}
  ]}
];

const NAMES = [
  {form:"Gḏt (Gaza)", lang:"Egyptian", when:"c. 1457 BCE",
   anchor:"Annals of Thutmose III, Karnak: ‘the city, “the possession of the ruler,” Gaza (G-ḏ-tw)’ (Breasted, Ancient Records of Egypt II, §417)."},
  {form:"Azzati", lang:"Akkadian", when:"14th c. BCE",
   quote:"ka2-gal iri az-za-ti", trans:"the gate of the city of Azzati", where:"Amarna letter EA 296, reverse line 14 (CDLI P270942)"},
  {form:"עַזָּה ʿAzzah", lang:"Hebrew", when:"Biblical", rtl:"he",
   quote:"וְשִׁלַּחְתִּי אֵשׁ בְּחוֹמַת עַזָּה", trans:"I will send a fire on the wall of Gaza", where:"Amos 1:7",
   note:"Hebrew writes the first sound with ʿayin. It stood for an older gh-sound, which Greek wrote with gamma and Arabic keeps."},
  {form:"Ḫazzat", lang:"Akkadian (Assyrian)", when:"8th c. BCE",
   quote:"URU.ḫa-za-at-a-a", trans:"of the city Gaza", where:"Tiglath-pileser III 47, reverse 12′ (RINAP 1)"},
  {form:"Κάδυτις Kadytis", lang:"Greek", when:"5th c. BCE",
   anchor:"Herodotus 2.159 and 3.5 (wording to transcribe).", note:"Usually taken to be Gaza; the identification is debated."},
  {form:"Γάζα Gaza", lang:"Greek", when:"4th c. BCE on",
   quote:"μεγάλη δὲ πόλις ἡ Γάζα ἦν", trans:"Gaza was a large city", where:"Arrian, Anabasis 2.26.1"},
  {form:"Constantia (the port)", lang:"Greek / Latin", when:"4th c. CE",
   anchor:"Sozomen, Church History 5.3 (to transcribe).", note:"A name given to the harbour town Maiumas, not to Gaza itself."},
  {form:"غزة Ghazza", lang:"Arabic", when:"7th c. CE to today", rtl:"ar",
   quote:"ثم سرنا حتى وصلنا إلى مدينة غزة", trans:"Then we travelled until we reached the city of Gaza", where:"Ibn Baṭṭūṭa (1326)",
   note:"Also ‘Ghazzat Hāshim’, after Hāshim ibn ʿAbd Manāf, the Prophet's great-grandfather, buried there by tradition (al-Muqaddasī, 985). Source for the epithet itself still to find."},
  {form:"עזה ʿAza", lang:"Hebrew (modern)", when:"20th c. to today", rtl:"he",
   anchor:"Modern Hebrew usage (source to cite)."}
];
const NAME_MORE = [
  "M. A. Meyer, History of the City of Gaza (1907), pp. 3–4: the spellings of the name in Egyptian, Assyrian, Amarna Akkadian, Hebrew, Greek and Arabic.",
  "Eusebius, Onomasticon (ed. de Lagarde), as cited by Meyer."
];
const NAME_ALT = "The meaning is uncertain. A tradition reported by Eusebius links the name to Hebrew ʿaz, ‘strong’ (Meyer, p. 4); others doubt it, since the original first sound was gh-, not ʿayin.";

ATLAS.addCity({
  id: "gaza", name: "Gaza", title: "Gaza through time",
  tri: [{t:"עזה", lang:"he"}, {t:"غزة", lang:"ar"}, {t:"Gaza"}],
  center: [34.4380, 31.5040], zoom: 12.6, start: 5.5,
  labelAt: [34.4600, 31.5110], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Gaza · ʿAzzah · Ghazza"
});
})();
