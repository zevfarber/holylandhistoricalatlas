// Maʿale Efrayim, on the ridge above the Jordan valley, east of the hills of Samaria: an Israeli settlement founded
// in 1978 on the Allon Road. The Bedouin and villagers of the area and any removal: brief asks (own exact stop if any).
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ridge above the valley", from:1517, to:1967, ruler:"The Ottoman Empire, the British Mandate, then Jordan (from 1948)", tint:"#cdb8a2", note:"Grazing land on the eastern slopes above the Jordan valley, used by Bedouin and by villagers of the hills (which, to anchor)."},
  {name:"Israeli military rule", from:1967, to:1978, exactFrom:true, ruler:"Israel (military government)", tint:"#c9c0d8", note:"In June 1967 Israel takes the West Bank; the Jordan valley comes under Israeli military rule (to anchor)."},
  {name:"Settlement", from:1978, to:2026, exactFrom:true, ruler:"Israel (military government, then Civil Administration); Area C from 1995", tint:"#c9c0d8", note:"In 1978 Israel founds Maʿale Efrayim on the ridge, by the Allon Road (to anchor). A Palestinian research institute (ARIJ, 2012) counts 1,464 dunums of al-Jiftlik's land taken for it, seized in 1970 and later declared state land (POICA, 2021). In 1981 Israel makes it a local council (JTA). The founders' own account and the legal orders are still being researched. Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "Maʿale Efrayim stands on land of al-Jiftlik, a Palestinian village of the Jordan valley, by the account of a Palestinian research institute; in 1981 Israel makes it a local council.", "shows": "A Palestinian research institute's account of the land al-Jiftlik lost to settlements, including Maʿale Efrayim.", "quote": "Israel has confiscated 6,740 dunums (3.6% of the total village‟s area) since Israel‟s occupation of the West Bank. Lands have been confiscated to build 7 Israeli settlements which are currently inhabited by more than 2,500 Israeli settlers (ARIJ-GIS Unit, 2011) (table 10).", "where": "Applied Research Institute–Jerusalem (ARIJ), ‘Al Jiftlik Village Profile’ (2012), p. 16; its Table 10 (p. 17) gives ‘Ma‟ale Efraim’, year of construction 1970, 1,464 dunums. The year 1970 there differs from the usual founding date, 1978; Hebrew Wikipedia describes a temporary camp on the site before the permanent town. Spelling as printed.", "also": [{"claim": "A PALESTINIAN LAND-MONITORING PROJECT, 2021.", "shows": "The same institute's land project on how the land passed from seizure to ‘state land’.", "quote": "The target land is located outside the organizational structural plan for the colony, on lands confiscated by the occupation sin 1970 before they were converted into state lands in the eighties of the last century.", "where": "ARIJ / Land Research Center, POICA, ‘Ma’aleh Ephraim settlement is expanded on the lands of Al-Jiftlik village, north of Jericho’, 24 February 2021 (‘sin’ as printed). It also says the settlement ‘was established in the year 1978 on the lands of the village of Al-Jiftlik’."}, {"claim": "ISRAEL'S GOVERNMENT, 1981, AS A NEWS AGENCY REPORTED IT.", "shows": "A Jewish news agency's report of Israel making Maʿale Efrayim a self-governing town.", "quote": "Town Councils were named in Maale Ephraim, north of Jericho, and in Ariel in the Samaria district", "where": "Jewish Telegraphic Agency, Daily News Bulletin, 12 March 1981 (page not checked). The report names Agriculture Minister Ariel Sharon, chairman of the Ministerial Settlement Committee, and Matityahu Drobless of the World Zionist Organization as leading the drive."}], "more": ["Still to be found in their own words: the founders' and the Israeli government's account of the founding (the government decision; Davar, 29 March 1978, on the first residents moving in: not seen), the legal basis of the land (the 1970 seizure and the later state-land declarations, with numbers), and al-Jiftlik's own people. No removal of people from the site itself has been found; Bedouin displacement on the Jordan valley slopes since 2023 is a wider matter, not yet tied to this site.", "ARIJ 2012: http://vprofile.arij.org/jericho/pdfs/vprofile/Al%20Jiftlik_en_FINAL.pdf", "POICA 2021: https://poica.org/2020/09/maaleh-ephraim-settlement-is-expanded-on-the-lands-of-al-jiftlik-village-north-of-jericho/", "JTA 1981: https://www.jta.org/archive/local-government-established-for-west-bank-jewish-settlements"]};

const SITES = [
  {id:"town", at:[35.4034, 32.0708], side:"right", phases:[
    ...perPeriod(1978, 2027, {name:"Maʿale Efrayim", state:"active", blurb:"The settlement, a local council. Position: OpenStreetMap relation 11994847.", known:"general", basis:"General knowledge."})
  ]},
  {id:"land", at:[35.4034, 32.0708], side:"left", phases:[
    ...perPeriod(1517, 1978, {name:"(no village yet)", state:"active", blurb:"Grazing land above the Jordan valley. Position: OpenStreetMap relation 11994847.", known:"consensus", basis:"Ottoman, Mandate and Jordanian records (to cite)."})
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
