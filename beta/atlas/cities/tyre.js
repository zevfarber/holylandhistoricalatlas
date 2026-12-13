// Tyre / Ṣūr / Tsor: the Phoenician island city, from the Amarna letters to today's Lebanese town. Started 13 Dec 2026 (first lean pass,
// automatic pipeline; added from the borders map at Zev's request, 12 Dec). Bar for each period (Zev, 7 Dec): the place existed then,
// where it stood, and who ruled it. Consensus / general-knowledge labels, no anchors yet; anchors from Grok (briefs/tyre.md).
// Removals, each its own stop (Zev, 10 and 12 Dec): 332 BCE (Alexander sells the people into slavery), 1124 (the Muslim people leave
// under the Crusader surrender terms), 1291 (the Franks leave by sea before the Mamluks). Whether the modern flights (1978, 1982,
// 2006, 2024) need their own stops is asked in the brief; until anchored on both sides nothing is claimed about them (Zev, 11 Dec).
(function(){

const STOPS = [
  {name:"Bronze Age", from:-2700, to:-1200, ruler:"Kings of Tyre, under Egypt in the Late Bronze Age", tint:"#e3c3a3", note:"A city stands on a rocky island just off the coast, with a mainland town opposite. In the 14th century BCE its king writes to Pharaoh in the Amarna letters."},
  {name:"Phoenician kingdom", from:-1200, to:-332, ruler:"The kings of Tyre, under Assyria, Babylon and Persia in turn", tint:"#d4a8a8", note:"Tyre is the leading Phoenician city, trading across the Mediterranean and founding colonies such as Carthage. Its king Hiram is Solomon's ally in the Bible. It holds out against long sieges by Assyrian and Babylonian kings."},
  {name:"332 BCE", from:-332, to:-331, exact:true, ruler:"Alexander the Great", tint:"#d6c2a0", note:"Alexander the Great builds a causeway to the island and takes Tyre after a seven-month siege. Many defenders are killed and the townspeople are sold into slavery."},
  {name:"Hellenistic, Roman and Byzantine", from:-331, to:634, ruler:"The Ptolemies and Seleucids, then Rome (from 64 BCE) and Byzantium", tint:"#c5b1d8", note:"Alexander's causeway, silting up, makes the island a peninsula. Tyre is a rich port and the seat of a bishop, with a great hippodrome, an aqueduct and a necropolis on the mainland."},
  {name:"Early Islamic", from:634, to:1124, ruler:"The Rashidun, Umayyad, Abbasid and Fatimid caliphates", tint:"#c9d6a6", note:"Ṣūr is a walled port, the base of a caliphal fleet; in the 11th century it is ruled by its own qadis under the Fatimids."},
  {name:"1124", from:1124, to:1125, exact:true, ruler:"The Kingdom of Jerusalem and Venice", tint:"#d6c2a0", note:"The Crusaders and Venice besiege Tyre for months. It surrenders on terms, and those of its Muslim people who wish to leave go out with what they can carry."},
  {name:"Crusader", from:1125, to:1291, ruler:"The Kingdom of Jerusalem", tint:"#d4c5a0", note:"Tyre is one of the chief cities of the kingdom, with Venetian and Genoese quarters; William of Tyre, the kingdom's historian, is its archbishop. After 1187 it holds out against Saladin."},
  {name:"1291", from:1291, to:1292, exact:true, ruler:"The Mamluk Sultanate", tint:"#d6c2a0", note:"After the fall of Acre the Franks of Tyre leave by sea without a fight, and the Mamluks take the city and pull down its walls."},
  {name:"Mamluk and Ottoman", from:1292, to:1918, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"For centuries Ṣūr is a small fishing town among the ruins. It grows again from the 18th century as a port of the Shiʿi Jabal ʿAmil."},
  {name:"French Mandate", from:1918, to:1943, ruler:"British, then French military rule; the French Mandate of Lebanon (from 1920)", tint:"#d8b4b4", note:"Tyre becomes part of Greater Lebanon under the French Mandate."},
  {name:"Lebanon", from:1943, to:2026, ruler:"Lebanon", tint:"#b4c6e0", note:"Tyre is a town of independent Lebanon. Palestinian refugees of 1948 settle in camps around it. The town is hit in the wars of the following decades. The ancient remains are a UNESCO World Heritage Site since 1984."}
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
  {id:"island", at:[35.1945, 33.2725], side:"left", phases:[
    ...perPeriod(-2700, -332, {name:"Island city", state:"active", blurb:"The walled city on the island. Position approximate.", known:"consensus", basis:"Excavations (to cite); ancient descriptions (to quote)."}),
    ...perPeriod(-332, 1292, {name:"Tyre (peninsula city)", state:"active", blurb:"The old city on the former island.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1292, 2027, {name:"Ṣūr (old town)", state:"active", blurb:"The old town on the peninsula; Roman and Crusader remains.", known:"general", basis:"The site itself."})
  ]},
  {id:"bass", at:[35.2080, 33.2700], side:"right", phases:[
    ...perPeriod(-331, 634, {name:"Necropolis, arch and hippodrome (al-Bass)", state:"active", blurb:"On the mainland, at the root of the causeway. Position approximate.", known:"consensus", basis:"Excavations of M. Chéhab (to cite)."}),
    ...perPeriod(634, 2027, {name:"al-Bass (ruins)", state:"ruin", blurb:"The Roman remains, now an archaeological site.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"rashidieh", at:[35.2180, 33.2360], side:"right", phases:[
    ...perPeriod(1950, 2027, {name:"Rashidieh refugee camp", state:"active", blurb:"Palestinian refugee camp south of the town. Position approximate.", known:"general", basis:"General knowledge; to anchor (UNRWA)."})
  ]}
];

const CITY_NAMES = [
  {from:-2700, to:-332, name:"Tyre (Ṣur)"},
  {from:-332,  to:634,  name:"Tyros"},
  {from:634,   to:1124, name:"Ṣūr"},
  {from:1124,  to:1291, name:"Tyre (Sur)"},
  {from:1291,  to:2027, name:"Ṣūr · Tyre"}
];

const EXTENTS = [
  {cls:"walled", from:-2700, to:-332, ring:oval(35.1950, 33.2725, 0.0060, 0.0040)},
  {cls:"walled", from:-332,  to:1292, ring:oval(35.1965, 33.2725, 0.0080, 0.0045)}
];

const NAMES = [
  {form:"Ṣur-ri / Ṣurru", lang:"Akkadian (Amarna letters)", when:"14th c. BCE", anchor:"Amarna letters EA 146–155 (to quote)."},
  {form:"צֹר Ṣor", lang:"Phoenician / Hebrew", when:"Iron Age", anchor:"Bible, 1 Kings 5:15; Phoenician inscriptions (to quote)."},
  {form:"Τύρος Tyros", lang:"Greek", when:"From the 5th c. BCE", anchor:"Herodotus 2.44 (to quote)."},
  {form:"صور Ṣūr", lang:"Arabic", when:"From the 7th c.", anchor:"Arabic geographers (to quote)."}
];
const NAME_MORE = ["The name means 'rock' in the Semitic languages (to cite)."];
const NAME_ALT = "Greek Tyros and Latin Tyrus come from the Semitic Ṣur, 'rock'.";

ATLAS.addCity({
  id: "tyre", name: "Tyre", title: "Tyre through time",
  tri: [{t:"צור", lang:"he"}, {t:"صور", lang:"ar"}, {t:"Tyre"}],
  center: [35.2020, 33.2650], zoom: 13.4, start: 0.3,
  labelAt: [35.1960, 33.2725], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ṣurru · Ṣor · Tyros · Ṣūr · Tyre"
});
})();
