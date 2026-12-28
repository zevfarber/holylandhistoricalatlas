// Rahat / رهط / רהט: the largest Bedouin city in Israel, north of Beersheba. Started 11 Dec 2026 (first lean pass, automatic pipeline;
// put first in the queue by Zev). Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/rahat.md). Never fill quotes in from memory.
// Every removal of a population gets its own stop (Zev, 10 Dec). The Bedouin removals of 1948-49 and the move into the closed zone
// (the siyāj) in the early 1950s are contested: under Zev's rule of 11 Dec (Deir Yassin, "this is dynamite") these stops show only
// the bare frame until each side's account is anchored. No claim in either direction goes up unanchored, and none one-sided.
(function(){

const STOPS = [
  {name:"Farm village", from:600, to:900, ruler:"The Eastern Roman Empire, then the Umayyad and Abbasid caliphates", tint:"#c9d6a6", note:"Excavations inside today's city find a rural settlement of the late Byzantine and early Islamic centuries, with one of the earliest village mosques known in the land."},
  {name:"Bedouin land", from:900, to:1917, ruler:"The caliphates, Ayyubids, Mamluks, then the Ottoman Empire (from 1517)", tint:"#cdb8a2", note:"No permanent village is known here for a thousand years. The land north of Beersheba is grazed and farmed by Bedouin tribes. In 1900 the Ottomans found the town of Beersheba as the seat of government for the Negev tribes."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Beersheba sub-district)", tint:"#d8b4b4", note:"The area is tribal land of the Beersheba sub-district. Which tribes held this land is still being researched."},
  {name:"1948", from:1948, to:1950, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"The northern Negev comes under Israeli control in the 1948–49 war, and the number of Bedouin in the Negev falls sharply. How and why this happened is told differently; the card gives each side in its own words. The al-Huzayl tribe, on whose land Rahat now stands, stays."},
  {name:"Closed zone", from:1950, to:1954, ruler:"Israel (the military government of the Negev)", tint:"#d6c2a0", note:"In the early 1950s the Bedouin who remain in the Negev are concentrated in a closed area east and north of Beersheba (the siyāj). The al-Huzayl stay on their land here, under military rule; in November 1951 their neighbours to the south, al-ʿUqbi, al-Talalqa and al-Afinish, are moved east. Whether they went willingly is told differently."},
  {name:"Military rule", from:1954, to:1966, ruler:"Israel (the military government of the Negev)", tint:"#c9c0d8", note:"The Negev Bedouin live under military rule, which ends in 1966."},
  {name:"After military rule", from:1966, to:1972, ruler:"Israel", tint:"#c9c0d8", note:"The state plans permanent towns for the Negev Bedouin; the first, Tel Sheva, is begun in the late 1960s."},
  {name:"Planned town", from:1972, to:1994, ruler:"Israel", tint:"#b4c6e0", note:"Rahat is founded in 1972 as a planned town for Bedouin families. How freely families moved into the towns is debated; it is still being researched."},
  {name:"City", from:1994, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Rahat becomes a city in 1994. It is the largest Bedouin city in Israel, with some 80,000 people."}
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
  null,
  null,
  {site:"town", status:"draft", contested:true,
   shows:"Israel told the UN that the Bedouin it kept out were ‘properly and legitimately excluded’. A Bedouin woman remembers trucks taking people to Gaza, and sheikhs write of a promise that they could stay on their lands.", claim:"In and after the 1948–49 war most of the Negev Bedouin left or were driven out; figures for before and after differ by source. No document of 1948 about the Rahat area itself has been seen; the accounts below are of the Negev as a whole.",
   quote:"The Bedouin tribesmen to whom our military authorities refused permission to remain in the territory of Israel were properly and legitimately excluded under article V, sub-paragraph 4 of the Egyptian-Israeli General Armistice Agreement.", rtl:"", trans:"",
   where:"Abba Eban for Israel, UN Security Council, 517th meeting, 30 October 1950, S/PV.517, pp. 2–3 (about the Azazma of the southern Negev). At the 522nd meeting (13 Nov 1950, S/PV.522, p. 6) he spoke of ‘the admission and registration of 12,500 Bedouin since the Armistice’.",
   also:[
    {quote:"One night we suddenly saw that the Jews had entered Beersheba. They started hauling people on trucks and sending them to Gaza. After they expelled the people they settled in the area, and told us: \"Go to the mountain. If we find anyone left by 8 o'clock tomorrow, we will kill him\".", rtl:"", trans:"",
     where:"A Bedouin woman from al-Laqiya (about 12 km from Rahat), testimony at Zochrot's Truth Commission hearing, Beersheba, 10 Dec 2014: Zochrot, Truth Commission report (2015), p. 23. English as printed; recorded 66 years later."},
    {quote:"וכי ניתנה להם הבטחת הממשלה ב־1948 להשאירם על אדמותיהם", rtl:"rtl", trans:"and that they were given the government's promise in 1948 to leave them on their lands", transNote:"AI translation (Grok)",
     where:"Letter of the sheikhs of al-ʿUqbi, al-Talalqa and al-Afinish (neighbours of al-Huzayl), 18 Nov 1951, as summarised by MK Emile Habibi: Divrei HaKnesset, 6 Feb 1952, p. 1223. Not the sheikhs' own words; their Arabic letter is not yet seen."},
    {quote:"that they had lived in the Beersheba area under British mandate but had moved to El Auja about two years ago because of Israeli pressure", rtl:"", trans:"",
     where:"UNTSO Chief of Staff W. E. Riley, report S/1797, 18 Sep 1950, p. 2 §2, giving statements of refugee Bedouin of five tribes (southern Negev). The same report records Israel's view that these Bedouin ‘actually were infiltrators’ who ‘had fled to Sinai at the beginning of the war’."}],
   more:["Figures, each with its source: 47,980 in the Beersheba tribal units in 1945 (Village Statistics); about 65,000 before 1948 and about 11,000 after (E. Marx; Shvarts et al., Medical History 47, 2003, p. 48); 12,500 registered by Nov 1950 (Eban); 13,000 (military governor M. Hanegbi, as cited); some 90,000 displaced (Zochrot, 2015).", "Israel's military records of 1948 for the al-Huzayl area (Hanegbi's letters; the committee minutes of 3 Dec 1948) are cited by G. Algazi (2024) and Yahel & Kark (2015) but are not online. The al-Huzayl tribe, on whose land Rahat stands, stayed in the area."],
   alt:""},
  {site:"town", status:"draft", contested:true,
   shows:"Ben-Gurion said that the tribes had signed that they would move of their own free will. The sheikhs wrote that it was against their will.", claim:"In 1951 the military government moved three tribes north of Beersheba, al-ʿUqbi, al-Talalqa and al-Afinish, east into the closed zone (the siyāj), on 2 November 1951. The al-Huzayl, on whose land Rahat stands, stayed in the northern area, under military rule. Israel's Defence Minister and the moved sheikhs tell it differently.",
   quote:"ראשי השבטים המועברים חתמו ביום 17 באוקטובר 1951 במשרד המושל הצבאי בנגב על הצהרה שהם מוכנים לעבור מרצונם הטוב תמורת תשלום מיוחד. המושל הצבאי היה מעוניין בהעברה זו, כי האזור שבו ישבו המועברים מקודם שימש צומת של דרכי ההברחה בין עזה וחברון", rtl:"rtl",
   trans:"The heads of the transferred tribes signed, on 17 October 1951, at the office of the Military Governor in the Negev, a declaration that they are prepared to move of their own free will in return for a special payment. The Military Governor was interested in this transfer because the area in which those transferred had previously lived served as a junction of the smuggling routes between Gaza and Hebron", transNote:"AI translation (Grok)",
   where:"Defence Minister D. Ben-Gurion, reply in the Knesset, 6 Feb 1952: Divrei HaKnesset, 2nd Knesset, 52nd sitting, p. 1223.",
   also:[{quote:"במכתבם טוענים הנ\"ל, כי העברה זו היתה בניגוד לרצונם; כי הופלו לרעה על־ידי הממשלה לגבי שבטים אחרים, כגון שבטו של שייך סלמן להזאיל, אשר נשאר באזור הצפוני; כי נושלו מאדמותיהם שעיבדו במשך שנים רבות", rtl:"rtl",
     trans:"In their letter the above-named claim that this transfer was against their will; that they were discriminated against by the government compared with other tribes, such as the tribe of Sheikh Salman al-Huzayl, which remained in the northern area; that they were dispossessed of lands which they had worked for many years", transNote:"AI translation (Grok)",
     where:"The sheikhs' letter of 18 Nov 1951 as summarised by MK Emile Habibi, Divrei HaKnesset, 6 Feb 1952, pp. 1222–1223. Not their own words; the Arabic letter is not yet seen."}],
   more:["Whether Rahat's land lay inside the siyāj: likely in its northern extension (G. Algazi, 2024), but no map of the boundary has been seen.", "The military orders defining the siyāj, and Moshe Dayan's letter of 25 Sep 1951 (as quoted by Algazi), are in the IDF archives, not online.", "Elsewhere in the Negev the UN Mixed Armistice Commission found (30 May 1951) that 6,000–7,000 Azazma had been ‘expelled from the area under Israel control’ into Egypt; Israel appealed (UN S/2388, p. 3). That concerns the south, not Rahat."],
   alt:""},
  null,
  null,
  null,
  null
];

const SITES = [
  {id:"mosque", at:[34.7560, 31.3990], side:"left", phases:[
    ...perPeriod(600, 900, {name:"Early village and mosque", state:"active", blurb:"A rural settlement with a small early mosque, found in excavations inside the city. Position approximate.", known:"consensus", basis:"Israel Antiquities Authority excavations, 2019 (to cite)."}),
    ...perPeriod(900, 2027, {name:"Early village (ruin)", state:"ruin", blurb:"The remains of the early village. Position approximate.", known:"consensus", basis:"IAA excavations (to cite)."})
  ]},
  {id:"town", at:[34.7550, 31.3930], side:"right", phases:[
    ...perPeriod(900, 1948, {name:"Bedouin land north of Beersheba", state:"active", blurb:"Tribal grazing and farming land.", known:"consensus", basis:"To anchor (Ottoman and Mandate records)."}),
    ...perPeriod(1948, 1972, {name:"Bedouin land", state:"active", blurb:"See the period's note: the stops for 1948 and the closed zone are contested and show only what is anchored.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1972, 2027, {name:"Rahat", state:"active", blurb:"The planned town of 1972, a city since 1994.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:600,  to:900,  name:"(early village)"},
  {from:900,  to:1972, name:"(Bedouin land)"},
  {from:1972, to:2027, name:"Rahat"}
];

const EXTENTS = [
  {cls:"sprawl", from:1990, to:2027, ring:oval(34.7550, 31.3930, 0.0200, 0.0150)}
];

const NAMES = [
  {form:"رهط Rahaṭ", lang:"Arabic", when:"From 1972", anchor:"The town's official name (general knowledge)."},
  {form:"רהט Rahat", lang:"Hebrew", when:"From 1972", anchor:"The town's official name (general knowledge)."}
];
const NAME_MORE = ["Where the name comes from is still being researched."];
const NAME_ALT = "Where the name Rahat comes from is still being researched.";

ATLAS.addCity({
  id: "rahat", name: "Rahat", title: "Rahat through time",
  tri: [{t:"רהט", lang:"he"}, {t:"رهط", lang:"ar"}, {t:"Rahat"}],
  center: [34.7550, 31.3930], zoom: 12.8, start: 0.5,
  labelAt: [34.7550, 31.3930], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Rahat"
});
})();
