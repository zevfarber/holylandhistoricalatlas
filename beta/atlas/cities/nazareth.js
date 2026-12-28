// Nazareth / an-Nāṣira / Natzrat: the Gospels' village, a Byzantine and Crusader shrine town, an Ottoman town, and the largest Arab
// city in Israel. Started 12 Dec 2026 (first lean pass, automatic pipeline). Bar for each period (Zev, 7 Dec): the place existed then,
// where it stood, and who ruled it. Consensus / general-knowledge labels, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/nazareth.md). Never fill quotes in from memory.
// Nazareth's own people were not driven out in 1948 (the town surrendered in July 1948); refugees from nearby villages (e.g. Ṣaffūriyya)
// came to it. Those removals have their own stops at the villages (see sepphoris.js). The brief asks whether any group left Nazareth.
(function(){

const STOPS = [
  {name:"Late Hellenistic and Roman", from:-100, to:330, ruler:"The Hasmoneans, Herod, Herod Antipas, then Rome", tint:"#c5b1d8", note:"A small Jewish farming village stands on the hillside, with houses and storage pits cut in the rock. The Gospels name it as the home town of Jesus."},
  {name:"Byzantine", from:330, to:640, ruler:"The Eastern Roman Empire", tint:"#c5b1d8", note:"Christian pilgrims come to Nazareth, and churches are built over the places linked to Mary and Jesus, among them the church of the Annunciation."},
  {name:"Early Islamic", from:640, to:1099, ruler:"The Rashidun, Umayyad, Abbasid and Fatimid caliphates", tint:"#c9d6a6", note:"Nazareth stays a small village with its churches."},
  {name:"Crusader", from:1099, to:1263, ruler:"The Kingdom of Jerusalem; Ayyubid from 1187; in Crusader hands again from 1229 (terms to check) to 1263", tint:"#d4c5a0", note:"The Crusaders make Nazareth the seat of an archbishop and build a great church of the Annunciation. In 1263 the Mamluk sultan Baybars destroys it."},
  {name:"Mamluk and Ottoman", from:1263, to:1918, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1517)", tint:"#cdb8a2", note:"After centuries as a small village, Nazareth grows again: the Franciscans return in 1620, and in the 18th century, under the Galilee ruler Ẓāhir al-ʿUmar, it becomes a town of Christians and Muslims."},
  {name:"British", from:1918, to:1948, exactFrom:true, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"British forces reach Nazareth in September 1918. Nazareth is the seat of a district, an Arab town of Christians and Muslims."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"Israel (military rule)", tint:"#d6c2a0", note:"Nazareth surrenders to Israeli forces on 16 July 1948. The next day the brigade headquarters asks whether to remove its inhabitants; Ben-Gurion says no, and most of the people stay. Still, hundreds or thousands leave during and after the fighting (estimates differ), some for Lebanon, and some later return; refugees from nearby towns and villages crowd into the town."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel (military rule over its Arab citizens until 1966)", tint:"#b4c6e0", note:"The largest Arab city in Israel. From 1954 the government expropriates land of Nazareth's residents; on the hills beside it a Jewish town, first called Kiryat Nazareth, then Nazareth Illit, now Nof HaGalil, gets its first residents in December 1956. The new Basilica of the Annunciation is consecrated on 25 March 1969."}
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

const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";
const SRC = "Quotes gathered with an AI research assistant (ChatGPT, Dec 2026), still to check against the printed editions.";
const PERIOD_ANCHORS = [
  {site:"annunciation", status:"draft",
   shows:"The Gospel writers of the 1st century knew Nazareth as a town in Galilee.", claim:"Nazareth was a small village in Galilee in the late Hellenistic and Roman periods. Excavations beside the Annunciation compound found a dwelling of the late 2nd century BCE to the early 2nd century CE; the Gospels name the place as Jesus' home town.",
   quote:"Ἐν δὲ τῷ μηνὶ τῷ ἕκτῳ ἀπεστάλη ὁ ἄγγελος Γαβριὴλ ἀπὸ τοῦ θεοῦ εἰς πόλιν τῆς Γαλιλαίας ᾗ ὄνομα Ναζαρὲθ",
   trans:"In the sixth month the angel Gabriel was sent by God to a town of Galilee named Nazareth", transNote:"Greek: Nestle 1904",
   where:"Luke 1:26 (late 1st century CE). Also Mark 1:9: ‘ἦλθεν Ἰησοῦς ἀπὸ Ναζαρὲτ τῆς Γαλιλαίας’ (‘Jesus came from Nazareth of Galilee’).",
   more:["The excavated dwelling: Y. Alexandre, ‘The Settlement History of Nazareth in the Iron Age and Early Roman Period’, ʿAtiqot 98 (2020), pp. 25–92; p. 25: ‘The late Hellenistic to Early Roman-period dwelling incorporated a three-level complex of subterranean pits or silos.’ Strata: Iron IIA–B; late 2nd c. BCE to the first third of the 2nd c. CE; 12th–15th c.", "The Sisters of Nazareth site, about 100 m north-west: K. Dark, Antiquaries Journal 92 (2012), pp. 37–64: ‘a first-century AD domestic building – perhaps a courtyard house’. Its link with Jesus' family is not established.", "B. Bagatti, Excavations in Nazareth I (1969), p. 27, fig. 3; ch. 4.4 (Roman-period tombs).", SRC]},
  {site:"annunciation", status:"draft",
   shows:"A pilgrim of about 570 came to Nazareth for its miracles. A Hebrew list of priestly families, carved in Caesarea, names the town too.", claim:"In the Byzantine period Nazareth was a Christian pilgrimage town. A pilgrim from Piacenza came there about 570; a Hebrew list of priestly courses from Caesarea names it.",
   quote:"At vero de Tyro venimus in civitatem Nazareth, in qua sunt multae virtutes.",
   trans:"From Tyre we came to the town of Nazareth, in which there are many miracles", transNote:"Latin as in the Wikisource transcription; the Migne scan reads the adjective differently",
   where:"The Piacenza Pilgrim (‘Antoninus Placentinus’), Itinerarium 5, c. 570 CE.",
   also:[{quote:"נצרת", rtl:"he", trans:"Nazareth", where:"Caesarea inscription of the 24 priestly courses, fragment A, line 2: M. Avi-Yonah, IEJ 12 (1962), pp. 137–139; U. Leibner, Settlement and History (2009), p. 176. The course (18th, Happizzez) is restored from the parallel lists."}],
   more:["The inscription's date: Avi-Yonah, 3rd–4th c. CE (by the letters); Leibner (2009, pp. 176–177), 4th–7th c.; J. Naveh warned against dating stone inscriptions by letter forms alone. E. Tuccinardi questions the fragment's authenticity.", SRC]},
  {site:"annunciation", status:"draft",
   shows:"About 680 a Christian pilgrim saw Nazareth without a wall. About 943 al-Masʿūdī saw the church that its Christians revered.", claim:"Under the caliphs Nazareth (an-Nāṣira) was a village with churches. Arculf, about 680, found it unwalled with two large churches; al-Masʿūdī, about 943, saw a church there.",
   quote:"قرية يقال لها الناصرة من بلاد اللجون … ورأيت في هذه القرية كنيسة تعظمها النصارى", rtl:"ar",
   trans:"A village called an-Nāṣira, in the district of al-Lajjūn … I saw in this village a church that the Christians venerate", transNote:"Arabic as quoted in a later article; the edition itself (I, 123) not seen. Le Strange, Palestine under the Moslems (1890), p. 301, translates it",
   where:"al-Masʿūdī, Murūj al-dhahab, I, 123 (c. 943 CE).",
   also:[{quote:"Ciuitas Nazareth, ut Arculfus, qui in ea ospitatus est, narrat, et ipsa ut Cafarnaum murorum ambitum non habet", trans:"The town of Nazareth, as Arculf, who lodged in it, relates, like Capernaum has no circuit of walls", where:"Adomnán, De locis sanctis 2.26.1 (c. 680), ed. D. Meehan (1958), pp. 94–95."}],
   more:[SRC]},
  {site:"annunciation", status:"draft",
   photo:{src:FP+"Nazareth_Church_Crusaders1.jpg?width=960", find:true, caption:"A Crusader capital from the church of the Annunciation: Jesus walking on the water.", credit:"Darko Tepert (Donatus), CC BY-SA 2.5, via Wikimedia Commons (as reported; to check)", link:C+"Nazareth_Church_Crusaders1.jpg"},
   shows:"An archbishop of Nazareth witnessed a royal charter in 1160. The carved capital comes from the Crusaders' church of the Annunciation.", claim:"The Crusaders made Nazareth the seat of a Latin archbishop and built a great church of the Annunciation. Saladin took the town in 1187; it was in Crusader hands again in the 13th century until 1263.",
   quote:"Letardus, archiepiscopus Nazarenus", trans:"Letard, archbishop of Nazareth",
   where:"Charter of King Baldwin III, 1160, witness list: Cartulaire de l'église du Saint-Sépulcre de Jérusalem, no. 55.",
   more:["The capitals: Jerusalem 1000–1400: Every People Under Heaven (Metropolitan Museum, 2016), nos. 101a–e.", SRC]},
  {site:"annunciation", status:"draft",
   shows:"In 1263 Baybars' troops pulled down the church of Nazareth, as Abū al-Fidāʾ wrote some decades later. By 1812 Burckhardt counted it among the province's main towns.", claim:"In 1263 the Mamluk sultan Baybars had the church of Nazareth demolished. Under the Ottomans Nazareth grew again into a town of Christians and Muslims; by 1812 it was a leading town of the province of Acre.",
   quote:"وفي هذه السنة لما كان الملك الظاهر نازلاً على الطور أرسل عسكراً هدموا كنيسة الناصرة", rtl:"ar",
   trans:"In this year, when al-Malik al-Ẓāhir was encamped at (Mount) Tabor, he sent troops who demolished the church of Nazareth",
   role:"later", where:"Abū al-Fidāʾ (d. 1331), al-Mukhtaṣar fī akhbār al-bashar, year 661 AH (1263 CE). Written some decades later; it speaks of the church, not of the whole town.",
   also:[{quote:"Naszera is one of the principal towns of the Pashalik of Akka", where:"J. L. Burckhardt, Travels in Syria and the Holy Land (1822), p. 337, on his visit of 1812."}],
   more:["The Franciscans regained the shrine in 1620, with the support of Fakhr al-Dīn (Custodia Terrae Sanctae: ‘The Franciscans gained possession of the sanctuary in 1620’); a new church was built in 1730, under Ẓāhir al-ʿUmar. The White Mosque was begun in 1785 under al-Jazzār (Our Palestine; its waqf deed not seen).", "The 1596 Ottoman register entry for Nazareth (Hütteroth and Abdulfattah 1977) was not found.", SRC]},
  {site:"annunciation", status:"draft",
   shows:"In 1922 Nazareth had 7,424 people, about two thirds Christian and one third Muslim.", claim:"Under British rule from September 1918 Nazareth was a district town of Christians and Muslims. The 1922 census counted 7,424 people (4,885 Christians, 2,486 Muslims, 53 Jews); the 1931 census 8,756.",
   quote:"Nazareth — 2,486 — 53 — 4,885 — 7,424", transNote:"the census row: Muslims, Jews, Christians, total",
   where:"J. B. Barron, Palestine: Report and General Abstracts of the Census of 1922, Table III, ‘Population of Municipal Areas’.",
   more:["1931: E. Mills, Census of Palestine 1931, p. 75: Muslims 3,226, Jews 79, Christians 5,445, others 6, total 8,756; 1,834 occupied houses.", "1945 (Village Statistics, via UN Com.Tech/7/Add.1, p. 8): Muslims 5,600, Christians 8,600 (non-Jewish population only).", "British forces reached Nazareth on 20 September 1918 (Australian War Memorial; Liman von Sanders escaped capture there).", SRC]},
  {site:"annunciation", status:"draft", contested:true,
   shows:"Ben-Gurion's handwritten order says not to remove Nazareth's people. The brigade's commander recalls his horror at the plan to evacuate them. A man who was five that year tells how his father still sent the children to Lebanon.", claim:"On 16 July 1948 Nazareth's leaders signed its surrender to Israeli forces. The next day the Seventh Brigade's headquarters asked whether to remove the inhabitants and recommended removing all but the clergy; Ben-Gurion wrote back not to remove people from Nazareth. Most stayed, but some families left, among them part of the al-Fahoum family.",
   quote:"אל תרחיקו אנשים מנצרת", rtl:"he", trans:"Do not remove people from Nazareth", transNote:"להרחיק, ‘remove, send away’; Morris and Abbasi translate ‘expel’",
   where:"David Ben-Gurion's handwritten reply on the brigade's telegram of 17 July 1948 (IDF Archives 922/75/1025), as reproduced by Ynet (Operation Dekel photographs, item 14). The telegram: I. Pappé, Journal of Palestine Studies 49/3 (2020), p. 32, fig. 3: ‘Should I remove the inhabitants from the city of Nazareth?’",
   also:[{quote:"خشيَ والدي المرحوم إبراهيم الفاهوم على عائلتنا، فقرّر أن يُهرِّب ستةً مِنا إلى لبنان", rtl:"ar", trans:"My late father, Ibrahim al-Fahoum, feared for our family, so he decided to smuggle six of us into Lebanon", where:"Walid al-Fahoum, recalling 1948 as a five-year-old, interviewed by Ghāda Asʿad, 31 October 2012. He returned secretly in early 1950; an uncle never came back."},
     {quote:"Nazareth's civilian population was to be evacuated! I was shocked and horrified.", where:"Ben Dunkelman, commander of the Seventh Brigade, in a passage left out of his memoir Dual Allegiance and printed by P. Kidron in Blaming the Victims (1988), pp. 86–87. He names Haim Laskov as the officer who passed on the order."},
    {quote:"وغادر المدينة ، قبل احتلالها، الف من سكانها المسلمين ، ونفر قليل من المسيحيين .", rtl:"ar",
     trans:"Before it was occupied, a thousand of its Muslim residents left the city, and a small number of the Christians.", transNote:"Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.",
     where:"ʿĀrif al-ʿĀrif, al-Nakba, vol. 3, p. 628 (scan on Palestine Remembered). A Palestinian historian, writing in the 1950s. On p. 627 he writes that the city ‘fell without a fight’ (سقطت من غير قتال), the Arab Liberation Army having withdrawn shortly before."}],
   more:["The surrender's eleven clauses (unconditional surrender; the mayor stays; churches protected; equal civil rights): M. Abbasi, Holy Land Studies 9/2 (2010), pp. 201–203, from the IDF Archives (also cited as IDFA 2315/50/15 by Morris). Signatories for the town: Yusuf al-Fahum (mayor), Ibrahim al-Fahum, Nakhla Bishara, Samuel Khamis.", "That evening Golani was told not to expel Nazareth's people: B. Morris, The Birth of the Palestinian Refugee Problem Revisited (2004), pp. 419–420 (IDFA 1281/51/50). Ben-Gurion's diary (18 July) blamed Moshe Carmel; Carmel later denied it (Al Hamishmar, 9 May 1989).", "No expulsion of a whole group from Nazareth itself was found. Israeli intelligence (31 August 1948) reports continuing Muslim departures (Morris, p. 421).", SRC],
   alt:"How many left. US vice-consul R. Roberts (Haifa, 30 July 1948): about 500. A. Manna, Nakba and Survival (2022), p. 50: about 1,000. B. Morris (2004): 4,000–5,000, by comparing populations before and after. How it is framed: Morris and Abbasi stress that an expulsion was weighed and vetoed; Pappé (2020) reads the telegram as showing that removal was the expected outcome of conquest; Manna stresses the surrender and the town's leaders."},
  null
];

const SITES = [
  {id:"annunciation", at:[35.29783, 32.70204], side:"left", phases:[
    ...perPeriod(-100, 330, {name:"Village houses and caves", state:"active", blurb:"Remains of the Roman-period village under the basilica.", known:"consensus", basis:"Excavations (Bagatti; to cite)."}),
    ...perPeriod(330, 1263, {name:"Church of the Annunciation", state:"active", blurb:"Byzantine, then Crusader church over the grotto.", known:"consensus", basis:"Excavations (Bagatti); pilgrims' accounts (to quote)."}),
    ...perPeriod(1263, 1730, {name:"Church of the Annunciation (ruin)", state:"ruin", blurb:"Destroyed by Baybars in 1263; Franciscans back from 1620.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1730, 2027, {name:"Basilica of the Annunciation", state:"active", blurb:"A church rebuilt in 1730; the present basilica (architect Giovanni Muzio) consecrated on 25 March 1969.", known:"consensus", basis:"Custodia Terrae Sanctae: ‘was consecrated on 25 March 1969’."})
  ]},
  {id:"well", at:[35.30156, 32.70619], side:"right", phases:[
    ...perPeriod(330, 2027, {name:"Mary's Well / St Gabriel", state:"active", blurb:"The village spring; the Greek Orthodox church of St Gabriel stands about 100 m north.", known:"consensus", basis:"Pilgrims' accounts (to quote)."})
  ]},
  {id:"mosque", at:[35.29766, 32.70347], side:"right", phases:[
    ...perPeriod(1785, 2027, {name:"White Mosque", state:"active", blurb:"Begun in 1785 under al-Jazzār; minaret 1799; finished in the early 19th century. Linked to Sheikh ʿAbdallāh al-Fahoum and his family waqf.", known:"consensus", basis:"Our Palestine, ‘The White Mosque in Nazareth’ (waqf deed not seen)."})
  ]},
  {id:"nofhagalil", at:[35.3200, 32.7100], side:"left", phases:[
    ...perPeriod(1956, 2027, {name:"Nazareth Illit / Nof HaGalil", state:"active", blurb:"Jewish town on land expropriated from 1954; first residents December 1956 (the government gives 1957); renamed Nof HaGalil in 2019. Position approximate.", known:"consensus", basis:"Nof HaGalil municipality; N. Simhony (2020), pp. 2–4; a 1957 letter of Ben-Gurion quoted there."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:1948, name:"Nazareth"},
  {from:1948, to:2027, name:"Nazareth · an-Nāṣira"}
];

const EXTENTS = [
  {cls:"town",   from:1730, to:1948, ring:oval(35.2980, 32.7040, 0.0060, 0.0050)},
  {cls:"sprawl", from:1948, to:2027, ring:oval(35.3020, 32.7050, 0.0180, 0.0130)}
];

const NAMES = [
  {form:"Ναζαρέθ / Ναζαρέτ / Ναζαρά Nazareth", lang:"Greek (Gospels)", when:"1st c. CE", anchor:"Luke 1:26 (Ναζαρέθ); Mark 1:9 (Ναζαρέτ); Matthew 4:13 (‘καὶ καταλιπὼν τὴν Ναζαρὰ’)."},
  {form:"נצרת Natzrat", lang:"Hebrew (Caesarea inscription)", when:"Late antiquity (3rd–7th c. CE, debated)", anchor:"Caesarea priestly courses, fragment A, line 2 (Avi-Yonah 1962; Leibner 2009, p. 176)."},
  {form:"الناصرة an-Nāṣira", lang:"Arabic", when:"From the early Islamic period", anchor:"al-Masʿūdī (c. 943), I, 123: ‘قرية يقال لها الناصرة’; Yāqūt, Muʿjam al-buldān: ‘قرية بينها وبين طبريّة ثلاثة عشر ميلا’ (‘a village thirteen miles from Tiberias’)."},
  {form:"נצרת Natzrat", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = ["The village is not named in the Hebrew Bible, Josephus or the Mishnah; the first non-Christian mention is the Caesarea inscription (to check)."];
const NAME_ALT = "The name is linked by some to Hebrew netzer, ‘shoot, branch’ (B. Pixner 1992, with Isaiah 11:1), by others to natzar, ‘to watch’ (S. Merrill 1885, pp. 116–117); it is debated.";

ATLAS.addCity({
  id: "nazareth", name: "Nazareth", title: "Nazareth through time",
  tri: [{t:"נצרת", lang:"he"}, {t:"الناصرة", lang:"ar"}, {t:"Nazareth"}],
  center: [35.3030, 32.7050], zoom: 14.0, start: 0.2,
  labelAt: [35.2980, 32.7040], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Nazareth · Natzrat · an-Nāṣira"
});
})();
