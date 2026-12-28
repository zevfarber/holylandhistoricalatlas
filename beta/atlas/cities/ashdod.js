// Ashdod / Azotus / Isdud: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// Anchors from Grok's report (holylandatlas-research/reports/ashdod), applied 12 Dec 2026. Never fill quotes in from memory.
// 16 Dec removal audit: new stop c. 711 BCE (Sargon II: conquest, resettlement). Hasmonean burning c. 147 BCE stays on the Hellenistic card (killing, not removal). Brief ashdod-2, applied 17 Dec (Sargon texts nos. 7, 1, 8).
// Three places: Tel Ashdod (the ancient city, inland) with the Arab village of Isdud beside it, emptied in 1948 ("1948" stop);
// Ashdod-Yam / Azotus Paralios / Minat al-Qalʿa, the harbour on the coast; and modern Ashdod, settled from November 1956 to the north-west.
(function(){

const STOPS = [
  {name:"Canaanite", from:-1650, to:-1175, ruler:"A Canaanite city under Egyptian rule (from c. 1550 BCE)", tint:"#e6d3b0", note:"A fortified town on the mound from the end of the Middle Bronze Age. In the Late Bronze Age it is a Canaanite town under Egypt; Ugaritic texts may name its merchants (debated)."},
  {name:"Philistine", from:-1175, to:-711, ruler:"The Philistines (one of their five cities)", tint:"#cba3b3", note:"Philistines settle on the mound early in the 12th century BCE; Ashdod becomes one of their five chief cities and grows into a lower city. The Bible places the temple of Dagon here."},
  {name:"c. 711 BCE", from:-711, to:-710, ruler:"Assyria", tint:"#d6c2a0", note:"Sargon II of Assyria takes Ashdod after its revolt. His inscriptions say he counted ‘the people of his land’ as booty and settled people from other conquered lands in their place, but give no number. Whether the mound then lay empty is debated. The year is 711 BCE in the standard edition (712 in older work)."},
  {name:"Assyrian", from:-710, to:-604, ruler:"The Assyrian Empire (a province from 711 BCE)", tint:"#c9b59e", note:"Ashdod rebels and Sargon II takes it in 711 BCE; pieces of his victory stele were found on the mound. A fortress is built on the coast at Ashdod-Yam."},
  {name:"Babylonian and Persian", from:-604, to:-332, ruler:"The Neo-Babylonian, then the Persian Empire (the province of Ashdod)", tint:"#b9c79c", note:"Ashdod is the seat of a province. Nehemiah complains that children of Judah speak ‘the language of Ashdod’."},
  {name:"Hellenistic", from:-332, to:-63, ruler:"The Ptolemies and Seleucids, then the Hasmoneans (from c. 147 BCE)", tint:"#b7c8c0", note:"Greek Azotus. The Hasmonean Jonathan burns its temple of Dagon about 147 BCE, and the city comes under Hasmonean rule."},
  {name:"Roman and Byzantine", from:-63, to:640, ruler:"Rome, then the Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"Inland Azotus declines while the harbour town on the coast, Azotus Paralios, grows. Both appear on the Madaba Map of the 6th century: ‘Ashdod, which is also Azotus’ and ‘Azotus by the sea’."},
  {name:"Early Islamic to Mamluk", from:640, to:1516, ruler:"The caliphates, the Crusader kingdom, the Ayyubids, then the Mamluks", tint:"#c9d6a6", note:"Isdud is a village and road station on the way from Egypt to Syria. On the coast a fortress (Minat al-Qalʿa) guards the shore and is used to ransom captives from Byzantine ships."},
  {name:"Ottoman", from:1516, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Isdud is a large village of farmers beside the ancient mound, on the road from Gaza to Jaffa; a khan serves travellers."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Gaza district)", tint:"#d8b4b4", note:"Isdud has some 4,600 people in 1945, with a school and a railway station."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War: Egyptian forces, then Israel", tint:"#d6c2a0", note:"The Egyptian army's advance stops at Isdud's bridge on 29 May 1948, and many villagers flee in the June fighting. When the Egyptians withdraw in late October most of the rest leave with them; Israeli forces enter about 28 October and expel the few hundred who stayed. They are not allowed back. How and why they left is told differently."},
  {name:"Israel", from:1949, to:1956, ruler:"Israel", tint:"#c9c0d8", note:"The village stands empty; some of its buildings survive on the mound. Moshavim are founded on its lands, and the dunes to the north-west stay empty until a new town is planned."},
  {name:"Ashdod", from:1956, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Immigrants from Morocco settle on the dunes on 25 November 1956, the start of a planned city and port, first called Ashdod-Yam. Its port opens in 1965 and it becomes a city in 1968, with some 228,000 people today."}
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
const PERIOD_ANCHORS = [
  null,
  {site:"tel", status:"draft",
   photo:{src:FP+"Ashdoda.jpg?width=960", find:true, caption:"‘Ashdoda’: a Philistine figurine of a woman merged with a chair, from Tel Ashdod (12th century BCE). Israel Museum.", credit:"שועל, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Ashdoda.jpg"},
   shows:"A small clay goddess, half woman and half chair, made by the Philistines who lived here in the 12th century BCE. The Bible has them bring the captured Ark to Ashdod.", checked:"28 Dec 2026", state:"The Hebrew compared with 1 Samuel 5:1–2 on Sefaria, 28 Dec 2026.", claim:"Early in the 12th century BCE the Philistines settled at Ashdod, which became one of their five chief cities. The Bible tells that they brought the captured Ark of the Covenant to the temple of their god Dagon here.",
   quote:"וּפְלִשְׁתִּים לָקְחוּ אֵת אֲרוֹן הָאֱלֹהִים וַיְבִאֻהוּ מֵאֶבֶן הָעֵזֶר אַשְׁדּוֹדָה", rtl:"he",
   trans:"Now the Philistines had taken the ark of God, and they brought it from Eben-ezer unto Ashdod", transNote:"1 Samuel 5:1; JPS 1917, from Sefaria",
   role:"tradition", where:"1 Samuel 5:1–2 (‘they brought it into the house of Dagon’). Joshua 13:3 lists ‘the five lords of the Philistines: the Gazite, and the Ashdodite, the Ashkelonite, the Gittite, and the Ekronite’.",
   more:["The excavations of M. Dothan (1962–72), published in Ashdod I–V (ʿAtiqot), are still to cite with pages."],
   alt:""},
  {site:"tel", status:"draft",
   shows:"Sargon of Assyria counts the king's family and ‘the people of his land’ among his booty. A second text of his says that the rebel leader ran away and left his family behind.", claim:"Sargon II says that after taking Ashdod he counted its king's family and ‘the people of his land’ as booty, and settled people from other lands he had conquered there. No Assyrian text gives a number for Ashdod.",
   quote:"DINGIR.MEŠ-šú DAM-su DUMU.MEŠ-šú DUMU.MUNUS.MEŠ-šú NÍG.ŠU NÍG.GA ni-ṣir-ti É.GAL-šú it-ti UN.MEŠ KUR-šú a-na šal-la-ti am-nu",
   trans:"I counted as booty his gods, his wife, his sons, his daughters, (his) property (and) possessions, the treasure of his palace, (along) with the people of his land.", transNote:"Akkadian and English of G. Frame, RINAP 2 (2021), via ORACC (CC BY-SA 3.0)",
   where:"Sargon II, Display Inscription from Khorsabad: Frame, RINAP 2, no. 7, ll. 105–107, p. 147 (ORACC Q006488). The Annals (no. 1, l. 261, p. 72) add: ‘(I) settled there people from the lands that I had conquered’ (UN.MEŠ KUR.KUR ki-šit-ti ŠU.II-ia i-na lìb-bi ú-še-šib).",
   also:[{quote:"ᵐia-ma-ni URU.as-du-da-a-a GIŠ.TUKUL.MEŠ-ia e-dúr-ma DAM-su DUMU.MEŠ-šú DUMU.MUNUS.MEŠ-šú e-zib-ma",
     trans:"Iāmānī of the city Ashdod took fright at my weapons, abandoned his wife, his sons, (and) his daughters", transNote:"Frame, RINAP 2",
     where:"Sargon II, small display inscription: RINAP 2, no. 8, ll. 11–12, p. 157. This text names no deportation: a governor is set ‘over all of his wide land and his prosperous people’."}],
   more:["I. Finkelstein and L. Singer-Avitz, Tel Aviv 28 (2001): Sargon ‘deported its population’ and the tell was not inhabited in the 7th century. D. Ben-Shlomo, Tel Aviv 30 (2003): ‘a continuous occupation without any gaps’; A. Shavit and A. Fantalkin agree (as summed up by S. Z. Aster, JNES 80, 2021, pp. 332–333).", "Archaeology: Stratum VIII (the lower city, Area D, and the gate, Area M), with mass burials, is attributed to Sargon (Aster p. 332, citing Dothan, Ashdod II–III, pl. 39, and Ashdod IV, pp. 28–33, 56–57; not yet read).", "The year: 711 BCE (Frame 2021; Fuchs 1998); 712 (Tadmor 1958). The Annals put it in Sargon's 11th year, the Nineveh Prism in his 9th.", "A letter of c. 710–709 (SAA 17 82) may speak of people from Babylonia deported to Ashdod (the verbs are restored)."],
   alt:"Sargon's own texts differ: the long ones claim the people were taken as booty, the short one names only the king's flight. How empty the town then was is debated."},
  {site:"tel", status:"draft",
   shows:"Sargon's own inscription and the book of Isaiah both record that Assyria took Ashdod.", claim:"When Ashdod's king Azuri stopped paying tribute, Sargon II of Assyria conquered Ashdod, Gath and Ashdod-Yam (711 BCE), settled people from other lands there and made it an Assyrian province. Pieces of a victory stele of Sargon were found on the mound.",
   quote:"URU.as-du-du URU.gi-im-tu URU.as-du-di-im-mu al-me ak-šud",
   trans:"I surrounded (and) conquered the cities Ashdod, Gath (and) Ashdod-Yam", transNote:"Akkadian and English of G. Frame, RINAP 2",
   where:"Sargon II, Display Inscription from Khorsabad: G. Frame, The Royal Inscriptions of Sargon II (RINAP 2, 2021), no. 7, ll. 90–109 (ORACC Q006488). The first mention of Ashdod-Yam. The year is given as 712 or 711 BCE.",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with Isaiah 20:1 on Sefaria, 28 Dec 2026.", quote:"בִּשְׁנַת בֹּא תַרְתָּן אַשְׁדּוֹדָה בִּשְׁלֹחַ אֹתוֹ סַרְגוֹן מֶלֶךְ אַשּׁוּר וַיִּלָּחֶם בְּאַשְׁדּוֹד וַיִּלְכְּדָהּ", rtl:"he",
     trans:"In the year that Tartan came into Ashdod, when Sargon the king of Assyria sent him, and he fought against Ashdod and took it",
     where:"Isaiah 20:1 (JPS 1917, from Sefaria)."}],
   more:["The stele fragments from Ashdod: RINAP 2 no. 104, Israel Museum (H. Tadmor, in Ashdod II–III, ʿAtiqot 9–10, 1971, pp. 192–197; not yet read). The surviving lines do not name Ashdod.", "Ashdod-Yam: a mudbrick fortification with earthen ramparts around a likely man-made harbour (Lorenzon, Cutillas-Victoria, Itkin and Fantalkin, Geoarchaeology 39, 2024, p. 35)."],
   alt:""},
  {site:"tel", status:"draft",
   shows:"Nehemiah complains that half the children of mixed marriages spoke ‘the speech of Ashdod’ and could not speak Judean.", checked:"28 Dec 2026", state:"The Hebrew compared with Nehemiah 13:23–24 on Sefaria, 28 Dec 2026.", claim:"Under Babylon and Persia Ashdod remained a power of its own beside Judah: Nehemiah names the Ashdodites among Jerusalem's neighbours and complains that children of Judah spoke ‘the speech of Ashdod’.",
   quote:"וּבְנֵיהֶם חֲצִי מְדַבֵּר אַשְׁדּוֹדִית וְאֵינָם מַכִּירִים לְדַבֵּר יְהוּדִית", rtl:"he",
   trans:"and their children spoke half in the speech of Ashdod, and could not speak in the Jews' language", transNote:"Nehemiah 13:24; JPS 1917, from Sefaria",
   where:"Nehemiah 13:23–24; also 4:1 (‘Sanballat, and Tobiah, and the Arabians, and the Ammonites, and the Ashdodites’).",
   more:["A Persian-period document naming a ‘province of Ashdod’ has not been found yet."],
   alt:""},
  {site:"tel", status:"draft",
   shows:"The Hasmoneans' own history says that Jonathan burned Azotus and its temple of Dagon, with those who had taken refuge inside.", claim:"Greek Azotus still had a temple of Dagon about 147 BCE, as 1 Maccabees tells, when the Hasmonean Jonathan defeated the Seleucid general Apollonius, burned the city and the temple, and brought the area under Hasmonean rule.",
   quote:"καὶ ἐνεπύρισεν Ιωναθαν τὴν Ἄζωτον καὶ τὰς πόλεις τὰς κύκλῳ αὐτῆς … καὶ τὸ ἱερὸν Δαγων καὶ τοὺς συμφυγόντας εἰς αὐτὸ ἐνεπύρισεν πυρί",
   trans:"But Jonathan burned Azotus and the surrounding towns and plundered them; and the temple of Dagon, and those who had taken refuge in it, he burned with fire", transNote:"English NRSV",
   where:"1 Maccabees 10:83–84 (Greek, Rahlfs).",
   more:[],
   alt:""},
  {site:"yam", status:"draft",
   photo:{src:FP+"Madaba_map_Mediterranean_hinterland_1355.jpg?width=960", find:true, caption:"The Madaba mosaic map (6th century), with the harbour town ‘ΑΖΩΤΟϹ ΠΑΡΑΛΟ[Ϲ]’, Azotus by the sea.", credit:"Dosseman, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Madaba_map_Mediterranean_hinterland_1355.jpg"},
   shows:"The Madaba mosaic marks a second Azotus, on the sea. The book of Acts has Philip pass through the town.", claim:"In Roman and Byzantine times there were two towns: inland Azotus and Azotus by the sea, the harbour, which grew in importance. Both appear on the 6th-century Madaba Map.",
   quote:"Ἄζωτος πάραλο[ς]", trans:"Azotus-on-the-Sea",
   where:"Madaba Map, legend no. 97 (Studium Biblicum Franciscanum edition, Alliata and de Luca 2000). The inland legend, no. 96, reads ‘Ἀσδῶ[δ ἡ καὶ Ἄζω]τ[ος]’, ‘Ashdod, which is also Azotus’, mostly restored.",
   also:[{quote:"Φίλιππος δὲ εὑρέθη εἰς Ἄζωτον", trans:"But Philip found himself at Azotus", where:"Acts 8:40 (Greek SBLGNT, English NRSV)."}],
   more:["Hierocles, Synecdemos (6th century), lists ‘Azotos on the seashore, Azotos inland’ (as quoted by the Franciscan edition)."],
   alt:""},
  {site:"yam", status:"draft",
   photo:{src:FP+"Ashdod_Yam_Fortress_A.jpg?width=960", find:true, caption:"The fortress of Ashdod-Yam (Mīnat al-Qalʿa) on the shore.", credit:"Itay Shoval and Yoram Shoval, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Ashdod_Yam_Fortress_A.jpg"},
   shows:"About 985 Ashdod's harbour was one of the coast's watch-posts, where captives were ransomed. Its fortress still stands on the shore.", claim:"Under the caliphs the harbour of Ashdod (Māḥūz Azdūd) was one of the coastal watch-posts (ribāṭs) of the district of Ramla, where Byzantine ships brought Muslim captives to be ransomed. The square fortress with round towers stands there still.",
   quote:"ورباطات هذه الكورة التى يقع بهنّ الفداء غزّة ميماس عسقلان ماحوز أَزْدود", rtl:"ar",
   trans:"The ribāṭs of this district where the ransoming takes place are Gaza, Mīmās, Ascalon, Māḥūz Azdūd …", transNote:"AI translation (Grok) from the page; to check against Le Strange",
   where:"Al-Muqaddasī, Aḥsan al-taqāsīm (about 985), ed. de Goeje (1877), p. 177. Byzantine galleys ‘bringing Muslim captives for sale, every three for a hundred dinars’. De Goeje explains māḥūz as a port.",
   more:["The inland village's Arabic name Isdūd is not yet attested before the Ottoman period in the sources read (Khalidi 1992 cites Mamluk documents; not yet seen)."],
   alt:""},
  {site:"tel", status:"draft",
   photo:{src:FP+"Southern_Palestine._Ruins_of_Ashdod._LOC_matpc.01372.jpg?width=960", find:true, caption:"‘Southern Palestine. Ruins of Ashdod’, about 1900.", credit:"American Colony / Matson Collection, Library of Congress, public domain, via Wikimedia Commons", href:C+"Southern_Palestine._Ruins_of_Ashdod._LOC_matpc.01372.jpg"},
   shows:"British surveyors in the 1870s described Isdūd as a village of one-storey mud houses on the site of ancient Ashdod.", claim:"Under the Ottomans Isdūd was a large village of mud houses on the eastern side of the ancient hill, with gardens, a khan on the road and a market; on the shore the fortress of Mīnat al-Qalʿa lay half buried in sand.",
   quote:"Esdûd … This village marks the site of the ancient Ashdod, but no ruins of any great antiquity were observed. It consists almost entirely of mud houses, one story high, with walls and enclosures also of mud. The houses occupy the eastern side of a low hill",
   where:"C. R. Conder and H. H. Kitchener, Survey of Western Palestine, Memoirs II (1882), pp. 409–410 (surveyed 1875). On Mînet el Kŭlah (pp. 426–427): ‘This ruin forms the port of Ashdod … The principal ruin is a square fort … Seven of these towers remain.’",
   more:["The Ottoman tax register of 1596 (Hütteroth and Abdulfattah 1977) is still to quote."],
   alt:""},
  {site:"tel", status:"draft",
   photo:{src:FP+"Ashdod._Typical_house_courtyard_LOC_matpc.21861.jpg?width=960", find:true, caption:"‘Ashdod. Typical house courtyard’: Isdud, 1940–46.", credit:"Matson Collection, Library of Congress, public domain, via Wikimedia Commons", href:C+"Ashdod._Typical_house_courtyard_LOC_matpc.21861.jpg"},
   shows:"In 1945 Isdūd had 4,910 people, 4,620 of them Muslim. The photo shows a family courtyard of those years.", claim:"Under the Mandate Isdūd grew from about 2,600 people in 1922 to 4,910 in 1945, almost all Muslims, with a market, schools and a railway station.",
   quote:"Isdûd: Moslems 4,620, Jews 290, total 4,910", 
   where:"Government of Palestine, Village Statistics 1945, p. 31 (Gaza sub-district, no. 33); land 47,871 dunams. Census 1922 (Barron, p. 8): 2,566; Census 1931 (Mills, p. 4): 3,140 in 764 houses.",
   more:[],
   alt:""},
  {site:"tel", status:"draft", contested:true,
   photo:{src:FP+"Isdud_After_the_1948_Arab-Israeli_War_(D281-049).jpg?width=960", caption:"‘Correspondent visit Isdud after Egyptian soldier were out’: Israeli government photo, dated 30 October 1948.", credit:"Israel Government Press Office (D281-049), public domain, via Wikimedia Commons", href:C+"Isdud_After_the_1948_Arab-Israeli_War_(D281-049).jpg"},
   shows:"A villager tells how the young men were taken prisoner and his father was put on a truck to Gaza. Today's city guide says only that Isdud was ‘destroyed and abandoned’. That December one man was asking after another through a newspaper.", claim:"The Egyptian army reached Isdūd on 29 May 1948 and was stopped at its bridge. Many villagers fled in the fighting of June. When the Egyptians withdrew in late October, most of the rest left with them; Israeli forces entered about 28 October, took the young men prisoner and sent the few hundred who stayed to Gaza or Majdal.",
   quote:"Those between 17 and 40 they took as prisoners of war. The older people including my father they put in a truck and dumped them in Gaza. They did not want the people, they wanted the land.",
   where:"Ahmad Hassan Joudah, born in Isdud in 1934, interviewed by the Institute for Middle East Understanding (2008). A refugee's own account, told 60 years later; he says about 300 stayed.",
   also:[{quote:"During the intense fighting the settlement of Isdud, which at the time numbered about 5,000 people, was destroyed and abandoned, and it remained abandoned until the 1950's.",
     where:"Ashdod Municipality, Ashdod Travelers Guide (2010s), p. 32: today's official Israeli civic account, which places the end of the village in the fighting of late May and June 1948."},
    {quote:"Ashdod … Yibna and Ashdod", where:"IDF Intelligence Service, ‘Migration of Eretz Yisrael Arabs between December 1, 1947 and June 1, 1948’ (30 June 1948; English of Akevot 2019), p. 25: Isdud appears only as a place where refugees from Qubeiba and Zarnuga went in late May, not as an emptied village."},
    {quote:"من عبد الله أبو ذان الى الشيخ محمد حرب خميس جودة من أسدود : طمني عن صحتك ومكان اقامتك", rtl:"ar",
     trans:"From ʿAbd Allah Abu Dhan to Sheikh Muhammad Harb Khamis Judah of Isdud: let me know how you are and where you are living", transNote:"Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.",
     where:"‘The refugees' post’ (بريد اللاجئين), a column of messages in the Arabic daily al-Difāʿ, 29 December 1948, two months after Isdud was taken (National Library of Israel newspaper archive)."}],
   more:["Abdullah Zaqut, born in Isdud in 1923 (IMEMC, 2006): ‘We remained in the village and we encouraged people to stay … more than 500 remained. … The young people, above age 17, were taken prisoner. The elderly and the women were expelled to Majdal.’", "An Israeli army communiqué said the forces entered Isdud ‘at the request of a delegation from the local population’ (as reported by W. Khalidi, All That Remains, 1992; the communiqué itself still to quote).", "Nasser's memoir of the war (JPS 2.2, 1973, pp. 13–14) describes his battalion's positions at Isdud.", "Read more (not yet read): B. Morris, The Birth of the Palestinian Refugee Problem Revisited (2004), p. 471; W. Khalidi, All That Remains (1992), pp. 110–113."],
   alt:"How this is told. Israelis remember Isdud and its bridge, renamed Ad Halom (‘Thus far’), as the place where the Egyptian advance on Tel Aviv was stopped in 1948; the city's guide says the village was destroyed and abandoned in that fighting. Palestinians remember Isdud among the towns lost in the Nakba of 1948: its refugees say most people left with the retreating Egyptian army in October, out of fear, and that those who stayed were expelled. The two refugee accounts here differ on how many stayed and where they were taken."},
  {site:"tel", status:"draft",
   photo:{src:FP+"%D7%A9%D7%A8%D7%99%D7%93%D7%99_%D7%94%D7%A2%D7%99%D7%99%D7%A8%D7%94_%D7%94%D7%A2%D7%A8%D7%91%D7%99%D7%AA_%D7%90%D7%99%D7%A1%D7%93%D7%95%D7%93,_2008.jpg?width=960", find:true, caption:"Ruins of Isdud on Tel Ashdod, 2008.", credit:"Michael Jacobson, CC BY-SA 2.5, via Wikimedia Commons", href:C+"%D7%A9%D7%A8%D7%99%D7%93%D7%99_%D7%94%D7%A2%D7%99%D7%99%D7%A8%D7%94_%D7%94%D7%A2%D7%A8%D7%91%D7%99%D7%AA_%D7%90%D7%99%D7%A1%D7%93%D7%95%D7%93,_2008.jpg"},
   shows:"What still stands of Isdūd on the ancient mound, by the city's own guide and in a photo of 2008.", claim:"After 1948 the village stood empty. Some of its buildings still stand on Tel Ashdod: the mosque of Salman al-Farisi, a khan and the boys' school. Moshavim were founded on its lands, among them Bnei Darom (1949) and Gan HaDarom (1953).",
   quote:"it includes the remains of the Arab village of Isdud and the remains of the entrance to the Philistine city … At the top of the site stand the remains of the mosque that was located in the middle of the village, and was named after Salman Al Farsi",
   where:"Ashdod Municipality, Ashdod Travelers Guide, p. 171 (Tel Ashdod).",
   more:["When most of the houses were demolished has not been found.", "The moshavim on the village's land: Khalidi (1992), pp. 112–113 (as cited; to check)."],
   alt:""},
  {site:"city", status:"draft",
   photo:{src:FP+"General_view_of_Ashdod_Yam,_1958.jpg?width=960", find:true, caption:"‘Ashdod, general view of new town in sand dunes, north of Ashkelon on Mediterranean’, 1 July 1958.", credit:"Fritz Cohen, Israel Government Press Office (D238-116), public domain, via Wikimedia Commons", href:C+"General_view_of_Ashdod_Yam,_1958.jpg"},
   shows:"Twenty-two immigrants from Morocco were the first to settle, on 25 November 1956, as the city tells it. The photo shows the new town in the sand two years later.", claim:"On 25 November 1956 the first 22 immigrants from Morocco settled in a transit camp on the dunes. The new town, first called Ashdod-Yam, got its building concession in 1957, its port in 1965 and city status in 1968. It had 227,865 people in 2022.",
   quote:"On the 25th of November 1956, 22 immigrants from Morocco arrived at the desolate area, and settled in a transit camp (sheds and tents)",
   where:"Ashdod Municipality, Ashdod Travelers Guide, p. 33; the name shortened to Ashdod in 1961 (p. 34); city status on 14 February 1968 (p. 35). Population: Israel CBS, Census 2022 (locality 70).",
   more:["Finance Minister Levi Eshkol's letter of 15 May 1956 set the city ‘between the ancient city of Ashdod and the seashore’ (as quoted in English by IMEMC, 2006; Hebrew original still to see).", "The port opened in 1965 (city guide, p. 35)."],
   alt:""}
];

const TEL = [34.6600, 31.7553];     // Tel Ashdod (approximate centre of the mound)
const YAM = [34.6217, 31.7804];     // Ashdod-Yam / Minat al-Qalʿa fortress (approximate)
const SITES = [
  {id:"tel", at:TEL, side:"left", phases:[
    {from:-1650, to:-1175, name:"Ashdod (Canaanite town)", state:"active", blurb:"A fortified town on the mound; trade with Ugarit.", known:"consensus", basis:"Excavations of M. Dothan (1962–72; Ashdod I–V, to cite with pages). Whether Ugaritic texts name Ashdod (aṯdd) is debated: Cross and Freedman 1964 yes; Naʾaman suggests Enkomi on Cyprus."},
    {from:-1175, to:-711, name:"Ashdod (Philistine city)", state:"active", blurb:"One of the five Philistine cities, with a large lower city.", known:"consensus", basis:"Excavations; the Bible (1 Samuel 5; to quote)."},
    {from:-711, to:-604, name:"Ashdod (Assyrian province)", state:"active", blurb:"Taken by Sargon II in 711 BCE.", known:"consensus", basis:"Sargon II's annals and the stele fragments from the mound (to quote)."},
    {from:-604, to:-332, name:"Ashdod (Persian province)", state:"active", blurb:"Seat of a province.", known:"consensus", basis:"Nehemiah 13:23–24 (to quote)."},
    {from:-332, to:-63, name:"Azotus", state:"active", blurb:"A Greek city; its temple burned by Jonathan the Hasmonean.", known:"consensus", basis:"1 Maccabees 10:84 (to quote)."},
    {from:-63, to:640, name:"Azotus (inland)", state:"active", blurb:"The inland town, smaller than the harbour town by Byzantine times.", known:"consensus", basis:"The Madaba Map (to picture)."},
    ...perPeriod(640, 1948, {name:"Isdūd (village beside the mound)", state:"active", blurb:"A farming village and road station; the ancient mound beside it.", known:"consensus", basis:"Arab geographers; Ottoman tax registers; Survey of Western Palestine (to quote)."}),
    ...perPeriod(1948, 1949, {name:"Isdūd (1948)", state:"ruin", blurb:"Its people leave or are driven out, mostly to Gaza, and are not allowed back. Contested: see the 1948 stop.", basis:"To anchor (Israeli and Palestinian primary accounts)."}),
    ...perPeriod(1949, 2027, {name:"Tel Ashdod and the ruins of Isdūd", state:"ruin", blurb:"The mound with the remains of the village: the mosque, the khan, the school."})
  ]},
  {id:"yam", at:YAM, side:"right", phases:[
    {from:-711, to:-604, name:"Ashdod-Yam (Assyrian-era fortress)", state:"active", blurb:"A fortified harbour on the coast.", known:"consensus", basis:"Excavations of A. Fantalkin and others (to cite)."},
    ...perPeriod(-604, -63, {name:"Ashdod-Yam (harbour)", state:"active", blurb:"The coastal harbour of Ashdod.", known:"consensus", basis:"Excavations (to cite)."}),
    {from:-63, to:640, name:"Azotus Paralios (Azotus by the sea)", state:"active", blurb:"The harbour town, a bishop's seat in Byzantine times.", known:"consensus", basis:"The Madaba Map (to picture)."},
    {from:640, to:1516, name:"Mīnat al-Qalʿa (coastal fortress)", state:"active", blurb:"A fortress on the shore from the Early Islamic period.", known:"consensus", basis:"The fortress walls on the site; Arab geographers (to quote)."},
    ...perPeriod(1516, 1956, {name:"Mīnat al-Qalʿa (ruin)", state:"ruin", blurb:"The ruined coastal fortress in the dunes.", known:"consensus", basis:"Survey of Western Palestine (to quote)."}),
    ...perPeriod(1956, 2027, {name:"Ashdod-Yam fortress (ruin)", state:"ruin", blurb:"The ruined fortress at the southern edge of the modern city.", basis:"General knowledge."})
  ]},
  {id:"city", at:[34.6500, 31.8030], side:"left", phases:[
    ...perPeriod(1956, 2027, {name:"Ashdod", state:"active", blurb:"The Israeli city and port, settled from November 1956."})
  ]}
];

const CITY_NAMES = [
  {from:-1650, to:-332, name:"Ashdod"},
  {from:-332,  to:640,  name:"Azotus"},
  {from:640,   to:1948, name:"Isdūd"},
  {from:1948,  to:1956, name:"(Isdūd emptied)"},
  {from:1956,  to:2027, name:"Ashdod"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:-1175, to:-604, ring:oval(34.6588, 31.7558, 0.0060, 0.0050)},
  {cls:"town",   from:1700,  to:1948, ring:oval(34.6600, 31.7550, 0.0030, 0.0025)},
  {cls:"sprawl", from:1956,  to:2027, ring:oval(34.6500, 31.8000, 0.0250, 0.0250)}
];

const NAMES = [
  {form:"Asdudu", lang:"Akkadian", when:"711 BCE", quote:"URU.as-du-du", trans:"the city Ashdod", where:"Sargon II, Display Inscription (RINAP 2 no. 7, l. 104)", note:"Ugaritic aṯdd (‘talent of aṯdd’, KTU 4.709) may be Ashdod; debated."},
  {form:"אַשְׁדּוֹד Ashdod", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he", quote:"וַיְבִאֻהוּ מֵאֶבֶן הָעֵזֶר אַשְׁדּוֹדָה", trans:"and they brought it from Eben-ezer unto Ashdod", where:"1 Samuel 5:1"},
  {form:"Ἄζωτος Azotos", lang:"Greek", when:"From the 4th c. BCE", quote:"Φίλιππος δὲ εὑρέθη εἰς Ἄζωτον", trans:"But Philip found himself at Azotus", where:"Acts 8:40", note:"The harbour was Azotus Paralos (Madaba Map)."},
  {form:"إسدود Isdūd", lang:"Arabic", when:"From the 7th c. to 1948", rtl:"ar", quote:"إسدود", trans:"Isdud", where:"Census of Palestine 1931 (Mills), p. 4", note:"Al-Muqaddasī (985) writes the harbour as ‘Māḥūz Azdūd’ (ed. de Goeje, p. 177); the SWP name lists (Palmer 1881, p. 267) give ‘Esdûd’."},
  {form:"אשדוד Ashdod", lang:"Hebrew", when:"From 1956", anchor:"First ‘Ashdod-Yam’, shortened to Ashdod in 1961 (Ashdod Travelers Guide, p. 34)."}
];
const NAME_MORE = ["The modern city lies some 5 km north-west of the ancient mound."];
const NAME_ALT = "The meaning of the name is not known.";

ATLAS.addCity({
  id: "ashdod", name: "Ashdod", title: "Ashdod and Isdud through time",
  tri: [{t:"אשדוד", lang:"he"}, {t:"إسدود", lang:"ar"}, {t:"Ashdod · Azotus · Isdud"}],
  center: [34.6520, 31.7760], zoom: 12.3, start: 0.2,
  labelAt: [34.6520, 31.7950], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ashdod · Azotus · Isdūd · Ashdod"
});
})();
