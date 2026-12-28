// Gadara / Umm Qays: Hellenistic and Decapolis city on a ridge above the Yarmuk, looking over the Sea of Galilee; home of
// Menippus, Meleager and Philodemus; Byzantine town; ruined in 749; the Ottoman village of Umm Qays built of the ancient
// stones, whose people were moved out of the old village in the 1980s for the archaeological park (removal stop, frame:
// to check). Started 23 Dec 2026 (first lean pass, city pipeline; from the borders map). Positions approximate.
(function(){

const STOPS = [
  {name:"Hellenistic Gadara", from:-300, to:-63, ruler:"The Ptolemies, the Seleucids, then the Hasmoneans", tint:"#d2c4a8", note:"A fortified Hellenistic town; Antiochus III takes it in 218 BCE (Polybius, to anchor), and Alexander Jannaeus about 100 BCE (Josephus). The Cynic Menippus and the poet Meleager come from Gadara (to anchor)."},
  {name:"Decapolis city", from:-63, to:324, ruler:"Rome (the Decapolis)", tint:"#d2c4a8", note:"Pompey restores Gadara; it is a city of the Decapolis with theatres, baths and a colonnaded street (excavations, to anchor). The philosopher Philodemus is from here. The Gospels set the healing of a possessed man ‘in the country of the Gadarenes’ (Matthew 8:28). In 66 CE, Josephus says, Gadara and Hippos killed the boldest of their Jews and imprisoned the rest."},
  {name:"Byzantine town", from:324, to:636, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A bishopric with a five-aisled church and a church on a terrace (excavations, to anchor)."},
  {name:"Early Islamic", from:636, to:749, ruler:"The caliphates", tint:"#cdb8a2", note:"The town goes on until the earthquake of 749 (excavations, to anchor)."},
  {name:"Village of Umm Qays", from:749, to:1921, ruler:"The Abbasids, Fatimids, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A smaller settlement; in the Ottoman period the village of Umm Qays is built on the acropolis from the ancient stones (to anchor). Seetzen identifies Gadara here in 1806 (to anchor)."},
  {name:"Jordanian village", from:1921, to:1974, ruler:"The Emirate of Transjordan, then Jordan", tint:"#c8b9a8", note:"Umm Qays looks across the Yarmuk to the Golan and the Sea of Galilee; after 1967 it faces Israeli-held land (to anchor)."},
  {name:"1974–1980s", from:1974, to:1990, exact:true, event:true, ruler:"Jordan", tint:"#d6c2a0", note:"The Jordanian government takes over the land on and around the ancient city, the old village included, for the excavations: in 1974, 450 dunams, by Laurie Brand's account, under martial law; by Rami Daher's, a forced sale in 1976 of about 460 dunams. They may stay in their houses but not improve them. Brand writes that the compensation was paid only in 1982 and later raised by half, and that 300 families were displaced while only 150 new units were built; Daher's interviewees called the compensation unfair and the new units ‘prison cells’. One man stays until his death in 1992. The government's own words (the 1978 Official Gazette schedules) are still to come."},
  {name:"Archaeological park", from:1990, to:2026, ruler:"Jordan", tint:"#c8b9a8", note:"The old Ottoman houses are restored as a museum and a rest house; German and Danish teams excavate (to anchor). Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[1] = {"site": "acropolis", "status": "draft", shows:"Josephus says that Gadara killed the boldest of its Jews and locked up those it feared.", "claim": "In 66 CE, as cities across Syria turned on their Jews, Hippos and Gadara killed the boldest and held the rest in custody, as Josephus tells.", "quote": "moreover, those of Hippos, and those of Gadara, did the like while they put to death the boldest of the Jews, but kept those of whom they were afraid in custody", "where": "Josephus, The Jewish War 2.18.5 (2.478), tr. W. Whiston (Project Gutenberg 2850), on the cities' attacks on their Jews in 66 CE after the killings at Caesarea and Scythopolis.", "more": ["Josephus, War 4.7.3 (4.413–418): in 68 CE Vespasian enters ‘Gadara, the metropolis of Perea’; its leading men had asked to surrender, the rebels killed one of them and fled, ‘the people of Gadara admitted Vespasian with joyful acclamations’, and they pulled down their own wall (4.418). Whether this is Umm Qays is debated: Emil Schürer (1890) and George Adam Smith (1894) take it so; Adolf Schlatter, then H. St. J. Thackeray (Loeb, 1928, p. 120 n. b), place it at Gadora near es-Salt in Perea. Either way the townspeople stayed, so there is no removal stop."]};

PERIOD_ANCHORS[0] = {"site": "acropolis", "status": "draft", shows:"Josephus says that Alexander Jannaeus besieged Gadara and took it.", "claim": "About 100 BCE the Hasmonean king Alexander Jannaeus besieges Gadara and takes it; Josephus says nothing of what became of its people.", "quote": "Alexander besieged Gadara, and took it; as also he did Amathus, which was the strongest of all the fortresses that were about Jordan", "where": "Josephus, The Jewish War 1.4.2 (1.86), tr. W. Whiston (Project Gutenberg 2850)."};
PERIOD_ANCHORS[6] = {"site": "acropolis", "status": "draft", shows:"One researcher heard from villagers that the payment was fair, though nobody could refuse under martial law. Another calls the price for their farmland extremely unfair.", "claim": "A political scientist who interviewed Umm Qays officials and residents in 1998–1999 tells how the old village was emptied. An architect's survey of 1999 gives a different account.", "quote": "In 1974, anticipating further excavations, the government sequestered a total of 450 dunums located on and near the site of the ancient city, including the old village, most of whose houses date to the early amirate period. … Since Jordan was then under martial law, there was no question of the villagers opposing the sequestration order. The only matter open to discussion was the amount of compensation.", "where": "Laurie A. Brand, ‘Resettling, Reconstructing and Restor(y)ing’, Middle East Report 216 (4 September 2000), merip.org. Her group interview in Umm Qays was on 17 July 1998; other talks June–July 1999.", "also": [{"claim": "The villagers' view, as Brand reports it from her interviews.", "quote": "According to interviewees, the villagers felt at the time that the compensation levels were fair. Moreover, the government decree stipulated that people did not have to leave their houses immediately (and in fact one man stayed until his death in 1992).", "where": "Brand (2000), same article."}, {"claim": "Rami Farouk Daher, from 50 interviews with residents, gives other dates and calls the compensation unfair.", "quote": "Confiscations eventually amounted to about 460 donoms of agricultural land, for which the level of compensation was extremely unfair.", "where": "R. F. Daher, Traditional Dwellings and Settlements Review 10.2 (1999), pp. 37–38. He dates the Department of Antiquities' plan to 1967 and the forced sale to 1976, and reports that 96 per cent of those he interviewed opposed the move (p. 42)."}], "more": ["Brand: compensation paid only in 1982; a villagers' letter to the governor and a Jordan TV programme led to a 50 per cent revaluation; ‘only 150 units had been built, despite the displacement of 300 families’. The decree and the compensation schedules: al-Jarida al-Rasmiyya (Official Gazette) 2764, 24 March 1978, pp. 669–744 (wording not seen here). Government side through a retired Department of Antiquities inspector, Sultan Shraydeh (interview, 1999, cited by Brand).", "Brand also gives the government's reasons: concern that living in the old village was damaging the remains, and that buying the whole area at ‘today's prices’ made financial sense. A later, separate expropriation of 27–35 dunams to protect the Ottoman village was reported in al-Raʾy, 16 November 2016."]};

const SITES = [
  {id:"acropolis", at:[35.6860, 32.6556], side:"left", phases:[
    ...perPeriod(-300, 749, {name:"Gadara", state:"active", blurb:"The city on the ridge. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(749, 1980, {name:"Umm Qays (old village)", state:"active", blurb:"Ottoman village on the acropolis. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1980, 2027, {name:"Gadara / Umm Qays (park)", state:"ruin", blurb:"Archaeological park and restored houses. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-300, to:749, name:"Gadara"},
  {from:749, to:2027, name:"Umm Qays"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Γάδαρα Gadara", lang:"Greek", when:"Hellenistic to Byzantine", anchor:"To cite."},
  {form:"أم قيس Umm Qays", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "gadara", name: "Gadara", title: "Gadara and Umm Qays through time",
  tri: [{t:"גדרה", lang:"he"}, {t:"أم قيس", lang:"ar"}, {t:"Gadara"}],
  center: [35.6860, 32.6556], zoom: 14.6, start: 0.3,
  labelAt: [35.6860, 32.6540], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Gadara · Umm Qays"
});
})();
