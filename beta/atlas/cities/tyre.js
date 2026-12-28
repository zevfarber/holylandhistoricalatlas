// Tyre / Ṣūr / Tsor: the Phoenician island city, from the Amarna letters to today's Lebanese town. Started 13 Dec 2026 (first lean pass,
// automatic pipeline; added from the borders map at Zev's request, 12 Dec). Bar for each period (Zev, 7 Dec): the place existed then,
// where it stood, and who ruled it. Consensus / general-knowledge labels, no anchors yet; anchors from Grok (briefs/tyre.md).
// Removals, each its own stop (Zev, 10 and 12 Dec): 332 BCE (Alexander sells the people into slavery), 1124 (the Muslim people leave
// under the Crusader surrender terms), 1291 (the Franks leave by sea before the Mamluks). Whether the modern flights (1978, 1982,
// 2006, 2024) need their own stops is asked in the brief; until anchored on both sides nothing is claimed about them (Zev, 11 Dec).
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Bronze Age", from:-2700, to:-1200, ruler:"Kings of Tyre, under Egypt in the Late Bronze Age", tint:"#e3c3a3", note:"A city stands on a rocky island just off the coast, with a mainland town opposite. In the 14th century BCE its king writes to Pharaoh in the Amarna letters."},
  {name:"Phoenician kingdom", from:-1200, to:-332, ruler:"The kings of Tyre, under Assyria, Babylon and Persia in turn", tint:"#d4a8a8", note:"Tyre is the leading Phoenician city, trading across the Mediterranean and founding colonies such as Carthage. Its king Hiram is Solomon's ally in the Bible. It holds out against long sieges by Assyrian and Babylonian kings."},
  {name:"332 BCE", from:-332, to:-331, exact:true, ruler:"Alexander the Great", tint:"#d6c2a0", note:"Alexander the Great builds a causeway to the island and takes Tyre after a seven-month siege. Thousands are killed and the rest of the people sold as slaves; the Greek and Latin historians, writing centuries later, give different numbers, and say some were first sent to Carthage or smuggled to Sidon. No Tyrian account survives."},
  {name:"Hellenistic, Roman and Byzantine", from:-331, to:634, ruler:"The Ptolemies and Seleucids, then Rome (from 64 BCE) and Byzantium", tint:"#c5b1d8", note:"Alexander's causeway, silting up, makes the island a peninsula. Tyre is a rich port and the seat of a bishop, with a great hippodrome, an aqueduct and a necropolis on the mainland."},
  {name:"Early Islamic", from:634, to:1124, ruler:"The Rashidun, Umayyad, Abbasid and Fatimid caliphates", tint:"#c9d6a6", note:"Ṣūr is a walled port, the base of a caliphal fleet; in the 11th century it is ruled by its own qadis under the Fatimids."},
  {name:"1124", from:1124, to:1125, exact:true, ruler:"The Kingdom of Jerusalem and Venice", tint:"#d6c2a0", note:"The Crusaders and Venice besiege Tyre for months. It surrenders on terms on 7 July 1124: those who wish may leave with what they can carry, and those who wish may stay. The Arabic chroniclers say nearly all its people left, except the weak."},
  {name:"Crusader", from:1125, to:1291, ruler:"The Kingdom of Jerusalem", tint:"#d4c5a0", note:"Tyre is one of the chief cities of the kingdom, with Venetian and Genoese quarters; William of Tyre, the kingdom's historian, is its archbishop. After 1187 it holds out against Saladin."},
  {name:"1291", from:1291, to:1292, exact:true, ruler:"The Mamluk Sultanate", tint:"#d6c2a0", note:"After the fall of Acre the Frankish governor, the knights and the rich leave Tyre by sea without a fight; the Frankish chronicler says the poor were left behind. The Mamluks take the city (that they pulled down its walls is to anchor)."},
  {name:"Mamluk and Ottoman", from:1292, to:1918, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"For centuries Ṣūr is a small fishing town among the ruins. It grows again from the 18th century as a port of the Shiʿi Jabal ʿAmil."},
  {name:"French Mandate", from:1918, to:1943, ruler:"British, then French military rule; the French Mandate of Lebanon (from 1920)", tint:"#d8b4b4", note:"Tyre becomes part of Greater Lebanon under the French Mandate."},
  {name:"Lebanon", from:1943, to:2026, ruler:"Lebanon", tint:"#b4c6e0", note:"Tyre is a town of independent Lebanon. Palestinian refugees of 1948 settle in camps around it. The town is hit in the wars of the following decades. The ancient remains are a UNESCO World Heritage Site since 1984."}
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
  {site:"island", status:"draft",
   shows:"Herodotus sailed to Tyre in the 5th century BCE to see its temple of Heracles.", claim:"Tyre was a Phoenician city with a famous temple of Heracles (Melqart); the Greek historian Herodotus sailed there in the 5th century BCE to see it.",
   quote:"ἔπλευσα καὶ ἐς Τύρον τῆς Φοινίκης, πυνθανόμενος αὐτόθι εἶναι ἱρὸν Ἡρακλέος ἅγιον.",
   trans:"I took ship to Tyre in Phoenice, where I heard that there was a very holy temple of Heracles.", transNote:"A. D. Godley (Loeb, 1920)",
   where:"Herodotus, Histories 2.44.",
   alt:""},
  {site:"island", status:"draft", role:"later",
   shows:"Three ancient historians agree that the Tyrians were killed or enslaved in great numbers, and each gives different figures. One adds that Sidonian soldiers secretly saved many.", claim:"Alexander took Tyre in 332 BCE after a long siege. The ancient historians, writing centuries later, say thousands were killed and the rest sold as slaves, but give different numbers. No Tyrian account survives.",
   quote:"τοὺς δὲ ἄλλους ἠνδραπόδισε, καὶ ἐπράθησαν Τυρίων τε καὶ τῶν ξένων ὅσοι ἐγκατελήφθησαν μάλιστα ἐς τρισμυρίους.",
   trans:"The rest of the prisoners were reduced to slavery; all the Tyrians and mercenary troops, to the number of about 30,000, who had been captured, being sold.", transNote:"E. J. Chinnock (1884), p. 133",
   where:"Arrian, Anabasis 2.24.5 (2nd century CE). Before this he gives about 8,000 Tyrians killed, and an amnesty for those who fled into the temple of Heracles, among them King Azemilcus (2.24.4–5).",
   also:[{quote:"ὁ δὲ βασιλεὺς τέκνα μὲν καὶ γυναῖκας ἐξηνδραποδίσατο, τοὺς δὲ νέους πάντας, ὄντας οὐκ ἐλάττους τῶν δισχιλίων, ἐκρέμασε. σώματα δʼ αἰχμάλωτα τοσαῦτα τὸ πλῆθος εὑρέθη ὥστε τῶν πλείστων εἰς Καρχηδόνα κεκομισμένων τὰ ὑπολειφθέντα γενέσθαι πλείω τῶν μυρίων καὶ τρισχιλίων.", trans:"The king sold the women and children into slavery and crucified all the men of military age. These were not less than two thousand. Although most of the non-combatants had been removed to Carthage, those who remained to become captives were found to be more than thirteen thousand.", where:"Diodorus Siculus 17.46.4 (1st century BCE); English: C. B. Welles (Loeb). He gives more than 7,000 killed (17.46.3)."},
    {quote:"Hi urbem quidem inter victores intraverant, sed cognationis cum Tyriis memores — quippe utramque urbem Agenorem condidisse credebant — multos Tyriorum, clam protegentes, ad sua perduxere navigia, quibus occultati Sidona devecti sunt. XV milia hoc furto subducta saevitiae sunt.", trans:"These had entered the city among the victors, but mindful of their kinship with the Tyrians ... they secretly protected many of the Tyrians and took them to their ships, in which they were hidden and conveyed to Sidon. By this deception 15,000 were saved from the victor's cruelty.", where:"Quintus Curtius Rufus 4.4.15 (1st century CE); English: J. C. Rolfe (Loeb). He gives 6,000 armed men killed and 2,000 crucified along the shore (4.4.16–17)."}],
   alt:"Killed: about 8,000 (Arrian), more than 7,000 (Diodorus), 6,000 armed men (Curtius). Sold or captive: about 30,000 (Arrian), more than 13,000 after most non-combatants had gone to Carthage (Diodorus); 15,000 smuggled to Sidon (Curtius)."},
  null,
  null,
  {site:"island", status:"draft",
   shows:"Writers from both sides agree that Tyre's people were free to leave when the city surrendered. Fulcher says that those who wished to stay could stay in peace.", claim:"Tyre surrendered to the Crusaders and Venice on 7 July 1124 (23 Jumādā I 518) on terms: those who wished could leave with what they could carry, and those who wished could stay. The Arabic chroniclers say nearly all left, except the weak.",
   quote:"وفتح باب البلد وأذن للناس في الخروج فحمل كل منهم ما خف عليه واطاق حمله وترك ما ثقل عليه وهم يخرجون بين الصفَّين وليس احد من الافرنج يعرض لاحد منهم بحيث خرج كافة العسكرية والرعية ولم يبق منهم الا ضعيف لا يطيق الخروج", rtl:"ar",
   trans:"The gate of the town was opened and the people were allowed to leave. Each of them carried what was light for him and what he could carry, and left what was heavy. They went out between the two ranks, and not one of the Franks interfered with any of them, so that all the soldiery and the population went out, and none of them remained except the weak who could not leave.", transNote:"AI translation (Grok)",
   where:"Ibn al-Qalānisī, Dhayl Taʾrīkh Dimashq, AH 518, ed. H. F. Amedroz (1908), p. 211. He adds that some reached Damascus and the rest scattered.",
   also:[{quote:"Tandem post multas altercationes, parti placuit utrique, ut concesso civibus cum uxoribus et liberis, et omni substantia egressu libero, civitas Christianis tradatur. Si qui autem de civibus in eadem civitate magis optarent commorari, iis, salvis possessionibus et domiciliis, libera commorandi licentia concedatur.", trans:"At last, after much dispute, both sides agreed that the citizens should be granted free departure with their wives and children and all their goods, and that the city should be handed over to the Christians. But if any of the citizens preferred to stay in the same city, they should be freely allowed to stay, keeping their possessions and homes.", transNote:"AI translation (Grok)", where:"William of Tyre, Chronicon XIII.13 (RHC Occ. I, p. 574), written about 1170–1184."},
    {quote:"quicunque autem ex Saracenis in urbe remanere voluerunt, sub consuetudinis ratiocinio in pace remanserunt.", trans:"And whoever of the Saracens wished to remain in the city remained in peace, under the customary terms.", transNote:"AI translation (Grok)", where:"Fulcher of Chartres, Historia Hierosolymitana III.34.2, ed. Hagenmeyer (1913), pp. 734–735, an eyewitness of the kingdom; he dates it to the Nones of July (III.34.3)."}],
   more:["Ibn al-Athīr, al-Kāmil, AH 518 (RHC Or. I, pp. 358–359): its people ‘left it and were scattered through the lands … none remained except the weak’; he calls the loss ‘a great calamity for the Muslims’."],
   alt:""},
  null,
  {site:"island", status:"draft",
   shows:"A Frankish and an Arab writer both tell that Tyre was given up without a fight as its people fled.", claim:"After Acre fell in May 1291, the Frankish governor of Tyre, the knights and the rich left by ship without a fight. The Frankish chronicler says the poor stayed behind; the Arabic chronicler says the people fled, and the sultan took the city.",
   quote:"504. Or vous diray de la cité de Sur qui estoit une des fortes cité[s] dou monde : il avoit .j. bail en leuc dou roy, qui avoit nom messire Adan de Cafran, que sy tost come il vy les vaffiaus à vele quy eftoyent partis d'Acre, fi vuda & abandonna la fité de Sur, & tous les autres chevaliers & riche[s] gens; & les povres gens chaitis demourerent, homes & femes & anfans, que n'en avoyent vauffiau ou recullir.",
   trans:"Now I will tell you about the city of Tyre, which was one of the strongest cities in the world. There was a bailli there in the king's place, named Sir Adam of Cafran, who, as soon as he saw the ships under sail that had left Acre, emptied and abandoned the city of Tyre, and so did all the other knights and rich people; and the poor wretched people remained, men, women and children, who had no ship or refuge.", transNote:"AI translation (Grok)",
   where:"Les Gestes des Chiprois (the ‘Templar of Tyre’), §504, ed. G. Raynaud (1887), p. 254.",
   also:[{quote:"وكذلك هرب اهل مدينة صور فارسل السلطان وتسلمها", rtl:"ar", trans:"Likewise the people of the city of Tyre fled, so the sultan sent and took possession of it.", transNote:"AI translation (Grok); the edition's French: ‘La ville de Tyr fut également abandonnée par ses habitants’", where:"Abū l-Fidāʾ, al-Mukhtaṣar, AH 690 (RHC Or. I, p. 164)."}],
   alt:""},
  {site:"island", status:"draft",
   photo:{src:FP+"Tyre-Map-ArthurLukisMansell_1862_01.jpg?width=960", find:true, caption:"British Admiralty chart ‘Sûr, ancient Tyre’, surveyed 1859, published 1862.", credit:"Admiralty survey under A. L. Mansell; public domain, via Wikimedia Commons", href:C+"Tyre-Map-ArthurLukisMansell_1862_01.jpg"},
   shows:"The British navy's chart of 1859 draws Ṣūr on its peninsula and calls it ancient Tyre.", claim:"In the 19th century Ṣūr was a compact town on the old island, now a peninsula joined to the mainland by the silted causeway.",
   quote:"SÛR ANCIENT TYRE", where:"Title of the British Admiralty chart surveyed by F. B. Christian and F. J. Gray under A. L. Mansell (1859; published 25 April 1862). The chart marks the ‘Isthmus’, the ‘Ancient Port’ and the ‘Ancient Cathedral’.",
   alt:""},
  null,
  null
];

const SITES = [
  {id:"island", at:[35.1945, 33.2725], side:"left", phases:[
    ...perPeriod(-2700, -332, {name:"Island city", state:"active", blurb:"The walled city on the island. Position approximate.", known:"consensus", basis:"Excavations (to cite); ancient descriptions (to quote)."}),
    ...perPeriod(-332, 1292, {name:"Tyre (peninsula city)", state:"active", blurb:"The old city on the former island.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1292, 2027, {name:"Ṣūr (old town)", state:"active", blurb:"The old town on the peninsula; Roman and Crusader remains.", known:"general", basis:"The site itself."})
  ]},
  {id:"bass", at:[35.2080, 33.2700], side:"right", phases:[
    ...perPeriod(-331, 634, {name:"Necropolis, arch and hippodrome (al-Bass)", state:"active", blurb:"On the mainland, at the root of the causeway. Position approximate.", known:"consensus", basis:"Excavations of M. Chéhab (to cite)."}),
    ...perPeriod(634, 2027, {name:"al-Bass (ruins)", state:"ruin", blurb:"The Roman remains, now an archaeological site.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"rashidieh", at:[35.2180, 33.2360], side:"right", phases:[
    ...perPeriod(1950, 2027, {name:"Rashidieh refugee camp", state:"active", blurb:"Palestinian refugee camp south of the town. Position approximate.", known:"general", basis:"General knowledge; to anchor (UNRWA)."})
  ]}
];

const CITY_NAMES = [
  {from:-2700, to:-332, name:"Tyre (Ṣur)"},
  {from:-332,  to:634,  name:"Tyros"},
  {from:634,   to:1124, name:"Ṣūr"},
  {from:1124,  to:1291, name:"Tyre (Sur)"},
  {from:1291,  to:2027, name:"Ṣūr · Tyre"}
];

const EXTENTS = [
  {cls:"walled", from:-2700, to:-332, ring:oval(35.1950, 33.2725, 0.0060, 0.0040)},
  {cls:"walled", from:-332,  to:1292, ring:oval(35.1965, 33.2725, 0.0080, 0.0045)}
];

const NAMES = [
  {form:"Ṣur-ri / Ṣurru", lang:"Akkadian (Amarna letters)", when:"14th c. BCE", anchor:"Amarna letters EA 146–155 (to quote)."},
  {form:"צֹר Ṣor", lang:"Phoenician / Hebrew", when:"Iron Age", anchor:"Bible, 1 Kings 5:15; Phoenician inscriptions (to quote)."},
  {form:"Τύρος Tyros", lang:"Greek", when:"From the 5th c. BCE", anchor:"Herodotus 2.44 (to quote)."},
  {form:"صور Ṣūr", lang:"Arabic", when:"From the 7th c.", anchor:"Arabic geographers (to quote)."}
];
const NAME_MORE = ["The name means 'rock' in the Semitic languages (to cite)."];
const NAME_ALT = "Greek Tyros and Latin Tyrus come from the Semitic Ṣur, 'rock'.";

ATLAS.addCity({
  id: "tyre", name: "Tyre", title: "Tyre through time",
  tri: [{t:"צור", lang:"he"}, {t:"صور", lang:"ar"}, {t:"Tyre"}],
  center: [35.2020, 33.2650], zoom: 13.4, start: 0.3,
  labelAt: [35.1960, 33.2725], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ṣurru · Ṣor · Tyros · Ṣūr · Tyre"
});
})();
