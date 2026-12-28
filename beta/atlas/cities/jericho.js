// Jericho / Yeriḥo / Arīḥā: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge. Never fill quotes in from memory.
// 19 Dec 2026: Grok's report (holylandatlas-research/reports/jericho/, lean scope) applied: anchors for the 586 BCE stop,
// the British stop and the contested 1967 stop; coordinates corrected; Ein as-Sultan camp added. The other stops wait for
// the routine research pass. An-Nuʿayma camp is not on the map: its position could not be fixed.
// The place moved within the oasis: Tell es-Sultan (Neolithic to Iron Age), the Hasmonean and Herodian palaces at the wadi,
// then the Byzantine and later town where Jericho stands today, with Hisham's palace to the north.
// Removals: in June 1967 most of the refugees in Jericho's camps (Aqabat Jabr, Ein as-Sultan, an-Nuʿayma) crossed to the
// East Bank: their own contested "1967" stop.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Neolithic", from:-9500, to:-3300, ruler:"No rulers known: one of the first towns", tint:"#e8dcc0", note:"By the spring of Ein es-Sultan one of the world's first permanent settlements grows; about 8000 BCE its people build a stone wall and a great stone tower. Settlement goes on, with long gaps, into the 4th millennium BCE."},
  {name:"Bronze Age", from:-3300, to:-1550, ruler:"A Canaanite city-state", tint:"#e6d3b0", note:"A walled town in the Early Bronze Age, and a strong Canaanite city with ramparts in the Middle Bronze Age, destroyed about 1550 BCE."},
  {name:"Late Bronze", from:-1550, to:-1100, ruler:"Egyptian rule over Canaan", tint:"#dcc79e", note:"Only slight traces of life on the mound. The Bible tells of the walls of Jericho falling before Joshua; when, and whether, a walled town stood then is debated."},
  {name:"Iron Age", from:-1100, to:-586, ruler:"Israel, then Judah", tint:"#cba3b3", note:"Jericho is rebuilt as a town of Israel and later of Judah, in the oasis below the mound and on it."},
  {name:"586 BCE", from:-586, to:-585, ruler:"Babylon (Nebuchadnezzar II)", tint:"#d6c2a0", note:"Babylon destroys Jerusalem and takes much of Judah's people into exile; the Book of Kings says the fleeing King Zedekiah was caught near Jericho (2 Kings 25:5). A later list of returnees (Ezra 2:34) counts ‘children of Jericho’ among those who came back. What happened at Jericho itself is not yet anchored: reference works say Babylon destroyed the town, and one excavator writes that it lived on, smaller."},
  {name:"Persian and Hasmonean", from:-585, to:-37, ruler:"Babylon, Persia, the Hellenistic kingdoms, then the Hasmoneans", tint:"#b7c8c0", note:"The Persian-period list of returning exiles in Ezra (2:34) counts 345 ‘children of Jericho’. The Hasmonean kings build winter palaces with pools at the mouth of Wadi Qelt, in an estate of date palms and balsam."},
  {name:"Herodian and Roman", from:-37, to:324, ruler:"Herod, then Rome", tint:"#b9c79c", note:"Herod enlarges the palaces; he dies in Jericho in 4 BCE. The town is a rich oasis of balsam and dates."},
  {name:"Byzantine", from:324, to:638, ruler:"The Byzantine Empire", tint:"#c5b1d8", note:"The town lies where Jericho stands today. A synagogue with a mosaic reading ‘Peace on Israel’ belongs to this time."},
  {name:"Early Islamic", from:638, to:1099, ruler:"The caliphates (Umayyad, Abbasid, Fatimid)", tint:"#c9d6a6", note:"Arīḥā is the chief town of the Jordan valley district. An Umayyad palace, Khirbat al-Mafjar (‘Hisham's palace’), is built north of the town in the 740s."},
  {name:"Crusader to Ottoman", from:1099, to:1917, ruler:"The Crusader kingdom, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"Sugar mills work under the Crusaders and Mamluks. Then Jericho shrinks to a poor village in the oasis."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Jericho is a winter resort and small town of some 3,000 people. John Garstang digs the mound in the 1930s."},
  {name:"Jordanian", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed in 1950)", tint:"#c8b9a8", note:"Refugees of 1948 fill three large camps around the town; UNRWA counts 73,000 people in the Jericho area on the eve of the 1967 war. The Jericho Conference of December 1948 calls for union with Transjordan. Kathleen Kenyon digs the mound in 1952–58."},
  {name:"1967", from:1967, to:1968, exact:true, ruler:"War: Jordan, then Israel", tint:"#d6c2a0", note:"In the June 1967 war Israel takes Jericho. Nearly all the people of the refugee camps, and many townspeople, cross the Jordan to the East Bank: UNRWA reports 65,000 gone from the Jericho area and about 7,500 left. Few come back. Why they left, and why so few returned, is told differently."},
  {name:"Israeli military rule", from:1968, to:1994, ruler:"Israel (military government, from 1981 the Civil Administration)", tint:"#c9c0d8", note:"Jericho is under Israeli military government; the emptied camps stand mostly abandoned."},
  {name:"Palestinian Authority", from:1994, to:2026, exactFrom:true, ruler:"The Palestinian Authority (Area A), under Israeli overall control", tint:"#b4c6e0", note:"Under the Gaza–Jericho Agreement of May 1994 Jericho is the first West Bank town handed to the Palestinian Authority. It has some 20,000 people."}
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

// 586 BCE (stop 5)
PERIOD_ANCHORS[4] =
  {site:"tell", status:"draft",
   shows:"Kings tells that Zedekiah was caught in the plains of Jericho. A list in Ezra counts 345 ‘children of Jericho’ among those who came back.", checked:"28 Dec 2026", state:"The Hebrew compared with 2 Kings 25:5 on Sefaria, 28 Dec 2026.", claim:"The Book of Kings sets the capture of King Zedekiah in the plains of Jericho. It does not say what happened to Jericho's own people, and no excavator's description of a destruction of about 586 BCE on the mound has been read yet.",
   quote:`וַיִּרְדְּפ֤וּ חֵיל־כַּשְׂדִּים֙ אַחַ֣ר הַמֶּ֔לֶךְ וַיַּשִּׂ֥גוּ אֹת֖וֹ בְּעַֽרְב֣וֹת יְרֵח֑וֹ וְכׇ֨ל־חֵיל֔וֹ נָפֹ֖צוּ מֵעָלָֽיו׃`, rtl:"he",
   trans:"But the army of the Chaldeans pursued after the king, and overtook him in the plains of Jericho; and all his army was scattered from him.",
   role:"later", where:"2 Kings 25:5 (Hebrew from Sefaria; translation JPS 1917). The same is told in Jeremiah 39:5 and 52:8.",
   also:[{checked:"28 Dec 2026", state:"The Hebrew compared with Ezra 2:34 on Sefaria, 28 Dec 2026.", quote:`בְּנֵ֣י יְרֵח֔וֹ שְׁלֹ֥שׁ מֵא֖וֹת אַרְבָּעִ֥ים וַחֲמִשָּֽׁה׃`, rtl:"he",
     trans:"The children of Jericho, three hundred forty and five.",
     role:"later", where:"Ezra 2:34, the same in Nehemiah 7:36 (JPS 1917): a Persian-period or later list of ‘the children of the province, that went up out of the captivity’ (Ezra 2:1). It shows what its authors held about the returnees; it is not a record from 586, and by itself it does not show that Jericho's people were deported."}],
   more:["The Encyclopaedia Judaica (‘Jericho’) says the town ‘remained unfortified and unimportant up to its destruction by the Babylonians in 587 B.C.E.’ This is a reference work, not an excavation report.",
     "The excavator Lorenzo Nigro writes that after 587 ‘the site, though on a reduced scale, continued to be occupied’ (‘Aside the Spring’, in A History of Water III.1, 2014; read only in an unauthorised copy, so still to check). The Italian–Palestinian expedition's table of periods ends Iron Age IIC at ‘585/535 BC’ and does not discuss a destruction (Nigro and Yasine, Vicino Oriente 29, 2024, p. 48).",
     "Still to read: Kathleen Kenyon, Excavations at Jericho III (1981); Oded Lipschits, The Fall and Rise of Jerusalem (2005), ch. 4."],
   alt:"Destroyed by Babylon, or a smaller town living on: the two statements above conflict, and the excavation reports that could settle it have not been read yet."};

// British (stop 11)
PERIOD_ANCHORS[10] =
  {site:"town", status:"draft",
   shows:"In 1945 Jericho had 3,010 people, most of them Muslim, with Christian and Jewish minorities.", claim:"In 1945 the Mandate government counted Jericho as a town of 3,010 people.",
   quote:"Jericho: Moslems 2,570; Jews 170; Christians 260; Others 10; Total 3,010", rtl:"",
   where:"Government of Palestine, Village Statistics 1945, Jerusalem sub-district, p. 24, row 50 (given as a line here; an estimate as at 1 April 1945, not a census)."};

// 1967 (stop 13)
PERIOD_ANCHORS[12] =
  {site:"aqabat", status:"draft", contested:true,
   photo:{src:FP+"Jericho_(997009325051005171.jpg?width=960", caption:"ʿAqabat Jabr refugee camp from the air, June 1967, photographed just after the war.", credit:"Boris Carmi / Meitar Collection / National Library of Israel / The Pritzker Family National Photography Collection, CC BY 4.0, via Wikimedia Commons", href:C+"Jericho_(997009325051005171.jpg"},
   shows:"UNRWA counts the flight, Israel says that the main reason was economic, and people who crossed told a UN envoy that they had left under pressure. A woman who was ten remembers the fear. Jordan and Israel each blame the other for how few returned.", claim:"In June 1967 nearly all the people of Jericho's refugee camps, and many townspeople, crossed to the East Bank, and few returned. Whether they fled from fear, left for economic reasons or were pushed out, and who kept them from returning, is told in opposite ways.",
   quote:"During June, July and August a total of some 200,000 persons, among them at least 100,000 UNRWA registered refugees, are believed to have crossed the River Jordan from west to east. In the Jericho area alone, 65,000 persons are reported to have fled from their homes, leaving only about 7,500 persons.", rtl:"",
   where:"UNRWA Commissioner-General, annual report for 1 July 1966 – 30 June 1967 (UN doc. A/6713), para. 30, p. 11. His report of 4 July 1967 (A/6723/Add.1, para. 9): ‘In the Jericho area, with a total of 73,000 before the hostilities began, only about 7,500 remain.’ These are figures for the whole Jericho area; no count camp by camp was found.",
   also:[{quote:"During the fighting, considerable numbers of inhabitants crossed the Jordan River eastwards. In many cases they were motivated by fear; but the main impulse was economic: the desire to ensure the [continued receipt] of money transfers from relatives in other Arab States or of salary payments by the Jordanian Government. Many of those who left the West Bank were registered with UNRWA as refugees. The certainty that they would continue to receive UNRWA assistance served as encouragement.", rtl:"",
     where:"Israel's second aide-memoire to the UN Special Representative, 1967, printed in the Gussing Report (UN doc. A/6797 / S/8158), Annex VI, p. 83 (two typing slips in the UN print corrected in brackets). It speaks of the West Bank as a whole. On p. 85: those who crossed between 5 June and 4 July ‘have been permitted to return … as a gesture of goodwill’."},
    {quote:"We saw the demolished houses, the ground totally burnt, scattered organs of animals. There were rumors among the residents that the Jews were coming to kill everyone. I was very scared.", rtl:"",
     where:"‘Fatma’ (a pseudonym), ten years old in ʿAqabat Jabr camp in 1967, interviewed there in 2018–19: Salwa Alinat Abed, ‘Double Refugees’, in June 1967 in Personal Stories of Palestinians and Israelis (Göttingen 2022), p. 219. Published in English; her words in the original language were not seen. Her family, refugees of 1948, went by bus to the East Bank and did not return."},
    {quote:"During his visits to several refugee camps on the East Bank, newly displaced persons consistently informed the Special Representative that they had left the West Bank under pressure and that they had suffered many atrocities. … The truth seems to lie somewhere between an Israel statement that ‘no encouragement’ was given to the population to flee, and the allegations about the use of brutal force and intimidation made by refugees.", rtl:"",
     where:"Nils-Göran Gussing, the UN Secretary-General's Special Representative, report of 15 September 1967 (A/6797 / S/8158), paras. 49–50, pp. 13–14. Para. 48: he received ‘no specific reports’ of people physically forced across, but ‘persistent reports of acts of intimidation’, of loudspeaker cars, and of buses and trucks put at people's disposal."},
    {quote:"Finally, the Jordan Government claimed that the approvals given by the Israel authorities excluded UNRWA-registered refugees and those displaced persons accommodated in emergency camps on the East Bank as well as displaced persons originating from the areas of Jerusalem, Bethlehem and Jericho.", rtl:"",
     where:"Jordan's position on the return, as the Gussing Report records it, para. 194, p. 54. Israel's position, para. 191: ‘the Jordanian authorities did not make full use of the permits issued’."},
    {quote:`בינתיים מתאשרת הערכתנו המקורית, שמניעי הירדנים הם פוליטיים ביסודם ולא הומניטריים. עדות לכך המספר ההולך וקטן של חוזרים`, rtl:"he",
     trans:"Meanwhile our original assessment is confirmed, that the Jordanians' motives are basically political and not humanitarian. Evidence of this is the steadily decreasing number of returnees",
     where:"Foreign Minister Abba Eban to the Israeli cabinet, 27 August 1967, minutes p. 6, item 763 (declassified copy, NYU Faculty Digital Archive). He speaks of the return in general, not of the Jericho camps."}],
   more:["How many returned: by 9 September 1967 Jordan counted 14,150 returnees and Israel 14,056, out of some 170,000 people who applied (Gussing Report, para. 190). UNRWA: only about 3,000 of 93,000 eligible registered refugees were let back, with ‘very few from among the refugees formerly living in UNRWA camps on the West Bank’; ‘the reasons for the frustration of these hopes are disputed’ (A/6713, para. 36).",
     "A year later UNRWA wrote that ‘some of its best camps, schools, clinics and other facilities stand idle in Jericho’ while their former inhabitants lived in tents east of the river (A/7213, para. 39).",
     "Nur Masalha, ‘1967: Why Did the Palestinians Leave?’ (Shaml Newsletter 7, 1997), holds that the people of the three camps, ‘over 50,000 people, fled or were expelled’, and ties this to an organised bus operation to the Allenby Bridge, citing the Israeli historians Uri Milstein and Meir Paʿil.",
     "Still to read: Dodd and Barakat, River Without Bridges (1969); Atwa Jaber, Jerusalem Quarterly 94 (2023); Tom Segev, 1967; Benny Morris, Righteous Victims."],
   alt:"Israel in 1967: people left from fear and above all for economic reasons, without encouragement, and Jordan held up the return. Refugees and Jordan: people left under pressure, and Israel's permits shut out camp refugees and people of the Jericho area. The UN's representative put the truth ‘somewhere between’. Later writers range from flight in panic to organised expulsion."};

const TELL = [35.4439, 31.8711];
const SITES = [
  {id:"tell", at:TELL, side:"left", phases:[
    {from:-9500, to:-3300, name:"Jericho (Neolithic town and tower)", state:"active", blurb:"One of the first towns, with a stone wall and tower of about 8000 BCE; settlement goes on with gaps.", known:"consensus", basis:"K. Kenyon's excavations (1952–58; to cite); the tower itself."},
    {from:-3300, to:-1550, name:"Jericho (Canaanite walled city)", state:"active", blurb:"Early and Middle Bronze walls and ramparts.", known:"consensus", basis:"Kenyon; the Italian–Palestinian expedition (Nigro, from 1997; to cite)."},
    {from:-1550, to:-1100, name:"Jericho (slight traces)", state:"ruin", blurb:"Little Late Bronze settlement found; debated.", known:"consensus", basis:"Kenyon; Bienkowski 1986; Wood 1990 (debate; to cite)."},
    {from:-1100, to:-586, name:"Jericho (Iron Age town)", state:"active", blurb:"A town of Israel, then Judah.", known:"consensus", basis:"Excavations; 1 Kings 16:34 (to quote)."},
    ...perPeriod(-586, 2027, {name:"Tell es-Sultan (ruin)", state:"ruin", blurb:"The ancient mound by the spring of Ein es-Sultan; a World Heritage site since 2023.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"palaces", at:[35.4337, 31.8537], side:"right", phases:[
    {from:-150, to:-37, name:"Hasmonean winter palaces", state:"active", blurb:"Palaces and pools at the mouth of Wadi Qelt.", known:"consensus", basis:"E. Netzer's excavations (to cite)."},
    {from:-37, to:324, name:"Herod's winter palaces", state:"active", blurb:"Herod's palace complex on both banks of the wadi.", known:"consensus", basis:"Josephus; Netzer (to quote)."},
    ...perPeriod(324, 2027, {name:"Tulul Abu el-ʿAlayiq (ruin)", state:"ruin", blurb:"The ruins of the Hasmonean and Herodian palaces.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"town", at:[35.4610, 31.8560], side:"left", phases:[
    {from:324, to:638, name:"Jericho (Byzantine town)", state:"active", blurb:"The town where Jericho stands today; the ‘Peace on Israel’ synagogue.", known:"consensus", basis:"The Madaba Map; the synagogue mosaic (to quote)."},
    {from:638, to:1099, name:"Arīḥā", state:"active", blurb:"Chief town of the Jordan valley district.", known:"consensus", basis:"Al-Muqaddasi (to quote)."},
    {from:1099, to:1917, name:"Arīḥā (village in the oasis)", state:"active", blurb:"A town of sugar mills, then a poor village.", known:"consensus", basis:"Ottoman register 1596; Survey of Western Palestine (to quote)."},
    {from:1917, to:1948, name:"Jericho (Mandate town)", state:"active", blurb:"A winter resort; 3,010 people in 1945.", basis:"Village Statistics 1945, p. 24."},
    {from:1948, to:1967, name:"Jericho (Jordanian West Bank)", state:"active", blurb:"The town amid three refugee camps.", basis:"UNRWA 1967 (A/6723/Add.1, para. 9): 73,000 people in the Jericho area before the war."},
    {from:1967, to:1968, exact:true, name:"Jericho (June 1967)", state:"active", blurb:"Taken by Israel; many leave for the East Bank. Contested: see the 1967 stop.", basis:"UNRWA 1967 (A/6713, para. 30)."},
    {from:1968, to:1994, name:"Jericho (under Israeli military rule)", state:"active", blurb:"Under military government.", basis:"General knowledge; to anchor."},
    {from:1994, to:2027, exactFrom:true, name:"Jericho (Arīḥā)", state:"active", blurb:"The first West Bank town under the Palestinian Authority.", basis:"General knowledge."}
  ]},
  {id:"mafjar", at:[35.4597, 31.8825], side:"right", phases:[
    {from:740, to:1099, name:"Khirbat al-Mafjar (Hisham's palace)", state:"active", blurb:"An Umayyad palace with baths and a great mosaic, of the 740s; damaged by the earthquake of 749.", known:"consensus", basis:"R. W. Hamilton's excavations (1935–48; to cite)."},
    ...perPeriod(1099, 2027, {name:"Hisham's palace (ruin)", state:"ruin", blurb:"The ruined Umayyad palace with its ‘tree of life’ mosaic.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"aqabat", at:[35.4417, 31.8381], side:"right", phases:[
    {from:1948, to:1967, name:"ʿAqabat Jabr refugee camp", state:"active", blurb:"The largest of Jericho's camps: about 30,000 refugees of 1948 before the 1967 war, by UNRWA's later count.", basis:"UNRWA camp profile (a later summary, not a 1967 document)."},
    {from:1967, to:1968, exact:true, name:"ʿAqabat Jabr (June 1967)", state:"active", blurb:"Nearly all its people cross to the East Bank; UNRWA later counts about 25,000 displaced from this camp. Contested: see the 1967 stop.", basis:"UNRWA 1967 (A/6713, para. 30) for the Jericho area; UNRWA camp profile for the camp."},
    {from:1968, to:2027, name:"ʿAqabat Jabr refugee camp", state:"active", blurb:"A much smaller camp since 1967.", basis:"UNRWA camp profile."}
  ]},
  {id:"einsultan", at:[35.4462, 31.8778], side:"right", phases:[
    {from:1948, to:1967, name:"ʿEin as-Sultan refugee camp", state:"active", blurb:"A camp of 1948 refugees below the ancient mound.", basis:"General knowledge; figures to anchor."},
    {from:1967, to:1968, exact:true, name:"ʿEin as-Sultan (June 1967)", state:"active", blurb:"Most of its people cross to the East Bank. Contested: see the 1967 stop.", basis:"UNRWA 1967 (A/6713, para. 30), for the Jericho area as a whole."},
    {from:1968, to:2027, name:"ʿEin as-Sultan refugee camp", state:"active", blurb:"A small camp since 1967.", basis:"General knowledge; to anchor."}
  ]}
];

const CITY_NAMES = [
  {from:-9500, to:-1100, name:"Jericho (Tell es-Sultan)"},
  {from:-1100, to:638,   name:"Jericho · Yeriḥo"},
  {from:638,   to:2027,  name:"Arīḥā · Jericho"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"walled", from:-8000, to:-6000, ring:oval(35.4440, 31.8710, 0.0012, 0.0016)},
  {cls:"walled", from:-3300, to:-1550, ring:oval(35.4440, 31.8710, 0.0012, 0.0016)},
  {cls:"sprawl", from:1948,  to:2027,  ring:oval(35.4550, 31.8580, 0.0120, 0.0150)}
];

const NAMES = [
  {form:"יְרִיחוֹ Yeriḥo", lang:"Hebrew (Bible)", when:"Biblical", anchor:"Joshua 6; 1 Kings 16:34 (to quote)."},
  {form:"Ἱεριχώ Hiericho", lang:"Greek", when:"Hellenistic and Roman", anchor:"Josephus; the Madaba Map (to quote)."},
  {form:"أريحا Arīḥā", lang:"Arabic", when:"From the 7th c.", anchor:"Arab geographers (to quote)."}
];
const NAME_MORE = ["The Bible also calls it ‘the city of palms’ (Deuteronomy 34:3)."];
const NAME_ALT = "The name is often linked to the moon (Hebrew yareaḥ) or to fragrance (reaḥ); neither is certain.";

ATLAS.addCity({
  id: "jericho", name: "Jericho", title: "Jericho through time",
  tri: [{t:"יריחו", lang:"he"}, {t:"أريحا", lang:"ar"}, {t:"Jericho"}],
  center: [35.4450, 31.8620], zoom: 13.2, start: 0.1,
  labelAt: [35.4450, 31.8800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Yeriḥo · Hiericho · Arīḥā · Jericho"
});
})();
