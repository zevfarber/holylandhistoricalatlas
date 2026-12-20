// Mizpah (of Benjamin) / Tell en-Nasbeh?: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass,
// city pipeline). Most scholars place biblical Mizpah at Tell en-Nasbeh, on the road north of Jerusalem near al-Bireh; others
// at Nebi Samwil. Hard items for Grok (brief mizpah): the identification, and the flight to Egypt after Gedaliah's murder
// (removal stop). Routine stops: mizpah-routine (HELD for ChatGPT). Tell en-Nasbeh placed approximately (no open coordinates
// found; the brief asks); Nebi Samwil from OpenStreetMap. No quotes from memory: PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Iron Age village", from:-1150, to:-950, ruler:"Not known", tint:"#d9c7a0", note:"A village stands on the hill of Tell en-Nasbeh. In the Bible, Mizpah of Benjamin is where Israel gathers and where Samuel judges; those stories were written later. Scholarship has no firm date for the sources of this book, and suggested dates range widely."},
  {name:"Border fortress of Judah", from:-950, to:-586, ruler:"The kingdom of Judah", tint:"#cba3b3", note:"The town is ringed with a massive wall on the border between Judah and Israel. The Book of Kings says King Asa of Judah fortified Mizpah (1 Kings 15:22)."},
  {name:"Gedaliah's Mizpah", from:-586, to:-582, ruler:"Babylon (Gedaliah, governor of Judah)", tint:"#cfc6b0", note:"After Babylon destroys Jerusalem, the Book of Jeremiah says Gedaliah son of Ahikam governs the people left in Judah from Mizpah. At Tell en-Nasbeh the town is not destroyed; new buildings show it in use in the 6th century BCE."},
  {name:"Flight to Egypt", from:-582, to:-581, ruler:"Babylon", tint:"#d6c2a0", note:"The Book of Jeremiah says Ishmael son of Nethaniah murders Gedaliah at Mizpah, and the people left in Judah, fearing Babylon's revenge, flee to Egypt, taking Jeremiah with them (Jeremiah 41–43). The year is not given; 582 BCE is one common estimate. What happened at the site itself is to anchor."},
  {name:"Persian", from:-581, to:-330, ruler:"Babylon, then Persia (province of Yehud)", tint:"#cfc6b0", note:"The Book of Nehemiah names Mizpah as the seat of a district of Yehud. The town on Tell en-Nasbeh goes on into the Persian period. Jar handles stamped mṣh or mṣp, read by many as ‘Mizpah’, come from the site (to anchor)."},
  {name:"No known town", from:-330, to:1917, ruler:"The Hellenistic kingdoms, the Hasmoneans, Rome, Byzantium, the caliphates, Crusaders, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The town on Tell en-Nasbeh ends in the Persian or early Hellenistic period. When the Maccabees gather at Mizpah ‘opposite Jerusalem’ (1 Maccabees 3:46), which hill is meant is part of the debate. Whether anyone lived on the tell in later centuries is not known here."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"W. F. Badè of the Pacific School of Religion digs Tell en-Nasbeh in five seasons, 1926–1935."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed 1950; contested)", tint:"#c8b9a8", note:"The tell lies on the road from Jerusalem to Ramallah, south of al-Bireh."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. The terms used for this rule are contested."}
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
  {id:"nasbeh", at:[35.2160, 31.8870], side:"left", phases:[
    ...perPeriod(-1150, -950, {name:"Tell en-Nasbeh (village)", state:"active", blurb:"Iron Age I village. Position approximate.", known:"consensus", basis:"Badè's excavations (McCown 1947; to cite)."}),
    ...perPeriod(-950, -330, {name:"Tell en-Nasbeh — Mizpah?", state:"active", see:[{city:"mizpah", site:"samwil", label:"Nebi Samwil — Mizpah?"}], seeHead:"Other candidates for Mizpah", blurb:"The walled town most scholars identify as Mizpah of Benjamin. Position approximate.", known:"consensus", basis:"McCown and Wampler 1947; J. Zorn (full citation to come). The identification is debated."}),
    ...perPeriod(-330, 2027, {name:"Tell en-Nasbeh (ruin)", state:"ruin", blurb:"The excavated mound. Position approximate.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"samwil", at:[35.1841, 31.8338], side:"right", phases:[
    ...perPeriod(-950, -330, {name:"Nebi Samwil — Mizpah?", state:"ruin", see:[{city:"mizpah", site:"nasbeh", label:"Tell en-Nasbeh — Mizpah? (most scholars)"}], seeHead:"Other candidates for Mizpah", blurb:"The hill north-west of Jerusalem that some scholars identify as Mizpah; contested.", known:"consensus", basis:"Who holds which view is still being researched."})
  ]}
];

const CITY_NAMES = [
  {from:-1150, to:-330, name:"Mizpah?"},
  {from:-330, to:2027, name:"Tell en-Nasbeh"}
];

const EXTENTS = [];

const NAMES = [
  {form:"מִצְפָּה Mitspah", lang:"Hebrew", when:"Bible", anchor:"1 Kings 15:22; Jeremiah 40–41 (to quote)."},
  {form:"mṣh", lang:"Hebrew (stamp)", when:"6th–5th c. BCE", anchor:"Stamped jar handles from Tell en-Nasbeh (to quote)."},
  {form:"تل النصبة Tell en-Nasbeh", lang:"Arabic", when:"Modern", anchor:"Survey of Western Palestine or Mandate maps (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "mizpah", name: "Mizpah", title: "Mizpah (Tell en-Nasbeh?) through time",
  tri: [{t:"מצפה", lang:"he"}, {t:"تل النصبة", lang:"ar"}, {t:"Mizpah"}],
  center: [35.2000, 31.8600], zoom: 12.6, start: 0.1, mapAt: [35.2160, 31.8870],
  labelAt: [35.2180, 31.8920], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Mizpah · Tell en-Nasbeh"
});
})();
