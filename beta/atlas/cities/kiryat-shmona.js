// Kiryat Shmona / al-Khalisa: city data for the shared beta atlas map. Started 10 Dec 2026.
// The site's first full treatment of a village depopulated in 1948 and of the town built on its site.
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" have not been seen in the original edition yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
//
// Pattern for villages depopulated in 1948 (proposed, to confirm with Zev):
//   1. the village before 1948, anchored by the Ottoman register, the PEF Survey, the 1931 census / 1945 Village Statistics, a photo or the Survey of Palestine village map;
//   2. a stop of its own for the 1948 war ("1948"), marked contested, with each side's primary account in its own words side by side
//      (a military record or commander's account; villagers' testimony), the scholarship (Morris's date and cause; Khalidi's entry) under Read more;
//   3. what came after: what remains of the village, and what was built on or near it, each anchored.
// No modern geopolitics on the map spot itself; the "who says what" box carries it.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Ottoman",  from:1516, to:1918, ruler:"Ottoman Empire (sanjak of Safad, later the vilayet of Beirut)", tint:"#b5d0c1", note:"al-Khāliṣa, a village of the Ghawarina at the north-western edge of the Hula valley, is in the Ottoman tax register in the 16th century; in the 1870s travellers find a small stone village among springs and streams."},
  {name:"British",  from:1918, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"An Arab village of some 1,800 people by 1945, with a school, a village council and a police station, close to the new Jewish settlements of the upper Hula (Tel Hai, Kfar Giladi)."},
  {name:"1948",     from:1948, to:1949, exact:true, ruler:"War: the end of the Mandate and the 1948 war", tint:"#d6c2a0", note:"In May 1948, during the Palmach's Operation Yiftach in eastern Galilee, the people of al-Khāliṣa leave the village and do not return. How and why they left is told differently."},
  {name:"Israel",   from:1949, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"From 1949 an immigrant transit camp on the village site grows into the town of Kiryat Shmona, named for the eight who fell at Tel Hai in 1920. The village mosque still stands in the town."}
];

// Split one long phase along the period boundaries, so a card never shows a date from another period.
function perPeriod(from, to, f){
  return STOPS.filter(s => s.to > from && s.from < to).map(s => {
    const a = Math.max(from, s.from), b = s.to >= 2026 && to >= 2026 ? 2027 : Math.min(to, s.to);
    const p = Object.assign({}, f, {from:a, to:b});
    if (a === s.from && s.exactFrom) p.exactFrom = true;
    return p;
  });
}

const PERIOD_ANCHORS = [
  {site:"village", status:"draft",
   photo:{src:FP+"Historical_map_series_for_the_area_of_al-Khalisa_(1870s).jpg?width=960", caption:"The area of al-Khāliṣa on the Palestine Exploration Fund's Survey of Western Palestine map (surveyed in the 1870s).", credit:"PEF Survey of Western Palestine, via Wikimedia Commons, public domain", href:C+"Historical_map_series_for_the_area_of_al-Khalisa_(1870s).jpg"},
   claim:"Under Ottoman rule al-Khāliṣa was a village at the north-western edge of the Hula valley. A 16th-century Ottoman tax register lists it with 29 Muslim households. In 1875 the French traveller Victor Guérin found a small village of recent foundation, built on an older site, with gardens watered by a spring.",
   quote:"Au bas et à l'ouest de ce tell, est un petit village de fondation toute récente, appelé Khalsah; il a été bâti sur l'emplacement et en partie avec les matériaux d'un autre plus ancien. Les jardins qui l'entourent sont arrosés par les eaux de l'A'ïn Dahab.",
   trans:"At the foot and to the west of this tell is a small village of very recent foundation, called Khalsah; it was built on the site, and partly with the materials, of an older one. The gardens around it are watered by the waters of ʿAyn Dahab", transNote:"literal translation; French as quoted from the edition, to check against the page",
   where:"V. Guérin, Description géographique, historique et archéologique de la Palestine, III: Galilée, vol. 2 (1880), p. 353 (visit of 1875). Which tell he means is still to identify.",
   also:[{quote:"Khalsah: a village built of stone, surrounded by streams; about 50 inhabitants",
     transNote:"summary of the entry as given by Khalidi (1992); the Survey's own wording to check",
     where:"C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs I (1881), p. 88."}],
   more:["The tax register: W.-D. Hütteroth and K. Abdulfattah, Historical Geography of Palestine, Transjordan and Southern Syria in the Late 16th Century (1977), p. 178: 29 Muslim households (about 160 people) in the nahiya of Jira, sanjak of Safad, paying 25% on wheat, barley, orchards, beehives and water buffalo, and a water mill; 5,449 akçe in all (as cited by Khalidi, All That Remains, 1992, p. 463). H. Rhode (1979, p. 6) dates the register they used to 1548/9, not 1595/6.", "Guérin's ‘very recent foundation’ against a 16th-century register: the village may have been given up and settled again, or the name moved. To look into.", "The name: E. H. Palmer, Name Lists of the Survey (1881), p. 23 (meaning ‘pure, sincere’, as cited; to check).", "The village was the seat of the Ghawarina, whose sheikhs held sway in the Hula (W. Khalidi, All That Remains, 1992, p. 463; to quote)."],
   alt:"The 16th-century register is known here only through Hütteroth and Abdulfattah's tables; the register itself (Tapu Defteri) is still to see."},
  {site:"village", status:"draft",
   photo:{src:FP+"%D7%94%D7%9B%D7%A4%D7%A8_%D7%94%D7%A2%D7%A8%D7%91%D7%99_%D7%97%D7%9C%D7%A1%D7%94_(%D7%90%D7%97%D7%9B_%D7%A7%D7%A8%D7%99%D7%AA_%D7%A9%D7%9E%D7%95%D7%A0%D7%94)_1937_-_i_%D7%9C%D7%99%D7%91%D7%9C%D7%99%D7%A0%D7%92i_btm1187.jpeg?width=960", caption:"‘The Arab village of Halsa (later Kiryat Shmona)’, 1937.", credit:"Photo Libling, Bitmuna collection, via Wikimedia Commons, public domain in Israel", href:C+"הכפר_הערבי_חלסה_(אחכ_קרית_שמונה)_1937_-_i_ליבלינגi_btm1187.jpeg"},
   claim:"Under British rule al-Khāliṣa grew into one of the larger villages of the upper Hula: 1,369 people in 1931 and about 1,840 in 1945, with a boys' school, a village council and a Mandate police station.",
   quote:"El Khalisa: 1,369 persons (1,340 Moslems, 3 Jews, 26 Christians); 259 houses",
   transNote:"figures from the table, as cited by Wikipedia; to check against the page",
   where:"Census of Palestine 1931, Population of Villages, Towns and Administrative Areas, ed. E. Mills (1932), p. 107.",
   also:[{photo:{src:FP+"El_Khalisa_1946.jpg?width=960", caption:"Survey of Palestine village map of El Khalisa, showing the village lands and built-up area (dated 1944 on Commons).", credit:"Survey of Palestine, via Wikimedia Commons, public domain", href:C+"El_Khalisa_1946.jpg"},
     where:"Survey of Palestine, village map (1:20,000 series; sheet and date to check)."},
    {quote:"al-Khalisa: 1,840 people (1,820 Muslims, 20 Christians); 11,280 dunams",
     transNote:"figures as cited by Khalidi and Hadawi; to check against the original",
     where:"Government of Palestine, Village Statistics, April 1945, p. 10 (as reprinted in S. Hadawi, Village Statistics of 1945, 1970, p. 70)."}],
   more:["One of five villages in the Galilee governed by a village council (A Survey of Palestine, prepared for the Anglo-American Committee of Inquiry, 1945–46, p. 132; to check).", "The Ghawarina sheikh of al-Khāliṣa, Kamāl Ḥusayn al-Yūsuf, had dealings with the neighbouring Jewish settlements, including land sales (M. Benvenisti, Sacred Landscape, 2000; to quote). Tel Hai, which gave Kiryat Shmona its name, was attacked in March 1920 by men from the region; who took part is told differently (to anchor)."],
   alt:""},
  {site:"village", status:"draft", contested:true,
   photo:{src:FP+"Al_Khalisa.jpg?width=960", caption:"‘The Halsa police station, 1948’, from a Palmach album: Yiftach Brigade, 3rd Battalion, filed under ‘raid on the village of Halsa’, 13 April 1948.", credit:"Palmach archive, via Wikimedia Commons, public domain in Israel", href:C+"Al_Khalisa.jpg"},
   claim:"In May 1948, during the Palmach's Operation Yiftach, the people of al-Khāliṣa left the village and were not allowed back after the war. The Palmach commander says a whispering campaign made them flee; villagers say they fled when Safad fell and after shelling, and that houses were then burned. The historian Benny Morris dates the flight to 11 May 1948, the day Safad fell.",
   quote:"I gathered all of the Jewish mukhtars, who have contact with Arabs in different villages, and asked them to whisper in the ears of some Arabs, that a great Jewish reinforcement has arrived in Galilee and that it is going to burn all of the villages of the Huleh… The building of the police station at Halsa fell into our hands without a shot.",
   transNote:"English as usually quoted (via C. Chapman and B. Morris); the Hebrew original still to see",
   where:"Yigal Allon, commander of Operation Yiftach, in Sefer ha-Palmach II (1953), p. 286 (page as cited by Morris; to check). An Israeli commander's own account, written after the war. The stop runs to 1949, when the war in the north ended with the Israel–Syria armistice of 20 July 1949.",
   also:[{quote:"We found that the Jews had burned and destroyed the houses belonging to Ali Zakayan, Abu Ali Muhammad Hamadih, Mustafa al-Haj Yusif … The village was in ruins.",
     transNote:"English of N. Nazzal; as quoted on Wikipedia, to check against the book",
     where:"Former villagers of al-Khāliṣa, interviewed in Tall al-Zaʿtar camp, Lebanon, in 1973: N. Nazzal, The Palestinian Exodus from Galilee 1948 (1978), pp. 47–48. Villagers' own account, about returning after the flight."}],
   more:["Date and approaches: Morris writes that the people of al-Khāliṣa left on 11 May 1948, the day Safad fell, after the Haganah turned down their request for an ‘agreement’ (B. Morris, The Birth of the Palestinian Refugee Problem Revisited, 2004, p. 251; village no. 10 in his list, p. xvi, with his codes for the causes).", "Morris on Allon's claim: an IDF intelligence report of June 1948 credits whispering in about ten Hula villages, but Morris finds the exodus ‘far more complex’ than Allon's recollection (Morris 1987, pp. 122–124; to quote the report itself).", "Villagers' account as summarised by Khalidi: after the flight only the village militia stayed, and it withdrew after shelling from the Jewish settlement of Manara and the approach of an armoured unit (W. Khalidi, All That Remains, 1992, p. 463, from Morris 1987 and Nazzal 1978).", "The photo: the Palmach album dates it to a raid on Halsa on 13 April 1948, a month before the village was emptied. What that raid was is still to anchor.", "Most of the people went to Lebanon (Khalidi 1992; to quote)."],
   alt:"Who says what. Yigal Allon, the Palmach commander, wrote that his ‘whispering’ through Jewish mukhtars made the Arabs of the Hula flee, and that the Halsa police station fell ‘without a shot’; he also names the fall of Safad. Villagers interviewed in Lebanon in 1973 said they fled after Safad fell and the village was shelled, and that on going back they found houses burned. The Israeli historian Benny Morris dates the flight to 11 May 1948 and sees several causes, finding Allon's account too simple. Palestinians remember al-Khāliṣa among the villages lost in the Nakba (the catastrophe) of 1948, whose people were not allowed to return; Israelis see 1948 as the War of Independence. An IDF document and a Palestinian document of 1948 are still to quote."},
  {site:"town", status:"draft",
   photo:{src:FP+"Khalsa_mosque_05-2008.jpg?width=960", caption:"The mosque of al-Khāliṣa in Kiryat Shmona, May 2008, then the museum of the town's history.", credit:"Ram Eisenberg, CC BY 3.0 / GFDL, via Wikimedia Commons", href:C+"Khalsa_mosque_05-2008.jpg"},
   claim:"From 1949 an immigrant transit camp (maʿabara) on the site of al-Khāliṣa grew into the town of Kiryat Shmona. It was first called Kiryat Yosef, for Joseph Trumpeldor, and renamed Kiryat Shmona (‘town of the eight’) for the eight who fell at Tel Hai in 1920. Little of the village remains; its mosque stands in the town.",
   where:"The building itself (photo). Benvenisti (2000) on it: ‘the mosque of al-Khalsa, one of the few structures that remain of that Galilee Arab village, is situated in a municipal park in the older section of the Jewish town of Kiryat Shemona’, serving as a museum to the town's fallen (M. Benvenisti, Sacred Landscape, 2000, p. 291; as quoted, to check).",
   more:["The founding: first settlers, Yemenite Jews, on 18 July 1949; named Kiryat Yosef, renamed Kiryat Shmona in June 1950; nearly 4,000 people by July 1951 (A. Goldstein, ‘The kibbutz and the ma'abara’, Journal of Israeli History 35/1, 2016, pp. 17–37, as cited; to quote). The Encyclopaedia Judaica gives 1950, when the camp became a permanent town. A 1949–50 document (newspaper report, naming decision) is still to find, so the map shows c. 1950.", "Whether the first immigrants lived in the village's houses is still to anchor.", "Khalidi (1992, p. 463) on the site: stone rubble from the houses; the school, the Mandate government buildings, the mosque and minaret stand abandoned; the land around is farmed by Kiryat Shmona (to quote from the book).", "Kiryat Shmona became a development town in 1953. Across the Lebanese border it was hit by attacks and rockets: the 1974 attack on an apartment building, the rockets of 1981–2006, and in 2023–24 the evacuation of almost all its people (general knowledge; to anchor)."],
   alt:"The founding year differs between 1949 (the first settlers in the camp) and 1950 (the name Kiryat Shmona, the permanent town). For how the village came to be empty, see the 1948 card."}
];

// Positions. Village and mosque: Park HaZahav in the older part of the town (Benvenisti: the mosque is in a municipal park there;
// Commons files the village under Park HaZahav). Wikipedia's village coordinates (33.2144, 35.5672) lie about 1 km to the north-west:
// to settle with the 1940s map overlay. Marked approximate on the cards.
const VILLAGE = [35.5744, 33.2044];
const SITES = [
  {id:"village", at:VILLAGE, side:"left", phases:[
    {from:1516, to:1918, name:"al-Khāliṣa (Khalsah)", state:"active", blurb:"A village of the Ghawarina at the edge of the Hula valley, among springs and streams. Position approximate.", basis:"The 16th-century register (as tabulated by Hütteroth and Abdulfattah); Guérin (1875); the PEF Survey (1881). See the Ottoman card."},
    {from:1918, to:1948, exactTo:true, name:"al-Khāliṣa (Halsa)", state:"active", blurb:"An Arab village of about 1,800 people, with a school and a police station. Position approximate.", basis:"Census of 1931; Village Statistics 1945; the 1937 photo. See the British card."},
    {from:1948, to:1949, exact:true, name:"al-Khāliṣa (depopulated)", state:"ruin", blurb:"Its people left in May 1948 and were not allowed back.", basis:"See the 1948 card."},
    ...perPeriod(1949, 2027, {name:"Site of al-Khāliṣa", state:"ruin", blurb:"The village site, now inside Kiryat Shmona; little remains but the mosque.", basis:"Khalidi (1992); Benvenisti (2000); see the Israel card."})
  ]},
  // The town itself, so Kiryat Shmona has its own entry from 1949 (Zev, 10 Dec). Position: the town centre, approximate.
  {id:"town", at:[35.5697, 33.2072], side:"left", phases:[
    ...perPeriod(1949, 2027, {name:"Kiryat Shmona", state:"active", blurb:"The town founded from 1949 on and around the site of al-Khāliṣa."})
  ]},
  {id:"mosque", at:[35.5762, 33.2034], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Mosque of al-Khāliṣa (museum)", state:"active", blurb:"The village mosque, kept in a park in the older part of Kiryat Shmona and used as a museum. Position approximate.", basis:"The building; Benvenisti (2000), p. 291."})
  ]}
];

const CITY_NAMES = [
  {from:1516, to:1918, name:"al-Khāliṣa"},
  {from:1918, to:1948, name:"al-Khāliṣa · Halsa"},
  {from:1948, to:1949, name:"al-Khāliṣa (depopulated)"},
  {from:1949, to:2027, name:"Kiryat Shmona"}
];

// All outlines are rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:1516, to:1918, ring:oval(35.5744, 33.2044, 0.0015, 0.0012)},
  {cls:"town",   from:1918, to:1948, ring:oval(35.5744, 33.2044, 0.0030, 0.0025)},
  {cls:"sprawl", from:1949, to:2027, ring:oval(35.5700, 33.2070, 0.0100, 0.0180)}
];

const NAMES = [
  {form:"الخالصة al-Khāliṣa", lang:"Arabic", when:"16th century to 1948", rtl:null,
   anchor:"The village's Arabic name; ‘pure, sincere’, as glossed in E. H. Palmer's Name Lists of the Survey of Western Palestine (1881), p. 23 (to check).",
   note:"Spelled Khalsah by Guérin (1875) and the PEF Survey (1881), El Khalisa in the 1931 census."},
  {form:"Khalsah", lang:"French / English (travellers)", when:"1870s",
   quote:"un petit village de fondation toute récente, appelé Khalsah", trans:"a small village of very recent foundation, called Khalsah", where:"V. Guérin (1880), p. 353"},
  {form:"חלסה Halsa", lang:"Hebrew", when:"1930s–1950s", rtl:"he",
   quote:"הכפר הערבי חלסה", trans:"the Arab village of Halsa", where:"Caption of a 1937 photograph (Bitmuna collection)",
   note:"The transit camp of 1949–50 was also known as the Halsa maʿabara."},
  {form:"קריית יוסף Kiryat Yosef", lang:"Hebrew", when:"1949–1950", rtl:null,
   anchor:"‘Joseph's town’, for Joseph Trumpeldor, who fell at Tel Hai in 1920 (Goldstein 2016, as cited; a 1949 document still to find)."},
  {form:"קריית שמונה Kiryat Shmona", lang:"Hebrew", when:"From 1950", rtl:null,
   anchor:"‘Town of the eight’: Trumpeldor and the seven who fell with him at Tel Hai on 1 March 1920 (11 Adar 5680). Renamed in June 1950 (Goldstein 2016, as cited)."}
];
const NAME_MORE = [
  "The Hebrew name looks back to Tel Hai, 3 km to the north; the Arabic name is the village's own. The town's name keeps no trace of the village's, though Halsa was in use for the transit camp at first.",
  "To find: the government naming committee's decision of 1950, and the village's name in the 16th-century register (Hütteroth and Abdulfattah print it in transliteration)."
];
const NAME_ALT = "Palmer's gloss ‘pure, sincere’ fits the Arabic root kh-l-ṣ; whether the name refers to anything in particular is not known.";

ATLAS.addCity({
  id: "kiryat-shmona", name: "Kiryat Shmona / al-Khalisa", title: "Kiryat Shmona and al-Khāliṣa through time",
  tri: [{t:"קריית שמונה", lang:"he"}, {t:"الخالصة", lang:"ar"}, {t:"Kiryat Shmona · al-Khāliṣa"}],
  center: [35.5720, 33.2060], zoom: 14, start: 0.1,
  labelAt: [35.5640, 33.2110], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "al-Khāliṣa · Halsa · Kiryat Yosef · Kiryat Shmona"
});
})();
