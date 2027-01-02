// Kiryat Malakhi, in the southern coastal plain east of Ashdod: a development town founded in 1951 beside the site of the
// Arab village of Qastina, emptied in 1948 (own exact stop, bare frame until every side is anchored). Immigrants from
// Iran and North Africa, later a large Ethiopian Jewish community.
// Started 1 Jan 2027 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Qastina", from:1517, to:1948, ruler:"The Ottoman Empire, then the British Mandate (Gaza district)", tint:"#cdb8a2", note:"An Arab village of the southern plain, Qastina (Ottoman and Mandate records, to anchor). Jewish farming villages, among them Beʾer Tuvia, grow nearby (to anchor)."},
  {name:"Qastina, 1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In 1948 the people of Qastina leave or are driven out (to anchor). Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Immigrant camp and town", from:1949, to:1980, ruler:"Israel", tint:"#b4c6e0", note:"By the municipality's account, a transit camp for immigrants opens here in October 1950, the first families from Iraqi Kurdistan and Romania, housed in tents and the abandoned army camp; in 1952 it becomes a permanent town, named Kiryat Malakhi, a Hebrew rendering of Los Angeles, whose Jewish community adopted it."},
  {name:"Ethiopian Jews and today", from:1980, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"From the 1980s and 1990s many Ethiopian Jews settle in the town, (dates to anchor; see the Ethiopian Jews entry on the peoples page). By Israel's statistics bureau it has the highest share of residents of Ethiopian origin of any town, 13.9% at the end of 2023. Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[0] = {"site": "qastina", "status": "draft", "claim": "In 1945 the Mandate government counts 890 people at Qastina, all Arabs, with 12,019 dunams of land, of which 3,135 are Jewish-owned.", "shows": "The government's own village list of 1945: one line of its population and land table for the Gaza sub-district.", "quote": "Qastina   890   890   8,438   3,135   446   12,019", "trans": "Qastina: population, Arabs 890, total 890; land in dunams, Arab-owned 8,438, Jewish-owned 3,135, public 446, total 12,019.", "where": "Government of Palestine, Village Statistics, 1945, as reprinted by Sami Hadawi (PLO Research Center, Beirut, 1970), Gaza Sub-District, Table I (continued), p. 46. The original edition (April 1945), Gaza Sub-District, p. 32, no. 58, counts the same 890 people, all recorded as Muslims, and splits Hadawi's 446 public dunams into 129 public and 317 for roads, railways, rivers and lakes.", "also": [], "more": ["Original edition, p. 32: https://users.cecs.anu.edu.au/~bdm/yabber/census/VSpages/VS1945_p32.jpg"]};
PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "By the town's own account, a transit camp for immigrants opens at Qastina in October 1950, becomes a permanent town in 1952, and is named Kiryat Malakhi, a Hebrew rendering of ‘Los Angeles’, whose Jewish community adopted it.", "shows": "The municipality's own history of how the town began and got its name.", "quote": "המחשבה הראשונה בדבר גורלה של המעברה, הייתה לפרק את האוהלים לאחר שימצא ישוב קבע כלשהוא לעולים אולם עם גבור גלי העלייה הוחלט ב – 1952 להפוך את המקום ליישוב קבע ואז גם ניתן לו השם – קריית מלאכי. שמה ניתן לה ע”ש הנביא התנכ”י ולמעשה הוא תרגום עברי ל – “לוס אנג’לס” שקהילתה היהודית אימצה את עיירת העולים.", "rtl": true, "trans": "The first thought about the transit camp's future was to take down the tents once some permanent home was found for the immigrants; but as the waves of immigration grew, it was decided in 1952 to make the place a permanent settlement, and it was then given its name, Kiryat Malakhi. It was named after the biblical prophet, and it is in fact a Hebrew translation of ‘Los Angeles’, whose Jewish community adopted the immigrant town.", "transNote": "AI translation (Claude)", "where": "Kiryat Malakhi Municipality, ‘תולדות קריית מלאכי’ (History of Kiryat Malakhi), undated web page. The same page: ‘In October 1950 ten families of immigrants from Iraqi Kurdistan and Romania came to the Qastina transit camp’, housed in tents and in the abandoned buildings of the army camp. Wording read by the checker.", "also": [{"claim": "THE JEWISH AGENCY, 2005.", "shows": "The Jewish Agency's short account of the founding, from a youth encyclopedia.", "quote": "The town was founded in 1951 to replace a \"tent city\" housing refugees from Arab countries.", "where": "The Jewish Agency for Israel, ‘Places in Israel: Kiryat Malachi’ (web page dated 5 May 2005), from Junior Judaica. The page has since been taken down (checked 2 January 2027). It dates the founding to 1951, against the municipality's 1950."}], "more": ["Still to be found: the government's record of the naming, and the first residents in their own words.", "https://www.k-m.org.il/%D7%AA%D7%95%D7%9C%D7%93%D7%95%D7%AA-%D7%A7%D7%A8%D7%99%D7%99%D7%AA-%D7%9E%D7%9C%D7%90%D7%9B%D7%99/"]};
PERIOD_ANCHORS[3] = {"site": "town", "status": "draft", "claim": "At the end of 2023 Kiryat Malakhi has the highest share of residents of Ethiopian origin of any town in Israel.", "shows": "Israel's Central Bureau of Statistics on where people of Ethiopian origin live.", "quote": "However, the highest percentage of residents of Ethiopian origin out of the total population in a locality was found in Qiryat Mal’akhi (13.9%).", "where": "Central Bureau of Statistics, media release 371/2024, ‘The Population of Ethiopian Origin in Israel’, 26 November 2024, p. 1 (‘Demography’). The Hebrew release says ‘urban locality’; its Table א gives 3,800 residents of Ethiopian origin out of 27,400. Netanya has the most by number. The same page counts 171,600 people of Ethiopian origin in Israel at the end of 2023.", "also": [{"claim": "THE COMMUNITY, IN PROTEST, 2012.", "shows": "A leader of the 2012 protest in the town against discrimination, in his own words, in Hebrew.", "quote": "הפגנה זו חשובה מכיוון שגם בתחום החינוך, גם בתחום התעסוקה וגם בתחום העבודה מפלים לרעה את יוצאי אתיופיה. מה שקורה בקריית מלאכי הינו קצה הקרחון למתרחש בחברה הישראלית ובמדינת ישראל", "rtl": true, "trans": "This demonstration is important because in education, in employment and at work, people of Ethiopian origin are discriminated against. What is happening in Kiryat Malakhi is the tip of the iceberg of what is happening in Israeli society and in the State of Israel.", "transNote": "AI translation (Claude)", "where": "Elias Inbram, one of the protest's leaders, quoted by Boaz Feiler, Ynet, 10 January 2012, on a demonstration of about 2,000 people, most of them Ethiopian Israelis, against discrimination; another protester, Menu Fanta, spoke of a whole residential building signing a document to keep Ethiopians out. Wording read by the checker."}], "more": ["Still to be found: residents on their arrival in the town in the 1980s and 1990s, and a text written by the community itself.", "https://www.cbs.gov.il/he/mediarelease/DocLib/2024/371/11_24_371e.pdf", "https://www.ynet.co.il/articles/0,7340,L-4173877,00.html"]};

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
