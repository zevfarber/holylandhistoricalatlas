// Ekron / Tel Miqne (Khirbat al-Muqannaʿ): Philistine city founded c. 1175 BCE, the city of the olive-oil industry under
// Assyria (7th c. BCE), the royal inscription of Achish son of Padi; destroyed by Babylon (own exact stop: the end of the
// city; whether its people were deported is asked in the brief); a ruin on farmland; 1948 frame for the villages around.
// Started 28 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Philistine city", from:-1175, to:-1000, ruler:"The Philistines", tint:"#e3c3a3", note:"By the reading of its excavators, T. Dothan and S. Gitin, newcomers with pottery and customs from the Aegean world build a large city here on the remains of a small Canaanite town; scholars identify them with the Philistines of the Bible and Egyptian texts (to anchor)."},
  {name:"Iron Age town", from:-1000, to:-701, ruler:"The Philistine kings of Ekron", tint:"#cba3b3", note:"The city shrinks to its upper mound. Ekron is one of the five Philistine cities of the Bible (to anchor)."},
  {name:"Under Assyria", from:-701, to:-604, ruler:"The kings of Ekron, vassals of Assyria", tint:"#c9b9a0", note:"In 701 BCE Sennacherib comes to Ekron, kills the officials who had handed over their king Padi to Hezekiah, and puts Padi back on the throne (by Sennacherib's own annals). Under Assyrian rule, its excavators write, Ekron becomes ‘the largest olive oil production center yet known from the ancient world’ (Gitin, Dothan and Naveh, Archaeology, 1998), with over a hundred presses (to anchor); a temple inscription found in 1996 names its ruler Achish son of Padi."},
  {name:"604 BCE", from:-604, to:-603, exact:true, ruler:"Babylon", tint:"#d6c2a0", note:"According to its excavators, Ekron is destroyed in the Babylonian campaign of 604 BCE, the year the Babylonian Chronicle tells of Ashkelon's capture (they also wrote 603 in 1998). They find that its people had fled before the attack, leaving silver and tools behind, and the Iron Age city is not rebuilt; no surviving text known to us records a deportation from Ekron."},
  {name:"Ruined mound", from:-603, to:1917, ruler:"Babylon, Persia, the Hellenistic kings, Rome, Byzantium, the caliphates and the Ottoman Empire", tint:"#cdb8a2", note:"Only a small settlement returns on part of the mound for a time (to anchor). The name is thought to live on in the village of ʿĀqir to the north (to anchor); the mound itself is known as Khirbat al-Muqannaʿ (to anchor)."},
  {name:"British", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The mound lies in the farmland of the Arab villages of the coastal plain (to anchor which)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, at the end of the British Mandate, then the State of Israel", tint:"#d6c2a0", note:"In 1948 the Arab villages around the mound, among them ʿĀqir about 9 km to the north, are emptied of their people (which, when and how is still being researched). Accounts differ; nothing more is shown until each side is anchored in its own words."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Kibbutz Revadim is built nearby (to anchor). Excavations from 1981 to 1996 uncover the Philistine city and the inscription (to anchor). Popular culture and memory (to anchor)."}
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

const PERIOD_ANCHORS = STOPS.map(() => null);

PERIOD_ANCHORS[2] = {"site": "tel", "status": "draft", "claim": "In 701 BCE Sennacherib takes Ekron, kills the officials who had handed their king Padî to Hezekiah, counts the guilty citizens as booty, and puts Padî back on the throne.", shows:"Sennacherib's own annals, written for the Assyrian king within months of the campaign: the officials put to death, the citizens who took part carried off as booty, the rest set free, Padî restored. A temple inscription found at Ekron in 1996 names Padî's son Achish as ruler of Ekron, from the city's own side.", "quote": "a-na URU.am-qar-ru-na aq-rib-ma LÚ.GÌR.NÍTA.MEŠ LÚ.NUN.MEŠ ša ḫi-iṭ-ṭu ú-šab-šu-ú a-duk-ma ina di-ma-a-ti si-ḫir-ti URU a-lul pag-ri-šú-un DUMU.MEŠ URU e-piš an-ni ù gíl-la-ti a-na šal-la-ti am-nu si-it-tu-te-šú-nu la ba-bil ḫi-ṭi-ti ù gul-lul-ti ša a-ra-an-šú-nu la ib-šu-ú uš-šur-šu-un aq-bi", "rtl": "", "trans": "I approached the city Ekron and I killed the governors (and) nobles who had committed crime(s) and hung their corpses on towers around the city; I counted the citizens who had committed the criminal acts as booty; (and) I commanded that the rest of them, (those) who were not guilty of crimes or wrongdoing, (to) whom no penalty was due, be allowed to go free.", "transNote": "Translation of A. K. Grayson and J. Novotny, RINAP 3/1 (2012)", "where": "Sennacherib, Rassam Cylinder (text no. 4), lines 46–47, in A. K. Grayson and J. Novotny, The Royal Inscriptions of Sennacherib, King of Assyria (704–681 BC), Part 1 (RINAP 3/1, Winona Lake, 2012), p. 65 (Akkadian transliteration (Akkadian quoted from the start of the passage in line 46) and the editors' English; open access, epub.ub.uni-muenchen.de/119669). Lines 42–43 (p. 64) tell why: the officials and people of Ekron had put Padî, ‘their king who was bound by treaty and oaths to Assyria’, in iron fetters and handed him to Hezekiah of Judah. Line 48: ‘I brought out Padî, their king, from the city Jerusalem and placed (him) on the lordly throne over them’.", "also": [{"claim": "The dedication of a temple at Ekron by Achish son of Padî, ruler of Ekron (first half of the 7th century BCE), found in place in 1996.", "quote": "bt·bn·ʾkyš·bn·pdy·bn·ysd·bn·ʾdʾ·bn·yʿr·šrʿqrn·lpt[ ]yh·ʾdth", "rtl": "", "trans": "The temple that he built, Akhayus, son of Padi, son of Yasad, son of Ada, son of Ya'ir, ruler of Ekron, for Ptgyh his Lady.", "transNote": "Translation of S. Noegel (2006)", "where": "Ekron royal dedicatory inscription (Israel Museum, IAA 1997-2912; KAI 286), lines 1–3. Transliteration as given in the Wikipedia article on the inscription, as given by Wikipedia (‘Ekron Royal Dedicatory Inscription’); the first edition is S. Gitin, T. Dothan and J. Naveh, Israel Exploration Journal 47 (1997), pp. 1–16 (not seen, so the transliteration is not yet collated with it). Translation: S. Noegel, in M. W. Chavalas (ed.), The Ancient Near East: Historical Sources in Translation (Blackwell, 2006), no. 142, p. 373. The third letter of the goddess's name is read g (Gitin, Dothan and Naveh), n (Demsky, JANES 25, 1997) or r (Görge, BN 93, 1998, as reported by Wikipedia). Demsky reads the name as Greek potnia, ‘lady’ (p. 3)."}], "more": ["Noegel (2006, p. 373) and Gitin, Dothan and Naveh (1997, p. 11) note that Akhayus (Assyrian Ikausu) may be an Aegean name, read by some as ‘Achaean’; it matches the name of Achish, king of Gath in 1 Samuel, a different, earlier figure. Aaron Demsky (JANES 25, 1997, p. 2) prefers to read the name as Anchises."]};
PERIOD_ANCHORS[3] = {"site": "tel", "status": "draft", "claim": "Ekron is destroyed in the Babylonian campaign of 604 BCE; its excavators find that its people had fled before the attack.", shows:"Two kinds of evidence. The Babylonian Chronicle, a Babylonian court record, tells of Nebuchadnezzar taking Ashkelon in Kislīmu of his first year (late 604 BCE); it does not name Ekron. The excavators of Ekron date its destruction to that campaign and read the silver and tools left behind, with no skeletons, as a flight of its people before the attack. No text records a deportation from Ekron.", "quote": "As no such aid was forthcoming, the Ekronites fled the city with the intention of returning after the Babylonians had left, as evidenced by the caches of silver and jewelry and valuable agricultural tools left behind. Their flight is also supported by the lack of human skeleton remains.", "where": "Seymour Gitin, ‘Introduction’, in S. Gitin, S. M. Ortiz and T. Dothan, Tel Miqne 10/1: Tel Miqne-Ekron Excavations 1994–1996, Field IV Upper and Field V, The Elite Zone, Part 1 (Eisenbrauns / Penn State University Press, 2022), p. xxii (publisher's sample chapter). The same page dates the destruction of Temple Complex 650 ‘at the end of Stratum IB during the campaign of Neo-Babylonian King Nebuchadrezzar in 604 BCE’.", "also": [{"claim": "The Babylonian Chronicle on Ashkelon, 604 BCE (Ekron is not named).", "quote": "He marched to the city of Aškelon and captured it in the month of Kislîmu. He captured its king and plundered it and carried off spoil from it. He turned the city into a mound and heaps of ruins", "where": "Babylonian Chronicle ABC 5 (BM 21946), obverse lines 18–20, translation on Livius.org adapted from A. K. Grayson, Assyrian and Babylonian Chronicles (1975) and J.-J. Glassner, Mesopotamian Chronicles (2004)."}], "more": ["According to Gitin (2022, p. xxii), the Aramaic Saqqara (Adon) papyrus, a ruler's plea to Pharaoh for help against Babylon, came from Ekron; he cites B. Porten (Biblical Archaeologist 44, 1981, pp. 41–45), who proposed that a Demotic note on its back points to Ekron (Porten's wording not seen here). The city's name is lost in the letter. Others placed Adon at Ashkelon (W. F. Albright, H. L. Ginsberg, J. Bright, J. A. Fitzmyer, D. J. Wiseman) or in Phoenicia (D. Winton Thomas), and S. H. Horn (AUSS 6, 1968, pp. 40–45) thought it ‘futile to speculate’.", "Jeremiah 47 and Zephaniah 2:4 speak of the Philistine cities' doom (not yet quoted here)."]};
const SITES = [
  {id:"tel", at:[34.8502, 31.7785], side:"left", phases:[
    ...perPeriod(-1175, -603, {name:"Ekron", state:"active", blurb:"The city on the mound of Tel Miqne. Position: OpenStreetMap node 278473183.", known:"consensus", basis:"Excavations of Tel Miqne-Ekron (T. Dothan and S. Gitin, 1981–1996; to cite)."}),
    ...perPeriod(-603, 2027, {name:"Tel Miqne (Khirbat al-Muqannaʿ)", state:"ruin", blurb:"The mound of Ekron.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"revadim", at:[34.8153, 31.7730], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Revadim (kibbutz)", state:"active", blurb:"Kibbutz near the mound. Position: OpenStreetMap way 82284957.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-1175, to:-603, name:"Ekron"},
  {from:-603, to:2027, name:"Tel Miqne (Ekron)"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ʿqrn (Ekron)", lang:"Phoenician-script inscription", when:"7th century BCE", anchor:"To cite (Ekron royal inscription)."},
  {form:"Amqarruna", lang:"Akkadian", when:"Assyrian annals", anchor:"To cite."},
  {form:"עקרון Ekron", lang:"Hebrew", when:"The Bible; today", anchor:"To cite."},
  {form:"خربة المقنع Khirbat al-Muqannaʿ", lang:"Arabic", when:"Ottoman and Mandate", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "ekron", name: "Ekron", title: "Ekron through time",
  tri: [{t:"עקרון", lang:"he"}, {t:"عقرون", lang:"ar"}, {t:"Ekron"}],
  center: [34.845, 31.777], zoom: 14, start: 0.3,
  labelAt: [34.8502, 31.7815], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ekron · Tel Miqne · Khirbat al-Muqannaʿ · עקרון · عقرون"
});
})();
