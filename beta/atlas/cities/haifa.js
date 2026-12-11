// Haifa / Ḥayfā / Shikmona: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/haifa.md). Never fill quotes in from memory.
// The place moved: Tel Shikmona on the cape, medieval Haifa east of it, then Zahir al-ʿUmar's new walled town (1761)
// further east on the bay, from which the modern city grew. The flight and expulsion of April 1948 has its own contested stop.
(function(){

const STOPS = [
  {name:"Shikmona", from:-1650, to:-332, ruler:"Canaanite towns, then Phoenicia, Israel, Assyria, Babylon and Persia in turn", tint:"#e6d3b0", note:"A small harbour town stands on the mound of Shikmona (Tell es-Samak) at the foot of Mount Carmel from the Middle Bronze Age; in the Iron Age and Persian periods it is a Phoenician-style coastal town with a purple-dye industry."},
  {name:"Hellenistic to Byzantine", from:-332, to:640, ruler:"The Hellenistic kingdoms, the Hasmoneans, Rome, then the Byzantine Empire", tint:"#c5b1d8", note:"Sycaminum (Shikmona) is a town on the coast road; the rabbis also know a fishing village called Haifa. In Byzantine times Shikmona has churches and fine mosaics."},
  {name:"Early Islamic and Crusader", from:640, to:1265, ruler:"The caliphates, then the Crusader Kingdom of Jerusalem (1100–1187, 1191–1265) and Saladin", tint:"#c9d6a6", note:"Ḥayfā is a small walled port with shipyards. The Crusaders take it in 1100, against its Jewish and Muslim defenders. Baybars destroys it in 1265."},
  {name:"Village and ruins", from:1265, to:1761, ruler:"The Mamluks, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"For five centuries Haifa is a small village and anchorage under Mount Carmel, in the shadow of Akko across the bay. Carmelite monks settle on the mountain in the 17th century."},
  {name:"Zahir's town to Ottoman port", from:1761, to:1917, ruler:"Ẓāhir al-ʿUmar (to 1775), then the Ottoman Empire", tint:"#d4c3a4", note:"The local ruler Zahir al-ʿUmar destroys the old village and builds a new walled town 2.5 km to the east, about 1761. It grows into a port: German Templers found a colony in 1869, the Hejaz Railway branch arrives in 1905 and the Bahá'í faith builds the Shrine of the Báb in 1909."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Haifa becomes the country's main port (1933) and industrial city, with the oil refinery and the Technion. By 1945 it has some 140,000 people, Jews and Arabs in about equal numbers."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War: the end of the Mandate and the 1948 war", tint:"#d6c2a0", note:"On 21–22 April 1948, as the British pull back to the port, the Haganah takes the Arab quarters. Of some 65,000 Arabs, only about 3,000–4,000 remain, mostly gathered in Wadi Nisnas. Why they left, and whether they were urged to stay or to go, is told very differently."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Haifa is Israel's third city and its main port. Wadi Salib and much of the old town are torn down; Jewish immigrants settle in the Arab houses. Arab citizens, about a tenth of the city, live in Wadi Nisnas, Halisa and other quarters."}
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
  {id:"shikmona", at:[34.9555, 32.8250], side:"left", phases:[
    {from:-1650, to:-332, name:"Shikmona (Tell es-Samak)", state:"active", blurb:"A harbour town on the cape; a purple-dye industry.", known:"consensus", basis:"Excavations of J. Elgavish (1963–79); recent work by the University of Haifa (to cite)."},
    {from:-332, to:640, name:"Sycaminum / Shikmona", state:"active", blurb:"A town on the coast road with churches and mosaics.", known:"consensus", basis:"Strabo; the Talmud; excavated mosaics (to quote)."},
    ...perPeriod(640, 2027, {name:"Tel Shikmona (ruin)", state:"ruin", blurb:"The abandoned mound by the shore.", known:"consensus", basis:"The site itself; the Survey of Western Palestine (to quote)."})
  ]},
  {id:"old", at:[34.9670, 32.8270], side:"right", phases:[
    {from:640, to:1265, name:"Ḥayfā (medieval walled port)", state:"active", blurb:"A small walled port, destroyed by Baybars in 1265. Position approximate.", known:"consensus", basis:"Nasir-i Khusraw (1047); Albert of Aachen on 1100 (to quote)."},
    {from:1265, to:1761, name:"Ḥayfā (village)", state:"active", blurb:"A small village and anchorage. Position approximate.", known:"consensus", basis:"Ottoman tax register 1596; travellers (to quote)."},
    ...perPeriod(1761, 2027, {name:"Ḥayfā al-ʿAtīqa (old Haifa, abandoned)", state:"ruin", blurb:"The old village, razed by Zahir al-ʿUmar about 1761. Position approximate.", known:"consensus", basis:"To anchor."})
  ]},
  {id:"town", at:[34.9985, 32.8180], side:"left", phases:[
    {from:1761, to:1917, name:"Ḥayfā (Zahir's walled town)", state:"active", blurb:"A new walled town on the bay, about 1761, growing into a port.", known:"consensus", basis:"Ottoman records; the Survey of Western Palestine (to quote)."},
    {from:1917, to:1948, name:"Haifa (the lower city)", state:"active", blurb:"The old town by the port, Arab quarters around it, Jewish quarters up the slope.", basis:"General knowledge; to anchor."},
    {from:1948, to:1949, exact:true, name:"Haifa (April 1948)", state:"active", blurb:"Taken by the Haganah on 21–22 April; most of its Arabs leave. Contested: see the 1948 stop.", basis:"To anchor (Israeli, British and Palestinian primary accounts)."},
    {from:1949, to:2027, name:"Haifa (downtown and Wadi Nisnas)", state:"active", blurb:"The lower city; much of the old town torn down after 1948.", basis:"General knowledge."}
  ]},
  {id:"shrine", at:[34.9873, 32.8143], side:"right", phases:[
    {from:1909, to:1917, name:"Shrine of the Báb", state:"active", blurb:"The tomb of the Báb, built by the Bahá'í faith in 1909 (dome 1953).", basis:"General knowledge; to anchor."},
    ...perPeriod(1917, 2027, {name:"Shrine of the Báb", state:"active", blurb:"The Bahá'í shrine and terraces on Mount Carmel.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-1650, to:-332, name:"Shikmona"},
  {from:-332,  to:640,  name:"Sycaminum · Shikmona"},
  {from:640,   to:1948, name:"Ḥayfā"},
  {from:1948,  to:2027, name:"Haifa · Ḥayfā"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:-332, to:640,  ring:oval(34.9555, 32.8250, 0.0020, 0.0015)},
  {cls:"walled", from:1761, to:1900, ring:oval(34.9985, 32.8180, 0.0040, 0.0020)},
  {cls:"sprawl", from:1949, to:2027, ring:oval(34.9900, 32.8000, 0.0350, 0.0300)}
];

const NAMES = [
  {form:"שִׁקְמוֹנָה Shikmona", lang:"Hebrew (Talmud)", when:"Roman", anchor:"Rabbinic sources (to quote)."},
  {form:"Συκάμινον Sycaminum", lang:"Greek", when:"Hellenistic and Roman", anchor:"Strabo 16.2.27 (to quote)."},
  {form:"חיפה Haifa", lang:"Hebrew (Talmud)", when:"Late Roman", anchor:"Babylonian Talmud, Shabbat 26a (fishermen of Haifa; to quote)."},
  {form:"حيفا Ḥayfā", lang:"Arabic", when:"From the 11th c.", anchor:"Nasir-i Khusraw, Safarnama (1047; Persian; to quote)."},
  {form:"Caiphas", lang:"Latin", when:"Crusader", anchor:"Crusader chroniclers (to quote)."}
];
const NAME_MORE = ["The Crusaders linked the name to Caiaphas, the high priest; the meaning is not known."];
const NAME_ALT = "";

ATLAS.addCity({
  id: "haifa", name: "Haifa", title: "Haifa through time",
  tri: [{t:"חיפה", lang:"he"}, {t:"حيفا", lang:"ar"}, {t:"Haifa · Shikmona"}],
  center: [34.9800, 32.8200], zoom: 13, start: 0.2,
  labelAt: [34.9800, 32.8340], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Shikmona · Sycaminum · Haifa · Ḥayfā · Caiphas"
});
})();
