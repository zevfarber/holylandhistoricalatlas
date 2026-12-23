// Dibon / Dhiban: Mesha's capital of Moab, where his stele was found in 1868 and broken by the Bani Hamida before it reached
// Paris; Nabataean and Byzantine town; Umayyad and Mamluk village; a Jordanian town. Started 23 Dec 2026 (first lean pass,
// city pipeline; from the borders map). No removal stop at Dibon: the stele's killings and captives at Ataroth and Nebo are
// other places (brief asks). Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Early town", from:-3000, to:-900, ruler:"Local peoples", tint:"#c9b48a", note:"Early Bronze remains and a long gap (excavations, to anchor). Whether Dibon is the Tbn of Egyptian lists is debated."},
  {name:"Mesha's capital", from:-900, to:-582, ruler:"The kingdom of Moab", tint:"#cba3b3", note:"Mesha, king of Moab, ‘the Dibonite’, sets up a stele about 840 BCE telling how he threw off Israel's rule and built his royal quarter here (the Mesha Stele, to anchor). The Bible tells Israel's side of the war in 2 Kings 3 (scholarship has no firm date for the sources of this book, and suggested dates range widely)."},
  {name:"After Moab", from:-582, to:106, ruler:"Babylon, Persia, the Hellenistic kingdoms, then the Nabataeans", tint:"#d2c4a8", note:"Josephus says Babylon subdued Moab in 582 BCE (to anchor). A Nabataean temple stands on the mound (excavations, to anchor)."},
  {name:"Roman and Byzantine", from:106, to:636, ruler:"Rome (the province of Arabia), then Byzantium", tint:"#d2c4a8", note:"Eusebius calls Dibon ‘a very large village’; churches are built (to anchor)."},
  {name:"Village", from:636, to:1921, ruler:"The caliphates, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"An Umayyad and Mamluk village, later a camping place of the Bani Hamida (to anchor). In 1868 the missionary F. A. Klein is shown the stele; rival bids follow and it is broken before Clermont-Ganneau gets a squeeze and the pieces reach the Louvre (to anchor)."},
  {name:"Jordanian town", from:1921, to:2026, ruler:"The Emirate of Transjordan, then Jordan", tint:"#c8b9a8", note:"Dhiban grows as a town of settled Bani Hamida families; excavations from 1950 (to anchor). In 2011 local protests here are among the first of Jordan's Arab Spring (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"tell", at:[35.7745, 31.5025], side:"left", phases:[
    ...perPeriod(-3000, 1921, {name:"Dibon", state:"active", blurb:"The mound of Dibon. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1921, 2027, {name:"Tell Dhiban", state:"ruin", blurb:"The excavated mound. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"town", at:[35.7790, 31.5000], side:"right", phases:[
    ...perPeriod(1921, 2027, {name:"Dhiban (town)", state:"active", blurb:"The modern town. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-3000, to:636, name:"Dibon"},
  {from:636, to:2027, name:"Dhiban"}
];

const EXTENTS = [];

const NAMES = [
  {form:"דיבן Dibon (Moabite dybn)", lang:"Moabite / Hebrew", when:"Iron Age", anchor:"Mesha Stele line 1–2 (to cite)."},
  {form:"Δαιβων Daibon", lang:"Greek", when:"Eusebius", anchor:"To cite."},
  {form:"ذيبان Dhībān", lang:"Arabic", when:"Islamic period to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "dibon", name: "Dibon", title: "Dibon and Dhiban through time",
  tri: [{t:"דיבון", lang:"he"}, {t:"ذيبان", lang:"ar"}, {t:"Dibon"}],
  center: [35.776, 31.501], zoom: 14.4, start: 0.3,
  labelAt: [35.7745, 31.5010], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Dibon · Dhiban"
});
})();
