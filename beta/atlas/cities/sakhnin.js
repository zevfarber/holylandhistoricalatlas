// Sakhnin: Arab town in the Lower Galilee (Bayt Netofa valley edge). Sikhnin of rabbinic texts (Roman/Byzantine Jewish town),
// Ottoman village, Mandate village, 1948 (Operation Hiram; own stop, bare frame), military rule to 1966, Land Day,
// 30 March 1976 (own event stop, DYNAMITE: live 29 Dec 2026 with Rabin vs Wilner/Zayyad in the Knesset, 31 Mar 1976; residents missing), city and Bnei Sakhnin football club.
// Started 27 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Sikhnin", from:-63, to:640, ruler:"Rome, then the Byzantine Empire", tint:"#d2c4a8", note:"Rabbinic texts name Sikhnin, a Jewish town of the Galilee, home to sages such as Rabbi Yehoshua of Sikhnin; a tomb in the old town is held to be his (to anchor). Excavated remains are still being researched."},
  {name:"Little known", from:640, to:1517, ruler:"The caliphates, the Crusaders, the Ayyubids, then the Mamluks", tint:"#cdb8a2", note:"What became of the place in these centuries is still being researched."},
  {name:"Ottoman village", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"A Muslim and Christian village of the Galilee, recorded in the Ottoman registers and by 19th-century travellers (to anchor). In the 18th century it lies in the realm of Ẓāhir al-ʿUmar (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Acre district)", tint:"#d8b4b4", note:"A large village of the Acre district (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"Israeli forces take Sakhnin in the operation of late October 1948 in the Galilee, and most of its people stay (to anchor). Whether some fled or were driven out, and how many came back, is told differently; each side's own words are being gathered."},
  {name:"Military rule and after", from:1949, to:1976, ruler:"Israel (military government over Arab areas until 1966)", tint:"#c9c0d8", note:"Sakhnin's people are citizens of Israel under military government until 1966 (to anchor). Land around the town is taken for state use (to anchor)."},
  {name:"Land Day, 1976", from:1976, to:1977, exact:true, event:true, ruler:"Israel", tint:"#d8a898", note:"On 30 March 1976 Arab citizens of Israel hold a general strike against the expropriation of land in the Galilee; six Arab citizens are killed by Israeli forces in Sakhnin and nearby villages. In the Knesset the next day, Prime Minister Rabin says the expropriations were for the development of the Galilee, for Arabs and Jews alike, that inciters forced the strike, and that the forces acted on the government's instructions; he expresses regret for the victims. The Communist MKs say Border Police entered ʿArraba, Deir Hanna and Sakhnin the night before and opened the violence, and call the killings murder. The residents' own testimony and the police inquiries are still being researched. The day is marked every year since."},
  {name:"City", from:1977, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Sakhnin becomes a city in 1995; its club Bnei Sakhnin wins the Israel State Cup in 2004, the first Arab team to do so (to anchor). The Land Day memorial stands in the town (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[3] = {"site": "town", "status": "draft", "claim": "The Government of Palestine's figures of 1945 count 2,600 Arabs in Sakhnin, with 70,192 dunams of land.", shows:"The Mandate government's own village table, published in 1945: one line for Sakhnin in the Acre sub-district. The population is the government's estimate for the end of 1944.", "quote": "Sakhnin  2,600  2,600  70,181  11  70,192", "where": "Government of Palestine, Village Statistics 1945, Acre Sub-District, Table I (continued), p. 41 of the facsimile edited by Sami Hadawi (1970) (columns: Arabs, total population; Arab-owned land, public land, total dunams)."};
PERIOD_ANCHORS[6] = {"site": "town", "status": "draft", "contested": true, shows:"Each side in its own words, in the Knesset on 31 March 1976, during a no-confidence motion: Prime Minister Yitzhak Rabin, and MKs Meir Wilner and Tawfiq Zayyad of Rakah, the party behind the strike. The residents of Sakhnin in their own words, the police reports and the expropriation notice itself are not yet here.", "claim": "The day after Land Day, the government and the Communist MKs gave opposite accounts in the Knesset of the strike and the killings.", "quote": "העילה, כביכול, למאורעות אתמול היתה ההפקעות בגליל; הפקעות אשר נעשו לצרכי פיתוח אזורי, ולא סקטוריאלי, ואשר מטרתן להביא רווחה כלכלית לתושבי הגליל - ערבים ויהודים כאחד.", "rtl": true, "trans": "The so-called pretext for yesterday's events was the expropriations in the Galilee; expropriations made for regional, not sectoral, development, whose aim is to bring economic welfare to the people of the Galilee, Arabs and Jews alike.", "transNote": "AI translation (Claude)", "where": "Prime Minister Yitzhak Rabin, Divrei HaKnesset, 8th Knesset, session 284, 31 March 1976 (Knesset PDF 8_ptm_253545, PDF p. 5). He went on: ‘The security forces acted in accordance with the government's instructions. On behalf of the government and myself I wish to express sorrow for yesterday's needless victims’ (PDF p. 7).", "also": [{"claim": "MK MEIR WILNER (RAKAH), MOVING NO CONFIDENCE.", "quote": "זה התחיל בלילה, ערב יום השביתה, בכניסת כוחות גדולים של משמר הגבול לכפרים עראבה, דיר-חנא וסכנין. ללא כל התגרות, כשרק נכנסו, התחילו בזריקת פצצות גאז ובמכות באלות על עוברים ושבים", "rtl": true, "trans": "It began at night, on the eve of the strike day, with large Border Police forces entering the villages of ʿArraba, Deir Hanna and Sakhnin. Without any provocation, as soon as they entered, they began throwing gas grenades and beating passers-by with clubs.", "transNote": "AI translation (Claude)", "where": "Same session, PDF p. 3. He adds: ‘They say that in Sakhnin the three were killed … because they broke the curfew. I have other testimonies, from clergy, from people who saw with their own eyes’."}, {"claim": "MK TAWFIQ ZAYYAD (RAKAH), MAYOR OF NAZARETH.", "quote": "על-פי אילו סעיפים נרצחו אתמול שישה אזרחים ערבים?", "rtl": true, "trans": "By what clauses were six Arab citizens murdered yesterday?", "transNote": "AI translation (Claude)", "where": "Same session, PDF p. 6, an interjection during Rabin's reply."}, {"claim": "THE PRIME MINISTER ON THE STRIKE.", "quote": "במקומות רבים, שם לא נענו האזרחים הערבים למסיתים, הם חוייבו לעשות זאת באיומים ובאלימות.", "rtl": true, "trans": "In many places, where the Arab citizens did not respond to the inciters, they were forced to do so by threats and violence.", "transNote": "AI translation (Claude)", "where": "Rabin, same session, PDF p. 6. He says most Arab citizens did not answer the call, and that dozens of police and soldiers were hurt."}], "more": ["The no-confidence motion was defeated. Still missing: the government's expropriation notice (Galilee, early 1976), the strike call of the Committee for the Defence of Arab Lands, the names of the six killed, the residents' testimony and al-Ittiḥād's reports, and the Koenig memorandum (1976)."]};
const SITES = [
  {id:"town", at:[35.2985, 32.8637], side:"left", phases:[
    ...perPeriod(-63, 640, {name:"Sikhnin", state:"active", blurb:"The town in rabbinic texts; position of the old core (approximate).", known:"consensus", basis:"Rabbinic texts (to cite)."}),
    ...perPeriod(1517, 1949, {name:"Sakhnīn", state:"active", blurb:"The old village core. Position: OpenStreetMap node 5397159846 (town centre).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Sakhnin", state:"active", blurb:"Arab town, a city from 1995. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]},
  {id:"tomb", at:[35.3003, 32.8639], side:"right", phases:[
    ...perPeriod(1517, 2027, {name:"Tomb of Rabbi Yehoshua of Sikhnin", state:"active", blurb:"Tomb held by tradition to be his. Position: OpenStreetMap node 14059239541.", known:"general", basis:"Tradition (to anchor)."})
  ]}
];

const CITY_NAMES = [
  {from:-63, to:640, name:"Sikhnin"},
  {from:640, to:2027, name:"Sakhnin"}
];

const EXTENTS = [];

const NAMES = [
  {form:"סכנין Sikhnin", lang:"Hebrew / Aramaic", when:"Rabbinic texts", anchor:"To cite."},
  {form:"سخنين Sakhnīn", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"סח'נין Sakhnin", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "sakhnin", name: "Sakhnin", title: "Sakhnin through time",
  tri: [{t:"סח'נין", lang:"he"}, {t:"سخنين", lang:"ar"}, {t:"Sakhnin"}],
  center: [35.300, 32.863], zoom: 14.2, start: 0.5,
  labelAt: [35.2985, 32.8665], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Sakhnin · Sikhnin · סח'נין · سخنين"
});
})();
