// Ramla / al-Ramla / Ramleh: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/ramla.md). Never fill quotes in from memory.
// Ramla is the one city in the land founded by the early Muslim rulers (c. 715), on sand 4 km south-west of Lydda.
// The emptying of the town in July 1948 has its own contested stop; anchored 18 Dec 2026 from Grok's report
// (holylandatlas-research/reports/ramla/, scope: 1948 only; other stops await the routine pass).
// 16 Dec removal audit: new exact stop 1099 (Muslim population flees before the First Crusade). Brief ramla-2 also asks about 1187 and Saladin's razing of 1191.
(function(){

const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Umayyad to Fatimid", from:715, to:1099, ruler:"The Umayyad, Abbasid, then Fatimid caliphates (capital of the district of Filastin)", tint:"#c9d6a6", note:"About 715 the Umayyad prince Sulayman ibn ʿAbd al-Malik founds al-Ramla, ‘the sand’, as the capital of the district of Filastin, with a palace, the White Mosque and cisterns. It becomes the largest city in the land, until earthquakes (1033, 1068) and war weaken it."},
  {name:"1099", from:1099, to:1100, exact:true, ruler:"The Fatimid caliphate, then the First Crusade", tint:"#d6c2a0", note:"As the army of the First Crusade comes up from the coast in June 1099, Ramla's Muslim people flee; the Crusaders find the town empty and take it without a fight."},
  {name:"Crusader", from:1100, to:1187, ruler:"The Kingdom of Jerusalem (lordship of Ramla)", tint:"#d6b8a8", note:"Taken by the Crusaders in 1099, it is the seat of a lordship and a bishop. Their church of Saint John later becomes the town's Great Mosque."},
  {name:"Ayyubid", from:1187, to:1191, ruler:"The Ayyubids (Saladin)", tint:"#cfc59e", note:"Saladin retakes Ramla in 1187."},
  {name:"1191", from:1191, to:1192, exact:true, ruler:"The Ayyubids (Saladin), at war with the Third Crusade", tint:"#d6c2a0", note:"As the Third Crusade advances from Jaffa, Saladin has Ramla's citadel and Lydda's church torn down, and orders the people of both places to move to inhabited places; few remain."},
  {name:"Ayyubid and Mamluk", from:1192, to:1516, ruler:"The Ayyubids, then the Mamluks", tint:"#cfc59e", note:"By the treaty of 1192 the Ramla–Lydda area is shared, then Ayyubid. Under the Mamluks it is a town on the post road from Cairo to Damascus; the White Tower, the minaret of the White Mosque, is built in 1318."},
  {name:"Ottoman", from:1516, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Ramla is a country town on the road from Jaffa to Jerusalem, with a Franciscan hospice for pilgrims, soap works and olive groves."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Ramla is a district town of 15,160 people in 1945: 11,900 Muslims and 3,260 Christians. A British war cemetery holds the dead of the First World War."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War: the end of the Mandate and the 1948 war", tint:"#d6c2a0", note:"The Arab Legion company leaves Ramla on the evening of 11 July 1948, and the town surrenders to Israeli forces the next morning without a battle. The men of fighting age are held; by 14 July nearly all the rest, townspeople and refugees from Jaffa, have gone east by bus, truck and on foot toward Ramallah. About 400 remain. The Israeli commander said the notables asked to leave; the former mayor said the surrender terms were broken and the people forced out."},
  {name:"Ramla", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Jewish immigrants are settled in the town; the remaining Arabs live under military rule until 1966. Ramla grows to some 80,000 people, about a quarter of them Arab."}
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
  {site:"town", status:"draft",
   shows:"Three Crusader writers and a Damascene one all tell that Ramla's people fled before the Franks arrived. One adds that they left their grain in the fields.", claim:"As the First Crusade came up in early June 1099 (about 2–3 June), Ramla's Muslim inhabitants fled; the Crusaders found the town empty.",
   quote:"Denique venimus ad urbem Ramola, quam Sarraceni dimiserant vacuam, propter metum Francorum", rtl:"",
   trans:"Then we came to Ramlah, which through fear of the Franks the Saracens had left empty.", transNote:"A. C. Krey, The First Crusade (1921), p. 243 (RHC prints ‘ab urbem’)",
   where:"Gesta Francorum: RHC Historiens occidentaux III (1866), p. 158.",
   also:[
    {quote:"Quum vero audissent Sarraceni qui habitabant in Ramulis, quia transieramus fluvium qui prope erat, deseruerunt munitionem et arma, et frumentum multum in areis, et messes quas collegerant.", rtl:"",
     trans:"But when the Saracens who lived in Ramlah heard that we had crossed the river near by, they left their fortifications and arms, and much grain in the fields, and crops which they had gathered.", transNote:"Krey (1921), p. 248, adjusted to the Latin (‘quas collegerant’)",
     where:"Raymond of Aguilers, Historia Francorum: RHC Occ. III, p. 291."},
    {quote:"de qua Sarraceni incolæ aufugerant pridie quam illuc pervenissent Franci", rtl:"",
     trans:"from which the Saracen inhabitants had fled the day before the Franks arrived there", transNote:"AI translation (Grok)",
     where:"Fulcher of Chartres, Historia Iherosolymitana I: RHC Occ. III, p. 354."},
    {quote:"واجفل الناس منهم من اماكنهم ونزلوا اولًا على الرملة فملكوها عند ادراك الغلّة", rtl:"rtl",
     trans:"and the people fled in panic from their abodes before them. They descended first upon al-Ramla, and captured it after the ripening of the crops.", transNote:"H. A. R. Gibb, The Damascus Chronicle of the Crusades (1932), p. 47",
     where:"Ibn al-Qalānisī, Dhayl taʾrīkh Dimashq, year 492, ed. Amedroz (1908), p. 136. The flight is of ‘the people’ along the route, not of Ramla by name."}],
   more:["Where they went: only Albert of Aachen (not an eyewitness) says that ‘all the citizens fled before the Christians into the mountains and deserted places, with their children, wives, herds and treasure’ (Historia V.42, RHC Occ. IV pp. 460–461; AI translation). He adds that the Crusaders left ‘Christian inhabitants’ there to work the land; whether local Christians who stayed or newcomers, the Latin does not say.", "Date: Pentecost (29 May) was kept at Caesarea (Gesta); Albert's army camped at the river of Ramla on a Thursday, which the RHC editors give as 2 June 1099. The Franks stayed three (Albert) or four (Fulcher) days.", "1187: Bahāʾ al-Dīn and Ibn al-Athīr say only that Saladin's forces took Ramla; no source seen speaks of its people leaving."],
   alt:""},
  null,
  null,
  {site:"town", status:"draft",
   shows:"Saladin had the citadel of Ramla torn down and ordered its people to move. Ibn Shaddād, who was with him, says that only a few stayed.", claim:"On 3 Ramadan 587 (about 24 September 1191), as Richard's army stood at Jaffa, Saladin had the citadel of Ramla and the church of Lydda torn down and ordered the residents of both places to move to inhabited places; only a few people remained.",
   quote:"وامر من كان فيهما من المقيمين بالانتقال الى المواضع العامرة وما كان بقي في المكانين الا نفرا يسيرا", rtl:"rtl",
   trans:"and he ordered those who were residing in them [the two places] to move to the inhabited places; and only a few people remained in the two places.", transNote:"AI translation (Grok); the 1897 PEF version (p. 300) reads ‘The inhabitants were obliged to emigrate to other centres of population, and very few people remained in the place.’",
   where:"Bahāʾ al-Dīn Ibn Shaddād, al-Nawādir al-sulṭāniyya, year 587: RHC Historiens orientaux III (1884), p. 268; English in The Life of Saladin (PPTS, 1897), p. 300. The Arabic dual (‘the two places’) covers Lydda and Ramla.",
   also:[{quote:"فلمّا خربت عسقلان رحل صلاح الدين عنها ثاني شهر رمضان ومضى الى الرملة فخرّب حصنها وخرب كنيسة لدّ", rtl:"rtl",
     trans:"When Ascalon had been destroyed, Saladin left it on 2 Ramadan and went to al-Ramla, and destroyed its fortress and destroyed the church of Lydda", transNote:"AI translation (Grok)",
     where:"Ibn al-Athīr, al-Kāmil, year 587: RHC Historiens orientaux II/1 (1887), p. 52. He does not mention the inhabitants."}],
   more:["The Crusader chronicle Itinerarium peregrinorum (ed. Stubbs 1864, IV.23 p. 280 and IV.32 p. 298) tells of Saladin ordering Ramla and St George (Lydda) destroyed, and in November 1191 Ramla ‘razed to the ground’; it says nothing about the inhabitants.", "Date: the RHC editors put 2 Ramadan 587 at 23 September 1191; Stubbs (p. 298 n. 1) dates the order to dismantle Ramla to 25 September."],
   alt:""},
  null,
  null,
  {site:"town", status:"draft",
   shows:"In 1945 Ramla had 15,160 people: 11,900 Muslims, 3,260 Christians and no Jews.", claim:"On the eve of 1948 Ramla was an Arab town of some 15,000 Muslims and Christians.",
   quote:"Ramle, Er (Urban): Moslems 11,900; Jews –; Christians 3,260; Others –; Total 15,160", rtl:"",
   where:"Government of Palestine, Village Statistics 1945, Ramle sub-district, p. 30, row 77 (given as a line here; an estimate as at 1 April 1945, not a census). Town and country lands together: 40,752 dunams.",
   more:[], alt:""},
  {site:"town", status:"draft", contested:true,
   photo:{src:FP+"Palestinians_in_Ramle_1948.jpg?width=960", caption:"Ramla, July 1948: townsmen surrender to Israeli forces. A photograph of the Israeli Government Press Office.", credit:"David Eldan, Israel Government Press Office, public domain, via Wikimedia Commons", href:C+"Palestinians_in_Ramle_1948.jpg"},
   shows:"Allon said that Ramla's notables had asked to leave. Rabin wrote that he and Allon had agreed to drive the people out. The town's former mayor, as a historian reports him, spoke of a broken agreement, and a man who stayed remembers being told to get out.", claim:"Ramla surrendered without a battle on 12 July 1948, and by 14 July nearly all its people were gone, taken east by bus and truck or on foot. Whether they asked to go or were forced out is told in opposite ways.",
   quote:"حدثني الشيخ مصطفى الخيري انه تم الاتفاق مع اليهود عند احتلالهم للرملة ان […] منازلهم. ولكنهم عادوا فاعتقلوا زهاء ثلاثة آلاف شاب في سن القتال. … ثم اجبروهم على الرحيل (٤٨/٧/١٤) فرحلوا عن طريق القباب … ومنها الى رام الله. ولم يبق فيها سوى اربعمئة نسمة.", rtl:"ar",
   trans:"Shaykh Muṣṭafā al-Khayrī told me that an agreement had been reached with the Jews upon their occupation of Ramla that [words unclear in the scan] their homes. Yet they went back and arrested around three thousand young men of fighting age. … Then they forced them to depart (14/7/48), so they left by way of al-Qubāb … and from there to Ramallah. Only four hundred souls remained in it.",
   where:"ʿĀrif al-ʿĀrif, al-Nakba, vol. 3 (1956–60), p. 610, on the word of Ramla's former mayor. P. 606: the Arab Legion company left at 8:15 on the evening of 11 July, and the town's own fighters an hour after midnight.",
   also:[{quote:"Ramle was taken over without a single shot. At that time, Ramle notables asked the Israelis to enable the population to leave for the Ramallah area (near Jerusalem) via Latrun. I agreed with one provision — that the Arab Legion agrees to accept them. When the Legion's agreement was given, I decided to provide them with vehicles and water", rtl:"",
     where:"Yigal Allon, commander of Operation Dani, at a press conference on 24 October 1979 (Jewish Telegraphic Agency, 25 Oct 1979). Also: ‘Ben Gurion gave no such order. I gave no such order and there was no such order.’"},
    {quote:"Allon repeated his question: ‘What is to be done with the population?’ B. G. waved his hand in a gesture which said, ‘Drive them out.’ Allon and I held a consultation. I agreed that it was essential to drive the inhabitants out", rtl:"",
     where:"Yitzhak Rabin, the operation's chief of operations, in a passage the Israeli censor cut from his memoirs (1979), as quoted from the New York Times by the Jewish Telegraphic Agency, 25 Oct 1979. Of Ramla he wrote that its people ‘watched and learned the lesson’ of Lydda and agreed to go if buses were provided."},
    {quote:"وبعدين جابوا اليهود قوّه قويّه من مدافع وطيارات, وقالوا اطلعوا من الرمله, وهيك احتلوا الرمله. بال 1948 بشهر رمضان انا بتذكر اخذوا الشباب على السجن, كل الشباب فوق ال 18 سنه كانوا ياخذوهم", rtl:"ar",
     trans:"And then the Jews brought a strong force of artillery and airplanes, and they said ‘Get out of Ramla’, and so they occupied Ramla. In 1948, in the month of Ramadan, I remember they took the young men to prison, every young man over 18 they would take",
     where:"ʿAbd al-Wahhāb Yūsuf Iblāsī, born in Ramla in 1934, one of those who stayed; interviewed on 12 January 2004 (Zochrot)."},
    {quote:"גם רמלה (האוכלוסין) הודיע שבעשר יחתמו על כניעה, אבל עדיין לא ידוע מה עושה הצבא.", rtl:"he",
     trans:"Ramla too (the population) announced that at ten they will sign a surrender, but it is not yet known what the army is doing.",
     where:"David Ben-Gurion's diary, 12 July 1948 (Ben-Gurion Archive). That noon he met Allon and Rabin at the operation's headquarters in Yazur; the diary records no order about the population."},
    {quote:"almost the whole of the Arab population fled or was expelled from the area under Jewish occupation. This included the large Arab populations of Jaffa, Haifa, Acre, Ramleh and Lydda.", rtl:"",
     where:"Count Folke Bernadotte, Progress Report of the United Nations Mediator on Palestine (A/648, 16 Sept 1948), p. 47. Same page: Ramleh and Lydda, ‘to which many thousands had fled from Jaffa and other localities’."}],
   more:["Numbers differ: al-ʿĀrif says about 3,000 young men were arrested and 400 people remained; Iblāsī remembers about 2,000 men held for nine months; an Israeli Defence Ministry heritage page says ‘hundreds of Muslim and Christian residents’ remained, and that ‘most of the town's residents abandoned it during the war, and some of them were expelled’.", "Dates differ: al-ʿĀrif gives 14 July for the forced departure; Israeli accounts put the emptying mostly on 12–13 July.", "Not yet seen: the surrender agreement of 12 July 1948; the orders and cables of Operation Dani headquarters and the Kiryati Brigade of 12–13 July (IDF Archive); the full New York Times text of Rabin's passage; the leaflets dropped on 11 July; the Arab Legion's own account (Glubb; ʿAbdallāh al-Tall).", "A second photograph, by Benno Rothenberg (Meitar Collection, National Library of Israel, CC BY 4.0), shows ‘prisoners from the city walking in the middle of the street’.", "Scholarship: B. Morris, Middle East Journal 40/1 (1986), pp. 82–109, and The Birth of the Palestinian Refugee Problem Revisited (2004): from the army's files, an expulsion ordered on 12 July with Ben-Gurion's approval, despite the surrender terms. A. Kadish, A. Sela and A. Golan, Kibbush Lod (2000): military need under threat of a Legion counter-attack, and panic; yet, as M. Bar-On notes (Cathedra 99, 2001, p. 166ff.), they too accept that headquarters decided on the night of 12–13 July to press the people to leave. W. Khalidi, N. Masalha and I. Pappé: a deliberate expulsion. Pages still to check."],
   alt:"Allon: the notables asked to leave and he gave them vehicles; there was no order to drive anyone out. Rabin: Ben-Gurion signalled ‘drive them out’, and Ramla's people agreed to go by bus after seeing Lydda. The former mayor, through al-ʿĀrif: the surrender agreement was broken and the people were forced out on 14 July. The UN Mediator: they ‘fled or was expelled’. All agree that the town surrendered without a fight and that almost no one was left."},
  null
];

const SITES = [
  {id:"white", at:[34.8661, 31.9275], side:"left", phases:[
    {from:715, to:1099, name:"The White Mosque (al-Jāmiʿ al-Abyaḍ)", state:"active", blurb:"The Friday mosque of the Umayyad capital, begun about 715.", known:"consensus", basis:"The mosque's remains; Arab geographers (al-Muqaddasi; to quote)."},
    {from:1099, to:1187, name:"The White Mosque (in Crusader hands)", state:"active", blurb:"The old mosque in the Crusader town.", known:"consensus", basis:"To anchor."},
    {from:1187, to:1516, name:"The White Mosque and Tower", state:"active", blurb:"Rebuilt by Saladin; the White Tower built as its minaret in 1318.", known:"consensus", basis:"The tower's building inscription (to quote)."},
    ...perPeriod(1516, 2027, {name:"The White Tower (ruins of the White Mosque)", state:"ruin", blurb:"The tower stands; the mosque around it is in ruins.", known:"consensus", basis:"The tower itself."})
  ]},
  {id:"pool", at:[34.8710, 31.9317], side:"right", phases:[
    {from:789, to:1099, name:"The Pool of the Arches (Bīr al-ʿAnaziyya)", state:"active", blurb:"An underground cistern with an inscription of 789 (Hijri 172), in the reign of Harun al-Rashid.", known:"consensus", basis:"The cistern's inscription (to quote)."},
    ...perPeriod(1099, 2027, {name:"The Pool of the Arches", state:"active", blurb:"The Abbasid cistern, still standing.", known:"consensus", basis:"The cistern itself."})
  ]},
  {id:"town", at:[34.8705, 31.9285], side:"left", phases:[
    {from:715, to:1099, name:"al-Ramla (capital of Filastin)", state:"active", blurb:"The new capital, founded about 715.", known:"consensus", basis:"Al-Baladhuri on the founding (to quote)."},
    {from:1099, to:1187, name:"Ramla (Crusader town)", state:"active", blurb:"The seat of a lordship; the church of Saint John.", known:"consensus", basis:"Crusader charters; the church building (to cite)."},
    {from:1187, to:1516, name:"al-Ramla (Mamluk town)", state:"active", blurb:"A post-road town; the Crusader church is the Great Mosque.", known:"consensus", basis:"To anchor."},
    {from:1516, to:1917, name:"al-Ramla (country town)", state:"active", blurb:"A town on the Jaffa–Jerusalem road.", known:"consensus", basis:"Ottoman registers; Survey of Western Palestine (to quote)."},
    {from:1917, to:1948, name:"Ramla (district town)", state:"active", blurb:"15,160 people in 1945, Muslims and Christians.", basis:"Village Statistics 1945, p. 30."},
    {from:1948, to:1949, exact:true, name:"Ramla (July 1948)", state:"active", blurb:"Surrenders to Israel on 12 July; by 14 July nearly all its people are gone. Contested: see the 1948 stop.", basis:"al-ʿĀrif, al-Nakba III, pp. 606, 610; Allon and Rabin (1979); Ben-Gurion's diary; UN A/648."},
    {from:1949, to:2027, name:"Ramla", state:"active", blurb:"The Israeli city; the old town with the Great Mosque and the Franciscan church.", basis:"General knowledge."}
  ]}
];

const CITY_NAMES = [
  {from:715,  to:1099, name:"al-Ramla"},
  {from:1099, to:1187, name:"Ramla · Rames"},
  {from:1187, to:1948, name:"al-Ramla"},
  {from:1948, to:2027, name:"Ramla · al-Ramla"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:715,  to:1099, ring:oval(34.8690, 31.9280, 0.0100, 0.0080)},
  {cls:"town",   from:1700, to:1948, ring:oval(34.8705, 31.9285, 0.0050, 0.0040)},
  {cls:"sprawl", from:1949, to:2027, ring:oval(34.8700, 31.9270, 0.0170, 0.0140)}
];

const NAMES = [
  {form:"الرملة al-Ramla", lang:"Arabic", when:"From c. 715", anchor:"Al-Baladhuri, Futuh al-Buldan, on the founding (to quote). The name means ‘the sand’."},
  {form:"Rames / Ramula", lang:"Latin, Old French", when:"Crusader period", anchor:"Crusader charters and chronicles (to quote)."},
  {form:"רמלה Ramla", lang:"Hebrew", when:"Medieval and modern", anchor:"Medieval Hebrew letters from Ramla in the Cairo Geniza (to quote); the Israeli city's official name."}
];
const NAME_MORE = ["Ramla was founded where no town stood before; Lydda, 4 km away, was the older city of the area."];
const NAME_ALT = "Christian tradition (from the Crusader period) identified Ramla with Arimathea, home of Joseph of Arimathea; scholars generally do not.";

ATLAS.addCity({
  id: "ramla", name: "Ramla", title: "Ramla through time",
  tri: [{t:"רמלה", lang:"he"}, {t:"الرملة", lang:"ar"}, {t:"Ramla · Ramleh"}],
  center: [34.8700, 31.9290], zoom: 14, start: 0.2,
  labelAt: [34.8700, 31.9360], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "al-Ramla · Rames · Ramla"
});
})();
