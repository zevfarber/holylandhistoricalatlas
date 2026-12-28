// Dor / Dora / al-Ṭanṭūra: a harbour town on the Carmel coast from the Bronze Age, and the Arab village beside it. Started 14 Dec 2026
// (first lean pass, automatic pipeline; added from the borders map, Zev 13 Dec: Dor was the seat of an Assyrian province). Bar for each
// period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it. Consensus / general-knowledge labels, no anchors yet;
// anchors from Grok (briefs/dor.md). Removals (Zev, 10, 12, 13 Dec): 1948 has its own stop. Tantura 1948 is one of the most disputed
// events of the war: DYNAMITE RULE (Zev, 11 Dec) — bare uncontested frame only, no claim in either direction until every account is
// anchored, never one-sided.
(function(){

const STOPS = [
  {name:"Bronze Age", from:-2000, to:-1150, ruler:"Canaanite rulers, under Egypt in the Late Bronze Age", tint:"#e3c3a3", note:"A harbour town on a low headland of the Carmel coast, with sheltered bays on either side."},
  {name:"Iron Age", from:-1150, to:-732, ruler:"The Sikil (Tjeker), then Phoenicians and the kingdom of Israel", tint:"#cba3b3", note:"An Egyptian tale of about 1075 BCE calls Dor a town of the Tjeker, one of the Sea Peoples. The Bible counts 'the height of Dor' among Solomon's districts."},
  {name:"Assyrian province", from:-732, to:-539, ruler:"The Assyrian Empire, then Babylon", tint:"#c9b9a0", note:"Tiglath-pileser III makes Duʾru the seat of an Assyrian province on the coast."},
  {name:"Persian", from:-539, to:-332, ruler:"The Persian Empire, through the king of Sidon", tint:"#b9c79c", note:"The Persian king grants Dor and Joppa to the king of Sidon: a Phoenician port with a grid of streets."},
  {name:"Hellenistic", from:-332, to:-63, ruler:"The Ptolemies and Seleucids, then the Hasmoneans", tint:"#a7c4d2", note:"Dora is a walled Greek town, besieged by the Seleucid Antiochus VII and later taken by the Hasmonean Alexander Jannaeus."},
  {name:"Roman and Byzantine", from:-63, to:640, ruler:"Rome (from 63 BCE), then Byzantium", tint:"#c5b1d8", note:"Pompey makes Dora a free city. It is overshadowed by Caesarea, built a few miles south, and shrinks; in Byzantine times a church stands east of the mound."},
  {name:"Early Islamic to Crusader", from:640, to:1291, ruler:"The caliphates, then the Kingdom of Jerusalem", tint:"#c9d6a6", note:"The old town is largely abandoned. The Crusaders build a small fort, Merle, on the mound."},
  {name:"Mamluk and Ottoman", from:1291, to:1917, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"The Arab fishing and farming village of al-Ṭanṭūra grows on the shore south of the old mound."},
  {name:"British Mandate", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Tantura is an Arab village of the Haifa district on the coast road."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"British Mandate, then the State of Israel", tint:"#d6c2a0", note:"On the night of 22–23 May 1948 Israeli forces take Tantura. The men are taken to prison camps; the women, children and old people to nearby Fureidis, and many from there to Tulkarm. Whether unarmed men were killed after the surrender, and whether the villagers were expelled or asked to leave, is among the most disputed questions of the war. The card gives each side in its own words."},
  {name:"Israel", from:1949, to:2026, ruler:"State of Israel", tint:"#b4c6e0", note:"Kibbutz Nahsholim and moshav Dor are founded on the village's land; the mound of Dor is excavated."}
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
  null,
  null,
  null,
  null,
  null,
  {site:"tantura", status:"draft",
   shows:"In 1945 al-Ṭanṭūra had 1,490 people, all but twenty of them Muslim.", claim:"In April 1945 the Mandate government counted 1,490 people in al-Ṭanṭūra (1,470 Muslims, 20 Christians), with 14,520 dunums of land.",
   quote:"Tantûra: Moslems 1,470; Christians 20; Total 1,490", rtl:"", trans:"",
   where:"Government of Palestine, Village Statistics, April 1945, p. 15 (Haifa Sub-District, no. 73). Table entries as printed, set out in one line.",
   more:["The Israeli intelligence report of June 1948 gives 1,650 as Tantura's population in normal times."],
   alt:""},
  {site:"tantura", status:"draft", contested:true,
   photo:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Tantura_expulsion_(997008136021905171).jpg?width=960", find:true, caption:"Villagers of al-Ṭanṭūra, June 1948.", credit:"Benno Rothenberg / Meitar Collection / National Library of Israel, CC BY 4.0, via Wikimedia Commons", href:"https://commons.wikimedia.org/wiki/File:Tantura_expulsion_(997008136021905171).jpg"},
   shows:"An army report of 9 June 1948 mentions a mass grave at Ṭanṭūra. A villager tells of men led away in groups and gunfire after each. The battalion's commander swore that no unarmed men were shot. Investigators in 2023 estimated 70 to 140 bodies at one spot.", claim:"Battalion 33 of the Alexandroni Brigade took al-Ṭanṭūra on the night of 22–23 May 1948. Men were taken to prison camps; women, children and old people were taken to nearby Fureidis, and many later to Iraqi-held Tulkarm. Whether unarmed men were killed after the surrender is disputed: survivors, some veterans and Forensic Architecture say yes; the battalion commander and historians such as Yoav Gelber say no.",
   quote:"בסיס טנטורה | 9-6-48 | … בדקתי אתמול את קבר-אחים בבית-הקברות טנטורה. מצאתי הכל בסדר.", rtl:"rtl",
   trans:"Tantura base, 9-6-48 … Yesterday I checked the mass grave in the Tantura cemetery. I found everything in order.", transNote:"AI translation (Grok)",
   where:"Handwritten report from Tantura base, 9 June 1948: IDF Archives, Alexandroni Brigade file 57-4663-1949 (published by Akevot). It does not say who is buried there or how they died. An order of 29 May (file 46-4663-1949) reads: ‘See to it that the bodies of the Arabs at Tantura are buried, and prevent an epidemic.’ The IDF intelligence report of 30 June 1948 (annex p. 10) records Tantura ‘occupied by our forces’ on 21.5 and ‘all held captive in their place’.",
   also:[
    {quote:"On the beach, the soldiers led groups of men away and you could her [sic] gunfire after each departure. Towards noon we were led on foot to an orchard to the east of the village and I saw a bodies piled on a cart pulled by men of Tantura, who emptied their cargo in a big pit. Then trucks arrived and women and children were loaded onto them and driven to Fraydiss.", rtl:"", trans:"",
     where:"Muhammad Abu Hana, born 1936, of Tantura, recorded in 2000 in the Yarmuk camp, Syria: M. al-Wali, ‘The Tantura Massacre, 22–23 May 1948’, Journal of Palestine Studies 30:3 (2001), pp. 5–18 (English as published)."},
    {"quote": "كان الجنود يأخذون من التجمع مجموعات من الرجال، وكنت أسمع صوت زخات رصاص بعد مغادرة كل مجموعة. في الثانية عشرة ظهراً اقتادونا مشياً على الأقدام إلى بستان يقع في الجهة الشرقية من البلدة", "rtl": "ar", "trans": "The soldiers were taking groups of men from the gathering, and I would hear bursts of gunfire after each group left. At twelve noon they led us on foot to an orchard on the eastern side of the village.", "transNote": "Arabic read by AI from the printed page and translated by AI; not yet checked by a native reader.", "where": "The same testimony in Arabic: Muḥammad Abū Hanā, in Muṣṭafā al-Walī, «شهود عيان يروون أحداث مجزرة الطنطورة», Majallat al-Dirāsāt al-Filasṭīniyya 11, no. 43 (summer 2000), the article beginning on p. 118 (palestine-studies.org)."},
    {quote:"הטענה כי במהלך כיבוש כפר טנטורה או לאחר כיבושו נורו על ידי לוחמי הגדוד שבפיקודי מאות גברים בהיותם של אלה חסרי נשק ונטולי מגן הינה שקר מוחלט. לא היה כדבר הזה.", rtl:"rtl",
     trans:"The claim that during the capture of the village of Tantura, or after its capture, the fighters of the battalion under my command shot hundreds of men while they were unarmed and defenceless is an absolute lie. There was no such thing.", transNote:"AI translation (Grok)",
     where:"Affidavit of Ben-Zion Friedan, commander of Battalion 33, in the veterans' libel suit against Teddy Katz, Tel Aviv District Court, December 2000, para. 16. He estimates ‘a few dozen dead’ in the battle, and 14 of his own men killed (para. 15)."},
    {quote:"Our assessment is that E1 very likely contains a mass grave of some of the residents of Tantura executed after the battle on 23 May 1948. We estimate that there could be between 70-140 bodies under it.", rtl:"", trans:"",
     where:"Forensic Architecture, Executions and Mass Graves in Tantura, 23 May 1948 (report v7.0, May 2023, commissioned by Adalah), p. 5. No excavation was made; it also estimates 40–80 bodies in a second site."}],
   more:["Numbers killed, each by its source: ‘a few dozen’ in the battle (Friedan); about 50 (Y. Gelber, Palestine 1948, pp. 322–323, by subtraction); 70–140 and 40–80 in two possible graves (Forensic Architecture); 200–250 killed unarmed (T. Katz, MA thesis, University of Haifa, 1998, p. 88).", "Katz signed an apology on 19 Dec 2000 saying there had been no massacre, then sought to withdraw it the next day; the court refused and the Supreme Court rejected his appeal (2001). A University of Haifa committee found problems with some of his quotations.", "In Alon Schwarz's film Tantura (2022), as quoted in Haaretz (A. Raz, 21 Jan 2022), veterans speak of killings: ‘They put them in a barrel and shot them in the barrel’ (an unnamed fighter); Moshe Diamant: ‘I don't want to talk about it, but it happened.’", "Where the villagers went: survivors say they were ‘expelled towards Fraydiss’; Gelber, citing a report by Yaacov Epstein of 21 June 1948 (not seen), says the village's notables asked to go to Tulkarm, and that 1,086 people were handed over through the Red Cross on 18 June. Neither the Epstein report nor the Red Cross record has been seen yet.", "No Israeli official response to the 2023 report has been found; the heritage site of the Center for the Study of the Defence Force calls the massacre claim ‘unfounded and wrong’."],
   alt:""},
  null
];

const SITES = [
  {id:"tel", at:[34.9160, 32.6170], side:"left", phases:[
    ...perPeriod(-2000, 640, {name:"Dor (the town on the mound)", state:"active", blurb:"The harbour town on its headland. Position approximate.", known:"consensus", basis:"Excavations at Tel Dor (E. Stern; I. Sharon and A. Gilboa; to cite)."}),
    ...perPeriod(640, 1100, {name:"Tel Dor (largely abandoned)", state:"ruin", blurb:"The old town mound.", known:"consensus", basis:"Excavations at Tel Dor (to cite)."}),
    ...perPeriod(1100, 1291, {name:"Merle (Crusader fort)", state:"active", blurb:"A small Crusader fort on the mound. Position approximate.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1291, 2027, {name:"Tel Dor (ruins)", state:"ruin", blurb:"The excavated mound.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"church", at:[34.9200, 32.6160], side:"right", phases:[
    ...perPeriod(-63, 640, {name:"Byzantine church", state:"active", blurb:"A church east of the mound. Position approximate; dates to anchor.", known:"consensus", basis:"Excavations (C. Dauphin; to cite)."}),
    ...perPeriod(640, 2027, {name:"Byzantine church (ruins)", state:"ruin", blurb:"The excavated church.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"tantura", at:[34.9190, 32.6115], side:"right", phases:[
    ...perPeriod(1291, 1948, {name:"al-Ṭanṭūra", state:"active", blurb:"The Arab village on the shore. When it was founded is to anchor. Position approximate.", known:"consensus", basis:"Survey of Western Palestine; 1945 Village Statistics (to anchor)."}),
    ...perPeriod(1948, 2027, {name:"Site of al-Ṭanṭūra", state:"ruin", blurb:"The village site, by the beach of Nahsholim.", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"nahsholim", at:[34.9206, 32.6138], side:"left", phases:[
    ...perPeriod(1948, 2027, {name:"Nahsholim (kibbutz)", state:"active", blurb:"Kibbutz founded on the land of al-Ṭanṭūra in 1948. Position from OpenStreetMap (relation 5457706).", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"dor-moshav", at:[34.9230, 32.6076], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Dor (moshav)", state:"active", blurb:"Moshav founded on the land of al-Ṭanṭūra in 1949. Position from OpenStreetMap (way 93181136).", known:"general", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-2000, to:-332, name:"Dor (Duʾru)"},
  {from:-332,  to:640,  name:"Dora"},
  {from:640,   to:1291, name:"Dor"},
  {from:1291,  to:1948, name:"al-Ṭanṭūra"},
  {from:1948,  to:2027, name:"Dor · Nahsholim"}
];

const EXTENTS = [
  {cls:"walled", from:-2000, to:640, ring:oval(34.9160, 32.6170, 0.0018, 0.0028)},
  {cls:"town",   from:1700,  to:1948, ring:oval(34.9190, 32.6115, 0.0020, 0.0018)}
];

const NAMES = [
  {form:"D-j-r / Dʾr", lang:"Egyptian", when:"c. 1075 BCE", anchor:"The Report of Wenamun (to quote)."},
  {form:"דּוֹר Dor; נָפַת דּוֹר 'the height of Dor'", lang:"Hebrew", when:"Iron Age", anchor:"Joshua 12:23; 1 Kings 4:11 (to quote)."},
  {form:"Duʾru", lang:"Akkadian", when:"8th–7th c. BCE", anchor:"Assyrian provincial texts (to quote)."},
  {form:"Δῶρα Dōra", lang:"Greek", when:"Hellenistic–Roman", anchor:"Josephus; city coins (to quote)."},
  {form:"الطنطورة al-Ṭanṭūra", lang:"Arabic", when:"Ottoman to 1948", anchor:"Survey of Western Palestine; village lists (to quote)."}
];
const NAME_MORE = ["The Arabic village name al-Ṭanṭūra is often said to mean 'the peak' or a pointed headdress (to cite)."];
const NAME_ALT = "Some sources write the village name as Tantura or Tantoura.";

ATLAS.addCity({
  id: "dor", name: "Dor / al-Ṭanṭūra", title: "Dor and al-Ṭanṭūra through time",
  tri: [{t:"דור", lang:"he"}, {t:"الطنطورة", lang:"ar"}, {t:"Dor / Tantura"}],
  center: [34.9180, 32.6145], zoom: 15.0, start: 0.3,
  labelAt: [34.9160, 32.6185], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Dʾr · Dor · Duʾru · Dōra · al-Ṭanṭūra"
});
})();
