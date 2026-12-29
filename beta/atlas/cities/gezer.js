// Gezer / Abu Shusha: Canaanite city on the road from the coast to Jerusalem; Amarna letters, Merneptah's stele, the
// six-chambered gate debate; Simon the Hasmonean expels its people (1 Macc 13); boundary inscriptions; the village of Abu
// Shusha below the tel, emptied in 1948, and Kibbutz Gezer (1945), taken by the Arab Legion in June 1948. Started 23 Dec 2026
// (first lean pass, city pipeline, round 1). Removal stops: "c. 142 BCE" and "1948" (bare frame, dynamite rule).
// Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Middle Bronze city", from:-1800, to:-1550, ruler:"Canaanite city-states", tint:"#c9b48a", note:"A great walled city with a gate, a water system and a row of standing stones (excavations, to anchor)."},
  {name:"Late Bronze city", from:-1550, to:-1150, ruler:"Egypt's empire in Canaan", tint:"#d8c49c", note:"Gezer's kings write to Pharaoh in the Amarna letters (Gazru), and Merneptah's stele, about 1208 BCE, lists Gezer among places taken (to anchor)."},
  {name:"Iron Age", from:-1150, to:-586, ruler:"Philistine and Canaanite powers, then Israel and Judah, then Assyria", tint:"#cba3b3", note:"1 Kings 9:16 says a Pharaoh burned Gezer and gave it to Solomon, who rebuilt it (scholarship has no firm date for the sources of this book, and suggested dates range widely). The six-chambered gate is dated to Solomon by some and later by others (holders to name). A relief of Tiglath-pileser III shows the siege of Gazru (to anchor)."},
  {name:"Persian and Hellenistic", from:-586, to:-142, ruler:"Babylon, Persia, then the Hellenistic kingdoms", tint:"#d2c4a8", note:"Gezer, Greek Gazara, is a Seleucid fortress in the Maccabean wars (1 Maccabees, to anchor)."},
  {name:"c. 142 BCE", from:-142, to:-141, exact:true, ruler:"The Hasmoneans (Simon)", tint:"#d8a898", note:"According to 1 Maccabees, Simon the Hasmonean takes Gazara, puts its people out of the city, cleanses the houses of idols, settles men who keep the Law there and builds himself a dwelling (13:43–48). The Greek of 13:43 reads ‘Gaza’, but 14:7, 14:34 and Josephus say Gazara, and scholars such as Fairweather and Oesterley read Gazara here. No account by the people driven out is known."},
  {name:"Hasmonean and Roman", from:-141, to:400, ruler:"The Hasmoneans, then Rome", tint:"#d2c4a8", note:"Rock inscriptions in Hebrew and Greek mark ‘the boundary of Gezer’ (to anchor). The town fades in the Roman period."},
  {name:"Ruin and village", from:400, to:1948, ruler:"Byzantium, the caliphates, the Crusaders, the Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"The hill is Tell al-Jazari; the Crusaders' Mont Gisard, where Baldwin IV defeats Saladin in 1177, is usually placed here (to anchor). Clermont-Ganneau identifies the tell as Gezer in 1871 from the boundary inscriptions (to anchor). The village of Abu Shusha lies at its foot; Kibbutz Gezer is founded nearby in 1945 (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In the war of 1948 the people of Abu Shusha leave or are driven out in May, and in June the Arab Legion takes Kibbutz Gezer and its members are taken prisoner; the kibbutz is retaken (to anchor). What happened at each is told differently; each side's accounts are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Kibbutz Gezer is rebuilt; the tell is excavated again (1964–74, and from 2006) and is a national park (to anchor). Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[4] = {"site": "tel", "status": "draft", shows:"First Maccabees tells with approval how Simon put the people out and settled Jews who kept the law. Josephus says only that Simon took the city. No account by those driven out is known; 1 Maccabees itself reports the Seleucid king's claim to Gazara as one of 'the cities of my kingdom'.", "claim": "1 Maccabees, a Jewish history written about a generation after the events, tells how Simon took the city and put its people out; Josephus later repeats that Simon took Gazara. No account by the people driven out is known.", "quote": "So Simon was appeased toward them, and fought no more against them, but put them out of the city, and cleansed the houses wherein the idols were, and so entered into it with songs and thanksgiving. Yea, he put all uncleanness out of it, and placed such men there as would keep the law, and made it stronger than it was before, and built therein a dwellingplace for himself.", "where": "1 Maccabees 13:47–48, King James Version (1611), via ebible.org. The KJV, following Greek manuscripts, names the city ‘Gaza’ in 13:43; 1 Macc 14:7 and 14:34 name ‘Gazera’. The Greek (Swete 1905, vol. 3, p. 651) reads Γάζαν at 13:43; at 14:34 (p. 655): ‘καὶ τὴν Γαζάραν τὴν ἐπὶ τῶν ὁρίων Ἀζώτου … καὶ κατῴκισεν ἐκεῖ Ἰουδαίους’ (‘and Gazara, on the borders of Azotus … and he settled Jews there’).", "also": [{"quote": "Simon managed the public affairs after a courageous manner, and took Gazara, and Joppa, and Jamnia, which were cities in his neighborhood.", "where": "Josephus, Jewish War 1.2.2 (1.50), trans. W. Whiston (Project Gutenberg 2850). Also Antiquities 13.6.7 (13.215): ‘Simon overthrew the city Gazara, and Joppa, and Jamhis’ (Whiston; Jamnia is meant)."}, {"claim": "The same book, summing up Simon's rule.", "quote": "Moreover he fortified Joppa, which lieth upon the sea, and Gazera, that bordereth upon Azotus, where the enemies had dwelt before: but he placed Jews there", "where": "1 Maccabees 14:34, King James Version (Project Gutenberg 124)."}]};

PERIOD_ANCHORS[6] = {"site": "abu-shusha", "status": "draft", shows:"The figures of 1945 give Abu Shusha 870 people, all Arabs. Of its 9,425 dunams, 6,337 are listed as Jewish-owned.", "claim": "The British Mandate's village list of 1945 counts 870 Arabs at Abu Shusha; most of its land is listed as Jewish-owned.", "quote": "Abū Shūsha  870  870  2,896  6,337  192  9,425", "where": "Government of Palestine, Village Statistics 1945, Ramle Sub-District, Table I, p. 66 of the facsimile edited by Sami Hadawi (1970) (columns: Arabs, total population, Arab-owned, Jewish-owned and public land, total dunams). The original 1945 edition (p. 29) gives the same figures, the 870 as Moslems, and the 192 as roads, railways, rivers and lakes."};

const SITES = [
  {id:"tel", at:[34.9205, 31.8590], side:"left", phases:[
    ...perPeriod(-1800, 400, {name:"Gezer", state:"active", blurb:"The city on the hill. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(400, 2027, {name:"Tel Gezer (Tell al-Jazari)", state:"ruin", blurb:"The mound. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"abu-shusha", at:[34.9170, 31.8605], side:"right", phases:[
    ...perPeriod(1800, 1948, {name:"Abu Shusha", state:"active", blurb:"Village at the foot of the tell. Position approximate.", known:"consensus", basis:"Surveys and Mandate statistics (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of Abu Shusha", state:"ruin", blurb:"See the 1948 stop. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"kibbutz", at:[34.9370, 31.8730], side:"right", phases:[
    ...perPeriod(1945, 2027, {name:"Kibbutz Gezer", state:"active", blurb:"Founded 1945; taken and retaken in 1948. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-1800, to:-586, name:"Gezer"},
  {from:-586, to:400, name:"Gazara"},
  {from:400, to:2027, name:"Gezer (Tell al-Jazari)"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Gazru", lang:"Akkadian (Amarna letters)", when:"14th century BCE", anchor:"To cite."},
  {form:"גֶּזֶר Gezer", lang:"Hebrew", when:"Bible; today", anchor:"Boundary inscriptions; 1 Kings 9:16 (to cite)."},
  {form:"Γάζαρα Gazara", lang:"Greek", when:"Hellenistic", anchor:"1 Maccabees (to cite)."},
  {form:"تل الجزري Tall al-Jazarī; أبو شوشة Abū Shūsha", lang:"Arabic", when:"Ottoman to 1948", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "gezer", name: "Gezer", title: "Gezer and Abu Shusha through time",
  tri: [{t:"גזר", lang:"he"}, {t:"تل الجزر", lang:"ar"}, {t:"Gezer"}],
  center: [34.925, 31.862], zoom: 14.2, start: 0.3,
  labelAt: [34.9205, 31.8575], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Gazru · Gezer · Gazara · Abu Shusha"
});
})();
