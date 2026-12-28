// Kerak / al-Karak: Moabite stronghold (often identified with biblical Kir-hareseth), Byzantine Characmoba, the Crusader
// castle of 1142, Saladin's sieges of 1183 and 1184, Ayyubid and Mamluk seat, Ottoman town, the 1910 revolt, a Jordanian
// city. Started 23 Dec 2026 (first lean pass, city pipeline, round 2). Removal stop: "1880s", Christian families leave
// for Madaba (frame; year and cause to anchor). Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Moabite town", from:-900, to:-582, ruler:"The kingdom of Moab", tint:"#cba3b3", note:"Many scholars identify Kerak with Kir-hareseth, where the Book of Kings says Israel's allies besieged the king of Moab (2 Kings 3:25; scholarship has no firm date for the sources of this book, and suggested dates range widely). The identification and the Iron Age remains are still being researched."},
  {name:"Characmoba", from:-582, to:636, ruler:"Babylon, Persia, the Nabataeans, then Rome and Byzantium", tint:"#d2c4a8", note:"Characmoba appears on the Madaba mosaic map of the 6th century (to anchor)."},
  {name:"Village", from:636, to:1142, ruler:"The caliphates", tint:"#cdb8a2", note:"A small place on the King's Highway (to anchor)."},
  {name:"Crusader castle", from:1142, to:1188, ruler:"The Kingdom of Jerusalem (lordship of Oultrejordain)", tint:"#c8a8a8", note:"Pagan the Butler builds the castle in 1142; Reynald of Châtillon later holds it and raids Muslim caravans. Saladin besieges it in 1183, during a wedding, and again in 1184 (to anchor)."},
  {name:"Ayyubid and Mamluk citadel", from:1188, to:1516, ruler:"The Ayyubids, then the Mamluks", tint:"#cdb8a2", note:"The garrison surrenders under a safe-conduct in Ramadan 584 (late 1188) after a siege of a year and a half, as an Arabic historian of the next century tells. Under the Mamluks Kerak is a provincial seat; Baybars rebuilds the citadel (to anchor)."},
  {name:"Ottoman town", from:1516, to:1880, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A town of Muslim and Christian clans with wide autonomy; Ibrahim Pasha's troops take it in 1834 (to anchor)."},
  {name:"1880", from:1880, to:1881, exact:true, ruler:"The Ottoman Empire", tint:"#d8a898", note:"In 1880, by the Latin church's historians and a traveller of the time, Christian families of Kerak, led by the shaykhs of the ʿUzayzāt, leave for Madaba with an Italian Latin missionary, after a feud with the ruling Majālī. Accounts of the cause differ: one historian of Madaba gives the abduction of an ʿUzayzāt woman, a tribal history a Muslim's proposal of marriage to her; the ʿUzayzāt today date the move to 1879 and call it a choice, not a flight. The Latin Patriarchate had obtained the plain of Madaba for them from the Ottoman authorities. A Muslim Karaki or Ottoman account is still to come."},
  {name:"Late Ottoman town", from:1881, to:1921, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"An Ottoman governor is posted in 1893. In 1910 the town rises against conscription and the census, and the revolt is put down (to anchor)."},
  {name:"Jordanian city", from:1921, to:2026, ruler:"The Emirate of Transjordan, then Jordan", tint:"#c8b9a8", note:"A provincial capital; the castle is a museum and a landmark (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[4] = {"site": "castle", "status": "draft", shows:"Two Arab historians and a French chronicle agree that Kerak gave up on terms, with its people's lives spared.", "claim": "An Arabic historian of the 13th century tells that Kerak held out for a year and a half after Hattin and surrendered to Saladin's forces under a safe-conduct in Ramadan 584 (October–November 1188).", "quote": "ولم يزل حصن الكرك محاصرا إلى أن فتحه الله في شهر رمضان سنة أربع وثمانين، من نائب البرنس أرناط بالأمان، بعد أن حوصر سنة ونصفا.", "rtl": "ar", "trans": "The fortress of Kerak remained under siege until God opened it, in the month of Ramadan of the year 584, from the deputy of Prince Arnāṭ [Reynald], under a safe-conduct, after it had been besieged for a year and a half.", "transNote": "AI translation (Claude)", "where": "ʿIzz al-Dīn Ibn Shaddād (d. 1285), al-Aʿlāq al-khaṭīra fī dhikr umarāʾ al-Shām wa-l-Jazīra, section on Kerak and Shawbak, Shamela digital text, p. 73 in the library's automatic numbering, not the printed page (shamela.ws/book/758/73). Arabic from the library's digital text.", "more": ["Ibn Shaddād goes on that Saladin gave Kerak to his brother al-ʿĀdil, and that Reynald, taken at Hattin, was killed by Saladin's own hand."], "also": [{"claim": "Ibn al-Athīr: the Franks, starved out, asked al-ʿĀdil for safe-conduct and were granted it.", "quote": "فوصلته رسل الفرنج من الكرك يبذلون تسليم القلعة اليه ويطلبون الأمان فأجابهم الى ذلك", "rtl": "ar", "trans": "The envoys of the Franks from Kerak reached him, offering to surrender the fortress to him and asking for safe-conduct, and he granted them this.", "transNote": "AI translation (Claude)", "where": "Ibn al-Athīr, al-Kāmil fī l-taʾrīkh, ed. C. J. Tornberg, vol. 12 (Leiden), p. 12, year 584 (archive.org kamil-Tornberg). Arabic as read by the checker from the scan and translated by AI; not yet checked by a native reader."}, {"claim": "The Latin side (Old French continuation of William of Tyre): the garrison surrendered with their lives spared, and Saladin had them escorted to Christian lands.", "quote": "si rendirent le chastel as Sarrasins, sauves lor vies", "trans": "they surrendered the castle to the Saracens, their lives being spared", "transNote": "AI translation", "where": "L'Estoire de Eracles empereur, book 23, ch. 54, in Recueil des historiens des croisades, Historiens occidentaux, vol. 2 (Paris, 1859), pp. 81–82. It says that before surrendering they had sold their wives and children for food, and that Saladin had them bought back, gave them gifts and ‘les fist conduire en terre de Crestiens’. It dates the surrender to 1187 and says Kerak held out two years without a siege; Ibn Shaddād gives Ramadan 584 (1188) after a siege of a year and a half."}]};
PERIOD_ANCHORS[6] = {"site": "town", "status": "draft", shows:"A historian and an Arabic account both trace the move to a quarrel over a woman. Alois Musil heard that the Christians could no longer hold out in Kerak. A society of their descendants says that it was ‘not a flight’ but a choice.", "claim": "A historian of Madaba's Latin church dates the move to late summer 1880 and gives its cause in the feud between the Christian ʿUzayzāt and the Muslim Majālī.", "quote": "the event that sparked the migration of the Christian tribes from al-Karak to Mādabā was the abduction of an al-‘Uzayzat woman.", "where": "Élisabeth Lesnes, ‘Mādabā and its Latin Church of Saint John the Baptist: A Synthesis’, Studies in the History and Archaeology of Jordan 13 (2019), pp. 232–233.", "also": [{"quote": "In late summer 1880, the first emigrants of al-Karak, who arrived in Mādabā with their Italian missionary, Paolo Bandoli", "where": "Same, p. 235. On p. 233 she writes that ‘the Shuyūkh al-‘Uzayzat, already at odds with the al-Majālī decided to leave the Bilad al-Karak permanently’; on p. 234 that Fr. Alessandro Macagno came with them."}, {"quote": "to host the Christian tribes who arrived from Karak (south of Jordan)", "where": "Latin Patriarchate of Jerusalem, ‘Get to know the Latin parish of Madaba’ (lpj.org, 18 May 2024): land obtained in 1880; the families first lived in tents at Dhiban and settled in Madaba in 1881 with a Turkish permit."}, {"claim": "A European traveller who knew the missionary: hostilities went on until the ʿUzayzāt could no longer hold out in Kerak, and they left after Easter 1880.", "quote": "Die Feindseligkeiten dauerten aber an und die ʿAzezât konnten sich in el-Kerak nicht länger halten. … Diese verließen nach dem Osterfeste 1880 el-Kerak in nördlicher Richtung", "trans": "But the hostilities continued, and the ʿAzezât could no longer hold out in el-Kerak. … After the Easter feast of 1880 they left el-Kerak heading north", "transNote": "AI translation", "where": "Alois Musil, Arabia Petraea, vol. 3 (Vienna, 1908), p. 94 (archive.org arabiapetraea03musi). He names the missionary as Abūna Skandar (Alessandro Macagni) in vol. 1 (1907), p. 113."}, {"claim": "A tribal history compiled by a British officer: a Muslim of Kerak loved a girl of the ʿUzayzāt and asked for her hand, and the Christians resolved to leave; they settled in Madaba hoping to go back to Kerak when things calmed down.", "quote": "حدث أن أحب أحد سكان الكرك المسلمين فتاة يقال لها نجمة من عشيرة العزيزات المسيحية وخطبها. فهاج هائج المسيحيين وصمموا على الهجرة من الكرك.", "rtl": "ar", "trans": "It happened that one of the Muslim inhabitants of Kerak loved a girl called Najma, of the Christian ʿUzayzāt tribe, and asked for her hand. The Christians were stirred to anger and resolved to emigrate from Kerak.", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "Frederick G. Peake, Tārīkh sharqī al-Urdunn wa-qabāʾilihā, Arabic translation by Bahāʾ al-Dīn Ṭūqān, pp. 251–252 (archive.org 20220731_20220731_1511)."}, {"claim": "The ʿUzayzāt's own present-day account dates the move to 1879 and says it was not a flight.", "quote": "لم يكن هذا الانتقال هروبًا، بل كان انتقالًا واعيًا نحو الاستقرار والبناء.", "rtl": "ar", "trans": "This move was not a flight, but a conscious move toward settlement and building.", "transNote": "Arabic read by AI and translated by AI; not yet checked by a native reader.", "where": "Good Earth Cooperative Association (Āl Ṣawālḥa, Madaba), ‘The ʿUzayzāt, the battle of Muʾta and the departure to Madaba’ (goodearthcoop.org/uzaizat-tribe). A Karadsheh family history gives 1883 and ‘a forced migration’ (karadsheh.itgo.com)."}], "more": ["How many people left is not given in these sources. A Muslim Karaki or Ottoman account is still to come."]};

const SITES = [
  {id:"castle", at:[35.7013, 31.1804], side:"left", phases:[
    ...perPeriod(1142, 2027, {name:"Kerak Castle", state:"active", blurb:"The castle. Position: OpenStreetMap way 350877997.", known:"consensus", basis:"To cite."})
  ]},
  {id:"town", at:[35.7045, 31.1835], side:"right", phases:[
    ...perPeriod(-900, 2027, {name:"Kerak (town)", state:"active", blurb:"The hilltop town. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-900, to:-582, name:"Kir-hareseth?"},
  {from:-582, to:636, name:"Characmoba"},
  {from:636, to:2027, name:"Kerak"}
];

const EXTENTS = [];

const NAMES = [
  {form:"קיר חרשת Kir-hareseth?", lang:"Hebrew", when:"Iron Age", anchor:"2 Kings 3:25; identification debated (to cite)."},
  {form:"Χαραχμωβα Charachmoba", lang:"Greek", when:"Byzantine", anchor:"Madaba map (to cite)."},
  {form:"Crac, Petra Deserti", lang:"Latin", when:"Crusader", anchor:"To cite."},
  {form:"الكرك al-Karak", lang:"Arabic", when:"Islamic period to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "kerak", name: "Kerak", title: "Kerak through time",
  tri: [{t:"כרך", lang:"he"}, {t:"الكرك", lang:"ar"}, {t:"Kerak"}],
  center: [35.703, 31.182], zoom: 14.6, start: 0.45,
  labelAt: [35.7030, 31.1850], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kir-hareseth? · Characmoba · Kerak"
});
})();
