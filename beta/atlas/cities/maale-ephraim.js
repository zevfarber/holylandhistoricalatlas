// Maʿale Efrayim, on the ridge above the Jordan valley, east of the hills of Samaria: an Israeli settlement founded
// in 1978 on the Allon Road. The Bedouin and villagers of the area and any removal: brief asks (own exact stop if any).
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ridge above the valley", from:1517, to:1967, ruler:"The Ottoman Empire, the British Mandate, then Jordan (from 1948)", tint:"#cdb8a2", note:"Grazing land on the eastern slopes above the Jordan valley, used by Bedouin and by villagers of the hills (which, to anchor)."},
  {name:"Israeli military rule", from:1967, to:1978, exactFrom:true, ruler:"Israel (military government)", tint:"#c9c0d8", note:"In June 1967 Israel takes the West Bank; the Jordan valley comes under Israeli military rule (to anchor)."},
  {name:"Settlement", from:1978, to:2026, exactFrom:true, ruler:"Israel (military government, then Civil Administration); Area C from 1995", tint:"#c9c0d8", note:"In 1978 Maʿale Efrayim is founded on the ridge, by the Allon Road, as an urban centre for the Jordan valley (its local council). A Palestinian research institute (ARIJ, 2012) counts 1,464 dunums of al-Jiftlik's land taken for it, and gives 1970 as its year of construction; a temporary settlement of the same name stood nearby from about 1970 (Hebrew Wikipedia, to anchor). In 1981 Israel makes it a local council (JTA). The founders' own account and the legal orders are still being researched. Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "Maʿale Efrayim stands on land of al-Jiftlik, a Palestinian village of the Jordan valley, by the account of a Palestinian research institute (ARIJ, 2012). The local council says it was founded in 1978 as an urban centre for the Jordan valley, and in 1981 Israel makes it a local council.", "shows": "A Palestinian research institute's account of the land al-Jiftlik lost to settlements, including Maʿale Efrayim.", "quote": "Israel has confiscated 6,740 dunums (3.6% of the total village‟s area) since Israel‟s occupation of the West Bank. Lands have been confiscated to build 7 Israeli settlements which are currently inhabited by more than 2,500 Israeli settlers (ARIJ-GIS Unit, 2011) (table 10).", "where": "Applied Research Institute–Jerusalem (ARIJ), ‘Al Jiftlik Village Profile’ (2012), p. 16; its Table 10 (p. 17) gives ‘Ma‟ale Efraim’, year of construction 1970, 1,464 dunums. The year 1970 there differs from the usual founding date, 1978; Hebrew Wikipedia describes a temporary camp on the site before the permanent town. ARIJ gives no source for 1970 but its own GIS unit. Spelling as printed.", "also": [{"claim": "A PALESTINIAN LAND-MONITORING CENTRE, 2021.", "shows": "The Land Research Center on how land east of the settlement, taken for its expansion in 2020, passed from seizure to ‘state land’.", "quote": "The target land is located outside the organizational structural plan for the colony, on lands confiscated by the occupation sin 1970 before they were converted into state lands in the eighties of the last century.", "where": "Land Research Center, published on POICA, ‘Ma’aleh Ephraim settlement is expanded on the lands of Al-Jiftlik village, north of Jericho’, 24 February 2021 (first published 24 September 2020). ‘sin’ is printed; the Arabic version has ‘since 1970’. The sentence is about the 90 or more dunams of pasture being levelled in 2020, not the whole settlement. The same report says the settlement ‘was established in the year 1978 on the lands of the village of Al-Jiftlik’. Wording checked by the checker."}, {"claim": "THE SETTLEMENT'S LOCAL COUNCIL.", "shows": "The local council's own account of when and why the town was founded, and of its name, in Hebrew.", "quote": "מעלה אפרים נוסדה בשנת 1978 כמרכז עירוני לבקעת הירדן, מקור השם מעלה אפרים ציון הדרך המובילה מן הירדן אל נחלת שבט אפרים.", "rtl": true, "trans": "Maʿale Efrayim was founded in 1978 as an urban centre for the Jordan valley; the name Maʿale Efrayim marks the road leading up from the Jordan to the inheritance of the tribe of Ephraim.", "transNote": "AI translation (Claude)", "where": "Maʿale Efrayim Local Council, ‘אודות היישוב’ (About the settlement), undated web page. The next lines give its area of jurisdiction as 4,173 dunams (a different measure from ARIJ's 1,464) and say it was declared a local council in 1981. It does not say whose land it was. Wording read by the checker."}, {"claim": "ISRAEL'S GOVERNMENT, 1981, AS A NEWS AGENCY REPORTED IT.", "shows": "A Jewish news agency's report of Israel making Maʿale Efrayim a self-governing town.", "quote": "Town Councils were named in Maale Ephraim, north of Jericho, and in Ariel in the Samaria district", "where": "Gil Sedan, ‘Local Government Established for West Bank Jewish Settlements’, Jewish Telegraphic Agency, Daily News Bulletin, 12 March 1981, p. 1 (Jerusalem, 11 March). The report names Agriculture Minister Ariel Sharon, chairman of the Ministerial Settlement Committee, and Matityahu Drobless of the World Zionist Organization as leading the drive."}], "more": ["Still to be found in their own words: the founders at the time (Davar, 2 June 1972 and 29 March 1978: not seen); the government decisions and land orders in an official copy. The leaked 2004 Spiegel report (Peace Now copy, PDF pp. 115–116) lists decisions of 4 June 1974 (a regional centre in the Jordan valley) and 16 January 1977 (an urban centre at Maʿale Efrayim), a Nahal outpost in July 1978, and a military seizure order 35/77 for the built-up area: unverified, not quoted here until an official copy is seen.", "Al-Jiftlik's own people on the settlement are still to be found. The Land Research Center (4 March 2021) writes that after 1967 Israel emptied the area around the settlement, once farmed and lived in, without naming a group or a date: a lead, not yet a stop. No removal from the site itself is anchored.", "ARIJ 2012: http://vprofile.arij.org/jericho/pdfs/vprofile/Al%20Jiftlik_en_FINAL.pdf", "Local council: https://www.maaleefraim.co.il/%D7%90%D7%95%D7%93%D7%95%D7%AA-%D7%94%D7%99%D7%99%D7%A9%D7%95%D7%91/", "Land Research Center 2021: https://lrcj.org/ar/article/2454/", "JTA 1981: http://pdfs.jta.org/1981/1981-03-12_049.pdf"]};

const SITES = [
  {id:"town", at:[35.4034, 32.0708], side:"right", phases:[
    ...perPeriod(1978, 2027, {name:"Maʿale Efrayim", state:"active", blurb:"The settlement, a local council. Position: OpenStreetMap relation 11994847.", known:"general", basis:"General knowledge."})
  ]},
  {id:"land", at:[35.4034, 32.0708], side:"left", phases:[
    ...perPeriod(1517, 1978, {name:"Ridge above the valley", state:"active", blurb:"Land above the Jordan valley, used for grazing and farming (to anchor). Position: OpenStreetMap relation 11994847.", known:"consensus", basis:"Ottoman, Mandate and Jordanian records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1978, to:2027, name:"Maʿale Efrayim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"מעלה אפרים Maʿale Efrayim", lang:"Hebrew", when:"1978 to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "maale-ephraim", name: "Maʿale Efrayim", title: "Maʿale Efrayim through time",
  tri: [{t:"מעלה אפרים", lang:"he"}, {t:"معاليه أفرايم", lang:"ar"}, {t:"Maʿale Efrayim"}],
  center: [35.4034, 32.0708], zoom: 14, start: 0.5,
  labelAt: [35.4034, 32.0730], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Maʿale Efrayim · מעלה אפרים"
});
})();
