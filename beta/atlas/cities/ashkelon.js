// Ashkelon / Ashqelon / ʿAsqalān / al-Majdal: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// Anchors from Grok's report (holylandatlas-research/reports/ashkelon), applied 12 Dec 2026. Never fill quotes in from memory.
// The place moved: ancient Ashkelon is the great mound on the shore (now a national park). After its destruction in 1270
// the people of the area lived in al-Majdal, 4 km inland, and in al-Jura beside the ruins. Both were emptied in 1948–50
// (two stops: "1948" for al-Jura and the war, "1950" for the transfer of al-Majdal's remaining people to Gaza).
// 16 Dec removal audit: new stops 1153 (Muslims leave for Egypt under the surrender terms) and 1191 (Saladin razes the city). Brief ashkelon-2.
// Modern Ashkelon grew from Majdal (renamed Migdal Gad, then Ashkelon) and the new quarters toward the sea.
(function(){

const STOPS = [
  {name:"Middle Bronze", from:-2000, to:-1550, ruler:"A Canaanite city-state", tint:"#e6d3b0", note:"Ashkelon, named in Egyptian execration texts, becomes one of the largest Canaanite cities on the coast, inside a great semicircle of earthen ramparts some 60 hectares across. Its mudbrick city gate has one of the oldest known arches."},
  {name:"Late Bronze", from:-1550, to:-1175, ruler:"Canaanite kings under Egyptian rule", tint:"#dcc79e", note:"A Canaanite city ruled by its own kings as vassals of Egypt. Its kings write to Pharaoh in the Amarna letters, and Pharaoh Merneptah boasts of taking it."},
  {name:"Philistine", from:-1175, to:-604, ruler:"The Philistines (one of their five cities); Assyrian vassal from 734 BCE", tint:"#cba3b3", note:"Philistines settle here early in the 12th century BCE and Ashkelon becomes one of their five chief cities. In the 8th–7th centuries it is a vassal of Assyria and a busy wine and trade port."},
  {name:"Babylonian destruction", from:-604, to:-539, ruler:"The Neo-Babylonian Empire", tint:"#c9b59e", note:"Nebuchadnezzar II takes and destroys Ashkelon in 604 BCE and carries off its people and king. The city lies largely empty for a generation."},
  {name:"Persian", from:-539, to:-332, ruler:"The Persian Empire, through Tyre", tint:"#b9c79c", note:"Ashkelon is rebuilt as a Phoenician harbour town under Tyre. A large cemetery of dogs belongs to this time."},
  {name:"Hellenistic and Roman", from:-332, to:390, ruler:"The Ptolemies and Seleucids, a free city from 104 BCE, then Rome", tint:"#b7c8c0", note:"A Greek-speaking city that keeps its independence from the Hasmonean kingdom and becomes a free city in 104 BCE. Herod, by some accounts born here, builds in it. Under Rome it is a rich city with a council house and theatre."},
  {name:"Byzantine", from:390, to:640, ruler:"The Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"A Christian city with a bishop, churches and a large Jewish and Samaritan community; Ashkelon wine is shipped across the Mediterranean."},
  {name:"Early Islamic and Fatimid", from:640, to:1153, ruler:"The caliphates (Rashidun, Umayyad, Abbasid), then the Fatimids", tint:"#c9d6a6", note:"ʿAsqalān comes under Muslim rule in the 640s. Under the Fatimids it is a walled frontier fortress, the last one on the coast to hold out against the Crusaders, and a shrine holds the head of al-Husayn."},
  {name:"1153", from:1153, to:1154, exact:true, ruler:"The Kingdom of Jerusalem", tint:"#d6c2a0", note:"After a long siege the Crusaders take Ascalon on 12 August 1153. Under the surrender terms its Muslim people leave within days with their families and goods, by land and sea, for Egypt and elsewhere. William of Tyre says the king's escort took them as far as Laris (al-ʿArīsh), after which a Turkish soldier robbed them in the desert."},
  {name:"Crusader and Ayyubid", from:1154, to:1191, ruler:"The Kingdom of Jerusalem, then Saladin (from 1187)", tint:"#d6b8a8", note:"A Crusader city until Saladin retakes it in 1187."},
  {name:"1191", from:1191, to:1192, exact:true, ruler:"Saladin (the Ayyubids)", tint:"#d6c2a0", note:"Unable to hold Ascalon against Richard I, Saladin has the city torn down in September 1191, Its people sell what they cannot carry at a tenth of its value and leave for Egypt or Syria, some on foot; when the town is set on fire they abandon the rest. No number is given."},
  {name:"Ruined walls", from:1192, to:1270, ruler:"Richard I, the Ayyubids, the Crusaders again (1240s), then the Mamluks", tint:"#d6b8a8", note:"Richard I rebuilds the walls and they are razed again by treaty (1192). In 1270 (or 1269) the Mamluk sultan Baybars has what is left of the walls destroyed so no army can use them."},
  {name:"Ruins, villages around", from:1270, to:1917, ruler:"The Mamluks, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"The walled city is never rebuilt. Life moves to al-Majdal, a market town of weavers 4 km inland, and to al-Jura, a fishing and farming village at the edge of the ruins. Stone from the ruins is taken for building."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Gaza district)", tint:"#d8b4b4", note:"Al-Majdal is a district town of some 10,000 people, known for its weaving; al-Jura has about 2,400. The British dig at Ashkelon in 1920–22."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War: Egyptian forces, then Israel", tint:"#d6c2a0", note:"The Egyptian army holds al-Majdal from May 1948. When it withdraws, Israeli forces take al-Jura and al-Majdal on 4–5 November 1948. The people of al-Jura and most of al-Majdal's are gone, to Gaza; some 2,000–3,000 remain in Majdal. How and why they left is told differently."},
  {name:"Military rule", from:1949, to:1950, exact:true, ruler:"Israel (military government)", tint:"#c9c0d8", note:"Majdal, renamed Migdal Gad, is settled by Jewish immigrants. Its remaining Arab inhabitants are confined to a fenced quarter under military government."},
  {name:"1950", from:1950, to:1951, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"Between June and October 1950 the Arabs who remained in Majdal are moved by truck to the Gaza Strip, then held by Egypt. Israel says they asked to leave; Egypt and the refugees say they were expelled, and a UN observer and the armistice commission agree with them. Told differently; the numbers differ too."},
  {name:"Ashkelon", from:1951, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Majdal, renamed Migdal Gad and Migdal Ashkelon, is settled by Jewish immigrants. Joined with the new quarter of Afridar by the sea in 1953, the city takes the name Ashkelon. It has some 190,000 registered residents; the ancient mound is a national park."}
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
  {site:"tel", status:"draft",
   photo:{src:FP+"Ashkelon_%E2%80%93_The_Canaanite_city_gate_and_ramparts.jpg?width=960", find:true, caption:"The Middle Bronze city gate of Ashkelon, with its mudbrick arch, set in the earthen ramparts.", credit:"Aaadir, CC0, via Wikimedia Commons", href:C+"Ashkelon_%E2%80%93_The_Canaanite_city_gate_and_ramparts.jpg"},
   shows:"The city's mudbrick gate, still standing with its arch after nearly four thousand years.", claim:"In the Middle Bronze Age Ashkelon was one of the largest cities on the coast, inside a great arc of earthen ramparts. Its gate, of mudbrick with a vaulted passage, still stands. Egyptian execration texts of the 19th–18th centuries BCE already name the city and its rulers.",
   where:"The gate and ramparts themselves (Leon Levy Expedition, L. E. Stager). Execration texts: Sethe 1926, pp. 52–53 (bowls e24–25), and Posener 1940, p. 65 (figurine E2), writing the name ỉ-śq-3-nu (as cited by J. Huehnergard, ‘The Name Ashkelon’, 2018; the editions not yet seen).",
   more:["Whether the execration texts reflect real city-states or a ritual list is debated: Albright, Rainey and Redford read them as a political map; Weinstein, Cohen and Ben-Tor doubt it (as summarised by K. Streit, JAEI 13, 2017, pp. 59–69)."],
   alt:""},
  {site:"tel", status:"draft",
   photo:{src:FP+"Merneptah_Stele_2022_03.jpg?width=960", find:true, caption:"The Merneptah Stele (about 1208 BCE), Egyptian Museum, Cairo. Line 27 names Ashkelon, beside Gezer, Yenoam and Israel.", credit:"Onceinawhile, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Merneptah_Stele_2022_03.jpg"},
   shows:"Pharaoh Merneptah boasts of carrying off Ashkelon. More than a century earlier its ruler, Yidya, was writing to Egypt as a loyal servant.", claim:"In the Late Bronze Age Ashkelon was ruled by its own kings as vassals of Egypt. Its king wrote to Pharaoh in the Amarna letters, and Pharaoh Merneptah lists it among the places he subdued.",
   quote:"Carried off is Askalon (ʾ-s-ḳʾ-r-ny)", transNote:"English of J. H. Breasted",
   where:"Merneptah Stele, line 27: Breasted, Ancient Records of Egypt III (1906), §617, p. 263.",
   also:[{quote:"ᴵwi-id-ia amêlu ša ᵃˡᵘaš-ḳa-lu-naᵏⁱ", trans:"Widia [Yidya], the man of Ashkelon",
     where:"Amarna letter EA 320, ll. 5–6: J. A. Knudtzon, Die El-Amarna-Tafeln I (1915), pp. 926–927. Letters 320–326 are from this king; Moran reads his name Yidya."}],
   more:["A relief at Karnak shows the siege of Ashkelon: Breasted (1906, p. 158) gave it to Ramesses II, F. Yurco (JARCE 23, 1986) to Merneptah."],
   alt:""},
  {site:"tel", status:"draft",
   shows:"Sennacherib says that he deported Ashkelon's king with all his family. In the Bible, Samson goes down to Ashkelon to fight Philistines.", claim:"From the 12th century BCE Ashkelon was one of the five chief cities of the Philistines. In 701 BCE Sennacherib of Assyria deported its rebel king Ṣidqâ and put an earlier king back on the throne.",
   quote:"ù ᵐṣi-id-qa-a LUGAL URU.is-qa-al-lu-na ša la ik-nu-šú …",
   trans:"Moreover, (as for) Ṣidqâ, the king of the city Ashkelon who had not bowed down to my yoke, I forcibly removed the gods of his father's house, himself, his wife, his sons, his daughters, his brothers, (and other) offspring of his father's house and took him to Assyria", transNote:"English of Grayson and Novotny, RINAP 3",
   where:"Sennacherib, Chicago Prism, ii 60–68: RINAP 3/1 (2012), no. 22 (ORACC Q003496).",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with Judges 14:19 on Sefaria, 28 Dec 2026.", quote:"וַיֵּרֶד אַשְׁקְלוֹן וַיַּךְ מֵהֶם שְׁלֹשִׁים אִישׁ", rtl:"he", trans:"and he went down to Ashkelon, and smote thirty men of them",
     role:"tradition", where:"Judges 14:19 (JPS 1917, from Sefaria); 1 Samuel 6:17 counts Ashkelon among the five Philistine cities."}],
   more:["Tiglath-pileser III names Mitinti of Ashkelon (RINAP 1 nos. 21, 22, 47)."],
   alt:""},
  {site:"tel", status:"draft",
   shows:"A Babylonian chronicle tells that the king took Ashkelon in the month of Kislev and left it a heap of ruins.", claim:"In the month of Kislev 604 BCE Nebuchadnezzar II took Ashkelon, captured its king and turned it into a ruin mound. A thick destruction layer of that year was found across the city.",
   quote:"He marched to the city of Aškelon and captured it in the month of Kislîmu. He captured its king and plundered it and carried off spoil from it. He turned the city into a mound and heaps of ruins",
   transNote:"English as given by Livius.org, after Grayson 1975 and Glassner 2004",
   where:"Babylonian Chronicle ABC 5 (BM 21946), obverse 18–20 (Grayson, Assyrian and Babylonian Chronicles, 1975, p. 100; not yet seen in print).",
   more:["The destruction layer: L. E. Stager, Eretz-Israel 25 (1996), pp. 61*–74* (not yet read)."],
   alt:"Is the city in the chronicle Ashkelon? The name is damaged. Wiseman (1956), Stager (1996) and I. Finkel's collation (‘-il-lu-nu have never been in doubt’, quoted by Fantalkin 2011, p. 87 n. 1) accept it; Grayson (1980) called the reading ‘very uncertain’, and P. James (2006) doubts it."},
  {site:"tel", status:"draft",
   shows:"A Greek sailors' guide of the 4th century BCE calls Ascalon a city of the Tyrians.", claim:"Under Persian rule Ashkelon was rebuilt as a harbour town belonging to Tyre.",
   quote:"[Ἀσκά]λων πόλις Τυρίων καὶ βασίλεια", trans:"Ascalon, a city of the Tyrians and a royal seat",
   where:"Pseudo-Scylax, Periplus §104 (4th century BCE): C. Müller, Geographi Graeci Minores I (1855), p. 79. The first letters are Müller's restoration; the name is clear in the next sentence (‘Ἀσκάλωνος’).",
   more:["The dog cemetery of this period: Wapnish and Hesse, Biblical Archaeologist 56 (1993), pp. 55–80 (not yet read)."],
   alt:""},
  {site:"tel", status:"draft",
   shows:"Herod gave Ascalon baths, fountains and colonnades, by Josephus' account.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", claim:"Greek Askalon stayed independent of the Hasmonean kings and counted its own era from 104 BCE. Herod built baths, fountains and colonnades here; under Rome it was a rich city.",
   quote:"Ἀσκαλωνίταις δὲ βαλανεῖα καὶ κρήνας πολυτελεῖς, πρὸς δὲ περίστυλα θαυμαστὰ τήν τε ἐργασίαν καὶ τὸ μέγεθος",
   trans:"and for those of Ascalon he built baths and costly fountains, as also cloisters round a court, that were admirable both for their workmanship and largeness", transNote:"English of W. Whiston",
   where:"Josephus, Jewish War 1.422 (Greek ed. Niese).",
   more:["A coin of the city dated by its era of 104 BCE is still to picture."],
   alt:""},
  {site:"tel", status:"draft",
   photo:{src:FP+"Stadtvignette_Aschkelon.jpg?width=960", find:true, caption:"Askalon on the Madaba mosaic map (6th century). Whether the photo shows the original or a replica is not stated.", credit:"Ktiv, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Stadtvignette_Aschkelon.jpg"},
   shows:"The Madaba mosaic shows Askalon with a gate and a street lined with columns.", claim:"In Byzantine times Askalon was a walled Christian city by the sea, shown on the Madaba Map with its colonnaded street and churches.",
   quote:"Ἀσκάλω[ν]", trans:"Askalon",
   where:"Madaba Map, legend no. 103 (Studium Biblicum Franciscanum edition; the last letter restored).",
   more:["A bishop of Askalon signed at the Council of Nicaea in 325; the lists disagree on his name, Sabinus or Longinus (Patrum Nicaenorum nomina, 1898, pp. 10–11).", "A bishop at a later council (390–640) is still to find."],
   alt:""},
  {site:"tel", status:"draft",
   photo:{src:FP+"Fatimid_Caliphate_city_wal_remains_in_Ashkelon_national_park.jpg?width=960", find:true, caption:"Remains of the Fatimid city wall in Ashkelon National Park.", credit:"Zicheng yee, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Fatimid_Caliphate_city_wal_remains_in_Ashkelon_national_park.jpg"},
   shows:"About 985 ʿAsqalān was a strong seaside city, full of fruit, with a marble-paved mosque.", claim:"Under the caliphs ʿAsqalān was a fine, well-fortified city on the sea with a marble-paved great mosque and busy markets; under the Fatimids it was their walled frontier fortress against the Crusaders.",
   quote:"عَسْقَلان على البحر جليلة كثيرة المحارس والفواكه … جامعها في البزّازين قد فُرش بالرخام … حصينة", rtl:"ar",
   trans:"ʿAskalan on the sea is a fine city, and strongly garrisoned. Fruit is here in plenty … The great mosque stands in the market of the clothes-merchants, and is paved throughout with marble … well fortified", transNote:"English of G. Le Strange (1890), pp. 400–401, which is freer than the Arabic",
   where:"Al-Muqaddasī, Aḥsan al-taqāsīm (about 985), ed. de Goeje (1877), p. 174.",
   more:["An inscription of the caliph al-Mahdi of 155 AH (772) from Ashkelon (Clermont-Ganneau 1887; not yet read)."],
   alt:""},
  {site:"tel", status:"draft",
   shows:"A Frankish and a Damascene writer agree that the city's people were allowed to leave after the surrender and went, many of them to Egypt.", claim:"Ascalon surrendered in 1153 on terms of free departure: within two days its Muslim people left with their families and goods, by land and sea, for Egypt and elsewhere. William of Tyre says the king's men escorted them to Laris, after which a Turkish mercenary robbed them.",
   quote:"infra biduum compositis sarcinis, cum uxoribus et liberis, servis et ancillis, et supellectile omnimoda accincti ad iter, egressi sunt.",
   trans:"Within two days they had packed their baggage and went out, ready for the road, with their wives and children, their male and female slaves, and household goods of every kind.", transNote:"literal AI translation",
   role:"later", where:"William of Tyre, Historia 17.30 (written c. 1170–1184), RHC Historiens occidentaux I (1844), pp. 811–813. He adds that the king sent them ‘in peace as far as Laris, an ancient city in the desert’ (probably al-ʿArīsh), and that a Turk named Nocquinus then robbed them and left them ‘wandering in the desert’.",
   also:[{quote:"والجأت الضرورة والغلبة الى طلب الامان فأُجيبوا اليهِ وخرج منها من امكنهُ الخروج في البرّ والبحر الى ناحية مصر وغيرها", rtl:"ar",
     trans:"Necessity and defeat forced them to ask for a guarantee of safety. It was granted, and those who were able to leave went out by land and by sea towards Egypt and elsewhere.", transNote:"literal AI translation",
     where:"Ibn al-Qalānisī (in Damascus at the time), Dhayl Taʾrīkh Dimashq, year 548, ed. H. F. Amedroz (1908), p. 321. He says nothing of an attack on the road."}],
   more:["Ibn al-Athīr (al-Kāmil, year 548; RHC Or. I pp. 490–491) blames quarrels inside the city and says nothing of the departure."],
   alt:"Only William of Tyre tells of the robbery on the road; the Arabic sources are silent on it."},
  {site:"tel", status:"draft",
   shows:"The city changed hands in August 1153, by William of Tyre's date. In 1270 Baybars pulled down what was left of its walls.", claim:"The Crusaders took Ascalon on 12 August 1153 and let its people leave with their families. Saladin retook it in 1187 and in 1191, unable to hold it against Richard I, had it torn down; the walls were rebuilt and razed again, and in 1270 Baybars demolished what was left.",
   quote:"Capta est ergo praedicta civitas, anno ab incarnatione Domini millesimo centesimo quinquagesimo [tertio] … mense Augusto, die mensis duodecima",
   trans:"So the said city was taken in the year of the Lord's incarnation 1153 … in the month of August, on the twelfth day of the month",
   where:"William of Tyre, History 17.30: Recueil des historiens des croisades, Historiens occidentaux I (1844), p. 813 (the manuscript has ‘quarto’, 1154; the editors correct it).",
   also:[{quote:"في صفر توجّه السّلطان من مصر في بعض العسكر إلى عسقلان، فهدم بقيّة سُورها المُهْمَل من الأيّام الصّلاحيّة", rtl:"ar",
     trans:"In Ṣafar the sultan set out from Egypt with part of the army to Ascalon, and demolished the rest of its wall, left neglected since the days of Saladin",
     where:"Al-Dhahabī, Tārīkh al-Islām, ed. Tadmurī, vol. 49, p. 52, under 669 AH (1270; another source puts it under 668, i.e. 1269)."}],
   more:["Saladin on dismantling it in 1191: ‘I take God to witness I would rather lose all my children than cast down a single stone from the walls, but God wills it’ (Bahāʾ al-Dīn, trans. Conder, 1897, p. 296).", "Al-Maqrīzī (al-Sulūk I, p. 219): ‘There was an outcry and weeping among the people … It had been one of the best-built of cities, with the strongest walls’."],
   alt:""},
  {site:"tel", status:"draft",
   shows:"Saladin's companion Ibn Shaddād watched the people of Ascalon sell their goods for a tenth of the price and set out, some on foot, for Egypt and Syria.", claim:"When Saladin had Ascalon torn down in 1191, its people sold what they could not carry at a tenth of its value and left for Egypt or Syria, some on foot; when he had the town burned they abandoned the rest of their goods.",
   quote:"وشرعوا فى بيع ما لا يمكن حمله وبيع ما يساوى عشرة دراهم بدرهم واحد … فذهب قوم منهم الى مصر وقوم الى الشام وقوم يمشون اذ لم يقع لهم كرى", rtl:"ar",
   trans:"They began selling what could not be carried: what was worth ten dirhams was sold for one dirham … Some of them went to Egypt and some to Syria, and some walked, because they could find no animals to hire.", transNote:"literal AI translation (C. R. Conder's English, 1897, pp. 297–298, follows de Slane's French)",
   where:"Bahāʾ al-Dīn ibn Shaddād, who was there with Saladin, al-Nawādir al-sulṭāniyya, Shaʿbān 587 (September 1191), RHC Historiens orientaux III (1884), pp. 264–265. On 20 Shaʿbān Saladin ‘ordered the town burned … and its people abandoned the rest of their goods because they could not carry them’.",
   more:["ʿImād al-Dīn's account (al-Fatḥ al-qussī) not yet read."],
   alt:"The source is Saladin's own secretary, who tells it with sympathy for the townspeople."},
  null,
  {site:"majdal", status:"draft",
   shows:"By the 1870s the market town of the district was al-Majdal, with about 1,500 people, a mosque and a bazaar.", claim:"The walled city was never rebuilt. Life moved to al-Majdal, a market town inland that became the district's capital, and to al-Jūra, a village beside the ruins, whose people farmed the orchards inside the old walls.",
   quote:"Mejdel … This is the most important modern place in the district, of which it is the capital. It is a market town, and said to contain 1,500 inhabitants. There is a small mosque, with a minaret, and a bazaar in the town.",
   where:"C. R. Conder and H. H. Kitchener, Survey of Western Palestine, Memoirs II (1882), pp. 410–411. On ʿAskalân (vol. III, 1883, p. 237): ‘The famous walls of Richard Lion-Heart … are still traceable, and in parts standing to a considerable height.’",
   more:["The Ottoman register of 1596 lists Majdal with 559 Muslim households (Hütteroth and Abdulfattah 1977, p. 144, as cited on Wikipedia; not yet seen). Al-Jura was unpopulated in 1526/7 (Marom and Taxel, J. Historical Geography 82, 2023).", "Van de Velde linked Mejdel with Migdal-gad of Joshua 15:37; the Survey notes ‘there is nothing beyond the name to support this view’ (II, p. 411)."],
   alt:""},
  {site:"majdal", status:"draft",
   photo:{src:FP+"Majdel_village_%26_its_primitive_weaving._Majdel_market_showing_town_mosque_LOC_matpc.19865.jpg?width=960", find:true, caption:"‘Majdel market showing town mosque’, 1934–39.", credit:"Matson Collection, Library of Congress, public domain, via Wikimedia Commons", href:C+"Majdel_village_%26_its_primitive_weaving._Majdel_market_showing_town_mosque_LOC_matpc.19865.jpg"},
   shows:"In 1945 al-Majdal had 9,910 people, all but 90 of them Muslim. The photo shows its market in the 1930s.", claim:"Under the Mandate al-Majdal grew to some 10,000 people, almost all Muslim, a market town of weavers; al-Jūra beside the ruins had 2,420.",
   quote:"Majdal, El (Urban): Moslems 9,820, Christians 90, total 9,910 · Jûra, El: Moslems 2,420",
   where:"Government of Palestine, Village Statistics 1945, pp. 31–32. Census 1922 (Barron, p. 8): Majdal 5,097, Jura 1,326. Census 1931 (Mills, pp. 4–5): Majdal 6,226, Jura 1,754.",
   more:[],
   alt:""},
  {site:"jura", status:"draft", contested:true,
   shows:"A woman of al-Majdal tells of fleeing in terror with only the clothes she wore, and a man of al-Jūra of an attack that killed dozens. An Israeli intelligence list of the time records where refugees went.", claim:"Egyptian forces held al-Majdal from May 1948, and refugees from nearby villages fled there. When the Egyptian army withdrew, Israeli forces took al-Jūra and al-Majdal on 4–5 November 1948. The people of al-Jūra and most of al-Majdal's went to Gaza; some 2,000–3,000 remained in Majdal.",
   quote:"خرجنا من بيوتنا فقط بملابسنا الشخصية فقط، تركنا أملاكنا وذهبنا ولم نأخذ معنا شيء من هول الخوف", rtl:"ar",
   trans:"We left our homes with only our own clothes. We left our property and went, and took nothing with us, out of the terror",
   where:"Yusra Lubbad of al-Majdal, aged 12 in 1948, interviewed by Safa news agency (Gaza), 16 May 2022 (AI translation by Grok). She describes air attacks that drove people to flee on foot to Gaza.",
   also:[{quote:"Gaza / Khan Yunis ) Majdal ) Beit Lahyia ) Nazla …", where:"IDF Intelligence Service, ‘Migration of Eretz Yisrael Arabs between December 1, 1947 and June 1, 1948’ (30 June 1948; English of Akevot 2019), p. 9: in spring 1948 Majdal was still Arab-held and a destination for refugees from Bureir and other villages, whose flight it ascribes to ‘Our actions’ and ‘Our ultimatum’."},
    {quote:"قبل الهجرة بأيام لجأ إلى قرية الجورة قرابة 70 مهاجرًا من يافا واللد، وبعدها بأيام باغتتنا العصابات الصهيونية بهجوم أدّى إلى مقتل العشرات", rtl:"ar",
     trans:"Days before the flight, about 70 refugees from Jaffa and Lydda took shelter in al-Jura. Days later the Zionist gangs surprised us with an attack that killed dozens",
     where:"ʿAbdallah Ṣiyām of al-Jūra, aged 18 in 1948, Safa, 16 May 2022."}],
   more:["Dates of capture (4–5 November) from Morris 2004 (as cited on Wikipedia). IDF orders of 25 November 1948 told troops to expel villagers to Gaza and prevent their return; on 30 November they reported ‘not a living soul’ in al-Jūra (Morris 2004, pp. 517–518, as cited; IDF Archive 6308/49/141; not yet seen)."],
   alt:"How this is told. In Israel the coast from Isdud to Majdal is remembered as taken from the Egyptian army in the 1948 war; Majdal's people are said to have left with the Egyptians. Palestinians remember al-Majdal and al-Jūra among the towns and villages lost in the Nakba: their people fled bombardment and attack and were not let back. An Israeli account of the capture itself is still to quote."},
  {site:"majdal", status:"draft",
   photo:{src:FP+"Ashkelon_(997008137660205171.jpg?width=960", find:true, caption:"An Israeli soldier checks a man's papers in Majdal, December 1949.", credit:"Benno Rothenberg, Meitar Collection, National Library of Israel, CC BY 4.0, via Wikimedia Commons", href:C+"Ashkelon_(997008137660205171.jpg"},
   shows:"A soldier checks a man's papers in Majdal in December 1949. The library's caption says that the Arabs who stayed lived in a ‘ghetto’ before they left.", claim:"In 1949–50 the Arabs who stayed in Majdal lived in a closed quarter under military government, while Jewish immigrants were settled in the town, renamed Migdal Gad.",
   quote:"מרבית התושבים הערבים בכפר הערבי מג'דל עזבו את הכפר בהסכם לאחר מלחמת השחרור … לפני העזיבה חיו ב\"גטו\".", rtl:"he",
   trans:"Most of the Arab residents of the Arab village of Majdal left the village by agreement after the War of Independence … Before leaving they lived in a ‘ghetto’",
   where:"Caption of the National Library of Israel's catalogue to Rothenberg's photos of December 1949 (the library's wording, not a 1949 document).",
   more:["A UN officer, Major V. Loriaux (4 September 1950), reported that the people he questioned ‘had no contact with the Israelis, being kept in a special camp, and were not allowed out’ (read into the Security Council record, S/PV.514).", "A military governor's order on the quarter is still to find."],
   alt:""},
  {site:"majdal", status:"draft", contested:true,
   photo:{src:FP+"Ashkelon_(997008136244805171).jpg?width=960", find:true, caption:"Majdal, 12 October 1950: men sign departure forms. The library's caption: ‘Every resident of the village has to sign a form of voluntary departure to Gaza. Some sign with a fingerprint.’", credit:"Benno Rothenberg, Meitar Collection, National Library of Israel, CC BY 4.0, via Wikimedia Commons", href:C+"Ashkelon_(997008136244805171).jpg"},
   shows:"Israel told the Security Council that Majdal's Arabs had asked to leave. The UN officer who questioned them concluded that they were compelled, and the armistice commission called it an expulsion, against Israel's vote.", claim:"Between June and October 1950 the Arabs remaining in Majdal were moved to the Gaza Strip, then held by Egypt, in groups by truck. Israel said they asked to go; Egypt said they were expelled. A UN observer who questioned them concluded that they had been compelled to leave, and the UN armistice commission, over Israel's vote, called it an expulsion.",
   quote:"Between 14 June and 19 September, 1,159 Arabs applied to our civic authorities in Majdal for permission to cross with their dependants into Gaza. Those applications were made for many motives: the proximity of this area to the frontier … the constant Egyptian threats to renew the war",
   where:"Abba Eban, for Israel, UN Security Council, 511th meeting, 16 October 1950 (S/PV.511, pp. 19–20). He said Egypt co-operated and provided trucks, and that the signatures ‘refer mainly to’ currency exchange.",
   also:[{quote:"As a result of this questioning, it would appear that those people have been compelled to leave Israel. They were warned two or three times that they would all have to leave El Majdal within the near future. They had to sign a paper saying in substance that they wanted to go back to Gaza, that they agreed never to return to Israel",
     where:"Major V. Loriaux, UN acting chairman of the Egyptian–Israeli Mixed Armistice Commission, report of 4 September 1950 on 144 people brought from Majdal that day; read into the record by Egypt's delegate, S/PV.514 (20 October 1950), pp. 13–14."},
    {"quote": "هذا ولا تزال عملية الترحيل قائمة على قدم وساق. ففي الثالث والعشرين من آب رحلت السلطات العسكرية حوالي ١٢٠ شخصاً الى منطقة الاحتلال المصري، وفي اليوم التالي رحلت ٨٠ شخصاً الى منطقة الاحتلال الاردني", "rtl": "ar", "trans": "The deportation is still in full swing. On 23 August the military authorities deported about 120 people to the area under Egyptian occupation, and the next day 80 people to the area under Jordanian occupation.", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "The Majdal correspondent of al-Ittiḥād (Haifa, the Communist Party's Arabic paper), 3 September 1950, p. 3. The report adds that ten residents were arrested, charged with ‘obstructing the government's work on the deportation’ («يعرقلون اعمال الحكومة بخصوص الترحيل»). National Library of Israel, nli.org.il."},
    {quote:"The Mixed Armistice Commission having examined the case of expulsion of about 2,000 Arabs from El-Majdal by the Israel authorities to the Gaza strip decides that those who in its opinion deserve to return, be repatriated as soon as possible",
     where:"Decision of the Egyptian–Israeli Mixed Armistice Commission, 30 May 1951 (Egypt and the UN chairman for, Israel against): UNTSO report on MAC decisions, 1951 (UNISPAL)."}],
   more:["Egypt to the UN Secretary-General, 9 September 1950 (S/1789): Arabs from Majdal and elsewhere ‘were forcibly removed from their homes’ and ‘required to sign certificates to the effect that they had of their own free will asked to leave Israel’.", "The numbers differ: 1,159 applicants (Israel, to 19 September); ‘almost 2,000’ in the Majdal area (UN truce chief, 18 September); ‘about 2,000’ (MAC, 1951); some 2,700 (Morris, as cited on Wikipedia).", "Refugees of the al-Khatib family told Zochrot (2003) that some 3,000 remaining residents had been held in a ghetto and ‘expelled at night and without previous warning’ (Zochrot's words). A refugee's own first-person account is still to quote.", "The Shrine of Husayn's Head near al-Jūra was blown up in 1950 (Talmon-Heller, Kedar and Reiter 2016, as cited; to check).", "Read more: B. Morris, ‘The Transfer of Al Majdal's Remaining Arabs to Gaza, 1950’, in 1948 and After (1990; not yet read)."],
   alt:"How this is told. Israel's government presented the move as voluntary departure by people with families in Gaza, arranged with Egypt. Egypt, and the refugees, called it expulsion, with signatures taken under pressure. The UN observer and the armistice commission sided with that reading in 1950–51; Israel rejected it. The map shows both sides' own words."},
  {site:"city", status:"draft",
   photo:{src:FP+"Ashkelon_(997009452684005171.jpg?width=960", find:true, caption:"Ashkelon in 1951.", credit:"Boris Carmi, Meitar Collection, National Library of Israel, CC BY 4.0, via Wikimedia Commons", href:C+"Ashkelon_(997009452684005171.jpg"},
   shows:"The town in 1951, and its registered population today: over 190,000.", claim:"Majdal, renamed Migdal Gad and then Migdal Ashkelon, was joined in 1953 with the new garden quarter of Afridar by the sea under the name Ashkelon. It has some 190,000 registered residents.",
   quote:"אשקלון: 192,339", rtl:"he", trans:"Ashkelon: 192,339 (residents)",
   where:"Population and Immigration Authority, residents by locality (data.gov.il, December 2026), locality code 7100. A register count, not a CBS estimate.",
   more:["The renamings (Migdal Gaza, Migdal Gad, Migdal Ashkelon, Ashkelon) are as given on Wikipedia; a government notice or newspaper is still to find."],
   alt:""}
];

const TEL = [34.5480, 31.6625];     // Tel Ashkelon, Ashkelon National Park (approximate centre of the mound)
const SITES = [
  {id:"tel", at:TEL, side:"left", phases:[
    {from:-2000, to:-1550, name:"Ashkelon (Canaanite city)", state:"active", blurb:"A walled city of some 60 hectares within earthen ramparts, with an arched mudbrick gate.", known:"consensus", basis:"The Leon Levy Expedition (L. Stager, D. Master), Ashkelon 1985–2016; the Middle Bronze gate. Execration texts name the city (to quote)."},
    {from:-1550, to:-1175, name:"Ashkelon (Canaanite city under Egypt)", state:"active", blurb:"Ruled by its own kings as vassals of Egypt.", known:"consensus", basis:"Amarna letters EA 320–326 (to quote); the Merneptah Stele (to quote)."},
    {from:-1175, to:-604, name:"Ashkelon (Philistine city)", state:"active", blurb:"One of the five Philistine cities; a wine and trade port under Assyria.", known:"consensus", basis:"Excavations; the Bible (Judges 14:19, 1 Samuel 6:17); Assyrian royal annals (to quote)."},
    {from:-604, to:-539, name:"Ashkelon (destroyed)", state:"ruin", blurb:"Destroyed by Nebuchadnezzar II in 604 BCE.", known:"consensus", basis:"The Babylonian Chronicle (to quote); the destruction layer of 604 BCE in the excavations."},
    {from:-539, to:-332, name:"Ashkelon (Phoenician harbour town)", state:"active", blurb:"Rebuilt under Tyre; a large cemetery of dogs.", known:"consensus", basis:"Excavations; Pseudo-Scylax (to quote)."},
    {from:-332, to:390, name:"Askalon (Greek and Roman city)", state:"active", blurb:"A free city from 104 BCE, then a rich Roman city.", known:"consensus", basis:"Coins of the city's own era from 104 BCE; Josephus (to quote)."},
    {from:390, to:640, name:"Askalon (Byzantine city)", state:"active", blurb:"A Christian city with a bishop and churches.", known:"consensus", basis:"The Madaba Map shows Askalon (to picture); excavated churches."},
    {from:640, to:1153, name:"ʿAsqalān (walled frontier fortress)", state:"active", blurb:"Under the caliphates, then a Fatimid fortress city.", known:"consensus", basis:"Arab geographers (al-Muqaddasi, to quote); the Fatimid walls on the site."},
    {from:1153, to:1270, name:"Ascalon (Crusader and Ayyubid)", state:"active", blurb:"Taken by the Crusaders in 1153, walls razed and rebuilt, destroyed by Baybars in 1270.", known:"consensus", basis:"Chronicles of William of Tyre, Ibn al-Athir, Baha al-Din (to quote)."},
    ...perPeriod(1270, 1948, {name:"ʿAsqalān (ruins)", state:"ruin", blurb:"The walls and ruins of the old city on the shore, used as a quarry.", known:"consensus", basis:"Travellers and the Survey of Western Palestine (1881; to quote)."}),
    ...perPeriod(1948, 2027, {name:"Tel Ashkelon (national park)", state:"ruin", blurb:"The ancient city's mound, excavated by the Leon Levy Expedition 1985–2016.", basis:"General knowledge."})
  ]},
  {id:"jura", at:[34.5542, 31.6650], side:"right", phases:[
    ...perPeriod(1270, 1948, {name:"al-Jūra (village)", state:"active", blurb:"A farming village at the edge of the ruins, about 2,400 people in 1945.", known:"consensus", basis:"Village Statistics 1945; Survey of Western Palestine (to quote)."}),
    ...perPeriod(1948, 1949, {name:"al-Jūra (1948)", state:"ruin", blurb:"Taken on 4–5 November 1948; its people flee or are driven to Gaza and are not allowed back. Contested: see the 1948 stop."}),
    ...perPeriod(1949, 2027, {name:"Site of al-Jūra", state:"ruin", blurb:"The village was razed; the area is now part of Ashkelon (the Afridar quarter and the park).", basis:"General knowledge; to anchor."})
  ]},
  {id:"majdal", at:[34.5745, 31.6685], side:"right", phases:[
    ...perPeriod(1270, 1948, {name:"al-Majdal (market town)", state:"active", blurb:"A town of weavers and a market, the district centre under the British (about 10,000 people in 1945).", known:"consensus", basis:"Village Statistics 1945; travellers' accounts (to quote)."}),
    ...perPeriod(1948, 1950, {name:"al-Majdal (1948–50)", state:"active", blurb:"Held by Egypt, then taken by Israel in November 1948; the Arabs who stay live in a closed quarter."}),
    ...perPeriod(1950, 1951, {name:"Majdal (1950)", state:"active", blurb:"The remaining Arab inhabitants are moved to the Gaza Strip. Contested: see the 1950 stop."}),
    ...perPeriod(1951, 2027, {name:"Migdal (old town of Ashkelon)", state:"active", blurb:"The old market town, now the Migdal quarter of Ashkelon; the old mosque is a museum.", basis:"General knowledge."})
  ]},
  {id:"city", at:[34.5664, 31.6658], side:"left", phases:[
    ...perPeriod(1951, 2027, {name:"Ashkelon", state:"active", blurb:"The Israeli city, from Migdal and the new quarters toward the sea.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-2000, to:-604,  name:"Ashkelon"},
  {from:-604,  to:-539,  name:"Ashkelon (destroyed)"},
  {from:-539,  to:640,   name:"Askalon"},
  {from:640,   to:1270,  name:"ʿAsqalān · Ascalon"},
  {from:1270,  to:1948,  name:"al-Majdal · al-Jūra"},
  {from:1948,  to:1951,  name:"Majdal · Migdal Gad"},
  {from:1951,  to:2027,  name:"Ashkelon"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:-2000, to:-604, ring:oval(34.5470, 31.6630, 0.0045, 0.0040)},
  {cls:"walled", from:-539,  to:1270, ring:oval(34.5470, 31.6630, 0.0045, 0.0040)},
  {cls:"town",   from:1700,  to:1948, ring:oval(34.5745, 31.6685, 0.0040, 0.0030)},
  {cls:"sprawl", from:1951,  to:2027, ring:oval(34.5700, 31.6650, 0.0250, 0.0200)}
];

const NAMES = [
  {form:"Ashkelon (ʾIsqanu)", lang:"Egyptian", when:"Middle Bronze", anchor:"The execration texts, ỉ-śq-3-nu (Sethe 1926; Posener 1940; as cited by Huehnergard 2018). The Merneptah Stele writes ʾ-s-ḳʾ-r-ny (Breasted 1906, p. 263)."},
  {form:"Ašqaluna", lang:"Akkadian (Amarna letters)", when:"14th c. BCE", quote:"aš-ḳa-lu-na", trans:"Ashkelon", where:"Amarna letter EA 320 (Knudtzon 1915, p. 926)", note:"Assyrian is-qa-al-lu-na (Sennacherib)."},
  {form:"אַשְׁקְלוֹן Ashqelon", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he", quote:"וַיֵּרֶד אַשְׁקְלוֹן", trans:"and he went down to Ashkelon", where:"Judges 14:19"},
  {form:"Ἀσκάλων Askalon", lang:"Greek", when:"From the 4th c. BCE", quote:"Ἀσκάλωνος", trans:"of Ascalon", where:"Pseudo-Scylax §104 (Müller 1855, p. 79)"},
  {form:"عسقلان ʿAsqalān", lang:"Arabic", when:"From the 7th c.", rtl:"ar", quote:"عَسْقَلان على البحر", trans:"ʿAsqalān on the sea", where:"Al-Muqaddasī (985), ed. de Goeje, p. 174"},
  {form:"المجدل al-Majdal", lang:"Arabic", when:"Middle Ages to 1948", quote:"Mejdel … the most important modern place in the district", trans:"English original", where:"Survey of Western Palestine, Memoirs II (1882), p. 410", note:"Arabic المجدل in the 1931 census (Mills, p. 5). The meaning ‘the tower’ is still to anchor."},
  {form:"אשקלון Ashkelon", lang:"Hebrew", when:"From the 1950s", anchor:"The Israeli city's official name, after Migdal Gad (general knowledge)."}
];
const NAME_MORE = ["Majdal was renamed Migdal Gad, then Migdal Ashkelon, then Ashkelon after joining Afridar in 1953 (dates to anchor).", "Ugaritic ảṯqlny (Bordreuil and Pardee; as cited by Huehnergard 2018).", "The shallot (Allium ascalonicum) is named after the city."];
const NAME_ALT = "The name may come from the Semitic root š-q-l, ‘to weigh’, as in shekel; this is a guess.";

ATLAS.addCity({
  id: "ashkelon", name: "Ashkelon", title: "Ashkelon and al-Majdal through time",
  tri: [{t:"אשקלון", lang:"he"}, {t:"عسقلان · المجدل", lang:"ar"}, {t:"Ashkelon · Askalon · al-Majdal"}],
  center: [34.5620, 31.6660], zoom: 13, start: 0.2,
  labelAt: [34.5620, 31.6800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ashkelon · Askalon · ʿAsqalān · al-Majdal · Ashkelon"
});
})();
