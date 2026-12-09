// Jerusalem: city data for the shared beta atlas map. Started 9 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the city existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" have not been seen in the original edition yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
// Strictly neutral: for the modern periods and the holy places, each side's position is given with who holds it.
// The city starts on the south-eastern ridge (the "City of David") above the Gihon spring, spreads to the Temple Mount and the western hill,
// and from Roman Aelia Capitolina on is roughly today's walled Old City; modern Jerusalem grows outside the walls from the 1860s.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Middle Bronze",   from:-2000, to:-1550, ruler:"Canaanite city-states", tint:"#d9b38c", note:"A Canaanite town on the south-eastern ridge above the Gihon spring. Egyptian curse texts name a place read as Rušalimum."},
  {name:"Late Bronze",     from:-1550, to:-1150, ruler:"Canaanite city-states under Egypt", tint:"#e2b684", note:"Urusalim, seat of Abdi-Heba, a ruler loyal to Pharaoh, whose letters survive among the Amarna tablets."},
  {name:"Iron Age",        from:-1150, to:-586,  ruler:"Kingdom of Judah (Jerusalem its capital), then Babylon", tint:"#cba3b3", note:"The capital of Judah, with the Temple of YHWH on the hill to the north. It spreads to the western hill in the late 8th century and withstands Sennacherib in 701 BCE; the Babylonians destroy it in 586 BCE."},
  {name:"Babylonian–Persian", from:-586, to:-332, ruler:"Babylon, then the Persian Empire (province of Yehud)", tint:"#b9c79c", note:"After the destruction, returnees rebuild the Temple and, under Nehemiah, the walls. Jerusalem is the centre of the small Persian province of Yehud."},
  {name:"Hellenistic",     from:-332,  to:-63,   ruler:"Ptolemies, Seleucids, then the Hasmoneans", tint:"#a7c4d2", note:"A temple city under Greek kings. The Maccabean revolt retakes the Temple in 164 BCE; Jerusalem becomes the capital of the Hasmonean kingdom."},
  {name:"Roman",           from:-63,   to:324,   ruler:"Rome (Herod and his heirs, then governors)", tint:"#d8a898", note:"Herod rebuilds the Temple on a vast platform. Rome destroys the city and the Temple in 70 CE; after 135 it is refounded as the Roman colony Aelia Capitolina."},
  {name:"Byzantine",       from:324,   to:637,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"A Christian holy city: Constantine builds the Church of the Holy Sepulchre. The Persians hold it in 614–629."},
  {name:"Early Islamic",   from:637,   to:1099,  ruler:"The caliphates", tint:"#a6cdb0", note:"Bayt al-Maqdis or Īliyāʾ, taken by the Muslim armies in the 630s. The Dome of the Rock is built on the old Temple platform in 691/2."},
  {name:"Crusader",        from:1099,  to:1187,  ruler:"Kingdom of Jerusalem (its capital)", tint:"#e5c686", note:"Taken by the First Crusade in July 1099, the capital of the Latin kingdom. The Dome of the Rock becomes the Templum Domini."},
  {name:"Ayyubid–Mamluk",  from:1187,  to:1516,  ruler:"Ayyubids (with a crusader interval, 1229–1244), then the Mamluk Sultanate", tint:"#cdb8a2", note:"Saladin retakes the city in October 1187. Under the Mamluks it is a city of religious schools and pilgrims, without walls."},
  {name:"Ottoman",         from:1516,  to:1917,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"Süleyman the Magnificent rebuilds the walls (1537–1541) that still stand. From the 1860s new neighbourhoods grow outside them."},
  {name:"British",         from:1917,  to:1948,  ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The city surrenders to the British in December 1917; it is the capital of Mandate Palestine."},
  {name:"Divided city",    from:1948,  to:1967,  ruler:"West: Israel; East and the Old City: Jordan (both contested)", tint:"#d4c9a8", note:"The 1948 war divides the city: the west is held by Israel, which makes it its capital; the east, with the Old City, is held by Jordan. The UN plan of 1947 had proposed an international city."},
  {name:"Since 1967",      from:1967,  to:2026,  ruler:"Israel (contested)", tint:"#b4c6e0", note:"Israel takes East Jerusalem in June 1967 and applies its law there. Israel holds the whole city as its capital; Palestinians claim East Jerusalem as the capital of a Palestinian state; most states do not recognize the annexation. The terms are contested."}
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
  {site:"cod", status:"draft",
   photo:{src:FP+"Execration_Figurine_-_E.7465.jpg?width=960", caption:"An Egyptian execration figurine, Royal Museums of Art and History, Brussels (E.7465). Figurines like this carry curses on foreign rulers and places; whether this one names Jerusalem is still to check.", credit:"U0045269, CC BY-SA 4.0", href:C+"Execration_Figurine_-_E.7465.jpg"},
   claim:"In the Middle Bronze Age Jerusalem was a walled Canaanite town on the south-eastern ridge above the Gihon spring. Egyptian execration texts of the 19th–18th centuries BCE curse a place usually read as Rušalimum, Jerusalem.",
   where:"Execration texts: the Berlin bowls (K. Sethe, Die Ächtung feindlicher Fürsten, 1926, e 27–28) and the Brussels figurines (G. Posener, Princes et pays d'Asie et de Nubie, 1940, E 45). Egyptian spelling and pages to check: no quote is given until the edition is seen.",
   more:["Excavated: a Middle Bronze city wall on the eastern slope of the ridge (K. Kenyon; Y. Shiloh), and massive works around the Gihon spring that R. Reich and E. Shukron dated to the Middle Bronze Age (to cite with pages).", "Radiocarbon dates published in 2024 (J. Regev et al.) place part of the spring fortification (the ‘Spring Tower’) in the late 9th century BCE instead; the debate is open (who says what, to cite)."],
   alt:"The reading of the Egyptian name as Jerusalem is widely accepted (Sethe, Posener; to quote); the Middle Bronze date of the spring fortifications is now debated (Reich and Shukron vs Regev et al. 2024)."},
  {site:"cod", status:"draft",
   claim:"In the Late Bronze Age Urusalim (Jerusalem) was the seat of Abdi-Heba, a local ruler loyal to Egypt, whose letters to Pharaoh survive among the Amarna tablets (c. 1350 BCE). In this one he complains that his neighbours have taken Rubutu and now threaten Jerusalem.",
   quote:"a-mur {m}mil-ki-lim u₃ {m}ta-gi / ip-šu ša e-pu-šu an-ni-wa / e-nu-ma la-qi₂-ši iri ru-bu-ta₂{ki} / u₃ i-na-an-na iri u₂-ru-sa-lim{ki}",
   trans:"Consider Milkilu and Tagi: the deed that they have done is this: after taking the town of Rubutu, now (they are after) the town of Urusalim (Jerusalem)", transNote:"literal translation; Moran's English (The Amarna Letters, 1992, p. 332) to check",
   where:"Amarna letter EA 289 (Abdi-Heba of Jerusalem to Pharaoh), obverse lines 11–14. Transliteration as on CDLI (P271091). Clay tablet found at el-Amarna, Egypt; Vorderasiatisches Museum, Berlin, VAT 1645 + VAT 2709. The same tablet anchors Shechem on the Nablus map.",
   more:["Abdi-Heba's letters are EA 285–290; Urusalim is named in several of them (line numbers to list).", "Late Bronze remains on the ridge are scant; how large Jerusalem was is debated (N. Na'aman vs I. Finkelstein; to cite)."],
   alt:"That the letters show a real city-state of some size is accepted; how much of the town has been found is debated. The Bible's name for the pre-Israelite city is Jebus (Judges 19:10)."},
  {site:"cod", status:"draft",
   photo:{src:FP+"Siloam_Inscription_from_Hezekiahs_Tunnel_Istanbul_Archaeology_Museums.jpg?width=960", caption:"The Siloam inscription, from the water tunnel cut under the City of David from the Gihon spring to the Pool of Siloam, late 8th century BCE. Istanbul Archaeology Museums.", credit:"Yong Woo Park, CC0", href:C+"Siloam_Inscription_from_Hezekiahs_Tunnel_Istanbul_Archaeology_Museums.jpg"},
   claim:"In the Iron Age Jerusalem was the capital of the kingdom of Judah. In 701 BCE the Assyrian king Sennacherib, after taking the other towns of Judah, shut up King Hezekiah ‘inside Jerusalem, his royal city’ but did not take it. The Babylonians destroyed the city in 586 BCE.",
   quote:"šá-a-šú GIM MUŠEN qu-up-pi qé-reb URU.ur-sa-li-im-mu URU LUGAL-ti-šú e-sír-šú",
   trans:"As for him (Hezekiah), I confined him inside the city Jerusalem, his royal city, like a bird in a cage.", transNote:"English of RINAP 3 (A. K. Grayson and J. Novotny, 2012), via Oracc; transliteration to check against the edition",
   where:"Sennacherib's annals, the Chicago (Oriental Institute) prism, column iii, lines 27–29 = RINAP 3, Sennacherib 22 (Oracc Q003496). The Taylor prism (British Museum) has the same text.",
   also:[{where:"The Siloam inscription (photo above), found in 1880 in the tunnel that brings the Gihon water inside the city; it tells how the two teams of tunnellers met. It does not name the king or the city; the tunnel is usually linked with Hezekiah (2 Kings 20:20). Istanbul Archaeology Museums. Hebrew text: on Hebrew Wikisource (to quote with an edition).", what:"The Siloam inscription"}],
   more:["The Babylonian destruction: 2 Kings 25:9: ‘וַיִּשְׂרֹף אֶת־בֵּית־יְהֹוָה וְאֶת־בֵּית הַמֶּלֶךְ וְאֵת כׇּל־בָּתֵּי יְרוּשָׁלַ͏ִם’, ‘And he burnt the house of the LORD, and the king's house; and all the houses of Jerusalem’ (Sefaria; JPS 1917). The Babylonian Chronicle (ABC 5, rev. 11–13) records the first capture, in 597 BCE (text to quote).", "Excavated: the ‘Broad Wall’ on the western hill (N. Avigad), late 8th century; the burnt houses of the City of David and the bullae of Judahite officials in the destruction layer of 586 (Y. Shiloh; to cite)."],
   alt:"The size and status of Jerusalem in the 10th century BCE (the time of David and Solomon in the Bible) is one of the most debated questions in the archaeology of the region (E. Mazar; I. Finkelstein; A. Mazar; who says what, to cite). From the 8th century on it is a large royal city."},
  {site:"cod", status:"draft",
   photo:{src:FP+"Yehud-falcon-coin.jpg?width=960", caption:"Drawing of a small silver coin of the province of Yehud, with the letters YHD and a falcon, 4th century BCE.", credit:"Y-barton, CC BY-SA 4.0", href:C+"Yehud-falcon-coin.jpg"},
   claim:"After the Babylonian destruction and the Persian conquest (539 BCE), exiles returned and rebuilt the Temple; Jerusalem was the centre of the small Persian province of Yehud (Judah), which struck its own small silver coins with its name.",
   quote:"אַתֶּם רֹאִים הָרָעָה אֲשֶׁר אֲנַחְנוּ בָהּ אֲשֶׁר יְרוּשָׁלַ͏ִם חֲרֵבָה וּשְׁעָרֶיהָ נִצְּתוּ בָאֵשׁ לְכוּ וְנִבְנֶה אֶת־חוֹמַת יְרוּשָׁלַ͏ִם וְלֹא־נִהְיֶה עוֹד חֶרְפָּה",
   rtl:"he", trans:"Ye see the evil case that we are in, how Jerusalem lieth waste, and the gates thereof are burned with fire; come and let us build up the wall of Jerusalem, that we be no more a reproach.", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917",
   where:"Nehemiah 2:17 (Nehemiah's memoir, mid-5th century BCE). The coin drawing: a Yehud coin of the type with ‘YHD’ (Mildenberg; Meshorer; catalogue number to cite).",
   more:["An Aramaic letter from Elephantine, Egypt (407 BCE), mentions writing to ‘Yehoḥanan the high priest and his colleagues the priests who are in Jerusalem’ (TAD A4.7 = Cowley 30, line 18; Aramaic to quote).", "The Persian-period town was small and limited to the City of David ridge (to cite)."],
   alt:"Whether Nehemiah's wall followed the Iron Age line or a smaller line is debated (to cite). The Bible tells the return in Ezra–Nehemiah; outside sources are few."},
  {site:"mount", status:"draft",
   claim:"In the Hellenistic period Jerusalem was a temple city under the Ptolemies and Seleucids. After Antiochus IV desecrated the Temple, Judas Maccabeus and his brothers retook it and rededicated it on 25 Kislev of the year 148 of the Seleucid era (December 164 BCE). Jerusalem became the capital of the Hasmonean kingdom.",
   quote:"καὶ συνήχθη ἡ παρεμβολὴ πᾶσα καὶ ἀνέβησαν εἰς ὄρος Σιων … καὶ ὤρθρισαν τὸ πρωῒ τῇ πέμπτῃ καὶ εἰκάδι τοῦ μηνὸς τοῦ ἐνάτου [οὗτος ὁ μὴν Χασελευ] τοῦ ὀγδόου καὶ τεσσαρακοστοῦ καὶ ἑκατοστοῦ ἔτους καὶ ἀνήνεγκαν θυσίαν κατὰ τὸν νόμον ἐπὶ τὸ θυσιαστήριον τῶν ὁλοκαυτωμάτων τὸ καινόν",
   trans:"And all the army assembled and went up to Mount Zion … And they rose early in the morning on the twenty-fifth day of the ninth month (that is, the month of Chislev), in the one hundred and forty-eighth year, and offered sacrifice according to the law on the new altar of burnt offering", transNote:"literal translation",
   where:"1 Maccabees 4:37 and 4:52–53 (written c. 100 BCE). Greek: Septuagint, ed. A. Rahlfs (via Wikisource). ‘Mount Zion’ here is the Temple hill.",
   more:["The Seleucid garrison (the Akra) held out in Jerusalem until Simon took it in 141 BCE (1 Macc 13:49–51; to quote). Where the Akra stood is debated; in 2015 a fortification in the City of David was proposed as part of it (D. Ben-Ami and Y. Tchekhanovets; to cite).", "Hanukkah commemorates the rededication."],
   alt:"1 Maccabees is a Hasmonean court history; 2 Maccabees tells the same events from another angle (to compare)."},
  {site:"mount", status:"draft",
   photo:{src:FP+"Temple_Warning_Inscription_from_Jerusalem_Istanbul_Archaeology_Museums.jpg?width=960", caption:"The Temple warning inscription, in Greek, from Herod's Temple: foreigners may not pass the barrier into the inner courts. Istanbul Archaeology Museums.", credit:"Yong Woo Park, CC0", href:C+"Temple_Warning_Inscription_from_Jerusalem_Istanbul_Archaeology_Museums.jpg"},
   claim:"Under Rome, Herod rebuilt the Temple on a vastly enlarged platform (today's Temple Mount / al-Haram al-Sharif). In the Jewish revolt the Romans took and destroyed the city and the Temple in 70 CE; after the Bar Kokhba revolt Hadrian refounded it as the Roman colony Aelia Capitolina.",
   quote:"Ἑάλω μὲν οὕτως Ἱεροσόλυμα ἔτει δευτέρῳ τῆς Οὐεσπασιανοῦ ἡγεμονίας Γορπιαίου μηνὸς ὀγδόῃ, ἁλοῦσα δὲ καὶ πρότερον πεντάκις τοῦτο δεύτερον ἠρημώθη",
   trans:"And thus was Jerusalem taken, in the second year of the reign of Vespasian, on the eighth day of the month Gorpieus [Elul]. It had been taken five times before, though this was the second time of its desolation", transNote:"English of W. Whiston (1737), via Perseus (ending to check)",
   where:"Josephus, Jewish War 6.435 (written in the 70s CE), on the fall of the city in 70 CE. Greek: ed. B. Niese (via Perseus). The warning inscription (photo): found in 1871 by C. Clermont-Ganneau; Istanbul Archaeology Museums (Greek text to quote, OGIS 598).",
   more:["Aelia Capitolina: city coins with the colony's name, COL AEL CAP (photo to add: BnF btv1b8498202j, public domain; legend to check).", "Cassius Dio 69.12 on Hadrian's foundation and the revolt (Greek to quote)."],
   alt:"Josephus is a Jewish writer in Roman service. That Hadrian's foundation of Aelia caused the Bar Kokhba revolt (Cassius Dio) or followed it (Eusebius) is debated (who says what, to cite)."},
  {site:"sepulchre", status:"draft",
   photo:{src:FP+"Madaba_map_Jerusalem_1377.jpg?width=960", caption:"Jerusalem on the Madaba Map, the mosaic map of the Holy Land in St George's Church, Madaba (mid-6th century): the walled city with its colonnaded streets and, at its centre, the Church of the Holy Sepulchre.", credit:"Dosseman, CC BY-SA 4.0", href:C+"Madaba_map_Jerusalem_1377.jpg"},
   claim:"In the Byzantine period Jerusalem was a Christian holy city. Constantine built the Church of the Holy Sepulchre (dedicated 335). The 6th-century Madaba Map shows the walled city with its main colonnaded street, the church at its centre.",
   where:"Madaba Map, St George's Church, Madaba, Jordan, in place. Floor mosaic, mid-6th century. Its Greek label calls it the holy city of Jerusalem (exact Greek to transcribe from H. Donner, The Mosaic Map of Madaba, 1992).",
   more:["The Bordeaux Pilgrim (333) saw the basilica being built ‘by order of Constantine’ (Latin to quote, Geyer CSEL 39).", "Eusebius, Life of Constantine 3.25–40, on the building of the church (Greek to quote).", "The Persian conquest of 614 and Heraclius' return in 629/630 (Antiochus Strategos; to cite)."],
   alt:"Jews were barred from living in Jerusalem for much of the Roman and Byzantine periods (sources and their limits, to cite)."},
  {site:"mount", status:"draft",
   photo:{src:FP+"Jerusalem._Mosqu%C3%A9e_d'Omar_LCCN2003653104.jpg?width=960", caption:"The Dome of the Rock (‘Mosque of Omar’). Photochrom print, c. 1890–1900.", credit:"Library of Congress (LCCN 2003653104), public domain", href:C+"Jerusalem._Mosquée_d'Omar_LCCN2003653104.jpg"},
   claim:"Muslim armies took Jerusalem in the 630s. On the old Temple platform the Umayyad caliph ʿAbd al-Malik built the Dome of the Rock, dated by its own inscription to the year 72 AH (691/2 CE), and al-Aqsa mosque beside it. In 985 the Jerusalem-born geographer al-Muqaddasī praised his city.",
   quote:"ليس في مدائن الكور أكبر منها … بنيانهم حجر لا ترى أحسن منه ولا أتقن من بنائها ولا أعف من أهلها ولا أطيب من العيش بها ولا أنظف من أسواقها ولا أكبر من مسجدها ولا أكثر من مشاهدها", rtl:"ar",
   trans:"Among the provincial towns none is larger … Their building is of stone: you will not see better or finer building, nor people more virtuous, nor life more pleasant, nor markets cleaner, nor a mosque larger, nor more holy places", transNote:"literal translation",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE), on Bayt al-Maqdis. Arabic as on Arabic Wikisource; to check against M. J. de Goeje, BGA III (1877), pp. 165–166 (pages to check). The Dome of the Rock's mosaic inscription with the date 72 AH: Arabic to transcribe (M. van Berchem, CIA, Jérusalem, Haram, no. 215; to check).",
   more:["The conquest: the ‘Covenant of ʿUmar’ with the people of Īliyāʾ is known only from later sources (al-Ṭabarī, 10th century); its authenticity is debated (to cite).", "The earthquake of 1033 and the Fatimid rebuilding of the walls (to cite)."],
   alt:"For Muslims the Haram al-Sharif is the place of the Prophet's night journey (Qur'an 17:1) and al-Aqsa is the third holiest mosque. For Jews it is the Temple Mount, the site of the First and Second Temples. Both are stated here as each tradition's view."},
  {site:"city", status:"draft",
   claim:"The First Crusade took Jerusalem in July 1099 and massacred much of its Muslim and Jewish population; it was the capital of the Latin Kingdom of Jerusalem until 1187. About 1170 a Jewish traveller found a small fortified city with three walls, many peoples, and some 200 Jews living below the Tower of David.",
   quote:"ומשם שלש פרסאות לירושלם היא עיר קטנה ובצורה תחת שלש חומות ואנשים בה הרבה. וקוראים להם הישמעאלים יעקוביין וארמים ויוונים וגורגרים ופרנקוש ומכל לשונות הגוים … והם כמו מאתים יהודים דרים תחת מגדל דוד בפאת המדינה", rtl:"he",
   trans:"From there it is three parasangs to Jerusalem, a small city, fortified by three walls. It is full of people, whom the Muslims call Jacobites, Syrians, Greeks, Georgians and Franks, and of people of all tongues … and there are about 200 Jews, who live under the Tower of David in a corner of the city", transNote:"literal translation (Adler's English, 1907, to check)",
   where:"Benjamin of Tudela, Travels (c. 1170), ed. M. N. Adler (1907). Hebrew as on Hebrew Wikisource (Adler's text); Adler's page to check.",
   more:["The capture of 15 July 1099: the Gesta Francorum and Fulcher of Chartres (Latin to quote, with the day); Ibn al-Athīr, al-Kāmil (Arabic to quote).", "The Dome of the Rock became the Templum Domini and al-Aqsa the seat of the Templars (to cite)."],
   alt:""},
  {site:"city", status:"draft",
   claim:"Saladin retook Jerusalem in October 1187. Apart from a crusader interval (1229–1244), it was Muslim-ruled from then on; under the Mamluks it was a city of religious schools and endowments around the Haram. In 1326 Ibn Baṭṭūṭa found a large stone-built city whose walls had been pulled down.",
   quote:"ثم وصلنا إلى بيت المقدس، شرفه الله … والبلدة الكبيرة مبنية بالصخر المنحوت. وكان الملك الصالح الفاضل صلاح الدين بن أيوب … لما فتح هذه المدينة هدم بعض سورها. ثم استقصى الملك الظاهر هدمه", rtl:"ar",
   trans:"Then we came to Jerusalem, may God honour it … The great town is built of dressed stone. The good and excellent king Saladin son of Ayyub … when he conquered this city, pulled down part of its wall; then al-Malik al-Ẓāhir completed its demolition", transNote:"literal translation",
   where:"Ibn Baṭṭūṭa, Tuḥfat al-nuẓẓār (dictated 1355; visit of 1326). Arabic as on Arabic Wikisource (two misprints there corrected); to check against Defrémery and Sanguinetti, Voyages d'Ibn Batoutah I (1853), pp. 121–122 (pages to check).",
   more:["Saladin's conquest on 27 Rajab 583 (2 October 1187): ʿImād al-Dīn al-Iṣfahānī and Ibn al-Athīr (Arabic to quote).", "Mujīr al-Dīn, al-Uns al-jalīl (1496), the great Mamluk description of Jerusalem (to quote).", "Naḥmanides' letter of 1267 on the few Jews he found in Jerusalem (Hebrew to quote)."],
   alt:"Ibn Baṭṭūṭa calls the Ayyubid sultan who finished pulling down the walls al-Malik al-Ẓāhir; most historians name al-Muʿaẓẓam ʿĪsā, in 1219 (to cite)."},
  {site:"city", status:"draft",
   photo:{src:FP+"J%C3%A9rusalem%2C_Porte_de_Jaffa%2C_Inscription_MET_DP131356.jpg?width=960", caption:"The Ottoman foundation inscription over the Jaffa Gate, photographed by Auguste Salzmann, 1854.", credit:"Auguste Salzmann, The Metropolitan Museum of Art, CC0", href:C+"Jérusalem,_Porte_de_Jaffa,_Inscription_MET_DP131356.jpg"},
   claim:"Under Ottoman rule, from 1516, Sultan Süleyman the Magnificent rebuilt the walls of Jerusalem (1537–1541); they still enclose the Old City. Building inscriptions in his name stand over the gates.",
   where:"Jaffa Gate, Jerusalem: Arabic inscription naming Sultan Süleyman, dated 945 AH (1538/9 CE) (Arabic text and date to check against M. van Berchem, CIA, Jérusalem, Ville, nos. 102–110). Photograph: A. Salzmann, 1854, Metropolitan Museum of Art (DP131356).",
   more:["From the 1860s new neighbourhoods were built outside the walls (Mishkenot Sha'ananim, 1860; the Russian Compound; the American Colony; Arab quarters such as Sheikh Jarrah) (to cite).", "Ottoman census figures for Jerusalem in the 19th century (to cite; the figures are debated)."],
   alt:""},
  {site:"city", status:"draft",
   photo:{src:FP+"Ottoman_surrender_of_Jerusalem_restored.jpg?width=960", caption:"9 December 1917: the mayor of Jerusalem, Ḥusayn Salīm al-Ḥusaynī, with a white flag, comes out to surrender the city to British soldiers.", credit:"Lewis Larsson (American Colony), public domain", href:C+"Ottoman_surrender_of_Jerusalem_restored.jpg"},
   claim:"The Ottoman army left Jerusalem, and the city surrendered to the British on 9 December 1917; Allenby entered it on foot two days later. Britain ruled it, and it was the capital of Mandate Palestine.",
   quote:"These operations isolated Jerusalem, and at about noon the enemy sent out a parlementaire and surrendered the city.",
   transNote:"original English (to check against the Gazette scan)",
   where:"General Allenby's despatch of 16 December 1917, Supplement to the London Gazette, 25 January 1918 (issue 30492), para. 23 (page to check, p. 1194 or 1195).",
   more:["Allenby's proclamation of martial law in Jerusalem, 11 December 1917 (text to quote).", "Census of 1922 (J. B. Barron), Jerusalem by religion (figures to check)."],
   alt:"December 1917 marks the British military occupation. Civil government began in 1920, and the Mandate formally took effect in 1923."},
  {site:"city", status:"draft", contested:true,
   claim:"The 1948 war divided Jerusalem. Israel held the west and declared it its capital; Jordan held the east, with the Old City and its holy places. The 1949 armistice fixed the line, without deciding anyone's claims. Jews were not able to reach the Western Wall in these years.",
   quote:"In the Jerusalem sector, the Armistice Demarcation Lines shall correspond to the lines defined in the 30 November 1948 Cease-Fire Agreement for the Jerusalem area",
   transNote:"original English",
   where:"Israel–Jordan General Armistice Agreement, Rhodes, 3 April 1949, Article V.1(b). Text: The Avalon Project (Yale Law School).",
   also:[{quote:"It is also recognized that no provision of this Agreement shall in any way prejudice the rights, claims and positions of either Party hereto in the ultimate peaceful settlement of the Palestine question",
     transNote:"original English", where:"Same agreement, Article II.2."}],
   more:["UN General Assembly resolution 181 (1947) proposed Jerusalem as a corpus separatum under an international regime (text to quote); resolution 303 (1949) repeated it.", "Israel's Knesset moved to West Jerusalem and declared it the capital (December 1949–January 1950; text to quote). Jordan annexed the West Bank, East Jerusalem included, in April 1950 (see the Bethlehem map)."],
   alt:"Who says what. Israelis remember the siege of Jewish Jerusalem and the loss of the Jewish Quarter of the Old City in 1948; Palestinians remember the loss of the Arab neighbourhoods of West Jerusalem (Katamon, Talbiyeh, Baqʿa and others) and of Deir Yassin. Most states recognized neither side's sovereignty in Jerusalem, in line with the UN's international plan."},
  {site:"city", status:"draft", contested:true,
   claim:"Israel took East Jerusalem, with the Old City, in the June 1967 war, applied its law there and enlarged the municipal borders; in 1980 a Basic Law declared the whole city its capital. The UN Security Council declared that law null and void. The Palestinians claim Jerusalem (East Jerusalem in the two-state framework) as the capital of the State of Palestine.",
   quote:"Jerusalem, complete and united, is the capital of Israel.",
   transNote:"English as on the Jewish Virtual Library",
   where:"Basic Law: Jerusalem, Capital of Israel, 30 July 1980, section 1.",
   also:[{quote:"Affirms that the enactment of the \"basic law\" by Israel constitutes a violation of international law and does not affect the continued application of the Geneva Convention relative to the Protection of Civilian Persons in Time of War, of 12 August 1949, in the Palestinian and other Arab territories occupied since June 1967, including Jerusalem",
     transNote:"original English", where:"UN Security Council resolution 478, 20 August 1980, para. 2 (14 votes to none, the United States abstaining). Text: UN UNISPAL."},
     {quote:"The Palestine National Council hereby declares, in the Name of God and on behalf of the Palestinian Arab people, the establishment of the State of Palestine in the land of Palestine with its capital at Jerusalem.",
     transNote:"official English translation as circulated at the UN (A/43/827)", where:"Declaration of Independence of the State of Palestine, Palestine National Council, Algiers, 15 November 1988. Text: UN UNISPAL."}],
   more:["In 2017 the United States recognized Jerusalem as Israel's capital and moved its embassy there in 2018 (proclamation to quote); a UN General Assembly resolution of December 2017 (ES-10/19) called on states not to move embassies (to quote).", "The holy places: the ‘status quo’ on the Temple Mount / al-Haram al-Sharif, under which the Jordanian-funded Islamic Waqf administers the compound and Jews may visit but not pray there (Israeli government statements and the Israel–Jordan treaty of 1994, Article 9; to quote)."],
   alt:"Who says what. Israel's governments hold that united Jerusalem is Israel's eternal capital and that Jews have the right to live anywhere in it. The Palestinian leadership, the UN, the International Court of Justice (2004, 2024) and most states regard East Jerusalem as occupied territory and Israeli settlement there as illegal; Palestinians claim it as their capital. A few states (among them the United States since 2017) recognize Jerusalem as Israel's capital, most without stating its borders."}
];

// The Temple Mount / al-Haram al-Sharif. The names of both traditions are given together.
const MOUNT_1967 = {
  where:"The Temple Mount / al-Haram al-Sharif, Jerusalem.",
  what:"The Temple Mount / al-Haram al-Sharif (image to add)",
  contested:true,
  more:["After June 1967 Israel left the administration of the compound with the Islamic Waqf; the area in front of the Western Wall was cleared (the Mughrabi quarter demolished, June 1967) and became the Western Wall plaza (to cite each).", "Israel–Jordan peace treaty (1994), Article 9.2: Israel ‘respects the present special role’ of Jordan in the Muslim holy shrines in Jerusalem (to quote exactly)."],
  alt:"Who says what. For Jews it is the Temple Mount, the holiest place in Judaism; many rabbis forbid Jews to enter it, others encourage visits and some groups seek the right to pray there. For Muslims it is al-Haram al-Sharif / al-Aqsa, the third holiest site in Islam, and Palestinian and Jordanian leaders see Israeli control and Jewish visits as a threat to its status. Israeli governments state that they keep the status quo; Palestinians and Jordan say it is being eroded (statements of each side to cite)."
};

const COD = [35.2357, 31.7735];       // City of David (south-eastern ridge), above the Gihon spring
const MOUNT = [35.2354, 31.7780];     // Temple Mount / al-Haram al-Sharif (Dome of the Rock)
const SEP = [35.2296, 31.7784];       // Church of the Holy Sepulchre
const CITY = [35.2318, 31.7768];      // the walled Old City
const SITES = [
  {id:"cod", at:COD, side:"right", phases:[
    {from:-1900, to:-1550, name:"Jerusalem (Rušalimum?)", state:"active", blurb:"A walled Canaanite town on the ridge above the Gihon spring."},
    {from:-1550, to:-1150, name:"Urusalim", state:"active", blurb:"The seat of Abdi-Heba, under Egyptian rule."},
    {from:-1150, to:-586,  name:"Jerusalem (City of David)", state:"active", blurb:"The old core of Judah's capital, with the Gihon spring and Hezekiah's tunnel."},
    {from:-586,  to:-332,  name:"Jerusalem (Yehud)", state:"active", blurb:"A small town on the ridge, centre of the province of Yehud."},
    {from:-332,  to:-63,   name:"Jerusalem: the lower city", state:"active", blurb:"The south-eastern ridge, part of the growing city.", basis:"Excavations in the City of David (to cite)."},
    {from:-63,   to:324,   name:"The lower city", state:"active", blurb:"The lower city; after 70 CE, largely outside Aelia.", basis:"Josephus' description of the lower city (War 5.136–141; to quote); excavations."},
    ...perPeriod(324, 1967, {name:"Silwan / the City of David ridge", state:"ruin", blurb:"The ancient ridge south of the walls, with gardens and, later, houses of the village of Silwan.", basis:"The ridge itself; the excavations since the 19th century."}),
    ...perPeriod(1967, 2027, {name:"Silwan / City of David (contested)", state:"ruin", blurb:"A Palestinian neighbourhood (Silwan) and an Israeli archaeological park (the City of David), run by the Elad foundation since the 1990s; contested.", basis:"General knowledge; to anchor with both sides' statements."})
  ]},
  {id:"mount", at:MOUNT, side:"right", phases:[
    {from:-950, to:-586, name:"The Temple of YHWH (First Temple)", state:"active", blurb:"The temple of the kings of Judah, on the hill north of the City of David.", basis:"The Bible (1 Kings 6–8); an ostracon from Arad mentions ‘the house of YHWH’ (to quote). No remains of the building have been excavated."},
    {from:-586, to:-515, name:"Temple site (in ruins)", state:"ruin", blurb:"The Temple destroyed by the Babylonians.", basis:"2 Kings 25:9 (see the Iron Age card)."},
    {from:-515, to:-332, name:"The Second Temple", state:"active", blurb:"The rebuilt Temple.", basis:"Ezra 6:15 (dedicated in Darius' sixth year; Hebrew–Aramaic to quote)."},
    {from:-332, to:-63, name:"The Temple", state:"active", blurb:"The Temple, desecrated in 167 and rededicated in 164 BCE."},
    {from:-63, to:70, name:"Herod's Temple", state:"active", blurb:"The Temple on Herod's enlarged platform."},
    {from:70, to:324, name:"The Temple Mount (in ruins)", state:"ruin", blurb:"The Temple destroyed by Rome in 70 CE.", basis:"Josephus, War 6.435 (see the Roman card)."},
    {from:324, to:637, name:"The Temple Mount (in ruins)", state:"ruin", blurb:"The platform left in ruins in the Christian city.", basis:"To anchor (pilgrims' accounts)."},
    {from:637, to:1099, name:"al-Haram al-Sharif: Dome of the Rock and al-Aqsa", state:"active", blurb:"The Dome of the Rock (691/2) and al-Aqsa mosque on the old Temple platform.", basis:"The Dome of the Rock's dated inscription (see the Early Islamic card)."},
    {from:1099, to:1187, name:"Templum Domini", state:"active", blurb:"The Dome of the Rock made a church; al-Aqsa the seat of the Templars."},
    ...perPeriod(1187, 1948, {name:"al-Haram al-Sharif (the Temple Mount)", state:"active", blurb:"The Muslim sanctuary, closed to non-Muslims for most of this time; Jews pray at the Western Wall outside it.", basis:"To anchor (Mujīr al-Dīn; Ottoman firmans on the Western Wall)."}),
    {from:1948, to:1967, name:"al-Haram al-Sharif (the Temple Mount)", state:"active", blurb:"Under Jordanian rule; Jews have no access to the Western Wall.", basis:"To anchor."},
    {from:1967, to:2027, name:"Temple Mount / al-Haram al-Sharif (contested)", state:"active", blurb:"Under Israeli control, administered by the Islamic Waqf; Jews pray at the Western Wall below.", anchor:MOUNT_1967}
  ]},
  {id:"sepulchre", at:SEP, side:"left", phases:[
    {from:335, to:637, name:"Church of the Holy Sepulchre", state:"active", blurb:"Constantine's basilica over the tomb of Jesus, dedicated in 335.", basis:"Eusebius, Life of Constantine 3.25–40 (to quote); the Madaba Map (see the Byzantine card)."},
    ...perPeriod(637, 1099, {name:"Church of the Holy Sepulchre", state:"active", blurb:"The church, damaged in 614 and destroyed by the caliph al-Ḥākim in 1009, rebuilt in the 1040s.", basis:"To anchor (Yaḥyā of Antioch on 1009)."}),
    {from:1099, to:1187, name:"Church of the Holy Sepulchre", state:"active", blurb:"Rebuilt by the crusaders, consecrated in 1149."},
    ...perPeriod(1187, 2027, {name:"Church of the Holy Sepulchre", state:"active", blurb:"Shared by several churches under the Ottoman status quo (1757, 1852); its keys held by Muslim families.", basis:"To anchor (the firmans of 1757 and 1852)."})
  ]},
  {id:"city", at:CITY, side:"left", phases:[
    {from:135, to:324, name:"Aelia Capitolina", state:"active", blurb:"Hadrian's Roman colony, on the line of today's Old City."},
    {from:324, to:637, name:"Jerusalem (Hierosolyma)", state:"active", blurb:"The walled Christian city of the Madaba Map."},
    {from:637, to:1099, name:"Bayt al-Maqdis / Īliyāʾ", state:"active", blurb:"The walled city of the caliphs."},
    {from:1099, to:1187, name:"Jerusalem", state:"active", blurb:"The capital of the Latin kingdom."},
    {from:1187, to:1516, name:"al-Quds / Bayt al-Maqdis", state:"active", blurb:"A city of religious schools around the Haram; unwalled after 1219."},
    {from:1516, to:1917, name:"al-Quds (Old City)", state:"active", blurb:"The walled city of Süleyman, with its Muslim, Christian, Jewish and Armenian quarters."},
    {from:1917, to:1948, name:"Jerusalem: the Old City", state:"active", blurb:"The walled Old City, within the growing Mandate capital."},
    {from:1948, to:1967, name:"The Old City (Jordanian side)", state:"active", blurb:"Held by Jordan; the Jewish Quarter emptied in May 1948."},
    {from:1967, to:2027, name:"The Old City (contested)", state:"active", blurb:"Under Israeli rule; claimed by Palestinians as part of East Jerusalem. A UNESCO World Heritage site since 1981.", basis:"General knowledge; UNESCO listing (1981, proposed by Jordan; to cite)."}
  ]}
];

const CITY_NAMES = [
  {from:-2000, to:-1550, name:"Rušalimum (?)"},
  {from:-1550, to:-1150, name:"Urusalim"},
  {from:-1150, to:-332,  name:"Yerushalayim · Ursalimmu"},
  {from:-332,  to:135,   name:"Hierosolyma · Yerushalayim"},
  {from:135,   to:324,   name:"Aelia Capitolina"},
  {from:324,   to:637,   name:"Hierousalēm · Aelia"},
  {from:637,   to:1099,  name:"Bayt al-Maqdis · Īliyāʾ"},
  {from:1099,  to:1187,  name:"Jerusalem"},
  {from:1187,  to:1917,  name:"al-Quds · Bayt al-Maqdis"},
  {from:1917,  to:2027,  name:"Jerusalem · Yerushalayim · al-Quds"}
];

// All outlines are rough ovals, to replace with proper outlines (Kenyon, Shiloh, Avigad, Geva for the ancient lines).
const EXTENTS = [
  {cls:"walled", from:-1900, to:-1150, ring:oval(35.2357, 31.7732, 0.0010, 0.0028)},
  {cls:"walled", from:-1150, to:-700,  ring:oval(35.2356, 31.7748, 0.0012, 0.0045)},
  {cls:"walled", from:-700,  to:-586,  ring:oval(35.2330, 31.7748, 0.0040, 0.0045)},
  {cls:"town",   from:-586,  to:-332,  ring:oval(35.2357, 31.7740, 0.0009, 0.0025)},
  {cls:"walled", from:-332,  to:-63,   ring:oval(35.2340, 31.7750, 0.0030, 0.0040)},
  {cls:"walled", from:-63,   to:70,    ring:oval(35.2320, 31.7765, 0.0055, 0.0055)},
  {cls:"walled", from:135,   to:1917,  ring:oval(35.2318, 31.7768, 0.0045, 0.0040)},
  {cls:"sprawl", from:1917,  to:1948,  ring:oval(35.2200, 31.7800, 0.0200, 0.0150)},
  {cls:"sprawl", from:1948,  to:2027,  ring:oval(35.2150, 31.7800, 0.0450, 0.0400)}
];

const NAMES = [
  {form:"Urusalim", lang:"Akkadian", when:"14th c. BCE",
   quote:"iri u₂-ru-sa-lim{ki}", trans:"the town of Urusalim", where:"Amarna letter EA 289, obverse 14 (CDLI P271091)"},
  {form:"Ursalimmu", lang:"Akkadian (Assyrian)", when:"701 BCE",
   quote:"URU.ur-sa-li-im-mu URU LUGAL-ti-šú", trans:"the city Jerusalem, his royal city", where:"Sennacherib's prism, iii 28 (RINAP 3, 22)"},
  {form:"יְרוּשָׁלַ͏ִם Yerushalayim", lang:"Hebrew", when:"Biblical to today", rtl:"he",
   quote:"לְכוּ וְנִבְנֶה אֶת־חוֹמַת יְרוּשָׁלַ͏ִם", trans:"come and let us build up the wall of Jerusalem", where:"Nehemiah 2:17",
   note:"Often read as ‘foundation of (the god) Shalem’ (who says so, to cite). The Bible also calls the city Zion, Salem (Psalm 76:3) and Jebus."},
  {form:"Ἱεροσόλυμα Hierosolyma", lang:"Greek", when:"Hellenistic and Roman",
   quote:"Ἑάλω μὲν οὕτως Ἱεροσόλυμα", trans:"thus was Jerusalem taken", where:"Josephus, War 6.435",
   note:"The Greek form is made to sound like hieros, ‘holy’. The Septuagint uses Ἰερουσαλήμ."},
  {form:"Aelia Capitolina", lang:"Latin", when:"From c. 135 CE",
   anchor:"Hadrian's colony, named for his family (Aelius) and for Jupiter Capitolinus. City coins read COL AEL CAP (to check on a coin)."},
  {form:"إيلياء Īliyāʾ / بيت المقدس Bayt al-Maqdis", lang:"Arabic", when:"From the 7th c.", rtl:"ar",
   quote:"بيت المقدس", trans:"the Holy House (Jerusalem)", where:"al-Muqaddasī (985)",
   note:"Īliyāʾ is from Aelia; Bayt al-Maqdis, ‘the house of holiness’, echoes Hebrew Beit ha-Miqdash, ‘the Temple’."},
  {form:"القدس al-Quds", lang:"Arabic", when:"From the Middle Ages to today", rtl:"ar",
   anchor:"‘The Holy’. When al-Quds became the usual name is to anchor (earliest dated use to cite)."}
];
const NAME_MORE = [
  "Al-Muqaddasī (‘the Jerusalemite’), the geographer quoted on the Early Islamic card, takes his name from the city.",
  "Many places in Jerusalem carry two or more names: the Temple Mount / al-Haram al-Sharif; the Western Wall / al-Buraq Wall; the Tower of David / the Citadel (al-Qalʿa)."
];
const NAME_ALT = "The meaning of the name is debated: ‘foundation of Shalem’ (a West Semitic god) is the usual reading; Jewish tradition reads it as ‘city of peace’ (shalom), and Genesis Rabbah 56 combines Abraham's ‘Yir'eh’ (Genesis 22:14) with ‘Shalem’ (Genesis 14:18) (texts to quote).";

ATLAS.addCity({
  id: "jerusalem", name: "Jerusalem", title: "Jerusalem through time",
  tri: [{t:"ירושלים", lang:"he"}, {t:"القدس", lang:"ar"}, {t:"Jerusalem"}],
  center: [35.2330, 31.7740], zoom: 14.6, start: 0.5,
  labelAt: [35.2230, 31.7700], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Urusalim · Yerushalayim · Hierosolyma · Aelia · Bayt al-Maqdis · al-Quds"
});
})();
