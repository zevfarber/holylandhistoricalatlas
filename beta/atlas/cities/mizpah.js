// Mizpah (of Benjamin) / Tell en-Nasbeh?: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass,
// city pipeline). Most scholars place biblical Mizpah at Tell en-Nasbeh, on the road north of Jerusalem near al-Bireh; others
// at Nebi Samwil. Hard items for Grok (brief mizpah): the identification, and the flight to Egypt after Gedaliah's murder
// (removal stop). Routine stops: mizpah-routine (HELD for ChatGPT). Tell en-Nasbeh placed approximately (no open coordinates
// found; the brief asks); Nebi Samwil from OpenStreetMap. No quotes from memory: PERIOD_ANCHORS all null.
// 21 Dec 2026: ChatGPT report reports/mizpah-routine applied (8 routine stops; quotes to check). Flight to Egypt waits for brief mizpah.
(function(){

const STOPS = [
  {name:"Iron Age village", from:-1150, to:-950, ruler:"Not known", tint:"#d9c7a0", note:"A village stands on the hill of Tell en-Nasbeh. In the Bible, Mizpah of Benjamin is where Israel gathers and where Samuel judges; those stories were written later. Scholarship has no firm date for the sources of this book, and suggested dates range widely."},
  {name:"Border fortress of Judah", from:-950, to:-586, ruler:"The kingdom of Judah", tint:"#cba3b3", note:"The town is ringed with a massive wall on the border between Judah and Israel. The Book of Kings says King Asa of Judah fortified Mizpah (1 Kings 15:22)."},
  {name:"Gedaliah's Mizpah", from:-586, to:-582, ruler:"Babylon (Gedaliah, governor of Judah)", tint:"#cfc6b0", note:"After Babylon destroys Jerusalem, the Book of Jeremiah says Gedaliah son of Ahikam governs the people left in Judah from Mizpah. At Tell en-Nasbeh the town is not destroyed; new buildings show it in use in the 6th century BCE."},
  {name:"Flight to Egypt", from:-582, to:-581, ruler:"Babylon", tint:"#d6c2a0", note:"The Book of Jeremiah says Ishmael son of Nethaniah murders Gedaliah at Mizpah, and the people left in Judah, fearing Babylon's revenge, flee to Egypt, taking Jeremiah with them (Jeremiah 41–43). The year is not given; 582 BCE is one common estimate. What happened at the site itself is to anchor."},
  {name:"Persian", from:-581, to:-330, ruler:"Babylon, then Persia (province of Yehud)", tint:"#cfc6b0", note:"The Book of Nehemiah names Mizpah as the seat of a district of Yehud. The town on Tell en-Nasbeh goes on into the Persian period. Jar handles stamped mṣh or mṣp, read by many as ‘Mizpah’, come from the site (to anchor)."},
  {name:"Smaller settlement, then ruin", from:-330, to:1917, ruler:"The Hellenistic kingdoms, the Hasmoneans, Rome, Byzantium, the caliphates, Crusaders, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The larger town on Tell en-Nasbeh ends in the late 4th or 3rd century BCE; a smaller settlement lives on the mound in Hellenistic and Roman times, and Byzantine remains lie nearby. When the Maccabees gather at Mizpah ‘opposite Jerusalem’ (1 Maccabees 3:46), which hill is meant is part of the debate. No later town on the mound is known."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"W. F. Badè of the Pacific School of Religion digs Tell en-Nasbeh in five seasons, 1926–1935."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed 1950; contested)", tint:"#c8b9a8", note:"The tell lies on the road from Jerusalem to Ramallah, south of al-Bireh."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. The terms used for this rule are contested."}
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
  {"site": "nasbeh", "status": "draft", "claim": "A small village stood on the hill in the early Iron Age; some of its pottery was decorated in the Philistine tradition. Who ruled it is not known.", "quote": "47 Philistine sherds plus about a dozen more which might be Philistine", "where": "C. C. McCown, Tell en-Naṣbeh I: Archaeological and Historical Results (1947), p. 180, §4; on p. 54 he calls the community ‘only a country village’ and dates the Philistine pottery to 1150–1000 BCE.", "more": ["J. R. Zorn, ‘Tell en-Naṣbeh’, Oxford Encyclopedia of the Bible and Archaeology, pp. 400, 403–405: Stratum 4, 12th to early 10th century; later walls cut earlier silos; some Philistine-style pottery was made locally. A pottery style does not tell who the people were."], "alt": "Quotes as reported by ChatGPT, not yet checked against the page."},
  {"site": "nasbeh", "status": "draft", "role": "bible", "claim": "A massive wall ringed the town on the road north of Jerusalem. The Book of Kings credits King Asa of Judah with building at Mizpah; the great wall may belong to his reign.", "quote": "וַיִּבֶן בָּם הַמֶּלֶךְ אָסָא אֶת-גֶּבַע בִּנְיָמִן וְאֶת-הַמִּצְפָּה", "rtl": "he", "trans": "With them King Asa built Geba of Benjamin and Mizpah.", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "1 Kings 15:22. The verse names the two places; it says nothing about a particular wall or gate.", "more": ["McCown (1947), pp. 189–191, 195 (fig. 47): two walls; the gate on the east side between overlapping stretches of wall; on p. 58 he leaves the date open.", "Zorn (pp. 400–401, 405; BASOR 307, 1997, pp. 53–66): an early ring of houses (3C), then the offset wall (3B), about 730 m long and 4.4 m thick on average, with an outer two-chamber and inner four-chamber gate; he favours the early 9th century and Asa. 88 royal ‘lmlk’ jar stamps in his count."], "alt": "Quotes as reported by ChatGPT, not yet checked against the page."},
  {"site": "nasbeh", "status": "draft", "role": "bible", "claim": "The Book of Jeremiah makes Mizpah the seat of Gedaliah, governor for Babylon over the people left in Judah. At Tell en-Nasbeh the town was not destroyed, and new, larger houses were built in the 6th century BCE.", "quote": "וַאֲנִי הִנְנִי יֹשֵׁב בַּמִּצְפָּה לַעֲמֹד לִפְנֵי הַכַּשְׂדִּים אֲשֶׁר יָבֹאוּ אֵלֵינוּ", "rtl": "he", "trans": "I myself will stay at Mizpah to appear before the Chaldeans who come to us.", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "Jeremiah 40:10 (Gedaliah speaking); 40:6 has Jeremiah come to Gedaliah ‘at Mizpah’.", "also": [{"quote": "ליאזניהו / עבד המלך", "rtl": "he", "trans": "Belonging to Yaʾazanyahu, servant of the king.", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "Seal from Tomb 19 at Tell en-Nasbeh (excavated 22 April 1932), with a fighting cock below: McCown (1947), pp. 118, 122, 163 n. 30, pl. 57:4–5; first published by W. F. Badè, ZAW 51 (1933), pp. 150–156. Whether he is the Jaazaniah of 2 Kings 25:23, who came to Gedaliah at Mizpah, is open; the tomb was reused."}], "more": ["Zorn (pp. 406–407; and his study of 2003, pp. 413–447): the new Stratum 2 houses are mostly free-standing four-room houses of about 133 m², twice the size of the earlier ones; the inner gate area becomes housing. No building can be tied to Gedaliah himself.", "The year of Gedaliah's murder is not given (2 Kings 25:25 gives only the month); 582 BCE rests on linking it to the deportation of Jeremiah 52:30 (D. Kahn, ‘How Long Did Gedaliah Govern before He Was Assassinated?’, 2022)."], "alt": "Quotes as reported by ChatGPT, not yet checked against the edition."},
  null,
  {"site": "nasbeh", "status": "draft", "role": "bible", "claim": "Under Babylon and then Persia (from 539 BCE) the town went on. The Book of Nehemiah names a district of Mizpah and its ruler; jar handles stamped with the name of the province, Yehud, were found on the mound.", "quote": "וַיְחַזֵּק עַל-יָדוֹ עֵזֶר בֶּן-יֵשׁוּעַ שַׂר הַמִּצְפָּה מִדָּה שֵׁנִית", "rtl": "he", "trans": "Next to him Ezer son of Jeshua, ruler of Mizpah, repaired a second section.", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "Nehemiah 3:19; 3:15 names Shallum son of Col-hozeh, ‘ruler of the district of Mizpah’, and 3:7 ‘men of Gibeon and Mizpah’.", "more": ["Stamped handles: McCown (1947), pp. 164–165, §4, n. 39, pl. 57:1–3, reads three letters Y H D (Yehud, the province). Zorn (pp. 405–407) counts 30 M(W)ŠḤ impressions, read by many as ‘Mizpah’, and 24 Yehud types, most of them 4th–3rd century."], "alt": "Quotes as reported by ChatGPT, not yet checked against the edition."},
  {"site": "nasbeh", "status": "draft", "claim": "The larger town ended in the late 4th or 3rd century BCE, for reasons not known. A smaller settlement lived on the mound in Hellenistic and Roman times; Byzantine remains are known nearby.", "quote": "καὶ συνήχθησαν καὶ ἤλθοσαν εἰς Μασσηφα κατέναντι Ιερουσαλημ, ὅτι τόπος προσευχῆς ἦν ἐν Μασσηφα τὸ πρότερον τῷ Ισραηλ.", "trans": "They gathered and went to Massepha opposite Jerusalem, because in former times there had been a place of prayer for Israel at Massepha.", "transNote": "AI translation (ChatGPT), not yet checked against the edition", "where": "1 Maccabees 3:46. The verse does not say which hill is meant.", "more": ["Zorn (pp. 400, 404, 407): the end of the larger settlement in the late 4th or 3rd century; a sparser Stratum 1 from about the start of the 2nd century BCE into Roman times, with at least two kilns; a Byzantine church and tombs off the main mound. McCown (p. 58) notes coins and pottery that fit some Maccabean-period settlement."], "alt": "No later town on the mound and no date of final abandonment are established."},
  {"site": "nasbeh", "status": "draft", "claim": "W. F. Badè of the Pacific School of Religion dug Tell en-Nasbeh in five seasons under a permit of the Mandate's Department of Antiquities, excavating about two-thirds of the mound.", "where": "Seasons 1926, 1927, 1929, 1932 and 1935: J. W. Buckham in McCown (1947), p. xxii; Zorn, p. 400; Badè Museum, ‘Excavations at Tell en-Nasbeh (1926–1935)’. A 1932 photograph of the east wall (Library of Congress, Matson Collection, matpc.15690) is to add.", "alt": ""},
  {"site": "nasbeh", "status": "draft", "claim": "From 1948 the area was under Jordan, south of al-Bireh, behind the armistice line of 1949.", "quote": "The basic purpose of the Armistice Demarcation Lines is to delineate the lines beyond which the armed forces of the respective Parties shall not move.", "where": "Israel–Jordan General Armistice Agreement, 3 April 1949, art. IV.2 (42 UNTS no. 656, p. 308). The agreement does not name the tell; it anchors the line only.", "more": ["M. R. Fischbach, ‘Ramallah’, in P. Mattar (ed.), Encyclopedia of the Palestinians, p. 413: Jordan takes over in 1948; Ramallah becomes a subdistrict centre."], "alt": "No Jordanian-period record of the site itself has been found."},
  {"site": "nasbeh", "status": "draft", "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%AA%D9%84_%D8%A7%D9%84%D9%86%D8%B5%D8%A8%D8%A9_-_%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%A7%D9%84%D8%A8%D9%8A%D8%B1%D8%A9.jpg?width=960", "caption": "Tell en-Nasbeh, al-Bireh, 4 June 2011.", "credit": "Mohammad zohdi, CC BY-SA 3.0, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:%D8%AA%D9%84_%D8%A7%D9%84%D9%86%D8%B5%D8%A8%D8%A9_-_%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%A7%D9%84%D8%A8%D9%8A%D8%B1%D8%A9.jpg"}, "claim": "Israel has held the West Bank since 1967; the Oslo agreements of 1995 hand some civil powers to the Palestinian Authority, differing by area. The excavators filled in their trenches each season and left one stretch of the great wall exposed.", "where": "Badè Museum, excavation history (paragraph beginning ‘At the close’). Interim Agreement (1995), art. XI.2–3; which Oslo area the tell lies in is not yet checked.", "more": ["Popular culture and memory: ‘Unsilencing the Archives: The Laborers of the Tell en-Nasbeh Excavations (1926–1935)’, exhibition by Melissa Cradic and Samuel Pfister, Badè Museum, 2021 (with Hamed Salem of Birzeit University at the opening), on ‘the untold stories of local laborers, landowners, and Egyptian foremen’ (Palestine Exploration Fund, 6 October 2021); the Badè Museum's centenary ‘A Century of Discovery’ (21 April 2026); the excavation film of 1926 and 1935 (G. Hedley, J. P. Collins). The Jewish fast of Gedaliah (Tzom Gedaliah) remembers his murder, which 2 Kings 25:25 places at Mizpah; it does not depend on which hill Mizpah was. Ottmar Elliger, ‘Samuel at Mizpah’ (print, c. 1700)."], "alt": "The terms used for this rule are contested."}
];

const SITES = [
  {id:"nasbeh", at:[35.2160, 31.8870], side:"left", phases:[
    ...perPeriod(-1150, -950, {name:"Tell en-Nasbeh (village)", state:"active", blurb:"Iron Age I village. Position approximate.", known:"consensus", basis:"Badè's excavations (McCown 1947; to cite)."}),
    ...perPeriod(-950, -330, {name:"Tell en-Nasbeh — Mizpah?", state:"active", see:[{city:"mizpah", site:"samwil", label:"Nebi Samwil — Mizpah?"}], seeHead:"Other candidates for Mizpah", blurb:"The walled town most scholars identify as Mizpah of Benjamin. Position approximate.", known:"consensus", basis:"McCown and Wampler 1947; J. Zorn (full citation to come). The identification is debated."}),
    ...perPeriod(-330, 2027, {name:"Tell en-Nasbeh (small settlement, then ruin)", state:"ruin", blurb:"A smaller settlement in Hellenistic and Roman times, then the mound; excavated 1926–1935. Position approximate.", known:"consensus", basis:"Zorn, Oxford Encyclopedia of the Bible and Archaeology, pp. 400, 404, 407."})
  ]},
  {id:"samwil", at:[35.1841, 31.8338], side:"right", phases:[
    ...perPeriod(-950, -330, {name:"Nebi Samwil — Mizpah?", state:"ruin", see:[{city:"mizpah", site:"nasbeh", label:"Tell en-Nasbeh — Mizpah? (most scholars)"}], seeHead:"Other candidates for Mizpah", blurb:"The hill north-west of Jerusalem that some scholars identify as Mizpah; contested.", known:"consensus", basis:"Who holds which view is still being researched."})
  ]}
];

const CITY_NAMES = [
  {from:-1150, to:-330, name:"Mizpah?"},
  {from:-330, to:2027, name:"Tell en-Nasbeh"}
];

const EXTENTS = [];

const NAMES = [
  {form:"מִצְפָּה Mitspah", lang:"Hebrew", when:"Bible", anchor:"1 Kings 15:22; Jeremiah 40–41 (to quote)."},
  {form:"mṣh", lang:"Hebrew (stamp)", when:"6th–5th c. BCE", anchor:"Stamped jar handles from Tell en-Nasbeh (to quote)."},
  {form:"تل النصبة Tell en-Nasbeh", lang:"Arabic", when:"Modern", anchor:"Survey of Western Palestine or Mandate maps (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "mizpah", name: "Mizpah", title: "Mizpah (Tell en-Nasbeh?) through time",
  tri: [{t:"מצפה", lang:"he"}, {t:"تل النصبة", lang:"ar"}, {t:"Mizpah"}],
  center: [35.2000, 31.8600], zoom: 12.6, start: 0.1, mapAt: [35.2160, 31.8870],
  labelAt: [35.2180, 31.8920], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Mizpah · Tell en-Nasbeh"
});
})();
