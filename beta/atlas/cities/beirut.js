// Beirut / Bayrūt / Berytus: from the Amarna letters to the capital of Lebanon. Started 14 Dec 2026 (first lean pass, automatic
// pipeline; added from the borders map, Zev 13 Dec: cities important on that map belong on this one). Bar for each period (Zev, 7 Dec):
// the place existed then, where it stood, and who ruled it. Consensus / general-knowledge labels, no anchors yet; anchors from Grok
// (briefs/beirut.md). Removals, each its own stop (Zev, 10, 12, 13 Dec): 1110 (Crusader storm), 1291 (the Franks leave), the civil war
// 1975–1990 and 2024 (frame only: nothing claimed about who did what until each side is anchored, Zev 11 Dec).
(function(){

const STOPS = [
  {name:"Bronze Age", from:-3000, to:-1200, ruler:"Local kings, under Egypt in the Late Bronze Age", tint:"#e3c3a3", note:"A small walled town on a hill by the harbour. In the 14th century BCE its king Ammunira writes to Pharaoh in the Amarna letters."},
  {name:"Iron Age to Hellenistic", from:-1200, to:-64, ruler:"Phoenician city-kings under Assyria, Babylon and Persia; then the Ptolemies and Seleucids", tint:"#d4a8a8", note:"A minor Phoenician town beside Sidon and Byblos. Under the Seleucids it is renamed Laodicea in Phoenicia."},
  {name:"Roman and Byzantine", from:-64, to:635, ruler:"Rome (from 64 BCE), then Byzantium", tint:"#c5b1d8", note:"Augustus makes Berytus a Roman colony for veterans. It grows famous for its school of Roman law. In 551 an earthquake and tidal wave wreck the city."},
  {name:"Early Islamic", from:635, to:1110, ruler:"The Rashidun, Umayyad, Abbasid and Fatimid caliphates", tint:"#c9d6a6", note:"Bayrūt is a small walled port of the province of Damascus, guarding the coast."},
  {name:"1110", from:1110, to:1111, exact:true, ruler:"The Kingdom of Jerusalem", tint:"#d6c2a0", note:"Baldwin I of Jerusalem takes Beirut by storm after a siege of about two months; many of its people are killed."},
  {name:"Crusader", from:1111, to:1291, ruler:"The Lordship of Beirut (Kingdom of Jerusalem); Ayyubid 1187–1197", tint:"#d4c5a0", note:"Beirut is a Crusader lordship. Saladin takes it in 1187; the Franks return in 1197, and the Ibelin lords build a palace there. The cathedral of St John is later the Great ʿUmarī Mosque."},
  {name:"1291", from:1291, to:1292, exact:true, ruler:"The Mamluk Sultanate", tint:"#d6c2a0", note:"After the fall of Acre the Mamluks take Beirut; the Franks leave or are taken, and the walls are pulled down."},
  {name:"Mamluk and Ottoman", from:1292, to:1918, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"For centuries a modest port. In the 19th century Beirut grows fast: a silk and trade port, seat of missions and colleges, and from 1888 capital of an Ottoman province."},
  {name:"French Mandate", from:1918, to:1943, ruler:"British, then French military rule; the French Mandate (Greater Lebanon from 1920)", tint:"#b9c9d6", note:"Beirut is the capital of Greater Lebanon under French Mandate."},
  {name:"Lebanon", from:1943, to:1975, ruler:"The Lebanese Republic", tint:"#a9c4b0", note:"Beirut is the capital of independent Lebanon, a banking and university city. Palestinian refugees arrive from 1948; camps such as Shatila and Burj al-Barajneh grow on its edges."},
  {name:"Civil war", from:1975, to:1990, ruler:"The Lebanese Republic; militias; Syrian and Israeli forces", tint:"#d6c2a0", note:"War in Lebanon. Beirut is split into east and west, and many of its people are killed, driven from their quarters or flee the country. How it happened is told differently; each side's account will be shown once anchored."},
  {name:"Lebanon", from:1990, to:2024, ruler:"The Lebanese Republic", tint:"#a9c4b0", note:"The city centre is rebuilt. In August 2020 a huge explosion in the port wrecks much of the city."},
  {name:"2024", from:2024, to:2025, exact:true, ruler:"The Lebanese Republic", tint:"#d6c2a0", note:"In the war of 2024 many people leave the southern suburbs of Beirut. How it happened is told differently; each side's account will be shown once anchored."},
  {name:"Lebanon", from:2025, to:2026, ruler:"The Lebanese Republic", tint:"#a9c4b0", note:"Beirut is the capital of Lebanon."}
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
  {id:"tell", at:[35.5085, 33.9000], side:"right", phases:[
    ...perPeriod(-3000, -64, {name:"Bronze and Iron Age town", state:"active", blurb:"The early town on its hill by the old harbour, excavated in the 1990s. Position approximate.", known:"consensus", basis:"Downtown excavations (to cite)."}),
    ...perPeriod(-64, 2027, {name:"Site of the early town", state:"ruin", blurb:"Under the modern city centre.", known:"consensus", basis:"Downtown excavations (to cite)."})
  ]},
  {id:"city", at:[35.5050, 33.8960], side:"left", phases:[
    ...perPeriod(-64, 635, {name:"Berytus", state:"active", blurb:"The Roman colony; baths and colonnaded streets survive in the city centre.", known:"consensus", basis:"The Roman baths and the downtown excavations (to cite)."}),
    ...perPeriod(635, 1918, {name:"Bayrūt (walled town)", state:"active", blurb:"The old walled town by the port. Position approximate.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1918, 2027, {name:"Beirut city centre", state:"active", blurb:"The centre of the modern city.", known:"general", basis:"The city itself."})
  ]},
  {id:"mosque", at:[35.5065, 33.8965], side:"right", phases:[
    ...perPeriod(1150, 1291, {name:"Cathedral of St John", state:"active", blurb:"The Crusader cathedral. Date to anchor.", known:"consensus", basis:"The building itself."}),
    ...perPeriod(1291, 2027, {name:"Great ʿUmarī Mosque", state:"active", blurb:"The Crusader cathedral, made a mosque under the Mamluks.", known:"consensus", basis:"The building itself."})
  ]},
  {id:"synagogue", at:[35.4990, 33.8955], side:"left", phases:[
    ...perPeriod(1918, 2027, {name:"Wadi Abu Jamil (Jewish quarter)", state:"active", blurb:"The old Jewish quarter and the Maghen Abraham synagogue (1920s). Position approximate.", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"shatila", at:[35.4980, 33.8630], side:"left", phases:[
    ...perPeriod(1949, 2027, {name:"Shatila refugee camp", state:"active", blurb:"Palestinian refugee camp in the southern part of the city. Position approximate.", known:"general", basis:"General knowledge; to anchor (UNRWA)."})
  ]}
];

const CITY_NAMES = [
  {from:-3000, to:-200, name:"Biruta"},
  {from:-200,  to:-64,  name:"Laodicea in Phoenicia"},
  {from:-64,   to:635,  name:"Berytus"},
  {from:635,   to:1110, name:"Bayrūt"},
  {from:1110,  to:1291, name:"Baruth"},
  {from:1291,  to:2027, name:"Bayrūt · Beirut"}
];

const EXTENTS = [
  {cls:"walled", from:-3000, to:-64, ring:oval(35.5085, 33.9000, 0.0025, 0.0018)},
  {cls:"town",   from:-64,   to:635, ring:oval(35.5050, 33.8960, 0.0090, 0.0060)},
  {cls:"walled", from:635,   to:1918, ring:oval(35.5060, 33.8975, 0.0055, 0.0040)}
];

const NAMES = [
  {form:"Biruta / Be-ru-ta", lang:"Akkadian (Amarna letters)", when:"14th c. BCE", anchor:"Amarna letters, e.g. EA 141–143 (Ammunira; to quote)."},
  {form:"Βηρυτός Bērytos", lang:"Greek", when:"Hellenistic on", anchor:"Greek authors and coins (to quote)."},
  {form:"Colonia Iulia Augusta Felix Berytus", lang:"Latin", when:"Roman", anchor:"Roman inscriptions and coins (to quote)."},
  {form:"بيروت Bayrūt", lang:"Arabic", when:"From the 7th c.", anchor:"Arabic geographers (to quote)."}
];
const NAME_MORE = ["The name is usually taken to mean 'wells', from the Semitic root b-'-r (to cite)."];
const NAME_ALT = "The Crusaders called the city Baruth.";

ATLAS.addCity({
  id: "beirut", name: "Beirut", title: "Beirut through time",
  tri: [{t:"ביירות", lang:"he"}, {t:"بيروت", lang:"ar"}, {t:"Beirut"}],
  center: [35.5040, 33.8900], zoom: 13.2, start: 0.3,
  labelAt: [35.5050, 33.8985], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Biruta · Bērytos · Berytus · Bayrūt · Beirut"
});
})();
