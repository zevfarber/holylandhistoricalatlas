// Timna: copper mines in the southern ʿArava, from the Chalcolithic to the 20th century. Started 15 Dec 2026 (first lean
// pass, automatic pipeline; from the borders map, twinning, 13 Dec). Bar for each period (Zev, 7 Dec): the place was in
// use then, where, and under whom. Consensus / general-knowledge labels, no anchors yet (briefs/timna.md). Contested: who
// ran the 11th–10th-century BCE copper industry (an Edomite or nomadic polity vs ties to Israel/Judah); each view with who
// holds it. No removal stop is known; the brief asks. 16 Dec: anchors applied from the ChatGPT report reports/timna-routine
// (6/7; quotes as reported, to check). 20 Dec: Iron Age stop anchored from Grok's report reports/timna (three views;
// no removal found; positions from the CTV Timna Valley Wikibase). Mine 1958–1984 (closed 1976–80), park 1982/84.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Early mining", from:-4500, to:-1300, ruler:"Local desert peoples", tint:"#e0c9a0", note:"Copper is probably smelted at Timna in the 5th millennium BCE, and mined from shafts by the 4th. Work goes on, on a small scale, through the Bronze Age."},
  {name:"Egyptian mines", from:-1300, to:-1150, ruler:"New Kingdom Egypt, with local workers", tint:"#e5c686", note:"Egyptian expeditions work the mines with local people. A small shrine of the goddess Hathor stands at the foot of the great sandstone pillars. Later, local people reuse the shrine; a copper snake is found in it (to anchor)."},
  {name:"Iron Age copper industry", from:-1150, to:-850, ruler:"Contested: an Edomite or nomadic polity, or ties to Israel and Judah", tint:"#cba3b3", note:"After Egypt leaves, about 1140 BCE, local people smelt copper on a large scale at walled camps such as ‘Slaves' Hill’ and Site 30, at its peak in the 10th century BCE, until about 800. Who ran it is debated: an early Edomite kingdom of desert tribes, a desert polity centred on Tel Masos in the Beersheba Valley, or a link with the kingdom of David and Solomon. Each view is given with who holds it."},
  {name:"Later use", from:-850, to:1949, ruler:"Edom, Nabataeans, Rome, Byzantium, the caliphates, Mamluks, Ottomans, then the British Mandate", tint:"#cdb8a2", note:"Little activity for long stretches. Roman-period camps; copper is smelted again in the early Islamic period, mainly at Beʾer Ora just south. Bedouin graze the ʿArava."},
  {name:"Israel", from:1949, to:1958, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Israeli forces reach the southern ʿArava in March 1949. The valley becomes part of Israel."},
  {name:"Timna copper mine", from:1958, to:1984, ruler:"Israel", tint:"#b4c6e0", note:"The state copper mine works the valley from 1958; it stops in April 1976, restarts in October 1980 and mostly closes in February 1984. Beno Rothenberg's surveys and digs (from 1959) uncover the ancient mines and the Hathor shrine."},
  {name:"Timna Park", from:1984, to:2026, ruler:"Israel", tint:"#a9c4b0", note:"The park, founded in 1982 and dedicated in 1984, surrounds the ancient mines, the pillars and the shrine. Excavations of the Iron Age smelting sites go on (Central Timna Valley Project, from 2012; first dig 2013)."}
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
  {site:"valley", status:"draft",
   shows:"Charcoal from a stove at Timna was dated by radiocarbon to 4430–4250 BCE. A later excavator puts the first mining shafts before 3500 BCE.", claim:"Copper was probably worked at Timna in the 5th millennium BCE. By the first half of the 4th millennium miners were digging shafts for ore.",
   quote:"OxA-7632 originates from this stove.",
   where:"B. Rothenberg, comment on sample OxA-7632 (charcoal, 5485 ± 45 BP, calibrated 4430–4250 BCE) from a cooking installation at Site 39a, beside a workshop with ‘crushing tools, copper ore and crushed smelting slag’; a smelting furnace stood on the hilltop above (39b). C. Bronk Ramsey et al., Archaeometry 44 (2002), Datelist 31; calibration in U. Avner, ‘Egyptian Timna – Reconsidered’, p. 145, table 1 no. 4.",
   also:[{quote:"during the first half of the fourth millennium BCE at the latest",
     where:"E. Ben-Yosef, ‘The Central Timna Valley Project: Research Design and Preliminary Results’, in Mining for Ancient Copper (2018), pp. 28–63 (figs. 3.30–3.33): the shaft at Merkavot 2, dated by optically stimulated luminescence."}],
   more:["Rothenberg (Arx 2–3, 1996–97, p. 10) dated Site F2 to the Late Pottery Neolithic. Archaeomagnetic dating puts it at ‘not older than the second millennium and most probably between the 13th and 11th centuries BCE’ (Ben-Yosef et al., Archaeometry 52, 2010, pp. 1110–1121): F2 is not Neolithic.", "Site 39b: archaeomagnetic results ‘provide additional support for Rothenberg's early Chalcolithic dating, although they do not decisively prove it’ (Ben-Yosef et al., J. Archaeological Science 2008, §6.1).", "A 7th-millennium date from a mine (Bonn-2538) rests on a personal communication and is not used here (Avner, p. 145 and p. 134 n. 168)."],
   alt:""},
  {site:"pillars", status:"draft",
   photo:{src:FP+"Timna_Timna-Tal_Hathor-Tempel_1.JPG?width=960", find:true, caption:"The Hathor shrine at the foot of the pillars, as conserved today.", credit:"Zairon, 2014, CC BY-SA 4.0, via Wikimedia Commons (as reported; to check)", href:C+"Timna_Timna-Tal_Hathor-Tempel_1.JPG"},
   shows:"Three broken bracelets left at the shrine carry the name of Ramesses V. The photo shows the place where people brought such gifts to Hathor.", claim:"In the 13th and 12th centuries BCE Egyptian expeditions worked Timna's copper with local people. Their shrine of Hathor at the foot of the pillars held objects naming pharaohs from Seti I to Ramesses V, painted ‘Midianite’ pottery from north-west Arabia, and a small copper snake.",
   quote:"The name of Ramesses V occurs on three bracelet fragments at Timna",
   where:"Journal of the Society for the Study of Egyptian Antiquities 33 (2006), pp. 183–185, nn. 94–103, 112, citing B. Rothenberg (ed.), The Egyptian Mining Temple at Timna (1988), p. 122, figs. 35:2–3, 36:3. Others: Ramesses II (relief, pp. 115–116), Merneptah, Twosret, Ramesses III (also a rock relief above the shrine), Ramesses IV; Seti I on a faience ring-base (U. Avner, pp. 113–116). Rothenberg's volumes themselves not yet read.",
   more:["‘Midianite’ pottery, better ‘Qurayyah Painted Ware’, is about a fifth of the shrine's pottery (Avner, pp. 135–136, citing Rothenberg 1988, p. 92). The ‘small, beautiful copper serpent’: Rothenberg 1972, pp. 127, 152; 1988, p. 147; its exact findspot is given two ways (Avner, p. 109).", "Much of the smelting once dated to the Egyptian period is later: Site 30 dates mainly to the 11th–9th centuries BCE (Avner, p. 134; Central Timna Valley Project)."],
   alt:"Who began the Egyptian works: Rothenberg's reading suggests Seti I; Avner prefers Ramesses II, doubts the Seti II reading, and gives about 1280–1145 BCE with a possible break about 1200–1180 (U. Avner, ‘Egyptian Timna – Reconsidered’, pp. 108–134)."},
  {site:"slaves-hill", status:"draft",
   photo:{src:FP+"TVDB1861_Timna_034_2022-01-22_Yagel_Photo_017_Selected.jpg?width=960", find:true, caption:"‘Slaves' Hill’ (Site 34), the walled Iron Age smelting camp, from the air, looking east. The dark ground on the plateau is slag.", credit:"Erez Ben-Yosef / Timna Valley Database (photo O. Yagel), 2022, CC BY-SA 4.0, via Wikimedia Commons", href:C+"TVDB1861_Timna_034_2022-01-22_Yagel_Photo_017_Selected.jpg"},
   shows:"Hundreds of radiocarbon dates put the height of the copper work after the Egyptians left. Who ran it is argued here in the scholars' own words: an early Edom, a desert kingdom centred on Tel Masos, or a land under David and Solomon.", claim:"Large-scale copper smelting at Timna began after the Egyptians left, about 1140 BCE, peaked in the 10th century BCE and ended by about 800. Radiocarbon dates on seeds from the slag heap of ‘Slaves' Hill’ fall between about 1056 and 917 BCE; those from Site 30 between about 1130 and 808 BCE. Who ran the industry is debated.",
   quote:"hundreds of new radiocarbon dates demonstrated that the main production phase in both copper ore districts started after the Egyptians had left the region in the second half of the 12th century BCE, and lasted until no later than the second half of the 9th century BCE.",
   where:"E. Ben-Yosef, ‘The Architectural Bias in Current Biblical Archaeology’, Vetus Testamentum 69 (2019), pp. 361–387, §1 (CC BY 4.0). The dates: E. Ben-Yosef et al., PLOS ONE 14(9) (2019), e0221967, S2 Dataset: Slaves' Hill (Site 34), nine Oxford dates, modelled 2σ 1056–917 BCE; Site 30, eleven Arizona dates, modelled 2σ 1130–808 BCE. Original publications: BASOR 367 (2012) and 376 (2016).",
   also:[
    {quote:"This polity, which should be identified with the Edomite kingdom (below), controlled the entire Aravah Valley—and probably also the adjacent regions to the east (the Edomite Plateau) and west (the Negev Highlands)—from its center in Faynan",
     where:"View 1, an early Edomite kingdom of nomadic or seminomadic tribes: E. Ben-Yosef, Vetus Testamentum 69 (2019), §1. Also Ben-Yosef et al., PLOS ONE 2019, PDF p. 10: ‘There is no reason to assume that the change was orchestrated by any others than the Edomites themselves’."},
    {quote:"The dominance of local Edom IA ceramics at KEN during these centuries indicates the centrality of local societies in metal production at this time.",
     where:"T. E. Levy et al., PNAS 105 (2008), pp. 16460–16465, Conclusions (on Khirbet en-Nahas in Faynan, the sister district across the ʿArava)."},
    {quote:"I agree with Ben-Yosef that the remains at Faynan and Timna represent a territorial formation of desert groups. But why to see this as evidence of the early emergence of Edom of the Bible and the Assyrian records?",
     where:"View 2, a desert polity run from the Beersheba Valley, not (necessarily) Edom: I. Finkelstein, ‘The Arabah Copper Polity and the Rise of Iron Age Edom’, Antiguo Oriente 18 (2020), p. 14. On p. 24: ‘Edom is one possibility, however unlikely. Other possibilities exist, e.g. Midian, Amalek, Teman.’"},
    {quote:"They established a polity whose centre was at Tel Masos and economic engine was at Khirbet en-Nahas in the Arabah.",
     where:"N. Naʾaman, ‘Biblical Archaeology and the Emergence of the Kingdom of Edom’, Antiguo Oriente 19 (2021), abstract. He adds that after Shoshenq I's campaign Egypt ‘through his agent controlled the Edomite polity’."},
    {checked:"28 Dec 2026", state:"The Hebrew compared with 2 Samuel 8:14 on Sefaria, 28 Dec 2026.", quote:"וַיָּ֨שֶׂם בֶּאֱד֜וֹם נְצִבִ֗ים בְּכָל־אֱדוֹם֙ שָׂ֣ם נְצִבִ֔ים וַיְהִ֥י כָל־אֱד֖וֹם עֲבָדִ֣ים לְדָוִ֑ד וַיּ֤וֹשַׁע יְהֹוָה֙ אֶת־דָּוִ֔ד בְּכֹ֖ל אֲשֶׁ֥ר הָלָֽךְ׃", rtl:"he",
     trans:"He stationed garrisons in Edom—he stationed garrisons in all of Edom—and all the Edomites became vassals of David.", role:"bible",
     where:"2 Samuel 8:14 (Hebrew from Sefaria; English JPS). The Bible does not name Timna or its copper. 1 Kings 9:26 (‘וְאָנִ֡י עָשָׂה֩ הַמֶּ֨לֶךְ שְׁלֹמֹ֜ה בְּעֶצְיֽוֹן־גֶּ֨בֶר אֲשֶׁ֧ר אֶת־אֵל֛וֹת עַל־שְׂפַ֥ת יַם־ס֖וּף בְּאֶ֥רֶץ אֱדֽוֹם׃’) places Solomon's fleet at Ezion-geber ‘in the land of Edom’, a passage about ships and gold."},
    {quote:"provide a possible archaeological background for the biblical account of an Edom dominated by Israel",
     where:"View 3, a possible link with David and Solomon: E. Ben-Yosef and A. Greener, ‘Edom's Copper Mines in Timna: Their Significance in the 10th Century’, TheTorah.com (2018). They add: ‘Direct evidence of Israelite domination is lacking in the archaeological record’."}
   ],
   more:["History of the name ‘King Solomon's Mines’: N. Glueck, The Other Side of the Jordan (1940), p. 77, dated the pottery ‘particularly to the period of King Solomon and later’, and p. 79 took the walled hilltop for ‘a prison camp’ for forced labourers, whence ‘Slaves' Hill’. Ben-Yosef and Greener (2018) read the wall instead as protection ‘keeping hostile raiders out’.",
    "Egypt's part: Ben-Yosef et al. (PLOS ONE 2019, p. 10) allow that Egypt, at the time of Shoshenq I's campaign (late 10th century BCE), ‘had a certain role’ in reorganising the industry; Finkelstein (2020, p. 20) sees ‘direct involvement of Egypt’, with Gath as a main trading partner (p. 21).",
    "Finkelstein (2020, p. 24) reads David's Edom in 2 Samuel 8:14 as the days of Jeroboam II (8th century BCE) ‘retrojected’ to the founder of the dynasty; Ben-Yosef (Antiguo Oriente 18, 2020, p. 45) says he used such texts only to show that archaeology ‘can no longer be used to negate their historicity’.",
    "Not yet read: the BASOR 2012 and 2016 excavation reports; Fantalkin and Finkelstein, Tel Aviv 33 (2006); A. Faust's chapter on the copper mines of Edom in The Bible's First Kings. Holders of a direct Israelite or Judahite control are still being researched.",
    "No removal of people from Timna itself is known in any period. The 1950 expulsion of Bedouin across the Egyptian border (UN S/1789, S/1797) concerned the El Auja area in the western Negev, not the ʿArava."],
   alt:"Mainstream today: the industry was run by local people of the ʿArava after Egypt left. Whether to call their polity Edom (Ben-Yosef, Levy), a desert polity centred on Tel Masos (Finkelstein, Naʾaman), or something tied to Israel's early kings is the open question."},
  {site:"valley", status:"draft",
   shows:"Charcoal from furnaces at Beʾer Ora was dated to about 640 CE. Nelson Glueck wrote down a local tale that the valley once held a seaport.", claim:"After the Iron Age the valley saw little work for long stretches. Roman-period camps are known, and copper was smelted again in the early Islamic period, especially at Beʾer Ora just to the south. Bedouin grazed the ʿArava; a local legend made Timna an ancient seaport.",
   quote:"These furnaces were C14-dated, calibrated date AD 640 (Vogel CSIR Pretoria Pta4117), the Early Islamic period",
   where:"B. Rothenberg, Arx 2–3 (1996–97), p. 33, §8, on the smelting furnaces of Beʾer Ora (Site 28). Other dates: Pta-6158, 648–672 CE; in Timna itself, Site 2, GrN-4381, 640–720 CE (Avner, pp. 145–146, table 1).",
   also:[{quote:"At Mene'iyeh, so the tale ran, was an ancient seaport",
     where:"N. Glueck, The Other Side of the Jordan (1940), p. 90: a local tradition about the valley's ruins, not evidence that the sea reached Timna. A. Musil recorded the same name and tradition in 1902 (Arabia Petraea, 1908, p. 187, as cited by E. Ben-Yosef, 2010, p. 130)."}],
   more:["Rothenberg, Arx 2–3, p. 30: ‘camping sites and temporary structures accompanied by Roman as well as Early Islamic pottery’. Large Roman copper production is not shown.", "The Aheiwat, ʿUmran and Saʿidiyin had grazing grounds in the ʿArava (University of Manchester, Wadi Arabah Project). Which tribe used Timna itself is not documented."],
   alt:""},
  {site:"valley", status:"draft",
   shows:"The soldiers' telegram from the Gulf, sent on 10 March 1949, shows that Israeli forces had passed through this part of the ʿArava.", claim:"In Operation Uvda Israeli forces crossed the southern ʿArava; on 10 March 1949 they reached the Gulf at Umm Rashrash (Eilat), and the Timna valley came under Israel.",
   quote:"מגישות חטיבת הנגב – פלמ\"ח וחטיבת גולני את מפרץ אילת למדינת ישראל.", rtl:"he",
   trans:"The Negev (Palmach) Brigade and the Golani Brigade present the Gulf of Eilat to the State of Israel", transNote:"AI translation",
   where:"Telegram from Golani's 12th battalion signal office to Southern Front, 10 March 1949, 16:00: ‘אילת (אום-רשרש). ט' באדר תש\"ט. 10 במרץ 1949’, as transcribed in the Signal Corps commemoration association's historical compilation (March 2014), p. 22. The day troops passed Timna itself is not recorded.",
   alt:""},
  {site:"valley", status:"draft",
   shows:"Two geologists date the start of mining to 1958. Israel's State Comptroller records the reopening in 1980 and the shutdown of most of the works in 1984.", claim:"The state mining company built a mine and plant from 1956. Mining began in 1958, and the plant ran from April 1959. Work stopped in April 1976, resumed on 6 October 1980, and mostly ended in February 1984.",
   quote:"המפעל חידש את פעילותו ב-6.10.80 ומרביתה הופסקה בפברואר 1984.", rtl:"he",
   trans:"The plant resumed its operations on 6 October 1980, and most of them were stopped in February 1984", transNote:"AI translation",
   where:"Israel State Comptroller, report on Timna Copper Mines Ltd. (מכרות נחושת תמנע בע\"מ), 1 July 1985, §§1–3; also ‘העבודה במפעל נפסקה באפריל 1976’ (‘work at the plant stopped in April 1976’).",
   also:[{quote:"Open pit and underground mining began in 1958.",
     where:"Y. Bartura and U. Würzburger, ‘The Timna Copper Deposit’, in Gisements stratiformes et provinces cuprifères (Liège, 1974), p. 277."}],
   more:["Beno Rothenberg's surveys of the ancient mines began in 1959.", "Later plans to mine again (Arava Mines, from about 2013) had not reached production: in 2023 the Ministry of Energy said the company held a certificate of discovery and its request for a mining right would be examined after all approvals."],
   alt:""},
  {site:"valley", status:"draft",
   shows:"A news agency reported the park's dedication in May 1984. The Tel Aviv University team dates its first dig here to February 2013.", claim:"Timna Park was founded in 1982 by the Hevel Eilot Regional Council, the Jewish National Fund and the Eilat Foreshore Development Company, and dedicated in 1984. Tel Aviv University's Central Timna Valley Project began in 2012 and first dug in February 2013.",
   quote:"On Saturday, standing with the other members of the mission, Chudnow dedicated the Timna Mines Park.",
   where:"Jewish Telegraphic Agency, ‘No Desert Mirage: Timna Mines Park Dedicated’, 31 May 1984. Founding in 1982: Israeli Institute of Archaeology, Timna (Hebrew), p. 1.",
   also:[{quote:"The first season of the Central Timna Valley Project (CTV), directed by Dr. Erez Ben-Yosef, was carried out in February 2013.",
     where:"C. Smitheram et al., ‘The Central Timna Valley Project (CTV) 2013’, poster, p. 1 (Tel Aviv University)."}],
   alt:""}
];

const SITES = [
  {id:"pillars", at:[34.95639, 29.76787], side:"right", phases:[
    ...perPeriod(-1300, -1150, {name:"Hathor shrine at the pillars", state:"active", blurb:"The Egyptian mining shrine at the foot of the sandstone pillars (Site 200).", known:"consensus", basis:"Excavated by B. Rothenberg, 1969 (see the anchor). Position: Timna Valley Database, Site 200."}),
    ...perPeriod(-1150, 2027, {name:"The pillars and the shrine (ruin)", state:"ruin", blurb:"Long called ‘King Solomon's Pillars’, a name from before the shrine was found to be Egyptian.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"slaves-hill", at:[34.95115, 29.76907], side:"left", phases:[
    ...perPeriod(-1150, -850, {name:"‘Slaves' Hill’ smelting camp", state:"active", blurb:"A walled smelting camp of the Iron Age, with heaps of slag (Site 34). The name comes from N. Glueck (1940), who took it for a prison camp.", known:"consensus", basis:"Radiocarbon dates, Ben-Yosef et al. 2019 (see the anchor). Position: Timna Valley Database, Site 034."}),
    ...perPeriod(-850, 2027, {name:"‘Slaves' Hill’ (ruin)", state:"ruin", blurb:"The smelting camp and its slag heaps.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"site30", at:[34.94792, 29.77099], side:"left", phases:[
    ...perPeriod(-1150, -850, {name:"Site 30 smelting camp", state:"active", blurb:"A walled smelting camp, about 380 m north-west of ‘Slaves' Hill’, worked from the 11th century BCE.", known:"consensus", basis:"Radiocarbon dates, Ben-Yosef et al. 2012 and 2019. Position: Timna Valley Database, Site 030."}),
    ...perPeriod(-850, 2027, {name:"Site 30 (ruin)", state:"ruin", blurb:"The walled smelting camp and its slag.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"valley", at:[34.9450, 29.7980], side:"right", phases:[
    ...perPeriod(-4500, -1300, {name:"Early mines", state:"active", blurb:"Shafts and smelting sites across the valley. Area only.", known:"consensus", basis:"B. Rothenberg's surveys (to cite)."}),
    ...perPeriod(-850, 1958, {name:"Timna valley", state:"active", blurb:"The valley between the ancient mines and the modern one. Area only."}),
    ...perPeriod(1958, 1984, {name:"Timna copper mine", state:"active", blurb:"The modern mine and its works (1958–1976, 1980–1984). Position approximate."}),
    ...perPeriod(1984, 2027, {name:"Timna Park", state:"active", blurb:"The park around the ancient mines (founded 1982)."})
  ]}
];

const CITY_NAMES = [
  {from:-4500, to:2027, name:"Timna"}
];

const EXTENTS = [];

const NAMES = [
  {form:"תמנע Timnaʿ", lang:"Biblical Hebrew (a chief of Edom)", when:"Iron Age texts", anchor:"Genesis 36:40: ‘אַלּוּף תִּמְנָע אַלּוּף עַלְוָה, אַלּוּף יְתֵת’ (‘Chief Timna, Chief Alvah, Chief Jetheth’), among the chiefs of Esau (Edom, 36:43). In 36:12 Timna is the concubine of Eliphaz. The valley's Hebrew name was given about 1950 by Israel's Negev names committee (the decision itself not yet read)."},
  {form:"Wadi Mene'iyeh (Arabic script to check)", lang:"Arabic", when:"Ottoman to 1950", anchor:"‘al-Meneijje’ (A. Musil, 1902); ‘Mene'iyeh’ (N. Glueck, The Other Side of the Jordan, 1940, p. 90). The Arabic spelling and the British survey map's label not yet seen."}
];
const NAME_MORE = ["The Hebrew name Timna was given about 1950, when Israel's names committee renamed the Negev (the Hebrew 1:250,000 map of the Negev was printed in August 1950: M. Azaryahu and A. Golan, pp. 186–187). Whether it meant the chief (Gen 36:40) or Eliphaz's concubine (Gen 36:12) is not known; Kibbutz Elifaz stands at the park's entrance. The ancient name of the mines is not known."];
const NAME_ALT = "‘King Solomon's Mines’ and ‘Solomon's Pillars’ are modern popular names.";

ATLAS.addCity({
  id: "timna", name: "Timna", title: "Timna through time",
  tri: [{t:"תמנע", lang:"he"}, {t:"تمناع", lang:"ar"}, {t:"Timna"}],
  center: [34.9530, 29.7850], zoom: 12.2, start: 0.35,
  labelAt: [34.9530, 29.8050], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Timna · Wādī Manaʿiyya"
});
})();
