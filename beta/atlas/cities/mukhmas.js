// Mikhmas / Mukhmas (and Maʿale Mikhmas): city data for the shared beta atlas map. Started 19 Dec 2026 (first lean pass,
// city pipeline; Zev's request, 15–16 Dec). Ancient Mikhmas = the village Mukhmas (name kept; ruins Kh. el-Hara el-Fauqa at
// its north edge). Maʿale Mikhmas (1981) is about 3 km ENE, named after it but not on the site: its own modern spot.
// Name rule (Zev, 16 Dec): "Mikhmas" everywhere; the Masoretic spelling has sin (read s), proven by samekh in Ezra/Nehemiah;
// "Michmash" is a misreading. Zev saw remains an archaeologist called Hasmonean near Klil HaHoresh st. in Maʿale Mikhmas:
// NOT on the map until published (brief mukhmas asks). Kh. el-Hara el-Fauqa, Kh. ed-Dawwara and the pass are placed
// approximately. Hard items in brief mukhmas; routine in mukhmas-routine (HELD for ChatGPT). PERIOD_ANCHORS all null.
// 21 Dec 2026: ChatGPT report reports/mukhmas-routine applied (10 of 11; 638–1517 none found; quotes to check).
(function(){

const STOPS = [
  {name:"Iron Age", from:-1150, to:-586, ruler:"Not known, then the kingdoms of Israel and Judah (border land of Benjamin)", tint:"#cba3b3", note:"On a ridge east of Mikhmas, Khirbet ed-Dawwara is a fortified Iron Age I site (to anchor). The Book of Samuel sets Jonathan's raid on the Philistine post at the pass of Mikhmas (1 Samuel 13–14), and the Book of Isaiah has the Assyrian army ‘lay up his baggage at Mikhmas’ (Isaiah 10:28). Scholarship has no firm date for the sources of these books, and suggested dates range widely (wording to quote)."},
  {name:"586 BCE", from:-586, to:-585, exact:true, ruler:"Babylon", tint:"#d6c2a0", note:"Babylon takes Judah's towns and exiles many of their people; nothing at the site itself records a destruction or a deportation. The Book of Ezra counts ‘the men of Mikhmas’ among those who return from Babylon (Ezra 2:27: 122 men). What happened at the site itself in 586 is not known."},
  {name:"Persian", from:-585, to:-330, ruler:"Babylon, then Persia (province of Yehud)", tint:"#cfc6b0", note:"The returnees' lists in Ezra and Nehemiah name Mikhmas, spelled there with samekh (מכמס), and Nehemiah lists Benjaminites living there (Nehemiah 11:31)."},
  {name:"Hasmonean seat", from:-330, to:-37, ruler:"The Hellenistic kingdoms, then the Hasmoneans", tint:"#cbb5c8", note:"The First Book of Maccabees says Jonathan son of Mattathias lived at Mikhmas and began to judge the people there (1 Maccabees 9:73). Whether the Hasmonean town lay on the village or beside it is to anchor."},
  {name:"Roman", from:-37, to:324, ruler:"Herod, then Rome", tint:"#d2c4a8", note:"Burial caves with menorah drawings around Mikhmas are dated by D. Raviv to c. 150 BCE–136 CE, and refuge caves at el-ʿAliliyat by J. Patrich (to anchor). The Mishnah (c. 200 CE) names Mikhmas among the best places for the Temple's fine flour (Menahot 8:1, to quote)."},
  {name:"Byzantine", from:324, to:638, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"Eusebius calls Machmas ‘a very large village’ in Aelia's territory, nine miles from Jerusalem."},
  {name:"Not known", from:638, to:1517, ruler:"The caliphates, Crusaders, Ayyubids, then Mamluks", tint:"#cdb8a2", note:"Whether a village stood here in these centuries is not known; no record of it has been found."},
  {name:"Ottoman village", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#c9d4b0", note:"Mukhmas appears in a Jerusalem court record of 1554, in the tax register of 1596 (24 households) and in the Survey of Western Palestine."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"540 people in 1945."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed 1950; contested)", tint:"#c8b9a8", note:"Mukhmas lies on the Jordanian side of the 1949 line, north-east of Jerusalem; 774 people in 1961."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. In 1981 the settlement of Maʿale Mikhmas is founded about 3 km east-north-east of the village, named after it. The village lies in Area B, the settlement in Area C. The terms used for this rule, and the settlement's status, are contested."}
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
  {"site": "dawwara", "status": "draft", "role": "bible", "claim": "East of Mikhmas, Khirbet ed-Dawwara was a fortified hilltop of the late 11th and 10th centuries BCE, about 5 dunams. The Book of Samuel sets Jonathan's raid at the pass of Mikhmas.", "quote": "הַשֵּׁן הָאֶחָד מָצוּק מִצָּפוֹן, מוּל מִכְמָשׂ; וְהָאֶחָד מִנֶּגֶב, מוּל גָּבַע.", "rtl": "he", "trans": "One crag rose on the north, facing Mikhmas, and the other on the south, facing Geba.", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "1 Samuel 14:5 (see 13:2, 13:23, 14:1–4; Isaiah 10:28). The story locates the action; it does not date a battle.", "also": [{"quote": "במכמש. בספרים כ\"י מדוייקים כולם שבענין בשי\"ן שמאלית כמ\"ש בישעיה י'.", "rtl": "he", "trans": "At Mikhmas. In accurate manuscripts all the occurrences in this passage have a left-dotted shin [that is, sin], as I wrote on Isaiah 10.", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "Jedidiah Solomon Norzi, Minḥat Shai on 1 Samuel 13:2: why the name is read Mikhmas."}], "more": ["I. Finkelstein, ‘Excavations at Khirbet ed-Dawwara’, Tel Aviv 17 (1990), pp. 163–208: ‘only 1.5 km. east of Mukhmas’ (p. 201); one stratum with pillared houses and a wall, second half of the 11th and the 10th century, slowly abandoned about 900 BCE. Y. Garfinkel, Jerusalem Journal of Archaeology 4 (2023), pp. 96–97, dates it to the early 10th century."], "alt": "No Iron Age remains are reported under the village itself."},
  {"site": "village", "status": "draft", "role": "bible", "claim": "The returnees' lists count 122 men of Mikhmas among those who came back from the Babylonian exile. Nothing at the site itself records a destruction or deportation in 586.", "quote": "אַנְשֵׁי מִכְמָס, מֵאָה עֶשְׂרִים וּשְׁנָיִם.", "rtl": "he", "trans": "The men of Mikhmas, one hundred and twenty-two.", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "Ezra 2:27 (Nehemiah 7:31 gives the same number), in lists framed as returns from exile (Ezra 2:1–2).", "alt": "The 122 are returnees in the list, not a count of those taken in 586."},
  {"site": "village", "status": "draft", "role": "bible", "claim": "In the Persian period Benjaminites are listed as living at Mikhmas.", "quote": "וּבְנֵי בִנְיָמִן, מִגָּבַע, מִכְמָשׂ וְעַיָּה, וּבֵית-אֵל וּבְנֹתֶיהָ.", "rtl": "he", "trans": "And the Benjaminites, from Geba, Mikhmas and Aija, and Bethel and its dependencies.", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "Nehemiah 11:31.", "alt": "No number or date of resettlement is given."},
  {"site": "village", "status": "draft", "claim": "The First Book of Maccabees says Jonathan the Hasmonean settled at Mikhmas and began to judge the people there.", "quote": "Καὶ κατέπαυσε ῥομφαία ἐξ Ἰσραήλ· καὶ ᾤκησεν Ἰωνάθαν ἐν Μαχμάς· καὶ ἤρξατο Ἰωνάθαν κρίνειν τὸν λαὸν", "trans": "The sword ceased from Israel. Jonathan settled in Mikhmas. Jonathan began to judge the people", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "1 Maccabees 9:73, after the agreement with Bacchides (9:70–73).", "alt": "The verse does not call the place a capital or describe a fortress."},
  {"site": "village", "status": "draft", "claim": "Jews lived at Mikhmas in the Roman period: the Mishnah ranks its fine flour first for Temple offerings, and pottery from the village centre dates between the two revolts.", "quote": "וְאֵיזֶהוּ מֻבְחָר. מִכְמָס וּמְזוֹנִיחָה, אַלְפָא לַסֹּלֶת.", "rtl": "he", "trans": "What is choicest? Mikhmas and Mezonihah rank first for fine flour.", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "Mishnah Menaḥot 8:1 (compiled c. 200 CE): a memory of Temple supply.", "more": ["Dvir Raviv's study (Hebrew, In the Highland's Depth; reported by The Times of Israel, 8 December 2020) brings to light a menorah drawing on a tomb façade recorded by the 1980s Benjamin survey, which found some 70 burial caves in four clusters around the village; the menorah drawings are dated to about 150 BCE–136 CE. Raviv ties Jonathan's choice of Mikhmas as his base to local support.", "D. Raviv, ‘A Seven-Branched Menorah Graffito from Kafr Mukhmas’, Strata 36 (2018), pp. 87–90: pottery from the village centre of the decades between the revolts; the burial cave's date rests on its architecture."], "alt": ""},
  {"site": "village", "status": "draft", "claim": "In the early 4th century Mikhmas was ‘a very large village’ in the territory of Aelia (Jerusalem), nine miles away.", "quote": "εἰς ἔτι νῦν κώμη μεγίστη ἐν ὁρίοις Αἰλίας Μαχμὰς ἐπικαλουμένη, ἀπὸ σημείων θ’, πλησίον Ῥαμὰ.", "trans": "Down to the present day there is a very large village in the territory of Aelia called Mikhmas, nine milestones away, near Rama.", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "Eusebius, Onomasticon, ed. Klostermann, p. 132, lines 3–4.", "alt": ""},
  null,
  {"site": "village", "status": "draft", "claim": "Mukhmas was a village under the Ottomans: men ‘from the village of Mikhmas’ appear in a court case of 1554, and the Survey of Western Palestine describes it in the 1870s.", "quote": "A small stone village on the slope of a ridge. The houses are poor and scattered. The water supply is from cisterns.", "where": "C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs III (1883), p. 12 (Mûkhmâs).", "more": ["Jerusalem Sharia Court, register 27, item 1476, p. 292 (28 Muḥarram 961 = 13 January 1554): four men ‘من قرية مخماس’ (index abstract; the deed itself not yet seen).", "Tax register of 1596: 24 Muslim households (Hütteroth and Abdulfattah 1977, p. 116; not yet seen on the page)."], "alt": "Whether a village stood here from 638 to 1517 is not known; no record of those centuries has been found."},
  {"site": "village", "status": "draft", "claim": "In 1945 Mukhmas had 540 people, all Muslims, and 13,479 dunams of land.", "where": "Village Statistics, April 1945, Jerusalem sub-district, p. 25 (Mukhmâs: 540); land: S. Hadawi, Village Statistics 1945 (1970), p. 57.", "alt": ""},
  {"site": "village", "status": "draft", "claim": "Under Jordan the village was counted in the Jerusalem district: 774 people in 1961.", "quote": "60 Mukhmas 774", "where": "Jordan, First Census of Population and Housing (1961), vol. I (1964), p. 24, table 1.8, Jerusalem sub-district, no. 60.", "alt": ""},
  {"site": "village", "status": "draft", "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mukhmus93.jpg?width=960", "caption": "Mukhmas from the west, 19 June 2011.", "credit": "יעקב, CC BY-SA 3.0, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:Mukhmus93.jpg"}, "claim": "Israel has held the area since 1967. The settlement of Maʿale Mikhmas was founded in July 1981, about 3 km east-north-east of the village.", "quote": "תמוז תשמ\"א [יולי 1981]", "rtl": "he", "trans": "Tammuz 5741 [July 1981]", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "Mateh Binyamin Regional Council, profile of Maʿale Mikhmas (a later source; no government decision yet seen).", "more": ["Bedouin on the village's land: Kaʿabneh and Jahalin families, refugees from the Negev in 1948, live on leased Mukhmas land east of the village (Bimkom, communities survey, c. 2023). In May 2025 settlers came to the nearby Bedouin hamlet called Makhmas, about 40 people; a resident, Youssef Kaabneh, reported being told: ‘You have to leave. If you don't, we'll burn you.’ (The Times of Israel, 29 May 2025). Whether this community has since left is still being researched.", "Popular culture and memory: the Encyclopedia of Palestinian Villages remembers the village's wells and tells, as oral tradition, of the villagers' flight to nearby caves in June 1967; wedding films and dabke performances from Mukhmas (1993; Jamil al-Ramuni, 2018); a homily by Rabbi Shmuel Eliyahu and Israeli school and army retellings of Jonathan's raid; the Morgan Picture Bible (Paris, c. 1250, fol. 24r) shows Jonathan and his armour-bearer climbing; P. P. Bliss, ‘Only an Armor-Bearer’ (1874); the film ‘Miracle at Michmash’ (2004) retells the story of a British officer said to have used Jonathan's route in 1917 (not verified)."], "alt": "The terms used for this rule are contested."}
];

const SITES = [
  {id:"village", at:[35.2775, 31.8722], side:"left", phases:[
    ...perPeriod(-585, 638, {name:"Mikhmas", state:"active", blurb:"Ancient Mikhmas, under and beside today's village.", known:"consensus", basis:"Name continuity Mikhmas–Mukhmas; Eusebius, Onomasticon p. 132."}),
    ...perPeriod(1517, 2027, {name:"Mukhmas", state:"active", blurb:"The village keeps the ancient name.", known:"consensus", basis:"Jerusalem court 1554; SWP Memoirs III p. 12."})
  ]},
  {id:"hara", at:[35.2775, 31.8760], side:"right", phases:[
    ...perPeriod(-1150, 638, {name:"Kh. el-Hara el-Fauqa", state:"active", blurb:"Ruins at the north edge of the village, part of ancient Mikhmas. Position approximate.", known:"consensus", basis:"Survey literature (citation to come)."}),
    ...perPeriod(638, 2027, {name:"Kh. el-Hara el-Fauqa (ruin)", state:"ruin", blurb:"Ruins at the north edge of the village. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"dawwara", at:[35.2900, 31.8620], side:"right", phases:[
    ...perPeriod(-1150, -950, {name:"Kh. ed-Dawwara", state:"active", blurb:"Fortified Iron Age I site. Position approximate.", known:"consensus", basis:"Finkelstein, Tel Aviv 17 (1990)."}),
    ...perPeriod(-950, 2027, {name:"Kh. ed-Dawwara (ruin)", state:"ruin", blurb:"Iron Age I site. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"pass", at:[35.2700, 31.8660], side:"left", phases:[
    ...perPeriod(-1150, 2027, {name:"The pass of Mikhmas (Wadi es-Suweinit)", state:"active", blurb:"The gorge between Mikhmas and Geba. Position approximate.", known:"consensus", basis:"Identification since Robinson (to cite)."})
  ]},
  {id:"maale", at:[35.3062, 31.8790], side:"right", phases:[
    ...perPeriod(1981, 2027, {name:"Maʿale Mikhmas", state:"active", blurb:"Israeli settlement founded 1981, named after Mikhmas but not on its site. Status contested.", known:"general", basis:"The settlement today."})
  ]}
];

const CITY_NAMES = [
  {from:-1150, to:638, name:"Mikhmas"},
  {from:638, to:1517, name:"Mikhmas?"},
  {from:1517, to:2027, name:"Mukhmas"}
];

const EXTENTS = [];

const NAMES = [
  {form:"מִכְמָשׂ Mikhmas (read s)", lang:"Hebrew (Bible, written with sin)", when:"Bible", anchor:"1 Samuel 13:2 and Isaiah 10:28 (to quote). Minchat Shai on 1 Sam 13:2: accurate manuscripts have the dot on the left (sin)."},
  {form:"מכמס Mikhmas", lang:"Hebrew (with samekh)", when:"Ezra–Nehemiah; Mishnah", anchor:"Ezra 2:27, Nehemiah 7:31 (to quote). The samekh spelling shows the name was read with s."},
  {form:"Machmas", lang:"Greek/Latin", when:"4th c. CE", anchor:"Eusebius, Onomasticon (to quote)."},
  {form:"مخماس Mukhmas", lang:"Arabic", when:"Ottoman to today", anchor:"Ottoman register; SWP (to cite)."}
];
const NAME_MORE = ["‘Michmash’, with sh, is a misreading of the biblical sin as shin; this atlas writes Mikhmas."];
const NAME_ALT = "";

ATLAS.addCity({
  id: "mukhmas", name: "Mikhmas", title: "Mikhmas / Mukhmas through time",
  tri: [{t:"מכמס", lang:"he"}, {t:"مخماس", lang:"ar"}, {t:"Mikhmas"}],
  center: [35.2860, 31.8720], zoom: 13.2, start: 0.1, mapAt: [35.2775, 31.8722],
  labelAt: [35.2790, 31.8780], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Mikhmas · Mukhmas · Maʿale Mikhmas"
});
})();
