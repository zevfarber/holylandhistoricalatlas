// Tiberias: city data for the shared beta atlas map. Started 9 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the town existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" have not been seen in the original edition yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
// Tiberias is a founded city: Herod Antipas built it about 20 CE beside the hot-spring village of Hammath (Ammathous).
// The Roman and Byzantine city lay south of today's old city, towards Hammat; the medieval and Ottoman walled town is the old city by the lake.
// 17 Dec 2026: tiberias-2 (Grok) applied: anchors for 1187 (ʿImād al-Dīn, Ibn al-Athīr, Ernoul) and c. 1650–1665 (de Bruyn 1682, Nau). 1938: no departure found. 1948 Arab account: leads only.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Roman",           from:-63,   to:324,   ruler:"Rome, through Herod's family (Antipas), then Roman governors", tint:"#d8a898", note:"Herod Antipas, ruler of Galilee, founds Tiberias on the lake about 20 CE and names it for the emperor Tiberius, beside the hot springs of Hammath. After 135 CE it becomes a centre of Jewish learning."},
  {name:"Byzantine",       from:324,   to:637,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"A largely Jewish city and seat of the Jewish patriarchs; the Jerusalem Talmud is usually held to have been compiled here; synagogues with mosaic floors at Hammat; churches too."},
  {name:"Early Islamic",   from:637,   to:1099,  ruler:"The caliphates", tint:"#a6cdb0", note:"Ṭabariyya, the capital of the province of al-Urdunn (Jordan). The Masoretes of Tiberias fix the vowels and accents of the Hebrew Bible."},
  {name:"Crusader",        from:1099,  to:1187,  ruler:"Kingdom of Jerusalem (Principality of Galilee)", tint:"#e5c686", note:"The seat of the crusader Principality of Galilee. Saladin's army takes the town in July 1187, just before the battle of Hattin."},
  {name:"1187",            from:1187,  to:1188,  exactFrom:true, ruler:"Saladin (Ayyubid)", tint:"#d6c2a0", note:"After the battle of Hattin (4 July 1187) the citadel of Tiberias, held by Countess Eschiva, surrenders to Saladin, the next day by the Arabic sources. Under safe-conduct she leaves with her people and goods for Tripoli; the town is resettled with Muslims. No numbers are given."},
  {name:"Ayyubid–Mamluk",  from:1188,  to:1516,  ruler:"Ayyubids, then the Mamluk Sultanate", tint:"#cdb8a2", note:"Muslim-ruled from 1187; by the 14th century a much shrunken town by the lake, known for its hot baths."},
  {name:"Ottoman",         from:1516,  to:1660,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"Rebuilt in the 1560s under Joseph Nasi; a town of Jews and Muslims, one of the Jews' four holy cities."},
  {name:"c. 1650–1665",    from:1660,  to:1661,  ruler:"Ottoman Empire; local powers at war", tint:"#d6c2a0", note:"Tiberias' Jewish community leaves, sometime between about 1650 and 1665; the town shrinks to a small, half-empty place. A traveller of 1682 blames ‘the Turks’' extortion; later historians name the Druze in the fighting of 1660, the year Safed was sacked. The exact year is not known."},
  {name:"Ottoman",         from:1661,  to:1918,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"Walled again in the 18th century by Ẓāhir al-ʿUmar, who invites Jews to resettle (1740s); a town of Jews and Muslims. Badly hit by the earthquake of 1837."},
  {name:"British",         from:1918,  to:1948,  ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Occupied by British and Australian forces in September 1918. Under the Mandate a mixed town, with a Jewish majority."},
  {name:"1948",            from:1948,  to:1949,  exact:true, ruler:"End of the British Mandate; Israel (the 1948 events contested)", tint:"#d6c2a0", note:"In April 1948, during the fighting before the end of the Mandate, the Arab population of Tiberias leaves under British escort (18 April). How this is told differs."},
  {name:"Israel",          from:1949,  to:2026,  ruler:"Israel", tint:"#b4c6e0", note:"Part of Israel since 1948; most of the old Arab quarter is later demolished. A Jewish town and a resort on the lake."},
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
  {site:"roman", status:"draft",
   photo:{src:FP+"Monnaie_-_Bronze%2C_Tib%C3%A9rias%2C_Jud%C3%A9e%2C_H%C3%A9rode_Antipas_-_btv1b104411089_(1_of_2).jpg?width=960", caption:"Bronze coin of Herod Antipas, struck at Tiberias in his year 34 (30/31 CE): the city's name, ΤΙΒΕ/ΡΙΑ/Ϲ, inside a wreath. A later issue, not a founding-year coin.", credit:"Bibliothèque nationale de France (btv1b104411089), public domain", href:C+"Monnaie_-_Bronze,_Tibérias,_Judée,_Hérode_Antipas_-_btv1b104411089_(1_of_2).jpg"},
   shows:"Antipas founded the city and named it after the emperor, as Josephus tells; coins with its name were being struck by 20/21 CE.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Antiquities, 28 Dec 2026.", claim:"Herod Antipas, the ruler of Galilee under Rome, founded Tiberias on the western shore of the lake about 20 CE and named it for the emperor Tiberius. Josephus says it was built over many graves, so that observant Jews held it unclean, and that the hot springs lay nearby in a village called Ammathous (Hammath).",
   quote:"Ἡρώδης δὲ ὁ τετράρχης, ἐπὶ μέγα γὰρ ἦν τῷ Τιβερίῳ φιλίας προελθών, οἰκοδομεῖται πόλιν ἐπώνυμον αὐτῷ Τιβεριάδα τοῖς κρατίστοις ἐπικτίσας αὐτὴν τῆς Γαλιλαίας ἐπὶ λίμνῃ τῇ Γεννησαρίτιδι. θερμά τε οὐκ ἄπωθέν ἐστιν ἐν κώμῃ, Ἀμμαθοὺς ὄνομα αὐτῇ.",
   trans:"And now Herod the tetrarch, who was in great favor with Tiberius, built a city of the same name with him, and called it Tiberias. He built it in the best part of Galilee, at the lake of Gennesareth. There are warm baths at a little distance from it, in a village named Emmaus.", transNote:"English of W. Whiston (1737), via Perseus; Whiston's ‘Emmaus’ is Ἀμμαθούς, Ammathous (Hammath)",
   where:"Josephus, Jewish Antiquities 18.36 (written c. 93 CE). Greek: ed. B. Niese (via Perseus). In 18.38 he adds that the city was built where ‘many sepulchers were to be here taken away’, against Jewish law. The coin in the photo: BnF, Cabinet des médailles, AA.GR.19052 (10.73 g). The BnF record reads ‘TIBE PIAC’ in a wreath and ‘ΗΡWΔΟΥ TETPAPXOY. Palme; L ΛΔ’ (year 34), dated ‘c. 30-31 après J.-C. (Hendin)’ (Hendin, Guide to Biblical Coins, 1996, no. 1208).",
   also:[{quote:"ΗΡΩΔΟΥ ΤΕΤΡΑΡΧΟΥ L ΚΔ · ΤΙΒΕΡΙΑϹ",
     trans:"Of Herod the tetrarch, year 24 · Tiberias", transNote:"the legends as given by RPC Online; translation of RPC",
     where:"Antipas' first coins of Tiberias, in four sizes: Roman Provincial Coinage I, nos. 4918–4921 (RPC Online), dated by RPC to AD 20/1. The usual basis for the founding date."}],
   more:["Who dates the founding when. Josephus gives no year; War 2.168 (‘Ἡρώδης δʼ ἐν μὲν τῇ Γαλιλαίᾳ Τιβεριάδα’) places it after Tiberius' accession in 14 CE. AD 20/1: RPC I, from the year-24 coins. 19 CE: W. Atrash (HA-ESI 122, 2010), Y. Zlotnik (Israel Numismatic Society, 2009), S. Marco and others (Geology 31, 2003). 18 CE: M. Avi-Yonah (IEJ 1, 1950–51), tied to Tiberius' 60th birthday; Britannica ‘around 18 CE’. A.D. 20: Anchor Bible Dictionary. The difference turns on when Antipas' year 1 began (4 or 4/3 BCE). A date between 17 and 21 CE is likely; any single year is a guess.", "Josephus, Life 65–66, on Antipas' palace in Tiberias, ‘which had the figures of living creatures in it’ and roofs ‘gilt with gold’, burned in 66 CE (Whiston).", "Excavated: the Roman city south of today's old city. W. Atrash: ‘A magnificent colonnaded street (Cardo Maximus) crossed the city from south to north; its two ends were adorned with monumental city gates’; the theatre's first phase is ‘Early Roman period (Stratum V; first century CE; the founding of Tiberias)’ (HA-ESI 122, 2010). The southern gate was excavated by G. Foerster in 1973. A stadium by the lake ‘was used until the third century CE’ (M. Hartal, HA-ESI 120, 2008).", "After the Bar Kokhba revolt (132–135 CE) the rabbinic academy and later the patriarchate moved to Tiberias (rabbinic sources, to cite)."],
   alt:""},
  {site:"roman", status:"draft",
   photo:{src:FP+"Hamat_Tiberias_zodiac_mosaic.jpg?width=960", find:true, caption:"The zodiac wheel of the synagogue floor at Hammat Tiberias, 4th century CE.", credit:"Itai, public domain", href:C+"Hamat_Tiberias_zodiac_mosaic.jpg"},
   shows:"A synagogue with a costly mosaic floor stood by the hot springs in the 4th century. The rabbis remembered Tiberias as the last stop of the Sanhedrin.", claim:"In the Byzantine period Tiberias was a largely Jewish city and the centre of Jewish learning in the Land of Israel, where the Jerusalem Talmud is usually held to have been compiled. At Hammat, its southern suburb by the hot springs, synagogues were rebuilt with mosaic floors.",
   where:"Synagogue of Hammat Tiberias (Stratum IIa, 4th century CE by the excavator), excavated by M. Dothan, 1961–1963 (Hammath Tiberias I, 1983; pages to cite). In place, Hamat Tiberias National Park. The floor's Greek dedication: ‘Σευῆ[ρος] θρεπτὸς τῶν λαμπροτάτων πατριαρχῶν ἐποίησεν· εὐλογία αὐτῷ· ἀμήν’, in Dothan's translation ‘Sever[os] disciple of the most illustrious patriarchs fulfilled (it). Blessings upon him. Amen.’ (Dothan 1983, p. 55, as quoted by the Posen Library; the Greek read from the published photo, to check against the edition).",
   also:[{quote:"וּמִבֵּית שְׁעָרִים לְצִפּוֹרִי, וּמִצִּפּוֹרִי לִטְבֶרְיָא. וּטְבֶרְיָא עֲמוּקָּה מִכּוּלָּן", rtl:"he",
     trans:"and from Beit She'arim to Tzippori, and from Tzippori to Tiberias; and Tiberias is the lowest of them all", transNote:"literal translation; text of the William Davidson edition (via Sefaria)",
     role:"tradition", where:"Babylonian Talmud, Rosh Hashanah 31b: the last stations of the Sanhedrin's wanderings. A rabbinic tradition; its history is a separate question."}],
   more:["The Jerusalem Talmud is usually held to have been redacted mostly in Tiberias, the seat of R. Yoḥanan's school; no ancient text says where it was compiled (a scholars' inference; S. Lieberman argued that tractate Neziqin came from Caesarea).", "A church in Tiberias: Epiphanius (c. 375) tells of Joseph the comes, who ‘began to build in Tiberias’, where ‘a very large temple… I think they called it the Hadrianeion’ stood unfinished, and ‘completed a small church’ (Panarion 30.12, ed. K. Holl, 1915, pp. 347–348: ‘ἄρχεται γοῦν ἐν Τιβεριάδι κτίζειν… μικρὰν ἐκκλησίαν ἀποτελέσας’).", "A church on Mount Berenice above the city, 6th century (Y. Hirschfeld, IAA Reports 22, 2004; pages to cite).", "The earthquake of 749 destroyed much of the city: ‘They were destroyed in the earthquake that struck in the year 749 CE’ (M. Hartal, HA-ESI 120, 2008); S. Marco and others, Geology 31 (2003), attribute the damage ‘to the earthquake of 18 January 749’."],
   alt:"The date of the Hammat floor is debated. M. Dothan, the excavator, dated the building to the first quarter of the 4th century, destroyed in 419; J. Magness (Dumbarton Oaks Papers 59, 2005, p. 9) finds that ‘Dothan's chronology… is too early’ and dates it to the late 4th–early 5th century."},
  {site:"town", status:"draft",
   shows:"In 985 Tiberias was the capital of its province, squeezed between mountain and lake. Al-Balādhurī preserves the terms on which it had surrendered.", claim:"Under the caliphs Ṭabariyya was the capital (qaṣaba) of the province of al-Urdunn (Jordan). In 985 the Jerusalem geographer al-Muqaddasī describes a long, narrow town between the mountain and the lake, with hot baths.",
   quote:"قصبة الأردن وبلد وادي كنعان موضوعة بين الجبل والبحيرة، فهي ضيقة كربة في الصيف مؤذية، طولها نحو من فرسخ بلا عرض، وسوقها من الدرب إلى الدرب، والمقابر على الجبل، بها ثماني حمامات بلا وقيد", rtl:"ar",
   trans:"The capital of al-Urdunn and the town of the valley of Canaan, set between the mountain and the lake. It is narrow, stifling and unpleasant in summer, about a farsakh long with no breadth; its market runs from gate to gate, and the graves are on the mountain. It has eight baths that need no fuel", transNote:"literal translation; ‘no fuel’: the baths are fed by the hot springs",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE), on Ṭabariyya. Checked against M. J. de Goeje, BGA III (1877), p. 161 ll. 1–5 (spelling differences only).",
   also:[{quote:"ففتح شرحبيل بن حسنة طبرية صلحا بعد حصار أيام على أن أمن أهلها على أنفسهم وأموالهم وأولادهم وكنائسهم ومنازلهم إلا ما جلوا عنه وخلوه واستثنى لمسجد المسلمين موضعا", rtl:"ar",
     trans:"Shurahbil ibn-Hasanah took Tiberias by capitulation after a siege of some days. He guaranteed for the inhabitants the safety of their lives, possessions, children, churches and houses with the exception of what they should evacuate and desert, setting aside a special spot for a Moslem mosque.", transNote:"English of P. K. Hitti, The Origins of the Islamic State (1916), pp. 178–179",
     where:"al-Balādhurī, Futūḥ al-buldān (9th century), on the conquest in the 630s; ed. de Goeje (1866), p. 116 (page from Hitti's margin, to check). He adds that the people later broke the treaty under ʿUmar and the town was taken again."}],
   more:["The Masoretes of Tiberias (Aaron ben Asher, 10th century): the Aleppo Codex. Whether its lost colophon names Tiberias is not yet confirmed (known only from 19th-century copies).", "The town of the caliphs was excavated south of the old city, with its Friday mosque (K. Cytryn-Silverman, ‘The Umayyad Mosque of Tiberias’, Muqarnas 26, 2009, pp. 37–61; wording to quote)."],
   alt:""},
  {site:"town", status:"draft",
   shows:"About 1170 a Jewish traveller found some fifty Jews in Tiberias. A Muslim and a Latin writer both date Saladin's attack on it to 2 July 1187.", claim:"The crusaders held Tiberias from 1099 as the seat of the Principality of Galilee. About 1170 a Jewish traveller found some fifty Jewish families there and the hot springs. Saladin's army took the town in July 1187, on the eve of Hattin.",
   quote:"ובטבריה כמו חמשים יהודים ובראשם ר' אברהם החוזה ור' מוכתר ור' יצחק. ושם מים חמי' נובעי' מתחת הקרקע וקוראין להם חמי טבריה", rtl:"he",
   trans:"In Tiberias there are about fifty Jews, at their head Rabbi Abraham the astronomer, Rabbi Mukhtar and Rabbi Isaac. There are hot waters there that bubble up from under the ground, which they call the hot springs of Tiberias", transNote:"literal translation. Adler's English (p. 28): ‘In Tiberias there are about fifty Jews, at their head being R. Abraham the astronomer, R. Muchtar, and R. Isaac. There are hot waters here, which bubble up from the ground, and are called the Hot Waters of Tiberias’",
   where:"Benjamin of Tudela, Travels (c. 1170), ed. M. N. Adler (1907), Hebrew p. 29, English p. 28.",
   also:[{quote:"ونزل جريدة إلى طبرية وقاتلها، ونقب بعض أبراجها، وأخذ المدينة عنوة في ليلة، ولجأ من بها إلى القلعة التي لها، فامتنعوا بها، وفيها صاحبتها، ومعها أولادها، فنهب المدينة وأحرقها", rtl:"ar",
     trans:"He went down with a light force to Tiberias, fought it, mined some of its towers, and took the town by storm in one night. Those in it took refuge in its citadel and held out there; in it was its lady with her children. He plundered the town and burned it", transNote:"literal translation",
     where:"Ibn al-Athīr, al-Kāmil fī l-taʾrīkh (13th century), on Thursday 23 Rabīʿ II 583 = 2 July 1187 (digital edition, vol. 10 pp. 21–22; printed page to check). After Hattin (4 July) the lady of Tiberias surrendered the citadel on safe-conduct (p. 26)."},
    {quote:"Secunda die mensis Julii, feria quinta, circumdata est civitas a sagittariis, et coeperunt pugnare… Capta est autem civitas atque succensa.",
     trans:"On the second day of July, a Thursday, the city was surrounded by archers and they began to fight… The city was taken and burned.", transNote:"literal translation; Latin from the OCR text, scan to check",
     where:"De expugnatione Terrae Sanctae libellus (late 12th century), ed. J. Stevenson, Rolls Series 66 (1875), p. 220."}],
   more:["The Old French Chronicle of Ernoul (ed. de Mas Latrie, 1871, pp. 457–459): the countess, wife of the count of Tripoli, was in Tiberias with no knight; Count Raymond advised letting it go: ‘Tabarie est moie, et si i est me feme et mes avoirs’ (‘Tiberias is mine, and my wife and my goods are there’).", "The crusader town lay north of the Roman–Byzantine city, roughly in today's old city (to cite)."],
   alt:""},
  {site:"town", status:"draft",
   shows:"Both sides tell that the lady of Tiberias surrendered her castle after Hattin and that lives were spared. The Muslim writers add that she left with her people and goods.", claim:"After Hattin the lady of Tiberias, who held the citadel, was granted safe-conduct for her people and property; she came out with them and went to Tripoli, and Tiberias was settled again with Muslims.",
   quote:"فأمّنها على أصحابها وأموالها، وخرجت بنسائها ورجالها ورحالها، وسارت الى طرابلس بلد زوجها القومص بمالها وحالها. وعادت طبرية آهلة آمنة بأهل الايمان", rtl:"ar",
   trans:"He granted her safety for her people and her property. She came out with her women, her men and her baggage, and went to Tripoli, the land of her husband the Count, with her wealth and belongings. Tiberias became inhabited and safe again with the people of the faith.", transNote:"literal AI translation",
   where:"ʿImād al-Dīn al-Iṣfahānī (with Saladin at the time), al-Fatḥ al-qussī fī l-fatḥ al-qudsī, ed. C. Landberg (Leiden 1888), p. 28, ‘The conquest of the fortress of Tiberias’.",
   also:[{quote:"فأرسلت صاحبتها تطلب الأمان لها ولأولادها وأصحابها ومالها، فأجابها إلى ذلك، فخرجت بالجميع، فوفى لها، فسارت آمنة", rtl:"ar",
     trans:"Its lady sent to ask safe-conduct for herself, her children, her companions and her property. He granted it; she came out with all of them; he kept faith with her, and she went away safe.", transNote:"literal AI translation",
     where:"Ibn al-Athīr, al-Kāmil, year 583, ed. Tadmurī (1997), vol. 10, p. 26 (digital text; printed page not yet seen). He dates it to the Sunday after the battle (5 July 1187)."},
     {quote:"Quant li contesse vit et seut que li rois estoit pris, et que li Crestiien estoient desconfit, si rendi Tabarie à Salehadin, [sauve vie].",
     trans:"When the countess saw and knew that the king was taken and the Christians defeated, she surrendered Tiberias to Saladin, [lives spared].", transNote:"literal translation; ‘sauve vie’ is supplied from one manuscript",
     where:"The Frankish side: Chronique d'Ernoul, ed. L. de Mas Latrie (1871), p. 174. Ernoul puts the surrender on the day of the battle."}],
   more:["Bahāʾ al-Dīn ibn Shaddād, al-Nawādir al-sulṭāniyya, p. 130: Saladin took the citadel on the Sunday and stayed until Tuesday (no terms given)."],
   alt:"The Arabic and Frankish sources agree on a negotiated surrender with lives spared; they differ by a day on the date."},
  {site:"town", status:"draft",
   shows:"By 1326 little was left of the once great city except its baths.", claim:"Muslim-ruled from 1187. By 1326, when Ibn Baṭṭūṭa passed through, Tiberias was a shrunken town: only traces were left of the great city, but its hot baths were still in use.",
   quote:"ثم سافرت منها إلى مدينة طبرية. وكانت فيما مضى مدينة كبيرة ضخمة، ولم يبق منها إلا رسوم تنبئ على ضخامتها، وعظم شأنها. وبها الحمامات العجيبة؛ لها بيتان أحدهما للرجال، والثاني للنساء. وماؤها شديد الحرارة", rtl:"ar",
   trans:"Then I travelled from there to the city of Tiberias. In the past it was a great, vast city, and nothing remains of it but traces that tell of its size and importance. It has wonderful baths, with two buildings, one for men and the other for women; their water is very hot", transNote:"literal translation",
   where:"Ibn Baṭṭūṭa, Tuḥfat al-nuẓẓār (dictated 1355; visit of 1326). Arabic as on Arabic Wikisource; checked against Defrémery and Sanguinetti, Voyages d'Ibn Batoutah I (1853), p. 132 ll. 3–11.",
   more:["Ibn Baṭṭūṭa goes on: ‘in Tiberias is a mosque known as the Mosque of the Prophets’, with the tombs of Shuʿayb (Jethro), his daughter the wife of Moses, Solomon, Judah and Reuben (same passage).", "Maimonides (d. 1204 in Egypt) was carried to Tiberias for burial: see the spot ‘Tomb of Maimonides’."],
   alt:""},
  {site:"town", status:"draft",
   shows:"In the 16th century a Jewish chronicler wrote that the sultan had given the ruins of Tiberias to Joseph Nasi.", claim:"Under Ottoman rule, from 1516, Tiberias was rebuilt: by Joseph Nasi in the 1560s, under a grant from Sultan Süleyman, and again in the 1740s by the local ruler Ẓāhir al-ʿUmar, whose black basalt walls ring the old town. By the 1890s it was a walled town of Jews and Muslims by the lake.",
   quote:"ויתן לו המלך את חרבות טבריה ושבע מערי הפרזי אשר סביבותיה, ויתנהו לשר ולקצין עליהן בעת ההיא", rtl:"he",
   trans:"The king gave him the ruins of Tiberias and seven of the open villages around it, and made him prince and ruler over them at that time", transNote:"literal translation",
   where:"Joseph ha-Kohen, ʿEmeq ha-Bakha (16th century), ed. M. Letteris (1895), p. 145, on Sultan Süleyman and Don Joseph Nasi. On p. 147: ‘והעיר טבריה אשר בנו, אלף וחמש מאות אמה יסובבוה, ותשלם המלאכה בחדש כסלו בשנת חמש ועשרים ושלש מאות וחמשת אלפים’, ‘the city of Tiberias that they built is surrounded by 1,500 cubits, and the work was completed in Kislev 5325’ (late 1564; Sée's French translation gives 1565).",
   more:["Ẓāhir al-ʿUmar's walls, seen by R. Pococke (1737/8): ‘The town has indifferent walls on three sides, on the fourth it is open to the lake… there are remains of a very large castle in it, and the sheik has lately built one on the hill north of it’; ‘they were very busy… in strengthening the old walls with buttresses on the inside, the sheik having a dispute with the pasha of Damascus’ (A Description of the East II/1, 1745, pp. 68–69).", "The Ottoman documents on Nasi's grant (U. Heyd, Sefunot 10, 1966) and the 1596 register are still to see. Rabbi Ḥayyim Abulafia's rebuilding of the Jewish community in 1740: source to find.", "The earthquake of 1 January 1837, from a visitor three weeks later: ‘Probably about seven hundred perished here, out of a population of twenty-five hundred’ (W. M. Thomson, Missionary Herald 33, November 1837, p. 438)."],
   alt:"An Ottoman document for Ottoman rule (the 1596 register entry, Nasi's firman) is still to add."},
  {site:"town", status:"draft",
   shows:"Two European visitors found Tiberias nearly empty in the later 1600s. One was told that the Turks' extortion had driven the Jews out, the other that people had fled from the Arabs.", claim:"A traveller in 1682 found Tiberias a very small, poor town with no Jews left: he was told the Turks' extortion had driven them out about thirty years before. Who drove them out, and when, is told differently.",
   quote:"doch, voor omtrent dertig Jaaren, heeft de kneveling, en dwingelandy, der Turken hen van daar doen vertrekken; zulks dat'er tegenwoordig niet een meer te vinden is.",
   trans:"But about thirty years ago the extortion and tyranny of the Turks made them leave, so that today not one of them is to be found.", transNote:"literal AI translation (the English edition of 1702 reads ‘above thirty Years past’, a mistranslation of ‘omtrent’)",
   where:"Cornelis de Bruyn, Reizen (Delft 1698), ch. 61, p. 314 (in Tiberias, probably April 1682). The same page says Christian fishermen were also forced out by the Turks' ‘tyranny and greed’; p. 313: the town ‘is very small, and has few dwellings’.",
   also:[{quote:"Nous ne trouvâmes personne dans la ville, le peu de gens qui y demeuroient, avoit pris la fuite un ou deux jours auparavant, de crainte des Arabes, à ce qu'on nous dit.",
     trans:"We found no one in the town: the few people who lived there had fled a day or two before, for fear of the Arabs, so we were told.", transNote:"literal AI translation",
     where:"Michel Nau SJ, Voyage nouveau de la Terre-Sainte (Paris 1679), book 5, pp. 594–595, on a visit at Christmas, probably in the early 1670s. He does not mention Jews."}],
   more:["Later historians date the end of the community to 1660 or 1662 and blame the Druze in the fighting that sacked Safed (J. Rappel 1980; J. Barnai 1992; not yet read). Y. Press: destroyed in 1660 ‘in the wars among the Arab lords of the land’. M. Altshuler (2006): an earthquake in 1660 (not yet read). No Hebrew or Ottoman document of the time has been found; the date 1660 may be carried over from Safed."],
   alt:"De Bruyn heard the cause second-hand; the Druze and the year 1660 come from later historians."},
  {site:"town", status:"draft",
   photo:{src:FP+"Panoramic_view%2C_Tiberias%2C_Holy_Land%2C_(i.e.%2C_Israel)-LCCN2001699273.jpg?width=960", caption:"‘Panoramic view, Tiberias, Holy Land.’ Photochrom print, 1890–1900.", credit:"Detroit Publishing Co., Library of Congress (LCCN 2001699273), public domain", href:C+"Panoramic_view,_Tiberias,_Holy_Land,_(i.e.,_Israel)-LCCN2001699273.jpg"},
   shows:"The walled lake town of the 1890s in a photo, and its walls in 1737 or 1738, when an English visitor watched the sheikh's men strengthening them. A visitor three weeks after the earthquake of 1837 thought that some seven hundred of its people had died.", claim:"In the 1740s the local ruler Ẓāhir al-ʿUmar rebuilt Tiberias, and his black basalt walls ring the old town. By the 1890s it was a walled town of Jews and Muslims by the lake.",
   where:"Photochrom print, Detroit Publishing Company, 1890–1900; Library of Congress, Photochrom Prints collection (via Commons, public domain).",
   also:[{quote:"The town has indifferent walls on three sides, on the fourth it is open to the lake… there are remains of a very large castle in it, and the sheik has lately built one on the hill north of it", transNote:"original English",
     where:"R. Pococke, who was there in 1737/8, A Description of the East II/1 (1745), pp. 68–69."},
    {quote:"Probably about seven hundred perished here, out of a population of twenty-five hundred", transNote:"original English",
     where:"W. M. Thomson, three weeks after the earthquake of 1 January 1837: Missionary Herald 33, November 1837, p. 438."}],
   alt:""},
  {site:"town", status:"draft",
   shows:"Tiberias was taken in September 1918, by Allenby's report. Four years later nearly two thirds of its 6,950 people were Jews.", claim:"British and Australian forces occupied Tiberias in September 1918, in the offensive that ended Ottoman rule in Palestine; Britain then ruled it, under the League of Nations Mandate from the 1920s.",
   quote:"Tiberias was occupied on the following afternoon.",
   transNote:"original English; ‘the following afternoon’ is after 24 September, so 25 September 1918 (checked against the Gazette)",
   where:"General Allenby's despatch, Supplement to the London Gazette, 30 December 1918 (issue 31087), p. 15189, para. 22. Para. 14 (p. 15185) sums up: ‘This phase also witnessed the capture of Haifa and Acre, and the occupation of Tiberias’.",
   also:[{quote:"Tiberias: Mohammedans 2,096; Jews 4,427; Christians 422; Druses 1; Baha'is 4; Total 6,950",
     transNote:"figures from the table",
     where:"Census of Palestine 1922, ed. J. B. Barron, Table III, p. 6. In 1931: 8,601 persons, of them Moslems 2,645, Jews 5,381, Christians 565 (Census of Palestine 1931, ed. E. Mills, p. 85)."}],
   more:["The flood of May 1934: ‘The number of dead is given by the authorities at twenty-nine… Four hundred houses and stores in Tiberias have been badly damaged’ (JTA, 16 May 1934). The figure of homeless varies (5,000 per the mayor; 900 per a community appeal)."],
   alt:"September 1918 marks the British military occupation. Civil government began in 1920, and the Mandate formally took effect in 1923."},
  {site:"town", status:"draft", contested:true,
   shows:"All the Arab residents left Tiberias on 18 April 1948 under British escort: the Jewish and the Arab press both say so. The Jewish council said at the time that they had not been expelled.", claim:"In April 1948, after days of fighting between the Haganah and Arab forces in the town, the Arab population of Tiberias left under the escort of British troops (18 April). The town has been part of Israel since; most of its old Arab quarter was later demolished.",
   quote:"The entire Arab population of the mixed town of Tiberias, in northern Palestine, was evacuated today under supervision of British troops.",
   transNote:"original English; a few letters lost in the archive's text are restored (‘of’, ‘troops’)",
   where:"Jewish Telegraphic Agency, Daily News Bulletin, 20 April 1948, p. 3, ‘Arab Population of Tiberias Evacuated by British; Haganah Proclaims Jewish Regime’, under the dateline Jerusalem, April 19. The New York Times (20 April) and Abbasi put the end of the evacuation on 18 April.",
   also:[{quote:"Arabs have not been expelled from the town. They were the first to attack and left when the Jews replied, but they will return one day to their homes as free citizens with full rights.",
     transNote:"original English, as quoted by the JTA",
     where:"Statement of the Tiberias Jewish community council, quoted in the same JTA bulletin (20 April 1948)."},
    {quote:"جاء امس في بيان صحفي ان جميع السكان العرب في طبريا قد نزحوا عن الاحياء العربيه في المدينه تحت اشراف الجيش ، وقد تم رحيلهم قبل السادسة والنصف من مساء أمس الاول", rtl:"ar",
     trans:"A press statement said yesterday that all the Arab residents of Tiberias had left the Arab quarters of the city under the army's supervision, and that their departure was completed before half past six in the evening of the day before yesterday", transNote:"Arabic from the archive's own machine reading, translated by AI; not yet checked by a native reader.",
     where:"Filasṭīn (Arabic daily, Jaffa), 20 April 1948, under the headline ‘The Arab residents leave Tiberias’ (National Library of Israel newspaper archive). The army meant is apparently the British one."},
    {quote:"جلالة الملك عبد الله يستمع بتأثر شديد لوصف كارثة طبريا ويأمر بايواء عائلاتها في شرق الاردن واسعاف منكوبيها", rtl:"ar",
     trans:"His Majesty King Abdullah listens, deeply moved, to a description of the disaster of Tiberias, and orders that its families be sheltered in Transjordan and its victims be aided", transNote:"Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.",
     where:"Headline in Filasṭīn, 20 April 1948 (same archive)."}],
   more:["The council to the New York Times (20 April 1948): ‘We did not dispossess them. They themselves chose this course but the day will come when they will return to this town. Let no citizen in the meantime touch their property.’", "The old city: M. Abbasi, Holy Land Studies 7/1 (2008), pp. 45–80, writes that after the war ‘the secular Zionist establishment decided to raze the Old City to its foundations’ (abstract). The decision itself is still to see in a primary source."],
   alt:"Who says what. The Jewish community council (April 1948) said the Arabs ‘were the first to attack’, left of their own choice and were not expelled. The JTA headline put it as an evacuation ‘by British’. The Palestinian historian Mustafa Abbasi (Journal of Palestine Studies 37/3, 2008, pp. 6–29) writes that ‘within hours of a brief battle in mid-April 1948, the town's entire Arab population was removed, mostly across the Transjordanian border’, and explains it by the local Arab leadership's policy, the Jewish community's growing part in the Haganah's plans, and ‘the British authorities' virtual abdication of responsibility’ (abstract). The refugees were not allowed to return. Palestinians remember 1948 as the Nakba (the catastrophe); Israelis as the War of Independence. A British official report of April 1948, and a statement by the Arabs of Tiberias themselves, are still to find."},
  null
];

const SITES = [
  {id:"hammat", at:[35.5487, 32.7695], side:"right", phases:[
    {from:-63, to:20, name:"Hammath (Ammathous)", state:"active", blurb:"A village by the hot springs on the lake shore.", basis:"Josephus, Antiquities 18.36: hot springs ‘in a village named Ammathous’ (see the Roman card)."},
    {from:20, to:324, name:"Hammat (hot springs)", state:"active", blurb:"The hot springs south of the new city, later its suburb, with a synagogue.", basis:"Josephus, Antiquities 18.36; the excavated early synagogue (Dothan)."},
    {from:324, to:637, name:"Hammat Tiberias: synagogue", state:"active", blurb:"A synagogue with a zodiac mosaic floor, by the hot springs.", basis:"The excavated synagogue (see the Byzantine card)."},
    {from:637, to:1099, name:"Hammat (hot springs)", state:"active", blurb:"The baths that need no fuel.", basis:"al-Muqaddasī (985): ‘eight baths that need no fuel’ (see the Early Islamic card)."},
    ...perPeriod(1099, 1918, {name:"Hot springs of Tiberias", state:"active", blurb:"The hot baths, still in use.", basis:"Benjamin of Tudela (c. 1170) and Ibn Baṭṭūṭa (1326); see the Crusader and Ayyubid–Mamluk cards."}),
    ...perPeriod(1918, 2027, {name:"Hamat Tiberias", state:"active", blurb:"The hot springs; a national park with the ancient synagogue since the 1960s.", basis:"General knowledge; to anchor."})
  ]},
  {id:"roman", at:[35.5440, 32.7830], side:"right", phases:[
    {from:20, to:324, name:"Tiberias (Roman city)", state:"active", blurb:"Herod Antipas' new city, with a gate, a colonnaded street, a theatre and baths."},
    {from:324, to:637, name:"Tiberias", state:"active", blurb:"The Byzantine city, largely Jewish, seat of the patriarchs."},
    {from:637, to:1099, name:"Ṭabariyya (southern city)", state:"active", blurb:"The early Islamic city with its Friday mosque, south of the later walled town.", basis:"Excavations of K. Cytryn-Silverman (to cite)."},
    ...perPeriod(1099, 2027, {name:"Ruins of ancient Tiberias", state:"ruin", blurb:"The Roman and early Islamic city, left in ruins south of the medieval town; excavated since the 1970s.", basis:"Ibn Baṭṭūṭa (1326): ‘nothing remains of it but traces’ (see the Ayyubid–Mamluk card); the excavations."})
  ]},
  {id:"rambam", at:[35.5372, 32.7900], side:"left", phases:[
    ...perPeriod(1204, 2027, {name:"Tomb of Maimonides", state:"active", blurb:"The grave of Moses Maimonides (d. 1204 in Egypt), carried to Tiberias for burial. By tradition his father, Rabbi Maimon, is buried beside him.",
     basis:"Ibn al-Qifṭī (13th century); the spot is the traditional one.",
     anchor:{status:"draft",
       shows:"Within about forty years of Maimonides' death, an Egyptian-born historian wrote that he had asked to be buried by the lake of Tiberias.", quote:"ومات موسى بن ميمون بمصر فى حدود سنة خمس وستّمائة وتقدّم إلى مُخلَّفيه أن يحملوه إذا انقطعتْ رائحته إلى بُحَيْرة طَبَريّة ويدفنوه هناك طلبًا لما فيها من قبور بنى إسرائيل ومُقدَّميهم فى الشريعة فَفُعِلَ به ذلك", rtl:"ar",
       trans:"Mūsā ibn Maymūn died in Egypt around the year 605, and he instructed those he left behind to carry him, once his odour had ceased, to the lake of Tiberias and bury him there, seeking the graves of the Children of Israel and their leaders in the Law; and this was done", transNote:"literal translation",
       where:"Ibn al-Qifṭī (d. 1248), Taʾrīkh al-ḥukamāʾ, ed. J. Lippert (1903), p. 319 ll. 2–5. The earliest source found for the burial. His year 605 AH (1208/9) is wrong; Maimonides died in 601 AH / 1204.",
       more:["Rabbi Maimon, Maimonides' father, is buried beside him by tradition; an early source for this is still to find."],
       alt:"Ibn al-Qifṭī says only ‘the lake of Tiberias’; that this is the exact place of the grave is tradition."}})
  ]},
  {id:"town", at:[35.5405, 32.7925], side:"left", phases:[
    {from:637, to:1099, name:"Ṭabariyya", state:"active", blurb:"The capital of the province of al-Urdunn, long and narrow along the lake."},
    {from:1099, to:1187, name:"Tiberias (crusader town)", state:"active", blurb:"Seat of the Principality of Galilee, with a castle by the lake."},
    {from:1187, to:1516, name:"Ṭabariyya", state:"active", blurb:"A small town by the lake."},
    {from:1516, to:1918, name:"Ṭabariyya / Tveria", state:"active", blurb:"The walled old town, rebuilt in the 1560s and the 1740s."},
    {from:1918, to:1948, name:"Tiberias", state:"active", blurb:"The old town by the lake, with new quarters up the slope."},
    {from:1948, to:2027, name:"Tiberias (Tverya)", state:"active", blurb:"The old town by the lake, much of its Arab quarter demolished after 1948; the city spreads up the slope."}
  ]}
];

const CITY_NAMES = [
  {from:-63,  to:20,   name:"(Hammath)"},
  {from:20,   to:637,  name:"Tiberias"},
  {from:637,  to:1099, name:"Ṭabariyya"},
  {from:1099, to:1187, name:"Tiberias"},
  {from:1187, to:1918, name:"Ṭabariyya · Tveria"},
  {from:1918, to:2027, name:"Tiberias · Tverya · Ṭabariyya"}
];

// All outlines are rough ovals, to replace with proper outlines.
// The Roman–Byzantine and early Islamic city lay south of the old city; the medieval and Ottoman walled town is the old city.
const EXTENTS = [
  {cls:"town",   from:20,   to:637,  ring:oval(35.5440, 32.7820, 0.0040, 0.0090)},
  {cls:"town",   from:637,  to:1099, ring:oval(35.5425, 32.7850, 0.0035, 0.0100)},
  {cls:"walled", from:1099, to:1187, ring:oval(35.5405, 32.7920, 0.0020, 0.0025)},
  {cls:"walled", from:1187, to:1918, ring:oval(35.5405, 32.7920, 0.0018, 0.0022)},
  {cls:"sprawl", from:1918, to:1948, ring:oval(35.5370, 32.7920, 0.0060, 0.0060)},
  {cls:"sprawl", from:1948, to:2027, ring:oval(35.5250, 32.7900, 0.0180, 0.0170)}
];

const NAMES = [
  {form:"Τιβεριάς Tiberias", lang:"Greek", when:"From c. 20 CE",
   quote:"οἰκοδομεῖται πόλιν ἐπώνυμον αὐτῷ Τιβεριάδα", trans:"he built a city named after him, Tiberias", where:"Josephus, Antiquities 18.36",
   note:"Named for the emperor Tiberius (14–37 CE); the lake too became ‘the sea of Tiberias’ (John 6:1, ‘τῆς θαλάσσης τῆς Γαλιλαίας τῆς Τιβεριάδος’; 21:1)."},
  {form:"Ἀμμαθούς Ammathous / חַמַּת Hammath", lang:"Greek / Hebrew", when:"Before and beside the city", rtl:null,
   quote:"ἐν κώμῃ, Ἀμμαθοὺς ὄνομα αὐτῇ", trans:"in a village named Ammathous", where:"Josephus, Antiquities 18.36",
   note:"‘Hot springs’. Joshua 19:35: ‘וְעָרֵי מִבְצָר הַצִּדִּים צֵר וְחַמַּת רַקַּת וְכִנָּרֶת’, ‘And the fortified cities were Ziddim-zer, and Hammath, and Rakkath, and Chinnereth’ (JPS 1917). The verse does not say either is Tiberias."},
  {form:"טבריא Tevarya", lang:"Hebrew and Aramaic (rabbinic)", when:"Late antiquity", rtl:"he",
   quote:"חַמַּת זוֹ טְבֶרְיָא", trans:"Hammath is Tiberias", where:"Babylonian Talmud, Megillah 6a (R. Yohanan)",
   note:"In the same passage Rava asks: ‘מִי אִיכָּא לְמַאן דְּאָמַר רַקַּת לָאו טְבֶרְיָא הִיא?’, ‘Is there anyone who says that Rakkath is not Tiberias?’, while R. Yohanan says Rakkath is Sepphoris. The Jerusalem Talmud (Megillah 1:1) reads ‘רַקַּת טִיבֵּרִיָּא’, ‘Raqqat is Tiberias’, and R. Yohanan there calls the Kifra synagogue ‘the core of ancient Tiberias’."},
  {form:"طبرية Ṭabariyya", lang:"Arabic", when:"From the 7th c. to today", rtl:"ar",
   quote:"قصبة الأردن", trans:"the capital of al-Urdunn", where:"al-Muqaddasī (985)"},
  {form:"טבריה Tveria / Tverya", lang:"Hebrew (medieval and modern)", when:"Medieval to today", rtl:"he",
   quote:"ובטבריה כמו חמשים יהודים", trans:"in Tiberias there are about fifty Jews", where:"Benjamin of Tudela (c. 1170)"}
];
const NAME_MORE = [
  "Rabbinic tradition linked the new city with the biblical towns of Joshua 19:35, Hammath and Rakkath; the Talmud records a disagreement about which is which (Megillah 6a).",
  "The lake is named after the city in Greek, Latin and Arabic (Baḥr Ṭabariyya); in Hebrew it is Yam Kinneret."
];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tiberias", name: "Tiberias", title: "Tiberias through time",
  tri: [{t:"טבריה", lang:"he"}, {t:"طبرية", lang:"ar"}, {t:"Tiberias"}],
  center: [35.5400, 32.7830], zoom: 13.3, start: 0.1,
  labelAt: [35.5290, 32.7760], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Hammath · Tiberias · Ṭabariyya · Tveria"
});
})();
