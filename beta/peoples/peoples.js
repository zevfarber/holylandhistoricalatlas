// Peoples of the land: the third axis of the atlas. Started 14 Dec 2026, as its own page (not on the map yet).
// First round: the method, worked through on three peoples from different eras, so Zev can react to the shape.
//
// Same rules as the cities and the borders:
//   status "anchor"    = a primary source says it (quote + translation, or image).
//   status "consensus" = scholarly consensus, anchor to come.   status "general" = after 1900, general knowledge, anchor to come.
//   status "ancient"   = a figure given by an ancient writer: evidence, not an estimate (ancient numbers are often round or inflated).
//   anchor.check: absent = seen in the edition named; other text = what has not been seen yet. Nothing here is quoted from memory.
//   Dates are rounded ("c.") unless an anchor fixes them.
//
// presence: [year, level] keyframes. The level (0–1) is how clearly the sources show this people as a distinct group
//   in the land at that time. It is NOT their number (numbers are in "population"). A slope is a tapering, not a date.
// nameLives: after the people fades, the NAME can live on (as a place or a label for someone else). Drawn as a dotted line.
// phases: the names the band carries over time (one people can change name).
// events: kind "arrive" | "event" | "removal" (a removal stop on the main map; "map" gives its id there) | "outside" (happened outside the land).
// places: snapshots of where they lived, each with soft areas (rings of [lon, lat]) and towns.
window.PEOPLES = [

/* ======================================================================= */
{ id:"canaanites", name:"Canaanites / Amorites", era:"Bronze Age → Iron Age", color:"#b0623a",
  lede:"The people of the land's towns and villages in the Bronze Age, writ large. “Canaan” and “Amorite” are names we mostly have from others: the kings who wrote to Pharaoh, the scribes of Mesopotamia, and later the Bible. No text has been found yet in which they name themselves as one people. They did not arrive at a date and did not leave at one: ancient DNA shows a population long settled here, taking in newcomers from the north-east over many centuries, and still the main root of the peoples of the region today. On the coast their line runs on into the people the Greeks called Phoenicians. First pass, from sources already on the atlas and two ancient-DNA studies.",
  domain:[-2000, -200],
  presence:[[-2000,0.45],[-1600,0.7],[-1350,1],[-1150,0.8],[-1000,0.5],[-700,0.25],[-450,0.1],[-300,0]],
  phases:[{from:-1500, to:-1150, label:"Kinaḫḫi (Canaan)"},{from:-1150, to:-500, label:"“Canaanite”, “Amorite” in the Bible"}],
  ending:{ type:"merged", label:"No end: became the later peoples of the land (on the coast, the “Phoenicians”)" },
  q:{
    came:{ status:"anchor",
      text:"They did not come at one time. Genome data from 73 people buried at five sites across the Bronze and Iron Ages fit a mix of two sources: the older local (Neolithic) population, and people related to those of the Zagros mountains or the Caucasus. The second share grew over time, and three of the people studied look like descendants of recent migrants. So “the Canaanites” are the long-settled population of the land plus a slow inflow from the north-east, not a people who arrived. (See also the Hurrians.)",
      anchors:[
        { orig:"“…populations related to the Chalcolithic Zagros or the Bronze Age Caucasus.”",
          trans:"The second of the two sources from which the people who shared “Canaanite” material culture descend; the first is the earlier local Neolithic population. The non-local share rose over time.",
          where:"L. Agranat-Tamir et al., “The Genomic History of the Bronze Age Southern Levant”, Cell 181/5 (2020), pp. 1146–1157 (abstract)", kind:"science" },
        { orig:"“…shared among urban populations inhabiting the coast (Sidon) and inland populations (Jordan)…”",
          trans:"Five people buried at Sidon about 3,700 years ago: the same “Canaanite-related” ancestry on the coast and inland.",
          where:"M. Haber et al., “Continuity and Admixture in the Last Five Millennia of Levantine History from Ancient Canaanite and Present-Day Lebanese Genome Sequences”, American Journal of Human Genetics 101/2 (2017), pp. 274–282 (abstract)", kind:"science" }
      ] },
    names:{
      own:{ status:"none", text:"Nothing found yet. In their own letters the kings of the land name themselves by their town (“the man of Hazor”, “the man of Lachish”), not by a people. “Canaan” is the name of the land in letters between the great kings and Pharaoh; the example below is from the king of Babylon. Letters in which a king of the land itself uses the name (Tyre, for one) are still to check, as are much later coins of a coastal city said to read “in Canaan”.",
        anchors:[{ orig:"[KUR K]i-na-aḫ-ḫi KUR-ka ù LUGAL.[MEŠ-ša ÌR.MEŠ-ka]", trans:"“Canaan is your land, and [its] king[s are your servants].”", where:"Amarna letter EA 8, line 25, Burna-Buriash of Babylon to Pharaoh, c. 1350 BCE. Knudtzon, Die El-Amarna-Tafeln I (1915), p. 86. Brackets = restored" }] },
      others:[
        { n:"Canaan (the land)", orig:"Kinaḫḫi", by:"kings writing to Pharaoh, c. 1350 BCE", status:"anchor", see:"names" },
        { n:"Canaanite; Amorite", orig:"הַכְּנַעֲנִי · הָאֱמֹרִי", by:"the Bible", status:"anchor",
          anchor:{ orig:"וְהַחִתִּי וְהַיְבוּסִי וְהָאֱמֹרִי יוֹשֵׁב בָּהָר וְהַכְּנַעֲנִי יוֹשֵׁב עַל־הַיָּם וְעַל יַד הַיַּרְדֵּן", trans:"“…and the Hittite, and the Jebusite, and the Amorite, dwell in the mountains; and the Canaanite dwelleth by the sea, and along by the side of the Jordan.”", where:"Numbers 13:29 (JPS 1917). Shown for how a Hebrew writer used the two names (Amorite for the hills, Canaanite for the coast and the valley), not as a record of events" } },
        { n:"Canaan, father of Sidon", orig:"וּכְנַעַן יָלַד אֶת־צִידֹן בְּכֹרוֹ", by:"the Bible", status:"anchor",
          anchor:{ orig:"וּכְנַעַן יָלַד אֶת־צִידֹן בְּכֹרוֹ וְאֶת־חֵת", trans:"“And Canaan begot Zidon his first-born, and Heth.”", where:"Genesis 10:15 (JPS 1917). The Bible counts Sidon, the city the Greeks called Phoenician, as Canaan's first-born: evidence of how its writers saw the coast, not of descent" } },
        { n:"Avvim (the locals of the south coast)", orig:"הָעַוִּים", by:"the Bible", status:"anchor",
          anchor:{ orig:"חֲמֵשֶׁת סַרְנֵי פְלִשְׁתִּים הָעַזָּתִי וְהָאַשְׁדּוֹדִי הָאֶשְׁקְלוֹנִי הַגִּתִּי וְהָעֶקְרוֹנִי וְהָעַוִּים", trans:"“…the five lords of the Philistines: the Gazite, and the Ashdodite, the Ashkelonite, the Gittite, and the Ekronite; also the Avvim.”", where:"Joshua 13:3 (JPS 1917); see also Deuteronomy 2:23, “the Avvim, that dwelt in villages as far as Gaza”. Evidence that Hebrew writers, centuries later, had a name for a people near Gaza who were not Philistines. That these are the Canaanites who lived under Philistine rule is the proposal of A. Faust and Z. Farber, The Bible's First Kings (2025), p. 294; see the Philistines, 10th century BCE" } },
        { n:"Amurru (“the west”, “westerners”)", orig:"Amurru · MAR.TU", by:"scribes of Mesopotamia; in the Amarna letters also a kingdom in the Lebanon", status:"consensus" },
        { n:"Ḫurru", orig:"Ḫꜣrw", by:"Egyptian scribes, for the land and its people", status:"anchor", see:"hurrians" }
      ] },
    where:{ status:"consensus",
      text:"Town-kingdoms across the land and up the coast: Hazor, Megiddo, Shechem, Jerusalem, Gezer, Lachish, Ashkelon, Gaza, Akko, Tyre, Sidon, each with its own king and its own fields. There was no one Canaanite state. The map shows where the towns stood, not a border." },
    population:[
      { y:-1350, label:"Late Bronze Age", value:"No estimate checked yet", status:"none", how:"", source:"Estimates from the built-up area of excavated towns exist in print; none has been read against its source yet" }
    ],
    ending:{ status:"anchor",
      text:"There is no end. After about 1150 BCE the same population appears under new names: Israel and Judah in the hills, Philistines (newcomers who married in) on the south coast, Tyrians and Sidonians on the north coast, Ammon, Moab and Edom east of the Jordan. “Canaanite” fades as a living name in the land, while the people stay. The DNA says the same thing from the other end: people of the region today draw much of their ancestry from the Bronze Age population. Ancestry is not identity, though: it shows who descends from whom, not what anyone called themselves.",
      anchors:[
        { orig:"“…substantial genetic continuity in the Levant since at least the Bronze Age.”", trans:"Present-day Lebanese draw most of their ancestry from a Canaanite-related population.", where:"Haber et al., American Journal of Human Genetics 101/2 (2017) (abstract)", kind:"science" },
        { orig:"“…the critical role of post-Bronze-Age migrations into the region over the past 3,000 years.”", trans:"The same study that finds the continuity also finds later ancestry it cannot fully model: continuity, with newcomers.", where:"Agranat-Tamir et al., Cell 181/5 (2020) (abstract)", kind:"science" }
      ],
      views:[
        { who:"One view (J. Quinn, In Search of the Phoenicians, 2018)", says:"The “Phoenicians” were not a people in their own eyes: the name is the Greeks'; the coast's people named themselves by city or family.", status:"to quote" },
        { who:"The other view (holders still to name, each in their own words)", says:"From the Iron Age the coastal cities share a script, a style and a sea trade distinct enough to speak of a Phoenician culture of its own.", status:"to quote" }
      ] }
  },
  events:[
    { y:-1350, label:"“Canaan is your land”", kind:"event", status:"anchor", text:"The king of Babylon to Pharaoh, in the Amarna letters: the clearest dated use of the name for the land and its kings." },
    { y:-1150, label:"New names in the land", kind:"event", status:"consensus", text:"Egypt's rule ends; over the next two centuries the sources begin to speak of Israel, Philistines, Tyre and Sidon, Ammon, Moab and Edom. No removal of the earlier people is recorded; this is a change of names and rulers. The Bible's conquest stories were written long after and are not used here as a record of events." }
  ],
  places:[
    { label:"c. 1350 BCE", y:-1350, status:"anchor", note:"The towns whose kings wrote to Pharaoh (each is anchored on the main map from its own Amarna letter). The colour marks the settled land between them; its edge is a guess, and nothing is known of a border.",
      areas:[[[34.4,31.4],[34.75,31.3],[35.1,31.35],[35.3,31.6],[35.45,32.0],[35.6,32.5],[35.7,33.1],[35.6,33.6],[35.38,33.65],[35.2,33.3],[35.05,32.95],[34.9,32.6],[34.72,32.05],[34.5,31.65]]],
      towns:[["Hazor",[35.567,33.017]],["Megiddo",[35.184,32.585]],["Shechem",[35.282,32.213]],["Jerusalem",[35.235,31.775]],["Gezer",[34.919,31.859]],["Lachish",[34.848,31.565]],["Tyre",[35.195,33.271]],["Sidon",[35.371,33.563]]] }
  ],
  related:[{ t:"Main map: Egypt's province in Asia, c. 1350 BCE", href:"../merged/#lb" },{ t:"Phoenicians (Coastal Canaanites), on this page", href:"#phoenicians" }],
  todo:["A text in which people of the land call themselves Canaanites: check the Amarna letters from Tyre and Byblos, and the Hellenistic coins of Laodicea/Beirut said to read “in Canaan” (legend not yet read).","Augustine's “Chanani” is NOT usable: Quinn, McLynn, Kerr and Hadas (Papers of the British School at Rome 82, 2014) show the line rests on an editorial error.","Amorites: quote a Mesopotamian text for Amurru, and one Amarna letter of the kingdom of Amurru.","Quote each side of the Phoenician question in its own words, and name the holders of the second view.","Idrimi's “land of Canaan” and Merneptah's stele: wording to check before use.","A population estimate with its method, read at the source.","Fold the Phoenician entry into this line once both are checked."] },

/* ======================================================================= */
{ id:"hurrians", name:"Hurrians", era:"Bronze Age", color:"#5d7f8f",
  lede:"A people of the north (upper Mesopotamia and beyond) whose names turn up among the rulers of the land's towns in the Late Bronze Age, and after whom Egypt called the whole land Ḫurru. What we have is a name, some personal names, and a genetic trail that points the same way; we do not have a Hurrian community that can be put on the map. They lived mixed in among the Semitic-speaking Canaanites, and the two cannot be told apart in the ground. How that mixing worked is a reconstruction from clues (names, rites, ancestry, and peoples named in the Bible), held by many scholars and shown here with what it rests on. So the band is drawn faint on purpose.",
  domain:[-1800, -900],
  presence:[[-1700,0],[-1500,0.2],[-1350,0.35],[-1200,0.3],[-1100,0.1],[-1000,0]],
  nameLives:{ from:-1000, to:-900, label:"“Horites” in the Bible: the same name? (disputed)" },
  phases:[{from:-1500, to:-1150, label:"Ḫurru (Egypt's name)"}],
  ending:{ type:"merged", label:"Merged into the people of the land" },
  q:{
    came:{ status:"anchor",
      text:"Not at a date. The genetic study of Bronze and Iron Age burials in the land finds a share of ancestry related to people of the Zagros or the Caucasus that grows over time, with three individuals who look like descendants of recent migrants. That fits a slow movement of people from the north-east. It does not tell us that those people were Hurrians, or what language they spoke: that link is an inference from the Hurrian names in the texts of the same centuries.",
      anchors:[
        { orig:"“The non-local contribution increased over time…”", trans:"Ancestry related to the Chalcolithic Zagros or the Bronze Age Caucasus, in burials from five sites across the Bronze and Iron Ages; three outliers can be modelled as descendants of recent migrants.", where:"L. Agranat-Tamir et al., “The Genomic History of the Bronze Age Southern Levant”, Cell 181/5 (2020), pp. 1146–1157 (abstract)", kind:"science" }
      ] },
    names:{
      own:{ status:"none", text:"Nothing found in the land. What survives are personal names. The king of Jerusalem in the Amarna letters is Abdi-Ḫeba, “servant of Ḫeba(t)”, a goddess of the Hurrians; scholars count other rulers' names in the letters as Hurrian or Indo-Aryan too (list and references still to quote). A name shows a family's tradition, not what a town's people were.",
        anchors:[{ orig:"àl mât ú-ru-sa-limᵏⁱ", trans:"“…a town of the land of Jerusalem…” From a letter of Abdi-Ḫeba, king of Jerusalem.", where:"Amarna letter EA 290, line 15 (Berlin), c. 1350 BCE. Knudtzon, Die El-Amarna-Tafeln I (1915)" }] },
      others:[
        { n:"Ḫurru (Kharu)", orig:"Ḫꜣrw", by:"Egyptian scribes, for the land and its people", status:"anchor",
          anchor:{ orig:"Ḫ-rw", trans:"“Ḫurru has become a widow for Egypt.”", where:"Merneptah (“Israel”) stele, Cairo JE 34025, near the end, c. 1208 BCE. Breasted, Ancient Records III §617, p. 264", check:"Egyptian wording not yet seen; translation only" } },
        { n:"Horites", orig:"הַחֹרִי", by:"the Bible, for the people of Seir before Edom", status:"anchor",
          anchor:{ orig:"וּבְשֵׂעִיר יָשְׁבוּ הַחֹרִים לְפָנִים וּבְנֵי עֵשָׂו יִירָשׁוּם", trans:"“And in Seir dwelt the Horites aforetime, but the children of Esau succeeded them…”", where:"Deuteronomy 2:12 (JPS 1917). Evidence only that the writer knew a name “Horites” for an earlier people of Seir. Whether that name is “Hurrian” is disputed, and the verse is not used as a record of events" } }
      ] },
    where:{ status:"thin",
      text:"Cannot be drawn. Hurrian names are found among rulers of towns from Jerusalem northwards; there is no area that can be called Hurrian land inside this country. The map marks only the one town where a ruler's Hurrian name is anchored here so far." },
    population:[
      { y:-1350, label:"Late Bronze Age", value:"Nothing found", status:"none", how:"", source:"No count or estimate exists; names in letters cannot be turned into numbers" }
    ],
    ending:{ status:"consensus",
      text:"No end event. The names stop appearing after the Bronze Age, and Egypt's name Ḫurru goes out of use with Egypt's rule. The genetic study includes Iron Age burials and sees no break, so the people carrying that north-eastern ancestry were by then simply part of the land's population. Whether any group still thought of itself as Hurrian in the Iron Age, nothing found so far can say.",
      anchors:[], views:[
        { who:"One reading (holders still to name)", says:"Some of the Bible's peoples of the land (“Horites”, “Hivites”, “Jebusites”, and the “Hittites” of the hill country) keep a memory of Hurrian families. The chain is: Hurrian names and rites in the texts, north-eastern ancestry in the burials, and peoples named in the Bible in the same places, so perhaps these are the same. Each link is an inference.", status:"to quote" },
        { who:"The other reading (holders still to name)", says:"“Horite” is a Semitic word tied to Seir and has nothing to do with Hurrians; the likeness of the names is chance.", status:"to quote" }
      ] }
  },
  events:[
    { y:-1350, label:"A Hurrian-named king in Jerusalem", kind:"event", status:"anchor", text:"Abdi-Ḫeba writes to Pharaoh from Jerusalem. His name honours the Hurrian goddess Ḫebat." },
    { y:-1208, label:"Egypt calls the land Ḫurru", kind:"event", status:"anchor", text:"Merneptah's stele: “Ḫurru has become a widow for Egypt.” By now the name means the land as a whole." }
  ],
  places:[
    { label:"c. 1350 BCE", y:-1350, status:"thin", note:"No area is drawn: there is no known Hurrian territory in the land. Marked: Jerusalem, whose king bears a Hurrian name. More towns will be added as each ruler's name is checked.",
      areas:[], towns:[["Jerusalem",[35.235,31.775]]] }
  ],
  related:[{ t:"Main map: Egypt's province in Asia (Canaan / Ḫurru), c. 1350 BCE", href:"../merged/#lb" },{ t:"Canaanites / Amorites, on this page", href:"#canaanites" }],
  todo:["The other Hurrian and Indo-Aryan ruler names in the Amarna letters, each with its reference.","The full Cell 2020 study: which sites and which centuries carry the rising north-eastern share, and what the Iron Age samples show.","Other ancient-DNA studies of the land's Bronze Age (for example the Megiddo burials) and of the Iron Age.","Finds counted as Hurrian or northern in the land (pottery, seals, the Taanach and Shechem tablets' names).","Horites: quote each reading in its holders' own words.","Egyptian wording of Ḫurru in Merneptah's stele; Papyrus Anastasi I."] },

/* ======================================================================= */
{ id:"israelites", name:"Israelites", era:"Iron Age", color:"#4a6fa5", splits:[{id:"jews", y:-900},{id:"samaritans", y:-720}],
  lede:"The people of the hill country in the Iron Age, in two kingdoms: Israel in the north, with its capital at Samaria, and Judah in the south, at Jerusalem. “Israel” is first written by an Egyptian scribe about 1208 BCE, and then by Moab, Aram and Assyria. Two peoples grow out of this one. The north, after Assyria's conquest, becomes the Samaritans; Judah becomes the Judeans and then the Jews. Both go on calling themselves Israel to this day, while outsiders stop using the name.",
  domain:[-1300, -300],
  presence:[[-1250,0],[-1208,0.35],[-1000,0.6],[-850,1],[-732,0.9],[-720,0.5],[-586,0.25],[-450,0.08],[-400,0]],
  nameLives:{ from:-450, to:-300, label:"“Israel” lives on as the name Jews and Samaritans each use for themselves, to this day" },
  phases:[{from:-1208, to:-930, label:"Israel"},{from:-930, to:-720, label:"Israel (north) and Judah (south)"}],
  ending:{ type:"continues", label:"Did not end: Judeans → Jews and Samaritans" },
  q:{
    came:{ status:"anchor",
      text:"First named about 1208 BCE, among the peoples Pharaoh Merneptah claims to have beaten in Canaan. Where they came from is one of the most argued questions in the field: most archaeologists today see the early hill villages as growing largely out of the land's own population (see Canaanites), others give more weight to groups coming in from the east and south. The views are still to quote here.",
      anchors:[
        { orig:"Israel", trans:"“Israel is desolated, his seed is not.”", where:"Merneptah's Hymn of Victory (the “Israel stele”, Cairo JE 34025), c. 1208 BCE. Breasted, Ancient Records of Egypt III (1906), §617", check:"Egyptian wording not yet seen; translation only" }
      ] },
    names:{
      own:{ status:"thin", text:"Israel, and “children of Israel”, throughout the books their descendants wrote and kept. An inscription of their own from the time of the kingdoms that uses the name has not been found by us yet; the oldest uses on stone are their neighbours'.",
        anchors:[] },
      others:[
        { n:"Israel", orig:"ישראל", by:"Mesha, king of Moab, c. 840 BCE", status:"anchor",
          anchor:{ orig:"עמרי·מלך·ישראל·ויענו·את·מאב·ימן·רבן", trans:"“Omri, king of Israel, he afflicted Moab many days.”", where:"Mesha Stele, lines 4–5 (Louvre AO 5066), c. 840 BCE. Cooke, North-Semitic Inscriptions (1903), no. 1" } },
        { n:"the Israelite", orig:"KUR.sir-ʾa-la-a-a", by:"Shalmaneser III of Assyria, 853 BCE", status:"anchor",
          anchor:{ orig:"ᵐa-ḫa-ab-bu KUR.sir-ʾa-la-a-a", trans:"“Ahab the Israelite.”", where:"Kurkh Monolith of Shalmaneser III, col. ii 91–92, 853 BCE. RIMA 3 A.0.102.2 (Grayson)" } },
        { n:"House of Omri", orig:"KUR.ḫu-um-ri-i", by:"Assyrian kings, for the northern kingdom", status:"anchor",
          anchor:{ orig:"KUR.ḫu-um-ri-i", trans:"“(Bīt-)Ḫumri”: Israel named after Omri's house.", where:"Calah slab of Adad-nirari III, line 12, c. 800 BCE. RIMA 3 A.0.104.8" } },
        { n:"king of Israel", orig:"מלך ישראל", by:"an Aramaean king (Tel Dan stele)", status:"anchor",
          anchor:{ orig:"מלך ישראל … ביתדוד", trans:"An Aramaean king claims to have killed a “king of Israel” and a king of the “House of David”.", where:"Tel Dan Stele, lines 8–9 (Israel Museum), c. 840–800 BCE", check:"seen only in secondary transcriptions; reading “House of David” is the majority view" } }
      ] },
    where:{ status:"anchor",
      text:"The central hill country, the Jezreel valley, Galilee and Gilead (the kingdom of Israel), and the southern hills around Jerusalem and Hebron (Judah). The borders moved with every war; the main map shows them period by period." },
    population:[
      { y:-750, label:"8th century BCE", value:"Estimates exist; not yet checked", status:"none", how:"", source:"M. Broshi and I. Finkelstein, BASOR 287 (1992), count built-up areas of sites for Israel and Judah; the figures are to be read at the source before they are shown" },
      { y:-720, label:"c. 720 BCE", value:"27,290 deported from Samaria", status:"ancient", how:"The Assyrian king's own figure for the people he carried off; copies of the text differ (27,280; one perhaps 47,280).", source:"Sargon II 7 (Khorsabad), lines 23–24 (RINAP 2)" }
    ],
    ending:{ status:"anchor",
      text:"The people did not end; the kingdom of the north did. Assyria took Galilee and Gilead in 732 BCE and Samaria about 720, carried off part of the population, and settled people from elsewhere in their place. Those who stayed, and those brought in, are the beginning of the Samaritans' story. Judah lasted until Babylon destroyed Jerusalem in 586 BCE, and its people are the Judeans of the next entry.",
      anchors:[
        { orig:"URU.sa-me-ri-na al-me ak-šud … 27 LIM 2 ME 90 UN.MEŠ a-šib ŠÀ-šú áš-lu-la", trans:"“I surrounded (and) conquered the city Samaria. I carried off as booty 27,290 of its inhabitants … and allowed the remainder to practice their (normal) occupations.”", where:"Sargon II 7 (Khorsabad), lines 23–24 (RINAP 2)" },
        { orig:"וַיֶּגֶל אֶת־יִשְׂרָאֵל אַשּׁוּרָה", trans:"“…and carried Israel away unto Assyria.”", where:"2 Kings 17:6 (JPS 1917): the Judean account" }
      ], views:[] }
  },
  events:[
    { y:-1208, label:"“Israel” on Merneptah's stele", kind:"arrive", status:"anchor", text:"The first mention of the name. Not an arrival: only the first time anyone wrote it down." },
    { y:-853, label:"“Ahab the Israelite” at Qarqar", kind:"event", status:"anchor", text:"Shalmaneser III lists Ahab among the kings who fought him." },
    { y:-732, label:"Galilee and Gilead taken; people deported", kind:"removal", map:"dep732", status:"anchor", text:"Tiglath-pileser III. A removal stop on the main map." },
    { y:-720, label:"Samaria falls; Israel deported, others brought in", kind:"removal", map:"dep720", status:"anchor", text:"Sargon II. A removal stop on the main map, with the Assyrian and the biblical accounts side by side." }
  ],
  places:[
    { label:"c. 850 BCE", y:-850, status:"anchor", note:"The two kingdoms: Israel in the north, Judah in the south. Edges are approximate; the main map draws them period by period.",
      areas:[[[35.0,32.0],[35.5,31.95],[35.6,32.3],[35.95,32.2],[36.0,32.75],[35.7,33.25],[35.3,33.1],[35.15,32.75],[35.0,32.45]],[[34.9,31.85],[35.45,31.85],[35.45,31.35],[35.2,31.2],[34.85,31.3],[34.8,31.6]]],
      towns:[["Samaria",[35.19,32.276]],["Shechem",[35.282,32.213]],["Jerusalem",[35.235,31.775]],["Hebron",[35.099,31.531]],["Dan",[35.652,33.249]]] }
  ],
  related:[{ t:"Main map: Israel and Judah, c. 800 BCE", href:"../merged/#iron" },{ t:"Judeans → Jews, on this page", href:"#jews" },{ t:"Samaritans, on this page", href:"#samaritans" }],
  todo:["Where the Israelites came from: quote each view in its holders' own words.","An inscription of their own using “Israel”: keep looking.","Population estimates for Israel and Judah (Broshi and Finkelstein 1992): read and cite.","The split into two kingdoms (c. 930 BCE in the Bible's chronology): what outside evidence there is for when Judah stands on its own.","Egyptian wording of the Merneptah line."] },

/* ======================================================================= */
{ id:"jews", name:"Judeans → Jews", era:"Iron Age → today", color:"#2f5597", from:{id:"israelites", y:-900}, splits:[{id:"karaites", y:850}],
  lede:"One people under a name that changes its meaning. First the people of the kingdom of Judah; then, under Persia, Greece and Rome, the Yehudim or Ioudaioi, “Judeans”, at home and abroad; and, by stages, “Jews”: a people known by its law and worship wherever it lives, no longer by a homeland district. The change is like Edomites becoming Idumeans: the same people, a new name in new mouths. Where to put the turn is argued. The default here is the editor's: fuzzily after the Bar Kokhba revolt (135 CE), when Judea itself was emptied of them and even its name was changed. Among themselves they kept the older name too: Israel. They are still here.",
  domain:[-1000, 2030],
  presence:[[-950,0],[-850,0.55],[-701,0.9],[-586,0.55],[-450,0.65],[-160,0.9],[1,1],[70,0.85],[135,0.6],[400,0.5],[640,0.4],[1100,0.25],[1800,0.28],[1882,0.4],[1948,0.9],[2026,1]],
  phases:[{from:-900, to:-586, label:"Judah"},{from:-539, to:135, label:"Yehudim · Ioudaioi (Judeans)"},{from:135, to:2030, label:"Jews"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"anchor",
      text:"Not an arrival but a branching: Judah is the southern of the two Israelite kingdoms. Outside the Bible it is first named in the 9th–8th centuries BCE, by Aram and by Assyria.",
      anchors:[
        { orig:"ù ᵐḫa-za-qi-a-ú KUR.ia-ú-da-a-a ša la ik-nu-šú a-na ni-ri-ia", trans:"“Moreover, as for Hezekiah of the land Judah, who had not submitted to my yoke…”", where:"Annals of Sennacherib (Taylor Prism, British Museum 91032), col. iii 18–19, 701 BCE. RINAP 3/1 Sennacherib 22 (Grayson & Novotny)" }
      ] },
    names:{
      own:{ status:"anchor", text:"Yehudi, Yehudim: at first “a man of Judah”, and already in the Persian period a name carried by people of other tribes and far from Judah (Mordecai, “a Yehudi” in Susa, is of Benjamin). Beside it, always, Israel: on the coins of Bar Kokhba, “Simeon, prince of Israel”, and in the Mishnah, “all Israel”.",
        anchors:[
          { orig:"וָאֶשְׁאָלֵם עַל־הַיְּהוּדִים הַפְּלֵיטָה אֲשֶׁר־נִשְׁאֲרוּ מִן־הַשֶּׁבִי", trans:"“…and I asked them concerning the Jews that had escaped, that were left of the captivity.”", where:"Nehemiah 1:2 (JPS 1917), 5th century BCE. JPS 1917 writes “Jews”; a recent JPS edition writes “Jews” here and “Judean” in Jeremiah 34:9: the translators' choice is the whole question" },
          { orig:"אִישׁ יְהוּדִי הָיָה בְּשׁוּשַׁן הַבִּירָה וּשְׁמוֹ מׇרְדֳּכַי … אִישׁ יְמִינִי", trans:"“There was a certain Jew in Shushan the castle, whose name was Mordecai … a Benjamite.”", where:"Esther 2:5 (JPS 1917)" },
          { orig:"כָּל יִשְׂרָאֵל יֵשׁ לָהֶם חֵלֶק לָעוֹלָם הַבָּא", trans:"“All Israel have a share in the world to come.” (our translation)", where:"Mishnah Sanhedrin 10:1, c. 200 CE (text as on Sefaria)" }
        ] },
      others:[
        { n:"of the land Judah", orig:"KUR.ia-ú-da-a-a", by:"Assyrian kings", status:"anchor", see:"came" },
        { n:"Yehud (the province)", orig:"יהוד", by:"the Persian administration", status:"anchor",
          anchor:{ orig:"אל מראן בגוהי פחת יהוד", trans:"“To our lord Bagohi, governor of Judah.”", where:"Elephantine papyrus, letter to Bagohi, line 1, 407 BCE. Cowley, Aramaic Papyri (1923), no. 30 (= TAD A4.7). Written by Judeans living in Egypt" } },
        { n:"Ioudaioi", orig:"Ἰουδαῖοι", by:"Greek writers and Greek-speaking Jews", status:"consensus" },
        { n:"Iudaea (the province)", orig:"IVDAEA", by:"Rome", status:"anchor",
          anchor:{ orig:"[PO]NTIVS PILATVS [PRAEF]ECTVS IVDA[EA]E", trans:"“Pontius Pilate, prefect of Judaea.”", where:"Pilate stone from Caesarea (Israel Museum, IAA 1961-529), c. 26–36 CE. CIIP II 1277. Brackets = restored" } },
        { n:"Yahūd", orig:"يهود", by:"Arabic", status:"consensus" }
      ] },
    where:{ status:"anchor",
      text:"Judah, then the small Persian province of Yehud around Jerusalem; under the Hasmoneans and Herod, Judea, Galilee, Perea and beyond; after 135 CE mainly Galilee and the Golan, with communities in the south and in the coastal cities; small communities through the Middle Ages and Ottoman centuries (Jerusalem, Safed, Tiberias, Hebron, Gaza and villages); and from the 1880s the new immigration that leads to the State of Israel. Each city on the main map carries its own Jewish history." },
    population:[
      { y:1900, label:"1839 to 1914", value:"about 12,000 (1839); 35,000 (1880); 70,000 (1900); about 85,000 (1914)", status:"estimate", how:"Reports and estimates as the British handbook repeats them, without naming who made them.", source:"The Handbook of Palestine (1922), p. 52" },
      { y:135, label:"132–135 CE", value:"“985 villages razed … 580,000 men slain”", status:"ancient", how:"A Roman senator's figures for the losses of the Bar Kokhba war, written about a century later. Evidence of scale as Romans saw it, not a count.", source:"Cassius Dio 69.14.1, in Xiphilinus' epitome; translation Cary (Loeb)" },
      { y:1900, label:"Ottoman and Mandate censuses", value:"To add", status:"none", how:"", source:"The censuses of 1922, 1931 and the Ottoman registers, read at the source" }
    ],
    ending:{ status:"anchor",
      text:"They did not end, and never left entirely, but they were removed from parts of the land again and again, and each removal is a stop on the main map: Babylon's exile of 586 BCE (with people left in the land), the destruction of 70 CE, the emptying of Judea and the ban on Jerusalem after 135, the expulsions from Jerusalem in the 7th century, the Crusader conquest, and in modern times Hebron and Gaza in 1929 and the places lost in 1948.",
      anchors:[
        { orig:"τὸ πᾶν ἔθνος ἐξ ἐκείνου καὶ τῆς περὶ τὰ Ἱεροσόλυμα γῆς πάμπαν ἐπιβαίνειν εἴργεται", trans:"“The whole nation was prohibited from this time on … from ever going up to the country about Jerusalem.”", where:"Eusebius, Church History 4.6.3 (c. 313 CE); translation McGiffert" },
        { orig:"וְהָעָם הַנִּשְׁאָר בְּאֶרֶץ יְהוּדָה … וַיַּפְקֵד עֲלֵיהֶם אֶת־גְּדַלְיָהוּ", trans:"“And as for the people that were left in the land of Judah … even over them he made Gedaliah … governor.”", where:"2 Kings 25:22 (JPS 1917): after 586 BCE, not everyone was taken" }
      ],
      views:[
        { who:"When does “Judean” become “Jew”? One view (S. Mason, 2007)", says:"Ioudaios means “Judean”, a member of a people with a homeland, all through antiquity; “Jew” as a religious name comes only later.", status:"to quote" },
        { who:"Another view (S. J. D. Cohen, The Beginnings of Jewishness, 1999)", says:"The turn begins in Hasmonean times, when outsiders could join the Judeans by taking on their laws: from then on the name can mean a way of life as well as a birthplace.", status:"to quote" },
        { who:"The default on this page (the editor's call)", says:"Fuzzily after 135 CE. Once Judea was emptied and renamed, the name no longer pointed to a district people lived in; it pointed to the people. The band does not break: it is one people throughout.", status:"consensus" }
      ] }
  },
  events:[
    { y:-701, label:"Sennacherib names “Hezekiah of the land Judah”", kind:"event", status:"anchor", text:"The Assyrian campaign against Judah; Lachish destroyed and its people carried off (see Lachish on the main map)." },
    { y:-586, label:"Jerusalem destroyed; exile to Babylon", kind:"removal", map:"bab586", status:"anchor", text:"A removal stop on Jerusalem's own time line. Part of the people is deported, part stays in the land under Gedaliah." },
    { y:-407, label:"The province of Yehud", kind:"event", status:"anchor", text:"Judeans in Egypt write “to our lord Bagohi, governor of Judah”." },
    { y:70, label:"Jerusalem and the Temple destroyed", kind:"removal", map:"dep70", status:"anchor", text:"A removal stop on the main map." },
    { y:135, label:"After Bar Kokhba: Judea emptied, Jerusalem barred", kind:"removal", map:"dep135", status:"anchor", text:"A removal stop on the main map. From about here this page says “Jews”." },
    { y:630, label:"Heraclius expels the Jews from Jerusalem", kind:"removal", map:"dep630", status:"anchor", text:"A removal stop on the main map." },
    { y:1929, label:"Hebron and Gaza: the Jewish communities leave", kind:"removal", map:"dep1929", status:"anchor", text:"A removal stop on the main map, with each side's account." },
    { y:1948, label:"State of Israel; Jewish places lost in the war", kind:"removal", map:"dep1948b", status:"anchor", text:"The Jewish Quarter of Jerusalem, the Etzion bloc and other places: a removal stop on the main map, beside the far larger Arab displacement of the same war." }
  ],
  places:[
    { label:"c. 700 BCE", y:-700, status:"anchor", note:"The kingdom of Judah.",
      areas:[[[34.9,31.85],[35.45,31.85],[35.45,31.35],[35.2,31.2],[34.85,31.3],[34.8,31.6]]],
      towns:[["Jerusalem",[35.235,31.775]],["Lachish",[34.848,31.565]],["Hebron",[35.099,31.531]]] },
    { label:"c. 1 CE", y:1, status:"consensus", note:"Judea, Galilee and Perea east of the Jordan: where most of the people lived in Herod's time. Samaritans lived between Judea and Galilee, and Greeks in the cities.",
      areas:[[[34.85,32.05],[35.5,32.05],[35.5,31.3],[35.1,31.2],[34.8,31.4]],[[35.15,32.6],[35.65,32.6],[35.65,33.1],[35.2,33.1]],[[35.6,31.5],[35.85,31.5],[35.85,32.3],[35.6,32.3]]],
      towns:[["Jerusalem",[35.235,31.775]],["Sepphoris",[35.279,32.753]],["Tiberias",[35.54,32.79]],["Jericho",[35.444,31.871]]] },
    { label:"c. 400 CE", y:400, status:"consensus", note:"After 135 CE: Galilee and the Golan, where the Mishnah and the Jerusalem Talmud were made. Faint: the villages of the far south of the Judean hills (Susya, Eshtemoa) and En-gedi.",
      areas:[[[35.15,32.6],[35.9,32.7],[35.9,33.15],[35.2,33.1]],[[34.9,31.5],[35.45,31.5],[35.4,31.3],[34.95,31.3]]],
      faintAreas:[1],
      towns:[["Tiberias",[35.54,32.79]],["Sepphoris",[35.279,32.753]],["Susya",[35.112,31.406]]] },
    { label:"c. 1000", y:1000, status:"anchor", note:"Under the caliphs, before the Crusades. What is anchored so far is Jerusalem, in two Muslim visitors' words. Al-Muqaddasī, a native of the city, about 985: “Everywhere the Christians and the Jews have the upper hand”; and of Syria as a whole, “for the most part, the assayers of coin, the dyers, bankers, and tanners, are Jews”. Nāṣir-i Khusraw, 1047: “the Christians and the Jews come up to Jerusalem in great numbers, in order to make their visitation of the Church … and the synagogue that is there”. (Both as translated by G. Le Strange, Palestine under the Moslems, 1890, pp. 22, 86, 88; the first “somewhat condensed”, he says. The Arabic and Persian are still to quote.) Neither gives numbers. Communities at Ramla, Tiberias and in the coast towns in these centuries are known from the letters of the Cairo Geniza; none has been read here yet, so they are marked as still to anchor. In 1099 the Crusaders killed or drove out the Jews of Jerusalem; the main map tells it.",
      areas:[], towns:[["Jerusalem",[35.235,31.778]],["Ramla · to anchor",[34.866,31.928]],["Tiberias · to anchor",[35.54,32.79]]] },
    { label:"c. 1170", y:1170, status:"anchor", note:"Under the Crusader kingdom, as counted by the traveller Benjamin of Tudela, town by town: Tyre “about 500 Jews”, Ramleh “about 300”, Akko “about 200”, Caesarea “about 200 Jews and 200 Cuthim” (Samaritans), Ascalon “about 200 Rabbanite Jews … also about forty Karaites”, Tiberias “about fifty”, ʿAlma “about fifty”; one or two dyers each at Lydda, Bethlehem, Jaffa and Jezreel; none at Nablus, Sebastia or Jabneh. For Jerusalem the manuscripts differ: “about 200 Jews who dwell under the Tower of David”, or four. (The Itinerary of Benjamin of Tudela, tr. M. N. Adler, 1907, pp. 30–46 of the Hebrew text's numbering.) His figures may count households or men; he was there about seventy years after the killings and expulsions of 1099.",
      areas:[], towns:[["Tyre · c. 500",[35.196,33.271]],["Akko · c. 200",[35.07,32.922]],["Caesarea · c. 200",[34.892,32.5]],["Ramleh · c. 300",[34.866,31.928]],["Ascalon · c. 200",[34.547,31.662]],["Jerusalem · 200 or 4",[35.235,31.778]],["Tiberias · c. 50",[35.54,32.79]],["ʿAlma · c. 50",[35.497,33.05]]] },
    { label:"c. 1210", y:1210, status:"anchor", note:"After Saladin: Galilee again. The pilgrim Samuel ben Samson, 1210, of Safed and the villages around it: “In these places there are Jewish communities numbering in each case more than five times the ‘minyan’ of ten.” Petaḥiah of Regensburg, about 1180: at Tiberias “there is a congregation”, communities in the land number “only one hundred, two hundred, or three hundred families”, and “There are Jews at Acre.” (Both in E. N. Adler, Jewish Travellers, 1930, pp. 85–86, 106–107.) For Jerusalem, Naḥmanides' letter of 1267 is summarised as finding only two Jews there, brothers and dyers (Jewish Encyclopedia, 1906, “Jerusalem”); his Hebrew is still to quote. Akko's community ended with the city's fall in 1291.",
      areas:[], towns:[["Safed · 50 or more",[35.496,32.966]],["Gush Ḥalav",[35.445,33.02]],["Tiberias",[35.54,32.79]],["Akko",[35.07,32.922]],["Jerusalem · 2 (1267)",[35.235,31.778]]] },
    { label:"1481–1488", y:1485, status:"anchor", note:"Late Mamluk rule, in two Italian Jews' counts of households. Meshullam of Volterra, 1481: Jerusalem “about two hundred and fifty Jewish householders”; Gaza “about fifty (sixty) Jewish householders, artisans” and “four Samaritan householders”; Hebron “About twenty”. Obadiah of Bertinoro, 1488: in Jerusalem “about seventy families of the poorest class have remained”, where there had been “about three hundred families”; Hebron “twenty families, all Rabbanites”; and, by hearsay, “the Jews live quietly and peaceably with the Arabs in Safed, in the village of Cana, and in all Galilee”. (E. N. Adler, Jewish Travellers, 1930, pp. 180–189, 233–245.) The fall in Jerusalem between the two is Obadiah's own account: taxes and the community's elders drove families away. The years 1267–1480 between are still empty.",
      areas:[], towns:[["Jerusalem · 250, then 70",[35.235,31.778]],["Hebron · c. 20",[35.1,31.53]],["Gaza · c. 50–60",[34.46,31.5]],["Safed",[35.496,32.966]],["Kafr Kanna",[35.34,32.745]]] },
    { label:"c. 1560", y:1560, status:"consensus", note:"After the Ottoman conquest and the arrival of Jews expelled from Spain: a small community in a few towns, with Safed for a time rivalling Jerusalem. The British handbook of 1922 sums it up: “Little more than a generation saw the Jewish community in Palestine some ten thousand in number … A strong rival to Jerusalem quickly grew up in the north Galilean town of Safed” (pp. 50–51). A modern summary; the Ottoman registers are still to enter.",
      areas:[], towns:[["Safed",[35.496,32.966]],["Jerusalem",[35.235,31.778]],["Hebron",[35.1,31.53]],["Tiberias",[35.53,32.79]],["Pekiʿin",[35.33,32.975]],["Gaza",[34.46,31.5]]] },
    { label:"1922", y:1922, status:"anchor", note:"79,293 Jews in the British count (Handbook of Palestine, 1922, p. 33), up from “about 12,000” reported for 1839 and 35,000 estimated for 1880 (p. 52). The old communities of Jerusalem, Safed, Tiberias and Hebron, the new town of Tel Aviv beside Jaffa, Haifa, and farming villages on the coastal plain and in Galilee. Only a few of the villages are marked.",
      areas:[], towns:[["Jerusalem",[35.235,31.778]],["Tel Aviv – Jaffa",[34.77,32.07]],["Haifa",[34.99,32.82]],["Safed",[35.496,32.966]],["Tiberias",[35.53,32.79]],["Hebron",[35.1,31.53]],["Petah Tikva",[34.887,32.087]],["Rishon LeZion",[34.8,31.97]],["Zikhron Yaʿakov",[34.954,32.571]],["Rosh Pinna",[35.54,32.97]],["Degania",[35.575,32.708]]] },
    { label:"Today", y:2026, status:"general", note:"The State of Israel, where Jews are the majority: the coastal plain, Galilee, the Negev and Jerusalem. The wash is approximate. Jews also live in settlements in the West Bank and on the Golan; how those are described differs by who is speaking, and the main map gives each side's words. General knowledge, still to anchor with census figures.",
      areas:[[[34.27,31.22],[34.49,31.6],[34.75,32.05],[34.95,32.8],[35.1,33.09],[35.55,33.27],[35.65,33.25],[35.62,32.7],[35.57,32.4],[35.4,32.5],[35.05,32.52],[34.98,32.2],[34.98,31.9],[35.2,31.8],[34.9,31.45],[35.1,31.33],[35.42,31.4],[35.4,31.2],[35.15,30.3],[34.95,29.55],[34.6,30.4]]],
      towns:[["Jerusalem",[35.215,31.778]],["Tel Aviv",[34.78,32.08]],["Haifa",[34.99,32.82]],["Beersheba",[34.79,31.25]],["Eilat",[34.95,29.557]],["Tiberias",[35.53,32.79]],["Ashdod",[34.65,31.8]]] }
  ],
  related:[{ t:"Main map: after the Bar Kokhba revolt (removal stop)", href:"../merged/#dep135" },{ t:"Israelites, on this page", href:"#israelites" }],
  todo:["Medieval, Ottoman and modern snapshots of where Jews lived, and the census figures.","Quote Mason, Cohen and others on “Judean” and “Jew” in their own words.","Bar Kokhba's coins (“Simeon, prince of Israel”; “year one of the redemption of Israel”): cite a coin by catalogue number with the Hebrew legend.","The groups within: Rabbanites and Karaites; Ashkenazi, Sephardi, Mizrahi, Yemenite, Ethiopian, Russian. Each to be shown at the finer level.","Greek and Arabic uses of the name: anchors."] },

/* ======================================================================= */
{ id:"samaritans", name:"Samaritans", era:"After 720 BCE → today", color:"#2a8a8a", from:{id:"israelites", y:-720},
  lede:"The Israelites of the north after the kingdom fell: the people of the hills around Shechem, whose holy place is Mount Gerizim. They call themselves Israel, and “keepers”. Their beginning is told in opposite ways by Jewish and Samaritan tradition. Read apart from that quarrel, the evidence points to the northern Israelites who stayed on the land, joined over time by the people Assyria settled among them. They were once many; they are still here, a small community.",
  domain:[-800, 2030],
  presence:[[-720,0],[-650,0.3],[-450,0.7],[-330,0.85],[-111,0.8],[100,0.8],[400,0.85],[484,0.7],[529,0.4],[640,0.3],[1300,0.15],[1900,0.08],[2026,0.1]],
  phases:[{from:-720, to:-200, label:"Israelites of Samaria"},{from:-200, to:2030, label:"Samaritans · “Israelites of Mount Gerizim”"}],
  ending:{ type:"here", label:"Still here, on Mount Gerizim and in Holon" },
  q:{
    came:{ status:"anchor",
      text:"They did not come; most of their forebears stayed. The Assyrian king's own inscriptions say he carried off 27,290 people from Samaria, left the rest to their work, and settled people from other conquered lands there. Deportation fell mostly on the elite and the craftsmen of the cities. I. Koch, an archaeologist of the period, sums up the outcome: the native and the imported populations merged, and by Hellenistic times a Samaritan identity had formed. The two religious traditions each tell only half of this: see “How did they end?” for each in its own words.",
      anchors:[
        { orig:"“…the native and imported populations eventually merged…”", trans:"…and by the Hellenistic period a new, Samaritan, social identity developed. Deportees can be seen at Tel Hadid and Gezer, where cuneiform tablets of these years bear Mesopotamian names.", where:"I. Koch, “Assyrian Deportation and Resettlement: The Story of Samaria”, TheTorah.com (8 Aug. 2019); he cites G. Knoppers, Jews and Samaritans (2013), and Y. Levin (2013) on Samaritan origins", kind:"science" },
        { orig:"URU.sa-me-ri-na al-me ak-šud … 27 LIM 2 ME 90 UN.MEŠ a-šib ŠÀ-šú áš-lu-la", trans:"“I surrounded (and) conquered the city Samaria. I carried off as booty 27,290 of its inhabitants … and allowed the remainder to practice their (normal) occupations.”", where:"Sargon II 7 (Khorsabad), lines 23–24 (RINAP 2)" },
        { orig:"Tamudu, Ibādidi, Marsīmani, Ḫayappa", trans:"“(As for) the Tamudu, [I]bādidi, Marsīma[ni], (and) Ḫayappa (tribes), faraway Arabs … I deported the remainder of them, and (re)settled (them) in the city Samaria.”", where:"Sargon II 1 (Khorsabad Annals), lines 120–123 (RINAP 2)" }
      ] },
    names:{
      own:{ status:"anchor", text:"Israelites. On the Greek island of Delos, about 200 BCE, a community far from home describes itself as Israelites who send their offerings to holy Mount Gerizim. Also Shamerim, “keepers” (of the Torah), which they set against the outsiders' “Shomronim”, people of Samaria (their wording still to quote).",
        anchors:[{ orig:"[οἱ ἐν Δήλῳ] Ἰσραηλῖται οἱ ἀπαρχόμενοι εἰς ἱερὸν ἅγιον Ἀργαριζεὶν", trans:"“[The] Israelites [on Delos] who make offerings to holy, sacred Argarizein (Mount Gerizim).” (our translation)", where:"Honorific inscription from Delos, c. 250–175 BCE. IJO I Ach 66 = SEG 32.810; Greek as given by P. Harland, Associations in the Greco-Roman World, no. 222a. Brackets = restored" }] },
      others:[
        { n:"Samaritans (people of Samaria)", orig:"הַשֹּׁמְרֹנִים", by:"the Bible, once", status:"anchor",
          anchor:{ orig:"בְּבֵית הַבָּמוֹת אֲשֶׁר עָשׂוּ הַשֹּׁמְרֹנִים", trans:"“…in the houses of the high places which the Samaritans had made.”", where:"2 Kings 17:29 (JPS 1917). Here the word means the earlier people of Samaria" } },
        { n:"Cutheans", orig:"Χουθαῖοι · כותים", by:"Josephus and the rabbis: “people from Cuthah”, a name that denies they are Israel", status:"consensus" },
        { n:"Samareitai", orig:"Σαμαρεῖται", by:"Greek and Byzantine writers", status:"anchor", see:"main map, 529 CE" },
        { n:"al-Sāmira", orig:"السامرة", by:"Arabic, and their own Arabic chronicles", status:"consensus" }
      ] },
    where:{ status:"consensus",
      text:"The hills of Samaria around Shechem and Mount Gerizim; in Roman and Byzantine times also the coastal plain and cities such as Caesarea, and communities abroad (Delos, Egypt, Damascus). Today two communities: Kiryat Luza on Mount Gerizim, and Holon." },
    population:[
      { y:529, label:"529 CE", value:"“100,000 perished” (Procopius); “20,000 fell” (Malalas)", status:"ancient", how:"Two Byzantine writers' figures for the dead of the revolt. They do not agree, and neither is a count; both show a people numbered in the many tens of thousands.", source:"Procopius, Secret History 11.29; John Malalas, Chronographia 18.35" },
      { y:1170, label:"c. 1170", value:"Nablus “about 1,000 Cuthim”; Ascalon “about 300 Cuthim”; Caesarea “200 Cuthim”", status:"anchor", how:"A Jewish traveller's round figures, town by town; they may count households or men. “Cuthim” is the Jewish name for Samaritans.", source:"The Itinerary of Benjamin of Tudela, tr. M. N. Adler (1907), pp. 32–33, 44 of the Hebrew text's numbering" },
      { y:1922, label:"1922", value:"157 Samaritans", status:"anchor", how:"The British administration's estimate.", source:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 33" },
      { y:2025, label:"Today", value:"Under a thousand people, in two communities", status:"general", how:"", source:"Figure to cite from the community's own count" }
    ],
    ending:{ status:"anchor",
      text:"They did not end, but they were broken as a large people between the 2nd century BCE and the 6th century CE: John Hyrcanus destroyed their temple on Gerizim; the emperor Zeno took the mountain from them; and the revolts against Byzantium ended in mass death, flight and enslavement in 529. Each of these is a stop on the main map. After that came centuries of conversion and attrition under Byzantine and then Muslim rule, still to anchor.",
      anchors:[
        { orig:"καὶ λέγονται μυριάδες ἀνθρώπων δέκα ἐν τῷ πόνῳ τούτῳ ἀπολωλέναι", trans:"“And it is said that one hundred thousand men perished in this struggle, and the land … became in consequence destitute of farmers.” (Dewing)", where:"Procopius, Secret History 11.29 (c. 550)" },
        { orig:"فمن لم يسجد يقتله بالسيف او يصلبه او يحرقه بالنار", trans:"“Whoever did not prostrate himself he would kill by the sword, or crucify, or burn with fire.” The Samaritan memory of Zeno. (AI translation, not yet checked by a reader of Arabic)", where:"Abu'l-Fath, Kitāb al-Taʾrīkh (Samaritan chronicle, 14th century), ed. Vilmar (1865), p. 172" }
      ],
      views:[
        { who:"Jewish tradition (2 Kings 17; Josephus; the rabbis)", says:"They are foreigners: “the king of Assyria brought men from Babylon, and from Cuthah … and placed them in the cities of Samaria instead of the children of Israel” (2 Kings 17:24). Hence “Cutheans”.", status:"anchor" },
        { who:"Samaritan tradition", says:"They are Israel, the tribes of Joseph and Levi, who never left the land and kept the true holy place on Gerizim; it was Judah that broke away. Their own chronicles are still to quote here.", status:"to quote" },
        { who:"A voice from the north, in a Judean book (Ezra 4:2)", says:"“Let us build with you; for we seek your God, as ye do; and we do sacrifice unto Him since the days of Esarhaddon king of Assyria, who brought us up hither.” The speakers, as the writer tells it, worship Israel's God and descend from people Assyria brought in.", status:"anchor" },
        { who:"The assessment of historians (I. Koch 2019; G. Knoppers 2013)", says:"The middle road between “purely Israelite” and “purely outsiders”: a mixed population. Northern Israelites who remained and deportees settled among them merged over the following centuries. In Koch's words, “the native and imported populations eventually merged”; he cites Knoppers for it, and points to towns where the newcomers have left traces.", status:"anchor" }
      ] }
  },
  events:[
    { y:-720, label:"Samaria falls: some deported, others brought in", kind:"removal", map:"dep720", status:"anchor", text:"The beginning of the Samaritans' separate story. A removal stop on the main map." },
    { y:-407, label:"The province of Samaria under Sanballat's sons", kind:"event", status:"anchor", text:"The Judeans of Elephantine write also “to Delaiah and Shelemiah, the sons of Sanballat, governor of Samaria”: a northern leadership that worshippers of the same God turn to." },
    { y:-200, label:"“Israelites” of Mount Gerizim, on Delos", kind:"event", status:"anchor", text:"Their own name for themselves, in Greek, far from home (c. 250–175 BCE)." },
    { y:-111, label:"John Hyrcanus destroys the temple on Gerizim", kind:"removal", map:"depSamaria", status:"anchor", text:"A removal stop on the main map." },
    { y:484, label:"Zeno drives them off Mount Gerizim", kind:"removal", map:"dep484", status:"anchor", text:"A removal stop on the main map, with Byzantine and Samaritan accounts." },
    { y:529, label:"The revolt is crushed", kind:"removal", map:"dep529", status:"anchor", text:"Mass death, flight and enslavement; a removal stop on the main map." }
  ],
  places:[
    { label:"c. 400 BCE – 400 CE", y:1, status:"consensus", note:"The Samaritan heartland around Shechem and Mount Gerizim. In Roman and Byzantine times they also lived on the coastal plain and in the cities; that spread is still to map.",
      areas:[[[35.0,32.05],[35.45,32.05],[35.5,32.45],[35.05,32.5]]],
      towns:[["Mount Gerizim",[35.273,32.2]],["Shechem / Neapolis",[35.262,32.222]],["Samaria",[35.19,32.276]]] },
    { label:"c. 1170", y:1170, status:"anchor", note:"The three towns where Benjamin of Tudela counts Samaritans: Nablus “about 1,000”, Ascalon “about 300”, Caesarea “200”. Marks, with his figures.", areas:[], towns:[["Nablus · c. 1,000",[35.26,32.22]],["Caesarea · 200",[34.892,32.5]],["Ascalon · c. 300",[34.547,31.662]]] },
    { label:"Today", y:2025, status:"general", note:"Two communities: Kiryat Luza on Mount Gerizim, above Nablus, and Holon.",
      areas:[], towns:[["Kiryat Luza (Mount Gerizim)",[35.273,32.2]],["Holon",[34.78,32.01]]] }
  ],
  related:[{ t:"Main map: Samaria falls, c. 720 BCE", href:"../merged/#dep720" },{ t:"Main map: Nablus", href:"../merged/#nablus" },{ t:"Israelites, on this page", href:"#israelites" }],
  todo:["The Samaritans' own account of their origin, from their chronicles, in their own words.","Knoppers (2013) and Levin (2013): read and quote; what excavations on Mount Gerizim show about when the holy place was built.","“Shamerim”: an anchor for the name.","The centuries after 529: conversion, taxation, emigration; dated evidence for the decline.","Today's numbers, from the community's own count."] },

/* ======================================================================= */
{ id:"karaites", name:"Karaites", era:"Early Islamic → today", color:"#3f6fb5", from:{id:"jews", y:850},
  lede:"Jews who hold to the written Bible and do not accept the rabbis' oral law, the Talmud, as binding. The movement took shape in Iraq and Persia in the 8th and 9th centuries and soon had a centre in Jerusalem, whose members called themselves mourners for Zion. Karaites and Rabbanites have argued for a thousand years over which of them keeps the true tradition, and at times over whether they may marry one another; on this page the Karaites are a branch of the Jews, as both sides' own claim to be Israel implies. This is a first frame.",
  domain:[700, 2030],
  presence:[[780,0],[880,0.4],[1000,0.75],[1099,0.3],[1300,0.2],[1800,0.12],[1948,0.12],[1960,0.5],[2026,0.5]],
  phases:[{from:850, to:1099, label:"The Jerusalem centre"},{from:1099, to:1948, label:"A small community"},{from:1948, to:2030, label:"Arrivals from Egypt"}],
  ending:{ type:"here", label:"Still here; the largest Karaite community in the world" },
  q:{
    came:{ status:"anchor",
      text:"Karaite tradition and the older scholarship begin with Anan ben David in Iraq, who died, by the Jewish Encyclopedia's reckoning, “between 780 and 800”; scholars today tend to see Karaism proper forming in the century after him, out of several groups. Followers settled in Jerusalem in the 9th century. In modern times the community in the land was tiny until the Karaites of Egypt came, most of them in the years after 1948; that last point is general knowledge here, still to anchor.",
      anchors:[
        { orig:"“were finally obliged to emigrate to Jerusalem”", trans:"Of Anan's followers, who there became “mourners for Zion”.", where:"K. Kohler and A. de Harkavy, “Karaites and Karaism”, Jewish Encyclopedia (1906): a Rabbanite-edited reference work of its time, not a Karaite source", kind:"science" }
      ] },
    names:{
      own:{ status:"anchor", text:"Baʿale Miqra or Bene Miqra, “people of Scripture”; Qaraʾim, from miqra, Scripture. The Jerusalem circle of the 9th to 11th centuries: Avele Tsiyon, mourners for Zion. Karaite texts using these names are still to quote in Hebrew.",
        anchors:[
          { orig:"“Ba'ale Miḳra”", trans:"The term “first used by Benjamin al-Nahawendi” (9th century), at the end of one of his books; the encyclopedia renders Karaites as “Followers of the Bible”.", where:"Jewish Encyclopedia (1906), “Karaites and Karaism”", kind:"science" }
        ] },
      others:[
        { n:"Karaites", orig:"קָרָאִים", by:"general usage; also their own", status:"consensus" },
        { n:"Rabbanites, for the other side", orig:"רַבָּנִים", by:"the Karaites' name for Jews who follow the rabbis", status:"consensus" }
      ] },
    where:{ status:"general", text:"Jerusalem, in the 9th to 11th centuries and again in a small way later; Ramla in the early Islamic period. Today chiefly Ramla, Ashdod and other towns of the centre and south. Each of these is still to anchor; the map marks the places only." },
    population:[
      { y:1170, label:"c. 1170, Ascalon", value:"“about forty Karaites”, beside “about 200 Rabbanite Jews”", status:"anchor", how:"A Rabbanite traveller's round figure for one town; it may count households or men.", source:"The Itinerary of Benjamin of Tudela, tr. M. N. Adler (1907), p. 44 of the Hebrew text's numbering" },
      { y:1906, label:"c. 1906, world", value:"“about 10,000 in Russia and about 2,000 in other countries”", status:"estimate", how:"An encyclopedia's estimate for the whole world, not for this land.", source:"Jewish Encyclopedia (1906), “Karaites and Karaism”" },
      { y:2025, label:"Today, Israel", value:"Tens of thousands, by common estimate", status:"general", how:"Estimates in the press run from about 25,000 to 40,000; no official count has been found.", source:"To anchor" }
    ],
    ending:{ status:"general", text:"Still here. In Israel Karaites are Jews under the Law of Return and run their own religious courts; how the state and the rabbinate have each defined their standing, and what Karaites say of it, are still to quote.", anchors:[],
      views:[
        { who:"One way of seeing it: a branch of the Jews (this page's default)", says:"Karaites have always called themselves Israel and Jews, and their quarrel with the Rabbanites is over how to read the same Torah.", status:"consensus" },
        { who:"Other ways", says:"Rabbinic authorities have at times ruled against marriage with Karaites; and in the Russian empire the Karaites of Crimea and Lithuania sought, and won, a legal standing apart from Jews. Those communities are outside this land; their words are still to quote.", status:"to quote" }
      ] }
  },
  events:[
    { y:790, label:"Anan ben David dies, in Iraq", kind:"outside", status:"anchor", text:"“Between 780 and 800” (Jewish Encyclopedia, 1906). Outside the land." },
    { y:880, label:"Mourners for Zion settle in Jerusalem", kind:"arrive", map:"jerusalem", status:"consensus", text:"9th century. The dated Karaite sources (Daniel al-Qumisi and others) are still to quote." },
    { y:1099, label:"The Jerusalem community ends with the Crusader conquest", kind:"removal", map:"jerusalem", status:"consensus", text:"The city's Jews, Karaites among them, are killed, captured or flee: see Jerusalem's 1099 stop. Evidence for the Karaites in particular (the Geniza letters on ransomed captives) is still to quote." },
    { y:1950, label:"The Karaites of Egypt arrive", kind:"arrive", status:"general", text:"General knowledge, anchor to come: years, numbers, where they settled." }
  ],
  places:[
    { label:"c. 1170", y:1170, status:"anchor", note:"The one town where Benjamin of Tudela counts Karaites: Ascalon, “about forty”. Karaites of Jerusalem and Ramla before 1099 are known from the Cairo Geniza and still to anchor.", areas:[], towns:[["Ascalon · c. 40",[34.547,31.662]]] },
    { label:"Today", y:2020, status:"general", note:"Places commonly named. Marks, not counts.", areas:[], towns:[["Ramla",[34.866,31.929]],["Ashdod",[34.65,31.8]],["Jerusalem: old Karaite synagogue",[35.2325,31.775]]] }
  ],
  related:[{href:"#jews", t:"Judeans → Jews"},{href:"../merged/#jerusalem", t:"Jerusalem on the map"},{href:"../merged/#ramla", t:"Ramla on the map"}],
  todo:["Karaite sources in their own words: Daniel al-Qumisi's call to settle in Jerusalem; Salmon ben Yeruham; Sahl ben Matsliah.","What scholars now say about Anan and the beginnings (e.g. M. Gil, F. Astren, M. Polliack): quote each.","1099 and the Geniza letters.","The Jerusalem synagogue and community from the Middle Ages to 1948.","The move from Egypt: years and numbers. Today's numbers from the community.","Standing in Israeli law and in rabbinic rulings, each in its own words."] },

/* ======================================================================= */
{ id:"amalekites", name:"Amalekites", era:"In the Bible", color:"#8c7b6b", basis:"bible",
  lede:"A people known only from the Bible. No inscription of their own, no mention by Egypt, Assyria or any neighbour, and no site that archaeologists agree is theirs has been found. So this entry starts from where the Bible's stories place them, which is three different areas, says what each placement rests on, and then sets out what scholars make of it. The stories were written long after the time they describe; they show what their writers believed, and are not used here as a record of events.",
  domain:[-1300, -600],
  presence:[[-1200,0],[-1100,0.22],[-1000,0.22],[-900,0.08],[-800,0]],
  phases:[{from:-1150, to:-950, label:"the time the stories are set in"}],
  ending:{ type:"unknown", label:"Last named in stories set in David's time; nothing outside the Bible" },
  q:{
    came:{ status:"bible",
      text:"The Bible has no story of their coming: they are simply there, in the desert south, when Israel arrives. Its writers thought of them as very old and once formidable: Balaam's oracles call Amalek “the first of the nations” and measure Israel's future king against Agag, king of Amalek. Nothing outside the Bible says when, or whether, such a people formed.",
      anchors:[
        { orig:"רֵאשִׁית גּוֹיִם עֲמָלֵק וְאַחֲרִיתוֹ עֲדֵי אֹבֵד", trans:"“Amalek was the first of the nations; But his end shall come to destruction.”", where:"Numbers 24:20 (JPS 1917). What the writer believed about Amalek's age" },
        { orig:"וְיָרֹם מֵאֲגַג מַלְכּוֹ וְתִנַּשֵּׂא מַלְכֻתוֹ", trans:"“And his king shall be higher than Agag, And his kingdom shall be exalted.”", where:"Numbers 24:7 (JPS 1917). Agag, the Amalekite king's name in 1 Samuel 15, is here the measure of a great king" }
      ] },
    names:{
      own:{ status:"none", text:"Nothing. Not one word written by an Amalekite is known.", anchors:[] },
      others:[
        { n:"Amalek; the Amalekite", orig:"עֲמָלֵק · הָעֲמָלֵקִי", by:"the Bible", status:"bible",
          anchor:{ orig:"וַיַּךְ שָׁאוּל אֶת־עֲמָלֵק מֵחֲוִילָה בּוֹאֲךָ שׁוּר אֲשֶׁר עַל־פְּנֵי מִצְרָיִם", trans:"“And Saul smote the Amalekites, from Havilah as thou goest to Shur, that is in front of Egypt.”", where:"1 Samuel 15:7 (JPS 1917). Evidence of the name and of where the writer placed them, not of the event" } }
      ] },
    where:{ status:"bible",
      text:"Three areas, each from different stories. (1) The Negev and the desert towards Egypt: the main one, in Numbers, and in the stories of Saul and David. (2) The hill country of Ephraim: one burial notice speaks of “the hill-country of the Amalekites” there, and the Song of Deborah links Ephraim and Amalek. (3) East of the Jordan and the south-east: they appear beside Moab, Ammon and Midian as raiders, and take “the city of palm-trees”; and the story of the four kings in Genesis 14 has a “country of the Amalekites” by Kadesh, on a march through Transjordan and Seir. Whether these are one people, three memories, or a name used loosely for desert raiders is not known.",
      anchors:[
        { orig:"עֲמָלֵק יוֹשֵׁב בְּאֶרֶץ הַנֶּגֶב", trans:"“Amalek dwelleth in the land of the South.”", where:"Numbers 13:29 (JPS 1917). Area 1" },
        { orig:"וַיָּבֹא שָׁאוּל עַד־עִיר עֲמָלֵק וַיָּרֶב בַּנָּחַל", trans:"“And Saul came to the city of Amalek, and lay in wait in the valley.”", where:"1 Samuel 15:5 (JPS 1917). Area 1. The only “city” of Amalek in the Bible; it is not named" },
        { orig:"וַיִּקָּבֵר בְּפִרְעָתוֹן בְּאֶרֶץ אֶפְרַיִם בְּהַר הָעֲמָלֵקִי", trans:"“…and was buried in Pirathon in the land of Ephraim, in the hill-country of the Amalekites.”", where:"Judges 12:15 (JPS 1917). Area 2; compare Judges 5:14, “Out of Ephraim came they whose root is in Amalek”" },
        { orig:"וַיֶּאֱסֹף אֵלָיו אֶת־בְּנֵי עַמּוֹן וַעֲמָלֵק … וַיִּירְשׁוּ אֶת־עִיר הַתְּמָרִים", trans:"“And he gathered unto him the children of Ammon and Amalek … and they possessed the city of palm-trees.”", where:"Judges 3:13 (JPS 1917), of Eglon king of Moab. Area 3; compare Judges 6:3, with Midian and “the children of the east”" },
        { orig:"וַיָּבֹאוּ אֶל־עֵין מִשְׁפָּט הִוא קָדֵשׁ וַיַּכּוּ אֶת־כׇּל־שְׂדֵה הָעֲמָלֵקִי", trans:"“…and came to En-mishpat—the same is Kadesh—and smote all the country of the Amalekites…”", where:"Genesis 14:7 (JPS 1917), in the story of the four kings, whose march comes down the east side of the Jordan and through Seir. The verse shows a writer placing a “country of the Amalekites” by Kadesh. Where that falls on the map depends on which Kadesh the verse means (see Kadesh on the main map)" }
      ] },
    population:[
      { y:-1050, label:"Any period", value:"Nothing found", status:"none", how:"", source:"The Bible's battle numbers are not counts, and there is no other source" }
    ],
    ending:{ status:"bible",
      text:"In the stories, Saul destroys them, yet they raid Ziklag in David's time, and a late note in Chronicles has men of Simeon kill “the remnant of the Amalekites that escaped” at Mount Seir. After that the name is used only as a memory. Outside the Bible there is nothing to say how, when, or whether a people ended.",
      anchors:[
        { orig:"וַיַּכּוּ אֶת־שְׁאֵרִית הַפְּלֵטָה לַעֲמָלֵק וַיֵּשְׁבוּ שָׁם עַד הַיּוֹם הַזֶּה", trans:"“And they smote the remnant of the Amalekites that escaped, and dwelt there unto this day.”", where:"1 Chronicles 4:43 (JPS 1917); verse 42 places this at Mount Seir. Written centuries after the time it speaks of" }
      ],
      views:[
        { who:"Is a real people behind the name? One reading (holders still to name)", says:"Yes: desert herders and raiders of the Negev and Sinai in the 12th–10th centuries BCE, remembered under one name. Such groups leave little in the ground.", status:"to quote" },
        { who:"The other reading (holders still to name)", says:"The Amalekites of the texts are mostly a literary enemy, the model foe of Israel, and cannot be tied to any people known from the ground.", status:"to quote" },
        { who:"A theory about the “city of Amalek”", says:"Tel Masos, the largest site of the Beersheba valley in the 12th–11th centuries BCE, was an Amalekite centre (attributed to I. Finkelstein; argued over in Biblical Archaeology Review in 1980–81 by Z. Herzog and M. Kochavi). Others identify the same site as biblical Hormah (Y. Aharoni) or as early Edom (N. Na'aman, Antiguo Oriente 19, 2021). No find at the site names its people.", status:"theory" }
      ] }
  },
  events:[
    { y:-1020, label:"Saul's war on Amalek (as told)", kind:"event", status:"bible", text:"1 Samuel 15. The date is only the time the story is set in. Shown as a story, not as an event of record." },
    { y:-1005, label:"Amalekites raid Ziklag (as told)", kind:"event", status:"bible", text:"1 Samuel 30:1: “the Amalekites had made a raid upon the South, and upon Ziklag”. In the story this comes after Saul is said to have destroyed them." }
  ],
  places:[
    { label:"In the Bible", y:-1050, status:"bible", style:"bible", note:"Dashed outlines: where the Bible's stories place the Amalekites, not where a people is attested. South: the Negev and the desert towards Egypt. Centre: “the hill-country of the Amalekites” in Ephraim. East, fainter: the Jordan valley and beyond, where they appear as raiders beside Moab and Midian. South-east, fainter: the “country of the Amalekites” by Kadesh in Genesis 14, drawn here by ʿAyn Mūsā near Petra, where D. Ben-Gad HaCohen places a Kadesh on Edom's border (credited on the main map); if the verse means Kadesh-barnea at ʿAyn el-Qudeirat, it falls inside the southern outline. Tel Masos is marked only because one theory puts the “city of Amalek” there.",
      areas:[[[34.25,31.25],[34.9,31.3],[35.3,31.15],[35.2,30.6],[34.7,30.3],[34.2,30.6],[34.0,31.0]],[[35.05,32.08],[35.3,32.1],[35.32,32.3],[35.08,32.3]],[[35.42,31.75],[35.9,31.75],[35.95,32.1],[35.5,32.1]],[[35.2,30.15],[35.65,30.15],[35.7,30.55],[35.25,30.55]]],
      faintAreas:[2,3],
      towns:[["Tel Masos (a theory)",[34.967,31.213]],["City of palm-trees (Jericho)",[35.444,31.871]],["Kadesh? (ʿAyn Mūsā)",[35.48,30.32]]] }
  ],
  related:[{ t:"Midianites / Kenites, on this page", href:"#midianites" }],
  todo:["Name the scholars on each side of the historicity question and quote them.","Tel Masos: read Finkelstein, Herzog, Kochavi, Aharoni and Na'aman at the source and give each position exactly.","Where is Pirathon? Mark it once the identification is checked.","Genesis 36:12 (Amalek as a grandson of Esau): add as what the writers believed about their origin.","Any proposed Amalekite sites in the Negev highlands, with who proposes them."] },

/* ======================================================================= */
{ id:"midianites", name:"Midianites / Kenites", era:"In the Bible", color:"#7c8f86", basis:"bible",
  lede:"Desert peoples of the Bible's south and east: Midian, where Moses is said to have fled and married, and the Kenites, a clan the Bible ties both to Midian and to the Negev of Arad. As with the Amalekites, no text of their own is known, so the entry starts from where the Bible places them. Unlike the Amalekites, there is a body of finds that some scholars connect with them: a painted pottery of north-west Arabia and the Arava. That link is a theory and is shown as one.",
  domain:[-1400, -700],
  presence:[[-1300,0],[-1200,0.25],[-1050,0.25],[-900,0.1],[-800,0]],
  phases:[{from:-1250, to:-1000, label:"the time the stories are set in"}],
  ending:{ type:"unknown", label:"The stories stop; Kenites are said to live among Judah" },
  q:{
    came:{ status:"bible",
      text:"No arrival story. In the Bible Midian is already a land when Moses flees to it, and the Kenites come up into the Negev with Judah. Nothing outside the Bible names either. What Egypt does record, in lists of Amenhotep III (14th century BCE) and Ramesses II (13th century BCE), are lands of Shasu, tent-dwelling herders, in Seir, one of them written YHW. The lists do not name Midian or the Kenites; the link is drawn by scholars (see the views under question 5).",
      anchors:[{ orig:"וַיִּבְרַח מֹשֶׁה מִפְּנֵי פַרְעֹה וַיֵּשֶׁב בְּאֶרֶץ־מִדְיָן", trans:"“But Moses fled from the face of Pharaoh, and dwelt in the land of Midian.”", where:"Exodus 2:15 (JPS 1917). Evidence of the name and the writer's geography, not of the event" }] },
    names:{
      own:{ status:"none", text:"Nothing found. No inscription names Midian or the Kenites from inside.", anchors:[] },
      others:[
        { n:"Midian", orig:"מִדְיָן", by:"the Bible", status:"bible" },
        { n:"the Kenite", orig:"הַקֵּינִי", by:"the Bible", status:"bible",
          anchor:{ orig:"וּבְנֵי קֵינִי חֹתֵן מֹשֶׁה עָלוּ מֵעִיר הַתְּמָרִים אֶת־בְּנֵי יְהוּדָה מִדְבַּר יְהוּדָה אֲשֶׁר בְּנֶגֶב עֲרָד", trans:"“And the children of the Kenite, Moses' father-in-law, went up out of the city of palm-trees with the children of Judah into the wilderness of Judah, which is in the south of Arad.”", where:"Judges 1:16 (JPS 1917)" } }
      ] },
    where:{ status:"bible",
      text:"Midian: a land in the desert, reached from Egypt, and lying beyond Paran on the way from Edom; by long tradition and scholarly consensus, north-west Arabia east of the Gulf of Aqaba. The Bible also shows Midianites beside Moab, and raiding as far as the Jezreel valley with Amalek. Kenites: the Negev of Arad, living among the Amalekites, with one family far north by Kedesh.",
      anchors:[
        { orig:"וַיָּקֻמוּ מִמִּדְיָן וַיָּבֹאוּ פָּארָן", trans:"“And they arose out of Midian, and came to Paran…” (on the way from Edom to Egypt)", where:"1 Kings 11:18 (JPS 1917)" },
        { orig:"וַיֹּאמֶר מוֹאָב אֶל־זִקְנֵי מִדְיָן", trans:"“And Moab said unto the elders of Midian…”", where:"Numbers 22:4 (JPS 1917): Midianites beside Moab" },
        { orig:"עַל־נֶגֶב יְהוּדָה וְעַל־נֶגֶב הַיְּרַחְמְאֵלִי וְאֶל־נֶגֶב הַקֵּינִי", trans:"“Against the South of Judah, and against the South of the Jerahmeelites, and against the South of the Kenites.”", where:"1 Samuel 27:10 (JPS 1917): a “Negev of the Kenites”" },
        { orig:"וַיָּסַר קֵינִי מִתּוֹךְ עֲמָלֵק", trans:"“So the Kenites departed from among the Amalekites.”", where:"1 Samuel 15:6 (JPS 1917)" },
        { orig:"וְחֶבֶר הַקֵּינִי נִפְרָד מִקַּיִן … וַיֵּט אׇהֳלוֹ עַד־אֵילוֹן בְּצַעֲנַנִּים אֲשֶׁר אֶת־קֶדֶשׁ", trans:"“Now Heber the Kenite had severed himself from the Kenites … and had pitched his tent as far as Elon-bezaanannim, which is by Kedesh.”", where:"Judges 4:11 (JPS 1917)" }
      ] },
    population:[
      { y:-1100, label:"Any period", value:"Nothing found", status:"none", how:"", source:"No count or estimate; the Bible's numbers for Midian are not counts" }
    ],
    ending:{ status:"bible",
      text:"In the stories Midian is beaten by Gideon and “lifted up their heads no more”; later books use the name only for the land and its camels. The Kenites are spared by Saul and are last seen living in the south of Judah, which reads as a clan absorbed into Judah. Outside the Bible there is no account of either.",
      anchors:[{ orig:"וַיִּכָּנַע מִדְיָן לִפְנֵי בְּנֵי יִשְׂרָאֵל וְלֹא יָסְפוּ לָשֵׂאת רֹאשָׁם", trans:"“So Midian was subdued before the children of Israel, and they lifted up their heads no more.”", where:"Judges 8:28 (JPS 1917). What the writer believed; not a record of the event" }],
      views:[
        { who:"A theory: the painted pottery is theirs (B. Rothenberg and J. Glass, “The Midianite Pottery”, in Midian, Moab and Edom, 1983, pp. 65–124)", says:"A painted ware made at Qurayyah in north-west Arabia and found at Timna, in the Arava, the Negev and Sinai, in layers of the 13th to 9th centuries BCE, is the pottery of the Bible's Midianites.", status:"theory" },
        { who:"The cautious view (P. J. Parr, “Qurayya”, Anchor Bible Dictionary 5, 1992; and his 1988 study)", says:"The ware is better called by its place of making, “Qurayyah painted ware”: pots do not tell us what their makers called themselves, and no find ties it to the name Midian.", status:"to quote" },
        { who:"I. Knohl: Midian in Seir, Edom and north-west Arabia; the Kenites a Midianite clan by Arad (I. Knohl, מן המעיין אל ההר, ch. 3, “הר סיני והמדיינים־קינים”, pp. 27–29)", says:"The Midianites lived in Seir and Edom and southwards into what is now north-west Saudi Arabia. The Kenites were one of their groups; those who went up with Judah settled in the Negev of Arad, where Ḥorvat ʿUza may be the “Kinah” of Joshua 15:22 and the wadi beside it is still called Wadi el-Qeini (he cites S. Aḥituv and N. Na'aman, 2016).", status:"theory" },
        { who:"I. Knohl, with N. Amzallag: smiths, and the god of the south (same chapter, pp. 26–27, 30–32)", says:"“Kenite” is tied to metalwork (Tubal-cain the smith in Genesis 4:22; Arabic qayn, “smith”), and Midianites and Kenites worked the copper of the south. The Egyptian lists of a Shasu land YHW beside Seir, and the Song of Deborah's “when Thou didst go forth out of Seir”, are taken to show that the worship of Israel's God began among these peoples (the “Kenite hypothesis”, older than the discovery of the lists).", status:"theory" },
        { who:"Reservations, as Knohl himself reports them (pp. 27 n. 3, 32 n. 11)", says:"Sh. Chen (2021) doubts that the Egyptian lists bear on the history of biblical religion; C. Frevel (2021) rejects the Kenite hypothesis and dates the rise of this worship to the kings of the house of Omri. Knohl answers both. Their own words are still to read.", status:"to quote" }
      ] }
  },
  events:[
    { y:-1130, label:"Gideon and the Midianite raiders (as told)", kind:"event", status:"bible", text:"Judges 6–8: Midian, Amalek and “the children of the east” raid the Jezreel valley at harvest. The date is only the time the story is set in." },
    { y:-1020, label:"Kenites leave the Amalekites (as told)", kind:"event", status:"bible", text:"1 Samuel 15:6: Saul warns the Kenites away before his attack." }
  ],
  places:[
    { label:"In the Bible", y:-1100, status:"bible", style:"bible", note:"Dashed outlines: where the Bible places them, not where a people is attested. South-east: the land of Midian, by consensus east of the Gulf of Aqaba. In the Negev: the Kenites by Arad. Fainter: beside Moab. Fainter still, along Seir and Edom: where I. Knohl places Midianites as well. Timna is marked because Qurayyah painted ware, which one theory calls Midianite, was found at its Egyptian copper mines; Ḥorvat ʿUza because Knohl and others connect it with the Kenites (position approximate).",
      areas:[[[35.0,29.3],[35.8,29.3],[36.6,28.4],[36.8,27.6],[36.0,27.2],[35.3,27.8],[34.78,28.2],[34.88,28.8]],[[34.95,31.32],[35.3,31.32],[35.32,31.1],[34.95,31.08]],[[35.6,31.6],[35.92,31.6],[35.92,31.95],[35.6,31.95]],[[35.3,29.75],[35.75,29.75],[35.8,30.9],[35.4,30.9]]],
      faintAreas:[2,3],
      towns:[["Timna (painted ware found)",[34.95,29.77]],["Arad",[35.126,31.281]],["Ḥorvat ʿUza (Kinah?)",[35.165,31.209]]] }
  ],
  related:[{ t:"Amalekites, on this page", href:"#amalekites" },{ t:"Main map: Timna", href:"../merged/#timna" }],
  todo:["Read Rothenberg and Glass (1983) and Parr (1988, 1992) and quote each exactly; add the later dating studies of the ware.","Mark Qurayyah and Tayma once their positions and finds are checked.","Any mention of Midian outside the Bible (Greek and Arab geographers' “Madian/Madyan”): check, as evidence for the name's later life.","Knohl's book: full publication details; read Aḥituv and Na'aman (2016) on Ḥorvat ʿUza, Amzallag (2009, 2014, 2015), Chen (2021) and Frevel (2021) at the source and quote each.","The Egyptian Shasu lists (Amenhotep III; Ramesses II): the hieroglyphic wording and edition, and Ḥorvat ʿUza's exact position.","Kenites: 1 Samuel 30:29 and 1 Chronicles 2:55.","Egyptian texts on the Shasu of the same deserts: are they relevant here? Scholars' views to quote."] },

/* ======================================================================= */
{ id:"philistines", name:"Philistines", era:"Ancient", color:"#8a6fa8",
  lede:"Newcomers from the Aegean world who settled the southern coast early in the 12th century BCE, became five city-kingdoms, and faded into the coastal population after Babylon's conquest. Their name outlived them: Philistia became Palaistinē, Palestine.",
  domain:[-1300, 0],
  presence:[[-1200,0],[-1150,1],[-850,0.95],[-700,0.85],[-604,0.8],[-560,0.45],[-430,0.3],[-330,0.08],[-280,0]],
  nameLives:{ from:-330, to:0, label:"the name lives on as Philistia → Palaistinē (see the Names page)" },
  phases:[{from:-1180, to:-300, label:"Peleset · Pelishtim · Palastu"}],
  ending:{ type:"merged", label:"Merged into the coastal population; the name survived as a place-name" },

  q:{
    came:{ status:"anchor",
      text:"Early in the 12th century BCE (c. 1175 BCE, rounded). Ramesses III of Egypt, in his eighth year, lists the Peleset among the peoples of the sea who came against Egypt. Excavations at Ashkelon, Ashdod, Ekron and Gath show a new, Aegean-style pottery, cooking and building in the same decades. Where exactly they came from (Crete, Cyprus, the Aegean, western Anatolia) is still argued.",
      anchors:[
        { orig:"(The Egyptian text is not quoted here.)",
          trans:"“Their confederation was the Peleset, Theker, Shekelesh, Denye(n), and Weshesh, lands united. They laid their hands upon the lands to the (very) circuit of the earth…”",
          where:"Medinet Habu, Year 8 inscription of Ramesses III (Medinet Habu I, pl. 46, lines 16–18). Translation W. F. Edgerton and J. A. Wilson, Historical Records of Ramses III (Chicago 1936), p. 53" },
        { orig:"“…the early Iron Age population was genetically distinct due to a European-related admixture.”",
          trans:"Ancient DNA from Ashkelon: infants buried in the 12th century BCE carry ancestry from the west that the Bronze Age people of the city did not have.",
          where:"M. Feldman et al., “Ancient DNA sheds light on the genetic origins of early Iron Age Philistines”, Science Advances 5/7 (2019), eaax0061 (abstract)",
          kind:"science" }
      ],
      aside:{ title:"The same name in the north: Palistin",
        text:"In the 11th–10th centuries BCE a kingdom in northern Syria, centred on the ʿAmuq plain (Tell Taʿyinat, near Antioch) and reaching Aleppo and Hama, carried what looks like the same name. Its king Taita calls himself, in a Luwian hieroglyphic inscription in the temple of the Storm God at Aleppo, “Hero and King of Palistin”; other inscriptions of the kingdom write Walistin. Its earliest levels have Aegean-style pottery like that of the southern coast. Whether the two are one people who took two stretches of coast is a question scholars answer differently.",
        anchors:[
          { orig:"(The Luwian hieroglyphs are not quoted here.)", trans:"“Hero and King of Palistin.”", where:"Inscription ALEPPO 6 of King Taita, temple of the Storm God, Aleppo citadel, 11th century BCE. Reading of J. D. Hawkins (2009), as quoted by J. P. Emanuel, Antiguo Oriente 13 (2015), p. 14", check:"read in Emanuel's article, not yet in Hawkins's edition" }
        ],
        views:[
          { who:"Gershon Galil", says:"Sea Peoples settled in the north as in the south: “a large kingdom named Palistin existed in northwestern Syria and southern Turkey”, “inhabited by different groups including Sea Peoples” who “invaded the Levant in the 12th century BC”. He identifies its king Taita with Toi of Hamath, David's ally in 2 Samuel 8. (University of Haifa statement, 15 December 2014; G. Galil, Semitica 56 (2014), pp. 75–104, not yet read here.)", status:"theory" },
          { who:"Jeffrey Emanuel", says:"An Aegean-related group, “perhaps related to the Philistines of southern Canaan”, settled the ʿAmuq briefly and left the region its name; by Taita's day the kingdom was “a typical Neo-Hittite state”, with the name “all that remained” of them. (Antiguo Oriente 13 (2015), pp. 11–40.)", status:"theory" },
          { who:"J. David Hawkins", says:"Published the inscriptions and the reading Palistin / Walistin, and raised the link with the Philistines; the spelling with W in most of the inscriptions is part of the argument over how the name was pronounced. His own words are still to quote.", status:"to quote" },
          { who:"Benjamin Sass", says:"Dates Taita's inscriptions later than Hawkins does, which changes the history built on them. His own words are still to quote.", status:"to quote" }
        ] } },

    names:{
      own:{ status:"none", text:"No name for themselves as one people survives. Their one long inscription names a king and a city, not a nation: “ruler of Ekron”. They may have thought of themselves first as people of their city." ,
        anchors:[
          { orig:"bt·bn·ʾkyš·bn·pdy·bn·ysd·bn·ʾdʾ·bn·yʿr·šr ʿqrn",
            trans:"“The temple which Achish son of Padi, son of Yasid, son of Ada, son of Yaʿir, ruler of Ekron, built…”",
            where:"Royal dedicatory inscription from Ekron (Tel Miqne), first half of the 7th century BCE, Israel Museum IAA 1997-2912. Reading of S. Gitin, T. Dothan and J. Naveh, IEJ 47 (1997)",
            check:"seen in a reproduction of the edition, not yet in IEJ 47 itself" }
        ] },
      others:[
        { n:"Peleset", orig:"(Egyptian)", by:"Egypt (Ramesses III)", status:"anchor", see:"came" },
        { n:"Palistin / Walistin", orig:"(Luwian)", by:"a kingdom of northern Syria, 11th–10th centuries BCE, for itself; whether it is the same people is argued", status:"anchor", see:"“The same name in the north”, under the first question" },
        { n:"Pelishtim", orig:"פְלִשְׁתִּים", by:"the Bible", status:"anchor",
          anchor:{ orig:"וְאֵלֶּה טְחֹרֵי הַזָּהָב אֲשֶׁר הֵשִׁיבוּ פְלִשְׁתִּים אָשָׁם לַיהֹוָה לְאַשְׁדּוֹד אֶחָד לְעַזָּה אֶחָד לְאַשְׁקְלוֹן אֶחָד לְגַת אֶחָד לְעֶקְרוֹן אֶחָד", trans:"“And these are the golden emerods which the Philistines returned for a guilt-offering unto the LORD: for Ashdod one, for Gaza one, for Ashkelon one, for Gath one, for Ekron one.”", where:"1 Samuel 6:17. Hebrew (Miqra according to the Masorah) and JPS 1917, via Sefaria" } },
        { n:"Palastu / Pilistu", orig:"KUR.pa-la-as-tú", by:"Assyrian kings", status:"anchor",
          anchor:{ orig:"KUR.pa-la-as-tú", trans:"“…Tyre, Sidon, (Bīt-)Ḫumri (Israel), Edom, (and) Philistia (Palastu), as far as the Great Sea of the Setting Sun.”",
            where:"Calah (Nimrud) slab of Adad-nirari III, lines 12–13, c. 800 BCE. RIMA 3 A.0.104.8 (Grayson)" } },
        { n:"Ashdodites, Ekronites… (by city)", orig:"אַשְׁדּוֹדִים", by:"Assyria and the Bible, often", status:"anchor",
          anchor:{ orig:"וְהָעַרְבִים וְהָעַמֹּנִים וְהָאַשְׁדּוֹדִים", trans:"“…and the Arabians, and the Ammonites, and the Ashdodites…”", where:"Nehemiah 4:1 (4:7 in English Bibles). JPS 1917" } },
        { n:"allophyloi, “the other tribes”", orig:"ἀλλόφυλοι", by:"the Greek Bible (Septuagint), for the Philistines", status:"consensus" }
      ] },

    where:{ status:"anchor",
      text:"Not everyone in Philistia was a Philistine: Canaanites lived among them, in the villages above all (see the 10th century BCE mark on the line). The southern coastal plain: the five cities of Gaza, Ashkelon, Ashdod, Ekron (Tel Miqne) and Gath (Tell es-Safi), with their villages, reaching up into the low hills (the Shephelah), where the border with Judah moved with each war. Gath was destroyed c. 830 BCE and Ekron grew into a great olive-oil town under Assyria." },

    population:[
      { y:-750, label:"c. 750 BCE", value:"about 36,000 in Philistia, and 11,250 in the Gaza region",
        status:"estimate", how:"Counted from the built-up area of known sites (Philistia: 47 sites, about 140 hectares) times a fixed number of people per hectare.",
        source:"M. Broshi and I. Finkelstein, “The Population of Palestine in Iron Age II”, BASOR 287 (1992), Table 1, p. 54",
        range:"One estimate so far; its method gives no range. A second estimate is still to find.", check:"numbers read from a scan with poor text; check against the article" }
    ],

    ending:{ status:"consensus",
      text:"No single end. Three things happened over about four centuries. (1) Mixing began at once: the western DNA of the first generations at Ashkelon can no longer be detected two centuries later. (2) Their way of life drew close to their neighbours' during the Iron Age (they wrote in a Phoenician-like script; their gods had local names), though Assyria still named them as a land. (3) Babylon destroyed Ashkelon in 604 BCE and carried off its king and people, and the Philistine cities never rose again as kingdoms. A last glimpse c. 430 BCE: children in Judah speaking “the speech of Ashdod”. After that the people are gone from our sources; the name stays on the land.",
      anchors:[
        { orig:"“…within no more than two centuries, this genetic footprint introduced during the early Iron Age is no longer detectable…”",
          trans:"The newcomers married into the local population within a few generations.",
          where:"Feldman et al., Science Advances 5/7 (2019), discussion", kind:"science" },
        { orig:"a-na (āl)iš?-qi?-il-lu-nu illik-ma … iṣ-ṣa-bat-su / šarra-šú ik-ta-šad … / āla ana tili u kar-me ut-tir",
          trans:"“He marched to the city of Askelon and captured it in the month of Kislev. He captured its king and plundered it … He turned the city into a mound and heaps of ruins.” (604 BCE; the city's name is read with question marks.)",
          where:"Babylonian Chronicle (BM 21946), obverse 18–20. Wiseman (1956), pp. 68–69" },
        { orig:"וּבְנֵיהֶם חֲצִי מְדַבֵּר אַשְׁדּוֹדִית",
          trans:"“…and their children spoke half in the speech of Ashdod.”",
          where:"Nehemiah 13:24 (c. 430 BCE). JPS 1917" }
      ],
      views:[
        { who:"Some archaeologists", says:"The Philistines were largely absorbed into the culture around them during the Iron Age (“acculturation”); the later “Philistines” are as much a political as an ethnic label.", status:"to quote" },
        { who:"Others", says:"They kept clear markers (for example, not circumcising, which the Bible stresses) until the Babylonian conquest, so the real break is 604 BCE.", status:"to quote" }
      ] }
  },

  events:[
    { y:-1175, label:"Peleset against Egypt", kind:"arrive", status:"anchor", text:"Ramesses III, year 8: the Peleset among the peoples of the sea." },
    { y:-950, label:"Canaanites living among the Philistines: their villages are abandoned, and most cities shrink (10th century BCE)", kind:"event", status:"thin", text:"One proposal for what this shows: A. Faust and Z. Farber (The Bible's First Kings, Cambridge University Press, 2025, pp. 294, 399–400, 407) hold that much of Philistia's population in the 12th and 11th centuries BCE were local Canaanites living under Philistine rule, in villages less Philistine in culture than the great cities, and with mixed populations in the cities too; that the Bible's name for these locals is the Avvim; and that when the highland kingdom of Israel hemmed Philistia in, “the Avvim either abandoned Philistine territory or they were coerced to move” (p. 407). It rests on three things: excavated villages that are abandoned and cities that shrink in the 10th century; differences between sites in decorated pottery and pork-eating; and two Bible verses (Joshua 13:3; Deuteronomy 2:23) written, as the authors say themselves, hundreds of years later. This is a proposal, not a consensus: the dating of these layers and the cause of the abandonment are both argued, and the other explanations are still to quote here." },
    { y:-830, label:"Gath destroyed", kind:"event", status:"consensus", text:"Gath (Tell es-Safi) destroyed, most likely by Hazael of Aram-Damascus (2 Kings 12:18; 12:17 in English Bibles)." },
    { y:-734, label:"Assyrian vassals", kind:"event", status:"anchor", text:"Tiglath-pileser III makes the Philistine kings tribute-payers. Shown on the main map (Assyria, 732 BCE)." },
    { y:-675, label:"Ekron inscription", kind:"event", status:"anchor", text:"Achish of Ekron dedicates a temple; the only long Philistine text, in a Phoenician-like dialect." },
    { y:-604, label:"Ashkelon destroyed; king and people carried off", kind:"event", status:"anchor", text:"Nebuchadnezzar II takes Ashkelon. On the main map as a city stop of Ashkelon. Captives taken in a conquest go on the event's card, not a removal stop of their own (Zev's rule of 13 Dec)." },
    { y:-430, label:"“the speech of Ashdod”", kind:"event", status:"anchor", text:"Nehemiah 13:24: the last sign of a living Philistine-city speech." }
  ],

  places:[
    { label:"c. 1150 BCE", y:-1150, status:"consensus", note:"The first settlements: the five cities and their villages on the coastal plain.",
      areas:[[[34.25,31.27],[34.42,31.22],[34.62,31.38],[34.82,31.58],[34.98,31.75],[34.92,31.92],[34.72,31.92],[34.52,31.72],[34.33,31.5]]],
      towns:[["Gaza",[34.462,31.504]],["Ashkelon",[34.546,31.664]],["Ashdod",[34.697,31.755]],["Ekron",[34.851,31.778]],["Gath",[34.848,31.700]]] },
    { label:"c. 700 BCE", y:-700, status:"anchor", note:"Assyrian vassal kingdoms. Gath is gone; Ekron is at its largest; after 701 BCE they receive Judah's lowland towns.",
      areas:[[[34.27,31.27],[34.43,31.23],[34.62,31.4],[34.86,31.62],[34.98,31.78],[34.85,31.9],[34.68,31.88],[34.5,31.7],[34.34,31.5]]],
      towns:[["Gaza",[34.462,31.504]],["Ashkelon",[34.546,31.664]],["Ashdod",[34.697,31.755]],["Ekron",[34.851,31.778]]] },
    { label:"c. 430 BCE", y:-430, status:"anchor", note:"Only “Ashdodites” remain as a named group, around Ashdod (Nehemiah). The coast is ruled by Persia, with Phoenician and Arab towns.",
      faint:true,
      areas:[[[34.55,31.62],[34.68,31.62],[34.8,31.75],[34.78,31.85],[34.66,31.85],[34.58,31.75]]],
      towns:[["Ashdod",[34.697,31.755]]] }
  ],

  related:[{href:"#sherden", t:"Sherden"},{href:"#denyen", t:"Denyen and Dan"},
    { t:"Names page: Philistia → Palaistinē → Palestine", href:"../names/" },
    { t:"Main map: Ashkelon, 604 BCE", href:"../merged/#bab586/ashkelon" }
  ],
  todo:["Palistin in the north: read Galil (Semitica 56), Hawkins (2009, 2011), Sass (2010), Singer (2012), Weeden (2013) and Harrison's Taʿyinat reports, and quote each in its own words.","The 10th-century abandonment of Philistia's villages: quote the explanations other than Faust and Farber's (and the dating dispute), each in its holders' words; ask whether a flight or forced move of the “Avvim” should be a removal stop.",
    "Babylonian ration tablets naming people of Ashkelon in Babylon (Weidner 1939): read and quote.",
    "A second population estimate (e.g. from the Ashkelon or Ekron excavators), to give a range.",
    "Quote the two scholarly views on acculturation in their authors' own words.",
    "The Egyptian text of Medinet Habu pl. 46 (only the translation is given)."
  ] },

/* ======================================================================= */
{ id:"sherden", name:"Sherden (Shardana)", era:"c. 1200 BCE · a theory", color:"#7d8fa8",
  lede:"One of the “peoples of the sea” of Egyptian records: fighters with horned helmets who appear first as raiders, then as soldiers in Pharaoh's own army. That any of them lived in this land rests on one Egyptian word-list and on one excavator's reading of one site, el-Aḥwaṭ above the ʿIron pass, which Adam Zertal took for a Sherden fortress and for the Bible's Harosheth-ha-goiim. Most scholars have not followed him. The card shows the theory as a theory.",
  domain:[-1400, -900],
  presence:[[-1230,0],[-1200,0.2],[-1150,0.2],[-1100,0.05],[-1050,0]],
  phases:[{from:-1230, to:-1100, label:"If Zertal is right"}],
  ending:{ type:"unknown", label:"Unknown; the site was lived in for 50–60 years and abandoned" },
  q:{
    came:{ status:"theory", text:"Egyptian texts name the Sherden from the 14th century BCE on, and show them serving in the armies of Ramesses II and Ramesses III. A word-list of about 1100 BCE, the Onomasticon of Amenope, names Sherden, Sikil and Peleset after three Philistine cities. Zertal read that list as a map, with the Sherden settled by Ramesses III north of the Sikil of Dor, and found them at el-Aḥwaṭ, which he dated to the late 13th and early 12th centuries BCE. The Egyptian texts themselves are still to quote.",
      aside:{ title:"El-Aḥwaṭ: one site, two readings",
        text:"A 7.5-acre walled site on a ridge south of Naḥal ʿIron, dug by Zertal in 1993–2000. Its wall has stone corridors and small domed huts built into it, which reminded Zertal of the towers of Bronze Age Sardinia, the island many connect with the Sherden's name. Its pottery and small finds are local and Egyptian.",
        anchors:[],
        views:[
          { who:"Adam Zertal", says:"The builders were immigrants: the site is “better explained by ‘colonies’ of immigrants, who brought with them some of their old traditions”. He identified it with Harosheth-ha-goiim, Sisera's base in Judges 4, and Sisera as a Sherden. (El-Ahwat, Brill 2012, p. 423, as quoted by J. Emanuel; Sisera's Secret, 2010, in Hebrew, not yet read here.)", status:"theory" },
          { who:"Jeffrey Emanuel", says:"The site's material culture “is entirely Levantine in nature”; the Sardinian towers Zertal compares are centuries older; and a radiocarbon range of 1057–952 BCE would bring the site down by up to 200 years. He calls the case “outside-the-mainstream (and ultimately unsupported)”. (Journal of Ancient Egyptian Interconnections 5/2 (2013), pp. 57–60.)", status:"theory" },
          { who:"Israel Finkelstein", says:"Compared the “corridors” to the field towers of highland farmers, used for storage and shelter. (Israel Exploration Journal 52 (2002), pp. 187–199, as summarised by Emanuel; his own words are still to quote.)", status:"to quote" }
        ] } },
    names:{
      own:{ status:"none", text:"Nothing of their own survives." },
      others:[
        { n:"Šrdn (Sherden, Shardana)", orig:"(Egyptian)", by:"Egypt, from the 14th century BCE; also in texts from Ugarit", status:"consensus" },
        { n:"Harosheth-ha-goiim, “Harosheth of the nations”", orig:"חֲרֹשֶׁת הַגּוֹיִם", by:"the Bible, for Sisera's town (Judges 4:2); the link with the Sherden is Zertal's", status:"bible" }
      ] },
    where:{ status:"theory", text:"Only el-Aḥwaṭ, and only if Zertal's reading holds. Other sites have been proposed for Harosheth-ha-goiim, and some read the name as a region, the wooded hills of Galilee, and not a town; those views are still to gather, each with its holder." },
    population:[
      { y:-1200, label:"Any year", value:"No numbers", status:"none", how:"Nothing to count.", source:"" }
    ],
    ending:{ status:"theory", text:"Zertal's site was lived in for some 50 to 60 years and then left. If Sherden lived in the land at all, nothing shows what became of them.", anchors:[], views:[] }
  },
  events:[
    { y:-1200, label:"El-Aḥwaṭ is built (Zertal's date)", kind:"event", status:"theory", text:"Late 13th to early 12th century BCE by the pottery and scarabs; radiocarbon gives 1057–952 BCE." }
  ],
  places:[
    { label:"c. 1200 BCE", y:-1200, status:"theory", note:"El-Aḥwaṭ, the one site proposed. A theory of its excavator.",
      areas:[], towns:[["el-Aḥwaṭ",[35.03,32.485]],["Dor (the Sikil, by an Egyptian tale)",[34.916,32.617]],["Megiddo",[35.185,32.585]]] }
  ],
  related:[{href:"#philistines", t:"Philistines"},{href:"#canaanites", t:"Canaanites"}],
  todo:["The Egyptian texts: the Amarna letters, Ramesses II at Qadesh, Medinet Habu, Papyrus Harris I, the Onomasticon of Amenope, each from an edition.","Zertal in his own words (2001, 2010, 2012) and Finkelstein's reply (2002).","Other proposals for Harosheth-ha-goiim, each with its holder.","The Sikil (Tjeker) of Dor, another people of the sea, have no line yet.","The Sardinian link to the name Sherden is itself argued; each side to quote."] },

/* ======================================================================= */
{ id:"denyen", name:"Denyen (Danuna) and Dan", era:"c. 1175 BCE · a theory", color:"#6f8f9e",
  lede:"The Denyen are another of the “peoples of the sea” in Ramesses III's list, beside the Peleset. An old proposal holds that the Israelite tribe of Dan, which the Bible first places on the coast near Jaffa and remembers in connection with ships, began as a group of them and was only later counted among Israel. The idea goes back to the 1960s, was doubted for decades, and has found new support in recent years from the excavator of Tel Dan. The card shows the theory and its critics.",
  domain:[-1400, -900],
  presence:[[-1190,0],[-1150,0.2],[-1050,0.2],[-1000,0.05],[-950,0]],
  phases:[{from:-1175, to:-1000, label:"If the theory is right"}],
  ending:{ type:"merged", label:"If the theory is right: became the tribe of Dan, within Israel" },
  q:{
    came:{ status:"theory", text:"Ramesses III, in his eighth year (c. 1175 BCE), names the Denyen in the confederation that came against Egypt; the inscription is quoted on the Philistines' card. No Egyptian text says where, or whether, they settled. The Bible places Dan first on the coastal plain between the Philistines and Jaffa (Joshua 19:40–46), has the tribe pushed off the plain (Judges 1:34), and sends it north to take Laish, renamed Dan (Judges 18). One old line of poetry connects Dan with ships.",
      anchors:[
        { orig:"וְדָן לָמָּה יָגוּר אֳנִיּוֹת", trans:"“And Dan, why doth he sojourn by the ships?”", where:"Judges 5:17, the Song of Deborah. Hebrew (Miqra according to the Masorah) and JPS 1917, via Sefaria", kind:"bible" }
      ],
      aside:{ title:"Was Dan a people of the sea?",
        text:"The case rests on the likeness of the names (Dan; Egyptian Denyen; the Danuna of other Near Eastern texts; Homer's Danaoi), on the ships of Judges 5, on Samson, the Danite hero whose stories look unlike those of other judges, and on Aegean-style pottery and figurines found at Tel Dan in the north.",
        anchors:[],
        views:[
          { who:"Yigael Yadin", says:"Made the case best known, in an article that took its title from the verse: “And Dan, Why Did He Remain in Ships?” (1968 or 1969; the year is given both ways). Michael Astour had argued for the link in Hellenosemitica (1965). Their own words are still to quote; whether W. F. Albright held it earlier is still to check.", status:"to quote" },
          { who:"David Ilan", says:"Excavator of Tel Dan: “Archaeological evidence from Tel Dan suggests that Dan began as a foreign group that was only later incorporated into Israel.” He notes that many have doubted the link, “But more have bought into the thesis of late.” (TheTorah.com, 2026.)", status:"theory" },
          { who:"Lawrence Stager; Mark Bartusch; Gregory Mobley; Richard Nelson", says:"Named by Ilan among the scholars who have doubted the connection of Dan with the Denyen, Danuna and Danaoi (Stager 1998, Bartusch 2003, Mobley 2006, Nelson 2014). Their own words are still to quote.", status:"to quote" }
        ] } },
    names:{
      own:{ status:"none", text:"Nothing of their own survives." },
      others:[
        { n:"Denyen", orig:"(Egyptian dnyn)", by:"Egypt (Ramesses III, Medinet Habu)", status:"anchor", see:"the Medinet Habu anchor on the Philistines' card, where the translators write “Denye(n)”" },
        { n:"Dan", orig:"דָּן", by:"the Bible, for an Israelite tribe; the link is the theory", status:"bible" }
      ] },
    where:{ status:"theory", text:"If the theory holds: first the coast around Jaffa, where the Bible puts Dan's allotment, then Laish/Dan at the foot of Hermon. Both are where the Bible places the tribe of Dan; neither is evidence by itself that Denyen lived there." },
    population:[
      { y:-1150, label:"Any year", value:"No numbers", status:"none", how:"Nothing to count. Judges 18 gives six hundred armed men for the Danite migration; a number in a story.", source:"" }
    ],
    ending:{ status:"theory", text:"On the theory, they did not end: they became one of the tribes of Israel, and share the Israelites' later history.", anchors:[], views:[] }
  },
  events:[
    { y:-1175, label:"Ramesses III names the Denyen", kind:"event", status:"anchor", text:"Medinet Habu, year 8; quoted on the Philistines' card." }
  ],
  places:[
    { label:"In the Bible", y:-1100, status:"bible", style:"bible", note:"Where the Bible places the tribe of Dan: first the coastal plain by Jaffa (Joshua 19:40–46), then Laish/Dan in the north (Judges 18). Biblical placements, not evidence of Denyen settlement.",
      areas:[[[34.72,32.12],[34.95,32.1],[35.0,31.85],[34.85,31.75],[34.68,31.9]]], faintAreas:[0],
      towns:[["Jaffa",[34.752,32.053]],["Zorah",[34.985,31.777]],["Laish / Dan",[35.652,33.249]]] }
  ],
  related:[{href:"#philistines", t:"Philistines"},{href:"#sherden", t:"Sherden"},{href:"#israelites", t:"Israelites"},{href:"../merged/#dan", t:"Dan on the map"}],
  todo:["Yadin (1968/69) and Astour (1965) in their own words; whether Albright or C. H. Gordon proposed it earlier.","The critics in their own words: Stager (1998), Bartusch (2003), Mobley (2006), Nelson (2014); Niemann (1985).","The Danuna of Cilicia (the Karatepe and Çineköy inscriptions) and the Amarna letters.","The Tel Dan finds, from the excavation reports.","Tel Qasile and the Yarkon mouth in Iron Age I."] },

/* ======================================================================= */
{ id:"edomites", name:"Edomites → Idumeans", era:"Ancient", color:"#a8743f",
  lede:"One people under two names. Herders and then a kingdom south-east of the Dead Sea (Edom); after Judah fell they moved into the southern hills, which the Greeks called Idumea. Joined to the Jews under the Hasmoneans, by force or by choice depending on the source, they fought for Jerusalem in 66–70 CE and then disappear as a group.",
  domain:[-1300, 300],
  presence:[[-1260,0],[-1210,0.35],[-950,0.45],[-800,0.9],[-600,1],[-552,0.9],[-450,0.85],[-112,0.75],[-40,0.55],[66,0.5],[70,0.3],[130,0.08],[200,0]],
  nameLives:{ from:130, to:300, label:"Idumea lives on as a district name; in rabbinic writing “Edom” becomes a name for Rome" },
  phases:[{from:-1240, to:-520, label:"Edom"},{from:-520, to:130, label:"Idumea"}],
  ending:{ type:"merged", label:"Merged: in the west into the Jews, in the east into Arab and Nabataean peoples" },

  q:{
    came:{ status:"anchor",
      text:"Not a people who came from elsewhere in our sources. The earliest mention is Egyptian, c. 1200 BCE: “Shasu clans of Edom”, herders allowed into Egypt with their animals in a dry year. A kingdom of Edom is named by Assyria from c. 800 BCE. Their westward move into the southern hills of Judah came gradually, in the 7th–5th centuries BCE.",
      anchors:[
        { orig:"(The Egyptian text is not quoted here.)",
          trans:"“We have finished allowing the Shasu clans of Edom to pass through the fortress of Merneptah-Hetep-her-Maat … which is in Tjeku, to the pools of the House of Atum … to keep them and their herds alive…”",
          where:"Papyrus Anastasi VI (British Museum), letter of the scribe Inena, year 8 of Merneptah or Seti II, c. 1200 BCE. Translation Marc Brose (2018, CC BY-SA 4.0), via intertextual.bible" }
      ] },

    names:{
      own:{ status:"thin", text:"Their own writing rarely names their people. A 7th-century seal impression from Umm el-Biyara (near Petra) is read “(Belonging to) Qaus-gabar, king of Edom”, so the kings, at least, called their land Edom. Their god Qos (Qaus) is the surest mark of them: names built on Qos run from Edom in the 7th century BCE to Idumea in Herod's time.",
        anchors:[
          { orig:"(The seal's letters are not quoted here.)", trans:"“(Belonging to) Qaus-gabar, king of Edom.”",
            where:"Seal impression from Umm el-Biyara, 7th century BCE. Reading as given by B. L. Crowell, Edom at the Edge of Empire (SBL 2021), pp. 143–144",
            check:"seen only as a quotation of Crowell; the letters and how much is restored still to check" }
        ] },
      others:[
        { n:"Shasu of Edom", orig:"(Egyptian)", by:"Egypt", status:"anchor", see:"came" },
        { n:"Edom, “sons of Esau”", orig:"אֱדוֹם · בְּנֵי עֵשָׂו", by:"the Bible", status:"anchor",
          anchor:{ orig:"וַיָּשֶׂם בֶּאֱדוֹם נְצִבִים בְּכׇל־אֱדוֹם שָׂם נְצִבִים וַיְהִי כׇל־אֱדוֹם עֲבָדִים לְדָוִד", trans:"“And he put garrisons in Edom; throughout all Edom put he garrisons, and all the Edomites became servants to David.”", where:"2 Samuel 8:14. Hebrew (Miqra according to the Masorah) and JPS 1917, via Sefaria" } },
        { n:"Udumu", orig:"KUR.ú-du-mu", by:"Assyrian kings", status:"anchor",
          anchor:{ orig:"msa-ni-pu URU.É-am-ma-na-a-a msa-la-ma-nu KUR.ma-ʾa-ba-a-a … mqa-uš-ma-la-ka KUR.ú-du-mu-a-a", trans:"“Sanīpu of the land Bīt-Ammon, Salāmānu of the land Moab, … Qauš-malaka of the land Edom”, among the tribute-payers.", where:"Tiglath-pileser III 47, rev. 10′–11′ (RINAP 1)" } },
        { n:"Idumeans (Idoumaioi)", orig:"Ἰδουμαῖοι", by:"Greek writers, from c. 300 BCE", status:"anchor",
          anchor:{ orig:"κεῖται γὰρ κατὰ μέσην τὴν σατραπείαν τῆς Ἰδουμαίας", trans:"“(The lake) lies along the middle of the satrapy of Idumaea.”", where:"Diodorus of Sicily 19.98.1 (events of 312 BCE). Geer, Loeb vol. X, p. 99" } },
        { n:"“half-Jew”", orig:"(Greek not quoted here)", by:"Antigonus, the last Hasmonean king, of Herod", status:"anchor",
          anchor:{ orig:"(The Greek text is not quoted here.)", trans:"Antigonus said the Romans “would not do justly, if they gave the kingdom to Herod, who was no more than a private man, and an Idumean, i.e. a half Jew”.", where:"Josephus, Jewish Antiquities 14.403; translation Whiston", check:"Greek text still to quote from an edition" } }
      ] },

    where:{ status:"anchor",
      text:"First the highlands east of the Arava, south of the Dead Sea, with the copper mines of the Arava and a capital at Bozrah (Buseirah). From the 7th–6th centuries BCE also, and then mainly, the southern hills of Judah: Hebron, Maresha, Adora, down to Beersheba and Arad. By the 4th century BCE that area is the Persian district of Idumea; old Edom east of the Arava passes to Arab tribes and then to the Nabataeans." },

    population:[
      { y:-350, label:"4th century BCE", value:"No estimate found yet",
        status:"none", how:"Some 1,500 or more Aramaic tax receipts (ostraca) from Idumea list hundreds of personal names, mixed Edomite (with Qos), Arab, Jewish and Phoenician. They show who lived there, not how many.",
        source:"Ostraca published by I. Ephʿal and J. Naveh (1996), A. Lemaire, B. Porten and A. Yardeni (to read)" },
      { y:68, label:"68 CE", value:"20,000 armed men came to Jerusalem; 25,000 later faced Simon bar Giora",
        status:"ancient", how:"Figures given by Josephus for fighting men, not a count of the people. Ancient numbers like these are often round or inflated.",
        source:"Josephus, Jewish War, book 4, ch. 4.2 and ch. 9.5 (Whiston's chapters)" }
    ],

    ending:{ status:"anchor",
      text:"A long merging, with one hard moment. In the east, Edom's kingdom ended under Babylon (Nabonidus' campaign, c. 552 BCE) and its land went to Arabs and Nabataeans. In the west, John Hyrcanus conquered Idumea c. 112 BCE and the Idumeans became Jews; the ancient sources disagree whether by force or by their own choice (all three are on the main map's stop). Herod, an Idumean, was a king of the Jews, yet still a “half-Jew” to his rival. In 66–70 CE the Idumeans fought for Jerusalem as “their metropolis”; Vespasian's army killed, captured and drove out the people of two Idumean villages in 68 CE. After 70 CE no Idumean group appears again.",
      anchors:[
        { orig:"Ναβαταῖοι δʼ εἰσὶν οἱ Ἰδουμαῖοι, κατὰ στάσιν δʼ ἐκπεσόντες ἐκεῖθεν προσεχώρησαν τοῖς Ἰουδαίοις καὶ τῶν νομίμων τῶν αὐτῶν ἐκείνοις ἐκοινώνησαν",
          trans:"“The Idumaeans are Nabataeans. When driven from their country by sedition, they passed over to the Jews, and adopted their customs.”",
          where:"Strabo (Greek geographer, c. 20 CE), Geography 16.2.34; translation Hamilton and Falconer" },
        { orig:"ἐπέτρεψεν αὐτοῖς μένειν ἐν τῇ χώρᾳ, εἰ περιτέμνοιντο τὰ αἰδοῖα καὶ τοῖς Ἰουδαίων νόμοις χρήσασθαι θέλοιεν",
          trans:"Hyrcanus “permitted them to stay in that country, if they would circumcise their genitals, and make use of the laws of the Jews”.",
          where:"Josephus, Jewish Antiquities 13.257; translation Whiston" },
        { orig:"(The Greek text is not quoted here.)",
          trans:"The Idumeans “caught up their arms, in order to maintain the liberty of their metropolis. And twenty thousand of them were put into battle array, and came to Jerusalem.”",
          where:"Josephus, Jewish War, book 4, ch. 4.2 (67/68 CE); translation Whiston", check:"Greek text still to quote" },
        { orig:"(The Greek text is not quoted here.)",
          trans:"Seizing “two villages, which were in the very midst of Idumea, Betaris, and Caphartobas, he slew above ten thousand of the people; and carried into captivity above a thousand; and drove away the rest of the multitude”.",
          where:"Josephus, Jewish War, book 4, ch. 8.1 (68 CE); translation Whiston", check:"Greek text still to quote" }
      ],
      views:[
        { who:"Josephus, Antiquities", says:"Allowed to stay if they took up circumcision and the Jews' laws; they accepted out of love for their land.", status:"anchor" },
        { who:"Ptolemy (quoted by Ammonius)", says:"“Compelled to be circumcised … were called Jews.”", status:"anchor" },
        { who:"Strabo", says:"They “passed over to the Jews” of their own accord.", status:"anchor" }
      ] }
  },

  events:[
    { y:-1200, label:"“Shasu clans of Edom”", kind:"arrive", status:"anchor", text:"Papyrus Anastasi VI: Edomite herders let into Egypt's delta with their flocks." },
    { y:-800, label:"Edom named by Assyria", kind:"event", status:"anchor", text:"Adad-nirari III lists Edom (Udumu) among the western lands." },
    { y:-552, label:"Babylon ends Edom's kingdom", kind:"event", status:"consensus", text:"Nabonidus campaigns in Edom (c. 552 BCE). Edom east of the Arava passes to Arab tribes." },
    { y:-312, label:"“the satrapy of Idumea”", kind:"event", status:"anchor", text:"Diodorus: Idumea is a province reaching the Dead Sea." },
    { y:-112, label:"Hyrcanus: join the Jews or leave", kind:"removal", map:"depIdumea", status:"anchor", text:"Main-map removal stop “John Hyrcanus conquers Idumea” (c. 112 BCE): stay as Jews, or go." },
    { y:-37, label:"Herod, an Idumean, king of Judea", kind:"event", status:"anchor", text:"His rival calls him “a half Jew” (Antiquities 14.403)." },
    { y:68, label:"Idumea in the revolt; villages emptied", kind:"event", status:"anchor", text:"Idumeans fight for Jerusalem (War 4, ch. 4.2); Vespasian kills, enslaves and drives out the people of Betaris and Caphartobas (War 4, ch. 8.1)." }
  ],

  places:[
    { label:"c. 700 BCE", y:-700, status:"anchor", note:"The kingdom of Edom, east of the Arava, capital Bozrah.",
      areas:[[[35.38,31.0],[35.72,31.02],[35.8,30.6],[35.62,30.0],[35.32,29.62],[35.0,29.6],[35.12,30.2],[35.25,30.7]]],
      towns:[["Bozrah (Buseirah)",[35.605,30.735]],["Umm el-Biyara",[35.437,30.325]]] },
    { label:"c. 350 BCE", y:-350, status:"anchor", note:"Idumea: the southern Judean hills from south of Beth-zur (Hebron, Adora, Maresha), down across the northern Negev (Beersheba, Arad, Malhata), and east to the Dead Sea shore. Faint: old Edom east of the Arava, now passing to the Nabataeans.",
      areas:[[[34.72,31.66],[35.0,31.66],[35.25,31.6],[35.45,31.45],[35.4,31.15],[35.25,30.98],[34.95,30.95],[34.7,31.08],[34.62,31.35]],[[35.38,31.0],[35.72,31.02],[35.8,30.6],[35.62,30.0],[35.32,29.62],[35.12,30.2],[35.25,30.7]]],
      faintAreas:[1],
      towns:[["Maresha",[34.898,31.594]],["Hebron",[35.099,31.531]],["Beersheba",[34.84,31.245]],["Arad",[35.126,31.281]]] },
    { label:"c. 30 BCE", y:-30, status:"anchor", note:"Idumea, from the hills south of Beth-zur to the northern Negev, is part of Herod's kingdom, its people counted (by some) as Jews. South of it the Negev belongs to the Nabataeans (see their map).",
      areas:[[[34.72,31.66],[35.0,31.66],[35.25,31.6],[35.45,31.45],[35.4,31.15],[35.25,30.98],[34.95,30.95],[34.7,31.08],[34.62,31.35]]],
      towns:[["Maresha",[34.898,31.594]],["Hebron",[35.099,31.531]],["Adora",[35.012,31.513]],["Beersheba",[34.84,31.245]],["Malatha",[35.03,31.217]]] }
  ],

  related:[
    { t:"Main map: John Hyrcanus conquers Idumea (removal stop)", href:"../merged/#depIdumea" }
  ],
  todo:[
    "Arad ostracon 24 (“lest Edom should come there”): check the printed text.",
    "The Umm el-Biyara seal: read the letters and the restorations in an edition.",
    "Is Vespasian's emptying of Betaris and Caphartobas (68 CE) a removal stop of its own? (question for Zev)",
    "Rabbinic “Edom = Rome”: anchor the earliest clear case.",
    "A population estimate for Idumea (archaeological survey of the southern hills)."
  ] },

/* ======================================================================= */
{ id:"moabites", name:"Moabites", era:"Ancient", color:"#9a8a4e",
  lede:"The people of the plateau east of the Dead Sea, one of the few who name themselves in a long text of their own, the Mesha stele. The last dated mention of Moabites as a people so far found is Nehemiah's, in the 5th century BCE; after that they fade without an event. First pass, from sources already on the atlas; more research is under way.",
  domain:[-1300, 400],
  presence:[[-1150,0],[-1000,0.35],[-850,1],[-600,0.9],[-500,0.6],[-430,0.45],[-330,0.12],[-250,0]],
  nameLives:{ from:-250, to:400, label:"“Moabitis” lives on as a district name" },
  phases:[{from:-1000, to:-200, label:"Moab · Ma'ab · Muʾaba"}],
  ending:{ type:"merged", label:"Merged into the peoples around them" },
  q:{
    came:{ status:"consensus",
      text:"Not a people who came from elsewhere in our sources. A kingdom of Moab appears in the 9th century BCE, in its own king's inscription and in the Bible; earlier Egyptian mentions are still to check. Settled villages spread across the plateau in the Iron Age.",
      anchors:[] },
    names:{
      own:{ status:"anchor", text:"Moab (mʾb), in their own language. King Mesha calls himself “king of Moab, the Dibonite”: both a people's name and a town's.",
        anchors:[{ orig:"אנך·משע·בן·כמש[ית]·מלך·מאב·הדיבני", trans:"“I am Mesha, son of Kemosh[-yat], king of Moab, the Dibonite.”", where:"Mesha Stele, line 1 (Louvre AO 5066), c. 840 BCE. Cooke (1903), no. 1. Brackets = restored" }] },
      others:[
        { n:"Moab, Moabites", orig:"מוֹאָב", by:"the Bible", status:"anchor",
          anchor:{ orig:"וַתְּהִי מוֹאָב לְדָוִד לַעֲבָדִים נֹשְׂאֵי מִנְחָה", trans:"“And the Moabites became servants to David, and brought presents.”", where:"2 Samuel 8:2. Hebrew (Miqra according to the Masorah) and JPS 1917, via Sefaria" } },
        { n:"Maʾaba", orig:"KUR.ma-ʾa-ba-a-a", by:"Assyrian kings", status:"anchor",
          anchor:{ orig:"msa-ni-pu URU.É-am-ma-na-a-a msa-la-ma-nu KUR.ma-ʾa-ba-a-a … mqa-uš-ma-la-ka KUR.ú-du-mu-a-a", trans:"“Sanīpu of the land Bīt-Ammon, Salāmānu of the land Moab, … Qauš-malaka of the land Edom”, among the tribute-payers.", where:"Tiglath-pileser III 47, rev. 10′–11′ (RINAP 1)" } }
      ] },
    where:{ status:"anchor",
      text:"The plateau east of the Dead Sea, between the Zered (Wadi al-Hasa) in the south and, after Mesha's wars, north past the Arnon (Wadi al-Mujib) to Medeba. Towns: Dibon, Kerak (Kir-hareseth), Medeba, Ataroth." },
    population:[
      { y:-800, label:"Iron Age", value:"No estimate found yet", status:"none", how:"Surveys of the Kerak plateau counted sites; a population figure from them is still to find.", source:"To research (asked of our researcher)" }
    ],
    ending:{ status:"anchor",
      text:"A fade with no event. Moab stops being a kingdom under Babylon in the 6th century BCE. In the 5th century Moabites are still named as a people, among the foreign wives of Judah's men. That is the last dated mention found so far; how long a Moabite identity lasted after it is not known. In their land, Arabs and then Nabataeans followed. By about 100 CE they were certainly gone: the rabbis of that time debate when they disappeared (see the end-point below).",
      anchors:[
        { orig:"בּוֹ בַיּוֹם בָּא יְהוּדָה גֵּר עַמּוֹנִי … וְכִי עַמּוֹנִים וּמוֹאָבִים בִּמְקוֹמָן הֵן?", trans:"“On that day Judah, an Ammonite convert, came … But are the Ammonites and Moabites still in their own territory?” Used here ONLY as an end-point: the rabbis debate a theory of when these peoples vanished, which shows that by their time no Ammonites or Moabites were around as a people. Their explanation (Sennacherib “mingled all the nations”, c. 700 BCE) is legend, not evidence: it even runs against Nehemiah, who three centuries after Sennacherib still treats Ammonites and Moabites as living peoples.", where:"Mishnah Yadayim 4:4 (compiled c. 200 CE; the debate is set in the time of Rabban Gamaliel and Rabbi Joshua, c. 100 CE). Hebrew: Kehati edition; translation J. Kulp (Mishnah Yadayim, Mishnah Yomit), via Sefaria", kind:"tradition" },
        { orig:"גַּם בַּיָּמִים הָהֵם רָאִיתִי אֶת־הַיְּהוּדִים הֹשִׁיבוּ נָשִׁים אַשְׁדֳּדִיּוֹת עַמֳּנִיּוֹת מוֹאֲבִיּוֹת", trans:"“In those days also saw I the Jews that had married women of Ashdod, of Ammon, and of Moab.”", where:"Nehemiah 13:23 (c. 430 BCE). Hebrew (Miqra according to the Masorah, qere) and JPS 1917, via Sefaria" },
      ],
      views:[] }
  },
  events:[
    { y:-840, label:"Mesha's stele", kind:"event", status:"anchor", text:"Mesha, king of Moab, tells his wars with Israel in his own words." },
    { y:-734, label:"Assyrian tribute", kind:"event", status:"anchor", text:"Salamanu of Moab pays tribute to Tiglath-pileser III." },
    { y:-430, label:"Moabite wives", kind:"event", status:"anchor", text:"Nehemiah 13:23 still names Moabites as a people." },
    { y:100, label:"Gone by now (end-point)", kind:"event", status:"anchor", text:"By the time of Rabban Gamaliel (c. 100 CE) the rabbis debate when Ammonites and Moabites disappeared (Mishnah Yadayim 4:4): no later than this, they were not around as peoples. The passage's own explanation is legend." }
  ],
  places:[
    { label:"c. 840 BCE", y:-840, status:"anchor", note:"Mesha's Moab, from the Zered north past the Arnon to Medeba.",
      areas:[[[35.55,31.76],[35.95,31.8],[36.12,31.5],[36.02,31.0],[35.62,31.02],[35.52,31.3]]],
      towns:[["Dibon",[35.776,31.499]],["Kerak",[35.702,31.181]],["Medeba",[35.794,31.717]]] }
  ],
  related:[{ t:"Main map: Moab in the Iron Age", href:"../merged/#iron" }],
  todo:["Egyptian mentions of Moab before Mesha (Ramesses II): check.","Josephus on Nebuchadnezzar subduing Moab (Antiquities 10.181–182): quote.","A population estimate from the Kerak plateau survey.","When Moabitis stops being used as a district name."] },

/* ======================================================================= */
{ id:"ammonites", name:"Ammonites", era:"Ancient", color:"#7f8a5a",
  lede:"The people of Rabbah, today's Amman, at the desert's edge. A kingdom under Assyria and Babylon; in Nehemiah's day Tobiah \u201cthe Ammonite\u201d; in Greek times the district keeps the name, Ammanitis. Like the Moabites they fade out without an event. First pass, from sources already on the atlas; more research is under way.",
  domain:[-1100, 400],
  presence:[[-1050,0],[-950,0.4],[-853,0.9],[-734,1],[-580,0.85],[-445,0.7],[-330,0.3],[-200,0.08],[-150,0]],
  nameLives:{ from:-150, to:400, label:"Ammon lives on in Amman's name; Philadelphia is the city's Greek name" },
  phases:[{from:-950, to:-300, label:"bn ʿmn · Bīt-Ammon"},{from:-300, to:-150, label:"Ammanitis"}],
  ending:{ type:"merged", label:"Merged into the peoples around them" },
  q:{
    came:{ status:"consensus",
      text:"Not a people who came from elsewhere in our sources. Ammon first appears as a kingdom fighting Assyria in 853 BCE; the Bible places it earlier, in the time of Saul and David.",
      anchors:[{ orig:"šá ᵐba-aʾ-sa DUMU ru-ḫu-bi KUR.a-ma-na-a-a", trans:"“…troops of Baʾsa of Bīt-Ruḫubi, of the land Ammon.”", where:"Kurkh Monolith of Shalmaneser III, col. ii 94–95, 853 BCE. RIMA 3 A.0.102.2 (Grayson)" }] },
    names:{
      own:{ status:"consensus", text:"“The sons of Ammon” (bn ʿmn), on their own seals and inscriptions. The texts are still to be quoted here.", anchors:[] },
      others:[
        { n:"the sons of Ammon", orig:"בְּנֵי עַמּוֹן", by:"the Bible", status:"anchor",
          anchor:{ orig:"וְטֹבִיָּה הָעֶבֶד הָעַמּוֹנִי וְגֶשֶׁם הָעַרְבִי", trans:"“…Tobiah the servant, the Ammonite, and Geshem the Arabian.”", where:"Nehemiah 2:19. JPS 1917" } },
        { n:"Bīt-Ammon", orig:"URU.É-am-ma-na-a-a", by:"Assyrian kings", status:"anchor",
          anchor:{ orig:"msa-ni-pu URU.É-am-ma-na-a-a msa-la-ma-nu KUR.ma-ʾa-ba-a-a … mqa-uš-ma-la-ka KUR.ú-du-mu-a-a", trans:"“Sanīpu of the land Bīt-Ammon, Salāmānu of the land Moab, … Qauš-malaka of the land Edom”, among the tribute-payers.", where:"Tiglath-pileser III 47, rev. 10′–11′ (RINAP 1)" } },
        { n:"Ammanitis", orig:"Ἀμμανῖτις", by:"Greek documents", status:"anchor",
          anchor:{ orig:"ἐν Βίρται τῆς Ἀμμανίτιδος … τῶν Τουβίου ἱππέων κληροῦχος", trans:"“at Birta of the Ammanitis … a cleruch of Toubias' cavalry” (259 BCE) (translation by our researcher)", where:"Zenon archive: P.Cair.Zen. 1 59003, line 13" } }
      ] },
    where:{ status:"anchor",
      text:"Rabbah (Amman) and the upper Jabbok valley, at the edge of the desert. In Persian and Greek times the Tobiad family's estate west of Amman, with its fortress at ʿIraq al-Amir." },
    population:[
      { y:-700, label:"Iron Age", value:"No estimate found yet", status:"none", how:"", source:"To research (asked of our researcher)" }
    ],
    ending:{ status:"anchor",
      text:"No end event. The kingdom passes under Babylon; Tobiah “the Ammonite” is a power in Nehemiah's day, and his family still holds the Ammanitis under the Ptolemies, though by then “Ammanitis” is the name of a district, not proof of an Ammonite people. The last dated mention of Ammonites as a people found so far is Nehemiah's. The city becomes Greek Philadelphia, but the old name survives: Amman. By about 100 CE they were certainly gone: the rabbis of that time debate when they disappeared (see the end-point below).",
      anchors:[
        { orig:"בּוֹ בַיּוֹם בָּא יְהוּדָה גֵּר עַמּוֹנִי … וְכִי עַמּוֹנִים וּמוֹאָבִים בִּמְקוֹמָן הֵן?", trans:"“On that day Judah, an Ammonite convert, came … But are the Ammonites and Moabites still in their own territory?” Used here ONLY as an end-point: the rabbis debate a theory of when these peoples vanished, which shows that by their time no Ammonites or Moabites were around as a people. Their explanation (Sennacherib “mingled all the nations”, c. 700 BCE) is legend, not evidence: it even runs against Nehemiah, who three centuries after Sennacherib still treats Ammonites and Moabites as living peoples.", where:"Mishnah Yadayim 4:4 (compiled c. 200 CE; the debate is set in the time of Rabban Gamaliel and Rabbi Joshua, c. 100 CE). Hebrew: Kehati edition; translation J. Kulp (Mishnah Yadayim, Mishnah Yomit), via Sefaria", kind:"tradition" },
        { orig:"גַּם בַּיָּמִים הָהֵם רָאִיתִי אֶת־הַיְּהוּדִים הֹשִׁיבוּ נָשִׁים אַשְׁדֳּדִיּוֹת עַמֳּנִיּוֹת מוֹאֲבִיּוֹת", trans:"“In those days also saw I the Jews that had married women of Ashdod, of Ammon, and of Moab.”", where:"Nehemiah 13:23 (c. 430 BCE). Hebrew (Miqra according to the Masorah, qere) and JPS 1917, via Sefaria" }
      ],
      views:[] }
  },
  events:[
    { y:-853, label:"Ammon against Assyria", kind:"event", status:"anchor", text:"Shalmaneser III's Kurkh Monolith: troops of Ammon at Qarqar." },
    { y:-734, label:"Assyrian tribute", kind:"event", status:"anchor", text:"Sanipu of Bit-Ammon pays tribute to Tiglath-pileser III." },
    { y:-445, label:"Tobiah the Ammonite", kind:"event", status:"anchor", text:"Nehemiah's rival (Nehemiah 2:19)." },
    { y:-259, label:"Ammanitis under the Ptolemies", kind:"event", status:"anchor", text:"Zenon papyri: Toubias' cavalry settlers in the Ammanitis." },
    { y:100, label:"Gone by now (end-point)", kind:"event", status:"anchor", text:"By the time of Rabban Gamaliel (c. 100 CE) the rabbis debate when Ammonites and Moabites disappeared (Mishnah Yadayim 4:4): no later than this, they were not around as peoples. The passage's own explanation is legend." }
  ],
  places:[
    { label:"c. 734 BCE", y:-734, status:"anchor", note:"The kingdom around Rabbah (Amman).",
      areas:[[[35.75,32.18],[36.1,32.22],[36.22,31.95],[36.05,31.76],[35.78,31.8]]],
      towns:[["Rabbah (Amman)",[35.934,31.954]]] },
    { label:"c. 259 BCE", y:-259, status:"anchor", note:"The Ammanitis: the Tobiad estate, with Birta (likely ʿIraq al-Amir) and Rabbath-Ammon, soon Philadelphia.",
      areas:[[[35.68,32.1],[36.05,32.15],[36.15,31.9],[35.95,31.78],[35.7,31.82]]],
      towns:[["Philadelphia (Amman)",[35.934,31.954]],["ʿIraq al-Amir",[35.752,31.913]]] }
  ],
  related:[{ t:"Main map: Ammon in the Iron Age", href:"../merged/#iron" }],
  todo:["The last dated mention of Ammonites as a people after Nehemiah (e.g. 1 Maccabees 5:6, if it counts as evidence for its own time).","Their own name on Ammonite seals and the Tell Siran bottle: quote from an edition.","1 Maccabees 5:6–8 (Judas against the sons of Ammon): quote.","Justin Martyr, Dialogue 119, on Ammonites in his own day: check.","A population estimate."] },

/* ======================================================================= */
{ id:"phoenicians", name:"Phoenicians (Coastal Canaanites)", era:"Ancient", color:"#7d6f9a",
  lede:"The port peoples of Tyre and Sidon, who also lived along the coast of this land: at Akhziv and Akko in the Iron Age, and from Dor to Jaffa when the Persian king gave that coast to Sidon. “Phoenicians” is the Greeks' word for them; in their own writing they are Sidonians and Tyrians, and the Bible calls them the same. Whether they were a people apart, or the coastal part of one continuous Canaanite population that Greek traders gave a name of its own, is an open question shown here as such. The longer line they belong to is in the Canaanites entry on this page; the two will be joined once both are checked. First pass, from sources already on the atlas; more research is under way.",
  domain:[-1200, 400],
  presence:[[-1150,0],[-1000,0.45],[-800,0.8],[-450,1],[-250,0.75],[-50,0.35],[150,0.1],[250,0]],
  nameLives:{ from:250, to:400, label:"“Phoenice” lives on as a Roman province name" },
  phases:[{from:-1100, to:-330, label:"Sidonians · Tyrians"},{from:-330, to:150, label:"Phoinikes"}],
  ending:{ type:"merged", label:"Merged into the Greek-speaking city populations" },
  q:{
    came:{ status:"consensus",
      text:"Native to the coast north of the land; in the land itself their towns and trade spread south along the coast from the Iron Age (Akhziv, Akko, Dor), and most of all in the Persian period (5th–4th centuries BCE).",
      anchors:[{ orig:"KUR.ṣur-ru KUR.ṣi-du-nu", trans:"“Tyre, Sidon…”", where:"Calah slab of Adad-nirari III, line 12, c. 800 BCE. RIMA 3 A.0.104.8" }] },
    names:{
      own:{ status:"anchor", text:"By their city: Sidonians, Tyrians. The Sidonian king's own coffin speaks of land given “to the Sidonians”. Whether they also called themselves “Canaanites” is still to check.",
        anchors:[{ orig:"ועד יתן לן אדן מלכם אית דאר ויפי ארצת דגן האדרת אש בשד שרן … לצדנם לעלם", trans:"“And further, the lord of kings gave to us Dor and Jaffa, the glorious corn-lands which are in the field of Sharon … that they might belong to the Sidonians for ever.”", where:"Sarcophagus of Eshmunazar II, king of Sidon, lines 18–20 (Louvre AO 4806), 5th century BCE. Cooke (1903), no. 5" }] },
      others:[
        { n:"Phoinikes", orig:"Φοίνικες", by:"Greek writers", status:"consensus" },
        { n:"Sidonians", orig:"צִידֹנִים", by:"the Bible", status:"consensus" },
        { n:"Tyre and Sidon", orig:"KUR.ṣur-ru KUR.ṣi-du-nu", by:"Assyrian kings", status:"anchor", see:"came" }
      ] },
    where:{ status:"anchor",
      text:"Tyre and Sidon, in today's Lebanon, and down the coast of the land: Akhziv, Akko, Shiqmona, Dor, Jaffa. In the Persian period the Sidonians held the Sharon plain with Dor and Jaffa. In Greek times a community of Sidonians lived as far inland as Maresha." },
    population:[
      { y:-450, label:"Persian period", value:"No estimate found yet", status:"none", how:"", source:"To research (asked of our researcher)" }
    ],
    ending:{ status:"consensus",
      text:"No end event. After Alexander the Phoenician cities and their people became Greek-speaking, by stages: Greek names, Greek on coins and gravestones, Phoenician fading from use by the Roman period. The people did not leave; they became part of the Greek-speaking population of the coastal cities. Dated points for the fade are still to gather.",
      anchors:[], views:[] }
  },
  events:[
    { y:-800, label:"Tyre and Sidon named by Assyria", kind:"event", status:"anchor", text:"Adad-nirari III's list of western lands." },
    { y:-800, label:"Tyrians found Carthage (outside the land)", kind:"outside", status:"consensus", text:"Settlers from Tyre found Carthage in North Africa, later the great rival of the Greeks and of Rome, and a large part of why Greek and Roman writers treat “Phoenicians” as a people of their own. Rounded to c. 800 BCE: the exact year in the books (814 BCE) comes from Greek writers centuries later, so it is not used here; the earliest finds at Carthage are still to cite." },
    { y:-450, label:"Dor and Jaffa given to Sidon", kind:"event", status:"anchor", text:"Eshmunazar II: “the lord of kings gave to us Dor and Jaffa”." },
    { y:-332, label:"Alexander takes Tyre", kind:"event", status:"consensus", text:"The start of Greek rule; the slow change to Greek begins." }
  ],
  places:[
    { label:"c. 800 BCE", y:-800, status:"consensus", note:"Strong colour: the coast ruled by Tyre and Sidon, down to Akko. Faint colour: the coast further south, with Dor and Jaffa. Its townspeople shared the same coastal Canaanite culture, but their rulers were others (Israel and then Assyria at Dor; Ashkelon at Jaffa). The map so far separates the two by who ruled, which is what the texts tell us; it does not mean the people were different.",
      areas:[[[35.08,32.9],[35.2,32.92],[35.32,33.3],[35.45,33.6],[35.4,33.65],[35.2,33.35],[35.07,33.0]],[[34.73,32.03],[34.84,32.03],[34.98,32.6],[35.0,32.75],[34.94,32.75],[34.86,32.5],[34.74,32.15]]],
      faintAreas:[1],
      towns:[["Tyre",[35.195,33.271]],["Sidon",[35.371,33.563]],["Akhziv",[35.102,33.048]],["Akko",[35.069,32.921]],["Dor",[34.915,32.617]],["Jaffa",[34.752,32.054]]] },
    { label:"c. 450 BCE", y:-450, status:"anchor", note:"Persian period: the king gives the Sharon coast, with Dor and Jaffa, to the Sidonians, so the whole coast is now under Tyre and Sidon. This is a change of ruler; the townspeople of Dor and Jaffa were coastal Canaanites before it too.",
      areas:[[[35.08,32.9],[35.2,32.92],[35.32,33.3],[35.45,33.6],[35.4,33.65],[35.2,33.35],[35.07,33.0]],[[34.73,32.03],[34.84,32.03],[34.98,32.6],[35.0,32.75],[34.94,32.75],[34.86,32.5],[34.74,32.15]]],
      towns:[["Tyre",[35.195,33.271]],["Sidon",[35.371,33.563]],["Akko",[35.069,32.921]],["Dor",[34.915,32.617]],["Jaffa",[34.752,32.054]]] }
  ],
  related:[{ t:"Main map: the Persian period (the Phoenician coast)", href:"../merged/#persian" }],
  todo:["Who lived at Dor and Jaffa before the Persian period: cite the excavations (Dor: Sikil, then Phoenician-style finds; Jaffa) rather than rest on consensus.","Carthage: cite the earliest archaeological dates, and the Carthaginians' own name for themselves (it bears on the Canaanite question).","Phoenician or Canaanite? Quote each scholarly view in its own words (e.g. J. Quinn, In Search of the Phoenicians, 2018, and her critics).","Maresha's “Sidonians” (Hellenistic tomb inscription): quote.","Did they call themselves Canaanites? (coins of Laodicea; Augustine): check.","The last Phoenician inscriptions on the coast of the land.","A population estimate for the coastal towns."] },

/* ======================================================================= */
{ id:"greeks", name:"Greeks", era:"Classical", color:"#4f8fb8",
  lede:"After Alexander's conquest in 332 BCE, Macedonian and Greek soldiers, officials and settlers came to the land, and its cities took Greek names, Greek institutions and the Greek language. The hard question is who the later “Greeks” were. In Josephus's account of Caesarea in the 60s CE, the same townspeople are called “Syrians” and “Greeks” in turn: Greek here names a way of life and a civic body more than a place of origin. This is a first frame; the open problems are listed below.",
  domain:[-400, 800],
  presence:[[-332,0],[-300,0.35],[-200,0.65],[-100,0.8],[70,0.8],[300,0.6],[500,0.45],[640,0.25],[750,0]],
  phases:[{from:-332, to:-63, label:"Under the Ptolemies and Seleucids"},{from:-63, to:640, label:"Greek cities under Rome"}],
  ending:{ type:"merged", label:"Merged into the land's town populations; Greek stayed the language of the church" },
  q:{
    came:{ status:"consensus",
      text:"With Alexander's army in 332 BCE and under the kings who followed him, the Ptolemies of Egypt and then the Seleucids of Syria. How many settlers came, as against local people who took up Greek ways, no source says. The atlas so far anchors the conquest and the Greek-named cities, not the settlers themselves.",
      anchors:[
        { orig:"μεγάλη δὲ πόλις ἡ Γάζα ἦν καὶ ἐπὶ χώματος ὑψηλοῦ ᾤκιστο", trans:"“The city of Gaza was large, and had been built upon a lofty mound…” (Chinnock, 1884). Alexander took it in 332 BCE after a siege of about two months.", where:"Arrian, Anabasis of Alexander 2.26.1 (2nd century CE, from earlier accounts)" }
      ] },
    names:{
      own:{ status:"to quote", text:"Hellenes (Ἕλληνες). A text from one of the land's own cities in which its people call themselves so is still to quote." },
      others:[
        { n:"Greeks, and “Syrians”, for the same people", orig:"Ἕλληνες · Σύροι", by:"Josephus, of the non-Jewish townspeople of Caesarea", status:"anchor",
          anchor:{ orig:"“The Syrians confessed also that its builder was a Jew; but they still said, however, that the city was a Grecian city … and the Greeks thought it a shame for them to be overcome by the Jews.”", trans:"", where:"Josephus, Jewish War 2.266–267, in W. Whiston's translation (1737); the Greek is still to add" } },
        { n:"Yevanim", orig:"יְוָנִים", by:"Hebrew, from “Ionians”", status:"consensus" }
      ] },
    where:{ status:"anchor", text:"In cities, not in a territory: on the coast, around the Sea of Galilee and east of the Jordan, where old towns were refounded under Greek names and new ones built. The map marks cities that the atlas has anchored under their Greek names, and those Josephus lists as the “Syrian” cities of 66 CE. The countryside between them is not drawn as Greek.",
      anchors:[
        { orig:"τὴν Σκυθῶν πόλιν προσαγορευομένην", trans:"“the so-called city of the Scythians” (Scythopolis, the old Beth-shean), in 218 BCE", where:"Polybius 5.70.4" },
        { orig:"Ἀμμάν … ἡ νῦν Φιλαδελφία, πόλις ἐπίσημος τῆς Ἀραβίας", trans:"“Amman: now Philadelphia, a famous city of Arabia”", where:"Eusebius, Onomasticon, ed. Klostermann (1904), p. 16 (early 4th century CE)" },
        { orig:"“…their neighboring cities, Philadelphia, and Sebonitis, and Gerasa, and Pella, and Scythopolis, and after them Gadara, and Hippos…”", trans:"", where:"Josephus, Jewish War 2.458–459 (Whiston), on the cities attacked in 66 CE" }
      ] },
    population:[
      { y:-200, label:"Any period", value:"Nothing found yet", status:"none", how:"No ancient count of Greeks in the land has been gathered.", source:"" }
    ],
    ending:{ status:"consensus", text:"A tapering off, and a change of meaning. Under Rome the cities stay Greek in speech and custom; with Christianity, “Hellene” comes to mean pagan, and Greek-speaking townspeople are simply Christians and “Romans”. After the 630s Arabic slowly takes the place of Greek. Greek lives on as the language of the Orthodox church. Each step still needs its dated evidence.", anchors:[], views:[] }
  },
  events:[
    { y:-332, label:"Alexander takes Tyre and Gaza", kind:"arrive", map:"dep332", status:"anchor", text:"Persian rule ends; Macedonian rule begins. Tyre's fall is a removal stop on the main map." },
    { y:-218, label:"Scythopolis and Philadelphia named", kind:"event", map:"sel", status:"anchor", text:"Polybius, telling of Antiochus III's campaign, uses the Greek names of Beth-shean and of Rabbat-Ammon's district." },
    { y:66, label:"“Greeks” and Jews fight over Caesarea", kind:"event", map:"caesarea", status:"anchor", text:"Josephus: the “Syrians” say Caesarea is “a Grecian city”; fighting follows, and then attacks on the cities of the region. Josephus is a party to this war, and his is the only account." }
  ],
  places:[
    { label:"c. 200 BCE – 100 CE", y:1, status:"anchor", note:"Cities with Greek names and institutions. A mark is a city, not a population count; who lived in each, and how they saw themselves, is the open question.",
      areas:[],
      towns:[["Ptolemais",[35.07,32.925]],["Caesarea",[34.892,32.5]],["Gaza",[34.46,31.52]],["Scythopolis",[35.502,32.504]],["Hippos",[35.66,32.779]],["Gadara",[35.68,32.655]],["Pella",[35.615,32.45]],["Gerasa",[35.891,32.281]],["Philadelphia",[35.934,31.955]]] }
  ],
  related:[{href:"../merged/#ptol", t:"Ptolemaic rule on the main map"},{href:"../merged/#sel", t:"Seleucid rule on the main map"},{href:"#phoenicians", t:"Phoenicians"}],
  todo:["Who counted as a Greek: settlers and their descendants, or anyone of Greek education and citizenship? Each scholar's view in their own words.","A city's own inscription or coin in which its people name themselves.","Evidence for actual settlers: military colonies, the Zenon papyri, Samaria as a Macedonian colony.","The Greek of Josephus's passages.","Dated evidence for the change from Greek to Arabic.","A research brief on the Greeks is out; its report will be applied here."] },

/* ======================================================================= */
{ id:"nabataeans", name:"Nabataeans", era:"Classical", color:"#b5566b",
  lede:"Herders and caravan traders of the desert south and east of the Dead Sea, who built a kingdom with its capital at Petra and towns across the Negev. In their own inscriptions they are Nabaṭu; Greek and Jewish writers call them Arabs. Rome took the kingdom in 106 CE. The people were not removed. Whether they are a people apart from the later Arabs of the land, or the same people under an older name, is the open question of this entry.",
  domain:[-400, 500],
  presence:[[-350,0],[-312,0.5],[-100,0.9],[1,1],[106,0.9],[250,0.45],[400,0.12],[450,0]],
  phases:[{from:-312, to:106, label:"Nabaṭu · “the Arabs called Nabataeans”"},{from:106, to:400, label:"people of Provincia Arabia"}],
  ending:{ type:"merged", label:"Kingdom annexed 106 CE; the people stayed and the name faded" },
  q:{
    came:{ status:"anchor",
      text:"First heard of in 312 BCE, already in the land of Edom's old south, when a general of Antigonus raided them. Where they were before that is not known; the account, written about 250 years later from an older report, describes tent-dwelling herders who also carried incense to the sea. How they relate to the Edomites who lived there before them (see Edomites → Idumeans) is still to research.",
      anchors:[{ orig:"τὴν χώραν τῶν Ἀράβων τῶν καλουμένων Ναβαταίων", trans:"“…the land of the Arabs who are called Nabataeans.”", where:"Diodorus Siculus 19.94.1, on the year 312 BCE (written in the 1st century BCE). Translation: R. M. Geer, Loeb (1954)" }] },
    names:{
      own:{ status:"anchor", text:"Nabaṭu (nbṭw). Their king's title on a tomb at Hegra: “king of the Nabataeans, lover of his people”. They wrote in Aramaic; many of their personal names are Arabic (to quote).",
        anchors:[{ orig:"חרתת מלך נבטו רחם עמה", trans:"“Aretas, king of the Nabataeans, lover of his people.”", where:"Tomb inscription at Hegra (Madāʾin Ṣāliḥ), line 3, c. 1 BCE. Cooke, A Text-Book of North-Semitic Inscriptions (1903), no. 80. Nabataean script, shown here in Hebrew letters" }] },
      others:[
        { n:"Arabs called Nabataeans", orig:"Ἄραβες οἱ καλούμενοι Ναβαταῖοι", by:"Diodorus (Greek)", status:"anchor", see:"came" },
        { n:"Nabataeans", orig:"τοὺς Ναβαταίους", by:"1 Maccabees 9:35 (Jewish, 2nd century BCE)", status:"anchor", see:"main map, Petra" },
        { n:"Arabs", orig:"Ἀρέτας ὁ Ἀράβων βασιλεὺς", by:"Josephus, Antiquities 13.360: “Aretas, king of the Arabs”", status:"anchor", see:"main map, Petra" },
        { n:"Arabs", orig:"Ἀρέταν τὸν τῶν Ἀράβων τύραννον", by:"2 Maccabees 5:8: “Aretas, ruler of the Arabs”", status:"anchor", see:"main map, Petra" },
        { n:"Nabataei", orig:"Nabataei oppidum incolunt, Petram nomine", by:"Pliny, Natural History 6.144 (Latin)", status:"anchor", see:"main map, Petra" }
      ] },
    where:{ status:"consensus",
      text:"Petra and the hills east of the Arabah; the Negev, along the road from Petra to Gaza (Oboda/Avdat, Mampsis, Elusa, Sobata, Nessana); the port of Aila on the Red Sea; and, the plateau east of the Dead Sea; north to Bostra and the southern Hauran; south through the Hejaz to Hegra; and, more thinly, Sinai. The Negev towns are counted as Nabataean foundations by excavators; their anchors are still to gather." },
    population:[
      { y:-312, label:"312 BCE", value:"“not much more than ten thousand”", status:"ancient", how:"A Greek writer's figure for the whole people, taken from an older report of the campaign. Evidence, not an estimate.", source:"Diodorus Siculus 19.94.4 (Geer, Loeb)", check:"Greek wording not yet seen; translation only" },
      { y:50, label:"1st century CE", value:"No estimate checked yet", status:"none", how:"", source:"To research (Petra and the Negev towns)" }
    ],
    ending:{ status:"consensus",
      text:"No removal. In 106 CE Rome made the kingdom the province of Arabia. The people stayed where they were: Petra went on as a city for centuries, and the Negev towns grew. What ends is the kingdom and, by stages, the name, the script and the gods: people of the province became Greek-writing and later Christian townspeople and farmers, and the sources stop calling anyone a Nabataean. The stages are still to date from inscriptions and papyri.",
      anchors:[{ orig:"S P Q R OPTIMO PRINCIPI · ARAB ADQ", trans:"“The Senate and People of Rome, to the best prince. Arabia acquired.”", where:"Silver denarius of Trajan, Rome, 112–114 CE: RIC II Trajan 244. Struck some years after the annexation of 106" }],
      views:[
        { who:"Greek and Jewish writers of their own time (Diodorus, 2 Maccabees, Josephus)", says:"They are Arabs: “the Arabs who are called Nabataeans”, “Aretas, king of the Arabs”.", status:"anchor" },
        { who:"Their own inscriptions", says:"“Nabaṭu”; the word “Arab” as a name for themselves has not been found in them so far (to check).", status:"thin" },
        { who:"Are they the same people as the later Arabs of the land? (scholars, still to quote on each side)", says:"One reading: yes, an early Arab people whose descendants simply stayed, with the Arabic script itself growing out of the Nabataean one. The other: “Arab” was an outsiders' label for desert peoples, and the Nabataeans dissolved into the Aramaic- and Greek-speaking provincials well before the Arab conquest.", status:"to quote" }
      ] }
  },
  events:[
    { y:-312, label:"First heard of: Antigonus' raid", kind:"arrive", status:"anchor", text:"Diodorus: Antigonus “desired to make a campaign against the land of the Arabs who are called Nabataeans.” The first dated mention, not an arrival." },
    { y:-1, label:"“King of the Nabataeans, lover of his people”", kind:"event", status:"anchor", text:"Aretas IV's title on a tomb at Hegra: the people's own name in their own script." },
    { y:106, label:"Rome annexes the kingdom", kind:"event", status:"anchor", text:"The kingdom becomes the province of Arabia (“Arabia acquired” on Trajan's coins). A change of ruler: no expulsion or flight is recorded, so this is not a removal stop." }
  ],
  places:[
    { label:"c. 312 BCE", y:-312, status:"consensus", note:"Where Diodorus' account is usually placed: the desert and rock strongholds east of the Arabah. He names no town; “the rock” they fled to is placed by some at Petra (Umm el-Biyara) and by A. B. Bosworth at es-Sela.",
      areas:[[[35.3,29.9],[35.75,29.9],[35.9,30.5],[35.85,31.0],[35.5,31.0],[35.35,30.5]]],
      towns:[["Petra",[35.444,30.329]],["es-Sela",[35.582,30.772]]] },
    { label:"c. 1 CE", y:1, status:"consensus", note:"Where Nabataeans lived and left their towns, tombs and inscriptions at the kingdom's height: Petra and old Edom, the Negev road to the sea, the plateau east of the Dead Sea, north to Bostra and the southern Hauran, and south through the Hejaz to Hegra. Faint: Sinai, where their inscriptions mark routes and pastures more than towns. This is where the people are found, not a border; the kings' reach was at times wider still (Damascus for a while). Other peoples lived inside this area too. Gaza was their port of trade, not their town.",
      areas:[[[34.25,31.05],[34.6,31.2],[34.95,31.1],[35.3,30.95],[35.55,31.1],[35.62,31.45],[35.75,31.8],[36.0,32.0],[36.15,32.35],[36.3,32.75],[36.65,32.9],[37.0,32.7],[37.05,32.2],[36.7,31.6],[36.6,30.8],[36.8,30.0],[37.3,29.0],[38.0,28.0],[38.5,27.0],[38.3,26.5],[37.6,26.45],[37.0,27.0],[36.3,27.9],[35.6,28.7],[35.05,29.35],[34.88,29.6],[34.6,30.2],[34.3,30.6]],[[34.85,29.5],[34.5,30.3],[34.2,30.85],[33.3,30.85],[32.8,29.9],[33.3,28.7],[34.2,27.9],[34.6,28.6]]],
      faintAreas:[1],
      towns:[["Petra",[35.444,30.329]],["Oboda (Avdat)",[34.774,30.794]],["Elusa",[34.652,31.097]],["Aila",[35.0,29.53]],["Bostra",[36.482,32.518]],["Hegra",[37.955,26.791]]] }
  ],
  related:[{ t:"Main map: Petra", href:"../merged/#petra" },{ t:"Edomites → Idumeans, on this page", href:"#edomites" }],
  todo:["Nabataeans and later Arabs: quote scholars on each side in their own words, with the evidence each uses (personal names, language of the inscriptions, the script).","Do the Nabataeans ever call themselves Arabs? Check the inscriptions.","The last dated Nabataean inscriptions and the last use of the name: these set the taper of the band.","What became of the Edomites who lived there before them.","Negev towns: an anchor for each as a Nabataean foundation (Oboda's inscriptions first).","Greek text of Diodorus 19.94.4; Strabo 16.4.21 and 16.4.26 on their way of life three centuries later.","A population estimate for Petra, read at its source."] },

/* ======================================================================= */
{ id:"romans", name:"Romans", era:"Roman period", color:"#a33b3b",
  lede:"Rome ruled the land from 63 BCE. Romans in the narrow sense were few: governors and their staff, soldiers of the legions, and veterans settled in colonies. From the start the word was a legal status, not a descent: soldiers were recruited across the empire, and local people could become citizens. In time every free person in the empire was a Roman, and the Greek-speaking Christians of the Byzantine centuries called themselves just that.",
  domain:[-100, 700],
  presence:[[-63,0],[6,0.25],[70,0.55],[135,0.75],[212,0.6],[330,0.3],[640,0]],
  phases:[{from:-63, to:70, label:"Governors and garrisons"},{from:70, to:330, label:"Legions and colonies"}],
  nameLives:{from:330, to:640, label:"“Romans” as the name of all the empire's people, until the conquest of the 630s"},
  ending:{ type:"merged", label:"The name widened to everyone; the soldiers and colonists merged into the towns" },
  q:{
    came:{ status:"anchor",
      text:"As conquerors in 63 BCE, as governors from 6 CE, and in numbers after the revolt of 66–70, when the Tenth Legion was left in Jerusalem's ruins. Josephus records one settlement of discharged soldiers by name. Later a second legion camped by Megiddo, at the place still called Legio centuries afterwards.",
      anchors:[
        { orig:"[PO]NTIVS PILATVS [PRAEF]ECTVS IVDA[EA]E", trans:"“Pontius Pilate, prefect of Judaea.”", where:"Pilate stone from Caesarea (Israel Museum, IAA 1961-529), c. 26–36 CE. CIIP II 1277. Brackets = restored" },
        { orig:"“However, he assigned a place for eight hundred men only, whom he had dismissed from his army, which he gave them for their habitation; it is called Emmaus”", trans:"", where:"Josephus, Jewish War 7.217, in W. Whiston's translation (1737); “he” is Vespasian, after 70 CE. The Greek is still to add" },
        { orig:"ἀπέχουσα Λεγεῶνος σημείοις ϛ", trans:"“six milestones from Legio”: the town that grew by the legion's camp, used as a landmark", where:"Eusebius, Onomasticon (early 4th century), ed. Lagarde p. 272" }
      ] },
    names:{
      own:{ status:"anchor", text:"Romani; in Greek, Rhomaioi. On coins and inscriptions the colonies carry the titles of Roman towns. By the Byzantine centuries “Romans” is what the empire's Greek-speaking people call themselves; they never said “Byzantine”.",
        anchors:[
          { orig:"COL AEL CAPIT", trans:"“Colonia Aelia Capitolina”: Jerusalem refounded as a Roman colony under Hadrian", where:"City coins of Aelia Capitolina; see Jerusalem on the main map" },
          { orig:"colonia Claudi Caesaris Ptolemais, quae quondam Acce", trans:"“a colony of Claudius Caesar, Ptolemais, which was once Acce”", where:"Pliny, Natural History 5.75 (1st century CE)" }
        ] },
      others:[
        { n:"Romans", orig:"Ῥωμαῖοι", by:"Greek writers; later the empire's own people", status:"anchor", see:"main map, 634 CE" },
        { n:"Kittim; Edom", orig:"כִּתִּיִּים · אֱדוֹם", by:"Jewish writers, as cover names for Rome (the Dead Sea scrolls; the rabbis)", status:"to quote" },
        { n:"al-Rūm", orig:"الروم", by:"Arabic, for the Byzantines", status:"consensus" }
      ] },
    where:{ status:"anchor", text:"At points, not across the country: the governor's seat at Caesarea, the legions' camps at Jerusalem and by Megiddo, and the colonies. Everywhere else Rome ruled people who were not, at first, Romans." },
    population:[
      { y:72, label:"After 70 CE", value:"800 veterans at Emmaus", status:"ancient", how:"One settlement, in Josephus's figure. A legion on paper was some five thousand men; the garrison's real numbers here are still to gather.", source:"Josephus, Jewish War 7.217" }
    ],
    ending:{ status:"consensus", text:"By widening until it no longer set anyone apart. Scholars date the grant of citizenship to nearly all free people of the empire to 212 CE (the edict's text is still to quote here). After that a “Roman” in this land is any townsman or villager, of whatever descent. The legions leave or change; the colonies become ordinary cities. Roman rule itself ends with the conquest of 634–640.", anchors:[], views:[] }
  },
  events:[
    { y:-63, label:"Pompey takes Jerusalem", kind:"arrive", map:"pompey", status:"anchor", text:"The land comes under Rome." },
    { y:6, label:"Judaea under Roman governors", kind:"event", map:"roman", status:"anchor", text:"Prefects such as Pontius Pilate govern from Caesarea." },
    { y:70, label:"The Tenth Legion camps in Jerusalem", kind:"event", map:"y70", status:"anchor", text:"After the revolt. The destruction itself is a removal stop on the Jews' line and on the main map." },
    { y:72, label:"Veterans settled at Emmaus", kind:"arrive", status:"anchor", text:"Josephus: “eight hundred men only, whom he had dismissed from his army”." },
    { y:130, label:"Jerusalem refounded as Aelia Capitolina", kind:"event", map:"y140", status:"anchor", text:"A Roman colony on the ruins; after 135 Jews are barred from it." },
    { y:212, label:"Citizenship for nearly all", kind:"outside", status:"consensus", text:"The emperor Caracalla's edict, as scholars date it. From here “Roman” no longer marks a group apart." }
  ],
  places:[
    { label:"c. 150 CE", y:150, status:"anchor", note:"The governor's city, the two legionary camps, and the colonies anchored so far. Marks, not areas: the Romans here were garrisons and town bodies.",
      areas:[],
      towns:[["Caesarea",[34.892,32.5]],["Aelia Capitolina",[35.231,31.777]],["Legio",[35.19,32.58]],["Ptolemais (colony)",[35.07,32.925]],["Emmaus",[34.989,31.839]],["Berytus (colony)",[35.5,33.895]]] }
  ],
  related:[{href:"../merged/#roman", t:"The Roman period on the main map"},{href:"../merged/#y140", t:"Syria Palaestina on the main map"},{href:"#greeks", t:"Greeks"}],
  todo:["Where the soldiers came from: the legions' recruitment, from inscriptions.","Caesarea as a colony under Vespasian (Pliny 5.69): quote the Latin.","The edict of 212 (Papyrus Giessen 40): quote it.","Latin inscriptions of the land as evidence of who used Latin, and until when.","Other colonies and camps (Neapolis, Sebaste, Bostra, Aila) by date.","The Greek of Josephus on Emmaus; which Emmaus is meant is debated."] },

/* ======================================================================= */
{ id:"arabs", name:"Arabs", era:"Iron Age → today", color:"#3a7d44", splits:[{id:"arab-tribes",y:636},{id:"egyptians",y:1831},{id:"ahmadiyya",y:1928}], splitNote:"Groups within the Arabs that have lines of their own on this page. They remain part of the Arabs; the curves only mark roughly where each line begins. Bedouin, Druze, Ghawarna and others also have their own lines.",
  lede:"People called Arabs appear at the edges of the land from the Iron Age: in the desert, along the trade roads, and as neighbours of Judah in Nehemiah's day. After the conquest of the 630s the land's rulers are Arabs, and over the following centuries Arabic becomes the speech of most of its people. This is a first frame. When “Palestinian” became a name of their own is laid out under the second question, from the documents found so far.",
  domain:[-900, 2030],
  presence:[[-860,0],[-720,0.15],[-430,0.25],[-100,0.28],[600,0.3],[640,0.5],[900,0.75],[1300,0.95],[1900,1],[2026,1]],
  phases:[{from:-860, to:634, label:"Arabs at the edges"},{from:634, to:2030, label:"Arabic becomes the land's language"}],
  ending:{type:"here", label:"Still here"},
  q:{
    came:{ status:"anchor",
      text:"Not in one movement. Assyria's king Sargon II says he settled defeated “faraway Arabs” in Samaria about 716 BCE: the earliest record of Arabs living inside the land. In the 400s BCE “Geshem the Arabian” and “the Arabians” stand among Jerusalem's neighbours. The Nabataeans, whom Greek writers call Arabs, have their own line on this page. Arab armies take the land in 634–640 CE. How many people came with them and after them, and how much of the later Arab population descends from the people already here who took up Arabic, are open questions: each view will be given in its holders' own words once they are gathered.",
      anchors:[
        { orig:"Tamudu, Ibādidi, Marsīmani, Ḫayappa", trans:"“(As for) the Tamudu, [I]bādidi, Marsīma[ni], (and) Ḫayappa (tribes), faraway Arabs … I deported the remainder of them, and (re)settled (them) in the city Samaria.”", where:"Sargon II 1 (Khorsabad Annals), lines 120–123 (RINAP 2)", check:"the Akkadian signs are not quoted here; translation from the RINAP edition" },
        { orig:"וְגֶשֶׁם הָעַרְבִי", trans:"“…Sanballat the Horonite, and Tobiah the servant, the Ammonite, and Geshem the Arabian…”", where:"Nehemiah 2:19 (JPS 1917); also 4:1, “the Arabians” (הָעַרְבִים) beside the Ammonites and the Ashdodites" }
      ] },
    names:{
      own:{ status:"anchor", text:"Arabs; and, in the 20th century, Palestinians. The documents gathered so far show the steps, and the scholars read them differently. In the revolt of 1834 the one eyewitness opened so far names the rebels by town and class (“the fellaheen of Nablus”, “the people of Hebron”), with no shared name; the rebels' own letters are not yet read. In February 1919 the first congress of the country's Arab leaders calls the country part of Arab Syria. In December 1920 the third congress speaks for “the Palestinian Arab people”. Under the British, “Palestinian” is also a citizenship, held by Arabs and Jews alike (1925). In 1948 Constantine Zurayk still writes of “the Arabs of Palestine”. The PLO's charter (1964/1968) joins the two: a “Palestinian Arab people” that is part of the Arab nation. Historians date a Palestinian identity anywhere from a local sense of the country in the 17th century (H. Gerber), through 1834 (B. Kimmerling and J. Migdal) and the years around the First World War (R. Khalidi), to the political movement of 1918–1920 (Y. Porath, M. Muslih, D. Pipes); they differ less over the documents than over what counts as an identity. Earlier uses reported in the newspaper Filasṭīn (1914, 1921) are not yet checked at the source. A fuller page on the term is planned.",
        anchors:[
          { orig:"“The fellaheen of Nablus were hiding behind the rocks and trees.”", trans:"", where:"Neophytos of Cyprus, a Greek monk in Jerusalem in 1834, in S. N. Spyridon's translation, “Annals of Palestine 1821–1841”, Journal of the Palestine Oriental Society 18 (1938). “Palestine” in the title is the translator's word", check:"read by our research assistant (Grok), not yet re-opened by us" },
          { orig:"إنا لا نعتبر فلسطين الا جزءا من اجزاء سوريا العربية لم تفصل عنها في دور من ادوارها", trans:"“We consider Palestine nothing but a part of Arab Syria, from which it has never been separated at any stage.”", where:"First Palestinian Arab Congress, Jerusalem, petition of 3 February 1919; Arabic as given by PalQuest", check:"read by our research assistant (Grok), not yet re-opened by us" },
          { orig:"al-shaʿb al-filasṭīnī al-ʿarabī", trans:"The congress, “legally representing all classes and elements of the Palestinian Arab people”, asks for a national government.", where:"Third Palestinian Arab Congress, Haifa, report of 18 December 1920, from a transcription", check:"read by our research assistant (Grok) in a transcription; the Arabic is given here in Latin letters only, and the printed report is still to see" },
          { orig:"“Turkish subjects habitually resident in the territory of Palestine upon the 1st day of August, 1925, shall become Palestinian citizens.”", trans:"", where:"Palestinian Citizenship Order, 1925, Art. 1(1), Palestine Gazette", check:"read by our research assistant (Grok), not yet re-opened by us" },
          { orig:"“the Arabs of Palestine”", trans:"His words for the people in 1948; “Palestinian” does not appear in the translation.", where:"C. Zurayk, The Meaning of the Disaster (Arabic, Beirut, August 1948), tr. R. B. Winder (1956), pp. 6–8. Read by us in the English; the Arabic not yet seen" },
          { orig:"“Palestine is the homeland of the Palestinian Arab people and an integral part of the Great Arab Homeland, and the people of Palestine is a part of the Arab nation.”", trans:"", where:"Palestinian National Charter, Art. 1 (1964; text of 1968), as given in a UN letter", check:"read by our research assistant (Grok), not yet re-opened by us" }
        ] },
      others:[
        { n:"Arabs", orig:"Aribi (Assyrian) · עַרְבִים (Hebrew)", by:"Assyrian kings and the Bible, for desert peoples and their kings", status:"anchor", see:"the anchors under “When did they come?”" },
        { n:"Arabes", orig:"Ἄραβες", by:"Greek writers, of the Nabataeans among others", status:"anchor", see:"Nabataeans, on this page" },
        { n:"Saracens", orig:"Σαρακηνοί", by:"Late Roman and Byzantine writers, for the Arabs of the desert", status:"to quote" }
      ] },
    where:{ status:"consensus", text:"Before the conquest: the desert fringe of the south and east, with settlers in Samaria by Sargon's word, and the Nabataean lands (see their line). After it, the question changes. The map can show where Arabic-speaking people lived, which by the later Middle Ages is nearly everywhere; it cannot yet show the steps by which that came about. Those are to be dated from sources and drawn then." },
    population:[
      { y:-716, label:"c. 716 BCE", value:"Nothing found yet", status:"none", how:"Sargon gives no number for the Arabs he settled in Samaria.", source:"" },
      { y:1922, label:"1922 and 1931", value:"To be entered from the census tables", status:"none", how:"The British censuses counted by religion, not by people; the page will give their rows as printed and say so.", source:"J. B. Barron, Census of 1922; E. Mills, Census of 1931 (not yet entered)" }
    ],
    ending:{ status:"general", text:"Still here, on both sides of the Jordan. The mass departures of 1948 and 1967 are removal stops on the main map, each told there in every side's own words.", anchors:[], views:[] }
  },
  events:[
    { y:-716, label:"“Faraway Arabs” settled in Samaria", kind:"arrive", status:"anchor", text:"Sargon II's annals say he defeated four Arab tribes and settled their survivors in the city Samaria." },
    { y:-445, label:"Geshem the Arabian", kind:"event", status:"anchor", text:"Nehemiah names an Arab leader, and “the Arabians”, among those who oppose the rebuilding of Jerusalem's wall." },
    { y:634, label:"The Arab armies arrive", kind:"arrive", map:"conq634", status:"anchor", text:"The conquest of the land takes about seven years, 634 to 640/641. See the main map for the sources." },
    { y:1834, label:"Revolt against Ibrahim Pasha", kind:"event", status:"anchor", text:"The witness read so far names the rebels by town and class, not by one name. The rebels' own letters are still to read." },
    { y:1920, label:"A congress speaks for “the Palestinian Arab people”", kind:"event", status:"anchor", text:"Haifa, December 1920. The congress of February 1919 had called the country part of Arab Syria." },
    { y:1948, label:"Arabs of the areas that became Israel leave their homes", kind:"removal", map:"dep1948a", status:"anchor", text:"A removal stop on the main map, with each side's account in its own words." },
    { y:1967, label:"Flight from the West Bank and the Golan", kind:"removal", map:"dep1967", status:"anchor", text:"A removal stop on the main map, with each side's account in its own words." }
  ],
  places:[
    { label:"c. 700–400 BCE", y:-450, status:"consensus", note:"The earliest picture, long before Arabic was the country's language. Arabs as the sources of these centuries show them: tribes of the desert edge in the south and east, and a settlement in Samaria. Faint, because no source gives limits.",
      areas:[[[34.2,30.9],[34.9,31.05],[35.3,30.6],[35.6,30.0],[35.2,29.5],[34.4,29.6],[33.9,30.3]], [[36.1,32.6],[36.9,32.5],[37.2,31.4],[36.6,30.2],[36.0,30.4],[36.15,31.5]]], faintAreas:[0,1],
      towns:[["Samaria",[35.19,32.276]],["Jerusalem",[35.235,31.778]]] },
    { label:"c. 891", y:891, status:"anchor", note:"After the conquest: the places where the geographer al-Yaʿqūbī names Arab tribes, in a country he describes as a mixture of Arabs and non-Arabs. Only the places he names are marked; see the Arab tribes of the conquest.",
      areas:[], towns:[["Tiberias: Ashʿarīs",[35.53,32.79]],["Bayt Jibrīn: Judhām",[34.9,31.61]],["al-ʿArīsh: Judhām",[33.8,31.13]],["Mountain of Galilee: ʿĀmila",[35.35,33.05]],["Bāniyās: Qays",[35.69,33.25]],["Ramla: mixed",[34.87,31.93]]] },
    { label:"1922", y:1922, status:"anchor", note:"The whole country. The British handbook of 1922 counts 583,188 Muslims and 84,559 Christians, nearly all of them Arabic-speaking, beside 79,293 Jews (p. 33): Arabs are the great majority in every district. The towns marked are a few of the largest; the wash is the Mandate's land west of the Jordan, its edge approximate. East of the Jordan the people were Arab as well.",
      areas:[[[34.22,31.32],[34.49,31.6],[34.75,32.05],[34.95,32.8],[35.1,33.09],[35.55,33.27],[35.65,33.25],[35.62,32.7],[35.57,32.4],[35.55,31.76],[35.4,31.2],[35.15,30.3],[34.95,29.55],[34.6,30.4],[34.27,31.22]]], towns:[["Jerusalem",[35.235,31.778]],["Jaffa",[34.755,32.055]],["Haifa",[34.99,32.82]],["Nablus",[35.26,32.22]],["Hebron",[35.1,31.53]],["Gaza",[34.46,31.5]],["Nazareth",[35.3,32.7]],["Safed",[35.496,32.966]],["Beersheba",[34.79,31.25]],["Amman",[35.93,31.95]]] },
    { label:"Today", y:2026, status:"general", note:"After the removals and flight of 1948 and 1967 (see the main map): the West Bank and Gaza; inside Israel, the Galilee, the towns of the Triangle, the northern Negev and the mixed cities; and Jordan, where many of the refugees and their descendants live. Areas are approximate and show where Arabs are the majority or a large community today, drawn faint; this is general knowledge, still to anchor with census figures.",
      areas:[[[35.0,32.52],[35.4,32.5],[35.55,32.3],[35.55,31.76],[35.42,31.4],[35.1,31.33],[34.9,31.45],[34.98,31.9],[34.98,32.2]],[[34.22,31.32],[34.37,31.24],[34.57,31.54],[34.49,31.6]],[[35.1,32.65],[35.45,32.65],[35.55,32.95],[35.4,33.08],[35.1,33.05],[35.07,32.85]],[[34.93,32.2],[35.06,32.2],[35.18,32.55],[35.05,32.55]],[[34.7,31.42],[35.05,31.38],[35.15,31.12],[34.9,31.05]],[[35.6,32.6],[36.3,32.6],[36.3,31.6],[35.65,31.6]]], faintAreas:[0,1,2,3,4,5],
      towns:[["Nazareth",[35.3,32.7]],["Umm al-Fahm",[35.15,32.52]],["Rahat",[34.754,31.393]],["Ramallah",[35.2,31.9]],["Nablus",[35.26,32.22]],["Hebron",[35.1,31.53]],["Gaza",[34.46,31.5]],["East Jerusalem",[35.24,31.785]],["Jaffa",[34.755,32.055]],["Amman",[35.93,31.95]]] }
  ],
  related:[{href:"#nabataeans", t:"Nabataeans"},{href:"../merged/#conq634", t:"634 on the main map"},{href:"../merged/#dep1948a", t:"1948 on the main map"},{href:"../merged/#dep1967", t:"1967 on the main map"}],
  todo:["Own names: the rebels' letters of 1834; Filasṭīn, 1914 and 3 September 1921; the scholars' own pages (Kimmerling and Migdal, Morris, Khalidi, Gerber) to quote each in their words.","The earliest Assyrian mention of an Arab (Shalmaneser III's Kurkh inscription): quote from the edition.","Arab tribes settled in the land at and after the conquest: names, places, sources.","How the land's people came to speak Arabic, and how many became Muslim, by century: dated evidence, each scholar's view in their own words.","Census rows for 1922 and 1931, as printed.","Maps for the Middle Ages, Ottoman times and today.","Bedouin tribes, and other groups within the Arab umbrella, as their own lines."] },

/* ======================================================================= */
{ id:"arab-tribes", name:"Arab tribes of the conquest", era:"630s → 1000s", color:"#5d9a5f", short:"Conquest tribes", from:{id:"arabs", y:636, within:true},
  lede:"The named Arab tribes that the early Muslim geographers find settled in the districts of the land: Lakhm, Judhām, ʿĀmila, Kinda, Qays, Kināna, the Ashʿarīs of Tiberias. Some had lived on the edge of the land before Islam, as allies of Byzantium; others came with the armies of the 630s. The geographers describe them living among a mixed population of Arabs and non-Arabs, with Samaritans named beside them. Over the centuries the tribal names fade from the towns as Arabic becomes the speech of the whole country.",
  domain:[400, 1300],
  presence:[[500,0.1],[630,0.2],[640,0.55],[720,0.8],[891,0.8],[1000,0.5],[1100,0.2],[1250,0]],
  phases:[{from:636, to:750, label:"Settled in the districts"},{from:750, to:1100, label:"The names fade"}],
  ending:{ type:"merged", label:"Became part of the Arabic-speaking population of the land" },
  q:{
    came:{ status:"thin", text:"In two ways. Lakhm, Judhām and ʿĀmila are known from the Byzantine frontier before Islam; that earlier presence is the scholars' account, still to anchor. Others came with the conquest of 634–640 and were settled in the two military districts, Filasṭīn and al-Urdunn. The firm evidence here is a description written about 891, two and a half centuries later: it shows who lived where in the writer's own day, not who arrived when." },
    names:{
      own:{ status:"anchor", text:"Each by its tribe. A geographer of about 891 lists them district by district.",
        anchors:[
          { orig:"وأهل جند فلسطين أخلاط من العرب والعجم ومن لخم وجذام وعاملة وكندة وقيس وكنانة.", trans:"“The people of Jund Filasṭīn are a mixture of Arabs and non-Arabs, and of Lakhm, Judhām, ʿĀmila, Kinda, Qays and Kināna.”", where:"al-Yaʿqūbī (c. 891), Kitāb al-Buldān, Beirut ed. (Dār al-Kutub al-ʿIlmiyya, 1422 AH), p. 166; in de Goeje's edition, p. 329", check:"read in the digital text of the Beirut edition (OpenITI), not yet compared with de Goeje's page" }
        ] },
      others:[
        { n:"Arabs", orig:"العرب", by:"the same geographer, as a group beside the non-Arabs (ʿajam) and the Samaritans", status:"anchor", see:"the anchors under “Where did they live?”" }
      ] },
    where:{ status:"anchor", text:"By al-Yaʿqūbī's account, about 891: Judhām at Bayt Jibrīn and at al-ʿArīsh; Ashʿarīs holding Tiberias; ʿĀmila in “the mountain of Galilee”; Qays, most of them Banū Murra, in the Golan around Bāniyās. The towns are mixed: Ramla has Arabs and non-Arabs, with Samaritans as its protected people; Nablus has Arabs, non-Arabs and Samaritans; Yavneh's people are Samaritans. The map marks only the places he names; the tribes he lists for Filasṭīn as a whole (Lakhm, Kinda, Kināna) have no place given.",
      anchors:[
        { orig:"وكورة بيت جبرين وهي مدينة قديمة وأهلها قوم من جذام", trans:"“And the district of Bayt Jibrīn, which is an ancient city, and its people are a group of Judhām.”", where:"al-Yaʿqūbī, Kitāb al-Buldān, Beirut ed., p. 166" },
        { orig:"وأهل مدينة طبرية قوم من الأشعريين هم الغالبون عليها.", trans:"“The people of the city of Tiberias are a group of the Ashʿarīs; they are the dominant ones there.”", where:"al-Yaʿqūbī, Kitāb al-Buldān, Beirut ed., p. 164" },
        { orig:"وأهل المدينة أخلاط من الناس من العرب والعجم وذمتها سامرة.", trans:"Of Ramla: “The people of the city are a mixture, of Arabs and non-Arabs, and its protected people (dhimma) are Samaritans.”", where:"al-Yaʿqūbī, Kitāb al-Buldān, Beirut ed., p. 165" },
        { orig:"وجبل الجليل وأهلها قوم من عاملة", trans:"“And the mountain of Galilee, whose people are a group of ʿĀmila.” He lists it under the district of Damascus.", where:"al-Yaʿqūbī, Kitāb al-Buldān, Beirut ed., p. 163" },
        { orig:"والجولان ومدينتها بانياس وأهلها قوم من قيس أكثرهم بنو مرة وبها نفر من أهل اليمن", trans:"“And the Golan, whose city is Bāniyās; its people are a group of Qays, most of them Banū Murra, and there are some people of Yemen there.”", where:"al-Yaʿqūbī, Kitāb al-Buldān, Beirut ed., p. 163" },
        { orig:"ويسكن العريش قوم من جذام وغيرهم", trans:"“Al-ʿArīsh is inhabited by a group of Judhām and others.”", where:"al-Yaʿqūbī, Kitāb al-Buldān, Beirut ed., p. 167" }
      ] },
    population:[
      { y:891, label:"Any year", value:"No numbers", status:"none", how:"The geographers give tribes and places, not counts. The army registers of the districts are a possible source, still to gather.", source:"" }
    ],
    ending:{ status:"consensus", text:"No expulsion and no date. The tribal names thin out of the sources for the towns over the following centuries, while Arabic and Islam spread through the population that was already here. How much of the later Arabic-speaking population descends from these tribes and how much from the people they settled among is a question the sources cannot settle; al-Yaʿqūbī's own picture, in 891, is of a mixed country. Families and villages claiming descent from these tribes are known into modern times; those claims are still to gather.", anchors:[], views:[] }
  },
  events:[
    { y:636, label:"The conquest", kind:"arrive", map:"conq636", status:"anchor", text:"The Arab armies take the land, 634–640. The sources are on the main map." },
    { y:891, label:"al-Yaʿqūbī's description", kind:"event", map:"junds", status:"anchor", text:"The geographer lists the people of each district of Filasṭīn and al-Urdunn by tribe." }
  ],
  places:[
    { label:"c. 891", y:891, status:"anchor", note:"Only the places al-Yaʿqūbī names, each with the tribe he gives. He names no place for Lakhm, Kinda or Kināna.",
      areas:[], towns:[["Tiberias: Ashʿarīs",[35.53,32.79]],["Bayt Jibrīn: Judhām",[34.9,31.61]],["al-ʿArīsh: Judhām",[33.8,31.13]],["Mountain of Galilee: ʿĀmila",[35.35,33.05]],["Bāniyās: Qays",[35.69,33.25]],["Ramla: mixed",[34.87,31.93]]] }
  ],
  related:[{href:"#arabs", t:"Arabs"},{href:"../merged/#junds", t:"The districts on the map"},{href:"#bedouin", t:"Bedouin"},{href:"#samaritans", t:"Samaritans"}],
  todo:["Lakhm, Judhām and ʿĀmila before Islam, from Byzantine-period sources; the Ghassanids, who have a line of their own to come.","The settlement of the armies: al-Balādhurī and the other conquest histories, read as later accounts.","Other geographers: Ibn al-Faqīh, al-Muqaddasī (himself from Jerusalem), on who lived where.","The Qays and Yaman factions and their long afterlife in the villages.","Later arrivals of tribes: the Banū Ṭayy and the Jarrāḥids (900s–1000s).","Modern families' and villages' claims of descent, each as its holders tell it.","Compare the Beirut text with de Goeje's edition, page by page."] },

/* ======================================================================= */
{ id:"ahmadiyya", name:"Ahmadiyya", era:"1928 → today", color:"#4f8f8a", from:{id:"arabs", y:1928, within:true},
  lede:"An Arab community on Mount Carmel that belongs to the Ahmadiyya, a movement founded in India in 1889 which regards itself as Muslim and which most other Muslims do not accept. Its centre is the neighbourhood of Kababir in Haifa, with the Mahmood mosque. This card is a thin first frame: it rests on an encyclopedia article and the works it cites, none of which we have opened yet.",
  domain:[1880, 2030],
  presence:[[1928,0],[1935,0.3],[1980,0.6],[2026,0.7]],
  phases:[{from:1928, to:2026, label:"Kababir, on the Carmel"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"thin", text:"The faith came, the people were already here. The movement's leader toured the Middle East in 1924, missionaries followed, and the community was founded in 1928 when families of Kababir joined it; most of the village belonged to one family, the ʿŌda (Odeh), said to have come from Niʿlīn near Ramla. So the article in Wikipedia, citing a study by Del Re (2014) and others. The community's own account of its founding is still to quote." },
    names:{
      own:{ status:"general", text:"The Ahmadiyya Muslim Community (al-Jamāʿa al-Islāmiyya al-Aḥmadiyya). A text of their own from Kababir is still to quote." },
      others:[
        { n:"Qādiyānīs", orig:"", by:"Muslim opponents, after the Indian town where the movement began; the community rejects the name", status:"general" }
      ] },
    where:{ status:"thin", text:"Kababir, on the western ridge of the Carmel, today a neighbourhood of Haifa. A first mosque is dated 1931 and the present Mahmood mosque to the 1980s; both dates are from the same article and still to anchor." },
    population:[
      { y:2015, label:"Kababir, about 2015", value:"about 2,200", status:"estimate", how:"An estimate given by a tourism website and repeated in Wikipedia. No official count: the state counts Ahmadis among Muslims.", source:"“Kababir”, Israel and You, 3 January 2015, as cited in Wikipedia, “Ahmadiyya in Israel”", check:"second-hand; the page itself not opened" }
    ],
    ending:{ status:"general", text:"They are here. Kababir's people stayed in 1948; how that came about is still to gather from sources.", anchors:[], views:[] }
  },
  events:[
    { y:1928, label:"The community is founded", kind:"arrive", map:"haifa", status:"thin", text:"Families of Kababir join the Ahmadiyya. From a secondary account; anchor to come." }
  ],
  places:[
    { label:"Today", y:2026, status:"general", note:"Kababir, in Haifa.", areas:[], towns:[["Kababir (Haifa)",[34.968,32.807]]] }
  ],
  related:[{href:"#arabs", t:"Arabs"},{href:"../merged/#haifa", t:"Haifa on the map"},{href:"#bahais", t:"Bahá'ís, another faith with its centre on the Carmel"}],
  todo:["The community's own account of 1928 and of the first missionaries, from its publications.","Kababir before 1928: the village and the ʿŌda family.","1948: why and how Kababir stayed.","How other Muslims in the country regard the Ahmadis, and how the Ahmadis answer, each in its own words.","Ahmadis elsewhere in the country and in the West Bank.","Open the studies cited (Del Re 2014) and replace the encyclopedia as the source."] },

/* ======================================================================= */
{ id:"egyptians", name:"Egyptian settlers", short:"Egyptian settlers", era:"1800s → today", color:"#7fa45a", from:{id:"arabs", y:1831, within:true},
  lede:"Families from Egypt who settled in the land, above all on the southern coastal plain, over a long period and in several waves, the largest of them tied to the years of Egyptian rule under Ibrāhīm Pasha (1831–1840). Some became separate “Egyptian” clans inside existing villages, others were absorbed without trace. The family name al-Maṣrī, “the Egyptian”, is their most visible mark today. A thin first frame: it rests on the summary of one recent study.",
  domain:[1700, 2030],
  presence:[[1780,0.1],[1831,0.3],[1840,0.6],[1900,0.45],[1948,0.3],[2026,0.2]],
  phases:[{from:1831, to:1840, label:"Egyptian rule"},{from:1840, to:2026, label:"Clans within the villages"}],
  ending:{ type:"merged", label:"Became part of the Arab population; the name and the memory remain" },
  q:{
    came:{ status:"thin", text:"A study of the Ashkelon area by Roy Marom (2022) describes Egyptian emigration to the south of the land as a long process in several waves, driven by war, famine, epidemics, poverty and flight from conscription, with the years of Egyptian rule, 1831–1840, bringing the largest wave. Only the study's summary has been read here; its sources, and studies of other regions, are still to open.",
      anchors:[] },
    names:{
      own:{ status:"thin", text:"Maṣrī (plural Maṣārwa), “Egyptian”, as a clan and family name. The families' own accounts of where they came from are still to quote." },
      others:[] },
    where:{ status:"anchor", text:"The study's cases are al-Majdal, Ḥamāma, al-Jūra and Isdūd, around today's Ashkelon and Ashdod, with a garrison town the Egyptians planned beside ancient Ascalon. In the Beisan valley the British surveyors of the 1870s recorded two places as Egyptian: Beisan itself and Kafr Miṣr, “the village of Egypt”. Other regions often named in general accounts (Jaffa's outskirts, the Sharon, Wadi ʿĀra) are still to anchor.",
      anchors:[
        { orig:"“The inhabitants of the villages marked on this Sheet are all Mohammetans and natives of Palestine, with the exception of those of Beisan and Kefr Misr, who are of Egyptian origin, settled there by Ibrahim Pacha.”", trans:"", where:"C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs, vol. II (1882), p. 131 (Sheet IX)", check:"from the scanned text; page to confirm on the page image" },
        { orig:"“Kefr Misr — A small mud village, with a spring on the north, standing in plough-land, and inhabited by Egyptians, whence its name. It is probably modern.”", trans:"", where:"The Survey of Western Palestine, Memoirs, vol. II (1882), pp. 84–85" }
      ] },
    population:[
      { y:1840, label:"Any year", value:"Nothing gathered yet", status:"none", how:"Estimates of how many came vary widely between writers and are still to enter, each with its author.", source:"" }
    ],
    ending:{ status:"thin", text:"No ending of their own. By the study's summary, newcomers were either absorbed completely, or formed “Egyptian” clans of their own, or were divided among a village's existing clans. The villages of the study were emptied in 1948, and their people, of Egyptian descent or not, became refugees, most of them in Gaza; that is told on Ashkelon's and Ashdod's stops on the main map.", anchors:[], views:[] }
  },
  events:[
    { y:1831, label:"Ibrāhīm Pasha takes the land", kind:"arrive", status:"consensus", text:"Egyptian rule, 1831–1840. The largest wave of Egyptian settlement is linked to these years." },
    { y:1948, label:"The southern coastal villages are emptied", kind:"event", map:"ashkelon", status:"consensus", text:"Told on the main map, for all their people together." }
  ],
  places:[
    { label:"1800s", y:1850, status:"thin", note:"The four places studied by Marom (2022), and the two the Survey of Western Palestine (1882) records as settled by Ibrahim Pasha: Beisan and Kafr Miṣr. Other regions are still to anchor.",
      areas:[], towns:[["al-Majdal",[34.59,31.668]],["Ḥamāma",[34.59,31.72]],["al-Jūra",[34.553,31.663]],["Isdūd",[34.68,31.755]],["Beisan",[35.5,32.5]],["Kafr Miṣr",[35.42,32.645]]] }
  ],
  related:[{href:"#arabs", t:"Arabs"},{href:"../merged/#ashkelon", t:"Ashkelon on the map"},{href:"../merged/#ashdod", t:"Ashdod on the map"},{href:"#copts", t:"Copts, Egyptian Christians"}],
  todo:["Read Marom and Sasson (2022), “ʿAsqalān al-Jadīda”, in full, with its sources.","Studies of other regions (D. Grossman on the rural settlement of the Ottoman period).","Numbers, each with its author; writers have used these figures on both sides of the modern argument, so each is given as its holder's.","Families' own accounts.","The 1834 revolt against Egyptian rule is on the Arabs' line."] },

/* ======================================================================= */
{ id:"armenians", name:"Armenians", era:"Late antiquity → today", color:"#8e4a6b",
  lede:"Armenian Christians have lived in Jerusalem since late antiquity, as monks and pilgrims and then as a settled community with its own patriarch and its own quarter in the south-west of the Old City. Mosaic floors with Armenian writing, north of the Damascus Gate, are the oldest sign of them. This is a first frame: the long middle of the story, and the arrivals of the 20th century, are still to anchor.",
  domain:[300, 2030],
  presence:[[400,0],[550,0.3],[700,0.35],[1100,0.4],[1500,0.4],[1900,0.45],[1925,0.6],[2026,0.4]],
  phases:[{from:400, to:1900, label:"Monks, pilgrims and a patriarchate in Jerusalem"},{from:1900, to:2030, label:"A quarter and a community"}],
  ending:{ type:"here", label:"Still here, in Jerusalem's Armenian Quarter" },
  q:{
    came:{ status:"anchor",
      text:"By the 5th to 7th centuries. A mosaic floor found in 1894 near the Damascus Gate carries an Armenian inscription in memory of “all the Armenians” whose names God knows (translations differ slightly in wording), and excavators have since published four more Armenian inscriptions from a monastery of those centuries in the same neighbourhood. Many more Armenians are said to have come as refugees after 1915; that is general knowledge here, not yet anchored.",
      anchors:[
        { orig:"“four Armenian inscriptions within a monastic complex founded in the fifth–sixth centuries CE”", trans:"On a mosaic floor, on tombstones and on a pottery bowl, in Jerusalem's Musrara neighbourhood; the authors connect them with the Birds Mosaic found there in 1894.", where:"“Sixth–Seventh-Century CE Armenian Inscriptions of a Monastic Community in Jerusalem”, ʿAtiqot 116 (2024), pp. 209–221, abstract", check:"the inscriptions' Armenian text is not quoted here yet", kind:"science" },
        { orig:"“From early times there has been a Bishop of the Armenian (Gregorian) Church in Jerusalem, where the Armenians have a community of some hundreds and enjoy the ownership or part-ownership of several of the Holy Places.”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 44: the British administration's view in 1922" }
      ] },
    names:{
      own:{ status:"consensus", text:"Hay (plural Hayer) in Armenian. An Armenian text from Jerusalem using it is still to quote." },
      others:[
        { n:"Armenians", orig:"Armenians", by:"English and other European usage", status:"anchor", see:"the anchors under “When did they come?”" },
        { n:"al-Arman", orig:"الأرمن", by:"Arabic", status:"consensus" }
      ] },
    where:{ status:"anchor", text:"Jerusalem above all: in the Byzantine centuries north of the city wall, and for many centuries now around the Cathedral of St James in the south-west of the Old City. Other communities (Jaffa, Haifa, Bethlehem among them) are still to anchor.",
      anchors:[
        { orig:"“Their Cathedral of S. James the Less, together with a vast Patriarchate, schools, chapels, and gardens, occupies most of the south-west corner of the old city.”", trans:"", where:"The Handbook of Palestine (1922), p. 44" }
      ] },
    population:[
      { y:1922, label:"1922", value:"“a community of some hundreds” in Jerusalem", status:"anchor", how:"An official handbook's round description, not a count. The census rows by church are still to enter.", source:"The Handbook of Palestine (1922), p. 44" },
      { y:2025, label:"Today", value:"Nothing gathered yet", status:"none", how:"", source:"" }
    ],
    ending:{ status:"general", text:"Still here. The community is small, and its numbers rose and fell sharply in the 20th century; the figures and the reasons are still to anchor.", anchors:[], views:[] }
  },
  events:[
    { y:550, label:"Armenian mosaics and a monastery in Jerusalem", kind:"arrive", map:"jerusalem", status:"anchor", text:"Inscriptions of the 5th to 7th centuries north of the Damascus Gate." },
    { y:1311, label:"A patriarch of Jerusalem", kind:"event", status:"thin", text:"The 1922 Handbook lists Armenian patriarchs in 1006 and 1311, and says the title dates “according to some authorities” from the 7th century. To check against Armenian sources." },
    { y:1915, label:"Refugees from the Ottoman massacres", kind:"arrive", status:"general", text:"General knowledge, not yet anchored: numbers, dates and where they settled are to be gathered." },
    { y:1921, label:"Patriarch Yeghishe Turian enthroned", kind:"event", status:"anchor", text:"After the throne “had been vacant for eleven years” (Handbook of Palestine, 1922, p. 44)." }
  ],
  places:[
    { label:"Today", y:2020, status:"general", note:"The Armenian Quarter of Jerusalem's Old City. The 6th-century mosaics lie a few hundred metres north, outside the Damascus Gate.",
      areas:[], towns:[["Jerusalem: Armenian Quarter",[35.229,31.775]]] }
  ],
  related:[{href:"../merged/#jerusalem", t:"Jerusalem on the map"}],
  todo:["The mosaic's Armenian inscription, in Armenian with a checked translation.","Anastas Vardapet's list of Armenian monasteries in Jerusalem (7th century?): what it is and how far it can be trusted.","The Armenian Quarter: when it took shape, from dated documents.","After 1915: refugees, numbers, places.","Census rows by church, 1922 and 1931.","1948 and 1967: what happened to the communities of Jaffa, Haifa and west Jerusalem.","Today's numbers, from the Patriarchate or the statistics office."] },

/* ======================================================================= */
{ id:"druze", name:"Druze", era:"Medieval → today", color:"#d08a2e",
  lede:"A religious community that grew out of Ismaili Islam in the early 11th century and soon closed itself to converts, so that it became a people as well as a faith. Its centres are the mountains of Lebanon and southern Syria; in this land, the Upper Galilee, the Carmel and the foot of Mount Hermon. They speak Arabic. Whether the Druze are counted among the Arabs or apart from them is answered differently by different Druze and by different states; this page gives them a line of their own and says so.",
  domain:[1000, 2030],
  presence:[[1017,0],[1050,0.3],[1300,0.4],[1600,0.55],[1800,0.75],[1900,0.9],[2026,1]],
  phases:[{from:1017, to:1600, label:"The faith spreads from Egypt to the mountains"},{from:1600, to:2030, label:"Galilee, Carmel, Hermon"}],
  ending:{type:"here", label:"Still here"},
  q:{
    came:{ status:"anchor",
      text:"The faith began in Cairo about 1017 and took root in the mountains to the north. When Druze first lived in the Galilee is still to anchor. On the Carmel, two writers who asked the villagers give two answers: the early 1600s, under the emir Fakhr al-Dīn, or the 1700s, from the country near Aleppo and Ḥamā. At the foot of Hermon, a traveller finds Majdal Shams a Druze village in 1810.",
      anchors:[
        { orig:"“…under his auspices the mountains of Galilee and Carmel became settled by Druses. It is, therefore, not much more than two hundred and fifty years since the Druses first came to Carmel”", trans:"", where:"L. Oliphant, Haifa, or Life in Modern Palestine (1887), p. 87, written in 1883; “his” is the emir Fakhr al-Dīn" },
        { orig:"Die Drusen sind erst im Laufe des 18. Jahrhunderts … hier eingewandert", trans:"“The Druze only came here in the course of the 18th century.”", where:"E. von Mülinen, Beiträge zur Kenntnis des Karmels (1908), p. 346; on p. 244 he dates Daliya's founding family, from near Ḥamā, to “about 130 years ago”" },
        { orig:"“In three quarters of an hour we reached the village of Medjel, inhabited by Druses, with four or five Christian families.”", trans:"", where:"J. L. Burckhardt, Travels in Syria and the Holy Land (1822), p. 45, on 16 October 1810" }
      ] },
    names:{
      own:{ status:"consensus", text:"al-Muwaḥḥidūn, “those who affirm God's unity”; also Banū Maʿrūf. These are the names given in the scholarly literature; a Druze text using them is still to quote." },
      others:[
        { n:"Druze", orig:"الدروز (al-Durūz)", by:"outsiders at first: scholars derive it from the name of an early preacher, al-Darazī, whom the faith itself rejected", status:"consensus" },
        { n:"Druses", orig:"Druses · Drusen", by:"European travellers of the 19th century", status:"anchor", see:"the anchors under “When did they come?”" }
      ] },
    where:{ status:"consensus", text:"In this land, three hill regions: the Upper Galilee, the Carmel (two villages since the 1840s, Daliyat al-Karmil and ʿIsfiya), and the northern Golan under Mount Hermon. Shown faint: the far larger Druze country outside the land, in Lebanon's mountains and in the Jebel Druze of southern Syria, to which Carmel Druze fled in the 1830s and 1840s." },
    population:[
      { y:1859, label:"1859", value:"Daliya: “300 souls”", status:"anchor", how:"One village only, as numbered by the British consul Rogers.", source:"Conder and Kitchener, Survey of Western Palestine, Memoirs I (1881), p. 281" },
      { y:1922, label:"1922", value:"Daliyat al-Karmil: 921 Druze of 993 people", status:"anchor", how:"One village's row in the British census.", source:"J. B. Barron, Census of 1922, Table XI, Sub-District of Haifa" },
      { y:1922.5, label:"1922, whole country", value:"7,034 Druze", status:"anchor", how:"The British administration's estimate for Palestine west of the Jordan: “The Druses, of whom 7,000 inhabit Palestine, principally Galilee and Phoenicia, are both a race and a religion.”", source:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), pp. 33, 57" },
      { y:1967, label:"1967", value:"About 6,000 Druze stayed on the Golan", status:"anchor", how:"As reported to the UN after the war, when most of the Golan's other inhabitants had left.", source:"UN Special Representative's report S/8158 (2 Oct. 1967); see 1967 on the main map" },
      { y:2025, label:"Today", value:"To be entered from the statistics office", status:"none", how:"", source:"Israel Central Bureau of Statistics (not yet entered)" }
    ],
    ending:{ status:"anchor", text:"Still here. The Druze villages of the Galilee and the Carmel were not emptied in 1948, and the Druze of the northern Golan stayed in 1967. Since 1956 Druze men in Israel are drafted into the army; in that year's argument Druze leaders spoke on both sides. On the Golan, the villages struck for five months in 1982 against Israeli law and identity cards.",
      anchors:[
        { orig:"“As a representative of the Druze religious council, I hereby join the request of my family members—Muadi—with respect to compulsory service”", trans:"", where:"Kamel Sliman Muadi, letter of 24 Dec. 1955 (IDF Archive 5-222/1957), as quoted in English by R. Zeedan, Societies 9(1):1 (2019), p. 9" },
        { orig:"“We hereby declare that the Druze Knesset members do not represent the Druze society”", trans:"", where:"Quftan Halabi of Daliyat al-Karmil, at the Knesset Public Petitions Committee, 5 March 1957 (IDF Archive 752-772/1970), as quoted in English by Zeedan (2019), p. 10" },
        { orig:"“Roadblocks were set up around the mountain communities of Majdal Shams, Mas'adeh, Ein Kinya, and Boukata and telephone lines were cut.”", trans:"", where:"Christian Science Monitor, 26 February 1982, Majdal Shams dateline" }
      ],
      views:[
        { who:"One way of seeing it: a line of their own (this page's default)", says:"A closed community for a thousand years, with its own faith, leadership and villages, and counted apart in the British tables used here.", status:"consensus" },
        { who:"Another way: Druze as Arabs", says:"Arabic is their language, and many Druze, in Syria, in Lebanon and on the Golan above all, describe themselves as Arabs. Their own words are still to quote.", status:"to quote" }
      ] }
  },
  events:[
    { y:1017, label:"The faith is proclaimed in Cairo", kind:"outside", status:"consensus", text:"Under the Fatimid caliph al-Ḥākim. Outside the land; the date is the one scholars give." },
    { y:1620, label:"Carmel settled under Fakhr al-Dīn (one account)", kind:"arrive", status:"anchor", text:"Oliphant, 1883: “not much more than two hundred and fifty years since the Druses first came to Carmel”." },
    { y:1775, label:"Daliya founded from near Ḥamā (the other account)", kind:"arrive", status:"anchor", text:"Mülinen, 1908: the family Dâr Ḥassûn settled “about 130 years ago”; the Druze came to the Carmel “in the course of the 18th century”." },
    { y:1810, label:"Majdal Shams a Druze village", kind:"event", map:"majdal-shams", status:"anchor", text:"Burckhardt passes “the village of Medjel, inhabited by Druses”." },
    { y:1838, label:"Most Druze villages of the Carmel emptied", kind:"removal", map:"daliyat", status:"anchor", text:"Between the 1830s and 1845. Told three ways: destroyed “in the time of Ibrahim Pacha” (the Survey, 1881); six villages abandoned under Egyptian rule, their people gone to the Jebel Druze (Oliphant); destroyed by Muslim villagers of the neighbourhood after the Egyptians left (Mülinen). None is a document of the time." },
    { y:1845, label:"Daliya's people flee to the Golan, and return", kind:"removal", map:"daliyat", status:"anchor", text:"After a Bedouin is found dead in the village lands, the whole village leaves for Majdal Shams and ʿAin Fît; the sheikh of eṭ-Ṭîre brings them back (Mülinen, p. 244, the only account)." },
    { y:1926, label:"Majdal Shams in the Syrian revolt", kind:"event", map:"majdal-shams", status:"anchor", text:"French troops attack the village in April 1926." },
    { y:1956, label:"Druze men drafted into Israel's army", kind:"event", map:"daliyat", status:"anchor", text:"Asked for by some Druze leaders, opposed by others; both are quoted under “How did they end?”." },
    { y:1967, label:"The Golan's Druze stay", kind:"event", map:"dep1967", status:"anchor", text:"Most of the Golan's inhabitants leave in the war; about 6,000 Druze remain in their villages." },
    { y:1982, label:"The Golan villages strike", kind:"event", map:"majdal-shams", status:"anchor", text:"Five months against Israeli law and identity cards; the army seals the villages." }
  ],
  places:[
    { label:"c. 1880", y:1880, status:"anchor", note:"The Carmel's two villages (the Survey, 1881: “The whole of Carmel is now wild and uncultivated, except round the two villages ʿEsfia and ed Dalieh”), the northern Golan, and the Upper Galilee villages, whose list for this date is still to anchor. Faint: Druze country outside the land.",
      areas:[[[34.97,32.62],[35.14,32.63],[35.17,32.79],[35.0,32.79]], [[35.18,32.9],[35.42,32.9],[35.45,33.05],[35.2,33.05]], [[35.67,33.15],[35.87,33.15],[35.87,33.35],[35.67,33.35]], [[35.5,33.45],[35.85,33.4],[35.9,33.95],[35.6,34.0]], [[36.45,32.45],[36.9,32.45],[36.95,32.95],[36.5,32.95]]], faintAreas:[3,4],
      towns:[["Daliyat al-Karmil",[35.045,32.693]],["Majdal Shams",[35.769,33.269]],["Jebel Druze",[36.7,32.7]]] },
    { label:"Today", y:2026, status:"general", note:"The same three districts: the two villages of the Carmel, the villages of Upper and western Galilee, and four villages on the northern Golan under Israeli control since 1967. In 1922 the British handbook counted 7,034 “Druses” in Palestine (p. 33). Most Druze live beyond the map's frame, in Syria and Lebanon. General knowledge; village-by-village figures are still to enter.",
      areas:[], towns:[["Daliyat al-Karmil",[35.045,32.693]],["ʿIsfiya",[35.065,32.72]],["Yarka",[35.21,32.953]],["Julis",[35.185,32.944]],["Beit Jann",[35.38,32.965]],["Pekiʿin",[35.33,32.975]],["Hurfeish",[35.35,33.017]],["Maghar",[35.41,32.89]],["Majdal Shams",[35.77,33.27]],["Buqʿata",[35.78,33.2]]] }
  ],
  related:[{href:"../merged/#daliyat", t:"Daliyat al-Karmil on the map"},{href:"../merged/#majdal-shams", t:"Majdal Shams on the map"},{href:"#arabs", t:"Arabs"}],
  todo:["A research brief on the Druze is out; its report will be applied here.","When Druze first lived in the Galilee: the earliest dated record.","A Druze text for the community's own names.","The Upper Galilee villages, by date, from the Ottoman and British lists.","Whole-country figures: 1922, 1931, today.","How states have counted the Druze (as Arabs or apart), and what Druze have said about it, each in their own words.","1948: the Druze villages' own accounts."] },

/* ======================================================================= */
{ id:"byzantine-christians", name:"Christians of Byzantine times", short:"Byzantine-era Christians", era:"c. 325 → 640", color:"#7a6aa0",
  lede:"In the three centuries before the Arab conquest most of the land's people became Christian. They were not newcomers: they were the townspeople and villagers already here, speaking Aramaic, Greek or both, joined by monks and pilgrims from across the empire. A visitor of the 380s describes the bishop of Jerusalem preaching in Greek while a priest beside him puts every word into Aramaic.",
  domain:[200, 900],
  presence:[[300,0.1],[380,0.6],[450,0.9],[614,0.9],[640,0.85],[750,0.6],[900,0.45]],
  phases:[{from:325, to:640, label:"The land's majority"}],
  ending:{ type:"merged", label:"They continue as the land's churches; many descendants became Muslim over later centuries" },
  q:{
    came:{ status:"consensus", text:"They did not come from elsewhere. Constantine's church building from the 320s made the land a place of pilgrimage; by the 5th century Christians were the majority, beside Jews in Galilee and Samaritans around Neapolis. Who converted, when and how fast is known only in outline, from church remains and from the writings of churchmen." },
    names:{
      own:{ status:"to quote", text:"Christians; by city and province, people of Palestine. A sentence in their own words, in Greek or in Christian Palestinian Aramaic, is still to quote." },
      others:[
        { n:"the people of that province", orig:"in ea prouincia pars populi", by:"Egeria, a pilgrim from the Latin West, c. 381–384", status:"anchor", see:"the anchor under “Where did they live?”" },
        { n:"Rūm; Naṣārā", orig:"", by:"Arabic writers after the conquest", status:"general" },
        { n:"Melkites", orig:"", by:"a later name for those who held with the emperor's church", status:"general" }
      ] },
    where:{ status:"anchor", text:"Everywhere: the cities of the coast, the hill country, the Negev towns, the lands east of the Jordan. Their languages are the best evidence of who they were.",
      anchors:[
        { orig:"Et quoniam in ea prouincia pars populi et grece et siriste nouit, pars etiam alia per se grece, aliqua etiam pars tantum siriste, itaque quoniam episcopus, licet siriste nouerit, tamen semper grece loquitur et nunquam siriste: itaque ergo stat semper presbyter, qui episcopo grece dicente siriste interpretatur, ut omnes audiant quae exponuntur.", trans:"“And since in that province part of the people know both Greek and Syriac, another part Greek only, and another part only Syriac, and since the bishop, though he knows Syriac, always speaks in Greek and never in Syriac, a priest always stands by who, while the bishop speaks in Greek, translates into Syriac, so that all may hear what is being explained.” By “Syriac” she means the local Aramaic.", where:"Egeria, Itinerarium 47.3, of Jerusalem at Easter, c. 381–384", check:"Latin from the text online (The Latin Library); translation ours; to compare with the critical edition" },
        { orig:"Sane quicumque hic latini sunt, id est qui nec siriste nec grece nouerunt, ne contristentur, et ipsis exponitur eis, quia sunt alii fratres et sorores grecolatini, qui latine exponunt eis.", trans:"“And any here who are Latins, that is, who know neither Syriac nor Greek, are not left downcast: it is explained to them too, for there are other brothers and sisters who know Greek and Latin and explain it to them in Latin.”", where:"Egeria, Itinerarium 47.4" }
      ] },
    population:[{ y:550, label:"6th century", value:"Nothing entered yet", status:"none", how:"Scholars' estimates of the land's whole population in the 6th century vary widely and rest on counts of sites; they are to be entered each with its author and method.", source:"" }],
    ending:{ status:"consensus", text:"There was no expulsion of the land's Christians at the Arab conquest. Some of the Greek-speaking élite left for Byzantine lands; the rest stayed, as the treaty texts on the main map describe. Over the following centuries the communities came to speak Arabic, and a growing share became Muslim, until Christians were a minority. How fast that happened is debated and poorly documented. The line continues as the Christians of the land's churches.", anchors:[], views:[] }
  },
  events:[
    { y:326, label:"Constantine's churches", kind:"event", map:"jerusalem", status:"consensus", text:"The Holy Sepulchre and the church at Bethlehem are begun." },
    { y:614, label:"The Persian conquest of Jerusalem", kind:"event", map:"dep614", status:"anchor", text:"Christians killed and taken captive; told on the main map." },
    { y:637, label:"The Arab conquest", kind:"event", map:"junds", status:"consensus", text:"The communities stay; their rulers change." }
  ],
  places:[
    { label:"c. 550", y:550, status:"consensus", note:"The whole settled land, shown as a wash. Jews in Galilee and the Golan and Samaritans in Samaria lived within it; see their lines.", areas:[[[34.25,31.25],[34.75,32.2],[35.0,33.0],[35.2,33.35],[35.75,33.3],[36.0,32.75],[36.0,31.9],[35.85,31.1],[35.6,30.4],[35.05,30.45],[34.55,30.75]]], towns:[["Jerusalem",[35.235,31.778]],["Bethlehem",[35.2,31.705]],["Caesarea",[34.892,32.5]],["Scythopolis",[35.5,32.5]],["Gaza",[34.46,31.5]],["Elusa",[34.655,31.097]],["Madaba",[35.8,31.717]]] }
  ],
  related:[{href:"#churches", t:"Christians of the land's churches"},{href:"#greeks", t:"Greeks"},{href:"#syriac", t:"Syriac Christians"},{href:"#jews", t:"Jews"},{href:"#samaritans", t:"Samaritans"},{href:"#ghassanids", t:"Ghassanid Arabs"}],
  todo:["Their own words: an inscription or text in Greek and one in Christian Palestinian Aramaic.","Cyril of Scythopolis on the monks of the Judean desert, and where they came from.","Population estimates, each with author and method.","Conversion and language change after 640: what can be shown and what is argued.","Compare Egeria's Latin with the critical edition."] },

/* ======================================================================= */
{ id:"ghassanids", name:"Ghassanid Arabs", short:"Ghassanids", era:"c. 500 → 636", color:"#a8804a",
  lede:"Christian Arab tribes allied with the Byzantine empire, led in the 6th century by the house of Jafna, of the tribe of Ghassān. From camps on the Golan and the Hauran their chiefs guarded the desert edge of the provinces of Arabia and Palestine. A first frame from one contemporary, Procopius of Caesarea.",
  domain:[400, 800],
  presence:[[490,0],[530,0.7],[580,0.7],[636,0.4],[700,0.05],[750,0]],
  phases:[{from:529, to:636, label:"Allies of Byzantium on the desert edge"}],
  ending:{ type:"merged", label:"After 636 some went north with the Byzantines, others stayed under the caliphs; still to anchor" },
  q:{
    came:{ status:"anchor", text:"Arabic tradition brings Ghassān north from Yemen; that is a later account and is not used here. What a contemporary records is the moment the emperor Justinian raised their chief al-Ḥārith son of Jabala (Arethas son of Gabalas) over the other allied tribes, about 529.",
      anchors:[
        { orig:"“For this reason the Emperor Justinian put in command of as many clans as possible Arethas, the son of Gabalas, who ruled over the Saracens of Arabia, and bestowed upon him the dignity of king, a thing which among the Romans had never before been done.”", trans:"", where:"Procopius, History of the Wars 1.17.47, written about 550; translation H. B. Dewing (Loeb, 1914)", check:"the Greek is not quoted here; “Arabia” is the Roman province, east of the Jordan" }
      ] },
    names:{
      own:{ status:"to quote", text:"Ghassān; their ruling house, the sons of Jafna. Greek and Arabic inscriptions set up by their chiefs survive (among them al-Ḥārith's and his son al-Mundhir's); none has been read from an edition yet." },
      others:[
        { n:"Saracens of Arabia; phylarchs", orig:"", by:"Procopius, a Greek writer of Caesarea, c. 550", status:"anchor", see:"the anchor under “When did they come?”" },
        { n:"Ghassanids", orig:"", by:"modern scholars", status:"general" }
      ] },
    where:{ status:"consensus", text:"The Golan and the Hauran, with a chief camp at al-Jābiya; their reach ran along the desert edge from the Euphrates to the Negev and Sinai, where other allied chiefs also served. Drawn where their own centre lay, not where they patrolled." },
    population:[{ y:550, label:"Any year", value:"No numbers", status:"none", how:"None found.", source:"" }],
    ending:{ status:"thin", text:"Ghassanids fought on the Byzantine side at the Yarmūk in 636. Arabic accounts written later tell of their last chief leaving for Byzantine lands and of others who stayed and joined the new order. Still to quote, each as what its writer believed.", anchors:[], views:[] }
  },
  events:[
    { y:529, label:"Justinian raises al-Ḥārith over the allied tribes", kind:"event", status:"anchor", text:"Procopius, Wars 1.17.47. The year is the usual scholarly dating." },
    { y:636, label:"The Yarmūk", kind:"event", map:"junds", status:"consensus", text:"The Byzantine defeat ends the alliance." }
  ],
  places:[
    { label:"c. 550", y:550, status:"consensus", note:"Their own centre, on the Golan and the Hauran. Approximate.", areas:[[[35.7,33.25],[36.1,33.35],[36.55,33.1],[36.65,32.65],[36.3,32.45],[35.85,32.6],[35.68,32.9]]], towns:[["al-Jābiya",[35.99,32.93]],["Bostra",[36.48,32.52]]] }
  ],
  related:[{href:"#arabs", t:"Arabs"},{href:"#arab-tribes", t:"Arab tribes of the conquest"},{href:"#nabataeans", t:"Nabataeans"}],
  todo:["Their own inscriptions, from editions.","Procopius' Greek.","Other allied tribes in Palestine itself (Third Palestine, the Negev, Sinai).","After 636: al-Balādhurī and others, as later accounts.","Scholars: I. Shahîd's volumes; G. Fisher."] },

/* ======================================================================= */
{ id:"persians", name:"Persians of the coast towns", short:"Persians", era:"600s → 900s", color:"#8f6f4a",
  lede:"Persians whom the caliph Muʿāwiya moved to the towns of the coast in the 7th century, to hold them against the Byzantine fleet. A geographer writing about 891 still finds them there: at Tripoli, Byblos, Sidon and Beirut, and inland at Baalbek. All of these lie at the northern edge of this atlas, in today's Lebanon; for the coast further south no source has been gathered yet.",
  domain:[500, 1200],
  presence:[[650,0],[680,0.5],[891,0.5],[1000,0.2],[1100,0]],
  phases:[{from:660, to:1000, label:"Garrison towns of the coast"}],
  ending:{ type:"unknown", label:"No ending recorded; they pass out of the sources" },
  q:{
    came:{ status:"anchor", text:"Moved by Muʿāwiya, governor of Syria from about 640 and caliph 661–680. The source is al-Yaʿqūbī, about 891: it shows what was said and seen in his day, two centuries after the move.",
      anchors:[
        { orig:"وأهل هذه الكور كلها قوم من الفرس نقلهم إليها معاوية بن أبي سفيان", trans:"“The people of all these districts are Persians, whom Muʿāwiya b. Abī Sufyān moved there.” The districts just listed are those of the coast under Damascus: ʿIrqa, Tripoli, Jubayl (Byblos), Sidon and Beirut.", where:"al-Yaʿqūbī (c. 891), Kitāb al-Buldān, Beirut ed. (Dār al-Kutub al-ʿIlmiyya, 1422 AH), pp. 163–164", check:"read in the digital text of the Beirut edition (OpenITI), not yet compared with de Goeje's edition" }
      ] },
    names:{
      own:{ status:"none", text:"Nothing of their own survives." },
      others:[
        { n:"al-Furs", orig:"الفرس", by:"the Arabic geographer al-Yaʿqūbī", status:"anchor", see:"the anchor under “When did they come?”" }
      ] },
    where:{ status:"anchor", text:"Tripoli, Byblos, Sidon, Beirut; and Baalbek in the Beqaa.",
      anchors:[
        { orig:"وبعلبك وأهلها قوم من الفرس وفي أطرافها قوم من اليمن", trans:"“And Baalbek, whose people are Persians, with people of Yemen in its outskirts.”", where:"al-Yaʿqūbī, Kitāb al-Buldān, Beirut ed., p. 163" }
      ] },
    population:[{ y:891, label:"Any year", value:"No numbers", status:"none", how:"The geographer gives none.", source:"" }],
    ending:{ status:"thin", text:"Nothing gathered. They are not named as a group in the later sources read so far.", anchors:[], views:[] }
  },
  events:[
    { y:670, label:"Muʿāwiya settles Persians on the coast", kind:"arrive", status:"anchor", text:"So al-Yaʿqūbī, about 891. The year is not given; drawn within Muʿāwiya's years." }
  ],
  places:[
    { label:"c. 891", y:891, status:"anchor", note:"The towns al-Yaʿqūbī names.", areas:[], towns:[["Tripoli",[35.84,34.44]],["Jubayl (Byblos)",[35.65,34.12]],["Beirut",[35.5,33.9]],["Sidon",[35.371,33.56]],["Baalbek",[36.21,34.006]]] }
  ],
  related:[{href:"#arab-tribes", t:"Arab tribes of the conquest"},{href:"../merged/#sidon", t:"Sidon on the map"},{href:"../merged/#beirut", t:"Beirut on the map"}],
  todo:["al-Balādhurī on the same settlement, read as a later account.","Persians further south: Akko, Tyre, Caesarea, Ramla, if any source names them.","The Sasanian occupation of 614–628 is a different matter and sits on the main map.","Compare with de Goeje's edition."] },

/* ======================================================================= */
{ id:"georgians", name:"Georgians", era:"Byzantine period → 1600s", color:"#9a4f5a",
  lede:"Monks and pilgrims from Georgia, in the Caucasus, who kept monasteries in and around Jerusalem for a thousand years. Their great house was the Monastery of the Cross, west of the Old City. By the 17th century, in debt, they had given it up to the Greek Orthodox patriarchate. A thin first frame from two lines of the British handbook of 1922.",
  domain:[300, 2030],
  presence:[[430,0],[550,0.3],[1100,0.5],[1300,0.6],[1500,0.4],[1700,0.03],[1750,0]],
  phases:[{from:450, to:1685, label:"Monasteries of Jerusalem"}],
  ending:{ type:"left", label:"Gave up their monasteries by the late 1600s" },
  q:{
    came:{ status:"thin", text:"Georgian monks are placed in the Judean desert and Jerusalem from the 5th century in the scholarly literature, with inscriptions in Georgian found at Bir el-Qutt near Bethlehem; none of that has been opened here yet. A Latin description of the Holy Land written shortly before 1187 lists the Georgians among the Christian peoples to be met there: they “honour St. George with solemn pomp”, are practised in arms, wear their hair and beards long, follow the Greeks in most things, and “have their own language” (the Tract on the Places and Conditions of the Holy Land, translated by G. A. Loud; the Latin is still to quote)." },
    names:{
      own:{ status:"general", text:"Kartvelebi, in Georgian. A text of their own from Jerusalem is still to quote." },
      others:[
        { n:"Georgians; Iberians", orig:"", by:"European writers; the Latin tract of before 1187 ties the name to St. George; “Iberians” in Greek sources", status:"general" },
        { n:"al-Kurj", orig:"", by:"Arabic writers", status:"general" }
      ] },
    where:{ status:"anchor", text:"The Monastery of the Cross, and rights in the Church of the Holy Sepulchre.",
      anchors:[
        { orig:"“One and a half miles west of the Jaffa Gate lies the ancient Orthodox Monastery of the Cross, for many centuries in the possession of the Georgians.”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 98" },
        { orig:"“Roman Catholics, Orthodox, Armenians, Jacobites, Copts and Abyssinians have their appointed chapels and rights within its walls (formerly also Georgians and Nestorians)”", trans:"", where:"The Handbook of Palestine (1922), p. 94, of the Church of the Holy Sepulchre" }
      ] },
    population:[{ y:1300, label:"Any year", value:"Nothing gathered yet", status:"none", how:"Pilgrims' accounts give counts of monks; still to enter.", source:"" }],
    ending:{ status:"general", text:"No expulsion. The community shrank, its houses fell into debt, and the Monastery of the Cross passed to the Greek Orthodox patriarchate in the 1600s. General knowledge, still to anchor.", anchors:[], views:[] }
  },
  events:[],
  places:[
    { label:"c. 1300", y:1300, status:"consensus", note:"The Monastery of the Cross, west of the Old City.", areas:[], towns:[["Monastery of the Cross",[35.208,31.772]],["Jerusalem",[35.235,31.778]]] }
  ],
  related:[{href:"../merged/#jerusalem", t:"Jerusalem on the map"},{href:"#armenians", t:"Armenians"}],
  todo:["The Georgian inscriptions of Bir el-Qutt and the Monastery of the Cross, from editions.","Mamluk-period documents on the Georgians' privileges in Jerusalem.","Pilgrims' counts of monks.","How and when each house passed to the Greek patriarchate."] },

/* ======================================================================= */
{ id:"turkmen", name:"Turkmen", era:"1000s → 1948", color:"#a07a5a",
  lede:"Turkic-speaking herding tribes. They first appear in the land with the Seljuk conquest of the 1070s; later sultans settled Turkmen on the plains, and in modern times a group of tribes known as the Turkmen Arabs lived on the edge of the Jezreel valley and the Carmel, Arabic-speaking by then. The British survey of the 1870s describes seven tribes of them, farming, paying tithes and already speaking Arabic.",
  domain:[1000, 2030],
  presence:[[1071,0],[1100,0.2],[1300,0.3],[1900,0.25],[1947,0.25],[1949,0.03],[2026,0.02]],
  phases:[{from:1071, to:1948, label:"Herders of the plains"}],
  ending:{ type:"unknown", label:"The villages of the Jezreel valley's edge were emptied in 1948; still to anchor" },
  q:{
    came:{ status:"thin", text:"With the Seljuk armies that took Jerusalem from the Fatimids in the 1070s; then as tribes settled by Mamluk and Ottoman rulers. The handbook of 1922 remembers the first: it speaks of the “savage Turkomans” who seized the country “towards the end of the eleventh century” (pp. 68–69, in its chapter on archaeology and art). The later settlements are still to anchor." },
    names:{
      own:{ status:"general", text:"Turkmān; in modern times ʿArab al-Turkmān, “the Turkmen Arabs”. Their own words are still to quote." },
      others:[
        { n:"Turkoman nomads", orig:"", by:"the British administration, 1922", status:"anchor",
          anchor:{ orig:"“The Moslem total includes not only Arabs and Syrians, but a number of Circassian, Magharbeh (North African) and Bosnian immigrants and a few Turkoman nomads.”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 33" } }
      ] },
    where:{ status:"anchor", text:"The British surveyors of the 1870s found them moving with the seasons between two plains: the Jezreel valley (Marj Ibn ʿĀmir) in summer and autumn, the Sharon in winter and spring, with their eastern camps by Lajjūn (Megiddo). In the Mandate years their villages stood there, around al-Manṣī and Abū Shūsha (general knowledge, still to anchor).",
      anchors:[
        { orig:"“The plain of Sharon and the lower slopes east of it are in winter and spring covered with flocks and herds of Turcomans, who in summer and autumn inhabit the Merj Ibn ʿAmir, or the plain of Esdraelon. They cultivate the soil and pay tithes or Ashr. They are divided into seven tribes”", trans:"", where:"C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs, vol. II (1882), p. 73 (Sheet VIII)", check:"from the scanned text; the tribe names and head-counts that follow are too damaged in the scan to copy and are to be read from the page" },
        { orig:"“The Turcomans are a distinct race … few of them now speak their native language, but only Arabic. Their eastern camps are on the edge of the hills near Lejjun and Kireh. In the spring of 1873 they were found in the plain of Sharon”", trans:"", where:"The Survey of Western Palestine, Memoirs, vol. II (1882), p. 74", check:"the surveyors' words and their way of speaking of “race”, of 1882" }
      ] },
    population:[{ y:1922, label:"1922", value:"“a few”", status:"anchor", how:"The handbook gives no number.", source:"The Handbook of Palestine (1922), p. 33" }],
    ending:{ status:"general", text:"The Turkmen villages by Megiddo were emptied in the fighting of April 1948, and most of their people became refugees in the Jenin area and in Jordan. This is general knowledge here and a bare frame: each side's account is still to gather before it becomes a removal stop.", anchors:[], views:[] }
  },
  events:[
    { y:1073, label:"The Seljuk conquest", kind:"arrive", status:"consensus", text:"Turkmen commanders take Jerusalem and most of the land from the Fatimids." },
    { y:1948, label:"The villages by Megiddo are emptied", kind:"removal", status:"general", text:"April 1948. A bare frame; accounts to gather." }
  ],
  places:[
    { label:"c. 1875", y:1875, status:"anchor", note:"The two plains the Survey of Western Palestine names: the Jezreel valley in summer and autumn, the Sharon as far as the Zerka river in winter and spring. Approximate washes.", areas:[[[35.08,32.58],[35.2,32.72],[35.38,32.66],[35.3,32.52],[35.17,32.5]],[[34.9,32.38],[34.93,32.55],[35.03,32.54],[35.03,32.38]]], towns:[["Lajjūn",[35.18,32.575]],["Khirbet Qīra",[35.11,32.645]]] },
    { label:"c. 1930", y:1930, status:"general", note:"Around al-Manṣī and Abū Shūsha, by Megiddo. General knowledge, still to anchor.", areas:[], towns:[["al-Manṣī",[35.165,32.6]],["Abū Shūsha",[35.14,32.615]],["Megiddo",[35.185,32.585]]] }
  ],
  related:[{href:"#arabs", t:"Arabs"},{href:"#bedouin", t:"Bedouin"},{href:"../merged/#megiddo", t:"Megiddo on the map"}],
  todo:["The Seljuk conquest from the Arabic chroniclers.","Mamluk and Ottoman settlement of Turkmen: registers and studies.","The seven tribes’ names and numbers, from the Survey’s page (vol. II, pp. 73–74) and the Mandate censuses.","April 1948 village by village, each side's words.","Turkmen of the Golan."] },

/* ======================================================================= */
{ id:"churches", name:"Christians of the land's churches", short:"Christians (churches)", era:"Late antiquity → today", color:"#6a6f9a",
  lede:"Most of the land's Christians are Arabic-speaking people of the country who belong to one of its old churches: Greek Orthodox, Greek Catholic (Melkite), Latin (Roman Catholic), Maronite, and smaller Protestant communities. A church is not a people: its members are, for the most part, also on the Arabs' line, and its clergy have often come from abroad. This line is here so that the churches can be found; Armenians, Syriac Christians, Copts, Ethiopians and Georgians have lines of their own.",
  domain:[300, 2030],
  presence:[[325,0.2],[450,0.9],[640,0.85],[1000,0.5],[1300,0.25],[1900,0.3],[1947,0.3],[2026,0.2]],
  phases:[{from:325, to:640, label:"The land's majority"},{from:640, to:2026, label:"Communities among a Muslim majority"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"consensus", text:"They did not come: the land's people became Christian, most of them between the 4th and 6th centuries, and many of their descendants later became Muslim. What changed over time was the churches. The Orthodox patriarchate of Jerusalem dates from 451; a Latin patriarchate came with the Crusaders in 1099, lapsed after 1291 and was restored in 1847; the Franciscans kept the Latin holy places in between; the Greek Catholic church dates from a division of the 1700s; Protestant missions from the 1800s.",
      anchors:[
        { orig:"“During the five and a half centuries in which the Patriarchate was in abeyance the Latin Holy Places in Palestine were in the charge of the Franciscan Order”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 42" }
      ] },
    names:{
      own:{ status:"general", text:"Each by its church: Rūm Orthodox, Rūm Catholic (Melkite), Lātīn, Mawārina (Maronites); together Masīḥiyyūn, Christians. Their own words are still to quote." },
      others:[
        { n:"the Christian total", orig:"", by:"the British administration, 1922, listing fourteen churches by name", status:"anchor",
          anchor:{ orig:"“The Christian total includes adherents of the Orthodox, Roman Catholic, Greek Uniate (Melchite), Anglican, Armenian (Gregorian), Armenian Uniate, Jacobite, Jacobite Uniate (Syrian), Coptic, Abyssinian, Abyssinian Uniate, Maronite, Chaldaean (Nestorian Uniate), Lutheran and other Churches.”", trans:"", where:"The Handbook of Palestine (1922), p. 33" } },
        { n:"Naṣārā", orig:"", by:"Arabic, the Qurʾan's word for Christians", status:"general" }
      ] },
    where:{ status:"general", text:"In 1922 and today alike: Jerusalem, Bethlehem with Beit Jala and Beit Sahour, Ramallah, Nazareth, Haifa, Jaffa, and villages of Galilee, among them Maronite villages near the Lebanese border. General knowledge, still to anchor with census rows." },
    population:[
      { y:1922, label:"1922", value:"84,559 Christians of all churches", status:"anchor", how:"The British count; the handbook does not divide it by church.", source:"The Handbook of Palestine (1922), p. 33" },
      { y:2026, label:"Today", value:"Nothing gathered yet", status:"none", how:"Figures for Israel, the West Bank and Gaza are still to enter, each with its source.", source:"" }
    ],
    ending:{ status:"general", text:"They are here, a smaller share of the population than a century ago. Christians were among those who fled or were driven out in 1948; the villages of Iqrit and Birʿim, emptied in 1948 and not allowed back, are on the main map. Emigration since is general knowledge, still to anchor.", anchors:[], views:[] }
  },
  events:[
    { y:451, label:"Jerusalem becomes a patriarchate", kind:"event", status:"consensus", text:"At the Council of Chalcedon." },
    { y:1099, label:"A Latin patriarch", kind:"event", status:"consensus", text:"With the Crusader kingdom; the Latin patriarchate lapses after 1291 and is restored in 1847." },
    { y:1948, label:"1948", kind:"event", map:"iqrit", status:"anchor", text:"Christians share in the flight and removals of 1948; Iqrit and Birʿim are told on the main map." }
  ],
  places:[
    { label:"c. 550", y:550, status:"consensus", note:"Late antiquity: Christians are the majority across the land, with Jews in Galilee and Samaritans around Neapolis. Only a few of the great church towns are marked. See also the Christians of Byzantine times.", areas:[], towns:[["Jerusalem",[35.235,31.778]],["Bethlehem",[35.2,31.705]],["Caesarea",[34.892,32.5]],["Scythopolis",[35.5,32.5]],["Gaza",[34.46,31.5]],["Shivta",[34.63,30.88]]] },
    { label:"Today", y:2026, status:"general", note:"General knowledge, still to anchor.", areas:[], towns:[["Jerusalem",[35.235,31.778]],["Bethlehem",[35.2,31.705]],["Ramallah",[35.2,31.9]],["Nazareth",[35.3,32.7]],["Haifa",[34.99,32.82]],["Jaffa",[34.755,32.055]],["Jish (Maronite)",[35.445,33.02]],["Miʿilya (Melkite)",[35.255,33.027]],["Gaza",[34.46,31.5]]] }
  ],
  related:[{href:"#arabs", t:"Arabs"},{href:"#armenians", t:"Armenians"},{href:"#syriac", t:"Syriac Christians"},{href:"#copts", t:"Copts"},{href:"#ethiopian-christians", t:"Ethiopian Christians"},{href:"#georgians", t:"Georgians"},{href:"#byzantine-christians", t:"Christians of Byzantine times"},{href:"#franks", t:"Franks (Latins)"},{href:"../merged/#iqrit", t:"Iqrit on the map"}],
  todo:["Each church as its own line, with its own account of itself: Greek Orthodox (and the long dispute between Greek clergy and Arab laity), Melkites, Latins, Maronites, Anglicans and Lutherans.","Census rows by church, 1922 and 1931, and today's figures.","Russian Orthodox, Templers apart, and other foreign communities.","Conversion to Islam over the centuries: what the sources can and cannot show.","Emigration since 1948, with sources."] },

/* ======================================================================= */
{ id:"franks", name:"Franks (Latins)", era:"1099 → 1291", color:"#8b3a3a", splits:[{id:"italians",y:1104}], splitNote:"The Venetians, Genoese and Pisans kept quarters of their own inside the Frankish ports, under their own judges.",
  lede:"Western Christians who came with the First Crusade and after it, and their children born here. They spoke French and Italian dialects, prayed in Latin, and ruled the Kingdom of Jerusalem. They were always a minority in it: most of the kingdom's people were local Muslims and Eastern Christians, with small Jewish and Samaritan communities. They lived mostly in the towns and castles, and left in two great departures, 1187 and 1291.",
  domain:[1050, 1350],
  presence:[[1099,0],[1110,0.5],[1150,0.85],[1186,1],[1188,0.25],[1195,0.45],[1240,0.55],[1265,0.4],[1290,0.3],[1291,0.02],[1300,0]],
  phases:[{from:1099, to:1187, label:"The kingdom, with Jerusalem"},{from:1187, to:1291, label:"The coast, from Akko"}],
  ending:{ type:"expelled", label:"Driven out with the fall of Akko, 1291" },
  q:{
    came:{ status:"consensus",
      text:"With the armies of the First Crusade, which took Jerusalem in 1099, and then by sea over the next two centuries: settlers, pilgrims who stayed, knights of the military orders, and merchants from the Italian cities. The anchors for the conquest itself are on the main map; a settler's own account of coming is still to quote." },
    names:{
      own:{ status:"anchor", text:"Latins, by their church, and Franks. A chaplain of the first king of Jerusalem, writing a generation after the conquest, says the newcomers were already becoming people of the land.",
        anchors:[
          { orig:"nam qui fuimus Occidentales, nunc facti sumus Orientales. qui fuit Romanus aut Francus, hac in terra factus est Galilaeus aut Palaestinus.", trans:"“For we who were Westerners have now become Easterners. He who was a Roman or a Frank has in this land become a Galilean or a Palestinian.”", where:"Fulcher of Chartres, Historia Hierosolymitana III.37.3, c. 1124. Hagenmeyer ed. (1913), p. 748" }
        ] },
      others:[
        { n:"al-Ifranj", orig:"الإفرنج", by:"Arabic writers, for all the western Christians whatever their country", status:"anchor",
          anchor:{ orig:"على بلاد الافرنج", trans:"“…through the lands of the Franks.”", where:"Ibn Jubayr, Travels (1184), Wright–de Goeje ed. (1907), pp. 287–288" } },
        { n:"Crusaders", orig:"", by:"later writers; not a name they used for the settled population", status:"consensus" }
      ] },
    where:{ status:"anchor", text:"In the towns, above all Jerusalem (until 1187), Akko and Tyre, and in castles and a number of planned villages. The countryside stayed largely Muslim and Eastern Christian: a Muslim traveller of 1184 describes Muslim farmers under Frankish lords between Tibnin and Akko. The area drawn is the kingdom they ruled about 1180, not an area they filled.",
      anchors:[
        { orig:"La seignorie de Baruth deit XXI. chevaliers.", trans:"“The lordship of Beirut owes 21 knights.”", where:"John of Ibelin, Livre des Assises, Beugnot ed. (1841), ch. 271, p. 426. One line of the list of lordships and the knights each owed" }
      ] },
    population:[
      { y:1187, label:"Jerusalem, 1187", value:"“more than a hundred thousand” in the city (ʿImād al-Dīn); “sixty thousand men … besides the women and children” (Ibn al-Athīr)", status:"ancient", how:"Figures of the conquerors' own writers for everyone in the besieged city, swollen with refugees. They are not a count of Franks.", source:"Quoted in full on the 1187 stop of the main map" },
      { y:1180, label:"The whole kingdom", value:"Nothing gathered yet", status:"none", how:"Modern estimates exist and are still to enter, each with its author.", source:"" }
    ],
    ending:{ status:"anchor", text:"Twice. In 1187, after Hattin, Saladin took Jerusalem and most of the kingdom; the Latin inhabitants left on paying a ransom, and those who could not pay were enslaved. A smaller kingdom lived on along the coast from Akko. Baybars took its towns one by one in the 1260s, and in 1291 Akko fell; the remaining towns were given up within weeks, and those who could sailed for Cyprus. Not everyone could: at Tyre the poor stayed behind.",
      anchors:[
        { orig:"وكانت قاعدة الصلح انهم قطعوا على انفسهم عن كل رجل عشرة دنانير وعن كل امراة خمسة دنانير صورية وعن كل صغير ذكر او انثى دينارا واحدا فمن احضر القطيعة سلم نفسه والا اخذ اسيرا", trans:"“The basis of the peace was that they bound themselves, for each man ten dinars, for each woman five Tyrian dinars, for each child, male or female, one dinar. Whoever brought the payment saved himself; otherwise he was taken captive.”", where:"Bahāʾ al-Dīn (Saladin's secretary), al-Nawādir, Recueil des historiens des croisades, Historiens orientaux III, p. 101.7–13" },
        { orig:"Et ensi fu prise & délivre la dite sité d'Acre le jour dou veredy, à .xviij. jours de may dou dit an", trans:"“And so the said city of Akko was taken and delivered up on Friday 18 May of that year.”", where:"Templar of Tyre, Gestes des Chiprois, p. 256" },
        { orig:"& les povres gens chaitis demourerent, homes & femes & anfans, que n'en avoyent vaissiau ou recullir", trans:"At Tyre: “and the poor wretched people stayed, men, women and children, who had no ship to take them”.", where:"Templar of Tyre, Gestes des Chiprois, §504, p. 254" }
      ],
      views:[] }
  },
  events:[
    { y:1099, label:"The First Crusade takes Jerusalem", kind:"arrive", map:"crusader", status:"consensus", text:"The Frankish settlement begins. What happened to the city's Muslims and Jews in 1099 is told on Jerusalem's own stops on the main map." },
    { y:1187, label:"Franks leave Jerusalem", kind:"removal", map:"dep1187", status:"anchor", text:"After Hattin, Saladin takes Jerusalem on terms: ransom and safe conduct to Tyre for those who can pay, slavery for those who cannot. The sources' numbers are on the main map." },
    { y:1229, label:"Jerusalem back by treaty", kind:"event", status:"consensus", text:"A treaty between Frederick II and the sultan al-Kāmil returns Jerusalem to the Franks; they lose it for good in 1244. Each side's account is on the main map." },
    { y:1265, label:"Baybars takes the coastal towns", kind:"removal", map:"dep1265", status:"anchor", text:"Caesarea, Arsuf and Haifa in 1265, Safed in 1266, Jaffa in 1268: town after town is taken and razed." },
    { y:1291, label:"Akko falls", kind:"removal", map:"dep1291", status:"anchor", text:"Akko is stormed in May 1291; Tyre, Sidon, Beirut and ʿAtlit are given up within weeks. The refugees go to Cyprus." }
  ],
  places:[
    { label:"c. 1180", y:1180, status:"consensus", note:"The Kingdom of Jerusalem at its widest, as drawn on the main map: the area Franks ruled. They lived in its towns and castles, a minority among Muslims and Eastern Christians. The edge is approximate.",
      areas:[[[34.28,31.42],[34.55,31.25],[35.1,31.2],[35.38,31],[35.42,30.3],[35.6,30.15],[35.78,30.4],[35.95,31],[35.9,31.6],[35.75,31.9],[35.62,32.05],[35.6,32.6],[35.7,32.8],[35.68,33],[35.65,33.25],[35.55,33.35],[35.75,33.55],[35.7,33.75],[35.62,34.08],[35.3,34.12],[35.1,33.3],[34.95,32.8],[34.75,32.05]]], faintAreas:[0],
      towns:[["Jerusalem",[35.235,31.777]],["Akko",[35.069,32.921]],["Tyre",[35.195,33.271]],["Jaffa",[34.755,32.055]],["Caesarea",[34.892,32.5]],["Kerak",[35.7,31.18]]] },
    { label:"c. 1280", y:1280, status:"consensus", note:"The last years: a strip of coast towns, with Akko as the capital.",
      areas:[], towns:[["Akko",[35.069,32.921]],["Tyre",[35.195,33.271]],["Sidon",[35.371,33.56]],["Beirut",[35.5,33.9]],["ʿAtlit",[34.935,32.705]],["Haifa",[34.99,32.82]]] }
  ],
  related:[{href:"../merged/#crusader", t:"The kingdom on the map"},{href:"../merged/#akko", t:"Akko on the map"},{href:"../merged/#belvoir", t:"Belvoir castle"},{href:"../merged/#atlit", t:"ʿAtlit"}],
  todo:["Modern estimates of how many Franks lived in the kingdom, each with its author.","Frankish villages in the countryside: the charters, and the scholars who argue for wider rural settlement against those who see the Franks as town-dwellers; each side in its own words.","A settler's own account of coming.","Franks who stayed after 1291, and what became of them.","The Italian merchant quarters (Genoa, Venice, Pisa) get a line of their own.","The Latin (Roman Catholic) church in the land after 1291 belongs with the Christian churches, not here."] },

/* ======================================================================= */
{ id:"italians", name:"Italian merchant quarters", short:"Italian merchants", era:"1100 → 1291", color:"#4f7f8a",
  lede:"Venetians, Genoese and Pisans. Their fleets helped the Crusaders take the coast towns, and in return each city was granted its own quarter in them: a street, a church, a bakehouse, a bath, its own weights and its own judges. The quarters of Akko and Tyre lasted until the kingdom fell in 1291.",
  domain:[1000, 1400],
  presence:[[1100,0],[1110,0.4],[1124,0.7],[1187,0.6],[1191,0.75],[1290,0.75],[1291,0]],
  phases:[{from:1104, to:1291, label:"Quarters in the ports"}],
  ending:{ type:"left", label:"Fled or were killed when Akko fell, 1291" },
  from:{ id:"franks", y:1104, within:true },
  q:{
    came:{ status:"anchor", text:"By treaty, port by port, as each was taken with the help of an Italian fleet. The fullest is the Venetians' treaty of 1123, made before the siege of Tyre and copied by William of Tyre into his history.",
      anchors:[
        { orig:"In omnibus scilicet supradicti regis, ejusque successorum sub dominio, atque omnium suorum baronum civitatibus, ipsi Venetici ecclesiam et integram rugam, unamque plateam sive balneum, nec non et furnum habeant, jure haereditario in perpetuum possidenda, ab omni exactione libera, sicut sunt regis propria.", trans:"“In every city under the rule of the said king and his successors, and of all his barons, the Venetians shall have a church and a whole street, and a square or a bath, and also an oven, to hold by hereditary right for ever, free of every exaction, as the king's own property is.”", where:"The treaty of 1123 (the “Pactum Warmundi”), in William of Tyre, Historia 12.25 (written c. 1170–1184)", check:"Latin from the older printed text online (The Latin Library); translation ours; to compare with Huygens' edition and with the copy in Tafel and Thomas" },
        { orig:"Denique duarum civitatum Tyri et Ascalonis tertiam partem, cum suis pertinentiis …", trans:"“Lastly, a third part of the two cities of Tyre and Ascalon, with what belongs to them …” The Venetians are promised a third of whichever city is taken; Tyre fell in 1124.", where:"the same treaty, William of Tyre 12.25" }
      ] },
    names:{
      own:{ status:"anchor", text:"By their cities. The treaty speaks of “the nation of the Venetians”.",
        anchors:[{ orig:"genti Veneticorum", trans:"“to the nation (gens) of the Venetians”", where:"the treaty of 1123, William of Tyre 12.25" }] },
      others:[
        { n:"Venetici, Januenses, Pisani", orig:"", by:"Latin writers of the kingdom", status:"general" },
        { n:"communes", orig:"", by:"modern historians", status:"general" }
      ] },
    where:{ status:"anchor", text:"Akko above all, where the Venetian, Genoese and Pisan quarters stood side by side by the harbour; Tyre, where the Venetians held a third of the city; smaller holdings in other ports.",
      anchors:[
        { orig:"Praeterea super cujus gentis burgenses in vico et domibus Veneticorum habitantes, eamdem justitiam et consuetudines quas rex super suos, Venetici habeant.", trans:"“Moreover, over the burgesses of whatever nation who live in the quarter and houses of the Venetians, the Venetians shall have the same justice and customs as the king has over his own.”", where:"the treaty of 1123, William of Tyre 12.25" }
      ] },
    population:[{ y:1250, label:"Any year", value:"Nothing gathered yet", status:"none", how:"The Venetian survey of their Tyre and Akko holdings by Marsilio Zorzi (1240s) lists houses and villages; still to read.", source:"" }],
    ending:{ status:"consensus", text:"The quarters ended with the kingdom. When the Mamluk sultan took Akko in May 1291 the Latin population fled by sea or was killed or enslaved, and Tyre was abandoned days later. The main map tells it with its sources. Before that, the cities fought each other in Akko's streets (the “War of Saint Sabas”, 1256–1258), after which the Genoese left Akko for Tyre: still to anchor.", anchors:[], views:[] }
  },
  events:[
    { y:1104, label:"Akko taken with a Genoese fleet", kind:"arrive", map:"akko", status:"consensus", text:"The Genoese receive their quarter." },
    { y:1123, label:"The Venetians' treaty", kind:"event", status:"anchor", text:"A street, a church, a bath and an oven in every city; a third of Tyre." },
    { y:1124, label:"Tyre falls; the Venetians take their third", kind:"arrive", map:"tyre", status:"consensus", text:"" },
    { y:1257, label:"War between the quarters in Akko", kind:"event", map:"akko", status:"consensus", text:"Venice and Pisa against Genoa; the Genoese leave for Tyre. To anchor." },
    { y:1291, label:"Akko falls", kind:"removal", map:"dep1291", status:"anchor", text:"The Latins flee by sea or are killed; told on the main map." }
  ],
  places:[
    { label:"c. 1250", y:1250, status:"consensus", note:"The two ports where the quarters were largest.", areas:[], towns:[["Akko (Acre)",[35.07,32.922]],["Tyre",[35.196,33.271]]] }
  ],
  related:[{href:"#franks", t:"Franks"},{href:"../merged/#akko", t:"Akko on the map"},{href:"../merged/#tyre", t:"Tyre on the map"}],
  todo:["The Genoese and Pisan grants, from the charters.","Marsilio Zorzi's survey (1240s).","The War of Saint Sabas, from the chroniclers on each side.","How many lived in the quarters, and how many were merchants passing through.","Compare the Latin with Huygens' edition."] },

/* ======================================================================= */
{ id:"kurds", name:"Kurds", era:"1187 → today", color:"#8a7a3f",
  lede:"Kurdish soldiers and their families came with Saladin, himself of a Kurdish family, and with the Ayyubid princes who followed him. Quarters named for the Kurds are known in Hebron, Gaza and other towns, and families in several towns still tell of Kurdish descent. They have long been Arabic-speaking and part of the Arab population. A thin first frame.",
  domain:[1100, 2030],
  presence:[[1187,0],[1200,0.45],[1300,0.35],[1550,0.12],[1900,0.06],[2026,0.05]],
  phases:[{from:1187, to:1260, label:"Ayyubid soldiers and settlers"},{from:1260, to:2026, label:"Families and quarters in the towns"}],
  ending:{ type:"merged", label:"Merged into the Arab population; the descent is remembered" },
  q:{
    came:{ status:"anchor", text:"With Saladin's conquest of 1187 and under his dynasty, which ruled until 1260. Later arrivals under the Mamluks and Ottomans are reported and still to anchor.",
      anchors:[
        { orig:"“Saladin, who was the grandson of a Kurd named Shadi ibn Merwan and nephew of Nur al-Din's general Shirkuh, soon made himself master of Egypt”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 17", check:"a modern summary, used for the dynasty's Kurdish origin only; the medieval Arabic writers are still to quote" }
      ] },
    names:{
      own:{ status:"none", text:"Nothing of their own gathered yet." },
      others:[
        { n:"al-Akrād", orig:"الأكراد", by:"Arabic; the name of the quarters, Ḥārat al-Akrād", status:"general" }
      ] },
    where:{ status:"thin", text:"Quarters called “of the Kurds” are reported in Hebron and Gaza, and Kurdish families in Jerusalem, Safed and Nablus. B. Lewis and A. Cohen, studying the Ottoman tax registers of the 1500s, are reported to have found the quarter names still in use but no sign that the quarters were still Kurdish (Population and Revenue in the Towns of Palestine in the Sixteenth Century, 1978, pp. 34–36). Their pages have not been read here; the report is second-hand." },
    population:[
      { y:1922, label:"1922", value:"10 Kurdish speakers reported", status:"thin", how:"From the British census of 1922, by language. Reported second-hand; the census table is still to check.", source:"" }
    ],
    ending:{ status:"general", text:"No expulsion and no date: soldiers' families became townspeople, and within some generations Arabic-speaking townspeople like their neighbours. What remains is family memory and the names of quarters.", anchors:[], views:[] }
  },
  events:[
    { y:1187, label:"Saladin's conquest", kind:"arrive", map:"jerusalem", status:"consensus", text:"Kurdish commanders and troops are a large part of his army." }
  ],
  places:[
    { label:"c. 1250", y:1250, status:"thin", note:"Towns where Kurdish quarters or families are reported. Second-hand, still to anchor.", areas:[], towns:[["Hebron",[35.1,31.53]],["Gaza",[34.46,31.5]],["Jerusalem",[35.235,31.778]],["Safed",[35.496,32.966]],["Nablus",[35.26,32.22]]] }
  ],
  related:[{href:"#arabs", t:"Arabs"},{href:"#mamluks", t:"Mamluks"},{href:"../merged/#hebron", t:"Hebron on the map"}],
  todo:["Mujīr al-Dīn (1495) on the quarters of Jerusalem and Hebron, from his Arabic.","Lewis and Cohen 1978, pp. 34–36, read at source.","The 1922 census language table.","Families' own accounts of their descent.","Kurdish Jews are a different matter and belong with the Jewish communities."] },

/* ======================================================================= */
{ id:"mamluks", name:"Mamluks", era:"1260 → 1516", color:"#2f6b4f",
  lede:"A ruling class of soldiers bought as boys in the lands north of the Black Sea and the Caucasus, raised as Muslims and freed into the army: Turkic at first, later mostly Circassian. From Cairo they ruled Egypt and, from 1260, this land. Here they were governors, garrisons and builders in a handful of towns, never a settled population of the countryside. Whether they count as a people of the land at all is an open question; they are given a line so that the question can be seen.",
  domain:[1200, 1600],
  presence:[[1260,0],[1270,0.4],[1300,0.6],[1500,0.6],[1516,0.5],[1530,0.05],[1550,0]],
  phases:[{from:1260, to:1291, label:"Against Mongols and Franks"},{from:1291, to:1516, label:"Governors and garrisons"}],
  ending:{ type:"unknown", label:"Their rule ended with the Ottoman conquest, 1516; what became of those living here is still to gather" },
  q:{
    came:{ status:"anchor",
      text:"As an army. The Mamluks took power in Egypt in 1250, and in 1260 defeated a Mongol army at ʿAyn Jālūt in the Jezreel valley; from then the land was theirs. Their governors sat at Safed, Gaza, Jerusalem and al-Karak.",
      anchors:[
        { orig:"في هذه السنة كانت هزيمة التتر في يوم الجمعة الخامس والعشرين من شهر رمضان على عين جالوت … فانهزمت التتر هزيمة قبيحة واخذتهم سيوف المسلمين وقتل مقدمهم كتبغا", trans:"“In this year was the defeat of the Tatars, on Friday 25 Ramaḍān [3 September 1260], at ʿAyn Jālūt … The Tatars were shamefully routed, the swords of the Muslims took them, and their commander Kitbugha was killed.”", where:"Abū l-Fidāʾ, al-Mukhtaṣar, Recueil des historiens des croisades, Historiens orientaux I (1872), p. 143.11–17" }
      ] },
    names:{
      own:{ status:"consensus", text:"Mamlūk means “owned”: a slave soldier. The state's own name for itself in its documents is still to quote." },
      others:[
        { n:"the Turkish Mamluk kings", orig:"ملوك الترك المماليك", by:"the Egyptian historian al-Maqrīzī, 15th century, writing under them", status:"anchor", see:"al-Maqrīzī, al-Sulūk I, p. 459, as quoted on the main map" },
        { n:"Circassian (Burjī) Mamluks", orig:"", by:"modern historians, for the sultans from 1382", status:"consensus" }
      ] },
    where:{ status:"anchor", text:"In the seats of their provinces. A handbook written for the sultan's clerks about 1412 lists the provinces (niyābāt) one by one. The towns marked are those seats, not places where Mamluks were many.",
      anchors:[
        { orig:"فأما النيابتان: فالأولى - (نيابة غزة) أو تقدمة العسكر بها", trans:"“As for the two niyābas [of the western district of Damascus]: the first is the niyāba of Gaza, or the command of the army there.”", where:"al-Qalqashandī, Ṣubḥ al-aʿshā IV (Cairo 1914), p. 198" }
      ] },
    population:[
      { y:1350, label:"Any year", value:"Nothing gathered yet", status:"none", how:"Garrison sizes for Safed, Gaza and Jerusalem are given in Mamluk sources and are still to enter.", source:"" }
    ],
    ending:{ status:"consensus", text:"The Ottomans defeated the Mamluk army in 1516 and took the land. No source gathered so far describes Mamluks being driven from it; whether those stationed here left, were absorbed into Ottoman service, or stayed as families of the towns is still to gather. Circassians who live in the land today came in the 1870s and are a separate line.", anchors:[], views:[] }
  },
  events:[
    { y:1260, label:"ʿAyn Jālūt", kind:"arrive", map:"mam1260", status:"anchor", text:"The Mamluks defeat the Mongols in the Jezreel valley, 3 September 1260 (Abū l-Fidāʾ)." },
    { y:1291, label:"They take Akko and raze the coast", kind:"event", map:"dep1291", status:"anchor", text:"The end of the Frankish towns. The coast is left thinly settled for centuries." },
    { y:1516, label:"The Ottoman conquest", kind:"event", map:"ott1516", status:"consensus", text:"Mamluk rule here ends." }
  ],
  places:[
    { label:"c. 1350", y:1350, status:"consensus", note:"The seats of the Mamluk provinces. These are where governors and garrisons sat.",
      areas:[], towns:[["Safed",[35.496,32.966]],["Gaza",[34.46,31.5]],["Jerusalem",[35.235,31.777]],["al-Karak",[35.7,31.18]],["Ramla",[34.87,31.93]]] }
  ],
  related:[{href:"../merged/#mam1350", t:"The Mamluk provinces on the map"},{href:"#circassians", t:"Circassians (from the 1870s)"}],
  todo:["Is a ruling military class a people of the land? The question stays open on this card.","Garrison sizes, from Mamluk sources.","What became of Mamluks living here after 1516.","The state's own name in its documents.","Their buildings in Jerusalem, Safed and Gaza as evidence of where they lived."] },

/* ======================================================================= */
{ id:"syriac", name:"Syriac Christians", era:"Late antiquity → today", color:"#a0623a",
  lede:"Christians whose church prays in Syriac, a form of Aramaic, and whose centre lies in Syria and Mesopotamia. In this land they have been a small community, chiefly in Jerusalem around the convent of St Mark, and in Bethlehem. This card is a first frame resting on the British handbook of 1922; older sources are still to gather.",
  domain:[400, 2030],
  presence:[[590,0],[600,0.15],[1140,0.3],[1900,0.3],[1925,0.45],[2026,0.4]],
  phases:[{from:590, to:2026, label:"Jerusalem and Bethlehem"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"anchor", text:"The 1922 handbook dates a bishop of theirs in Jerusalem to the end of the sixth century, with an unbroken line from 1140. Many families of today's community came as refugees from south-eastern Turkey during and after the First World War; that is general knowledge here and still to anchor.",
      anchors:[
        { orig:"“We first hear of a Jacobite Bishop of Jerusalem at the end of the sixth century (Severus), and from 1140 onwards the succession is regularly maintained.”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 44", check:"a modern handbook's summary; the sixth-century source itself is still to find" }
      ] },
    names:{
      own:{ status:"general", text:"Suryoye, “Syrians” in their own Syriac; in English today the Syriac Orthodox. A text of their own from Jerusalem is still to quote." },
      others:[
        { n:"Jacobites", orig:"", by:"other churches and the British administration; a name the church itself does not use", status:"anchor",
          anchor:{ orig:"“The Jacobites take their name from Jacob Baradai, who built up a Monophysite Church in Syria in the sixth century.”", trans:"", where:"The Handbook of Palestine (1922), p. 44" } }
      ] },
    where:{ status:"anchor", text:"Jerusalem, at the convent of St Mark. Bethlehem is general knowledge, still to anchor.",
      anchors:[
        { orig:"“…his residence is the convent built around the traditional house of S. Mark in Jerusalem.”", trans:"", where:"The Handbook of Palestine (1922), pp. 44–45" }
      ] },
    population:[
      { y:1922, label:"1922", value:"Nothing gathered yet", status:"none", how:"The handbook counts all Christians together (84,559). The 1922 census gives each church its own row; still to enter.", source:"" }
    ],
    ending:{ status:"general", text:"They are here.", anchors:[], views:[] }
  },
  events:[
    { y:1140, label:"An unbroken line of bishops begins", kind:"event", map:"jerusalem", status:"anchor", text:"So the 1922 handbook, p. 44." }
  ],
  places:[
    { label:"1922", y:1922, status:"anchor", note:"Jerusalem from the 1922 handbook; Bethlehem is general knowledge.", areas:[], towns:[["Jerusalem",[35.235,31.777]],["Bethlehem",[35.2,31.705]]] }
  ],
  related:[{href:"../merged/#jerusalem", t:"Jerusalem on the map"},{href:"#armenians", t:"Armenians"}],
  todo:["The sixth-century and twelfth-century sources behind the handbook's dates.","The refugees of 1915 and after: numbers, where from, where they settled.","Census rows 1922 and 1931, and numbers today.","Aramaic-speaking Christians of the land in Byzantine times are a different question, kept with the Christians of Byzantine times."] },

/* ======================================================================= */
{ id:"copts", name:"Copts", era:"Medieval → today", color:"#b39a3c",
  lede:"Egyptian Christians. In this land a small community of clergy, pilgrims and families, centred on a convent beside the Church of the Holy Sepulchre in Jerusalem, with another at Jaffa. A first frame from the British handbook of 1922.",
  domain:[1100, 2030],
  presence:[[1240,0],[1260,0.2],[1922,0.3],[2026,0.3]],
  phases:[{from:1240, to:2026, label:"Jerusalem and Jaffa"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"anchor", text:"The 1922 handbook dates the first Coptic archbishop of Jerusalem to the middle of the 1200s. Copts came to Jerusalem as pilgrims long before; that earlier presence is still to gather.",
      anchors:[
        { orig:"“The first Coptic Metropolitan of Jerusalem was appointed in the middle of the thirteenth century, since when there has been a regular succession…”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 45", check:"a modern handbook's summary; the medieval source is still to find" }
      ] },
    names:{
      own:{ status:"general", text:"Copts; the word comes, through Arabic Qibṭ, from the Greek for “Egyptian”. A text of their own is still to quote." },
      others:[] },
    where:{ status:"anchor", text:"Jerusalem and Jaffa.",
      anchors:[
        { orig:"“The episcopal residence adjoins the eastern end of the Church of the Holy Sepulchre, and there is a large Coptic Convent at Jaffa, principally intended for the accommodation of Coptic pilgrims from Egypt.”", trans:"", where:"The Handbook of Palestine (1922), p. 45" }
      ] },
    population:[
      { y:1922, label:"1922", value:"Nothing gathered yet", status:"none", how:"Census rows by church are still to enter.", source:"" }
    ],
    ending:{ status:"general", text:"They are here.", anchors:[], views:[] }
  },
  events:[
    { y:1250, label:"First Coptic archbishop of Jerusalem", kind:"arrive", map:"jerusalem", status:"anchor", text:"“In the middle of the thirteenth century”, says the 1922 handbook, p. 45." }
  ],
  places:[
    { label:"1922", y:1922, status:"anchor", note:"From the 1922 handbook.", areas:[], towns:[["Jerusalem",[35.235,31.777]],["Jaffa",[34.755,32.055]]] }
  ],
  related:[{href:"../merged/#jerusalem", t:"Jerusalem on the map"},{href:"../merged/#jaffa", t:"Jaffa on the map"}],
  todo:["Copts in Jerusalem before the 1200s.","Egyptian settlers of the 1800s are a different group, with a line of their own on this page.","Numbers, 1922 to today.","Deir al-Sultan: the Coptic and Ethiopian churches each claim the monastery on the roof of the Holy Sepulchre; each side in its own words."] },

/* ======================================================================= */
{ id:"ethiopian-christians", name:"Ethiopian Christians", era:"Medieval → today", color:"#7a8a3a",
  lede:"Monks, nuns and pilgrims of the Ethiopian Orthodox church, in Jerusalem for many centuries, with convents in and around the Old City and on the roof of the Church of the Holy Sepulchre. They are a different community from the Ethiopian Jews, who have a line of their own on this page. A first frame from the British handbook of 1922.",
  domain:[1100, 2030],
  presence:[[1200,0],[1300,0.15],[1880,0.2],[1922,0.3],[2026,0.35]],
  phases:[{from:1200, to:2026, label:"Jerusalem"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"thin", text:"When Ethiopian monks first settled in Jerusalem is still to gather from medieval sources; the band's beginning is drawn faint for that reason. The 1922 handbook finds them established, with several convents." },
    names:{
      own:{ status:"general", text:"Their own name in Geʿez or Amharic is still to quote." },
      others:[
        { n:"Abyssinians", orig:"", by:"the British administration, 1922, and Europeans generally before the mid-1900s", status:"anchor", see:"the anchor under “Where did they live?”" },
        { n:"Ḥabash", orig:"", by:"Arabic speakers", status:"general" }
      ] },
    where:{ status:"anchor", text:"Jerusalem.",
      anchors:[
        { orig:"“The Abyssinians, in common with the other Christian episcopal churches, are represented in Jerusalem, where they have several convents, including one situated on the roof of S. Helena's Chapel in the Holy Sepulchre.”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 45" }
      ] },
    population:[
      { y:1922, label:"1922", value:"Nothing gathered yet", status:"none", how:"Census rows by church are still to enter.", source:"" }
    ],
    ending:{ status:"general", text:"They are here.", anchors:[], views:[] }
  },
  events:[],
  places:[
    { label:"1922", y:1922, status:"anchor", note:"From the 1922 handbook.", areas:[], towns:[["Jerusalem",[35.235,31.777]]] }
  ],
  related:[{href:"../merged/#jerusalem", t:"Jerusalem on the map"},{href:"#copts", t:"Copts"}],
  todo:["The first Ethiopian monks in Jerusalem, from medieval pilgrims' accounts.","Deir al-Sultan: the Ethiopian and Coptic churches each claim it; each side in its own words.","The Ethiopian church and compound outside the walls (late 1800s).","Numbers, 1922 to today."] },

/* ======================================================================= */
{ id:"bedouin", name:"Bedouin", era:"Antiquity → today", color:"#b08a4f",
  lede:"Arabic-speaking herders of the desert and its edge, organised by tribe: in the Negev, the Judean desert, the Jordan valley and Galilee. The line between Bedouin and villager has always been crossed in both directions, and Bedouin are part of the Arab people of the land as well as a people in their own right. Each tribe has its own history; this card is a first frame for all of them together, firmest for the Negev in the twentieth century.",
  domain:[600, 2030],
  presence:[[640,0.3],[1500,0.4],[1800,0.6],[1947,0.8],[1949,0.35],[1960,0.35],[2026,0.75]],
  phases:[{from:640, to:1917, label:"Tribes of the desert edge"},{from:1917, to:1948, label:"Under the Mandate"},{from:1948, to:2026, label:"Removals, the closed zone, towns"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"thin", text:"There is no single arrival. Herding peoples have lived on the desert edge since antiquity, and Arab tribes are recorded here before Islam (see the Arabs' line). The tribes living in the Negev and Galilee in modern times mostly trace their own coming to the last few centuries, from Arabia, Sinai and Transjordan; those accounts, tribe by tribe, are still to gather. The band before 1800 is drawn as a guess." },
    names:{
      own:{ status:"general", text:"Badū, “people of the desert”, and above all the name of the tribe: Tarābīn, Tiyāha, ʿAzāzma, Jahālīn, Taʿāmira and many more. A tribe's own account of its name is still to quote." },
      others:[
        { n:"Beduin, bedawi", orig:"", by:"the British administration, 1922, set against ḥaḍarī, the settled", status:"anchor",
          anchor:{ orig:"“The Arab population falls naturally into two categories, the nomads (bedawi), and the settled Arabs (hadari).”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 34" } }
      ] },
    where:{ status:"anchor", text:"In 1922, the Beersheba district above all, and the Judean desert down to ʿEin Gedi. The handbook already describes people moving between herding and farming. After 1948 the Negev Bedouin who remained were held in a closed zone north-east of Beersheba (the siyāj); since the late 1960s the state has built towns there, of which Rahat is the largest, while many live in villages the state does not recognise. Galilee tribes, most of them settled today, are still to enter.",
      anchors:[
        { orig:"“…in the District of Beersheba, which is inhabited almost entirely by Beduin tribes, there is, besides a Civil Magistrate, a Court composed of the leading Sheikhs, which deals with minor offences and tribal disputes”", trans:"", where:"The Handbook of Palestine (1922), pp. 139–140" },
        { orig:"“On the border between ‘the desert and the sown’ the people tend to change their mode of life; the nomads become partly or wholly sedentary, the sedentary become semi-nomadic.”", trans:"", where:"The Handbook of Palestine (1922), p. 34" }
      ] },
    population:[
      { y:1950, label:"Negev, 1950", value:"12,500 admitted and registered since the armistice (Israel's figure)", status:"anchor", how:"Stated by Israel's representative at the UN Security Council.", source:"Abba Eban, S/PV.522, 13 November 1950, p. 6" },
      { y:1947, label:"Negev before 1948", value:"Nothing gathered yet", status:"none", how:"Figures differ widely by source and are still to enter, each with its author.", source:"" },
      { y:2026, label:"Today", value:"Nothing gathered yet", status:"none", how:"Official statistics for the Negev and the north are still to enter.", source:"" }
    ],
    ending:{ status:"anchor", text:"They are here, but many were removed. In and after the 1948 war most of the Negev Bedouin left or were driven out; in 1950 the army drove ʿAzāzma across the border into Sinai; in 1951 three tribes north of Beersheba were moved east into the closed zone. Each is told differently by Israel, by the Bedouin and by the UN, and each side's words are on the main map and on Rahat's stops.",
      anchors:[
        { orig:"On 2 September 1950, Israeli military rounded up some four thousand Bedouins who have been living in the Negeb in and around the demilitarized zone of El Auja and drove them out of Israeli-controlled territory across the Egyptian international boundary into Egyptian territory.", trans:"", where:"Report of the UNTSO Chief of Staff, Gen. William Riley, UN document S/1797, 18 September 1950, p. 2" },
        { orig:"The Bedouin tribesmen to whom our military authorities refused permission to remain in the territory of Israel were properly and legitimately excluded under article V, sub-paragraph 4 of the Egyptian-Israeli General Armistice Agreement.", trans:"", where:"Abba Eban for Israel, UN Security Council, S/PV.517, 30 October 1950, pp. 2–3" },
        { orig:"ראשי השבטים המועברים חתמו ביום 17 באוקטובר 1951 במשרד המושל הצבאי בנגב על הצהרה שהם מוכנים לעבור מרצונם הטוב תמורת תשלום מיוחד.", trans:"“The heads of the transferred tribes signed, on 17 October 1951, at the office of the Military Governor in the Negev, a declaration that they are prepared to move of their own free will in return for a special payment.”", where:"Defence Minister D. Ben-Gurion, Divrei HaKnesset, 6 February 1952, p. 1223" },
        { orig:"במכתבם טוענים הנ\"ל, כי העברה זו היתה בניגוד לרצונם … כי נושלו מאדמותיהם שעיבדו במשך שנים רבות", trans:"“In their letter the above-named claim that this transfer was against their will … that they were dispossessed of lands which they had worked for many years.”", where:"The letter of the sheikhs of al-ʿUqbi, al-Talalqa and al-Afinish, 18 November 1951, as summarised in the Knesset by MK Emile Habibi, Divrei HaKnesset, 6 February 1952, pp. 1222–1223", check:"not the sheikhs' own words; their Arabic letter has not been seen" }
      ],
      views:[] }
  },
  events:[
    { y:1948, label:"The Negev in the 1948 war", kind:"removal", map:"rahat", status:"anchor", text:"Most of the Negev Bedouin leave or are driven out. The accounts gathered so far are on Rahat's 1948 stop." },
    { y:1950, label:"ʿAzāzma driven into Sinai", kind:"removal", map:"dep1950", status:"anchor", text:"August to September 1950. About 200 families (Israel), some 4,000 (UN), 4,071 (Egypt), 6,000 to 7,000 (armistice commission, 1951)." },
    { y:1951, label:"Three tribes moved into the closed zone", kind:"removal", map:"rahat", status:"anchor", text:"2 November 1951. Of their own free will for payment, says the Defence Minister; against their will, say the sheikhs." },
    { y:1972, label:"Rahat founded", kind:"event", map:"rahat", status:"general", text:"The largest of the towns built by the state for the Negev Bedouin." }
  ],
  places:[
    { label:"1922", y:1922, status:"anchor", note:"The Beersheba district, “inhabited almost entirely by Beduin tribes” (Handbook of Palestine, 1922), and the Judean desert, where the handbook names the Taʿāmira and the Rashāʾida of ʿEin Gedi. Approximate areas; tribes of Galilee and the Jordan valley are not drawn yet.",
      areas:[[[34.3,31.3],[34.6,31.38],[34.95,31.38],[35.2,31.25],[35.38,31.05],[35.3,30.7],[35.15,30.3],[34.95,29.75],[34.75,30.1],[34.5,30.6],[34.3,31.0]],[[35.28,31.72],[35.42,31.7],[35.48,31.5],[35.42,31.3],[35.3,31.3],[35.24,31.5]]],
      towns:[["Beersheba",[34.79,31.25]],["ʿEin Gedi",[35.39,31.46]]] },
    { label:"After 1951", y:1955, status:"consensus", note:"The closed zone (siyāj) north-east of Beersheba, where the Negev Bedouin who remained were held under military rule. Its outline here is a rough sketch, still to trace from a map.",
      areas:[[[34.78,31.42],[35.05,31.38],[35.2,31.25],[35.15,31.1],[34.95,31.05],[34.8,31.18]]], faintAreas:[0],
      towns:[["Beersheba",[34.79,31.25]],["Rahat",[34.754,31.393]],["Arad",[35.21,31.26]]] }
  ],
  related:[{href:"../merged/#rahat", t:"Rahat on the map"},{href:"../merged/#dep1950", t:"The ʿAzāzma, 1950, on the map"},{href:"#arabs", t:"Arabs"},{href:"#ghawarna", t:"Ghawarna"}],
  todo:["Each tribe and confederation in its own right, with its own account of where it came from.","Bedouin of Galilee and of the Jordan valley.","The Jahālīn and other tribes of the Judean desert after 1948 and 1967.","Numbers before 1948 and today, each with its source.","The siyāj traced from a map.","The unrecognised villages and the land-claims dispute: the state's words and the residents' words.","Bedouin before the modern period, from Mamluk and Ottoman sources."] },

/* ======================================================================= */
{ id:"maghrebis", name:"Maghrebis", era:"Medieval → 1967", color:"#b07a3a", splits:[{id:"algerians",y:1855}], splitNote:"The Algerians settled in Galilee in the 19th century are part of the Maghrebis and have a line of their own.",
  lede:"Muslims from North Africa (the Maghrib). In Jerusalem they lived for centuries in a quarter of their own beside the Western Wall, endowed for them by a pious foundation, the waqf of Abu Madyan; others came as soldiers of the Ottoman pashas in the 18th century, and others again after France took Algeria. In 1922 the British counted them among the country's Muslims and noted them separately in Jerusalem and in Galilee. This is a first frame.",
  domain:[1100, 2030],
  presence:[[1190,0],[1320,0.4],[1700,0.5],[1860,0.65],[1922,0.6],[1967,0.4],[1968,0.12],[2026,0.08]],
  phases:[{from:1190, to:1967, label:"The Maghrebi quarter of Jerusalem"}],
  ending:{ type:"expelled", label:"Jerusalem's quarter demolished in June 1967; elsewhere merged into the Arab population" },
  q:{
    came:{ status:"anchor",
      text:"In three movements, as the British handbook of 1922 tells it: first to Jerusalem “from religious motives”, then as mercenary infantry of the pashas from the early 1700s, then after the French conquest of Algeria in the 19th century. The founding of the Jerusalem quarter itself, which later writers place under Saladin's son al-Afḍal in the 1190s and the waqf of Abu Madyan about 1320, is still to anchor from the endowment deeds.",
      anchors:[
        { orig:"“The influx of Moslems from North Africa into Syria and Palestine began in the early years of the eighteenth century, when the mercenary infantry of the pashas was composed in part of these people. Some had, indeed, been established in Jerusalem from religious motives from a yet earlier period; while others followed in the nineteenth century in consequence of the French conquest of Algeria.”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 36: the British administration's account" }
      ] },
    names:{
      own:{ status:"consensus", text:"al-Maghāriba, “the westerners”: people of the Maghrib. A text of the Jerusalem community's own is still to quote." },
      others:[
        { n:"Magharbeh", orig:"المغاربة", by:"the British handbook of 1922, from the Arabic", status:"anchor", see:"the anchor under “When did they come?”" },
        { n:"Moors; Moroccans; Mughrabis", orig:"", by:"European writers; hence “Moroccan Quarter”, “Mughrabi Gate”", status:"consensus" }
      ] },
    where:{ status:"anchor", text:"In Jerusalem, the low ground between the Western Wall and the Dung Gate. In Galilee, villages settled by Algerians in the 19th century, whose names and dates are still to anchor (see the Algerians of Galilee, a line of their own).",
      anchors:[
        { orig:"“There is a large and ancient settlement of Magharbeh in the low-lying part of the old city of Jerusalem, situated between the Wailing Wall of the Jews and the Dung Gate, also called the ‘Gate of the Magharbeh’; its inhabitants were established there by the charity of the Abu Madian waqf.”", trans:"", where:"The Handbook of Palestine (1922), p. 36" }
      ] },
    population:[
      { y:1922, label:"1922", value:"Galilee: “estimated at 1,900”", status:"anchor", how:"The handbook's estimate; it gives no figure for Jerusalem.", source:"The Handbook of Palestine (1922), p. 36" },
      { y:1967, label:"June 1967", value:"Some 650 people in about 135 houses (the Arab count)", status:"estimate", how:"The residents of the Jerusalem quarter when it was demolished, as counted on the Arab side; see Jerusalem's 1967 stop for each side's words.", source:"Jerusalem on the main map, 1967" }
    ],
    ending:{ status:"consensus", text:"The Jerusalem quarter was demolished on the night of 10–11 June 1967 and its residents removed. Israel called it a slum clearance with new housing for the residents; Jordan, an expulsion from waqf land. Each side's words are on Jerusalem's card. What became of the Maghrebis of Galilee, in 1948 and after, is still to gather.", anchors:[], views:[] }
  },
  events:[
    { y:1320, label:"The waqf of Abu Madyan", kind:"event", status:"thin", text:"The endowment that housed Maghrebis by the Western Wall. Date and deed still to anchor." },
    { y:1700, label:"Maghrebi soldiers of the pashas", kind:"arrive", status:"anchor", text:"Handbook of Palestine (1922): “the mercenary infantry of the pashas was composed in part of these people”." },
    { y:1850, label:"Algerians after the French conquest", kind:"arrive", status:"anchor", text:"Handbook of Palestine (1922): others “followed in the nineteenth century in consequence of the French conquest of Algeria”." },
    { y:1967, label:"The Mughrabi Quarter demolished", kind:"removal", map:"jerusalem", status:"consensus", text:"10–11 June 1967. A removal stop on Jerusalem's time line, with each side's account." }
  ],
  places:[
    { label:"1922", y:1922, status:"anchor", note:"The quarter in Jerusalem; and Galilee, where the handbook counts 1,900 without naming the villages (faint, limits unknown).",
      areas:[[[35.3,32.75],[35.6,32.72],[35.62,33.02],[35.32,33.05]]], faintAreas:[0],
      towns:[["Jerusalem: Maghrebi quarter",[35.2345,31.7765]]] }
  ],
  related:[{href:"../merged/#jerusalem", t:"Jerusalem on the map"}],
  todo:["The endowment deeds: al-Afḍal (1190s) and Abu Madyan (c. 1320).","The Algerian villages of Galilee: names, dates, numbers, and 1948.","The quarter's residents in 1967, in their own words; where they went.","A text in which the community names itself."] },

/* ======================================================================= */
{ id:"algerians", name:"Algerians of Galilee", short:"Algerians", era:"1850s → 1948", color:"#c08a4a", from:{id:"maghrebis", y:1855, within:true},
  lede:"Families from Algeria who left after the French conquest, many of them followers of the emir ʿAbd al-Qādir, and were settled by the Ottomans from the 1850s in empty or half-empty villages of eastern Galilee. Some were Berber speakers from Kabylia. Their villages were emptied in 1948. A thin first frame from an encyclopedia article on one village, Dayshūm, and the works it cites.",
  domain:[1800, 2030],
  presence:[[1850,0],[1880,0.6],[1947,0.7],[1949,0.05],[2026,0.03]],
  phases:[{from:1855, to:1948, label:"Villages of eastern Galilee"}],
  ending:{ type:"expelled", label:"Their villages were emptied in 1948" },
  q:{
    came:{ status:"thin", text:"Dayshūm, north of Safed, was settled by people of the Ayt Yaḥyā of Tigzirt in Kabylia (so M. Abbasi, 2003). The historian Moshe Sharon dates it after 1875, because the traveller Guérin, who notes other Algerian villages nearby that year, does not mention it. The British survey of 1881 found about 400 people there, all Algerian. These come through Wikipedia's article on the village; none of the works has been opened here yet." },
    names:{
      own:{ status:"general", text:"Jazāʾiriyyūn, Algerians, and Maghāriba, “westerners”. Their own words are still to quote." },
      others:[
        { n:"Magharbeh", orig:"", by:"the British handbook of 1922, which estimates those of Galilee at 1,900", status:"anchor", see:"the Maghrebis' card" }
      ] },
    where:{ status:"anchor", text:"The British surveyors of the 1870s recorded Algerians in Safed and in three villages north of it, ʿAlma, Rās al-Aḥmar and Dayshūm, and pass on a report of a fourth, Kafr Sabt near Tiberias. General accounts name others near Safed and Tiberias (among them ʿAwlam, Maʿdhar, Shaʿāra, ʿAmmūqa, Marūs, al-Ḥusayniyya, Tulayl and part of Samakh); each is still to check.",
      anchors:[
        { orig:"“The population is about 3,000 Moslems, 1,500 Jews, and fifty Christians. The Moslems are about half of them Algerines, followers of ʿAbd el Kader in his exile.”", trans:"", where:"C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs, vol. I (1881), Sheet IV, of Safed (pp. 196–200; page to confirm)", check:"from the scanned text" },
        { orig:"“ʿAlma — A well-built stone village, containing about 250 (Guérin says 200) Algerine Mohammedans.” “Râs el Ahmar — Well-built stone houses, containing 350 (Guérin says 150) Algerian Moslems”. Of Dayshūm: “the inhabitants are about 400 Algerine Moslems.”", trans:"", where:"The Survey of Western Palestine, Memoirs, vol. I (1881), Sheet IV, village list", check:"from the scanned text; the village name Deishûn is damaged in the scan and identified from its place in the list" },
        { orig:"“Professor Socin states that Kefr Sabt was presented in 1870 by the Turkish Government to some of the Algerines who followed Abd el Kader to Syria; the village was then exempted from taxation for eight years.”", trans:"", where:"The Survey of Western Palestine, Memoirs, vol. I (1881), Sheet VI, of Kefr Sabt" }
      ] },
    population:[
      { y:1881, label:"Dayshūm, 1881", value:"about 400", status:"estimate", how:"The Survey of Western Palestine, vol. I, p. 201, as quoted by W. Khalidi (1992), as cited in Wikipedia.", source:"at third hand; the Survey's page is still to open", check:"not yet seen in the Survey itself" },
      { y:1922, label:"Galilee, 1922", value:"“estimated at 1,900”", status:"anchor", how:"The British handbook's estimate of the Magharbeh of Galilee.", source:"The Handbook of Palestine (1922), p. 36" },
      { y:1945, label:"Dayshūm, 1945", value:"590", status:"estimate", how:"Village Statistics 1945, as cited in Wikipedia.", source:"second-hand", check:"not yet seen in the source" }
    ],
    ending:{ status:"thin", text:"Dayshūm was emptied on 30 October 1948, in the Israeli army's Operation Hiram (so B. Morris, as cited). The village was destroyed, and the moshav Dishon stands on its land. Where its people went, and what happened in each of the other villages, is still to gather, with each side's words. Until it is, the removal is shown here as a bare frame.", anchors:[], views:[] }
  },
  events:[
    { y:1855, label:"Algerian exiles reach Syria and Galilee", kind:"arrive", status:"general", text:"After the French conquest of Algeria; ʿAbd al-Qādir himself settled in Damascus in 1855. General knowledge, anchor to come." },
    { y:1948, label:"The villages are emptied", kind:"removal", status:"thin", text:"Dayshūm, 30 October 1948. A bare frame: the accounts are still to gather." }
  ],
  places:[
    { label:"1881", y:1881, status:"anchor", note:"The places the Survey of Western Palestine records, with its head-counts: Safed (about half of 3,000 Muslims), ʿAlma (about 250), Rās al-Aḥmar (350), Dayshūm (about 400), and Kafr Sabt as reported. Other villages are still to check.",
      areas:[], towns:[["Dayshūm · c. 400",[35.515,33.08]],["ʿAlma · c. 250",[35.497,33.05]],["Rās al-Aḥmar · 350",[35.455,33.04]],["Safed",[35.496,32.966]],["Kafr Sabt",[35.455,32.74]]] }
  ],
  related:[{href:"#maghrebis", t:"Maghrebis"},{href:"../merged/#safed", t:"Safed on the map"}],
  todo:["Open the works cited: Abbasi (2003), Sharon (2004), Khalidi (1992), the Survey of Western Palestine, Guérin.","The full list of villages, each from a source.","Arabic- and Berber-speakers among them.","1948 village by village, each side's words; where the people went (many to Syria and Lebanon, by general accounts).","Their descendants today, and the question of French and later Algerian nationality."] },

/* ======================================================================= */
{ id:"africans-jerusalem", name:"Africans of Jerusalem", era:"Ottoman period → today", color:"#7a5a8a",
  lede:"A community of a few hundred people in the Old City of Jerusalem, beside one of the gates of the Ḥaram, descended mostly from Muslim pilgrims from Chad, Nigeria, Senegal and Sudan who came to Jerusalem after the ḥajj, married local women and stayed. They speak Arabic and count themselves Palestinians; “Afro-Palestinian” is the usual name in English. A first frame from one newspaper report and one line of the British handbook of 1922.",
  domain:[1700, 2030],
  presence:[[1850,0.05],[1920,0.3],[1950,0.5],[2026,0.6]],
  phases:[{from:1900, to:2026, label:"Beside the Council Gate"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"thin", text:"Over a long time and in ones and twos. A reporter in 2014 was told that most descend from pilgrims of the British Mandate years; that others came with African labourers of the British army in the First World War, or as volunteers of the Arab forces in 1948. In 1922 the British handbook already lists convents in Jerusalem kept for African and Sudanese pilgrims. How far back the settled community goes is still to gather.",
      anchors:[
        { orig:"“There are in Jerusalem old-established tekyes (convents) set apart for North African, Indian, Afghan, Bokharan, Sudanese and other Moslem pilgrims.”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 37" }
      ] },
    names:{
      own:{ status:"thin", text:"Their quarter is Ḥayy al-Afāriqa, “the neighbourhood of the Africans”, by the same report. Their own words on what they call themselves are still to quote directly." },
      others:[
        { n:"Afro-Palestinians", orig:"", by:"journalists and scholars writing in English", status:"general" },
        { n:"Takārina", orig:"", by:"an older Arabic name for West African pilgrims; to check for Jerusalem", status:"thin" }
      ] },
    where:{ status:"thin", text:"Two buildings facing each other on ʿAlāʾ al-Dīn Street, a few metres from the Council Gate of the Ḥaram: Ribāṭ al-Manṣūrī and Ribāṭ ʿAlāʾ al-Dīn al-Baṣīr, built by the Mamluks in the late 1200s as hostels for pilgrims and used by the Ottomans as prisons in the First World War. So the 2014 report; the buildings' inscriptions are still to quote." },
    population:[
      { y:2014, label:"2014", value:"about 350", status:"estimate", how:"A reporter's figure, with no source named.", source:"Ilan Ben Zion, “The Old City's African secret”, The Times of Israel, 6 April 2014" }
    ],
    ending:{ status:"general", text:"They are here.", anchors:[], views:[] }
  },
  events:[],
  places:[
    { label:"Today", y:2026, status:"thin", note:"The two compounds beside the Council Gate, in the Old City.", areas:[], towns:[["Jerusalem, Old City",[35.2335,31.779]]] }
  ],
  related:[{href:"../merged/#jerusalem", t:"Jerusalem on the map"},{href:"#ghawarna", t:"Ghawarna"},{href:"#maghrebis", t:"Maghrebis"}],
  todo:["The community's own words, from its society's publications and interviews.","Whether they are treated differently for their colour: reporters have been told both yes and no; each speaker in their own words.","How far back the settled community goes; Ottoman records of African guardians of the Ḥaram.","The two buildings, from their inscriptions.","People of African descent elsewhere in the land: Jericho and the Jordan valley (the 1922 handbook, p. 35), Bedouin of the Negev, Gaza."] },

/* ======================================================================= */
{ id:"ghawarna", name:"Ghawarna", era:"Ottoman → today", color:"#3d7f8a",
  lede:"“People of the Ghor”, the lowland: a name for Arab communities who lived in and by the marshes, in the Hula valley, the Jordan valley, and the Kabara swamps of the coast below the Carmel. The coastal group is the best known today: its village, Jisr az-Zarqa, beside Caesarea and Binyamina, was itself called ʿArab al-Ghawarna until the 1980s. Where its families came from is told in more than one way, and the village's own account differs from some of the scholars'. Both are given here, apart.",
  domain:[1700, 2030],
  presence:[[1750,0],[1830,0.35],[1880,0.6],[1925,0.7],[2026,0.75]],
  phases:[{from:1830, to:1925, label:"The Kabara marshes"},{from:1925, to:2030, label:"Jisr az-Zarqa"}],
  ending:{ type:"here", label:"Still here, at Jisr az-Zarqa" },
  q:{
    came:{ status:"theory",
      text:"The village's own account: its heritage centre says the families “arrived in Jisr al-Zarqa from different places and at different periods”, some of them with Ibrahim Pasha's Egyptian campaign of the 1830s, the two largest (ʿAmmash and Jurban) from within the country and from east of the Jordan; and it says plainly that they did not come from Sudan. What researchers have written: a Bar-Ilan University thesis lists the clans much the same way, from the Jordan valley, Kafr Qaddum, al-ʿArish and the Hauran, and adds two families described as freed Black slaves from Sudan; the geographer D. Grossman writes that some descend from Sudanese brought as slaves to Bedouin tribes. So the scholarship reports a freed-slave origin for some families, not for the community as a whole, and the community's centre rejects it. We have not yet read the thesis or Grossman's page ourselves, nor found what evidence they rest on.",
      anchors:[
        { orig:"“These families did not come from Sudan; rather, their roots are diverse.”", trans:"", where:"Al-Jisrawi Heritage Center, Jisr az-Zarqa, “About Jisr az-Zarqa” (English page, read 25 Dec. 2026): the community's own account" },
        { orig:"“black freedpersons”", trans:"Two of the village's families, said to be from Sudan; the other clans from the Jordan valley, Kafr Qaddum, al-ʿArish and the Hauran.", where:"A. Bar Cohen, master's thesis, Bar-Ilan University (2001), p. 74; and D. Grossman, Arab Demography and Early Jewish Settlement in Palestine (Hebrew, 2004), p. 159: both as cited in Wikipedia, “Jisr az-Zarqa”", check:"neither read by us yet; the phrase is Wikipedia's rendering", kind:"science" }
      ] },
    names:{
      own:{ status:"anchor", text:"ʿArab al-Ghawarna, the village's name for itself until the 1980s, by its heritage centre's account. The anthropologists S. Khawalde and D. Rabinowitz, writing of the Ghawarna of Galilee, found something more complicated: a name some members play down, and a group some of them say never existed as one.",
        anchors:[
          { orig:"“Members of a low-status Arab group in Galilee, said to be of Bedouin origins”", trans:"The article's opening words. It goes on to say that some members play down the affiliation and some deny that the group ever existed.", where:"S. Khawalde and D. Rabinowitz, “Race from the Bottom of the Tribe That Never Was: Segmentary Narratives Amongst the Ghawarna of Galilee”, Journal of Anthropological Research 58/2 (2002), pp. 225–243, abstract", check:"abstract only; the article itself is still to read", kind:"science" }
        ] },
      others:[
        { n:"Ghawarni; Ghawarneh", orig:"الغوارنة", by:"the British survey of the 1870s, of the people of the Zerka marshes; Arabic usage for people of the Ghor generally", status:"consensus" },
        { n:"Marsh Arabs", orig:"", by:"recent scholarship (Sasson, Marom and Kharanbeh, Palestine Exploration Quarterly, 2025), as a “distinct socio-ecological group”", status:"to quote" }
      ] },
    where:{ status:"consensus", text:"On the coast: the Kabara marshes at the mouth of the Zarqa river (Arabic for “the blue”; in English also called the Crocodile River, and in Hebrew Naḥal Tanninim, “crocodiles river”), and since the draining of the marshes in the 1920s the village of Jisr az-Zarqa on the shore. The Ghawarna of the Hula valley and of the Jordan valley carry the same name; whether they are one people with the coastal group or only share a name for lowlanders is one of the open questions. Shown faint.",
      anchors:[
        { orig:"“There are small encampments of Arabs who live permanently in the marshes of the river Zerka. They are so strongly posted (the intricate way through the marshes being only known to themselves), that they are almost free from contributions to Government. They are known as ʿArab el Ghawarni.”", trans:"", where:"C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs, vol. II (1882), pp. 34–35 (Sheet VII)", check:"from the scanned text; page to confirm on the page image" },
        { orig:"“the Beshutwi are a mixed race, being recruited from the runaway negroes who take refuge in the Ghor”", trans:"", where:"The Survey of Western Palestine, Memoirs, vol. II (1882), p. 131, of a tribe of the Beisan valley", check:"the surveyors' claim and their wording, of 1882; it is about the Jordan valley, not the coast" }
      ] },
    population:[
      { y:1887, label:"c. 1887", value:"about 335", status:"consensus", how:"All Muslim.", source:"G. Schumacher (1888), p. 181, as cited in Wikipedia", check:"read the page itself" },
      { y:1922, label:"1922", value:"348", status:"consensus", how:"The census row.", source:"J. B. Barron, Census of 1922, Table XI, p. 35, as cited in Wikipedia", check:"read the table itself" },
      { y:1945, label:"1945", value:"620", status:"consensus", how:"Government estimate.", source:"Village Statistics 1945, p. 13, as cited in Wikipedia", check:"read the table itself" },
      { y:2025, label:"Today", value:"Nothing entered yet", status:"none", how:"The town's population from the statistics office is still to enter.", source:"" }
    ],
    ending:{ status:"general", text:"Still here. Jisr az-Zarqa is today a town on the shore between Caesarea and Maʿagan Michael. Two things said about the community still need their evidence. One is how far other Arabs have treated the Ghawarna as lower in standing, and whether skin colour is part of that: the one study found so far calls the Galilee Ghawarna “a low-status Arab group” and has “race” in its title, but we have read only its abstract. The other is the town's present condition, which its own centre describes as the result of discrimination by the state. A third matter is malaria. The centre says the Ghawarna could live and work in the marshes because they had “a natural resistance to malaria”, which it ties to the sickle-cell trait. That the trait protects against malaria is established medicine, and a genetic study of 1990 found that the sickle-cell genes carried by Arab families in Israel are of African types. But that study names no village, and no study of Jisr az-Zarqa or the Ghawarna themselves has been found. An African type of the gene also does not by itself show descent from freed slaves: the same types are spread through Arab and Mediterranean populations.",
      anchors:[
        { orig:"“The Arab al-Ghawarna had a natural resistance to malaria”", trans:"", where:"Al-Jisrawi Heritage Center, “We were here before the Baron” (22 April 2026; English page, read 25 Dec. 2026): the community's own account" },
        { orig:"“the most common African haplotype”", trans:"Of ten families in Israel carrying the sickle-cell gene, nine of them Arab “of various communities”, nine carried the Benin type and one a central African type. The authors conclude the gene came from Africa, “probably in two different regions”.", where:"D. Rund, N. Kornhendler, O. Shalev and A. Oppenheim, “The origin of sickle cell alleles in Israel”, Human Genetics (October 1990), pp. 521–524, abstract", check:"abstract only; no village is named in it", kind:"science" }
      ], 
      views:[
        { who:"The community's heritage centre", says:"Families of diverse roots, here for centuries; not from Sudan. The draining of the marshes in the 1920s, when most of the land was lost, is its “first Nakba”, and 1948 the second.", status:"anchor" },
        { who:"A. Bar Cohen (2001); D. Grossman (2004)", says:"Clans of several origins, among them some families descended from freed Sudanese slaves. Reported at second hand here.", status:"to quote" },
        { who:"S. Khawalde and D. Rabinowitz (2002)", says:"On the Galilee Ghawarna: a group at the bottom of the local ranking, whose members deal with that by loosening or denying the tie. The full argument is still to read.", status:"to quote" }
      ] }
  },
  events:[
    { y:1835, label:"Families arrive with Ibrahim Pasha's campaign", kind:"arrive", status:"theory", text:"By the heritage centre's account, some families came then; others were here before." },
    { y:1878, label:"The British survey finds them in the Zerka marshes", kind:"event", status:"consensus", text:"Conder and Kitchener, Survey of Western Palestine, Memoirs II (1882), p. 35. The wording is still to quote from the volume." },
    { y:1924, label:"The Kabara marshes drained", kind:"event", status:"theory", text:"By the Palestine Jewish Colonization Association. The heritage centre says the community lost most of its land and calls this its “first Nakba”; the association's side and the dates are still to anchor." },
    { y:1948, label:"The village stays", kind:"event", status:"theory", text:"M. Benvenisti, as cited: Jews of Zikhron Yaʿakov and Binyamina “prevented the dispersal of its population in 1948”. The heritage centre speaks of expulsion from land on which Maʿagan Michael was founded. Both are still to read and anchor before anything more is said." }
  ],
  places:[
    { label:"Today", y:2020, status:"consensus", note:"Jisr az-Zarqa and the old Kabara marshes behind it. Faint: the Hula valley and the Jordan valley, where other communities carry the name Ghawarna.",
      areas:[[[34.9,32.5],[34.96,32.5],[34.97,32.58],[34.91,32.58]], [[35.56,33.02],[35.66,33.02],[35.66,33.2],[35.56,33.2]], [[35.5,31.85],[35.6,31.85],[35.62,32.5],[35.52,32.5]]], faintAreas:[1,2],
      towns:[["Jisr az-Zarqa",[34.912,32.538]]] }
  ],
  related:[{href:"../merged/#caesarea", t:"Caesarea on the map"},{href:"#arabs", t:"Arabs"},{href:"#bosnians", t:"Bosnians (their neighbours at Caesarea)"}],
  todo:["Read Khawalde and Rabinowitz (2002) in full, for what it says on rank, “race” and colour.","Read Bar Cohen (2001), p. 74, and Grossman (2004), p. 159: what evidence the freed-slave origin rests on.","Sasson, Marom and Kharanbeh (2025) on the Marsh Arabs.","The Survey's wording (Memoirs II, p. 35), from the volume.","The draining of Kabara: the colonization association's records and the villagers' account, side by side.","1948: Benvenisti's page, the villagers' testimony, and the land of Maʿagan Michael.","Whether the Ghawarna of the coast, the Hula and the Jordan valley are one people or one name.","Residents' own words on how they are treated by other Arabs and by the state.","Sickle-cell trait: any screening figures for Jisr az-Zarqa (the northern Israel prenatal screening programme, IMAJ 2009, gives no village figures); malaria in the Kabara marshes from the colonization association's and the Mandate health records."] },

/* ======================================================================= */
{ id:"dom", name:"Dom", era:"Ottoman period → today", color:"#9a5f7a",
  lede:"A small community of Jerusalem's Old City, by the Lions' Gate, with relatives in other towns and across the Jordan. Their language, Domari, is an Indian language, a distant relative of Romani; only the old still speak it, and the community's daily language is Arabic. Neighbours have called them Nawar, a name many of them reject.",
  domain:[1500, 2030],
  presence:[[1700,0],[1800,0.2],[1900,0.25],[1966,0.25],[1968,0.15],[2026,0.15]],
  phases:[{from:1800, to:2026, label:"Jerusalem and other towns"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"thin", text:"Not known. The language shows a long road from India through the Middle East; European travellers describe “Gypsies” in the land from the 1700s and 1800s. When this community settled in Jerusalem is not recorded in anything read here." },
    names:{
      own:{ status:"consensus", text:"Dom (plural Dome); the language, Domari. So the linguist Y. Matras, who recorded it in Jerusalem; a quotation in Domari is still to add." },
      others:[
        { n:"Nawar; Zuṭṭ", orig:"", by:"their Arabic-speaking neighbours", status:"anchor",
          anchor:{ orig:"The Language of the Nawar or Zutt, the Nomad Smiths of Palestine", trans:"", where:"title of R. A. S. Macalister's book (Gypsy Lore Society, 1914), the first full description of the language", check:"the title only; the book itself has not been read here" } },
        { n:"Gypsies; צוענים", orig:"", by:"English and Hebrew usage", status:"general" }
      ] },
    where:{ status:"anchor", text:"The Old City of Jerusalem, in the north-eastern corner inside the Lions' Gate; others elsewhere in Jerusalem and in West Bank and Gaza towns.",
      anchors:[
        { orig:"“The Jerusalem Dom community numbers up to around 1,200 persons, about half of whom live in the Gypsy quarter in the Old City.”", trans:"", where:"Romani Project, University of Manchester, “Domari” research page (Y. Matras's project; undated, 2000s)", check:"wording as returned by a page reader; to re-read on the page itself" }
      ] },
    population:[
      { y:2005, label:"c. 2000s", value:"up to around 1,200 in Jerusalem; speakers of Domari “unlikely to exceed 200”", status:"estimate", how:"A linguist's estimate from fieldwork.", source:"Romani Project, University of Manchester, Domari page" }
    ],
    ending:{ status:"general", text:"They are here. Many left for Jordan in 1967, press accounts say; that is still to anchor, and it is not marked as a removal until each side's account is found. The language is passing out of use.", anchors:[], views:[] }
  },
  events:[
    { y:1914, label:"Macalister describes the language", kind:"event", status:"anchor", text:"Recorded from Dom living north of Jerusalem's walls." },
    { y:1967, label:"Many leave for Jordan", kind:"event", status:"thin", text:"Reported in the press; to anchor." }
  ],
  places:[
    { label:"Today", y:2026, status:"anchor", note:"Jerusalem's Old City, inside the Lions' Gate.", areas:[], towns:[["Jerusalem (Old City)",[35.2365,31.781]]] }
  ],
  related:[{href:"../merged/#jerusalem", t:"Jerusalem on the map"},{href:"#africans-jerusalem", t:"Africans of Jerusalem"}],
  todo:["Y. Matras, A Grammar of Domari (2012), introduction: history and numbers, read at source.","The community's own voice (the Domari Society of Gypsies in Jerusalem).","1967, with sources.","Dom of Gaza, Nablus and the Galilee.","Travellers' accounts of the 1700s–1800s."] },

/* ======================================================================= */
{ id:"circassians", name:"Circassians", era:"Modern", color:"#3f7a6a",
  lede:"Muslim refugees from the north-west Caucasus, driven out by Russia in the 1860s and resettled by the Ottoman government in 1878. Two villages remain in Israel, larger communities in Jordan; most Circassians of the Golan left in the 1967 war.",
  domain:[1850, 2026],
  presence:[[1877,0],[1879,1],[2026,1]],
  phases:[{from:1880, to:2026, label:"Adyghe · Çerkes · Sharkas"}],
  ending:{ type:"here", label:"Still here; the Golan communities left in 1967" },

  q:{
    came:{ status:"anchor",
      text:"In 1878. Expelled from the Caucasus by Russia in and after 1864, they were first settled in the Ottoman Balkans; after the Russo-Turkish War of 1877–78 the Ottoman government moved them again, landing them at Akko in spring 1878 and giving them land in Galilee (Kafr Kama, Rehaniya), the Golan and the land east of the Jordan (Amman, Jerash, Wadi al-Sir).",
      anchors:[
        { orig:"As a consequence of the Russo-Turkish War, they wandered out of Bulgaria, and in spring, 1878, in a starving and pitiful condition, reached 'Akka, where the Turkish Government assigned them land in Western Palestine, and in Jerash and the Jaulan.",
          trans:"(Written in German, 1886; English translation published 1888.)",
          where:"G. Schumacher, The Jaulân (London 1888), p. 57" },
        { orig:"Here we were quickly surrounded by a group of Circassians who have been settled by the order of the Government amidst these ruins. … They said that 500 of them had arrived here about three months previously…",
          trans:"(At Amman, 1879.)",
          where:"L. Oliphant, The Land of Gilead (1880), pp. 251–252, a visit in spring, probably 1879 (also on the main map's Amman stop)" }
      ] },

    names:{
      own:{ status:"general", text:"Adyghe (Адыгэ), their own name, in their own language, which is still spoken at home in Kafr Kama and Rehaniya and taught in their schools." },
      others:[
        { n:"Tcherkes / Sharkas", orig:"شركس", by:"Arabic speakers (Ottoman Turkish Çerkes)", status:"anchor",
          anchor:{ orig:"Ah yä Tcherkes! ‘Woe to you Circassians,’ called out my Bedawin … ‘You rob us of all of our memorials, our consecrated places, and drive us back into the stony wilderness…’", trans:"Schumacher's Bedouin guides, on the Golan, 1880s.", where:"G. Schumacher, The Jaulân (1888), p. 69" } },
        { n:"Circassians", by:"European writers", status:"anchor", see:"came" },
        { n:"Tsherkesim", orig:"צ׳רקסים", by:"Hebrew", status:"general" }
      ] },

    where:{ status:"anchor",
      text:"In Galilee: Kafr Kama (lower Galilee, near Mount Tabor) and Rehaniya (upper Galilee, north of Safed). On the Golan: Quneitra and about a dozen villages around it. East of the Jordan: Amman, Wadi al-Sir, Naʿur, Jerash and later Zarqa. Schumacher saw the Golan villages grow fast and push the Bedouin off their pastures." },

    population:[
      { y:1879, label:"1879, Amman", value:"about 150 (of 500 who came)", status:"anchor",
        source:"Oliphant, The Land of Gilead (1880), p. 252", how:"An eyewitness count, at one place." },
      { y:1885, label:"1880s, Quneitra", value:"1,300 inhabitants, “principally Circassians”", status:"anchor",
        source:"Schumacher, The Jaulân (1888), p. 207", how:"Schumacher's count for the town, without soldiers and officials." },
      { y:1921, label:"1922, Palestine", value:"“about 900 Circassians”", status:"anchor",
        source:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 36", how:"The British administration's estimate; “a number have latterly been enrolled in the Gendarmerie”." },
      { y:1922, label:"1922, Palestine", value:"656 who spoke Circassian", status:"consensus",
        source:"Census of Palestine 1922 (J. B. Barron), as reported in secondary works", how:"A census count by language.", check:"read the census table itself" },
      { y:1945, label:"1945, Kafr Kama", value:"660", status:"consensus",
        source:"Village Statistics 1945, p. 12, as reported in secondary works", how:"Government estimate.", check:"read the table itself" },
      { y:2022, label:"2022, Kfar Kama", value:"3,412", status:"general",
        source:"Israel Central Bureau of Statistics, local authorities' figures (to link)", how:"Official count." },
      { y:2024, label:"Today, Israel", value:"about 4,000–5,000", status:"general",
        source:"Common estimate; to anchor", how:"Kfar Kama plus Rehaniya and a few elsewhere." }
    ],

    ending:{ status:"consensus",
      text:"Still here. In Israel the two villages kept their language and were not emptied in 1948; at the community leaders' request their men have been drafted into the army since 1958. On the Golan nearly all Circassians left in the June 1967 war, mostly for Damascus, and later many went on to the United States; only two of their villages east of the ceasefire line (Bir Ajam and Bariqa) were lived in again, after 1973. Their own accounts of 1967 are still to be found.",
      anchors:[],
      views:[] }
  },

  events:[
    { y:1864, label:"Expelled from the Caucasus", kind:"outside", status:"consensus", text:"Russia's conquest of the north-west Caucasus ends with the mass expulsion of the Circassians to the Ottoman Empire. Outside the land: not a stop on the main map." },
    { y:1878, label:"Landed at Akko; villages founded", kind:"arrive", status:"anchor", text:"Schumacher: they reached Akko in spring 1878 and were given land in Galilee, the Golan and Gilead." },
    { y:1879, label:"Amman", kind:"event", status:"anchor", text:"Oliphant meets 150 Circassians settled in the ruins of Amman." },
    { y:1948, label:"1948: stay", kind:"event", status:"consensus", text:"Kafr Kama and Rehaniya stay; the villages are not emptied." },
    { y:1958, label:"Drafted at their own request", kind:"event", status:"consensus", text:"Circassian men drafted into the Israeli army." },
    { y:1967, label:"Golan Circassians leave", kind:"removal", map:"dep1967", status:"consensus", text:"Part of the main map's stop “Flight from the West Bank and the Golan” (June 1967). The Circassians are not yet named on that stop." }
  ],

  places:[
    { label:"c. 1890", y:1890, status:"anchor", note:"Soon after the settlement of 1878: Galilee, the Golan, and the land east of the Jordan.",
      areas:[[[35.73,33.22],[35.92,33.2],[35.95,33.0],[35.86,32.9],[35.75,32.95],[35.7,33.08]]],
      towns:[["Kafr Kama",[35.443,32.721]],["Rehaniya",[35.489,33.05]],["Quneitra",[35.824,33.126]],["Amman · Wadi al-Sir",[35.9,31.952]],["Jerash",[35.891,32.28]]] },
    { label:"After 1967", y:1990, status:"consensus", note:"The Golan villages are empty (Bir Ajam and Bariqa resettled after 1973); the Galilee villages and the Jordan communities remain.",
      areas:[],
      towns:[["Kfar Kama",[35.443,32.721]],["Rehaniya",[35.489,33.05]],["Amman · Wadi al-Sir",[35.9,31.952]],["Jerash",[35.891,32.28]],["Zarqa",[36.088,32.072]],["Bir Ajam",[35.889,33.06]],["Quneitra (empty)",[35.824,33.126]]] }
  ],

  related:[
    { t:"Main map: Amman, Circassian village (1878)", href:"../merged/" },
    { t:"Main map: Flight from the West Bank and the Golan, 1967", href:"../merged/#dep1967" }
  ],
  todo:[
    "Kafr Kama in the Survey of Western Palestine (1881, I p. 360): about 200 Muslims. Before or after the Circassians came? Check the date of the visit.",
    "An Ottoman document on the 1878 settlement, and the Circassians' own account of it.",
    "Circassian accounts of leaving the Golan in 1967; add the Circassians by name to that stop.",
    "Jordan: published estimates range widely; collect them with their sources.",
    "Did the Golan settlements push out Bedouin on a scale that needs its own stop? (Schumacher, pp. 57–58, 69)."
  ] },

/* ======================================================================= */
{ id:"bosnians", name:"Bosnians", era:"Late Ottoman", color:"#6b8e5a",
  lede:"Muslim refugees from Bosnia and Herzegovina, who left after Austria occupied their country in 1878. The Ottoman government gave some of them the ruins of Caesarea, and from 1884 they built a village, Qisarya, inside the Crusader walls. It stood until 1948.",
  domain:[1850, 2030],
  presence:[[1884,0],[1890,0.6],[1922,0.7],[1945,0.6],[1948,0.1],[1960,0]],
  phases:[{from:1884, to:1948, label:"Qisarya, in the ruins of Caesarea"}],
  ending:{ type:"left", label:"Qisarya was emptied in 1948; the accounts are still being gathered" },
  q:{
    came:{ status:"anchor",
      text:"In 1884. A visitor that September found the first families newly arrived, and a surveyor four years later counted forty-five families on a town plan of 75 lots.",
      anchors:[
        { orig:"“about six months ago the first instalment of a band of refugees from Bosnia and Herzegovina arrived here, having been allotted this ruin and the lands surrounding it by the government, as the nucleus of a new colony.”", trans:"", where:"L. Oliphant, Haifa, or Life in Modern Palestine (1887), p. 182, in a letter of 11 September 1884" },
        { orig:"“upon the occupation of Bosnia and Hercegovina by Austria in 1878, a number of Moslem Bosnians … elected to emigrate into Turkish territory. The Turkish authorities granted facilities to them, and established some families within the ruined city of Caesarea, where the community, now numbering 331 souls, continues to cultivate its lands.”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 36" }
      ] },
    names:{
      own:{ status:"to quote", text:"Not yet found in their own words. In their language, Bošnjaci." },
      others:[
        { n:"Bosniaks; Bosnians", orig:"", by:"G. Schumacher (1888: “forty-five families of Bosniaks”) and the British handbook (1922)", status:"anchor", see:"Caesarea on the main map" },
        { n:"Bushnaq", orig:"بشناق", by:"Arabic; it survives as a family name", status:"consensus" }
      ] },
    where:{ status:"anchor", text:"One village: Qisarya, inside the walls of Crusader Caesarea. Whether Bosnian families settled elsewhere in the country is still to check." },
    population:[
      { y:1888, label:"1888", value:"Forty-five families", status:"anchor", how:"The surveyor's count.", source:"G. Schumacher, PEF Quarterly Statement 1888, pp. 134–135" },
      { y:1922, label:"1922", value:"331", status:"anchor", how:"“now numbering 331 souls”.", source:"The Handbook of Palestine (1922), p. 36" },
      { y:1945, label:"1945", value:"Qisarya: 930 Muslims of 1,120 people", status:"anchor", how:"The village's row; by then not all its Muslims were of Bosnian descent, and the table does not say.", source:"Government of Palestine, Village Statistics, April 1945, p. 14" }
    ],
    ending:{ status:"consensus", text:"The village was emptied in 1948. It has its own stop on Caesarea's time line, which for now shows only the bare frame: the accounts found so far are all from one side, and it stays that way until the villagers' own account is found. By then the families had long spoken Arabic and married among their neighbours; how far they still counted as Bosnians is itself a question.", anchors:[], views:[] }
  },
  events:[
    { y:1884, label:"Refugees given the ruins of Caesarea", kind:"arrive", map:"caesarea", status:"anchor", text:"Oliphant, September 1884: the first families arrived “about six months ago”." },
    { y:1948, label:"Qisarya emptied", kind:"removal", map:"caesarea", status:"consensus", text:"A removal stop on Caesarea's time line; each side's account is still being gathered." }
  ],
  places:[
    { label:"1884–1948", y:1920, status:"anchor", note:"Qisarya, within the walls of Caesarea.", areas:[], towns:[["Qisarya (Caesarea)",[34.892,32.5]]] }
  ],
  related:[{href:"../merged/#caesarea", t:"Caesarea on the map"},{href:"#circassians", t:"Circassians"}],
  todo:["The villagers' own account of 1948 (lead: an oral-history recording in the AUB collection).","Their own name for themselves; language and marriage over the generations.","Bosnian families elsewhere in the country."] },

/* ======================================================================= */
{ id:"templers", name:"German Templers", era:"1868 → 1940s", color:"#5a6f8e", 
  lede:"A Protestant community from Württemberg in Germany, the Temple Society, whose members settled in the land from 1868 to build a model Christian community. They founded farming and town colonies at Haifa, Jaffa, Sarona, Jerusalem, Wilhelma and Bethlehem of Galilee. They have no connection with the medieval Knights Templar. The community left the country in the 1940s.",
  domain:[1850, 2030],
  presence:[[1868,0],[1875,0.5],[1914,0.9],[1939,0.85],[1941,0.4],[1948,0.05],[1950,0]],
  phases:[{from:1868, to:1948, label:"The colonies"}],
  ending:{ type:"expelled", label:"Interned and deported by Britain in the Second World War; the last left by about 1950" },
  q:{
    came:{ status:"anchor",
      text:"From 1868, from the Kingdom of Württemberg, under the brothers Hoffmann.",
      anchors:[
        { orig:"“Their first colony was founded at Haifa in 1868, the second immediately afterwards in Jaffa; and they also have colonies in Jerusalem, Sarona and Wilhelma (near Jaffa), and Beit-Lahm, near Nazareth. They are excellent agriculturists.”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 49" },
        { orig:"“The Templars considered their task to be, in the first place, to erect the ideal Christian community in the ‘land of promise,’ and thence to regenerate the social and religious life of Europe.”", trans:"", where:"The Handbook of Palestine (1922), pp. 48–49" }
      ] },
    names:{
      own:{ status:"consensus", text:"Tempelgesellschaft, the Temple Society; its members, Templer. A text of their own from the colonies is still to quote." },
      others:[
        { n:"German Templar Community", orig:"", by:"the British administration, 1922, noting that the name “is derived from Ephesians ii., 21”", status:"anchor", see:"the anchors under “When did they come?”" }
      ] },
    where:{ status:"anchor", text:"Seven colonies, in and beside the towns of the coast, Jerusalem and Lower Galilee. Waldheim, beside Bethlehem of Galilee, belonged to a related German Protestant group and is still to anchor." },
    population:[
      { y:1922, label:"Any year", value:"Nothing gathered yet", status:"none", how:"The handbook gives no figure. Census rows and the Society's own counts are still to enter.", source:"" }
    ],
    ending:{ status:"general", text:"As German nationals they were interned by the British when war came in 1939; many were deported to Australia in 1941, others exchanged to Germany, and the last left around the founding of Israel. This is general knowledge here, not yet anchored: the dates, numbers and each party's words are still to gather, and the removal will get its own stop on the main map when they are.", anchors:[], views:[] }
  },
  events:[
    { y:1868, label:"First colony, at Haifa", kind:"arrive", map:"haifa", status:"anchor", text:"Handbook of Palestine (1922): “Their first colony was founded at Haifa in 1868, the second immediately afterwards in Jaffa”." },
    { y:1941, label:"Interned and deported", kind:"removal", status:"general", text:"General knowledge, anchor to come: internment from 1939, deportation of many to Australia in 1941, the rest gone by about 1950." }
  ],
  places:[
    { label:"1922", y:1922, status:"anchor", note:"The colonies as the 1922 handbook lists them. Positions are those of the places today.",
      areas:[], towns:[["Haifa",[34.99,32.82]],["Jaffa",[34.755,32.055]],["Sarona",[34.787,32.072]],["Wilhelma",[34.9,32.03]],["Jerusalem",[35.22,31.765]],["Beit-Lahm (Galilee)",[35.19,32.735]]] }
  ],
  related:[{href:"../merged/#haifa", t:"Haifa on the map"},{href:"../merged/#tel-aviv", t:"Tel Aviv on the map (Sarona)"}],
  todo:["The removal: British orders, numbers, the Templers' own accounts, the 1941 transport to Australia, the exchanges, the last departures; then a removal stop on the main map.","Numbers by colony and year.","Waldheim and the other German Protestant settlements.","The 1930s: the colonies and the Nazi party, from documents.","What became of the land and houses (Sarona, the German Colonies of Haifa and Jerusalem)."] },

/* ======================================================================= */
{ id:"bahais", name:"Bahá'ís", era:"1868 → today", color:"#b8862e",
  lede:"A religious community that began in Iran. Its founder, Bahá'u'lláh, was sent by the Ottoman government as a prisoner to Akko in 1868, and he and his son ʿAbdu'l-Bahá lived and died there and in Haifa. The two towns became the centre of a faith that spread across the world, while the community living in the land itself stayed very small.",
  domain:[1850, 2030],
  presence:[[1868,0],[1870,0.3],[1922,0.4],[2026,0.4]],
  phases:[{from:1868, to:2030, label:"Akko and Haifa"}],
  ending:{ type:"here", label:"Still here, at Akko and Haifa" },
  q:{
    came:{ status:"anchor",
      text:"In 1868, as deportees. The British handbook of 1922 tells how the Persian government had the leaders removed from Baghdad to Adrianople, where “they remained from 1864 to 1868”, and how the Ottomans then sent Bahá'u'lláh and his followers on to Akko.",
      anchors:[
        { orig:"“Meanwhile both sections were again deported by the Turks, Subh-i-Ezel and his family to Famagusta in Cyprus, Baha'u'llah and his followers to Acre. From Acre the Baha'i faith has spread over Asia and America and into Europe”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), p. 59. Spellings as printed, with the scan's misreadings corrected" }
      ] },
    names:{
      own:{ status:"consensus", text:"Bahá'ís, followers of Bahá'u'lláh (“the Glory of God”). A text of the community in the land is still to quote." },
      others:[
        { n:"Baha'is; earlier, Babis", orig:"", by:"the British administration, 1922", status:"anchor", see:"the anchor under “When did they come?”" }
      ] },
    where:{ status:"anchor", text:"Akko, where Bahá'u'lláh was held and where he died in 1892, and Haifa across the bay. The shrines and gardens there are the faith's world centre; their dates are still to anchor." },
    population:[
      { y:1922, label:"1922", value:"158", status:"anchor", how:"“The number of Baha'is in Palestine is 158.”", source:"The Handbook of Palestine (1922), pp. 33, 59" },
      { y:2025, label:"Today", value:"Nothing gathered yet", status:"none", how:"", source:"" }
    ],
    ending:{ status:"general", text:"Still here, as the keepers of the faith's holy places. The resident community is small; who lives here today, and on what terms, is still to gather from the community's own statements.", anchors:[], views:[] }
  },
  events:[
    { y:1868, label:"Bahá'u'lláh deported to Akko", kind:"arrive", map:"akko", status:"anchor", text:"Handbook of Palestine (1922): deported by the Turks “to Acre”." },
    { y:1892, label:"Bahá'u'lláh dies", kind:"event", map:"akko", status:"anchor", text:"Handbook of Palestine (1922): “died on the 16th May, 1892”." },
    { y:1921, label:"ʿAbdu'l-Bahá dies", kind:"event", status:"anchor", text:"Handbook of Palestine (1922): he “died at Acre on the 27th November, 1921”; his grandson Shoghi Effendi succeeds him." }
  ],
  places:[
    { label:"Since 1868", y:1922, status:"anchor", note:"Akko and Haifa.", areas:[], towns:[["Akko",[35.07,32.925]],["Haifa",[34.99,32.815]]] }
  ],
  related:[{href:"../merged/#akko", t:"Akko on the map"},{href:"../merged/#haifa", t:"Haifa on the map"}],
  todo:["The handbook says ʿAbdu'l-Bahá died “at Acre”; the community's own record says Haifa: check and correct.","The shrines at Bahjí and on Mount Carmel: dates, from the community's sources.","Today's numbers and who the residents are.","The community's own words for itself and for this land."] },

/* ======================================================================= */
{ id:"hebrew-israelites", name:"African Hebrew Israelites", era:"1968 → today", color:"#7a4f9a",
  lede:"A community of African Americans, and now their children and grandchildren born here, who hold that they descend from the ancient Israelites. Led by Ben Ammi Ben-Israel, born Ben Carter in Chicago, the first families left the United States in the 1960s, spent a short time in Liberia, and reached Israel in 1968. Their centre is the Village of Peace in Dimona. Israel does not count them as Jews under the Law of Return, and their legal standing has been argued over for more than fifty years.",
  domain:[1950, 2030],
  presence:[[1968,0],[1972,0.4],[1990,0.6],[2003,0.75],[2026,0.8]],
  phases:[{from:1968, to:1990, label:"Without status"},{from:1990, to:2030, label:"Residency, step by step"}],
  ending:{ type:"here", label:"Still here, in Dimona and other towns of the Negev" },
  q:{
    came:{ status:"anchor",
      text:"In 1968, from Chicago by way of Liberia: Ben-Israel and several dozen families, as the Associated Press tells it from the community's own account. Others followed. Children born here have known no other country.",
      anchors:[
        { orig:"“We're Judeans by our tribal affiliation”", trans:"", where:"Ahmadiel Ben Yehudah, a community elder and spokesman, to the Associated Press (I. Ben Zion, 21 July 2023, as printed in The Times of Israel)" }
      ] },
    names:{
      own:{ status:"anchor", text:"African Hebrew Israelites of Jerusalem; Hebrew Israelites. By descent, they say, Judeans.", anchors:[] },
      others:[
        { n:"Black Hebrews", orig:"", by:"Israeli and foreign press; common speech", status:"general" }
      ] },
    where:{ status:"general", text:"Dimona above all, where the Village of Peace is; the press speaks of “remote towns in southern Israel”, and Arad and Mitzpe Ramon are commonly named. Their numbers by town are still to gather." },
    population:[
      { y:2023, label:"2023", value:"About 3,000", status:"estimate", how:"The Associated Press's figure: about 500 with citizenship, most of the rest permanent residents, about 130 with no formal status.", source:"AP, 21 July 2023" },
      { y:2025, label:"2025", value:"About 2,000", status:"estimate", how:"The community spokesman's figure. The two do not agree; an official count is still to find.", source:"Ashriel Moore, to Religion News Service, 2 May 2025" }
    ],
    ending:{ status:"anchor", text:"Still here, and the argument over who may stay is not over. As the press reports it: the first arrivals were given citizenship and then lost it when the Law of Return was amended in 1970; for two decades most had no status; temporary residency came in the early 1990s and permanent residency after 2002, when a member of the community was among those killed in an attack on a bat mitzvah party. In 2021 the Interior Ministry refused residency to about 130 members who had applied in 2015 and issued deportation orders against 49 of them; four left and 45 appealed. In spring 2025 a court ruling put most of them on a path to residency. This is not shown as a removal stop: the orders touched dozens, not the community, and most were not carried out. Earlier deportations, in the 1970s and 1980s, are still to research.",
      anchors:[
        { orig:"“It's not clear why their first requests (for residency) were only submitted in 2015”", trans:"", where:"Israel's Population and Immigration Authority, to the Associated Press, 21 July 2023" },
        { orig:"“I feel like the government has been merciless to me and my children”", trans:"", where:"Toveet Israel, 53, of Dimona for 24 years, to the Associated Press, 21 July 2023" },
        { orig:"“We've never had issues with the Israeli public. It's always been with the Israeli government.”", trans:"", where:"Ashriel Moore, community spokesman, to Religion News Service, 2 May 2025" }
      ], views:[] }
  },
  events:[
    { y:1968, label:"The first families arrive", kind:"arrive", status:"anchor", text:"From Chicago, by way of Liberia (AP, from the community's account)." },
    { y:1970, label:"The Law of Return amended; citizenship lost", kind:"event", status:"consensus", text:"As the press reports it. The law's text and the decisions on the community are still to anchor." },
    { y:1991, label:"Temporary residency", kind:"event", status:"consensus", text:"Early 1990s (AP)." },
    { y:2002, label:"Permanent residency begins", kind:"event", status:"consensus", text:"After a member of the community is killed in an attack (AP; Religion News Service)." },
    { y:2021, label:"Deportation orders against 49 members", kind:"event", status:"anchor", text:"Four leave, 45 appeal (AP, 2023). A court ruling in 2025 opens a path to residency for most. Not a removal stop: too few, and mostly not carried out." }
  ],
  places:[
    { label:"Today", y:2020, status:"general", note:"Dimona, with Arad and Mitzpe Ramon as commonly named. Marks, not counts.",
      areas:[], towns:[["Dimona",[35.033,31.07]],["Arad",[35.213,31.26]],["Mitzpe Ramon",[34.801,30.61]]] }
  ],
  related:[{href:"../merged/#arad", t:"Arad on the map"},{href:"../merged/#mitzpe-ramon", t:"Mitzpe Ramon on the map"}],
  todo:["The community's own writings on who they are, in their words.","Official texts: the 1970 amendment, the residency decisions of the 1990s and 2003, the 2021 refusals, the 2025 ruling (court, date, wording).","Deportations of the 1970s and 1980s: how many, when; whether any was large enough for a removal stop.","Numbers by town, from an official count.","How Israeli rabbinic and state bodies have described the community, in their words."] },

/* ======================================================================= */
{ id:"beth-el", name:"Beth-El community", era:"1960s → today", color:"#6d8a8f",
  lede:"A closed community of German Protestants, most of them from Swabia, living at Zikhron Yaʿakov and a few other places. They came because they believe the people of Israel's return to the land has a part in God's plan and wished to stand beside it. They live communally, keep apart, and run a group of factories. They are not Jews and do not seek to convert anyone. This card is a first frame from one newspaper report; most of it is still to anchor.",
  domain:[1940, 2030],
  presence:[[1958,0],[1965,0.25],[1985,0.6],[2016,0.85],[2026,0.85]],
  phases:[{from:1958, to:2026, label:"Zikhron Yaʿakov"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"thin",
      text:"A German newspaper report of 2016 says the founder, Emma Berger, a former X-ray nurse from Korntal near Stuttgart, came with her Bible study group at the end of the 1950s, and died in 1984. The year the group settled at Zikhron Yaʿakov, and their own account of why, are still to quote. Source: Agnes Fazekas, Stuttgarter Zeitung, 21 January 2016; a newspaper report, not the community's own words." },
    names:{
      own:{ status:"thin", text:"Beth-El, “house of God” in Hebrew, also the name of their company, Beth-El Industries. A text of their own is still to quote." },
      others:[
        { n:"“the Germans”", orig:"", by:"neighbours in Zikhron Yaʿakov, in everyday speech", status:"general" }
      ] },
    where:{ status:"thin", text:"Zikhron Yaʿakov, where the community house and the main factory stand. A magazine for English speakers in Israel names Binyamina, Magen Shaul, the Golan and Haifa as well; those are still to check." },
    population:[
      { y:2016, label:"2016", value:"about 900", status:"estimate", how:"A newspaper's round figure; whether it counts Zikhron Yaʿakov alone or every branch is not said.", source:"Stuttgarter Zeitung, 21 January 2016", check:"no official count found" }
    ],
    ending:{ status:"general", text:"They are here. The same report says that in the early years neighbours took them for missionaries and threw stones, and that the community drew in on itself. Their standing in law (residence, citizenship, army service) is still to gather from sources.", anchors:[], views:[] }
  },
  events:[
    { y:1960, label:"The group arrives from Württemberg", kind:"arrive", map:"zikhron", status:"thin", text:"“End of the 1950s”, says the 2016 report. The exact year is still to anchor." },
    { y:1984, label:"The founder dies", kind:"event", status:"thin", text:"Emma Berger dies, by the same report." }
  ],
  places:[
    { label:"Today", y:2026, status:"thin", note:"Zikhron Yaʿakov is from the newspaper report. The other places are named in one magazine article and still to check.",
      areas:[], towns:[["Zikhron Yaʿakov",[34.954,32.571]],["Binyamina",[34.95,32.52]]] }
  ],
  related:[{href:"../merged/#zikhron", t:"Zikhron Yaʿakov on the map"},{href:"#templers", t:"German Templers, an earlier and unrelated German community"}],
  todo:["The community's own words about who they are and why they came.","The year of arrival and of settling at Zikhron Yaʿakov.","Where else members live, and how many.","Their standing in Israeli law; army service.","The early hostility and how relations changed, from both sides.","Two Israeli newspaper pieces (Haaretz 2009, TheMarker 2011) are named in our notes and still to open."] },

/* ======================================================================= */
{ id:"yemenite-jews", name:"Yemenite Jews", era:"1880s → today", color:"#4a6fa8",
  lede:"Jews from Yemen, who began coming to the land in the 1880s and came almost as a whole community in 1949–50. They are part of the Jewish people and are given a line here so that their coming can be seen. A thin first frame: one paragraph of the British handbook of 1922, with the rest general knowledge still to anchor.",
  domain:[1850, 2030],
  presence:[[1881,0],[1900,0.15],[1922,0.25],[1948,0.4],[1951,0.85],[2026,0.8]],
  phases:[{from:1881, to:1948, label:"Early arrivals"},{from:1949, to:2026, label:"After the airlift"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"anchor", text:"From 1881–82 in small groups, to Jerusalem and Jaffa and then to the farming villages; and in 1949–50 by air from Aden, some 50,000 people, in the operation known as “On Eagles' Wings” or “Magic Carpet”. The first is anchored by the British handbook; the second is general knowledge here, still to anchor.",
      anchors:[
        { orig:"“In the course of the last twenty years or so a number of these people have been returning to Palestine, which now numbers about 4,000 Yemenite Jews.”", trans:"", where:"H. C. Luke and E. Keith-Roach, The Handbook of Palestine (1922), pp. 52–53" }
      ] },
    names:{
      own:{ status:"general", text:"Teimanim, “Yemenites”, in Hebrew. Their own words are still to quote." },
      others:[
        { n:"Yemenite Jews", orig:"", by:"the British administration, 1922, which describes them as speaking “both Hebrew and Arabic”", status:"anchor", see:"the anchor under “When did they come?”" }
      ] },
    where:{ status:"general", text:"Before 1948: Jerusalem (Silwan and the new quarters), Jaffa and Tel Aviv (Kerem HaTeimanim), and quarters beside the farming villages, such as Shaʿarayim at Rehovot. After 1950: throughout Israel, with Rosh HaʿAyin as the best-known centre. General knowledge, still to anchor." },
    population:[
      { y:1922, label:"1922", value:"about 4,000", status:"anchor", how:"The British handbook's round figure.", source:"The Handbook of Palestine (1922), p. 53" },
      { y:1950, label:"1949–50", value:"Nothing gathered yet", status:"none", how:"The number flown in is usually given as about 50,000; a source is still to enter.", source:"" }
    ],
    ending:{ status:"general", text:"They are here.", anchors:[], views:[] }
  },
  events:[
    { y:1882, label:"The first groups arrive", kind:"arrive", map:"jerusalem", status:"general", text:"1881–82, to Jerusalem. General knowledge, anchor to come." },
    { y:1949, label:"The airlift from Aden", kind:"arrive", status:"general", text:"1949–50. General knowledge, anchor to come." }
  ],
  places:[
    { label:"Before 1948", y:1930, status:"general", note:"General knowledge, still to anchor.", areas:[], towns:[["Jerusalem (Silwan)",[35.237,31.77]],["Tel Aviv (Kerem HaTeimanim)",[34.767,32.068]],["Rehovot (Shaʿarayim)",[34.82,31.89]]] },
    { label:"Today", y:2026, status:"general", note:"Throughout Israel; Rosh HaʿAyin is the best-known centre.", areas:[], towns:[["Rosh HaʿAyin",[34.955,32.095]],["Rehovot",[34.81,31.895]],["Tel Aviv",[34.78,32.08]],["Jerusalem",[35.215,31.778]]] }
  ],
  related:[{href:"#jews", t:"Judeans → Jews"},{href:"#ethiopian-jews", t:"Ethiopian Jews"}],
  todo:["The first arrivals of 1881–82 in their own words; the Yemenites of Silwan and their leaving in 1929 and 1936–38.","The 1949–50 airlift: numbers and sources; the transit camps.","The missing children affair: the families' accounts and the state commissions' findings, each in its own words.","Whether this line should be drawn as a branch joining the Jews' line."] },

/* ======================================================================= */
{ id:"fsu-jews", name:"Jews from the former Soviet Union", short:"Jews from the former USSR", era:"1970s → today", color:"#3f6f9f",
  lede:"The largest immigration in Israel's history. A first wave came in the 1970s when the Soviet Union let some Jews leave; a far larger one from 1989, when it fell apart. They came as Jews and as the families of Jews: under Israel's Law of Return a spouse, child or grandchild comes too, so a growing share of the newcomers are not Jewish by religious law and are registered as having no religion.",
  domain:[1940, 2030],
  presence:[[1969,0],[1975,0.25],[1988,0.25],[1992,0.75],[2000,0.9],[2026,0.8]],
  phases:[{from:1971, to:1989, label:"The first wave"},{from:1989, to:2026, label:"The great immigration and after"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"anchor", text:"In two waves, as Israel's Central Bureau of Statistics tells it: from 1971, and from the end of 1989.",
      anchors:[
        { orig:"“In 1971, following the Leningrad Trials, the former USSR opened its gates to some people who wished to leave, and there was a wave of immigration from there to Israel.”", trans:"", where:"Israel Central Bureau of Statistics, Immigration to Israel 2007–2010 (publication 1483, 2012), Introduction, section 2.1" },
        { orig:"“Between 1990 and 2001, there was another large wave of immigration. During that period, 906,500 immigrants arrived in Israel. The vast majority (86%) were from countries that were formerly part of the USSR”", trans:"", where:"the same, section 2.1.4" }
      ] },
    names:{
      own:{ status:"general", text:"In Russian and Hebrew speech: “Russians” (rusim), Russian-speakers, olim from the Soviet Union; and by republic, among them Bukharan, Georgian and Mountain Jews, communities with long histories of their own. Their own words are still to quote." },
      others:[
        { n:"immigrants from the former USSR", orig:"", by:"Israel's Central Bureau of Statistics", status:"anchor", see:"the anchors under “When did they come?”" },
        { n:"“Others”", orig:"", by:"Israel's statistics, for those registered as neither Jewish nor Arab; since 1996 counted together with Jews as “Jews and Others”", status:"anchor",
          anchor:{ orig:"“the average population of Jews (up to 1995, inclusive) or the average population of Jews and Others (since 1996)”", trans:"", where:"Central Bureau of Statistics, Immigration to Israel 2007–2010, Introduction, definitions" } }
      ] },
    where:{ status:"general", text:"Across Israel's towns, in larger shares in Ashdod, Haifa, Beersheba, Bat Yam, Ashkelon, Netanya, Nazareth Illit (Nof HaGalil), Karmiel and Ariel. General knowledge, still to anchor with CBS locality tables." },
    population:[
      { y:2010, label:"1948–2010", value:"1,208,956 immigrants born in the former USSR, 39.3% of all immigrants to Israel", status:"anchor", how:"Official count of arrivals by country of birth. Arrivals, not residents: some later left.", source:"Central Bureau of Statistics, Immigration to Israel 2007–2010, Introduction, Table A" },
      { y:2015, label:"Share registered as Jews, by year of arrival", value:"96% in 1990, 72% in 1995, 45% in 2000, 41% in 2010, 37% in 2015", status:"anchor", how:"Official Israeli registration, as compiled by the demographer Mark Tolts. Jewish here means by religious law.", source:"M. Tolts, “A Half Century of Jewish Emigration from the Former Soviet Union: Demographic Aspects”, paper, Davis Center, Harvard, 20 Nov. 2019" },
      { y:2026, label:"Today", value:"Nothing entered yet", status:"none", how:"The number living in Israel now, and the arrivals since 2022, are still to enter from the CBS.", source:"" }
    ],
    ending:{ status:"general", text:"They are here, a large part of Israeli society, with a second generation born in the country. Some moved on to other countries; numbers still to gather.", anchors:[], views:[
      { who:"Mark Tolts, demographer (2019)", says:"Of those registered as non-Jews, few chose to be registered as Christians; most as having no religion.", status:"anchor" }
    ] }
  },
  events:[
    { y:1971, label:"The gates open", kind:"arrive", status:"anchor", text:"The first wave, after the Leningrad trials." },
    { y:1990, label:"The great immigration", kind:"arrive", status:"anchor", text:"Close to 200,000 arrive in 1990 and over 175,000 in 1991 (CBS)." },
    { y:2022, label:"A new wave after the invasion of Ukraine", kind:"arrive", status:"general", text:"From Russia and Ukraine. Figures to enter." }
  ],
  places:[
    { label:"Today", y:2026, status:"general", note:"Towns with large communities. General knowledge, still to anchor.", areas:[], towns:[["Ashdod",[34.65,31.8]],["Haifa",[34.99,32.82]],["Beersheba",[34.79,31.25]],["Bat Yam",[34.75,32.02]],["Ashkelon",[34.57,31.67]],["Netanya",[34.855,32.33]],["Nof HaGalil",[35.325,32.71]],["Karmiel",[35.3,32.915]],["Ariel",[35.19,32.105]]] }
  ],
  related:[{href:"#jews", t:"Jews"},{href:"#ethiopian-jews", t:"Ethiopian Jews"},{href:"#yemenite-jews", t:"Yemenite Jews"}],
  todo:["Their own voices: how people name themselves, in Russian and Hebrew.","CBS: residents today born in the former USSR; arrivals since 2022; locality tables.","Bukharan, Georgian and Mountain Jews as communities of their own.","The debate in Israel over those not Jewish by religious law: each side in its own words.","Emigration onward."] },

/* ======================================================================= */
{ id:"ethiopian-jews", name:"Ethiopian Jews", era:"1970s → today", color:"#3f6f9e",
  lede:"Jews from Ethiopia, the Beta Israel, who came to Israel from the late 1970s on, most of them in two airlifts in 1984–85 and 1991, and their children born here. They are part of the Jewish people and are given a line of their own here so that their coming and their numbers can be seen. A first frame: the numbers are from Israel's statistics bureau, the rest is general knowledge still to anchor.",
  domain:[1940, 2030],
  presence:[[1975,0],[1984,0.15],[1986,0.3],[1991,0.55],[2010,0.8],[2026,0.9]],
  phases:[{from:1975, to:2026, label:"In Israel"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"general", text:"A few came before the 1970s. After Israel's rabbinate and government recognised the community as Jews in the 1970s, thousands walked to Sudan and were flown out in 1984–85 (Operation Moses), and some 14,000 were flown from Addis Ababa in a day and a half in May 1991 (Operation Solomon). Immigration has gone on since: the statistics bureau counted 1,812 arrivals from Ethiopia in 2023. The decisions, the dates and the travellers' own accounts are still to anchor." },
    names:{
      own:{ status:"general", text:"Beta Israel, “the house of Israel”. A text of their own is still to quote." },
      others:[
        { n:"population of Ethiopian origin", orig:"", by:"Israel's Central Bureau of Statistics: people born in Ethiopia and Israeli-born with a father born there", status:"anchor", see:"the anchor under “How many were they?”" },
        { n:"Falasha", orig:"", by:"outsiders in Ethiopia and older European writing; the community counts it an insult", status:"general" }
      ] },
    where:{ status:"anchor", text:"Across Israel, most in the centre and the south.",
      anchors:[
        { orig:"“Approximately 64% of the population of Ethiopian origin lives in two main districts: about 37% live in the Central District and about 27% live in the Southern District. At the end of 2023, the urban locality with the highest number of residents of Ethiopian origin was Netanya (approximately 12,900 persons). However, the highest percentage of residents of Ethiopian origin out of the total population in a locality was found in Qiryat Mal’akhi (13.9%).”", trans:"", where:"Central Bureau of Statistics, Media Release 371/2024, 26 November 2024" }
      ] },
    population:[
      { y:2023, label:"End of 2023", value:"171,600", status:"anchor", how:"“Approximately 93,600 were born in Ethiopia, and 78,000 were Israeli-born with fathers born in Ethiopia.” A note adds 9,163 Israeli-born whose mother, but not father, was born in Ethiopia.", source:"Central Bureau of Statistics, Media Release 371/2024, 26 November 2024" }
    ],
    ending:{ status:"general", text:"They are here.", anchors:[], views:[] }
  },
  events:[
    { y:1984, label:"Operation Moses", kind:"arrive", status:"general", text:"Airlift from Sudan, November 1984 to January 1985. General knowledge, anchor to come." },
    { y:1991, label:"Operation Solomon", kind:"arrive", status:"general", text:"Airlift from Addis Ababa, May 1991. General knowledge, anchor to come." }
  ],
  places:[
    { label:"2023", y:2023, status:"anchor", note:"The two towns the statistics bureau names. The community lives in many more.", areas:[], towns:[["Netanya",[34.855,32.33]],["Kiryat Malakhi",[34.745,31.73]]] }
  ],
  related:[{href:"#jews", t:"Judeans → Jews"},{href:"#ethiopian-christians", t:"Ethiopian Christians, a different community"},{href:"../merged/#netanya", t:"Netanya on the map"}],
  todo:["The recognition of the 1970s, from the rulings themselves.","The journeys through Sudan in the travellers' own words, and the dead on the way.","The later immigration of the Falash Mura, and the argument about it, each side in its own words.","Whether this line should be drawn as a branch joining the Jews' line."] },

/* ======================================================================= */
{ id:"vietnamese", name:"Vietnamese", era:"1977 → today", color:"#a0624a",
  lede:"Refugees from Vietnam, the “boat people”, whom Israel took in between 1977 and 1979, and their children and grandchildren. About 360 came; more than half later moved on to Europe and North America. Those who stayed are Israeli citizens. It is one of the smallest communities on this page.",
  domain:[1960, 2030],
  presence:[[1977,0],[1979,0.6],[1990,0.4],[2026,0.35]],
  phases:[{from:1977, to:2026, label:"Jaffa and Bat Yam"}],
  ending:{ type:"here", label:"Still here; more than half moved on" },
  q:{
    came:{ status:"general", text:"In three groups between 1977 and 1979, by decision of Menachem Begin's government; the first were picked up at sea by an Israeli cargo ship. A journalist's report gives the total as about 360. The government decision and the refugees' own accounts are still to anchor.",
      anchors:[] },
    names:{
      own:{ status:"anchor", text:"A poet born in Israel to refugee parents puts it this way.",
        anchors:[
          { orig:"“I don't feel like a refugee. I'm the daughter of refugees.”", trans:"", where:"Vaan Nguyen, quoted by Simona Weinglass, “35 years on, where are Israel's Vietnamese refugees?”, The Times of Israel", check:"read through a page reader; date of the article not shown" }
        ] },
      others:[
        { n:"boat people", orig:"", by:"the world's press in the 1970s, for all who fled Vietnam by sea", status:"general" }
      ] },
    where:{ status:"thin", text:"Most of those who stayed live in or near Jaffa and Bat Yam, by the same report. Where the groups were first housed is still to gather." },
    population:[
      { y:1979, label:"Arrived 1977–1979", value:"about 360", status:"estimate", how:"A journalist's round figure.", source:"S. Weinglass, The Times of Israel" },
      { y:2012, label:"About 2012", value:"150–200, refugees and descendants", status:"estimate", how:"The estimate of a spokesman of Vietnam's embassy in Tel Aviv, as the same report gives it. No official count.", source:"S. Weinglass, The Times of Israel" }
    ],
    ending:{ status:"thin", text:"They are here, fewer than came. A researcher from the community told the reporter that more than half of the first refugees left, mostly for Europe and North America, to rejoin family. Nobody was sent away.", anchors:[], views:[] }
  },
  events:[
    { y:1977, label:"The first group arrives", kind:"arrive", status:"general", text:"Taken aboard an Israeli ship at sea and given refuge in Israel. General knowledge, anchor to come." }
  ],
  places:[
    { label:"Today", y:2026, status:"thin", note:"From one newspaper report.", areas:[], towns:[["Jaffa",[34.755,32.055]],["Bat Yam",[34.75,32.02]]] }
  ],
  related:[{href:"../merged/#jaffa", t:"Jaffa on the map"},{href:"#asylum-seekers", t:"Eritreans and Sudanese"}],
  todo:["The government decisions of 1977 and 1979.","The refugees' own accounts; the study by Sabine Huynh.","Where the groups were first settled (Ofakim, Afula and Sderot are named in general accounts).","A count today."] },

/* ======================================================================= */
{ id:"asylum-seekers", name:"Eritreans and Sudanese", era:"2006 → today", color:"#9a5a6e",
  lede:"People from Eritrea and Sudan who crossed the border from Egyptian Sinai, almost all between 2006 and 2012, and their children born here. They and aid organisations call them asylum seekers or refugees; the state's term is “infiltrators”. Most live in south Tel Aviv, with communities in other towns. A first frame from the Population and Immigration Authority's own figures.",
  domain:[1990, 2030],
  presence:[[2005,0],[2008,0.3],[2012,1],[2018,0.6],[2026,0.3]],
  phases:[{from:2006, to:2012, label:"Crossing from Sinai"},{from:2012, to:2026, label:"After the border fence"}],
  ending:{ type:"here", label:"Still here; many have left" },
  q:{
    came:{ status:"anchor", text:"On foot across the Egyptian border. The Authority counts 64,932 entries up to the end of 2025, of them 64,221 across the Egyptian border. The crossings all but stopped once the border fence was finished in 2012–13; that is general knowledge here, and the year-by-year table is still to enter.",
      anchors:[
        { orig:"נכנסו עד 31.12.2025 … גבול מצרים 64,221 … סה\"כ 64,932", trans:"Table 2, “Infiltrators who entered Israel, by place and time of entry”: entered up to 31 December 2025, across the Egyptian border 64,221; total 64,932.", where:"Population and Immigration Authority, נתוני זרים בישראל (Data on foreigners in Israel), edition 3/2026, October 2026, table 2", check:"figures read from the table's text layer; column order to re-check against the printed table" }
      ] },
    names:{
      own:{ status:"general", text:"By country and people: Eritreans, most of them Tigrinya speakers; Sudanese, many from Darfur. Together, asylum seekers or refugees. Their own words are still to quote." },
      others:[
        { n:"infiltrators", orig:"מסתננים", by:"the State of Israel, in law and in its statistics", status:"anchor", see:"the Authority's report, where every table uses the word" },
        { n:"asylum seekers", orig:"", by:"the UN refugee agency and aid organisations", status:"general" }
      ] },
    where:{ status:"general", text:"South Tel Aviv above all; also Eilat, Arad, Ashdod, Petah Tikva and Jerusalem. General knowledge, still to anchor with figures by town." },
    population:[
      { y:2026, label:"30 September 2026", value:"17,082", status:"anchor", how:"Eritrea 13,035 (76%), Sudan 1,746 (10%), the rest of Africa 1,967, the rest of the world 334. The Authority notes the figure leaves out children born in Israel and those given resident status.", source:"Population and Immigration Authority, Data on foreigners in Israel, edition 3/2026, table 3", check:"column order to re-check against the printed table" },
      { y:2012, label:"The peak", value:"Nothing gathered yet", status:"none", how:"The figure for 2012–13 is still to enter from the Authority's older reports.", source:"" }
    ],
    ending:{ status:"anchor", text:"They are here, in falling numbers. No mass deportation has taken place; a government plan of 2018 to send people to third countries was not carried out. Many have left under “voluntary departure” arrangements or been resettled in other countries: the Authority counts 1,469 who left of their own will in the first nine months of 2026, 1,195 of them Eritreans. Whether such departures are free is disputed between the state and aid organisations; each side's words are still to gather. For that reason there is no removal stop.",
      anchors:[
        { orig:"מסתננים שעזבו מרצון מתחילת 2026 … 1,469", trans:"“Infiltrators who left of their own will since the beginning of 2026: 1,469.”", where:"Population and Immigration Authority, Data on foreigners in Israel, edition 3/2026, summary table and table 4" }
      ], views:[] }
  },
  events:[
    { y:2012, label:"The border fence", kind:"event", status:"general", text:"The fence along the Egyptian border is completed and the crossings all but stop. General knowledge, anchor to come." },
    { y:2018, label:"A plan to send people to third countries", kind:"event", status:"general", text:"Announced and then abandoned. General knowledge; the government's and the opponents' words are still to gather." }
  ],
  places:[
    { label:"Today", y:2026, status:"general", note:"General knowledge, still to anchor with figures by town.", areas:[], towns:[["Tel Aviv",[34.775,32.058]],["Eilat",[34.95,29.557]],["Arad",[35.21,31.26]]] }
  ],
  related:[{href:"../merged/#tel-aviv", t:"Tel Aviv on the map"},{href:"#migrant-workers", t:"Migrant workers"}],
  todo:["Numbers year by year, and the peak.","Their own accounts of the journey through Sinai.","The Holot detention centre (2013–2018) and the court rulings.","“Voluntary departure”: the state's account and the aid organisations' account.","The 2018 plan and why it was dropped.","Children born here: how many, and their standing."] },

/* ======================================================================= */
{ id:"migrant-workers", name:"Migrant workers", era:"1990s → today", color:"#6f7f5a",
  lede:"People from Thailand, the Philippines, India, Sri Lanka, China, Moldova and many other countries who come on work permits, for farms, building sites and above all the care of the old and the sick. Most stay some years and go home, so the faces change while the community stays; some have lived here for decades, and children have been born and raised here. They are not one people, and they are given a line so that a quarter of a million residents of the land are not left off the page.",
  domain:[1970, 2030],
  presence:[[1990,0],[1995,0.3],[2002,0.6],[2023,0.6],[2026,1]],
  phases:[{from:1990, to:2026, label:"On work permits"}],
  ending:{ type:"here", label:"Still here" },
  q:{
    came:{ status:"general", text:"In numbers from the early 1990s, when the government began granting permits for foreign workers in place of Palestinian workers from the West Bank and Gaza. The numbers rose sharply again after October 2023. Both are general knowledge here; the government decisions are still to anchor." },
    names:{
      own:{ status:"general", text:"By country: Thais, Filipinos, Indians and so on. Their own words are still to quote." },
      others:[
        { n:"foreign workers", orig:"עובדים זרים", by:"the State of Israel, in law and in its statistics", status:"anchor", see:"the anchor under “How many were they?”" }
      ] },
    where:{ status:"general", text:"Farm workers live in the villages of the Arava, the Negev and the valleys; care workers live in the homes of the people they look after, throughout the country; south Tel Aviv is the centre of community life. General knowledge, still to anchor." },
    population:[
      { y:2026, label:"30 September 2026", value:"223,921 with valid permits; 42,626 without", status:"anchor", how:"The Authority's count of “legal” and “illegal” foreign workers, the second being those whose permits have lapsed. It does not include tourists who overstayed.", source:"Population and Immigration Authority, נתוני זרים בישראל (Data on foreigners in Israel), edition 3/2026, October 2026, summary table and table 5" },
      { y:2026, label:"By country", value:"Nothing gathered yet", status:"none", how:"This edition of the report gives workers by branch, not by country. Still to enter.", source:"" }
    ],
    ending:{ status:"general", text:"They are here. A permit is for a set number of years and tied to an employer, and those who overstay can be deported one by one; there has been no mass removal, so there is no removal stop. Deportations of workers' children raised in Israel have been fought over more than once, and each side's words are still to gather.", anchors:[], views:[] }
  },
  events:[
    { y:2023, label:"7 October 2023", kind:"event", status:"general", text:"Thai and other farm workers were among those killed and taken hostage in the attack on the communities near Gaza. General knowledge; numbers and sources are still to enter." }
  ],
  places:[
    { label:"Today", y:2026, status:"general", note:"Where community life is most visible; care workers live throughout the country. General knowledge, still to anchor.", areas:[], towns:[["Tel Aviv",[34.775,32.058]],["The Arava farms",[35.2,30.6]]] }
  ],
  related:[{href:"#asylum-seekers", t:"Eritreans and Sudanese"}],
  todo:["Numbers by country and by branch, year by year.","The government decisions of the 1990s and of 2023–24.","Workers' own words.","Children of migrant workers: the 2006 and 2010 decisions and the deportation disputes.","Thai workers killed and taken hostage on 7 October 2023, from sources.","Palestinian day workers from the West Bank and Gaza are a different matter and belong with the Arabs' line."] }
];

// Peoples on Zev's list not yet worked through. Shown as rows with no band, so nothing is drawn before it is researched.
window.PEOPLES_NEXT = [
];

// Peoples of the old stories (giants of long ago). Shown where the stories place them, off the time line.
// Tone (Zev, 20 Dec 2026): do not lecture ("this is not history"); say what scholars compare the stories to, and leave it there.
window.PEOPLES_LEGEND = [
  { id:"anakim", name:"Anakim", color:"#6f6a8a",
    lede:"Giants of the hill country in the stories of the conquest, descended in the telling from the Nephilim. The stories place them at Hebron and the towns near it. Scholars compare them to the giants and demigods of Greek and ancient Near Eastern myth.",
    anchors:[
      { orig:"וְשָׁם רָאִינוּ אֶת־הַנְּפִילִים בְּנֵי עֲנָק מִן־הַנְּפִלִים וַנְּהִי בְעֵינֵינוּ כַּחֲגָבִים", trans:"“And there we saw the Nephilim, the sons of Anak, who come of the Nephilim; and we were in our own sight as grasshoppers…”", where:"Numbers 13:33 (JPS 1917)" },
      { orig:"וַיַּכְרֵת אֶת־הָעֲנָקִים מִן־הָהָר מִן־חֶבְרוֹן מִן־דְּבִר מִן־עֲנָב", trans:"“…and cut off the Anakim from the hill-country, from Hebron, from Debir, from Anab…”", where:"Joshua 11:21 (JPS 1917)" }
    ],
    places:[{ label:"In the stories", y:0, status:"story", style:"bible", note:"Where the stories place them: the hills around Hebron.",
      areas:[[[34.93,31.36],[35.2,31.36],[35.22,31.62],[34.95,31.62]]], towns:[["Hebron",[35.099,31.531]]] }] },
  { id:"rephaim", name:"Rephaim", color:"#6f6a8a",
    lede:"In the Bible both a name for giant peoples of long ago east of the Jordan and a word for the shades of the dead. The stories make Og of Bashan the last of them and point to his great bed in Rabbah of the Ammonites. Scholars set them beside the heroes and giants of ancient Near Eastern and Greek myth.",
    anchors:[
      { orig:"כִּי רַק־עוֹג מֶלֶךְ הַבָּשָׁן נִשְׁאַר מִיֶּתֶר הָרְפָאִים הִנֵּה עַרְשׂוֹ עֶרֶשׂ בַּרְזֶל הֲלֹה הִוא בְּרַבַּת בְּנֵי עַמּוֹן", trans:"“For only Og king of Bashan remained of the remnant of the Rephaim; behold, his bedstead was a bedstead of iron; is it not in Rabbah of the children of Ammon?”", where:"Deuteronomy 3:11 (JPS 1917)" }
    ],
    places:[{ label:"In the stories", y:0, status:"story", style:"bible", note:"Where the stories place them: Bashan, with Og's bed at Rabbah (Amman). Still to add after checking: the rpum of the texts from Ugarit.",
      areas:[[[35.75,32.7],[36.4,32.7],[36.45,33.2],[35.8,33.2]]], towns:[["Rabbah (Amman)",[35.934,31.955]]] }] }
];
