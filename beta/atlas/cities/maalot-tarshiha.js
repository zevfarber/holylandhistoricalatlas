// Maʿalot-Tarshiha: the Arab town of Tarshiha in the western Upper Galilee and the immigrant town of Maʿalot beside it,
// joined in one municipality in 1963. Started 22 Dec 2026 (first lean pass, city pipeline; Zev's request, 16 Dec).
// Hard items in brief maalot-tarshiha: 1948 (Operation Hiram: bombing, flight, who stayed; bare frame), any later removal,
// May 1974 (the attack on the Netiv Meir school; frame). Routine items in maalot-tarshiha-routine (HELD).
// Positions: OpenStreetMap (Tarshiha quarter, Maʿalot centre); the school placed by eye (approximate).
// PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ottoman village", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Tarshiha is a hill village of the western Upper Galilee with Muslim and Christian families (to anchor). How far back it goes is still being researched; the Ottoman tax registers of the 1590s and the Survey of Western Palestine (1870s) are the first records to look for."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Acre district)", tint:"#d8b4b4", note:"A large village with olive groves and tobacco fields, one of the bigger Arab places of the Galilee (figures in the Mandate statistics to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"Arab Liberation Army, then Israel", tint:"#d6c2a0", note:"Tarshiha is held by the Arab Liberation Army and is taken by Israel in Operation Hiram, 29–30 October 1948, after air and artillery bombardment. Most of its people leave or are driven out; some, many of them Christians, stay. How many, how and why is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"January 1949", from:1949, to:1950, exact:true, ruler:"Israel (military rule over Arab areas)", tint:"#d6c2a0", note:"On 16 January 1949 Israeli forces search Tarshiha for people who had come back across the lines and send more than a hundred of its people out towards the Jordanian lines. Accounts differ; each side's own words are being gathered."},
  {name:"Tarshiha in Israel", from:1950, to:1957, exactFrom:true, ruler:"Israel (military rule over Arab areas until 1966)", tint:"#b4c6e0", note:"The Arab residents who stayed live under military rule; new Jewish immigrants are housed in the town (to anchor)."},
  {name:"Maʿalot founded", from:1957, to:1963, ruler:"Israel", tint:"#b4c6e0", note:"Maʿalot is founded in 1957 on the hill east of Tarshiha as a settlement for new immigrants, many from North Africa and Romania (to anchor)."},
  {name:"One town", from:1963, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"In 1963 Maʿalot and Tarshiha are joined as one municipality, Maʿalot-Tarshiha, a mixed Jewish and Arab town (to anchor). Popular culture and memory (to anchor)."},
  {name:"May 1974", from:1974, to:1975, exact:true, ruler:"Israel", tint:"#d8a898", note:"On 15 May 1974 three gunmen of the Democratic Front for the Liberation of Palestine, coming from Lebanon, kill a woman worker from Fassuta and a family of three in Maʿalot, then hold pupils on a school trip hostage in the Netiv Meir school; when Israeli forces storm the building, the gunmen blow themselves up and many pupils are killed. Israel told the UN of 21 pupils killed and 70 wounded; Israeli memorial records later count 22 pupils. The Democratic Front blamed Israel's leaders for the deaths and called the pupils part of an army programme."}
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
PERIOD_ANCHORS[7] = {"site": "school", "status": "draft", shows:"Israel told the UN of 21 schoolchildren murdered. The Democratic Front, whose men had taken them hostage, blamed Israel's leaders for the deaths. Israel's cabinet said that it had decided to release the prisoners demanded.", "claim": "Each side's own words: Israel to the UN Security Council, and the Democratic Front's communiqué of the next day. A news report of 16 May had said the cabinet agreed to release prisoners as the gunmen demanded.", "quote": "In order to secure the release of the pupils at Maalot, the Cabinet decided to release the terrorists as demanded.", "where": "Israeli cabinet statement, quoted in ‘Carnage in Galilee Town: Terrorists Strike Again’, Jewish Telegraphic Agency, 16 May 1974.", "more": ["Golda Meir told the Knesset on 20 May 1974 that the dead numbered 24; the Speaker read out 26 names: 21 pupils, Hasiba Shahla of Fassuta, Moshe, Fortuna and Yosef Cohen of Maʿalot, and a soldier from Acre (Divrei ha-Knesset, 8th Knesset, 20 May 1974, p. 1). Israel's memorial site izkor.gov.il counts 22 pupils, three adults in Maʿalot and a soldier, besides the woman from Fassuta. Names of the Cohen family differ between sources.", "The same Democratic Front communiqué says its men were ordered to keep the hostages safe through the 14-hour ultimatum and blew themselves up 'after they were forced to', and that the pupils were 15–18 years old on a trip run by Israel's defence ministry."], "also": [{"quote": "The latest atrocity, planned, organized and carried out from Lebanon against Israel, was the massacre in the school-building of Ma'alot on 15 May 1974 in which 21 school boys and girls were murdered and another 70 wounded.", "where": "Israel's acting representative Jacob Doron to the UN Security Council, 18 May 1974, UN doc. S/11290, p. 1."}, {"quote": "اننا نحمل القيادة الصهيونية المسؤولية الكاملة عن الخسائر التي وقعت.", "rtl": true, "trans": "We hold the Zionist leadership fully responsible for the losses that occurred.", "transNote": "AI translation (Grok)", "where": "Democratic Front (Command of the Internal Forces), military communiqué, Damascus, 16 May 1974, in Wafa (Beirut), 16 May 1974, p. 1; reprinted in al-Wathaʾiq al-Filastiniyya al-ʿArabiyya li-ʿam 1974 (Institute for Palestine Studies), pp. 161–162."}]};

PERIOD_ANCHORS[1] = {"site": "tarshiha", "status": "draft", shows:"The government's count for 1945 gives Tarshiha 3,140 Muslims and 690 Christians.", "claim": "British Mandate figures for 1945.", "quote": "Tarshîhâ: Moslems 3,140; Christians 690; total 3,830", "where": "Government of Palestine, Village Statistics 1945, Acre sub-district, population table, no. 47 (paired with Kābrī, 1,530)."};

const SITES = [
  {id:"tarshiha", at:[35.26751, 33.01077], side:"left", phases:[
    ...perPeriod(1517, 1949, {name:"Tarshīḥā", state:"active", blurb:"The old village. Position: OpenStreetMap.", known:"consensus", basis:"Ottoman registers, Survey of Western Palestine, Mandate statistics (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Tarshiha", state:"active", blurb:"The Arab quarter of the town. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]},
  {id:"maalot", at:[35.27597, 33.01574], side:"right", phases:[
    ...perPeriod(1957, 2027, {name:"Maʿalot", state:"active", blurb:"Founded 1957 for new immigrants. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]},
  {id:"school", at:[35.2805, 33.0170], side:"right", phases:[
    ...perPeriod(1974, 1975, {name:"Netiv Meir school (1974)", state:"active", blurb:"Where the hostages were held in May 1974: see the May 1974 stop. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:1957, name:"Tarshiha"},
  {from:1957, to:1963, name:"Tarshiha and Maʿalot"},
  {from:1963, to:2027, name:"Maʿalot-Tarshiha"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ترشيحا Tarshīḥā", lang:"Arabic", when:"Ottoman to today", anchor:"Meaning and earliest form still being researched."},
  {form:"תרשיחא Tarshiha", lang:"Hebrew", when:"Today", anchor:"General knowledge."},
  {form:"מעלות Maʿalot", lang:"Hebrew", when:"From 1957", anchor:"‘Ascents’ (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "maalot-tarshiha", name: "Maʿalot-Tarshiha", title: "Tarshiha and Maʿalot through time",
  tri: [{t:"מעלות-תרשיחא", lang:"he"}, {t:"معالوت ترشيحا", lang:"ar"}, {t:"Maʿalot-Tarshiha"}],
  center: [35.2717, 33.0135], zoom: 14.2, start: 0.1,
  labelAt: [35.2717, 33.0190], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tarshīḥā · Maʿalot · Maʿalot-Tarshiha"
});
})();
