// Banias / Caesarea Philippi: Pan's cave and spring at a source of the Jordan; Philip's capital; Crusader–Muslim frontier
// town; Nimrod's Fortress above it; a Syrian village emptied and demolished in June 1967; a nature reserve under Israeli rule.
// Started 23 Dec 2026 (first lean pass, city pipeline, round 1). Removal stops (banias-2-check applied 29 Dec 2026: William of Tyre XIX.10 records the agreed departure): exact "1164" (Franks leave after Nur al-Din
// takes the town: to check) and exact "June 1967" (bare frame, dynamite rule). Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Paneion", from:-200, to:-20, ruler:"The Seleucids, then the Itureans", tint:"#d2c4a8", note:"A cave shrine of the god Pan above the spring; in 200 BCE Antiochus III defeats Egypt's army at Panium, and the land passes to the Seleucids (Polybius, to anchor)."},
  {name:"Caesarea Philippi", from:-20, to:324, ruler:"Herod, his son Philip, Agrippa II, then Rome", tint:"#d2c4a8", note:"Herod builds a temple to Augustus here; his son Philip founds a city, Caesarea, called ‘of Philip’, which Agrippa II renames Neronias (Josephus, coins, to anchor). The Gospels set Peter's confession in its villages (Mark 8:27)."},
  {name:"Byzantine", from:324, to:635, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A bishopric; Eusebius tells of a statue held to show Jesus and the woman he healed (to anchor)."},
  {name:"Early Islamic", from:635, to:1129, ruler:"The caliphates and the Seljuks", tint:"#cdb8a2", note:"Bāniyās is a town of the district of Damascus (geographers, to anchor)."},
  {name:"Frontier town", from:1129, to:1164, ruler:"The Assassins, then the Crusaders and the rulers of Damascus in turn", tint:"#e5c686", note:"In 1129 the Assassins hand Banias to the Franks; it changes hands several times between the Kingdom of Jerusalem and Damascus (William of Tyre; Ibn al-Qalanisi, to anchor)."},
  {name:"1164", from:1164, to:1165, exact:true, ruler:"Nur al-Din (Zengids)", tint:"#d8a898", note:"Nur al-Din takes Banias from the Franks in October 1164 (Ibn al-Athīr; William of Tyre gives 18 October; Abū Shāma gives the year 560, 1164–65). William of Tyre writes that those inside surrendered on terms: they would go out with all their belongings, freely and in peace. The Arabic chronicles give no terms and say nothing of the inhabitants; Ibn al-Athīr says Nur al-Din filled the fortress with his own men."},
  {name:"Nimrod's Fortress", from:1165, to:1517, ruler:"The Zengids, the Ayyubids, then the Mamluks", tint:"#d8c49c", note:"The Ayyubids build the great castle of al-Subayba on the ridge above the town in the 1220s; Baybars strengthens it (inscriptions, to anchor)."},
  {name:"Ottoman village", from:1517, to:1920, ruler:"The Ottoman Empire", tint:"#c9d4b0", note:"Banias is a village among the ruins by the spring (travellers, to anchor)."},
  {name:"Syrian village", from:1920, to:1967, ruler:"French Mandate Syria, then Syria", tint:"#c8b9a8", note:"The border agreed between Britain and France in 1923 leaves Banias in Syria; from 1949 it lies near the demilitarised zones of the armistice line (to anchor)."},
  {name:"June 1967", from:1967, to:1968, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"In June 1967 Israel takes the Golan Heights; the people of Banias leave and the village is later demolished (to anchor). Why and how is told differently; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Nature reserve", from:1968, to:2026, ruler:"Israel (the Golan, held since 1967; Israeli law since 1981, contested)", tint:"#b4c6e0", note:"The spring, the cave of Pan, the excavated city and Nimrod's Fortress are a nature reserve and national park (to anchor). Syria claims the Golan; the terms used for Israel's rule are contested. Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[5] = {"site": "spring", "status": "draft", "claim": "In October 1164 the people inside Banias surrendered to Nur al-Din on terms that they could leave with all their belongings.", shows:"William of Tyre, archbishop and chancellor of the Kingdom of Jerusalem, writing in the 1170s–80s: a surrender with a free and peaceful exit; he gives no numbers or destination. The Arabic chroniclers record the capture but say nothing of the inhabitants.", "quote": "eos qui intus erant ad deditionem compellens, pactis intervenientibus, quod cum rebus suis omnibus egredientes liberum haberent et pacificum exitum, civitatem recepit", "trans": "Compelling those who were inside to surrender, under agreements that, going out with all their belongings, they would have a free and peaceful departure, he received the city.", "transNote": "AI translation (Claude)", "where": "William of Tyre, Historia XIX.10, Recueil des historiens des croisades, Historiens occidentaux I.2 (Paris 1844), p. 899. He dates it 18 October, in Amalric's second year; the text prints 1167, which the 1844 editors correct to 1164. The Old French version on the same page says they ‘went away in safety and carried off all their belongings’.", "also": [{"claim": "IBN AL-ATHĪR, AL-KĀMIL, YEAR 559.", "quote": "فسمع الفرنج، فجمعوا، فلم تتكامل عدتهم، حتى فتحها، على أن الفرنج كانوا قد ضعفوا بقتل رجالهم بحارم وأسرهم، فملك القلعة، وملأها ذخائر، وعدة، ورجالا", "rtl": true, "trans": "The Franks heard of it and gathered, but their numbers were not yet complete before he took it, for the Franks had been weakened by the killing and capture of their men at Ḥārim. He took possession of the fortress and filled it with provisions, equipment and men.", "transNote": "AI translation (Claude)", "where": "Ibn al-Athīr (d. 1233), al-Kāmil, year 559 (Dhū l-Ḥijja = about October–November 1164); RHC Historiens orientaux I (Paris 1872), pp. 540–541; quoted from the Tadmurī edition (1997) via OpenITI."}, {"claim": "IBN KATHĪR, TWO CENTURIES LATER.", "quote": "وفي ذي الحجة منها فتح نور الدين مدينة بانياس، وقيل إنه إنما فتحها في سنة ستين فالله أعلم.", "rtl": true, "trans": "In Dhū l-Ḥijja of that year [559] Nūr al-Dīn took the city of Bāniyās; and it is said that he took it only in the year [5]60, and God knows best.", "transNote": "AI translation (Claude)", "where": "Ibn Kathīr (d. 1373), al-Bidāya wa-l-nihāya, Cairo: al-Saʿāda, vol. 12, p. 248, year 559."}], "more": ["Abū Shāma, al-Rawḍatayn (Cairo 1287 AH), vol. 1, pp. 139–140, retells Ibn al-Athīr under the year 560 and gives no terms.", "William adds that some blamed the knight Walter de Quaisneto and a canon named Roger for a treacherous surrender for money, but says he could confirm none of it."]};

const SITES = [
  {id:"spring", at:[35.6943, 33.2484], side:"left", phases:[
    ...perPeriod(-200, 1967, {name:"Banias", state:"active", blurb:"Cave of Pan, spring and town. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1967, 2027, {name:"Banias (ruins and spring)", state:"ruin", blurb:"Nature reserve. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"subayba", at:[35.7149, 33.2527], side:"right", phases:[
    ...perPeriod(1225, 1517, {name:"Qalʿat al-Subayba (Nimrod's Fortress)", state:"active", blurb:"Ayyubid and Mamluk castle. Position: OpenStreetMap.", known:"consensus", basis:"Inscriptions (to cite)."}),
    ...perPeriod(1517, 2027, {name:"Nimrod's Fortress (ruins)", state:"ruin", blurb:"The castle ruins. Position approximate.", known:"consensus", basis:"To cite."})
  ]}
];

const CITY_NAMES = [
  {from:-200, to:-2, name:"Paneas"},
  {from:-2, to:324, name:"Caesarea Philippi"},
  {from:324, to:2027, name:"Banias"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Πανεάς Paneas", lang:"Greek", when:"Hellenistic", anchor:"After Pan (to cite)."},
  {form:"Καισάρεια ἡ Φιλίππου Caesarea Philippi", lang:"Greek", when:"Roman", anchor:"Mark 8:27; Josephus (to cite)."},
  {form:"بانياس Bāniyās", lang:"Arabic", when:"Islamic period to today", anchor:"To cite."},
  {form:"בניאס Banias", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "banias", name: "Banias", title: "Banias and Caesarea Philippi through time",
  tri: [{t:"בניאס", lang:"he"}, {t:"بانياس", lang:"ar"}, {t:"Banias"}],
  center: [35.703, 33.250], zoom: 14.0, start: 0.3,
  labelAt: [35.6943, 33.2470], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Paneas · Caesarea Philippi · Banias"
});
})();
