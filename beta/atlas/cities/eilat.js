// Eilat / Elath / Aila / Ayla / Umm Rashrash: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// 14 Dec 2026: anchors applied from Grok's report (holylandatlas-research/reports/eilat/). Quotes are as Grok read them in the
// editions named; translations are Grok's unless a translator is named. Never fill quotes in from memory.
// The head of the Gulf: the ancient ports stood on today's Jordanian side (Tell el-Kheleifeh, then Aila/Ayla in Aqaba);
// modern Eilat grew from the Mandate police post of Umm Rashrash, reached by Israeli forces on 10 March 1949.
// Removals and flights, each its own stop (Zev's rule): Judahites driven from Elath (2 Kings 16:6) and the flight of Ayla's
// people in 1116 (Fulcher). Umm Rashrash 1949: the sources split on whether anyone lived there; no primary source records
// civilians or a removal, so no separate stop yet; both sides are quoted on the Eilat card (to discuss with Zev).
(function(){

const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Iron Age", from:-950, to:-735, ruler:"Judah and Edom in turn", tint:"#cba3b3", note:"The Bible places Elath and Ezion-geber, the port of Solomon's ships, on the shore of the Red Sea in the land of Edom, and says King Azariah of Judah rebuilt Elath. The names are usually placed at Tell el-Kheleifeh, at the head of the Gulf, but the mound's pottery begins only in the 8th century BCE, and the identification is debated."},
  {name:"Judahites driven out", from:-735, to:-730, event:true, ruler:"Aram or Edom (the text is read both ways)", tint:"#c9a0a0", note:"The Book of Kings says that in the days of King Ahaz of Judah, Rezin king of Aram took Elath, drove the Judahites out of it, and Edomites settled there. The date, about 735 BCE, is the usual one for Rezin's war with Judah."},
  {name:"Edom", from:-730, to:-550, ruler:"Edom, under Assyria and then Babylon", tint:"#cba3b3", note:"The Book of Kings says Edomites settled at Elath. The fortress at Tell el-Kheleifeh is in use through the 7th and into the 6th century BCE."},
  {name:"Persian and Nabataean", from:-550, to:106, ruler:"The Persian Empire, later the Nabataean kingdom", tint:"#c9b59e", note:"Some occupation goes on at Tell el-Kheleifeh in Persian times. About 30 BCE, by the excavator's dating, the Nabataeans found Aila, a port a little to the south-east; Strabo knows it as a city from which caravans leave for Arabia."},
  {name:"Roman and Byzantine", from:106, to:630, ruler:"Rome (the province of Arabia, later Palaestina Tertia), then the Byzantine Empire", tint:"#c5b1d8", note:"Aila is a Roman port, and by about 400 the base of the Tenth Legion. A bishop of Aila, Peter, is listed at the Council of Nicaea in 325. A mudbrick building of about 300, which its excavator holds to be a church and perhaps the oldest known, was found here."},
  {name:"Early Islamic", from:630, to:1116, ruler:"The caliphates (Rashidun, Umayyad, Abbasid, Fatimid)", tint:"#c9d6a6", note:"By Muslim tradition (Ibn Isḥāq's life of the Prophet, 8th century), Aila's ruler, Yuḥanna ibn Ruʾba, makes a treaty with Muhammad at Tabuk in 630. About 650, by the excavator's dating, a new walled town, Ayla, is built beside the old one."},
  {name:"1116", from:1116, to:1117, exact:true, ruler:"The Kingdom of Jerusalem (Baldwin I)", tint:"#d6c2a0", note:"King Baldwin I of Jerusalem rides to the Red Sea with about 200 knights. The people of the town, hearing he is coming, take to their boats and flee out to sea. The walled town of Ayla is abandoned by this time."},
  {name:"Crusader to Ottoman", from:1117, to:1917, ruler:"The Kingdom of Jerusalem, then Saladin's successors, the Mamluks and the Ottoman Empire", tint:"#cdb8a2", note:"The place lives on as ʿAqabat Ayla, a station for pilgrims from Egypt to Mecca. The Mamluk sultan Qanṣūh al-Ghawrī builds the fort of ʿAqaba there about 1508–1514. The western shore has no town; the Ottoman–Egyptian line of 1906 reaches the Gulf at Ras Taba."},
  {name:"British", from:1917, to:1949, ruler:"The British Mandate (Palestine to the west; Transjordan at Aqaba)", tint:"#d8b4b4", note:"The line between Palestine and Transjordan meets the Gulf ‘two miles west of the town of Akaba’. On the Palestine side the 1946 map marks Umm Rashrash as a police post."},
  {name:"Eilat", from:1949, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"On 10 March 1949 Israeli soldiers of the Negev and Golani brigades reach Umm Rashrash, a day after a small Arab Legion force left it, and raise a hand-drawn ‘ink flag’. Their signal already calls the place Eilat. A civil settlement follows (the statistics bureau counts it from 1951), and it grows into a port and resort city of 56,312 people (2025). Whether anyone lived at Umm Rashrash before is told two ways: see the card."}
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
  {site:"kheleifeh", status:"draft",
   shows:"The book of Kings places Elath on the Red Sea and credits a king of Judah with rebuilding it. It gives no more exact spot.", checked:"28 Dec 2026", state:"The Hebrew compared with 2 Kings 14:22 on Sefaria, 28 Dec 2026.", claim:"The Bible knows Elath as a place on the Red Sea shore that the kings of Judah held and rebuilt. It gives the names, not the site: Tell el-Kheleifeh stands for it on this map.",
   quote:"הוּא בָּנָה אֶת־אֵילַת וַיְשִׁבֶהָ לִיהוּדָה אַחֲרֵי שְׁכַב־הַמֶּלֶךְ עִם־אֲבֹתָיו", rtl:"he",
   trans:"He built Elath, and restored it to Judah, after that the king slept with his fathers.", transNote:"2 Kings 14:22, of King Azariah (Uzziah); Hebrew and English (JPS 1917) from Sefaria",
   role:"later", where:"2 Kings 14:22.",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with 1 Kings 9:26 on Sefaria, 28 Dec 2026.", quote:"וׇאֳנִי עָשָׂה הַמֶּלֶךְ שְׁלֹמֹה בְּעֶצְיוֹן־גֶּבֶר אֲשֶׁר אֶת־אֵלוֹת עַל־שְׂפַת יַם־סוּף בְּאֶרֶץ אֱדוֹם", rtl:"he",
     trans:"And king Solomon made a navy of ships in Ezion-geber, which is beside Eloth, on the shore of the Red Sea, in the land of Edom.",
     role:"tradition", where:"1 Kings 9:26 (JPS 1917, from Sefaria). Also Deuteronomy 2:8 and 1 Kings 22:49."}],
   more:["N. Glueck dug Tell el-Kheleifeh in 1938–40 and held it to be Ezion-geber, later Elath, with a first phase of Solomon's time (BASOR 71, 72, 75, 79, 1938–40; wording not yet read).", "G. D. Pratico re-studied the finds: no 10th-century phase; the pottery runs from the 8th to the 6th century BCE, and the identification is open (BASOR 259, 1985, pp. 1–32, and his 1993 report; wording to check in a proper copy).", "I. Finkelstein, Semitica 56 (2014), pp. 105–136, dates the fort to the Assyrian period (known from the abstract only).", "No freely licensed photo or plan of the mound has been found yet."],
   alt:"Where Ezion-geber and Elath stood is debated: Tell el-Kheleifeh (Glueck), the island of Jazirat Faraʿun off Sinai, or under modern Aqaba. The mound's pottery starts in the 8th century BCE, later than Solomon."},
  {site:"kheleifeh", status:"draft",
   shows:"The writer of Kings tells that a king of Aram drove the Judahites out of Elath in the time of Ahaz.", checked:"28 Dec 2026", state:"The Hebrew compared with 2 Kings 16:6 on Sefaria, 28 Dec 2026.", claim:"The Book of Kings tells of the Judahites being driven out of Elath and others settling in their place.",
   quote:"בָּעֵת הַהִיא הֵשִׁיב רְצִין מֶלֶךְ־אֲרָם אֶת־אֵילַת לַאֲרָם וַיְנַשֵּׁל אֶת־הַיְּהוּדִים מֵאֵילוֹת", rtl:"he",
   trans:"At that time Rezin king of Aram recovered Elath to Aram, and drove the Jews from Elath", transNote:"2 Kings 16:6; Hebrew and English (JPS 1917) from Sefaria. ‘The Jews’ here are the people of Judah",
   role:"later", where:"2 Kings 16:6, in the reign of Ahaz of Judah.",
   more:["Only the Bible tells this; no Aramean or Edomite account is known.", "The date (about 735 BCE) is the usual one for Rezin's war against Judah, not a date in the text."],
   alt:"The verse is read two ways. The written Hebrew has ‘Arameans came to Elath’; the traditional reading has ‘Edomites’, and many emend ‘Aram’ to ‘Edom’ throughout (so the note in JPS 1985), making Edom the one that took Elath."},
  {site:"kheleifeh", status:"draft",
   shows:"Edomites were living at Elath when this line in Kings was written: they are there, it says, ‘unto this day’.", claim:"The Book of Kings says that after the Judahites were driven out, Edomites settled at Elath ‘unto this day’.",
   quote:"(וארמים) [וַאֲדֹמִים] בָּאוּ אֵילַת וַיֵּשְׁבוּ שָׁם עַד הַיּוֹם הַזֶּה", rtl:"he",
   trans:"and the Edomites came to Elath, and dwelt there, unto this day.", transNote:"2 Kings 16:6 (JPS 1917, from Sefaria). Written form ‘Arameans’, read as ‘Edomites’",
   role:"later", where:"2 Kings 16:6.",
   more:["Pratico (1985; wording to check) dates the pottery of Tell el-Kheleifeh from the 8th to the early 6th century BCE.", "Closer evidence to find: Edomite pottery and stamped jar handles from Tell el-Kheleifeh, read as ‘belonging to Qosʿanal, servant of the king’ (Glueck; reading and publication to check). They would show Edomites there in the 7th century BCE, independently of the Book of Kings."],
   alt:""},
  {site:"aila", status:"draft",
   shows:"Strabo knew Aelana as a city at the head of the gulf that is named after it.", claim:"By Strabo's time Aila (Aelana) was a city at the head of the Gulf, the starting point of the caravan road to south Arabia.",
   quote:"ἔστι δʼ ἡ Αἴλανα πόλις ἐν θατέρῳ μυχῷ τοῦ Ἀραβίου κόλπου τῷ κατὰ Γάζαν, τῷ Αἰλανίτῃ καλουμένῳ", rtl:"",
   trans:"Aelana is a city on the other recess of the Arabian Gulf, the recess near Gaza called Aelanites", transNote:"H. L. Jones, Loeb Strabo VII (1930), pp. 311–313",
   where:"Strabo, Geography 16.4.4 (Greek of Meineke's edition). Also 16.2.30: ‘Aela, a city situated near the head of the Arabian Gulf’.",
   more:["S. T. Parker, who excavated it: ‘Given that Aila was founded about 30 BCE…’; ‘the excavations did not reach stratified levels earlier than the late 1st century BCE’ (Polish Archaeology in the Mediterranean 30/2, 2021, p. 662). The founding date is his view.", "Strabo names the city, not its ruler; that it was Nabataean rests on the excavations.", "Ostraca of the 5th–4th centuries BCE were found at Tell el-Kheleifeh (per Pratico 1985; to check), so the Persian-period place was still the mound."],
   alt:""},
  {site:"aila", status:"draft",
   photo:{src:FP+"Roman_church_at_Aqaba.jpg?width=960", find:true, caption:"The mudbrick building of about 300 CE at Aqaba, which its excavator holds to be a church.", credit:"Plánovací kalendář, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Roman_church_at_Aqaba.jpg"},
   shows:"A Roman army list of about 400 stations the Tenth Legion at Aila. A bishop, Peter of Aila, was at the Council of Nicaea in 325.", claim:"Aila was a Roman and Byzantine city: by about 400 the Tenth Legion was based here, and it had a bishop by 325.",
   quote:"Praefectus legionis decimae Fretensis, Ailae.", rtl:"",
   trans:"The prefect of the Tenth Legion Fretensis, at Aila.", transNote:"listed under the command of the Duke of Palestine",
   where:"Notitia dignitatum, Oriens XXXIV.30, ed. O. Seeck (1876), p. 73. The list dates to about 400 CE.",
   also:[{quote:"Petrus Ailensis", rtl:"", trans:"Peter of Aila",
     where:"The lists of bishops at the Council of Nicaea (325): H. Gelzer, H. Hilgenfeld, O. Cuntz, Patrum Nicaenorum nomina (1898), p. 12, no. 38 (other lists, p. 13: ‘Petrus Aili’, ‘Petrus Ahila’)."}],
   more:["The church: S. T. Parker, ‘An Early Church, Perhaps the Oldest in the World, Found at Aqaba’, Near Eastern Archaeology 61/4 (1998), p. 254 (not yet read). J. Shearman, ACOR Newsletter 36.2 (2025), p. 1: Parker concluded ‘that the Aqaba building had been founded as a church in the late 3rd/early 4th century, perhaps before the Diocletianic Persecution of 303’, and ‘the earthquake of May 19, 363, likely destroyed the building’. The identification and date are Parker's; other views not yet looked for."],
   alt:""},
  {site:"ayla", status:"draft",
   photo:{src:FP+"Egyptian_Gate_(35589314586).jpg?width=960", find:true, caption:"The Egyptian Gate of the walled town of Ayla, in today's Aqaba.", credit:"David Stanley, CC BY 2.0, via Wikimedia Commons", href:C+"Egyptian_Gate_(35589314586).jpg"},
   shows:"An early life of the Prophet tells that Ayla's ruler made peace with Muhammad and was given a guarantee of safety. Excavators found the later walled town, and one of its gates still stands.", claim:"Ibn Isḥāq's life of the Prophet (8th century, in Ibn Hishām's edition) tells that in 630 the ruler of Ayla made peace with Muhammad and received a letter of protection for the town's ships and caravans. About 650, by the excavator's dating, a new walled town was built beside the old one.",
   quote:"ولما انتهى رسول الله صلعم الى تبوك اتاه يحنّة بن رؤبة صاحب أيلة فصالح رسول الله صلعم واعطاه الجزية … هذه أمنة من الله ومحمد النبي رسول الله ليحنة بن رؤبة واهل أيلة سفنهم وسيارتهم في البر والبحر", rtl:"ar",
   trans:"When the Messenger of God reached Tabūk, Yuḥanna b. Ruʾba, the lord of Ayla, came to him, made peace with the Messenger of God and paid him the jizya … ‘This is a guarantee of security from God and from Muhammad the Prophet, the Messenger of God, to Yuḥanna b. Ruʾba and the people of Ayla, for their ships and their caravans on land and sea’",
   role:"later", where:"Ibn Hishām, Sīrat Rasūl Allāh, ed. F. Wüstenfeld, vol. I/2 (1858–60), p. 902. The year 630 (AH 9) is the usual date of the Tabūk expedition.",
   also:[{quote:"Thus the city of Ayla was founded ca. 650 and destroyed and abandoned by 1116, a life of about 450 years.", rtl:"",
     where:"D. Whitcomb, Ayla: Art and Industry in the Islamic Port of Aqaba (Oriental Institute, 1994), p. 7: the excavator's dating. On p. 6: the Muslims ‘built a new settlement next to the older Byzantine town’, ‘probably under the caliph ʿUthman ibn ʿAffan about 650’."}],
   more:["Whitcomb (p. 6) calls Yuḥanna ‘the Bishop of the Byzantine town’; Ibn Hishām's Arabic says ṣāḥib Ayla, ‘the lord of Ayla’, which is followed here.", "A. Guillaume's English (The Life of Muhammad, 1955, p. 607) and al-Wāqidī's version of the treaty are still to read."],
   alt:""},
  {site:"ayla", status:"draft",
   shows:"A chaplain of King Baldwin tells how the people of the town took to their little boats when the king's men came.", claim:"In 1116 King Baldwin I reached the Red Sea, and the people of the town fled in their boats.",
   quote:"tunc invenerunt Helim civitatem secus litus eiusdem maris … de qua qui ibi versabantur, audito regis adventu, egressi sunt et intrantes naviculas suas in mare illud pavidi se impegerunt.", rtl:"",
   trans:"Then they found the city of Helim by the shore of that sea … When those who lived there heard of the king's coming, they went out of it, boarded their little boats and in fear threw themselves out onto that sea.",
   where:"Fulcher of Chartres, Historia Hierosolymitana II.56.1–2 (‘Anno MCXVI’), ed. H. Hagenmeyer (1913), pp. 594–595. Fulcher calls the town Helim, after biblical Elim; Hagenmeyer's note identifies it with Aila.",
   more:["Whitcomb (1994), p. 7: Ayla was ‘destroyed and abandoned by 1116’.", "Only the Frankish side is found so far: no Arabic account of 1116, and Albert of Aachen is still to read. What became of those who fled is not told."],
   alt:""},
  {site:"fort", status:"draft",
   photo:{src:FP+"Inscriptions_at_Aqaba_Fort.jpg?width=960", find:true, caption:"The inscription band at the gate of the fort of Aqaba, naming Sultan Qanṣūh al-Ghawrī.", credit:"Jeanhousen, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Inscriptions_at_Aqaba_Fort.jpg"},
   shows:"The fort at Aqaba names the sultan who had it built, and a Cairo chronicler records him sending the builder. An agreement of 1906 drew the border beside it.", claim:"The Mamluk sultan Qanṣūh al-Ghawrī built a fortified khan at ʿAqabat Ayla for the pilgrims to Mecca, about 1508–1514. In 1906 the line between Ottoman lands and Egypt was drawn from Ras Taba, west of the Gulf's head.",
   quote:"وفي ذلك اليوم رسم السلطان لخاير بك المعمار بأن يتوجه إلى عقبة أيلة ويأخذ معه جماعة من البنّائين والمهندسين، وقد شرع السلطان في بناء خان بالعقبة والبروج وفساقي برسم ملاقاة الحجاج", rtl:"ar",
   trans:"On that day the Sultan ordered Khāyir Bak the builder to go to ʿAqabat Ayla and take with him a team of masons and engineers. The Sultan had begun building a khan at al-ʿAqaba, with towers and cisterns, for receiving the pilgrims",
   where:"Ibn Iyās, Badāʾiʿ al-zuhūr IV, ed. M. Muṣṭafā (Cairo 1960), p. 133, under Rabīʿ II 914 (July–Aug 1508). Read in an online copy of the edition; to check.",
   also:[{quote:"This blessed and auspicious fort was constructed by the order of our lord the ruling Sultan al-Malik al-Ashraf abu al-Nasr Qansuh al-Ghuri … This blessed fort was the work of the Amir Khayr Bey al-Ala'i, the builder", rtl:"",
     where:"The fort's gate inscription, in the English of A. Naghawy, Museum With No Frontiers, Discover Islamic Art, ‘Aqaba Fort’. The Arabic edition (M. Sharon, Corpus Inscriptionum Arabicarum Palaestinae I, 1997, pp. 100–101) is still to read."},
    {quote:"The administrative separating line, as shown on map attached to this Agreement, begins at the point of Ras Taba on the western shore of the Gulf of Akaba and follows along the eastern ridge overlooking Wadi Taba to the top of Jebel Fort…", rtl:"",
     where:"Agreement of 1 October 1906 between Egypt and the Ottoman Empire, Art. 1, in the English translation of the time, as printed in the Egypt–Israel Taba award, 29 Sept. 1988, RIAA XX, p. 19, para. 46. The Turkish text is still to read."}],
   more:["The inscription's date is unclear: AH 910 or 920 (1504 or 1514) by Naghawy's reading; about 914/1508 by Sharon, following Ibn Iyās.", "Saladin's taking of Ayla from the Franks (usually dated 1170) is not yet anchored."],
   alt:""},
  {site:"eilat", status:"draft",
   photo:{src:FP+"Umm-rash-rash1.jpg?width=960", find:true, caption:"The police post of Umm Rashrash as kept today in Eilat.", credit:"Ladyredsea, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Umm-rash-rash1.jpg"},
   shows:"Britain's memorandum of 1922 starts the line between Palestine and Transjordan two miles west of Aqaba. A map of 1946 marks a police post, Umm Rashrash, on the Palestine side.", claim:"Under the Mandate the border between Palestine and Transjordan met the Gulf just west of Aqaba, and the Palestine side had a police post called Umm Rashrash.",
   quote:"…the territory known as Trans-Jordan, which comprises all territory lying to the east of a line drawn from a point two miles west of the town of Akaba on the Gulf of that name up the centre of the Wady Araba, Dead Sea and River Jordan", rtl:"",
   where:"Memorandum by the British representative, 16 Sept. 1922, in League of Nations, Mandate for Palestine (C.529.M.314.1922.VI), p. 10.",
   also:[{quote:"Umm Rashrash — P", rtl:"",
     where:"Survey of Palestine, 1:250,000, Sheet 3 (1946): the name with the letter P at the head of the Gulf; the legend reads ‘Police post … P’. No village symbol is drawn there."}],
   more:["Village Statistics 1945 has no entry for Umm Rashrash in the Beersheba sub-district; but it counts the Bedouin by tribe, not by place, so its silence does not show that no one lived there."],
   alt:""},
  {site:"eilat", status:"draft", contested:true,
   photo:{src:FP+"Raising_the_Ink_Flag_at_Umm_Rashrash_(Eilat).jpg?width=960", find:true, caption:"10 March 1949: a soldier climbs the pole at Umm Rashrash to raise the hand-drawn ‘ink flag’.", credit:"Micha Perry / Israel GPO, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Raising_the_Ink_Flag_at_Umm_Rashrash_(Eilat).jpg"},
   shows:"The soldiers' signal of 10 March 1949 presents the Gulf of Eilat to the State of Israel, and the UN confirms the date. Zochrot lists Umm al-Rashrash as a Palestinian village of fifty people.", claim:"Israeli forces reached Umm Rashrash on 10 March 1949 and named it Eilat the same day. Whether a village stood there, and was emptied, is told two ways.",
   quote:`ליום ההגנה לי"א באדר / מגישות חטיבת הנגב פלמ"ח וחטיבת גולני / את מפרץ אילת למדינת ישראל. / אילת (אום רשרש) ט' באדר תש"ט`, rtl:"he",
   trans:"For Defence Day, 11 Adar, the Negev Brigade (Palmach) and the Golani Brigade present the Gulf of Eilat to the State of Israel. Eilat (Umm Rashrash), 9 Adar 5709 [10 March 1949].",
   where:"IDF signal form no. 824, addressed to the Government of Israel, filed 10 March 1949 at 16:00 (image on Wikimedia Commons; its first word is illegible).",
   also:[{quote:"A small Arab Legion force which had had entered Umm Reshresh on 3 March had left on 9 March and Israeli forces arrived there the following day.", rtl:"",
     where:"Report of the UN Acting Mediator, Ralph Bunche, to the Security Council, 23 March 1949 (S/1295), para. 6. It mentions no civilians at Umm Rashrash."},
    {quote:"Population 1948: 50 | Occupation date: 10/03/1949 | Occupying unit: Palmach Negev Brigade and Golani Brigade", rtl:"",
     where:"Zochrot, ‘Umm al-Rashrash’, which lists it as a Palestinian village. Palestine Open Maps likewise: ‘Depopulated 10 Mar 1949’, ‘Population 1945: 50’. Neither gives its source."}],
   more:["Transjordan told the UN on 11 March 1949 that ‘Israeli forces [are] attacking Arab Legion positions with tanks and armored cars’ in the Wadi Araba; Israel gave ‘emphatic assurance that there have been no clashes’; Bunche had ‘no reports from observers which verify that there has been any fighting in this area’ (S/1285).", "Founding: the Central Bureau of Statistics gives Eilat's year of founding as 1951; the Survey of Israel map of May 1951 already shows ‘Eilat’ as a settlement. Its declaration as a city (said to be 1959) is still to find.", "Population: CBS localities file 2025: 56,312.", "S. Abu Sitta's Atlas of Palestine and any Arab Legion account of March 1949 are still to read."],
   alt:"Mandate and UN records show a police post and soldiers at Umm Rashrash, and no civilians. Palestinian lists (Zochrot, Palestine Open Maps) count it as a village of 50 people depopulated on 10 March 1949, without naming a source. The Mandate counted Bedouin by tribe, not by place, so its records cannot settle it."}
];

const SITES = [
  {id:"kheleifeh", at:[34.9803, 29.5472], side:"left", phases:[
    ...perPeriod(-950, -550, {name:"Tell el-Kheleifeh — Elath? Ezion-geber?", state:"active", blurb:"A fortress and caravan station, usually taken as the Bible's Elath or Ezion-geber. Its pottery runs from the 8th to the 6th century BCE.", known:"consensus", basis:"Excavations of N. Glueck (1938–40), re-dated by G. Pratico (1985, 1993; to check)."}),
    {from:-550, to:-300, name:"Tell el-Kheleifeh (Persian period)", state:"active", blurb:"Some occupation goes on; ostraca of the 5th–4th centuries BCE. End date approximate.", known:"consensus", basis:"Pratico (1985; to check)."},
    ...perPeriod(-300, 2027, {name:"Tell el-Kheleifeh (ruin)", state:"ruin", blurb:"The low mound on today's Jordan–Israel border.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"aila", at:[34.9991, 29.5337], side:"right", phases:[
    {from:-30, to:106, name:"Aila (Nabataean port)", state:"active", blurb:"The Nabataeans' Red Sea port, founded about 30 BCE by the excavator's dating. Position: the excavated Roman-period quarter.", basis:"Strabo 16.4.4; Parker (2021), p. 662."},
    {from:106, to:630, name:"Aila (Roman and Byzantine port)", state:"active", blurb:"A legionary base and a bishop's seat, with a very early church.", basis:"Notitia dignitatum Or. XXXIV.30; Nicaea lists (325)."},
    {from:630, to:650, name:"Aila", state:"active", blurb:"The town whose ruler made the treaty of 630.", basis:"Ibn Hishām, p. 902."},
    ...perPeriod(650, 2027, {name:"Aila (older town, ruin)", state:"ruin", blurb:"The older town beside which Ayla was built; excavated in today's Aqaba.", known:"consensus", basis:"Whitcomb (1994), p. 6; the Roman Aqaba Project (Parker)."})
  ]},
  {id:"ayla", at:[34.9999, 29.5306], side:"right", phases:[
    {from:650, to:1116, name:"Ayla (walled town)", state:"active", blurb:"A walled town founded about 650 beside the old one.", basis:"Whitcomb (1994), pp. 6–7."},
    {from:1116, to:1117, exactFrom:true, exactTo:true, name:"Ayla (people flee)", state:"active", blurb:"The townspeople flee by boat before Baldwin I. See the 1116 stop.", basis:"Fulcher of Chartres II.56."},
    ...perPeriod(1117, 2027, {name:"Ayla (ruin)", state:"ruin", blurb:"The walled town, abandoned by 1116; excavated from 1986 on the shore of Aqaba.", known:"consensus", basis:"Whitcomb (1994), p. 7."})
  ]},
  {id:"fort", at:[35.0021, 29.5215], side:"right", phases:[
    {from:1117, to:1508, name:"ʿAqabat Ayla", state:"active", blurb:"A station on the pilgrim road from Egypt to Mecca. Position: where the fort was later built.", known:"consensus", basis:"To anchor."},
    {from:1508, to:1917, name:"ʿAqaba (Mamluk fort)", state:"active", blurb:"The fortified khan built for Sultan Qanṣūh al-Ghawrī about 1508–1514, and the town around it.", basis:"Ibn Iyās IV p. 133; the gate inscription."},
    ...perPeriod(1917, 2027, {name:"ʿAqaba", state:"active", blurb:"The fort and town of Aqaba; Jordan's port today.", basis:"General knowledge."})
  ]},
  {id:"eilat", at:[34.9533, 29.5491], side:"left", phases:[
    {from:1917, to:1949, name:"Umm Rashrash (police post)", state:"active", blurb:"A Mandate police post at the border. Whether Bedouin also lived here is told two ways (see the Eilat card). Position: the preserved building by the Ink Flag monument.", basis:"Survey of Palestine 1:250,000, Sheet 3 (1946)."},
    {from:1949, to:2027, exactFrom:true, name:"Eilat", state:"active", blurb:"The Israeli port and resort city, begun where Umm Rashrash stood: 56,312 people in 2025.", basis:"The signal of 10 March 1949; CBS 2025."}
  ]}
];

const CITY_NAMES = [
  {from:-950, to:-550, name:"Elath? · Ezion-geber?"},
  {from:-550, to:630, name:"Aila"},
  {from:630, to:1117, name:"Ayla"},
  {from:1117, to:1949, name:"ʿAqaba · Umm Rashrash"},
  {from:1949, to:2027, name:"Eilat · ʿAqaba"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:650,  to:1116, ring:oval(34.9999, 29.5306, 0.0015, 0.0012)},
  {cls:"sprawl", from:1960, to:2027, ring:oval(34.9450, 29.5600, 0.0180, 0.0200)}
];

const NAMES = [
  {form:"אֵילַת · אֵלוֹת Elath, Eloth", lang:"Hebrew (Bible)", when:"Biblical", quote:"בְּעֶצְיוֹן־גֶּבֶר אֲשֶׁר אֶת־אֵלוֹת", rtl:"he", trans:"in Ezion-geber, which is beside Eloth", where:"1 Kings 9:26; ‘אֵילַת’ in 2 Kings 14:22 (JPS 1917, from Sefaria)."},
  {form:"Αἴλανα Aelana · Aila", lang:"Greek and Latin", when:"1st c. BCE to Byzantine", quote:"ἡ Αἴλανα πόλις", rtl:"", trans:"the city Aelana", where:"Strabo 16.4.4. Latin ‘Ailae’ in the Notitia dignitatum (Or. XXXIV.30); ‘Petrus Ailensis’ at Nicaea (325)."},
  {form:"أيلة Ayla", lang:"Arabic", when:"From the 7th c.", quote:"صاحب أيلة", rtl:"ar", trans:"the lord of Ayla", where:"Ibn Hishām, ed. Wüstenfeld, p. 902. Later ‘عقبة أيلة’ ʿAqabat Ayla, ‘the pass of Ayla’ (Ibn Iyās IV p. 133), shortened to ʿAqaba."},
  {form:"Helim", lang:"Latin (Frankish)", when:"1116", quote:"Helim civitatem secus litus eiusdem maris", rtl:"", trans:"the city of Helim by the shore of that sea", where:"Fulcher of Chartres II.56, ed. Hagenmeyer p. 594: he took it for the Elim of the Exodus."},
  {form:"أم الرشراش Umm Rashrash", lang:"Arabic", when:"Mandate", anchor:"‘Umm Rashrash’ on the Survey of Palestine 1:250,000 map, Sheet 3 (1946); ‘Umm Reshresh’ in UN report S/1295 (1949)."},
  {form:"אילת Eilat", lang:"Hebrew", when:"From 10 March 1949", quote:"אילת (אום רשרש)", rtl:"he", trans:"Eilat (Umm Rashrash)", where:"The brigades' signal of 10 March 1949, which also speaks of ‘מפרץ אילת’, the Gulf of Eilat.", note:"The naming committees of 1949–50 are said to have weighed ‘New Eilat’ and ‘Ezion-geber’ and kept Eilat (protocols not yet read)."}
];
const NAME_MORE = ["Aqaba, across the border, carries on the old port; its name means ‘the pass’ (ʿAqabat Ayla)."];
const NAME_ALT = "Where biblical Ezion-geber and Elath stood is debated: Tell el-Kheleifeh (Glueck), the island of Jazirat Faraʿun off Sinai, or under modern Aqaba.";

ATLAS.addCity({
  id: "eilat", name: "Eilat", title: "Eilat and Aila through time",
  tri: [{t:"אילת", lang:"he"}, {t:"أم الرشراش · أيلة", lang:"ar"}, {t:"Eilat · Elath · Aila"}],
  center: [34.9750, 29.5500], zoom: 12.4, start: 0.2,
  labelAt: [34.9600, 29.5750], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Elath · Aila · Ayla · Helim · ʿAqaba · Umm Rashrash · Eilat"
});
})();
