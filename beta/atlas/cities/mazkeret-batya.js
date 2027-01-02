// Mazkeret Batya, south of Rehovot: the moshava of Ekron, founded in 1883 by Jews from Russia with Baron Edmond de
// Rothschild's support, renamed for his mother. Neighbour: the Arab village of ʿAqir, emptied in 1948 (own exact stop,
// bare frame until every side is anchored); Kiryat Ekron was later built on its site.
// Started 1 Jan 2027 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"ʿAqir", from:1517, to:1883, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"An Arab village of the plain, ʿAqir, whose name many scholars link with ancient Ekron (Ottoman records and travellers, to anchor; the ancient city itself is now placed at Tel Miqne, further south)."},
  {name:"Ekron, the moshava", from:1883, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"In 1883 Jewish farmers from Russia found the moshava of Ekron on land bought near ʿAqir, with Baron Edmond de Rothschild's support; it is renamed Mazkeret Batya after his mother (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The moshava and the village of ʿAqir side by side (Mandate records, to anchor)."},
  {name:"ʿAqir, 1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In 1948 the people of ʿAqir leave or are driven out (to anchor). Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Mazkeret Batya grows into a local council; Kiryat Ekron is built on the site of ʿAqir (to anchor). Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[2] = {"site": "aqir", "status": "draft", "claim": "In 1945 the Mandate government counts 2,480 Arabs at ʿAqir and 450 Jews at Mazkeret Batya (Eqron), side by side.", "shows": "The government's own village list of 1945: its lines for ʿAqir and for the moshava, Ramle sub-district.", "quote": "‘Aqir   2,480   2,480   11,322   3,222   1,281   15,825", "trans": "ʿAqir: population, Arabs 2,480, total 2,480; land in dunams, Arab-owned 11,322, Jewish-owned 3,222, public 1,281, total 15,825.", "where": "Government of Palestine, Village Statistics, 1945, as reprinted by Sami Hadawi (PLO Research Center, Beirut, 1970), Ramle Sub-District, Table I, p. 66. The page in the original 1945 edition is still to check.", "also": [{"claim": "THE SAME LIST, THE MOSHAVA.", "shows": "The same table's line for Mazkeret Batya, under its other name Eqron.", "quote": "Mazkeret Batyah (‘Eqron)   450   450   8,306   299   8,605", "trans": "Mazkeret Batya (Eqron): population, Jews 450, total 450; land in dunams, Jewish-owned 8,306, public 299, total 8,605.", "where": "Same, p. 66."}], "more": ["Hadawi's reprint of Village Statistics 1945 (Ramle Sub-District, Table I)."]};

const SITES = [
  {id:"town", at:[34.8560, 31.8422], side:"right", phases:[
    ...perPeriod(1883, 2027, {name:"Mazkeret Batya", state:"active", blurb:"The moshava, first called Ekron. Position: OpenStreetMap way 647748071.", known:"general", basis:"General knowledge."})
  ]},
  {id:"aqir", at:[34.8233, 31.8608], side:"left", phases:[
    ...perPeriod(1517, 1948, {name:"ʿAqir", state:"active", blurb:"The Arab village. Position: that of Kiryat Ekron, built on its site (OpenStreetMap relation 1381394; approximate).", known:"consensus", basis:"Village Statistics 1945 lists it (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of ʿAqir (Kiryat Ekron)", state:"active", blurb:"See the 1948 stop. Kiryat Ekron stands here today.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:1883, name:"ʿAqir"},
  {from:1883, to:2027, name:"Mazkeret Batya"}
];

const EXTENTS = [];

const NAMES = [
  {form:"מזכרת בתיה Mazkeret Batya", lang:"Hebrew", when:"from the 1880s to today", anchor:"To cite."},
  {form:"עקרון Ekron", lang:"Hebrew", when:"1883, the first name", anchor:"To cite."},
  {form:"عاقر ʿĀqir", lang:"Arabic", when:"Ottoman to 1948 (the village)", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "mazkeret-batya", name: "Mazkeret Batya", title: "Mazkeret Batya through time",
  tri: [{t:"מזכרת בתיה", lang:"he"}, {t:"مزكيرت باتيا", lang:"ar"}, {t:"Mazkeret Batya"}],
  center: [34.84, 31.851], zoom: 13.5, start: 0.5,
  labelAt: [34.8560, 31.8395], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Mazkeret Batya · Ekron · ʿAqir · מזכרת בתיה · عاقر"
});
})();
