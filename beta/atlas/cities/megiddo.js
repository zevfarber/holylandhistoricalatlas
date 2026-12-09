// Megiddo: city data for the shared beta atlas map. Started 9 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the town existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" have not been seen in the original edition yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
// Megiddo is a mound (Tel Megiddo, Tell el-Mutesellim) with some twenty-five cities one above the other, abandoned in the 4th century BCE.
// After that the settlement moved south: Kefar Othnai and the Roman legionary camp (Legio), then the Arab town and village of al-Lajjun, depopulated in 1948.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Early Bronze",    from:-3300, to:-2000, ruler:"Canaanite towns", tint:"#e0c9a6", note:"One of the first walled towns of the land, with a series of temples on the mound, among them a great round altar."},
  {name:"Middle Bronze",   from:-2000, to:-1550, ruler:"Canaanite city-states", tint:"#d9b38c", note:"A fortified Canaanite city with a palace and city gate, guarding the pass from the coast into the Jezreel Valley."},
  {name:"Late Bronze",     from:-1550, to:-1150, ruler:"Canaanite city-states under Egypt", tint:"#e2b684", note:"Thutmose III defeats a coalition of Canaanite rulers here and takes the city after a siege; in the Amarna letters its ruler Biridiya writes to Pharaoh."},
  {name:"Iron Age",        from:-1150, to:-586,  ruler:"Kingdom of Israel, then Assyria", tint:"#cba3b3", note:"An Israelite royal city with gates, palaces and large pillared buildings; after 732 BCE the seat of the Assyrian province of Magidu. King Josiah of Judah falls here in 609 BCE."},
  {name:"Persian–Hellenistic", from:-586, to:-63, ruler:"Babylon, the Persian Empire, then the Hellenistic kingdoms", tint:"#b9c79c", note:"The last small settlement on the mound is given up in the 4th century BCE; the hill has been a ruin since."},
  {name:"Roman",           from:-63,   to:324,   ruler:"Rome", tint:"#d8a898", note:"South of the mound lies the village of Kefar Othnai and, from the early 2nd century CE, the camp of a Roman legion: Legio. A Christian prayer hall of the 3rd century has been found there."},
  {name:"Byzantine",       from:324,   to:637,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"The town by the old camp, called Legio and Maximianoupolis, is a road station and bishopric."},
  {name:"Early Islamic",   from:637,   to:1099,  ruler:"The caliphates", tint:"#a6cdb0", note:"al-Lajjūn (from Legio), a town at the edge of the province of Filasṭīn, with running water."},
  {name:"Crusader",        from:1099,  to:1187,  ruler:"Kingdom of Jerusalem", tint:"#e5c686", note:"A crusader village and estate (Legio, Lyon) in the lordship of Caesarea."},
  {name:"Ayyubid–Mamluk",  from:1187,  to:1516,  ruler:"Ayyubids, then the Mamluk Sultanate", tint:"#cdb8a2", note:"al-Lajjūn is a station on the Mamluk post road from Cairo to Damascus, with a khan."},
  {name:"Ottoman",         from:1516,  to:1918,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"al-Lajjūn, for a time the seat of a district (sanjak), then a village. In 1903–1905 the German Schumacher digs into the mound."},
  {name:"British",         from:1918,  to:1948,  ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Allenby's cavalry rides through the Musmus pass past al-Lajjūn in September 1918, the battle he later takes as his title. From 1925 to 1939 the University of Chicago excavates the mound."},
  {name:"Israel",          from:1948,  to:2026,  ruler:"Israel (the 1948 events contested)", tint:"#b4c6e0", note:"In 1948 the people of al-Lajjūn leave or are driven out; kibbutz Megiddo is founded on its lands in 1949. The mound is a national park and, since 2005, a World Heritage site."}
];

// Split one long phase along the period boundaries, so a card never shows a date from another period.
function perPeriod(from, to, f){
  return STOPS.filter(s => s.to > from && s.from < to).map(s => {
    const a = Math.max(from, s.from), b = s.to >= 2026 && to >= 2026 ? 2027 : Math.min(to, s.to);
    const p = Object.assign({}, f, {from:a, to:b});
    if (a === s.from && s.exactFrom) p.exactFrom = true;
    return p;
  });
}

const PERIOD_ANCHORS = [
  {site:"tel", status:"draft",
   photo:{src:FP+"Rounded_altar_in_megiddo_temple.jpg?width=960", caption:"The great round altar of the Early Bronze Age temple area on Tel Megiddo.", credit:"Avishai Teicher, public domain", href:C+"Rounded_altar_in_megiddo_temple.jpg"},
   claim:"In the Early Bronze Age Megiddo was already a town on the mound, with a series of temples; the stone round altar of the sacred area still stands.",
   where:"Tel Megiddo, Area J (sacred area), excavated by the University of Chicago (1925–1939; altar 4017) and the Tel Aviv University expedition (I. Finkelstein, D. Ussishkin, B. Halpern; since 1992). The altar is dated to the Early Bronze Age (EB III by the Chicago team; date to check with page).",
   more:["The ‘Great Temple’ of about 3000 BCE (Early Bronze I), excavated by the Tel Aviv expedition in 1996–1997 (Adams, Finkelstein, Ussishkin; to cite with pages)."],
   alt:"The dating of the altar and of the temples around it has been revised more than once (Kempinski; Ussishkin; Finkelstein; who says what, to cite)."},
  null,
  {site:"tel", status:"draft",
   photo:{src:FP+"ThutmosesIII-AnnalsOfThutmosesIII-Karnak.png?width=960", caption:"The Annals of Thutmose III on the walls of the Temple of Amun at Karnak, Egypt.", credit:"Jon Bodsworth, copyrighted free use", href:C+"ThutmosesIII-AnnalsOfThutmosesIII-Karnak.png"},
   claim:"In the Late Bronze Age Megiddo was a Canaanite city under Egyptian rule. In his 23rd year (mid-15th century BCE) Thutmose III defeated a coalition of Canaanite rulers led by the king of Kadesh outside Megiddo and took the city after a siege. About 1350 BCE its ruler Biridiya wrote to Pharaoh that Labʾayu was set on taking Magidda.",
   quote:"Had ye captured this city afterward, behold, I would have given Re this day; because every chief of every country that has revolted is within it; and because it is the capture of a thousand cities, this capture of Megiddo.",
   transNote:"English of J. H. Breasted, Ancient Records of Egypt II (1906), from the hieroglyphic (via Wikisource; § number and page to check)",
   where:"Annals of Thutmose III, Karnak, Temple of Amun, Hall of Annals (year 23 of his reign; the date of the battle in our calendar is reckoned as 1479 or 1457 BCE, depending on the chronology used).",
   also:[{quote:"u₃ a-nu-um-ma / ta-ri-iṣ pa-ni-[šu] / a-na la-qi₂-i / iri ma-gi-id-da{ki}",
     trans:"And now his face is set on taking Magidda (Megiddo)", transNote:"literal translation; ‘his’ is Labʾayu's; Moran's English to check",
     where:"Amarna letter EA 244 (Biridiya of Megiddo to Pharaoh), obverse 21 to reverse 3. Transliteration as on CDLI (P270997)."}],
   more:["Excavated: the Late Bronze palace near the city gate, with the hoard of carved ivories (Chicago, Stratum VIIA; G. Loud, The Megiddo Ivories, 1939).", "Cuneiform from the mound itself: a fragment of the Gilgamesh epic found at Megiddo in 1955 (to cite)."],
   alt:"The battle is the first in history described in detail. The city was taken by siege, not stormed, after the Egyptian army looted the field (Annals; who reads it how, to cite)."},
  {site:"tel", status:"draft",
   photo:{src:FP+"Shema_Seal_(Replica).jpg?width=960", caption:"A bronze cast of the seal of ‘Shema, servant of Jeroboam’, found at Megiddo in 1904. The original jasper seal is lost.", credit:"Fred Cherrygarden, CC BY-SA 4.0", href:C+"Shema_Seal_(Replica).jpg"},
   claim:"In the Iron Age Megiddo was a royal city of the kingdom of Israel, with large gates, palaces and pillared buildings. A seal of an official of King Jeroboam was found there. After the Assyrian conquest of 732 BCE it was the seat of the Assyrian province of Magidu; the Bible has King Josiah of Judah killed there in 609 BCE.",
   quote:"וַיֵּלֶךְ הַמֶּלֶךְ יֹאשִׁיָּהוּ לִקְרָאתוֹ וַיְמִיתֵהוּ בִּמְגִדּוֹ כִּרְאֹתוֹ אֹתוֹ", rtl:"he",
   trans:"and king Josiah went against him; and he slew him at Megiddo, when he had seen him", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917",
   where:"2 Kings 23:29 (Pharaoh Necho II, 609 BCE). The Book of Kings was completed in the 6th century BCE.",
   also:[{where:"The seal in the photo: found by G. Schumacher in 1904; its inscription reads ‘(belonging) to Shema, servant of Jeroboam’ (Hebrew lettering to check on the cast). Usually dated to Jeroboam II (8th century BCE); the original was sent to Istanbul and is lost.", what:"Seal of Shema"}],
   more:["The list of Shoshenq I (biblical Shishak) at Karnak names Megiddo among the towns of his campaign, late 10th century BCE (list number and hieroglyphs to quote).", "The Assyrian province of Magidu (Megiddo) after Tiglath-pileser III's campaign of 732 BCE: in the Assyrian eponym lists and administrative texts (to quote).", "Judges 1:27 lists Megiddo among the Canaanite cities Manasseh did not take; 1 Kings 9:15 has Solomon build ‘Hazor, and Megiddo, and Gezer’ (Sefaria; JPS 1917)."],
   alt:"Who built the great gate and the ‘stables’ is one of the best-known debates in biblical archaeology: Y. Yadin dated the six-chambered gate to Solomon (10th century BCE); I. Finkelstein's ‘low chronology’ dates these buildings to the Omride kings of Israel (9th century). Whether the pillared buildings were stables (Chicago; Halpern) or storehouses (Pritchard) is also debated (who says what, to cite)."},
  null,
  {site:"church", status:"draft",
   photo:{src:FP+"Akeptous_Inscription_2.jpg?width=960", caption:"The mosaic inscription of Akeptous in the Christian prayer hall at Kefar Othnai (Legio), 3rd century CE.", credit:"Vesafis Tzferris, CC BY-SA 4.0", href:C+"Akeptous_Inscription_2.jpg"},
   claim:"Under Rome the settlement moved south of the old mound: the village of Kefar Othnai and, from the early 2nd century CE, the camp of the Roman legion that gave the place its later name, Legio. In the village a Christian prayer hall of the 3rd century was found in 2005, with a mosaic naming ‘God Jesus Christ’.",
   where:"Megiddo prison compound, near Megiddo junction: excavated by Y. Tepper and the Israel Antiquities Authority (2005). The inscription reads, in the uploader's English, ‘The God loving Aketous has offered this altar to the God Jesus Christ as a memorial’ (Greek to transcribe from L. Di Segni's edition; date of the hall, c. 230 CE, to check).",
   more:["The legionary camp: Legio II Traiana and then Legio VI Ferrata were based here (Y. Tepper and M. J. Adams, excavations from 2013; to cite with pages).", "The village of Kefar Othnai is named in rabbinic sources (Mishnah Gittin 1:5; Hebrew to quote)."],
   alt:"Whether the hall is the earliest Christian prayer hall yet found, and its exact date, are debated (who says what, to cite)."},
  null,
  {site:"lajjun", status:"draft",
   claim:"Under the caliphs the town by the old Roman camp was al-Lajjūn, from Latin Legio. In 985 the geographer al-Muqaddasī calls it a town at the head of the border of Filasṭīn, in the hills, with running water.",
   quote:"اللجون: مدينة على رأس حد فلسطين في الجبال، بها ماءٌ جار رحبة نزيهة", rtl:"ar",
   trans:"al-Lajjūn: a town at the head of the border of Filasṭīn, in the hills; it has running water, and it is spacious and pleasant", transNote:"literal translation",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE). Arabic as on Arabic Wikisource; to check against M. J. de Goeje, BGA III (1877), p. 162 (page to check).",
   more:["The Early Islamic district (kūra) of al-Lajjūn in the province of al-Urdunn (to cite)."],
   alt:""},
  null,
  null,
  null,
  {site:"lajjun", status:"draft",
   claim:"British, Australian and Indian cavalry rode through the Musmus pass and past al-Lajjūn into the Jezreel Valley in September 1918, in the battle that ended Ottoman rule in Palestine; Allenby later took the title Viscount Allenby of Megiddo. Britain then ruled the area, under the Mandate from the 1920s.",
   quote:"The valley gradually narrows as the pass at Musmus is reached. … Overcoming its resistance, the cavalry encountered the remainder of the battalion at El Lejjun.",
   transNote:"original English (to check against the Gazette scan)",
   where:"General Allenby's despatch, Supplement to the London Gazette, 30 December 1918 (issue 31087), p. 15187, para. 17.",
   more:["The University of Chicago's Oriental Institute excavated the mound from 1925 to 1939 (P. L. O. Guy; G. Loud; to cite).", "Census of 1931 (E. Mills), al-Lajjūn: figures to check."],
   alt:""},
  {site:"lajjun", status:"draft", contested:true,
   claim:"In the 1948 war the Arab village of al-Lajjūn was captured by Israeli forces (May 1948) and its people left or were driven out; kibbutz Megiddo was founded on its lands in 1949. The mound became a national park, and in 2005 UNESCO inscribed it, with Hazor and Beersheba, as the ‘Biblical Tels’ World Heritage site.",
   where:"UNESCO World Heritage List, ‘Biblical Tels – Megiddo, Hazor, Beer Sheba’, inscribed 2005 (decision 29 COM 8B.38; wording to quote). For 1948: a primary source of each side is still to find (an IDF/Haganah report; refugees' testimony).",
   what:"al-Lajjūn and Megiddo after 1948 (anchor to come)",
   more:["Palestinian accounts: W. Khalidi (ed.), All That Remains (1992), on al-Lajjūn (page to cite). Israeli accounts: the history of kibbutz Megiddo and of Operation Gideon (to cite).", "Many people of al-Lajjūn settled in Umm al-Fahm, nearby (to cite)."],
   alt:"Who says what. Palestinians remember al-Lajjūn among the villages lost in the Nakba (the catastrophe) of 1948, whose people were not allowed to return; Israelis see 1948 as the War of Independence, and the kibbutz as founded on lands left in the war. Primary sources of both sides are still to be quoted."}
];

const TEL = [35.18444, 32.58528];     // Tel Megiddo (Tell el-Mutesellim)
const SITES = [
  {id:"tel", at:TEL, side:"right", phases:[
    {from:-3300, to:-2000, name:"Megiddo (Early Bronze town)", state:"active", blurb:"A walled town with temples on the mound."},
    {from:-2000, to:-1550, name:"Megiddo", state:"active", blurb:"A fortified Canaanite city with a palace and city gate.", basis:"Excavations (Chicago Strata XIII–X; Tel Aviv expedition), to cite with pages."},
    {from:-1550, to:-1150, name:"Megiddo (Magidda)", state:"active", blurb:"A Canaanite city under Egypt, with a palace and ivories."},
    {from:-1150, to:-586,  name:"Megiddo", state:"active", blurb:"A royal city of Israel, then an Assyrian provincial seat."},
    {from:-586,  to:-350,  name:"Megiddo (last settlement)", state:"active", blurb:"A small settlement on the mound (Chicago Stratum I).", basis:"Excavations: Stratum I, Babylonian–Persian (to cite with pages)."},
    {from:-350,  to:-63,   name:"Tel Megiddo (ruin)", state:"ruin", blurb:"The mound is given up.", basis:"Excavations: no settlement after the 4th century BCE (to cite)."},
    ...perPeriod(-63, 1918, {name:"Tell el-Mutesellim (ruin of Megiddo)", state:"ruin", blurb:"The abandoned mound above the road through the Musmus (ʿIron) pass.", basis:"The mound itself; identified with Megiddo by E. Robinson (1838), after Eusebius placed it near Legio (to cite)."}),
    ...perPeriod(1918, 2027, {name:"Tel Megiddo", state:"ruin", blurb:"Excavated by Chicago (1925–1939), Yadin (1960s) and Tel Aviv University (since 1992); a national park and World Heritage site.", basis:"General knowledge; UNESCO 2005 (see the Israel card)."})
  ]},
  {id:"church", at:[35.19131, 32.57117], side:"right", phases:[
    {from:100, to:324, name:"Kefar Othnai: Christian prayer hall", state:"active", blurb:"A village beside the legionary camp, with a Christian prayer hall."},
    ...perPeriod(324, 2027, {name:"Kefar Othnai (site)", state:"ruin", blurb:"The site of the village and its prayer hall, found in 2005 inside the Megiddo prison compound.", basis:"The excavation (Tepper, 2005)."})
  ]},
  {id:"legio", at:[35.17028, 32.57222], side:"left", phases:[
    {from:120, to:324, name:"Legio: Roman legionary camp", state:"active", blurb:"The camp of the Second Trajanic and then the Sixth Ironclad Legion.", basis:"Excavations of Y. Tepper and M. J. Adams (from 2013; to cite)."},
    ...perPeriod(324, 2027, {name:"Legio camp (ruin)", state:"ruin", blurb:"The remains of the camp, which gave the place its later name.", basis:"The excavations (to cite)."})
  ]},
  {id:"lajjun", at:[35.17778, 32.57472], side:"left", phases:[
    {from:324, to:637, name:"Legio / Maximianoupolis", state:"active", blurb:"A town and bishopric by the old camp.", basis:"To anchor (Eusebius' Onomasticon uses Legio as a reference point; bishops of Maximianoupolis at the councils)."},
    {from:637, to:1099, name:"al-Lajjūn", state:"active", blurb:"A town at the edge of Filasṭīn, with running water."},
    {from:1099, to:1187, name:"Legio / Lyon (al-Lajjūn)", state:"active", blurb:"A crusader village.", basis:"To anchor (crusader charters)."},
    {from:1187, to:1516, name:"al-Lajjūn", state:"active", blurb:"A station on the Mamluk post road, with a khan.", basis:"To anchor (Mamluk sources on the barīd)."},
    {from:1516, to:1918, name:"al-Lajjūn", state:"active", blurb:"A village, for a time the seat of an Ottoman district.", basis:"To anchor (the 1596 register; Ottoman documents)."},
    {from:1918, to:1948, name:"al-Lajjūn", state:"active", blurb:"An Arab village under the Mandate."},
    {from:1948, to:2027, name:"al-Lajjūn (depopulated) / kibbutz Megiddo nearby", state:"ruin", blurb:"The village emptied in 1948; a few buildings remain. Kibbutz Megiddo was founded nearby in 1949."}
  ]}
];

const CITY_NAMES = [
  {from:-3300, to:-1550, name:"Megiddo"},
  {from:-1550, to:-1150, name:"Magidda · Megiddo"},
  {from:-1150, to:-350,  name:"Megiddo · Magidu"},
  {from:-350,  to:120,   name:"(Megiddo in ruins)"},
  {from:120,   to:637,   name:"Legio · Kefar Othnai"},
  {from:637,   to:1948,  name:"al-Lajjūn"},
  {from:1948,  to:2027,  name:"Tel Megiddo · Megiddo"}
];

// All outlines are rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:-3300, to:-350, ring:oval(35.1844, 32.5853, 0.0022, 0.0018)},
  {cls:"town",   from:120,   to:637,  ring:oval(35.1740, 32.5730, 0.0035, 0.0025)},
  {cls:"town",   from:637,   to:1948, ring:oval(35.1778, 32.5747, 0.0025, 0.0018)}
];

const NAMES = [
  {form:"Magidda", lang:"Akkadian", when:"14th c. BCE",
   quote:"iri ma-gi-id-da{ki}", trans:"the town of Magidda", where:"Amarna letter EA 244 (CDLI P270997)"},
  {form:"Megiddo", lang:"Egyptian (in Breasted's English)", when:"15th c. BCE",
   anchor:"The Annals of Thutmose III (see the Late Bronze card); the hieroglyphic spelling (Mkty) is still to transcribe."},
  {form:"מְגִדּוֹ Megiddo", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he",
   quote:"וַיְמִיתֵהוּ בִּמְגִדּוֹ", trans:"and he slew him at Megiddo", where:"2 Kings 23:29",
   note:"Also מְגִדּוֹן Megiddon (Zechariah 12:11). ‘Armageddon’ (Revelation 16:16) is usually read as Har Megiddo, ‘mountain of Megiddo’ (who says so, to cite)."},
  {form:"Legio", lang:"Latin and Greek", when:"From the 2nd c. CE",
   anchor:"After the Roman legion camped here; Eusebius' Onomasticon uses it as a reference point (Greek to quote)."},
  {form:"اللجون al-Lajjūn", lang:"Arabic", when:"From the 7th c. to 1948", rtl:"ar",
   quote:"اللجون: مدينة على رأس حد فلسطين", trans:"al-Lajjūn: a town at the head of the border of Filasṭīn", where:"al-Muqaddasī (985)",
   note:"From Latin Legio."},
  {form:"تل المتسلم Tell el-Mutesellim", lang:"Arabic", when:"Ottoman to 20th c.", rtl:"ar",
   anchor:"‘Mound of the governor’: the Arabic name of the mound (earliest source to cite)."}
];
const NAME_MORE = [
  "The settlement moved: the mound of Megiddo was given up in the 4th century BCE, and later towns grew 1–2 km to the south (Kefar Othnai, Legio, al-Lajjūn).",
  "Allenby took the title Viscount Allenby of Megiddo after the 1918 battle."
];
const NAME_ALT = "";

ATLAS.addCity({
  id: "megiddo", name: "Megiddo", title: "Megiddo through time",
  tri: [{t:"מגידו", lang:"he"}, {t:"مجدو · اللجون", lang:"ar"}, {t:"Megiddo · al-Lajjūn"}],
  center: [35.1790, 32.5790], zoom: 14.2, start: 0.2,
  labelAt: [35.1640, 32.5880], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Megiddo · Magidda · Magidu · Legio · al-Lajjūn"
});
})();
