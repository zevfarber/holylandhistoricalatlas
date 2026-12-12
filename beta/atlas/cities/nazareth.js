// Nazareth / an-Nāṣira / Natzrat: the Gospels' village, a Byzantine and Crusader shrine town, an Ottoman town, and the largest Arab
// city in Israel. Started 12 Dec 2026 (first lean pass, automatic pipeline). Bar for each period (Zev, 7 Dec): the place existed then,
// where it stood, and who ruled it. Consensus / general-knowledge labels, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/nazareth.md). Never fill quotes in from memory.
// Nazareth's own people were not driven out in 1948 (the town surrendered in July 1948); refugees from nearby villages (e.g. Ṣaffūriyya)
// came to it. Those removals have their own stops at the villages (see sepphoris.js). The brief asks whether any group left Nazareth.
(function(){

const STOPS = [
  {name:"Roman village", from:-100, to:330, ruler:"The Hasmoneans, Herod, Herod Antipas, then Rome", tint:"#c5b1d8", note:"A small Jewish farming village stands on the hillside. The Gospels name it as the home town of Jesus."},
  {name:"Byzantine", from:330, to:640, ruler:"The Eastern Roman Empire", tint:"#c5b1d8", note:"Christian pilgrims come to Nazareth, and churches are built over the places linked to Mary and Jesus, among them the church of the Annunciation."},
  {name:"Early Islamic", from:640, to:1099, ruler:"The Rashidun, Umayyad, Abbasid and Fatimid caliphates", tint:"#c9d6a6", note:"Nazareth stays a small village with its churches."},
  {name:"Crusader", from:1099, to:1263, ruler:"The Kingdom of Jerusalem (with Ayyubid rule from 1187, Crusader access again 1229–1263)", tint:"#d4c5a0", note:"The Crusaders make Nazareth the seat of an archbishop and build a great church of the Annunciation. In 1263 the Mamluk sultan Baybars destroys it."},
  {name:"Mamluk and Ottoman", from:1263, to:1917, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1517)", tint:"#cdb8a2", note:"After centuries as a small village, Nazareth grows again: the Franciscans return in 1620, and in the 18th century, under the Galilee ruler Ẓāhir al-ʿUmar, it becomes a town of Christians and Muslims."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Nazareth is the seat of a district, an Arab town of Christians and Muslims."},
  {name:"Israel", from:1948, to:2026, ruler:"Israel (military rule over its Arab citizens until 1966)", tint:"#b4c6e0", note:"Nazareth is taken by Israeli forces in July 1948 and its people stay; refugees from nearby villages settle in it. It is the largest Arab city in Israel. The town of Nazareth Illit, now Nof HaGalil, is founded on the hills beside it in 1957, and the new Basilica of the Annunciation is finished in 1969."}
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
  {id:"annunciation", at:[35.2978, 32.7022], side:"left", phases:[
    ...perPeriod(-100, 330, {name:"Village houses and caves", state:"active", blurb:"Remains of the Roman-period village under the basilica.", known:"consensus", basis:"Excavations (Bagatti; to cite)."}),
    ...perPeriod(330, 1263, {name:"Church of the Annunciation", state:"active", blurb:"Byzantine, then Crusader church over the grotto.", known:"consensus", basis:"Excavations (Bagatti); pilgrims' accounts (to quote)."}),
    ...perPeriod(1263, 1730, {name:"Church of the Annunciation (ruin)", state:"ruin", blurb:"Destroyed by Baybars in 1263; Franciscans back from 1620.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1730, 2027, {name:"Basilica of the Annunciation", state:"active", blurb:"Rebuilt 1730; the present basilica finished 1969.", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"well", at:[35.2990, 32.7085], side:"right", phases:[
    ...perPeriod(330, 2027, {name:"Mary's Well / St Gabriel", state:"active", blurb:"The village spring and the Greek Orthodox church of the Annunciation. Position approximate.", known:"consensus", basis:"Pilgrims' accounts (to quote)."})
  ]},
  {id:"mosque", at:[35.2965, 32.7032], side:"right", phases:[
    ...perPeriod(1800, 2027, {name:"White Mosque", state:"active", blurb:"Built about 1800. Position approximate.", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"nofhagalil", at:[35.3200, 32.7100], side:"left", phases:[
    ...perPeriod(1957, 2027, {name:"Nazareth Illit / Nof HaGalil", state:"active", blurb:"Town founded in 1957. Position approximate.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:1948, name:"Nazareth"},
  {from:1948, to:2027, name:"Nazareth · an-Nāṣira"}
];

const EXTENTS = [
  {cls:"town",   from:1730, to:1948, ring:oval(35.2980, 32.7040, 0.0060, 0.0050)},
  {cls:"sprawl", from:1948, to:2027, ring:oval(35.3020, 32.7050, 0.0180, 0.0130)}
];

const NAMES = [
  {form:"Ναζαρέθ / Ναζαρά Nazareth", lang:"Greek (Gospels)", when:"1st c. CE", anchor:"Mark 1:9; Luke 1:26 (to quote)."},
  {form:"נצרת Natzrat", lang:"Hebrew (Caesarea inscription)", when:"3rd–4th c. CE", anchor:"The priestly courses inscription from Caesarea (to quote)."},
  {form:"الناصرة an-Nāṣira", lang:"Arabic", when:"From the early Islamic period", anchor:"Arabic geographers (to quote)."},
  {form:"נצרת Natzrat", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = ["The village is not named in the Hebrew Bible, Josephus or the Mishnah; the first non-Christian mention is the Caesarea inscription (to check)."];
const NAME_ALT = "The name is often linked to Hebrew netzer, 'shoot, branch'; this is debated.";

ATLAS.addCity({
  id: "nazareth", name: "Nazareth", title: "Nazareth through time",
  tri: [{t:"נצרת", lang:"he"}, {t:"الناصرة", lang:"ar"}, {t:"Nazareth"}],
  center: [35.3030, 32.7050], zoom: 14.0, start: 0.2,
  labelAt: [35.2980, 32.7040], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Nazareth · Natzrat · an-Nāṣira"
});
})();
