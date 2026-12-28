// Hazor / Tel Hazor (Tell el-Qedah): the great Canaanite city of the north, then an Israelite city. Started 11 Dec 2026
// (first lean pass, automatic pipeline). Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/hazor.md). Never fill quotes in from memory.
// Who destroyed Late Bronze Hazor, and when, is debated (Yadin, Ben-Tor: Israelites; others: Sea Peoples, rival cities, revolt);
// the date of the six-chambered gate (Solomon or later) is debated too. Both go under Read more, not into the core claim.
// Whether any village or Bedouin encampment by the tell was emptied in 1948 is asked in the brief; if so it gets its own stop.
(function(){

const STOPS = [
  {name:"Early Bronze", from:-3000, to:-2300, ruler:"A town of its own; no ruler's name is known", tint:"#e6d3b0", note:"A town stands on the upper mound, on the road from Egypt to Syria above the Hula valley."},
  {name:"Middle Bronze", from:-2000, to:-1550, ruler:"The kings of Hazor", tint:"#d9c9a8", note:"Hazor becomes the largest city in the land: the upper mound and a great lower city inside earth ramparts, some 80 hectares. It trades with Mari on the Euphrates and Babylonia, whose archives name it."},
  {name:"Late Bronze", from:-1550, to:-1250, ruler:"The kings of Hazor, under Egypt", tint:"#e3c3a3", note:"Under Egyptian rule Hazor is still the great city of the north, with palaces and temples. A king of Hazor writes to Pharaoh in the Amarna letters. In the 13th century BCE the city is burnt; who destroyed it is debated."},
  {name:"After the fire", from:-1250, to:-950, ruler:"No city; small settlements", tint:"#d9c9a8", note:"Only small, poor settlements stand on the ruined upper mound. The lower city is never built again."},
  {name:"Israelite city", from:-950, to:-732, ruler:"The kings of Israel (from c. 930 BCE, the northern kingdom)", tint:"#cba3b3", note:"A fortified city with a six-chambered gate is built on the upper mound, later with a deep water shaft and storehouses."},
  {name:"732 BCE", from:-732, to:-731, exact:true, ruler:"Assyria", tint:"#d6c2a0", note:"The Assyrian king Tiglath-pileser III takes Hazor and Galilee; the Bible says he carried their people off to Assyria (2 Kings 15:29). The city is burnt."},
  {name:"Forts on the mound", from:-731, to:-63, ruler:"Assyria, Babylon, the Persian Empire, the Hellenistic kingdoms, the Hasmoneans", tint:"#b9c79c", note:"Only forts and a citadel stand on the mound. The plain of Hazor is the scene of a battle of Jonathan the Hasmonean."},
  {name:"Ruin", from:-63, to:1917, ruler:"Rome, Byzantium, the caliphates, the Crusaders, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The mound lies in ruins in farmland. Its Arabic name is Tell el-Qedah."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The kibbutz of Ayyelet HaShahar is founded beside the mound in the 1910s. In the 1920s the archaeologist John Garstang identifies the mound as Hazor."},
  {name:"Israel", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Yigael Yadin digs the mound in 1955–58 and 1968, Amnon Ben-Tor from 1990. The town of Hatzor HaGlilit is founded nearby in 1953. Since 2005 Hazor is a UNESCO World Heritage Site, with Megiddo and Beersheba."}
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
  null,
  null,
  null,
  null,
  null,
  {"site": "upper", "status": "draft", "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hatzor-HouseofPillars.jpg?width=960", find:true, "caption": "The pillared storehouse of Israelite Hazor on the upper mound, part of the city destroyed in the 8th century BCE.", "credit": "The Neolithic ram, CC BY-SA 2.0, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:Hatzor-HouseofPillars.jpg"}, shows:"The book of Kings names Hazor among the towns that Assyria took in Galilee. Assyria's own record counts 13,520 captives without naming it, and the excavators found the city destroyed at about that time.", checked:"28 Dec 2026", state:"The Hebrew compared with 2 Kings 15:29 on Sefaria, 28 Dec 2026.", "claim": "The Book of Kings names Hazor among the northern cities Tiglath-pileser III took, and says he carried their people off to Assyria. His own inscriptions do not name Hazor, but count 13,520 people carried off from the land of Israel. On the mound, the Israelite city ends in a destruction layer that the excavators date to 732 BCE, with only a poor settlement above it.", "quote": "בִּימֵי פֶּקַח מֶלֶךְ־יִשְׂרָאֵל בָּא תִּגְלַת פִּלְאֶסֶר מֶלֶךְ אַשּׁוּר וַיִּקַּח אֶת־עִיּוֹן וְאֶת־אָבֵל בֵּית־מַעֲכָה וְאֶת־יָנוֹחַ וְאֶת־קֶדֶשׁ וְאֶת־חָצוֹר וְאֶת־הַגִּלְעָד וְאֶת־הַגָּלִילָה כֹּל אֶרֶץ נַפְתָּלִי וַיַּגְלֵם אַשּׁוּרָה", "rtl": "rtl", "trans": "In the days of Pekah king of Israel came Tiglath-pileser king of Assyria, and took Ijon, and Abel-beth-maacah, and Janoah, and Kedesh, and Hazor, and Gilead, and Galilee, all the land of Naphtali; and he carried them captive to Assyria.", "transNote": "JPS 1917", "where": "2 Kings 15:29 (Hebrew from Sefaria, cantillation removed). Written later than the events; it is the only text that names Hazor in this campaign.", "also": [{"quote": "6 ME 56 šal-[la-at URU.sa-...] 13 LIM 5 ME 20 [...] a-di mar-ši-ti-šú-nu", "rtl": "", "trans": "656 cap[tives from the city Sa..., ...] (altogether) 13,520 [people, ...] with their belongings.", "transNote": "Translation of H. Tadmor and S. Yamada, RINAP 1 (2011), via ORACC", "where": "Tiglath-pileser III, Annals, wall slab from Nimrud: RINAP 1, Tiglath-pileser III 21 (ORACC Q003434), lines 8'–10', in the account of ‘sixteen districts of the land Bīt-Ḫumrî (Israel)’. The slab is broken where more town names stood; Hazor is not named in any surviving inscription of his."}, {"quote": "The smashed vessels are attributed to the destruction caused by the Assyrian military campaign of Tiglath Pileser III against the Northern Kingdom of Israel in 732 BCE, when Israelite Ḥaẓor was entirely destroyed, as has been observed in other parts of the tell.", "rtl": "", "trans": "", "where": "S. Bechar and A. Ben-Tor, ‘Tel Ḥaẓor – 2019: Preliminary Report’, Hadashot Arkheologiyot 133 (2021), Area M4. Above it: ‘a small poor settlement dated to the late eighth century BCE’."}], "more": ["Tiglath-pileser's summary inscription of 731 BCE says he brought ‘all of its people’ of Israel to Assyria and set Hoshea as king (RINAP 1, no. 42, lines 15'b–19'a); his annals' figure of 13,520 is far smaller.", "How many were deported is debated. Z. Gal (Lower Galilee during the Iron Age, 1992) reads the survey evidence as near-total depopulation of Lower Galilee; N. Naʾaman (Tel Aviv 20, 1993), K. L. Younger (BAR 29/6, 2003) and A. Faust see a large but partial deportation, with flight and war deaths (as summarised by an AI research assistant; their pages to check).", "The layer is Yadin's Stratum VA. P. Torn Broers and D. Sandhaus (BASOR 396, 2026) argue that only squatters lived on the mound afterwards, not an Assyrian administrative centre (abstract seen)."], "alt": ""},
  null,
  null,
  null,
  {"site": "upper", "status": "draft", "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Tel-Hazor-1997.jpg?width=960", find:true, "caption": "The upper mound of Tel Hazor, looking toward the Hula valley.", "credit": "Bukvoed, CC BY 4.0, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:Tel-Hazor-1997.jpg"}, shows:"UNESCO listed Hazor in 2005, together with Megiddo and Beersheba.", "claim": "In 2005 UNESCO inscribed Hazor, with Megiddo and Beersheba, on the World Heritage List. Tel Hazor National Park was declared in 1967.", "quote": "Inscribes The Biblical Tels and Ancient Water Systems - Megiddo, Hazor and Beer Sheba (Israel) on the World Heritage List on the basis of cultural criteria (ii), (iii), (iv) and (vi)", "rtl": "", "trans": "", "where": "UNESCO World Heritage Committee, Decision 29 COM 8B.40 (Durban, 2005), para. 2; property 1108, renamed ‘The Biblical Tels – Megiddo, Hazor, Beer Sheba’. The park's declaration date (9 November 1967) is from UNESCO's periodic-reporting table.", "more": [], "alt": ""}
];

const SITES = [
  {id:"upper", at:[35.5688, 33.0179], side:"left", phases:[
    ...perPeriod(-3000, -2300, {name:"Upper mound (Early Bronze town)", state:"active", blurb:"The first town on the mound.", known:"consensus", basis:"Yadin's and Ben-Tor's excavations (to cite)."}),
    ...perPeriod(-2000, -1250, {name:"Upper city (acropolis)", state:"active", blurb:"Palaces and temples of Canaanite Hazor.", known:"consensus", basis:"Excavation reports (Yadin; Ben-Tor; to cite)."}),
    ...perPeriod(-1250, -950, {name:"Upper mound (small settlement)", state:"active", blurb:"Poor settlements on the burnt ruins.", known:"consensus", basis:"Excavation reports (to cite)."}),
    ...perPeriod(-950, -732, {name:"Israelite city", state:"active", blurb:"Gate, walls, water shaft and storehouses.", known:"consensus", basis:"Excavation reports (to cite)."}),
    ...perPeriod(-732, -63, {name:"Fort on the mound", state:"active", blurb:"Assyrian, Persian and Hellenistic forts.", known:"consensus", basis:"Excavation reports (to cite)."}),
    ...perPeriod(-63, 2027, {name:"Tel Hazor (Tell el-Qedah)", state:"ruin", blurb:"The ruined mound; excavated from 1955 and now a national park.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"lower", at:[35.5700, 33.0215], side:"right", phases:[
    ...perPeriod(-2000, -1250, {name:"Lower city", state:"active", blurb:"The great lower city inside earth ramparts. Outline approximate.", known:"consensus", basis:"Excavation reports (to cite)."}),
    ...perPeriod(-1250, 2027, {name:"Lower city (ruin)", state:"ruin", blurb:"Never built again after the 13th-century fire.", known:"consensus", basis:"Excavation reports (to cite)."})
  ]},
  {id:"ayelet", at:[35.5770, 33.0240], side:"right", phases:[
    ...perPeriod(1917, 2027, {name:"Ayyelet HaShahar", state:"active", blurb:"Kibbutz founded beside the mound in the 1910s. Position approximate.", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"hatzor", at:[35.5450, 32.9800], side:"left", phases:[
    ...perPeriod(1953, 2027, {name:"Hatzor HaGlilit", state:"active", blurb:"Town founded in 1953. Position approximate.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-3000, to:-63,  name:"Hazor"},
  {from:-63,   to:1926, name:"(Tell el-Qedah)"},
  {from:1926,  to:2027, name:"Tel Hazor"}
];

const EXTENTS = [
  {cls:"town",   from:-3000, to:-2300, ring:oval(35.5680, 33.0170, 0.0030, 0.0018)},
  {cls:"walled", from:-2000, to:-1250, ring:oval(35.5695, 33.0200, 0.0060, 0.0050)},
  {cls:"walled", from:-950,  to:-732,  ring:oval(35.5680, 33.0170, 0.0030, 0.0018)}
];

const NAMES = [
  {form:"Ḫaṣura", lang:"Akkadian (Mari letters)", when:"18th c. BCE", anchor:"Mari archives (to quote)."},
  {form:"Ḫaṣura", lang:"Akkadian (Amarna letters)", when:"14th c. BCE", anchor:"Amarna letters EA 227–228 (to quote)."},
  {form:"חָצוֹר Ḥaṣor", lang:"Hebrew (Bible)", when:"Iron Age", anchor:"Joshua 11:10; 1 Kings 9:15; 2 Kings 15:29 (to quote)."},
  {form:"تل القدح Tell el-Qedah", lang:"Arabic", when:"Ottoman and British", anchor:"Survey of Western Palestine (to quote)."},
  {form:"תל חצור Tel Ḥaẓor", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = ["Garstang's identification of Tell el-Qedah with Hazor (1926–28; to cite).", "Who destroyed Late Bronze Hazor, and when the six-chambered gate was built, are debated."];
const NAME_ALT = "The mound is also called Tell Waqqāṣ in some 19th-century sources (to check).";

ATLAS.addCity({
  id: "hazor", name: "Hazor", title: "Hazor through time",
  tri: [{t:"חצור", lang:"he"}, {t:"تل القدح", lang:"ar"}, {t:"Hazor"}],
  center: [35.5690, 33.0190], zoom: 14.6, start: 0.2,
  labelAt: [35.5690, 33.0190], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ḫaṣura · Ḥaṣor · Tell el-Qedah · Tel Hazor"
});
})();
