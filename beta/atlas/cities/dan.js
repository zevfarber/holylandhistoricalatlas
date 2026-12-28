// Tel Dan / Tell el-Qadi: Laish with its Middle Bronze mud-brick gate, Israel's northern shrine of Dan, the Aramaic stele
// naming the "House of David", the Hellenistic dedication "to the god who is in Dan"; a nature reserve by a source of the
// Jordan; Kibbutz Dan (1939). Started 23 Dec 2026 (first lean pass, city pipeline, round 2). Removal stop: regional
// "c. 732 BCE" (Tiglath-pileser III's deportations from Galilee; Dan not named: wording to check, twin of hazor/borders
// dep732). Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Laish", from:-1800, to:-1150, ruler:"Canaanite city-states", tint:"#c9b48a", note:"A city with great earthen ramparts and an arched mud-brick gate of about 1750 BCE (excavations, to anchor). Egyptian execration texts and the Mari archive name Laish (to anchor)."},
  {name:"Dan", from:-1150, to:-732, ruler:"Early Israel, the kingdom of Israel, and in turns Aram-Damascus", tint:"#cba3b3", note:"The Book of Judges tells how the tribe of Dan took Laish and named it Dan (Judges 18), and Kings that Jeroboam set a golden calf here (1 Kings 12:29; scholarship has no firm date for the sources of these books, and suggested dates range widely). Excavators found a large cult platform and city gates. Fragments of an Aramaic stele of the 9th century, most likely set up by a king of Damascus, speak of a king of ‘the house of David’."},
  {name:"c. 732 BCE", from:-732, to:-731, exact:true, ruler:"Assyria", tint:"#d8a898", note:"Tiglath-pileser III takes Galilee from Israel and carries off many of its people (2 Kings 15:29; Tiglath-pileser III's inscriptions). Dan is not named in these texts; how far the deportations touched it is not known."},
  {name:"Shrine town", from:-731, to:300, ruler:"Assyria, Babylon, Persia, the Hellenistic kingdoms, then Rome", tint:"#d2c4a8", note:"The shrine goes on in use; a Greek and Aramaic inscription of the 2nd century BCE is dedicated ‘to the god who is in Dan’ (to anchor)."},
  {name:"Tell el-Qadi", from:300, to:1939, ruler:"Rome, Byzantium, the caliphates, Crusaders, Ayyubids, Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"The mound is a ruin, Tell el-Qadi, ‘the judge's mound’, a translation of Dan; the spring feeds the Jordan (to anchor)."},
  {name:"Khan al-Duwayr", from:1939, to:1940, exact:true, ruler:"The British Mandate", tint:"#d6c2a0", note:"Khan al-Duwayr, a small Arab village about a kilometre from the mound, comes to an end; when and how is told differently. Muṣṭafā al-Dabbāgh places it in May 1939, when Kibbutz Dan is founded nearby; Walid Khalidi's volume suggests an attack in 1948. The 1945 village list gives no Arab population under ‘Dan (previously Khān ed Duweir)’. Each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Kibbutz and reserve", from:1940, to:2026, ruler:"The British Mandate, then Israel", tint:"#b4c6e0", note:"Kibbutz Dan is founded nearby in 1939; from 1949 to 1967 the site lies by the Syrian armistice line (to anchor). Avraham Biran excavates from 1966; the stele fragments are found in 1993–94 (to anchor). A nature reserve. Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "tel", "status": "draft", "role": "bible", shows:"Judges tells how the men of Dan burned a quiet town and killed its people. A victory stone found at Dan itself, set up by an enemy king, names the House of David.", checked:"28 Dec 2026", state:"The Hebrew compared with Judges 18:27 on Sefaria, 28 Dec 2026.", "claim": "The Book of Judges tells how the tribe of Dan took Laish, killed its people and renamed it Dan.", "quote": "וַיָּבֹאוּ עַל־לַיִשׁ עַל־עַם שֹׁקֵט וּבֹטֵחַ וַיַּכּוּ אוֹתָם לְפִי־חָרֶב וְאֶת־הָעִיר שָׂרְפוּ בָאֵשׁ׃", "rtl": true, "trans": "and came unto Laish, unto a people quiet and secure, and smote them with the edge of the sword; and they burnt the city with fire.", "transNote": "Translation: JPS 1917", "where": "Judges 18:27 (Masoretic text and JPS 1917, Sefaria). Verse 29: ‘howbeit the name of the city was Laish at the first’. No text outside the Bible tells of this conquest.", "also": [{"claim": "Fragments of an Aramaic victory stele found at Tel Dan in 1993–94; most scholars take its king to be Hazael of Aram-Damascus, whose name does not survive. Lines 8–9, with the editors' restorations in brackets:", "quote": "מלכ.ישראל.וקתל[ת.אית.אחז]יהו.בר[.יהורם.מל]כ.ביתדוד", "rtl": true, "trans": "…king of Israel, and [I] killed [Ahaz]iahu son of [Jehoram kin]g of the House of David.", "transNote": "AI translation (Claude)", "where": "Tel Dan stele, lines 8–9, after A. Biran and J. Naveh, Israel Exploration Journal 45 (1995), as printed in Phoenician script on Wikipedia (‘Tel Dan stele’) and given here in Hebrew letters; Israel Museum."}], "more": ["‘ביתדוד’ is written without a word divider. Most read ‘House of David’ (Anson Rainey, Lawrence Mykytiuk, Yosef Garfinkel); others proposed a place name, ‘perhaps near ancient Dan’ (Niels Peter Lemche and Thomas Thompson, JSOT 64, 1994, p. 10; also George Athas), or ‘a place name or a building attached to the cult of the god’ (Philip Davies, JSOT 64, 1994, p. 23) or a divine epithet (R. G. Lehmann and M. Reichel). Francesca Stavrakopoulou notes that even read as ‘House of David’ it does not prove David's own story. Athas dates it to Ben-Hadad III, Jan-Wim Wesselius ascribes it to Jehu."]};
PERIOD_ANCHORS[2] = {"site": "tel", "status": "draft", "role": "bible", shows:"Kings lists the northern places that Assyria took and emptied. Dan is not on the list, though its neighbours are.", checked:"28 Dec 2026", state:"The Hebrew compared with 2 Kings 15:29 on Sefaria, 28 Dec 2026.", "claim": "The Book of Kings lists the towns Tiglath-pileser III took in the north; Dan is not among them.", "quote": "בִּימֵי פֶּקַח מֶלֶךְ־יִשְׂרָאֵל בָּא תִּגְלַת פִּלְאֶסֶר מֶלֶךְ אַשּׁוּר וַיִּקַּח אֶת־עִיּוֹן וְאֶת־אָבֵל בֵּית־מַעֲכָה וְאֶת־יָנוֹחַ וְאֶת־קֶדֶשׁ וְאֶת־חָצוֹר וְאֶת־הַגִּלְעָד וְאֶת־הַגָּלִילָה כֹּל אֶרֶץ נַפְתָּלִי וַיַּגְלֵם אַשּׁוּרָה׃", "rtl": true, "trans": "In the days of Pekah king of Israel came Tiglath-pileser king of Assyria, and took Ijon, and Abel-beth-maacah, and Janoah, and Kedesh, and Hazor, and Gilead, and Galilee, all the land of Naphtali; and he carried them captive to Assyria.", "transNote": "Translation: JPS 1917", "where": "2 Kings 15:29 (Masoretic text and JPS 1917, Sefaria).", "more": ["Tiglath-pileser III's own inscriptions count captives from districts of Bīt-Ḫumrî (Israel), altogether 13,520 people on one broken slab (RINAP 1, no. 21, Oracc Q003434), but no Assyrian text read here names Dan. The stop is about the region; how far it touched Dan itself is not known.", "At Tel Dan itself a burnt destruction layer ends Stratum II, dated by its pottery to the 8th century BCE; the excavator Avraham Biran linked it to Tiglath-pileser III about 732 (as summarised by M. Alanne, Tel Dan – Biblical Dan, Helsinki 2017, pp. 46, 75). In the sacred precinct burning is found only in the side rooms (p. 63). Biran's own words are still to be quoted."]};

const SITES = [
  {id:"tel", at:[35.6522, 33.2486], side:"left", phases:[
    ...perPeriod(-1800, 300, {name:"Laish / Dan", state:"active", blurb:"The city and its shrine. The Middle Bronze arched gate is at the mound's south-east corner (OpenStreetMap node 520410875).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(300, 2027, {name:"Tel Dan (Tell el-Qadi)", state:"ruin", blurb:"The mound. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"khan-al-duwayr", at:[35.6600, 33.2420], side:"right", phases:[
    ...perPeriod(1800, 1939, {name:"Khan al-Duwayr", state:"active", blurb:"Small Arab village (two stone houses and about twenty people in the 1870s survey; 137 people in 1931 by al-Dabbāgh). Position approximate: about 1 km south-east of the mound (Khalidi).", known:"consensus", basis:"Survey of Western Palestine I, p. 88."}),
    ...perPeriod(1939, 2027, {name:"Site of Khan al-Duwayr", state:"ruin", blurb:"See the Khan al-Duwayr stop. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"kibbutz", at:[35.6370, 33.2380], side:"right", phases:[
    ...perPeriod(1939, 2027, {name:"Kibbutz Dan", state:"active", blurb:"Founded 1939. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-1800, to:-1150, name:"Laish"},
  {from:-1150, to:300, name:"Dan"},
  {from:300, to:2027, name:"Tel Dan"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ליש Laish", lang:"Hebrew / Akkadian (Lasha)", when:"Bronze Age", anchor:"Judges 18:29; Mari texts (to cite)."},
  {form:"דן Dan", lang:"Hebrew", when:"Iron Age", anchor:"Judges 18:29 (to cite)."},
  {form:"تل القاضي Tall al-Qāḍī", lang:"Arabic", when:"Islamic period", anchor:"‘Mound of the judge’ (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "dan", name: "Tel Dan", title: "Laish, Dan and Tell el-Qadi through time",
  tri: [{t:"תל דן", lang:"he"}, {t:"تل القاضي", lang:"ar"}, {t:"Tel Dan"}],
  center: [35.647, 33.245], zoom: 14.2, start: 0.3,
  labelAt: [35.6522, 33.2470], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Laish · Dan · Tell el-Qadi"
});
})();
