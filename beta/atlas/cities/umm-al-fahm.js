// Umm al-Fahm: Arab town in Wadi ʿAra, on the hills above the Jezreel valley. An Ottoman village; in 1948 people of
// nearby al-Lajjūn and other villages emptied in the war come here; handed to Israel under the armistice with Jordan
// (April 1949, area taken over in May 1949); a city from 1985; the al-Rawha land protests (1998) and October 2000.
// Started 24 Dec 2026 (first lean pass, city pipeline, round 2). Removal stop: "1948" (bare frame, al-Lajjun's people
// and others who came here). The 1949 handover is not a removal. PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the hills of Bilād al-Rūḥa above the Jezreel valley; its name is said to come from charcoal (faḥm) made from the oak woods around it (to anchor). Ottoman registers and 19th-century travellers record it (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Jenin district)", tint:"#d8b4b4", note:"A large village of the Jenin district with outlying hamlets on its lands; the 1945 count lists al-Lajjūn among them. In the revolt of 1936–39 some of its men join the rebel bands (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War; Iraqi, then Jordanian forces hold the area", tint:"#d6c2a0", note:"In 1948 the people of nearby al-Lajjūn and other villages of the area leave or are driven out, and many come to Umm al-Fahm. Accounts differ; each side's own words are being gathered."},
  {name:"Handed to Israel", from:1949, to:1950, exact:true, ruler:"Israel (under the armistice with Jordan)", tint:"#d6c2a0", note:"Under the armistice agreement of April 1949 between Israel and Jordan, Wadi ʿAra with Umm al-Fahm passes to Israel, and Israeli forces take it over in May 1949 (to anchor). Its people stay and become citizens under military rule (to anchor)."},
  {name:"Israel", from:1950, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Military rule ends in 1966 (to anchor); Umm al-Fahm becomes a city in 1985 (to anchor). In 1998 protests over the closing of al-Rawha lands, and in October 2000 deadly clashes with police, mark the town (to anchor). Today one of the largest Arab cities in Israel, with an art gallery (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "town", "status": "draft", shows:"The figures of 1945 count 5,490 Arabs in Umm al-Fahm together with eight hamlets, al-Lajjūn among them.", "claim": "The British Mandate's village list of 1945 counts 5,490 Arabs in Umm al-Fahm, its land of 77,242 dunams taking in hamlets around it, al-Lajjūn among them.", "quote": "Umm el Fahm (includes ‘Aqqada, ‘Ein Ibrahim, Khirbat el Buweishat, El Murtafi‘a, Lajjun, Mu‘awiya, Musheirifa and Musmus)  5,490  5,490  68,311  8,931  77,242", "where": "Government of Palestine, Village Statistics 1945, Jenin Sub-District, Table I (continued), p. 55 of the facsimile edited by Sami Hadawi (1970) (columns: Arabs, total population, Arab-owned land, public land, total dunams)."};
PERIOD_ANCHORS[3] = {"site": "town", "status": "draft", shows:"The armistice promises the people of the villages that change hands their homes, property and freedom.", "claim": "The armistice of 3 April 1949 moves the line so that villages of Wadi ʿAra pass to Israel's side, and promises their people that they may stay.", "quote": "shall be entitled to maintain, and shall be protected in, their full rights of residence, property and freedom", "where": "Israel–Hashemite Jordan General Armistice Agreement, 3 April 1949, Article VI, paragraph 6 (UN doc. S/1302/Rev.1; text at the Avalon Project, Yale Law School). The same paragraph lets those who leave take their movable property and receive ‘full compensation for the land which they have left’.", "more": ["The words of the people of Umm al-Fahm in 1949, and the date Israeli forces entered, are still being researched."]};

const SITES = [
  {id:"town", at:[35.1525, 32.5158], side:"right", phases:[
    ...perPeriod(1500, 1949, {name:"Umm al-Faḥm", state:"active", blurb:"The village on the hills above Wadi ʿAra. Position: OpenStreetMap (town centre).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Umm al-Fahm", state:"active", blurb:"Arab city in Israel. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]},
  {id:"lajjun", at:[35.1780, 32.5730], side:"left", phases:[
    ...perPeriod(1500, 1948, {name:"al-Lajjūn", state:"active", blurb:"Village by the old Roman camp of Legio, near Megiddo. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1948, 2027, {name:"al-Lajjūn (emptied 1948)", state:"ruin", blurb:"See the 1948 stop. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:2027, name:"Umm al-Fahm"}
];

const EXTENTS = [];

const NAMES = [
  {form:"أم الفحم Umm al-Faḥm", lang:"Arabic", when:"Ottoman period to today", anchor:"To cite."},
  {form:"אום אל-פחם Um al-Faḥm", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "umm-al-fahm", name: "Umm al-Fahm", title: "Umm al-Fahm through time",
  tri: [{t:"אום אל-פחם", lang:"he"}, {t:"أم الفحم", lang:"ar"}, {t:"Umm al-Fahm"}],
  center: [35.160, 32.540], zoom: 12.6, start: 0.5,
  labelAt: [35.1525, 32.5190], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Umm al-Fahm · أم الفحم · אום אל-פחם"
});
})();
