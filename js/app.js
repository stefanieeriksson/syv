// js/app.js: the app: state and saving, map, job page, day player, swipe, hobbies, scenarios, overview, gull, routing
{
const N = window.NS, A = window.ART, GM = window.GAMES;
const ALL = Object.assign({}, N.jobs, N.more);
Object.keys(ALL).forEach(id => { if(!ALL[id].art) ALL[id].art = id; });
/* days: most belong to one job; engineer branch days (N.dayJob) belong to Ingenjör */
const DJ = id => N.jobs[id] || (N.dayJob && N.dayJob[id] ? Object.assign({}, N.jobs[N.dayJob[id].base], N.dayJob[id]) : null);
const dayBase = id => N.dayJob && N.dayJob[id] ? N.dayJob[id].base : id;
const daysOf = jid => Object.keys(N.days).filter(d => dayBase(d) === jid);
const KEY = 'nh.v2', LKEY = 'nh.lang';
const XPL = [0, 40, 100, 180, 280, 400];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- language ---------- */
let LANG = 'sv';
try{ LANG = localStorage.getItem(LKEY) === 'en' ? 'en' : 'sv'; }catch(e){}
const tx = v => v == null ? '' : (typeof v === 'object' && !Array.isArray(v) && 'sv' in v) ? v[LANG] : v;
const UI = {
 'nav.map':['Kartan','The map'],'nav.swipe':['Svep','Swipe'],'nav.hob':['Hobbys','Hobbies'],'nav.scen':['Scenarier','Scenarios'],'nav.over':['Översikt','Overview'],'nav.pet':['Din trut','Your gull'],
 'set':['Inställningar','Settings'],'set.alts':['Visa visningsalternativ','Show display alternatives'],'set.altsN':['A B C D byter utseende på allt, 1 2 3 ... byter en enskild sida. Dolt behåller det du valt.','A B C D switch the look of everything, 1 2 3 ... switch a single page. Hidden keeps what you picked.'],'set.look':['Utseende','Look'],'set.wel':['Välkomstsida','Welcome page'],
 'sk.original':['Original','Original'],'sk.tidtabell':['Tidtabell','Timetable'],'sk.nord':['Nord','Nord'],'sk.kvall':['Kväll','Evening'],
 'wv.steg':['Tre steg','Three steps'],'wv.fraga':['En fråga: kort','One question: cards'],'wv.fragb':['En fråga: med truten','One question: with the gull'],'wv.fragc':['En fråga: kortlek','One question: a hand of cards'],'wv.bro':['Bron','The bridge'],
 'w.t':['Vad passar mig?','What suits me?'],'w.l':['Från där du är nu till ett jobb du faktiskt gillar. Tre steg, i din takt.','From where you are now to a job you actually like. Three steps, at your own pace.'],
 'w.now':['Kompass','Compass'],'w.nowT':['Vem är du just nu? Några snabba frågor om vad du gillar och vad du är bra på.','Who are you right now? A few quick questions about what you like and what you are good at.'],
 'w.exp':['Utforska','Explore'],'w.expT':['Yrken som hänger ihop, svep, och spela en dag på jobbet.','Jobs that hang together, swiping, and playing a day at work.'],
 'w.gap':['Vägen dit','The way there'],'w.gapT':['Dina betyg mot förra årets antagning. Var kommer du in, och vad saknas?','Your grades against last year\'s admissions. Where do you get in, and what is missing?'],
 'w.go':['Börja med Kompass','Start with Compass'],'w.skip':['Jag kikar runt själv','I will look around myself'],'w.soon':['snart','soon'],
 'w.g1':['Hej! Jag är {0}, en trut. Jag har sett många jobb uppifrån.','Hi! I am {0}, a gull. I have seen a lot of jobs from above.'],'w.g2':['Ingen här kommer att säga åt dig vad du ska bli. Men vi kan ta reda på vad du verkar gilla, och hur du tar dig dit.','Nobody here will tell you what to become. But we can find out what you seem to like, and how to get there.'],'w.g3':['Börjar vi med dig?','Shall we start with you?'],'w.gGo':['Kör!','Let\'s go!'],
 'w.q':['Hur säker är du på vad du vill göra efter gymnasiet?','How sure are you about what you want to do after upper secondary school?'],'w.q1':['Ingen aning, ärligt talat','No idea, honestly'],'w.q1t':['Vi börjar med dig: vad du gillar och vad du är bra på.','We start with you: what you like and what you are good at.'],'w.q2':['Jag har några idéer','I have a few ideas'],'w.q2t':['Kolla yrken som hänger ihop med dem, och spela en dag.','Look at jobs that hang together with them, and play a day.'],'w.q3':['Jag vet typ, men kommer jag in?','I sort of know, but will I get in?'],'w.q3t':['Lägg in dina betyg och se var du kommer in.','Enter your grades and see where you get in.'],
 'w.bNow':['Nu','Now'],'w.bNowT':['Gymnasiet. Dina betyg. Det du gillar och det du är bra på.','Upper secondary. Your grades. What you like and what you are good at.'],'w.bLater':['Sen','Later'],'w.bLaterT':['Ett jobb du gillar. Egna pengar. Ett eget liv, var du vill.','A job you like. Your own money. Your own life, wherever you want.'],'w.bMid':['Vi hjälper dig bygga bron','We help you build the bridge'],'w.bGo':['Bygg bron','Build the bridge'],
 'nav.nu':['Kompass','Compass'],'nav.exp':['Utforska','Explore'],'nav.gap':['Vägen dit','The way there'],'nav.yh':['YH','YH'],
 'x.fam':['Yrkesfamiljer','Job families'],'x.swipe':['Svep (Ja eller nej)','Swipe (Yes or no)'],'x.match':['Min matchning','My match'],
 'nu.t':['Kompass: du, just nu','Compass: you, right now'],'set.nu':['Kompass-sidan','Compass page'],'nv.0':['Steg för steg','Step by step'],'nv.3d':['Din vägg, putsad','Your wall, polished'],'nv.3e':['Din vägg, steg för steg','Your wall, step by step'],'nv.3f':['Din vägg som profil','Your wall as a profile'],'fv.2':['Fast karta, flera utbildningar','Sticky map, several educations'],'f2.tap':['Välj en eller flera utbildningar så lyser deras yrken upp i kartan.','Pick one or more educations and their jobs light up in the map.'],'f2.close':['Stäng','Close'],
 'fv.3':['Karta med områden till höger','Graph with the areas on the right'],'fv.4':['Stor karta, områden att fälla ut','Big graph, areas to unfold'],'fv.5':['Kompakt karta som zoomar in','Compact graph that zooms in'],'f5.tap':['Fäll ut ett eller två områden så zoomar kartan in.','Unfold one or two areas and the map zooms in.'],'f3.tap':['Tryck på ett område eller en utbildning så lyser yrkena upp i kartan.','Tap an area or an education and its jobs light up in the map.'],'f4.tap':['Fäll ut ett område så lyser dess yrken upp i kartan.','Unfold an area and its jobs light up in the map.'],
 'f4.done':['Dagen är spelad','Day played'],'f4.todo':['Dag att spela','Day to play'],'f4.count':['{0} av {1} dagar spelade','{0} of {1} days played'],'f4.open':['Fäll ut alla','Unfold all'],'f4.fold':['Fäll ihop alla','Fold all'],
 'set.fam':['Yrkesfamiljer','Job families'],'fv.0':['Som förut','As before'],'fv.1':['Område + utbildningar','Area + educations'],'set.top':['Översikt','Overview'],'tv.0':['Som förut','As before'],'tv.1':['Grupperad, med stjärnor','Grouped, with stars'],
 'nav.top':['Översikt','Overview'],'pin':['Stjärnmärk','Star it'],'pinned':['Stjärnmärkt','Starred'],
 'f1.flt':['Visar','Showing'],'f1.clear':['Visa alla','Show all'],'f1.areas':['Område','Area'],'f1.list':['Grupper','Groups'],'f1.byA':['Område','Area'],'f1.byE':['Utbildning','Education'],'f1.tapA':['Tryck på ett område för att lysa upp det i kartan.','Tap an area to light it up in the map.'],'f1.tapE':['Tryck på en utbildning för att se vilka yrken den leder till.','Tap an education to see which jobs it leads to.'],'f1.more':['och {0} dörrar till utanför kartan','and {0} more doors outside the map'],
 't1.st':['Stjärnmärkta','Starred'],'t1.sort':['Sortera','Sort'],'t1.sFit':['Intresse','Interest'],'t1.sArea':['Område','Area'],'t1.sEdu':['Utbildning','Education'],'t1.areas':['Områden','Areas'],'t1.allA':['Alla','All'],'t1.other':['Andra vägar in','Other ways in'],'t1.pinT':['Dina stjärnor','Your stars'],'t1.pinN':['Tryck på stjärnan vid ett yrke för att spara det här uppe.','Tap the star by a job to keep it up here.'],'nu.l':['Din startpunkt. Inga rätt eller fel, bara du.','Your starting point. No right or wrong, just you.'],
 'nu.sum':['{0} av {1} lägen · {2} hobbys · {3} av {4} framtidsfrågor','{0} of {1} situations · {2} hobbies · {3} of {4} future questions'],
 'nu.sc':['Hur tänker du?','How you think'],'nu.scL':['Snabba lägen. Välj det som låter mest som du.','Quick situations. Pick what sounds most like you.'],
 'nu.hob':['Fritiden','Free time'],'nu.hobL':['Välj allt som stämmer. Det säger mer än du tror.','Pick everything that fits. It says more than you think.'],
 'nu.fut':['Sen då?','Later on'],'nu.futL':['Inga måsten. Men det hjälper oss att visa rätt saker i Vägen dit.','No musts. But it helps us show the right things in The way there.'],
 'nu.next':['Klart: till översikten','Done: to your overview'],'j.peekGo':['Spela hela dagen','Play the whole day'],'j.foldRoutes':['Vägar in','Ways in'],'j.foldPiv':['Samma utbildning, andra dörrar','Same training, other doors'],'set.jobv':['Yrkessidan','Job page'],'jv.a':['Original','Original'],'jv.b':['Kompakt','Compact'],'jv.c':['Berättelse','Story'],'nu.next1':['Nästa: fritiden','Next: free time'],'nu.next2':['Nästa: nyfiken på','Next: curious about'],'nu.next3':['Nästa: sen då','Next: later on'],'nu.lt':['Nyfiken på','Curious about'],'nu.ltL':['Vad gillar du att lära dig om? Välj allt som lockar, även sånt som inte är ett skolämne.','What do you like learning about? Pick everything that tempts you, even things that are not a school subject.'],'nu.none':['Inget av det här','None of these'],'s.prev':['Föregående','Previous'],'s.back':['Tillbaka till där jag var','Back to where I was'],'nu.hobN':['{0} valda','{0} picked'],'nu.so':['Det här ser vi hittills','What we see so far'],'nu.soN':['Svara på några frågor så börjar din bild synas här.','Answer a few questions and your picture starts to show here.'],'nu.jobs':['Yrken som passar','Jobs that fit'],'nu.all':['Se hela matchningen','See your full match'],
 'f.home':['Var bor du nu?','Where do you live now?'],
 'f.move':['Kan du tänka dig att flytta för att plugga?','Could you move to study?'],'f.move0':['Nej, helst inte','No, rather not'],'f.move1':['Kanske, inte för långt','Maybe, not too far'],'f.move2':['Ja, gärna!','Yes, happily!'],
 'f.study':['Hur länge orkar du plugga efter gymnasiet?','How long could you study after school?'],'f.study0':['Helst inte alls','Rather not at all'],'f.study1':['Upp till 2 år','Up to 2 years'],'f.study2':['3–4 år','3–4 years'],'f.study3':['5 år eller mer','5 years or more'],
 'f.pay':['Hur viktig är lönen?','How important is the pay?'],'f.pay0':['Inte så viktig','Not that important'],'f.pay1':['Lagom','Medium'],'f.pay2':['Väldigt viktig','Very important'],
 'f.life':['Vad är viktigast om tio år? (välj gärna flera)','What matters most in ten years? (pick several if you like)'],'f.life0':['Ett jobb jag gillar','A job I like'],'f.life1':['Egna pengar','My own money'],'f.life2':['Tid för familj och vänner','Time for family and friends'],'f.life3':['Frihet att flytta och resa','Freedom to move and travel'],'f.life4':['Att göra skillnad','Making a difference'],
 'fam.t':['Yrkesfamiljer','Job families'],'fam.l':['Yrken som hänger ihop. Peka på ett yrke för att se dess grannar, klicka för att öppna det.','Jobs that hang together. Point at a job to see its neighbours, click to open it.'],
 'fam.by':['Gruppera efter','Group by'],'fam.edu':['Samma utbildning','Same education'],'fam.kind':['Typ av jobb','Kind of job'],'fam.area':['Område','Area'],'fam.play':['Bara de du kan spela','Only playable ones'],
 'fam.lgE0':['samma utbildning räcker','the same education is enough'],'fam.lgE1':['en kurs eller två extra','a course or two extra'],'fam.lgE2':['längre påbyggnad','a longer top-up'],
 'fam.lgK':['nära jobb (grannar)','close jobs (neighbours)'],'fam.lgA':['hör till familjen','belongs to the family'],'fam.lgX':['samma utbildning, annan dörr','same education, other door'],
 'fam.big':['spelbart yrke','playable job'],'fam.list':['Alla grupper','All groups'],'fam.loose':['Inte kopplade än','Not linked yet'],'fam.looseN':['De här yrkena saknar en koppling i det här läget. Det är en lucka i vårt innehåll, inte i yrket.','These jobs have no link in this view. That is a gap in our content, not in the job.'],
 'gap.t':['Vägen dit','The way there'],'gap.l':['Dina betyg mot förra årets antagning. Var kommer du in?','Your grades against last year\'s admissions. Where do you get in?'],
 'prof':['Profil','Profile'],'prof.lang':['Språk','Language'],'prof.name':['Din trut heter','Your gull is called'],'prof.rename':['Byt namn','Rename'],'prof.reset':['Börja om från noll','Start over from scratch'],'prof.sure':['Tryck igen för att radera allt','Tap again to erase everything'],'prof.badges':['Klistermärken','Stickers'],'prof.see':['Se truten','See your gull'],
 
 
 
 'back.map':['Utforska','Explore'],
 'j.play':['Spelbar dag','Playable day'],'j.gem':['Dold pärla','Hidden gem'],'j.exL':['Hållplatsen är bara ett exempel. Jobbet finns på många ställen:','The stop is just an example. This job is in many places:'],
 'j.pay':['Lön (ungefär)','Pay (approx.)'],'j.hours':['Arbetstider','Hours'],'j.way':['Vägen in','Way in'],'j.close':['Granne till','Next door to'],'j.closeP':['som du kan spela','which you can play'],
 'j.start':['Spela en dag som {0}','Play a day as {0}'],'j.cont':['Fortsätt dagen','Continue the day'],'j.ticket':['Se din biljett','See your ticket'],'j.showMap':['Visa på kartan','Show on the map'],
 'j.need':['Du behöver','You need'],'j.sc':['Andra chans','Second chance'],
 'j.dG':['Betyg','Grades'],'j.dP':['Polisens tester','Police tests'],'j.pol':['Polisutbildningen har egen antagning. Betygen gör dig behörig, sen avgör tester och intervjuer.','Police education has its own admission. Grades make you eligible; then tests and interviews decide.'],
 'j.grades':['Betygskoll (demo)','Grades check (demo)'],'j.mv':['Ditt meritvärde','Your merit value'],'j.mvN':['Max är 22,5 (20 från betygen plus upp till 2,5 meritpoäng). Gränserna är påhittade exempel, inte riktiga siffror. Riktiga finns på antagning.se.','Max is 22.5 (20 from grades plus up to 2.5 merit points). The cut-offs are made-up examples, not real figures. Real ones are on antagning.se.'],
 'j.in':['In','In'],'j.polCut':['Polis: antagningen avgörs av tester och intervjuer, inte bara betyg.','Police: admission is decided by tests and interviews, not only grades.'],'j.below':['Under strecket? Kolla de gula andra-chans-hållplatserna: komvux, basår, högskoleprovet eller en annan linje in.','Below the line? Look at the yellow second-chance stops: komvux, a foundation year, the aptitude test or another line in.'],
 'j.nb':['Grannar till {0}','Next door to {0}'],'j.nbL':['Samma sorts jobb, fast färre har hört talas om dem.','Same kind of work, but fewer people have heard of them.'],
 'j.fcN':['Jobbutsikterna är demovärden i prototypen. En riktig version skulle använda Arbetsförmedlingens Yrkesbarometer, som är öppen data.','Job outlooks are demo values in this prototype. A real version would use Arbetsförmedlingen\'s Yrkesbarometer, which is open data.'],
 'j.payN':['Avrundad lön per månad före skatt, ungefär. Riktiga siffror finns hos SCB.','Rounded monthly pay before tax, approximate. Real figures are at Statistics Sweden (SCB).'],
 'fc.sun':['Många jobb','Many jobs'],'fc.cloud':['Viss konkurrens','Some competition'],'fc.crowded':['Trångt','Crowded'],
 'd.as':['En dag som {0}','A day as {0}'],'d.p':['Människor','People'],'d.h':['Händer','Hands'],'d.s':['Skärm','Screen'],'d.e':['Energi','Energy'],'d.next':['Vidare','Next'],'d.end':['Avsluta dagen','End the day'],
 'd.try':['Testa jobbet','Try the job'],'d.drag':['Du kan också dra och släppa.','You can also drag and drop.'],'d.youDo':['Du gör redan det här när du','You already do this when you'],'d.go':['Kör!','Let\'s go!'],'d.pro':['Så tänker ett proffs','How a pro thinks'],'d.feel':['Hur kändes det?','How did that feel?'],'d.f0':['Inte min grej','Not my thing'],'d.f1':['Helt okej','It was okay'],'d.f2':['Det här var kul','That was fun'],'d.noScore':['Inga poäng. Det här är bara för dig.','No score. This is just for you.'],
 'd.rateQ':['Skulle du vilja jobba som {0}?','Would you want to work as {0}?'],'d.r1':['Nej tack','No thanks'],'d.r2':['Tveksamt','Doubtful'],'d.r3':['Kanske','Maybe'],'d.r4':['Gärna','Sure'],'d.r5':['Ja, direkt!','Yes, right now!'],'d.over':['Dagen är slut!','That\'s the day!'],
 'd.tk':['Enkelbiljett','Single ticket'],'d.tkSub':['En dag som {0}','A day as {0}'],'d.made':['Dagen var gjord av','The day was made of'],'d.eLeft':['Energi kvar','Energy left'],'d.tst':['Test: {0}','Taster: {0}'],'d.lines':['Linjer in','Lines in'],'d.out':['Utsikter (demo)','Outlook (demo)'],'d.gear':['Ny grej till truten','New gear for the gull'],'d.rating':['Ditt betyg','Your rating'],
 'd.l2':['Du gillade de flesta testerna. Värt att lägga märke till.','You enjoyed most of the tasters. Worth noticing.'],'d.l1':['Ett test klickade. Kolla grannjobben, de använder samma sorts tänkande.','One taster clicked. Look at the jobs next door: they use the same kind of thinking.'],'d.l0':['Inte din grej? Bra att veta. Grannjobben funkar ganska annorlunda.','Not your thing? Useful to know. The jobs next door work quite differently.'],
 'd.seeLines':['Linjer in och grannjobb','Lines in and jobs next door'],'d.again':['Spela igen','Play again'],'d.stamp':['GODKÄND','VALID'],
 'sw.t':['Svep din framtid','Swipe your future'],'sw.l':['{0} jobb, ca fem minuter. Höger = kanske jag, vänster = nej tack.','{0} jobs, about five minutes. Right = maybe me, left = no thanks.'],
 'sw.c':['{0} av {1} svepta','{0} of {1} swiped'],'sw.k':['Piltangenterna funkar också.','Arrow keys work too.'],'sw.y':['Japp','Into it'],'sw.n':['Nej','Nope'],'sw.done':['Leken är slut!','Deck done!'],'sw.doneT':['Kartan lyser nu där du kanske passar. Dina bästa matchningar:','The map now lights up where you might fit. Your top matches:'],'sw.map':['Se yrkesfamiljerna','See the job families'],'sw.again':['Svep igen','Swipe again'],
 'sw.p1':['Du väljer hela tiden jobb med {0}','You keep picking jobs with {0}'],'sw.p2':[', och skippar de som handlar om {0}',', and skipping ones built around {0}'],'sw.p3':[' På väg som kanske passar: {0}.',' Coming up that might fit: {0}.'],'and':[' och ',' and '],
 'h.t':['Dina hobbys är redan skills','Your hobbies are already skills'],'h.l':['Tryck på allt du gör utanför skolan, även det som inte känns "nyttigt".','Tap everything you do outside school, even the stuff that doesn\'t feel "useful".'],
 'h.shows':['Visar redan','Already shows'],'h.up':['Nivå upp','Level up'],'h.jobs':['Jobb som använder det','Jobs that use it'],'h.none':['Inget valt än. Att ta hand om syskon räknas. Gaming också.','Nothing picked yet. Looking after siblings counts. So does gaming.'],'h.learn':['Jag lärde mig: {0}.','I learned: {0}.'],'h.joke':['skämt, typ','sort of a joke'],
 's.t':['Vad gör du?','What would you do?'],'s.l':['Åtta vardagslägen, inga rätta svar, bara vad du dras mot.','Eight everyday situations, no right answers, just what you lean towards.'],
 's.of':['{0} av {1}','{0} of {1}'],'s.mix':['Din intressemix','Your interest mix'],'s.mixSo':['Din intressemix hittills','Your interest mix so far'],'s.mixL':['Byggd av allt du gör här: svep, hobbys, dagar och scenarierna. Den bygger på RIASEC, en modell som studie- och yrkesvägledare använder. Det är en mix, inte en etikett, och den ändras.','Built from everything you do here: swipes, hobbies, days and these scenarios. It\'s based on RIASEC, a model career counsellors use. It\'s a mix, not a label, and it will change.'],
 's.pull':['Starkast drag: {0} ({1}) och {2} ({3}).','Strongest pull: {0} ({1}) and {2} ({3}).'],'s.redo':['Gör scenarierna igen','Do the scenarios again'],
 'o.t':['Översikt','Overview'],'o.l':['Alla jobb: vad du svept, vilka dagar du spelat och hur bra de passar dig.','Every job: what you swiped, which days you played and how well they fit you.'],
 'o.all':['Alla','All'],'o.ns':['Inte svepta','Not swiped'],'o.lk':['Gillade','Liked'],'o.pa':['Nej tack','Passed'],'o.vi':['Besökta','Visited'],'o.nv':['Inte besökta','Not visited'],'o.pl':['Spelbara','Playable'],'o.sFit':['Bäst match först','Best fit first'],'o.sAz':['A–Ö','A–Z'],'o.sort':['Sortera','Sort'],
 'o.fit':['Passar dig','Fits you'],'o.little':['För lite data','Not enough data'],'o.y':['Gillad','Liked'],'o.n':['Nej tack','Passed'],'o.x':['Inte svept','Not swiped'],'o.seen':['Besökt','Visited'],'o.day':['Dag spelad','Day played'],'o.notSeen':['Inte besökt','Not visited'],
 'o.stats':['{0} av {1} svepta · {2} av {3} dagar spelade · {4} besökta','{0} of {1} swiped · {2} of {3} days played · {4} visited'],'o.empty':['Inga jobb matchar filtret.','No jobs match this filter.'],'o.help':['Matchningen räknas fram av dina svep, hobbys, scenarier, tester och betyg på dagarna.','The fit is worked out from your swipes, hobbies, scenarios, tasters and day ratings.'],
 'p.lvl':['Nivå {0}: {1}','Level {0}: {1}'],'p.next':['{0} XP till nästa nivå.','{0} XP to the next level.'],'p.adult':[' Vuxna fjädrar på nivå 3.',' Adult feathers at level 3.'],'p.max':['Maxnivå. Legend.','Max level. Legend.'],'p.gear':['Grejer','Gear'],'p.gearN':['Spela klart en dag eller lägg till hobbys för att låsa upp mer.','Finish a day or add hobbies to unlock more.'],
 'p.lit':['Jobb som passar dig just nu','Jobs that fit you right now'],'p.litN':['Svep, lägg till hobbys eller spela en dag så dyker jobben som passar dig upp här.','Swipe, add hobbies or play a day and the jobs that suit you show up here.'],'p.poke':['Peta på truten','Poke your gull'],
 'p.mT':['En trut har landat på din spårvagn.','A gull just landed on your tram.'],'p.mX':['Den tänker inte gå. Den är din nu. Den växer när du utforskar jobb, och den har åsikter.','It won\'t leave. It\'s yours now. It grows as you explore jobs, and it has opinions.'],'p.mN':['Döp din trut','Name your gull'],'p.mB':['Det heter den','That\'s its name'],
 'p.hi':['Hej. Jag heter {0}. Jag gillar räkmackor och att döma. Börja med att svepa.','Hi. I\'m {0}. I like prawn sandwiches and judging. Start with Swipe.'],'p.newGear':['Ny grej: {0}. Jag ser fantastisk ut.','New gear: {0}. I look incredible.'],'p.look':['Ja. Det här är min look nu.','Yes. This is my look now.'],'p.naked':['Naken. Befriande.','Naked. Liberating.'],'p.now':[' Jag är nu: {0}.',' I\'m now: {0}.'],'p.badge':['Nytt klistermärke: {0}!','New sticker: {0}!'],'p.badgesN':['{0} av {1}','{0} of {1}'],
 
 
 
 
 
 
 
 'loading':['Laddar kartan...','Loading the map...'],
 'j.ticketS':['klar','done'],'j.contS':['fortsätt','continue'],'j.dHs':['Högskole\u00adprov','Aptitude test'],
 'rp.t':['Vägar in','Ways in'],'rp.l':['Som en reseplanerare: välj var du står, se hur lång resan är och var du kan byta. Tryck på en resa för alla hållplatser. År 0 är när du tar studenten.','Like a journey planner: pick where you are now, see how long the trip takes and where you can change. Tap a trip for every stop. Year 0 is when you finish upper secondary.'],
 'rp.doors':['Två dörrar in till högskolan, alltid.','Two doors into university, always.'],'rp.doorsT':['Du kommer in med betygen eller med högskoleprovet. Du kan söka med båda samtidigt, och provet kan du skriva flera gånger.','You get in with your grades or with the aptitude test (högskoleprovet). You can apply with both at once, and you can take the test several times.'],
 'rp.from':['Jag...','I...'],'rp.s_have':['har rätt kurser','have the right courses'],'rp.s_miss':['saknar några kurser','am missing some courses'],'rp.s_work':['vill jobba först','want to work first'],
 'rp.y0':['Studenten','Graduation'],'rp.yr':['år {0}','year {0}'],'rp.ca':['ca {0} år','about {0} yrs'],'rp.byten':['{0} byten','{0} changes'],'rp.byte1':['1 byte','1 change'],
 'rp.common':['Vanligast','Most common'],'rp.fast':['Snabbast','Fastest'],'rp.twoD':['betyg eller högskoleprov','grades or aptitude test'],
 'rp.ty_study':['Plugga','Study'],'rp.ty_work':['Jobba','Work'],'rp.ty_prep':['Komvux/basår','Komvux/foundation'],'rp.ty_abroad':['Utomlands','Abroad'],
 'pv.t':['Samma utbildning, andra dörrar','Same training, other doors'],'pv.l':['En bonus: om du pluggar {0} kan du också bli...','A bonus: if you study {0}, you could also become...'],'pv.e0':['Inget extra','Nothing extra'],'pv.e1':['Lite extra','A little extra'],'pv.e2':['Påbyggnad','Further study'],
 'br.t':['Olika sorters ingenjörer','Different kinds of engineer'],'br.l':['Ingenjör är inte ett jobb utan många. Samma start (matte och fysik) men väldigt olika vardagar. Tre av dem kan du spela.','Engineer isn\'t one job but many. The same start (maths and physics), but very different days. You can play three of them.'],'br.play':['Spela en dag','Play a day'],'br.read':['Läs mer','Read more'],
};
const t = (k, a) => { let s = (UI[k] || [k, k])[LANG === 'en' ? 1 : 0]; if(a != null) [].concat(a).forEach((v, i) => { s = s.split('{' + i + '}').join(v); }); return s; };

/* ---------- state ---------- */
const fresh = () => ({name:'', xp:0, r:{R:0,I:0,A:0,S:0,E:0,C:0}, lk:{}, nk:{}, sw:{}, hob:[], sc:{}, days:{}, rate:{}, enj:{}, seen:{}, gear:['rakmacka'], eq:{hold:'rakmacka'}, mood:'smug', last:'', badges:[], fut:{}, pin:{}, pinp:{}, learn:[], none:{}});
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
  if(V === 'nu' && window.nuSay && window.nuSay(LK.nuv || '0', text)){ renderSide(); renderMini(); return; }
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
  clearTimers(); closeJobModal();
  { const tt = $('#toast'); if(tt) tt.classList.remove('on'); }
  const h = (location.hash || '#nu').slice(1);
  const [v, ...rest] = h.split('-'); const arg = rest.join('-');
  V = v;
  document.querySelectorAll('[data-v]').forEach(a => { const on = a.dataset.v === v || (a.dataset.v === 'utforska' && ['familjer', 'swipe', 'job', 'day'].includes(v)); if(on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const view = $('#view');
  // the map and the workplace pages are retired (the workplace data stays in content/): old links land on Yrkesfamiljer or the job
  if(v === 'map' || v === 'wp'){ location.replace(v === 'map' && arg && ALL[arg] ? '#job-' + arg : '#familjer'); return; }
  if(v === 'hobbies' || v === 'scenarios'){ location.replace('#nu'); return; }
  if(v === 'utforska'){ location.replace('#familjer'); return; }
  if(v === 'swipe') view.innerHTML = xtabs('swipe') + vSwipe();
  else if(v === 'nu') view.innerHTML = vNu();
  else if(v === 'familjer') view.innerHTML = xtabs('familjer') + vFam();
  else if(v === 'vagen') view.innerHTML = vGap();
  else if(v === 'yh') view.innerHTML = vYh();
  else if(v === 'overview') view.innerHTML = vOver();
  else if(v === 'pet') view.innerHTML = sideHTML(true);
  else if(v === 'job' && ALL[arg]){ S.seen[arg] = 1; save(); view.innerHTML = vJob(arg); }
  else if(v === 'day' && N.days[arg]) view.innerHTML = vDay(arg);
  else { V = 'nu'; view.innerHTML = vNu(); }
  if(V === 'swipe') bindSwipe();
  if(V === 'job') bindCalc();
  if(V === 'day') bindDay(arg);
  if(V === 'familjer') bindFam();
  if(V === 'vagen' && window.bindGap) window.bindGap();
  document.body.dataset.view = V;
  window.scrollTo(0, 0);
  if(V === 'nu' && window.nuAfter) window.nuAfter(LK.nuv || '0');
  if(window.pageView) window.pageView(V, arg || '');
}

/* job */
function vJob(id){
  const j = ALL[id], anchor = N.jobs[id], s = sec(j);
  // The page is built in parts, so we can try other orders and layouts (LK.shownJobv(): a original, b compact, c story; the 1 2 3 in the hero).
  let back = '<a class="back" href="#familjer">' + ic('back') + t('back.map') + '</a>', hero = '', facts = '', extra = '', routes = '', piv = '', nbs = '', note = '';
  hero += '<section class="jhero" style="--sc:' + s.c + ';--sd:' + s.d + '">' + altDots('jv', 'jvdots') + '<div class="jart">' + A.job(j.art, j.sec) + '</div><div class="jtxt"><span class="chip sect">' + esc(tx(s.n)) + '</span><h2 class="jtitle">' + esc(j.t) + '</h2><div class="jsub">' + esc(tx(j.sub)) + '</div><p class="lede">' + esc(tx(j.does)) + '</p><div class="chips">' + fcChip(j.fc) + (j.gem ? gemChip() : '') + pinBtn(id, true) + '</div>';
  if(anchor){ const ds = daysOf(id);
    if(ds.length > 1) hero += '<p class="small bnote">' + esc(tx(j.branchNote)) + '</p><div class="cta brpick">' + ds.map(d => { const dj = DJ(d), st = S.days[d], br = (N.engBranches || []).find(b => b.day === d); return '<a class="btn' + (d === id ? ' big yel' : ' big') + '" href="#day-' + d + '">' + ic(st && st.done ? 'check' : 'play') + '<span>' + esc(br ? tx(br.t) : dj.t) + (st && st.done ? ' · ' + t('j.ticketS') : st && st.i ? ' · ' + t('j.contS') : '') + '</span></a>'; }).join('') + '</div>';
    else { const d = S.days[id]; hero += '<div class="cta"><a class="btn big yel" href="#day-' + id + '">' + ic('play') + (d && d.done ? t('j.ticket') : d && d.i ? t('j.cont') : t('j.start', esc(j.t))) + '</a></div>'; } }
  hero += '</div></section>';
  facts += '<div class="facts">';
  if(anchor) facts += '<div class="fact f1">' + ic('chart') + '<b>' + t('j.pay') + '</b>' + esc(tx(j.pay)) + '<small>' + t('j.payN') + '</small></div><div class="fact f2">' + ic('clock') + '<b>' + t('j.hours') + '</b>' + esc(tx(j.hours)) + '</div><div class="fact f3">' + ic('doc') + '<b>' + t('j.need') + '</b>' + esc(tx(j.req)) + '</div>';
  else { facts += '<div class="fact f1">' + ic('next') + '<b>' + t('j.way') + '</b>' + esc(tx(j.route)) + '</div>'; if(j.p) facts += '<div class="fact f2">' + ic('play') + '<b>' + t('j.close') + '</b><a href="#job-' + j.p + '">' + esc(N.jobs[j.p].t) + '</a>, ' + t('j.closeP') + '</div>'; }
  facts += '</div>';
  if(anchor){
    if(j.perk) extra += perkHTML(j.perk);
    if(id === 'ingenjor') extra += branchHTML();
    if(j.grow) extra += growHTML(j.grow);
    routes = routesHTML(j);
    if(j.piv) piv = pivHTML(j);
    nbs = '<section class="sec"><h2 class="h2">' + t('j.nb', esc(j.t)) + '</h2><p class="muted">' + t('j.nbL') + '</p><div class="grid">' + j.nb.map(jcard).join('') + '</div><p class="note">' + t('j.fcN') + '</p></section>';
  } else note = '<p class="note">' + t('j.fcN') + '</p>';
  const getin = window.gapJob ? window.gapJob(id, {S, save, t, tx, esc, ic, thumb, ALL, N, LANG, fit}) : '';
  const v = LK.shownJobv ? LK.shownJobv() : 'a';
  if(v === 'b') return back + hero + '<div class="jcols"><div class="jmain">' + extra + routes + piv + nbs + note + '</div><aside class="jside">' + facts + getin + '</aside></div>';
  if(v === 'c'){
    const day = anchor && N.days[id], m = day && day.steps.find(x => x.x);
    const peek = m ? '<section class="sec jpeek panel"><span class="jpt">' + esc(m.tm) + '</span><p>' + esc(tx(m.x)) + '</p><a class="btn yel" href="#day-' + id + '">' + ic('play') + t('j.peekGo') + '</a></section>' : '';
    const fold = (title, inner) => inner ? '<details class="sec jfold"><summary class="h2">' + title + '</summary>' + inner + '</details>' : '';
    return back + hero + peek + getin + facts + fold(t('j.foldRoutes'), routes) + fold(t('j.foldPiv'), piv) + extra + nbs + note;
  }
  return back + hero + facts + extra + getin + routes + piv + nbs + note;
}
/* ---------- ways in (routes): a journey planner ---------- */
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
function routesHTML(j){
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
document.addEventListener('click', e => { const b = e.target.closest('[data-rs]'); if(!b) return; RSTART = b.dataset.rs; const sct = $('#rp'), id = (location.hash.match(/^#job-(.+)$/) || [])[1]; if(sct && id && N.jobs[id]){ const tmp = document.createElement('div'); tmp.innerHTML = routesHTML(N.jobs[id]); sct.replaceWith(tmp.firstChild); } });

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
  if(window.pageView) window.pageView('taster', tid);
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
  h += '<div class="cta center"><a class="btn pri" href="#job-' + dayBase(id) + '">' + t('d.seeLines') + '</a><a class="btn" href="#familjer">' + ic('grid') + t('back.map') + '</a><button type="button" class="btn" id="again">' + ic('undo') + t('d.again') + '</button></div>';
  return h;
}
function bindTicket(id){ setTimeout(() => { const a = $('#again'); if(a) a.onclick = () => { S.days[id] = {i:0, m:{p:0,h:0,s:0}, e:100, pk:{}, done:1}; delete S.rate[id]; save(); route(); }; }, 0); }

/* ---------- swipe ---------- */
const DECK = (() => { const r = Object.keys(ALL); let s = 2026; for(let i = r.length - 1; i > 0; i--){ s = s * 16807 % 2147483647; const k = s % (i + 1); [r[i], r[k]] = [r[k], r[i]]; } return r; })();
const nextCard = () => DECK.find(id => S.sw[id] == null);
function cardHTML(id, under){
  const j = ALL[id], s = sec(j);
  return '<div class="card' + (under ? ' under' : '') + '" data-id="' + id + '" style="--sc:' + s.c + ';--sd:' + s.d + '">' + (under ? '' : '<span class="stamp2 y">' + t('sw.y') + '</span><span class="stamp2 n">' + t('sw.n') + '</span>') + '<div class="cart"><span class="chip sect">' + esc(tx(s.n)) + '</span>' + (j.gem ? '<span class="gemst">' + ic('star') + t('j.gem') + '</span>' : '') + A.job(j.art, j.sec) + '</div><div class="cbody"><h3>' + esc(j.t) + '</h3><div class="sub">' + esc(tx(j.sub)) + '</div><p>' + esc(tx(j.does)) + '</p><div class="chips">' + fcChip(j.fc) + '</div></div></div>';
}
function pattern(){
  const n = Object.keys(S.sw).length; if(n < 12) return null;
  const top = o => Object.entries(o).sort((a, b) => b[1] - a[1])[0];
  const l = top(S.lk), d = top(S.nk);
  let s = t('sw.p1', l ? tx(N.styleNames[l[0]]) : '...');
  if(d && (!l || d[0] !== l[0])) s += t('sw.p2', tx(N.styleNames[d[0]]));
  const gems = topJobs(12).filter(id => S.sw[id] == null).slice(0, 2).map(id => ALL[id].t);
  return s + '.' + (gems.length ? t('sw.p3', gems.join(t('and'))) : '');
}
function vSwipe(){
  const id = nextCard(), n = Object.keys(S.sw).length, tot = DECK.length;
  let h = ptitle(t('sw.t'), t('sw.l', tot));
  h += '<div class="swprog"><div class="tr"><i style="width:' + (n / tot * 100) + '%"></i></div><span>' + t('sw.c', [n, tot]) + '</span></div>';
  if(!id){
    h += '<div class="panel done"><h3 class="h2">' + t('sw.done') + '</h3><p>' + t('sw.doneT') + '</p><div class="grid">' + topJobs(6).map(jcard).join('') + '</div><div class="cta"><a class="btn pri" href="#familjer">' + ic('grid') + t('sw.map') + '</a><button type="button" class="btn" id="reswipe">' + ic('undo') + t('sw.again') + '</button></div></div>';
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
function vHobbies(bare){
  let h = bare ? '' : ptitle(t('h.t'), t('h.l'));
  h += N.hobbyGroups.map(g => '<div class="hg"><h3 class="h4">' + esc(tx(g.n)) + '</h3><div class="hchips">' + N.hobbies.filter(x => x.g === g.id).map(x => '<button type="button" class="hchip" data-h="' + x.id + '" aria-pressed="' + S.hob.includes(x.id) + '">' + ic(S.hob.includes(x.id) ? 'check' : 'star') + esc(tx(x.n)) + (x.joke ? ' <small>(' + t('h.joke') + ')</small>' : '') + '</button>').join('') + '</div></div>').join('');
  const sel = N.hobbies.filter(x => S.hob.includes(x.id));
  if(bare) return h;
  h += '<div class="hres">' + (sel.length ? sel.map(x => '<div class="hcard"><h4>' + esc(tx(x.n)) + '</h4><div class="hrow"><span class="lab">' + t('h.shows') + '</span><div>' + tx(x.sk).map(s => '<span class="skill">' + esc(s) + '</span>').join('') + '</div></div><div class="lvup">' + ic('bolt') + '<p><b>' + t('h.up') + ':</b> ' + esc(tx(x.up).replace(/^(Nästa nivå|Level up): /, '')) + '</p></div><div class="hrow"><span class="lab">' + t('h.jobs') + '</span><div class="jl">' + x.jobs.map(id => '<a href="#job-' + id + '">' + thumb(id, 'xs') + esc(ALL[id].t) + '</a>').join('') + '</div></div></div>').join('') : '<p class="muted empty">' + t('h.none') + '</p>') + '</div>';
  return h;
}
document.addEventListener('click', e => {
  if(V !== 'nu') return;
  const lt = e.target.closest('[data-lt]');
  if(lt){ const id = lt.dataset.lt, x = (N.topics || []).find(q => q.id === id); if(!x) return; S.learn = S.learn || [];
    if(S.learn.includes(id)){ S.learn = S.learn.filter(k => k !== id); addR(x.r, -1.5); } else { S.learn.push(id); addR(x.r, 1.5); gain(2); }
    save(); reNu(); return; }
  const no = e.target.closest('[data-none]');
  if(no){ S.none = S.none || {}; S.none[no.dataset.none] = 1; save(); NUS = Math.min(3, NUS + 1); reNu(); return; }
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-h]'); if(!b || V !== 'nu') return;
  const id = b.dataset.h, x = N.hobbies.find(q => q.id === id);
  if(S.hob.includes(id)){ S.hob = S.hob.filter(k => k !== id); addR(x.r, -1.5); }
  else { S.hob.push(id); addR(x.r, 1.5); gain(3); if(x.gear && !S.gear.includes(x.gear)) unlock(x.gear); else say(pick(tx(N.petLines.hobby)) + ' ' + t('h.learn', tx(x.sk)[0].toLowerCase()), 'happy'); }
  checkBadges(); save(); reNu();
});

/* ---------- scenarios ---------- */
// Which situation is open: SCQ when the player stepped back to an earlier one, otherwise the first unanswered.
// Answering an earlier one again swaps its points in the interest mix (data-sc handler below).
let SCQ = null;
const curSc = () => SCQ != null ? SCQ : Object.keys(S.sc).length;
// The progress dots: answered ones are buttons that open that situation again; plus a "previous" button.
function scDots(cls){
  const n = Object.keys(S.sc).length, cur = curSc();
  return '<div class="prog scdots ' + (cls || '') + '">' + N.scenarios.map((s, i) => S.sc[i] != null || i === n ? '<button type="button" class="' + (i === cur ? 'c' : S.sc[i] != null ? 'd' : '') + '" data-scq="' + i + '" aria-label="' + t('s.of', [i + 1, N.scenarios.length]) + '"></button>' : '<i></i>').join('') + '</div>';
}
function scBack(cls){
  const n = Object.keys(S.sc).length, cur = curSc();
  return (cur > 0 ? '<button type="button" class="' + cls + '" data-scq="' + (cur - 1) + '">' + ic('back') + t('s.prev') + '</button>' : '') + (SCQ != null && SCQ < n ? '<button type="button" class="' + cls + '" data-scq="' + n + '">' + t('s.back') + '</button>' : '');
}
function vScen(bare){
  const n = Object.keys(S.sc).length, all = N.scenarios.length, cur = curSc();
  let h = bare ? '' : ptitle(t('s.t'), t('s.l'));
  h += scDots();
  if(cur < all){
    const s = N.scenarios[cur];
    h += '<div class="scq"><span class="scn">' + t('s.of', [cur + 1, all]) + '</span><span class="scic">' + ic(s.ic) + '</span><p class="sx">' + esc(tx(s.q)) + '</p></div><div class="choices n4">' + s.o.map((o, k) => '<button type="button" class="ch' + (S.sc[cur] === k ? ' was' : '') + '" data-sc="' + k + '" style="--tilt:' + ((k % 2) ? .7 : -.7) + 'deg"><span class="in"><span class="fr"><span class="cic">' + ic(o[2]) + '</span><b>' + esc(tx(o[0])) + '</b></span></span></button>').join('') + '</div>';
  }
  const tot = evidence();
  if(cur > 0 || SCQ != null) h += '<div class="scback">' + scBack('btn sm') + '</div>';
  if(bare && cur < all) return h;
  if(cur === all && (n === all || tot > 0)){
    const sorted = Object.keys(S.r).sort((a, b) => S.r[b] - S.r[a]), mx = Math.max(1, ...Object.values(S.r));
    h += '<section class="sec"><h2 class="h2">' + (n === all ? t('s.mix') : t('s.mixSo')) + '</h2><p class="muted">' + t('s.mixL') + '</p><div class="panel bars mix">' + sorted.map(L => '<div class="row"><span><b>' + esc(tx(N.riasec[L].n)) + '</b></span><span class="tr"><i style="width:' + Math.max(0, S.r[L]) / mx * 100 + '%;background:' + N.riasec[L].c + '"></i></span><span class="v">' + Math.round(Math.max(0, S.r[L])) + '</span></div>').join('') + '</div>';
    if(n === all){ const a = sorted[0], b = sorted[1];
      h += '<p class="pull">' + t('s.pull', ['<b>' + esc(tx(N.riasec[a].n)) + '</b>', esc(tx(N.riasec[a].d)), '<b>' + esc(tx(N.riasec[b].n)) + '</b>', esc(tx(N.riasec[b].d))]) + '</p><div class="grid">' + topJobs(6).map(jcard).join('') + '</div><div class="cta"><button type="button" class="btn" id="rescen">' + ic('undo') + t('s.redo') + '</button></div>'; }
    h += '</section>';
  }
  return h;
}
document.addEventListener('click', e => {
  if(V !== 'nu') return;
  const b = e.target.closest('[data-sc]');
  if(b){
    const k = curSc(), sc = N.scenarios[k], o = sc.o[+b.dataset.sc], old = S.sc[k];
    if(old != null) addR(sc.o[old][1], -2); else { gain(4); if(Math.random() < .4) say(pick(tx(N.petLines.scen)), 'smug'); }
    S.sc[k] = +b.dataset.sc; addR(o[1], 2); SCQ = null; checkBadges(); save(); b.classList.add('picked'); setTimeout(reNu, 260);
  }
  const q = e.target.closest('[data-scq]'); if(q){ const k = +q.dataset.scq, n = Object.keys(S.sc).length; SCQ = k >= n ? null : k; reNu(); return; }
  // starting over takes the situations' points back out of the interest mix
  if(e.target.closest('#rescen')){ Object.keys(S.sc).forEach(k => { const sc = N.scenarios[k]; if(sc) addR(sc.o[S.sc[k]][1], -2); }); S.sc = {}; SCQ = null; save(); reNu(); }
});

/* ---------- KOMPASS (route #nu; was "Om mig"): scenarios, hobbies and "and then what?" on one page ---------- */
// The "and then what?" questions. Answers are saved in S.fut; home region and moving are used by Vägen dit.
const FUT = [['move', 3], ['study', 4], ['pay', 3]];
function futHTML(){
  const f = S.fut || {};
  let h = '<div class="futq"><span class="lab">' + t('f.home') + '</span><div class="chips">' + (N.regions || []).map(r => '<button type="button" class="chip pk' + (f.home === r.id ? ' on' : '') + '" data-fut="home" data-fv="' + r.id + '">' + esc(tx(r.n)) + '</button>').join('') + '</div></div>';
  h += FUT.map(q => '<div class="futq"><span class="lab">' + t('f.' + q[0]) + '</span><div class="chips">' + Array.from({length:q[1]}, (_, i) => '<button type="button" class="chip pk' + (f[q[0]] === i ? ' on' : '') + '" data-fut="' + q[0] + '" data-fv="' + i + '">' + t('f.' + q[0] + i) + '</button>').join('') + '</div></div>').join('');
  const life = f.life || [];
  h += '<div class="futq"><span class="lab">' + t('f.life') + '</span><div class="chips">' + [0, 1, 2, 3, 4].map(i => '<button type="button" class="chip pk' + (life.includes(i) ? ' on' : '') + '" data-fut="life" data-fv="' + i + '">' + t('f.life' + i) + '</button>').join('') + '</div></div>';
  return h;
}
const futN = () => { const f = S.fut || {}; return ['home', 'move', 'study', 'pay'].filter(k => f[k] != null).length + ((f.life || []).length ? 1 : 0); };
let NUS = null; // which step of Kompass is open (0 situations, 1 free time, 2 curious about, 3 later on); null = the first unfinished one
// "Nyfiken på" (Curious about): topics the player likes learning about (content/world/topics.json), saved in S.learn.
// A step counts as ready with one pick or after "none of these" (S.none.hob / S.none.learn).
function vLearn(){
  return '<div class="hchips ltchips">' + (N.topics || []).map(x => '<button type="button" class="hchip" data-lt="' + x.id + '" aria-pressed="' + S.learn.includes(x.id) + '">' + ic(S.learn.includes(x.id) ? 'check' : 'plus') + '<span>' + esc(tx(x.n)) + '</span></button>').join('') + '</div>';
}
const noneBtn = (k, cls) => '<button type="button" class="' + cls + '" data-none="' + k + '">' + t('nu.none') + '</button>';
function vNu(){
  S.learn = S.learn || []; S.none = S.none || {};
  const n = Object.keys(S.sc).length, all = N.scenarios.length, fn = futN();
  const ready = [n === all, S.hob.length > 0 || !!S.none.hob, S.learn.length > 0 || !!S.none.learn, true];
  if(NUS == null) NUS = !ready[0] ? 0 : !ready[1] ? 1 : !ready[2] ? 2 : 3;
  const steps = [['nu.sc', t('s.of', [n, all]), n === all], ['nu.hob', t('nu.hobN', S.hob.length), S.hob.length > 0], ['nu.lt', t('nu.hobN', S.learn.length), S.learn.length > 0], ['nu.fut', t('s.of', [fn, 5]), fn === 5]];
  const dots = altDots('nu', 'nudots');
  // Display alternative (0 3d 3e 3f by the title): 0 is the page below, the walls are drawn by js/nu.js from the same state
  // and the same buttons (data-sc, data-scq, data-h, data-lt, data-none, data-fut, data-nus), so answers and matching work
  // the same in every version.
  const nv = LK.nuv || '0';
  if(nv !== '0' && window.nuView) return ptitle(t('nu.t'), t('nu.l'), dots) + window.nuView(nv, {S, N, t, tx, esc, ic, thumb, ALL, fit, topJobs, evidence, futN, FUT, gullSVG, lvl, LANG, NUS, steps, ready, n, all, W3, cur:curSc(), scDots, scBack, re:reNu, go:i => { NUS = i; reNu(); }});
  let h = ptitle(t('nu.t'), t('nu.l'), dots);
  h += '<ol class="nusteps">' + steps.map((x, i) => '<li><button type="button" data-nus="' + i + '"' + (NUS === i ? ' aria-current="step"' : '') + (x[2] ? ' class="done"' : '') + '><span class="nn">' + (x[2] ? ic('check') : i + 1) + '</span><span class="nt"><b>' + t(x[0]) + '</b><small>' + x[1] + '</small></span></button></li>').join('') + '</ol>';
  let main = '';
  if(NUS === 0) main = '<p class="nul">' + t('nu.scL') + '</p>' + vScen(true);
  else if(NUS === 1) main = '<p class="nul">' + t('nu.hobL') + '</p><div class="nuhob">' + vHobbies(true) + '</div>';
  else if(NUS === 2) main = '<p class="nul">' + t('nu.ltL') + '</p><div class="nuhob">' + vLearn() + '</div>';
  else main = '<p class="nul">' + t('nu.futL') + '</p><div class="nufut">' + futHTML() + '</div>';
  main += '<div class="nunav">' + (NUS > 0 ? '<button type="button" class="btn" data-nus="' + (NUS - 1) + '">' + ic('back') + t(steps[NUS - 1][0]) + '</button>' : '<span></span>') + (NUS < 3 ? '<button type="button" class="btn pri" data-nus="' + (NUS + 1) + '">' + t('nu.next' + (NUS + 1)) + '</button>' : '<a class="btn pri" href="#overview">' + t('nu.next') + '</a>') + '</div>';
  h += '<div class="nugrid"><section class="numain panel">' + main + '</section><aside class="nuside">' + nuSide() + '</aside></div>';
  return h;
}
// The side column: what the answers so far say (interest mix and the jobs it points to).
function nuSide(){
  const ev = evidence();
  let h = '<div class="panel"><h3 class="h4">' + t('nu.so') + '</h3>';
  if(ev < 3){ h += '<p class="muted small">' + t('nu.soN') + '</p></div>'; return h; }
  const sorted = Object.keys(S.r).sort((a, b) => S.r[b] - S.r[a]), mx = Math.max(1, ...Object.values(S.r));
  h += '<ul class="numix">' + sorted.slice(0, 3).map(L => '<li><span>' + esc(tx(N.riasec[L].n)) + '</span><span class="tr"><i style="width:' + Math.max(4, S.r[L] / mx * 100) + '%;background:' + N.riasec[L].c + '"></i></span></li>').join('') + '</ul>';
  h += '<h4 class="nuh">' + t('nu.jobs') + '</h4><ul class="nujobs">' + topJobs(4).map(id => '<li><a href="#job-' + id + '">' + thumb(id, 'xs') + '<b>' + esc(ALL[id].t) + '</b><small>' + Math.round(fit(id) * 100) + '%</small></a></li>').join('') + '</ul>';
  return h + '<a class="btn sm" href="#overview">' + t('nu.all') + '</a></div>';
}
function reNu(){ if(V !== 'nu') return; const y = window.scrollY; $('#view').innerHTML = vNu(); window.scrollTo(0, y); if(window.nuAfter) window.nuAfter(LK.nuv || '0'); }
document.addEventListener('click', e => {
  if(V !== 'nu') return;
  const st = e.target.closest('[data-nus]'); if(st){ NUS = +st.dataset.nus; reNu(); const m = $('.nusteps'); if(m && m.getBoundingClientRect().top < 0) m.scrollIntoView({block:'start'}); return; }
  const b = e.target.closest('[data-fut]'); if(!b) return;
  const k = b.dataset.fut, v = k === 'home' ? b.dataset.fv : +b.dataset.fv;
  S.fut = S.fut || {};
  if(k === 'life'){ const l = S.fut.life || []; S.fut.life = l.includes(v) ? l.filter(x => x !== v) : l.concat(v); }
  else S.fut[k] = S.fut[k] === v ? null : v;
  save(); reNu();
});

/* ---------- UTFORSKA: the tabs above job families, swipe and my match ---------- */
const xtabs = on => '<nav class="xtabs" aria-label="' + esc(t('nav.exp')) + '">' + [['familjer', 'grid', 'x.fam'], ['swipe', 'cards', 'x.swipe']].map(x => '<a href="#' + x[0] + '"' + (x[0] === on ? ' aria-current="page"' : '') + '>' + ic(x[1]) + '<span>' + t(x[2]) + '</span></a>').join('') + '</nav>';

/* ---------- job families: a node graph (laptop first) plus the same groups as a list ---------- */
// Three ways to group, built from what the professions already say:
//  edu  = "same education, other doors": each playable job's education (piv.edu) linked to the jobs it leads to (piv.p)
//  kind = close jobs: playable jobs linked to their neighbours (nb) and neighbours to their parent (p)
//  area = sector -> playable jobs -> their neighbours, plus faint "same education" links across families
let FM = 'edu', FP = false;
const FCACHE = {};
function famData(mode, only){
  const nodes = [], edges = [], idx = {}, seen = {};
  const add = (key, o) => { if(idx[key] == null){ idx[key] = nodes.length; nodes.push(Object.assign({key, deg:0}, o)); } return idx[key]; };
  const jobs = Object.keys(ALL).filter(id => !only || N.jobs[id]);
  jobs.forEach(id => add('j:' + id, {k:'job', id, sec:ALL[id].sec, play:!!N.jobs[id]}));
  const J = id => idx['j:' + id];
  const link = (a, b, w) => { if(a == null || b == null || a === b) return; const k = Math.min(a, b) + '-' + Math.max(a, b); if(seen[k]) return; seen[k] = 1; edges.push({a, b, w}); nodes[a].deg++; nodes[b].deg++; };
  const groups = [];
  if(mode === 'edu'){
    Object.keys(N.jobs).forEach(id => { const j = N.jobs[id]; if(!j.piv) return;
      const hub = add('e:' + id, {k:'hub', label:tx(j.piv.edu), sec:j.sec});
      const mem = [[id, 0]].concat(j.piv.p.filter(p => p.to && ALL[p.to]).map(p => [p.to, p.e]));
      mem.forEach(m => link(hub, J(m[0]), m[1]));
      groups.push({label:tx(j.piv.edu), sec:j.sec, jobs:mem.map(m => m[0]).filter(x => J(x) != null), extra:j.piv.p.filter(p => !p.to).map(p => tx(p.t))});
    });
  } else if(mode === 'kind'){
    Object.keys(N.jobs).forEach(id => { (N.jobs[id].nb || []).forEach(n => link(J(id), J(n), 0)); });
    Object.keys(N.more).forEach(id => { if(N.more[id].p) link(J(id), J(N.more[id].p), 0); });
    Object.keys(N.jobs).forEach(id => groups.push({label:N.jobs[id].t, sec:N.jobs[id].sec, jobs:[id].concat((N.jobs[id].nb || []).filter(n => J(n) != null))}));
  } else {
    Object.keys(N.sectors).forEach(sc => {
      const hub = add('s:' + sc, {k:'hub', label:tx(N.sectors[sc].n), sec:sc, area:1});
      const mem = jobs.filter(id => ALL[id].sec === sc);
      mem.forEach(id => { const pj = N.more[id] && N.more[id].p; if(N.jobs[id] || !pj || J(pj) == null) link(hub, J(id), N.jobs[id] ? 0 : 1); else link(J(pj), J(id), 0); });
      groups.push({label:tx(N.sectors[sc].n), sec:sc, jobs:mem});
    });
    Object.keys(N.jobs).forEach(id => { const j = N.jobs[id]; if(j.piv) j.piv.p.forEach(p => { if(p.to && p.e === 0 && J(p.to) != null && ALL[p.to].sec !== j.sec) link(J(id), J(p.to), 'x'); }); });
  }
  // jobs with no link in this view stay out of the picture (listed under "not linked yet")
  const loose = nodes.filter(n => n.k === 'job' && !n.deg).map(n => n.id), keep = nodes.map(n => n.deg > 0), map = {}; let c = 0;
  keep.forEach((k, i) => { if(k) map[i] = c++; });
  edges.forEach(e => { e.a = map[e.a]; e.b = map[e.b]; });
  return {nodes:nodes.filter((n, i) => keep[i]), edges, groups, loose};
}
// A force layout, seeded so the picture is the same every time. Nodes of a sector are pulled toward that sector's
// place on a circle, so areas stay together even where nothing links them.
function famLayout(G, hold = .004){ // hold: how firmly a job stays by its area's place
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const secs = Object.keys(N.sectors), W = 1200, H = 660;
  const anchor = sc => { const i = secs.indexOf(sc), a = i / secs.length * Math.PI * 2 - Math.PI / 2; return [W / 2 + Math.cos(a) * 420, H / 2 + Math.sin(a) * 260]; };
  G.nodes.forEach(n => { const a = anchor(n.sec); n.x = a[0] + (rnd() - .5) * 120; n.y = a[1] + (rnd() - .5) * 120; n.vx = 0; n.vy = 0; });
  const ns = G.nodes, L = 74;
  for(let it = 0; it < 600; it++){
    const cool = 1 - it / 600;
    for(let i = 0; i < ns.length; i++) for(let k = i + 1; k < ns.length; k++){
      const a = ns[i], b = ns[k]; let dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy + .01;
      const hub = (a.k === 'hub') + (b.k === 'hub'), f = 9000 * (hub === 2 ? 7 : hub ? 2.6 : 1) / d2; const d = Math.sqrt(d2); dx /= d; dy /= d;
      a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f;
    }
    G.edges.forEach(e => { const a = ns[e.a], b = ns[e.b]; const dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) + .01;
      const rest = e.w === 'x' ? L * 2.4 : (a.k === 'hub' || b.k === 'hub') ? L * (a.area || b.area ? 1.3 : 1) : L * 1.1, k = e.w === 'x' ? .004 : .03;
      const f = (d - rest) * k; a.vx += dx / d * f; a.vy += dy / d * f; b.vx -= dx / d * f; b.vy -= dy / d * f; });
    ns.forEach(n => { const a = anchor(n.sec); n.vx += (a[0] - n.x) * hold; n.vy += (a[1] - n.y) * hold; n.vx += (W / 2 - n.x) * .0006; n.vy += (H / 2 - n.y) * .001;
      const m = 14 * cool + 1, sp = Math.hypot(n.vx, n.vy); if(sp > m){ n.vx *= m / sp; n.vy *= m / sp; }
      n.x += n.vx; n.y += n.vy; n.vx *= .55; n.vy *= .55; });
  }
  // fit into the picture
  const xs = ns.map(n => n.x), ys = ns.map(n => n.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  ns.forEach(n => { n.x = 70 + (n.x - x0) / Math.max(1, x1 - x0) * (W - 140); n.y = 46 + (n.y - y0) / Math.max(1, y1 - y0) * (H - 100); });
  return G;
}
function famSVG(G, lab){
  const W = 1200, H = 660;
  const P = i => (lab && lab[i]) || G.nodes[i]; // version 2 moves the area labels off their clusters (famLabels)
  let h = '<svg class="fgraph" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t('fam.t')) + '"><g class="fe">';
  h += G.edges.map((e, i) => { const a = P(e.a), b = P(e.b); return '<line data-e="' + i + '" data-a="' + e.a + '" data-b="' + e.b + '" class="w' + e.w + '" x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '"/>'; }).join('');
  h += '</g><g class="fnodes">';
  // hubs first, jobs on top
  G.nodes.forEach((n, i) => { if(n.k !== 'hub') return; const s = N.sectors[n.sec], w = Math.max(60, n.label.length * 7.6 + 22), p = P(i);
    h += '<g class="fh" data-n="' + i + '" transform="translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ')" style="--sc:' + s.c + ';--sd:' + s.d + '"><rect x="' + (-w / 2) + '" y="-14" width="' + w + '" height="28" rx="14"/><text y="5">' + esc(n.label) + '</text></g>'; });
  G.nodes.forEach((n, i) => { if(n.k !== 'job') return; const j = ALL[n.id], s = sec(j), r = n.play ? 24 : 17;
    h += '<a href="#job-' + n.id + '" class="fn' + (n.play ? ' pl' : '') + '" data-n="' + i + '" transform="translate(' + n.x.toFixed(1) + ',' + n.y.toFixed(1) + ')" style="--sc:' + s.c + ';--sd:' + s.d + '"><circle r="' + r + '"/>' + A.job(j.art, j.sec).replace('<svg ', '<svg x="' + (-r * .8) + '" y="' + (-r * .8) + '" width="' + (r * 1.6) + '" height="' + (r * 1.6) + '" ') + '<text y="' + (r + 14) + '">' + esc(j.t) + '</text></a>'; });
  return h + '</g></svg>';
}
// Version 1 (display alternative, the 0 1 by the title): only the area graph; the groups below (by area or by
// education, coloured by area) are filters: tap one and the jobs outside it fade in the graph (FSEL).
let FSEL = null, FL = 'a'; // FSEL: null, {k:'a', v:sector} or {k:'e', v:index in eduGroups()}; FL: the list below by area or education
const famKey = () => (LK.famv !== '0' ? 'area' : FM) + (FP ? 'p' : '') + LANG;
function fselJobs(){
  if(!FSEL) return null;
  if(FSEL.k === 'a') return {label:tx(N.sectors[FSEL.v].n), jobs:Object.keys(ALL).filter(id => ALL[id].sec === FSEL.v)};
  const g = eduGroups()[FSEL.v]; return g ? {label:g.label, jobs:g.jobs} : null;
}
function vFam1(){
  const key = famKey(), G = FCACHE[key] || (FCACHE[key] = famLayout(famData('area', FP)));
  const order = Object.keys(N.sectors), sel = fselJobs();
  let h = ptitle(t('fam.t'), t('fam.l'), altDots('fam', 'nudots'));
  h += '<div class="fctl f1ctl"><div class="f1areas">' + order.map(sc => '<button type="button" data-f1a="' + sc + '" aria-pressed="' + !!(FSEL && FSEL.k === 'a' && FSEL.v === sc) + '" style="--sc:' + N.sectors[sc].c + '"><i></i>' + esc(tx(N.sectors[sc].n)) + '</button>').join('') + '</div><label class="fpl"><input type="checkbox" data-fp' + (FP ? ' checked' : '') + '> ' + t('fam.play') + '</label></div>';
  h += '<div class="f1now">' + (sel ? '<span>' + t('f1.flt') + ': <b>' + esc(sel.label) + '</b> · ' + sel.jobs.length + '</span><button type="button" class="btn sm" data-f1x>' + t('f1.clear') + ' ×</button>' : '<span class="muted">' + t('f1.tapA') + '</span>') + '</div>';
  h += '<div class="panel fwrap">' + famSVG(G) + '</div>';
  h += '<div class="flg">' + [['w0', 'fam.lgA'], ['wx', 'fam.lgX']].map(l => '<span><svg viewBox="0 0 40 10" aria-hidden="true"><line class="' + l[0] + '" x1="2" y1="5" x2="38" y2="5"/></svg>' + t(l[1]) + '</span>').join('') + '<span><i class="fbig"></i>' + t('fam.big') + '</span></div>';
  h += '<section class="sec f1list"><div class="f1head"><h2 class="h2">' + t('f1.list') + '</h2><div class="seg">' + [['a', 'f1.byA'], ['e', 'f1.byE']].map(x => '<button type="button" data-f1l="' + x[0] + '" aria-pressed="' + (FL === x[0]) + '">' + t(x[1]) + '</button>').join('') + '</div></div><p class="muted">' + t(FL === 'a' ? 'f1.tapA' : 'f1.tapE') + '</p>';
  if(FL === 'a'){
    h += '<div class="fgroups">' + order.map(sc => { const m = Object.keys(ALL).filter(id => ALL[id].sec === sc && (!FP || N.jobs[id])); if(!m.length) return '';
      return '<div class="fgr f1card' + (FSEL && FSEL.k === 'a' && FSEL.v === sc ? ' on' : '') + '" style="--sc:' + N.sectors[sc].c + '"><button type="button" class="f1t" data-f1a="' + sc + '"><b>' + esc(tx(N.sectors[sc].n)) + '</b><small>' + m.length + '</small></button><div class="jl">' + m.map(id => '<a href="#job-' + id + '">' + thumb(id, 'xs') + esc(ALL[id].t) + '</a>').join('') + '</div></div>'; }).join('') + '</div>';
  } else {
    const eg = eduGroups();
    h += order.map(sc => { const gs = eg.map((g, i) => [g, i]).filter(x => x[0].sec === sc); if(!gs.length) return '';
      return '<div class="f1sec" style="--sc:' + N.sectors[sc].c + '"><button type="button" class="f1st" data-f1a="' + sc + '" aria-pressed="' + !!(FSEL && FSEL.k === 'a' && FSEL.v === sc) + '"><i></i>' + esc(tx(N.sectors[sc].n)) + '</button><div class="f1edus">' + gs.map(x => { const g = x[0];
        return '<button type="button" class="f1edu" data-f1e="' + x[1] + '" aria-pressed="' + !!(FSEL && FSEL.k === 'e' && FSEL.v === x[1]) + '"><b>' + esc(g.label) + '</b><span>' + g.jobs.map(id => esc(ALL[id].t)).join(' · ') + '</span>' + (g.extra.length ? '<small>' + t('f1.more', g.extra.length) + '</small>' : '') + '</button>'; }).join('') + '</div></div>'; }).join('');
  }
  return h + '</section>';
}
function famFilter(){
  const svg = $('.fgraph'), sel = fselJobs(); if(!svg) return;
  svg.classList.toggle('flt', !!sel); if(!sel) return;
  const G = FCACHE[famKey()], on = new Set(sel.jobs), inN = G.nodes.map(n => n.k === 'job' ? on.has(n.id) : FSEL.k === 'a' && n.sec === FSEL.v);
  svg.querySelectorAll('[data-n]').forEach(g => g.classList.toggle('in', inN[+g.dataset.n]));
  svg.querySelectorAll('[data-e]').forEach(l => l.classList.toggle('in', inN[+l.dataset.a] && inN[+l.dataset.b]));
}
document.addEventListener('click', e => {
  if(V !== 'familjer' || LK.famv !== '1') return;
  const a = e.target.closest('[data-f1a]'), ed = e.target.closest('[data-f1e]'), l = e.target.closest('[data-f1l]');
  if(l){ FL = l.dataset.f1l; reFam(); return; }
  if(e.target.closest('[data-f1x]')){ FSEL = null; reFam(); return; }
  if(!a && !ed) return;
  const nx = a ? {k:'a', v:a.dataset.f1a} : {k:'e', v:+ed.dataset.f1e};
  FSEL = FSEL && FSEL.k === nx.k && FSEL.v === nx.v ? null : nx; reFam();
  const w = $('.fwrap'); if(FSEL && w && w.getBoundingClientRect().bottom < 120) w.scrollIntoView({block:'start', behavior:'smooth'});
});
// Version 2: the title and the graph stay at the top while the groups below scroll; the area labels sit beside their
// clusters instead of on top of them; educations can be picked several at a time (F2) and light up their jobs; a job
// opens in a pop-up (jobModal) instead of leaving the page.
let F2 = [];
function famLabels(G){
  const W = 1200, H = 660, cx = W / 2, cy = H / 2;
  return G.nodes.map(n => {
    if(n.k !== 'hub') return null;
    const mem = G.nodes.filter(m => m.k === 'job' && m.sec === n.sec); if(!mem.length) return null;
    const mx = mem.reduce((a, m) => a + m.x, 0) / mem.length, my = mem.reduce((a, m) => a + m.y, 0) / mem.length;
    let dx = mx - cx, dy = my - cy; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    const ext = Math.max(...mem.map(m => (m.x - mx) * dx + (m.y - my) * dy)), w = Math.max(60, n.label.length * 7.6 + 22);
    return {x:Math.max(w / 2 + 6, Math.min(W - w / 2 - 6, mx + dx * (ext + 50))), y:Math.max(18, Math.min(H - 18, my + dy * (ext + 42)))};
  });
}
function vFam2(){
  const key = famKey(), G = FCACHE[key] || (FCACHE[key] = famLayout(famData('area', FP)));
  const lab = G.lab2 || (G.lab2 = famLabels(G)), eg = eduGroups();
  F2 = F2.filter(i => eg[i]);
  let top = ptitle(t('fam.t'), t('fam.l'), altDots('fam', 'nudots'));
  top += '<div class="f2bar"><span class="f2now">' + (F2.length ? t('f1.flt') + ': <b>' + F2.map(i => esc(eg[i].label)).join(', ') + '</b>' : '<span class="muted">' + t('f2.tap') + '</span>') + '</span>' + (F2.length ? '<button type="button" class="btn sm" data-f2x>' + t('f1.clear') + ' ×</button>' : '') + '<label class="fpl"><input type="checkbox" data-fp' + (FP ? ' checked' : '') + '> ' + t('fam.play') + '</label></div>';
  top += '<div class="panel fwrap">' + famSVG(G, lab) + '</div>';
  return '<div class="f2stick">' + top + '</div>' + fam2Groups(eg);
}
function fam2Groups(eg){ // the groups below the graph, by area or education (versions 2 and 3)
  const order = Object.keys(N.sectors);
  let h = '<section class="sec f1list"><div class="f1head"><h2 class="h2">' + t('f1.list') + '</h2><div class="seg">' + [['a', 'f1.byA'], ['e', 'f1.byE']].map(x => '<button type="button" data-f1l="' + x[0] + '" aria-pressed="' + (FL === x[0]) + '">' + t(x[1]) + '</button>').join('') + '</div></div>';
  if(FL === 'a'){
    h += '<div class="fgroups">' + order.map(sc => { const m = Object.keys(ALL).filter(id => ALL[id].sec === sc && (!FP || N.jobs[id])); if(!m.length) return '';
      return '<div class="fgr" style="--sc:' + N.sectors[sc].c + '"><b>' + esc(tx(N.sectors[sc].n)) + ' <small class="muted">' + m.length + '</small></b><div class="jl">' + m.map(id => '<a href="#job-' + id + '">' + thumb(id, 'xs') + esc(ALL[id].t) + '</a>').join('') + '</div></div>'; }).join('') + '</div>';
  } else {
    h += '<p class="muted">' + t('f2.tap') + '</p>' + order.map(sc => { const gs = eg.map((g, i) => [g, i]).filter(x => x[0].sec === sc); if(!gs.length) return '';
      return '<div class="f1sec" style="--sc:' + N.sectors[sc].c + '"><h3 class="f2st"><i></i>' + esc(tx(N.sectors[sc].n)) + '</h3><div class="f1edus">' + gs.map(x => { const g = x[0];
        return '<button type="button" class="f1edu" data-f2e="' + x[1] + '" aria-pressed="' + F2.includes(x[1]) + '"><b>' + esc(g.label) + '</b><span>' + g.jobs.map(id => esc(ALL[id].t)).join(' · ') + '</span>' + (g.extra.length ? '<small>' + t('f1.more', g.extra.length) + '</small>' : '') + '</button>'; }).join('') + '</div></div>'; }).join('');
  }
  return h + '</section>';
}
function famFilter2(){
  const svg = $('.fgraph'); if(!svg) return;
  const eg = eduGroups(), on = new Set(); F2.forEach(i => eg[i] && eg[i].jobs.forEach(id => on.add(id)));
  svg.classList.toggle('flt', on.size > 0); if(!on.size) return;
  const G = FCACHE[famKey()], inN = G.nodes.map(n => n.k === 'job' && on.has(n.id));
  svg.querySelectorAll('[data-n]').forEach(g => g.classList.toggle('in', inN[+g.dataset.n]));
  svg.querySelectorAll('[data-e]').forEach(l => l.classList.toggle('in', inN[+l.dataset.a] && inN[+l.dataset.b]));
}
// Versions 3 and 4: the graph without area labels (each area keeps a small dot where its lines meet) and with the jobs
// spread so no names overlap; the areas are a legend on the right that lights up its jobs (FA, several at a time).
// 3: legend + the same groups below as in 2, nothing sticky. 4: the graph takes three quarters of the width and the
// legend unfolds into the area's jobs, marked when their day is played; no groups below.
let FA = [];
const FSIZE = {3:{W:1000, H:900, r:[21, 15], fs:[13, 11.5]}, 4:{W:920, H:940, r:[20, 14], fs:[12.5, 11.5]}}; // about the size on a laptop, so the names stay readable
// A long name goes on two lines, split at the space or hyphen nearest the middle.
function famLines(s){
  if(s.length < 17) return [s];
  let at = -1; for(let i = 3; i < s.length - 3; i++) if((s[i] === ' ' || s[i] === '-') && (at < 0 || Math.abs(i - s.length / 2) < Math.abs(at - s.length / 2))) at = i;
  return at < 0 ? [s] : [s.slice(0, s[at] === '-' ? at + 1 : at), s.slice(at + 1)];
}
function famSpread(G0, z){
  const ns = G0.nodes.map(n => { const o = Object.assign({}, n, {x:n.x / 1200 * z.W, y:n.y / 660 * z.H}), p = n.play ? 0 : 1;
    if(n.k === 'hub'){ o.w = 9; o.up = o.dn = 9; return o; }
    o.r = z.r[p]; o.fs = z.fs[p]; o.ln = famLines(ALL[n.id].t);
    o.w = Math.max(o.r + 3, Math.max(...o.ln.map(l => l.length)) * o.fs * .305 + 4); o.up = o.r + 3; o.dn = o.r + 8 + o.ln.length * o.fs * 1.12; return o; }); // w: half the width, up and dn: from the middle
  const clamp = n => { n.x = Math.max(n.w + 4, Math.min(z.W - n.w - 4, n.x)); n.y = Math.max(n.up + 4, Math.min(z.H - n.dn - 4, n.y)); };
  const jobs = ns.filter(n => n.k === 'job'), areas = {}; jobs.forEach(n => (areas[n.sec] = areas[n.sec] || []).push(n));
  const mid = (m, k) => m.reduce((a, n) => a + n[k], 0) / m.length;
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; // the same picture every time
  for(let it = 0; it < 6000; it++){
    const pull = Math.max(.12, 1 - it / 500) * (it < 3000 ? 1 : 0); // areas and linked jobs keep together while there is room to find
    if(pull){
      Object.keys(areas).forEach(k => { const m = areas[k], x = mid(m, 'x'), y = mid(m, 'y'); m.forEach(n => { n.x += (x - n.x) * .02 * pull; n.y += (y - n.y) * .02 * pull; }); });
      G0.edges.forEach(e => { const a = ns[e.a], b = ns[e.b]; if(e.w === 'x' || a.k === 'hub' || b.k === 'hub') return; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = Math.max(0, d - 80) / d * .02 * pull; a.x += dx * f; a.y += dy * f; b.x -= dx * f; b.y -= dy * f; });
    }
    let hit = 0;
    for(let i = 0; i < jobs.length; i++) for(let k = i + 1; k < jobs.length; k++){
      const a = jobs[i], b = jobs[k], gap = a.sec === b.sec ? 4 : pull ? 14 : 4, dx = b.x - a.x, dy = (b.y + (b.dn - b.up) / 2) - (a.y + (a.dn - a.up) / 2);
      const ox = a.w + b.w + gap - Math.abs(dx), oy = (a.up + a.dn + b.up + b.dn) / 2 + gap - Math.abs(dy);
      if(ox <= 0 || oy <= 0) continue; if(ox > .5 && oy > .5) hit++;
      if((ox < oy) !== (!pull && rnd() < .06)){ const s = (dx < 0 ? -1 : 1) * ox * .3; a.x -= s; b.x += s; } else { const s = (dy < 0 ? -1 : 1) * oy * .3; a.y -= s; b.y += s; } // now and then the other way, so nothing gets stuck
    }
    jobs.forEach(clamp); if(!hit && !pull) break;
  }
  // the area's dot: the free spot nearest the middle of the jobs it is linked to
  ns.forEach((n, i) => { if(n.k !== 'hub') return; const m = G0.edges.filter(e => e.a === i || e.b === i).map(e => ns[e.a === i ? e.b : e.a]); if(!m.length) return;
    const x = mid(m, 'x'), y = mid(m, 'y'); let best = 1e9;
    for(let px = 14; px < z.W - 14; px += 6) for(let py = 14; py < z.H - 14; py += 6){ const d = Math.hypot(px - x, py - y); if(d < best && jobs.every(o => Math.abs(px - o.x) > o.w + 9 || py < o.y - o.up - 9 || py > o.y + o.dn + 9)){ best = d; n.x = px; n.y = py; } } });
  return Object.assign({}, G0, {nodes:ns, z});
}
function famG(){
  const key = famKey(), G = FCACHE[key] || (FCACHE[key] = famLayout(famData(LK.famv === '0' ? FM : 'area', FP))), z = FSIZE[LK.famv];
  return z ? FCACHE[key + '/' + LK.famv] || (FCACHE[key + '/' + LK.famv] = famSpread(G, z)) : G;
}
function famSVG3(G){
  const f = x => x.toFixed(1), sc = n => '--sc:' + N.sectors[n.sec].c + ';--sd:' + N.sectors[n.sec].d;
  let h = '<svg class="fgraph" viewBox="0 0 ' + G.z.W + ' ' + G.z.H + '" role="img" aria-label="' + esc(t('fam.t')) + '"><g class="fe">' + G.edges.map((e, i) => { const a = G.nodes[e.a], b = G.nodes[e.b]; return '<line data-e="' + i + '" data-a="' + e.a + '" data-b="' + e.b + '" class="w' + e.w + '" x1="' + f(a.x) + '" y1="' + f(a.y) + '" x2="' + f(b.x) + '" y2="' + f(b.y) + '"/>'; }).join('') + '</g><g class="fnodes">';
  h += G.nodes.map((n, i) => n.k === 'hub' ? '<g class="fh fdot" data-n="' + i + '" transform="translate(' + f(n.x) + ',' + f(n.y) + ')" style="' + sc(n) + '"><title>' + esc(n.label) + '</title><circle r="7"/></g>' : '').join('');
  h += G.nodes.map((n, i) => { if(n.k !== 'job') return ''; const j = ALL[n.id], r = n.r;
    return '<a href="#job-' + n.id + '" class="fn' + (n.play ? ' pl' : '') + '" data-n="' + i + '" data-job="' + n.id + '" aria-label="' + esc(j.t) + '" transform="translate(' + f(n.x) + ',' + f(n.y) + ')" style="' + sc(n) + '"><circle r="' + r + '"/>' + A.job(j.art, j.sec).replace('<svg ', '<svg x="' + (-r * .8) + '" y="' + (-r * .8) + '" width="' + (r * 1.6) + '" height="' + (r * 1.6) + '" ') +
      '<text style="font-size:' + n.fs + 'px">' + n.ln.map((l, k) => '<tspan x="0" y="' + f(r + 3 + n.fs * (.9 + k * 1.12)) + '">' + esc(l) + '</tspan>').join('') + '</text></a>'; }).join('');
  return h + '</g></svg>';
}
// Version 5: compact like 2, with 4's foldable areas. Names show only where there is room; pointing at a job lifts it, its
// links and its neighbours' names without dimming the rest; one or two open areas zoom the graph in, so more names fit.
// Links: how well two jobs belong together, from everything the professions say about each other (fam5G).
const F5W = 1000, F5H = 700;
let F5V = {k:1, x:0, y:0, s:1}; // what the graph shows now: zoom, offset, size of the jobs
function fam5G(){
  const key = 'v5' + (FP ? 'p' : ''); if(FCACHE[key]) return FCACHE[key];
  const ids = Object.keys(ALL).filter(id => !FP || N.jobs[id]), at = {}, sc = {}; ids.forEach((id, i) => { at[id] = i; });
  const add = (a, b, v) => { if(at[a] == null || at[b] == null || a === b) return; const k = [a, b].sort().join('|'); sc[k] = (sc[k] || 0) + v; };
  Object.keys(N.jobs).forEach(id => { const j = N.jobs[id]; (j.nb || []).forEach(n => add(id, n, 2)); if(j.piv) j.piv.p.forEach(p => { if(p.to) add(id, p.to, p.e === 0 ? 2 : 1); }); });
  Object.keys(N.more).forEach(id => { if(N.more[id].p) add(id, N.more[id].p, 3); });
  // one single mention (2) is not enough: it takes a mention from both sides or from two sources; a job left alone keeps its best one
  const keep = new Set(Object.keys(sc).filter(k => sc[k] >= 3)), has = new Set([...keep].join('|').split('|'));
  ids.forEach(id => { if(has.has(id)) return; const b = Object.keys(sc).filter(k => k.split('|').includes(id)).sort((x, y) => sc[y] - sc[x])[0]; if(b) keep.add(b); });
  const nodes = ids.map(id => ({k:'job', id, sec:ALL[id].sec, play:!!N.jobs[id], deg:0}));
  const edges = [...keep].map(k => { const p = k.split('|'), a = at[p[0]], b = at[p[1]]; nodes[a].deg++; nodes[b].deg++; return {a, b, w:0}; });
  const G = famLayout({nodes, edges}, .03);
  nodes.forEach(n => { n.x = 40 + (n.x - 70) / 1060 * (F5W - 80); n.y = 34 + (n.y - 46) / 560 * (F5H - 90); n.r = n.play ? 20 : 14; });
  for(let it = 0; it < 200; it++) for(let i = 0; i < nodes.length; i++) for(let k = i + 1; k < nodes.length; k++){ // the circles never cover each other
    const a = nodes[i], b = nodes[k], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .1, o = a.r + b.r + 7 - d; if(o <= 0) continue;
    a.x -= dx / d * o / 2; a.y -= dy / d * o / 2; b.x += dx / d * o / 2; b.y += dy / d * o / 2; }
  nodes.forEach(n => { n.x = Math.max(28, Math.min(F5W - 28, n.x)); n.y = Math.max(26, Math.min(F5H - 44, n.y)); });
  return FCACHE[key] = G;
}
function fam5SVG(G){
  return '<svg class="fgraph g5" viewBox="0 0 ' + F5W + ' ' + F5H + '" role="img" aria-label="' + esc(t('fam.t')) + '"><g class="fe">' + G.edges.map((e, i) => '<line data-e="' + i + '"/>').join('') + '</g><g class="fnodes">' +
    G.nodes.map((n, i) => { const j = ALL[n.id], r = n.r, s = sec(j), fs = n.play ? 13 : 12;
      return '<a href="#job-' + n.id + '" class="fn' + (n.play ? ' pl' : '') + '" data-n="' + i + '" data-job="' + n.id + '" aria-label="' + esc(j.t) + '" style="--sc:' + s.c + ';--sd:' + s.d + '"><circle r="' + r + '"/>' + A.job(j.art, j.sec).replace('<svg ', '<svg x="' + (-r * .8) + '" y="' + (-r * .8) + '" width="' + (r * 1.6) + '" height="' + (r * 1.6) + '" ') +
        '<text style="font-size:' + fs + 'px">' + famLines(j.t).map((l, k) => '<tspan x="0" y="' + (r + 3 + fs * (.9 + k * 1.1)).toFixed(1) + '">' + esc(l) + '</tspan>').join('') + '</text></a>'; }).join('') + '</g><g class="f5top"></g></svg>';
}
// Where to look: the open areas when there are one or two, otherwise everything.
function fam5View(G){
  const m = FA.length && FA.length < 3 ? G.nodes.filter(n => FA.includes(n.sec)) : []; if(!m.length) return {k:1, x:0, y:0, s:1};
  const xs = m.map(n => n.x), ys = m.map(n => n.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const k = Math.max(1, Math.min(2.8, (F5W - 170) / Math.max(1, x1 - x0), (F5H - 130) / Math.max(1, y1 - y0)));
  return {k, x:F5W / 2 - (x0 + x1) / 2 * k, y:F5H / 2 - 10 - (y0 + y1) / 2 * k, s:Math.min(1.3, 1 + (k - 1) * .3)};
}
function bindFam5(svg){
  const G = fam5G(), els = [...svg.querySelectorAll('.fn')], lines = [...svg.querySelectorAll('line')], top = svg.querySelector('.f5top'), to = fam5View(G), lit = n => !FA.length || FA.includes(n.sec);
  const all = G.nodes.every(lit), hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  const width = els.map((a, i) => Math.max(...[...a.querySelectorAll('tspan')].map(x => x.getComputedTextLength() || x.textContent.length * 7)));
  svg.classList.toggle('flt', !all);
  els.forEach((a, i) => a.classList.toggle('in', lit(G.nodes[i]))); lines.forEach((l, i) => l.classList.toggle('in', lit(G.nodes[G.edges[i].a]) && lit(G.nodes[G.edges[i].b])));
  // names: the most linked playable jobs first, and only where they cover no other job or name
  const spot = n => [n.x * to.k + to.x, n.y * to.k + to.y], taken = G.nodes.map(n => { const p = spot(n), r = (n.r + 1) * to.s; return [p[0] - r, p[1] - r, p[0] + r, p[1] + r]; });
  G.nodes.map((n, i) => i).sort((a, b) => (G.nodes[b].play - G.nodes[a].play) || G.nodes[b].deg - G.nodes[a].deg).forEach(i => {
    const n = G.nodes[i], p = spot(n), w = (width[i] / 2 + 2) * to.s, h = els[i].querySelectorAll('tspan').length * 14.5, up = -(2 * n.r + 9 + h);
    const dy = !lit(n) ? null : [0, up].find(d => { const y = p[1] + (n.r + 3 + d) * to.s, b = [p[0] - w, y, p[0] + w, y + h * to.s]; // under the job, or else above it
      if(b[0] < 2 || b[1] < 2 || b[2] > F5W - 2 || b[3] > F5H - 2 || taken.some((x, k) => k !== i && hit(b, x))) return false; taken.push(b); return true; });
    els[i].classList.toggle('nolab', dy == null); els[i].querySelector('text').setAttribute('transform', 'translate(0,' + (dy || 0) + ')');
  });
  const paint = v => { F5V = v;
    els.forEach((a, i) => a.setAttribute('transform', 'translate(' + (G.nodes[i].x * v.k + v.x).toFixed(1) + ',' + (G.nodes[i].y * v.k + v.y).toFixed(1) + ') scale(' + v.s.toFixed(3) + ')'));
    lines.forEach((l, i) => { const a = G.nodes[G.edges[i].a], b = G.nodes[G.edges[i].b]; l.setAttribute('x1', (a.x * v.k + v.x).toFixed(1)); l.setAttribute('y1', (a.y * v.k + v.y).toFixed(1)); l.setAttribute('x2', (b.x * v.k + v.x).toFixed(1)); l.setAttribute('y2', (b.y * v.k + v.y).toFixed(1)); }); };
  const from = F5V, t0 = performance.now(), still = matchMedia('(prefers-reduced-motion:reduce)').matches || (from.k === to.k && from.x === to.x && from.y === to.y);
  const step = now => { if(!svg.isConnected){ F5V = to; return; } const p = Math.min(1, Math.max(0, (now - t0) / 420)), q = 1 - Math.pow(1 - p, 3), m = f => from[f] + (to[f] - from[f]) * q; paint(p < 1 ? {k:m('k'), x:m('x'), y:m('y'), s:m('s')} : to); if(p < 1) requestAnimationFrame(step); };
  if(still) paint(to); else { paint(from); requestAnimationFrame(step); }
  // pointing at a job: its links and the names of its neighbours come forward, nothing else changes
  const clear = () => { top.innerHTML = ''; svg.querySelectorAll('.on,.nb').forEach(x => x.classList.remove('on', 'nb', 'pill')); };
  const light = el => { clear(); if(!el) return; const i = +el.dataset.n, near = [];
    el.classList.add('on'); G.edges.forEach((ed, k) => { if(ed.a !== i && ed.b !== i) return; const o = ed.a === i ? ed.b : ed.a; near.push(o); lines[k].classList.add('on'); els[o].classList.add('nb'); });
    const busy = [i].concat(near).map(k => taken[k]);
    top.innerHTML = [i].concat(near).map(k => { const n = G.nodes[k], p = spot(n), main = k === i, fs = main ? 15 : 13, w = ALL[n.id].t.length * fs * .56 + 14, h = fs + 9, r = (n.r + 4) * to.s;
      if(p[0] < 0 || p[1] < 0 || p[0] > F5W || p[1] > F5H) return ''; // zoomed out of sight
      const cx = Math.max(w / 2 + 2, Math.min(F5W - w / 2 - 2, p[0]));
      const b = [[cx - w / 2, p[1] + r], [cx - w / 2, p[1] - r - h], [p[0] + r, p[1] - h / 2], [p[0] - r - w, p[1] - h / 2]].map(q => [q[0], q[1], q[0] + w, q[1] + h]).find(q => q[0] >= 0 && q[1] >= 0 && q[2] <= F5W && q[3] <= F5H && !busy.some(x => hit(q, x)));
      if(!b && !main) return ''; const q = b || [cx - w / 2, Math.min(F5H - h, p[1] + r), 0, 0]; busy.push([q[0], q[1], q[0] + w, q[1] + h]); els[k].classList.add('pill');
      return '<g class="' + (main ? 'main' : '') + '" transform="translate(' + q[0].toFixed(1) + ',' + q[1].toFixed(1) + ')"><rect width="' + w.toFixed(1) + '" height="' + h + '" rx="6"/><text x="' + (w / 2).toFixed(1) + '" y="' + (h / 2 + fs * .35).toFixed(1) + '" style="font-size:' + fs + 'px">' + esc(ALL[n.id].t) + '</text></g>'; }).join(''); };
  svg.addEventListener('mouseover', e => light(e.target.closest('[data-n]'))); svg.addEventListener('mouseleave', clear);
  svg.addEventListener('focusin', e => light(e.target.closest('[data-n]'))); svg.addEventListener('focusout', clear);
  const leg = $('.f3leg'); leg.addEventListener('mouseover', e => { const a = e.target.closest('[data-fj]'); light(a && svg.querySelector('[data-job="' + a.dataset.fj + '"]')); }); leg.addEventListener('mouseleave', clear);
}
const areaJobs = sc => Object.keys(ALL).filter(id => ALL[id].sec === sc && (!FP || N.jobs[id]));
function vFam34(){
  const five = LK.famv === '5', four = five || LK.famv === '4', eg = eduGroups(), order = Object.keys(N.sectors).filter(sc => areaJobs(sc).length);
  FA = FA.filter(sc => order.includes(sc)); F2 = F2.filter(i => eg[i]);
  const now = FA.map(sc => tx(N.sectors[sc].n)).concat(four ? [] : F2.map(i => eg[i].label));
  let h = ptitle(t('fam.t'), t('fam.l'), altDots('fam', 'nudots'));
  h += '<div class="f2bar"><span class="f2now">' + (now.length ? t('f1.flt') + ': <b>' + now.map(esc).join(', ') + '</b>' : '<span class="muted">' + t(five ? 'f5.tap' : four ? 'f4.tap' : 'f3.tap') + '</span>') + '</span>' + (now.length ? '<button type="button" class="btn sm" data-f3x>' + t('f1.clear') + ' ×</button>' : '') + '<label class="fpl"><input type="checkbox" data-fp' + (FP ? ' checked' : '') + '> ' + t('fam.play') + '</label></div>';
  h += '<div class="f3grid' + (four ? ' v4' : '') + '"><div class="panel fwrap">' + (five ? fam5SVG(fam5G()) : famSVG3(famG())) + '</div><aside class="f3side"><div class="f3leg" aria-label="' + esc(t('f1.areas')) + '">';
  h += order.map(sc => { const s = N.sectors[sc], on = FA.includes(sc), jobs = areaJobs(sc), pl = jobs.filter(id => N.jobs[id]), dn = pl.filter(doneOf).length;
    let r = '<div class="f3a' + (on ? ' on' : '') + '" style="--sc:' + s.c + '"><button type="button" data-f3a="' + sc + '" ' + (four ? 'aria-expanded' : 'aria-pressed') + '="' + on + '"><i></i><b>' + esc(tx(s.n)) + '</b>' + (four && pl.length ? '<small title="' + esc(t('f4.count', [dn, pl.length])) + '">' + dn + '/' + pl.length + '</small>' : '') + '</button>';
    if(four && on) r += '<ul>' + jobs.map(id => { const p = N.jobs[id], d = p && doneOf(id); return '<li><a href="#job-' + id + '" data-fj="' + id + '">' + thumb(id, 'xs') + '<span>' + esc(ALL[id].t) + '</span>' + (p ? '<em class="' + (d ? 'dn' : '') + '" title="' + esc(t(d ? 'f4.done' : 'f4.todo')) + '">' + ic(d ? 'check' : 'play') + '<span class="sr">' + t(d ? 'f4.done' : 'f4.todo') + '</span></em>' : '') + '</a></li>'; }).join('') + '</ul>';
    return r + '</div>'; }).join('');
  h += '</div>' + (four ? '<button type="button" class="f4all" data-f4all>' + t(FA.length === order.length ? 'f4.fold' : 'f4.open') + '</button><p class="f3key"><em class="dn">' + ic('check') + '</em>' + t('f4.done') + '</p><p class="f3key"><em>' + ic('play') + '</em>' + t('f4.todo') + '</p>' : '') + '<p class="f3key"><i class="fbig"></i>' + t('fam.big') + '</p></aside></div>';
  return four ? h : h + fam2Groups(eg);
}
function famFilter3(){
  const svg = $('.fgraph'); if(!svg) return;
  const eg = eduGroups(), G = famG(), on = new Set(); if(LK.famv === '3') F2.forEach(i => eg[i] && eg[i].jobs.forEach(id => on.add(id)));
  FA.forEach(sc => areaJobs(sc).forEach(id => on.add(id)));
  const jobs = G.nodes.filter(n => n.k === 'job'); svg.classList.toggle('flt', on.size > 0 && jobs.some(n => !on.has(n.id)));
  const inN = G.nodes.map(n => n.k === 'job' ? on.has(n.id) : FA.includes(n.sec));
  svg.querySelectorAll('[data-n]').forEach(g => g.classList.toggle('in', inN[+g.dataset.n]));
  svg.querySelectorAll('[data-e]').forEach(l => l.classList.toggle('in', inN[+l.dataset.a] && inN[+l.dataset.b]));
}
document.addEventListener('click', e => {
  if(V !== 'familjer' || !['3', '4', '5'].includes(LK.famv)) return;
  const a = e.target.closest('[data-f3a]'), side = $('.f3leg'), top = side ? side.scrollTop : 0;
  if(a){ const sc = a.dataset.f3a; FA = FA.includes(sc) ? FA.filter(x => x !== sc) : FA.concat(sc); }
  else if(e.target.closest('[data-f3x]')){ FA = []; F2 = []; }
  else if(e.target.closest('[data-f4all]')){ const all = Object.keys(N.sectors).filter(sc => areaJobs(sc).length); FA = FA.length === all.length ? [] : all; }
  else return;
  reFam(); if($('.f3leg')) $('.f3leg').scrollTop = top;
  if(a){ const b = document.querySelector('[data-f3a="' + a.dataset.f3a + '"]'); if(b) b.focus({preventScroll:true}); }
});
// The job page in a pop-up (Yrkesfamiljer 2): × or Escape or a click outside closes it; going to another page closes it too.
function jobModal(id){
  if(!ALL[id]) return;
  closeJobModal(); S.seen[id] = 1; save();
  const m = document.createElement('div'); m.className = 'modal jobm'; m.dataset.id = id;
  m.innerHTML = '<div class="box jobbox" role="dialog" aria-modal="true" aria-label="' + esc(ALL[id].t) + '"><button type="button" class="jobx" data-jobx aria-label="' + esc(t('f2.close')) + '">×</button>' + vJob(id) + '</div>';
  document.body.appendChild(m); document.body.classList.add('noscroll'); bindCalc();
  m.querySelector('.jobx').focus();
}
function closeJobModal(){ document.querySelectorAll('.modal.jobm').forEach(m => m.remove()); document.body.classList.remove('noscroll'); }
document.addEventListener('click', e => {
  const jm = document.querySelector('.modal.jobm');
  if(jm && (e.target === jm || e.target.closest('[data-jobx]'))){ closeJobModal(); return; }
  if(V !== 'familjer' || !['2', '3', '4', '5'].includes(LK.famv)) return;
  const a = e.target.closest('a[href^="#job-"]'); if(a && !e.ctrlKey && !e.metaKey){ e.preventDefault(); jobModal(a.getAttribute('href').slice(5)); return; }
  const ed = e.target.closest('[data-f2e]'); if(ed){ const i = +ed.dataset.f2e; F2 = F2.includes(i) ? F2.filter(x => x !== i) : F2.concat(i); reFam(); return; }
  if(e.target.closest('[data-f2x]')){ F2 = []; reFam(); return; }
  const l = e.target.closest('[data-f1l]'); if(l){ FL = l.dataset.f1l; reFam(); }
});
document.addEventListener('keydown', e => { if(e.key === 'Escape' && document.querySelector('.modal.jobm')) closeJobModal(); });
function vFam(){
  if(['3', '4', '5'].includes(LK.famv)) return vFam34();
  if(LK.famv === '2') return vFam2();
  if(LK.famv === '1') return vFam1();
  const key = famKey();
  const G = FCACHE[key] || (FCACHE[key] = famLayout(famData(FM, FP)));
  let h = ptitle(t('fam.t'), t('fam.l'), altDots('fam', 'nudots'));
  h += '<div class="fctl"><span class="lab">' + t('fam.by') + '</span><div class="seg">' + ['edu', 'kind', 'area'].map(m => '<button type="button" data-fm="' + m + '" aria-pressed="' + (FM === m) + '">' + t('fam.' + m) + '</button>').join('') + '</div><label class="fpl"><input type="checkbox" data-fp' + (FP ? ' checked' : '') + '> ' + t('fam.play') + '</label></div>';
  h += '<div class="panel fwrap">' + famSVG(G) + '</div>';
  const lg = FM === 'edu' ? [['w0', 'fam.lgE0'], ['w1', 'fam.lgE1'], ['w2', 'fam.lgE2']] : FM === 'kind' ? [['w0', 'fam.lgK']] : [['w0', 'fam.lgA'], ['wx', 'fam.lgX']];
  h += '<div class="flg">' + lg.map(l => '<span><svg viewBox="0 0 40 10" aria-hidden="true"><line class="' + l[0] + '" x1="2" y1="5" x2="38" y2="5"/></svg>' + t(l[1]) + '</span>').join('') + '<span><i class="fbig"></i>' + t('fam.big') + '</span></div>';
  h += '<section class="sec"><h2 class="h2">' + t('fam.list') + '</h2><div class="fgroups">' + G.groups.filter(g => g.jobs.length).map(g => { const s = N.sectors[g.sec]; return '<div class="fgr" style="--sc:' + s.c + '"><b>' + esc(g.label) + '</b><div class="jl">' + g.jobs.map(id => '<a href="#job-' + id + '">' + thumb(id, 'xs') + esc(ALL[id].t) + '</a>').join('') + (g.extra || []).map(x => '<span class="fx">' + esc(x) + '</span>').join('') + '</div></div>'; }).join('') + '</div>';
  if(G.loose.length) h += '<h3 class="h4">' + t('fam.loose') + '</h3><p class="note">' + t('fam.looseN') + '</p><div class="jl">' + G.loose.map(id => '<a href="#job-' + id + '">' + thumb(id, 'xs') + esc(ALL[id].t) + '</a>').join('') + '</div>';
  return h + '</section>';
}
function reFam(){ const y = window.scrollY; $('#view').innerHTML = xtabs('familjer') + vFam(); bindFam(); window.scrollTo(0, y); }
function bindFam(){
  const svg = $('.fgraph'); if(!svg) return;
  if(LK.famv === '5'){ bindFam5(svg); return; }
  const G = famG();
  if(FSIZE[LK.famv]) famFilter3();
  if(LK.famv === '1') famFilter();
  if(LK.famv === '2') famFilter2();
  const clear = () => { svg.classList.remove('hl'); svg.querySelectorAll('.on').forEach(x => x.classList.remove('on')); };
  const light = g => { if(!g) return; clear(); const i = +g.dataset.n; svg.classList.add('hl'); g.classList.add('on');
    G.edges.forEach((ed, k) => { if(ed.a === i || ed.b === i){ svg.querySelector('[data-e="' + k + '"]').classList.add('on'); svg.querySelector('[data-n="' + (ed.a === i ? ed.b : ed.a) + '"]').classList.add('on'); } }); };
  svg.addEventListener('mouseover', e => light(e.target.closest('[data-n]')));
  const leg = $('.f3leg'); if(leg){ // version 4: pointing at a job in the list shows it in the graph
    leg.addEventListener('mouseover', e => { const a = e.target.closest('[data-fj]'); if(a) light(svg.querySelector('[data-job="' + a.dataset.fj + '"]')); else clear(); });
    leg.addEventListener('mouseleave', clear);
  }
  svg.addEventListener('mouseleave', clear);
}
document.addEventListener('click', e => {
  if(V !== 'familjer') return;
  const b = e.target.closest('[data-fm]'); if(b){ FM = b.dataset.fm; reFam(); return; }
});
document.addEventListener('change', e => { if(V === 'familjer' && e.target.matches('[data-fp]')){ FP = e.target.checked; reFam(); } });

/* ---------- VÄGEN DIT: grades against real admission cut-offs (js/gap.js fills this in, step 3) ---------- */
function vYh(){ return window.yhView ? window.yhView({S, tx, esc, thumb, ALL, N, LANG, fit}) : ptitle('YH', ''); }
function vGap(){ return window.gapView ? window.gapView({S, save, t, tx, esc, ic, thumb, ALL, N, LANG, fit}) : ptitle(t('gap.t'), t('gap.l')); }

/* ---------- ÖVERSIKT / Overview (route #overview; was "Min matchning" under Utforska, then Topplistan) ---------- */
// Stars: S.pin {jobId: 1}, set on this page (version 1) and on the job page.
const pinBtn = (id, label) => '<button type="button" class="pinb' + (label ? ' lab' : '') + '" data-pin="' + id + '" aria-pressed="' + !!S.pin[id] + '" title="' + esc(t(S.pin[id] ? 'pinned' : 'pin')) + '">' + (S.pin[id] ? '★' : '☆') + (label ? '<span>' + t(S.pin[id] ? 'pinned' : 'pin') + '</span>' : '') + '</button>';
document.addEventListener('click', e => {
  const p = e.target.closest('[data-pin]'); if(!p) return;
  e.preventDefault(); const id = p.dataset.pin; if(S.pin[id]) delete S.pin[id]; else S.pin[id] = 1; save();
  if(V === 'overview') reOver(); else p.outerHTML = pinBtn(id, p.classList.contains('lab'));
});
function reOver(){ const y = window.scrollY; $('#view').innerHTML = vOver(); window.scrollTo(0, y); }
// The educations: each playable job's education (piv.edu) and the jobs it leads to, merged by name, in area order.
function eduGroups(){
  const by = {}, order = Object.keys(N.sectors);
  Object.keys(N.jobs).forEach(id => { const j = N.jobs[id]; if(!j.piv) return; const raw = tx(j.piv.edu), label = raw.charAt(0).toUpperCase() + raw.slice(1), k = raw.toLowerCase();
    const g = by[k] || (by[k] = {label, sec:j.sec, jobs:[], extra:[]});
    [id].concat(j.piv.p.filter(p => p.to && ALL[p.to]).map(p => p.to)).forEach(x => { if(!g.jobs.includes(x)) g.jobs.push(x); });
    j.piv.p.filter(p => !p.to).forEach(p => { const x = tx(p.t); if(!g.extra.includes(x)) g.extra.push(x); });
  });
  return Object.values(by).sort((a, b) => order.indexOf(a.sec) - order.indexOf(b.sec) || a.label.localeCompare(b.label, 'sv'));
}
let OF = 'all', OS = 'fit';
let OA = [], OG = 'fit'; // version 1: picked areas (none = all) and how the list is grouped (fit, area, edu)
function ochips(id){
  const j = ALL[id], dn = doneOf(id), rt = rateOf(id), sw = S.sw[id];
  return [(sw === 1 ? '<span class="chip st y">' + ic('heart') + t('o.y') + '</span>' : sw === 0 ? '<span class="chip st n">' + ic('x') + t('o.n') + '</span>' : '<span class="chip st x">' + t('o.x') + '</span>'),
    (dn ? '<span class="chip st d">' + ic('check') + t('o.day') + (rt ? ' · ' + '<span class="stars">' + '★'.repeat(rt) + '<span>' + '★'.repeat(5 - rt) + '</span></span>' : '') + '</span>' : S.seen[id] ? '<span class="chip st v">' + ic('eye') + t('o.seen') + '</span>' : ''),
    (N.jobs[id] && !dn ? '<span class="chip play">' + ic('play') + t('j.play') + '</span>' : ''), (j.gem ? gemChip() : '')].join('');
}
function vTop1(){
  const ids = Object.keys(ALL), ev = evidence() >= 4, order = Object.keys(N.sectors);
  const swN = ids.filter(id => S.sw[id] != null).length, dN = Object.keys(N.days).filter(k => S.days[k] && S.days[k].done).length, vN = ids.filter(id => S.seen[id] || doneOf(id)).length;
  const vis = id => S.seen[id] || doneOf(id);
  const F = {all:() => true, st:id => !!S.pin[id], ns:id => S.sw[id] == null, lk:id => S.sw[id] === 1, pa:id => S.sw[id] === 0, vi:id => vis(id), nv:id => !vis(id), pl:id => !!N.jobs[id]};
  const inA = id => !OA.length || OA.includes(ALL[id].sec);
  const list = ids.filter(id => (F[OF] || F.all)(id) && inA(id)).sort((a, b) => fit(b) - fit(a));
  let h = ptitle(t('o.t'), t('o.l'), altDots('top', 'nudots'));
  h += '<div class="ostats">' + t('o.stats', [swN, ids.length, dN, Object.keys(N.days).length, vN]) + '</div>';
  h += '<div class="t1bar"><div class="chips">' + ['all', 'st', 'ns', 'lk', 'pa', 'vi', 'nv', 'pl'].map(k => '<button type="button" class="chip pk' + (OF === k ? ' on' : '') + '" data-of="' + k + '">' + (k === 'st' ? '★ ' + t('t1.st') : t('o.' + k)) + ' <small>' + ids.filter(id => F[k](id) && inA(id)).length + '</small></button>').join('') + '</div></div>';
  h += '<div class="t1bar"><span class="lab">' + t('t1.areas') + '</span><div class="t1areas"><button type="button" data-oa=""' + (OA.length ? '' : ' aria-pressed="true"') + '>' + t('t1.allA') + '</button>' + order.map(sc => '<button type="button" data-oa="' + sc + '" aria-pressed="' + OA.includes(sc) + '" style="--sc:' + N.sectors[sc].c + '"><i></i>' + esc(tx(N.sectors[sc].n)) + '</button>').join('') + '</div></div>';
  h += '<div class="t1bar"><span class="lab">' + t('t1.sort') + '</span><div class="seg t1sort">' + [['fit', 't1.sFit'], ['area', 't1.sArea'], ['edu', 't1.sEdu']].map(x => '<button type="button" data-og="' + x[0] + '" aria-pressed="' + (OG === x[0]) + '">' + t(x[1]) + '</button>').join('') + '</div></div>';
  const row = id => { const j = ALL[id], f = Math.round(fit(id) * 100), s = N.sectors[j.sec];
    return '<li class="t1row" style="--sc:' + s.c + '">' + pinBtn(id) + '<a class="orow" href="#job-' + id + '">' + thumb(id, 'xs') + '<span class="ot"><b>' + esc(j.t) + '</b><small>' + esc(tx(j.sub)) + '</small><span class="chips">' + ochips(id) + '</span></span><span class="ofit">' + (ev ? '<b>' + f + '%</b><span class="tr"><i style="width:' + f + '%"></i></span>' : '<small>' + t('o.little') + '</small>') + '</span></a></li>'; };
  const block = (title, sc, ids2, cls) => ids2.length ? '<section class="t1grp ' + (cls || '') + '"' + (sc ? ' style="--sc:' + N.sectors[sc].c + '"' : '') + '><h3 class="h4">' + title + ' <small>' + ids2.length + '</small></h3><ul class="t1list">' + ids2.map(row).join('') + '</ul></section>' : '';
  h += '<p class="note">' + t('o.help') + '</p>';
  // your stars first (unless you are already looking at only them)
  const pins = list.filter(id => S.pin[id]);
  if(OF !== 'st') h += pins.length ? block('★ ' + t('t1.pinT'), '', pins, 'pins') : '<p class="t1pinN">☆ ' + t('t1.pinN') + '</p>';
  const rest = OF === 'st' ? list : list.filter(id => !S.pin[id]);
  if(!list.length) h += '<p class="muted empty">' + t('o.empty') + '</p>';
  else if(OG === 'area') h += order.map(sc => block(esc(tx(N.sectors[sc].n)), sc, rest.filter(id => ALL[id].sec === sc))).join('');
  else if(OG === 'edu'){
    const eg = eduGroups(), used = {};
    h += eg.map(g => { const m = rest.filter(id => g.jobs.includes(id)); m.forEach(id => used[id] = 1); return block(esc(g.label), g.sec, m); }).join('');
    h += block(t('t1.other'), '', rest.filter(id => !used[id]));
  } else h += block(t('t1.sFit'), '', rest, 'flat');
  return h;
}
document.addEventListener('click', e => {
  if(V !== 'overview') return;
  const a = e.target.closest('[data-oa]'); if(a){ const k = a.dataset.oa; OA = !k ? [] : OA.includes(k) ? OA.filter(x => x !== k) : OA.concat(k); reOver(); return; }
  const g = e.target.closest('[data-og]'); if(g){ OG = g.dataset.og; reOver(); }
});
function vOver(){
  if(LK.topv === '1') return vTop1();
  const ids = Object.keys(ALL), ev = evidence() >= 4;
  const swN = ids.filter(id => S.sw[id] != null).length, dN = Object.keys(N.days).filter(k => S.days[k] && S.days[k].done).length, vN = ids.filter(id => S.seen[id] || doneOf(id)).length;
  const vis = id => S.seen[id] || doneOf(id);
  const F = {all:() => true, ns:id => S.sw[id] == null, lk:id => S.sw[id] === 1, pa:id => S.sw[id] === 0, vi:id => vis(id), nv:id => !vis(id), pl:id => !!N.jobs[id]};
  let list = ids.filter(F[OF] || F.all);
  list.sort(OS === 'az' ? (a, b) => ALL[a].t.localeCompare(ALL[b].t, 'sv') : (a, b) => fit(b) - fit(a));
  let h = ptitle(t('o.t'), t('o.l'), altDots('top', 'nudots'));
  h += '<div class="ostats">' + t('o.stats', [swN, ids.length, dN, Object.keys(N.days).length, vN]) + '</div>';
  h += '<div class="ofilt"><div class="chips scr">' + ['all', 'ns', 'lk', 'pa', 'vi', 'nv', 'pl'].map(k => '<button type="button" class="chip pk' + (OF === k ? ' on' : '') + '" data-of="' + k + '">' + t('o.' + k) + ' <small>' + ids.filter(F[k]).length + '</small></button>').join('') + '</div><label class="osort"><span>' + t('o.sort') + '</span><select id="osort"><option value="fit"' + (OS === 'fit' ? ' selected' : '') + '>' + t('o.sFit') + '</option><option value="az"' + (OS === 'az' ? ' selected' : '') + '>' + t('o.sAz') + '</option></select></label></div>';
  h += '<p class="note">' + t('o.help') + '</p><ul class="olist">' + (list.length ? list.map(id => { const j = ALL[id], f = Math.round(fit(id) * 100), dn = doneOf(id), rt = rateOf(id), sw = S.sw[id];
    const chips = [(sw === 1 ? '<span class="chip st y">' + ic('heart') + t('o.y') + '</span>' : sw === 0 ? '<span class="chip st n">' + ic('x') + t('o.n') + '</span>' : '<span class="chip st x">' + t('o.x') + '</span>'),
      (dn ? '<span class="chip st d">' + ic('check') + t('o.day') + (rt ? ' · ' + '<span class="stars">' + '★'.repeat(rt) + '<span>' + '★'.repeat(5 - rt) + '</span></span>' : '') + '</span>' : S.seen[id] ? '<span class="chip st v">' + ic('eye') + t('o.seen') + '</span>' : ''),
      (N.jobs[id] && !dn ? '<span class="chip play">' + ic('play') + t('j.play') + '</span>' : ''), (j.gem ? gemChip() : '')].join('');
    return '<li><a class="orow" href="#job-' + id + '">' + thumb(id) + '<span class="ot"><b>' + esc(j.t) + '</b><small>' + esc(tx(j.sub)) + '</small><span class="chips">' + chips + '</span></span><span class="ofit">' + (ev ? '<b>' + f + '%</b><span class="tr"><i style="width:' + f + '%"></i></span>' : '<small>' + t('o.little') + '</small>') + '<em>' + t('o.fit') + '</em></span></a></li>'; }).join('') : '<li class="muted empty">' + t('o.empty') + '</li>') + '</ul>';
  return h;
}
document.addEventListener('click', e => { if(V !== 'overview') return; const b = e.target.closest('[data-of]'); if(b){ OF = b.dataset.of; reOver(); } });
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
  const nav = [['nu', 'user', 'nav.nu'], ['utforska', 'map', 'nav.exp'], ['overview', 'grid', 'nav.top'], ['vagen', 'pin', 'nav.gap'], ['yh', 'tool', 'nav.yh']];
  const links = nav.map(n => '<a href="#' + n[0] + '" data-v="' + n[0] + '">' + ic(n[1]) + '<span>' + t(n[2]) + '</span></a>').join('');
  $('#tabs').innerHTML = links;
  $('#profbtn').innerHTML = GEAR;
  $('#profbtn').setAttribute('aria-label', t('set'));
  $('#profbtn').title = t('set');
  renderAlts();
  $('#toast').setAttribute('aria-label', t('nav.pet'));
}
const GEAR = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.1"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
const LK = window.LOOK || {skins:['original'], welcomes:['steg'], jobvs:['a'], alts:false, skin:'original', welcome:'steg', jobv:'a', setAlts(){}, setSkin(){}, setWelcome(){}, setJobv(){}, shownWelcome(){ return 'steg'; }, shownJobv(){ return 'a'; }};
/* ---------- display alternatives: small round pickers, A B C D for the look (global), 1 2 3 ... for one page (local).
   Hidden from Settings with :root[data-noalts] (css/welcome.css); what is picked stays. ---------- */
const ALTS = {skin:['skins', 'skin', 'sk.', 'set.look'], wel:['welcomes', 'welcome', 'wv.', 'set.wel'], jv:['jobvs', 'jobv', 'jv.', 'set.jobv'], nu:['nuvs', 'nuv', 'nv.', 'set.nu'], fam:['famvs', 'famv', 'fv.', 'set.fam'], top:['topvs', 'topv', 'tv.', 'set.top']};
function altDots(kind, cls){
  const a = ALTS[kind], list = LK[a[0]] || [], cur = LK[a[1]];
  return '<div class="alt dots ' + (cls || '') + '" role="group" aria-label="' + esc(t(a[3])) + '">' + list.map((k, i) => '<button type="button" data-alt="' + kind + '" data-k="' + k + '" aria-pressed="' + (k === cur) + '" title="' + esc(t(a[2] + k)) + '">' + (kind === 'skin' ? 'ABCDEFGH'[i] : kind === 'wel' && LK.welLab ? LK.welLab[k] : list[0] === '0' ? k : i + 1) + '</button>').join('') + '</div>';
}
function renderAlts(){ const el = $('#altlook'); if(el) el.outerHTML = altDots('skin', '').replace('class="alt dots "', 'id="altlook" class="alt dots"'); }
function profMenu(open){
  const m = $('#prof');
  if(!open){ m.hidden = true; $('#profbtn').setAttribute('aria-expanded', 'false'); return; }
  let h = '<div class="pmh">' + gullSVG('happy', true) + '<div><small>' + t('prof.name') + '</small><b>' + esc(S.name || 'Gösta') + '</b></div></div>';
  h += '<div class="pml"><button type="button" class="btn sm" data-rename>' + t('prof.rename') + '</button><a class="btn sm" href="#pet">' + t('prof.see') + ' · ' + S.badges.length + '/' + N.badges.length + '</a></div>';
  h += '<label class="lab">' + ic('globe') + t('prof.lang') + '</label><div class="seg lang"><button type="button" data-lang="sv" aria-pressed="' + (LANG === 'sv') + '">Svenska</button><button type="button" data-lang="en" aria-pressed="' + (LANG === 'en') + '">English</button></div>';
  h += '<label class="tmode"><input type="checkbox" data-alts' + (LK.alts ? ' checked' : '') + '><span class="sw" aria-hidden="true"></span><span><b>' + t('set.alts') + '</b><small>' + t('set.altsN') + '</small></span></label>';
  h += '<button type="button" class="btn sm danger" data-reset>' + t('prof.reset') + '</button>';
  m.innerHTML = h;
  m.hidden = false; $('#profbtn').setAttribute('aria-expanded', 'true');
}
function setLang(l){ LANG = l; try{ localStorage.setItem(LKEY, l); }catch(e){} renderChrome(); renderMini(); renderSide(); const y = window.scrollY; route(); window.scrollTo(0, y); profMenu(true); }

document.addEventListener('click', e => {
  if(e.target.closest('#profbtn')){ profMenu($('#prof').hidden); return; }
  const lb = e.target.closest('[data-lang]'); if(lb){ setLang(lb.dataset.lang); return; }
  if(e.target.closest('[data-alts]')){ LK.setAlts(e.target.closest('[data-alts]').checked); profMenu(true); return; }
  const alt = e.target.closest('[data-alt]');
  if(alt){
    const kind = alt.dataset.alt, k = alt.dataset.k;
    if(kind === 'skin'){ LK.setSkin(k); renderAlts(); }
    else if(kind === 'wel'){ LK.setWelcome(k); welcome(); }
    else if(kind === 'jv'){ LK.setJobv(k); const jm = document.querySelector('.modal.jobm'); if(jm) jobModal(jm.dataset.id); else { const y = window.scrollY; route(); window.scrollTo(0, y); } }
    else if(kind === 'nu'){ LK.setNuv(k); reNu(); }
    else if(kind === 'fam'){ LK.setFamv(k); reFam(); }
    else if(kind === 'top'){ LK.setTopv(k); reOver(); }
    return;
  }
  const sg = e.target.closest('.top .sign'); if(sg){ e.preventDefault(); profMenu(false); welcome(); return; }
  if(!e.target.closest('#prof') && !$('#prof').hidden) profMenu(false);
  if(e.target.closest('#prof a')) profMenu(false);
  const g = e.target.closest('[data-gear]');
  if(g && N.gear[g.dataset.gear]){ const k = g.dataset.gear, sl = N.gear[k].slot; S.eq[sl] = S.eq[sl] === k ? null : k; save(); say(S.eq[sl] ? t('p.look') : t('p.naked'), 'proud'); return; }
  if(e.target.closest('#mini')){ location.hash = '#pet'; return; }
  if(e.target.closest('#petfig')){ say(pick(tx(N.petLines.poke)), pick(['smug', 'shock', 'happy'])); return; }
    if(e.target.closest('[data-rename]')){ profMenu(false); nameModal(); return; }
  const rs = e.target.closest('[data-reset]');
  if(rs){ if(rs.dataset.sure){ S = fresh(); save(); profMenu(false); location.hash = '#nu'; route(); renderSide(); renderMini(); welcome(); } else { rs.dataset.sure = 1; rs.textContent = t('prof.sure'); } return; }
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && !$('#prof').hidden) profMenu(false);
});

function nameModal(){
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = '<form class="box"><div class="mg">' + A.gull({adult:lvl() >= 2, eq:S.eq, mood:'shock'}) + '</div><h2 class="h2">' + t('p.mT') + '</h2><p>' + t('p.mX') + '</p><label for="pn" class="lab">' + t('p.mN') + '</label><input id="pn" maxlength="20" autocomplete="off" value="' + esc(S.name || 'Gösta') + '"><div class="seg lang"><button type="button" data-lang2="sv" aria-pressed="' + (LANG === 'sv') + '">Svenska</button><button type="button" data-lang2="en" aria-pressed="' + (LANG === 'en') + '">English</button></div><button class="btn yel big" type="submit">' + t('p.mB') + '</button></form>';
  document.body.appendChild(m);
  const inp = m.querySelector('input'); inp.focus(); inp.select();
  m.querySelectorAll('[data-lang2]').forEach(b => b.onclick = () => { const nm = inp.value; m.remove(); LANG = b.dataset.lang2; try{ localStorage.setItem(LKEY, LANG); }catch(e){} renderChrome(); renderMini(); renderSide(); route(); nameModal(); const i2 = document.querySelector('#pn'); if(i2) i2.value = nm; });
  m.querySelector('form').onsubmit = ev => { ev.preventDefault(); S.name = inp.value.trim().slice(0, 20) || 'Gösta'; save(); m.remove(); renderMini(); renderSide(); say(t('p.hi', S.name), 'happy'); };
}

/* ---------- welcome page (a popup on the first visit; four variants to try, see js/look.js) ---------- */
// Where each step leads. Step 2 of the revamp points these at the new pages.
const GO = {now:'#nu', explore:'#familjer', gap:'#vagen'};
function welcome(){
  const old = document.querySelector('.modal.wel'); if(old) old.remove();
  const v = LK.shownWelcome(), m = document.createElement('div'); m.className = 'modal wel'; m.dataset.variant = v;
  const step = (k, icn, n) => '<button type="button" class="wstep" data-wgo="' + k + '"' + (GO[k] ? '' : ' disabled') + '><span class="wn">' + n + '</span><span class="wic">' + ic(icn) + '</span><b>' + t('w.' + k.replace('explore', 'exp')) + (GO[k] ? '' : ' <small class="pill">' + t('w.soon') + '</small>') + '</b><span>' + t('w.' + k.replace('explore', 'exp') + 'T') + '</span></button>';
  let h = '';
  // 3a / 3b / 3c: the one question as three cards (the same copy, three looks): plain cards with an icon, the gull asking
  // with cards to answer, and a fanned hand of numbered cards.
  const Q3 = [['now', 'w.q1', 'user', '🤷'], ['explore', 'w.q2', 'grid', '💡'], ['gap', 'w.q3', 'pin', '🎯']];
  if(v === 'fraga' || v === 'fragb' || v === 'fragc'){
    const cards = '<div class="wcards wc-' + v + '">' + Q3.map((a, i) => '<button type="button" class="wcard c' + i + '" data-wgo="' + a[0] + '"><span class="wci">' + (v === 'fragb' ? a[3] : v === 'fragc' ? i + 1 : ic(a[2])) + '</span><b>' + t(a[1]) + '</b><span class="wct">' + t(a[1] + 't') + '</span></button>').join('') + '</div>';
    h = (v === 'fragb' ? '<div class="wg wgq"><div class="wgull">' + A.gull({adult:lvl() >= 2, eq:S.eq, mood:'happy'}) + '</div><div class="wbub"><p><b>' + t('w.q') + '</b></p></div></div>' : '<h2 class="h1 wqt">' + t('w.q') + '</h2>')
      + cards + '<div class="cta center"><button type="button" class="btn sm" data-wgo="">' + t('w.skip') + '</button></div>';
  } else if(v === 'bro'){
    h = '<h2 class="h2">' + t('w.t') + '</h2><div class="wbro"><div class="wb1"><span class="wbk">' + t('w.bNow') + '</span><p>' + t('w.bNowT') + '</p></div><div class="wbm"><svg viewBox="0 0 200 60" aria-hidden="true"><path d="M4 50 Q100 -10 196 50" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M4 50H196" stroke="currentColor" stroke-width="4"/>' + [40, 70, 100, 130, 160].map(x => '<path d="M' + x + ' 50V' + (50 - 46 * (1 - Math.pow((x - 100) / 96, 2)) + 4) + '" stroke="currentColor" stroke-width="3"/>').join('') + '</svg><b>' + t('w.bMid') + '</b></div><div class="wb2"><span class="wbk">' + t('w.bLater') + '</span><p>' + t('w.bLaterT') + '</p></div></div><div class="cta center"><button type="button" class="btn pri big" data-wgo="now">' + t('w.bGo') + '</button><button type="button" class="btn" data-wgo="">' + t('w.skip') + '</button></div>';
  } else {
    h = '<h2 class="h1">' + t('w.t') + '</h2><p class="lede">' + t('w.l') + '</p><div class="wsteps">' + step('now', 'user', 1) + step('explore', 'grid', 2) + step('gap', 'pin', 3) + '</div><div class="cta center"><button type="button" class="btn pri big" data-wgo="now">' + t('w.go') + '</button><button type="button" class="btn" data-wgo="">' + t('w.skip') + '</button></div>';
  }
  m.innerHTML = '<div class="box" role="dialog" aria-modal="true" aria-label="' + esc(t('w.t')) + '"><button type="button" class="wx" data-wgo="" aria-label="' + esc(t('w.skip')) + '">×</button>' + h + altDots('wel', 'wdots') + '</div>';
  document.body.appendChild(m);
  const close = to => { m.remove(); if(!S.wel){ S.wel = 1; save(); } if(to) location.hash = to; if(!S.name) nameModal(); };
  m.addEventListener('click', e => { const b = e.target.closest('[data-wgo]'); if(b) close(GO[b.dataset.wgo] || ''); else if(e.target === m) close(''); });
  const k = e => { if(e.key === 'Escape'){ document.removeEventListener('keydown', k); if(m.isConnected) close(''); } }; document.addEventListener('keydown', k);
  const f = m.querySelector('.btn.pri,.wcard'); if(f) f.focus();
}

/* ---------- boot ---------- */
function start(d){
  load(d);
  renderChrome();
  window.addEventListener('hashchange', route);
  renderMini(); renderSide(); route();
  if(!S.wel) welcome(); else if(!S.name) nameModal();
  try{ window.claude?.hot?.snapshot?.(() => ({S})); }catch(e){}
}
if(window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data ?? {});
}
