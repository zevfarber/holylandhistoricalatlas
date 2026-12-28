// Emmaus-Nicopolis / ʿImwas: Maccabean battlefield, Roman Emmaus renamed Nicopolis, Byzantine basilica, Crusader church,
// the village of ʿImwas in the Latrun salient, emptied and destroyed in June 1967 (with Yalu and Bayt Nuba); Canada Park.
// Started 23 Dec 2026 (first lean pass, city pipeline, round 1). Removal stops: exact "4 BCE" (people flee, Varus burns the
// town; Josephus), exact "43 BCE" (Cassius enslaves the town) and exact "June 1967" (bare frame, dynamite rule). Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Hellenistic town", from:-200, to:-43, ruler:"The Seleucids, then the Hasmoneans, then Rome and Herod", tint:"#d2c4a8", note:"Judas Maccabee defeats a Seleucid army near Emmaus (1 Maccabees 3–4, to anchor); the Seleucid general Bacchides later fortifies it. Under Rome it is the head of a district (to anchor)."},
  {name:"43 BCE", from:-43, to:-42, exact:true, ruler:"Rome (Cassius)", tint:"#d8a898", note:"Cassius, raising money for the Roman civil war, sells the people of Emmaus, Gophna and two other towns into slavery when their tribute comes late, as Josephus tells; Lydda shares their fate (see Lod)."},
  {name:"Town under Herod", from:-42, to:-4, ruler:"Rome, then Herod", tint:"#d2c4a8", note:"The town is resettled; how soon its people were freed or returned is still being researched."},
  {name:"4 BCE", from:-4, to:-3, exact:true, ruler:"Rome", tint:"#d8a898", note:"After Herod's death the Roman governor Varus burns Emmaus in revenge for an attack on Roman troops; Josephus says its people had fled."},
  {name:"Emmaus–Nicopolis", from:-3, to:324, ruler:"Rome", tint:"#d2c4a8", note:"A Roman legion camps here in the war of 66–70 (to anchor). In the 220s the town is refounded as Nicopolis, ‘city of victory’ (to anchor). Many Christians identify it with the Emmaus of Luke 24 (one of several candidate sites)."},
  {name:"Byzantine basilica", from:324, to:640, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A large basilica and baptistery are built (excavations, to anchor). In 639 the plague of ʿAmwas, named after the town, kills many of the Arab army's leaders (to anchor)."},
  {name:"Early Islamic", from:640, to:1099, ruler:"The caliphates", tint:"#cdb8a2", note:"ʿAmwas is the first camp of the Muslim army in Palestine; later a village (to anchor)."},
  {name:"Crusader", from:1099, to:1187, ruler:"The Crusader Kingdom of Jerusalem", tint:"#e5c686", note:"The Crusaders build a smaller church inside the ruined basilica (to anchor)."},
  {name:"Village of ʿImwas", from:1187, to:1948, ruler:"The Ayyubids, the Mamluks, the Ottoman Empire, then the British Mandate", tint:"#c9d4b0", note:"ʿImwas is a farming village near Latrun, on the road from Jaffa to Jerusalem (surveys, to anchor). Its population in 1945 is to anchor."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed 1950; contested)", tint:"#c8b9a8", note:"After the battles for Latrun in 1948, ʿImwas lies in the Jordanian-held Latrun salient, beside a no-man's-land (to anchor). Jordan's census of 1961 counts 1,955 people in ʿImwas."},
  {name:"June 1967", from:1967, to:1968, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"In the war of June 1967 Israel takes the Latrun salient. The people of ʿImwas, Yalu and Bayt Nuba leave toward Ramallah and are not let back, and the three villages are destroyed. Israel's defence minister tells the UN he ordered it for strategic and security reasons; the villagers and Jordan call it an expulsion. Each side's words are on the card."},
  {name:"Canada Park", from:1968, to:2026, ruler:"Israel (the area is beyond the 1949 line; its status is contested)", tint:"#b4c6e0", note:"Canada Park, planted by the Jewish National Fund with Canadian donations from the 1970s, covers the villages' land; the basilica ruins are kept by a Catholic community (to anchor). The villagers and their descendants live mostly in Ramallah, Amman and elsewhere (to anchor). Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[1] = {"site": "basilica", "status": "draft", shows:"Josephus says twice that Cassius enslaved Emmaus with three other towns; in the second account the other two are named.", "claim": "In 43 BCE Cassius, angry at late payment of the tribute he demanded, enslaved the people of Gophna, Emmaus and two lesser towns, as Josephus tells.", "quote": "so he made slaves of Gophna and Emmaus, and two others of less note", "where": "Josephus, The Jewish War 1.11.2 (1.222), tr. W. Whiston (Project Gutenberg 2850).", "also": [{checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Jewish War, 28 Dec 2026.", "claim": "The same in Josephus' Greek.", "quote": "Γόφνα γοῦν καὶ Ἀμμαοῦν καὶ δύο ἑτέρας τῶν ταπεινοτέρων ἐξανδραποδισάμενος", "where": "Josephus, Jewish War 1.222 (Greek, ed. Niese; Perseus Digital Library)."}, {"claim": "His other account names all four towns.", "quote": "Cassius reduced four cities into a state of slavery, the two most potent of which were Gophna and Emmaus; and, besides these, Lydda and Thamna.", "where": "Josephus, Antiquities 14.11.2 (14.275), tr. W. Whiston (‘Lydia’ in the printed text, for Greek Λύδδα). Greek: «Γόφνα τε καὶ Ἀμμαοῦς, πρὸς ταύταις δὲ Λύδδα καὶ Θάμνα»."}]};
PERIOD_ANCHORS[3] = {"site": "basilica", "status": "draft", shows:"Josephus says that Varus burned Emmaus in revenge, after its people had fled.", "claim": "In 4 BCE, after Herod's death, the governor of Syria Varus had Emmaus burned in revenge for an attack on Roman troops; its people had fled.", "quote": "Emmaus was also burnt, upon the flight of its inhabitants, and this at the command of Varus, out of his rage at the slaughter of those that were about Arius.", "where": "Josephus, The Jewish War 2.5.1 (2.71), tr. W. Whiston (Project Gutenberg 2850 misprints ‘Emnaus’ and ‘Arias’). Greek: «κατεφλέγη δὲ καὶ Ἀμμαοῦς φυγόντων τῶν οἰκητόρων» (ed. Niese, Perseus). The attack on the Roman troops at Emmaus: War 2.4.3 (2.63)."};

PERIOD_ANCHORS[9] = {"site": "basilica", "status": "draft", shows:"Jordan's census of 1961 gives ʿImwas 1,955 people, Yalu 1,644 and Bayt Nuba 1,350.", "claim": "Jordan's census of 1961 counts the three Latrun villages.", "quote": "'Imwas 1,955 · Yalu 1,644 · Beit Nuba 1,350", "where": "Hashemite Kingdom of Jordan, Department of Statistics, First Census of Population and Housing, 18 November 1961, vol. 1 (Amman 1964), table 1.8, p. 24 (Ramallah sub-district). Together 4,949."};

PERIOD_ANCHORS[10] = {"site": "basilica", "status": "draft", "contested": true, shows:"Refugees told the UN that soldiers ordered them out under threat. Moshe Dayan said that the villages were destroyed for security reasons. An Israeli soldier wrote down their commander's words, which add punishment as a reason, and two villagers remember the march and being turned back.", "claim": "In June 1967 the people of ʿImwas, Yalu and Bayt Nuba left or were sent away, and the three villages were destroyed. Each side tells why and how in its own words.", "quote": "In the Latrun area are located the border-line villages of Emwas, Yalu and Beit Nuba, together containing a population of some 4,000 according to Israel information, and 10,000 according to information from the refugees. […] The first three villages mentioned have been destroyed.", "where": "THE UN: Report of the Secretary-General (mission of Nils-Göran Gussing), S/8158 (also A/6797), 2 October 1967, para. 58, p. 16.", "also": [{"claim": "THE VILLAGERS, as told to the UN mission.", "quote": "According to accounts from displaced persons, the Israel forces entered the three villages of Emwas, Yalu and Beit Nuba at 4.30 a.m. on 6 June and called the inhabitants to assemble, after which they were ordered under threat to leave in the direction of Ramallah. […] Those who wanted to go on to Emwas, Yalu and Beit Nuba were turned back.", "where": "S/8158, para. 62, p. 16."}, {"claim": "ISRAEL: the defence minister, as recorded by the UN mission.", "quote": "The Israel Minister of Defence, in his meeting with the Special Representative, stated that he had ordered the destruction of these damaged villages for strategic and security reasons since they dominated an important strategic area.", "where": "S/8158, para. 60, p. 16 (Moshe Dayan). An Israeli liaison officer told the mission ‘that the destruction had taken place mostly during the fighting’ (para. 59)."}, {"claim": "JORDAN, to the Security Council.", "quote": "It is obvious that this is part of a well-calculated plan, which involved several other front-line villages, and which aims at obliterating the demographic structure of the area.", "where": "Letter of the Permanent Representative of Jordan, S/8004 (A/6725), 21 June 1967 (written mainly on Qalqiliya). Jordan's complaints that ‘three villages in the Latrun area had been levelled’ are summarised in S/8158, para. 51."}, {"claim": "AN ISRAELI SOLDIER who was there: what his company was told.", "quote": "מפקד הפלוגה אמר שאת שלושת הכפרים בגיזרה – יאלו, בית נובא, עמואס, הוחלט לפוצץ. וזאת מסיבות אסטרטגיות טקטיות בטחוניות. ראשית, ליישר את האצבע של לטרון, שנית להעניש את קיני המרצחים, שלישית – למנוע מהמסתננים בעתיד בסיס.", "rtl": "he", "trans": "The company commander said that it had been decided to blow up the three villages in the sector, Yalu, Beit Nuba, Emwas, for strategic, tactical and security reasons: first, to straighten the Latrun finger; second, to punish the dens of murderers; third, to deny infiltrators a base in the future.", "transNote": "AI translation (Grok)", "where": "Amos Kenan, report of 10 June 1967 (typescript, p. 1), sent to MK Uri Avnery; published by the Akevot Institute. He also writes that they were told to keep returning villagers out by firing over their heads, and that there was ‘no written order’ for the expelled (p. 2)."}, {"claim": "THE NEIGHBOURING KIBBUTZ, Nahshon, votes in July 1967.", "quote": "בעד עלייה על אדמות הכפריים ועיבודן, במדה ויבקשו זאת מאתנו – 1, נגד – רוב קולות.", "rtl": "he", "trans": "In favour of going onto the villagers' lands and farming them, if we are asked to: 1; against: a majority.", "transNote": "AI translation (Grok)", "where": "Kibbutz Nahshon newsletter Al ha-Rekhes no. 60, 7 July 1967, p. 3 (pages glued shut at the time; Kibbutz Nahshon archive, published by the Akevot Institute)."}, {"claim": "A VILLAGER OF ʿIMWAS, 56 years on.", "quote": "كان الأهالي مرتبكين لا يعرفون ماذا يفعلون، وفي أيّ اتجاه يسيرون، ولا سيما كبار السن، وصبية صغار يبكون طلبا للماء، ونساء يبكين، وأطفال يلجأون طلبا للحماية في حضن أمهاتهم", "rtl": "ar", "trans": "The people were confused, not knowing what to do or which way to go, especially the old; small boys crying for water, women weeping, and children seeking shelter in their mothers' arms.", "transNote": "AI translation (Grok)", "where": "Hajj Muhammad Salih Abu Qutaysh, of ʿImwas, to Bilal Ghayth Kaswani, Falestinona, 5 June 2023."}, {"claim": "A VILLAGER OF YALU.", "quote": "عدت بعد عدة أيام إلى القرية لكن الاحتلال طردنا، فاضطررنا إلى الرجوع إلى بيتونيا", "rtl": "ar", "trans": "I went back to the village after several days, but the occupation drove us out, so we had to go back to Beituniya.", "transNote": "AI translation (Grok)", "where": "Mahmud Ayyad, of Yalu (27 in 1967), Falestinona, 5 June 2023."}], "more": ["Numbers: about 4,000 (Israeli information to the UN), 10,000 (the refugees), 5,000–7,000 homeless with two other villages (Jordan); Jordan's 1961 census counted 4,949 in the three villages. By the UN's report of October 1967 ‘at least 4,000’ had not been allowed back (para. 72).", "Still to come: the army's own order and the words of the commanders (Uzi Narkiss; Yitzhak Rabin's memoirs), the Knesset debates of 1967, and villagers' accounts recorded at the time in Arabic."]};

const SITES = [
  {id:"basilica", at:[34.9895, 31.8390], side:"right", phases:[
    ...perPeriod(-200, 1187, {name:"Emmaus–Nicopolis", state:"active", blurb:"The town and its churches. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1187, 1967, {name:"ʿImwas", state:"active", blurb:"The village beside the ruined basilica. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1967, 1968, {name:"ʿImwas (1967)", state:"ruin", blurb:"See the June 1967 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1968, 2027, {name:"Emmaus–Nicopolis ruins (Canada Park)", state:"ruin", blurb:"The basilica ruins and the village site. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-200, to:221, name:"Emmaus"},
  {from:221, to:640, name:"Nicopolis"},
  {from:640, to:2027, name:"ʿImwas"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Ἀμμαοῦς Emmaus", lang:"Greek", when:"Hellenistic and Roman", anchor:"1 Maccabees 3:40; Josephus (to cite)."},
  {form:"Νικόπολις Nicopolis", lang:"Greek", when:"From the 220s", anchor:"To cite."},
  {form:"عمواس ʿImwās / ʿAmwās", lang:"Arabic", when:"From the 7th century", anchor:"To cite."},
  {form:"אמאוס Emmaus", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "emmaus", name: "Emmaus–ʿImwas", title: "Emmaus, Nicopolis and ʿImwas through time",
  tri: [{t:"אמאוס", lang:"he"}, {t:"عمواس", lang:"ar"}, {t:"Emmaus–ʿImwas"}],
  center: [34.9895, 31.8390], zoom: 14.6, start: 0.3,
  labelAt: [34.9895, 31.8372], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Emmaus · Nicopolis · ʿImwas"
});
})();
