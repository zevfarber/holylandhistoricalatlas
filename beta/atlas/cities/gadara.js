// Gadara / Umm Qays: Hellenistic and Decapolis city on a ridge above the Yarmuk, looking over the Sea of Galilee; home of
// Menippus, Meleager and Philodemus; Byzantine town; ruined in 749; the Ottoman village of Umm Qays built of the ancient
// stones, whose people were moved out of the old village in the 1980s for the archaeological park (removal stop, frame:
// to check). Started 23 Dec 2026 (first lean pass, city pipeline; from the borders map). Positions approximate.
(function(){

const STOPS = [
  {name:"Hellenistic Gadara", from:-300, to:-63, ruler:"The Ptolemies, the Seleucids, then the Hasmoneans", tint:"#d2c4a8", note:"A fortified Hellenistic town; Antiochus III takes it in 218 BCE (Polybius), and Alexander Jannaeus after a ten-month siege (Josephus, to anchor). The Cynic Menippus and the poet Meleager come from Gadara (to anchor)."},
  {name:"Decapolis city", from:-63, to:324, ruler:"Rome (the Decapolis)", tint:"#d2c4a8", note:"Pompey restores Gadara; it is a city of the Decapolis with theatres, baths and a colonnaded street (excavations, to anchor). The philosopher Philodemus is from here. The Gospels set the healing of a possessed man ‘in the country of the Gadarenes’ (Matthew 8:28). In 66 CE, Josephus says, Gadara and Hippos killed the boldest of their Jews and imprisoned the rest."},
  {name:"Byzantine town", from:324, to:636, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A bishopric with a five-aisled church and a church on a terrace (excavations, to anchor)."},
  {name:"Early Islamic", from:636, to:749, ruler:"The caliphates", tint:"#cdb8a2", note:"The town goes on until the earthquake of 749 (excavations, to anchor)."},
  {name:"Village of Umm Qays", from:749, to:1921, ruler:"The Abbasids, Fatimids, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A smaller settlement; in the Ottoman period the village of Umm Qays is built on the acropolis from the ancient stones (to anchor). Seetzen identifies Gadara here in 1806 (to anchor)."},
  {name:"Jordanian village", from:1921, to:1980, ruler:"The Emirate of Transjordan, then Jordan", tint:"#c8b9a8", note:"Umm Qays looks across the Yarmuk to the Golan and the Sea of Galilee; after 1967 it faces Israeli-held land (to anchor)."},
  {name:"1980s", from:1980, to:1990, exact:true, event:true, ruler:"Jordan", tint:"#d6c2a0", note:"In the 1980s the Jordanian government moves the people of the old village out to a new village nearby so the site can become an archaeological park (to anchor). How, with what compensation and with what consent is still being researched; each side's words are being gathered."},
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
PERIOD_ANCHORS[1] = {"site": "acropolis", "status": "draft", "claim": "In 66 CE, as cities across Syria turned on their Jews, Hippos and Gadara killed the boldest and held the rest in custody, as Josephus tells.", "quote": "moreover, those of Hippos, and those of Gadara, did the like while they put to death the boldest of the Jews, but kept those of whom they were afraid in custody", "where": "Josephus, The Jewish War 2.18.5 (2.478), tr. W. Whiston (Project Gutenberg 2850), on the cities' attacks on their Jews in 66 CE after the killings at Caesarea and Scythopolis."};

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
