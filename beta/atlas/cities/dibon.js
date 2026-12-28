// Dibon / Dhiban: Mesha's capital of Moab, where his stele was found in 1868 and broken by the Bani Hamida before it reached
// Paris; Nabataean and Byzantine town; Umayyad and Mamluk village; a Jordanian town. Started 23 Dec 2026 (first lean pass,
// city pipeline; from the borders map). No removal stop at Dibon: the stele's killings and captives at Ataroth and Nebo are
// other places (brief asks). Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Early town", from:-3000, to:-900, ruler:"Local peoples", tint:"#c9b48a", note:"Early Bronze remains and a long gap (excavations, to anchor). Whether Dibon is the Tbn of Egyptian lists is debated."},
  {name:"Mesha's capital", from:-900, to:-582, ruler:"The kingdom of Moab", tint:"#cba3b3", note:"Mesha, king of Moab, ‘the Dibonite’, sets up a stele about 840 BCE telling how he threw off Israel's rule and built his royal quarter here (the Mesha Stele, to anchor). The Bible tells Israel's side of the war in 2 Kings 3 (scholarship has no firm date for the sources of this book, and suggested dates range widely)."},
  {name:"After Moab", from:-582, to:106, ruler:"Babylon, Persia, the Hellenistic kingdoms, then the Nabataeans", tint:"#d2c4a8", note:"Josephus says Babylon subdued Moab in 582 BCE (to anchor). A Nabataean temple stands on the mound (excavations, to anchor)."},
  {name:"Roman and Byzantine", from:106, to:636, ruler:"Rome (the province of Arabia), then Byzantium", tint:"#d2c4a8", note:"Eusebius calls Dibon ‘a very large village’; churches are built (to anchor)."},
  {name:"Village", from:636, to:1921, ruler:"The caliphates, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"An Umayyad and Mamluk village, later a camping place of the Bani Hamida (to anchor). In August 1868 the missionary F. A. Klein, guest of the Bani Ḥamida camped near Diban, is shown the stele; rival bids follow, and it is broken, by the Bedouin accounts the Europeans heard because of Ottoman pressure, before the pieces and Clermont-Ganneau's squeeze reach the Louvre."},
  {name:"Jordanian town", from:1921, to:2026, ruler:"The Emirate of Transjordan, then Jordan", tint:"#c8b9a8", note:"Dhiban grows as a town of settled Bani Hamida families; excavations from 1950 (to anchor). In 2011 local protests here are among the first of Jordan's Arab Spring (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "tell", "status": "draft", shows:"King Mesha speaks here: ‘I am Mesha … king of Moab, the Dibonite.’ The king lists the walls, gates and palace built at Qarḥoh.", "claim": "King Mesha's own words, carved at Dibon about 840 BCE: he calls himself ‘the Dibonite’ and builds Qarḥoh, the royal quarter.", "quote": "אנכ. משע. בנ. כמש.. . מלכ. מאב. הדיבני | אבי. מלכ. על. מאב. שלשנ. שת. ואנכ. מלכתי. אחר. אבי | ואעש. הבמת. זאת. לכמש. בקרחה", "rtl": true, "trans": "I am Mesha, son of Kemosh[…], king of Moab, the Dibonite. My father reigned over Moab thirty years, and I reigned after my father. And I made this high place for Kemosh in Qarḥoh.", "transNote": "AI translation (Claude)", "where": "The Mesha Stele (Louvre, AO 5066; KAI 181), Moabite text in Hebrew square letters as transcribed on Hebrew Wikisource (‘מצבת מישע’); dots are the stele's word dividers. Lines 1–3. The father's name is damaged after ‘Kemosh’: Clermont-Ganneau restored Kemosh-gad; Lidzbarski suggested, doubtfully, Kemosh-yat (Driver 1913, p. lxxxviii).", "also": [{"claim": "The building of Qarḥoh, and Dibon as Mesha's loyal town.", "quote": "אנכ. בנתי. קרחה. חמת. היערנ. וחמת העפל | ואנכ. בנתי. שעריה. ואנכ. בנתי. מגדלתה | ואנכ. בנתי. בת. מלכ", "rtl": true, "trans": "I built Qarḥoh, the wall of the woods and the wall of the citadel; and I built its gates, and I built its towers; and I built the king's house.", "transNote": "AI translation (Claude)", "where": "The Mesha Stele (Louvre, AO 5066; KAI 181), Moabite text in Hebrew square letters as transcribed on Hebrew Wikisource (‘מצבת מישע’); dots are the stele's word dividers. Lines 21–23. Line 28 adds that ‘all Dibon was obedient’ (כל. דיבנ. משמעת)."}], "more": ["No line records anyone driven from Dibon itself. The removals the stele tells of are at other towns: at Ataroth Mesha killed all the people of the town and settled there men of Sharon and of Maḥarat (lines 10–14); at Nebo he killed 7,000 men and male sojourners, women, female sojourners and female slaves, and devoted the town to ʿAshtar-Kemosh (lines 14–18); at Jahaz, ‘Kemosh drove him out’, the king of Israel, and Mesha took the town (lines 18–21). Text and translation checked against S. R. Driver, Notes on the Hebrew Text of the Books of Samuel (1913), pp. lxxxv–lxxxvii, and G. A. Cooke, North-Semitic Inscriptions (1903), pp. 1–2.", "How the stele was broken, as the Europeans heard it: Charles Warren's Bedouin said that the Ottoman official at Salt had ‘put pressure upon the people with regard to this stone, and had so exasperated them, that sooner than give it up they had put a fire under it and thrown cold water on it, and so broken it’ (PEF Quarterly Statement 1869–70, p. 170). Clermont-Ganneau heard the same from Sheikh ʿĪd el-Fāʾiz: the Bani Ḥamida broke it to take away the Turkish authority's ‘prétexte d'intervenir dans leurs affaires’ (La stèle de Mesa, 1870, p. 2). The Bani Ḥamida's own account has not been found; their sheikh Aḥmad ibn Ṭarīf later told E. H. Palmer: ‘now you have taught us the worth of written stones’ (PEF QS 1869–70, p. 322)."]};

const SITES = [
  {id:"tell", at:[35.7763, 31.5023], side:"left", phases:[
    ...perPeriod(-3000, 1921, {name:"Dibon", state:"active", blurb:"The mound of Dibon (OpenStreetMap way 695621335).", known:"consensus", basis:"Excavations (to cite); position from OpenStreetMap."}),
    ...perPeriod(1921, 2027, {name:"Tell Dhiban", state:"ruin", blurb:"The excavated mound (OpenStreetMap way 695621335).", known:"consensus", basis:"Position from OpenStreetMap; to cite."})
  ]},
  {id:"town", at:[35.7801, 31.4985], side:"right", phases:[
    ...perPeriod(1921, 2027, {name:"Dhiban (town)", state:"active", blurb:"The modern town (OpenStreetMap).", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-3000, to:636, name:"Dibon"},
  {from:636, to:2027, name:"Dhiban"}
];

const EXTENTS = [];

const NAMES = [
  {form:"דיבן Dibon (Moabite dybn)", lang:"Moabite / Hebrew", when:"Iron Age", anchor:"Mesha Stele line 1–2 (to cite)."},
  {form:"Δαιβων Daibon", lang:"Greek", when:"Eusebius", anchor:"To cite."},
  {form:"ذيبان Dhībān", lang:"Arabic", when:"Islamic period to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "dibon", name: "Dibon", title: "Dibon and Dhiban through time",
  tri: [{t:"דיבון", lang:"he"}, {t:"ذيبان", lang:"ar"}, {t:"Dibon"}],
  center: [35.776, 31.501], zoom: 14.4, start: 0.3,
  labelAt: [35.7745, 31.5010], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Dibon · Dhiban"
});
})();
