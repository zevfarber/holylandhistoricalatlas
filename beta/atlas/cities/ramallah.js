// Ramallah / Rām Allāh: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// 15 Dec 2026: anchors applied from the research report holylandatlas-research/reports/ramallah/report.md: a ChatGPT report
// (second researcher), no scans saved, so every quote is as that researcher gave it and is still to check on the page.
// Never fill quotes in from memory.
// 16 Dec 2026 (Zev): the Crusader stop (al-Burj / "Ramalie?") is taken off until al-Burj is anchored; the timeline starts c. 1300.
// A farming village of the Hebron endowment by 1307, empty in the 1520s, a mainly Christian village from the 16th century,
// a Mandate town, and today the seat of the Palestinian Authority. Its own people were not removed in 1948; it took in
// refugees (al-Amari camp, 1949, in al-Bireh). June 1967 has its own stop: the capture and the departures that followed.
(function(){

const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Mamluk", from:1300, to:1516, ruler:"The Mamluks", tint:"#cfc59e", note:"The first firm record of Ramallah. It is a farming village on land endowed to the sanctuary of Hebron: in 1307 twelve of its farmers sign for a debt of 950 dirhams to the endowment, growing olives, apples and cotton. A deed of 1330 names Ramallah as the eastern border of ʿAyn Qinya."},
  {name:"Ottoman", from:1516, to:1917, ruler:"The Ottoman Empire (district of Jerusalem)", tint:"#cdb8a2", note:"In the 1520s the Ottoman registers list Ramallah as farmland with no one living on it; by the 1530s it is a village again, with four Muslim households. Christian families settle from the 1550s, by tradition the Haddadin from Karak, and by 1596 there are 71 Christian and 9 Muslim households. It grows into a large Christian village; American Quakers begin a girls' school in 1869."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Ramallah is a mostly Christian town: 3,104 people in 1922, 4,286 in 1931 and about 5,080 at the end of 1944. The Palestine Broadcasting Service opens its station here on 30 March 1936, and the British build a police fort in 1940."},
  {name:"Jordanian", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed in 1950)", tint:"#c8b9a8", note:"The Arab Legion holds Ramallah from May 1948. Refugees from Lydda, Ramla, Jaffa and their villages arrive; the al-Amari camp is set up in 1949 next door in al-Bireh. In 1961 Ramallah has 14,759 people, and its twin town al-Bireh 14,510."},
  {name:"1967", from:1967, to:1968, exact:true, ruler:"Israel (military government)", tint:"#d6c2a0", note:"Israeli forces take Ramallah on 6 June 1967. In the weeks after, thousands leave the West Bank for the East Bank of the Jordan, people of Ramallah among them: the two towns together count 25,171 people in Israel's census that year, against 29,269 in 1961. Jordan says they were forced out; Israel says they left of their own will. No order removing Ramallah's people as a body has been found."},
  {name:"Israeli military rule", from:1968, to:1995, ruler:"Israel (military government, from 1981 the Civil Administration)", tint:"#c9c0d8", note:"Ramallah is under Israeli military government. Its mayor, Nadim al-Zaru, is deported to Jordan in 1969."},
  {name:"Palestinian Authority", from:1995, to:2026, ruler:"The Palestinian Authority (Area A), under Israeli overall control", tint:"#b4c6e0", note:"Under the Oslo II agreement the Israeli army leaves Ramallah and al-Bireh on 27 December 1995, and the town becomes the seat of the Palestinian Authority's government. Israeli forces besiege the Muqataʿa compound in 2002; Yasser Arafat is buried there in 2004. About 46,000 people live in Ramallah today."}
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
  {site:"old", status:"draft",
   what:"Jerusalem Ḥaram document no. 110 (1307): the Arabic text is still to obtain.",
   shows:"A document of 1307 from the Ḥaram in Jerusalem names twelve farmers of Ramallah. Its Arabic text is not here yet.", pending:true, claim:"In 1307 Ramallah was a village of farmers on land of the Hebron endowment.",
   where:"Ḥaram al-Sharīf document no. 110, Rabīʿ I 707 AH (Aug–Sept 1307): twelve named farmers of Ramallah jointly owe 950 dirhams to the endowment of Hebron. Listed in D. P. Little, A Catalogue of the Islamic Documents from al-Ḥaram aš-Šarīf in Jerusalem (1984), no. 110; described by Y. Rapoport, Becoming Arab (2025), pp. 105–106.",
   more:["The endowment deed of the emir Tankiz for his madrasa in Jerusalem, 3 March 1330, names Ramallah as the eastern border of ʿAyn Qinya (K. al-ʿAsali, Wathāʾiq Maqdisiyya Tārīkhiyya, p. 113, as cited by S. Hammoudeh; Arabic still to read).", "Rapoport suggests from the farmers' names that many of them were Christians; he offers it as a guess."],
   alt:""},
  {site:"old", status:"draft",
   shows:"In the 1870s and 1880s Ramallah was a large Christian village. Its founding story tells of a family from near Karak; American Quakers opened a school there.", claim:"Under the Ottomans Ramallah grew into a large Christian village on its ridge.",
   quote:"Râm-Allah (M g).—A large Christian village, of well-built stone houses, standing on a high ridge", rtl:"",
   where:"C. R. Conder and H. H. Kitchener, Survey of Western Palestine, Memoirs III (1883), p. 13.",
   also:[{quote:"So it was decided that a little school should be established in Ram Allah, and Miriam was installed as its first teacher.", rtl:"",
     where:"American Friends Board of Foreign Missions, Foreign Mission Work of American Friends (1912), p. 140, on the Quaker girls' school begun in 1869."},
    {quote:"A small Christian tribe called Haddadin was living in the vicinity of Karak, in southern Jordan. … Rashed's five sons – Sabra, Ibrahim, Jiryes, Shkeir, and Hassan – settled in Ramallah.", rtl:"",
     where:"The town's founding tradition, as told by the American Federation of Ramallah, ‘Ramallah: Past and Present’. A tradition of the town's Christian families, not a record of the time."}],
   more:["The registers: S. Hammoudeh, ‘New Light on Ramallah's Origins in the Ottoman Period’, Jerusalem Quarterly 59 (2014), pp. 40–48: farmland of the Hebron endowment with no inhabitants in 1525–28; a village in 1531–32; four Muslim households in 1538–39; Christians arriving from 1553–54; and (p. 46) ‘By this time, there were 71 Christian families and 9 Muslim families living in Ramallah’ in 1596. The register pages themselves are still to read.", "A Jerusalem court record of 1565 concerns ‘حدود قرية رام الله الجارية في وقف الخليل’, ‘the boundaries of the village of Ramallah belonging to the Hebron endowment’ (wording of the modern catalogue)."],
   alt:"The Haddadin tradition has the Christian families found Ramallah. The Ottoman registers, as Hammoudeh reads them, show Muslim households living there before the Christians came, so the families of the tradition were the founders of the later Christian community rather than the first settlers."},
  {site:"town", status:"draft",
   shows:"In 1931 Ramallah had 4,286 people, about seven in eight of them Christian. A photo caption records a broadcast from the town.", claim:"Under British rule Ramallah was a mostly Christian town of four to five thousand people.",
   quote:"Ramallah: houses 1,014; persons 4,286 (males 1,941, females 2,345); Moslems 279 and 240; Jews — and 1; Christians 1,662 and 2,104", rtl:"",
   where:"E. Mills, Census of Palestine 1931: Population of Villages, Towns and Administrative Areas, p. 50 (row given as a line here).",
   also:[{quote:"broadcasting the inaugural address, showing tents & crowd (Ramallah)", rtl:"",
     where:"Caption of a Matson Collection photograph (Library of Congress, matpc.16770) of the opening of the Palestine Broadcasting Service, 30 March 1936."}],
   more:["Census of 1922 (J. B. Barron, Table VII, p. 16): 125 Muslims, 7 Jews, 2,972 Christians; total 3,104.", "End of 1944 (Village Statistics 1945, p. 65; an estimate, not a census): 640 Muslims, 4,440 Christians; total 5,080.", "The police fort that became the Muqataʿa was built in 1940 on land taken that April (L. Huke, Violent Architecture: The Muqataʿa in Ramallah/Al-Bireh, MA thesis, Berlin 2019, pp. 33–39)."],
   alt:""},
  {site:"town", status:"draft",
   shows:"Jordan's census of 1961 counted Ramallah and al-Bireh as one place. UNRWA records the refugee camp set up beside them in 1949.", claim:"From 1948 to 1967 Ramallah was under Jordan, a town joined to al-Bireh and swollen by refugees of 1948.",
   quote:"The twin towns of Ramallah & Bira comprise a single locality by census definitions.", rtl:"",
   where:"Jordan, census of 18 November 1961, Table 1.6, p. 12 (footnote): Ramallah 14,759 people (7,549 women, 7,210 men); al-Bireh 14,510.",
   also:[{quote:"The Red Cross established Am'ari camp in 1949 within the municipal bounds of al-Bireh", rtl:"",
     where:"UNRWA camp profile (older text). Its people came from Lydda, Jaffa, Ramla, Beit Dajan, Deir Tarif, Abu Shusha, Naʿana, Beit Nabala and other places; 3,930 people before 1967."}],
   more:["May 1948: the Arab Legion's headquarters announced its occupation of the country ‘extending from Nablus southward to Ramallah’, and of the broadcasting station (Ashburton Guardian, 17 May 1948, p. 3). A Jordanian or local account of those days is still to find.", "Ramallah's own people were not removed in 1948; the town received refugees."],
   alt:""},
  {site:"town", status:"draft", contested:true,
   shows:"Jordan told the UN that people had been forced out of the West Bank, and Israel said that they had left of their own will. A reporter saw people from Ramallah among those walking across the desert.", claim:"Israel took Ramallah on 6 June 1967. In the weeks after, several thousand people of Ramallah and al-Bireh left for the East Bank. Each government told it its own way.",
   quote:"the 150,000 refugees who have already been forced to leave the occupied territory.", rtl:"",
   where:"Jordan to the United Nations, 21 June 1967, of the whole West Bank.",
   also:[{quote:"They were persons who left the area of their own will, in an orderly fashion, and without being obliged to do so.", rtl:"",
     where:"Israel's statement, as given in UNRWA's report of 1969, of the whole West Bank."},
    {quote:"They come from Jerusalem, Ramallah, Nablus and Hebron, struggling across the Judaean wilderness on foot", rtl:"",
     where:"United Press International, in The Register, 25 June 1967."},
    {quote:"The capture of the city of Ramallah is complete.", rtl:"",
     where:"Israel Defense Forces, ‘Six-Day-War Timeline’ (published 2023), entry for 6 June 1967, 19:30: written long after."}],
   more:["Numbers: Jordan's census of 1961 counted 29,269 people in Ramallah and al-Bireh; Israel's census of 1967 counted 25,171. In the whole district, 113,839 and 88,877.", "The people expelled from ʿImwas, Yalu and Bayt Nuba in the Latrun area passed through Ramallah.", "A photograph by Boris Carmi, June 1967 (National Library of Israel, 997009325680105171), shows soldiers patrolling Ramallah's town square just after the war.", "Still to find: town records and residents' own accounts that tell Ramallah's people apart from refugees passing through."],
   alt:"Jordan: the refugees were ‘forced to leave’. Israel: they ‘left the area of their own will’. Both statements are about the whole West Bank, not Ramallah alone. No order or act removing the people of Ramallah as a body has been found; what is recorded for the town is the drop in its numbers."},
  {site:"town", status:"draft",
   shows:"On 7 June 1967 Israel's commander declared that all powers of government were now his alone.", claim:"From June 1967 Ramallah was ruled by an Israeli military commander.",
   quote:"Any authority of government, legislation, appointment and administration regarding the region or its inhabitants shall from now on be solely in my hands", rtl:"",
   where:"Proclamation No. 2 of the Israeli military commander of the West Bank, Chaim Herzog, 7 June 1967, section 3(a), in English (the Hebrew is still to read).",
   more:["The mayor of Ramallah, Nadim al-Zaru, was deported to Jordan on 6 October 1969, ‘for alleged subversive activities’ (Jewish Telegraphic Agency)."],
   alt:""},
  {site:"muqataa", status:"draft",
   photo:{src:FP+"Yasser_arafat's_mosque.jpg?width=960", caption:"The mosque beside Yasser Arafat's mausoleum in the Palestinian Authority compound (the Muqataʿa), Ramallah, 2008.", credit:"Tristam Sparks, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Yasser_arafat's_mosque.jpg"},
   shows:"The Israeli army left Ramallah on 27 December 1995, by a UN committee's report. Rabin had named it to the Knesset as one of six cities to be handed over.", claim:"On 27 December 1995 the Israeli army left Ramallah, which passed to the Palestinian Authority under the Oslo II agreement.",
   quote:"On 27 December, the IDF withdrew from Ramallah and Al-Bireh amid cheers and stone-throwing incidents.", rtl:"",
   where:"Report of the UN Special Committee on Israeli practices in the occupied territories, para. 88.",
   also:[{quote:"the municipal areas of the six cities - Jenin, Nablus, Tulkarm, Kalkiliya, Ramallah and Bethlehem.", rtl:"",
     where:"Prime Minister Yitzhak Rabin to the Knesset, 5 October 1995, presenting the agreement (English of the UN compilation)."}],
   more:["Oslo II (28 Sept 1995), Art. XI.3(a): ‘“Area A” means the populated areas delineated by a red line and shaded in brown on attached map No. 1’.", "Population: Palestinian Central Bureau of Statistics, projection for mid-2026: 46,528 (a projection, not a census).", "The siege of 2002 and Arafat's burial in 2004 are general knowledge, still to anchor. A Palestinian account of the handover is still to find."],
   alt:""}
];

const SITES = [
  {id:"old", at:[35.19709, 31.90426], side:"left", phases:[
    {from:1300, to:1516, name:"Rām Allāh (village of the Hebron endowment)", state:"active", blurb:"A farming village in 1307 and 1330; empty by the 1520s.", basis:"Ḥaram document 110 (1307), via Rapoport (2025)."},
    {from:1516, to:1917, name:"Rām Allāh (village)", state:"active", blurb:"Empty farmland in the 1520s, a small Muslim village in the 1530s, a mainly Christian village from the later 16th century.", basis:"Hammoudeh, Jerusalem Quarterly 59 (2014); Survey of Western Palestine, Memoirs III, p. 13."},
    ...perPeriod(1917, 2027, {name:"Old town of Ramallah (Rām Allāh al-Taḥtā)", state:"active", blurb:"The old village core of stone houses.", basis:"General knowledge."})
  ]},
  {id:"town", at:[35.20443, 31.90494], side:"right", phases:[
    {from:1917, to:1948, name:"Ramallah (Mandate town)", state:"active", blurb:"A mostly Christian town of 4,286 people in 1931.", basis:"Census of Palestine 1931, p. 50."},
    {from:1948, to:1967, name:"Ramallah (Jordanian West Bank)", state:"active", blurb:"A town of 14,759 people in 1961, joined to al-Bireh.", basis:"Jordan census 1961, p. 12."},
    {from:1967, to:1968, exactFrom:true, exactTo:true, name:"Ramallah (June 1967)", state:"active", blurb:"Taken by Israel on 6 June; in the weeks after, several thousand people leave. See the 1967 stop.", basis:"IDF timeline; the censuses of 1961 and 1967."},
    {from:1968, to:1995, name:"Ramallah (under Israeli military rule)", state:"active", blurb:"Under military government.", basis:"Proclamation No. 2, 7 June 1967."},
    {from:1995, to:2027, name:"Ramallah (al-Manara Square)", state:"active", blurb:"The city centre; seat of the Palestinian Authority's government.", basis:"UN Special Committee report (27 Dec 1995)."}
  ]},
  {id:"amari", at:[35.21236, 31.89613], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"al-Amʿarī refugee camp (in al-Bireh)", state:"active", blurb:"A camp set up in 1949 for refugees of 1948 from Lydda, Ramla, Jaffa and nearby villages.", basis:"UNRWA camp profile."})
  ]},
  {id:"muqataa", at:[35.20856, 31.91233], side:"left", phases:[
    {from:1940, to:1948, name:"British police fort (Tegart fort)", state:"active", blurb:"A Mandate police fort built in 1940.", basis:"Huke (2019), pp. 33–39."},
    ...perPeriod(1948, 1995, {name:"The Muqāṭaʿa (government compound)", state:"active", blurb:"Used by the Jordanian and then the Israeli authorities.", basis:"General knowledge; to anchor."}),
    {from:1995, to:2027, name:"The Muqāṭaʿa (Palestinian Authority headquarters)", state:"active", blurb:"Besieged in 2002; Arafat's tomb since 2004.", basis:"General knowledge."}
  ]}
];

const CITY_NAMES = [
  {from:1300, to:2027, name:"Ramallah · Rām Allāh"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:1800, to:1948, ring:oval(35.1985, 31.9045, 0.0040, 0.0030)},
  {cls:"sprawl", from:1948, to:2027, ring:oval(35.2050, 31.9040, 0.0150, 0.0130)}
];

const NAMES = [
  {form:"Ramalie (?)", lang:"Latin / Old French", when:"12th c.", anchor:"Doubtful. D. Pringle lists ‘Ramallah (Ramalie?)’ with a question mark; a charter of 1198 with ‘Ramalei’ is cited by others but has not been read."},
  {form:"رام الله Rām Allāh", lang:"Arabic", when:"From 1307", anchor:"Ḥaram document 110 (1307) and the Tankiz deed of 1330 name the village (Arabic spelling still to read). The 1931 census prints ‘رام الله’."},
  {form:"Râm-Allah", lang:"English", when:"1883", quote:"Râm-Allah (M g).—A large Christian village", rtl:"", where:"Survey of Western Palestine, Memoirs III, p. 13."},
  {form:"רמאללה Ramallah", lang:"Hebrew", when:"Modern", anchor:"Hebrew usage of the Arabic name: ‘רמאללה’ in the title of Boris Carmi's photograph of June 1967 (National Library of Israel)."}
];
const NAME_MORE = ["Al-Bireh, the town joined to Ramallah on the east, is the older place.", "A medieval building called al-Burj in the old town is listed by D. Pringle (Secular Buildings in the Crusader Kingdom of Jerusalem, 1997, no. 183, p. 90). It is left off the map until his page has been read and the building placed and pictured (Zev, 16 Dec 2026).", "A charter of 7 March 1186 is often quoted for Crusader Ramallah, but it speaks of a village ‘prope viam regalem, qua vaditur Ramelie’, ‘near the royal road by which one travels to Ramleh’: the village is not named, and Ramelie is Ramla."];
const NAME_ALT = "No certain meaning. Rām is a word for a height, so ‘the height of God’ is the usual explanation; some link the place to biblical Ramah, but this is not accepted.";

ATLAS.addCity({
  id: "ramallah", name: "Ramallah", title: "Ramallah through time",
  tri: [{t:"רמאללה", lang:"he"}, {t:"رام الله", lang:"ar"}, {t:"Ramallah"}],
  center: [35.2060, 31.9030], zoom: 13.6, start: 0.2,
  labelAt: [35.2060, 31.9130], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Rām Allāh · Ramallah"
});
})();
