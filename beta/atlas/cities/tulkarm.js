// Tulkarm: West Bank town on the edge of the Sharon plain; Ottoman town and district seat; Mandate town with the Kadoorie
// agricultural school (1930s); front line 1948 and refugee camps (Tulkarm, Nur Shams); Jordanian rule; 1967 (frame);
// Israeli rule, then the Palestinian Authority (Area A); the barrier; 2025: the camps emptied (dynamite bare frame).
// Started 28 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ottoman town", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A town where the hills of Samaria meet the coastal plain, on the road from Nablus to the coast; later the seat of a district (to anchor)."},
  {name:"British", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate (Tulkarm district)", tint:"#d8b4b4", note:"A district town. The Kadoorie agricultural school opens here in the 1930s, beside its twin for Jewish pupils at Mount Tabor (to anchor). The town is a centre of the revolt of 1936–39 (to anchor)."},
  {name:"1948–49", from:1948, to:1950, exactFrom:true, ruler:"War; Iraqi, then Jordanian forces hold the line", tint:"#d6c2a0", note:"The front line runs just west of the town; under the armistice of 1949 much of its land in the plain falls on Israel's side (to anchor). Refugees from the coastal villages come to the town, and two camps are set up, Tulkarm and Nur Shams (to anchor)."},
  {name:"Jordanian rule", from:1950, to:1967, exactTo:true, ruler:"Jordan", tint:"#c8b9a8", note:"Part of the West Bank under Jordan (to anchor)."},
  {name:"1967", from:1967, to:1968, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In June 1967 Israeli forces take the town. Whether people left or were made to leave is still being researched, and nothing more is shown until each side is anchored in its own words."},
  {name:"Israeli rule, then the Palestinian Authority", from:1968, to:2025, ruler:"Israel (military government); from 1995 the Palestinian Authority in the town (Area A)", tint:"#b4c6e0", note:"Under the Oslo II agreement of 1995 the town passes to the Palestinian Authority (to anchor). In the second intifada Israel builds its barrier along the town's west side (to anchor)."},
  {name:"2025", from:2025, to:2026, exact:true, ruler:"The Palestinian Authority; Israeli forces in the camps", tint:"#d8a898", note:"In 2025 the people of the Tulkarm and Nur Shams camps leave or are driven out during an Israeli military operation. Accounts differ; nothing more is shown until each side is anchored in its own words."}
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
  {id:"town", at:[35.0276, 32.3111], side:"left", phases:[
    ...perPeriod(1517, 2027, {name:"Tulkarm", state:"active", blurb:"The town. Position: OpenStreetMap relation 19747818.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."})
  ]},
  {id:"tulkarm-camp", at:[35.0353, 32.3138], side:"right", phases:[
    ...perPeriod(1950, 2027, {name:"Tulkarm camp", state:"active", blurb:"Refugee camp. Position: OpenStreetMap relation 12087672.", known:"general", basis:"General knowledge."})
  ]},
  {id:"nur-shams", at:[35.0586, 32.3190], side:"right", phases:[
    ...perPeriod(1950, 2027, {name:"Nur Shams camp", state:"active", blurb:"Refugee camp east of the town. Position approximate (OpenStreetMap, camp post office).", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:2027, name:"Tulkarm"}
];

const EXTENTS = [];

const NAMES = [
  {form:"طولكرم Ṭūlkarm", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"טולכרם Tulkarm", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tulkarm", name: "Tulkarm", title: "Tulkarm through time",
  tri: [{t:"טולכרם", lang:"he"}, {t:"طولكرم", lang:"ar"}, {t:"Tulkarm"}],
  center: [35.038, 32.314], zoom: 13.4, start: 0.5,
  labelAt: [35.0276, 32.3150], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tulkarm · Ṭūlkarm · טולכרם · طولكرم"
});
})();
