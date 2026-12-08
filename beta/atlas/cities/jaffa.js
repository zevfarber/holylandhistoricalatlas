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
  {name:"Roman",           from:-63,   to:324,   ruler:"Rome (with Herod's kingdom in between)", tint:"#d8a898", note:"Joppa, a harbour town of Judaea. Peter stays here in the Acts of the Apostles; Vespasian's army destroys it in 67 CE."},
  {name:"Byzantine",       from:324,   to:637,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"A Christian port town and bishop's seat, shown to pilgrims as the port of Jonah's flight."},
  {name:"Early Islamic",   from:637,   to:1099,  ruler:"The caliphates", tint:"#a6cdb0", note:"Yāfā, the walled port of Ramla, the capital of the province of Filasṭīn."},
  {name:"Crusader–Ayyubid",from:1099,  to:1268,  ruler:"Kingdom of Jerusalem (County of Jaffa), with Ayyubid interludes", tint:"#e5c686", note:"The crusaders' landing port for Jerusalem, taken and retaken; Richard I and Saladin make their peace here in 1192."},
  {name:"Mamluk",          from:1268,  to:1516,  ruler:"Mamluk Sultanate", tint:"#cdb8a2", note:"Baybars takes Jaffa from the Franks in 1268. The town shrinks; pilgrims still land at its anchorage."},
  {name:"Ottoman",         from:1516,  to:1917,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"Rebuilt from the 17th century; the port of Jerusalem for pilgrims and of Palestine's orange trade. The walls come down in the 1880s and the town spreads."},
  {name:"British",         from:1917,  to:1948,  ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Occupied by British forces in November 1917; the largest Arab town of Mandatory Palestine, with Tel Aviv growing on its north."},
  {name:"Israel",          from:1948,  to:2026, exactFrom:true, ruler:"State of Israel", tint:"#b4c6e0", note:"Taken by Jewish forces in May 1948; most of its Arab people flee or are driven out. Since 1950 part of the city of Tel Aviv–Yafo."}
];

const PERIOD_ANCHORS = [
  null,
  {site:"tel", status:"draft",
   claim:"In the Late Bronze Age Jaffa (Yapu) was an Egyptian stronghold. Around 1350 BCE an Egyptian-appointed ruler, Yabitiri, writes to Pharaoh that he guards the city gates of Gaza and of Jaffa.",
   quote:"May the king, my lord, inquire of his commissioner whether I now at this time guard the city gate of Azzatu and the city gate of Yapu, and (whether) where the archers of the king, my lord, march, I m[arch] with them.",
   transNote:"English of W. L. Moran, The Amarna Letters (1992), as quoted on Wikipedia (‘Yabitiri’); the cuneiform is still to transcribe",
   where:"Amarna letter EA 296, lines 30–35 (Moran's numbering; reverse 14–15 on CDLI P270942, which reads ‘ka₂-gal iri az-za-ti’ and ‘iri ia-pu’). Clay tablet found at el-Amarna, Egypt; British Museum (BM 29840 per CDLI; to check). Moran, pp. 338–339.",
   more:["The excavated anchor: the gate of the Egyptian fortress on the hill, found by J. Kaplan in the 1950s, with stone door jambs that ‘preserve the names of Ramesses II’ (A. A. Burke et al., ‘Excavations of the New Kingdom Fortress in Jaffa, 2011–2014’, American Journal of Archaeology 121 (2017), pp. 85–133, at p. 99). The jambs are in a museum; open-licence photo still to find. The gate is reconstructed in the Ramesses Gate garden on the hill.", "The earliest Egyptian garrison phase is dated to ‘ca. 1460 to 1400 B.C.E.’ and the fortress ends after radiocarbon-dated destructions; ‘ca. 1125 B.C.E.’ is given as a terminus post quem for the end of Egyptian rule (Burke et al. 2017, pp. 85, 93).", "Thutmose III's list of conquered Canaanite towns at Karnak names Yapu (number and hieroglyphic spelling to check: J. Simons, Handbooks for the Study of Egyptian Topographical Lists, 1937).", "‘The Taking of Joppa’ (Papyrus Harris 500, British Museum) is a later Egyptian tale of the general Djehuty capturing the town for Thutmose III by hiding soldiers in baskets: a story, not a record."],
   alt:"Yapu = Jaffa is not in doubt: the name and the excavated Egyptian fortress on the hill match. Whether Yabitiri held Jaffa as its ruler or only guarded its gate for Egypt is read differently (to cite)."},
  {site:"tel", status:"draft",
   claim:"In the Iron Age Jaffa was a port town of the southern coast. In 701 BCE the Assyrian king Sennacherib took it, with nearby towns, from Ṣidqa, king of Ashkelon.",
   quote:"URU.É-da-gan-na URU.ia-pu-u URU.ba-na-a-a-bar-qa URU.a-zu-ru URU.MEŠ ša mṣi-id-qa-a",
   trans:"In the course of my campaign, I surrounded, conquered, (and) plundered the cities Bīt-Daganna, Joppa, Banayabarqa, (and) Azuru, the cities of Ṣidqâ that had not submitted to me quickly",
   transNote:"English of RINAP 3 (A. K. Grayson and J. Novotny, 2012)",
   where:"Sennacherib's annals, the Rassam cylinder (700 BCE), line 41 = RINAP 3, Sennacherib 4. Text: Oracc, RINAP (Q003478). Clay cylinder found at Nineveh; British Museum.",
   also:[{quote:"וַיָּקָם יוֹנָה לִבְרֹחַ תַּרְשִׁישָׁה מִלִּפְנֵי יְהוָה וַיֵּרֶד יָפוֹ", rtl:"he",
     trans:"But Jonah rose up to flee unto Tarshish from the presence of the LORD; and he went down to Joppa", transNote:"Hebrew: Westminster Leningrad Codex (via Bible Hub), cantillation marks omitted; English: JPS 1917, to check",
     where:"Jonah 1:3. The book is hard to date (6th–4th century BCE); it shows Jaffa known as the port for ships to Tarshish."}],
   more:["Joshua 19:46 sets the border of Dan ‘over against Joppa’ (Hebrew to quote). 2 Chronicles 2:15 and Ezra 3:7 have cedars from Lebanon brought by sea to Joppa (to quote).", "Excavations on the hill found Iron Age levels, including a building with a lion's skull (Kaplan; to cite)."],
   alt:"Who ruled Jaffa between the end of Egyptian rule and Sennacherib is unclear: the Philistine coast, or Ashkelon, as the annals imply for 701 BCE. The Bible never counts Jaffa as an Israelite town."},
  {site:"tel", status:"draft",
   photo:{src:FP+"Eshmunazar_II_sarcophagus.jpg?width=960", caption:"The sarcophagus of Eshmunazar II, king of Sidon, found at Sidon in 1855 (Louvre, AO 4806); the inscription is on the lid.", credit:"Eric Chan, CC BY 2.0", href:C+"Eshmunazar_II_sarcophagus.jpg"},
   claim:"Under Persian rule Jaffa was granted to the Phoenician city of Sidon. The king of Sidon, Eshmunazar II, records on his coffin that ‘the lord of kings’ gave him Dor and Joppa.",
   quote:"אית דאר ויפי ארצת דגן האדרת אש בשד שרן", rtl:"he",
   trans:"Dor and Joppa, the mighty lands of Dagon, which are in the Plain of Sharon", transNote:"Phoenician, written here in Hebrew letters; English as given on Wikipedia",
   where:"Sarcophagus of Eshmunazar II, line 19 (KAI 14 = CIS I 3). Found at Sidon, 19 January 1855; Louvre, AO 4806. Transliteration: ʾyt dʾr wypy ʾrṣt dgn hʾdrt ʾš bšd šrn.",
   more:["Line 18 calls the giver ‘the lord of kings’, the Persian king; the lands were given ‘as a reward for the brilliant action I did’ and annexed ‘to belong to the Sidonians forever’ (lines 19–20, English as on Wikipedia; to check against KAI).", "Ezra 3:7: cedars brought ‘from Lebanon to the sea, unto Joppa’ for the second Temple (Hebrew to quote)."],
   alt:"The date is debated: the king's reign is placed in the 6th or 5th century BCE (to cite who says which)."},
  {site:"harbour", status:"draft",
   claim:"In the Hellenistic period Jaffa was a Greek port town, fought over by the Seleucid kings and the Hasmoneans. About 142 BCE the Hasmonean Simon took it as Judaea's harbour.",
   quote:"Καὶ μετὰ πάσης τῆς δόξης αὐτοῦ ἔλαβε τὴν Ἰόππην εἰς λιμένα, καὶ ἐποιήσεν εἴσοδον ταῖς νήσοις τῆς θαλάσσης.",
   trans:"And as he was honourable in all his acts, so in this, that he took Joppa for an haven, and made an entrance to the isles of the sea",
   where:"1 Maccabees 14:5. Greek as in Brenton's Septuagint text (via Open Bible Data); English: L. C. L. Brenton (1851). To check against Rahlfs.",
   more:["1 Maccabees 10:75–76: Jonathan besieges Joppa and the townspeople open the gates (to quote). 2 Maccabees 12:3–7: the people of Joppa drown some 200 Jews, and Judas burns the harbour at night (to quote).", "Ptolemaic coins were struck at Joppa (to cite)."],
   alt:"1 Maccabees is a Hasmonean court history and praises Simon; the facts it gives about Joppa are accepted by most historians, its tone is not neutral."},
  {site:"tel", status:"draft",
   claim:"Under Rome Jaffa (Joppa) was a harbour town of Judaea. The Acts of the Apostles, written in the late 1st century, sets Peter's stay there; in 67 CE Vespasian's troops destroyed the town.",
   quote:"Ἐν Ἰόππῃ δέ τις ἦν μαθήτρια ὀνόματι Ταβιθά, ἣ διερμηνευομένη λέγεται Δορκάς·",
   trans:"Now there was at Joppa a certain disciple named Tabitha, which by interpretation is called Dorcas",
   where:"Acts 9:36. Greek as on greekbible.com (edition to name); English: King James Version.",
   more:["Acts 10:5–6: Peter lodges at Joppa ‘with one Simon a tanner, whose house is by the sea side’ (Greek to quote).", "Josephus, Jewish War 3.414–431: Joppa, rebuilt by refugees as a base for pirates, is taken by Vespasian's forces and a storm wrecks their ships (to quote).", "Pliny the Elder, Natural History 5.69, calls it ‘Iope Phoenicum’, older than the Flood, ‘as they say’ (Latin to quote)."],
   alt:"Acts is a religious text written decades after the events it tells; what it anchors here is that Joppa was a known town of Judaea in the 1st century. Josephus is the anchor to add for the Roman destruction."},
  {site:"tel", status:"draft",
   claim:"In the Byzantine period Jaffa was a Christian town and bishop's seat on the coast. About 385 the Roman lady Paula passed it on her pilgrimage, and Jerome tells of it as the port of Jonah's flight.",
   quote:"Joppa too is hard by, the port of Jonah's flight; which also—if I may introduce a poetic fable—saw Andromeda bound to the rock.",
   transNote:"English of W. H. Fremantle (Nicene and Post-Nicene Fathers, 2nd series, vol. 6), via New Advent; the punctuation between the quoted parts is to check, and the Latin is still to transcribe",
   where:"Jerome, Letter 108 (the epitaph of Paula, written 404 CE), section 8. Latin: ed. I. Hilberg, CSEL 55 (1912), pp. 306–351.",
   more:["Bishops of Joppa signed the church councils (e.g. Ephesus 431; to check names and lists).", "The Madaba mosaic map (6th century): whether Joppa survives on it is to check."],
   alt:"Jerome writes about a journey twenty years earlier, and as a eulogy; it anchors that Joppa was known and visited, not its size."},
  {site:"tel", status:"draft",
   claim:"Under the caliphates Yāfā was the walled port of Ramla, the capital of the province of Filasṭīn. In 985 the Jerusalem geographer al-Muqaddasī describes it.",
   quote:"Yafah, lying on the sea, is but a small town, although the emporium of Palestine and the port of Ar Ramlah",
   transNote:"English of G. Le Strange (1890), as quoted on Wikipedia (‘Jaffa’); to check against Le Strange, and the Arabic is still to transcribe",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE), ed. M. J. de Goeje, BGA III (1877), p. 174 (to check). Translation: G. Le Strange, Palestine under the Moslems (1890), pp. 550–551.",
   more:["Al-Muqaddasī goes on to describe the town's strong wall and its harbour (to quote from Le Strange).", "Nāṣir-i Khusraw (1047) passes Jaffa on the coast road (to check)."],
   alt:"The date and story of the Muslim conquest of Jaffa (the 630s) are not anchored in a source found so far."},
  {site:"tel", status:"draft",
   claim:"Taken by the First Crusade in 1099, Jaffa was the Franks' landing port for Jerusalem and the seat of the County of Jaffa. Saladin took it in 1187; Richard I won it back, and in the peace of September 1192 Saladin left it to the Christians.",
   quote:"Saladin allowed Joppa to be restored to the Christians",
   transNote:"English of J. Brundage, The Crusades: A Documentary History (1962), pp. 185–186, via the Internet Medieval Sourcebook; the Latin is still to transcribe",
   where:"Itinerarium Peregrinorum et Gesta Regis Ricardi VI.27–28, ed. W. Stubbs (Rolls Series, 1864), pp. 427–430.",
   more:["The treaty text goes on: the Christians ‘were to occupy the city and its vicinity, including the seacoast and the mountains, freely and quietly’ (Brundage's English).", "The Muslim side of the 1192 treaty: Bahāʾ al-Dīn Ibn Shaddād, The Life of Saladin (to quote).", "Frederick II made a new treaty at Jaffa in 1229; Louis IX rebuilt its walls in 1252 (Joinville; to quote)."],
   alt:""},
  {site:"tel", status:"draft",
   claim:"The Mamluk sultan Baybars took Jaffa from the Franks in March 1268. Under the Mamluks it was a small town at the old anchorage.",
   quote:"a small but very pleasant town lying on the sea-shore",
   transNote:"Abū al-Fidāʾ (1321), English of G. Le Strange (1890), as quoted on Wikipedia (‘Jaffa’); to check against Le Strange, and the Arabic is still to transcribe",
   where:"Abū al-Fidāʾ, Taqwīm al-buldān (1321), on ‘Yafa, in Filastin’. Translation: G. Le Strange, Palestine under the Moslems (1890), pp. 550–551.",
   more:["Baybars' own inscription on the conquest of Jaffa, 1268, from the White Mosque (to locate, read and check: text, where it is kept, publication).", "Bertrandon de la Broquière (1432) finds that Jaffa ‘is entirely destroyed, having only a few tents covered with reeds’ (English as quoted on Wikipedia; to check)."],
   alt:"The two travellers differ by a century: Abū al-Fidāʾ's ‘pleasant town’ (1321) and Bertrandon's ruins (1432) may describe different moments, or different expectations."},
  {site:"tel", status:"draft",
   photo:{src:FP+"From_the_sea%2C_Jaffa%2C_Holy_Land%2C_(i.e._Israel)-LCCN2002724990.jpg?width=960", caption:"‘From the sea, Jaffa, Holy Land.’ Photochrom print, c. 1890–1900 (date to check).", credit:"Detroit Publishing Co., Library of Congress (LCCN 2002724990), public domain", href:C+"From_the_sea%2C_Jaffa%2C_Holy_Land%2C_(i.e._Israel)-LCCN2002724990.jpg"},
   claim:"Under Ottoman rule, from 1516, Jaffa revived from the 17th century as the port of Jerusalem and of the orange trade. By the 1890s the town on its hill faced the sea, its walls taken down.",
   where:"Photochrom print, Detroit Publishing Company; Library of Congress, Photochrom Prints collection.",
   more:["The Ottoman tax register of 1596 lists Jaffa with 15 households, all Muslim (Hütteroth and Abdulfattah, Historical Geography of Palestine, 1977; page to check).", "Napoleon took Jaffa on 7 March 1799 and had the Ottoman prisoners killed (to anchor from a primary account).", "The clock tower on the square was built in 1900–1903 for the 25th year of Sultan Abdülhamid II's reign; one original marble tughra (the sultan's monogram) survives on it (see the clock tower spot)."],
   alt:"An Ottoman document for Ottoman rule (the 1596 register entry, or the clock tower's tughra and inscription) is still to add; the photograph shows the town, not who ruled it."},
  {site:"tel", status:"draft",
   claim:"British forces occupied Jaffa in November 1917, during the advance on Jerusalem; Britain then ruled it, under the League of Nations Mandate from the 1920s.",
   quote:"Jaffa was occupied without opposition on the evening of the 16th.", transNote:"original English",
   where:"General Allenby's despatch, Supplement to the London Gazette, 25 January 1918, p. 1192 (issue 30492). The 16th is 16 November 1917.",
   more:["The Jaffa riots of May 1921 and the Haycraft Commission's report on them (to anchor; the report's view of the causes is itself contested).", "The censuses of 1922 and 1931 give Jaffa's population by religion (figures to read from the scans)."],
   alt:"1917 marks the British military occupation. Civil government began in 1920, and the Mandate formally took effect in 1923."},
  {site:"tel", status:"draft", contested:true,
   claim:"In late April and May 1948 Jewish forces attacked Jaffa and most of its Arab people fled or were driven out; the town surrendered to the Haganah under an agreement dated 13 May 1948. In 1950 it was joined to Tel Aviv as Tel Aviv–Yafo.",
   quote:"the agreement dated 13th of May, 1948 … the right of every inhabitant of Jaffa to return to his town", transNote:"original English (pieces of the memorandum, not the agreement itself)",
   where:"Memorandum of the Jaffa and District Inhabitants Committee to the UN Conciliation Commission for Palestine, 9 May 1949, signed by its secretary, E. N. Beirouti. Text: UNISPAL.",
   more:["The memorandum says Jaffa was declared an ‘undefended town’ on 9 May 1948. The text of the 13 May agreement itself is still to find (Israeli and Palestinian archives).", "The Israeli government decided on 4 October 1949 to unite Jaffa with Tel Aviv; the union took effect on 16 June 1950, and the name Tel Aviv–Yafo on 19 August 1950 (to anchor from the Official Gazette).", "Jaffa's population before and after 1948 (from about 70,000 to a few thousand Arab residents) is to anchor from the 1945 Village Statistics and Israeli figures."],
   alt:"Every step here is told differently. Palestinians remember the fall of Jaffa as part of the Nakba (the catastrophe), stress the shelling by the Irgun and the expulsions, and the right of return the memorandum invokes. Israelis call 1948 the War of Independence, stress the attacks from Jaffa on Tel Aviv before the battle, and many hold that most residents left on their own or at their leaders' call. Historians (B. Morris and others) describe a mix of flight and expulsion (to cite pages)."}
];

const HILL = [34.7522, 32.0546];   // Tel Yafo, the old-town hill (Ramesses Gate garden and Kedumim Square)
const SITES = [
  {id:"tel", at:HILL, side:"left", phases:[
    {from:-2000, to:-1550, name:"Jaffa hill (name unknown)", state:"active", blurb:"A fortified Canaanite town on the hill above the shore.", basis:"Excavations: J. Kaplan's Middle Bronze levels and a likely Middle Bronze rampart in Area D (A. A. Burke et al., American Journal of Archaeology 121, 2017, p. 92). Excavated remains, not yet shown as an anchor."},
    {from:-1550, to:-1150, name:"Yapu", state:"active", blurb:"An Egyptian fortress on the hill, with its gate."},
    {from:-1150, to:-539,  name:"Joppa (Yafo)", state:"active", blurb:"A port town of the coast."},
    {from:-539,  to:-332,  name:"Joppa", state:"active", blurb:"A Phoenician port of the Sidonians."},
    {from:-332,  to:-63,   name:"Ioppē", state:"active", blurb:"A Greek port town on the hill.", basis:"The town above the harbour (see the harbour card); Hellenistic remains on the hill (to cite)."},
    {from:-63,   to:324,   name:"Ioppē (Joppa)", state:"active", blurb:"A harbour town of Judaea."},
    {from:324,   to:637,   name:"Ioppē", state:"active", blurb:"A Christian port town and bishop's seat."},
    {from:637,   to:1099,  name:"Yāfā", state:"active", blurb:"The walled port of Ramla."},
    {from:1099,  to:1268,  name:"Jaffa (Japhe)", state:"active", blurb:"The crusaders' port town and county seat, walled."},
    {from:1268,  to:1516,  name:"Yāfā", state:"active", blurb:"A small town at the anchorage."},
    {from:1516,  to:1917,  name:"Yāfā", state:"active", blurb:"The old town on its hill above the port."},
    {from:1917,  to:1948,  name:"Jaffa (old city)", state:"active", blurb:"The old city at the heart of a large Arab town."},
    {from:1948,  to:2027, exactFrom:true, name:"Old Jaffa", state:"active", blurb:"The old city on the hill, part of Tel Aviv–Yafo since 1950."}
  ]},
  {id:"harbour", at:[34.7497, 32.0527], side:"left", phases:[
    {from:-332, to:-63,  name:"The harbour", state:"active", blurb:"The town's harbour, behind a line of rocks.", basis:"1 Maccabees 14:5 (see the Hellenistic card)."},
    {from:-63,  to:324,  name:"The harbour", state:"active", blurb:"A small, exposed harbour behind its rocks.", basis:"Josephus, Jewish War 3.419–421, describes the harbour and its rocks (to quote)."},
    {from:324,  to:637,  name:"The harbour", state:"active", blurb:"Shown as the port of Jonah's flight.", basis:"Jerome, Letter 108.8 (see the Byzantine card)."},
    {from:637,  to:1099, name:"The harbour", state:"active", blurb:"The port of Ramla.", basis:"al-Muqaddasī (985), see the Early Islamic card."},
    {from:1099, to:1268, name:"The harbour", state:"active", blurb:"The pilgrims' landing place for Jerusalem.", basis:"Pilgrim accounts, e.g. Saewulf (1102; to quote)."},
    {from:1268, to:1516, name:"The anchorage", state:"active", blurb:"An open anchorage; pilgrims landed in boats.", basis:"Pilgrim accounts (to cite)."},
    {from:1516, to:1917, name:"The port", state:"active", blurb:"The port of Jerusalem and of the orange trade; ships anchored outside the rocks.", basis:"To anchor (Ottoman customs records or travellers)."},
    {from:1917, to:1948, name:"Jaffa port", state:"active", blurb:"The main port of Mandatory Palestine's south until Haifa's and Tel Aviv's grew.", basis:"To anchor."},
    {from:1948, to:2027, exactFrom:true, name:"Jaffa port", state:"active", blurb:"A fishing and leisure harbour.", basis:"The harbour itself."}
  ]},
  {id:"clock", at:[34.7561, 32.0550], side:"right", phases:[
    {from:1903, to:1917, name:"Clock tower", state:"active", blurb:"Built 1900–1903 for the 25th year of Sultan Abdülhamid II's reign.", basis:"The tower itself, with the sultan's tughra; date to anchor from its inscription."},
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
   note:"Egyptian lists of Thutmose III write the same name (spelling to check)."},
  {form:"Iappû", lang:"Akkadian", when:"700 BCE",
   quote:"URU.ia-pu-u", trans:"the city of Joppa", where:"Sennacherib, Rassam cylinder, line 41 (RINAP 3, Sennacherib 4)"},
  {form:"יפי Yapy", lang:"Phoenician", when:"6th–5th c. BCE", rtl:"he",
   quote:"דאר ויפי", trans:"Dor and Joppa", where:"Sarcophagus of Eshmunazar II, line 19 (KAI 14)"},
  {form:"יָפוֹ Yafo", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he",
   quote:"וַיֵּרֶד יָפוֹ", trans:"and he went down to Joppa", where:"Jonah 1:3"},
  {form:"Ἰόππη Ioppē", lang:"Greek", when:"2nd c. BCE on",
   quote:"ἔλαβε τὴν Ἰόππην εἰς λιμένα", trans:"he took Joppa for a haven", where:"1 Maccabees 14:5",
   note:"Latin writers spell it Ioppe or Iope."},
  {form:"يافا Yāfā", lang:"Arabic", when:"From the Early Islamic period to today", rtl:"ar",
   anchor:"al-Muqaddasī (985) writes ‘Yafah’ in Le Strange's English; the Arabic spelling is to transcribe from de Goeje's edition."},
  {form:"Jaffa", lang:"European languages", when:"From the crusades on",
   anchor:"Crusader Latin and French forms (Japhe, Jaffe) to cite."},
  {form:"יפו Yafo", lang:"Hebrew (modern)", when:"20th c. to today", rtl:"he",
   anchor:"The official name of the city since 1950 is Tel Aviv–Yafo (to anchor)."}
];
const NAME_MORE = [
  "The Greek myth of Andromeda, chained to a rock off Joppa and saved by Perseus, was attached to the rocks off the harbour by ancient writers (Strabo 16.2.28; Pliny 5.69; Jerome, Letter 108.8; to quote).",
  "The Egyptian and Akkadian Yapu and the Hebrew Yafo are the same name; the Greek Ioppē renders it."
];
const NAME_ALT = "The meaning is unknown. A popular etymology links it to Hebrew yafeh, ‘beautiful’; a later Jewish and Christian tradition credits its founding to Noah's son Japheth (to cite). Neither is shown by the ancient forms.";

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
