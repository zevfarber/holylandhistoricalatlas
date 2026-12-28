// Sidon / Ṣaydā / Tsidon: Phoenician port city from the Amarna letters to today's Lebanese town. Started 13 Dec 2026 (first lean pass,
// automatic pipeline; added from the borders map, Zev 12–13 Dec: cities important on that map belong on this one). Bar for each period
// (Zev, 7 Dec): the place existed then, where it stood, and who ruled it. Consensus / general-knowledge labels, no anchors yet; anchors
// from Grok (briefs/sidon.md). Removals, each its own stop (Zev, 10 and 12 Dec): 677 BCE (Esarhaddon destroys the city and deports its
// people), 351 BCE (the city burns in its revolt against Artaxerxes III), 1110 (Muslim people leave under the Crusader surrender terms),
// 1291 (the Franks leave the Sea Castle). Whether modern flights (1948 arrivals, 1982, 1985) need their own stops is asked in the brief;
// nothing is claimed about them until anchored on both sides (Zev, 11 Dec).
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Bronze Age", from:-3000, to:-1200, ruler:"Kings of Sidon, under Egypt in the Late Bronze Age", tint:"#e3c3a3", note:"A harbour town on a small headland with offshore islets. In the 14th century BCE its king Zimredda appears in the Amarna letters."},
  {name:"Phoenician kingdom", from:-1200, to:-677, ruler:"The kings of Sidon, paying tribute to Assyria from the 9th century", tint:"#d4a8a8", note:"Sidon is one of the leading Phoenician cities; the Bible often names the Phoenicians as a whole 'Sidonians'."},
  {name:"677 BCE", from:-677, to:-676, exact:true, ruler:"The Assyrian Empire", tint:"#d6c2a0", note:"After Sidon rebels, the Assyrian king Esarhaddon destroys the city, beheads its king and deports its people, and builds a new town named after himself nearby."},
  {name:"Assyrian and Babylonian", from:-676, to:-539, ruler:"Assyria, then Babylon", tint:"#c9b9a0", note:"Sidon is rebuilt and again ruled by its own kings, under Assyria and then Babylon."},
  {name:"Persian", from:-539, to:-351, ruler:"The Persian Empire, through the kings of Sidon", tint:"#b9c79c", note:"Sidon is the chief city of Phoenicia under Persia and supplies its fleet. Its kings build the temple of Eshmun outside the city and are buried in great stone coffins."},
  {name:"351–345 BCE", from:-351, to:-345, ruler:"The Persian king Artaxerxes III", tint:"#d6c2a0", note:"Sidon leads a revolt against Persia; its king Tennes betrays it to Artaxerxes III. The Greek historian Diodorus, writing three centuries later, says the townspeople burned their houses with themselves inside, and puts the dead at over 40,000; a Babylonian chronicle records prisoners from Sidon brought to Babylon and Susa. The year is debated: Diodorus' archon year is 351/350; others give 347, 346 or 345."},
  {name:"Hellenistic, Roman and Byzantine", from:-345, to:636, ruler:"Persia, then Alexander (333 BCE), the Ptolemies and Seleucids, Rome (from 64 BCE) and Byzantium", tint:"#c5b1d8", note:"Sidon opens its gates to Alexander. It is a rich port, known for glass and purple dye, and later the seat of a bishop."},
  {name:"Early Islamic", from:636, to:1110, ruler:"The Rashidun, Umayyad, Abbasid and Fatimid caliphates", tint:"#c9d6a6", note:"Ṣaydā is a walled harbour town of the province of Damascus."},
  {name:"1110", from:1110, to:1111, exact:true, ruler:"The Kingdom of Jerusalem", tint:"#d6c2a0", note:"Baldwin I, with a Norwegian fleet under Sigurd, besieges Sidon. It surrenders on terms in December 1110: the governor, the soldiers and many townspeople leave for Damascus or Ascalon; those who stay are later heavily fined."},
  {name:"Crusader", from:1111, to:1291, ruler:"The Lordship of Sidon (Kingdom of Jerusalem); Ayyubid 1187–1197", tint:"#d4c5a0", note:"Sidon is the seat of a Crusader lordship. Saladin takes it in 1187; the Franks return. The Sea Castle is built on an islet in 1228, and the Templars buy the town in 1260."},
  {name:"1291", from:1291, to:1292, exact:true, ruler:"The Mamluk Sultanate", tint:"#d6c2a0", note:"After the fall of Acre the people of Sidon leave by way of the Sea Castle's island for Cyprus. The Templars hold the castle for a while, then slip away by night; the Mamluks take Sidon in July 1291 and pull the castle down."},
  {name:"Mamluk and Ottoman", from:1292, to:1918, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"Ṣaydā revives as a port. In the 17th century the emir Fakhr al-Dīn makes it his base and builds the Khan al-Franj for French merchants; it is the seat of an Ottoman province from 1660."},
  {name:"French Mandate", from:1918, to:1943, ruler:"British, then French military rule; the French Mandate (Greater Lebanon from 1920)", tint:"#b9c9d6", note:"Sidon becomes part of Greater Lebanon under French Mandate."},
  {name:"Lebanon", from:1943, to:2026, ruler:"The Lebanese Republic", tint:"#a9c4b0", note:"Ṣaydā is the main city of south Lebanon. Palestinian refugees arrive in 1948; the camp of ʿAyn al-Ḥilwa grows beside the town. Sidon is fought over in the wars of 1975–90."}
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
  {site:"city", status:"draft",
   shows:"Esarhaddon boasts that he threw Sidon's walls into the sea and carried its people off. A Babylonian chronicle confirms that the city was taken and plundered.", claim:"After Sidon rebelled, the Assyrian king Esarhaddon destroyed it (677/676 BCE), beheaded its king Abdi-Milkūti, carried off its people to Assyria, and built a new city nearby named after himself. A Babylonian chronicle records the same. No Sidonian account survives.",
   quote:"URU.ṣi-du-un-nu URU tuk-la-a-ti-šú ša qé-reb tam-tim na-du-ú a-bu-biš as-pu-un BÀD-šú u šu-bat-su as-suḫ-ma qé-reb tam-tim ad-di-ma a-šar maš-kán-šú ú-ḫal-liq",
   trans:"I leveled Sidon, his stronghold, which is situated in the midst of the sea, like a flood, tore out its wall(s) and its dwelling(s), and threw (them) into the sea; and I (even) made the site where it stood disappear.", transNote:"E. Leichty and the RINAP Project (ORACC)",
   where:"Esarhaddon's Nineveh prism, RINAP 4, Esarhaddon 1, col. ii 68–70 (ORACC Q003230). It goes on (ii 78–80) that he ‘took away his far-flung people who were beyond counting … to Assyria’, and (iii 7–15) that he settled people from the east in the towns around Sidon.",
   also:[{quote:"UN.MEŠ-šú DAGAL.MEŠ-te ša ni-ba la i-šá-a GU₄.MEŠ ṣe-e-ni ù ANŠE.NÍTA.MEŠ a-na mu-ʾu-de-e a-bu-ka a-na qé-reb KUR aš-šur.KI ú-pa-ḫir-ma LUGAL.MEŠ KUR.ḫat-ti", trans:"(and) took away his far-flung people who were beyond counting, oxen, sheep and goats, and donkeys in huge numbers to Assyria", transNote:"RINAP (ORACC)", where:"Esarhaddon 1, col. ii 78–80."},
    {quote:"The fourth year, Sidon was taken and plundered.", where:"Esarhaddon Chronicle, J.-J. Glassner, Mesopotamian Chronicles (2004), no. 16, p. 201 (English; the Akkadian not yet seen). Fifth year: ‘In the month of Tešrīt, the head of the king of Sidon was cut off and carried to Assyria.’"}],
   alt:"Both accounts come from the conquerors' side."},
  null,
  null,
  {site:"city", status:"draft", role:"later",
   shows:"A Babylonian chronicle records prisoners from Sidon being led to Babylon and Susa. The story of the people burning themselves in their houses comes from Diodorus, three centuries later.", claim:"Sidon led a revolt against Persia in the 340s BCE. Its king Tennes betrayed it to Artaxerxes III. A Greek historian, writing three centuries later, says the townspeople burned their ships, then shut themselves in their houses and burned them, and that over 40,000 died. A Babylonian chronicle records prisoners from Sidon brought to Babylon and Susa.",
   quote:"οἱ δὲ Σιδώνιοι πρὸ μὲν τῆς παρουσίας τοῦ βασιλέως ἐνέπρησαν ἁπάσας τὰς ναῦς, ὅπως μηδεὶς δύνηται τῶν κατὰ τὴν πόλιν ἐκπλεύσας ἰδίᾳ σωτηρίαν πορίζεσθαι· ἐπειδὴ δὲ τὴν πόλιν ἑώρων καὶ τὰ τείχη κατειλημμένα καὶ πολλαῖς μυριάσι στρατιωτῶν περιεχόμενα, συγκλείσαντες ἑαυτοὺς καὶ τὰ τέκνα καὶ γυναῖκας εἰς τὰς οἰκίας ἐνέπρησαν. φασὶ δὲ τοὺς ὑπὸ τοῦ πυρὸς τότε διαφθαρέντας σὺν τοῖς οἰκετικοῖς σώμασι γεγονέναι πλείους τῶν τετρακισμυρίων.",
   trans:"But the people of Sidon before the arrival of the King burned all their ships so that none of the townspeople should be able by sailing out secretly to gain safety for himself. But when they saw the city and the walls captured and swarming with many myriads of soldiers, they shut themselves, their children, and their women up in their houses and consumed them all in flames. They say that those who were then destroyed in the fire, including the domestics, amounted to more than forty thousand.", transNote:"C. L. Sherman (Loeb, 1952)",
   where:"Diodorus Siculus 16.45.4–5 (1st century BCE). He also says the king refused to take the city on terms, ‘to strike terror into the other cities’ (16.45.2).",
   also:[{quote:"the prisoners whom the king had taken [at] Sidon [were led] to Babylon and Susa", where:"Chronicle of the 14th year of Artaxerxes III, J.-J. Glassner, Mesopotamian Chronicles (2004), no. 28, p. 241 (English; the Akkadian not yet seen). It adds that women among the prisoners of Sidon entered the king's palace."}],
   more:["The date: Diodorus puts the story under the Athenian archon Theellus (351/350 BCE, 16.40.1). J. Elayi (Transeuphratène 32, 2006) dates the revolt's end to 347 from Sidon's coins; D. Barag (BASOR 183) and A. F. Rainey (AJBA 1, 1969) use 345; Livius.org gives ‘probably 346’. The Babylonian chronicle's 14th year of Artaxerxes III is 345/344."],
   alt:"No Persian or Sidonian account has been found."},
  null,
  null,
  {site:"city", status:"draft",
   shows:"An Arab and two Frankish writers agree that Sidon surrendered on terms. Some of its people left in safety, and others stayed under the king.", claim:"Baldwin I, with the Norwegian fleet of King Sigurd, took Sidon in December 1110 after a siege of about six weeks. It surrendered on terms: the governor, the soldiers and many townspeople left, for Damascus (Ibn al-Qalānisī) or Ascalon (Albert of Aachen); others stayed and were later heavily fined.",
   quote:"فخرج اليها قاضيها وجماعة من شيوخها وطلبوا من بغدادوين الامان فاجابهم الى ذلك وامنهم على انفسهم والاموال واطلق من اراد الخروج منها الى دمشق واستحلفوه على ذلك وتوثّقوا منه وخرج الوالي والزمام وجميع الاجناد والعسكرية وخلق كثير من اهل البلد وتوجّهوا الى دمشق لعشرٍ بقين من جمادى … سنة ٥٠٤ وكانت مدّة الحصار سبعةً واربعين يومًا", rtl:"ar",
   trans:"So its qāḍī and a group of its elders went out to him and asked Baldwin for a guarantee of safety. He granted them that, and gave them safety for their lives and property, and allowed those who wished to leave it to go to Damascus. They made him swear to this and took assurances from him. The governor, the controller of finances, all the troops and soldiery, and a great many of the people of the town went out and proceeded to Damascus, when ten [days] remained of Jumādā …, year 504; and the siege had lasted forty-seven days.", transNote:"AI translation (Grok)",
   where:"Ibn al-Qalānisī, Dhayl Taʾrīkh Dimashq, AH 504, ed. H. F. Amedroz (1908), p. 171. He adds that Baldwin later imposed twenty-odd thousand dinars on those who had stayed, and ‘impoverished them’.",
   also:[{quote:"Sidonii, sicut pepigerant, cum ammiraldo suo, circiter quinque milia, cum rebus suis in pace egressi sunt, usque ad Ascalonam proficiscentes; ceteri qui remanserant, sub jugo Regis et in ejus servitutem redacti sunt.", trans:"The Sidonians, as they had agreed, went out in peace with their emir, about five thousand, with their goods, setting out as far as Ascalon; the rest, who remained, were brought under the king's yoke and into his service.", transNote:"AI translation (Grok)", where:"Albert of Aachen, Historia Ierosolimitana XI.34 (RHC Occ. IV, p. 679)."},
    {quote:"hoc petierunt, hoc impetraverunt, sine donativo quidem sic solidarii abierunt; ruricolae vero sub pactione praedicta pacifice remanserunt.", trans:"This they asked, this they obtained: the hired soldiers departed thus, indeed without a donative; but the country people remained in peace under the aforesaid agreement.", transNote:"AI translation (Grok)", where:"Fulcher of Chartres, Historia Hierosolymitana II.44.7, ed. Hagenmeyer (1913), p. 548; the city surrendered ‘in the month of December’."}],
   more:["Snorri Sturluson, Heimskringla, Magnússona saga ch. 11 (13th century): ‘the heathens gave themselves up’, and King Sigurd gave the whole city to Baldwin (trans. Finlay and Faulkes, 2015, p. 152)."],
   alt:"Who left, and how many, differs: soldiers only (Fulcher), the emir and about 5,000 (Albert), the governor, troops and ‘a great many’ townspeople (Ibn al-Qalānisī)."},
  null,
  {site:"seacastle", status:"draft",
   shows:"A Frankish and an Arab writer both say that Sidon was already empty when the Mamluks took it.", claim:"After Acre fell in May 1291, the people of Sidon left the town for the Sea Castle's island and then for Cyprus. The Templars held the Sea Castle for a while, then slipped away by night to Cyprus. The Mamluk emir al-Shujāʿī took Sidon in late Rajab 690 (19–29 July 1291).",
   quote:"& prist la ville de Sayete quy les abitans avoient abandonnée, & estoient montés à l'ihle, & de l'ihle alerent en Chipre.",
   trans:"and took the city of Sayette, which the inhabitants had abandoned; they had gone up to the island, and from the island they went to Cyprus.", transNote:"AI translation (Grok)",
   where:"Les Gestes des Chiprois (the ‘Templar of Tyre’), §509, ed. G. Raynaud (1887), p. 257. §§510–511: the brothers in the castle left by night for Cyprus, and the Saracens took the castle and pulled it down (‘si l'abatirent’).",
   also:[{quote:"والقى الله الرعب في قلوب الفرنج الذين بساحل الشام فأخلوا صيدا وبيروت وتسلمها الخجاي في اواخر رجب", rtl:"ar", trans:"And God cast terror into the hearts of the Franks who were on the coast of Syria, so they evacuated Sidon and Beirut, and al-Shujāʿī took possession of them in the last part of Rajab.", transNote:"AI translation (Grok)", where:"Abū l-Fidāʾ, al-Mukhtaṣar, AH 690 (RHC Or. I, p. 164)."}],
   alt:""},
  null,
  null,
  null
];

const SITES = [
  {id:"city", at:[35.3709, 33.5604], side:"left", phases:[
    ...perPeriod(-3000, 1292, {name:"Sidon (old city)", state:"active", blurb:"The town on its headland by the harbour, under today's old city. Position approximate.", known:"consensus", basis:"Excavations at the College site (C. Doumet-Serhal, to cite)."}),
    ...perPeriod(1292, 2027, {name:"Ṣaydā (old city)", state:"active", blurb:"The old walled town and its souks.", known:"general", basis:"The site itself."})
  ]},
  {id:"seacastle", at:[35.3714, 33.5672], side:"left", phases:[
    ...perPeriod(1228, 2027, {name:"Sea Castle", state:"active", blurb:"The Crusader castle on an islet, joined to the shore by a causeway; built 1228.", known:"consensus", basis:"The building itself; date to anchor."})
  ]},
  {id:"eshmun", at:[35.3986, 33.5853], side:"right", phases:[
    ...perPeriod(-539, 636, {name:"Temple of Eshmun", state:"active", blurb:"The sanctuary of Sidon's healing god, northeast of the city by the Awali river. Position approximate.", known:"consensus", basis:"Excavations of M. Dunand (to cite); inscriptions of the kings of Sidon (to quote)."}),
    ...perPeriod(636, 2027, {name:"Temple of Eshmun (ruins)", state:"ruin", blurb:"The excavated sanctuary.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"khan", at:[35.3730, 33.5636], side:"right", phases:[
    ...perPeriod(1600, 2027, {name:"Khan al-Franj", state:"active", blurb:"The caravanserai built for French merchants in the 17th century.", known:"consensus", basis:"The building itself; date to anchor."})
  ]},
  {id:"camp", at:[35.3833, 33.5444], side:"right", phases:[
    ...perPeriod(1948, 2027, {name:"ʿAyn al-Ḥilwa refugee camp", state:"active", blurb:"Palestinian refugee camp southeast of the town. Position approximate.", known:"general", basis:"General knowledge; to anchor (UNRWA)."})
  ]}
];

const CITY_NAMES = [
  {from:-3000, to:-332, name:"Ṣidon"},
  {from:-332,  to:636,  name:"Sidon"},
  {from:636,   to:1110, name:"Ṣaydā"},
  {from:1110,  to:1291, name:"Sidon (Sagette)"},
  {from:1291,  to:2027, name:"Ṣaydā · Sidon"}
];

const EXTENTS = [
  {cls:"walled", from:-3000, to:1292, ring:oval(35.3745, 33.5620, 0.0040, 0.0035)},
  {cls:"town",   from:1292,  to:1948, ring:oval(35.3750, 33.5615, 0.0045, 0.0040)}
];

const NAMES = [
  {form:"Ṣiduna", lang:"Akkadian (Amarna letters)", when:"14th c. BCE", anchor:"Amarna letters EA 144 (Zimredda; to quote)."},
  {form:"צִידוֹן Ṣidon", lang:"Phoenician / Hebrew", when:"Iron Age", anchor:"Bible, Genesis 10:15; the Eshmunazar sarcophagus (to quote)."},
  {form:"Σιδών Sidōn", lang:"Greek", when:"From Homer on", anchor:"Homer, Iliad 6.290 (to quote)."},
  {form:"صيدا Ṣaydā", lang:"Arabic", when:"From the 7th c.", anchor:"Arabic geographers (to quote)."}
];
const NAME_MORE = ["The name is often explained as 'fishing place', from the Semitic root ṣ-y-d (to cite)."];
const NAME_ALT = "The Crusaders called the city Sagette or Saete.";

ATLAS.addCity({
  id: "sidon", name: "Sidon", title: "Sidon through time",
  tri: [{t:"צידון", lang:"he"}, {t:"صيدا", lang:"ar"}, {t:"Sidon"}],
  center: [35.3790, 33.5660], zoom: 13.6, start: 0.3,
  labelAt: [35.3745, 33.5605], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ṣiduna · Ṣidon · Sidōn · Ṣaydā · Sidon"
});
})();
