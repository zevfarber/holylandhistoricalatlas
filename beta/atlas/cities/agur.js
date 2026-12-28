// Agur / ʿAjjur: moshav in the Judean foothills (Elah valley area) founded 1950 on the lands of the Arab village of
// ʿAjjur, emptied in October 1948 (own removal stop, bare frame until every side is anchored). Zev asked, 25 Dec 2026,
// and noticed old stone houses near the moshav (likely ʿAjjur's remains: to anchor).
// Started 26 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village of ʿAjjur", from:1500, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#c9d4b0", note:"A large Muslim village in the foothills, with its lands and hamlets spread over the hills around (to anchor). 3,730 people are counted in 1945, with the hamlet of Khirbat ʿAmmuriya."},
  {name:"October 1948", from:1948, to:1949, exact:true, event:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In October 1948 Israeli forces take the area, and the people of ʿAjjur leave or are driven out (to anchor). How it happened is told differently; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Moshav Agur", from:1950, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Agur is founded in 1950 on ʿAjjur's lands; its first settlers, from Yemen, leave in the early 1950s and Jews from Kurdistan settle in their place (to anchor). A few stone houses of the old village still stand (to anchor). Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[0] = {"site": "village", "status": "draft", shows:"The figures of 1945 give ʿAjjur 3,730 people. Some seventy years earlier the British surveyors had seen a small village with olives.", "claim": "In 1945 ʿAjjur, with the hamlet of Khirbat ʿAmmuriya, has 3,730 people and more than 58,000 dunams of land.", "quote": "3,730  3,730  44,771  13,303  58,074", "where": "Government of Palestine, Village Statistics 1945, Hebron Sub-District, Table I, p. 50 of the facsimile edited by Sami Hadawi (1970) (row for ʿAjjur, which ‘includes’ Khirbat ʿAmmuriya; columns: Arabs, total population, Arab-owned land, public land, total dunams).", "also": [{"claim": "The Survey of Western Palestine, 1882.", "quote": "A small village with olives. It is supplied by cisterns.", "where": "C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs, vol. II (London, 1882), p. 414, ‘ʿAjjur (J u)’ (archive.org, surveyofwesternp02conduoft)."}]};
const SITES = [
  {id:"village", at:[34.9200, 31.6860], side:"right", phases:[
    ...perPeriod(1500, 1948, {name:"ʿAjjūr", state:"active", blurb:"The village. Position approximate.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"ʿAjjūr (ruins)", state:"ruin", blurb:"The village site and its remaining houses. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"moshav", at:[34.9129, 31.6971], side:"left", phases:[
    ...perPeriod(1950, 2027, {name:"Agur", state:"active", blurb:"The moshav. Position: OpenStreetMap way 82627912.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:1950, name:"ʿAjjur"},
  {from:1950, to:2027, name:"Agur"}
];

const EXTENTS = [];

const NAMES = [
  {form:"عجّور ʿAjjūr", lang:"Arabic", when:"Ottoman period to 1948", anchor:"To cite."},
  {form:"עגור Agur", lang:"Hebrew", when:"From 1950", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "agur", name: "Agur", title: "Agur and ʿAjjur through time",
  tri: [{t:"עגור", lang:"he"}, {t:"عجور", lang:"ar"}, {t:"Agur"}],
  center: [34.916, 31.691], zoom: 13.4, start: 0.6,
  labelAt: [34.9129, 31.6995], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Agur · ʿAjjur · عجور · עגור"
});
})();
