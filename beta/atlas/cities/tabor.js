// Mount Tabor: the mountain, its summit fortresses and churches, and the villages at its foot. Started 20 Dec 2026 (first
// lean pass, city pipeline; Zev's request, 15 Dec). Hard items in brief tabor: whether 1948 brought a removal here (the
// Bedouin of the area, e.g. ʿArab al-Subayḥ; asked, no stop until anchored), 67 CE, 1217 siege and 1218 dismantling,
// 1799 battle. Routine items in tabor-routine (HELD for ChatGPT). Positions from OpenStreetMap (Nominatim, 20 Dec).
// Disputed identifications labelled per Zev's rule (modern name first, biblical name with "?"). PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Iron Age", from:-1150, to:-732, ruler:"Not known, then the kingdom of Israel", tint:"#cba3b3", note:"The Bible makes Tabor a meeting point of tribal borders (Joshua 19) and the mountain where Barak gathers his men before the battle with Sisera (Judges 4) (to quote); scholarship has no firm date for the sources of these books, and suggested dates range widely. Hosea speaks of ‘a net spread upon Tabor’ (Hosea 5:1, to quote)."},
  {name:"Assyrian to Hellenistic", from:-732, to:-200, ruler:"Assyria, Babylon, Persia, then the Ptolemies and Seleucids", tint:"#d8b4b4", note:"Greek writers call the mountain Itabyrion or Atabyrion. Polybius tells of Antiochus III taking the town on the hill, Atabyrium, in 218 BCE."},
  {name:"Hasmonean and Roman", from:-200, to:324, ruler:"The Hasmoneans, Herod, then Rome", tint:"#d2c4a8", note:"Josephus says he walled the summit in the revolt of 66 CE, and that the Roman officer Placidus took it in 67: some defenders fled to Jerusalem and the local people surrendered when their water failed. Taking the fort is told on this card; no removal of a population is known here."},
  {name:"Byzantine and early Islamic", from:324, to:1099, ruler:"Byzantium, then the caliphates", tint:"#c5b1d8", note:"Christian tradition places the Transfiguration of Jesus on Tabor (the Gospels do not name the mountain; when the tradition began is to anchor). Churches and a monastery stand on the summit (to anchor)."},
  {name:"Crusader abbey", from:1099, to:1187, ruler:"The Crusader Kingdom of Jerusalem", tint:"#e5c686", note:"A Benedictine abbey on the summit, fortified, with a Greek monastery beside it (to anchor)."},
  {name:"Ayyubid", from:1187, to:1211, ruler:"The Ayyubids", tint:"#e5c686", note:"Saladin's realm takes the Galilee in 1187; the abbey falls (to anchor)."},
  {name:"Ayyubid fortress", from:1211, to:1218, ruler:"The Ayyubids", tint:"#d8a898", note:"Al-ʿĀdil builds a fortress on the summit about 1211–12. The Fifth Crusade attacks it in 1217 and fails; the Ayyubids dismantle it soon after (dates and accounts to anchor)."},
  {name:"Mamluk", from:1218, to:1517, ruler:"The Ayyubids, then the Mamluks", tint:"#cdb8a2", note:"The summit is in ruins; Baybars destroys the remaining churches in the 1260s (to anchor)."},
  {name:"Ottoman", from:1517, to:1799, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"The Franciscans gain the summit ruins in the 17th century (year to anchor). Bedouin and the village of Daburiyya live at the foot."},
  {name:"Battle of Mount Tabor", from:1799, to:1800, exact:true, ruler:"The Ottoman Empire; French invasion", tint:"#d8a898", note:"On the plain below the mountain, Napoleon's army under Kléber defeats an Ottoman relief army in April 1799 (date and accounts to anchor)."},
  {name:"Late Ottoman", from:1800, to:1917, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"A Greek Orthodox monastery is rebuilt on the summit in the 19th century (to anchor). The ʿArab al-Shibli Bedouin settle at the mountain's foot (when, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The Franciscan Basilica of the Transfiguration is built on the summit (consecrated 1924, to anchor). The Mandate counts the Bedouin and villages around the mountain (figures to anchor)."},
  {name:"Israel", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The mountain is in Israel from 1948. Whether any Bedouin group of the area was removed or fled in 1948 is still being researched. Shibli–Umm al-Ghanam, a Bedouin local council, lies on the mountain's slopes; Daburiyya at its foot. Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[0] = {"site": "summit", "status": "draft", "role": "bible", "claim": "The Book of Judges has the prophetess Deborah send Barak to gather his men on Mount Tabor before the battle with Sisera.", "quote": "וַתִּשְׁלַ֗ח וַתִּקְרָא֙ לְבָרָ֣ק בֶּן־אֲבִינֹ֔עַם מִקֶּ֖דֶשׁ נַפְתָּלִ֑י וַתֹּ֨אמֶר אֵלָ֜יו הֲלֹ֥א צִוָּ֣ה ׀ יְהֹוָ֣ה אֱלֹהֵֽי־יִשְׂרָאֵ֗ל לֵ֤ךְ וּמָֽשַׁכְתָּ֙ בְּהַ֣ר תָּב֔וֹר וְלָקַחְתָּ֣ עִמְּךָ֗ עֲשֶׂ֤רֶת אֲלָפִים֙ אִ֔ישׁ מִבְּנֵ֥י נַפְתָּלִ֖י וּמִבְּנֵ֥י זְבֻלֽוּן׃", "rtl": "rtl", "trans": "And she sent and called Barak the son of Abinoam out of Kedesh-naphtali, and said unto him: ‘Hath not the LORD, the God of Israel, commanded, saying: Go and draw toward mount Tabor, and take with thee ten thousand men of the children of Naphtali and of the children of Zebulun?", "transNote": "JPS 1917 translation", "where": "Judges 4:6 (Hebrew: Miqra according to the Masorah, via Sefaria; English: JPS 1917)."};
PERIOD_ANCHORS[1] = {"site": "summit", "status": "draft", "claim": "Polybius tells how Antiochus III took Atabyrium, the town on the rounded hill, by a feigned flight and ambush in his campaign of 218 BCE, and garrisoned it.", "quote": "he crossed the mountain chain and arrived at Atabyrium, which is situated upon a rounded hill, the ascent of which is more than fifteen stades long.", "where": "Polybius, Histories 5.70.6, tr. E. S. Shuckburgh (1889), Project Gutenberg no. 44125. Greek original not quoted here."};
PERIOD_ANCHORS[2] = {"site": "summit", "status": "draft", "claim": "Josephus, who had walled the summit, tells how in 67 CE the Roman officer Placidus drew its defenders down to the plain and defeated them; some fled to Jerusalem and the local people surrendered when their water failed.", "quote": "So they left Tabor, and fled to Jerusalem, while the people of the country came to terms with him, for their water failed them, and so they delivered up the mountain and themselves to Placidus.", "where": "Josephus, Jewish War 4.1.8 (4.54–61), tr. W. Whiston (1737), Project Gutenberg no. 2850. Greek original not quoted here.", "more": ["Josephus also says he built the wall in forty days (War 4.1.8; Life 188). His is the only account of these events."]};

const SITES = [
  {id:"summit", at:[35.39241, 32.68625], side:"left", phases:[
    ...perPeriod(-1150, -200, {name:"Mount Tabor (summit)", state:"active", blurb:"The isolated, dome-shaped mountain at the north-east corner of the Jezreel Valley.", known:"consensus", basis:"The mountain itself; Joshua 19, Judges 4."}),
    ...perPeriod(-200, 324, {name:"Itabyrion (summit fort)", state:"active", blurb:"The summit walled in the revolt of 66 CE.", known:"consensus", basis:"Josephus (to quote); remains of the wall (to cite)."}),
    ...perPeriod(324, 1211, {name:"Mount Tabor — Mount of the Transfiguration? (churches)", state:"active", blurb:"Churches and monasteries on the summit, by the Christian tradition of the Transfiguration.", known:"consensus", basis:"Pilgrim accounts (to cite)."}),
    ...perPeriod(1211, 1218, {name:"Ayyubid fortress", state:"active", blurb:"Al-ʿĀdil's fortress on the summit.", known:"consensus", basis:"Arabic and Crusader chronicles (to cite)."}),
    ...perPeriod(1218, 1917, {name:"Mount Tabor (ruins and monasteries)", state:"ruin", blurb:"Ruins of the fortress and churches; later the Franciscan and Greek monasteries.", known:"consensus", basis:"Travellers' accounts (to cite)."}),
    ...perPeriod(1917, 2027, {name:"Basilica of the Transfiguration", state:"active", blurb:"The Franciscan basilica on the summit, beside the Greek Orthodox monastery. Position: OpenStreetMap.", known:"general", basis:"The site today."})
  ]},
  {id:"daburiyya", at:[35.37160, 32.69277], side:"left", phases:[
    ...perPeriod(-1150, -732, {name:"Daburiyya — Daberath?", state:"active", blurb:"The Arab village at the mountain's western foot keeps a name like Daberath of Joshua 19:12 and 21:28 (identification to anchor).", known:"consensus", basis:"Name survival (to cite)."}),
    ...perPeriod(1517, 2027, {name:"Daburiyya", state:"active", blurb:"Village at the mountain's western foot.", known:"consensus", basis:"Ottoman register; SWP (to cite)."})
  ]},
  {id:"shibli", at:[35.39600, 32.69372], side:"right", phases:[
    ...perPeriod(1800, 2027, {name:"Shibli (ʿArab al-Shibli)", state:"active", blurb:"Bedouin settlement on the mountain's slopes; today Shibli–Umm al-Ghanam. When the tribe settled here is to anchor.", known:"consensus", basis:"Mandate and Israeli records (to cite)."})
  ]},
  {id:"kfar-tavor", at:[35.42042, 32.68780], side:"right", phases:[
    ...perPeriod(1917, 2027, {name:"Kfar Tavor (Mesḥa)", state:"active", blurb:"Jewish village east of the mountain, founded as Mesḥa in 1901 (to anchor).", known:"general", basis:"Founding year to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-1150, to:-200, name:"Tabor"},
  {from:-200, to:324, name:"Itabyrion · Tabor"},
  {from:324, to:2027, name:"Mount Tabor · Jabal al-Ṭūr"}
];

const EXTENTS = [];

const NAMES = [
  {form:"הַר תָּבוֹר Har Tavor", lang:"Biblical Hebrew", when:"Bible", anchor:"Judges 4:6, 4:12; Joshua 19:22 (to quote)."},
  {form:"Ἰταβύριον Itabyrion", lang:"Greek", when:"Hellenistic and Roman", anchor:"Polybius 5.70; Josephus (to quote)."},
  {form:"جبل الطور Jabal al-Ṭūr", lang:"Arabic", when:"Medieval to today", anchor:"Arabic geographers; the name today (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tabor", name: "Mount Tabor", title: "Mount Tabor through time",
  tri: [{t:"הר תבור", lang:"he"}, {t:"جبل الطور", lang:"ar"}, {t:"Mount Tabor"}],
  center: [35.3950, 32.6880], zoom: 13.0, start: 0.1, mapAt: [35.39241, 32.68625],
  labelAt: [35.3950, 32.6800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tabor · Itabyrion · Jabal al-Ṭūr"
});
})();
