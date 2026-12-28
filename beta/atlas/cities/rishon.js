// Rishon LeZion: founded 31 July 1882 by Lovers of Zion pioneers from Kharkiv on land at ʿUyun Qara bought from the
// Dajani family; under Baron Edmond de Rothschild's patronage from 1882–83; winery from 1886; city from 1950.
// Started 22 Dec 2026 (first lean pass, city pipeline, round 1). Hard items in brief rishon: who lived on or used the
// ʿUyun Qara land before 1882 and what became of them; any village or Bedouin group whose land is now in the city and was
// emptied (1948 or other); the May 1990 killing of seven Palestinian workers (each side's words). Routine in rishon-routine.
// Positions approximate (Wikipedia; old colony centre estimated). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"ʿUyun Qara", from:1800, to:1882, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"ʿUyun Qara, ‘the wells of Qara’, is a watering place among the dunes south-east of Jaffa, land of the Dajani family of Jaffa (to anchor). Who lived on or used it is still being researched."},
  {name:"Rishon LeZion founded", from:1882, to:1883, exact:true, ruler:"The Ottoman Empire", tint:"#b4c6e0", note:"On 31 July 1882 ten pioneers of the Lovers of Zion from Kharkiv, led by Zalman David Levontin, found a farming colony on about 3,340 dunams bought through Haim Amzaleg from Mustafa ʿAbdallah al-Dajani (to anchor). They name it ‘First in Zion’ (Isaiah 41:27)."},
  {name:"Rothschild's colony", from:1883, to:1917, ruler:"The Ottoman Empire", tint:"#b4c6e0", note:"Short of water and money, the settlers turn to Baron Edmond de Rothschild, whose officials run the colony and plant vineyards; the winery opens in 1886 and its cellars are built in 1889 (to anchor). Rishon is remembered for early Hebrew schooling and for the blue-and-white flag first raised here in 1885 (traditions to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"A moshava of the coastal plain among Arab villages such as Sarafand al-Kharab and Bayt Dajan (to anchor). Whether any village or Bedouin group whose land lies in today's city was emptied is still being researched."},
  {name:"Israeli city", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Rishon LeZion becomes a city in 1950 and grows into one of Israel's largest, with many immigrants from the former Soviet Union from 1990 (to anchor). On 20 May 1990 an Israeli gunman kills seven Palestinian workers from Gaza waiting at a junction here; Israel's government and the PLO spoke of it in their own words (see the anchor). Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[4] = {"site": "city", "status": "draft", shows:"Yitzhak Shamir called the killing of seven workers an act of lunacy. The PLO's envoy wrote that an Israeli soldier had lined them up and shot them, and a speaker at the Security Council blamed ‘the whole system’. Israel answered that it felt shock and grief and would bring the killer to justice.", "claim": "On 20 May 1990 a gunman opened fire on Palestinian workers from the occupied territories waiting on the outskirts of Rishon LeZion, killing seven. Israel's acting prime minister called it a criminal act of lunacy; the PLO blamed Israel.", "quote": "The criminal murder in Rishon le-Zion this morning is a shocking act of lunacy.", "where": "Acting Prime Minister Yitzhak Shamir, quoted in ‘Territories erupt in rioting after shooting of Arab workers’, JTA Daily News Bulletin, vol. 68 no. 94, 21 May 1990, p. 1 (jta.org archive).", "also": [{"claim": "The PLO's account, in a letter to the UN Secretary-General written on the instructions of its Executive Committee:", "quote": "seven Palestinian workers from the Gaza Strip were lined up against a wall and shot dead by an Israeli soldier", "where": "Zuhdi L. Terzi, Permanent Observer of Palestine, letter of 21 May 1990, UN doc. A/45/283–S/21308, p. 1 para. 2 (documents.un.org). The gunman was a discharged soldier in uniform, and other reports say he ordered the workers to sit in rows: the letter's wording is its own."}, {"claim": "Israel's president, Chaim Herzog, the same day.", "quote": "every person and the entire nation shudder and are abhorred by acts of lunacy such as these", "where": "JTA Daily News Bulletin, 21 May 1990, p. 1."}, {"claim": "Yasser Arafat at the UN Security Council in Geneva five days later (UN interpretation from Arabic).", "quote": "It was not the insanity or derangement of an individual that was responsible for the Black Sunday massacre, as Israeli officials have claimed. The primary responsibility falls on the insanity and derangement of the whole system", "where": "UN Security Council, S/PV.2923, 25 May 1990, p. 11."}, {"claim": "Israel's ambassador to the UN, Benjamin Netanyahu, at the same meeting.", "quote": "What we said is what we felt. We felt shock. We felt revulsion. We felt grief. We felt sympathy for the victims of this horror. ... We apprehended the criminal immediately, and we will bring him to justice.", "where": "UN Security Council, S/PV.2923, 25 May 1990, p. 82."}], "more": ["The same JTA report: the shootings took place shortly after 6 a.m. in a field on the outskirts of the city; ten were wounded (a UN committee letter, S/21303, says eleven); police called the gunman ‘emotionally deranged’; Arab public figures in East Jerusalem blamed the government's ‘hostile attitude toward the Palestinians’, and Azmi Bishara said all the attackers were being described as lunatics. Riots followed across the territories.", "The gunman, Ami Popper, a discharged soldier, was sentenced to seven life terms and 20 years; the Tel Aviv District Court called it ‘one of the most horrid, senseless crimes ever committed in Israel, contrary to all human behavior or Jewish values’ (as quoted by Hugh Orgel, JTA Daily News Bulletin, vol. 69 no. 53, 18 March 1991, p. 3). In 2020 an Israeli court panel ruled that a nationalist motive had not been proved (Walla, 1 January 2020). The families' testimonies are still being researched."]};

const SITES = [
  {id:"colony", at:[34.8045, 31.9640], side:"right", phases:[
    ...perPeriod(1800, 1882, {name:"ʿUyun Qara", state:"active", blurb:"The wells. Position approximate (old colony centre).", known:"consensus", basis:"To cite."}),
    ...perPeriod(1882, 2027, {name:"Rishon LeZion (old colony)", state:"active", blurb:"The founders' well, synagogue and winery quarter. Position approximate.", known:"general", basis:"General knowledge; founding date to anchor."})
  ]},
  {id:"city", at:[34.800, 31.950], side:"left", phases:[
    ...perPeriod(1950, 2027, {name:"Rishon LeZion", state:"active", blurb:"The city. Position: Wikipedia coordinates.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1882, name:"ʿUyun Qara"},
  {from:1882, to:2027, name:"Rishon LeZion"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ראשון לציון Rishon LeZion", lang:"Hebrew", when:"From 1882", anchor:"After Isaiah 41:27 (to cite)."},
  {form:"عيون قارة ʿUyūn Qāra", lang:"Arabic", when:"Before 1882; still used in Arabic", anchor:"The wells (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "rishon", name: "Rishon LeZion", title: "Rishon LeZion and ʿUyun Qara through time",
  tri: [{t:"ראשון לציון", lang:"he"}, {t:"ريشون لتسيون", lang:"ar"}, {t:"Rishon LeZion"}],
  center: [34.802, 31.958], zoom: 13.2, start: 0.1,
  labelAt: [34.798, 31.952], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "ʿUyun Qara · Rishon LeZion"
});
})();
