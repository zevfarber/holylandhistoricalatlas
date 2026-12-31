// Data for the "peoples through time" map on the peoples page (spread.js draws it). Started 31 Dec 2026.
// One dot = 1,000 people, west of the Jordan and the Dead Sea (plus the Golan for the Druze and for Israelis since 1967).
//
// REG    regions: a rough polygon (clipped to the coast and the Jordan) and the places people cluster in: [lon, lat, spread in km, weight].
//        `base` = share scattered over the open country. `jew` / `arab` / `franks` … = other places for that people (falls back to `at`).
// PEOPLE what is counted. Each keyframe: [year, total in thousands, "weights by region"]. Between keyframes everything is a straight line.
//        A keyframe without weights keeps the last ones.
// INTO   a people that merged into another: its dots change colour instead of vanishing. [from, into, first year, last year]
// REMOVED  forced removals: dots lost by that people in those years go out with a red ring. id = stop on the main map.
// CERT   how good the numbers are from that year on: "guess" (our working guess) | "mix" (some of each) | "est" (published estimate) | "count" (census or register)
// NOTES  the line under the map: [from, to, text]. SOURCES: [from, to, text, link].
// A people of the page that is not here still gets its soft colour on the map, from its own `places` in peoples.js.
window.SPREAD = {
REG: {
  saf:{name:"Upper Galilee", poly:[[35.35,33.28],[35.64,33.3],[35.63,32.9],[35.38,32.9]], base:.6, at:[[35.496,32.966,3,3],[35.567,33.017,3,1],[35.6,33.2,4,1]], jew:[[35.57,33.207,3,3],[35.496,32.966,2,3],[35.54,32.98,3,1]], arab:[[35.445,33.02,3,1]]},
  acr:{name:"Western Galilee", poly:[[34.9,33.1],[35.4,33.1],[35.38,32.85],[34.95,32.85]], base:.5, at:[[35.075,32.925,2.5,3],[35.1,33.05,3,1]], jew:[[35.095,33.006,3,3],[35.3,32.915,2.5,2],[35.08,32.93,2.5,2]], arab:[[35.17,32.805,3,2],[35.2,32.95,4,2],[35.3,32.865,3,2],[35.08,32.925,2,1]]},
  tib:{name:"Tiberias and Lower Galilee", poly:[[35.38,32.9],[35.6,32.9],[35.6,32.62],[35.38,32.62]], base:.5, at:[[35.53,32.785,2,2]], arab:[[35.41,32.89,2,3],[35.44,32.72,3,1]]},
  naz:{name:"Nazareth and the Jezreel Valley", poly:[[35.15,32.82],[35.4,32.82],[35.4,32.58],[35.15,32.58]], base:.55, at:[[35.3,32.7,2.5,2],[35.184,32.585,2.5,1],[35.279,32.753,2.5,1]], jew:[[35.29,32.61,2.5,3],[35.325,32.71,2,2],[35.24,32.68,3,2]], arab:[[35.3,32.7,3,4],[35.33,32.755,3,2]]},
  bei:{name:"Beth-Shean Valley", poly:[[35.38,32.62],[35.6,32.62],[35.6,32.35],[35.38,32.35]], base:.55, at:[[35.5,32.5,2,2]]},
  hai:{name:"Haifa and the Carmel", poly:[[34.88,32.86],[35.15,32.86],[35.15,32.45],[34.85,32.4]], base:.45, at:[[34.892,32.5,2,2],[34.916,32.617,2,1],[34.99,32.815,2,2]], jew:[[34.99,32.8,4,6],[35.09,32.84,2.5,3],[34.92,32.435,3,2]], arab:[[35.0,32.815,2.5,2],[35.1,32.5,4,3],[35.05,32.69,2,1]]},
  jen:{name:"Jenin hills", poly:[[35.1,32.58],[35.42,32.58],[35.42,32.3],[35.1,32.3]], base:.6, at:[[35.3,32.46,3,2]]},
  shn:{name:"Sharon coast", poly:[[34.78,32.45],[34.95,32.45],[34.93,32.15],[34.76,32.15]], base:.5, at:[[34.86,32.33,3,1]], jew:[[34.858,32.32,3,3],[34.845,32.17,2.5,2]]},
  tul:{name:"Eastern Sharon and Tulkarm", poly:[[34.93,32.45],[35.12,32.42],[35.1,32.12],[34.9,32.12]], base:.6, at:[[35.03,32.31,2.5,2],[34.97,32.19,2.5,1]], jew:[[34.905,32.18,3,5]], arab:[[35.03,32.31,2.5,2],[34.97,32.19,2.5,1],[34.95,32.265,2.5,1.5]]},
  nab:{name:"Samaria: Nablus", poly:[[35.08,32.32],[35.55,32.35],[35.55,32.05],[35.05,32.05]], base:.6, at:[[35.265,32.22,2.5,3],[35.19,32.276,2.5,1]], jew:[[35.18,32.105,2,2],[35.08,32.15,3,2]], samaritans:[[35.273,32.2,1,1]]},
  ral:{name:"Bethel and Ramallah hills", poly:[[35.02,32.06],[35.38,32.06],[35.38,31.87],[35.02,31.87]], base:.6, at:[[35.2,31.9,2.5,3]], jew:[[35.045,31.935,1.5,5],[35.22,31.94,3,2]]},
  jer:{name:"Jerusalem and Bethlehem", poly:[[35.0,31.87],[35.3,31.87],[35.3,31.65],[34.98,31.65]], base:.35, at:[[35.232,31.777,1.5,4],[35.2,31.705,2,1]], jew:[[35.2,31.785,3,6],[35.3,31.778,1.5,.6],[35.12,31.695,2,.8]], arab:[[35.24,31.785,3.5,5],[35.2,31.705,2.5,2]]},
  jri:{name:"Jericho and the lower Jordan Valley", poly:[[35.4,32.05],[35.55,32.05],[35.52,31.75],[35.4,31.78]], base:.4, at:[[35.45,31.862,2,2]]},
  heb:{name:"Hebron hills", poly:[[34.98,31.66],[35.32,31.66],[35.22,31.33],[34.95,31.33]], base:.55, at:[[35.1,31.53,3,3]], jew:[[35.11,31.535,2,2]]},
  lac:{name:"Judean foothills", poly:[[34.72,31.78],[34.99,31.78],[34.96,31.4],[34.72,31.4]], base:.6, at:[[34.848,31.565,2,1],[34.9,31.61,2,1]], jew:[[34.985,31.75,2,3],[34.77,31.61,2,2]]},
  jaf:{name:"Jaffa and Tel Aviv", poly:[[34.7,32.16],[34.93,32.16],[34.9,31.98],[34.68,31.98]], base:.35, at:[[34.755,32.053,2,3]], jew:[[34.785,32.075,3.5,6],[34.83,32.08,3,4],[34.775,32.015,2.5,3],[34.885,32.09,3,3]], arab:[[34.755,32.05,2,3],[34.98,32.115,1.5,1]]},
  rml:{name:"Lod, Ramla and Rehovot", poly:[[34.72,32.0],[35.02,32.1],[35.0,31.76],[34.64,31.8]], base:.4, at:[[34.88,31.94,2.5,3],[34.919,31.859,2,1]], jew:[[34.79,31.965,3,4],[34.81,31.89,3,4],[35.01,31.9,2,2],[34.88,31.94,2.5,2]]},
  mjd:{name:"Ashdod and Ashkelon coast", poly:[[34.5,31.85],[34.74,31.85],[34.74,31.5],[34.48,31.5]], base:.45, at:[[34.56,31.665,2,2],[34.68,31.755,2,2]], jew:[[34.65,31.8,2.5,3],[34.575,31.665,2.5,3]]},
  gaz:{name:"Gaza", poly:[[34.2,31.6],[34.56,31.6],[34.5,31.47],[34.37,31.33],[34.26,31.22],[34.2,31.3]], base:.3, at:[[34.462,31.508,2.5,5],[34.31,31.345,2.5,3],[34.25,31.29,2,1.5],[34.38,31.43,2.5,1.5],[34.49,31.54,2,1.5]]},
  bee:{name:"Northern Negev", poly:[[34.35,31.42],[35.2,31.4],[35.2,31.05],[34.4,31.0]], base:.6, at:[[34.8,31.243,3,1]], jew:[[34.795,31.25,3,5],[34.6,31.42,3,1]], arab:[[34.754,31.393,2,2],[34.95,31.25,8,3]]},
  neg:{name:"Negev highlands and Arava", poly:[[34.4,31.05],[35.3,31.05],[35.1,30.0],[34.9,29.55],[34.5,30.5]], base:.4, at:[[34.652,31.097,3,1],[34.774,30.794,3,1]], jew:[[35.03,31.07,2,2],[34.945,29.56,2,3],[35.21,31.255,2,1.5]]},
  gol:{name:"Golan", east:1, poly:[[35.67,33.3],[35.84,33.3],[35.86,32.78],[35.68,32.74]], base:.5, at:[[35.77,33.265,1.5,3],[35.78,33.2,1.5,1.5]], jew:[[35.69,32.99,2,1]]}
},
PEOPLE: {
  canaanites:{color:"#b8632f", k:[
    [-1400,95,"saf5 acr10 tib4 naz9 bei6 hai6 jen5 shn4 tul4 nab8 ral3 jer4 jri1 heb3 lac7 jaf4 rml6 mjd6 gaz5"], [-1200,85], [-1150,70,"saf4 acr10 tib4 naz11 bei7 hai6 jen6 shn5 tul4 nab5 ral2 jer3 jri1 heb2 lac6 jaf4 rml6 mjd2 gaz1"],
    [-1000,45,"saf2 acr9 tib3 naz9 bei5 hai5 jen4 shn4 tul3 lac3 jaf3 rml4"], [-900,18,"acr9 naz3 hai3 jaf2 rml1"], [-800,0]]},
  israelites:{color:"#6fa0d6", k:[
    [-1240,0,"jen2 nab6 ral5 jer2 heb1"], [-1150,20], [-1000,55,"saf3 naz2 jen7 nab14 ral11 jer6 jri1 heb7 lac2 tib2"], [-950,120,"saf8 acr3 tib6 naz11 bei5 hai5 jen13 shn3 tul5 nab22 ral11 jer9 jri1 heb10 lac8"],
    [-900,140], [-850,195,"saf24 acr8 tib18 naz28 bei12 hai12 jen28 shn7 tul13 nab38 ral12 jri1"], [-750,235], [-733,235], [-731,190,"saf8 acr6 tib6 naz20 bei9 hai11 jen28 shn7 tul13 nab44 ral14 jri1"], [-722,185], [-719,150], [-600,70,"jen12 nab40 ral10 tul6 naz4"], [-450,0]]},
  jews:{color:"#1f4e9c", names:[[-900,"Judeans"],[135,"Jews"]], k:[
    [-900,0,"jer8 heb8 lac5 ral1 bee2"], [-850,60], [-750,108,"jer34 heb30 lac32 ral3 bee7 jri1"], [-702,110], [-700,85,"jer36 heb28 lac8 ral3 bee7 jri2"], [-600,100,"jer40 heb30 lac14 ral4 bee9 jri3"], [-588,100], [-580,40,"jer20 ral8 heb8 lac3 jri1"],
    [-450,30,"jer17 ral5 heb5 lac2 jri1"], [-300,45], [-160,110,"jer60 ral16 heb14 rml8 lac4 jri5 acr1 tib1 naz1"], [-100,260,"jer80 ral26 heb30 rml26 lac18 jri10 jaf12 acr12 tib14 naz16 saf8 hai4 mjd4"], [1,480,"jer115 ral48 heb52 rml48 lac36 jri16 jaf26 acr26 tib36 naz34 saf24 hai10 mjd9 bee3"],
    [66,540], [71,420,"jer50 ral42 heb48 rml48 lac38 jri12 jaf26 acr28 tib44 naz40 saf28 hai9 mjd8 bee3"], [131,460], [136,235,"heb7 lac4 rml18 jaf12 acr30 tib56 naz46 saf40 hai10 mjd6 bei5 jri1"], [300,260,"heb10 lac8 rml24 jaf12 acr32 tib62 naz44 saf46 hai12 mjd8 bei9 jri3"], [400,210], [614,140,"heb7 lac6 rml10 jaf5 acr16 tib40 naz18 saf24 hai6 mjd4 bei5 jri2 gaz3"], [640,125], [800,70,"tib22 saf14 acr7 naz6 rml8 jer4 heb4 gaz2 hai2 mjd1"], [1000,25,"tib7 saf4 rml6 jer4 acr1 mjd2 gaz1"], [1095,10], [1102,4,"saf1 tib1 mjd1 acr1"], [1170,5], [1300,4,"saf2 jer1 gaz1"], [1535,5,"saf3 jer1 gaz1 heb1"], [1554,7,"saf4 jer1.5 gaz.7 heb.4 tib.4"], [1690,2,"saf.6 jer1 heb.4"], [1800,7,"saf2.6 jer2.4 tib1.2 heb.6 acr.2"],
    [1850,13,"saf3.6 jer6 tib1.7 heb.7 jaf.4 hai.2"], [1882,24,"saf5 jer14 tib2.2 heb1 jaf1.3 hai.4"], [1890,43,"saf6 jer25 tib2.6 heb1.3 jaf3 rml1.6 hai2.5"], [1914,94,"saf7.5 jer45 tib5.5 heb1 jaf19 rml6 hai9 naz.2"], [1918,57,"saf3.5 jer27 tib4 heb.6 jaf12 rml4 hai6"], [1922,83.8,"saf5.4 jer34 tib6.5 heb.4 jaf20 rml5 hai11 naz1 tul.2 bei.1"],
    [1931,174.6,"saf3.7 jer54 tib8 heb.1 jaf70 rml9 hai23 naz3.2 tul1 bei2 gaz.2"], [1946.9,608.2,"saf7.2 acr3 tib13.6 bei7.6 naz8 hai119 shn16.2 jer102.5 heb.3 jaf295.2 rml31.6 mjd3 gaz.5 bee.5"], [1948.3,650], [1948.9,716.7,"saf8 acr6 tib14 bei6 naz10 hai147 shn28 jer84 jaf345 rml52 mjd5 bee4 lac1"], [1951,1404.4,"saf35 acr45 tib35 bei12 naz35 hai250 shn90 tul45 jer150 lac20 jaf500 rml140 mjd35 bee25 neg3"],
    [1960,1911.3,"saf48 acr78 tib45 bei20 naz55 hai330 shn110 tul65 jer175 lac45 jaf680 rml210 mjd65 bee80 neg20"], [1967,2383.6,"saf55 acr95 tib47 bei24 naz66 hai390 shn125 tul90 jer200 lac60 jaf840 rml260 mjd90 bee125 neg40"],
    [1990,3946.7,"saf80 acr165 tib65 bei34 naz98 hai545 shn215 tul165 jer400 ral25 nab30 heb6 jri3 lac110 jaf1270 rml430 mjd185 bee190 neg75 gol12"], [2000,4955.4,"saf98 acr208 tib78 bei42 naz122 hai680 shn280 tul215 jer500 ral70 nab60 heb9 jri4 lac190 jaf1450 rml620 mjd340 bee270 neg98 gol15"], [2010,5802.4,"saf105 acr222 tib84 bei45 naz138 hai770 shn335 tul260 jer620 ral130 nab82 heb16 jri6 lac265 jaf1660 rml810 mjd440 bee302 neg108 gol19"],
    [2018,6664.4,"saf116 acr238 tib90 bei49 naz150 hai870 shn379 tul296 jer831 ral190 nab96 heb25 jri8 lac353 jaf1942 rml981 mjd525 bee335 neg120 gol29"], [2023,7153], [2026.7,7345]]},
  samaritans:{color:"#0f9a94", k:[
    [-719,0,"nab40 jen10 ral3 tul3"], [-600,45], [-450,60], [-200,75], [-111,65], [1,85,"nab46 jen15 ral2 tul9 shn5 hai5 rml2 bei1"], [300,130,"nab52 jen20 tul14 shn10 hai18 rml8 bei6 mjd1 jaf1"], [483,130], [485,115], [528,110], [531,60,"nab30 jen10 tul6 shn3 hai6 rml3 bei2"], [630,45], [800,25], [950,10,"nab6 rml2 hai1 gaz1"], [1170,2,"nab1.4 hai.3 mjd.3"], [1550,.3,"nab.3"], [1922,.16,"nab.15 jaf.01"], [2026,.9,"nab.4 jaf.5"]]},
  philistines:{color:"#8a4fb0", k:[
    [-1190,0,"mjd12 gaz6 lac5 rml4"], [-1150,22], [-1000,34,"mjd13 gaz7 lac5 rml7"], [-750,47,"mjd25 gaz11 rml8 lac3"], [-605,42], [-600,16,"mjd8 gaz6 rml2"], [-430,6,"mjd4 gaz2"], [-280,0]]},
  phoenicians:{color:"#c0508f", short:"Phoenicians", k:[
    [-950,0,"acr10 hai3"], [-800,15,"acr11 hai4"], [-450,35,"acr14 hai8 shn4 jaf6 mjd3"], [-150,28], [1,16,"acr14 hai2"], [250,0]]},
  edomites:{color:"#9a7a1c", names:[[-1300,"Edomites"],[-400,"Idumeans"]], k:[
    [-600,0,"heb10 lac5 bee6"], [-450,18], [-350,30,"heb13 lac10 bee7"], [-113,42], [-105,34], [66,18], [71,8], [200,0]]},
  greeks:{color:"#3fb0dc", short:"Greeks and Greek cities", k:[
    [-332,0,"acr4 bei4 mjd5 gaz6 hai3 nab3 jaf2"], [-200,25], [-100,35], [1,75,"acr9 bei12 mjd10 gaz12 hai16 nab6 jaf3 naz1"], [300,85,"acr9 bei14 mjd12 gaz14 hai20 nab7 jaf3 rml4 jer2"], [500,40], [640,20], [750,0]]},
  "byzantine-christians":{color:"#8d6bc7", short:"Christians of Byzantine times", k:[
    [250,0,"hai6 jer5 gaz3 bei3 mjd3 rml4 lac3 heb2 neg1"], [325,55], [400,350,"hai28 jer52 gaz30 bei22 mjd30 rml44 lac38 heb34 neg18 acr22 ral20 jri6 bee22 shn8 tul4 jaf12 nab6 naz4 tib6"], [500,560,"hai36 jer76 gaz46 bei30 mjd42 rml62 lac56 heb52 neg36 acr42 ral34 jri10 bee40 shn12 tul10 jaf18 nab14 naz12 tib12 saf6 jen8"],
    [600,740,"hai48 jer92 gaz58 bei38 mjd52 rml76 lac70 heb62 neg44 acr62 ral42 jri12 bee48 shn16 tul18 jaf24 nab34 naz22 tib22 saf16 jen18"], [640,690], [750,480], [900,300,"hai12 jer52 gaz12 bei8 mjd14 rml28 lac24 heb26 neg4 acr40 ral32 jri3 bee6 shn4 tul6 jaf8 nab20 naz16 tib8 saf8 jen4"], [1095,130,"jer34 ral20 acr26 naz12 heb8 rml8 lac6 nab8 hai3 saf3 tib2"], [1187,75], [1300,14,"jer7 naz3 acr2 ral2"], [1400,0]]},
  arabs:{color:"#2f8f4a", k:[
    [-720,0,"bee4 neg4 gaz2"], [-450,8], [1,14,"bee5 neg6 gaz3"], [600,30,"bee10 neg12 gaz4 jri2 bei2"], [640,38], [700,130,"bee12 neg12 gaz12 jri6 bei10 tib14 rml18 lac10 acr8 jer8 heb5 mjd8 naz2 nab4 jaf3"], [900,360,"bee14 neg10 gaz26 jri8 bei12 tib24 rml60 lac30 acr20 jer26 heb16 mjd26 naz8 nab34 jaf10 jen16 tul10 hai8 shn4 saf10 ral8"], [1095,330], [1102,245,"bee14 neg10 gaz8 jri4 bei8 tib12 rml16 lac16 acr20 jer12 heb20 mjd26 naz10 nab38 jaf2 jen20 tul12 hai6 shn4 saf14 ral10"], [1187,265], [1300,205,"bee12 neg6 gaz30 jri4 bei5 tib8 rml16 lac14 acr10 jer20 heb20 mjd14 naz7 nab32 jaf1 jen16 tul12 hai3 shn2 saf16 ral14"], [1345,215], [1352,140],
    [1535,151,"bee8 neg3 gaz20 jri2 bei2 tib5 rml10 lac10 acr8 jer18 heb13 mjd14 naz4 nab24 jaf1 jen9 tul8 hai2 shn1 saf14 ral10"], [1554,197], [1690,229], [1800,264,"bee14 neg6 gaz20 jri2 bei3 tib6 rml18 lac12 acr20 jer30 heb20 mjd18 naz10 nab36 jaf6 jen14 tul14 hai8 shn2 saf14 ral14"], [1850,322,"bee28 neg7 gaz22 jri2 bei4 tib4 rml26 lac14 acr18 jer40 heb24 mjd24 naz21 nab50 jaf14 jen18 tul22 hai14 shn3 saf14 ral20"],
    [1882,442], [1890,483], [1914,589,"bee55 neg5 gaz35 jri3 bei10 tib8.5 rml45 lac19 acr34 jer68 heb39 mjd43 naz17 nab57 jaf40 jen41 tul33 hai30 shn3 saf23 ral32"], [1918,555], [1922,655,"bee68 neg6 gaz34 jri3 bei10 tib13 rml45 lac18 acr33 jer58 heb36 mjd40 naz20 nab57 jaf40 jen33 tul32 hai40 shn3 saf20 ral29"],
    [1931,844,"bee48 neg4 gaz50 jri4 bei13 tib18 rml62 lac23 acr38 jer80 heb44 mjd44 naz24 nab68 jaf68 jen41 tul45 hai68 shn5 saf34 ral39"], [1946.9,1290,"bee64 neg4 gaz78 jri5 bei17.3 tib26.4 rml102.4 lac27 acr63 jer147 heb66 mjd69 naz42 nab92 jaf113.8 jen61 tul70 hai129.7 shn7 saf49 ral49"], [1948.0,1315],
    [1949.0,1130,"bee13 gaz240 jri75 tib4.5 rml3 acr26 jer124 heb106 naz38 nab150 jaf5 jen96 tul115 hai18 saf1.8 ral115"], [1950,1155,"bee13 gaz242 jri80 tib4.6 rml3 acr27 jer126 heb110 naz39 nab152 jaf5 jen97 tul117 hai19 saf1.8 ral118"], [1960,1290,"bee16 gaz340 jri78 tib7 rml5 acr42 jer135 heb118 naz58 nab160 jaf7 jen107 tul125 hai32 saf3 ral124"], [1967.3,1610,"bee21 gaz442 jri82 tib9 rml7 acr56 jer155 heb135 naz76 nab170 jaf9 jen112 tul135 hai45 saf4 ral133"], [1967.8,1300,"bee21 gaz355 jri12 tib9 rml7 acr56 jer132 heb118 naz76 nab125 jaf9 jen78 tul95 hai45 saf4 ral104"],
    [1980,1930,"bee40 gaz480 jri22 tib14 rml16 acr95 jer250 heb195 naz118 nab190 jaf16 jen125 tul160 hai85 saf6 ral140"], [1990,2790,"bee75 gaz700 jri30 tib19 rml25 acr140 jer380 heb300 naz165 nab270 jaf25 jen180 tul225 hai140 saf9 ral205"], [2000,4030,"bee125 gaz1130 jri40 tib24 rml33 acr185 jer505 heb450 naz205 nab375 jaf38 jen240 tul290 hai195 saf11 ral260"], [2010,5170,"bee200 gaz1520 jri46 tib30 rml42 acr225 jer580 heb600 naz250 nab440 jaf52 jen285 tul350 hai245 saf14 ral300 neg5"],
    [2017.5,6280,"bee255 gaz1899 jri50 tib33 rml49 acr345 jer635 heb711 naz288 nab523 jaf62 jen314 tul418 hai271 saf15 ral328 neg8 bei13"], [2023.7,7170,"bee300 gaz2226 jri54 tib37 rml56 acr365 jer725 heb830 naz310 nab590 jaf70 jen350 tul470 hai300 saf16 ral375 neg9 bei14"], [2025.9,7260,"bee310 gaz2130 jri57 tib38 rml58 acr370 jer745 heb860 naz318 nab605 jaf72 jen358 tul482 hai308 saf16 ral385 neg9 bei14"], [2026.9,7415]]},
  franks:{color:"#d0382b", k:[
    [1099,0,"jer20 acr18 hai7 nab8 ral9 mjd6 heb4 naz6 jaf6 rml8 tib4 saf2 bei2 lac4"], [1110,20], [1150,70], [1186,95], [1189,8,"acr6 hai2"], [1192,30,"acr20 hai5 jaf5"], [1240,42,"acr22 hai7 jaf6 jer2 naz3 saf2"], [1263,34,"acr22 hai6 jaf5 saf1"], [1269,26,"acr22 hai4"], [1290.5,28], [1291.5,0]]},
  druze:{color:"#e39a17", k:[
    [1020,0,"saf1 acr2 hai.5"], [1100,2], [1550,4,"acr2.4 saf.8 hai.8"], [1850,6,"acr4 saf.6 hai1 tib.4"], [1922,7,"acr4.3 saf.6 hai1.6 tib.5"], [1946.9,13.7,"acr7.6 saf.9 hai3.8 tib1.4"], [1949,14.5], [1967.3,32,"acr20 saf1 hai8 tib3"], [1967.6,38,"acr20 saf1 hai8 tib3 gol6"], [1982,65.6,"acr41 saf2 hai15 tib6 gol12"], [2000,103.8,"acr62 saf3 hai22 tib10 gol18"], [2023,151.3,"acr88 saf4 hai32 tib15 gol24"], [2026.9,155]]},
  others:{color:"#857d70", name:"Others, and people we cannot name", k:[
    [-1150,0,"nab1"], [-750,12,"acr3 hai3 shn2 jaf2 mjd2"], [-719,25,"nab6 naz4 tib4 saf4 rml4 mjd3 jaf2"], [-600,55,"nab4 naz8 tib7 saf6 rml8 mjd8 gaz6 jaf4 bee2 bei4"], [-450,70], [-150,130,"nab6 naz16 tib14 saf10 rml12 mjd18 gaz16 jaf8 bee4 bei12 acr12 hai6 shn4"], [-100,90], [1,95,"mjd16 gaz18 hai14 acr12 bei10 shn6 bee4 naz4 nab4 jaf4 rml3 lac2"], [131,120], [140,230,"mjd24 gaz26 hai22 acr18 bei16 shn8 bee8 naz6 nab8 jaf10 rml20 lac22 jer24 heb14 ral14"], [300,250], [400,90], [500,20], [640,0,"nab1"],
    [1300,0], [1946.9,1,"hai1"], [1948.9,0], [1988,40,"jaf10 hai6 jer4 mjd4 bee4 rml4 acr2 naz2"], [2000,225,"jaf58 hai44 mjd30 bee26 rml22 acr16 naz12 jer10 lac5 neg8 shn8"], [2018,425,"jaf84 hai68 mjd50 bee42 rml46 acr32 naz24 jer20 lac12 neg16 shn18 tul10"], [2023,479], [2026.7,485]]},
  "asylum-seekers":{color:"#8a3357", k:[[2005,0,"jaf13 neg2 mjd1 jer1"], [2008,15], [2012,55], [2026.7,17]]},
  "migrant-workers":{color:"#e0669a", k:[[1990,0,"jaf90 jer30 hai30 rml30 shn20 tul15 neg25 mjd12 bee10 acr6"], [2002,140], [2018,150], [2023,170], [2026.7,266.5]]}
},
INTO: [["canaanites","israelites",-1250,-850],["canaanites","philistines",-1200,-900],["canaanites","phoenicians",-1000,-780],["israelites","jews",-900,-840],["israelites","samaritans",-719,-440],["israelites","others",-731,-440],["philistines","others",-1000,-270],["edomites","jews",-112,75],
  ["edomites","others",71,210],["others","jews",-160,0],["phoenicians","others",-150,260],["phoenicians","greeks",-300,260],["others","greeks",-330,300],["others","byzantine-christians",250,640],["greeks","byzantine-christians",250,640],["greeks","arabs",640,760],["samaritans","byzantine-christians",300,640],["jews","byzantine-christians",300,640],
  ["byzantine-christians","arabs",636,1400],["samaritans","arabs",640,1600],["jews","arabs",640,1100]],
REMOVED: [{p:"israelites",y0:-733,y1:-731,id:"dep732"},{p:"israelites",y0:-722,y1:-719,id:"dep720"},{p:"jews",y0:-702,y1:-700,id:"dep701"},{p:"philistines",y0:-605,y1:-600},{p:"jews",y0:-588,y1:-580,id:"bab586"},{p:"jews",y0:66,y1:71,id:"dep70"},{p:"jews",y0:131,y1:136,id:"dep135"},{p:"samaritans",y0:483,y1:485,id:"dep484"},{p:"samaritans",y0:528,y1:531,id:"dep529"},
  {p:"arabs",y0:1095,y1:1102},{p:"jews",y0:1095,y1:1102},{p:"franks",y0:1186,y1:1189,id:"dep1187"},{p:"franks",y0:1263,y1:1269,id:"dep1265"},{p:"franks",y0:1290,y1:1292,id:"dep1291"},{p:"jews",y0:1914,y1:1918},{p:"arabs",y0:1948,y1:1949,id:"dep1948a"},{p:"jews",y0:1948,y1:1949,id:"dep1948b"},{p:"arabs",y0:1967,y1:1968,id:"dep1967"}],
CERT: [[-1400,"guess"],[-760,"est"],[-710,"guess"],[-590,"mix"],[-420,"guess"],[1533,"est"],[1860,"est"],[1921,"count"],[1948,"count"]],
NOTES: [
  [-1400,-1240,"Canaanite cities in the lowlands and the valleys; the hills are nearly empty. The Amarna letters come from this world."],
  [-1239,-1000,"New villages fill the hill country, while Philistine cities grow on the southern coast. Dots changing colour show people joining another group: many of the new hill villagers were probably Canaanites themselves."],
  [-999,-760,"The hill country fills up. From about 900 BCE the Judeans in the south get their own colour, because from here on two kingdoms, and later two peoples, grow out of Israel."],
  [-759,-734,"The peak of the Iron Age: about 400,000 people west of the Jordan, by a well-known estimate."],
  [-733,-700,"The Assyrian deportations. The Galilee loses most of its people; Samaria loses 27,290 by Sargon's own count, and others are settled there."],
  [-699,-588,"Judah slowly recovers. In the north, those who stayed and those who were brought in become the people later called Samaritans."],
  [-587,-330,"After the Babylonian deportations Judah is thinly settled for generations. Idumeans live in what had been its south; Phoenician towns spread down the coast."],
  [-329,-114,"Greek cities appear on the coast and at Scythopolis. Around Jerusalem the Judeans grow in number."],
  [-113,65,"The Hasmonean kings bring Idumeans and Galileans under Jewish law, and Jewish settlement spreads from Galilee to the northern Negev."],
  [66,130,"The first revolt. Jerusalem and many towns are destroyed; Jews remain a large population in Judea and Galilee."],
  [131,249,"The Bar Kokhba revolt empties most of Judea of Jews. From now on the centre of Jewish life is in Galilee."],
  [250,482,"Christianity spreads: most of these dots change colour rather than move. Jews may still have been the largest group around 300; Christians became the majority around or after 400."],
  [483,635,"The land is as full as it will be before modern times, about a million people. The Samaritans never recover from the crushing of their revolts."],
  [636,1098,"Arab tribes settle, but most of the change is people already here taking up Arabic, and in time Islam. How fast is disputed: some scholars see a Muslim majority by 1099, others only after 1187. Christians who came to speak Arabic are counted here with the Arabs as the change goes on."],
  [1099,1186,"The Crusader conquest: massacres and flight in the towns, then Frankish settlers from Europe, mostly on the coast and around Jerusalem."],
  [1187,1291,"Saladin's victory ends most Frankish settlement inland. The coast holds on until the fall of Akko in 1291."],
  [1292,1532,"The Mamluk centuries. The Black Death arrives in 1347 and the population falls to perhaps 150,000."],
  [1533,1799,"The Ottoman registers give the first real numbers in a thousand years. Safed becomes the largest Jewish town."],
  [1800,1881,"Slow growth, then faster. Settlers from Egypt, Algeria, Bosnia and the Caucasus arrive among the Arab and Muslim population."],
  [1882,1913,"Growth in the towns and on the coast. Jewish immigration from Europe and Yemen begins to found new farming villages."],
  [1914,1920,"War, hunger and expulsion. Thousands of Jews with foreign passports leave or are deported."],
  [1921,1947,"Under the British both peoples grow fast: the Arabs mostly by natural increase, the Jews mostly by immigration."],
  [1948,1949,"Most Arabs of what becomes Israel flee or are expelled; many crowd into the West Bank and Gaza, others leave the land. Jews are driven from the Old City and the Etzion Bloc."],
  [1950,1966,"Hundreds of thousands of Jews arrive from Europe and from the Arab countries. Refugees and residents share the West Bank and Gaza, and many leave for Jordan and beyond."],
  [1967,1968,"The Six-Day War: about a quarter of the West Bank's people leave or are driven out, the Jordan Valley camps almost entirely. The Syrian villagers of the Golan flee or are driven out too; we have no number for them on the map yet."],
  [1969,1988,"Both peoples grow. Israeli settlements begin in the West Bank, Gaza and the Golan."],
  [1989,2004,"About a million people arrive from the former Soviet Union. Grey dots include family members not registered as Jews. Workers from Asia, Africa and Eastern Europe begin to come."],
  [2005,2022,"The Gaza settlements are removed in 2005. Two peoples of roughly equal size now live between the river and the sea."],
  [2023,2027,"In Gaza the population has fallen since October 2023, by killing and by departure; nearly everyone there has been displaced, which these dots do not show."]
],
SOURCES: [
  [-1400,-1001,"Our working guess. Hill country at about 1000 BCE: “not … much more than forty-five thousand” (Finkelstein & Silberman, The Bible Unearthed, 2001)."],
  [-1000,-760,"Our working line between two published figures: about 45,000 in the hill villages around 1000 BCE (Finkelstein & Silberman) and about 400,000 in the whole land by the 8th century (Broshi & Finkelstein)."],
  [-759,-711,"About 400,000 west of the Jordan, about 110,000 of them in Judah: M. Broshi & I. Finkelstein, “The Population of Palestine in Iron Age II” (1992), as cited in later surveys. Philistia: see the Philistines below. The split of the rest is ours."],
  [-710,-589,"Judah about 100,000 in the early 6th century (A. Ofer's survey, as cited in later surveys). The rest is our working guess."],
  [-588,-421,"Yehud: 30,125 (O. Lipschits), 20,650 (C. Carter), 12,000 (I. Finkelstein). The map uses the highest. The rest is our working guess."],
  [-420,-1,"No published count by people. Our working guess, shaped by where each people is attested."],
  [0,249,"M. Broshi: the land west of the Jordan never held more than a million people in antiquity; others go up to 2.5 million. S. Applebaum: about two-thirds of Judea's Jews were lost in 132–135. The split is our working guess."],
  [250,639,"Total: about a million at the peak, around 600 (Broshi). Order of size around 300, Jews, pagans, Samaritans, Christians: G. Stemberger. Jews 10–15% by 614: M. Avi-Yonah (Y. Tsafrir: 25%). The split is our working guess."],
  [640,1532,"Totals: 400,000–560,000 around 1095, about 150,000 in the 1300s (Bachi, DellaPergola, Broshi, Ellenblum, as cited in later surveys). The split between peoples is our working guess."],
  [1533,1849,"R. Bachi's estimates from Ottoman registers, in S. DellaPergola (2001): 157,000 around 1535; 232,000 in 1690; 275,000 in 1800. The regions are our spread."],
  [1850,1921,"J. McCarthy (1990) and R. Bachi, both from Ottoman records; the Ottoman figures by district of 1914. They differ, most of all on the number of Jews."],
  [1922,1946,"The British censuses of 1922 and 1931, and the estimate by town and sub-district for 31 December 1946.","https://www.un.org/unispal/document/auto-insert-210930"],
  [1947,1968,"Israel's Central Bureau of Statistics; for the West Bank and Gaza, the estimates gathered in a UN (UNCTAD) study and Israel's census of 1967.","https://www.un.org/unispal/document/auto-insert-209820"],
  [1969,2027,"Israel's Central Bureau of Statistics (September 2026: 7.83 million “Jews and others”, 2.17 million Arabs, 304,000 foreign residents) and the Palestinian Central Bureau of Statistics (end of 2026: 5.66 million in the West Bank and Gaza, 1.91 million in Israel). The two counts are made separately and Israeli demographers dispute part of the Palestinian figure. The spread within each region is ours.","https://alquds.com/en/posts/534454-statistics-15-8-million-palestinians-worldwide-by-the-end-of-2026"]
]
};
