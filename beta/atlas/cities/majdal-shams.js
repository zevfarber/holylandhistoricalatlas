// Majdal Shams: city data for the shared beta atlas map. Started 18 Dec 2026 (first lean pass, city pipeline).
// A Druze town on the southern slope of Mount Hermon, in the Golan. Hard items for Grok (brief majdal-shams): the rocket strike of
// 27 July 2024 (DYNAMITE: bare frame until every side is anchored), 1967 (did anyone leave?), and the terms of rule since 1967.
// Routine stops: majdal-shams-routine (HELD for ChatGPT). Position of the town from OpenStreetMap; the football field not placed
// yet (the brief asks). No quotes from memory: PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Ottoman Druze village", from:1800, to:1918, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A Druze village high on the slope of Mount Hermon, described as such by 1810. When Druze families first settled here is not known. In the 1840s the Druze of Daliyat al-Carmel are said to have fled to their co-religionists at Majdal Shams (see Daliyat al-Carmel)."},
  {name:"Arab government and French Mandate", from:1918, to:1946, ruler:"Faysal's Arab government in Damascus, then French Mandate Syria", tint:"#d8c4b4", note:"The Golan falls inside Syria. The Druze of the Hermon take part in the Great Syrian Revolt against France in 1925–27. Rebels hold Majdal Shams from late 1925; French troops take it in April 1926."},
  {name:"Syria", from:1946, to:1967, ruler:"The Syrian Republic", tint:"#d8c4b4", note:"Majdal Shams is a Syrian Druze village in the Quneitra district."},
  {name:"1967", from:1967, to:1968, exact:true, ruler:"War, then Israel", tint:"#d8b4b4", note:"In June 1967 Israel takes the Golan from Syria. Most of the Golan's villages are emptied of their people (see the borders map); Majdal Shams and four other Druze villages keep theirs. Families are split by the new ceasefire line."},
  {name:"Israeli rule", from:1968, to:2024, ruler:"Israel (military rule to 1981, then Israeli law; contested)", tint:"#c9c0d8", note:"In 1981 Israel applies its law to the Golan; the UN Security Council calls the step null and void, and most residents keep Syrian identity. In 1982 the Druze villages hold a long general strike against Israeli identity cards. The terms used for this rule are contested."},
  {name:"27 July 2024", from:2024, to:2025, exact:true, ruler:"Israel (contested)", tint:"#d8b4b4", note:"On 27 July 2024 a rocket hits a football field in Majdal Shams and kills children of the town. Who fired it, and why, is told differently. Each side's account is being gathered, and nothing more is shown until every side is anchored."},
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
   claim:"Majdal Shams is a Druze village, with a few Christian families, by 1810.",
   quote:"In three quarters of an hour we reached the village of Medjel, inhabited by Druses, with four or five Christian families.",
   where:"J. L. Burckhardt, Travels in Syria and the Holy Land (London, 1822), p. 45, section ‘Medjel’, on his journey of 16 October 1810 up from Banias by way of Djoubeta.",
   more:["When Druze families first settled here is not known. The Supreme Druze Religious Council's history of the village gives an estimate of Druze presence from about the 16th century under the Maʿnids, and a family tradition of three men of the Farḥāt family in the late 13th century, followed by the Brīk family; these are traditions, not a founding date.", "The earliest Arabic mention found so far: Ṭannūs al-Shidyāq, Akhbār al-aʿyān fī Jabal Lubnān (1859), p. 43, in a story of the emirs of Ḥāṣbayyā and Rāshayyā set before 1616: ‘wa-sāra ilā Majdal Shams’ (‘and he went to Majdal Shams’). Page from a transcription, not checked against the 1859 printing.", "That the Druze of Daliyat al-Carmel fled here in 1845 rests on E. von Mülinen (1908), p. 244; his wording is not yet seen."]},
  {site:"town", status:"draft",
   claim:"Majdal Shams is a battleground of the Great Syrian Revolt: rebels hold it from late 1925 and French troops attack it in April 1926.",
   quote:"A vigoureusement attaqué l’ennemi à Medjel-el-Chems au début d’avril, puis à Soueïda le 25 avril 1926.",
   trans:"[The battalion] vigorously attacked the enemy at Medjel-el-Chems in early April, then at Suwayda on 25 April 1926.",
   transNote:"AI translation (ChatGPT), not yet checked against the original.",
   where:"French General Order no. 644, 16 July 1926, citation of the 3rd Battalion, 15th Algerian Tirailleurs, as printed in E. de Fleurian, Historique sommaire, p. 10 (‘Textes des citations collectives, Levant 1926’). The original order sheet is not yet seen.",
   more:["M. al-Muḥammad al-Ḥusayn, al-Thawrāt al-sūriyya ḍidd al-istiʿmār al-faransī (1919–1946), p. 495: Zayd al-Aṭrash's force makes Majdal Shams its base in late October 1925 before moving into Wadi al-Taym. De Fleurian, p. 6, dates the French capture to 3 April 1926.", "A French Mandate census or map naming the village is still being researched."]},
  {site:"town", status:"draft",
   claim:"Under Syrian rule the village has piped water from 1946 and electricity from 1960, as a resident remembers. Its population in these years is not known here.",
   quote:"במג'דל שמס היה מערכת מים ביתית מ-1946, וחשמל מ-1960.",
   rtl:true,
   trans:"Majdal Shams had a domestic water system from 1946, and electricity from 1960.",
   transNote:"AI translation (ChatGPT), not yet checked against the original.",
   where:"Salmān Fakhr al-Dīn, interviewed by Shlomo Man, ‘We live here, we die here’ (Hebrew), Naʿamush, 23 December 2017, first answer. A resident's memory.",
   more:["A Syrian census figure for the village is not yet found. The often quoted 2,918 is from the Israeli military census of August 1967, after the war (S. Man, ‘The expulsion of the Syrians from the Golan (4): the Druze’)."]},
  {site:"town", status:"draft",
   claim:"Israeli forces are in Majdal Shams by the morning of 13 June 1967, at the end of the war.",
   quote:"ויתרתו עלה לחרמון ברגל ממג'דל שמס למחרת בבוקר.",
   rtl:true,
   trans:"And the rest of it [the force] went up Hermon on foot from Majdal Shams the next morning.",
   transNote:"AI translation (ChatGPT), not yet checked against the original.",
   where:"IDF History Department, summary of the Syrian campaign (1974), as quoted by S. Man, ‘The new border’, 22 February 2017. Same account: an order to Brigade 45 on 11 June to take Majdal Shams; helicopters to the Hermon on 12 June. Original booklet pages not yet seen.",
   more:["Salmān Fakhr al-Dīn (interview, 2017) remembers soldiers coming three days after the war and taking down the Syrian flag at the school. His family chose to stay. The day of first entry is not fixed by a log of the time."]},
  {site:"town", status:"draft",
   claim:"In 1982 the Druze villages of the Golan strike for five months against Israeli law and identity cards; the army seals the villages.",
   quote:"Roadblocks were set up around the mountain communities of Majdal Shams, Mas'adeh, Ein Kinya, and Boukata and telephone lines were cut.",
   where:"Christian Science Monitor, ‘Israeli troops seal towns in Golan protest area’, Majdal Shams dateline, 26 February 1982, second paragraph.",
   more:["The strike runs from 14 February 1982 (al-Marsad) to 20 or 21 July 1982: al-Marsad's report to the UN Committee on Economic, Social and Cultural Rights, p. 3, gives 20 July; JTA, ‘Golan Druze End 5-month Strike’, 21 July 1982, says it ended that day, decided at Majdal Shams.", "Israel Central Bureau of Statistics, Local Authorities in Israel 2023, Majdal Shams profile (locality 4201), p. 1: 11,235 residents at the end of 2023."]},
  null,
  {site:"town", status:"draft",
   claim:"Majdal Shams has about 11,400 residents in 2025, the largest Druze town of the Golan.",
   quote:"נכון לשנת 2025 מתגוררים במג'דל שמס 11,358 תושבים",
   rtl:true,
   trans:"As of 2025, 11,358 residents live in Majdal Shams.",
   transNote:"AI translation (ChatGPT), not yet checked against the original.",
   where:"Israel Central Bureau of Statistics, localities file 2025, locality 4201, total population, as reproduced by Matzav Israel (the CBS spreadsheet itself not yet opened). The figure does not say how residents identify or what citizenship they hold.",
   more:["Popular culture and memory: Hassan Khater's monument ‘The March’ (al-Masīra, 1987) in the town square, to Sulṭān al-Aṭrash and the Great Syrian Revolt; Atef Safadi's photograph of the ‘shouting hill’, where families called across the ceasefire line (1996); Eran Riklis' film ‘The Syrian Bride’ (2004); the documentary ‘Apples of the Golan’ (Keith Walsh and Jill Beardsworth, 2013); Salmān Fakhr al-Dīn's memories in ‘We live here, we die here’ (2017).", "Remembering 27 July 2024: the Hebrew–Arabic song ‘Bnei Maʿruf’ (Raviv Kaner and others, first anniversary, 2025); ‘Al-Malab (The Pitch)’ by Raed Shams and Yonatan Blumenfeld, Israel Festival 2025; an Arabic online memorial to the children of Majdal Shams."]}
];

const SITES = [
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
