// js/content/data.js: content: sectors, tram stops and lines (drawn on the map), playable jobs, engineer branches, neighbour jobs, hobbies, scenarios, gull gear, badges, workplaces
/* Nästa Hållplats: content data (Swedish first, English second).
   B(sv, en) holds both languages. Pay is rounded and approximate; outlooks and cut-offs are demo values. */
var B = function(sv, en){ return {sv:sv, en:en}; };
var NS = window.NS = {};

/* ---------- Sectors: colour field + ink for the job illustrations ---------- */
NS.sectors = {
 vard:{c:'#ff5a4e',d:'#a3231a',n:B('Vård och hälsa','Health and care')},
 teknik:{c:'#2f6bff',d:'#12318f',n:B('Teknik','Tech and engineering')},
 social:{c:'#14b37d',d:'#06613f',n:B('Människor och stöd','People and support')},
 trygg:{c:'#3a3f9e',d:'#171a5c',n:B('Trygghet och lag','Safety and law')},
 pengar:{c:'#f5a300',d:'#7a4f00',n:B('Pengar och affärer','Money and business')},
 skola:{c:'#ff8a1f',d:'#8f4300',n:B('Skola och lärande','School and learning')},
 forsk:{c:'#8b4dff',d:'#3f1a8f',n:B('Beteende och forskning','Behaviour and research')},
 hav:{c:'#00a6b8',d:'#00525c',n:B('Hav och natur','Sea and nature')},
 kultur:{c:'#ff4fa3',d:'#8f0f4f',n:B('Kultur och skapande','Culture and creating')}
};

/* ---------- Tram map: stops and lines, only drawn on the map (viewBox 1000 x 700) ---------- */
NS.stations = [
 {id:'skandia',name:'Skandiahamnen',x:95,y:250,lx:-14,ly:-20,ta:'start'},
 {id:'torslanda',name:'Torslanda',x:160,y:140,lx:0,ly:-22},
 {id:'eriksberg',name:'Eriksberg',x:300,y:248,lx:14,ly:-22},
 {id:'lindholmen',name:'Lindholmen',x:440,y:250,lx:0,ly:-24},
 {id:'angered',name:'Angered Centrum',x:925,y:115,lx:-24,ly:6,ta:'end'},
 {id:'gamlestaden',name:'Gamlestaden',x:800,y:300,lx:18,ly:24,ta:'start'},
 {id:'centralen',name:'Centralen',x:655,y:330,lx:14,ly:28,ta:'start'},
 {id:'brunnsparken',name:'Brunnsparken',x:575,y:362,lx:-22,ly:4,ta:'end'},
 {id:'fontells',name:'Ernst Fontells plats',x:735,y:405,lx:40,ly:-6,ta:'start'},
 {id:'jarntorget',name:'Järntorget',x:420,y:425,lx:-16,ly:-8,ta:'end'},
 {id:'vasa',name:'Vasaplatsen',x:540,y:445,lx:14,ly:28,ta:'start'},
 {id:'korsvagen',name:'Korsvägen',x:712,y:492,lx:18,ly:32,ta:'start'},
 {id:'chalmers',name:'Chalmers',x:612,y:535,lx:16,ly:30,ta:'start'},
 {id:'sahl',name:'Sahlgrenska',x:465,y:548,lx:-6,ly:30},
 {id:'ostra',name:'Östra sjukhuset',x:905,y:470,lx:-6,ly:30},
 {id:'molndal',name:'Mölndal',x:790,y:640,lx:18,ly:7,ta:'start'},
 {id:'frolunda',name:'Frölunda Torg',x:170,y:590,lx:0,ly:30}
];
NS.lines = [
 {c:'#ff5a4e',n:'1',p:['torslanda','eriksberg','lindholmen','brunnsparken','centralen','gamlestaden','angered']},
 {c:'#14b37d',n:'2',p:['frolunda','jarntorget','brunnsparken','fontells','ostra']},
 {c:'#2f6bff',n:'3',p:['frolunda','sahl','chalmers','korsvagen','molndal']},
 {c:'#f5a300',n:'4',p:['sahl','vasa','brunnsparken','centralen']},
 {c:'#8b4dff',n:'5',p:['skandia','eriksberg']},
 {c:'#ff4fa3',n:'6',p:['korsvagen','fontells','gamlestaden']}
];

/* ---------- Route line types on job pages ---------- */
NS.routeTypes = {
 uni:{c:'#2f6bff',n:B('Högskolelinjen','University line')},
 uni2:{c:'#00a6b8',n:B('Högskolelinjen, variant','University line, variant')},
 bas:{c:'#8b4dff',n:B('Basårslinjen','Foundation-year line')},
 yh:{c:'#14b37d',n:B('YH-linjen','Yrkeshögskola line')},
 voc:{c:'#ff8a1f',n:B('Yrkeslinjen','Vocational line')},
 folk:{c:'#a35cff',n:B('Folkhögskolelinjen','Folkhögskola line')},
 komvux:{c:'#ff5a4e',n:B('Komvuxlinjen','Komvux line')},
 abroad:{c:'#ff4fa3',n:B('Utlandslinjen','Abroad-and-back line')},
 switch:{c:'#6b7a8c',n:B('Byt spår senare','Switch-later line')}
};

/* ---------- Playable jobs: the seven everyone already knows, then nine more. Each has a day in days.js ---------- */
NS.jobs = {
 larare:{t:'Lärare',sec:'skola',art:'larare',sub:B('Lärare på gymnasiet','Teacher (upper secondary)'),r:'SAE',s:['people','ideas','moving'],gear:'glasses',fc:'sun',
  does:B('Planera och hålla lektioner, rätta, och få 30 tonåringar att lära sig något – även de som helst vill något annat.','Plan and teach lessons, mark work, and keep 30 teenagers learning, including the ones who would rather not.'),
  pay:B('Runt 34 000 kr som ny, 45 000–48 000 kr med erfarenhet','About 34,000 kr starting, 45,000–48,000 kr with experience'),
  hours:B('Runt 35 h i veckan på skolan plus planering du lägger själv. Skolloven är mest dina.','Around 35 h a week at school plus planning time you place yourself. School holidays are mostly yours.'),
  req:B('Grundläggande behörighet plus kurser som beror på vilka ämnen du vill undervisa i.','Basic eligibility plus courses that depend on the subjects you want to teach.'),
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Ämneslärarprogrammet (4,5–5,5 år)','Subject teacher programme (4.5–5.5 years)')},{y:5,l:B('Lärarlegitimation: du kan börja jobba','Teaching licence: you can start working')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Komvux: läs in kursen som saknas','Komvux: take the missing course')},{y:1,gate:'b',l:B('Söker med dina nya betyg','Apply with your new grades')},{y:6,l:B('Lärarlegitimation','Teaching licence')}]},
   {k:'switch',stops:[{y:0,gate:1,l:B('Plugga ett ämne du gillar, t.ex. historia','Study a subject you love, e.g. history')},{y:3,sc:1,l:B('KPU: 1,5 år lärarutbildning ovanpå','KPU: 1.5 years of teacher training on top')},{y:5,l:B('Lärarlegitimation','Teaching licence')}]},
   {k:'voc',stops:[{y:0,l:B('Jobba i ditt yrke efter ett yrkesprogram','Work in your trade after a vocational programme')},{y:3,sc:1,l:B('Yrkeslärarprogrammet (1,5 år, går på deltid)','Vocational teacher programme (1.5 years, can be part-time)')},{y:5,l:B('Lär ut ditt yrke','Teach your trade')}]}
  ],nb:['spec','yrkeslar','syv','fritids'],cut:{n:B('Ämneslärare (exempel)','Subject teacher (example)'),v:15.5},
  piv:{edu:B('lärarutbildningen','teacher training'),p:[
   {to:'syv',t:null,e:2,x:B('Påbyggnad till studie- och yrkesvägledare','Top-up to careers adviser')},
   {to:'spec',t:null,e:2,x:B('Lärare plus 1,5 år','Teacher plus 1.5 years')},
   {to:'hr',t:B('Utbildningsansvarig på ett företag','Training lead at a company'),e:0,x:B('Inget extra – du kan redan lära ut','Nothing extra: you can already teach')},
   {to:'utredare',t:B('Utredare på Skolverket eller kommunen','Analyst at the school agency or council'),e:0,x:B('Inget extra','Nothing extra')},
   {to:null,t:B('Läromedel och edtech','Learning materials and edtech'),e:1,x:B('En kurs i digital design hjälper','A course in digital design helps')},
   {to:null,t:B('Rektor','Head teacher'),e:2,x:B('Erfarenhet plus rektorsprogrammet','Experience plus the head teacher programme')}]}},
 socionom:{t:'Socionom',sec:'social',art:'socionom',sub:B('Socialsekreterare och mycket mer','Social worker and much more'),r:'SEC',s:['people','desk','ideas'],gear:'lanyard',fc:'sun',
  does:B('Träffa människor i tuffa lägen, ta reda på vilket stöd de behöver och fatta beslut som ändrar liv. Mycket prat, mycket skrivande.','Meet people in tough situations, work out what support they need, and make decisions that change lives. Lots of talking, lots of writing it down.'),
  pay:B('Runt 34 000 kr som ny, 42 000–46 000 kr med erfarenhet','About 34,000 kr starting, 42,000–46,000 kr with experience'),
  hours:B('Mest kontorstider. Vissa tjänster har kvällar eller jour.','Office hours mostly; some roles have evening or on-call shifts.'),
  req:B('Grundläggande behörighet plus vissa kurser, bland annat samhällskunskap. Kolla programmet på antagning.se.','Basic eligibility plus some courses, including social studies. Check the programme on antagning.se.'),
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Socionomprogrammet (3,5 år)','Social work programme (3.5 years)')},{y:3.5,l:B('Jobb i socialtjänst, skola eller vård','Jobs in social services, schools or healthcare')}]},
   {k:'switch',stops:[{y:0,l:B('Jobba som t.ex. fritidsledare eller undersköterska','Work as e.g. youth leader or assistant nurse')},{y:2,sc:1,gate:1,l:B('Socionomprogrammet, med erfarenhet i bagaget','Social work programme, with experience behind you')},{y:5.5,l:B('Socionom','Social worker')}]},
   {k:'folk',stops:[{y:0,sc:1,l:B('Folkhögskola: bli behörig i lugnare takt','Folkhögskola: get eligible at a calmer pace')},{y:2,gate:1,l:B('Socionomprogrammet','Social work programme')},{y:5.5,l:B('Socionom','Social worker')}]},
   {k:'yh',stops:[{y:0,l:B('YH: behandlingspedagog (2 år)','YH: treatment worker (2 years)')},{y:2,l:B('Jobba nära människor direkt','Work with people straight away')},{y:4,sc:1,l:B('Bygg på till socionom om du vill','Top up to social worker if you want')}],endB:{y:7.5,l:B('Socionom','Social worker')}}
  ],nb:['kurator','behandl','falt','bistand'],cut:{n:B('Socionomprogrammet (exempel)','Social work (example)'),v:17.0},
  piv:{edu:B('socionomprogrammet','the social work programme'),p:[
   {to:'kurator',t:null,e:0,x:B('Inget extra','Nothing extra')},
   {to:'falt',t:null,e:0,x:B('Inget extra','Nothing extra')},
   {to:'bistand',t:null,e:0,x:B('Inget extra','Nothing extra')},
   {to:'kriminalvard',t:B('Frivården','Probation service'),e:0,x:B('Inget extra','Nothing extra')},
   {to:'hr',t:null,e:1,x:B('En kurs i arbetsrätt','A course in employment law')},
   {to:null,t:B('Psykoterapeut','Psychotherapist'),e:2,x:B('Steg 1 och sen psykoterapeututbildning','Basic therapy training, then psychotherapy training')}]}},
 lakare:{t:'Läkare',sec:'vard',art:'lakare',sub:B('Doktor','Doctor'),r:'ISR',s:['people','ideas','moving'],gear:'stetho',fc:'sun',
  does:B('Undersöka patienter, lista ut vad som är fel, bestämma behandling och förklara så att folk fattar. Sen dokumentera allt.','Examine patients, work out what is wrong, decide on treatment, and explain it so people understand. Then document everything.'),
  pay:B('Runt 40 000 kr som ny, runt 55 000 kr under ST, 75 000–90 000 kr som specialist','About 40,000 kr starting, about 55,000 kr in specialist training, 75,000–90,000 kr as a specialist'),
  hours:B('Dagtid plus jour: nätter, helger och helgdagar enligt schema.','Day work plus on-call: nights, weekends and holidays on a rota.'),
  req:B('Grundläggande behörighet plus Biologi 2, Fysik 2, Kemi 2 och Matematik 4.','Basic eligibility plus Biologi 2, Fysik 2, Kemi 2 and Matematik 4.'),
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Läkarprogrammet (6 år, t.ex. Sahlgrenska akademin)','Medical programme (6 years, e.g. Sahlgrenska Academy)')},{y:6,l:B('Legitimation. Sen ca 5 år till specialist','Licence. Then about 5 years to specialist')}]},
   {k:'bas',stops:[{y:0,sc:1,l:B('Saknar Fysik 2 eller Kemi 2? Komvux eller basår','Missing Fysik 2 or Kemi 2? Komvux or a foundation year')},{y:1,gate:1,l:B('Läkarprogrammet','Medical programme')},{y:7,l:B('Legitimerad läkare','Licensed doctor')}]},
   {k:'abroad',stops:[{y:0,l:B('Plugga medicin utomlands, t.ex. i Polen','Study medicine abroad, e.g. in Poland')},{y:6,sc:1,l:B('Få legitimationen godkänd i Sverige','Get your licence recognised in Sweden')},{y:7,l:B('Jobba som läkare här','Work as a doctor here')}]},
   {k:'switch',stops:[{y:0,gate:1,l:B('Sjuksköterskeprogrammet (3 år)','Nursing programme (3 years)')},{y:3,l:B('Jobba som sjuksköterska','Work as a nurse')},{y:5,sc:1,gate:1,l:B('Läkarprogrammet, med vårderfarenhet','Medical programme, with care experience')}],endB:{y:11,l:B('Legitimerad läkare','Licensed doctor')}}
  ],nb:['bma','rontgen','audionom','ambulans','medtek'],cut:{n:B('Läkarprogrammet (exempel)','Medicine (example)'),v:22.2},
  piv:{edu:B('läkarprogrammet','the medical programme'),p:[
   {to:null,t:B('Forskare','Researcher'),e:2,x:B('Doktorsexamen, ofta parallellt','A PhD, often alongside work')},
   {to:null,t:B('Läkare på AstraZeneca','Doctor at AstraZeneca'),e:0,x:B('Inget extra – de anställer läkare','Nothing extra: they hire doctors')},
   {to:null,t:B('Rättsläkare','Forensic doctor'),e:2,x:B('Specialistutbildning','Specialist training')},
   {to:null,t:B('Skolläkare','School doctor'),e:0,x:B('Inget extra','Nothing extra')},
   {to:null,t:B('Läkare i katastrofområden','Doctor in disaster zones'),e:1,x:B('Några års erfarenhet först','A few years of experience first')},
   {to:'medtek',t:B('Medicinteknik och e-hälsa','Medical tech and e-health'),e:1,x:B('En kurs i programmering','A programming course')}]}},
 ingenjor:{t:'Ingenjör',sec:'teknik',art:'ingenjor',sub:B('Civil- eller högskoleingenjör','Engineer (civil- or högskoleingenjör)'),r:'IRC',s:['things','ideas','desk'],gear:'hardhat',fc:'sun',
  does:B('Konstruera, testa och förbättra saker – från bilmjukvara till kullager och elnät. Mest problemlösning i team, ibland ute i fabriken.','Design, test and improve things, from car software to bearings to power grids. Mostly problem-solving in a team, some time on the factory floor.'),
  pay:B('Runt 38 000 kr som ny, 55 000–65 000 kr med erfarenhet','About 38,000 kr starting, 55,000–65,000 kr with experience'),
  hours:B('Kontorstider, ofta flexibelt och delvis hemifrån. Mer att göra innan lanseringar.','Office hours, often flexible and partly remote. Crunch before launches.'),
  req:B('Civilingenjör: grundläggande behörighet plus Fysik 2, Kemi 1 och Matematik 4.','Civilingenjör: basic eligibility plus Fysik 2, Kemi 1 and Matematik 4.'),
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Civilingenjör (5 år, t.ex. Chalmers)','Master of engineering (5 years, e.g. Chalmers)')},{y:5,l:B('Jobb på Volvo, SKF, Ericsson eller konsultbolag','Jobs at Volvo, SKF, Ericsson or consultancies')}]},
   {k:'uni2',stops:[{y:0,gate:1,l:B('Högskoleingenjör (3 år)','Bachelor of engineering (3 years)')},{y:3,l:B('Ingenjör. Kan bygga på med master senare','Engineer. Can add a master later')}]},
   {k:'bas',stops:[{y:0,sc:1,l:B('Tekniskt basår: fixar matte och fysik (1 år)','Technical foundation year: fixes maths and physics (1 year)')},{y:1,gate:'b',l:B('Valfritt ingenjörsprogram','Any engineering programme')},{y:4,l:B('Ingenjör','Engineer')}]},
   {k:'yh',stops:[{y:0,l:B('YH: automation eller konstruktion (2 år)','YH: automation or design (2 years)')},{y:2,l:B('Tekniker på t.ex. Volvo Cars','Technician at e.g. Volvo Cars')},{y:5,sc:1,l:B('Plugga vidare till ingenjör om du vill','Study on to engineer if you want')}],endB:{y:8,l:B('Ingenjör','Engineer')}}
  ],nb:['automation','kvalitet','drift','cad','sjoing'],cut:{n:B('Civilingenjör (exempel)','Engineering (example)'),v:19.5},
  branchNote:B('Dagen nedan är en maskiningenjör i produktionen. Byggingenjör och kemiingenjör har egna dagar.','The day below is a mechanical engineer in production. Civil and chemical engineers have their own days.'),
  piv:{edu:B('ingenjörsutbildningen','engineering'),p:[
   {to:'projled',t:null,e:0,x:B('Inget extra – ingenjörer blir ofta projektledare','Nothing extra: engineers often become project managers')},
   {to:'datasci',t:null,e:1,x:B('Kurser i statistik och maskininlärning','Courses in statistics and machine learning')},
   {to:'inkop',t:B('Teknisk inköpare','Technical buyer'),e:0,x:B('Inget extra','Nothing extra')},
   {to:'larare',t:B('Lärare i matte och teknik','Maths and technology teacher'),e:2,x:B('KPU, 1,5 år','KPU, 1.5 years')},
   {to:null,t:B('Patentingenjör','Patent engineer'),e:1,x:B('Utbildning på jobbet','Training on the job')},
   {to:'trafik',t:null,e:0,x:B('Inget extra','Nothing extra')}]}},
 polis:{t:'Polis',sec:'trygg',art:'polis',sub:B('Polis i yttre tjänst','Police officer'),r:'SRE',s:['people','moving','outdoor'],gear:'cap',fc:'sun',
  does:B('Åka på larm, lugna ner lägen, utreda brott och skriva rapporter. Mycket mer prat och pappersjobb än på film.','Respond to calls, calm situations down, investigate crimes and write reports. Much more talking and paperwork than in films.'),
  pay:B('Runt 31 000 kr som ny, 38 000–42 000 kr med erfarenhet, plus OB för kvällar och nätter','About 31,000 kr starting, 38,000–42,000 kr with experience, plus shift supplements'),
  hours:B('Skift, även nätter, helger och helgdagar.','Shifts, including nights, weekends and holidays.'),
  req:B('Grundläggande behörighet plus vissa kurser, körkort B, simkunnighet och godkända fys- och lämplighetstester. Kolla polisen.se.','Basic eligibility plus some courses, a B driving licence, swimming ability and passed fitness and suitability tests. Check polisen.se.'),
  routes:[
   {k:'uni',stops:[{y:0,gate:'pol',l:B('Polisutbildningen (2,5 år, sista halvåret betald aspirantpraktik)','Police education (2.5 years, the last half-year a paid trainee period)')},{y:2.5,l:B('Polis, placerad i en region','Police officer, placed in a region')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Komvux: fyll luckorna och ta körkort','Komvux: fill the gaps and get a driving licence')},{y:1,gate:'pol',l:B('Polisutbildningen','Police education')},{y:3.5,l:B('Polis','Police officer')}]},
   {k:'switch',stops:[{y:0,l:B('Jobba några år med vad som helst','Work a few years at anything')},{y:3,sc:1,gate:'pol',l:B('Sök i 20- eller 30-årsåldern: livserfarenhet räknas','Apply in your 20s or 30s: life experience counts')},{y:5.5,l:B('Polis','Police officer')}]},
   {k:'voc',stops:[{y:0,l:B('Väktare eller ordningsvakt (kortare kurser)','Security guard or crowd control (short courses)')},{y:1,l:B('Testa om du gillar jobbet','See if you like the work')},{y:2,sc:1,gate:'pol',l:B('Polisutbildningen','Police education')}],endB:{y:4.5,l:B('Polis','Police officer')}}
  ],nb:['kriminaltek','tull','kriminalvard','itforens'],cut:null,
  piv:{edu:B('polisutbildningen','police education'),p:[
   {to:'kriminaltek',t:null,e:2,x:B('Specialistutbildning inom polisen','Specialist training within the police')},
   {to:'utredare',t:B('Brottsutredare','Criminal investigator'),e:1,x:B('Intern vidareutbildning','Internal further training')},
   {to:null,t:B('Gränspolis','Border police'),e:1,x:B('Intern vidareutbildning','Internal further training')},
   {to:null,t:B('Säkerhetschef på ett företag','Head of security at a company'),e:0,x:B('Inget extra – erfarenheten räcker','Nothing extra: the experience is enough')},
   {to:'tull',t:null,e:1,x:B('Tullverkets egen utbildning','Customs\' own training')},
   {to:null,t:B('Förhandlare','Negotiator'),e:2,x:B('Specialistutbildning och många års erfarenhet','Specialist training and many years of experience')}]}},
 ekonom:{t:'Ekonom',sec:'pengar',art:'ekonom',sub:B('Ekonom eller controller','Economist / business professional'),r:'CEI',s:['data','desk','people'],gear:'tie',fc:'cloud',
  does:B('Hålla koll på pengarna i ett företag eller en myndighet: budgetar, prognoser, rapporter och mötena där besluten fattas.','Follow the money in a company or agency: budgets, forecasts, reports and the meetings where decisions get made.'),
  pay:B('Runt 35 000 kr som ny, 50 000–60 000 kr med erfarenhet','About 35,000 kr starting, 50,000–60,000 kr with experience'),
  hours:B('Kontorstider, intensiva veckor vid månadsskifte och bokslut.','Office hours, busy weeks at month-end and year-end.'),
  req:B('Grundläggande behörighet plus oftast Matematik 3 och samhällskunskap. Kolla programmet på antagning.se.','Basic eligibility plus usually Matematik 3 and social studies. Check the programme on antagning.se.'),
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Ekonomprogrammet / civilekonom (3–4 år)','Business programme / civilekonom (3–4 years)')},{y:4,l:B('Bank, revisionsbyrå, industri eller myndighet','Bank, audit firm, industry or government')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Komvux: läs Matematik 3','Komvux: take Matematik 3')},{y:1,gate:'b',l:B('Ekonomprogrammet','Business programme')},{y:5,l:B('Ekonom','Ekonom')}]},
   {k:'yh',stops:[{y:0,l:B('YH: redovisningsekonom (2 år)','YH: accounting (2 years)')},{y:2,l:B('Jobba med bokföring och bokslut','Work with bookkeeping and year-end accounts')},{y:5,sc:1,l:B('Väx in i controllerroller','Grow into controller roles')}]},
   {k:'switch',stops:[{y:0,l:B('Starta eget eller jobba i butik','Start a small business or work in retail')},{y:2,sc:1,gate:1,l:B('Plugga ekonomi med koll på verkligheten','Study business knowing how it really works')},{y:5,l:B('Ekonom','Ekonom')}]}
  ],nb:['revisor','controller','inkop','lon'],cut:{n:B('Civilekonom (exempel)','Business (example)'),v:20.5},
  piv:{edu:B('ekonomprogrammet','the business programme'),p:[
   {to:'revisor',t:null,e:1,x:B('Några år på revisionsbyrå plus prov','A few years at an audit firm plus an exam')},
   {to:'controller',t:null,e:0,x:B('Inget extra','Nothing extra')},
   {to:'inkop',t:null,e:0,x:B('Inget extra','Nothing extra')},
   {to:'lon',t:null,e:0,x:B('Inget extra','Nothing extra')},
   {to:'handlagg',t:B('Skattehandläggare','Tax case officer'),e:0,x:B('Inget extra','Nothing extra')},
   {to:'projled',t:null,e:1,x:B('Erfarenhet från projekt','Project experience')}]}},
 beteende:{t:'Beteendevetare',sec:'forsk',art:'beteende',sub:B('Expert på hur människor funkar','Behavioural scientist'),r:'ISA',s:['people','ideas','desk'],gear:'notebook',fc:'cloud',
  does:B('Ta reda på varför folk gör som de gör och använda det: intervjuer, enkäter, analys – och bättre tjänster och arbetsplatser.','Study why people do what they do, then use it: interviews, surveys, analysis, and better services and workplaces.'),
  pay:B('Runt 33 000 kr som ny, 42 000–48 000 kr med erfarenhet','About 33,000 kr starting, 42,000–48,000 kr with experience'),
  hours:B('Kontorstider, ofta flexibelt. Projekt med deadlines.','Office hours, often flexible. Projects with deadlines.'),
  req:B('Grundläggande behörighet plus oftast samhällskunskap. Kolla programmet på antagning.se.','Basic eligibility plus usually social studies. Check the programme on antagning.se.'),
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Beteendevetenskapligt program (3 år)','Behavioural science programme (3 years)')},{y:3,l:B('Kommun, region, myndighet eller techbolag','Municipality, region, agency or tech company')}]},
   {k:'uni2',stops:[{y:0,gate:1,l:B('Beteende- eller kognitionsvetenskap (3 år)','Behavioural or cognitive science (3 years)')},{y:3,l:B('Master i t.ex. UX eller folkhälsa (2 år)','Master in e.g. UX or public health (2 years)')},{y:5,l:B('Specialistroller','Specialist roles')}]},
   {k:'folk',stops:[{y:0,sc:1,l:B('Folkhögskola: behörighet och självförtroende','Folkhögskola: eligibility and confidence')},{y:2,gate:1,l:B('Beteendevetenskapligt program','Behavioural science programme')},{y:5,l:B('Beteendevetare','Behavioural scientist')}]},
   {k:'switch',stops:[{y:0,l:B('Jobba i vården, i butik eller med unga','Work in care, retail or with young people')},{y:2,l:B('Lägg märke till hur folk funkar','Notice how people work')},{y:3,sc:1,gate:1,l:B('Plugga det','Study it')}],endB:{y:6,l:B('Beteendevetare','Behavioural scientist')}}
  ],nb:['ux','utredare','folkh','psykolog'],cut:{n:B('Beteendevetare (exempel)','Behavioural science (example)'),v:16.5},
  piv:{edu:B('beteendevetarprogrammet','behavioural science'),p:[
   {to:'ux',t:null,e:1,x:B('En kurs i UX eller interaktionsdesign','A course in UX or interaction design')},
   {to:'hr',t:null,e:0,x:B('Inget extra – många beteendevetare jobbar med HR','Nothing extra: many behavioural scientists work in HR')},
   {to:'utredare',t:null,e:0,x:B('Inget extra','Nothing extra')},
   {to:'folkh',t:null,e:1,x:B('Master i folkhälsa hjälper','A master in public health helps')},
   {to:'syv',t:null,e:2,x:B('Påbyggnad till studie- och yrkesvägledare','Top-up to careers adviser')},
   {to:'psykolog',t:null,e:2,x:B('Psykologprogrammet, 5 år','The psychology programme, 5 years')}]}},

 /* nine more playable jobs */
 jurist:{t:'Jurist',sec:'trygg',art:'jurist',sub:B('Tingsnotarie, advokat, bolagsjurist…','Court clerk, lawyer, in-house counsel…'),r:'EIC',s:['people','desk','ideas'],gear:'gavel',fc:'cloud',
  does:B('Läsa, tolka och använda lagen – i rätten, på en byrå eller på en myndighet. Mycket text och mycket argumenterande, och ibland ett fall som avgör någons framtid.','Read, interpret and use the law: in court, at a firm or at an agency. Lots of text, lots of arguing, and sometimes a case that decides someone\'s future.'),
  pay:B('Runt 30 000 kr som tingsnotarie, 36 000–42 000 kr som ny jurist, 55 000–80 000 kr med erfarenhet. Advokater på stora byråer tjänar mer.','About 30,000 kr as a court clerk, 36,000–42,000 kr as a new lawyer, 55,000–80,000 kr with experience. Lawyers at big firms earn more.'),
  hours:B('Kontorstider på myndigheter. På advokatbyråer ofta långa dagar inför en förhandling.','Office hours at agencies. At law firms, often long days before a hearing.'),
  req:B('Grundläggande behörighet plus samhällskunskap. Juristprogrammet har höga antagningspoäng – men högskoleprovet är en lika bra dörr.','Basic eligibility plus social studies. The law programme has high admission scores, but the aptitude test is just as good a door.'),
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Juristprogrammet (4,5 år, t.ex. Göteborgs universitet)','Law programme (4.5 years, e.g. University of Gothenburg)')},{y:4.5,l:B('Jurist. Många gör sen 2 år som tingsnotarie','Lawyer. Many then spend 2 years as a court clerk')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Komvux: höj ett betyg eller läs in en kurs','Komvux: raise a grade or take a missing course')},{y:1,gate:'b',l:B('Juristprogrammet','Law programme')},{y:5.5,l:B('Jurist','Lawyer')}]},
   {k:'yh',stops:[{y:0,l:B('YH: juridisk assistent (ca 2 år)','YH: legal assistant (about 2 years)')},{y:2,l:B('Jobba på advokatbyrå eller myndighet','Work at a law firm or agency')},{y:4,sc:1,gate:1,l:B('Juristprogrammet, med erfarenhet i bagaget','Law programme, with experience behind you')},{y:8.5,l:B('Jurist','Lawyer')}]},
   {k:'switch',stops:[{y:0,gate:1,l:B('Plugga något annat, t.ex. statsvetenskap (3 år)','Study something else, e.g. political science (3 years)')},{y:3,sc:1,gate:1,l:B('Byt till juristprogrammet – en del poäng kan räknas','Switch to law: some credits may count')},{y:7,l:B('Jurist','Lawyer')}]}
  ],nb:['tolk','utredare','handlagg','hr'],cut:{n:B('Juristprogrammet (exempel)','Law (example)'),v:20.8},
  piv:{edu:B('juristprogrammet','the law programme'),p:[
   {to:null,t:B('Åklagare','Prosecutor'),e:2,x:B('Notarietid plus åklagarutbildning','Court clerkship plus prosecutor training')},
   {to:null,t:B('Domare','Judge'),e:2,x:B('Notarie, sen domarbanan','Court clerk, then the judicial track')},
   {to:null,t:B('Bolagsjurist','In-house counsel'),e:0,x:B('Inget extra','Nothing extra')},
   {to:'hr',t:B('HR med arbetsrätt','HR with employment law'),e:0,x:B('Inget extra – du kan arbetsrätten','Nothing extra: you know employment law')},
   {to:'handlagg',t:B('Handläggare eller beslutsfattare på myndighet','Case officer or decision-maker at an agency'),e:0,x:B('Inget extra','Nothing extra')},
   {to:'inkop',t:B('Upphandlingsjurist','Procurement lawyer'),e:1,x:B('En kurs i upphandlingsrätt','A course in procurement law')}]}},

 barnskot:{t:'Barnskötare',sec:'skola',art:'barnskot',sub:B('På förskolan','At preschool'),r:'SRA',s:['people','moving','outdoor'],gear:'crayon',fc:'sun',
  does:B('Ta hand om barn mellan 1 och 5 år: leka, trösta, byta blöjor, gå till skogen och märka när någon behöver lite extra. Ingen dag är den andra lik.','Look after 1 to 5-year-olds: play, comfort, change nappies, go to the woods and notice when someone needs a bit extra. No two days are the same.'),
  pay:B('Runt 27 000 kr som ny, 30 000–32 000 kr med erfarenhet','About 27,000 kr starting, 30,000–32,000 kr with experience'),
  hours:B('Dagtid enligt schema, någonstans mellan 06:30 och 17:30. Inget jobb med hem.','Day shifts on a rota, somewhere between 06:30 and 17:30. No work to take home.'),
  req:B('Barn- och fritidsprogrammet räcker. Annars en barnskötarutbildning på komvux eller folkhögskola.','The child and recreation programme is enough. Otherwise a childcare course at komvux or folkhögskola.'),
  nocalc:1,
  routes:[
   {k:'voc',stops:[{y:0,ty:'work',l:B('Barn- och fritidsprogrammet: sök jobb direkt','Child and recreation programme: apply for jobs straight away')},{y:0.5,l:B('Barnskötare','Childcare worker')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Komvux: barnskötarutbildning (ca 1 år)','Komvux: childcare course (about 1 year)')},{y:1,l:B('Barnskötare','Childcare worker')}]},
   {k:'folk',stops:[{y:0,sc:1,l:B('Folkhögskola: barnskötare (1 år)','Folkhögskola: childcare (1 year)')},{y:1,l:B('Barnskötare','Childcare worker')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba med något annat, t.ex. i butik','Work at something else, e.g. retail')},{y:2,sc:1,l:B('Komvux på kvällar eller distans','Komvux in the evenings or online')},{y:3,l:B('Barnskötare','Childcare worker')}]}
  ],nb:['fritids','spec','larare','behandl'],cut:null,
  piv:{edu:B('barnskötarutbildningen','childcare training'),p:[
   {to:null,t:B('Förskollärare','Preschool teacher'),e:2,x:B('Förskollärarprogrammet, går att läsa på deltid','The preschool teacher programme, can be done part-time')},
   {to:null,t:B('Elevassistent','Teaching assistant'),e:0,x:B('Inget extra','Nothing extra')},
   {to:'fritids',t:null,e:2,x:B('Högskola, 3 år','University, 3 years')},
   {to:'behandl',t:null,e:1,x:B('YH, ca 2 år','YH, about 2 years')},
   {to:null,t:B('Undersköterska','Assistant nurse'),e:1,x:B('Komvux, ca 1,5 år','Komvux, about 1.5 years')},
   {to:null,t:B('Dagbarnvårdare eller eget','Childminder or your own business'),e:0,x:B('Inget extra','Nothing extra')}]}},

 systemvet:{t:'Systemvetare',sec:'teknik',art:'systemvet',sub:B('Bron mellan folk och IT','The bridge between people and IT'),r:'ICE',s:['data','desk','people'],gear:'headset',fc:'sun',
  does:B('Ta reda på vad en verksamhet behöver och se till att IT-systemen faktiskt gör det. Krav, tester, workshops – och lite kod.','Work out what an organisation needs and make sure the IT systems actually do it. Requirements, testing, workshops, and a bit of code.'),
  pay:B('Runt 36 000 kr som ny, 50 000–60 000 kr med erfarenhet','About 36,000 kr starting, 50,000–60,000 kr with experience'),
  hours:B('Kontorstider, ofta flexibelt och delvis hemifrån.','Office hours, often flexible and partly remote.'),
  req:B('Grundläggande behörighet plus Matematik 2 eller 3, beroende på program.','Basic eligibility plus Matematik 2 or 3, depending on the programme.'),
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Systemvetenskapliga programmet (3 år)','Information systems programme (3 years)')},{y:3,l:B('Systemvetare på IT-avdelning eller konsultbolag','Information systems specialist at an IT department or consultancy')}]},
   {k:'yh',stops:[{y:0,l:B('YH: systemutvecklare eller IT-projektledare (2 år)','YH: systems developer or IT project lead (2 years)')},{y:2,l:B('Jobba i IT-team','Work in an IT team')},{y:4,sc:1,l:B('Väx in i systemvetarrollen','Grow into the systems role')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Komvux: läs Matematik 3','Komvux: take Matematik 3')},{y:1,gate:'b',l:B('Systemvetenskapliga programmet','Information systems programme')},{y:4,l:B('Systemvetare','Information systems specialist')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba i IT-support eller kundtjänst','Work in IT support or customer service')},{y:2,sc:1,gate:1,l:B('Plugga med koll på hur folk faktiskt använder IT','Study knowing how people really use IT')},{y:5,l:B('Systemvetare','Information systems specialist')}]}
  ],nb:['ux','datasci','itforens','ingenjor'],cut:{n:B('Systemvetenskap (exempel)','Information systems (example)'),v:16.0},
  piv:{edu:B('systemvetenskap','information systems'),p:[
   {to:'projled',t:B('IT-projektledare','IT project manager'),e:1,x:B('Några års erfarenhet','A few years of experience')},
   {to:'ux',t:null,e:1,x:B('En kurs i UX räcker ofta','A UX course is often enough')},
   {to:null,t:B('Affärsanalytiker','Business analyst'),e:0,x:B('Inget extra','Nothing extra')},
   {to:'itforens',t:B('IT-säkerhet','IT security'),e:1,x:B('Certifikat eller kurser','Certificates or courses')},
   {to:null,t:B('Testare','Software tester'),e:0,x:B('Inget extra','Nothing extra')},
   {to:null,t:B('Produktägare','Product owner'),e:1,x:B('Erfarenhet från team','Team experience')}]}},

 hr:{t:'HR-specialist',sec:'social',art:'hr',sub:B('Rätt folk – och att de trivs','The right people, and keeping them happy'),r:'SEC',s:['people','desk'],gear:'lanyard',fc:'cloud',
  does:B('Rekrytera, utveckla och stötta medarbetare – och ta de svåra samtalen när det skaver. Arbetsrätt, löner, arbetsmiljö och massor av prat.','Recruit, develop and support staff, and have the hard conversations when things rub. Employment law, pay, the work environment and lots of talking.'),
  pay:B('Runt 34 000 kr som ny, 45 000–55 000 kr med erfarenhet','About 34,000 kr starting, 45,000–55,000 kr with experience'),
  hours:B('Kontorstider. Intensivt vid omorganisationer och lönerevision.','Office hours. Intense during reorganisations and pay reviews.'),
  req:B('Grundläggande behörighet plus samhällskunskap. Kolla programmet på antagning.se.','Basic eligibility plus social studies. Check the programme on antagning.se.'),
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Personalvetarprogrammet (3,5 år)','Human resources programme (3.5 years)')},{y:3.5,l:B('HR-specialist eller rekryterare','HR specialist or recruiter')}]},
   {k:'uni2',stops:[{y:0,gate:1,l:B('Beteendevetare, jurist eller ekonom','Behavioural science, law or business')},{y:3,ty:'work',l:B('Jobba nära HR','Work close to HR')},{y:4,l:B('HR-specialist','HR specialist')}]},
   {k:'yh',stops:[{y:0,l:B('YH: HR-assistent eller lönespecialist (1,5 år)','YH: HR assistant or payroll specialist (1.5 years)')},{y:1.5,l:B('HR-assistent','HR assistant')},{y:4,sc:1,l:B('Väx in i HR-specialistrollen','Grow into the HR specialist role')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba i butik och bli skiftledare','Work in a shop and become shift lead')},{y:3,sc:1,l:B('Kurser i arbetsrätt och ledarskap','Courses in employment law and leadership')},{y:5,l:B('HR-specialist','HR specialist')}]}
  ],nb:['lon','beteende','psykolog','utredare'],cut:{n:B('Personalvetare (exempel)','Human resources (example)'),v:17.5},
  piv:{edu:B('personalvetarprogrammet','the HR programme'),p:[
   {to:null,t:B('Rekryterare','Recruiter'),e:0,x:B('Inget extra','Nothing extra')},
   {to:'lon',t:null,e:0,x:B('Inget extra','Nothing extra')},
   {to:null,t:B('Arbetsmiljöspecialist','Work environment specialist'),e:1,x:B('En kurs i arbetsmiljö','A course in work environment')},
   {to:'syv',t:null,e:2,x:B('Påbyggnad till studie- och yrkesvägledare','Top-up to careers adviser')},
   {to:null,t:B('Ombudsman på ett fackförbund','Union official'),e:0,x:B('Inget extra','Nothing extra')},
   {to:'utredare',t:null,e:0,x:B('Inget extra','Nothing extra')}]}},

 handlagg:{t:'Handläggare',sec:'social',art:'handlagg',sub:B('I offentlig förvaltning','In public administration'),r:'CSI',s:['desk','people','data'],gear:'stamp',fc:'sun',
  does:B('Utreda ärenden och fatta beslut enligt lagen: föräldrapenning, bostadsbidrag, uppehållstillstånd, bygglov. Rättvist, noggrant – och skrivet så att folk förstår.','Investigate cases and make decisions by law: parental benefit, housing allowance, residence permits, building permits. Fair, careful, and written so people understand.'),
  pay:B('Runt 32 000 kr som ny, 38 000–45 000 kr med erfarenhet','About 32,000 kr starting, 38,000–45,000 kr with experience'),
  hours:B('Kontorstider med flextid, ofta delvis hemifrån.','Office hours with flexitime, often partly from home.'),
  req:B('Ofta en högskoleexamen (samhällsvetenskap, juridik, ekonomi). Vissa myndigheter anställer direkt efter gymnasiet och utbildar själva.','Often a degree (social science, law, business). Some agencies hire straight after upper secondary and train you themselves.'),
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Samhällsvetenskap, offentlig förvaltning eller juridik (3 år)','Social science, public administration or law (3 years)')},{y:3,l:B('Handläggare på en myndighet','Case officer at an agency')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Kundtjänst på en myndighet – direkt efter studenten','Customer service at an agency, straight after school')},{y:2,sc:1,l:B('Internutbildning på jobbet','Training on the job')},{y:3,l:B('Handläggare','Case officer')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Komvux: fyll på det som saknas','Komvux: top up what is missing')},{y:1,gate:'b',l:B('Samhällsvetenskapligt program','Social science programme')},{y:4,l:B('Handläggare','Case officer')}]},
   {k:'yh',stops:[{y:0,l:B('YH: t.ex. ekonomi eller administration (2 år)','YH: e.g. accounting or administration (2 years)')},{y:2,l:B('Handläggare, t.ex. på Skatteverket','Case officer, e.g. at the tax agency')}]}
  ],nb:['bistand','utredare','socionom','jurist'],cut:{n:B('Samhällsvetare (exempel)','Social science (example)'),v:15.0},
  piv:{edu:B('en samhällsvetenskaplig examen','a social science degree'),p:[
   {to:'utredare',t:null,e:0,x:B('Inget extra','Nothing extra')},
   {to:'bistand',t:null,e:2,x:B('Kräver oftast socionom','Usually needs a social work degree')},
   {to:null,t:B('Arbetsförmedlare','Employment officer'),e:0,x:B('Inget extra','Nothing extra')},
   {to:null,t:B('Politisk sekreterare','Political adviser'),e:0,x:B('Inget extra – engagemang räknas','Nothing extra: involvement counts')},
   {to:'hr',t:null,e:1,x:B('En kurs i arbetsrätt','A course in employment law')},
   {to:'jurist',t:null,e:2,x:B('Juristprogrammet','The law programme')}]}},

 sjoing:{t:'Sjöingenjör',sec:'hav',art:'sjoing',sub:B('Maskinrummet på ett fartyg','Marine engineer'),r:'RIC',s:['things','moving'],gear:'earmuffs',fc:'sun',gem:1,
  does:B('Sköt maskinrummet på ett fartyg: motorer, el, pumpar och larm. Två veckor ombord, två veckor ledigt.','Run the engine room of a ship: engines, power, pumps and alarms. Two weeks on board, two weeks off.'),
  pay:B('Runt 40 000 kr som ny, 55 000–70 000 kr som maskinchef','About 40,000 kr starting, 55,000–70,000 kr as chief engineer'),
  hours:B('Skift ombord, ofta två veckor på och två veckor helt ledigt.','Shifts on board, often two weeks on and two weeks fully off.'),
  req:B('Grundläggande behörighet plus Matematik 3 och Fysik 1. Sjötid ingår i utbildningen.','Basic eligibility plus Matematik 3 and Fysik 1. Sea time is part of the training.'),
  routes:[
   {k:'uni',stops:[{y:0,gate:1,l:B('Sjöingenjörsprogrammet, Chalmers (3 år inkl. sjötid)','Marine engineering, Chalmers (3 years incl. sea time)')},{y:3,l:B('Fartygsingenjör, sen maskinchef','Ship engineer, later chief engineer')}]},
   {k:'voc',stops:[{y:0,ty:'work',l:B('Sjöfartsprogrammet: jobba som motorman','Maritime programme: work as a motorman')},{y:2,sc:1,l:B('YH eller Chalmers med sjövana','YH or Chalmers with sea experience')},{y:5,l:B('Sjöingenjör','Marine engineer')}]},
   {k:'bas',stops:[{y:0,sc:1,l:B('Saknar Matte 3 eller Fysik? Basår eller komvux','Missing Maths 3 or Physics? Foundation year or komvux')},{y:1,gate:'b',l:B('Sjöingenjörsprogrammet','Marine engineering')},{y:4,l:B('Sjöingenjör','Marine engineer')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba som mekaniker på land','Work as a mechanic on land')},{y:3,sc:1,gate:1,l:B('Sjöingenjörsprogrammet – med verkstadsvana','Marine engineering, with workshop experience')},{y:6,l:B('Sjöingenjör','Marine engineer')}]}
  ],nb:['vind','lots','drift','ingenjor'],cut:{n:B('Sjöingenjör (exempel)','Marine engineering (example)'),v:13.5},
  piv:{edu:B('sjöingenjörsprogrammet','marine engineering'),p:[
   {to:'drift',t:B('Drifttekniker på land','Operations engineer on land'),e:0,x:B('Inget extra','Nothing extra')},
   {to:'vind',t:null,e:1,x:B('Kort certifiering för höjdarbete','Short certificate for working at height')},
   {to:null,t:B('Fartygsinspektör','Ship inspector'),e:1,x:B('Några år till sjöss först','A few years at sea first')},
   {to:null,t:B('Driftchef på ett kraftverk','Plant manager at a power station'),e:0,x:B('Inget extra','Nothing extra')},
   {to:'ingenjor',t:B('Energiingenjör','Energy engineer'),e:2,x:B('Påbyggnad till energiingenjör','Top-up to energy engineer')},
   {to:null,t:B('Varvsingenjör','Shipyard engineer'),e:0,x:B('Inget extra','Nothing extra')}]}},

 elektriker:{t:'Elektriker',sec:'teknik',art:'elektriker',sub:B('Ström överallt','Electrician'),r:'RCI',s:['things','moving'],gear:'hardhat',fc:'sun',gem:1,
  does:B('Dra el i nya hus, laddstolpar, sjukhus och fabriker. Läsa ritningar, felsöka och se till att inget börjar brinna. Eget bolag om du vill.','Wire new homes, EV chargers, hospitals and factories. Read drawings, find faults and make sure nothing catches fire. Your own company if you want.'),
  pay:B('Runt 30 000 kr som lärling-klar, 38 000–45 000 kr med erfarenhet (ofta ackord)','About 30,000 kr once qualified, 38,000–45,000 kr with experience (often piece rates)'),
  hours:B('Dagtid med tidiga morgnar. Ibland jour.','Daytime with early starts. Sometimes on-call.'),
  req:B('El- och energiprogrammet, sen ca 2 år som lärling till yrkesbevis. Sen auktorisation om du vill ha eget.','The electrical programme, then about 2 years as an apprentice to your trade certificate. Then authorisation if you want your own firm.'),
  nocalc:1,
  routes:[
   {k:'voc',stops:[{y:0,ty:'work',l:B('El- och energiprogrammet: lärling på elfirma','Electrical programme: apprentice at an electrical firm')},{y:2,l:B('Elektriker med yrkesbevis','Electrician with a trade certificate')}]},
   {k:'komvux',stops:[{y:0,sc:1,l:B('Yrkesvux: el (ca 1–1,5 år)','Adult vocational education: electrical (about 1–1.5 years)')},{y:1.5,ty:'work',l:B('Lärling på elfirma','Apprentice at an electrical firm')},{y:3.5,l:B('Elektriker','Electrician')}]},
   {k:'yh',stops:[{y:0,l:B('YH: elinstallation eller elkraft (ca 2 år)','YH: electrical installation or power (about 2 years)')},{y:2,l:B('Elektriker eller elkonstruktör','Electrician or electrical designer')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba som montör eller på lager','Work as an assembler or in a warehouse')},{y:2,sc:1,l:B('Yrkesvux: el','Adult vocational education: electrical')},{y:3,ty:'work',l:B('Lärling','Apprentice')},{y:5,l:B('Elektriker','Electrician')}]}
  ],nb:['automation','drift','vind','ingenjor'],cut:null,
  piv:{edu:B('elutbildningen','electrical training'),p:[
   {to:null,t:B('Larm- och säkerhetstekniker','Alarm and security technician'),e:1,x:B('Kort kurs','A short course')},
   {to:null,t:B('Elkonstruktör','Electrical designer'),e:2,x:B('YH, ca 2 år','YH, about 2 years')},
   {to:null,t:B('Solcellsinstallatör','Solar panel installer'),e:1,x:B('Kort kurs','A short course')},
   {to:'vind',t:null,e:1,x:B('Certifiering för höjdarbete','Certificate for working at height')},
   {to:'yrkeslar',t:null,e:2,x:B('Yrkeslärarprogrammet, 1,5 år','Vocational teacher programme, 1.5 years')},
   {to:null,t:B('Eget elföretag','Your own electrical firm'),e:1,x:B('Auktorisation','Authorisation')}]}},

 projled:{t:'Projektledare',sec:'pengar',art:'projled',sub:B('Får saker att hända – i tid','Makes things happen, on time'),r:'ECS',s:['people','desk','ideas'],gear:'clipboard',fc:'cloud',
  does:B('Hålla ihop ett projekt från idé till klart: planera, fördela, jaga deadlines och lösa problemen ingen såg komma. Ett nytt sjukhus, en app eller en festival.','Hold a project together from idea to done: plan, share out the work, chase deadlines and solve the problems no one saw coming. A new hospital, an app or a festival.'),
  pay:B('Runt 38 000 kr som ny, 50 000–65 000 kr med erfarenhet','About 38,000 kr starting, 50,000–65,000 kr with experience'),
  hours:B('Kontorstider plus ute på plats. Intensivt nära deadlines.','Office hours plus time on site. Intense near deadlines.'),
  req:B('Ofta högskola (ingenjör, ekonom, systemvetare) plus erfarenhet. YH i projektledning finns också.','Often a degree (engineering, business, information systems) plus experience. YH courses in project management exist too.'),
  routes:[
 {k:'uni',stops:[{y:0,gate:1,l:B('Bli ingenjör eller systemvetare först (3–5 år)','Become an engineer or IT specialist first (3–5 years)')},{y:4,ty:'work',l:B('Jobba i projekt, ta mer och mer ansvar','Work in projects, take on more and more')},{y:8,l:B('Projektledare','Project manager')}]},
 {k:'voc',stops:[{y:0,ty:'work',l:B('Byggnads- eller elprogrammet: jobba i yrket','Building or electrical programme: work in your trade')},{y:5,ty:'work',l:B('Arbetsledare på bygget','Site supervisor')},{y:7,sc:1,l:B('Kurs i projektledning','Project management course')},{y:8,l:B('Projektledare','Project manager')}]},
 {k:'yh',stops:[{y:0,ty:'work',l:B('Jobba med event, butik eller kundtjänst','Work in events, retail or customer service')},{y:2,sc:1,l:B('YH: projektledning (1,5–2 år)','YH: project management (1.5–2 years)')},{y:4,ty:'work',l:B('Projektkoordinator','Project coordinator')},{y:6,l:B('Projektledare','Project manager')}]},
 {k:'switch',stops:[{y:0,gate:1,l:B('Sjuksköterska, lärare eller ekonom (3–4 år)','Nurse, teacher or business (3–4 years)')},{y:4,ty:'work',l:B('Jobba i yrket, driv förbättringar','Work in the job, drive improvements')},{y:7,sc:1,l:B('Ta över projekten','Take over the projects')},{y:8,l:B('Projektledare','Project manager')}]}
],nb:['event','trafik','controller','systemvet'],cut:{n:B('Projektledning (exempel)','Project management (example)'),v:15.5},
  grow:{t:B('Vanliga vägar hit','Common ways here'),
 x:B('De flesta blir inte projektledare direkt. Man blir något först, jobbar några år – och tar sen över projekten.','Most people don\'t start as project managers. You become something first, work a few years, and then take over the projects.'),
 p:[{to:'ingenjor',f:B('Ingenjör','Engineer'),y:B('3–5 år i projekt','3–5 years in projects'),w:B('Bygg-, IT- eller produktprojekt','Construction, IT or product projects')},
    {to:'systemvet',f:B('Systemvetare','Information systems specialist'),y:B('2–4 år','2–4 years'),w:B('IT-projekt','IT projects')},
    {to:'elektriker',f:B('Elektriker eller snickare','Electrician or carpenter'),y:B('5+ år, arbetsledare först','5+ years, supervisor first'),w:B('Byggprojekt','Construction projects')},
    {to:'event',f:B('Eventkoordinator','Event coordinator'),y:B('2–3 år','2–3 years'),w:B('Festivaler och mässor','Festivals and fairs')},
    {to:null,f:B('Sjuksköterska','Nurse'),y:B('några år','a few years'),w:B('Förbättringsprojekt i vården','Improvement projects in healthcare')}],
 rx:B('Det här jobbet växer man oftast in i – från ett annat yrke.','People usually grow into this job, from another profession.')},
  piv:{edu:B('projektledning','project management'),p:[
   {to:'event',t:null,e:0,x:B('Inget extra','Nothing extra')},
   {to:null,t:B('Byggledare','Site manager'),e:1,x:B('Erfarenhet från bygg','Construction experience')},
   {to:null,t:B('Verksamhetsutvecklare','Business developer'),e:0,x:B('Inget extra','Nothing extra')},
   {to:null,t:B('Scrum master','Scrum master'),e:1,x:B('Certifiering','A certificate')},
   {to:'trafik',t:null,e:1,x:B('Kurser i samhällsplanering','Courses in urban planning')},
   {to:'inkop',t:null,e:0,x:B('Inget extra','Nothing extra')}]}},

 inkop:{t:'Inköpare',sec:'pengar',art:'inkop',sub:B('Inköpare eller upphandlare','Purchaser or procurement specialist'),r:'ECI',s:['people','data','desk'],gear:'calc',fc:'cloud',
  does:B('Köpa in det en organisation behöver – från stål till skolmat – till rätt pris, kvalitet och miljökrav. I kommuner och regioner heter det upphandling och har egna lagar.','Buy what an organisation needs, from steel to school lunches, at the right price, quality and environmental standard. In councils and regions it is called procurement and has its own laws.'),
  pay:B('Runt 34 000 kr som ny, 45 000–60 000 kr med erfarenhet','About 34,000 kr starting, 45,000–60,000 kr with experience'),
  hours:B('Kontorstider, ibland resor till leverantörer.','Office hours, sometimes travel to suppliers.'),
  req:B('YH eller högskola inom ekonomi, logistik eller juridik.','YH or university in business, logistics or law.'),
  routes:[
   {k:'yh',stops:[{y:0,l:B('YH: inköpare (ca 2 år)','YH: purchaser (about 2 years)')},{y:2,l:B('Inköpare','Purchaser')}]},
   {k:'uni',stops:[{y:0,gate:1,l:B('Ekonomi eller logistik (3 år)','Business or logistics (3 years)')},{y:3,l:B('Upphandlare eller strategisk inköpare','Procurement officer or strategic buyer')}]},
   {k:'switch',stops:[{y:0,ty:'work',l:B('Jobba på lager, i butik eller i kundtjänst','Work in a warehouse, shop or customer service')},{y:2,sc:1,l:B('YH på deltid eller utbildning på jobbet','Part-time YH or training on the job')},{y:4,l:B('Inköpare','Purchaser')}]}
  ],nb:['ekonom','controller','jurist','projled'],cut:{n:B('Logistik och inköp (exempel)','Logistics and purchasing (example)'),v:14.5},
  perk:{t:B('Samma jobb i nästan alla branscher','The same job in almost every industry'),
 x:B('Alla organisationer köper saker. Som inköpare kan du byta bransch utan att byta yrke.','Every organisation buys things. As a buyer you can switch industries without switching jobs.'),
 list:B(['Fabriker: stål, delar, maskiner','Kommuner och regioner: skolmat, bussar, vård','Sjukhus: medicin och utrustning','Handel: allt som står på hyllan','Tech: mjukvara och molntjänster','Bygg: material och underentreprenörer'],['Manufacturing: steel, parts, machines','Councils and regions: school meals, buses, care','Hospitals: medicines and equipment','Retail: everything on the shelves','Tech: software and cloud services','Construction: materials and subcontractors'])},
  piv:{edu:B('inköpsutbildningen','purchasing'),p:[
   {to:null,t:B('Logistiker','Logistics coordinator'),e:0,x:B('Inget extra','Nothing extra')},
   {to:null,t:B('Upphandlare på kommun eller region','Procurement officer at a council or region'),e:1,x:B('En kurs i upphandlingsrätt','A course in procurement law')},
   {to:null,t:B('Säljare (key account)','Sales (key account)'),e:0,x:B('Inget extra – du vet hur köpare tänker','Nothing extra: you know how buyers think')},
   {to:'controller',t:null,e:1,x:B('Kurser i ekonomistyrning','Courses in management accounting')},
   {to:null,t:B('Hållbarhetsspecialist','Sustainability specialist'),e:1,x:B('En kurs i hållbar leverantörskedja','A course in sustainable supply chains')},
   {to:'projled',t:null,e:0,x:B('Inget extra','Nothing extra')}]}}
};

/* ---------- engineer branches: they live on the Ingenjör page only (one Ingenjör card in the deck) ---------- */
NS.engBranches = [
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
NS.dayJob = {
 ingbygg:{base:'ingenjor',t:'Byggingenjör',art:'ingbygg',sub:B('Väg och vatten','Civil engineer'),gear:'hardhat',r:'RIE'},
 ingkemi:{base:'ingenjor',t:'Kemiingenjör',art:'ingkemi',sub:B('Kemi och bioteknik','Chemical and biotech engineer'),gear:'goggles',r:'IRC'}
};

/* ---------- Neighbour jobs and hidden gems ---------- */
NS.more = {
 bma:{t:'Biomedicinsk analytiker',sec:'vard',p:'lakare',r:'IRC',s:['things','data','desk'],fc:'sun',sub:B('Sjukhuslabbet','Biomedical lab scientist'),does:B('Kör labbproverna som läkarna litar på: blod, vävnad, bakterier. Ditt svar avgör ofta behandlingen.','Run the lab tests doctors rely on: blood, tissue, bacteria. Your answer often decides the treatment.'),route:B('3 år på högskolan','3 years at university')},
 rontgen:{t:'Röntgensjuksköterska',sec:'vard',p:'lakare',r:'SRI',s:['people','things','moving'],fc:'sun',sub:B('Bilder inuti kroppen','Radiography nurse'),does:B('Ta röntgen-, CT- och MR-bilder – och hålla nervösa patienter lugna medan du gör det.','Take X-ray, CT and MRI images, and keep nervous patients calm while you do it.'),route:B('3 år på högskolan','3 years at university')},
 audionom:{t:'Audionom',sec:'vard',p:'lakare',r:'SIR',s:['people','things'],fc:'sun',sub:B('Hörselexpert','Audiologist'),does:B('Testa hörsel, ställa in hörapparater och hjälpa folk att höra sina barnbarn igen.','Test hearing, fit hearing aids and help people hear their grandkids again.'),route:B('3 år på högskolan','3 years at university')},
 ambulans:{t:'Ambulanssjuksköterska',sec:'vard',p:'lakare',r:'SRE',s:['people','moving','outdoor'],fc:'sun',sub:B('Först på plats','Ambulance nurse'),does:B('Den första vårdpersonen på plats, i ett fordon i rörelse, klockan tre på natten.','First medical person on the scene, in a moving vehicle, at 3 am.'),route:B('Sjuksköterska (3 år) plus 1 år specialist','Nurse (3 years) plus 1 year specialist')},
 medtek:{t:'Medicinteknisk ingenjör',sec:'teknik',p:'lakare',r:'RIC',s:['things','moving'],fc:'sun',sub:B('Sjukhusets maskiner','Medical device engineer'),does:B('Håller sjukhusets maskiner vid liv: respiratorer, röntgen, pumpar.','Keep the hospital\'s machines alive: ventilators, scanners, pumps.'),route:B('Högskoleingenjör (3 år) eller YH','Bachelor of engineering (3 years) or YH')},
 automation:{t:'Automationstekniker',sec:'teknik',p:'ingenjor',r:'RIC',s:['things','moving'],fc:'sun',sub:B('Robotarnas bästa vän','Automation technician'),does:B('Programmera och laga robotarna som bygger bilar. När linan stannar tittar alla på dig.','Program and fix the robots that build cars. When the line stops, everyone looks at you.'),route:B('YH, ca 2 år','YH, about 2 years')},
 kvalitet:{t:'Kvalitetstekniker',sec:'teknik',p:'ingenjor',r:'ICR',s:['things','data'],fc:'cloud',sub:B('Varför gick den sönder?','Quality technician'),does:B('Ta reda på varför en del gick sönder – och se till att det aldrig händer igen.','Find out why a part failed, then make sure it never happens again.'),route:B('YH eller högskoleingenjör','YH or bachelor of engineering')},
 drift:{t:'Drifttekniker',sec:'teknik',p:'ingenjor',r:'RC',s:['things','moving'],fc:'sun',sub:B('Värme, el och ventilation','Operations technician'),does:B('Håller värme, el och ventilation igång i stora byggnader och anläggningar.','Keep heating, power and ventilation running in big buildings and plants.'),route:B('YH, ca 2 år','YH, about 2 years')},
 cad:{t:'CAD-konstruktör',sec:'teknik',p:'ingenjor',r:'RAI',s:['things','desk','ideas'],fc:'cloud',sub:B('Ritar i 3D','CAD designer'),does:B('Rita delar i 3D på skärmen och se dem bli verkliga.','Design parts in 3D on screen, then see them made for real.'),route:B('YH, ca 1,5–2 år','YH, about 1.5–2 years')},
 kriminaltek:{t:'Kriminaltekniker',sec:'trygg',p:'polis',r:'IR',s:['things','data'],fc:'crowded',sub:B('Spåren på brottsplatsen','Crime scene investigator'),does:B('Säkra och analysera spår på brottsplatser. Långsamt, noggrant, viktigt.','Collect and analyse traces at crime scenes. Slow, careful, important.'),route:B('Naturvetenskaplig examen eller polis plus specialistutbildning','Science degree or police plus specialist training')},
 tull:{t:'Tulltjänsteman',sec:'trygg',p:'polis',r:'RCE',s:['people','things','outdoor'],fc:'cloud',sub:B('Koll i hamnen','Customs officer'),does:B('Kontrollera varor och resenärer i hamnen. Hundar, scanners och näsa för historier som inte går ihop.','Check goods and travellers at the port. Dogs, scanners and a nose for stories that don\'t add up.'),route:B('Tullverkets egen betalda utbildning','Customs\' own paid training')},
 kriminalvard:{t:'Kriminalvårdare',sec:'trygg',p:'polis',r:'SE',s:['people','moving'],fc:'sun',sub:B('Häkte och frivård','Prison and probation officer'),does:B('Håll en anstalt trygg och hjälp de som sitter där att bli redo för livet utanför.','Keep a facility safe and help people inside get ready for life outside.'),route:B('Betald utbildning hos Kriminalvården','Paid training at the Prison and Probation Service')},
 itforens:{t:'IT-forensiker',sec:'trygg',p:'polis',r:'IC',s:['data','desk'],fc:'sun',sub:B('Bevis i mobilen','Digital forensics analyst'),does:B('Gräv fram bevis ur mobiler och datorer.','Dig evidence out of phones and computers.'),route:B('Högskola eller YH inom IT','University or YH in IT')},
 spec:{t:'Specialpedagog',sec:'skola',p:'larare',r:'SI',s:['people','ideas'],fc:'sun',sub:B('När någon har fastnat','Special needs educator'),does:B('Lista ut varför en elev har fastnat – och ändra undervisningen så att hen inte är det längre.','Work out why a student is stuck, and change the teaching so they aren\'t.'),route:B('Lärare plus 1,5 år','Teacher plus 1.5 years')},
 yrkeslar:{t:'Yrkeslärare',sec:'skola',p:'larare',r:'SR',s:['people','things','moving'],fc:'sun',sub:B('Lär ut ditt hantverk','Vocational teacher'),does:B('Lär blivande elektriker, kockar eller mekaniker yrket du själv jobbat i.','Teach electricians, chefs or mechanics the trade you used to work in.'),route:B('Jobba i ett yrke, sen yrkeslärarutbildning','Work in a trade, then vocational teacher training')},
 syv:{t:'Studie- och yrkesvägledare',sec:'skola',p:'larare',r:'SE',s:['people'],fc:'cloud',sub:B('SYV','Career counsellor'),does:B('Hjälpa elever lista ut vad som kommer sen. (Ja, som personen som kanske visar dig det här.)','Help students work out what comes next. (Yes, like the person who might show you this.)'),route:B('3 år på högskolan','3 years at university')},
 fritids:{t:'Lärare i fritidshem',sec:'skola',p:'larare',r:'SA',s:['people','moving','outdoor'],fc:'sun',sub:B('Eftermiddagarna på lågstadiet','After-school teacher'),does:B('Styr eftermiddagarna för 6–12-åringar: lekar, projekt, bråk och mellanmål.','Run the afternoons for 6–12-year-olds: games, projects, fights and snacks.'),route:B('3 år på högskolan','3 years at university')},
 kurator:{t:'Kurator',sec:'social',p:'socionom',r:'S',s:['people'],fc:'cloud',sub:B('Den man pratar med','School or hospital counsellor'),does:B('Personen elever och patienter pratar med när det känns tungt.','The person students and patients talk to when things are heavy.'),route:B('Socionom','Social work degree')},
 behandl:{t:'Behandlingspedagog',sec:'social',p:'socionom',r:'SR',s:['people','moving'],fc:'cloud',sub:B('Varje dag, nära','Treatment worker'),does:B('Jobba varje dag med unga eller vuxna på behandlingshem.','Work day-to-day with young people or adults in treatment homes.'),route:B('YH, ca 2 år','YH, about 2 years')},
 falt:{t:'Fältsekreterare',sec:'social',p:'socionom',r:'SE',s:['people','outdoor','moving'],fc:'cloud',sub:B('Ute där unga är','Street-level youth worker'),does:B('Var ute där unga är på kvällarna, innan små problem växer.','Be out where young people are in the evenings, before small problems grow.'),route:B('Socionom','Social work degree')},
 bistand:{t:'Biståndshandläggare',sec:'social',p:'socionom',r:'SC',s:['people','desk'],fc:'sun',sub:B('Hjälp hemma för äldre','Care needs assessor'),does:B('Bestäm vilken hjälp en äldre person får hemma – enligt lag och genom att lyssna.','Decide what help an older person gets at home, by law and by listening.'),route:B('Socionom','Social work degree')},
 revisor:{t:'Revisor',sec:'pengar',p:'ekonom',r:'CI',s:['data','desk'],fc:'cloud',sub:B('Detektiv med Excel','Auditor'),does:B('Kolla att ett företags siffror stämmer. Typ detektiv, fast med kalkylark.','Check that a company\'s numbers are true. Basically a detective with spreadsheets.'),route:B('Ekonom plus några år på revisionsbyrå','Ekonom plus years at an audit firm')},
 controller:{t:'Controller',sec:'pengar',p:'ekonom',r:'CE',s:['data','people','desk'],fc:'sun',sub:B('Förklarar siffrorna','Business controller'),does:B('Berätta för chefer vad siffrorna betyder innan de fattar ett dåligt beslut.','Tell managers what the numbers mean before they make a bad decision.'),route:B('Ekonom eller YH plus erfarenhet','Ekonom or YH plus experience')},
 lon:{t:'Lönespecialist',sec:'pengar',p:'ekonom',r:'C',s:['data','desk'],fc:'sun',sub:B('Lön den 25:e','Payroll specialist'),does:B('Se till att 5 000 personer får rätt lön den 25:e.','Make sure 5,000 people get paid the right amount on the 25th.'),route:B('YH, ca 1,5 år','YH, about 1.5 years')},
 ux:{t:'UX-researcher',sec:'forsk',p:'beteende',r:'IAS',s:['people','ideas','desk'],fc:'cloud',sub:B('Varför fastnar folk i appen?','User experience researcher'),does:B('Titta på när folk använder en app, hitta var de fastnar och övertyga teamet att fixa det.','Watch people use an app, find where they get stuck, and convince the team to fix it.'),route:B('Beteendevetare, kognitionsvetenskap eller design','Behavioural science, cognitive science or design')},
 utredare:{t:'Utredare',sec:'forsk',p:'beteende',r:'IC',s:['data','desk','ideas'],fc:'cloud',sub:B('Svaret politikerna behöver','Policy analyst'),does:B('Gräv i en fråga åt staden eller en myndighet och skriv rapporten som avgör vad som händer.','Dig into a question for the city or an agency and write the report that decides what happens.'),route:B('Samhällsvetenskaplig examen','Social science degree')},
 folkh:{t:'Folkhälsovetare',sec:'forsk',p:'beteende',r:'SI',s:['people','ideas'],fc:'cloud',sub:B('Friskare stadsdelar','Public health specialist'),does:B('Driv projekt som gör en hel stadsdel friskare: mindre rökning, mer sömn, tryggare gator.','Run projects that make a whole area healthier: less smoking, more sleep, safer streets.'),route:B('3 år på högskolan','3 years at university')},
 psykolog:{t:'Psykolog',sec:'forsk',p:'beteende',r:'SI',s:['people','ideas'],fc:'sun',sub:B('Samtal som hjälper','Psychologist'),does:B('Bedöm och behandla psykisk ohälsa genom samtal och metod.','Assess and treat mental health problems through conversation and method.'),route:B('5 år plus 1 år PTP','5 years plus 1 year of supervised practice')},
 trafik:{t:'Trafikplanerare',sec:'teknik',r:'IC',s:['data','ideas','desk'],fc:'cloud',gem:1,sub:B('Någon planerade din spårvagn','Transport planner'),does:B('Bestäm var spårvagnar och bussar går, och hur ofta. Någon planerade din väg till skolan.','Decide where the trams and buses go, and how often. Someone planned your commute.'),route:B('Samhällsplanering eller ingenjör','Urban planning or engineering')},
 brand:{t:'Brandman',sec:'trygg',r:'RS',s:['moving','outdoor','people'],fc:'crowded',gem:1,sub:B('Mest räddning, lite eld','Firefighter'),does:B('Bränder, ja – men mest trafikolyckor, räddningar och att lära ut brandsäkerhet.','Fires, yes, but mostly traffic accidents, rescues and teaching fire safety.'),route:B('SMO-utbildning (2 år)','SMO training (2 years)')},
 lots:{t:'Lots',sec:'hav',r:'R',s:['outdoor','moving'],fc:'sun',gem:1,sub:B('Styr in jättefartyg','Maritime pilot'),does:B('Kliv ombord på enorma fartyg ute till havs och styr in dem säkert i hamnen.','Climb aboard huge ships at sea and steer them safely into the harbour.'),route:B('Sjökaptenserfarenhet först','Sea captain experience first')},
 vind:{t:'Vindkraftstekniker',sec:'hav',r:'R',s:['things','outdoor','moving'],fc:'sun',gem:1,sub:B('Jobb på 100 meters höjd','Wind turbine technician'),does:B('Laga vindkraftverk 100 meter upp. Grym utsikt, starka ben.','Fix turbines 100 metres up. Great view, strong legs.'),route:B('YH, ca 1–2 år','YH, about 1–2 years')},
 tolk:{t:'Tolk',sec:'kultur',r:'SA',s:['people'],fc:'sun',gem:1,sub:B('Rösten mellan två språk','Interpreter'),does:B('Var rösten mellan två personer i rätten, på sjukhuset eller hos polisen. Ditt hemspråk är verktyget.','Be the voice between two people in court, hospital or police. Your home language is the tool.'),route:B('Tolkutbildning, sen auktorisation','Interpreter training, then authorisation')},
 djur:{t:'Djurvårdare',sec:'hav',r:'RS',s:['things','moving'],fc:'crowded',gem:1,sub:B('Hajar mitt i stan','Animal keeper'),does:B('Ta hand om regnskogsdjur och hajar mitt i stan.','Look after rainforest animals and sharks in the middle of the city.'),route:B('Naturbruksprogrammet eller YH','Naturbruk programme or YH')},
 event:{t:'Eventkoordinator',sec:'kultur',r:'EA',s:['people','moving'],fc:'crowded',gem:1,sub:B('Får 20 000 personer att hitta rätt','Event coordinator'),does:B('Se till att mässan, konserten eller konferensen för 20 000 personer händer i tid.','Make a fair, concert or conference for 20,000 people happen on time.'),route:B('YH eller högskola','YH or university')},
 datasci:{t:'Data scientist',sec:'teknik',r:'IC',s:['data','desk','ideas'],fc:'cloud',gem:1,sub:B('Mönster i enorma datamängder','Data scientist'),does:B('Hitta mönster i jättestora datamängder, t.ex. hur självkörande bilar ser vägen.','Find patterns in huge data sets, like how self-driving cars see the road.'),route:B('Ingenjör, matte eller statistik','Engineering, maths or statistics')},
 spelljud:{t:'Spelljuddesigner',sec:'kultur',r:'AR',s:['ideas','desk'],fc:'crowded',gem:1,sub:B('Ljudet i spelet','Game sound designer'),does:B('Gör fotstegen, explosionerna och musiken som får ett spel att kännas levande.','Make the footsteps, explosions and music that make a game feel alive.'),route:B('Ljud- eller speldesign, YH eller högskola','Sound or game design, YH or university')},
 logoped:{t:'Logoped',sec:'vard',r:'SI',s:['people'],fc:'sun',gem:1,sub:B('Tal och språk','Speech therapist'),does:B('Hjälp barn att lära sig prata och vuxna att prata igen efter en stroke.','Help kids learn to speak and adults talk again after a stroke.'),route:B('4 år på högskolan','4 years at university')},
 tand:{t:'Tandhygienist',sec:'vard',r:'SR',s:['people','things'],fc:'sun',gem:1,sub:B('Rena tänder','Dental hygienist'),does:B('Rengör tänder, upptäck problem tidigt och håll tandtrådsföreläsningen.','Clean teeth, spot problems early and give the floss lecture.'),route:B('3 år på högskolan','3 years at university')},
 molbio:{t:'Molekylärbiolog',sec:'forsk',r:'I',s:['things','data','ideas'],fc:'cloud',gem:1,sub:B('Biologin bakom nya mediciner','Molecular biologist'),does:B('Jobba med biologin bakom nya mediciner i ett forskningslabb.','Work on the biology behind new medicines in a research lab.'),route:B('Naturvetenskaplig examen, ofta doktorsexamen','Science degree, often a PhD')},
 landskap:{t:'Landskapsarkitekt',sec:'hav',r:'AI',s:['ideas','outdoor'],fc:'cloud',gem:1,sub:B('Parker folk vill hänga i','Landscape architect'),does:B('Rita parker, skolgårdar och gator som folk faktiskt vill hänga på.','Design parks, schoolyards and streets people actually want to hang out in.'),route:B('5 år på högskolan','5 years at university')},
 barnmorska:{t:'Barnmorska',sec:'vard',r:'SR',s:['people','moving'],fc:'sun',gem:1,sub:B('Med när livet börjar','Midwife'),does:B('Följ gravida genom graviditeten och var med när barnen föds. Nätter ingår.','Follow pregnant people through pregnancy and be there when babies are born. Nights included.'),route:B('Sjuksköterska plus 1,5 år','Nurse plus 1.5 years')},
 kock:{t:'Kock',sec:'kultur',r:'RA',s:['things','moving','people'],fc:'sun',gem:1,sub:B('Fredagsrusch i köket','Chef'),does:B('Laga 200 portioner på en kväll med ett team som pratar i korta rop.','Cook 200 plates in one evening with a team that talks in short shouts.'),route:B('Restaurang- och livsmedelsprogrammet eller YH','Restaurant programme or YH')}
};

NS.styleNames = {people:B('människor','people'),things:B('saker du kan ta i','things you can touch'),data:B('siffror och data','numbers and data'),ideas:B('idéer','ideas'),outdoor:B('att vara ute','being outside'),moving:B('att vara i rörelse','being on the move'),desk:B('skrivbordet','a desk')};
NS.riasec = {
 R:{n:B('Praktisk','Hands-on'),d:B('bygga, laga, röra på dig','building, fixing, moving'),c:'#ff8a1f'},
 I:{n:B('Utforskande','Investigative'),d:B('lista ut hur saker funkar','figuring out how things work'),c:'#2f6bff'},
 A:{n:B('Kreativ','Creative'),d:B('skapa och uttrycka','making and expressing'),c:'#ff4fa3'},
 S:{n:B('Social','Social'),d:B('hjälpa, lära ut, ta hand om','helping, teaching, caring'),c:'#14b37d'},
 E:{n:B('Driven','Enterprising'),d:B('leda, övertyga, bestämma','leading, persuading, deciding'),c:'#f5a300'},
 C:{n:B('Strukturerad','Organising'),d:B('ordning, system, få det rätt','order, systems, getting it right'),c:'#8b4dff'}
};

/* ---------- Hobbies: what you already do, what it shows, how to level it up ---------- */
NS.hobbyGroups = [
 {id:'screen',n:B('Skärmtid','Screen time')},{id:'body',n:B('Kropp och rörelse','Body and moving')},
 {id:'people',n:B('Folk och ansvar','People and responsibility')},{id:'make',n:B('Skapa och fixa','Making and fixing')},{id:'misc',n:B('Annat','Other stuff')}
];
NS.hobbies = [
 {id:'youtube',g:'screen',n:B('Kolla på YouTube','Watching YouTube'),sk:B(['Lära dig själv','Se vad som funkar'],['Teaching yourself','Spotting what works']),up:B('Nästa nivå: lägg märke till hur bra videor är byggda – första 10 sekunderna, klippen, rösten. Sen gör en egen.','Level up: notice how good videos are built: the first 10 seconds, the cuts, the voice. Then make one yourself.'),jobs:['ux','spelljud','larare'],r:'AI'},
 {id:'tiktok',g:'screen',n:B('Scrolla TikTok','Scrolling TikTok'),sk:B(['Känsla för trender','Snabb läsning av publik'],['A feel for trends','Reading an audience fast']),up:B('Nästa nivå: varför fastnar du på vissa klipp? Skriv ner tre mönster. Det är exakt vad en UX-researcher gör.','Level up: why do you stop on some clips? Write down three patterns. That is exactly what a UX researcher does.'),jobs:['ux','folkh','event'],r:'AE'},
 {id:'gaming',g:'screen',n:B('Gaming','Gaming'),sk:B(['Snabba beslut','Lagtaktik','Lära dig system snabbt'],['Fast decisions','Team tactics','Learning systems quickly']),up:B('Nästa nivå: testa en modd eller en enkel spelmotor. Eller börja analysera varför du förlorar – det är data.','Level up: try a mod or a simple game engine. Or start analysing why you lose: that is data.'),jobs:['datasci','spelljud','automation','ux','systemvet'],r:'IR',gear:'headset'},
 {id:'discord',g:'screen',n:B('Driva en Discord','Running a Discord'),sk:B(['Moderera','Bygga en community','Regler som funkar'],['Moderating','Building a community','Rules that work']),up:B('Nästa nivå: fixa ett event på servern från start till mål. Grattis, du är eventkoordinator.','Level up: run one event on the server from start to finish. Congrats, you are an event coordinator.'),jobs:['event','falt','controller','systemvet','projled'],r:'ES'},
 {id:'stream',g:'screen',n:B('Streama','Streaming'),sk:B(['Prata inför publik','Hålla igång en grupp'],['Talking to an audience','Keeping a group engaged']),up:B('Nästa nivå: planera en stream som en lektion – start, höjdpunkt, avslut. Lärare gör det varje dag.','Level up: plan a stream like a lesson: opening, highlight, ending. Teachers do that every day.'),jobs:['larare','event','spelljud'],r:'AE'},
 {id:'memes',g:'screen',n:B('Göra memes','Making memes'),sk:B(['Timing','Säga mycket med lite'],['Timing','Saying a lot with little']),up:B('Nästa nivå: gör en meme som förklarar något svårt från skolan. Det är kommunikation på riktigt.','Level up: make a meme that explains something hard from school. That is real communication.'),jobs:['ux','folkh','larare'],r:'A'},
 {id:'playlist',g:'screen',n:B('Bygga spellistor','Building playlists'),sk:B(['Läsa av stämningar','Ordning och flöde'],['Reading moods','Order and flow']),up:B('Nästa nivå: gör spellistan för ett riktigt event, t.ex. skolfesten. Eller lär dig mixa.','Level up: make the playlist for a real event, like the school party. Or learn to mix.'),jobs:['event','spelljud'],r:'AC'},
 {id:'gym',g:'body',n:B('Gymma','Going to the gym'),sk:B(['Disciplin','Mäta framsteg'],['Discipline','Measuring progress']),up:B('Nästa nivå: lär dig varför ett program funkar, inte bara vad. Det är början på folkhälsa och fysiologi.','Level up: learn why a programme works, not just what. That is the start of public health and physiology.'),jobs:['brand','polis','folkh','ambulans'],r:'RI'},
 {id:'football',g:'body',n:B('Fotboll eller annan lagsport','Football or another team sport'),sk:B(['Lagarbete','Lugn när det gäller'],['Teamwork','Calm when it counts']),up:B('Nästa nivå: bli assisterande tränare för ett yngre lag. Ledarskap syns på ett CV.','Level up: assistant-coach a younger team. Leadership shows on a CV.'),jobs:['polis','brand','fritids','ambulans'],r:'RS',gear:'scarf'},
 {id:'fantasy',g:'body',n:B('Fantasy football','Fantasy football'),sk:B(['Statistik','Riskbedömning'],['Statistics','Weighing risk']),up:B('Nästa nivå: bygg ett eget kalkylark som slår appens tips. Hej, data scientist.','Level up: build your own spreadsheet that beats the app\'s tips. Hello, data scientist.'),jobs:['datasci','controller','revisor'],r:'IC'},
 {id:'friends',g:'people',n:B('Hänga med kompisar','Hanging out with friends'),sk:B(['Läsa av folk','Medla när det skaver'],['Reading people','Smoothing things over']),up:B('Nästa nivå: bli den som ser till att alla kommer med. Det är halva jobbet för en kurator.','Level up: be the one who makes sure nobody is left out. That is half the job of a counsellor.'),jobs:['kurator','falt','socionom','hr'],r:'S'},
 {id:'siblings',g:'people',n:B('Ta hand om syskon','Looking after siblings'),sk:B(['Ansvar','Lugn i kaos','Göra flera saker samtidigt'],['Responsibility','Calm in chaos','Multitasking']),up:B('Nästa nivå: barnvakta för andra eller jobba på fritids på loven. Det är riktig erfarenhet.','Level up: babysit for others or work at an after-school club in the holidays. That is real experience.'),jobs:['socionom','fritids','kurator','barnmorska','barnskot'],r:'S',gear:'whistle'},
 {id:'translate',g:'people',n:B('Tolka åt mina föräldrar','Translating for my parents'),sk:B(['Översätta mening, inte bara ord','Ta ansvar i vuxensamtal'],['Translating meaning, not just words','Handling adult conversations']),up:B('Nästa nivå: det här är ett yrke. Kolla tolkutbildningar – ditt språk är efterfrågat.','Level up: this is a profession. Look up interpreter training: your language is in demand.'),jobs:['tolk','polis','kurator','larare','handlagg','jurist'],r:'SC'},
 {id:'community',g:'people',n:B('Förening, moské, kyrka eller annat','Club, mosque, church or other community'),sk:B(['Organisera folk','Ställa upp'],['Organising people','Showing up']),up:B('Nästa nivå: ta en roll i styrelsen eller ansvara för en aktivitet. Det är projektledning.','Level up: take a board role or run an activity. That is project management.'),jobs:['socionom','folkh','event','behandl','handlagg'],r:'SE'},
 {id:'job',g:'people',n:B('Extrajobb','Part-time job'),sk:B(['Kundbemötande','Hantera stress','Pålitlighet'],['Customer service','Handling stress','Reliability']),up:B('Nästa nivå: fråga chefen hur butiken räknar på svinn och lönsamhet. Där börjar ekonomi.','Level up: ask the manager how the shop counts waste and profit. That is where business starts.'),jobs:['ekonom','inkop','event','controller','hr'],r:'EC'},
 {id:'coach',g:'people',n:B('Träna yngre barn','Coaching younger kids'),sk:B(['Lära ut','Tålamod','Ledarskap'],['Teaching','Patience','Leadership']),up:B('Nästa nivå: gå en ledarutbildning i föreningen. Lärare och fritidspedagoger börjar ofta här.','Level up: take your club\'s leader course. Teachers and after-school staff often start here.'),jobs:['larare','fritids','yrkeslar','barnskot','hr'],r:'SE',gear:'whistle'},
 {id:'cook',g:'make',n:B('Laga mat','Cooking'),sk:B(['Planering och timing','Följa och ändra ett recept'],['Planning and timing','Following and adapting a method']),up:B('Nästa nivå: laga för tio personer. Allt som funkar för tio funkar i ett kök – eller ett labb.','Level up: cook for ten people. Everything that works for ten works in a kitchen, or a lab.'),jobs:['kock','molbio','bma'],r:'RA'},
 {id:'makeup',g:'make',n:B('Smink och hudvård','Makeup and skincare'),sk:B(['Precision med händerna','Koll på ingredienser'],['Precise hands','Knowing ingredients']),up:B('Nästa nivå: vad gör ingredienserna egentligen? Den frågan leder till kemi och läkemedelsforskning.','Level up: what do the ingredients actually do? That question leads to chemistry and drug research.'),jobs:['molbio','tand','bma'],r:'AI'},
 {id:'fashion',g:'make',n:B('Sneakers och mode','Sneakers and fashion'),sk:B(['Koll på värde','Stil och detaljer'],['Knowing value','Style and detail']),up:B('Nästa nivå: köp och sälj smart – räkna på marginalen. Det är exakt vad en inköpare gör.','Level up: buy and sell smart and count the margin. That is exactly what a purchaser does.'),jobs:['inkop','controller','event'],r:'EA'},
 {id:'draw',g:'make',n:B('Rita eller anime/manga','Drawing or anime/manga'),sk:B(['Visuellt tänkande','Skissa idéer snabbt'],['Visual thinking','Sketching ideas fast']),up:B('Nästa nivå: rita något som ska användas – en karta, en skylt, en app-skiss.','Level up: draw something meant to be used: a map, a sign, an app sketch.'),jobs:['cad','landskap','ux'],r:'A'},
 {id:'video',g:'make',n:B('Klippa video','Editing videos'),sk:B(['Berätta i bild','Öga för detaljer'],['Visual storytelling','Eye for detail']),up:B('Nästa nivå: gör en film åt någon annan med en riktig deadline.','Level up: make a film for someone else, with a real deadline.'),jobs:['ux','spelljud','event'],r:'A'},
 {id:'music',g:'make',n:B('Göra musik','Making music'),sk:B(['Öva disciplinerat','Lyssna noga'],['Practice discipline','Listening closely']),up:B('Nästa nivå: gör ljudet till ett kort klipp eller ett spel. Spelljud är ett jobb.','Level up: make the sound for a short clip or game. Game sound is a job.'),jobs:['spelljud','audionom','logoped'],r:'A'},
 {id:'fix',g:'make',n:B('Meka med cykel, moped eller bil','Fixing bikes, mopeds or cars'),sk:B(['Felsöka','Jobba med händerna','Inte ge upp'],['Troubleshooting','Working with your hands','Not giving up']),up:B('Nästa nivå: lär dig läsa ett kopplingsschema. Då är du halvvägs till automationstekniker.','Level up: learn to read a wiring diagram. Then you are halfway to automation technician.'),jobs:['automation','drift','medtek','elektriker','sjoing'],r:'R',gear:'wrench'},
 {id:'code',g:'make',n:B('Koda eller pilla med tech','Coding or tech tinkering'),sk:B(['Logik','Felsökning','Lära dig själv'],['Logic','Debugging','Learning on your own']),up:B('Nästa nivå: bygg något som en annan person använder på riktigt, även om det är litet.','Level up: build something one other person actually uses, even something tiny.'),jobs:['datasci','itforens','automation','systemvet'],r:'IC'},
 {id:'debate',g:'misc',n:B('Läsa, diskutera, ha åsikter','Reading, debating, having opinions'),sk:B(['Argumentera','Skriva tydligt','Se svaga argument'],['Making a case','Writing clearly','Spotting weak arguments']),up:B('Nästa nivå: skriv en insändare eller gå med i elevrådet. Utredare och jurister tränar exakt så.','Level up: write a letter to the paper or join the student council. Analysts and lawyers train exactly that way.'),jobs:['utredare','larare','socionom','revisor','jurist'],r:'IE'},
 {id:'animals',g:'misc',n:B('Djur','Animals'),sk:B(['Tålamod','Läsa av signaler utan ord'],['Patience','Reading signals without words']),up:B('Nästa nivå: praktisera på ett stall, en djuraffär eller Universeum.','Level up: get work experience at a stable, pet shop or Universeum.'),jobs:['djur','logoped','barnmorska'],r:'RS'},
 {id:'sleep',g:'misc',n:B('Sova länge','Sleeping in'),sk:B(['Återhämtning (på riktigt viktigt)'],['Recovery (genuinely important)']),up:B('Nästa nivå: nattskift. Polis, läkare och lotsar jobbar när andra sover – och sover när andra jobbar.','Level up: night shifts. Police, doctors and pilots work while others sleep, and sleep while others work.'),jobs:['polis','lots','ambulans'],r:'R',joke:1}
];

/* ---------- Scenarios ---------- */
NS.scenarios = [
 {q:B('Klassresa till Marstrand. Färjan är inställd och 28 personer stirrar på dig.','Class trip to Marstrand. The ferry is cancelled and 28 people are staring at you.'),ic:'ferry',o:[[B('Kolla tidtabeller och hitta en annan väg','Check timetables and find another route'),'C','clock'],[B('Starta en lek så ingen tappar det','Start a game so nobody loses it'),'S','people'],[B('Gå och fråga besättningen vad som gick sönder','Ask the crew what actually broke'),'R','tool'],[B('Ring ett bussbolag och förhandla grupppris','Call a bus company and haggle a group price'),'E','phone']]},
 {q:B('Kompisens mobilskärm har precis spruckit.','Your friend\'s phone screen just shattered.'),ic:'phone',o:[[B('Beställ ett reparationskit, du fixar det','Order a repair kit, you\'re fixing it'),'R','tool'],[B('Sitt med hen, det är en dålig dag','Sit with them, it\'s a bad day'),'S','heart'],[B('Jämför tre verkstäder på pris','Compare three repair shops on price'),'C','chart'],[B('Googla varför just den modellen alltid spricker','Look up why that model always cracks'),'I','eye']]},
 {q:B('Grupparbete, ska in fredag. Ingen har börjat. Det är tisdag.','Group project, due Friday. Nobody has started. It\'s Tuesday.'),ic:'clock',o:[[B('Gör en gemensam plan: vem gör vad','Make a shared plan: who does what'),'C','list'],[B('Ta befälet och dela ut uppgifter','Take charge and hand out tasks'),'E','flag'],[B('Gör presentationen snyggast i klassen','Make the slides the best-looking in class'),'A','pen'],[B('Gå på djupet i researchen','Go deep on the research'),'I','eye']]},
 {q:B('En helt ledig lördag. Inga planer.','A whole free Saturday. No plans.'),ic:'sun',o:[[B('Bygg eller laga något','Build or fix something'),'R','tool'],[B('Skapa något: musik, video, teckning','Make something: music, video, drawing'),'A','pen'],[B('Hjälp någon eller häng med folk','Help someone out or hang with people'),'S','people'],[B('Fastna i en dokumentär','Fall into a documentary'),'I','eye']]},
 {q:B('Skolcaféet går med förlust. Rektorn frågar dig.','The school café is losing money. The principal asks you.'),ic:'cup',o:[[B('Kalkylark med varje kostnad – hitta läckan','Spreadsheet every cost and find the leak'),'C','chart'],[B('Kör en kampanj för fler kunder','Run a campaign for more customers'),'E','flag'],[B('Gör om menyn och looken','Redesign the menu and the look'),'A','pen'],[B('Fråga eleverna vad de faktiskt skulle köpa','Ask students what they would actually buy'),'S','talk']]},
 {q:B('En ny elev börjar som knappt kan svenska än.','A new student joins who barely speaks Swedish yet.'),ic:'people',o:[[B('Visa runt hen själv','Show them around yourself'),'S','people'],[B('Rita en bildguide över skolan','Draw a picture guide of the school'),'A','pen'],[B('Gör en ordlista med skolbasics','Make a word list of school basics'),'C','list'],[B('Testa vilken översättningsapp som funkar bäst','Test which translation app works best'),'I','eye']]},
 {q:B('Cykeln låter konstigt. Klick-klick-klick.','Your bike makes a weird clicking noise.'),ic:'tool',o:[[B('Skruva isär den','Take it apart'),'R','tool'],[B('Läs forum tills du vet exakt vad det är','Read forums until you know exactly what it is'),'I','eye'],[B('Lämna in den och pruta','Take it to a shop and haggle'),'E','phone'],[B('Strunta i ljudet men lacka om den','Ignore it but give it a new paint job'),'A','pen']]},
 {q:B('Någon sprider ett elakt rykte om en klasskompis.','Someone spreads a nasty rumour about a classmate.'),ic:'talk',o:[[B('Kolla hur klasskompisen mår','Check in on the classmate'),'S','heart'],[B('Anmäl och få det borttaget','Report it and get it taken down'),'C','flag'],[B('Säg åt den som postade att ta bort det','Tell the poster to delete it'),'E','talk'],[B('Ta reda på vem som började och varför','Work out who started it and why'),'I','eye']]}
];

/* ---------- The gull ---------- */
NS.gear = {
 hardhat:{slot:'head',n:B('Bygghjälm','Hard hat')},cap:{slot:'head',n:B('Polismössa','Police cap')},headset:{slot:'head',n:B('Gamingheadset','Gaming headset')},beanie:{slot:'head',n:B('Hamnmössa','Harbour beanie')},
 glasses:{slot:'face',n:B('Lärarglasögon','Teacher glasses')},shades:{slot:'face',n:B('Solglasögon','Sunglasses')},
 stetho:{slot:'neck',n:B('Stetoskop','Stethoscope')},lanyard:{slot:'neck',n:B('Passerkort','Staff badge')},tie:{slot:'neck',n:B('Slips','Tie')},scarf:{slot:'neck',n:B('Supporterhalsduk','Supporter scarf')},whistle:{slot:'neck',n:B('Visselpipa','Coach whistle')},
 wrench:{slot:'hold',n:B('Skiftnyckel','Wrench')},notebook:{slot:'hold',n:B('Anteckningsblock','Notebook')},rakmacka:{slot:'hold',n:B('Snodd räkmacka','Stolen prawn sandwich')},
 gavel:{slot:'hold', n:B('Domarklubba', 'Gavel')},crayon:{slot:'hold', n:B('Kritor', 'Crayons')},clipboard:{slot:'hold', n:B('Projektpärm', 'Clipboard')},earmuffs:{slot:'head', n:B('Hörselskydd', 'Ear defenders')},stamp:{slot:'hold', n:B('Stämpel', 'Rubber stamp')},calc:{slot:'hold', n:B('Miniräknare', 'Calculator')},goggles:{slot:'face', n:B('Skyddsglasögon', 'Safety goggles')}
};
NS.levels = [B('Brun fluffboll','Brown fluffball'),B('Bryggslöare','Pier loiterer'),B('Stammis på vagntaket','Tram-roof regular'),B('Boss i Brunnsparken','Brunnsparken boss'),B('Hamnlegend','Harbour legend'),B('Kunglig över Göta älv','Göta älv royalty')];
NS.badges = [
 {id:'swipe1',n:B('Första svepet','First swipe'),d:B('Du svepte ditt första jobb.','You swiped your first job.'),c:'#2f6bff'},
 {id:'swipe25',n:B('Halva leken','Half the deck'),d:B('25 jobb svepta.','25 jobs swiped.'),c:'#8b4dff'},
 {id:'swipeall',n:B('Hela leken','The whole deck'),d:B('Alla jobb svepta.','Every job swiped.'),c:'#ff4fa3'},
 {id:'hob3',n:B('Inte från noll','Not from zero'),d:B('Tre hobbys tillagda.','Three hobbies added.'),c:'#14b37d'},
 {id:'scen',n:B('Självinsikt','Self-insight'),d:B('Alla scenarier klara.','All scenarios done.'),c:'#f5a300'},
 {id:'day1',n:B('Första skiftet','First shift'),d:B('En hel dag spelad.','A whole day played.'),c:'#ff5a4e'},
 {id:'day3',n:B('Trejobbare','Three-jobber'),d:B('Tre dagar spelade.','Three days played.'),c:'#00a6b8'},
 {id:'day7',n:B('Hela linjenätet', 'The whole network'),d:B('Alla dagar spelade.', 'Every day played.'),c:'#3a3f9e'},
 {id:'gem',n:B('Pärlfinnare','Gem hunter'),d:B('Du gillade ett dolt pärljobb.','You liked a hidden-gem job.'),c:'#ff8a1f'}
];
NS.petLines = {
 hello:B(['Jaha. Du igen.','Jag sov på ett vagntak. Vad vill du?','Har du räkmacka? Nej? Okej. Vi kollar jobb då.'],['Oh. You again.','I was napping on a tram roof. What.','Got a prawn sandwich? No? Fine. Let\'s look at jobs.']),
 like:B(['Noterat.','Intressant.','Modigt val.','Jag ser det.','Okej, du har smak.'],['Noted.','Interesting.','Bold choice.','I can see it.','Okay, you have taste.']),
 nope:B(['Rimligt.','Nästa.','Nä.','Att skippa är också data.'],['Fair.','Next.','Yeah, no.','Skipping is also data.']),
 hobby:B(['Ser du? Inte från noll.','Det räknas. Det räknas totalt.','Skriv det på ett CV.'],['See? Not starting from zero.','That counts. That totally counts.','Put that on a CV.']),
 scen:B(['Väldigt du.','Hm. Avslöjande.','Jag hade snott snacksen.'],['Very you.','Hm. Telling.','I\'d have stolen the snacks.']),
 taster:B(['Var det kul eller var det jobb?','Du såg fokuserad ut. Konstigt.','Jag hade anställt dig. Jag kan inte anställa någon, men ändå.'],['Was that fun or was that work?','You looked focused. Weird.','I\'d hire you. I can\'t hire anyone, but still.']),
 done:B(['En hel dag. Jag är slut och jag bara tittade.','Skiftet klart. Jag tar ledigt resten av dagen.','Överlevde. Knappt. Nästa hållplats?'],['A whole day. I\'m exhausted and I just watched.','Shift complete. I\'m taking the rest of the day off.','Survived. Barely. Next stop?']),
 level:B(['Nivå upp. Fjädrarna blir bättre.','Kolla på mig. Jag växer.','Jag håller på att bli någon.'],['Level up. My feathers are improving.','Look at me. Growing.','I\'m becoming someone.']),
 poke:B(['Sluta peta.','Jag nyper. Lite.','Räkmacka. Nu.','Svep lite, jag har tråkigt.','Har du testat dagen på Sahlgrenska? Intensivt.'],['Stop poking me.','I bite. Gently.','Prawn sandwich. Now.','Do some swipes, I\'m bored.','Tried the Sahlgrenska day? Intense.']),
 badge:B(['Klistermärke! Jag sätter det på vagnen.','Ett märke. Vi är typ kända nu.'],['A sticker! I\'m putting it on the tram.','A badge. We\'re basically famous now.'])
};

/* ---------- Workplaces, drawn as small buildings on the map (x,y in the 1000x700 map). j = the jobs found there ---------- */
NS.workplaces = [
 {id:'sahlgrenska',x:422,y:516,n:B('Sahlgrenska Universitetssjukhuset','Sahlgrenska University Hospital'),ty:'hospital',sec:'vard',
  d:B('Ett av Nordens största sjukhus, med akuten, forskning och nästan alla specialiteter.','One of the biggest hospitals in the Nordics, with the emergency department, research and almost every specialty.'),
  j:['lakare','bma','rontgen','audionom','ambulans','medtek','logoped','kurator','psykolog','drift','tolk','systemvet','inkop']},
 {id:'ostra',x:901,y:428,n:B('Östra sjukhuset','Östra Hospital'),ty:'hospital',sec:'vard',
  d:B('Stort sjukhus i östra Göteborg, med förlossning, barnsjukvård och psykiatri.','Big hospital in eastern Gothenburg, with maternity, children\'s care and psychiatry.'),
  j:['lakare','barnmorska','rontgen','audionom','ambulans','logoped','kurator','psykolog']},
 {id:'molndalsjh',x:754,y:661,n:B('Mölndals sjukhus','Mölndal Hospital'),ty:'hospital',sec:'vard',
  d:B('Sjukhus söder om stan, känt för ortopedi – trasiga knän och höfter.','Hospital south of the city, known for orthopaedics: broken knees and hips.'),
  j:['lakare','rontgen','bma','barnmorska','medtek']},
 {id:'vardcentral',x:285,y:184,g:1,n:B('Vårdcentral','Health centre'),ty:'clinic',sec:'vard',
  d:B('Dit man går först när man är sjuk. Det finns ett trettiotal vårdcentraler i Göteborg.','Where you go first when you are ill. Gothenburg has around thirty of them.'),
  j:['lakare','psykolog','kurator','tolk']},
 {id:'tandvard',x:961,y:112,g:1,n:B('Tandvårdsklinik','Dental clinic'),ty:'dental',sec:'vard',
  d:B('Tandläkare, tandhygienister och undersköterskor. Finns i nästan varje stadsdel.','Dentists, dental hygienists and assistants. There is one in almost every district.'),
  j:['tand']},
 {id:'ungdomsmott',x:348,y:371,g:1,n:B('Ungdomsmottagning','Youth health clinic'),ty:'youth',sec:'social',
  d:B('Gratis för dig mellan 13 och 22: frågor om kropp, sex, relationer och hur man mår.','Free for 13 to 22-year-olds: questions about your body, sex, relationships and how you feel.'),
  j:['barnmorska','kurator','psykolog','socionom']},
 {id:'volvocars',x:151,y:181,n:B('Volvo Cars','Volvo Cars'),ty:'factory',sec:'teknik',
  d:B('Bilfabriken och utvecklingscentret på Torslanda – tusentals jobb från robot till kalkyl.','The car plant and R&D centre at Torslanda: thousands of jobs, from robots to spreadsheets.'),
  j:['ingenjor','automation','kvalitet','cad','controller','inkop','ekonom','datasci','elektriker','projled','hr','systemvet']},
 {id:'volvogroup',x:429,y:185,n:B('Volvo Group','Volvo Group'),ty:'glass',sec:'teknik',
  d:B('Lastbilar, bussar och motorer. Huvudkontoret ligger i Göteborg.','Trucks, buses and engines. The head office is in Gothenburg.'),
  j:['ingenjor','cad','inkop','ekonom','ux','datasci','controller','hr','systemvet','projled']},
 {id:'skf',x:857,y:280,n:B('SKF','SKF'),ty:'factory',sec:'teknik',
  d:B('Kullager som sitter i allt från vindkraftverk till cyklar. Fabrik i Gamlestaden sedan 1907.','Bearings that sit in everything from wind turbines to bikes. A factory in Gamlestaden since 1907.'),
  j:['ingenjor','kvalitet','automation','inkop','controller','elektriker','drift','hr']},
 {id:'azn',x:812,y:604,n:B('AstraZeneca','AstraZeneca'),ty:'lab',sec:'forsk',
  d:B('Ett av företagets största forskningscenter i världen, där nya läkemedel tas fram.','One of the company\'s biggest research centres in the world, where new medicines are developed.'),
  j:['molbio','datasci','bma','ingenjor','ekonom','kvalitet','projled','inkop']},
 {id:'ericsson',x:506,y:257,n:B('Ericsson','Ericsson'),ty:'glass',sec:'teknik',
  d:B('Mobilnät och 5G. Mycket mjukvara, test och säkerhet.','Mobile networks and 5G. Lots of software, testing and security.'),
  j:['ingenjor','datasci','ux','itforens','systemvet','projled']},
 {id:'teknikkonsult',x:480,y:183,g:1,n:B('Teknikkonsultbolag','Engineering consultancy'),ty:'office',sec:'teknik',
  d:B('Företag som hyr ut ingenjörer till andra. Du hinner jobba med många olika projekt.','Companies that hire engineers out to others. You get to work on lots of different projects.'),
  j:['ingenjor','cad','medtek','drift','elektriker','projled','systemvet']},
 {id:'spelstudio',x:336,y:186,g:1,n:B('Spelstudio','Game studio'),ty:'studio',sec:'kultur',
  d:B('Små och stora studior som gör spel. Göteborg har en växande spelscen.','Small and large studios making games. Gothenburg has a growing games scene.'),
  j:['spelljud','ux','datasci']},
 {id:'appstudio',x:306,y:134,g:1,n:B('Appstudio','App studio'),ty:'studio',sec:'forsk',
  d:B('Byråer som bygger appar och webbtjänster åt andra företag.','Agencies that build apps and web services for other companies.'),
  j:['ux','beteende','datasci','systemvet']},
 {id:'gbgenergi',x:912,y:199,n:B('Göteborg Energi','Göteborg Energi'),ty:'power',sec:'hav',
  d:B('Värmer upp stora delar av stan med fjärrvärme och bygger ut el och vindkraft.','Heats large parts of the city with district heating and builds out power and wind.'),
  j:['drift','elektriker','vind','ingenjor']},
 {id:'vasttrafik',x:655,y:594,n:B('Västtrafik','Västtrafik'),ty:'transit',sec:'teknik',
  d:B('Kollektivtrafiken i hela Västra Götaland – spårvagnar, bussar och båtar.','Public transport in the whole region: trams, buses and boats.'),
  j:['trafik','beteende','ekonom','ux','projled','systemvet']},
 {id:'stadsbygg',x:907,y:253,g:1,n:B('Kommunens stadsbyggnadskontor','City planning office'),ty:'plan',sec:'hav',
  d:B('Här planeras nya bostadsområden, parker och gator.','Where new housing areas, parks and streets are planned.'),
  j:['landskap','trafik','utredare','ingenjor','projled']},
 {id:'hamn',x:93,y:190,n:B('Göteborgs Hamn','Port of Gothenburg'),ty:'port',sec:'hav',
  d:B('Skandinaviens största hamn. Fartyg, containrar och lotsar dygnet runt.','The biggest port in Scandinavia. Ships, containers and pilots around the clock.'),
  j:['lots','sjoing','vind','inkop']},
 {id:'tullverket',x:75,y:138,n:B('Tullverket','Swedish Customs'),ty:'agency',sec:'trygg',
  d:B('Kollar vad som kommer in och går ut ur landet – i hamnen, på flyget och på vägen.','Checks what comes into and leaves the country, at the port, airport and on the roads.'),
  j:['tull','itforens']},
 {id:'stena',x:438,y:463,n:B('Stena Line','Stena Line'),ty:'ferry',sec:'hav',
  d:B('Färjor till Danmark och Tyskland. Ett fartyg är som en liten flytande stad.','Ferries to Denmark and Germany. A ship is like a small floating town.'),
  j:['sjoing','kock','event','inkop']},
 {id:'polisen',x:689,y:433,n:B('Polisen Region Väst','Police Region West'),ty:'police',sec:'trygg',
  d:B('Polishuset vid Ernst Fontells plats. Härifrån styrs polisen i hela västra Sverige.','The police headquarters at Ernst Fontells plats, running policing for all of western Sweden.'),
  j:['polis','kriminaltek','itforens','tolk','utredare','psykolog','jurist']},
 {id:'kriminalvarden',x:767,y:456,n:B('Kriminalvården','Prison and Probation Service'),ty:'prison',sec:'trygg',
  d:B('Häktet i Göteborg och frivården – att hålla folk inlåsta och hjälpa dem att inte komma tillbaka.','The Gothenburg remand prison and probation: keeping people locked up and helping them not come back.'),
  j:['kriminalvard','behandl','psykolog','socionom']},
 {id:'tingsratt',x:826,y:359,n:B('Göteborgs tingsrätt','Gothenburg District Court'),ty:'court',sec:'trygg',
  d:B('Domstolen där brottmål och tvister avgörs. Tolkar behövs nästan varje dag.','The court where criminal cases and disputes are decided. Interpreters are needed almost every day.'),
  j:['tolk','utredare','ekonom','jurist']},
 {id:'raddning',x:876,y:353,n:B('Räddningstjänsten Storgöteborg','Greater Gothenburg Fire and Rescue'),ty:'fire',sec:'trygg',
  d:B('Brandstationer över hela stan. Bränder, trafikolyckor och att förebygga dem.','Fire stations all over the city. Fires, road accidents and preventing them.'),
  j:['brand','ambulans']},
 {id:'bank',x:604,y:408,n:B('Handelsbanken','Handelsbanken'),ty:'bank',sec:'pengar',
  d:B('En av de stora bankerna, med kontor och regionledning mitt i stan.','One of the big banks, with offices and regional management in the city centre.'),
  j:['ekonom','controller','datasci','lon','revisor','systemvet','jurist','hr']},
 {id:'revision',x:401,y:374,g:1,n:B('Revisionsbyrå','Audit firm'),ty:'office',sec:'pengar',
  d:B('Granskar att företagens siffror stämmer. De stora byråerna har kontor i Göteborg.','Checks that companies\' numbers add up. The big firms all have offices in Gothenburg.'),
  j:['revisor','ekonom','lon','controller']},
 {id:'skatteverket',x:514,y:607,n:B('Skatteverket','Swedish Tax Agency'),ty:'agency',sec:'pengar',
  d:B('Skatt, folkbokföring och ID-kort. Många ekonomer och utredare jobbar här.','Tax, population registration and ID cards. Lots of economists and investigators work here.'),
  j:['ekonom','utredare','revisor','lon','jurist','handlagg','systemvet']},
 {id:'gymnasieskola',x:905,y:78,g:1,n:B('Gymnasieskola','Upper secondary school'),ty:'school',sec:'skola',
  d:B('Som din egen skola. Lärare, specialpedagoger, kuratorer och studievägledare.','Like your own school. Teachers, special needs teachers, counsellors and careers advisers.'),
  j:['larare','spec','syv','yrkeslar','kurator']},
 {id:'grundskola',x:131,y:576,g:1,n:B('Grundskola','Compulsory school'),ty:'school',sec:'skola',
  d:B('Från förskoleklass till nian, med fritidshem efter skolan.','From pre-school class to year 9, with after-school care.'),
  j:['larare','spec','fritids','kurator']},
 {id:'gu',x:498,y:442,n:B('Göteborgs universitet','University of Gothenburg'),ty:'campus',sec:'forsk',
  d:B('Ett av Sveriges största universitet. Här utbildas lärare, psykologer och beteendevetare.','One of Sweden\'s biggest universities, training teachers, psychologists and behavioural scientists.'),
  j:['beteende','psykolog','folkh','utredare','syv','larare','molbio']},
 {id:'chalmers',x:600,y:575,n:B('Chalmers','Chalmers'),ty:'campus',sec:'teknik',
  d:B('Tekniska högskolan där många ingenjörer och arkitekter pluggar och forskar.','The technical university where many engineers and architects study and do research.'),
  j:['ingenjor','datasci','landskap','molbio']},
 {id:'social',x:372,y:501,g:1,n:B('Socialtjänsten','Social services'),ty:'social',sec:'social',
  d:B('Stöd till barn, familjer, äldre och den som har det tufft. Finns i varje stadsområde.','Support for children, families, older people and anyone having a hard time. In every district.'),
  j:['socionom','bistand','falt','behandl','handlagg']},
 {id:'fritidsgard',x:970,y:163,g:1,n:B('Fritidsgård','Youth centre'),ty:'youth',sec:'social',
  d:B('Ställe att hänga på efter skolan. Fältsekreterare och fritidsledare finns där ungdomar finns.','A place to hang out after school. Outreach workers and youth leaders go where young people are.'),
  j:['falt','fritids','socionom']},
 {id:'utredning',x:558,y:502,g:1,n:B('Kommunens utredningsenhet','City research unit'),ty:'office',sec:'forsk',
  d:B('Tar reda på vad som funkar – till exempel varför vissa unga slutar skolan, och vad som hjälper.','Finds out what works, for example why some young people drop out of school and what helps.'),
  j:['utredare','beteende','folkh','socionom']},
 {id:'universeum',x:786,y:554,n:B('Universeum','Universeum'),ty:'museum',sec:'hav',
  d:B('Vetenskapscenter med regnskog, haj-akvarium och massor av djur.','Science centre with a rainforest, a shark aquarium and lots of animals.'),
  j:['djur','event','molbio']},
 {id:'liseberg',x:719,y:594,n:B('Liseberg','Liseberg'),ty:'park',sec:'kultur',
  d:B('Nöjesparken. Bakom karusellerna: tekniker, eventfolk, kockar och ekonomer.','The amusement park. Behind the rides: technicians, event people, chefs and economists.'),
  j:['event','kock','elektriker','drift','ekonom','projled']},
 {id:'restaurang',x:308,y:445,g:1,n:B('Restaurang','Restaurant'),ty:'restaurant',sec:'kultur',
  d:B('Från foodtruck till finkrog. Göteborg har gott om båda.','From food trucks to fine dining. Gothenburg has plenty of both.'),
  j:['kock','event']},
 /* more buildings */
 {id:'advokat',x:580,y:626,g:1,n:B('Advokatbyrå','Law firm'),ty:'law',sec:'trygg',
  d:B('Jurister som hjälper företag och privatpersoner – med avtal, tvister och brottmål.','Lawyers who help companies and people with contracts, disputes and criminal cases.'),
  j:['jurist','hr','inkop']},
 {id:'forskola',x:964,y:62,g:1,n:B('Förskola','Preschool'),ty:'preschool',sec:'skola',
  d:B('För barn mellan 1 och 5 år. Det finns flera hundra förskolor i Göteborg.','For 1 to 5-year-olds. Gothenburg has several hundred preschools.'),
  j:['barnskot','fritids','spec']},
 {id:'fk',x:464,y:615,n:B('Försäkringskassan','Försäkringskassan'),ty:'agency',sec:'social',
  d:B('Betalar ut föräldrapenning, sjukpenning och bostadsbidrag – och utreder vem som har rätt till vad.','Pays out parental benefit, sickness benefit and housing allowance, and investigates who is entitled to what.'),
  j:['handlagg','jurist','utredare','systemvet']},
 {id:'migr',x:852,y:548,n:B('Migrationsverket','Migrationsverket'),ty:'agency',sec:'social',
  d:B('Prövar ansökningar om uppehållstillstånd och medborgarskap.','Decides on applications for residence permits and citizenship.'),
  j:['handlagg','jurist','tolk']},
 {id:'bygg',x:961,y:319,g:1,n:B('Byggföretag','Construction company'),ty:'site',sec:'teknik',
  d:B('Bygger hus, broar och tunnlar. Just nu grävs Västlänken under centrala Göteborg.','Builds homes, bridges and tunnels. Right now the Västlänken rail tunnel is being dug under central Gothenburg.'),
  j:['ingenjor','projled','elektriker','inkop']}
];
