// Beersheba / Bir al-Sabʿ: city data for the shared beta atlas map. Started 10 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the town existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" have not been seen in the original edition yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
// The place moved, like Megiddo: the Iron Age town is Tel Beer Sheva (Tell es-Sabʿ), 4 km east of the modern city;
// from Roman times the settlement stood by the wells on Wadi es-Sabʿ, where the Ottomans founded the new town c. 1900.
// 1948 has its own contested stop, as for every community displaced in 1948 (Zev, 10 Dec).
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Chalcolithic",  from:-4500, to:-1150, ruler:"Villages, before kings and states", tint:"#e6d3b0", note:"Copper Age villages line the banks of Wadi Beersheba (Bir Abu Matar, Bir Safadi): people live in pits and underground rooms, smelt copper and carve ivory. After them, no town stands here for some two thousand years."},
  {name:"Iron Age",      from:-1150, to:-586,  ruler:"Kingdom of Judah", tint:"#cba3b3", note:"A small planned and walled town on the mound of Tel Beer Sheva, at the southern edge of the land: ‘from Dan to Beersheba’. It is destroyed about 700 BCE."},
  {name:"Persian–Hellenistic", from:-586, to:-63, ruler:"Babylon, the Persian Empire, then the Hellenistic kingdoms", tint:"#b9c79c", note:"Small forts and a few houses on the old mound; Beersheba is named among the towns where people of Judah live."},
  {name:"Roman",         from:-63,   to:324,   ruler:"Rome", tint:"#d8a898", note:"A fort on the old mound, and a large village by the wells to the west, with a garrison of Roman soldiers, on the desert frontier."},
  {name:"Byzantine",     from:324,   to:637,   ruler:"Eastern Roman Empire (Palaestina Tertia)", tint:"#c5b1d8", note:"Berosaba is a town of some 60 hectares by the wells, with churches and a military camp; the mosaic map at Madaba marks it as the southern end of Judaea."},
  {name:"Wells and ruins", from:637, to:1900,  ruler:"The caliphates, then Crusaders, Mamluks and Ottomans", tint:"#cdb8a2", note:"The Byzantine town declines and is given up by about 800 CE. For a thousand years Bir al-Sabʿ is a place of wells and ruins where the Bedouin of the Negev water their flocks."},
  {name:"Ottoman town",  from:1900,  to:1917,  exactTo:true, ruler:"Ottoman Empire (seat of the kaza of Beersheba, district of Jerusalem)", tint:"#b5d0c1", note:"The Ottoman government founds a new town as the seat of a district for the Bedouin of the Negev: a government house, a mosque, a grid of streets, and from 1915 a railway."},
  {name:"British",       from:1917,  to:1948,  exactFrom:true, exactTo:true, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Allenby's army takes Beersheba on 31 October 1917, with the charge of the Australian Light Horse. Under the Mandate it is the town of the Beersheba district, almost wholly Muslim, with a few thousand people."},
  {name:"1948",          from:1948,  to:1949,  exact:true, ruler:"War: Egyptian forces, then Israel", tint:"#d6c2a0", note:"Egyptian forces hold the town from May 1948. On 21 October 1948 Israeli forces take it in Operation Yoav; its Arab people are gone by the end of the war. How they left is told differently."},
  {name:"Israel",        from:1949,  to:2026,  exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Beersheba is resettled by Jewish immigrants and grows into the city of the Negev, with Ben-Gurion University and some 220,000 people. The old Ottoman town is its centre."}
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
  {site:"chalco", status:"draft",
   photo:{src:FP+"Personnage_masculin_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_orientales_AO_21406.jpg?width=960", find:true, caption:"Hippopotamus-ivory figure of a man, 25 cm, found in 1958 in an underground room at Bir Safadi, Beersheba. Louvre, AO 21406.", credit:"Shonagon, CC0, via Wikimedia Commons", href:C+"Personnage_masculin_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_orientales_AO_21406.jpg"},
   shows:"An ivory figure carved more than 5,600 years ago, found in an underground room in what is now Beersheba. The excavator describes how it was found.", claim:"In the Copper Age (the Chalcolithic, before about 3600 BCE) villages stood on the banks of Wadi Beersheba, where the modern city is now: people lived in pits and rooms dug into the loess, worked copper and carved ivory figures. The archaeologists call this the ‘Beersheba culture’.",
   quote:"En 1958, un même dépôt dans le sol d'une chambre souterraine nous a livré avec deux vases en basalte quatre objets en ivoire : une faucille, une statuette masculine, une boîte et la tête mutilée d'une autre statuette.",
   trans:"In 1958 a single deposit in the floor of an underground chamber yielded, with two basalt vessels, four ivory objects: a sickle, a male statuette, a box, and the damaged head of another statuette",
   transNote:"translation ours",
   where:"The excavator, J. Perrot, Comptes rendus de l'Académie des Inscriptions 1959, p. 139 (Persée); the figure, ‘le personnage porte un étui phallique’, pp. 139–140. Musée du Louvre, AO 21406, find spot ‘Beersheba Safadi (cache chambre 721)’; given by the State of Israel in 1964.",
   more:["Excavations: J. Perrot at Bir Abu Matar (1951–54) and Bir Safadi (1954–60); later work by Israeli teams (to cite with pages). The finds date to about 4500–3600 BCE (rounded).", "The figure's date is given differently: Perrot (1959) put the Beersheba culture in the ‘seconde moitié du 4e millénaire’ (second half of the 4th millennium); the Louvre gives both ‘Ve millénaire’ and ‘3500-3000 av. J.-C.’; the 5000–4000 BCE of a Commons file name has no support. The map keeps the rounded range of later work (to cite).", "After these villages the valley had no town through the Bronze Age; Tel Beer Sheva was first settled around 1100 BCE (excavation reports, to cite)."],
   alt:""},
  {site:"tel", status:"draft",
   photo:{src:FP+"Tel_Be'er_Sheva_Altar_2007041.JPG?width=960", find:true, caption:"The horned altar at Tel Beer Sheva: a reconstruction on the site, from stones found reused in a storehouse wall. The original is in the Israel Museum.", credit:"gugganij, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Tel_Be'er_Sheva_Altar_2007041.JPG"},
   shows:"To the writers of Samuel and Kings, Beersheba was the far southern end of the land. The stones of its great horned altar were found reused in a later wall.", checked:"28 Dec 2026", state:"The Hebrew compared with 1 Samuel 3:20 on Sefaria, 28 Dec 2026.", claim:"In the Iron Age a small walled town on the mound of Tel Beer Sheva, 4 km east of the modern city, was the southern outpost of the Kingdom of Judah. The Bible uses ‘from Dan to Beersheba’ for the whole land. The town was destroyed about 700 BCE.",
   quote:"וַיֵּדַע כָּל־יִשְׂרָאֵל מִדָּן וְעַד־בְּאֵר שָׁבַע", rtl:"he",
   trans:"all Israel, from Dan to Beer-sheba, knew", transNote:"1 Samuel 3:20; Hebrew and English from Sefaria",
   role:"tradition", where:"1 Samuel 3:20. The phrase also in Judges 20:1, 2 Samuel 3:10 and 17:11, 1 Kings 5:5. The altar: excavations of Y. Aharoni (1969–76), found taken apart and built into a later wall.",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with 2 Kings 23:8 on Sefaria, 28 Dec 2026.", quote:"וַיְטַמֵּא אֶת־הַבָּמוֹת … מִגֶּבַע עַד־בְּאֵר שָׁבַע", rtl:"he", trans:"and he defiled the shrines … from Geba to Beer-sheba",
     where:"2 Kings 23:8 (King Josiah of Judah, late 7th century BCE): Beersheba as the southern end of Judah."},
    {photo:{src:FP+"Sandstone_Sacrificial_Altar,_Tel_Beersheba,_8th_C._BC_(29343946728).jpg?width=960", find:true, caption:"The original blocks of the horned altar, 8th century BCE, as rebuilt in the Israel Museum, Jerusalem.", credit:"Gary Todd, CC0, via Wikimedia Commons", href:C+"Sandstone_Sacrificial_Altar,_Tel_Beersheba,_8th_C._BC_(29343946728).jpg"},
     where:"Israel Museum, Jerusalem (inventory number to find)."}],
   more:["The identification of Tel Beer Sheva (Tell es-Sabʿ) with biblical Beersheba rests on the name, which stayed at the wells of Bir es-Sabʿ, and on Aharoni and Herzog's excavations (to cite with pages).", "The destruction: Herzog dates it to Sennacherib's campaign of 701 BCE; Yadin (BASOR 222, 1976) put the altar in Stratum II and tied it to Josiah; Na'aman and Knauf (2002) dispute the date or the link to a reform (all unverified; pages to cite).", "Dismantling the altar is often tied to King Hezekiah's reform (2 Kings 18:4); that link is an interpretation."],
   alt:"Some scholars hold that the biblical town lay under the modern city by the wells, not on the mound (who says so and on what remains, to cite). The map follows the excavators."},
  {site:"tel", status:"draft",
   shows:"The book of Nehemiah counts Beersheba and its hamlets among the places where Judahites lived.", checked:"28 Dec 2026", state:"The Hebrew compared with Nehemiah 11:27 on Sefaria, 28 Dec 2026.", claim:"After the Babylonian conquest only small forts and houses stood on the old mound. In the Persian period Beersheba is named among the places where the people of Judah lived.",
   quote:"וּבִבְאֵר שֶׁבַע וּבְנֹתֶיהָ", rtl:"he",
   trans:"in Beer-sheba and its outlying hamlets", transNote:"Nehemiah 11:27; Hebrew and English from Sefaria",
   where:"Nehemiah 11:27 (and 11:30: ‘from Beer-sheba to the Valley of Hinnom’).",
   more:["Aramaic ostraca of the 4th century BCE found at Tel Beer Sheva and in the region (J. Naveh, to cite with numbers): to quote one that names a person or year.", "A Hellenistic fort and temple on the mound (excavation reports, to cite)."],
   alt:"Whether Nehemiah's list reflects where people actually lived in the Persian period, or an older ideal list of Judah's towns, is debated (to cite)."},
  {site:"town", status:"draft",
   shows:"Around 300 Beersheba was a large village with a Roman garrison, as Eusebius, who lived in Caesarea, describes it.", claim:"In the Roman period a fort stood on the old mound, and a large village grew by the wells to the west, where the modern city's old town is. Eusebius, writing about 300 CE, says a garrison of Roman soldiers was stationed there.",
   quote:"Βηρσαβεέ. φυλῆς Ἰούδα καὶ Συμεών, ἔτι καὶ νῦν ἐστι κώμη μεγίστη ἀπέχουσα Χεβρὼν σημείοις κʹ πρὸς νότον, ἐν ᾗ καὶ φρούριον στρατιωτῶν ἐγκάθηται· ὅθεν ἀρχὰς εἶχεν τὰ ὅρια τῆς Ἰουδαίας, παρατείνοντα ἐπὶ Δὰν τὴν πλησίον Πανεάδος.",
   trans:"Bērsabee. (In) tribe of Juda or Simeon. There is now a large village twenty miles south of Hebron in which a garrison of (Roman) soldiers is stationed. Here the territory of Judaea begins extending up to Dan near Paneas.",
   transNote:"English of C. Umhau Wolf (1971); ‘(Roman)’ comes from Jerome's Latin, ‘Romanorum militum praesidium’",
   where:"Eusebius of Caesarea, Onomasticon, entry Bērsabee: ed. E. Klostermann (1904), p. 50, lines 1–4; Jerome's Latin p. 51, lines 1–3 (checked in the archive.org scan). Under ‘the well of the oath’ Eusebius adds: ‘αὕτη νῦν καλεῖται Βηροσοβά’, ‘it is now called Bērosoba’ (p. 166).",
   more:["A Herodian fortress on Tel Beer Sheva; a Jewish village of the 1st century CE in the Rakafot quarter in the north of the modern city (excavations, to cite).", "Berosaba was on the frontier road (the limes) and became a military station. The Notitia Dignitatum (about 400 CE), Or. XXXIV.18, lists ‘Equites Dalmatae Illyriciani, Benosabae’ (Seeck 1876, p. 73): the manuscripts read Benosaba; the form Berosaba, and so the link to Beersheba, comes from the list of shield pictures (p. 72, no. 5) and from the editors."],
   alt:""},
  {site:"town", status:"draft",
   photo:{src:FP+"Madabakarte_Negev.jpg?width=960", find:true, caption:"The southern part of the 6th-century mosaic map at Madaba. Beersheba is the vignette at the left, under the long Greek legend.", credit:"Ktiv, CC BY-SA 4.0, via Wikimedia Commons (whether the original in Madaba or a copy is not stated)", href:C+"Madabakarte_Negev.jpg"},
   shows:"The Madaba mosaic draws Berosaba as a town and calls it the southern edge of Judaea.", claim:"In the Byzantine period Berosaba was a town by the wells, with churches and a military camp. The mosaic map of Madaba (6th century) marks it as the southern end of Judaea.",
   quote:"Βηρσαβέε ἡ νῦν Βηροσσάβα. Ἕως ταύτης τὰ ὅρια τῆς Ἰουδαίας τὰ πρὸς νότον ἀπὸ Δὰν τῆς πρὸς Πανεάδι, ἥτις ὁρίζει τὰ πρὸς βορρᾶν",
   trans:"Bersabee, now Berosaba. Up to it reach the borders of Judaea on the south, from Dan by Paneas, which bounds it on the north", transNote:"literal translation; Greek as in the Studium Biblicum Franciscanum edition, legend no. 104 (Klostermann 1904 gives the same in capitals)",
   where:"The Madaba mosaic map, church of St George, Madaba (Jordan), mid-6th century. The legend echoes Eusebius (see the Roman card).",
   more:["The Byzantine town: a church 15 × 24 m with three apses, excavated by Y. Israeli in 1967 (IAA, Favissa 94); Late Byzantine buildings with pottery of the ‘sixth–beginning of the seventh centuries CE’ in the old city (HA-ESI 124, 2012). The size of the town and the number of its churches are still to anchor.", "The ‘Beersheba Edict’: fragments of a Byzantine inscription found here, listing payments due from places in the south (Elusa among them) and naming ‘the dukes … and the most devoted limitanei’ (‘Δουκῶν οἵ τε καθοσιωμένοι λιμιτάνεοι’): B. W. Robinson, American Journal of Archaeology 12 (1908), pp. 344–345; standard edition A. Alt, Die griechischen Inschriften der Palaestina Tertia (1921), no. 1, pp. 4–8 (the main fragment; no. 2, p. 8, is a second fragment; not yet seen). Dated variously: Theodosius II (Clermont-Ganneau), Justinian (Abel), shortly before 443 (Van Berchem, Jones), 536 (Mayerson); L. Di Segni, after a new fragment from her 1996 excavation here, dates it to the mid-6th century, ‘probably Justinian’ (Scripta Classica Israelica 23, 2004, pp. 131–158).", "A monk John of Beersheba wrote to Barsanuphius of Gaza in the 520s (letters, to cite)."],
   alt:""},
  {site:"wells", status:"draft",
   shows:"Around 1225 Beersheba was known for its seven wells. In 1838 Robinson found two deep ones, and ruins on the hills above.", claim:"The Byzantine town lived on into the 7th century and was still used under the Umayyads, but no buildings of the Islamic period have been found. For a thousand years Bir al-Sabʿ was a place of wells and ruins, where the Bedouin of the Negev watered their flocks. The American scholar Edward Robinson came here on 12 April 1838.",
   quote:"Upon its northern side, close upon the bank, are two deep wells, still called Bîr es-Seba', the ancient Beersheba. We had entered the borders of Palestine! … Ascending the low hills North of the wells, we found them covered with the ruins of former habitations, the foundations of which are still distinctly to be traced, although scarcely one stone remains upon another.",
   where:"E. Robinson and E. Smith, Biblical Researches in Palestine, Mount Sinai and Arabia Petraea, vol. 1 (1841), pp. 300–301 (12 April 1838; checked in the archive.org scan).",
   also:[{quote:"والسبع: ناحية في فلسطين بين بيت المقدس والكرك فيه سبع آبار سمي الموضع بذلك", rtl:"ar",
     trans:"al-Sabʿ: a district in Palestine between Jerusalem and al-Karak. It has seven wells, and the place was named after them",
     where:"Yāqūt al-Ḥamawī (d. 1229), Muʿjam al-buldān, ed. Wüstenfeld, vol. III (1868), p. 34 (translation ours). He adds that it belonged to ʿAmr ibn al-ʿĀṣ, who lived there when he withdrew from public life."}],
   more:["The Early Islamic period: rooms by the 1967 church held Umayyad coins, which ‘ייתכן שמעידות על הכיבוש הערבי’ (‘may attest to the Arab conquest’) (IAA, Favissa 94); Umayyad and Abbasid finds but no buildings in Compound C (HA-ESI 122). When the town was given up is not fixed.", "Felix Fabri, a pilgrim of 1483, did not visit; he saw it from the road south of Gaza: ‘Bersabeae civitatem, quae terminum australem terrae sanctae facit, non longe ad dexteram habuimus’ (‘we had the city of Bersabee, which marks the southern boundary of the Holy Land, not far off on our right’): Evagatorium, ed. Hassler, vol. III (1849), p. 406.", "Robinson (p. 303) notes that travellers of the 14th century passed here; two of them say it was then uninhabited, ‘but some of the churches were still standing’.", "The wells shown as ‘Abraham's Well’ today are one of the old wells of the wadi; whether it is one of Robinson's two is to check."],
   alt:""},
  {site:"town", status:"draft",
   photo:{src:FP+"EarlyBeersheba2.jpg?width=960", find:true, caption:"The new Ottoman town of Bir al-Sabʿ seen from the south, 1902.", credit:"Alois Musil, public domain, via Wikimedia Commons", href:C+"EarlyBeersheba2.jpg"},
   shows:"A Czech scholar who came in August 1902 saw the new Ottoman town going up, with stone houses replacing tents. The photo is from the same year.", claim:"In 1899–1900 the Ottoman government made Beersheba the seat of a new district (kaza) for the Bedouin of the Negev and built a town by the wells: a government house (saraya), a mosque, a grid of streets, and during the First World War a railway station. By 1914 it had about 1,000 people.",
   quote:"Bir es-Seba' wächst von Tag zu Tag; heuer baut man bereits anstatt der Zelte stattliche Häuser, die eine schöne Straße vom Seraja zum Talbette bilden. Beim Regierungsgebäude hat man einen Garten angelegt …",
   trans:"Bir es-Sebaʿ grows from day to day; this year they are already building fine houses instead of tents, forming a handsome street from the Seraya to the wadi bed. A garden has been laid out by the government building …",
   transNote:"translation ours",
   where:"Alois Musil, Arabia Petraea II: Edom, part 2 (Vienna, 1908), p. 66, on his visit of August 1902 (checked in the archive.org scan). The photograph above is his Fig. 41, ‘Bir es-Seba' von Süden’, p. 65.",
   also:[{photo:{src:FP+"BeershebaSerai00138v.jpg?width=960", find:true, caption:"The government house (saraya) of Beersheba, about 1917. It is now the Negev Museum of Art.", credit:"American Colony Photo Department, public domain, via Wikimedia Commons", href:C+"BeershebaSerai00138v.jpg"},
     where:"American Colony photograph album (Library of Congress / Matson collection; number to check)."}],
   more:["The founding: an order of the Ministry of the Interior of 13 Safer 1317 (23 June 1899) to set up a town at Beersheba near Gaza and appoint officials (Ottoman Archives, BOA DH.TMIK.S 25/62; the catalogue's summary, via OpenJerusalem; the Ottoman wording still to read). The state yearbook printed in 1900 (salname of 1318 AH) does not yet list the kaza; a ‘kaza of Beersheba’ with its own council appears in a Jerusalem document of September 1901; the yearbook of 1322 AH (1904/05), p. 832, lists ‘بئر السبع قضاسى’, a first-class kaza under the kaymakam Hamdi Bey, made up ‘chiefly’ of the ʿAzazme, Jabarat, Tarabin, Hanajra and one more tribe. So: ordered 1899, organised from 1900.", "The first governors (Ismaʿil Kamal Bey; Muhammad Carullah Efendi from 1901; Hamdi Bey from 1903) as given by Y. Ben-David and others; Z. Kurşun, Y. Avcı and A. İ. Aydın (Middle Eastern Studies, 2026) give 1900 for the kaza and July 1901 for the purchase of 2,000 dunams from the ʿAzazme for the town.", "Population 300 (1902), 800 (1911), about 1,000 in 200 houses (1914): figures as cited on Wikipedia, sources to check.", "The railway station was opened on 30 October 1915, with Jamal Pasha present (to anchor; photographs of the first train are on Commons).", "The Great Mosque: ‘built in 1906’, with ‘Arab Bedouin sheikhs’ paying half (Adalah, 2011, an advocacy summary); the building inscription is still to read."],
   alt:"Why the Ottomans built the town: to hold the south against British Egypt after the Sinai boundary dispute, and to settle and tax the Bedouin. Scholars weigh these differently; some call it ‘the first Bedouin city’ (A. Abu-Rabia)."},
  {site:"town", status:"draft",
   photo:{src:FP+"Beersheba_1917.jpg?width=960", find:true, caption:"The town of Beersheba in 1917, taken by the Australian Light Horse on 31 October 1917.", credit:"Australian War Memorial, public domain, via Wikimedia Commons", href:C+"Beersheba_1917.jpg"},
   shows:"Australian horsemen rode into Beersheba on 31 October 1917, in Allenby's own report. Five years later the town had 2,356 people, most of them Muslim.", claim:"On 31 October 1917 Allenby's army took Beersheba and its wells; the charge of the Australian 4th Light Horse Brigade ended the day. Under British rule it was the town of the Beersheba district: 2,356 people in 1922 and 2,959 in 1931, almost all Muslim.",
   quote:"Beersheba: Mohammedans 2,012; Jews 98; Christians 235; Druses 11; total 2,356",
   transNote:"the figures of the table, in its own words",
   where:"Palestine: Report and General Abstracts of the Census of 1922, ed. J. B. Barron (1923), Table III, ‘Population of Municipal Areas’ (checked on the scan). The 1931 census: Beersheba town, 545 occupied houses, 2,959 people (Moslems 2,791, Christians 152, Jews 11, Bahais 5): E. Mills, Census of Palestine 1931: Population of Villages, Towns and Administrative Areas (1932), p. 7.",
   also:[{quote:"In the evening, however, a mounted attack by Australian Light Horse, who rode straight at the town from the east, proved completely successful. They galloped over two deep trenches held by the enemy just outside the town, and entered the town at about 7 p.m., capturing numerous prisoners.",
     where:"General Allenby's despatch of 16 December 1917, Fourth Supplement to the London Gazette no. 30492 (published 25 January 1918), p. 1189."}],
   more:["The battle, in the Australian official history: ‘Over the last few hundred yards Lawson's men galloped untouched; the Turks, surprised and bewildered at the sheer audacity of the charge, had failed to change the sights on their rifles’ (p. 397). On the town's people: ‘Already Beersheba had the appearance of a deserted town; the native population had fled some hours earlier’ (p. 405). H. S. Gullett, The Australian Imperial Force in Sinai and Palestine (Official History, vol. VII), ch. XXIII, page numbers of the Australian War Memorial's free copy (10th ed., 1941).", "The Commonwealth War Graves cemetery at the edge of the old town holds the soldiers who fell here.", "Aref al-Aref, the British district officer, wrote the history of the town and its tribes (Taʾrikh Bir al-Sabʿ wa-qabaʾiliha, 1934; a free scan is at Birzeit University's FADA repository, still to read).", "The Jews of the town left after 1929 and 1936 (Wikipedia, to anchor)."],
   alt:""},
  {site:"town", status:"draft", contested:true,
   photo:{src:FP+"D283-042.jpg?width=960", caption:"‘War of Independence, battle for Beer Sheva. In the photo, the mosque in Beer Sheva’: Israeli government photograph, 22 October 1948.", credit:"David Eldan, Government Press Office, public domain, via Wikimedia Commons", href:C+"D283-042.jpg"},
   shows:"Six voices on the fall of Beersheba: an Israeli commander who testified that he ordered people on the streets killed, Palmach veterans, a Bedouin woman, Ben-Gurion's diary, a news report and a Palestinian historian. Several say that most people had fled the bombing and that those who stayed were taken away. They differ sharply on what was done to them.", claim:"Egyptian forces held Beersheba from May 1948. On 21 October 1948, in Operation Yoav, Israeli forces took the town in a few hours. Most of its people had left before; those who remained were sent to Gaza and to Hebron, and the town's Arab population was gone. An Israeli commander, in testimony first published in 2026, says he ordered killings in the streets; a Bedouin woman remembers people put on trucks to Gaza.",
   quote:"I conquered the city. In mopping up that area, I gave an order to annihilate anyone who appeared in the street, whether they resisted or did not resist. An order was given to destroy everything. After the conquest of the police station – after the surrender – the murder stopped. … Then an order was given to the people to go to Hebron.",
   transNote:"English as published by Haaretz; the Hebrew transcript still to see",
   where:"Yisrael Carmi, an Israeli battalion commander, testifying in the trial of Shmuel Lahis (1949); as reported by A. Raz, Haaretz, 27 February 2026 (the Hebrew transcript not yet seen; another English report of the same article, The New Arab, words it differently). The Palmach veterans' account gives Carmi as commander of Battalion 9 of the Negev Brigade in the attack. An Israeli commander's own words, given in a military court.",
   also:[{quote:"בשעה 09:30 יצא המפקד המצרי את דלת הבניין כשידיו מורמות. אחריו צעדו כשבעים חיילים מצריים", rtl:"he",
     trans:"At 09:30 the Egyptian commander came out of the building with his hands raised. About seventy Egyptian soldiers followed him",
     where:"Palmach veterans' history site (Dor HaPalmach), ‘The capture of Beersheba by the Negev Brigade, Operation Moshe’ (translation ours). It says that about half of the town's some 4,000 people fled after Israeli air raids from 15 October, and that grenades thrown into the prisoners' pen by ‘French Commando’ soldiers and looting by the brigade's soldiers ‘clouded the success of the operation’. An Israeli veterans' account, not a document of 1948."},
    {quote:"On one of the nights we suddenly saw that the Jews entered al-Seba. They started putting people on trucks and sending them to Gaza. … The city surrendered quickly, without war or resistance.",
     transNote:"English of Zochrot (translated by T. Fried)",
     where:"Hajja Rukayya al-Sanaʿ, a woman of the al-Sanaʿ tribe, from Laqiya, interviewed in April 2006 by R. Jereis and H. Alsanah for Zochrot. In her own words: ‘We didn't live long in al-Seba. We lived on the periphery … In al-Seba we had seven houses.’ A Bedouin woman's memory, told 58 years later."},
    {quote:"In Beersheva we took about 70 POWs. [They'd] destroyed most of the buildings, and barricaded themselves in the government and police buildings.",
     transNote:"English of the Ben-Gurion Archive; the Hebrew not yet seen",
     where:"David Ben-Gurion's diary, 21 October 1948 (Ben-Gurion Archive, Sde Boker, online). On 22 October he wrote: ‘the conquest of Beersheva is of great value – the Bible has given it worldwide renown.’ The Israeli prime minister's own diary at the time."},
    {quote:"An official spokesman revealed that the Beersheba attack came after several days of softening-up operations and after the majority of the 3,000 inhabitants had fled.",
     where:"Jewish Telegraphic Agency, ‘Beersheba Taken by Israeli Army’, 22 October 1948, reporting the Israeli communiqué (‘entire town is in our hands’). An Israeli announcement of the day, as a news agency gave it."},
    {quote:"وحمل اليهود الشيوخ والنساء والاطفال الذين بقوا في المدينة ولم يبرحوها. حملوهم في سياراتهم. فنقلوهم إلى مستعمرة (بيروت اسحق) القريبة من غزة. وهناك تركوهم دون ان يسمحوا لهم بحمل شيء من امتعتهم. فجاء المصريون واخذوهم الى غزة.", rtl:"ar",
     trans:"The Jews took the old people, women and children who had stayed in the town and not left it. They carried them in their vehicles to the settlement of Be'erot Yitzhak, near Gaza, and left them there without allowing them to take any of their belongings. The Egyptians came and took them to Gaza.", transNote:"Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.",
     where:"ʿĀrif al-ʿĀrif, al-Nakba, vol. 3, p. 737 (scan on Palestine Remembered). A Palestinian historian, writing in the 1950s from interviews. He adds, from the town's school principal, that the Egyptians at first refused to accept them for fear of spies. Earlier (p. 736) he writes that most of the people had fled during the bombing."}],
   more:["Morris on the capture: ‘The operational order had called for the “conquest of Beersheba, occupation of outposts around it, [and] demolition of most of the town” – but did not state explicitly what was to be done with the inhabitants. Mass flight from the town had begun already on 19 October … following repeated IAF bombing raids’; about 200 men and 150 women and children were held in the police fort, and ‘apparently on 25 October’ the women and children, with ‘several dozen old men and cripples’, were ‘trucked to the border with Gaza’ (B. Morris, The Birth of the Palestinian Refugee Problem Revisited, 2004, pp. 466–467, read only as quoted in Zochrot's booklet Remembering Bir al-Saba', 2006; Morris's own pages to check).", "The IDF's own summary gives 6 soldiers killed and 21 wounded in the capture (idf.il). The Hebrew daily Davar of 22 October 1948 led with ‘באר־שבע נכבשה’ (‘Beersheba captured’; the article still to read).", "Salman Abu Sitta, then a boarding pupil in the town, remembers being sent home in April 1948 by his headmaster, ‘because he could no longer protect us’ (Al-Ahram Weekly; seen only in a search index).", "The 1947 UN partition plan placed Beersheba in the Arab state (UNGA resolution 181, map; to quote).", "The UN Security Council, without naming Beersheba, called on the parties ‘To withdraw those of their forces which have advanced beyond the positions held on 14 October’ (S/RES/61, 4 November 1948), then called for an armistice ‘in all sectors of Palestine’ (S/RES/62, 16 November 1948). The Israel–Egypt armistice of 24 February 1949 left Beersheba in Israel.", "Israelis mark 21 October as the liberation of Beersheba; the Negev Brigade monument by Dani Karavan stands above the city (to anchor)."],
   alt:"Who says what. In Israel the capture of Beersheba on 21 October 1948 is remembered as a victory of the War of Independence that broke the Egyptian hold on the Negev; the town's people are said to have mostly fled with the Egyptian army. Palestinians remember Bir al-Sabʿ among the towns lost in the Nakba (the catastrophe) of 1948: its people were expelled to Gaza and Hebron and not allowed to return. Carmi's testimony, made public in 2026, describes killing in the streets before the surrender; Rukayya al-Sanaʿ, from Laqiya near the town, remembers expulsion by truck but says the town surrendered without a fight. Ben-Gurion's diary and the Israeli announcement say most people had already fled. The published words of a refugee who lived in the town itself are still to find (Zochrot holds video testimonies, not yet transcribed)."},
  {site:"town", status:"draft",
   photo:{src:FP+"Beer_Sheva_Aerial_View.jpg?width=960", find:true, caption:"Beersheba from the air, 2012.", credit:"Amos Meron, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Beer_Sheva_Aerial_View.jpg"},
   shows:"Beersheba in 2012, a city spread far beyond the old Ottoman grid.", claim:"After the war Beersheba was resettled by Jewish immigrants, many from Arab countries and later from the former Soviet Union and Ethiopia, and grew into the main city of the Negev: some 22,000 people in 1956 and about 224,000 today, with Ben-Gurion University (from 1969). The Ottoman grid is its old town.",
   where:"General knowledge (the photo); population from Israel's Central Bureau of Statistics (2024: 223,587, as cited; to check).",
   more:["The Great Mosque of 1906 was not used for prayer after 1948: a prison and court until 1953, then a museum. On 22 June 2011 Israel's Supreme Court (HCJ 7311/02, Justices Jubran and Procaccia, Justice Naor dissenting), on a petition by Bedouin citizens' groups, ruled that it be opened as a museum of ‘Islamic culture’, not a general museum and not a mosque (as reported by Adalah, counsel for the petitioners; the Hebrew ruling not yet seen).", "Bedouin citizens of Israel live in and around the city, in towns founded by the state and in villages it does not recognise (to anchor)."],
   alt:"For Israelis Beersheba is the capital of the Negev, the city Ben-Gurion wanted to build in the desert. For Palestinians it is Bir al-Sabʿ, a town of 1948 whose people became refugees; the closed mosque is the sign of that loss. See the 1948 card."}
];

const TEL = [34.84083, 31.24472];     // Tel Beer Sheva (Tell es-Sabʿ), en.wikipedia
const OLD = [34.78784, 31.24070];     // the Ottoman grid / old city, he.wikipedia
const SITES = [
  {id:"chalco", at:[34.77528, 31.23375], side:"left", phases:[
    {from:-4500, to:-3600, name:"Bir Abu Matar and Bir Safadi (Copper Age villages)", state:"active", blurb:"Villages of pits and underground rooms on the banks of the wadi. Position: Bir Abu Matar (en.wikipedia).", basis:"Excavations of J. Perrot (1950s). See the Chalcolithic card."}
  ]},
  {id:"tel", at:TEL, side:"left", phases:[
    {from:-1150, to:-586, name:"Beersheba (Tel Beer Sheva)", state:"active", blurb:"A small walled town of Judah, destroyed about 700 BCE."},
    {from:-586, to:-63, name:"Tel Beer Sheva (forts)", state:"active", blurb:"Small Persian and Hellenistic forts on the old mound."},
    {from:-63, to:324, name:"Tel Beer Sheva (Roman fort)", state:"active", blurb:"A fort on the mound in the Herodian and Roman period.", basis:"Excavation reports (to cite)."},
    ...perPeriod(324, 1949, {name:"Tell es-Sabʿ (ruin)", state:"ruin", blurb:"The ruined mound east of the wells.", basis:"The mound itself; identified with biblical Beersheba by the excavators (see the Iron Age card)."}),
    ...perPeriod(1949, 2027, {name:"Tel Beer Sheva (ruin, national park)", state:"ruin", blurb:"Excavated 1969–76 and later; a national park and, since 2005, a World Heritage site with Megiddo and Hazor.", basis:"General knowledge; UNESCO 2005 (to anchor)."})
  ]},
  {id:"town", at:OLD, side:"right", phases:[
    {from:-63, to:324, name:"Berosaba (village and garrison)", state:"active", blurb:"A large village by the wells, with a Roman garrison. Position approximate."},
    {from:324, to:637, name:"Berosaba", state:"active", blurb:"A Byzantine town with churches and a military camp."},
    {from:637, to:1900, name:"Bir al-Sabʿ (ruins)", state:"ruin", blurb:"The ruins of the Byzantine town, on the low hills north of the wells.", basis:"Robinson (1838): see the Wells and ruins card."},
    {from:1900, to:1917, exactTo:true, name:"Bir al-Sabʿ (Ottoman town)", state:"active", blurb:"The new seat of the Ottoman district: saraya, mosque, streets on a grid."},
    {from:1917, to:1948, exactFrom:true, exactTo:true, name:"Beersheba / Bir al-Sabʿ", state:"active", blurb:"The town of the Beersheba district under the Mandate, a few thousand people."},
    {from:1948, to:1949, exact:true, name:"Bir al-Sabʿ / Beersheba (taken 21 October 1948)", state:"active", blurb:"Held by Egyptian forces, then taken by Israel; its Arab people expelled or fled."},
    ...perPeriod(1949, 2027, {name:"Beersheba (Be'er Sheva)", state:"active", blurb:"The Israeli city of the Negev; the Ottoman grid is its old town."})
  ]},
  {id:"wells", at:[34.79308, 31.23723], side:"right", phases:[
    ...perPeriod(637, 1949, {name:"The wells of Bir es-Sabʿ", state:"active", blurb:"Old stone-lined wells on the north bank of Wadi es-Sabʿ, used by the Bedouin. Position: the well shown today as Abraham's Well.", basis:"Robinson (1838)."}),
    ...perPeriod(1949, 2027, {name:"Abraham's Well (visitor centre)", state:"active", blurb:"An old well of the wadi, shown as Abraham's well, with a visitor centre.", basis:"General knowledge (to anchor)."})
  ]},
  {id:"mosque", at:[34.78800, 31.24180], side:"left", phases:[
    {from:1906, to:1917, exactTo:true, name:"Great Mosque of Bir al-Sabʿ", state:"active", blurb:"The town's mosque, built in the first years of the Ottoman town (c. 1906; the building inscription is still to read). Position approximate, beside the saraya.", known:"consensus", basis:"He.wikipedia, Great Mosque of Beersheba (to anchor)."},
    {from:1917, to:1948, exactFrom:true, exactTo:true, name:"Great Mosque of Bir al-Sabʿ", state:"active", blurb:"The mosque of the Mandate town; Aref al-Aref (1934) praises its minaret.", basis:"Aref al-Aref (1934), as quoted on he.wikipedia (to check)."},
    {from:1948, to:1949, exact:true, name:"Great Mosque of Bir al-Sabʿ", state:"active", blurb:"Photographed by the Israeli army a day after the capture (see the 1948 card)."},
    ...perPeriod(1949, 2027, {name:"The Great Mosque (museum)", state:"ruin", blurb:"Not used for prayer since 1948: a prison and court, then a museum; since 2011 a museum of Islamic culture by order of Israel's Supreme Court. Contested.", basis:"HCJ 7311/02, 22 June 2011 (as reported by Adalah). See the Israel card."})
  ]}
];

const CITY_NAMES = [
  {from:-4500, to:-3600, name:"(Beersheba villages)"},
  {from:-3600, to:-1150, name:"(no town)"},
  {from:-1150, to:-63,   name:"Beersheba"},
  {from:-63,   to:637,   name:"Bersabee · Berosaba"},
  {from:637,   to:1900,  name:"Bir al-Sabʿ (wells and ruins)"},
  {from:1900,  to:1948,  name:"Bir al-Sabʿ · Beersheba"},
  {from:1948,  to:1949,  name:"Bir al-Sabʿ · Beersheba"},
  {from:1949,  to:2027,  name:"Beersheba · Be'er Sheva"}
];

// All outlines are rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:-4500, to:-3600, ring:oval(34.7760, 31.2335, 0.0020, 0.0012)},
  {cls:"walled", from:-1150, to:-586,  ring:oval(34.8408, 31.2447, 0.0010, 0.0008)},
  {cls:"town",   from:-63,   to:324,   ring:oval(34.7900, 31.2400, 0.0030, 0.0022)},
  {cls:"town",   from:324,   to:637,   ring:oval(34.7895, 31.2410, 0.0045, 0.0035)},
  {cls:"town",   from:1900,  to:1948,  ring:oval(34.7878, 31.2407, 0.0030, 0.0022)},
  {cls:"sprawl", from:1949,  to:2027,  ring:oval(34.7950, 31.2600, 0.0450, 0.0300)}
];

const NAMES = [
  {form:"בְּאֵר שֶׁבַע Be'er Sheva", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he",
   quote:"עַל־כֵּן קָרָא לַמָּקוֹם הַהוּא בְּאֵר שָׁבַע כִּי שָׁם נִשְׁבְּעוּ שְׁנֵיהֶם", trans:"hence that place was called Beer-sheba, for there the two of them swore an oath", where:"Genesis 21:31",
   note:"Genesis explains the name twice: from Abraham's oath with Abimelech and the seven ewes (21:28–31), and from Isaac's oath and well Shibʿah (26:33). ‘Well of the oath’ or ‘well of seven’."},
  {form:"Βηρσαβεε Bersabee", lang:"Greek (Septuagint, Eusebius)", when:"From the 3rd c. BCE",
   anchor:"The Greek Bible's spelling, used by Eusebius' Onomasticon (Klostermann 1904, p. 50), who adds that the well of the oath is ‘now called Bērosoba’ (p. 166)."},
  {form:"Βηροσσαβα Berosaba", lang:"Greek", when:"Roman and Byzantine",
   quote:"Βηρσαβέε ἡ νῦν Βηροσσάβα", trans:"Bersabee, now Berosaba", where:"The Madaba mosaic map (6th century), legend no. 104"},
  {form:"بئر السبع Bir al-Sabʿ", lang:"Arabic", when:"From the Islamic period", rtl:"ar",
   quote:"الذي قضى له ببئر السبع", trans:"who judged in his favour at Biʾr al-Sabʿ", where:"al-Ṭabarī (d. 923), Taʾrīkh al-rusul wa-l-mulūk, of Abraham (OpenITI text of a Beirut edition, vol. 1, pp. 129–130; the Leiden page still to find)",
   note:"The earliest Arabic form found so far. Yāqūt (d. 1229) has just al-Sabʿ, ‘named after’ its ‘seven wells’; Robinson (1841, p. 300) heard ‘Bîr es-Seba'’. The Ottoman town of 1900 took the name."},
  {form:"באר שבע Be'er Sheva", lang:"Hebrew", when:"From 1948",
   anchor:"The Israeli city's official name (Be'er-Sheva), taken from the Bible (general knowledge)."}
];
const NAME_MORE = [
  "The name stayed with the wells on Wadi es-Sabʿ, not with the ruined mound, which was called Tell es-Sabʿ. That is how the Iron Age town came to be identified 4 km from the modern city.",
  "Joshua 19:2 lists ‘Beer-sheba, and Sheba’ (or ‘Beer-sheba, that is Sheba’); the Greek reads ‘Bersabee and Samaa’. Ibn Ezra and Rashbam took Genesis' two stories to refer to two places."
];
const NAME_ALT = "Whether the name meant ‘well of the oath’ or ‘well of seven’ is the question Genesis itself plays on; the Arabic sabʿ can mean both ‘seven’ and ‘lion’.";

ATLAS.addCity({
  id: "beersheba", name: "Beersheba", title: "Beersheba and Bir al-Sabʿ through time",
  tri: [{t:"באר שבע", lang:"he"}, {t:"بئر السبع", lang:"ar"}, {t:"Beersheba · Bir al-Sabʿ"}],
  center: [34.8135, 31.2440], zoom: 13.0, start: 0.2,
  labelAt: [34.8170, 31.2560], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Be'er Sheva · Bersabee · Berosaba · Bir al-Sabʿ · Beersheba"
});
})();
