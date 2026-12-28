// Amman / Rabbath Ammon / Philadelphia / ʿAmmān: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// Anchors from Grok's report (holylandatlas-research/reports/amman, 11 Dec 2026), applied 11 Dec. Never fill quotes in from memory.
// No removal stop: no population removed FROM Amman was found (Circassians and 1948 refugees were settled here; September 1970 was a war).
// East of the Jordan, today Jordan's capital. The ancient city is the Citadel hill and the valley below it. Resettled in 1878
// by Circassians (themselves expelled from the Caucasus); Palestinian refugee camps from 1948/1955 and 1967.
(function(){

const STOPS = [
  {name:"Bronze Age", from:-1650, to:-1200, ruler:"A local town; no ruler's name is known", tint:"#e6d3b0", note:"A fortified town stands on the Citadel hill in the Middle Bronze Age. About 2 km east, on the old airport, stood a Late Bronze building with many imported wares."},
  {name:"Ammonite", from:-1200, to:-582, ruler:"The kingdom of Ammon (a vassal of Assyria from the 8th c. BCE)", tint:"#cba3b3", note:"Rabbah, ‘Rabbath of the Ammonites’, is the capital of the kingdom of Ammon. The Bible tells of David's general Joab besieging it. Ammonite inscriptions and stone statues of its kings were found on the Citadel."},
  {name:"Babylonian and Persian", from:-582, to:-332, ruler:"The Neo-Babylonian, then the Persian Empire", tint:"#c9b59e", note:"Josephus, writing some 670 years later, dates Babylon's conquest of Ammon to 582 BCE; no text of the time confirms it. Ammon is ruled by Babylon, then Persia. The Tobiad family rules the region for the Persians and later the Ptolemies."},
  {name:"Hellenistic", from:-332, to:-63, ruler:"The Ptolemies, then the Seleucids, then local rulers", tint:"#b7c8c0", note:"Ptolemy II Philadelphus (285–246 BCE) refounds the city as Philadelphia."},
  {name:"Roman", from:-63, to:330, ruler:"Rome (the Decapolis; the province of Arabia from 106 CE)", tint:"#b9c79c", note:"Philadelphia is one of the cities of the Decapolis, then part of the province of Arabia. A theatre for some 6,000 people, a nymphaeum, a colonnaded street and the Temple of Hercules on the Citadel are built in the 2nd century."},
  {name:"Byzantine", from:330, to:635, ruler:"The Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"A Christian city with a bishop and churches, among them a basilica on the Citadel."},
  {name:"Umayyad", from:635, to:750, ruler:"The Rashidun, then the Umayyad caliphate", tint:"#c9d6a6", note:"ʿAmmān is the chief town of the Balqa district. The Umayyads build a palace complex, a mosque and a large cistern on the Citadel; an earthquake in 749 damages the city."},
  {name:"Abbasid to Mamluk", from:750, to:1516, ruler:"The Abbasids, Fatimids, Ayyubids, then the Mamluks", tint:"#cfc59e", note:"In 985 ʿAmmān is still a market town at the centre of a farming district. Then it declines; by the 14th century it is a ruin, and the Mamluks govern the Balqāʾ from Ḥusbān."},
  {name:"Ottoman", from:1516, to:1921, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"For three centuries the ruins are visited by Bedouin and travellers. About 1878–79 Circassian refugees, driven from the Caucasus by Russia, are settled by the Ottomans in the ruins; the Hejaz Railway station opens in 1903."},
  {name:"Emirate of Transjordan", from:1921, to:1946, exactFrom:true, ruler:"Emir Abdullah, under the British Mandate", tint:"#d8b4b4", note:"On 2 March 1921 Abdullah ibn al-Husayn makes Amman his headquarters, then the capital of the new Emirate of Transjordan in 1921. The town grows around the Roman theatre and the Husseini mosque."},
  {name:"Kingdom of Jordan", from:1946, to:2026, ruler:"The Hashemite Kingdom of Jordan", tint:"#b4c6e0", note:"Amman is the capital of independent Jordan from 1946. Palestinian refugees of 1948 and 1967 settle in it and in camps such as al-Wihdat (1955). It grows to some 4 million people."}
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

const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";
const PERIOD_ANCHORS = [
  {site:"airport", status:"draft",
   shows:"Imported pottery found near the old airport shows people here in touch with the wider world between Middle Bronze II and the end of the Late Bronze Age.", claim:"People lived on the Citadel hill in the Bronze Age, and about 2 km east of today's centre stood a small Late Bronze building with many imported wares, found in 1955 when the old airport was levelled. What it was is debated.",
   quote:"The finds clearly indicate that it covers the period Middle Bronze II to end of Late Bronze, and it is the first time in East Jordan that these imported wares have been found in quantity.",
   where:"‘Excavations in Jordan, 1953–1954’, Annual of the Department of Antiquities of Jordan 3 (1956), p. 80 (the first report; dig directed by Mohamad Mustafa Saleh). It calls the building ‘an important small temple … in a curiously isolated position in the middle of a flat plain some 2 kilometres east from the centre of Amman’.",
   more:["J. B. Hennessy dug it again: ‘Excavation of a Late Bronze Age Temple at Amman’, PEQ 98 (1966) 155–162 (not yet read).", "No free excavation report on the Middle Bronze town on the Citadel has been found yet; the Bronze Age Citadel spot rests on scholarly consensus."],
   alt:"What the building was (as summarised by G. Mumford, 2015, p. 90; the works themselves not yet read): a temple (Harding 1958; Hankey 1995), a fire temple (Wright 1966), a temple of human sacrifice (Hennessy 1966), a centre of a tribal league (Campbell and Wright 1969), a Hittite-style mortuary complex (Herr 1983), or a watchtower (Fritz 1971; Burke 2007)."},
  {site:"citadel", status:"draft",
   photo:{src:FP+"Amman_Citadel_inscription_in_the_Jordan_Archaeological_Museum.jpg?width=960", find:true, caption:"The Amman Citadel inscription, in Ammonite, found in 1961 in the Iron Age level by the city's fortification (Jordan Archaeological Museum, J 9000).", credit:"Onceinawhile, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Amman_Citadel_inscription_in_the_Jordan_Archaeological_Museum.jpg"},
   shows:"An inscription in the Ammonites' own language, found on the Citadel, speaks in the name of their god Milkom. The Bible calls Rabbah their royal city.", claim:"Rabbah, ‘Rabbath of the Ammonites’, was the royal city of Ammon on the Citadel hill. Its Iron Age fortification and an inscription in the Ammonite language were found there; the Bible tells of Joab and David taking ‘the royal city’.",
   quote:"[מ]לכם בנה לך מבאת סבבת", rtl:"he",
   trans:"[Mi]lkom has built for you entrances round about", transNote:"line 1, Horn's reading and translation, in square Hebrew letters",
   where:"The Amman Citadel inscription: S. H. Horn, ‘The Amman Citadel Inscription’, ADAJ 12–13 (1967–68), pp. 81–83 (‘A date in the early 8th century B.C. seems to be conservative’, p. 83).",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with 2 Samuel 12:26 on Sefaria, 28 Dec 2026.", quote:"וַיִּלָּחֶם יוֹאָב בְּרַבַּת בְּנֵי עַמּוֹן וַיִּלְכֹּד אֶת־עִיר הַמְּלוּכָה", rtl:"he", trans:"Now Joab fought against Rabbah of the children of Ammon, and took the royal city",
     role:"tradition", where:"2 Samuel 12:26 (JPS 1917, from Sefaria); David then takes the city (12:29)."}],
   more:["Milkom is the god of the Ammonites."],
   alt:"How to read line 1: Horn (1967–68) reads it as a statement (‘Milkom has built for you’); K. P. Jackson (1983, p. 10) as an address to the god (‘Milkom, build for yourself’); W. J. Fulco (BASOR 230, 1978) ‘he has constructed for you the precinct entrances’ (as cited; not yet read)."},
  {site:"citadel", status:"draft",
   shows:"Josephus says that Nebuchadnezzar made war on the Ammonites. He wrote more than six hundred years afterwards.", checked:"28 Dec 2026", state:"The Greek compared with the Perseus text of the Antiquities, 28 Dec 2026.", claim:"Josephus, writing about 670 years later, says that in Nebuchadnezzar II's 23rd year (582/1 BCE) he made war on the Ammonites and brought them under his rule; no Babylonian text found so far says so. Ammon then belonged to Babylon and later Persia. In Nehemiah's time an Ammonite official, Tobiah, served the Persians in the region.",
   quote:"στρατεύει Ναβουχοδονόσορος ἐπὶ τὴν κοίλην Συρίαν, καὶ κατασχὼν αὐτὴν ἐπολέμησε καὶ Μωαβίταις καὶ Ἀμμανίταις",
   trans:"[in the twenty-third year of his reign] he made an expedition against Celesyria; and when he had possessed himself of it, he made war against the Ammonites and Moabites", transNote:"English of W. Whiston",
   role:"later", where:"Josephus, Antiquities 10.181–182 (Greek ed. Niese). The 23rd year of Nebuchadnezzar is 582/1 BCE. Josephus says the Ammonites were made subjects, not that they were deported.",
   more:["Nehemiah 2:10 names ‘Tobiah the servant, the Ammonite’."],
   alt:""},
  {site:"citadel", status:"draft",
   shows:"In 218 BCE Antiochus III besieged the city on its hill. Polybius still calls it by its old name, Rabbatamana.", claim:"Under the Ptolemies the city was renamed Philadelphia. In 218 BCE the Seleucid king Antiochus III besieged it, still called Rabbatamana, on its hill and took it by cutting the passage to its water.",
   quote:"πυνθανόμενος εἰς τὰ Ῥαββατάμανα τῆς Ἀραβίας … προσεστρατοπέδευσε τοῖς βουνοῖς, ἐφʼ ὧν κεῖσθαι συμβαίνει τὴν πόλιν",
   trans:"hearing that … [the enemy] were concentrated at Rabbatamana in Arabia … he pitched his camp at the foot of the high ground on which that city stands", transNote:"English of E. S. Shuckburgh (1889)",
   where:"Polybius, Histories 5.71. A prisoner showed the besiegers ‘the underground passage through which the besieged were accustomed to descend to fetch water’; Antiochus then left a garrison under Nicarchus.",
   more:["The name Philadelphia, after Ptolemy II Philadelphus (285–246 BCE), is attested in the Zenon papyri (to quote)."],
   alt:""},
  {site:"citadel", status:"draft",
   photo:{src:FP+"Temple_of_Hercules,_Amman,_Jordan3.jpg?width=960", find:true, caption:"The Temple of Hercules on the Citadel, 2nd century CE.", credit:"Diego Delso, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Temple_of_Hercules,_Amman,_Jordan3.jpg"},
   shows:"The city's own coins call its people Philadelphians, and Pliny lists it in the Decapolis. The temple in the photo stands on the Citadel.", claim:"Under Rome Philadelphia was one of the cities of the Decapolis and counted its years from Pompey's conquest of 63 BCE; by 138 CE it belonged to the province of Arabia. The Temple of Hercules and the theatre belong to the 2nd century.",
   quote:"ΦΙΛΑΔΕΛΦΕΩΝ ΚΟΙΛΗΣ ΣΥΡΙΑΣ", trans:"(coin) of the Philadelphians of Coele-Syria",
   where:"Legend of the city's coins: G. F. Hill, Catalogue of the Greek Coins of Arabia, Mesopotamia and Persia (British Museum, 1922), p. xxxix, pl. VI. Hill: the city ‘continued … to employ the Pompeian era of 63 B.C. at least as late as A.D. 164–5’.",
   also:[{quote:"Iungitur ei latere Syriae Decapolitana regio … Damascum …, Philadelphiam, Rhaphanam", trans:"On the side of Syria … is the region of Decapolis … Damascus …, Philadelphia, and Rhaphana", transNote:"English of Bostock and Riley (1855)",
     where:"Pliny the Elder, Natural History 5.74."}],
   more:["Kyrion, bishop of Philadelphia, attended the Council of Nicaea in 325 (Patrum Nicaenorum nomina, ed. Gelzer et al., 1898, p. 64: ‘Κυρίων Φιλαδελφείας’).", "The temple's dedicatory inscription (161–166 CE, governor Geminius Marcianus) is still to quote."],
   alt:""},
  {site:"citadel", status:"draft",
   photo:{src:FP+"Byzantine_Church,_Amman_Citadel,_Jordan1.jpg?width=960", find:true, caption:"The Byzantine church on the Citadel.", credit:"Diego Delso, CC BY-SA 3.0, via Wikimedia Commons", href:C+"Byzantine_Church,_Amman_Citadel,_Jordan1.jpg"},
   shows:"Around 390 Jerome explained to his readers that Amman was now called Philadelphia and was a famous city of Arabia.", claim:"In the Byzantine period Philadelphia was a well-known city of the province of Arabia, with a bishop and churches; a church stood on the Citadel among the Roman buildings.",
   quote:"Amman quae nunc Filadelfia, urbs Arabiae nobilis", trans:"Amman, which is now Philadelphia, a famous city of Arabia",
   where:"Jerome's Latin version of Eusebius' Onomasticon (about 390), ed. Klostermann (1904), p. 17. Eusebius' Greek (p. 16): ‘ἡ νῦν Φιλαδελφία, πόλις ἐπίσημος τῆς Ἀραβίας’.",
   more:["A bishop of Philadelphia at the Council of Chalcedon (451) is still to quote."],
   alt:""},
  {site:"citadel", status:"draft",
   photo:{src:FP+"Umayyad_Palace_-_Entrance_Hall.jpg?width=960", find:true, caption:"The domed entrance hall of the Umayyad palace on the Citadel.", credit:"andryn2006, CC BY-SA 2.0, via Wikimedia Commons", href:C+"Umayyad_Palace_-_Entrance_Hall.jpg"},
   shows:"A domed hall still stands from the governor's palace on the Citadel. Its excavators date the complex to the Umayyads.", claim:"Under the Umayyads ʿAmmān was the chief town of the Balqāʾ. On the Citadel they built a palace complex, the seat of a governor, with a mosque, a domed hall and a cistern.",
   quote:"Certainly we are dealing with a splendid architectural complex of the Umayyad period which corresponds with the idea of an integrated city palace or ‘Dar-al-Imara’. This complex, which was surely both the residence of an emir or governor and the seat of administration, was constructed by taking advantage of a number of pre-existing buildings.",
   where:"A. Almagro and E. Olávarri, ‘A New Umayyad Palace at the Citadel of Amman’, Studies in the History and Archaeology of Jordan I (1982), p. 305. The excavation report itself.",
   more:["Of the domed building they write (p. 306) that it ‘is probably a great vestibule or waiting room where people would wait to be received in audience’.", "A. Northedge, Studies on Roman and Islamic ʿAmmān I (1992; not yet read)."],
   alt:""},
  {site:"citadel", status:"draft",
   shows:"In 985 ʿAmmān had a busy market, a fine mosque and rich farmland around it.", claim:"In 985 ʿAmmān was still a living market town with a fine mosque, the centre of a rich farming district. By the 14th century it was a ruin; under the Mamluks the seat of the Balqāʾ district was Ḥusbān.",
   quote:"وعَمّان على سيف البادية ذات قرى ومزارع رستاقها البلقاء معدن للحبوب والاغنام … ولها جامع ظريف بطرف السوق … وقصر جالوت على جبل يطلّ عليها", rtl:"ar",
   trans:"Amman, lying on the border of the desert, has round it many villages and cornfields. The Balka district … is rich in grain and flocks … In the city near the market-place stands a fine mosque … The Castle of Goliath is on the hill overhanging the city", transNote:"English of G. Le Strange (1890), pp. 391–392",
   where:"Al-Muqaddasī, Aḥsan al-taqāsīm (985), ed. de Goeje (1877), p. 175. ‘The Castle of Goliath’ is the Citadel.",
   more:["Abū l-Fidāʾ (1321): ‘It is a very ancient town, and was ruined before the days of Islam’ (Le Strange 1890, p. 393; the Arabic still to see).", "Al-Qalqashandī (d. 1418), quoting Abū l-Fidāʾ: ‘ومدينة هذا العمل حسبان’ (‘the town of this district is Ḥusbān’), Ṣubḥ al-aʿshā IV, p. 110."],
   alt:""},
  {site:"theatre", status:"draft",
   photo:{src:FP+"East_of_the_Jordan_and_Dead_Sea._Theatre_at_Amman_LOC_matpc.01713.jpg?width=960", find:true, caption:"The Roman theatre of Amman, about 1900.", credit:"American Colony / Matson Collection, Library of Congress, public domain, via Wikimedia Commons", href:C+"East_of_the_Jordan_and_Dead_Sea._Theatre_at_Amman_LOC_matpc.01713.jpg"},
   shows:"In 1812 Burckhardt described only ruins. Around 1879 Oliphant met Circassian refugees who had been settled among them a few months before.", claim:"For centuries the ruins were empty, visited by Bedouin and a few travellers. About 1878–79 the Ottoman government settled Circassian refugees, driven from the Caucasus by Russia, among the ruins; they lived in the caves, old tombs and even the theatre.",
   quote:"Here we were quickly surrounded by a group of Circassians who have been settled by the order of the Government amidst these ruins. … They said that 500 of them had arrived here about three months previously, but that the majority had speedily become discontented with their prospects and had gone away; —150, including women and children, were all that remained",
   where:"L. Oliphant, The Land of Gilead (1880), pp. 251–252 (a visit in spring, probably 1879).",
   also:[{quote:"…to the ruins of Amman, which lies about nineteen English miles to the S. E. by E. of Szalt … one of the most ancient of the cities recorded in Jewish history.",
     where:"J. L. Burckhardt, Travels in Syria and the Holy Land (1822), p. 357, on his visit of 7 July 1812: the empty ruins. On the theatre (p. 358): ‘the largest that I have seen in Syria’."}],
   more:["C. R. Conder, The Survey of Eastern Palestine I (1889), p. 291: ‘the Circassian colony established by the Sultan at ʿAmmân about 1879’; p. 35: the theatre's imperial seat ‘now converted into a dwelling by the Circassian exiles’.", "An Ottoman document on the settlement, and the Circassians' own account, are still to find. The Hejaz Railway reached Amman in 1903 (to anchor)."],
   alt:"The Circassians were themselves a people removed from their homeland; Oliphant calls them ‘poor exiles … hunted by the persecution of a Christian nation from one country to another’ (p. 253). No source found tells of anyone living at Amman being displaced by them."},
  {site:"balad", status:"draft",
   photo:{src:FP+"Meetings_of_British,_Arab,_and_Bedouin_officials_in_Amman,_Transjordan,_April_1921.png?width=960", find:true, caption:"British, Arab and Bedouin officials meet at the Emir Abdullah's camp in Amman, April 1921.", credit:"American Colony Photo Department, Library of Congress (matpc.04758), public domain, via Wikimedia Commons", href:C+"Meetings_of_British,_Arab,_and_Bedouin_officials_in_Amman,_Transjordan,_April_1921.png"},
   shows:"Abdullah made Amman his headquarters on 2 March 1921, by the British High Commissioner's report. The photo was taken at his camp the next month.", claim:"On 2 March 1921 the Emir Abdullah set up his headquarters at Amman, a small town on the Hejaz Railway; by agreement with Britain he governed Transjordan under the British Mandate, with Amman as its capital.",
   quote:"From Ma'an the Emir proceeded on March 2nd to Amman, a town on the Hejaz Railway to the east of Salt, and there established his headquarters. … An arrangement was reached by which the Emir undertook to carry on the administration of Trans-Jordania, under the general direction of the High Commissioner of Palestine",
   exactFrom:true,
   where:"H. Samuel, An Interim Report on the Civil Administration of Palestine, 1920–1921 (Cmd. 1499, 1921), p. 21. Samuel visited Amman on 18 April 1921.",
   more:[],
   alt:""},
  {site:"balad", status:"draft",
   photo:{src:FP+"Wehdat_camp.jpg?width=960", find:true, caption:"Al-Wiḥdāt (Amman New Camp), 2013.", credit:"Rehaga123, CC BY-SA 4.0, via Wikimedia Commons", href:C+"Wehdat_camp.jpg"},
   shows:"Transjordan declared itself an independent kingdom on 25 May 1946. UNRWA describes the Amman camp opened in 1955 for refugees of the 1948 war.", claim:"On 25 May 1946 Transjordan was declared an independent kingdom with Amman as its capital. Palestinian refugees of 1948 and 1967 settled in the city; the al-Wiḥdāt camp was set up in 1955. The Amman governorate has some 5 million people.",
   quote:"اولا : اعلان البلاد الاردنية دولة مستقلة استقلالا تاما وذات حكومة ملكية وراثية نيابية", rtl:"ar",
   trans:"First: the declaration of the Jordanian lands a fully independent state with a hereditary, parliamentary, monarchical government",
   where:"Resolution of the Legislative Council, 25 May 1946, as reprinted in al-Raʾy (Amman), 25 May 2006 (the Official Gazette still to see). Britain had recognised Transjordan ‘as a fully independent State’ in the Treaty of London, 22 March 1946, Art. 1 (Cmd. 6916).",
   also:[{quote:"Amman New Camp, known locally as Wihdat, was one of four camps set up after 1948 to accommodate Palestine Refugees displaced from Palestine by the 1948 War. The camp was set up in 1955 on an area of 0.48 square kilometres, southeast of Amman.",
     where:"UNRWA, ‘Amman New Camp’ (2026): 61,795 registered camp residents (April 2023). The refugees' home towns are not listed."}],
   more:["Population: Amman governorate 5,004,600 at the end of 2025 (Jordan Department of Statistics; figure seen only in a search index, to check).", "In September 1970 the Jordanian army fought the armed Palestinian organisations in Amman and its camps and drove them out by July 1971. The Jordanian state calls it the events of September; Palestinians call it Black September. It was a war, not a removal of the city's people, so it has no stop of its own (to discuss)."],
   alt:""}
];

const SITES = [
  {id:"citadel", at:[35.9343, 31.9547], side:"left", phases:[
    {from:-1650, to:-1200, name:"The Citadel hill (Bronze Age town)", state:"active", blurb:"A fortified town on the hill.", known:"consensus", basis:"Excavations on Jabal al-Qalʿa (to cite)."},
    {from:-1200, to:-582, name:"Rabbah (Ammonite capital)", state:"active", blurb:"The royal city of Ammon on the Citadel hill.", known:"consensus", basis:"The Amman Citadel inscription; 2 Samuel 11–12 (to quote)."},
    {from:-582, to:-332, name:"Rabbath Ammon", state:"active", blurb:"A provincial town.", known:"consensus", basis:"To anchor."},
    {from:-332, to:-63, name:"Philadelphia (acropolis)", state:"active", blurb:"The Ptolemaic city, renamed after Ptolemy II.", known:"consensus", basis:"Zenon papyri; Polybius (to quote)."},
    {from:-63, to:330, name:"Philadelphia (acropolis, Temple of Hercules)", state:"active", blurb:"The Roman upper city with the Temple of Hercules (161–166 CE).", known:"consensus", basis:"The temple's dedicatory inscription (to quote)."},
    {from:330, to:635, name:"Philadelphia (Byzantine acropolis)", state:"active", blurb:"A basilica among the Roman buildings.", known:"consensus", basis:"Excavations (to cite)."},
    {from:635, to:750, name:"ʿAmmān (Umayyad palace)", state:"active", blurb:"The Umayyad governor's palace, mosque and cistern.", known:"consensus", basis:"The palace remains (to cite)."},
    ...perPeriod(750, 1878, {name:"ʿAmmān (ruins on the Citadel)", state:"ruin", blurb:"A declining, then deserted site.", known:"consensus", basis:"Arab geographers; travellers such as Burckhardt (1812; to quote)."}),
    ...perPeriod(1878, 2027, {name:"Amman Citadel (Jabal al-Qalʿa)", state:"ruin", blurb:"The ruins on the hill above the growing town; an archaeological park today.", basis:"General knowledge."})
  ]},
  {id:"theatre", at:[35.9393, 31.9516], side:"right", phases:[
    {from:140, to:330, name:"Roman theatre of Philadelphia", state:"active", blurb:"A theatre for some 6,000, built in the reign of Antoninus Pius.", known:"consensus", basis:"The theatre itself (to anchor)."},
    ...perPeriod(330, 1878, {name:"Roman theatre (ruin)", state:"ruin", blurb:"The theatre in the ruined city.", known:"consensus", basis:"Travellers (to quote)."}),
    ...perPeriod(1878, 2027, {name:"The Roman theatre (downtown Amman)", state:"active", blurb:"Restored; beside the Hashemite Plaza.", basis:"General knowledge."})
  ]},
  {id:"balad", at:[35.9347, 31.9496], side:"left", phases:[
    {from:1878, to:1921, name:"ʿAmmān (Circassian village)", state:"active", blurb:"Circassian refugees settled in the ruins about 1878–79.", known:"consensus", basis:"Oliphant 1880, pp. 251–252; Conder 1889, p. 291."},
    {from:1921, to:1946, exactFrom:true, name:"Amman (capital of the Emirate)", state:"active", blurb:"The town around the Husseini mosque and the theatre."},
    {from:1946, to:2027, name:"Amman (al-Balad, downtown)", state:"active", blurb:"The old centre of Jordan's capital."}
  ]},
  {id:"airport", at:[35.9580, 31.9700], side:"right", phases:[
    {from:-1650, to:-1200, name:"Amman Airport building (Late Bronze)", state:"active", blurb:"A small square building with imported wares, found in 1955; its use is debated. Position approximate (the old Marka airport)."},
    ...perPeriod(-1200, 2027, {name:"Amman Airport building (site)", state:"ruin", blurb:"The site of the Bronze Age building on the old airport. Position approximate.", known:"consensus", basis:"ADAJ 3 (1956), p. 80."})
  ]},
  {id:"wihdat", at:[35.9386, 31.9304], side:"right", phases:[
    {from:1955, to:2027, name:"al-Wiḥdāt refugee camp (Amman New Camp)", state:"active", blurb:"A camp for Palestinian refugees of 1948, set up in 1955; some 62,000 registered residents.", basis:"UNRWA, ‘Amman New Camp’ (2026)."}
  ]}
];

const CITY_NAMES = [
  {from:-1650, to:-1200, name:"(Bronze Age town)"},
  {from:-1200, to:-250,  name:"Rabbah · Rabbath Ammon"},
  {from:-250,  to:635,   name:"Philadelphia"},
  {from:635,   to:1921,  name:"ʿAmmān"},
  {from:1921,  to:2027,  name:"Amman"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:-1200, to:-582, ring:oval(35.9345, 31.9545, 0.0030, 0.0020)},
  {cls:"town",   from:-63,   to:750,  ring:oval(35.9365, 31.9525, 0.0060, 0.0040)},
  {cls:"town",   from:1921,  to:1946, ring:oval(35.9340, 31.9510, 0.0080, 0.0050)},
  {cls:"sprawl", from:1946,  to:2027, ring:oval(35.9000, 31.9600, 0.0800, 0.0600)}
];

const NAMES = [
  {form:"רַבַּת בְּנֵי עַמּוֹן Rabbath bene Ammon", lang:"Hebrew (Bible)", when:"Biblical", rtl:"he", quote:"הֲלֹה הִוא בְּרַבַּת בְּנֵי עַמּוֹן", trans:"is it not in Rabbah of the children of Ammon?", where:"Deuteronomy 3:11 (JPS 1917)"},
  {form:"Φιλαδέλφεια Philadelphia", lang:"Greek", when:"From the 3rd c. BCE", quote:"Ἀμμάν … ἡ νῦν Φιλαδελφία, πόλις ἐπίσημος τῆς Ἀραβίας", trans:"Amman: now Philadelphia, a famous city of Arabia", where:"Eusebius, Onomasticon, ed. Klostermann (1904), p. 16", note:"Coins: ΦΙΛΑΔΕΛΦΕΩΝ (Hill 1922). Polybius (5.71) still calls it Rabbatamana in 218 BCE."},
  {form:"عمّان ʿAmmān", lang:"Arabic", when:"From the 7th c.", rtl:"ar", quote:"وعَمّان على سيف البادية", trans:"and Amman, on the edge of the desert", where:"Al-Muqaddasī (985), ed. de Goeje, p. 175", note:"The name of the Ammonites lived on; ʿAmmān replaced Philadelphia between about 390 (Jerome still writes ‘now Philadelphia’) and 891 (al-Yaʿqūbī)."},
  {form:"Amman", lang:"Modern usage", when:"From 1921", anchor:"Capital of Transjordan, then Jordan (general knowledge)."}
];
const NAME_MORE = ["The Bible calls the Ammonites ‘the children of Ammon’; Rabbah means ‘the great (city)’."];
const NAME_ALT = "";

ATLAS.addCity({
  id: "amman", name: "Amman", title: "Amman, Rabbath Ammon and Philadelphia through time",
  tri: [{t:"עמאן", lang:"he"}, {t:"عمّان", lang:"ar"}, {t:"Amman · Philadelphia"}],
  center: [35.9370, 31.9480], zoom: 13.6, start: 0.2,
  labelAt: [35.9370, 31.9620], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Rabbah · Rabbath Ammon · Philadelphia · ʿAmmān · Amman"
});
})();
