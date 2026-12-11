// Amman / Rabbath Ammon / Philadelphia / ʿAmmān: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/amman.md). Never fill quotes in from memory.
// East of the Jordan, today Jordan's capital. The ancient city is the Citadel hill and the valley below it. Resettled in 1878
// by Circassians (themselves expelled from the Caucasus); Palestinian refugee camps from 1948/1955 and 1967.
(function(){

const STOPS = [
  {name:"Bronze Age", from:-1650, to:-1200, ruler:"A local town; no ruler's name is known", tint:"#e6d3b0", note:"A fortified town stands on the Citadel hill in the Middle Bronze Age. Near today's old airport a Late Bronze square building with Egyptian and Mycenaean imports was found."},
  {name:"Ammonite", from:-1200, to:-582, ruler:"The kingdom of Ammon (a vassal of Assyria from the 8th c. BCE)", tint:"#cba3b3", note:"Rabbah, ‘Rabbath of the Ammonites’, is the capital of the kingdom of Ammon. The Bible tells of David's general Joab besieging it. Ammonite inscriptions and stone statues of its kings were found on the Citadel."},
  {name:"Babylonian and Persian", from:-582, to:-332, ruler:"The Neo-Babylonian, then the Persian Empire", tint:"#c9b59e", note:"Ammon becomes a province of Babylon, then Persia. The Tobiad family rules the region for the Persians and later the Ptolemies."},
  {name:"Hellenistic", from:-332, to:-63, ruler:"The Ptolemies, then the Seleucids, then local rulers", tint:"#b7c8c0", note:"Ptolemy II Philadelphus (285–246 BCE) refounds the city as Philadelphia."},
  {name:"Roman", from:-63, to:330, ruler:"Rome (the Decapolis; the province of Arabia from 106 CE)", tint:"#b9c79c", note:"Philadelphia is one of the cities of the Decapolis, then part of the province of Arabia. A theatre for some 6,000 people, a nymphaeum, a colonnaded street and the Temple of Hercules on the Citadel are built in the 2nd century."},
  {name:"Byzantine", from:330, to:635, ruler:"The Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"A Christian city with a bishop and churches, among them a basilica on the Citadel."},
  {name:"Umayyad", from:635, to:750, ruler:"The Rashidun, then the Umayyad caliphate", tint:"#c9d6a6", note:"ʿAmmān is the chief town of the Balqa district. The Umayyads build a palace complex, a mosque and a large cistern on the Citadel; an earthquake in 749 damages the city."},
  {name:"Abbasid to Mamluk", from:750, to:1516, ruler:"The Abbasids, Fatimids, Ayyubids, then the Mamluks", tint:"#cfc59e", note:"The city declines. Under the Mamluks it is a small district centre, then is all but abandoned."},
  {name:"Ottoman", from:1516, to:1921, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"For three centuries the ruins are visited by Bedouin and travellers. In 1878 Circassian refugees, expelled from the Caucasus by Russia, are settled by the Ottomans in the ruins; the Hejaz Railway station opens in 1903."},
  {name:"Emirate of Transjordan", from:1921, to:1946, ruler:"Emir Abdullah, under the British Mandate", tint:"#d8b4b4", note:"Abdullah ibn al-Husayn makes Amman the capital of the new Emirate of Transjordan in 1921. The town grows around the Roman theatre and the Husseini mosque."},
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

const PERIOD_ANCHORS = STOPS.map(() => null);

const SITES = [
  {id:"citadel", at:[35.9345, 31.9545], side:"left", phases:[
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
  {id:"theatre", at:[35.9394, 31.9516], side:"right", phases:[
    {from:140, to:330, name:"Roman theatre of Philadelphia", state:"active", blurb:"A theatre for some 6,000, built in the reign of Antoninus Pius.", known:"consensus", basis:"The theatre itself (to anchor)."},
    ...perPeriod(330, 1878, {name:"Roman theatre (ruin)", state:"ruin", blurb:"The theatre in the ruined city.", known:"consensus", basis:"Travellers (to quote)."}),
    ...perPeriod(1878, 2027, {name:"The Roman theatre (downtown Amman)", state:"active", blurb:"Restored; beside the Hashemite Plaza.", basis:"General knowledge."})
  ]},
  {id:"balad", at:[35.9330, 31.9500], side:"left", phases:[
    {from:1878, to:1921, name:"ʿAmmān (Circassian village)", state:"active", blurb:"Circassian refugees settled in the ruins in 1878.", known:"consensus", basis:"Ottoman records; travellers (to quote)."},
    {from:1921, to:1946, name:"Amman (capital of the Emirate)", state:"active", blurb:"The town around the Husseini mosque and the theatre.", basis:"General knowledge; to anchor."},
    {from:1946, to:2027, name:"Amman (al-Balad, downtown)", state:"active", blurb:"The old centre of Jordan's capital.", basis:"General knowledge."}
  ]},
  {id:"wihdat", at:[35.9400, 31.9295], side:"right", phases:[
    {from:1955, to:2027, name:"al-Wiḥdāt refugee camp (Amman New Camp)", state:"active", blurb:"A camp for Palestinian refugees of 1948, set up in 1955.", basis:"UNRWA camp profile (to quote)."}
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
  {form:"רַבַּת בְּנֵי עַמּוֹן Rabbath bene Ammon", lang:"Hebrew (Bible)", when:"Biblical", anchor:"2 Samuel 12:26; Deuteronomy 3:11 (to quote)."},
  {form:"Φιλαδέλφεια Philadelphia", lang:"Greek", when:"From the 3rd c. BCE", anchor:"Zenon papyri; Polybius 5.71 (to quote)."},
  {form:"عمّان ʿAmmān", lang:"Arabic", when:"From the 7th c.", anchor:"Arab geographers (to quote). The name of the Ammonites lived on."},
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
