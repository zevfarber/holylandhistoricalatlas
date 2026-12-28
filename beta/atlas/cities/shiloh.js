// Shiloh / Khirbet Seilun: the mound of biblical Shiloh (sanctuary of the Ark in 1 Samuel), Byzantine churches, an early
// mosque, a ruin farmed by nearby villages, and the settlement of Shilo founded beside it in 1978. Started 23 Dec 2026
// (first lean pass, city pipeline, round 1). No removal stop: brief shiloh asks whether any people were removed (incl. the
// land of Qaryut and Turmus Ayya since 1978, each side's words). Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Middle Bronze town", from:-1650, to:-1550, ruler:"Canaanite city-states", tint:"#c9b48a", note:"A walled town with a great earthen rampart stands on the hill (excavations, to anchor)."},
  {name:"Late Bronze shrine", from:-1550, to:-1150, ruler:"Egypt's empire in Canaan", tint:"#d8c49c", note:"Offerings and pottery suggest a hill shrine without a town (excavators' view, to anchor)."},
  {name:"Iron Age I: the sanctuary", from:-1150, to:-1050, ruler:"Early Israel (the hill country)", tint:"#cba3b3", note:"A village of pillared houses with storerooms. The Book of Samuel places the Ark and the house of God here, served by Eli (1 Samuel 1–4; scholarship has no firm date for the sources of this book, and suggested dates range widely). A fire ends this village, about 1050 BCE in the excavators' dating (to anchor); Jeremiah 7:12 and Psalm 78:60 remember Shiloh's fall."},
  {name:"Village", from:-1050, to:324, ruler:"Israel, Assyria, Babylon, Persia, the Hellenistic kingdoms, the Hasmoneans, then Rome", tint:"#d2c4a8", note:"A smaller village goes on, with breaks; Roman-period houses and a press are found (excavations, to anchor)."},
  {name:"Byzantine churches", from:324, to:640, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"Christians build churches with mosaic floors, one of them naming ‘Seilun’ (to anchor); pilgrims visit the place of Eli and Samuel."},
  {name:"Early Islamic", from:640, to:1100, ruler:"The caliphates", tint:"#cdb8a2", note:"A mosque, later called Jamiʿ al-Yatim or al-Sittin, and a village (to anchor)."},
  {name:"Khirbet Seilun", from:1100, to:1967, ruler:"The Crusaders, Ayyubids, Mamluks, the Ottoman Empire, the British Mandate, then Jordan", tint:"#cdb8a2", note:"The site becomes a ruin, Khirbet Seilun, with its shrines and olive groves farmed by nearby villages (travellers and surveys, to anchor). The Danish excavations of 1926–32 dig the mound (to anchor)."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. In January 1978 Gush Emunim families settle beside the mound; Israel's government tells the United States it is only an archaeological dig, while the settlers speak of renewing Jewish life at Israel's first capital. Army seizure orders of 1978–79 take Khirbet Seilun and land of Qaryut and Turmus Ayya, by the account of the Israeli groups B'Tselem and Kerem Navot. Since 2010 the mound is an archaeological park run by an organization of the settlement's residents. The terms used for this rule and the settlement's status are contested. Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "tel", "status": "draft", "role": "bible", shows:"Jeremiah and a psalm both look back on Shiloh as a holy place that God had left. They do not say when it fell or to whom.", checked:"28 Dec 2026", state:"The Hebrew compared with Jeremiah 7:12 on Sefaria, 28 Dec 2026.", "claim": "Biblical texts remember that God abandoned Shiloh. When and how the Iron Age village ended (about 1050 BCE, and whether by Philistine attack) is the excavators' reading, still to anchor in their own words.", "quote": "כִּי לְכוּ־נָא אֶל־מְקוֹמִי אֲשֶׁר בְּשִׁילוֹ אֲשֶׁר שִׁכַּנְתִּי שְׁמִי שָׁם בָּרִאשׁוֹנָה וּרְאוּ אֵת אֲשֶׁר־עָשִׂיתִי לוֹ מִפְּנֵי רָעַת עַמִּי יִשְׂרָאֵל", "rtl": true, "trans": "Just go to My place at Shiloh, where I had established My name formerly, and see what I did to it because of the wickedness of My people Israel.", "where": "Jeremiah 7:12; translation JPS Tanakh (gender-sensitive edition), via Sefaria.", "also": [{checked:"28 Dec 2026", state:"The Hebrew compared with Psalm 78:60 on Sefaria, 28 Dec 2026.", "quote": "וַיִּטֹּשׁ מִשְׁכַּן שִׁלוֹ אֹהֶל שִׁכֵּן בָּאָדָם", "rtl": true, "trans": "[God] forsook the tabernacle of Shiloh, the tent that had been set among mortals.", "where": "Psalm 78:60; JPS Tanakh via Sefaria."}]};
PERIOD_ANCHORS[7] = {"site": "shilo", "status": "draft", shows:"In February 1978 Israel's cabinet said that the group had leave to dig up an ancient town, ‘not build a new one’. One of the settlers writes that they had come to live there, and Jimmy Carter calls it illegal. The people of Qaryut, whose land lies beside it, are not quoted here.", "claim": "The Israeli government's words in February 1978, as reported by the Jewish Telegraphic Agency; the settlers' own account; and the land seizure as documented by Israeli human-rights groups. The words of Qaryut's people are still to come.", "quote": "The Gush Emunim campers at Shiloh in central Samaria were given a government permit for archaeological work there and a warning from the Cabinet today to stick to that type of activity. Cabinet Secretary Arye Naor told reporters after the weekly session that the Gush had a license to find an ancient town “not build a new one.”", "where": "Jewish Telegraphic Agency, 6 Feb 1978 (jta.org archive).", "also": [{"quote": "the few families and unmarried yeshivah students that comprised the Shiloh group set off in January 1978 to re-establish Jewish communal life in the first capital of Israel’s tribal federation", "where": "Yisrael Medad, a Shilo resident, ‘Shiloh at 40’, JNS, 10 Aug 2018."}, {"quote": "I deeply regret the effort to establish another illegal settlement on the West Bank at Shiloh.", "where": "President Jimmy Carter's message to Prime Minister Begin, 27 Jan 1978, Foreign Relations of the United States 1977–1980, vol. VIII, doc. 209."}], "more": ["Begin to the US ambassador, 14 Feb 1978: he 'cannot and will not bring himself to use military force to remove the settlers', and Ariel Sharon had moved them 'from privately owned Arab land to state-owned land' (FRUS vol. VIII, doc. 214).", "Seizure Order 1/78 (1 Jan 1978, 116 dunams) 'allowed the seizure of Khirbet Seilun, which belonged to residents of Qaryut'; Order 15/79 (5 Jun 1979, 760 dunams) took land of Qaryut and Turmusaya: B'Tselem and Kerem Navot, This Is Ours – And This, Too (2021), p. 58. Qaryut's petition against handing the site to Mishkan Shilo was dismissed (HCJ 6679/15)."]};

const SITES = [
  {id:"tel", at:[35.2898, 32.0557], side:"right", phases:[
    ...perPeriod(-1650, 1100, {name:"Shiloh", state:"active", blurb:"The mound of Shiloh. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1100, 2027, {name:"Khirbet Seilun (Tel Shiloh)", state:"ruin", blurb:"The ruin and its shrines. Position: OpenStreetMap (archaeological site).", known:"consensus", basis:"To cite."})
  ]},
  {id:"shilo", at:[35.2950, 32.0480], side:"left", phases:[
    ...perPeriod(1978, 2027, {name:"Shilo (settlement)", state:"active", blurb:"Israeli settlement founded 1978. Status contested. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-1650, to:1100, name:"Shiloh"},
  {from:1100, to:2027, name:"Shiloh (Khirbet Seilun)"}
];

const EXTENTS = [];

const NAMES = [
  {form:"שִׁלֹה Shiloh", lang:"Hebrew", when:"Bible", anchor:"1 Samuel 1 (to cite)."},
  {form:"Σηλω Selo", lang:"Greek", when:"Byzantine", anchor:"Eusebius, Onomasticon (to cite)."},
  {form:"خربة سيلون Khirbat Saylūn", lang:"Arabic", when:"Medieval to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "shiloh", name: "Shiloh", title: "Shiloh and Khirbet Seilun through time",
  tri: [{t:"שילה", lang:"he"}, {t:"خربة سيلون", lang:"ar"}, {t:"Shiloh"}],
  center: [35.292, 32.052], zoom: 14.4, start: 0.3,
  labelAt: [35.2894, 32.0540], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Shiloh · Seilun"
});
})();
