// Srigim (Li-On): moshav in the Judean foothills (Elah valley area) founded 1960 on former lands of the Arab village of
// ʿAjjur (twin of agur.js, whose 1948 removal stop is the main one; here a bare frame too). Antiquities of Khirbet Srigim
// to check. Zev asked, 25 Dec 2026.
// Started 26 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Lands of ʿAjjur", from:1500, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#c9d4b0", note:"Hills and fields of the village of ʿAjjur, which lies about 2 km to the west (to anchor). Ancient ruins on the hills around (surveys, to anchor)."},
  {name:"October 1948", from:1948, to:1949, exact:true, event:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In October 1948 Israeli forces take the area, and the people of ʿAjjur leave or are driven out (to anchor; see Agur). How it happened is told differently; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Moshav Srigim", from:1960, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Srigim is founded in 1960 by the Jewish Agency as a centre for the moshavim around it, on land that belonged to ʿAjjur, and by some accounts also Dayr al-Dubban and Qudna (to anchor). From 1962 it is called Li-On, and from 2002 Srigim (Li-On) (to anchor). Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "moshav", "status": "draft", "role": "bible", shows:"The Bible verse from which the settlement takes its name, the branches (sarigim) of a vine in the butler's dream. The government's naming notices of 1961 and 1962 are cited but not yet read here.", "claim": "The settlement founded in 1960 is named Srigim, ‘vine branches’, after a verse of Genesis.", "quote": "And in the vine were three branches: and it was as though it budded, and her blossoms shot forth; and the clusters thereof brought forth ripe grapes", "where": "Genesis 40:10 (King James Version); the Hebrew word for ‘branches’ is sarigim.", "more": ["Hebrew Wikipedia cites the naming notices in Yalkut HaPirsumim no. 829 (13 March 1961, p. 957: Srigim) and no. 971 (12 November 1962, p. 191: renamed Li-On after a Jewish donor); the name ‘Srigim (Li-On)’ was adopted in 2002 (wording of the notices not seen). It also says Srigim and nearby places stand on the lands of three villages whose people fled or were driven out in 1948: Dayr al-Dubban, ʿAjjur and Qudna, citing a British army map of 1918."]};
const SITES = [
  {id:"moshav", at:[34.9358, 31.6770], side:"right", phases:[
    ...perPeriod(1500, 1960, {name:"(fields of ʿAjjur)", state:"active", blurb:"Village lands. Position: OpenStreetMap way 446957470 (today's moshav).", known:"consensus", basis:"Mandate land records (to cite)."}),
    ...perPeriod(1960, 2027, {name:"Srigim (Li-On)", state:"active", blurb:"The moshav. Position: OpenStreetMap way 446957470.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:1960, name:"Lands of ʿAjjur"},
  {from:1960, to:2027, name:"Srigim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"שריגים Srigim", lang:"Hebrew", when:"From 1960", anchor:"To cite."},
  {form:"לי-און Li-On", lang:"Hebrew", when:"Today, the community beside the moshav", anchor:"To cite."}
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
