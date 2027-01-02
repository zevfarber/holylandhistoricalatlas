// Even Yehuda, in the central Sharon: a moshava founded in 1932 and named after Eliezer Ben-Yehuda.
// Its Arab and Bedouin neighbours in 1948: own exact stop, bare frame until every side is anchored.
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Sharon lands", from:1517, to:1932, ruler:"The Ottoman Empire, then the British", tint:"#cdb8a2", note:"Sandy hills and farmland of the central Sharon, with Arab villages and Bedouin encampments around (which ones, to anchor)."},
  {name:"Moshava", from:1932, to:1948, exactFrom:true, ruler:"The British Mandate (Tulkarm subdistrict)", tint:"#d8b4b4", note:"In 1932 the Bnei Binyamin association, sons of the first Jewish settlers, founds a farming village on bought land and names it after Eliezer Ben-Yehuda, who revived spoken Hebrew (JTA, 1932). In 1945 it has 640 people (Village Statistics)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"The war of 1948 reaches the Sharon. Even Yehuda's nearest Arab neighbours are the people of Ghabat Kafr Sur, with Bedouin groups there, and further off Miska and Tabsur (Village Statistics 1945; Survey of Palestine gazetteer, 1948). How each left is told differently; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Even Yehuda grows as a local council of the Sharon (to anchor). Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[1] = {"site": "town", "status": "draft", "claim": "In 1932 the Bnei Binyamin association, of sons of the first Jewish settlers, announces a colony on about 3,000 dunams, named for Eliezer Ben-Yehuda; in 1945 it has 640 people.", "shows": "A Jewish news agency's report that the colony is being started, June 1932.", "quote": "The B’nai Benjamin Organisation, which consists of sons of the first Jewish colonists in Palestine, is starting a fourth colony in addition to its three existing colonies, Ben Aharon, Herzlia and Nathania, which will be known as Yehudia, in commemoration of the famous Hebrew lexicographer, Eliezer Ben Yehuda", "where": "JTA Daily News Bulletin, 9 June 1932, p. 4, dispatch from Jerusalem of 31 May 1932 (‘Yehudia’ as printed; its figures are plans). The founders' museum dates the settlers' arrival to Hanukkah 1932. The same report: ‘about 3,000 dunams’, ‘situated between Tel Mond in the southeast and Nathania in the north-west’. From whom the land was bought is not said.", "also": [{"claim": "VILLAGE STATISTICS, 1945.", "shows": "The Mandate government's village list of 1945: Even Yehuda's line in the Tulkarm sub-district table.", "quote": "Even Yehuda   640   640   102   4,311   237   4,650", "trans": "Even Yehuda: population, Jews 640, total 640; land in dunams, Arab-owned 102, Jewish-owned 4,311, public (in Hadawi's grouping) 237, total 4,650.", "where": "Government of Palestine, Village Statistics, 1945, as reprinted by Sami Hadawi (PLO Research Center, Beirut, 1970), Tulkarm Sub-District, Table I, p. 74. The original edition (Government of Palestine, 1945), Tulkarm Sub-District, p. 20, no. 21, has the same figures; the 237 dunams are roads, railways, rivers and lakes. On the same page: Ghabat Kafr Sur, the nearest Arab neighbour, 740 Moslems."}]};

const SITES = [
  {id:"town", at:[34.8868, 32.2725], side:"right", phases:[
    ...perPeriod(1932, 2027, {name:"Even Yehuda", state:"active", blurb:"The moshava, later a local council. Position: OpenStreetMap relation 1395619.", known:"general", basis:"General knowledge."})
  ]},
  {id:"land", at:[34.8868, 32.2725], side:"left", phases:[
    ...perPeriod(1517, 1932, {name:"(no village yet)", state:"active", blurb:"The land before the moshava. Position: OpenStreetMap relation 1395619.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1932, to:2027, name:"Even Yehuda"}
];

const EXTENTS = [];

const NAMES = [
  {form:"אבן יהודה Even Yehuda", lang:"Hebrew", when:"1932 to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "even-yehuda", name: "Even Yehuda", title: "Even Yehuda through time",
  tri: [{t:"אבן יהודה", lang:"he"}, {t:"إيفن يهودا", lang:"ar"}, {t:"Even Yehuda"}],
  center: [34.8868, 32.2725], zoom: 14, start: 0.5,
  labelAt: [34.8868, 32.2750], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Even Yehuda · אבן יהודה"
});
})();
