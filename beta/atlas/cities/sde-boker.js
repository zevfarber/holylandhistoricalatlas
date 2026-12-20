// Sde Boker / Midreshet Ben-Gurion: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass, city pipeline).
// A kibbutz in the central Negev highlands, founded 1952; Ben-Gurion's home and grave. The ancient stops are regional (the
// Nabataean town of Avdat/Oboda lies about 9 km south). Hard item for Grok (brief sde-boker): the removal of the ʿAzāzma
// Bedouin of the central Negev, a bare frame until each side is anchored. Routine stops: sde-boker-routine (HELD for ChatGPT).
// Positions: kibbutz and hut from OpenStreetMap; the grave and Avdat placed by eye (approximate). No quotes from memory.
(function(){

const STOPS = [
  {name:"Nabataean", from:-300, to:106, ruler:"The Nabataean kingdom", tint:"#d9c7a0", note:"The incense road from Petra to Gaza crosses the central Negev. Oboda (Avdat), about 9 km south of today's kibbutz, is first a seasonal Nabataean road station; it grows into a town late in the 1st century BCE."},
  {name:"Roman and Byzantine", from:106, to:650, ruler:"Rome (province of Arabia, later Palaestina Tertia), then the Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"Avdat is a Byzantine town with churches. Farms with terraces and runoff fields spread through the wadis around it, including near Sde Boker."},
  {name:"Early Islamic", from:650, to:1000, ruler:"The caliphates", tint:"#cdb8a2", note:"An earthquake probably ends town life at Avdat early in the 7th century. Farming in the highlands goes on for centuries more; when and why it ends is debated."},
  {name:"Bedouin lands", from:1000, to:1948, ruler:"The caliphates, Ayyubids, Mamluks, Ottomans (district of Beersheba from 1900), then the British Mandate", tint:"#cdb8a2", note:"No town stands here. The land is grazing ground of Bedouin; by the 19th century the central Negev highlands are the land of the ʿAzāzma confederation. Who grazed here before that is not known here yet."},
  {name:"War of 1948", from:1948, to:1950, ruler:"Contested, then Israel", tint:"#d8b4b4", note:"Israeli forces take the Negev between October 1948 and March 1949."},
  {name:"ʿAzāzma removals", from:1950, to:1952, ruler:"Israel (military rule)", tint:"#d6c2a0", note:"Many of the ʿAzāzma Bedouin of the central Negev are no longer here by the mid-1950s. How and why they left is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Kibbutz and Ben-Gurion", from:1952, to:1973, ruler:"Israel", tint:"#b4c6e0", note:"Kibbutz Sde Boker is founded in 1952. Prime Minister David Ben-Gurion joins it in December 1953 and lives in a hut here in 1953–55 and again after he leaves office in 1963. Midreshet Sde Boker, a school campus at the edge of the Zin canyon, is founded in the 1960s."},
  {name:"Since 1973", from:1973, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Ben-Gurion dies in December 1973 and is buried beside his wife Paula above the Zin canyon. His hut is a museum; Midreshet Ben-Gurion holds institutes of Ben-Gurion University."}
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
  {site:"avdat", status:"draft",
   claim:"The Nabataeans used Oboda (Avdat) as a station on the incense road, seasonally at first; a royal family's names stand on its acropolis.",
   quote:"ʿbdt w fṣʾl w šʿwdt bny ḥrtt",
   trans:"Obodas, Phasael and Shaʿudat, children of Aretas",
   transNote:"Nabataean Aramaic in transliteration. AI-found (ChatGPT) reading, not yet checked against the edition.",
   where:"Inscription from the ruins of the lower staircase on the acropolis. M. Al-Ajrami, ‘Nabataean Royal Inscriptions’, EJARS 14.2 (2024), pp. 249–254, p. 251, §3.4, line 1 (first published by A. Negev, IEJ 11, 1961, pp. 127–138; that edition not yet seen). ‘Obodas’ here is a person, not the town's name.",
   more:["Israel's World Heritage nomination, Incense Route – Desert Cities in the Negev, p. 59: a road station from the 4th or early 3rd century BCE; Rome annexes the kingdom in 106 CE.", "T. Erickson-Gini, ‘Oboda and the Nabataeans’, Strata 32 (2014), p. 81: seasonal camping as early as the 3rd century BCE, a break after Alexander Jannaeus takes Gaza (c. 99 BCE), new building late in the 1st century BCE; p. 90 on Aretas IV's inscriptions. A founding year, or a town from 300 BCE, is not shown by the evidence.", "At the spring of ʿEn ʿAvdat an inscription opens ‘before Obodas the god’ (M. al-Hamad, on the ʿAin ʿAvdat inscription, p. 159, citing Negev 1986, pp. 56–57)."]},
  {site:"avdat", status:"draft",
   claim:"Avdat is a Christian town in the 6th century, with a shrine of Saint Theodore where its dead were buried.",
   quote:"Ἀνεπάη Ζαχαρίας Ἰωάννου ἐτῶν κʹ […] ἐτάφη δὲ ἐν τῷ μαρτυρίῳ τοῦ ἁγίου Θεοδώρου",
   trans:"Zacharias son of John died, aged twenty […] and was buried in the martyr shrine of Saint Theodore.",
   transNote:"AI translation (ChatGPT), not yet checked against the edition.",
   where:"Epitaph dated by its editors to 19 December 541 CE. Inscriptions of Israel/Palestine, Avdat, odob0003.",
   more:["R. Arav, S. Filin and Y. Avni, ‘Reconstructing the Landscape of the Past in the Agricultural Terraces of the City of Avdat’, ISPRS Archives XLII-2/W15 (2019), pp. 117–118: two terraced field systems beside Naḥal Avdat; walls slowed runoff and kept the soil wet; main building phase in the region 3rd–4th centuries CE. The fields replanted by the Avdat research farm since 1958 are modern reconstructions."]},
  {site:"kibbutz", status:"draft",
   claim:"Someone passing through or living near Sede Boqer carved a dated prayer in 704 CE, under the Umayyad caliphs. The town of Avdat itself was no longer lived in; when and why the farms of the highlands ended is debated.",
   quote:"Āmīn Rabb al-ʿālamīn […] Rabb al-nās ajmaʿīn",
   trans:"Amen, Lord of the worlds […] Lord of all people.",
   transNote:"Arabic in romanization; the Arabic script is not yet seen. AI translation (ChatGPT), not yet checked against the edition.",
   where:"Rock inscription MA 4265, Sede Boqer area, dated 1 Dhū al-Ḥijja 85 AH (704 CE), a prayer for Ḥakīm ibn ʿAmr. Y. D. Nevo and J. Koren, Crossroads to Islam, pp. 367 and 385 (their English: ‘Amen Lord of Creation, Lord of the people, all of them’); F. Rauwel, Formulaire de graffitologie arabe (2023), table entry MA4 265. Its exact spot is not on this map.",
   more:["How the towns ended, three views: T. Erickson-Gini (Strata 32, 2014, p. 100) puts a destructive earthquake at Avdat after 617 CE and finds no Early Islamic settlement at Oboda.", "D. Fuks and colleagues (PNAS 117, 2020, p. 19780) see the Negev wine trade shrink from the mid-6th century, from grape seeds and jars at Elusa, Shivta and Nessana.", "Y. Avni, G. Avni and N. Porat (Journal of Arid Environments 163, 2019, p. 127) date the end of terrace farming about three centuries after the Muslim conquest, a gradual change; Arav and colleagues (2019) put it around or after the 10th century.", "On climate: I. Orland and R. Bookman with their colleagues see a drying trend; P. Vaiglova and colleagues (Scientific Reports 10, 2020, 1512) argue from animal teeth that the local climate stayed stable and point to changing imperial priorities."]},
  {site:"kibbutz", status:"draft",
   claim:"By 1838 the highlands around today's Sde Boker are named as the land of the ʿAzāzma Bedouin. The 1931 census counts 8,661 ʿAzāzma.",
   quote:"The mountainous district north of Jebel 'Araif and el-Mukrah, and between el-'Arabah and the Tiyahah, is inhabited by the 'Azazimeh",
   where:"E. Robinson and E. Smith, Biblical Researches in Palestine, Mount Sinai, and Arabia Petraea, vol. 1, journey of 9 April 1838, pp. 274–275. Census: E. Mills (ed.), Census of Palestine 1931, sub-district Beersheba, p. 9, group El Azazma, ten sections, 8,661 persons.",
   more:["A. Meir, As Nomadism Ends (1997), ch. 4, drawing on Bar-Zvi, Ben-David and Orion: the ʿAzāzma came from Sinai early in the 19th century. Who grazed here in the centuries before is not known here.", "ʿĀrif al-ʿĀrif, Taʾrīkh Bīr al-Sabʿ wa-qabāʾilihā (1934), describes the ʿAzāzma lands as reaching from Beersheba south to Wadi Ramon and the cliffs over the Arava; his own page is not yet seen (quoted through a later encyclopaedia, p. 813)."]},
  {site:"kibbutz", status:"draft",
   claim:"Israeli forces cross the central Negev highlands in Operation Uvda, 5–10 March 1949, on their way to Umm Rashrash (today Eilat).",
   quote:"ליום ההגנה לי\"א באדר מגישות חטיבות הנגב פלמ\"ח וחטיבת גולני את מפרץ אילת למדינת ישראל.",
   rtl:true,
   trans:"For Haganah Day, the eleventh of Adar, the Palmach Negev Brigade and the Golani Brigade present the Gulf of Eilat to the State of Israel.",
   transNote:"AI translation (ChatGPT), not yet checked against the original.",
   where:"Telegram of the brigade commanders Nahum Sarig and Nahum Golan from Umm Rashrash, dated 9 Adar 5709 (10 March 1949). Palmach archive, Operation Uvda, item 8509. The Negev Brigade's route through the central highlands on 6 March: IDF and Defense Establishment Archives 1–5205/1949 (the order's own wording not yet seen).",
   more:["Neither document records a battle at the future kibbutz or when Bedouin families of the area left or came back. That question belongs to the next stop and is still being researched."]},
  null,
  {site:"kibbutz", status:"draft",
   claim:"Sde Boker is founded as a herders' farm on 15 May 1952. Ben-Gurion writes to its members a year later and moves there on 14 December 1953.",
   quote:"בעיתונים קראתי שבימים אלה מלאה שנה לקיום משקכם. […] למה לא זכיתי להשתתף במעשה מעין זה?",
   rtl:true,
   trans:"I read in the newspapers that these days mark a year since your farm came into being. […] Why didn't I have the good fortune to take part in such an undertaking?",
   transNote:"AI translation (ChatGPT), not yet checked against the original.",
   where:"David Ben-Gurion to the members of Sde Boker, HaKirya, 14 Sivan 5713 (28 May 1953), reproduced in T. Katzir, Documentation of the Ben-Gurion Hut compound, Sde Boker (Hebrew), ch. 3, p. 11. Founding date and move: same work, p. 6 (timeline).",
   more:["Midreshet Sde Boker: cornerstone 1962 (the community's own history); its first institution, the field school, opens in 1963 (Knesset Research and Information Center, Midreshet Sde-Boker and the Blaustein Institutes, p. 2).", "The name: Sde Boker, ‘field of the herdsman’; Katzir (p. 7, after Aviva Popper) ties it to Har Boker and Naḥal Boker, which Bedouin called Har ‘Baqar’ and Wadi ‘Baqar’."]},
  {site:"grave", status:"draft",
   claim:"David Ben-Gurion dies on 1 December 1973 and is buried on 3 December beside Paula, above the Zin canyon.",
   where:"Funeral footage dated 3 December 1973 (AP Archive, ‘SYND 03-12-73 Ben Gurion's Funeral in Negev’); JTA bulletin of 4 December 1973. Date of death: Katzir, p. 6.",
   more:["Bedouin communities still live in the highlands, e.g. ʿAbda beside the ancient town and Sahel al-Bager at Ramat Tziporim, whose planning status was decided on 7 May 2019 (their own accounts on the Land of Tents site).", "Popular culture and memory: Ben-Gurion's own Passover Haggadot for the Sde Boker seder (1956, 1958); the state memorial ceremony at the grave each year; the Bedouin directors' film ‘Back and Forth’ (2010) and ABC's ‘Evicting the Bedouin’ (2005) on the ʿAzāzma and the Negev Bedouin; Amnon Neumann's testimony (2010) of a Palmach officer on the ʿAzāzma and Tarabin in 1948–49."]}
];

const SITES = [
  {id:"avdat", at:[34.7728, 30.7943], side:"left", phases:[
    ...perPeriod(-300, 106, {name:"Oboda (Avdat), Nabataean road station", state:"active", blurb:"About 9 km south of the kibbutz. Position approximate.", known:"consensus", basis:"Excavations at Avdat (to cite)."}),
    ...perPeriod(106, 650, {name:"Oboda (Avdat), Byzantine town", state:"active", blurb:"Churches, houses and farms around it. Position approximate.", known:"consensus", basis:"Excavations at Avdat (to cite)."}),
    ...perPeriod(650, 1948, {name:"ʿAbda (ruin)", state:"ruin", blurb:"The ruined town; when it was finally abandoned is debated.", known:"consensus", basis:"Excavations; Survey of Western Palestine (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Avdat National Park", state:"ruin", blurb:"Excavated ruins.", basis:"General knowledge."})
  ]},
  {id:"kibbutz", at:[34.7926, 30.8737], side:"right", phases:[
    ...perPeriod(1952, 2027, {name:"Kibbutz Sde Boker", state:"active", blurb:"Founded 1952.", basis:"General knowledge."})
  ]},
  {id:"hut", at:[34.7903, 30.8737], side:"left", phases:[
    ...perPeriod(1952, 1973, {name:"Ben-Gurion's hut", state:"active", blurb:"His home in 1953–55 and from 1963.", basis:"General knowledge."}),
    ...perPeriod(1973, 2027, {name:"Ben-Gurion's Desert Home (museum)", state:"active", blurb:"The hut kept as he left it.", basis:"General knowledge."})
  ]},
  {id:"grave", at:[34.7834, 30.8509], side:"right", phases:[
    ...perPeriod(1973, 2027, {name:"Graves of David and Paula Ben-Gurion", state:"active", blurb:"Above the Zin canyon, beside Midreshet Ben-Gurion. Position approximate.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-300, to:1952, name:"Central Negev highlands"},
  {from:1952, to:2027, name:"Sde Boker"}
];

const EXTENTS = [];

const NAMES = [
  {form:"שדה בוקר Sde Boker", lang:"Hebrew", when:"From 1952", anchor:"‘Field of the herdsman’; tied to Har Boker and Naḥal Boker, called Har ‘Baqar’ and Wadi ‘Baqar’ by Bedouin (T. Katzir, documentation of the Ben-Gurion hut, p. 7, after Aviva Popper)."},
  {form:"Oboda / عبدة ʿAbda", lang:"Greek / Arabic", when:"Ancient and later (Avdat, nearby)", anchor:"Inscriptions and later maps (to quote)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "sde-boker", name: "Sde Boker", title: "Sde Boker through time",
  tri: [{t:"שדה בוקר", lang:"he"}, {t:"سديه بوكير", lang:"ar"}, {t:"Sde Boker"}],
  center: [34.7840, 30.8350], zoom: 11.8, start: 0.1, mapAt: [34.7926, 30.8737],
  labelAt: [34.8000, 30.8800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Sde Boker · Midreshet Ben-Gurion"
});
})();
