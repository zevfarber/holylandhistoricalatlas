// ʿAyn Hawd / Ein Hod: an Arab village on Mount Carmel's western slope, held by the Abu al-Hayja family by tradition since
// Saladin's time; emptied in 1948; Ein Hod artists' village from 1953 in its houses; some villagers rebuilt ʿAyn Hawd
// higher up the hill, unrecognized until the 1990s. Started 23 Dec 2026 (first lean pass, city pipeline, round 2).
// Removal stop "1948": bare frame. Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1190, to:1948, ruler:"The Ayyubids, Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"By family tradition the village was granted to Ḥusām al-Dīn Abu al-Hayjāʾ, an officer of Saladin, whose descendants lived here (to anchor). It appears in Ottoman registers and British village statistics (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"Israel", tint:"#d8a898", note:"The people of ʿAyn Hawd leave or are driven out in the fighting of 1948. Accounts differ; each side's own words are being gathered."},
  {name:"Two villages", from:1949, to:1992, ruler:"Israel", tint:"#b4c6e0", note:"Artists led by Marcel Janco settle in the old houses in 1953 and found Ein Hod (to anchor). Some of the former villagers stay nearby and build a new ʿAyn Hawd up the hill, without recognition, roads or power for decades (to anchor)."},
  {name:"Recognition", from:1992, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The new ʿAyn Hawd is recognized on paper in 1992 and fully in 2005, its head says; the first house is connected to the grid in 2007. Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[3] = {"site": "new", "status": "draft", shows:"The head of the village dates full recognition to 2005. The Interior Ministry says that the residents' own objections held up the plan.", "claim": "The villagers' new ʿAyn Hawd, up the hill from the old village, was recognized on paper in 1992 and fully only in 2005; in 2007 the first house was connected to the electricity grid.", "quote": "The state didn't recognise the village until 1992 - and that was only on paper. Only in 2005 did we get full recognition.", "where": "Muhammad Abu al-Hayja, head of the village, to IRIN (The New Humanitarian), 5 August 2007. The article says his grandfather and 35 other displaced families founded the new village about 2 km up the mountain after the villagers were not allowed back.", "also": [{"claim": "THE ISRAELI GOVERNMENT.", "quote": "it took many years for the master plan to be approved, mainly because of residents' complaints", "where": "A spokeswoman of the Ministry of the Interior, same article. An Israeli official called recognition a ‘political matter’ that ‘was solved in the 1990s’."}], "more": ["The government decision or plan that recognized the village, with its date and number, is still to come."]};

const SITES = [
  {id:"old", at:[34.9826, 32.7005], side:"left", phases:[
    ...perPeriod(1190, 1948, {name:"ʿAyn Hawd", state:"active", blurb:"The village. Position approximate.", known:"general", basis:"To anchor."}),
    ...perPeriod(1953, 2027, {name:"Ein Hod", state:"active", blurb:"Artists' village in the old houses. Position: OpenStreetMap relation 21252488.", known:"general", basis:"To anchor."})
  ]},
  {id:"new", at:[34.9995, 32.6915], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"ʿAyn Hawd (new)", state:"active", blurb:"The villagers' new village. Position: OpenStreetMap relation 21252199.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1190, to:1949, name:"ʿAyn Hawd"},
  {from:1949, to:2027, name:"Ein Hod and ʿAyn Hawd"}
];

const EXTENTS = [];

const NAMES = [
  {form:"عين حوض ʿAyn Ḥawḍ", lang:"Arabic", when:"Medieval to today", anchor:"To cite."},
  {form:"עין הוד Ein Hod", lang:"Hebrew", when:"From 1953", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "ein-hod", name: "Ein Hod / ʿAyn Hawd", title: "ʿAyn Hawd and Ein Hod through time",
  tri: [{t:"עין הוד", lang:"he"}, {t:"عين حوض", lang:"ar"}, {t:"Ein Hod / ʿAyn Hawd"}],
  center: [34.990, 32.698], zoom: 14.6, start: 0.5,
  labelAt: [34.9900, 32.7020], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "ʿAyn Hawd · Ein Hod"
});
})();
