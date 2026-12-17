// Ramla / al-Ramla / Ramleh: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/ramla.md). Never fill quotes in from memory.
// Ramla is the one city in the land founded by the early Muslim rulers (c. 715), on sand 4 km south-west of Lydda.
// The expulsion of July 1948 has its own contested stop.
// 16 Dec removal audit: new exact stop 1099 (Muslim population flees before the First Crusade). Brief ramla-2 also asks about 1187 and Saladin's razing of 1191.
(function(){

const STOPS = [
  {name:"Umayyad to Fatimid", from:715, to:1099, ruler:"The Umayyad, Abbasid, then Fatimid caliphates (capital of the district of Filastin)", tint:"#c9d6a6", note:"About 715 the Umayyad prince Sulayman ibn ʿAbd al-Malik founds al-Ramla, ‘the sand’, as the capital of the district of Filastin, with a palace, the White Mosque and cisterns. It becomes the largest city in the land, until earthquakes (1033, 1068) and war weaken it."},
  {name:"1099", from:1099, to:1100, exact:true, ruler:"The Fatimid caliphate, then the First Crusade", tint:"#d6c2a0", note:"As the army of the First Crusade comes up from the coast in June 1099, Ramla's Muslim people flee; the Crusaders find the town empty and take it without a fight."},
  {name:"Crusader", from:1100, to:1187, ruler:"The Kingdom of Jerusalem (lordship of Ramla)", tint:"#d6b8a8", note:"Taken by the Crusaders in 1099, it is the seat of a lordship and a bishop. Their church of Saint John later becomes the town's Great Mosque."},
  {name:"Ayyubid", from:1187, to:1191, ruler:"The Ayyubids (Saladin)", tint:"#cfc59e", note:"Saladin retakes Ramla in 1187."},
  {name:"1191", from:1191, to:1192, exact:true, ruler:"The Ayyubids (Saladin), at war with the Third Crusade", tint:"#d6c2a0", note:"As the Third Crusade advances from Jaffa, Saladin has Ramla's citadel and Lydda's church torn down, and orders the people of both places to move to inhabited places; few remain."},
  {name:"Ayyubid and Mamluk", from:1192, to:1516, ruler:"The Ayyubids, then the Mamluks", tint:"#cfc59e", note:"By the treaty of 1192 the Ramla–Lydda area is shared, then Ayyubid. Under the Mamluks it is a town on the post road from Cairo to Damascus; the White Tower, the minaret of the White Mosque, is built in 1318."},
  {name:"Ottoman", from:1516, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Ramla is a country town on the road from Jaffa to Jerusalem, with a Franciscan hospice for pilgrims, soap works and olive groves."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Ramla is a district town of some 15,000 people in 1945, Muslims and Christians. A British war cemetery holds the dead of the First World War."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War: the end of the Mandate and the 1948 war", tint:"#d6c2a0", note:"Ramla surrenders to Israeli forces on 12 July 1948, in Operation Dani. In the days after, most of its people are taken by bus and truck or go on foot to the Arab lines; a few hundred remain. How and why they left is told differently."},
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
   claim:"As the First Crusade came up in early June 1099 (about 2–3 June), Ramla's Muslim inhabitants fled; the Crusaders found the town empty.",
   quote:"Denique venimus ad urbem Ramola, quam Sarraceni dimiserant vacuam, propter metum Francorum", rtl:"",
   trans:"Then we came to Ramlah, which through fear of the Franks the Saracens had left empty.", transNote:"A. C. Krey, The First Crusade (1921), p. 243 (RHC prints ‘ab urbem’)",
   where:"Gesta Francorum: RHC Historiens occidentaux III (1866), p. 158.",
   also:[
    {quote:"Quum vero audissent Sarraceni qui habitabant in Ramulis, quia transieramus fluvium qui prope erat, deseruerunt munitionem et arma, et frumentum multum in areis, et messes quas collegerant.", rtl:"",
     trans:"But when the Saracens who lived in Ramlah heard that we had crossed the river near by, they left their fortifications and arms, and much grain in the fields, and crops which they had gathered.", transNote:"Krey (1921), p. 248, adjusted to the Latin (‘quas collegerant’)",
     where:"Raymond of Aguilers, Historia Francorum: RHC Occ. III, p. 291."},
    {quote:"de qua Sarraceni incolæ aufugerant pridie quam illuc pervenissent Franci", rtl:"",
     trans:"from which the Saracen inhabitants had fled the day before the Franks arrived there", transNote:"Translation from the research report (Grok); to check",
     where:"Fulcher of Chartres, Historia Iherosolymitana I: RHC Occ. III, p. 354."},
    {quote:"واجفل الناس منهم من اماكنهم ونزلوا اولًا على الرملة فملكوها عند ادراك الغلّة", rtl:"rtl",
     trans:"and the people fled in panic from their abodes before them. They descended first upon al-Ramla, and captured it after the ripening of the crops.", transNote:"H. A. R. Gibb, The Damascus Chronicle of the Crusades (1932), p. 47",
     where:"Ibn al-Qalānisī, Dhayl taʾrīkh Dimashq, year 492, ed. Amedroz (1908), p. 136. The flight is of ‘the people’ along the route, not of Ramla by name."}],
   more:["Where they went: only Albert of Aachen (not an eyewitness) says that ‘all the citizens fled before the Christians into the mountains and deserted places, with their children, wives, herds and treasure’ (Historia V.42, RHC Occ. IV pp. 460–461; translation from the research report). He adds that the Crusaders left ‘Christian inhabitants’ there to work the land; whether local Christians who stayed or newcomers, the Latin does not say.", "Date: Pentecost (29 May) was kept at Caesarea (Gesta); Albert's army camped at the river of Ramla on a Thursday, which the RHC editors give as 2 June 1099. The Franks stayed three (Albert) or four (Fulcher) days.", "1187: Bahāʾ al-Dīn and Ibn al-Athīr say only that Saladin's forces took Ramla; no source seen speaks of its people leaving."],
   alt:""},
  null,
  null,
  {site:"town", status:"draft",
   claim:"On 3 Ramadan 587 (about 24 September 1191), as Richard's army stood at Jaffa, Saladin had the citadel of Ramla and the church of Lydda torn down and ordered the residents of both places to move to inhabited places; only a few people remained.",
   quote:"وامر من كان فيهما من المقيمين بالانتقال الى المواضع العامرة وما كان بقي في المكانين الا نفرا يسيرا", rtl:"rtl",
   trans:"and he ordered those who were residing in them [the two places] to move to the inhabited places; and only a few people remained in the two places.", transNote:"Translation from the research report (Grok); the 1897 PEF version (p. 300) reads ‘The inhabitants were obliged to emigrate to other centres of population, and very few people remained in the place.’",
   where:"Bahāʾ al-Dīn Ibn Shaddād, al-Nawādir al-sulṭāniyya, year 587: RHC Historiens orientaux III (1884), p. 268; English in The Life of Saladin (PPTS, 1897), p. 300. The Arabic dual (‘the two places’) covers Lydda and Ramla.",
   also:[{quote:"فلمّا خربت عسقلان رحل صلاح الدين عنها ثاني شهر رمضان ومضى الى الرملة فخرّب حصنها وخرب كنيسة لدّ", rtl:"rtl",
     trans:"When Ascalon had been destroyed, Saladin left it on 2 Ramadan and went to al-Ramla, and destroyed its fortress and destroyed the church of Lydda", transNote:"Translation from the research report (Grok); to check",
     where:"Ibn al-Athīr, al-Kāmil, year 587: RHC Historiens orientaux II/1 (1887), p. 52. He does not mention the inhabitants."}],
   more:["The Crusader chronicle Itinerarium peregrinorum (ed. Stubbs 1864, IV.23 p. 280 and IV.32 p. 298) tells of Saladin ordering Ramla and St George (Lydda) destroyed, and in November 1191 Ramla ‘razed to the ground’; it says nothing about the inhabitants.", "Date: the RHC editors put 2 Ramadan 587 at 23 September 1191; Stubbs (p. 298 n. 1) dates the order to dismantle Ramla to 25 September."],
   alt:""},
  null,
  null,
  null,
  null,
  null
];

const SITES = [
  {id:"white", at:[34.8660, 31.9270], side:"left", phases:[
    {from:715, to:1099, name:"The White Mosque (al-Jāmiʿ al-Abyaḍ)", state:"active", blurb:"The Friday mosque of the Umayyad capital, begun about 715.", known:"consensus", basis:"The mosque's remains; Arab geographers (al-Muqaddasi; to quote)."},
    {from:1099, to:1187, name:"The White Mosque (in Crusader hands)", state:"active", blurb:"The old mosque in the Crusader town.", known:"consensus", basis:"To anchor."},
    {from:1187, to:1516, name:"The White Mosque and Tower", state:"active", blurb:"Rebuilt by Saladin; the White Tower built as its minaret in 1318.", known:"consensus", basis:"The tower's building inscription (to quote)."},
    ...perPeriod(1516, 2027, {name:"The White Tower (ruins of the White Mosque)", state:"ruin", blurb:"The tower stands; the mosque around it is in ruins.", known:"consensus", basis:"The tower itself."})
  ]},
  {id:"pool", at:[34.8730, 31.9310], side:"right", phases:[
    {from:789, to:1099, name:"The Pool of the Arches (Bīr al-ʿAnaziyya)", state:"active", blurb:"An underground cistern with an inscription of 789 (Hijri 172), in the reign of Harun al-Rashid.", known:"consensus", basis:"The cistern's inscription (to quote)."},
    ...perPeriod(1099, 2027, {name:"The Pool of the Arches", state:"active", blurb:"The Abbasid cistern, still standing.", known:"consensus", basis:"The cistern itself."})
  ]},
  {id:"town", at:[34.8705, 31.9285], side:"left", phases:[
    {from:715, to:1099, name:"al-Ramla (capital of Filastin)", state:"active", blurb:"The new capital, founded about 715.", known:"consensus", basis:"Al-Baladhuri on the founding (to quote)."},
    {from:1099, to:1187, name:"Ramla (Crusader town)", state:"active", blurb:"The seat of a lordship; the church of Saint John.", known:"consensus", basis:"Crusader charters; the church building (to cite)."},
    {from:1187, to:1516, name:"al-Ramla (Mamluk town)", state:"active", blurb:"A post-road town; the Crusader church is the Great Mosque.", known:"consensus", basis:"To anchor."},
    {from:1516, to:1917, name:"al-Ramla (country town)", state:"active", blurb:"A town on the Jaffa–Jerusalem road.", known:"consensus", basis:"Ottoman registers; Survey of Western Palestine (to quote)."},
    {from:1917, to:1948, name:"Ramla (district town)", state:"active", blurb:"About 15,000 people in 1945.", basis:"Village Statistics 1945 (to quote)."},
    {from:1948, to:1949, exact:true, name:"Ramla (July 1948)", state:"active", blurb:"Surrenders to Israel; most of its people leave or are driven out. Contested: see the 1948 stop.", basis:"To anchor (Israeli and Palestinian primary accounts)."},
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
