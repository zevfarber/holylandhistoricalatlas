// Mitzpe Ramon: city data for the shared beta atlas map. Started 19 Dec 2026 (first lean pass, city pipeline; Zev's request).
// Town on the north rim of Makhtesh Ramon; the Nabataean Incense Road crosses the crater (Mahmal ascent, Saharonim).
// Hard item for Grok (brief mitzpe-ramon): the 1950s Bedouin removals in the central Negev highlands (dynamite rule:
// bare frame only) and whether they touched the Ramon area. Routine stops: mitzpe-ramon-routine (HELD for ChatGPT).
// Town and Mahmal ascent from OpenStreetMap; Saharonim not placed yet (brief asks). PERIOD_ANCHORS all null.
// 21 Dec 2026: ChatGPT report reports/mitzpe-ramon-routine applied (7 of 8; 1950 Bedouin stop waits for Grok; quotes to check). Road dated from c. 20 BCE per the excavators.
(function(){

const STOPS = [
  {name:"Incense Road", from:-20, to:106, ruler:"The Nabataean kingdom", tint:"#d9c09a", note:"The Nabataean road from Petra to Gaza crosses the crater: caravans stop at the inn by the spring of ʿEn Saharonim and climb out by the Mahmal pass, where a small station stands. The excavators date the direct track to near the end of the 1st century BCE and the inns to the 1st century CE. The road and its forts are part of the UNESCO ‘Incense Route’ site (2005)."},
  {name:"Roman and Byzantine", from:106, to:640, ruler:"Rome (province of Arabia), then Byzantium", tint:"#d2c4a8", note:"Rome annexes the Nabataean kingdom in 106 and caravans go on using the road. The inn at Saharonim is abandoned some time after 222, and some rooms are used again late in the 3rd century; Roman troops use a fort above the Mahmal pass, built in the later 2nd century, into the early 5th. No closing date is known."},
  {name:"Not known", from:640, to:1917, ruler:"The caliphates, Crusaders and Ayyubids (border lands), Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"No town stands here in these centuries. In 1870 E. H. Palmer crossed the mountains of the ʿAzāzma, recorded the name ‘Wady Raman’ and saw a ruined station and old camel tracks. Who grazed or camped here in earlier centuries is not known."},
  {name:"British", from:1917, to:1949, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The British survey maps the crater's watercourse as Wadi Raman; there is no town at the crater."},
  {name:"Israeli Negev", from:1949, to:1951, ruler:"Israel", tint:"#c9c0d8", note:"On 5 March 1949 the Negev Brigade sets out from Beersheba toward Makhtesh Ramon and on to Umm Rashrash (Eilat), which it reaches on 10 March (Operation Uvda)."},
  {name:"Road camp", from:1951, to:1956, ruler:"Israel", tint:"#c9c0d8", note:"A camp for the workers building the road from Beersheba to Eilat stands on the crater's rim from about 1951 (the local council's own history gives 1953 for its camp)."},
  {name:"Town", from:1956, to:2026, ruler:"Israel", tint:"#c9c0d8", note:"Mitzpe Ramon dates its founding to 1956; it becomes a local council in 1964 and has 5,624 people at the end of 2023. The crater lies in nature reserves declared from 1989, and the heart of the crater in 2024. Since 2017 it is an International Dark Sky Park."},
  {name:"September 1959", from:1959, to:1960, exact:true, ruler:"Israel (military rule over the Negev Bedouin)", tint:"#d6c2a0", note:"In September 1959 an Israeli operation drives most of the Bedouin of the Negev highlands, ʿAzāzma groups known as the Sarahin, out to Sinai (see also Sde Boker). Whether and how it touched the Ramon area, and each side's account, are being gathered; nothing more is shown until every side is anchored."}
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
  {"site": "mahmal", "status": "draft", "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/PikiWiki_Israel_87944_khan_saharonim.jpg?width=960", find:true, "caption": "The ruins of the caravan inn at Shaʿar Ramon, near ʿEn Saharonim (with later alterations).", "credit": "David Memi, 2020, PikiWiki Israel, CC BY 2.5, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:PikiWiki_Israel_87944_khan_saharonim.jpg"}, shows:"The photo shows what is left of the caravan inn by the spring of Saharonim. UNESCO lists the Incense Route as World Heritage.", "claim": "Nabataean caravans from Petra to Gaza crossed the crater: an inn stood by the spring of ʿEn Saharonim, and a small station above the Mahmal pass.", "quote": "Inscribes the Incense Route and Desert Cities in the Negev (Israel) on the World Heritage List on the basis of cultural criteria (iii) and (v):", "where": "UNESCO World Heritage Committee, decision 29 COM 8B.50 (2005), §3.", "more": ["T. Erickson-Gini and Y. Israel, ‘Excavating the Nabataean Incense Road’, JEMAHS 1.1 (2013), pp. 27–28, 39–41: the direct track near the end of the 1st century BCE, the inns a few decades later; Shaʿar Ramon 42 × 42 m. T. Erickson-Gini, ‘Mezad Mahmal’, Ḥadashot Arkheologiyot 123 (2011): the station by the middle of the 1st century CE, ended by a collapse, probably an earthquake, early in the 2nd. R. Cohen, Ḥadashot Arkheologiyot 80–81 (1982), pp. 52–53, and Biblical Archaeologist 45 (1982), pp. 240–47 (not yet read)."], "alt": "The inn's position is not yet placed on the map."},
  {"site": "mahmal", "status": "draft", shows:"A soldier of the Sixth Cohort of Spaniards left a stone in two languages near Saharonim.", "claim": "After 106 caravans kept using the road. The Saharonim inn was abandoned some time after 222 and partly used again late in the 3rd century; Roman troops held a fort above the Mahmal pass into the early 5th century.", "quote": "Miles Cohortis VI Hispanorum", "trans": "A soldier of the Sixth Cohort of Spaniards.", "transNote": "AI translation (ChatGPT) of the editor's expanded Latin", "where": "Bilingual stone found near Saharonim: P. Figueras, Archivo Español de Arqueología 73 (2000), pp. 273–278 (text p. 275). Figueras reads it as a dedication, Erickson-Gini and Israel (2013, pp. 39–40) as a grave marker.", "more": ["Erickson-Gini and Israel (2013), pp. 40–42; Mezad Mahmal (2011): fort of the later 2nd century, first used to the early 3rd, used again under Diocletian."], "alt": "No final date of use is established for either site."},
  {"site": "mahmal", "status": "draft", shows:"Edward Palmer wrote down the valley's Arabic name in 1870, ‘Wady Raman’.", "claim": "In 1870 a traveller recorded the name of the valley, a ruined station and old camel tracks, in mountains he says the ʿAzāzma lived in.", "quote": "Wady Raman", "where": "E. H. Palmer, ‘Letters from Mr. E. H. Palmer’, Palestine Exploration Fund Quarterly Statement (1870), p. 320; on p. 321 he names the ʿAzāzma as the people of the mountains.", "more": ["Keshet, ‘קהילות הבדואים’ (a modern account): the Sarāḥīn and Zayādīn of the ʿAzāzma moved between the high ground in spring and summer and the lower Ramon, Neqarot and Paran wadis in autumn and winter."], "alt": "Palmer's calling the road Roman is his own inference. Earlier centuries are not known."},
  {"site": "mahmal", "status": "draft", "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Wadi_Raman_Survey_of_Palestine_1944_1-250%2C000_Sheet_3_%28cropped%29.jpg?width=960", find:true, "caption": "Wadi Raman on the Survey of Palestine map, 1944.", "credit": "Survey of Palestine, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:Wadi_Raman_Survey_of_Palestine_1944_1-250%2C000_Sheet_3_%28cropped%29.jpg"}, shows:"A British map of 1944 writes ‘Wadi Raman’ along the crater and marks no village.", "claim": "The British survey mapped the crater's watercourse under its Arabic name, Wadi Raman. It marks no settlement here.", "where": "Survey of Palestine, 1:250,000, sheet 3 (1944).", "alt": "The variant ‘Wadi Ruman’ has not been seen on a map."},
  {"site": "town", "status": "draft", shows:"The army's later booklet has the Negev Brigade passing Makhtesh Ramon on its way south in March 1949.", "claim": "In March 1949 the Negev Brigade passed the Ramon area on its way south to Umm Rashrash (Eilat).", "quote": "חטיבת \"הנגב\" וחיל ההנדסה התקדמו מבאר-שבע למכתש רמון ודרומה, ובמקביל כוח של גולני התקדם לאורך הערבה.", "rtl": "he", "trans": "The Negev Brigade and the Engineering Corps advanced from Beersheba to Makhtesh Ramon and southward. At the same time a Golani force advanced along the Arava.", "transNote": "AI translation (ChatGPT)", "where": "IDF, ‘מבצע עובדה’ (Operation Uvda), pocket booklet, PDF p. 27: the army's later account. Dates (5–10 March): Palmach archive, entry 8508.", "more": ["Early 1950s: Steven C. Dinero writes that the military administration had to ‘remove all remaining bedouin groups from their various locations’ into the siyāj, but that ‘bedouin families living south of Be'er Sheva in the Mitzpe Ramon and Avdat areas were able to escape removal into the siyag’ (Settling for Less, 2010, pp. 3–4). The removal of September 1959 is its own stop.", "N. Man, ‘מסע אל העבר’ (26 June 2014): the column went west by Naqb al-ʿArūd; the November 1949 road expedition chose today's Maʿale HaʿAtzmaut descent."], "alt": "No order, diary or photo of the time places the column at the crater itself."},
  {"site": "town", "status": "draft", shows:"Haggai Avriel, one of the founders, imagines a settlement whose people will live from the desert.", "claim": "Road workers lived in a camp on the crater rim from about 1951, while the road to Eilat was built; the local council gives 1953 for its camp.", "quote": "כאן יקום יישוב חדש ואחר... ביישוב הזה יגורו אנשים שיתפרנסו מהמדבר…", "rtl": "he", "trans": "A new and different settlement will arise here… In this settlement people will live who will earn their living from the desert…", "transNote": "AI translation (ChatGPT)", "where": "Haggai Avriel, a founder, as quoted by E. Alexander, ‘מצפה רמון – השנים הראשונות’. 1951: Ministry of Defense, Yizkor, ‘גן הבנים’; 1953: the local council's ‘הסיפור שלנו’.", "more": ["Film: ‘סלילת כביש חדש לאילת על ידי חיל ההנדסה’ (Nathan Axelrod, 1954), Israel Film Archive."], "alt": "No order founding the camp has been found; Avriel's words come through a later retelling."},
  {"site": "town", "status": "draft", "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Mitzpe_Ramon_view.jpg?width=960", "caption": "Mitzpe Ramon from the visitor centre on the crater rim, May 2006.", "credit": "Public domain, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:Mitzpe_Ramon_view.jpg"}, shows:"The International Dark-Sky Association named the crater its newest park in September 2017. The photo shows the town on the rim.", "claim": "Mitzpe Ramon dates its founding to 1956. It has been a local council since 1964 and had 5,624 people at the end of 2023. The crater lies in nature reserves declared from 1989, the heart of the crater in 2024; in 2017 it became an International Dark Sky Park.", "quote": "the world’s newest International Dark Sky Park.", "where": "International Dark-Sky Association, 14 September 2017. Population: Central Bureau of Statistics, Local Authorities in Israel 2023, Mitzpe Ramon. Founding: the council's history (‘נוסד בשנת 1956’); National Library of Israel, Mitzpe Ramon Community Archive.", "more": ["Reserves (Israel Nature and Parks Authority register): Har HaNegev, 21 September 1989; Matsuk HaTsinim, 9 November 1989; Heart of Makhtesh Ramon reserve and national park, 17 November 2024.", "Popular culture and memory: the film ‘בין באר שבע לאילת – מצפה רמון’ (Nathan Gross, 1962); the desert sculpture park (Kosso Eloul, 1962; renewed by Ezra Orion, 1986); ‘הר החלומות: מצפה רמון בראי הזמן, 1956–2016’ (Guy Raz, Eretz Israel Museum, 2017); Ilan Dvir's illustrated book on the crater (2011); Marina Russo's song ‘מצפה רמון’ (2022); Bedouin tourism and the Sarāḥīn families of Wadi Aricha (Keshet; Matti Siber, 6 November 2012)."], "alt": ""},
  null
];

const SITES = [
  {id:"mahmal", at:[34.9231, 30.6856], side:"right", phases:[
    ...perPeriod(-20, 640, {name:"Mahmal ascent (Incense Road)", state:"active", blurb:"The Nabataean road climbs out of the crater here.", known:"consensus", basis:"Erickson-Gini (2011); Erickson-Gini and Israel (2013); UNESCO 2005."}),
    ...perPeriod(640, 2027, {name:"Mahmal ascent (ancient road)", state:"ruin", blurb:"Remains of the built road.", known:"consensus", basis:"UNESCO 2005."})
  ]},
  {id:"town", at:[34.8019, 30.6124], side:"left", phases:[
    ...perPeriod(1949, 1951, {name:"Makhtesh Ramon", state:"active", blurb:"The crater, before there was a town on its rim. Area only."}),
    ...perPeriod(1951, 1956, {name:"Road-workers' camp", state:"active", blurb:"Camp on the crater rim.", known:"general", basis:"Ministry of Defense Yizkor; local council history."}),
    ...perPeriod(1956, 2027, {name:"Mitzpe Ramon", state:"active", blurb:"Town on the north rim of the crater.", known:"general", basis:"The town today."})
  ]}
];

const CITY_NAMES = [
  {from:-20, to:1951, name:"Makhtesh Ramon"},
  {from:1951, to:2027, name:"Mitzpe Ramon"}
];

const EXTENTS = [];

const NAMES = [
  {form:"وادي رمان Wadi Ruman", lang:"Arabic", when:"Before 1949", anchor:"Mandate maps (to cite)."},
  {form:"מצפה רמון Mitzpe Ramon", lang:"Hebrew", when:"1950s to today", anchor:"Government Names Committee (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "mitzpe-ramon", name: "Mitzpe Ramon", title: "Mitzpe Ramon and the Ramon crater through time",
  tri: [{t:"מצפה רמון", lang:"he"}, {t:"متسبيه رامون", lang:"ar"}, {t:"Mitzpe Ramon"}],
  center: [34.8600, 30.6400], zoom: 11.2, start: 0.1, mapAt: [34.8019, 30.6124],
  labelAt: [34.8050, 30.6180], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Makhtesh Ramon · Mitzpe Ramon"
});
})();
