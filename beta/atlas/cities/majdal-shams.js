// Majdal Shams: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass, city pipeline).
// A Druze town on the southern slope of Mount Hermon, in the Golan. Hard items for Grok (brief majdal-shams): the rocket strike of
// 27 July 2024 (DYNAMITE: bare frame until every side is anchored), 1967 (did anyone leave?), and the terms of rule since 1967.
// Routine stops: majdal-shams-routine (HELD for ChatGPT). Position of the town from OpenStreetMap; the football field not placed
// yet (the brief asks). No quotes from memory: PERIOD_ANCHORS all null.
// 21 Dec 2026: Grok report reports/majdal-shams applied: 27 July 2024 now live with every side (Israel, Hezbollah, town, UN, US, Syria); NEW stop 1926 (local historian; French side to come); 1967 census; 1981 law/497/National Document.
(function(){

const STOPS = [
  {name:"Ottoman Druze village", from:1800, to:1918, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A Druze village high on the slope of Mount Hermon, described as such by 1810. When Druze families first settled here is not known. In the 1840s the Druze of Daliyat al-Carmel are said to have fled to their co-religionists at Majdal Shams (see Daliyat al-Carmel)."},
  {name:"Arab government and French Mandate", from:1918, to:1946, ruler:"Faysal's Arab government in Damascus, then French Mandate Syria", tint:"#d8c4b4", note:"The Golan falls inside Syria. The Druze of the Hermon take part in the Great Syrian Revolt against France in 1925–27. Rebels hold Majdal Shams from late 1925; French troops take it in April 1926."},
  {name:"1926", from:1926, to:1927, exact:true, ruler:"French Mandate Syria", tint:"#d6c2a0", note:"When French troops retake Majdal Shams in April 1926, the village is burned and its people driven out, according to a local historian; how many left and for how long is not known. A record of the time that describes the people leaving is still being researched."},
  {name:"Syria", from:1946, to:1967, ruler:"The Syrian Republic", tint:"#d8c4b4", note:"Majdal Shams is a Syrian Druze village in the Quneitra district."},
  {name:"1967", from:1967, to:1968, exact:true, ruler:"War, then Israel", tint:"#d8b4b4", note:"In June 1967 Israel takes the Golan from Syria. Most of the Golan's villages are emptied of their people (see the borders map); Majdal Shams and four other Druze villages keep theirs. Families are split by the new ceasefire line; Israel's census of August 1967 counts 2,918 people in the town."},
  {name:"Israeli rule", from:1968, to:2024, ruler:"Israel (military rule to 1981, then Israeli law; contested)", tint:"#c9c0d8", note:"In 1981 Israel applies its law to the Golan; the UN Security Council calls the step null and void, and most residents keep Syrian identity. In 1982 the Druze villages hold a long general strike against Israeli identity cards. The terms used for this rule are contested."},
  {name:"27 July 2024", from:2024, to:2025, exact:true, ruler:"Israel (contested)", tint:"#d8b4b4", note:"On 27 July 2024 a rocket hits a football field in Majdal Shams and kills twelve children and teenagers of the town. Israel and the United States say Hezbollah fired it from Lebanon; Hezbollah denies it; Syria blamed Israel. The town's own statements mourn the children and reject revenge."},
  {name:"Since 2025", from:2025, to:2026, ruler:"Israel (contested)", tint:"#c9c0d8", note:"Majdal Shams is the largest Druze town of the Golan. Since December 2024 Israeli forces also hold ground on the Syrian side of the Hermon (see the borders map)."}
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
  {site:"town", status:"draft",
   shows:"Burckhardt reached the village in 1810 and found Druze living there with four or five Christian families.", claim:"Majdal Shams is a Druze village, with a few Christian families, by 1810.",
   quote:"In three quarters of an hour we reached the village of Medjel, inhabited by Druses, with four or five Christian families.",
   where:"J. L. Burckhardt, Travels in Syria and the Holy Land (London, 1822), p. 45, section ‘Medjel’, on his journey of 16 October 1810 up from Banias by way of Djoubeta.",
   more:["When Druze families first settled here is not known. The Supreme Druze Religious Council's history of the village gives an estimate of Druze presence from about the 16th century under the Maʿnids, and a family tradition of three men of the Farḥāt family in the late 13th century, followed by the Brīk family; these are traditions, not a founding date.", "The earliest Arabic mention found so far: Ṭannūs al-Shidyāq, Akhbār al-aʿyān fī Jabal Lubnān (1859), p. 43, in a story of the emirs of Ḥāṣbayyā and Rāshayyā set before 1616: ‘wa-sāra ilā Majdal Shams’ (‘and he went to Majdal Shams’). Page from a transcription, not checked against the 1859 printing.", "That the Druze of Daliyat al-Carmel fled here in 1845 rests on E. von Mülinen (1908), p. 244; his wording is not yet seen."]},
  {site:"town", status:"draft",
   shows:"The French army's own citation says that a battalion attacked Majdal Shams in early April 1926.", claim:"Majdal Shams is a battleground of the Great Syrian Revolt: rebels hold it from late 1925 and French troops attack it in April 1926.",
   quote:"A vigoureusement attaqué l’ennemi à Medjel-el-Chems au début d’avril, puis à Soueïda le 25 avril 1926.",
   trans:"[The battalion] vigorously attacked the enemy at Medjel-el-Chems in early April, then at Suwayda on 25 April 1926.",
   transNote:"AI translation (ChatGPT).",
   where:"French General Order no. 644, 16 July 1926, citation of the 3rd Battalion, 15th Algerian Tirailleurs, as printed in E. de Fleurian, Historique sommaire, p. 10 (‘Textes des citations collectives, Levant 1926’). The original order sheet is not yet seen.",
   more:["M. al-Muḥammad al-Ḥusayn, al-Thawrāt al-sūriyya ḍidd al-istiʿmār al-faransī (1919–1946), p. 495: Zayd al-Aṭrash's force makes Majdal Shams its base in late October 1925 before moving into Wadi al-Taym. De Fleurian, p. 6, dates the French capture to 3 April 1926.", "A French Mandate census or map naming the village is still being researched."]},
  {"site": "town", "status": "draft", shows:"A local historian, writing long afterwards, says that the French burned the village, drove out its people and looted the houses.", "claim": "A local historian writes that in the revolt the French burned Majdal Shams and drove out its people. A French army order of 1926 records the attack on the village in early April 1926.", "quote": "وأحرقت مجدل شمس وهجر أهلها ونهبت بيوتها من قبل الفرنسيين وأعوانهم", "rtl": "ar", "trans": "Majdal Shams was burned, its people were driven out, and its houses were looted by the French and their helpers.", "transNote": "AI translation (Grok)", "where": "Thaer Abu Saleh, ‘موجز قصة الثورة السورية الكبرى في الجولان – اقليم البلان’, al-Hewar al-Mutamaddin, 4 May 2021: a local historian, not a record of the time. The attack: French General Order no. 644 of 16 July 1926 (see the previous stop).", "more": ["THE FRENCH SIDE: ANCHOR TO COME. No French report describing the people leaving has been found yet; L. Bokova, La confrontation franco-syrienne (1990), not yet read."], "alt": "How many people left, and for how long, is not known."},
  {site:"town", status:"draft",
   shows:"A resident remembers when the village got running water, 1946, and electricity, 1960.", claim:"Under Syrian rule the village has piped water from 1946 and electricity from 1960, as a resident remembers. Its population in these years is not known here.",
   quote:"במג'דל שמס היה מערכת מים ביתית מ-1946, וחשמל מ-1960.",
   rtl:true,
   trans:"Majdal Shams had a domestic water system from 1946, and electricity from 1960.",
   transNote:"AI translation (ChatGPT).",
   where:"Salmān Fakhr al-Dīn, interviewed by Shlomo Man, ‘We live here, we die here’ (Hebrew), Naʿamush, 23 December 2017, first answer. A resident's memory.",
   more:["A Syrian census figure for the village is not yet found. The often quoted 2,918 is from the Israeli military census of August 1967, after the war (S. Man, ‘The expulsion of the Syrians from the Golan (4): the Druze’)."]},
  {site:"town", status:"draft",
   shows:"The Israeli army's history has soldiers setting out from Majdal Shams the morning after the fighting ended, on foot up Mount Hermon.", claim:"Israeli forces are in Majdal Shams by the morning of 13 June 1967, at the end of the war.",
   quote:"ויתרתו עלה לחרמון ברגל ממג'דל שמס למחרת בבוקר.",
   rtl:true,
   trans:"And the rest of it [the force] went up Hermon on foot from Majdal Shams the next morning.",
   transNote:"AI translation (ChatGPT).",
   where:"IDF History Department, summary of the Syrian campaign (1974), as quoted by S. Man, ‘The new border’, 22 February 2017. Same account: an order to Brigade 45 on 11 June to take Majdal Shams; helicopters to the Hermon on 12 June. Original booklet pages not yet seen.",
   more:["Israel's census of 10 August 1967 counts 2,918 people in Majdal Shams (Central Bureau of Statistics, final figures, 11 September 1967, appendix 1, via Akevot). No mass flight or expulsion of the town's own people is recorded. Yousef Ibrahim of Majdal Shams remembers that some wanted to leave and that sheikhs led by Sheikh Aḥmad Ṭāhir Abū Ṣāliḥ urged them to stay; refugees from Jubata al-Zeit and Zaʿura passed through on their way to Damascus (Naʿamush, 9 December 2020). Brigade commander Meno Shaked: the Druze ‘we did not expel’ (Naʿamush, 15 December 2020).", "Salmān Fakhr al-Dīn (interview, 2017) remembers soldiers coming three days after the war and taking down the Syrian flag at the school. His family chose to stay. The day of first entry is not fixed by a log of the time."]},
  {site:"town", status:"draft",
   shows:"Israel's law of 1981 applies Israeli rule to the Golan. The UN Security Council calls the step null and void, and the villagers declare themselves Syrian. A reporter describes the roadblocks and cut telephone lines of 1982.", claim:"In 1982 the Druze villages of the Golan strike for five months against Israeli law and identity cards; the army seals the villages.",
   also:[{"quote": "המשפט, השיפוט והמינהל של המדינה יחולו בשטח רמת הגולן כמתואר בתוספת.", "rtl": "he", "trans": "The Law, jurisdiction and administration of the state shall apply to the Golan Heights, as described in the Appendix.", "transNote": "Jewish Virtual Library", "where": "Golan Heights Law, 5742-1981, s. 1, Sefer HaChukkim 1034 (15 December 1981), p. 6: Israel's words."}, {"quote": "Decides that the Israeli decision to impose its laws, jurisdiction and administration in the occupied Syrian Golan Heights is null and void and without international legal effect;", "where": "UN Security Council resolution 497 (17 December 1981), para. 1, adopted unanimously."}, {"quote": "1- هضبة الجولان المحتلة هي جزء لا يتجزأ من سورية العربية. 2 - الجنسية العربية السورية صفة حقيقية ملازمة لنا لا تزول وهي تنتقل من الآباء إلى الأبناء. … 4 - لا نعترف بأي قرار تصدره إسرائيل من أجل ضمّنا للكيان الإسرائيلي", "rtl": "ar", "trans": "1 – The occupied Golan Heights are an integral part of Arab Syria. 2 – Syrian Arab nationality is a true quality inherent in us, which does not lapse; it passes from parents to children. … 4 – We do not recognise any decision Israel issues to annex us to the Israeli entity.", "transNote": "AI translation (Claude), not yet checked by a native reader", "where": "‘The National Document of the people of the occupied Syrian Heights’, signed ‘the masses of the occupied Syrian Golan’, dated 25/3/1981 in the Arabic text (al-Akhbar, 25 March 2022, which says it was drafted in Majdal Shams); the Syrian Times gives 19 December 1981. The residents' words."}],
   quote:"Roadblocks were set up around the mountain communities of Majdal Shams, Mas'adeh, Ein Kinya, and Boukata and telephone lines were cut.",
   where:"Christian Science Monitor, ‘Israeli troops seal towns in Golan protest area’, Majdal Shams dateline, 26 February 1982, second paragraph.",
   more:["The strike runs from 14 February 1982 (al-Marsad) to 20 or 21 July 1982: al-Marsad's report to the UN Committee on Economic, Social and Cultural Rights, p. 3, gives 20 July; JTA, ‘Golan Druze End 5-month Strike’, 21 July 1982, says it ended that day, decided at Majdal Shams.", "Israel Central Bureau of Statistics, Local Authorities in Israel 2023, Majdal Shams profile (locality 4201), p. 1: 11,235 residents at the end of 2023."]},
  {"site": "field", "status": "draft", "contested": true, shows:"Israel and the United States say that the rocket was Hezbollah's. Hezbollah denies it, and Syria blames Israel. The town's own leaders ask that no blood be shed in the name of their children.", "claim": "At 6:18 p.m. on 27 July 2024 a rocket hit the football field of Majdal Shams and killed twelve children and teenagers of the town, aged 10 to 16. Israel and the United States say Hezbollah fired it from Lebanon; Hezbollah denies any connection; Syria blames Israel. The town's own statements mourn the children and reject revenge, without naming who fired.", "quote": "It is important to note that the projectile launched at Majdal Shams was a rocket, not a suspicious aerial target. According to an IDF situational assessment and the intelligence in our possession, the rocket launch toward Majdal Shams was carried out by the Hezbollah terrorist organization from an area located north of the village of Chebaa in southern Lebanon.", "where": "IDF Spokesperson, operational update, 27 July 2024 (Israel's side). Time of impact from the memorial at the crater (‘July 27, 2024, 6:18 p.m.’, in English, Hebrew and Arabic).", "also": [{"quote": "تنفي المقاومة الإسلامية في لبنان نفيا قاطعا الادعاءات التي أوردتها بعض وسائل إعلام العدو ومنصات اعلامية مختلفة عن استهداف مجدل شمس، وتؤكد أن لا علاقة للمقاومة الاسلامية بالحادث على الإطلاق، وتنفي نفيا قاطعا كل الادعاءات الكاذبة بهذا الخصوص.", "rtl": "ar", "trans": "The Islamic Resistance in Lebanon categorically denies the claims reported by some of the enemy's media outlets and various media platforms about targeting Majdal Shams, and affirms that the Islamic Resistance has no connection whatsoever to the incident, and categorically denies all the false claims in this regard.", "transNote": "AI translation (Grok)", "where": "Statement of the Islamic Resistance (Hezbollah), 27 July 2024, Hezbollah media relations site (Hezbollah's side)."}, {"quote": "من مُنطلقنا العروبي الإسلامي التوحيدي، نرفض أن تُراق قطرة دم واحده تحت مُسمى الانتقام لأطفالنا، فالتاريخ يشهد لنا بأننا كُنا وما زلنا دُعاة سلام ووئام بين الشعوب والأُمم، حيث تُحرم عقيدتنا القتل والانتقام بأي صفة أو هدف", "rtl": "ar", "trans": "From our Arab, Islamic, monotheistic standpoint, we reject that a single drop of blood be shed under the name of revenge for our children; history testifies that we have been and still are advocates of peace and harmony among peoples and nations, since our faith forbids killing and revenge in any form or for any aim.", "transNote": "AI translation (Grok)", "where": "The Golan's Religious and Temporal Commission, statement of 29 July 2024, as printed by Arab48 (the town's voice). It also rejects ‘the attempt to exploit the name of Majdal Shams as a political platform, at the expense of our children's blood’."}, {"quote": "The Secretary-General condemns the killing of 12 civilians, mainly children and teenagers in the Druze village of Majdal Shams, in the Israeli-occupied Golan yesterday.", "where": "UN Secretary-General's spokesperson, note to correspondents, 28 July 2024. The UN does not say who fired."}, {"quote": "This attack was conducted by Lebanese Hezbollah. It was their rocket, and launched from an area they control.", "where": "White House, NSC spokesperson Adrienne Watson, 28 July 2024 (United States)."}, {"quote": "في إطار محاولاته لتصعيد الأوضاع في منطقتنا، وتوسيع دائرة عدوانه عليها، اقترف كيان الاحتلال الإسرائيلي يوم أمس جريمة بشعة في مدينة مجدل شمس في الجولان السوري المحتل منذ عام ١٩٦٧، ثم قام بتحميل وزر جريمته للمقاومة الوطنية اللبنانية", "rtl": "ar", "trans": "As part of its attempts to escalate the situation in the region and expand its aggression against it, the Israeli occupation entity committed a heinous crime yesterday in the city of Majdal Shams in the Syrian Golan, which has been occupied by the Israeli entity since 1967, and then blamed the Lebanese National Resistance for this crime", "transNote": "Syrian Times", "where": "Syria, Ministry of Foreign Affairs and Expatriates, 28 July 2024, as printed by al-Watan (Syria's side, before the fall of the Assad government)."}], "more": ["The twelve, as named by Arab48 (29 July 2024): Jifara (Guevara) Ibrahim, Alma Ayman Fakhr al-Din, Milad al-Shaʿar, Finis Adham al-Safadi, Izil Nashʾat Ayyub, Yazan Nayef Abu Saleh, Johnny Wadiʿ Ibrahim, Amir Rabiʿ Abu Saleh, Naji Taher al-Halabi, Fajr Layth Abu Saleh, Hazem Akram Abu Saleh and Nazem Fakher Saʿb.", "IDF spokesperson D. Hagari at the scene, as quoted by the Times of Israel (28 July 2024): the rocket was a ‘Falaq-1’, an Iranian-made rocket ‘only in use by the Hezbollah terror group’, fired from Chebaa. US ambassador R. Wood at the Security Council, 31 July 2024: ‘no doubt – absolutely none – that Hizballah was responsible’.", "Other claims: Ghaleb Saif of the Druze Initiative (Aletho News, 27 July 2024) and al-Mayadeen (29 July 2024) said an Israeli interceptor missile hit the field; the Tehran Times (28 July 2024) said Hezbollah told the UN the same (Hezbollah's own words to the UN not yet seen).", "In the town: Dolan Abu Saleh, head of the local council, to The National (31 July 2024): ‘All of the Majdal Shams family lean towards peace. We do not want war or retribution’. Sheikh Mowafaq Tarif, spiritual head of the Druze in Israel (Bokra, 27 July 2024), called it ‘a brutal and bloody terrorist attack’. Residents protested the visits of ministers (28 July) and of Prime Minister Netanyahu (29 July) (Arab48, Times of Israel, Kassioun); some residents quoted in the press blamed Hezbollah, others doubted the rocket came from Lebanon."], "alt": "Who fired the rocket is disputed by the parties; the town's formal statements do not name who fired."},
  {site:"town", status:"draft",
   shows:"Israel's statistics office counts 11,358 residents in 2025.", claim:"Majdal Shams has about 11,400 residents in 2025, the largest Druze town of the Golan.",
   quote:"נכון לשנת 2025 מתגוררים במג'דל שמס 11,358 תושבים",
   rtl:true,
   trans:"As of 2025, 11,358 residents live in Majdal Shams.",
   transNote:"AI translation (ChatGPT).",
   where:"Israel Central Bureau of Statistics, localities file 2025, locality 4201, total population, as reproduced by Matzav Israel (the CBS spreadsheet itself not yet opened). The figure does not say how residents identify or what citizenship they hold.",
   more:["Popular culture and memory: Hassan Khater's monument ‘The March’ (al-Masīra, 1987) in the town square, to Sulṭān al-Aṭrash and the Great Syrian Revolt; Atef Safadi's photograph of the ‘shouting hill’, where families called across the ceasefire line (1996); Eran Riklis' film ‘The Syrian Bride’ (2004); the documentary ‘Apples of the Golan’ (Keith Walsh and Jill Beardsworth, 2013); Salmān Fakhr al-Dīn's memories in ‘We live here, we die here’ (2017).", "Remembering 27 July 2024: the Hebrew–Arabic song ‘Bnei Maʿruf’ (Raviv Kaner and others, first anniversary, 2025); ‘Al-Malab (The Pitch)’ by Raed Shams and Yonatan Blumenfeld, Israel Festival 2025; an Arabic online memorial to the children of Majdal Shams."]}
];

const SITES = [
  {id:"field", at:[35.76874, 33.26581], side:"right", phases:[
    ...perPeriod(2024, 2027, {name:"The football field (memorial)", state:"active", blurb:"Where the rocket fell on 27 July 2024. Position: OpenStreetMap.", known:"general", basis:"IDF, Hezbollah, UN, the Golan Religious and Temporal Commission (see the card)."})
  ]},
  {id:"town", at:[35.7694, 33.2684], side:"left", phases:[
    ...perPeriod(1800, 1918, {name:"Majdal Shams (village)", state:"active", blurb:"A Druze village on the Hermon slope.", known:"consensus", basis:"Travellers and the Ottoman records (to cite)."}),
    ...perPeriod(1918, 1967, {name:"Majdal Shams (Syrian village)", state:"active", blurb:"A Druze village of the Quneitra district.", known:"consensus", basis:"Mandate and Syrian records (to cite)."}),
    ...perPeriod(1967, 2027, {name:"Majdal Shams", state:"active", blurb:"The largest Druze town of the Golan.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1800, to:2027, name:"Majdal Shams"}
];

const EXTENTS = [];

const NAMES = [
  {form:"مجدل شمس Majdal Shams", lang:"Arabic", when:"Ottoman to today", anchor:"Burckhardt (1810) writes ‘Medjel’; al-Shidyāq (1859) has the full Arabic form. The Supreme Druze Religious Council explains it as an Aramaic name, ‘tower (or fortress) of the sun’."},
  {form:"מג'דל שמס Majdal Shams", lang:"Hebrew", when:"Since 1967", anchor:"General knowledge."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "majdal-shams", name: "Majdal Shams", title: "Majdal Shams through time",
  tri: [{t:"מג'דל שמס", lang:"he"}, {t:"مجدل شمس", lang:"ar"}, {t:"Majdal Shams"}],
  center: [35.7694, 33.2684], zoom: 14.5, start: 0.1,
  labelAt: [35.7660, 33.2720], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Majdal Shams"
});
})();
