// Avdat / Oboda (ʿAbda): Nabataean station on the Incense Road, named for a king Obodas; Roman temple and houses;
// Byzantine town of churches and wine presses; earthquake and slow abandonment (dating debated); ruin; Israel: excavations,
// national park, World Heritage (2005). No removal stop known: the brief asks. Started 28 Dec 2026 (first lean pass).
// PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Nabataean station", from:-300, to:106, ruler:"The Nabataean kingdom", tint:"#d9b99b", note:"A caravan station of the Nabataeans on the road carrying incense and spices from Arabia to the Mediterranean; it takes its name from a king Obodas; a 1st-century dedication found nearby names ‘Obodas the god’."},
  {name:"Roman town", from:106, to:324, ruler:"Rome (province of Arabia, later Palaestina)", tint:"#c5b1d8", note:"After Rome annexes the Nabataean kingdom in 106, a temple and houses are built on the hill and a Roman army post nearby (to anchor)."},
  {name:"Byzantine town", from:324, to:636, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A town of churches, a fortress, cave dwellings and wine presses on the hilltop (excavations, to anchor)."},
  {name:"Last centuries", from:636, to:900, ruler:"The caliphates", tint:"#cdb8a2", note:"An earthquake damages the town in the early 7th century, after 617 by the excavator Tali Erickson-Gini's dating, and it stops being a town. Radiocarbon dates show people still using its cave dwellings in the Umayyad and Abbasid periods, about 650–890 (Bucking, Fuks and others, 2022). No source records anyone being driven out."},
  {name:"Ruins of ʿAbda", from:900, to:1948, ruler:"The caliphates and later rulers, then the Ottoman Empire and the British Mandate", tint:"#cdb8a2", note:"The ruins, called ʿAbda by the Bedouin, stand empty on the hill (to anchor)."},
  {name:"Israel", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Excavated from the 1950s, restored and made a national park; part of the Incense Route World Heritage Site since 2005 (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[0] = {"site": "hill", "status": "draft", "claim": "A Nabataean dedication from ʿEn ʿAvdat, below the town, names ‘Obodas the god’.", shows:"A dedication carved by a Nabataean, Garmʾalahi son of Taymʾalahi, in the 1st or early 2nd century CE: he set up a statue ‘before Obodas the god’. Its last two lines are in Arabic, among the earliest Arabic written in any script. Which king Obodas was worshipped, and how, is debated.", "quote": "דכיר בטב קרא קדם עבדת אלהא", "rtl": true, "trans": "Remembered for good be the reader before Obodas the god", "transNote": "AI translation (Claude)", "where": "ʿEn ʿAvdat inscription, line 1, in Aramaic written in Nabataean letters (here in Hebrew letters), as transcribed by Inscriptions of Israel/Palestine, no. eavd0001, after A. Negev, ‘Obodas the God’, Israel Exploration Journal 36 (1986), pp. 56–60 (record read through a web reader; to be checked). The same text says Garmʾalahi son of Taymʾalahi ‘set up a statue before Obodas the god’ (הקים … צלם לקבל עבדת אלהא). Negev dates it between 88/9 and 125/6 CE.", "more": ["J. A. Bellamy, Journal of Semitic Studies 35 (1990), pp. 73–79, reads the two Arabic lines as verse; Negev (1986) as prose. Neither read here.", "Which Obodas (Obodas I, c. 96–85 BCE, or Obodas III, c. 30–9 BCE) was deified, and whether the Nabataeans deified kings at all, is debated; holders still to be anchored."]};
PERIOD_ANCHORS[3] = {"site": "hill", "status": "draft", "claim": "After an earthquake in the early 7th century the town is no longer a town, but radiocarbon dates show people using its cave dwellings in the Umayyad and Abbasid periods, about 650–890.", shows:"The Avdat in Late Antiquity Project's radiocarbon dates from a cave compound on the southern slope (2022): Byzantine mortar, but dung and seeds of the Umayyad–Abbasid period. No source read records anyone being removed from Avdat; the end of the town is told as damage, decline and a change of use.", "quote": "nine samples from the organic, dung-enriched south-western section were of Umayyad–Abbasid date, ranging from 1190–1320±30 BP/AD 650–890", "where": "S. Bucking, D. Fuks, Z. C. Dunseth, L. Schwimer and T. Erickson-Gini, ‘The Avdat in Late Antiquity Project: uncovering the Early Islamic phases of a Byzantine town in the Negev Highlands’, Antiquity 96 (2022), pp. 754–761, at p. 758 (open access, CC BY 4.0).", "more": ["Tali Erickson-Gini (2014; 2022, as summarised in the Dead Sea earthquake catalogue, deadseaquake.info) dates the earthquake after the latest dated inscription in the South Church, of 617 CE (Negev 1981, p. 37), with collapsed walls and ceilings in the Roman–Byzantine quarter and a cave on the acropolis.", "Bucking et al. (2022, p. 758) set this in the debate over continuity in the Negev Highlands after the Byzantine period (Magness 2003; Avni 2008; Butler et al. 2020)."]};
const SITES = [
  {id:"hill", at:[34.7735, 30.7940], side:"left", phases:[
    ...perPeriod(-300, 900, {name:"Oboda", state:"active", blurb:"The town on the hill. Position: OpenStreetMap relation 5927348 (approximate centre).", known:"consensus", basis:"Excavations of Avdat (A. Negev and others; to cite)."}),
    ...perPeriod(900, 2027, {name:"Avdat (ruins)", state:"ruin", blurb:"The ruined town, a national park.", known:"consensus", basis:"The site itself."})
  ]}
];

const CITY_NAMES = [
  {from:-300, to:900, name:"Oboda"},
  {from:900, to:2027, name:"Avdat (ʿAbda)"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Oboda (Ὄβοδα)", lang:"Greek", when:"Roman and Byzantine", anchor:"To cite."},
  {form:"عبدة ʿAbda", lang:"Arabic", when:"Bedouin name of the ruins", anchor:"To cite."},
  {form:"עבדת Avdat", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "avdat", name: "Avdat", title: "Avdat through time",
  tri: [{t:"עבדת", lang:"he"}, {t:"عبدة", lang:"ar"}, {t:"Avdat"}],
  center: [34.773, 30.794], zoom: 14.5, start: 0.3,
  labelAt: [34.7735, 30.7970], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Avdat · Oboda · ʿAbda · עבדת · عبدة"
});
})();
