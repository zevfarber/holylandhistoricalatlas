// Psagot, on Jabal al-Ṭawīl (Har Tawil) above al-Bireh and Ramallah: an Israeli settlement founded in 1981,
// with a winery; the hill's land is claimed by people of al-Bireh. The land dispute is given in each side's own words once anchored.
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Jabal al-Ṭawīl", from:1517, to:1967, ruler:"The Ottoman Empire, the British Mandate, then Jordan (from 1948)", tint:"#cdb8a2", note:"A hill east of al-Bireh, with fields and olive groves of the town (to anchor)."},
  {name:"Israeli military rule", from:1967, to:1981, exactFrom:true, ruler:"Israel (military government)", tint:"#c9c0d8", note:"In June 1967 Israel takes the West Bank; the hill comes under Israeli military rule (to anchor). In 1976 the military government bans building on it, which al-Bireh reads as a first step to taking the land (CIA database, 1986); by 1981 the army holds an installation there (Jerusalem Post, 1981)."},
  {name:"Settlement", from:1981, to:2026, exactFrom:true, ruler:"Israel (Civil Administration); Area C from 1995", tint:"#c9c0d8", note:"In 1981 Israel's settlement bodies decide to settle the hill, and the Binyamin Regional Council moves its offices here (Jordan's letter to the UN, 1981; a Palestinian institute, 2007). The Binyamin Regional Council tells of a petition by Arab families claiming the land, which froze building for months and was then withdrawn; al-Bireh's people said in 1981 that the army post was a front for a settlement, and the town still says the land belongs to its owners (2026). The 1981 petitioners' own words are still to be found. Under the Oslo accords it lies in Area C, beside al-Bireh in Area A (to anchor). Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[1] = {"site": "hill", "status": "draft", "claim": "In 1976 Israel's military government bans building on Jabal al-Tawil and the land next to it; al-Bireh protests, reading it as a first step to taking the land.", "shows": "A US intelligence database's entry on the 1976 building ban, with al-Bireh's view of it.", "quote": "The municipality of Al Birah is protesting a military government order that prohibits building on 2,500 to 3,000 dunams of land in the Jabal al Tawil and Mutrabah areas. The municipality interprets the order as a first step in expropriation of the land.", "where": "CIA, ‘West Bank: A Data Base of Israeli Land Control and Acquisitions’ (August 1986), p. 12, entry ‘Al Birah’, 2 September 1976, classed ‘restriction’. The order itself: wording not seen. Wording read by the checker.", "also": [{"claim": "THE UN SPECIAL COMMITTEE, 1981.", "shows": "A UN committee's report, citing press reports, tying the 1981 settlement to the land closed since 1976.", "quote": "A new settlement called Matteh-Benyamin at Jebel Tawil, near El Bireh was established on an area of 5,000 dunams on which the Military Government had forbidden any construction since 1976.", "where": "UN Special Committee on Israeli Practices, A/36/579 (1981), para. 98. Wording read by the checker."}], "more": ["The Israeli military government's own wording of the 1976 order is still to be found.", "CIA 1986: https://archive.org/details/cia-readingroom-document-cia-rdp97r00694r000600330001-8"]};
PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "On 26 July 1981 Israel's joint government–Zionist settlement committee decides to settle Jabal al-Tawil between Ramallah and al-Bireh; Jordan reports it to the UN as a taking of Palestinian land, and al-Bireh's people protest.", "shows": "Jordan's report to the UN in August 1981 of the decision to settle the hill.", "quote": "On 26 July, the Israeli Government-Zionist Movement Joint Settlement Commission decided to establish a new settlement on Jabal al-Tawil between the cities of Ramallah and Al-Birah, to be called Mattey Benjamin.", "where": "Letter of Jordan's Permanent Representative to the UN, Hazem Nuseibeh, to the Secretary-General, 27 August 1981 (circulated 28 August), UN doc. A/36/460–S/14657, annex, p. 1, item 5. Original Arabic and English. Jordan's account, not a UN finding. Item 9 (annex p. 2) says the Binyamin council's offices moved to the hill from 6 July on lands that ‘belong to the Municipality of Jerusalem occupied in 1967’, meaning the pre-1967 Arab municipality.", "also": [{"claim": "THE SETTLERS' REGIONAL COUNCIL.", "shows": "The Binyamin Regional Council's own account of how Psagot began, in Hebrew.", "quote": "ראשיתו של היישוב בהעברת משרדי המועצה האזורית מטה בנימין מבית-אל אל ההר הקרח שנקרא \"ג'בל טוויל\". בראש ההר הוצבו כמה קרוואנים ששימשו למועצה האזורית, וסביבם הלך ונבנה היישוב. המשפחות המקימות היו חברות גרעין מישיבת כרם דיבנה ומשכונת בית וגן בירושלים. לאחר שעלו לישוב חמש המשפחות הראשונות, הוגשה עתירה לבג\"ץ על ידי משפחות ערביות שטענו לבעלות על הקרקע, ובג\"ץ הקפיא את המשך ההתיישבות במקום לחודשים. בסופו של דבר הוסרה העתירה, ומאותו רגע החלה תנופת פיתוח וקליטה ביישוב.", "rtl": true, "trans": "The settlement began with the move of the Mateh Binyamin Regional Council's offices from Beit El to the bare mountain called ‘Jabal Tawil’. A few caravans were set on the hilltop for the regional council, and the settlement grew up around them. The founding families were a group from the Kerem D'Yavneh yeshiva and from the Beit Vegan neighbourhood in Jerusalem. After the first five families moved in, Arab families who claimed ownership of the land petitioned the High Court, and the court froze further settlement at the site for months. In the end the petition was withdrawn, and from that moment the settlement grew and took in newcomers.", "transNote": "AI translation (Claude)", "where": "Binyamin Regional Council, ‘פסגות’ (web page, undated; headed Av 5741, July 1981). The ‘bare mountain’ is the council's description. Wording read by the checker."}, {"claim": "A PALESTINIAN RESEARCH INSTITUTE, 2007.", "shows": "The Applied Research Institute–Jerusalem's account of how the settlement began, in English.", "quote": "Pesagot colony was first established in 1981, when the Israeli Benjamin Regional Council moved its premises from Beit Eale to Bour Mountain, called Jabel Al‐Taweel.", "where": "ARIJ, ‘Jabal Al‐Taweel (Pesagot)’ (2007), p. 4 (spellings as printed). The same report says the local Palestinians petitioned Israel's High Court over the land (p. 5); the case number is not given, and its sentence on the outcome is unclear as printed."}, {"claim": "AL-BIREH'S PEOPLE, 1981, AS AN ISRAELI PAPER REPORTED THEM.", "shows": "A Jerusalem Post report of June 1981 giving al-Bireh's residents' view and the army's.", "quote": "Arabs in Al-Birah contend that the military installation is at best a front for what will eventually become another settlement.", "where": "David Richardson, Jerusalem Post, 12 June 1981, p. 2, as reproduced in JPRS 78381 (25 June 1981), p. 28. In the same report ‘Military sources insist that the land and the installations on it are all controlled by the army.’ Reported speech; the 1981 petitioners' own words are not yet found. Wording read by the checker."}, {"claim": "AL-BIREH MUNICIPALITY, 2026.", "shows": "The town's own statement on the hill, in Arabic, made in 2026 about a later military order.", "quote": "وشددت بلدية البيرة على أن جبل الطويل جزء أصيل لا يتجزأ من جغرافية مدينة البيرة وامتدادها الطبيعي والتاريخي، وأن أراضيه ملك لأصحابها، وحقوقهم فيها ثابتة لا تسقط بمرور الزمن أو بالإجراءات المفروضة على الأرض.", "rtl": true, "trans": "Al-Bireh Municipality stressed that Jabal al-Tawil is an integral and inseparable part of the geography of the city of al-Bireh and its natural and historical extension, and that its lands belong to their owners, whose rights in them are fixed and do not lapse with time or through the measures imposed on the ground.", "transNote": "Arabic read by AI from the web page and translated by AI (Claude); not yet checked by a native reader.", "where": "Statement of al-Bireh Municipality, as published by Wattan, 26 August 2026, on a military order delivered on 25 August 2026 (a later order, not the 1981 founding). Wording read by the checker."}], "more": ["Still to be found in their own words: the 1981 petitioners and the High Court's record of their case (number not found); the military orders or state-land declarations for the hill. The committee decisions of 26 July and 6 December 1981 are quoted in the leaked 2004 Spiegel report (Peace Now copy, PDF p. 165): unverified, not quoted here until an official copy is seen. Areas given differ: CIA 1986, 2,500–3,000 dunams (1976 restriction); UN Special Committee 1981, 5,000; ARIJ, 780 (Pesagot).", "UN A/36/460: https://documents.un.org/api/symbol/access?s=A/36/460&l=en&t=pdf", "Binyamin Regional Council: https://www.binyamin.org.il/585/", "JPRS 78381: https://archive.org/details/jprs-report_jprs-78381", "Wattan, 26 Aug 2026: https://www.wattan.net/ar/print/495003.html", "UN A/36/579 (1981), paras 98, 183, 386: https://www.un.org/unispal/en/document/auto-insert-186340"]};

const SITES = [
  {id:"town", at:[35.2241, 31.8987], side:"right", phases:[
    ...perPeriod(1981, 2027, {name:"Psagot", state:"active", blurb:"The settlement. Position: OpenStreetMap way 444788978.", known:"general", basis:"General knowledge."})
  ]},
  {id:"hill", at:[35.2241, 31.8987], side:"left", phases:[
    ...perPeriod(1517, 1981, {name:"Jabal al-Ṭawīl", state:"active", blurb:"The hill above al-Bireh. Position: OpenStreetMap way 444788978.", known:"consensus", basis:"Ottoman, Mandate and Jordanian records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:1981, name:"Jabal al-Ṭawīl"},
  {from:1981, to:2027, name:"Psagot"}
];

const EXTENTS = [];

const NAMES = [
  {form:"פסגות Psagot", lang:"Hebrew", when:"1981 to today", anchor:"To cite."},
  {form:"جبل الطويل Jabal al-Ṭawīl", lang:"Arabic", when:"The hill's name", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "pesagot", name: "Psagot", title: "Psagot through time",
  tri: [{t:"פסגות", lang:"he"}, {t:"بسغوت", lang:"ar"}, {t:"Psagot"}],
  center: [35.2241, 31.8987], zoom: 14, start: 0.5,
  labelAt: [35.2241, 31.9010], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Psagot · Jabal al-Ṭawīl · פסגות · جبل الطويل"
});
})();
