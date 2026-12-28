// Susya / Khirbet Susiya: city data for the shared beta atlas map. Started 17 Dec 2026 (first lean pass, city pipeline).
// Zev (14 Dec): "very controversial". DYNAMITE RULE for every removal stop: each its own stop, no unanchored claim,
// never one-sided. The 1986 and 2001 stops show only a bare frame until each side is anchored (brief susya, Grok).
// 20 Dec: 1986, 2001 and since-2001 stops anchored from Grok's report reports/susya (each side in its own words;
// 2001 army wording still missing, said on the card). The 2021 al-Rakeez shooting is NOT Susya (2.7 km away): not here.
// Three places: the ancient town and synagogue (Khirbet Susya, an archaeological park since 1986), the Palestinian
// village of Susiya south-east of it, and the Israeli settlement of Susya (1983). Positions from OpenStreetMap.
// No quotes from memory: PERIOD_ANCHORS all null.
(function(){
const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";

const STOPS = [
  {name:"Late Roman and Byzantine", from:300, to:640, ruler:"Rome, then the Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"A Jewish town of the southern Hebron hills, with a large synagogue with mosaic floors and Hebrew and Aramaic inscriptions."},
  {name:"Early Islamic", from:640, to:1100, ruler:"The caliphates", tint:"#c9d6a6", note:"The town lives on into the early Islamic period and then dwindles. Part of the synagogue is later used as a mosque."},
  {name:"Village of Sussia, then ruins", from:1100, to:1948, ruler:"The Crusaders, Ayyubids, Mamluks, Ottomans, then the British Mandate", tint:"#cdb8a2", note:"A Crusader charter of 1110 names a village called Sussia, probably this place. By the 19th century travellers find large ruins here, south of Yatta. Whether people lived among the ruins and in their caves in these centuries, and from when, is not known."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed in 1950; contested)", tint:"#c8b9a8", note:"The area is part of the West Bank under Jordan. Palestinian families live in caves among the ruins and farm the land around, by the testimony of former residents; no record from the time has been found yet."},
  {name:"Israeli rule", from:1967, to:1986, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. Families go on living in caves among the ruins; in 1982 an Israeli government lawyer describes an Arab village around the ancient synagogue. The synagogue is excavated from 1971, and the Israeli settlement of Susya is founded nearby in 1983. Whether the cave-dwellers lived there all year or by season is disputed. The terms used for this rule are contested."},
  {name:"1986", from:1986, to:1987, exact:true, ruler:"Israel (military government; contested)", tint:"#d6c2a0", note:"On 2 September 1986 the Civil Administration expropriates the ancient site as an archaeological site and fences it. The families living in caves among the ruins leave for their farmland to the south-east. Israeli officials describe them as seasonal shepherds from Yatta; residents say they lived there and were forced out. Each side in its own words on the card."},
  {name:"Israeli rule", from:1987, to:2001, ruler:"Israel (military government, Area C from 1995; contested)", tint:"#c9c0d8", note:"The Palestinian village of Susiya stands on farmland south-east of the ancient site; the settlement and the park stand beside it."},
  {name:"2001", from:2001, to:2002, exact:true, ruler:"Israel (Area C; contested)", tint:"#d6c2a0", note:"After Yair Har-Sinai, a shepherd from the settlement of Susya, is killed on 2 July 2001, the army and the Civil Administration demolish tents and pens, damage caves and cisterns and remove residents. The residents petition the High Court, which halts further demolitions while the case lasts. Each side in its own words on the card; the army's own words from 2001 are still being researched."},
  {name:"Since 2001", from:2002, to:2026, ruler:"Israel (Area C; contested)", tint:"#c9c0d8", note:"The village, the settlement and the park stand side by side. From 2012 demolition orders and High Court cases over the village go on; in 2018 the court lets some newer structures be demolished and protects others, including the clinic. Each side in its own words on the card."}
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

const PERIOD_ANCHORS = [
  {site:"ancient", status:"draft",
   photo:{src:FP+"PikiWiki_Israel_67433_the_ancient_synagogue_in_susya.jpg?width=960", find:true, caption:"The ancient synagogue at Khirbet Susiya.", credit:"Ze'ev Stein, 2017, PikiWiki Israel, CC BY 2.5, via Wikimedia Commons", href:C+"PikiWiki_Israel_67433_the_ancient_synagogue_in_susya.jpg"},
   shows:"The synagogue's floor names its donors: Menaḥama, Yeshuʿa and others are to be ‘remembered for good’. A second inscription gives a year counted from the creation of the world, but the number is broken off.", claim:"A Jewish town with a synagogue whose mosaic floor carries dedications in Hebrew and Aramaic, naming people who gave to it.",
   quote:"[ד]כירין לטב מנחמה ישוע שהדה ומנחמה ש[ ]", rtl:"rtl",
   trans:"May Menaḥama, Yeshuʿa the witness, and Menaḥama Sh[…] be remembered for good.", transNote:"As given by an AI research assistant (ChatGPT) from the catalogue; to check",
   where:"Aramaic mosaic inscription in the synagogue narthex: Center for Jewish Art, Bezalel Narkiss Index, Susiya Synagogue, image record 322. Editions: J. Naveh, On Stone and Mosaic (1978), pp. 114–125; CIIP IV/2 (2018), pp. 1415–1436 (not yet checked).",
   also:[{quote:"זכורין לטובה ולב[רכה] שהחזיקו ועשו [ ] הש[ני]ה שלשבוע [ שנת] ארבעת אלפי[ם] שנברה העול[ם]", rtl:"rtl",
     trans:"May those who supported and made [it] be remembered for good and for blessing […], the second [year] of the sabbatical cycle […], the year four thousand […] since the world was created", transNote:"As given by an AI research assistant (ChatGPT); to check",
     where:"Hebrew mosaic inscription by the main entrance: Center for Jewish Art, image record 314; Gutman, Yeivin & Netzer, Qadmoniot 5 (1972), p. 51."}],
   more:["The town's ancient name is unknown. A. Negev (IEJ 35, 1985) proposed a Jewish town called Carmel, after nearby Khirbet al-Karmil; M. Ehrlich (Cathedra 82, 1996, pp. 173–174) holds that the name Susiya itself may go back to Roman times, from a Crusader charter of 1110 naming the village Sussia."],
   alt:""},
  null,
  {site:"ancient", status:"draft",
   photo:{src:FP+"Kh._Susya_and_Rujum_al_Hamri.jpg?width=960", find:true, caption:"Kh. Susya and Rujum al Hamri on the Survey of Palestine map, sheet 10 (1936).", credit:"Survey of Palestine, 1936, public domain, via Wikimedia Commons", href:C+"Kh._Susya_and_Rujum_al_Hamri.jpg"},
   shows:"King Baldwin's charter of 1110 confirms the gift of a village called Sussia. In the 1880s surveyors describe a large ruin, and a map of 1936 marks it by name.", claim:"A Crusader charter of 1110 names a village called Sussia, probably this place; in the 19th century surveyors found a large ruin here.",
   quote:"This ruin has also been at one time a place of importance, and is one of the largest in the district.", rtl:"", trans:"",
   where:"C. R. Conder and H. H. Kitchener, Survey of Western Palestine, Memoirs III (1883), p. 414, under Sûsieh.",
   also:[{quote:"Preterea laudo et confirmo supradicto Hospitali quoddam casale, quod dedit ei Gauterius Baffumeth, et vocatur Sussia", rtl:"",
     trans:"Furthermore, I approve and confirm to the aforementioned Hospital a certain village, which Gauterius Baffumeth gave it, and which is called Sussia.", transNote:"As given by an AI research assistant (ChatGPT); to check",
     where:"Charter of King Baldwin I, 28 September 1110, as quoted by M. Ehrlich, Cathedra 82 (1996), p. 173. That this Sussia is Khirbet Susiya is Ehrlich's identification."}],
   more:["A ruin in a survey does not show that nobody lived in its caves or farmed around it; whether anyone did in these centuries is not known. Travellers' leads: H. B. Tristram (1865), p. 387; V. Guérin, Judée III (1869), pp. 172–173 (not yet read)."],
   alt:""},
  {site:"ancient", status:"draft", contested:true,
   shows:"One resident gives the year and place of their birth: 1959, in Khirbet Susiya. The statement was given to Israel's High Court in 2016.", claim:"Former residents testify that Palestinian families lived in caves among the ruins in the Jordanian period.",
   quote:"I was born in 1959 in the village of Khirbet Susiya.", rtl:"", trans:"", transNote:"English as published; the original statement not yet seen",
   where:"Statement of a resident (initials MM) attached to the petitioners' response of 24 May 2016 in HCJ 1420/14, Susiya Village Council v. Minister of Defense; quoted in For the Common Good: Military Expropriation Orders in the West Bank, 1967–2022, p. 54 n. 91.",
   more:["He recalls relatives from Yatta sheltering in his family's caves during the 1967 war. This is testimony given decades later; no census entry, survey or aerial photograph from the time has been found yet."],
   alt:""},
  {site:"ancient", status:"draft",
   shows:"An Israeli government lawyer wrote in 1982 of an Arab village around the ancient synagogue. An Israeli defence ministry list dates the settlement of Susya to 1983.", claim:"In 1982 the head of the civil department of Israel's State Attorney's Office described an Arab village around the ancient synagogue.",
   quote:"בית הכנסת נמצא במקום הנקרא אדמות חירבת סוסיה, וסביבו כפר ערבי בין חורבות עתיקות.", rtl:"rtl",
   trans:"The synagogue is located in a place called the lands of Khirbet Susiya, and surrounding it is an Arab village among ancient ruins.", transNote:"AI translation (ChatGPT)",
   where:"Plia Albeck, legal opinion of 1982, as quoted in the petition in HCJ 1420/14, para. 61, p. 10. The original opinion is not yet seen.",
   also:[{quote:"שנת הקמה: 1983", rtl:"rtl", trans:"Year of establishment: 1983", where:"Israel Ministry of Defense settlement database (the ‘Spiegel database’), entry סוסיה; approved by Settlement Committee decision 955 (5 September 1982) and government decision 1132 (5 December 1982)."}],
   more:["The geographer D. Grossman (1994, p. 226) counts about 25 families living in caves at Susiya in 1986 (wording not yet seen). A former resident, Sarah Nawajʿa, testified: ‘Nine people lived in the cave […] I had cows and an orchard’ (For the Common Good, n. 90).", "Whether the families lived there all year or by season is disputed: Israeli officials and Regavim say seasonal shepherds from Yatta, residents say a village (see the 1986 stop, where each side speaks)."],
   alt:""},
  {site:"ancient", status:"draft", contested:true,
   shows:"An Israeli official wrote that shepherd families lived in some of the caves. Two residents tell how they were fenced out and expelled. Regavim says that there was never an Arab village called Susiya.", claim:"On 2 September 1986 the Civil Administration expropriated about 277 dunams around the ancient synagogue as a public (archaeological) site, and the site was fenced and closed. The day before, its infrastructure officer described the area as rocky, unregistered land with ruins, where shepherd families from Yatta lived in some caves for part of the year.",
   quote:"מרבית השטח תילי אבנים ובורות המעידים על אתר ארכיאולוגי היסטורי עתיק, מקצתו אדמה מעובדת בגידולי קיץ שונים. בחלק מהמערות מתגוררות משפחות רועים מהעיר יטא בחלק מעונות השנה", rtl:"rtl",
   trans:"Most of the area consists of mounds of stones and cisterns testifying to an ancient historical archaeological site, part of it land cultivated with various summer crops. In some of the caves live families of shepherds from the town of Yatta during part of the seasons of the year.", transNote:"AI translation (Grok)",
   where:"Baruch Nagar, head of the Civil Administration's infrastructure branch, letter to the Mount Hebron Regional Council, 1 September 1986, as quoted in Q. Mishirqi-Assad and A. Kedar, Din u-Devarim 16 (2022), p. 58 n. 123. The expropriation: Decision ה'/1/86 of 2 September 1986, under Order no. 321 (1969) (ibid., p. 57 n. 120; the decision's text not yet seen). Mishirqi-Assad was also the residents' lawyer in the later court case.",
   also:[
    {quote:"נולדתי בשנת 1946. התגוררתי בכפר ח'ירבת סוסיא עד שנת 1986 [...] אני התגוררתי במערה עם אבי, אמי, אשתי וילדיי [...] בסוף שנת 1985 החלו לבנות גדר סביב כל האתר [...] בראשית 1986 סגרו את השער לאתר. בזמן שסגרו רוב האנשים עבדו בחוץ. מי שהיה בפנים אולץ לעזוב. לא נתנו לנו אפילו להיכנס ולקחת את החפצים.", rtl:"rtl",
     trans:"I was born in 1946. I lived in the village of Khirbet Susiya until 1986 […] I lived in a cave with my father, mother, wife and children […] At the end of 1985 they began building a fence around the whole site […] At the beginning of 1986 they closed the gate to the site. When they closed it most of the people were working outside. Whoever was inside was forced to leave. They did not even let us go in and take our belongings.", transNote:"AI translation (Grok)",
     where:"Affidavit of a resident (initials M. N.), submitted with the petitioners' response of 24 May 2016 in HCJ 1420/14, as quoted in Mishirqi-Assad and Kedar (2022), pp. 76–77 n. 183."},
    {quote:"In 1986, when I was 4 years old, Israeli occupation forces came to the village. The soldiers told us that it had been expropriated ‘for public needs,’ threw us out of our homes, demolished our homes and forbade us to return there.",
     where:"Nasser Nawajah, Susiya resident and B'Tselem field researcher, open letter to Minister Naftali Bennett, Haaretz, 17 February 2014 (republished by B'Tselem). Testimony given 28 years later."},
    {quote:"מעולם לא היה קיים כפר ערבי בשם 'סוסיא'.", rtl:"rtl", trans:"There never existed an Arab village named ‘Susiya’.", transNote:"AI translation (Grok)",
     where:"Regavim, with the Yesha Council and the Mount Hebron Regional Council, ‘Susya investigation: the Palestinian lie about the village that never was’, 4 August 2015. Deputy Defence Minister Eli Ben Dahan told the Knesset on 22 July 2015: ‘Researchers and surveyors who toured the area in the 70s testify that they saw shepherds in caves, but deny the existence of any structures in the area or anyone's permanent residence’ (Israel National News, 22 July 2015)."}
   ],
   more:["After leaving the ancient site the families moved to caves and tents on their farmland to the south-east, first near Rujum al-Hamri and, after a further removal in 1991, to where the village stands now (Mishirqi-Assad and Kedar 2022). The 1991 removal is still being researched.", "The geographer D. Grossman counted about 25 families in 1986 (as cited by B'Tselem 2015 and Mishirqi-Assad and Kedar 2022, p. 39).", "In court in 2015 the state did not rule out a seasonal presence of up to seven months a year but held that no organised village had been proven (state's response in HCJ 1420/14, 25 March 2015, para. 105, as summarised by Mishirqi-Assad and Kedar 2022, p. 39; wording not yet seen).", "Read more: Emek Shaveh, ‘Susiya: a case of expelling residents after the discovery of an ancient synagogue’ (2016); B'Tselem, ‘A Chronicle of Dispossession’ (2015); Regavim (2015)."],
   alt:""},
  null,
  {site:"village", status:"draft", contested:true,
   shows:"A resident tells of two expulsions and of ruined caves and wells. The army denied trying to drive people from their caves, and a deputy minister spoke of structures torn down and rebuilt over the years.", claim:"On the night of 2 July 2001 Yair Har-Sinai, a shepherd from the Israeli settlement of Susya, was shot dead near his home. In the days after, the army and the Civil Administration demolished tents and pens, damaged caves and cisterns and removed residents. The residents petitioned the High Court against the demolition orders; the court barred further demolitions while the case lasted.",
   quote:"בשנת 2001 הגישו תושבי הכפר סוסיא את העתירה בבג\"ץ 7530/01 בבקשה למנוע את מימושם של צווי הריסה בשטח הכפר. בשנת 2007 נמחקה עתירה זו ונפסק שהעותרים יוכלו להגיש בקשות להכשרת המבנים לרשויות (בג\"ץ 7530/01 שריטיח נ' המנהל האזרחי לאזור יהודה ושומרון (6.6.2007)).", rtl:"rtl",
   trans:"In 2001 the residents of the village of Susiya filed the petition in HCJ 7530/01, asking to prevent the carrying out of demolition orders in the village area. In 2007 this petition was struck out, and it was ruled that the petitioners could submit applications to the authorities to legalise the structures.", transNote:"AI translation (Grok)",
   where:"Israel Supreme Court, HCJ 1420/14 Susiya Village Council v. Minister of Defence, decision of 1 February 2018, para. 2, citing HCJ 7530/01 Shreiteh v. Civil Administration (6 June 2007). The killing of Yair Har-Sinai: Israel Ministry of Foreign Affairs, memorial page.",
   also:[
    {quote:"In 2001, we were expelled twice. Your Supreme Court ruled that the second expulsion was illegal. We were told it had been a mistake. But the destruction was awful: water wells and caves were destroyed and fields were trampled.",
     where:"Nasser Nawajah, open letter to Minister Naftali Bennett, Haaretz, 17 February 2014 (republished by B'Tselem)."},
    {"quote": "قوات الاحتلال طردت العائلات الفلسطينية بالقوة من بيوتها يوم الخميس الماضي، أي، «يوم الغفران»", "rtl": "ar", "trans": "The occupation forces drove the Palestinian families out of their homes by force last Thursday, that is, on ‘Yom Kippur’.", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "al-Ittiḥād (Haifa, Arabic daily), 1 October 2001, p. 6. The report says more than 300 Jewish and Arab peace activists helped the families go back two days later. National Library of Israel, nli.org.il."},
    {"quote": "وانكر خلال مكالمته ان يكون الجيش قد حاول طرد سكان سوسيا من مغاورهم، أو محاصرتهم", "rtl": "ar", "trans": "In his phone call he denied that the army had tried to drive the people of Susya out of their caves, or to besiege them.", "transNote": "Arabic read by AI from the scan and translated by AI; not yet checked by a native reader.", "where": "THE ARMY'S SIDE: the defence ministry's military secretary to MK ʿIṣām Makhūl, as reported by al-Ittiḥād, 26 September 2001, p. 7. By this account the army had only kept the cave dwellers from joining a demonstration of Israeli peace activists at the checkpoint. National Library of Israel, nli.org.il."},
    {quote:"repeatedly torn down and rebuilt between 1995 and 2001",
     where:"Deputy Defence Minister Eli Ben Dahan to the Knesset, 22 July 2015, on structures he said were built with ‘no permit whatsoever’ (Israel National News, 22 July 2015)."}
   ],
   more:["The army's and the state's own words from 2001 (the IDF Spokesperson, the state's response in HCJ 7530/01) are still being researched. B'Tselem (2015) reports that the IDF said an inquiry was ordered into whether the removal broke regulations (wording not yet seen).", "A contemporary alert: Gush Shalom, 3–4 July 2001."],
   alt:""},
  {site:"village", status:"draft", contested:true,
   photo:{src:FP+"Susiya_(7976095803).jpg?width=960", caption:"The Palestinian village of Susiya, October 2012.", credit:"Eoghan Rice / Trócaire, 2012, CC BY 2.0, via Wikimedia Commons", href:C+"Susiya_(7976095803).jpg"},
   shows:"The Chief Justice asked that each building be weighed by its own circumstances. Regavim welcomed the decision to allow some demolitions, and the head of the village council describes waiting for the bulldozers.", claim:"Since 2012 the village has been the subject of demolition orders and High Court cases: a petition by Regavim and the settlement for demolition, and the residents' petition against the rejection of their master plan (HCJ 1420/14). In 2018 the court allowed some structures built during the case to be demolished and protected others, including the clinic. The case was still open in 2022.",
   quote:"החלטות ההריסה צריך שיתבססו על ניתוח כלל נסיבותיו הפרטניות של כל מבנה, ובהן גם נסיבות הומניטריות", rtl:"rtl",
   trans:"Demolition decisions must rest on an analysis of all the particular circumstances of each structure, including humanitarian circumstances.", transNote:"AI translation (Grok)",
   where:"Chief Justice Esther Hayut, HCJ 1420/14, decision of 1 February 2018, as quoted by Walla News, 2 February 2018. On the clinic: ‘אף שאין מחלוקת שהמבנה דנן הוקם שלא כחוק, ניתן להבין שקיומה של מרפאה הוא צורך חיוני לחיים בכפר, והריסתה עשויה להסב נזק רב לעותרים ולכפר כולו’ (‘although it is not disputed that the structure was built unlawfully, … its demolition could cause great harm to the petitioners and to the whole village’).",
   also:[
    {quote:"The Supreme Court's decision to allow immediate demolition of some of the buildings was necessary, because throughout the legal process the residents of the Nawaj'ah outpost served as an unprecedented example of contempt for the Supreme Court when they continued to build illegally.",
     where:"Yishai Hamu, Regavim, 1 February 2018 (Israel National News). Deputy Defence Minister Eli Ben Dahan, 22 July 2015: ‘This is a land grab carried out by the leftist organizations, with the purpose of taking over Areas C by building permanent structures.’"},
    {quote:"Every day we wait; we wait for the Israeli bulldozers to come.",
     where:"Jihad Nawajaa, head of the Susiya Village Council, Middle East Eye, 17 February 2018. The residents' lawyers (Haqel, 1 February 2018) spoke of ‘the terror of demolition’."},
    {quote:"We’re closely following developments in the village of Susiya in the West Bank, and we strongly urge the Israeli authorities to refrain from carrying out any demolitions in the village.",
     where:"US State Department spokesperson John Kirby, daily press briefing, 16 July 2015. The EU's Foreign Affairs Council (20 July 2015, para. 5) called on Israel ‘to halt plans for forced transfer of population and demolition’ in Susya and Abu Nwar."}
   ],
   more:["2012: the High Court bars new building (7 June) and the Civil Administration issues demolition orders for 52 structures (12 June); 2014: the court tells the state to check whether its order was broken and, if so, to demolish; 4 May 2015: Justice Sohlberg declines to freeze demolitions; 24 January 2016: the state undertakes not to demolish older structures while talks go on (HCJ 1420/14, 1 February 2018, paras. 1–2).", "Another petition by Susiya and neighbouring Masafer Yatta councils, HCJ 8117/23, had a decision on 19 May 2024 (text not yet seen).", "Whether HCJ 1420/14 has ended after 2022 is still being researched."],
   alt:""}
];

const SITES = [
  {id:"ancient", at:[35.10185, 31.40632], side:"left", phases:[
    ...perPeriod(300, 1100, {name:"Susya (ancient town and synagogue)", state:"active", blurb:"A Jewish town with a large synagogue, later partly a mosque.", known:"consensus", basis:"Excavations from 1971 (S. Gutman, Z. Yeivin, E. Netzer; to cite)."}),
    ...perPeriod(1100, 1948, {name:"Sussia / Khirbet Susya (ruin)", state:"ruin", blurb:"A village named in 1110, later a large ruin with caves.", basis:"Baldwin I's charter of 1110 (via Ehrlich 1996); Survey of Western Palestine III (1883), p. 414."}),
    ...perPeriod(1948, 1986, {name:"Khirbet Susiya (cave village among the ruins)", state:"active", blurb:"Palestinian families living in caves among the ruins and farming the land: residents' testimony for the 1950s–60s; an Israeli government description in 1982.", basis:"Albeck 1982 (see the Israeli rule card); residents' testimony (HCJ 1420/14)."}),
    {from:1986, to:1987, exactFrom:true, exactTo:true, name:"Khirbet Susya (1986)", state:"ruin", blurb:"Declared an archaeological park. Contested: see the 1986 stop."},
    ...perPeriod(1987, 2027, {name:"Susya archaeological park", state:"ruin", blurb:"The ancient synagogue and town, an Israeli archaeological park.", basis:"General knowledge."})
  ]},
  {id:"village", at:[35.10870, 31.40111], side:"right", phases:[
    ...perPeriod(1986, 2027, {name:"Susiya (Palestinian village)", state:"active", blurb:"Tents, shelters and cisterns on farmland south-east of the ancient site. Contested: see the 1986 and 2001 stops. Position: OpenStreetMap.", basis:"Residents' and officials' words on the 1986, 2001 and later cards."})
  ]},
  {id:"settlement", at:[35.11354, 31.39195], side:"right", phases:[
    {from:1983, to:1986, name:"Susya (Israeli settlement)", state:"active", blurb:"Founded in 1983. The terms used for settlements are contested.", basis:"General knowledge; to anchor."},
    ...perPeriod(1986, 2027, {name:"Susya (Israeli settlement)", state:"active", blurb:"Founded in 1983. The terms used for settlements are contested.", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:300,  to:1100, name:"Susya"},
  {from:1100, to:1983, name:"Khirbet Susya"},
  {from:1983, to:2027, name:"Susya · Susiya"}
];

const EXTENTS = [
  {cls:"town", from:300, to:1100, ring:oval(35.1020, 31.4060, 0.0030, 0.0022)}
];

const NAMES = [
  {form:"סוסיא Susya", lang:"Hebrew", when:"Modern", anchor:"The settlement's and the park's name (general knowledge); the ancient Hebrew name of the town is debated (to anchor)."},
  {form:"سوسيا Susiya", lang:"Arabic", when:"Modern", anchor:"Khirbet Susiya, the ruin's Arabic name, and the village (to anchor)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "susya", name: "Susya", title: "Susya and Susiya through time",
  tri: [{t:"סוסיא", lang:"he"}, {t:"سوسيا", lang:"ar"}, {t:"Susya · Susiya"}],
  center: [35.1075, 31.4000], zoom: 14.2, start: 0.1,
  labelAt: [35.1060, 31.4085], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Susya · Khirbet Susiya"
});
})();
