// Lifta / Mei Neftoah: a village at the western entrance to Jerusalem, emptied in the winter of 1947–48, whose stone houses still
// stand. Started 12 Dec 2026 (first lean pass, automatic pipeline; 1948-villages subcategory).
// Pattern (Zev, 10 Dec): before → own stop for the emptying → after. The emptying stop shows only a bare frame until each side's
// account is anchored; no unanchored or one-sided claim (Zev, 11 Dec). Never fill quotes in from memory.
// Anchors come from Grok's report (brief: holylandatlas-research/briefs/lifta.md).
(function(){

const STOPS = [
  {name:"Spring of Nephtoah", from:-1000, to:-586, ruler:"The kingdom of Judah", tint:"#cba3b3", note:"The Book of Joshua draws the border between Judah and Benjamin past 'the spring of the waters of Nephtoah'; the spring at Lifta is usually identified with it."},
  {name:"Spring and fields", from:-586, to:1517, ruler:"Babylon, Persia, the Hellenistic kingdoms, Rome, Byzantium, the caliphates, the Crusaders, Ayyubids, then the Mamluks", tint:"#cdb8a2", note:"What stood here in these centuries is little known; it is still being researched."},
  {name:"Ottoman village", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Lifta is a farming village of stone houses on the slope above the spring, in the district of Jerusalem."},
  {name:"British", from:1917, to:1947, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Lifta grows with Jerusalem, its neighbour to the east; some of its people build houses toward the city. It is one of the larger villages around Jerusalem."},
  {name:"1947–48", from:1947, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In the winter of 1947–48, after Jewish gunmen attack a village coffeehouse and houses are blown up, Lifta's people leave; by early February 1948 the village is empty, and they do not return. Whether they fled or were driven out, and why, is told differently; the card gives each side in its own words."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Many of the stone houses still stand empty on the slope, below the main road into Jerusalem. Plans to build a new neighbourhood in the village have been fought in court."}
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
  null,
  null,
  null,
  {site:"village", status:"draft",
   shows:"In 1945 Lifta had 2,550 people, nearly all Muslim.", claim:"In April 1945 the Mandate government counted 2,550 people in Lifta (2,530 Muslims, 20 Christians), with 8,743 dunums of land.",
   quote:"Liftâ: Moslems 2,530; Christians 20; Total 2,550", rtl:"", trans:"",
   where:"Government of Palestine, Village Statistics, April 1945, p. 25 (Jerusalem Sub-District, no. 63). Table entries as printed, set out in one line.",
   more:["ʿĀrif al-ʿĀrif (al-Nakba I, p. 76 n. 3) gives the same figures; the Israeli intelligence report of June 1948 gives 2,730 as Lifta's population in normal times."],
   alt:""},
  {site:"village", status:"draft", contested:true,
   shows:"A Palestinian historian writes that most of Lifta left in panic after an attack on the village. Israeli intelligence dates the departures to the turn of the year and leaves the cause blank. A woman who was ten remembers being told that it was only for a week.", claim:"Between late December 1947 and early February 1948 Lifta was emptied. Jewish gunmen attacked a village coffeehouse on 28 December; ʿĀrif al-ʿĀrif counts six killed and seven wounded. Israeli intelligence records part of Lifta leaving on 31 December and all of Upper Lifta on 1 January, for al-Maliha. No expulsion order has been found; each side tells it in its own words.",
   quote:"ولقد أحدث هذا الحادث ذعراً في لفتا، فرحل عنها يومئذ معظم سكانها ولا سيما اولئك الذين يعيشون في منازل بين ميكور باروخ وروميما. وتبعهم بعد قليل الباقون. ولا سيما عند ما تقوى اليهود بالعدد والعدد، ونسفوا معظم المنازل العربية الكائنة في (خلة الطرحه) الى الشرق من لفتا.", rtl:"rtl",
   trans:"This incident caused panic in Lifta, and most of its people left it that day, especially those living in the houses between Mekor Baruch and Romema. The rest followed them shortly afterwards, especially when the Jews grew stronger in numbers and equipment and blew up most of the Arab houses in Khallat al-Tarha, east of Lifta.", transNote:"AI translation (Grok)",
   where:"ʿĀrif al-ʿĀrif, al-Nakba: nakbat Bayt al-Maqdis wa-l-firdaws al-mafqūd, vol. 1, p. 77 (written in the early 1950s; 1st ed. 1956). On the same page: the attack of 28 December, ‘they attacked the coffeehouse, killed six of its patrons and wounded seven’.",
   also:[
    {quote:"31.12 | ליפטא | ח. | | למאלחה. … 1.1 | ליפתא עילית | כלם | | למאלחה.", rtl:"rtl",
     trans:"31.12, Lifta, part, [cause blank], to Maliha. … 1.1, Upper Lifta, all, [cause blank], to Maliha.", transNote:"AI translation (Grok)",
     where:"IDF Intelligence Service (Arab Section), The Emigration of the Arabs of Palestine, 1/12/1947–1/6/1948, 30 June 1948, annex p. 14 (Yad Yaari 95-35.27(3); published by Akevot). The cause column is blank for both rows."},
    {quote:"כל האיים הערביים בשטח היהודי נעזבו על-ידי הערבים, הם נמלטו מהם: רוממה, כרם א-סילה, שייך באדר, ליפתא ועוד", rtl:"rtl",
     trans:"All the Arab islands in the Jewish area were abandoned by the Arabs; they fled from them: Romema, Karm al-Sila, Sheikh Badr, Lifta and others", transNote:"AI translation (Grok)",
     where:"David Ben-Gurion to the Zionist Executive Committee, 6 April 1948, in Be-hilaḥem Yisrael (5th ed., 1951); text via Project Ben-Yehuda (print page not seen)."},
    {quote:"In 1948 I was about ten years old, and I remember how we left Lifta. … She said, 'We won't take anything with us. Just the children. We'll take them away for a week until the shooting stops' … At that time they hit a Lifta coffee house and many people were killed.", rtl:"", trans:"",
     where:"Sarah Ahmad Odeh, born in Lifta about 1938, interviewed by Rosemary Sayigh, 1 April 1999 (Voices: Palestinian Women Narrate Displacement; English opening lines as published; the Arabic is audio only)."},
    {quote:"واثناء عودة الارهابيين نسفوا بعض منازل العرب في قرية لفتا", rtl:"ar",
     trans:"On their way back the terrorists blew up some Arab houses in the village of Lifta", transNote:"Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.",
     where:"al-Difāʿ (Arabic daily, Jaffa), 23 April 1948, under the headline ‘Clashes in Beit Iksa and houses blown up in Lifta’ (National Library of Israel newspaper archive). ‘Terrorists’ is the paper's word for the Jewish fighters."}],
   more:["Who attacked the coffeehouse: al-ʿĀrif says only ‘the Jews’. Later accounts (Khalidi; Zochrot, citing The New York Times) name Lehi; an AP report of 28 Dec names Haganah squads in neighbouring Romema. No Lehi or Haganah document on the attack has been seen. al-ʿĀrif adds that a Bedouin shepherd shot four attackers; no Jewish source seen confirms it.", "Haganah reports cited by B. Morris (2004, pp. 119–121) say that the Arab commander ʿAbd al-Qādir al-Ḥusaynī ordered women, children and the old out in January, that villagers were ordered back and left again, and that by early February nearly all were gone; those reports' own words are not yet seen.", "On 5 Dec 1947 the mukhtars of Lifta, Deir Yassin and ʿAyn Karim told the police that men claiming to be Irgun had warned them their houses would be blown up if they joined in violence (JTA, 5 Dec 1947).", "Not yet seen: the Arab press of the time (Filasṭīn, al-Difāʿ), the Arab Higher Committee, the Haganah field reports, any Lehi document of 1947–48, and a British record naming Lifta."],
   alt:""},
  null
];

const SITES = [
  {id:"spring", at:[35.1970, 31.7950], side:"left", phases:[
    ...perPeriod(-1000, 2027, {name:"The spring (ʿAyn Lifta / Mei Neftoah)", state:"active", blurb:"The village spring and its pool. Position approximate.", known:"consensus", basis:"Identification with Joshua 15:9 (to quote); the spring itself."})
  ]},
  {id:"village", at:[35.1985, 31.7958], side:"right", phases:[
    ...perPeriod(1517, 1947, {name:"Lifta (village)", state:"active", blurb:"Stone houses on the slope above the spring. Position approximate.", known:"consensus", basis:"Ottoman register 1596; Survey of Western Palestine; Village Statistics 1945 (to cite)."}),
    ...perPeriod(1947, 1949, {name:"Lifta (1947–48)", state:"ruin", blurb:"See the 1947–48 stop: shown only as anchored.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1949, 2027, {name:"Lifta (empty houses)", state:"ruin", blurb:"Some of the village's houses still stand, empty.", known:"general", basis:"The site itself."})
  ]}
];

const CITY_NAMES = [
  {from:-1000, to:-586, name:"Nephtoah"},
  {from:-586,  to:1517, name:"(spring)"},
  {from:1517,  to:2027, name:"Lifta"}
];

const EXTENTS = [
  {cls:"town", from:1517, to:1949, ring:oval(35.1982, 31.7956, 0.0025, 0.0018)}
];

const NAMES = [
  {form:"מֵי נֶפְתּוֹחַ Mei Neftoaḥ", lang:"Hebrew (Bible)", when:"Iron Age", anchor:"Joshua 15:9; 18:15 (to quote)."},
  {form:"لفتا Lifta", lang:"Arabic", when:"Ottoman to today", anchor:"Ottoman register 1596; SWP (to quote)."},
  {form:"ליפתא Lifta / מי נפתוח", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = ["Whether the name Lifta keeps the old name Nephtoah is debated (to check)."];
const NAME_ALT = "Some link Lifta's name to Nephtoah; others do not. Who holds which view is still being researched.";

ATLAS.addCity({
  id: "lifta", name: "Lifta", title: "Lifta through time",
  tri: [{t:"ליפתא", lang:"he"}, {t:"لفتا", lang:"ar"}, {t:"Lifta"}],
  center: [35.1978, 31.7955], zoom: 15.6, start: 0.7,
  labelAt: [35.1978, 31.7955], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Nephtoah · Lifta"
});
})();
