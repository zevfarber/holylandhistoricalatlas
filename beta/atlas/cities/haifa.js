// Haifa / Ḥayfā / Shikmona: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// 15 Dec 2026: anchors applied from Grok's report (holylandatlas-research/reports/haifa/). Quotes are as Grok read them on the
// page scans or in the editions named; translations are Grok's unless a translator is named. Never fill quotes in from memory.
// The place moved: Tel Shikmona on the cape (whether it is ancient Shikmona or Porphyreon is disputed), medieval Haifa east of
// it, then Zahir al-ʿUmar's new walled town (1760s) further east on the bay, from which the modern city grew.
// Removals and flights, each its own stop (Zev's rule): 1100 (the Crusader capture), 1265 (Baybars), April 1948.
(function(){

const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Shikmona", from:-1500, to:-332, ruler:"Canaanite towns, then Phoenicia, Israel, Assyria, Babylon and Persia in turn", tint:"#e6d3b0", note:"A small town stands on the mound of Tell es-Samak (Tel Shikmona), on the cape below Mount Carmel, from the Late Bronze Age. From about 1100 to 600 BCE it is a centre for making purple dye from sea snails, the only place where a whole sequence of such workshops has been excavated. The start date is to check."},
  {name:"Hellenistic to Byzantine", from:-332, to:640, ruler:"The Hellenistic kingdoms, the Hasmoneans, Rome, then the Byzantine Empire", tint:"#c5b1d8", note:"Sycaminum is a landing place on this coast about 100 BCE; the rabbis know Shikmona, and Haifa as a point on the coast where the purple snail is caught. A large Byzantine town with mosaics spreads around the mound. Whether the mound is Sycaminum-Shikmona or the Byzantine town of Porphyreon is disputed."},
  {name:"Early Islamic", from:640, to:1100, ruler:"The caliphates (from 969 the Fatimids of Egypt)", tint:"#c9d6a6", note:"In 1047 the Persian traveller Nasir-i Khusraw finds Ḥayfā a village on the shore with palm groves and shipwrights who build large sea-going ships. By 1100 it is a walled town held by Jews under the Fatimid caliph."},
  {name:"1100", from:1100, to:1101, exact:true, ruler:"The Crusaders (the Kingdom of Jerusalem)", tint:"#d6c2a0", note:"The Crusaders besiege Haifa by land and sea. Its Jewish citizens, with Muslim soldiers, hold the walls for weeks. When the town falls, the Crusader chronicler writes, the Jews and Saracens flee and all found inside are killed."},
  {name:"Crusader", from:1101, to:1265, ruler:"The Crusader Kingdom of Jerusalem (Saladin 1187–1191)", tint:"#c9d6a6", note:"Caiphas, as the Franks call it, is a small walled port with a castle, the seat of a lordship of the Kingdom of Jerusalem."},
  {name:"1265", from:1265, to:1266, exact:true, ruler:"The Mamluk sultan Baybars", tint:"#d6c2a0", note:"In March 1265 Baybars sends three emirs against Haifa. The Franks flee to their ships; the Mamluks kill some, take many captive, and destroy the town and its castle in a single day."},
  {name:"Village and ruins", from:1266, to:1761, ruler:"The Franks again by the truce of 1268, the Mamluks from 1291, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"The truce of 1268 leaves Haifa to the Franks; it falls without a fight in 1291 and the sultan orders it torn down. For centuries after it is a small open village among ruins: in 1659 a French visitor finds it ‘a poor, wholly open market-village, inhabited by Moors, Jews and some Christians’."},
  {name:"1760s", from:1761, to:1765, ruler:"Ẓāhir al-ʿUmar, ruler of Acre", tint:"#d6c2a0", note:"Zahir al-ʿUmar tears down old Haifa and its people move to the new walled town he builds to the east. The year is given as 1761, 1765 or 1769. No account from the townspeople is found, and whether they went willingly is not told; this stop marks the move of a whole town, its sources still to gather."},
  {name:"Zahir's town to Ottoman port", from:1765, to:1917, ruler:"Ẓāhir al-ʿUmar (to 1775), then the Ottoman Empire", tint:"#d4c3a4", note:"In the 1760s (1761, 1765 or 1769, by different accounts) the ruler of Acre, Zahir al-ʿUmar, tears down old Haifa and builds a new walled town to the east, to which its people move. It grows into a port of about 4,000 people by the 1870s. German Templers found a colony beside it in 1868, and the railway to Derʿa and the Hejaz line opens on 16 October 1906. The Bahá'í Shrine of the Báb rises on the slope about 1909."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Haifa becomes the country's main port (the harbour opens in 1933) and grows fast: 24,634 people in 1922, 50,403 in 1931 and 138,300 in 1945, of whom 75,500 Jews, 35,940 Muslims and 26,570 Christians."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War: the end of the Mandate and the 1948 war", tint:"#d6c2a0", note:"On 21–22 April 1948, as the British pull back to the port, the Haganah takes the Arab quarters. Most of Haifa's Arabs leave within days, by sea to Acre and Lebanon and by road, many through the port under British escort. Why they left is told very differently: under attack and in terror, on their leaders' decision, or on orders from above. The card gives each side in its own words."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Haifa is Israel's third city and its main northern port. The Arabs who stayed are gathered in Wadi Nisnas. Today the city has 295,199 people, 41,179 of them Arabs (2025)."}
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
  {site:"shikmona", status:"draft",
   photo:{src:FP+"Tel_Shikmona_excavations_September_2011_(1).JPG?width=960", caption:"The University of Haifa's excavation on Tel Shikmona, September 2011.", credit:"Hanay, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Tel_Shikmona_excavations_September_2011_(1).JPG"},
   claim:"A town stood on the mound from the Late Bronze Age, and through the Iron Age it made purple dye.",
   quote:"Between 1963 and 1977, Joseph Elgavish conducted extensive excavations at the site on behalf of the Haifa Museums, revealing on the tell a stratigraphic sequence spanning the Late Bronze Age to Byzantine period, and a large Byzantine town flanking the tell", rtl:"",
   where:"G. Shalvi et al., ‘Tel Shiqmona during the Iron Age: A first glimpse into an ancient Mediterranean purple dye “factory”’, PLoS ONE 20(4), 2025, p. 4: the re-study of the excavation. Same page: ‘ten well-defined and well-dated Iron Age occupations … the 11th to late 7th centuries BCE’.",
   more:["Elgavish's own summary (New Encyclopedia of Archaeological Excavations in the Holy Land 4, 1993, pp. 1373–1378) is still to read; the Bronze and Iron Age finds ‘remained unpublished beyond a short summary’ (Shalvi et al.).", "G. Shalvi and A. Gilboa, ‘Between Israel and Phoenicia: The Iron IIA–B Fortified Purple-dye Production Centre at Tel Shiqmona’, Tel Aviv 50/1 (2023), pp. 75–110."],
   alt:""},
  {site:"shikmona", status:"draft",
   photo:{src:FP+"Haifa-maritime-museum-Tel-Shikmona-mosaic-1.jpg?width=960", caption:"A Byzantine mosaic from Shikmona, in the National Maritime Museum, Haifa.", credit:"Bukvoed, CC BY 4.0, via Wikimedia Commons", href:C+"Haifa-maritime-museum-Tel-Shikmona-mosaic-1.jpg"},
   claim:"Sycaminum was a landing place on this coast about 100 BCE, and the rabbis knew both Shikmona and Haifa.",
   quote:"καταχθεὶς εἰς τὴν καλουμένην Συκάμινον ἐνταυθοῖ τὴν δύναμιν ἐξεβίβασεν", rtl:"",
   trans:"landing at Sycamina, as it is called, there disembarked his force", transNote:"R. Marcus, Loeb Josephus VII (1943), p. 395; of Ptolemy Lathyrus, about 103 BCE",
   where:"Josephus, Jewish Antiquities 13.332. Marcus's note: ‘A port just S. of the promontory of Carmel, the Talmudic Siqmona, mod. Tell es-Semak.’",
   also:[{quote:"״יוֹגְבִים״ — אֵלּוּ צַיָּידֵי חִלָּזוֹן מִסּוּלָּמוֹת שֶׁל צוּר וְעַד חֵיפָה", rtl:"he",
     trans:"‘Yogevim’: these are the trappers of the ḥilazon [the purple snail], from the Ladder of Tyre to Haifa.",
     where:"Babylonian Talmud, Shabbat 26a (Sefaria, William Davidson edition): the earliest mention of Haifa found, as the end of a stretch of coast."},
    {quote:"כָּל הָרִימִין פְּטוּרִין, חוּץ מֵרִימֵי שִׁקְמוֹנָה", rtl:"he",
     trans:"[all jujubes are exempt] except the wild jujuba of Shikmonah", transNote:"J. Kulp, on Sefaria",
     where:"Mishnah Demai 1:1."}],
   more:["Strabo 16.2.27 lists ‘Sycaminopolis’ among towns ‘of which nothing more than the names remain’ (Loeb VII, p. 275).", "The Survey of Western Palestine, Memoirs I (1881), pp. 289–290: ‘There are now two distinct ruined sites — one at Tell es Semak, one at Haifa el ʿAtikah — two miles apart, both apparently large towns.’"],
   alt:"Which ancient town stood on the mound? Sycaminum-Shikmona: the excavator J. Elgavish, and Marcus (1943). Porphyreon, with Shikmona elsewhere: M. Eisenberg (Michmanim 29, 2021, pp. 55–78; not yet read). The 2010–12 excavation report keeps both names."},
  {site:"old", status:"draft",
   claim:"In 1047 Ḥayfā was a village on the shore where large ships were built.",
   quote:"و بدیهی رسیدیم که آنرا حیفا میگفتند … و این دیه حیفا بر لب دریاست و آنجا نخلستان و اشجار بسیار دارند آنجا کشتی سازان بودند و کشتیهای بزرگ میساختند", rtl:"fa",
   trans:"and we came to a village which they called Ḥayfā … This village of Ḥayfā is on the shore of the sea, and there are palm groves and many trees. There were shipwrights there, and they built large ships",
   where:"Nasir-i Khusraw, Safarnama, ed. C. Schefer, Sefer Nameh (1881), Persian text p. 18 (French p. 60). He calls it a village (dih), not a town.",
   more:[], alt:""},
  {site:"old", status:"draft",
   claim:"In 1100 the Crusaders took Haifa from its Jewish citizens and their Muslim garrison; those who did not flee were killed.",
   quote:"cives, ex genere Judaeorum, qui hanc inhabitabant dono et consensu regis Babyloniae in redditione tributorum, in moenibus armis exsurgentes, multum in defensione obstiterunt", rtl:"",
   trans:"the citizens, of the Jewish people, who lived there by gift and consent of the king of Babylon [the Fatimid caliph] in return for paying tribute, rose up in arms on the walls and resisted strongly in its defence",
   where:"Albert of Aachen, Historia Hierosolymitana VII.22, Recueil des historiens des croisades, Occidentaux IV (1879), p. 521, of ‘the city called Cayphas’.",
   also:[{quote:"Judaei et Sarraceni, videntes Christianos insuperabiles … fugam inierunt … universis occisis in ea repertis", rtl:"",
     trans:"the Jews and Saracens, seeing the Christians could not be overcome … took to flight … all found in it being killed",
     where:"Albert of Aachen VII.25, p. 523."}],
   more:["Only the Crusader side is found so far; no Jewish or Muslim account of the fall of Haifa has been looked for yet."],
   alt:""},
  {site:"old", status:"draft",
   photo:{src:FP+"Victor_Gu%C3%A9rin._Ancienne_tour_ruin%C3%A9e_de_Ka%C3%AFpha._-_Vue_de_Saint-Jean_d'Acre_dans_le_lointain._1882-1884.jpg?width=960", caption:"‘Old ruined tower of Kaïpha’, with Acre in the distance: an engraving of 1882–84.", credit:"Victor Guérin, La Terre Sainte; Bibliothèque nationale de France, public domain, via Wikimedia Commons", href:C+"Victor_Gu%C3%A9rin._Ancienne_tour_ruin%C3%A9e_de_Ka%C3%AFpha._-_Vue_de_Saint-Jean_d'Acre_dans_le_lointain._1882-1884.jpg"},
   claim:"Frankish Haifa had a town and a castle, which the Mamluks found there in 1265.",
   quote:"فوصلوا إليها ففر الفرنج إلى المراكب وتركوا قلعتها", rtl:"ar",
   trans:"They reached it, and the Franks fled to the ships and abandoned its citadel.",
   where:"al-Maqrīzī, al-Sulūk li-maʿrifat duwal al-mulūk, vol. 2, p. 19 (year 663 AH), of Ḥayfā. A Frankish document of the town itself is still to find.",
   more:["The ruins were still called Old Haifa six centuries later: ‘Haifa el ʿAtikah is the name of the ruins beyond the present town … on the beach are the remains of an old tower projecting into the sea’ (Survey of Western Palestine, Memoirs I, 1881, p. 303)."],
   alt:""},
  {site:"old", status:"draft",
   claim:"In March 1265 Baybars' emirs took Haifa: the Franks fled by sea, others were killed or taken captive, and the town was destroyed.",
   quote:"فدخلها الأمراء بعد ما قتلوا عدة من الفرنج وبعد ما أسروا كثيرا وخربوا المدينة والقلعة وأحرقوا أبوابها في يوم واحد", rtl:"ar",
   trans:"The emirs entered it after killing a number of Franks and taking many captive, and they destroyed the city and the citadel and burned its gates, in a single day.",
   where:"al-Maqrīzī, al-Sulūk, vol. 2, p. 19, under 26 Jumādā I 663 (March 1265). French: É. Quatremère, Histoire des sultans mamlouks I/2 (1840), p. 8.",
   more:["Only the Mamluk side is found so far; no Frankish account of the day has been looked for yet."],
   alt:""},
  {site:"old", status:"draft",
   claim:"After 1291 Haifa was a small open village among the ruins of the old town, with Muslims, Jews and Christians living in it.",
   quote:"C'ét[oit] autrefois une Ville, les ruines & masures qui l'environnent en rend[ent] témoignage … ce n'est plus à present qu'un mauv[ais] Bourg tout ouvert, habité par des M[au]res, des Juifs & quelques Chrétien[s].", rtl:"",
   trans:"It was once a town; the ruins and hovels around it bear witness … now it is no more than a poor, wholly open market-village, inhabited by Moors, Jews and some Christians.",
   where:"Mémoires du chevalier d'Arvieux, ed. Labat, vol. II (1735), pp. 10–11, of his visit in 1659. Letters in brackets are cut off in the scan and supplied; to check in a complete copy.",
   also:[{quote:"وفتحت صور وحيفا وعثليت وبعض صيدا بغير قتال … فأمر السلطان بهدم صور وصيدا وعثليث وحيفا", rtl:"ar",
     trans:"Tyre, Ḥayfā, ʿAthlīth and part of Sidon were taken without fighting … the sultan ordered Tyre, Sidon, ʿAthlīth and Ḥayfā demolished",
     where:"al-Maqrīzī, al-Sulūk, vol. 2, pp. 223–224 (690 AH / 1291). Earlier (pp. 51–52), the truce of 1268 gave ‘حيفا للفرنج ولها ثلاث ضياع’, ‘Haifa to the Franks, with three villages’."}],
   more:["The Ottoman tax register of 1596 is said to list 32 Muslim households (Hütteroth and Abdulfattah 1977, p. 158; not yet read)."],
   alt:""},
  null,
  {site:"town", status:"draft",
   photo:{src:FP+"Caiphas_looking_towards_Mount_Carmel_April_24th_1839,_by_David_Roberts.jpg?width=960", caption:"‘Caiphas looking towards Mount Carmel, April 24th 1839’: Zahir's walled town on the bay, in a lithograph after David Roberts.", credit:"David Roberts; Library of Congress, public domain, via Wikimedia Commons", href:C+"Caiphas_looking_towards_Mount_Carmel_April_24th_1839,_by_David_Roberts.jpg"},
   claim:"In the 1760s Zahir al-ʿUmar, ruler of Acre, built a new walled Haifa east of the old one; the old town was torn down and its people moved to the new.",
   quote:"Three miles from the river Nahr-el-Mechatte, is New Caiffa, which for several years was only a miserable village, sprung from the ruins of the ancient city of the same name … At present it is defended towards the sea, by walls which were built since it fell into the hands of the chief of Acre, who has strengthened it with a citadel, and established a custom-house in it.", rtl:"",
   where:"G. Mariti, Travels through Cyprus, Syria, and Palestine, English translation, vol. I, p. 320 (a visitor of the 1760s; the Italian is still to read). P. 321, of ancient Caiffa: ‘All the houses are demolished, not excepting those even built since that period by the Turks, who have now quitted it, and gone to establish themselves at New Caiffa.’",
   also:[{quote:"The town is surrounded with walls on three sides … They are said to have been built by Dhaher el ʿAmr, as well as the Serai.", rtl:"",
     where:"Survey of Western Palestine, Memoirs I (1881), p. 282. Same page: ‘The population is about 4,000, according to all authorities.’"},
    {quote:"Under the stimulation of the colony of German Templars established here in 1868", rtl:"",
     where:"K. Baedeker, Palestine and Syria, 5th ed. (1912), p. 230. P. 239: ‘The branch-line from Haifâ to Derʿa … was opened on Oct. 16th, 1906.’"}],
   more:["When: Baedeker (1912, p. 230) says ‘after its destruction by Zâhir el-ʿOmar in 1761, it was rebuilt to the E. of its old site’; M. Seikaly (1995) and M. Yazbak (1998) give 1765; M. Sharon (2013) gives 1769 (the last three as cited, not yet read).", "Volney, Voyage en Syrie et en Égypte II (1787), p. 96, tells how Zahir had the Sultan build a fort at Haifa, then razed it and took its bronze cannon to Acre.", "Whether old Haifa's people moved willingly is not told by either traveller. An account from the townspeople themselves is not found.", "The Shrine of the Báb (1909) has no primary anchor yet."],
   alt:""},
  {site:"town", status:"draft",
   photo:{src:FP+"Ceremony_of_the_opening_of_the_Haifa_harbour._The_S.S._Lancastrian_Prince,_entering_the_breakwater._The_High_Commissioner_on_board_LOC_matpc.15392.jpg?width=960", caption:"The opening of Haifa harbour, 1933: the S.S. Lancastrian Prince enters the breakwater with the High Commissioner on board.", credit:"Matson Collection, Library of Congress, public domain, via Wikimedia Commons", href:C+"Ceremony_of_the_opening_of_the_Haifa_harbour._The_S.S._Lancastrian_Prince,_entering_the_breakwater._The_High_Commissioner_on_board_LOC_matpc.15392.jpg"},
   claim:"Under British rule Haifa grew from a town of 25,000 into a port city of 138,000, with Muslims, Christians and Jews.",
   quote:"Haifa (Urban): Moslems 35,940; Jews 75,500; Christians 26,570; Others 290; Total 138,300", rtl:"",
   where:"Government of Palestine, Village Statistics 1945, Haifa sub-district, p. 13, row 29 (given as a line here; an estimate, not a census).",
   also:[{quote:"Haifa: Mohammedans 9,377; Jews 6,230; Christians 8,863; Druses 12; Bahais 152; Total 24,634", rtl:"",
     where:"J. B. Barron, Palestine: Report and General Abstracts of the Census of 1922, Table XI (given as a line here). Census of 1931 (E. Mills, p. 91): Muslims 20,324; Jews 15,923; Christians 13,824; total 50,403."}],
   more:["The day the harbour opened (said to be 31 October 1933) is still to anchor; the photographs say only 1933."],
   alt:""},
  {site:"town", status:"draft", contested:true,
   photo:{src:FP+"HaifaPortArabRefgs26448.jpg?width=960", caption:"Arabs leaving through the port of Haifa, 26 April 1948. The photographer is not named.", credit:"Clandestine Immigration and Navy Museum, Haifa (uploaded by Nir Maor), CC BY-SA 3.0, via Wikimedia Commons", href:C+"HaifaPortArabRefgs26448.jpg"},
   claim:"On 21–22 April 1948 the Haganah took Arab Haifa, and within days most of its Arabs had left. Each side tells why in its own way.",
   quote:"ونود أن نكرر تصريحنا في ذلك الاجتماع، بأنه بينما يجري جلاء السكان عن المدينة طوعاً، وبناء على طلبنا، فإن هذا الطلب جاء، إلى أبعد حد، نتيجة رفضكم اتخاذ أي إجراء لحماية أرواح أولئك السكان وممتلكاتهم.", rtl:"ar",
   trans:"We wish to repeat our statement at that meeting that, while the evacuation of the population from the town is taking place voluntarily and at our request, this request came, to the greatest extent, as a result of your refusal to take any measure to protect the lives and property of that population.",
   where:"The Arab National Committee of Haifa (V. Khayyat, F. Saad, E. Koussa, A. Nasr, G. Muammar) to the British commander, General Stockwell, 23 April 1948, as printed in Arabic in Majallat al-Dirāsāt al-Filasṭīniyya 34 (1998), document 3. The letter was probably written in English; that original is still to find.",
   also:[{quote:"בליל ההפצצה ב22- לאפריל היו 30-35,000 ערבים בעיר והחלו אז לברוח - לנמל, לשכונה הגרמנית (תחת שלטון בריטי) עלו על סירות ואוטובוסים … מהו מצב עכשיו? הערבים עוזבים העיר. יש הוראה כזו מגבוה.", rtl:"he",
     trans:"On the night of the bombardment, 22 April, there were 30–35,000 Arabs in the town, and they then began to flee: to the port, to the German quarter (under British rule); they boarded boats and buses … What is the situation now? The Arabs are leaving the town. There is such an instruction from above.",
     where:"David Ben-Gurion's diary, 1 May 1948, after his visit to Haifa (Ben-Gurion Archive). Also there: ‘Of the Muslims only the poor remained, because they feared [the fate of] Deir Yassin’."},
    {quote:"22.4 | חיפה | רובם | פעולת כבוש חיפה | ללבנון, סוריה, עכו, למשולש לטנטורה.", rtl:"he",
     trans:"22.4 | Haifa | Most | Haifa occupation operation | To Lebanon, Syria, Acre, Triangle and Tantura", transNote:"Akevot's English",
     where:"IDF Intelligence Service, ‘The emigration of the Arabs of Palestine in the period 1/12/1947–1/6/1948’, 30 June 1948, annex p. 7 (published by Akevot, 2019): date, place, how many left, cause, where to."},
    {quote:"(7) Arabs are evacuating in large numbers by sea to Acre. … (10) Military authorities are helping in the evacuation with landing-craft.", rtl:"",
     where:"British report of 22 April 1948, 9.40 a.m., to the UN Palestine Commission (A/AC.21/UK/120), p. 2. A later report (A/AC.21/UK/126): ‘attempts to secure a truce had failed and … the Arabs had decided to evacuate the Town’."},
    {quote:"كنت بحيفا عندما سقطت سنة 1948، وأصبت بطلقت رشاش ، وعندما خرجنا من الميناء قام اليهود بقصف قاربنا من الكرمل لكننا تمكنا من النجاة وكان على ظهر المركب 500 شخص", rtl:"ar",
     trans:"I was in Haifa when it fell in 1948, and I was hit by machine-gun fire. When we left from the port, the Jews shelled our boat from the Carmel, but we managed to survive. There were 500 people on the boat",
     where:"Sheikh Mufleh, aged 75, a refugee from Haifa, in the radio programme ‘مذكرات لاجئ’ (A Refugee's Memoirs), AmmanNet, 16 January 2005."}],
   more:["The British police in Haifa, 26 April 1948 (as printed in A. Voss, The Palestine Problem Today, 1953; the original not yet seen): ‘Arab leaders reiterated their determination to evacuate the entire Arab population and they have been given the loan of ten 3-ton military trucks’; ‘An appeal has been made to the Arabs by the Jews to reopen their shops’. The often-quoted sentence that ‘every effort is being made by the Jews to persuade the Arab populace to stay’ is not in this printing and has not been seen in a primary copy.", "Elias Koussa of the Arab committee, in 1959 (quoted in W. Khalidi, Journal of Palestine Studies 37/3, 2008, p. 55): the request for transport ‘was made absolutely at the initiative of the five persons concerned who … were not acting under any orders or instructions from the Arab states or elsewhere. … We either had to accept the truce or have another 300 or 400 Arabs killed.’", "The Jewish Telegraphic Agency, 23 April 1948: ‘The Jews pledged that all persons would be permitted to return to their normal pursuits and that the Arabs would be permitted to carry on their work and live as free citizens’.", "The US consul's telegrams, as summed up in Foreign Relations of the United States 1948 V/2, pp. 838–839: ‘Local Mufti-dominated Arab leaders urged all Arabs to leave the city and large numbers did so, the British providing convoy escorts to Lebanon and sea transport to Acre’.", "Ben-Gurion's diary also records looting in Wadi Nisnas after the conquest, and his ruling: ‘(a) It is not our task to see to the Arabs' return. (b) Every Arab who remains in Haifa we must treat with civil and human equality, except in matters of arms.’", "The IDF intelligence report's overall finding: ‘at least 55%’ of the Arab emigration in the country to June 1948 was caused by ‘our actions’ (Akevot's English).", "Still to find: General Stockwell's own report; Mayor Shabtai Levy's appeal to the Arabs to stay, in his own words; a Haganah order or leaflet of those days."],
   alt:"Historians divide roughly three ways (a first sorting, to check against their pages). The Arab leaders called for the departure: the Israeli government's The Arab Refugees (1953); E. Karsh (2001). Terror and attack, with no Arab orders: W. Khalidi (1959; 2008, p. 30: ‘the spontaneous reaction … to terror and psychological warfare’); I. Pappe (2006). Both the attack and the local leaders' decision to evacuate after it: B. Morris (2004), pp. 186–211."},
  {site:"nisnas", status:"draft",
   photo:{src:FP+"Flatgebouw_in_het_Arabische_stadsdeel,_met_daarvoor_puinhopen,_Bestanddeelnr_255-0237.jpg?width=960", caption:"‘Apartment building in the Arab quarter, with rubble in front’, Haifa, 1948. The caption does not say who tore down what.", credit:"Willem van de Poll, Nationaal Archief (Netherlands), CC0, via Wikimedia Commons", href:C+"Flatgebouw_in_het_Arabische_stadsdeel,_met_daarvoor_puinhopen,_Bestanddeelnr_255-0237.jpg"},
   claim:"After April 1948 the Arabs who stayed in Haifa were allowed to live only in parts of Wadi Nisnas and Wadi Salib. Arabs are about a seventh of the city today.",
   quote:"קבעו לפני הכיבוש חלקי רבע בודי ניסנס ובודי סליב, שלשם יוכל לחזור, אסרו עליהם לחלוטין העיר העתיקה, ודי רושמיה, חליסה", rtl:"he",
   trans:"Before the conquest they fixed parts of a quarter in Wadi Nisnas and in Wadi Salib to which [one] may return; the Old City, Wadi Rushmiya and Halisa were completely forbidden to them.",
   where:"David Ben-Gurion's diary, 1 May 1948 (Ben-Gurion Archive).",
   more:["Population: Central Bureau of Statistics, localities file 2025: 295,199 people, of whom 41,179 Arabs.", "The order of July 1948 gathering the remaining Arabs in Wadi Nisnas, and the tearing down of the old town in 1948–49, are described by B. Morris (Middle East Journal 42/2, 1988; The Birth of the Palestinian Refugee Problem Revisited, 2004, pp. 209–211); no primary document for either is found yet.", "An account by Arab residents of Haifa of these years is still to find."],
   alt:""}
];

const SITES = [
  {id:"shikmona", at:[34.9553, 32.8249], side:"left", phases:[
    {from:-1500, to:-332, name:"Tel Shikmona (Tell es-Samak)", state:"active", blurb:"A town on the cape from the Late Bronze Age; purple-dye workshops from about 1100 to 600 BCE.", basis:"Shalvi et al., PLoS ONE (2025), p. 4, on J. Elgavish's excavations (1963–77)."},
    {from:-332, to:640, name:"Tel Shikmona (Sycaminum? Porphyreon?)", state:"active", blurb:"A town with a large Byzantine quarter and mosaics around the mound. Which ancient name belongs to it is disputed.", basis:"Josephus, Ant. 13.332 with Marcus's note; Shalvi et al. (2025); Eisenberg (2021)."},
    ...perPeriod(640, 2027, {name:"Tel Shikmona (ruin)", state:"ruin", blurb:"The abandoned mound by the shore.", basis:"Survey of Western Palestine, Memoirs I (1881), p. 289: ruins at ‘Tell es Semak’."})
  ]},
  {id:"old", at:[34.9875, 32.8281], side:"right", phases:[
    {from:640, to:1100, name:"Ḥayfā (village, then walled town)", state:"active", blurb:"A shore village with shipwrights in 1047; walled and held by Jews under the Fatimids by 1100. Position: the ruins later called Old Haifa (a guess, no survey plan seen).", basis:"Nasir-i Khusraw (1047); Albert of Aachen VII.22."},
    {from:1100, to:1101, exactFrom:true, exactTo:true, name:"Cayphas (taken by the Crusaders)", state:"active", blurb:"Besieged and taken; its Jewish and Muslim defenders flee or are killed. See the 1100 stop.", basis:"Albert of Aachen VII.22–25."},
    {from:1101, to:1265, name:"Caiphas (Crusader port)", state:"active", blurb:"A small walled port with a castle.", basis:"al-Maqrīzī on 1265 (town and citadel)."},
    {from:1265, to:1266, exactFrom:true, exactTo:true, name:"Ḥayfā (destroyed by Baybars)", state:"active", blurb:"The Franks flee by ship; town and castle are destroyed in a day. See the 1265 stop.", basis:"al-Maqrīzī, Sulūk 2, p. 19."},
    {from:1266, to:1765, name:"Ḥayfā (village among ruins)", state:"active", blurb:"Frankish again until 1291, then torn down; afterwards a poor open village among the ruins.", basis:"al-Maqrīzī, Sulūk 2, pp. 51–52, 223–224; d'Arvieux (1659)."},
    ...perPeriod(1765, 2027, {name:"Ḥayfā al-ʿAtīqa (Old Haifa, ruin)", state:"ruin", blurb:"The old town, torn down in the 1760s when its people moved to Zahir's new town. Position a guess.", basis:"Mariti I, p. 321; Survey of Western Palestine, Memoirs I, p. 303."})
  ]},
  {id:"town", at:[35.0067, 32.8153], side:"left", phases:[
    {from:1765, to:1917, name:"Ḥayfā (Zahir's walled town)", state:"active", blurb:"The new walled town on the bay, built in the 1760s, growing into a port of about 4,000 by the 1870s. Position: the al-Jarina mosque, inside the old walls.", basis:"Mariti I, p. 320; Survey of Western Palestine, Memoirs I, p. 282."},
    {from:1917, to:1948, name:"Haifa (the lower city)", state:"active", blurb:"The old town by the port, Arab quarters around it, Jewish quarters up the slope.", basis:"Censuses of 1922 and 1931; Village Statistics 1945."},
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"Haifa (April 1948)", state:"active", blurb:"Taken by the Haganah on 21–22 April; most of its Arabs leave. Contested: see the 1948 stop.", basis:"Arab National Committee letter, 23 Apr 1948; Ben-Gurion's diary; British reports to the UN; IDF Intelligence report."},
    {from:1949, to:2027, name:"Haifa (downtown)", state:"active", blurb:"The lower city by the port. Much of the old walled town no longer stands (when and how it was torn down is still to anchor).", basis:"General knowledge; to anchor."}
  ]},
  {id:"nisnas", at:[34.9964, 32.8164], side:"right", phases:[
    {from:1948, to:1949, exactFrom:true, exactTo:true, name:"Wadi Nisnas", state:"active", blurb:"One of the two quarters where Arabs who stayed were allowed to live.", basis:"Ben-Gurion's diary, 1 May 1948."},
    {from:1949, to:2027, name:"Wadi Nisnas", state:"active", blurb:"The main Arab quarter of Haifa since 1948.", basis:"Ben-Gurion's diary, 1 May 1948; general knowledge."}
  ]},
  {id:"shrine", at:[34.9872, 32.8144], side:"right", phases:[
    {from:1909, to:1917, name:"Shrine of the Báb", state:"active", blurb:"The tomb of the Báb, built by the Bahá'í faith about 1909 (dome 1953).", basis:"General knowledge; to anchor."},
    ...perPeriod(1917, 2027, {name:"Shrine of the Báb", state:"active", blurb:"The Bahá'í shrine and terraces on Mount Carmel.", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-1500, to:-332, name:"Shikmona?"},
  {from:-332,  to:640,  name:"Sycaminum · Shikmona · Haifa"},
  {from:640,   to:1100, name:"Ḥayfā"},
  {from:1100,  to:1265, name:"Caiphas · Ḥayfā"},
  {from:1265,  to:1948, name:"Ḥayfā"},
  {from:1948,  to:2027, name:"Haifa · Ḥayfā"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:-332, to:640,  ring:oval(34.9553, 32.8249, 0.0020, 0.0015)},
  {cls:"walled", from:1765, to:1900, ring:oval(35.0067, 32.8153, 0.0040, 0.0020)},
  {cls:"sprawl", from:1949, to:2027, ring:oval(34.9900, 32.8000, 0.0350, 0.0300)}
];

const NAMES = [
  {form:"שִׁקְמוֹנָה Shikmona", lang:"Hebrew (Mishnah)", when:"Roman", quote:"רִימֵי שִׁקְמוֹנָה", rtl:"he", trans:"the jujubes of Shikmonah", where:"Mishnah Demai 1:1."},
  {form:"Συκάμινον Sycaminum", lang:"Greek", when:"Hellenistic and Roman", quote:"εἰς τὴν καλουμένην Συκάμινον", rtl:"", trans:"at Sycamina, as it is called", where:"Josephus, Antiquities 13.332. Strabo 16.2.27: ‘Συκαμίνων πόλις’."},
  {form:"חֵיפָה Haifa", lang:"Hebrew (Talmud)", when:"Late Roman", quote:"מִסּוּלָּמוֹת שֶׁל צוּר וְעַד חֵיפָה", rtl:"he", trans:"from the Ladder of Tyre to Haifa", where:"Babylonian Talmud, Shabbat 26a."},
  {form:"حیفا Ḥayfā", lang:"Persian and Arabic", when:"From the 11th c.", quote:"که آنرا حیفا میگفتند", rtl:"fa", trans:"which they called Ḥayfā", where:"Nasir-i Khusraw, Safarnama (1047), ed. Schefer, Persian p. 18. Arabic ‘حيفا’ in al-Maqrīzī, Sulūk 2, p. 19."},
  {form:"Cayphas · Caiphas", lang:"Latin", when:"Crusader", quote:"ad civitatem quae dicitur Cayphas", rtl:"", trans:"to the city called Cayphas", where:"Albert of Aachen VII.22, RHC Occ. IV, p. 521."},
  {form:"Hheïfa · Caïfa", lang:"French", when:"1659", quote:"Les gens du Païs l'appellent Hheï[fa], & les Francs Caïfa", rtl:"", trans:"The people of the country call it Hheïfa, and the Franks Caïfa", where:"d'Arvieux, Mémoires II (1735), p. 10: the Franks ‘claim it was rebuilt and enlarged by the High Priest Caiaphas’."},
  {form:"حيفا العتيقة Haifa el-ʿAtikah", lang:"Arabic", when:"19th c.", quote:"Haifa el 'Atikah is the name of the ruins beyond the present town", rtl:"", where:"Survey of Western Palestine, Memoirs I (1881), p. 303: ‘Old Haifa’. Mariti (1760s) calls the new town ‘New Caiffa’."}
];
const NAME_MORE = ["The Franks linked the name to Caiaphas, the high priest; the meaning is not known."];
const NAME_ALT = "Whether Shikmona-Sycaminum was the mound of Tell es-Samak or another site, and where Byzantine Porphyreon stood, is disputed (see the Hellenistic to Byzantine card).";

ATLAS.addCity({
  id: "haifa", name: "Haifa", title: "Haifa through time",
  tri: [{t:"חיפה", lang:"he"}, {t:"حيفا", lang:"ar"}, {t:"Haifa · Shikmona"}],
  center: [34.9800, 32.8200], zoom: 13, start: 0.2,
  labelAt: [34.9800, 32.8340], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Shikmona · Sycaminum · Haifa · Ḥayfā · Caiphas"
});
})();
