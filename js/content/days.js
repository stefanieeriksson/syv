// js/content/days.js: content: every day in the life (NS.days) and every taster (NS.tasters)
/* Nästa Hållplats: days in the life and their tasters.
   Moment: {tm, sc: scene, x: text, pet: gull line, c: [ [label, icon, {p,h,s,e}, RIASEC, reply] ]}
   Taster: {tsr: id}, defined in NS.tasters with g = game engine. */
(function(){
var N = window.NS;
/* small builders used by the later days and tasters (same shapes as the literals) */
var C = function(sv, en, ic, f, r, rs, re){ return [B(sv, en), ic, f, r, B(rs, re)]; };
var BN = function(id, sv, en, c, cap, dsv, den){ var o = {id:id, n:B(sv, en), c:c}; if(cap) o.cap = cap; if(dsv) o.d = B(dsv, den); return o; };
var IT = function(sv, en, a, ksv, ken){ var o = {t:B(sv, en), a:a}; if(ksv) o.k = B(ksv, ken); return o; };
var SG = function(sv, en){ return {t:B(sv, en)}; };
var BAD = function(sv, en, wsv, wen){ return {t:B(sv, en), bad:1, why:B(wsv, wen)}; };
var RD = function(sv, en, opts){ return {say:B(sv, en), o:opts}; };
var OP = function(sv, en, rsv, ren, d, end){ var o = {t:B(sv, en), r:B(rsv, ren), d:d}; if(end) o.end = 1; return o; };
var PK = function(sv, en, w, ic, kind, ksv, ken){ var o = {t:B(sv, en), w:w, ic:ic}; if(kind === 1) o.need = 1; if(kind === -1) o.junk = 1; if(ksv) o.k = B(ksv, ken); return o; };

N.days = {
 larare:{who:B('Gymnasielärare i samhällskunskap och svenska, Angered','Upper secondary teacher of social studies and Swedish, Angered'),steps:[
  {tm:'07:20',sc:'staff',x:B('Kaffemaskinen i personalrummet är trasig. Du har tre mejl från föräldrar och lektion 08:15.','The staff-room coffee machine is broken. You have three emails from parents and a lesson at 08:15.'),pet:B('Inget kaffe. Det här är en brottsplats.','No coffee. This is a crime scene.'),c:[
   [B('Svara på föräldramejlen nu','Answer the parent emails now'),'mail',{s:2,e:-5},'C',B('Klart. En undrar varför barnet fick E. Det kräver ett längre svar senare.','Done. One wants to know why their kid got an E. That needs a longer answer later.')],
   [B('Fixa klassrummet och testa projektorn','Set up the classroom and test the projector'),'tool',{h:2,e:-3},'R',B('Bra drag: HDMI-sladden var borta. Kris avvärjd.','Good call: the HDMI cable was missing. Crisis avoided.')],
   [B('Fråga en kollega om en elev du oroar dig för','Ask a colleague about a student you\'re worried about'),'talk',{p:2,e:-3},'S',B('Hon hade eleven förra året. Du får viktig bakgrund.','She taught the student last year. You get useful context.')]]},
  {tsr:'l1'},
  {tm:'10:00',sc:'class',x:B('Sara har inte lämnat in något på tre veckor. Hon är smart. Något är fel.','Sara hasn\'t handed anything in for three weeks. She\'s smart. Something\'s up.'),pet:B('Klassiker.','Classic.'),c:[
   [B('Prata med henne enskilt efter lektionen','Talk to her privately after class'),'talk',{p:3,e:-5},'S',B('Hon jobbar kvällar i sin farbrors butik. Nu vet du vad det handlar om.','She works evenings at her uncle\'s shop. Now you know what you\'re dealing with.')],
   [B('Mejla mentor och föräldrar','Email her mentor and parents'),'mail',{s:2,e:-2},'C',B('Rimligt, men hon får veta det av sin mamma och blir sur att du inte frågade henne först.','Fair, but she hears it from her mum and is annoyed you didn\'t ask her first.')],
   [B('Ge henne en ny deadline inför klassen','Give her a new deadline in front of the class'),'flag',{p:1,e:-2},'E',B('Hon nickar. Du ser att hon inte kommer klara den.','She nods. You can tell she won\'t make it.')]]},
  {tsr:'l2'},
  {tm:'12:10',sc:'canteen',x:B('Lunchvakt i matsalen. 300 elever, två micros och ett bråk om en stol.','Lunch duty in the canteen. 300 students, two microwaves and one argument about a chair.'),pet:B('Jag hade städat här på fyra minuter. Bara så du vet.','I could clean this place up in four minutes. Just saying.'),c:[
   [B('Lös stolbråket','Sort out the chair argument'),'people',{p:3,e:-6},'S',B('Löst med ett skämt. Läraryrket är 40 procent standup.','Solved with a joke. Teaching is 40% stand-up.')],
   [B('Ät snabbt och förbered eftermiddagen','Eat fast and prep the afternoon'),'food',{s:1,e:-2},'C',B('En macka på 90 sekunder. Professionell skicklighet.','A sandwich in 90 seconds. Professional skill.')]]},
  {tm:'14:00',sc:'meeting',x:B('Arbetslagsmöte om nästa termins schema. 50 minuter har gått. Inget är bestämt.','Team meeting about next term\'s timetable. 50 minutes in. Nothing decided.'),pet:B('zzz','zzz'),c:[
   [B('Föreslå en omröstning så alla kan gå','Suggest a vote so everyone can leave'),'flag',{p:2,e:-3},'E',B('Det funkar. Kollegorna ser på dig med tacksamhet och lite rädsla.','It works. Colleagues look at you with gratitude and slight fear.')],
   [B('Rätta förhör diskret under bordet','Mark quizzes quietly under the table'),'pen',{s:1,e:-2},'C',B('Tolv klara. Ingen märkte. Förmodligen.','Twelve done. Nobody noticed. Probably.')],
   [B('Säg vad du faktiskt tycker om schemat','Say what you really think about the timetable'),'talk',{p:2,e:-5},'S',B('Ärligt. 15 minuter till, men en bättre plan.','Honest. Another 15 minutes, but a better plan.')]]},
  {tsr:'l3'},
  {tm:'16:30',sc:'home',x:B('28 uppsatser ska rättas till fredag. Varje tar runt 15 minuter.','28 essays to mark by Friday. Each takes about 15 minutes.'),pet:B('Sju timmar. Läsning. Om åsikter.','Seven hours. Of reading. About opinions.'),c:[
   [B('Gör alla ikväll och få det gjort','Do them all tonight and get it done'),'pen',{s:3,e:-10},'C',B('Klar 23:00. Morgondagens du är tacksam. Kvällens du är det inte.','Done at 23:00. Tomorrow-you is grateful. Tonight-you is not.')],
   [B('Sprid ut dem över veckan','Spread them over the week'),'clock',{s:2,e:-4},'C',B('Hållbart. Fyra om dagen, plus kaffe när maskinen är lagad.','Sustainable. Four a day, plus coffee once the machine is fixed.')],
   [B('Ge feedback som röstmemon','Give feedback as voice notes'),'phone',{s:2,e:-5},'A',B('Snabbare för dig, och eleverna lyssnar faktiskt.','Faster for you, and students actually listen to them.')]]}
 ]},
 socionom:{who:B('Socialsekreterare, barn och familj, Frölunda','Social worker, children and families, Frölunda'),steps:[
  {tm:'08:00',sc:'office',x:B('Inkorgen har 31 nya mejl. Ett är från en skola och märkt brådskande.','Your inbox has 31 new messages. One is from a school, marked urgent.'),pet:B('31? Jag blir stressad av tre måsar.','31? I get stressed by three gulls.'),c:[
   [B('Öppna det brådskande först','Open the urgent one first'),'mail',{s:1,e:-3},'C',B('En elev har sagt något oroande till sin lärare. Det här är nu din förmiddag.','A pupil said something worrying to their teacher. This is now your morning.')],
   [B('Ta med en kollega och läs det tillsammans','Grab a colleague and read it together'),'people',{p:2,e:-3},'S',B('Två hjärnor, och ni bestämmer nästa steg tillsammans. Så gör man här.','Two heads, and you decide the next step together. That\'s how it\'s done here.')]]},
  {tsr:'s1'},
  {tm:'09:30',sc:'office',x:B('Du ringer skolan. Läraren är skakad. Barnet sitter i klassrummet just nu.','You call the school. The teacher is shaken. The child is in class right now.'),pet:B('Andas. Du fixar det här.','Deep breath. You\'ve got this.'),c:[
   [B('Boka ett samtal med barnet på skolan idag','Arrange to talk to the child at school today'),'talk',{p:3,e:-6},'S',B('Du och en kollega åker dit 11. Ni planerar varsamt vad ni ska fråga.','You and a colleague go at 11. You plan what to ask, gently.')],
   [B('Ring föräldrarna först','Call the parents first'),'phone',{p:2,e:-4},'E',B('Varning: ibland måste man prata med barnet först. Din chef vill diskutera det.','Careful: in some cases you talk to the child first. Your boss wants to discuss it.')]]},
  {tsr:'s2'},
  {tm:'13:00',sc:'office',x:B('Dokumentation. Allt du gjort i förmiddags ska skrivas ner, korrekt, enligt lag.','Documentation. Everything you did this morning must be written down, correctly, by law.'),pet:B('Skriva. Med vingar. Inte optimalt.','Typing. With wings. Not ideal.'),c:[
   [B('Skriv allt nu medan det är färskt','Write it all now while it\'s fresh'),'laptop',{s:3,e:-5},'C',B('Tar 90 minuter. Tråkigt – och det som skyddar barnet om det går till domstol.','Takes 90 minutes. Boring, and also the thing that protects the child if it goes to court.')],
   [B('Gör minimum och fixa resten ikväll','Do the minimum and finish tonight'),'sleep',{s:1,e:-3},'C',B('Du kommer ångra det här klockan 21.','You\'ll regret this at 21:00.')]]},
  {tsr:'s3'},
  {tm:'15:00',sc:'meeting',x:B('Handledning med teamet. Ni pratar om det svåra ärendet och hur det kändes.','Supervision with your team. You talk about the hard case and how it felt.'),pet:B('Känslomöte. Jag tillåter det.','Feelings meeting. I\'ll allow it.'),c:[
   [B('Var ärlig med att det tog på dig','Be honest that it got to you'),'heart',{p:3,e:4},'S',B('Alla nickar. Jobbet funkar bara om man pratar om det.','Everyone nods. This job only works if you talk about it.')],
   [B('Håll det kort och professionellt','Keep it short and professional'),'list',{p:1,e:-2},'C',B('Okej, men det sitter kvar i huvudet på spårvagnen hem.','Fine, but it\'s still in your head on the tram home.')]]},
  {tm:'16:30',sc:'tram',x:B('Spårvagnen hem förbi Järntorget.','On the tram home past Järntorget.'),pet:B('Du gjorde något som spelade roll idag. Dessutom är jag hungrig.','You did something that mattered today. Also, I\'m hungry.'),c:[
   [B('Lägg undan mobilen och koppla av','Put the phone away and switch off'),'sun',{e:5},'S',B('Den svåraste färdigheten i jobbet: att lämna det på jobbet.','The hardest skill in this job: leaving it at work.')],
   [B('Läs igenom dagens anteckningar igen','Re-read today\'s notes'),'doc',{s:1,e:-3},'C',B('Akta dig. Utbrändhet är på riktigt i det här yrket.','Careful. Burnout is real in this field.')]]}
 ]},
 lakare:{who:B('ST-läkare i internmedicin, Sahlgrenska','Specialist trainee in internal medicine, Sahlgrenska'),steps:[
  {tm:'07:30',sc:'ward',x:B('Morgonmöte. 18 patienter på avdelningen, fyra nya i natt.','Morning meeting. 18 patients on the ward, four new overnight.'),pet:B('18? Jag kan räkna till fyra.','18? I can count to four.'),c:[
   [B('Fråga nattläkaren om den sjukaste','Ask the night doctor about the sickest one'),'talk',{p:2,e:-3},'I',B('Bra instinkt. En patient blev sämre 04:00 och behöver dig först.','Good instinct. One patient got worse at 04:00 and needs you first.')],
   [B('Läs journalerna för alla fyra nya','Read the notes on all four new ones'),'doc',{s:3,e:-4},'C',B('Noggrant, men du missar halva mötet.','Thorough, and you miss half the meeting.')]]},
  {tsr:'d1'},
  {tm:'09:00',sc:'ward',x:B('Rond. Fru Lindqvist, 82, säger att hon mår bra. Dottern säger att hon inte gör det.','Ward round. Mrs Lindqvist, 82, says she\'s fine. Her daughter says she isn\'t.'),pet:B('Lita på dottern. Döttrar vet.','Trust the daughter. Daughters know.'),c:[
   [B('Ställ fler frågor och undersök igen','Ask more questions and examine her again'),'eye',{p:3,h:2,e:-5},'I',B('Svullna anklar. Det är hjärtat. Bra fångat.','Swollen ankles. It\'s her heart. Good catch.')],
   [B('Lita på patienten och gå vidare','Trust the patient and move on'),'run',{p:1,e:-2},'S',B('Du kommer tillbaka 14:00 för att sköterskan är orolig. Borde kollat närmare.','You come back at 14:00 because the nurse is worried. Should have looked closer.')]]},
  {tsr:'d2'},
  {tm:'12:30',sc:'canteen',x:B('Lunch. Personsökaren piper två gånger innan du hunnit sätta dig.','Lunch. Your pager goes off twice before you sit down.'),pet:B('Jag äter din lunch åt dig. Som en tjänst.','I\'ll eat your lunch for you. As a favour.'),c:[
   [B('Svara, ät sen','Answer, eat later'),'phone',{p:1,s:1,e:-6},'S',B('Lunch 14:40. Helt normalt.','Lunch at 14:40. Very normal.')],
   [B('Ät på fem minuter, svara sen','Eat in five minutes, then answer'),'food',{e:3},'C',B('Båda frågorna kunde vänta. Läkare som äter fattar bättre beslut.','Both questions could wait. Doctors who eat make better decisions.')]]},
  {tm:'14:00',sc:'meeting',x:B('Du ska berätta för en patient att röntgen visar något allvarligt.','You have to tell a patient his scan shows something serious.'),pet:B('...jag är tyst den här gången.','...I\'ll be quiet for this one.'),c:[
   [B('Hitta ett lugnt rum, sätt dig och ge honom tid','Find a quiet room, sit down and give him time'),'heart',{p:4,e:-8},'S',B('Han frågar om han får ringa sin son. Du stannar medan han gör det.','He asks if he can call his son. You stay while he does.')],
   [B('Säg det tydligt och ta in en sköterska som stöd','Say it clearly and bring in a nurse for support'),'people',{p:3,e:-6},'S',B('Tydligt och varmt. Många läkare tycker det här är det svåraste i jobbet.','Clear and kind. Many doctors find this the hardest part of the job.')]]},
  {tsr:'d3'},
  {tm:'17:00',sc:'office',x:B('Diktera anteckningar för varje patient. Sen har du jour i natt.','Dictating notes for every patient. Then you\'re on call tonight.'),pet:B('Jour betyder natt? Typ hela natten?','On call means nights? Like, the entire night?'),c:[
   [B('Kör igenom anteckningarna','Power through the notes'),'laptop',{s:3,e:-6},'C',B('Klar 18:00. Två timmars sömn innan jouren. Glamour.','Done by 18:00. Two hours of sleep before the night. Glamour.')],
   [B('Be en kollega byta jour','Ask a colleague to swap the night'),'talk',{p:2,e:3},'E',B('Hon säger ja – om du tar hennes julafton. Förhandling är en medicinsk färdighet.','She agrees, if you take her Christmas Eve. Negotiation is a medical skill.')]]}
 ]},
 ingenjor:{who:B('Maskiningenjör i produktionen, bilfabriken på Torslanda', 'Mechanical engineer in production, the car plant at Torslanda'),steps:[
  {tm:'08:30', sc:'factory', x:B('Morgonmöte vid linjen. Robotcell 4 har stannat tre gånger sedan i går – din ändring skulle ha fixat det.', 'Morning meeting by the line. Robot cell 4 has stopped three times since yesterday, and your change was supposed to fix it.'), pet:B('Robotar. Mina konkurrenter.', 'Robots. My competition.'), c:[
 C('Säg att du har fastnat och be om hjälp', 'Admit you\'re stuck and ask for help', 'people', {p:2, e:-2}, 'S', 'En tekniker såg samma sak förra året. Tio minuter sparade dig två dagar.', 'A technician saw the same thing last year. Ten minutes saved you two days.'),
 C('Säg ”nästan klar” och fortsätt gräva', 'Say "almost done" and keep digging', 'laptop', {s:2, e:-5}, 'I', 'Du hittar det 15:00. En sensor satt två millimeter fel.', 'You find it at 15:00. A sensor was two millimetres out.')]},
  {tsr:'e1'},
  {tm:'10:00', sc:'testhall', x:B('Test av en ny fästanordning i testhallen. Kallt, högljutt och faktiskt kul.', 'Testing a new mounting bracket in the test hall. Cold, loud, and actually fun.'), pet:B('Får jag sitta i förarsätet? Nej? Otrevligt.', 'Can I sit in the driver\'s seat? No? Rude.'), c:[
 C('Kör testet själv', 'Run the test yourself', 'car', {h:3, e:-3}, 'R', 'Du känner det: fästet vibrerar vid 80 km/h. Nu vet du vad som ska fixas.', 'You feel it: the bracket vibrates at 80 km/h. Now you know what to fix.'),
 C('Följ mätdatan på laptopen', 'Watch the data on your laptop', 'chart', {s:3, e:-2}, 'I', 'Du ser vibrationen i kurvorna. Mindre kul, samma svar.', 'You spot the vibration in the curves. Less fun, same answer.')]},
  {tsr:'e2'},
  {tm:'13:00',sc:'meeting',x:B('Möte med teamet i Kina. Annan tidszon, andra antaganden.','Meeting with the team in China. Different time zone, different assumptions.'),pet:B('Ni hao. Det är allt jag har.','Ni hao. That\'s all I\'ve got.'),c:[
   [B('Rita ett diagram så alla ser samma sak','Draw a diagram so everyone sees the same thing'),'pen',{p:2,s:1,e:-3},'A',B('Bilder slår engelska som gemensamt språk.','Pictures beat English as a common language.')],
   [B('Skriv ett tydligt mejl efteråt','Write a clear follow-up email'),'mail',{s:2,e:-2},'C',B('Tråkigt och avgörande. Halva ingenjörsjobbet är kommunikation.','Boring and crucial. Half of engineering is communication.')]]},
  {tsr:'e3'},
  {tm:'15:30', sc:'office', x:B('Ritningsgranskning. En ny kollegas 3D-modell funkar, men den är svår att tillverka.', 'Drawing review. A new colleague\'s 3D model works, but it\'s hard to manufacture.'), pet:B('Var snäll. Den är liten.', 'Be nice. They\'re small.'), c:[
 C('Sätt er tillsammans och gå igenom den', 'Sit down together and go through it', 'people', {p:3, e:-4}, 'S', 'Långsammare idag, smidigare för alltid.', 'Slower today, smoother forever.'),
 C('Lämna tydliga kommentarer i modellen', 'Leave clear comments in the model', 'doc', {s:2, e:-2}, 'C', 'Hen fixar det till i morgon.', 'They fix it by tomorrow.')]},
  {tm:'17:00',sc:'street',x:B('Klart för dagen. Kontoret töms. Några stannar för brädspelsklubben.','Done. The office empties. Some people stay for the board game club.'),pet:B('Brädspel. Äntligen ett möte jag förstår.','Board games. Finally a meeting I understand.'),c:[
   [B('Stanna för spelen','Stay for the games'),'game',{p:2,e:2},'S',B('Du vinner Ticket to Ride. Väldigt ingenjör.','You win Ticket to Ride. Very engineer.')],
   [B('Cykla hem längs älven','Cycle home along the river'),'run',{e:4},'R',B('Hisingsbron i solnedgång. Inte illa.','Hisingsbron at sunset. Not bad.')]]}
 ]},
 polis:{who:B('Polisinspektör, ingripandeverksamhet, centrala Göteborg','Police officer, patrol, central Gothenburg'),steps:[
  {tm:'14:00',sc:'office',x:B('Kvällspasset börjar. Genomgång: en serie mobilrån runt Nordstan.','Evening shift starts. Briefing: a series of phone robberies near Nordstan.'),pet:B('Kvällspass. Jag är nattdjur nu tydligen.','Evening shift. I\'m nocturnal now apparently.'),c:[
   [B('Plugga signalementen noga','Study the suspect descriptions carefully'),'eye',{s:2,e:-2},'I',B('Du memorerar tre ansikten. Ett känner du igen 22:00.','You memorise three faces. You\'ll recognise one at 22:00.')],
   [B('Kolla bilen och utrustningen','Check the car and kit'),'car',{h:2,e:-2},'R',B('Radiobatteriet är dött. Tur att du kollade.','The radio battery is dead. Good thing you checked.')]]},
  {tsr:'p1'},
  {tm:'16:30',sc:'street',x:B('En butik har tagit en 14-åring som snattat. Han är rädd och gråter.','A shop has caught a 14-year-old shoplifting. He\'s scared and crying.'),pet:B('Han är en bebis. Ta det lugnt.','He\'s a baby. Go easy.'),c:[
   [B('Prata lugnt med honom och ring föräldrarna','Talk to him calmly and call his parents'),'talk',{p:3,e:-4},'S',B('Mamman kommer. En orosanmälan skrivs. Han är inte "en kriminell", han är 14.','His mum arrives. A report to social services gets written. He\'s not "a criminal", he\'s 14.')],
   [B('Följ rutinen, snabbt','Do it by the book, quickly'),'list',{s:2,e:-2},'C',B('Korrekt och effektivt – och han gråter fortfarande när ni går.','Correct, efficient, and he\'s still crying when you leave.')]]},
  {tsr:'p2'},
  {tm:'19:00',sc:'car',x:B('Matrast. Två timmar rapporter från eftermiddagen väntar.','Dinner break. Two hours of reports from the afternoon are waiting.'),pet:B('Rapporter? Jag trodde jobbet var biljakter.','Reports? I thought this job was car chases.'),c:[
   [B('Skriv rapporterna nu','Write the reports now'),'laptop',{s:3,e:-4},'C',B('Polisjobbet är ungefär 30 procent skrivande. Åklagaren behöver varje detalj.','Policing is about 30% writing. Prosecutors need every detail.')],
   [B('Ät först, ordentligt','Eat first, properly'),'food',{e:4},'S',B('Smart. Långa pass kräver bränsle.','Smart. Long shifts need fuel.')]]},
  {tsr:'p3'},
  {tm:'22:30',sc:'street',x:B('Du ser någon som matchar ett rånsignalement vid Drottningtorget.','You spot someone matching a robbery description near Drottningtorget.'),pet:B('Det är HAN. Kanske. Typ.','It\'s HIM. Probably. Maybe.'),c:[
   [B('Gå fram lugnt med din kollega','Approach calmly with your partner'),'people',{p:3,h:1,e:-6},'E',B('Det är han. Han springer inte. Lugnt gripande, ingen dramatik.','It\'s him. He doesn\'t run. Clean arrest, no drama.')],
   [B('Rapportera in och följ på avstånd','Call it in and follow at a distance'),'phone',{p:1,e:-3},'C',B('Förstärkning kommer. Han grips två kvarter bort.','Backup arrives. He\'s arrested two streets later.')]]},
  {tm:'00:00',sc:'car',x:B('Passet är slut. Kroppen tror att det är mitt på dagen.','Shift ends. Your body thinks it\'s noon.'),pet:B('Jag sover på vagntaket ikväll.','I\'m sleeping on the tram roof tonight.'),c:[
   [B('Prata av dig med din kollega','Debrief with your partner'),'talk',{p:2,e:1},'S',B('Ni skrattar åt grejen med elsparkcykeln. Att hantera jobbet är en lagsport.','You both laugh about the scooter thing. Coping is a team sport.')],
   [B('Åk raka vägen hem','Go straight home'),'home',{e:2},'R',B('Du somnar 02:00. Skiftliv.','Sleep comes at 02:00. Shift life.')]]}
 ]},
 ekonom:{who:B('Controller på ett industriföretag, Göteborg','Controller at an industrial company, Gothenburg'),steps:[
  {tm:'08:00',sc:'office',x:B('Månadsskifte. En avdelning har dragit över budgeten med 3 miljoner.','Month-end. One department is 3 million over budget.'),pet:B('3 miljoner. I räkmackor är det... mycket.','3 million. In prawn sandwiches that\'s... a lot.'),c:[
   [B('Gräv i siffrorna själv','Dig into the numbers yourself'),'chart',{s:3,e:-4},'I',B('Hittat: en stor order var bokad två gånger. Ingen katastrof, ett slarvfel.','Found it: a big order was booked twice. Not a disaster, a typo.')],
   [B('Ring avdelningschefen direkt','Call the department head straight away'),'phone',{p:2,e:-3},'E',B('Hon går i försvar. Du borde ha kollat först.','She gets defensive. You should have checked first.')]]},
  {tsr:'k1'},
  {tm:'10:00',sc:'factory',x:B('Möte med fabrikschefen. Han vill ha en ny maskin för 12 miljoner.','Meeting with the factory manager. He wants a new machine: 12 million.'),pet:B('Fråga om den gör ost. Nej? Då nej.','Ask if it makes cheese. No? Then no.'),c:[
   [B('Fråga hur den betalar sig','Ask how it pays for itself'),'chart',{p:2,e:-3},'E',B('Sju år, säger han. Ni bygger kalkylen ihop.','Seven years, he says. You agree to build the business case together.')],
   [B('Be om siffrorna skriftligt','Ask for the numbers in writing'),'doc',{s:2,e:-2},'C',B('Okej, men han känner sig misstrodd.','Fine, but he feels like you don\'t trust him.')]]},
  {tsr:'k2'},
  {tm:'13:00',sc:'office',x:B('Prognos i Excel. Det är lugnt. Hörlurar på.','Building the forecast in Excel. It\'s quiet. Headphones on.'),pet:B('Kalkylark. Rutnätet. Min ärkefiende.','Spreadsheet. The grid. My nemesis.'),c:[
   [B('Bygg en smart modell med scenarier','Build a smart model with scenarios'),'chart',{s:3,e:-3},'I',B('Bästa fall, sämsta fall, troligast. Ekonomichefen kommer älska den.','Best case, worst case, likely. The finance director will love it.')],
   [B('Kopiera förra årets och justera','Copy last year\'s and adjust'),'doc',{s:2,e:-1},'C',B('Snabbt, men du missar att stålpriset gått upp 20 procent.','Quick, but you miss that steel prices went up 20%.')]]},
  {tsr:'k3'},
  {tm:'15:30',sc:'meeting',x:B('Du presenterar prognosen för ledningsgruppen.','You present the forecast to the management team.'),pet:B('Stå rakt. Burra fjädrarna.','Stand tall. Puff your feathers.'),c:[
   [B('Berätta historien bakom siffrorna','Tell the story behind the numbers'),'talk',{p:3,e:-4},'E',B('De lyssnar faktiskt. Siffror plus en historia flyttar beslut.','They actually listen. Numbers plus a story move decisions.')],
   [B('Visa varje detalj','Show every detail'),'chart',{s:2,e:-4},'C',B('Bild 34. Någon kollar mobilen.','Slide 34. Someone is checking their phone.')]]},
  {tm:'17:00',sc:'street',x:B('Klart för dagen.','Done for the day.'),pet:B('Tjänade vi pengar? Finns det fikapengar?','Did we make money? Is there fika money?'),c:[
   [B('Afterwork med kollegorna vid Avenyn','After-work with colleagues near Avenyn'),'people',{p:2,e:1},'S',B('Nätverkande, fast med pommes.','Networking, but with fries.')],
   [B('Åk hem','Head home'),'home',{e:3},'C',B('Tidig kväll inför morgondagens bokslut.','Early night before tomorrow\'s year-end work.')]]}
 ]},
 beteende:{who:B('Beteendevetare, analysenheten, Göteborgs Stad','Behavioural scientist, analysis unit, City of Gothenburg'),steps:[
  {tm:'08:30',sc:'office',x:B('Nytt projekt: varför går så få unga till stadens fritidsgårdar?','New project: why do so few young people use the city\'s youth centres?'),pet:B('För att de sitter i en gruppchatt. Nästa fråga.','Because they\'re in a group chat. Next question.'),c:[
   [B('Börja med att läsa vad som redan finns','Start by reading what\'s already known'),'doc',{s:3,e:-2},'I',B('Två gamla rapporter, en användbar. Du uppfinner inte hjulet igen.','Two old reports, one useful. You don\'t reinvent the wheel.')],
   [B('Gå direkt ut och prata med unga','Go straight out and talk to teens'),'talk',{p:3,e:-4},'S',B('Du lär dig mycket, men chefen vill se en plan först.','You learn a lot, but your boss asks for a plan first.')]]},
  {tsr:'b1'},
  {tm:'10:30',sc:'meeting',x:B('Fokusgrupp med sex 16-åringar. En pratar, fem kollar mobilen.','Focus group with six 16-year-olds. One talks, five look at their phones.'),pet:B('Relaterbart.','Relatable.'),c:[
   [B('Dela ut lappar att skriva anonymt på','Hand out sticky notes to write on anonymously'),'pen',{p:2,h:1,e:-3},'A',B('Plötsligt har alla åsikter. Gården stänger 19:00. För tidigt.','Suddenly everyone has opinions. The centre closes at 19:00. Too early.')],
   [B('Fråga de tysta direkt','Ask the quiet ones directly'),'talk',{p:3,e:-4},'S',B('Två öppnar sig. En rycker på axlarna. Det är också data.','Two open up. One shrugs. That\'s data too.')]]},
  {tsr:'b2'},
  {tm:'13:00',sc:'office',x:B('Koda intervjuer. 40 sidor. Du taggar varje citat med teman.','Coding interview transcripts. 40 pages. You tag every quote with themes.'),pet:B('Överstrykningspennor. Jag föredrar gul.','Highlighter time. I prefer yellow.'),c:[
   [B('Använd ett program som taggar och räknar','Use software to tag and count themes'),'laptop',{s:3,e:-3},'I',B('"Öppettider" dyker upp 23 gånger. Det är din rubrik.','"Opening hours" comes up 23 times. That\'s your headline.')],
   [B('Läs allt och lita på magkänslan','Read it all and trust your gut'),'eye',{s:2,e:-3},'I',B('Magkänslan är bra, men siffror övertygar politiker.','Your gut is good, but numbers convince politicians.')]]},
  {tsr:'b3'},
  {tm:'15:00',sc:'meeting',x:B('Du presenterar första resultaten för dem som driver gårdarna.','Presenting early findings to the people who run the centres.'),pet:B('De kan bli sura. Var mjuk.','They might be offended. Be gentle.'),c:[
   [B('Börja med det som funkar, sen problemet','Start with what\'s working, then the problem'),'heart',{p:3,e:-4},'S',B('Ingen går i försvar. De frågar hur det kan fixas.','Nobody gets defensive. They ask how to fix it.')],
   [B('Visa datan rakt av','Show the data straight'),'chart',{s:1,p:1,e:-3},'C',B('Sant, men det blir kallt i rummet.','True, but the room goes cold.')]]},
  {tm:'16:30',sc:'office',x:B('Sammanfattning till politikerna. Max en sida.','Report summary for politicians. One page, max.'),pet:B('En sida? Jag kan inte ens skriva ett ord.','One page? I can\'t even write one word.'),c:[
   [B('Skriv kort och enkelt','Write it short and plain'),'pen',{s:2,e:-3},'C',B('Politikern läser den på spårvagnen. Vinst.','The politician reads it on the tram. Win.')],
   [B('Ta med alla resultat','Include every finding'),'doc',{s:3,e:-5},'C',B('Åtta sidor. Ingen läser sidan tre.','Eight pages. Nobody reads page three.')]]}
 ]},

 /* ===== Jurist ===== */
 jurist:{who:B('Biträdande jurist på en advokatbyrå i centrala Göteborg', 'Associate lawyer at a law firm in central Gothenburg'), steps:[
 {tm:'08:15', sc:'office', x:B('Inkorgen: en klient vill stämma sin hyresvärd, och ett avtal på 40 sidor ska skrivas under idag.', 'Your inbox: a client wants to sue her landlord, and a 40-page contract has to be signed today.'), pet:B('Fyrtio sidor. Jag läser inte ens menyer.', 'Forty pages. I don\'t even read menus.'), c:[
  C('Läs avtalet först – deadline idag', 'Read the contract first: deadline today', 'doc', {s:2, e:-4}, 'C', 'Bra prio. Sida 31 har en klausul som ingen ska skriva under blint.', 'Good call. Page 31 has a clause nobody should sign blind.'),
  C('Ring hyresklienten och lyssna', 'Call the tenant client and listen', 'phone', {p:2, e:-3}, 'S', 'Hon är rädd att bli vräkt. Nu vet du vad som faktiskt är viktigt för henne.', 'She\'s afraid of being evicted. Now you know what really matters to her.'),
  C('Fråga delägaren vad som är viktigast', 'Ask the partner what matters most', 'talk', {p:1, e:-2}, 'E', 'Hon säger avtalet. Och att du gjorde rätt som frågade.', 'She says the contract. And that you were right to ask.')]},
 {tsr:'ju1'},
 {tm:'10:30', sc:'court', x:B('Förhandling i tingsrätten: Leo, 17, är åtalad för att ha tagit grannens moped utan lov. Du sitter bredvid advokaten.', 'A hearing at the district court: Leo, 17, is charged with taking his neighbour\'s moped without permission. You sit next to the lawyer.'), pet:B('Får man ropa ”invändning”? Nej? Tråkigt.', 'Can I shout "objection"? No? Boring.'), c:[
  C('Anteckna allt vittnet säger, ord för ord', 'Write down everything the witness says, word for word', 'pen', {s:1, h:1, e:-4}, 'C', 'Senare märker ni att vittnet sa ”jag tror” tre gånger. Det är guld.', 'Later you notice the witness said "I think" three times. That\'s gold.'),
  C('Viska en följdfråga till advokaten', 'Whisper a follow-up question to the lawyer', 'talk', {p:2, e:-3}, 'E', 'Hon ställer den. Vittnet tvekar. Rätten antecknar.', 'She asks it. The witness hesitates. The court takes note.')]},
 {tsr:'ju2'},
 {tm:'12:30', sc:'street', x:B('Lunch med en tingsnotarie. Hen funderar på att bli åklagare i stället.', 'Lunch with a court clerk who is thinking of becoming a prosecutor instead.'), pet:B('Åklagare, advokat. Samma kostym, olika sida.', 'Prosecutor, defence. Same suit, different side.'), c:[
  C('Fråga hur man blir åklagare', 'Ask how you become a prosecutor', 'talk', {p:2, e:2}, 'I', 'Notarietid, sen åklagarutbildning. Låter som en väg för dig också.', 'A clerkship, then prosecutor training. Sounds like a path for you too.'),
  C('Ät snabbt och läs domar från förra veckan', 'Eat fast and read last week\'s judgments', 'doc', {s:1, e:-1}, 'C', 'Du hittar ett liknande fall. Det kan bli ert bästa argument.', 'You find a similar case. It could be your best argument.')]},
 {tm:'14:00', sc:'meeting', x:B('Klientmöte: ett litet bageri har fått en faktura på 80 000 kr för en ugn som aldrig kom.', 'Client meeting: a small bakery got an 80,000 kr invoice for an oven that never arrived.'), pet:B('Ingen ugn? Inga bullar? Det här är allvarligt.', 'No oven? No buns? This is serious.'), c:[
  C('Förklara juridiken enkelt, utan latin', 'Explain the law simply, no Latin', 'talk', {p:3, e:-3}, 'S', 'Hon slappnar av. Kanske det bästa du gjort idag.', 'She relaxes. Maybe the best thing you did today.'),
  C('Gå igenom alla papper noga med henne', 'Go through every paper with her', 'doc', {s:2, p:1, e:-4}, 'C', 'I mejl nummer fyra lovar säljaren leverans i maj. Det håller.', 'In email number four the seller promises delivery in May. That holds up.'),
  C('Föreslå att ni ringer säljaren direkt', 'Suggest calling the seller right away', 'phone', {p:2, e:-2}, 'E', 'Förlikning på telefon. Ibland vinner man genom att inte gå till rätten.', 'Settled on the phone. Sometimes you win by not going to court.')]},
 {tsr:'ju3'},
 {tm:'17:30', sc:'office', x:B('Advokaten vill ha ett utkast till yttrande i morgon klockan 08.', 'The lawyer wants a draft submission by 08:00 tomorrow.'), pet:B('08:00. Jag är redan trött å dina vägnar.', '08:00. I\'m already tired for you.'), c:[
  C('Skriv nu, medan allt är färskt', 'Write it now while it\'s fresh', 'pen', {s:3, e:-8}, 'C', 'Klart 21:00. Det blev riktigt bra.', 'Done at 21:00. It turned out really well.'),
  C('Gå hem och börja 06:30', 'Go home and start at 06:30', 'sleep', {s:1, e:3}, 'C', 'En utvilad hjärna skriver kortare meningar. Domare gillar korta meningar.', 'A rested brain writes shorter sentences. Judges like short sentences.')]}
]},

 /* ===== Barnskötare ===== */
 barnskot:{who:B('Barnskötare på en förskola i Angered, avdelning Ekorren (3–5 år)', 'Childcare worker at a preschool in Angered, the Squirrels group (ages 3–5)'), steps:[
 {tm:'06:45', sc:'preschool', x:B('Du öppnar. Tre barn kommer samtidigt, ett gråter i hallen och en förälder vill prata om magsjuka.', 'You open up. Three kids arrive at once, one is crying in the hall and a parent wants to talk about a stomach bug.'), pet:B('Magsjuka. Jag väntar ute.', 'Stomach bug. I\'ll wait outside.'), c:[
  C('Ta det gråtande barnet i famnen först', 'Pick up the crying child first', 'heart', {p:3, e:-3}, 'S', 'Hon slutar gråta efter fem minuter och en bilbok. Pappan hinner till bussen.', 'She stops after five minutes and a picture book. Her dad makes his bus.'),
  C('Lyssna på föräldern om magsjukan', 'Listen to the parent about the bug', 'talk', {p:2, e:-2}, 'C', 'Viktigt: barnet ska vara hemma 48 timmar efter sista kräkningen. Du skriver upp det.', 'Important: the child stays home 48 hours after the last time they were sick. You write it down.'),
  C('Be en kollega ta hallen och starta frukosten', 'Ask a colleague to take the hall and start breakfast', 'food', {h:2, e:-2}, 'C', 'Gröten är klar 07:15. Ingen är hungrig och grinig.', 'The porridge is ready at 07:15. Nobody is hungry and grumpy.')]},
 {tm:'09:00', sc:'preschool', x:B('Samling. Tolv barn, en flanellograf och en sång om en spindel. Ahmed vill inte vara med.', 'Circle time. Twelve kids, a felt board and a song about a spider. Ahmed doesn\'t want to join in.'), pet:B('Spindlar. Inte min grej heller, Ahmed.', 'Spiders. Not my thing either, Ahmed.'), c:[
  C('Ge Ahmed ett uppdrag: att hålla i spindeln', 'Give Ahmed a job: holding the spider', 'star', {p:2, e:-2}, 'S', 'Plötsligt är han med. Barn vill ha ett jobb, precis som vuxna.', 'Suddenly he\'s in. Kids want a job, just like adults.'),
  C('Låt honom sitta bredvid och titta', 'Let him sit to the side and watch', 'eye', {p:1, e:-1}, 'I', 'Efter halva sången kryper han närmare. Hans tempo respekterades.', 'Halfway through the song he shuffles closer. His pace was respected.'),
  C('Säg att alla måste vara med', 'Say everyone has to join in', 'flag', {p:1, e:-3}, 'E', 'Han gråter och samlingen blir kort. Inte fel – men det fanns smartare vägar.', 'He cries and circle time is cut short. Not wrong, but there were smarter ways.')]},
 {tsr:'bs3'},
 {tm:'10:15', sc:'street', x:B('Ut i skogen bakom förskolan. Ett barn hittar en död fågel.', 'Out in the woods behind the preschool. A child finds a dead bird.'), pet:B('…Kollega. Vila i frid.', '…Colleague. Rest in peace.'), c:[
  C('Titta på den tillsammans och prata om döden', 'Look at it together and talk about death', 'eye', {p:2, e:-2}, 'I', 'Barnen ställer jättebra frågor. Ni begraver fågeln under en gran.', 'The kids ask brilliant questions. You bury the bird under a spruce.'),
  C('Led bort barnen till klätterträdet', 'Steer the kids to the climbing tree', 'run', {h:2, e:-3}, 'R', 'Ingen blir ledsen. Men ett barn pratar om fågeln hela eftermiddagen ändå.', 'Nobody gets upset. But one child talks about the bird all afternoon anyway.')]},
 {tsr:'bs2'},
 {tm:'12:30', sc:'preschool', x:B('Vila. Åtta barn ska sova. Två vill absolut inte.', 'Nap time. Eight kids should sleep. Two absolutely refuse.'), pet:B('Jag kan sova. Titta. Jag är bäst på det här.', 'I can sleep. Watch. I\'m the best at this.'), c:[
  C('Läs en lugn bok med låg röst', 'Read a calm book in a quiet voice', 'doc', {p:2, e:1}, 'S', 'Sex sover inom tio minuter. Nästan du också.', 'Six are asleep within ten minutes. Almost you too.'),
  C('Låt de två vakna leka tyst i ett annat rum', 'Let the two wide-awake ones play quietly next door', 'home', {p:1, h:1, e:-1}, 'S', 'Funkar. Alla barn behöver inte sova – men alla behöver vila.', 'Works. Not every child needs to sleep, but they all need to rest.'),
  C('Passa på att skriva dagens dokumentation', 'Use the time to write today\'s documentation', 'laptop', {s:2, e:-1}, 'C', 'Bilder och korta texter i appen till föräldrarna. Det tar mer tid än folk tror.', 'Photos and short notes in the parents\' app. It takes longer than people think.')]},
 {tsr:'bs1'},
 {tm:'17:15', sc:'preschool', x:B('Sista barnet är hämtat. Golvet är täckt av lera och glitter.', 'The last child has been picked up. The floor is covered in mud and glitter.'), pet:B('Glitter. Det finns kvar till 2031.', 'Glitter. It\'ll still be here in 2031.'), c:[
  C('Städa med kollegorna och snacka om dagen', 'Tidy up with colleagues and talk about the day', 'people', {p:2, h:2, e:-3}, 'S', 'Ni planerar morgondagens tema: rymden. Du gör raketerna.', 'You plan tomorrow\'s theme: space. You make the rockets.'),
  C('Gå hem i tid – idag var tung', 'Go home on time: today was heavy', 'home', {e:4}, 'C', 'Rätt beslut. Barnskötare som orkar är bättre barnskötare.', 'Right call. Childcare workers with energy left are better childcare workers.')]}
]},

 /* ===== Systemvetare ===== */
 systemvet:{who:B('Systemvetare på kommunens IT-avdelning – ni bygger skolornas nya app', 'Information systems specialist at the council IT department, building the schools\' new app'), steps:[
 {tm:'08:30', sc:'office', x:B('Stand-up. Rektorerna vill kunna sjukanmäla i appen till hösten. Utvecklarna vill veta exakt hur det ska funka.', 'Stand-up. Head teachers want sick reporting in the app by autumn. The developers want to know exactly how it should work.'), pet:B('Appar. Jag föredrar bröd.', 'Apps. I prefer bread.'), c:[
  C('Rita flödet på whiteboarden', 'Draw the flow on the whiteboard', 'pen', {p:1, s:1, e:-2}, 'A', 'Alla ser samma bild. Två missförstånd avslöjas på 30 sekunder.', 'Everyone sees the same picture. Two misunderstandings surface in 30 seconds.'),
  C('Lova svar efter lunch, när du pratat med skolorna', 'Promise an answer after lunch, once you\'ve talked to the schools', 'phone', {p:2, e:-2}, 'S', 'Smart: det är skolorna som ska använda den, inte ni.', 'Smart: the schools will use it, not you.')]},
 {tsr:'sv1'},
 {tm:'10:30', sc:'class', x:B('Workshop på en gymnasieskola: du tittar på när elever använder den gamla appen. Ingen hittar sjukanmälan.', 'Workshop at an upper secondary school: you watch students use the old app. Nobody can find sick reporting.'), pet:B('Inte ens jag hittade den. Och jag är en fågel.', 'Even I couldn\'t find it. And I\'m a bird.'), c:[
  C('Be dem tänka högt medan de klickar', 'Ask them to think aloud as they click', 'eye', {p:2, e:-2}, 'I', '”Jag letar under Schema… nej… Meddelanden?” Nu vet du var knappen ska ligga.', '"I\'m looking under Timetable… no… Messages?" Now you know where the button belongs.'),
  C('Fråga vad de önskar sig', 'Ask what they wish for', 'talk', {p:2, e:-1}, 'S', 'Mörkt läge och att matsedeln laddar. Noterat. Typ.', 'Dark mode and a menu that actually loads. Noted. Sort of.'),
  C('Ta tid på hur länge det tar för var och en', 'Time how long it takes each of them', 'clock', {s:2, e:-1}, 'C', 'Snitt: 2 minuter 40 sekunder. Målet: under 20 sekunder.', 'Average: 2 minutes 40 seconds. The goal: under 20 seconds.')]},
 {tsr:'sv2'},
 {tm:'12:00', sc:'canteen', x:B('Lunch. Utvecklaren Jonna säger att sjukanmälan ”tar max två dagar”. Det har du hört förut.', 'Lunch. Jonna the developer says sick reporting will "take two days, tops". You\'ve heard that before.'), pet:B('Max två dagar. Klassiker.', 'Two days tops. Classic.'), c:[
  C('Fråga vad som kan göra att det tar längre', 'Ask what could make it take longer', 'talk', {p:2, e:-1}, 'I', 'Inloggningen. Den hänger ihop med tre andra system. Bra att veta nu.', 'The login. It hangs together with three other systems. Good to know now.'),
  C('Lita på henne – hon kan koden', 'Trust her: she knows the code', 'heart', {p:1, e:1}, 'S', 'Okej, men lägg in en buffert i planen ändå.', 'Fine, but put a buffer in the plan anyway.')]},
 {tm:'14:00', sc:'meeting', x:B('Möte med dataskyddsombudet: får appen visa frånvaro för föräldrar om eleven är över 18?', 'Meeting with the data protection officer: can the app show absences to parents if the student is over 18?'), pet:B('Dataskydd. Låter tråkigt. Är viktigt. Typ som tandtråd.', 'Data protection. Sounds boring. Is important. Like flossing.'), c:[
  C('Kolla vad som gäller innan ni bygger', 'Check the rules before you build', 'doc', {s:2, e:-2}, 'C', 'Över 18 bestämmer eleven själv. Bra att ni tog det nu och inte efter lanseringen.', 'Over 18, the student decides. Good that you caught it now and not after launch.'),
  C('Föreslå en inställning där eleven själv väljer', 'Suggest a setting where the student chooses', 'laptop', {s:1, p:1, e:-2}, 'A', 'Snyggt: reglerna följs och eleven har kontrollen.', 'Neat: the rules are followed and the student is in control.')]},
 {tsr:'sv3'},
 {tm:'16:30', sc:'office', x:B('Testmiljön kraschar precis när du ska gå hem.', 'The test environment crashes just as you\'re leaving.'), pet:B('Datorn är trött. Jag är trött. Alla är trötta.', 'The computer\'s tired. I\'m tired. Everyone\'s tired.'), c:[
  C('Skriv en tydlig felrapport och gå hem', 'Write a clear bug report and go home', 'doc', {s:2, e:1}, 'C', 'Morgondagens utvecklare tackar dig: steg 1, 2, 3 och en skärmdump.', 'Tomorrow\'s developer thanks you: steps 1, 2, 3 and a screenshot.'),
  C('Försök lösa det själv', 'Try to fix it yourself', 'laptop', {s:3, e:-6}, 'I', 'En timme senare: ett utgånget certifikat. Du känner dig som en hacker.', 'An hour later: an expired certificate. You feel like a hacker.')]}
]},

 /* ===== HR-specialist ===== */
 hr:{who:B('HR-specialist på ett industriföretag i Gamlestaden', 'HR specialist at an industrial company in Gamlestaden'), steps:[
 {tm:'08:00', sc:'office', x:B('En chef ringer: två i hans team vägrar prata med varandra. Samtidigt ska en platsannons ut idag.', 'A manager calls: two people in his team refuse to talk to each other. A job ad also has to go out today.'), pet:B('Två vuxna som inte pratar? Jag och måsen på taket. Bara så du vet.', 'Two adults not talking? Me and the gull on the roof. Just so you know.'), c:[
  C('Boka ett möte med chefen först', 'Book a meeting with the manager first', 'talk', {p:2, e:-2}, 'S', 'Han behöver stöd för att ta samtalet själv. Så funkar HR bäst.', 'He needs support to have the conversation himself. That\'s how HR works best.'),
  C('Gör klart annonsen – den har deadline', 'Finish the ad: it has a deadline', 'pen', {s:2, e:-2}, 'C', 'Ute klockan 10. Men chefen ringer igen klockan 11.', 'Out at 10. But the manager calls again at 11.')]},
 {tsr:'hr2'},
 {tm:'10:30', sc:'meeting', x:B('Intervju för ett jobb som montör. Kandidaten är nervös och svarar kort.', 'Interview for an assembler job. The candidate is nervous and gives short answers.'), pet:B('Nervös? Jag skulle också vara nervös om en mås intervjuade mig.', 'Nervous? I\'d be nervous too if a gull interviewed me.'), c:[
  C('Börja lätt: ”Berätta om något du fixat som du är stolt över”', 'Start easy: "Tell me about something you fixed that you\'re proud of"', 'talk', {p:3, e:-2}, 'S', 'Han berättar om sin moped. Plötsligt flyter samtalet.', 'He talks about his moped. Suddenly the conversation flows.'),
  C('Följ mallen: samma frågor till alla', 'Follow the template: same questions for everyone', 'list', {s:1, p:1, e:-2}, 'C', 'Rättvist och jämförbart – det är faktiskt viktigt för att undvika diskriminering.', 'Fair and comparable, which actually matters for avoiding discrimination.'),
  C('Ge honom ett praktiskt test i verkstaden', 'Give him a practical test in the workshop', 'tool', {h:2, e:-3}, 'R', 'Han är grym med händerna. Intervjuer visar inte allt.', 'He\'s brilliant with his hands. Interviews don\'t show everything.')]},
 {tsr:'hr1'},
 {tm:'12:00', sc:'canteen', x:B('Lunch. En anställd frågar dig i smyg om hennes lön är rättvis.', 'Lunch. An employee quietly asks you whether her pay is fair.'), pet:B('Lön. Jag får betalt i räkmackor.', 'Pay. I get paid in prawn sandwiches.'), c:[
  C('Boka ett eget samtal – inte här', 'Book a proper meeting, not here', 'clock', {p:2, e:-1}, 'C', 'Löner pratar man inte om över köttbullarna. Hon uppskattar att du tar det på allvar.', 'Pay isn\'t a meatball-table topic. She appreciates you taking it seriously.'),
  C('Förklara hur lönesättningen funkar, allmänt', 'Explain how pay setting works, in general', 'talk', {p:2, e:-2}, 'S', 'Hon förstår mer – och vet att hon kan ta upp det på lönesamtalet.', 'She understands more, and knows she can raise it at her pay review.')]},
 {tm:'14:00', sc:'factory', x:B('Skyddsrond i fabriken med skyddsombudet. Ett lyft på linje 3 är tungt, och folk har ont i ryggen.', 'Safety walk in the factory with the safety rep. A lift on line 3 is heavy and people have back pain.'), pet:B('Tunga lyft. Jag lyfter bara pommes.', 'Heavy lifting. I only lift chips.'), c:[
  C('Skriv upp det och kräv en lyfthjälp', 'Write it up and demand a lifting aid', 'flag', {p:1, h:1, e:-3}, 'E', 'Arbetsmiljölagen är på din sida. Lyftet beställs inom en månad.', 'Work environment law is on your side. The lift aid is ordered within a month.'),
  C('Prata med de som jobbar där', 'Talk to the people who work there', 'people', {p:3, e:-3}, 'S', 'De har redan en idé: vänd lådorna. Gratis och genialt.', 'They already have an idea: turn the boxes round. Free and genius.')]},
 {tsr:'hr3'},
 {tm:'16:30', sc:'office', x:B('En anställd har sagt upp sig. Du ska hålla avslutningssamtalet.', 'An employee has resigned. You\'re holding the exit interview.'), pet:B('Avsked. Som när jag lämnade Brunnsparken. Tungt.', 'Goodbyes. Like when I left Brunnsparken. Heavy.'), c:[
  C('Fråga ärligt vad som fick henne att sluta', 'Ask honestly what made her leave', 'talk', {p:2, e:-2}, 'I', '”Ingen frågade nånsin hur jag mådde.” Det tar du med till ledningen.', '"Nobody ever asked how I was doing." You take that to management.'),
  C('Tacka och önska lycka till', 'Thank her and wish her luck', 'heart', {p:1, e:1}, 'S', 'Fint, men ni missar chansen att lära er något.', 'Nice, but you miss the chance to learn something.')]}
]},

 /* ===== Handläggare ===== */
 handlagg:{who:B('Handläggare på Försäkringskassan i Göteborg – bostadsbidrag och föräldrapenning', 'Case officer at Försäkringskassan in Gothenburg: housing allowance and parental benefit'), steps:[
 {tm:'08:00', sc:'office', x:B('43 nya ärenden i kön. Ett är märkt: ”Brådskande – familjen riskerar att bli vräkt.”', '43 new cases in the queue. One is marked: "Urgent: the family risks eviction."'), pet:B('43. Jag kan räkna till fyra.', '43. I can count to four.'), c:[
  C('Ta det brådskande först', 'Take the urgent one first', 'flag', {s:2, e:-3}, 'E', 'Rätt. Ärenden där någon riskerar att fara illa går först.', 'Right. Cases where someone could be harmed go first.'),
  C('Ta dem i ordning – alla ska behandlas lika', 'Take them in order: everyone should be treated equally', 'list', {s:2, e:-2}, 'C', 'Rättvist i princip, men det brådskande ärendet hade behövts idag.', 'Fair in principle, but the urgent case needed handling today.')]},
 {tsr:'ha1'},
 {tm:'10:00', sc:'office', x:B('Telefontid. En pappa är arg: pengarna har inte kommit och hyran ska betalas på fredag.', 'Phone hour. A dad is angry: the money hasn\'t come and rent is due on Friday.'), pet:B('Han låter som jag när någon tar min macka.', 'He sounds like me when someone takes my sandwich.'), c:[
  C('Låt honom prata klart, kolla sen ärendet', 'Let him finish, then check the case', 'phone', {p:3, e:-3}, 'S', 'Han lugnar sig när han märker att du tar honom på allvar.', 'He calms down when he realises you\'re taking him seriously.'),
  C('Förklara direkt vad som saknas', 'Explain straight away what\'s missing', 'doc', {p:1, s:1, e:-2}, 'C', 'Hyresavtalet saknades. Han skickar det inom en timme.', 'The rental contract was missing. He sends it within the hour.'),
  C('Säg att du inte kan påverka utbetalningsdagen', 'Say you can\'t change the payment date', 'x', {p:1, e:-1}, 'C', 'Sant, men han lägger på arg. Det fanns ett vänligare sätt att säga det.', 'True, but he hangs up angry. There was a kinder way to put it.')]},
 {tsr:'ha2'},
 {tm:'12:00', sc:'canteen', x:B('Lunch. En kollega har fått ett hotfullt mejl efter ett avslag.', 'Lunch. A colleague has received a threatening email after a rejection.'), pet:B('Hot? Jag hackar på honom. Med näbben.', 'Threats? I\'ll peck him. With my beak.'), c:[
  C('Hjälp henne att anmäla det till chefen', 'Help her report it to the manager', 'flag', {p:2, e:-2}, 'E', 'Myndigheter har rutiner för det här. Ingen ska stå ensam.', 'Agencies have routines for this. Nobody should be alone with it.'),
  C('Lyssna och ta en promenad med henne', 'Listen and go for a walk with her', 'heart', {p:2, e:1}, 'S', 'Hon behöver prata. Ni anmäler efteråt, tillsammans.', 'She needs to talk. You report it afterwards, together.')]},
 {tm:'14:00', sc:'meeting', x:B('Möte med en jurist: i ett ärende säger lagen en sak, men det känns orättvist.', 'Meeting with a lawyer: in one case the law says one thing, but it feels unfair.'), pet:B('Orättvist. Som att måsar inte får komma in på Nordstan.', 'Unfair. Like gulls not being allowed into Nordstan.'), c:[
  C('Följ lagen och förklara beslutet noga', 'Follow the law and explain the decision carefully', 'doc', {s:2, e:-2}, 'C', 'Myndigheter måste följa lagen – men familjen kan överklaga, och du skriver hur.', 'Agencies must follow the law, but the family can appeal, and you explain how.'),
  C('Undersök om det finns ett undantag', 'Check whether there\'s an exception', 'eye', {s:2, e:-3}, 'I', 'Det finns! Ett särskilt skäl som ingen hade sett. Juristen nickar.', 'There is! A special circumstance nobody had spotted. The lawyer nods.')]},
 {tsr:'ha3'},
 {tm:'16:00', sc:'home', x:B('Du jobbar hemifrån sista timmen. Fem beslut ska skrivas.', 'You work from home for the last hour. Five decisions to write.'), pet:B('Hemifrån. Jag sitter på ditt tangentbord nu.', 'Working from home. I\'m sitting on your keyboard now.'), c:[
  C('Skriv alla fem, kort och tydligt', 'Write all five, short and clear', 'pen', {s:3, e:-4}, 'C', 'Klart 17:00. En familj får besked i morgon i stället för om en vecka.', 'Done at 17:00. A family gets an answer tomorrow instead of next week.'),
  C('Skriv tre ordentligt, resten i morgon', 'Write three properly, the rest tomorrow', 'clock', {s:2, e:-1}, 'C', 'Kvalitet före fart. Båda funkar – det beror på dagen.', 'Quality before speed. Both work: it depends on the day.')]}
]},

 /* ===== Sjöingenjör ===== */
 sjoing:{who:B('Andreingenjör på en färja mellan Göteborg och Kiel', 'Second engineer on a ferry between Gothenburg and Kiel'), steps:[
 {tm:'06:00', sc:'engine', x:B('Morgonrond i maskinrummet. 45 grader, hörselskydd, och ett larm blinkar för smörjolja.', 'Morning round in the engine room. 45 degrees, ear defenders, and an alarm flashing for lube oil.'), pet:B('Det är varmt här. Jag vill inte bli en grillad mås.', 'It\'s hot in here. I don\'t want to be a grilled gull.'), c:[
  C('Kolla larmet direkt', 'Check the alarm straight away', 'eye', {h:2, e:-2}, 'I', 'Det var sensorn som var smutsig, inte oljan. Du rengör den.', 'It was a dirty sensor, not the oil. You clean it.'),
  C('Gör hela ronden först, larmet sist', 'Do the whole round first, alarm last', 'list', {h:2, s:1, e:-3}, 'C', 'Systematiskt – men larm tar man oftast först. Den här gången gick det bra.', 'Systematic, but alarms usually come first. It was fine this time.')]},
 {tsr:'sj1'},
 {tm:'09:00', sc:'deck', x:B('Färjan lägger till i Kiel. Ni ska bunkra bränsle och ta ombord reservdelar.', 'The ferry docks in Kiel. You\'re taking on fuel and loading spare parts.'), pet:B('Kiel. Tyska måsar. Så ordningsamma.', 'Kiel. German gulls. So orderly.'), c:[
  C('Övervaka bunkringen noga – inget spill', 'Watch the fuelling closely: no spills', 'drop', {h:2, e:-3}, 'C', 'Ett spill i hamnen är dyrt, farligt och hamnar i tidningen. Ni har noll.', 'A spill in port is expensive, dangerous and ends up in the news. You have zero.'),
  C('Hjälp till att bära reservdelarna', 'Help carry the spare parts', 'tool', {h:3, e:-4}, 'R', 'Tunga lådor. Ryggen tackar inte, men teamet gör det.', 'Heavy boxes. Your back isn\'t grateful, but the team is.')]},
 {tm:'12:00', sc:'canteen', x:B('Mässen. Hela besättningen äter tillsammans: kockar, städare, styrmän och maskinfolk.', 'The mess. The whole crew eats together: cooks, cleaners, officers and engine crew.'), pet:B('Fiskbullar. Jag är förtjust.', 'Fish balls. I\'m delighted.'), c:[
  C('Sätt dig med folk du inte känner', 'Sit with people you don\'t know', 'people', {p:2, e:1}, 'S', 'Ni är 70 personer på samma båt i två veckor. Alla känner alla till slut.', 'You\'re 70 people on one ship for two weeks. Everyone knows everyone eventually.'),
  C('Ät snabbt och sov en timme', 'Eat fast and sleep an hour', 'sleep', {e:4}, 'C', 'Skiftjobb: man sover när man kan.', 'Shift work: you sleep when you can.')]},
 {tsr:'sj2'},
 {tm:'15:00', sc:'engine', x:B('Övning: brand i maskinrummet. Alla har sina roller.', 'Drill: fire in the engine room. Everyone has a role.'), pet:B('Brand? Jag flyger. Det är min roll.', 'Fire? I fly away. That\'s my role.'), c:[
  C('Ta din roll: stäng bränsletillförseln', 'Take your role: shut off the fuel supply', 'bolt', {h:2, p:1, e:-3}, 'R', 'Rätt ventil på 20 sekunder. Befälhavaren nickar.', 'Right valve in 20 seconds. The captain nods.'),
  C('Hjälp de nya att hitta sina platser', 'Help the new crew find their places', 'people', {p:3, e:-3}, 'S', 'Två nyanställda var helt vilse. Nu vet de.', 'Two new starters were totally lost. Now they know.')]},
 {tsr:'sj3'},
 {tm:'20:00', sc:'deck', x:B('Skiftet är slut. Solen går ner över Kattegatt.', 'Your shift is over. The sun sets over the Kattegat.'), pet:B('Kattegatt. Snart hemma.', 'The Kattegat. Nearly home.'), c:[
  C('Ring hem från däck', 'Call home from the deck', 'phone', {p:2, e:3}, 'S', 'Ni pratar en halvtimme. Tio dagar kvar, sen två veckor helt ledig.', 'You talk for half an hour. Ten days to go, then two weeks completely off.'),
  C('Plugga till nästa behörighet i hytten', 'Study for your next licence in your cabin', 'doc', {s:2, e:-2}, 'I', 'Nästa steg: förste fartygsingenjör. Mer ansvar, mer lön.', 'Next step: first engineer. More responsibility, more pay.')]}
]},

 /* ===== Elektriker ===== */
 elektriker:{who:B('Elektriker på en elfirma – idag ett nybygge i Frölunda och en kund i Majorna', 'Electrician at an electrical firm: today a new build in Frölunda and a customer in Majorna'), steps:[
 {tm:'06:45', sc:'site', x:B('Bygget i Frölunda. Snickarna vill att du drar el i väggarna innan de sätter upp gipset – idag.', 'The Frölunda site. The carpenters want you to wire the walls before they put up plasterboard. Today.'), pet:B('Idag? Ingen sa något till mig heller.', 'Today? Nobody told me either.'), c:[
  C('Kolla ritningen innan du börjar', 'Check the drawing before you start', 'doc', {s:1, h:1, e:-1}, 'C', 'Ritningen är ändrad – ett uttag har flyttats. Nu borrar du rätt från början.', 'The drawing has changed: an outlet moved. Now you drill in the right place first time.'),
  C('Börja direkt, tiden är knapp', 'Start right away, time is short', 'tool', {h:3, e:-3}, 'R', 'Du hinner mycket. Ett uttag hamnar fel och måste flyttas senare.', 'You get loads done. One outlet ends up wrong and has to move later.'),
  C('Prata med snickarna om ordningen', 'Agree the order with the carpenters', 'talk', {p:2, e:-1}, 'S', 'Ni tar ett rum i taget. Ingen står i vägen för någon.', 'You do one room at a time. Nobody gets in anybody\'s way.')]},
 {tsr:'el1'},
 {tm:'09:30', sc:'site', x:B('Lärlingen Amir frågar varför man inte får dra el själv hemma.', 'Amir the apprentice asks why you\'re not allowed to do your own wiring at home.'), pet:B('Jag drog en gång ut en sladd. Med näbben. Inte bra.', 'I once pulled out a cable. With my beak. Not good.'), c:[
  C('Förklara säkerheten och reglerna', 'Explain the safety and the rules', 'talk', {p:2, e:-1}, 'S', 'Ett fel kan orsaka brand långt senare. Därför krävs behörighet.', 'A mistake can cause a fire much later. That\'s why you need to be qualified.'),
  C('Visa hur du mäter att det är spänningslöst', 'Show how you check it\'s dead', 'tool', {h:2, p:1, e:-2}, 'R', 'Han lär sig rutinen: mät, mät igen, rör sen. Livsviktigt.', 'He learns the routine: test, test again, then touch. Life-saving.')]},
 {tm:'12:00', sc:'car', x:B('Lunch i servicebilen. Nästa jobb: en kund i Majorna där proppen går hela tiden.', 'Lunch in the van. Next job: a customer in Majorna whose fuse keeps blowing.'), pet:B('Lunch i servicebilen. Mysigt. Lite trångt.', 'Lunch in the van. Cosy. Bit cramped.'), c:[
  C('Ring kunden och fråga när det händer', 'Call the customer and ask when it happens', 'phone', {p:2, e:-1}, 'I', '”När jag kör tvättmaskinen och ugnen samtidigt.” Där har du en ledtråd.', '"When I run the washing machine and the oven at the same time." There\'s your clue.'),
  C('Kolla vad som finns i bilen', 'Check what\'s in the van', 'tool', {h:1, e:-1}, 'C', 'Bra att veta innan du åker.', 'Good to know before you go.')]},
 {tsr:'el3'},
 {tm:'13:30', sc:'home', x:B('Hos kunden i Majorna. En elcentral från 60-talet. Kunden är orolig.', 'At the customer\'s in Majorna. A fuse box from the 1960s. The customer is worried.'), pet:B('Gammal el. Som gamla måsar. Gnistrar ibland.', 'Old wiring. Like old gulls. Sparks sometimes.'), c:[
  C('Förklara lugnt vad du gör, steg för steg', 'Calmly explain what you\'re doing, step by step', 'talk', {p:3, e:-2}, 'S', 'Kunden slappnar av och bjuder på kaffe.', 'The customer relaxes and offers you coffee.'),
  C('Jobba tyst och effektivt', 'Work quietly and efficiently', 'tool', {h:3, e:-2}, 'R', 'Snabbt klart. Kunden undrar fortfarande vad du gjorde.', 'Done fast. The customer still wonders what you did.')]},
 {tsr:'el2'},
 {tm:'16:00', sc:'street', x:B('Dagen är slut. Chefen frågar om du vill bli arbetsledare på nästa stora bygge.', 'The day\'s done. Your boss asks if you\'d like to be site supervisor on the next big job.'), pet:B('Chef över andra elektriker? Låter som makt.', 'Boss of other electricians? Sounds like power.'), c:[
  C('Ja, testa!', 'Yes, give it a go!', 'flag', {p:2, e:-1}, 'E', 'Mer planering, mindre borrande. Lönen går upp.', 'More planning, less drilling. The pay goes up.'),
  C('Nej, du gillar att jobba med händerna', 'No, you like working with your hands', 'tool', {h:2, e:2}, 'R', 'Helt rimligt. Många elektriker vill vara just elektriker.', 'Totally fair. Lots of electricians want to stay electricians.'),
  C('Fråga om att starta eget i stället', 'Ask about starting your own firm instead', 'star', {s:1, e:-1}, 'E', 'Då behöver du auktorisation. Chefen ger dig tips.', 'Then you need authorisation. Your boss gives you tips.')]}
]},

 /* ===== Projektledare ===== */
 projled:{who:B('Projektledare för en ny idrottshall i Gamlestaden – började som byggingenjör', 'Project manager for a new sports hall in Gamlestaden, who started out as a civil engineer'), steps:[
 {tm:'07:30', sc:'site', x:B('Morgonmöte i byggboden. Betongen är försenad två dagar, och elektrikerna kommer i morgon.', 'Morning meeting in the site hut. The concrete is two days late and the electricians arrive tomorrow.'), pet:B('Byggbodskaffe. Smakar asfalt.', 'Site-hut coffee. Tastes like tarmac.'), c:[
  C('Ring betongleverantören direkt', 'Call the concrete supplier right away', 'phone', {p:1, s:1, e:-2}, 'E', 'Du får en dag tillbaka. Leverantören vill hålla er nöjda.', 'You win back a day. The supplier wants to keep you happy.'),
  C('Flytta elektrikerna till en annan del av bygget', 'Move the electricians to another part of the site', 'grid', {s:2, e:-2}, 'C', 'Ingen står och väntar. Smart pussel.', 'Nobody stands around waiting. Clever puzzle.'),
  C('Fråga laget vad de tycker', 'Ask the team what they think', 'people', {p:2, e:-2}, 'S', 'Snickarna har en idé: börja med taket i stället.', 'The carpenters have an idea: start on the roof instead.')]},
 {tsr:'pl1'},
 {tm:'10:00', sc:'meeting', x:B('Möte med kommunen som beställt hallen. De vill plötsligt ha solceller på taket.', 'Meeting with the council that ordered the hall. Suddenly they want solar panels on the roof.'), pet:B('Solceller. Varmt att sitta på. Jag är för.', 'Solar panels. Warm to sit on. I\'m in favour.'), c:[
  C('Säg ja – men förklara vad det kostar i tid och pengar', 'Say yes, but explain the cost in time and money', 'chart', {p:2, s:1, e:-3}, 'E', 'Beställaren beslutar med öppna ögon. Det är jobbet.', 'The client decides with eyes open. That\'s the job.'),
  C('Säg att det inte går', 'Say it can\'t be done', 'x', {p:1, e:-1}, 'C', 'Det hade nog gått. De blir irriterade och tar det med din chef.', 'It probably could. They\'re annoyed and take it to your boss.'),
  C('Be att få återkomma med ett förslag på fredag', 'Ask to come back with a proposal on Friday', 'clock', {s:2, e:-1}, 'C', 'Klokt. Du hinner räkna med elektrikern och kalkylatorn.', 'Wise. You get time to work it out with the electrician and a calculator.')]},
 {tm:'12:00', sc:'canteen', x:B('Lunch. En gammal kurskompis från byggingenjörsprogrammet ringer: hon funderar också på att bli projektledare.', 'Lunch. An old classmate from civil engineering calls: she\'s thinking of becoming a project manager too.'), pet:B('Kurskompisar. Mina flyttade alla till Liseberg.', 'Classmates. Mine all moved to Liseberg.'), c:[
  C('Säg ärligt att du ibland saknar att räkna själv', 'Admit you sometimes miss doing the calculations yourself', 'talk', {p:2, e:1}, 'S', '”Men du är bra på att få folk att jobba ihop.” Det värmer.', '"But you\'re good at getting people to work together." That\'s nice to hear.'),
  C('Tipsa om en kurs i projektledning', 'Recommend a project management course', 'doc', {s:1, e:1}, 'I', 'Hon anmäler sig samma kväll.', 'She signs up that evening.')]},
 {tsr:'pl2'},
 {tm:'14:30', sc:'site', x:B('Skyddsrond. Ett räcke på tredje våningen saknas.', 'Safety walk. A guardrail is missing on the third floor.'), pet:B('Tredje våningen utan räcke? Bra för mig. Dåligt för er.', 'Third floor with no railing? Fine for me. Bad for you.'), c:[
  C('Stoppa arbetet där tills räcket är uppe', 'Stop work there until the rail is up', 'flag', {p:1, e:-2}, 'E', 'Ingen deadline är viktigare än att alla kommer hem. Arbetsmiljön är ditt ansvar.', 'No deadline matters more than everyone getting home. Safety is your responsibility.'),
  C('Be arbetsledaren fixa det före lunch i morgon', 'Ask the supervisor to fix it before lunch tomorrow', 'list', {p:1, e:-1}, 'C', 'Fel prio – det här måste fixas direkt. Ingen skadades den här gången.', 'Wrong priority: this needs fixing now. Nobody got hurt this time.')]},
 {tsr:'pl3'},
 {tm:'17:00', sc:'office', x:B('Veckorapport till ledningen. Allt är grönt utom budgeten, som är gul.', 'Weekly report to management. Everything is green except the budget, which is amber.'), pet:B('Gult. Som en räkmacka. Inte så illa.', 'Amber. Like a prawn sandwich. Not so bad.'), c:[
  C('Var ärlig och förklara varför', 'Be honest and explain why', 'doc', {s:2, e:-2}, 'C', 'Ledningen litar mer på projektledare som säger som det är.', 'Management trusts project managers who tell it like it is.'),
  C('Skriv att allt är grönt, du fixar budgeten', 'Report all green: you\'ll fix the budget', 'x', {s:1, e:-1}, 'E', 'Riskabelt. Om en månad är gult rött – och ingen var varnad.', 'Risky. In a month amber turns red, and nobody was warned.')]}
]},

 /* ===== Inköpare ===== */
 inkop:{who:B('Inköpare på en fabrik som gör delar till lastbilar, Göteborg', 'Buyer at a factory making truck parts, Gothenburg'), steps:[
 {tm:'08:00', sc:'office', x:B('Stålpriset har stigit tolv procent på en vecka. Produktionen behöver 40 ton nästa månad.', 'The price of steel has risen twelve per cent in a week. Production needs 40 tonnes next month.'), pet:B('Stål. Inte ätbart. Ointressant.', 'Steel. Not edible. Not interested.'), c:[
  C('Ring leverantören och fråga om fast pris', 'Call the supplier and ask for a fixed price', 'phone', {p:2, e:-2}, 'E', 'De erbjuder fast pris om ni skriver på för ett år. Värt att fundera på.', 'They offer a fixed price if you sign for a year. Worth thinking about.'),
  C('Kolla tre andra leverantörer', 'Check three other suppliers', 'chart', {s:2, e:-2}, 'I', 'En är billigare men levererar långsammare. Allt har ett pris.', 'One is cheaper but slower to deliver. Everything has a price.')]},
 {tsr:'ik2'},
 {tm:'10:30', sc:'meeting', x:B('Möte med hållbarhetschefen: kunderna vill veta varifrån metallen kommer.', 'Meeting with the head of sustainability: customers want to know where the metal comes from.'), pet:B('Var min räkmacka kommer ifrån? Ett café vid Saluhallen. Spårbart.', 'Where my prawn sandwich comes from? A café by the market hall. Traceable.'), c:[
  C('Kräv ursprungsintyg av alla leverantörer', 'Require proof of origin from every supplier', 'doc', {s:2, e:-2}, 'C', 'Mer jobb för leverantörerna, men nu kan ni svara kunderna.', 'More work for suppliers, but now you can answer your customers.'),
  C('Besök den viktigaste leverantören', 'Visit the most important supplier', 'car', {p:2, h:1, e:-3}, 'I', 'Du ser fabriken med egna ögon. Inget slår det.', 'You see the factory with your own eyes. Nothing beats that.')]},
 {tm:'12:00', sc:'canteen', x:B('Lunch med en kompis som är upphandlare på regionen. Hon köper in sjukhussängar.', 'Lunch with a friend who is a procurement officer for the region. She buys hospital beds.'), pet:B('Sängar. Jag sover på en lyktstolpe.', 'Beds. I sleep on a lamppost.'), c:[
  C('Fråga hur upphandling skiljer sig från ditt jobb', 'Ask how public procurement differs from your job', 'talk', {p:2, e:1}, 'I', 'Hon följer upphandlingslagen: alla leverantörer ska behandlas lika och allt ska vara öppet. Samma jobb, andra regler.', 'She follows procurement law: all suppliers treated equally, everything in the open. Same job, different rules.'),
  C('Prata om att byta bransch någon gång', 'Talk about switching industries one day', 'star', {p:1, e:1}, 'E', 'Inköpare behövs överallt: sjukhus, handel, tech, bygg. Ditt yrke reser bra.', 'Buyers are needed everywhere: hospitals, retail, tech, construction. Your job travels well.')]},
 {tsr:'ik1'},
 {tm:'14:30', sc:'factory', x:B('Produktionschefen är arg: skruvarna från en ny leverantör passar inte.', 'The production manager is angry: the screws from a new supplier don\'t fit.'), pet:B('Fel skruv. Klassiker. Som med möbler.', 'Wrong screw. Classic. Like flat-pack furniture.'), c:[
  C('Gå ut i fabriken och titta själv', 'Go onto the factory floor and look yourself', 'eye', {h:2, p:1, e:-2}, 'I', 'Gängan är fel. Leverantören skickade fel artikel. Nu har du bevis.', 'Wrong thread. The supplier sent the wrong part. Now you have proof.'),
  C('Mejla leverantören och kräv ersättning', 'Email the supplier and demand compensation', 'mail', {s:2, e:-2}, 'E', 'Bra, men produktionen står still under tiden. Ett snabbt samtal hade varit bättre.', 'Fine, but production is standing still meanwhile. A quick call would have been better.')]},
 {tsr:'ik3'},
 {tm:'16:30', sc:'office', x:B('Ett nytt avtal ska in i systemet innan du går hem.', 'A new contract needs entering into the system before you go.'), pet:B('Systemet. Låter som en boss i ett spel.', 'The system. Sounds like a boss in a game.'), c:[
  C('Gör det nu, ordentligt', 'Do it now, properly', 'laptop', {s:2, e:-2}, 'C', 'Om fyra månader hittar alla avtalet. Tack vare dig.', 'In four months everyone can find the contract. Thanks to you.'),
  C('I morgon bitti', 'First thing tomorrow', 'sleep', {e:2}, 'C', 'Okej – men skriv en lapp, annars glömmer du.', 'Fine, but write a note or you\'ll forget.')]}
]},

 /* ===== Byggingenjör (engineer branch day) ===== */
 ingbygg:{who:B('Byggingenjör (väg och vatten) på ett tunnelbygge under centrala Göteborg', 'Civil engineer on a tunnel project under central Gothenburg'), steps:[
 {tm:'07:00', sc:'site', x:B('Morgonmöte i byggboden vid Centralen. Grundvattnet i tunneln har stigit under natten.', 'Morning meeting in the site hut by the Central Station. Groundwater in the tunnel rose overnight.'), pet:B('Vatten i en tunnel? Jag kan simma. Ni?', 'Water in a tunnel? I can swim. Can you?'), c:[
  C('Kolla mätdatan från sensorerna', 'Check the sensor data', 'chart', {s:2, e:-2}, 'I', 'Nivån stiger två centimeter i timmen. Inte akut, men den måste följas.', 'The level is rising two centimetres an hour. Not urgent, but it needs watching.'),
  C('Gå ner i tunneln och titta själv', 'Go down into the tunnel and look', 'eye', {h:2, e:-3}, 'R', 'Leran, ljudet, lukten. Du förstår mer på fem minuter än på en timme vid skärmen.', 'The clay, the noise, the smell. You understand more in five minutes than in an hour at a screen.')]},
 {tsr:'gb1'},
 {tm:'10:00', sc:'meeting', x:B('Möte med geoteknikern: leran under Göteborg är som gröt.', 'Meeting with the geotechnical engineer: the clay under Gothenburg is like porridge.'), pet:B('Gröt. Jag gillar gröt. Inte att bygga på, dock.', 'Porridge. I like porridge. Not for building on, though.'), c:[
  C('Fråga hur djupt ni måste påla', 'Ask how deep the piles need to go', 'talk', {p:2, e:-2}, 'I', 'Fyrtio meter ner till berget. Stora delar av Göteborg står på pålar.', 'Forty metres down to bedrock. Large parts of Gothenburg stand on piles.'),
  C('Räkna själv på lasten', 'Do the load calculations yourself', 'laptop', {s:3, e:-3}, 'I', 'Du och geoteknikern landar i samma svar. Skönt.', 'You and the geotech land on the same answer. Nice.')]},
 {tm:'12:00', sc:'canteen', x:B('Lunch i byggboden med svetsare, betongarbetare och en arkitekt.', 'Lunch in the site hut with welders, concrete workers and an architect.'), pet:B('Arkitekter ritar fint. Ni får det att stå.', 'Architects draw nicely. You make it stand up.'), c:[
  C('Fråga svetsaren hur det går med armeringen', 'Ask the welder how the reinforcement is going', 'people', {p:2, e:1}, 'S', 'Hon säger att en detalj på ritningen är omöjlig att svetsa. Bra att veta nu.', 'She says one detail on the drawing is impossible to weld. Good to know now.'),
  C('Ät med datorn öppen', 'Eat with your laptop open', 'laptop', {s:1, e:-1}, 'C', 'Effektivt. Men du missar vad som händer på riktigt.', 'Efficient. But you miss what\'s really happening.')]},
 {tsr:'gb2'},
 {tm:'14:00', sc:'street', x:B('En granne till bygget klagar på bullret.', 'A neighbour of the site complains about the noise.'), pet:B('Buller. Jag skriker också. Ingen klagar på mig.', 'Noise. I scream too. Nobody complains about me.'), c:[
  C('Lyssna och förklara när det blir tystare', 'Listen and explain when it\'ll be quieter', 'talk', {p:3, e:-2}, 'S', 'Hon får ett schema över de bullriga dagarna. Det hjälper faktiskt.', 'She gets a schedule of the noisy days. It actually helps.'),
  C('Hänvisa till kommunikationsavdelningen', 'Refer her to the communications team', 'mail', {s:1, e:-1}, 'C', 'Rätt kanal – men ett vänligt ord på plats gör mycket.', 'Right channel, but a kind word on the spot goes a long way.')]},
 {tsr:'gb3'},
 {tm:'17:00', sc:'office', x:B('Du ska godkänna en ritning innan den går ut till bygget.', 'You need to sign off a drawing before it goes out to the site.'), pet:B('Signera. Som en kändis.', 'Sign it. Like a celebrity.'), c:[
  C('Granska en gång till, långsamt', 'Check it once more, slowly', 'eye', {s:2, e:-3}, 'C', 'Du hittar ett mått som är fel. Någon slipper riva en vägg.', 'You find a wrong measurement. Someone won\'t have to knock down a wall.'),
  C('Lita på kollegans kontroll', 'Trust your colleague\'s check', 'check', {s:1, e:1}, 'S', 'Ofta funkar det – det är därför man har två par ögon. Men du är det andra paret.', 'It usually works: that\'s why there are two pairs of eyes. But you are the second pair.')]}
]},

 /* ===== Kemiingenjör (engineer branch day) ===== */
 ingkemi:{who:B('Kemiingenjör i läkemedelsproduktionen, Mölndal', 'Chemical engineer in pharmaceutical production, Mölndal'), steps:[
 {tm:'07:30', sc:'lab', x:B('Omklädning: skyddsrock, hårnät, skoskydd. En batch tabletter ska analyseras innan den får skickas ut.', 'Changing: lab coat, hairnet, shoe covers. A batch of tablets must be analysed before it can ship.'), pet:B('Hårnät. Jag har fjädrar. Krångligt.', 'Hairnet. I have feathers. Complicated.'), c:[
  C('Dubbelkolla vilken metod som gäller', 'Double-check which method applies', 'doc', {s:2, e:-2}, 'C', 'Metoden uppdaterades förra veckan. Bra att du kollade.', 'The method was updated last week. Good thing you checked.'),
  C('Kör igång direkt – du kan metoden', 'Start straight away: you know the method', 'laptop', {h:2, e:-2}, 'R', 'Det går bra, men en kollega påminner om den nya versionen. Ni gör om ett steg.', 'It goes fine, but a colleague mentions the new version. You redo one step.')]},
 {tsr:'gk2'},
 {tm:'10:00', sc:'lab', x:B('Ett resultat sticker ut: halten aktiv substans är lite för låg i en batch.', 'One result stands out: the active ingredient is slightly too low in a batch.'), pet:B('För lite medicin. Som när jag får för lite pommes.', 'Not enough medicine. Like when I get too few chips.'), c:[
  C('Stoppa batchen och starta en utredning', 'Stop the batch and start an investigation', 'flag', {s:2, e:-3}, 'C', 'Rätt. Inget lämnar fabriken innan ni vet varför. Patienter litar på er.', 'Right. Nothing leaves the plant until you know why. Patients trust you.'),
  C('Kör om analysen först', 'Re-run the analysis first', 'eye', {h:2, e:-2}, 'I', 'Samma resultat. Nu vet ni att det inte var ett mätfel.', 'Same result. Now you know it wasn\'t a measuring error.')]},
 {tsr:'gk3'},
 {tm:'12:30', sc:'canteen', x:B('Lunch med en forskare som jobbar med nya cancerläkemedel. Hon började som kemiingenjör.', 'Lunch with a researcher working on new cancer drugs. She started out as a chemical engineer.'), pet:B('Cancerforskning. Ni är rätt coola ändå.', 'Cancer research. You lot are pretty cool after all.'), c:[
  C('Fråga hur man går från produktion till forskning', 'Ask how to move from production to research', 'talk', {p:2, e:1}, 'I', 'En doktorsexamen, eller jobb nära forskningen. Dörrarna står öppna.', 'A PhD, or a job close to research. The doors are open.'),
  C('Berätta om dagens konstiga batch', 'Tell her about today\'s odd batch', 'chart', {p:1, s:1, e:1}, 'I', 'Hon har sett liknande: fukt i råvaran. Ett tips att kolla.', 'She\'s seen it before: moisture in the raw material. A tip worth checking.')]},
 {tm:'14:00', sc:'factory', x:B('I produktionen: en reaktor ska köras med en ny, grönare process som ger mindre avfall.', 'In production: a reactor is running a new, greener process that makes less waste.'), pet:B('Grönt. Jag är för. Måsar gillar rena hav.', 'Green. I\'m in favour. Gulls like clean seas.'), c:[
  C('Följ körningen på plats', 'Follow the run on the floor', 'eye', {h:2, e:-3}, 'R', 'Du ser skummet bildas för tidigt och justerar omrörningen. Teori möter verklighet.', 'You see foam forming too early and adjust the stirring. Theory meets reality.'),
  C('Följ datan från kontrollrummet', 'Follow the data from the control room', 'laptop', {s:2, e:-2}, 'I', 'Kurvorna ser bra ut. Avfallet minskar med 30 procent.', 'The curves look good. Waste is down 30 per cent.')]},
 {tsr:'gk1'},
 {tm:'17:00', sc:'office', x:B('Rapporten om dagens avvikelse ska skrivas. Myndigheterna kan komma att läsa den.', 'The report on today\'s deviation needs writing. The regulators may read it.'), pet:B('Myndigheter läser? Skriv snyggt.', 'Regulators read it? Write neatly.'), c:[
  C('Skriv noggrant med alla data', 'Write it carefully with all the data', 'doc', {s:3, e:-4}, 'C', 'Klart 18:30. Inom läkemedel är dokumentationen lika viktig som kemin.', 'Done at 18:30. In pharma, the paperwork matters as much as the chemistry.'),
  C('Skriv kort och komplettera i morgon', 'Write a short version and add to it tomorrow', 'clock', {s:1, e:1}, 'C', 'Okej, men allt ska in innan batchen kan släppas.', 'Fine, but it all has to be in before the batch can be released.')]}
]}
};

/* ---------- Tasters ---------- */
var LANES4 = function(a,b,c,d){ return [a,b,c,d]; };
N.tasters = {
 /* ===== Läkare ===== */
 d1:{g:'lanes',n:B('Väntrummet på akuten','The emergency waiting room'),
  conn:B('…bestämmer vilken läxa som måste göras ikväll och vilken som kan vänta till helgen.','…decide which homework has to be done tonight and which can wait for the weekend.'),
  how:B('Patienter kommer in en i taget. Tryck på en patient och sen på en färg. Rött = direkt, grönt = kan vänta.','Patients arrive one at a time. Tap a patient, then a colour. Red = now, green = can wait.'),
  every:3200,theme:'er',
  lanes:[{id:'r',c:'#ff3b30',n:B('Rött: nu','Red: now')},{id:'o',c:'#ff8a1f',n:B('Orange: snart','Orange: soon')},{id:'y',c:'#f5c400',n:B('Gult: inom en timme','Yellow: within an hour')},{id:'g',c:'#14b37d',n:B('Grönt: kan vänta','Green: can wait')}],
  items:[
   {t:B('Man, 62. Tryck över bröstet som strålar ut i vänster arm.','Man, 62. Pressure in the chest spreading to his left arm.'),a:'r',k:B('Kan vara en hjärtinfarkt. Minuter spelar roll.','Could be a heart attack. Minutes matter.')},
   {t:B('Kille, 16. Stukad fot efter fotboll.','Boy, 16. Twisted ankle at football.'),a:'g',k:B('Gör ont, men är inte farligt. Han får vänta (sorry).','Painful but not dangerous. He waits (sorry).')},
   {t:B('Barn, 3. Hög feber, väldigt slö och svår att väcka.','Child, 3. High fever, very drowsy and hard to wake.'),a:'r',k:B('Ett slött barn med feber kan vara allvarligt sjukt. Direkt.','A drowsy child with fever can be seriously ill. Now.')},
   {t:B('Kvinna, 80. Ramlade, ont i höften, kan inte gå.','Woman, 80. Fell, hip pain, can\'t walk.'),a:'o',k:B('Troligen en höftfraktur. Smärtlindring snart.','Probably a broken hip. Pain relief soon.')},
   {t:B('Kvinna, 25. Djupt skärsår i handen, blödningen har stannat.','Woman, 25. Deep cut on her hand, bleeding has stopped.'),a:'y',k:B('Behöver sys, men blödningen är under kontroll.','Needs stitches, but the bleeding is under control.')},
   {t:B('Man, 30. Svullen i ansiktet och andas snabbt efter jordnötter.','Man, 30. Swollen face and fast breathing after peanuts.'),a:'r',k:B('Allergisk chock. Adrenalin nu.','Severe allergic reaction. Adrenaline now.')}
  ],
  pro:B('Sjuksköterskor och läkare på akuten sorterar så här hela tiden, med ett system som heter triage. Livshotande först – även om någon annan kom tidigare.','Emergency nurses and doctors sort like this all day with a system called triage. Life-threatening first, even if someone else arrived earlier.')},
 d2:{g:'clues',n:B('Vad är det för fel?','What\'s wrong?'),
  conn:B('…listar ut varför wifi:t är segt: du testar en sak i taget i stället för att gissa.','…work out why the wifi is slow: you test one thing at a time instead of guessing.'),
  how:B('Amira, 17, har varit trött i två månader. Du får välja tre undersökningar. Sen gissar du.','Amira, 17, has been tired for two months. You get to pick three checks. Then you make your call.'),
  picks:3,
  clues:[
   {t:B('Fråga om sömnen','Ask about sleep'),ic:'sleep',k:B('Sover åtta timmar men vaknar trött.','Sleeps eight hours but wakes up tired.')},
   {t:B('Fråga om maten','Ask about food'),ic:'food',k:B('Äter nästan inget kött. Har bantat sen sommaren.','Eats almost no meat. Has been dieting since summer.')},
   {t:B('Ta ett blodprov (Hb)','Take a blood test (Hb)'),ic:'drop',k:B('Hb 98. Normalt är minst 117. Lågt!','Hb 98. Normal is at least 117. Low!')},
   {t:B('Lyssna på hjärtat','Listen to the heart'),ic:'heart',k:B('Lite snabb puls, annars normalt.','Slightly fast pulse, otherwise normal.')},
   {t:B('Fråga om mensen','Ask about periods'),ic:'clock',k:B('Kraftiga mensblödningar.','Heavy periods.')},
   {t:B('Kolla sköldkörteln (blodprov)','Check the thyroid (blood test)'),ic:'eye',k:B('Normalt.','Normal.')}
  ],
  dx:[{t:B('Järnbrist – blodbrist','Iron deficiency anaemia'),ok:1},{t:B('Sköldkörtelproblem','Thyroid problem')},{t:B('Sömnbrist','Not enough sleep')},{t:B('Hjärtfel','Heart problem')}],
  pro:B('Lågt Hb plus lite kött och kraftig mens pekar på järnbrist. En läkare skulle börja med järntabletter och följa upp – och fråga varför hon bantar.','Low Hb plus little meat and heavy periods points to iron deficiency. A doctor would start iron tablets, follow up, and ask why she\'s dieting.')},
 d3:{g:'stitch',n:B('Sy ihop såret','Stitch the cut'),
  conn:B('…syr fast en knapp eller fixar en trasig hoodie – små, exakta rörelser.','…sew on a button or fix a torn hoodie: small, precise movements.'),
  how:B('Tryck på punkterna i ordning. Varje par blir ett stygn. Ta det lugnt – det här handlar om precision, inte fart.','Tap the dots in order. Each pair becomes a stitch. Take it easy: this is about precision, not speed.'),
  cnt:5,
  pro:B('Läkare på akuten och vårdcentralen syr ofta enklare sår. Jämna avstånd, inte för hårt, och tvätta ordentligt först.','Doctors in emergency rooms and health centres often stitch simple cuts. Even spacing, not too tight, and clean it properly first.')},

 /* ===== Lärare ===== */
 l1:{g:'seats',n:B('Placeringen','The seating plan'),
  conn:B('…bestämmer vem som ska sitta var på ett kalas – så att ingen bråkar och ingen blir ensam.','…decide who sits where at a party, so nobody fights and nobody ends up alone.'),
  how:B('Tryck på en elev och sen på en plats. Lapparna lyser grönt när de stämmer.','Tap a student, then a seat. The notes turn green when they\'re satisfied.'),
  kids:['Ali','Bea','Cem','Dana','Elin','Filip','Gabi','Hugo'],
  rules:[
   {k:'apart',a:'Ali',b:'Bea',t:B('Ali och Bea pratar hela tiden. Inte bredvid varandra.','Ali and Bea talk non-stop. Not next to each other.')},
   {k:'front',a:'Cem',t:B('Cem ser dåligt. Längst fram.','Cem can\'t see well. Front row.')},
   {k:'pair',a:'Dana',b:'Elin',t:B('Dana är ny. Bredvid Elin, som är snäll.','Dana is new. Next to Elin, who is kind.')},
   {k:'door',a:'Filip',t:B('Filip behöver kunna gå ut ibland. Nära dörren.','Filip sometimes needs to step out. Near the door.')},
   {k:'pair',a:'Gabi',b:'Hugo',t:B('Gabi och Hugo jobbar bäst ihop.','Gabi and Hugo work best together.')}
  ],
  pro:B('Lärare gör placeringar hela tiden. Det handlar inte om att straffa – det handlar om att alla ska kunna lära sig. Och planen ändras när klassen ändras.','Teachers make seating plans all the time. It\'s not about punishment; it\'s about everyone being able to learn. And the plan changes as the class does.')},
 l2:{g:'attention',n:B('Håll klassen vaken','Keep the class awake'),
  conn:B('…förklarar ett spel för lillebror och märker att han börjar kolla på mobilen.','…explain a game to your little brother and notice he\'s drifting to his phone.'),
  how:B('Lektionen pågår i 40 sekunder. Uppmärksamheten sjunker. Tryck på en elev för att fånga hen, eller använd knapparna.','The lesson runs for 40 seconds. Attention drops. Tap a student to win them back, or use the buttons.'),
  secs:40,
  acts:[{id:'q',n:B('Ställ en fråga','Ask a question'),cd:5,boost:'low3'},{id:'pic',n:B('Visa en bild','Show a picture'),cd:9,boost:'all15'},{id:'pair',n:B('Parövning','Pair task'),cd:14,boost:'all30'}],
  pro:B('Ingen klass är fokuserad hela tiden. Bra lärare byter aktivitet ungefär var tionde minut och läser av rummet hela tiden.','No class is focused all the time. Good teachers switch activity about every ten minutes and read the room constantly.')},
 l3:{g:'support',n:B('En uppgift, fyra elever','One task, four students'),
  conn:B('…hjälper en kompis med läxan och märker att förklaringen som funkade för dig inte funkar för hen.','…help a friend with homework and notice the explanation that worked for you doesn\'t work for them.'),
  how:B('Dra eller tryck stödet till rätt elev. Kolla hur de reagerar.','Drag or tap each kind of support onto a student. Watch how they react.'),
  kids:[
   {n:'Nora',t:B('Klar på tio minuter. Uttråkad.','Done in ten minutes. Bored.'),a:'x'},
   {n:'Yusuf',t:B('Läser långsamt men tänker snabbt.','Reads slowly but thinks fast.'),a:'aud'},
   {n:'Lin',t:B('Ny i Sverige, stark i matte.','New in Sweden, strong in maths.'),a:'pic'},
   {n:'Theo',t:B('Har inte lämnat in något på veckor.','Hasn\'t handed anything in for weeks.'),a:'talk'}
  ],
  sup:[{id:'x',t:B('En svårare extrauppgift','A harder extension task'),ic:'flag'},{id:'aud',t:B('Ljudversion av texten','An audio version of the text'),ic:'phone'},{id:'pic',t:B('Nyckelord med bilder','Key words with pictures'),ic:'eye'},{id:'talk',t:B('Ett lugnt snack efter lektionen','A quiet chat after class'),ic:'talk'}],
  pro:B('Att anpassa samma uppgift för olika elever kallas differentiering. Det är en av de svåraste och viktigaste delarna av läraryrket.','Adapting one task for different students is called differentiation. It\'s one of the hardest and most important parts of teaching.')},

 /* ===== Socionom ===== */
 s1:{g:'planner',n:B('Fredag 08:00','Friday 08:00'),
  conn:B('…har tre prov samma vecka och måste välja vad du pluggar på först.','…have three tests in the same week and have to choose what to study first.'),
  how:B('Du har åtta timmar. Allt får inte plats. Tryck på det du lägger in i dagen, i den ordning du gör det.','You have eight hours. Not everything fits. Tap what goes into your day, in the order you\'d do it.'),
  hours:8,
  items:[
   {id:'child',h:2,t:B('Skolan larmar: en 12-åring har blåmärken','School alert: a 12-year-old has bruises'),u:3},
   {id:'rent',h:1,t:B('En familj har inga pengar till hyran på fredag','A family can\'t pay rent on Friday'),u:2},
   {id:'doc',h:2,t:B('Dokumentera gårdagens hembesök (lagkrav)','Write up yesterday\'s home visit (required by law)'),u:2},
   {id:'lunch',h:1,t:B('Äta lunch','Eat lunch'),u:2},
   {id:'call',h:1,t:B('En ungdom på behandlingshem vill prata','A teen at a treatment home wants to talk'),u:1},
   {id:'plan',h:2,t:B('Planeringsmöte om sommarens fältarbete','Planning meeting about summer outreach'),u:0},
   {id:'it',h:2,t:B('Utbildning i nytt datasystem','Training in a new computer system'),u:0}
  ],
  pro:B('Barnets säkerhet först, sen akuta behov som hyran. Dokumentationen är lag. Lunch är inte lyx – trötta socionomer fattar sämre beslut. Möten och utbildning kan oftast flyttas.','Child safety first, then urgent needs like rent. Documentation is the law. Lunch isn\'t a luxury: tired social workers make worse decisions. Meetings and training can usually move.')},
 s2:{g:'tram',n:B('Rätt hjälp, rätt hållplats','The right help, the right stop'),
  conn:B('…vet precis vem en kompis borde prata med när hen har det jobbigt.','…know exactly who a friend should talk to when they\'re struggling.'),
  how:B('Fem personer kliver på. Tryck på en person och sen på hållplatsen där de får rätt hjälp.','Five people get on. Tap a person, then the stop where they get the right help.'),
  stops:[{id:'eko',n:B('Ekonomiskt bistånd','Financial support')},{id:'fam',n:B('Familjebehandling','Family support')},{id:'mini',n:B('Mini-Maria (unga och droger)','Mini-Maria (youth and drugs)')},{id:'hem',n:B('Hemtjänst','Home care')},{id:'skydd',n:B('Skyddat boende','Protected housing')}],
  ppl:[
   {t:B('Kan inte betala hyran den här månaden','Can\'t pay rent this month'),a:'eko'},
   {t:B('Förälder som är helt slut med tre små barn','Parent completely overwhelmed with three small kids'),a:'fam'},
   {t:B('Tonåring som dricker varje helg','Teen drinking every weekend'),a:'mini'},
   {t:B('Äldre man som inte klarar trappor eller matlagning','Older man who can\'t manage stairs or cooking'),a:'hem'},
   {t:B('Kvinna som är rädd för sin partner','Woman afraid of her partner'),a:'skydd'}
  ],
  pro:B('En stor del av socionomens jobb är att veta vilken hjälp som finns och hur man kommer dit – och att följa med en bit på vägen.','A big part of the job is knowing what help exists and how to get there, and walking part of the way with people.')},
 s3:{g:'dialog',n:B('Samtalet','The conversation'),
  conn:B('…medlar i gruppchatten när två kompisar bråkar.','…calm things down in the group chat when two friends are fighting.'),
  how:B('En pappa är arg. Välj vad du säger. Mätaren visar hur upprörd han är.','A dad is angry. Choose what you say. The meter shows how upset he is.'),
  meter:{n:B('Temperatur','Temperature'),start:75,lo:B('Lugn','Calm'),hi:B('Exploderar','Exploding'),face:1},
  rounds:[
   {say:B('"Ni försöker ta mina barn!"','"You\'re trying to take my kids!"'),o:[
    {t:B('"Lugna ner dig."','"Calm down."'),d:15,r:B('"Säg inte åt mig att lugna mig!"','"Don\'t tell me to calm down!"')},
    {t:B('"Jag hör att du är jätteorolig för dina barn. Får jag berätta varför jag är här?"','"I can hear you\'re really worried about your kids. Can I explain why I\'m here?"'),d:-25,r:B('"...Okej. Varför är du här?"','"...Fine. Why are you here?"')},
    {t:B('"Det är inte mitt beslut, det är lagen."','"It\'s not my decision, it\'s the law."'),d:5,r:B('"Så du gömmer dig bakom regler?"','"So you hide behind rules?"')}]},
   {say:B('"Skolan har ljugit om oss. Ingen frågar mig någonting."','"The school lied about us. Nobody asks me anything."'),o:[
    {t:B('"Då frågar jag nu. Hur har ni haft det hemma den senaste tiden?"','"Then I\'m asking now. How have things been at home lately?"'),d:-20,r:B('"...Det har varit tungt. Jag förlorade jobbet i våras."','"...It\'s been hard. I lost my job in the spring."')},
    {t:B('"Skolan har anmälningsplikt."','"The school is legally required to report."'),d:5,r:B('"Så alla är emot mig."','"So everyone\'s against me."')},
    {t:B('Säg ingenting och anteckna','Say nothing and take notes'),d:10,r:B('"Vad skriver du? Vad skriver du om mig?"','"What are you writing? What are you writing about me?"')}]},
   {say:B('"Vad händer nu då?"','"So what happens now?"'),o:[
    {t:B('"Vi gör en utredning tillsammans med er. Du får vara med hela vägen."','"We do an assessment together with you. You\'re involved the whole way."'),d:-15,r:B('"Okej. Vi kan prata."','"Okay. We can talk."')},
    {t:B('"Det kan jag inte säga."','"I can\'t say."'),d:10,r:B('"Fantastiskt."','"Fantastic."')},
    {t:B('"Det beror på vad vi hittar."','"It depends on what we find."'),d:5,r:B('"Låter som ett hot."','"Sounds like a threat."')}]}
  ],
  pro:B('Att sätta ord på känslan först sänker ofta temperaturen. Socionomer tränar på det här, men det är svårt även för proffs.','Naming the feeling first often lowers the temperature. Social workers train for this, and it\'s hard even for pros.')},

 /* ===== Ingenjör ===== */
 e1:{g:'line',n:B('Flaskhalsen','The bottleneck'),
  conn:B('…gör grupparbete och hela gruppen väntar på att en person ska bli klar med sin del.','…do a group project and the whole group waits for one person to finish their part.'),
  how:B('Fabriken ska bygga 60 bilar i timmen men klarar 40. Du har tre uppgraderingar (+15 bilar/h). Tryck på en station för att uppgradera den.','The factory should build 60 cars an hour but manages 40. You have three upgrades (+15 cars/h). Tap a station to upgrade it.'),
  goal:60,tokens:3,
  st:[{n:B('Svetsning','Welding'),v:60},{n:B('Lackering','Painting'),v:40},{n:B('Montering','Assembly'),v:55},{n:B('Test','Testing'),v:70}],
  pro:B('En linje går aldrig fortare än sin långsammaste station. När du fixar en flaskhals dyker nästa upp. Produktionsingenjörer jagar flaskhalsar hela dagarna.','A line never runs faster than its slowest station. Fix one bottleneck and the next appears. Production engineers chase bottlenecks all day.')},
 e2:{g:'circuit',n:B('Koppla kameran','Wire the camera'),
  conn:B('…kopplar ihop konsol, tv och högtalare och inget funkar förrän allt sitter rätt.','…hook up a console, TV and speakers, and nothing works until everything is right.'),
  how:B('Backkameran är inte kopplad till skärmen. Tryck på bitarna för att vrida dem tills signalen går hela vägen.','The reversing camera isn\'t connected to the screen. Tap pieces to rotate them until the signal goes all the way.'),
  pro:B('Ingenjörer felsöker steg för steg från källan: var tar signalen slut? Samma tänk används för kablar, kod och vattenrör.','Engineers debug step by step from the source: where does the signal stop? The same thinking works for cables, code and water pipes.')},
 e3:{g:'bike',n:B('Designa skolcykeln','Design the school bike'),
  conn:B('…väljer mobil: kamera, batteri eller pris – du kan inte få allt.','…choose a phone: camera, battery or price. You can\'t have everything.'),
  how:B('Designa en cykel för elever. Den ska klara backarna, hålla och kosta högst 5 000 kr. Dra i reglagen och se vad testpiloterna säger.','Design a bike for students. It should handle hills, last, and cost at most 5,000 kr. Move the sliders and see what the test riders say.'),
  pro:B('Det finns inget perfekt svar, bara kompromisser du kan försvara. Det är ungefär vad ingenjörsjobbet är.','There\'s no perfect answer, only trade-offs you can defend. That\'s roughly what engineering is.')},

 /* ===== Polis ===== */
 p1:{g:'observe',n:B('Vittnet','The witness'),
  conn:B('…ska berätta exakt vad som hände på festen – och alla minns olika.','…try to tell exactly what happened at the party, and everyone remembers it differently.'),
  how:B('Du får se en bild i åtta sekunder. Kolla noga. Sen kommer frågorna.','You see a picture for eight seconds. Look closely. Then the questions come.'),
  secs:8,
  qs:[
   {q:B('Vilken färg hade jackan?','What colour was the jacket?'),o:[B('Röd','Red'),B('Blå','Blue'),B('Grön','Green')],a:0},
   {q:B('Vad bar personen på?','What was the person carrying?'),o:[B('En ryggsäck','A backpack'),B('En sportbag','A sports bag'),B('Ingenting','Nothing')],a:0},
   {q:B('Vilket nummer hade spårvagnen?','What number was the tram?'),o:[B('3','3'),B('6','6'),B('11','11')],a:1},
   {q:B('Vad var klockan?','What time was it?'),o:[B('21:40','21:40'),B('22:15','22:15'),B('20:50','20:50')],a:0},
   {q:B('Åt vilket håll sprang personen?','Which way did the person run?'),o:[B('Vänster','Left'),B('Höger','Right'),B('Rakt fram','Straight ahead')],a:0}
  ],
  pro:B('Vittnen minns ofta mindre än de tror – och säkert är inte samma sak som rätt. Därför frågar poliser flera vittnen och letar efter det som stämmer överens.','Witnesses often remember less than they think, and being sure isn\'t the same as being right. That\'s why police ask several witnesses and look for what matches.')},
 p2:{g:'lanes',n:B('Radion går varm','The radio is busy'),theme:'radio',
  conn:B('…får fem notiser samtidigt och måste välja vilken du svarar på först.','…get five notifications at once and have to choose which to answer first.'),
  how:B('Larm kommer in på radion. Tryck på ett larm och sen på hur bråttom det är.','Calls come in over the radio. Tap a call, then how urgent it is.'),
  every:3000,
  lanes:[{id:'r',c:'#2f6bff',n:B('Blåljus nu','Blue lights now')},{id:'o',c:'#00a6b8',n:B('Åk när ni kan','Go when you can')},{id:'y',c:'#8b4dff',n:B('Någon annan tar det','Someone else handles it')},{id:'g',c:'#6b7a8c',n:B('Kan vänta','Can wait')}],
  items:[
   {t:B('Bråk med kniv utanför en bar','Fight with a knife outside a bar'),a:'r',k:B('Liv i fara. Alla tillgängliga bilar.','Lives at risk. Every available car.')},
   {t:B('Granne klagar på hög musik kl 23','Neighbour complains about loud music at 23:00'),a:'g',k:B('Får vänta – om det inte visar sig vara något annat.','Can wait, unless it turns out to be something else.')},
   {t:B('Bilolycka, en person fastklämd','Car crash, one person trapped'),a:'r',k:B('Polis, ambulans och räddningstjänst åker samtidigt.','Police, ambulance and fire service all go.')},
   {t:B('Inbrottslarm i en stängd butik','Burglar alarm at a closed shop'),a:'o',k:B('Viktigt, men ingen person är i fara just nu.','Important, but nobody is in danger right now.')},
   {t:B('Någon har hittat en plånbok','Someone found a wallet'),a:'y',k:B('Kan lämnas som hittegods. Ingen bil behövs.','Can be handed in as lost property. No car needed.')},
   {t:B('Förvirrad äldre man på en hållplats, minusgrader','Confused older man at a tram stop, below freezing'),a:'o',k:B('Snart – och kanske ambulans om han är nedkyld.','Soon, and maybe an ambulance if he\'s cold.')}
  ],
  pro:B('Poliser prioriterar efter fara för liv först. Mycket av det som kommer in hanteras av någon annan än en polisbil.','Police prioritise danger to life first. Much of what comes in is handled by someone other than a patrol car.')},
 p3:{g:'timeline',n:B('Skriv rapporten','Write the report'),
  conn:B('…berättar för en kompis vad som hände på festen – i rätt ordning, utan att hoppa.','…tell a friend what happened at the party, in the right order, without jumping around.'),
  how:B('Anteckningarna är huller om buller. Tryck på dem i den ordning de hände. Leta efter tidsledtrådarna.','Your notes are all over the place. Tap them in the order things happened. Look for the time clues.'),
  ev:[
   B('21:40 – larm: en cykel stulen i Brunnsparken','21:40: call, a bike stolen in Brunnsparken'),
   B('Kvart i tio: ni pratar med cykelägaren','Quarter to ten: you talk to the bike owner'),
   B('21:52 – ett vittne pekar mot Nordstan','21:52: a witness points towards Nordstan'),
   B('Fem i tio: ni ser en röd jacka vid Drottningtorget','Five to ten: you see a red jacket at Drottningtorget'),
   B('22:05 – personen stoppas, cykeln hittas','22:05: the person is stopped, the bike is found'),
   B('Tio över tio: ni ringer ägaren','Ten past ten: you call the owner')
  ],
  pro:B('En rapport i rätt ordning, med tider, är det åklagaren bygger hela fallet på. Poliser skriver mycket – ungefär en tredjedel av tiden.','A report in the right order, with times, is what the prosecutor builds the whole case on. Police write a lot: roughly a third of their time.')},

 /* ===== Ekonom ===== */
 k1:{g:'cafe',n:B('Bullförsäljningen','The bun sale'),
  conn:B('…och kompisarna säljer något för att samla in till klassresan.','…and your friends sell something to raise money for the class trip.'),
  how:B('Klassen säljer kanelbullar på lunchen. Ingredienserna kostar 6 kr per bulle. Dra i reglagen och se vad som händer.','The class sells cinnamon buns at lunch. Ingredients cost 6 kr per bun. Move the sliders and watch what happens.'),
  pro:B('Högt pris ger mer per bulle men färre köpare. Bakar ni för mycket blir det svinn. Ekonomer letar efter balansen – och kollar alltid kostnaderna, inte bara intäkterna.','A high price earns more per bun but fewer people buy. Bake too many and you waste. Economists look for the balance, and always check costs, not just income.')},
 k2:{g:'receipts',n:B('Kvittokollen','The receipt check'),
  conn:B('…delar notan efter middagen och någon "glömt" att de tog en extra drink.','…split the bill after dinner and someone "forgot" they had an extra drink.'),
  how:B('En chef har lämnat in kvitton. Godkänn eller ifrågasätt, ett i taget.','A manager handed in receipts. Approve or question them, one at a time.'),
  rc:[
   {t:B('Tåg Göteborg–Stockholm, 2 klass','Train Gothenburg–Stockholm, 2nd class'),a:690,ok:1,k:B('Rimligt.','Reasonable.')},
   {t:B('Taxi, inget kvitto','Taxi, no receipt'),a:4900,ok:0,k:B('Alldeles för mycket för en taxi, och inget kvitto. Fråga först.','Far too much for a taxi, and no receipt. Ask first.')},
   {t:B('Hotell, 1 natt','Hotel, 1 night'),a:1450,ok:1,k:B('Normalt.','Normal.')},
   {t:B('Kundmiddag för 12 personer, ingen kund angiven','Client dinner for 12, no client named'),a:8600,ok:0,k:B('Vem var kunden? Utan namn går det inte att godkänna.','Who was the client? Without a name it can\'t be approved.')},
   {t:B('Laddare till jobbdatorn','Charger for the work laptop'),a:349,ok:1,k:B('Helt okej.','Totally fine.')},
   {t:B('Hotell, samma natt igen','Hotel, the same night again'),a:1450,ok:0,k:B('Dubbelbokat? Samma natt två gånger är värt en fråga.','Booked twice? The same night twice deserves a question.')}
  ],
  pro:B('Revisorer och ekonomer letar efter det som sticker ut: belopp som inte passar, saknade kvitton, dubbletter. Att fråga är inte att anklaga.','Auditors and economists look for what stands out: amounts that don\'t fit, missing receipts, duplicates. Asking isn\'t accusing.')},
 k3:{g:'dialog',n:B('Förhandla om tröjorna','Negotiate the hoodies'),
  conn:B('…prutar på Blocket eller kommer överens om vem som betalar vad.','…haggle on a second-hand app, or agree on who pays for what.'),
  how:B('Avgångsklassen vill ha 120 studenttröjor. Leverantören börjar på 349 kr styck. Välj dina drag.','The graduating class wants 120 hoodies. The supplier starts at 349 kr each. Choose your moves.'),
  meter:{n:B('Pris per tröja','Price per hoodie'),start:349,unit:' kr',min:200,max:400,price:1},
  rounds:[
   {say:B('"349 kr styck. Det är vårt bästa pris."','"349 kr each. That\'s our best price."'),o:[
    {t:B('"Vi har fått 290 kr från en annan leverantör."','"Another supplier offered us 290 kr."'),d:-35,r:B('"Hm. Vi kan gå ner till 315 kr."','"Hm. We can go down to 315 kr."')},
    {t:B('"Okej, vi tar det."','"Okay, we\'ll take it."'),d:0,r:B('"Toppen! Faktura kommer."','"Great! Invoice is on its way."'),end:1},
    {t:B('"Vad kostar det om vi beställer 200?"','"What if we order 200?"'),d:-25,r:B('"För 200 kan vi göra 324 kr."','"For 200 we can do 324 kr."')}]},
   {say:B('"Mer än så kan vi inte gå ner. Tyget har blivit dyrare."','"We can\'t go lower than that. Fabric got more expensive."'),o:[
    {t:B('"Kan vi skippa trycket på ryggen?"','"Can we drop the print on the back?"'),d:-30,r:B('"Utan ryggtryck blir det billigare, ja."','"Without the back print it\'s cheaper, yes."')},
    {t:B('"Vi betalar direkt i stället för om 30 dagar."','"We pay now instead of in 30 days."'),d:-15,r:B('"Det gillar vår ekonomiavdelning."','"Our finance team likes that."')},
    {t:B('"Då går vi någon annanstans."','"Then we\'ll go elsewhere."'),d:-10,r:B('"...Vänta. Vi kan mötas lite."','"...Wait. We can meet you a bit."')}]},
   {say:B('"Okej, sista budet. Har vi en deal?"','"Okay, last offer. Do we have a deal?"'),o:[
    {t:B('"Deal, om ni levererar före studenten."','"Deal, if you deliver before graduation."'),d:0,r:B('"Det fixar vi. Deal!"','"We\'ll make that work. Deal!"')},
    {t:B('"Tio kronor till så är det klart."','"Ten more kronor off and it\'s done."'),d:-10,r:B('"...Okej. Deal."','"...Fine. Deal."')}]}
  ],
  pro:B('Inköpare förhandlar med fakta: andra offerter, volym, betalningsvillkor. Bästa affären är ofta den där båda vill göra affärer igen.','Purchasers negotiate with facts: other quotes, volume, payment terms. The best deal is often one where both sides want to do business again.')},

 /* ===== Beteendevetare ===== */
 b1:{g:'survey',n:B('Fixa enkäten','Fix the survey'),
  conn:B('…formulerar en fråga i klassens gruppchatt så att alla svarar som du vill. Eller inte.','…phrase a question in the class group chat so everyone answers the way you want. Or not.'),
  how:B('Enkäten om skollunchen har tre dåliga frågor. Tryck på en fråga du tycker leder svaret – och välj en bättre.','The school lunch survey has three bad questions. Tap a question you think pushes people towards an answer, then pick a better one.'),
  qs:[
   {t:B('Hur ofta äter du skollunch?','How often do you eat school lunch?')},
   {t:B('Håller du inte med om att maten är för salt?','Don\'t you agree the food is too salty?'),bad:B('Den säger vad du ska tycka.','It tells you what to think.'),fix:[B('Hur skulle du beskriva smaken?','How would you describe the taste?'),B('Är maten inte för salt?','Isn\'t the food too salty?'),B('Hur salt är den äckliga maten?','How salty is the gross food?')],ok:0},
   {t:B('Hur mycket älskar du den nya matsalen?','How much do you love the new canteen?'),bad:B('Förutsätter att alla älskar den.','Assumes everyone loves it.'),fix:[B('Älskar du den nya matsalen mycket?','Do you love the new canteen a lot?'),B('Vad tycker du om den nya matsalen?','What do you think of the new canteen?'),B('Visst är den nya matsalen bättre?','The new canteen is better, right?')],ok:1},
   {t:B('Vad skulle få dig att äta i skolan oftare?','What would make you eat at school more often?')},
   {t:B('Äter du lunch varje dag och tycker att den är god?','Do you eat lunch every day and think it tastes good?'),bad:B('Två frågor i en. Vad svarar man om man äter varje dag men tycker den är äcklig?','Two questions in one. What do you answer if you eat every day but hate the taste?'),fix:[B('Äter du lunch och gillar du den?','Do you eat lunch and like it?'),B('Är lunchen god varje dag?','Is lunch good every day?'),B('Två frågor: "Hur ofta äter du?" och "Hur god är maten?"','Two questions: "How often do you eat?" and "How good is the food?"')],ok:2},
   {t:B('Betygsätt lunchen från 1 till 5.','Rate lunch from 1 to 5.')}
  ],
  pro:B('Hur du frågar styr vad du får för svar. Beteendevetare testar sina frågor på några personer först, just för att hitta de som leder.','How you ask shapes the answers you get. Behavioural scientists test their questions on a few people first, exactly to find the leading ones.')},
 b2:{g:'nudge',n:B('Nudge-matsalen','The nudge canteen'),
  conn:B('…ställer chipsen långt bort från soffan för att du ska orka plugga.','…put the crisps far from the sofa so you can actually study.'),
  how:B('Få fler elever att ta grönsaker – utan att förbjuda något. Placera maten i kön och testa skyltarna. Mätaren uppdateras direkt.','Get more students to take vegetables, without banning anything. Place the food along the line and try the signs. The meter updates live.'),
  base:30,
  slots:[{id:'first',n:B('Först i kön','Start of the line')},{id:'mid',n:B('Mitten','Middle')},{id:'last',n:B('Sist','End')},{id:'till',n:B('Vid kassan','By the till')}],
  food:[{id:'sal',n:B('Salladsbuffé','Salad bar'),ic:'leaf',v:{first:14,mid:6,last:0,till:3}},{id:'pasta',n:B('Pasta','Pasta'),ic:'food',v:{first:-6,mid:0,last:2,till:0}},{id:'fruit',n:B('Frukt','Fruit'),ic:'apple',v:{first:3,mid:2,last:2,till:6}},{id:'cake',n:B('Kakor','Cookies'),ic:'cookie',v:{first:-4,mid:-2,last:0,till:-5}}],
  tog:[{id:'plates',n:B('Mindre tallrikar','Smaller plates'),v:4},{id:'norm',n:B('Skylt: "De flesta här tar sallad"','Sign: "Most people here take salad"'),v:7},{id:'scare',n:B('Skylt: "Ät grönt annars blir du sjuk!"','Sign: "Eat greens or you\'ll get sick!"'),v:-2}],
  pro:B('En nudge är en liten knuff som gör det lättare att välja något – utan att tvinga. Det som står först och är lätt att nå väljs oftare. Skrämselskyltar funkar sämre än man tror.','A nudge is a small push that makes a choice easier without forcing it. What comes first and is easy to reach gets picked more. Scare signs work worse than you\'d think.')},
 b3:{g:'affinity',n:B('Lapparna från fokusgruppen','The focus-group notes'),
  conn:B('…sorterar anteckningar inför ett prov i högar som hör ihop.','…sort notes before a test into piles that belong together.'),
  how:B('Unga har skrivit lappar om varför de inte går till fritidsgården. Tryck på en lapp och sen på högen där den hör hemma.','Teens wrote notes on why they don\'t go to the youth centre. Tap a note, then the pile where it belongs.'),
  piles:[{id:'time',n:B('Öppettider','Opening hours'),c:'#ffd34d'},{id:'place',n:B('Läge och väg dit','Location and getting there'),c:'#7fe0c2'},{id:'vibe',n:B('Stämning','Vibe'),c:'#ffa3cf'},{id:'act',n:B('Aktiviteter','Activities'),c:'#9fc2ff'}],
  notes:[
   {t:B('"Stänger 19. Då har jag knappt ätit."','"Closes at 7. I\'ve barely eaten by then."'),a:'time'},
   {t:B('"Bussen dit går bara en gång i halvtimmen."','"The bus there only runs every half hour."'),a:'place'},
   {t:B('"Det är bara 13-åringar där."','"It\'s only 13-year-olds there."'),a:'vibe'},
   {t:B('"Öppet på helgerna hade varit nice."','"Open at weekends would be nice."'),a:'time'},
   {t:B('"Pingis och fifa. Det är allt."','"Ping-pong and FIFA. That\'s it."'),a:'act'},
   {t:B('"Mörkt och läskigt att gå dit på vintern."','"Dark and creepy walking there in winter."'),a:'place'},
   {t:B('"Personalen är schyst men lite cringe."','"The staff are nice but a bit cringe."'),a:'vibe'},
   {t:B('"Vill kunna göra musik eller plugga där."','"I want to make music or study there."'),a:'act'},
   {t:B('"Måste hem innan mörkret av mina föräldrar."','"My parents want me home before dark."'),a:'time'},
   {t:B('"Ingen av mina kompisar går dit."','"None of my friends go."'),a:'vibe'}
  ],
  pro:B('Att sortera citat i teman kallas affinitetsanalys. Den största högen blir ofta rubriken i rapporten – här: öppettiderna.','Sorting quotes into themes is called affinity mapping. The biggest pile often becomes the report\'s headline: here, opening hours.')},

 /* ===== Jurist ===== */
 ju1:{g:'spot', n:B('Det finstilta', 'The small print'),
 conn:B('…skummar villkoren innan du trycker ”Godkänn” – fast nu läser du på riktigt.', '…skim the terms before tapping "Accept", except now you read them for real.'),
 how:B('Ett mobilavtal. Tryck på meningarna som kan bli dyra eller orättvisa för kunden. Fyra stycken gömmer sig.', 'A phone contract. Tap the sentences that could be costly or unfair for the customer. Four are hiding.'),
 title:B('Avtal: Surfa Mer Max 5G', 'Contract: Surf More Max 5G'), paper:'contract',
 doc:[SG('Avtalet gäller från dagen du skriver under.', 'The contract applies from the day you sign.'), SG('Månadsavgiften är 199 kr.', 'The monthly fee is 199 kr.'),
  BAD('Bindningstiden är 36 månader.', 'The minimum term is 36 months.', 'Tre år! För privatpersoner får bindningstiden vara högst 24 månader.', 'Three years! For consumers, the minimum term can be at most 24 months.'),
  SG('Du får 50 GB surf per månad.', 'You get 50 GB of data a month.'),
  BAD('Operatören får höja priset när som helst utan att meddela dig.', 'The operator may raise the price at any time without telling you.', 'Prishöjningar ska meddelas i förväg – och då ska du kunna säga upp avtalet.', 'Price rises must be announced in advance, and you should be able to cancel.'),
  SG('Fakturan kommer den 25:e varje månad.', 'The invoice arrives on the 25th of each month.'),
  BAD('Säger du upp avtalet i förtid betalar du alla återstående månader plus 2 000 kr.', 'If you cancel early you pay all remaining months plus 2,000 kr.', 'En extra straffavgift ovanpå resten av bindningstiden är orimlig.', 'An extra penalty on top of the remaining term is unreasonable.'),
  SG('Kundtjänst har öppet vardagar 08–20.', 'Customer service is open weekdays 08–20.'),
  BAD('När du skriver under godkänner du att dina uppgifter säljs till samarbetspartner.', 'By signing, you agree that your data may be sold to partners.', 'Sånt kräver ett eget, frivilligt samtycke enligt GDPR – inte en rad i avtalet.', 'Under GDPR that needs separate, freely given consent, not a line in the contract.'),
  SG('Du kan byta till ett större paket när du vill.', 'You can upgrade to a bigger plan whenever you like.')],
 pro:B('Jurister läser avtal mening för mening och frågar: vad händer om något går fel? Konsumentlagar skyddar dig – men bara om någon märker problemet.', 'Lawyers read contracts sentence by sentence and ask: what happens if something goes wrong? Consumer law protects you, but only if someone spots the problem.')},
 ju2:{g:'bins', n:B('Bevisen', 'The evidence'),
 conn:B('…listar ut vem som ljuger när två kompisar berättar olika versioner av samma fest.', '…work out who is lying when two friends tell different versions of the same party.'),
 how:B('Leo säger att han fick låna mopeden. Sortera bevisen: stöder de Leo, talar de emot honom – eller spelar de ingen roll?', 'Leo says he was allowed to borrow the moped. Sort the evidence: does it support Leo, count against him, or not matter?'),
 bins:[BN('for', 'Stöder Leo', 'Supports Leo', '#14b37d'), BN('mot', 'Talar emot Leo', 'Counts against Leo', '#ef5f50'), BN('nej', 'Spelar ingen roll', 'Doesn\'t matter', '#9aa3b8')],
 items:[IT('Sms från grannen i maj: ”Ta mopeden när du vill 👍”', 'Text from the neighbour in May: "Take the moped whenever 👍"', 'for', 'Visar att han fått lov – åtminstone tidigare.', 'Shows he had permission, at least before.'),
  IT('Grannen polisanmälde direkt när mopeden var borta', 'The neighbour called the police as soon as the moped was gone', 'mot', 'Tyder på att grannen inte trodde att Leo hade lov just då.', 'Suggests the neighbour didn\'t think Leo had permission that day.'),
  IT('Leo lämnade tillbaka mopeden samma kväll, tankad', 'Leo returned the moped the same evening, with a full tank', 'for', 'Så beter sig någon som lånat – inte stulit.', 'That\'s how someone who borrowed it behaves, not someone who stole it.'),
  IT('Leo har en röd jacka', 'Leo owns a red jacket', 'nej', 'Ingen bestrider att det var Leo. Jackan visar inget nytt.', 'Nobody disputes it was Leo. The jacket adds nothing.'),
  IT('Grannen och Leos pappa har varit osams sedan i somras', 'The neighbour and Leo\'s dad have been feuding since summer', 'for', 'Kan förklara varför grannen anmälde – det gör anmälan mindre tung.', 'Could explain why the neighbour reported it, which makes the report weigh less.'),
  IT('Mopeden var låst, och Leo använde en reservnyckel från grannens garage', 'The moped was locked and Leo used a spare key from the neighbour\'s garage', 'mot', 'Varför ta en gömd nyckel om man har lov? Det talar emot honom.', 'Why take a hidden key if you have permission? That counts against him.'),
  IT('Mopeden är blå', 'The moped is blue', 'nej'),
  IT('Ett vittne såg Leo köra lugnt mot Frölunda Torg klockan 18', 'A witness saw Leo riding calmly towards Frölunda Torg at 18:00', 'nej', 'Bekräftar bara det som alla redan är överens om.', 'Only confirms what everyone already agrees on.')],
 pro:B('Domstolen bedömer varje bevis för sig: vad visar det, och hur säkert är det? Ett sms kan väga tyngre än tio vittnen som bara såg en jacka.', 'The court weighs each piece of evidence: what does it show, and how reliable is it? One text can outweigh ten witnesses who only saw a jacket.')},
 ju3:{g:'dialog', n:B('Förhöret', 'The cross-examination'),
 conn:B('…frågar ut lillebror om vem som åt sista glassen – utan att han slutar prata.', '…question your little brother about who ate the last ice cream, without him clamming up.'),
 how:B('Ett vittne säger sig ha sett Leo ta mopeden. Välj dina frågor. Mätaren visar hur stark er sida står i rättens ögon.', 'A witness claims to have seen Leo take the moped. Choose your questions. The meter shows how strong your side looks to the court.'),
 meter:{n:B('Ert läge i rätten', 'Your standing in court'), start:45, lo:B('Svagt', 'Weak'), hi:B('Starkt', 'Strong')},
 rounds:[RD('Vittnet: ”Jag såg honom ta mopeden. Klart och tydligt.”', 'Witness: "I saw him take the moped. Clear as day."', [
   OP('Hur långt ifrån stod du?', 'How far away were you?', '”Typ… femtio meter. Jag var på balkongen.”', '"Like… fifty metres. I was on the balcony."', 15),
   OP('Du ljuger, eller hur?', 'You\'re lying, aren\'t you?', '”Nej! Jag vet vad jag såg.” Domaren ser irriterad ut.', '"No! I know what I saw." The judge looks annoyed.', -15),
   OP('Vad gjorde du den kvällen?', 'What were you doing that evening?', '”Jag grillade och kollade på matchen.”', '"I was barbecuing and watching the match."', 5)]),
  RD('Vittnet: ”Han såg stressad ut när han körde iväg.”', 'Witness: "He looked stressed when he rode off."', [
   OP('Var det mörkt ute?', 'Was it dark?', '”Det skymde väl lite.”', '"It was getting a bit dark, I suppose."', 10),
   OP('Kan du se någons ansiktsuttryck på femtio meter?', 'Can you see someone\'s expression at fifty metres?', '”Eh… alltså, det kändes stressat.”', '"Er… well, it felt stressed."', 18),
   OP('Varför skulle han vara stressad?', 'Why would he be stressed?', '”Han hade ju stulit den!” Det där hjälpte inte er.', '"Because he\'d stolen it!" That didn\'t help you.', -12)]),
  RD('Vittnet: ”Grannen har sagt att ingen får låna mopeden.”', 'Witness: "The neighbour has said nobody can borrow the moped."', [
   OP('Hörde du grannen säga det själv?', 'Did you hear the neighbour say that yourself?', '”Nej… hans fru sa det till mig.”', '"No… his wife told me."', 16),
   OP('Men grannen sms:ade ju Leo att han fick låna den!', 'But the neighbour texted Leo that he could borrow it!', '”Det visste jag inte.” Rätten antecknar.', '"I didn\'t know that." The court takes note.', 10),
   OP('Inga fler frågor.', 'No further questions.', 'Du sätter dig. Lite tidigt kanske.', 'You sit down. A bit early, maybe.', 0, 1)])],
 pro:B('En bra förhörsfråga är kort och exakt, och leder rätten till slutsatsen utan att du säger den själv. Att anklaga vittnet för att ljuga funkar nästan aldrig.', 'A good cross-examination question is short and precise, and leads the court to the conclusion without you saying it. Accusing the witness of lying almost never works.')},

 /* ===== Barnskötare ===== */
 bs3:{g:'pack', n:B('Packa utflykten', 'Pack for the trip'),
 conn:B('…packar inför en heldag på Liseberg och inte vill bära på onödiga grejer.', '…pack for a day at Liseberg without lugging useless stuff around.'),
 how:B('Ni ska till skogen med åtta barn i tre timmar, och det kan börja regna. Dra det som behövs till ryggsäcken. Den rymmer 20 enheter.', 'You\'re going to the woods with eight kids for three hours, and it might rain. Drag what\'s needed into the backpack. It holds 20 units.'),
 cap:20, unit:B('enheter', 'units'), bag:B('Ryggsäcken', 'The backpack'), btn:B('Packa klart', 'Done packing'),
 items:[PK('Plåster och första hjälpen', 'Plasters and first aid', 3, 'heart', 1), PK('Frukt till alla', 'Fruit for everyone', 4, 'apple', 1), PK('Vattenflaskor', 'Water bottles', 3, 'drop', 1),
  PK('Telefon med föräldrarnas nummer', 'Phone with the parents\' numbers', 1, 'phone', 1, 'Om något händer måste du nå föräldrar direkt.', 'If anything happens you need to reach parents straight away.'),
  PK('Extra blöjor och våtservetter', 'Spare nappies and wet wipes', 3, 'list', 1), PK('Extra vantar och strumpor', 'Spare mittens and socks', 3, 'sun', 1, 'Blöta barn blir kalla barn.', 'Wet kids become cold kids.'),
  PK('Glass till alla', 'Ice cream for everyone', 4, 'cookie', -1, 'Smälter och kladdar. Spara till sommaren.', 'Melts and gets sticky. Save it for summer.'),
  PK('Bluetooth-högtalare', 'Bluetooth speaker', 2, 'game', -1, 'Skogen låter bättre än Spotify.', 'The woods sound better than Spotify.'),
  PK('Förstoringsglas', 'Magnifying glass', 1, 'eye', 0), PK('Sittunderlag', 'Sit mats', 2, 'grid', 0),
  PK('Stor filt', 'Big blanket', 5, 'home', -1, 'Sittunderlag gör samma jobb och väger mindre.', 'Sit mats do the same job and weigh less.')],
 pro:B('Barnskötare tänker säkerhet först (första hjälpen, telefon, vatten), sen värme och mat – och sist kul grejer. Packlistan sitter ofta på kylskåpet så att alla gör likadant.', 'Childcare workers think safety first (first aid, phone, water), then warmth and food, and fun stuff last. The packing list is often on the fridge so everyone does the same.')},
 bs2:{g:'dialog', n:B('Utbrottet', 'The meltdown'),
 conn:B('…lugnar en kompis som är rasande efter en förlorad match – utan att säga ”lugna ner dig”.', '…calm down a friend who\'s furious after losing a match, without saying "calm down".'),
 how:B('Elsa, 4, skriker för att hennes strumpa är ”fel”. Hela matsalen tittar. Välj vad du säger. Mätaren visar hur lugn hon är.', 'Elsa, 4, is screaming because her sock is "wrong". The whole dining room is watching. Choose what to say. The meter shows how calm she is.'),
 meter:{n:B('Elsas lugn', 'Elsa\'s calm'), start:15, lo:B('Rasande', 'Furious'), hi:B('Lugn', 'Calm')},
 rounds:[RD('Elsa: ”STRUMPAN ÄR FEEEL!” (ligger på golvet)', 'Elsa: "THE SOCK IS WROOONG!" (lying on the floor)', [
   OP('Sätt dig på hennes nivå: ”Strumpan känns fel.”', 'Get down to her level: "The sock feels wrong."', 'Hon tittar upp. Skriker lite mindre.', 'She looks up. Screams a bit less.', 25),
   OP('”Elsa, det är bara en strumpa.”', '"Elsa, it\'s just a sock."', '”DEN ÄR INTE BARA!” Värre nu.', '"IT\'S NOT JUST!" Worse now.', -10),
   OP('”Om du slutar får du glass.”', '"If you stop, you get ice cream."', 'Hon slutar. Och lär sig att skrik ger glass. Oj.', 'She stops. And learns that screaming gets ice cream. Oops.', 10)]),
  RD('Elsa: ”Den kliar och den har en söm och den är DUM.”', 'Elsa: "It\'s itchy and it has a seam and it\'s STUPID."', [
   OP('”Vill du ta av den och gå barfota en stund?”', '"Want to take it off and go barefoot for a bit?"', '”…Ja.” Hon drar av strumpan.', '"…Yes." She pulls the sock off.', 25),
   OP('”Alla andra har strumpor på sig.”', '"Everyone else is wearing socks."', '”JAG BRYR MIG INTE OM ALLA!”', '"I DON\'T CARE ABOUT EVERYONE!"', -10),
   OP('”Vi kan vända den ut och in så att sömmen inte kliar.”', '"We could turn it inside out so the seam doesn\'t itch."', 'Hon funderar. Det är ett vetenskapligt experiment nu.', 'She considers it. It\'s a science experiment now.', 20)]),
  RD('Elsa (snörvlar): ”Får jag sitta i ditt knä?”', 'Elsa (sniffling): "Can I sit on your lap?"', [
   OP('”Klart du får.”', '"Of course you can."', 'Hon kryper upp. Två minuter senare äter hon fiskpinnar som om inget hänt.', 'She climbs up. Two minutes later she\'s eating fish fingers as if nothing happened.', 30),
   OP('”Nej, du är för stor för det.”', '"No, you\'re too big for that."', 'Hon börjar gråta igen.', 'She starts crying again.', -15),
   OP('”Efter maten, okej?”', '"After lunch, okay?"', 'Hon nickar. Deal.', 'She nods. Deal.', 12)])],
 pro:B('Ett utbrott handlar sällan om strumpan. Barnskötare möter känslan först (”den känns fel”), ger val och lugn – och skäller inte. Hjärnan måste lugna sig innan den kan lyssna.', 'A meltdown is rarely about the sock. Childcare workers meet the feeling first ("it feels wrong"), offer choices and calm, and don\'t tell off. The brain has to calm down before it can listen.')},
 bs1:{g:'pickup', n:B('Hämtningen', 'Pick-up time'),
 conn:B('…håller koll på vem som ska åka med vem efter träningen – och vem som glömt sin vattenflaska.', '…keep track of who\'s getting a lift with whom after practice, and who forgot their water bottle.'),
 how:B('Klockan är 15:30 och föräldrarna kommer en i taget. Dra rätt barn till dörren. Har du ett besked att lämna, välj rätt.', 'It\'s 15:30 and parents arrive one at a time. Drag the right child to the door. If there\'s a message to pass on, choose the right one.'),
 every:6500,
 kids:[{id:'noor', n:'Noor', look:B('gula stövlar, flätor', 'yellow wellies, plaits'), c:'#f5c842'}, {id:'ahmed', n:'Ahmed', look:B('dinosaurietröja', 'dinosaur jumper'), c:'#14b37d'},
  {id:'elsa', n:'Elsa', look:B('barfota (!), rosa overall', 'barefoot (!), pink overalls'), c:'#ff4fa3'}, {id:'liam', n:'Liam', look:B('glasögon, blå mössa', 'glasses, blue hat'), c:'#2f6bff'},
  {id:'sara', n:'Sara', look:B('glasögon, röd mössa', 'glasses, red hat'), c:'#ef5f50'}, {id:'omar', n:'Omar', look:B('brandbilströja', 'fire engine jumper'), c:'#ff8a1f'}],
 parents:[
  {say:B('Hej! Jag hämtar Ahmed.', 'Hi! I\'m here for Ahmed.'), kid:'ahmed', c:'#14b37d'},
  {say:B('Hej, jag är Noors mormor. Hon har gula stövlar.', 'Hi, I\'m Noor\'s grandma. She has yellow wellies.'), kid:'noor', c:'#f5c842',
   note:B('Noor åt nästan ingen lunch – hon kan vara hungrig.', 'Noor hardly ate any lunch, so she might be hungry.'), wrong:[B('Noor har varit jättegullig idag!', 'Noor\'s been lovely today!'), B('Glöm inte att det är fotodag i morgon.', 'Don\'t forget it\'s photo day tomorrow.')]},
  {say:B('Jag ska hämta min dotter – hon har glasögon och röd mössa.', 'I\'m here for my daughter: glasses and a red hat.'), kid:'sara', c:'#ef5f50'},
  {say:B('Hej! Elsas pappa. Hur har dagen varit?', 'Hi! Elsa\'s dad. How was the day?'), kid:'elsa', c:'#ff4fa3',
   note:B('Elsa hade ett utbrott vid lunch men lugnade sig fint. Strumpan ligger i hennes fack.', 'Elsa had a meltdown at lunch but calmed down nicely. The sock is in her cubby.'), wrong:[B('Elsa har varit sjuk idag.', 'Elsa has been ill today.'), B('Inget särskilt har hänt.', 'Nothing special happened.')]},
  {say:B('Hämtar Liam, han med blå mössa.', 'Here for Liam, the one in the blue hat.'), kid:'liam', c:'#2f6bff',
   note:B('Liam slog i knät i skogen – det har ett plåster, men titta på det ikväll.', 'Liam bumped his knee in the woods. It has a plaster, but have a look tonight.'), wrong:[B('Liam har lånat hem en bok.', 'Liam has borrowed a book.'), B('Liam har varit ute hela dagen.', 'Liam was outside all day.')]},
  {say:B('Hej, Omars mamma!', 'Hi, Omar\'s mum!'), kid:'omar', c:'#ff8a1f',
   note:B('Omar var lite varm efter vilan – håll koll ikväll.', 'Omar felt a bit warm after nap time, so keep an eye on him tonight.'), wrong:[B('Omar vill bli brandman.', 'Omar wants to be a firefighter.'), B('Omar har ätit jättebra.', 'Omar has eaten really well.')]}],
 pro:B('Barnskötare lämnar bara över barn till den som står på hämtlistan, och ser till att det viktiga – mat, skador, känslor – når hem. Det låter litet, men det är det föräldrar minns.', 'Childcare workers only hand children to people on the pick-up list, and make sure the important things (food, bumps, feelings) get home. It sounds small, but it\'s what parents remember.')},

 /* ===== Systemvetare ===== */
 sv1:{g:'bins', n:B('Önskelistan', 'The wish list'),
 conn:B('…bestämmer vad som verkligen ska med i packningen när väskan redan är full.', '…decide what really goes in when your bag is already full.'),
 how:B('Elever och lärare har tio önskemål om skolans nya app. Sortera: måste med nu, senare, eller inte alls. Bara fyra får plats i första versionen.', 'Students and teachers have ten wishes for the new school app. Sort them: must have now, later, or not at all. Only four fit in the first version.'),
 bins:[BN('nu', 'Måste med nu', 'Must have now', '#14b37d', 4), BN('sen', 'Senare', 'Later', '#f5c842'), BN('nej', 'Inte alls', 'Not at all', '#9aa3b8')],
 items:[IT('Sjukanmälan med två klick', 'Sick reporting in two taps', 'nu', 'Det var ju hela poängen med projektet.', 'That was the whole point of the project.'),
  IT('Säker inloggning med skolkontot', 'Secure login with the school account', 'nu', 'Utan säker inloggning funkar inget annat.', 'Without secure login nothing else works.'),
  IT('Dagens schema', 'Today\'s timetable', 'nu'),
  IT('Frånvaron syns för föräldrar (elever under 18)', 'Absences visible to parents (students under 18)', 'nu', 'Skolornas viktigaste önskan, och det finns krav på att vårdnadshavare informeras.', 'The schools\' top wish, and guardians have to be informed.'),
  IT('Mörkt läge', 'Dark mode', 'sen', 'Uppskattat, men ingen far illa utan det.', 'Appreciated, but nobody suffers without it.'),
  IT('Matsedeln med bilder', 'The lunch menu with photos', 'sen'),
  IT('Chatt mellan elever', 'Chat between students', 'nej', 'Kräver moderering och dataskydd. Skolan har redan andra kanaler.', 'Needs moderation and data protection. The school already has other channels.'),
  IT('Betyg i realtid efter varje prov', 'Live grades after every test', 'nej', 'Betyg sätts när kursen är slut – det skulle skapa förvirring.', 'Grades are set at the end of a course; this would cause confusion.'),
  IT('Notis när en lektion är inställd', 'Notification when a lesson is cancelled', 'sen'),
  IT('Ett spel där man samlar närvaropoäng', 'A game for collecting attendance points', 'nej', 'Kul idé, men frånvaro har ibland allvarliga skäl. Risk att någon skäms.', 'Fun idea, but absence sometimes has serious reasons. Someone could be shamed.')],
 pro:B('Systemvetare prioriterar hela tiden, ofta med en metod som heter MoSCoW: must, should, could, won\'t. Första versionen ska vara liten men funka. Resten kommer i nästa släpp.', 'Information systems people prioritise constantly, often with a method called MoSCoW: must, should, could, won\'t. The first version should be small but work. The rest comes in the next release.')},
 sv2:{g:'query', n:B('Hitta rätt elever', 'Find the right students'),
 conn:B('…filtrerar Vinted på storlek, pris och märke tills bara det du vill ha är kvar.', '…filter Vinted by size, price and brand until only what you want is left.'),
 how:B('Ett testregister med tio påhittade elever. Hitta exakt de som ska få ett sms om en inställd skolbuss: årskurs 1 som åker skolbuss från Angered. Klicka på filtren.', 'A test register with ten made-up students. Find exactly the ones who should get a text about a cancelled school bus: year 1, taking the school bus from Angered. Click the filters.'),
 goal:B('Sms om inställd skolbuss: åk 1, skolbuss, Angered.', 'Text about the cancelled school bus: year 1, school bus, Angered.'), nameCol:B('Elev', 'Student'),
 fields:[{k:'ak', n:B('Årskurs', 'Year'), opts:[{v:'1', n:'1'}, {v:'2', n:'2'}, {v:'3', n:'3'}]},
  {k:'res', n:B('Färdsätt', 'Travel'), opts:[{v:'buss', n:B('Skolbuss', 'School bus')}, {v:'cykel', n:B('Cykel', 'Bike')}, {v:'sparv', n:B('Spårvagn', 'Tram')}]},
  {k:'omr', n:B('Område', 'Area'), opts:[{v:'ang', n:'Angered'}, {v:'fro', n:'Frölunda'}, {v:'cen', n:B('Centrum', 'City centre')}]}],
 rows:[{n:'Alva', f:{ak:'1', res:'buss', omr:'ang'}}, {n:'Bilal', f:{ak:'1', res:'buss', omr:'ang'}}, {n:'Cleo', f:{ak:'2', res:'buss', omr:'ang'}}, {n:'Dani', f:{ak:'1', res:'cykel', omr:'ang'}},
  {n:'Emir', f:{ak:'1', res:'buss', omr:'fro'}}, {n:'Frida', f:{ak:'3', res:'sparv', omr:'cen'}}, {n:'Gustav', f:{ak:'1', res:'buss', omr:'ang'}}, {n:'Hiba', f:{ak:'2', res:'cykel', omr:'fro'}},
  {n:'Isak', f:{ak:'1', res:'sparv', omr:'ang'}}, {n:'Juni', f:{ak:'3', res:'buss', omr:'ang'}}],
 ans:['Alva', 'Bilal', 'Gustav'],
 pro:B('Det här är en databasfråga – precis vad systemvetare gör för att få rätt information till rätt person. Ett filter för lite och Juni i trean får ett sms hon inte behöver. Ett för mycket, och någon står ensam vid hållplatsen.', 'This is a database query: exactly what information systems people do to get the right information to the right person. One filter too few and Juni in year 3 gets a text she doesn\'t need. One too many, and someone is left alone at the bus stop.')},
 sv3:{g:'wire', n:B('Koppla ihop systemen', 'Connect the systems'),
 conn:B('…kopplar ihop mobilen med högtalaren, klockan och bilen – och undrar varför inget pratar med något.', '…pair your phone with the speaker, the watch and the car, and wonder why nothing talks to anything.'),
 how:B('Appen måste hämta data från skolans andra system. Dra en linje från varje funktion till systemet som har informationen. Ett system behövs inte alls.', 'The app has to fetch data from the school\'s other systems. Drag a line from each feature to the system that holds the information. One system isn\'t needed at all.'),
 left:[{id:'sjuk', n:B('Sjukanmälan', 'Sick reporting'), c:'#ef5f50'}, {id:'schema', n:B('Dagens schema', 'Today\'s timetable'), c:'#2f6bff'}, {id:'mat', n:B('Matsedel', 'Lunch menu'), c:'#14b37d'}, {id:'login', n:B('Inloggning', 'Login'), c:'#8b4dff'}],
 right:[{id:'adm', n:B('Elevregistret (vem går var)', 'Student register (who is where)')}, {id:'skema', n:B('Schemasystemet', 'Timetable system')}, {id:'eko', n:B('Ekonomisystemet', 'Finance system')}, {id:'kok', n:B('Köket (matsedelsfil)', 'Kitchen (menu file)')}, {id:'id', n:B('Skolans kontotjänst', 'School account service')}],
 ans:{sjuk:'adm', schema:'skema', mat:'kok', login:'id'}, mid:B('⇄', '⇄'), btn:B('Testa kopplingarna', 'Test the connections'),
 k:{sjuk:B('Frånvaro sparas mot rätt elev i elevregistret.', 'Absence is saved against the right student in the register.'), schema:B('Schemat finns redan – appen ska bara visa det.', 'The timetable already exists; the app just shows it.'), mat:B('Köket publicerar en fil varje vecka.', 'The kitchen publishes a file each week.'), login:B('En säker kontotjänst, så ingen behöver ett nytt lösenord.', 'A secure account service, so nobody needs a new password.')},
 pro:B('En karta över vilka system som pratar med vilka är ett av systemvetarens viktigaste verktyg. Ekonomisystemet behövdes inte – och varje koppling man låter bli minskar risken för läckor.', 'A map of which systems talk to which is one of the most important tools in this job. The finance system wasn\'t needed, and every connection you skip lowers the risk of leaks.')},

 /* ===== HR-specialist ===== */
 hr2:{g:'spot', n:B('Den skeva annonsen', 'The biased job ad'),
 conn:B('…märker när en gruppchatt råkar stänga ute någon – fast ingen menade något.', '…notice when a group chat accidentally leaves someone out, even though nobody meant to.'),
 how:B('En chef har skrivit en platsannons. Hitta formuleringarna som kan diskriminera eller skrämma bort bra sökande.', 'A manager wrote a job ad. Find the phrases that could discriminate or scare off good applicants.'),
 title:B('Vi söker: lagerarbetare till Gamlestaden', 'We\'re hiring: warehouse worker in Gamlestaden'), paper:'ad',
 doc:[SG('Vi är ett växande företag med 300 anställda.', 'We\'re a growing company with 300 staff.'),
  BAD('Du är ung och hungrig,', 'You\'re young and hungry,', 'Ålder får inte vara ett krav. Det är åldersdiskriminering.', 'Age can\'t be a requirement. That\'s age discrimination.'),
  SG('har truckkort eller vill ta det hos oss,', 'have a forklift licence or want to get one with us,'),
  BAD('och har svenska som modersmål.', 'and are a native Swedish speaker.', 'Man får kräva de språkkunskaper jobbet behöver – inte vilket språk man pratade som barn.', 'You can require the language skills the job needs, not which language someone spoke as a child.'),
  SG('Arbetstiderna är 07–16 måndag till fredag.', 'Hours are 07–16 Monday to Friday.'),
  BAD('Vi söker en lagerkille som tål ett hårt klimat.', 'We\'re looking for a warehouse guy who can handle a tough atmosphere.', '”Kille” stänger ute alla andra. Och ”hårt klimat” låter som ett arbetsmiljöproblem.', '"Guy" shuts everyone else out. And "tough atmosphere" sounds like a workplace problem.'),
  SG('Lön enligt kollektivavtal.', 'Pay according to the collective agreement.'),
  BAD('Skicka cv med foto, ålder och civilstånd.', 'Send your CV with a photo, age and marital status.', 'Det behövs inte för att bedöma om någon kan jobbet – och öppnar för diskriminering.', 'None of that is needed to judge whether someone can do the job, and it opens the door to discrimination.'),
  SG('Välkommen med din ansökan senast 15 maj!', 'Apply by 15 May!')],
 pro:B('Diskrimineringslagen skyddar sökande på sju grunder, bland annat kön, ålder och etnisk tillhörighet. HR läser annonser för att hitta det chefen inte tänkte på – och för att fler bra människor ska söka.', 'Swedish discrimination law protects applicants on seven grounds, including sex, age and ethnicity. HR reads ads to catch what the manager didn\'t think of, so that more good people apply.')},
 hr1:{g:'bins', n:B('Rätt person, rätt plats', 'Right person, right place'),
 conn:B('…väljer lag i idrotten så att alla får spela där de är bäst.', '…pick teams in PE so everyone plays where they\'re best.'),
 how:B('Fyra sökande, fyra jobb. Dra varje person till det jobb där hen passar bäst.', 'Four applicants, four jobs. Drag each person to the job they fit best.'),
 bins:[BN('tr', 'Truckförare', 'Forklift driver', '#ff8a1f', 1, 'Noggrann, i rörelse', 'Careful, always moving'), BN('kv', 'Kvalitetskontrollant', 'Quality inspector', '#2f6bff', 1, 'Ser detaljer, gillar att mäta', 'Spots details, likes measuring'),
  BN('ku', 'Kundtjänst', 'Customer service', '#14b37d', 1, 'Lugn i telefon, gärna flera språk', 'Calm on the phone, ideally several languages'), BN('pl', 'Produktionsplanerare', 'Production planner', '#8b4dff', 1, 'Excel, logik, planering', 'Spreadsheets, logic, planning')],
 items:[IT('Mira: körde truck på sommarjobbet, vill inte sitta still', 'Mira: drove a forklift at her summer job, can\'t sit still', 'tr'),
  IT('Samir: pratar svenska, arabiska och engelska, gillar att hjälpa folk', 'Samir: speaks Swedish, Arabic and English, loves helping people', 'ku'),
  IT('Lina: bygger egna scheman i Excel för sitt fotbollslag', 'Lina: builds her own spreadsheets for her football team\'s schedule', 'pl'),
  IT('Theo: hittar alltid felet i lillebrors legobygge', 'Theo: always finds the mistake in his little brother\'s Lego build', 'kv')],
 pro:B('Bra rekrytering börjar med vad jobbet faktiskt kräver – inte med magkänsla. HR jämför kraven med vad personen visat att den kan, ofta i sådant som inte står i cv:t.', 'Good recruiting starts with what the job really needs, not gut feeling. HR compares the requirements with what a person has shown they can do, often in things that aren\'t on the CV.')},
 hr3:{g:'dialog', n:B('Det svåra samtalet', 'The difficult conversation'),
 conn:B('…säger till en kompis att det inte är okej att alltid komma sent – utan att ni blir osams.', '…tell a friend it\'s not okay to always be late, without falling out.'),
 how:B('Ali har kommit för sent sju gånger den här månaden. Du är med på samtalet. Välj vad du säger. Mätaren visar förtroendet.', 'Ali has been late seven times this month. You\'re in the meeting. Choose what to say. The meter shows trust.'),
 meter:{n:B('Förtroende', 'Trust'), start:50, lo:B('Stängd', 'Closed'), hi:B('Öppen', 'Open')},
 rounds:[RD('Ali: ”Är jag i trubbel nu, eller?”', 'Ali: "Am I in trouble, then?"', [
   OP('”Vi har märkt att du kommit sent flera gånger. Hur har du det?”', '"We\'ve noticed you\'ve been late several times. How are things?"', '”…Det har varit stökigt hemma.”', '"…Things have been messy at home."', 20),
   OP('”Ja. Sju gånger. Det håller inte.”', '"Yes. Seven times. That won\'t do."', 'Han korsar armarna. ”Okej.”', 'He folds his arms. "Okay."', -15),
   OP('”Nej då, vi ville bara snacka lite.”', '"Oh no, we just wanted a chat."', 'Han ser förvirrad ut. Ni är otydliga.', 'He looks confused. You\'re being unclear.', -5)]),
  RD('Ali: ”Mamma är sjuk, och jag lämnar lillasyster på förskolan innan jobbet.”', 'Ali: "Mum is ill, and I drop my little sister at preschool before work."', [
   OP('”Tack för att du berättar. Skulle det hjälpa att börja 08 i stället för 07?”', '"Thanks for telling us. Would starting at 08 instead of 07 help?"', '”Seriöst? Det skulle lösa allt.”', '"Seriously? That would fix everything."', 25),
   OP('”Tråkigt, men reglerna gäller alla.”', '"Sorry to hear it, but the rules apply to everyone."', '”Mm.” Han tittar ner.', '"Mm." He looks down.', -10),
   OP('”Du borde ha sagt till tidigare.”', '"You should have said something earlier."', '”Jag visste inte att man fick.”', '"I didn\'t know I could."', -5)]),
  RD('Ali: ”Vad händer nu?”', 'Ali: "So what happens now?"', [
   OP('”Vi skriver ner det vi kommit överens om och ses igen om en månad.”', '"We\'ll write down what we\'ve agreed and meet again in a month."', '”Okej. Bra. Tack.”', '"Okay. Good. Thanks."', 15),
   OP('”Inget, glöm det.”', '"Nothing, forget it."', 'Ingen vet vad som gäller. Om en månad sitter ni här igen.', 'Nobody knows what was agreed. In a month you\'re back here.', -10),
   OP('”Kommer du sent igen blir det en varning.”', '"If you\'re late again, you\'ll get a warning."', '”…Okej.” Tydligt, men kallt.', '"…Okay." Clear, but cold.', 0)])],
 pro:B('Ett bra svårt samtal är tydligt om problemet och nyfiket på orsaken. HR hjälper chefen att hitta en lösning – och att skriva ner den, så att alla vet vad som gäller.', 'A good difficult conversation is clear about the problem and curious about the cause. HR helps the manager find a solution and write it down, so everyone knows what was agreed.')},

 /* ===== Handläggare ===== */
 ha1:{g:'stamp', n:B('Bostadsbidraget', 'Housing allowance'),
 conn:B('…kollar att alla uppfyller reglerna för att få vara med i laget innan matchen.', '…check everyone meets the rules to play before the match.'),
 how:B('Läs reglerna till vänster. Bevilja, avslå eller begär komplettering – en ansökan i taget. (Reglerna är påhittade och förenklade.)', 'Read the rules on the left. Approve, reject or ask for more information, one application at a time. (The rules are made up and simplified.)'),
 rules:[B('Den som söker måste bo i lägenheten.', 'The applicant must live in the flat.'), B('Hyresavtalet måste vara bifogat.', 'The rental contract must be attached.'), B('Hushållets inkomst får vara högst 25 000 kr i månaden.', 'Household income can be at most 25,000 kr a month.'), B('Barnfamiljer och unga under 29 kan få bidrag.', 'Families with children and people under 29 can apply.')],
 btns:[{id:'yes', n:B('Bevilja', 'Approve'), c:'#14b37d'}, {id:'more', n:B('Komplettera', 'Ask for more'), c:'#f5a300'}, {id:'no', n:B('Avslå', 'Reject'), c:'#ef5f50'}],
 cases:[{t:B('Amira, 24, studerar', 'Amira, 24, student'), lines:[B('Bor själv i Angered', 'Lives alone in Angered'), B('Hyresavtal: bifogat', 'Rental contract: attached'), B('Inkomst: 9 000 kr/mån', 'Income: 9,000 kr/month')], a:'yes', k:B('Under 29, bor där, låg inkomst och avtalet finns.', 'Under 29, lives there, low income and the contract is there.')},
  {t:B('Familjen Holm, två barn', 'The Holm family, two children'), lines:[B('Bor i Frölunda', 'Live in Frölunda'), B('Hyresavtal: saknas', 'Rental contract: missing'), B('Inkomst: 21 000 kr/mån', 'Income: 21,000 kr/month')], a:'more', k:B('Allt ser rätt ut – men avtalet saknas. Be om det i stället för att avslå.', 'Everything looks right, but the contract is missing. Ask for it instead of rejecting.')},
  {t:B('Peter, 45, inga barn', 'Peter, 45, no children'), lines:[B('Bor i Majorna', 'Lives in Majorna'), B('Hyresavtal: bifogat', 'Rental contract: attached'), B('Inkomst: 18 000 kr/mån', 'Income: 18,000 kr/month')], a:'no', k:B('Varken barnfamilj eller under 29 – då uppfyller han inte grundvillkoret.', 'Neither a family with children nor under 29, so he doesn\'t meet the basic condition.')},
  {t:B('Sofia, 27, och dottern Ella', 'Sofia, 27, and her daughter Ella'), lines:[B('Bor i Gamlestaden', 'Live in Gamlestaden'), B('Hyresavtal: bifogat', 'Rental contract: attached'), B('Inkomst: 31 000 kr/mån', 'Income: 31,000 kr/month')], a:'no', k:B('Inkomsten är över gränsen i de här reglerna.', 'The income is above the limit in these rules.')},
  {t:B('Yusuf, 22', 'Yusuf, 22'), lines:[B('Söker för lägenheten där hans bror bor', 'Applying for the flat where his brother lives'), B('Hyresavtal: bifogat (broderns namn)', 'Rental contract: attached (his brother\'s name)'), B('Inkomst: 12 000 kr/mån', 'Income: 12,000 kr/month')], a:'no', k:B('Han bor inte själv i lägenheten – då kan han inte få bidrag för den.', 'He doesn\'t live in the flat himself, so he can\'t get support for it.')}],
 pro:B('Handläggare fattar beslut efter lagen, med samma regler för alla. ”Komplettera” är ofta rätt svar: hellre be om ett papper än avslå någon som har rätt till stöd.', 'Case officers decide by the law, with the same rules for everyone. "Ask for more" is often the right answer: better to request a document than reject someone who is entitled to support.')},
 ha2:{g:'survey', n:B('Klarspråk', 'Plain language'),
 conn:B('…förklarar för mormor hur man swishar – utan ett enda krångligt ord.', '…explain to your grandma how to use a payment app, without a single complicated word.'),
 how:B('Ett beslut är skrivet på myndighetsspråk. Tryck på de krångliga meningarna och välj en tydligare version. En mening är redan okej.', 'A decision is written in bureaucratese. Tap the confusing sentences and pick a clearer version. One sentence is already fine.'),
 meterN:B('Begriplighet', 'Clarity'), okT:B('Den här är faktiskt tydlig – den kan stå kvar.', 'This one is actually clear: it can stay.'), badT:B('Fortfarande krångligt. Testa en annan.', 'Still confusing. Try another.'),
 qs:[{t:B('Försäkringskassan har fattat beslut i ditt ärende.', 'Försäkringskassan has made a decision on your case.')},
  {t:B('Med anledning av att erforderliga handlingar ej inkommit inom föreskriven tid avslås ansökan.', 'Owing to the fact that requisite documentation was not received within the prescribed period, the application is hereby denied.'), bad:B('Långt, passivt och fullt av krångelord.', 'Long, passive and full of jargon.'),
   fix:[B('Ansökan avslås då erforderliga handlingar ej inkommit.', 'The application is denied as requisite documents were not received.'), B('Du får inget bostadsbidrag, eftersom vi inte fick ditt hyresavtal i tid.', 'You won\'t get housing allowance, because we didn\'t get your rental contract in time.'), B('Ansökan har avslagits.', 'The application has been denied.')], ok:1},
  {t:B('Beslutet kan överklagas skriftligen inom två månader från den dag då beslutet delgavs den enskilde.', 'The decision may be appealed in writing within two months of the date on which the decision was served upon the individual.'), bad:B('”Den enskilde” är du – skriv det.', '"The individual" is you, so say so.'),
   fix:[B('Den enskilde kan överklaga beslutet.', 'The individual may appeal the decision.'), B('Om du inte håller med kan du överklaga. Skriv till oss inom två månader från att du fick beslutet.', 'If you disagree, you can appeal. Write to us within two months of getting this decision.'), B('Överklagande kan ske.', 'Appeal may occur.')], ok:1},
  {t:B('Retroaktiv utbetalning sker ej.', 'Retroactive disbursement shall not occur.'), bad:B('Säger vad som inte händer, men inte vad det betyder för dig.', 'Says what won\'t happen, but not what it means for you.'),
   fix:[B('Vi betalar inte ut pengar för tiden innan du skickade in ansökan.', 'We don\'t pay for the time before you sent in your application.'), B('Retroaktivitet föreligger ej.', 'Retroactivity is not applicable.'), B('Ingen utbetalning bakåt i tiden sker.', 'No backdated payment takes place.')], ok:0}],
 pro:B('Enligt språklagen ska språket i offentlig verksamhet vara vårdat, enkelt och begripligt. Handläggare skriver beslut som alla ska förstå – även den som är stressad, har svenska som andraspråk eller är 19 och aldrig fått ett beslut förut.', 'Swedish law says public bodies must use language that is careful, simple and understandable. Case officers write decisions everyone should understand, including someone who is stressed, has Swedish as a second language, or is 19 and has never had one before.')},
 ha3:{g:'query', n:B('Vilka ska få brev?', 'Who gets a letter?'),
 conn:B('…letar i gruppchatten efter exakt de som sa att de kommer på festen.', '…search the group chat for exactly the people who said they\'re coming to the party.'),
 how:B('En regel har ändrats: barnfamiljer i Göteborg som fått avslag på grund av inkomsten ska få sina ärenden prövade igen. Filtrera tills exakt rätt hushåll är kvar.', 'A rule has changed: families with children in Gothenburg who were rejected because of income should have their cases reviewed. Filter until exactly the right households are left.'),
 goal:B('Barnfamiljer i Göteborg med avslag på grund av inkomst.', 'Families with children in Gothenburg rejected because of income.'), nameCol:B('Hushåll', 'Household'),
 fields:[{k:'barn', n:B('Barn', 'Children'), opts:[{v:'ja', n:B('Ja', 'Yes')}, {v:'nej', n:B('Nej', 'No')}]},
  {k:'kom', n:B('Kommun', 'Municipality'), opts:[{v:'gbg', n:'Göteborg'}, {v:'mol', n:'Mölndal'}]},
  {k:'skal', n:B('Beslut', 'Decision'), opts:[{v:'ink', n:B('Avslag: inkomst', 'Rejected: income')}, {v:'dok', n:B('Avslag: papper saknades', 'Rejected: missing papers')}, {v:'bor', n:B('Avslag: bor inte där', 'Rejected: doesn\'t live there')}, {v:'ok', n:B('Beviljat', 'Approved')}]}],
 rows:[{n:'Holm', f:{barn:'ja', kom:'gbg', skal:'dok'}}, {n:'Ali', f:{barn:'ja', kom:'gbg', skal:'ink'}}, {n:'Berg', f:{barn:'nej', kom:'gbg', skal:'ink'}}, {n:'Svensson', f:{barn:'ja', kom:'mol', skal:'ink'}},
  {n:'Nguyen', f:{barn:'ja', kom:'gbg', skal:'ink'}}, {n:'Karlsson', f:{barn:'nej', kom:'mol', skal:'ok'}}, {n:'Ahmadi', f:{barn:'ja', kom:'gbg', skal:'ok'}}, {n:'Lind', f:{barn:'ja', kom:'gbg', skal:'bor'}},
  {n:'Osman', f:{barn:'ja', kom:'gbg', skal:'ink'}}, {n:'Ek', f:{barn:'nej', kom:'gbg', skal:'dok'}}],
 ans:['Ali', 'Nguyen', 'Osman'],
 pro:B('Fel urval betyder att någon som har rätt till pengar aldrig får ett brev. Därför dubbelkollar handläggare alltid listan – ofta tillsammans med någon från IT.', 'The wrong list means someone entitled to money never gets a letter. That\'s why case officers always double-check, often together with someone from IT.')},

 /* ===== Sjöingenjör ===== */
 sj1:{g:'gauges', n:B('Maskinrummet', 'The engine room'),
 conn:B('…steker pannkakor på tre plattor samtidigt och ser till att ingen bränns.', '…fry pancakes on three hobs at once without burning any.'),
 how:B('Håll huvudmotorn i grönt i 40 sekunder. Kylvatten, oljetryck och varvtal driver iväg – tryck på knapparna för att justera.', 'Keep the main engine in the green for 40 seconds. Cooling water, oil pressure and revs drift off: tap the buttons to adjust.'),
 secs:40, theme:'ship',
 gg:[{n:B('Kylvatten', 'Cooling water'), unit:'°C', min:40, max:110, lo:70, hi:85, start:78, drift:2.2, step:4, up:B('Mindre kylning', 'Less cooling'), dn:B('Mer kylning', 'More cooling')},
  {n:B('Oljetryck', 'Oil pressure'), unit:'bar', min:0, max:8, lo:3.5, hi:5.5, start:4.5, drift:.25, step:.4, d:1, up:B('Öka', 'Raise'), dn:B('Minska', 'Lower')},
  {n:B('Varvtal', 'Revs'), unit:'rpm', min:300, max:700, lo:480, hi:560, start:520, drift:14, step:20, up:B('Gasa', 'Throttle up'), dn:B('Sakta', 'Ease off')}],
 events:[{at:15, gi:0, kick:2.5, msg:B('Sjögången ökar – motorn jobbar hårdare!', 'The sea is getting rougher: the engine is working harder!')}, {at:28, gi:1, kick:-.5, msg:B('Ett filter sätts igen – oljetrycket sjunker!', 'A filter is clogging: oil pressure is dropping!')}],
 pro:B('Sjöingenjörer övervakar hundratals värden, oftast på skärmar i kontrollrummet. Skickligheten är att se trender innan de blir larm – och veta vilket värde som är farligast just nu.', 'Marine engineers monitor hundreds of values, usually on screens in the control room. The skill is spotting trends before they become alarms, and knowing which value is most dangerous right now.')},
 sj2:{g:'clues', n:B('Varför skakar det?', 'Why is it shaking?'), dxPro:B('De flesta sjöingenjörer skulle landa i:', 'Most marine engineers would land on:'),
 conn:B('…listar ut varför cykeln låter konstigt: du testar en sak i taget i stället för att gissa.', '…work out why your bike sounds weird: you test one thing at a time instead of guessing.'),
 how:B('Färjan vibrerar konstigt i aktern sedan i morse. Du får göra tre undersökningar. Sen bestämmer du vad det är.', 'The ferry has been vibrating oddly at the stern since this morning. You get three checks. Then you decide what it is.'),
 picks:3,
 clues:[{t:B('Lyssna vid propelleraxeln', 'Listen at the propeller shaft'), ic:'eye', k:B('Ett rytmiskt dunk som följer varvtalet.', 'A rhythmic thud that follows the revs.')},
  {t:B('Kolla vibrationsdatan', 'Check the vibration data'), ic:'chart', k:B('Vibrationen ökar med varvtalet, starkast i aktern.', 'Vibration rises with revs, strongest at the stern.')},
  {t:B('Fråga dykaren som inspekterade i Kiel', 'Ask the diver who inspected in Kiel'), ic:'talk', k:B('Han såg ett fiskenät runt propellern men hann inte ta bort det.', 'He saw a fishing net round the propeller but didn\'t have time to remove it.')},
  {t:B('Kolla motorns temperaturer', 'Check engine temperatures'), ic:'sun', k:B('Normala.', 'Normal.')},
  {t:B('Kolla oljeproverna', 'Check the oil samples'), ic:'drop', k:B('Rena, inga metallspån.', 'Clean, no metal shavings.')},
  {t:B('Kolla lasten på bildäck', 'Check the load on the car deck'), ic:'car', k:B('Jämnt fördelad.', 'Evenly spread.')}],
 dx:[{t:B('Ett nät i propellern', 'A net in the propeller'), ok:1}, {t:B('Ett trasigt lager i motorn', 'A broken bearing in the engine')}, {t:B('Fel lastad färja', 'Badly loaded ferry')}, {t:B('Överhettad motor', 'Overheated engine')}],
 pro:B('Nät och rep i propellern är vanligare än man tror. En sjöingenjör kombinerar data, sinnen och folk – dykaren hade svaret, någon behövde bara fråga.', 'Nets and ropes in the propeller are more common than you\'d think. A marine engineer combines data, senses and people: the diver had the answer, someone just had to ask.')},
 sj3:{g:'timeline', n:B('Starta huvudmotorn', 'Start the main engine'),
 conn:B('…följer ett recept där ordningen spelar roll – ägg före mjöl, annars klumpar det sig.', '…follow a recipe where order matters: eggs before flour, or it goes lumpy.'),
 how:B('Motorn ska startas efter ett varvsbesök. Lägg stegen i rätt ordning – tryck eller dra.', 'The engine is starting up after a shipyard visit. Put the steps in the right order: tap or drag.'),
 ev:[B('Kontrollera att ingen jobbar vid motorn', 'Check nobody is working on the engine'), B('Starta smörjoljepumpen och bygg upp tryck', 'Start the lube oil pump and build up pressure'), B('Värm upp kylvattnet', 'Warm up the cooling water'),
  B('Vrid runt motorn långsamt med tryckluft, utan bränsle', 'Turn the engine slowly with compressed air, no fuel'), B('Starta med bränsle på låg fart', 'Start on fuel at low speed'), B('Öka varvtalet och kolla alla värden', 'Increase revs and check all values')],
 pro:B('Fartyg har checklistor för allt, och sjöingenjörer följer dem även när de kan dem utantill. Fel ordning – till exempel bränsle före smörjning – kan förstöra en motor för miljoner.', 'Ships have checklists for everything, and marine engineers follow them even when they know them by heart. The wrong order, like fuel before lubrication, can wreck an engine worth millions.')},

 /* ===== Elektriker ===== */
 el1:{g:'wire', n:B('Koppla uttaget', 'Wire the socket'),
 conn:B('…kopplar in en ny spelkonsol: rätt sladd i rätt uttag, annars händer inget.', '…plug in a new games console: right cable in the right port, or nothing happens.'),
 how:B('Ett nytt eluttag i vardagsrummet. Dra varje ledare till rätt plint. Strömmen är bruten – du har mätt två gånger. (Bara behöriga får göra det här på riktigt.)', 'A new socket in the living room. Drag each wire to the right terminal. The power is off and you\'ve tested twice. (Only qualified electricians do this for real.)'),
 theme:'el', mid:B('⚡', '⚡'), btn:B('Slå på strömmen', 'Switch the power on'),
 left:[{id:'brun', n:B('Brun ledare', 'Brown wire'), c:'#8a5a34'}, {id:'bla', n:B('Blå ledare', 'Blue wire'), c:'#2f6bff'}, {id:'gg', n:B('Gulgrön ledare', 'Green-yellow wire'), c:'#9acd32'}],
 right:[{id:'L', n:B('L – fas', 'L – live')}, {id:'N', n:B('N – neutral', 'N – neutral')}, {id:'PE', n:B('⏚ Skyddsjord', '⏚ Earth')}],
 ans:{brun:'L', bla:'N', gg:'PE'},
 k:{brun:B('Brun är fasen – den som har spänning.', 'Brown is live: the one carrying voltage.'), bla:B('Blå är neutral – strömmen går tillbaka här.', 'Blue is neutral: the current returns here.'), gg:B('Gulgrön är alltid skyddsjord. Den räddar liv om något går fel.', 'Green-yellow is always earth. It saves lives if something goes wrong.')},
 pro:B('Ledarna har fasta färger, och gulgrönt får aldrig användas till något annat än jord. Elektriker mäter alltid att det är spänningslöst innan de rör något – varje gång.', 'Wires have fixed colours, and green-yellow may only ever be used for earth. Electricians always test that the circuit is dead before touching anything, every single time.')},
 el2:{g:'breakers', n:B('Elcentralen', 'The fuse box'),
 conn:B('…listar ut vilken fjärrkontroll som hör till vilken grej genom att testa en i taget.', '…work out which remote goes with which gadget by testing one at a time.'),
 how:B('Ingen säkring i kundens gamla elcentral är märkt. Slå av en säkring i taget och se vilket rum som blir mörkt. Dra sen rätt rum till varje säkring.', 'None of the fuses in the customer\'s old box are labelled. Switch one off at a time and see which room goes dark. Then drag the right room to each fuse.'),
 nb:5, rooms:[{n:B('Kök', 'Kitchen'), b:2, ic:'food'}, {n:B('Vardagsrum', 'Living room'), b:0, ic:'home'}, {n:B('Badrum', 'Bathroom'), b:4, ic:'drop'}, {n:B('Sovrum', 'Bedroom'), b:1, ic:'sleep'}, {n:B('Tvättstuga', 'Laundry'), b:3, ic:'cup'}],
 hint:B('Tryck på en brytare för att slå av eller på den. Dra sen ett rum till en säkring för att märka den.', 'Tap a switch to turn it off or on. Then drag a room onto a fuse to label it.'),
 pro:B('En märkt elcentral sparar tid och kan rädda liv – vid en brand måste man snabbt veta vad som ska stängas av. Elektriker märker alltid upp efter sig.', 'A labelled fuse box saves time and can save lives: in a fire you need to know fast what to switch off. Electricians always label up after themselves.')},
 el3:{g:'pack', n:B('Packa servicebilen', 'Load the van'),
 conn:B('…packar gympapåsen och vet exakt vad du kommer att behöva idag.', '…pack your PE bag knowing exactly what you\'ll need today.'),
 how:B('I eftermiddag: en propp som går i Majorna och tre nya uttag i Frölunda. Bilen har plats för 18 enheter. Dra det du behöver.', 'This afternoon: a blowing fuse in Majorna and three new sockets in Frölunda. The van holds 18 units. Drag in what you need.'),
 cap:18, unit:B('enheter', 'units'), bag:B('Servicebilen', 'The van'), btn:B('Kör iväg', 'Drive off'),
 items:[PK('Spänningsprovare', 'Voltage tester', 1, 'bolt', 1, 'Utan den rör du ingenting. Aldrig.', 'Without it you touch nothing. Ever.'), PK('Nya säkringar', 'New fuses', 2, 'grid', 1), PK('Uttag och dosor', 'Sockets and boxes', 3, 'home', 1),
  PK('Kabel, 50 meter', 'Cable, 50 metres', 4, 'list', 1), PK('Skruvdragare och bits', 'Drill-driver and bits', 3, 'tool', 1), PK('Skyddsglasögon och hörselskydd', 'Safety glasses and ear defenders', 2, 'eye', 1),
  PK('Stege', 'Ladder', 3, 'flag', 0), PK('Kaffetermos', 'Coffee flask', 1, 'cup', 0),
  PK('Svetsaggregat', 'Welding machine', 6, 'sun', -1, 'Elektriker svetsar inte – det är ett annat yrke.', 'Electricians don\'t weld: that\'s a different trade.'), PK('Gräsklippare', 'Lawnmower', 5, 'leaf', -1, 'Hm. Nej.', 'Hm. No.')],
 pro:B('Planering sparar körtid. En elektriker som glömmer spänningsprovaren får åka tillbaka – utan att mäta får man inte jobba.', 'Planning saves driving time. An electrician who forgets the voltage tester has to go back: without testing, you can\'t work.')},

 /* ===== Projektledare ===== */
 pl1:{g:'gantt', n:B('Tidsplanen', 'The schedule'),
 conn:B('…planerar ett grupparbete baklänges från inlämningsdagen.', '…plan a group project backwards from the deadline.'),
 how:B('Idrottshallen ska vara klar vecka 10. Dra varje uppgift till en startvecka – men vissa saker måste vara klara innan andra kan börja.', 'The sports hall must be finished in week 10. Drag each task to a start week, but some things must be done before others can begin.'),
 weeks:12, deadline:10,
 tasks:[{id:'grund', n:B('Gjuta grunden', 'Pour the foundation'), len:2, c:'#8b98a3'}, {id:'stomme', n:B('Resa stommen', 'Raise the frame'), len:3, dep:['grund'], c:'#ff8a1f'},
  {id:'tak', n:B('Lägga taket', 'Put on the roof'), len:2, dep:['stomme'], c:'#ef5f50'}, {id:'el', n:B('Dra el', 'Do the wiring'), len:2, dep:['stomme'], c:'#f5c842'},
  {id:'golv', n:B('Lägga golv', 'Lay the floor'), len:2, dep:['tak'], c:'#14b37d'}, {id:'mal', n:B('Måla och sätta upp korgar', 'Paint and put up the hoops'), len:1, dep:['el', 'golv'], c:'#8b4dff'}],
 pro:B('Det här kallas den kritiska linjen: uppgifterna som inte får bli sena utan att hela projektet blir sent. Elen kunde gå parallellt med taket – att hitta sådant är projektledarens superkraft.', 'This is called the critical path: the tasks that can\'t slip without the whole project slipping. The wiring could run alongside the roof, and spotting that is the project manager\'s superpower.')},
 pl2:{g:'lanes', n:B('Kaosmorgonen', 'The chaos morning'), qn:B('Inkommande problem', 'Incoming problems'), theme:'pm',
 conn:B('…har tre läxor, en match och en kompis som behöver hjälp – samma kväll.', '…have three assignments, a match and a friend who needs help, all on the same evening.'),
 how:B('Problemen dyker upp ett i taget. Bestäm: fixar du det själv, delegerar du, tar du det till ledningen – eller kan det vänta? Tryck eller dra.', 'Problems pop up one at a time. Decide: fix it yourself, delegate, escalate to management, or can it wait? Tap or drag.'),
 every:3000,
 lanes:[{id:'sj', c:'#14b37d', n:B('Fixa själv, nu', 'Fix it yourself, now')}, {id:'de', c:'#2f6bff', n:B('Delegera', 'Delegate')}, {id:'up', c:'#ef5f50', n:B('Till ledningen', 'Escalate')}, {id:'va', c:'#9aa3b8', n:B('Kan vänta', 'Can wait')}],
 items:[{t:B('Elektrikern hittar inte nyckeln till elrummet', 'The electrician can\'t find the key to the electrical room'), a:'de', k:B('Arbetsledaren vet var den är. Två minuter.', 'The supervisor knows where it is. Two minutes.')},
  {t:B('Kommunen vill flytta invigningen två veckor tidigare', 'The council wants the opening two weeks earlier'), a:'up', k:B('Påverkar budget och kontrakt – det beslutar beställaren och ledningen.', 'It affects budget and contracts: the client and management decide.')},
  {t:B('En lastbil står i vägen för betongbilen', 'A lorry is blocking the concrete truck'), a:'sj', k:B('Ett samtal, klart på en minut.', 'One call, sorted in a minute.')},
  {t:B('Någon har klottrat på byggstaketet', 'Someone has graffitied the site fence'), a:'va', k:B('Tråkigt men inte bråttom. Ta det på fredag.', 'Annoying but not urgent. Deal with it Friday.')},
  {t:B('Ett skyddsräcke har lossnat', 'A safety railing has come loose'), a:'sj', k:B('Säkerhet går först – du ser till att arbetet där stoppas direkt.', 'Safety first: you make sure work there stops right away.')},
  {t:B('Fönsterbudgeten har spruckit med 400 000 kr', 'The window budget is 400,000 kr over'), a:'up', k:B('Så stora pengar beslutar inte projektledaren ensam.', 'That much money isn\'t the project manager\'s call alone.')},
  {t:B('Snickarna vill ha en ny kaffebryggare', 'The carpenters want a new coffee machine'), a:'de', k:B('Arbetsledaren kan köpa en. Viktigt för stämningen, faktiskt.', 'The supervisor can buy one. Good for morale, honestly.')}],
 pro:B('Projektledare kan inte göra allt själva. De vet vad som måste upp till beställaren, vad laget klarar själva och vad som kan vänta – och tar det farliga först.', 'Project managers can\'t do everything themselves. They know what goes up to the client, what the team can handle and what can wait, and they deal with danger first.')},
 pl3:{g:'bins', n:B('Vem gör vad?', 'Who does what?'),
 conn:B('…delar upp ett grupparbete så att ingen gör allt och ingen gör inget.', '…split up a group project so nobody does everything and nobody does nothing.'),
 how:B('Sex uppgifter, tre i teamet. Dra varje uppgift till den som passar bäst – men ingen får fler än två.', 'Six tasks, three people. Drag each task to the best person, but nobody gets more than two.'),
 bins:[BN('sa', 'Sara, ingenjör', 'Sara, engineer', '#2f6bff', 2, 'Räknar, ritar, noggrann', 'Calculates, draws, careful'), BN('mo', 'Mohammed, arbetsledare', 'Mohammed, site supervisor', '#ff8a1f', 2, 'Känner alla på bygget', 'Knows everyone on site'), BN('jo', 'Johanna, inköpare', 'Johanna, buyer', '#14b37d', 2, 'Förhandlar, koll på leverantörer', 'Negotiates, knows the suppliers')],
 items:[IT('Räkna på om taket klarar solcellerna', 'Work out whether the roof can carry solar panels', 'sa'), IT('Köpa solcellerna till ett bra pris', 'Buy the solar panels at a good price', 'jo'),
  IT('Planera vem som jobbar i helgen', 'Plan who works this weekend', 'mo'), IT('Uppdatera ritningen för elen', 'Update the electrical drawing', 'sa'),
  IT('Få snickarna att börja använda hjälm igen', 'Get the carpenters wearing helmets again', 'mo'), IT('Jämföra tre offerter på fönster', 'Compare three quotes for windows', 'jo')],
 pro:B('Att fördela rätt är halva projektledarjobbet: rätt person på rätt uppgift, och ingen som drunknar. Bra projektledare frågar också vad folk vill lära sig.', 'Sharing out work well is half the job: the right person on the right task, and nobody drowning. Good project managers also ask what people want to learn.')},

 /* ===== Inköpare ===== */
 ik1:{g:'haggle', n:B('Förhandlingen', 'The negotiation'),
 conn:B('…prutar på en begagnad cykel på Blocket – utan att säljaren blir sur.', '…haggle over a second-hand bike online without annoying the seller.'),
 how:B('Du ska köpa 10 000 lagerlådor. Säljaren har lagt sitt första bud. Lägg motbud på pris, leveranstid och garanti. Pressar du för hårt går säljaren.', 'You\'re buying 10,000 storage crates. The seller has made a first offer. Counter on price, delivery time and warranty. Push too hard and the seller walks.'),
 rounds:4, goodSave:10,
 items:[{k:'p', n:B('Pris per låda', 'Price per crate'), unit:'kr', open:48, limit:41, min:30, max:55, step:1, better:'low'},
  {k:'lev', n:B('Leveranstid', 'Delivery time'), unit:B('dagar', 'days'), unit1:B('dag', 'day'), open:30, limit:18, min:7, max:45, step:1, better:'low'},
  {k:'gar', n:B('Garanti', 'Warranty'), unit:B('år', 'years'), unit1:B('år', 'year'), open:1, limit:3, min:0, max:5, step:1, better:'high'}],
 hello:B('Säljaren: ”48 kronor styck, leverans om 30 dagar, ett års garanti. Ett bra pris.”', 'Seller: "48 kronor each, delivery in 30 days, one-year warranty. A good price."'),
 counter:B('Säljaren: ”Okej, vi kan röra oss lite. Här är vårt nya bud.”', 'Seller: "Okay, we can move a little. Here\'s our new offer."'),
 ok:B('Säljaren: ”Det funkar för oss. Affär!”', 'Seller: "That works for us. Deal!"'), yes:B('Vi tar ert bud.', 'We\'ll take your offer.'),
 last:B('Säljaren: ”Det här är vårt sista bud.”', 'Seller: "This is our final offer."'), bye:B('Säljaren: ”Nej, nu får det vara. Vi hittar andra kunder.”', 'Seller: "No, that\'s enough. We\'ll find other customers."'),
 pro:B('Bra inköpare förhandlar om mer än priset – leveranstid och garanti kan vara värda mer. Och de vill att leverantören också är nöjd: ni ska göra affärer igen nästa år.', 'Good buyers negotiate on more than price: delivery and warranty can be worth more. And they want the supplier to be happy too, because you\'ll be doing business again next year.')},
 ik2:{g:'weigh', n:B('Tre offerter', 'Three quotes'),
 conn:B('…jämför tre mobilabonnemang – det billigaste är inte alltid bäst.', '…compare three phone plans: the cheapest isn\'t always best.'),
 how:B('Fabriken behöver nya arbetshandskar till 300 personer. Ställ in vad som är viktigast, se vilken offert som vinner – och välj.', 'The factory needs new work gloves for 300 people. Set what matters most, see which quote wins, and choose.'),
 crit:[{k:'pris', n:B('Lågt pris', 'Low price')}, {k:'kval', n:B('Kvalitet och säkerhet', 'Quality and safety')}, {k:'lev', n:B('Snabb leverans', 'Fast delivery')}, {k:'milj', n:B('Miljö och arbetsvillkor', 'Environment and working conditions')}],
 opts:[{n:B('HandyPro', 'HandyPro'), v:{pris:5, kval:2, lev:4, milj:1}, tag:B('Billigast – okänt var de tillverkas', 'Cheapest: unknown where they\'re made'), fail:1, after:B('Oj: de kan inte visa var handskarna görs, och ni har lovat kunderna spårbarhet. Ett proffs sållar bort sådana först.', 'Oops: they can\'t show where the gloves are made, and you\'ve promised customers traceability. A pro filters those out first.')},
  {n:B('NordGrip', 'NordGrip'), v:{pris:3, kval:4, lev:3, milj:4}, tag:B('Mellanpris, certifierad fabrik', 'Mid-price, certified factory'), after:B('Stabilt val: säkra handskar, spårbar fabrik och rimligt pris.', 'Solid choice: safe gloves, a traceable factory and a fair price.')},
  {n:B('SafeHands Premium', 'SafeHands Premium'), v:{pris:1, kval:5, lev:2, milj:5}, tag:B('Dyrast, bäst på allt utom pris', 'Most expensive, best at everything but price'), after:B('Toppkvalitet – men budgeten spricker. Behöver alla 300 verkligen premium?', 'Top quality, but the budget bursts. Do all 300 really need premium?')}],
 pro:B('Inköpare väger pris mot kvalitet, leverans och hållbarhet. I offentlig upphandling bestäms kraven innan anbuden öppnas – och den som inte klarar ett ska-krav åker ut, hur billig den än är.', 'Buyers weigh price against quality, delivery and sustainability. In public procurement the requirements are set before bids are opened, and anyone who fails a must-have is out, however cheap.')},
 ik3:{g:'stamp', n:B('Fakturakollen', 'Invoice check'),
 conn:B('…kollar notan på restaurangen innan ni swishar – stämmer den med vad ni beställde?', '…check the restaurant bill before you pay: does it match what you ordered?'),
 how:B('Fakturorna ska stämma med det du beställt. Jämför med orderlistan till vänster: godkänn, eller stoppa och ring leverantören.', 'Invoices should match what you ordered. Compare with the order list on the left: approve, or stop it and call the supplier.'),
 rules:[B('Order 1: 2 000 skruvar M8 à 1,20 kr', 'Order 1: 2,000 M8 screws at 1.20 kr'), B('Order 2: 40 ton stål, leverans vecka 12', 'Order 2: 40 tonnes of steel, delivery week 12'), B('Order 3: 300 arbetshandskar à 89 kr', 'Order 3: 300 work gloves at 89 kr'), B('Order 4: service av truck, fast pris 6 000 kr', 'Order 4: forklift service, fixed price 6,000 kr')],
 btns:[{id:'ok', n:B('Godkänn', 'Approve'), c:'#14b37d'}, {id:'stop', n:B('Stoppa', 'Stop'), c:'#ef5f50'}],
 cases:[{t:B('Faktura: skruvar M8', 'Invoice: M8 screws'), lines:[B('2 000 st à 1,20 kr', '2,000 at 1.20 kr'), B('Summa: 2 400 kr', 'Total: 2,400 kr')], a:'ok', k:B('Stämmer exakt med order 1.', 'Matches order 1 exactly.')},
  {t:B('Faktura: stål', 'Invoice: steel'), lines:[B('44 ton', '44 tonnes'), B('Levererat vecka 12', 'Delivered week 12')], a:'stop', k:B('Ni beställde 40 ton. Ska ni betala för fyra ton extra?', 'You ordered 40 tonnes. Should you pay for four extra?')},
  {t:B('Faktura: arbetshandskar', 'Invoice: work gloves'), lines:[B('300 st à 98 kr', '300 at 98 kr'), B('Summa: 29 400 kr', 'Total: 29,400 kr')], a:'stop', k:B('Priset var 89 kr – 2 700 kr för mycket.', 'The price was 89 kr: 2,700 kr too much.')},
  {t:B('Faktura: truckservice', 'Invoice: forklift service'), lines:[B('Service, fast pris', 'Service, fixed price'), B('Summa: 6 000 kr', 'Total: 6,000 kr')], a:'ok', k:B('Fast pris, som avtalat.', 'Fixed price, as agreed.')},
  {t:B('Faktura: kontorsstolar', 'Invoice: office chairs'), lines:[B('10 st à 2 500 kr', '10 at 2,500 kr'), B('Summa: 25 000 kr', 'Total: 25,000 kr')], a:'stop', k:B('Ingen har beställt stolar. Bluffakturor är vanligare än man tror.', 'Nobody ordered chairs. Fake invoices are more common than you\'d think.')}],
 pro:B('Inköpare matchar order, leverans och faktura. Det låter tråkigt men sparar miljoner – och bluffakturor stoppas av folk som faktiskt kollar.', 'Buyers match the order, the delivery and the invoice. It sounds dull but saves millions, and fake invoices get stopped by people who actually check.')},

 /* ===== Byggingenjör ===== */
 gb1:{g:'spot', n:B('Granska ritningen', 'Check the design'),
 conn:B('…läser igenom en kompis uppsats och hittar felen innan läraren gör det.', '…read through a friend\'s essay and catch the mistakes before the teacher does.'),
 how:B('En beskrivning av en ny gångbro över spårvägen vid Korsvägen. Hitta de fyra sakerna som inte håller.', 'A description of a new footbridge over the tram line at Korsvägen. Find the four things that don\'t hold up.'),
 title:B('Gångbro vid Korsvägen – beskrivning', 'Footbridge at Korsvägen: description'), paper:'drawing',
 doc:[SG('Bron är 24 meter lång och 3 meter bred.', 'The bridge is 24 metres long and 3 metres wide.'),
  BAD('Fri höjd över spåret: 2,1 meter.', 'Clearance over the track: 2.1 metres.', 'Spårvagnens kontaktledning hänger cirka 5–6 meter upp. Bron måste ligga högt över den.', 'The tram\'s overhead wire hangs around 5–6 metres up. The bridge must sit well above it.'),
  SG('Räcket är 1,4 meter högt.', 'The railing is 1.4 metres high.'),
  BAD('Bron byggs av trä som inte behandlas mot fukt.', 'The bridge is built from untreated timber.', 'Göteborgsregn! Obehandlat trä ruttnar på några år.', 'Gothenburg rain! Untreated timber rots in a few years.'),
  SG('Ytan har halkskydd för vintern.', 'The surface is non-slip for winter.'),
  BAD('Ramperna lutar 20 procent.', 'The ramps slope at 20 per cent.', 'Alldeles för brant för rullstol och barnvagn. Tillgängliga ramper lutar bara några procent.', 'Far too steep for wheelchairs and buggies. Accessible ramps slope only a few per cent.'),
  SG('Belysningen sitter i räcket.', 'Lighting is built into the railing.'),
  BAD('Bron dimensioneras för tio personer åt gången.', 'The bridge is designed for ten people at a time.', 'Efter en konsert på Ullevi går tusentals över. Bron måste klara folkmassor.', 'After a concert at Ullevi, thousands cross. The bridge has to carry crowds.')],
 pro:B('Byggingenjörer granskar varandras ritningar hela tiden: höjder, laster, tillgänglighet och klimat. Ett fel som hittas på papper kostar ett suddgummi. Ett fel på bygget kostar miljoner.', 'Civil engineers check each other\'s drawings all the time: heights, loads, accessibility and climate. A mistake caught on paper costs an eraser. A mistake on site costs millions.')},
 gb2:{g:'bins', n:B('Rätt material på rätt plats', 'The right material in the right place'),
 conn:B('…väljer skor efter vädret: gummistövlar i leran, inte vita sneakers.', '…choose shoes for the weather: wellies in the mud, not white trainers.'),
 how:B('Sortera materialen till den del av huset där de gör mest nytta.', 'Sort the materials into the part of the building where they do the most good.'),
 bins:[BN('grund', 'Grunden i leran', 'The foundation in the clay', '#8b98a3'), BN('stom', 'Stommen (bärande)', 'The frame (load-bearing)', '#ff8a1f'), BN('fas', 'Fasaden (utsidan)', 'The facade (outside)', '#2f6bff')],
 items:[IT('Betongpålar', 'Concrete piles', 'grund', 'Går ner genom leran till berget.', 'Go down through the clay to bedrock.'), IT('Armerad betong', 'Reinforced concrete', 'stom', 'Stark och tål brand – perfekt som bärande.', 'Strong and fire-resistant: ideal for carrying loads.'),
  IT('Stålbalkar', 'Steel beams', 'stom', 'Långa spann utan pelare.', 'Long spans without columns.'), IT('Tegel', 'Brick', 'fas', 'Tåligt mot regn och snyggt. Göteborg är fullt av tegel.', 'Rain-proof and good-looking. Gothenburg is full of brick.'),
  IT('Dränerande grus', 'Drainage gravel', 'grund', 'Leder bort vattnet så att grunden inte blir blöt.', 'Carries water away so the foundation stays dry.'), IT('Fasadskivor av fibercement', 'Fibre-cement cladding', 'fas', 'Lätta, tåliga och klarar fukt.', 'Light, tough and moisture-proof.'),
  IT('Korslimmat trä (KL-trä)', 'Cross-laminated timber', 'stom', 'Ett allt vanligare klimatsmart alternativ för stommar.', 'An increasingly common, climate-smarter choice for frames.')],
 pro:B('Materialval handlar om hållfasthet, fukt, brand och pris – och allt mer om klimatet. Betong ger stora utsläpp, så byggingenjörer räknar i dag på trästommar i allt fler hus.', 'Choosing materials is about strength, moisture, fire and cost, and more and more about climate. Concrete has big emissions, so engineers now calculate timber frames for more and more buildings.')},
 gb3:{g:'gantt', n:B('Spårbytet', 'The track replacement'),
 conn:B('…planerar sommarlovet: jobb, resa och kompisar – i rätt ordning.', '…plan your summer holiday: job, trip and friends, in the right order.'),
 how:B('Spåret på en gata ska bytas under sommarlovet – åtta veckor, sen börjar skolan och folk behöver spårvagnen. Lägg uppgifterna så att vagnarna går igen i tid.', 'The tram track on one street is being replaced over the summer: eight weeks, then school starts and people need the tram. Schedule the tasks so trams run again on time.'),
 weeks:10, deadline:8,
 tasks:[{id:'led', n:B('Leda om trafiken', 'Divert the traffic'), len:1, c:'#8b98a3'}, {id:'riv', n:B('Riva det gamla spåret', 'Remove the old track'), len:2, dep:['led'], c:'#ef5f50'},
  {id:'ledn', n:B('Byta ledningar under gatan', 'Replace pipes under the street'), len:2, dep:['riv'], c:'#2f6bff'}, {id:'spar', n:B('Lägga nytt spår', 'Lay new track'), len:2, dep:['ledn'], c:'#ff8a1f'},
  {id:'test', n:B('Testköra spårvagn', 'Test-run a tram'), len:1, dep:['spar'], c:'#14b37d'}, {id:'trad', n:B('Plantera nya träd', 'Plant new trees'), len:1, dep:['riv'], c:'#8b4dff'}],
 pro:B('Byggingenjörer planerar så att staden fungerar under tiden. Sommaren är guld – färre resenärer. Att lägga allt som kan göras parallellt, som träden, är nyckeln.', 'Civil engineers plan so the city keeps working in the meantime. Summer is gold: fewer passengers. Running whatever can run in parallel, like the trees, is the key.')},

 /* ===== Kemiingenjör ===== */
 gk2:{g:'dose', n:B('Späd lösningen', 'Dilute the solution'),
 conn:B('…blandar saft: för stark är äckligt, för svag är bara vatten.', '…mix squash: too strong is gross, too weak is just water.'),
 how:B('Du behöver en lösning på exakt 2 % till en analys. Stamlösningen är 10 %. Blanda stamlösning och vatten – minst 100 ml.', 'You need a solution of exactly 2% for an analysis. The stock solution is 10%. Mix stock and water: at least 100 ml.'),
 stock:10, target:2, tol:.1, minV:100, maxA:100, maxB:300, maxV:400, color:'#8b4dff',
 pro:B('C1 × V1 = C2 × V2 – formeln från kemin på gymnasiet är vardag i labbet. 20 ml stamlösning plus 80 ml vatten ger 2 %. Och man skriver alltid ner exakt vad man gjort.', 'C1 × V1 = C2 × V2: the formula from school chemistry is everyday lab life. 20 ml of stock plus 80 ml of water gives 2%. And you always write down exactly what you did.')},
 gk3:{g:'clues', n:B('Varför blev batchen fel?', 'Why did the batch fail?'), dxPro:B('De flesta kemiingenjörer skulle landa i:', 'Most chemical engineers would land on:'),
 conn:B('…listar ut varför bullarna inte jäste: fel jäst, för varmt, eller glömde du sockret?', '…work out why the buns didn\'t rise: wrong yeast, too hot, or did you forget the sugar?'),
 how:B('Halten aktiv substans är för låg i batch 4471. Du får göra tre undersökningar. Sen bestämmer du orsaken.', 'The active ingredient is too low in batch 4471. You get three checks. Then you decide the cause.'),
 picks:3,
 clues:[{t:B('Kolla fuktmätningen på råvaran', 'Check the moisture reading on the raw material'), ic:'drop', k:B('Råvaran från en ny leverantör hade dubbelt så hög fukthalt.', 'The raw material from a new supplier had twice the moisture.')},
  {t:B('Kolla vågens kalibrering', 'Check the scale\'s calibration'), ic:'chart', k:B('Kalibrerad i måndags. Inga avvikelser.', 'Calibrated on Monday. No deviations.')},
  {t:B('Kolla blandningstiden i loggen', 'Check the mixing time in the log'), ic:'clock', k:B('Rätt tid, 20 minuter.', 'Correct time, 20 minutes.')},
  {t:B('Fråga operatören', 'Ask the operator'), ic:'talk', k:B('”Pulvret klumpade sig mer än vanligt idag.”', '"The powder clumped more than usual today."')},
  {t:B('Kolla temperaturen i torken', 'Check the dryer temperature'), ic:'sun', k:B('Normal.', 'Normal.')},
  {t:B('Kolla analysinstrumentet', 'Check the analysis instrument'), ic:'eye', k:B('Kontrollprovet visar rätt värde. Instrumentet funkar.', 'The control sample reads correctly. The instrument works.')}],
 dx:[{t:B('Fuktig råvara – vatten väger, men är ingen medicin', 'Damp raw material: water has weight but isn\'t medicine'), ok:1}, {t:B('Felkalibrerad våg', 'Miscalibrated scale')}, {t:B('För kort blandning', 'Mixing too short')}, {t:B('Trasigt analysinstrument', 'Broken analysis instrument')}],
 pro:B('Fuktig råvara betyder att en del av vikten är vatten – så det blir mindre substans per tablett. Kemiingenjörer utesluter orsaker en i taget och ändrar sen processen så att det inte händer igen.', 'Damp raw material means part of the weight is water, so each tablet gets less active ingredient. Chemical engineers rule out causes one at a time, then change the process so it can\'t happen again.')},
 gk1:{g:'gauges', n:B('Reaktorn', 'The reactor'),
 conn:B('…lagar risotto: rör hela tiden, lagom värme, inte för tjockt.', '…cook risotto: keep stirring, right heat, not too thick.'),
 how:B('En ny, grönare process körs i reaktorn. Håll temperatur, pH och omrörning i grönt i 40 sekunder.', 'A new, greener process is running in the reactor. Keep temperature, pH and stirring in the green for 40 seconds.'),
 secs:40, theme:'lab',
 gg:[{n:B('Temperatur', 'Temperature'), unit:'°C', min:20, max:100, lo:55, hi:65, start:60, drift:1.8, step:3, up:B('Värm', 'Heat'), dn:B('Kyl', 'Cool')},
  {n:B('pH', 'pH'), unit:'', min:0, max:14, lo:6.5, hi:7.5, start:7, drift:.18, step:.3, d:1, up:B('Mer bas', 'More base'), dn:B('Mer syra', 'More acid')},
  {n:B('Omrörning', 'Stirring'), unit:'rpm', min:0, max:400, lo:180, hi:240, start:210, drift:9, step:15, up:B('Snabbare', 'Faster'), dn:B('Långsammare', 'Slower')}],
 events:[{at:14, gi:0, kick:2, msg:B('Reaktionen tar fart och blir varmare!', 'The reaction speeds up and gets hotter!')}, {at:27, gi:1, kick:-.4, msg:B('pH sjunker – det bildas mer syra!', 'pH is dropping: more acid is forming!')}],
 pro:B('I riktiga anläggningar sköter styrsystem det mesta, men kemiingenjören sätter gränserna och förstår vad som händer när något sticker iväg. Grönare processer kräver ofta snävare marginaler.', 'In real plants the control system does most of this, but the chemical engineer sets the limits and understands what\'s happening when something runs away. Greener processes often need tighter margins.')}
};
})();
