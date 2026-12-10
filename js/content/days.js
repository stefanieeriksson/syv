// js/content/days.js: content: days in the life and the first 21 tasters
/* Nästa Hållplats: days in the life and the 21 tasters.
   Moment: {tm, sc: scene, x: text, pet: gull line, c: [ [label, icon, {p,h,s,e}, RIASEC, reply] ]}
   Taster: {tsr: id}, defined in NS.tasters with g = game engine. */
(function(){
var N = window.NS;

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
 ingenjor:{who:B('Civilingenjör, mjukvara för bilar, Lindholmen','Engineer, vehicle software, Lindholmen'),steps:[
  {tm:'08:30',sc:'office',x:B('Stand-up, 15 minuter. Din bugg från igår är fortfarande öppen.','Stand-up meeting, 15 minutes. Your bug from yesterday is still open.'),pet:B('Buggar. Mitt favoritsnacks.','Bugs. My favourite snack.'),c:[
   [B('Säg att du har fastnat och be om hjälp','Admit you\'re stuck and ask for help'),'people',{p:2,e:-2},'S',B('En kollega löste samma sak förra året. Tio minuter sparade dig två dagar.','A colleague solved the same thing last year. Ten minutes saved you two days.')],
   [B('Säg "nästan klar" och fortsätt gräva','Say "almost done" and keep digging'),'laptop',{s:2,e:-5},'I',B('Du hittar den 15:00. Det var ett enda tecken.','You find it at 15:00. It was one character.')]]},
  {tsr:'e1'},
  {tm:'10:00',sc:'testhall',x:B('Test i en riktig bil i testhallen. Kallt, högljutt och faktiskt kul.','Testing on a real car in the test hall. Cold, loud, and actually fun.'),pet:B('Får jag sitta i förarsätet? Nej? Otrevligt.','Can I sit in the driver\'s seat? No? Rude.'),c:[
   [B('Kör testrundan själv','Drive the test route yourself'),'car',{h:3,e:-3},'R',B('Du känner buggen: kameran laggar 0,3 sekunder. Nu vet du vad som ska fixas.','You feel the bug: the camera lags 0.3 seconds. Now you know what to fix.')],
   [B('Följ datan på laptopen','Watch the data on your laptop'),'chart',{s:3,e:-2},'I',B('Du ser laggen i loggarna. Mindre kul, samma svar.','You spot the lag in the logs. Less fun, same answer.')]]},
  {tsr:'e2'},
  {tm:'13:00',sc:'meeting',x:B('Möte med teamet i Kina. Annan tidszon, andra antaganden.','Meeting with the team in China. Different time zone, different assumptions.'),pet:B('Ni hao. Det är allt jag har.','Ni hao. That\'s all I\'ve got.'),c:[
   [B('Rita ett diagram så alla ser samma sak','Draw a diagram so everyone sees the same thing'),'pen',{p:2,s:1,e:-3},'A',B('Bilder slår engelska som gemensamt språk.','Pictures beat English as a common language.')],
   [B('Skriv ett tydligt mejl efteråt','Write a clear follow-up email'),'mail',{s:2,e:-2},'C',B('Tråkigt och avgörande. Halva ingenjörsjobbet är kommunikation.','Boring and crucial. Half of engineering is communication.')]]},
  {tsr:'e3'},
  {tm:'15:30',sc:'office',x:B('Kodgranskning. En ny kollegas kod funkar, men den är rörig.','Code review. A junior colleague\'s code works, but it\'s messy.'),pet:B('Var snäll. Den är liten.','Be nice. They\'re small.'),c:[
   [B('Sätt er tillsammans och fixa den','Pair up and fix it together'),'people',{p:3,e:-4},'S',B('Långsammare idag, snabbare för alltid.','Slower today, faster forever.')],
   [B('Lämna tydliga kommentarer','Leave clear comments'),'doc',{s:2,e:-2},'C',B('Hen fixar det till imorgon.','They fix it by tomorrow.')]]},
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
  pro:B('Att sortera citat i teman kallas affinitetsanalys. Den största högen blir ofta rubriken i rapporten – här: öppettiderna.','Sorting quotes into themes is called affinity mapping. The biggest pile often becomes the report\'s headline: here, opening hours.')}
};
})();
