// Kafr Birʿim / Baram: a Maronite Christian village in Upper Galilee near the Lebanese border, with an ancient synagogue;
// its people were told to leave in November 1948 with a promise of return; the Supreme Court ruled for them in 1951; the
// village was destroyed in September 1953; still empty. Started 23 Dec 2026 (first lean pass, city pipeline, round 1;
// 1948-villages subcategory). Removal stops "November 1948" and "September 1953", bare frames (dynamite rule).
// Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ancient village", from:200, to:640, ruler:"Rome, then Byzantium", tint:"#d2c4a8", note:"A Jewish village with a large stone synagogue, one of the best preserved in Galilee, and a second synagogue now lost (excavations and 19th-century records, to anchor)."},
  {name:"Village", from:640, to:1917, ruler:"The caliphates, Crusaders, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"Jewish pilgrims visit tombs here in the Middle Ages (to anchor). By the Ottoman period Birʿim is a Maronite Christian village (to anchor); when they came is still being researched."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"A Maronite village close to the new border with French Lebanon (1923), of 710 people in 1945 by Mandate figures."},
  {name:"November 1948", from:1948, to:1949, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"The Israeli army takes Birʿim without a fight on 29 October 1948; an Israeli minorities office file counts 1,050 people there (as cited by Fr. Yusef Susan and BADIL). On 13 November an Israeli officer orders them to leave within 48 hours; he said later that he told them it was temporary, and the villagers remember being promised a return in two weeks. Most move to the neighbouring village of Jish on 19 November, and some to Rmaish in Lebanon (BADIL, after Fr. Susan)."},
  {name:"Waiting to return", from:1949, to:1953, ruler:"Israel", tint:"#c9c0d8", note:"The villagers, now in Jish, ask to go home. In January 1952 Israel's Supreme Court, quoting their own petition, holds that they left at the battalion commander's request, not by force, and need the military governor's permit to return, which is not given. Kibbutz Baram is founded on part of the land in 1949 (to anchor)."},
  {name:"September 1953", from:1953, to:1954, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"On 16–17 September 1953, by the villagers' account, Israeli aircraft bomb the empty houses while they watch from a hill near Jish; only the church and school are left. In the Knesset that December the acting defence minister defends a 10 km security belt along the border but does not speak of the bombing. A prime minister's office memo of 1977 dates the blowing up of Birʿim's houses to 16 December 1951 instead; which date is right is not settled."},
  {name:"Ruins and return camps", from:1954, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The church and the ruined houses stand beside the national park of the ancient synagogue; the villagers' descendants hold summer camps, weddings and burials in the village and keep asking to return; in 1972 Golda Meir's cabinet decides against return, and she says she fears a precedent; Menachem Begin promises return in 1977, and the Libaʾi committee proposes a partial return in 1995, never carried out (BADIL). Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[3] = {"site": "village", "status": "draft", shows:"The officer who gave the order says that he told the villagers it was temporary. The village priest remembers a promise of two weeks.", "claim": "Each side's own words on the order of 13 November 1948: the Israeli officer who gave it, and the village priest. The officer said the order came from the Minister of Minority Affairs, Bechor Shitrit.", "quote": "I told the villagers of Kafr Bir’im that their evacuation was temporary.", "where": "Emmanuel (Mano) Friedman, Seventh Brigade intelligence officer, to the Christian Science Monitor, 12 Aug 1972, quoted in J. L. Ryan, Journal of Palestine Studies 2.4 (1973), p. 60, and in BADIL, Returning to Kafr Birʿim (2006), p. 23.", "also": [{"quote": "The Minister assured the people that they would return to their village in two weeks. He told them: “Don’t take with you to Jish anything not needed during this short period of time.”", "where": "Father Yusef Istifan Susan, village priest, memoir (1986), p. 14, in English in BADIL (2006), p. 26."}], "more": ["Population: 710 in 1945 (Mandate figure); 1,050 in the Israeli census of 7 Nov 1948 (Safad Office of Minorities file 15/13), per BADIL pp. 21–22.", "Benny Morris (The Birth of the Palestinian Refugee Problem Revisited, 2004, pp. 506–507) sets the order in a November 1948 decision to clear the border strip, for military reasons and to keep the Arab minority small; Haaretz (8 Nov 1972) reported an 'original plan' to move the villagers to Lebanon."]};
PERIOD_ANCHORS[4] = {"site": "village", "status": "draft", shows:"The court holds the villagers to their own petition, which says that they left at the battalion commander's request.", "claim": "Israel's Supreme Court, case 195/51, decision of 18 January 1952. The court quotes paragraph 5 of the villagers' own petition. Iqrit's villagers had won their case (64/51) in July 1951.", "quote": "לפי העובדות הנזכרות בבקשה עצמה יצאו המבקשים מהכפר ביום 13.11.48 לא מתוך כפיה אלא \"מתוך מטרה להקל על פעולות הצבא וכדי להענות לבקשת מפקד הגדוד.\" (טענה ה' של הבקשה).", "where": "High Court of Justice 195/51, decision of 20 Tevet 5712 (18 Jan 1952), Justices Cheshin, Silberg and a third; Hebrew text from the copy reproduced in BADIL, Returning to Kafr Birʿim (2006), p. 47 (Doc-5, from Fr. Susan 1986). BADIL's English renders the commander as ‘the officer in command’.", "rtl": "he", "trans": "According to the facts stated in the petition itself, the petitioners left the village on 13.11.48 not under compulsion but ‘in order to make the army's operations easier and to comply with the request of the battalion commander’ (paragraph 5 of the petition).", "transNote": "AI translation (Grok)"};
PERIOD_ANCHORS[5] = {"site": "village", "status": "draft", shows:"The villagers protested in 1953, and one of them remembers people naming each house as the bombs fell on it. Israel's acting defence minister argued for a security belt along the border. An official's memo of 1977 gives another date, December 1951.", "claim": "The villagers' account and their protest at the time. Israel's acting defence minister, answering in the Knesset in December 1953, defends the border security belt without speaking of the bombing. A 1993 Israeli study (Oussetzky-Lazar, Givat Haviva) reports the order called a 'bureaucratic mistake'.", "quote": "The owners of Kafr Bir’im strongly condemn the bombing of their houses and consider it the worst form of injustice.", "where": "Displaced villagers of Kafr Birʿim, message to the President and ministers, 1953, in Susan (1986), p. 71; English in BADIL (2006), p. 36.", "also": [{"quote": "Every time a bomb fell on a house, the people would mention the name of the house owner and cry, and wait for the next bomb which would destroy the next house.", "where": "Sami Zahra, interview, BADIL (2006), p. 35."}, {"claim": "ISRAEL: the acting defence minister in the Knesset, after an Arab member asked about the destruction of Birʿim.", "quote": "בשבילנו, חגורת בטחון טריטוריאלית של 10 ק\"מ, שאנו יכולים לפעול בה מבחינה צבאית ללא חשש של פגיעה מבפנים, — היא עמדת־יסוד ממדרגה ראשונה לבטחוננו", "rtl": "he", "trans": "For us, a territorial security belt of 10 km, in which we can act militarily without fear of harm from within, is a basic position of the first order for our security.", "transNote": "AI translation (Grok)", "where": "Pinhas Lavon, Divrei HaKnesset, 2nd Knesset, session 336, 16 December 1953, p. 394 (fs.knesset.gov.il). He adds that the villagers of Iqrit and Birʿim were offered ‘ten proposals’ of resettlement. Faris Hamdan's question: p. 388."}, {"claim": "A different date.", "quote": "16.12.51 - בתי בירעם פוצצו פרט לכנסיה.", "rtl": "he", "trans": "16.12.51: the houses of Birʿim were blown up, except the church.", "transNote": "AI translation (Grok)", "where": "Binyamin Gur Aryeh, adviser on Arab affairs, memo to the prime minister's office director-general, 29 June 1977 (51.0/4), p. 2, published by the Akevot Institute. A police letter of 17 Dec 1951 on the same page concerns only Iqrit."}], "more": ["BADIL gives no date or interviewer for Sami Zahra's words."]};
PERIOD_ANCHORS[6] = {"site": "village", "status": "draft", shows:"Golda Meir says that letting Birʿim return would open the door to 22 other villages. A newspaper column of the same month meets a family camping by its old house, and a woman tells how the police beat her when they cleared the protest.", "claim": "Prime Minister Golda Meir in 1972, after her cabinet decided on 23 July against the return of Birʿim and Iqrit.", "quote": "I do not accept the argument which states that their case will not set a precedent. I have already received letters and telegrams from other villages whose people wish to return to their lands, and in the Galilee there are 22 such villages whose inhabitants either abandoned them or were evacuated.", "where": "Golda Meir, Yediot Aharonot, 11 Aug 1972, in English in B. Kimmerling, Comparative Political Studies 10.2 (1977), pp. 164–165, and BADIL (2006), p. 69 (Hebrew original not seen).", "also": [{"claim": "A young woman holding her baby in a ruined house of Birʿim, during the villagers' sit-in of August 1972.", "quote": "فسألناها ما يكون هذا البناء . قالت : هنا ولدت وهذه طفلتي والشيخ ، الذي كنتم تتحدثون معه ، هو ابي . ثم تبسمت وقالت : لقد عدنا !", "rtl": "ar", "trans": "We asked her what this building was. She said: ‘Here I was born, and this is my little girl, and the old man you were talking with is my father.’ Then she smiled and said: ‘We have returned!’", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "The weekly column of al-Ittiḥād (Haifa, the Communist Party's Arabic paper), signed ‘Juhayna’, 11 August 1972, p. 5, on a visit the Saturday before. National Library of Israel, nli.org.il."}, {"claim": "One of the villagers on the police action two days later.", "quote": "اعتدى رجال الشرطة علي بالضرب حين حاولت منعهم من الاعتداء على خالي الاب يوسف .. وضربوا النساء الاخريات", "rtl": "ar", "trans": "The policemen beat me when I tried to stop them from attacking my uncle, Father Yūsuf … and they beat the other women.", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "Sāra Ḥallūl, on 7 August 1972, when police cleared the sit-in; al-Ittiḥād, 11 August 1972, p. 5. The same report gives the police minister's reason, Shlomo Hillel's: the Israel Lands Administration, which claimed the village's houses and land, had asked for the people to be removed. National Library of Israel, nli.org.il."}], "more": ["Menachem Begin promised return on 29 July 1977; the Libaʾi committee (formed 7 Nov 1993, report 24 Dec 1995) proposed 600 dunams for each village and half-dunam house plots, never carried out (BADIL pp. 73–75)."]};

const SITES = [
  {id:"village", at:[35.4137, 33.0412], side:"right", phases:[
    ...perPeriod(200, 640, {name:"Birʿim (Jewish village)", state:"active", blurb:"Village with its synagogue. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(640, 1948, {name:"Kafr Birʿim", state:"active", blurb:"The village. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1948, 1954, {name:"Kafr Birʿim (emptied)", state:"ruin", blurb:"See the 1948 and 1953 stops.", known:"general", basis:"To anchor."}),
    ...perPeriod(1954, 2027, {name:"Kafr Birʿim (ruins and church)", state:"ruin", blurb:"Ruined village, church and synagogue park. Position: the church, OpenStreetMap (the ancient synagogue is about 300 m north).", known:"general", basis:"OpenStreetMap nodes 4825973255 (church) and 4825955190 (synagogue)."})
  ]},
  {id:"baram", at:[35.4300, 33.0560], side:"left", phases:[
    ...perPeriod(1949, 2027, {name:"Baram (kibbutz)", state:"active", blurb:"Kibbutz founded 1949 on part of the land. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:200, to:2027, name:"Kafr Birʿim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"كفر برعم Kafr Birʿim", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"כפר ברעם Kfar Baram", lang:"Hebrew", when:"Ancient and today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "birim", name: "Kafr Birʿim", title: "Kafr Birʿim through time",
  tri: [{t:"כפר ברעם", lang:"he"}, {t:"كفر برعم", lang:"ar"}, {t:"Kafr Birʿim"}],
  center: [35.420, 33.049], zoom: 14.2, start: 0.6,
  labelAt: [35.4155, 33.0440], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kafr Birʿim · Kfar Baram"
});
})();
