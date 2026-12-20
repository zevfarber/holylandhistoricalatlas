// Named geographic features on the merged map (first set, 14 Dec 2026).
// Rendered by geo.js. Kept apart from borders.js and the city files so the threads do not collide.
//
// Each feature:
//   id, kind  sea | lake | river | wadi | peak | range | region | valley | crater
//   en        the label on the map (the usual English name, for readability)
//   at        where the label sits [lon, lat]; rot = label angle in degrees
//   z         the zoom from which the label shows (the map opens at about 7.4)
//   osm       OpenStreetMap relation whose shape is drawn (geo-shapes.js), if any
//   about     one or two plain sentences; the physical facts are General knowledge
//   names     [{n, orig, by, when}] who called it what. when = [[fromYear, toYear], ...] (BCE negative):
//             the names in use at the map's year show under the label and are marked on the card.
//             Ancient names are "Scholarly consensus, anchor to come" unless anchor is given; names from
//             1900 on are "General knowledge". Nothing here is quoted: names and who used them only.
//   changed   how the feature itself changed over time (shown on the card)
//   future    candidate anchors and what to add later
(function(){
const HB = [-1100, -330];          // Hebrew Bible, Iron Age to Persian period
const GR = [-330, 640];            // Greek and Latin, Hellenistic to Byzantine
const AR = [640, 2100];            // Arabic, from the Arab conquest on
const MH = [1920, 2100];           // modern Hebrew (Yishuv and Israel)
const NOW = [1900, 2100];
window.GEOFEATURES = [
// ---------- seas and lakes ----------
{id:"med", kind:"sea", en:"Mediterranean Sea", at:[34.25, 31.95], rot:0, z:0,
 about:"The sea along the whole western edge of the land.",
 names:[
  {n:"ha-Yam ha-Gadol", orig:"הַיָּם הַגָּדוֹל", by:"Hebrew Bible (“the Great Sea”); also “the Western Sea” and “the Sea of the Philistines”", when:[HB]},
  {n:"Mare Nostrum / Mare Internum", orig:"", by:"Romans (“our sea”, “the inner sea”)", when:[[-100, 640]]},
  {n:"Baḥr al-Rūm", orig:"بحر الروم", by:"medieval Arabic writers (“the sea of the Romans”, i.e. the Byzantines)", when:[[640, 1500]]},
  {n:"al-Baḥr al-Abyaḍ al-Mutawassiṭ", orig:"البحر الأبيض المتوسط", by:"modern Arabic (“the white middle sea”)", when:[[1850, 2100]]},
  {n:"ha-Yam ha-Tikhon", orig:"הַיָּם הַתִּיכוֹן", by:"modern Hebrew (“the middle sea”)", when:[MH]}
 ],
 future:"Anchor: the Hebrew Bible's border descriptions (e.g. Numbers 34) for “the Great Sea”, with text and translation checked."},

{id:"deadsea", kind:"lake", en:"Dead Sea", at:[35.50, 31.55], rot:-90, z:0, osm:"9351124",
 about:"A salt lake at the lowest point on land, about 430 m below sea level and falling. The Jordan flows in; nothing flows out.",
 names:[
  {n:"Yam ha-Melaḥ", orig:"יָם הַמֶּלַח", by:"Hebrew Bible (“the Salt Sea”); also “the Sea of the Arabah” and “the Eastern Sea”. The same name in modern Hebrew", when:[HB, MH]},
  {n:"Asphaltitis Limnē / Lacus Asphaltites", orig:"Ἀσφαλτῖτις λίμνη", by:"Greek and Latin writers, e.g. Josephus and Pliny (“the asphalt lake”, for the bitumen that floats up)", when:[GR]},
  {n:"Dead Sea / Mare Mortuum", orig:"", by:"late Roman and Christian writers; the usual European name since", when:[[200, 2100]]},
  {n:"Baḥr Lūṭ", orig:"بحر لوط", by:"Arabic (“the Sea of Lot”)", when:[AR]},
  {n:"al-Baḥr al-Mayyit", orig:"البحر الميت", by:"modern Arabic (“the dead sea”)", when:[NOW]}
 ],
 changed:"The level has dropped by about a metre a year in recent decades, as the Jordan's water is used upstream and the minerals industry evaporates brine. The shallow southern basin dried out in the 1970s; today it is industrial evaporation ponds. The outline drawn here is today's (OpenStreetMap).",
 future:"Earlier shorelines (e.g. 1900s, 1960s) as their own outlines; a photo anchor of the shoreline drop."},

{id:"kinneret", kind:"lake", en:"Sea of Galilee", at:[35.59, 32.82], rot:0, z:0, osm:"8630890",
 about:"A freshwater lake about 21 km long and 210 m below sea level, fed and drained by the Jordan.",
 names:[
  {n:"Yam Kinneret", orig:"יָם כִּנֶּרֶת", by:"Hebrew Bible (after the town of Kinneret on its shore); the name in modern Hebrew (ha-Kinneret)", when:[HB, MH]},
  {n:"Gennēsar / Lake of Gennesaret", orig:"Γεννησαρέτ", by:"Josephus and the Gospel of Luke", when:[[-100, 640]]},
  {n:"Sea of Galilee", orig:"θάλασσα τῆς Γαλιλαίας", by:"the Gospels of Mark and Matthew; the usual English name", when:[[30, 2100]]},
  {n:"Sea of Tiberias", orig:"θάλασσα τῆς Τιβεριάδος", by:"the Gospel of John, after Tiberias (founded c. 20 CE); Roman writers", when:[[20, 640]]},
  {n:"Buḥayrat Ṭabariyya", orig:"بحيرة طبريا", by:"Arabic (“the lake of Tiberias”)", when:[AR]}
 ],
 changed:"Since 1964 Israel's National Water Carrier draws water from the lake, and its level is managed; it fell to record lows in the 2000s.",
 future:"Anchor candidates for each name (Hebrew Bible, Josephus, the Gospels, an early Arabic geographer), quoted from checked editions."},

{id:"hula", kind:"valley", en:"Hula Valley", at:[35.62, 33.10], rot:0, z:8.8,
 about:"The valley north of the Sea of Galilee where the Jordan's sources gather. Until the 1950s it held a shallow lake and a large swamp.",
 names:[
  {n:"Lake Semechonitis", orig:"Σεμεχωνῖτις", by:"Josephus, for the lake", when:[GR]},
  {n:"al-Ḥūla", orig:"الحولة", by:"Arabic, for the valley and its lake (Buḥayrat al-Ḥūla)", when:[AR]},
  {n:"ʿEmeq ha-Ḥula", orig:"עֵמֶק הַחוּלָה", by:"modern Hebrew", when:[MH]},
  {n:"“the waters of Merom”", orig:"מֵי מֵרוֹם", by:"an older identification of a Hebrew Bible battle site with the Hula lake, now widely doubted", when:[]}
 ],
 changed:"Israel drained the lake and most of the swamp between 1951 and 1958 for farmland. A small part was reflooded in the 1990s (Agamon ha-Ḥula); the Hula nature reserve keeps a remnant of the swamp.",
 future:"Draw the lake and swamp as they were before 1951 (from the British survey maps), shown only on stops before the draining. Removal check: the Arab villages of the valley in 1948 belong to their own city/village stops."},

{id:"aqaba", kind:"sea", en:"Gulf of Aqaba", at:[34.72, 29.05], rot:-72, z:0,
 about:"The northeastern arm of the Red Sea, with Aqaba and Eilat at its head.",
 names:[
  {n:"Sinus Aelaniticus", orig:"", by:"Roman writers, after the port of Aila (Aqaba)", when:[GR]},
  {n:"Khalīj al-ʿAqaba", orig:"خليج العقبة", by:"Arabic, after the town of Aqaba", when:[[1200, 2100]]},
  {n:"Mifraṣ Eilat", orig:"מִפְרַץ אֵילַת", by:"modern Hebrew (“the Gulf of Eilat”)", when:[[1949, 2100]]}
 ]},

// ---------- rivers and wadis ----------
{id:"jordan", kind:"river", en:"Jordan River", at:[35.555, 32.27], rot:-88, z:0, osm:"2246907",
 about:"The river of the rift: from the springs under Mount Hermon through the Hula and the Sea of Galilee down to the Dead Sea, about 250 km of winding course.",
 names:[
  {n:"ha-Yarden", orig:"הַיַּרְדֵּן", by:"Hebrew Bible and modern Hebrew", when:[HB, MH]},
  {n:"Iordanēs", orig:"Ἰορδάνης", by:"Greek and Latin writers, the New Testament", when:[GR]},
  {n:"al-Urdunn", orig:"الأردن", by:"Arabic (also the name of the province Jund al-Urdunn, and later of the country)", when:[AR]},
  {n:"al-Sharīʿa", orig:"الشريعة", by:"Arabic popular name (“the watering place”), common in the Ottoman period and in travellers' accounts", when:[[1500, 1948]]}
 ],
 changed:"Since the 1960s Israel, Jordan and Syria divert most of its water (the Kinneret, the Yarmuk); the lower Jordan is now a small stream.",
 future:"Anchors for each name. The upper Jordan's sources (Dan, Banias, Hasbani) as their own features."},

{id:"yarmuk", kind:"river", en:"Yarmuk", at:[35.83, 32.70], rot:-10, z:8, osm:"1355013",
 about:"The Jordan's largest tributary, joining it just south of the Sea of Galilee.",
 names:[
  {n:"Hieromyces / Hieromax", orig:"", by:"Greek and Latin writers", when:[GR]},
  {n:"Nahr al-Yarmūk", orig:"نهر اليرموك", by:"Arabic; the battle of the Yarmuk (636) is named after it", when:[AR]},
  {n:"Yarmukh", orig:"יַרְמוּךְ", by:"Hebrew (rabbinic and modern)", when:[[200, 640], MH]}
 ]},

{id:"jabbok", kind:"river", en:"Jabbok / Zarqa", at:[35.72, 32.15], rot:-5, z:8, osm:"10323868",
 about:"A river of Gilead, flowing west into the Jordan; Amman lies near its upper course.",
 names:[
  {n:"Yabboq", orig:"יַבֹּק", by:"Hebrew Bible (Jacob's crossing)", when:[HB]},
  {n:"Nahr al-Zarqāʾ", orig:"نهر الزرقاء", by:"Arabic (“the blue river”)", when:[AR]}
 ]},

{id:"arnon", kind:"wadi", en:"Arnon / Wadi Mujib", at:[35.70, 31.44], rot:0, z:8,
 about:"A deep canyon cutting the Moab plateau and reaching the Dead Sea; for long stretches of history a border (Moab and the Amorites, later Moab and Reuben).",
 names:[
  {n:"Arnon", orig:"אַרְנֹן", by:"Hebrew Bible; also named on the Mesha Stele (Moabite, c. 840 BCE)", when:[HB]},
  {n:"Wādī al-Mūjib", orig:"وادي الموجب", by:"Arabic", when:[AR]}
 ],
 future:"Anchor: the Mesha Stele line naming the Arnon, from the Louvre photo, with a checked transcription and translation. Shape of the wadi from OpenStreetMap."},

{id:"zered", kind:"wadi", en:"Zered / Wadi al-Hasa", at:[35.70, 30.98], rot:0, z:8.8,
 about:"The wadi at the south end of the Dead Sea, the traditional line between Moab and Edom.",
 names:[
  {n:"Zered", orig:"זֶרֶד", by:"Hebrew Bible", when:[HB]},
  {n:"Wādī al-Ḥasā", orig:"وادي الحسا", by:"Arabic", when:[AR]}
 ]},

{id:"yarkon", kind:"river", en:"Yarkon", at:[34.90, 32.125], rot:-8, z:8, osm:"8258801",
 about:"A short coastal river rising at Rosh ha-Ayin (Raʾs al-ʿAyn) and reaching the sea in north Tel Aviv.",
 names:[
  {n:"Mê ha-Yarqon", orig:"מֵי הַיַּרְקוֹן", by:"Hebrew Bible, in the list of Dan's towns", when:[HB]},
  {n:"Nahr al-ʿAwjāʾ", orig:"نهر العوجا", by:"Arabic (“the winding river”)", when:[[640, 1948]]},
  {n:"ha-Yarqon", orig:"הַיַּרְקוֹן", by:"modern Hebrew", when:[MH]}
 ],
 changed:"Its springs were pumped away from the 1930s on (to Jerusalem, later to the Negev), and the river was badly polluted for decades; it has been partly restored since the 1990s."},

{id:"kishon", kind:"river", en:"Kishon", at:[35.12, 32.70], rot:-35, z:8.8,
 about:"The river of the Jezreel Valley, reaching the sea at Haifa.",
 names:[
  {n:"Qishon", orig:"קִישׁוֹן", by:"Hebrew Bible (the battle against Sisera); modern Hebrew", when:[HB, MH]},
  {n:"Nahr al-Muqaṭṭaʿ", orig:"نهر المقطع", by:"Arabic", when:[AR]}
 ]},

{id:"besor", kind:"wadi", en:"Besor / Wadi Gaza", at:[34.52, 31.33], rot:-35, z:8.8, osm:"7958028",
 about:"The largest wadi of the northern Negev, reaching the sea just south of Gaza City.",
 names:[
  {n:"Naḥal Besor", orig:"נַחַל הַבְּשׂוֹר", by:"Hebrew Bible (David's pursuit of the Amalekites); modern Hebrew", when:[HB, MH]},
  {n:"Wādī Ghazza", orig:"وادي غزة", by:"Arabic", when:[AR]}
 ]},

{id:"litani", kind:"river", en:"Litani", at:[35.47, 33.36], rot:-20, z:8, osm:"384062",
 about:"Lebanon's main river: south through the Beqaa, then west to the sea north of Tyre.",
 names:[
  {n:"Leontes", orig:"Λέοντες", by:"Greek and Latin writers", when:[GR]},
  {n:"Nahr al-Līṭānī", orig:"نهر الليطاني", by:"Arabic; the last stretch is also called al-Qāsimiyya", when:[AR]}
 ]},

// ---------- mountains ----------
{id:"hermon", kind:"peak", en:"Mount Hermon", at:[35.857, 33.416], z:0, elev:2814,
 about:"The highest mountain of the region (2,814 m), snow-capped much of the year; its springs feed the Jordan. Who holds which slope in each year is shown on the borders layer.",
 names:[
  {n:"Ḥermon", orig:"חֶרְמוֹן", by:"Hebrew Bible and modern Hebrew", when:[HB, MH]},
  {n:"Siryon and Senir", orig:"שִׂרְיֹן · שְׂנִיר", by:"the Hebrew Bible says these were the Sidonians' and the Amorites' names for it", when:[HB]},
  {n:"Jabal al-Shaykh", orig:"جبل الشيخ", by:"Arabic (“the mountain of the elder”)", when:[AR]},
  {n:"Jabal al-Thalj", orig:"جبل الثلج", by:"Arabic (“the snow mountain”)", when:[AR]}
 ]},

{id:"carmel", kind:"peak", en:"Mount Carmel", at:[35.04, 32.70], z:8, elev:546,
 about:"A ridge running from the sea at Haifa southeast toward the Jezreel Valley, up to 546 m.",
 names:[
  {n:"ha-Karmel", orig:"הַכַּרְמֶל", by:"Hebrew Bible (Elijah) and modern Hebrew", when:[HB, MH]},
  {n:"Karmēlos", orig:"Κάρμηλος", by:"Greek and Latin writers", when:[GR]},
  {n:"Jabal al-Karmal / Jabal Mār Ilyās", orig:"جبل الكرمل · جبل مار الياس", by:"Arabic (the second name after Elijah)", when:[AR]}
 ]},

{id:"tabor", kind:"peak", en:"Mount Tabor", at:[35.393, 32.686], z:8.8, elev:575,
 about:"A lone dome-shaped hill rising from the plain at the edge of the Jezreel Valley.",
 names:[
  {n:"Tavor", orig:"תָּבוֹר", by:"Hebrew Bible and modern Hebrew", when:[HB, MH]},
  {n:"Itabyrion", orig:"Ἰταβύριον", by:"Greek writers, e.g. Polybius and Josephus", when:[GR]},
  {n:"Jabal al-Ṭūr", orig:"جبل الطور", by:"Arabic (“the mountain”)", when:[AR]}
 ],
 future:"Christian tradition places the Transfiguration here; when that tradition is first attested needs an anchor."},

{id:"gilboa", kind:"peak", en:"Mount Gilboa", at:[35.414, 32.434], z:8.8, elev:536,
 about:"A ridge above the Harod and Beth-Shean valleys.",
 names:[
  {n:"ha-Gilboaʿ", orig:"הַגִּלְבֹּעַ", by:"Hebrew Bible (the death of Saul) and modern Hebrew", when:[HB, MH]},
  {n:"Jabal Fuqūʿa", orig:"جبل فقوعة", by:"Arabic, after the village of Faqqu'a", when:[AR]}
 ]},

{id:"meron", kind:"peak", en:"Mount Meron", at:[35.412, 32.998], z:8.8, elev:1208,
 about:"The highest point of the Upper Galilee (1,208 m).",
 names:[
  {n:"Jabal al-Jarmaq", orig:"جبل الجرمق", by:"Arabic", when:[AR]},
  {n:"Har Meron", orig:"הַר מֵירוֹן", by:"modern Hebrew, after the village of Meron at its foot (Mayrūn in Arabic)", when:[MH]}
 ]},

{id:"gerizim", kind:"peak", en:"Mount Gerizim", at:[35.273, 32.199], z:8.8, elev:881,
 about:"The mountain above Nablus, holy to the Samaritans, who still live on it. Mount Ebal stands opposite, across the valley.",
 names:[
  {n:"Har Gerizim", orig:"הַר גְּרִזִים", by:"Hebrew Bible, Samaritans, modern Hebrew", when:[HB, [-330, 2100]]},
  {n:"Argarizin", orig:"Ἀργαριζίν", by:"Greek writers (from the Samaritan “Har Gerizim”)", when:[GR]},
  {n:"Jabal al-Ṭūr", orig:"جبل الطور", by:"Arabic", when:[AR]}
 ]},

{id:"nebo", kind:"peak", en:"Mount Nebo", at:[35.726, 31.768], z:8.8, elev:808,
 about:"A ridge on the edge of the Moab plateau looking over the Jordan Valley and the Dead Sea.",
 names:[
  {n:"Nevo", orig:"נְבוֹ", by:"Hebrew Bible (where Moses sees the land); also a Moabite town on the Mesha Stele", when:[HB]},
  {n:"Jabal Nībū / Siyāgha", orig:"جبل نيبو · صياغة", by:"Arabic; Siyagha is the ridge with the Byzantine church", when:[AR]}
 ]},

{id:"lebanon", kind:"range", en:"Mount Lebanon", at:[35.80, 33.92], rot:-58, z:8,
 about:"The range along the Lebanese coast, rising above 3,000 m in the north.",
 names:[
  {n:"ha-Levanon", orig:"הַלְּבָנוֹן", by:"Hebrew Bible (“the white”, for its snow); its cedars are famous in many ancient texts", when:[HB]},
  {n:"Libanos", orig:"Λίβανος", by:"Greek and Latin writers", when:[GR]},
  {n:"Jabal Lubnān", orig:"جبل لبنان", by:"Arabic; the country took its name from the mountain", when:[AR]}
 ]},

{id:"antilebanon", kind:"range", en:"Anti-Lebanon", at:[36.22, 33.72], rot:-55, z:8,
 about:"The range east of the Beqaa, along today's Lebanon–Syria border; Mount Hermon is its southern end.",
 names:[
  {n:"Antilibanos", orig:"Ἀντιλίβανος", by:"Greek writers (“opposite Lebanon”)", when:[GR]},
  {n:"al-Jabal al-Sharqī", orig:"الجبل الشرقي", by:"Arabic (“the eastern mountain”)", when:[AR]}
 ]},

// ---------- valleys, plains, deserts ----------
{id:"jezreel", kind:"valley", en:"Jezreel Valley", at:[35.27, 32.62], rot:0, z:8,
 about:"The wide plain between the Galilee and the Samarian hills, the main road from the coast to the Jordan; Megiddo guards its western pass.",
 names:[
  {n:"ʿEmeq Yizreʿel", orig:"עֵמֶק יִזְרְעֶאל", by:"Hebrew Bible (after the town of Jezreel) and modern Hebrew (ha-ʿEmeq)", when:[HB, MH]},
  {n:"the Great Plain / Esdraelon", orig:"τὸ μέγα πεδίον · Ἐσδρηλών", by:"Greek writers (Josephus, the Book of Judith)", when:[GR]},
  {n:"Marj Ibn ʿĀmir", orig:"مرج ابن عامر", by:"Arabic", when:[AR]}
 ],
 changed:"Much of it was marshy until the 1920s, when land bought by the Jewish National Fund from the Sursuq family was drained. The Arab tenant farmers living on it had to leave; how many, and on what terms, is disputed.",
 future:"The 1920s Sursuq sale and the tenants' eviction may meet the removal rule (a ban on living somewhere); check and, if so, give it its own stop."},

{id:"arabah", kind:"valley", en:"Arabah", at:[35.12, 30.25], rot:-72, z:8,
 about:"The dry rift valley from the Dead Sea south to the Gulf of Aqaba; today the Israel–Jordan border runs down it.",
 names:[
  {n:"ha-ʿAravah", orig:"הָעֲרָבָה", by:"Hebrew Bible (where it can mean the whole rift, the Jordan Valley too) and modern Hebrew", when:[HB, MH]},
  {n:"Wādī ʿAraba", orig:"وادي عربة", by:"Arabic", when:[AR]}
 ]},

{id:"jvalley", kind:"valley", en:"Jordan Valley", at:[35.50, 31.98], rot:-88, z:8.8,
 about:"The floor of the rift along the Jordan, between the Sea of Galilee and the Dead Sea, far below sea level and hot.",
 names:[
  {n:"Kikkar ha-Yarden", orig:"כִּכַּר הַיַּרְדֵּן", by:"Hebrew Bible (“the circle of the Jordan”, near Jericho)", when:[HB]},
  {n:"Aulōn", orig:"Αὐλών", by:"Greek writers, e.g. Eusebius (“the trough”)", when:[GR]},
  {n:"al-Ghawr", orig:"الغور", by:"Arabic (“the depression”)", when:[AR]},
  {n:"Bikʿat ha-Yarden", orig:"בִּקְעַת הַיַּרְדֵּן", by:"modern Hebrew", when:[MH]}
 ]},

{id:"golan", kind:"region", en:"Golan", at:[35.79, 32.97], rot:0, z:8,
 about:"A basalt plateau east of the Hula and the Sea of Galilee. Who rules it in each year is shown on the borders layer.",
 names:[
  {n:"Golan", orig:"גּוֹלָן", by:"Hebrew Bible (a town “in Bashan”); modern Hebrew (Ramat ha-Golan)", when:[HB, MH]},
  {n:"Gaulanitis", orig:"Γαυλανῖτις", by:"Josephus and Greek writers", when:[GR]},
  {n:"al-Jawlān", orig:"الجولان", by:"Arabic", when:[AR]}
 ]},

{id:"jezert", kind:"region", en:"Judaean Desert", at:[35.28, 31.50], rot:0, z:8,
 about:"The dry east slope of the hills falling from Jerusalem and Hebron to the Dead Sea.",
 names:[
  {n:"Midbar Yehudah", orig:"מִדְבַּר יְהוּדָה", by:"Hebrew Bible (“the wilderness of Judah”) and modern Hebrew", when:[HB, MH]}
 ],
 future:"Its Arabic names (several, by area) to add with a checked source."},

{id:"negev", kind:"region", en:"Negev", at:[34.88, 30.80], rot:0, z:0,
 about:"The southern dry land. In the Hebrew Bible “the Negev” is a smaller area around Beersheba and Arad; today the name covers the whole triangle down to Eilat.",
 names:[
  {n:"ha-Negev", orig:"הַנֶּגֶב", by:"Hebrew Bible (“the dry land, the south”) and modern Hebrew", when:[HB, MH]},
  {n:"al-Naqab", orig:"النقب", by:"Arabic", when:[AR]}
 ]},

{id:"ramon", kind:"crater", en:"Ramon Crater", at:[34.80, 30.60], rot:-30, z:8,
 about:"An erosion cirque (not an impact crater) about 40 km long, up to 10 km wide and 500 m deep. Hebrew calls this rare landform a makhtesh.",
 names:[
  {n:"Makhtesh Ramon", orig:"מַכְתֵּשׁ רָמוֹן", by:"modern Hebrew", when:[MH]},
  {n:"Wādī Ramān", orig:"وادي رمان", by:"Arabic, the wadi that drains it", when:[AR]}
 ],
 future:"Its outline from open data; the Nabataean Incense Road crossing it (Saharonim) as a site."},

{id:"sinai", kind:"region", en:"Sinai", at:[33.85, 29.90], rot:0, z:0,
 about:"The peninsula between Africa and Asia. Which mountain is the biblical Mount Sinai is debated; Jabal Musa, by St Catherine's monastery, is the old Christian identification.",
 names:[
  {n:"Sinai", orig:"סִינַי", by:"Hebrew Bible (the mountain and the wilderness); the whole peninsula was named after it later", when:[HB, MH]},
  {n:"Sīnāʾ", orig:"سيناء", by:"Arabic", when:[AR]}
 ]},

{id:"shephelah", kind:"region", en:"Shephelah", at:[34.88, 31.62], rot:0, z:8.8,
 about:"The low rolling hills between the coastal plain and the Judaean hills, Lachish's country.",
 names:[
  {n:"ha-Shefelah", orig:"הַשְּׁפֵלָה", by:"Hebrew Bible (“the lowland”) and modern Hebrew", when:[HB, MH]}
 ]},

{id:"sharon", kind:"region", en:"Sharon", at:[34.90, 32.38], rot:0, z:8.8,
 about:"The coastal plain north of the Yarkon, once sand ridges, swamps and oak forest.",
 names:[
  {n:"ha-Sharon", orig:"הַשָּׁרוֹן", by:"Hebrew Bible and modern Hebrew", when:[HB, MH]},
  {n:"Sarōn", orig:"Σαρών", by:"Greek writers", when:[GR]}
 ]},

{id:"beqaa", kind:"valley", en:"Beqaa", at:[36.02, 33.84], rot:-58, z:8.8,
 about:"The high valley between the Lebanon and Anti-Lebanon ranges, the Litani's upper course; Baalbek stands in it.",
 names:[
  {n:"Biqʿat ha-Levanon", orig:"בִּקְעַת הַלְּבָנוֹן", by:"Hebrew Bible (“the valley of Lebanon”)", when:[HB]},
  {n:"al-Biqāʿ", orig:"البقاع", by:"Arabic", when:[AR]}
 ]}
];
// ---------- photos (20 Dec 2026) ----------
// One or two photos per feature, from Wikimedia Commons, shown at the top of the feature's card and on the
// geography page. file = the Commons file name; credit = author and licence as the file page gives them.
// The images load from Commons (not copied here); the credit links to the file page.
const PHOTOS = {
 med:[{file:"Mediterranean coast of the Western Galilee from Rosh Hanikra (21420789138).jpg", caption:"The coast of the western Galilee, looking south from Rosh Hanikra.", credit:"Takuya Asada, CC BY 2.0"}],
 deadsea:[{file:"Dead Sea Halite View 031712.jpg", caption:"Salt (halite) crusts on the shore of the Dead Sea.", credit:"Wilson44691, CC BY-SA 3.0"},
          {file:"Dead Sea, Jordanian Shore.jpg", caption:"The eastern shore, on the Jordanian side.", credit:"Alexandermcnabb, CC BY-SA 4.0"}],
 kinneret:[{file:"Kinneret cropped.jpg", caption:"The southern end of the lake, 2014.", credit:"Zachi Evenor and MathKnight, CC BY 2.0"}],
 hula:[{file:"Hula 1930s.jpg", caption:"Lake Hula in the 1930s, before it was drained, seen from Nabi Yushaʿ.", credit:"Unknown photographer, public domain"},
       {file:"View of Agamon Hula.JPG", caption:"The valley today, with the small Agamon lake made after the draining.", credit:"Jotpe, CC BY-SA 4.0"}],
 aqaba:[{file:"Gulf of Eilat.jpg", caption:"The head of the gulf.", credit:"Little Savage, public domain"}],
 jordan:[{file:"Jordan River (5418351509).jpg", caption:"The Jordan River.", credit:"Bill Rice, CC BY 2.0"},
         {file:"Abbud24C.jpg", caption:"The Jordan on a postcard by the photographer Karimeh Abbud, about 1925.", credit:"Karimeh Abbud, public domain"}],
 yarmuk:[{file:"Yarmouk River.jpg", caption:"The Yarmuk in its gorge.", credit:"Sura ah83, CC0"}],
 jabbok:[{file:"Zarqa River نهر الزرقاء.jpg", caption:"The Zarqa valley.", credit:"Dony-me, CC BY-SA 4.0"}],
 arnon:[{file:"Wadi Mujib BW 1.JPG", caption:"The canyon of Wadi Mujib, with the road winding down into it.", credit:"Berthold Werner, CC BY 3.0"}],
 zered:[{file:"Wadi Al-Hassa , Tafielah city Jordan in 1st May 2026.jpg", caption:"A narrow stretch of Wadi al-Hasa, 2026.", credit:"Khalidabukhamseh, CC0"}],
 yarkon:[{file:"THE YARKON RIVER.jpg", caption:"The Yarkon in Tel Aviv.", credit:"Limori Noah, CC BY-SA 4.0"}],
 kishon:[{file:"Park Kishon, Haifa 050.JPG", caption:"The Kishon near its mouth at Haifa, 2010.", credit:"Hanay, CC BY-SA 3.0"}],
 besor:[{file:"141496 tzeelim bridge over the besor river PikiWiki Israel.jpg", caption:"The Besor in flow by the Tzeʾelim bridge.", credit:"PikiWiki Israel, CC BY 2.5"}],
 litani:[{file:"South litani river.JPG", caption:"The Litani in its southern course.", credit:"Eternalsleeper, public domain"}],
 hermon:[{file:"Hermonsnow.jpg", caption:"The snow-covered Hermon range from the south.", credit:"Almog, public domain"}],
 carmel:[{file:"Caiobadner - mount carmel.JPG", caption:"The Carmel ridge.", credit:"Chadner, public domain"}],
 tabor:[{file:"הר תבור במבט מדרום מערב.jpg", caption:"Mount Tabor from the southwest.", credit:"Noamdahary, CC BY-SA 4.0"}],
 gilboa:[{file:"Gilboa 096.jpg", caption:"The Gilboa ridge.", credit:"Beivushtang, CC BY-SA 3.0"}],
 meron:[{file:"Northern slope of Mount Meron.jpg", caption:"The northern slope of Mount Meron.", credit:"Lior Golgher, CC BY-SA 3.0"}],
 gerizim:[{file:"Mount Gerizim - ovedc - C 21.jpg", caption:"Excavated remains on the summit of Mount Gerizim.", credit:"Ovedc, CC BY-SA 3.0"}],
 nebo:[{file:"Mount Nebo BW 4.JPG", caption:"The view from Mount Nebo.", credit:"Berthold Werner, CC BY 3.0"}],
 lebanon:[{file:"Bsharridistrictmountains.jpg", caption:"Mount Lebanon in the Bsharri district.", credit:"Linaduliban, public domain"}],
 antilebanon:[{file:"Anjar (عنجر), Lebanon - View of Anti-Lebanon Mountains - PHBZ024 2016 2991 - Dumbarton Oaks.jpg", caption:"The Anti-Lebanon seen from ʿAnjar in the Beqaa.", credit:"Frank Kidner, Dumbarton Oaks, CC BY-SA 4.0"}],
 jezreel:[{file:"Jezreel Valley (997009324451905171.jpg", caption:"Fields of the Jezreel Valley, 1962.", credit:"Boris Carmi, CC BY 4.0"}],
 arabah:[{file:"Aerial photographs of Wadi Arabah IMG 2049.JPG", caption:"The Arabah from the air.", credit:"deror_avi, CC BY-SA 3.0"}],
 jvalley:[{file:"Jordan Valley Panorama.jpg", caption:"The Jordan Valley.", credit:"Юкатан, CC BY-SA 3.0"}],
 golan:[{file:"Golan 357PAN.jpg", caption:"The Golan, with the Hermon on the left, 2007.", credit:"Beivushtang, CC BY-SA 3.0"}],
 jezert:[{file:"Judea 2 by David Shankbone.jpg", caption:"Hills of the Judaean Desert.", credit:"David Shankbone, CC BY-SA 3.0"}],
 negev:[{file:"Acacia Negev.JPG", caption:"An acacia in the Negev.", credit:"Wilson44691, public domain"}],
 ramon:[{file:"View of Makhtesh Ramon from its west (4).jpg", caption:"Makhtesh Ramon from its western rim.", credit:"Yuvalr, CC BY-SA 4.0"}],
 sinai:[{file:"Sinai Mountains 2.jpg", caption:"Mountains of southern Sinai.", credit:"Mina009, CC BY-SA 4.0"}],
 shephelah:[{file:"TarumFeb282022.jpg 03.jpg", caption:"Wooded hills of the Shephelah near Tarum, 2022.", credit:"Hagai Agmon-Snir, CC BY-SA 4.0"}],
 sharon:[{file:"WikiAir Flight IL-14-02 - South Sharon Plain.JPG", caption:"Fields of the southern Sharon plain from the air.", credit:"Hanay, CC BY-SA 3.0"}],
 beqaa:[{file:"Beqaa valley 11.jpg", caption:"The Beqaa Valley.", credit:"Freedom's Falcon, CC BY-SA 3.0"}]
};
window.GEOFEATURES.forEach(f => { if (PHOTOS[f.id]) f.photos = PHOTOS[f.id]; });
})();
