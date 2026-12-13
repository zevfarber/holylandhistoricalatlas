// Damascus / Dimashq / ash-Shām: from the Amarna letters to today. Started 13 Dec 2026 (first lean pass, automatic pipeline; added
// from the borders map at Zev's request, 12 Dec). Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who
// ruled it. Consensus / general-knowledge labels, no anchors yet; anchors from Grok (briefs/damascus.md).
// Removals, each its own stop (Zev, 10 and 12 Dec): 732 BCE (Tiglath-pileser III deports the people to Kir), 1401 (Timur sacks the
// city and carries off its craftsmen), 1860 (Christians killed, survivors flee), 2011–2024 (civil war; frame only, nothing claimed
// about who did what until each side is anchored, Zev 11 Dec). Jewish flight 1947–49 and the 1992 departure added 13 Dec at Zev's request.
(function(){

const STOPS = [
  {name:"Bronze Age", from:-2000, to:-1000, ruler:"Local rulers, under Egypt in the Late Bronze Age", tint:"#e3c3a3", note:"A town stands in the Ghouta oasis on the Barada river. In the 14th century BCE the land of Upe and its town Dimashqa appear in the Amarna letters."},
  {name:"Aram-Damascus", from:-1000, to:-732, ruler:"The Aramaean kings of Damascus", tint:"#d4a8a8", note:"Damascus is the capital of an Aramaean kingdom, a rival and sometimes ally of Israel; its kings Hazael and Rezin appear in the Bible and in Assyrian records."},
  {name:"732 BCE", from:-732, to:-731, exact:true, ruler:"The Assyrian Empire", tint:"#d6c2a0", note:"Tiglath-pileser III takes Damascus, kills its king Rezin and deports its people; the Bible says they were carried to Kir."},
  {name:"Assyrian, Babylonian, Persian and Hellenistic", from:-731, to:-64, ruler:"Assyria, Babylon, Persia, then the Ptolemies and Seleucids", tint:"#c9b9a0", note:"Damascus is a provincial town under one empire after another; under the Seleucids it is rebuilt on a Greek grid plan."},
  {name:"Roman and Byzantine", from:-64, to:634, ruler:"Rome (from 64 BCE), then Byzantium", tint:"#c5b1d8", note:"A Roman city with a great temple of Jupiter and the colonnaded Straight Street. Paul is brought here after his vision on the road. The temple later becomes the church of John the Baptist."},
  {name:"Umayyad capital", from:634, to:750, ruler:"The Rashidun, then the Umayyad caliphs", tint:"#c9d6a6", note:"The Arabs take Damascus in 634–636. From 661 it is the capital of the Umayyad caliphate, and al-Walid I builds the Great Mosque on the site of the church (705–715)."},
  {name:"Abbasid to Mamluk", from:750, to:1401, ruler:"The Abbasids, Fatimids, Seljuks, Zengids, Ayyubids and Mamluks", tint:"#d4c5a0", note:"After 750 the capital moves to Iraq. Damascus withstands the Crusaders, is Nur al-Din's and Saladin's base, and under the Mamluks is the second city of their state."},
  {name:"1401", from:1401, to:1402, exact:true, ruler:"Timur", tint:"#d6c2a0", note:"Timur takes and burns Damascus. Many people are killed, and its craftsmen are carried off to Samarkand."},
  {name:"Late Mamluk and Ottoman", from:1402, to:1860, ruler:"The Mamluk Sultanate, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"Damascus recovers. Under the Ottomans it is a provincial capital and the gathering point of the pilgrim caravan to Mecca."},
  {name:"1860", from:1860, to:1861, exact:true, ruler:"The Ottoman Empire", tint:"#d6c2a0", note:"In July 1860 the Christian quarter is attacked and burned; thousands of Christians are killed and many flee. The Ottoman government punishes those it holds responsible."},
  {name:"Late Ottoman", from:1861, to:1918, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Damascus is the capital of the province of Syria, linked by railway to the Hijaz and Beirut."},
  {name:"Faisal and the French Mandate", from:1918, to:1946, ruler:"The Arab government of Faisal (1918–20), then France", tint:"#b9c9d6", note:"Faisal rules from Damascus until the French take the city in July 1920. It is the capital of Syria under the French Mandate."},
  {name:"Syria", from:1946, to:1947, ruler:"The Syrian Republic", tint:"#a9c4b0", note:"Damascus is the capital of independent Syria from April 1946."},
  {name:"1947–1949", from:1947, to:1950, exact:true, ruler:"The Syrian Republic", tint:"#d6c2a0", note:"After the UN partition vote of November 1947 and through the 1948 war, the Jews of Syria face riots, attacks and new restrictions; in August 1949 a bomb at the Menarsha synagogue in Damascus kills worshippers. Many of the city's Jews leave, mostly in secret, since emigration is barred. Accounts of these years are being gathered; each side's account will be shown once anchored."},
  {name:"Syria", from:1950, to:1992, ruler:"The Syrian Republic; from 1970 Hafez al-Assad", tint:"#a9c4b0", note:"Damascus is the capital of Syria. A small Jewish community remains in the old Jewish quarter, barred from emigrating."},
  {name:"1992", from:1992, to:1993, exact:true, ruler:"Hafez al-Assad", tint:"#d6c2a0", note:"Syria lifts the travel ban on its Jews, and almost all of the remaining community leaves, ending Jewish life in Damascus."},
  {name:"Syria", from:1993, to:2011, ruler:"Hafez al-Assad, then from 2000 his son Bashar", tint:"#a9c4b0", note:"Damascus is the capital of Syria; the old Jewish quarter is almost empty."},
  {name:"Civil war", from:2011, to:2024, ruler:"The Assad government", tint:"#d6c2a0", note:"War in Syria. Very many Syrians flee their homes, inside the country and abroad, including from the suburbs of Damascus. Accounts of what happened differ; each side's account will be shown once anchored."},
  {name:"After Assad", from:2024, to:2026, ruler:"The Syrian transitional government", tint:"#a9c4b0", note:"In December 2024 Bashar al-Assad's government falls and he leaves the country."}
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
  {id:"mosque", at:[36.3066, 33.5116], side:"left", phases:[
    ...perPeriod(-1000, -64, {name:"Temple of Hadad", state:"active", blurb:"The temple of the Aramaean storm god is thought to have stood here. Position approximate.", known:"consensus", basis:"To anchor (scholarly reconstruction)."}),
    ...perPeriod(-64, 634, {name:"Temple of Jupiter, then church of St John", state:"active", blurb:"The Roman temple enclosure, later a church.", known:"consensus", basis:"Surviving walls and gates; to anchor."}),
    ...perPeriod(634, 2027, {name:"Umayyad Mosque", state:"active", blurb:"The Great Mosque of Damascus, built 705–715.", known:"general", basis:"The building itself."})
  ]},
  {id:"citadel", at:[36.3020, 33.5117], side:"left", phases:[
    ...perPeriod(1076, 2027, {name:"Citadel", state:"active", blurb:"The fortress at the northwest corner of the old city, rebuilt by the Ayyubids.", known:"consensus", basis:"The building itself; to anchor its dates."})
  ]},
  {id:"straight", at:[36.3185, 33.5097], side:"right", phases:[
    ...perPeriod(-64, 2027, {name:"Straight Street and Bab Sharqi", state:"active", blurb:"The Roman east–west street and its eastern gate.", known:"consensus", basis:"Acts 9:11; the gate itself (to anchor)."})
  ]},
  {id:"jewish", at:[36.3150, 33.5085], side:"right", phases:[
    ...perPeriod(1402, 2027, {name:"Jewish quarter (Harat al-Yahud)", state:"active", blurb:"The old Jewish quarter in the southeast of the walled city. Position approximate.", known:"general", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-2000, to:-64, name:"Dimashqa · Dammeśeq"},
  {from:-64,   to:634, name:"Damascus"},
  {from:634,   to:2027, name:"Dimashq · ash-Shām"}
];

const EXTENTS = [
  {cls:"walled", from:-64, to:2027, ring:oval(36.3080, 33.5105, 0.0090, 0.0045)}
];

const NAMES = [
  {form:"Dimašqa / Ti-maš-gi", lang:"Akkadian / Egyptian", when:"15th–14th c. BCE", anchor:"Amarna letters; Thutmose III's lists (to quote)."},
  {form:"דַּמֶּשֶׂק Dammeśeq", lang:"Hebrew", when:"Iron Age", anchor:"Bible, 2 Kings 16:9 (to quote)."},
  {form:"Δαμασκός Damaskos", lang:"Greek", when:"Hellenistic on", anchor:"Greek and Latin authors (to quote)."},
  {form:"دمشق Dimashq / الشام ash-Shām", lang:"Arabic", when:"From the 7th c.", anchor:"Arabic geographers (to quote)."}
];
const NAME_MORE = ["The origin of the name is not known; several explanations are offered (to cite)."];
const NAME_ALT = "Locally the city is often called ash-Shām, the name of the whole region of Syria.";

ATLAS.addCity({
  id: "damascus", name: "Damascus", title: "Damascus through time",
  tri: [{t:"דמשק", lang:"he"}, {t:"دمشق", lang:"ar"}, {t:"Damascus"}],
  center: [36.3080, 33.5105], zoom: 14.0, start: 0.3,
  labelAt: [36.3080, 33.5135], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Dimashqa · Dammeśeq · Damaskos · Dimashq · ash-Shām"
});
})();
