// Tel Rehov (Tell es-Sarem) and Rehob: the Bronze and Iron Age city, the Roman–Byzantine Jewish village with its inscribed
// synagogue floor, and the village of Farwāna. Started 20 Dec 2026 (first lean pass, city pipeline; Zev's request, 15 Dec).
// Hard items in brief tel-rehov: 1948 Farwāna (removal, bare frame until each side is anchored), c. 732 BCE (whether any
// deportation touched Rehov; Rehov not named in the Assyrian texts as far as known here). Routine items in tel-rehov-routine
// (HELD for ChatGPT). Positions from OpenStreetMap (Nominatim, 20 Dec). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Late Bronze city", from:-1550, to:-1150, ruler:"Local kings under Egyptian rule", tint:"#e2c79b", note:"A city stands on the mound south of Beth-Shean. Egyptian texts name a Rehob in this region (Thutmose III's list; a stela of Seti I from Beth-Shean) (to anchor)."},
  {name:"Iron Age city", from:-1150, to:-732, ruler:"Not known, then the kingdom of Israel", tint:"#cba3b3", note:"A large city of the 10th–9th centuries BCE. Excavations led by Amihai Mazar found an apiary of clay hives and inscribed jars, one naming ‘Elisha’ (to anchor). Rehob appears in Pharaoh Shoshenq I's list of places (c. 925 BCE, to anchor). How the city relates to the kingdom of Israel, and the dating of its layers, are debated."},
  {name:"c. 732 BCE", from:-732, to:-731, exact:false, ruler:"Assyria", tint:"#d8a898", note:"The excavator, Amihai Mazar, writes that the city, partly rebuilt in the 8th century BCE, was finally destroyed by the Assyrians, in the campaign of Tiglath-pileser III that took the north of Israel (2 Kings 15:29; Assyrian annals). Rehov is not named in these texts as far as is known here, and no find ties a deportation of its people to the site; the stop is shown as a conquest. The city on the mound is not rebuilt as a city."},
  {name:"After the city", from:-731, to:-63, ruler:"Assyria, Babylon, Persia, then the Ptolemies, Seleucids and Hasmoneans", tint:"#d8b4b4", note:"What stood here in these centuries is not known here; still being researched."},
  {name:"Roman and Byzantine Rehob", from:-63, to:636, ruler:"Rome, then the Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"A Jewish village called Rehob lies just north-west of the old mound, at Khirbet Farwāna; about 300 CE Eusebius knows a village Roob four miles from Scythopolis. Its synagogue, built from the 5th century, has a mosaic floor with a long inscription on the laws of the land's produce, the longest known Hebrew inscription from the land in this period."},
  {name:"Caliphs to Ottomans", from:636, to:1917, ruler:"The caliphates, Crusaders, Ayyubids, Mamluks, Ottomans", tint:"#cdb8a2", note:"The synagogue comes to a violent end in the 7th century, perhaps in an earthquake. In a 16th-century Ottoman tax register Farwāna is the largest village of the Beth-Shean valley; later in Ottoman times it is abandoned, and about 1900 it is renewed as a seasonal farming hamlet of villages from the Samarian hills."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Farwāna is a small village in the Beisan sub-district (figures to anchor). Jewish settlements are founded nearby: Sde Eliyahu (1939) and Ein HaNatziv (1946) (years to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"Contested", tint:"#d6c2a0", note:"Farwāna is emptied of its people in 1948. When and how is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Moshav Rehov is founded beside the tel in 1951 (to anchor). Excavations led by Amihai Mazar run on Tel Rehov from 1997 to 2012. Popular culture and memory: the Eretz Israel Museum's exhibition ‘It is the Land of Honey’ (2016) on the city and its beehives; the synagogue mosaic on show in the Israel Museum; a Hebrew poem cycle, ‘King of Blood and Honey: Poems from Tel Rehov’, by Ilan Yosef Berkovitch (2022); and Farwāna's page in Zochrot's record of depopulated villages."}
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

const PERIOD_ANCHORS = STOPS.map(() => null);
PERIOD_ANCHORS[0] = {"site": "tel", "status": "draft", shows:"The excavator dates the city's founding to the Late Bronze Age. Seti I's stone from Beth-Shean mentions the fighting around it.", "claim": "The excavator writes that Rehov was founded in the Late Bronze I and was an independent city-state until the end of the Iron Age I.", "quote": "founded in the Late Bronze I", "where": "Amihai Mazar, ‘The Beth Shean Valley and its Vicinity in the 10th Century BCE’, Jerusalem Journal of Archaeology 1 (2021), pp. 241–271, p. 248 (city-state: p. 259).", "more": ["Rehob in Thutmose III's list and Seti I's Beth-Shean stela: the original wording is still being researched (full citation to come).", "Thutmose III's Karnak list is also said to name Rehob; the list number and wording are still being researched."], "also": [{"claim": "A stela of Seti I set up at Beth-Shean (early 13th century BCE) names the chief of Rehob.", "quote": "the wretched enemy who was in the city of Ḥamath he had collected to himself many people, was taking away the town of Beth-shan, had made an alliance with those of Pella, and was not allowing to come forth the chief of Reḥob outside [his own city].", "where": "First Beth-Shean stela of Seti I (IAA S-884), lines 15–18, trans. Alan Rowe, ‘The Two Royal Stelæ of Beth-Shan’, The Museum Journal 20 (1929), Penn Museum. Edition: K. A. Kitchen, Ramesside Inscriptions I, pp. 11–12 (not seen here)."}]};
PERIOD_ANCHORS[1] = {"site": "tel", "status": "draft", shows:"The excavator places the beehives in the city of the 10th century BCE.", "claim": "The excavator places the clay-hive apiary in Area C, Stratum V (10th century BCE), and notes that Rehob and Beth Shean stand side by side in Shoshenq I's list at Karnak, which shows the place existed, not that it was destroyed.", "quote": "the apiary of Stratum V was constructed", "where": "Amihai Mazar, ‘The Beth Shean Valley and its Vicinity in the 10th Century BCE’, Jerusalem Journal of Archaeology 1 (2021), pp. 241–271, p. 250 (apiary); p. 261–262 (Shoshenq's list; the raid c. 930–915 BCE); pp. 253–254 (twelve Iron Age IIA inscriptions, among them mtʾ incised twice on a jar).", "more": ["The dating of these layers is debated: Mazar's own view in this article; Israel Finkelstein's lower chronology in his own words is still being researched."]};
PERIOD_ANCHORS[6] = {"site": "farwana", "status": "draft", shows:"The figures of 1945 give Farwāna 330 people and 4,996 dunums.", "claim": "The Mandate's Village Statistics of 1945 count 330 people in Farwāna, with 4,996 dunums of land.", "where": "Village Statistics, April 1945, Beisan sub-district, as reprinted in S. Hadawi, Village Statistics 1945 (1970), p. 43."};
PERIOD_ANCHORS[2] = {"site": "tel", "status": "draft", shows:"The excavator says that the city was partly rebuilt in the 8th century BCE and then destroyed by the Assyrians.", "claim": "The excavator says the Iron Age city was partly rebuilt in the 8th century BCE and finally destroyed by the Assyrians.", "quote": "was partly rebuilt during the 8th century BCE, and was finally destroyed by the Assyrians.", "where": "Amihai Mazar, ‘The Beth Shean Valley and its Vicinity in the 10th Century BCE’, Jerusalem Journal of Archaeology 1 (2021), pp. 241–271, at p. 248: https://jjar.huji.ac.il/sites/default/files/jjar/files/mazar_2021_jjar_1_241-271.pdf", "more": ["Mazar dates the violent end of the earlier city (Strata V–IV) to c. 840–830 BCE and attributes it, in his view, to Hazael of Aram-Damascus (same article, pp. 257, 264). The 8th-century Assyrian destruction is treated in the excavation's final reports (full citation to come).", "A 2007 encyclopedia summary of the dig (Encyclopaedia Judaica, ‘Reḥov, Tel’) describes the last Iron Age phase as ending in a dramatic destruction, with evidence of people killed in their houses, most probably in the Assyrian conquest of 732 BCE; two graves with Assyrian pottery show brief later activity. The final excavation report (Mazar and Panitz-Cohen, Qedem 59–63, 2020) is still to be read."]};

PERIOD_ANCHORS[4] = {"site": "farwana", "status": "draft", shows:"Eusebius knew a village called Roob, four miles from Scythopolis. Archaeologists found its synagogue, rebuilt twice and destroyed in the 7th century.", "claim": "Eusebius, writing about 300 CE, knows a village Roob four miles from Scythopolis (Beth-Shean).", "quote": "There is a village (today called) Roob four miles from Scythopolis.", "where": "Eusebius, Onomasticon, entry Roob (no. 766 in the translation), trans. C. Umhau Wolf (1971), via CCEL. Greek text not seen here.", "also": [{"claim": "The excavator of the synagogue dates it.", "quote": "The excavation exposed a basilical synagogue paved with mosaics, with three construction phases dating from the fifth century CE until its violent end in the seventh century CE, possibly by an earthquake.", "where": "Achia Kohn-Tavor, ‘Ḥorbat Parva: Final Report’, Hadashot Arkheologiyot 135 (2023)."}], "more": ["The mosaic inscription (IAA 1974-2045) is in the Israel Museum, dated there to the 6th century CE. Its opening: ‘These fruits are forbidden in Beth Shean in the sabbatical year…’ (working translation; exact Hebrew spelling to be checked against CIIP V/2, 2023)."]};
PERIOD_ANCHORS[5] = {"site": "farwana", "status": "draft", shows:"An archaeologist cites an Ottoman tax register that makes Farwana the largest village in the valley. By the 1870s the British surveyors note only small mounds.", "claim": "The excavator sums up what is known of the village after the synagogue.", "quote": "According to a sixteenth-century Ottoman tax register, Farwana was the largest village in the Bet She’an Valley, larger than Beisān (Bet She’an); the village was abandoned later in the Ottoman period but was renewed as an ‘izbe (seasonal agricultural village) of Samarian villages at the end of the nineteenth or beginning of the twentieth century CE", "where": "Achia Kohn-Tavor, ‘Ḥorbat Parva: Final Report’, Hadashot Arkheologiyot 135 (2023), citing Grossman 1994, pp. 245–247.", "also": [{"claim": "The British survey of the 1870s records the mounds.", "quote": "Tellûl Farwanah (P l). — Small mounds, apparently artificial.", "where": "C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs II (1882), p. 128 (Tell es Sarem: p. 127)."}], "more": ["Hütteroth and Abdulfattah (1977), p. 168, list the village in the register of 1596 (80 households); not seen here. Remains of the late Byzantine and possibly Umayyad periods: Alexandre 2017, cited by Kohn-Tavor."]};

const SITES = [
  {id:"tel", at:[35.49707, 32.45622], side:"right", phases:[
    ...perPeriod(-1550, -732, {name:"Tel Rehov (Tell es-Sarem)", state:"active", blurb:"The mound of the Bronze and Iron Age city, about 5 km south of Beth-Shean.", known:"consensus", basis:"Excavations of A. Mazar, 1997–2012 (to cite)."}),
    ...perPeriod(-732, 2027, {name:"Tel Rehov (mound)", state:"ruin", blurb:"The abandoned mound.", known:"consensus", basis:"Excavations (to cite)."})
  ]},
  {id:"farwana", at:[35.49252, 32.46196], side:"left", phases:[
    ...perPeriod(-63, 636, {name:"Rehob (Khirbet Farwāna)", state:"active", blurb:"The Jewish village of Rehob and its synagogue with the mosaic inscription.", known:"consensus", basis:"Synagogue excavations (to cite)."}),
    ...perPeriod(636, 1917, {name:"Farwāna", state:"active", blurb:"Village by the ruins of Rehob; when it began is not known here.", known:"consensus", basis:"Ottoman and travellers' records (to cite)."}),
    ...perPeriod(1917, 1948, {name:"Farwāna", state:"active", blurb:"Arab village of the Beisan sub-district.", known:"consensus", basis:"Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Ḥorvat Parwa (Farwāna, ruins)", state:"ruin", blurb:"Site of the village emptied in 1948 and of ancient Rehob.", known:"general", basis:"The site today."})
  ]},
  {id:"rehov", at:[35.48856, 32.45190], side:"left", phases:[
    ...perPeriod(1949, 2027, {name:"Moshav Rehov", state:"active", blurb:"Founded 1951 (to anchor).", known:"general", basis:"Founding year to anchor."})
  ]},
  {id:"sde-eliyahu", at:[35.51499, 32.44053], side:"right", phases:[
    ...perPeriod(1917, 2027, {name:"Sde Eliyahu", state:"active", blurb:"Religious kibbutz, founded 1939 (to anchor).", known:"general", basis:"Founding year to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-1550, to:-731, name:"Rehob"},
  {from:-731, to:-63, name:"Tel Rehov"},
  {from:-63, to:636, name:"Rehob"},
  {from:636, to:1949, name:"Farwāna · Tell es-Sarem"},
  {from:1949, to:2027, name:"Tel Rehov · Rehov"}
];

const EXTENTS = [];

const NAMES = [
  {form:"רחב Rehob", lang:"Hebrew", when:"Iron Age; Roman–Byzantine", anchor:"Egyptian lists (r-ḥ-b) and the synagogue inscription (to quote)."},
  {form:"تل الصارم Tell es-Sarem", lang:"Arabic", when:"Ottoman and Mandate", anchor:"Survey of Western Palestine (to cite)."},
  {form:"فروانة Farwāna", lang:"Arabic", when:"Village to 1948", anchor:"Mandate records (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tel-rehov", name: "Tel Rehov", title: "Tel Rehov through time",
  tri: [{t:"תל רחוב", lang:"he"}, {t:"تل الصارم", lang:"ar"}, {t:"Tel Rehov"}],
  center: [35.4990, 32.4520], zoom: 13.6, start: 0.1, mapAt: [35.49707, 32.45622],
  labelAt: [35.5040, 32.4560], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Rehob · Tell es-Sarem · Farwāna · Tel Rehov"
});
})();
