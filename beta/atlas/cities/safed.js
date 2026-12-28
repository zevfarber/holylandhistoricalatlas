// Safed / Ṣafad / Tsfat: a Galilee hilltop with a Crusader and Mamluk citadel, a Mamluk provincial capital, the 16th-century centre
// of Jewish learning, a mixed town under the Mandate, and an Israeli town since 1948. Started 12 Dec 2026 (first lean pass, pipeline).
// Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/safed.md). Never fill quotes in from memory.
// The flight / expulsion of Safed's Arab majority in May 1948 gets its own stop (Zev, 10 Dec), shown only as a bare frame until each
// side's account is anchored; no unanchored or one-sided claim (Zev, 11 Dec).
(function(){

const STOPS = [
  {name:"Village", from:-100, to:1100, ruler:"The Hasmoneans, Rome, Byzantium, then the caliphates", tint:"#c5b1d8", note:"A village stands on the hilltop. The Jerusalem Talmud names Tsfat as one of the hilltops where fires were lit to announce the new month."},
  {name:"Crusader", from:1100, to:1266, ruler:"The Kingdom of Jerusalem (with Ayyubid rule 1188–1240)", tint:"#d4c5a0", note:"The Crusaders build a castle on the summit, which passes to the Knights Templar. Saladin takes it in 1188; the Templars rebuild it after 1240 as one of the largest castles in the land."},
  {name:"Mamluk", from:1266, to:1517, ruler:"The Mamluk Sultanate (Safad is the capital of a province)", tint:"#c9d6a6", note:"Sultan Baybars takes the castle in 1266, rebuilds it, and makes Safad the seat of a province of northern Palestine. A Muslim town grows below the citadel, with a Jewish community."},
  {name:"Ottoman", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"In the 16th century Jews from Spain make Safed a centre of Jewish learning and mysticism: Joseph Karo writes the Shulchan Arukh here, Isaac Luria teaches here, and a Hebrew press prints books. Earthquakes in 1759 and 1837 destroy much of the town."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Safed is a mixed town: most of its people are Muslim Arabs, with a Jewish quarter on the western slope. In the riots of August 1929 Jews of Safed are killed."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In May 1948 Jewish forces take Safed. Its Arab people, the majority of the town, flee or are driven out, and they do not return. How and why this happened is told differently; each side's account is on the card, in its own words."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Safed becomes a Jewish town of immigrants, with an artists' colony in the old Arab quarter. It has some 38,000 people."}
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

const PERIOD_ANCHORS = [
  {site:"citadel", status:"draft",
   shows:"The Jerusalem Talmud mentions Safed as a place from which signal fires could be seen.", claim:"The Jerusalem Talmud names Safed (Tsfat) as a hilltop from which the beacons announcing the new month could be seen.",
   quote:"\u05e8' \u05d6\u05e2\u05d9\u05e8\u05d0 \u05d1\u05e2\u05d0 \u05e7\u05d5\u05de\u05d9 \u05e8' \u05d0\u05d1\u05d4\u05d5 \u05d0\u05d9\u05dc\u05d9\u05df \u05d3\u05d7\u05de\u05d9\u05d9\u05df \u05e6\u05e4\u05ea \u05de\u05d4\u05d5 \u05d3\u05d9\u05e1\u05d1\u05d5\u05df \u05d0\"\u05dc \u05e8\u05d1\u05d9 \u05d1\u05d9\u05d8\u05dc \u05d0\u05ea \u05d4\u05de\u05e9\u05d5\u05d0\u05d5\u05ea \u05e6\u05e4\u05ea \u05dc\u05de\u05d4 \u05de\u05e1\u05d1\u05d4", rtl:"rtl",
   trans:"R. Zeira asked before R. Abbahu: those who see Safed, may they light [the beacon]? He said to him: Rabbi abolished the beacons; why would Safed light?", transNote:"AI translation (Grok)",
   where:"Jerusalem Talmud, Rosh Hashanah 2 (Vilna 58a/b; halakhah and folio to check), Hebrew text via Wikisource. The text is of the 3rd–5th centuries CE.",
   more:[], alt:""},
  null,
  null,
  null,
  {site:"arabq", status:"draft",
   shows:"In 1945 Safad had 11,930 people, about three in four of them Muslim and one in five Jewish.", claim:"In 1945 the Mandate government counted 11,930 people in the town of Safad: 9,100 Muslims, 2,400 Jews and 430 others, with 910 more on its rural lands.",
   quote:"Safad (Urban): Moslems 9,100; Jews 2,400; Others 430; Total 11,930. Safad (Rural): Moslems 910; Total 910", rtl:"", trans:"",
   where:"Government of Palestine, Village Statistics 1945, Safad Sub-District (p. 71 per Nazzal; printed page to check). Table entries set out in one line. Public domain; copy on Wikimedia Commons.",
   more:[], alt:""},
  {site:"arabq", status:"draft", contested:true,
   shows:"Israeli, Arab and private accounts agree that the Arab quarters fell around 10 May and that their people fled. A fighter and the Arab commander's report also tell of missing leaders and soldiers who ran.", claim:"On the night of 10–11 May 1948 Palmach forces took the Arab quarters of Safed, after a month in which Arab forces held the citadel and besieged the Jewish quarter. The Arab majority of the town fled during and just before the battle and did not return. Each side tells it in its own words below.",
   quote:"\u05d4\u05ea\u05e7\u05e4\u05ea \u05d4\u05e4\u05dc\u05de\"\u05d7 \u05d7\u05d5\u05d3\u05e9\u05d4 \u05d1\u05dc\u05d9\u05dc 11/10 \u05d1\u05de\u05d0\u05d9, \u05d5\u05dc\u05d0\u05d7\u05e8 \u05e7\u05e8\u05d1 \u05e7\u05e9\u05d4 \u05e0\u05ea\u05e4\u05e1\u05d5 \u05e0\u05e7\u05d5\u05d3\u05d5\u05ea \u05d4\u05de\u05e4\u05ea\u05d7 \u05d1\u05e2\u05d9\u05e8. \u05d4\u05db\u05d9\u05d1\u05d5\u05e9 \u05d4\u05d5\u05e9\u05dc\u05dd \u05dc\u05de\u05d7\u05e8\u05ea \u05d4\u05d9\u05d5\u05dd \u05ea\u05d5\u05da \u05de\u05e0\u05d5\u05e1\u05d4 \u05e9\u05dc \u05e2\u05e8\u05d1\u05d9\u05d9 \u05e6\u05e4\u05ea, \u05d5\u05e2\u05de\u05dd \u05e2\u05e8\u05d1\u05d9\u05d9 \u05d4\u05d7\u05d5\u05dc\u05d4.", rtl:"rtl",
   trans:"The Palmach attack was renewed on the night of 10/11 May, and after a hard battle the key points in the town were taken. The conquest was completed the next day amid the flight of the Arabs of Safed, and with them the Arabs of the Hula.", transNote:"AI translation (Grok)",
   where:"Haganah Heritage site, ‘The defence of Safed and its conquest, 10–12/5/48’ (later institutional text, not a 1948 document).",
   also:[{"quote": "במיוחד ניכרת השפעת נפילתם של כפרים גדולים, מרכזים או ערים ומצודות המרכזים סביבם ישובים רבים. נפילת טבריה, צפת, צמח, יפו, חיפה ועכו שפעה אחריה גלי הגירה רבים ביותר.", "rtl": "rtl", "trans": "Especially noticeable is the effect of the fall of large villages, centres, or towns and fortresses with many settlements around them. The fall of Tiberias, Safed, Samakh, Jaffa, Haifa and Acre brought in its wake very many waves of migration.", "transNote": "AI translation (Grok)", "where": "IDF Intelligence Service (Arab Section), report on Arab migration 1 Dec 1947 – 1 June 1948, 30 June 1948, p. 5 (published by Akevot). Its table: Safed, 10.5, occupied; to Beirut, Damascus, Hauran; ‘critical impact on the vicinity’."}, {"quote": "הלילה התקיפו 3 פלוגות את צפת, תפסו המצודה מלבד הפיסגה שם עומד פיל-בוכס ובו ערבים.", "rtl": "rtl", "trans": "Tonight 3 companies attacked Safed and took the citadel, except the summit, where there is a pillbox with Arabs in it.", "transNote": "AI translation (Grok)", "where": "David Ben-Gurion, war diary, 7 May 1948 (Ben-Gurion Archive, online transcription). On 11 May: ‘Much weaponry was captured in Safed.’"}, {"quote": "On the night of the attack, the responsible Arab commanders: Shishakh, Sari Fnaish, Ihsan Kamlamaz (trainer of the local militia); were out of the city. We did not have a unified command. Everyone fought on his own... The people of Safad began to flee in panic. ... It was raining hard. We knew we could not sustain the defence of our city alone and so by midnight decided to retreat.", "rtl": "", "trans": "", "where": "Usāmah al-Naqīb, physician and member of the Safad militia, interviewed in Damascus, 30 April 1973, in Nafez Nazzal, The Palestinian Exodus from Galilee, 1948 (Beirut: IPS, 1978), p. 41. English as published by Nazzal; the Arabic of the interview was not seen."}, {"quote": "مساء ذلك اليوم، الحادي عشر من أيار/مايو، وردت أخبار مع القادمين، أن المواقع جميعها سقطت في أيدي اليهود، وأن المدينة بدأت تخلو من السكان.", "rtl": "rtl", "trans": "On the evening of that day, 11 May, news came with the arrivals that all the positions had fallen into the hands of the Jews and that the city was beginning to empty of its inhabitants.", "transNote": "AI translation (Grok)", "where": "ʿAbdallāh al-Dannān (a child in Safed in 1948), interviewed by Fāyiz Sārah, Damascus, February 1998, Majallat al-Dirāsāt al-Filasṭīniyya 9, no. 34 (1998), p. 140 ff. Earlier in the account the family debates staying, ‘and if the Jews enter and begin slaughtering and killing?’, and decides that leaving is unavoidable; he says some favoured getting civilians out because Jewish shelling hit homes and unarmed people."}, {"quote": "يقول الشيشكلي في تقريره ان اليهود بدأوا هجومهم الاخير على صفد في الساعة التاسعة والدقيقة ١٥ من ليلة ٩-١٠/٥/١٩٤٨ وانهم استولوا على القلعة ، فانهزم منها جنود السرية الجديدة من السرايا التابعة لفوج اليرموك الرابع ، وتبعهم سكان المدينة", "rtl": "ar", "trans": "al-Shishakli says in his report that the Jews began their last attack on Safed at 9:15 on the night of 9–10 May 1948 and seized the citadel; the soldiers of the new company of the Fourth Yarmuk Regiment fled from it, and the people of the city followed them", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "The report of Adib al-Shishakli, the Arab Liberation Army's commander in the region, as summarised by ʿĀrif al-ʿĀrif, al-Nakba, vol. 1, p. 308 (scan on Palestine Remembered). A Palestinian historian, writing in the 1950s. On the same page he writes that al-Shishakli ordered the garrison to withdraw before dawn on 10 May. His dates run a day earlier than the Israeli account's."}],
   more:["Before the battle: the British left Safed about 16 April 1948 and handed the citadel and police posts to the Arab side (Haganah Heritage site; militia member Fayiz Qadurah in Nazzal p. 40: ‘we occupied all the city's strategic positions’). The Jewish quarter was besieged; a Palmach platoon entered it on 14 April. Both sides describe the siege: Palmach Museum database items 5795–5797; an Arab guard order of 28 April 1948 assigns a ‘Jewish quarter zone’ (reproduced in Abbasi, Cathedra 142?, p. 132).", "Arab command papers (in Hebrew translation in Abbasi, from Israel State Archives files): after the failed attack of 6 May al-ʿAẓm wrote to Shishakli that the soldiers were exhausted and fleeing and ‘the inhabitants are fleeing’; on 10 May the commander in Safed reported ‘they captured everything’. The Arabic originals were not seen.", "The Davidka mortar: the Palmach Museum says its shelling ‘always had an effective psychological influence’; Nazzal (p. 41) says its noise ‘left the people of Safad in a state of shock’.", "Date of the fall: night of 10–11 May 1948 (Haganah site, IDF table, Nazzal: 10 May; al-Dannān: 11–12 May). JTA reported on 9 May, before the final battle, that ‘the major part of Safad's 8,000 Arabs have left for Transjordan’; this probably reflects early flight or the villages around.", "Not yet seen: Yigal Allon's own words on the ‘whispering’ campaign (Hebrew original), Davar and the Arab press of May 1948 (Filastin, al-Difaʿ), Operation Yiftah orders, ʿĀrif al-ʿĀrif's al-Nakba on Safad, British records of the withdrawal. Scholarship: Nazzal 1978 pp. 15–16, 39–44; M. Abbasi, ‘Safed in the War of Independence: a re-examination’, Cathedra 142 (issue to check), pp. 115 ff.; Morris, Khalidi, Gelber not yet read for this card."],
   alt:""},
  null
];

const SITES = [
  {id:"citadel", at:[35.4985, 32.9660], side:"left", phases:[
    ...perPeriod(-100, 1100, {name:"Hilltop village", state:"active", blurb:"The early village on the summit. Position approximate.", known:"consensus", basis:"Jerusalem Talmud (to quote); excavations (to cite)."}),
    ...perPeriod(1100, 1266, {name:"Templar castle", state:"active", blurb:"Crusader castle on the summit, rebuilt by the Templars after 1240.", known:"consensus", basis:"De constructione castri Saphet (to quote)."}),
    ...perPeriod(1266, 1517, {name:"Mamluk citadel", state:"active", blurb:"Baybars' citadel, seat of the province.", known:"consensus", basis:"Mamluk chronicles (to quote)."}),
    ...perPeriod(1517, 2027, {name:"Citadel (ruin)", state:"ruin", blurb:"Ruined by the earthquakes; now a park on the summit.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"jewish", at:[35.4925, 32.9650], side:"left", phases:[
    ...perPeriod(1500, 1948, {name:"Jewish quarter", state:"active", blurb:"The synagogues of Karo and Luria's circle. Position approximate.", known:"consensus", basis:"Ottoman registers; synagogues themselves (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Old Jewish quarter", state:"active", blurb:"The synagogue quarter of today.", known:"general", basis:"General knowledge."})
  ]},
  {id:"redmosque", at:[35.4960, 32.9665], side:"right", phases:[
    ...perPeriod(1276, 1948, {name:"Red Mosque (al-Jāmiʿ al-Aḥmar)", state:"active", blurb:"Mosque built under Baybars. Position approximate.", known:"consensus", basis:"Its building inscription (to quote)."}),
    ...perPeriod(1948, 2027, {name:"Red Mosque (closed)", state:"ruin", blurb:"No longer a mosque since 1948.", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"arabq", at:[35.4945, 32.9625], side:"right", phases:[
    ...perPeriod(1266, 1948, {name:"Arab quarters", state:"active", blurb:"The Muslim town below the citadel. Position approximate.", known:"consensus", basis:"Village Statistics 1945; Survey of Palestine town plan (to cite)."}),
    ...perPeriod(1948, 1949, {name:"Arab quarters (1948)", state:"ruin", blurb:"Emptied of its people in May 1948: see the 1948 card.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1949, 2027, {name:"Artists' quarter", state:"active", blurb:"The old Arab quarter, now galleries and homes.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:1100, name:"Tsfat"},
  {from:1100, to:1266, name:"Saphet"},
  {from:1266, to:1948, name:"Ṣafad · Tsfat"},
  {from:1948, to:2027, name:"Tsfat · Ṣafad"}
];

const EXTENTS = [
  {cls:"town", from:1266, to:2027, ring:oval(35.4955, 32.9650, 0.0060, 0.0045)}
];

const NAMES = [
  {form:"צפת Tsfat", lang:"Hebrew / Aramaic (Jerusalem Talmud)", when:"Roman–Byzantine", anchor:"Jerusalem Talmud, Rosh Hashanah 2:2 (to quote)."},
  {form:"Saphet", lang:"Latin", when:"Crusader", anchor:"De constructione castri Saphet (to quote)."},
  {form:"صفد Ṣafad", lang:"Arabic", when:"From the Mamluks", anchor:"Mamluk chronicles; Ottoman registers (to quote)."},
  {form:"צפת Tsfat", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = ["Whether Josephus' 'Seph' in Upper Galilee is Safed is debated (to check)."];
const NAME_ALT = "The Hebrew name is often linked to tsafah, 'to look out', for its view; this is folk etymology unless a source says otherwise.";

ATLAS.addCity({
  id: "safed", name: "Safed", title: "Safed through time",
  tri: [{t:"צפת", lang:"he"}, {t:"صفد", lang:"ar"}, {t:"Safed"}],
  center: [35.4955, 32.9650], zoom: 15.0, start: 0.3,
  labelAt: [35.4955, 32.9650], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tsfat · Saphet · Ṣafad · Tsfat"
});
})();
