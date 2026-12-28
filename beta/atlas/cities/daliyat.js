// Daliyat al-Carmel: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// 13 Dec 2026: anchors applied from Grok's report (holylandatlas-research/reports/daliyat/). Quotes are as Grok read them
// on the page scans; translations are Grok's unless stated. Never fill quotes in from memory.
// The largest Druze town in Israel, on the Carmel ridge. Two removals, each its own stop: the Druze villages of the Carmel
// emptied c. 1831–1845 (three accounts disagree on cause and date), and Daliya's own flight and return in 1845 (1261 H).
// 21 Dec: Grok report reports/daliyat-2 applied (removal audit: no new stop; ʿAyn Hawd refugees' stay, Ijzim, 1949 census gap).
(function(){

const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Druze villages", from:1600, to:1831, ruler:"The Ottoman Empire (local lords such as Fakhr al-Din II)", tint:"#cdb8a2", note:"Druze families settle the Carmel ridge in several villages, Daliya among them. When is told two ways: in the 17th century under the Druze emir Fakhr al-Din II (Oliphant, 1887), or only in the 18th century, with the Ḥassûn family coming to Daliya about 1775 from the Jebel el-Aʿlâ near Hama (Mülinen, 1908). Both say the settlers came from northern Syria. A place called al-Dāliya is already listed among the Carmel lands in a Mamluk–Frankish truce of 1283."},
  {name:"Villages emptied", from:1831, to:1845, event:true, ruler:"Egyptian rule (1831–1840), then the Ottoman Empire again", tint:"#d6c2a0", note:"The Druze villages of the Carmel are destroyed or abandoned, all but Daliya and ʿIsfiya. Three accounts disagree. The British survey (1881) says they were ‘said to have been destroyed in the time of Ibrahim Pacha’ (1831–1840). Oliphant (1887) says their people left for the Jebel Druze because Ibrahim's rule was hateful to them. Druze elders told Mülinen (1908) that Muslim villagers of ʿAin Ḥôḍ, Ijzim and Umm ez-Zeinât destroyed them shortly after 1840, in revenge for the killing of a Muslim woman. The neighbouring villages' own account has not been found. Van de Velde passed two of the ruins in March 1852."},
  {name:"1845", from:1845, to:1846, exact:true, ruler:"The Ottoman Empire", tint:"#d6c2a0", note:"In 1261 H (1845) a young Bedouin is found dead in Daliya's lands; the Muslims blame the Druze. All of Daliya's people leave their fields and houses for Majdal Shams and ʿAin Fît on the Golan. The sheikh of eṭ-Ṭîre, Ṭâhir el-Yûsif, comes with a hundred horsemen to bring them back, and most return. Known only from the Druze tradition Mülinen recorded in 1907."},
  {name:"Ottoman", from:1846, to:1917, ruler:"The Ottoman Empire (Liwa of Acre)", tint:"#cdb8a2", note:"Daliya, ‘the vine’, is a Druze village of stone and mud houses: 300 people in 1859, 400 in 1870, 620 in 1887, 744 about 1907. In the 1880s the British writer Laurence Oliphant buys land from the village sheikh and builds a house here."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Haifa district)", tint:"#d8b4b4", note:"Daliyat al-Karmil has 993 people in the 1922 census (921 Druze, 51 Muslims, 21 Christians), 1,173 in 1931 (8 Muslims, 11 Christians) and 2,060 in 1945 (20 Christians, no Muslims listed), with 31,730 dunams of land."},
  {name:"Israel", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The Druze of Daliya are not driven out in 1948; a family tradition tells of a warning from a Jewish officer and a decision of the elders to let the army pass. In July 1948 people of the emptied neighbouring village of ʿAyn Hawd shelter in Daliya for a short time, by a villager's own account. Druze men are drafted into the Israeli army from 1956: some Druze leaders asked for it, others, among them Daliya's head Quftan Halabi, protested. Daliya was merged with ʿIsfiya as ‘Carmel City’ from 2003 until the law of 2008 split them again. 18,141 people in 2023."}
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
  {site:"village", status:"draft", contested:true,
   shows:"Two writers who knew the Carmel give different dates for the coming of the Druze: Oliphant the 1600s, von Mülinen about 1775. A traveller of the early 1850s found Druze farming at Daliya.", claim:"Druze settled the Carmel and founded Daliya. The sources agree they came from northern Syria, but not on when: the 17th century, or about 1775.",
   quote:"in the early part of the seventeenth century produced that most remarkable warrior Fakr-Eddin … extending his sway as far south as Carmel … and under his auspices the mountains of Galilee and Carmel became settled by Druses. It is, therefore, not much more than two hundred and fifty years since the Druses first came to Carmel", rtl:"",
   where:"L. Oliphant, Haifa, or Life in Modern Palestine (1887), p. 87 (letter of 10 Sept. [1883]). On p. 89: ‘Of the two villages which remained, one, Dalieh, was occupied by some families which had migrated direct from Aleppo’.",
   also:[{quote:"Vor etwa 130 Jahren ließ sich hier die drusische Familie dâr ḥassûn aus mâr isḥâq im dschebel el-aʿlâ bei ḥamâ nieder, die bald andere Glaubensgenossen von dschindlâya und el-bîre aus derselben Gegend nach sich zog", rtl:"",
     trans:"About 130 years ago the Druze family Dâr Ḥassûn, from Mâr Isḥâq in the Jebel el-Aʿlâ near Ḥamâ, settled here, and soon drew after it other co-religionists from Jindlâya and el-Bîre in the same region",
     where:"E. von Mülinen, Beiträge zur Kenntnis des Karmels (1908), p. 244. On p. 346: ‘Die Drusen sind erst im Laufe des 18. Jahrhunderts … hier eingewandert’ (‘the Druze only came here in the course of the 18th century’)."},
    {quote:"Dâliëh is inhabited by Druses, who even now keep up some of these vineyards.", rtl:"",
     where:"C. W. M. van de Velde, Narrative of a Journey through Syria and Palestine I (1854), p. 316 (2 March 1852): the earliest record found so far that calls Daliya Druze."}],
   more:["The 1283 truce: al-Qalqashandī, Ṣubḥ al-aʿshā XIV, the truce of Qalāwūn with Acre (3 June 1283), lists ‘الدالية’ first among ‘بلاد الكرمل’, the lands of the Carmel. Read only in an online text of unstated edition; the sentence is garbled. D. Barag edits the list from al-Qalqashandī: the treaty gives the Sultan ʿIsfiyā and al-Manṣūra, and ‘the rest of the area of the Carmel, consisting of thirteen districts, shall belong to the Franks’ (p. 200); the first of the thirteen, ‘C.1, al-Dāliyah, is Dāliyat al-Karmil’ (‘A New Source Concerning the Ultimate Borders of the Latin Kingdom of Jerusalem’, IEJ 29, 1979, p. 209).", "The Ottoman tax register of 1596 (Hütteroth & Abdulfattah 1977) is not yet checked for Daliya.", "Scholarship not yet read: K. Firro, A History of the Druzes (1992), pp. 66–67; I. Ben-Zvi, IEJ 4 (1954), p. 72; Al-Haj & Rosenfeld, Arab Local Government in Israel (1990), pp. 113–114."],
   alt:"Oliphant ties the Druze of the Carmel to Fakhr al-Din (17th century); the elders Mülinen asked place Daliya's founding family about 1775. The dates on the bar follow neither exactly."},
  {site:"village", status:"draft", contested:true,
   shows:"Three writers tell of ruined Druze villages on the Carmel. Two connect them with Ibrahim Pasha's rule in the 1830s; the third blames Muslim villagers after he had gone.", claim:"Most Druze villages of the Carmel were emptied between the 1830s and 1845, and only Daliya and ʿIsfiya were left. Who emptied them, and when, is told three ways. None of the three is a document of the time.",
   quote:"A number of Druse villages on the mountain are said to have been destroyed in the time of Ibrahim Pacha. The name el Mikteleh (‘the Place of Slaughter’) has possibly some connection with this.", rtl:"",
   where:"C. R. Conder and H. H. Kitchener, Survey of Western Palestine, Memoirs I (1881), p. 356. The survey does not say who told it.",
   also:[{quote:"when, forty years ago, this country was conquered by Egypt and governed by Ibrahim Pacha, his rule was distasteful to the majority of Druses, and the inhabitants of six villages abandoned them, and migrated to the Jebel Druse.", rtl:"",
     where:"L. Oliphant, Haifa (1887), p. 89, written at Daliya in 1883. He says there were eight villages at first."},
    {quote:"Die früheren Drusendörfer el-manṣûra, ed-dawâmîn, esch-schellâle, umm esch-schuqaf und bistân sind nicht durch den Egypter Ibrâhîm Pascha, sondern erst nach dessen Rückkehr nach Egypten durch die muhammedanischen Fellâḥen der umliegenden Ortschaften zerstört worden.", rtl:"",
     trans:"The former Druze villages el-Manṣûra, ed-Dawâmîn, esh-Shellâle, Umm esh-Shuqaf and Bistân were destroyed not by the Egyptian Ibrâhîm Pasha, but only after his return to Egypt, by the Muslim fellahin of the surrounding places.",
     where:"E. von Mülinen, Beiträge zur Kenntnis des Karmels (1908), p. 346. On pp. 230–233 he gives the tradition, ‘confirmed by the oldest men in ed-Dâlie and ʿUsufia’: a Muslim woman of ʿAin Ḥôḍ, Âmina bint Abu ’l-Hêja, was killed by Druze near esh-Shellâle, and ‘the Muslims of ʿAin Ḥôḍ allied with their co-religionists of Ijzim and Umm ez-Zeinât for a campaign of revenge’."}],
   more:["Van de Velde, Narrative I (1854), p. 316, passed ‘two ruins, Bistan and Um-Meshûkaf’ on 2 March 1852, so the villages were gone by then.", "Mülinen, p. 201: in 1831 Druze of ʿIsfiya tried to stop Ibrahim Pasha's army at the ‘Pulpit’ above the Jezreel plain, and the Egyptians turned their cannon on them (local hearsay).", "Numbers: SWP p. 356 counts the Carmel Druze at ‘only 700 to 800 souls’ in the 1870s; nothing was found for the time of the events.", "Not found: any Egyptian, Ottoman or consular document of the 1830s–40s on these villages, and any account from ʿAin Ḥôḍ, Ijzim or Umm ez-Zeinât."],
   alt:"The British survey: destroyed in Ibrahim Pasha's time (1831–1840). Oliphant: abandoned by their people because of his rule, about 1843. The Druze elders who spoke to Mülinen: destroyed shortly after 1840 by Muslim neighbours, in revenge for a killing by Druze. The account of the Muslim villages in their own words has not been found."},
  {site:"village", status:"draft", contested:true,
   shows:"Von Mülinen, writing about sixty years later, tells how Daliya's people fled after a Bedouin was found dead on their land.", claim:"In 1845 all of Daliya's people left the village after a Bedouin was found dead in its lands, and were brought back by the sheikh of eṭ-Ṭîre.",
   quote:"Vor nunmehr 62 Jahren (im Jahre 1261 H.) zog sich jedoch ein anderes Ungewitter über der Ortschaft zusammen. Es war ein junger Beduine in der Dorfflur tot aufgefunden worden, und die Muhammedaner glaubten, er sei von den Drusen umgebracht worden; … Die Bewohner von ed-dâlie … entschlossen sich daher zur Auswanderung (raḥle) und begaben sich insgesamt, unter Zurücklassung ihrer Äcker und Häuser, zu ihren Glaubensgenossen nach medschdel esch-schems und ʿain fît in der Nähe von bâniâs", rtl:"",
   trans:"62 years ago (in the year 1261 H.), however, another storm gathered over the village. A young Bedouin had been found dead in the village lands, and the Muslims believed he had been killed by the Druze; … The inhabitants of ed-Dâlie … therefore decided to emigrate (raḥle) and went, all of them, leaving behind their fields and houses, to their co-religionists in Majdal esh-Shams and ʿAin Fît near Bâniâs",
   where:"E. von Mülinen, Beiträge zur Kenntnis des Karmels (1908), p. 244. Same page: the sheikh of eṭ-Ṭîre, Ṭâhir el-Yûsif, came ‘mit hundert Berittenen … um die Drusen zur Rückkehr nach ed-dâlie zu bewegen’ (‘with a hundred horsemen … to persuade the Druze to return to ed-Dâlie’); only ‘einzelne Familien’ (some families) stayed in the Ḥaurân.",
   more:["The year 1261 H runs from January to December 1845.", "Mülinen, p. 244, also says the storm that swept the southern Carmel villages ‘seems to have stopped short of ed-Dâlie, probably because this village's population was too numerous for the Muslims’."],
   alt:"Told only by the Druze tradition Mülinen recorded about 60 years later. No account from the Muslim or Bedouin side, and no document of 1845, has been found."},
  {site:"village", status:"draft",
   photo:{src:FP+"Along_the_sea_coast._Druse_(i.e.,_Druze)_home,_Daliyeh,_Mt._Carmel_LOC_matpc.01208.jpg?width=960", find:true, caption:"‘Druse home, Daliyeh, Mt. Carmel’: women and children at the door of a Druze house. Not dated; probably before 1917.", credit:"Matson Collection (American Colony Photo Dept.), Library of Congress, public domain, via Wikimedia Commons", href:C+"Along_the_sea_coast._Druse_(i.e.,_Druze)_home,_Daliyeh,_Mt._Carmel_LOC_matpc.01208.jpg"},
   shows:"In 1870 Daliya was a village of four hundred, all Druze, on the heights of the Carmel. Oliphant, who spent summers there, saw its young men drafted into the army.", claim:"Daliya was a Druze village on a knoll of the Carmel, under Ottoman rule, growing from 300 people in 1859 to over 600 in the 1880s.",
   quote:"4. Dâliet el Kŭrmŭl (J i).—A stone village of moderate size, on a knoll of one of the spurs running out of the main watershed of Carmel. … The inhabitants are all Druses. They are numbered by Consul Rogers in 1859 at 300 souls, and tilled twenty feddans.", rtl:"",
   where:"C. R. Conder and H. H. Kitchener, Survey of Western Palestine, Memoirs I (1881), p. 281. Also p. 265: ‘The whole of Carmel is now wild and uncultivated, except round the two villages ʿEsfia and ed Dalieh.’",
   also:[{quote:"nous arrivons à Dalieh, دالية, village situé sur l'un des points culminants du Carmel. Il renferme quatre cents habitants, tous Druses. Les maisons sont bâties, pour la plupart, en pisé, et quelques-unes seulement en pierre.", rtl:"",
     trans:"we reach Dalieh, a village on one of the highest points of the Carmel. It has four hundred inhabitants, all Druze. Most houses are built of mud [pisé], only a few of stone.",
     where:"V. Guérin, Description de la Palestine: Samarie II (1875), p. 248 (visit of 1870)."},
    {quote:"…when one day I received a visit from the Druse sheik of Dalieh … who arrived in great distress to tell me that his only son had just been drawn as a conscript for the army … unable to pay the $250 which was required to buy a substitute. I rode up to the village to inquire into the matter, and, in return for the required sum, which I paid, received a vineyard and garden of fruit-trees, with a good title", rtl:"",
     where:"L. Oliphant, Haifa (1887), pp. 162–163, letter headed ‘Daliet-el-Carmel, July 12’ (probably 1884). ‘The site for my house was only divided by a terrace from the little Druse place of worship’ (p. 163)."}],
   more:["Population: G. Schumacher, ‘Population List of the Liwa of ʿAkka’, PEFQS 1888, p. 178: 620 souls; Mülinen (1908), p. 245: 744 inhabitants (OCR only).", "Mülinen, p. 242: officially the ‘Dorfgemeinde dâliet el-kirmil und umm esch-schuqaf’.", "The date of the Matson photo is to check in the Library of Congress record."],
   alt:""},
  {site:"village", status:"draft",
   shows:"In 1922 Daliya had 993 people, 921 of them Druze. In 1945 it had 2,060.", claim:"Under British rule Daliyat al-Karmil was a mainly Druze village of the Haifa sub-district, doubling from about 1,000 people in 1922 to about 2,000 in 1945.",
   quote:"Daliat al-Carmel: Mohammedans 51 (25 m., 26 f.); Christians 21 (8 m., 13 f.); Druses 921 (468 m., 453 f.); Total 993 (501 m., 492 f.)", rtl:"",
   where:"J. B. Barron, Palestine: Report and General Abstracts of the Census of 1922, Table XI, Sub-District of Haifa (row given as a line here).",
   also:[{quote:"Dâliyat el Karmil: Moslems —, Jews —, Christians 20, Others 2,040, Total 2,060. Land: 31,730 dunams", rtl:"",
     where:"Government of Palestine, Village Statistics 1945, Haifa Sub-District, p. 13 (row given as a line here). ‘Others’ are the Druze in this table."}],
   more:["Census of 1931: E. Mills, Census of Palestine 1931: Population of Villages, Towns and Administrative Areas, p. 89: ‘Daliat el Karmil’ (with Deir el Muhraqa and Khirbat el Mansura), 236 houses, 1,173 persons."],
   alt:""},
  {site:"village", status:"draft", contested:true,
   photo:{src:FP+"%D7%93%D7%9C%D7%99%D7%99%D7%AA_%D7%90%D7%9C_%D7%9B%D7%A8%D7%9E%D7%9C.jpg?width=960", caption:"The main street of Daliyat al-Carmel, December 2017.", credit:"Nir Vedel, CC BY-SA 4.0, via Wikimedia Commons", href:C+"%D7%93%D7%9C%D7%99%D7%99%D7%AA_%D7%90%D7%9C_%D7%9B%D7%A8%D7%9E%D7%9C.jpg"},
   shows:"A Druze leader's letter of 1955 asks for compulsory army service, and in a later Knesset debate the mayor of Daliya calls the Druze members traitors. A man of ʿAyn Hawd remembers finding refuge here in 1948.", claim:"Daliya was not emptied in 1948. Its Druze men have been drafted into the Israeli army since 1956, which some Druze leaders asked for and others opposed. Today it is a local council of 18,141 people (2023).",
   quote:"[ . . . ] We hereby declare that the Druze Knesset members do not represent the Druze society; on the contrary—they are traitors, and they have no connection to the Druze.", rtl:"",
   where:"Quftan Halabi, ‘the mayor of Daliyat al-Karmel’, at the Knesset Public Petitions Committee, 5 March 1957 (IDF Archive 752-772/1970), as quoted in English by R. Zeedan, Societies 9(1):1 (2019), p. 10.",
   also:[{quote:"December 1955[ . . . ] As a representative of the Druze religious council, I hereby join the request of my family members—Muadi—with respect to compulsory service [ . . . ] Kamel Sliman Muadi", rtl:"",
     where:"Letter of 24 Dec 1955 (IDF Archive 5-222/1957), as quoted by Zeedan (2019), p. 9. Ben-Gurion's approval followed on 23 Jan 1956; the first call-up was in May 1956."},
    {quote:"על פי הסיפור שהועבר לשייח' סלים מזקני המשפחה, במהלך מלחמת השחרור, היה קשר טוב עם אחד הקצינים היהודים ועל כן מסר הועבר להנהגת דאלית אל כרמל, שהצבא אמור לעבור דרך דאלית אל כרמל, ועליהם להיזהר שאף אחד לא יעמוד בדרכו, אחרת הכפר יימחק.", rtl:"he",
     trans:"According to the story handed down to Sheikh Salim by the family elders, during the War of Independence there was a good connection with one of the Jewish officers, and so a message was passed to the leadership of Daliyat al-Carmel that the army was to pass through Daliyat al-Carmel and they must take care that no one stand in its way, otherwise the village would be wiped out.",
     where:"H. Halabi, ‘מנהיגים שהצילו את הכפר הדרוזי בכרמל’, karmel.co.il, 26 Sept. 2026: a family tradition told by Sheikh Salim Nasr al-Din (born 1945). The elders, with Sheikh Quftan Halabi, ‘decided to help the army pass through without any incident’. Not a document of 1948."},
    {quote:"דלית אל כרמל ועוספיה (בחוק זה – המועצות המקומיות) יהיו מועצות מקומיות במעמד שהיה להן במועד הקובע", rtl:"he",
     trans:"Daliyat al-Carmel and Isfiya (in this Law – the local councils) shall be local councils with the status they had on the determining date",
     where:"Local Authorities (Cancellation of the Union of the Local Councils of Daliyat al-Carmel and Isfiya) Law, 2008, s. 2, Sefer HaHukkim 2190 (16 Nov 2008), p. 89. The ‘determining date’ (s. 1) is 27 October 2003, when they became ‘Carmel City’."},
    {"quote": "وعندها لجأ أهلها إلى دالية الكرمل … بقينا في دالية الكرمل حيث لجأت كل عائلة أو مجموعة من العائلات إلى بيت من بيوتها وقد لجأنا إلى دار عقاب الدرزي فترة قصيرة من الزمن ثم جاءت الحافلات اليهودية وعرضت على كبار السن والنساء أن تنقلهم مع صغارهم إلى منطقة اللجون", "rtl": "ar", "trans": "And then its people took refuge in Daliyat al-Carmel … We stayed in Daliyat al-Carmel, where each family or group of families took refuge in one of its houses, and we took refuge in the house of ʿUqāb the Druze for a short period of time. Then the Jewish buses came and offered the old people and the women to take them with their little ones to the Lajjun area", "transNote": "AI translation (Grok)", "where": "Fuʾād Abū al-Hayjāʾ of ʿAyn Hawd (five years old in 1948), family memoir, episode 9, posted on Palestine Remembered, 13 Jan 2011 (Story19408). He dates the fall of ʿAyn Hawd to about 15 July 1948. Written some 60 years later; no Israeli or Druze account of this stay has been found."}],
   more:["Population: Central Bureau of Statistics, localities file 2023 (via data.gov.il): Daliyat al-Carmel, code 494, 18,141 people (provisional).", "Who asked for the draft: Zeedan (2019), p. 10, sets the ‘covenant of blood’ view (the Druze asked for it: Frisch 2011, Ben-Dor 1973) against the view that it was a state plan imposed on them (Firro 1999, Ghurayzi 1984), and concludes himself that it was a state plan.", "No Haganah or IDF document of 1948 on Daliya has been found yet, and no Arab document of 1948 on the Carmel Druze.", "Ijzim: M. Benvenisti, Sacred Landscape (2000), ch. 5, writes that most of Ijzim's people were expelled or fled toward Jenin, ‘while others found refuge in the nearby Druze village of Daliyat al-Carmel’, and that those sheltering there were first allowed home, then evicted. No villager's account naming Daliya has been found. For Umm al-Zinat no source on a stay in Daliya was found.", "Daliya's own non-Druze residents: no source records them fleeing or being driven out in 1948. The Muslims (51 in 1922) were 8 in 1931 and none in 1945, so they had left the record before the war, for reasons not known. I. Ben-Zvi (IEJ 4, 1954, p. 71) prints the 1949 census for Daliya as 1,461 Druze of 2,593 people; what the other 1,132 were is not stated (refugees sheltering there would fit, but no source says so).", "A ceremony at Daliya on 3 Oct 2017 honoured ‘the 90 Druze fighters who fought in the battles for Israel's independence’ (GPO caption): one side's memory."],
   alt:"The draft: some Druze leaders, such as the Muadi family, asked for it; others, such as Daliya's head Quftan Halabi, called the Druze Knesset members who backed it traitors. Historians still divide on whether it was the community's wish or a state plan. 1948: the Druze side's own tradition and one ʿAyn Hawd refugee's memoir are found; no document of 1948."}
];

const SITES = [
  {id:"village", at:[35.0413, 32.6968], side:"left", phases:[
    {from:1600, to:1831, name:"Dāliya (Druze village)", state:"active", blurb:"One of the Druze villages of the Carmel, founded in the 17th or 18th century. Position: the old core of today's town, by the Druze place of worship (estimate, within about 150 m).", basis:"Van de Velde (1852); Oliphant (1887); Mülinen (1908)."},
    {from:1831, to:1845, name:"Dāliya (one of two villages left)", state:"active", blurb:"Most Carmel Druze villages are emptied; Daliya remains. See the Villages emptied stop.", basis:"SWP (1881); Oliphant (1887); Mülinen (1908)."},
    {from:1845, to:1846, name:"ed-Dāliya (emptied, then resettled)", state:"active", blurb:"All its people leave for the Golan in 1845 and most come back. See the 1845 stop.", basis:"Mülinen (1908), p. 244."},
    {from:1846, to:1917, name:"Dâliet el-Kirmil (Druze village)", state:"active", blurb:"A Druze village of stone and mud houses, 300 to 750 people.", basis:"SWP (1881), p. 281; Guérin (1875), p. 248."},
    {from:1917, to:1948, name:"Dāliyat al-Karmil", state:"active", blurb:"A mainly Druze village: 993 people in 1922, 2,060 in 1945.", basis:"Census 1922; Village Statistics 1945."},
    {from:1948, to:2027, name:"Daliyat al-Carmel", state:"active", blurb:"The largest Druze town in Israel: 18,141 people in 2023.", basis:"CBS 2023."}
  ]},
  {id:"oliphant", at:[35.0408, 32.6974], side:"right", phases:[
    {from:1884, to:1917, name:"Oliphant's house", state:"active", blurb:"The house Laurence Oliphant built in the 1880s on land given by the village sheikh, ‘only divided by a terrace from the little Druse place of worship’. Year approximate.", basis:"Oliphant, Haifa (1887), pp. 162–163; Mülinen (1908), p. 244."},
    ...perPeriod(1917, 2027, {name:"Oliphant House (Druze memorial)", state:"active", blurb:"Now Yad la-Banim, a memorial centre for Druze soldiers.", basis:"General knowledge; to anchor."})
  ]},
  {id:"muhraqa", at:[35.0883, 32.6726], side:"right", phases:[
    ...perPeriod(1868, 2027, {name:"al-Muḥraqa (Carmelite monastery)", state:"active", blurb:"‘The place of burning’, the traditional place of Elijah's sacrifice (1 Kings 18). Guérin (1870) saw a small chapel of recent date built by the Carmelites; the Druze too sacrificed here yearly (SWP). Start date approximate.", known:"consensus", basis:"Guérin (1875), p. 245; SWP Memoirs I (1881), pp. 265, 356."})
  ]}
];

const CITY_NAMES = [
  {from:1600, to:1948, name:"Dāliyat al-Karmil"},
  {from:1948, to:2027, name:"Daliyat al-Carmel"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:1846, to:1948, ring:oval(35.0413, 32.6968, 0.0030, 0.0025)},
  {cls:"sprawl", from:1948, to:2027, ring:oval(35.0480, 32.6900, 0.0100, 0.0090)}
];

const NAMES = [
  {form:"الدالية al-Dāliya", lang:"Arabic", when:"1283", quote:"من بلاد الكرمل وهي: الدالية", rtl:"ar", trans:"of the lands of the Carmel, namely: al-Dāliya", where:"al-Qalqashandī, Ṣubḥ al-aʿshā XIV, the truce of Qalāwūn with the Franks of Acre (3 June 1283); online text, edition not stated.", note:"Likely the same place: the list also names al-Karak and Dawāba, ruins Guérin passed just before Daliya."},
  {form:"دالية الكرمل Dâliet el Kŭrmŭl", lang:"Arabic", when:"1881", quote:"Dâliet el Kŭrmŭl. The hanging vine of Carmel, a village", rtl:"", where:"E. H. Palmer, Survey of Western Palestine: Arabic and English Name Lists (1881), p. 108.", note:"Mülinen (1908), p. 242: ‘ed-dâlie (der Rebstock)’, in full ‘dâliet el-kirmil’, to tell it apart from Dâliet er-Rûḥâ."},
  {form:"דאלית אל-כרמל Daliyat al-Karmel", lang:"Hebrew", when:"Modern", anchor:"The Israeli town's official name (general knowledge)."}
];
const NAME_MORE = ["Dāliya means a vine or a vine trellis; Van de Velde (1854), p. 316, gives ‘Dâliëh (vineyard)’.", "Palmer (p. 108) guessed a link to biblical Idalah; that is his own guess."];
const NAME_ALT = "";

ATLAS.addCity({
  id: "daliyat", name: "Daliyat al-Carmel", title: "Daliyat al-Carmel through time",
  tri: [{t:"דאלית אל-כרמל", lang:"he"}, {t:"دالية الكرمل", lang:"ar"}, {t:"Daliyat al-Carmel"}],
  center: [35.0600, 32.6830], zoom: 13.2, start: 0.2,
  labelAt: [35.0480, 32.7010], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Dāliya · Dāliyat al-Karmil · Daliyat al-Carmel"
});
})();
