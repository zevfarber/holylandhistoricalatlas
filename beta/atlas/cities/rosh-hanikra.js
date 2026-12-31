// Rosh HaNikra / Ras al-Naqura: the white chalk cliff on the coast where today's Israel–Lebanon border meets the sea,
// the "Ladder of Tyre" of ancient writers; the coast road, the British railway tunnels of 1942, the Night of the Bridges
// (June 1946), the Israel–Lebanon armistice signed at the border post (March 1949); al-Bassa, the Arab village inland,
// emptied in May 1948 (own exact stop, bare frame until every side is anchored); Kibbutz Rosh HaNikra (1949).
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ladder of Tyre", from:-100, to:640, ruler:"The Hasmoneans and Herod's line, Rome, then Byzantium", tint:"#c5b1d8", note:"Ancient writers call the headland where the hills meet the sea the Ladder of Tyre, the narrow pass on the coast road north from Acre (Josephus and others, to anchor)."},
  {name:"Coast road", from:640, to:1917, ruler:"The caliphates, the Crusaders, the Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The cliff path stays the main road along the coast between Acre and Tyre (travellers, to anchor). Inland, the village of al-Bassa (to anchor)."},
  {name:"Railway", from:1917, to:1946, ruler:"British military rule, then the British Mandate; from 1923 the border with French Lebanon", tint:"#d8b4b4", note:"The border between the British and French mandates, drawn in the early 1920s, runs over the headland (to anchor). In 1941–42 British and Commonwealth army engineers cut railway tunnels through the cliff for the line from Haifa to Beirut (to anchor). In 1945 al-Bassa has about 2,950 people (Village Statistics, to anchor)."},
  {name:"Night of the Bridges", from:1946, to:1947, exact:true, event:true, ruler:"The British Mandate", tint:"#d8a898", note:"On the night of 16–17 June 1946 the Palmach blows up bridges on the borders of Palestine, among them the railway bridge at Rosh HaNikra (to anchor). Each side's own words are being gathered."},
  {name:"al-Bassa, 1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In May 1948 Israeli forces take al-Bassa, and its people leave or are driven out, many to Lebanon (to anchor). Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Armistice", from:1949, to:1950, exact:true, event:true, ruler:"Israel; Lebanon to the north", tint:"#d8a898", note:"On 23 March 1949 Israel and Lebanon sign their armistice agreement at Ras al-Naqura (to anchor). Kibbutz Rosh HaNikra is founded the same year (to anchor)."},
  {name:"Border", from:1950, to:2026, ruler:"Israel; Lebanon to the north", tint:"#b4c6e0", note:"The border crossing stays closed to ordinary traffic; the sea grottoes become a tourist site with a cable car (to anchor). The UN force in Lebanon meets the two sides at the crossing at times (to anchor). Popular culture and memory, on every side (to anchor)."}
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
  {id:"cliff", at:[35.105, 33.093], side:"left", phases:[
    ...perPeriod(-100, 1917, {name:"Ladder of Tyre (Ras al-Naqura)", state:"active", blurb:"The headland and the coast road over it. Position approximate.", known:"consensus", basis:"Ancient writers and travellers (to cite)."}),
    ...perPeriod(1917, 2027, {name:"Rosh HaNikra / Ras al-Naqura", state:"active", blurb:"The cliff, the railway tunnels and the border crossing. Position approximate.", known:"general", basis:"General knowledge."})
  ]},
  {id:"kibbutz", at:[35.1151, 33.0857], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Kibbutz Rosh HaNikra", state:"active", blurb:"Founded 1949. Position: OpenStreetMap relation 21217786.", known:"general", basis:"General knowledge."})
  ]},
  {id:"bassa", at:[35.142, 33.075], side:"right", phases:[
    ...perPeriod(640, 1948, {name:"al-Bassa", state:"active", blurb:"Arab village of Muslims and Christians inland from the cliff. Position approximate (to check).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of al-Bassa", state:"ruin", blurb:"See the 1948 stop; Shlomi was built near it (to anchor). Position approximate (to check).", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:1917, name:"Ladder of Tyre"},
  {from:1917, to:2027, name:"Rosh HaNikra"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ראש הנקרה Rosh HaNikra", lang:"Hebrew", when:"Today", anchor:"To cite."},
  {form:"رأس الناقورة Raʾs al-Nāqūra", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"Ladder of Tyre (Greek Klimax Tyriōn)", lang:"Greek", when:"Antiquity", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "rosh-hanikra", name: "Rosh HaNikra", title: "Rosh HaNikra through time",
  tri: [{t:"ראש הנקרה", lang:"he"}, {t:"رأس الناقورة", lang:"ar"}, {t:"Rosh HaNikra"}],
  center: [35.12, 33.085], zoom: 13, start: 0.5,
  labelAt: [35.105, 33.096], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Rosh HaNikra · Ras al-Naqura · Ladder of Tyre · ראש הנקרה · رأس الناقورة"
});
})();
