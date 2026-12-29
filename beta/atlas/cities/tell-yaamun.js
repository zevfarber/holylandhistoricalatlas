// Tell Yaʿamun: one of five sites proposed for ancient Yenoam (Merneptah Stele). Added 29 Dec 2026 at Zev's request, by the
// disputed-identification rule: modern name first, "Yenoam?" second, every candidate its own entry, linked to the others.
// Siblings: tell-shihab, tel-ubeidiya, tel-yinam, tel-naama. Shared wording (stele quotes, list of proposals) repeats in all five files.
// Periods between the Late Bronze Age and modern times are left out, not marked empty.
(function(){

const STOPS = [
  {"name": "A candidate for Yenoam", "from": -1500, "to": -1150, "ruler": "Canaanite towns under Egyptian rule", "tint": "#d9c08c", "note": "A mound south-east of Irbid in northern Jordan, and the most recent of the places proposed for Yenoam. Egyptian texts name Yenoam from Thutmose III in the 15th century BCE to Merneptah in the late 13th; the best known is his stele, where it stands beside Ashkelon, Gezer and Israel. Zeidan Kafafi proposed this site in 2005."},
  {"name": "Mound today", "from": 1946, "to": 2026, "ruler": "Jordan", "tint": "#c8b9a8", "note": "The mound stands in farmland south-west of al-Nuʿayma. Yarmouk University and the University of Arkansas dug here from 1999 to 2004."}
];
const PERIOD_ANCHORS = [
  {"site": "tell", "status": "draft", "contested": true, "shows": "Abdel-Naser Hindawi's study of the region reports Zeidan Kafafi's proposal and asks for more evidence from the ground. Kafafi's own article is still to be read.", "claim": "Zeidan Kafafi (2005) places Yenoam at Tell Yaʿamun. In a list of Seti I the name stands next to Beth-Shean, and this mound lies east of Beth-Shean and Pella. Excavators from Yarmouk University and the University of Arkansas found rooms, paved corridors and a courtyard of the Late Bronze Age.", "quote": "further research at Tell Ya’amoun may bring solid archaeological evidence to support his assumption that Tell Ya’amoun may be identified with Yeno’am", "where": "Abdel-Naser Hindawi, The Archaeology of the Northern Jordanian Plateau during the Iron Age (dissertation, University of Freiburg, 2006), p. 205, on Kafafi's article in Epigraphy and Ancient Writings, ed. O. al-Ghul (Irbid, 2005), pp. 53–68. Kafafi was one of the dissertation's two examiners.", "also": [{"quote": "Askhelon is carried off and Gezer is seized, Yenoam is made as (though it) never existed", "transNote": "English of M. Raafat Abbas", "where": "Merneptah Stele, c. 1208 BCE, as translated in M. Raafat Abbas, ENiM 13 (2020), p. 134 (spelling as printed)."}, {"quote": "… die Oberste Armeedivision des Seth ›Mit starken Bögen‹ zur Siedlung Jeno'am", "trans": "… the chief army division of Seth, ‘With strong bows’, to the town of Yenoam", "transNote": "AI translation (Claude) of D. A. Werning's German", "where": "Stele of Seti I from Beth-Shean, year 1 (early 13th century BCE): D. A. Werning, TUAT N.F. 2 (2005), p. 226. The other two divisions go to Hammath and Beth-Shean."}], "more": ["The Late Bronze Age rooms: J. C. Rose, Tell Yaʿamun 2002 Excavations (University of Arkansas).", "Nelson Glueck, who visited in 1939, saw no Late Bronze Age pottery on the surface; the later digs did find remains of the period.", "Five sites have been proposed in print, and each has its own entry here: Tell esh-Shihab (N. Naʾaman 1977), Tel ʿUbeidiya (J. Garstang 1931; Y. Aharoni 1957), Tel Yinʿam (A. Saarisalo 1927), Tel Naʿama (H. Clauss 1907; W. F. Albright 1926) and Tell Yaʿamun (Z. Kafafi 2005).", "M. Görg suggested to S. Wimmer that the village of en-Nuʿeme, just east of Derʿa, might also deserve consideration (S. Wimmer, paper to the 3rd ICAANE, n. 19). It is not marked on the map."], "alt": "Hindawi notes the rival proposals of Aharoni (Tel ʿUbeidiya) and Albright (Tel Naʿama), and that Seti I's stele at Tell esh-Shihab shows his interest in the region."},
  null
];
const SITES = [
  {"id": "tell", "at": [35.89, 32.401], "side": "left", "phases": [{"from": -1500, "to": -1150, "name": "Tell Yaʿamun — Yenoam?", "state": "active", "blurb": "A walled mound about 3 km south-west of al-Nuʿayma, south-east of Irbid. Position approximate.", "known": "consensus", "basis": "See the card.", "see": [{"city": "tell-shihab", "site": "tell", "label": "Tell esh-Shihab — Yenoam?"}, {"city": "tel-ubeidiya", "site": "tell", "label": "Tel ʿUbeidiya — Yenoam?"}, {"city": "tel-yinam", "site": "tell", "label": "Tel Yinʿam — Yenoam?"}, {"city": "tel-naama", "site": "tell", "label": "Tel Naʿama — Yenoam?"}], "seeHead": "Other candidates for Yenoam"}, {"from": 1946, "to": 2027, "name": "Tell Yaʿamun", "state": "ruin", "blurb": "The excavated mound. Position approximate.", "known": "general", "basis": "University of Arkansas excavation pages."}]}
];
const CITY_NAMES = [
  {"from": -1500, "to": -1150, "name": "Tell Yaʿamun — Yenoam?"},
  {"from": 1946, "to": 2027, "name": "Tell Yaʿamun"}
];
const NAMES = [
  {"form": "ynwꜥmꜣ", "lang": "Egyptian", "when": "15th to 13th century BCE", "anchor": "H. Gauthier, Dictionnaire des noms géographiques I (1925), p. 169."},
  {"form": "Yanʾuam (also read Yanuamma)", "lang": "Akkadian, in cuneiform", "when": "14th century BCE", "anchor": "Amarna letter EA 197 (Oracc P270928)."},
  {"form": "تل يعمون Tell Yaʿamūn", "lang": "Arabic", "when": "Today", "anchor": "The site's name in the excavation reports (Arabic spelling to check)."}
];

ATLAS.addCity({
  id: "tell-yaamun", name: "Tell Yaʿamun", title: "Tell Yaʿamun — Yenoam? (contested)",
  tri: [{"t": "תל יעמון", "lang": "he"}, {"t": "تل يعمون", "lang": "ar"}, {"t": "Tell Yaʿamun"}],
  center: [35.89, 32.401], zoom: 13.2, start: 0.1, mapAt: [35.89, 32.401],
  labelAt: [35.89, 32.395], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: [], sites: SITES,
  names: NAMES, nameMore: ["Five sites have been proposed in print, and each has its own entry here: Tell esh-Shihab (N. Naʾaman 1977), Tel ʿUbeidiya (J. Garstang 1931; Y. Aharoni 1957), Tel Yinʿam (A. Saarisalo 1927), Tel Naʿama (H. Clauss 1907; W. F. Albright 1926) and Tell Yaʿamun (Z. Kafafi 2005).", "M. Görg suggested to S. Wimmer that the village of en-Nuʿeme, just east of Derʿa, might also deserve consideration (S. Wimmer, paper to the 3rd ICAANE, n. 19). It is not marked on the map."], nameAlt: "",
  namesLine: "Tell Yaʿamun · Yenoam? · Yanoam?"
});
})();
