// Netanya: founded 1929 by the Bnei Binyamin association on land bought from Umm Khalid, on the Sharon coast; diamond
// industry from 1939; city from 1948. Started 22 Dec 2026 (first lean pass, city pipeline; Zev's request, 21 Dec).
// Hard items in brief netanya: Umm Khalid 1947–48 (blockade and flight; bare frame), 1799 (village razed by Napoleon's
// troops?), the 1928 purchase (seller, tenants). Routine items in netanya-routine (HELD).
// Positions: city and Umm Khalid from Wikipedia coordinates (approximate). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ancient remains", from:-100, to:1099, ruler:"The Hasmoneans, Herod and Rome, then Byzantium and the caliphates", tint:"#d2c4a8", note:"Buildings and burial caves of the 1st century BCE are found at Umm Khalid, east of today's centre (excavations, to anchor). What stood here in later centuries is not known here."},
  {name:"Crusader castle", from:1099, to:1265, ruler:"The Crusader Kingdom of Jerusalem, then the Ayyubids", tint:"#e5c686", note:"A small castle, Castellum Rogerii Langobardi, ‘the castle of Roger the Lombard’, stands at Umm Khalid; it is named in 1135 (to anchor)."},
  {name:"Village of Umm Khalid", from:1265, to:1799, ruler:"The Mamluks, then the Ottoman Empire", tint:"#c9d6a6", note:"A village grows around the old castle, which stays in use (excavators' view, to anchor)."},
  {name:"1799", from:1799, to:1800, exact:true, ruler:"The Ottoman Empire; French invasion", tint:"#d8a898", note:"Napoleon's army, retreating from Acre, passes Umm Khalid on 23 May 1799. Later writers say it razed the village. The army's chief physician says only that the column passed within sight of it; other French memoirs say that on that day the army began burning villages and crops between Acre and Jaffa, without naming this one. Whether Umm Khalid was burned, and what became of its people, is not known."},
  {name:"Ottoman village", from:1800, to:1917, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"Umm Khalid is a village of the Sharon coast among dunes and fields (19th-century surveys, to anchor)."},
  {name:"British", from:1917, to:1929, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"In 1928 members of the Bnei Binyamin association and the Hanotea company buy about 1,400 dunams of Umm Khalid's land (to anchor). Who sold it, and whether anyone lived on or farmed it, is still being researched."},
  {name:"Netanya founded", from:1929, to:1947, exactFrom:true, ruler:"British Mandate", tint:"#b4c6e0", note:"Netanya is founded on 18 February 1929 about a kilometre west of the village, and named after Nathan Straus (to anchor). The first diamond-polishing plant in Palestine opens here in 1939 (to anchor). Umm Khalid counts about 970 people in 1945 (to anchor)."},
  {name:"1947–1948", from:1947, to:1949, exact:true, ruler:"British Mandate, then Israel", tint:"#d6c2a0", note:"Umm Khalid, 970 people in 1945, is emptied of its people in March 1948, before the end of the Mandate. An Israeli intelligence report of June 1948 says all of them left on 20 March, afraid of the Jewish town around them and of hostile acts, and went to Tulkarm; the village was then taken by Jewish forces. The villagers' own account is still to be anchored. Most of its land becomes part of Netanya."},
  {name:"Israeli city", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Netanya is declared a city on 3 December 1948 and grows with immigrants and a coastal resort (to anchor). In the Second Intifada it suffers suicide bombings, among them the Park Hotel attack at Passover 2002 (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[3] = {"site": "umm-khalid", "status": "draft", shows:"Napoleon's chief doctor passed in sight of a village called Omkaled. Another French officer writes that the burning of villages and crops began that same day.", "claim": "The French army's chief physician, René Desgenettes, on the march of 23 May 1799 (4 prairial, year VII) from Caesarea southward.", "quote": "Après avoir passé à la vue du village d'Omkaled, nous arrivâmes avant le coucher du soleil aux bords de l'êl-Hhadar", "trans": "After passing in sight of the village of Omkaled, we arrived before sunset on the banks of the el-Hhadar.", "transNote": "AI translation (Grok)", "where": "René Desgenettes, Histoire médicale de l'Armée d'Orient (Paris, An X / 1802), p. 97 (archive.org b22036088).", "also": [{"claim": "Jacques Miot, a French official on the march, on the same day.", "quote": "C'est dans cette journée que nous commençâmes à incendier les villages et les moissons.", "trans": "It was on this day that we began to set fire to the villages and the crops.", "transNote": "AI translation (Grok)", "where": "Jacques Miot, Mémoires (1804), p. 25, as quoted in C. de La Jonquière, L'expédition d'Égypte, vol. 4 (1907), p. 508 n. 1 (archive.org). Miot does not name Umm Khalid."}], "more": ["The claim that the army razed Umm Khalid itself is in Walid Khalidi, All That Remains (1992), p. 562, citing Muṣṭafā Murād al-Dabbāgh, Bilādunā Filasṭīn III/2, p. 311 (wording not seen). The English traveller J. S. Buckingham found a poor village of ten or fifteen houses here in 1816 (Travels in Palestine, 1822, pp. 217–218)."]};

PERIOD_ANCHORS[5] = {"site": "umm-khalid", "status": "draft", shows:"A newspaper story told 33 years later has the founders and the sheikh shaking hands by a well over a price of 6 pounds a dunam.", "claim": "How Netanya's founders remembered the 1928 purchase, told in a Hebrew newspaper 33 years later: the seller was Sheikh Ṣalāḥ al-Ḥamdān.", "quote": "יושבים היו על פי הבאר, תקעו כף, וכך קמת נחלת־שדה לנתניה במחיר 6 לירות (מאנדאטוריות) הדונם. אותו חורף עלו המתיישבים על הקרקע.", "rtl": true, "trans": "They sat by the well and shook hands, and so a holding of land arose for Netanya at a price of 6 (Mandate) pounds a dunam. That winter the settlers went up onto the land.", "transNote": "AI translation (Grok)", "where": "G. Sharoni, ‘על אנשים ורחובות’, Maʿariv, 8 August 1961, p. 4 (National Library of Israel). The same article says the sheikh sheltered the settlers in 1929 and that a street was named after him.", "more": ["The 1928 deed and the land registry file have not been seen; the figure of about 1,400 dunams comes from later writers."]};

PERIOD_ANCHORS[6] = {"site": "umm-khalid", "status": "draft", shows:"The villagers of Umm Khalid cable that they are being driven off land they have ploughed for hundreds of years. The Hebrew paper that printed the cable calls it false. A report of the next year says that their right to stay and farm there was kept.", "claim": "Three years after the sale, the villagers' telegram, first printed in the Arabic al-Jāmiʿa al-ʿArabiyya and reprinted in Hebrew.", "quote": "היהודים, יחד עם מוכתר הכפר ובעל הקרקעות, שללו ממנו את זכויותינו וגרשו אותנו מאדמותינו שאנו זורעים אותן וחורשים אותן זה מאות שנים.", "rtl": true, "trans": "The Jews, together with the village mukhtar and the landowner, have taken away our rights and driven us off our lands, which we have sown and ploughed for hundreds of years.", "transNote": "AI translation (Grok)", "where": "‘תושבי כפר אום כאלד קוראים לעזרה’, Doar ha-Yom, 8 November 1931, p. 2 (National Library of Israel). The Arabic original has not been seen.", "also": [{"claim": "The Hebrew paper's answer, in the same item.", "quote": "הכל שקר בדרישה זו: א) אין באום כאלד 400 איש אלא קרוב למאה; ב) אין ולא היו אף פעם עצים לחטיבה בשטח זה; ג) היהודים לא קנו אלא חלק מאדמת הכפר.", "rtl": true, "trans": "Everything in this demand is false: (a) there are not 400 people in Umm Khalid but close to a hundred; (b) there are not and never were trees for cutting in this area; (c) the Jews bought only part of the village's land.", "transNote": "AI translation (Grok)", "where": "Doar ha-Yom, 8 November 1931, p. 2, editor's note."}, {"claim": "Half a year later, as the Arabic Filasṭīn reported it: the British district officer confirms the villagers' rights.", "quote": "שמורות להם הזכויות להשאר תמיד על אדמת אום כאלד אשר היו חורשים וזורעים אותן, וכמו כן זכויות המרעה, ההשקאה וקישוש עצים.", "rtl": true, "trans": "Their rights are preserved to remain permanently on the lands of Umm Khalid that they used to plough and sow, as well as rights of grazing, watering and gathering wood.", "transNote": "AI translation (Grok)", "where": "Summary of Filasṭīn's Tulkarm correspondent, Doar ha-Yom, 12 May 1932, p. 4 (National Library of Israel). The British letter itself has not been seen."}], "more": ["Village Statistics 1945 (Hadawi's 1970 reprint, p. 77): Umm Khalid, 970 people; land 1,923 dunams Arab-owned, 882 Jewish, 89 public, 2,894 in all."]};

PERIOD_ANCHORS[7] = {"site": "umm-khalid", "status": "draft", shows:"An Israeli intelligence table has everyone in Umm Khalid leaving on 20 March 1948, afraid of the Jewish area around them and of attack.", "claim": "An Israeli intelligence report on the Arabs' departure, written in June 1948, in its table of villages emptied.", "quote": "20. | אום ח'אלד | כלם | נמצאים בישוב יהודי ופחדו ממנו ומפעולות איבה. | טול כרם. תפוס ע\"י כוחותינו.", "rtl": true, "trans": "20 [March 1948] | Umm Khalid | all | located inside a Jewish area and afraid of it and of hostile acts | Tulkarm. Occupied by our forces.", "transNote": "Translation: Akevot Institute (2019)", "where": "Intelligence Service (Arab Section), ‘תנועת ההגירה של ערביי א\"י בתקופה 1.12.47 – 1.6.48’, 30 June 1948, p. 9; Yad Yaari archive 95-35.27(3); scan and English published by Akevot (akevot.org.il).", "more": ["The villagers' own account is still to be anchored: Aḥmad ʿUthmān's testimony in Rosemarie Esber, Under the Cover of War (2008), p. 297, and oral histories on Palestine Remembered (video) have not been read word for word. Later Israeli press found former villagers in Tulkarm and the Nur Shams camp (Maʿariv, 23 August 1967; reading not yet checked on the scan).", "Scholarship: Walid Khalidi, All That Remains (1992), pp. 562–563; Benny Morris, The Birth of the Palestinian Refugee Problem (1987), pp. 52–54 and Revisited (2004), p. 129 (pages as cited; wording not seen)."]};

const SITES = [
  {id:"umm-khalid", at:[34.8651, 32.3294], side:"right", phases:[
    ...perPeriod(-100, 1099, {name:"Umm Khalid (ancient remains)", state:"ruin", blurb:"Buildings and burial caves. Position: Wikipedia coordinates (approximate).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1099, 1265, {name:"Castle of Roger the Lombard", state:"active", blurb:"Small Crusader castle. Position approximate.", known:"consensus", basis:"Pringle 1997 (to cite)."}),
    ...perPeriod(1265, 1947, {name:"Umm Khalid", state:"active", blurb:"The village around the old fort (fort position from the Israel Antiquities Authority excavation report, ʿAd 2009, grid 187510/692900).", known:"consensus", basis:"Surveys; Village Statistics 1945; ʿAd 2009, Hadashot Arkheologiyot 121."}),
    ...perPeriod(1947, 1949, {name:"Umm Khalid (1947–48)", state:"ruin", blurb:"Emptied in the war: see the 1947–1948 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"Site of Umm Khalid", state:"ruin", blurb:"Inside east Netanya; a few old houses remain.", known:"general", basis:"To anchor."})
  ]},
  {id:"city", at:[34.85667, 32.32861], side:"left", phases:[
    ...perPeriod(1929, 2027, {name:"Netanya", state:"active", blurb:"The town, from 1948 a city. Position: Wikipedia coordinates.", known:"general", basis:"General knowledge; founding date to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:1929, name:"Umm Khalid"},
  {from:1929, to:2027, name:"Netanya"}
];

const EXTENTS = [];

const NAMES = [
  {form:"נתניה Netanya", lang:"Hebrew", when:"From 1929", anchor:"After Nathan Straus (to cite)."},
  {form:"أم خالد Umm Khālid", lang:"Arabic", when:"Mamluk to 1948", anchor:"The village (to cite)."},
  {form:"Castellum Rogerii Langobardi", lang:"Latin", when:"1135", anchor:"The Crusader castle (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "netanya", name: "Netanya", title: "Netanya and Umm Khalid through time",
  tri: [{t:"נתניה", lang:"he"}, {t:"نتانيا", lang:"ar"}, {t:"Netanya"}],
  center: [34.862, 32.329], zoom: 13.4, start: 0.1,
  labelAt: [34.858, 32.322], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Umm Khalid · Netanya"
});
})();
