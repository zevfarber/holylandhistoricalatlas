// Tirzah / Tell el-Farʿah (North): a mound at the head of Wadi el-Farʿah, north-east of Nablus; a town from the
// Chalcolithic and Early Bronze Age; identified with Tirzah, which the Book of Kings makes the first capital of the
// northern kingdom before Samaria; excavated by Roland de Vaux (1946–60). Abandoned after the Iron Age. Since 1949 the
// al-Farʿa refugee camp lies nearby. Started 24 Dec 2026 (first lean pass, city pipeline, round 2). Removal stop:
// "c. 720 BCE" (Israel's deportation; Tirzah not named in Assyrian texts; brief asks). PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Early town", from:-3500, to:-2600, ruler:"No known state", tint:"#c9b48a", note:"A Chalcolithic village, then a walled Early Bronze Age town by the springs of Wadi el-Farʿah, later left empty for centuries (excavations, to anchor)."},
  {name:"Middle and Late Bronze town", from:-1900, to:-1150, ruler:"Canaanite city-states, then Egypt's empire in Canaan", tint:"#c9b48a", note:"The mound is settled again and walled in the Middle Bronze Age (excavations, to anchor)."},
  {name:"Tirzah, a royal city", from:-1150, to:-720, ruler:"Early Israel, then the kingdom of Israel", tint:"#cba3b3", note:"The Book of Kings makes Tirzah the royal city of Israel's first kings, from Jeroboam to Omri, until Omri builds Samaria (1 Kings 14:17; 16:23–24; scholarship has no firm date for the sources of this book, and suggested dates range widely). That Tell el-Farʿah is Tirzah is the excavator Roland de Vaux's identification, widely accepted (to anchor)."},
  {name:"c. 720 BCE", from:-720, to:-719, exact:true, ruler:"Assyria", tint:"#d8a898", note:"Assyria ends the kingdom of Israel and deports many of its people (2 Kings 17:6). Assyrian texts do not name Tirzah; how far the deportation touched it is still being researched."},
  {name:"Last village and ruin", from:-719, to:1949, ruler:"Assyria, then later empires", tint:"#cdb8a2", note:"A small settlement goes on under Assyria and is abandoned about 600 BCE; the mound stays a ruin among the fields and springs of Wadi el-Farʿah (excavations, to anchor)."},
  {name:"Refugee camp nearby", from:1949, to:2026, exactFrom:true, ruler:"Jordan, then Israel (from 1967), then the Palestinian Authority (Area A, from 1995); contested", tint:"#c9c0d8", note:"In 1949 UNRWA's al-Farʿa camp is set up beside the mound for refugees of the 1948 war (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "tell", "status": "draft", "role": "bible", shows:"Kings says that Omri ruled from Tirzah for six years before buying the hill of Samaria.", "claim": "The Book of Kings makes Tirzah the royal city of Israel's kings until Omri moved to Samaria.", "quote": "In the thirty and first year of Asa king of Judah began Omri to reign over Israel, twelve years: six years reigned he in Tirzah. And he bought the hill Samaria of Shemer for two talents of silver, and built on the hill", "where": "1 Kings 16:23–24, King James Version (Project Gutenberg 10). See also 1 Kings 14:17 and 15:21. That Tirzah is Tell el-Farʿah is the identification of its excavator, Roland de Vaux (his own words still to be quoted)."};

const SITES = [
  {id:"tell", at:[35.3378, 32.2873], side:"left", phases:[
    ...perPeriod(-3500, -600, {name:"Tirzah (Tell el-Farʿah)", state:"active", blurb:"The town on the mound. Position: OpenStreetMap.", known:"consensus", basis:"Excavations of R. de Vaux (to cite)."}),
    ...perPeriod(-600, 2027, {name:"Tell el-Farʿah (North)", state:"ruin", blurb:"The mound. Position: OpenStreetMap.", known:"consensus", basis:"To cite."})
  ]},
  {id:"camp", at:[35.3448, 32.2933], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"al-Farʿa camp", state:"active", blurb:"UNRWA refugee camp, set up 1949. Position: OpenStreetMap.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-3500, to:-600, name:"Tirzah"},
  {from:-600, to:2027, name:"Tell el-Farʿah"}
];

const EXTENTS = [];

const NAMES = [
  {form:"תִּרְצָה Tirṣah", lang:"Hebrew (Bible)", when:"Iron Age", anchor:"To cite."},
  {form:"تل الفارعة Tall al-Fāriʿa", lang:"Arabic", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tirzah", name: "Tirzah", title: "Tirzah and Tell el-Farʿah through time",
  tri: [{t:"תרצה", lang:"he"}, {t:"تل الفارعة", lang:"ar"}, {t:"Tirzah"}],
  center: [35.340, 32.290], zoom: 14.4, start: 0.4,
  labelAt: [35.3378, 32.2890], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tirzah · Tell el-Farʿah"
});
})();
