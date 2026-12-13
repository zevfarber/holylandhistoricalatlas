// Akko (Acre): city data for the shared beta atlas map.
// 13 Dec 2026: own stops added for 1104, 1291 and 1948 (Zev, 12 Dec: every removal or flight, any period); 1948 bare frame until both sides anchored.
// Copied from beta/akko/index.html at commit 6ba4f00 (7 Dec 2026). Edit Akko's data here from now on.
(function(){
const STOPS = [
  {name:"Middle Bronze", from:-2000, to:-1550, ruler:"Canaanite city-states", tint:"#d9c58f", note:"Akko becomes a fortified city on the mound east of the later town, defended by a great earthen rampart; ships anchor at the river mouth to the south."},
  {name:"Late Bronze",   from:-1550, to:-1200, ruler:"Egyptian New Kingdom", tint:"#e2b684", note:"The mound city sits inside Egypt's sphere in Canaan."},
  {name:"Iron Age",      from:-1200, to:-539,  ruler:"Phoenician kings (Sidon), then Assyria's vassals", tint:"#cba3b3", note:"A Phoenician port town, still centred on the mound."},
  {name:"Persian",       from:-539,  to:-332,  ruler:"Achaemenid Empire", tint:"#b9c79c", note:"Settlement starts to move down to the peninsula and its harbour."},
  {name:"Hellenistic",   from:-332,  to:-63,   ruler:"Ptolemies, then Seleucids", tint:"#a7c4d2", note:"The city is refounded as Ptolemais and the mound empties."},
  {name:"Roman",         from:-63,   to:324,   ruler:"Roman Empire", tint:"#d8a898", note:"A Roman colony spreads across the plain behind the harbour."},
  {name:"Byzantine",     from:324,   to:638,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"A Christian city with its own bishop."},
  {name:"Early Islamic", from:638,   to:1104,  ruler:"The caliphates", tint:"#a6cdb0", note:"The town contracts to the peninsula; the harbour is rebuilt."},
  {name:"1104", from:1104, to:1105, exact:true, ruler:"Kingdom of Jerusalem", tint:"#d6c2a0", note:"King Baldwin I, with a Genoese fleet, takes Akko after a siege. Its Muslim people are allowed to leave under the surrender terms; the chroniclers say some were attacked and robbed as they went."},
  {name:"Crusader",      from:1105,  to:1291,  ruler:"Kingdom of Jerusalem", tint:"#e5c686", note:"The kingdom's chief port, and its capital after 1191."},
  {name:"1291", from:1291, to:1292, exact:true, ruler:"Mamluk Sultanate", tint:"#d6c2a0", note:"The Mamluk sultan al-Ashraf Khalīl takes Akko by storm after a siege of six weeks. Many of its Frankish people are killed or taken captive; others flee by sea to Cyprus. The city is razed."},
  {name:"Mamluk",        from:1292,  to:1517,  ruler:"Mamluk Sultanate", tint:"#cdb8a2", note:"The city is razed in 1291 and lies largely in ruins."},
  {name:"Ottoman",       from:1517,  to:1918,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"Rebuilt and walled in the eighteenth century."},
  {name:"British Mandate",from:1918, to:1948,  ruler:"British Mandate for Palestine", tint:"#d8b4b4", note:"A new town grows north of the walls."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In May 1948 Jewish forces take Akko, and most of its Arab people flee or are driven out. How and why this happened is told differently. The accounts are being gathered; each side's account will be shown here, in its own words, once it is anchored."},
  {name:"State of Israel",from:1949, to:2026,  ruler:"State of Israel", tint:"#b4c6e0", note:"The modern city surrounds the walled Old City."}
];

// ---------- How we know: one anchor per period (Dec 7, 2026) ----------
// The bar for each period: anchor that the city existed then, where it stood, and who ruled it. Nothing more for now.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and named, not yet checked.
const PERIOD_ANCHORS = [
  {site:"tel", photo:{src:"https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Tel_Akko_July_2011_%282%29.JPG/960px-Tel_Akko_July_2011_%282%29.JPG", caption:"Tel Akko today: the mound's steep slope, seen from the park below. A photo of the rampart itself is still to come.", credit:"Hanay, CC BY-SA 3.0", href:"https://commons.wikimedia.org/wiki/File:Tel_Akko_July_2011_(2).JPG"}, status:"checked", claim:"Akko was already a fortified city, on the mound east of today's Old City (Tel Akko), defended by a massive earthen rampart, at least on the north.",
   where:"Tel Akko, in place. Excavated remains.",
   more:["M. Dothan, ‘Acco’, NEAEHL vol. 1 (1993), pp. 17–20.", "M. Artzy et al., ‘The Effects of Coastline and River Changes on Anchorages, Harbours, and Habitation Patterns: the case of Akko’, in S. Demesticha & L. Blue (eds), Under the Mediterranean I (Sidestone, dated 2020, issued 2021), pp. 267–278, at p. 268: in the north the rampart reached over 25 m high and 60 m wide.", "The name: Egyptian Execration Texts of the 19th–18th c. BCE curse ‘the prince of ʿkj’ (G. Posener, Princes et pays d’Asie et de Nubie, 1940, E 49, p. 87). Posener calls the reading likely but not certain."],
   alt:"The rampart was long drawn as a ring; Artzy et al. (p. 268) say it ‘did not surround the site’ and was not oval. In Middle Bronze IIB–C the city seems to have shrunk to the acropolis (Dothan, pp. 19–20)."},
  {site:"tel", status:"draft", claim:"Akko was a city-state under Egypt. Its ruler, Satatna, wrote to Pharaoh calling himself the ruler of Akka and Pharaoh's servant.",
   quote:"lú iri ak-ka^ki ARAD₂-ka", trans:"the man of the city of Akka, your servant", transNote:"word-for-word gloss",
   where:"Amarna letter EA 233, obverse line 5. Clay tablet found at el-Amarna, Egypt; Egyptian Museum, Cairo (CM 04767). Transliteration: CDLI P270996.",
   more:["EA 234 (Berlin, VAT 1641), from the same ruler: ‘Look, Akka is like the city of Magdalu in Egypt’ (rev. 12–14).", "EA 8 (Berlin, VAT 152): the king of Babylon complains that men of ‘Šutatna son of Šaratum of Akka’ killed his merchants in Canaan.", "W. L. Moran, The Amarna Letters (1992), EA 233–235.", "Where: the Late Bronze city is on the same mound (Dothan, NEAEHL vol. 1, pp. 16–20; to check).", "Akka is also no. 47 in Thutmose III's list of Canaanite towns at Karnak."],
   alt:"Whether Šutatna (EA 8), Satatna (EA 233–234) and Zitatna (EA 235) are one man, or father and son, is debated."},
  {site:"tel", photo:{src:"https://upload.wikimedia.org/wikipedia/commons/7/75/Taylor_Prism%2C_British_Museum.jpg", caption:"The Taylor Prism, one of the copies of Sennacherib's annals that name Akko.", credit:"Gary Todd, CC0", href:"https://commons.wikimedia.org/wiki/File:Taylor_Prism,_British_Museum.jpg"}, status:"draft", claim:"In 701 BCE Akko was one of the walled cities of Lulî, king of Sidon, that submitted to Sennacherib of Assyria.",
   quote:"URU.ú-šu-ú URU.ak-zi-bi URU.ak-ku-ú", trans:"Ušû, Akzibu, (and) Acco",
   where:"Sennacherib's annals, col. ii line 43, the end of a list of Lulî's cities, which ‘bowed down at my feet’. Clay prisms from Nineveh: the Oriental Institute Prism (Chicago, OIM A 2793) and the Taylor Prism (British Museum, BM 91032).",
   more:["A. K. Grayson & J. Novotny, The Royal Inscriptions of Sennacherib, RINAP 3/1 (2012), text 22 ii 43; online at ORACC (Q003496).", "The earliest copy, closest to the event: the Rassam Cylinder (700 BCE), RINAP 3/1 text 4, line 33.", "Where: the Iron Age city is still on the mound (Dothan, NEAEHL vol. 1; to check)."],
   alt:"Older translations render the name as Acre (e.g. Cogan)."},
  {site:"tel", status:"draft", claim:"Under Persian rule, Akē was where the Persian army gathered for its campaign against Egypt, in the 370s BCE.",
   quote:"τῆς δὲ τῶν Περσῶν δυνάμεως ἀθροισθείσης εἰς πόλιν Ἄκην, ἠριθμήθησαν τῶν μὲν βαρβάρων εἴκοσι μυριάδες, ὧν ἦρχε Φαρνάβαζος", trans:"When the Persian army had assembled at the city of Acê it numbered two hundred thousand barbarians under the command of Pharnabazus",
   where:"Diodorus Siculus, Library of History 15.41.3 (written 1st c. BCE), under the archon year 374/3 BCE. Translation: C. L. Sherman, Loeb Classical Library vol. 7 (1952).",
   more:["Where: the city is still on the mound; the move to the peninsula comes in the 3rd–early 2nd c. BCE (Artzy et al., p. 268)."],
   alt:"Diodorus wrote three centuries later and his army sizes are usually inflated; the anchor here is the place, not the number."},
  {site:"town", photo:{src:"https://upload.wikimedia.org/wikipedia/commons/5/56/Coin_of_Demetrius_II_Nicator%2C_Ptolemais_in_Phoenicia_mint.jpg", caption:"A coin of the Seleucid king Demetrius II, struck at the royal mint of Ptolemais.", credit:"Classical Numismatic Group, public domain", href:"https://commons.wikimedia.org/wiki/File:Coin_of_Demetrius_II_Nicator,_Ptolemais_in_Phoenicia_mint.jpg"}, status:"draft", claim:"Now called Ptolemais, the city was a royal meeting place: around 150 BCE Ptolemy VI of Egypt married his daughter to the Seleucid king Alexander Balas there.",
   quote:"καὶ εἰσῆλθον εἰς Πτολεμαΐδα ἔτους δευτέρου καὶ ἑξηκοστοῦ καὶ ἑκατοστοῦ … καὶ ἐποίησε τὸν γάμον αὐτῆς ἐν Πτολεμαΐδι", trans:"they came unto Ptolemais in the hundred threescore and second year … and celebrated her marriage at Ptolemais",
   where:"1 Maccabees 10:57–58 (written late 2nd c. BCE). Greek: Brenton's edition (1851); English: King James Apocrypha. Year 162 of the Seleucid era is 151/150 BCE.",
   more:["Seleucid rule: Polybius 5.61–62 has Antiochus III take Ptolemais in 219 BCE, for a time; 2 Maccabees 13:24–25 has a Seleucid governor ‘from Ptolemais’ in 163/2 BCE.", "Where: in this period the town moves from the mound to the peninsula (Artzy et al., p. 268)."],
   alt:"The usual date of about 200 BCE for the final Seleucid takeover is a scholarly inference from the battle of Panium; no ancient text names Ptolemais then."},
  {site:"town", photo:{src:"https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Monnaie_-_Bronze%2C_Ak%C3%A9_-_btv1b85363780_%281_of_2%29.jpg/960px-Monnaie_-_Bronze%2C_Ak%C3%A9_-_btv1b85363780_%281_of_2%29.jpg", caption:"A bronze coin of Ptolemais under Nero (Bibliothèque nationale de France). The reverse shows a man ploughing with oxen, the usual image of a colony's founding; legend still to read.", credit:"BnF, public domain", href:"https://commons.wikimedia.org/wiki/File:Monnaie_-_Bronze,_Aké_-_btv1b85363780_(1_of_2).jpg"}, status:"draft", claim:"Under Claudius the city became a Roman colony.",
   quote:"colonia Claudi Caesaris Ptolemais, quae quondam Acce", trans:"a colony of Claudius Caesar, Ptolemais, which was once Acce",
   where:"Pliny the Elder, Natural History 5.75 (Mayhoff 5.19.75; older numbering 5.17.75), written c. 77 CE.",
   more:["The colony's coins under Nero show the founder ploughing the city boundary (BnF, Babelon 1525; public domain)."],
   alt:"The exact year of the foundation, within Claudius' reign, is debated."},
  {site:"town", status:"draft", claim:"Around 570 CE a Christian pilgrim found Ptolemais a respectable city with monasteries.",
   quote:"Et inde uenimus Ptolomaida. Ciuitas honesta, monasteria bona.", trans:"And from there we came to Ptolemais, a respectable city with good monasteries.",
   where:"The Piacenza Pilgrim (anonymous, c. 570 CE), Itinerary §2. P. Geyer (ed.), CSEL 39 (1898), p. 160.",
   more:["Its bishop Aeneas signed at the Council of Nicaea in 325 (‘Aeneas Ptolemaidos’, province of Phoenicia).", "The Bordeaux Pilgrim (333 CE) lists ‘Ciuitas Ptolomaida’ on the coast road (Geyer, p. 19)."], alt:""},
  {site:"harbour", photo:{src:"https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Island_of_the_flies%2C_Akko%2C_Israel_02.jpg/960px-Island_of_the_flies%2C_Akko%2C_Israel_02.jpg", caption:"The Tower of Flies on the harbour's eastern breakwater today. Whether the breakwater's foundations are Ibn Ṭūlūn's is a scholarly question.", credit:"Yuval Y, CC BY 3.0", href:"https://commons.wikimedia.org/wiki/File:Island_of_the_flies,_Akko,_Israel_02.jpg"}, status:"draft", claim:"In the late 9th century Ibn Ṭūlūn, ruler of Egypt, had a fortified harbour built at Akko; the geographer al-Muqaddasī says his own grandfather built it.",
   quote:"ثم ذكر له جدنا ابو بكر البناء", rtl:"ar", trans:"Then one mentioned to Ibn Tulun the name of my grandfather, Abu Bakr, the architect",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE), ed. M. J. de Goeje (1877), pp. 162–163. Translation: G. Le Strange, Palestine under the Moslems (1890), pp. 328–329.",
   more:["He describes the method: a breakwater laid on rafts of sycamore beams, with a great gate to the west and a chain across it at night."],
   alt:"Whether the harbour's surviving eastern breakwater (under the Tower of Flies) is Ibn Ṭūlūn's work is a scholarly question."},
  null,
  {site:"hosp", photo:{src:"https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Acre_-_Knights_Halls1.jpg/960px-Acre_-_Knights_Halls1.jpg", caption:"The Hospitallers' halls, still standing under the Ottoman citadel.", credit:"McKaby, CC BY-SA 4.0", href:"https://commons.wikimedia.org/wiki/File:Acre_-_Knights_Halls1.jpg"}, status:"draft", claim:"Under the Crusaders Akko was the chief city of the Frankish states, as both Muslim and Christian visitors say.",
   quote:"هي قاعدة مدن الافرنج بالشام", rtl:"ar", trans:"it is the capital of the Frankish cities in Syria", transNote:"literal translation",
   where:"Ibn Jubayr, Travels (he arrived on 18 September 1184), ed. W. Wright (1852), p. 306.",
   more:["Wilbrand of Oldenburg, who arrived on 25 August 1211, calls it ‘principalis et capitanea’, the principal and chief city of the Franks in Syria (Laurent 1864, p. 163).", "The Hospitallers' great halls still stand under the Ottoman citadel."], alt:""},
  null,
  {site:"town", status:"draft", claim:"After the Mamluk conquest of 1291 the city lay in ruins. The prince and historian Abu'l-Fidāʾ, who fought in the siege, says so.",
   quote:"وهى الآن خراب … وحضرت فتوحها", rtl:"ar", trans:"it is now in ruins … and I was present at its conquest",
   where:"Abu'l-Fidāʾ, Taqwīm al-buldān (c. 1321), ed. Reinaud & de Slane (1840), p. 243.",
   more:["In his chronicle (al-Mukhtaṣar, year 690) he adds that the sultan ordered Acre ‘demolished to the ground’."], alt:""},
  {site:"town", photo:{src:"https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Acre-C-185.jpg/960px-Acre-C-185.jpg", caption:"The al-Jazzār Mosque. The dated verse inscription is over its entrance (a legible photo is still to come).", credit:"Bukvoed, CC BY 4.0", href:"https://commons.wikimedia.org/wiki/File:Acre-C-185.jpg"}, status:"draft", claim:"Ẓāhir al-ʿUmar walled the city again around 1750, and Aḥmad Pasha al-Jazzār built its great mosque in 1781/2.",
   where:"Al-Jazzār Mosque, Akko Old City, in place. The last verse gives the date as a chronogram, 1196 AH (1781/2 CE). Text as printed by Arabic Wikipedia and Al Jazeera (2015); scholarly edition to find (Sharon, CIAP).",
   more:["Ẓāhir's walls: no primary source yet."], alt:""},
  {site:"town", status:"draft", claim:"The British census of 1922 counted 6,420 people in Acre, mostly Muslims, with a sizeable Christian minority.",
   image:"Scan to come: the census table for Acre.", where:"J. B. Barron, Palestine: Report and General Abstracts of the Census of 1922 (1923), Table III, p. 6: Muslims 4,883; Christians 1,344; Bahá'ís 102; Jews 78; Druze 13.",
   more:["The 1931 census counted 7,897 (E. Mills, Census of Palestine 1931: Population of Villages, Towns and Administrative Areas, 1932, p. 99).", "British forces took Acre on 23 September 1918: ‘At Acre the 13th Cavalry Brigade met with little opposition’ (Allenby's despatch, London Gazette, supplement 31087, p. 15188)."],
   alt:"1918 marks the British military occupation. Civil government began in 1920, and the Mandate formally took effect in 1923."},
  null,
  {site:"town", status:"draft", claim:"The Old City of Akko was inscribed on UNESCO's World Heritage List in 2001.",
   quote:"an exceptional picture of the layout and structures of the capital of the medieval Crusader Kingdom of Jerusalem", transNote:"criterion (iii), in the original English",
   where:"UNESCO World Heritage Committee, 25th session (Helsinki, 2001), decision 25 COM X.A; site no. 1042.",
   more:[], alt:""}
];


const CITY_NAMES = [
  {from:-500, to:-260, name:"Ake"},
  {from:-260, to:638,  name:"Ptolemais"},
  {from:638,  to:1104, name:"ʿAkkā"},
  {from:1104, to:1291, name:"Acre"},
  {from:1291, to:1918, name:"ʿAkkā"},
  {from:1918, to:1948, name:"Acre"},
  {from:1948, to:2027, name:"Akko · Acre"}
];
const CITY_LABEL_AT = [35.0638, 32.9212];
const OLD  = [[35.0668,32.9246],[35.0738,32.9243],[35.0746,32.9205],[35.0728,32.9183],[35.0692,32.9174],[35.0656,32.9186],[35.0652,32.9216],[35.0668,32.9246]];
const EXTENTS = [
  {cls:"walled", from:-2000, to:-200, ring:oval(35.0878, 32.9213, 0.0023, 0.0016)},
  {cls:"town",   from:-500,  to:-260, ring:[[35.0680,32.9232],[35.0735,32.9230],[35.0738,32.9200],[35.0720,32.9185],[35.0692,32.9178],[35.0665,32.9190],[35.0680,32.9232]]},
  {cls:"town",   from:-260,  to:638,  ring:[[35.0668,32.9262],[35.0790,32.9275],[35.0855,32.9255],[35.0860,32.9200],[35.0790,32.9185],[35.0728,32.9183],[35.0692,32.9174],[35.0656,32.9186],[35.0652,32.9216],[35.0668,32.9262]]},
  {cls:"town",   from:638,   to:1104, ring:OLD},
  {cls:"walled", from:1104,  to:1291, ring:[[35.0668,32.9246],[35.0775,32.9248],[35.0780,32.9200],[35.0728,32.9183],[35.0692,32.9174],[35.0656,32.9186],[35.0652,32.9216],[35.0668,32.9246]]},
  {cls:"walled", from:1200,  to:1291, ring:[[35.0672,32.9300],[35.0760,32.9296],[35.0775,32.9248],[35.0668,32.9246],[35.0672,32.9300]]},
  {cls:"sprawl", from:1291,  to:1750, ring:OLD},
  {cls:"town",   from:1291,  to:1750, ring:[[35.0700,32.9205],[35.0730,32.9205],[35.0728,32.9186],[35.0702,32.9182],[35.0700,32.9205]]},
  {cls:"walled", from:1750,  to:2027, ring:OLD},
  {cls:"town",   from:1920,  to:1948, ring:[[35.0672,32.9300],[35.0800,32.9305],[35.0805,32.9250],[35.0738,32.9243],[35.0668,32.9246],[35.0672,32.9300]]},
  {cls:"town",   from:1948,  to:2027, ring:[[35.0680,32.9440],[35.0850,32.9450],[35.0990,32.9400],[35.1000,32.9280],[35.0950,32.9190],[35.0830,32.9150],[35.0746,32.9205],[35.0738,32.9243],[35.0668,32.9246],[35.0680,32.9440]]}
];
const SITES = [
  {id:"tel", at:[35.0878,32.9213], side:"left", phases:[
    {from:-2000, to:-200, name:"Akko", state:"active", blurb:"The city on the mound."},
    {from:-200,  to:2027, name:"Tel Akko (old mound)", state:"ruin", blurb:"The mound was largely abandoned once the town moved to the peninsula, in the 3rd to early 2nd century BCE.", basis:"Artzy et al., Under the Mediterranean I (2020/2021), p. 268."}
  ]},
  {id:"seagate", at:[35.0862,32.9226], side:"left", phases:[
    {from:-1950, to:-1700, name:"Sea Gate", state:"active", blurb:"A gate built into the rampart in Middle Bronze IIA: about 20 m long, two chambers, three pairs of pilasters, four stone steps up, and an opening too narrow for wheeled vehicles. At the end of the period it was filled with sand.",
     anchor:{image:"Photo to come: the excavated gate in Area F.", where:"Tel Akko, Area F, in place. Excavated remains. Position on the map is approximate.",
             more:["M. Dothan, \u2018Acco\u2019, in The New Encyclopedia of Archaeological Excavations in the Holy Land, vol. 1 (1993), pp. 18\u201319.", "Area F final publication in preparation (Harvard, dir. A. Brody)."],
             alt:"Artzy et al. (p. 268) and the 2023 excavation plan place the gate in the north-western corner, as Dothan\u2019s plan does; his text\u2019s \u2018northeastern\u2019 may refer to the fortress."}}
  ]},
  {id:"anchorage", at:[35.0835,32.9105], side:"right", phases:[
    {from:-2000, to:-500, name:"Anchorage (river mouth)", state:"active", blurb:"Ships anchored at the mouth of the Naʿaman river, south of the mound, not in a harbour inside the city. Position on the map is approximate.",
     anchor:{image:"Chart to come: sediment cores from the river mouth, redrawn from Giaime et al.", where:"Core samples, published 2018.",
             more:["Giaime, Morhange, Marriner, López-Cadavid & Artzy, ‘Geoarchaeological investigations at Akko, Israel’, Geoarchaeology 33.6 (2018), pp. 641–660.", "Artzy et al. 2020, Under the Mediterranean I, pp. 273–274."],
             alt:"A. Raban proposed an inner harbour in a basin inside the tell; the cores rule it out, as the bedrock there is too high for boats."}}
  ]},
  {id:"town", at:[35.0686,32.9214], side:"left", phases:[
    {from:-300, to:-63, name:"Akē, then Ptolemais", state:"active", blurb:"The town spreads onto the peninsula; renamed Ptolemais in the 260s BCE."},
    {from:-63, to:324, name:"Ptolemais (Roman colony)", state:"active", blurb:"The city on the peninsula and the plain."},
    {from:324, to:638, name:"Ptolemais", state:"active", blurb:"The city on the peninsula."},
    {from:1291, to:1517, name:"Ruined city", state:"ruin", blurb:"The razed city."},
    {from:1517, to:1918, name:"ʿAkkā (walled city)", state:"active", blurb:"The Ottoman city."},
    {from:1918, to:1948, name:"Acre (old city)", state:"active", blurb:"The walled town."},
    {from:1948, to:2027, name:"Old City of Akko", state:"active", blurb:"The walled Old City."}
  ]},
  {id:"harbour", at:[35.0705,32.9195], side:"right", phases:[
    {from:-500, to:1291, name:"Harbour", state:"active", blurb:"The anchorage on the sheltered south-east side of the peninsula.", basis:"Artzy et al., Under the Mediterranean I (2020/2021), pp. 273–274."},
    {from:1750, to:2027, name:"Harbour", state:"active", blurb:"Back in use with the Ottoman rebuilding.", basis:"T. Philipp, Acre: The Rise and Fall of a Palestinian City, 1730–1831 (2001)."}
  ]},
  {id:"hosp", at:[35.0703,32.9236], side:"left", phases:[
    {from:1135, to:1291, name:"Hospitaller compound", state:"active", blurb:"Headquarters of the Order of St John.", basis:"D. Pringle, The Churches of the Crusader Kingdom of Jerusalem, vol. 4: Acre and Tyre (2009)."},
    {from:1291, to:1750, name:"Hospitaller ruins", state:"ruin", blurb:"Standing ruins, later buried under new building.", basis:"D. Pringle, The Churches of the Crusader Kingdom of Jerusalem, vol. 4: Acre and Tyre (2009)."},
    {from:1750, to:1948, name:"Citadel", state:"active", blurb:"Ottoman citadel raised over the Crusader halls.", basis:"T. Philipp, Acre: The Rise and Fall of a Palestinian City, 1730–1831 (2001)."},
    {from:1948, to:2027, name:"Citadel and Knights' Halls", state:"active", blurb:"Excavated and open to visitors.", basis:"The site itself."}
  ]},
  {id:"templar", at:[35.0662,32.9192], side:"left", phases:[
    {from:1191, to:1291, name:"Templar fortress", state:"active", blurb:"The Templars' stronghold at the tip of the peninsula.", basis:"D. Pringle, The Churches of the Crusader Kingdom of Jerusalem, vol. 4: Acre and Tyre (2009)."},
    {from:1291, to:2027, name:"Templar fortress (lost)", state:"ruin", blurb:"Destroyed; its remains lie partly under the sea.", basis:"D. Pringle, The Churches of the Crusader Kingdom of Jerusalem, vol. 4: Acre and Tyre (2009)."}
  ]},
  {id:"mont", at:[35.0715,32.9275], side:"right", phases:[
    {from:1200, to:1291, name:"Montmusard", state:"active", blurb:"A walled northern suburb added as the city grew.", basis:"Wilbrand of Oldenburg (1211), ed. Laurent (1864), p. 163; D. Pringle, The Churches of the Crusader Kingdom of Jerusalem, vol. 4: Acre and Tyre (2009)."}
  ]},
  {id:"jazzar", at:[35.0708,32.9227], side:"right", phases:[
    {from:1781, to:2027, name:"Al-Jazzar Mosque", state:"active", blurb:"The city's main mosque, built by its governor.", basis:"The building and its dated inscription (1196 AH = 1781/2)."}
  ]},
  {id:"khan", at:[35.0696,32.9198], side:"right", phases:[
    {from:1784, to:2027, name:"Khan al-ʿUmdan", state:"active", blurb:"A merchants' inn beside the harbour.", basis:"T. Philipp, Acre: The Rise and Fall of a Palestinian City, 1730–1831 (2001)."}
  ]},

];

const NAMES = [
  {form:"ʿky (read ʿAkkâ-ya)", lang:"Egyptian", when:"c. 1800 BCE",
   anchor:"Execration Texts from Saqqara (now in Brussels), entry E 49 in Posener's edition: the prince of ʿkj. Which figurine carries it is still to identify.", note:"The reading is a reconstruction (Rainey)."},
  {form:"Akka", lang:"Akkadian", when:"14th c. BCE",
   anchor:"Amarna letters from Akko's rulers (tablet numbers to check).", note:"Akkadian script cannot write the opening guttural."},
  {form:"עַכּוֹ ʿAkkō", lang:"Hebrew", when:"Biblical", rtl:"he",
   quote:"אָשֵׁר לֹא הוֹרִישׁ אֶת יֹשְׁבֵי עַכּוֹ", trans:"Asher did not drive out the inhabitants of Akko", where:"Judges 1:31",
   note:"The ā → ō vowel follows the Canaanite shift."},
  {form:"Akku", lang:"Akkadian (Assyrian)", when:"701 BCE",
   anchor:"Sennacherib's annals, third campaign (line to check)."},
  {form:"Ἄκη Akē", lang:"Greek", when:"4th c. BCE on",
   anchor:"Diodorus 15.41; Strabo 16.2.25 (wording to transcribe)."},
  {form:"Πτολεμαΐς Ptolemais", lang:"Greek", when:"260s BCE to 7th c. CE",
   anchor:"Coins struck at the city with the new name (coin to choose).", note:"The official name; local use of the old name likely continued."},
  {form:"Colonia Claudi Caesaris Ptolemais", lang:"Latin", when:"c. 52–54 CE",
   quote:"colonia Claudi Caesaris Ptolemais, quae quondam Acce", trans:"a colony of Claudius Caesar, Ptolemais, which was once Acce", where:"Pliny, Natural History 5.75"},
  {form:"عكّا ʿAkkā", lang:"Arabic", when:"7th c. CE to today", rtl:"ar",
   anchor:"al-Balādhurī, Futūḥ al-Buldān (9th c.); al-Muqaddasī (985). Wording to transcribe.", note:"The old Semitic name returns as the official one after the conquest."},
  {form:"Acre · Saint-Jean d'Acre", lang:"Latin / French", when:"12th–13th c.",
   anchor:"Crusader charters and chronicles (document to choose).", note:"The Crusaders' form of Ace/Acco; the Hospitallers' Saint-Jean d'Acre came to name the whole city. Western 'Acre' descends from it."},
  {form:"עכו Akko", lang:"Hebrew (official)", when:"1948 to today", rtl:"he",
   anchor:"Official Israeli place-name lists (to cite)."}
];
const NAME_MORE = [
  "M. Artzy, ‘What is in a Name? ʿAkko – Ptolemais – ʿAkka – Acre’, Complutum 26.1 (2015), pp. 205–212.",
  "E. Lipiński, Itineraria Phoenicia (2004).",
  "S. Aḥituv, Canaanite Toponyms in Ancient Egyptian Documents (1984)."
];
const NAME_ALT = "The root meaning of the name is unknown; it appears to be Northwest Semitic. A Greek folk etymology linked Akē with akē, ‘cure’, through a story of Heracles finding healing herbs there (source to confirm).";

ATLAS.addCity({
  id: "akko", name: "Akko", title: "Akko through time",
  tri: [{t:"עכו", lang:"he"}, {t:"عكّا", lang:"ar"}, {t:"Acre"}],
  center: [35.0775, 32.9225], zoom: 14.1, start: 8.5,
  labelAt: CITY_LABEL_AT, stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Akko · ʿAkkā · Acre · Ptolemais"
});
})();
