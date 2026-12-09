// Tiberias: city data for the shared beta atlas map. Started 9 Dec 2026.
// Bar for each period (Zev, 7 Dec): anchor that the town existed then, where it stood, and who ruled it.
// status "checked" = the editor has checked the claim against the source; "draft" = source found and quoted, not yet checked.
// Quotes marked "to check" have not been seen in the original edition yet. Never fill them in from memory.
// Each map spot has one phase per period, so a card never shows a date from another period.
// Tiberias is a founded city: Herod Antipas built it about 20 CE beside the hot-spring village of Hammath (Ammathous).
// The Roman and Byzantine city lay south of today's old city, towards Hammat; the medieval and Ottoman walled town is the old city by the lake.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Roman",           from:-63,   to:324,   ruler:"Rome, through Herod's family (Antipas), then Roman governors", tint:"#d8a898", note:"Herod Antipas, ruler of Galilee, founds Tiberias on the lake about 20 CE and names it for the emperor Tiberius, beside the hot springs of Hammath. After 135 CE it becomes a centre of Jewish learning."},
  {name:"Byzantine",       from:324,   to:637,   ruler:"Eastern Roman Empire", tint:"#c5b1d8", note:"A largely Jewish city, seat of the patriarchs and the rabbis who compile the Jerusalem Talmud; synagogues with mosaic floors at Hammat; churches too."},
  {name:"Early Islamic",   from:637,   to:1099,  ruler:"The caliphates", tint:"#a6cdb0", note:"Ṭabariyya, the capital of the province of al-Urdunn (Jordan). The Masoretes of Tiberias fix the vowels and accents of the Hebrew Bible."},
  {name:"Crusader",        from:1099,  to:1187,  ruler:"Kingdom of Jerusalem (Principality of Galilee)", tint:"#e5c686", note:"The seat of the crusader Principality of Galilee. Saladin's army takes the town in July 1187, just before the battle of Hattin."},
  {name:"Ayyubid–Mamluk",  from:1187,  to:1516,  ruler:"Ayyubids, then the Mamluk Sultanate", tint:"#cdb8a2", note:"Muslim-ruled from 1187; by the 14th century a much shrunken town by the lake, known for its hot baths."},
  {name:"Ottoman",         from:1516,  to:1918,  ruler:"Ottoman Empire", tint:"#b5d0c1", note:"Rebuilt in the 1560s under Joseph Nasi and again walled in the 18th century by Ẓāhir al-ʿUmar; a town of Jews and Muslims, one of the Jews' four holy cities. Badly hit by the earthquake of 1837."},
  {name:"British",         from:1918,  to:1948,  ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Occupied by British and Australian forces in September 1918. Under the Mandate a mixed town, with a Jewish majority."},
  {name:"Israel",          from:1948,  to:2026,  ruler:"Israel (the 1948 events contested)", tint:"#b4c6e0", note:"In April 1948, during the fighting before the end of the Mandate, the Arab population of Tiberias leaves under British escort; since then the town is part of Israel. How this is told differs."}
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
   photo:{src:FP+"Monnaie_-_Bronze%2C_Tib%C3%A9rias%2C_Jud%C3%A9e%2C_H%C3%A9rode_Antipas_-_btv1b104411089_(1_of_2).jpg?width=960", caption:"Bronze coin of Herod Antipas, struck at Tiberias: the city's name, ΤΙΒΕ/ΡΙΑ/Ϲ, inside a wreath.", credit:"Bibliothèque nationale de France (btv1b104411089), public domain", href:C+"Monnaie_-_Bronze,_Tibérias,_Judée,_Hérode_Antipas_-_btv1b104411089_(1_of_2).jpg"},
   claim:"Herod Antipas, the ruler of Galilee under Rome, founded Tiberias on the western shore of the lake about 20 CE and named it for the emperor Tiberius. Josephus says it was built over many graves, so that observant Jews held it unclean, and that the hot springs lay nearby in a village called Ammathous (Hammath).",
   quote:"Ἡρώδης δὲ ὁ τετράρχης, ἐπὶ μέγα γὰρ ἦν τῷ Τιβερίῳ φιλίας προελθών, οἰκοδομεῖται πόλιν ἐπώνυμον αὐτῷ Τιβεριάδα τοῖς κρατίστοις ἐπικτίσας αὐτὴν τῆς Γαλιλαίας ἐπὶ λίμνῃ τῇ Γεννησαρίτιδι. θερμά τε οὐκ ἄπωθέν ἐστιν ἐν κώμῃ, Ἀμμαθοὺς ὄνομα αὐτῇ.",
   trans:"And now Herod the tetrarch, who was in great favor with Tiberius, built a city of the same name with him, and called it Tiberias. He built it in the best part of Galilee, at the lake of Gennesareth. There are warm baths at a little distance from it, in a village named Emmaus.", transNote:"English of W. Whiston (1737), via Perseus; Whiston's ‘Emmaus’ is Ἀμμαθούς, Ammathous (Hammath)",
   where:"Josephus, Jewish Antiquities 18.36 (written c. 93 CE). Greek: ed. B. Niese (via Perseus). In 18.38 he adds that the city was built where ‘many sepulchers were to be here taken away’, against Jewish law. The coin in the photo: a bronze of Herod Antipas from the Tiberias mint (BnF, Cabinet des médailles, btv1b104411089). Its reverse names Herod the tetrarch (ΗΡΩΔΟΥ ΤΕΤΡΑΡΧΟΥ, to check on the coin); its year is not legible in the photo. Antipas' earliest Tiberias coins are dated year 24 of his rule (19/20 CE), the usual basis for the founding date (Meshorer; to cite with page).",
   more:["The founding year is not given by Josephus; 17–20 CE is inferred from Antipas' coins (year 24 = 19/20 CE) and from the honour to Tiberius (emperor from 14 CE) (who says what, to cite).", "Excavated: the Roman city south of today's old city: the southern gate with its round towers, the cardo, a theatre below Mount Berenice, and the bathhouse (Y. Hirschfeld; K. Cytryn-Silverman; W. Atrash; to cite with pages).", "After the Bar Kokhba revolt (132–135 CE) the rabbinic academy and later the patriarchate moved to Tiberias (rabbinic sources, to cite)."],
   alt:""},
  {site:"roman", status:"draft",
   photo:{src:FP+"Hamat_Tiberias_zodiac_mosaic.jpg?width=960", caption:"The zodiac wheel of the synagogue floor at Hammat Tiberias, 4th century CE.", credit:"Itai, public domain", href:C+"Hamat_Tiberias_zodiac_mosaic.jpg"},
   claim:"In the Byzantine period Tiberias was a largely Jewish city and the centre of Jewish learning in the Land of Israel; the Jerusalem Talmud was compiled there. At Hammat, its southern suburb by the hot springs, synagogues were rebuilt with mosaic floors.",
   where:"Synagogue of Hammat Tiberias (Stratum IIa, 4th century CE by the excavator), excavated by M. Dothan, 1961–1963 (Hammath Tiberias I, 1983; pages to cite). In place, Hamat Tiberias National Park. The floor's Greek dedication names ‘Severus, the foster-son (θρεπτός) of the most illustrious patriarchs’ (Greek and page to check).",
   more:["The Jerusalem Talmud (Talmud Yerushalmi), compiled in Tiberias and the Galilee about 400 CE (to cite).", "Churches: a church on Mount Berenice above the city, 6th century (Y. Hirschfeld; to cite).", "Earthquake of 749 (Early Islamic) destroyed much of the Roman–Byzantine city (to cite)."],
   alt:"The date of the Hammat floor (early 4th or later 4th century) is debated (Dothan; Magness; who says what, to cite)."},
  {site:"town", status:"draft",
   claim:"Under the caliphs Ṭabariyya was the capital (qaṣaba) of the province of al-Urdunn (Jordan). In 985 the Jerusalem geographer al-Muqaddasī describes a long, narrow town between the mountain and the lake, with hot baths.",
   quote:"قصبة الأردن وبلد وادي كنعان موضوعة بين الجبل والبحيرة، فهي ضيقة كربة في الصيف مؤذية، طولها نحو من فرسخ بلا عرض، وسوقها من الدرب إلى الدرب، والمقابر على الجبل، بها ثماني حمامات بلا وقيد", rtl:"ar",
   trans:"The capital of al-Urdunn and the town of the valley of Canaan, set between the mountain and the lake. It is narrow, stifling and unpleasant in summer, about a farsakh long with no breadth; its market runs from gate to gate, and the graves are on the mountain. It has eight baths that need no fuel", transNote:"literal translation; ‘no fuel’: the baths are fed by the hot springs",
   where:"al-Muqaddasī, Aḥsan al-taqāsīm (985 CE), on Ṭabariyya. Arabic as on Arabic Wikisource; to check against M. J. de Goeje, BGA III (1877), p. 161 (page to check).",
   more:["The conquest: al-Balādhurī, Futūḥ al-buldān, has Shuraḥbīl ibn Ḥasana take Ṭabariyya by treaty in the 630s (Arabic to quote).", "The Masoretes of Tiberias (Aaron ben Asher, 10th century): the Aleppo Codex (to cite).", "The town of the caliphs was excavated south of the old city, with its Friday mosque (K. Cytryn-Silverman; to cite)."],
   alt:""},
  {site:"town", status:"draft",
   claim:"The crusaders held Tiberias from 1099 as the seat of the Principality of Galilee. About 1170 a Jewish traveller found some fifty Jewish families there and the hot springs. Saladin's army took the town in July 1187, on the eve of Hattin.",
   quote:"ובטבריה כמו חמשים יהודים ובראשם ר' אברהם החוזה ור' מוכתר ור' יצחק. ושם מים חמים נובעים מתחת הקרקע וקוראין להם חמי טבריה", rtl:"he",
   trans:"In Tiberias there are about fifty Jews, at their head Rabbi Abraham the astronomer, Rabbi Mukhtar and Rabbi Isaac. There are hot waters there that bubble up from under the ground, which they call the hot springs of Tiberias", transNote:"literal translation (Adler's English, 1907, to check)",
   where:"Benjamin of Tudela, Travels (c. 1170), ed. M. N. Adler (1907). Hebrew as on Hebrew Wikisource (Adler's text; abbreviations written out); Adler's page to check.",
   more:["The siege of Tiberias, 2–3 July 1187, and Countess Eschiva's surrender after Hattin: Ibn al-Athīr and ʿImād al-Dīn (Arabic to quote); the Old French Continuation of William of Tyre (to quote).", "The crusader town lay north of the Roman–Byzantine city, roughly in today's old city (to cite)."],
   alt:""},
  {site:"town", status:"draft",
   claim:"Muslim-ruled from 1187. By 1326, when Ibn Baṭṭūṭa passed through, Tiberias was a shrunken town: only traces were left of the great city, but its hot baths were still in use.",
   quote:"ثم سافرت منها إلى مدينة طبرية. وكانت فيما مضى مدينة كبيرة ضخمة، ولم يبق منها إلا رسوم تنبئ عن ضخامتها، وعظم شأنها. وبها الحمامات العجيبة؛ لها بيتان أحدهما للرجال، والثاني للنساء. وماؤها شديد الحرارة", rtl:"ar",
   trans:"Then I travelled from there to the city of Tiberias. In the past it was a great, vast city, and nothing remains of it but traces that tell of its size and importance. It has wonderful baths, with two buildings, one for men and the other for women; their water is very hot", transNote:"literal translation",
   where:"Ibn Baṭṭūṭa, Tuḥfat al-nuẓẓār (dictated 1355; visit of 1326). Arabic as on Arabic Wikisource; to check against Defrémery and Sanguinetti, Voyages d'Ibn Batoutah I (1853), p. 132 (page to check).",
   more:["Ibn Baṭṭūṭa goes on: ‘in Tiberias is a mosque known as the Mosque of the Prophets’, with the tombs of Shuʿayb (Jethro) and others (same passage).", "The tomb of Maimonides (d. 1204 in Egypt), shown in Tiberias by tradition: the earliest source for the burial is still to find (no map spot until then)."],
   alt:""},
  {site:"town", status:"draft",
   photo:{src:FP+"Panoramic_view%2C_Tiberias%2C_Holy_Land%2C_(i.e.%2C_Israel)-LCCN2001699273.jpg?width=960", caption:"‘Panoramic view, Tiberias, Holy Land.’ Photochrom print, 1890–1900.", credit:"Detroit Publishing Co., Library of Congress (LCCN 2001699273), public domain", href:C+"Panoramic_view,_Tiberias,_Holy_Land,_(i.e.,_Israel)-LCCN2001699273.jpg"},
   claim:"Under Ottoman rule, from 1516, Tiberias was rebuilt: by Joseph Nasi in the 1560s, under a grant from Sultan Süleyman, and again in the 1740s by the local ruler Ẓāhir al-ʿUmar, whose black basalt walls ring the old town. By the 1890s it was a walled town of Jews and Muslims by the lake.",
   where:"Photochrom print, Detroit Publishing Company, 1890–1900; Library of Congress, Photochrom Prints collection.",
   more:["Joseph Nasi's grant and rebuilding of the walls (1560s): the Ottoman documents published by U. Heyd (Sefunot 10, 1966; to quote) and Joseph ha-Kohen, ʿEmeq ha-Bakha (Hebrew, to quote).", "The rebuilding of the Jewish community by Rabbi Ḥayyim Abulafia in 1740, at Ẓāhir al-ʿUmar's invitation (to cite).", "The earthquake of 1 January 1837 (to cite a contemporary report)."],
   alt:"An Ottoman document for Ottoman rule (the 1596 register entry, Nasi's firman) is still to add; the photograph shows the town, not who ruled it."},
  {site:"town", status:"draft",
   claim:"British and Australian forces occupied Tiberias in September 1918, in the offensive that ended Ottoman rule in Palestine; Britain then ruled it, under the League of Nations Mandate from the 1920s.",
   quote:"Tiberias was occupied on the following afternoon.",
   transNote:"original English; from the context of para. 22, 25 September 1918 (to check against the scan)",
   where:"General Allenby's despatch, Supplement to the London Gazette, 30 December 1918 (issue 31087), p. 15189, para. 22. Para. 14 (p. 15185) sums up: ‘This phase also witnessed the capture of Haifa and Acre, and the occupation of Tiberias’.",
   more:["Census of 1922 (J. B. Barron), Tiberias: figures by religion to check; Jews were the majority."],
   alt:"September 1918 marks the British military occupation. Civil government began in 1920, and the Mandate formally took effect in 1923."},
  {site:"town", status:"draft", contested:true,
   claim:"In April 1948, after days of fighting between the Haganah and Arab forces in the town, the Arab population of Tiberias left under the escort of British troops (18 April). The town has been part of Israel since; most of its old Arab quarter was later demolished.",
   quote:"The entire Arab population of the mixed town of Tiberias, in northern Palestine, was evacuated today under supervision of British troops.",
   transNote:"original English; a few letters lost in the archive's text are restored (‘of’, ‘troops’)",
   where:"Jewish Telegraphic Agency, Daily News Bulletin, 20 April 1948, ‘Arab Population of Tiberias Evacuated by British; Haganah Proclaims Jewish Regime’ (JTA archive).",
   also:[{quote:"Arabs have not been expelled from the town. They were the first to attack and left when the Jews replied, but they will return one day to their homes as free citizens with full rights.",
     transNote:"original English, as quoted by the JTA",
     where:"Statement of the Tiberias Jewish community council, quoted in the same JTA bulletin (20 April 1948)."}],
   more:["A Palestinian historian's account: M. Abbasi, ‘The End of Arab Tiberias: The Arabs of Tiberias and the Battle for the City in 1948’ (Journal of Palestine Studies; in Arabic, Majallat al-Dirāsāt al-Filasṭīniyya; issue and pages to cite)."],
   alt:"Who says what. Israeli accounts (as the Jewish community council said at the time) stress that the Arab leaders chose to leave with British help after fighting they had begun; Palestinian accounts (such as Abbasi's) describe a flight under Haganah attack and fear after Deir Yassin, and the refugees were not allowed to return. Palestinians remember 1948 as the Nakba (the catastrophe); Israelis as the War of Independence. The general works of B. Morris and others are cited by both sides (to cite with pages)."}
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
   note:"Named for the emperor Tiberius (14–37 CE); the lake too became ‘the sea of Tiberias’ (John 6:1)."},
  {form:"Ἀμμαθούς Ammathous / חַמַּת Hammath", lang:"Greek / Hebrew", when:"Before and beside the city", rtl:null,
   quote:"ἐν κώμῃ, Ἀμμαθοὺς ὄνομα αὐτῇ", trans:"in a village named Ammathous", where:"Josephus, Antiquities 18.36",
   note:"‘Hot springs’. Joshua 19:35 lists a Hammath among the fortified towns of Naphtali."},
  {form:"טבריא Tevarya", lang:"Hebrew and Aramaic (rabbinic)", when:"Late antiquity", rtl:"he",
   quote:"חַמַּת זוֹ טְבֶרְיָא", trans:"Hammath is Tiberias", where:"Babylonian Talmud, Megillah 6a (R. Yohanan)",
   note:"In the same passage Rava holds that Rakkath (Joshua 19:35) is Tiberias, while R. Yohanan says Rakkath is Sepphoris."},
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
