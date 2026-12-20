// Yamit: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass, at Zev's request: the borders map's
// event dep1982 "Yamit evacuated" needed a place to click). An Israeli town in north-east Sinai, 1975–1982, now in Egypt.
// Hard items for Grok (brief yamit): the removal of Bedouin from the Rafah approaches (1972) and the evacuation of April 1982,
// both bare frames until every side is anchored. Routine stops: yamit-routine (HELD for ChatGPT).
// Position from OpenStreetMap (Egyptian locality "Yamit"); approximate. No quotes from memory: PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Egyptian Sinai", from:1949, to:1967, ruler:"Egypt", tint:"#d8c4b4", note:"The coast south-west of Rafah is home to Bedouin families of north-east Sinai, above all the Rumaylāt, under Egypt. The Gaza Strip, under Egyptian administration, lies just to the north-east."},
  {name:"Israeli occupation", from:1967, to:1972, ruler:"Israel (military government of Sinai; contested)", tint:"#c9c0d8", note:"Israel takes Sinai from Egypt in June 1967. The terms used for this rule are contested."},
  {name:"1972", from:1972, to:1973, exact:true, ruler:"Israel (military government; contested)", tint:"#d6c2a0", note:"In early 1972 Bedouin families living in the Rafah approaches, between Gaza and el-Arish, are removed from land that Israel then fences off. How many, how, and on whose orders is told differently. Each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Yamit", from:1973, to:1982, ruler:"Israel (contested)", tint:"#b4c6e0", note:"Israel’s ruling Labor Party approves a regional centre here in September 1973; the first settlers of Yamit arrive in 1975, with Israeli farming villages around it in the Rafah approaches. At its height it has about 2,000–2,500 people. The Egypt–Israel peace treaty of 1979 returns all of Sinai to Egypt."},
  {name:"April 1982", from:1982, to:1983, exact:true, ruler:"Israel, then Egypt (25 April 1982)", tint:"#d6c2a0", note:"Before the handover the Israeli government removes Yamit's residents and those of the other Sinai settlements, some of them by force, and the town is demolished. Each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Egypt again", from:1983, to:2026, ruler:"Egypt (North Sinai Governorate)", tint:"#d8c4b4", note:"Little of Yamit remains on the Egyptian coast; the Bedouin village of Abu Shannar on its site is still called ‘Yamit’ locally. In Israel the town lives on in memory and popular culture, among it the song \"Yamit\" by the American Jewish band Safam (1983)."}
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
  {site:"rafah-approaches", status:"draft",
   claim:"Bedouin of the Sawārka and above all the Rumaylāt live on the coast between Rafah and Sheikh Zuwayd, many in huts rather than tents, with fields, fruit and livestock.",
   quote:"القبائل التي تنزلها من (السواركة) ومن عرب (الرميلات) بوجه خاص … فهم يسكنون في عشش، ولم نصادفهم هناك يسكنون خياماً من الشعر أو الوبر", rtl:"ar",
   trans:"The tribes living there, from the Sawārka and especially the Rumaylāt Arabs … they live in huts, and we did not find them there living in tents of goat or camel hair.",
   transNote:"AI translation (ChatGPT), not yet checked against the edition.",
   where:"ʿAbbās Muṣṭafā ʿAmmār, al-Madkhal al-sharqī li-Miṣr (Cairo, 1946), p. 146, section ‘The Rafah region’, two passages from separate paragraphs (the second is about the Rumaylāt). Written three years before this stop begins.",
   more:["Sinai Today, ‘The Rumaylāt tribe: a special case’ (2 September 2010) and M. Sanjar in al-Jarīda (4 September 2017) place Rumaylāt homes toward the sea at Abu Shannar, where Yamit was later built. Who held the town's own site is not known here.", "Israel held Sinai briefly in the 1956 war and left in 1957 (UN Archives, UNEF I fonds AG-034, historical overview)."],
   alt:""},
  {site:"rafah-approaches", status:"draft",
   claim:"In June 1967 Israel occupies northern Sinai, and its military commander takes all powers of government over the area.",
   quote:"כל סמכות של שלטון, חקיקה, מינוי ומינהל לגבי האזור או תושביו, תהא נתונה בידי בלבד", rtl:"he",
   trans:"All powers of government, legislation, appointment and administration concerning the area or its inhabitants shall be vested in me alone.",
   transNote:"AI translation (ChatGPT), not yet checked against the original.",
   where:"Proclamation no. 2 on the order of government and law (Gaza Strip and Northern Sinai), 8 June 1967, §3(1), as quoted in the Israeli High Court ruling HCJ 1661/05, Hof Aza Regional Council v. Knesset (2005). The gazette itself is not yet seen. Dates of proclamations nos. 1 (6 June) and 2 (8 June) after M. Qandeel, Enforcing Human Rights of Palestinians in the Occupied Territory, pp. 43–45.",
   more:["Military rule goes on after 1972; the 1972 stop marks the removal of Bedouin families from the Rafah approaches, shown on its own card."],
   alt:""},
  null,
  {site:"town", status:"draft",
   claim:"In September 1973 the Labor Party approves a plan that includes developing a regional centre in the Rafah approaches, later Yamit. The first settlers arrive in 1975; at its height the town has about 2,000–2,500 people.",
   quote:"יובטח המשך הפיתוח של המרכז האזורי בפתחת רפיח", rtl:"he",
   trans:"Continued development of the regional centre in the Rafah salient will be ensured.",
   transNote:"AI translation (ChatGPT), not yet checked against the original.",
   where:"The ‘Galili document’ (September 1973), as quoted by A. Mushnik, Israel and Sinai: Israeli policy toward the peninsula 1967–1982 (Hebrew; PhD, Ariel University, 2021), p. 166, after M. Gazit (1999), pp. 307–309 (the original not yet seen). The clause goes on with a target of 800 housing units by 1977–78; it does not name Yamit.",
   also:[{quote:"1973; first settlers, Sept. 1975", rtl:"",
     where:"Egypt's list of Israeli settlements in Sinai, UN Security Council document S/13450/Add.1, annex III, p. 14, row 1 (a submitted national list): Yamit, on the coast about 7 km from Rafah."}],
   more:["JTA, 5 September 1973 (‘Elements in the Dayan Plan’; ‘Labor Party Secretariat Overwhelmingly Approves Dayan Plan’), names the centre as Yamit. Earlier government or committee decisions (1972, February 1973) are reported but their minutes are not seen.", "Moving in: a cornerstone ceremony with forty families in December 1975 (HaMichlol); about 130 families by August 1976 (Mushnik, p. 200).", "Size: about 2,000 at its height (E. Nichols, Cayman Compass, 16 April 1982); 2,500 as a former resident remembers (Z. Avrahami, ‘City of Refuge’, Tablet, 22 April 2010). No official figure seen.", "Egypt–Israel Treaty of Peace, 26 March 1979, art. I(2): Israel withdraws its armed forces and civilians from Sinai. It does not say the houses must be torn down."],
   alt:""},
  null,
  {site:"town", status:"draft",
   claim:"Egypt resumes control on 25 April 1982. Little of the town remains; the Bedouin village of Abu Shannar on the site is still called ‘Yamit’ by local habit.",
   quote:"ومنها قرية أبو شنار ويطلقون عليها من باب العادة اسم ” ياميت “", rtl:"ar",
   trans:"Among them is the village of Abu Shannar, which out of habit they call “Yamit”.",
   transNote:"AI translation (ChatGPT), not yet checked against the original.",
   where:"Sinai Today, ‘The Rumaylāt tribe: a special case’, 2 September 2010, paragraph on the tribe's homes toward the sea.",
   more:["Ruins: a photograph of 1 May 1983 shows broken concrete and a curved wall with Hebrew writing in the sand (Wikimedia Commons, ‘Ruins of the evacuated Israeli settlement of Yamit, Northern Sinai’, CC BY-SA 4.0). Few visible traces are reported today; M. Sanjar (al-Jarīda, 2017) reports what he took for synagogue ruins at Abu Shannar.", "Popular culture and memory: the song ‘Yamit’ by Safam (words and music by Robbie Solomon, 1983); Yiftach Katzur's film ‘Back to the Monument’ (1983); Ze'ev Avrahami's memoir ‘City of Refuge’ (Tablet, 2010); the Egyptian TV documentary ‘Operation Red Dove: the Death of Yamit’ (Extra News, 2025); Egyptian Sinai Liberation Day features (25 April) on the Bedouin removals and the settlers' evacuation (e.g. al-Jornal, 2024).", "Further reading: A. ʿA. Muḥammad ʿAbd al-Qādir, ‘The Israeli settlements in Sinai: the city of Yamit (1975–1982)’ (Arabic), Majallat al-Dirāsāt al-Tārīkhiyya wa-l-Ḥaḍāriyya al-Miṣriyya 8/14 (2023), pp. 397–448 (not yet read)."],
   alt:""}
];

const SITES = [
  {id:"rafah-approaches", at:[34.2050, 31.2600], side:"right", phases:[
    ...perPeriod(1949, 1972, {name:"Rafah approaches (Bedouin lands)", state:"active", blurb:"Land of Bedouin families between Rafah and el-Arish. Position approximate.", known:"consensus", basis:"General knowledge; anchor to come."}),
    ...perPeriod(1972, 1973, {name:"Rafah approaches (1972)", state:"ruin", blurb:"See the 1972 stop: shown only as anchored.", known:"general", basis:"To anchor."})
  ]},
  {id:"town", at:[34.1680, 31.2740], side:"left", phases:[
    ...perPeriod(1973, 1982, {name:"Yamit", state:"active", blurb:"Israeli town on the Sinai coast, founded 1975.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1982, 1983, {name:"Yamit (1982)", state:"ruin", blurb:"Evacuated and demolished in April 1982: see the 1982 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1983, 2027, {name:"Yamit (ruins)", state:"ruin", blurb:"Rubble of the town on the Egyptian coast. Position approximate.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1949, to:1973, name:"Rafah approaches"},
  {from:1973, to:2027, name:"Yamit"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ימית Yamit", lang:"Hebrew", when:"1975–1982", anchor:"Israeli government decision (to quote)."},
  {form:"ياميت Yamit", lang:"Arabic", when:"Since 1982", anchor:"Egyptian maps (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "yamit", name: "Yamit", title: "Yamit through time",
  tri: [{t:"ימית", lang:"he"}, {t:"ياميت", lang:"ar"}, {t:"Yamit"}],
  center: [34.1850, 31.2680], zoom: 12.6, start: 0.1, mapAt: [34.1680, 31.2740],
  labelAt: [34.1600, 31.2800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Yamit"
});
})();
