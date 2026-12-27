// Beit Sheʿarim / al-Shaykh Burayk: a Jewish town of the Roman period, seat of Rabbi Judah ha-Nasi's court by rabbinic
// tradition, with a great necropolis of catacombs; burnt in the 4th century; the Arab village of al-Shaykh Burayk on the
// hill; land bought in the 1920s; catacombs found in 1936; Moshav Beit Sheʿarim (1936) is nearby. Started 23 Dec 2026
// (first lean pass, city pipeline, round 2). Removal stop: "1920s" tenants leave after the land sale (frame; year to anchor).
// Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Jewish town", from:-100, to:200, ruler:"The Hasmoneans, Herod's kingdom, then Rome", tint:"#d2c4a8", note:"Josephus mentions Besara, a village on the estate of Berenice, often identified with Beit Sheʿarim (to anchor). Excavations show a town of the Roman period (to anchor)."},
  {name:"Rabbi Judah's town and necropolis", from:200, to:352, ruler:"Rome", tint:"#d2c4a8", note:"Rabbinic tradition says the Sanhedrin sat here under Rabbi Judah ha-Nasi, who was buried here (to anchor). Jews from the Land and abroad are brought to the catacombs for burial, with inscriptions in Hebrew, Aramaic, Greek and Palmyrene (to anchor)."},
  {name:"Burnt and reduced", from:352, to:1517, ruler:"Rome and Byzantium, then the caliphates and later Islamic states", tint:"#cdb8a2", note:"The town is burnt in the mid-4th century, perhaps in the revolt against Gallus (excavators, debated; to anchor). Smaller later settlement (to anchor)."},
  {name:"al-Shaykh Burayk", from:1517, to:1925, ruler:"The Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"An Arab village on the hill, named after a holy man's tomb (to anchor)."},
  {name:"1920s", from:1925, to:1926, exact:true, ruler:"The British Mandate", tint:"#d8a898", note:"The Sursuq family of Beirut, absentee owners since 1872, sell the village lands in the early 1920s; Yehoshua Hankin buys them for the Zionist bodies, and a Jewish settlement is founded in 1925. Zochrot writes that “a total of 59 Arab tenants were evicted from the three villages” (al-Shaykh Burayk, al-Ḥārithiyya and Harbaj), with £3,314 paid in compensation. The tenants' own words and the purchasers' records are still being researched (to anchor)."},
  {name:"Catacombs found", from:1926, to:1948, ruler:"The British Mandate", tint:"#b4c6e0", note:"A guard, Alexander Zaïd, finds the catacombs in 1936, and Benjamin Mazar begins excavations; Moshav Beit Sheʿarim is founded nearby the same year (to anchor)."},
  {name:"National park", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Excavations go on; a national park and, from 2015, a World Heritage Site (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"town", at:[35.1292, 32.7038], side:"left", phases:[
    ...perPeriod(-100, 352, {name:"Beit Sheʿarim (town)", state:"active", blurb:"The town on the hill. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(352, 1517, {name:"Beit Sheʿarim (town)", state:"active", blurb:"Smaller later settlement. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1517, 1926, {name:"al-Shaykh Burayk", state:"active", blurb:"The village on the hill. Position approximate.", known:"general", basis:"To anchor."}),
    ...perPeriod(1926, 2027, {name:"(al-Shaykh Burayk)", state:"ruin", blurb:"Site of the village. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"necropolis", at:[35.1287, 32.7032], side:"right", phases:[
    ...perPeriod(200, 352, {name:"Necropolis", state:"active", blurb:"The catacombs; marked at the Cave of Rabbi Judah (OpenStreetMap).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(352, 2027, {name:"Necropolis", state:"ruin", blurb:"The catacombs; marked at the Cave of Rabbi Judah (OpenStreetMap).", known:"consensus", basis:"To cite."})
  ]},
  {id:"moshav", at:[35.1795, 32.6962], side:"right", phases:[
    ...perPeriod(1936, 2027, {name:"Moshav Beit Sheʿarim", state:"active", blurb:"Founded 1936. Position from OpenStreetMap.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:1517, name:"Beit Sheʿarim"},
  {from:1517, to:1926, name:"al-Shaykh Burayk"},
  {from:1926, to:2027, name:"Beit Sheʿarim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"בית שערים Beit Sheʿarim", lang:"Hebrew", when:"Roman period; today", anchor:"Mishnah / Talmud (to cite)."},
  {form:"Βησαρα Besara", lang:"Greek", when:"1st century", anchor:"Josephus, Life (to cite); identification likely."},
  {form:"الشيخ بريك al-Shaykh Burayk", lang:"Arabic", when:"Ottoman to 1920s", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "beit-shearim", name: "Beit Sheʿarim", title: "Beit Sheʿarim and al-Shaykh Burayk through time",
  tri: [{t:"בית שערים", lang:"he"}, {t:"الشيخ بريك", lang:"ar"}, {t:"Beit Sheʿarim"}],
  center: [35.130, 32.702], zoom: 14.6, start: 0.3,
  labelAt: [35.1290, 32.7055], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Besara? · Beit Sheʿarim · al-Shaykh Burayk"
});
})();
