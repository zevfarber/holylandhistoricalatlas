// Jaffa: city data for the shared beta atlas map. Started 8 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the town existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" or "to transcribe" have not been seen in the original yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Middle Bronze",   from:-2000, to:-1550, ruler:"Canaanite city-states", tint:"#d9b38c", note:"A fortified town on the sandstone hill above the shore. No text names it yet; the evidence is the excavated hill."},
  {name:"Late Bronze",     from:-1550, to:-1150, ruler:"Egypt (New Kingdom)", tint:"#e2b684", note:"Yapu: an Egyptian fortress and harbour on the hill, its gate later inscribed with the names of Ramesses II."},
  {name:"Iron Age",        from:-1150, to:-539,  ruler:"Philistine and local rulers; Ashkelon; then Assyria and Babylon", tint:"#cba3b3", note:"Joppa, a port town of the coast. In 701 BCE Sennacherib of Assyria takes it from Ṣidqa, king of Ashkelon."},
  {name:"Persian",         from:-539,  to:-332,  ruler:"Achaemenid Empire (granted to Sidon)", tint:"#b9c79c", note:"The Persian king gives Dor and Joppa to the king of Sidon: a Phoenician port on the Sharon coast."},
  {name:"Hellenistic",     from:-332,  to:-63,   ruler:"Ptolemies, Seleucids, then the Hasmoneans", tint:"#a7c4d2", note:"A Greek port town, fought over by kings; the Hasmonean Simon takes it as Judaea's harbour."},
  {name:"Roman",           from:-63,   to:67,     ruler:"Rome (with Herod's kingdom in between)", tint:"#d8a898", note:"Joppa, a harbour town of Judaea. Peter stays here in the Acts of the Apostles; Vespasian's army destroys it in 67 CE."},
  {name:"67 CE",           from:67,    to:68,    exact:true, ruler:"Rome (the Jewish revolt)", tint:"#d6c2a0", note:"In the Jewish revolt Vespasian's troops take Joppa, which had become a base for rebel ships; many of its people are killed and the town is razed."},
  {name:"Roman",           from:68,    to:324,   ruler:"Rome", tint:"#d8a898", note:"Joppa is rebuilt as a small harbour town of the province."},
  {name:"Byzantine",       from:324,   to:637,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"A Christian port town and bishop's seat, shown to pilgrims as the port of Jonah's flight."},
  {name:"Early Islamic",   from:637,   to:1099,  ruler:"The caliphates", tint:"#a6cdb0", note:"Yāfā, the walled port of Ramla, the capital of the province of Filasṭīn."},
  {name:"1099",            from:1099,  to:1100,  exact:true, ruler:"The First Crusade", tint:"#d6c2a0", note:"As the First Crusade approaches, Jaffa's people abandon the town; the crusaders find it deserted."},
  {name:"Crusader–Ayyubid",from:1100,  to:1268, exactTo:true, ruler:"Kingdom of Jerusalem (County of Jaffa), with Ayyubid interludes", tint:"#e5c686", note:"Rebuilt as their landing port for Jerusalem, taken and retaken; Richard I and Saladin make their peace here in 1192."},
  {name:"1268",            from:1268,  to:1269,  exact:true, ruler:"The Mamluk sultan Baybars", tint:"#d6c2a0", note:"Baybars takes Jaffa from the Franks in March 1268; its Frankish defenders and people leave for Acre, and he pulls down the citadel."},
  {name:"Mamluk",          from:1269,  to:1516, ruler:"Mamluk Sultanate", tint:"#cdb8a2", note:"Baybars takes Jaffa from the Franks in March 1268 and pulls down its citadel. The town shrinks to a ruin where pilgrims land."},
  {name:"Ottoman",         from:1516,  to:1917,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"Rebuilt from the 17th century; the port of Jerusalem for pilgrims and of Palestine's orange trade. The walls come down in the 1880s and the town spreads."},
  {name:"1917",            from:1917,  to:1918,  exact:true, ruler:"The Ottoman Empire, then British military rule", tint:"#d6c2a0", note:"In April 1917, with the British front near Gaza, the Ottoman authorities order the people of Jaffa and Tel Aviv out of their homes; the Jews are expelled, and hundreds die in exile in Galilee and elsewhere. British forces occupy the town in November 1917."},
  {name:"British",         from:1918,  to:1936,  ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Occupied by British forces in November 1917; the largest Arab town of Mandatory Palestine, with Tel Aviv growing on its north."},
  {name:"1936",            from:1936,  to:1937,  exact:true, ruler:"British Mandate", tint:"#d6c2a0", note:"During the Arab revolt, British forces blow up a broad swath of houses through the old city of Jaffa to open roads for troops, leaving thousands homeless. How it is told differs."},
  {name:"British",         from:1937,  to:1948,  exactTo:true, ruler:"British Mandate", tint:"#d8b4b4", note:"The largest Arab town of Mandatory Palestine, with Tel Aviv on its north."},
  {name:"1948",            from:1948,  to:1949,  exact:true, ruler:"British Mandate, then the State of Israel", tint:"#d6c2a0", note:"Jewish forces attack Jaffa in late April and May 1948; most of its Arab people flee or are driven out. How it happened is told differently."},
  {name:"Israel",          from:1949,  to:2026, ruler:"State of Israel", tint:"#b4c6e0", note:"A few thousand Arabs remain, gathered in the ʿAjami quarter; Jewish immigrants settle in the empty houses. Since 1950 part of the city of Tel Aviv–Yafo."}
];

const PERIOD_ANCHORS = [
  null,
  {site:"tel", status:"draft",
   claim:"In the Late Bronze Age Jaffa (Yapu) was an Egyptian stronghold. Around 1350 BCE Yaḫtiru, a local ruler serving Egypt, writes to Pharaoh that he is guarding the city gates of Gaza and of Yapu.",
   quote:"a-na-ku a-na-ṣa-ru / ka₂-gal iri az-za-ti u₃ ka₂-gal / iri ia-pu",
   trans:"I am guarding the city gate of Gaza and the city gate of Yapu", transNote:"literal translation. Moran's English of the passage (lines 30–35): ‘May the king, my lord, inquire of his commissioner whether I guard the city gate of Azzatu and the city gate of Yapu’ (W. L. Moran, The Amarna Letters (1992), p. 339)",
   where:"Amarna letter EA 296, reverse lines 13–15 (CDLI P270942; Moran numbers the Yapu line 33). Clay tablet found at el-Amarna, Egypt; British Museum, BM 29840. The sender's name, Yaḫtiru, is on obverse line 4.",
   also:[{photo:{src:FP+"Yafo-museum-4063.jpg?width=960", caption:"A stone from the Ramesses II gate of the Egyptian fortress, in the Jaffa museum.", credit:"Bukvoed, CC BY 3.0", href:C+"Yafo-museum-4063.jpg"},
     quote:"[Right jamb:] Horus-Falcon, Strong Bull, beloved of Maat; Son of Re, Lord of Crowns, Ramesses II.",
     transNote:"English of K. A. Kitchen, Ramesside Inscriptions Translated II (1996), p. 229, as quoted by A. A. Burke (2011); the hieroglyphic text (KRI II) is still to check",
     where:"Door jambs of the gate of the Egyptian fortress on the hill, found by J. Kaplan in Area A in 1956 and 1958. The gate on the site today is a 1990s re-creation."}],
   more:["The excavators date the earliest Egyptian garrison to ‘ca. 1460 to 1400 B.C.E.’, and give ‘ca. 1125 B.C.E.’ as a terminus post quem for the end of Egyptian rule (A. A. Burke et al., ‘Excavations of the New Kingdom Fortress in Jaffa, 2011–2014’, American Journal of Archaeology 121 (2017), pp. 85–133, at pp. 85, 93).", "Other Amarna letters name Yapu: EA 294 (‘ur-ra-di i-na iri ia-pu’, I serve in Yapu) and EA 365, from Biridiya of Megiddo (‘isz-tu iri ia-pu’), which Moran takes as a different town near Megiddo. EA 138 (Rib-Hadda) names a Yapu that Moran leaves open (see Who says what).", "Thutmose III's list of conquered Canaanite towns at Karnak names Joppa as no. 62 (J. Simons, Handbooks for the Study of Egyptian Topographical Lists, 1937, p. 117; ANET p. 242; the Egyptian spelling, conventionally Y-p-w, is to check).", "‘The Taking of Joppa’ (Papyrus Harris 500, verso; ANET pp. 22–23) is a later Egyptian tale of the general Djehuty capturing the town for Thutmose III by hiding soldiers in baskets: a story, not a record."],
   contested:true,
   alt:"Who says what. Yapu = Jaffa rests on the name and on the Egyptian fortress excavated on the hill. W. L. Moran's index (The Amarna Letters, 1992, p. 392) splits the Amarna ‘Yapu’ three ways: ‘1. Biblical Joppa, 294:20; 296:33; 2. Town near Magidda, 365:26; 3. A third town or the same as biblical Joppa, 138:6, 85’; so for him this letter's Yapu is Jaffa; A. A. Burke (2011, p. 69) argues against this. Yaḫtiru's own seat is disputed (Ashdod, Gezer or Timnah are proposed)."},
  {site:"tel", status:"draft",
   claim:"In the Iron Age Jaffa was a port town of the southern coast. In 701 BCE the Assyrian king Sennacherib took it, with nearby towns, from Ṣidqa, king of Ashkelon.",
   quote:"URU.É-da-gan-na URU.ia-pu-u URU.ba-na-a-a-bar-qa URU.a-zu-ru URU.MEŠ ša mṣi-id-qa-a",
   trans:"In the course of my campaign, I surrounded, conquered, (and) plundered the cities Bīt-Daganna, Joppa, Banayabarqa, (and) Azuru, the cities of Ṣidqâ that had not submitted to me quickly",
   transNote:"English of RINAP 3 (A. K. Grayson and J. Novotny, 2012)",
   where:"Sennacherib's annals, the Rassam cylinder (700 BCE), line 41 = RINAP 3, Sennacherib 4. Text: Oracc, RINAP (Q003478), read 8 Dec 2026. Clay cylinder found at Nineveh; British Museum.",
   also:[{quote:"וַיָּקָם יוֹנָה לִבְרֹחַ תַּרְשִׁישָׁה מִלִּפְנֵי יְהוָה וַיֵּרֶד יָפוֹ וַיִּמְצָא אֳנִיָּה בָּאָה תַרְשִׁישׁ", rtl:"he",
     trans:"But Jonah rose up to flee unto Tarshish from the presence of the LORD; and he went down to Joppa, and found a ship going to Tarshish", transNote:"Hebrew: Westminster Leningrad Codex (via Bible Hub) and Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917",
     where:"Jonah 1:3. The book is hard to date (6th–4th century BCE); it shows Jaffa known as the port for ships to Tarshish."}],
   more:["The same campaign on the Oriental Institute prism, col. II 69: ‘ᵃˡBît-Da-gan-na ᵃˡIa-ap-pu-ú’; Luckenbill's English: ‘In the course of my campaign, Beth-Dagon, Joppa, Banaibarka, Asuru, cities of Sidka, who had not speedily bowed in submission at my feet, I besieged, I conquered, I carried off their spoil’ (D. D. Luckenbill, The Annals of Sennacherib, OIP 2, 1924, p. 31).", "Joshua 19:46: ‘מוּל יָפוֹ’ (with the border over against Joppa). 2 Chronicles 2:15: ‘עַל־יָם יָפוֹ’ (by sea to Joppa). Ezra 3:7 spells it ‘יָפוֹא’ (to the sea, unto Joppa). Hebrew via Sefaria; English JPS 1917.", "The ‘Lion Temple’ on the hill, named after a lion's skull found on its floor: Kaplan dated it to Iron I: the temple lay in the upper of two strata above the Late Bronze buildings, which he equated with Tell Qasile Strata XI–X, and his figure caption calls it an ‘Iron I temple’ (Biblical Archaeologist 35, 1972, pp. 83–84); Burke and Lords (2010) call it ‘of probable Iron I date’."],
   alt:"Who ruled Jaffa between the end of Egyptian rule and Sennacherib is unclear: the Philistine coast, or Ashkelon, as the annals imply for 701 BCE. The Bible never counts Jaffa as an Israelite town."},
  {site:"tel", status:"draft",
   photo:{src:FP+"Sarcophagus_of_Eshmunazor_II%2C_inscription_(52524421856).jpg?width=960", caption:"The inscription on the lid of the sarcophagus of Eshmunazar II, king of Sidon (Louvre, AO 4806).", credit:"M. Suriano, CC0", href:C+"Sarcophagus_of_Eshmunazor_II%2C_inscription_(52524421856).jpg"},
   claim:"Under Persian rule Jaffa was granted to the Phoenician city of Sidon. The king of Sidon, Eshmunazar II, records on his coffin that ‘the lord of kings’, the Persian king, gave him Dor and Joppa.",
   quote:"את דאר ויפי ארצת דגן האדרת אש בשד שרן", rtl:"he",
   trans:"Dor and Joppa, the mighty lands of Dagon, which are in the Plain of Sharon", transNote:"Phoenician, written here in Hebrew letters; English of F. Rosenthal (ANET, p. 662)",
   where:"Sarcophagus of Eshmunazar II, line 19 (KAI 14 = CIS I 3; G. A. Cooke, North-Semitic Inscriptions, 1903, no. 5, p. 31). Found at Sidon, 19 January 1855; Louvre, AO 4806. Transliteration: ʾyt dʾr wypy ʾrṣt dgn hʾdrt ʾš bšd šrn.",
   more:["The lands were given ‘as a reward for the brilliant action I did’ and annexed ‘to belong to the Sidonians forever’ (lines 19–20, English as on Wikipedia; to check against ANET).", "Ezra 3:7: cedars brought ‘to the sea, unto Joppa’ for the second Temple (Hebrew ‘יָפוֹא’)."],
   alt:"Two readings of one word. dgn is read as the god Dagon (Rosenthal, ANET; J. C. L. Gibson, Textbook of Syrian Semitic Inscriptions III, no. 28: ‘the glorious lands of Dagan’) or as ‘corn’ (Cooke 1903, p. 32: ‘the glorious corn-lands which are in the field of Sharon’). The date is debated too: Cooke (1903, p. 38) put the king's death about 275 BCE, under a Ptolemy, a dating now abandoned; J. Elayi (Transeuphratène 32, 2006) puts Eshmunazar II about 539–525 BCE; Gibson has Artaxerxes I (465–424) as the giver; E. Lipiński dates the death about 466 (all to check). All place the gift in the Persian period."},
  {site:"harbour", status:"draft",
   claim:"In the Hellenistic period Jaffa was a Greek port town, fought over by the Seleucid kings and the Hasmoneans. Jonathan took it about 147 BCE; about 142 BCE Simon made it Judaea's harbour.",
   quote:"καὶ μετὰ πάσης τῆς δόξης αὐτοῦ ἔλαβεν τὴν Ἰόππην εἰς λιμένα, καὶ ἐποίησεν εἴσοδον ταῖς νήσοις τῆς θαλάσσης.",
   trans:"and with all his glory he took Joppa for a harbour, and made an entrance to the isles of the sea", transNote:"literal translation",
   where:"1 Maccabees 14:5. Greek: H. B. Swete, The Old Testament in Greek III (1905), p. 652; Rahlfs to check.",
   also:[{quote:"καὶ παρενέβαλεν ἐπὶ Ἰόππην, καὶ ἀπέκλεισαν αὐτὸν οἱ ἐκ τῆς πόλεως, ὅτι φρουρὰ Ἀπολλωνίου ἐν Ἰόππῃ … καὶ ἐκυρίευσεν Ἰωναθὰν Ἰόππης.",
     trans:"He encamped against Joppa; the people of the city shut him out, because a garrison of Apollonius was in Joppa … and Jonathan became master of Joppa", transNote:"literal translation",
     where:"1 Maccabees 10:75–76. Greek: Swete III, pp. 637–638."}],
   more:["2 Maccabees 12:3–7: the people of Joppa drown ‘not less than two hundred’ Jews of the town, and Judas ‘τὸν μὲν λιμένα νύκτωρ ἐνέπρησεν καὶ τὰ σκάφη κατέφλεξεν’ (set fire to the harbour by night and burned the boats) (Swete III, p. 695; the scan's text is to check against the page image).", "Ptolemaic coins struck at Joppa: to research."],
   alt:"1 and 2 Maccabees are Hasmonean histories and side with the Hasmoneans; the events they give for Joppa are accepted by most historians, their tone is not neutral."},
  {site:"tel", status:"draft",
   claim:"Under Rome Jaffa (Joppa) was a harbour town of Judaea. The Acts of the Apostles, written in the late 1st century, sets Peter's stay there; in 67 CE, in the Jewish revolt, Vespasian's troops took the town and razed it.",
   quote:"Ἐν Ἰόππῃ δέ τις ἦν μαθήτρια ὀνόματι Ταβειθά, ἣ διερμηνευομένη λέγεται Δορκάς",
   trans:"Now there was at Joppa a certain disciple named Tabitha, which by interpretation is called Dorcas",
   role:"tradition", where:"Acts 9:36. Greek: Westcott and Hort (1885), via the Perseus Digital Library (critical editions spell Ταβιθά); English: King James Version.",
   also:[{quote:"Ῥωμαῖοι δὲ λαβόντες ἀμαχητὶ τὴν πόλιν κατασκάπτουσιν",
     trans:"the Romans took the city without a fight and razed it", transNote:"literal translation",
     where:"Josephus, Jewish War 3.427 (written in the 70s CE), Greek ed. B. Niese, via Perseus. The rebels had rebuilt Joppa as a base after Cestius laid it waste in 66 CE (3.414; 2.507–509)."}],
   more:["Josephus, Jewish War 3.419: ‘Ἀλιμένου δ᾽ οὔσης φύσει τῆς Ἰόππης’ (Joppa being by nature harbourless); 3.420: the marks of Andromeda's chains ‘still shown’; 3.429: Vespasian ‘στρατόπεδόν τε ἐπὶ τῆς ἀκροπόλεως ἐγείρει’ (built a camp on the acropolis).", "Pliny the Elder, Natural History 5.69: ‘Iope Phoenicum, antiquior terrarum inundatione, ut ferunt, insidet collem, praeiacente saxo, in quo vinculorum Andromedae vestigia ostendit’ (Joppa of the Phoenicians, older, they say, than the Flood, sits on a hill with a rock in front, on which it shows the marks of Andromeda's chains).", "Acts 10:5–6: Peter lodges at Joppa ‘with one Simon a tanner, whose house is by the sea side’ (KJV; Greek to quote)."],
   alt:"Acts is a religious text written decades after the events it tells; what it anchors is that Joppa was a known town of Judaea in the 1st century. Josephus's figures (8,400 dead in 66 CE, 4,200 in the storm of 67) are his own and may be inflated, as ancient numbers often are."},
  null, // 67 CE (removal), anchors from Grok (jaffa-2)
  null, // Roman 68–324
  {site:"tel", status:"draft",
   claim:"In the Byzantine period Jaffa was a Christian town and bishop's seat on the coast. About 385 the Roman lady Paula passed it on her pilgrimage, and Jerome tells of it as the port of Jonah's flight.",
   quote:"Ioppen quoque, fugientis portum Ionae et — ut aliquid perstringam de fabulis poetarum — religatae ad saxum Andromedae spectatricem",
   trans:"Joppa too, the harbour of the fleeing Jonah, and — to touch briefly on the poets' fables — the onlooker at Andromeda bound to the rock", transNote:"literal translation",
   where:"Jerome, Letter 108 (the epitaph of Paula, written 404 CE), section 8. Latin: ed. I. Hilberg, CSEL 55 (1912), p. 314, lines 3–5.",
   more:["W. H. Fremantle's English (Nicene and Post-Nicene Fathers, 1893) reads ‘Joppa too is hard by, the port of Jonah's flight; which also … saw Andromeda bound to the rock’, which loosens the Latin.", "Bishops of Joppa: Fidus at the Synod of Diospolis (415) and the Council of Ephesus (431); Elias at the Jerusalem synods of 518 and 536 (ACO III, ed. Schwartz, 1940, p. 80 no. 23 and p. 188 no. 8). Primary wording to check (M. Le Quien, Oriens Christianus III, 1740, cols. 625–630).", "The Madaba mosaic map (6th century) does not show Joppa in its surviving part; the town lay in the lost northern section."],
   alt:"Jerome writes about a journey twenty years earlier, and as a eulogy; it anchors that Joppa was known and visited, not its size."},
  {site:"tel", status:"draft",
   claim:"Yāfā was taken in the Arab conquest of the 630s, by ʿAmr ibn al-ʿĀṣ or by Muʿāwiya. Under the caliphates it was the walled port of Ramla, the capital of the province of Filasṭīn; in 985 the Jerusalem geographer al-Muqaddasī describes it.",
   quote:"ويافه على البحر صغيرة الّا انها خزانة فلسطين وفرضة الرملة عليها حصن منيع بابواب محدّدة وباب البحر كلّه حديد", rtl:"ar",
   trans:"Yāfah, on the sea, is small, but it is the storehouse of Palestine and the port of al-Ramla. It has an impregnable fortress with iron-plated gates; the sea gate is all iron", transNote:"literal translation",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE), ed. M. J. de Goeje, BGA III (1877), p. 174, lines 9–11.",
   also:[{quote:"وفتح يافا ويقال فتحها معاوية", rtl:"ar",
     trans:"He then conquered Yafa [Jaffa] which according to others was conquered by Mu'awiyah", transNote:"English of P. K. Hitti, The Origins of the Islamic State (1916), p. 213",
     where:"al-Balādhurī, Futūḥ al-buldān (9th century), of ʿAmr ibn al-ʿĀṣ. Arabic: ed. Beirut (Hilāl, 1988), p. 140, via OpenITI."}],
   more:["The passage goes on: ‘والجامع مشرف على البحر نزه وميناها جيّد’ (the mosque overlooks the sea and is pleasant, and its harbour is good).", "G. Le Strange's English (Palestine under the Moslems, 1890, p. 550): ‘Yafah, lying on the sea, is but a small town, although the emporium of Palestine and the port of Ar Ramlah’. ‘Emporium’ renders خزانة, storehouse."],
   alt:"Al-Balādhurī wrote two centuries after the conquest and gives two versions of who took Jaffa; neither is dated to the year."},
  null, // 1099 (flight)
  {site:"tel", status:"draft",
   claim:"When the First Crusade arrived in 1099, Jaffa had been abandoned by its people; the crusaders held its citadel and Godfrey began to rebuild it. It became the Franks' landing port for Jerusalem and the seat of the County of Jaffa. Saladin took it in 1187; Richard I won it back, and in the peace of 2 September 1192 Saladin left it to the Christians.",
   quote:"Concessit etiam Salahadinus ut Joppe restauraretur Christicolis libere et quiete inhabitanda, cum universa regione vicina, locis maritimis et montanis.",
   trans:"Saladin also granted that Joppa be restored to the Christians, to be lived in freely and quietly, with all the neighbouring region, the coastal and the hill places", transNote:"literal translation",
   where:"Itinerarium Peregrinorum et Gesta Regis Ricardi VI.27, ed. W. Stubbs (Rolls Series 38.1, 1864), p. 429.",
   also:[{quote:"وكتبت المواضعة وذكر فيها شروط الصلح ثلاث سنين من تاريخها وهو الأربعاء الثاني والعشرين من شعبان سنة ثمانية وثمانين وخمسمائة", rtl:"ar",
     trans:"the agreement was written, with the terms of the peace, for three years from its date, which is Wednesday 22 Shaʿbān 588 (2 September 1192)", transNote:"literal translation",
     where:"Bahāʾ al-Dīn Ibn Shaddād, al-Nawādir al-sulṭāniyya, ed. al-Shayyāl (Cairo, 1964), pp. 232–233 (pages from OpenITI, to check against the print). Earlier on the page: ‘فذكروا يافا وأعمالها’ (they named Jaffa and its districts)."},
    {quote:"Erat autem Joppe per idem tempus versa in solitudinem et habitatoribus vacua; … nostri vero nonnisi arcem tantum conservabant.",
     trans:"At that time Joppa had become a waste, empty of inhabitants; … our people held only the citadel", transNote:"literal translation",
     where:"William of Tyre, Chronicon VIII.9 (written in the 1170s–80s, of the year 1099), via the Latin Library."}],
   more:["Ekkehard of Aura, Hierosolymita XIX.1: Godfrey ‘cepit Ioppen diu destructam portumque ibi iam diu desolatum renovare’ (began to restore Joppa, long destroyed, and its harbour, long deserted) (quoted in Fulcher of Chartres, Historia, ed. H. Hagenmeyer, 1913, p. 368 n.).", "Joinville, Life of Saint Louis §561, on Louis IX's walls (1252): ‘il ferma le bourc dès l'une des mers jusques à l'autre, là où il ot bien vint quatre tours’ (he walled the town from one sea to the other, with a good twenty-four towers) (ed. N. de Wailly, 1874; page to check).", "Frederick II made a new treaty at Jaffa in 1229 (to anchor)."],
   alt:""},
  null, // 1268 (removal)
  {site:"tel", status:"draft",
   claim:"The Mamluk sultan Baybars took Jaffa from the Franks on 20 Jumādā II 666 (about 7 March 1268) and pulled down its citadel. Under the Mamluks it was a small town at the old anchorage, and by the 15th century a ruin where pilgrims landed.",
   quote:"وركب السلطان في العشرين من جمادى الآخرة، وساق إليها، وما أحس أهلها إلا والعساكر قد أطافت بها … ثم زحفوا على القلعة، فسلمها أهلها في اليوم المذكور", rtl:"ar",
   trans:"The sultan rode out on 20 Jumādā II and drove on it; its people knew nothing until the troops had surrounded it … then they advanced on the citadel, and its people surrendered it that same day", transNote:"literal translation",
   where:"Ibn ʿAbd al-Ẓāhir (Baybars' secretary), al-Rawḍ al-zāhir fī sīrat al-Malik al-Ẓāhir, ed. ʿA. al-Khuwayṭir (Riyadh, 1976), p. 293 (via OpenITI). 20 Jumādā II 666 = 7 March 1268 (± 1 day).",
   also:[{quote:"ومدينة يافا بلدة صغيرة كثيرة الرخاء ساحلية من الفرض المشهورة ومدينة يافا كانت حصنا كبيرا", rtl:"ar",
     trans:"Yāfā is a small town of great abundance, on the coast, one of the well-known ports. The city of Yāfā was a great fortress", transNote:"literal translation",
     where:"Abū al-Fidāʾ, Taqwīm al-buldān (1321), ed. Reinaud and de Slane (Paris, 1840), p. 239. Note the past tense: ‘was’ a fortress."}],
   more:["Ibn ʿAbd al-Ẓāhir goes on: ‘وشرع في هدم القلعة فهدمت جميعها’ (he set about demolishing the citadel, and all of it was demolished); its timber and marble were sent to Baybars' mosque in Cairo.", "al-Maqrīzī, al-Sulūk, agrees: the sultan left Cairo on 3 Jumādā II and on the 20th rode from al-ʿAujāʾ to Jaffa ‘وحاصرها حتى ملكها من يومه’ (and besieged it until he took it that same day) (page to cite).", "Baybars' own inscription on the conquest: found at the White Mosque in Ramla (V. Guérin; Survey of Western Palestine, Memoirs II, pp. 271–272), now over the westernmost door in the north wall of the prayer hall of the Great Mosque of Ramla. Published in RCEA XII, no. 4588, and by J. Cytryn-Silverman, Jerusalem Studies in Arabic and Islam 35 (2008), pp. 387–388. Its Arabic text is still to read, and no confirmed photo has been found.", "Bertrandon de la Broquière (1432): ‘Jaffe est une montaignete où jadiz fut une ville des Crestiens, … et est toute destruicte sans y avoir habitation nulle, senon caves où les pèlerins se boutent pour les chaleurs du soleil’ (Jaffa is a little hill where there was once a city of the Christians … wholly destroyed, with no dwelling at all, except caves where pilgrims shelter from the sun) (Voyage d'outremer, ed. C. Schefer, 1892, pp. 8–9)."],
   contested:true,
   alt:"A date to settle. As translated by Cytryn-Silverman (2008, p. 388), the Ramla inscription says Baybars left Egypt ‘on the tenth of the month of Rajab’ and took Jaffa at the third hour of the day he arrived. The chronicles (Ibn ʿAbd al-Ẓāhir, al-Maqrīzī) have him leave on 3 Jumādā II and take Jaffa on 20 Jumādā II, a month earlier. A misreading, a telescoped account (Rajab is the month of the next siege, at Shaqīf), or the bracketed date referring to the building work are possible; the RCEA text is to check. The map follows the chronicles."},
  {site:"tel", status:"draft",
   photo:{src:FP+"From_the_sea%2C_Jaffa%2C_Holy_Land%2C_(i.e._Israel)-LCCN2002724990.jpg?width=960", caption:"‘From the sea, Jaffa, Holy Land.’ Photochrom print, c. 1890–1900 (date to check).", credit:"Detroit Publishing Co., Library of Congress (LCCN 2002724990), public domain (to check)", href:C+"From_the_sea%2C_Jaffa%2C_Holy_Land%2C_(i.e._Israel)-LCCN2002724990.jpg"},
   claim:"Under Ottoman rule, from 1516, Jaffa revived from the 17th century as the port of Jerusalem and of the orange trade. Napoleon stormed it in March 1799. By the 1890s the town on its hill faced the sea, its walls taken down.",
   where:"Photochrom print, Detroit Publishing Company; Library of Congress, Photochrom Prints collection.",
   also:[{quote:"Le 17 ventôse, l'armée a pris d'assaut la ville de Jaffa, après quatre jours de tranchée ouverte; plus de 4,000 hommes de troupes de Djezzar-Pacha ont été passés au fil de l'épée.",
     trans:"On 17 ventôse the army took Jaffa by storm after four days of open trench; more than 4,000 of Djezzar Pasha's troops were put to the sword", transNote:"literal translation",
     where:"Bonaparte, order of the day, Jaffa, 19 ventôse year VII (9 March 1799): Correspondance de Napoléon Iᵉʳ V (1860), no. 4012, p. 348. (17 ventôse = 7 March 1799.)"}],
   more:["The same day Bonaparte ordered Berthier to take ‘tous les canonniers et autres Turcs, pris les armes à la main à Jaffa, au bord de la mer, et de les faire fusiller’ (all the gunners and other Turks taken arms in hand at Jaffa, to the seashore, and have them shot) (no. 4013, p. 348); to Kléber: ‘près de 2,000 ont été fusillés entre hier et aujourd'hui’ (nearly 2,000 were shot between yesterday and today) (no. 4019, p. 351).", "The Ottoman tax register of 1596 lists Jaffa with 15 households, all Muslim (W.-D. Hütteroth and K. Abdulfattah, Historical Geography of Palestine, 1977; entry not yet seen).", "The clock tower on the square (1900–1903) bears the tughra, the monogram, of Sultan Abdülhamid II; see the clock tower spot. The dated Ottoman inscription under a tughra is on the nearby Kishle (barracks), 1885–88 (reading to check)."],
   alt:"An Ottoman document for Ottoman rule (the 1596 register entry, or the Kishle inscription) is still to add; the photograph shows the town, and Napoleon's order shows a French conquest, not who ruled it before and after."},
  null, // 1917 (expulsion)
  {site:"tel", status:"draft",
   claim:"British forces occupied Jaffa on 16 November 1917, during the advance on Jerusalem; Britain then ruled it, under the League of Nations Mandate from the 1920s. In 1922 Jaffa proper had 32,524 people, most of them Muslim.",
   quote:"Jaffa was occupied without opposition on the evening of the 16th.", transNote:"original English",
   where:"General Allenby's despatch, Supplement to the London Gazette, 25 January 1918, no. 30492, p. 1192. The 16th is 16 November 1917.",
   more:["Census of 1922 (J. B. Barron), Table VII: Jaffa proper 32,524 (Muslims 20,621; Jews 5,087; Christians 6,808; Samaritans 8), beside Tel Aviv 15,185. Table III's municipal total of 47,709 includes Tel Aviv.", "Census of 1931 (E. Mills), p. 13: Jaffa 51,866 (Muslims 35,506; Jews 7,209; Christians 9,132; others 19); Tel Aviv was by then a separate town.", "The Jaffa riots of May 1921 and the Haycraft Commission's report on them (to anchor; the report's view of the causes is itself contested)."],
   alt:"1917 marks the British military occupation. Civil government began in 1920, and the Mandate formally took effect in 1923."},
  null, // 1936 (demolition)
  null, // British 1937–1948
  {site:"tel", status:"draft", contested:true,
   claim:"In late April and May 1948 Jewish forces attacked Jaffa and most of its Arab people fled or were driven out; on 13 May 1948 the town's Emergency Council signed an agreement with the Haganah. In 1950 Jaffa was joined to Tel Aviv as Tel Aviv–Yafo.",
   quote:"it finally culminated in the agreement dated 13th of May, 1948 between the Jaffa Emergency Council and the Haganah, copy of which is already in your possession. This agreement you will observe, and it cannot be stressed too strongly, reserves in specific terms the right of every inhabitant of Jaffa to return to his town.", transNote:"original English",
   where:"Memorandum of the Jaffa and District Inhabitants Committee to the UN Conciliation Commission for Palestine, 9 May 1949, signed by its secretary, Edward N. Beirouti: UN document A/AC.25/Org/15 (UNISPAL). It is the Palestinian committee's own reading of the agreement.",
   more:["The memorandum adds that ‘the Jewish occupation of the town and any action taken therein was to be of a temporary nature’, and annexes the declaration of Jaffa as an ‘undefended town’ on 9 May 1948.", "The text of the 13 May agreement itself has not been found (IDF and Defense Establishment Archives or the Haganah Archives, to check). Its clause 8, as quoted by A. LeBor (City of Oranges, 2006; secondary): ‘any male Arab who left Jaffa and who wishes to return to Jaffa may apply for a permit to do so … provided that the Commander of the Haganah is convinced that applicants will not, at any time, constitute a threat to peace and security’.", "Before 1948: Village Statistics 1945 gives Jaffa (urban) 66,310 Arabs and 28,000 Jews (as reprinted by S. Hadawi, 1970, p. 52; original edition to check). The number of Arabs who remained after May 1948 (often given as 3,000–4,000) is still to anchor.", "The union with Tel Aviv: the Jaffa municipality was abolished and the city named Tel Aviv–Yafo in 1950 (dates differ between sources: April, June or August 1950; to anchor from the Official Gazette)."],
   alt:"Every step here is told differently, and the two readings of the agreement are not reconciled: the memorandum reads it as a guaranteed right of return and a temporary occupation; clause 8 as LeBor quotes it makes return a matter of permits at the Haganah commander's discretion. On why the people left: Palestinian accounts (W. Khalidi, ‘Plan Dalet’, Journal of Palestine Studies, 1988; testimonies in LeBor 2006; the 1949 memorandum) see the exodus as the planned outcome of Zionist military operations and expulsion, part of the Nakba (the catastrophe). Irgun accounts (M. Begin, The Revolt) credit the Irgun's late-April assault with the city's collapse and flight. B. Morris (The Birth of the Palestinian Refugee Problem Revisited, 2004) describes mass flight under the Irgun assault and the Haganah's Operation Ḥametz, together with the departure of local leaders and the British. Israelis call 1948 the War of Independence. Page numbers for all of these are still to cite."},
  null // Israel 1949–2026
];

const HILL = [34.7522, 32.0546];   // Tel Yafo, the old-town hill (Ramesses Gate garden and Kedumim Square)
const SITES = [
  {id:"tel", at:HILL, side:"left", phases:[
    {from:-2000, to:-1550, name:"Jaffa hill (name unknown)", state:"active", blurb:"A fortified Canaanite town on the hill above the shore.", basis:"Excavations: ‘an earthen rampart of likely Middle Bronze Age date was identified on the northern side of Jaffa in Area D’ (A. A. Burke et al., American Journal of Archaeology 121, 2017, p. 92); A. A. Burke (2011) dates it to late MB IIA, with Hyksos scarabs from J. Kaplan's digs. Kaplan's own MB rampart in Area A ‘could not be corroborated’ (Burke et al. 2017, p. 92). No text names Jaffa before 1550 BCE; that it was already called Yapu is an inference. No open-licence plan or photo yet."},
    {from:-1550, to:-1150, name:"Yapu", state:"active", blurb:"An Egyptian fortress on the hill, with its gate."},
    {from:-1150, to:-539,  name:"Joppa (Yafo)", state:"active", blurb:"A port town of the coast."},
    {from:-539,  to:-332,  name:"Joppa", state:"active", blurb:"A Phoenician port of the Sidonians."},
    {from:-332,  to:-63,   name:"Ioppē", state:"active", blurb:"A Greek port town on the hill.", basis:"The town above the harbour (see the harbour card); Hellenistic remains on the hill (to cite)."},
    {from:-63,   to:324,   name:"Ioppē (Joppa)", state:"active", blurb:"A harbour town of Judaea."},
    {from:324,   to:637,   name:"Ioppē", state:"active", blurb:"A Christian port town and bishop's seat."},
    {from:637,   to:1099,  name:"Yāfā", state:"active", blurb:"The walled port of Ramla."},
    {from:1099,  to:1268, exactFrom:true, exactTo:true, name:"Jaffa (Japhe)", state:"active", blurb:"The crusaders' port town and county seat, walled."},
    {from:1268,  to:1516, exactFrom:true, name:"Yāfā", state:"active", blurb:"A small town at the anchorage, its citadel pulled down in 1268."},
    {from:1516,  to:1917,  name:"Yāfā", state:"active", blurb:"The old town on its hill above the port."},
    {from:1917,  to:1948,  name:"Jaffa (old city)", state:"active", blurb:"The old city at the heart of a large Arab town."},
    {from:1948,  to:2027, exactFrom:true, name:"Old Jaffa", state:"active", blurb:"The old city on the hill, part of Tel Aviv–Yafo since 1950."}
  ]},
  {id:"harbour", at:[34.7497, 32.0527], side:"left", phases:[
    {from:-332, to:-63,  name:"The harbour", state:"active", blurb:"The town's harbour, behind a line of rocks.", basis:"1 Maccabees 14:5 (see the Hellenistic card)."},
    {from:-63,  to:324,  name:"The harbour", state:"active", blurb:"A small, exposed harbour behind its rocks.", basis:"Josephus calls Joppa ‘by nature harbourless’ (Jewish War 3.419), an open roadstead behind rocks; see the Roman card."},
    {from:324,  to:637,  name:"The harbour", state:"active", blurb:"Shown as the port of Jonah's flight.", basis:"Jerome, Letter 108.8 (see the Byzantine card)."},
    {from:637,  to:1099, name:"The harbour", state:"active", blurb:"The port of Ramla.", basis:"al-Muqaddasī (985), see the Early Islamic card."},
    {from:1099, to:1268, exactFrom:true, exactTo:true, name:"The harbour", state:"active", blurb:"The pilgrims' landing place for Jerusalem.", basis:"The Genoese fleet lands ‘in portu Joppensi’ in 1099 (William of Tyre VIII.9); Godfrey restores the deserted harbour (Ekkehard)."},
    {from:1268, to:1516, exactFrom:true, name:"The anchorage", state:"active", blurb:"An open anchorage; pilgrims landed in boats.", basis:"Bertrandon de la Broquière (1432) lands at ‘un port qu'on nomme Jaffe’ (see the Mamluk card)."},
    {from:1516, to:1917, name:"The port", state:"active", blurb:"The port of Jerusalem and of the orange trade; ships anchored outside the rocks.", basis:"To anchor (Ottoman customs records or travellers)."},
    {from:1917, to:1948, name:"Jaffa port", state:"active", blurb:"The main port of Mandatory Palestine's south until Haifa's and Tel Aviv's grew.", basis:"To anchor."},
    {from:1948, to:2027, exactFrom:true, name:"Jaffa port", state:"active", blurb:"A fishing and leisure harbour.", basis:"The harbour itself."}
  ]},
  {id:"clock", at:[34.7561, 32.0550], side:"right", phases:[
    {from:1903, to:1917, name:"Clock tower", state:"active", blurb:"Built 1900–1903 for the 25th year of Sultan Abdülhamid II's reign.", basis:"The tower itself, with the tughra (monogram) of Abdülhamid II on each face (one original, restored in 2016, and three glass replicas). No dated Ottoman inscription is reported; the 1900–1903 dates come from secondary sources (to anchor)."},
    {from:1917, to:1948, name:"Clock tower", state:"active", blurb:"The tower on the main square.", basis:"The tower itself."},
    {from:1948, to:2027, exactFrom:true, name:"Clock tower", state:"active", blurb:"The tower on the main square.", basis:"The tower itself."}
  ]}
];

const CITY_NAMES = [
  {from:-2000, to:-1550, name:"Jaffa (hill)"},
  {from:-1550, to:-1150, name:"Yapu"},
  {from:-1150, to:-332,  name:"Joppa · Yafo"},
  {from:-332,  to:637,   name:"Joppa"},
  {from:637,   to:1099,  name:"Yāfā"},
  {from:1099,  to:1268,  name:"Jaffa"},
  {from:1268,  to:1917,  name:"Yāfā"},
  {from:1917,  to:2027,  name:"Jaffa · Yafo · Yāfā"}
];

// All outlines are rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:-2000, to:-1150, ring:oval(34.7522, 32.0546, 0.0014, 0.0011)},
  {cls:"walled", from:-1150, to:-63,   ring:oval(34.7522, 32.0546, 0.0018, 0.0014)},
  {cls:"town",   from:-63,   to:637,   ring:oval(34.7524, 32.0544, 0.0024, 0.0018)},
  {cls:"walled", from:637,   to:1268,  ring:oval(34.7524, 32.0544, 0.0024, 0.0018)},
  {cls:"town",   from:1268,  to:1516,  ring:oval(34.7522, 32.0546, 0.0016, 0.0012)},
  {cls:"walled", from:1516,  to:1890,  ring:oval(34.7526, 32.0544, 0.0026, 0.0020)},
  {cls:"sprawl", from:1890,  to:1948,  ring:[[34.7480,32.0620],[34.7640,32.0640],[34.7720,32.0560],[34.7680,32.0440],[34.7540,32.0420],[34.7490,32.0480],[34.7480,32.0620]]},
  {cls:"sprawl", from:1948,  to:2027,  ring:[[34.7480,32.0620],[34.7660,32.0640],[34.7740,32.0520],[34.7700,32.0380],[34.7520,32.0360],[34.7480,32.0480],[34.7480,32.0620]]}
];

const NAMES = [
  {form:"Yapu", lang:"Akkadian (and Egyptian)", when:"14th c. BCE",
   quote:"iri ia-pu", trans:"the town of Yapu", where:"Amarna letter EA 296, reverse 15 (CDLI P270942)",
   note:"Thutmose III's Karnak list writes the same name in Egyptian, conventionally Y-p-w (no. 62; hieroglyphs to check)."},
  {form:"Iappû", lang:"Akkadian", when:"700 BCE",
   quote:"ᵃˡIa-ap-pu-ú", trans:"the city of Joppa", where:"Sennacherib, Oriental Institute prism, col. II 69 (Luckenbill 1924, p. 31)",
   note:"The Rassam cylinder, line 41, is given on Oracc as ‘URU.ia-pu-u’."},
  {form:"יפי Yapy", lang:"Phoenician", when:"6th–5th c. BCE", rtl:"he",
   quote:"דאר ויפי", trans:"Dor and Joppa", where:"Sarcophagus of Eshmunazar II, line 19 (KAI 14)"},
  {form:"יָפוֹ Yafo", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he",
   quote:"וַיֵּרֶד יָפוֹ", trans:"and he went down to Joppa", where:"Jonah 1:3",
   note:"Ezra 3:7 spells it יָפוֹא."},
  {form:"Ἰόππη Ioppē", lang:"Greek", when:"2nd c. BCE on",
   quote:"ἔλαβεν τὴν Ἰόππην εἰς λιμένα", trans:"he took Joppa for a harbour", where:"1 Maccabees 14:5"},
  {form:"Iope, Ioppe", lang:"Latin", when:"1st c. CE on",
   quote:"Iope Phoenicum", trans:"Joppa of the Phoenicians", where:"Pliny, Natural History 5.69",
   note:"Jerome (Letter 108.8) and William of Tyre write Ioppe / Joppe."},
  {form:"يافه / يافا Yāfah, Yāfā", lang:"Arabic", when:"From the Early Islamic period to today", rtl:"ar",
   quote:"ويافه على البحر", trans:"and Yāfah, on the sea", where:"al-Muqaddasī (985), ed. de Goeje, p. 174",
   note:"Al-Balādhurī, Abū al-Fidāʾ and Ibn ʿAbd al-Ẓāhir write يافا."},
  {form:"Jaffe, Japhe", lang:"Old French", when:"From the crusades on",
   quote:"fermer Jaffe", trans:"to fortify Jaffa", where:"Joinville, Life of Saint Louis §561 (ed. de Wailly, 1874)",
   note:"Bertrandon de la Broquière (1432) also writes Jaffe."},
  {form:"יפו Yafo", lang:"Hebrew (modern)", when:"20th c. to today", rtl:"he",
   anchor:"The official name of the city since 1950 is Tel Aviv–Yafo (to anchor from the Official Gazette)."}
];
const NAME_MORE = [
  "The Greek myth of Andromeda, chained to a rock off Joppa and saved by Perseus, was attached to the rocks off the harbour: Pliny says the town ‘shows the marks of Andromeda's chains’ (5.69), Josephus that they are ‘still shown’ (Jewish War 3.420), and Jerome calls Joppa the ‘onlooker’ at Andromeda (Letter 108.8).",
  "The Egyptian and Akkadian Yapu and the Hebrew Yafo are the same name; the Greek Ioppē renders it."
];
const NAME_ALT = "The meaning is unknown. A. A. Burke (2011, pp. 66–68) suggests ‘beautiful (place)’, from the root yph, with a question mark. A later tradition credits its founding to Noah's son Japheth; no early source for it has been found. The nearest ancient anchor for the town's great age is Pliny's ‘older than the Flood, as they say’.";

ATLAS.addCity({
  id: "jaffa", name: "Jaffa", title: "Jaffa through time",
  tri: [{t:"יפו", lang:"he"}, {t:"يافا", lang:"ar"}, {t:"Jaffa"}],
  center: [34.7545, 32.0540], zoom: 15.2, start: 1.5,
  labelAt: [34.7488, 32.0568], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Jaffa · Yafo · Yāfā · Joppa"
});
})();
