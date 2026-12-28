// Qumran / Khirbet Qumran: city data for the shared beta atlas map. Started 17 Dec 2026 (first lean pass, city pipeline).
// Hard items for Grok (brief qumran): who lived at Qumran (Essene identification vs other views, each with its holders),
// the end of the settlement c. 68 CE, and the scrolls' ownership after 1967 (contested). Routine stops: qumran-routine (HELD).
// Positions: the site from OpenStreetMap; Cave 4 and Cave 1 placed by eye (approximate).
// 19 Dec: ChatGPT report reports/qumran-routine applied (8 routine stops; quotes as reported, to check). The c. 68 CE stop
// waits for Grok (brief qumran).
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Iron Age", from:-750, to:-586, ruler:"The kingdom of Judah", tint:"#e6d3b0", note:"A walled compound stands on the marl terrace above the Dead Sea in the time of the kingdom of Judah (8th or 7th to early 6th century BCE), and ends in a fire. One jar handle bears a royal ‘lmlk’ stamp. Whether this was the Secacah or the City of Salt of Joshua 15:61–62 is debated."},
  {name:"Abandoned", from:-586, to:-100, ruler:"Babylon, Persia, the Hellenistic kingdoms, then the Hasmoneans", tint:"#cdb8a2", note:"The excavators find no settlement for almost 500 years; a few Ptolemaic and Seleucid coins show passing visits."},
  {name:"Second Temple settlement", from:-100, to:68, ruler:"The Hasmoneans, Herod, then Rome", tint:"#c5b1d8", note:"A building complex with ritual baths, cisterns, a pottery workshop and a long assembly hall is in use from about 100 BCE (the start is debated). The scrolls found in the nearby caves are tied to it by most scholars. Who lived here, and whether they were Essenes, is debated."},
  {name:"c. 68 CE", from:68, to:69, ruler:"Rome (the First Revolt)", tint:"#d8a898", note:"After the Romans take Jericho in 68 CE, the settlement is taken and probably burned, judging by coins of the revolt's second and third years. No ancient text names Qumran in the war. What happened to its people, and when and why the scrolls were put in the caves, is told differently; the card gives each view."},
  {name:"After the destruction", from:69, to:135, ruler:"Rome", tint:"#c5b1d8", note:"R. de Vaux held that a small Roman post used part of the ruins until about 73/74; Y. Magen and Y. Peleg doubt it. Coins of the Bar Kokhba revolt show that someone came here in 132–135."},
  {name:"Ruin", from:135, to:1947, ruler:"Rome, Byzantium, the caliphates, Crusaders, Ayyubids, Mamluks, Ottomans, then the British Mandate", tint:"#cdb8a2", note:"Khirbet Qumran is a ruin by the Dead Sea. In 1873 Charles Clermont-Ganneau finds fallen walls, a small stepped pool and a large cemetery. Whether anyone camped or lived here in these centuries is not known."},
  {name:"1947", from:1947, to:1948, exact:true, ruler:"The British Mandate", tint:"#d8b4b4", note:"In winter 1946–47 three Taʿamira shepherds find jars with scrolls in a cave near the ruin; Muhammad edh-Dhib climbs in and brings out three scrolls. By about March 1947 the scrolls reach dealers in Bethlehem, and then scholars."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed in 1950; contested)", tint:"#c8b9a8", note:"Roland de Vaux and Gerald Lankester Harding excavate the ruin in five seasons (1951–56). In September 1952 Taʿamira Bedouin find Cave 4, with thousands of fragments, just below the site."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (military government, Area C from 1995; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967; Qumran becomes an Israeli national park. Who owns the scrolls found here is disputed. The terms used for this rule are contested."}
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
  {site:"site", status:"draft",
   shows:"A jar handle stamped ‘belonging to the king’ ties the first settlement to the kingdom of Judah.", claim:"A Judahite compound stood here in the 8th or 7th to early 6th century BCE. One of its storage jars bore the royal stamp of the kingdom of Judah. Its ancient name is not known.",
   quote:"lmlk", trans:"belonging to the king", transNote:"the stamp's letters, as published",
   where:"Stamped jar handle KhQ 1235, found south of Locus 66 by de Vaux's team. J. E. Taylor and S. Gibson, ‘Qumran in the Iron Age’, in The Woman in the Pith Helmet (2020), pp. 189–90 and n. 14 (citing PAM 42-683 and A. Lemaire 2003, p. 353). Reading as published.",
   more:["De Vaux: a rectangular building with an open court and water installations; ash and Iron II sherds under later building (Taylor and Gibson, pp. 179–85).", "Y. Magen and Y. Peleg found a second royal impression by the eastern wall (The Qumran Excavations 1993–2004, JSP 6, 2007, pp. 26–28).", "Which town of Joshua 15:61–62? City of Salt: M. Noth (1938), followed by de Vaux. Secacah: P. Bar-Adon (1977), J. Magness (2002, pp. 24–25), H. Eshel (2009, p. 8). Middin: F.-M. Abel (1938). As reported by Taylor and Gibson, p. 201 n. 29."],
   alt:"The stamp ties the site to Judah's royal administration but does not date its founding to before or after 701 BCE."},
  {site:"site", status:"draft",
   shows:"The excavators Magen and Peleg found nothing here for almost 500 years after 586 BCE.", claim:"After the Iron Age compound burned, no one settled here for almost five centuries.",
   quote:"Following the Babylonian conquest in 586 BCE, the site was abandoned for almost 500 years.",
   where:"Y. Magen and Y. Peleg, The Qumran Excavations 1993–2004: Preliminary Report (JSP 6, Jerusalem 2007), p. 28. On the same page: Ptolemaic and Seleucid coins, and resettlement early in the 1st century BCE.",
   alt:"The ash layer does not tell 586 from other early 6th-century dates (Taylor and Gibson, p. 190)."},
  {site:"site", status:"draft",
   photo:{src:FP+"Qumran_refectoire_locus_77.jpg?width=960", find:true, caption:"The long hall (Locus 77), traditionally taken as an assembly or dining room.", credit:"Teqoah, 2007, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Qumran_refectoire_locus_77.jpg"},
   shows:"The photo shows the longest hall in the ruins. Pliny describes a community of Essenes west of the Dead Sea; whether they lived here is debated.", claim:"People built again at Qumran in the early 1st century BCE: channels, cisterns, stepped pools and a long hall. The settlement was destroyed in the revolt against Rome.",
   where:"Locus 77 (Magen and Peleg 2007, p. 27). The photo shows the room; its use is debated.",
   more:["R. de Vaux (Archaeology and the Dead Sea Scrolls, 1973, pp. 3–5, 18–19): a modest Period Ia under John Hyrcanus I, then expansion about 100 BCE under Alexander Jannaeus.", "J. Magness (The Archaeology of Qumran and the Dead Sea Scrolls, 2002, pp. 63–67): no separate Ia; the settlement begins between 100 and 50 BCE.", "Magen and Peleg (2007, pp. 28–30, 61): resettled early in the 1st century BCE, at first as a military post; destroyed in 68 CE (revolt coins of years two and three).", "Who lived here, four views. An Essene or related sectarian settlement linked to the scrolls: R. de Vaux, F. M. Cross, J. Magness (Bible and Interpretation, 2003: ‘Alternative interpretations that deny any connection between the Dead Sea Scrolls and the site of Qumran are not supported by the archaeological evidence’; she points to the near absence of fine table wares).", "A villa or manor house: Y. Hirschfeld (JNES 57, 1998; Qumran in Context, 2004) and R. Donceel and P. Donceel-Voûte (1994) (their own words not yet seen).", "A fort, then a pottery centre: Y. Magen and Y. Peleg (The Qumran Excavations 1993–2004, 2007, p. 62): ‘Qumran was part of the Hasmonean military presence along the Jordan Valley and the Dead Sea’; p. 3: eight kilns and pools of clay show ‘a large pottery manufacturing center’; p. 51: ‘no need to assume that the inhabitants were members of the Essene sect’. N. Golb (Christian Century, 1993) also held it ‘was clearly a fortress’. R. Cargill (2009): perhaps a Hasmonean fort later reoccupied by sectarians.", "Where the scrolls came from: N. Golb (1993) argues they came from Jerusalem libraries, ‘in the first century A.D. could only have been Jerusalem’."],
   also:[{"quote": "Ab occidente litora Esseni fugiunt usque qua nocent, gens sola et in toto orbe praeter ceteras mira, sine ulla femina, omni venere abdicata, sine pecunia, socia palmarum. … Infra hos Engada oppidum fuit", "rtl": "", "trans": "On the west side of the Dead Sea, but out of range of the noxious exhalations of the coast, is the solitary tribe of the Essenes, which is remarkable beyond all the other tribes in the whole world, as it has no women and has renounced all sexual desire, has no money, and has only palm-trees for company. … Lying below the Essenes was formerly the town of Engedi", "transNote": "H. Rackham (Loeb, 1942)", "where": "Pliny the Elder, Natural History 5.73 (Loeb 352, pp. 276–277). Pliny does not name Qumran; whether he means it is debated. Josephus (War 2.119–121) and Philo (Every Good Man Is Free 75–76: ‘more than four thousand’, living in villages) describe the Essenes but place none at Qumran."}],
   alt:"Which pools served for immersion is debated (Magen and Peleg, pp. 36–41)."},
  {site:"site", status:"draft",
   shows:"The excavators date the destruction to 68 CE by the coins they studied. Josephus places Vespasian's army at Jericho, a short march away, but does not mention this place.", claim:"Qumran is taken and probably burned in 68 CE, after the Romans take Jericho. No ancient text names Qumran in the war.",
   quote:"After the capture of Jericho, Qumran was taken as well, and probably also burned down. It was destroyed in 68 CE, judging by the coins of the second and third year of the Revolt that were found there.", rtl:"",
   where:"Y. Magen and Y. Peleg, The Qumran Excavations 1993–2004: Preliminary Report (Israel Antiquities Authority, 2007), p. 61; arrowheads among the finds, p. 21. R. de Vaux's report of the burnt layer (1973) is not yet seen.",
   also:[{"quote": "Ὁ δὲ Οὐεσπασιανὸς πανταχόσε περιτειχίζων τοὺς ἐν τοῖς Ἱεροσολύμοις ἔν τε τῇ Ἱεριχοῖ καὶ ἐν Ἀδίδοις ἐγείρει στρατόπεδα", "rtl": "", "trans": "Vespasian, with a view to investing Jerusalem on all sides, now established camps at Jericho and at Adida", "transNote": "H. St. J. Thackeray (Loeb, 1928)", "where": "Josephus, Jewish War 4.486 (Loeb 210, pp. 144–145). Josephus tells of Vespasian at Jericho (c. 21 June 68) and at the Dead Sea (4.449–490) but does not mention Qumran or Essenes there."}],
   more:["When and why the scrolls were put in the caves, three views. The community hid them before or during the Roman attack: R. de Vaux, F. M. Cross, J. Magness (2003: ‘the settlement at Qumran was destroyed by fire, whereas the caves were not’).", "Refugees fleeing the Romans hid them in haste: Y. Magen and Y. Peleg (2007, p. 65): ‘concealing the scrolls was not an orderly project undertaken by members of the sect, but rather a random, hasty act, probably performed at night’.", "Jerusalemites hid scrolls from the city's libraries during the revolt: N. Golb (1993).", "Whether the people of Qumran were killed or fled is not recorded. This is told as a destruction, not a removal of a people: no source records a mass flight or expulsion from the site, which held perhaps 20–30 people by Magen and Peleg's estimate (p. 63) or up to about 150–250 by others."],
   alt:""},
  {site:"site", status:"draft",
   shows:"Three coins of the Bar Kokhba revolt show that someone was here again in the 130s.", claim:"After 68 CE someone still came to the ruins: coins of the Bar Kokhba revolt (132–135) were found there. Whether a Roman post stood here first is disputed.",
   quote:"three coins from the Bar Kokhba Revolt itself",
   where:"Y. Magen and Y. Peleg, The Qumran Excavations 1993–2004 (2007), p. 61, Phase F, n. 163.",
   more:["R. de Vaux, Period III: a small Roman post until about 73/74, from arrowheads, coins, rebuilding around the tower and a changed water system (J. Murphy-O'Connor, ‘Qumran, Khirbet’, Anchor Bible Dictionary, 1992, §§5–6; de Vaux 1973, pp. 41–45)."],
   alt:"Magen and Peleg (pp. 61–62) put even the Judaea Capta coin of the Tenth Legion in the second revolt and doubt that a garrison could use the broken water system."},
  {site:"site", status:"draft",
   shows:"Clermont-Ganneau describes what a visitor saw in 1873: a few fallen walls and a small pool with steps.", claim:"In 1873 the French explorer Charles Clermont-Ganneau found only fallen walls and a small pool at Khirbet Qumran, and a great field of graves beyond them.",
   quote:"The ruins are quite insignificant in themselves: a few fallen walls of mean construction; a little birket, into which you descend by steps;",
   where:"Ch. Clermont-Ganneau, ‘Letters from M. Clermont-Ganneau’, III (Jerusalem, 5–10 October 1873), Palestine Exploration Fund Quarterly Statement 1874, p. 83 (cemetery pp. 83–84). ‘Birket’: a pool.",
   alt:"One visit shows the state of the ruin in 1873, not that no one came here in the centuries before."},
  {site:"cave1", status:"draft",
   shows:"John Trever, one of the first scholars to see the scrolls, retells how Muhammad edh-Dhib took three of them from a jar.", claim:"In winter 1946–47 three Taʿamira shepherds, Khalil Musa, Jumʿa Muhammad Khalil and Muhammad Ahmad al-Hamed (‘edh-Dhib’), found jars in a cave near Qumran; Muhammad edh-Dhib brought out three scrolls. By about March 1947 the scrolls were in Bethlehem.",
   quote:"From one of the jars he removed the cover and found in it three scrolls, two of which were covered with cloth.",
   where:"J. C. Trever, The Dead Sea Scrolls: A Personal Account (1977), appendix I, p. 192: a third-person account prepared by Anton Kiraz and J. F. Docmac from the shepherds' testimony in November 1961, English edited by Trever (pp. 191, 193). Not the shepherds' own words.",
   more:["The date: November 1946 in the prepared statement (p. 191); November or December in Trever's narrative (p. 98); possibly January or February 1947 (p. 235 n. 1). Bethlehem: probably March 1947 (pp. 99–100, 220 n. 20)."],
   alt:"The Arabic of the testimony has not been seen."},
  {site:"cave4", status:"draft",
   photo:{src:FP+"20110226_West_Bank_0578_Qumran_(5540510754).jpg?width=960", find:true, caption:"Cave 4, below the site, in 2011.", credit:"Dan Lundberg, CC BY-SA 2.0, via Wikimedia Commons", href:C+"20110226_West_Bank_0578_Qumran_(5540510754).jpg"},
   shows:"The photo shows Cave 4, where the largest number of fragments was found, just below the ruins.", claim:"In September 1952 Taʿamira Bedouin found scroll fragments in Cave 4, just below the settlement, and archaeologists cleared it later that month. Roland de Vaux dug the site in five seasons, 1951–1956, for the École Biblique, Jordan's Department of Antiquities and the Palestine Archaeological Museum.",
   where:"Seasons (J. C. Trever, 1977, appendix II, pp. 201–03): 24 Nov–12 Dec 1951; Cave 4, 22–29 Sept 1952; 9 Feb–4 Apr 1953; 15 Feb–15 Apr 1954; 2 Feb–6 Apr 1955 (Caves 7–10 found); 18 Feb–28 Mar 1956. Cave 4 is two cavities (D. Mizzi, ‘Qumran at Seventy’, p. 24).",
   more:["De Vaux's reports: Revue biblique 60 (1953), pp. 83–106; 61 (1954), pp. 206–36; 63 (1956), pp. 533–77; DJD VI (1977), pp. 3–22."],
   alt:""},
  {site:"site", status:"draft",
   photo:{src:FP+"Qumran_National_Park,_Israel_(53722211982).jpg?width=960", caption:"Qumran National Park, September 2023.", credit:"Joe deSousa, CC0, via Wikimedia Commons", href:C+"Qumran_National_Park,_Israel_(53722211982).jpg"},
   shows:"The photo shows Qumran as visitors find it now, a national park run by Israel.", claim:"Israel took this part of the West Bank in June 1967. Qumran is now run as a national park by the Israel Nature and Parks Authority.",
   where:"Israel Nature and Parks Authority, Qumran National Park (visitor page). The year the park opened is not yet anchored.",
   more:["Who owns the scrolls, in each side's words (around the Toronto exhibition, 2009–10). Israel: ‘We are the custodians of the Dead Sea scrolls. As such, we have a right to exhibit them and to conserve them’ (Pnina Shor, Israel Antiquities Authority, Globe and Mail, 31 December 2009); Israel said it did not claim formal ownership of the scrolls on loan and that a temporary exhibition is not an export under the 1954 Hague Convention.", "Jordan: ‘Claiming these scrolls belonged to Israel is illegitimate, as is the occupation of Jerusalem’ and ‘We have documents to prove that we bought these scrolls from Bedouins living in the area who discovered them’ (Maha Khatib, minister of tourism and antiquities, Arab News, 6 January 2010); Jordan asked Canada to take custody of them and complained to UNESCO.", "Palestinian Authority: the exhibition ‘would entail exhibiting or displaying artifacts removed from the Palestinian territories’ (letter of PA officials incl. Prime Minister Salam Fayyad to Canada, April 2009); the scrolls ‘are an integral part of the Palestinian heritage’ (Hamdan Taha, Arab News, 2010); ‘they were found on Palestinian land’ (Ahmed Rjoob, 2019).", "No one was removed from Qumran in 1948, 1967 or later: no village stood at the ruin. Jordan made the area a closed military zone after 1948 (Globe and Mail, 2009)."],
   alt:"The terms used for this rule, and who owns the scrolls, are contested."}
];

const SITES = [
  {id:"site", at:[35.45883, 31.74113], side:"left", phases:[
    ...perPeriod(-750, -586, {name:"Iron Age fort", state:"active", blurb:"A small Judahite building on the terrace.", known:"consensus", basis:"De Vaux's excavations (to cite)."}),
    ...perPeriod(-586, -100, {name:"Abandoned ruin", state:"ruin", blurb:"Empty.", known:"consensus", basis:"De Vaux's excavations (to cite)."}),
    ...perPeriod(-100, 69, {name:"Qumran settlement", state:"active", blurb:"Buildings, cisterns, ritual baths and workshops. Who lived here is debated.", known:"consensus", basis:"De Vaux; Magness 2002 (to cite)."}),
    ...perPeriod(69, 135, {name:"Qumran (Roman post)", state:"active", blurb:"Part of the ruins reused.", known:"consensus", basis:"De Vaux (to cite)."}),
    ...perPeriod(135, 1951, {name:"Khirbet Qumran (ruin)", state:"ruin", blurb:"The ruin above the Dead Sea.", known:"consensus", basis:"19th-century explorers (to cite)."}),
    ...perPeriod(1951, 2027, {name:"Qumran (excavated site)", state:"ruin", blurb:"Excavated 1951–56; today a national park.", basis:"General knowledge."})
  ]},
  {id:"cave4", at:[35.4579, 31.7417], side:"right", phases:[
    ...perPeriod(-100, 2027, {name:"Cave 4", state:"ruin", blurb:"The cave in the marl cliff below the site that held most of the scroll fragments. Position approximate.", known:"consensus", basis:"Found 1952 (to cite)."})
  ]},
  {id:"cave1", at:[35.4637, 31.7480], side:"right", phases:[
    ...perPeriod(-100, 2027, {name:"Cave 1", state:"ruin", blurb:"The cave where the first scrolls were found in 1947, about 1 km north. Position approximate.", known:"consensus", basis:"To cite."})
  ]}
];

const CITY_NAMES = [
  {from:-750, to:-586, name:"Qumran (Iron Age fort)"},
  {from:-586, to:1947, name:"Khirbet Qumran"},
  {from:1947, to:2027, name:"Qumran"}
];

const EXTENTS = [
  {cls:"town", from:-100, to:69, ring:oval(35.4590, 31.7411, 0.0010, 0.0008)}
];

const NAMES = [
  {form:"خربة قمران Khirbet Qumran", lang:"Arabic", when:"Later", anchor:"The Arabic name of the ruin (to anchor). Whether Qumran is the biblical Secacah or City of Salt (Joshua 15:61–62) is debated."},
  {form:"קומראן Qumran", lang:"Hebrew", when:"Modern", anchor:"The national park's name (general knowledge)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "qumran", name: "Qumran", title: "Qumran through time",
  tri: [{t:"קומראן", lang:"he"}, {t:"خربة قمران", lang:"ar"}, {t:"Qumran"}],
  center: [35.4605, 31.7435], zoom: 14.8, start: 0.3,
  labelAt: [35.4560, 31.7440], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Qumran · Khirbet Qumran"
});
})();
