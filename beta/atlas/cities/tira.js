// Tira (al-Ṭīra, Triangle): Arab town of the southern Triangle on the edge of the Sharon plain; Ottoman village;
// Mandate village (Tulkarm district); 1948 front line; handed to Israel under the armistice of April 1949 (own exact stop);
// military government to 1966; city from 1991. Started 29 Dec 2026 (first lean pass, city pipeline).
// PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the eastern edge of the Sharon plain, in the district of Nablus and later Tulkarm (Ottoman register and 19th-century travellers, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Tulkarm district)", tint:"#d8b4b4", note:"A large village of the Tulkarm district: 3,180 people in 1945 by the government's count. Jewish villages grow on the plain to its west (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War; Iraqi, then Jordanian forces hold the area", tint:"#d6c2a0", note:"The village lies on the front line; Israeli forces attack it and fail to take it (to anchor). Refugees from villages of the plain come to it (to anchor). Each side's own words are being gathered."},
  {name:"Handed to Israel", from:1949, to:1950, exact:true, ruler:"Israel (under the armistice with Jordan)", tint:"#d6c2a0", note:"Under the armistice agreement of April 1949 between Israel and Jordan, the villages of the southern Triangle, Tira among them, pass to Israel in May 1949. Its people stay and become citizens under military government. Whether refugees staying in the village were made to leave, and how much of its land in the plain was taken, is still being researched."},
  {name:"Military rule and after", from:1950, to:1991, ruler:"Israel (military government over Arab areas until 1966)", tint:"#c9c0d8", note:"Under military government the village lives under curfews and permits until 1966 (to anchor); a search operation in 1953 is remembered in the village (to anchor). Much of its land is taken for state use (to anchor)."},
  {name:"City", from:1991, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Tira becomes a city in 1991 (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "town", "status": "draft", "claim": "In 1945 the Mandate government counts 3,180 people at al-Ṭīra, all Arabs, with 31,359 dunams of land.", shows:"The government's own village list of 1945: one line of its population and land table for the Tulkarm sub-district.", "quote": "Tira, Et   3,180   3,180   26,803   3,720   836   31,359", "trans": "Tira, Et: population, Arabs 3,180, total 3,180; land in dunams, Arab-owned 26,803, Jewish-owned 3,720, public 836, total 31,359.", "where": "Government of Palestine, Village Statistics, 1945, Tulkarm Sub-District, Table I (population and land) (scan read; Wikipedia cites this as p. 22, the printed page not checked here)."};
PERIOD_ANCHORS[3] = {"site": "town", "status": "draft", "claim": "Under the Israel–Jordan armistice of 3 April 1949 the villages of the southern Triangle, Tira among them, pass to Israel in May 1949; the agreement promises their people their rights of residence, property and freedom.", shows:"The armistice agreement's own clause on the villages that changed hands, and how a Jewish news agency reported the handover and its first anniversary at Tira. The villagers' own account of the handover is still to come.", "quote": "Wherever villages may be affected by the establishment of the Armistice Demarcation Line provided for in paragraph 2 of this article, the inhabitants of such villages shall be entitled to maintain, and shall be protected in, their full rights of residence, property and freedom. In the event any of the inhabitants should decide to leave their villages, they shall be entitled to take with them their livestock and other movable property, and to receive without delay full compensation for the land which they have left.", "where": "Hashemite Jordan Kingdom–Israel General Armistice Agreement, Rhodes, 3 April 1949, Article VI, paragraph 6; UN document S/1302/Rev.1 (Security Council Official Records, Fourth Year, Special Supplement No. 1); text read in the Avalon Project transcription and checked against the UN scan. The same paragraph forbids Israeli forces ‘to enter or to be stationed in such villages’, with locally recruited Arab police.", "also": [{"claim": "JEWISH TELEGRAPHIC AGENCY, 10 MAY 1949.", "shows": "A Jewish news agency's report of the handover of the Triangle villages, not naming Tira.", "quote": "Most of the inhabitants in the Arab villages in the evacuated areas, estimated it several thousand, have elected to stay behind. In many cases they welcomed the Israeli troops with flags and flowers and speeches.", "where": "JTA, ‘Arab Legion Troops Evacuate Another Portion of Territory Ceded to Israel by Rhodes Pact’, 10 May 1949 (jta.org archive; ‘estimated it’ as printed)."}, {"claim": "JEWISH TELEGRAPHIC AGENCY, 11 MAY 1950.", "shows": "The same agency on a gathering held at Tira a year later.", "quote": "Arab notables from numerous villages gathered at Tira and paraded in honor of the event.", "where": "JTA, ‘Arabs Transferred to Israel Jurisdiction from Triangle Area Mark First Anniversary’, 11 May 1950 (jta.org archive). It names the military governor, Lt. Col. Goel Levitzki, and a speaker from Tayibe."}], "more": ["The villagers' own account of 1949, refugees who had sheltered in Tira and whether they were made to leave, and the taking of the village's land in the plain are still being researched (Adel Manna, Nakba and Survival, 2022, pp. 165–166, not read here)."]};
const SITES = [
  {id:"town", at:[34.9504, 32.2330], side:"left", phases:[
    ...perPeriod(1500, 1949, {name:"al-Ṭīra", state:"active", blurb:"The village. Position: OpenStreetMap way 604402902 (Tira; approximate old core).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Tira", state:"active", blurb:"Arab town in Israel, a city from 1991. Position: OpenStreetMap relation 1389567.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:2027, name:"Tira"}
];

const EXTENTS = [];

const NAMES = [
  {form:"الطيرة al-Ṭīra", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"טירה Tira", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tira", name: "Tira", title: "Tira through time",
  tri: [{t:"טירה", lang:"he"}, {t:"الطيرة", lang:"ar"}, {t:"Tira"}],
  center: [34.952, 32.234], zoom: 13.8, start: 0.5,
  labelAt: [34.9504, 32.2365], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tira · al-Ṭīra · טירה · الطيرة"
});
})();
