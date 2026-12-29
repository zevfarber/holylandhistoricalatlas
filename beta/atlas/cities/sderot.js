// Sderot and Najd: the Arab village of Najd on the coastal plain east of Gaza, emptied in May 1948 (own stop, bare frame);
// Sderot, a development town founded 1951 near its lands; rocket and mortar fire from Gaza from 2001 (own period);
// 7 October 2023 (own event stop, DYNAMITE: bare frame) and the evacuation of the town that followed (own stop, bare frame).
// Started 27 Dec 2026 (first lean pass, city pipeline). Claude research 29 Dec 2026: VS 1945 and the 2023 evacuation anchored; 1948 and 7 October still bare frames. No quotes from memory.
(function(){

const STOPS = [
  {name:"Najd", from:1596, to:1917, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"A Muslim village on the plain east of Gaza, in the district of Gaza (Ottoman records and travellers, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Gaza district)", tint:"#d8b4b4", note:"A farming village of the Gaza district (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In May 1948 the people of Najd leave or are driven out, many to Gaza. Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Development town", from:1949, to:2001, ruler:"Israel", tint:"#b4c6e0", note:"A transit camp for immigrants is set up near Najd's lands in 1951 and grows into the town of Sderot, home to immigrants from North Africa, Kurdistan and Iran, and later from the former Soviet Union and Ethiopia (to anchor). Its music scene becomes known across Israel (to anchor)."},
  {name:"Under fire", from:2001, to:2023, ruler:"Israel", tint:"#c9c0d8", note:"From 2001 rockets and mortars fired from Gaza fall on Sderot; the town builds shelters at bus stops and playgrounds (to anchor). Each side's own words on the fire and the response are still being gathered."},
  {name:"7 October 2023", from:2023, to:2024, exact:true, event:true, ruler:"Israel", tint:"#d8a898", note:"On 7 October 2023 Hamas-led gunmen from Gaza enter Sderot and people are killed in the town and at its police station (to anchor). Each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Evacuation and return", from:2023, to:2026, exactFrom:true, ruler:"Israel", tint:"#c9c0d8", note:"From 10 October 2023 the state houses Sderot's elderly and those without family support in hotels, and from 14 October all the town's people, some 31,000, are offered the same; most leave for months (Knesset Research Center, November 2023). They come back from 2024 (dates to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "najd", "status": "draft", "claim": "The Government of Palestine's figures of 1945 count 620 Arabs in Najd, with 13,576 dunams of land.", shows:"The Mandate government's own village table, published in 1945: one line for Najd in the Gaza sub-district. The population is the government's estimate for the end of 1944.", "quote": "Najd  620  620  12,669  495  412  13,576", "where": "Government of Palestine, Village Statistics 1945, Gaza Sub-District, Table I, p. 46 of the facsimile edited by Sami Hadawi (1970) (columns: Arabs, total population; Arab-owned, Jewish-owned, public land, total dunams)."};
PERIOD_ANCHORS[6] = {"site": "sderot", "status": "draft", "claim": "After 7 October 2023 the state offered all of Sderot's roughly 31,000 people lodging away from the town, approved afterwards by Government Decision 988.", shows:"A Knesset Research and Information Center survey of November 2023, summing up the government's decisions: who was offered lodging and from when. It does not say how many actually left or when they returned.", "quote": "החל מה-14 באוקטובר, המענה הורחב לכלל התושבים, בהיקף כולל של 31,000 תושבים", "rtl": true, "trans": "From 14 October the provision was extended to all residents, some 31,000 residents in all.", "transNote": "AI translation (Claude)", "where": "Michal Lerer, Evacuation plans for the population, part 2: since the outbreak of the Iron Swords war (Hebrew), Knesset Research and Information Center, 12 November 2023, p. 13 (fs.knesset.gov.il). The sentence before: from 10 October lodging and hospitality were given to about 4,000 Sderot residents who were elderly or lacked family support, under the Defence Ministry's ‘Mashav Ruaḥ’ plan; Government Decision 988 of 23 October 2023 approved it after the fact.", "more": ["The return of Sderot's people in 2024 and the government decision behind it are still being researched."]};
const SITES = [
  {id:"najd", at:[34.5700, 31.5290], side:"left", phases:[
    ...perPeriod(1596, 1948, {name:"Najd", state:"active", blurb:"The village. Position approximate (Wikipedia coordinates).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of Najd", state:"ruin", blurb:"See the 1948 stop. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"sderot", at:[34.5943, 31.5313], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Sderot", state:"active", blurb:"The town. Position: OpenStreetMap relation 13481563.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1596, to:1949, name:"Najd"},
  {from:1949, to:2027, name:"Sderot"}
];

const EXTENTS = [];

const NAMES = [
  {form:"نجد Najd", lang:"Arabic", when:"Ottoman period to 1948", anchor:"To cite."},
  {form:"שדרות Sderot", lang:"Hebrew", when:"From 1951", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "sderot", name: "Sderot", title: "Sderot and Najd through time",
  tri: [{t:"שדרות", lang:"he"}, {t:"سديروت", lang:"ar"}, {t:"Sderot"}],
  center: [34.585, 31.530], zoom: 13.4, start: 0.5,
  labelAt: [34.5943, 31.5345], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Sderot · Najd · שדרות · نجد"
});
})();
