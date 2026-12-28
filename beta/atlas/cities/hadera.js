// Hadera: Jewish moshava on the northern Sharon coast, founded 1891 on marsh land bought from an absentee owner; malaria,
// eucalyptus planting, later a city. Started 22 Dec 2026 (first lean pass, city pipeline; Zev's request, 16 Dec; again 21 Dec).
// Hard items in brief hadera: the 1891 purchase (who lived on or used the land, and what became of them), 1948 (Arab
// al-Fuqara, Arab al-Nufayʿat, Khirbat al-Sarkas and neighbours emptied; bare frame). Routine items in hadera-routine (HELD).
// Positions: OpenStreetMap (Khan museum, Givat Olga); village positions from Wikipedia coordinates (approximate).
// PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Marshes of al-Khuḍayra", from:1800, to:1891, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Sand dunes, swamps and the Ḥadera stream (Nahr al-Mafjar) on the coast between Caesarea and Mukhalid. The land, called al-Khuḍayra, ‘the green one’, belongs to an absentee owner; Bedouin groups and small hamlets use the area (to anchor). Who lived or grazed on the land bought in 1891 is still being researched."},
  {name:"Moshava", from:1891, to:1917, ruler:"The Ottoman Empire", tint:"#b4c6e0", note:"Yehoshua Hankin buys about 30,000 dunams from Selim al-Khoury, a Haifa merchant, in 1890 for Hovevei Zion societies in Vilna and Kovno; settlers from Eastern Europe arrive in early 1891 and live at first in the old khan. The historian Roy Marom writes that they soon evicted the Arab tenants of the Khoury estate; how many, and their own account, are still being researched. Later the land is disputed with Circassians of Khirbat al-Sarkas (arbitration of 1910) and with ʿArab al-Nufayʿat (a lawsuit of 1929–47). Malaria kills many of them in the first decades; eucalyptus trees are planted and the swamps drained, with Baron Edmond de Rothschild's help (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"On 6 May 1921, in the days of the Jaffa riots, Hadera is raided from neighbouring villages (Haycraft report). Hadera grows into a farming town of orange groves; Givat Olga is built on the coast. Arab villages and Bedouin groups live around it, among them ʿArab al-Fuqarāʾ, ʿArab al-Nufayʿāt and Khirbat al-Sarkas (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"British Mandate, then Israel", tint:"#d6c2a0", note:"In April 1948 the Arab villages and Bedouin groups around Hadera, among them ʿArab al-Fuqarāʾ, ʿArab al-Nufayʿāt and Khirbat al-Sarkas, are emptied; their land later becomes part of Hadera. How and why they left is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israeli city", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Hadera becomes a city (year to anchor), with new immigrant neighbourhoods, a power station on the coast and an industrial port. Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[2] = {"site": "khan", "status": "draft", shows:"The British inquiry describes the raid of 6 May 1921: houses burned and looted, and lives saved when an aeroplane arrived.", "claim": "The British commission of inquiry describes Hadera in 1921 as a colony of about 600 people employing 400–500 Arab labourers from nearby villages, and records a raid on it from neighbouring villages on 6 May 1921.", "quote": "On the 6th May, 1921, a raid was made from neighbouring villages upon Khedera. The lives of the colonists were saved by the arrival of an aeroplane, but two houses were burned and 14 houses were wholly or partially ransacked.", "where": "Palestine: Disturbances in May, 1921. Reports of the Commission of Inquiry (Haycraft), Cmd. 1540 (London, October 1921), interim report on the Khedera raid (page to come; archive.org: palestinedisturb00grearich).", "more": ["The same report says the colonists numbered ‘about 600 souls’ and employed ‘about 400 to 500 Arab labourers, who belonged to the surrounding villages’. The colonists' and the raiders' villages' own accounts are still being researched.", "The commission blames the Wadi Hawaret Bedouin camp and names among the raiders villagers of Qalqilya, Zeita, al-Lar, Baqa, al-Til, Deir al-Ghusun, Beit Lid, Saffarin, Anabta and 'the Bedouin encampment of Damaira' (Cmd. 1540, p. 16). Roy Marom (2023) also names ʿArab al-Fuqaraʾ and al-Nufayʿat among the raiders."]};

const SITES = [
  {id:"khan", at:[34.92352, 32.43703], side:"left", phases:[
    ...perPeriod(1800, 1891, {name:"Khan al-Khuḍayra", state:"active", blurb:"The old khan on the land bought in 1891. Position: OpenStreetMap (Khan museum).", known:"consensus", basis:"Histories of the moshava (to cite)."}),
    ...perPeriod(1891, 1949, {name:"Hadera (moshava)", state:"active", blurb:"The settlers' first home was the khan. Position: OpenStreetMap.", known:"general", basis:"General knowledge."}),
    ...perPeriod(1949, 2027, {name:"Hadera (Khan museum)", state:"active", blurb:"The khan is the town's museum. Position: OpenStreetMap.", basis:"General knowledge."})
  ]},
  {id:"fuqara", at:[34.906, 32.452], side:"left", phases:[
    ...perPeriod(1917, 1948, {name:"ʿArab al-Fuqarāʾ", state:"active", blurb:"Bedouin village north-west of Hadera. Position approximate.", known:"consensus", basis:"Mandate statistics (to cite)."}),
    ...perPeriod(1948, 1949, {name:"ʿArab al-Fuqarāʾ (1948)", state:"ruin", blurb:"Emptied in April 1948: see the 1948 stop. Position approximate.", known:"general", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"Site of ʿArab al-Fuqarāʾ", state:"ruin", blurb:"Now within north-west Hadera. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"sarkas", at:[34.960, 32.447], side:"right", phases:[
    ...perPeriod(1917, 1948, {name:"Khirbat al-Sarkas", state:"active", blurb:"Village east of Hadera. Position approximate.", known:"consensus", basis:"Mandate statistics (to cite)."}),
    ...perPeriod(1948, 1949, {name:"Khirbat al-Sarkas (1948)", state:"ruin", blurb:"Emptied in April 1948: see the 1948 stop. Position approximate.", known:"general", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"Site of Khirbat al-Sarkas", state:"ruin", blurb:"Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"olga", at:[34.88464, 32.43716], side:"left", phases:[
    ...perPeriod(1917, 2027, {name:"Givat Olga", state:"active", blurb:"Neighbourhood on the coast. Position: OpenStreetMap.", known:"general", basis:"General knowledge; founding year to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1891, name:"al-Khuḍayra"},
  {from:1891, to:2027, name:"Hadera"}
];

const EXTENTS = [];

const NAMES = [
  {form:"الخضيرة al-Khuḍayra", lang:"Arabic", when:"Ottoman to today", anchor:"‘The green one’ (to cite)."},
  {form:"חדרה Ḥadera", lang:"Hebrew", when:"From 1891", anchor:"Hebrew form of the Arabic name (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "hadera", name: "Hadera", title: "Hadera through time",
  tri: [{t:"חדרה", lang:"he"}, {t:"الخضيرة", lang:"ar"}, {t:"Hadera"}],
  center: [34.925, 32.442], zoom: 13.2, start: 0.1,
  labelAt: [34.925, 32.452], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "al-Khuḍayra · Hadera"
});
})();
