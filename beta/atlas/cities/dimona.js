// Dimona: Negev development town founded in 1955, east of Beersheba; the Negev Nuclear Research Center to its south-east;
// Bedouin of the area before and after 1948 (the brief asks whether any removal touched this spot: own stop if so);
// immigrants from North Africa, later from India and the former Soviet Union; the African Hebrew Israelites since 1969.
// Started 29 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Bedouin grazing lands", from:1900, to:1948, ruler:"The Ottoman Empire, then the British Mandate (Beersheba district)", tint:"#cdb8a2", note:"The plain east of Beersheba is grazing and farming land of Bedouin tribes of the Negev; which tribes used this spot is still being researched. The name Dimona comes from a town of Judah listed in Joshua 15:22, whose site is not known (to anchor)."},
  {name:"After 1948", from:1948, to:1955, exactTo:true, ruler:"Israel (military government in the Negev)", tint:"#c9c0d8", note:"After the 1948 war the area lies inside Israel; most Negev Bedouin have left or been driven out, and those who stay are moved into a closed zone (the siyāj) to the east (to anchor). Whether this spot was part of any removal is still being researched."},
  {name:"Development town", from:1955, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Founded in 1955 as a development town, settled first by immigrants from North Africa, later from India and the former Soviet Union; its textile works employ many (to anchor). From about 1958 a nuclear reactor is built to the south-east, with French help; in December 1960 Prime Minister Ben-Gurion tells the Knesset it is a research reactor for peaceful purposes, while US intelligence judges it weapons-related. The African Hebrew Israelites of Jerusalem settle here from 1969 (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "In December 1960 Israel's prime minister tells the Knesset that the reactor being built in the Negev is a research reactor ‘dedicated entirely to peaceful purposes’; US officials had asked about it, and a US intelligence report of the same month judged it weapons-related.", shows:"The Israeli government's public account in December 1960, as a Jewish news agency reported Ben-Gurion's words in English, and its private account to the US Secretary of State the day before, as the State Department recorded it. The US intelligence report of December 1960 is known here only as the National Security Archive describes it.", "quote": "The research reactor which we are now building in the Negev will not be completed for another three to four years. It is needless to emphasize that this reactor is dedicated entirely to peaceful purposes. It is being built under the direction of Israeli experts and, when completed, will be open to students of other countries.", "where": "David Ben-Gurion in the Knesset, 21 December 1960, in English as reported by the Jewish Telegraphic Agency, ‘Ben Gurion reports on new atomic reactor, stresses peaceful purposes’, 22 December 1960 (jta.org archive; Daily News Bulletin 1960-12-22). The Hebrew record (Divrei HaKnesset) not seen. He gives its size as 24,000 kilowatts and says it ‘will serve the needs of agriculture, health and science’.", "also": [{"claim": "ISRAEL'S AMBASSADOR TO THE US SECRETARY OF STATE, 20 DECEMBER 1960.", "shows": "The State Department's own record of the conversation, published in its documentary series.", "quote": "He continued that he was instructed to state that Israel is building an additional research reactor of 24 megawatts capacity in the Negev. A reactor of this size is not of industrial importance.", "where": "Memorandum of a Conversation, Department of State, 20 December 1960 (Ambassador Avraham Harman and Secretary Christian Herter), Foreign Relations of the United States 1958–1960, vol. XIII, doc. 180, pp. 396–397 (history.state.gov). Herter ‘asked what specifically was being done with the plutonium produced in the reactor. The Ambassador said he could not answer’; Harman said France supplied much of the material and that ‘the appraisal of United States experts regarding the facility was wrong’."}], "more": ["A US Joint Atomic Energy Intelligence Committee report of December 1960 stated that Dimona would include a reprocessing plant for plutonium and was weapons-related, as described by William Burr and Avner Cohen (National Security Archive, 17 December 2024); the report's own wording not seen here.", "Mordechai Vanunu's account (Sunday Times, October 1986) and Israel's policy of neither confirming nor denying: still to be anchored in their own words.", "Which Bedouin used the land where the town was built, and whether any were moved from this spot in 1948–55, is still being researched."]};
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
