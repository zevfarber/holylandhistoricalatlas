// Beit Sahour (Bayt Sāḥūr), east of Bethlehem: Arab town, mostly Christian, beside the fields that Christian tradition
// calls the Shepherds' Field (Luke 2:8–20); Byzantine monasteries there (to anchor). Ottoman village; Mandate town (Jerusalem
// district); Jordan 1948–67; Israel from 1967; the tax revolt of 1989 in the first intifada (own event stop); Palestinian
// Authority from 1995 (Area A). No mass removal known so far (to check in research).
// Started 30 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Shepherds' Field", from:350, to:640, ruler:"The Roman (Byzantine) Empire", tint:"#d8cfa6", note:"Christian tradition places the shepherds of Luke's Gospel in the fields east of Bethlehem, and monasteries and churches are built there (excavations, to anchor). Which field is meant is told differently by the churches (to anchor)."},
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A village east of Bethlehem, its people Christian and Muslim (Ottoman records and 19th-century travellers, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Jerusalem district)", tint:"#d8b4b4", note:"A small town of the Jerusalem district (figures to anchor)."},
  {name:"Jordan", from:1948, to:1967, exactFrom:true, exactTo:true, ruler:"Jordan", tint:"#c9d6a6", note:"After the 1948 war Beit Sahour is held by Jordan, which annexes the West Bank in 1950 (to anchor)."},
  {name:"Israeli rule", from:1967, to:1989, exactFrom:true, ruler:"Israel (military government; Civil Administration from 1981)", tint:"#c9c0d8", note:"Israel takes the West Bank in June 1967 (to anchor)."},
  {name:"Tax revolt", from:1989, to:1990, exact:true, event:true, ruler:"Israel (military government)", tint:"#d8a898", note:"In the first intifada many of Beit Sahour's people refuse to pay taxes to the Israeli authorities, and in autumn 1989 the army closes the town for about five weeks and seizes property (JTA, 1 November 1989). The town's officials explain the refusal in a statement printed in the press; their leaflets, and the army's, are still to be found."},
  {name:"Palestinian Authority", from:1990, to:2026, ruler:"Israel, then the Palestinian Authority (Area A, from 1995)", tint:"#b4c6e0", note:"Under the Oslo Accords the town passes to the Palestinian Authority in 1995 (to anchor). Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[5] = {"site": "town", "status": "draft", "claim": "In autumn 1989 the army closes Beit Sahour and seizes property to break a tax refusal; Israel's defence minister, the PLO, the churches and the UN Security Council each speak of it.", "shows": "A Jewish news agency's report of the Israeli defence minister's words to a Knesset committee during the siege.", "quote": "“We are going to teach them a lesson,” Rabi told the Knesset Foreign Affairs and Defense Committee on Tuesday, claiming that the residents “want to turn Beit Sahur into a symbol.”", "where": "JTA Daily News Bulletin, 13 October 1989, p. 2, Gil Sedan, ‘Israel Launches Punitive Raid on Town That Would Not Pay Taxes’ (the committee met on Tuesday 10 October; ‘Rabi’ as printed: Yitzhak Rabin). The same report gives Rabin's vow to break the town's disobedience “even if it requires a month or two of curfew.” Rabin's words in Hebrew: wording not seen.", "also": [{"claim": "THE TOWN'S MUNICIPAL OFFICIALS, OCTOBER 1989.", "shows": "The town's own statement on why it refused the taxes, as printed in an American newspaper (in English; the Arabic original not seen).", "quote": "To the Israeli people, we say that for 20 years of occupation you thought we were satisfied, and then came the intifada to tell you that we want our freedom and that not paying taxes is a form of nonviolent resistance to your occupation. The intifada tells you that by treating us as a colony of Israel you are practicing taxation without representation.", "where": "Daniel Williams, ‘Anti-Israel Boycott: Tax Man Cometh, but an Arab Town Resists’, Los Angeles Times, 9 October 1989 (“Municipal officials issued a statement”; signatories not named). A statement of the local council printed in the Sun Sentinel, 8 October 1989, begins “No taxation without representation.”"}, {"claim": "JEWISH TELEGRAPHIC AGENCY, 1 NOVEMBER 1989.", "shows": "The army's account when the siege was lifted, as reported, with the residents' complaint beside it.", "quote": "The Israeli authorities said all persons who owed taxes had either paid them, had their property confiscated or been arrested during the five-week confrontation.", "where": "JTA, ‘IDF Lifts Siege on Beit Sahur, Saying It It Quashed Tax Revolt’ (title as printed), 1 November 1989. The same report: “They charge that they do not receive public services commensurate with their tax burden” (the residents, in the agency's words; the authorities reply that the taxes “never leave the territory”)."}, {"claim": "PALESTINE LIBERATION ORGANIZATION, 30 OCTOBER 1989.", "shows": "The PLO's letter to the UN Secretary-General during the siege.", "quote": "Israel has sealed off Beit Sahour and declared it a \"closed Military Zone\". It has imposed a curfew and stopped food and medication from coming into the town.", "where": "Letter of the Permanent Observer of Palestine (Zuhdi Labib Terzi), UN doc. A/44/691–S/20925, 30 October 1989, p. 2 (digitallibrary.un.org/record/77371). The letter also reports the Knesset members' estimate of the property taken."}, {"claim": "THE LATIN PATRIARCH, 27 OCTOBER 1989.", "shows": "A church leader's words after the patriarchs were kept out of the town, as reported.", "quote": "“No conditions can be put on prayer,” Sabah declared.", "where": "JTA, ‘Army's Tax Battle with Beit Sahur Now Spreads to the Religious Sphere’, 30 October 1989 (Michel Sabbah, Latin Patriarch of Jerusalem)."}, {"claim": "UN SECURITY COUNCIL DRAFT, 6–7 NOVEMBER 1989.", "shows": "A draft resolution that named Beit Sahour; fourteen members voted for it and the United States voted against, so it was not adopted.", "quote": "the siege of towns, the ransacking of the homes of inhabitants, as has happened at Beit Sahur, and the illegal and arbitrary confiscation of their property and valuables", "where": "UN doc. S/20945/Rev.1, 6 November 1989, operative para. 1 (the Council ‘strongly deplores’ these), with the vote of 7 November 1989 (S/PV.2889, p. 42: 14 in favour, 1 against, the United States; not adopted). The United States explained its vote (Thomas Pickering, p. 43): the text “criticizes Israeli actions without regard for the existing political and security situation in the occupied territories.”"}], "more": ["The townspeople's own committees, in their own words (leaflets, statements of 1989), are still to be found; so are the army's own statements and leaflets in Hebrew and Arabic. What the army called the revolt's organisers (the Popular Front, by the IDF's claim as reported by JTA, 1 November 1989) is the army's view, not established here."]};

const SITES = [
  {id:"town", at:[35.2297, 31.7021], side:"left", phases:[
    ...perPeriod(350, 640, {name:"Shepherds' Field", state:"active", blurb:"Churches and monasteries in the fields east of Bethlehem. Position approximate (the town's centre).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1500, 1948, {name:"Bayt Sāḥūr", state:"active", blurb:"The village. Position: OpenStreetMap relation 6770751.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Beit Sahour", state:"active", blurb:"The town. Position: OpenStreetMap relation 6770751.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:350, to:2027, name:"Beit Sahour"}
];

const EXTENTS = [];

const NAMES = [
  {form:"بيت ساحور Bayt Sāḥūr", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"בית סאחור Beit Sahur", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "beit-sahour", name: "Beit Sahour", title: "Beit Sahour through time",
  tri: [{t:"בית סאחור", lang:"he"}, {t:"بيت ساحور", lang:"ar"}, {t:"Beit Sahour"}],
  center: [35.230, 31.702], zoom: 13.8, start: 0.5,
  labelAt: [35.2297, 31.705], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Beit Sahour · Bayt Sāḥūr · בית סאחור · بيت ساحور"
});
})();
