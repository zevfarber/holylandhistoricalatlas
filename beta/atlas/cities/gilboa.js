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
  {name:"ʿAyn Jālūt", from:1260, to:1261, exact:true, ruler:"The Mamluks against the Mongols", tint:"#d8a898", note:"The Mamluk army defeats the Mongols at ʿAyn Jālūt, the spring at the mountain's north-west foot, on 3 September 1260 (by the usual reckoning). The battle stops the Mongol advance into Palestine and Egypt."},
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
PERIOD_ANCHORS[4] = {"site": "harod", "status": "draft", "claim": "A Persian history written for the Mongol court names ʿAyn Jālūt as the place where the Mamluk sultan Quṭuz met the Mongol commander Ket Buqa, and says the Mongols were put to flight.", "quote": "[Quduz] clashed with Ket Buqa and his several thousand cavalry, all experienced warriors, at Ayn Jalut. … The Mongols were powerless to resist, and in the end they were put to flight.", "where": "Rashīd al-Dīn, Jāmiʿ al-tawārīkh (Compendium of Chronicles), tr. W. M. Thackston (1998–99), as excerpted by De Re Militari (page to come): https://deremilitari.org/2013/03/jumiut-tawarikh-the-battle-of-ayn-jalut-september-8-1260/. Persian original not quoted here.", "more": ["The Mamluk side's own account (al-Yūnīnī, Dhayl Mirʾāt al-zamān, vol. IV, used by Wikipedia; al-Maqrīzī) is still being researched (full citation to come).", "The date: 3 September 1260 is the usual reckoning; Hijri dates given as 25 or 26 Ramaḍān 658 in modern works (still being researched against the Arabic texts).", "That the spring of ʿAyn Jālūt is today's Maʿayan Harod is the usual identification; who first made it, and any doubt, is still being researched."]};

const SITES = [
  {id:"jezreel", at:[35.32815, 32.55758], side:"left", phases:[
    ...perPeriod(-1150, -732, {name:"Jezreel", state:"active", blurb:"The royal centre of the kingdom of Israel below the mountain.", known:"consensus", basis:"Tel Jezreel excavations (to cite)."}),
    ...perPeriod(1261, 1948, {name:"Zarʿīn", state:"active", blurb:"The village on the mound of Jezreel.", known:"consensus", basis:"SWP; Mandate village statistics (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Zarʿīn (emptied 1948)", state:"ruin", blurb:"The village's houses were levelled; the mound is an archaeological site.", known:"consensus", basis:"Still being researched."})
  ]},
  {id:"harod", at:[35.34932, 32.54813], side:"right", phases:[
    ...perPeriod(-1150, -332, {name:"ʿAyn Jālūt — Spring of Harod? (by tradition)", state:"active", blurb:"The spring where Judges 7 sets Gideon's camp.", known:"consensus", basis:"The identification is traditional (to cite)."}),
    ...perPeriod(636, 1948, {name:"ʿAyn Jālūt", state:"active", blurb:"The spring at the mountain's foot, scene of the battle of 1260.", known:"consensus", basis:"Arabic sources on the battle (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Maʿayan Harod", state:"active", blurb:"The spring, now a national park.", known:"general", basis:"The park today."})
  ]},
  {id:"nuris", at:[35.3560, 32.5400], side:"left", phases:[
    ...perPeriod(1261, 1948, {name:"Nūris", state:"active", blurb:"Village on the north-west slope. Position approximate.", known:"consensus", basis:"SWP; Mandate village statistics (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Nūris (emptied 1948)", state:"ruin", blurb:"Position approximate.", known:"consensus", basis:"Still being researched."})
  ]},
  {id:"sandala", at:[35.32377, 32.52312], side:"left", phases:[
    ...perPeriod(1261, 2027, {name:"Ṣandala", state:"active", blurb:"Village at the mountain's western foot; its people stayed in 1948.", known:"consensus", basis:"SWP; the village today (to cite)."})
  ]},
  {id:"faqqua", at:[35.40111, 32.49046], side:"right", phases:[
    ...perPeriod(1261, 2027, {name:"Faqqūʿa", state:"active", blurb:"Village on the mountain's southern ridge.", known:"consensus", basis:"SWP; the village today (to cite)."})
  ]},
  {id:"jalbun", at:[35.41532, 32.45980], side:"left", phases:[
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
