// Sepphoris / Tzippori / Ṣaffūriyya: Galilee's capital in Roman times, seat of Rabbi Judah ha-Nasi, a Crusader tower, a large Arab
// village emptied in 1948, and today a national park and a moshav. Started 12 Dec 2026 (first lean pass, automatic pipeline).
// Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it.
// First pass: consensus / general-knowledge labels, no anchors yet. Anchors come from Grok's report (brief: holylandatlas-research/
// briefs/sepphoris.md). Never fill quotes in from memory.
// The emptying of Ṣaffūriyya in 1948 gets its own stop (Zev, 10 Dec), shown only as a bare frame until each side's account is
// anchored; no unanchored or one-sided claim (Zev, 11 Dec).
(function(){

const STOPS = [
  {name:"Hasmonean town", from:-100, to:-4, ruler:"The Hasmoneans, then Rome (63 BCE) and Herod", tint:"#b7c8c0", note:"A fortified Jewish town stands on the hill. The Roman governor Gabinius makes it the seat of a council for Galilee; Herod takes it in his war for the throne."},
  {name:"4 BCE", from:-4, to:-3, exact:true, ruler:"Rome (the governor of Syria, Varus)", tint:"#d6c2a0", note:"After a revolt at Herod's death, the Roman governor Varus burns the town and sells its people as slaves, as Josephus tells."},
  {name:"Antipas' capital", from:-3, to:70, ruler:"Herod Antipas, then Rome", tint:"#c5b1d8", note:"Herod Antipas rebuilds it as his capital, 'the ornament of all Galilee'. In the revolt of 66 the city sides with Rome."},
  {name:"Roman city", from:70, to:363, ruler:"Rome", tint:"#c5b1d8", note:"Renamed Diocaesarea, the city has a theatre, colonnaded streets and rich mosaics. Rabbinic tradition places Rabbi Judah ha-Nasi, who edited the Mishnah about 200 CE, here in his last years. An earthquake strikes in 363."},
  {name:"Byzantine", from:363, to:640, ruler:"The Eastern Roman Empire", tint:"#c5b1d8", note:"The city is rebuilt; Jews and Christians live side by side, with a synagogue with a zodiac mosaic and churches with a bishop."},
  {name:"Early Islamic and Crusader", from:640, to:1187, ruler:"The caliphates, then the Kingdom of Jerusalem (from 1099)", tint:"#d4c5a0", note:"The town shrinks to the village of Ṣaffūriyya. The Crusaders build a tower on the hill; in 1187 their army gathers at the springs of Sepphoris before the battle of Hattin."},
  {name:"Village", from:1187, to:1917, ruler:"The Ayyubids, the Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"Ṣaffūriyya is a farming village around the hill. In the 18th century the Galilee ruler Ẓāhir al-ʿUmar rebuilds the tower on the summit."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Ṣaffūriyya is one of the largest villages in Galilee, with a school and wide olive groves."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In July 1948 Israeli forces take Ṣaffūriyya; most of its people flee, and a few hundred stay until January 1949. How and why this happened is told differently; each side's account is on the card, in its own words."},
  {name:"January 1949", from:1949, to:1950, exact:true, ruler:"Israel (military government)", tint:"#d6c2a0", note:"The people who stayed in Ṣaffūriyya after July 1948 are ordered out in January 1949, and the village is demolished. Each side tells it in its own words on the card."},
  {name:"Israel", from:1950, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The moshav of Tzippori is founded on the village's land in 1949. The ancient city is excavated and becomes a national park. Many families from Ṣaffūriyya live in Nazareth."}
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
  null,
  {"site": "acropolis", "status": "draft", shows:"Josephus tells in two books that a Roman force burned Sepphoris and sold its people as slaves. The two disagree on who led it.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", "claim": "After the revolt at Herod's death in 4 BCE, a force sent by the Roman governor Varus took Sepphoris, burnt it and sold its people into slavery.", "quote": "ἐπεὶ δʼ εἰς τὴν Πτολεμαΐδα τό τε ἄλλο συμμαχικὸν πλῆθος αὐτῷ παρῆν καὶ κατὰ τὸ πρὸς Ἡρώδην ἔχθος Ἀρέτας ὁ Ἄραψ οὐκ ὀλίγην ἄγων δύναμιν ἱππικήν τε καὶ πεζικήν, μέρος τῆς στρατιᾶς εὐθέως ἔπεμπεν εἰς τὴν Γαλιλαίαν γειτνιῶσαν τῇ Πτολεμαΐδι καὶ Γάιον ἡγεμόνα τῶν αὐτοῦ φίλων, ὃς τούς τε ὑπαντιάσαντας τρέπεται καὶ Σέπφωριν πόλιν ἑλὼν αὐτὴν μὲν ἐμπίπρησι, τοὺς δʼ ἐνοικοῦντας ἀνδραποδίζεται.", "rtl": "", "trans": "When the other contingent of allies had joined him at Ptolemais, as well as Aretas the Arab who, in memory of his hatred of Herod, brought a considerable body of cavalry and infantry, Varus at once sent a detachment of his army into the region of Galilee adjoining Ptolemais, under the command of his friend Gaius; the latter routed all who opposed him, captured and burnt the city of Sepphoris and reduced its inhabitants to slavery.", "transNote": "H. St. J. Thackeray's Loeb translation (1927)", "where": "Josephus, Jewish War 2.68, Loeb Josephus II (LCL 203), pp. 348–349 (written c. 75 CE).", "also": [{checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Antiquities, 28 Dec 2026.", "quote": "σταθείσης δʼ ἐν Πτολεμαΐδι πάσης ἤδη τῆς δυνάμεως μέρος τι ταύτης τῷ υἱῷ παραδοὺς καὶ ἑνὶ τῶν αὐτοῦ φίλων Γαλιλαίους ἐξέπεμπεν πολεμεῖν, οἳ ὑπὲρ τῆς Πτολεμαΐδος ἐχόμενοι κατοικοῦσιν. ὃς ἐμβαλὼν τούς τε ἀντικαταστάντας εἰς μάχην τρέπεται καὶ Σέπφωριν ἑλὼν τοὺς μὲν οἰκήτορας ἠνδραποδίσατο, τὴν δὲ πόλιν ἐνέπρησεν.", "rtl": "", "trans": "and when he had now collected all his forces together, he committed part of them to his son, and to a friend of his, and sent them upon an expedition into Galilee, which lies in the neighborhood of Ptolemais; who made an attack upon the enemy, and put them to flight, and took Sepphoris, and made its inhabitants slaves, and burnt the city.", "transNote": "W. Whiston's translation", "where": "Josephus, Antiquities 17.288–289 (Greek ed. Niese). Here the force is led by Varus' son and a friend; in the War, by his friend Gaius."}], "more": ["Josephus is the only written source. How complete the destruction was is debated: the excavators (E. M. and C. L. Meyers, E. Netzer, Z. Weiss) and historians (M. A. Chancey, R. A. Horsley, J. L. Reed) note that no site-wide burn layer of 4 BCE has been found and that Antipas rebuilt quickly (pages to add)."], "alt": ""},
  {"site": "acropolis", "status": "draft", shows:"Josephus calls Sepphoris the ornament of all Galilee once Antipas had walled it.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Antiquities, 28 Dec 2026.", "claim": "Herod Antipas walled Sepphoris and made it ‘the ornament of all Galilee’, calling it Autocratoris.", "quote": "καὶ Ἡρώδης Σέπφωριν τειχίσας πρόσχημα τοῦ Γαλιλαίου παντὸς ἠγόρευεν αὐτὴν Αὐτοκρατορίδα·", "rtl": "", "trans": "And Herod [Antipas] fortified Sepphoris to be the ornament of all Galilee and called it Autocratoris.", "transNote": "AI translation (Grok)", "where": "Josephus, Antiquities 18.27 (Greek ed. Niese, via Perseus).", "more": [], "alt": ""},
  null,
  null,
  null,
  null,
  {"site": "village", "status": "draft", shows:"In 1945 Ṣaffūriyya had 4,330 people, all but ten of them Muslim.", "claim": "In 1945 the Mandate government counted 4,330 people in Ṣaffūriyya (4,320 Muslims, 10 Christians), with 55,378 dunums of land.", "quote": "Saffûriya: Moslems 4,320; Christians 10; Total 4,330; land total 55,378 dunums", "rtl": "", "trans": "", "where": "Government of Palestine, Village Statistics 1945, p. 8, Nazareth Sub-District, no. 38. Table entries as printed, set out in one line. Public domain; copy on Wikimedia Commons.", "more": [], "alt": ""},
  {"site": "village", "status": "draft", "contested": true, shows:"Ben-Gurion's diary records the capture. Villagers and a Palestinian historian tell of aircraft bombing Ṣaffūriyya and of families running to the orchards in the night.", "claim": "On the night of 15–16 July 1948, in Operation Dekel, Israeli forces took Ṣaffūriyya after an air raid. Most of its people fled that night. Each side tells it in its own words below.", "quote": "באחת עשרה טלפן לי יגאל ... הגיעה ידיעה שצבאותינו כבשו צפורי ועילות.", "rtl": "rtl", "trans": "At eleven Yigael [Yadin] telephoned me ... word arrived that our forces captured Tzippori and Illut.", "transNote": "AI translation (Grok)", "where": "David Ben-Gurion, war diary, 16 July 1948 (Ben-Gurion Archive, online transcription). Earlier that day: Wiener's battalion's moves made people ‘begin fleeing the villages’, and ‘the order is to go to Tzippori and Illut’.", "also": [{"quote": "وقد هاجمها اليهود بمصفحاتهم، بعد ان قذفوها بقنابل طائرة من طائراتهم وما كادت الساعة تدق الواحدة بعد منتصف الليل حتى كانت القرية قد سقطت بايديهم (١٦ تموز ١٩٤٨)", "rtl": "ar", "trans": "The Jews attacked it with their armoured cars, after bombing it from one of their aircraft, and the clock had barely struck one after midnight when the village had fallen into their hands (16 July 1948)", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "ʿĀrif al-ʿĀrif, al-Nakba, vol. 3, p. 629, note 1 (scan on Palestine Remembered). A Palestinian historian, writing in the 1950s. He counts 4,320 residents, all Muslims, and about 300 defenders with ordinary rifles, short of ammunition."}, {"quote": "Three Jewish planes flew over the village and dropped barrels filled with explosives, metal fragments, nails and glass. They were very loud and disrupting... They shook the whole village, broke windows, doors, killed or wounded some of the villagers and many of the village livestock. We expected a war but not an air and tank war.", "rtl": "", "trans": "", "where": "Salih Muhammad Nassir, farmer and village militia quartermaster, interviewed at ʿAin al-Hilwa camp, 20 January 1973, in Nafez Nazzal, The Palestinian Exodus from Galilee, 1948 (IPS, 1978), p. 75 (n. 39: 11 villagers killed, 4 wounded). English as published by Nazzal; also quoted by IPS's PalQuest."}, {"quote": "We fled with everyone else to the village orchards during the night. Abu 'Ali refused to join us and chose to wait for our son 'Ali, who was fighting the Jewish invaders with the other villagers. At dawn, Abu 'Ali and our son who had been wounded joined us and together we left to Lebanon.", "rtl": "", "trans": "", "where": "Umm ʿAli al-ʿAbid, in Nazzal 1978, p. 76 (seen in an unofficial scan; to check)."}, {"quote": "ספוריה, הכפר הגדול בגליל, נכבש בלילה שבין חמישי לשישי, 15-16 ביולי 1948. ... מתוך יותר מרבבת תושבי הכפר, נותרו בו לאחר אותו לילה כ-400 נפשות בלבד, וביניהן בני משפחתי. כל השאר נסו על נפשם.", "rtl": "rtl", "trans": "Saffuriya, the largest village in the Galilee, was captured on the night between Thursday and Friday, 15–16 July 1948. ... Out of more than ten thousand inhabitants of the village, only about 400 souls remained in it after that night, among them my family. All the rest fled for their lives.", "transNote": "AI translation (Grok)", "where": "Ali al-Azhari, ‘Saffuriyeh fell twice’, Maʿariv, 15 October 1995 (a family memoir; reprinted by Matzpen). His ‘more than ten thousand’ is far above the 4,330 of 1945."}], "more": ["Israel's official war history says the village fell almost without fighting, by surprise; B. Morris says it had backed Qawuqji's Arab Liberation Army and resisted strongly (both as summarised by W. Khalidi, All That Remains, via PalQuest; pages to add).", "The Israeli heritage site Moreshet sums up: Battalion 21 entered under armoured cover and ‘did not encounter heavy resistance’; ‘most of the village's inhabitants abandoned it; the remaining inhabitants were expelled after the war, and the village was destroyed’ (later institutional text).", "Not yet seen: the Operation Dekel orders, the air-force sortie report of 15 July, the Arab Liberation Army's report of 16 July (IPS archive), UN or Red Cross records."], "alt": ""},
  {"site": "village", "status": "draft", "contested": true, shows:"A villager writes that the last people of Ṣaffūriyya were ordered out in January 1949. A military governor's certificate records one man moving to Nazareth on the 8th, and an Israeli heritage site also says that they were expelled.", "claim": "On 7 January 1949 the people who had stayed in Ṣaffūriyya, about 400 by a villager's count, were ordered out; many moved to Nazareth. The village was then demolished.", "quote": "15 נובמבר 1949 הנני מאשר בזה כי השיח עבדל מגיד אל אזהרי, היה גר בכפר צפורי בליל הכבוש 16-7-48 וב-8-1-49 עבר לגור בנצרת ולא עזבה מאז.", "rtl": "rtl", "trans": "15 November 1949 ... I hereby certify that Sheikh Abd al-Majid al-Azhari was living in the village of Tzippori on the night of the conquest, 16-7-48, and on 8-1-49 moved to live in Nazareth and has not left it since.", "transNote": "AI translation (Grok)", "where": "Certificate of the Military Governor of the Eastern Galilee and Villages of the Valley District, Nazareth, 15 November 1949 (handwritten; al-Azhari family copy, published by Matzpen; not checked against the State Archives).", "also": [{"quote": "שלטונות הכיבוש הנפיקו לנאחזים במקום תעודות זהות ישראליות, והם המשיכו להתגורר בכפר הגדול והשומם. ... כעבור כחצי שנה, ב-7 בינואר 1949, לאחר שוך הקרבות, ניתנה פקודת הגירוש. הפקודה לא השתמעה לשתי פנים: כל מי שיימצא בכפר מקץ 48 שעות מרגע מתן הפקודה, יירה.", "rtl": "rtl", "trans": "The occupation authorities issued Israeli identity cards to those who held on there, and they continued living in the large, deserted village. ... About half a year later, on 7 January 1949, after the fighting had subsided, the expulsion order was given. The order was unmistakable: anyone found in the village 48 hours after the order was issued would be shot.", "transNote": "AI translation (Grok)", "where": "Ali al-Azhari, Maʿariv, 15 October 1995. He adds that in November 1951 Israel's High Court rejected a petition of 86 Ṣaffūriyya refugees in Nazareth, the village being a closed military zone."}, {"quote": "בשלב זה רוב תושבי הכפר נטשו אותו, יתר התושבים גורש לאחר המלחמה, והכפר חרב.", "rtl": "rtl", "trans": "At this stage most of the village's inhabitants abandoned it; the remaining inhabitants were expelled after the war, and the village was destroyed.", "transNote": "AI translation (Grok)", "where": "Israeli Independence War heritage map (Moreshet), ‘Saffuriya’ (later institutional text)."}], "more": ["The January 1949 order itself (IDF Northern Command) is cited in the literature but not yet seen."], "alt": ""},
  null
];

const SITES = [
  {id:"acropolis", at:[35.2811, 32.7522], side:"left", phases:[
    ...perPeriod(-100, 640, {name:"Upper city", state:"active", blurb:"Houses, the theatre and the mansion with the Dionysus mosaic on the hilltop.", known:"consensus", basis:"Excavations (Meyers, Netzer & Weiss; to cite)."}),
    ...perPeriod(640, 1100, {name:"Hilltop (village)", state:"active", blurb:"The village of Ṣaffūriyya around the hill.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1100, 2027, {name:"Crusader tower / citadel", state:"active", blurb:"Crusader tower, rebuilt by Ẓāhir al-ʿUmar; later a school.", known:"consensus", basis:"The building itself."})
  ]},
  {id:"lower", at:[35.2815, 32.7515], side:"right", phases:[
    ...perPeriod(70, 640, {name:"Lower city", state:"active", blurb:"Colonnaded streets, the synagogue with the zodiac mosaic, a church.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(640, 2027, {name:"Lower city (ruin)", state:"ruin", blurb:"Excavated remains in the national park.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"village", at:[35.2770, 32.7550], side:"right", phases:[
    ...perPeriod(1187, 1948, {name:"Ṣaffūriyya (village)", state:"active", blurb:"The village on the hill's northern slope. Position approximate.", known:"consensus", basis:"Village Statistics 1945; Survey of Palestine map (to cite)."}),
    ...perPeriod(1948, 1950, {name:"Ṣaffūriyya (1948–49)", state:"ruin", blurb:"Emptied in July 1948 and January 1949: see those cards.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1950, 2027, {name:"Ṣaffūriyya (site)", state:"ruin", blurb:"Site of the village; little of it stands. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"springs", at:[35.2780, 32.7400], side:"left", phases:[
    ...perPeriod(1100, 1200, {name:"Springs of Sepphoris", state:"active", blurb:"Where the Crusader army gathered before Hattin, 1187. Position approximate.", known:"consensus", basis:"Crusader and Arabic chronicles (to quote)."})
  ]},
  {id:"moshav", at:[35.2785, 32.7456], side:"left", phases:[
    ...perPeriod(1949, 2027, {name:"Tzippori (moshav)", state:"active", blurb:"Founded in 1949. Position approximate.", known:"general", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:70,   name:"Sepphoris"},
  {from:70,   to:640,  name:"Sepphoris · Diocaesarea"},
  {from:640,  to:1100, name:"Ṣaffūriyya"},
  {from:1100, to:1187, name:"Le Sephorie"},
  {from:1187, to:1948, name:"Ṣaffūriyya"},
  {from:1948, to:2027, name:"Tzippori · Ṣaffūriyya"}
];

const EXTENTS = [
  {cls:"walled", from:-100, to:70,   ring:oval(35.2795, 32.7530, 0.0030, 0.0020)},
  {cls:"town",   from:70,   to:640,  ring:oval(35.2805, 32.7525, 0.0060, 0.0035)},
  {cls:"town",   from:1187, to:1948, ring:oval(35.2780, 32.7545, 0.0040, 0.0025)}
];

const NAMES = [
  {form:"Σέπφωρις Sepphōris", lang:"Greek", when:"Hasmonean–Roman", anchor:"Josephus (to quote)."},
  {form:"צִפּוֹרִי Tsippori", lang:"Hebrew (Mishnah, Talmud)", when:"Roman–Byzantine", anchor:"Mishnah and Talmud (to quote)."},
  {form:"Diocaesarea", lang:"Greek / Latin", when:"From the 2nd c. CE", anchor:"City coins (to quote)."},
  {form:"Le Sephorie", lang:"Old French", when:"Crusader", anchor:"Crusader charters (to quote)."},
  {form:"صفورية Ṣaffūriyya", lang:"Arabic", when:"From the early Islamic period", anchor:"Arabic geographers; Ottoman registers (to quote)."},
  {form:"ציפורי Tzippori", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = ["The Talmud links the name to tsippor, 'bird', because the city 'sits on top of a hill like a bird' (BT Megillah 6a; to quote)."];
const NAME_ALT = "Ṣaffūriyya keeps the old name Tsippori.";

ATLAS.addCity({
  id: "sepphoris", name: "Sepphoris", title: "Sepphoris through time",
  tri: [{t:"ציפורי", lang:"he"}, {t:"صفورية", lang:"ar"}, {t:"Sepphoris"}],
  center: [35.2780, 32.7520], zoom: 14.6, start: 0.2,
  labelAt: [35.2795, 32.7530], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Sepphoris · Tsippori · Diocaesarea · Le Sephorie · Ṣaffūriyya · Tzippori"
});
})();
