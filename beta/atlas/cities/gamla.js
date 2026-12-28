// Gamla: Jewish town on a camel-shaped ridge in the lower Golan, taken by Vespasian's army in 67 CE (Josephus, War 4.1–83);
// own exact event stop for the siege and the end of the town (its people killed or thrown down, by Josephus' account; never
// resettled). Early synagogue. Byzantine village Deir Qeruh nearby. Site identified and excavated from 1968 (Gutman).
// Started 26 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Hellenistic and Hasmonean town", from:-200, to:-4, ruler:"The Seleucids, then the Hasmoneans (Alexander Jannaeus takes it, by Josephus), then Herod", tint:"#d2c4a8", note:"A walled town grows on the steep ridge, its houses terraced down the slope (excavations, to anchor). Josephus says Alexander Jannaeus took it (to anchor)."},
  {name:"Jewish town", from:-4, to:66, ruler:"Herod's sons, then Agrippa II", tint:"#d2c4a8", note:"A Jewish town with one of the oldest synagogues known in the land, from before 70 CE (excavations, to anchor). Josephus, who commanded in Galilee in 66–67, fortified it (to anchor)."},
  {name:"67 CE", from:67, to:68, exact:true, event:true, ruler:"Rome (Vespasian)", tint:"#d8a898", note:"In autumn 67 Vespasian's legions besiege Gamla and break in. Josephus tells that 4,000 were killed by the Romans and 5,000 threw themselves down the cliffs, and that only two women survived (Jewish War 4.80–83). The town is never lived in again. How far the numbers can be trusted is debated (to anchor)."},
  {name:"Empty ridge", from:68, to:1968, ruler:"Rome, Byzantium, the caliphates and later rulers", tint:"#cdb8a2", note:"The ruins lie empty on the ridge; a Byzantine village, Deir Qeruh, stands on the hill above (to anchor). The site's name is forgotten and scholars place Gamla elsewhere (to anchor)."},
  {name:"Found and excavated", from:1968, to:2026, exactFrom:true, ruler:"Israel (the Golan, taken in 1967; its status is contested)", tint:"#b4c6e0", note:"After 1967 the ridge is identified as Gamla, and Shmaryahu Gutman excavates from 1976 (to anchor). A nature reserve with a griffon vulture colony. Gamla becomes a symbol in Israel, like Masada; popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", shows:"Josephus, who had commanded the Jewish forces in Galilee and wrote in Rome in the 70s, gives the numbers of the dead at Gamla and says only two women survived. He was not at Gamla when it fell; how far his figures can be trusted is debated by scholars.", "claim": "Josephus tells that when Vespasian's army took Gamla in 67 CE, the Romans killed 4,000 and more than 5,000 threw themselves down the cliffs; only two women survived.", "quote": "τετρακισχίλιοι μέν γε ὑπὸ τούτων ἐσφάγησαν, οἱ δὲ ῥίψαντες ἑαυτοὺς ὑπὲρ πεντακισχιλίους εὑρέθησαν. διεσώθη δὲ πλὴν δύο γυναικῶν οὐδείς", "trans": "Four thousand were slaughtered by them [the Romans], while those who had thrown themselves down were found to be more than five thousand. No one was saved except two women", "transNote": "AI translation (Claude)", "where": "Josephus, Jewish War 4.80–81 (Greek, ed. Niese, Perseus Digital Library). The two women, he adds, were daughters of the sister of Philip son of Iakimos, an officer of King Agrippa. He dates the fall to the 23rd of Hyperberetaios (4.83), the autumn of 67 CE.", "also": [{"claim": "The same in Whiston's English (1737).", "quote": "the Romans slew but four thousand, whereas the number of those that had thrown themselves down was found to be five thousand: nor did any one escape except two women", "where": "Josephus, Jewish War 4.1.10, tr. W. Whiston (Project Gutenberg 2850). Whiston has ‘five thousand’ where the Greek says ‘more than five thousand’, and calls the women Philip's daughters where the Greek says his sister's daughters."}], "more": ["The excavations of Shmaryahu Gutman and Danny Syon (Israel Antiquities Authority) and scholars' views on Josephus' numbers are still being researched."]};
const SITES = [
  {id:"town", at:[35.7406, 32.9024], side:"left", phases:[
    ...perPeriod(-200, 68, {name:"Gamla", state:"active", blurb:"The town on the ridge. Position: OpenStreetMap node 1596307984.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(68, 2027, {name:"Gamla (ruins)", state:"ruin", blurb:"Position: OpenStreetMap node 1596307984.", known:"consensus", basis:"Excavations (to cite)."})
  ]},
  {id:"synagogue", at:[35.7407, 32.9024], side:"right", phases:[
    ...perPeriod(-4, 68, {name:"Synagogue", state:"active", blurb:"One of the oldest synagogues known. Position: OpenStreetMap way 734139359.", known:"consensus", basis:"Excavations (to cite)."})
  ]},
  {id:"deir-qeruh", at:[35.7459, 32.9062], side:"right", phases:[
    ...perPeriod(324, 2027, {name:"Deir Qeruh", state:"ruin", blurb:"Byzantine village above the ridge. Position: OpenStreetMap node 5637859963.", known:"consensus", basis:"Surveys (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:-200, to:68, name:"Gamla"},
  {from:68, to:1968, name:"(Gamla, forgotten)"},
  {from:1968, to:2027, name:"Gamla"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Γάμαλα Gamala", lang:"Greek", when:"Josephus, 1st century CE", anchor:"To cite."},
  {form:"גמלא Gamla", lang:"Hebrew / Aramaic", when:"Mishnah; today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "gamla", name: "Gamla", title: "Gamla through time",
  tri: [{t:"גמלא", lang:"he"}, {t:"جملا", lang:"ar"}, {t:"Gamla"}],
  center: [35.742, 32.904], zoom: 14.6, start: 0.5,
  labelAt: [35.7406, 32.9045], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Gamla · Gamala · גמלא"
});
})();
