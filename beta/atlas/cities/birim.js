// Kafr Birʿim / Baram: a Maronite Christian village in Upper Galilee near the Lebanese border, with an ancient synagogue;
// its people were told to leave in November 1948 with a promise of return; the Supreme Court ruled for them in 1951; the
// village was destroyed in September 1953; still empty. Started 23 Dec 2026 (first lean pass, city pipeline, round 1;
// 1948-villages subcategory). Removal stops "November 1948" and "September 1953", bare frames (dynamite rule).
// Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ancient village", from:200, to:640, ruler:"Rome, then Byzantium", tint:"#d2c4a8", note:"A Jewish village with a large stone synagogue, one of the best preserved in Galilee, and a second synagogue now lost (excavations and 19th-century records, to anchor)."},
  {name:"Village", from:640, to:1917, ruler:"The caliphates, Crusaders, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"Jewish pilgrims visit tombs here in the Middle Ages (to anchor). By the Ottoman period Birʿim is a Maronite Christian village (to anchor); when they came is still being researched."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"A Maronite village close to the new border with French Lebanon (1923). Its population in 1945 is to anchor."},
  {name:"November 1948", from:1948, to:1949, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"After the Israeli army takes Upper Galilee in Operation Hiram (October 1948), the people of Birʿim leave the village in November 1948 (to anchor). Why they left, what they were told and by whom is told differently; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Waiting to return", from:1949, to:1953, ruler:"Israel", tint:"#c9c0d8", note:"The villagers, now living in nearby Jish and elsewhere, ask to go home; in 1951 the case comes before Israel's Supreme Court (to anchor). Kibbutz Baram is founded on part of the land in 1949 (to anchor)."},
  {name:"September 1953", from:1953, to:1954, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"In September 1953 the village houses are destroyed (to anchor). How, why and on whose order is still being researched; nothing more is shown until each side's account is anchored."},
  {name:"Ruins and return camps", from:1954, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The church and the ruined houses stand beside the national park of the ancient synagogue; the villagers' descendants hold summer camps, weddings and burials in the village and keep asking to return; governments and committees have considered it again and again (to anchor). Popular culture and memory, on every side (to anchor)."}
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
  {id:"village", at:[35.4155, 33.0453], side:"right", phases:[
    ...perPeriod(200, 640, {name:"Birʿim (Jewish village)", state:"active", blurb:"Village with its synagogue. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(640, 1948, {name:"Kafr Birʿim", state:"active", blurb:"The village. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1948, 1954, {name:"Kafr Birʿim (emptied)", state:"ruin", blurb:"See the 1948 and 1953 stops.", known:"general", basis:"To anchor."}),
    ...perPeriod(1954, 2027, {name:"Kafr Birʿim (ruins and church)", state:"ruin", blurb:"Ruined village, church and synagogue park. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"baram", at:[35.4300, 33.0560], side:"left", phases:[
    ...perPeriod(1949, 2027, {name:"Baram (kibbutz)", state:"active", blurb:"Kibbutz founded 1949 on part of the land. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:200, to:2027, name:"Kafr Birʿim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"كفر برعم Kafr Birʿim", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"כפר ברעם Kfar Baram", lang:"Hebrew", when:"Ancient and today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "birim", name: "Kafr Birʿim", title: "Kafr Birʿim through time",
  tri: [{t:"כפר ברעם", lang:"he"}, {t:"كفر برعم", lang:"ar"}, {t:"Kafr Birʿim"}],
  center: [35.420, 33.049], zoom: 14.2, start: 0.6,
  labelAt: [35.4155, 33.0440], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kafr Birʿim · Kfar Baram"
});
})();
