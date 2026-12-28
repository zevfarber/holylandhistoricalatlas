// Binyamina: moshava founded 1922 by PICA at the foot of the southern Carmel, east of the Kabara marshes, in the same
// Rothschild drive that drained them (links: jisr-zarqa, zikhron). Started 22 Dec 2026 (first lean pass, city pipeline;
// Zev's request, 21 Dec). Hard items in brief binyamina: the c. 1924 move of the Ghawarna marsh-dwellers (twin of
// jisr-zarqa's stop; bare frame), Khirbat al-Shuna (emptied 1948; bare frame). Routine items in binyamina-routine (HELD).
// Positions: town and Khirbat al-Shuna from Wikipedia coordinates; marsh point as in jisr-zarqa.js (approximate).
// Anchors from binyamina-check (Grok, 25 Dec 2026).
(function(){

const STOPS = [
  {name:"Marshes and hills", from:1800, to:1922, ruler:"The Ottoman Empire, then British rule", tint:"#cdb8a2", note:"East of the coast, the Kabara marshes of the Zarqa river lie below the southern Carmel; the Ghawarna, buffalo herders and reed-mat makers, live by them (see Jisr az-Zarqa). A small hamlet, Khirbat al-Shuna, stands on the slope beside the Khan of Shuni; the census of 1922 counts 15 Muslims and 51 Jews there."},
  {name:"Moshava founded", from:1922, to:1924, ruler:"British Mandate", tint:"#b4c6e0", note:"The Palestine Jewish Colonisation Association (PICA) founds Binyamina in 1922, named after Baron Edmond (Binyamin) de Rothschild, with settlers of the Third Aliyah and from Zikhron Yaʿakov (to anchor). PICA holds a 1921 concession to drain the Kabara marshes (Hope Simpson report, 1930: see Jisr az-Zarqa)."},
  {name:"c. 1924", from:1924, to:1925, exact:true, ruler:"British Mandate", tint:"#d6c2a0", note:"From 1921 the Palestine Jewish Colonisation Association (PICA) holds a government concession to drain the Kabara marshes. The Ghawarna who live there say the land has been theirs for 150 years and refuse the terms; British officials prepare to take their rights by expropriation. After the summer of 1924 they settle out of court: PICA pays them in cash, employs their men on the drainage and gives them about 2,500 dunams of land in full title, the core of today's Jisr az-Zarqa (see Jisr az-Zarqa). On the map of a 2003 study the marsh lies just west of Binyamina, not inside its lands."},
  {name:"Moshava", from:1925, to:1948, ruler:"British Mandate", tint:"#b4c6e0", note:"A farming moshava of orchards and vineyards on the drained land, with a railway station on the coastal line (to anchor). In the 1931 census Khirbat al-Shuna appears only as a place under Zikhron Yaʿakov, with no count of its own; Binyamina's own entry counts 429 Muslims among its 1,189 people. In 1945 the government's village statistics list 270 Arabs and 1,250 Jews at Binyamina."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"British Mandate, then Israel", tint:"#d6c2a0", note:"Khirbat al-Shuna, the hamlet beside Binyamina, is emptied of its people in March 1948 (to anchor). How and why is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Binyamina grows as a local council and merges with Givʿat ʿAda in 2003 as Binyamina-Givʿat ʿAda (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[0] = {"site": "shuna", "status": "draft", shows:"The census of 1922 counts 66 people at ‘Shuneh’, 15 Muslims and 51 Jews.", "claim": "The first British census, of 1922, lists ‘Shuneh’ in the Haifa sub-district with Muslim and Jewish inhabitants.", "quote": "Shuneh — Moslems 15, Jews 51, total 66 (table row).", "where": "J. B. Barron (ed.), Palestine: Report and General Abstracts of the Census of 1922 (Jerusalem, 1923), Table XI, Sub-District of Haifa, p. 34.", "more": ["Same page: ‘Binjamina’ 153 people (13 Muslims, 137 Jews, 3 Christians).", "Khirbat al-Shuna of Haifa (Palestine grid 145215) is not al-Shuna of Safad (195257): Palestine Index Gazetteer (1948), p. 165."]};
PERIOD_ANCHORS[2] = {"site": "marsh", "status": "draft", shows:"The Arab families say that they had lived from this land for 150 years. The company's official calls their rights uncertain, and another letter in the file warns that proving their claim would bring them less compensation than a settlement.", "claim": "Each side in its own words, as quoted from the archives in a 2003 legal-history study.", "quote": "The lands included in the area of the concession have been their lands for residential and livelihood purposes for the last 150 years after their fathers and ancestors.", "where": "Letter for the Arabs of the concession area to the High Commissioner, 31 May 1922, quoted in Geremy Forman and Alexandre Kedar, ‘Colonialism, Colonization, and Land Law in Mandate Palestine: The Zor al-Zarqa and Barrat Qisarya Land Disputes in Historical Perspective’, Theoretical Inquiries in Law 4.2 (2003), p. 508.", "also": [{"claim": "The PICA official Franck, May 1923.", "quote": "The Bedouins will not fail to bow before the accomplished fact. Fully aware that their pretended rights are far from being firmly established, they would fear to allow the possibility of being compensated to escape from them and would ask immediately to come to an agreement with the Government with regards to their claims.", "where": "Quoted in Forman and Kedar (2003), p. 525."}, {"claim": "The Chief Secretary, Wyndham Deedes, 24 March 1923.", "quote": "if the Arabs should make out their claim to legal rights, the Government would have the right of expropriation of the lands; and if that right were exercised the compensation which the Arabs would be entitled to receive for the extinction of their rights would be considerably less than what is being offered to them in terms of settlement.", "where": "Israel State Archives (2) 6-mem/180, quoted in Forman and Kedar (2003), p. 524."}], "more": ["The settlement: ‘The PJCA paid them a considerable amount of cash, employed their able-bodied men in drainage operations, and transferred to them free-title to approximately 2500 dunams of cultivable land’ (Forman and Kedar 2003, p. 528, n. 124; other figures there: 3,500, 950, 2,531 and 2,614 dunams). The Haifa court case of 1928–31 concerned the Arabs of Barrat Qisarya and al-Dumayri, not the Ghawarna (p. 530). The study's Figure 2 (p. 507) puts the Ghawarna (79 families) in the Zor al-Zarqa area west of Binyamina.", "League of Nations, Permanent Mandates Commission, 9th session (June 1926), C.405.M.144.1926.VI, section ‘Kabbara Concession’: both parties' statements summarised."]};
PERIOD_ANCHORS[3] = {"site": "town", "status": "draft", shows:"The village list of 1945 counts 1,250 Jews and 270 Arabs in Binyamina, and no land under Arab ownership.", "claim": "The government's village statistics of 1945 list Binyamina with Arab and Jewish inhabitants, and with no Arab-owned land.", "quote": "Binyamina — Arabs 270, Jews 1,250, total 1,520; land: Jewish 14,724, public 677, total 15,401 dunams (table row).", "where": "Government of Palestine, Village Statistics, April 1945, Haifa Sub-District, p. 47 (Hadawi reprint, 1970).", "more": ["Census of Palestine 1931 (E. Mills, 1932), p. 88: Binyamina 1,189 people (429 Muslims, 744 Jews), with El Burj, Zarghaniya and ʿArab el-Bayka listed under it; p. 98: ‘Shuna, Esh’ listed under Zikhron Yaʿakov, whose 214 Muslims include it and three other places.", "Khirbat el-Burj, about 1 km south: no inhabitants listed in 1945; 15 dunams Arab-owned, 4,933 Jewish-owned (Village Statistics, p. 48)."]};

const SITES = [
  {id:"town", at:[34.94500, 32.52222], side:"left", phases:[
    ...perPeriod(1922, 2027, {name:"Binyamina", state:"active", blurb:"The moshava, today Binyamina-Givʿat ʿAda. Position: Wikipedia coordinates.", known:"general", basis:"General knowledge; founding year to anchor."})
  ]},
  {id:"marsh", at:[34.955, 32.525], side:"right", phases:[
    ...perPeriod(1800, 1924, {name:"Kabara marshes", state:"active", blurb:"The marshes of the Zarqa river, home of the Ghawarna. Position approximate.", known:"consensus", basis:"Hope Simpson report 1930 (on the concession; see Jisr az-Zarqa)."}),
    ...perPeriod(1924, 1925, {name:"Kabara marshes (c. 1924)", state:"ruin", blurb:"Drained; the Ghawarna moved to Jisr az-Zarqa: see the c. 1924 stop. Position approximate.", known:"general", basis:"To anchor.", see:[{city:"jisr-zarqa", site:"marsh", label:"Jisr az-Zarqa: the same move"}], seeHead:"Twin stop"}),
    ...perPeriod(1925, 2027, {name:"Drained land of Kabara", state:"active", blurb:"Fields and fish ponds. Position approximate.", known:"general", basis:"General knowledge."})
  ]},
  {id:"shuna", at:[34.94750, 32.53472], side:"left", phases:[
    ...perPeriod(1800, 1948, {name:"Khirbat al-Shuna", state:"active", blurb:"Small Arab hamlet on the slope; 1922 census ‘Shuneh’. Position: Wikipedia coordinates (approximate).", known:"consensus", basis:"Census of 1922, p. 34."}),
    ...perPeriod(1948, 1949, {name:"Khirbat al-Shuna (1948)", state:"ruin", blurb:"Emptied in March 1948: see the 1948 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"Shuni (site of Khirbat al-Shuna)", state:"ruin", blurb:"Today Shuni park.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1922, name:"Kabara"},
  {from:1922, to:2027, name:"Binyamina"}
];

const EXTENTS = [];

const NAMES = [
  {form:"בנימינה Binyamina", lang:"Hebrew", when:"From 1922", anchor:"After Baron Edmond (Binyamin) de Rothschild (to cite)."},
  {form:"كبارة Kabāra", lang:"Arabic", when:"Ottoman and British", anchor:"The marshes east of the coast (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "binyamina", name: "Binyamina", title: "Binyamina through time",
  tri: [{t:"בנימינה", lang:"he"}, {t:"بنيامينا", lang:"ar"}, {t:"Binyamina"}],
  center: [34.948, 32.527], zoom: 13.4, start: 0.1,
  labelAt: [34.945, 32.517], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kabara · Binyamina"
});
})();
