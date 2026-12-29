// Tel Yinʿam: one of five sites proposed for ancient Yenoam (Merneptah Stele). Added 29 Dec 2026 at Zev's request, by the
// disputed-identification rule: modern name first, "Yenoam?" second, every candidate its own entry, linked to the others.
// Siblings: tell-shihab, tel-ubeidiya, tel-naama, tell-yaamun. Shared wording (stele quotes, list of proposals) repeats in all five files.
// Periods between the Late Bronze Age and modern times are left out, not marked empty.
(function(){

const STOPS = [
  {"name": "A candidate for Yenoam", "from": -1500, "to": -1150, "ruler": "Canaanite towns under Egyptian rule", "tint": "#d9c08c", "note": "A mound in the Yavneʾel Valley, south-west of the Sea of Galilee, and one of the places proposed for Yenoam. Egyptian texts name Yenoam from Thutmose III in the 15th century BCE to Merneptah in the late 13th; the best known is his stele, where it stands beside Ashkelon, Gezer and Israel. Aapeli Saarisalo proposed this site, then known as Tell en-Naʿam."},
  {"name": "Mound today", "from": 1949, "to": 2026, "ruler": "Israel", "tint": "#c8b9a8", "note": "The mound lies at the edge of Yavneʾel. Harold Liebowitz dug here in the 1970s and 1980s."}
];
const PERIOD_ANCHORS = [
  {"site": "tell", "status": "draft", "contested": true, "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Merneptah_Stele_2022_03.jpg?width=960", "find": true, "caption": "The Merneptah Stele (about 1208 BCE), Egyptian Museum, Cairo. It names Yenoam after Ashkelon and Gezer, just before Israel.", "credit": "Onceinawhile, CC BY-SA 4.0, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:Merneptah_Stele_2022_03.jpg"}, "shows": "Merneptah boasts that Yenoam is as if it had never been, and names Israel next. The stele does not say where the town stood.", "claim": "Aapeli Saarisalo (1927) places Yenoam at this mound, then called Tell en-Naʿam; A. Alt, A. Jirku, M. Noth, A. Gardiner and W. Helck followed. Digs led by Harold Liebowitz found a town of the 14th–13th centuries BCE here. No inscription found at the site names it.", "quote": "Askhelon is carried off and Gezer is seized, Yenoam is made as (though it) never existed", "transNote": "English of M. Raafat Abbas", "where": "Merneptah Stele, c. 1208 BCE, as translated in M. Raafat Abbas, ENiM 13 (2020), p. 134 (spelling as printed).", "also": [{"quote": "… die Oberste Armeedivision des Seth ›Mit starken Bögen‹ zur Siedlung Jeno'am", "trans": "… the chief army division of Seth, ‘With strong bows’, to the town of Yenoam", "transNote": "AI translation (Claude) of D. A. Werning's German", "where": "Stele of Seti I from Beth-Shean, year 1 (early 13th century BCE): D. A. Werning, TUAT N.F. 2 (2005), p. 226. The other two divisions go to Hammath and Beth-Shean."}], "more": ["A. Saarisalo, The Boundary between Issachar and Naphtali (1927), pp. 112–118; followers as listed by N. Naʾaman, Tel Aviv 4 (1977), p. 168.", "E. C. M. van den Brink, Hadashot Arkheologiyot 129 (2017): buildings of the Late Bronze Age II and the Iron Age were found on the mound (Liebowitz), and pottery of about the 16th–15th centuries BCE at its edge.", "The site is also proposed for biblical Jabneel (Joshua 19:33).", "Five sites have been proposed in print, and each has its own entry here: Tell esh-Shihab (N. Naʾaman 1977), Tel ʿUbeidiya (J. Garstang 1931; Y. Aharoni 1957), Tel Yinʿam (A. Saarisalo 1927), Tel Naʿama (H. Clauss 1907; W. F. Albright 1926) and Tell Yaʿamun (Z. Kafafi 2005).", "M. Görg suggested to S. Wimmer that the village of en-Nuʿeme, just east of Derʿa, might also deserve consideration (S. Wimmer, paper to the 3rd ICAANE, n. 19). It is not marked on the map."], "alt": "The modern Hebrew name Yinʿam echoes the proposal and is no evidence for it; the older Arabic name was Tell en-Naʿam. N. Naʾaman (1977) argues that Yenoam lay east of the Jordan."},
  null
];
const SITES = [
  {"id": "tell", "at": [35.5167, 32.7167], "side": "left", "phases": [{"from": -1500, "to": -1150, "name": "Tel Yinʿam — Yenoam?", "state": "active", "blurb": "A mound at the edge of today's Yavneʾel, with buildings of the Late Bronze Age. Position from OpenStreetMap, rounded.", "known": "consensus", "basis": "See the card.", "see": [{"city": "tell-shihab", "site": "tell", "label": "Tell esh-Shihab — Yenoam?"}, {"city": "tel-ubeidiya", "site": "tell", "label": "Tel ʿUbeidiya — Yenoam?"}, {"city": "tel-naama", "site": "tell", "label": "Tel Naʿama — Yenoam?"}, {"city": "tell-yaamun", "site": "tell", "label": "Tell Yaʿamun — Yenoam?"}], "seeHead": "Other candidates for Yenoam"}, {"from": 1949, "to": 2027, "name": "Tel Yinʿam", "state": "ruin", "blurb": "The excavated mound, at the edge of Yavneʾel.", "known": "general", "basis": "Hadashot Arkheologiyot 129 (2017)."}]}
];
const CITY_NAMES = [
  {"from": -1500, "to": -1150, "name": "Tel Yinʿam — Yenoam?"},
  {"from": 1949, "to": 2027, "name": "Tel Yinʿam"}
];
const NAMES = [
  {"form": "ynwꜥmꜣ", "lang": "Egyptian", "when": "15th to 13th century BCE", "anchor": "H. Gauthier, Dictionnaire des noms géographiques I (1925), p. 169."},
  {"form": "Yanʾuam (also read Yanuamma)", "lang": "Akkadian, in cuneiform", "when": "14th century BCE", "anchor": "Amarna letter EA 197 (Oracc P270928)."},
  {"form": "تل النعم Tell en-Naʿam", "lang": "Arabic", "when": "Before the modern Hebrew name", "anchor": "Saarisalo 1927, as cited by Naʾaman 1977 (Arabic spelling to check)."},
  {"form": "תל ינעם Tel Yinʿam", "lang": "Modern Hebrew", "when": "Today", "anchor": "General knowledge."}
];

ATLAS.addCity({
  id: "tel-yinam", name: "Tel Yinʿam", title: "Tel Yinʿam — Yenoam? (contested)",
  tri: [{"t": "תל ינעם", "lang": "he"}, {"t": "تل النعم", "lang": "ar"}, {"t": "Tel Yinʿam"}],
  center: [35.517, 32.717], zoom: 13.2, start: 0.1, mapAt: [35.5167, 32.7167],
  labelAt: [35.5167, 32.7107], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: [], sites: SITES,
  names: NAMES, nameMore: ["Five sites have been proposed in print, and each has its own entry here: Tell esh-Shihab (N. Naʾaman 1977), Tel ʿUbeidiya (J. Garstang 1931; Y. Aharoni 1957), Tel Yinʿam (A. Saarisalo 1927), Tel Naʿama (H. Clauss 1907; W. F. Albright 1926) and Tell Yaʿamun (Z. Kafafi 2005).", "M. Görg suggested to S. Wimmer that the village of en-Nuʿeme, just east of Derʿa, might also deserve consideration (S. Wimmer, paper to the 3rd ICAANE, n. 19). It is not marked on the map."], nameAlt: "",
  namesLine: "Tel Yinʿam · Yenoam? · Yanoam?"
});
})();
