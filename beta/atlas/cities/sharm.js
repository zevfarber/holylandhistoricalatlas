// Sharm el-Sheikh / Ofira: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass, at Zev's request).
// The bay at the southern tip of Sinai, guarding the Straits of Tiran. Hard items for Grok (brief sharm): the closures of the
// Straits (1950s; May 1967) in each side's words, and the departure of Ofira's Israeli residents in April 1982 (bare frame),
// plus a check on the Muzeina Bedouin. Routine stops: sharm-routine (HELD for ChatGPT).
// Positions from OpenStreetMap (Sharm el-Maya, Naama Bay, Ras Nasrani); approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Egyptian Sinai", from:1906, to:1956, ruler:"Egypt (under British control until 1922; the Sinai line of 1906)", tint:"#d8c4b4", note:"A sheltered anchorage on the Red Sea coast at the southern tip of Sinai, in the lands of the Mzeina Bedouin, who carried travellers ashore here in the 19th century. From about 1950 Egyptian guns at Ras Nasrani, north of the bay, command the Straits of Tiran; Egypt bars Israeli shipping to Eilat. Each side's words on the closure are being gathered."},
  {name:"Suez War", from:1956, to:1957, exact:true, ruler:"Israel (November 1956 – March 1957)", tint:"#d8b4b4", note:"In the war of October–November 1956 Israel takes Sinai and Sharm el-Sheikh (5 November). Under American and UN pressure it withdraws; UN troops take over on 8 March 1957."},
  {name:"UN force", from:1957, to:1967, ruler:"Egypt, with the UN Emergency Force (UNEF) at Sharm el-Sheikh", tint:"#d8c4b4", note:"UN troops are stationed at Sharm el-Sheikh, and the Straits stay open to Israeli shipping."},
  {name:"1967", from:1967, to:1968, exact:true, ruler:"Egypt, then Israel (June 1967)", tint:"#d8b4b4", note:"In May 1967 the UN force leaves at Egypt's request, and Egypt announces the closure of the Straits of Tiran to Israeli shipping; Israel had called such a closure a cause for war. In the war of June 1967 Israel takes Sharm el-Sheikh without a fight on 7 June. Each side's words on the closure are being gathered."},
  {name:"Ofira", from:1968, to:1982, ruler:"Israel (military government of Sinai; contested)", tint:"#c9c0d8", note:"Israel builds a town, Ofira, above the bay (settled from 1969), a naval base, an airfield and the resort of Naʿama Bay (Neviot is further north). The Egypt–Israel peace treaty of 1979 returns Sinai to Egypt. The 1967 song ‘Sharm el-Sheikh’ (Amos Ettinger and Rafi Gabay, sung by Ran Eliran) becomes a popular folk song. The terms used for this rule are contested."},
  {name:"April 1982", from:1982, to:1983, exact:true, ruler:"Israel, then Egypt (25 April 1982)", tint:"#d6c2a0", note:"Sinai is handed back to Egypt, and Ofira's Israeli residents leave. How this went is still to anchor; each side's account is being gathered."},
  {name:"Egyptian resort city", from:1983, to:2026, ruler:"Egypt (South Sinai Governorate)", tint:"#d8c4b4", note:"Sharm el-Sheikh grows into a resort city and a venue for international meetings. On 23 July 2005 three bombs in the town kill at least 64 people (figures differ by source)."}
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
  {site:"bay", status:"draft",
   claim:"The harbour of Sharm, with a sheikh's tomb at one bay and wells at the other, is a landing place where the Mzeina and ʿAlayqāt Bedouin carry pilgrims and travellers; it is named on British naval logs in the First World War.",
   quote:"The Arab tribes of Mezeine and Aleygat have the exclusive right of this transport.", rtl:"",
   where:"J. L. Burckhardt, Travels in Syria and the Holy Land (London, 1822), p. 528, on his visit of 14 May 1816 (pp. 527–528: ‘the harbour of Sherm’; he met more than twenty Mezeine at the well).",
   also:[{quote:"one by the name of Sherm-el-Sheikh, from the tomb of a sheikh at the extreme end of the bay", rtl:"",
     where:"J. R. Wellsted, ‘Observations on the Coast of Arabia between Rás Mohammed and Jiddah’, Journal of the Royal Geographical Society 6 (1836), p. 51: the earliest full form of the name found so far."},
    {quote:"4.40pm: Stopped off Sherm Sheikh, fired 2 blank charges to attract attention, signalled ship proved to be HM armed yacht CATANIA", rtl:"",
     where:"Log of HMS Suva, 6 April 1916 (The National Archives, ADM 53/61871), as transcribed."}],
   more:["The Sinai line of 1 October 1906 is the frame of this stop (Taba arbitration award, Reports of International Arbitral Awards 20, p. 18, §§44–45).", "C. N. S. Poonian, Coral Reef Fisheries of the Mzeina Bedu in South Sinai (PhD, Nottingham, 2020), p. 57, places Sharm and Dahab in the Mzeina coastal lands. No count of people living at the bay before 1956 is found."],
   alt:""},
  {site:"bay", status:"draft",
   claim:"Israel takes Sharm el-Sheikh on 5 November 1956 and hands it to the UN force on 8 March 1957.",
   quote:"UNEF troops entered Sharm el-Sheikh at 16:00 GMT today, 8 March.", rtl:"",
   where:"UN press release SG/566, statement by the Secretary-General to the General Assembly, 8 March 1957, p. 1. A few Israeli mechanics and dock workers were to stay with broken-down vehicles until 12 March.",
   also:[{quote:"ב־5 בנובמבר כבשה החטיבה את שארם א־שייח'", rtl:"he",
     trans:"On 5 November the brigade captured Sharm el-Sheikh.", transNote:"AI translation (ChatGPT), not yet checked against the original.",
     where:"IDF, 50 years since the Sinai war (Hebrew, retrospective booklet), p. 14, on the 9th Brigade's advance from Ras Nasrani."}],
   alt:""},
  {site:"bay", status:"draft",
   claim:"From 1957 to May 1967 a Yugoslav contingent of the UN Emergency Force is stationed at Sharm el-Sheikh, on Egyptian territory.",
   quote:"At 1210 hours GMT on 18 May, officers of the United Arab Republic visited the Yugoslav camp at Sharm el Sheikh", rtl:"",
   where:"UN Secretary-General's report A/6669 (May 1967), p. 8 (b). The same passage tells the camp at Sharm apart from the post at Ras Nasrani.",
   more:["UN A/3943 (1958), p. 10: the force's presence left the legal status of the areas unchanged. UN Juridical Yearbook 1967, p. 94 §36: 32 men at the Sharm positions. UN A/6672, p. 3 §3: the force stopped operating on 19 May 1967 and was all gone by 17 June."],
   alt:""},
  {site:"bay", status:"draft",
   claim:"Israeli forces take Sharm el-Sheikh without a fight on 7 June 1967, the third day of the war.",
   quote:"seized Sharm-El-Sheikh, which controls the Strait of Tiran, in a two-pronged drive in the Sinai Peninsula.", rtl:"",
   where:"Jewish Telegraphic Agency, Daily News Bulletin, 8 June 1967, first paragraph (the announcement attributed to Chief of Staff Yitzhak Rabin).",
   also:[{quote:"בהיעדר התנגדות במקום הונף דגל ישראל ב-12:15 ושארם א'-שייח' נכבשה ללא קרב.", rtl:"he",
     trans:"In the absence of resistance at the site, the Israeli flag was raised at 12:15 and Sharm el-Sheikh was taken without a battle.", transNote:"AI translation (ChatGPT), not yet checked against the original.",
     where:"IDF website, account of the operation (25 May 2017), closing paragraphs, dated 7 June 1967."}],
   more:["Each side's words on the closure of the Straits in May 1967 are still being gathered."],
   alt:""},
  {site:"bay", status:"draft",
   claim:"Israeli families settle at Ofira, on the cliff above Sharm el-Maya bay, from 1969. Tourist motels and a diving centre stand at Naʿama Bay by early 1973.",
   quote:"כשתחילת ההתיישבות היתה ב1969 ונמשכה עד הפינוי ב1982.", rtl:"he",
   trans:"Settlement began in 1969 and continued until the evacuation in 1982.", transNote:"AI translation (ChatGPT), not yet checked against the original.",
   where:"‘Our Ofira: the story of the settlement’, former residents' archive, 6 December 2022, opening paragraph. A founding order is not yet seen; a photo of the site from 1968–69 is PikiWiki Israel 75773 (Ronnie Kenigsberg, CC BY 2.5).",
   also:[{quote:"I followed his advice and transferred my activities to Sharm in early 1973.", rtl:"",
     where:"Howard Rosenstein, Memoirs of a Red Sea Diving Pioneer, section ‘1973 The move to Sharm’: two motels, the Caravan and Marina Sharm, were already open at Naʿama Bay. National Geographic (April 1982, pp. 460–461) quotes him giving 1971."}],
   more:["A plan for 15,000 residents was a planning target only (Arieh and Eldar Sharon collection, National Library of Israel 997009927617905171).", "Popular culture and memory: the song ‘Sharm el-Sheikh’ (1967), words by Amos Ettinger, music by Rafi Gabay, sung by Ran Eliran (with Yoel Dan), taken up in Israeli communal singing (National Library of Israel recording 990029235820205171); N. Reichel's book on Ofira's school, ‘A school grows between sea and desert and is uprooted’ (Hebrew, 2005)."],
   alt:""},
  null,
  {site:"bay", status:"draft",
   claim:"Sharm el-Sheikh grows into an Egyptian resort town of about 15,000 registered residents (2021 estimate). Bombs on 23 July 2005 kill at least 64 people.",
   quote:"On July 23, three bombs exploded in Sharm el-Sheikh, at the tip of the Sinai Peninsula, killing 67, including one American.", rtl:"",
   where:"US Department of State, Country Reports on Terrorism 2005, ch. 5, Egypt, p. 129.",
   more:["Death toll by source: 64 confirmed by Egypt's Health Ministry as reported by CBS/AP on 28 July 2005 (the hospital estimated 88); 67 in the US terrorism report; ‘at least 75’ in the US human rights report for 2005.", "Population: 13,561 (Sharm el-Sheikh I) and 1,532 (Sharm el-Sheikh II), 2021 estimates, in the UNDP-hosted Green Sharm El Sheikh ESIA, p. 68, table 7 (after CAPMAS via City Population); the same page cites 75,000 residents from a GEF project document, the gap perhaps due to workers registered elsewhere.", "Popular culture and memory: the film ‘Dream Away’ (al-Ḥulm al-baʿīd, Marouan Omara and Johanna Domke, 2018), on hotel workers after tourism fell; ‘Eyes of Nabq’ (Yasmine Amr Bastawisy, 2019), on Bedouin girls at nearby Nabq; Smadar Lavie, The Poetics of Military Occupation (Mzeina storytelling under Israeli and Egyptian rule)."],
   alt:""}
];

const SITES = [
  {id:"bay", at:[34.2820, 27.8590], side:"left", phases:[
    ...perPeriod(1906, 1968, {name:"Sharm el-Sheikh (bay)", state:"active", blurb:"The anchorage; military posts from 1950s. Position approximate.", known:"consensus", basis:"General knowledge; to anchor."}),
    ...perPeriod(1968, 1982, {name:"Ofira", state:"active", blurb:"Israeli town above the bay. Position approximate.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1982, 1983, {name:"Ofira (1982)", state:"active", blurb:"Handed to Egypt: see the 1982 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1983, 2027, {name:"Sharm el-Sheikh (old town)", state:"active", blurb:"Old Sharm, by the bay.", basis:"General knowledge."})
  ]},
  {id:"nasrani", at:[34.4161, 27.9647], side:"right", phases:[
    ...perPeriod(1950, 1967, {name:"Ras Nasrani (Egyptian guns)", state:"active", blurb:"Coastal battery over the Straits of Tiran. Position approximate.", known:"consensus", basis:"General knowledge; anchor to come."})
  ]},
  {id:"naama", at:[34.3267, 27.9133], side:"right", phases:[
    ...perPeriod(1968, 1982, {name:"Naʿama Bay (Israeli resort)", state:"active", blurb:"Resort begun under Israeli rule.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1982, 2027, {name:"Naama Bay", state:"active", blurb:"Resort district of Sharm el-Sheikh.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1906, to:1968, name:"Sharm el-Sheikh"},
  {from:1968, to:1982, name:"Ofira · Sharm el-Sheikh"},
  {from:1982, to:2027, name:"Sharm el-Sheikh"}
];

const EXTENTS = [];

const NAMES = [
  {form:"شرم الشيخ Sharm el-Sheikh", lang:"Arabic", when:"Modern", anchor:"Egyptian and British maps (to cite); the meaning, ‘the bay of the sheikh’, is to check."},
  {form:"אופירה Ofira", lang:"Hebrew", when:"1968–1982", anchor:"Israeli government decision (to quote)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "sharm", name: "Sharm el-Sheikh", title: "Sharm el-Sheikh through time",
  tri: [{t:"שארם א-שייח' · אופירה", lang:"he"}, {t:"شرم الشيخ", lang:"ar"}, {t:"Sharm el-Sheikh"}],
  center: [34.3400, 27.9100], zoom: 11.4, start: 0.1, mapAt: [34.2820, 27.8590],
  labelAt: [34.2700, 27.8700], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Sharm el-Sheikh · Ofira"
});
})();
