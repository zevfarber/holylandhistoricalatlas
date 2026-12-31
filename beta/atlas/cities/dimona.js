// Dimona: Negev development town founded in 1955, east of Beersheba; the Negev Nuclear Research Center to its south-east;
// Bedouin of the area before and after 1948 (the brief asks whether any removal touched this spot: own stop if so);
// immigrants from North Africa, later from India and the former Soviet Union; the African Hebrew Israelites since 1969.
// Started 29 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Bedouin grazing lands", from:1900, to:1948, ruler:"The Ottoman Empire, then the British Mandate (Beersheba district)", tint:"#cdb8a2", note:"The plain east of Beersheba is grazing and farming land of Bedouin tribes of the Negev; which tribes used this spot is still being researched. The name Dimona comes from a town of Judah listed in Joshua 15:22, whose site is not known (to anchor)."},
  {name:"After 1948", from:1948, to:1955, exactTo:true, ruler:"Israel (military government in the Negev)", tint:"#c9c0d8", note:"After the 1948 war the area lies inside Israel, under military government. How the Bedouin of this area left or stayed in 1948–55, and whether anyone was moved from this spot, is still being researched; accounts differ, and nothing more is shown until every side is anchored."},
  {name:"Development town", from:1955, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Founded in 1955 as a development town, settled first by immigrants from North Africa, later from India and the former Soviet Union; its textile works employ many (to anchor). From 1958–59 a nuclear reactor is built to the south-east, with French help; in December 1960 Prime Minister Ben-Gurion tells the Knesset it is a research reactor for peaceful purposes, while a US intelligence committee judges it a plutonium project, and Egypt's president warns of war if Israel makes a bomb. The African Hebrew Israelites of Jerusalem settle here from 1969 (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "In December 1960 Israel's prime minister tells the Knesset that the reactor being built in the Negev is a research reactor intended solely for peaceful purposes; the same month a US intelligence committee judges it a plutonium production project, and Egypt's president warns of war if Israel makes a bomb.", shows:"Ben-Gurion's own words in the Knesset record, Israel's private account to the US Secretary of State, the US intelligence committee's statement, and the Egyptian president's speech as the US embassy reported it.", "quote": "הכור המחקרי, שאנו בונים עכשיו בנגב, לא יושלם לפני עבור שלוש או ארבע שנים. כור זה, ככור האמריקני, נועד אך ורק למטרות שלום ונבנה בהנהלת מומחים ישראליים. בהיגמרו יהיה פתוח גם למשתלמים מארצות אחרות,", "rtl": true, "trans": "The research reactor that we are now building in the Negev will not be completed before three or four years have passed. This reactor, like the American reactor, is intended solely for purposes of peace and is being built under the direction of Israeli experts. When it is finished it will also be open to trainees from other countries,", "transNote": "AI translation (Claude)", "where": "David Ben-Gurion, answering queries by MKs Sh. Yuniczman and G. Ben-Yisrael, Divrei HaKnesset, Fourth Knesset, sitting 198, 21 December 1960, p. 545 (Knesset scan). Earlier on the page: a reactor of ‘24,000 thermal kilowatts’ to serve ‘industry, agriculture, medicine and science’. ‘The American reactor’ is the small reactor at Nabi Rubin he names just before. The Jewish Telegraphic Agency's English report of 22 December 1960 renders it ‘It is needless to emphasize that this reactor is dedicated entirely to peaceful purposes.’", "also": [{"claim": "ISRAEL'S AMBASSADOR TO THE US SECRETARY OF STATE, 20 DECEMBER 1960.", "shows": "The State Department's own record of the conversation, in indirect speech; Israel's assurances, not an agreed finding.", "quote": "He continued that he was instructed to state that Israel is building an additional research reactor of 24 megawatts capacity in the Negev. A reactor of this size is not of industrial importance.", "where": "Memorandum of a Conversation (Ambassador Avraham Harman and Secretary Christian Herter), Department of State, 20 December 1960, Foreign Relations of the United States 1958–1960, vol. XIII, doc. 180, p. 396 (history.state.gov). Harman: ‘much of the material comes from other countries including France’ (p. 396); Herter ‘asked what specifically was being done with the plutonium produced in the reactor. The Ambassador said he could not answer’ (p. 397); the facility ‘would have no relationship to a weapons capacity’ (p. 398)."}, {"claim": "US JOINT ATOMIC ENERGY INTELLIGENCE COMMITTEE, 2 DECEMBER 1960.", "shows": "The US intelligence committee's own statement, released in 2024 with parts blacked out.", "quote": "France is supplying the plans, the materials, the equipment, technical assistance and also training Israeli personnel.", "where": "JAEIC Statement, ‘Israeli Plutonium Production’, 2 December 1960, p. 1 (National Security Archive, doc. 2, published 17 December 2024 by William Burr and Avner Cohen). The same page speaks of a ‘plutonium production reactor’ and ‘a plutonium separation plant in the Negeb’, and says ‘Site preparation began in 1958, construction in 1959’; it estimates the reactor at about 200 megawatts thermal, against the 24 Israel gave."}, {"claim": "EGYPT'S PRESIDENT, PORT SAID, 23 DECEMBER 1960.", "shows": "Gamal Abdel Nasser's speech as the US embassy in Cairo reported it in English; his Arabic words not seen here.", "quote": "If it is established that Israel is making atom bomb, this would mean beginning of war between us because we will not allow Israel to work on producing bomb.", "where": "US Embassy Cairo, telegram 1141, 24 December 1960, Foreign Relations of the United States 1958–1960, vol. XIII, doc. 266, p. 610 (history.state.gov). The telegram says Nasser thought the bomb probably did not exist, and that if Israel got one the UAR ‘would get one, too, at any price’."}], "more": ["Burr and Cohen call the 1960 statement the first and only known US intelligence report to say this unequivocally; later US assessments differed: in June 1961 Secretary of State Dean Rusk wrote to the UAR that two American scientists who visited Dimona ‘found no evidence that the Israelis have weapons production in mind’ (FRUS 1961–1963, vol. XVII, doc. 65, p. 158).", "In October 1986 the Sunday Times published Mordechai Vanunu's photographs and account of weapons work at Dimona; UPI reported that Israel ‘again refused to comment’ (UPI, 4 October 1986). Vanunu's own words in the paper not seen here. Israel's later statement on his detention says nothing on the substance of his claims (The Guardian, 10 November 1986).", "The Arab League's foreign ministers passed a resolution on the reactor in February 1961, according to a British Foreign Office brief (FO 371/157392); its text not seen."]};
const SITES = [
  {id:"town", at:[35.0367, 31.0687], side:"right", phases:[
    ...perPeriod(1955, 2027, {name:"Dimona", state:"active", blurb:"The town. Position: OpenStreetMap relation 1376826.", known:"general", basis:"General knowledge."})
  ]},
  {id:"plain", at:[35.0367, 31.0687], side:"left", phases:[
    ...perPeriod(1900, 1955, {name:"(no town)", state:"ruin", blurb:"Open land of the Negev before the town. Position: OpenStreetMap relation 1376826.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1900, to:1955, name:"(Dimona)"},
  {from:1955, to:2027, name:"Dimona"}
];

const EXTENTS = [];

const NAMES = [
  {form:"דימונה Dimona", lang:"Hebrew", when:"From 1955, after a town of Judah in Joshua 15:22", anchor:"To cite."},
  {form:"ديمونا Dīmūnā", lang:"Arabic", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "dimona", name: "Dimona", title: "Dimona through time",
  tri: [{t:"דימונה", lang:"he"}, {t:"ديمونا", lang:"ar"}, {t:"Dimona"}],
  center: [35.037, 31.069], zoom: 13, start: 0.7,
  labelAt: [35.0367, 31.0720], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Dimona · דימונה · ديمونا"
});
})();
