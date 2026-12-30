// Gamla: Jewish town on a camel-shaped ridge in the lower Golan, taken by Vespasian's army in 67 CE (Josephus, War 4.1–83);
// own exact event stop for the siege and the end of the town (its people killed or thrown down, by Josephus' account;
// abandoned after, by Syon). Early synagogue. Byzantine village Deir Qeruh nearby. Ridge recognised 1968 (Yitzhaki Gal, per Syon),
// surveyed 1970–71 and excavated from 1976 (Shmarya Gutmann).
// Started 26 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Hellenistic and Hasmonean town", from:-200, to:-4, ruler:"The Seleucids, then the Hasmoneans (Alexander Jannaeus takes it, by Josephus), then Herod", tint:"#d2c4a8", note:"A walled town grows on the steep ridge, its houses terraced down the slope (excavations, to anchor). Josephus says Alexander Jannaeus took it (to anchor)."},
  {name:"Jewish town", from:-4, to:66, ruler:"Herod's sons, then Agrippa II", tint:"#d2c4a8", note:"A Jewish town with one of the oldest synagogues known in the land, from before 70 CE (excavations, to anchor). Josephus, who commanded in Galilee in 66–67, fortified it (to anchor)."},
  {name:"67 CE", from:67, to:68, exact:true, event:true, ruler:"Rome (Vespasian)", tint:"#d8a898", note:"In 67 Vespasian's legions besiege Gamla and break in; Josephus dates the fall to the 23rd of the month Hyperberetaios, in the autumn by modern reckoning. Josephus tells that 4,000 were killed by the Romans and more than 5,000 threw themselves down into the ravine, and that only two women survived (Jewish War 4.80–83). The excavator Danny Syon thinks the town's toll may be right but doubts the mass leap. According to Syon, the town was abandoned after the siege, with only traces of later visitors."},
  {name:"Empty ridge", from:68, to:1968, ruler:"Rome, Byzantium, the caliphates and later rulers", tint:"#cdb8a2", note:"The ruins lie empty on the ridge; a Byzantine village, Deir Qeruh, stands on the hill above (to anchor). Syon thinks the name may have lived on locally until Byzantine times; later it is forgotten, and scholars place Gamla elsewhere (to anchor)."},
  {name:"Found and excavated", from:1968, to:2026, exactFrom:true, ruler:"Israel (the Golan, taken in 1967; its status is contested)", tint:"#b4c6e0", note:"After 1967 the ridge is identified as Gamla, and Shmarya Gutmann excavates from 1976 (to anchor; Syon credits Yitzhaki Gal with recognising the ridge in 1968). A nature reserve with a griffon vulture colony. Gamla becomes a symbol in Israel, like Masada; popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", shows:"Josephus, who had fortified Gamla as commander in Galilee and was by then a prisoner in Vespasian's camp, gives the numbers of the dead and says only two women survived. Whether he saw the siege is debated: Danny Syon thinks he was probably an eyewitness; Uriel Rappaport held that he never visited Gamla. Syon accepts that the death toll may be accurate but doubts a mass leap from the ridge.", "claim": "Josephus tells that when Vespasian's army took Gamla in 67 CE, the Romans killed 4,000 and more than 5,000 threw themselves down the cliffs; only two women survived.", "quote": "τετρακισχίλιοι μέν γε ὑπὸ τούτων ἐσφάγησαν, οἱ δὲ ῥίψαντες ἑαυτοὺς ὑπὲρ πεντακισχιλίους εὑρέθησαν. διεσώθη δὲ πλὴν δύο γυναικῶν οὐδείς", "trans": "Four thousand were slaughtered by them [the Romans], while those who had thrown themselves down were found to be more than five thousand. No one was saved except two women", "transNote": "AI translation (Claude)", "where": "Josephus, Jewish War 4.80–81 (Greek, ed. Niese, Perseus Digital Library). The two women, he adds, were daughters of the sister of Philip son of Iakimos, who had served King Agrippa (as tetrarch in Niese's text; some manuscripts read military commander). He dates the fall to the 23rd of Hyperberetaios (4.83); the year 67 follows from his narrative. Niese (1894, vol. VI, p. 357) converts the day to 10 November 67; Livius.org, after Levick, prefers 23 October; Syon glosses Tishri, September–October.", "also": [{"claim": "The same in Whiston's English (1737).", "quote": "the Romans slew but four thousand, whereas the number of those that had thrown themselves down was found to be five thousand: nor did any one escape except two women", "where": "Josephus, Jewish War 4.1.10, tr. W. Whiston (Project Gutenberg 2850). Whiston has ‘five thousand’ where the Greek says ‘more than five thousand’, and calls the women Philip's daughters where the Greek says his sister's daughters."}], "more": ["Danny Syon, ‘Introduction—A History of Gamla’, in Gamla III, IAA Reports 56 (2014), pp. 1–20: population about 5,000 (p. 9); Josephus' 9,000 dead ‘may well be accurate’ given the refugees (p. 11); Josephus probably an eyewitness (p. 12); one clear breach, below the synagogue, where Gutmann and Gichon (1987) spoke of three (pp. 13–16); the mass suicide did not happen as told, since the summit held only a few score people, and people more likely fled down the northern slope in panic (p. 17); abandoned after, with a possible short-lived camp in the 3rd–4th centuries (pp. 17–18).", "Danny Syon, ‘The Identification of Gamla’, in Gamla II, IAA Reports 44 (2010), pp. 1–12: rejects Uriel Rappaport's view (1992) that Josephus never visited Gamla.", "Jodi Magness, ‘Arrowheads and Projectile Points’, Gamla III (2014), pp. 21–34: the catapult bolts accord with Josephus' account of the siege. Andrew E. Holley, ‘Stone Projectiles…’, Gamla III (2014), pp. 35–56: following Gutmann (1994), the legions XV Apollinaris and V Macedonica at the breach and the middle of the town (p. 51)."]};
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
