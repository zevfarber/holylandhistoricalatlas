// Kiryat Malakhi, in the southern coastal plain east of Ashdod: a development town founded in 1951 beside the site of the
// Arab village of Qastina, emptied in 1948 (own exact stop, bare frame until every side is anchored). Immigrants from
// Iran and North Africa, later a large Ethiopian Jewish community.
// Started 1 Jan 2027 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Qastina", from:1517, to:1948, ruler:"The Ottoman Empire, then the British Mandate (Gaza district)", tint:"#cdb8a2", note:"An Arab village of the southern plain, Qastina (Ottoman and Mandate records, to anchor). Jewish farming villages, among them Beʾer Tuvia, grow nearby (to anchor)."},
  {name:"Qastina, 1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In 1948 the people of Qastina leave or are driven out (to anchor). Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Immigrant camp and town", from:1949, to:1980, ruler:"Israel", tint:"#b4c6e0", note:"In 1951 a transit camp for new immigrants, many from Iran and North Africa, is set up here; it becomes the development town of Kiryat Malakhi, named for the city of Los Angeles (to anchor)."},
  {name:"Ethiopian Jews and today", from:1980, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"From the 1980s and 1990s many Ethiopian Jews settle in the town, one of the largest Ethiopian communities in Israel (to anchor; see the Ethiopian Jews entry on the peoples page). Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[0] = {"site": "qastina", "status": "draft", "claim": "In 1945 the Mandate government counts 890 people at Qastina, all Arabs, with 12,019 dunams of land, of which 3,135 are Jewish-owned.", "shows": "The government's own village list of 1945: one line of its population and land table for the Gaza sub-district.", "quote": "Qastina   890   890   8,438   3,135   446   12,019", "trans": "Qastina: population, Arabs 890, total 890; land in dunams, Arab-owned 8,438, Jewish-owned 3,135, public 446, total 12,019.", "where": "Government of Palestine, Village Statistics, 1945, as reprinted by Sami Hadawi (PLO Research Center, Beirut, 1970), Gaza Sub-District, Table I (continued), p. 46. The page in the original 1945 edition is still to check.", "also": [], "more": ["Hadawi's reprint of Village Statistics 1945 (Gaza Sub-District, Table I)."]};
PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "The town is founded in 1951 in place of a tent camp for refugees from Arab countries, and named in honour of the Jewish community of Los Angeles.", "shows": "The Jewish Agency's own short account of the town's founding.", "quote": "The town was founded in 1951 to replace a \"tent city\" housing refugees from Arab countries.", "where": "The Jewish Agency for Israel, ‘Places in Israel: Kiryat Malachi’ (web page dated 5 May 2005), from Junior Judaica, Encyclopaedia Judaica for Youth (CD-ROM). The same page says the town was named in honour of the Los Angeles Jewish community.", "also": [], "more": ["Still to be found: the government's or the Jewish Agency's own record of the naming and of the camp (1950–51), and the first residents' own words.", "https://archive.jewishagency.org/places-israel/content/26080"]};
PERIOD_ANCHORS[3] = {"site": "town", "status": "draft", "claim": "At the end of 2023 Kiryat Malakhi has the highest share of residents of Ethiopian origin of any town in Israel.", "shows": "Israel's Central Bureau of Statistics on where people of Ethiopian origin live.", "quote": "However, the highest percentage of residents of Ethiopian origin out of the total population in a locality was found in Qiryat Mal’akhi (13.9%).", "where": "Central Bureau of Statistics, media release 371/2024, ‘The Population of Ethiopian Origin in Israel’, 26 November 2024, p. 1. The same page counts 171,600 people of Ethiopian origin in Israel at the end of 2023.", "also": [], "more": ["Still to be found: the Ethiopian community of the town in its own words, and when it came (the 1980s and 1990s).", "https://www.cbs.gov.il/he/mediarelease/DocLib/2024/371/11_24_371e.pdf"]};

const SITES = [
  {id:"town", at:[34.7446, 31.7316], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Kiryat Malakhi", state:"active", blurb:"The town. Position: OpenStreetMap relation 1380385.", known:"general", basis:"General knowledge."})
  ]},
  {id:"qastina", at:[34.757, 31.742], side:"left", phases:[
    ...perPeriod(1517, 1948, {name:"Qastina", state:"active", blurb:"The Arab village. Position approximate (to check).", known:"consensus", basis:"Village Statistics 1945 lists it (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of Qastina", state:"ruin", blurb:"See the 1948 stop. Position approximate (to check).", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:1949, name:"Qastina"},
  {from:1949, to:2027, name:"Kiryat Malakhi"}
];

const EXTENTS = [];

const NAMES = [
  {form:"קריית מלאכי Kiryat Malakhi", lang:"Hebrew", when:"1951 to today", anchor:"To cite."},
  {form:"قسطينة Qasṭīna", lang:"Arabic", when:"Ottoman to 1948 (the village)", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "kiryat-malakhi", name: "Kiryat Malakhi", title: "Kiryat Malakhi through time",
  tri: [{t:"קריית מלאכי", lang:"he"}, {t:"كريات ملاخي", lang:"ar"}, {t:"Kiryat Malakhi"}],
  center: [34.75, 31.736], zoom: 14, start: 0.5,
  labelAt: [34.7446, 31.7290], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kiryat Malakhi · Qastina · קריית מלאכי · قسطينة"
});
})();
