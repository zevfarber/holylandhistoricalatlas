// Sharm el-Sheikh / Ofira: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass, at Zev's request).
// The bay at the southern tip of Sinai, guarding the Straits of Tiran. Hard items for Grok (brief sharm): the closures of the
// Straits (1950s; May 1967) in each side's words, and the departure of Ofira's Israeli residents in April 1982 (bare frame),
// plus a check on the Muzeina Bedouin. Routine stops: sharm-routine (HELD for ChatGPT).
// Positions from OpenStreetMap (Sharm el-Maya, Naama Bay, Ras Nasrani); approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Egyptian Sinai", from:1906, to:1956, ruler:"Egypt (under British control until 1922; the Sinai line of 1906)", tint:"#d8c4b4", note:"A sheltered anchorage on the Red Sea coast at the southern tip of Sinai, near Bedouin lands. Who lived here before the 20th century is not known here yet. From about 1950 Egyptian guns at Ras Nasrani, north of the bay, command the Straits of Tiran; Egypt bars Israeli shipping to Eilat. Each side's words on the closure are being gathered."},
  {name:"Suez War", from:1956, to:1957, exact:true, ruler:"Israel (November 1956 – March 1957)", tint:"#d8b4b4", note:"In the war of October–November 1956 Israel takes Sinai and Sharm el-Sheikh. Under American and UN pressure it withdraws in March 1957."},
  {name:"UN force", from:1957, to:1967, ruler:"Egypt, with the UN Emergency Force (UNEF) at Sharm el-Sheikh", tint:"#d8c4b4", note:"UN troops are stationed at Sharm el-Sheikh, and the Straits stay open to Israeli shipping."},
  {name:"1967", from:1967, to:1968, exact:true, ruler:"Egypt, then Israel (June 1967)", tint:"#d8b4b4", note:"In May 1967 the UN force leaves at Egypt's request, and Egypt announces the closure of the Straits of Tiran to Israeli shipping; Israel had called such a closure a cause for war. In the war of June 1967 Israel takes Sharm el-Sheikh. Each side's words on the closure are being gathered."},
  {name:"Ofira", from:1968, to:1982, ruler:"Israel (military government of Sinai; contested)", tint:"#c9c0d8", note:"Israel builds a town, Ofira, above the bay, a naval base, an airfield and the resort of Naʿama Bay (Neviot is further north). The Egypt–Israel peace treaty of 1979 returns Sinai to Egypt. An Israeli song about Sharm el-Sheikh from these years becomes a popular folk song (to anchor). The terms used for this rule are contested."},
  {name:"April 1982", from:1982, to:1983, exact:true, ruler:"Israel, then Egypt (25 April 1982)", tint:"#d6c2a0", note:"Sinai is handed back to Egypt, and Ofira's Israeli residents leave. How this went is still to anchor; each side's account is being gathered."},
  {name:"Egyptian resort city", from:1983, to:2026, ruler:"Egypt (South Sinai Governorate)", tint:"#d8c4b4", note:"Sharm el-Sheikh grows into a resort city and a venue for international meetings. On 23 July 2005 bombings in the town kill many people."}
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

const PERIOD_ANCHORS = [null, null, null, null, null, null, null];

const SITES = [
  {id:"bay", at:[34.2820, 27.8590], side:"left", phases:[
    ...perPeriod(1906, 1968, {name:"Sharm el-Sheikh (bay)", state:"active", blurb:"The anchorage; military posts from 1950s. Position approximate.", known:"consensus", basis:"General knowledge; to anchor."}),
    ...perPeriod(1968, 1982, {name:"Ofira", state:"active", blurb:"Israeli town above the bay. Position approximate.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1982, 1983, {name:"Ofira (1982)", state:"active", blurb:"Handed to Egypt: see the 1982 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1983, 2027, {name:"Sharm el-Sheikh (old town)", state:"active", blurb:"Old Sharm, by the bay.", basis:"General knowledge."})
  ]},
  {id:"nasrani", at:[34.4161, 27.9647], side:"right", phases:[
    ...perPeriod(1950, 1967, {name:"Ras Nasrani (Egyptian guns)", state:"active", blurb:"Coastal battery over the Straits of Tiran. Position approximate.", known:"consensus", basis:"General knowledge; to anchor (brief sharm)."})
  ]},
  {id:"naama", at:[34.3267, 27.9133], side:"right", phases:[
    ...perPeriod(1968, 1982, {name:"Naʿama Bay (Israeli resort)", state:"active", blurb:"Resort begun under Israeli rule.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1982, 2027, {name:"Naama Bay", state:"active", blurb:"Resort district of Sharm el-Sheikh.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1906, to:1968, name:"Sharm el-Sheikh"},
  {from:1968, to:1982, name:"Ofira · Sharm el-Sheikh"},
  {from:1982, to:2027, name:"Sharm el-Sheikh"}
];

const EXTENTS = [];

const NAMES = [
  {form:"شرم الشيخ Sharm el-Sheikh", lang:"Arabic", when:"Modern", anchor:"Egyptian and British maps (to cite); the meaning, ‘the bay of the sheikh’, is to check."},
  {form:"אופירה Ofira", lang:"Hebrew", when:"1968–1982", anchor:"Israeli government decision (to quote)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "sharm", name: "Sharm el-Sheikh", title: "Sharm el-Sheikh through time",
  tri: [{t:"שארם א-שייח' · אופירה", lang:"he"}, {t:"شرم الشيخ", lang:"ar"}, {t:"Sharm el-Sheikh"}],
  center: [34.3400, 27.9100], zoom: 11.4, start: 0.1, mapAt: [34.2820, 27.8590],
  labelAt: [34.2700, 27.8700], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Sharm el-Sheikh · Ofira"
});
})();
