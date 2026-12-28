// Gush Katif / Neve Dekalim: the coastal dunes west of Khan Yunis; Egyptian-run Gaza Strip 1948–1967; Israeli settlement
// bloc from the 1970s (Neve Dekalim 1983); the disengagement of August 2005; then Gaza under the Palestinian Authority,
// Hamas from 2007, and the war from October 2023. Started 23 Dec 2026 (first lean pass, city pipeline, round 2).
// Removal stops "2005" (settlers removed) and "2023–2025" (Khan Yunis area displacement): DYNAMITE bare frames.
// Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Dunes by Khan Yunis", from:1517, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"Sand dunes and al-Mawāṣī farms on the coast west of Khan Yunis (to anchor)."},
  {name:"Gaza Strip under Egypt", from:1948, to:1967, ruler:"Egypt (administration)", tint:"#c8b9a8", note:"After 1948 the Strip is run by Egypt; refugee camps grow at Khan Yunis (to anchor)."},
  {name:"Israeli rule", from:1967, to:2005, ruler:"Israel (military government; from 1994 alongside the Palestinian Authority)", tint:"#b4c6e0", note:"Israel takes the Strip in June 1967. From the 1970s Israeli settlements are built on the dunes; Neve Dekalim is founded in 1983 and becomes the bloc's centre (to anchor). Each side's view of the settlements is still being researched."},
  {name:"2005", from:2005, to:2006, exact:true, ruler:"Israel", tint:"#d8a898", note:"In August 2005 Israel removes its settlements in the Gaza Strip (21 by Al Jazeera's count, 22 by the state commission's), with about 8,500 to 9,000 people by the various counts, under the government's disengagement plan; the army carries out those who refuse to leave. The government, the residents and the Palestinians speak of it in their own words on the card."},
  {name:"After disengagement", from:2006, to:2023, ruler:"The Palestinian Authority, then Hamas (from 2007)", tint:"#c8b9a8", note:"The settlement houses are demolished; the land later holds Hamas-run compounds and farms (to anchor). Former residents resettle in Israel (to anchor)."},
  {name:"2023–2025", from:2023, to:2026, exact:true, ruler:"Hamas, then Israel's forces in parts", tint:"#d8a898", note:"In the war that began in October 2023, the Khan Yunis area is fought over and most of its people are displaced, many to al-Mawāṣī. Accounts differ; each side's own words are being gathered."}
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

PERIOD_ANCHORS[3] = {"site": "neve-dekalim", "status": "draft", "contested": true, shows:"Israel's plan orders every settlement in Gaza evacuated. Settlers say that they will never leave, or that they will return. A father in Gaza is overjoyed, and Mahmoud Abbas asks Israel for more than a withdrawal. Israel's own inquiry later says that the state had made refugees of its citizens.", "claim": "In August 2005 Israel removed its settlements in the Gaza Strip and their people, under the government's disengagement plan. Each side's words.", "quote": "Israel will evacuate the Gaza Strip, including all existing Israeli towns and villages", "where": "THE ISRAELI GOVERNMENT: Revised Disengagement Plan – Main Principles, Addendum A to the cabinet resolution of 6 June 2004, section 3.1 (Prime Minister's Office; UNISPAL, un.org/unispal/en/document/auto-insert-209909). Its reasons: ‘there is currently no reliable Palestinian partner’, and the plan is to ‘reduce friction with the Palestinian population’ and lead to ‘a better security, political, economic and demographic situation’.", "also": [{"claim": "RESIDENTS of Gush Katif, as they left.", "quote": "We believe 100 percent that the nation of Israel will return to Gush Katif.", "where": "Moti Shomron, 48, of Neve Dekalim, to JTA, 22 August 2005. Ligal Aharoni, 20, among the young people in the Neve Dekalim synagogue (most of whom, JTA says, had slipped into Gaza illegally): ‘It's our country, no one can take it away from us.’"}, {"claim": "THE SETTLERS' LEADERS, before the evacuation.", "quote": "אנחנו את הגוש לא נעזוב לעולמים.", "rtl": "he", "trans": "We will never leave the bloc.", "transNote": "AI translation (Claude)", "where": "Avner Shimoni, head of the Hof Aza (Gaza Shore) Regional Council, at the end of the protest at Kfar Maimon, Ynet, 21 July 2005. Bentzi Lieberman, head of the Yesha Council, at the Tel Aviv rally of 11 August 2005: ‘we will oppose the withdrawal without violence’ (Al Jazeera, 11 August 2005)."}, {"claim": "A woman carried out of her home in Neve Dekalim.", "quote": "I don't want to. I don't want to.", "where": "Al Jazeera, 17 August 2005, the day the forced evictions began after a midnight deadline. It gives about 8,500 settlers in Gaza and 21 settlements and says officials reported that 66% of families had accepted compensation."}, {"claim": "THE PALESTINIAN PRESIDENT, at the UN.", "quote": "It is incumbent upon Israel to turn this unilateral withdrawal into a positive step in a real way.", "where": "Mahmoud Abbas, statement to the UN General Assembly High-Level Plenary, 16 September 2005 (read by Nasser al-Kidwa), in the mission's English version. In the Arabic original this sentence reads «وعلى إسرائيل أن تجعل هذا الانسحاب خطوة إيجابية بشكل حقيقي» (‘Israel must make this withdrawal a positive step in a real way’); ‘unilateral’ is in the sentence before. He adds: ‘Without this, Gaza will remain a huge prison.’"}, {"claim": "A PALESTINIAN father of ten, watching with residents of nearby Khan Yunis, whose house had been demolished during the intifada.", "quote": "I feel like I could fly, I am so happy", "where": "Abu Ahmad, father of ten, to Al Jazeera, 17 August 2005."}, {"claim": "THE STATE'S OWN REVIEW, three and a half years on.", "quote": "המפונים ששילמו מחיר אישי כבד עקב הפינוי ממשיכים לשלמו גם היום; שנים חלפו ורבים מהם נותרו בדיור ארעי וללא תעסוקה", "rtl": "he", "trans": "The evacuees, who paid a heavy personal price for the evacuation, continue to pay it today; years have passed and many of them remain in temporary housing and without employment", "transNote": "AI translation (Claude)", "where": "State Comptroller Micha Lindenstrauss, preface to the follow-up report on the handling of the Gush Katif evacuees, January 2009 (library.mevaker.gov.il). By Prime Minister's Office data it counts 1,530 households, 8,961 persons, in the Gaza Strip settlements (p. 87)."}, {"claim": "The state commission of inquiry, 2010.", "quote": "all the more so when it involves citizens which the state itself has turned into refugees in their own homeland", "where": "State Commission of Inquiry on the handling of the Gush Katif and northern Samaria evacuees, chaired by Justice (ret.) Eliahu Mazza, final report, 6 June 2010, English summary p. 2 (Hebrew p. 462). It counts 1,940 families, about 9,000 people, from 22 settlements in the Gaza Strip and four in northern Samaria. It also finds that ‘some of the evacuees themselves also made a significant contribution to creating the current dismal reality’ (p. 9), and faults the Gaza Shore Regional Council for opposing all cooperation (p. 13)."}], "more": ["The counts differ: about 8,500 settlers and 21 settlements (Al Jazeera, 2005); 8,961 persons in the Gaza Strip (State Comptroller, 2009, from Prime Minister's Office data); about 9,000 people from 22 Gaza settlements and four in northern Samaria (Mazza commission, 2010)."]};

const SITES = [
  {id:"neve-dekalim", at:[34.2759, 31.3519], side:"left", phases:[
    ...perPeriod(1983, 2006, {name:"Neve Dekalim", state:"active", blurb:"The bloc's main town. Position: OpenStreetMap node 505100279.", known:"general", basis:"To anchor."}),
    ...perPeriod(2006, 2027, {name:"(Neve Dekalim, removed)", state:"ruin", blurb:"Site of the former town. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"mawasi", at:[34.2640, 31.3460], side:"right", phases:[
    ...perPeriod(1517, 2027, {name:"al-Mawāṣī", state:"active", blurb:"Coastal farmland. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:1967, name:"Dunes of Khan Yunis"},
  {from:1967, to:2006, name:"Gush Katif"},
  {from:2006, to:2027, name:"Former Gush Katif"}
];

const EXTENTS = [];

const NAMES = [
  {form:"גוש קטיף Gush Katif", lang:"Hebrew", when:"1970s–2005", anchor:"To cite."},
  {form:"נווה דקלים Neve Dekalim", lang:"Hebrew", when:"1983–2005", anchor:"To cite."},
  {form:"المواصي al-Mawāṣī", lang:"Arabic", when:"Throughout", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "gush-katif", name: "Gush Katif", title: "Gush Katif and al-Mawasi through time",
  tri: [{t:"גוש קטיף", lang:"he"}, {t:"المواصي", lang:"ar"}, {t:"Gush Katif"}],
  center: [34.270, 31.350], zoom: 13.4, start: 0.5,
  labelAt: [34.2730, 31.3560], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "al-Mawasi · Gush Katif · Neve Dekalim"
});
})();
