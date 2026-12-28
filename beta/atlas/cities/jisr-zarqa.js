// Jisr az-Zarqa: the Arab village on the coast at the mouth of the Zarqa river (also called the Crocodile River), settled in the 1920s by the
// Ghawarna of the Kabara marshes when the marshes were drained, and one of the few coastal Arab villages not emptied in 1948.
// Started 21 Dec 2026 (first lean pass, city pipeline; Zev's request, 16 Dec). Hard items in brief jisr-zarqa: the move
// from the marshes, c. 1924 (removal, bare frame; Bentley, Jerusalem Quarterly 88, citing Forman and Kedar 2003, to read),
// 1948 (bare frame), the Caesarea earth wall. Routine items in jisr-zarqa-routine (HELD). Position: OpenStreetMap; the
// marsh position approximate. PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"People of the marshes", from:1800, to:1924, ruler:"The Ottoman Empire, then British rule", tint:"#cdb8a2", note:"The Ghawarna, buffalo herders and reed-mat makers, live by the Kabara marshes of the Zarqa river, south of the Carmel (to anchor). When they came here is still being researched."},
  {name:"c. 1924", from:1924, to:1925, exact:true, ruler:"British Mandate", tint:"#d6c2a0", note:"The Palestine Jewish Colonisation Association, holding a government concession, drains the Kabara marshes. The Ghawarna who lived there, about 79 families, say through their lawyer and elders that the land has been theirs for 150 years and reject the deal; the PJCA writes that their claimed rights are far from established. Under threat of expropriation they settle after the summer of 1924, for cash, drainage work and about 2,500 dunams on the coast, the core of Jisr az-Zarqa (the figures differ by source). No court ruled against them: the court case of 1928–31 concerned their Caesarea neighbours."},
  {name:"British", from:1925, to:1948, ruler:"British Mandate (Haifa district)", tint:"#d8b4b4", note:"The village of Jisr az-Zarqa, ‘the bridge over the Zarqa’, grows on the coast by the river mouth (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"Contested, then Israel", tint:"#d6c2a0", note:"In 1948 most Arab villages of this coast, among them Tantura and Kabara, are emptied of their people, while Jisr az-Zarqa and al-Fureidis remain (to anchor). Why these two stayed, and what happened to their neighbours, is contested; each side's account is being gathered, and nothing more is shown until each side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Jisr az-Zarqa is today the only Arab locality on Israel's Mediterranean coast (to anchor). It becomes a local council (year to anchor); in the early 2000s the Caesarea Development Corporation builds an earth bank about a kilometre long between the village and Caesarea. Villagers told Ynet in 2003 it was built because they are Arabs; the corporation declined to comment, and by the council's account it had cited noise. Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[2] = {"site": "marsh", "status": "draft", shows:"The British report of 1930 records the concession to drain the Kabara swamp and measures the land: 5,170 dunams.", "claim": "A British government report of 1930 says the Palestine Jewish Colonisation Association received a concession in 1921 to drain the Kabara swamp, and that by 1930 the drained land was under crops; it does not mention the people who had lived by the marsh.", "quote": "In 1921 the Association obtained a concession for the manufacture of salt at Athlit, for the drainage of the Kabbara swamp and for the development of the Caesarea sanddunes.", "where": "Sir John Hope Simpson, Palestine: Report on Immigration, Land Settlement and Development, Cmd. 3686 (London, 1930), ch. V, ‘The Kabbara concession’ (scan: content.ecf.org.il M00925).", "also": [{"claim": "The same report gives the size of the concession.", "quote": "The total extent of land included in the Kabbara concession was 5,170 dunams, and in addition the P.I.C.A. already owned 2,300 dunams adjoining.", "where": "Hope Simpson report, ch. V."}]};

PERIOD_ANCHORS[1] = {"site": "village", "status": "draft", shows:"The company's official writes that the Bedouin will accept ‘the accomplished fact’. The Arab families' lawyer answers that the land has been their living for 150 years.", "claim": "Each side's own words in 1922–23, as quoted by Forman and Kedar from the Israel State Archives: the PJCA's official Franck, writing to the Chief Secretary, and the Ghawarna's lawyer Wadiʿ al-Bustani, writing to the High Commissioner. Six local Arab representatives also wrote on 24 Feb 1923 that the concession agreement was 'indefinite, incomplete and inoperative'.", "quote": "The Bedouins will not fail to bow before the accomplished fact . . . Fully aware that their pretended rights are far from being firmly established, they would fear to allow the possibility of being compensated to escape from them and would ask immediately to come to an agreement with the Government with regards to their claims.", "where": "Franck (PJCA) to Chief Secretary Clayton, 13 May 1923, ISA (2) 6-mem/180, quoted in G. Forman and A. Kedar, Theoretical Inquiries in Law 4.2 (2003), p. 525.", "also": [{"quote": "The lands included in the area of the concession have been their lands for residential and livelihood purposes for the last 150 years after their fathers and ancestors.", "where": "Wadiʿ al-Bustani to the High Commissioner, 31 May 1922 (Arabic in IPS, Documents of the Palestinian National Movement, 1984), quoted in Forman and Kedar (2003), p. 508 n. 48."}], "more": ["Terms (Forman and Kedar p. 528 and n. 124): cash, drainage jobs and free title to about 2,500 dunams; other records give 3,500 (1925), 2,614 (Tyler) or 950 dunams (1947), and Village Statistics 1945 lists 2,531 dunams in Arab ownership. The 13 families of ʿArab Kabbara took a 99-year lease of 416 dunams in May 1925.", "Forman and Kedar (p. 536): 'eviction was never carried out. Some residents made deals with the Mandate authorities or the PJCA and vacated their lands.'"]};
PERIOD_ANCHORS[4] = {"site": "village", "status": "draft", shows:"A resident says how the earth bank looks from Jisr: ‘they don't want to see us, because we are Arabs’.", "claim": "Residents of Jisr az-Zarqa, speaking to Ynet in May 2003 about the earth bank the Caesarea Development Corporation had begun to build; the corporation's spokeswoman declined to comment. Start date given variously as 2001, November 2002 or spring 2003.", "quote": "כאילו הם נמצאים במדינה אחת, ואנחנו במדינה אחרת. פשוט מאד: הם לא רוצים לראות אותנו, בגלל שאנחנו ערבים", "rtl": true, "trans": "As if they are in one country and we are in another. Very simple: they don't want to see us, because we are Arabs", "transNote": "AI translation (Grok)", "where": "Fawzi Abu Toameh, ‘Caesarea separated from Jisr’, Ynet, 25 May 2003 (ynet.co.il L-2633818).", "more": ["By Ynet's account of the letters between the council and the corporation, the corporation cited noise from the village (muezzins, music, parties, gunfire, fireworks); the council said that issue had already been settled with the corporation."]};

const SITES = [
  {id:"village", at:[34.91137, 32.53775], side:"left", phases:[
    ...perPeriod(1924, 2027, {name:"Jisr az-Zarqa", state:"active", blurb:"The village on the coast by the mouth of the Zarqa. Position: OpenStreetMap.", known:"consensus", basis:"Mandate records and general knowledge (to cite)."})
  ]},
  {id:"marsh", at:[34.955, 32.525], side:"right", phases:[
    ...perPeriod(1800, 1924, {name:"Kabara marshes (Ghawarna)", state:"active", blurb:"The marshes of the Zarqa where the Ghawarna lived. Position very approximate.", known:"consensus", basis:"Forman and Kedar, Theoretical Inquiries in Law 4.2 (2003), pp. 506–508."}),
    ...perPeriod(1924, 2027, {name:"Kabara (drained marsh)", state:"ruin", blurb:"Drained in the 1920s. Position very approximate.", known:"consensus", basis:"To cite."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1924, name:"Kabara marshes"},
  {from:1924, to:2027, name:"Jisr az-Zarqa"}
];

const EXTENTS = [];

const NAMES = [
  {form:"جسر الزرقاء Jisr az-Zarqāʾ", lang:"Arabic", when:"From the 1920s", anchor:"‘The bridge over the Zarqa’, the blue river (to cite)."},
  {form:"ג'סר א-זרקא Jisr a-Zarqa", lang:"Hebrew", when:"Today", anchor:"General knowledge."},
  {form:"נחל תנינים Naḥal Tanninim", lang:"Hebrew", when:"Today (the river)", anchor:"The Crocodile river (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "jisr-zarqa", name: "Jisr az-Zarqa", title: "Jisr az-Zarqa through time",
  tri: [{t:"ג'סר א-זרקא", lang:"he"}, {t:"جسر الزرقاء", lang:"ar"}, {t:"Jisr az-Zarqa"}],
  center: [34.9300, 32.5320], zoom: 13.0, start: 0.1, mapAt: [34.91137, 32.53775],
  labelAt: [34.9080, 32.5430], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kabara · Jisr az-Zarqa"
});
})();
