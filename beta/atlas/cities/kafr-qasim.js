// Kafr Qasim: Arab town on the edge of the Sharon plain, on the 1949 armistice line east of Petah Tikva. An Ottoman
// village; front line in 1948 (Iraqi, then Jordanian forces); passed to Israel under the armistice with Jordan (1949);
// military rule to 1966. On 29 October 1956, the first day of the Sinai war, Border Police shot villagers returning
// home after a curfew: own event stop, DYNAMITE (bare frame until every side is anchored). Not a removal stop: the
// alleged plan to expel the Triangle's people ("Hafarferet") is asked in the brief.
// Started 25 Dec 2026 (first lean pass, city pipeline; Zev asked for it, 25 Dec). PERIOD_ANCHORS all null.
// 25 Dec 2026: Claude research applied; 1956 stop live (survivor, court, officers). No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the first hills east of the Sharon plain, by the old road from Jaffa to Nablus (to anchor). Ottoman registers and 19th-century travellers record it (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Tulkarm district)", tint:"#d8b4b4", note:"A farming village of the Tulkarm district; the Jewish towns of Petah Tikva and Rosh HaAyin lie to the west (figures to anchor)."},
  {name:"War and Jordan", from:1948, to:1949, exact:true, ruler:"War; Iraqi, then Jordanian forces hold the village", tint:"#d6c2a0", note:"In 1948 the front line runs just west of the village, held by Iraqi and then Jordanian forces (to anchor). Kafr Qasim's people stay."},
  {name:"Handed to Israel", from:1949, to:1950, exact:true, ruler:"Israel (under the armistice with Jordan)", tint:"#d6c2a0", note:"Under the armistice agreement of April 1949 between Israel and Jordan, the village passes to Israel with the other villages of the ‘Triangle’ (to anchor). Its people stay and become citizens under military rule; much of their land lies on the other side or is taken (to anchor)."},
  {name:"Military rule", from:1950, to:1956, exactFrom:true, ruler:"Israel (military government)", tint:"#b4c6e0", note:"The village lives under military government, with permits for travel and work, as do the other Arab towns of Israel (to anchor)."},
  {name:"29 October 1956", from:1956, to:1957, exact:true, event:true, ruler:"Israel (military government)", tint:"#d6c2a0", note:"On 29 October 1956, the first day of the Sinai war, the army puts the Arab villages by the Jordanian line under a curfew from 5 in the evening. Villagers of Kafr Qasim coming home from work have not heard of it. At the entrances to the village Border Police stop them group by group and shoot them. An Israeli military court counts 47 villagers killed, among them nine women and 17 children and youths; the village counts 49. Survivors tell how the police asked where they were from and then opened fire. The officers gave differing accounts of the order: the brigade commander said he had ordered fire only against rioting or mass breaking of the curfew, the battalion commander that he was told to shoot anyone outside."},
  {name:"Israel", from:1957, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Prime Minister David Ben-Gurion appoints a commission of inquiry under Judge Binyamin Zohar. In 1957–58 a military court tries eleven Border Police and convicts eight of murder; the battalion commander, Major Shmuel Malinki, and Lieutenant Gavriel Dahan are convicted for 43 of the dead, and sentences run from 7 to 17 years. The court rules that over a manifestly unlawful order ‘a black flag’ flies, and that such an order must not be obeyed. A reconciliation ceremony (sulḥa) is held in 1957 (to anchor). Military rule ends in 1966 (to anchor). The town marks the day every year; in 2007 President Shimon Peres speaks of a very serious event ‘that we greatly regret’. Kafr Qasim becomes a city in 2008 (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[5] = {"site": "town", "status": "draft", shows:"Two survivors describe being shot at on the way home. The military court ruled that such an order flies a black flag that says ‘Forbidden!’. The two commanders gave different versions of the order, and Nimrod Lampert says that it was clearly an order to murder.", "claim": "A survivor, Saleh Khalil Issa, 18 in 1956, returning on his bicycle with a dozen other workers just after 5 p.m.", "quote": "They told us to get off our bikes and form a line. The commander asked where we were from. When we replied ‘Kafr Qassem’, he took three steps back and told his colleagues, ‘Cut them down!’", "where": "Saleh Khalil Issa, interviewed by Jonathan Cook, ‘Message of massacre lives on for Palestinians’, Counterpunch, 30 October 2008 (jonathan-cook.net).", "also": [{"claim": "A survivor in his own words seven months later: ʿAbdallah Asmar Budayr, the first eyewitness before the military court in Jerusalem. He came back from the quarries at 4:55 p.m. and was shot at from about eight metres.", "quote": "لم يسألنا افراد شرطة الحدود شيئا.. فالرصاص هو الذي تكلم ولا شيء اكثر … فسقطت على الارض وانطلقت الرصاصات من فوقي وتظاهرت بأنني ميت وتدحرجت إلى جانب الطريق ولكن أطلق الرصاص علي ثانية وسمعت أحدهم يقول، \"خسارة فيه الرصاص ألا ترى كيف يتدحرج\"؟", "rtl": "ar", "trans": "The men of the Border Police did not ask us anything. It was the bullets that spoke, and nothing more. … I fell to the ground and the bullets went over me. I pretended to be dead and rolled to the side of the road, but I was shot at again, and I heard one of them say: ‘A waste of a bullet. Don't you see how he is rolling?’", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "ʿAbdallah Asmar Budayr, as reported in Arabic by al-Ittiḥād (Haifa, the Communist Party's Arabic paper), 21 May 1957, p. 4, under the headline «شهود العيان من كفر قاسم يصفون تفاصيل المجزرة المروعة» (‘Eyewitnesses from Kafr Qasim describe the details of the terrible massacre’). National Library of Israel, nli.org.il."}, {"claim": "The Israeli military court of the Central District, on the order the police carried out.", "quote": "סימן היכרה של פקודה 'בלתי חוקית בעליל' - מן הדין שיתנוסס כדגל שחור מעל לפקודה הנתונה, ככתובת אזהרה האומרת: 'אסור!'", "rtl": true, "trans": "The mark of a ‘manifestly unlawful’ order is that a black flag should fly over the order given, like a warning sign that says: ‘Forbidden!’", "transNote": "AI translation (Claude)", "where": "Verdict of the Military Court, Central District, in the Kafr Qasim case (1958), as quoted in Israel Defense Forces, ‘פרשת כפר קאסם – מבחן הדגל השחור’, in עשור שני 1958–1967, pp. 48–49 (idf.il)."}, {"claim": "The same IDF account of the two officers' versions of the order.", "quote": "לדברי אל\"ם שדמי, הוא הורה למלינקי לפתוח באש רק במקרה של התפרעות או הפרת עוצר המונית, ואילו לגרסת מלינקי הורה לו שדמי לירות בכל מי שיעזוב את ביתו בשעת העוצר", "rtl": true, "trans": "According to Colonel Shadmi, he ordered Malinki to open fire only in case of rioting or mass breaking of the curfew, whereas in Malinki's version Shadmi ordered him to shoot anyone who left his home during the curfew.", "transNote": "AI translation (Claude)", "where": "IDF, same publication, p. 48."}, {"claim": "A Border Police officer who refused to carry out the order in the nearby village of Kafr Bara, Lieutenant Nimrod Lampert, recalling Malinki's briefing.", "quote": "it would be desirable to have a few people killed in each village … It was also clear to me that Malinki’s order was effectively to murder people in cold blood.", "where": "Nimrod Lampert, interviewed by Jonathan Cook, Counterpunch, 30 October 2008."}], "more": ["Numbers: the indictment and court, 47 dead, ‘בהם תשע נשים ו־17 ילדים ונערים’ (IDF publication, p. 48); a Jewish-Arab committee in 1976, 49 victims (‘כפר קאסם 1956–1976’, ed. Yosef Algazi, marxists.org); the village and later reports count 49, including an unborn child.", "Trial transcripts opened in 2022 at the request of the historian Adam Raz (Akevot) are reported to link the curfew to a wartime plan for the Triangle's Arabs (‘Mole’, Hebrew Ḥafarferet), which Shadmi is said to have connected with the killings (Asharq Al-Awsat, 30 July 2022, summary; wording not seen here). Whether such a plan aimed at expulsion is still being researched; the stop is an event, not a removal.", "Nathan Alterman, ‘The Seventh Column’, Davar, 7 December 1956: a society in which such a thing does not shake the chairs of commanders cannot be (poem quoted by the IDF publication)."]};
PERIOD_ANCHORS[6] = {"site": "town", "status": "draft", shows:"The army's own history counts eight men convicted of murder and three acquitted. An Arabic newspaper reports the village's call for a strike on the first anniversary.", "claim": "The IDF's own history of the trial.", "quote": "בתום משפט הוכחות ממושך, שלוּוָה בהתעניינות ציבורית רבה, הרשיע בית הדין שמונה מהנאשמים ברצח, וזיכה שלושה מהם.", "rtl": true, "trans": "At the end of a long trial of evidence, followed with great public interest, the court convicted eight of the accused of murder and acquitted three.", "transNote": "AI translation (Claude)", "where": "IDF, ‘פרשת כפר קאסם – מבחן הדגל השחור’, in עשור שני 1958–1967, p. 48 (idf.il).", "also": [{"claim": "The village itself, before the first anniversary: its committee calls a strike and a day of mourning.", "quote": "قررت لجنة كفر قاسم الشعبية التي اجتمعت يوم الثلاثاء الماضي ان تدعو الجماهير العربية للاضراب في يوم مرور سنة على مجزرة كفر قاسم في ٢٩ تشرين الاول الحالي", "rtl": "ar", "trans": "The people's committee of Kafr Qasim, which met last Tuesday, decided to call on the Arab public to strike on the day that marks a year since the Kafr Qasim massacre, this 29 October.", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "al-Ittiḥād (Haifa), 11 October 1957, p. 1. The same report says the villagers ‘who wear black are asking what has become of the military court’ that heard the case («الذين يلبسون السواد يتساءلون ماذا حل بالمحكمة العسكرية»). National Library of Israel, nli.org.il."}], "more": ["Same page: Malinki and Dahan convicted for 43 of the dead, Ofer for 41; sentences 7 to 17 years. On appeal (court under Moshe Landau) some convictions were reduced to attempted murder. Shadmi's own trial (1959) and its token fine: still being researched.", "President Shimon Peres in Kafr Qasim, December 2007: ‘in the past a very serious event occurred that we greatly regret’ (as reported by Jonathan Cook, 2008)."]};

const SITES = [
  {id:"town", at:[34.9753, 32.1152], side:"right", phases:[
    ...perPeriod(1500, 1949, {name:"Kafr Qāsim", state:"active", blurb:"The village on the hills east of the Sharon plain. Position: OpenStreetMap.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Kafr Qasim", state:"active", blurb:"Arab town in Israel, a city from 2008. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:2027, name:"Kafr Qasim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"كفر قاسم Kafr Qāsim", lang:"Arabic", when:"Ottoman period to today", anchor:"To cite."},
  {form:"כפר קאסם Kfar Qasem", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "kafr-qasim", name: "Kafr Qasim", title: "Kafr Qasim through time",
  tri: [{t:"כפר קאסם", lang:"he"}, {t:"كفر قاسم", lang:"ar"}, {t:"Kafr Qasim"}],
  center: [34.975, 32.115], zoom: 13.2, start: 0.75,
  labelAt: [34.9753, 32.1180], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kafr Qasim · كفر قاسم · כפר קאסם"
});
})();
