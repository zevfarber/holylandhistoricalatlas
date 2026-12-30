// Shiloh / Khirbet Seilun: the mound of biblical Shiloh (sanctuary of the Ark in 1 Samuel), Byzantine churches, an early
// mosque, a ruin farmed by nearby villages, and the settlement of Shilo founded beside it in 1978. Started 23 Dec 2026
// (first lean pass, city pipeline, round 1). No removal stop: brief shiloh asks whether any people were removed (incl. the
// land of Qaryut and Turmus Ayya since 1978, each side's words). Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Middle Bronze town", from:-1650, to:-1550, ruler:"Canaanite city-states", tint:"#c9b48a", note:"A walled town with a great earthen rampart stands on the hill (excavations, to anchor)."},
  {name:"Late Bronze shrine", from:-1550, to:-1150, ruler:"Egypt's empire in Canaan", tint:"#d8c49c", note:"Offerings and pottery suggest a hill shrine without a town (excavators' view, to anchor)."},
  {name:"Iron Age I: the sanctuary", from:-1150, to:-1050, ruler:"Early Israel (the hill country)", tint:"#cba3b3", note:"A village of pillared houses with storerooms. The Book of Samuel places the Ark and the house of God here, served by Eli (1 Samuel 1–4; scholarship has no firm date for the sources of this book, and suggested dates range widely). A fire ends this village: about 1050 BCE, by the Philistines, in the dating of W. F. Albright and the excavator Hans Kjær (1929–30); Kjær printed about 1150 in 1931; Jeremiah 7:12 and Psalm 78:60 remember Shiloh's fall."},
  {name:"Village", from:-1050, to:324, ruler:"Israel, Assyria, Babylon, Persia, the Hellenistic kingdoms, the Hasmoneans, then Rome", tint:"#d2c4a8", note:"Kjær wrote in 1930 that the place then stayed deserted for centuries, and in 1931 of a very scanty settlement; Roman-period houses and a press are found (excavations, to anchor)."},
  {name:"Byzantine churches", from:324, to:640, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"Christians build churches with mosaic floors, one of them naming ‘Seilun’ (to anchor); pilgrims visit the place of Eli and Samuel."},
  {name:"Early Islamic", from:640, to:1100, ruler:"The caliphates", tint:"#cdb8a2", note:"A mosque and a village (to anchor). The Palestinian Ministry of Tourism names the mosque found in 1926 the Mosque of the Sixty (al-Sittin); whether it is the same as Jamiʿ al-Yatim is still being researched."},
  {name:"Khirbet Seilun", from:1100, to:1967, ruler:"The Crusaders, Ayyubids, Mamluks, the Ottoman Empire, the British Mandate, then Jordan", tint:"#cdb8a2", note:"The site becomes a ruin, Khirbet Seilun, with its shrines and olive groves farmed by nearby villages (travellers and surveys, to anchor). The Danish excavations of 1926–32 dig the mound (to anchor)."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. In January 1978 Gush Emunim families settle beside the mound; Prime Minister Begin tells the US ambassador it is not an authorized settlement but an archaeological exploration (as Ambassador Lewis reported), while the settlers speak of renewing Jewish life at Israel's first capital. Army seizure orders of 1978–79 take Khirbet Seilun and land of Qaryut and Turmus Ayya, by the account of the Israeli groups B'Tselem and Kerem Navot. By the account of B'Tselem and Kerem Navot, the mound is now an archaeological park, Tel Shilo, run by an organization the settlement's residents set up in 2010. The terms used for this rule and the settlement's status are contested. Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "tel", "status": "draft", "role": "bible", shows:"Jeremiah and a psalm both look back on Shiloh as a holy place that God had left. They do not say when it fell or to whom.", checked:"28 Dec 2026", state:"The Hebrew compared with Jeremiah 7:12 on Sefaria, 28 Dec 2026.", "claim": "Biblical texts remember that God abandoned Shiloh. When and how the Iron Age village ended (about 1050 BCE, and whether by Philistine attack) is the reading of excavators: Albright and Kjær (1929–30) said about 1050 BCE and by the Philistines; Kjær in 1931 printed about 1150; the excavators of 2017–19 (Stripling) call a destruction of about 1050 'possible'. Finkelstein's 1993 report is still to read.", "quote": "כִּי לְכוּ־נָא אֶל־מְקוֹמִי אֲשֶׁר בְּשִׁילוֹ אֲשֶׁר שִׁכַּנְתִּי שְׁמִי שָׁם בָּרִאשׁוֹנָה וּרְאוּ אֵת אֲשֶׁר־עָשִׂיתִי לוֹ מִפְּנֵי רָעַת עַמִּי יִשְׂרָאֵל", "rtl": true, "trans": "Just go to My place at Shiloh, where I had established My name formerly, and see what I did to it because of the wickedness of My people Israel.", "where": "Jeremiah 7:12; translation JPS Tanakh (gender-sensitive edition), via Sefaria.", "also": [{checked:"28 Dec 2026", state:"The Hebrew compared with Psalm 78:60 on Sefaria, 28 Dec 2026.", "quote": "וַיִּטֹּשׁ מִשְׁכַּן שִׁלוֹ אֹהֶל שִׁכֵּן בָּאָדָם", "rtl": true, "trans": "[God] forsook the tabernacle of Shiloh, the tent that had been set among mortals.", "where": "Psalm 78:60; translation JPS Tanakh (gender-sensitive edition), via Sefaria."}, {"claim": "THE FIRST EXCAVATOR, 1930.", shows:"Hans Kjær, who led the Danish dig, in his preliminary report, quoting W. F. Albright's pottery dating. A year later Kjær printed about 1150 B.C. for the same fire, citing Albright, and said only that an enemy was likely.", "quote": "After the catastrophe about 1050 B.C. the place remained deserted for a long time, for several centuries, in fact.", "where": "Hans Kjær, ‘The Excavation of Shiloh 1929. Preliminary Report’, Journal of the Palestine Oriental Society 10 (1930), p. 109; on p. 105 he quotes Albright (BASOR 35, 1929, p. 4): ‘the generally accepted view, that Shiloh was destroyed by the Philistines about 1050 B.C., after the first battle of Ebenezer, is confirmed.’ Kjær, PEF Quarterly Statement 63 (1931), p. 76: ‘about 1150 B.C. At this date it was destroyed by fire, and it seems likely, at least, that this took place at the hands of an enemy.’"}]};
PERIOD_ANCHORS[7] = {"site": "shilo", "status": "draft", shows:"In February 1978 Israel's cabinet said that the group had leave to dig up an ancient town, ‘not build a new one’. One of the settlers writes that they had come to live there, and Jimmy Carter calls it illegal. A farmer of Qaryut says, decades later, that his father's land ended up inside the settlement.", "claim": "The Israeli government's words in February 1978, as reported by the Jewish Telegraphic Agency; the settlers' own account; the land seizure as documented by Israeli human-rights groups; and a Qaryut farmer's words.", "quote": "The Gush Emunim campers at Shiloh in central Samaria were given a government permit for archaeological work there and a warning from the Cabinet today to stick to that type of activity. Cabinet Secretary Arye Naor told reporters after the weekly session that the Gush had a license to find an ancient town “not build a new one.”", "where": "Jewish Telegraphic Agency, 6 Feb 1978 (jta.org archive).", "also": [{"quote": "the few families and unmarried yeshivah students that comprised the Shiloh group set off in January 1978 to re-establish Jewish communal life in the first capital of Israel’s tribal federation", "where": "Yisrael Medad, a Shilo resident, ‘Shiloh at 40’, JNS, 10 Aug 2018."}, {"quote": "I deeply regret the effort to establish another illegal settlement on the West Bank at Shiloh.", "where": "President Jimmy Carter's message to Prime Minister Begin, 27 Jan 1978, Foreign Relations of the United States 1977–1980, vol. VIII, doc. 209, p. 986."}, {"claim": "A QARYUT FARMER, 2021.", shows:"Muhammad al-Qaryuti, teacher and farmer of Qaryut, to the Gaza newspaper Filastin, on his family's land inside the settlement.", "quote": "في عام 1978م أصبح هناك 20 دونمًا من أرض والدي داخل المستوطنة والتي كانت تزرع بالخضار، وبعد أن تمت مصادرتها رفعنا قضية في المحكمة فبحوزتنا طابو عثماني ولكن الاحتلال لم يعترف به", "rtl": true, "trans": "In 1978, 20 dunams of my father's land, which used to be planted with vegetables, came to be inside the settlement. After it was confiscated we filed a court case, because we have an Ottoman title deed, but the occupation did not recognize it.", "transNote": "AI translation (Claude)", "where": "Muhammad al-Qaryuti, quoted by Mariam al-Shobaki, Filastin Online, 12 Dec 2021 (felesteen.news/post/98646). Begin, as reported by the US ambassador in 1978, said the settlers had been moved to state-owned land."}], "more": ["Begin, as reported by Ambassador Samuel Lewis, 14 Feb 1978: he 'cannot and will not bring himself to use military force to remove the settlers', and persuasion by Ariel Sharon had moved them 'from privately owned Arab land to state-owned land' (FRUS vol. VIII, doc. 214, p. 1006).", "According to B'Tselem and Kerem Navot, This Is Ours – And This, Too (2021), p. 59: Seizure Order 1/78 (1 Jan 1978, 116 dunams) 'allowed the seizure of Khirbet Seilun, which belonged to residents of Qaryut'; Order 15/79 (5 Jun 1979) concerned 760 dunams, 'part of which was land belonging to the villages of Qaryut and Turmusaya'. Qaryut's petition against handing the site to Mishkan Shilo was dismissed (HCJ 6679/15)."]};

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
