// Tel ʿUbeidiya: one of five sites proposed for ancient Yenoam (Merneptah Stele). Added 29 Dec 2026 at Zev's request, by the
// disputed-identification rule: modern name first, "Yenoam?" second, every candidate its own entry, linked to the others.
// Siblings: tell-shihab, tel-yinam, tel-naama, tell-yaamun. Shared wording (stele quotes, list of proposals) repeats in all five files.
// Periods between the Late Bronze Age and modern times are left out, not marked empty.
(function(){

const STOPS = [
  {"name": "A candidate for Yenoam", "from": -1500, "to": -1150, "ruler": "Canaanite towns under Egyptian rule", "tint": "#d9c08c", "note": "A mound by the Jordan, just south of the Sea of Galilee, and one of the places proposed for Yenoam. Egyptian texts name Yenoam from Thutmose III in the 15th century BCE to Merneptah in the late 13th; the best known is his stele, where it stands beside Ashkelon, Gezer and Israel. John Garstang proposed this site, and Yohanan Aharoni took it up."},
  {"name": "Arab village", "from": 1800, "to": 1948, "exactTo": true, "ruler": "The Ottoman Empire, then the British Mandate (from 1917)", "tint": "#cdb8a2", "note": "The Arab village of al-ʿUbaydiyya stands on the mound, with mills by the Jordan; 870 people in 1945 by Mandate figures (to anchor)."},
  {"name": "1948", "from": 1948, "to": 1949, "exact": true, "ruler": "British Mandate, then Israel", "tint": "#d6c2a0", "note": "The people of al-ʿUbaydiyya leave during the war of 1948. Benny Morris dates it to early March and Walid Khalidi to April. Each side's own account is still being gathered."},
  {"name": "Mound today", "from": 1949, "to": 2026, "exactFrom": true, "ruler": "Israel", "tint": "#c8b9a8", "note": "The mound stands among fields, with remains of the village and a mill. The prehistoric site of ʿUbeidiya is nearby."}
];
const PERIOD_ANCHORS = [
  {"site": "tell", "status": "draft", "contested": true, "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Victory_Stela_of_Seti_I_-_first_stela_-_Beth_Shean_-_1294_BCE.jpeg?width=960", "find": true, "caption": "The stele of Pharaoh Seti I from Beth-Shean, first year of his reign. Its text sends one of three divisions to Yenoam.", "credit": "Marsupium, CC0, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:Victory_Stela_of_Seti_I_-_first_stela_-_Beth_Shean_-_1294_BCE.jpeg"}, "shows": "Seti I hears of trouble around Beth-Shean and sends three divisions: to Hammath, to Beth-Shean and to Yenoam. The text does not say how far away Yenoam was.", "claim": "John Garstang (1931) and Yohanan Aharoni (1957) place Yenoam at this mound, which they call Tell el-ʿAbeidiyeh. It lies up the Jordan from Beth-Shean, where Seti I's stele naming Yenoam was found. His relief at Karnak shows the town beside water and trees, which has been compared to this mound in a bend of the Jordan. Aharoni's small dig found pottery of the right period.", "quote": "… die Oberste Armeedivision des Seth ›Mit starken Bögen‹ zur Siedlung Jeno'am", "trans": "… the chief army division of Seth, ‘With strong bows’, to the town of Yenoam", "transNote": "AI translation (Claude) of D. A. Werning's German", "where": "Stele of Seti I from Beth-Shean, year 1 (early 13th century BCE): D. A. Werning, TUAT N.F. 2 (2005), p. 226. The other two divisions go to Hammath and Beth-Shean.", "also": [{"quote": "Askhelon is carried off and Gezer is seized, Yenoam is made as (though it) never existed", "transNote": "English of M. Raafat Abbas", "where": "Merneptah Stele, c. 1208 BCE, as translated in M. Raafat Abbas, ENiM 13 (2020), p. 134 (spelling as printed)."}], "more": ["Garstang, Joshua–Judges (1931), pp. 73 f.; Aharoni, The Settlement of the Israelite Tribes in Upper Galilee (1957, Hebrew), pp. 125–129, and The Land of the Bible; both as cited by N. Naʾaman, Tel Aviv 4 (1977), p. 168.", "On the relief and the mound: M. Raafat Abbas, Cahiers de Karnak 16 (2017), p. 332.", "Five sites have been proposed in print, and each has its own entry here: Tell esh-Shihab (N. Naʾaman 1977), Tel ʿUbeidiya (J. Garstang 1931; Y. Aharoni 1957), Tel Yinʿam (A. Saarisalo 1927), Tel Naʿama (H. Clauss 1907; W. F. Albright 1926) and Tell Yaʿamun (Z. Kafafi 2005).", "M. Görg suggested to S. Wimmer that the village of en-Nuʿeme, just east of Derʿa, might also deserve consideration (S. Wimmer, paper to the 3rd ICAANE, n. 19). It is not marked on the map."], "alt": "N. Naʾaman (Tel Aviv 4, 1977, pp. 168–169) objects that the Amarna letter and the Egyptian lists place Yenoam among towns east of the Jordan; he prefers Tell esh-Shihab."},
  null,
  null,
  null
];
const SITES = [
  {"id": "tell", "at": [35.5622, 32.6895], "side": "right", "phases": [{"from": -1500, "to": -1150, "name": "Tel ʿUbeidiya — Yenoam?", "state": "active", "blurb": "A mound beside the Jordan, about 3 km south of the Sea of Galilee.", "known": "consensus", "basis": "See the card.", "see": [{"city": "tell-shihab", "site": "tell", "label": "Tell esh-Shihab — Yenoam?"}, {"city": "tel-yinam", "site": "tell", "label": "Tel Yinʿam — Yenoam?"}, {"city": "tel-naama", "site": "tell", "label": "Tel Naʿama — Yenoam?"}, {"city": "tell-yaamun", "site": "tell", "label": "Tell Yaʿamun — Yenoam?"}], "seeHead": "Other candidates for Yenoam"}, {"from": 1800, "to": 1948, "exactTo": true, "name": "al-ʿUbaydiyya", "state": "active", "blurb": "The Arab village on the mound.", "known": "consensus", "basis": "Palestine Exploration Fund survey, 1881; Mandate village statistics, 1945 (to cite)."}, {"from": 1948, "to": 2027, "exactFrom": true, "name": "Tel ʿUbeidiya (al-ʿUbaydiyya, emptied 1948)", "state": "ruin", "blurb": "The mound, with remains of the village emptied in 1948.", "known": "general", "basis": "B. Morris (2004), village no. 104; W. Khalidi, All That Remains (1992), pp. 543–544 (to check)."}]}
];
const CITY_NAMES = [
  {"from": -1500, "to": -1150, "name": "Tel ʿUbeidiya — Yenoam?"},
  {"from": 1800, "to": 2027, "name": "Tel ʿUbeidiya"}
];
const NAMES = [
  {"form": "ynwꜥmꜣ", "lang": "Egyptian", "when": "15th to 13th century BCE", "anchor": "H. Gauthier, Dictionnaire des noms géographiques I (1925), p. 169."},
  {"form": "Yanʾuam (also read Yanuamma)", "lang": "Akkadian, in cuneiform", "when": "14th century BCE", "anchor": "Amarna letter EA 197 (Oracc P270928)."},
  {"form": "العبيدية al-ʿUbaydiyya", "lang": "Arabic", "when": "Ottoman period to 1948", "anchor": "The village on the mound (to cite)."},
  {"form": "תל עובדיה Tel ʿOvadya", "lang": "Modern Hebrew", "when": "Today", "anchor": "General knowledge."}
];

ATLAS.addCity({
  id: "tel-ubeidiya", name: "Tel ʿUbeidiya", title: "Tel ʿUbeidiya — Yenoam? (contested)",
  tri: [{"t": "תל עובדיה", "lang": "he"}, {"t": "العبيدية", "lang": "ar"}, {"t": "Tel ʿUbeidiya"}],
  center: [35.562, 32.689], zoom: 13.2, start: 0.1, mapAt: [35.5622, 32.6895],
  labelAt: [35.5622, 32.6835], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: [], sites: SITES,
  names: NAMES, nameMore: ["Five sites have been proposed in print, and each has its own entry here: Tell esh-Shihab (N. Naʾaman 1977), Tel ʿUbeidiya (J. Garstang 1931; Y. Aharoni 1957), Tel Yinʿam (A. Saarisalo 1927), Tel Naʿama (H. Clauss 1907; W. F. Albright 1926) and Tell Yaʿamun (Z. Kafafi 2005).", "M. Görg suggested to S. Wimmer that the village of en-Nuʿeme, just east of Derʿa, might also deserve consideration (S. Wimmer, paper to the 3rd ICAANE, n. 19). It is not marked on the map."], nameAlt: "",
  namesLine: "Tel ʿUbeidiya · Yenoam? · Yanoam?"
});
})();
