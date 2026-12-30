// Kafr Kanna: Arab town of Muslims and Christians in Lower Galilee, north-east of Nazareth. Held by church tradition
// to be Cana of Galilee (John 2), where Franciscan and Greek Orthodox churches mark the wedding; many scholars favour
// Khirbet Qana, 8 km north (both drawn here, each as "Cana?"). Taken by Israel in July 1948 (own exact stop, bare
// frame: who left and how is not yet anchored); military rule to 1966; local council.
// Started 29 Dec 2026 (first lean pass, city pipeline). Claude research 30 Dec 2026: Cana texts (John, Josephus) and Quaresmi
// anchored; 1948 stays a bare frame (no account of either side read yet). No quotes from memory.
(function(){

const STOPS = [
  {name:"Cana?", from:-100, to:640, ruler:"The Hasmoneans, Herod's line, Rome, then Byzantium", tint:"#c5b1d8", note:"The Gospel of John tells of a wedding at “Cana of Galilee” where Jesus turns water into wine (to anchor), and Josephus stays at a village he calls Cana (to anchor). Where that Cana was is debated: Kafr Kanna, the traditional site, held by its excavator Yardenna Alexandre and by Samuel Klein; or Khirbet Qana, a ruin 8 km north, held by Edward Robinson (1841), Peter Richardson and Douglas Edwards. A village of the Hellenistic, Roman and Byzantine periods lies under Kafr Kanna (Alexandre, 2004)."},
  {name:"Medieval village", from:640, to:1517, ruler:"The caliphates, the Crusaders, Ayyubids and Mamluks", tint:"#c9d6a6", note:"A village on the road from Nazareth to Tiberias. Pilgrims are shown Cana at different times at Khirbet Qana and at Kafr Kanna. By Edward Robinson's reading (1841), Saewulf about 1103 and Marino Sanudo about 1321 place Cana north of Sepphoris, that is at Khirbet Qana (pilgrims' own words to anchor)."},
  {name:"Ottoman village", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A village of Muslims and Christians. In the 1620s the Franciscan Quaresmi chooses Kafr Kanna as Cana over the northern ruin, without rejecting it. In 1881 the Franciscans build a church on the traditional wedding site, rebuilt about 1901; the Greek Orthodox have a church of the wedding too (dates to anchor)."},
  {name:"British", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate (Nazareth district)", tint:"#d8b4b4", note:"A village of the Nazareth district (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, at the end of the British Mandate, then the State of Israel", tint:"#d6c2a0", note:"In July 1948 Israeli forces take Kafr Kanna. Who left the village then, and how, is not yet anchored; nothing more is shown until each side is anchored in its own words."},
  {name:"Military rule", from:1949, to:1966, exactTo:true, ruler:"Israel (military government over Arab areas)", tint:"#c9c0d8", note:"The village stays under military government until 1966 (to anchor)."},
  {name:"Town", from:1966, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"A local council of Muslims and Christians (date to anchor). Pilgrims come to the wedding churches, and couples renew their vows there (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[0] = {"site": "town", "status": "draft", "claim": "The Gospel of John names a Cana of Galilee, and Josephus stays at a village of Galilee called Cana; neither says where it lay.", shows:"The two oldest texts that name Cana: John's Gospel, in its Greek, and Josephus's Life, written in the 90s CE. Neither gives a position, so they do not decide between Kafr Kanna and Khirbet Qana.", "role": "bible", "quote": "Καὶ τῇ ἡμέρᾳ τῇ τρίτῃ γάμος ἐγένετο ἐν Κανὰ τῆς Γαλιλαίας, καὶ ἦν ἡ μήτηρ τοῦ Ἰησοῦ ἐκεῖ·", "rtl": "", "trans": "And on the third day there was a wedding in Cana of Galilee, and the mother of Jesus was there.", "transNote": "AI translation (Claude)", "where": "John 2:1, SBL Greek New Testament (2010), text from its open edition. John names Cana again at 2:11, 4:46 (‘where he made the water wine’) and 21:2 (Nathanael ‘from Cana of Galilee’).", "also": [{"claim": "JOSEPHUS, LIFE 86 (90s CE).", "quote": "διέτριβον δὲ κατὰ τὸν καιρὸν ἐκεῖνον ἐν κώμῃ τῆς Γαλιλαίας, ἣ προσαγορεύεται Κανά.", "rtl": "", "trans": "At that time I was staying in a village of Galilee which is called Cana.", "transNote": "AI translation (Claude)", "where": "Josephus, Life 86, Greek text ed. Benedikt Niese (1890), as published by Perseus. Other places where Josephus may name the same Cana are still to check."}], "more": ["Edward Robinson, Biblical Researches in Palestine, vol. 3 (1841), pp. 204–208, argues for Kāna el-Jelīl (Khirbet Qana): ‘the true site of the ancient Cana of Galilee’, from the name used by local people and from medieval pilgrims (Saewulf about 1103, Marino Sanudo about 1321) who place Cana north of Sepphoris.", "Yardenna Alexandre (Israel Antiquities Authority), Kafr Kanna excavation of 2004, as the Israel Ministry of Foreign Affairs reported it in December 2004: a settlement of the Hellenistic, Roman and Byzantine periods with a ritual bath; she ‘identifies the site with Kana in the Galilee’.", "For Khirbet Qana: Peter Richardson, ‘What has Cana to do with Capernaum?’, New Testament Studies 48 (2002), pp. 314–331; Douglas R. Edwards, ‘Khirbet Qana: from Jewish village to Christian pilgrim site’, JRA Supplement (2002), pp. 101–132 (not read here). For Kafr Kanna: Samuel Klein, Tarbiz (1930), pp. 127–131 (not read here)."]};
PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "In the 1620s the Franciscan Francesco Quaresmi heard of two Canas near Nazareth and chose Kafr Kanna, without rejecting the other.", shows:"A Franciscan guardian of the Holy Land in the 1620s, choosing between the two Canas: his reasons are that Kafr Kanna is nearer Nazareth and has remains of a church. Edward Robinson in 1841 held that this choice turned travellers towards Kafr Kanna.", "quote": "Posterior haec sententia mihi valde probabilis videtur, (licet alteram rejicere non audeam,) quoniam proximior Nazareth . . . et quia potest adinveniri memoria ecclesiae constructae in loco miraculi.", "rtl": "", "trans": "This latter view seems to me very probable (though I do not dare to reject the other), because it is nearer to Nazareth … and because the memory of a church built at the place of the miracle can be found.", "transNote": "AI translation (Claude)", "where": "Francesco Quaresmi (Quaresmius), Elucidatio Terrae Sanctae, vol. II, pp. 852–853, as quoted by Edward Robinson, Biblical Researches in Palestine, vol. 3 (1841), p. 206 note 1 (archive.org scan; Quaresmi's own edition not seen). Robinson, same page: Quaresmi tells of ‘two Canas’ spoken of around Nazareth, ‘Cana of Galilee (Kana el-Jelil)’ and ‘Sepher Cana (Kefr Kenna)’.", "more": ["Robinson (1841), p. 205, on the name: ‘the same name was sometimes applied by Christians alone, to the village Kefr Kenna’, while the northern ruin was known to Christians and Muslims only as Kāna el-Jelīl."]};
const SITES = [
  {id:"town", at:[35.3398, 32.7460], side:"right", phases:[
    ...perPeriod(-100, 2027, {name:"Kafr Kanna — Cana?", state:"active", blurb:"The village and town; the traditional Cana. Position: OpenStreetMap relation 1383937. Other candidate: Khirbet Qana.", known:"consensus", basis:"Gospel tradition, excavations, Ottoman and Mandate records (to cite)."})
  ]},
  {id:"church", at:[35.3387, 32.7470], side:"left", phases:[
    ...perPeriod(1881, 2027, {name:"Wedding Church (Franciscan)", state:"active", blurb:"Built 1881, rebuilt about 1901 (to anchor). Position: OpenStreetMap way 1157245651.", known:"general", basis:"To anchor."})
  ]},
  {id:"khirbet-qana", at:[35.3033, 32.8214], side:"left", phases:[
    ...perPeriod(-100, 640, {name:"Khirbet Qana — Cana?", state:"active", blurb:"Hilltop village of the Roman and Byzantine periods, 8 km north; the other candidate for Cana. Position approximate (Wikipedia).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(640, 2027, {name:"Khirbet Qana — Cana?", state:"ruin", blurb:"The ruin; the other candidate for Cana. Position approximate (Wikipedia).", known:"consensus", basis:"Surveys and excavations (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:640, name:"Cana?"},
  {from:640, to:2027, name:"Kafr Kanna"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Κανὰ τῆς Γαλιλαίας Kana of Galilee", lang:"Greek", when:"Gospel of John; Josephus has Kana (site debated)", anchor:"To cite."},
  {form:"كفر كنا Kafr Kannā", lang:"Arabic", when:"Ottoman period to today", anchor:"To cite."},
  {form:"כפר כנא Kfar Kana", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "kafr-kanna", name: "Kafr Kanna", title: "Kafr Kanna through time",
  tri: [{t:"כפר כנא", lang:"he"}, {t:"كفر كنا", lang:"ar"}, {t:"Kafr Kanna"}],
  center: [35.322, 32.784], zoom: 12.3, start: 0.5,
  labelAt: [35.3398, 32.7500], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kafr Kanna · Cana? · כפר כנא · كفر كنا"
});
})();
