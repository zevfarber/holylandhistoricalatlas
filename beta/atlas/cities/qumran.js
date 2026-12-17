// Qumran / Khirbet Qumran: city data for the shared beta atlas map. Started 17 Dec 2026 (first lean pass, city pipeline).
// Hard items for Grok (brief qumran): who lived at Qumran (Essene identification vs other views, each with its holders),
// the end of the settlement c. 68 CE, and the scrolls' ownership after 1967 (contested). Routine stops: qumran-routine (HELD).
// Positions: the site from OpenStreetMap; Cave 4 and Cave 1 placed by eye (approximate).
// No quotes from memory: PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Iron Age", from:-750, to:-586, ruler:"The kingdom of Judah", tint:"#e6d3b0", note:"A small Judahite fort or farmstead stands on the marl terrace above the Dead Sea, probably from the 8th–7th century BCE, and is abandoned by the time of the Babylonian conquest."},
  {name:"Abandoned", from:-586, to:-100, ruler:"Babylon, Persia, the Hellenistic kingdoms, then the Hasmoneans", tint:"#cdb8a2", note:"The site lies empty."},
  {name:"Second Temple settlement", from:-100, to:68, ruler:"The Hasmoneans, Herod, then Rome", tint:"#c5b1d8", note:"A building complex with ritual baths, cisterns, a pottery workshop and a long assembly hall is in use from about 100 BCE (the start is debated). The scrolls found in the nearby caves are tied to it by most scholars. Who lived here, and whether they were Essenes, is debated."},
  {name:"c. 68 CE", from:68, to:69, ruler:"Rome (the First Revolt)", tint:"#d6c2a0", note:"The settlement is destroyed in the war against Rome, by most accounts in 68 CE, and its community comes to an end. What happened to its people, and when and why the scrolls were put in the caves, is told differently; each view will be shown once anchored."},
  {name:"Roman", from:69, to:135, ruler:"Rome", tint:"#c5b1d8", note:"A small Roman post uses part of the ruins for a few years; rebels may pass through during the Bar Kokhba revolt (132–135)."},
  {name:"Ruin", from:135, to:1947, ruler:"Rome, Byzantium, the caliphates, Crusaders, Ayyubids, Mamluks, Ottomans, then the British Mandate", tint:"#cdb8a2", note:"Khirbet Qumran is a ruin by the Dead Sea, visited by a few 19th-century explorers."},
  {name:"1947", from:1947, to:1948, exact:true, ruler:"The British Mandate", tint:"#d8b4b4", note:"Bedouin shepherds of the Taʿamira tribe find jars with scrolls in a cave near the ruin. The first scrolls pass through dealers in Bethlehem and Jerusalem to scholars."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed in 1950; contested)", tint:"#c8b9a8", note:"Roland de Vaux and Gerald Lankester Harding excavate the ruin (1951–56) and more caves are found, Cave 4 among them, with thousands of fragments."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (military government, Area C from 1995; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967; Qumran becomes an Israeli national park. Who owns the scrolls found here is disputed. The terms used for this rule are contested."}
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

const PERIOD_ANCHORS = [null, null, null, null, null, null, null, null, null];

const SITES = [
  {id:"site", at:[35.4590, 31.7411], side:"left", phases:[
    ...perPeriod(-750, -586, {name:"Iron Age fort", state:"active", blurb:"A small Judahite building on the terrace.", known:"consensus", basis:"De Vaux's excavations (to cite)."}),
    ...perPeriod(-586, -100, {name:"Abandoned ruin", state:"ruin", blurb:"Empty.", known:"consensus", basis:"De Vaux's excavations (to cite)."}),
    ...perPeriod(-100, 69, {name:"Qumran settlement", state:"active", blurb:"Buildings, cisterns, ritual baths and workshops. Who lived here is debated.", known:"consensus", basis:"De Vaux; Magness 2002 (to cite)."}),
    ...perPeriod(69, 135, {name:"Qumran (Roman post)", state:"active", blurb:"Part of the ruins reused.", known:"consensus", basis:"De Vaux (to cite)."}),
    ...perPeriod(135, 1951, {name:"Khirbet Qumran (ruin)", state:"ruin", blurb:"The ruin above the Dead Sea.", known:"consensus", basis:"19th-century explorers (to cite)."}),
    ...perPeriod(1951, 2027, {name:"Qumran (excavated site)", state:"ruin", blurb:"Excavated 1951–56; today a national park.", basis:"General knowledge."})
  ]},
  {id:"cave4", at:[35.4579, 31.7417], side:"right", phases:[
    ...perPeriod(-100, 2027, {name:"Cave 4", state:"ruin", blurb:"The cave in the marl cliff below the site that held most of the scroll fragments. Position approximate.", known:"consensus", basis:"Found 1952 (to cite)."})
  ]},
  {id:"cave1", at:[35.4637, 31.7480], side:"right", phases:[
    ...perPeriod(-100, 2027, {name:"Cave 1", state:"ruin", blurb:"The cave where the first scrolls were found in 1947, about 1 km north. Position approximate.", known:"consensus", basis:"To cite."})
  ]}
];

const CITY_NAMES = [
  {from:-750, to:-586, name:"Qumran (Iron Age fort)"},
  {from:-586, to:1947, name:"Khirbet Qumran"},
  {from:1947, to:2027, name:"Qumran"}
];

const EXTENTS = [
  {cls:"town", from:-100, to:69, ring:oval(35.4590, 31.7411, 0.0010, 0.0008)}
];

const NAMES = [
  {form:"خربة قمران Khirbet Qumran", lang:"Arabic", when:"Later", anchor:"The Arabic name of the ruin (to anchor). Whether Qumran is the biblical Secacah or City of Salt (Joshua 15:61–62) is debated."},
  {form:"קומראן Qumran", lang:"Hebrew", when:"Modern", anchor:"The national park's name (general knowledge)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "qumran", name: "Qumran", title: "Qumran through time",
  tri: [{t:"קומראן", lang:"he"}, {t:"خربة قمران", lang:"ar"}, {t:"Qumran"}],
  center: [35.4605, 31.7435], zoom: 14.8, start: 0.3,
  labelAt: [35.4560, 31.7440], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Qumran · Khirbet Qumran"
});
})();
