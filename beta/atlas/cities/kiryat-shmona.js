// Kiryat Shmona / al-Khalisa: city data for the shared beta atlas map. Started 10 Dec 2026.
// The site's first full treatment of a village depopulated in 1948 and of the town built on its site.
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" have not been seen in the original edition yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
//
// Pattern for villages depopulated in 1948 (proposed, to confirm with Zev):
//   1. the village before 1948, anchored by the Ottoman register, the PEF Survey, the 1931 census / 1945 Village Statistics, a photo or the Survey of Palestine village map;
//   2. a stop of its own for the 1948 war ("1948"), marked contested, with each side's primary account in its own words side by side
//      (a military record or commander's account; villagers' testimony), the scholarship (Morris's date and cause; Khalidi's entry) under Read more;
//   3. what came after: what remains of the village, and what was built on or near it, each anchored.
// No modern geopolitics on the map spot itself; the "who says what" box carries it.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Ottoman",  from:1516, to:1918, ruler:"Ottoman Empire (sanjak of Safad, later the vilayet of Beirut)", tint:"#b5d0c1", note:"al-Khāliṣa, at the north-western edge of the Hula valley, is a village in the Ottoman tax register in the 16th century; by the 1870s it has been founded anew, a small stone village among springs and streams."},
  {name:"British",  from:1918, to:1948, exactTo:true, ruler:"Under French rule (Syria) until the 1923 border agreement, handed over in 1924; then the British Mandate", tint:"#d8b4b4", note:"The northern Hula comes into British Palestine only in 1923–24. By 1945 al-Khāliṣa is an Arab village of some 1,840 people, with a school, markets, a village council and a police station, close to the Jewish settlements of the upper Hula (Tel Hai, Kfar Giladi)."},
  {name:"1948",     from:1948, to:1949, exact:true, ruler:"War: the end of the Mandate and the 1948 war", tint:"#d6c2a0", note:"On 11 May 1948, the day Safad fell, the people of al-Khāliṣa leave the village for Lebanon, during the Palmach's Operation Yiftach, and do not return. How and why they left is told differently."},
  {name:"Israel",   from:1949, to:2006, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"In July 1949 Yemenite Jewish immigrants move into the village's empty houses, and the place is named Kiryat Yosef; in June 1950 it becomes Kiryat Shmona, for the eight who fell at Tel Hai in 1920. The village mosque still stands in the town."},
  {name:"2006", from:2006, to:2007, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"In the war of July–August 2006 between Israel and Hezbollah, rockets fall on the town. By the municipality's count about three quarters of its roughly 22,000 people leave for various periods, some on their own and some taken out by various bodies."},
  {name:"Israel", from:2007, to:2023, ruler:"Israel", tint:"#b4c6e0", note:"The town returns to normal life after the 2006 war, still within rocket range of the border."},
  {name:"2023–2025", from:2023, to:2025, ruler:"Israel", tint:"#d6c2a0", note:"From 8 October 2023 Hezbollah fires on Israel from Lebanon. On 20 October Israel's defence minister orders Kiryat Shmona evacuated to state-funded hotels: by the municipality's count about 21,000 of its 24,000 people leave; most of its people live elsewhere until returns begin in 2025."},
  {name:"Israel", from:2025, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Residents return after the ceasefire with Hezbollah (November 2024); rebuilding of homes hit in the war."},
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
  {site:"village", status:"draft",
   photo:{src:FP+"Historical_map_series_for_the_area_of_al-Khalisa_(1870s).jpg?width=960", caption:"The area of al-Khāliṣa on Sheet II of the Palestine Exploration Fund's Survey of Western Palestine map (surveyed in the 1870s).", credit:"PEF Survey of Western Palestine, via Wikimedia Commons, public domain", href:C+"Historical_map_series_for_the_area_of_al-Khalisa_(1870s).jpg"},
   shows:"In the 1870s al-Khāliṣa was a small, new village built partly from the stones of an older one. British surveyors counted about fifty Muslims there.", claim:"Under Ottoman rule al-Khāliṣa was a village at the north-western edge of the Hula valley. A 16th-century Ottoman tax register lists it with about 160 people. By the 1870s it had been founded anew: Guérin found a small village of very recent foundation, built on an older site and partly from its materials, and the British survey a small stone village of about fifty Muslims among streams.",
   quote:"KHALSAH. Au bas et à l'ouest de ce tell, est un petit village de fondation toute récente, appelé Khalsah; il a été bâti sur l'emplacement et en partie avec les matériaux d'un autre plus ancien. Les jardins qui l'entourent sont arrosés par les eaux de l'A'ïn Dahab.",
   trans:"Khalsah. At the foot and to the west of this tell is a small village of very recent foundation, called Khalsah; it was built on the site, and partly with the materials, of an older one. The gardens around it are watered by the waters of ʿAyn Dahab", transNote:"literal translation; French checked on the page image",
   where:"V. Guérin, Description géographique, historique et archéologique de la Palestine, III: Galilée, vol. 2 (1880), p. 353 (visit of 4 November, probably 1875). ‘Ce tell’ is Tell el-Hayeh, the southern summit of the ridge, which he says has no ruins on it (same page).",
   also:[{quote:"El Khâlisah (Q c).—A small village, built of stone, on plain, surrounded by streams of water. Contains about fifty Moslems.",
     transNote:"original English; checked on the page image",
     where:"C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs I (1881), p. 88."}],
   more:["The older remains: Guérin puts them on the northern summit, ‘Tell el-Ouaouïeh, « colline des chacals ». D'autres l'appellent Tell el-Khalsah, du nom d'un village voisin’, with pottery, presses and mosaic cubes (p. 352); on a second visit: ‘Tell el-Ouaouïeh ou Tell el-Khalsah. Là s'élevait jadis un village dont j'ai signalé les restes’ (p. 534). The Survey's archaeology section repeats this (Memoirs I, p. 116).", "The 16th-century register, as given by Khalidi: ‘In 1596, al-Khalisa was a village in the nahiya of Jira (liwa' of Safad) with a population of 160. It paid taxes on … wheat and barley … beehives, water buffalos, orchards, and a water-powered mill’ (All That Remains, 1992, p. 463, via PalQuest). His source: W.-D. Hütteroth and K. Abdulfattah (1977), p. 178 (29 households, 5,449 akçe; not seen). H. Rhode (1979, p. 6) dates the register they used to 1548/9 (not seen).", "A 16th-century village and a ‘very recent foundation’ in 1875 fit if the village was given up for a time and settled again in the 19th century: Khalidi says the Bedouin of the al-Ghawarina clan ‘were the original founders of the village’ (via PalQuest). A reading, not a document.", "No Mamluk or Crusader mention has been found yet."],
   alt:"The 16th-century register is known here only through Hütteroth and Abdulfattah's tables, as quoted by Khalidi; the register itself (Tapu Defteri) is still to see."},
  {site:"village", status:"draft",
   photo:{src:FP+"%D7%94%D7%9B%D7%A4%D7%A8_%D7%94%D7%A2%D7%A8%D7%91%D7%99_%D7%97%D7%9C%D7%A1%D7%94_(%D7%90%D7%97%D7%9B_%D7%A7%D7%A8%D7%99%D7%AA_%D7%A9%D7%9E%D7%95%D7%A0%D7%94)_1937_-_i_%D7%9C%D7%99%D7%91%D7%9C%D7%99%D7%A0%D7%92i_btm1187.jpeg?width=960", caption:"‘The Arab village of Halsa (later Kiryat Shmona)’, 1937.", credit:"Photo Libling, Bitmuna (btm1187), via Wikimedia Commons, public domain in Israel", href:C+"הכפר_הערבי_חלסה_(אחכ_קרית_שמונה)_1937_-_i_ליבלינגi_btm1187.jpeg"},
   shows:"Al-Khāliṣa had 1,369 people in 1931 and 1,840 in 1945. The survey sheet of 1946 marks its mosque, its markets and its clinic.", claim:"The northern Hula, al-Khāliṣa included, came into British Palestine only with the 1923 border agreement with France (handed over in 1924). Under the Mandate al-Khāliṣa grew into one of the larger villages of the upper Hula: 1,369 people in 1931 and 1,840 in 1945, with a school, markets, a clinic, a village council and a police station.",
   quote:"Khalisa, El: 259 houses; 1,369 persons (695 males, 674 females): Moslems 1,340, Jews 3, Christians 26",
   transNote:"the census row, set out in words; checked on the page image",
   where:"Census of Palestine 1931, Population of Villages, Towns and Administrative Areas, ed. E. Mills (1932), p. 107, Sub-District Safad. The 1922 census has no entry: the area was not yet in British Palestine.",
   also:[{photo:{src:FP+"El_Khalisa_1946.jpg?width=960", find:true, caption:"Village Surveys 1946, sheet T/51/37 ‘El Khalisa’, 1:2,500: the mosque, the police station, three markets, a clinic, shrines and the cemetery.", credit:"Survey of Palestine, via Wikimedia Commons, public domain", href:C+"El_Khalisa_1946.jpg"},
     where:"Survey of Palestine, Village Surveys 1946, serial no. T/51/37, ‘Traced from Block Plans Revised in July 1946 / Built on Area Traced from Plane Table Survey May 1946’; printed by the Survey of Palestine, 1947."},
    {quote:"Khâlisa, El: 1,840 Arabs; 11,280 dunams",
     transNote:"from the table; the land is 10,773 dunams Arab-owned and 507 public",
     where:"Government of Palestine, Village Statistics, April 1945, as reprinted in S. Hadawi, Village Statistics of 1945 (1970), p. 70. Khalidi's split into 1,820 Muslims and 20 Christians is not in this reprint (the Government edition, p. 10, not seen)."}],
   more:["The police station is listed as station no. 039 (‘2nd Class Police Station’) of the Tegart building programme of 1940–41; the site is today's Kiryat Shmona police station (building date not seen).", "A village council ran local affairs (Khalidi, via PalQuest; A Survey of Palestine, 1946, p. 132, not seen).", "The leading figure of the village, Kamāl Ḥusayn, ‘Kamel Effendi’, of the Ghawarina, had dealings with the neighbouring Jewish settlements, including land sales; his house, the ‘Khan House’, still stands in the town. Scholarship: M. Abbasi and A. Goldstein, Israel 23 (2016), pp. 241–267 (Hebrew; not seen). An Arab Higher Committee memorandum of 25 February 1946 lists 1,100 dunams at Khalisa sold by the Lebanese Emir Chehab family (as quoted by Hadawi, p. 27).", "Tel Hai, which gave Kiryat Shmona its name, was attacked in March 1920; who the attackers were is told differently (to anchor)."],
   alt:"The years 1918–23 are not British here: the area was in the French zone. The exact wording of the 1923 border agreement is still to quote."},
  {site:"village", status:"draft", contested:true,
   photo:{src:FP+"Al_Khalisa.jpg?width=960", caption:"‘Halsa police station – 1948’, from a Palmach album (Yiftach Brigade, 3rd Battalion), in the section headed ‘13.4.1948 – raid on the village of Halsa’. The photo's own date is given only as 1948.", credit:"Palmach archive (photo no. 22832), via Wikimedia Commons, public domain in Israel", href:C+"Al_Khalisa.jpg"},
   shows:"Three accounts of how al-Khāliṣa emptied. Israeli army intelligence says that the villagers had asked for an agreement and got no answer; the Palmach commander tells of rumours he had spread; a villager tells of coming back to burned houses.", claim:"On 11 May 1948, the day Safad fell, the people of al-Khāliṣa fled to Lebanon, during the Palmach's Operation Yiftach, and were not allowed back after the war. An Israeli intelligence report of June 1948 records that they had asked for an agreement and were not answered. The Palmach commander says a whispering campaign made the Hula villagers flee; villagers say they fled when Safad fell and after shelling, and that houses were then burned.",
   quote:"11.5 | ח'אלצה | מ. | עם נפילת צפת בקשו הסכם. לא נענו. ברחו | לעודסיה, לבנון. לפני כן היה אתם הסכם ונשמר יפה.", rtl:"he",
   trans:"11 May | Khalisa | full | With the fall of Safed they asked for an agreement. They were not answered. They fled | To ʿUdaysa, Lebanon. Before that there had been an agreement with them and it was well kept", transNote:"literal translation. Akevot's English reads ‘Asked for agreement with fall of Safed. Refused. Fled.’; the Hebrew לא נענו means ‘they were not answered’ (or ‘not granted’), not an explicit refusal",
   where:"IDF Intelligence Service (Arab Section), ‘The emigration of the Arabs of Eretz Yisrael in the period 1.12.1947–1.6.1948’, 30 June 1948, Annex 2, Tel-Hai district (Yad Yaʿari Archive; published with an English translation by the Akevot Institute, 2019). An Israeli military document of the time. The stop runs to 1949, when the war in the north ended with the Israel–Syria armistice of 20 July 1949.",
   also:[{quote:"I gathered all of the Jewish mukhtars, who have contact with Arabs in different villages, and asked them to whisper in the ears of some Arabs, that a great Jewish reinforcement has arrived in Galilee and that it is going to burn all of the villages of the Huleh… The building of the police station at Halsa fell into our hands without a shot.",
     transNote:"English as usually quoted (via C. Chapman and B. Morris); the Hebrew original not yet seen",
     where:"Yigal Allon, commander of Operation Yiftach, in Sefer ha-Palmach II (1953), p. 286 (page as cited by Morris). An Israeli commander's own account, written after the war."},
    {quote:"At the village, we found that the Jews had burned and destroyed the houses belonging to 'Ali Zakayan, Abu 'Ali Muhammad Hamadih, Mustafa al-Haj Yusif, … 'Ali Hussain Mahmud.... The village was in ruins.",
     transNote:"English of N. Nazzal. Seen only in an unauthorised copy of the book, so not verified; the last words are confirmed by Khalidi's entry",
     where:"Ahmad Hussain al-ʿAli, a former villager, interviewed in Tall al-Zaʿtar camp, Lebanon, 16–17 March 1973: N. Nazzal, The Palestinian Exodus from Galilee 1948 (1978), pp. 47–48. A villager's own account, about going back after the flight."}],
   more:["The next row of the same report: ‘11.5 Buwaiziyya F Fled with the evacuation of Khalisa | To Lebanon. Afraid because they were on our traffic line’ (Akevot's English). The report also gives al-Khāliṣa's population ‘in normal times’ as 1,840.", "Khalidi reads the report this way: ‘On 11 May 1948, the Haganah rejected al-Khalisa's request for an ‘agreement’’, and adds his own view: ‘Given that Operation Yiftach's commander Yigal Allon intended to expel as much of the area's population as possible during the offensive, it is not surprising that the Haganah rejected the offer of a truce’ (All That Remains, 1992, p. 463, via PalQuest). The report itself gives no reason. Morris draws on the same report (The Birth of the Palestinian Refugee Problem Revisited, 2004, p. 251; not seen).", "Morris on Allon's claim: the whispering is credited in about ten Hula villages, but Morris finds the exodus ‘far more complex’ than Allon's recollection (Morris 1987, pp. 122–124).", "Villagers' accounts in Nazzal (unverified): a village militia of 35–40 men; leaflets; flight to Hunin when Safad fell; shelling from al-Manara; an armoured unit on the Safad–Metulla road. Khalidi: one villager who went back said ‘The village was in ruins’.", "When Israeli forces entered the village is not known: Khalidi writes that they ‘probably moved into the village shortly afterwards’. The Palmach raid of 13 April 1948 (the album heading) is still to anchor.", "Where the people went: ʿUdaysa in Lebanon (the June 1948 report); later Tall al-Zaʿtar and other camps (Nazzal; to anchor)."],
   alt:"Who says what. The Israeli intelligence report of 30 June 1948 records that with the fall of Safed the villagers asked for an agreement, were not answered, and fled to Lebanon, and that an earlier agreement with them ‘was well kept’. Yigal Allon, the Palmach commander, wrote after the war that his ‘whispering’ through Jewish mukhtars made the Arabs of the Hula flee, and that the Halsa police station fell ‘without a shot’. Villagers interviewed in Lebanon in 1973 said they fled after Safad fell and the village was shelled, and that on going back they found houses burned. The Palestinian historian Walid Khalidi reads the unanswered request as part of a plan to empty the area; the Israeli historian Benny Morris sees several causes and finds Allon's account too simple. Palestinians remember al-Khāliṣa among the villages lost in the Nakba (the catastrophe) of 1948, whose people were not allowed to return; Israelis see 1948 as the War of Independence. A Palestinian document of 1948 naming the village is still to find."},
  {site:"town", status:"draft",
   photo:{src:FP+"Khalsa_mosque_05-2008.jpg?width=960", find:true, caption:"The mosque of al-Khāliṣa in Kiryat Shmona, May 2008, today the museum of the town's history.", credit:"Ram Eisenberg, CC BY 3.0 / GFDL, via Wikimedia Commons", href:C+"Khalsa_mosque_05-2008.jpg"},
   shows:"The mosque of al-Khāliṣa still stands in Kiryat Shmona. The second photo shows children in the transit camp there in 1952.", claim:"In July 1949 Yemenite Jewish immigrant families moved into the empty houses of al-Khāliṣa, and the place was named Kiryat Yosef, for Joseph Trumpeldor. In June 1950 it was renamed Kiryat Shmona (‘town of the eight’), for the eight who fell at Tel Hai in 1920. A transit camp (maʿabara) grew up beside it and became the town. Little of the village remains; its mosque stands in the town as a museum.",
   where:"The building itself (photo). For the founding: A. Goldstein, Israel Studies 22/2 (2017), p. 98: ‘The new community, initially named Kiryat Yosef (in memory of Joseph Trumpeldor), was established in July1949 by immigrant Yemenite families that arrived in Khalsa and took up residence in the village's abandoned houses’; p. 99: ‘In June 1950, the Regional Council decided, in cooperation with the government Names Committee, to change the name of the new settlement to Kiryat Shmona.’ Scholarship, from the archives; a 1949–50 document itself is still to quote.",
   also:[{photo:{src:FP+"Kiryat_Shmona_(997008136930905171.jpg?width=960", find:true, caption:"‘Children in the Halsa maʿabara, later Kiryat Shmona’, January 1952.", credit:"Benno Rothenberg, Meitar Collection, National Library of Israel, CC BY 4.0, via Wikimedia Commons", href:C+"Kiryat_Shmona_(997008136930905171.jpg"},
     where:"National Library of Israel, Benno Rothenberg archive (NLI system no. 997008136930905171)."}],
   more:["The first fourteen Yemenite families arrived on 18 July 1949; the Regional Council accepted the name Kiryat Shmona on 25 June 1950, in a letter to the Names Committee quoted by Goldstein: ‘it was decided that your proposal for [a name for] the community of Khalsa – Kiryat Shmona – would be accepted’ (A. Goldstein, Journal of Israeli History 35/1, 2016, pp. 17–37; seen only in excerpts). About 800 people in July 1950, 1,500 in October 1950, nearly 4,000 in July 1951 (same).", "Davar reported on 21 July 1949 a ‘new garden city being built in the eastern Upper Galilee’ (Goldstein's note; the Hebrew not yet seen).", "Land: ‘Among the tracts that were distributed were those that had belonged to the inhabitants of the village of Khalsa… according to British records; these totaled some 11,300 dunams’ (Goldstein 2017, p. 98).", "The mosque is a listed heritage site (6-2800-001). Khalidi (1992) describes the school, the Mandate government buildings, the mosque and minaret standing abandoned; Benvenisti (Sacred Landscape, 2000, p. 291; wording not seen) on the mosque as the town museum.", "Kiryat Shmona became a development town in 1953. Across the Lebanese border it was hit by attacks and rockets: the 1974 attack on an apartment building, the rockets of 1981–2006, and in 2023–24 the evacuation of almost all its people (general knowledge; to anchor)."],
   alt:"The founding year is given as 1949 (the first settlers, named Kiryat Yosef) or 1950 (the name Kiryat Shmona; so Khalidi and the Encyclopaedia Judaica). For how the village came to be empty, see the 1948 card."},
  {site:"town", status:"draft",
   shows:"Israel's State Comptroller, using the city's own figures, reports that about three in four residents left during the 2006 war.", claim:"During the 2006 war about 75% of Kiryat Shmona's roughly 22,000 residents left the city for various periods (municipality figures).",
   quote:"עיריית קריית שמונה: העיר מונה כ-22,000 תושבים. על פי נתוני העירייה, בזמן המלחמה עזבו את העיר כ-75% מהתושבים לפרקי זמן שונים, חלקם התפנו בכוחות עצמם וחלקם פונו על-ידי גופים שונים.", rtl:"rtl",
   trans:"Kiryat Shmona municipality: the city has about 22,000 residents. According to the municipality's figures, during the war about 75% of the residents left the city for various periods; some left on their own and some were evacuated by various bodies.", transNote:"AI translation (Grok)",
   where:"State Comptroller of Israel, The Home Front's Preparedness and Functioning in the Second Lebanon War (2007), section on evacuation of the population, p. 537.",
   more:["The same report says the municipality's evacuation centre opened only on 9 August 2006."],
   alt:""},
  null,
  {site:"town", status:"draft", contested:true,
   shows:"Israel's decision to evacuate the border communities, and Hezbollah's own announcements that it had opened fire and later shelled the town.", claim:"Israel's government decided on 18 October 2023 to evacuate communities 2–5 km from the Lebanese border, Kiryat Shmona among them, citing missile fire; the defence minister ordered the city evacuated on 20 October. Hezbollah had opened fire on 8 October, in its words in solidarity with the Palestinian resistance.",
   quote:"נוכח ירי טילים וחדירת גורמים עוינים אל שטח ישראל ומשלא ניתן לשמור על שלומה של האוכלוסייה או להבטיח אספקת מוצרים ושירותים בסיסיים עבורה אלא באמצעות פינויה המאורגן", rtl:"rtl",
   trans:"In view of missile fire and the infiltration of hostile elements into Israeli territory, and since the population's safety cannot be protected, nor the supply of basic goods and services to it ensured, except by its organised evacuation", transNote:"AI translation (Grok)",
   where:"Government of Israel, Decision no. 975, 18 October 2023, preamble (gov.il/he/pages/dec975-2023); Kiryat Shmona is row 28 of Annex B.",
   also:[
    {quote:"The Minustry of Defense & the IDF announce the evacuation of the northern city of Kiryat Shmona's residents to state-subsidized guesthouses. The implementation of the evacuation program was approved by DM Yoav Gallant.", rtl:"", trans:"", where:"Israel Ministry of Defense on X (@Israel_MOD), 20 October 2023, 07:47 Israel time (typo as posted)."},
    {quote:"على طريق تحرير ما تبقى من أرضنا اللبنانية المحتلة وتضامناً مع المقاومة الفلسطينية المظفرة والشعب الفلسطيني المجاهد والصابر قامت مجموعات الشهيد القائد الحاج عماد مغنية في المقاومة الإسلامية صباح هذا اليوم الأحد الموافق 8 تشرين الأول 2023 بالهجوم على ثلاثة مواقع للإحتلال الصهيوني في منطقة مزارع شبعا اللبنانية المحتلة", rtl:"rtl",
     trans:"On the road to liberating what remains of our occupied Lebanese land, and in solidarity with the victorious Palestinian resistance and the struggling, steadfast Palestinian people, the groups of the martyred commander Hajj Imad Mughniyeh in the Islamic Resistance this morning, Sunday 8 October 2023, attacked three positions of the Zionist occupation in the occupied Lebanese Shebaa Farms area", transNote:"AI translation (Grok)",
     where:"Hezbollah (Islamic Resistance) statement, 8 October 2023, Hezbollah Media Relations (mediarelations-lb.org, post 16281)."},
    {quote:"قام مجاهدو المقاومة الإسلامية عند الساعة (7:20) من مساء يوم الأحد 5/11/2023 بقصف مستعمرة كريات شمونة بعددٍ من صواريخ غراد (كاتيوشا).", rtl:"rtl",
     trans:"the mujahideen of the Islamic Resistance at 7:20 pm on Sunday 5/11/2023 shelled the mustaʿmara [settlement, colony] of Kiryat Shmona with a number of Grad (Katyusha) rockets.", transNote:"AI translation (Grok)",
     where:"Hezbollah (Islamic Resistance) statement, 5 November 2023, after the evacuation; it gives the strike as a reply to the killing of a woman and three grandchildren near Aynata that day (Hezbollah Media Relations, post 16441)."}],
   more:["How many left: about 21,000 of about 24,000 residents (88%) by the municipality's figures, about 10,000 of them before the order; 24,939 in the government's ‘Yachad’ system at the end of October 2023 (State Comptroller, Evacuation of Population, Sept 2025, pp. 5–7). The Knesset Research Center counted about 19,500 of about 23,000 (85%) as of 4 December 2023.", "The State Comptroller notes Kiryat Shmona was not in the army's evacuation plan (‘Safe Distance North’) before the war.", "Return: Government Decision 2785 (24 February 2025) found no security impediment to return from 1 March 2025. By September 2025 about 76% had returned (18,616 of 24,418, counted by active water meters; Tnufa administration via the Knesset Research Center, 2 February 2026, p. 8). Press reports in August–September 2025 gave lower shares (60–65%).", "Hezbollah's own words on the evacuation itself (e.g. Nasrallah's speeches) are not yet quoted."],
   alt:""},
  null
];

// Positions (Grok, 10 Dec): mosque from OpenStreetMap and the photo's EXIF; village core measured off the 1946 village map;
// police station on the 1946 map and today's police station. Wikipedia's village coordinates (33.2144, 35.5672) are the police / market end.
const SITES = [
  {id:"village", at:[35.5735, 33.2057], side:"left", phases:[
    {from:1516, to:1918, name:"al-Khāliṣa (Khalsah)", state:"active", blurb:"A village at the edge of the Hula valley, among springs and streams; founded anew in the 19th century on an older site.", basis:"The 16th-century register (as given by Khalidi); Guérin (1875); the PEF Survey (1881). See the Ottoman card."},
    {from:1918, to:1948, exactTo:true, name:"al-Khāliṣa (Halsa)", state:"active", blurb:"An Arab village of about 1,840 people, with a mosque, markets, a school and a clinic.", basis:"Census of 1931; Village Statistics 1945; the 1946 village map; the 1937 photo. See the British card."},
    {from:1948, to:1949, exact:true, name:"al-Khāliṣa (depopulated)", state:"ruin", blurb:"Its people fled to Lebanon on 11 May 1948 and were not allowed back.", basis:"IDF intelligence report, 30 June 1948. See the 1948 card."},
    ...perPeriod(1949, 2027, {name:"Site of al-Khāliṣa", state:"ruin", blurb:"The village core, now inside Kiryat Shmona: immigrants lived in its houses from 1949; little remains but the mosque.", basis:"Goldstein (2017); Khalidi (1992); see the Israel card."})
  ]},
  // The town itself, so Kiryat Shmona has its own entry from 1949 (Zev, 10 Dec). Position: the town centre, approximate.
  {id:"town", at:[35.5697, 33.2072], side:"left", phases:[
    ...perPeriod(1949, 2027, {name:"Kiryat Shmona", state:"active", blurb:"The town founded from 1949 on and around the site of al-Khāliṣa."})
  ]},
  {id:"mosque", at:[35.5747, 33.2075], side:"right", phases:[
    {from:1918, to:1948, exactTo:true, name:"Mosque of al-Khāliṣa", state:"active", blurb:"The village mosque, at the north-east edge of the built-up village.", basis:"Village Surveys 1946, sheet T/51/37 (see the British card)."},
    {from:1948, to:1949, exact:true, name:"Mosque of al-Khāliṣa (abandoned)", state:"ruin", blurb:"Left with the village in May 1948."},
    ...perPeriod(1949, 2027, {name:"Mosque of al-Khāliṣa (museum)", state:"active", blurb:"The village mosque, kept in Park HaZahav in the older part of Kiryat Shmona; today the museum of the town's history and a listed heritage site.", basis:"The building (see the Israel card)."})
  ]},
  {id:"police", at:[35.5681, 33.2128], side:"left", phases:[
    {from:1941, to:1948, exactTo:true, name:"Halsa police station", state:"active", blurb:"A Mandate police station of the Tegart programme (no. 039), at the north end of the village. Built c. 1940–41 (date not seen).", basis:"Village Surveys 1946 (T/51/37); the Tegart station list."},
    {from:1948, to:1949, exact:true, name:"Halsa police station", state:"active", blurb:"Taken by the Palmach in 1948: ‘fell into our hands without a shot’ (Allon).", basis:"Allon, Sefer ha-Palmach II, p. 286; the Palmach photo (see the 1948 card)."},
    ...perPeriod(1949, 2027, {name:"Kiryat Shmona police station", state:"active", blurb:"The Mandate station, today an Israel Police station.", basis:"The Tegart station list (secondary); to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1516, to:1918, name:"al-Khāliṣa"},
  {from:1918, to:1948, name:"al-Khāliṣa · Halsa"},
  {from:1948, to:1949, name:"al-Khāliṣa (depopulated)"},
  {from:1949, to:2027, name:"Kiryat Shmona"}
];

// All outlines are rough ovals, to replace with proper outlines (the 1946 village map has the built-up area).
const EXTENTS = [
  {cls:"town",   from:1516, to:1918, ring:oval(35.5735, 33.2057, 0.0015, 0.0012)},
  {cls:"town",   from:1918, to:1948, ring:oval(35.5720, 33.2075, 0.0035, 0.0045)},
  {cls:"sprawl", from:1949, to:2027, ring:oval(35.5700, 33.2070, 0.0100, 0.0180)}
];

const NAMES = [
  {form:"الخالصة al-Khāliṣa", lang:"Arabic", when:"16th century to 1948",
   quote:"الخالصة Qc El Khâlisah. Pure, sincere; the name appears in the south of Palestine, and is there identical with the Greek Elusa.", trans:"Palmer's own English", where:"E. H. Palmer, The Survey of Western Palestine: Arabic and English Name Lists (1881), p. 23, Sheet II",
   note:"Spelled Khalsah by Guérin (1875), El Khâlisah by the PEF Survey (1881), Khalisa, El in the 1931 census."},
  {form:"Khalsah", lang:"French (traveller)", when:"1870s",
   quote:"un petit village de fondation toute récente, appelé Khalsah", trans:"a small village of very recent foundation, called Khalsah", where:"V. Guérin (1880), p. 353"},
  {form:"ח'אלצה / חלסה Khalisa / Halsa", lang:"Hebrew", when:"1930s–1950s", rtl:"he",
   quote:"הכפר הערבי חלסה", trans:"the Arab village of Halsa", where:"Caption of a 1937 photograph (Bitmuna, btm1187)",
   note:"The IDF report of June 1948 writes ח'אלצה; the Palmach album and later Hebrew sources חלסה. The transit camp was ‘מעברת חלסה’, the Halsa maʿabara (NLI caption, 1952)."},
  {form:"קריית יוסף Kiryat Yosef", lang:"Hebrew", when:"1949–1950",
   anchor:"‘Initially named Kiryat Yosef (in memory of Joseph Trumpeldor)’ (A. Goldstein, Israel Studies 22/2, 2017, p. 98). A 1949 document still to find."},
  {form:"קריית שמונה Kiryat Shmona", lang:"Hebrew", when:"From 1950",
   anchor:"‘Town of the eight’: Trumpeldor and the seven who fell with him at Tel Hai (1 March 1920, 11 Adar 5680). Accepted by the Upper Galilee Regional Council on 25 June 1950, on the Names Committee's proposal (Goldstein 2016, quoting the council's letter)."}
];
const NAME_MORE = [
  "The eight of Tel Hai: Joseph Trumpeldor, Schneur Sapoznik, Aaron Sher, Benjamin Munter, Deborah Drachler, Sarah Chizik, Jacob Tucker and Ze'ev Scharff. Berl Katznelson's yizkor named them by surname only; the first names were added to the Roaring Lion monument in 1935 (A. Goldstein and Y. Zerubavel, Journal of Israeli History, 2022). A 1920 document naming all eight is still to find.",
  "The Hebrew name looks back to Tel Hai, 3 km to the north; the Arabic name is the village's own. Halsa stayed in use for the transit camp into the 1950s.",
  "Still to see: the Names Committee's decision of 1950, and the village's name as printed in Hütteroth and Abdulfattah's register tables."
];
const NAME_ALT = "Palmer glosses the name ‘pure, sincere’, from the Arabic root kh-l-ṣ; whether it refers to anything in particular is not known.";

ATLAS.addCity({
  id: "kiryat-shmona", name: "Kiryat Shmona / al-Khalisa", title: "Kiryat Shmona and al-Khāliṣa through time",
  tri: [{t:"קריית שמונה", lang:"he"}, {t:"الخالصة", lang:"ar"}, {t:"Kiryat Shmona · al-Khāliṣa"}],
  center: [35.5715, 33.2085], zoom: 14, start: 0.1,
  labelAt: [35.5640, 33.2110], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "al-Khāliṣa · Halsa · Kiryat Yosef · Kiryat Shmona"
});
})();
