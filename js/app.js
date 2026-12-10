// js/app.js: the app: state and saving, map, job page, day player, swipe, hobbies, scenarios, overview, gull, routing
{
const N = window.NS, A = window.ART, GM = window.GAMES;
const ALL = Object.assign({}, N.jobs, N.more);
Object.keys(ALL).forEach(id => { if(!ALL[id].art) ALL[id].art = id; });
/* days: most belong to one job; engineer branch days (N.dayJob) belong to Ingenjör */
const A7 = ['larare', 'socionom', 'lakare', 'ingenjor', 'polis', 'ekonom', 'beteende'];
const DJ = id => N.jobs[id] || (N.dayJob && N.dayJob[id] ? Object.assign({}, N.jobs[N.dayJob[id].base], N.dayJob[id]) : null);
const dayBase = id => N.dayJob && N.dayJob[id] ? N.dayJob[id].base : id;
const daysOf = jid => Object.keys(N.days).filter(d => dayBase(d) === jid);
const KEY = 'nh.v2', LKEY = 'nh.lang';
const XPL = [0, 40, 100, 180, 280, 400];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick = a => a[Math.floor(Math.random() * a.length)];
const stOf = id => N.stations.find(s => s.id === id);

/* ---------- language ---------- */
let LANG = 'sv';
try{ LANG = localStorage.getItem(LKEY) === 'en' ? 'en' : 'sv'; }catch(e){}
const MKEY = 'nh.map';
let MAPM = 'b';
try{ MAPM = localStorage.getItem(MKEY) === 'a' ? 'a' : 'b'; }catch(e){}
const RKEY = 'nh.routes';
let RTM = 'b';
try{ RTM = localStorage.getItem(RKEY) === 'a' ? 'a' : 'b'; }catch(e){}
const tx = v => v == null ? '' : (typeof v === 'object' && !Array.isArray(v) && 'sv' in v) ? v[LANG] : v;
const UI = {
 'nav.map':['Kartan','The map'],'nav.swipe':['Svep','Swipe'],'nav.hob':['Hobbys','Hobbies'],'nav.scen':['Scenarier','Scenarios'],'nav.over':['Översikt','Overview'],'nav.pet':['Din trut','Your gull'],
 'prof':['Profil','Profile'],'prof.lang':['Språk','Language'],'prof.name':['Din trut heter','Your gull is called'],'prof.rename':['Byt namn','Rename'],'prof.reset':['Börja om från noll','Start over from scratch'],'prof.sure':['Tryck igen för att radera allt','Tap again to erase everything'],'prof.badges':['Klistermärken','Stickers'],'prof.see':['Se truten','See your gull'],
 'map.t':['Kartan','The map'],'map.l':['Tryck på en hållplats för att se vem som jobbar där, eller välj ett jobb för att se alla ställen det finns på.','Tap a stop to see who works there, or pick a job to see every place it exists.'],
 'map.show':['Visa var jobbet finns','Show where a job is'],'map.all':['Alla','All'],'map.lg1':['Jobb du kan spela','Job you can play'],'map.lg2':['Arbetsplatser','Workplaces'],'map.lg3':['Lyser när det passar dig','Lights up when it fits you'],'map.lg4':['Här finns jobbet','The job is here'],
 'map.note':['Arbetsgivarna är placerade vid en hållplats i närheten och kartan är förenklad. Namnen är bara för orientering – ingen koppling till företagen.','Employers are placed at a nearby stop and the map is simplified. Names are for orientation only, with no affiliation.'],
 'map.start':['Börja här','Start here'],'map.startT':['Svep några jobb först så tänds hållplatserna som passar dig. Eller hoppa rakt in i en dag.','Swipe a few jobs first and the stops that fit you light up. Or jump straight into a day.'],'map.swipe':['Börja svepa','Start swiping'],'map.hob':['Lägg till hobbys','Add your hobbies'],'map.play':['Spela en dag','Play a day'],'map.done':['Klar','Done'],'map.more':['{0} jobb till','{0} more jobs'],'map.moreT':['Svep dem alla','Swipe them all'],
 'st.back':['Kartan','The map'],'st.line':['Linje {0}','Line {0}'],'st.who':['Här jobbar man på','Who works here'],'st.jobs':['Jobb vid hållplatsen','Jobs at this stop'],
 'j.play':['Spelbar dag','Playable day'],'j.gem':['Dold pärla','Hidden gem'],'j.ex':['Till exempel vid {0}','For example at {0}'],'j.also':['…men också vid','…but also at'],'j.exL':['Hållplatsen är bara ett exempel. Jobbet finns på många ställen:','The stop is just an example. This job is in many places:'],
 'j.pay':['Lön (ungefär)','Pay (approx.)'],'j.hours':['Arbetstider','Hours'],'j.way':['Vägen in','Way in'],'j.close':['Granne till','Next door to'],'j.closeP':['som du kan spela','which you can play'],
 'j.start':['Spela en dag som {0}','Play a day as {0}'],'j.cont':['Fortsätt dagen','Continue the day'],'j.ticket':['Se din biljett','See your ticket'],'j.showMap':['Visa på kartan','Show on the map'],
 'j.lines':['Linjerna in','Lines into this job'],'j.linesL':['Det finns aldrig bara en väg in. Gula hållplatser är andra chanser – där kan du byta linje senare. År 0 är när du tar studenten.','There is never only one way in. Yellow stops are second chances where you can switch lines later. Year 0 is when you finish gymnasiet.'],
 'j.need':['Du behöver','You need'],'j.y0':['Studenten','Graduation'],'j.yr':['+{0} år','+{0} yrs'],'j.sc':['Andra chans','Second chance'],
 'j.doors':['Två dörrar in till högskolan – alltid','Two doors into university, always'],'j.doorsT':['Du kommer in med betygen eller med högskoleprovet. Du kan söka med båda samtidigt och hamnar i den grupp där du står starkast. Högskoleprovet kan du skriva flera gånger – bästa resultatet räknas. Därför sitter båda dörrarna på samma hållplats.','You get in with your grades or with högskoleprovet (the university aptitude test). You can apply with both at once and compete where you are strongest. You can take the test several times: your best result counts. That\'s why both doors sit at the same stop.'],
 'j.dG':['Betyg','Grades'],'j.dH':['Högskoleprov','Aptitude test'],'j.dP':['Polisens tester','Police tests'],'j.pol':['Polisutbildningen har egen antagning. Betygen gör dig behörig – sen avgör tester och intervjuer.','Police education has its own admission. Grades make you eligible; then tests and interviews decide.'],
 'j.grades':['Betygskoll (demo)','Grades check (demo)'],'j.mv':['Ditt meritvärde','Your merit value'],'j.mvN':['Max är 22,5 (20 från betygen plus upp till 2,5 meritpoäng). Gränserna är påhittade exempel, inte riktiga siffror. Riktiga finns på antagning.se.','Max is 22.5 (20 from grades plus up to 2.5 merit points). The cut-offs are made-up examples, not real figures. Real ones are on antagning.se.'],
 'j.in':['In','In'],'j.polCut':['Polis: antagningen avgörs av tester och intervjuer, inte bara betyg.','Police: admission is decided by tests and interviews, not only grades.'],'j.below':['Under strecket? Kolla de gula andra-chans-hållplatserna: komvux, basår, högskoleprovet eller en annan linje in.','Below the line? Look at the yellow second-chance stops: komvux, a foundation year, the aptitude test or another line in.'],
 'j.nb':['Grannar till {0}','Next door to {0}'],'j.nbL':['Samma sorts jobb – fast färre har hört talas om dem.','Same kind of work, but fewer people have heard of them.'],
 'j.fcN':['Jobbutsikterna är demovärden i prototypen. En riktig version skulle använda Arbetsförmedlingens Yrkesbarometer, som är öppen data.','Job outlooks are demo values in this prototype. A real version would use Arbetsförmedlingen\'s Yrkesbarometer, which is open data.'],
 'j.payN':['Avrundad lön per månad före skatt, ungefär. Riktiga siffror finns hos SCB.','Rounded monthly pay before tax, approximate. Real figures are at Statistics Sweden (SCB).'],
 'fc.sun':['Många jobb','Many jobs'],'fc.cloud':['Viss konkurrens','Some competition'],'fc.crowded':['Trångt','Crowded'],
 'd.as':['En dag som {0}','A day as {0}'],'d.p':['Människor','People'],'d.h':['Händer','Hands'],'d.s':['Skärm','Screen'],'d.e':['Energi','Energy'],'d.next':['Vidare','Next'],'d.end':['Avsluta dagen','End the day'],
 'd.try':['Testa jobbet','Try the job'],'d.drag':['Du kan också dra och släppa.','You can also drag and drop.'],'d.youDo':['Du gör redan det här när du','You already do this when you'],'d.go':['Kör!','Let\'s go!'],'d.pro':['Så tänker ett proffs','How a pro thinks'],'d.feel':['Hur kändes det?','How did that feel?'],'d.f0':['Inte min grej','Not my thing'],'d.f1':['Helt okej','It was okay'],'d.f2':['Det här var kul','That was fun'],'d.noScore':['Inga poäng. Det här är bara för dig.','No score. This is just for you.'],
 'd.rateQ':['Skulle du vilja jobba som {0}?','Would you want to work as {0}?'],'d.r1':['Nej tack','No thanks'],'d.r2':['Tveksamt','Doubtful'],'d.r3':['Kanske','Maybe'],'d.r4':['Gärna','Sure'],'d.r5':['Ja, direkt!','Yes, right now!'],'d.over':['Dagen är slut!','That\'s the day!'],
 'd.tk':['Enkelbiljett','Single ticket'],'d.tkSub':['En dag som {0}','A day as {0}'],'d.made':['Dagen var gjord av','The day was made of'],'d.eLeft':['Energi kvar','Energy left'],'d.tst':['Test: {0}','Taster: {0}'],'d.lines':['Linjer in','Lines in'],'d.out':['Utsikter (demo)','Outlook (demo)'],'d.gear':['Ny grej till truten','New gear for the gull'],'d.rating':['Ditt betyg','Your rating'],
 'd.l2':['Du gillade de flesta testerna. Värt att lägga märke till.','You enjoyed most of the tasters. Worth noticing.'],'d.l1':['Ett test klickade. Kolla grannjobben – de använder samma sorts tänkande.','One taster clicked. Look at the jobs next door: they use the same kind of thinking.'],'d.l0':['Inte din grej? Bra att veta. Grannjobben funkar ganska annorlunda.','Not your thing? Useful to know. The jobs next door work quite differently.'],
 'd.seeLines':['Linjer in och grannjobb','Lines in and jobs next door'],'d.again':['Spela igen','Play again'],'d.stamp':['GODKÄND','VALID'],
 'sw.t':['Svep din framtid','Swipe your future'],'sw.l':['{0} jobb, ca fem minuter. Höger = kanske jag, vänster = nej tack.','{0} jobs, about five minutes. Right = maybe me, left = no thanks.'],
 'sw.c':['{0} av {1} svepta','{0} of {1} swiped'],'sw.k':['Piltangenterna funkar också.','Arrow keys work too.'],'sw.y':['Japp','Into it'],'sw.n':['Nej','Nope'],'sw.done':['Leken är slut!','Deck done!'],'sw.doneT':['Kartan lyser nu där du kanske passar. Dina bästa matchningar:','The map now lights up where you might fit. Your top matches:'],'sw.map':['Se kartan','See the map'],'sw.again':['Svep igen','Swipe again'],
 'sw.p1':['Du väljer hela tiden jobb med {0}','You keep picking jobs with {0}'],'sw.p2':[', och skippar de som handlar om {0}',', and skipping ones built around {0}'],'sw.p3':[' På väg som kanske passar: {0}.',' Coming up that might fit: {0}.'],'and':[' och ',' and '],
 'h.t':['Dina hobbys är redan skills','Your hobbies are already skills'],'h.l':['Tryck på allt du gör utanför skolan – även det som inte känns "nyttigt".','Tap everything you do outside school, even the stuff that doesn\'t feel "useful".'],
 'h.shows':['Visar redan','Already shows'],'h.up':['Nivå upp','Level up'],'h.jobs':['Jobb som använder det','Jobs that use it'],'h.none':['Inget valt än. Att ta hand om syskon räknas. Gaming också.','Nothing picked yet. Looking after siblings counts. So does gaming.'],'h.learn':['Jag lärde mig: {0}.','I learned: {0}.'],'h.joke':['skämt, typ','sort of a joke'],
 's.t':['Vad gör du?','What would you do?'],'s.l':['Åtta vardagslägen, inga rätta svar – bara vad du dras mot.','Eight everyday situations, no right answers – just what you lean towards.'],
 's.of':['{0} av {1}','{0} of {1}'],'s.mix':['Din intressemix','Your interest mix'],'s.mixSo':['Din intressemix hittills','Your interest mix so far'],'s.mixL':['Byggd av allt du gör här: svep, hobbys, dagar och scenarierna. Den bygger på RIASEC, en modell som studie- och yrkesvägledare använder. Det är en mix, inte en etikett – och den ändras.','Built from everything you do here: swipes, hobbies, days and these scenarios. It\'s based on RIASEC, a model career counsellors use. It\'s a mix, not a label, and it will change.'],
 's.pull':['Starkast drag: {0} ({1}) och {2} ({3}).','Strongest pull: {0} ({1}) and {2} ({3}).'],'s.redo':['Gör scenarierna igen','Do the scenarios again'],
 'o.t':['Översikt','Overview'],'o.l':['Alla jobb: vad du svept, vilka dagar du spelat och hur bra de passar dig.','Every job: what you swiped, which days you played and how well they fit you.'],
 'o.all':['Alla','All'],'o.ns':['Inte svepta','Not swiped'],'o.lk':['Gillade','Liked'],'o.pa':['Nej tack','Passed'],'o.vi':['Besökta','Visited'],'o.nv':['Inte besökta','Not visited'],'o.pl':['Spelbara','Playable'],'o.sFit':['Bäst match först','Best fit first'],'o.sAz':['A–Ö','A–Z'],'o.sort':['Sortera','Sort'],
 'o.fit':['Passar dig','Fits you'],'o.little':['För lite data','Not enough data'],'o.y':['Gillad','Liked'],'o.n':['Nej tack','Passed'],'o.x':['Inte svept','Not swiped'],'o.seen':['Besökt','Visited'],'o.day':['Dag spelad','Day played'],'o.notSeen':['Inte besökt','Not visited'],
 'o.stats':['{0} av {1} svepta · {2} av {3} dagar spelade · {4} besökta','{0} of {1} swiped · {2} of {3} days played · {4} visited'],'o.empty':['Inga jobb matchar filtret.','No jobs match this filter.'],'o.help':['Matchningen räknas fram av dina svep, hobbys, scenarier, tester och betyg på dagarna.','The fit is worked out from your swipes, hobbies, scenarios, tasters and day ratings.'],
 'p.lvl':['Nivå {0}: {1}','Level {0}: {1}'],'p.next':['{0} XP till nästa nivå.','{0} XP to the next level.'],'p.adult':[' Vuxna fjädrar på nivå 3.',' Adult feathers at level 3.'],'p.max':['Maxnivå. Legend.','Max level. Legend.'],'p.gear':['Grejer','Gear'],'p.gearN':['Spela klart en dag eller lägg till hobbys för att låsa upp mer.','Finish a day or add hobbies to unlock more.'],
 'p.lit':['Hållplatser som tänds för dig','Stops lighting up for you'],'p.litN':['Svep, lägg till hobbys eller spela en dag så dyker dina bästa hållplatser upp här.','Swipe, add hobbies or play a day and your best stops appear here.'],'p.poke':['Peta på truten','Poke your gull'],
 'p.mT':['En trut har landat på din spårvagn.','A gull just landed on your tram.'],'p.mX':['Den tänker inte gå. Den är din nu. Den växer när du utforskar jobb – och den har åsikter.','It won\'t leave. It\'s yours now. It grows as you explore jobs, and it has opinions.'],'p.mN':['Döp din trut','Name your gull'],'p.mB':['Det heter den','That\'s its name'],
 'p.hi':['Hej. Jag heter {0}. Jag gillar räkmackor och att döma. Börja med att svepa.','Hi. I\'m {0}. I like prawn sandwiches and judging. Start with Swipe.'],'p.newGear':['Ny grej: {0}. Jag ser fantastisk ut.','New gear: {0}. I look incredible.'],'p.look':['Ja. Det här är min look nu.','Yes. This is my look now.'],'p.naked':['Naken. Befriande.','Naked. Liberating.'],'p.now':[' Jag är nu: {0}.',' I\'m now: {0}.'],'p.badge':['Nytt klistermärke: {0}!','New sticker: {0}!'],'p.badgesN':['{0} av {1}','{0} of {1}'],
 'map.lB':['Varje byggnad är en arbetsplats. Peka på en för att se vilka jobb som finns där – eller välj ett jobb och se var det finns.','Every building is a workplace. Point at one to see which jobs are there, or pick a job to see where it exists.'],
 'map.lgB1':['Arbetsplats – peka för att se jobben','Workplace – point at it to see the jobs'],'map.lgB3':['Lyser när det passar dig','Lights up when it fits you'],'map.lgB4':['Här finns jobbet','The job is here'],
 'map.noteB':['Byggnaderna är förenklade och placerade ungefär. Riktiga namn är bara för orientering – ingen koppling till företagen. Byggnader utan företagsnamn är exempel på en sorts arbetsplats som finns på många ställen.','Buildings are simplified and roughly placed. Real names are for orientation only, with no affiliation. Buildings without a company name are examples of a kind of workplace found in many places.'],
 'wp.near':['Nära {0}','Near {0}'],'wp.gen':['Exempel','Example'],'wp.genL':['En sorts arbetsplats – det finns många sådana i stan.','A kind of workplace – there are lots of these around the city.'],'wp.realL':['Namnet är bara för orientering. Ingen koppling till företaget.','The name is for orientation only, with no affiliation.'],
 'wp.more':['+{0} till','+{0} more'],'wp.open':['Klicka för att se alla jobb','Click to see all the jobs'],'wp.tap':['Tryck igen för att öppna','Tap again to open'],'wp.jobs':['Jobb här','Jobs here'],'wp.jobsL':['{0} olika jobb på den här arbetsplatsen. Tryck på ett för att läsa mer.','{0} different jobs at this workplace. Tap one to read more.'],
 'map.startTB':['Svep några jobb först så tänds byggnaderna som passar dig. Eller hoppa rakt in i en dag.','Swipe a few jobs first and the buildings that fit you light up. Or jump straight into a day.'],
 'j.exB':['Till exempel på {0}','For example at {0}'],'j.alsoB':['…men också på','…but also at'],
 'prof.map':['Kartvy','Map view'],'prof.mapB':['Byggnader','Buildings'],'prof.mapA':['Hållplatser','Stops'],
 'loading':['Laddar kartan…','Loading the map…'],
 'j.ticketS':['klar','done'],'j.contS':['fortsätt','continue'],'j.dHs':['Högskole\u00adprov','Aptitude test'],
 'rp.t':['Vägar in','Ways in'],'rp.l':['Som en reseplanerare: välj var du står, se hur lång resan är och var du kan byta. Tryck på en resa för alla hållplatser. År 0 är när du tar studenten.','Like a journey planner: pick where you are now, see how long the trip takes and where you can change. Tap a trip for every stop. Year 0 is when you finish upper secondary.'],
 'rp.doors':['Två dörrar in till högskolan – alltid.','Two doors into university, always.'],'rp.doorsT':['Du kommer in med betygen eller med högskoleprovet. Du kan söka med båda samtidigt, och provet kan du skriva flera gånger.','You get in with your grades or with the aptitude test (högskoleprovet). You can apply with both at once, and you can take the test several times.'],
 'rp.from':['Jag…','I…'],'rp.s_have':['har rätt kurser','have the right courses'],'rp.s_miss':['saknar några kurser','am missing some courses'],'rp.s_work':['vill jobba först','want to work first'],
 'rp.y0':['Studenten','Graduation'],'rp.yr':['år {0}','year {0}'],'rp.ca':['ca {0} år','about {0} yrs'],'rp.byten':['{0} byten','{0} changes'],'rp.byte1':['1 byte','1 change'],
 'rp.common':['Vanligast','Most common'],'rp.fast':['Snabbast','Fastest'],'rp.twoD':['betyg eller högskoleprov','grades or aptitude test'],
 'rp.ty_study':['Plugga','Study'],'rp.ty_work':['Jobba','Work'],'rp.ty_prep':['Komvux/basår','Komvux/foundation'],'rp.ty_abroad':['Utomlands','Abroad'],
 'pv.t':['Samma utbildning, andra dörrar','Same training, other doors'],'pv.l':['En bonus: om du pluggar {0} kan du också bli…','A bonus: if you study {0}, you could also become…'],'pv.e0':['Inget extra','Nothing extra'],'pv.e1':['Lite extra','A little extra'],'pv.e2':['Påbyggnad','Further study'],
 'br.t':['Olika sorters ingenjörer','Different kinds of engineer'],'br.l':['Ingenjör är inte ett jobb utan många. Samma start – matte och fysik – men väldigt olika vardagar. Tre av dem kan du spela.','Engineer isn\'t one job but many. The same start (maths and physics), but very different days. You can play three of them.'],'br.play':['Spela en dag','Play a day'],'br.read':['Läs mer','Read more'],
 'prof.rt':['Vägar in','Ways in'],'prof.rtB':['Version B','Version B'],'prof.rtA':['Version A','Version A']
};
const t = (k, a) => { let s = (UI[k] || [k, k])[LANG === 'en' ? 1 : 0]; if(a != null) [].concat(a).forEach((v, i) => { s = s.split('{' + i + '}').join(v); }); return s; };

/* ---------- state ---------- */
const fresh = () => ({name:'', xp:0, r:{R:0,I:0,A:0,S:0,E:0,C:0}, lk:{}, nk:{}, sw:{}, hob:[], sc:{}, days:{}, rate:{}, enj:{}, seen:{}, gear:['rakmacka'], eq:{hold:'rakmacka'}, mood:'smug', last:'', badges:[]});
let S = fresh();
const doneOf = jid => daysOf(jid).some(d => S.days[d] && S.days[d].done);
const rateOf = jid => Math.max(0, ...daysOf(jid).map(d => S.rate[d] || 0));
function load(d){
  let o = d && d.S;
  if(!o){ try{ o = JSON.parse(localStorage.getItem(KEY) || 'null'); }catch(e){ o = null; } }
  if(o && typeof o === 'object') S = Object.assign(fresh(), o);
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }

/* ---------- profile and fit ---------- */
const W3 = i => i === 0 ? 1 : i === 1 ? .6 : .35;
function addR(letters, w){ [...letters].forEach((L, i) => { if(S.r[L] != null) S.r[L] += w * W3(i); }); }
const evidence = () => Object.values(S.r).reduce((a, b) => a + Math.max(0, b), 0);
function fit(id){
  const j = ALL[id], v = {R:0,I:0,A:0,S:0,E:0,C:0};
  [...j.r].forEach((L, i) => v[L] += W3(i));
  let dot = 0, n1 = 0, n2 = 0;
  for(const L in v){ const p = Math.max(0, S.r[L]); dot += p * v[L]; n1 += p * p; n2 += v[L] * v[L]; }
  const cos = n1 ? dot / Math.sqrt(n1 * n2) : 0;
  let st = 0; j.s.forEach(tg => { const l = S.lk[tg] || 0, n = S.nk[tg] || 0; st += (l - n) / (l + n + 2); }); st /= j.s.length;
  let f = .7 * cos + .3 * (st + 1) / 2;
  if(S.sw[id] === 1) f += .12; if(S.sw[id] === 0) f -= .2;
  const rt = rateOf(id); if(rt) f += (rt - 3) * .07;
  const tsr = daysOf(id).reduce((a, d) => a.concat(N.days[d].steps.filter(s => s.tsr).map(s => S.enj[s.tsr])), []).filter(x => x != null);
  if(tsr.length) f += (tsr.reduce((a, b) => a + b, 0) / tsr.length - 1) * .06;
  return Math.max(0, Math.min(1, f));
}
const topJobs = n => Object.keys(ALL).map(id => [id, fit(id)]).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]);
function litStations(){ if(evidence() < 5) return new Set(); const s = new Set(); topJobs(7).forEach(id => s.add(ALL[id].at[0])); return s; }

/* ---------- xp, gear, badges, gull talk ---------- */
const lvl = () => { let l = 0; XPL.forEach((x, i) => { if(S.xp >= x) l = i; }); return l; };
function gain(n){
  const b = lvl(); S.xp += n; const a = lvl();
  if(a > b){ if(a >= 3) unlock('beanie', true); if(a >= 4) unlock('shades', true); say(pick(tx(N.petLines.level)) + t('p.now', tx(N.levels[a])), 'proud'); }
}
function unlock(g, quiet){ if(!N.gear[g] || S.gear.includes(g)) return; S.gear.push(g); S.eq[N.gear[g].slot] = g; if(!quiet) say(t('p.newGear', tx(N.gear[g].n)), 'proud'); }
function award(id){
  if(S.badges.includes(id)) return; const b = N.badges.find(x => x.id === id); if(!b) return;
  S.badges.push(id); save(); setTimeout(() => { sticker(b); say(t('p.badge', tx(b.n)), 'happy'); }, 900);
}
function checkBadges(){
  const sw = Object.keys(S.sw).length, days = Object.keys(N.days).filter(k => S.days[k] && S.days[k].done).length;
  if(sw >= 1) award('swipe1'); if(sw >= 25) award('swipe25'); if(sw >= Object.keys(ALL).length) award('swipeall');
  if(S.hob.length >= 3) award('hob3'); if(Object.keys(S.sc).length >= N.scenarios.length) award('scen');
  if(days >= 1) award('day1'); if(days >= 3) award('day3'); if(days >= Object.keys(N.days).length) award('day7');
  if(Object.keys(S.sw).some(k => S.sw[k] === 1 && ALL[k].gem)) award('gem');
}
const gullSVG = (mood, mini) => A.gull({adult:lvl() >= 2, eq:S.eq, mood:mood || S.mood, mini:mini});
const ptitle = (title, line, extra) => '<header class="ptitle"><h2 class="h2">' + title + '</h2>' + (line ? '<p>' + line + '</p>' : '') + (extra || '') + '</header>';
let tT;
function say(text, mood){
  if(!text) return;
  S.last = text; if(mood) S.mood = mood; save();
  const tt = $('#toast'); tt.innerHTML = '<span></span>'; tt.lastChild.textContent = text;
  tt.classList.remove('on'); void tt.offsetWidth; tt.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => tt.classList.remove('on'), 4200);
  renderSide(); renderMini();
  const f = document.querySelector('#mini .ring'); if(f){ f.classList.remove('hop'); void f.getBoundingClientRect(); f.classList.add('hop'); }
}
function sticker(b){
  const d = document.createElement('div'); d.className = 'stk'; d.innerHTML = badgeHTML(b, true) + '<b></b>'; d.lastChild.textContent = tx(b.n);
  document.body.appendChild(d); setTimeout(() => d.remove(), 2600);
}
const badgeHTML = (b, got) => '<span class="badge' + (got ? '' : ' off') + '" style="--bc:' + b.c + '"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="' + A.star(30, 30, 27, 12) + '" fill="var(--bc)"/><circle cx="30" cy="30" r="17" fill="#fff"/><path d="' + A.star(30, 30, 11, 5) + '" fill="var(--bc)"/></svg></span>';
function confetti(host){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = ['#ff5a4e', '#f5c842', '#2c62e3', '#14b37d', '#e2558f', '#7b56e2'];
  let h = ''; for(let i = 0; i < 22; i++) h += '<i style="left:' + (i * 37 % 100) + '%;background:' + cols[i % 6] + ';animation-delay:' + (i % 9) * .05 + 's;--dx:' + ((i * 53 % 80) - 40) + 'px;--rot:' + (i * 97 % 360) + 'deg"></i>';
  box.innerHTML = h; document.body.appendChild(box); setTimeout(() => box.remove(), 2200);
  void host;
}

/* ---------- small pieces ---------- */
const ic = (k, c) => A.icon(k, c);
const sec = j => N.sectors[j.sec];
const thumb = (id, cls) => { const j = ALL[id] || DJ(id), s = sec(j); return '<span class="th' + (cls ? ' ' + cls : '') + '" style="--sc:' + s.c + ';--sd:' + s.d + '">' + A.job(j.art, j.sec) + '</span>'; };
const fcChip = k => '<span class="chip fc" title="' + esc(t('j.fcN')) + '">' + A.fc[k] + t('fc.' + k) + '</span>';
const gemChip = () => '<span class="chip gem">' + ic('star') + t('j.gem') + '</span>';
function jcard(id){
  const j = ALL[id], anchor = !!N.jobs[id];
  return '<a class="jc" href="#job-' + id + '" style="--sc:' + sec(j).c + '">' + thumb(id) + '<span class="jct"><b>' + esc(j.t) + '</b><small>' + esc(tx(j.sub)) + '</small><span class="jcd">' + esc(tx(j.does)) + '</span><span class="meta">' + fcChip(j.fc) + (anchor ? '<span class="chip play">' + ic('play') + t('j.play') + '</span>' : '') + (j.gem ? gemChip() : '') + '</span></span></a>';
}

/* ---------- views ---------- */
let V = 'map', TIM = [];
function clearTimers(){ TIM.forEach(x => { clearInterval(x); clearTimeout(x); }); TIM = []; }
function route(){
  clearTimers(); TIP = null;
  { const tt = $('#toast'); if(tt) tt.classList.remove('on'); }
  const h = (location.hash || '#map').slice(1);
  const [v, ...rest] = h.split('-'); const arg = rest.join('-');
  V = v;
  document.querySelectorAll('[data-v]').forEach(a => { const on = a.dataset.v === v || (a.dataset.v === 'map' && (v === 'st' || v === 'wp' || v === 'job' || v === 'day')); if(on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const view = $('#view');
  if(v === 'swipe') view.innerHTML = vSwipe();
  else if(v === 'hobbies') view.innerHTML = vHobbies();
  else if(v === 'scenarios') view.innerHTML = vScen();
  else if(v === 'overview') view.innerHTML = vOver();
  else if(v === 'pet') view.innerHTML = sideHTML(true);
  else if(v === 'st' && stOf(arg)) view.innerHTML = vStation(arg);
  else if(v === 'wp' && wpOf(arg)) view.innerHTML = vWP(arg);
  else if(v === 'job' && ALL[arg]){ S.seen[arg] = 1; save(); view.innerHTML = vJob(arg); }
  else if(v === 'day' && N.days[arg]) view.innerHTML = vDay(arg);
  else { V = 'map'; view.innerHTML = MAPM === 'b' ? vMapB(ALL[arg] ? arg : null) : vMap(ALL[arg] ? arg : null); centerMap(); }
  if(V === 'swipe') bindSwipe();
  if(V === 'job') bindCalc();
  if(V === 'day') bindDay(arg);
  document.body.dataset.view = V;
  window.scrollTo(0, 0);
}

/* map */
function mapSVG(hl){
  const lit = litStations(), P = id => stOf(id), at = hl ? new Set(ALL[hl].at) : null, hc = hl ? sec(ALL[hl]).c : null;
  let s = '<svg viewBox="0 0 1000 700" role="img" aria-label="' + esc(t('map.t')) + '">';
  s += '<rect width="1000" height="700" fill="var(--land)"/>';
  s += '<path d="M0 0 L858 0 C848 120 838 205 786 242 C730 280 650 292 560 298 C450 304 350 290 250 304 C160 316 80 312 0 318Z" fill="var(--land2)"/>';
  s += '<rect x="0" y="0" width="34" height="700" fill="var(--water)"/><g fill="var(--land2)"><ellipse cx="18" cy="420" rx="14" ry="22"/><ellipse cx="22" cy="520" rx="10" ry="16"/><ellipse cx="14" cy="610" rx="12" ry="18"/></g>';
  s += '<path d="M860 -10 C850 120 840 205 788 245 C732 284 652 297 560 303 C450 309 350 295 250 309 C160 321 80 317 0 323" fill="none" stroke="var(--water)" stroke-width="46" stroke-linecap="round"/>';
  s += '<text x="300" y="86" class="area">Hisingen</text><text x="250" y="318" class="river">Göta älv</text><text x="40" y="690" class="river">Kattegatt</text>';
  N.lines.forEach((L, li) => { const off = (li % 3 - 1) * 3; s += '<polyline points="' + L.p.map(id => (P(id).x + off) + ',' + (P(id).y + off)).join(' ') + '" fill="none" stroke="' + L.c + '" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="' + (hl ? .35 : .95) + '"/>'; });
  N.stations.forEach(st => {
    const an = A7.find(k => N.jobs[k].at[0] === st.id), done = an && doneOf(an), here = at && at.has(st.id);
    const tx0 = st.x + (st.lx || 0), ty = st.y + (st.ly || 0), ta = st.ta || 'middle';
    s += '<g class="st' + (at && !here ? ' dim' : '') + '" tabindex="0" role="link" data-st="' + st.id + '" aria-label="' + esc(st.name + (an ? ', ' + N.jobs[an].t : '')) + '">';
    if(here) s += '<circle cx="' + st.x + '" cy="' + st.y + '" r="30" fill="' + hc + '" opacity=".35" class="ping"/>';
    else if(!at && lit.has(st.id)) s += '<circle cx="' + st.x + '" cy="' + st.y + '" r="' + (an ? 31 : 25) + '" fill="#f5c842" opacity=".7"/>';
    s += '<circle cx="' + st.x + '" cy="' + st.y + '" r="30" fill="transparent"/>';
    s += '<circle class="dot" cx="' + st.x + '" cy="' + st.y + '" r="' + (here ? 18 : an ? 16 : 11) + '" fill="' + (here ? hc : 'var(--stop)') + '" stroke="var(--ink)" stroke-width="' + (an ? 6 : 4.5) + '"/>';
    if(done) s += '<circle cx="' + st.x + '" cy="' + st.y + '" r="7" fill="#14b37d"/>';
    if(here) s += '<circle cx="' + st.x + '" cy="' + st.y + '" r="7" fill="#fff"/>';
    s += '<text x="' + tx0 + '" y="' + ty + '" text-anchor="' + ta + '">' + esc(st.name) + '</text>';
    if(an) s += '<text class="jt" x="' + tx0 + '" y="' + (ty + (st.ly > 0 ? 23 : -25)) + '" text-anchor="' + ta + '">' + esc(N.jobs[an].t) + '</text>';
    s += '</g>';
  });
  return s + '</svg>';
}
function vMap(hl){
  const ev = evidence();
  let h = ptitle(t('map.t'), t('map.l'));
  h += '<div class="jobpick" role="group" aria-label="' + esc(t('map.show')) + '"><span class="lab">' + ic('pin') + t('map.show') + '</span><div class="chips scr"><a class="chip pk' + (!hl ? ' on' : '') + '" href="#map">' + t('map.all') + '</a>' + A7.map(id => '<a class="chip pk' + (hl === id ? ' on' : '') + '" href="#map-' + id + '" style="--sc:' + sec(N.jobs[id]).c + '">' + esc(N.jobs[id].t) + '</a>').join('') + (hl && !A7.includes(hl) ? '<a class="chip pk on" href="#map-' + hl + '">' + esc(ALL[hl].t) + '</a>' : '') + '</div></div>';
  h += '<div class="mapwrap" id="mapwrap">' + mapSVG(hl) + '</div>';
  h += '<div class="legend">' + (hl ? '<span><i class="lg" style="background:' + sec(ALL[hl]).c + '"></i>' + t('map.lg4') + '</span>' : '<span><i class="lg an"></i>' + t('map.lg1') + '</span><span><i class="lg"></i>' + t('map.lg2') + '</span><span><i class="lg lit"></i>' + t('map.lg3') + '</span>') + '</div>';
  if(hl) h += '<div class="hlcard">' + jcard(hl) + '</div>';
  h += '<p class="note">' + t('map.note') + '</p>';
  h += '<section class="sec"><h2 class="h2">' + (ev < 5 ? t('map.start') : t('map.play')) + '</h2>';
  if(ev < 5) h += '<p class="muted">' + t('map.startT') + '</p><div class="cta"><a class="btn pri" href="#swipe">' + ic('cards') + t('map.swipe') + '</a><a class="btn" href="#hobbies">' + ic('star') + t('map.hob') + '</a></div>';
  h += '<div class="starter">' + Object.keys(N.jobs).map((id, i) => { const j = N.jobs[id], dn = doneOf(id); return '<a href="#job-' + id + '" class="stc' + (dn ? ' done' : '') + '" style="--sc:' + sec(j).c + ';--sd:' + sec(j).d + ';--tilt:' + ((i % 3) - 1) * .8 + 'deg">' + thumb(id) + '<b>' + esc(j.t) + '</b><span>' + esc(tx(j.sub)) + '</span>' + (dn ? '<em>' + ic('check') + t('map.done') + '</em>' : '') + '</a>'; }).join('') + '<a href="#swipe" class="stc more"><span class="th">' + ic('cards') + '</span><b>' + t('map.more', Object.keys(ALL).length) + '</b><span>' + t('map.moreT') + '</span></a></div></section>';
  return h;
}
function centerMap(){ const w = $('#mapwrap'); if(w && w.scrollWidth > w.clientWidth) w.scrollLeft = (w.scrollWidth - w.clientWidth) / 2; }

/* ---------- map mode B: workplaces as small buildings ---------- */
const WPS = N.workplaces || [];
const wpOf = id => WPS.find(w => w.id === id);
const wpsFor = id => WPS.filter(w => w.j.includes(id)).sort((a, b) => ((a.g ? 1 : 0) - (b.g ? 1 : 0)) || (a.j.indexOf(id) - b.j.indexOf(id)));
(function checkCoverage(){
  const bad = []; WPS.forEach(w => w.j.forEach(k => { if(!ALL[k]) bad.push(w.id + ':' + k); }));
  const unc = Object.keys(ALL).filter(k => !WPS.some(w => w.j.includes(k)));
  console.assert(!bad.length && !unc.length, 'Workplace coverage failed. Unknown jobs: ' + bad.join(', ') + ' Jobs without a workplace: ' + unc.join(', '));
  window.NH_COVERAGE = {workplaces: WPS.length, jobs: Object.keys(ALL).length, uncovered: unc, unknown: bad};
})();
function litWPs(){ if(evidence() < 5) return new Set(); const top = topJobs(3), s = new Set(); WPS.forEach(w => { if(top.some(id => w.j.includes(id))) s.add(w.id); }); return s; }
function mapSVGB(hl){
  const P = id => stOf(id), hc = hl ? sec(ALL[hl]).c : null, lit = hl ? new Set() : litWPs();
  let s = '<svg viewBox="0 0 1000 700" role="group" aria-label="' + esc(t('map.t')) + '">';
  s += '<rect width="1000" height="700" fill="var(--land)"/>';
  s += '<path d="M0 0 L858 0 C848 120 838 205 786 242 C730 280 650 292 560 298 C450 304 350 290 250 304 C160 316 80 312 0 318Z" fill="var(--land2)"/>';
  s += '<rect x="0" y="0" width="34" height="700" fill="var(--water)"/><g fill="var(--land2)"><ellipse cx="18" cy="420" rx="14" ry="22"/><ellipse cx="22" cy="520" rx="10" ry="16"/><ellipse cx="14" cy="610" rx="12" ry="18"/></g>';
  s += '<path d="M860 -10 C850 120 840 205 788 245 C732 284 652 297 560 303 C450 309 350 295 250 309 C160 321 80 317 0 323" fill="none" stroke="var(--water)" stroke-width="46" stroke-linecap="round"/>';
  s += '<text x="300" y="86" class="area">Hisingen</text><text x="250" y="318" class="river">Göta älv</text><text x="40" y="690" class="river">Kattegatt</text>';
  s += '<g class="bline">';
  N.lines.forEach((L, li) => { const off = (li % 3 - 1) * 3; s += '<polyline points="' + L.p.map(id => (P(id).x + off) + ',' + (P(id).y + off)).join(' ') + '" fill="none" stroke="' + L.c + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'; });
  s += '</g><g class="bstops" aria-hidden="true">';
  N.stations.forEach(st => { const tx0 = st.x + (st.lx || 0), ty = st.y + (st.ly || 0), ta = st.ta || 'middle'; s += '<circle cx="' + st.x + '" cy="' + st.y + '" r="6.5" fill="var(--stop)" stroke="var(--mute)" stroke-width="3"/><text x="' + tx0 + '" y="' + (ty - (st.ly > 0 ? 4 : -2)) + '" text-anchor="' + ta + '">' + esc(st.name) + '</text>'; });
  s += '</g><g class="wps">';
  WPS.slice().sort((a, b) => a.y - b.y).forEach(w => {
    const here = hl && w.j.includes(hl);
    s += '<g class="wp' + (hl && !here ? ' dim' : '') + (here ? ' here' : '') + (lit.has(w.id) ? ' lit' : '') + '" tabindex="0" role="link" data-wp="' + w.id + '" aria-label="' + esc(tx(w.n) + ': ' + w.j.map(k => ALL[k].t).join(', ')) + '">';
    if(here) s += '<circle class="ping" cx="' + w.x + '" cy="' + (w.y + 2) + '" r="30" fill="' + hc + '" opacity=".35"/><circle cx="' + w.x + '" cy="' + (w.y + 2) + '" r="29" fill="none" stroke="' + hc + '" stroke-width="3.5"/>';
    else if(lit.has(w.id)) s += '<circle cx="' + w.x + '" cy="' + (w.y + 2) + '" r="29" fill="#f5c842" opacity=".55"/>';
    s += '<rect class="hit" x="' + (w.x - 25) + '" y="' + (w.y - 25) + '" width="50" height="50" rx="10" fill="transparent"/>';
    s += '<g class="b"><svg x="' + (w.x - 23) + '" y="' + (w.y - 25) + '" width="46" height="46" viewBox="0 0 60 60" overflow="visible">' + A.bldG(w.ty, w.sec) + '</svg></g>';
    s += '</g>';
  });
  return s + '</g></svg>';
}
function vMapB(hl){
  const ev = evidence();
  let h = ptitle(t('map.t'), t('map.lB'));
  h += '<div class="jobpick" role="group" aria-label="' + esc(t('map.show')) + '"><span class="lab">' + ic('pin') + t('map.show') + '</span><div class="chips scr"><a class="chip pk' + (!hl ? ' on' : '') + '" href="#map">' + t('map.all') + '</a>' + Object.keys(N.jobs).map(id => '<a class="chip pk' + (hl === id ? ' on' : '') + '" href="#map-' + id + '" style="--sc:' + sec(N.jobs[id]).c + '">' + esc(N.jobs[id].t) + '</a>').join('') + (hl && !N.jobs[hl] ? '<a class="chip pk on" href="#map-' + hl + '">' + esc(ALL[hl].t) + '</a>' : '') + '</div></div>';
  h += '<div class="mapwrap mb" id="mapwrap">' + mapSVGB(hl) + '<div class="wptip" id="wptip" role="tooltip" hidden></div></div>';
  h += '<div class="legend">' + (hl ? '<span><i class="lg" style="background:' + sec(ALL[hl]).c + '"></i>' + t('map.lgB4') + '</span>' : '<span>' + A.bld('office', 'teknik', 'lgb') + t('map.lgB1') + '</span>' + (ev >= 5 ? '<span><i class="lg lit"></i>' + t('map.lgB3') + '</span>' : '')) + '</div>';
  if(hl) h += '<div class="hlcard">' + jcard(hl) + '</div>';
  h += '<p class="note">' + t('map.noteB') + '</p>';
  h += '<section class="sec"><h2 class="h2">' + (ev < 5 ? t('map.start') : t('map.play')) + '</h2>';
  if(ev < 5) h += '<p class="muted">' + t('map.startTB') + '</p><div class="cta"><a class="btn pri" href="#swipe">' + ic('cards') + t('map.swipe') + '</a><a class="btn" href="#hobbies">' + ic('star') + t('map.hob') + '</a></div>';
  h += '<div class="starter">' + Object.keys(N.jobs).map((id, i) => { const j = N.jobs[id], dn = doneOf(id); return '<a href="#job-' + id + '" class="stc' + (dn ? ' done' : '') + '" style="--sc:' + sec(j).c + ';--sd:' + sec(j).d + ';--tilt:' + ((i % 3) - 1) * .8 + 'deg">' + thumb(id) + '<b>' + esc(j.t) + '</b><span>' + esc(tx(j.sub)) + '</span>' + (dn ? '<em>' + ic('check') + t('map.done') + '</em>' : '') + '</a>'; }).join('') + '<a href="#swipe" class="stc more"><span class="th">' + ic('cards') + '</span><b>' + t('map.more', Object.keys(ALL).length) + '</b><span>' + t('map.moreT') + '</span></a></div></section>';
  return h;
}
/* tooltip */
let TIP = null, PTR = 'mouse', PTRT = 0;
function tipHTML(w){
  const hl = (location.hash.match(/^#map-(.+)$/) || [])[1];
  let ids = w.j.slice(); if(hl && ids.includes(hl)) ids = [hl].concat(ids.filter(k => k !== hl));
  const shown = ids.slice(0, 4), more = ids.length - shown.length, st = stOf(w.near);
  return '<div class="tph">' + A.bld(w.ty, w.sec, 'tpb') + '<div><b>' + esc(tx(w.n)) + '</b><small>' + (w.g ? '<span class="tg">' + t('wp.gen') + '</span>' : '') + t('wp.near', esc(st.name)) + '</small></div></div>' +
    '<ul class="tpj">' + shown.map(k => '<li>' + thumb(k, 'xs') + '<span>' + esc(ALL[k].t) + '</span></li>').join('') + '</ul>' +
    '<div class="tpf">' + (more > 0 ? '<span class="tpm">' + t('wp.more', more) + '</span>' : '<span></span>') + '<span class="tpo">' + (PTR === 'touch' ? t('wp.tap') : t('wp.open')) + '</span></div>';
}
function showTip(g){
  const tip = $('#wptip'), wrap = $('#mapwrap'), w = wpOf(g.dataset.wp); if(!tip || !wrap || !w) return;
  if(TIP === w.id && !tip.hidden) return;
  TIP = w.id; tip.innerHTML = tipHTML(w); tip.hidden = false;
  document.querySelectorAll('.wp.hov').forEach(x => x.classList.remove('hov')); g.classList.add('hov');
  const wr = wrap.getBoundingClientRect(), br = g.querySelector('.b').getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
  let x = br.left + br.width / 2 - wr.left - tw / 2; x = Math.max(8, Math.min(wr.width - tw - 8, x));
  let y = br.top - wr.top - th - 10, below = false; if(y < 6){ y = br.bottom - wr.top + 10; below = true; }
  tip.style.left = x + 'px'; tip.style.top = y + 'px'; tip.classList.toggle('below', below);
  tip.style.setProperty('--ax', (br.left + br.width / 2 - wr.left - x) + 'px');
}
function hideTip(){ const tip = $('#wptip'); if(tip) tip.hidden = true; TIP = null; document.querySelectorAll('.wp.hov').forEach(x => x.classList.remove('hov')); }
document.addEventListener('pointerdown', e => { PTR = e.pointerType || 'mouse'; PTRT = Date.now(); }, true);
document.addEventListener('pointerover', e => { if(e.pointerType === 'touch') return; const g = e.target.closest && e.target.closest('.wp'); if(g) showTip(g); });
document.addEventListener('pointerout', e => { if(e.pointerType === 'touch') return; const g = e.target.closest && e.target.closest('.wp'); if(g && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.wp') === g)) hideTip(); });
document.addEventListener('focusin', e => { if(PTR === 'touch' && Date.now() - PTRT < 800) return; const g = e.target.closest && e.target.closest('.wp'); if(g) showTip(g); });
document.addEventListener('focusout', e => { if(PTR === 'touch') return; const g = e.target.closest && e.target.closest('.wp'); if(g) hideTip(); });
document.addEventListener('click', e => {
  const g = e.target.closest && e.target.closest('.wp[data-wp]');
  if(!g){ if(PTR === 'touch' && TIP && !e.target.closest('#wptip')) hideTip(); return; }
  if(PTR === 'touch' && TIP !== g.dataset.wp){ showTip(g); return; }
  location.hash = '#wp-' + g.dataset.wp;
});
document.addEventListener('keydown', e => { const g = e.target.closest && e.target.closest('.wp[data-wp]'); if(g && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); location.hash = '#wp-' + g.dataset.wp; } if(e.key === 'Escape') hideTip(); });
/* workplace page */
function vWP(id){
  const w = wpOf(id), s = N.sectors[w.sec], st = stOf(w.near), lines = N.lines.filter(L => L.p.includes(w.near));
  let h = '<a class="back" href="#map">' + ic('back') + t('st.back') + '</a>';
  h += '<section class="jhero wph" style="--sc:' + s.c + ';--sd:' + s.d + '"><div class="jart wpart">' + A.bld(w.ty, w.sec) + '</div><div class="jtxt"><span class="chip sect">' + esc(tx(s.n)) + '</span>' + (w.g ? ' <span class="chip gen">' + t('wp.gen') + '</span>' : '') + '<h2 class="jtitle">' + esc(tx(w.n)) + '</h2><p class="lede">' + esc(tx(w.d)) + '</p><div class="chips"><span class="chip">' + ic('pin') + t('wp.near', esc(st.name)) + '</span>' + lines.map(L => '<span class="chip line" style="--lc:' + L.c + '"><i></i>' + t('st.line', L.n) + '</span>').join('') + '</div><p class="small muted">' + (w.g ? t('wp.genL') : t('wp.realL')) + '</p></div></section>';
  h += '<section class="sec"><h2 class="h2">' + t('wp.jobs') + '</h2><p class="muted">' + t('wp.jobsL', w.j.length) + '</p><div class="grid">' + w.j.map(jcard).join('') + '</div><p class="note">' + t('j.fcN') + '</p></section>';
  return h;
}

/* station */
const jobsAt = id => Object.keys(ALL).filter(k => ALL[k].at.includes(id)).sort((a, b) => (ALL[b].at[0] === id) - (ALL[a].at[0] === id));
function vStation(id){
  const st = stOf(id), lines = N.lines.filter(L => L.p.includes(id));
  let h = '<a class="back" href="#map">' + ic('back') + t('st.back') + '</a>';
  h += ptitle(esc(st.name), '', '<div class="chips">' + lines.map(L => '<span class="chip line" style="--lc:' + L.c + '"><i></i>' + t('st.line', L.n) + '</span>').join('') + '</div>');
  h += '<section class="sec"><h3 class="h3">' + t('st.who') + '</h3><ul class="emp">' + tx(st.emp).map(e => '<li>' + esc(e) + '</li>').join('') + '</ul></section>';
  h += '<section class="sec"><h3 class="h3">' + t('st.jobs') + '</h3><div class="grid">' + jobsAt(id).map(jcard).join('') + '</div><p class="note">' + t('j.fcN') + '</p></section>';
  return h;
}

/* job */
function routesHTML(j){
  let maxY = 0; j.routes.forEach(r => r.stops.forEach(s => { maxY = Math.max(maxY, s.y); }));
  maxY = Math.ceil(maxY) + 2; const cols = maxY * 2;
  let h = '<div class="rtw"><div class="rt" style="--cols:' + cols + '"><div class="axis">';
  for(let y = 0; y < maxY; y++) h += '<span style="grid-column:' + (y * 2 + 1) + ' / span 2">' + (y === 0 ? t('j.y0') : t('j.yr', y)) + '</span>';
  h += '</div>';
  j.routes.forEach(r => {
    const T = N.routeTypes[r.k];
    h += '<div class="rname" style="--rc:' + T.c + '"><i></i>' + esc(tx(T.n)) + '</div><div class="rrow" style="--rc:' + T.c + '">';
    r.stops.forEach((s, i) => {
      const c0 = Math.round(s.y * 2) + 1, nx = r.stops[i + 1], c1 = nx ? Math.round(nx.y * 2) + 1 : Math.min(cols + 1, c0 + 5), last = !nx;
      const gate = s.gate ? '<span class="gate">' + (s.gate === 'pol' ? '<em class="dp">' + t('j.dP') + '</em>' : '<em class="dg">' + t('j.dG') + '</em><em class="dh' + (s.gate === 'b' ? ' off' : '') + '">' + t('j.dH') + '</em>') + '</span>' : '';
      h += '<div class="rs' + (last ? ' end' : '') + (s.sc ? ' sc' : '') + (s.gate ? ' g' : '') + '" style="grid-column:' + c0 + ' / ' + c1 + '"><span class="rd">' + (s.gate ? ic(s.gate === 'pol' ? 'lock' : 'grid') : '') + '</span><span class="rl">' + esc(tx(s.l)) + '</span>' + (s.sc ? '<span class="tl">' + t('j.sc') + '</span>' : '') + gate + '</div>';
    });
    h += '</div>';
  });
  return h + '</div></div>';
}
function vJob(id){
  const j = ALL[id], anchor = N.jobs[id], s = sec(j), st = stOf(j.at[0]);
  let h = '<a class="back" href="#map-' + id + '">' + ic('back') + t('st.back') + '</a>';
  h += '<section class="jhero" style="--sc:' + s.c + ';--sd:' + s.d + '"><div class="jart">' + A.job(j.art, j.sec) + '</div><div class="jtxt"><span class="chip sect">' + esc(tx(s.n)) + '</span><h2 class="jtitle">' + esc(j.t) + '</h2><div class="jsub">' + esc(tx(j.sub)) + '</div><p class="lede">' + esc(tx(j.does)) + '</p><div class="chips">' + fcChip(j.fc) + (j.gem ? gemChip() : '') + '</div>';
  if(anchor){ const ds = daysOf(id);
    if(ds.length > 1) h += '<p class="small bnote">' + esc(tx(j.branchNote)) + '</p><div class="cta brpick">' + ds.map(d => { const dj = DJ(d), st = S.days[d], br = (N.engBranches || []).find(b => b.day === d); return '<a class="btn' + (d === id ? ' big yel' : ' big') + '" href="#day-' + d + '">' + ic(st && st.done ? 'check' : 'play') + '<span>' + esc(br ? tx(br.t) : dj.t) + (st && st.done ? ' · ' + t('j.ticketS') : st && st.i ? ' · ' + t('j.contS') : '') + '</span></a>'; }).join('') + '</div>';
    else { const d = S.days[id]; h += '<div class="cta"><a class="btn big yel" href="#day-' + id + '">' + ic('play') + (d && d.done ? t('j.ticket') : d && d.i ? t('j.cont') : t('j.start', esc(j.t))) + '</a></div>'; } }
  h += '</div></section>';
  if(MAPM === 'b'){
    const ws = wpsFor(id), w0 = ws[0];
    h += '<section class="where"><div class="wh">' + ic('pin') + '<div><b>' + t('j.exB', '<a href="#wp-' + w0.id + '">' + esc(tx(w0.n)) + '</a>') + '</b>' + (ws.length > 1 ? ' ' + t('j.alsoB') + ' ' + ws.slice(1).map(w => '<a href="#wp-' + w.id + '">' + esc(tx(w.n)) + '</a>').join(', ') + '.' : '') + '</div><a class="btn sm" href="#map-' + id + '">' + ic('map') + t('j.showMap') + '</a></div>';
    h += '<ul class="wlist wpl">' + ws.map(w => '<li><a href="#wp-' + w.id + '">' + A.bld(w.ty, w.sec, 'wli') + '<b>' + esc(tx(w.n)) + '</b></a><span>' + (w.g ? t('wp.gen') + ' · ' : '') + t('wp.near', esc(stOf(w.near).name)) + '</span></li>').join('') + '</ul>';
  } else {
    h += '<section class="where"><div class="wh">' + ic('pin') + '<div><b>' + t('j.ex', esc(st.name)) + '</b> ' + t('j.also') + ' ' + j.at.slice(1).map(k => '<a href="#st-' + k + '">' + esc(stOf(k).name) + '</a>').join(', ') + '.</div><a class="btn sm" href="#map-' + id + '">' + ic('map') + t('j.showMap') + '</a></div>';
    if(j.emp) h += '<ul class="wlist">' + j.emp.map(e => '<li><a href="#st-' + e[0] + '"><b>' + esc(stOf(e[0]).name) + '</b></a><span>' + esc(tx(e[1])) + '</span></li>').join('') + '</ul>';
    else h += '<ul class="wlist">' + j.at.map(k => '<li><a href="#st-' + k + '"><b>' + esc(stOf(k).name) + '</b></a><span>' + esc(tx(stOf(k).emp).slice(0, 3).join(', ')) + '</span></li>').join('') + '</ul>';
  }
  h += '</section>';
  h += '<div class="facts">';
  if(anchor) h += '<div class="fact f1">' + ic('chart') + '<b>' + t('j.pay') + '</b>' + esc(tx(j.pay)) + '<small>' + t('j.payN') + '</small></div><div class="fact f2">' + ic('clock') + '<b>' + t('j.hours') + '</b>' + esc(tx(j.hours)) + '</div><div class="fact f3">' + ic('doc') + '<b>' + t('j.need') + '</b>' + esc(tx(j.req)) + '</div>';
  else { h += '<div class="fact f1">' + ic('next') + '<b>' + t('j.way') + '</b>' + esc(tx(j.route)) + '</div>'; if(j.p) h += '<div class="fact f2">' + ic('play') + '<b>' + t('j.close') + '</b><a href="#job-' + j.p + '">' + esc(N.jobs[j.p].t) + '</a>, ' + t('j.closeP') + '</div>'; }
  h += '</div>';
  if(anchor){
    if(j.perk) h += perkHTML(j.perk);
    if(id === 'ingenjor') h += branchHTML();
    if(j.grow) h += growHTML(j.grow);
    if(RTM === 'b') h += routesB(j);
    else {
    h += '<section class="sec"><h2 class="h2">' + t('j.lines') + '</h2><p class="muted">' + t('j.linesL') + '</p>' + routesHTML(j);
    h += '<div class="doors">' + (j.routes.some(r => r.stops.some(x => x.gate === 'pol')) ? '<div class="dimg pol">' + ic('lock') + '</div><div><b>' + t('j.dP') + '</b><p>' + t('j.pol') + '</p></div>' : '<div class="dimg"><span>' + t('j.dG') + '</span><span>' + t('j.dH') + '</span></div><div><b>' + t('j.doors') + '</b><p>' + t('j.doorsT') + '</p></div>') + '</div></section>';
    }
    if(j.piv) h += pivHTML(j);
    if(!j.nocalc) h += calcHTML(id);
    h += '<section class="sec"><h2 class="h2">' + t('j.nb', esc(j.t)) + '</h2><p class="muted">' + t('j.nbL') + '</p><div class="grid">' + j.nb.map(jcard).join('') + '</div><p class="note">' + t('j.fcN') + '</p></section>';
  } else h += '<p class="note">' + t('j.fcN') + '</p>';
  return h;
}
/* ---------- routes, version B: a journey planner ---------- */
const SEGC = {study:'#2c62e3', work:'#14b37d', prep:'#f08a2c', abroad:'#e2558f'};
function segType(r, i){
  const s = r.stops[i], l = s.l.sv;
  if(s.ty) return s.ty;
  if(r.k === 'abroad' && i === 0) return 'abroad';
  if(/komvux|basår|folkhögskola|yrkesvux/i.test(l)) return 'prep';
  if(s.gate || /program|utbildning|plugga|YH|KPU|kurs|master|läs in|studera|examen|certifi|Sjöfart|bli .* först/i.test(l)) return 'study';
  return 'work';
}
const yrs = y => (LANG === 'sv' ? String(y).replace('.', ',') : String(y));
function routeInfo(r){
  const st = r.stops.slice(); if(r.endB) st.push(r.endB);
  const R = {k:r.k, stops:st, segs:[]};
  for(let i = 0; i < st.length - 1; i++) R.segs.push({y0:st[i].y, y1:st[i + 1].y, ty:segType({k:r.k, stops:st}, i), s:st[i]});
  if(!R.segs.length) R.segs.push({y0:0, y1:Math.max(.5, st[0].y), ty:segType({k:r.k, stops:st}, 0), s:st[0]});
  R.total = st[st.length - 1].y; R.byten = Math.max(0, R.segs.length - 1);
  R.first = R.segs[0].ty; R.miss = R.segs.some(g => g.ty === 'prep') || !!st[0].sc; R.workFirst = R.first === 'work';
  R.direct = !R.miss && !R.workFirst;
  return R;
}
let RSTART = 'have';
function routesB(j){
  const list = j.routes.map(routeInfo), maxT = Math.max(...list.map(R => R.total), 3), fast = Math.min(...list.map(R => R.total));
  const pol = j.routes.some(r => r.stops.some(x => x.gate === 'pol')), uni = j.routes.some(r => r.stops.some(x => x.gate && x.gate !== 'pol'));
  const match = R => RSTART === 'have' ? R.direct : RSTART === 'miss' ? R.miss : R.workFirst;
  const order = list.map((R, i) => [R, i]).sort((a, b) => (match(b[0]) - match(a[0])) || (a[1] - b[1]));
  let h = '<section class="sec rp" id="rp"><h2 class="h2">' + t('rp.t') + '</h2><p class="muted">' + t('rp.l') + '</p>';
  if(uni) h += '<div class="rpdoor"><span class="dd" aria-hidden="true"><i>' + t('j.dG') + '</i><i>' + t('j.dHs') + '</i></span><p><b>' + t('rp.doors') + '</b> ' + t('rp.doorsT') + '</p></div>';
  if(pol) h += '<div class="rpdoor pol"><span class="dd" aria-hidden="true">' + ic('lock') + '</span><p><b>' + t('j.dP') + '.</b> ' + t('j.pol') + '</p></div>';
  h += '<div class="rpstart" role="group" aria-label="' + esc(t('rp.from')) + '"><span class="lab">' + t('rp.from') + '</span><div class="chips">' + ['have', 'miss', 'work'].map(k => '<button type="button" class="chip pk' + (RSTART === k ? ' on' : '') + '" data-rs="' + k + '">' + t('rp.s_' + k) + '</button>').join('') + '</div></div>';
  h += '<div class="rpaxis" aria-hidden="true"><span></span><div class="rpax">' + Array.from({length:Math.ceil(maxT) + 1}, (_, y) => '<i style="left:' + (y / maxT * 100) + '%">' + (y === 0 ? '0' : '+' + y) + '</i>').join('') + '</div></div><div class="rplist">';
  h += order.map(([R, i]) => {
    const T = N.routeTypes[R.k], m = match(R), tags = [];
    if(i === 0) tags.push('<em class="tg c">' + t('rp.common') + '</em>'); if(R.total === fast) tags.push('<em class="tg f">' + t('rp.fast') + '</em>');
    const bar = R.segs.map(g => '<span class="sg" style="left:' + (g.y0 / maxT * 100) + '%;width:' + (Math.max(.15, g.y1 - g.y0) / maxT * 100) + '%;--gc:' + SEGC[g.ty] + '" title="' + esc(tx(g.s.l)) + '"><b>' + esc(t('rp.ty_' + g.ty)) + '</b></span>').join('') +
      R.stops.map(s2 => (s2.sc ? '<i class="scm" style="left:' + (s2.y / maxT * 100) + '%" title="' + esc(t('j.sc')) + '"></i>' : '') + (s2.gate && s2.gate !== 'pol' ? '<i class="gtm" style="left:' + (s2.y / maxT * 100) + '%" title="' + esc(t('rp.doors')) + '">' + ic('grid') + '</i>' : '')).join('') +
      '<i class="dst" style="left:' + (R.total / maxT * 100) + '%"></i>';
    const it = R.stops.map((s2, k) => { const last = k === R.stops.length - 1, ty = last ? 'dest' : R.segs[k] ? R.segs[k].ty : 'study';
      return '<li class="' + ty + '"><span class="ry">' + (s2.y === 0 ? t('rp.y0') : t('rp.yr', yrs(s2.y))) + '</span><span class="rdot" style="--gc:' + (SEGC[ty] || 'var(--ink)') + '"></span><span class="rl">' + esc(tx(s2.l)) + (s2.sc ? ' <em class="tl">' + t('j.sc') + '</em>' : '') + (s2.gate && s2.gate !== 'pol' ? ' <em class="dr">' + ic('grid') + t('rp.twoD') + '</em>' : '') + (s2.gate === 'pol' ? ' <em class="dr">' + ic('lock') + t('j.dP') + '</em>' : '') + '</span></li>'; }).join('');
    return '<details class="rpr' + (m ? ' m' : ' dim') + '" style="--rc:' + T.c + '"><summary><span class="rpn"><i></i><b>' + esc(tx(T.n)) + '</b>' + tags.join('') + '</span><span class="rpm"><b>' + t('rp.ca', yrs(R.total)) + '</b><small>' + (R.byten === 1 ? t('rp.byte1') : t('rp.byten', R.byten)) + '</small></span><span class="rpbar">' + bar + '</span><span class="rpx">' + ic('next') + '</span></summary><ol class="rpit">' + it + '</ol></details>';
  }).join('');
  h += '</div><div class="rpleg">' + ['study', 'prep', 'work', 'abroad'].filter(k => list.some(R => R.segs.some(g => g.ty === k))).map(k => '<span><i style="background:' + SEGC[k] + '"></i>' + t('rp.ty_' + k) + '</span>').join('') + '<span><i class="scm"></i>' + t('j.sc') + '</span></div></section>';
  return h;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-rs]'); if(!b) return; RSTART = b.dataset.rs; const sct = $('#rp'), id = (location.hash.match(/^#job-(.+)$/) || [])[1]; if(sct && id && N.jobs[id]){ const tmp = document.createElement('div'); tmp.innerHTML = routesB(N.jobs[id]); sct.replaceWith(tmp.firstChild); } });

/* ---------- same training, other doors ---------- */
function pivHTML(j){
  const P = j.piv;
  return '<section class="sec piv"><h2 class="h2">' + t('pv.t') + '</h2><p class="muted">' + t('pv.l', esc(tx(P.edu))) + '</p>' + (j.perk ? '<p class="pvperk">' + ic('star') + '<b>' + esc(tx(j.perk.t)) + '.</b> ' + esc(tx(j.perk.x)) + '</p>' : '') + '<div class="pivg">' + P.p.map(p => {
    const J0 = p.to && ALL[p.to], name = p.t ? tx(p.t) : J0 ? J0.t : '';
    const inner = (J0 ? thumb(p.to, 'xs') : '<span class="th xs pvx">' + ic('star') + '</span>') + '<span class="pvt"><b>' + esc(name) + '</b><small>' + esc(tx(p.x)) + '</small></span><em class="pe e' + p.e + '">' + t('pv.e' + p.e) + '</em>';
    return J0 ? '<a class="pv" href="#job-' + p.to + '">' + inner + '</a>' : '<div class="pv">' + inner + '</div>';
  }).join('') + '</div></section>';
}
function perkHTML(P){
  return '<section class="sec perk"><div class="pk1">' + ic('star') + '<div><h2 class="h3">' + esc(tx(P.t)) + '</h2><p>' + esc(tx(P.x)) + '</p></div></div><ul class="pkl">' + tx(P.list).map(x => '<li>' + ic('check') + esc(x) + '</li>').join('') + '</ul></section>';
}
function growHTML(G0){
  return '<section class="sec grow"><h2 class="h2">' + esc(tx(G0.t)) + '</h2><p class="muted">' + esc(tx(G0.x)) + '</p><ol class="grl">' + G0.p.map(g => '<li><span class="g1">' + (g.to && ALL[g.to] ? '<a href="#job-' + g.to + '">' + thumb(g.to, 'xs') + esc(tx(g.f)) + '</a>' : '<span>' + ic('user') + esc(tx(g.f)) + '</span>') + '</span><span class="g2">' + ic('next') + esc(tx(g.y)) + '<small>' + esc(tx(g.w)) + '</small></span><span class="g3">' + ic('next') + '<b>' + esc(N.jobs.projled.t) + '</b></span></li>').join('') + '</ol></section>';
}
function branchHTML(){
  const B0 = N.engBranches || [];
  return '<section class="sec br"><h2 class="h2">' + t('br.t') + '</h2><p class="muted">' + t('br.l') + '</p><div class="brg">' + B0.map(b => {
    const J0 = b.job && ALL[b.job], name = J0 ? J0.t : tx(b.t), sub = J0 ? tx(J0.sub) : tx(b.sub), does = J0 ? tx(J0.does) : tx(b.does), art = J0 ? A.job(J0.art, J0.sec) : A.job(b.art, b.sec), sc = sec(J0 || b);
    const act = b.day ? '<a class="btn sm yel" href="#day-' + b.day + '">' + ic(S.days[b.day] && S.days[b.day].done ? 'check' : 'play') + t('br.play') + '</a>' : J0 ? '<a class="btn sm" href="#job-' + b.job + '">' + t('br.read') + ic('next') + '</a>' : '';
    return '<div class="brc" style="--sc:' + sc.c + ';--sd:' + sc.d + '"><span class="th">' + art + '</span><div class="brt"><b>' + esc(name) + '</b><small>' + esc(sub) + '</small><p>' + esc(does) + '</p><p class="bre">' + ic('pin') + esc(tx(b.emp)) + '</p><p class="bre">' + ic('clock') + esc(tx(b.len)) + '</p>' + act + '</div></div>';
  }).join('') + '</div></section>';
}
function calcHTML(id){
  const j = N.jobs[id], list = Object.keys(N.jobs).filter(k => N.jobs[k].cut);
  let h = '<section class="sec"><h2 class="h2">' + t('j.grades') + '</h2><div class="panel calc"><div><label for="mv" class="lab">' + t('j.mv') + '</label><div class="bigv" id="mvv">17.5</div><input type="range" id="mv" min="10" max="22.5" step=".1" value="17.5" aria-describedby="mvn"><p class="note" id="mvn">' + t('j.mvN') + '</p>' + (j.cut ? '' : '<p><b>' + t('j.polCut') + '</b></p>') + '</div><div class="bars cut" id="cuts">';
  h += list.map(k => '<div class="row" data-v="' + N.jobs[k].cut.v + '"><span' + (k === id ? ' class="me"' : '') + '>' + esc(tx(N.jobs[k].cut.n)) + '</span><span class="tr"><i style="width:' + ((N.jobs[k].cut.v - 10) / 12.5 * 100) + '%"></i><u></u></span><span class="v"></span></div>').join('');
  return h + '<p class="note">' + t('j.below') + '</p></div></div></section>';
}
function bindCalc(){
  const r = $('#mv'); if(!r) return;
  const up = () => { const v = +r.value; $('#mvv').textContent = LANG === 'sv' ? v.toFixed(1).replace('.', ',') : v.toFixed(1);
    document.querySelectorAll('#cuts .row').forEach(row => { const c = +row.dataset.v, ok = v >= c; row.classList.toggle('in', ok);
      row.querySelector('u').style.left = 'calc(' + ((v - 10) / 12.5 * 100) + '% - 2px)'; row.querySelector('.v').textContent = ok ? t('j.in') : '−' + (LANG === 'sv' ? (c - v).toFixed(1).replace('.', ',') : (c - v).toFixed(1)); }); };
  r.addEventListener('input', up); up();
}

/* ---------- day player ---------- */
function dayState(id){ return S.days[id] || (S.days[id] = {i:0, m:{p:0,h:0,s:0}, e:100, pk:{}, done:0}); }
function meterVals(D){ const tot = Math.max(1, D.m.p + D.m.h + D.m.s); return [D.m.p / tot * 100, D.m.h / tot * 100, D.m.s / tot * 100, D.e]; }
function vDay(id){
  const j = DJ(id), D = dayState(id), steps = N.days[id].steps, s = sec(j);
  let h = '<a class="back" href="#job-' + dayBase(id) + '">' + ic('back') + esc(N.jobs[dayBase(id)].t) + '</a>';
  h += '<div class="dayhead" style="--sc:' + s.c + '">' + thumb(id) + '<div><h2 class="h2">' + t('d.as', esc(j.t)) + '</h2><p class="muted">' + esc(tx(N.days[id].who)) + '</p></div></div>';
  h += '<div class="prog" aria-hidden="true">' + steps.map((st, i) => '<i class="' + (i < D.i ? 'd' : i === D.i ? 'c' : '') + (st.tsr ? ' tz' : '') + '"></i>').join('') + '</div>';
  const M = [['d.p', '#14b37d', 'people'], ['d.h', '#ff8a1f', 'tool'], ['d.s', '#2c62e3', 'laptop'], ['d.e', '#f5c842', 'bolt']], mv = meterVals(D);
  h += '<div class="meters" id="meters">' + M.map((m, k) => '<div class="meter">' + ic(m[2]) + '<span>' + t(m[0]) + '<b>' + Math.round(mv[k]) + '%</b></span><div class="tr"><i style="width:' + Math.max(0, Math.min(100, mv[k])) + '%;background:' + m[1] + '"></i></div></div>').join('') + '</div>';
  h += '<div id="stage">' + stageHTML(id) + '</div>';
  return h;
}
function stageHTML(id){
  const j = DJ(id), D = dayState(id), steps = N.days[id].steps;
  if(D.i >= steps.length) return S.rate[id] && D.done ? ticket(id) : rateHTML(id);
  const st = steps[D.i];
  if(st.tsr) return tasterIntro(id, st.tsr);
  const pk = D.pk[D.i], mood = pk == null ? 'talk' : 'happy';
  let h = '<div class="scene">' + A.scene(st.sc, st.tm) + '<span class="clock">' + st.tm + '</span><div class="sgull">' + gullSVG(mood) + '</div><p class="sbub">' + esc(tx(st.pet)) + '</p></div>';
  h += '<p class="sx">' + esc(tx(st.x)) + '</p><div class="choices n' + st.c.length + '">';
  h += st.c.map((c, k) => { const f = c[2], fx = [];
    if(f.p) fx.push('<em class="fp">+' + t('d.p') + '</em>'); if(f.h) fx.push('<em class="fh">+' + t('d.h') + '</em>'); if(f.s) fx.push('<em class="fs">+' + t('d.s') + '</em>'); if(f.e) fx.push('<em class="fe">' + (f.e > 0 ? '+' : '−') + t('d.e') + '</em>');
    const cls = pk == null ? '' : pk === k ? ' picked' : ' dim';
    return '<button type="button" class="ch' + cls + '" data-ch="' + k + '"' + (pk != null ? ' disabled' : '') + ' style="--tilt:' + (k - 1) * .7 + 'deg"><span class="in"><span class="fr"><span class="cic">' + ic(c[1]) + '</span><b>' + esc(tx(c[0])) + '</b><span class="fx">' + fx.join('') + '</span></span><span class="bk"><span class="cic">' + ic(c[1]) + '</span>' + esc(tx(c[4])) + '</span></span></button>'; }).join('') + '</div>';
  if(pk != null) h += '<div class="nextw"><button class="btn pri big" type="button" data-next>' + (D.i === steps.length - 1 ? t('d.end') : t('d.next')) + ic('next') + '</button></div>';
  return h;
}
const DNDG = ['lanes', 'seats', 'support', 'planner', 'tram', 'line', 'timeline', 'receipts', 'nudge', 'affinity', 'bins', 'pack', 'wire', 'pickup', 'stamp', 'breakers', 'gantt'];
function tasterIntro(id, tid){
  const c = N.tasters[tid];
  return '<div class="tstr"><div class="thead"><span class="tag">' + ic('bolt') + t('d.try') + '</span><h3 class="h2">' + esc(tx(c.n)) + '</h3><div class="conn"><span class="cg">' + gullSVG('happy', true) + '</span><p><b>' + t('d.youDo') + '</b> ' + esc(tx(c.conn)) + '</p></div><p class="how">' + esc(tx(c.how)) + (DNDG.includes(c.g) ? ' <span class="dndh">' + t('d.drag') + '</span>' : '') + '</p></div><div id="game"><div class="gact"><button type="button" class="btn yel big" data-start>' + ic('play') + t('d.go') + '</button></div></div><div id="gres"></div></div>';
}
function ctxFor(){
  return {lang:LANG, tx:tx, esc:esc, icon:ic, gull:gullSVG, every:(f, ms) => { TIM.push(setInterval(f, ms)); }, after:(f, ms) => { TIM.push(setTimeout(f, ms)); }, say:say, confetti:confetti};
}
function startGame(id, tid){
  const c = N.tasters[tid], el = $('#game'); el.innerHTML = ''; el._dnd = null;
  GM[c.g](el, c, ctxFor(), sum => {
    const r = $('#gres'); if(!r) return; const D = S.days[id], rated = S.enj[tid];
    r.innerHTML = '<div class="gsum">' + sum + '</div><div class="pro"><b>' + ic('star') + t('d.pro') + '</b><p>' + esc(tx(c.pro)) + '</p></div><div class="refl"><b>' + t('d.feel') + '</b> <span class="muted small">' + t('d.noScore') + '</span><div class="feel">' + [0, 1, 2].map(v => '<button type="button" class="fb f' + v + (rated === v && D.pk[D.i] != null ? ' on' : '') + '" data-rt="' + v + '">' + feelFace(v) + t('d.f' + v) + '</button>').join('') + '</div></div><div class="nextw" id="tnext"></div>';
    if(D.pk[D.i] != null) $('#tnext').innerHTML = '<button class="btn pri big" type="button" data-next>' + t('d.next') + ic('next') + '</button>';
    setTimeout(() => { const g = $('#gres'); if(g) g.scrollIntoView({behavior:'smooth', block:'nearest'}); }, 60);
  });
}
const feelFace = v => '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="' + ['#ff8a7f', '#f5c842', '#5fe0a8'][v] + '"/><circle cx="14" cy="16" r="2.5" fill="#222"/><circle cx="26" cy="16" r="2.5" fill="#222"/><path d="' + ['M12 29 Q20 22 28 29', 'M12 26 H28', 'M11 23 Q20 33 29 23'][v] + '" stroke="#222" stroke-width="2.8" fill="none" stroke-linecap="round"/></svg>';
function rateHTML(id){
  const j = DJ(id);
  return '<div class="rate"><div class="rgull">' + gullSVG('proud') + '</div><h3 class="h1">' + t('d.over') + '</h3><p class="lede">' + t('d.rateQ', esc(j.t)) + '</p><div class="rbtns">' + [1, 2, 3, 4, 5].map(v => '<button type="button" class="rb r' + v + '" data-rate="' + v + '"><b>' + v + '</b>' + t('d.r' + v) + '</button>').join('') + '</div></div>';
}
function bindDay(id){
  const stage = $('#stage'); if(!stage) return;
  const D = dayState(id), steps = N.days[id].steps;
  if(D.i >= steps.length && !S.rate[id]) setTimeout(() => confetti(stage), 200);
  stage.onclick = e => {
    const b = e.target.closest('button'); if(!b || b.disabled) return;
    const st = steps[D.i];
    if(b.dataset.next != null){ D.i++; clearTimers(); if(D.i >= steps.length) finishDay(id); save(); rerender(id); window.scrollTo({top:Math.max(0, $('#meters').getBoundingClientRect().top + window.scrollY - 90), behavior:'smooth'}); return; }
    if(b.dataset.ch != null && st && !st.tsr){
      const c = st.c[+b.dataset.ch]; D.pk[D.i] = +b.dataset.ch;
      const f = c[2]; D.m.p += f.p || 0; D.m.h += f.h || 0; D.m.s += f.s || 0; D.e = Math.max(0, Math.min(100, D.e + (f.e || 0)));
      addR(c[3], 1); gain(3); save(); rerender(id);
      const pc = stage.querySelector('.ch.picked'); if(pc){ pc.classList.add('pre'); requestAnimationFrame(() => requestAnimationFrame(() => pc.classList.remove('pre'))); }
      return;
    }
    if(b.dataset.start != null && st && st.tsr){ startGame(id, st.tsr); return; }
    if(b.dataset.rt != null && st && st.tsr){
      const v = +b.dataset.rt, first = D.pk[D.i] == null; D.pk[D.i] = v; S.enj[st.tsr] = v;
      if(first){ gain(6); if(v === 2) addR(DJ(id).r, 1.5); say(v === 2 ? (LANG === 'sv' ? 'Kul. Noterat. Väldigt noterat.' : 'Fun. Noted. Very noted.') : v === 0 ? (LANG === 'sv' ? 'Rimligt. Att veta vad man inte gillar är halva grejen.' : 'Fair. Knowing what you don\'t like is half the job.') : pick(tx(N.petLines.taster)), v === 2 ? 'happy' : 'smug'); }
      save(); stage.querySelectorAll('[data-rt]').forEach(x => x.classList.toggle('on', +x.dataset.rt === v));
      const tn = $('#tnext'); if(tn && !tn.innerHTML) tn.innerHTML = '<button class="btn pri big" type="button" data-next>' + t('d.next') + ic('next') + '</button>';
      return;
    }
    if(b.dataset.rate != null){ S.rate[id] = +b.dataset.rate; addR(DJ(id).r, (S.rate[id] - 3) * .8); save(); stage.innerHTML = ticket(id); bindTicket(id); const st2 = stage.querySelector('.stamp'); if(st2) st2.classList.add('go'); checkBadges(); return; }
  };
  if(D.i >= steps.length && S.rate[id]) bindTicket(id);
}
function rerender(id){ const st = $('#stage'); st.innerHTML = stageHTML(id); updMeters(id); const pr = document.querySelector('.prog'); if(pr){ const D = S.days[id]; pr.querySelectorAll('i').forEach((x, i) => { x.classList.toggle('d', i < D.i); x.classList.toggle('c', i === D.i); }); } if(S.days[id].i >= N.days[id].steps.length && !S.rate[id]) setTimeout(() => confetti(st), 150); }
function updMeters(id){ const mv = meterVals(S.days[id]); document.querySelectorAll('#meters .meter').forEach((m, k) => { m.querySelector('i').style.width = Math.max(0, Math.min(100, mv[k])) + '%'; m.querySelector('b').textContent = Math.round(mv[k]) + '%'; }); }
function finishDay(id){
  const D = S.days[id], j = DJ(id);
  if(!D.done){ D.done = 1; gain(15); unlock(j.gear); }
  setTimeout(() => say(pick(tx(N.petLines.done)), 'tired'), 300);
}
function ticket(id){
  const j = DJ(id), D = S.days[id], s = sec(j), mv = meterVals(D);
  const ts = N.days[id].steps.map((x, i) => x.tsr ? [N.tasters[x.tsr].n, D.pk[i]] : null).filter(Boolean);
  const F = [t('d.f0'), t('d.f1'), t('d.f2')], liked = ts.filter(x => x[1] === 2).length;
  const today = new Date(), ds = today.getDate() + '/' + (today.getMonth() + 1);
  let h = '<div class="ticket" style="--sc:' + s.c + ';--sd:' + s.d + '"><div class="tkh"><div><small>' + t('d.tk') + '</small><b>' + t('d.tkSub', esc(j.t)) + '</b></div>' + thumb(id) + '</div><div class="tkb">';
  h += '<p class="tkl">' + t('d.made') + '</p><div class="bars">' + [['d.p', mv[0], '#14b37d'], ['d.h', mv[1], '#ff8a1f'], ['d.s', mv[2], '#2c62e3']].map(m => '<div class="row"><span>' + t(m[0]) + '</span><span class="tr"><i style="width:' + m[1] + '%;background:' + m[2] + '"></i></span><span class="v">' + Math.round(m[1]) + '%</span></div>').join('') + '</div>';
  h += '<div class="rline"><span>' + t('d.eLeft') + '</span><span>' + Math.round(D.e) + '%</span></div>';
  ts.forEach(x => h += '<div class="rline"><span>' + t('d.tst', esc(tx(x[0]))) + '</span><span>' + (x[1] != null ? F[x[1]] : '–') + '</span></div>');
  h += '<div class="rline"><span>' + t('j.pay') + '</span><span>' + esc(tx(j.pay)) + '</span></div><div class="rline"><span>' + t('j.hours') + '</span><span>' + esc(tx(j.hours)) + '</span></div>';
  h += '<div class="rline"><span>' + t('d.lines') + '</span><span>' + [...new Set(j.routes.map(r => tx(N.routeTypes[r.k].n)))].join(', ') + '</span></div><div class="rline"><span>' + t('d.out') + '</span><span>' + t('fc.' + j.fc) + '</span></div><div class="rline"><span>' + t('d.gear') + '</span><span>' + esc(tx(N.gear[j.gear].n)) + '</span></div>';
  h += '<div class="rline big"><span>' + t('d.rating') + '</span><span>' + (S.rate[id] ? S.rate[id] + '/5 · ' + t('d.r' + S.rate[id]) : '–') + '</span></div>';
  h += '<p class="tkmsg">' + t(liked >= 2 ? 'd.l2' : liked === 1 ? 'd.l1' : 'd.l0') + '</p>' + (j.grow ? '<p class="tkmsg grow">' + ic('next') + esc(tx(j.grow.rx)) + '</p>' : '') + '<div class="barcode"></div><span class="stamp"><b>' + t('d.stamp') + '</b><small>' + ds + '</small></span></div></div>';
  h += '<div class="cta center"><a class="btn pri" href="#job-' + dayBase(id) + '">' + t('d.seeLines') + '</a><a class="btn" href="#map">' + ic('map') + t('st.back') + '</a><button type="button" class="btn" id="again">' + ic('undo') + t('d.again') + '</button></div>';
  return h;
}
function bindTicket(id){ setTimeout(() => { const a = $('#again'); if(a) a.onclick = () => { S.days[id] = {i:0, m:{p:0,h:0,s:0}, e:100, pk:{}, done:1}; delete S.rate[id]; save(); route(); }; }, 0); }

/* ---------- swipe ---------- */
const DECK = (() => { const r = Object.keys(ALL); let s = 2026; for(let i = r.length - 1; i > 0; i--){ s = s * 16807 % 2147483647; const k = s % (i + 1); [r[i], r[k]] = [r[k], r[i]]; } return r; })();
const nextCard = () => DECK.find(id => S.sw[id] == null);
function cardHTML(id, under){
  const j = ALL[id], s = sec(j);
  return '<div class="card' + (under ? ' under' : '') + '" data-id="' + id + '" style="--sc:' + s.c + ';--sd:' + s.d + '">' + (under ? '' : '<span class="stamp2 y">' + t('sw.y') + '</span><span class="stamp2 n">' + t('sw.n') + '</span>') + '<div class="cart"><span class="chip sect">' + esc(tx(s.n)) + '</span>' + (j.gem ? '<span class="gemst">' + ic('star') + t('j.gem') + '</span>' : '') + A.job(j.art, j.sec) + '</div><div class="cbody"><h3>' + esc(j.t) + '</h3><div class="sub">' + esc(tx(j.sub)) + '</div><p>' + esc(tx(j.does)) + '</p><div class="chips">' + fcChip(j.fc) + '<span class="chip">' + ic('pin') + esc(stOf(j.at[0]).name) + (j.at.length > 1 ? ' +' + (j.at.length - 1) : '') + '</span></div></div></div>';
}
function pattern(){
  const n = Object.keys(S.sw).length; if(n < 12) return null;
  const top = o => Object.entries(o).sort((a, b) => b[1] - a[1])[0];
  const l = top(S.lk), d = top(S.nk);
  let s = t('sw.p1', l ? tx(N.styleNames[l[0]]) : '…');
  if(d && (!l || d[0] !== l[0])) s += t('sw.p2', tx(N.styleNames[d[0]]));
  const gems = topJobs(12).filter(id => S.sw[id] == null).slice(0, 2).map(id => ALL[id].t);
  return s + '.' + (gems.length ? t('sw.p3', gems.join(t('and'))) : '');
}
function vSwipe(){
  const id = nextCard(), n = Object.keys(S.sw).length, tot = DECK.length;
  let h = ptitle(t('sw.t'), t('sw.l', tot));
  h += '<div class="swprog"><div class="tr"><i style="width:' + (n / tot * 100) + '%"></i></div><span>' + t('sw.c', [n, tot]) + '</span></div>';
  if(!id){
    h += '<div class="panel done"><h3 class="h2">' + t('sw.done') + '</h3><p>' + t('sw.doneT') + '</p><div class="grid">' + topJobs(6).map(jcard).join('') + '</div><div class="cta"><a class="btn pri" href="#map">' + ic('map') + t('sw.map') + '</a><button type="button" class="btn" id="reswipe">' + ic('undo') + t('sw.again') + '</button></div></div>';
  } else {
    const nx = DECK.find(k => S.sw[k] == null && k !== id);
    h += '<div class="swarea"><button type="button" class="btn no big" data-sw="0">' + ic('x') + t('sw.n') + '</button><div class="deck" id="deck">' + (nx ? cardHTML(nx, 1) : '') + cardHTML(id) + '</div><button type="button" class="btn yes big" data-sw="1">' + ic('heart') + t('sw.y') + '</button></div><p class="muted small center">' + t('sw.k') + '</p>';
  }
  const p = pattern();
  if(p) h += '<div class="pattern"><div class="bub">' + ic('spark') + '<span>' + esc(p) + '</span></div></div>';
  return h;
}
function decide(v){
  const id = nextCard(); if(!id) return;
  const j = ALL[id]; S.sw[id] = v;
  if(v){ addR(j.r, 1); j.s.forEach(x => S.lk[x] = (S.lk[x] || 0) + 1); } else j.s.forEach(x => S.nk[x] = (S.nk[x] || 0) + 1);
  gain(2); const n = Object.keys(S.sw).length;
  if(n === 12 || (n > 12 && n % 10 === 0)) say(pattern(), 'smug');
  else if(Math.random() < .1) say(pick(tx(v ? N.petLines.like : N.petLines.nope)), v ? 'happy' : 'smug');
  checkBadges(); save(); route();
}
function bindSwipe(){
  const rs = $('#reswipe'); if(rs) rs.onclick = () => { S.sw = {}; save(); route(); };
  document.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => fling(+b.dataset.sw));
  const c = document.querySelector('#deck .card:not(.under)'); if(!c) return;
  let x0 = null, dx = 0;
  c.addEventListener('pointerdown', e => { x0 = e.clientX; c.setPointerCapture(e.pointerId); c.style.transition = 'none'; });
  c.addEventListener('pointermove', e => { if(x0 == null) return; dx = e.clientX - x0; c.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 16 + 'deg)'; c.querySelector('.y').style.opacity = Math.max(0, dx / 90); c.querySelector('.n').style.opacity = Math.max(0, -dx / 90); });
  const end = () => { if(x0 == null) return; x0 = null; c.style.transition = 'transform .3s cubic-bezier(.3,1.6,.5,1)'; if(Math.abs(dx) > 90) fling(dx > 0 ? 1 : 0); else { c.style.transform = ''; c.querySelector('.y').style.opacity = 0; c.querySelector('.n').style.opacity = 0; } dx = 0; };
  c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
}
function fling(v){
  const c = document.querySelector('#deck .card:not(.under)'); if(!c){ decide(v); return; }
  c.querySelector(v ? '.y' : '.n').style.opacity = 1;
  c.style.transition = 'transform .32s ease-in, opacity .32s'; c.style.transform = 'translateX(' + (v ? 560 : -560) + 'px) rotate(' + (v ? 26 : -26) + 'deg)'; c.style.opacity = 0;
  setTimeout(() => decide(v), 230);
}
document.addEventListener('keydown', e => { if(V !== 'swipe' || e.target.matches('input')) return; if(e.key === 'ArrowRight') fling(1); if(e.key === 'ArrowLeft') fling(0); });

/* ---------- hobbies ---------- */
function vHobbies(){
  let h = ptitle(t('h.t'), t('h.l'));
  h += N.hobbyGroups.map(g => '<div class="hg"><h3 class="h4">' + esc(tx(g.n)) + '</h3><div class="hchips">' + N.hobbies.filter(x => x.g === g.id).map(x => '<button type="button" class="hchip" data-h="' + x.id + '" aria-pressed="' + S.hob.includes(x.id) + '">' + ic(S.hob.includes(x.id) ? 'check' : 'star') + esc(tx(x.n)) + (x.joke ? ' <small>(' + t('h.joke') + ')</small>' : '') + '</button>').join('') + '</div></div>').join('');
  const sel = N.hobbies.filter(x => S.hob.includes(x.id));
  h += '<div class="hres">' + (sel.length ? sel.map(x => '<div class="hcard"><h4>' + esc(tx(x.n)) + '</h4><div class="hrow"><span class="lab">' + t('h.shows') + '</span><div>' + tx(x.sk).map(s => '<span class="skill">' + esc(s) + '</span>').join('') + '</div></div><div class="lvup">' + ic('bolt') + '<p><b>' + t('h.up') + ':</b> ' + esc(tx(x.up).replace(/^(Nästa nivå|Level up): /, '')) + '</p></div><div class="hrow"><span class="lab">' + t('h.jobs') + '</span><div class="jl">' + x.jobs.map(id => '<a href="#job-' + id + '">' + thumb(id, 'xs') + esc(ALL[id].t) + '</a>').join('') + '</div></div></div>').join('') : '<p class="muted empty">' + t('h.none') + '</p>') + '</div>';
  return h;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-h]'); if(!b || V !== 'hobbies') return;
  const id = b.dataset.h, x = N.hobbies.find(q => q.id === id);
  if(S.hob.includes(id)){ S.hob = S.hob.filter(k => k !== id); addR(x.r, -1.5); }
  else { S.hob.push(id); addR(x.r, 1.5); gain(3); if(x.gear && !S.gear.includes(x.gear)) unlock(x.gear); else say(pick(tx(N.petLines.hobby)) + ' ' + t('h.learn', tx(x.sk)[0].toLowerCase()), 'happy'); }
  checkBadges(); save(); const y = window.scrollY; $('#view').innerHTML = vHobbies(); window.scrollTo(0, y);
});

/* ---------- scenarios ---------- */
function vScen(){
  const n = Object.keys(S.sc).length, all = N.scenarios.length;
  let h = ptitle(t('s.t'), t('s.l'));
  h += '<div class="prog" aria-hidden="true">' + N.scenarios.map((s, i) => '<i class="' + (S.sc[i] != null ? 'd' : i === n ? 'c' : '') + '"></i>').join('') + '</div>';
  if(n < all){
    const s = N.scenarios[n];
    h += '<div class="scq"><span class="scn">' + t('s.of', [n + 1, all]) + '</span><span class="scic">' + ic(s.ic) + '</span><p class="sx">' + esc(tx(s.q)) + '</p></div><div class="choices n4">' + s.o.map((o, k) => '<button type="button" class="ch" data-sc="' + k + '" style="--tilt:' + ((k % 2) ? .7 : -.7) + 'deg"><span class="in"><span class="fr"><span class="cic">' + ic(o[2]) + '</span><b>' + esc(tx(o[0])) + '</b></span></span></button>').join('') + '</div>';
  }
  const tot = evidence();
  if(n === all || tot > 0){
    const sorted = Object.keys(S.r).sort((a, b) => S.r[b] - S.r[a]), mx = Math.max(1, ...Object.values(S.r));
    h += '<section class="sec"><h2 class="h2">' + (n === all ? t('s.mix') : t('s.mixSo')) + '</h2><p class="muted">' + t('s.mixL') + '</p><div class="panel bars mix">' + sorted.map(L => '<div class="row"><span><b>' + esc(tx(N.riasec[L].n)) + '</b></span><span class="tr"><i style="width:' + Math.max(0, S.r[L]) / mx * 100 + '%;background:' + N.riasec[L].c + '"></i></span><span class="v">' + Math.round(Math.max(0, S.r[L])) + '</span></div>').join('') + '</div>';
    if(n === all){ const a = sorted[0], b = sorted[1];
      h += '<p class="pull">' + t('s.pull', ['<b>' + esc(tx(N.riasec[a].n)) + '</b>', esc(tx(N.riasec[a].d)), '<b>' + esc(tx(N.riasec[b].n)) + '</b>', esc(tx(N.riasec[b].d))]) + '</p><div class="grid">' + topJobs(6).map(jcard).join('') + '</div><div class="cta"><button type="button" class="btn" id="rescen">' + ic('undo') + t('s.redo') + '</button></div>'; }
    h += '</section>';
  }
  return h;
}
document.addEventListener('click', e => {
  if(V !== 'scenarios') return;
  const b = e.target.closest('[data-sc]');
  if(b){ const n = Object.keys(S.sc).length, o = N.scenarios[n].o[+b.dataset.sc]; S.sc[n] = +b.dataset.sc; addR(o[1], 2); gain(4); if(Math.random() < .4) say(pick(tx(N.petLines.scen)), 'smug'); checkBadges(); save(); b.classList.add('picked'); setTimeout(route, 260); }
  if(e.target.closest('#rescen')){ S.sc = {}; save(); route(); }
});

/* ---------- overview ---------- */
let OF = 'all', OS = 'fit';
function vOver(){
  const ids = Object.keys(ALL), ev = evidence() >= 4;
  const swN = ids.filter(id => S.sw[id] != null).length, dN = Object.keys(N.days).filter(k => S.days[k] && S.days[k].done).length, vN = ids.filter(id => S.seen[id] || doneOf(id)).length;
  const vis = id => S.seen[id] || doneOf(id);
  const F = {all:() => true, ns:id => S.sw[id] == null, lk:id => S.sw[id] === 1, pa:id => S.sw[id] === 0, vi:id => vis(id), nv:id => !vis(id), pl:id => !!N.jobs[id]};
  let list = ids.filter(F[OF] || F.all);
  list.sort(OS === 'az' ? (a, b) => ALL[a].t.localeCompare(ALL[b].t, 'sv') : (a, b) => fit(b) - fit(a));
  let h = ptitle(t('o.t'), t('o.l'));
  h += '<div class="ostats">' + t('o.stats', [swN, ids.length, dN, Object.keys(N.days).length, vN]) + '</div>';
  h += '<div class="ofilt"><div class="chips scr">' + ['all', 'ns', 'lk', 'pa', 'vi', 'nv', 'pl'].map(k => '<button type="button" class="chip pk' + (OF === k ? ' on' : '') + '" data-of="' + k + '">' + t('o.' + k) + ' <small>' + ids.filter(F[k]).length + '</small></button>').join('') + '</div><label class="osort"><span>' + t('o.sort') + '</span><select id="osort"><option value="fit"' + (OS === 'fit' ? ' selected' : '') + '>' + t('o.sFit') + '</option><option value="az"' + (OS === 'az' ? ' selected' : '') + '>' + t('o.sAz') + '</option></select></label></div>';
  h += '<p class="note">' + t('o.help') + '</p><ul class="olist">' + (list.length ? list.map(id => { const j = ALL[id], f = Math.round(fit(id) * 100), dn = doneOf(id), rt = rateOf(id), sw = S.sw[id];
    const chips = [(sw === 1 ? '<span class="chip st y">' + ic('heart') + t('o.y') + '</span>' : sw === 0 ? '<span class="chip st n">' + ic('x') + t('o.n') + '</span>' : '<span class="chip st x">' + t('o.x') + '</span>'),
      (dn ? '<span class="chip st d">' + ic('check') + t('o.day') + (rt ? ' · ' + '<span class="stars">' + '★'.repeat(rt) + '<span>' + '★'.repeat(5 - rt) + '</span></span>' : '') + '</span>' : S.seen[id] ? '<span class="chip st v">' + ic('eye') + t('o.seen') + '</span>' : ''),
      (N.jobs[id] && !dn ? '<span class="chip play">' + ic('play') + t('j.play') + '</span>' : ''), (j.gem ? gemChip() : '')].join('');
    return '<li><a class="orow" href="#job-' + id + '">' + thumb(id) + '<span class="ot"><b>' + esc(j.t) + '</b><small>' + esc(tx(j.sub)) + '</small><span class="chips">' + chips + '</span></span><span class="ofit">' + (ev ? '<b>' + f + '%</b><span class="tr"><i style="width:' + f + '%"></i></span>' : '<small>' + t('o.little') + '</small>') + '<em>' + t('o.fit') + '</em></span></a></li>'; }).join('') : '<li class="muted empty">' + t('o.empty') + '</li>') + '</ul>';
  return h;
}
document.addEventListener('click', e => { if(V !== 'overview') return; const b = e.target.closest('[data-of]'); if(b){ OF = b.dataset.of; $('#view').innerHTML = vOver(); } });
document.addEventListener('change', e => { if(e.target.id === 'osort'){ OS = e.target.value; $('#view').innerHTML = vOver(); } });

/* ---------- gull panel ---------- */
function sideHTML(big){
  const l = lvl(), nxt = XPL[l + 1], pct = nxt ? (S.xp - XPL[l]) / (nxt - XPL[l]) * 100 : 100;
  const fig = '<div class="petfig" id="petfig" tabindex="0" role="button" aria-label="' + esc(t('p.poke')) + '">' + gullSVG() + '<div class="say">' + esc(S.last || pick(tx(N.petLines.hello))) + '</div></div>';
  const who = '<div class="pname"><h2 class="h2">' + esc(S.name || 'Gösta') + '</h2><button type="button" class="btn sm" data-rename>' + t('prof.rename') + '</button></div><div class="lvl">' + t('p.lvl', [l + 1, tx(N.levels[l])]) + '</div><div class="xp"><i style="width:' + pct + '%"></i></div><div class="small muted">' + (nxt ? t('p.next', nxt - S.xp) + (l < 2 ? t('p.adult') : '') : t('p.max')) + '</div>';
  const gear = '<h3 class="h4">' + t('p.gear') + '</h3><div class="ward">' + S.gear.filter(g => N.gear[g]).map(g => '<button type="button" data-gear="' + g + '" aria-pressed="' + (S.eq[N.gear[g].slot] === g) + '">' + esc(tx(N.gear[g].n)) + '</button>').join('') + '</div><p class="note">' + t('p.gearN') + '</p>';
  const badges = '<h3 class="h4">' + t('prof.badges') + ' <small class="muted">' + t('p.badgesN', [S.badges.length, N.badges.length]) + '</small></h3><div class="badges">' + N.badges.map(b => '<span class="bdg" title="' + esc(tx(b.d)) + '">' + badgeHTML(b, S.badges.includes(b.id)) + '<small>' + esc(tx(b.n)) + '</small></span>').join('') + '</div>';
  const lit = '<h3 class="h4">' + t('p.lit') + '</h3>' + (evidence() >= 5 ? '<ul class="toplist">' + topJobs(5).map(id => '<li><a href="#job-' + id + '">' + thumb(id, 'xs') + '<b>' + esc(ALL[id].t) + '</b><small>' + Math.round(fit(id) * 100) + '%</small></a></li>').join('') + '</ul>' : '<p class="small muted">' + t('p.litN') + '</p>');
  if(!big) return fig + who + gear + badges + lit;
  return '<div class="ptitle"><h1 class="h2">' + t('nav.pet') + '</h1><p>' + (LANG === 'sv' ? 'Den växer med allt du testar. Tryck på den om du vågar.' : 'It grows with everything you try. Poke it if you dare.') + '</p></div><div class="pp"><div class="pp-l">' + fig + '<div class="ppcard">' + who + '</div></div><div class="pp-r"><section class="ppcard">' + gear + '</section><section class="ppcard">' + badges + '</section><section class="ppcard">' + lit + '</section></div></div>';
}
function renderSide(){ const s = $('#side'); if(s) s.innerHTML = '<div class="pet">' + sideHTML() + '</div>'; if(V === 'pet') $('#view').innerHTML = sideHTML(true); }
function renderMini(){
  if(!$('#mini')) return;
  const l = lvl(), nxt = XPL[l + 1], pct = nxt ? (S.xp - XPL[l]) / (nxt - XPL[l]) * 100 : 100;
  $('#mini').innerHTML = '<span class="ring" style="--p:' + pct + '">' + gullSVG(null, true) + '</span>';
  $('#mini').setAttribute('aria-label', (S.name || 'Gösta') + ', ' + t('p.lvl', [l + 1, tx(N.levels[l])]));
}

/* ---------- header, profile, language ---------- */
function renderChrome(){
  document.documentElement.lang = LANG;
  const nav = [['map', 'map', 'nav.map'], ['swipe', 'cards', 'nav.swipe'], ['hobbies', 'star', 'nav.hob'], ['scenarios', 'talk', 'nav.scen'], ['overview', 'grid', 'nav.over']];
  const links = nav.map(n => '<a href="#' + n[0] + '" data-v="' + n[0] + '">' + ic(n[1]) + '<span>' + t(n[2]) + '</span></a>').join('');
  $('#tabs').innerHTML = links;
  $('#profbtn').innerHTML = ic('user') + '<span>' + t('prof') + '</span><b>' + LANG.toUpperCase() + '</b>';
  $('#toast').setAttribute('aria-label', t('nav.pet'));
}
function profMenu(open){
  const m = $('#prof');
  if(!open){ m.hidden = true; $('#profbtn').setAttribute('aria-expanded', 'false'); return; }
  m.innerHTML = '<div class="pmh">' + gullSVG('happy', true) + '<div><small>' + t('prof.name') + '</small><b>' + esc(S.name || 'Gösta') + '</b></div></div><label class="lab">' + ic('globe') + t('prof.lang') + '</label><div class="seg lang"><button type="button" data-lang="sv" aria-pressed="' + (LANG === 'sv') + '">Svenska</button><button type="button" data-lang="en" aria-pressed="' + (LANG === 'en') + '">English</button></div><label class="lab">' + ic('map') + t('prof.map') + '</label><div class="seg mapm"><button type="button" data-mapm="b" aria-pressed="' + (MAPM === 'b') + '">' + t('prof.mapB') + '</button><button type="button" data-mapm="a" aria-pressed="' + (MAPM === 'a') + '">' + t('prof.mapA') + '</button></div><label class="lab">' + ic('next') + t('prof.rt') + '</label><div class="seg rtm"><button type="button" data-rtm="b" aria-pressed="' + (RTM === 'b') + '">' + t('prof.rtB') + '</button><button type="button" data-rtm="a" aria-pressed="' + (RTM === 'a') + '">' + t('prof.rtA') + '</button></div><div class="pml"><button type="button" class="btn sm" data-rename>' + t('prof.rename') + '</button><a class="btn sm" href="#pet">' + t('prof.see') + ' · ' + S.badges.length + '/' + N.badges.length + '</a></div><button type="button" class="btn sm danger" data-reset>' + t('prof.reset') + '</button>';
  m.hidden = false; $('#profbtn').setAttribute('aria-expanded', 'true');
}
function setLang(l){ LANG = l; try{ localStorage.setItem(LKEY, l); }catch(e){} renderChrome(); renderMini(); renderSide(); const y = window.scrollY; route(); window.scrollTo(0, y); profMenu(true); }

document.addEventListener('click', e => {
  if(e.target.closest('#profbtn')){ profMenu($('#prof').hidden); return; }
  const lb = e.target.closest('[data-lang]'); if(lb){ setLang(lb.dataset.lang); return; }
  const mb = e.target.closest('[data-mapm]'); if(mb){ MAPM = mb.dataset.mapm === 'a' ? 'a' : 'b'; try{ localStorage.setItem(MKEY, MAPM); }catch(err){} hideTip(); const y = window.scrollY; route(); window.scrollTo(0, y); profMenu(true); return; }
  const rb = e.target.closest('[data-rtm]'); if(rb){ RTM = rb.dataset.rtm === 'a' ? 'a' : 'b'; try{ localStorage.setItem(RKEY, RTM); }catch(err){} const y = window.scrollY; route(); window.scrollTo(0, y); profMenu(true); return; }
  if(!e.target.closest('#prof') && !$('#prof').hidden) profMenu(false);
  if(e.target.closest('#prof a')) profMenu(false);
  const g = e.target.closest('[data-gear]');
  if(g && N.gear[g.dataset.gear]){ const k = g.dataset.gear, sl = N.gear[k].slot; S.eq[sl] = S.eq[sl] === k ? null : k; save(); say(S.eq[sl] ? t('p.look') : t('p.naked'), 'proud'); return; }
  if(e.target.closest('#mini')){ location.hash = '#pet'; return; }
  if(e.target.closest('#petfig')){ say(pick(tx(N.petLines.poke)), pick(['smug', 'shock', 'happy'])); return; }
    if(e.target.closest('[data-rename]')){ profMenu(false); nameModal(); return; }
  const rs = e.target.closest('[data-reset]');
  if(rs){ if(rs.dataset.sure){ S = fresh(); save(); profMenu(false); location.hash = '#map'; route(); renderSide(); renderMini(); nameModal(); } else { rs.dataset.sure = 1; rs.textContent = t('prof.sure'); } return; }
  const st = e.target.closest('.st[data-st]'); if(st){ location.hash = '#st-' + st.dataset.st; }
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && !$('#prof').hidden) profMenu(false);
  const st = e.target.closest && e.target.closest('.st[data-st]'); if(st && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); location.hash = '#st-' + st.dataset.st; }
});

function nameModal(){
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = '<form class="box"><div class="mg">' + A.gull({adult:lvl() >= 2, eq:S.eq, mood:'shock'}) + '</div><h2 class="h2">' + t('p.mT') + '</h2><p>' + t('p.mX') + '</p><label for="pn" class="lab">' + t('p.mN') + '</label><input id="pn" maxlength="20" autocomplete="off" value="' + esc(S.name || 'Gösta') + '"><div class="seg lang"><button type="button" data-lang2="sv" aria-pressed="' + (LANG === 'sv') + '">Svenska</button><button type="button" data-lang2="en" aria-pressed="' + (LANG === 'en') + '">English</button></div><button class="btn yel big" type="submit">' + t('p.mB') + '</button></form>';
  document.body.appendChild(m);
  const inp = m.querySelector('input'); inp.focus(); inp.select();
  m.querySelectorAll('[data-lang2]').forEach(b => b.onclick = () => { const nm = inp.value; m.remove(); LANG = b.dataset.lang2; try{ localStorage.setItem(LKEY, LANG); }catch(e){} renderChrome(); renderMini(); renderSide(); route(); nameModal(); const i2 = document.querySelector('#pn'); if(i2) i2.value = nm; });
  m.querySelector('form').onsubmit = ev => { ev.preventDefault(); S.name = inp.value.trim().slice(0, 20) || 'Gösta'; save(); m.remove(); renderMini(); renderSide(); say(t('p.hi', S.name), 'happy'); };
}

/* ---------- boot ---------- */
function start(d){
  load(d);
  renderChrome();
  window.addEventListener('hashchange', route);
  renderMini(); renderSide(); route();
  if(!S.name) nameModal();
  try{ window.claude?.hot?.snapshot?.(() => ({S})); }catch(e){}
}
if(window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data ?? {});
}
