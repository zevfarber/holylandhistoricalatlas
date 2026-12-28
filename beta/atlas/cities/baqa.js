// Baqa al-Gharbiyye / Baqa al-Sharqiyye: one village on the edge of Wadi ʿAra, cut in two by the 1949 armistice line.
// Started 21 Dec 2026 (first lean pass, city pipeline; Zev's request, 15 Dec). Hard items in brief baqa: the 1949 line
// and the handover of the Triangle (whether anyone was driven out or fled, each side's words), the 1967 reunion across
// the line, the separation barrier (2002 on). Routine items in baqa-routine (HELD). Positions from OpenStreetMap
// (Gharbiyye: the municipality's point; Sharqiyye: the village node). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ottoman village", from:1700, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Baqa is a village of the hills at the western edge of Wadi ʿAra, on the way between the coastal plain and Nablus. When it was founded is still being researched; it appears in 19th-century surveys (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Tulkarm subdistrict)", tint:"#d8b4b4", note:"Baqa al-Gharbiyye, ‘western Baqa’, and Baqa al-Sharqiyye, ‘eastern Baqa’, are counted in the Mandate statistics (figures to anchor)."},
  {name:"War, under the Iraqi army", from:1948, to:1949, ruler:"Contested (the Iraqi army holds the area, then Jordan)", tint:"#d8a898", note:"In the 1948 war the Iraqi army holds the hills of the ‘Triangle’, Baqa among them (to anchor). What happened to Baqa's people in the war is still being researched."},
  {name:"1949", from:1949, to:1950, exact:true, ruler:"Israel (western Baqa); Jordan (eastern Baqa)", tint:"#d6c2a0", note:"The armistice agreement between Israel and Jordan of April 1949 hands a strip of the Triangle to Israel. The line runs between the two Baqas: western Baqa becomes part of Israel, eastern Baqa stays with Jordan, and families and lands are split (to anchor). Whether anyone was driven out or fled in the handover is contested and still being researched; nothing more is shown until each side is anchored."},
  {name:"Military rule", from:1950, to:1966, ruler:"Israel (military government over Arab areas)", tint:"#b4c6e0", note:"Western Baqa lives under Israeli military government until it ends in 1966 (to anchor). The line through the village is closed."},
  {name:"Israel; the line opens", from:1966, to:2002, ruler:"Israel; eastern Baqa under Jordan until 1967, then under Israeli occupation (contested), Area B from the Oslo accords", tint:"#b4c6e0", note:"After June 1967 the two Baqas can cross to each other again, and their markets grow together (to anchor). The terms used for the rule over eastern Baqa are contested."},
  {name:"The barrier", from:2002, to:2026, ruler:"Israel; eastern Baqa in the West Bank (Area B; contested)", tint:"#b4c6e0", note:"From 2002 Israel builds the separation barrier near the line, and the two Baqas are cut apart again (to anchor; each side's words to gather). Western Baqa is merged with Jatt as Baqa-Jatt in 2003, split again in 2010, and is a city (to anchor). Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[6] = {"site": "east", "status": "draft", shows:"Israel said that the shops were built illegally. The mayor called it a war on the Palestinian economy, a shopkeeper asks why nobody spoke of licences in ten years, and another man says that the aim was to clear Arabs from the area.", "claim": "In January 2003, as the barrier went up, the Israeli army razed 62 shops and market stalls at Nazlat ʿIsa, next to eastern Baqa; Israel said they were built illegally.", "quote": "Israel says the shops were built illegally.", "where": "Associated Press, ‘Israel razes dozens of Palestinian shops in West Bank’, 21 January 2003 (Fox News reprint).", "also": [{"claim": "The same report on the village's mayor:", "quote": "The mayor of the village accused Israel of waging war on the Palestinian economy.", "where": "Same AP report, 21 January 2003."}, {"claim": "A shopkeeper of the market:", "quote": "Many of these shops have been here for 10 years. Why did the army not tell us before if we didn’t have the right licences?", "where": "Issa Alfar, 40, to Jonathan Cook, ‘The bulldozer's mandate’, Al-Ahram Weekly, 6 February 2003. A Civil Administration spokeswoman, Talia Somech, told the paper that court hearings and appeals had delayed the demolitions."}, {"claim": "The mayor of Nazlat ʿIsa:", "quote": "This is part of the security measures to cleanse the area of its Arab population.", "where": "Ziad Salem, in Justin Huggler, The Independent, 22 January 2003. The same report: ‘The Israeli authorities said they were demolished because they were built illegally.’"}], "more": ["The barrier's route between the two Baqas, Israel's Ministry of Defense and court rulings on it, and the residents' own accounts are still being researched.", "The market belonged to the village of Nazlat ʿIsa, between the two Baqas, not to eastern Baqa itself (B'Tselem, 20 and 22 Jan 2003). In February 2004 Israel finished an 800-metre wall on the 1949 line between the two Baqas and took down the earlier fence east of eastern Baqa (Globes, 19 Feb 2004; ICJ Advisory Opinion, 9 July 2004, para. 81, on ‘the Nazlat Issa‑Baqa al‑Sharqiya enclave’)."]};
PERIOD_ANCHORS[3] = {"site": "west", "status": "draft", shows:"The armistice names Baqa in its timetable for the handover and promises the villagers their homes and land. ʿĀrif al-ʿĀrif writes of the anger of people who had not been asked. A diary notes the army's arrival on 22 May.", "claim": "The Israel–Jordan armistice of 3 April 1949 hands the Iraqi-held sector to a new line drawn on its map, with Baqa named in its timetable; it promises the people of villages affected by the line their rights of residence, property and freedom.", "quote": "(a) In the area west of the road from Baqa to Jaljulia, and thence to the east of Kafr Qasim: within five weeks of the date on which this Armistice Agreement is signed;", "where": "Hashemite Jordan Kingdom–Israel General Armistice Agreement, Rhodes, 3 April 1949, Article VI, para. 3(a) (UN S/1302/Rev.1; text at the Avalon Project, Yale: https://avalon.law.yale.edu/20th_century/arm03.asp).", "also": [{"claim": "The same agreement on all the villages affected by the line:", "quote": "Wherever villages may be affected by the establishment of the Armistice Demarcation Line provided for in paragraph 2 of this article, the inhabitants of such villages shall be entitled to maintain, and shall be protected in, their full rights of residence, property and freedom.", "where": "Same agreement, Article VI, para. 6 (first part)."}, {"quote": "الامر الذي اغضب عرب فلسطين بوجه عام وسكان المثلث بوجه خاص . ومما زاد في غضبهم ان المفاوضات جرت في رودس ، والخرائط نظمت دون ان يكون بين المفاوضين احد منهم ، مع ان الأمر يمس اراضيهم ومصالحهم في الصميم .", "rtl": "ar", "trans": "This angered the Arabs of Palestine in general, and the people of the Triangle in particular. What added to their anger was that the talks took place in Rhodes, and the maps were drawn up, without one of them being among the negotiators, although the matter touched their lands and interests to the core.", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "ʿĀrif al-ʿĀrif, al-Nakba, vol. 4, p. 898, on the agreement and the ‘Triangle’ (scan on Palestine Remembered). A Palestinian historian, writing in the 1950s. He does not name Baqa on this page. He adds that a delegation led by the mayors of Nablus, Tulkarm and Jenin went to Amman on 17 May 1949 to ask for an inquiry."}, {"claim": "A Palestinian diarist records the handover:", "quote": "٢٢ أيار سنة ١٩٤٩ م … دخول الجيش واستلام منطقة باقة الغربية", "rtl": "ar", "trans": "22 May 1949 … the army's entry and taking over of the Baqa al-Gharbiyye area", "transNote": "AI translation (Grok)", "where": "Mohammad Rashid Safa, handwritten diary, p. 254, 22 May 1949 (Palestinian Museum Digital Archive, item 0336.02.0171). He dates the southern Triangle, Jatt to Kafr Qasim, to 6 May 1949. Seven weeks after 3 April, the date the agreement set for the Wadi ʿAra area, is 22 May."}], "more": ["Whether anyone from either Baqa was driven out or fled in the war or the handover is still being researched; each side's account will be shown when found.", "No record has been found so far of the people of either Baqa being driven out or fleeing in 1948–50; a UN armistice commission case file titled ‘Baqa al Gharbiyah’ (July–October 1949, UNARMS S-0375-0112-05) has not yet been read."]};

const SITES = [
  {id:"west", at:[35.04283, 32.41971], side:"left", phases:[
    ...perPeriod(1850, 1949, {name:"Bāqa al-Gharbiyya", state:"active", blurb:"Western Baqa. Position: OpenStreetMap.", known:"consensus", basis:"19th-century surveys and Mandate statistics (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Baqa al-Gharbiyye (Israel)", state:"active", blurb:"Western Baqa, inside Israel since 1949.", known:"general", basis:"General knowledge."})
  ]},
  {id:"east", at:[35.07022, 32.40992], side:"right", phases:[
    ...perPeriod(1850, 1949, {name:"Bāqa al-Sharqiyya", state:"active", blurb:"Eastern Baqa. Position: OpenStreetMap.", known:"consensus", basis:"Mandate statistics (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Baqa al-Sharqiyye (West Bank)", state:"active", blurb:"Eastern Baqa, across the 1949 line: Jordan to 1967, then the West Bank.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1700, to:1949, name:"Baqa"},
  {from:1949, to:2027, name:"Baqa al-Gharbiyye"}
];

const EXTENTS = [];

const NAMES = [
  {form:"باقة الغربية Bāqa al-Gharbiyya", lang:"Arabic", when:"Mandate to today", anchor:"‘Western Baqa’ (to cite)."},
  {form:"باقة الشرقية Bāqa al-Sharqiyya", lang:"Arabic", when:"Mandate to today", anchor:"‘Eastern Baqa’, across the 1949 line (to cite)."},
  {form:"באקה אל-גרבייה Baqa al-Gharbiyye", lang:"Hebrew", when:"From 1949", anchor:"General knowledge."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "baqa", name: "Baqa al-Gharbiyye", title: "Baqa al-Gharbiyye through time",
  tri: [{t:"באקה אל-גרבייה", lang:"he"}, {t:"باقة الغربية", lang:"ar"}, {t:"Baqa al-Gharbiyye"}],
  center: [35.0560, 32.4150], zoom: 13.2, start: 0.1, mapAt: [35.04283, 32.41971],
  labelAt: [35.0400, 32.4250], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Baqa · Baqa al-Gharbiyye · Baqa al-Sharqiyye"
});
})();
