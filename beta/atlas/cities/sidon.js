// Sidon / Ṣaydā / Tsidon: Phoenician port city from the Amarna letters to today's Lebanese town. Started 13 Dec 2026 (first lean pass,
// automatic pipeline; added from the borders map, Zev 12–13 Dec: cities important on that map belong on this one). Bar for each period
// (Zev, 7 Dec): the place existed then, where it stood, and who ruled it. Consensus / general-knowledge labels, no anchors yet; anchors
// from Grok (briefs/sidon.md). Removals, each its own stop (Zev, 10 and 12 Dec): 677 BCE (Esarhaddon destroys the city and deports its
// people), 351 BCE (the city burns in its revolt against Artaxerxes III), 1110 (Muslim people leave under the Crusader surrender terms),
// 1291 (the Franks leave the Sea Castle). Whether modern flights (1948 arrivals, 1982, 1985) need their own stops is asked in the brief;
// nothing is claimed about them until anchored on both sides (Zev, 11 Dec).
(function(){

const STOPS = [
  {name:"Bronze Age", from:-3000, to:-1200, ruler:"Kings of Sidon, under Egypt in the Late Bronze Age", tint:"#e3c3a3", note:"A harbour town on a small headland with offshore islets. In the 14th century BCE its king Zimredda appears in the Amarna letters."},
  {name:"Phoenician kingdom", from:-1200, to:-677, ruler:"The kings of Sidon, paying tribute to Assyria from the 9th century", tint:"#d4a8a8", note:"Sidon is one of the leading Phoenician cities; the Bible often names the Phoenicians as a whole 'Sidonians'."},
  {name:"677 BCE", from:-677, to:-676, exact:true, ruler:"The Assyrian Empire", tint:"#d6c2a0", note:"After Sidon rebels, the Assyrian king Esarhaddon destroys the city, beheads its king and deports its people, and builds a new town named after himself nearby."},
  {name:"Assyrian and Babylonian", from:-676, to:-539, ruler:"Assyria, then Babylon", tint:"#c9b9a0", note:"Sidon is rebuilt and again ruled by its own kings, under Assyria and then Babylon."},
  {name:"Persian", from:-539, to:-351, ruler:"The Persian Empire, through the kings of Sidon", tint:"#b9c79c", note:"Sidon is the chief city of Phoenicia under Persia and supplies its fleet. Its kings build the temple of Eshmun outside the city and are buried in great stone coffins."},
  {name:"351 BCE", from:-351, to:-350, exact:true, ruler:"The Persian king Artaxerxes III", tint:"#d6c2a0", note:"Sidon leads a revolt against Persia. When its king betrays it, the townspeople burn the city with themselves inside rather than surrender; the Greek historian Diodorus puts the dead at over 40,000."},
  {name:"Hellenistic, Roman and Byzantine", from:-350, to:636, ruler:"Persia, then Alexander (333 BCE), the Ptolemies and Seleucids, Rome (from 64 BCE) and Byzantium", tint:"#c5b1d8", note:"Sidon opens its gates to Alexander. It is a rich port, known for glass and purple dye, and later the seat of a bishop."},
  {name:"Early Islamic", from:636, to:1110, ruler:"The Rashidun, Umayyad, Abbasid and Fatimid caliphates", tint:"#c9d6a6", note:"Ṣaydā is a walled harbour town of the province of Damascus."},
  {name:"1110", from:1110, to:1111, exact:true, ruler:"The Kingdom of Jerusalem", tint:"#d6c2a0", note:"Baldwin I, with a Norwegian fleet under Sigurd, besieges Sidon. It surrenders on terms, and many of its Muslim people leave for Damascus."},
  {name:"Crusader", from:1111, to:1291, ruler:"The Lordship of Sidon (Kingdom of Jerusalem); Ayyubid 1187–1197", tint:"#d4c5a0", note:"Sidon is the seat of a Crusader lordship. Saladin takes it in 1187; the Franks return. The Sea Castle is built on an islet in 1228, and the Templars buy the town in 1260."},
  {name:"1291", from:1291, to:1292, exact:true, ruler:"The Mamluk Sultanate", tint:"#d6c2a0", note:"After the fall of Acre the Templars hold the Sea Castle for some weeks, then leave by sea; the Mamluks take Sidon and pull down its defences."},
  {name:"Mamluk and Ottoman", from:1292, to:1918, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"Ṣaydā revives as a port. In the 17th century the emir Fakhr al-Dīn makes it his base and builds the Khan al-Franj for French merchants; it is the seat of an Ottoman province from 1660."},
  {name:"French Mandate", from:1918, to:1943, ruler:"British, then French military rule; the French Mandate (Greater Lebanon from 1920)", tint:"#b9c9d6", note:"Sidon becomes part of Greater Lebanon under French Mandate."},
  {name:"Lebanon", from:1943, to:2026, ruler:"The Lebanese Republic", tint:"#a9c4b0", note:"Ṣaydā is the main city of south Lebanon. Palestinian refugees arrive in 1948; the camp of ʿAyn al-Ḥilwa grows beside the town. Sidon is fought over in the wars of 1975–90."}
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
  {id:"city", at:[35.3740, 33.5620], side:"left", phases:[
    ...perPeriod(-3000, 1292, {name:"Sidon (old city)", state:"active", blurb:"The town on its headland by the harbour, under today's old city. Position approximate.", known:"consensus", basis:"Excavations at the College site (C. Doumet-Serhal, to cite)."}),
    ...perPeriod(1292, 2027, {name:"Ṣaydā (old city)", state:"active", blurb:"The old walled town and its souks.", known:"general", basis:"The site itself."})
  ]},
  {id:"seacastle", at:[35.3714, 33.5672], side:"left", phases:[
    ...perPeriod(1228, 2027, {name:"Sea Castle", state:"active", blurb:"The Crusader castle on an islet, joined to the shore by a causeway; built 1228.", known:"consensus", basis:"The building itself; date to anchor."})
  ]},
  {id:"eshmun", at:[35.3986, 33.5853], side:"right", phases:[
    ...perPeriod(-539, 636, {name:"Temple of Eshmun", state:"active", blurb:"The sanctuary of Sidon's healing god, northeast of the city by the Awali river. Position approximate.", known:"consensus", basis:"Excavations of M. Dunand (to cite); inscriptions of the kings of Sidon (to quote)."}),
    ...perPeriod(636, 2027, {name:"Temple of Eshmun (ruins)", state:"ruin", blurb:"The excavated sanctuary.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"khan", at:[35.3730, 33.5636], side:"right", phases:[
    ...perPeriod(1600, 2027, {name:"Khan al-Franj", state:"active", blurb:"The caravanserai built for French merchants in the 17th century.", known:"consensus", basis:"The building itself; date to anchor."})
  ]},
  {id:"camp", at:[35.3833, 33.5444], side:"right", phases:[
    ...perPeriod(1948, 2027, {name:"ʿAyn al-Ḥilwa refugee camp", state:"active", blurb:"Palestinian refugee camp southeast of the town. Position approximate.", known:"general", basis:"General knowledge; to anchor (UNRWA)."})
  ]}
];

const CITY_NAMES = [
  {from:-3000, to:-332, name:"Ṣidon"},
  {from:-332,  to:636,  name:"Sidon"},
  {from:636,   to:1110, name:"Ṣaydā"},
  {from:1110,  to:1291, name:"Sidon (Sagette)"},
  {from:1291,  to:2027, name:"Ṣaydā · Sidon"}
];

const EXTENTS = [
  {cls:"walled", from:-3000, to:1292, ring:oval(35.3745, 33.5620, 0.0040, 0.0035)},
  {cls:"town",   from:1292,  to:1948, ring:oval(35.3750, 33.5615, 0.0045, 0.0040)}
];

const NAMES = [
  {form:"Ṣiduna", lang:"Akkadian (Amarna letters)", when:"14th c. BCE", anchor:"Amarna letters EA 144 (Zimredda; to quote)."},
  {form:"צִידוֹן Ṣidon", lang:"Phoenician / Hebrew", when:"Iron Age", anchor:"Bible, Genesis 10:15; the Eshmunazar sarcophagus (to quote)."},
  {form:"Σιδών Sidōn", lang:"Greek", when:"From Homer on", anchor:"Homer, Iliad 6.290 (to quote)."},
  {form:"صيدا Ṣaydā", lang:"Arabic", when:"From the 7th c.", anchor:"Arabic geographers (to quote)."}
];
const NAME_MORE = ["The name is often explained as 'fishing place', from the Semitic root ṣ-y-d (to cite)."];
const NAME_ALT = "The Crusaders called the city Sagette or Saete.";

ATLAS.addCity({
  id: "sidon", name: "Sidon", title: "Sidon through time",
  tri: [{t:"צידון", lang:"he"}, {t:"صيدا", lang:"ar"}, {t:"Sidon"}],
  center: [35.3790, 33.5660], zoom: 13.6, start: 0.3,
  labelAt: [35.3745, 33.5605], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ṣiduna · Ṣidon · Sidōn · Ṣaydā · Sidon"
});
})();
