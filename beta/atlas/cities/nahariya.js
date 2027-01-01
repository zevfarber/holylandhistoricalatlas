// Nahariya, on the coast north of Acre: a Jewish town founded in 1934 by immigrants from Germany on land bought near
// the spring of al-Ghabisiyya. Beside it, the Arab villages of al-Sumayriyya and al-Ghabisiyya, both emptied in 1948 (own
// exact stops, bare frames until every side is anchored). The Yechiam convoy of 27 March 1948 (own event stop, bare
// frame). Rockets from Lebanon (to anchor). Started 30 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null.
// No quotes from memory.
(function(){

const STOPS = [
  {name:"Villages", from:1500, to:1934, ruler:"The Mamluks, then the Ottoman Empire, then the British", tint:"#cdb8a2", note:"Before Nahariya, the coast north of Acre has Arab villages, among them al-Sumayriyya by the sea and al-Ghabisiyya inland (Ottoman records and travellers, to anchor)."},
  {name:"Founding", from:1934, to:1948, exactFrom:true, ruler:"The British Mandate (Acre district)", tint:"#d8b4b4", note:"In 1934 Jewish immigrants from Germany found Nahariya on land bought on the coast, at first as a farming village; it soon takes in summer visitors (to anchor). The 1945 village list counts 1,440 Jews in Nahariya and 760 Arabs in al-Sumayriyya (Village Statistics, to anchor)."},
  {name:"Yechiam convoy", from:1948, to:1949, exact:true, event:true, ruler:"War, at the end of the British Mandate", tint:"#d8a898", note:"On 27 March 1948 a Haganah convoy from Nahariya to the besieged kibbutz of Yechiam is ambushed near al-Kabri; the British government reports 42 Jews killed (JTA, 29 March 1948). The attackers' side is still to be heard in its own words."},
  {name:"al-Sumayriyya, 1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In May 1948 Haganah forces take al-Sumayriyya, south of Nahariya, and its people leave or are driven out (to anchor). Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"al-Ghabisiyya, 1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In May 1948 Israeli forces take al-Ghabisiyya, east of Nahariya; what happened to its people then is told differently (to anchor). Each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"al-Ghabisiyya, 1950", from:1950, to:1951, exact:true, event:true, ruler:"Israel", tint:"#d6c2a0", note:"In January 1950 the people who had come back to al-Ghabisiyya are removed from it again (as Israel's Supreme Court later found). In 1951 the court rules that the closure order has no legal effect; the army closes the village again, and the state gives security as its reason without disclosing it. The houses are later torn down and the mosque alone stands (by Adel Manna's account, Nakba and Survival, 2022, p. 178)."},
  {name:"Town", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Nahariya grows into a coastal town and resort; immigrants settle in it (to anchor). From the 1970s rockets and raids from Lebanon reach it at times, among them in 2006 and from 2023 (to anchor). Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[1] = {"site": "sumayriyya", "status": "draft", "claim": "In 1945 the Mandate government counts 760 people at al-Sumayriyya and 1,240 at al-Ghabisiyya with its neighbours, all Arabs.", "shows": "The government's own village list of 1945: one line of its population and land table for the Acre sub-district.", "quote": "Sumeiriya, Es   760   760   7,935   607   8,542", "trans": "al-Sumayriyya: population, Arabs 760, total 760; land in dunams, Arab-owned 7,935, public (in Hadawi's grouping) 607, total 8,542.", "where": "Government of Palestine, Village Statistics, 1945, as reprinted by Sami Hadawi (PLO Research Center, Beirut, 1970), Acre Sub-District, Table I, p. 41. The original edition (Government of Palestine, 1945), Acre Sub-District, pp. 4–5, counts the same people.", "also": [{"claim": "THE SAME TABLE, AL-GHABISIYYA.", "shows": "The same list's line for al-Ghabisiyya, counted together with Sheikh Dawud and Sheikh Danun.", "quote": "Ghâbisîya, El and Sheikh Dâwûd (includes Sheikh Dannûn)   1,240   1,240   11,771   15   11,786", "where": "Hadawi's reprint, Acre Sub-District, Table I, p. 40. The original edition (Government of Palestine, 1945), Acre Sub-District, pp. 4–5, prints two lines: al-Ghabisiyya 690 Moslems, Sheikh Dâwûd with Sheikh Dannûn 550 Moslems; Hadawi joins them."}]};
PERIOD_ANCHORS[5] = {"site": "ghabisiyya", "status": "draft", "claim": "In January 1950 the people who had come back to al-Ghabisiyya are removed from it again; Israel's Supreme Court, the defence ministry and the villagers each speak of it.", "shows": "Israel's Supreme Court, in 1955, restating what it had found in the villagers' first case (H.C. 220/51).", "quote": "the villagers were expelled from the village by the Israel Defense Forces at the time of its occupation in May 1948 but returned to it in the spring of 1949 and lived there until January 1950 when they were again expelled therefrom.", "where": "Supreme Court of Israel, Asslan v. Commander and Military Governor of the Galilee, H.C. 288/51 and 33/52, 28 April 1955, (1955) 9 P.D. 689, English translation by Carmel Shalev (1985), Cardozo Israeli Supreme Court Project, PDF p. 4 (Justice Landau; the court calls the village ‘Rabasiya’). Hebrew original: wording not seen. In H.C. 220/51 (30 November 1951) the court had found the closure order of 2 August 1951 without legal effect, as it had not been published; the order was published on 6 December 1951 (same judgment, PDF pp. 1–2).", "also": [{"claim": "THE DEFENCE MINISTRY, 1950s.", "shows": "The state's reason for the closure, as certified by the deputy defence minister and quoted by the court.", "quote": "disclosure of the facts and factors that served as grounds for the decision of the previous Military Governor of the Galilee to declare the village Rabasiya and other places as closed areas, in accord with regulation 125 of the Defense (Emergency) Regulations, 1945, is contrary to the security interests of the State", "where": "Supreme Court of Israel, Asslan v. Commander and Military Governor of the Galilee, H.C. 288/51 and 33/52, 28 April 1955, (1955) 9 P.D. 689, English translation by Carmel Shalev (1985), Cardozo Israeli Supreme Court Project, PDF p. 6 (certificate of the Deputy Minister of Defence, P. Lavon). The military governor, Mr. Stavi, deposed that security considerations led to the closure."}, {"claim": "A MAN OF AL-GHABISIYYA, 2014.", "shows": "A villager's own later account, in Arabic.", "quote": "وبعدها عدنا ضمن الاتفاق إلى بيت خالي مصطفى حجازي بالغابسية لغاية 1950، إلا أن الشرطة العسكرية طالبتنا بإخلاء البلدة لاستخدامها منطقة عسكرية، وانتقلنا بعدها إلى قرية الشيخ دنون المجاورة، ولا زلنا نعيش هنا على آمل العودة.", "rtl": true, "trans": "After that we returned, under the agreement, to the house of my maternal uncle Mustafa Hijazi in al-Ghabisiyya, until 1950, but the military police demanded that we evacuate the village so that it could be used as a military zone, and we then moved to the neighbouring village of Sheikh Dannun, and we still live here in the hope of returning.", "transNote": "AI translation (Claude)", "where": "Dawud Badr, in Arab48, 15 May 2014 (‘al-Nakba: testimonies that do not end’). Arabic read by AI from the web page and translated by AI; not yet checked by a native reader."}], "more": ["When the villagers came back is told differently: at the end of 1948 (Adel Manna, Nakba and Survival, 2022, p. 177; Dawud Badr, 2023) or in the spring of 1949 (the court, 1955). A newspaper reproduction of the 1951 judgment gives the second expulsion as 26 January 1950 (Tirza Hekter, News1, 4 April 2016; not checked against the judgment). In 1955 the court left only a few petitioners with a right to live there (same judgment, PDF p. 8). Manna holds that the 1951 ruling was ‘merely formal and symbolic’ (p. 178)."]};
PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "On 27 March 1948 a Jewish supply convoy from Nahariya is destroyed in an ambush; the British government's communiqué reports 42 Jews killed.", "shows": "A Jewish news agency's report of the British government's communiqué, two days after the ambush.", "quote": "Forty-two Jews died in an Arab ambush of a convoy near Naharia, a short distance north of Acre, it was officially reported today in government communique", "where": "JTA Daily News Bulletin, 29 March 1948, p. 1, ‘Jews Die in Arab Trap in North Palestine; Truce Arranged in Battle Near Jerusalem’. The same report gives the attackers as ‘estimated to number about 250 men’ and five of their dead found. The communiqué's own text: wording not seen. The attackers' side in 1948 (the fighters of al-Kabri, the Arab press) is still to be found in its own words; the later accounts below are from each side's memory.", "also": [{"claim": "THE HAGANAH'S HERITAGE ASSOCIATION (LATER ACCOUNT).", "shows": "The Haganah veterans' own later account of the convoy, in Hebrew.", "quote": "ההתקפה הקשה ביותר היתה ב-27 במארס 1948. מבין 89 אנשי השיירה נהרגו 47 בקרב, בהם המג\"ד, בן-עמי פכטר.", "rtl": true, "trans": "The heaviest attack was on 27 March 1948. Of the 89 people in the convoy, 47 were killed in the battle, among them the battalion commander, Ben-Ami Pachter.", "transNote": "AI translation (Claude)", "where": "Haganah Heritage Association, ‘Yechiam’ (hahagana.org.il, itemId 48397), undated web page."}, {"claim": "A MAN OF AL-GHABISIYYA (LATER ACCOUNT).", "shows": "A Palestinian villager's later account at a commemoration, in Arabic.", "quote": "في معركة الكابري التي حدثت بتاريخ 28 اذار 1948 والتي شارك فيها بعض اهل الغابسية قتل 47 عسكرياُ يهودياً، بما فيهم قائد الكتيبة بن عامي", "rtl": true, "trans": "In the battle of al-Kabri, which took place on 28 March 1948 and in which some people of al-Ghabisiyya took part, 47 Jewish soldiers were killed, including the battalion commander Ben Ami.", "transNote": "AI translation (Claude)", "where": "Dawud Badr, at a commemoration on 15 May 2023, as reported by PANET (panet.com/story/3770975). Arabic read by AI from the web page and translated by AI; not yet checked by a native reader."}]};

const SITES = [
  {id:"town", at:[35.0946, 33.0063], side:"left", phases:[
    ...perPeriod(1934, 2027, {name:"Nahariya", state:"active", blurb:"The town. Position: OpenStreetMap node 140377675.", known:"general", basis:"General knowledge."})
  ]},
  {id:"sumayriyya", at:[35.095, 32.981], side:"left", phases:[
    ...perPeriod(1500, 1948, {name:"al-Sumayriyya", state:"active", blurb:"Arab village by the sea, south of Nahariya. Position approximate (to check).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of al-Sumayriyya", state:"ruin", blurb:"See the 1948 stop. Position approximate (to check).", known:"general", basis:"To anchor."})
  ]},
  {id:"ghabisiyya", at:[35.145, 33.024], side:"right", phases:[
    ...perPeriod(1500, 1948, {name:"al-Ghabisiyya", state:"active", blurb:"Arab village inland, east of Nahariya. Position approximate (to check).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of al-Ghabisiyya", state:"ruin", blurb:"See the 1948 stop; its mosque still stands (to anchor). Position approximate (to check).", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:1934, name:"al-Sumayriyya and al-Ghabisiyya"},
  {from:1934, to:2027, name:"Nahariya"}
];

const EXTENTS = [];

const NAMES = [
  {form:"נהריה Nahariya", lang:"Hebrew", when:"1934 to today", anchor:"To cite."},
  {form:"نهاريا Nahāriyyā", lang:"Arabic", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "nahariya", name: "Nahariya", title: "Nahariya through time",
  tri: [{t:"נהריה", lang:"he"}, {t:"نهاريا", lang:"ar"}, {t:"Nahariya"}],
  center: [35.11, 33.0], zoom: 12.6, start: 0.5,
  labelAt: [35.0946, 33.009], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Nahariya · נהריה · نهاريا"
});
})();
