// Mount Gilboa: the mountain, the spring of Harod / ʿAyn Jālūt at its foot, and its villages and settlements. Started
// 20 Dec 2026 (first lean pass, city pipeline; Zev's request, 15 Dec: "the mountain + its settlements/villages").
// Hard items in brief gilboa: the 1948 emptying of the northern villages (bare frame, dynamite rule), ʿAyn Jālūt 1260,
// whether 732 BCE touched the area, the 1949 line on the mountain. Routine items in gilboa-routine (HELD for ChatGPT).
// Positions from OpenStreetMap (Nominatim, 20 Dec); Nūris approximate (by the moshav Nurit); al-Mazār not placed yet.
// PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Iron Age", from:-1150, to:-732, ruler:"Not known, then the kingdom of Israel", tint:"#cba3b3", note:"The Bible sets Saul's last battle and death on Mount Gilboa (1 Samuel 31) and Gideon's camp by the spring of Harod at its foot (Judges 7) (to quote); scholarship has no firm date for the sources of these books, and suggested dates range widely. Below the mountain, Jezreel is a walled royal centre of the kingdom of Israel in the 9th century BCE (excavations, to anchor)."},
  {name:"Assyrian, Babylonian and Persian", from:-732, to:-332, ruler:"Assyria (province of Megiddo), then Babylon and Persia", tint:"#d8b4b4", note:"In 732 BCE the north of Israel becomes an Assyrian province governed from Megiddo (to anchor). Whether people were deported from the Gilboa area itself is not known here; this is still being researched."},
  {name:"Hellenistic, Roman and Byzantine", from:-332, to:636, ruler:"The Hellenistic kingdoms, the Hasmoneans, Herod, then Rome and Byzantium", tint:"#d2c4a8", note:"Villages on and around the mountain (to anchor). Eusebius names the mountain and a village by it in his gazetteer of biblical places (to quote)."},
  {name:"Caliphs and Crusaders", from:636, to:1260, ruler:"The caliphates, then the Crusader Kingdom of Jerusalem (from 1099), then the Ayyubids", tint:"#e5c686", note:"Which villages stood on the mountain in these centuries is not known here."},
  {name:"ʿAyn Jālūt", from:1260, to:1261, exact:true, ruler:"The Mamluks against the Mongols", tint:"#d8a898", note:"The Mamluk army defeats the Mongols at ʿAyn Jālūt, the spring at the mountain's north-west foot, on Friday 25 Ramaḍān 658, 3 September 1260. The battle stops the Mongol advance into Palestine and Egypt."},
  {name:"Mamluk and Ottoman villages", from:1261, to:1917, ruler:"The Mamluks, then the Ottoman Empire (from 1516)", tint:"#c9d4b0", note:"Villages ring the mountain: Zarʿīn on the old mound of Jezreel, Nūris and al-Mazār on the northern slopes, Faqqūʿa, Jalbūn and others on the south and east (Ottoman register and the Survey of Western Palestine, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The Mandate counts the villages (figures to anchor). Jewish settlements are founded in the valley below from the 1920s, among them Ein Harod by the spring (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War", tint:"#d6c2a0", note:"In 1948 the villages on the mountain's northern side, among them Zarʿīn, Nūris and al-Mazār, are emptied of their people. Accounts of how this happened differ; each is still being researched, and none is given here until all sides are anchored."},
  {name:"Divided mountain", from:1949, to:1967, exactFrom:true, ruler:"Israel (north and west) and Jordan (south and east; annexed 1950, contested)", tint:"#b4c6e0", note:"The 1949 armistice line runs along the mountain (to anchor). Faqqūʿa and Jalbūn are on the Jordanian side. The kibbutz Maʿale Gilboa is founded on the Israeli side in 1962 (to anchor)."},
  {name:"Since 1967", from:1967, to:2026, ruler:"Israel; the part beyond the 1949 line under military government (contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967; the old line still divides the mountain's villages by status. Meirav is founded in 1987 (to anchor). In the 2000s the separation barrier is built along the mountain (to anchor). The terms used for this rule and the barrier are contested. David's lament, ‘Mountains of Gilboa’ (2 Samuel 1:21), is still quoted for the mountain (popular culture and memory to anchor)."}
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
PERIOD_ANCHORS[0] = {"site": "harod", "status": "draft", "role": "bible", shows:"The Book of Samuel sets Israel's defeat by the Philistines on Mount Gilboa.", checked:"28 Dec 2026", state:"The Hebrew compared with 1 Samuel 31:1 on Sefaria, 28 Dec 2026.", "claim": "The Book of Samuel sets the defeat and death of Saul and his sons on Mount Gilboa; Judges sets Gideon's camp by the spring of Harod.", "quote": "וּפְלִשְׁתִּים, נִלְחָמִים בְּיִשְׂרָאֵל; וַיָּנֻסוּ אַנְשֵׁי יִשְׂרָאֵל, מִפְּנֵי פְלִשְׁתִּים, וַיִּפְּלוּ חֲלָלִים, בְּהַר הַגִּלְבֹּעַ.", "rtl": "rtl", "trans": "The Philistines were fighting Israel. The men of Israel fled before the Philistines and fell slain on Mount Gilboa.", "transNote": "AI translation (ChatGPT)", "where": "1 Samuel 31:1 (Hebrew: Mechon Mamre). Also 1 Sam 31:8; 2 Sam 1:21 (David's lament: ‘Mountains of Gilboa, may there be neither dew nor rain upon you’); Judges 7:1 (‘camped by the spring of Harod’).", "more": ["At Tel Jezreel below, a fortified enclosure with casemate walls and a rock-cut moat was dated by its first excavators, D. Ussishkin and J. Woodhead, to the 9th century BCE (Tel Aviv 19, 1992; Levant 26, 1994; Tel Aviv 24, 1997); N. Franklin argues for the 8th century (2018, pp. 197–200; with J. Ebeling et al., JEMAHS 8, 2020, p. 74, under Jeroboam II). None of these remains identifies Saul's battlefield."]};
PERIOD_ANCHORS[1] = {"site": "jezreel", "status": "draft", shows:"An Assyrian text is dated by the year of Itti-Adad-anēnu, governor of Megiddo. It shows an Assyrian governor over the province next to the mountain in 679 BCE.", "claim": "An Assyrian year-name of 679 BCE names a governor of Megiddo, the province that took in the Jezreel valley.", "quote": "lim-mu mᵀᴬ-dᶦŠKUR-a-né-[nu] LÚ.EN.NAM URU.ma-gi-du-u", "trans": "eponymy of Itti-Adad-anē[nu], governor of Megiddo (679 BC)", "transNote": "translation of E. Leichty (RINAP 4)", "where": "Esarhaddon 57 (Aššur A), viii 10A′–12A′, in E. Leichty, The Royal Inscriptions of Esarhaddon, King of Assyria (RINAP 4, 2011), p. 127.", "more": ["K. Radner (‘Provinz’, RlA 11, §53, p. 61) cautions that Tiglath-pileser III's surviving inscriptions do not record the province's founding. Persian-period settlement on the Gilboa slope at Khirbat el-Mujaddaʿa is reported by A. Kozlov (2025, p. 221), citing Zori 1977, p. 35."]};
PERIOD_ANCHORS[2] = {"site": "jalbun", "status": "draft", shows:"Eusebius places the mountains of Gilboa near Scythopolis and knows a village there called Gelbous.", "claim": "Eusebius' gazetteer of biblical places (early 4th century) knows the Gilboa mountains near Scythopolis and a village called Gelbous among them.", "quote": "Γελβουέ … ὄρη ἀλλοφύλων, Σκυθοπόλεως ἀπέχοντα […] σημείοις, ἐν οἷς καὶ κώμη καλεῖται Γελβοῦς.", "trans": "Gelboue … mountains of the Philistines, [six] milestones from Scythopolis, among which there is also a village called Gelbous.", "transNote": "AI translation (ChatGPT)", "where": "Eusebius, Onomasticon, ed. E. Klostermann (1904), p. 72, l. 9 ff.; C. U. Wolf's translation, entry 344 (the numeral ‘six’ follows Wolf).", "more": ["C. U. Wolf proposes Jalbūn for Gelbous. A. Kozlov excavated (2024) a 4th–8th-century public building at Khirbat el-Mujaddaʿa on the slope, which he suggests, tentatively, was a Samaritan synagogue (2025, pp. 221 ff.)."]};
PERIOD_ANCHORS[3] = {"site": "jezreel", "status": "draft", shows:"William of Tyre says that the town below the mountain, once Jezreel, was called Little Gerin by the 1180s.", "claim": "William of Tyre tells how part of Saladin's army camped at the spring of Tubania, at the foot of Mount Gilboa, by the town once called Jezreel and in his day Little Gerin. The Frankish army then marched on the spring, Saladin left it, and the Franks were held there for eight days.", "quote": "ad radices montis Gelboe … quae dicta est Jezrael, nunc autem vulgari appellatione dicitur parvum Gerinum", "trans": "at the foot of Mount Gilboa … which was called Jezreel, but is now commonly called Little Gerin", "transNote": "AI translation (ChatGPT)", "where": "William of Tyre, Historia rerum in partibus transmarinis gestarum, XXII.26–27 (the quote is from XXII.26, paragraph beginning ‘Unde profecti’)."};
PERIOD_ANCHORS[5] = {"site": "harod", "status": "draft", "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ain_Jalud_in_the_PEF_Survey_of_Palestine.png?width=960", find:true, "caption": "ʿAyn Jālūd at the foot of the mountain, on the Palestine Exploration Fund's survey map, sheet IX (1870s).", "credit": "PEF Survey of Western Palestine · public domain", "href": "https://commons.wikimedia.org/wiki/File:Ain_Jalud_in_the_PEF_Survey_of_Palestine.png"}, shows:"The British map of the 1870s marks the spring, ʿAyn Jālūd, and the villages around the mountain.", "claim": "The British survey of the 1870s maps the spring ʿAyn Jālūd and the villages around the mountain, among them Zarʿīn, Nūris, al-Mazār, Ṣandala, Faqqūʿa and Jalbūn.", "where": "Survey of Western Palestine, map sheet IX; Memoirs II (1882), pp. 84–88, 131 (village entries; wording not yet checked here).", "more": ["The Ottoman tax register of 1596, as read by Hütteroth and Abdulfattah (1977), lists Zarʿīn (4 Muslim households, p. 160) and Nūris (16 Muslim households, p. 161) (tables not yet seen here). The Survey says the range is often called Jebel Fukuʿa after the village of Faqqūʿa (SWP II, p. 84; wording to check)."]};
PERIOD_ANCHORS[6] = {"site": "jezreel", "status": "draft", shows:"The village figures of 1945 show the largest of these villages, Zarʿīn, with 1,420 people, and the smallest, al-Mazār and Ṣandala, with 270 each.", "claim": "The Mandate's Village Statistics of 1945 count Zarʿīn 1,420 people, Nūris 570, al-Mazār 270, Ṣandala 270, Faqqūʿa 880, and Jalbūn with Khirbat el-Mujaddaʿa 610.", "where": "Government of Palestine, Village Statistics, April 1945, Jenin sub-district, pp. 16–17 (scan on Wikimedia Commons: Village_Statistics_1945_full.pdf); land figures in S. Hadawi, Village Statistics 1945 (1970), pp. 54–55.", "more": ["The camp of Ein Harod at the spring dates from 21 September 1921 (Ein Harod Meuhad Archive, National Library of Israel record 997010598628105171)."]};
PERIOD_ANCHORS[8] = {"site": "faqqua", "status": "draft", shows:"The armistice of 1949 draws its new line on a map. That line left Ṣandala in Israel, and Faqqūʿa and Jalbūn under Jordan.", "claim": "The Israel–Jordan armistice of April 1949 hands the Iraqi-held sector to Jordan and draws the new line on its map; on the Gilboa it leaves Ṣandala on the Israeli side and Faqqūʿa and Jalbūn on the Jordanian side.", "quote": "as delineated on map 1 in annex I to this Agreement and marked A.", "where": "Hashemite Jordan Kingdom–Israel General Armistice Agreement, 3 April 1949, art. VI.2 (UN Treaty Series no. 656, p. 310). The sides of the line follow the CIA map ‘West Bank and Vicinity’ (1992).", "more": ["Maʿale Gilboa: a Nahal outpost from 29 November 1962, civilian kibbutz from 1968 (Emek HaMaayanot Regional Council)."]};
PERIOD_ANCHORS[9] = {"site": "faqqua", "status": "draft", "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Faqqua_February_26_2021.jpg?width=960", "caption": "Faqqūʿa seen from Mount Gilboa, February 2021.", "credit": "Moataz1997 · CC BY-SA 3.0", "href": "https://commons.wikimedia.org/wiki/File:Faqqua_February_26_2021.jpg"}, shows:"A Palestinian research institute dates the start of work on the barrier here to 4 May 2003. The photo shows Faqqūʿa from the mountain.", "claim": "After 1967 the old line lies open; from 2003 Israel builds the separation barrier along the mountain by Faqqūʿa.", "quote": "Actual works started on the ground on 4.5.2003.", "where": "POICA (Applied Research Institute–Jerusalem), ‘Impact of the Segregation Wall on the Palestinian communities: The village of Faqqua strangled by the Wall’, section ‘The village and the wall’, 17 November 2003.", "more": ["Israel's side of the barrier here in its own words (the military order, Ministry of Defense) is still being researched. Meirav: a Nahal outpost at Malkishua from 1976, civilian kibbutz from 1982, moved to Mount Avinadav as Meirav in 1987 (Gilboa Regional Council). The Gilboa iris (Iris haynei) is known in Arabic as the Faqqūʿa iris, named the Palestinian national flower in 2016 (I. Atrash and M. Abu Gharbieh)."]};
PERIOD_ANCHORS[4] = {"site": "harod", "status": "draft", shows:"A Persian history written for the Mongols admits their defeat at ʿAyn Jālūt. Two Arabic historians give the day: Friday, 25 Ramaḍān.", "claim": "A Persian history written for the Mongol court names ʿAyn Jālūt as the place where the Mamluk sultan Quṭuz met the Mongol commander Ket Buqa, and says the Mongols were put to flight.", "quote": "[Quduz] clashed with Ket Buqa and his several thousand cavalry, all experienced warriors, at Ayn Jalut. … The Mongols were powerless to resist, and in the end they were put to flight.", "where": "Rashīd al-Dīn, Jāmiʿ al-tawārīkh (Compendium of Chronicles), tr. W. M. Thackston (1998–99), as excerpted by De Re Militari (page not given there): https://deremilitari.org/2013/03/jumiut-tawarikh-the-battle-of-ayn-jalut-september-8-1260/. Persian original not quoted here.", "more": ["Mamluk chroniclers date the battle to Friday 25 Ramaḍān 658, which is 3 September 1260 (al-Yūnīnī, al-ʿAynī). Some modern works give 26 Ramaḍān; no chronicle read here does.", "That the spring of ʿAyn Jālūt is today's Maʿayan Harod is generally accepted; where exactly the armies clashed in the valley is less certain.", "The Survey of Western Palestine (Memoirs II, 1882, p. 101) notes that Dean Stanley and Victor Guérin put the biblical Well of Harod at ʿAyn Jālūd, while Conder suggested ʿAin el-Jemain instead. Israel Finkelstein and Oded Lipschits (2017) place it elsewhere (still being read)."], "also": [{"quote": "وكانت الوقعة بين المسلمين والتتر على عين جالوت يوم الجمعة خامس وعشرين من شهر رمضان المعظم ووصل الخبر إلى دمشق في ليلة السابع والعشرين من شهر رمضان", "rtl": true, "trans": "The battle between the Muslims and the Tatars at ʿAyn Jālūt took place on Friday, the twenty-fifth of the honoured month of Ramaḍān, and the news reached Damascus on the night of the twenty-seventh of Ramaḍān.", "transNote": "AI translation (Grok)", "where": "al-Yūnīnī (d. 1326), Dhayl Mirʾāt al-zamān, vol. 1, p. 366 (Hyderabad edition, Cairo reprint 1992), via al-Maktaba al-Shāmila: https://shamela.ws/book/12722/366"}, {"quote": "ذكر وقعة عين جالوت وكسرة التتار عليها يوم الجمعة الخامس والعشرين من شهر رمضان من هذه السنة", "rtl": true, "trans": "Account of the battle of ʿAyn Jālūt and the defeat of the Tatars there on Friday, the twenty-fifth of Ramaḍān of this year.", "transNote": "AI translation (Grok)", "where": "Badr al-Dīn al-ʿAynī (d. 1451), ʿIqd al-jumān, vol. 1, p. 243, via al-Maktaba al-Shāmila: https://shamela.ws/book/1056/239"}]};

const SITES = [
  {id:"jezreel", at:[35.32815, 32.55758], side:"left", phases:[
    ...perPeriod(-1150, -732, {name:"Jezreel", state:"active", blurb:"The royal centre of the kingdom of Israel below the mountain.", known:"consensus", basis:"Tel Jezreel excavations (to cite)."}),
    ...perPeriod(-732, -332, {name:"Jezreel valley", state:"active", blurb:"The valley below the mountain. Area only."}),
    ...perPeriod(636, 1260, {name:"Jezreel (Little Gerin)", state:"active", blurb:"The town below the mountain, as William of Tyre names it."}),
    ...perPeriod(1261, 1948, {name:"Zarʿīn", state:"active", blurb:"The village on the mound of Jezreel.", known:"consensus", basis:"SWP; Mandate village statistics (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Zarʿīn (emptied 1948)", state:"ruin", blurb:"The village's houses were levelled; the mound is an archaeological site.", known:"consensus", basis:"Still being researched."})
  ]},
  {id:"harod", at:[35.34932, 32.54813], side:"right", phases:[
    ...perPeriod(-1150, -332, {name:"ʿAyn Jālūt — Spring of Harod? (by tradition)", state:"active", blurb:"The spring where Judges 7 sets Gideon's camp.", known:"consensus", basis:"Stanley and Guérin put the Well of Harod here; Conder suggested ʿAin el-Jemain (SWP Memoirs II, 1882, p. 101)."}),
    ...perPeriod(636, 1948, {name:"ʿAyn Jālūt", state:"active", blurb:"The spring at the mountain's foot, scene of the battle of 1260.", known:"consensus", basis:"Arabic sources on the battle (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Maʿayan Harod", state:"active", blurb:"The spring, now a national park.", known:"general", basis:"The park today."})
  ]},
  {id:"nuris", at:[35.3560, 32.5400], side:"left", phases:[
    ...perPeriod(1261, 1948, {name:"Nūris", state:"active", blurb:"Village on the north-west slope. Position approximate.", known:"consensus", basis:"SWP; Mandate village statistics (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Nūris (emptied 1948)", state:"ruin", blurb:"Position approximate.", known:"consensus", basis:"Still being researched."})
  ]},
  {id:"sandala", at:[35.32377, 32.52312], side:"left", phases:[
    ...perPeriod(1261, 2027, {name:"Ṣandala", state:"active", blurb:"Village at the mountain's western foot; it passed to Israel under the 1949 armistice with its people living there. Whether they fled for a time in the 1948 fighting is still being researched.", known:"consensus", basis:"SWP; the village today (to cite)."})
  ]},
  {id:"faqqua", at:[35.40111, 32.49046], side:"right", phases:[
    ...perPeriod(1261, 2027, {name:"Faqqūʿa", state:"active", blurb:"Village on the mountain's southern ridge.", known:"consensus", basis:"SWP; the village today (to cite)."})
  ]},
  {id:"jalbun", at:[35.41532, 32.45980], side:"left", phases:[
    ...perPeriod(-332, 636, {name:"Jalbūn — Gelbous?", state:"active", blurb:"Eusebius knew a village called Gelbous in these mountains; Jalbūn keeps a similar name."}),
    ...perPeriod(1261, 2027, {name:"Jalbūn", state:"active", blurb:"Village on the mountain's southern slopes.", known:"consensus", basis:"SWP; the village today (to cite)."})
  ]},
  {id:"maale-gilboa", at:[35.41749, 32.47801], side:"right", phases:[
    ...perPeriod(1962, 2027, {name:"Maʿale Gilboa", state:"active", blurb:"Kibbutz on the mountain's top, inside the 1949 line.", known:"general", basis:"Founding year to anchor."})
  ]},
  {id:"meirav", at:[35.42153, 32.45338], side:"right", phases:[
    ...perPeriod(1987, 2027, {name:"Meirav", state:"active", blurb:"Kibbutz on the mountain, inside the 1949 line.", known:"general", basis:"Founding year to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-1150, to:636, name:"Mount Gilboa"},
  {from:636, to:1949, name:"Jabal Faqqūʿa"},
  {from:1949, to:2027, name:"Mount Gilboa"}
];

const EXTENTS = [];

const NAMES = [
  {form:"הַר הַגִּלְבֹּעַ Har ha-Gilboaʿ", lang:"Biblical Hebrew", when:"Bible", anchor:"1 Samuel 31:1, 8; 2 Samuel 1:21 (to quote)."},
  {form:"Gelboue", lang:"Greek", when:"4th c. CE", anchor:"Eusebius, Onomasticon (to quote)."},
  {form:"جبل فقوعة Jabal Faqqūʿa", lang:"Arabic", when:"Ottoman to today", anchor:"Survey of Western Palestine and Arabic usage (to cite; the name's spelling and range to check)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "gilboa", name: "Mount Gilboa", title: "Mount Gilboa through time",
  tri: [{t:"הר הגלבוע", lang:"he"}, {t:"جبل فقوعة", lang:"ar"}, {t:"Mount Gilboa"}],
  center: [35.3750, 32.5050], zoom: 11.6, start: 0.1, mapAt: [35.4000, 32.5000],
  labelAt: [35.4000, 32.5150], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Mount Gilboa · Jabal Faqqūʿa"
});
})();
