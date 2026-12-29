// Tirzah / Tell el-Farʿah (North): a mound at the head of Wadi el-Farʿah, north-east of Nablus; a town from the
// Chalcolithic and Early Bronze Age; identified with Tirzah, which the Book of Kings makes the first capital of the
// northern kingdom before Samaria; excavated by Roland de Vaux (1946–60). Abandoned after the Iron Age. Since 1949 the
// al-Farʿa refugee camp lies nearby. Started 24 Dec 2026 (first lean pass, city pipeline, round 2). Removal stop:
// "c. 720 BCE" (Israel's deportation; Tirzah not named in Assyrian texts; brief asks). PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Early town", from:-3500, to:-2600, ruler:"No known state", tint:"#c9b48a", note:"A Chalcolithic village, then a walled Early Bronze Age town by the springs of Wadi el-Farʿah, later left empty for centuries (excavations, to anchor)."},
  {name:"Middle and Late Bronze town", from:-1900, to:-1150, ruler:"Canaanite city-states, then Egypt's empire in Canaan", tint:"#c9b48a", note:"The mound is settled again and walled in the Middle Bronze Age (excavations, to anchor)."},
  {name:"Tirzah, a royal city", from:-1150, to:-720, ruler:"Early Israel, then the kingdom of Israel", tint:"#cba3b3", note:"The Book of Kings has Jeroboam living at Tirzah (1 Kings 14:17) and makes it the royal city of Baasha and the kings after him until Omri builds Samaria (15:33; 16:23–24; scholarship has no firm date for the sources of this book, and suggested dates range widely). W. F. Albright proposed in 1931 that Tell el-Farʿah is Tirzah; the excavator Roland de Vaux adopted it, and most scholars accept it, though no inscription names the mound."},
  {name:"c. 720 BCE", from:-720, to:-719, exact:true, ruler:"Assyria", tint:"#d8a898", note:"Assyria ends the kingdom of Israel and deports many of its people (Sargon II's inscriptions; 2 Kings 17:6). Assyrian texts do not name Tirzah; the excavator dated the end of one level of the mound to about the fall of Israel, but no known text records deportations from this site."},
  {name:"Last village and ruin", from:-719, to:1949, ruler:"Assyria, then later empires", tint:"#cdb8a2", note:"By de Vaux's account, a small, poorly preserved settlement follows the end of the kingdom and is abandoned about 600 BCE. The mound stays a ruin among the fields and springs of Wadi el-Farʿah; he also found about fifty graves of around the 14th–15th centuries CE dug into it."},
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

PERIOD_ANCHORS[2] = {"site": "tell", "status": "draft", "role": "bible", shows:"Kings says that Omri ruled from Tirzah for six years before buying the hill of Samaria.", "claim": "The Book of Kings makes Tirzah the royal city of Israel's kings until Omri moved to Samaria.", "quote": "In the thirty and first year of Asa king of Judah began Omri to reign over Israel, twelve years: six years reigned he in Tirzah. And he bought the hill Samaria of Shemer for two talents of silver, and built on the hill", "where": "1 Kings 16:23–24, King James Version (Project Gutenberg 10). See also 1 Kings 14:17 and 15:21. That Tirzah is Tell el-Farʿah was proposed by W. F. Albright in 1931 and adopted by the excavator.", "also": [{"claim": "THE EXCAVATOR, 1961.", shows:"Roland de Vaux, who dug the mound from 1946, in a report to the French Académie: by 1961 he held the identification proved by his excavations; ten years earlier he had called it unproved.", "quote": "Ces travaux ont permis d'identifier Tell el-Fâr'ah avec la ville biblique de Tirṣa, qui fut la capitale du royaume israélite du Nord après la mort de Salomon et avant la fondation de Samarie par Omri.", "trans": "This work has made it possible to identify Tell el-Fâr'ah with the biblical city of Tirzah, which was the capital of the northern Israelite kingdom after the death of Solomon and before the founding of Samaria by Omri.", "transNote": "AI translation (Claude)", "where": "Roland de Vaux, Comptes rendus de l'Académie des Inscriptions et Belles-Lettres 105/2 (1961), p. 288 (Persée). In 1951 (CRAI 95/1, p. 9) he still called it a hypothesis: ‘Nous n'avons encore obtenu aucune preuve décisive’."}]};

const SITES = [
  {id:"tell", at:[35.3378, 32.2873], side:"left", phases:[
    ...perPeriod(-3500, -1150, {name:"Tell el-Farʿah (North)", state:"active", blurb:"The mound before the Iron Age. Position: OpenStreetMap.", known:"consensus", basis:"Excavations of R. de Vaux (to cite)."}),
    ...perPeriod(-1150, -600, {name:"Tell el-Farʿah — Tirzah", state:"active", blurb:"The town on the mound. Position: OpenStreetMap.", known:"consensus", basis:"Excavations of R. de Vaux (to cite)."}),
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
