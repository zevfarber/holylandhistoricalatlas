// Jericho / Yeriḥo / Arīḥā: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/jericho.md). Never fill quotes in from memory.
// The place moved within the oasis: Tell es-Sultan (Neolithic to Iron Age), the Hasmonean and Herodian palaces at the wadi,
// then the Byzantine and later town where Jericho stands today, with Hisham's palace to the north.
// Removals: in June 1967 most of the refugees in Jericho's camps (Aqabat Jabr, Ein as-Sultan, an-Nuʿayma) crossed to the
// East Bank: their own contested "1967" stop.
(function(){

const STOPS = [
  {name:"Neolithic", from:-9500, to:-3300, ruler:"No rulers known: one of the first towns", tint:"#e8dcc0", note:"By the spring of Ein es-Sultan one of the world's first permanent settlements grows; about 8000 BCE its people build a stone wall and a great stone tower. Settlement goes on, with long gaps, into the 4th millennium BCE."},
  {name:"Bronze Age", from:-3300, to:-1550, ruler:"A Canaanite city-state", tint:"#e6d3b0", note:"A walled town in the Early Bronze Age, and a strong Canaanite city with ramparts in the Middle Bronze Age, destroyed about 1550 BCE."},
  {name:"Late Bronze", from:-1550, to:-1100, ruler:"Egyptian rule over Canaan", tint:"#dcc79e", note:"Only slight traces of life on the mound. The Bible tells of the walls of Jericho falling before Joshua; when, and whether, a walled town stood then is debated."},
  {name:"Iron Age", from:-1100, to:-586, ruler:"Israel, then Judah", tint:"#cba3b3", note:"Jericho is rebuilt as a town of Israel and later of Judah, in the oasis below the mound and on it."},
  {name:"586 BCE", from:-586, to:-585, ruler:"Babylon (Nebuchadnezzar II)", tint:"#d6c2a0", note:"Babylon destroys Jerusalem and takes much of Judah's people into exile; the Book of Kings says the fleeing King Zedekiah was caught near Jericho (2 Kings 25:5). The returnees' list in Ezra (2:34) counts people of Jericho among those who came back, so its people were among the exiles. What happened at Jericho itself is to anchor."},
  {name:"Persian and Hasmonean", from:-585, to:-37, ruler:"Babylon, Persia, the Hellenistic kingdoms, then the Hasmoneans", tint:"#b7c8c0", note:"The Persian-period list of returning exiles in Ezra (2:34) counts 345 ‘children of Jericho’. The Hasmonean kings build winter palaces with pools at the mouth of Wadi Qelt, in an estate of date palms and balsam."},
  {name:"Herodian and Roman", from:-37, to:324, ruler:"Herod, then Rome", tint:"#b9c79c", note:"Herod enlarges the palaces; he dies in Jericho in 4 BCE. The town is a rich oasis of balsam and dates."},
  {name:"Byzantine", from:324, to:638, ruler:"The Byzantine Empire", tint:"#c5b1d8", note:"The town lies where Jericho stands today. A synagogue with a mosaic reading ‘Peace on Israel’ belongs to this time."},
  {name:"Early Islamic", from:638, to:1099, ruler:"The caliphates (Umayyad, Abbasid, Fatimid)", tint:"#c9d6a6", note:"Arīḥā is the chief town of the Jordan valley district. An Umayyad palace, Khirbat al-Mafjar (‘Hisham's palace’), is built north of the town in the 740s."},
  {name:"Crusader to Ottoman", from:1099, to:1917, ruler:"The Crusader kingdom, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"Sugar mills work under the Crusaders and Mamluks. Then Jericho shrinks to a poor village in the oasis."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Jericho is a winter resort and small town of some 3,000 people. John Garstang digs the mound in the 1930s."},
  {name:"Jordanian", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed in 1950)", tint:"#c8b9a8", note:"Refugees of 1948 fill three large camps around the town, some 70,000–80,000 people. The Jericho Conference of December 1948 calls for union with Transjordan. Kathleen Kenyon digs the mound in 1952–58."},
  {name:"1967", from:1967, to:1968, exact:true, ruler:"War: Jordan, then Israel", tint:"#d6c2a0", note:"In the June 1967 war Israel takes Jericho. Most of the people of the refugee camps, and many townspeople, cross the Jordan to the East Bank and are not allowed back. Why they left is told differently."},
  {name:"Israeli military rule", from:1968, to:1994, ruler:"Israel (military government, from 1981 the Civil Administration)", tint:"#c9c0d8", note:"Jericho is under Israeli military government; the emptied camps stand mostly abandoned."},
  {name:"Palestinian Authority", from:1994, to:2026, exactFrom:true, ruler:"The Palestinian Authority (Area A), under Israeli overall control", tint:"#b4c6e0", note:"Under the Gaza–Jericho Agreement of May 1994 Jericho is the first West Bank town handed to the Palestinian Authority. It has some 20,000 people."}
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

const TELL = [35.4440, 31.8710];
const SITES = [
  {id:"tell", at:TELL, side:"left", phases:[
    {from:-9500, to:-3300, name:"Jericho (Neolithic town and tower)", state:"active", blurb:"One of the first towns, with a stone wall and tower of about 8000 BCE; settlement goes on with gaps.", known:"consensus", basis:"K. Kenyon's excavations (1952–58; to cite); the tower itself."},
    {from:-3300, to:-1550, name:"Jericho (Canaanite walled city)", state:"active", blurb:"Early and Middle Bronze walls and ramparts.", known:"consensus", basis:"Kenyon; the Italian–Palestinian expedition (Nigro, from 1997; to cite)."},
    {from:-1550, to:-1100, name:"Jericho (slight traces)", state:"ruin", blurb:"Little Late Bronze settlement found; debated.", known:"consensus", basis:"Kenyon; Bienkowski 1986; Wood 1990 (debate; to cite)."},
    {from:-1100, to:-586, name:"Jericho (Iron Age town)", state:"active", blurb:"A town of Israel, then Judah.", known:"consensus", basis:"Excavations; 1 Kings 16:34 (to quote)."},
    ...perPeriod(-586, 2027, {name:"Tell es-Sultan (ruin)", state:"ruin", blurb:"The ancient mound by the spring of Ein es-Sultan; a World Heritage site since 2023.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"palaces", at:[35.4250, 31.8580], side:"right", phases:[
    {from:-150, to:-37, name:"Hasmonean winter palaces", state:"active", blurb:"Palaces and pools at the mouth of Wadi Qelt.", known:"consensus", basis:"E. Netzer's excavations (to cite)."},
    {from:-37, to:324, name:"Herod's winter palaces", state:"active", blurb:"Herod's palace complex on both banks of the wadi.", known:"consensus", basis:"Josephus; Netzer (to quote)."},
    ...perPeriod(324, 2027, {name:"Tulul Abu el-ʿAlayiq (ruin)", state:"ruin", blurb:"The ruins of the Hasmonean and Herodian palaces.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"town", at:[35.4610, 31.8560], side:"left", phases:[
    {from:324, to:638, name:"Jericho (Byzantine town)", state:"active", blurb:"The town where Jericho stands today; the ‘Peace on Israel’ synagogue.", known:"consensus", basis:"The Madaba Map; the synagogue mosaic (to quote)."},
    {from:638, to:1099, name:"Arīḥā", state:"active", blurb:"Chief town of the Jordan valley district.", known:"consensus", basis:"Al-Muqaddasi (to quote)."},
    {from:1099, to:1917, name:"Arīḥā (village in the oasis)", state:"active", blurb:"A town of sugar mills, then a poor village.", known:"consensus", basis:"Ottoman register 1596; Survey of Western Palestine (to quote)."},
    {from:1917, to:1948, name:"Jericho (Mandate town)", state:"active", blurb:"A winter resort of some 3,000.", basis:"Village Statistics 1945 (to quote)."},
    {from:1948, to:1967, name:"Jericho (Jordanian West Bank)", state:"active", blurb:"The town amid three refugee camps.", basis:"General knowledge; to anchor."},
    {from:1967, to:1968, exact:true, name:"Jericho (June 1967)", state:"active", blurb:"Taken by Israel; many leave for the East Bank. Contested: see the 1967 stop.", basis:"To anchor."},
    {from:1968, to:1994, name:"Jericho (under Israeli military rule)", state:"active", blurb:"Under military government.", basis:"General knowledge; to anchor."},
    {from:1994, to:2027, exactFrom:true, name:"Jericho (Arīḥā)", state:"active", blurb:"The first West Bank town under the Palestinian Authority.", basis:"General knowledge."}
  ]},
  {id:"mafjar", at:[35.4597, 31.8858], side:"right", phases:[
    {from:740, to:1099, name:"Khirbat al-Mafjar (Hisham's palace)", state:"active", blurb:"An Umayyad palace with baths and a great mosaic, of the 740s; damaged by the earthquake of 749.", known:"consensus", basis:"R. W. Hamilton's excavations (1935–48; to cite)."},
    ...perPeriod(1099, 2027, {name:"Hisham's palace (ruin)", state:"ruin", blurb:"The ruined Umayyad palace with its ‘tree of life’ mosaic.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"aqabat", at:[35.4380, 31.8420], side:"right", phases:[
    {from:1948, to:1967, name:"ʿAqabat Jabr refugee camp", state:"active", blurb:"The largest camp in the West Bank, some 30,000 refugees of 1948.", basis:"UNRWA (to quote)."},
    {from:1967, to:1968, exact:true, name:"ʿAqabat Jabr (June 1967)", state:"active", blurb:"Most of its people cross to the East Bank. Contested: see the 1967 stop.", basis:"To anchor."},
    {from:1968, to:2027, name:"ʿAqabat Jabr refugee camp", state:"active", blurb:"A smaller camp of some 7,000 today.", basis:"UNRWA (to quote)."}
  ]}
];

const CITY_NAMES = [
  {from:-9500, to:-1100, name:"Jericho (Tell es-Sultan)"},
  {from:-1100, to:638,   name:"Jericho · Yeriḥo"},
  {from:638,   to:2027,  name:"Arīḥā · Jericho"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:-8000, to:-6000, ring:oval(35.4440, 31.8710, 0.0012, 0.0016)},
  {cls:"walled", from:-3300, to:-1550, ring:oval(35.4440, 31.8710, 0.0012, 0.0016)},
  {cls:"sprawl", from:1948,  to:2027,  ring:oval(35.4550, 31.8580, 0.0120, 0.0150)}
];

const NAMES = [
  {form:"יְרִיחוֹ Yeriḥo", lang:"Hebrew (Bible)", when:"Biblical", anchor:"Joshua 6; 1 Kings 16:34 (to quote)."},
  {form:"Ἱεριχώ Hiericho", lang:"Greek", when:"Hellenistic and Roman", anchor:"Josephus; the Madaba Map (to quote)."},
  {form:"أريحا Arīḥā", lang:"Arabic", when:"From the 7th c.", anchor:"Arab geographers (to quote)."}
];
const NAME_MORE = ["The Bible also calls it ‘the city of palms’ (Deuteronomy 34:3)."];
const NAME_ALT = "The name is often linked to the moon (Hebrew yareaḥ) or to fragrance (reaḥ); neither is certain.";

ATLAS.addCity({
  id: "jericho", name: "Jericho", title: "Jericho through time",
  tri: [{t:"יריחו", lang:"he"}, {t:"أريحا", lang:"ar"}, {t:"Jericho"}],
  center: [35.4450, 31.8620], zoom: 13.2, start: 0.1,
  labelAt: [35.4450, 31.8800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Yeriḥo · Hiericho · Arīḥā · Jericho"
});
})();
