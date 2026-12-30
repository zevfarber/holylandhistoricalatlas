// Tayibe (al-Ṭayyiba, Triangle): Arab town of the southern Triangle on the edge of the Sharon plain; Ottoman village;
// Mandate village (Tulkarm district); 1948 front line; handed to Israel under the armistice of April 1949 (own exact stop);
// military government to 1966; city from 1990. Started 28 Dec 2026 (first lean pass, city pipeline).
// PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the low hills above the Sharon plain, in the district of Nablus and later Tulkarm (Ottoman register and 19th-century travellers, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Tulkarm district)", tint:"#d8b4b4", note:"One of the largest villages of the Tulkarm district: about 4,400 people in 1945 with its hamlets (Village Statistics). In the revolt of 1936–39 some of its men join the rebel bands (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War; Iraqi, then Jordanian forces hold the area", tint:"#d6c2a0", note:"The village lies on the front line between the Israeli army and the Iraqi forces; its people stay (to anchor). Refugees from villages of the plain to the west come to it (to anchor). Each side's own words are being gathered."},
  {name:"Under Israeli control", from:1949, to:1950, exact:true, ruler:"Israel (under the armistice with Jordan)", tint:"#d6c2a0", note:"Under the armistice agreement of April 1949 between Israel and Jordan, the villages of the southern Triangle, Tayibe among them, come under Israeli control, the agreement saying this prejudges no final settlement. Israeli troops take over the area in early May 1949 (the day for Tayibe itself is not yet found; a diarist of Baqa dates the southern Triangle to 6 May). ʿĀrif al-ʿĀrif writes that the Tulkarm sector was taken seventy days before the agreed date and cost its farmers their crops. Most of its people stay; citizenship and military government (to anchor). The historian Adel Manna writes that refugees sheltering in Baqa al-Gharbiyya and smaller villages of the Triangle were expelled; no record of a removal from Tayibe itself has been found so far, and the question is still being researched."},
  {name:"Military rule and after", from:1950, to:1990, ruler:"Israel (military government over Arab areas until 1966)", tint:"#c9c0d8", note:"Military government ends in 1966 (to anchor). Much of the village's land in the plain is taken for state use (to anchor)."},
  {name:"City", from:1990, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Tayibe becomes a city in 1990 (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "town", "status": "draft", "claim": "The 1945 village list counts al-Ṭayyiba, with its hamlets and Kefar Yaʿbetz, as about 4,290 Arab and 110 Jewish inhabitants (estimates for the end of 1944), on 40,625 dunams.", shows:"The Mandate government's own village survey of 1945, compiled by its Department of Statistics: rounded estimates of people and land, village by village. It counts Tayibe together with the hamlets around it and the Jewish village of Kefar Yaʿbetz on its land.", "quote": "Taiyiba, Et, Khirbat el ‘Amârir, Nuseirât, Khirbat Takla and Kefar Ya‘vetz  4,290  110  4,400  32,750  6,294  1,581  40,625", "where": "Government of Palestine, Village Statistics 1945, Tulkarm Sub-District, Table I (population: Arabs, Jews, total; land in dunams: Arab, Jewish, public, total), as reprinted in S. Hadawi, Village Statistics 1945 (PLO Research Center, 1970), p. 76. The scan reads ‘4.290’ for 4,290. The row does not say where the 110 Jews lived; Kefar Yaʿbetz is the likely place. Figures are estimates for the end of 1944 (Hadawi, p. 12)."};
PERIOD_ANCHORS[3] = {"site": "town", "status": "draft", "claim": "Under the armistice of April 1949 the Tulkarm part of the Triangle, Tayibe with it, comes under Israeli control in May 1949; most of its people stay.", shows:"Three voices of 1949–1956: the armistice text both states signed (residents may stay with full rights), a Jewish news agency's report from Tel Aviv, May 1949 (inhabitants stay, some welcome the troops), and the Jerusalem historian ʿĀrif al-ʿĀrif, a Jordanian official, writing in the 1950s that the Tulkarm sector was handed over seventy days early and its farmers lost their crops. What Tayibe's own people said then is still missing.", "quote": "the inhabitants of such villages shall be entitled to maintain, and shall be protected in, their full rights of residence, property and freedom", "where": "Israel–Hashemite Jordan General Armistice Agreement, Rhodes, 3 April 1949, Article VI, paragraph 6 (UN Treaty Series vol. 42, no. 656, p. 310). The same paragraph, p. 312: ‘It shall be prohibited for Israeli forces to enter or to be stationed in such villages’. Article VI(3)(a), p. 310, sets the first stage, west of the Baqa–Jaljulia road, ‘within five weeks’ of signing (by 8 May 1949); the last stage is within fifteen weeks (by 17 July). Article VI(9), p. 312: the lines are agreed ‘without prejudice to future territorial settlements or boundary lines’. The paragraph promises a right; it does not show that every resident stayed, and does not name Tayibe.", "also": [{"claim": "10 MAY 1949, THE JEWISH TELEGRAPHIC AGENCY.", "shows": "The Jewish Telegraphic Agency's daily bulletin, reporting the Arab Legion's withdrawals from the Triangle as Israeli troops took over; it names no village.", "quote": "Most of the inhabitants in the Arab villages in the evacuated areas, estimated it several thousand, have elected to stay behind. In many cases they welcomed the Israeli troops with flags and flowers and speeches.", "where": "Jewish Telegraphic Agency, ‘Arab Legion Troops Evacuate Another Portion of Territory Ceded to Israel by Rhodes Pact’, 10 May 1949 Daily News Bulletin vol. XVI no. 106, p. 4, dispatch from Tel Aviv of 9 May (jta.org archive). ‘estimated it’ as printed. JTA was a Jewish news agency based in New York."}, {"claim": "ʿĀRIF AL-ʿĀRIF: THE TULKARM SECTOR HANDED OVER EARLY.", "shows": "ʿĀrif al-ʿĀrif, Jerusalem historian and Jordanian official, in his history of the war published 1956–1961, in a chapter he calls the tragedy of the Triangle. He writes as a critic of the Jordanian negotiators.", "quote": "ولقد زاد في الطين بلة ان اليهود تسلموا قطاع طولكرم قبل الموعد المنصوص عليه في الاتفاقية بسبعين يوماً . وبهذا حرم اصحاب الاراضي والمزارعون حتى من استغلال زروعهم ، الشتوية منها والصيفية على حد سواء .", "rtl": true, "trans": "To make matters worse, the Jews took over the Tulkarm sector seventy days before the date set in the agreement. In this way the landowners and farmers were deprived even of the use of their crops, the winter ones and the summer ones alike.", "transNote": "AI translation (Claude)", "where": "ʿĀrif al-ʿĀrif, al-Nakba, vol. IV, p. 899 (scan, palestineremembered.com). Arabic read by AI from the scan and translated by AI (Claude); not yet checked by a native reader. He adds that the Jews did not let them harvest those crops and puts the loss at no less than a million pounds. He gives no date; from the first-stage deadline (8 May) to the last (17 July) is seventy days, which may be what he compared. On p. 900 he lists Tayibe (no. 13) among the villages lost from the Tulkarm sector."}, {"claim": "ʿĀRIF AL-ʿĀRIF: THE TRIANGLE'S PEOPLE NOT CONSULTED.", "shows": "The same author, on how the people of the Triangle took the news; he says a delegation went to Amman on 17 May 1949, led by the heads of the municipalities of Nablus, Tulkarm and Jenin.", "quote": "الامر الذي اغضب عرب فلسطين بوجه عام وسكان المثلث بوجه خاص . ومما زاد في غضبهم ان المفاوضات جرت في رودس والخرائط نظمت دون ان يكون بين المفاوضين احد منهم ، مع ان الأمر يمس اراضيهم ومصالحهم في الصميم .", "rtl": true, "trans": "This angered the Arabs of Palestine in general and the people of the Triangle in particular. What added to their anger was that the negotiations took place in Rhodes and the maps were drawn up without any of them among the negotiators, although the matter touched their lands and interests to the core.", "transNote": "AI translation (Claude)", "where": "ʿĀrif al-ʿĀrif, al-Nakba, vol. IV, p. 898 (scan, palestineremembered.com). Arabic read by AI from the scan and translated by AI (Claude); not yet checked by a native reader."}], "more": ["Adel Manna, Nakba and Survival (University of California Press, 2022, open access), pp. 164–166: most of the Triangle's 31,000 original inhabitants stayed after the transfer in May 1949, while thousands of refugees in Baqa al-Gharbiyya and other small villages were expelled; he names Tayibe only for its 1951 vote (p. 329 n. 77).", "Walter Schwarz, The Arabs in Israel (1959), p. 40, as quoted by David Gilmour (1983), p. 106: the villagers say they lost about 8,000 of their 11,000 acres under the absentee property law (wording not seen here)."]};
const SITES = [
  {id:"town", at:[35.0086, 32.2628], side:"left", phases:[
    ...perPeriod(1500, 1949, {name:"al-Ṭayyiba", state:"active", blurb:"The village. Position: OpenStreetMap way 614222407 (Tayibe, الطيبة; approximate old core).", known:"consensus", basis:"Village Statistics 1945 (Mandate records)."}),
    ...perPeriod(1949, 2027, {name:"Tayibe", state:"active", blurb:"Arab town in Israel, a city from 1990. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:2027, name:"Tayibe"}
];

const EXTENTS = [];

const NAMES = [
  {form:"الطيبة al-Ṭayyiba", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"טייבה Tayibe", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tayibe", name: "Tayibe", title: "Tayibe through time",
  tri: [{t:"טייבה", lang:"he"}, {t:"الطيبة", lang:"ar"}, {t:"Tayibe"}],
  center: [35.009, 32.265], zoom: 13.8, start: 0.5,
  labelAt: [35.0086, 32.2660], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tayibe · al-Ṭayyiba · טייבה · الطيبة"
});
})();
