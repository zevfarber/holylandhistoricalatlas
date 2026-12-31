// Tulkarm: West Bank town on the edge of the Sharon plain; Ottoman town and district seat; Mandate town with the Kadoorie
// agricultural school (1930s); front line 1948 and refugee camps (Tulkarm, Nur Shams); Jordanian rule; 1967 (frame);
// Israeli rule, then the Palestinian Authority (Area A); the barrier; 2025: the camps emptied (dynamite bare frame).
// Started 28 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ottoman town", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A town where the hills of Samaria meet the coastal plain, on the road from Nablus to the coast; later the seat of a district (to anchor)."},
  {name:"British", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate (Tulkarm district)", tint:"#d8b4b4", note:"A district town. The Kadoorie agricultural school opens here in the 1930s, beside its twin for Jewish pupils at Mount Tabor (to anchor). The town is a centre of the revolt of 1936–39 (to anchor)."},
  {name:"1948–49", from:1948, to:1950, exactFrom:true, ruler:"War; Iraqi, then Jordanian forces hold the line", tint:"#d6c2a0", note:"The front line runs just west of the town; under the armistice of 1949 much of its land in the plain falls on Israel's side (to anchor). Refugees from the coastal villages come to the town, and two camps are set up, Tulkarm (1950) and Nur Shams (1952), by UNRWA's account."},
  {name:"Jordanian rule", from:1950, to:1967, exactTo:true, ruler:"Jordan", tint:"#c8b9a8", note:"Part of the West Bank under Jordan (to anchor)."},
  {name:"1967", from:1967, to:1968, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In June 1967 Israeli forces take the town. Whether people left or were made to leave is still being researched, and nothing more is shown until each side is anchored in its own words."},
  {name:"Israeli rule, then the Palestinian Authority", from:1968, to:2025, ruler:"Israel (military government); from 1995 the Palestinian Authority in the town (Area A)", tint:"#b4c6e0", note:"Under the Oslo II agreement of 1995 the town passes to the Palestinian Authority (to anchor). In the second intifada Israel builds its barrier along the town's west side (to anchor)."},
  {name:"2025", from:2025, to:2026, exact:true, ruler:"The Palestinian Authority; Israeli forces in the camps", tint:"#d8a898", note:"From 27–28 January 2025 an Israeli military operation, ‘Iron Wall’, reaches Tulkarm and its two camps. UN agencies report that most of the people of Tulkarm camp and Nur Shams camp are displaced (OCHA), and later that the camps stand empty (UNRWA). Israel's defence minister says 40,000 Palestinians ‘have evacuated’ from three camps and that he instructed the army to prepare for a long stay and to prevent the residents' return. The army slates about 100 buildings for demolition (May 2025); camp committees speak of more than 2,000 homes destroyed. In October 2026, residents and camp committee members tell Al Jazeera they are still waiting to go home; Israel's High Court has asked the government for a timetable."}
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

PERIOD_ANCHORS[6] = {"site": "tulkarm-camp", "status": "draft", "claim": "From 27–28 January 2025 an Israeli operation in Tulkarm and its two camps displaces almost all the people of Tulkarm camp and Nur Shams camp (OCHA, UNRWA); in October 2026 they have still not been allowed back (Al Jazeera).", shows:"The sides found so far, 2025–26, each in its own words: the UN count (OCHA, UNRWA); Israel's defence minister and army, in English versions published by Israeli and Jewish media; and displaced residents and camp committee members speaking to Al Jazeera. Figures differ by date and by who counts. The Palestinian Authority and the armed groups in the camps are not yet heard.", "quote": "In Tulkarm refugee camp, Israeli forces operations have so far displaced over 12,000 people or about 90 per cent of the camp’s population.", "where": "UN OCHA, Humanitarian Situation Update #262, West Bank, 6 February 2025 (ochaopt.org). The same update: ‘The operation extended to Tulkarm city and its two refugee camps on 27 January; according to local sources, Israeli forces evacuated several families from Al Balawneh, Al Shuhada and Al Nadi areas in Tulkarm refugee camp’. OCHA #264, 13 February 2025: ‘Nur Shams refugee camp has also witnessed near-complete displacement’. OCHA #356, 5 February 2026: on 1 February 2026 Israeli forces ‘extended a military order titled “Restriction of Movement and Traffic” for Tulkarm, Nur Shams and Jenin refugee camps’ until 31 March 2026.", "also": [{"claim": "ISRAEL'S DEFENCE MINISTER, 23 FEBRUARY 2025.", "shows": "Israel Katz's statement, in Hebrew as Makor Rishon printed it the same day (his own publication not found).", "quote": "40 אלף פלסטינים התפנו עד כה ממחנות הפליטים ג'נין, טול כרם ונור א-שמס, והם כיום ריקים מתושבים. גם פעילות אונר\"א במחנות הופסקה.", "rtl": true, "trans": "40 thousand Palestinians have evacuated so far from the refugee camps of Jenin, Tulkarm and Nur al-Shams, and today they are empty of residents. UNRWA's activity in the camps has also ceased.", "transNote": "AI translation (Claude)", "where": "Israel Katz, statement of 23 February 2025, as printed by Makor Rishon (Yishai Almekayes-Eleram, makorrishon.co.il, article 303775) and Ynet the same day; English version in The Yeshiva World. The Hebrew goes on: ‘I instructed the IDF to prepare for a prolonged stay in the camps that were cleansed [שטוהרו] for the coming year, and not to allow the return of residents, or terrorism to return and grow.’ In The Yeshiva World's English: ‘I instructed the IDF to prepare for a prolonged stay in the cleared camps for the coming year and prevent the return of the residents and the resurgence of terrorism.’ On 12 October 2026, after Israel's High Court asked for a timetable for the residents' return (according to The Times of Israel), he called the army's stay ‘not a judicial issue but an operational security issue’ (The Times of Israel, seen only in a search extract; in Hebrew in Arutz Sheva: ‘לא עניין משפטי אלא עניין מבצעי-ביטחוני’)."}, {"claim": "THE ISRAELI ARMY, MAY 2025.", "shows": "The army's figures and aim, as reported by Ynet News (Israeli).", "quote": "According to the Israel Defense Forces, approximately 60 buildings are slated for demolition in the Tulkarm refugee camp and about 40 in the nearby Nur Shams camp.", "where": "Ynet News, ‘IDF escalates West Bank anti-terror operation: Over 100 buildings to be demolished’, 2 May 2025. It reports that the defence establishment said the operation is ‘intended to create safe access routes for military forces’, that the IDF said Palestinians will not be permitted to rebuild on the sites, and quotes Israeli security officials: ‘We are determined to bring about a significant and lasting change.’"}, {"claim": "A DISPLACED RESIDENT, OCTOBER 2026.", "shows": "Fuad Abu Salam, 42, from Tulkarm camp, now renting in the Thinnabeh suburb, speaking to Al Jazeera.", "quote": "If a decision were issued right now allowing us to return, I would go back immediately without a moment’s hesitation", "where": "Al Jazeera English, ‘Palestinians dream of returning home after Israel raids West Bank camps’, 13 October 2026 (English as published). In the same report Faisal Salameh of the Tulkarm Camp Popular Committee says more than 2,000 housing units were completely destroyed, and Nihad Shawish of the Nur Shams Camp Popular Services Committee is reported as putting the camp's residents still displaced at about 10,900. A Supreme Court deadline of 23 November 2026 was for the government's response, not for the return."}, {"claim": "UNRWA, 2026.", "shows": "The UN agency for Palestine refugees, which provides services in and for the camps (it does not administer them).", "quote": "In January 2025, Israeli forces launched 'Operation Iron Wall’, which led to large-scale destruction of public and private infrastructure in the camp and the total displacement of camp residents.", "where": "UNRWA, ‘Tulkarm Camp’ page (3 January 2026, unrwa.org). The same page: ‘Tulkarm Camp, established in 1950’; UNRWA's Nur Shams page: ‘Nur Shams Camp was established in 1952, following the relocation of refugees previously living in Jenin.’"}], "more": ["Words of the Palestinian Authority and of armed groups in the camps on the Tulkarm operation are still to be added; the Arabic originals of the residents' and committees' words have not been seen."]};
const SITES = [
  {id:"town", at:[35.0276, 32.3111], side:"left", phases:[
    ...perPeriod(1517, 2027, {name:"Tulkarm", state:"active", blurb:"The town. Position: OpenStreetMap relation 19747818.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."})
  ]},
  {id:"tulkarm-camp", at:[35.0353, 32.3138], side:"right", phases:[
    ...perPeriod(1950, 2027, {name:"Tulkarm camp", state:"active", blurb:"Refugee camp. Position: OpenStreetMap relation 12087672.", known:"general", basis:"General knowledge."})
  ]},
  {id:"nur-shams", at:[35.0586, 32.3190], side:"right", phases:[
    ...perPeriod(1950, 2027, {name:"Nur Shams camp", state:"active", blurb:"Refugee camp east of the town. Position approximate (OpenStreetMap, camp post office).", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:2027, name:"Tulkarm"}
];

const EXTENTS = [];

const NAMES = [
  {form:"طولكرم Ṭūlkarm", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"טולכרם Tulkarm", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tulkarm", name: "Tulkarm", title: "Tulkarm through time",
  tri: [{t:"טולכרם", lang:"he"}, {t:"طولكرم", lang:"ar"}, {t:"Tulkarm"}],
  center: [35.038, 32.314], zoom: 13.4, start: 0.5,
  labelAt: [35.0276, 32.3150], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tulkarm · Ṭūlkarm · טולכרם · طولكرم"
});
})();
