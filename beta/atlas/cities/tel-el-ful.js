// Tell el-Ful / Gibeah of Saul?: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass, city pipeline).
// A hilltop north of Jerusalem, between Shuʿfat, Beit Hanina and Pisgat Zeʾev. Hard item for Grok (brief tel-el-ful): the
// contested identification with biblical Gibeah (Albright) and its rivals, plus a check that no removal stop is missing.
// Routine stops: tel-el-ful-routine (HELD for ChatGPT). Position of the tell from OpenStreetMap; the palace placed by eye.
// 21 Dec: Grok report reports/tel-el-ful applied (Gibeah views and biblical anchors, 586 continuity, palace land dispute; no removal stop needed).
// 19 Dec: ChatGPT report reports/tel-el-ful-routine applied (8/8 routine stops; quotes as reported, to check). Where occupation is not known, the card says so (no "ruin" spans by guess).
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Iron Age fort", from:-1150, to:-900, ruler:"Not known (the time the Bible gives to Saul and David)", tint:"#d9c7a0", note:"W. F. Albright dug the hill in 1922–23 and 1933 and found a fortified building, which he took to be the fortress of King Saul at Gibeah. Its date and plan were debated by later excavators; I. Finkelstein (2011) holds that there never was a large early fort here and dates the first tower to the 7th century. The identification of the hill with Gibeah of Saul is widely held but challenged: some scholars place Gibeah elsewhere, for example at Jabaʿ (Geba). The Bible tells of a war against Gibeah (Judges 19–21) and makes it Saul's home; scholarship has no firm date for the sources of these books, and suggested dates range widely, so the stories are shown as accounts, not as proof of events here."},
  {name:"Iron Age village", from:-900, to:-586, ruler:"Kingdom of Judah (Benjamin's land)", tint:"#d9c7a0", note:"A Judahite village stands on the hill in the 7th century BCE; its jars bear the royal ‘lmlk’ stamps of Judah. Whether people lived here without a break from about 900 BCE is not known."},
  {name:"Babylonian and Persian", from:-586, to:-330, ruler:"Babylon, then Persia (province of Yehud)", tint:"#cfc6b0", note:"Pottery of the 6th century shows that people still used the hill after Jerusalem fell, perhaps only the tower. No Persian-period village has been found."},
  {name:"Hellenistic and Hasmonean", from:-330, to:-63, ruler:"Ptolemies, Seleucids, then the Hasmoneans", tint:"#c9bfd9", note:"Houses spread over the hill again in the Hellenistic period, with plastered vats and a large tower. Whether the village peaked under the Seleucids or the Hasmoneans is debated."},
  {name:"Early Roman", from:-63, to:70, ruler:"Rome, Herod and his heirs, Roman governors", tint:"#c5b1d8", note:"A village on the hill. Josephus says that Titus camped at a place called Gabath Saul, ‘the hill of Saul’, near Jerusalem in 70 CE; whether that place is this hill is part of the identification debate."},
  {name:"No known town", from:70, to:1948, ruler:"Rome, Byzantium, the caliphates, Crusaders, Ayyubids, Mamluks, Ottomans, then the British Mandate", tint:"#cdb8a2", note:"No town is known on the hill after 70 CE; the slopes were quarried and used for burials. In 1838 and 1874 travellers and surveyors found a ruined tower on the summit. It lies between the lands of Shuʿfat and Beit Hanina (which village's land, exactly, is not yet established). The Arabic name Tell el-Ful means ‘hill of beans’. Whether anyone lived on the summit in these centuries is to research."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed in 1950; contested)", tint:"#c8b9a8", note:"P. Lapp excavates in 1964. In the mid-1960s (1965 or 1966; sources differ) King Hussein begins a palace on the summit; it is still unfinished when Israel takes the hill in June 1967."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (inside the Jerusalem municipal boundary drawn in 1967; contested)", tint:"#c9c0d8", note:"Israel takes the area in 1967 and places it inside the enlarged Jerusalem municipality, a step most states do not recognise. The neighbourhood of Pisgat Zeʾev is built beside it (approved 1980, first residents 1985); Shuʿfat and Beit Hanina surround the hill. The unfinished palace still stands. The terms used for this rule are contested."}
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
  {site:"tell", status:"draft",
   shows:"The excavator describes finds from the foundation trench of the early tower. The Bible speaks of Gibeah as a town by the road north of Jerusalem and as Saul's home; whether this is that hill is what scholars debate.", claim:"People lived on the hill in the early Iron Age. A tower here was taken by its excavators as part of a fortress of Saul's time; its date and the size of the fort are disputed.",
   quote:"against the tower's north face and in its foundation trench",
   where:"N. L. Lapp, ‘Ful, Tell el-’, New Encyclopedia of Archaeological Excavations in the Holy Land 2 (1993), p. 447, on Iron I pottery from the north-west trench. She notes that the 1964 dig could neither confirm nor disprove two successive early fortresses.",
   more:["W. F. Albright (AASOR 4, 1924, pp. 7–9): Fortress I late 13th–12th century, burned (he tied the fire to Judges 20); Fortress II c. 1030 into the 10th century, about 52 × 35 m. L. A. Sinclair (AASOR 34–35, 1960): I 1020–1000, II 1000–990. The 1964 team: Period II 1025–950, one larger enclosure (J. A. Graham, AASOR 45, 1981).", "I. Finkelstein, ‘Tell el-Ful Revisited’, PEQ 143 (2011), p. 110: ‘there never was a large Iron I fortress at Tell el-Ful’; a modest settlement c. 1100–900, abandoned (not destroyed) for about 250 years; the first tower in the 7th century.", "Who holds Tell el-Ful = Gibeah: E. G. Gross (1843), followed by E. Robinson (Bibliotheca Sacra 1844, p. 598; Biblical Researches, 2nd ed., 1856, I, pp. 577–579; in 1841 he had placed Gibeah at Jabaʿ); W. F. Albright (AASOR 4, 1924, pp. 28–43, from Judges 19, Isaiah 10:28–32, Josephus and his dig); P. W. Lapp (Biblical Archaeologist 28, 1965) and N. L. Lapp (AASOR 45, 1981; NEAEHL 1993), wording not yet seen.", "Who places Gibeah elsewhere: J. M. Miller (‘Geba/Gibeah of Benjamin’, Vetus Testamentum 25, 1975, pp. 145–166) and P. M. Arnold (Gibeah, JSOTSup 79, 1990), both at Jabaʿ (Geba), cited through Finkelstein 2011 (pp. 108, 115); Finkelstein himself (p. 115) calls the identification with Gibeah of Saul ‘highly questionable, probably impossible’ and suggests Tell el-Ful may be Pharathon (1 Maccabees 9:50) and Perath/Parah."],
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with Judges 19:14 on Sefaria, 28 Dec 2026.", "quote": "וַיַּעַבְרוּ וַיֵּלֵכוּ וַתָּבֹא לָהֶם הַשֶּׁמֶשׁ אֵצֶל הַגִּבְעָה אֲשֶׁר לְבִנְיָמִן", "rtl": "he", "trans": "So they traveled on, and the sun set when they were near Gibeah of Benjamin.", "transNote": "NJPS (1985)", "where": "Judges 19:14 (verse 13 pairs Gibeah with Ramah, on the road north from Jerusalem).", "role": "bible"}, {checked:"28 Dec 2026", state:"The Hebrew compared with 1 Samuel 10:26 on Sefaria, 28 Dec 2026.", "quote": "וְגַם־שָׁאוּל הָלַךְ לְבֵיתוֹ גִּבְעָתָה", "rtl": "he", "trans": "Saul also went home to Gibeah.", "transNote": "NJPS (1985)", "where": "1 Samuel 10:26.", "role": "bible"}, {checked:"28 Dec 2026", state:"The Hebrew compared with Isaiah 10:29 on Sefaria, 28 Dec 2026.", "quote": "גֶּבַע מָלוֹן לָנוּ חָרְדָה הָרָמָה גִּבְעַת שָׁאוּל נָסָה", "rtl": "he", "trans": "“Geba is to be our night quarters!” Ramah was alarmed; Gibeah of Saul took to flight.", "transNote": "NJPS (1985)", "where": "Isaiah 10:29. The verse names Geba and Gibeah of Saul as two places; scholars who place Gibeah at Jabaʿ (Geba) read it as poetry using two names for one town.", "role": "bible"}],
   alt:"The original reports of Albright and P. Lapp are cited here through Lapp 1993 and Finkelstein 2011; their own wording is not yet seen."},
  {site:"tell", status:"draft",
   shows:"The excavator's report shows a wall of the 7th-century village and counts the royal stamps on its jar handles.", claim:"A Judahite village stood on the hill in the 7th century BCE. Its jars carry the royal stamps of Judah's administration.",
   quote:"Part of the western casemate wall.",
   where:"Photo caption in N. L. Lapp, NEAEHL 2 (1993), p. 446. Stamped handles: fourteen ‘lmlk’ (‘belonging to the king’), five concentric and four rosette impressions across the three campaigns (Finkelstein 2011, p. 111).",
   more:["Lapp (1993, pp. 446–448) links a rebuilding with Josiah. Finkelstein (2011, pp. 107–112) starts the village in the first half of the 7th century after a long gap, reads the ‘casemate’ rooms as houses, and suggests an Assyrian watchtower."],
   alt:"The meaning of the wall is contested; continuous occupation from 900 BCE and a fire in 586 are not proved."},
  {site:"tell", status:"draft",
   shows:"Two archaeologists, Lapp and Lipschits, both read the pottery as showing that people stayed on after Jerusalem fell.", claim:"People still used the hill in the 6th century BCE, after Jerusalem fell; how many, and for how long, is uncertain. No Persian-period village has been found.",
   quote:"Occupation did continue",
   where:"N. L. Lapp, NEAEHL 2 (1993), p. 447 (her Period IIIB, c. 587–538), from pottery found mostly in a cistern (AASOR 45, 1981, pls. 61, 65).",
   also:[{"quote": "At most of the excavated sites in the Benjaminite region, such as Tell en-Nasbeh (Mizpah), Beitin (Bethel), Tell el-Full (Gibeah), and probably also El-Jib (Gibeon), the settlement evidently continued to exist, and perhaps even to flourish, until the end of the sixth century B.C.", "where": "O. Lipschits, ‘Judah, Jerusalem and the Temple (586–539 B.C.)’, Transeuphratène 22 (2001), pp. 129–142; quoted from the author's PDF, p. 5. No sign of a Babylonian destruction has been found on the hill."}],
   more:["I. Finkelstein (2011, p. 112): no evidence of destruction by fire (citing N. Lapp 1981, p. 39); the area was not devastated by the Babylonians (citing Lipschits 2005, pp. 237–249)."],
   alt:"Finkelstein (2011, pp. 113–114) allows only limited activity, perhaps a Babylonian lookout; he dates the single yhd stamp to the 2nd century BCE and leaves c. 500–250 BCE blank."},
  {site:"tell", status:"draft",
   shows:"The report describes a double vat, one of the installations in the houses of this time.", claim:"In the Hellenistic period houses spread over the hill, reusing older rooms, with plastered vats and a large tower above them.",
   quote:"double vat installation",
   where:"N. L. Lapp, NEAEHL 2 (1993), pp. 447–448, on the 1964 finds in the south-west of the hill.",
   more:["Lapp: Periods IVA 175–135, IVB 135–100 (the peak), IVC 100–63 BCE. Finkelstein (2011, pp. 113–116): the peak is in the later 3rd and earlier 2nd centuries (Ptolemaic and Seleucid coins outnumber later ones); a tower about 23 × 22 m.", "Albright (1924, p. 54) linked the tower to Judas Maccabaeus; Finkelstein, tentatively, to Bacchides' fort of Pharathon (1 Maccabees 9:50)."],
   alt:""},
  {site:"tell", status:"draft",
   shows:"Josephus says that Titus camped near a village called ‘Saul's hill’, about thirty furlongs from Jerusalem. The distance is one reason for looking for it here.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", claim:"About 70 CE a small settlement stood on the hill. Josephus says Titus camped near a village called Gabath Saul, ‘Saul's hill’, on his way to Jerusalem; whether that village was this hill is disputed.",
   quote:"πρός τινι κώμῃ Γαβὰθ Σαοὺλ λεγομένῃ, σημαίνει δὲ τοῦτο λόφον Σαούλου",
   trans:"close to a village named Gabath Saul, which means ‘Saul's hill’, at a distance of about thirty furlongs from Jerusalem",
   where:"Josephus, Jewish War 5.51 (5.2.1); English: H. St. J. Thackeray, Loeb Classical Library 210, pp. 215, 217.",
   more:["Lapp (1993, pp. 445–448), Period V: few Roman sherds, but floors that suggest more than a camp, perhaps for months or a few years.", "On the southern slope: a coin of Agrippa I, 41/42 CE (Y. Billig, Hadashot Arkheologiyot 120, 2008), and seven bronzes of 67–68 CE (Oxford CHRE 7601)."],
   alt:"I. Finkelstein (2011, p. 115) prefers Jabaʿ (Geba) for Josephus' Gabath Saul. Josephus records only a camp near the village and Titus riding on to Jerusalem; he tells of no attack on the village and no flight from it."},
  {site:"tell", status:"draft",
   photo:{src:FP+"Air_views_of_Palestine._Various_points_of_interest_around_Jerusalem._Tell_el-Ful._Indentified_%28i.e.%2C_identified%29_as_Gibeah_of_Saul._I_Sam._10-_26_LOC_matpc.22167.jpg?width=960", find:true, caption:"Tell el-Ful from the air, 1931 (the catalogue's label identifies it as Gibeah of Saul).", credit:"Matson Collection, Library of Congress, matpc.22167; public domain in the US, via Wikimedia Commons", href:C+"Air_views_of_Palestine._Various_points_of_interest_around_Jerusalem._Tell_el-Ful._Indentified_%28i.e.%2C_identified%29_as_Gibeah_of_Saul._I_Sam._10-_26_LOC_matpc.22167.jpg"},
   shows:"The British surveyors recorded a remarkable mound, not a living village. The aerial photo of 1931 shows it bare.", claim:"After 70 CE the slopes were quarried and used for burials. In the 19th century travellers and surveyors found a ruined tower on the summit.",
   quote:"Tell el Fûl (Mt).—A remarkable mound on the watershed in a conspicuous position.",
   where:"C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs III (1883), p. 158 (visit of 14 December 1874; plan p. 159). E. Robinson, Biblical Researches II (1841), p. 317, saw the ruined tower on 15 May 1838; Ch. Warren dug here for two weeks in 1868 (Lapp 1993, p. 445).",
   more:["Roman–Byzantine burials and quarries on the slopes (R. Avner, Hadashot Arkheologiyot 120, 2008); a possibly 4th-century coin (Billig 2008).", "Village Statistics 1945 (via Hadawi 1970): Beit Hanina 15,839 dunams, Shuʿfat 5,215 dunams. Which village's land held the summit is not yet established; local tradition says a Shuʿfat family gave it (Al Jazeera, 16 Jan 2025)."],
   alt:"No dated medieval settlement on the summit has been found."},
  {site:"palace", status:"draft",
   photo:{src:FP+"RoyalPalaceHusseinTellElFulDec032022_02.jpg?width=960", find:true, caption:"The unfinished palace of King Hussein, 3 December 2022.", credit:"Hagai Agmon-Snir, CC BY-SA 4.0, via Wikimedia Commons", href:C+"RoyalPalaceHusseinTellElFulDec032022_02.jpg"},
   shows:"King Hussein's palace still stands as it was left in 1967, a concrete frame.", claim:"Before King Hussein's palace was built, Paul Lapp excavated the hill in 1964. The concrete frame went up in the mid-1960s and was still unfinished when Israel took the hill in June 1967.",
   where:"N. L. Lapp, NEAEHL 2 (1993), p. 446: six weeks of work in 1964 with J. L. Kelso. Start of building: 1965 (Israel Story, ‘King of the Hill’, 2017) or 1966 (Suzanne Dellal Centre, on Nir Evron's film); Al Jazeera (2025) dates the stop of work to 1966.",
   more:["Who owned the plot is disputed. Israel Story (2017), after asking in Beit Hanina and in land records: ‘It’s possible, as many people say (especially in Jordan) that he purchased the plot from its legal Palestinian owners. It’s also possible that he just annexed it.’ They could not verify whether owners were paid. Al Jazeera (25 December 2017) presents the palace as King Hussein's mark of Jordanian rule in East Jerusalem.", "No source found records anyone being moved off the summit for the palace; the hill was open ground in the 1931 air photo."],
   alt:"The exact building dates are disputed; no contractor's record was found. Haaretz's report (17 May 2017) is not yet read."},
  {site:"tell", status:"draft",
   shows:"The order of June 1967 enlarges the city of Jerusalem; the area it covers is set out in its schedule.", claim:"In June 1967 Israel included the area in the enlarged municipality of Jerusalem. Pisgat Zeʾev was approved in 1980 and its first residents came in 1985.",
   quote:"תחום עירית ירושלים יורחב על ידי הכללת השטח המפורט בתוספת.", rtl:"he",
   trans:"The area of the Jerusalem municipality shall be enlarged by including the territory specified in the schedule.", transNote:"AI translation (ChatGPT)",
   where:"Jerusalem (Enlargement of Municipal Area) Declaration, 1967, §1, Kovetz HaTakanot 2065, 28 June 1967, p. 2694. The section does not name the hill. Pisgat Zeʾev: Jerusalem Post (approval 3 December 1980, first residents 1985).",
   more:["UN Security Council resolution 252 (1968), paras. 2–3, on Jerusalem's status (wording to quote).", "Popular culture and memory: Nir Evron, ‘A Free Moment’ (film, 2011), shot in the palace; Israel Story, ‘King of the Hill’ (episode 32, 23 December 2017), with the Qutob family of Beit Hanina and the Israeli veteran Hagai Mann; Al Jazeera Net (16 January 2025) on Arab and Jordanian royal property in Jerusalem. Gerbrand van den Eeckhout, ‘The Levite at Gibeah’ (1640s), paints the biblical story.", "Land: for Pisgat Zeʾev (from 1980) Israel expropriated about 1,458 dunams of Beit Hanina land (plus 686 for Pisgat Amir) and 239 dunams of Shuʿfat land (ARIJ figures, via Wikipedia; to check in ARIJ's own report). No one was moved off the hill itself.", "The palace plot in each side's words: Jordan still claims it as royal property; Chaim Silberstein (Keep Jerusalem, Israel National News, 20 October 2021) holds that ‘the Jordanians say it's theirs because they confiscated 50 acres of this area’ and that the land belongs to the State of Israel. A Jordanian government statement is still being looked for."],
   alt:"The terms used for this rule are contested; municipal rule and recognised sovereignty are separate questions."}
];

const SITES = [
  {id:"tell", at:[35.2312, 31.8235], side:"left", phases:[
    ...perPeriod(-1150, -900, {name:"Tell el-Ful — Gibeah? (Iron Age fort; contested)", state:"active", blurb:"Albright's fortified building on the summit.", known:"consensus", basis:"Albright's excavations (AASOR 4, 1924; to cite) and later re-studies; the identification is debated."}),
    ...perPeriod(-900, -586, {name:"Tell el-Ful (village)", state:"active", blurb:"A small Iron Age settlement.", known:"consensus", basis:"Excavation reports of Albright and Lapp (to cite)."}),
    ...perPeriod(-586, -330, {name:"Tell el-Ful", state:"active", blurb:"People still used the hill after Jerusalem fell."}),
    ...perPeriod(-330, 70, {name:"Tell el-Ful (village and fort)", state:"active", blurb:"Late Hellenistic and Early Roman settlement.", known:"consensus", basis:"Lapp's excavation report (to cite)."}),
    ...perPeriod(70, 1948, {name:"Tell el-Ful", state:"ruin", blurb:"Slopes used for quarries and burials, with a ruined tower on top."}),
    ...perPeriod(1948, 2027, {name:"Tell el-Ful (excavated hill)", state:"ruin", blurb:"The excavated summit.", basis:"General knowledge."})
  ]},
  {id:"palace", at:[35.23106, 31.82326], side:"right", phases:[
    ...perPeriod(1948, 2027, {name:"King Hussein's unfinished palace", state:"ruin", blurb:"Begun in the mid-1960s on the summit itself, left unfinished after June 1967.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-1150, to:70, name:"Tell el-Ful (Gibeah?)"},
  {from:70, to:2027, name:"Tell el-Ful"}
];

const EXTENTS = [];

const NAMES = [
  {form:"גבעת שאול Givʿat Shaʾul", lang:"Hebrew", when:"Bible (identification contested)", anchor:"1 Samuel 11:4: ‘ויבאו המלאכים גבעת שאול’ (‘the messengers came to Gibeah of Saul’); Judges 19:14: ‘הגבעה אשר לבנימן’. Whether it is this hill is debated."},
  {form:"Γαβὰθ Σαοὺλ Gabath Saoul", lang:"Greek", when:"70 CE", anchor:"Josephus, Jewish War 5.51: ‘σημαίνει δὲ τοῦτο λόφον Σαούλου’ (‘which means Saul's hill’)."},
  {form:"تل الفول Tell el-Ful", lang:"Arabic", when:"Modern", anchor:"‘Hill of the broad beans’ (Lapp 1993, p. 445). Earliest seen: the diminutive Tuleil el-Ful (Robinson, 1838, Biblical Researches II, pp. 315, 317); Tell el Fûl in the Survey of Western Palestine (1874, Memoirs III, p. 158)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tel-el-ful", name: "Tell el-Ful", title: "Tell el-Ful (Gibeah?) through time",
  tri: [{t:"תל אל-פול", lang:"he"}, {t:"تل الفول", lang:"ar"}, {t:"Tell el-Ful"}],
  center: [35.2315, 31.8235], zoom: 15.4, start: 0.1,
  labelAt: [35.2295, 31.8250], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tell el-Ful · Gibeah of Saul? · Gabath Saul?"
});
})();
