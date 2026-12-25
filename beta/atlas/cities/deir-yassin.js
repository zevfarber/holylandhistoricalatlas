// Deir Yassin: an Arab village west of Jerusalem, across a valley from the Jewish neighbourhood of Givat Shaul; attacked by
// Irgun and Lehi forces on 9 April 1948 and emptied; its surviving buildings became the Kfar Shaul mental health centre.
// Started 23 Dec 2026 (first lean pass, city pipeline, round 1). ZEV (11 Dec): very, very sensitive; DYNAMITE rule: the 1948
// stop is a bare frame, no claims, until every account is anchored in its own words (survivors; Kanaʿana/Bir Zeit 1987;
// Irgun/Lehi and Haganah reports; Tauber 2017/2021; Morris; Milstein). Tauber gets full play but no more weight than others.
// Hard items in brief deir-yassin; routine in deir-yassin-routine (HELD). Position approximate (Wikipedia). No quotes from memory.
(function(){

const STOPS = [
  {name:"Ottoman village", from:1800, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Deir Yassin is a small village on a hill west of Jerusalem (19th-century surveys, to anchor). When it began is still being researched."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"A village of stone-cutters and farmers, across the valley from the Jewish neighbourhood of Givat Shaul, founded in 1906 (to anchor). Its population in 1945 is to anchor."},
  {name:"9 April 1948", from:1948, to:1949, exact:true, ruler:"War, at the end of the British Mandate", tint:"#d6c2a0", note:"On 9 April 1948 forces of the Irgun and Lehi attack Deir Yassin, and by the end of the day the village is emptied of its people: some flee to the hills and nearby villages, others are taken prisoner and driven through Jewish Jerusalem before being let go. How many died, and whether it was a massacre or a battle in which many civilians were killed, has been argued ever since. The cards give each side in its own words from the days after: the village mukhtar and the Arab Higher Committee, the Irgun and Lehi, the Haganah and the Jewish Agency, and British and American officials. Survivors' later testimonies are still being researched."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Many of the village's stone buildings stand inside the grounds of the Kfar Shaul mental health centre, opened in the 1950s (to anchor). Jerusalem's Har Nof and Givat Shaul neighbourhoods grow around them. Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "village", "status": "draft", "claim": "The village's mukhtar, Muḥammad Ismāʿīl Sammūr, at the paper's Jerusalem office five days later; the paper gives his words in the third person.", "quote": "لقد قتل السفاحون زوجته المرضعة مع ولديها الصغيرين وعمر الاول ثلاث سنوات والثاني سنة واحدة رمياً بالرصاص ثم أخذوا حلى المرأة القتيل، كما ذبحوا شقيق المختار كذبح النعاج، وأخذوا أمتعة ومفروشات البيت.", "rtl": true, "trans": "The butchers shot dead his nursing wife with her two small children, one three years old and the other one year old, then took the dead woman's jewellery; they also slaughtered the mukhtar's brother as sheep are slaughtered, and took the belongings and furnishings of the house.", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "al-Difāʿ (Jaffa), 15 April 1948, p. 2. National Library of Israel, nli.org.il.", "also": [{"claim": "The Arab Higher Committee: its secretary, Dr Ḥusayn Fakhrī al-Khālidī, at a press conference in Jerusalem on 11 April.", "quote": "لقد انقض اليهود على القرية واعملوا في سكانها التقتيل والذبح، ولم ينج منهم الا الشباب الذين استعملوا جميع وسائل المقاومة. وقد ذبح ٢٥٠ شخصاً من القرية بجميع انواع الاسلحة والقنابل.", "rtl": true, "trans": "The Jews fell upon the village and set about killing and slaughtering its people; only the young men escaped, who used every means of resistance. 250 people of the village were slaughtered with all kinds of weapons and bombs.", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "al-Difāʿ, 12 April 1948, p. 1. The same report says the village had a non-aggression agreement with its Jewish neighbours, and that 150 women and children were put on trucks and driven round the Jewish quarters. National Library of Israel."}, {"claim": "The Irgun and Lehi, in their communiqué of 9 April (received 11:50 a.m.), as printed the next issue.", "quote": "בדיר־יסין התרכזה כנופיה חזקה שהטרידה בצליפה את השכונות העבריות במערב העיר. […] בשעת ההתקפה נמסרה הודעה ברמקול שעל הנשים והילדים לעזוב מיד את המקום ולמצוא מקלט במדרונות ההר. נשים וילדים רבים הצילו ע״י כך את נפשם.", "rtl": true, "trans": "In Deir Yassin a strong gang was concentrated, which harassed the Hebrew neighbourhoods in the west of the city with sniping. […] During the attack an announcement was made by loudspeaker that the women and children must leave the place at once and find shelter on the slopes of the hill. Many women and children saved their lives in this way.", "transNote": "AI translation (Claude), not yet checked against the edition", "where": "Irgun and Lehi communiqué, in ha-Boker (Tel Aviv), 11 April 1948, p. 1, under the headline ‘אצ״ל ולח״י כבשו את דיר־יאסין ליד ירושלים’, subheaded ‘more than 200 Arab dead reported; 4 Jews fell and 34 were wounded’. National Library of Israel."}, {"claim": "The Haganah's commander in Jerusalem, in a statement the same weekend.", "quote": "מפקד ההגנה בירושלים מודיע כי הכפר דיר יאסין לא השתתף בהתקפות על ירושלים העברית והיה אחד המקומות הערביים המעטים שלא נתן דריסת רגל לכנופיות הפולשים", "rtl": true, "trans": "The Haganah commander in Jerusalem announces that the village of Deir Yassin did not take part in the attacks on Hebrew Jerusalem, and was one of the few Arab places that gave no foothold to the invading gangs.", "transNote": "AI translation (Claude), not yet checked against the edition", "where": "ha-Boker, 12 April 1948, p. 1 (also Maʿariv, 11 April 1948). National Library of Israel."}, {"claim": "The Jewish Agency's executive, through its official spokesman in Jerusalem.", "quote": "הנהלת הסוכנות היהודית קיבלה עתה פרטים מלאים יותר על כיבוש הכפר דיר־יאסין בידי הקבוצות הפורשות ועליה להביע את רגשי זועתה ובחילתה מהמעשה הברברי.", "rtl": true, "trans": "The executive of the Jewish Agency has now received fuller details of the capture of the village of Deir Yassin by the dissident groups, and must express its feelings of horror and disgust at the barbarous deed.", "transNote": "AI translation (Claude), not yet checked against the edition", "where": "ha-Boker, 12 April 1948, p. 1, ‘הסוכנות מגנה מעשה דיר־יאסין’. The statement goes on to list Arab attacks on Jews and says they cannot justify cruelty by Jews. National Library of Israel."}, {"claim": "The British government, three days after, on the High Commissioner's first report.", "quote": "In a Press conference given by a Jewish spokesman for the Irgun Zvai Leumi and Stern Group near Jerusalem in the evening of 9th April to American and Jewish correspondents, it was claimed that of the 700 Arab inhabitants of the village [200] had been killed, approximately half of whom were women and children, and 200 wounded. One hundred and forty had been taken prisoner, removed to Jerusalem and later released. The remainder escaped into the hills.", "where": "Arthur Creech Jones, Colonial Secretary, House of Commons, 12 April 1948, Hansard vol. 449 cols 627–628 (api.parliament.uk). The online text reads ‘zoo’ for the number, a scanning error."}, {"claim": "The United States consul general in Jerusalem, Thomas Wasson, to Washington.", "quote": "Attackers killed 250 persons of whom half, by their own admission to American correspondents, were women and children.", "where": "Wasson to the Secretary of State, 13 April 1948, Foreign Relations of the United States 1948, vol. V part 2, doc. 145 (history.state.gov)."}, {"claim": "ʿĀrif al-ʿĀrif, the Palestinian historian, from what the village's elders told him.", "quote": "حدثني فريق من شيوخ دير يسن ان اليهود قتلوا في ذلك اليوم مئة وعشرة اشخاص بينهم سبعة من الشبان المسلحين الذين دافعوا عن القرية وقتلوا في المعركة، واما الباقون (١٠٣) فقد قتلوهم في منازلهم. وهم الذين لم يستطيعوا الهرب من القرية واكثرهم شيوخ ونساء واطفال", "rtl": true, "trans": "A group of the elders of Deir Yassin told me that the Jews killed 110 people that day, among them seven of the armed young men who defended the village and were killed in the battle. The others (103) they killed in their homes. They were those who could not flee the village, and most of them were old people, women and children.", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "ʿĀrif al-ʿĀrif, al-Nakba, vol. I, p. 173 (scan, palestineremembered.com). On p. 171 he gives about 85 armed men in the village and the non-aggression agreement with Givat Shaul; on p. 174, the survivors' stories spreading fear and flight."}], "more": ["How many died: the Irgun and Lehi claimed over 200 (ha-Boker) or 240 (ʿAl ha-Mishmar, 11 April 1948); the Arab Higher Committee 250; the village elders 110 (al-ʿĀrif). Later counts by Kanaʿana and Zitawi (Bir Zeit, 1987) and by Eliezer Tauber (2017) are still being checked page by page.", "What the argument is about, in Eliezer Tauber's words: whether the attackers committed a massacre, as the Arabs, the Haganah and some Western writers said, or whether it was a legitimate battle that ended in the deaths of many civilians, as the Irgun and Lehi said (דיר יאסין: סוף המיתוס, 2017, p. 9). His own answer is in the English title, The Massacre That Never Was (2021). Benny Morris, Uri Milstein and Walid Khalidi give other readings (pages still being researched).", "Still being researched: survivors' testimonies (Bir Zeit, 1987; oral histories), the Red Cross delegate Jacques de Reynier, Begin's and Lehi's later accounts, Haganah intelligence reports."]};

const SITES = [
  {id:"village", at:[35.1786, 31.7865], side:"right", phases:[
    ...perPeriod(1800, 1948, {name:"Deir Yassin", state:"active", blurb:"The village. Position approximate (Wikipedia coordinates).", known:"consensus", basis:"Surveys and Mandate statistics (to cite)."}),
    ...perPeriod(1948, 1949, {name:"Deir Yassin (1948)", state:"ruin", blurb:"See the 9 April 1948 stop.", known:"general", basis:"Anchored on the 9 April 1948 card."}),
    ...perPeriod(1949, 2027, {name:"Kfar Shaul (former Deir Yassin)", state:"active", blurb:"Village buildings inside a hospital's grounds. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1949, name:"Deir Yassin"},
  {from:1949, to:2027, name:"Deir Yassin (Kfar Shaul)"}
];

const EXTENTS = [];

const NAMES = [
  {form:"دير ياسين Dayr Yāsīn", lang:"Arabic", when:"Ottoman to 1948", anchor:"The village (to cite)."},
  {form:"דיר יאסין Deir Yassin", lang:"Hebrew", when:"Used today", anchor:"To cite."},
  {form:"כפר שאול Kfar Shaul", lang:"Hebrew", when:"From the 1950s (hospital, later neighbourhood)", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "deir-yassin", name: "Deir Yassin", title: "Deir Yassin through time",
  tri: [{t:"דיר יאסין", lang:"he"}, {t:"دير ياسين", lang:"ar"}, {t:"Deir Yassin"}],
  center: [35.1786, 31.7865], zoom: 15.2, start: 0.5,
  labelAt: [35.1786, 31.7865], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Deir Yassin · Kfar Shaul"
});
})();
