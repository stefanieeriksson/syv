// js/content/data2.js: content, round 6: nine more playable jobs, engineer branches, pivots, extra workplaces (patches data.js)
/* Nästa Hållplats, round 6: nine more playable jobs, engineer branches, "same training, other doors" pivots,
   and extra workplaces for map B. Loaded after data.js. Pay is rounded and approximate; cut-offs are demo values. */
(function(){
var N = window.NS;

/* ---------- promote three neighbour jobs to full, playable jobs ---------- */
['sjoing', 'elektriker', 'inkop'].forEach(function(k){ delete N.more[k]; });

/* ---------- new gear for the gull ---------- */
N.gear.gavel = {slot:'hold', n:B('Domarklubba', 'Gavel')};
N.gear.crayon = {slot:'hold', n:B('Kritor', 'Crayons')};
N.gear.clipboard = {slot:'hold', n:B('Projektpärm', 'Clipboard')};
N.gear.earmuffs = {slot:'head', n:B('Hörselskydd', 'Ear defenders')};
N.gear.stamp = {slot:'hold', n:B('Stämpel', 'Rubber stamp')};
N.gear.calc = {slot:'hold', n:B('Miniräknare', 'Calculator')};

/* badge for every day, not just seven */
N.badges.forEach(function(b){ if(b.id === 'day7'){ b.n = B('Hela linjenätet', 'The whole network'); b.d = B('Alla dagar spelade.', 'Every day played.'); } });

/* ---------- the nine new playable jobs ---------- */
var J = {
 jurist:{t:'Jurist',sec:'trygg',art:'jurist',sub:B('Tingsnotarie, advokat, bolagsjurist…','Court clerk, lawyer, in-house counsel…'),r:'EIC',s:['people','desk','ideas'],gear:'gavel',fc:'cloud',
  does:B('Läsa, tolka och använda lagen – i rätten, på en byrå eller på en myndighet. Mycket text och mycket argumenterande, och ibland ett fall som avgör någons framtid.','Read, interpret and use the law: in court, at a firm or at an agency. Lots of text, lots of arguing, and sometimes a case that decides someone\'s future.'),
  pay:B('Runt 30 000 kr som tingsnotarie, 36 000–42 000 kr som ny jurist, 55 000–80 000 kr med erfarenhet. Advokater på stora byråer tjänar mer.','About 30,000 kr as a court clerk, 36,000–42,000 kr as a new lawyer, 55,000–80,000 kr with experience. Lawyers at big firms earn more.'),
  hours:B('Kontorstider på myndigheter. På advokatbyråer ofta långa dagar inför en förhandling.','Office hours at agencies. At law firms, often long days before a hearing.'),
  req:B('Grundläggande behörighet plus samhällskunskap. Juristprogrammet har höga antagningspoäng – men högskoleprovet är en lika bra dörr.','Basic eligibility plus social studies. The law programme has high admission scores, but the aptitude test is just as good a door.'),
  at:['fontells','brunnsparken','vasa','centralen'],
  emp:[['fontells',B('Göteborgs tingsrätt och Åklagarmyndigheten','Gothenburg District Court and the Prosecution Authority')],['brunnsparken',B('Advokatbyråer, banker och Skatteverket','Law firms, banks and the tax agency')],['vasa',B('Försäkringskassan och Göteborgs universitet','Försäkringskassan and the University of Gothenburg')],['centralen',B('Migrationsverket','Migrationsverket')]],
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Juristprogrammet (4,5 år, t.ex. Göteborgs universitet)','Law programme (4.5 years, e.g. University of Gothenburg)')},{y:4.5,l:B('Jurist. Många gör sen 2 år som tingsnotarie','Lawyer. Many then spend 2 years as a court clerk')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Komvux: höj ett betyg eller läs in en kurs','Komvux: raise a grade or take a missing course')},{y:1,gate:'b',l:B('Juristprogrammet','Law programme')},{y:5.5,l:B('Jurist','Lawyer')}]},
   {k:'yh',stops:[{y:0,l:B('YH: juridisk assistent (ca 2 år)','YH: legal assistant (about 2 years)')},{y:2,l:B('Jobba på advokatbyrå eller myndighet','Work at a law firm or agency')},{y:4,sc:1,gate:1,l:B('Juristprogrammet, med erfarenhet i bagaget','Law programme, with experience behind you')},{y:8.5,l:B('Jurist','Lawyer')}]},
   {k:'switch',stops:[{y:0,gate:1,l:B('Plugga något annat, t.ex. statsvetenskap (3 år)','Study something else, e.g. political science (3 years)')},{y:3,sc:1,gate:1,l:B('Byt till juristprogrammet – en del poäng kan räknas','Switch to law: some credits may count')},{y:7,l:B('Jurist','Lawyer')}]}
  ],nb:['tolk','utredare','handlagg','hr'],cut:{n:B('Juristprogrammet (exempel)','Law (example)'),v:20.8}},

 barnskot:{t:'Barnskötare',sec:'skola',art:'barnskot',sub:B('På förskolan','At preschool'),r:'SRA',s:['people','moving','outdoor'],gear:'crayon',fc:'sun',
  does:B('Ta hand om barn mellan 1 och 5 år: leka, trösta, byta blöjor, gå till skogen och märka när någon behöver lite extra. Ingen dag är den andra lik.','Look after 1 to 5-year-olds: play, comfort, change nappies, go to the woods and notice when someone needs a bit extra. No two days are the same.'),
  pay:B('Runt 27 000 kr som ny, 30 000–32 000 kr med erfarenhet','About 27,000 kr starting, 30,000–32,000 kr with experience'),
  hours:B('Dagtid enligt schema, någonstans mellan 06:30 och 17:30. Inget jobb med hem.','Day shifts on a rota, somewhere between 06:30 and 17:30. No work to take home.'),
  req:B('Barn- och fritidsprogrammet räcker. Annars en barnskötarutbildning på komvux eller folkhögskola.','The child and recreation programme is enough. Otherwise a childcare course at komvux or folkhögskola.'),
  at:['angered','frolunda','gamlestaden','molndal'],nocalc:1,
  emp:[['angered',B('Göteborgs Stads förskolor i Nordost','City of Gothenburg preschools in the North-East')],['frolunda',B('Förskolor i Sydväst','Preschools in the South-West')],['gamlestaden',B('Fristående förskolor','Independent preschools')],['molndal',B('Mölndals stad','Mölndal municipality')]],
  routes:[
   {k:'voc',stops:[{y:0,ty:'work',l:B('Barn- och fritidsprogrammet: sök jobb direkt','Child and recreation programme: apply for jobs straight away')},{y:0.5,l:B('Barnskötare','Childcare worker')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Komvux: barnskötarutbildning (ca 1 år)','Komvux: childcare course (about 1 year)')},{y:1,l:B('Barnskötare','Childcare worker')}]},
   {k:'folk',stops:[{y:0,sc:1,l:B('Folkhögskola: barnskötare (1 år)','Folkhögskola: childcare (1 year)')},{y:1,l:B('Barnskötare','Childcare worker')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba med något annat, t.ex. i butik','Work at something else, e.g. retail')},{y:2,sc:1,l:B('Komvux på kvällar eller distans','Komvux in the evenings or online')},{y:3,l:B('Barnskötare','Childcare worker')}]}
  ],nb:['fritids','spec','larare','behandl'],cut:null},

 systemvet:{t:'Systemvetare',sec:'teknik',art:'systemvet',sub:B('Bron mellan folk och IT','The bridge between people and IT'),r:'ICE',s:['data','desk','people'],gear:'headset',fc:'sun',
  does:B('Ta reda på vad en verksamhet behöver och se till att IT-systemen faktiskt gör det. Krav, tester, workshops – och lite kod.','Work out what an organisation needs and make sure the IT systems actually do it. Requirements, testing, workshops, and a bit of code.'),
  pay:B('Runt 36 000 kr som ny, 50 000–60 000 kr med erfarenhet','About 36,000 kr starting, 50,000–60,000 kr with experience'),
  hours:B('Kontorstider, ofta flexibelt och delvis hemifrån.','Office hours, often flexible and partly remote.'),
  req:B('Grundläggande behörighet plus Matematik 2 eller 3, beroende på program.','Basic eligibility plus Matematik 2 or 3, depending on the programme.'),
  at:['lindholmen','eriksberg','brunnsparken','torslanda'],
  emp:[['lindholmen',B('Ericsson, Volvo Group och IT-konsulter','Ericsson, Volvo Group and IT consultancies')],['eriksberg',B('App- och spelstudior','App and game studios')],['brunnsparken',B('Banker, försäkringsbolag och Skatteverket','Banks, insurers and the tax agency')],['torslanda',B('Volvo Cars IT','Volvo Cars IT')]],
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Systemvetenskapliga programmet (3 år)','Information systems programme (3 years)')},{y:3,l:B('Systemvetare på IT-avdelning eller konsultbolag','Information systems specialist at an IT department or consultancy')}]},
   {k:'yh',stops:[{y:0,l:B('YH: systemutvecklare eller IT-projektledare (2 år)','YH: systems developer or IT project lead (2 years)')},{y:2,l:B('Jobba i IT-team','Work in an IT team')},{y:4,sc:1,l:B('Väx in i systemvetarrollen','Grow into the systems role')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Komvux: läs Matematik 3','Komvux: take Matematik 3')},{y:1,gate:'b',l:B('Systemvetenskapliga programmet','Information systems programme')},{y:4,l:B('Systemvetare','Information systems specialist')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba i IT-support eller kundtjänst','Work in IT support or customer service')},{y:2,sc:1,gate:1,l:B('Plugga med koll på hur folk faktiskt använder IT','Study knowing how people really use IT')},{y:5,l:B('Systemvetare','Information systems specialist')}]}
  ],nb:['ux','datasci','itforens','ingenjor'],cut:{n:B('Systemvetenskap (exempel)','Information systems (example)'),v:16.0}},

 hr:{t:'HR-specialist',sec:'social',art:'hr',sub:B('Rätt folk – och att de trivs','The right people, and keeping them happy'),r:'SEC',s:['people','desk'],gear:'lanyard',fc:'cloud',
  does:B('Rekrytera, utveckla och stötta medarbetare – och ta de svåra samtalen när det skaver. Arbetsrätt, löner, arbetsmiljö och massor av prat.','Recruit, develop and support staff, and have the hard conversations when things rub. Employment law, pay, the work environment and lots of talking.'),
  pay:B('Runt 34 000 kr som ny, 45 000–55 000 kr med erfarenhet','About 34,000 kr starting, 45,000–55,000 kr with experience'),
  hours:B('Kontorstider. Intensivt vid omorganisationer och lönerevision.','Office hours. Intense during reorganisations and pay reviews.'),
  req:B('Grundläggande behörighet plus samhällskunskap. Kolla programmet på antagning.se.','Basic eligibility plus social studies. Check the programme on antagning.se.'),
  at:['torslanda','gamlestaden','vasa','brunnsparken'],
  emp:[['torslanda',B('Volvo Cars','Volvo Cars')],['gamlestaden',B('SKF och Arbetsförmedlingen','SKF and Arbetsförmedlingen')],['vasa',B('Göteborgs Stad och regionen','City of Gothenburg and the region')],['brunnsparken',B('Banker och rekryteringsföretag','Banks and recruitment agencies')]],
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Personalvetarprogrammet (3,5 år)','Human resources programme (3.5 years)')},{y:3.5,l:B('HR-specialist eller rekryterare','HR specialist or recruiter')}]},
   {k:'uni2',stops:[{y:0,gate:1,l:B('Beteendevetare, jurist eller ekonom','Behavioural science, law or business')},{y:3,ty:'work',l:B('Jobba nära HR','Work close to HR')},{y:4,l:B('HR-specialist','HR specialist')}]},
   {k:'yh',stops:[{y:0,l:B('YH: HR-assistent eller lönespecialist (1,5 år)','YH: HR assistant or payroll specialist (1.5 years)')},{y:1.5,l:B('HR-assistent','HR assistant')},{y:4,sc:1,l:B('Väx in i HR-specialistrollen','Grow into the HR specialist role')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba i butik och bli skiftledare','Work in a shop and become shift lead')},{y:3,sc:1,l:B('Kurser i arbetsrätt och ledarskap','Courses in employment law and leadership')},{y:5,l:B('HR-specialist','HR specialist')}]}
  ],nb:['lon','beteende','psykolog','utredare'],cut:{n:B('Personalvetare (exempel)','Human resources (example)'),v:17.5}},

 handlagg:{t:'Handläggare',sec:'social',art:'handlagg',sub:B('I offentlig förvaltning','In public administration'),r:'CSI',s:['desk','people','data'],gear:'stamp',fc:'sun',
  does:B('Utreda ärenden och fatta beslut enligt lagen: föräldrapenning, bostadsbidrag, uppehållstillstånd, bygglov. Rättvist, noggrant – och skrivet så att folk förstår.','Investigate cases and make decisions by law: parental benefit, housing allowance, residence permits, building permits. Fair, careful, and written so people understand.'),
  pay:B('Runt 32 000 kr som ny, 38 000–45 000 kr med erfarenhet','About 32,000 kr starting, 38,000–45,000 kr with experience'),
  hours:B('Kontorstider med flextid, ofta delvis hemifrån.','Office hours with flexitime, often partly from home.'),
  req:B('Ofta en högskoleexamen (samhällsvetenskap, juridik, ekonomi). Vissa myndigheter anställer direkt efter gymnasiet och utbildar själva.','Often a degree (social science, law, business). Some agencies hire straight after upper secondary and train you themselves.'),
  at:['vasa','centralen','brunnsparken','gamlestaden'],
  emp:[['vasa',B('Försäkringskassan','Försäkringskassan (social insurance)')],['centralen',B('Migrationsverket','Migrationsverket')],['brunnsparken',B('Skatteverket och Kronofogden','The tax agency and Kronofogden')],['gamlestaden',B('Arbetsförmedlingen och Göteborgs Stad','Arbetsförmedlingen and the City of Gothenburg')]],
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Samhällsvetenskap, offentlig förvaltning eller juridik (3 år)','Social science, public administration or law (3 years)')},{y:3,l:B('Handläggare på en myndighet','Case officer at an agency')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Kundtjänst på en myndighet – direkt efter studenten','Customer service at an agency, straight after school')},{y:2,sc:1,l:B('Internutbildning på jobbet','Training on the job')},{y:3,l:B('Handläggare','Case officer')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Komvux: fyll på det som saknas','Komvux: top up what is missing')},{y:1,gate:'b',l:B('Samhällsvetenskapligt program','Social science programme')},{y:4,l:B('Handläggare','Case officer')}]},
   {k:'yh',stops:[{y:0,l:B('YH: t.ex. ekonomi eller administration (2 år)','YH: e.g. accounting or administration (2 years)')},{y:2,l:B('Handläggare, t.ex. på Skatteverket','Case officer, e.g. at the tax agency')}]}
  ],nb:['bistand','utredare','socionom','jurist'],cut:{n:B('Samhällsvetare (exempel)','Social science (example)'),v:15.0}},

 sjoing:{t:'Sjöingenjör',sec:'hav',art:'sjoing',sub:B('Maskinrummet på ett fartyg','Marine engineer'),r:'RIC',s:['things','moving'],gear:'earmuffs',fc:'sun',gem:1,
  does:B('Sköt maskinrummet på ett fartyg: motorer, el, pumpar och larm. Två veckor ombord, två veckor ledigt.','Run the engine room of a ship: engines, power, pumps and alarms. Two weeks on board, two weeks off.'),
  pay:B('Runt 40 000 kr som ny, 55 000–70 000 kr som maskinchef','About 40,000 kr starting, 55,000–70,000 kr as chief engineer'),
  hours:B('Skift ombord, ofta två veckor på och två veckor helt ledigt.','Shifts on board, often two weeks on and two weeks fully off.'),
  req:B('Grundläggande behörighet plus Matematik 3 och Fysik 1. Sjötid ingår i utbildningen.','Basic eligibility plus Matematik 3 and Fysik 1. Sea time is part of the training.'),
  at:['skandia','jarntorget','lindholmen'],
  emp:[['skandia',B('Rederier och Göteborgs Hamn','Shipping companies and the Port of Gothenburg')],['jarntorget',B('Stena Line','Stena Line')],['lindholmen',B('Chalmers (sjöingenjörsprogrammet)','Chalmers (marine engineering)')]],
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Sjöingenjörsprogrammet, Chalmers (3 år inkl. sjötid)','Marine engineering, Chalmers (3 years incl. sea time)')},{y:3,l:B('Fartygsingenjör, sen maskinchef','Ship engineer, later chief engineer')}]},
   {k:'voc',stops:[{y:0,ty:'work',l:B('Sjöfartsprogrammet: jobba som motorman','Maritime programme: work as a motorman')},{y:2,sc:1,l:B('YH eller Chalmers med sjövana','YH or Chalmers with sea experience')},{y:5,l:B('Sjöingenjör','Marine engineer')}]},
   {k:'bas',stops:[{y:0,sc:1,l:B('Saknar Matte 3 eller Fysik? Basår eller komvux','Missing Maths 3 or Physics? Foundation year or komvux')},{y:1,gate:'b',l:B('Sjöingenjörsprogrammet','Marine engineering')},{y:4,l:B('Sjöingenjör','Marine engineer')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba som mekaniker på land','Work as a mechanic on land')},{y:3,sc:1,gate:1,l:B('Sjöingenjörsprogrammet – med verkstadsvana','Marine engineering, with workshop experience')},{y:6,l:B('Sjöingenjör','Marine engineer')}]}
  ],nb:['vind','lots','drift','ingenjor'],cut:{n:B('Sjöingenjör (exempel)','Marine engineering (example)'),v:13.5}},

 elektriker:{t:'Elektriker',sec:'teknik',art:'elektriker',sub:B('Ström överallt','Electrician'),r:'RCI',s:['things','moving'],gear:'hardhat',fc:'sun',gem:1,
  does:B('Dra el i nya hus, laddstolpar, sjukhus och fabriker. Läsa ritningar, felsöka och se till att inget börjar brinna. Eget bolag om du vill.','Wire new homes, EV chargers, hospitals and factories. Read drawings, find faults and make sure nothing catches fire. Your own company if you want.'),
  pay:B('Runt 30 000 kr som lärling-klar, 38 000–45 000 kr med erfarenhet (ofta ackord)','About 30,000 kr once qualified, 38,000–45,000 kr with experience (often piece rates)'),
  hours:B('Dagtid med tidiga morgnar. Ibland jour.','Daytime with early starts. Sometimes on-call.'),
  req:B('El- och energiprogrammet, sen ca 2 år som lärling till yrkesbevis. Sen auktorisation om du vill ha eget.','The electrical programme, then about 2 years as an apprentice to your trade certificate. Then authorisation if you want your own firm.'),
  at:['gamlestaden','lindholmen','frolunda','centralen'],nocalc:1,
  emp:[['gamlestaden',B('Elfirmor och SKF','Electrical firms and SKF')],['lindholmen',B('Byggprojekt och laddinfrastruktur','Construction projects and charging infrastructure')],['frolunda',B('Lokala elfirmor','Local electrical firms')],['centralen',B('Göteborg Energi och Västlänken-bygget','Göteborg Energi and the Västlänken rail project')]],
  routes:[
   {k:'voc',stops:[{y:0,ty:'work',l:B('El- och energiprogrammet: lärling på elfirma','Electrical programme: apprentice at an electrical firm')},{y:2,l:B('Elektriker med yrkesbevis','Electrician with a trade certificate')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Yrkesvux: el (ca 1–1,5 år)','Adult vocational education: electrical (about 1–1.5 years)')},{y:1.5,ty:'work',l:B('Lärling på elfirma','Apprentice at an electrical firm')},{y:3.5,l:B('Elektriker','Electrician')}]},
   {k:'yh',stops:[{y:0,l:B('YH: elinstallation eller elkraft (ca 2 år)','YH: electrical installation or power (about 2 years)')},{y:2,l:B('Elektriker eller elkonstruktör','Electrician or electrical designer')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba som montör eller på lager','Work as an assembler or in a warehouse')},{y:2,sc:1,l:B('Yrkesvux: el','Adult vocational education: electrical')},{y:3,ty:'work',l:B('Lärling','Apprentice')},{y:5,l:B('Elektriker','Electrician')}]}
  ],nb:['automation','drift','vind','ingenjor'],cut:null},

 projled:{t:'Projektledare',sec:'pengar',art:'projled',sub:B('Får saker att hända – i tid','Makes things happen, on time'),r:'ECS',s:['people','desk','ideas'],gear:'clipboard',fc:'cloud',
  does:B('Hålla ihop ett projekt från idé till klart: planera, fördela, jaga deadlines och lösa problemen ingen såg komma. Ett nytt sjukhus, en app eller en festival.','Hold a project together from idea to done: plan, share out the work, chase deadlines and solve the problems no one saw coming. A new hospital, an app or a festival.'),
  pay:B('Runt 38 000 kr som ny, 50 000–65 000 kr med erfarenhet','About 38,000 kr starting, 50,000–65,000 kr with experience'),
  hours:B('Kontorstider plus ute på plats. Intensivt nära deadlines.','Office hours plus time on site. Intense near deadlines.'),
  req:B('Ofta högskola (ingenjör, ekonom, systemvetare) plus erfarenhet. YH i projektledning finns också.','Often a degree (engineering, business, information systems) plus experience. YH courses in project management exist too.'),
  at:['lindholmen','torslanda','korsvagen','centralen','molndal'],
  emp:[['lindholmen',B('Volvo Group, Ericsson och konsultbolag','Volvo Group, Ericsson and consultancies')],['torslanda',B('Volvo Cars','Volvo Cars')],['korsvagen',B('Liseberg och Svenska Mässan','Liseberg and the Swedish Exhibition Centre')],['centralen',B('Byggföretag och Västlänken','Construction firms and Västlänken')],['molndal',B('AstraZeneca','AstraZeneca')]],
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Ingenjör, ekonom eller systemvetare (3–5 år)','Engineer, business or information systems (3–5 years)')},{y:4,ty:'work',l:B('Jobba i projekt och ta mer ansvar','Work in projects and take on more')},{y:6,l:B('Projektledare','Project manager')}]},
   {k:'yh',stops:[{y:0,l:B('YH: projektledning (1,5–2 år)','YH: project management (1.5–2 years)')},{y:2,ty:'work',l:B('Projektkoordinator','Project coordinator')},{y:4,l:B('Projektledare','Project manager')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba i butik, bygg eller event','Work in retail, construction or events')},{y:3,sc:1,l:B('Kurs eller certifiering i projektledning','Course or certificate in project management')},{y:4,l:B('Projektledare','Project manager')}]}
  ],nb:['event','trafik','controller','systemvet'],cut:{n:B('Projektledning (exempel)','Project management (example)'),v:15.5}},

 inkop:{t:'Inköpare',sec:'pengar',art:'inkop',sub:B('Inköpare eller upphandlare','Purchaser or procurement specialist'),r:'ECI',s:['people','data','desk'],gear:'calc',fc:'cloud',
  does:B('Köpa in det en organisation behöver – från stål till skolmat – till rätt pris, kvalitet och miljökrav. I kommuner och regioner heter det upphandling och har egna lagar.','Buy what an organisation needs, from steel to school lunches, at the right price, quality and environmental standard. In councils and regions it is called procurement and has its own laws.'),
  pay:B('Runt 34 000 kr som ny, 45 000–60 000 kr med erfarenhet','About 34,000 kr starting, 45,000–60,000 kr with experience'),
  hours:B('Kontorstider, ibland resor till leverantörer.','Office hours, sometimes travel to suppliers.'),
  req:B('YH eller högskola inom ekonomi, logistik eller juridik.','YH or university in business, logistics or law.'),
  at:['gamlestaden','torslanda','lindholmen','vasa'],
  emp:[['gamlestaden',B('SKF','SKF')],['torslanda',B('Volvo Cars','Volvo Cars')],['lindholmen',B('Volvo Group','Volvo Group')],['vasa',B('Göteborgs Stads upphandlingsbolag och regionen','City of Gothenburg procurement and the region')]],
  routes:[
   {k:'yh',stops:[{y:0,l:B('YH: inköpare (ca 2 år)','YH: purchaser (about 2 years)')},{y:2,l:B('Inköpare','Purchaser')}]},
   {k:'uni',stops:[{y:0,gate:1,l:B('Ekonomi eller logistik (3 år)','Business or logistics (3 years)')},{y:3,l:B('Upphandlare eller strategisk inköpare','Procurement officer or strategic buyer')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba på lager, i butik eller i kundtjänst','Work in a warehouse, shop or customer service')},{y:2,sc:1,l:B('YH på deltid eller utbildning på jobbet','Part-time YH or training on the job')},{y:4,l:B('Inköpare','Purchaser')}]}
  ],nb:['ekonom','controller','jurist','projled'],cut:{n:B('Logistik och inköp (exempel)','Logistics and purchasing (example)'),v:14.5}}
};
Object.keys(J).forEach(function(k){ N.jobs[k] = J[k]; });

/* ---------- engineer branches: they live on the Ingenjör page only (one Ingenjör card in the deck) ---------- */
N.engBranches = [
 {id:'ingmaskin',t:B('Maskiningenjör','Mechanical engineer'),sub:B('Maskin och produktion','Mechanical and production'),sec:'teknik',art:'ingmaskin',day:'ingenjor',
  does:B('Konstruera och förbättra allt som rör sig – och fabrikerna som bygger det: robotar, kullager, motorer.','Design and improve everything that moves, and the factories that build it: robots, bearings, engines.'),
  emp:B('Volvo Cars, SKF, teknikkonsulter','Volvo Cars, SKF, tech consultancies'),len:B('Civ 5 år · Hög 3 år','Master 5 yrs · Bachelor 3 yrs')},
 {id:'ingbygg',t:B('Byggingenjör','Civil engineer'),sub:B('Väg och vatten','Roads, bridges, buildings'),sec:'teknik',art:'ingbygg',day:'ingbygg',
  does:B('Räkna på och planera broar, tunnlar, hus och spårvägar. Västlänken under centrala Göteborg är ett jätteprojekt just nu.','Calculate and plan bridges, tunnels, homes and tram lines. The Västlänken rail tunnel under central Gothenburg is a huge project right now.'),
  emp:B('Byggföretag, Trafikverket, stadsbyggnadskontoret','Construction firms, the Transport Administration, city planning'),len:B('Civ 5 år · Hög 3 år','Master 5 yrs · Bachelor 3 yrs')},
 {id:'ingkemi',t:B('Kemi- och bioteknikingenjör','Chemical and biotech engineer'),sub:B('Labb och läkemedel','Labs and medicines'),sec:'forsk',art:'ingkemi',day:'ingkemi',
  does:B('Ta fram nya läkemedel, material och renare processer – från provröret i labbet till stora tankar i fabriken.','Develop new medicines, materials and cleaner processes, from the test tube in the lab to big tanks in the plant.'),
  emp:B('AstraZeneca i Mölndal, kemiindustrin i Stenungsund','AstraZeneca in Mölndal, the chemical industry in Stenungsund'),len:B('Civ 5 år · Hög 3 år','Master 5 yrs · Bachelor 3 yrs')},
 {id:'ingel',t:B('Elektroingenjör','Electrical engineer'),sub:B('Allt som går på ström','Everything that runs on electricity'),sec:'teknik',art:'ingel',
  does:B('Elsystem, sensorer, laddning och mobilnät – från chip till kraftnät.','Power systems, sensors, charging and mobile networks, from chips to the grid.'),
  emp:B('Ericsson, Göteborg Energi, Volvo','Ericsson, Göteborg Energi, Volvo'),len:B('Civ 5 år · Hög 3 år','Master 5 yrs · Bachelor 3 yrs')},
 {id:'ingdata',t:B('Data- och mjukvaruingenjör','Software engineer'),sub:B('Koden i allt','The code in everything'),sec:'teknik',art:'ingdata',
  does:B('Skriv koden i allt från bilar till appar – och testa den så att den inte kraschar på motorvägen.','Write the code in everything from cars to apps, and test it so it doesn\'t crash on the motorway.'),
  emp:B('Zenseact, Ericsson, spelstudior','Zenseact, Ericsson, game studios'),len:B('Civ 5 år · Hög 3 år','Master 5 yrs · Bachelor 3 yrs')},
 {id:'indek',t:B('Industriell ekonomi','Industrial engineering and management'),sub:B('Teknik plus affärer','Tech plus business'),sec:'pengar',art:'indek',
  does:B('Optimera fabriker, leda projekt och räkna på om en ny idé lönar sig.','Optimise factories, lead projects and work out whether a new idea will pay.'),
  emp:B('Volvo Group, SKF, banker och konsulter','Volvo Group, SKF, banks and consultants'),len:B('Civ 5 år','Master 5 yrs')},
 {id:'ingenergi',t:B('Energi- och miljöingenjör','Energy and environment engineer'),sub:B('Energi utan att planeten betalar','Energy without the planet paying'),sec:'hav',art:'ingenergi',
  does:B('Fjärrvärme, sol, vind och vätgas – se till att staden har energi utan att klimatet får ta smällen.','District heating, solar, wind and hydrogen: keep the city powered without the climate taking the hit.'),
  emp:B('Göteborg Energi, hamnen, vindkraftsbolag','Göteborg Energi, the port, wind power companies'),len:B('Civ 5 år · Hög 3 år','Master 5 yrs · Bachelor 3 yrs')},
 {id:'medtek',job:'medtek',emp:B('Sahlgrenska, Mölnlycke Health Care','Sahlgrenska, Mölnlycke Health Care'),len:B('Hög 3 år eller YH','Bachelor 3 yrs or YH')},
 {id:'sjoing',job:'sjoing',emp:B('Stena Line, rederier','Stena Line, shipping companies'),len:B('Chalmers, 3 år','Chalmers, 3 yrs')}
];
/* branch days are played as their own days but belong to the Ingenjör job */
N.dayJob = {
 ingbygg:{base:'ingenjor',t:'Byggingenjör',art:'ingbygg',sub:B('Väg och vatten','Civil engineer'),gear:'hardhat',r:'RIE'},
 ingkemi:{base:'ingenjor',t:'Kemiingenjör',art:'ingkemi',sub:B('Kemi och bioteknik','Chemical and biotech engineer'),gear:'goggles',r:'IRC'}
};
N.gear.goggles = {slot:'face', n:B('Skyddsglasögon', 'Safety goggles')};
N.jobs.ingenjor.branchNote = B('Dagen nedan är en maskiningenjör i produktionen. Byggingenjör och kemiingenjör har egna dagar.','The day below is a mechanical engineer in production. Civil and chemical engineers have their own days.');

/* inköpare: the same job in almost every industry */
N.jobs.inkop.perk = {t:B('Samma jobb i nästan alla branscher','The same job in almost every industry'),
 x:B('Alla organisationer köper saker. Som inköpare kan du byta bransch utan att byta yrke.','Every organisation buys things. As a buyer you can switch industries without switching jobs.'),
 list:B(['Fabriker: stål, delar, maskiner','Kommuner och regioner: skolmat, bussar, vård','Sjukhus: medicin och utrustning','Handel: allt som står på hyllan','Tech: mjukvara och molntjänster','Bygg: material och underentreprenörer'],['Manufacturing: steel, parts, machines','Councils and regions: school meals, buses, care','Hospitals: medicines and equipment','Retail: everything on the shelves','Tech: software and cloud services','Construction: materials and subcontractors'])};

/* projektledare: a role you usually grow into */
N.jobs.projled.grow = {t:B('Vanliga vägar hit','Common ways here'),
 x:B('De flesta blir inte projektledare direkt. Man blir något först, jobbar några år – och tar sen över projekten.','Most people don\'t start as project managers. You become something first, work a few years, and then take over the projects.'),
 p:[{to:'ingenjor',f:B('Ingenjör','Engineer'),y:B('3–5 år i projekt','3–5 years in projects'),w:B('Bygg-, IT- eller produktprojekt','Construction, IT or product projects')},
    {to:'systemvet',f:B('Systemvetare','Information systems specialist'),y:B('2–4 år','2–4 years'),w:B('IT-projekt','IT projects')},
    {to:'elektriker',f:B('Elektriker eller snickare','Electrician or carpenter'),y:B('5+ år, arbetsledare först','5+ years, supervisor first'),w:B('Byggprojekt','Construction projects')},
    {to:'event',f:B('Eventkoordinator','Event coordinator'),y:B('2–3 år','2–3 years'),w:B('Festivaler och mässor','Festivals and fairs')},
    {to:null,f:B('Sjuksköterska','Nurse'),y:B('några år','a few years'),w:B('Förbättringsprojekt i vården','Improvement projects in healthcare')}],
 rx:B('Det här jobbet växer man oftast in i – från ett annat yrke.','People usually grow into this job, from another profession.')};
N.jobs.projled.routes = [
 {k:'uni',stops:[{y:0,gate:1,l:B('Bli ingenjör eller systemvetare först (3–5 år)','Become an engineer or IT specialist first (3–5 years)')},{y:4,ty:'work',l:B('Jobba i projekt, ta mer och mer ansvar','Work in projects, take on more and more')},{y:8,l:B('Projektledare','Project manager')}]},
 {k:'voc',stops:[{y:0,ty:'work',l:B('Byggnads- eller elprogrammet: jobba i yrket','Building or electrical programme: work in your trade')},{y:5,ty:'work',l:B('Arbetsledare på bygget','Site supervisor')},{y:7,sc:1,l:B('Kurs i projektledning','Project management course')},{y:8,l:B('Projektledare','Project manager')}]},
 {k:'yh',stops:[{y:0,ty:'work',l:B('Jobba med event, butik eller kundtjänst','Work in events, retail or customer service')},{y:2,sc:1,l:B('YH: projektledning (1,5–2 år)','YH: project management (1.5–2 years)')},{y:4,ty:'work',l:B('Projektkoordinator','Project coordinator')},{y:6,l:B('Projektledare','Project manager')}]},
 {k:'switch',stops:[{y:0,gate:1,l:B('Sjuksköterska, lärare eller ekonom (3–4 år)','Nurse, teacher or business (3–4 years)')},{y:4,ty:'work',l:B('Jobba i yrket, driv förbättringar','Work in the job, drive improvements')},{y:7,sc:1,l:B('Ta över projekten','Take over the projects')},{y:8,l:B('Projektledare','Project manager')}]}
];

/* ---------- "same training, other doors": e = 0 nothing extra, 1 a course or two, 2 a longer top-up ---------- */
var P = function(to, t, e, x){ return {to:to, t:t, e:e, x:x}; };
var piv = {
 larare:{edu:B('lärarutbildningen','teacher training'),p:[
  P('syv',null,2,B('Påbyggnad till studie- och yrkesvägledare','Top-up to careers adviser')),
  P('spec',null,2,B('Lärare plus 1,5 år','Teacher plus 1.5 years')),
  P('hr',B('Utbildningsansvarig på ett företag','Training lead at a company'),0,B('Inget extra – du kan redan lära ut','Nothing extra: you can already teach')),
  P('utredare',B('Utredare på Skolverket eller kommunen','Analyst at the school agency or council'),0,B('Inget extra','Nothing extra')),
  P(null,B('Läromedel och edtech','Learning materials and edtech'),1,B('En kurs i digital design hjälper','A course in digital design helps')),
  P(null,B('Rektor','Head teacher'),2,B('Erfarenhet plus rektorsprogrammet','Experience plus the head teacher programme'))]},
 socionom:{edu:B('socionomprogrammet','the social work programme'),p:[
  P('kurator',null,0,B('Inget extra','Nothing extra')),
  P('falt',null,0,B('Inget extra','Nothing extra')),
  P('bistand',null,0,B('Inget extra','Nothing extra')),
  P('kriminalvard',B('Frivården','Probation service'),0,B('Inget extra','Nothing extra')),
  P('hr',null,1,B('En kurs i arbetsrätt','A course in employment law')),
  P(null,B('Psykoterapeut','Psychotherapist'),2,B('Steg 1 och sen psykoterapeututbildning','Basic therapy training, then psychotherapy training'))]},
 lakare:{edu:B('läkarprogrammet','the medical programme'),p:[
  P(null,B('Forskare','Researcher'),2,B('Doktorsexamen, ofta parallellt','A PhD, often alongside work')),
  P(null,B('Läkare på AstraZeneca','Doctor at AstraZeneca'),0,B('Inget extra – de anställer läkare','Nothing extra: they hire doctors')),
  P(null,B('Rättsläkare','Forensic doctor'),2,B('Specialistutbildning','Specialist training')),
  P(null,B('Skolläkare','School doctor'),0,B('Inget extra','Nothing extra')),
  P(null,B('Läkare i katastrofområden','Doctor in disaster zones'),1,B('Några års erfarenhet först','A few years of experience first')),
  P('medtek',B('Medicinteknik och e-hälsa','Medical tech and e-health'),1,B('En kurs i programmering','A programming course'))]},
 ingenjor:{edu:B('ingenjörsutbildningen','engineering'),p:[
  P('projled',null,0,B('Inget extra – ingenjörer blir ofta projektledare','Nothing extra: engineers often become project managers')),
  P('datasci',null,1,B('Kurser i statistik och maskininlärning','Courses in statistics and machine learning')),
  P('inkop',B('Teknisk inköpare','Technical buyer'),0,B('Inget extra','Nothing extra')),
  P('larare',B('Lärare i matte och teknik','Maths and technology teacher'),2,B('KPU, 1,5 år','KPU, 1.5 years')),
  P(null,B('Patentingenjör','Patent engineer'),1,B('Utbildning på jobbet','Training on the job')),
  P('trafik',null,0,B('Inget extra','Nothing extra'))]},
 polis:{edu:B('polisutbildningen','police education'),p:[
  P('kriminaltek',null,2,B('Specialistutbildning inom polisen','Specialist training within the police')),
  P('utredare',B('Brottsutredare','Criminal investigator'),1,B('Intern vidareutbildning','Internal further training')),
  P(null,B('Gränspolis','Border police'),1,B('Intern vidareutbildning','Internal further training')),
  P(null,B('Säkerhetschef på ett företag','Head of security at a company'),0,B('Inget extra – erfarenheten räcker','Nothing extra: the experience is enough')),
  P('tull',null,1,B('Tullverkets egen utbildning','Customs\' own training')),
  P(null,B('Förhandlare','Negotiator'),2,B('Specialistutbildning och många års erfarenhet','Specialist training and many years of experience'))]},
 ekonom:{edu:B('ekonomprogrammet','the business programme'),p:[
  P('revisor',null,1,B('Några år på revisionsbyrå plus prov','A few years at an audit firm plus an exam')),
  P('controller',null,0,B('Inget extra','Nothing extra')),
  P('inkop',null,0,B('Inget extra','Nothing extra')),
  P('lon',null,0,B('Inget extra','Nothing extra')),
  P('handlagg',B('Skattehandläggare','Tax case officer'),0,B('Inget extra','Nothing extra')),
  P('projled',null,1,B('Erfarenhet från projekt','Project experience'))]},
 beteende:{edu:B('beteendevetarprogrammet','behavioural science'),p:[
  P('ux',null,1,B('En kurs i UX eller interaktionsdesign','A course in UX or interaction design')),
  P('hr',null,0,B('Inget extra – många beteendevetare jobbar med HR','Nothing extra: many behavioural scientists work in HR')),
  P('utredare',null,0,B('Inget extra','Nothing extra')),
  P('folkh',null,1,B('Master i folkhälsa hjälper','A master in public health helps')),
  P('syv',null,2,B('Påbyggnad till studie- och yrkesvägledare','Top-up to careers adviser')),
  P('psykolog',null,2,B('Psykologprogrammet, 5 år','The psychology programme, 5 years'))]},
 jurist:{edu:B('juristprogrammet','the law programme'),p:[
  P(null,B('Åklagare','Prosecutor'),2,B('Notarietid plus åklagarutbildning','Court clerkship plus prosecutor training')),
  P(null,B('Domare','Judge'),2,B('Notarie, sen domarbanan','Court clerk, then the judicial track')),
  P(null,B('Bolagsjurist','In-house counsel'),0,B('Inget extra','Nothing extra')),
  P('hr',B('HR med arbetsrätt','HR with employment law'),0,B('Inget extra – du kan arbetsrätten','Nothing extra: you know employment law')),
  P('handlagg',B('Handläggare eller beslutsfattare på myndighet','Case officer or decision-maker at an agency'),0,B('Inget extra','Nothing extra')),
  P('inkop',B('Upphandlingsjurist','Procurement lawyer'),1,B('En kurs i upphandlingsrätt','A course in procurement law'))]},
 barnskot:{edu:B('barnskötarutbildningen','childcare training'),p:[
  P(null,B('Förskollärare','Preschool teacher'),2,B('Förskollärarprogrammet, går att läsa på deltid','The preschool teacher programme, can be done part-time')),
  P(null,B('Elevassistent','Teaching assistant'),0,B('Inget extra','Nothing extra')),
  P('fritids',null,2,B('Högskola, 3 år','University, 3 years')),
  P('behandl',null,1,B('YH, ca 2 år','YH, about 2 years')),
  P(null,B('Undersköterska','Assistant nurse'),1,B('Komvux, ca 1,5 år','Komvux, about 1.5 years')),
  P(null,B('Dagbarnvårdare eller eget','Childminder or your own business'),0,B('Inget extra','Nothing extra'))]},
 systemvet:{edu:B('systemvetenskap','information systems'),p:[
  P('projled',B('IT-projektledare','IT project manager'),1,B('Några års erfarenhet','A few years of experience')),
  P('ux',null,1,B('En kurs i UX räcker ofta','A UX course is often enough')),
  P(null,B('Affärsanalytiker','Business analyst'),0,B('Inget extra','Nothing extra')),
  P('itforens',B('IT-säkerhet','IT security'),1,B('Certifikat eller kurser','Certificates or courses')),
  P(null,B('Testare','Software tester'),0,B('Inget extra','Nothing extra')),
  P(null,B('Produktägare','Product owner'),1,B('Erfarenhet från team','Team experience'))]},
 hr:{edu:B('personalvetarprogrammet','the HR programme'),p:[
  P(null,B('Rekryterare','Recruiter'),0,B('Inget extra','Nothing extra')),
  P('lon',null,0,B('Inget extra','Nothing extra')),
  P(null,B('Arbetsmiljöspecialist','Work environment specialist'),1,B('En kurs i arbetsmiljö','A course in work environment')),
  P('syv',null,2,B('Påbyggnad till studie- och yrkesvägledare','Top-up to careers adviser')),
  P(null,B('Ombudsman på ett fackförbund','Union official'),0,B('Inget extra','Nothing extra')),
  P('utredare',null,0,B('Inget extra','Nothing extra'))]},
 handlagg:{edu:B('en samhällsvetenskaplig examen','a social science degree'),p:[
  P('utredare',null,0,B('Inget extra','Nothing extra')),
  P('bistand',null,2,B('Kräver oftast socionom','Usually needs a social work degree')),
  P(null,B('Arbetsförmedlare','Employment officer'),0,B('Inget extra','Nothing extra')),
  P(null,B('Politisk sekreterare','Political adviser'),0,B('Inget extra – engagemang räknas','Nothing extra: involvement counts')),
  P('hr',null,1,B('En kurs i arbetsrätt','A course in employment law')),
  P('jurist',null,2,B('Juristprogrammet','The law programme'))]},
 sjoing:{edu:B('sjöingenjörsprogrammet','marine engineering'),p:[
  P('drift',B('Drifttekniker på land','Operations engineer on land'),0,B('Inget extra','Nothing extra')),
  P('vind',null,1,B('Kort certifiering för höjdarbete','Short certificate for working at height')),
  P(null,B('Fartygsinspektör','Ship inspector'),1,B('Några år till sjöss först','A few years at sea first')),
  P(null,B('Driftchef på ett kraftverk','Plant manager at a power station'),0,B('Inget extra','Nothing extra')),
  P('ingenjor',B('Energiingenjör','Energy engineer'),2,B('Påbyggnad till energiingenjör','Top-up to energy engineer')),
  P(null,B('Varvsingenjör','Shipyard engineer'),0,B('Inget extra','Nothing extra'))]},
 elektriker:{edu:B('elutbildningen','electrical training'),p:[
  P(null,B('Larm- och säkerhetstekniker','Alarm and security technician'),1,B('Kort kurs','A short course')),
  P(null,B('Elkonstruktör','Electrical designer'),2,B('YH, ca 2 år','YH, about 2 years')),
  P(null,B('Solcellsinstallatör','Solar panel installer'),1,B('Kort kurs','A short course')),
  P('vind',null,1,B('Certifiering för höjdarbete','Certificate for working at height')),
  P('yrkeslar',null,2,B('Yrkeslärarprogrammet, 1,5 år','Vocational teacher programme, 1.5 years')),
  P(null,B('Eget elföretag','Your own electrical firm'),1,B('Auktorisation','Authorisation'))]},
 projled:{edu:B('projektledning','project management'),p:[
  P('event',null,0,B('Inget extra','Nothing extra')),
  P(null,B('Byggledare','Site manager'),1,B('Erfarenhet från bygg','Construction experience')),
  P(null,B('Verksamhetsutvecklare','Business developer'),0,B('Inget extra','Nothing extra')),
  P(null,B('Scrum master','Scrum master'),1,B('Certifiering','A certificate')),
  P('trafik',null,1,B('Kurser i samhällsplanering','Courses in urban planning')),
  P('inkop',null,0,B('Inget extra','Nothing extra'))]},
 inkop:{edu:B('inköpsutbildningen','purchasing'),p:[
  P(null,B('Logistiker','Logistics coordinator'),0,B('Inget extra','Nothing extra')),
  P(null,B('Upphandlare på kommun eller region','Procurement officer at a council or region'),1,B('En kurs i upphandlingsrätt','A course in procurement law')),
  P(null,B('Säljare (key account)','Sales (key account)'),0,B('Inget extra – du vet hur köpare tänker','Nothing extra: you know how buyers think')),
  P('controller',null,1,B('Kurser i ekonomistyrning','Courses in management accounting')),
  P(null,B('Hållbarhetsspecialist','Sustainability specialist'),1,B('En kurs i hållbar leverantörskedja','A course in sustainable supply chains')),
  P('projled',null,0,B('Inget extra','Nothing extra'))]}
};
Object.keys(piv).forEach(function(k){ if(N.jobs[k]) N.jobs[k].piv = piv[k]; });

/* ---------- workplaces on map B: new buildings, and new jobs at existing ones ---------- */
var add = {
 volvocars:['projled','hr','systemvet','elektriker'],volvogroup:['hr','systemvet','projled'],skf:['hr'],
 azn:['projled','inkop'],ericsson:['systemvet','projled'],teknikkonsult:['projled','systemvet'],
 gbgenergi:[],chalmers:[],skatteverket:['jurist','handlagg','systemvet'],tingsratt:['jurist'],
 polisen:['jurist'],bank:['systemvet','jurist','hr'],stadsbygg:['projled'],vasttrafik:['projled','systemvet'],liseberg:['projled'],
 social:['handlagg'],appstudio:['systemvet'],spelstudio:[],hamn:[],sahlgrenska:['systemvet','inkop']
};
N.workplaces.forEach(function(w){ (add[w.id] || []).forEach(function(k){ if(w.j.indexOf(k) < 0) w.j.push(k); }); });
N.workplaces.push(
 {id:'advokat',x:580,y:626,g:1,n:B('Advokatbyrå','Law firm'),ty:'law',sec:'trygg',near:'chalmers',
  d:B('Jurister som hjälper företag och privatpersoner – med avtal, tvister och brottmål.','Lawyers who help companies and people with contracts, disputes and criminal cases.'),
  j:['jurist','hr','inkop']},
 {id:'forskola',x:964,y:62,g:1,n:B('Förskola','Preschool'),ty:'preschool',sec:'skola',near:'angered',
  d:B('För barn mellan 1 och 5 år. Det finns flera hundra förskolor i Göteborg.','For 1 to 5-year-olds. Gothenburg has several hundred preschools.'),
  j:['barnskot','fritids','spec']},
 {id:'fk',x:464,y:615,n:B('Försäkringskassan','Försäkringskassan'),ty:'agency',sec:'social',near:'sahl',
  d:B('Betalar ut föräldrapenning, sjukpenning och bostadsbidrag – och utreder vem som har rätt till vad.','Pays out parental benefit, sickness benefit and housing allowance, and investigates who is entitled to what.'),
  j:['handlagg','jurist','utredare','systemvet']},
 {id:'migr',x:852,y:548,n:B('Migrationsverket','Migrationsverket'),ty:'agency',sec:'social',near:'ostra',
  d:B('Prövar ansökningar om uppehållstillstånd och medborgarskap.','Decides on applications for residence permits and citizenship.'),
  j:['handlagg','jurist','tolk']},
 {id:'bygg',x:961,y:319,g:1,n:B('Byggföretag','Construction company'),ty:'site',sec:'teknik',near:'ostra',
  d:B('Bygger hus, broar och tunnlar. Just nu grävs Västlänken under centrala Göteborg.','Builds homes, bridges and tunnels. Right now the Västlänken rail tunnel is being dug under central Gothenburg.'),
  j:['ingenjor','projled','elektriker','inkop']}
);

/* ---------- a few hobbies point at the new jobs too ---------- */
var hj = {gaming:['systemvet'],siblings:['barnskot'],coach:['barnskot','hr'],translate:['handlagg','jurist'],job:['inkop','hr'],discord:['systemvet','projled'],fix:['elektriker','sjoing'],code:['systemvet'],debate:['jurist'],community:['handlagg'],friends:['hr']};
(N.hobbies || []).forEach(function(h){ (hj[h.id] || []).forEach(function(k){ if(h.jobs.indexOf(k) < 0) h.jobs.push(k); }); });

/* ---------- routes version B: a few existing routes end before the destination, add where the trip actually lands ---------- */
var endB = function(job, k, y, sv, en){ var r = N.jobs[job].routes.filter(function(x){ return x.k === k; })[0]; if(r) r.endB = {y:y, l:B(sv, en)}; };
endB('lakare', 'switch', 11, 'Legitimerad läkare', 'Licensed doctor');
endB('ingenjor', 'yh', 8, 'Ingenjör', 'Engineer');
endB('polis', 'voc', 4.5, 'Polis', 'Police officer');
endB('socionom', 'yh', 7.5, 'Socionom', 'Social worker');
endB('beteende', 'switch', 6, 'Beteendevetare', 'Behavioural scientist');
})();
