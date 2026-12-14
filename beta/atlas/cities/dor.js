// Dor / Dora / al-Ṭanṭūra: a harbour town on the Carmel coast from the Bronze Age, and the Arab village beside it. Started 14 Dec 2026
// (first lean pass, automatic pipeline; added from the borders map, Zev 13 Dec: Dor was the seat of an Assyrian province). Bar for each
// period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it. Consensus / general-knowledge labels, no anchors yet;
// anchors from Grok (briefs/dor.md). Removals (Zev, 10, 12, 13 Dec): 1948 has its own stop. Tantura 1948 is one of the most disputed
// events of the war: DYNAMITE RULE (Zev, 11 Dec) — bare uncontested frame only, no claim in either direction until every account is
// anchored, never one-sided.
(function(){

const STOPS = [
  {name:"Bronze Age", from:-2000, to:-1150, ruler:"Canaanite rulers, under Egypt in the Late Bronze Age", tint:"#e3c3a3", note:"A harbour town on a low headland of the Carmel coast, with sheltered bays on either side."},
  {name:"Iron Age", from:-1150, to:-732, ruler:"The Sikil (Tjeker), then Phoenicians and the kingdom of Israel", tint:"#cba3b3", note:"An Egyptian tale of about 1075 BCE calls Dor a town of the Tjeker, one of the Sea Peoples. The Bible counts 'the height of Dor' among Solomon's districts."},
  {name:"Assyrian province", from:-732, to:-539, ruler:"The Assyrian Empire, then Babylon", tint:"#c9b9a0", note:"Tiglath-pileser III makes Duʾru the seat of an Assyrian province on the coast."},
  {name:"Persian", from:-539, to:-332, ruler:"The Persian Empire, through the king of Sidon", tint:"#b9c79c", note:"The Persian king grants Dor and Joppa to the king of Sidon: a Phoenician port with a grid of streets."},
  {name:"Hellenistic", from:-332, to:-63, ruler:"The Ptolemies and Seleucids, then the Hasmoneans", tint:"#a7c4d2", note:"Dora is a walled Greek town, besieged by the Seleucid Antiochus VII and later taken by the Hasmonean Alexander Jannaeus."},
  {name:"Roman and Byzantine", from:-63, to:640, ruler:"Rome (from 63 BCE), then Byzantium", tint:"#c5b1d8", note:"Pompey makes Dora a free city. It is overshadowed by Caesarea, built a few miles south, and shrinks; in Byzantine times a church stands east of the mound."},
  {name:"Early Islamic to Crusader", from:640, to:1291, ruler:"The caliphates, then the Kingdom of Jerusalem", tint:"#c9d6a6", note:"The old town is largely abandoned. The Crusaders build a small fort, Merle, on the mound."},
  {name:"Mamluk and Ottoman", from:1291, to:1917, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"The Arab fishing and farming village of al-Ṭanṭūra grows on the shore south of the old mound."},
  {name:"British Mandate", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Tantura is an Arab village of the Haifa district on the coast road."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"British Mandate, then the State of Israel", tint:"#d6c2a0", note:"Israeli forces take Tantura in May 1948, and its people are no longer living there after the war. What happened in and after the battle is among the most disputed events of the war. Each account will be shown once it is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"State of Israel", tint:"#b4c6e0", note:"Kibbutz Nahsholim and moshav Dor are founded on the village's land; the mound of Dor is excavated."}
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
  {id:"tel", at:[34.9160, 32.6170], side:"left", phases:[
    ...perPeriod(-2000, 640, {name:"Dor (the town on the mound)", state:"active", blurb:"The harbour town on its headland. Position approximate.", known:"consensus", basis:"Excavations at Tel Dor (E. Stern; I. Sharon and A. Gilboa; to cite)."}),
    ...perPeriod(640, 1100, {name:"Tel Dor (largely abandoned)", state:"ruin", blurb:"The old town mound.", known:"consensus", basis:"Excavations at Tel Dor (to cite)."}),
    ...perPeriod(1100, 1291, {name:"Merle (Crusader fort)", state:"active", blurb:"A small Crusader fort on the mound. Position approximate.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1291, 2027, {name:"Tel Dor (ruins)", state:"ruin", blurb:"The excavated mound.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"church", at:[34.9200, 32.6160], side:"right", phases:[
    ...perPeriod(-63, 640, {name:"Byzantine church", state:"active", blurb:"A church east of the mound. Position approximate; dates to anchor.", known:"consensus", basis:"Excavations (C. Dauphin; to cite)."}),
    ...perPeriod(640, 2027, {name:"Byzantine church (ruins)", state:"ruin", blurb:"The excavated church.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"tantura", at:[34.9190, 32.6115], side:"right", phases:[
    ...perPeriod(1291, 1948, {name:"al-Ṭanṭūra", state:"active", blurb:"The Arab village on the shore. When it was founded is to anchor. Position approximate.", known:"consensus", basis:"Survey of Western Palestine; 1945 Village Statistics (to anchor)."}),
    ...perPeriod(1948, 2027, {name:"Site of al-Ṭanṭūra", state:"ruin", blurb:"The village site, by the beach of Nahsholim.", known:"general", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-2000, to:-332, name:"Dor (Duʾru)"},
  {from:-332,  to:640,  name:"Dora"},
  {from:640,   to:1291, name:"Dor"},
  {from:1291,  to:1948, name:"al-Ṭanṭūra"},
  {from:1948,  to:2027, name:"Dor · Nahsholim"}
];

const EXTENTS = [
  {cls:"walled", from:-2000, to:640, ring:oval(34.9160, 32.6170, 0.0018, 0.0028)},
  {cls:"town",   from:1700,  to:1948, ring:oval(34.9190, 32.6115, 0.0020, 0.0018)}
];

const NAMES = [
  {form:"D-j-r / Dʾr", lang:"Egyptian", when:"c. 1075 BCE", anchor:"The Report of Wenamun (to quote)."},
  {form:"דּוֹר Dor; נָפַת דּוֹר 'the height of Dor'", lang:"Hebrew", when:"Iron Age", anchor:"Joshua 12:23; 1 Kings 4:11 (to quote)."},
  {form:"Duʾru", lang:"Akkadian", when:"8th–7th c. BCE", anchor:"Assyrian provincial texts (to quote)."},
  {form:"Δῶρα Dōra", lang:"Greek", when:"Hellenistic–Roman", anchor:"Josephus; city coins (to quote)."},
  {form:"الطنطورة al-Ṭanṭūra", lang:"Arabic", when:"Ottoman to 1948", anchor:"Survey of Western Palestine; village lists (to quote)."}
];
const NAME_MORE = ["The Arabic village name al-Ṭanṭūra is often said to mean 'the peak' or a pointed headdress (to cite)."];
const NAME_ALT = "Some sources write the village name as Tantura or Tantoura.";

ATLAS.addCity({
  id: "dor", name: "Dor / al-Ṭanṭūra", title: "Dor and al-Ṭanṭūra through time",
  tri: [{t:"דור", lang:"he"}, {t:"الطنطورة", lang:"ar"}, {t:"Dor / Tantura"}],
  center: [34.9180, 32.6145], zoom: 15.0, start: 0.3,
  labelAt: [34.9160, 32.6185], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Dʾr · Dor · Duʾru · Dōra · al-Ṭanṭūra"
});
})();
