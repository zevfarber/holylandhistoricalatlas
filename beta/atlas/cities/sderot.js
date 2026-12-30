// Sderot and Najd: the Arab village of Najd on the coastal plain east of Gaza, emptied in May 1948 (own stop, bare frame);
// Sderot, a development town founded 1951 near its lands; rocket and mortar fire from Gaza from 2001 (own period);
// 7 October 2023 (own event stop, DYNAMITE: live with every side since 30 Dec 2026) and the evacuation of the town that followed (own stop, bare frame).
// Started 27 Dec 2026 (first lean pass, city pipeline). Claude research 29 Dec 2026: VS 1945 and the 2023 evacuation anchored; 1948 and 7 October still bare frames. No quotes from memory.
(function(){

const STOPS = [
  {name:"Najd", from:1596, to:1917, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"A Muslim village on the plain east of Gaza, in the district of Gaza (Ottoman records and travellers, to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Gaza district)", tint:"#d8b4b4", note:"A farming village of the Gaza district (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In May 1948 the people of Najd leave or are driven out. Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Development town", from:1949, to:2001, ruler:"Israel", tint:"#b4c6e0", note:"A transit camp for immigrants is set up near Najd's lands in 1951 and grows into the town of Sderot, home to immigrants from North Africa, Kurdistan and Iran, and later from the former Soviet Union and Ethiopia (to anchor). Its music scene becomes known across Israel (to anchor)."},
  {name:"Under fire", from:2001, to:2023, ruler:"Israel", tint:"#c9c0d8", note:"From 2001 rockets and mortars fired from Gaza fall on Sderot; the town builds shelters at bus stops and playgrounds (to anchor). Each side's own words on the fire and the response are still being gathered."},
  {name:"7 October 2023", from:2023, to:2024, exact:true, event:true, ruler:"Israel", tint:"#d8a898", note:"On 7 October 2023 armed men from Gaza enter Sderot. The UN Commission of Inquiry records 13 civilians, eight of them over 65, killed at a bus stop; the army's later inquiry, as reported, counts 41 Hamas fighters and 53 civilians and security personnel killed, 16 of them in the battle for the police station, retaken by the police the next morning. The Qassam Brigades said their fighters were fighting in Sderot; Hamas says its fighters targeted only soldiers and armed men, which the UN Commission rejects."},
  {name:"Evacuation and return", from:2023, to:2026, exactFrom:true, ruler:"Israel", tint:"#c9c0d8", note:"From 10 October 2023 the state houses Sderot's elderly and those without family support in hotels, and from 14 October all the town's people, some 31,000, are offered the same; (Knesset Research Center, November 2023). By the mayor's count only about a tenth stay. Gradual return is allowed from late December 2023, and the government sets the return of Sderot's residents from 1 March 2024; some stay away longer. Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "najd", "status": "draft", "claim": "The Government of Palestine's figures of 1945 count 620 Arabs in Najd, with 13,576 dunams of land.", shows:"The Mandate government's own village table, published in 1945: one line for Najd in the Gaza sub-district. The population is the government's estimate for the end of 1944.", "quote": "Najd  620  620  12,669  495  412  13,576", "where": "Government of Palestine, Village Statistics 1945, Gaza Sub-District, Table I, p. 46 of the edition by Sami Hadawi (1970) (columns: Arabs, total population; Arab-owned, Jewish-owned, public land, total dunams)."};
PERIOD_ANCHORS[6] = {"site": "sderot", "status": "draft", "claim": "After 7 October 2023 the state offered all of Sderot's people, 31,000 by the Knesset survey's count, lodging away from the town, approved afterwards by Government Decision 988.", shows:"A Knesset Research and Information Center survey of November 2023, summing up the government's decisions: who was offered lodging and from when. It does not say how many actually left or when they returned.", "quote": "החל מה-14 באוקטובר, המענה הורחב לכלל התושבים, בהיקף כולל של 31,000 תושבים", "rtl": true, "trans": "From 14 October the provision was extended to all residents, on a total scale of 31,000 residents.", "transNote": "AI translation (Claude)", "where": "Michal Lerer, Evacuation plans for the population, part 2: since the outbreak of the Iron Swords war (Hebrew), Knesset Research and Information Center, 12 November 2023, p. 13 (fs.knesset.gov.il). The sentence before: from 10 October lodging and hospitality were given to about 4,000 Sderot residents who were elderly or lacked family support, under the Defence Ministry's ‘Mashav Ruaḥ’ plan; Government Decision 988 of 23 October 2023 approved it after the fact.", "more": ["Sderot's mayor Alon Davidi, 14 November 2023 (C14): ‘Only about ten percent of the residents remained in the city’; in October 2024 (Maariv) he spoke of more than 30,000 evacuated to hotels and of residents who stayed.", "Return: Government Decision 1193 (29 December 2023) let localities 4–7 km from Gaza return gradually; a joint announcement of the Prime Minister and Finance Minister (18 February 2024) set the return of Sderot's residents from 1 March 2024, with hotels until 7 July (later 15 August); Decision 1478 (29 February 2024) gave return grants (National Insurance Institute, 21 March 2024; JDN, 18 February 2024). The decisions' full texts were not read."]};
PERIOD_ANCHORS[5] = {"site": "sderot", "status": "draft", "contested": true, shows:"Each side in its own words: the UN Commission of Inquiry (June 2024) on the killing of 13 older people at a bus stop; the Israeli police and the army's later inquiry, as Israeli media reported them; the Qassam Brigades' own communiqué that its fighters were fighting in Sderot, and Hamas's general account of 7 October, with the UN Commission's reply; and residents who left. Death tolls differ by who counts and what is counted.", "claim": "On 7 October 2023 armed men from Gaza enter Sderot, kill civilians in the streets and at a bus stop, and hold the police station until it is retaken the next morning.", "quote": "One attack on older people took place at a bus-stop in Sderot, where militants killed 13 civilians, including eight persons over the age of 65, shortly after 06:53 on 7 October.", "where": "UN Independent International Commission of Inquiry, detailed findings, A/HRC/56/CRP.3, 10 June 2024, pp. 36–37, para. 191 (UN Digital Library). Para. 280 (p. 55) lists Sderot among the places where it found that members of Hamas's military wing and other armed groups intentionally killed civilians.", "also": [{"claim": "THE ISRAELI POLICE, 8 OCTOBER 2023.", "quote": "החל משעות הבוקר של אתמול, חג שמחת תורה, פועלים כוחות משטרת המחוז הדרומי ולוחמי הימ\"מ לניטרול מחבלים שחדרו לתחנת משטרת שדרות. לפני בוקר הושגה שליטה מלאה וכוחותינו ניטרלו כ-10 מחבלים חמושים בתחנה.", "rtl": true, "trans": "Since the morning hours of yesterday, the holiday of Simchat Torah, forces of the Southern District police and Yamam fighters have been operating to neutralise terrorists who infiltrated the Sderot police station. Before morning full control was achieved and our forces neutralised about 10 armed terrorists in the station.", "transNote": "AI translation (Claude)", "where": "Police announcement as printed by Kikar HaShabbat, 8 October 2023 (the police's own release not seen)."}, {"claim": "THE ISRAELI ARMY'S INQUIRY, APRIL 2025.", "quote": "על העיר פשטו 41 מחבלי חמאס משלושה כיוונים, רצחו 53 אזרחים ואנשי כוחות ביטחון ונבלמו סופית רק אחרי קרב קשה במבנה תחנת המשטרה.", "rtl": true, "trans": "41 Hamas terrorists raided the city from three directions, murdered 53 civilians and security personnel, and were finally stopped only after a difficult battle in the police station building.", "transNote": "AI translation (Claude)", "where": "Ynet, 9 April 2025, reporting the IDF inquiry led by Col. Nitai Okshi (the IDF's own publication not seen); the same report: 16 dead in the battle for the station, ten police officers and six civilians. Sderot's mayor Alon Davidi counts 73 residents, guests, soldiers and police killed ‘on 7/10 and in the days that followed’."}, {"claim": "THE QASSAM BRIGADES (HAMAS), 8 OCTOBER 2023.", "quote": "مدفعية القسام تقوم بدك مواقع العدو وتحصيناته وإسناد القوات العاملة في الميدان بالدعم الناري بقذائف الهاون والصواريخ والتي كان آخرها إسناد المجاهدين في سديروت من خلال قصف أماكن تواجد العدو في المغتصبة بـ100 صاروخ", "rtl": true, "trans": "The Qassam artillery is pounding the enemy's positions and fortifications and supporting the forces operating in the field with fire support by mortar shells and rockets, the latest of which was supporting the mujahideen in Sderot by shelling the places where the enemy was present in the usurped settlement with 100 rockets.", "transNote": "AI translation (Claude)", "where": "Abu Obeida, Qassam Brigades spokesman, Qassam website, 8 October 2023, 12:22. Hamas's general account (‘Our Narrative’, January 2024), quoted by the UN Commission (A/HRC/56/CRP.3, para. 269), says its fighters ‘only targeted the occupation soldiers and those who carried weapons’; the Commission (para. 270) answers that this contradicts hundreds of items of visual material and witnesses' reports."}, {"claim": "RESIDENTS WHO LEFT, OCTOBER 2023.", "quote": "איבדנו חברים בעיר, ואנחנו יושבים פה על רצפה של בית המלון ומשתתפים בהלוויות דרך זום כי אנחנו לא יכולים להגיע לשם.", "rtl": true, "trans": "We lost friends in the city, and we are sitting here on the floor of the hotel and taking part in funerals through Zoom because we cannot get there.", "transNote": "AI translation (Claude)", "where": "Oren Peretz of Sderot, in a Tel Aviv hotel, to Ynet (Hadar Gil-Ad), 16 October 2023. In April 2025 another resident, Doron Shabtai, told Charedim 10 that ‘the IDF was not here on that day. There were police officers and civilians here’."}]};
const SITES = [
  {id:"najd", at:[34.5700, 31.5290], side:"left", phases:[
    ...perPeriod(1596, 1948, {name:"Najd", state:"active", blurb:"The village. Position approximate (Wikipedia coordinates).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of Najd", state:"ruin", blurb:"The village site after 1948; a few people are said to have stayed or come back for a time. See the 1948 stop. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"sderot", at:[34.5943, 31.5313], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Sderot", state:"active", blurb:"The town. Position: OpenStreetMap relation 13481563.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1596, to:1949, name:"Najd"},
  {from:1949, to:2027, name:"Sderot"}
];

const EXTENTS = [];

const NAMES = [
  {form:"نجد Najd", lang:"Arabic", when:"Ottoman period to 1948", anchor:"To cite."},
  {form:"שדרות Sderot", lang:"Hebrew", when:"From 1951", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "sderot", name: "Sderot", title: "Sderot and Najd through time",
  tri: [{t:"שדרות", lang:"he"}, {t:"سديروت", lang:"ar"}, {t:"Sderot"}],
  center: [34.585, 31.530], zoom: 13.4, start: 0.5,
  labelAt: [34.5943, 31.5345], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Sderot · Najd · שדרות · نجد"
});
})();
