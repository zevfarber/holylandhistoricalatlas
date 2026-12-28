// Metulla / al-Mutilla: the Druze village on the ridge above the Ḥula valley, the moshava founded in 1896 on its land,
// the 1920 flight in the fighting of the French–Arab war, the border town, and the evacuation of 2023–2025.
// Started 21 Dec 2026 (first lean pass, city pipeline; Zev's request, 16 Dec). Hard items in brief metulla: the 1896
// departure of the Druze tenants (removal, bare frame), 1920 (removal, bare frame; twin of the borders map's dep1920),
// 2023–2025 evacuation (removal). Routine items in metulla-routine (HELD). Position: OpenStreetMap.
// PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"al-Mutilla (Druze village)", from:1800, to:1896, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A Druze village, al-Mutilla, stands on the ridge at the north end of the Ḥula valley; its people farm land held by an owner from outside the village (to anchor). When the village began is still being researched."},
  {name:"1896", from:1896, to:1897, exact:true, ruler:"The Ottoman Empire", tint:"#d6c2a0", note:"Baron Edmond de Rothschild's official buys the land of al-Mutilla from its absentee owner, and more than six hundred Druze leave the village, at a time when Ottoman troops are hunting Druze draft evaders. Yitzhak Epstein, a Jewish critic writing in 1907, says soldiers stood ready to arrest those who would not sign; the elders were paid, while many villagers refused to sell their homes. The Druze families' own words of the time are still to come."},
  {name:"Moshava", from:1896, to:1918, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Jewish settlers found the moshava of Metulla in 1896 on the bought land (to anchor)."},
  {name:"1920", from:1920, to:1921, exact:true, ruler:"Contested (French and Arab forces; the Allied zones)", tint:"#d6c2a0", note:"In the fighting between Arab rebels and French troops in the Upper Galilee, Metulla's settlers flee on 4 January 1920, and after the clash at Tel Ḥai the last of them leave on 3 March; rebels then take and burn the village, as a Shiʿi diarist of Nabatiyeh records. The settlers return from October 1920."},
  {name:"British", from:1921, to:1948, ruler:"French zone until 1923, then the British Mandate", tint:"#d8b4b4", note:"The border agreed between Britain and France (1920, marked 1923) puts Metulla inside Palestine, at its northern tip (to anchor)."},
  {name:"Israel", from:1948, to:2023, ruler:"Israel", tint:"#b4c6e0", note:"A border town on the Lebanese line. The ‘Good Fence’ crossing opens here in 1976 (to anchor). Popular culture and memory (to anchor)."},
  {name:"2023 evacuation", from:2023, to:2025, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"In October 2023, during the exchanges of fire with Hezbollah, Metulla's residents are evacuated under a government decision; about 8% are back by March 2025, 15% in April and 40% by October 2025, the lowest of the evacuated northern towns; the council head told the High Court in February 2025 that 70% of homes were damaged."},
  {name:"After the return", from:2025, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Residents return to Metulla from 2025 (to anchor)."}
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
PERIOD_ANCHORS[6] = {"site": "town", "status": "draft", shows:"Residents and the council head say that some 60 percent of the buildings were destroyed. An Israeli decision orders the border zone evacuated, and Hezbollah announces firing at Metulla.", "claim": "By November 2024 Metulla, a town of about 2,000, had stood empty since the Hezbollah shelling began in October 2023; its council head said most of its buildings were destroyed.", "quote": "more than 350 — or some 60 percent — of homes and other municipal buildings have been totally destroyed.", "where": "Council head David Azoulai and residents to AFP, in ‘In the ghost town of Metula, over 60% of buildings have been destroyed by Hezbollah’, The Times of Israel (AFP and ToI Staff), 10 November 2024. A resident, Galit Yosef, says she left on 16 October 2023.", "more": ["The government decision ordering the evacuation (number and date), official figures for those who returned in 2025, and Hezbollah's own statements on firing at Metulla are still being researched.", "Return figures: Calcalist 18 Mar 2025 (8%); Knesset committee 7–8 Apr 2025 (15%); Times of Israel 12 Oct 2025 (40%). Homes damaged: Metula Local Council v. Government, High Court, Feb 2025, via Knesset Research Center report 20871, p. 11."], "also": [{"quote": "תוכנית פעולה לאומית לביצוע פינוי אוכלוסייה בגזרת הצפון (5–0 ק\"מ מהגבול) וקליטתה", "rtl": true, "trans": "National action plan for evacuating the population of the northern sector (0–5 km from the border) and absorbing it", "transNote": "AI translation (Grok)", "where": "Israel government decision no. 975, 18 Oct 2023 (gov.il dec975-2023); Knesset Research Center report 20278 (12 Nov 2023) lists Metulla among the communities evacuated on 16 October."}, {"quote": "استهدف مجاهدو المقاومة الإسلامية يوم الأحد 02-06-2024، مستعمرة المطلة بالأسلحة الصاروخية المباشرة", "rtl": true, "trans": "the fighters of the Islamic Resistance targeted, on Sunday 2 June 2024, the settlement of al-Mutilla with direct rocket weapons", "transNote": "AI translation (Grok)", "where": "Hezbollah, statement of the Islamic Resistance, 2 June 2024 (mediarelations-lb.org post 18155)."}]};

PERIOD_ANCHORS[1] = {"site": "town", "status": "draft", shows:"Yitzhak Epstein wrote eleven years later that all the villagers signed and more than six hundred left their homes. A Lebanese scholar sums up their choice as one ‘between arrest and sale’.", "claim": "Yitzhak Epstein, a Jewish educator and critic of the colonies' land purchases, wrote in 1907 that an official came to al-Mutilla with gold while soldiers who had come to arrest Druze draft evaders stood ready to arrest those who would not sign, and that more than six hundred people then left. An Arabic study of 2024 by Faris Ishti tells the same events from the Druze and Lebanese side, as pressure from the Ottoman crackdown of 1895–96.", "quote": "מובן, שכולם חתמו על השטרות, ואחרי ימים מועטים עזבו יותר משש מאות נפש את כפר מולדתן", "rtl": true, "trans": "Naturally, all of them signed the deeds, and after a few days more than six hundred souls left their native village", "transNote": "AI translation (Grok)", "where": "Yitzhak Epstein, ‘She'elah ne'elamah’, HaShiloah 17 (1907), p. 197 (Project Ben-Yehuda 38385).", "also": [{"quote": "بين الاعتقال والبيع", "rtl": true, "trans": "between arrest and sale", "transNote": "AI translation (Grok)", "where": "Faris Ishti, ‘Intifāḍat al-Muṭilla (1878) wa-tadāʿiyātuhā al-istīṭāniyya’, Majallat al-Dirāsāt al-Filasṭīniyya 138 (2024), p. 61 (palestine-studies.org)."}], "more": ["Epstein adds that the village elders received fair payments, that many villagers refused to sell their houses and gardens at any price, and that a year later, after an Ottoman amnesty, Druze villagers complained of homes and vineyards they had not sold.", "The Druze families' own words of 1896 are still to come (Ishti cites the Beirut paper Lisān al-Ḥāl and family testimony)."]};
PERIOD_ANCHORS[3] = {"site": "town", "status": "draft", shows:"A diarist in Nabatiyeh saw the Jews of Metulla pass through on their flight to Sidon. A Hebrew newspaper reports about thirty farmers back by the end of October.", "claim": "A Shiʿi diarist in Nabatiyeh records that on the evening of 3 March 1920 a group of Jews of al-Mutilla and Zionist volunteers passed through on their way to Sidon, fleeing the rebels, and that the rebels occupied al-Mutilla and set it on fire. Jewish records show the settlers' return from October 1920.", "quote": "مساء أمس الأربعاء، مرّ بالنبطية في طريقهم إلى صيدا، جماعة من يهود المطلة ومتطوعة الصهيونيين، هاربين من وجه الثوار.", "rtl": true, "trans": "Yesterday evening, Wednesday, a group of the Jews of al-Mutilla and Zionist volunteers passed through Nabatiyeh on their way to Sidon, fleeing the rebels.", "transNote": "AI translation (Grok)", "where": "Shaykh Aḥmad Riḍā al-ʿĀmilī, Mudhakkirāt li-l-tārīkh: Ḥawādith Jabal ʿĀmil 1914–1922, ed. M. M. Jābir (Beirut 2009), p. 90, entry of 4 March 1920 (archive.org 1914-1922_202605).", "also": [{"quote": "בימים האחרונים התחילו חוזרים החיים אל המושבה. כשלושים אכרים כבר שבו אליה.", "rtl": true, "trans": "In recent days life has begun to return to the colony. About thirty farmers have already returned to it.", "transNote": "AI translation (Grok)", "where": "A. L. Yaffe, Haaretz, 31 Oct 1920, quoted in N. Rogel, Cathedra 22 (1982), p. 159 (Yad Ben-Zvi PDF). First flight on 4 January 1920 and the final departure on 3 March: Rogel, Cathedra 21 (1981), p. 135, and 22, p. 155."}]};

const SITES = [
  {id:"town", at:[35.57795, 33.27998], side:"left", phases:[
    ...perPeriod(1800, 1896, {name:"al-Mutilla (Druze village)", state:"active", blurb:"The Druze village on the ridge. Position: today's town (approximate).", known:"consensus", basis:"19th-century travellers and the Survey of Western Palestine (to cite)."}),
    ...perPeriod(1896, 2027, {name:"Metulla", state:"active", blurb:"The moshava founded in 1896, then the border town. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:1896, name:"al-Mutilla"},
  {from:1896, to:2027, name:"Metulla"}
];

const EXTENTS = [];

const NAMES = [
  {form:"المطلة al-Muṭilla", lang:"Arabic", when:"Ottoman", anchor:"‘The overlooking one’ (to cite)."},
  {form:"מטולה Metulla", lang:"Hebrew", when:"From 1896", anchor:"General knowledge."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "metulla", name: "Metulla", title: "Metulla through time",
  tri: [{t:"מטולה", lang:"he"}, {t:"المطلة", lang:"ar"}, {t:"Metulla"}],
  center: [35.5780, 33.2780], zoom: 13.6, start: 0.1, mapAt: [35.57795, 33.27998],
  labelAt: [35.5740, 33.2830], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "al-Mutilla · Metulla"
});
})();
