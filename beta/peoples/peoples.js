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
      ] },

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

  related:[
    { t:"Names page: Philistia → Palaistinē → Palestine", href:"../names/" },
    { t:"Main map: Ashkelon, 604 BCE", href:"../merged/#bab586/ashkelon" }
  ],
  todo:["The 10th-century abandonment of Philistia's villages: quote the explanations other than Faust and Farber's (and the dating dispute), each in its holders' words; ask whether a flight or forced move of the “Avvim” should be a removal stop.",
    "Babylonian ration tablets naming people of Ashkelon in Babylon (Weidner 1939): read and quote.",
    "A second population estimate (e.g. from the Ashkelon or Ekron excavators), to give a range.",
    "Quote the two scholarly views on acculturation in their authors' own words.",
    "The Egyptian text of Medinet Habu pl. 46 (only the translation is given)."
  ] },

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
  ] }
];

// Peoples on Zev's list not yet worked through. Shown as rows with no band, so nothing is drawn before it is researched.
window.PEOPLES_NEXT = [
  { name:"Israelites", era:"Iron Age", hint:"Held for careful work. An identity that more than one later people claims: both Judeans and Samaritans consider themselves Israel." },
  { name:"Judeans / Jews", era:"Iron Age → today", hint:"Held for careful work. Overlaps with Israelites; when “Judean” becomes “Jew” is argued among scholars." },
  { name:"Samaritans", era:"Persian period → today", hint:"Held for careful work. They call themselves Israelites and “keepers” (Shamerim); others named them after Samaria. Still here." },
  { name:"Greeks of the classical period", era:"Classical", hint:"Settlers and soldiers versus local people who took up Greek ways: who counts as a Greek? Research under way." },
  { name:"Romans", era:"Roman period", hint:"Soldiers, officials and colonists (Caesarea, Aelia Capitolina, the legions' camps), as against local people who became Roman citizens. Who counts as a Roman, and what became of them." },
  { name:"Armenians", era:"Late antiquity → today", hint:"A community in Jerusalem since late antiquity, with its own quarter; later arrivals after 1915. Still here." },
  { name:"Arabs", era:"Antiquity → today", hint:"Held for careful work. What they have called themselves in each period, and when “Palestinian” comes to mark them off from other Arabs. That last question has its own research track, and nothing on it appears here before it is reviewed." },
  { name:"Druze", era:"Medieval → today", hint:"A closed community since c. 1043 CE; call themselves al-Muwaḥḥidūn. When they reached Galilee, the Carmel and the Golan. Research under way (the Carmel villages are already on the main map at Daliyat al-Karmil)." },
  { name:"Christians of Byzantine times", era:"Byzantine period", hint:"Greek- and Aramaic-speaking, and the majority of the land's people in late antiquity. To research: who they were by descent and language, and what became of them after the Arab conquest." },
  { name:"Ghassanid Arabs", era:"Byzantine period", hint:"Christian Arab allies of Byzantium on the desert edge. To research." },
  { name:"Georgians", era:"Byzantine period → Ottoman", hint:"A monastic community in and around Jerusalem. To research." },
  { name:"Arab tribes of the conquest", era:"Early Islamic", hint:"Judham, Lakhm and the other tribes settled in the districts of Filastin and al-Urdunn. Each tribe to be named from the sources." },
  { name:"Persians", era:"Early Islamic", hint:"Persian garrisons and settlers in the early Islamic towns. To research." },
  { name:"Franks (Latins)", era:"Crusader period", hint:"Western Christians of the Crusader kingdom; their expulsions and departures are already removal stops on the main map." },
  { name:"Italian merchant colonies", era:"Crusader period", hint:"Venetians, Genoese and Pisans with their own quarters in Akko and Tyre." },
  { name:"Kurds", era:"Ayyubid period on", hint:"Came with Saladin's armies; later families and quarters in the towns. To research." },
  { name:"Mamluks", era:"Mamluk period", hint:"A ruling military class brought from outside, first Turkic and later Circassian. Whether they count as a people of the land is itself a question." },
  { name:"Turkmen", era:"Mamluk → Ottoman", hint:"Tribes settled on the plains by the sultans. To research." },
  { name:"Maghrebis", era:"Ayyubid period → 1967", hint:"North Africans of Jerusalem's Moroccan (Mughrabi) Quarter; its removal in 1967 is a stop on the main map." },
  { name:"Bedouin tribes", era:"Antiquity → today", hint:"Each tribe and confederation in its own right, with its range by period. The modern removals are stops on the main map." },
  { name:"Dom", era:"Ottoman → today", hint:"The Domari-speaking community of Jerusalem and other towns. To research." },
  { name:"Egyptian settlers", era:"19th century", hint:"Families who came under Ibrahim Pasha in the 1830s. To research." },
  { name:"Algerians", era:"19th century", hint:"Followers of Abd al-Qadir settled in Galilee. To research." },
  { name:"Bosnians", era:"Late Ottoman", hint:"Muslim refugees settled at Caesarea in the 1880s; on the main map at Caesarea." },
  { name:"African Muslims of Jerusalem", era:"Ottoman → today", hint:"A community beside the Haram. To research." },
  { name:"German Templers", era:"1868 → 1940s", hint:"Colonies at Haifa, Jaffa, Sarona and Jerusalem; deported by the British. A likely removal stop." },
  { name:"Bahá'ís", era:"1868 → today", hint:"Centred on Akko and Haifa. To research." },
  { name:"Ahmadiyya", era:"1920s → today", hint:"The community of Kababir on the Carmel. To research." },
  { name:"Christian churches", era:"Late antiquity → today", hint:"Copts, Ethiopians, Maronites, Syriac Christians. Religious communities cut across peoples, so how they are shown waits for the two-level design." },
  { name:"Yemenite Jews", era:"1880s → today", hint:"Arrivals from the 1880s and the airlift of 1949–50. A group within the Jews, to be shown at the finer level of the two-level design." },
  { name:"Jews from the former Soviet Union", era:"1970s → today", hint:"The large immigration of the 1970s and after 1989, including family members who are not Jewish by religious law. Numbers and how people name themselves to research." },
  { name:"Ethiopian Jews (Beta Israel)", era:"1980s → today", hint:"The airlifts of 1984 and 1991 and later arrivals. Their own name and others' names for them to research." },
  { name:"Asylum seekers from Eritrea and Sudan", era:"2000s → today", hint:"People who crossed from Sinai, mostly between 2006 and 2012, living largely in south Tel Aviv. Numbers, religion by country of origin, legal status and departures all to check at the source before anything is written." },
  { name:"Migrant workers (Thai, Filipino)", era:"1990s → today", hint:"Farm workers and carers on work visas. People living and working here today, shown so that small communities are not left out; individuals come and go on visas, the communities stay. Numbers and sources to check." }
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
