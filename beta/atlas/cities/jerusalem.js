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
  {name:"586 BCE", from:-586, to:-585, exact:true, ruler:"Babylon", tint:"#d6c2a0", note:"Babylon takes Jerusalem and burns the Temple and the city; many of its people are deported to Babylon. Numbers and accounts to anchor."},
  {name:"Babylonian–Persian", from:-585, to:-332, ruler:"Babylon, then the Persian Empire (province of Yehud)", tint:"#b9c79c", note:"After the destruction, returnees rebuild the Temple and, under Nehemiah, the walls. Jerusalem is the centre of the small Persian province of Yehud."},
  {name:"Hellenistic",     from:-332,  to:-63,   ruler:"Ptolemies, Seleucids, then the Hasmoneans", tint:"#a7c4d2", note:"A temple city under Greek kings. The Maccabean revolt retakes the Temple in 164 BCE; Jerusalem becomes the capital of the Hasmonean kingdom."},
  {name:"Roman",           from:-63,   to:70,   ruler:"Rome (Herod and his heirs, then governors)", tint:"#d8a898", note:"Herod rebuilds the Temple on a vast platform. Rome destroys the city and the Temple in 70 CE; after 135 it is refounded as the Roman colony Aelia Capitolina."},
  {name:"70 CE", from:70, to:71, exact:true, ruler:"Rome", tint:"#d6c2a0", note:"Rome takes the city after a siege and destroys it and the Temple. Its people are killed, enslaved or scattered. Numbers and accounts to anchor."},
  {name:"Roman (after 70)",           from:71,   to:135,   ruler:"Rome (Herod and his heirs, then governors)", tint:"#d8a898", note:"The city lies in ruins, with a Roman legion (the Tenth) camped there."},
  {name:"135 CE", from:135, to:136, exactFrom:true, ruler:"Rome", tint:"#d6c2a0", note:"After the Bar Kokhba revolt the city is refounded as Aelia Capitolina, and Jews are banned from living in it (sources and the ban's terms to anchor)."},
  {name:"Aelia Capitolina",           from:136,   to:324,   ruler:"Rome (Herod and his heirs, then governors)", tint:"#d8a898", note:"The Roman colony Aelia Capitolina, a pagan city built over the ruins."},
  {name:"Byzantine",       from:324,   to:630,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"A Christian holy city: Constantine builds the Church of the Holy Sepulchre. The Persians hold it in 614–629."},
  {name:"c. 630", from:630, to:631, ruler:"Eastern Roman Empire", tint:"#d6c2a0", note:"Heraclius retakes the city from the Persians; Jews are expelled from Jerusalem and barred from living near it (sources and terms to anchor)."},
  {name:"Byzantine (restored)",       from:631,   to:637,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"A Christian holy city: Constantine builds the Church of the Holy Sepulchre. The Persians hold it in 614–629."},
  {name:"Early Islamic",   from:637,   to:1099,  ruler:"The caliphates", tint:"#a6cdb0", note:"Bayt al-Maqdis or Īliyāʾ, taken by the Muslim armies in the 630s. The Dome of the Rock is built on the old Temple platform, dated by its inscription to 72 AH (691/2)."},
  {name:"1099", from:1099, to:1100, exactFrom:true, ruler:"Kingdom of Jerusalem", tint:"#d6c2a0", note:"The First Crusade takes the city on 15 July 1099. Much of its Muslim and Jewish population is killed; survivors are driven out, and non-Christians are barred from living in the city. Accounts differ; to anchor."},
  {name:"Crusader",        from:1100,  to:1187,  ruler:"Kingdom of Jerusalem (its capital)", tint:"#e5c686", note:"Taken by the First Crusade on 15 July 1099, the capital of the Latin kingdom. The Dome of the Rock becomes the Templum Domini."},
  {name:"1187", from:1187, to:1188, exactFrom:true, ruler:"Saladin (Ayyubid)", tint:"#d6c2a0", note:"Saladin takes the city in October 1187. The Franks who can pay a ransom leave under safe-conduct; many who cannot are taken captive. Numbers to anchor."},
  {name:"Ayyubid–Mamluk",  from:1188,  to:1244,  ruler:"Ayyubids (with a crusader interval, 1229–1244), then the Mamluk Sultanate", tint:"#cdb8a2", note:"Saladin retakes the city in October 1187. Under the Mamluks it is a city of religious schools and pilgrims, without walls."},
  {name:"1244", from:1244, to:1245, exactFrom:true, ruler:"Khwarazmian forces, then the Ayyubids", tint:"#d6c2a0", note:"Khwarazmian horsemen sack the city; its Christian population flees or is killed. Accounts to anchor."},
  {name:"Ayyubid–Mamluk",  from:1245,  to:1516,  ruler:"Ayyubids (with a crusader interval, 1229–1244), then the Mamluk Sultanate", tint:"#cdb8a2", note:"Saladin retakes the city in October 1187. Under the Mamluks it is a city of religious schools and pilgrims, without walls."},
  {name:"Ottoman",         from:1516,  to:1917,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"Süleyman the Magnificent rebuilds the walls (1537–1541) that still stand. From the 1860s new neighbourhoods grow outside them."},
  {name:"British",         from:1917,  to:1948,  ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The city surrenders to the British in December 1917; it is the capital of Mandate Palestine."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War: Israel and Jordan", tint:"#d6c2a0", note:"In the war the city is divided. The Jewish Quarter of the Old City surrenders and its Jews leave; Arab residents of the western neighbourhoods flee or are driven out. How each is told differs; each account will be shown once anchored."},
  {name:"Divided city",    from:1949,  to:1967,  ruler:"West: Israel; East and the Old City: Jordan (both contested)", tint:"#d4c9a8", note:"The 1948 war divides the city: the west is held by Israel, which makes it its capital; the east, with the Old City, is held by Jordan. The UN plan of 1947 had proposed an international city."},
  {name:"1967", from:1967, to:1968, exact:true, ruler:"Israel (contested)", tint:"#d6c2a0", note:"After the war of June 1967 the Mughrabi (Moroccan) Quarter by the Western Wall is demolished and its residents removed. How this is told differs; each account will be shown once anchored."},
  {name:"Since 1967",      from:1968,  to:2026,  ruler:"Israel (contested)", tint:"#b4c6e0", note:"Israel takes East Jerusalem in June 1967 and applies its law there. Israel holds the whole city as its capital; Palestinians claim East Jerusalem as the capital of a Palestinian state; most states do not recognize the annexation. The terms are contested."}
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
   photo:{src:FP+"Execration_Figurine_-_E.7465.jpg?width=960", caption:"An Egyptian execration figurine of the type that names Jerusalem, Royal Museums of Art and History, Brussels (E.7465). Whether this one names it is not established.", credit:"U0045269, CC BY-SA 4.0", href:C+"Execration_Figurine_-_E.7465.jpg"},
   claim:"In the Middle Bronze Age Jerusalem was a walled Canaanite town on the south-eastern ridge above the Gihon spring. Egyptian execration texts of the 19th–18th centuries BCE curse a place usually read as Rušalimum, Jerusalem.",
   where:"Execration texts: the Berlin bowls (K. Sethe, Die Ächtung feindlicher Fürsten, 1926, e 27–28) and the Brussels figurines (G. Posener, Princes et pays d'Asie et de Nubie, 1940, E 45). Egyptian spelling and pages to check: no quote is given until the edition is seen.",
   more:["Excavated: a Middle Bronze city wall on the eastern slope of the ridge (K. Kenyon; Y. Shiloh; wording to quote).", "The Gihon spring fortifications. R. Reich and E. Shukron date the ‘Spring Tower’ to Middle Bronze II (Levant 36, 2004, pp. 211–223). J. Regev and others, from radiocarbon, report that ‘dates lying beneath the Spring Tower, part of the defense of the Gihon Spring, span between 10th to 9th centuries BC’ (PNAS 121, 2024, e2321024121). The question is open."],
   alt:"The reading of the Egyptian name as Jerusalem is widely accepted (Sethe, Posener), but no free copy of either edition was found, so their readings are not yet quoted here."},
  {site:"cod", status:"draft",
   claim:"In the Late Bronze Age Urusalim (Jerusalem) was the seat of Abdi-Heba, a local ruler loyal to Egypt, whose letters to Pharaoh survive among the Amarna tablets (c. 1350 BCE). In this one he complains that his neighbours have taken Rubutu and now threaten Jerusalem.",
   quote:"e-nu-ma la-qi₂-ši iri ru-bu-ta₂#{ki#} / u₃ i-na-an-na iri u₂-ru-sa#-lim#{ki}",
   trans:"after they have taken the town of Rubutu, now (they seek) the town of Urusalim (Jerusalem)", transNote:"literal translation; # marks damaged signs (CDLI). J. A. Knudtzon (Die El-Amarna-Tafeln, 1915, p. 872) reads ru-bu-[d]a; his German (p. 873): ‘nachdem sie Rubu[d]a genommen haben, [s]o (suchen sie) jetzt Urus[a]l[i]m (zu nehmen)’",
   where:"Amarna letter EA 289 (Abdi-Heba of Jerusalem to Pharaoh), obverse lines 13–14; in lines 11–12 he names Milkilu and Tagi as the attackers. Transliteration as on CDLI (P271091). Clay tablet found at el-Amarna, Egypt; Vorderasiatisches Museum, Berlin, VAT 1645 + VAT 2709. The same tablet anchors Shechem on the Nablus map.",
   more:["Abdi-Heba's letters are EA 285–290. Urusalim is named in EA 287 (obverse 25, 46, 60; reverse 1, 3; Knudtzon p. 865: ‘dieses Land von Urusalim’) and EA 290 (reverse 1: ‘iri kur u₂-ru-ša₁₀-lim{ki} šu-mu-ša’, ‘a town of the land of Urusalim, whose name…’), CDLI P271090, P271092.", "Late Bronze remains on the ridge are scant; how large Jerusalem was is debated (N. Na'aman vs I. Finkelstein; to cite)."],
   alt:"That the letters show a real city-state of some size is accepted; how much of the town has been found is debated. The Bible's name for the pre-Israelite city is Jebus (Judges 19:10)."},
  {site:"cod", status:"draft",
   photo:{src:FP+"Siloam_Inscription_from_Hezekiahs_Tunnel_Istanbul_Archaeology_Museums.jpg?width=960", caption:"The Siloam inscription, from the water tunnel cut under the City of David from the Gihon spring to the Pool of Siloam, late 8th century BCE. Istanbul Archaeology Museums.", credit:"Yong Woo Park, CC0", href:C+"Siloam_Inscription_from_Hezekiahs_Tunnel_Istanbul_Archaeology_Museums.jpg"},
   claim:"In the Iron Age Jerusalem was the capital of the kingdom of Judah. In 701 BCE the Assyrian king Sennacherib, after taking the other towns of Judah, shut up King Hezekiah ‘inside Jerusalem, his royal city’ but did not take it. The Babylonians destroyed the city in 586 BCE.",
   quote:"šá-a-šú GIM MUŠEN qu-up-pi qé-reb URU.ur-sa-li-im-mu URU LUGAL-ti-šú e-sír-šú",
   trans:"As for him (Hezekiah), I confined him inside the city Jerusalem, his royal city, like a bird in a cage.", transNote:"English of RINAP 3 (A. K. Grayson and J. Novotny, 2012), via Oracc, which goes on: ‘I set up blockades against him and made him dread exiting his city gate’",
   where:"Sennacherib's annals, the Chicago (Oriental Institute) prism, column iii, lines 27–29 = RINAP 3, Sennacherib 22 (Oracc Q003496). The Taylor prism (British Museum) has the same text.",
   also:[{quote:"וילכו. המימ. מנ. המוצא. אל. הברכה. במאתי[מ .ו] אלפ. אמה", rtl:"he",
     trans:"and the water flowed from the source to the pool, 1,200 cubits", transNote:"literal translation; text as on Hebrew Wikisource, to check against an edition (KAI 189)",
     where:"The Siloam inscription (photo above), found in 1880 in the tunnel that brings the Gihon water inside the city; it tells how the two teams of tunnellers met. It does not name the king or the city; the tunnel is usually linked with Hezekiah (2 Kings 20:20). Istanbul Archaeology Museums. Its date is debated: c. 700 BCE (Hackett and others, 1997; Frumkin, Shimron and Rosenbaum, Nature 2003) or Hasmonean (Rogerson and Davies, 1996)."}],
   more:["The Babylonian destruction: 2 Kings 25:9: ‘וַיִּשְׂרֹף אֶת־בֵּית־יְהֹוָה וְאֶת־בֵּית הַמֶּלֶךְ וְאֵת כׇּל־בָּתֵּי יְרוּשָׁלַ͏ִם’, ‘And he burnt the house of the LORD, and the king's house; and all the houses of Jerusalem’ (Sefaria; JPS 1917). The Babylonian Chronicle (ABC 5, rev. 11–13) records the first capture, in 597 BCE (text to quote).", "Excavated: the ‘Broad Wall’ on the western hill (N. Avigad), late 8th century; the burnt houses of the City of David and the bullae of Judahite officials in the destruction layer of 586 (Y. Shiloh; to cite)."],
   alt:"The size and status of Jerusalem in the 10th century BCE (the time of David and Solomon in the Bible) is one of the most debated questions in the archaeology of the region (E. Mazar; I. Finkelstein; A. Mazar; who says what, to cite). From the 8th century on it is a large royal city."},
  null,
  {site:"cod", status:"draft",
   photo:{src:FP+"Yehud-falcon-coin.jpg?width=960", caption:"Drawing of a small silver coin of the province of Yehud, with the letters YHD and a falcon, 4th century BCE.", credit:"Y-barton, CC BY-SA 4.0", href:C+"Yehud-falcon-coin.jpg"},
   claim:"After the Babylonian destruction and the Persian conquest (539 BCE), exiles returned and rebuilt the Temple; Jerusalem was the centre of the small Persian province of Yehud (Judah), which struck its own small silver coins with its name.",
   quote:"אַתֶּם רֹאִים הָרָעָה אֲשֶׁר אֲנַחְנוּ בָהּ אֲשֶׁר יְרוּשָׁלַ͏ִם חֲרֵבָה וּשְׁעָרֶיהָ נִצְּתוּ בָאֵשׁ לְכוּ וְנִבְנֶה אֶת־חוֹמַת יְרוּשָׁלַ͏ִם וְלֹא־נִהְיֶה עוֹד חֶרְפָּה",
   rtl:"he", trans:"Ye see the evil case that we are in, how Jerusalem lieth waste, and the gates thereof are burned with fire; come and let us build up the wall of Jerusalem, that we be no more a reproach.", transNote:"Hebrew: Miqra according to the Masorah (via Sefaria), cantillation marks omitted; English: JPS 1917",
   where:"Nehemiah 2:17 (Nehemiah's memoir, mid-5th century BCE). The coin drawing: a Yehud coin of the type with ‘YHD’ (Mildenberg; Meshorer; catalogue number to cite).",
   more:["An Aramaic letter from Elephantine, Egypt (407 BCE): ‘we sent a letter to your lordship and to Johanan the high priest and his colleagues the priests who are in Jerusalem’ (TAD A4.7 = A. Cowley, Aramaic Papyri, 1923, no. 30, p. 114, ll. 17–18; Aramaic to check on the page).", "The Persian-period town was small and limited to the City of David ridge; how small is debated (O. Lipschits; I. Finkelstein, JSOT 32, 2008; figures to quote)."],
   alt:"Whether Nehemiah's wall followed the Iron Age line or a smaller line is debated (to cite). The Bible tells the return in Ezra–Nehemiah; outside sources are few."},
  {site:"mount", status:"draft",
   claim:"In the Hellenistic period Jerusalem was a temple city under the Ptolemies and Seleucids. After Antiochus IV desecrated the Temple, Judas Maccabeus and his brothers retook it and rededicated it on 25 Kislev of the year 148 of the Seleucid era (December 164 BCE). Jerusalem became the capital of the Hasmonean kingdom.",
   quote:"καὶ συνήχθη ἡ παρεμβολὴ πᾶσα καὶ ἀνέβησαν εἰς ὄρος Σιων … καὶ ὤρθρισαν τὸ πρωῒ τῇ πέμπτῃ καὶ εἰκάδι τοῦ μηνὸς τοῦ ἐνάτου [οὗτος ὁ μὴν Χασελευ] τοῦ ὀγδόου καὶ τεσσαρακοστοῦ καὶ ἑκατοστοῦ ἔτους καὶ ἀνήνεγκαν θυσίαν κατὰ τὸν νόμον ἐπὶ τὸ θυσιαστήριον τῶν ὁλοκαυτωμάτων τὸ καινόν",
   trans:"And all the army assembled and went up to Mount Zion … And they rose early in the morning on the twenty-fifth day of the ninth month (that is, the month of Chislev), in the one hundred and forty-eighth year, and offered sacrifice according to the law on the new altar of burnt offering", transNote:"literal translation",
   where:"1 Maccabees 4:37 and 4:52–53 (written c. 100 BCE). Greek: Septuagint, ed. A. Rahlfs (via Wikisource). ‘Mount Zion’ here is the Temple hill.",
   more:["The Seleucid garrison (the Akra) held out until Simon took it, on ‘τῇ τρίτῃ καὶ εἰκάδι τοῦ δευτέρου μηνὸς ἔτους ἑνὸς καὶ ἑβδομηκοστοῦ καὶ ἑκατοστοῦ’ (23 Iyyar, year 171, i.e. 141 BCE); he ‘ἐκαθάρισε τὴν ἄκραν ἀπὸ τῶν μιασμάτων’, ‘cleansed the Akra of its pollutions’ (1 Macc 13:50–52, Brenton). Where the Akra stood is debated: in 2015 the Givati excavators (D. Ben-Ami and Y. Tchekhanovets) proposed a fortification in the City of David / Silwan; others place it south of the Temple Mount / al-Haram or in the Upper City (to cite).", "Hanukkah commemorates the rededication."],
   alt:"1 Maccabees is a Hasmonean court history; 2 Maccabees tells the same events from another angle (to compare)."},
  {site:"mount", status:"draft",
   photo:{src:FP+"Temple_Warning_Inscription_from_Jerusalem_Istanbul_Archaeology_Museums.jpg?width=960", caption:"The Temple warning inscription, in Greek, from Herod's Temple: foreigners may not pass the barrier into the inner courts. Istanbul Archaeology Museums.", credit:"Yong Woo Park, CC0", href:C+"Temple_Warning_Inscription_from_Jerusalem_Istanbul_Archaeology_Museums.jpg"},
   claim:"Under Rome, Herod rebuilt the Temple on a vastly enlarged platform (today's Temple Mount / al-Haram al-Sharif). In the Jewish revolt the Romans took and destroyed the city and the Temple in 70 CE; after the Bar Kokhba revolt Hadrian refounded it as the Roman colony Aelia Capitolina.",
   quote:"Ἑάλω μὲν οὕτως Ἱεροσόλυμα ἔτει δευτέρῳ τῆς Οὐεσπασιανοῦ ἡγεμονίας Γορπιαίου μηνὸς ὀγδόῃ, ἁλοῦσα δὲ καὶ πρότερον πεντάκις τοῦτο δεύτερον ἠρημώθη",
   trans:"And thus was Jerusalem taken, in the second year of the reign of Vespasian, on the eighth day of the month Gorpieus [Elul]. It had been taken five times before, though this was the second time of its desolation", transNote:"English of W. Whiston (1737), via Perseus; ‘[Elul]’ is Whiston's gloss, and his sentence runs on into §436",
   where:"Josephus, Jewish War 6.435 (written in the 70s CE), on the fall of the city in 70 CE. Greek: ed. B. Niese (via Perseus).",
   also:[{quote:"Μηθένα ἀλλογενῆ εἰσπορεύεσθαι ἐντὸς τοῦ περὶ τὸ ἱερὸν τρυφάκτου καὶ περιβόλου. ὃς δ' ἂν ληφθῇ, ἑαυτῶι αἴτιος ἔσται διὰ τὸ ἐξακολουθεῖν θάνατον.",
     trans:"No foreigner is to enter within the balustrade and enclosure around the sanctuary. Whoever is caught will himself be responsible for the death that follows.", transNote:"literal translation; Dittenberger's note on ἀλλογενῆ: ‘I. e. qui non sit Iudaeus’",
     where:"The Temple warning inscription (photo above), found in 1871 by C. Clermont-Ganneau; Istanbul Archaeology Museums. Text: W. Dittenberger, OGIS II (1905), no. 598, p. 295."}],
   more:["For Hadrian's colony Aelia Capitolina, see the Old City spot (from 135 CE)."],
   alt:"Josephus is a Jewish writer in Roman service."},
  null,
  null,
  null,
  null,
  {site:"sepulchre", status:"draft",
   photo:{src:FP+"Madaba_map_Jerusalem_1377.jpg?width=960", caption:"Jerusalem on the Madaba Map, the mosaic map of the Holy Land in St George's Church, Madaba (mid-6th century): the walled city with its colonnaded streets and, at its centre, the Church of the Holy Sepulchre.", credit:"Dosseman, CC BY-SA 4.0", href:C+"Madaba_map_Jerusalem_1377.jpg"},
   claim:"In the Byzantine period Jerusalem was a Christian holy city. Constantine built the Church of the Holy Sepulchre (dedicated 335). The 6th-century Madaba Map shows the walled city with its main colonnaded street, the church at its centre.",
   quote:"Η ΑΓΙΑ ΠΟΛΙϹ ΙΕΡΟΥϹΑ[ΛΗΜ]",
   trans:"The holy city of Jerusa[lem]", transNote:"read from the mosaic; the end of the label is damaged",
   where:"Madaba Map, St George's Church, Madaba, Jordan, in place. Floor mosaic, mid-6th century.",
   also:[{quote:"ibidem modo iusso Constantini imperatoris basilica facta est, id est dominicum, mirae pulchritudinis",
     trans:"there now, by order of the emperor Constantine, a basilica has been built, that is, a church of the Lord, of wonderful beauty", transNote:"literal translation",
     where:"The Bordeaux Pilgrim (333), ed. P. Geyer, CSEL 39 (1898), p. 23, ll. 1–4, near ‘monticulus Golgotha, ubi dominus crucifixus est’ (p. 22)."}],
   more:["Eusebius, Life of Constantine 3.33: at the place of the Passion ‘ἡ νέα κατεσκευάζετο Ἱερουσαλήμ, ἀντιπρόσωπος τῇ πάλαι βοωμένῃ’, ‘a new Jerusalem was constructed, over against the one so celebrated of old’ (NPNF); in 3.26 he says a shrine of Aphrodite had been built over the tomb.", "The Persian capture of 614: ‘The beginning of the struggle of the Persians with the Christians of Jerusalem was on the 15th April… on the twenty-first day they broke down the city wall’ (Antiochus Strategos, trans. F. C. Conybeare, EHR 25, 1910, p. 506). G. Avni (BASOR 357, 2010) argues from archaeology that the destruction was limited."],
   alt:"Jews were barred from living in Jerusalem for much of the Roman and Byzantine periods (sources and their limits, to cite)."},
  null,
  null,
  {site:"mount", status:"draft",
   photo:{src:FP+"Jerusalem._Mosqu%C3%A9e_d'Omar_LCCN2003653104.jpg?width=960", caption:"The Dome of the Rock (‘Mosque of Omar’). Photochrom print, c. 1890–1900.", credit:"Library of Congress (LCCN 2003653104), public domain", href:C+"Jerusalem._Mosquée_d'Omar_LCCN2003653104.jpg"},
   claim:"Muslim armies took Jerusalem in the 630s. On the old Temple platform the Umayyad caliph ʿAbd al-Malik built the Dome of the Rock, dated by its own inscription to the year 72 AH (691/2 CE), and al-Aqsa mosque beside it. In 985 the Jerusalem-born geographer al-Muqaddasī praised his city.",
   quote:"ليس في مدائن الكور أكبر منها … بنيانهم حجر لا ترى أحسن منه ولا أتقن من بنائها ولا أعف من أهلها ولا أطيب من العيش بها ولا أنظف من أسواقها ولا أكبر من مسجدها ولا أكثر من مشاهدها", rtl:"ar",
   trans:"Among the provincial towns none is larger … Their building is of stone: you will not see better or finer building, nor people more virtuous, nor life more pleasant, nor markets cleaner, nor a mosque larger, nor more holy places", transNote:"literal translation",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE), on Bayt al-Maqdis, ed. M. J. de Goeje, BGA III (1877), p. 165 ll. 11–13 (the opening checked; the rest as on Arabic Wikisource).",
   also:[{quote:"بنى هذه القبّة عبد الله عبد الله الامام المامون أمير المؤمنين فى سنة اثنتين وسبعين", rtl:"ar",
     trans:"This dome was built by the servant of God ʿAbd Allāh, the imām al-Maʾmūn, commander of the faithful, in the year seventy-two", transNote:"literal translation; van Berchem: ‘en l'année 72 (691-92)’",
     where:"The Dome of the Rock, mosaic inscription on the outer face of the octagonal arcade, south-east side: M. van Berchem, Matériaux pour un Corpus Inscriptionum Arabicarum II/2 (1927), no. 215, pp. 230–231. The name of al-Maʾmūn (caliph 813–833) was put in place of ʿAbd al-Malik's, but the date was left; van Berchem (p. 239) takes it as proof that ʿAbd al-Malik built it."}],
   more:["al-Muqaddasī on why ʿAbd al-Malik built the Dome: ‘when he saw the greatness of the dome of the Qumāma (the Holy Sepulchre) and its splendour, he feared lest it loom large in the hearts of the Muslims, and so set up over the Rock a dome as you see’ (‘الا ترى ان عبد الملك لمّا راى عظم قبّة القمامة وهيئتها خشى ان تعظم فى قلوب المسلمين فنصب على الصخرة قبّة على ما ترى’, BGA III p. 159).", "The conquest: the ‘Covenant of ʿUmar’ with the people of Īliyāʾ is known only from later sources (al-Ṭabarī, 10th century); its authenticity is debated (to cite).", "The earthquake of 1033 and the Fatimid rebuilding of the walls (to cite)."],
   alt:"For Muslims the Haram al-Sharif is the place of the Prophet's night journey (Qur'an 17:1) and al-Aqsa is the third holiest mosque. For Jews it is the Temple Mount, the site of the First and Second Temples. Both are stated here as each tradition's view."},
  null,
  {site:"city", status:"draft",
   claim:"The First Crusade took Jerusalem on 15 July 1099 and massacred much of its Muslim and Jewish population; it was the capital of the Latin Kingdom of Jerusalem until 1187. About 1170 a Jewish traveller found a small fortified city with three walls, many peoples, and some 200 Jews living below the Tower of David.",
   quote:"ומשם שלש פרסאות לירושלם היא עיר קטנה ובצורה תחת שלש חומות ואנשים בה הרבה. וקוראים להם הישמעאלים יעקוביין וארמים ויוונים וגורגרים ופרנקוש ומכל לשונות הגוים … והם כמו מאתים יהודים דרים תחת מגדל דוד בפאת המדינה", rtl:"he",
   trans:"From there it is three parasangs to Jerusalem, a small city, fortified by three walls. It is full of people, whom the Muslims call Jacobites, Syrians, Greeks, Georgians and Franks, and of people of all tongues … and there are about 200 Jews, who live under the Tower of David in a corner of the city", transNote:"literal translation; Adler's English (p. 22): ‘There are about 200 Jews who dwell under the Tower of David in one corner of the city’",
   where:"Benjamin of Tudela, Travels (c. 1170), ed. M. N. Adler (1907), Hebrew p. 23, English p. 22. One manuscript (R) has another number for the 200 Jews (Adler's note 26; its reading uncertain).",
   also:[{quote:"Anno milleno centeno quominus uno, / Virginis a partu Domini qui claruit ortu, / Quindecies Iulio iam Phoebi lumine tacto, / Iherusalem Franci capiunt virtute potenti",
     trans:"In the year one thousand one hundred less one from the birth of the Lord from the Virgin, when the light of the sun had touched July fifteen times, the Franks took Jerusalem by mighty force", transNote:"literal translation; Latin from the OCR text of Hagenmeyer, page image to check",
     where:"Fulcher of Chartres, Historia Hierosolymitana I.30.1, ed. H. Hagenmeyer (1913), pp. 306–307. Ibn al-Athīr gives the same day: ‘ضحوة نهار الجمعة لسبع بقين من شعبان’, ‘in the forenoon of Friday, with seven nights of Shaʿbān remaining’ (22 Shaʿbān 492 = 15 July 1099; al-Kāmil, year 492)."}],
   more:["The killing. The Gesta Francorum (ch. XXXVIII.4 in Hagenmeyer, 1890, pp. 464–467; X.38 in Hill): ‘ibique talis occisio fuit, ut nostri in sanguine illorum pedes usque ad cavillas mitterent’, ‘there was such slaughter that our men waded in their blood up to their ankles’. Fulcher (I.27.13, p. 301) says ‘in quo etiam templo X milia fere decollati sunt’, ‘in this temple about 10,000 were beheaded’. Ibn al-Athīr: ‘وقتل الفرنج، بالمسجد الأقصى، ما يزيد على سبعين ألفا’, ‘the Franks killed more than seventy thousand in al-Aqsa mosque’. Modern estimates are much lower (B. Z. Kedar, Crusades 3, 2004).", "The Dome of the Rock became the Templum Domini and al-Aqsa the seat of the Templars (to cite)."],
   alt:""},
  null,
  {site:"city", status:"draft",
   claim:"Saladin retook Jerusalem on 2 October 1187. Apart from a crusader interval (1229–1244), it was Muslim-ruled from then on; under the Mamluks it was a city of religious schools and endowments around the Haram. In 1326 Ibn Baṭṭūṭa found its walls pulled down.",
   quote:"وكان الملك الصالح الفاضل صلاح الدين ابن ايوب جزاه الله عن الاسلام خيرا لما فتح هذه المدينة هدم بعض سورها ثم استنقض الملك الظاهر هدمه خوفا ان يقصدها الروم فيتمنعوا بها", rtl:"ar",
   trans:"The good and excellent king Saladin son of Ayyub, may God reward him for Islam, when he conquered this city, pulled down part of its wall; then al-Malik al-Ẓāhir completed its demolition, for fear that the Rūm (the Franks) would make for it and hold out in it", transNote:"literal translation; the editors' gloss ‘(Beïbars)’ for al-Malik al-Ẓāhir is not in the Arabic",
   where:"Ibn Baṭṭūṭa, Tuḥfat al-nuẓẓār (dictated 1355; visit of 1326), ed. C. Defrémery and B. R. Sanguinetti, Voyages d'Ibn Batoutah I (1853), pp. 120–121.",
   also:[{quote:"وسلمت المدينة يوم الجمعة السابع والعشرين من رجب، وكان يوما مشهودا، ورفعت الأعلام الإسلامية على أسوارها", rtl:"ar",
     trans:"The city was surrendered on Friday the twenty-seventh of Rajab; it was a memorable day, and the banners of Islam were raised on its walls", transNote:"literal translation; 27 Rajab 583 = 2 October 1187",
     where:"Ibn al-Athīr, al-Kāmil fī l-taʾrīkh, year 583 (digital edition, vol. 10; printed page to check)."}],
   more:[ "Mujīr al-Dīn, al-Uns al-jalīl (1496), the great Mamluk description of Jerusalem (to quote).", "Naḥmanides' letter of 1267 on the few Jews he found in Jerusalem (Hebrew to quote)."],
   alt:"Who pulled down the walls. Ibn Baṭṭūṭa says Saladin began and al-Malik al-Ẓāhir finished. Mujīr al-Dīn (1496) names al-Muʿaẓẓam ʿĪsā, who ‘expédia des carriers et des mineurs, qui commencèrent à la détruire en l'année 616’ (1219) (French of H. Sauvaire, 1876, pp. 85–86; Arabic to check)."},
  null,
  null,
  {site:"city", status:"draft",
   photo:{src:FP+"J%C3%A9rusalem%2C_Porte_de_Jaffa%2C_Inscription_MET_DP131356.jpg?width=960", caption:"The Ottoman foundation inscription over the Jaffa Gate, photographed by Auguste Salzmann, 1854.", credit:"Auguste Salzmann, The Metropolitan Museum of Art, CC0", href:C+"Jérusalem,_Porte_de_Jaffa,_Inscription_MET_DP131356.jpg"},
   claim:"Under Ottoman rule, from 1516, Sultan Süleyman the Magnificent rebuilt the walls of Jerusalem (1537–1541); they still enclose the Old City. Building inscriptions in his name stand over the gates.",
   quote:"أمر بإنشاء هذا السور المبارك مولانا سلطان الملك الأعظم والخاقان المكرّم سلطان الروم والعرب والعجم السلطان سليمان بن سليم خان خلّد الله ملكه وسلطانه بتأريخ فى شهر جمادى الأوّل من شهور سنة خمس وأربعين وتسعمائة", rtl:"ar",
   trans:"The building of this blessed wall was ordered by our master the sultan, the greatest king, the honoured khāqān, sultan of the Rūm, the Arabs and the Persians, Sultan Süleyman son of Selim Khan, may God make his rule and sultanate eternal, dated in the month of Jumādā I of the year 945", transNote:"literal translation; van Berchem dates it ‘octobre 1538’",
   where:"Jaffa Gate (Bāb al-Khalīl), Jerusalem: M. van Berchem, Matériaux pour un Corpus Inscriptionum Arabicarum II/1 (1922), no. 124, p. 440. The Damascus Gate inscription (no. 120, p. 438) is dated 944. Photograph: A. Salzmann, 1854, Metropolitan Museum of Art (DP131356).",
   more:["From the 1860s new neighbourhoods were built outside the walls (Mishkenot Sha'ananim, 1860; the Russian Compound; the American Colony; Arab quarters such as Sheikh Jarrah) (to cite).", "Ottoman census figures for Jerusalem in the 19th century (to cite; the figures are debated)."],
   alt:""},
  {site:"city", status:"draft",
   photo:{src:FP+"Ottoman_surrender_of_Jerusalem_restored.jpg?width=960", caption:"9 December 1917: the mayor of Jerusalem, Ḥusayn Salīm al-Ḥusaynī, with a white flag, comes out to surrender the city to British soldiers.", credit:"Lewis Larsson (American Colony), public domain", href:C+"Ottoman_surrender_of_Jerusalem_restored.jpg"},
   claim:"The Ottoman army left Jerusalem, and the city surrendered to the British on 9 December 1917; Allenby entered it on foot two days later. Britain ruled it, and it was the capital of Mandate Palestine.",
   quote:"These operations isolated Jerusalem, and at about noon the enemy sent out a parlementaire and surrendered the city.",
   transNote:"original English (checked against the Gazette); the paragraph ends ‘At noon on the 11th I made my official entry into Jerusalem.’",
   where:"General Allenby's despatch of 16 December 1917, Supplement to the London Gazette, 25 January 1918 (issue 30492), p. 1194, para. 23.",
   also:[{quote:"Jerusalem: Mohammedans 13,413; Jews 33,971; Christians 14,699; Druses 6; Hindus 484; Sikhs 5; Total 62,578",
     transNote:"figures from the table",
     where:"Census of Palestine 1922, ed. J. B. Barron, Table III, p. 6. In 1931: 90,503 persons (New City 65,320; Old City 25,183), of them Moslems 19,894, Jews 51,222, Christians 19,335 (Census of Palestine 1931, ed. E. Mills, p. 40)."}],
   more:["Allenby's proclamation in Jerusalem, 11 December 1917, and the Ottoman governor Izzet Bey's surrender letter (texts to quote)."],
   alt:"December 1917 marks the British military occupation. Civil government began in 1920, and the Mandate formally took effect in 1923."},
  null,
  {site:"city", status:"draft", contested:true,
   claim:"The 1948 war divided Jerusalem. Israel held the west and declared it its capital; Jordan held the east, with the Old City and its holy places. The 1949 armistice fixed the line, without deciding anyone's claims. Jews were not able to reach the Western Wall in these years.",
   quote:"In the Jerusalem sector, the Armistice Demarcation Lines shall correspond to the lines defined in the 30 November 1948 Cease-Fire Agreement for the Jerusalem area",
   transNote:"original English",
   where:"Israel–Jordan General Armistice Agreement, Rhodes, 3 April 1949, Article V.1(b). Text: The Avalon Project (Yale Law School).",
   also:[{quote:"It is also recognized that no provision of this Agreement shall in any way prejudice the rights, claims and positions of either Party hereto in the ultimate peaceful settlement of the Palestine question",
     transNote:"original English", where:"Same agreement, Article II.2."}],
   more:["UN General Assembly resolution 181 (1947), Part III.A: ‘The City of Jerusalem shall be established as a corpus separatum under a special international regime and shall be administered by the United Nations.’ Resolution 303 (IV) (1949), para. 1, restated ‘its intention that Jerusalem should be placed under a permanent international regime’.", "The armistice (Article VIII.2) also provided for ‘free access to the Holy Places and cultural institutions and use of the cemetery on the Mount of Olives’; in practice Jews did not reach the Western Wall in 1949–67 (to document).", "Israel's Knesset moved to West Jerusalem and declared it the capital (December 1949–January 1950; text to quote). Jordan annexed the West Bank, East Jerusalem included, in April 1950 (see the Bethlehem map). Each side's statements of 1949–50 are still to quote."],
   alt:"Who says what. Israelis remember the siege of Jewish Jerusalem and the loss of the Jewish Quarter of the Old City in 1948; Palestinians remember the loss of the Arab neighbourhoods of West Jerusalem (Katamon, Talbiyeh, Baqʿa and others) and of Deir Yassin. Most states recognized neither side's sovereignty in Jerusalem, in line with the UN's international plan."},
  null,
  {site:"city", status:"draft", contested:true,
   claim:"Israel took East Jerusalem, with the Old City, in the June 1967 war, applied its law there and enlarged the municipal borders; in 1980 a Basic Law declared the whole city its capital. The UN Security Council declared that law null and void. The Palestinians claim Jerusalem (East Jerusalem in the two-state framework) as the capital of the State of Palestine.",
   quote:"Jerusalem, complete and united, is the capital of Israel.",
   transNote:"English as on the Jewish Virtual Library",
   where:"Basic Law: Jerusalem, Capital of Israel, 30 July 1980, section 1.",
   also:[{quote:"Affirms that the enactment of the \"basic law\" by Israel constitutes a violation of international law and does not affect the continued application of the Geneva Convention relative to the Protection of Civilian Persons in Time of War, of 12 August 1949, in the Palestinian and other Arab territories occupied since June 1967, including Jerusalem",
     transNote:"original English", where:"UN Security Council resolution 478, 20 August 1980, para. 2 (14 votes to none, the United States abstaining). Text: UN UNISPAL."},
     {quote:"The Palestine National Council hereby declares, in the Name of God and on behalf of the Palestinian Arab people, the establishment of the State of Palestine in the land of Palestine with its capital at Jerusalem.",
     transNote:"official English translation as circulated at the UN (A/43/827); Arabic: ‘…وعاصمتها القدس الشريف’", where:"Declaration of Independence of the State of Palestine, Palestine National Council, Algiers, 15 November 1988. Text: UN UNISPAL. The Palestinian Authority's Amended Basic Law (2003), art. 3: ‘القدس عاصمة فلسطين’, ‘Jerusalem is the capital of Palestine’."},
     {quote:"Jerusalem is not, in any part, 'occupied territory'; it is the sovereign capital of the State of Israel",
     transNote:"original English, Israel's position as quoted by the International Court of Justice",
     where:"Israel's letter to the UN (S/21919, 31 October 1990, para. 3), quoted in the ICJ Advisory Opinion of 19 July 2024, para. 163 (UN A/78/968)."},
     {quote:"that the State of Israel's continued presence in the Occupied Palestinian Territory is unlawful;",
     transNote:"original English",
     where:"ICJ Advisory Opinion of 19 July 2024, para. 285(3), by eleven votes to four (Vice-President Sebutinde, Judges Tomka, Abraham and Aurescu against). Para. 138 describes how Israeli law has been applied in East Jerusalem since 1967. In 2004 the Court said ‘all these territories (including East Jerusalem) remain occupied territories’ (ICJ press summary of the Wall opinion; para. 78 to quote)."}],
   more:["Israeli law: the Law and Administration Ordinance, s. 11B (1967): ‘המשפט, השיפוט והמינהל של המדינה יחולו בכל שטח של ארץ־ישראל שהממשלה קבעה בצו’, ‘The law, jurisdiction and administration of the State shall apply in any area of the Land of Israel that the Government has set by order’. The Protection of Holy Places Law (1967), s. 1, protects ‘the freedom of access of the members of the different religions to the places sacred to them’ (‘בחופש הגישה של בני הדתות אל המקומות המקודשים להם’).", "United States, Proclamation 9683 (6 December 2017): ‘the United States recognizes Jerusalem as the capital of the State of Israel’; ‘The specific boundaries of Israeli sovereignty in Jerusalem are subject to final status negotiations between the parties.’ The embassy moved in 2018.", "UN General Assembly resolution ES-10/19 (21 December 2017), para. 1: ‘any decisions and actions which purport to have altered the character, status or demographic composition of the Holy City of Jerusalem have no legal effect, are null and void’, and calls on states not to set up embassies there. The vote is given as 128 or 129 in favour, 9 against, 35 abstentions (to check against the UN record)."],
   alt:"Who says what. Israel's governments hold that united Jerusalem is Israel's eternal capital and that Jews have the right to live anywhere in it. The Palestinian leadership, the UN, the International Court of Justice (2004, 2024) and most states regard East Jerusalem as occupied territory and Israeli settlement there as illegal; Palestinians claim it as their capital. A few states (among them the United States since 2017) recognize Jerusalem as Israel's capital, most without stating its borders."}
];

// The Temple Mount / al-Haram al-Sharif. The names of both traditions are given together.
const MOUNT_1967 = {
  where:"Treaty of Peace between Israel and Jordan, 26 October 1994, Article 9(2). The Temple Mount / al-Haram al-Sharif (al-Aqsa Mosque compound), Jerusalem.",
  contested:true,
  quote:"Israel respects the present special role of the Hashemite Kingdom of Jordan in Muslim Holy shrines in Jerusalem. When negotiations on the permanent status will take place, Israel will give high priority to the Jordanian historic role in these shrines.",
  transNote:"original English",
  also:[{quote:"Israel will continue to enforce its longstanding policy: Muslims pray on the Temple Mount; non-Muslims visit the Temple Mount.",
    transNote:"original English (from a copy of the statement; the gov.il page to check)",
    where:"Statement of the Israeli Prime Minister's Office, 24 October 2015, which also ‘re-affirms its commitment to upholding unchanged the status quo of the Temple Mount, in word and in practice’."},
   {quote:"the entire 144-dunum Al-Aqsa Mosque is a pure place of worship for Muslims",
    transNote:"original English, as reported by the Petra news agency",
    where:"Jordan's foreign ministry spokesman, 12 April 2026, who added that the Jerusalem Waqf ‘holds the exclusive legal authority to manage the mosque's affairs and regulate entry to the site’ and that ‘Israel has no sovereignty over Jerusalem and its holy sites’."}],
  more:["After June 1967 Israel left the administration of the compound with the Islamic Waqf; the area in front of the Western Wall was cleared (the Mughrabi quarter demolished, June 1967) and became the Western Wall plaza (sources still to find).", "The 1994 treaty text is Article 9(2) of the Israel–Jordan Treaty of Peace (the quote above)."],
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
    ...perPeriod(1967, 2027, {name:"Silwan / City of David (contested)", state:"ruin", blurb:"A Palestinian neighbourhood (Silwan, Wadi Hilweh) and an Israeli archaeological park (the City of David), run by the Elad foundation since the 1990s; contested.",
      anchor:{status:"draft", contested:true,
        quote:"At the City of David Foundation, we are dedicated to revealing and preserving the birthplace of Jerusalem, transforming it into a premier national tourist center.",
        transNote:"original English",
        where:"The City of David Foundation (Ir David, Elad), ‘About City of David’, cityofdavid.org.il (seen 10 December 2026). It calls the site ‘A city born approximately 3,000 years ago as the capital of Israel on a small hill’.",
        also:[{quote:"Once upon a time, where you're standing right now, there was a small valley called Wadi Hilwah, part of the large Silwan village.",
          transNote:"original English",
          where:"Wadi Hilweh Information Center (Silwan), pamphlet ‘The Story Behind the Tourist Site’ (c. 2010), pp. 1–2, which goes on: ‘In practice, Elad feverishly worked to gain ownership of houses and lands in the village and particularly in Wadi Hilwah neighborhood.’"}],
        more:["In July 2024 a Jerusalem court ordered the Wadi Hilweh Information Center demolished (as reported by Peace Now; the ruling itself to see). Supreme Court rulings on Baṭn al-Hawa and al-Bustan are still to quote."],
        alt:"Who says what. Elad and the Israeli authorities present the site as the birthplace of Jerusalem and a national heritage site. The residents' center describes a Palestinian neighbourhood whose houses and land Elad has worked to acquire. Each in its own words above."}})
  ]},
  {id:"mount", at:MOUNT, side:"right", phases:[
    {from:-950, to:-586, name:"The Temple of YHWH (First Temple)", state:"active", blurb:"The temple of the kings of Judah, on the hill north of the City of David.", basis:"The Bible (1 Kings 6–8); an ostracon from Arad (no. 18) ends ‘בית יהוה הא ישב’, ‘he is staying in the house of YHWH’; Y. Aharoni read this as the Jerusalem Temple, others as the Arad shrine. No remains of the building have been excavated."},
    {from:-586, to:-515, name:"Temple site (in ruins)", state:"ruin", blurb:"The Temple destroyed by the Babylonians.", basis:"2 Kings 25:9 (see the Iron Age card)."},
    {from:-515, to:-332, name:"The Second Temple", state:"active", blurb:"The rebuilt Temple.", basis:"Ezra 6:15 (Aramaic): ‘וְשֵׁיצִיא בַּיְתָה דְנָה עַד יוֹם תְּלָתָה לִירַח אֲדָר דִּי־הִיא שְׁנַת־שֵׁת לְמַלְכוּת דָּרְיָוֶשׁ מַלְכָּא’, ‘And this house was finished on the third day of the month Adar, which was in the sixth year of the reign of Darius the king’ (JPS 1917)."},
    {from:-332, to:-63, name:"The Temple", state:"active", blurb:"The Temple, desecrated in 167 and rededicated in 164 BCE."},
    {from:-63, to:70, name:"Herod's Temple", state:"active", blurb:"The Temple on Herod's enlarged platform."},
    {from:70, to:324, name:"The Temple Mount (in ruins)", state:"ruin", blurb:"The Temple destroyed by Rome in 70 CE.", basis:"Josephus, War 6.435 (see the Roman card)."},
    {from:324, to:637, name:"The Temple Mount (in ruins)", state:"ruin", blurb:"The platform left in ruins in the Christian city.", basis:"The Bordeaux Pilgrim (333) on the Temple site: ‘Sunt ibi et statuae duae Adriani, est et non longe de statuas lapis pertusus, ad quem ueniunt Iudaei singulis annis et unguent eum et lamentant se cum gemitu’, ‘There are two statues of Hadrian, and not far from them a pierced stone, to which the Jews come every year, anoint it and lament with groans’ (Geyer, CSEL 39, p. 22)."},
    {from:637, to:1099, name:"al-Haram al-Sharif: Dome of the Rock and al-Aqsa", state:"active", blurb:"The Dome of the Rock (691/2) and al-Aqsa mosque on the old Temple platform.", basis:"The Dome of the Rock's dated inscription (see the Early Islamic card)."},
    {from:1099, to:1187, name:"Templum Domini", state:"active", blurb:"The Dome of the Rock made a church; al-Aqsa the seat of the Templars."},
    ...perPeriod(1187, 1948, {name:"al-Haram al-Sharif (the Temple Mount)", state:"active", blurb:"The Muslim sanctuary, closed to non-Muslims for most of this time; Jews pray at the Western Wall outside it.", basis:"To anchor (Mujīr al-Dīn; Ottoman firmans on the Western Wall)."}),
    {from:1948, to:1967, name:"al-Haram al-Sharif (the Temple Mount)", state:"active", blurb:"Under Jordanian rule; Jews have no access to the Western Wall.", basis:"To anchor."},
    {from:1967, to:2027, name:"Temple Mount / al-Haram al-Sharif (contested)", state:"active", blurb:"Under Israeli control, administered by the Islamic Waqf; Jews pray at the Western Wall below.", anchor:MOUNT_1967}
  ]},
  {id:"sepulchre", at:SEP, side:"left", phases:[
    {from:335, to:637, name:"Church of the Holy Sepulchre", state:"active", blurb:"Constantine's basilica over the tomb of Jesus, dedicated in 335.", basis:"Eusebius, Life of Constantine 3.25–40 (to quote); the Madaba Map (see the Byzantine card)."},
    ...perPeriod(637, 1099, {name:"Church of the Holy Sepulchre", state:"active", blurb:"The church, damaged in 614 and destroyed by the caliph al-Ḥākim in 1009, rebuilt in the 1040s.", basis:"al-Muqaddasī (985) calls it ‘قبّة القمامة’, the dome of the Qumāma (BGA III p. 159). Ibn al-Athīr puts al-Ḥākim's order to destroy it under 398 AH (1007/8); Yaḥyā of Antioch has 400 AH (1009) (to quote)."}),
    {from:1099, to:1187, name:"Church of the Holy Sepulchre", state:"active", blurb:"Rebuilt by the crusaders, consecrated in 1149."},
    ...perPeriod(1187, 2027, {name:"Church of the Holy Sepulchre", state:"active", blurb:"Shared by several churches under the Ottoman status quo (1757, 1852); its keys held by Muslim families.", basis:"To anchor (the firmans of 1757 and 1852)."})
  ]},
  {id:"city", at:CITY, side:"left", phases:[
    {from:135, to:324, name:"Aelia Capitolina", state:"active", blurb:"Hadrian's Roman colony, on the line of today's Old City.",
     anchor:{status:"draft",
       photo:{src:FP+"Hadrian_founder_Aelia_Capitolina.jpg?width=960", caption:"City coin of Aelia Capitolina showing the founder ploughing the city's boundary, with the legend COL AEL CAPIT COND (‘the colony Aelia Capitolina founded’).", credit:"Classical Numismatic Group, CC BY-SA 2.5", href:C+"Hadrian_founder_Aelia_Capitolina.jpg"},
       quote:"ἐς δὲ τὰ Ἱεροσόλυμα πόλιν αὐτοῦ ἀντὶ τῆς κατασκαφείσης οἰκίσαντος, ἣν καὶ Αἰλίαν Καπιτωλῖναν ὠνόμασε, καὶ ἐς τὸν τοῦ ναοῦ τοῦ θεοῦ τόπον ναὸν τῷ Διὶ ἕτερον ἀντεγείραντος πόλεμος οὔτε μικρὸς οὔτ' ὀλιγοχρόνιος ἐκινήθη",
       trans:"At Jerusalem he founded a city in place of the one which had been razed to the ground, naming it Aelia Capitolina, and on the site of the temple of the god he raised a new temple to Jupiter. This brought on a war of no slight importance nor of brief duration", transNote:"English of E. Cary (Loeb, vol. 8, p. 447)",
       where:"Cassius Dio 69.12.1–2, known only from Xiphilinus' 11th-century epitome, not Dio's own text: ed. U. P. Boissevain III (1901), p. 232, ll. 14–19. The coin type: Meshorer, Aelia Capitolina no. 2.",
       also:[{quote:"ἡ μετέπειτα συστᾶσα Ῥωμαϊκὴ πόλις τὴν ἐπωνυμίαν ἀμείψασα, εἰς τὴν τοῦ κρατοῦντος Αἰλίου Ἀδριανοῦ τιμὴν Αἰλία προσαγορεύεται",
         trans:"the Roman city which subsequently arose changed its name and was called Ælia, in honor of the emperor Ælius Adrian", transNote:"English of A. C. McGiffert (NPNF)",
         where:"Eusebius, Church History 4.6.4 (early 4th century), after the revolt; in 4.6.3, citing Aristo of Pella, he says Jews were barred from entering the district."}],
       alt:"Did the foundation cause the Bar Kokhba revolt or follow it? Dio (in Xiphilinus) puts the foundation first and makes it the cause; Eusebius puts the renaming after the revolt. W. Eck (JRS 89, 1999) argues from the coins for a foundation before the revolt (to quote)."}},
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
   quote:"iri u₂-ru-sa#-lim#{ki}", trans:"the town of Urusalim", where:"Amarna letter EA 289, obverse 14 (CDLI P271091)"},
  {form:"Ursalimmu", lang:"Akkadian (Assyrian)", when:"701 BCE",
   quote:"URU.ur-sa-li-im-mu URU LUGAL-ti-šú", trans:"the city Jerusalem, his royal city", where:"Sennacherib's prism, iii 28 (RINAP 3, 22)"},
  {form:"יְרוּשָׁלַ͏ִם Yerushalayim", lang:"Hebrew", when:"Biblical to today", rtl:"he",
   quote:"לְכוּ וְנִבְנֶה אֶת־חוֹמַת יְרוּשָׁלַ͏ִם", trans:"come and let us build up the wall of Jerusalem", where:"Nehemiah 2:17",
   note:"Often read as ‘foundation of (the god) Shalem’ (who says so, to cite). The Bible also calls the city Zion, Salem (Psalm 76:3) and Jebus."},
  {form:"Ἱεροσόλυμα Hierosolyma", lang:"Greek", when:"Hellenistic and Roman",
   quote:"Ἑάλω μὲν οὕτως Ἱεροσόλυμα", trans:"thus was Jerusalem taken", where:"Josephus, War 6.435",
   note:"The Greek form is made to sound like hieros, ‘holy’. The Septuagint uses Ἰερουσαλήμ. Josephus (War 6.438) says its founder ‘Ἱεροσόλυμα τὴν πόλιν προσηγόρευσεν Σόλυμα καλουμένην πρότερον’, ‘called the city Hierosolyma, which was formerly called Solyma’."},
  {form:"Aelia Capitolina", lang:"Latin", when:"From c. 135 CE",
   quote:"Αἰλία προσαγορεύεται", trans:"it is called Aelia", where:"Eusebius, Church History 4.6.4; coins read COL AEL CAPIT (see the Old City spot)",
   note:"Hadrian's colony, named for his family (Aelius) and for Jupiter Capitolinus."},
  {form:"إيلياء Īliyāʾ / بيت المقدس Bayt al-Maqdis", lang:"Arabic", when:"From the 7th c.", rtl:"ar",
   quote:"بَيْتُ المَقْدِس ليس فى مدائن الكور اكبر منها", trans:"Bayt al-Maqdis: among the provincial towns none is larger", where:"al-Muqaddasī (985), BGA III p. 165",
   note:"Īliyāʾ is from Aelia; Bayt al-Maqdis, ‘the house of holiness’, echoes Hebrew Beit ha-Miqdash, ‘the Temple’."},
  {form:"القدس al-Quds", lang:"Arabic", when:"From the Middle Ages to today", rtl:"ar",
   quote:"وعاصمتها القدس الشريف", trans:"and its capital is noble al-Quds", where:"Palestinian Declaration of Independence (1988)",
   note:"‘The Holy’. When al-Quds became the usual name is still to anchor (earliest dated use to cite)."}
];
const NAME_MORE = [
  "Al-Muqaddasī (‘the Jerusalemite’), the geographer quoted on the Early Islamic card, takes his name from the city.",
  "Many places in Jerusalem carry two or more names: the Temple Mount / al-Haram al-Sharif; the Western Wall / al-Buraq Wall; the Tower of David / the Citadel (al-Qalʿa)."
];
const NAME_ALT = "The meaning of the name is debated: ‘foundation of Shalem’ (a West Semitic god) is the usual reading; Jewish tradition reads it as ‘city of peace’ (shalom), and Genesis Rabbah 56:10 combines Abraham's ‘Yir'eh’ (Genesis 22:14) with ‘Shalem’ (Genesis 14:18): ‘אֶלָּא הֲרֵינִי קוֹרֵא אוֹתוֹ יְרוּשָׁלַיִם כְּמוֹ שֶׁקָּרְאוּ שְׁנֵיהֶם, יִרְאֶה שָׁלֵם, יְרוּשָׁלַיִם’, ‘rather I shall call it Jerusalem, as both called it: Yir'eh Shalem, Yerushalayim’. The ‘Shalem’ reading is still to cite.";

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
