// Srigim (Li-On): rural settlement in the Judean foothills (Elah valley area) set up 1960 within the Mandate village area of
// ʿAjjur (twin of agur.js, whose 1948 removal stop is the main one; here a bare frame too). Antiquities of Khirbet Srigim
// to check. Zev asked, 25 Dec 2026.
// Started 26 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Lands of ʿAjjur", from:1500, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#c9d4b0", note:"Hills and fields of the village of ʿAjjur, whose houses stood about 1.5 km to the north-west, by the Mandate map. Ancient ruins on the hills around (surveys, to anchor)."},
  {name:"October 1948", from:1948, to:1949, exact:true, event:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In October 1948 Israeli forces take the area, and the people of ʿAjjur leave or are driven out (to anchor; see Agur). How it happened is told differently; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Srigim", from:1960, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Srigim is set up in 1960 as a rural centre of the Adullam area, by the official records, on ground that the Mandate map places in the village area of ʿAjjur. Who founded it is still being researched. From 1962 it is called Li-On, and from 2002 Srigim (Li-On), by the naming committee's notices. Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "moshav", "status": "draft", "claim": "The rural centre set up here is named Srigim, ‘vine branches’, after Genesis 40:10, to mark the growing of vines in the area.", shows:"The Israeli Government Names Committee's own notice, published in the official gazette in March 1961 (names decided up to 27 November 1960): the name, its biblical source and its reason. A 2006 notice of the same committee records the 1962 renaming to Li-On, after the donor Leon, and the combined name of 2002.", "quote": "שריגים 9/144.120 מרכז כפרי באזור עדולם. ממערב לגבעת ישעיהו וממערב לכביש לבית־גוברין. כינוי קודם: מרכז מערבי. השם נקבע לפי שריגי הגפן (בראשית מ׳ 10) לציון גידול הגפן באזור.", "rtl": "rtl", "trans": "Srigim. 9/144.120. A rural centre in the Adullam area. West of Givʿat Yeshayahu and west of the road to Beit Guvrin. Previous designation: Merkaz Maʿaravi [Western Centre]. The name was determined according to the branches of the vine (Genesis 40:10), to mark the cultivation of vines in the area.", "transNote": "AI translation (Claude)", "where": "Government Names Committee, list of settlement names, Yalkut HaPirsumim no. 829, 13 March 1961, p. 957 (free-justice.openapi.gov.il/free/moj/portal/rest/searchpredefinedapi/v1/SearchPredefinedApi/Documents/NA0nlCMd4EkGIQwMRK4BIzbCP82kuZDTvzfaMIYItJs=, PDF p. 3; vowel marks omitted).", "also": [{"claim": "The 2006 notice of the same committee: former name Li-On, combined name from 2002.", "quote": "שם קודם: לי־און ... יישוב כפרי (שנת הקמה 1960) ... לי־און, על־שם הנדבן היהודי ליאון שתרם את עיזבונו לתמיכה בהתיישבות. בשנת 2002 הוסב השם מ\"לי־און\" ל\"שריגים (לי־און)\".", "rtl": "rtl", "trans": "Previous name: Li-On ... Rural settlement (year of establishment 1960) ... Li-On, named after the Jewish donor Leon, who donated his estate to support settlement. In 2002 the name was changed from ‘Li-On’ to ‘Srigim (Li-On)’.", "transNote": "AI translation (Claude)", "where": "Government Names Committee, Yalkut HaPirsumim no. 5488, 2 February 2006, p. 1491 (free-justice.openapi.gov.il/free/moj/portal/rest/searchpredefinedapi/v1/SearchPredefinedApi/Documents/rOowRwLHguBHfYrxzDP4A2Qwq0mi8v7MHHSKQxydgKo=, PDF p. 11). It cites the 1962 decision on ‘Li-On’ in Yalkut HaPirsumim no. 971, 12 November 1962, p. 191 (that notice itself not seen)."}, {"claim": "The verse the name comes from.", "quote": "וּבַגֶּפֶן שְׁלֹשָׁה שָׂרִיגִם", "rtl": "rtl", "trans": "And in the vine were three branches", "transNote": "King James Version", "where": "Genesis 40:10 (Hebrew from Sefaria). Biblical spelling שָׂרִיגִם; the place name is written שריגים."}], "more": ["Hebrew Wikipedia says the Jewish Agency and the Israeli government founded it in September 1960; English Wikipedia says it was established by residents of moshavim in the region. Neither gazette names the founder.", "Hebrew Wikipedia says Srigim and other nearby settlements stand on the lands of Dayr al-Dubban, ʿAjjur and Qudna, citing a British army map of 1918."]};
PERIOD_ANCHORS[0] = {"site": "moshav", "status": "draft", "claim": "On the Survey of Palestine's index map, this ground lies within the village area of ʿAjjur.", shows:"A British Mandate administrative map, with village boundaries revised to December 1945. The settlement's gazette points and today's outline all fall inside the area marked for ʿAjjur, west of which lie Deir ed Dubban and Kidna. It shows village areas, not who owned each field.", "quote": "'Ajjur ... Survey of Palestine Jaffa. March 1940 Roads revised to 1941 Administrative Boundaries revised to December 1945.", "where": "Survey of Palestine, Palestine: Index to Villages & Settlements, 1:250,000, single sheet (Eran Laor Cartographic Collection, National Library of Israel, via Wikimedia Commons: File:Palestine,_Index_to_Villages_&_settlements,_1-250,000.jpg). Label and imprint as printed; the position was plotted at small scale and is approximate."};
const SITES = [
  {id:"moshav", at:[34.9358, 31.6770], side:"right", phases:[
    ...perPeriod(1500, 1960, {name:"(fields of ʿAjjur)", state:"active", blurb:"Village lands. Position: OpenStreetMap way 446957470 (today's moshav).", known:"consensus", basis:"Survey of Palestine index map, boundaries revised to December 1945 (Mandate period only)."}),
    ...perPeriod(1960, 2027, {name:"Srigim (Li-On)", state:"active", blurb:"The rural settlement. Position: OpenStreetMap way 446957470.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:1960, name:"Lands of ʿAjjur"},
  {from:1960, to:2027, name:"Srigim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"שריגים Srigim", lang:"Hebrew", when:"From 1960 (name decided by 27 November 1960)", anchor:"Government Names Committee, Yalkut HaPirsumim no. 829, 13 March 1961, p. 957."},
  {form:"לי-און Li-On", lang:"Hebrew", when:"1962–2002, the same settlement; since 2002 part of the name Srigim (Li-On)", anchor:"Government Names Committee, Yalkut HaPirsumim no. 5488, 2 February 2006, p. 1491."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "srigim", name: "Srigim", title: "Srigim through time",
  tri: [{t:"שריגים", lang:"he"}, {t:"سريغيم", lang:"ar"}, {t:"Srigim"}],
  center: [34.932, 31.678], zoom: 13.6, start: 0.6,
  labelAt: [34.9358, 31.6795], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Srigim · Li-On · שריגים"
});
})();
