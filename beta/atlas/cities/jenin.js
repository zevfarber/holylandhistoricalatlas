// Jenin: Ginae of Josephus at the southern edge of the Jezreel Valley; Mamluk khan; Ottoman and Mandate market town; the
// front of 1948; the refugee camp of 1953; the battle of April 2002; the army operation of 2025 that emptied the camp.
// Started 23 Dec 2026 (first lean pass, city pipeline, round 1). Removal stops, all bare frames (2002 DYNAMITE per Zev,
// Dec 11): "1938" (British demolitions in the town), "April 2002" (camp), "2025" (camp emptied). Positions approximate.
// No quotes from memory.
(function(){

const STOPS = [
  {name:"Ginae", from:-100, to:640, ruler:"The Hasmoneans, then Rome and Byzantium", tint:"#d2c4a8", note:"Josephus names Ginae as a village on the border of Samaria and the Great Plain, where Galileans going to Jerusalem were attacked in the 50s CE (to anchor)."},
  {name:"Jinin", from:640, to:1517, ruler:"The caliphates, the Crusaders (Le Grand Gérin), the Ayyubids, then the Mamluks", tint:"#cdb8a2", note:"A small town on the road from Damascus to Egypt; the Mamluks build a khan here (to anchor)."},
  {name:"Ottoman town", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#c9d4b0", note:"Jenin is a market town and district seat; a mosque is founded in 1566 by a Mamluk-Ottoman lady (to anchor)."},
  {name:"British", from:1917, to:1938, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"A town of the northern West Bank hills; in the Arab revolt of 1936–39 it is a centre of the rebels (to anchor)."},
  {name:"1938", from:1938, to:1939, exact:true, ruler:"The British Mandate", tint:"#d6c2a0", note:"In 1938 British forces blow up a large part of Jenin's houses as a collective punishment during the revolt (to anchor). How many houses, and what became of their people, is still being researched; each side's words are being gathered."},
  {name:"War and Jordan", from:1939, to:1953, ruler:"The British Mandate, then the Iraqi army, then Jordan", tint:"#c8b9a8", note:"In June 1948 the Iraqi army holds Jenin against an Israeli attack (to anchor). Refugees from villages of the Haifa and Jezreel areas gather here."},
  {name:"The camp", from:1953, to:2002, ruler:"Jordan, then Israel (from 1967, military government; contested), then the Palestinian Authority (from 1995)", tint:"#c9c0d8", note:"UNRWA sets up Jenin refugee camp in 1953 beside the town (to anchor). Israel takes the West Bank in 1967; Jenin passes to the Palestinian Authority in 1995 (to anchor). The terms used for this rule are contested."},
  {name:"April 2002", from:2002, to:2003, exact:true, ruler:"Israel and the Palestinian Authority (contested)", tint:"#d6c2a0", note:"On 3 April 2002, in Operation Defensive Shield, the Israeli army enters Jenin and its camp, home to about 14,000 people, and holds it under curfew until 18 April; by the UN's account the fighting lasts until about 11 April. Israel says many attacks were launched from the camp and that its soldiers fought among booby-trapped houses; Palestinians and human-rights groups accuse the army of unlawful killings and of destroying homes indiscriminately. By the UN's count at least 52 Palestinians, up to half of them perhaps civilians, and 23 Israeli soldiers die; about 150 buildings are destroyed and 450 families left homeless. Many residents flee before or at the start of the fighting, the UN report says."},
  {name:"Town and camp", from:2003, to:2025, ruler:"The Palestinian Authority, with Israeli raids (contested)", tint:"#c9c0d8", note:"The camp is rebuilt with UN aid (to anchor). The Freedom Theatre is founded in the camp in 2006 (to anchor). Armed groups in the camp and Israeli raids, among them the operation of July 2023, mark these years (to anchor)."},
  {name:"2025", from:2025, to:2026, exact:true, ruler:"Israel and the Palestinian Authority (contested)", tint:"#d6c2a0", note:"From January 2025 an Israeli army operation empties Jenin camp of its people, and many buildings are demolished (to anchor). Why, and whether and when they may return, is told differently; each side's accounts are being gathered, and nothing more is shown until every side is anchored. Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[7] = {"site": "camp", "status": "draft", shows:"Israel speaks of a heavy battle in a booby-trapped camp, and the Palestinian Authority of fighters with rifles and crude explosives. Residents tell of being forced out at gunpoint and of a paralysed man left inside. An Israeli general explains the change to bulldozers, and one of the drivers says that he did not wait.", "claim": "The UN Secretary-General's report of July 2002, written without a visit, sets each side's words side by side.", "quote": "As described by the Government of Israel, “a heavy battle took place in Jenin, during which IDF soldiers were forced to fight among booby-trapped houses and bomb fields throughout the camp, which were prepared in advance as a booby-trapped battlefield”. The Palestinian Authority acknowledges that “a number of Palestinian fighters resisted the Israeli military assault and were armed only with rifles and … crude explosives”.", "where": "Report of the Secretary-General prepared pursuant to General Assembly resolution ES-10/10, UN doc. A/ES-10/186 (30 July 2002), para. 52, p. 11.", "also": [{"claim": "A resident of the camp in his own words, three days after the fighting ended.", "quote": "في اليوم الثامن بدأت قوات الاحتلال وعبر مكبرات الصوت وتحت التهديد بهدم المنازل وارغامهم على رفع الراية البيضاء … وفي منزلي يوجد (٣٤) نفرا حيث يقطن اولادي الخمسة والمتزوجون واضطررنا تحت التهديد بالقتل الى الخروج", "rtl": "ar", "trans": "On the eighth day the occupation forces began, over loudspeakers and under threat of demolishing the houses, to force them to raise the white flag … In my house there were 34 people, where my five children and the married ones live, and under threat of death we were forced to go out.", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "Ḥasan Sulaymān Ḥasan, 67, of Jenin camp, in ‘Eyewitnesses tell of the horrors of the occupation in Jenin camp’ («شهود عيان يروون فظائع الاحتلال في مخيم جنين»), al-Ittiḥād (Haifa, Arabic daily), 21 April 2002, p. 6. His brother Khalīl says there of fourteen of his family: ‘I do not know what became of the rest of my family … whether they were detained or displaced to the villages of the Jenin area.’ National Library of Israel, nli.org.il."}, {"claim": "A resident of the camp, to Human Rights Watch, on her paralysed brother.", "quote": "We tried to beg the soldiers that there was a paralyzed man in there. We even showed them his identity card.", "where": "Bassima Mahmud Rashid Fayid, interviewed 20 April 2002, in Human Rights Watch, Jenin: IDF Military Operations (May 2002), p. 23. Her mother told Amnesty International (Shielded from Scrutiny, Nov 2002, pp. 20–21): ‘We were yelling, “There are women inside” and that Jamal was inside and could not move.’ The reports differ on the date (6, 7 or 12 April)."}, {"claim": "An Israeli general on the change of tactics.", "quote": "After seven to eight days, and after 23 dead, we decided to change tactics and use bulldozers. You bring the bulldozer close to the house, you call on the people to come out, then you destroy it.", "where": "Maj.-Gen. Giora Eiland, head of the IDF Planning Directorate, as quoted by Amnesty International, Shielded from Scrutiny (MDE 15/143/2002, 4 Nov 2002), p. 7. He added: ‘This was the most humanitarian way to deal with the situation.’"}, {"claim": "Israeli soldiers in the camp, in the army's own heritage sheet.", "quote": "(אז) אתה פשוט נכנס לבית, שובר קיר לבית השני ועובר מסלון לסלון, מחדר לחדר.", "rtl": "he", "trans": "(So) you simply go into a house, break a wall through to the next house, and move from living room to living room, from room to room.", "transNote": "AI translation (Grok)", "where": "Yonatan Levinger, medic, Nahal Brigade battalion 932, in IDF, Matzpen Moreshet, ‘Daring in the Jenin refugee camp’ (Hebrew), p. 2 (idf.il)."}, {"claim": "An army bulldozer driver, interviewed a month later.", "quote": "They called out on a bullhorn to warn the residents before I came. But I didn’t give anybody a chance. I didn’t wait.", "where": "Moshe Nissim, reservist D-9 operator, Yediot Aharonot, 31 May 2002 (Zadok Yehezkeli), in B'Tselem's English translation, Operation Defensive Shield: Soldiers' Testimonies (July 2002), p. 14 (Hebrew original not seen)."}], "more": ["Same report, para. 43 (p. 10): 'at least 52 Palestinians, of whom up to half may have been civilians, and 23 Israeli soldiers were dead … Approximately 150 buildings had been destroyed … Four hundred and fifty families were rendered homeless.' Para. 50 (p. 11): in Israel's account the army first surrounded 'the city of Jenin, allowing its inhabitants to depart voluntarily. Approximately 11,000 did so'; para. 51: loudspeaker warnings, and as many as 4,000 civilians may have stayed in the camp. Para. 52 adds: 'Human rights reports support the assertions that some buildings had been booby-trapped by the Palestinian combatants.'", "Para. 57: Israeli officials counted 38 armed men and 14 civilians among the 52 dead; Human Rights Watch documented 22 civilians; Physicians for Human Rights on children, women and older men. Para. 56: a senior Palestinian Authority official's figure of some 500 dead in mid-April 'has not been substantiated'. Human Rights Watch (May 2002, p. 4) found 'no evidence to sustain claims of massacres or large-scale extrajudicial executions'. Israel did not submit information to the UN for the report; the Palestinian side did (summary)."]};

PERIOD_ANCHORS[4] = {"site": "town", "status": "draft", shows:"A British member of Parliament asks how many houses were destroyed and how many people were shot. The regulation read out two weeks later allowed whole areas to be demolished when the offenders were unknown.", "claim": "In November 1938 a member of the British Parliament asked about the destruction in Jenin; the government said it had no details yet. Its rule for such demolitions allowed whole areas to be punished when the offenders were unknown.", "quote": "whether he will give details of destruction caused by punitive methods used against the Palestinian town of Jenin; how many houses were destroyed; how many prisoners were shot while trying to escape and how many other civilian casualties were reported", "where": "William Gallacher MP, written question to the Colonial Secretary, House of Commons, 4 November 1938 (Hansard vol. 340, c. 542W). Malcolm MacDonald answered: ‘I am not in possession of the details for which the hon. Member asks, but I will ask the High Commissioner for a report.’", "also": [{"claim": "THE BRITISH GOVERNMENT, on the legal power used for demolitions.", "quote": "any house, building construction or grove or other vegetation situated in any town, quarter, village or other area the inhabitants of which he is satisfied have committed, aided or abetted any offence involving violence to the person or intimidation … actual offenders being unknown to him", "where": "Regulation 19 (b) (I) under the Palestine Defence Order-in-Council, 1931, as read out by Malcolm MacDonald, House of Commons written answer, 17 November 1938 (Hansard vol. 341, cc. 1063–4W): such property ‘shall be forfeited to the High Commissioner without compensation and may be demolished’."}], "more": ["The number of houses destroyed, the High Commissioner's report, and the words of Jenin's people and the Arab press are still being researched."]};

const SITES = [
  {id:"town", at:[35.3027, 32.4603], side:"right", phases:[
    ...perPeriod(-100, 2027, {name:"Jenin", state:"active", blurb:"The town. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"camp", at:[35.2882, 32.4605], side:"left", phases:[
    ...perPeriod(1953, 2025, {name:"Jenin refugee camp", state:"active", blurb:"UNRWA camp, 1953. Position: OpenStreetMap.", known:"general", basis:"To anchor."}),
    ...perPeriod(2025, 2027, {name:"Jenin camp (emptied)", state:"ruin", blurb:"See the 2025 stop.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:640, name:"Ginae"},
  {from:640, to:2027, name:"Jenin"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Γιναία Ginaia", lang:"Greek", when:"Josephus", anchor:"To cite."},
  {form:"جنين Jinīn", lang:"Arabic", when:"Islamic period to today", anchor:"To cite."},
  {form:"Le Grand Gérin", lang:"French", when:"Crusader period", anchor:"To cite."},
  {form:"ג'נין Jenin", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "jenin", name: "Jenin", title: "Jenin through time",
  tri: [{t:"ג'נין", lang:"he"}, {t:"جنين", lang:"ar"}, {t:"Jenin"}],
  center: [35.297, 32.460], zoom: 14.2, start: 0.7,
  labelAt: [35.3027, 32.4585], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ginae · Jenin"
});
})();
