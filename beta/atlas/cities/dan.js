// Tel Dan / Tell el-Qadi: Laish with its Middle Bronze mud-brick gate, Israel's northern shrine of Dan, the Aramaic stele
// naming the "House of David", the Hellenistic dedication "to the god who is in Dan"; a nature reserve by a source of the
// Jordan; Kibbutz Dan (1939). Started 23 Dec 2026 (first lean pass, city pipeline, round 2). Removal stop: regional
// "c. 732 BCE" (Tiglath-pileser III's deportations from Galilee; Dan not named: wording to check, twin of hazor/borders
// dep732). Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Laish", from:-1800, to:-1150, ruler:"Canaanite city-states", tint:"#c9b48a", note:"A city with great earthen ramparts and an arched mud-brick gate of about 1750 BCE (excavations, to anchor). Egyptian execration texts and the Mari archive name Laish (to anchor)."},
  {name:"Dan", from:-1150, to:-732, ruler:"Early Israel, the kingdom of Israel, and in turns Aram-Damascus", tint:"#cba3b3", note:"The Book of Judges tells how the tribe of Dan took Laish and named it Dan (Judges 18), and Kings that Jeroboam set a golden calf here (1 Kings 12:29; scholarship has no firm date for the sources of these books, and suggested dates range widely). Excavators found a large cult platform and city gates. Fragments of an Aramaic stele of the 9th century speak of a king of ‘the house of David’ (to anchor)."},
  {name:"c. 732 BCE", from:-732, to:-731, exact:true, ruler:"Assyria", tint:"#d8a898", note:"Tiglath-pileser III takes Galilee from Israel and carries off many of its people (2 Kings 15:29; Assyrian annals, to anchor). Dan is not named in these texts; how far the deportations touched it is still being researched."},
  {name:"Shrine town", from:-731, to:300, ruler:"Assyria, Babylon, Persia, the Hellenistic kingdoms, then Rome", tint:"#d2c4a8", note:"The shrine goes on in use; a Greek and Aramaic inscription of the 2nd century BCE is dedicated ‘to the god who is in Dan’ (to anchor)."},
  {name:"Tell el-Qadi", from:300, to:1939, ruler:"Rome, Byzantium, the caliphates, Crusaders, Ayyubids, Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"The mound is a ruin, Tell el-Qadi, ‘the judge's mound’, a translation of Dan; the spring feeds the Jordan (to anchor)."},
  {name:"Kibbutz and reserve", from:1939, to:2026, ruler:"The British Mandate, then Israel", tint:"#b4c6e0", note:"Kibbutz Dan is founded nearby in 1939; from 1949 to 1967 the site lies by the Syrian armistice line (to anchor). Avraham Biran excavates from 1966; the stele fragments are found in 1993–94 (to anchor). A nature reserve. Popular culture and memory (to anchor)."}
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
  {id:"tel", at:[35.6522, 33.2486], side:"left", phases:[
    ...perPeriod(-1800, 300, {name:"Laish / Dan", state:"active", blurb:"The city and its shrine. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(300, 2027, {name:"Tel Dan (Tell el-Qadi)", state:"ruin", blurb:"The mound. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"kibbutz", at:[35.6370, 33.2380], side:"right", phases:[
    ...perPeriod(1939, 2027, {name:"Kibbutz Dan", state:"active", blurb:"Founded 1939. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-1800, to:-1150, name:"Laish"},
  {from:-1150, to:300, name:"Dan"},
  {from:300, to:2027, name:"Tel Dan"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ליש Laish", lang:"Hebrew / Akkadian (Lasha)", when:"Bronze Age", anchor:"Judges 18:29; Mari texts (to cite)."},
  {form:"דן Dan", lang:"Hebrew", when:"Iron Age", anchor:"Judges 18:29 (to cite)."},
  {form:"تل القاضي Tall al-Qāḍī", lang:"Arabic", when:"Islamic period", anchor:"‘Mound of the judge’ (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "dan", name: "Tel Dan", title: "Laish, Dan and Tell el-Qadi through time",
  tri: [{t:"תל דן", lang:"he"}, {t:"تل القاضي", lang:"ar"}, {t:"Tel Dan"}],
  center: [35.647, 33.245], zoom: 14.2, start: 0.3,
  labelAt: [35.6522, 33.2470], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Laish · Dan · Tell el-Qadi"
});
})();
