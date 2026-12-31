// Shefa-ʿAmr / Shefar'am: Galilee town of Muslims, Christians and Druze. Shefarʿam of the rabbinic sources (seat of the
// Sanhedrin in tradition); Crusader Saphoram; the fort of Zahir al-ʿUmar's time; taken in July 1948 (own exact stop, bare
// frame: who left and how is contested); military rule to 1966; the bus shooting of August 2005 (card note).
// Started 28 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Shefarʿam", from:135, to:640, ruler:"Rome, then Byzantium", tint:"#c5b1d8", note:"A Jewish town of western Galilee. In rabbinic tradition the Sanhedrin sits here for a time after the Bar Kokhba revolt, between Usha and Beth Shearim (to anchor; a tradition written down later)."},
  {name:"Medieval village", from:640, to:1517, ruler:"The caliphates, the Crusaders (as Saphoram), Ayyubids and Mamluks", tint:"#c9d6a6", note:"A village on the hills above the plain of Acre. The Crusaders know it as Saphoram, with a small fort (to anchor)."},
  {name:"Ottoman town", from:1517, to:1917, ruler:"The Ottoman Empire; Zahir al-ʿUmar's realm in the 18th century", tint:"#cdb8a2", note:"In the 18th century the town is part of Zahir al-ʿUmar's realm in Galilee, and a fort is built on the hill in his time (builder and date to anchor). Muslims, Christians and Druze live here (to anchor)."},
  {name:"British", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate (Haifa district)", tint:"#d8b4b4", note:"A town of the Haifa district: about 3,640 people in the town in 1945, and about 3,560 more on its rural lands (Village Statistics)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, at the end of the British Mandate, then the State of Israel", tint:"#d6c2a0", note:"On 14 July 1948 Israeli forces take Shefa-ʿAmr (an Israeli army communiqué, as reported by the Jewish Telegraphic Agency from Tel Aviv on 14 July 1948; the New York Herald Tribune, 15 July 1948). Who left the town then, and how, is told differently; nothing more is shown until each side is anchored in its own words."},
  {name:"November 1949", from:1949, to:1950, exact:true, event:true, ruler:"Israel (military government over Arab areas)", tint:"#d6c2a0", note:"In November 1949 the army searches Shefa-ʿAmr and other Galilee villages. What happened to their people is told differently; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Military rule", from:1950, to:1966, exactTo:true, ruler:"Israel (military government over Arab areas)", tint:"#c9c0d8", note:"The town stays under military government until 1966 (to anchor); refugees from nearby villages live here (to anchor)."},
  {name:"City", from:1966, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"A city of Muslims, Christians and Druze. On 4 August 2005 an Israeli army deserter, who had written that he could not serve in an army that expels Jews, opens fire on a bus in the town, killing four Arab citizens; he is then killed by people at the scene, after he was overpowered (accounts differ on how). Prime Minister Sharon calls him a Jewish terrorist that evening. In 2013 a Haifa court convicts four residents of attempted killing over his death and two of causing injury, and acquits one (as reported). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[3] = {"site": "town", "status": "draft", "claim": "In 1945 the town of Shafá ʿAmr has about 3,640 people, and its rural lands about 3,560 more.", shows:"The Mandate government's village survey of 1945, built from land records and the Department of Statistics' population estimates: rounded figures of people and land, split between the town and its rural area.", "quote": "Shafá ‘Amr (Urban)  3,630  10  3,640 … Shafa ‘Amr (Rural)  3,560  3,560  58,428  7,621  31,219  97,268", "where": "Government of Palestine, Village Statistics 1945, Haifa Sub-District, Table I (population: Arabs, Jews, total; land in dunams: Arab, Jewish, public, total), as reprinted in S. Hadawi, Village Statistics 1945 (PLO Research Center, 1970), p. 49. Land figures for the urban part are left out here. The original 1945 edition, p. 15, rows 70–71, splits the town's 3,640 into 1,380 Muslims, 1,560 Christians, 690 others and 10 Jews."};
PERIOD_ANCHORS[7] = {"site": "town", "status": "draft", "claim": "On 4 August 2005 an Israeli army deserter opens fire on a bus in Shefa-ʿAmr, killing four Arab citizens; he is then killed by people at the scene.", shows:"The Israeli prime minister's statement the same day; the town's mayor at the scene; the families of two of the dead; and a resident a few days later. On 5 August Sharon instructed government bodies to treat the killings as an act of terrorism (Prime Minister's Office).", "quote": "This was a reprehensible act by a bloodthirsty Jewish terrorist who sought to attack innocent Israeli citizens. This terrorist event was a deliberate attempt to harm the fabric of relations among all Israeli citizens.", "where": "Prime Minister Ariel Sharon, statement of 4 August 2005, Prime Minister's Office website (archived copy, web.archive.org, 19 October 2005); the Hebrew version calls him ‘a bloodthirsty terrorist, a member of the Jewish people’. The Ministry of Foreign Affairs copy adds that on 5 August Sharon ‘instructed the National Insurance Institute and all related bodies to treat yesterday's murders in Shfaram as an act of terrorism in every respect’.", "also": [{"claim": "THE MAYOR, URSAN YASSIN, AT THE SCENE.", "shows": "The mayor of Shefa-ʿAmr speaking at the scene, as an Israeli news site printed his words the same day.", "quote": "אני רואה באירוע דבר חמור ביותר. אנשים רוצים לחיות כאן במדינה ולא למות. אני דורש מהממשלה לקיים דיון ולהתחיל לטפל בקיצונים. הם מפריעים לנו בחיים. בשפרעם חיים כולם ביחד.", "rtl": true, "trans": "I see this event as a very serious matter. People want to live here in this country and not to die. I demand that the government hold a discussion and begin to deal with extremists. They interfere with our lives. In Shefa-ʿAmr everyone lives together.", "transNote": "AI translation (Claude)", "where": "Yaron Druckmann, Ynet, 4 August 2005, in Hebrew as Ynet printed it (the language he spoke is not said). He also said he asked the crowd to let the police take the gunman away, ‘but the people wanted revenge’."}, {"claim": "THE FATHER OF TWO OF THE DEAD.", "shows": "A victim's father, in Arabic, eight days after the shooting, as an Arab research centre quoted him.", "quote": "هذا المجرم قطف أجمل زهرتين في بستاني", "rtl": true, "trans": "This criminal plucked the two most beautiful flowers in my garden.", "transNote": "AI translation (Claude)", "where": "Adel Turki, father of the sisters Hazar and Dina Turki, killed in the shooting, eight days after it, as quoted by MADAR (article of 9 December 2005). Arabic not yet checked by a native reader. The brother of the bus driver Michel Bahous, Farid, told Ynet (5 August 2005): ‘We are not people of politics. We love this land and this country and know that we must live together.’"}, {"claim": "A RESIDENT OF SHEFA-ʿAMR.", "shows": "Shamel Ibrahim, 38, a Druze resident, as quoted by the Jewish Telegraphic Agency (Gil Sedan) five days after the shooting.", "quote": "I cannot serve in the army wearing the uniform and carrying the same rifle used by the person who committed the massacre in my hometown", "where": "Gil Sedan, ‘Seeking quiet after Shfaram attack’, JTA, 9 August 2005 (English only), announcing that he would not report for his annual reserve service. The killer was named as Eden Natan-Zada (Tzuberi), 19 (JTA, 5 August 2005)."}], "more": ["The gunman's death: the town's security officer Jamal Aʿalian told Ynet (4 August 2005) that he handcuffed him and that he was killed about half an hour later; Public Security Minister Gideon Ezra said a mob falling on a handcuffed man ‘will be investigated’ (Israel National News, 7 August 2005); Sheikh Ibrahim Sarsour asked that the investigation be dropped (JTA, 9 August 2005). In July 2013 the Haifa District Court convicted four of seven residents of attempted killing and two of causing injury, and acquitted one (Ynet and JTA, 29 July 2013; the judgment not read).", "His motive: a letter he left when he deserted said he could not be part of an organisation that expels Jews (as printed by Ynet, 4 August 2005); the Chief of Staff, Dan Halutz, said he did not want to connect the shooting to the pullout (Ynet, 5 August 2005).", "The municipality's own statement of 2005 is still being looked for."]};
const SITES = [
  {id:"town", at:[35.1724, 32.8046], side:"right", phases:[
    ...perPeriod(135, 2027, {name:"Shefa-ʿAmr", state:"active", blurb:"The town on the hill. Position: OpenStreetMap relation 1386845.", known:"consensus", basis:"Rabbinic sources, Ottoman and Mandate records (to cite)."})
  ]},
  {id:"fort", at:[35.1686, 32.8054], side:"left", phases:[
    ...perPeriod(1700, 2027, {name:"The fort (Qalʿat Ẓāhir al-ʿUmar)", state:"active", blurb:"The fort on the hill, 18th century. Position: OpenStreetMap way 560822455.", known:"consensus", basis:"Surveys (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:135, to:640, name:"Shefarʿam"},
  {from:640, to:2027, name:"Shefa-ʿAmr"}
];

const EXTENTS = [];

const NAMES = [
  {form:"שפרעם Shefarʿam", lang:"Hebrew", when:"Rabbinic sources; today", anchor:"To cite."},
  {form:"Saphoram", lang:"Latin", when:"Crusader period", anchor:"To cite."},
  {form:"شفا عمرو Shafā ʿAmr", lang:"Arabic", when:"Medieval to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "shefa-amr", name: "Shefa-ʿAmr", title: "Shefa-ʿAmr through time",
  tri: [{t:"שפרעם", lang:"he"}, {t:"شفا عمرو", lang:"ar"}, {t:"Shefa-ʿAmr"}],
  center: [35.171, 32.805], zoom: 14, start: 0.5,
  labelAt: [35.1724, 32.8080], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Shefa-ʿAmr · Shefarʿam · שפרעם · شفا عمرو"
});
})();
