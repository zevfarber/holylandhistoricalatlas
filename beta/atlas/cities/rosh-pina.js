// Rosh Pina, on the eastern slope of the Upper Galilee hills below Safed: Gei Oni, founded in 1878 by Jews of Safed,
// and the moshava Rosh Pina, refounded in 1882 by immigrants from Romania and supported by Baron Edmond de Rothschild.
// Beside it, the Arab village of al-Jaʿuna, most of whose people left or were driven out in 1948 (own exact stop for 1948, bare frame until every side is anchored).
// Started 30 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"al-Jaʿuna", from:1500, to:1878, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"An Arab village on the slope east of Safed, above the Hula valley (Ottoman records and travellers, to anchor)."},
  {name:"Gei Oni", from:1878, to:1882, exactFrom:true, exactTo:true, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"In 1878 Jews of Safed buy land beside al-Jaʿuna and found a farming village, Gei Oni; most leave within a few years (to anchor)."},
  {name:"Moshava", from:1882, to:1917, exactFrom:true, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"In 1882 immigrants from Romania refound the village as Rosh Pina; Baron Edmond de Rothschild takes it under his patronage, with silk and tobacco (to anchor). Arabs of al-Jaʿuna and the settlers live side by side (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Safad district)", tint:"#d8b4b4", note:"The 1945 village list counts Rosh Pinna and al-Jaʿuna side by side: 340 Jews and about 1,150 Arabs (Village Statistics)."},
  {name:"al-Jaʿuna, 1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In spring 1948 the people of al-Jaʿuna leave or are driven out (to anchor). Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"al-Jaʿuna, 1949", from:1949, to:1950, exact:true, event:true, ruler:"Israel (military government over Arab areas)", tint:"#d6c2a0", note:"On 5 June 1949 the army and police move the Arab people then living in three Galilee villages, Khisas, Qeitiya and al-Jaʿuna, to near ʿAkbara south of Safed (by a member of the Knesset's question, 1949). The defence minister answers that it was done for urgent military needs; the member, and an old man among those moved, call it unjust. Those housed in al-Jaʿuna included people of Qaddita allowed back in 1948; the historian Adel Manna dates their removal to July 1949."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Immigrants are housed in al-Jaʿuna's houses, later the neighbourhood of Mizpe Rosh Pina (to anchor). Rosh Pina's old stone houses are restored and it becomes a place of galleries and guest houses (to anchor). Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[5] = {"site": "jauna", "status": "draft", "claim": "On 5 June 1949 the people then living in Khisas, Qeitiya and al-Jaʿuna are moved to near ʿAkbara; a Mapam member of the Knesset protests and the defence minister answers.", "shows": "A member of the Knesset's written question of 5 July 1949, in Hebrew, as printed in the Knesset's record.", "quote": "ב־5 ביוני ש.ז. התקיפו הצבא והמשטרה שלושה כפרים ערביים בגליל — חסאס, קטיה, ג'ואונה — ותושביהם (52 משפחות, כ־300 נפש) גורשו לסביבת צפת, מהלך 3 קילומטר מהכפר עקברה.", "rtl": true, "trans": "On 5 June of this year the army and the police attacked three Arab villages in the Galilee — Khisas, Qeitiya, Jaʿuna — and their inhabitants (52 families, about 300 people) were expelled to the vicinity of Safed, 3 kilometres from the village of ʿAkbara.", "transNote": "AI translation (Claude)", "where": "Divrei HaKnesset, First Knesset, sitting 62, 1 August 1949, queries and answers, no. 1, p. 22 (Eliezer Frei, later Peri, of Mapam; printed ‘א. פראי’).", "also": [{"claim": "THE DEFENCE MINISTER'S ANSWER, 27 JULY 1949.", "shows": "David Ben-Gurion's written answer, in Hebrew, in the same record.", "quote": "פעולת ההעברה משלושת הכפרים נעשתה על־פי תביעת מפקדת חזית הצפון, לרגל צרכים צבאיים דחופים, ובוצעה ע״י הממשל הצבאי בגליל המזרחי.", "rtl": true, "trans": "The operation of transferring [the inhabitants] from the three villages was carried out at the demand of the Northern Front headquarters, on account of urgent military needs, and was executed by the Military Government in Eastern Galilee.", "transNote": "AI translation (Claude)", "where": "Divrei HaKnesset, First Knesset, sitting 62, 1 August 1949, queries and answers, no. 1, p. 22. The answer adds that an officer sent to inquire criticised how the transfer was organised but found no confirmation of the atrocities alleged, and that, by an authoritative source, most of those moved other than the people of Khisas were ‘infiltrators’."}, {"claim": "ONE OF THOSE MOVED, AS QUOTED IN THE KNESSET.", "shows": "An old man's words, as the member of the Knesset reported them in Hebrew (which of the three villages he came from is not said).", "quote": "קחו את רכושנו ואת בהמותינו וירו בנו וסיימו את הענין — כי טוב מותנו מחיים כאלה ! זה הגמול על שחירפנו נפשנו במלחמה ובקרבות־ממש לטובת ישראל", "rtl": true, "trans": "Take our property and our livestock and shoot us and finish the matter — for death is better for us than a life like this! This is the reward for our having risked our lives in war and in actual battles for the sake of Israel.", "transNote": "AI translation (Claude)", "where": "Divrei HaKnesset, First Knesset, sitting 62, 1 August 1949, queries and answers, no. 1, p. 22 (Frei's question). His own Arabic words: wording not seen."}, {"claim": "PEOPLE OF QADDITA, 16 JULY 1949.", "shows": "A related petition by the Hulayhel family of Qaddita, in Hebrew, and the military governor's reply.", "quote": "הזה הגמול לנו? […] הננו מבקשים, איפא, להחזירנו לכפרנו.", "rtl": true, "trans": "Is this our reward? […] We therefore ask to return us to our village.", "transNote": "AI translation (Claude)", "where": "Khaled and ʿAli Hulayhel to the Minister of Justice, 16 July 1949, p. 3 of the file published by the Akevot Institute (‘Qaddita mon amour’, 2023). The petition says they lived in Rosh Pina, then Birʿim, before ʿAkbara; it does not name al-Jaʿuna. The Military Governor of Eastern Galilee replied on 16 August 1949 (p. 1): their return ‘is not being considered at present’."}], "more": ["Adel Manna, Nakba and Survival (2022), pp. 178–179, tells of the Hulayhel clan of Qaddita (110–120 people), allowed back through Mano Friedman of Rosh Pina and housed in al-Jaʿuna, then moved ‘by force and contrary to the wishes of the clan, in July 1949’ to ʿAkbara. The Knesset record gives 5 June 1949 and about 300 people from three villages. Walid Khalidi (All That Remains, 1992, pp. 458–459) writes that some of al-Jaʿuna's people stayed until at least June 1949."]};
PERIOD_ANCHORS[3] = {"site": "moshava", "status": "draft", "claim": "In 1945 the Mandate government counts 340 Jews at Rosh Pinna and about 1,150 Arabs at al-Jaʿuna beside it.", "shows": "The government's own village list of 1945: lines of its population and land table for the Safad sub-district.", "quote": "Rosh Pinna   340   340   801   6,847   91   7,739", "trans": "Rosh Pinna: population, Jews 340, total 340; land in dunams, Arab-owned 801, Jewish-owned 6,847, public (in Hadawi's grouping) 91, total 7,739.", "where": "Government of Palestine, Village Statistics, 1945, as reprinted by Sami Hadawi (PLO Research Center, Beirut, 1970), Safad Sub-District, Table I, p. 71 The original edition (Government of Palestine, 1945), Safad Sub-District, p. 10, no. 66, prints the same figures; Hadawi's ‘public’ 91 is the original's ‘Others’.", "also": [{"claim": "THE SAME TABLE, AL-JAʿUNA.", "shows": "The same list's line for al-Jaʿuna.", "quote": "Jâʿûna   1,150   1,150   824   7   8   839", "trans": "al-Jaʿuna: population, Arabs 1,150, total 1,150; land in dunams, Arab-owned 824, Jewish-owned 7, public (in Hadawi's grouping) 8, total 839.", "where": "Hadawi's reprint, Safad Sub-District, Table I, p. 70 between Jâhûla and Jish. The original edition, p. 9, no. 32, counts 1,150 Moslems; Hadawi's ‘public’ 8 is the original's roads, railways, rivers and lakes.."}]};

const SITES = [
  {id:"moshava", at:[35.5438, 32.9682], side:"left", phases:[
    ...perPeriod(1878, 1882, {name:"Gei Oni", state:"active", blurb:"The first village. Position approximate (Rosh Pina, OpenStreetMap relation 1379241).", known:"consensus", basis:"To cite."}),
    ...perPeriod(1882, 2027, {name:"Rosh Pina", state:"active", blurb:"The moshava. Position: OpenStreetMap relation 1379241.", known:"general", basis:"General knowledge."})
  ]},
  {id:"jauna", at:[35.553, 32.970], side:"right", phases:[
    ...perPeriod(1500, 1948, {name:"al-Jaʿuna", state:"active", blurb:"Arab village beside Rosh Pina. Position approximate (to check).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of al-Jaʿuna", state:"ruin", blurb:"See the 1948 stop; some of its houses still stand (to anchor). Position approximate (to check).", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:1878, name:"al-Jaʿuna"},
  {from:1878, to:1882, name:"Gei Oni"},
  {from:1882, to:2027, name:"Rosh Pina"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ראש פינה Rosh Pina", lang:"Hebrew", when:"1882 to today", anchor:"To cite."},
  {form:"גיא אוני Gei Oni", lang:"Hebrew", when:"1878–1882", anchor:"To cite."},
  {form:"الجاعونة al-Jāʿūna", lang:"Arabic", when:"Ottoman to 1948", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "rosh-pina", name: "Rosh Pina", title: "Rosh Pina through time",
  tri: [{t:"ראש פינה", lang:"he"}, {t:"روش بينا", lang:"ar"}, {t:"Rosh Pina"}],
  center: [35.548, 32.969], zoom: 14, start: 0.5,
  labelAt: [35.5438, 32.971], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Rosh Pina · Gei Oni · al-Jāʿūna · ראש פינה · الجاعونة"
});
})();
