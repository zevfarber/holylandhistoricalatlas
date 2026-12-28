// Shivta / Subeita: a Nabataean foundation that grew into a Byzantine farming village of the Negev with three churches and
// a mosque beside the south church; abandoned in the early Islamic period; surveyed 1870 and 1914; a national park within
// the Incense Route World Heritage Site. Started 23 Dec 2026 (first lean pass, city pipeline, round 2). No removal stop:
// brief asks how and why it was abandoned, and whether any Bedouin were moved from around it after 1948. Positions approximate.
(function(){

const STOPS = [
  {name:"Nabataean beginnings", from:-30, to:300, ruler:"The Nabataean kingdom, then Rome (the province of Arabia from 106)", tint:"#d2c4a8", note:"A Nabataean station or village in the central Negev, with a reservoir (excavations, to anchor)."},
  {name:"Byzantine village", from:300, to:640, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"Shivta grows into a farming village with stone houses, terraced fields, cisterns and three churches, one with a painted apse (excavations; the Nessana papyri name Sobata, to anchor)."},
  {name:"Early Islamic village", from:640, to:900, ruler:"The caliphates", tint:"#cdb8a2", note:"Christians and Muslims live side by side for a time: a small mosque is built beside the south church (to anchor). The excavators found doorways sealed with stones and see the village shrinking from the late Byzantine period, section by section rather than all at once; Gideon Avni and Jodi Magness see it lived in into the 9th or 10th century. Why and when it ended is still debated."},
  {name:"Ruin of Subeita", from:900, to:1948, ruler:"The caliphates, Crusaders, Ayyubids, Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"The ruins stand in the desert, a landmark for Bedouin of the ʿAzāzma. E. H. Palmer describes them in 1870, and Woolley and Lawrence survey them in 1914; the Colt expedition digs in the 1930s (to anchor). The UN partition plan of 1947 places Subeita in the Arab state's southern strip (to anchor)."},
  {name:"Israel", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"A national park; part of the Incense Route World Heritage Site since 2005 (to anchor). No removal of people from Shivta's land after 1948 has been found in the sources so far; in September 1950, by the accounts of Egypt and the UN, Israeli forces drove about 4,000 Bedouin out of the al-ʿAwja demilitarized zone and around it into Sinai, about 20 km to the west; Israel called them infiltrators (see Sde Boker). No source names Shivta. Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "village", "status": "draft", shows:"The archaeologists counted 21 front doors closed up with stones. They take this as a sign that families left one after another, in good order.", "claim": "The excavators of Shivta found that its houses were left gradually and in order, some parts while others were still lived in; doorways were sealed with stones.", "quote": "We documented 21 sealed door openings at Shivta, which, due to their position in the street façade, probably represent the main entrances to houses.", "where": "Yotam Tepper, Lior Weissbrod and Guy Bar-Oz, ‘Behind sealed doors: unravelling abandonment dynamics at the Byzantine site of Shivta in the Negev Desert’, Antiquity 89 no. 348 (2015), Project Gallery, p. 4 (antiquity.ac.uk/projgall/bar-oz348). Written as the project's announcement, before the new excavations.", "also": [{"claim": "What the sealed doors suggest to them.", "quote": "The discovery of sealed door openings in 16 residential structures at the site of Byzantine Shivta suggests that the abandonment of this settlement was gradual and organised", "where": "Same article, p. 3. On p. 4 the sealed doors occur in clusters, ‘suggesting the possibility of the simultaneous abandonment of discrete sections of the settlement’; on p. 7 the ‘mode, rate and probable timing of these abandonment events vary considerably’."}], "more": ["The renewed excavations of 2015–16 found most layers Byzantine (4th–7th centuries), several buildings already left before the Early Islamic period, and Early Islamic remains only in isolated places; they date Shivta's peak to the 5th–6th centuries and its decline to the Late Byzantine period (Tepper, Erickson-Gini, Farhi and Bar-Oz, Tel Aviv 45.1, 2018, pp. 120–152).", "At nearby Elusa the town's rubbish dumps stop being used about the middle of the 6th century; Guy Bar-Oz and colleagues link this to the plague of 541 and a cold spell (PNAS 116, 2019, pp. 8239–8248). At Sobota and Nessana, they write, ‘occupation seems to have persisted through this period, although here as well depopulation and administrative lapse at some level may have begun by the Byzantine period’ (p. 8245).", "Others read the evidence as long continuity: Gideon Avni writes that ‘the archaeological evidence from Nessana and Shivta points toward a clear continuity up to the ninth or tenth century’, with no sign of violent destruction (The Byzantine–Islamic Transition in Palestine, 2014, pp. 263, 265); Jodi Magness, that Shivta saw ‘continued occupation at least through the Abbasid period and perhaps into the Fatimid period’ (The Archaeology of the Early Islamic Settlement in Palestine, 2003, p. 187). Both seen only in short previews.", "No source found so far tells of people being driven out of Shivta."]};

const SITES = [
  {id:"village", at:[34.6305, 30.8814], side:"right", phases:[
    ...perPeriod(-30, 900, {name:"Shivta", state:"active", blurb:"The village and its churches. Position: OpenStreetMap way 89820160.", known:"consensus", basis:"Excavations (Tepper, Erickson-Gini, Farhi and Bar-Oz, Tel Aviv 45, 2018)."}),
    ...perPeriod(900, 2027, {name:"Shivta (ruins)", state:"ruin", blurb:"The excavated village. Position: OpenStreetMap way 89820160.", known:"consensus", basis:"Excavations."})
  ]},
  {id:"southchurch", at:[34.6312, 30.8808], side:"left", phases:[
    ...perPeriod(300, 900, {name:"South church", state:"active", blurb:"The south church with its painted apse; the small mosque stood beside it (to anchor). Position: OpenStreetMap way 262231339.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(900, 2027, {name:"South church (ruin)", state:"ruin", blurb:"Position: OpenStreetMap way 262231339.", known:"consensus", basis:"Excavations (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:-30, to:900, name:"Sobata"},
  {from:900, to:1948, name:"Subeita"},
  {from:1948, to:2027, name:"Shivta"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Σοβατα Sobata", lang:"Greek", when:"Byzantine", anchor:"Nessana papyri (to cite)."},
  {form:"السبيطة al-Subayṭa", lang:"Arabic", when:"Later centuries", anchor:"Palmer 1871 (to cite)."},
  {form:"שבטה Shivta", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "shivta", name: "Shivta", title: "Shivta and Subeita through time",
  tri: [{t:"שבטה", lang:"he"}, {t:"السبيطة", lang:"ar"}, {t:"Shivta"}],
  center: [34.6310, 30.8809], zoom: 15.4, start: 0.4,
  labelAt: [34.6310, 30.8795], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Sobata · Subeita · Shivta"
});
})();
