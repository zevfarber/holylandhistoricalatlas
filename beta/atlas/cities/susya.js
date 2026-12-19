// Susya / Khirbet Susiya: city data for the shared beta atlas map. Started 17 Dec 2026 (first lean pass, city pipeline).
// Zev (14 Dec): "very controversial". DYNAMITE RULE for every removal stop: each its own stop, no unanchored claim,
// never one-sided. The 1986 and 2001 stops show only a bare frame until each side is anchored (brief susya, Grok).
// Three places: the ancient town and synagogue (Khirbet Susya, an archaeological park since 1986), the Palestinian
// village of Susiya south-east of it, and the Israeli settlement of Susya (1983). Positions from OpenStreetMap.
// No quotes from memory: PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Late Roman and Byzantine", from:300, to:640, ruler:"Rome, then the Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"A Jewish town of the southern Hebron hills, with a large synagogue with mosaic floors and Hebrew and Aramaic inscriptions."},
  {name:"Early Islamic", from:640, to:1100, ruler:"The caliphates", tint:"#c9d6a6", note:"The town lives on into the early Islamic period and then dwindles. Part of the synagogue is later used as a mosque."},
  {name:"Village of Sussia, then ruins", from:1100, to:1948, ruler:"The Crusaders, Ayyubids, Mamluks, Ottomans, then the British Mandate", tint:"#cdb8a2", note:"A Crusader charter of 1110 names a village called Sussia, probably this place. By the 19th century travellers find large ruins here, south of Yatta. Whether people lived among the ruins and in their caves in these centuries, and from when, is not known."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed in 1950; contested)", tint:"#c8b9a8", note:"The area is part of the West Bank under Jordan. Palestinian families live in caves among the ruins and farm the land around, by the testimony of former residents; no record from the time has been found yet."},
  {name:"Israeli rule", from:1967, to:1986, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. Families go on living in caves among the ruins; in 1982 an Israeli government lawyer describes an Arab village around the ancient synagogue. The synagogue is excavated from 1971, and the Israeli settlement of Susya is founded nearby in 1983. Whether the cave-dwellers lived there all year or by season is disputed. The terms used for this rule are contested."},
  {name:"1986", from:1986, to:1987, exact:true, ruler:"Israel (military government; contested)", tint:"#d6c2a0", note:"The ancient site is expropriated as an archaeological site, and the families living among the ruins leave it for their farmland to the south-east. How and why is told differently; each side's account will be shown once anchored."},
  {name:"Israeli rule", from:1987, to:2001, ruler:"Israel (military government, Area C from 1995; contested)", tint:"#c9c0d8", note:"The Palestinian village of Susiya stands on farmland south-east of the ancient site; the settlement and the park stand beside it."},
  {name:"2001", from:2001, to:2002, exact:true, ruler:"Israel (Area C; contested)", tint:"#d6c2a0", note:"In 2001 residents of Susiya are removed again. How and why is told differently; each side's account will be shown once anchored."},
  {name:"Since 2001", from:2002, to:2026, ruler:"Israel (Area C; contested)", tint:"#c9c0d8", note:"The village, the settlement and the park stand side by side. Demolition orders and court cases over the village continue. Each side's account will be shown once anchored."}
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

const PERIOD_ANCHORS = [
  {site:"ancient", status:"draft",
   claim:"A Jewish town with a synagogue whose mosaic floor carries dedications in Hebrew and Aramaic, naming people who gave to it.",
   quote:"[ד]כירין לטב מנחמה ישוע שהדה ומנחמה ש[ ]", rtl:"rtl",
   trans:"May Menaḥama, Yeshuʿa the witness, and Menaḥama Sh[…] be remembered for good.", transNote:"As given by an AI research assistant (ChatGPT) from the catalogue; to check",
   where:"Aramaic mosaic inscription in the synagogue narthex: Center for Jewish Art, Bezalel Narkiss Index, Susiya Synagogue, image record 322. Editions: J. Naveh, On Stone and Mosaic (1978), pp. 114–125; CIIP IV/2 (2018), pp. 1415–1436 (not yet checked).",
   also:[{quote:"זכורין לטובה ולב[רכה] שהחזיקו ועשו [ ] הש[ני]ה שלשבוע [ שנת] ארבעת אלפי[ם] שנברה העול[ם]", rtl:"rtl",
     trans:"May those who supported and made [it] be remembered for good and for blessing […], the second [year] of the sabbatical cycle […], the year four thousand […] since the world was created", transNote:"As given by an AI research assistant (ChatGPT); to check",
     where:"Hebrew mosaic inscription by the main entrance: Center for Jewish Art, image record 314; Gutman, Yeivin & Netzer, Qadmoniot 5 (1972), p. 51."}],
   more:["The town's ancient name is unknown. A. Negev (IEJ 35, 1985) proposed a Jewish town called Carmel, after nearby Khirbet al-Karmil; M. Ehrlich (Cathedra 82, 1996, pp. 173–174) holds that the name Susiya itself may go back to Roman times, from a Crusader charter of 1110 naming the village Sussia."],
   alt:""},
  null,
  {site:"ancient", status:"draft",
   claim:"A Crusader charter of 1110 names a village called Sussia, probably this place; in the 19th century surveyors found a large ruin here.",
   quote:"This ruin has also been at one time a place of importance, and is one of the largest in the district.", rtl:"", trans:"",
   where:"C. R. Conder and H. H. Kitchener, Survey of Western Palestine, Memoirs III (1883), p. 414, under Sûsieh.",
   also:[{quote:"Preterea laudo et confirmo supradicto Hospitali quoddam casale, quod dedit ei Gauterius Baffumeth, et vocatur Sussia", rtl:"",
     trans:"Furthermore, I approve and confirm to the aforementioned Hospital a certain village, which Gauterius Baffumeth gave it, and which is called Sussia.", transNote:"As given by an AI research assistant (ChatGPT); to check",
     where:"Charter of King Baldwin I, 28 September 1110, as quoted by M. Ehrlich, Cathedra 82 (1996), p. 173. That this Sussia is Khirbet Susiya is Ehrlich's identification."}],
   more:["A ruin in a survey does not show that nobody lived in its caves or farmed around it; whether anyone did in these centuries is not known. Travellers' leads: H. B. Tristram (1865), p. 387; V. Guérin, Judée III (1869), pp. 172–173 (not yet read)."],
   alt:""},
  {site:"ancient", status:"draft", contested:true,
   claim:"Former residents testify that Palestinian families lived in caves among the ruins in the Jordanian period.",
   quote:"I was born in 1959 in the village of Khirbet Susiya.", rtl:"", trans:"", transNote:"English as published; the original statement not yet seen",
   where:"Statement of a resident (initials MM) attached to the petitioners' response of 24 May 2016 in HCJ 1420/14, Susiya Village Council v. Minister of Defense; quoted in For the Common Good: Military Expropriation Orders in the West Bank, 1967–2022, p. 54 n. 91.",
   more:["He recalls relatives from Yatta sheltering in his family's caves during the 1967 war. This is testimony given decades later; no census entry, survey or aerial photograph from the time has been found yet."],
   alt:""},
  {site:"ancient", status:"draft",
   claim:"In 1982 the head of the civil department of Israel's State Attorney's Office described an Arab village around the ancient synagogue.",
   quote:"בית הכנסת נמצא במקום הנקרא אדמות חירבת סוסיה, וסביבו כפר ערבי בין חורבות עתיקות.", rtl:"rtl",
   trans:"The synagogue is located in a place called the lands of Khirbet Susiya, and surrounding it is an Arab village among ancient ruins.", transNote:"AI translation (ChatGPT), not yet checked against the edition",
   where:"Plia Albeck, legal opinion of 1982, as quoted in the petition in HCJ 1420/14, para. 61, p. 10. The original opinion is not yet seen.",
   also:[{quote:"שנת הקמה: 1983", rtl:"rtl", trans:"Year of establishment: 1983", where:"Israel Ministry of Defense settlement database (the ‘Spiegel database’), entry סוסיה; approved by Settlement Committee decision 955 (5 September 1982) and government decision 1132 (5 December 1982)."}],
   more:["The geographer D. Grossman (1994, p. 226) counts about 25 families living in caves at Susiya in 1986 (wording not yet seen). A former resident, Sarah Nawajʿa, testified: ‘Nine people lived in the cave […] I had cows and an orchard’ (For the Common Good, n. 90).", "Whether the families lived there all year or by season is disputed; the other side's words are still to come."],
   alt:""},
  null,
  null,
  null,
  null
];

const SITES = [
  {id:"ancient", at:[35.10185, 31.40632], side:"left", phases:[
    ...perPeriod(300, 1100, {name:"Susya (ancient town and synagogue)", state:"active", blurb:"A Jewish town with a large synagogue, later partly a mosque.", known:"consensus", basis:"Excavations from 1971 (S. Gutman, Z. Yeivin, E. Netzer; to cite)."}),
    ...perPeriod(1100, 1948, {name:"Sussia / Khirbet Susya (ruin)", state:"ruin", blurb:"A village named in 1110, later a large ruin with caves.", basis:"Baldwin I's charter of 1110 (via Ehrlich 1996); Survey of Western Palestine III (1883), p. 414."}),
    ...perPeriod(1948, 1986, {name:"Khirbet Susiya (cave village among the ruins)", state:"active", blurb:"Palestinian families living in caves among the ruins and farming the land: residents' testimony for the 1950s–60s; an Israeli government description in 1982.", basis:"Albeck 1982 (see the Israeli rule card); residents' testimony (HCJ 1420/14)."}),
    {from:1986, to:1987, exactFrom:true, exactTo:true, name:"Khirbet Susya (1986)", state:"ruin", blurb:"Declared an archaeological park. Contested: see the 1986 stop."},
    ...perPeriod(1987, 2027, {name:"Susya archaeological park", state:"ruin", blurb:"The ancient synagogue and town, an Israeli archaeological park.", basis:"General knowledge."})
  ]},
  {id:"village", at:[35.10870, 31.40111], side:"right", phases:[
    ...perPeriod(1986, 2027, {name:"Susiya (Palestinian village)", state:"active", blurb:"Tents, shelters and cisterns on farmland south-east of the ancient site. Contested: see the 1986 and 2001 stops. Position: OpenStreetMap.", basis:"General knowledge; to anchor."})
  ]},
  {id:"settlement", at:[35.11354, 31.39195], side:"right", phases:[
    {from:1983, to:1986, name:"Susya (Israeli settlement)", state:"active", blurb:"Founded in 1983. The terms used for settlements are contested.", basis:"General knowledge; to anchor."},
    ...perPeriod(1986, 2027, {name:"Susya (Israeli settlement)", state:"active", blurb:"Founded in 1983. The terms used for settlements are contested.", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:300,  to:1100, name:"Susya"},
  {from:1100, to:1983, name:"Khirbet Susya"},
  {from:1983, to:2027, name:"Susya · Susiya"}
];

const EXTENTS = [
  {cls:"town", from:300, to:1100, ring:oval(35.1020, 31.4060, 0.0030, 0.0022)}
];

const NAMES = [
  {form:"סוסיא Susya", lang:"Hebrew", when:"Modern", anchor:"The settlement's and the park's name (general knowledge); the ancient Hebrew name of the town is debated (to anchor)."},
  {form:"سوسيا Susiya", lang:"Arabic", when:"Modern", anchor:"Khirbet Susiya, the ruin's Arabic name, and the village (to anchor)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "susya", name: "Susya", title: "Susya and Susiya through time",
  tri: [{t:"סוסיא", lang:"he"}, {t:"سوسيا", lang:"ar"}, {t:"Susya · Susiya"}],
  center: [35.1075, 31.4000], zoom: 14.2, start: 0.1,
  labelAt: [35.1060, 31.4085], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Susya · Khirbet Susiya"
});
})();
