// Luzit / Dayr al-Dubban: moshav in the Judean foothills (Adullam area) founded 1955 on the north-east lands of the
// Arab village of Dayr al-Dubban, emptied in October 1948 (own removal stop, bare frame until every side is anchored).
// Bell caves with early Islamic inscriptions (to anchor). Zev asked for it, 25 Dec 2026.
// Started 26 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Bell caves", from:600, to:1000, ruler:"The Byzantine Empire, then the caliphates", tint:"#d2c4a8", note:"Large bell-shaped quarry caves are cut into the chalk here, like those of Beit Guvrin; some walls carry early Islamic inscriptions in Arabic (surveys, to anchor)."},
  {name:"Village of Dayr al-Dubban", from:1500, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#c9d4b0", note:"A Muslim village where the Judean foothills meet the plain (to anchor). About 730 people are counted in 1945 (Village Statistics, to anchor)."},
  {name:"October 1948", from:1948, to:1949, exact:true, event:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In October 1948 Israeli forces take the area, and the people of Dayr al-Dubban leave or are driven out (to anchor). How it happened is told differently; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Moshav Luzit", from:1955, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Luzit is founded in 1955 by immigrants from North Africa, first under the name Dir Duban Bet, on the village's lands (to anchor). The caves are now a nature site (to anchor). Popular culture and memory, on every side (to anchor)."}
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
  {id:"caves", at:[34.9099, 31.6825], side:"left", phases:[
    ...perPeriod(600, 1000, {name:"Bell caves", state:"active", blurb:"Bell cave and columbarium. Position: OpenStreetMap node 7921363785.", known:"consensus", basis:"Surveys (to cite)."}),
    ...perPeriod(1000, 2027, {name:"Bell caves", state:"ruin", blurb:"Bell cave and columbarium. Position: OpenStreetMap node 7921363785.", known:"consensus", basis:"Surveys (to cite)."})
  ]},
  {id:"village", at:[34.9067, 31.6830], side:"right", phases:[
    ...perPeriod(1500, 1948, {name:"Dayr al-Dubbān", state:"active", blurb:"The village. Position approximate.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Dayr al-Dubbān (ruins)", state:"ruin", blurb:"The village site. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"moshav", at:[34.8877, 31.6878], side:"right", phases:[
    ...perPeriod(1955, 2027, {name:"Luzit", state:"active", blurb:"The moshav. Position: OpenStreetMap way 82627728.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:600, to:1955, name:"Dayr al-Dubban"},
  {from:1955, to:2027, name:"Luzit"}
];

const EXTENTS = [];

const NAMES = [
  {form:"دير الدبان Dayr al-Dubbān", lang:"Arabic", when:"Ottoman period to 1948", anchor:"To cite."},
  {form:"לוזית Luzit", lang:"Hebrew", when:"From 1955", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "luzit", name: "Luzit", title: "Luzit and Dayr al-Dubban through time",
  tri: [{t:"לוזית", lang:"he"}, {t:"دير الدبان", lang:"ar"}, {t:"Luzit"}],
  center: [34.898, 31.684], zoom: 13.4, start: 0.75,
  labelAt: [34.8877, 31.6905], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Luzit · Dayr al-Dubban · دير الدبان · לוזית"
});
})();
