// Tel Naʿama: one of five sites proposed for ancient Yenoam (Merneptah Stele). Added 29 Dec 2026 at Zev's request, by the
// disputed-identification rule: modern name first, "Yenoam?" second, every candidate its own entry, linked to the others.
// Siblings: tell-shihab, tel-ubeidiya, tel-yinam, tell-yaamun. Shared wording (stele quotes, list of proposals) repeats in all five files.
// Periods between the Late Bronze Age and modern times are left out, not marked empty.
(function(){

const STOPS = [
  {"name": "A candidate for Yenoam", "from": -1500, "to": -1150, "ruler": "Canaanite towns under Egyptian rule", "tint": "#d9c08c", "note": "A mound in the Hula Valley, and one of the places proposed for Yenoam. Egyptian texts name Yenoam from Thutmose III in the 15th century BCE to Merneptah in the late 13th; the best known is his stele, where it stands beside Ashkelon, Gezer and Israel. H. Clauss proposed this site, and William F. Albright supported it."},
  {"name": "Arab village nearby", "from": 1880, "to": 1948, "exactTo": true, "ruler": "The Ottoman Empire, then the British Mandate (from 1917)", "tint": "#cdb8a2", "note": "The Arab village of al-Naʿima stands about a kilometre and a half north of the mound. The British survey of 1881 counted about 100 people (to anchor)."},
  {"name": "1948", "from": 1948, "to": 1949, "exact": true, "ruler": "British Mandate, then Israel", "tint": "#d6c2a0", "note": "The people of al-Naʿima leave in mid-May 1948, after the fall of Safed; an Israeli intelligence report, as cited by Walid Khalidi, gives 14 May. Each side's own account is still being gathered."},
  {"name": "Mound today", "from": 1949, "to": 2026, "exactFrom": true, "ruler": "Israel", "tint": "#c8b9a8", "note": "The mound stands among the fields of the Hula Valley."}
];
const PERIOD_ANCHORS = [
  {"site": "tell", "status": "draft", "contested": true, "photo": {"src": "https://commons.wikimedia.org/wiki/Special:FilePath/Merneptah_Stele_2022_03.jpg?width=960", "find": true, "caption": "The Merneptah Stele (about 1208 BCE), Egyptian Museum, Cairo. It names Yenoam after Ashkelon and Gezer, just before Israel.", "credit": "Onceinawhile, CC BY-SA 4.0, via Wikimedia Commons", "href": "https://commons.wikimedia.org/wiki/File:Merneptah_Stele_2022_03.jpg"}, "shows": "Merneptah lists Yenoam after Ashkelon and Gezer, so the names seem to run from south to north. That fits a northern town, but does not point to one mound.", "claim": "H. Clauss (1907) placed Yenoam at Tell en-Naʿameh in the Hula Valley, and William F. Albright argued for it in the 1920s. It was the earliest of the proposals shown here.", "quote": "Askhelon is carried off and Gezer is seized, Yenoam is made as (though it) never existed", "transNote": "English of M. Raafat Abbas", "where": "Merneptah Stele, c. 1208 BCE, as translated in M. Raafat Abbas, ENiM 13 (2020), p. 134 (spelling as printed).", "also": [{"quote": "… die Oberste Armeedivision des Seth ›Mit starken Bögen‹ zur Siedlung Jeno'am", "trans": "… the chief army division of Seth, ‘With strong bows’, to the town of Yenoam", "transNote": "AI translation (Claude) of D. A. Werning's German", "where": "Stele of Seti I from Beth-Shean, year 1 (early 13th century BCE): D. A. Werning, TUAT N.F. 2 (2005), p. 226. The other two divisions go to Hammath and Beth-Shean."}], "more": ["H. Clauss, ZDPV 30 (1907), pp. 34 f.; W. F. Albright, AASOR 6 (1926), pp. 18–24; as cited by N. Naʾaman, Tel Aviv 4 (1977), p. 168, and M. Raafat Abbas, ENiM 13 (2020), p. 134, n. 9.", "On the south-to-north order of the names: Abbas, ENiM 13 (2020), p. 136.", "Five sites have been proposed in print, and each has its own entry here: Tell esh-Shihab (N. Naʾaman 1977), Tel ʿUbeidiya (J. Garstang 1931; Y. Aharoni 1957), Tel Yinʿam (A. Saarisalo 1927), Tel Naʿama (H. Clauss 1907; W. F. Albright 1926) and Tell Yaʿamun (Z. Kafafi 2005).", "M. Görg suggested to S. Wimmer that the village of en-Nuʿeme, just east of Derʿa, might also deserve consideration (S. Wimmer, paper to the 3rd ICAANE, n. 19). It is not marked on the map."], "alt": "N. Naʾaman (1977) argues that Yenoam lay east of the Jordan; Y. Aharoni looked nearer Beth-Shean, at Tel ʿUbeidiya."},
  null,
  null,
  null
];
const SITES = [
  {"id": "tell", "at": [35.5946, 33.1753], "side": "right", "phases": [{"from": -1500, "to": -1150, "name": "Tel Naʿama — Yenoam?", "state": "active", "blurb": "A mound in the Hula Valley, called Tell en-Naʿameh in the older studies. Position from OpenStreetMap.", "known": "consensus", "basis": "See the card.", "see": [{"city": "tell-shihab", "site": "tell", "label": "Tell esh-Shihab — Yenoam?"}, {"city": "tel-ubeidiya", "site": "tell", "label": "Tel ʿUbeidiya — Yenoam?"}, {"city": "tel-yinam", "site": "tell", "label": "Tel Yinʿam — Yenoam?"}, {"city": "tell-yaamun", "site": "tell", "label": "Tell Yaʿamun — Yenoam?"}], "seeHead": "Other candidates for Yenoam"}, {"from": 1880, "to": 2027, "name": "Tel Naʿama (mound)", "state": "ruin", "blurb": "The mound in the Hula Valley.", "known": "general", "basis": "OpenStreetMap."}]},
  {"id": "village", "at": [35.595, 33.1881], "side": "right", "phases": [{"from": 1880, "to": 1948, "exactTo": true, "name": "al-Naʿima", "state": "active", "blurb": "The Arab village that shares the mound's name. Position approximate.", "known": "consensus", "basis": "Palestine Exploration Fund survey, 1881 (to cite)."}, {"from": 1948, "to": 2027, "exactFrom": true, "name": "al-Naʿima (emptied 1948)", "state": "ruin", "blurb": "The place of the village emptied in May 1948. Position approximate.", "known": "general", "basis": "W. Khalidi, All That Remains (1992); B. Morris (2004), village no. 19 (to check)."}]}
];
const CITY_NAMES = [
  {"from": -1500, "to": -1150, "name": "Tel Naʿama — Yenoam?"},
  {"from": 1880, "to": 2027, "name": "Tel Naʿama"}
];
const NAMES = [
  {"form": "ynwꜥmꜣ", "lang": "Egyptian", "when": "15th to 13th century BCE", "anchor": "H. Gauthier, Dictionnaire des noms géographiques I (1925), p. 169."},
  {"form": "Yanʾuam (also read Yanuamma)", "lang": "Akkadian, in cuneiform", "when": "14th century BCE", "anchor": "Amarna letter EA 197 (Oracc P270928)."},
  {"form": "الناعمة al-Nāʿima", "lang": "Arabic", "when": "The village, to 1948", "anchor": "To cite."},
  {"form": "תל נעמה Tel Naʿama", "lang": "Modern Hebrew", "when": "Today", "anchor": "General knowledge."}
];

ATLAS.addCity({
  id: "tel-naama", name: "Tel Naʿama", title: "Tel Naʿama — Yenoam? (contested)",
  tri: [{"t": "תל נעמה", "lang": "he"}, {"t": "تل الناعمة", "lang": "ar"}, {"t": "Tel Naʿama"}],
  center: [35.595, 33.181], zoom: 13.2, start: 0.1, mapAt: [35.5946, 33.1753],
  labelAt: [35.5946, 33.1693], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: [], sites: SITES,
  names: NAMES, nameMore: ["Five sites have been proposed in print, and each has its own entry here: Tell esh-Shihab (N. Naʾaman 1977), Tel ʿUbeidiya (J. Garstang 1931; Y. Aharoni 1957), Tel Yinʿam (A. Saarisalo 1927), Tel Naʿama (H. Clauss 1907; W. F. Albright 1926) and Tell Yaʿamun (Z. Kafafi 2005).", "M. Görg suggested to S. Wimmer that the village of en-Nuʿeme, just east of Derʿa, might also deserve consideration (S. Wimmer, paper to the 3rd ICAANE, n. 19). It is not marked on the map."], nameAlt: "",
  namesLine: "Tel Naʿama · Yenoam? · Yanoam?"
});
})();
