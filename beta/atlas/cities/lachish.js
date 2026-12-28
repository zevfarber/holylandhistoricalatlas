// Lachish / Tel Lachish (Tell ed-Duweir): Canaanite city, second city of Judah, besieged by Sennacherib in 701 BCE. Started 12 Dec 2026
// (first lean pass, automatic pipeline). Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/lachish.md). Never fill quotes in from memory.
// The Arab village of al-Qubayba, whose lands took in the mound, was emptied in 1948: own stop (Zev, 10 Dec), shown only as a bare frame
// until each side's account is anchored; no unanchored or one-sided claim (Zev, 11 Dec). Position of the village to be fixed by Grok.
(function(){

const STOPS = [
  {name:"Middle Bronze", from:-1800, to:-1550, ruler:"A Canaanite city-state", tint:"#d9c9a8", note:"A Canaanite city with earth ramparts stands on the mound in the Shephelah, the low hills between the coast and the Judean highlands."},
  {name:"Late Bronze", from:-1550, to:-1150, ruler:"The kings of Lachish, under Egypt", tint:"#e3c3a3", note:"Lachish is a Canaanite city under Egyptian rule; its kings write to Pharaoh in the Amarna letters. The city is destroyed in the 12th century BCE."},
  {name:"Abandoned", from:-1150, to:-950, ruler:"No city", tint:"#d9c9a8", note:"For some two centuries the mound lies empty."},
  {name:"Judah", from:-950, to:-701, ruler:"The kingdom of Judah", tint:"#cba3b3", note:"Lachish becomes Judah's second city after Jerusalem, with a great palace-fort and double walls. In 701 BCE the Assyrian king Sennacherib besieges it and shows the siege on the walls of his palace at Nineveh."},
  {name:"701 BCE", from:-701, to:-700, exact:true, ruler:"Assyria", tint:"#d6c2a0", note:"Sennacherib takes Lachish. His palace reliefs show its people led away into exile, and his annals claim a great number of people carried off from the towns of Judah."},
  {name:"Last years of Judah", from:-700, to:-587, ruler:"The kingdom of Judah, under Assyria, then Babylon", tint:"#cba3b3", note:"The city is rebuilt on a smaller scale. Letters written on potsherds in its gate, the Lachish letters, come from the last days before the Babylonian conquest."},
  {name:"Babylonian conquest", from:-587, to:-586, event:true, ruler:"Babylon", tint:"#d6c2a0", note:"The Babylonians take and burn Lachish. The people of Judah are carried off to Babylon or flee."},
  {name:"Persian and Hellenistic", from:-586, to:-150, ruler:"Babylon, the Persian Empire, then the Hellenistic kingdoms", tint:"#b9c79c", note:"A Persian governor's residency and a small shrine stand on the mound. After the Hellenistic period the mound is left for good."},
  {name:"Mound left", from:-150, to:1917, ruler:"The Hasmoneans, Rome, Byzantium, the caliphates, the Crusaders, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"After the Hellenistic period no town stands on the mound. About 300 CE Eusebius still knows a village called Lachis nearby (exactly where is not known). Later the mound, Tell ed-Duweir, lies in the fields of the village of al-Qubayba."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"W. F. Albright identifies Tell ed-Duweir as Lachish. A British expedition under James Starkey digs it from 1932 and finds the Lachish letters; Starkey is killed on the road in 1938."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In late October 1948 Israeli forces take al-Qubayba, and its people leave and do not return. How and why this happened is told differently. The accounts are being gathered; each side's account will be shown here, in its own words, once it is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The moshav of Lakhish is founded nearby in the 1950s. The mound is dug again from 1973 and is now a national park."}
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
  {"site": "siege", "status": "draft", "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Judaean_people_are_being_deported_into_exile_after_the_capture_of_Lachish.jpg?width=960", find:true, "caption": "Sennacherib's reliefs from Nineveh: Judaean families leave Lachish with their goods and animals, going into exile (British Museum, panels WA 124907–124908).", "credit": "Osama Shukir Muhammed Amin FRCP(Glasg), CC BY-SA 4.0, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:Judaean_people_are_being_deported_into_exile_after_the_capture_of_Lachish.jpg"}, shows:"Sennacherib had the fall of Lachish carved on his palace walls, with its people walking into exile and the city named in the caption. Kings also places him at Lachish.", "claim": "In 701 BCE the Assyrian king Sennacherib took Lachish. His palace reliefs at Nineveh show the city's people led away into exile, and the caption names the city.", "quote": "md30-PAP.MEŠ-SU MAN ŠÚ MAN KUR aš-šur ina GIŠ.GU.ZA né-me-di ú-šib-ma šal-la-at URU.la-ki-su ma-ḫa-ar-šu e-ti-iq", "rtl": "", "trans": "Sennacherib, king of the world, king of Assyria, sat in (his) armchair and the booty of the city Lachish passed before him.", "transNote": "Translation of A. K. Grayson and J. Novotny, RINAP 3/1 (2012), via ORACC", "where": "Epigraph on the Lachish relief, British Museum BM 124911; RINAP 3, Sennacherib 066 (ORACC Q003540), lines 1–4, in Akkadian transliteration.", "also": [{"quote": "ša mḫa-za-qi-a-ú KUR.ia-ú-da-a-a 46 URU.MEŠ-šú É BÀD.MEŠ dan-nu-ti … 2 ME LIM 1 ME 50 UN.MEŠ TUR GAL NITA u MUNUS … ul-tu qer-bi-šú-un ú-še-ṣa-am-ma šal-la-tiš am-nu", "rtl": "", "trans": "(As for) Hezekiah of the land Judah, I surrounded (and) conquered forty-six of his fortified walled cities and small(er) settlements in their environs … I brought out of them 200,150 people, young (and) old, male and female … and I counted (them) as booty.", "transNote": "Translation of Grayson and Novotny, RINAP 3/1 (2012), via ORACC; shortened", "where": "Sennacherib's annals, Rassam Cylinder, RINAP 3, Sennacherib 004 (ORACC Q003478), lines 49–51 (the Taylor Prism, Sennacherib 022, iii 18–27, gives the same figure). The annals do not name Lachish; the number counts all 46 towns."}, {checked:"28 Dec 2026", state:"The Hebrew compared with 2 Kings 18:14 on Sefaria, 28 Dec 2026.", "quote": "וַיִּשְׁלַח חִזְקִיָּה מֶלֶךְ־יְהוּדָה אֶל־מֶלֶךְ־אַשּׁוּר לָכִישָׁה לֵאמֹר חָטָאתִי שׁוּב מֵעָלַי", "rtl": "rtl", "trans": "And Hezekiah king of Judah sent to the king of Assyria to Lachish, saying: ‘I have offended; return from me’", "transNote": "JPS 1917", "where": "2 Kings 18:14 (Hebrew without cantillation, from Sefaria). 18:17: the king of Assyria sends his officers ‘from Lachish’ to Jerusalem."}], "more": ["The siege ramp on the south-west corner: identified by Y. Yadin (1973) and dug by D. Ussishkin; about 50–75 m wide at the base and 50–60 m long (Ussishkin, The Renewed Archaeological Excavations at Lachish, 2004, ch. 13, pp. 695–767, cited via Garfinkel et al. 2021; Ussishkin's pages not yet seen).", "The figure 200,150 is debated: it is oddly precise and counts people from all 46 towns, not Lachish alone (pages for this debate to add).", "The older caption ‘I give permission for its slaughter’ is A. H. Layard's 19th-century rendering, not the current edition."], "alt": ""},
  {"site": "tell", "status": "draft", "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Lachish%2CTell_ed_Duweir%2C_Letter_4_Wellcome_L0005980.jpg?width=960", find:true, "caption": "Lachish Letter 4, a letter in ink on a potsherd from the last years before the Babylonian conquest, found in the city gate in 1935 (Israel Antiquities Authority, IAA 1938.128).", "credit": "Wellcome Collection L0005980, CC BY 4.0, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:Lachish%2CTell_ed_Duweir%2C_Letter_4_Wellcome_L0005980.jpg"}, shows:"An officer wrote in ink on this potsherd that he was watching for the signals of Lachish, because he could not see Azekah.", "claim": "In the last years of Judah, an officer at an outpost wrote to his lord at Lachish that he was watching for the fire-signals of Lachish, because Azekah could no longer be seen.", "quote": "wydʿ ky ʾl . mśʾt lkš . nḥnw šmrm . kkl . hʾtt . ʾšr ntn ʾdny . ky lʾ . nrʾh ʾt ʿzqh", "rtl": "", "trans": "and he will know that the (fire/smoke-)signals of Lachish we are watching, in accordance to all the signs which my lord has given, for we cannot see Azekah.", "transNote": "Translation of A. Zammit (2016)", "where": "Lachish Letter 4, reverse, lines 10–13, in Hebrew transliteration; A. Zammit, The Lachish Letters: A Reappraisal (Oxford DPhil, 2016), pp. 132–133 (museum number: Table 5.2, p. 250). Not in the British Museum, as often said.", "more": ["H. Torczyner's 1938 first edition reads some lines differently (Wellcome L0005981)."], "alt": ""},
  {"site": "tell", "status": "draft", shows:"Jeremiah names Lachish and Azekah as the last fortified cities of Judah still holding out.", checked:"28 Dec 2026", state:"The Hebrew compared with Jeremiah 34:7 on Sefaria, 28 Dec 2026.", "claim": "The Book of Jeremiah places Lachish and Azekah among the last fortified cities of Judah still holding out against Babylon. The excavators assign the burnt city of Level II to this Babylonian conquest.", "quote": "וְחֵיל מֶלֶךְ־בָּבֶל נִלְחָמִים עַל־יְרוּשָׁלַ͏ִם וְעַל כָּל־עָרֵי יְהוּדָה הַנּוֹתָרוֹת אֶל־לָכִישׁ וְאֶל־עֲזֵקָה כִּי הֵנָּה נִשְׁאֲרוּ בְּעָרֵי יְהוּדָה עָרֵי מִבְצָר", "rtl": "rtl", "trans": "when the king of Babylon's army fought against Jerusalem, and against all the cities of Judah that were left, against Lachish and against Azekah; for these alone remained of the cities of Judah as fortified cities.", "transNote": "JPS 1917", "where": "Jeremiah 34:7 (Hebrew from Sefaria). The excavation reports on Level II (Tufnell, Lachish III, 1953; Ussishkin 2004) are not yet seen; Level II as ‘the Judean city razed by Nebuchadnezzar in 588/6’ per L. T. Geraty, AUSS 25 (1987), p. 34.", "more": ["587 or 586 BCE? Scholars are divided. For 587: D. J. Wiseman (CAH III.2, p. 233), R. C. Young (JETS 47, 2004, p. 21), R. Albertz (Israel in Exile, 2003, pp. 78–81), K. Kitchen (per Young). For 586: E. Thiele (Mysterious Numbers, 3rd ed., p. 186, per Young), T. C. Mitchell (CAH III.2, p. 407). Young counts eleven scholars on each side (after J. Hughes).", "Who was carried off: the Bible's exile verses (2 Kings 25:11) speak of Jerusalem, not of Lachish; what happened to Lachish's own people is not recorded."], "alt": ""},
  null,
  {"site": "tell", "status": "draft", shows:"Around 300 Eusebius knew a village called Lachis, seven miles from Eleutheropolis.", "claim": "About 300 CE Eusebius still knew a village called Lachis, seven Roman miles from Eleutheropolis (Beit Guvrin) on the road south. This distance is one ground for placing Lachish at Tell ed-Duweir.", "quote": "καὶ <ἔστιν> εἰς ἔτι νῦν κώμη Ἐλευθεροπόλεως ἀπέχουσα σημείοις ζ΄ πρὸς νότον ἀπιόντων εἰς τὸν Δαρωμᾶν.", "rtl": "", "trans": "There is even now a village seven miles south of Eleutheropolis toward the Daroma.", "transNote": "Translation of C. U. Wolf (1971), no. 631", "where": "Eusebius, Onomasticon, ed. E. Klostermann (Leipzig 1904), p. 120, lines 19–22; Jerome's Latin, p. 121: ‘et nunc est uilla in septimo miliario ab Eleutheropoli euntibus Daromam’.", "more": ["W. F. Albright (ZAW 47, 1929, p. 3, per Zammit 2016, p. 9) concluded that Lachish was not at Tell el-Ḥesi but ‘in all likelihood’ at Tell ed-Duweir. G. W. Ahlström questioned it (‘Is Tell ed-Duweir Ancient Lachish?’, PEQ 112, 1980, pp. 7–9). Where exactly Eusebius' village stood, on the mound or near it, is not known."], "alt": ""},
  {"site": "qubayba", "status": "draft", shows:"In 1945 al-Qubayba, the village beside the mound, had 1,060 people, all Muslim.", "claim": "In 1945 the Mandate government counted 1,060 people, all Muslims, in al-Qubayba (Hebron sub-district), with 11,912 dunums of land, the mound among them.", "quote": "Qubeiba, El: Moslems 1,060; Total 1,060; total area 11,912 dunums", "rtl": "", "trans": "", "where": "Government of Palestine, Village Statistics 1945, p. 23, Hebron Sub-District, no. 25. Table entries as printed, set out in one line. Public domain; copy on Wikimedia Commons.", "more": ["A 1930s petition of the landowners is headed ‘the village of al-Qubayba, Tell ed-Duweir’ (Marom and Garfinkel 2026, Bulletin of the History of Archaeology 36/1, p. 1)."], "alt": ""},
  null,
  null
];

const SITES = [
  {id:"tell", at:[34.8492, 31.5655], side:"left", phases:[
    ...perPeriod(-1800, -1150, {name:"Canaanite Lachish", state:"active", blurb:"The Canaanite city on the mound.", known:"consensus", basis:"Excavation reports (Tufnell; Ussishkin; Garfinkel; to cite)."}),
    ...perPeriod(-1150, -950, {name:"Mound (abandoned)", state:"ruin", blurb:"No city on the mound.", known:"consensus", basis:"Excavation reports (to cite)."}),
    ...perPeriod(-950, -586, {name:"Lachish of Judah", state:"active", blurb:"Palace-fort, double walls and the city gate.", known:"consensus", basis:"Excavation reports (to cite)."}),
    ...perPeriod(-586, -150, {name:"Persian residency", state:"active", blurb:"A governor's residency on the mound.", known:"consensus", basis:"Excavation reports (to cite)."}),
    ...perPeriod(-150, 2027, {name:"Tel Lachish (Tell ed-Duweir)", state:"ruin", blurb:"The ruined mound; a national park today.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"siege", at:[34.8481, 31.5638], side:"right", phases:[
    ...perPeriod(-701, -586, {name:"Assyrian siege ramp", state:"ruin", blurb:"The ramp Sennacherib's army built against the southwest corner.", known:"consensus", basis:"Ussishkin's excavations (to cite); the Nineveh reliefs."}),
    ...perPeriod(-586, 2027, {name:"Assyrian siege ramp (remains)", state:"ruin", blurb:"Still visible on the mound's slope.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"qubayba", at:[34.8545, 31.5705], side:"right", phases:[
    ...perPeriod(1870, 1948, {name:"al-Qubayba (village)", state:"active", blurb:"Arab village whose lands took in the mound. Position from Wikidata.", known:"consensus", basis:"SWP; Village Statistics 1945 (to cite)."}),
    ...perPeriod(1948, 1949, {name:"al-Qubayba (1948)", state:"ruin", blurb:"See the 1948 stop: shown only as anchored.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1949, 2027, {name:"al-Qubayba (site)", state:"ruin", blurb:"Site of the emptied village. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-1800, to:-150, name:"Lachish"},
  {from:-150,  to:1929, name:"(Tell ed-Duweir)"},
  {from:1929,  to:2027, name:"Tel Lachish"}
];

const EXTENTS = [
  {cls:"walled", from:-1800, to:-1150, ring:oval(34.8490, 31.5650, 0.0024, 0.0020)},
  {cls:"walled", from:-950,  to:-586,  ring:oval(34.8490, 31.5650, 0.0024, 0.0020)}
];

const NAMES = [
  {form:"La-ki-ša", lang:"Akkadian (Amarna letters)", when:"14th c. BCE", anchor:"Amarna letters EA 328–332 (to quote)."},
  {form:"לָכִישׁ Lakhish", lang:"Hebrew (Bible; Lachish letters)", when:"Iron Age", anchor:"Lachish letter 4; 2 Kings 18:14 (to quote)."},
  {form:"La-ki-su", lang:"Akkadian (Assyrian)", when:"701 BCE", anchor:"Caption of the Nineveh relief (to quote)."},
  {form:"تل الدوير Tell ed-Duweir", lang:"Arabic", when:"Ottoman and British", anchor:"Survey of Western Palestine (to quote)."},
  {form:"תל לכיש Tel Lakhish", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = ["Earlier scholars put Lachish at Tell el-Hesi; Albright's identification with Tell ed-Duweir (1929) is now accepted (to cite)."];
const NAME_ALT = "How the mound was identified as Lachish, and why the name did not survive locally, is still being researched.";

ATLAS.addCity({
  id: "lachish", name: "Lachish", title: "Lachish through time",
  tri: [{t:"לכיש", lang:"he"}, {t:"تل الدوير", lang:"ar"}, {t:"Lachish"}],
  center: [34.8540, 31.5640], zoom: 14.6, start: 0.35,
  labelAt: [34.8490, 31.5650], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Lakiša · Lakhish · Lakisu · Tell ed-Duweir · Tel Lakhish"
});
})();
