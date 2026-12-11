// Eilat / Elath / Aila / Ayla / Umm Rashrash: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/eilat.md). Never fill quotes in from memory.
// The head of the Gulf: the ancient ports stood on today's Jordanian side (Tell el-Kheleifeh, then Aila/Ayla in Aqaba);
// modern Eilat grew from the Mandate police post of Umm Rashrash, taken by Israel on 10 March 1949. No population is known to
// have been removed from the site; the brief asks.
(function(){

const STOPS = [
  {name:"Iron Age", from:-950, to:-550, ruler:"Judah and Edom in turn, then Assyria's vassals", tint:"#cba3b3", note:"A fortress and caravan station at Tell el-Kheleifeh, at the head of the Gulf, from the 8th century BCE. The Bible's Elath and Ezion-geber, the port of Solomon's ships, are placed here by many, but this is debated."},
  {name:"Persian and Nabataean", from:-550, to:106, ruler:"The Persian Empire, then the Nabataean kingdom", tint:"#c9b59e", note:"Aila becomes the Nabataeans' port on the Red Sea, on the incense trade from Arabia."},
  {name:"Roman and Byzantine", from:106, to:630, ruler:"Rome (the province of Arabia, later Palaestina Tertia), then the Byzantine Empire", tint:"#c5b1d8", note:"Aila is a Roman port at the end of the Via Nova Traiana, and from about 300 the base of the Tenth Legion. A mudbrick church of about 300 CE, among the oldest known, was found here."},
  {name:"Early Islamic", from:630, to:1116, ruler:"The caliphates (Rashidun, Umayyad, Abbasid, Fatimid)", tint:"#c9d6a6", note:"Aila's bishop makes a treaty with Muhammad in 630. A new walled town, Ayla, is built about 650 beside the old one, a stop for pilgrims to Mecca."},
  {name:"Crusader to Ottoman", from:1116, to:1917, ruler:"The Kingdom of Jerusalem, Saladin, the Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"Baldwin I takes Ayla in 1116; Saladin takes it back in 1170. The town moves to the fort of ʿAqaba, rebuilt by the Mamluks about 1510. The western shore is empty; the 1906 Ottoman–Egyptian border line runs to the sea at Taba."},
  {name:"British", from:1917, to:1949, ruler:"The British Mandate (Palestine to the west; Transjordan at Aqaba)", tint:"#d8b4b4", note:"The Mandate border reaches the Gulf at Umm Rashrash, a small police post on the Palestine side; Aqaba belongs to Transjordan."},
  {name:"Eilat", from:1949, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"On 10 March 1949, in Operation Uvda, Israeli soldiers reach Umm Rashrash and raise a hand-drawn ‘ink flag’. Eilat is founded there and grows into a port (from the 1950s) and a resort city of some 50,000 people."}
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
  {id:"kheleifeh", at:[35.0003, 29.5469], side:"left", phases:[
    {from:-950, to:-550, name:"Tell el-Kheleifeh (Iron Age fortress)", state:"active", blurb:"A fortress and caravan station; often identified with Elath or Ezion-geber.", known:"consensus", basis:"Excavations of N. Glueck (1938–40), re-dated by G. Pratico (1993; to cite)."},
    ...perPeriod(-550, 2027, {name:"Tell el-Kheleifeh (ruin)", state:"ruin", blurb:"The low mound on today's Jordan–Israel border.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"aila", at:[35.0010, 29.5350], side:"right", phases:[
    {from:-550, to:106, name:"Aila (Nabataean port)", state:"active", blurb:"The Nabataeans' Red Sea port. Position approximate.", known:"consensus", basis:"Strabo; excavations of S. T. Parker in Aqaba (to cite)."},
    {from:106, to:630, name:"Aila (Roman and Byzantine port)", state:"active", blurb:"A legionary base with one of the oldest known churches.", known:"consensus", basis:"The Roman Aqaba Project (Parker); the Notitia Dignitatum (to quote)."},
    {from:630, to:1116, name:"Ayla (Early Islamic walled town)", state:"active", blurb:"A walled town of about 650 beside the old one.", known:"consensus", basis:"Excavations of D. Whitcomb (1986–95; to cite)."},
    ...perPeriod(1116, 2027, {name:"ʿAqaba", state:"active", blurb:"The fort and town of Aqaba; Jordan's port today.", known:"consensus", basis:"The Mamluk fort's inscription (to quote)."})
  ]},
  {id:"eilat", at:[34.9480, 29.5560], side:"left", phases:[
    {from:1917, to:1949, name:"Umm Rashrash (police post)", state:"active", blurb:"A Mandate police post at the border; no village. Position approximate.", basis:"To anchor."},
    {from:1949, to:2027, exactFrom:true, name:"Eilat", state:"active", blurb:"The Israeli port and resort city, founded where Umm Rashrash stood.", basis:"General knowledge."}
  ]}
];

const CITY_NAMES = [
  {from:-950, to:-550, name:"Elath? · Ezion-geber?"},
  {from:-550, to:1116, name:"Aila · Ayla"},
  {from:1116, to:1949, name:"ʿAqaba · Umm Rashrash"},
  {from:1949, to:2027, name:"Eilat · ʿAqaba"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:650,  to:1116, ring:oval(35.0010, 29.5350, 0.0015, 0.0012)},
  {cls:"sprawl", from:1960, to:2027, ring:oval(34.9450, 29.5600, 0.0180, 0.0200)}
];

const NAMES = [
  {form:"אֵילַת Elath", lang:"Hebrew (Bible)", when:"Biblical", anchor:"2 Kings 14:22, 16:6; 1 Kings 9:26 ‘Ezion-geber, which is beside Eloth’ (to quote)."},
  {form:"Αἰλάνα / Aila", lang:"Greek and Latin", when:"Nabataean to Byzantine", anchor:"Strabo 16.4.4; the Notitia Dignitatum (to quote)."},
  {form:"أيلة Ayla", lang:"Arabic", when:"From the 7th c.", anchor:"Ibn Ishaq on the treaty of 630 (to quote)."},
  {form:"أم الرشراش Umm Rashrash", lang:"Arabic", when:"Mandate", anchor:"The police post's name on Mandate maps (to quote)."},
  {form:"אילת Eilat", lang:"Hebrew", when:"From 1949", anchor:"The Israeli city's name, after biblical Elath (general knowledge)."}
];
const NAME_MORE = ["Aqaba, across the border, carries on the old port; its name means ‘the pass’ (ʿAqabat Ayla)."];
const NAME_ALT = "Where biblical Ezion-geber and Elath stood is debated: Tell el-Kheleifeh (Glueck), the island of Jazirat Faraun off Sinai, or under modern Aqaba.";

ATLAS.addCity({
  id: "eilat", name: "Eilat", title: "Eilat and Aila through time",
  tri: [{t:"אילת", lang:"he"}, {t:"أم الرشراش · أيلة", lang:"ar"}, {t:"Eilat · Elath · Aila"}],
  center: [34.9750, 29.5500], zoom: 12.4, start: 0.2,
  labelAt: [34.9600, 29.5750], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Elath · Aila · Ayla · ʿAqaba · Umm Rashrash · Eilat"
});
})();
