// Kiryat Gat, in the southern plain: a development town founded in 1954 on land of the Arab villages of al-Faluja and
// ʿIraq al-Manshiyya. Both were inside the "Faluja pocket", where an Egyptian brigade was besieged from October 1948 to
// the armistice of February 1949; their people left in 1949 (own exact stop, bare frame until every side is anchored).
// Not at biblical Gath (see the separate entry, Tell es-Safi).
// Started 1 Jan 2027 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Villages", from:1517, to:1948, ruler:"The Ottoman Empire, then the British Mandate (Gaza district)", tint:"#cdb8a2", note:"Two Arab villages of the southern plain, al-Faluja, a market village, and ʿIraq al-Manshiyya (Ottoman and Mandate records, to anchor)."},
  {name:"The Faluja pocket", from:1948, to:1949, exact:true, event:true, ruler:"War: Egypt's army holds the villages, surrounded by Israel's", tint:"#d8a898", note:"From October 1948 an Egyptian brigade is besieged here, in the villages, until the Israel–Egypt armistice of February 1949 lets it leave (to anchor)."},
  {name:"al-Faluja, 1949", from:1949, to:1950, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"After the armistice of 1949 the people of al-Faluja and ʿIraq al-Manshiyya leave their villages (to anchor). Why they left is told differently; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Town", from:1954, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"In 1954 Kiryat Gat is founded as the centre of the Lakhish region, settled by new immigrants (to anchor); later it grows into an industrial town. Popular culture and memory, on every side (to anchor)."}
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

const SITES = [
  {id:"town", at:[34.7691, 31.6079], side:"left", phases:[
    ...perPeriod(1954, 2027, {name:"Kiryat Gat", state:"active", blurb:"The town. Position: OpenStreetMap way 25650651.", known:"general", basis:"General knowledge."})
  ]},
  {id:"faluja", at:[34.744, 31.626], side:"left", phases:[
    ...perPeriod(1517, 1949, {name:"al-Faluja", state:"active", blurb:"The Arab village. Position approximate (to check).", known:"consensus", basis:"Village Statistics 1945 lists it (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Site of al-Faluja", state:"ruin", blurb:"See the 1949 stop. Position approximate (to check).", known:"general", basis:"To anchor."})
  ]},
  {id:"manshiyya", at:[34.786, 31.596], side:"right", phases:[
    ...perPeriod(1517, 1949, {name:"ʿIraq al-Manshiyya", state:"active", blurb:"The Arab village. Position approximate (to check).", known:"consensus", basis:"Village Statistics 1945 lists it (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Site of ʿIraq al-Manshiyya", state:"ruin", blurb:"See the 1949 stop. Position approximate (to check).", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:1954, name:"al-Faluja"},
  {from:1954, to:2027, name:"Kiryat Gat"}
];

const EXTENTS = [];

const NAMES = [
  {form:"קריית גת Kiryat Gat", lang:"Hebrew", when:"1954 to today", anchor:"To cite."},
  {form:"الفالوجة al-Fālūja", lang:"Arabic", when:"the village, to 1949", anchor:"To cite."},
  {form:"عراق المنشية ʿIrāq al-Manshiyya", lang:"Arabic", when:"the village, to 1949", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "kiryat-gat", name: "Kiryat Gat", title: "Kiryat Gat through time",
  tri: [{t:"קריית גת", lang:"he"}, {t:"كريات جات", lang:"ar"}, {t:"Kiryat Gat"}],
  center: [34.765, 31.61], zoom: 13, start: 0.5,
  labelAt: [34.7691, 31.6050], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kiryat Gat · al-Faluja · ʿIraq al-Manshiyya · קריית גת · الفالوجة"
});
})();
