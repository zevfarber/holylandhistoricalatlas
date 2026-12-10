// Arad / Tel Arad / Tell ʿArād: city data for the shared beta atlas map. Started 10 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" have not been seen in the original edition yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
// The place moved, like Beersheba: ancient Arad is Tel Arad (an Early Bronze city below, a Judahite fortress on the hill);
// modern Arad was founded in 1962 about 8 km to the east. No town stood here in 1948, so there is no "1948" stop (no community
// is known to have been displaced from here in 1948). The Jahalin Bedouin, whose range reached Tell ʿArad, were removed
// from the Negev c. 1951–52, and Bedouin from elsewhere were moved to Tel Arad then: that is the contested "Bedouin removals" stop
// (Zev, 10 Dec: every removal of a population, Bedouin, Jewish or Arab, gets its own stop).
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Early Bronze",  from:-4000, to:-2650, ruler:"A city of its own, trading with Egypt; no ruler's name is known", tint:"#e6d3b0", note:"A village from about 4000 BCE grows into a walled city of some 10 hectares around 3000 BCE, with houses, a palace, temples and a water reservoir, on the copper trade between Sinai, the Negev and Egypt. It is abandoned about 2650 BCE."},
  {name:"No town",       from:-2650, to:-950,  ruler:"No town on the site (Canaanite city-states, then Egypt, rule the land)", tint:"#d9c9a8", note:"For some 1,700 years nothing is built here. The Bible's ‘Canaanite king of Arad’ belongs to these centuries; where his town was is debated."},
  {name:"Iron Age",      from:-950,  to:-586,  ruler:"Kingdom of Judah", tint:"#cba3b3", note:"A village on the hill becomes a royal fortress of Judah on its southern frontier, rebuilt again and again for some 250 years. Inside it stands a shrine to YHWH, and its commanders' letters are written on potsherds."},
  {name:"Persian to Roman", from:-586, to:135, ruler:"Babylon, the Persian Empire, the Hellenistic kingdoms, the Hasmoneans and Herod, then Rome", tint:"#b9c79c", note:"Forts stand on the hill one after another, keeping its military role; Aramaic ostraca of the Persian period are found in them. The last fort ends about the time of the Bar Kokhba revolt (132–135 CE)."},
  {name:"Ruin, name remembered", from:135, to:650, ruler:"Rome, then the Eastern Roman Empire (Palaestina Tertia)", tint:"#c5b1d8", note:"The hill lies in ruins, but the name is not forgotten: Eusebius knows a village of Arad in this region, and a bishop ‘of Arad’ signs church letters in the 6th century."},
  {name:"Early Islamic", from:650,   to:860,   ruler:"The Umayyad, then Abbasid caliphates", tint:"#c9d6a6", note:"The old fort on the hill is rebuilt as a fortified station and used for about two centuries; after it, nothing more is built here."},
  {name:"Ruin and grazing land", from:860, to:1917, ruler:"The caliphates, the Crusader kingdom, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"For a thousand years Tell ʿArad is a bare hill in Bedouin grazing land, used as a burial ground. The Bedouin keep its name, Arad."},
  {name:"British",       from:1917,  to:1948,  ruler:"British military rule, then the British Mandate (Beersheba district)", tint:"#d8b4b4", note:"The hill lies in the range of the Jahalin Bedouin. In 1921 a small group of Jewish Legion veterans tries to settle the area and leaves after a few months, for lack of water."},
  {name:"Israel",        from:1948,  to:1951,  ruler:"Israel (the military government of the Negev)", tint:"#c9c0d8", note:"The area falls to Israel in the 1948–49 war and comes under the military government of the Negev. The Jahalin still graze around Tell ʿArad."},
  {name:"Bedouin removals", from:1951, to:1953, ruler:"Israel (the military government of the Negev)", tint:"#d6c2a0", note:"About 1951–52 the Jahalin are removed from the Tel Arad area and cross to the West Bank, then ruled by Jordan. At the same time the military government moves Bedouin families from other parts of the Negev, mostly from around Laqiya, to Tel Arad. Israelis and Bedouin tell this differently; the primary accounts of both sides are still to quote."},
  {name:"Military rule", from:1953,  to:1962,  ruler:"Israel (the military government of the Negev)", tint:"#c9c0d8", note:"The Bedouin who remain in the Negev live in a closed zone under military rule; those moved to Tel Arad stay there. In 1959 Ben-Gurion announces a plan to settle the Bedouin in permanent towns."},
  {name:"Arad",          from:1962,  to:2026,  ruler:"Israel", tint:"#b4c6e0", note:"A new planned town, Arad, is founded in 1962 on the hills to the east; the excavations at Tel Arad begin the same year. Arad grows to some 29,000 people. Near the ancient site, Bedouin live in Tel Arad, a village the state does not recognise."}
];

// Split one long phase along the period boundaries, so a card never shows a date from another period.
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
  {site:"lower", status:"draft",
   photo:{src:FP+"Street_in_the_Early_Bronze_Age_City_of_Arad_(19474373780).jpg?width=960", caption:"A street of the Early Bronze Age city of Arad, with houses on both sides. The Iron Age fortress is on the hill behind.", credit:"Ian Scott, CC BY-SA 2.0, via Wikimedia Commons", href:C+"Street_in_the_Early_Bronze_Age_City_of_Arad_(19474373780).jpg"},
   claim:"A village was first built here about 4000 BCE. Around 3000 BCE it became a walled city of some 10 hectares, with houses of one typical plan (the ‘Arad house’), a palace, temples and a reservoir in the middle that collected rainwater. It traded with Egypt and in copper. The city was destroyed and rebuilt, and abandoned about 2650 BCE.",
   where:"The remains themselves: the lower city of Tel Arad, excavated by Ruth Amiran from 1962 (Amiran et al., Early Arad I, 1978, and II, 1996; to cite with pages).",
   also:[{photo:{src:FP+"The_Arad_House.JPG?width=960", caption:"A clay model of a house, found at Tel Arad, of the same plan as the city's houses (about 3000–2650 BCE). Israel Museum, Jerusalem.", credit:"Hanay, CC BY-SA 3.0, via Wikimedia Commons", href:C+"The_Arad_House.JPG"},
     where:"Israel Museum, Jerusalem (inventory number to check)."}],
   more:["Egyptian pottery, and a sherd with the name (serekh) of the early pharaoh Narmer, show contact with Egypt (Amiran 1974; to cite and picture).", "Dates are rounded: the Early Bronze city is dated about 3050–2650 BCE in recent radiocarbon work (Regev et al. 2012; to cite).", "Why it was abandoned (a drier climate, or the copper trade moving to the Negev highlands) is debated (Finkelstein et al. 2018; to cite)."],
   alt:""},
  {site:"lower", status:"draft",
   claim:"After about 2650 BCE no town stood at Tel Arad until the Iron Age; the excavators found no Middle or Late Bronze remains. Yet the Bible tells of a ‘Canaanite king of Arad’ who fought the Israelites on their way from the desert.",
   quote:"וַיִּשְׁמַע הַכְּנַעֲנִי מֶלֶךְ־עֲרָד יֹשֵׁב הַנֶּגֶב כִּי בָּא יִשְׂרָאֵל דֶּרֶךְ הָאֲתָרִים וַיִּלָּחֶם בְּיִשְׂרָאֵל", rtl:"he",
   trans:"When the Canaanite, king of Arad, who dwelt in the Negeb, learned that Israel was coming by the way of Atharim, he engaged Israel in battle", transNote:"Numbers 21:1; Hebrew and English (JPS 2006) from Sefaria",
   where:"Numbers 21:1 (also 33:40; Joshua 12:14 lists a king of Arad among those Joshua defeated).",
   also:[{quote:"מִדְבַּר יְהוּדָה אֲשֶׁר בְּנֶגֶב עֲרָד", rtl:"he", trans:"the wilderness of Judah … in the Negeb of Arad",
     where:"Judges 1:16 (English JPS 2006, from Sefaria): ‘the Negeb of Arad’ as the name of a region."}],
   more:["The excavators of Tel Arad (Y. Aharoni; Z. Herzog, Tel Aviv 29, 2002) found the hill empty from about 2650 BCE to the 10th century BCE.", "Pharaoh Shoshenq I (biblical Shishak, about 925 BCE) lists among the places of his campaign two named Arad, read by many as ‘Great Arad’ and ‘Arad of the house of YRḤM’ (to quote from the Karnak list with numbers)."],
   alt:"How to fit the Bible's Canaanite Arad with an empty hill: (1) ‘Arad’ was then the name of the region, not of a town (the ‘Negeb of Arad’); (2) Canaanite Arad was elsewhere, often Tel Malhata, 13 km to the southwest, where Middle Bronze fortifications were found, and the Shishak list's two Arads would be the two sites (Aharoni, among others); (3) the story reflects the Iron Age, when the fortress stood, not an earlier time. The map shows only the empty hill."},
  {site:"fort", status:"draft",
   photo:{src:FP+"%D7%9E%D7%9B%D7%AA%D7%91_18_%D7%9E%D7%A2%D7%A8%D7%93,_1.jpg?width=960", caption:"Arad ostracon 18: a letter in ink on a potsherd, about 600 BCE, found in the fortress. Its last line names ‘the house of YHWH’.", credit:"פעמי-עליון, CC BY-SA 4.0, via Wikimedia Commons", href:C+"%D7%9E%D7%9B%D7%AA%D7%91_18_%D7%9E%D7%A2%D7%A8%D7%93,_1.jpg"},
   claim:"In the Iron Age the hill became a fortress of the Kingdom of Judah on its southern frontier: first a village (10th–9th century BCE), then a walled fort, rebuilt some six times until the Babylonian conquest about 586 BCE. Over 100 Hebrew letters and lists on potsherds (ostraca) were found in it, many addressed to its commander Eliashib, and inside it stood a small shrine to YHWH.",
   quote:"אל אדני אלישב יהוה ישאל לשלמך ועת תן לשמריהו … ולקרסי תתן … ולדבר אשר צותני שלם בית יהוה הא ישב", rtl:"he",
   trans:"To my lord Eliashib: May Yahweh grant thy welfare! And (as) of now, give Shemariah half an aroura (of ground)! and to Kerosi give a quarter aroura and to the sanctuary (give) what thou didst recommend to me. As for Shallum, he shall stay at the temple of Yahweh.",
   transNote:"English of W. F. Albright, ANET (3rd ed., 1969), p. 568, his letter ‘A’ (footnote marks left out). The Hebrew as transcribed on the Commons file page, after Aharoni; to check against Aharoni, Arad Inscriptions (1981), no. 18. The signs shown as … are numerals or measures",
   where:"Arad ostracon 18, from the last Judahite fortress (about 600 BCE); Israel Museum, Jerusalem. First published by Y. Aharoni (IEJ 16, 1966; BASOR 184, 1966).",
   also:[{photo:{src:FP+"Tel_Arad_280321_01_Temple_Dvir.jpg?width=960", caption:"The inner room of the shrine in the fortress, with a standing stone (massebah) and two incense altars. These are replicas on the site; the originals are in the Israel Museum.", credit:"Oren Rozen, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Tel_Arad_280321_01_Temple_Dvir.jpg"},
     where:"The shrine (‘temple’) in the northwest corner of the fortress, excavated by Y. Aharoni in 1962–64."}],
   more:["Two ostraca of the fortress name Arad itself, which makes the identification of the Iron Age fortress secure (Aharoni, Arad Inscriptions, to cite with numbers and quote).", "Ostracon 24 orders men sent from Arad and Kinah to Ramat-negeb ‘lest Edom should come there’ (to quote).", "Residue on the two altars: frankincense on the larger one and cannabis on the smaller (Arie, Rosen and Namdar, Tel Aviv 47, 2020).", "Dates follow Herzog's revised (‘low’) chronology (Tel Aviv 29, 2002); Aharoni dated the first fortress to the time of Solomon."],
   alt:"Whose ‘house of YHWH’? Aharoni read the last line as ‘it is well; he is staying in the house of YHWH’ and took it to mean the Temple in Jerusalem; Albright (above) reads a name, Shallum; others think of the shrine at Arad itself. When the shrine went out of use is also debated: Aharoni linked it to the reforms of Hezekiah or Josiah (2 Kings 18:4, 23:8), while Herzog (2002) dates its end to the 8th century."},
  null,
  {site:"fort", status:"draft",
   claim:"After the last Roman fort, about 135 CE, the hill lay in ruins for some 500 years. The name lived on: Eusebius, writing about 300 CE, knows a village of Arad in this region, and in the 6th century a bishop of Arad, Stephen, signed church letters.",
   quote:"Arad. City of the Amorrites near the desert of Cades. There is now (shown) a village four miles from Malaatha, and twenty from Hebron. Tribe of Juda.",
   transNote:"English of C. Umhau Wolf (1971); the Greek to quote",
   where:"Eusebius of Caesarea, Onomasticon, entry Arad (ed. Klostermann 1904, p. 14; page to check). Whether his village stood on the hill or near it is not clear: the distances do not fit Tel Arad exactly.",
   more:["Stephen, bishop of Arad, signed the letter of the synod of Jerusalem against Severus of Antioch (518) and the synod of 536 (acts to cite; as given on Wikipedia).", "The wider region belonged to Palaestina Tertia (Salutaris)."],
   alt:""},
  null,
  {site:"fort", status:"draft",
   photo:{src:FP+"Tell_Arad_in_the_Survey_of_Western_Palestine_1880.25_(cropped).jpg?width=960", caption:"‘Tell Arad’ on sheet 25 of the Survey of Western Palestine map (1880), with no village or ruin marked.", credit:"Palestine Exploration Fund, public domain, via Wikimedia Commons", href:C+"Tell_Arad_in_the_Survey_of_Western_Palestine_1880.25_(cropped).jpg"},
   claim:"From the 9th century CE nothing more was built on the hill. For a thousand years it was a bare mound in the grazing land of the Bedouin, who used it to bury their dead and kept its name. The American scholar Edward Robinson saw it from a distance on 28 May 1838.",
   quote:"Here too a hill called Tell ‘Arad, which we had seen for some time in the S. S. W. seemed not more than an hour distant; a barren looking eminence rising above the country around. This marks, without much doubt, the site of the ancient city Arad … The Arabs said indeed, that there were now no ruins upon or near it, but only a cavern. We did not visit it, but the name is too decisive to admit of question.",
   where:"E. Robinson and E. Smith, Biblical Researches in Palestine, vol. 2 (1841), p. 473 (28 May 1838; read in the archive.org scan).",
   more:["The Early Islamic station was destroyed about the 9th century (Herzog 2002; to cite with page); the latest layer on the hill is a Bedouin burial ground.", "The Survey of Western Palestine map (Conder and Kitchener, 1880) marks Tell Arad on sheet 25; the Memoirs' text on it is still to quote."],
   alt:""},
  {site:"fort", status:"draft",
   claim:"Under British rule Tell ʿArad lay in the range of the Jahalin Bedouin, between the Hebron hills and the Dead Sea, in the Beersheba district. A British handbook of 1920 names it as one end of their range.",
   quote:"Jahalin. Range from Wadi el-Ghar to Tell ‘Arad and Wadi Zuweireh. According to Musil, some 50 families.",
   where:"Naval Intelligence Division, A Handbook of Syria (including Palestine) (London, 1920), p. 461 (read in the archive.org scan).",
   more:["In 1921 eleven Jewish Legion veterans tried to settle in the area, with the Mandate government's leave, and left after four months for lack of water (as given on Wikipedia; to anchor).", "The Jahalin's tribal land (dira) and grazing are described by Conder (1875) and Musil (to quote)."],
   alt:""},
  null,
  null,
  null,
  {site:"town", status:"draft",
   photo:{src:FP+"Arad_region_(997009453056905171.jpg?width=960", caption:"The Arad region in March 1962, as the new town was being prepared: a new road, a bus and a water tower.", credit:"Boris Carmi, National Library of Israel (997009453056905171), CC BY 4.0, via Wikimedia Commons", href:C+"Arad_region_(997009453056905171.jpg"},
   claim:"In 1962 Israel founded a new planned town, Arad, on the hills about 8 km east of the ancient site, named after it. The excavations at Tel Arad began the same year. Arad grew with immigrants, many from the former Soviet Union, to some 29,000 people, and became a city in 1995.",
   where:"The photograph: Boris Carmi, March 1962 (catalogued by the National Library of Israel as ‘Arad Region’; what exactly it shows is to check). The founding ceremony of 21 November 1962, with Ben-Gurion, is as given on Wikipedia (to anchor with a newspaper or a government photo).",
   also:[{photo:{src:FP+"Arad_Aerial_View.jpg?width=960", caption:"Arad from the air, 2012.", credit:"Amos Meron, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Arad_Aerial_View.jpg"},
     where:"General knowledge (the photo). Population 29,504 in 2024 (Israel's Central Bureau of Statistics, as cited; to check)."}],
   more:["The town was planned for 10,000–20,000 people by a team under Aryeh Eliav; the chief architect was Yona Pitelson (as given on Wikipedia; to anchor).", "Tel Arad is now a national park, with the lower city and the fortress partly restored.", "Tel Arad, the Bedouin village near the site, has about 1,700 people; the state does not recognise it and its homes are under demolition orders (to anchor)."],
   alt:"For Israelis Arad is a desert town of the 1960s, named after the biblical city. For the Negev Bedouin the area is part of their land: the Jahalin, removed in the early 1950s, remember Tel Arad as their home, and the Bedouin of the Tel Arad village ask to be recognised where they live. See the Bedouin removals stop."}
];

const FORT = [35.1261, 31.2808];      // the Iron Age fortress and shrine (geotagged Commons photos of the shrine)
const LOWER = [35.1232, 31.2782];     // the Early Bronze lower city (geotagged Commons photos; approximate centre)
const SITES = [
  {id:"lower", at:LOWER, side:"left", phases:[
    {from:-4000, to:-2650, name:"Arad (Early Bronze city)", state:"active", blurb:"A village from about 4000 BCE, a walled city of some 10 hectares from about 3000 BCE, abandoned about 2650 BCE."},
    ...perPeriod(-2650, 1962, {name:"Tel Arad, lower city (ruin)", state:"ruin", blurb:"The walls and houses of the Early Bronze city, under the hill of the later fortress.", basis:"The remains themselves (Amiran's excavations from 1962)."}),
    ...perPeriod(1962, 2027, {name:"Tel Arad, lower city (national park)", state:"ruin", blurb:"Excavated by Ruth Amiran from 1962; part of Tel Arad National Park.", basis:"General knowledge."})
  ]},
  {id:"fort", at:FORT, side:"right", phases:[
    ...perPeriod(-2650, -950, {name:"The hill (empty)", state:"ruin", blurb:"The highest point of the abandoned Early Bronze city; nothing built here.", known:"consensus", basis:"The excavations (Aharoni; Herzog 2002): no Middle or Late Bronze remains."}),
    {from:-950, to:-586, name:"Arad fortress (Judah)", state:"active", blurb:"A village, then a royal fortress of Judah with a shrine to YHWH."},
    {from:-586, to:135, name:"Arad (Persian, Hellenistic and Roman forts)", state:"active", blurb:"A series of forts on the hill; Aramaic ostraca of the Persian period.", known:"consensus", basis:"The excavations (Aharoni; Herzog 2002, strata V–III; to cite with pages)."},
    {from:135, to:650, name:"Tel Arad (ruin)", state:"ruin", blurb:"The ruined forts; a village named Arad was still known in the region."},
    {from:650, to:860, name:"Arad (Early Islamic fort)", state:"active", blurb:"The old fort rebuilt as a fortified station, used for about two centuries.", known:"consensus", basis:"The excavations (Herzog 2002, stratum II; to cite with page)."},
    ...perPeriod(860, 1962, {name:"Tell ʿArad (ruin)", state:"ruin", blurb:"A bare mound in Bedouin grazing land, used as a burial ground.", basis:"Robinson (1838); A Handbook of Syria (1920)."}),
    ...perPeriod(1962, 2027, {name:"Tel Arad fortress (national park)", state:"ruin", blurb:"Excavated by Yohanan Aharoni from 1962; the fortress walls and shrine are partly restored.", basis:"General knowledge."})
  ]},
  {id:"village", at:[35.1450, 31.2919], side:"right", phases:[
    ...perPeriod(1951, 1962, {name:"Tel Arad area (Bedouin moved here)", state:"active", blurb:"In 1951–52 the military government moved Bedouin families from other parts of the Negev, mostly from around Laqiya, to the Tel Arad area. Contested: see the Bedouin removals stop. Position: the village of today (en.wikipedia).", basis:"G. Algazi, Journal of Palestine Studies (2024), from Israeli military reports and Bedouin testimony; Negev Coexistence Forum (dukium.org). Primary accounts to quote."}),
    ...perPeriod(1962, 2027, {name:"Tel Arad (unrecognised Bedouin village)", state:"active", blurb:"A Bedouin village of about 1,700 people that the state does not recognise.", basis:"Negev Coexistence Forum (dukium.org); en.wikipedia (to anchor)."})
  ]},
  {id:"town", at:[35.2153, 31.2611], side:"left", phases:[
    ...perPeriod(1962, 2027, {name:"Arad", state:"active", blurb:"The Israeli town founded in 1962, a city since 1995."})
  ]}
];

const CITY_NAMES = [
  {from:-4000, to:-2650, name:"Arad"},
  {from:-2650, to:-950,  name:"(no town)"},
  {from:-950,  to:135,   name:"Arad"},
  {from:135,   to:650,   name:"Arad (ruin)"},
  {from:650,   to:860,   name:"Arad"},
  {from:860,   to:1948,  name:"Tell ʿArad (ruin)"},
  {from:1948,  to:1962,  name:"Tel Arad"},
  {from:1962,  to:2027,  name:"Arad · Tel Arad"}
];

// All outlines are rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:-3000, to:-2650, ring:oval(35.1232, 31.2782, 0.0019, 0.0015)},
  {cls:"walled", from:-950,  to:-586,  ring:oval(35.1261, 31.2808, 0.0004, 0.0003)},
  {cls:"sprawl", from:1962,  to:2027,  ring:oval(35.2050, 31.2590, 0.0180, 0.0110)}
];

const NAMES = [
  {form:"עֲרָד ʿArad", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he",
   quote:"הַכְּנַעֲנִי מֶלֶךְ־עֲרָד יֹשֵׁב הַנֶּגֶב", trans:"the Canaanite, king of Arad, who dwelt in the Negeb", where:"Numbers 21:1",
   note:"The Hebrew Bible also speaks of ‘the Negeb of Arad’ (Judges 1:16). Two ostraca from the Iron Age fortress write the name of the place itself (to quote)."},
  {form:"ʿrd (Egyptian)", lang:"Egyptian", when:"About 925 BCE",
   anchor:"Two entries named Arad in the list of Shoshenq I (Shishak) at Karnak (to quote with numbers)."},
  {form:"Αραδ Arad", lang:"Greek (Septuagint, Eusebius)", when:"From the 3rd c. BCE",
   anchor:"Eusebius' Onomasticon: ‘there is now a village four miles from Malaatha, and twenty from Hebron’ (see the Ruin, name remembered card)."},
  {form:"تل عراد Tell ʿArād", lang:"Arabic", when:"Kept by the Bedouin", rtl:"ar",
   quote:"a hill called Tell ‘Arad", trans:"Robinson's spelling of the Arabic name", where:"E. Robinson, Biblical Researches II (1841), p. 473",
   note:"The Bedouin kept the name for over a thousand years with no village on the site; this is how Robinson identified it."},
  {form:"ערד Arad", lang:"Hebrew", when:"From 1962",
   anchor:"The Israeli town's official name, taken from the ancient site (general knowledge)."}
];
const NAME_MORE = [
  "The name stayed with the hill, Tell ʿArad, though no one lived on it; the modern town took it from there and stands 8 km to the east.",
  "Some scholars think ‘Arad’ first named the whole region (‘the Negeb of Arad’); see the No town card."
];
const NAME_ALT = "The meaning of the name is not known. Arad in Syria (Arwad, Greek Arados) is a different place.";

ATLAS.addCity({
  id: "arad", name: "Arad", title: "Arad and Tel Arad through time",
  tri: [{t:"ערד", lang:"he"}, {t:"عراد", lang:"ar"}, {t:"Arad · Tel Arad"}],
  center: [35.1750, 31.2730], zoom: 12.2, start: 0.2,
  labelAt: [35.1750, 31.2960], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "ʿArad · Arad · Tell ʿArād · Tel Arad"
});
})();
