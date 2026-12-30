// Saʿsaʿ / Sasa: Upper Galilee village; Ottoman village; Mandate village (Safad district); the Palmach raid of February 1948
// and the capture in Operation Hiram, October 1948 (one exact 1948 stop, bare frame: dynamite); Kibbutz Sasa from 1949.
// Started 28 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village high in Upper Galilee, near Jabal al-Jarmaq (Mount Meron), in the district of Safad (Ottoman register and 19th-century travellers, to anchor)."},
  {name:"British", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate (Safad district)", tint:"#d8b4b4", note:"A village of the Safad district on the road from Safad to the Lebanese border: about 1,130 people in 1945 (Village Statistics)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, at the end of the British Mandate, then the State of Israel", tint:"#d6c2a0", note:"Two events: a Palmach raid on the village in February 1948, and its capture in Operation Hiram at the end of October 1948, after which its people are no longer there. Accounts of both differ; nothing more is shown until each side is anchored in its own words."},
  {name:"Kibbutz Sasa", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Kibbutz Sasa is founded on the village's land in 1949 (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "village", "status": "draft", "claim": "In 1945 Saʿsaʿ has about 1,130 Arab inhabitants and 14,796 dunams of land.", shows:"The Mandate government's own village survey of 1945, compiled by its Department of Statistics: rounded estimates of people and land, village by village.", "quote": "Sa'sa'  1,130  1,130  12,822  1,974  14,796", "where": "Government of Palestine, Village Statistics 1945, Safad Sub-District, Table I (population: Arabs, total; land in dunams: Arab, public, total), as reprinted in S. Hadawi, Village Statistics 1945 (PLO Research Center, 1970), p. 71."};
const SITES = [
  {id:"village", at:[35.3950, 33.0269], side:"left", phases:[
    ...perPeriod(1500, 1948, {name:"Saʿsaʿ", state:"active", blurb:"The village. Position approximate, at Kibbutz Sasa (OpenStreetMap relation 21252010).", known:"consensus", basis:"Village Statistics 1945 (Mandate records)."}),
    ...perPeriod(1948, 1949, {name:"Saʿsaʿ", state:"active", blurb:"The village in 1948. Position approximate.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"Kibbutz Sasa", state:"active", blurb:"Kibbutz founded 1949 on the village's land. Position: OpenStreetMap relation 21252010.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:1949, name:"Saʿsaʿ"},
  {from:1949, to:2027, name:"Sasa"}
];

const EXTENTS = [];

const NAMES = [
  {form:"سعسع Saʿsaʿ", lang:"Arabic", when:"Ottoman to 1948", anchor:"To cite."},
  {form:"סאסא Sasa", lang:"Hebrew", when:"1949 to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "sasa", name: "Saʿsaʿ / Sasa", title: "Saʿsaʿ and Sasa through time",
  tri: [{t:"סאסא", lang:"he"}, {t:"سعسع", lang:"ar"}, {t:"Saʿsaʿ"}],
  center: [35.395, 33.027], zoom: 14, start: 0.5,
  labelAt: [35.3950, 33.0300], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Saʿsaʿ · Sasa · סאסא · سعسع"
});
})();
