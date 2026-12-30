// Saʿsaʿ / Sasa: Upper Galilee village; Ottoman village; Mandate village (Safad district); the Palmach raid of February 1948
// (own event stop, live with both sides since 30 Dec 2026) and the capture in Operation Hiram, October 1948 (own exact
// stop, bare frame: dynamite); Kibbutz Sasa from 1949.
// Started 28 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village high in Upper Galilee, near Jabal al-Jarmaq (Mount Meron), in the district of Safad (Ottoman register and 19th-century travellers, to anchor)."},
  {name:"British", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate (Safad district)", tint:"#d8b4b4", note:"A village of the Safad district on the road from Safad to the Lebanese border: about 1,130 people in 1945 (Village Statistics)."},
  {name:"February 1948 raid", from:1948, to:1949, exact:true, event:true, ruler:"War, at the end of the British Mandate", tint:"#d8a898", note:"On the night of 14–15 February 1948 a Palmach company raids Saʿsaʿ and blows up houses. The Jaffa paper al-Difāʿ reports eleven Arabs killed, five of them children, three houses destroyed and eleven badly damaged; the Palmach veterans' later account counts about 60 Arabs killed and ten buildings destroyed, and gives the aim as blowing up 20 houses and striking as many fighters as possible. The Palmach's report of the time and Yigal Allon's order are still being looked for."},
  {name:"October 1948", from:1948, to:1949, exact:true, ruler:"War; the State of Israel", tint:"#d6c2a0", note:"At the end of October 1948, in Operation Hiram, Israeli forces take Saʿsaʿ, after which its people are no longer there. Accounts of why they left differ; nothing more is shown until each side is anchored in its own words."},
  {name:"Kibbutz Sasa", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Kibbutz Sasa is founded on the village's land in 1949 (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "village", "status": "draft", "claim": "In 1945 Saʿsaʿ has about 1,130 Arab inhabitants and 14,796 dunams of land.", shows:"The Mandate government's own village survey of 1945, compiled by its Department of Statistics: rounded estimates of people and land, village by village.", "quote": "Sa'sa'  1,130  [blank]  1,130  12,822  [blank]  1,974  14,796", "where": "Government of Palestine, Village Statistics 1945, Safad Sub-District, Table I (population: Arabs, Jews, total; land in dunams: Arab, Jewish, public, total; the Jewish columns are blank), as reprinted in S. Hadawi, Village Statistics 1945 (PLO Research Center, 1970), p. 71. The original 1945 edition, p. 11, row 75: 1,130 Muslims."};
PERIOD_ANCHORS[2] = {"site": "village", "status": "draft", "contested": true, shows:"Each side in its own words: the Jaffa Arab daily al-Difāʿ the next day, and the Palmach veterans' association's later account of the raid. They differ on the dead (eleven, five of them children, against about 60) and the houses destroyed. The Palmach's own report of 1948 and Allon's order have not been found.", "claim": "On the night of 14–15 February 1948 a Palmach force raids Saʿsaʿ and blows up houses; how many died is told differently.", "quote": "وهاجمت جماعة كبيرة من اليهود في الساعات الباكرة من صباح أمس قرية سعسع ووضعت المتفجرات فيها ولما انفجرت أصيب أحد عشر عربياً بجراح مميتة بينهم خمسة أطفال وأصيب ثلاثة آخرون بجراح ، كما دمر تماما ثلاثة منازل وأصيب ١١ منزلا آخر بأضرار جسيمة .", "rtl": true, "trans": "A large group of Jews attacked the village of Saʿsaʿ in the early hours of yesterday morning and placed explosives in it. When they exploded, eleven Arabs were fatally wounded, among them five children, and three others were wounded; three houses were completely destroyed and another 11 houses badly damaged.", "transNote": "AI translation (Claude)", "where": "al-Difāʿ (Jaffa), 16 February 1948, no. 3884, front page, report from Safad under the heading ‘A treacherous terrorist crime in the village of Saʿsaʿ’ (British Library, Endangered Archives Programme, EAP119/1/21/237). Arabic read by AI from the scan and a clearer copy of the same page, translated by AI; not yet checked by a native reader. The report adds: ‘no fire was opened during the explosions’.", "also": [{"claim": "THE PALMACH VETERANS' ACCOUNT (LATER).", "quote": "מטרת הפעולה הייתה לפוצץ 20 בתים ולפגוע במספר לוחמים רב ככל האפשר, מתוך אמונה שהצלחת הפעולה תאלץ את הערבים לרתק כוחות לשמירה על הכפרים.", "rtl": true, "trans": "The aim of the operation was to blow up 20 houses and to strike as many fighters as possible, in the belief that the success of the operation would force the Arabs to tie down forces to guarding the villages.", "transNote": "AI translation (Claude)", "where": "Dor HaPalmach association, ‘The raid on Saʿsaʿ’, palmach.org.il history database, item 5641 (web page, not the 1948 report). Item 5780 gives the results: ‘10 buildings were completely destroyed, another 6 were seriously damaged and 4 were slightly damaged. About 60 Arabs were killed, and the operation sowed great fear in the hearts of the inhabitants of the villages.’ Item 5641 counts about 1,500 inhabitants, about 300 of them armed, and about 100 men of the Arab Liberation Army in the village."}], "more": ["Dates: the Palmach account and al-Difāʿ give the night of 14–15 February; Benny Morris (2004) gives 15–16 February (via Wikipedia; not read here).", "Still missing: the Palmach report of 1948 and Allon's order (cited by Ilan Pappé, 2006, p. 77, and Walid Khalidi, All That Remains, 1992, p. 496); Filasṭīn of 15–17 February 1948; villagers' own accounts of the raid."]};
const SITES = [
  {id:"village", at:[35.3950, 33.0269], side:"left", phases:[
    ...perPeriod(1500, 1948, {name:"Saʿsaʿ", state:"active", blurb:"The village. Position approximate, at Kibbutz Sasa (OpenStreetMap relation 21252010).", known:"consensus", basis:"Village Statistics 1945 (Mandate records)."}),
    ...perPeriod(1948, 1949, {name:"Saʿsaʿ", state:"active", blurb:"The village in 1948. Position approximate.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"Kibbutz Sasa", state:"active", blurb:"Kibbutz founded 1949 on the village's land. Position: OpenStreetMap relation 21252010.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:1949, name:"Saʿsaʿ"},
  {from:1949, to:2027, name:"Sasa"}
];

const EXTENTS = [];

const NAMES = [
  {form:"سعسع Saʿsaʿ", lang:"Arabic", when:"Ottoman to 1948", anchor:"To cite."},
  {form:"סאסא Sasa", lang:"Hebrew", when:"1949 to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "sasa", name: "Saʿsaʿ / Sasa", title: "Saʿsaʿ and Sasa through time",
  tri: [{t:"סאסא", lang:"he"}, {t:"سعسع", lang:"ar"}, {t:"Saʿsaʿ"}],
  center: [35.395, 33.027], zoom: 14, start: 0.5,
  labelAt: [35.3950, 33.0300], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Saʿsaʿ · Sasa · סאסא · سعسع"
});
})();
