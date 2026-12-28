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
  {name:"Byzantine and early Islamic", from:324, to:1099, ruler:"Byzantium, then the caliphates", tint:"#c5b1d8", note:"Christian tradition places the Transfiguration of Jesus on Tabor (the Gospels do not name the mountain; Cyril of Jerusalem names Tabor about 350). A pilgrim of about 570 finds three churches on the summit; about 808 there are four, a bishop and eighteen monks."},
  {name:"Crusader abbey", from:1099, to:1187, ruler:"The Crusader Kingdom of Jerusalem", tint:"#e5c686", note:"A Benedictine abbey on the summit, fortified, with a Greek monastery beside it; in 1183 Saladin's troops climb the mountain for the first time but cannot take the walled abbey (William of Tyre)."},
  {name:"Ayyubid", from:1187, to:1211, ruler:"The Ayyubids", tint:"#e5c686", note:"Saladin's realm takes the Galilee in 1187; the abbey falls (to anchor)."},
  {name:"Ayyubid fortress", from:1211, to:1218, ruler:"The Ayyubids", tint:"#d8a898", note:"Al-ʿĀdil builds a fortress on the summit about 1211–12. The Fifth Crusade besieges it late in 1217 and withdraws; al-Muʿaẓẓam then razes it, as too near Acre to hold."},
  {name:"Mamluk", from:1218, to:1517, ruler:"The Ayyubids, then the Mamluks", tint:"#cdb8a2", note:"The summit is in ruins; Baybars destroys the remaining churches in the 1260s (to anchor)."},
  {name:"Ottoman", from:1517, to:1799, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"The Franciscans gain the summit ruins in the 17th century (year to anchor). Bedouin and the village of Daburiyya live at the foot."},
  {name:"Battle of Mount Tabor", from:1799, to:1800, exact:true, ruler:"The Ottoman Empire; French invasion", tint:"#d8a898", note:"On the plain below the mountain, Napoleon's army under Kléber defeats an Ottoman relief army on 16 April 1799. The next day Bonaparte has the villages of Jenin, Nūris and Sūlam burned to punish the people of Nablus."},
  {name:"Late Ottoman", from:1800, to:1917, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"A Greek Orthodox monastery is rebuilt on the summit in the 19th century (to anchor). The ʿArab al-Shibli Bedouin settle at the mountain's foot (when, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The Franciscan Basilica of the Transfiguration is built on the summit (consecrated 1924, to anchor). The Mandate counts the Bedouin and villages around the mountain (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War", tint:"#d6c2a0", note:"In 1948 most of the ʿArab al-Ṣubayḥ Bedouin at the mountain's foot leave or are driven out, and the Shibli family stays. Accounts of what happened differ; each is still being researched, and none is given here until all sides are anchored."},
  {name:"Israel", from:1949, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Shibli–Umm al-Ghanam, a Bedouin local council, lies on the mountain's slopes; Daburiyya at its foot. The council's founding year is given as 1984 or 1992 (to anchor). Memory: the 'Tabor light' of Eastern Christian mysticism (Gregory Palamas, 14th century), Raphael's Transfiguration (1516–20) in the Vatican, and the Israeli song ‘Ba-derekh ha-Tavor’ (1959) and the yearly run around the mountain in memory of Yitzhak Sadeh."}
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
PERIOD_ANCHORS[2] = {"site": "summit", "status": "draft", "claim": "Josephus, who had walled the summit, tells how in 67 CE the Roman officer Placidus drew its defenders down to the plain and defeated them; some fled to Jerusalem and the local people surrendered when their water failed.", "quote": "So they left Tabor, and fled to Jerusalem, while the people of the country came to terms with him, for their water failed them, and so they delivered up the mountain and themselves to Placidus.", "where": "Josephus, Jewish War 4.1.8 (4.54–61), tr. W. Whiston (1737), Project Gutenberg no. 2850. Greek original not quoted here.", "more": ["Josephus also says he built the wall in forty days (War 4.1.8; Life 188). His is the only account of these events."], "also": [{"quote": "καὶ οἱ μὲν τὸ Ἰταβύριον καταλιπόντες ἐπὶ Ἱεροσολύμων ἔφευγον, οἱ δὲ ἐπιχώριοι πίστεις λαβόντες, ἐπιλελοίπει δʼ αὐτοὺς ὕδωρ, τό τε ὄρος καὶ σφᾶς αὐτοὺς Πλακίδῳ παρέδοσαν.", "trans": "These fugitives abandoning Mount Tabor made off to Jerusalem; the natives, under promise of protection, and pressed by the failure of their water-supply, surrendered the mountain and themselves to Placidus.", "transNote": "tr. H. St. J. Thackeray, Loeb Josephus III (1928), p. 21", "where": "Josephus, The Jewish War 4.61, Greek text of B. Niese (Perseus canonical-greekLit); Loeb III p. 20."}, {"quote": "Θαβώρ. ὅριον Ζαβουλών. ἔστι δὲ ὄρος ἐν τῇ πεδιάδι κείμενον ἀπὸ σημείων ι Διοκαισαρείας κατὰ ἀνατολάς.", "trans": "Thabor: boundary of Zebulun. It is a mountain lying in the plain, ten miles east of Diocaesarea.", "transNote": "AI translation (Grok)", "where": "Eusebius, Onomasticon 156.33, ed. P. de Lagarde, Onomastica sacra (1887), p. 261. Jerome's Latin version gives eight miles."}]};

PERIOD_ANCHORS[6] = {"site": "summit", "status": "draft", "claim": "Ibn al-Athīr, writing in the same years, says the Franks besieged al-ʿĀdil's new fortress of al-Ṭūr for seventeen days and withdrew, and that al-Malik al-Muʿaẓẓam then levelled it, because it was close to Acre and hard to hold. Oliver of Paderborn, a Crusader eyewitness, tells the failed assault from the other side.", "quote": "فَتَوَجَّهَ الْمَلِكُ الْمُعَظَّمُ إِلَى قَلْعَةِ الطُّورِ، فَخَرَّبَهَا إِلَى أَنْ أَلْحَقَهَا بِالْأَرْضِ؛ لِأَنَّهَا بِالْقُرْبِ مِنْ عَكَّا وَيَتَعَذَّرُ حِفْظُهَا", "rtl": true, "trans": "Thereupon al-Malik al-Muʿaẓẓam went to the fortress of al-Ṭūr and demolished it until he levelled it to the ground, because it was close to Acre and difficult to hold.", "transNote": "AI translation (Grok)", "where": "Ibn al-Athīr, al-Kāmil fī l-taʾrīkh, year 614 AH, ed. Tadmurī, vol. 10, p. 304 (Turath).", "also": [{"quote": "Gaudeat igitur universalis ecclesia ... non solum pro Damiata, sed pro destructa pernitiosa munitione montis Thabor et pro aditu libero in Jerusalem", "trans": "Let the universal Church rejoice ... not only for Damietta, but for the destruction of the pernicious fortress of Mount Tabor and for open access to Jerusalem", "transNote": "AI translation (Grok)", "where": "Oliver of Paderborn, Historia Damiatina, ch. 34, ed. H. Hoogeweg (1894), p. 230 (archive.org 11619383bsb); the 1217 assault: ch. 3, pp. 165–166."}]};
PERIOD_ANCHORS[9] = {"site": "summit", "status": "draft", "claim": "Bonaparte's dispatch to the Directory tells how Kléber's square held all day on the plain until Bon's division came up behind the Ottoman army, which broke and fled; the next day he had villages burned to punish the people of Nablus.", "quote": "Le lendemain, je fis brûler les villages de Genyn, Nourès, Soulyn, pour punir les Naplousains.", "trans": "The next day I had the villages of Jenin, Nūris and Sūlam burned, to punish the men of Nablus.", "transNote": "AI translation (Grok)", "where": "Bonaparte to the Directory, before Acre, 21 floréal an VII (10 May 1799), Correspondance de Napoléon Ier, vol. 5 (1860), no. 4124, pp. 420–421 (archive.org correspondancede05naporich).", "also": [{"quote": "Le lendemain, il fit partir cinq cents hommes pour aller piller et brûler le village de Djeinine, ce qui fut exécuté.", "trans": "The next day he sent five hundred men to pillage and burn the village of Jenin, which was done.", "transNote": "AI translation (Grok)", "where": "Niqūlā al-Turk, chronicle of the French expedition, French tr. A. Desgranges (1839), pp. 111–113 (Arabic original pp. 95–96, not quoted here)."}]};
PERIOD_ANCHORS[11] = {"site": "shibli", "status": "draft", "claim": "The Mandate's Village Statistics of 1945 count 1,320 people at ʿArab al-Ṣubayḥ (ʿArab esh Subeih), with 8,686 dunums of land.", "where": "Village Statistics 1945, Nazareth sub-district, as reprinted in S. Hadawi, Village Statistics 1945 (1970), p. 62.", "more": ["Same tables (Hadawi reprint, p. 62): Dabburiyya 1,290 people; Kfar Tavor (Mas-ha) 230 Jews; 'Mount Tabor (includes Umm el Ghanam)' 8,409 dunams with no population listed. The Franciscan basilica by Antonio Barluzzi was finished in 1924."]};

PERIOD_ANCHORS[3] = {"site": "summit", "status": "draft", "claim": "A pilgrim from Piacenza, about 570 CE, finds three churches on the summit, for the three tabernacles of the Transfiguration story; about 808 a Carolingian survey counts four churches, a bishop and eighteen monks. Cyril of Jerusalem, about 350, already places the Transfiguration on Tabor.", "quote": "De Nazareth uenimus in Tabor monte, qui mons exurgit in medio campestri … in quo sunt tres basilicas, ubi dictum est a discipulo: Faciamus hic tria tabernacula", "trans": "From Nazareth we came to Mount Tabor, which rises in the middle of the plain … on it are three basilicas, where the disciple said: Let us make here three tabernacles", "transNote": "AI translation (Grok)", "where": "Itinerarium Antonini Placentini 6, ed. P. Geyer, Itinera hierosolymitana, CSEL 39 (1898), p. 162.", "also": [{"quote": "In monte sancto Tabor episcopus Theophan(es, ecclesiae) IIII: una in honore sancti salvatoris, ubi locutus cum Moisi et Elia fuit, secunda sancti Moisi, tertia sancti Eliae, quarta ***, monachi vero XVIII.", "trans": "On holy Mount Tabor, Bishop Theophanes; four churches: one in honour of the Holy Saviour, where he spoke with Moses and Elijah, the second of Saint Moses, the third of Saint Elijah, the fourth […]; and eighteen monks.", "transNote": "AI translation (Grok)", "where": "Commemoratorium de casis Dei (c. 808), ed. T. Tobler, Descriptiones Terrae Sanctae (1874), p. 82."}]};

PERIOD_ANCHORS[4] = {"site": "summit", "status": "draft", "claim": "William of Tyre, archbishop and chronicler of the Crusader kingdom, on Saladin's raid of 1183: for the first time Muslim troops climbed the mountain; the monks, their household and people of nearby villages held the walled abbey.", "quote": "Nonnulli vero ex eisdem, in montem Thabor (quod prius fuerat inauditum) ascenderunt; et monasterium Graecorum, quod dicitur Sancti Eliae, pro libero tractantes arbitrio, ipsum etiam majus coenobium effringere tentaverunt", "trans": "Some of them climbed Mount Tabor (a thing unheard of before) and, treating the Greek monastery called Saint Elias as they pleased, tried also to break into the greater abbey itself", "transNote": "AI translation (Grok)", "where": "William of Tyre, Historia 22.26 (thelatinlibrary.com).", "more": ["About 1100 Tancred, lord of Galilee, restored to the abbey of the Holy Saviour on Mount Tabor its old lands: the mountain itself and villages including Nain, Lubiya and Arbel (Röhricht, Regesta Regni Hierosolymitani, no. 36, pp. 5–6)."]};

PERIOD_ANCHORS[10] = {"site": "summit", "status": "draft", "claim": "The British survey of the 1870s on the summit ruins and their revival.", "quote": "For 600 years pilgrims found nothing but ruins on the mount; of late, however, the Greeks have begun to restore their old chapel, and Franciscans have occupied a corner of the Latin monastery", "where": "C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs, vol. 1 (1881), p. 390.", "more": ["The Franciscans excavated in 1873 (same work, p. 389). The Greek Orthodox church of St Elias is dated to 1911 by later guides (not seen in a source of the time). Kfar Tavor (Mesḥa) was founded in 1901 by the Jewish Colonization Association (to anchor)."]};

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
