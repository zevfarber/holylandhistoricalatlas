// Belvoir / Kawkab al-Hawa / Kokhav ha-Yarden: a Frankish fortress above the Jordan valley, sold to the Hospitallers in
// 1168, besieged by Saladin 1187–89; dismantled about 1219; the Arab village of Kawkab al-Hawa in its ruins; emptied in
// 1948; excavated and a national park. Started 23 Dec 2026 (first lean pass, city pipeline, round 2). Removal stop: "1948"
// (bare frame). The 1189 surrender (garrison leaves under amān, to Tyre per Ibn al-Athīr) goes on the card, not a stop (belvoir-check applied 29 Dec 2026). Positions approximate.
(function(){

const STOPS = [
  {name:"Frankish castle", from:1140, to:1187, ruler:"The Crusader Kingdom of Jerusalem (the Hospitallers from 1168)", tint:"#e5c686", note:"A Frankish lord builds a tower here; in 1168 it is sold to the Knights Hospitaller, who build a concentric castle, Belvoir, ‘fair view’ (to anchor)."},
  {name:"Siege", from:1187, to:1189, event:true, ruler:"The Hospitallers, besieged by Saladin", tint:"#d8a898", note:"After Ḥaṭṭīn, Saladin's forces blockade the castle; it falls in the middle of Dhū l-Qaʿda 584, January 1189. Saladin's secretaries ʿImād al-Dīn and Bahāʾ al-Dīn, and Ibn al-Athīr, write that the defenders asked for safety and were granted it; Ibn al-Athīr says they were sent to Tyre. The Frankish Eracles also has it surrendered on terms. Ibn Kathīr, two centuries later, writes that Saladin killed those in it."},
  {name:"Ayyubid fort, then ruin", from:1189, to:1550, ruler:"The Ayyubids, then the Mamluks", tint:"#cdb8a2", note:"The Ayyubids hold it and dismantle it about 1219 for fear of the Fifth Crusade (to anchor). The Franks get it back by treaty in 1241 but do not rebuild it (to anchor)."},
  {name:"Kawkab al-Hawa", from:1550, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"An Arab village grows in the castle ruins, Kawkab al-Hawa, ‘star of the wind’ (Ottoman register and later counts, to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War", tint:"#d6c2a0", note:"The people of Kawkab al-Hawa leave or are driven out in 1948. Accounts differ; each side's own words are being gathered."},
  {name:"National park", from:1949, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"The castle is excavated from 1966 and becomes the Kokhav ha-Yarden national park (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "castle", "status": "draft", "claim": "In January 1189 the Hospitaller garrison of Belvoir surrendered to Saladin under a grant of safety and was sent to Tyre.", shows:"Ibn al-Athīr, writing in Mosul within a generation: safety granted and the garrison sent to Tyre. Saladin's secretaries ʿImād al-Dīn (who was there) and Bahāʾ al-Dīn also tell of a surrender on terms, and so does the Frankish Eracles. Only Ibn Kathīr, two centuries later, says those inside were killed.", "quote": "فلما رأى الفرنج ذلك اذعنوا بالتسليم وطلبوا الامان فأمنهم وتسلم الحصن منهم منتصف ذي القعدة وسيرهم الى صور فوصلوا اليها", "rtl": true, "trans": "When the Franks saw this, they submitted to surrender and asked for safety. He gave them safety, received the fortress from them in the middle of Dhū l-Qaʿda, and sent them to Tyre, and they reached it.", "transNote": "AI translation (Claude)", "where": "Ibn al-Athīr (d. 1233), al-Kāmil, year 584, ‘The taking of Kawkab’, ed. Tornberg, vol. 12 (Uppsala 1853), p. 14. He goes on to blame Saladin's ‘negligence in releasing everyone whom he besieged’, since the Franks gathered in Tyre.", "also": [{"claim": "ʿIMĀD AL-DĪN, SALADIN'S SECRETARY, WHO WAS THERE.", "quote": "فتسلمه بأمانه * وأذهب سكون سكانه * فأخرجهم راغمين وأحرجهم غارمين * وتركوا الحصن بكل ما فيه", "rtl": true, "trans": "He received it by granting it safety, and took away the tranquillity of its inhabitants. He brought them out against their will and pressed them hard, making them bear loss. They left the fortress with everything in it.", "transNote": "AI translation (Claude)", "where": "ʿImād al-Dīn al-Iṣfahānī (d. 1201), al-Fatḥ al-qussī fī al-fatḥ al-qudsī, ‘The siege of Kawkab and its taking’, pp. 166–167 (archive.org scan of Landberg's edition)."}, {"claim": "BAHĀʾ AL-DĪN IBN SHADDĀD.", "quote": "ولما أحس العدو المخذول على أنه مأخوذ طلب الأمان فأجابهم إلى ذلك وأمنهم وتسلمها في منتصف ذي القعدة", "rtl": true, "trans": "When the forsaken enemy sensed that he was about to be taken, he asked for safety. He granted them that and gave them safety, and received it in the middle of Dhū l-Qaʿda.", "transNote": "AI translation (Claude)", "where": "Bahāʾ al-Dīn (d. 1234), al-Nawādir al-sulṭāniyya, RHC Historiens orientaux III (Paris 1884), pp. 119–120 (the editors: 5 January 1189)."}, {"claim": "THE FRANKISH ERACLES.", "quote": "Quant Salahadin ot eu ces .II. chasteaus, si s'en ala a Beau Veir, qui estoit del Ospital de Saint Johan, et au Crac, et a Mont Real, et les ot toz ausi a fiance", "trans": "When Saladin had had these two castles, he went to Beau Veir, which belonged to the Hospital of Saint John, and to the Crac and Montréal, and he took them all likewise on terms of good faith.", "transNote": "AI translation (Claude)", "where": "L'Estoire de Eracles, RHC Historiens occidentaux II (Paris 1859), p. 188; a later continuation of William of Tyre. It says the castles had been besieged ‘two years or more’."}, {"claim": "IBN KATHĪR, TWO CENTURIES LATER.", "quote": "فحاصر قلعة كوكب حتى أخذها، وقتل من بها", "rtl": true, "trans": "He besieged the castle of Kawkab until he took it, and killed those who were in it.", "transNote": "AI translation (Claude)", "where": "Ibn Kathīr (d. 1373), al-Bidāya wa-l-nihāya, Cairo: al-Saʿāda, vol. 12, p. 330, year 584 (Wikisource text). He also calls the Hospitallers ‘the most hated kind of Franks to the sultan’."}], "more": ["Ernoul's chronicle (ed. Mas Latrie, 1871) has no account of the surrender of Belvoir."]};
PERIOD_ANCHORS[3] = {"site": "castle", "status": "draft", shows:"The figures of 1945 give Kawkab al-Hawa 300 people, all Arabs, and 9,949 dunams.", "claim": "The British Mandate's village list of 1945 counts 300 Arabs in Kawkab al-Hawa, with 9,949 dunams of land.", "quote": "Kaukab el Hawa  300  300  6,125  3,824  9,949", "where": "Sami Hadawi's 1970 table of the Government of Palestine's Village Statistics 1945, Beisan Sub-District, p. 43 (columns: Arabs, total population, Arab-owned land, public land, total dunams). The original 1945 page (p. 6, as at 1 April 1945) splits the 3,824 into 3,661 dunams of public land and 163 of roads, railways, rivers and lakes."};

const SITES = [
  {id:"castle", at:[35.5215, 32.5956], side:"left", phases:[
    ...perPeriod(1140, 1219, {name:"Belvoir", state:"active", blurb:"The castle (OpenStreetMap way 121527147).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1219, 1550, {name:"Belvoir (ruins)", state:"ruin", blurb:"The dismantled castle. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1550, 1948, {name:"Kawkab al-Hawa", state:"active", blurb:"The village in the ruins. Position approximate.", known:"general", basis:"To anchor."}),
    ...perPeriod(1948, 2027, {name:"Kokhav ha-Yarden (Belvoir)", state:"ruin", blurb:"The excavated castle, a national park. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1140, to:1550, name:"Belvoir"},
  {from:1550, to:1948, name:"Kawkab al-Hawa"},
  {from:1948, to:2027, name:"Kokhav ha-Yarden"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Belvoir, Coquetum", lang:"French / Latin", when:"Crusader", anchor:"To cite."},
  {form:"كوكب الهوا Kawkab al-Hawā", lang:"Arabic", when:"From the 12th century", anchor:"To cite."},
  {form:"כוכב הירדן Kokhav ha-Yarden", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "belvoir", name: "Belvoir", title: "Belvoir and Kawkab al-Hawa through time",
  tri: [{t:"כוכב הירדן", lang:"he"}, {t:"كوكب الهوا", lang:"ar"}, {t:"Belvoir"}],
  center: [35.521, 32.595], zoom: 15.4, start: 0.3,
  labelAt: [35.5210, 32.5965], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Belvoir · Kawkab al-Hawa · Kokhav ha-Yarden"
});
})();
