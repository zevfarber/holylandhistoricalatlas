// Tell esh-Shihab: one of five sites proposed for ancient Yenoam (Merneptah Stele). Added 29 Dec 2026 at Zev's request, by the
// disputed-identification rule: modern name first, "Yenoam?" second, every candidate its own entry, linked to the others.
// Siblings: tel-ubeidiya, tel-yinam, tel-naama, tell-yaamun. Shared wording (stele quotes, list of proposals) repeats in all five files.
// Periods between the Late Bronze Age and modern times are left out, not marked empty.
(function(){

const STOPS = [
  {"name": "A candidate for Yenoam", "from": -1500, "to": -1150, "ruler": "Canaanite towns under Egyptian rule", "tint": "#d9c08c", "note": "A promontory over the upper Yarmuk, on the road to Damascus, and one of the places proposed for Yenoam. Egyptian texts name Yenoam from Thutmose III in the 15th century BCE to Merneptah in the late 13th; the best known is his stele, where it stands beside Ashkelon, Gezer and Israel. Nadav Naʾaman argues for this site; Yohanan Aharoni looked west of the Jordan, at Tel ʿUbeidiya."},
  {"name": "Syrian town", "from": 1946, "to": 2026, "ruler": "Syria", "tint": "#c8b9a8", "note": "Tell Shihab is a town in Syria's Daraa Governorate, on the border with Jordan; the 2004 census counted 9,430 people."}
];
const PERIOD_ANCHORS = [
  {"site": "tell", "status": "draft", "contested": true, "shows": "Biryawaza of Damascus complains that a rival turned Yenoam against him and took chariots from ʿAshtartu, a town of the Bashan. Naʾaman reads this as a sign that Yenoam lay east of the Jordan.", "claim": "Nadav Naʾaman (1977) places Yenoam at Tell esh-Shihab. His reasons: the Amarna letter sets it among towns of the Bashan; a stele of Seti I was found here; Seti's relief at Karnak shows Yenoam surrounded by a river; and the mound has Bronze Age pottery but none of the Iron Age, when Yenoam drops out of the record.", "quote": "Biridašwa saw this deed and incited the town of Yanʾuam against me. He shut the city gate behind me and captured the chariots from the town of ʿAštartu.", "transNote": "English of J. Lauinger and T. Yoder", "where": "Amarna letter EA 197, Biryawaza of Damascus to Pharaoh, 14th century BCE (Oracc, aemw/amarna P270928, CC BY-SA 3.0).", "also": [{"quote": "Askhelon is carried off and Gezer is seized, Yenoam is made as (though it) never existed", "transNote": "English of M. Raafat Abbas", "where": "Merneptah Stele, c. 1208 BCE, as translated in M. Raafat Abbas, ENiM 13 (2020), p. 134 (spelling as printed)."}, {"quote": "a stela of Sety I was found in this site, showing that it is one of the sites conquered by Sety I", "where": "M. Raafat Abbas, ENiM 13 (2020), p. 134, n. 9, summing up Naʾaman's case."}], "more": ["Anson Rainey looks to the same region: he puts Yenoam broadly in the Bashan or Hauran, east of the Jordan, and refers to Naʾaman (‘Israel in Merenptah's Inscription and Reliefs’, IEJ 51, 2001, pp. 57–75).", "Israel Knohl follows Naʾaman: he places Yenoam in northern Transjordan, and holds that Merneptah's battle with Israel was fought near it (‘Pharaoh's War with the Israelites’, Azure 41, 2010).", "Rainey places the Israel of the Merneptah Stele east of the Jordan too: ‘a people (not a country or nation) probably located in Transjordan’ (‘Inside, Outside’, BAR 34:6, 2008, p. 45).", "N. Naʾaman, ‘Yenoʿam’, Tel Aviv 4 (1977), pp. 168–177, at pp. 168–169.", "The stele of Seti I was noticed in 1901, built into the wall of a house in the village (G. A. Smith, PEFQS 1901, pp. 344–349). S. Wimmer thinks that a stele of Ramesses II, found at nearby at-Turra, may also come from here, and that this adds weight to the site as Yenoam (3rd ICAANE paper, pp. 5–6).", "Five sites have been proposed in print, and each has its own entry here: Tell esh-Shihab (N. Naʾaman 1977), Tel ʿUbeidiya (J. Garstang 1931; Y. Aharoni 1957), Tel Yinʿam (A. Saarisalo 1927), Tel Naʿama (H. Clauss 1907; W. F. Albright 1926) and Tell Yaʿamun (Z. Kafafi 2005).", "M. Görg suggested to S. Wimmer that the village of en-Nuʿeme, just east of Derʿa, might also deserve consideration (S. Wimmer, paper to the 3rd ICAANE, n. 19). It is not marked on the map."], "alt": "Y. Aharoni (The Land of the Bible) held that Yenoam was Tel ʿUbeidiya, in the Jordan Valley. The stele shows that Seti I was active here, but does not itself name the place Yenoam."},
  null
];
const SITES = [
  {"id": "tell", "at": [35.977, 32.697], "side": "left", "phases": [{"from": -1500, "to": -1150, "name": "Tell esh-Shihab — Yenoam?", "state": "active", "blurb": "A mound on a promontory between two wadis of the upper Yarmuk. Position approximate.", "known": "consensus", "basis": "See the card.", "see": [{"city": "tel-ubeidiya", "site": "tell", "label": "Tel ʿUbeidiya — Yenoam?"}, {"city": "tel-yinam", "site": "tell", "label": "Tel Yinʿam — Yenoam?"}, {"city": "tel-naama", "site": "tell", "label": "Tel Naʿama — Yenoam?"}, {"city": "tell-yaamun", "site": "tell", "label": "Tell Yaʿamun — Yenoam?"}], "seeHead": "Other candidates for Yenoam"}, {"from": 1946, "to": 2027, "name": "Tell Shihab", "state": "active", "blurb": "The Syrian town on and around the mound. Position approximate.", "known": "general", "basis": "Syrian census, 2004."}]}
];
const CITY_NAMES = [
  {"from": -1500, "to": -1150, "name": "Tell esh-Shihab — Yenoam?"},
  {"from": 1946, "to": 2027, "name": "Tell esh-Shihab"}
];
const NAMES = [
  {"form": "ynwꜥmꜣ", "lang": "Egyptian", "when": "15th to 13th century BCE", "anchor": "H. Gauthier, Dictionnaire des noms géographiques I (1925), p. 169."},
  {"form": "Yanʾuam (also read Yanuamma)", "lang": "Akkadian, in cuneiform", "when": "14th century BCE", "anchor": "Amarna letter EA 197 (Oracc P270928)."},
  {"form": "تل شهاب Tell Shihāb", "lang": "Arabic", "when": "Today", "anchor": "The Syrian town (general knowledge)."}
];

ATLAS.addCity({
  id: "tell-shihab", name: "Tell esh-Shihab", title: "Tell esh-Shihab — Yenoam? (contested)",
  tri: [{"t": "תל שהאב", "lang": "he"}, {"t": "تل شهاب", "lang": "ar"}, {"t": "Tell esh-Shihab"}],
  center: [35.977, 32.697], zoom: 13.2, start: 0.1, mapAt: [35.977, 32.697],
  labelAt: [35.977, 32.691], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: [], sites: SITES,
  names: NAMES, nameMore: ["Five sites have been proposed in print, and each has its own entry here: Tell esh-Shihab (N. Naʾaman 1977), Tel ʿUbeidiya (J. Garstang 1931; Y. Aharoni 1957), Tel Yinʿam (A. Saarisalo 1927), Tel Naʿama (H. Clauss 1907; W. F. Albright 1926) and Tell Yaʿamun (Z. Kafafi 2005).", "M. Görg suggested to S. Wimmer that the village of en-Nuʿeme, just east of Derʿa, might also deserve consideration (S. Wimmer, paper to the 3rd ICAANE, n. 19). It is not marked on the map."], nameAlt: "",
  namesLine: "Tell esh-Shihab · Yenoam? · Yanoam?"
});
})();
