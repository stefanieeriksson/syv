// js/games/games.js: taster mini-game engines, GAMES[g](el, cfg, ctx, done)
/* Framtidskompassen: the taster mini-games. Each engine: GAMES[g](el, cfg, ctx, done).
   ctx: {lang, tx, esc, icon, gull, every, after, say, confetti}. done(summaryHTML) ends the game. */
(function(){
var G = window.GAMES = {};
var STR = {
 tto:['till','to'],
 compare:['Jämför med ett proffs','Compare with a pro'], same:['Samma som proffset','Same as a pro'], pro:['Proffset','A pro'],
 waiting:['Väntrummet','Waiting room'], radio:['Inkommande larm','Incoming calls'], nobody:['Ingen väntar just nu...','Nobody waiting right now...'], more:['Fler är på väg...','More on the way...'],
 tapFirst:['Tryck på ett kort först.','Tap a card first.'], picksLeft:['Undersökningar kvar: {0}','Checks left: {0}'], decide:['Jag vet vad det är','I know what it is'], whatIs:['Vad tror du att det är?','What do you think it is?'], dxPro:['De flesta läkare skulle landa i:','Most doctors would land on:'],
 board:['Tavlan','Board'], door:['Dörr','Door'], bench:['Utan plats','No seat yet'], allSeated:['Alla har en plats.','Everyone has a seat.'], done:['Klart!','Done!'], reset:['Börja om','Start over'], rulesOk:['{0} av {1} lappar uppfyllda','{0} of {1} notes satisfied'],
 focus:['Klassens fokus','Class focus'], lessonLeft:['Kvar av lektionen','Lesson left'], start:['Starta lektionen','Start the lesson'], avg:['Snittfokus under lektionen: {0} %','Average focus during the lesson: {0}%'], cd:['vänta','wait'],
 goodFit:['Ja, det här hjälper!','Yes, this helps!'], badFit:['Hmm... inte riktigt.','Hmm... not quite.'], pick:['Välj stöd','Pick support'],
 hours:['{0} av {1} timmar','{0} of {1} hours'], planned:['Dagen är planerad','Day planned'], noRoom:['Får inte plats!','Doesn\'t fit!'], leftOut:['Fick inte plats idag:','Didn\'t fit today:'], yourDay:['Din dag','Your day'], todo:['Att göra','To do'],
 onTram:['På vagnen','On the tram'], go:['Kör spårvagnen','Run the tram'], nextStop:['Nästa hållplats','Next stop'],
 temp:['Temperatur','Temperature'], total:['Totalt för 120 tröjor: {0} kr','Total for 120 hoodies: {0} kr'],
 tokens:['Uppgraderingar kvar: {0}','Upgrades left: {0}'], perH:['bilar/h','cars/h'], neck:['Flaskhals','Bottleneck'], output:['Linjen klarar','The line makes'], goal:['Mål: {0}','Goal: {0}'], runLine:['Kör linjen','Run the line'], reached:['Målet nått!','Goal reached!'],
 hint:['Tips','Hint'], camera:['Kamera','Camera'], screen:['Skärm','Screen'], connected:['Bilden är framme!','The picture is through!'], taps:['Vridningar: {0}','Turns: {0}'],
 material:['Material','Material'], steel:['Stål','Steel'], alu:['Aluminium','Aluminium'], carbon:['Kolfiber','Carbon'], tubes:['Rörtjocklek','Tube thickness'], gears:['Växlar','Gears'], weight:['Vikt','Weight'], price:['Pris','Price'], strength:['Hållbarhet','Durability'], send:['Skicka till fabriken','Send to the factory'], testers:['Testpiloterna säger','The test riders say'],
 look:['Titta noga!','Look closely!'], hidden:['Bilden är borta. Vad minns du?','The picture is gone. What do you remember?'], right:['Stämmer!','Right!'], wasIt:['Det var: {0}','It was: {0}'], remembered:['Du mindes {0} av {1}.','You remembered {0} of {1}.'],
 undo:['Ångra','Undo'], timelineOk:['{0} av {1} på samma plats som proffset','{0} of {1} in the same place as a pro'],
 pricePer:['Pris per bulle','Price per bun'], baked:['Bullar ni bakar','Buns you bake'], posters:['Affischer (25 kr st)','Posters (25 kr each)'], visitors:['Besökare','Visitors'], sold:['Sålda','Sold'], waste:['I soporna','Wasted'], short:['Slut! {0} ville köpa men fick inget','Sold out! {0} wanted one but got nothing'], profit:['Vinst till klassresan','Profit for the class trip'], loss:['Förlust','Loss'], lock:['Lås budgeten','Lock it in'],
 approve:['Godkänn','Approve'], question:['Ifrågasätt','Question'], approvedSum:['Godkänt: {0} kr','Approved: {0} kr'], questionedSum:['Ifrågasatt: {0} kr','Questioned: {0} kr'], receiptN:['Kvitto {0} av {1}','Receipt {0} of {1}'],
 neutral:['Neutralitet','Neutrality'], isOk:['Den här är faktiskt okej: den frågar utan att leda.','This one is actually fine: it asks without leading.'], stillLeads:['Hmm, den där leder fortfarande. Testa en annan.','Hmm, that one still leads. Try another.'], fixed:['Fixad!','Fixed!'], whyBad:['Problemet:','The problem:'], pickBetter:['Välj en bättre fråga:','Pick a better question:'],
 veg:['Elever som tar grönsaker','Students who take vegetables'], place:['Tryck på maten, sen på en plats i kön.','Tap the food, then a spot in the line.'], signs:['Testa','Try'],
 notes:['Lappar kvar','Notes left'], biggest:['Största högen: {0}','Biggest pile: {0}'], researcher:['Så sorterade en forskare','How a researcher sorted them'],
 /* strings for the engines further down (bins ... dose) */
 doneBtn:['Klar','Done'],
 pool:['Att sortera','To sort'], full:['Fullt där!','That one is full!'], left:['{0} kvar','{0} left'],
 found:['Hittade {0} av {1}','Found {0} of {1}'], okSeg:['Den där är faktiskt okej.','That one is actually fine.'], missed:['Du missade:','You missed:'], tapSus:['Tryck på det som verkar skumt.','Tap anything that looks dodgy.'],
 cap:['{0} av {1} {2}','{0} of {1} {2}'], bag:['Väskan','The bag'], packed:['Packa klart','Done packing'], tooMuch:['Får inte plats!','Doesn\'t fit!'], essentials:['Det viktiga: {0} av {1}','The essentials: {0} of {1}'], forgot:['Glömde:','Forgot:'], extra:['Onödigt:','Not needed:'], shelf:['Hyllan','The shelf'],
 any:['Alla','Any'], hits:['{0} träffar','{0} matches'], task:['Uppdrag','Task'], gotIt:['Exakt rätt urval!','Exactly the right list!'], close:['Nära, men inte riktigt.','Close, but not quite.'], rowsOf:['{0} av {1} rader','{0} of {1} rows'],
 test:['Testa','Test it'], wired:['{0} av {1} kopplade rätt','{0} of {1} wired correctly'], wireHint:['Dra från en kontakt till vänster till rätt plats till höger.','Drag from a connector on the left to the right spot on the right.'],
 atDoor:['Vid dörren','At the door'], kids:['Barnen','The kids'], nobodyDoor:['Ingen vid dörren just nu...','Nobody at the door right now...'], notMine:['Det där är inte mitt barn!','That\'s not my child!'], tell:['Vad säger du till föräldern?','What do you tell the parent?'], handed:['{0} av {1} barn till rätt förälder','{0} of {1} children to the right parent'], msgs:['{0} av {1} viktiga besked lämnade','{0} of {1} important messages passed on'], bye:['Hejdå!','Bye!'],
 rules:['Reglerna','The rules'], caseN:['Ärende {0} av {1}','Case {0} of {1}'], stampSum:['{0} av {1} som ett proffs','{0} of {1} like a pro'],
 inGreen:['I grönt {0} % av tiden','In the green {0}% of the time'], timeLeft:['Tid kvar','Time left'], startG:['Starta','Start'], alarm:['Larm!','Alarm!'],
 breakers:['Elcentralen','The fuse box'], rooms:['Rummen','The rooms'], labelIt:['Märk säkringarna','Label the fuses'], labelsOk:['{0} av {1} säkringar rätt märkta','{0} of {1} fuses labelled correctly'], on:['Till','On'], off:['Från','Off'],
 week:['v.{0}','wk {0}'], ends:['Projektet blir klart vecka {0}','The project finishes in week {0}'], deadline:['Deadline: vecka {0}','Deadline: week {0}'], late:['{0} veckor sent','{0} weeks late'], onTime:['I tid!','On time!'], conflict:['Börjar innan {0} är klar','Starts before {0} is done'], unplaced:['Inte inlagt än','Not scheduled yet'], tasks:['Uppgifter','Tasks'],
 their:['Deras bud','Their offer'], yours:['Ditt bud','Your offer'], bid:['Lägg bud','Make an offer'], accept:['Ta deras bud','Accept their offer'], mood:['Säljarens humör','Seller\'s mood'], deal:['Affär!','Deal!'], walked:['Säljaren reste sig och gick.','The seller got up and left.'], saved:['Du sparade {0} % mot första budet','You saved {0}% on their first offer'], round:['Runda {0} av {1}','Round {0} of {1}'],
 weights:['Hur viktigt är...','How important is...'], score:['Poäng','Score'], choose:['Välj {0}','Choose {0}'], picked:['Du valde: {0}','You picked: {0}'],
 conc:['Koncentration','Concentration'], vol:['Volym','Volume'], stockL:['Stamlösning ({0} %)','Stock solution ({0}%)'], waterL:['Vatten','Water'], sendLab:['Skicka till analys','Send for analysis'], target:['Mål: {0} % ± {1}, minst {2} ml','Target: {0}% ± {1}, at least {2} ml'], inSpec:['Inom spec!','In spec!'], outSpec:['Utanför spec','Out of spec']
};
function S(ctx, k, a){ var s = (STR[k] || [k, k])[ctx.lang === 'en' ? 1 : 0]; if(a != null) [].concat(a).forEach(function(v, i){ s = s.split('{' + i + '}').join(v); }); return s; }
// phones: one card at a time and tapping only (css/overrides.css has the matching styles, same width)
function PH(){ return window.matchMedia('(max-width:719px)').matches; }
function shuffle(arr, seed){ var r = arr.slice(), s = seed || 7, i, k, t; for(i = r.length - 1; i > 0; i--){ s = s * 16807 % 2147483647; k = s % (i + 1); t = r[i]; r[i] = r[k]; r[k] = t; } return r; }
function fmt(X, v, d){ return (+v).toLocaleString(X.lang === 'en' ? 'en-GB' : 'sv-SE', {maximumFractionDigits:d == null ? 0 : d, minimumFractionDigits:d == null ? 0 : d}); }
G._S = S;

/* ---------- lanes: things arrive on a timer, sort them into urgency lanes ---------- */
G.lanes = function(el, c, X, done){
  var n = c.items.length, arrived = 2, place = {}, sel = null, revealed = false, hist = [];
  function draw(){
    var q = [], i; for(i = 0; i < arrived; i++) if(place[i] == null) q.push(i);
    var one = PH() && !revealed; if(one && sel == null && q.length) sel = q[0];
    var show = one ? (sel == null ? [] : [sel]) : q;
    var h = '<div class="lanes lanes-' + (c.theme || 'er') + (revealed ? ' rev' : '') + '"><div class="lq"><div class="lqh">' + X.icon(c.theme === 'radio' ? 'phone' : c.theme === 'pm' ? 'bolt' : 'people') + (c.qn ? X.esc(X.tx(c.qn)) : S(X, c.theme === 'radio' ? 'radio' : 'waiting')) + ' <b class="pill">' + q.length + '</b></div><div class="lqc">';
    h += show.length ? show.map(function(i){ return '<button type="button" class="tk' + (sel === i ? ' sel' : '') + (i === arrived - 1 && arrived > 2 && !one ? ' pop' : '') + '" data-i="' + i + '">' + X.esc(X.tx(c.items[i].t)) + '</button>'; }).join('') : '<p class="muted small">' + S(X, arrived < n ? 'nobody' : 'nobody') + '</p>';
    if(arrived < n) h += '<p class="muted small arr">' + S(X, 'more') + '</p>';
    h += '</div></div><div class="lgrid">' + c.lanes.map(function(L){
      var inl = Object.keys(place).filter(function(k){ return place[k] === L.id; });
      return '<button type="button" class="lane" data-l="' + L.id + '" style="--lc:' + L.c + '"><span class="lh">' + X.esc(X.tx(L.n)) + '</span>' + inl.map(function(k){ var it = c.items[k], pro = c.lanes.filter(function(z){ return z.id === it.a; })[0];
        return '<span class="pl' + (sel === +k ? ' sel' : '') + '" data-p="' + k + '">' + X.esc(X.tx(it.t)) + (revealed ? '<em class="' + (it.a === L.id ? 'ok' : 'df') + '">' + (it.a === L.id ? S(X, 'same') : S(X, 'pro') + ': ' + X.esc(X.tx(pro.n))) + '</em><small>' + X.esc(X.tx(it.k)) + '</small>' : '') + '</span>'; }).join('') + '</button>';
    }).join('') + '</div></div>';
    if(one && hist.length) h += '<div class="gact"><button type="button" class="btn" data-u>' + X.icon('undo') + S(X, 'undo') + '</button></div>';
    if(Object.keys(place).length === n && !revealed) h += '<div class="gact"><button type="button" class="btn pri" data-cmp>' + S(X, 'compare') + '</button></div>';
    el.innerHTML = h;
  }
  X.every(function(){ if(arrived < n){ arrived++; draw(); } }, c.every || 3000);
  el.onclick = function(e){
    if(revealed){ if(e.target.closest('[data-cmp]')) return; }
    if(e.target.closest('[data-u]')){ sel = hist.pop(); delete place[sel]; draw(); return; }
    var b = e.target.closest('[data-i]'); if(b){ sel = sel === +b.dataset.i ? null : +b.dataset.i; draw(); return; }
    var p = e.target.closest('[data-p]'), l = e.target.closest('[data-l]');
    if(l && !revealed){
      if(sel != null && !(p && +p.dataset.p === sel)){ if(place[sel] == null) hist.push(sel); place[sel] = l.dataset.l; sel = null; draw(); return; }
      if(p){ sel = sel === +p.dataset.p ? null : +p.dataset.p; draw(); return; }
      X.say(S(X, 'tapFirst'), 'think'); return; }
    if(e.target.closest('[data-cmp]')){ revealed = true; draw(); var same = c.items.filter(function(it, i){ return place[i] === it.a; }).length; done('<p class="big2">' + same + ' / ' + n + '</p><p>' + S(X, 'same') + '</p>'); }
  };
  el._dnd = {src:'.tk[data-i], .pl[data-p]', dst:'.lane[data-l]', drop:function(s, d){ if(revealed) return; var k = s.dataset.i != null ? +s.dataset.i : +s.dataset.p; if(place[k] == null) hist.push(k); place[k] = d.dataset.l; sel = null; draw(); }};
  draw();
};

/* ---------- clues: pick a few checks, then decide ---------- */
G.clues = function(el, c, X, done){
  var seen = [], phase = 0, pick = null;
  function draw(){
    var left = c.picks - seen.length;
    var h = '<div class="clues"><div class="cgrid">' + c.clues.map(function(k, i){ var on = seen.indexOf(i) >= 0;
      return '<button type="button" class="clue' + (on ? ' on' : '') + '" data-c="' + i + '"' + ((!on && (left <= 0 || phase)) ? ' disabled' : '') + '>' + X.icon(k.ic) + '<b>' + X.esc(X.tx(k.t)) + '</b>' + (on ? '<span>' + X.esc(X.tx(k.k)) + '</span>' : '') + '</button>'; }).join('') + '</div>';
    if(!phase) h += '<p class="muted small">' + S(X, 'picksLeft', left) + '</p>' + (seen.length ? '<div class="gact"><button type="button" class="btn pri" data-dx>' + S(X, 'decide') + '</button></div>' : '');
    else {
      h += '<h4 class="gh">' + S(X, 'whatIs') + '</h4><div class="opts2">' + c.dx.map(function(d, i){ var cls = pick == null ? '' : d.ok ? ' ok' : pick === i ? ' df' : ' dim';
        return '<button type="button" class="opt' + cls + '" data-d="' + i + '"' + (pick != null ? ' disabled' : '') + '>' + X.esc(X.tx(d.t)) + '</button>'; }).join('') + '</div>';
    }
    el.innerHTML = h + '</div>';
  }
  el.onclick = function(e){
    var b = e.target.closest('[data-c]'); if(b && !b.disabled){ var i = +b.dataset.c; if(seen.indexOf(i) < 0){ seen.push(i); if(seen.length >= c.picks) phase = 1; } draw(); return; }
    if(e.target.closest('[data-dx]')){ phase = 1; draw(); return; }
    b = e.target.closest('[data-d]');
    if(b && pick == null){ pick = +b.dataset.d; draw(); var ok = c.dx.filter(function(d){ return d.ok; })[0]; done('<p>' + (c.dxPro ? X.esc(X.tx(c.dxPro)) : S(X, 'dxPro')) + ' <b>' + X.esc(X.tx(ok.t)) + '</b></p>'); }
  };
  draw();
};

/* ---------- seats: seating plan puzzle with live rule checks ---------- */
G.seats = function(el, c, X, done){
  var seat = [null, null, null, null, null, null, null, null], sel = null, fin = false;
  var pairOf = function(i){ return Math.floor(i / 2); }, where = function(n){ return seat.indexOf(n); };
  function check(r){
    var a = where(r.a), b = r.b ? where(r.b) : -2;
    if(a < 0 || b === -1) return 0;
    if(r.k === 'apart') return pairOf(a) !== pairOf(b) ? 1 : -1;
    if(r.k === 'pair') return pairOf(a) === pairOf(b) ? 1 : -1;
    if(r.k === 'front') return a < 4 ? 1 : -1;
    if(r.k === 'door') return a === 3 || a === 7 ? 1 : -1;
    return 0;
  }
  function draw(){
    var bench = c.kids.filter(function(k){ return where(k) < 0; });
    var h = '<div class="seats"><div class="room"><div class="board">' + S(X, 'board') + '</div><div class="door">' + S(X, 'door') + '</div><div class="desks">';
    for(var i = 0; i < 8; i++){ h += (i % 2 === 0 ? '<div class="desk">' : '') + '<button type="button" class="seat' + (seat[i] ? ' full' : '') + (sel && sel === seat[i] ? ' sel' : '') + '" data-s="' + i + '">' + (seat[i] ? '<i class="kid k' + c.kids.indexOf(seat[i]) + '"></i>' + seat[i] : '') + '</button>' + (i % 2 ? '</div>' : ''); }
    h += '</div></div><div class="benchw"><span class="muted small">' + S(X, 'bench') + '</span><div class="bench">' + (bench.length ? bench.map(function(k){ return '<button type="button" class="kidb' + (sel === k ? ' sel' : '') + '" data-k="' + k + '"><i class="kid k' + c.kids.indexOf(k) + '"></i>' + k + '</button>'; }).join('') : '<span class="small">' + S(X, 'allSeated') + '</span>') + '</div></div>';
    var okN = 0;
    h += '<ul class="rules">' + c.rules.map(function(r){ var v = check(r); if(v === 1) okN++; return '<li class="' + (v === 1 ? 'ok' : v === -1 ? 'bad' : '') + '">' + X.icon(v === 1 ? 'check' : v === -1 ? 'x' : 'pen') + X.esc(X.tx(r.t)) + '</li>'; }).join('') + '</ul>';
    if(!bench.length && !fin) h += '<div class="gact"><button type="button" class="btn pri" data-fin>' + S(X, 'done') + '</button></div>';
    el.innerHTML = h + '</div>';
    return okN;
  }
  el.onclick = function(e){
    if(fin) return;
    var b = e.target.closest('[data-k]'); if(b){ sel = sel === b.dataset.k ? null : b.dataset.k; draw(); return; }
    b = e.target.closest('[data-s]');
    if(b){ var i = +b.dataset.s;
      if(sel){ var from = where(sel), prev = seat[i]; if(from >= 0) seat[from] = prev; else if(prev){ /* prev goes to bench */ } seat[i] = sel; sel = null; }
      else if(seat[i]) sel = seat[i];
      draw(); return; }
    if(e.target.closest('[data-fin]')){ fin = true; var ok = draw(); if(ok === c.rules.length) X.confetti(el); done('<p>' + S(X, 'rulesOk', [ok, c.rules.length]) + '</p>'); }
  };
  el._dnd = {src:'.kidb[data-k], .seat.full', dst:'.seat[data-s], .benchw', drop:function(s, d){ if(fin) return; var name = s.dataset.k || seat[+s.dataset.s]; if(!name) return; var from = where(name);
    if(d.dataset.s == null){ if(from >= 0) seat[from] = null; }
    else { var i = +d.dataset.s, prev = seat[i]; if(from >= 0) seat[from] = prev; seat[i] = name; }
    sel = null; draw(); }};
  draw();
};

/* ---------- attention: keep the class focused in real time ---------- */
G.attention = function(el, c, X, done){
  var N = 10, a = [], rate = [], cool = [], t = 0, run = false, over = false, sum = 0, ticks = 0, acd = {}, i;
  var colors = ['#ff8a1f', '#2f6bff', '#14b37d', '#ff4fa3', '#8b4dff', '#f5a300', '#00a6b8', '#ff5a4e', '#3a3f9e', '#a3231a'];
  for(i = 0; i < N; i++){ a[i] = 70 + (i * 13) % 25; rate[i] = 2.2 + (i * 7) % 5 * .9; cool[i] = 0; }
  function face(v){ return v > 60 ? 'up' : v > 30 ? 'mid' : 'low'; }
  function draw(){
    var h = '<div class="att"><div class="atop"><div><span class="muted small">' + S(X, 'focus') + '</span><div class="mbar"><i id="attbar"></i></div></div><div class="tleft"><span class="muted small">' + S(X, 'lessonLeft') + '</span><b id="atttime">' + c.secs + ' s</b></div></div><div class="kids">';
    for(i = 0; i < N; i++) h += '<button type="button" class="stu" data-u="' + i + '" style="--kc:' + colors[i] + '"><span class="head"><i class="ey"></i><i class="mo"></i></span><span class="ab"><i></i></span><em></em></button>';
    h += '</div><div class="acts">' + (run ? c.acts.map(function(x){ return '<button type="button" class="btn act" data-a="' + x.id + '">' + X.esc(X.tx(x.n)) + ' <small></small></button>'; }).join('') : (over ? '' : '<button type="button" class="btn pri" data-go>' + X.icon('play') + S(X, 'start') + '</button>')) + '</div></div>';
    el.innerHTML = h; upd();
  }
  function upd(){
    var avg = Math.round(a.reduce(function(x, y){ return x + y; }, 0) / N), bar = el.querySelector('#attbar'), tm = el.querySelector('#atttime');
    if(bar){ bar.style.width = avg + '%'; bar.style.background = avg > 60 ? '#14b37d' : avg > 35 ? '#f5a300' : '#ff5a4e'; }
    if(tm) tm.textContent = Math.ceil(Math.max(0, c.secs - t)) + ' s';
    el.querySelectorAll('.stu').forEach(function(b, k){ var f = face(a[k]); if(!b.classList.contains(f)){ b.classList.remove('up', 'mid', 'low'); b.classList.add(f); } b.querySelector('.ab i').style.width = a[k] + '%'; b.querySelector('em').textContent = a[k] <= 30 ? 'zzz' : a[k] > 80 ? '!' : ''; b.querySelector('em').className = a[k] > 80 ? 'hand' : ''; });
    el.querySelectorAll('[data-a]').forEach(function(b){ var w = Math.max(0, Math.ceil((acd[b.dataset.a] || 0) - t)); b.disabled = !!w; b.querySelector('small').textContent = w ? '(' + w + ' s)' : ''; });
  }
  X.every(function(){
    if(!run || over) return;
    t += .25; for(i = 0; i < N; i++) a[i] = Math.max(0, a[i] - rate[i] * .25 * (1 + t / c.secs));
    sum += a.reduce(function(x, y){ return x + y; }, 0) / N; ticks++;
    if(t >= c.secs){ over = true; run = false; draw(); done('<p class="big2">' + Math.round(sum / ticks) + ' %</p><p>' + S(X, 'avg', Math.round(sum / ticks)) + '</p>'); return; }
    upd();
  }, 250);
  el.onclick = function(e){
    if(e.target.closest('[data-go]')){ run = true; draw(); return; }
    if(!run) return;
    var b = e.target.closest('[data-u]');
    if(b){ var k = +b.dataset.u; if(cool[k] <= t){ a[k] = Math.min(100, a[k] + 45); cool[k] = t + 1.2; b.classList.remove('boop'); void b.offsetWidth; b.classList.add('boop'); upd(); } return; }
    b = e.target.closest('[data-a]');
    if(b && !b.disabled){ var x = c.acts.filter(function(q){ return q.id === b.dataset.a; })[0]; acd[x.id] = t + x.cd;
      if(x.boost === 'low3'){ a.map(function(v, j){ return [v, j]; }).sort(function(p, q){ return p[0] - q[0]; }).slice(0, 3).forEach(function(p){ a[p[1]] = Math.min(100, a[p[1]] + 40); }); }
      else { var add = x.boost === 'all30' ? 30 : 15; for(i = 0; i < N; i++) a[i] = Math.min(100, a[i] + add); }
      upd(); }
  };
  draw();
};

/* ---------- support: give each student the help that fits ---------- */
G.support = function(el, c, X, done){
  var given = {}, sel = null, fin = false;
  function draw(){
    var used = Object.keys(given).map(function(k){ return given[k]; });
    var h = '<div class="sup"><div class="supk">' + c.kids.map(function(k, i){ var g = given[i], fit = g ? g === k.a : null;
      return '<button type="button" class="kidc' + (fit === true ? ' fit' : fit === false ? ' nofit' : '') + '" data-k="' + i + '"><span class="av av' + i + '"><i class="ey"></i><i class="mo"></i></span><b>' + k.n + '</b><span class="small">' + X.esc(X.tx(k.t)) + '</span>' + (g ? '<span class="gv">' + X.icon(c.sup.filter(function(s){ return s.id === g; })[0].ic) + X.esc(X.tx(c.sup.filter(function(s){ return s.id === g; })[0].t)) + '</span><em>' + S(X, fit ? 'goodFit' : 'badFit') + '</em>' : '') + '</button>'; }).join('') + '</div>';
    h += '<div class="supc">' + c.sup.map(function(s){ return '<button type="button" class="chipb' + (sel === s.id ? ' sel' : '') + (used.indexOf(s.id) >= 0 ? ' used' : '') + '" data-s="' + s.id + '">' + X.icon(s.ic) + X.esc(X.tx(s.t)) + '</button>'; }).join('') + '</div>';
    if(used.length === c.kids.length && !fin) h += '<div class="gact"><button type="button" class="btn pri" data-fin>' + S(X, 'done') + '</button></div>';
    el.innerHTML = h + '</div>';
  }
  el.onclick = function(e){
    if(fin) return;
    var b = e.target.closest('[data-s]'); if(b){ sel = sel === b.dataset.s ? null : b.dataset.s; draw(); return; }
    b = e.target.closest('[data-k]');
    if(b){ if(!sel){ X.say(S(X, 'tapFirst'), 'think'); return; } var k = +b.dataset.k; Object.keys(given).forEach(function(q){ if(given[q] === sel) delete given[q]; }); given[k] = sel; sel = null; draw(); return; }
    if(e.target.closest('[data-fin]')){ fin = true; var ok = c.kids.filter(function(k, i){ return given[i] === k.a; }).length; if(ok === c.kids.length) X.confetti(el); draw(); done('<p class="big2">' + ok + ' / ' + c.kids.length + '</p>'); }
  };
  el._dnd = {src:'.chipb[data-s]', dst:'.kidc[data-k]', drop:function(s, d){ if(fin) return; var id = s.dataset.s, k = +d.dataset.k; Object.keys(given).forEach(function(q){ if(given[q] === id) delete given[q]; }); given[k] = id; sel = null; draw(); }};
  draw();
};

/* ---------- planner: fit cases into limited hours ---------- */
G.planner = function(el, c, X, done){
  var plan = [], fin = false;
  var used = function(){ return plan.reduce(function(s, id){ return s + c.items.filter(function(x){ return x.id === id; })[0].h; }, 0); };
  function draw(){
    var u = used(), h = '<div class="plan"><div class="pday"><div class="pdh"><b>' + S(X, 'yourDay') + '</b><span class="pill">' + S(X, 'hours', [u, c.hours]) + '</span></div><div class="slots" style="--n:' + c.hours + '">';
    var hr = 8;
    plan.forEach(function(id, i){ var x = c.items.filter(function(q){ return q.id === id; })[0]; h += '<button type="button" class="blk u' + x.u + '" data-r="' + i + '" style="grid-row:span ' + x.h + '"><small>' + (hr < 10 ? '0' : '') + hr + ':00</small>' + X.esc(X.tx(x.t)) + '</button>'; hr += x.h; });
    for(var k = u; k < c.hours; k++) h += '<div class="free"><small>' + (8 + k < 10 ? '0' : '') + (8 + k) + ':00</small></div>';
    h += '</div></div><div class="ptodo"><b>' + S(X, 'todo') + '</b>' + c.items.filter(function(x){ return plan.indexOf(x.id) < 0; }).map(function(x){ var fits = u + x.h <= c.hours;
      return '<button type="button" class="card2 u' + x.u + (fits ? '' : ' nofit') + '" data-a="' + x.id + '"' + (fin ? ' disabled' : '') + '><span class="pill">' + x.h + ' h</span>' + X.esc(X.tx(x.t)) + (fits ? '' : '<em>' + S(X, 'noRoom') + '</em>') + '</button>'; }).join('') + '</div></div>';
    if(plan.length && !fin) h += '<div class="gact"><button type="button" class="btn pri" data-fin>' + S(X, 'planned') + '</button></div>';
    el.innerHTML = h;
  }
  el.onclick = function(e){
    if(fin) return;
    var b = e.target.closest('[data-a]'); if(b){ var x = c.items.filter(function(q){ return q.id === b.dataset.a; })[0]; if(used() + x.h <= c.hours){ plan.push(x.id); draw(); } else { b.classList.add('shake'); } return; }
    b = e.target.closest('[data-r]'); if(b){ plan.splice(+b.dataset.r, 1); draw(); return; }
    if(e.target.closest('[data-fin]')){ fin = true; draw(); var out = c.items.filter(function(x){ return plan.indexOf(x.id) < 0; });
      done('<p>' + S(X, 'leftOut') + '</p><ul class="mini">' + out.map(function(x){ return '<li>' + X.esc(X.tx(x.t)) + '</li>'; }).join('') + '</ul>'); }
  };
  el._dnd = {src:'.card2[data-a], .blk[data-r]', dst:'.pday, .ptodo', drop:function(s, d){ if(fin) return;
    if(s.dataset.a != null && d.classList.contains('pday')){ var x = c.items.filter(function(q){ return q.id === s.dataset.a; })[0]; if(used() + x.h <= c.hours){ plan.push(x.id); draw(); } else X.say(S(X, 'noRoom'), 'think'); }
    else if(s.dataset.r != null && d.classList.contains('ptodo')){ plan.splice(+s.dataset.r, 1); draw(); } }};
  draw();
};

/* ---------- tram: drop each person at the stop with the right help ---------- */
G.tram = function(el, c, X, done){
  var at = {}, sel = null, ran = false;
  function draw(){
    var h = '<div class="tramg"><div class="onb"><b>' + X.icon('people') + S(X, 'onTram') + '</b><div class="pax">' + c.ppl.map(function(p, i){ return at[i] ? '' : '<button type="button" class="paxb' + (sel === i ? ' sel' : '') + '" data-p="' + i + '"><i class="kid k' + i + '"></i>' + X.esc(X.tx(p.t)) + '</button>'; }).join('') + '</div></div><div class="tline">';
    h += c.stops.map(function(s, si){ var here = Object.keys(at).filter(function(i){ return at[i] === s.id; });
      return '<button type="button" class="tstop' + (ran ? ' ran' : '') + '" data-s="' + s.id + '" style="--d:' + (si * .35) + 's"><span class="dot"></span><span class="sn">' + X.esc(X.tx(s.n)) + '</span>' + here.map(function(i){ var p = c.ppl[i], ok = p.a === s.id, right = c.stops.filter(function(z){ return z.id === p.a; })[0];
        return '<span class="got"><i class="kid k' + i + '"></i>' + X.esc(X.tx(p.t)) + (ran ? '<em class="' + (ok ? 'ok' : 'df') + '">' + (ok ? S(X, 'same') : S(X, 'pro') + ': ' + X.esc(X.tx(right.n))) + '</em>' : '') + '</span>'; }).join('') + '</button>'; }).join('');
    h += (ran ? '<div class="tramcar"></div>' : '') + '</div>';
    if(Object.keys(at).length === c.ppl.length && !ran) h += '<div class="gact"><button type="button" class="btn pri" data-go>' + X.icon('play') + S(X, 'go') + '</button></div>';
    el.innerHTML = h + '</div>';
  }
  el.onclick = function(e){
    if(ran) return;
    var b = e.target.closest('[data-p]'); if(b){ sel = +b.dataset.p; draw(); return; }
    b = e.target.closest('.got'); if(b){ var g = b.querySelector('.kid').className.match(/k(\d)/); if(g){ delete at[+g[1]]; sel = +g[1]; draw(); } return; }
    b = e.target.closest('[data-s]'); if(b){ if(sel == null){ X.say(S(X, 'tapFirst'), 'think'); return; } at[sel] = b.dataset.s; sel = null; draw(); return; }
    if(e.target.closest('[data-go]')){ ran = true; draw(); var ok = c.ppl.filter(function(p, i){ return at[i] === p.a; }).length; X.after(function(){ done('<p class="big2">' + ok + ' / ' + c.ppl.length + '</p><p>' + S(X, 'same') + '</p>'); }, 1600); }
  };
  el._dnd = {src:'.paxb[data-p], .got', dst:'.tstop[data-s], .onb', drop:function(s, d){ if(ran) return; var k = s.dataset.p != null ? +s.dataset.p : +((s.querySelector('.kid').className.match(/k(\d)/) || [])[1]); if(isNaN(k)) return;
    if(d.classList.contains('onb')) delete at[k]; else at[k] = d.dataset.s; sel = null; draw(); }};
  draw();
};

/* ---------- dialog: multi-round conversation with a live meter ---------- */
function faceSVG(v, price){
  var mood = price ? (v < 300 ? 0 : v < 330 ? 1 : 2) : (v < 35 ? 0 : v < 65 ? 1 : 2);
  var skin = price ? '#c98a5c' : '#e8b48a', red = !price && mood === 2;
  var mouth = mood === 0 ? 'M42 70 Q50 78 58 70' : mood === 1 ? 'M42 72 H58' : 'M42 74 Q50 66 58 74';
  var brow = mood === 2 ? 'M34 44 L46 48 M66 44 L54 48' : 'M34 46 L46 45 M54 45 L66 46';
  return '<svg viewBox="0 0 100 100" class="face' + (red ? ' hot' : '') + '"><circle cx="50" cy="56" r="34" fill="' + skin + '"/><path d="M18 44 Q20 16 50 16 Q80 16 82 44 Q70 30 50 30 Q30 30 18 44Z" fill="' + (price ? '#3a3f5c' : '#2a211a') + '"/>' + (red ? '<circle cx="32" cy="64" r="7" fill="#ff5a4e" opacity=".5"/><circle cx="68" cy="64" r="7" fill="#ff5a4e" opacity=".5"/><path d="M14 20 q4 -8 0 -14 M86 20 q-4 -8 0 -14" stroke="#9fb0bc" stroke-width="4" fill="none" stroke-linecap="round"/>' : '') + '<circle cx="40" cy="54" r="4" fill="#222"/><circle cx="60" cy="54" r="4" fill="#222"/><path d="' + brow + '" stroke="#222" stroke-width="3.5" stroke-linecap="round"/><path d="' + mouth + '" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>' + (price ? '<rect x="30" y="86" width="40" height="14" rx="4" fill="#ff8a1f"/>' : '') + '</svg>';
}
G.dialog = function(el, c, X, done){
  var r = 0, v = c.meter.start, log = [], fin = false, M = c.meter;
  // a new order each time it is played, so the place in the list never gives the best answer away
  var order = c.rounds.map(function(R){ return shuffle(R.o.map(function(_, i){ return i; }), 1 + Math.floor(Math.random() * 2147483645)); });
  var pct = function(){ return M.price ? (v - M.min) / (M.max - M.min) * 100 : v; };
  function draw(){
    var R = c.rounds[r], h = '<div class="dlg"><div class="dtop">' + faceSVG(v, M.price) + '<div class="dm"><span class="muted small">' + X.esc(X.tx(M.n)) + '</span><b class="mv">' + (M.price ? Math.round(v) + M.unit : Math.round(v) + ' %') + '</b><div class="mbar' + (M.price ? ' pr' : ' tp') + '"><i style="width:' + Math.max(3, Math.min(100, pct())) + '%"></i></div>' + (M.price ? '<span class="small muted">' + S(X, 'total', Math.round(v * 120).toLocaleString(X.lang === 'en' ? 'en-GB' : 'sv-SE')) + '</span>' : '<span class="small muted">' + X.esc(X.tx(M.lo)) + ' ↔ ' + X.esc(X.tx(M.hi)) + '</span>') + '</div></div>';
    h += '<div class="chat">' + log.map(function(x){ return '<p class="b ' + x[0] + '">' + X.esc(x[1]) + '</p>'; }).join('') + (!fin && R ? '<p class="b them">' + X.esc(X.tx(R.say)) + '</p>' : '') + '</div>';
    if(!fin && R) h += '<div class="opts2">' + order[r].map(function(i){ return '<button type="button" class="opt" data-o="' + i + '">' + X.esc(X.tx(R.o[i].t)) + '</button>'; }).join('') + '</div>';
    el.innerHTML = h + '</div>';
    var ch = el.querySelector('.chat'); if(ch) ch.scrollTop = ch.scrollHeight;
  }
  el.onclick = function(e){
    var b = e.target.closest('[data-o]'); if(!b || fin) return;
    var R = c.rounds[r], o = R.o[+b.dataset.o];
    log.push(['them', X.tx(R.say)], ['me', X.tx(o.t)], ['them', X.tx(o.r)]);
    v = M.price ? Math.max(M.min, v + o.d) : Math.max(0, Math.min(100, v + o.d));
    r++; if(o.end || r >= c.rounds.length) fin = true;
    draw();
    if(fin) done('<p class="big2">' + (M.price ? Math.round(v) + M.unit : Math.round(v) + ' %') + '</p><p>' + X.esc(X.tx(M.n)) + '</p>');
  };
  draw();
};

/* ---------- line: find and fix the bottleneck ---------- */
G.line = function(el, c, X, done){
  var tok = {}, left = c.tokens, fin = false;
  var cap = function(i){ return c.st[i].v + 15 * (tok[i] || 0); };
  function draw(){
    var caps = c.st.map(function(s, i){ return cap(i); }), out = Math.min.apply(null, caps), neck = caps.indexOf(out);
    var h = '<div class="linep"><div class="lout"><div><span class="muted small">' + S(X, 'output') + '</span><b class="big2">' + out + ' ' + S(X, 'perH') + '</b></div><span class="pill' + (out >= c.goal ? ' okp' : '') + '">' + (out >= c.goal ? S(X, 'reached') : S(X, 'goal', c.goal)) + '</span><span class="pill tokp' + (left > 0 && !fin ? ' can' : '') + '" data-tok>' + new Array(Math.max(0, left) + 1).join('<i></i>') + S(X, 'tokens', left) + '</span></div>';
    h += '<div class="belt" style="--sp:' + (4.5 - out / 25).toFixed(2) + 's"><div class="beltdots"></div>' + c.st.map(function(s, i){ var pile = i > 0 ? Math.max(0, Math.min(6, Math.round((Math.min.apply(null, caps.slice(0, i)) - caps[i]) / 5))) : 0;
      return '<button type="button" class="stn' + (i === neck ? ' neck' : '') + '" data-s="' + i + '"' + (fin ? ' disabled' : '') + '>' + (pile ? '<span class="pile">' + new Array(pile + 1).join('<i></i>') + '</span>' : '') + '<b>' + X.esc(X.tx(s.n)) + '</b><span class="cap">' + caps[i] + '</span><span class="small">' + S(X, 'perH') + '</span><span class="tokr">' + new Array((tok[i] || 0) + 1).join('<i></i>') + '</span>' + (i === neck ? '<em>' + S(X, 'neck') + '</em>' : '') + '</button>'; }).join('') + '</div>';
    h += '<div class="gact">' + (!fin ? '<button type="button" class="btn" data-reset>' + X.icon('undo') + S(X, 'reset') + '</button><button type="button" class="btn pri" data-fin>' + S(X, 'runLine') + '</button>' : '') + '</div></div>';
    el.innerHTML = h; return out;
  }
  el.onclick = function(e){
    if(fin) return;
    var b = e.target.closest('[data-s]'); if(b){ if(left > 0){ var i = +b.dataset.s; tok[i] = (tok[i] || 0) + 1; left--; var out = draw(); if(out >= c.goal) X.say(S(X, 'reached'), 'happy'); } else b.classList.add('shake'); return; }
    if(e.target.closest('[data-reset]')){ tok = {}; left = c.tokens; draw(); return; }
    if(e.target.closest('[data-fin]')){ fin = true; var o = draw(); if(o >= c.goal) X.confetti(el); done('<p class="big2">' + o + ' ' + S(X, 'perH') + '</p><p>' + S(X, 'goal', c.goal) + '</p>'); }
  };
  el._dnd = {src:'.tokp.can', dst:'.stn[data-s]', drop:function(s, d){ if(!fin) d.click(); }};
  draw();
};

/* ---------- circuit: rotate tiles to connect camera to screen ---------- */
G.circuit = function(el, c, X, done){
  var Wd = 5, Ht = 4, rot = function(m){ return ((m << 1) | (m >> 3)) & 15; };
  var path = {'0,1':10, '1,1':12, '1,2':3, '2,2':10, '3,2':9, '3,1':6, '4,1':12, '4,2':3};
  var types = [5, 3, 7, 3, 5, 3], grid = [], seed = 11, x, y, taps = 0, fin = false;
  var rnd = function(){ seed = seed * 16807 % 2147483647; return seed; };
  for(y = 0; y < Ht; y++){ grid[y] = []; for(x = 0; x < Wd; x++){ var want = path[x + ',' + y], m = want != null ? want : types[rnd() % types.length], k = 1 + rnd() % 3; for(var q = 0; q < k; q++) m = rot(m); grid[y][x] = {m:m, want:want}; } }
  function powered(){
    var on = {}, st = [[0, 1]], cell = grid[1][0];
    if(!(cell.m & 8)) return on;
    on['0,1'] = 1;
    var D = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]];
    while(st.length){ var p = st.pop(), m = grid[p[1]][p[0]].m;
      D.forEach(function(d){ var nx = p[0] + d[0], ny = p[1] + d[1]; if(!(m & d[2]) || nx < 0 || ny < 0 || nx >= Wd || ny >= Ht) return; if(on[nx + ',' + ny]) return; if(grid[ny][nx].m & d[3]){ on[nx + ',' + ny] = 1; st.push([nx, ny]); } }); }
    return on;
  }
  function tile(m, lit){
    var col = lit ? '#ffd23f' : 'rgba(255,255,255,.75)', s = '<svg viewBox="0 0 60 60"><rect x="2" y="2" width="56" height="56" rx="10" fill="' + (lit ? '#2f4fd6' : '#1d2b5a') + '"/>';
    if(m & 1) s += '<path d="M30 30 V0" stroke="' + col + '" stroke-width="12"/>';
    if(m & 2) s += '<path d="M30 30 H60" stroke="' + col + '" stroke-width="12"/>';
    if(m & 4) s += '<path d="M30 30 V60" stroke="' + col + '" stroke-width="12"/>';
    if(m & 8) s += '<path d="M30 30 H0" stroke="' + col + '" stroke-width="12"/>';
    return s + '<circle cx="30" cy="30" r="9" fill="' + col + '"/></svg>';
  }
  function draw(){
    var on = powered(), win = on['4,2'] && (grid[2][4].m & 2);
    var h = '<div class="circ"><div class="cwrap"><div class="cend src" style="top:' + (1.5 / Ht * 100) + '%">' + X.icon('eye') + '<span>' + S(X, 'camera') + '</span></div><div class="cgridw" style="--w:' + Wd + '">';
    for(y = 0; y < Ht; y++) for(x = 0; x < Wd; x++) h += '<button type="button" class="tile' + (on[x + ',' + y] ? ' lit' : '') + '" data-t="' + x + ',' + y + '" aria-label="tile">' + tile(grid[y][x].m, on[x + ',' + y]) + '</button>';
    h += '</div><div class="cend dst' + (win ? ' win' : '') + '" style="top:' + (2.5 / Ht * 100) + '%">' + X.icon('laptop') + '<span>' + S(X, 'screen') + '</span></div></div><div class="gact"><span class="muted small">' + S(X, 'taps', taps) + '</span>' + (!win && taps > 8 ? '<button type="button" class="btn" data-hint>' + S(X, 'hint') + '</button>' : '') + '</div></div>';
    el.innerHTML = h; return win;
  }
  el.onclick = function(e){
    if(fin) return;
    var b = e.target.closest('[data-t]');
    if(b){ var p = b.dataset.t.split(','); grid[+p[1]][+p[0]].m = rot(grid[+p[1]][+p[0]].m); taps++; if(draw()){ fin = true; X.confetti(el); X.say(S(X, 'connected'), 'happy'); done('<p>' + S(X, 'connected') + '</p><p class="muted small">' + S(X, 'taps', taps) + '</p>'); } return; }
    if(e.target.closest('[data-hint]')){ for(var k in path){ var q = k.split(','), g = grid[+q[1]][+q[0]]; if(g.m !== g.want){ g.m = g.want; break; } } if(draw()){ fin = true; done('<p>' + S(X, 'connected') + '</p>'); } }
  };
  draw();
};

/* ---------- bike: design trade-offs with a live drawing ---------- */
G.bike = function(el, c, X, done){
  var mat = 0, th = 3, gr = 1, fin = false, GR = [1, 3, 7];
  function calc(){
    var w = [16, 12.5, 8.5][mat] + th * .6 + gr * .4, p = [2200, 3400, 7600][mat] + th * 180 + [0, 600, 1300][gr], d = [3, 2.4, 1.8][mat] + th * .55;
    return {w:Math.round(w * 10) / 10, p:p, d:Math.min(5, Math.round(d * 2) / 2)};
  }
  function bikeSVG(r){
    var col = ['#5b6e8c', '#c7ccd6', '#22253a'][mat], sw = 3 + th * 1.6;
    return '<svg viewBox="0 0 300 170" class="bikes"><circle cx="70" cy="120" r="40" fill="none" stroke="#22253a" stroke-width="7"/><circle cx="230" cy="120" r="40" fill="none" stroke="#22253a" stroke-width="7"/><circle cx="70" cy="120" r="4" fill="#22253a"/><circle cx="230" cy="120" r="4" fill="#22253a"/><path d="M70 120 L120 60 L200 60 L150 120Z M120 60 L110 40 M200 60 L230 120 M200 60 L196 36" fill="none" stroke="' + col + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round"/><path d="M96 38 H124 M184 34 L212 32" stroke="#22253a" stroke-width="6" stroke-linecap="round"/>' + new Array(GR[gr] > 1 ? Math.min(4, Math.ceil(GR[gr] / 2)) + 1 : 2).join('.').split('').map(function(_, i){ return '<circle cx="150" cy="120" r="' + (14 - i * 3) + '" fill="none" stroke="#ffd23f" stroke-width="2.5"/>'; }).join('') + '<text x="150" y="20" text-anchor="middle" font-size="16" font-weight="700" font-family="Bricolage Grotesque,sans-serif" fill="currentColor">' + r.w + ' kg</text></svg>';
  }
  function voices(r){
    var en = X.lang === 'en', v = [];
    v.push(['Elin, 17', r.w <= 13 || GR[gr] >= 7 ? (en ? 'I live in Majorna. The hills are fine with this one.' : 'Jag bor i Majorna. Backarna funkar med den här.') : (en ? 'Too heavy for the hills. I\'m walking it up.' : 'För tung för backarna. Jag leder den uppför.'), r.w <= 13 || GR[gr] >= 7]);
    v.push(['Omar, 18', r.d >= 4 ? (en ? 'I drop it outside school every day. It survives.' : 'Jag slänger den utanför skolan varje dag. Den överlever.') : (en ? 'Feels flimsy. It won\'t last a winter of mine.' : 'Känns skör. Den klarar inte en vinter med mig.'), r.d >= 4]);
    v.push(['Ida, 16', r.p <= 5000 ? (en ? 'I can actually afford this.' : 'Den har jag faktiskt råd med.') : (en ? 'Over 5,000? My summer job doesn\'t pay that.' : 'Över 5 000? Mitt sommarjobb räcker inte.'), r.p <= 5000]);
    return v;
  }
  function seg(name, opts, cur){ return '<div class="seg" data-g="' + name + '">' + opts.map(function(o, i){ return '<button type="button" data-v="' + i + '" aria-pressed="' + (i === cur) + '"' + (fin ? ' disabled' : '') + '>' + o + '</button>'; }).join('') + '</div>'; }
  function draw(){
    var r = calc(), h = '<div class="bikeg"><div class="bpic">' + bikeSVG(r) + '<div class="bstats"><span><small>' + S(X, 'weight') + '</small><b>' + r.w + ' kg</b></span><span><small>' + S(X, 'price') + '</small><b class="' + (r.p > 5000 ? 'over' : '') + '">' + r.p.toLocaleString(X.lang === 'en' ? 'en-GB' : 'sv-SE') + ' kr</b></span><span><small>' + S(X, 'strength') + '</small><b>' + r.d + ' / 5</b></span></div></div><div class="bctl">';
    h += '<label class="lab">' + S(X, 'material') + '</label>' + seg('mat', [S(X, 'steel'), S(X, 'alu'), S(X, 'carbon')], mat);
    h += '<label class="lab" for="bth">' + S(X, 'tubes') + ' <b>' + th + '</b></label><input type="range" id="bth" min="1" max="5" step="1" value="' + th + '"' + (fin ? ' disabled' : '') + '>';
    h += '<label class="lab">' + S(X, 'gears') + '</label>' + seg('gr', ['1', '3', '7'], gr);
    h += '<h4 class="gh">' + S(X, 'testers') + '</h4><ul class="voices">' + voices(r).map(function(q){ return '<li class="' + (q[2] ? 'ok' : 'bad') + '"><b>' + q[0] + '</b>' + X.esc(q[1]) + '</li>'; }).join('') + '</ul>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn pri" data-fin>' + S(X, 'send') + '</button></div>';
    el.innerHTML = h + '</div></div>';
  }
  el.onclick = function(e){
    if(fin) return;
    var b = e.target.closest('[data-v]'); if(b){ var g = b.parentNode.dataset.g; if(g === 'mat') mat = +b.dataset.v; else gr = +b.dataset.v; draw(); return; }
    if(e.target.closest('[data-fin]')){ fin = true; var ok = voices(calc()).filter(function(q){ return q[2]; }).length; if(ok === 3) X.confetti(el); draw(); done('<p class="big2">' + ok + ' / 3</p><p>' + S(X, 'testers') + '</p>'); }
  };
  el.oninput = function(e){ if(e.target.id === 'bth'){ th = +e.target.value; draw(); var r = el.querySelector('#bth'); if(r) r.focus(); } };
  draw();
};

/* ---------- observe: look, then recall ---------- */
function streetScene(){
  return '<svg viewBox="0 0 360 200" class="obs"><defs><linearGradient id="ob" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f7a"/><stop offset="1" stop-color="#5b3cc4"/></linearGradient></defs><rect width="360" height="200" fill="url(#ob)"/><rect x="0" y="40" width="80" height="130" fill="#3a2f6e"/><rect x="250" y="30" width="110" height="140" fill="#2c2a5a"/>' + [14, 46, 266, 300, 334].map(function(x, i){ return '<rect x="' + x + '" y="' + (60 + i % 2 * 30) + '" width="16" height="18" fill="#ffd23f" opacity=".8"/>'; }).join('') +
   '<rect x="0" y="168" width="360" height="32" fill="#1a1d3a"/><rect x="96" y="92" width="150" height="66" rx="14" fill="#2f6bff"/><rect x="106" y="102" width="34" height="26" rx="4" fill="#9fd4ff"/><rect x="146" y="102" width="34" height="26" rx="4" fill="#9fd4ff"/><rect x="186" y="102" width="34" height="26" rx="4" fill="#9fd4ff"/><rect x="222" y="98" width="20" height="14" rx="3" fill="#111"/><text x="232" y="109" text-anchor="middle" font-size="11" font-weight="800" fill="#ffd23f" font-family="Figtree,sans-serif">6</text><path d="M96 86 H246" stroke="#888" stroke-width="2"/><circle cx="120" cy="160" r="8" fill="#111"/><circle cx="220" cy="160" r="8" fill="#111"/>' +
   '<path d="M282 168 V64" stroke="#9fb0bc" stroke-width="4"/><rect x="262" y="40" width="40" height="26" rx="5" fill="#fff"/><text x="282" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#1d2b5a" font-family="Figtree,sans-serif">21:40</text>' +
   '<g transform="translate(52 112)"><circle cx="0" cy="0" r="9" fill="#e8b48a"/><path d="M-11 12 Q0 4 11 12 L9 40 H-9Z" fill="#ff3b30"/><rect x="5" y="12" width="12" height="20" rx="4" fill="#111"/><path d="M-6 40 L-16 56 M6 40 L14 56" stroke="#1d2b5a" stroke-width="6" stroke-linecap="round"/><path d="M-11 16 L-22 30 M11 16 L18 26" stroke="#ff3b30" stroke-width="5" stroke-linecap="round"/><path d="M24 4 h14 M28 14 h12 M24 24 h14" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></g>' +
   '<g transform="translate(318 118)"><circle cx="0" cy="0" r="8" fill="#c98a5c"/><path d="M-10 11 Q0 4 10 11 L8 36 H-8Z" fill="#2f6bff"/><rect x="-24" y="26" width="18" height="10" rx="3" fill="#14b37d"/><path d="M-5 36 V50 M5 36 V50" stroke="#1d2b5a" stroke-width="5"/></g>' +
   '<text x="150" y="80" font-size="13" font-weight="800" fill="#fff" font-family="Figtree,sans-serif">Brunnsparken</text></svg>';
}
G.observe = function(el, c, X, done){
  var phase = 0, left = c.secs, q = 0, ans = [], picked = null;
  function draw(){
    var h = '<div class="obsg">';
    if(phase === 0) h += '<div class="obsw">' + streetScene() + '<div class="cnt"><i style="animation-duration:' + c.secs + 's"></i></div><p class="gh">' + S(X, 'look') + ' ' + Math.ceil(left) + '</p></div>';
    else {
      var Q = c.qs[q];
      h += '<div class="obsw hid"><span>?</span></div><p class="muted small">' + S(X, 'hidden') + '</p><h4 class="gh">' + (q + 1) + '/' + c.qs.length + ' · ' + X.esc(X.tx(Q.q)) + '</h4><div class="opts2 row">' + Q.o.map(function(o, i){ var cls = picked == null ? '' : i === Q.a ? ' ok' : i === picked ? ' df' : ' dim';
        return '<button type="button" class="opt' + cls + '" data-o="' + i + '"' + (picked != null ? ' disabled' : '') + '>' + X.esc(X.tx(o)) + '</button>'; }).join('') + '</div>';
      if(picked != null) h += '<p class="fbk">' + (picked === Q.a ? S(X, 'right') : S(X, 'wasIt', X.esc(X.tx(Q.o[Q.a])))) + '</p><div class="gact"><button type="button" class="btn pri" data-n>' + X.icon('next') + '</button></div>';
    }
    el.innerHTML = h + '</div>';
  }
  X.every(function(){ if(phase === 0){ left -= 1; if(left <= 0){ phase = 1; } draw(); } }, 1000);
  el.onclick = function(e){
    var b = e.target.closest('[data-o]'); if(b && picked == null){ picked = +b.dataset.o; ans.push(picked === c.qs[q].a); draw(); return; }
    if(e.target.closest('[data-n]')){ picked = null; q++; if(q >= c.qs.length){ var ok = ans.filter(Boolean).length; el.innerHTML = '<div class="obsg"><div class="obsw">' + streetScene() + '</div></div>'; done('<p class="big2">' + ok + ' / ' + c.qs.length + '</p><p>' + S(X, 'remembered', [ok, c.qs.length]) + '</p>'); } else draw(); }
  };
  draw();
};

/* ---------- timeline: put messy notes in order ---------- */
G.timeline = function(el, c, X, done){
  var order = shuffle(c.ev.map(function(_, i){ return i; }), 29), pick = [], fin = false;
  function draw(){
    if(PH() && !fin){
      el.innerHTML = '<div class="gtl"><div class="tords">' + order.map(function(i){ var k = pick.indexOf(i);
        return '<button type="button" class="tord' + (k >= 0 ? ' on' : '') + '" data-o="' + i + '" aria-pressed="' + (k >= 0) + '"><span class="n">' + (k >= 0 ? k + 1 : '') + '</span><span>' + X.esc(X.tx(c.ev[i])) + '</span></button>'; }).join('') + '</div>' +
        (pick.length === c.ev.length ? '<div class="gact"><button type="button" class="btn pri" data-f>' + S(X, 'compare') + '</button></div>' : '') + '</div>';
      return; }
    var h = '<div class="gtl"><ol class="rep">' + pick.map(function(i, k){ return '<li class="' + (fin ? (i === k ? 'ok' : 'df') : '') + '"' + (fin ? '' : ' data-pk="' + k + '"') + '><span class="n">' + (k + 1) + '</span><span>' + X.esc(X.tx(c.ev[i])) + '</span></li>'; }).join('') + (pick.length < c.ev.length ? '<li class="ph"><span class="n">' + (pick.length + 1) + '</span>...</li>' : '') + '</ol><div class="tnotes">' + order.filter(function(i){ return pick.indexOf(i) < 0; }).map(function(i, k){
      return '<button type="button" class="tnote" data-e="' + i + '" style="--r:' + ((k % 3) - 1) * 2 + 'deg">' + X.esc(X.tx(c.ev[i])) + '</button>'; }).join('') + '</div>';
    if(fin) h += '<div class="pro2"><b>' + S(X, 'pro') + '</b><ol>' + c.ev.map(function(e){ return '<li>' + X.esc(X.tx(e)) + '</li>'; }).join('') + '</ol></div>';
    else h += '<div class="gact">' + (pick.length ? '<button type="button" class="btn" data-u>' + X.icon('undo') + S(X, 'undo') + '</button>' : '') + (pick.length === c.ev.length ? '<button type="button" class="btn pri" data-f>' + S(X, 'compare') + '</button>' : '') + '</div>';
    el.innerHTML = h + '</div>';
  }
  el.onclick = function(e){
    if(fin) return;
    var o = e.target.closest('[data-o]'); if(o){ var at = pick.indexOf(+o.dataset.o); if(at >= 0) pick.splice(at, 1); else pick.push(+o.dataset.o); draw(); return; }
    var b = e.target.closest('[data-e]'); if(b){ pick.push(+b.dataset.e); draw(); return; }
    if(e.target.closest('[data-u]')){ pick.pop(); draw(); return; }
    if(e.target.closest('[data-f]')){ fin = true; draw(); var ok = pick.filter(function(i, k){ return i === k; }).length; done('<p>' + S(X, 'timelineOk', [ok, c.ev.length]) + '</p>'); }
  };
  el._dnd = {src:'.tnote[data-e], .rep li[data-pk]', dst:'.rep, .tnotes', drop:function(s, d, p){ if(fin) return;
    var from = s.dataset.pk != null ? +s.dataset.pk : -1, ev = from >= 0 ? pick[from] : +s.dataset.e;
    if(d.classList.contains('rep')){ var lis = [].slice.call(d.querySelectorAll('li[data-pk]')), at = lis.length, j;
      for(j = 0; j < lis.length; j++){ var r = lis[j].getBoundingClientRect(); if(p.y < r.top + r.height / 2){ at = j; break; } }
      if(from >= 0){ pick.splice(from, 1); if(from < at) at--; }
      pick.splice(at, 0, ev); }
    else if(from >= 0) pick.splice(from, 1);
    draw(); }};
  draw();
};

/* ---------- cafe: price, volume and waste with a live result ---------- */
G.cafe = function(el, c, X, done){
  var p = 30, b = 200, ad = 2, fin = false;
  function model(){
    var vis = Math.round(120 + 160 * (1 - Math.exp(-ad / 3))), rate = Math.max(.05, Math.min(.95, 1.25 - p / 32)), dem = Math.round(vis * rate), sold = Math.min(b, dem);
    return {vis:vis, dem:dem, sold:sold, left:b - sold, short:Math.max(0, dem - b), profit:sold * p - b * 6 - ad * 25};
  }
  function draw(){
    var m = model(), loc = X.lang === 'en' ? 'en-GB' : 'sv-SE';
    var crowd = '', i; for(i = 0; i < Math.round(m.vis / 14); i++) crowd += '<i style="--x:' + (i * 37 % 100) + '%;--y:' + (i * 23 % 60) + '%;--c:' + ['#ff5a4e', '#2f6bff', '#14b37d', '#ff4fa3', '#8b4dff', '#ff8a1f'][i % 6] + '"></i>';
    var buns = ''; for(i = 0; i < Math.min(24, Math.round(m.left / 8)); i++) buns += '<i></i>';
    var h = '<div class="cafeg"><div class="cview"><div class="crowd">' + crowd + '</div><div class="counter"><span class="buns">' + buns + '</span></div><div class="ctag ' + (m.profit >= 0 ? 'pos' : 'neg') + '"><small>' + S(X, m.profit >= 0 ? 'profit' : 'loss') + '</small><b>' + m.profit.toLocaleString(loc) + ' kr</b></div></div>';
    h += '<div class="cnums"><span><small>' + S(X, 'visitors') + '</small><b>' + m.vis + '</b></span><span><small>' + S(X, 'sold') + '</small><b>' + m.sold + '</b></span><span><small>' + S(X, 'waste') + '</small><b class="' + (m.left > 30 ? 'over' : '') + '">' + m.left + '</b></span></div>' + (m.short ? '<p class="warn">' + S(X, 'short', m.short) + '</p>' : '');
    h += '<div class="ctl"><label class="lab" for="cp">' + S(X, 'pricePer') + ' <b>' + p + ' kr</b></label><input type="range" id="cp" min="10" max="40" step="1" value="' + p + '"' + (fin ? ' disabled' : '') + '><label class="lab" for="cb">' + S(X, 'baked') + ' <b>' + b + '</b></label><input type="range" id="cb" min="50" max="300" step="10" value="' + b + '"' + (fin ? ' disabled' : '') + '><label class="lab" for="ca">' + S(X, 'posters') + ' <b>' + ad + '</b></label><input type="range" id="ca" min="0" max="10" step="1" value="' + ad + '"' + (fin ? ' disabled' : '') + '></div>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn pri" data-f>' + S(X, 'lock') + '</button></div>';
    el.innerHTML = h + '</div>';
  }
  el.oninput = function(e){ var id = e.target.id; if(id === 'cp') p = +e.target.value; else if(id === 'cb') b = +e.target.value; else if(id === 'ca') ad = +e.target.value; else return; draw(); var r = el.querySelector('#' + id); if(r) r.focus(); };
  el.onclick = function(e){ if(!fin && e.target.closest('[data-f]')){ fin = true; var m = model(); if(m.profit > 1500) X.confetti(el); draw(); done('<p class="big2">' + m.profit.toLocaleString(X.lang === 'en' ? 'en-GB' : 'sv-SE') + ' kr</p><p>' + S(X, m.profit >= 0 ? 'profit' : 'loss') + '</p>'); } };
  draw();
};

/* ---------- receipts: approve or question, one at a time ---------- */
G.receipts = function(el, c, X, done){
  var i = 0, dec = [], loc = X.lang === 'en' ? 'en-GB' : 'sv-SE';
  var sum = function(v){ return c.rc.reduce(function(s, r, k){ return s + (dec[k] === v ? r.a : 0); }, 0); };
  function draw(fly){
    var h = '<div class="rcg"><div class="rtot"><span class="pill okp">' + S(X, 'approvedSum', sum(1).toLocaleString(loc)) + '</span><span class="pill bad">' + S(X, 'questionedSum', sum(0).toLocaleString(loc)) + '</span></div>';
    if(i < c.rc.length){ var r = c.rc[i];
      h += '<div class="rstack"><div class="rcpt' + (fly ? ' fly' + fly : '') + '"><small>' + S(X, 'receiptN', [i + 1, c.rc.length]) + '</small><b>' + X.esc(X.tx(r.t)) + '</b><span class="amt">' + r.a.toLocaleString(loc) + ' kr</span><span class="bar">||| || |||| | ||</span></div></div><div class="gact two"><button type="button" class="btn no" data-d="0">' + X.icon('x') + S(X, 'question') + '</button><button type="button" class="btn yes" data-d="1">' + X.icon('check') + S(X, 'approve') + '</button></div>';
    } else {
      h += '<ul class="rlist">' + c.rc.map(function(r, k){ var same = dec[k] === r.ok; return '<li class="' + (same ? 'ok' : 'df') + '"><b>' + X.esc(X.tx(r.t)) + '</b><span>' + r.a.toLocaleString(loc) + ' kr</span><em>' + (same ? S(X, 'same') : S(X, 'pro') + ': ' + S(X, r.ok ? 'approve' : 'question')) + '</em><small>' + X.esc(X.tx(r.k)) + '</small></li>'; }).join('') + '</ul>';
    }
    el.innerHTML = h + '</div>';
  }
  el.onclick = function(e){
    var b = e.target.closest('[data-d]'); if(!b || i >= c.rc.length) return;
    dec[i] = +b.dataset.d; var dir = dec[i] ? 'r' : 'l'; i++;
    if(i >= c.rc.length){ draw(); var ok = c.rc.filter(function(r, k){ return dec[k] === r.ok; }).length; done('<p class="big2">' + ok + ' / ' + c.rc.length + '</p><p>' + S(X, 'same') + '</p>'); }
    else { draw(dir); X.after(function(){ var r = el.querySelector('.rcpt'); if(r) r.classList.remove('fly' + dir); }, 20); }
  };
  el._dnd = {src:'.rcpt', dst:'[data-d]', drop:function(s, d){ d.click(); }};
  draw();
};

/* ---------- survey: find leading questions and fix them ---------- */
G.survey = function(el, c, X, done){
  var fixed = {}, open = null, msg = null, fin = false, badN = c.qs.filter(function(q){ return q.bad; }).length;
  function draw(){
    var good = c.qs.length - badN + Object.keys(fixed).length, pct = Math.round(good / c.qs.length * 100);
    var h = '<div class="svy"><div class="svm"><span class="muted small">' + (c.meterN ? X.esc(X.tx(c.meterN)) : S(X, 'neutral')) + '</span><div class="mbar"><i style="width:' + pct + '%;background:' + (pct === 100 ? '#14b37d' : '#8b4dff') + '"></i></div><b>' + pct + ' %</b></div><ol class="qs">';
    h += c.qs.map(function(q, i){ var f = fixed[i] != null;
      var row = '<li><button type="button" class="q' + (f ? ' fx' : '') + (open === i ? ' op' : '') + '" data-q="' + i + '"' + (f || fin ? ' disabled' : '') + '>' + (f ? '<s>' + X.esc(X.tx(q.t)) + '</s><span>' + X.esc(X.tx(q.fix[q.ok])) + '</span><em>' + S(X, 'fixed') + '</em>' : X.esc(X.tx(q.t))) + '</button>';
      if(open === i && q.bad) row += '<div class="fixp"><p><b>' + S(X, 'whyBad') + '</b> ' + X.esc(X.tx(q.bad)) + '</p><p class="small muted">' + S(X, 'pickBetter') + '</p>' + q.fix.map(function(fx, k){ return '<button type="button" class="opt" data-f="' + k + '">' + X.esc(X.tx(fx)) + '</button>'; }).join('') + (msg ? '<p class="fbk">' + msg + '</p>' : '') + '</div>';
      if(open === i && !q.bad) row += '<p class="fbk">' + (c.okT ? X.esc(X.tx(c.okT)) : S(X, 'isOk')) + '</p>';
      return row + '</li>'; }).join('') + '</ol>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn' + (pct === 100 ? ' pri' : '') + '" data-done>' + S(X, 'done') + '</button></div>';
    el.innerHTML = h + '</div>'; return pct;
  }
  el.onclick = function(e){
    if(fin) return;
    var b = e.target.closest('[data-f]');
    if(b){ var q = c.qs[open], k = +b.dataset.f; if(k === q.ok){ fixed[open] = k; open = null; msg = null; var pct = draw(); if(pct === 100){ X.confetti(el); fin = true; draw(); done('<p class="big2">100 %</p><p>' + (c.meterN ? X.esc(X.tx(c.meterN)) : S(X, 'neutral')) + '</p>'); } } else { msg = (c.badT ? X.esc(X.tx(c.badT)) : S(X, 'stillLeads')); draw(); } return; }
    b = e.target.closest('[data-q]'); if(b){ var i = +b.dataset.q; open = open === i ? null : i; msg = null; draw(); return; }
    if(e.target.closest('[data-done]')){ fin = true; var p2 = draw(); done('<p class="big2">' + p2 + ' %</p><p>' + (c.meterN ? X.esc(X.tx(c.meterN)) : S(X, 'neutral')) + '</p>'); }
  };
  draw();
};

/* ---------- nudge: arrange the canteen line ---------- */
G.nudge = function(el, c, X, done){
  var at = {}, on = {}, sel = null, fin = false;
  function score(){ var s = c.base; c.food.forEach(function(f){ if(at[f.id]) s += f.v[at[f.id]]; }); c.tog.forEach(function(t){ if(on[t.id]) s += t.v; }); return Math.max(0, Math.min(100, s)); }
  function draw(){
    var v = score(), h = '<div class="ndg"><div class="ndm"><span class="muted small">' + S(X, 'veg') + '</span><b class="big2">' + v + ' %</b><div class="mbar"><i style="width:' + v + '%;background:#14b37d"></i></div></div>';
    h += '<p class="muted small">' + S(X, 'place') + '</p><div class="food">' + c.food.filter(function(f){ return !at[f.id]; }).map(function(f){ return '<button type="button" class="chipb' + (sel === f.id ? ' sel' : '') + '" data-f="' + f.id + '">' + X.icon(f.ic) + X.esc(X.tx(f.n)) + '</button>'; }).join('') + '</div>';
    h += '<div class="qline">' + c.slots.map(function(s){ var f = c.food.filter(function(q){ return at[q.id] === s.id; })[0];
      return '<button type="button" class="qslot' + (f ? ' full' : '') + '" data-s="' + s.id + '"' + (fin ? ' disabled' : '') + '><small>' + X.esc(X.tx(s.n)) + '</small>' + (f ? X.icon(f.ic) + '<b>' + X.esc(X.tx(f.n)) + '</b>' : '<span>+</span>') + '</button>'; }).join('') + '</div>';
    h += '<h4 class="gh">' + S(X, 'signs') + '</h4><div class="togs">' + c.tog.map(function(t){ return '<button type="button" class="tog" data-t="' + t.id + '" aria-pressed="' + !!on[t.id] + '"' + (fin ? ' disabled' : '') + '><i></i>' + X.esc(X.tx(t.n)) + '</button>'; }).join('') + '</div>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn pri" data-done>' + S(X, 'done') + '</button></div>';
    el.innerHTML = h + '</div>'; return v;
  }
  el.onclick = function(e){
    if(fin) return;
    var b = e.target.closest('[data-f]'); if(b){ sel = b.dataset.f; draw(); return; }
    b = e.target.closest('[data-s]');
    if(b){ var sid = b.dataset.s, cur = c.food.filter(function(q){ return at[q.id] === sid; })[0];
      if(sel){ if(cur) delete at[cur.id]; at[sel] = sid; sel = null; } else if(cur){ delete at[cur.id]; sel = cur.id; }
      draw(); return; }
    b = e.target.closest('[data-t]'); if(b){ on[b.dataset.t] = !on[b.dataset.t]; draw(); return; }
    if(e.target.closest('[data-done]')){ fin = true; var v = draw(); if(v >= 55) X.confetti(el); done('<p class="big2">' + c.base + ' % ' + S(X, 'tto') + ' ' + v + ' %</p><p>' + S(X, 'veg') + '</p>'); }
  };
  el._dnd = {src:'.food .chipb[data-f], .qslot.full', dst:'.qslot[data-s], .food', drop:function(s, d){ if(fin) return;
    var id = s.dataset.f, from = null;
    if(id == null){ from = s.dataset.s; var f0 = c.food.filter(function(q){ return at[q.id] === from; })[0]; if(!f0) return; id = f0.id; }
    if(d.classList.contains('food')) delete at[id];
    else { var sid = d.dataset.s; if(sid !== from){ var cur = c.food.filter(function(q){ return at[q.id] === sid; })[0]; if(cur){ if(from) at[cur.id] = from; else delete at[cur.id]; } at[id] = sid; } }
    sel = null; draw(); }};
  draw();
};

/* ---------- affinity: sort sticky notes into themes ---------- */
G.affinity = function(el, c, X, done){
  var at = {}, sel = null, fin = false;
  function draw(){
    var left = c.notes.map(function(_, i){ return i; }).filter(function(i){ return at[i] == null; });
    var h = '<div class="aff"><div class="apile"><span class="muted small">' + S(X, 'notes') + ': ' + left.length + '</span><div class="anotes">' + left.map(function(i, k){ return '<button type="button" class="sticky' + (sel === i ? ' sel' : '') + '" data-n="' + i + '" style="--r:' + ((k % 3) - 1) * 3 + 'deg">' + X.esc(X.tx(c.notes[i].t)) + '</button>'; }).join('') + '</div></div><div class="apiles">';
    var counts = {}; c.piles.forEach(function(p){ counts[p.id] = 0; }); Object.keys(at).forEach(function(i){ counts[at[i]]++; });
    h += c.piles.map(function(p){ return '<button type="button" class="pile2" data-p="' + p.id + '" style="--pc:' + p.c + '"><b>' + X.esc(X.tx(p.n)) + '</b><span class="pill">' + counts[p.id] + '</span><span class="minis">' + Object.keys(at).filter(function(i){ return at[i] === p.id; }).map(function(i){ return '<i class="' + (fin ? (c.notes[i].a === p.id ? 'ok' : 'df') : '') + '" title="' + X.esc(X.tx(c.notes[i].t)) + '"></i>'; }).join('') + '</span></button>'; }).join('') + '</div>';
    if(fin) h += '<div class="pro2"><b>' + S(X, 'researcher') + '</b>' + c.piles.map(function(p){ return '<p><b style="color:inherit">' + X.esc(X.tx(p.n)) + ':</b> ' + c.notes.filter(function(n){ return n.a === p.id; }).map(function(n){ return X.esc(X.tx(n.t)); }).join(' ') + '</p>'; }).join('') + '</div>';
    else if(!left.length) h += '<div class="gact"><button type="button" class="btn pri" data-done>' + S(X, 'done') + '</button></div>';
    el.innerHTML = h + '</div>'; return counts;
  }
  el.onclick = function(e){
    if(fin) return;
    var b = e.target.closest('[data-n]'); if(b){ sel = +b.dataset.n; draw(); return; }
    b = e.target.closest('[data-p]'); if(b){ if(sel == null){ X.say(S(X, 'tapFirst'), 'think'); return; } at[sel] = b.dataset.p; sel = null; draw(); return; }
    if(e.target.closest('[data-done]')){ fin = true; var cn = draw(), top = c.piles.slice().sort(function(a, b2){ return cn[b2.id] - cn[a.id]; })[0]; done('<p>' + S(X, 'biggest', X.esc(X.tx(top.n))) + '</p>'); }
  };
  el._dnd = {src:'.sticky[data-n]', dst:'.pile2[data-p]', drop:function(s, d){ if(fin) return; at[+s.dataset.n] = d.dataset.p; sel = null; draw(); }};
  draw();
};

/* ---------- more engines (same contract). Anything that moves between places also gets el._dnd so it can be dragged (tap-to-place stays as the fallback) ---------- */
/* ---------- bins: sort cards into labelled boxes (optional capacity), then compare ---------- */
G.bins = function(el, c, X, done){
  var n = c.items.length, at = {}, sel = null, rev = false, hist = [], order = shuffle(c.items.map(function(_, i){ return i; }), c.seed || 11);
  function cnt(b){ return Object.keys(at).filter(function(k){ return at[k] === b; }).length; }
  function card(i, inBin){ var it = c.items[i], pro = rev && c.bins.filter(function(b){ return b.id === it.a; })[0];
    return '<button type="button" class="bnc' + (sel === i ? ' sel' : '') + (rev ? (at[i] === it.a ? ' ok' : ' df') : '') + '" data-i="' + i + '"' + (rev ? ' disabled' : '') + '>' + (it.ic ? X.icon(it.ic) : '') + '<span>' + X.esc(X.tx(it.t)) + '</span>' + (rev ? '<em>' + (at[i] === it.a ? S(X, 'same') : S(X, 'pro') + ': ' + X.esc(X.tx(pro.n))) + '</em>' + (it.k ? '<small>' + X.esc(X.tx(it.k)) + '</small>' : '') : '') + '</button>'; }
  function draw(){
    var pool = order.filter(function(i){ return at[i] == null; }), one = PH() && !rev;
    if(one && sel == null && pool.length) sel = pool[0];
    var show = one ? (sel == null ? [] : [sel]) : pool;
    var h = '<div class="bng' + (rev ? ' rev' : '') + '"><div class="bnpool"><div class="lqh">' + X.icon('cards') + S(X, 'pool') + ' <b class="pill">' + pool.length + '</b></div><div class="bnpc">' + (show.length ? show.map(function(i){ return card(i); }).join('') : '<p class="muted small">✓</p>') + '</div></div>';
    h += '<div class="bnbins" style="--n:' + c.bins.length + '">' + c.bins.map(function(b){ var k = cnt(b.id);
      return '<div class="bnb" role="button" tabindex="0" data-b="' + b.id + '" style="--bc:' + b.c + '"><div class="bnh"><b>' + X.esc(X.tx(b.n)) + '</b>' + (b.cap ? '<span class="pill' + (k >= b.cap ? ' full' : '') + '">' + k + '/' + b.cap + '</span>' : '') + '</div>' + (b.d ? '<small class="muted">' + X.esc(X.tx(b.d)) + '</small>' : '') + Object.keys(at).filter(function(i){ return at[i] === b.id; }).map(function(i){ return card(+i, 1); }).join('') + '</div>'; }).join('') + '</div></div>';
    if(one && hist.length) h += '<div class="gact"><button type="button" class="btn" data-u>' + X.icon('undo') + S(X, 'undo') + '</button></div>';
    if(Object.keys(at).length === n && !rev) h += '<div class="gact"><button type="button" class="btn pri" data-cmp>' + S(X, 'compare') + '</button></div>';
    el.innerHTML = h;
  }
  function drop(i){ delete at[i]; hist = hist.filter(function(x){ return x !== i; }); }
  function put(i, b, on){ var B0 = c.bins.filter(function(x){ return x.id === b; })[0];
    // phones: a full box swaps: the card you tapped (or its only card) goes back on top
    if(PH() && B0.cap && cnt(b) >= B0.cap && at[i] !== b){ var out = on != null ? on : B0.cap === 1 ? +Object.keys(at).filter(function(k){ return at[k] === b; })[0] : null; if(out != null){ drop(out); if(at[i] == null) hist.push(i); at[i] = b; sel = out; draw(); return; } }
    if(B0.cap && cnt(b) >= B0.cap && at[i] !== b){ X.say(S(X, 'full'), 'shock'); return; } if(at[i] == null) hist.push(i); at[i] = b; sel = null; draw(); }
  el.onclick = function(e){
    if(rev) return;
    if(e.target.closest('[data-cmp]')){ rev = true; draw(); var same = c.items.filter(function(it, i){ return at[i] === it.a; }).length; if(same === n) X.confetti(el); done('<p class="big2">' + same + ' / ' + n + '</p><p>' + S(X, 'same') + '</p>'); return; }
    if(e.target.closest('[data-u]')){ sel = hist.pop(); delete at[sel]; draw(); return; }
    var b = e.target.closest('[data-i]'), bin = e.target.closest('[data-b]');
    if(b && !(bin && sel != null && +b.dataset.i !== sel)){ sel = sel === +b.dataset.i ? null : +b.dataset.i; draw(); return; }
    if(bin){ if(sel == null){ X.say(S(X, 'tapFirst'), 'think'); return; } put(sel, bin.dataset.b, b ? +b.dataset.i : null); }
  };
  el.onkeydown = function(e){ var bin = e.target.closest && e.target.closest('[data-b]'); if(bin && (e.key === 'Enter' || e.key === ' ') && sel != null){ e.preventDefault(); put(sel, bin.dataset.b); } };
  el._dnd = {src:'.bnc[data-i]', dst:'.bnb[data-b], .bnpool', drop:function(s, d){ if(rev) return; var i = +s.dataset.i; if(d.classList.contains('bnpool')){ drop(i); sel = null; draw(); return; } put(i, d.dataset.b); }};
  draw();
};
/* ---------- spot: tap the dodgy bits in a document ---------- */
G.spot = function(el, c, X, done){
  var tapped = {}, fin = false, bad = c.doc.map(function(s, i){ return s.bad ? i : -1; }).filter(function(i){ return i >= 0; }), msg = '';
  function draw(){
    var got = bad.filter(function(i){ return tapped[i]; }).length;
    var h = '<div class="spg"><div class="sphead"><span>' + X.icon('eye') + S(X, 'found', [got, bad.length]) + '</span><div class="mbar"><i style="width:' + (got / bad.length * 100) + '%"></i></div></div><div class="spdoc' + (c.paper ? ' ' + c.paper : '') + '">' + (c.title ? '<h4>' + X.esc(X.tx(c.title)) + '</h4>' : '');
    h += c.doc.map(function(sg, i){ var t = sg.t || sg, br = sg.br ? '<br>' : '';
      if(sg.br === 2) return '<p class="spp">' + X.esc(X.tx(t)) + '</p>';
      var cls = tapped[i] ? (sg.bad ? ' hit' : ' miss') : fin && sg.bad ? ' gone' : '';
      return br + '<span class="sps' + cls + '" role="button" tabindex="0" data-s="' + i + '">' + X.esc(X.tx(t)) + '</span> ' + ((tapped[i] || fin) && sg.bad ? '<span class="spwhy">' + X.esc(X.tx(sg.why)) + '</span> ' : ''); }).join('') + '</div>';
    if(msg) h += '<p class="fbk">' + msg + '</p>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn' + (got === bad.length ? ' pri' : '') + '" data-f>' + S(X, 'doneBtn') + '</button></div>';
    el.innerHTML = h + '</div>'; return got;
  }
  function tap(i){ if(fin || tapped[i]) return; tapped[i] = 1; var sg = c.doc[i]; msg = sg.bad ? '' : S(X, 'okSeg'); var got = draw(); if(got === bad.length){ fin = true; X.confetti(el); draw(); done('<p class="big2">' + got + ' / ' + bad.length + '</p><p>' + S(X, 'found', [got, bad.length]) + '</p>'); } }
  el.onclick = function(e){ var s = e.target.closest('[data-s]'); if(s){ tap(+s.dataset.s); return; }
    if(!fin && e.target.closest('[data-f]')){ fin = true; msg = ''; var got = draw(); done('<p class="big2">' + got + ' / ' + bad.length + '</p><p>' + S(X, 'found', [got, bad.length]) + '</p>'); } };
  el.onkeydown = function(e){ var s = e.target.closest && e.target.closest('[data-s]'); if(s && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); tap(+s.dataset.s); } };
  draw();
};
/* ---------- pack: fit the right things in a bag with limited space ---------- */
G.pack = function(el, c, X, done){
  var inb = {}, fin = false;
  function used(){ return Object.keys(inb).reduce(function(a, k){ return a + c.items[k].w; }, 0); }
  function chip(i){ var it = c.items[i], cls = fin ? (it.need ? (inb[i] ? ' ok' : ' df') : it.junk && inb[i] ? ' df' : '') : '';
    return '<button type="button" class="pki' + cls + '" data-i="' + i + '"' + (fin ? ' disabled' : '') + '>' + X.icon(it.ic || 'star') + '<span>' + X.esc(X.tx(it.t)) + '</span><b>' + it.w + '</b></button>'; }
  function draw(){
    var u = used(), pct = Math.min(100, u / c.cap * 100);
    var h = '<div class="pkg"><div class="pkshelf"><div class="lqh">' + X.icon('grid') + S(X, 'shelf') + '</div><div class="pkc">' + c.items.map(function(_, i){ return inb[i] ? '' : chip(i); }).join('') + '</div></div>';
    h += '<div class="pkbag" data-bag><div class="lqh">' + X.icon('home') + X.esc(X.tx(c.bag || {sv:'Väskan', en:'The bag'})) + '</div><div class="pkmeter"><i style="width:' + pct + '%;background:' + (u > c.cap * .9 ? '#ef5f50' : '#14b37d') + '"></i><span>' + S(X, 'cap', [u, c.cap, X.tx(c.unit)]) + '</span></div><div class="pkc">' + c.items.map(function(_, i){ return inb[i] ? chip(i) : ''; }).join('') + '</div></div></div>';
    if(fin){ var miss = c.items.filter(function(it, i){ return it.need && !inb[i]; }), junk = c.items.filter(function(it, i){ return it.junk && inb[i]; });
      h += '<div class="pro2">' + (miss.length ? '<p><b>' + S(X, 'forgot') + '</b> ' + miss.map(function(it){ return X.esc(X.tx(it.t)) + (it.k ? ': ' + X.esc(X.tx(it.k)) : ''); }).join('; ') + '</p>' : '') + (junk.length ? '<p><b>' + S(X, 'extra') + '</b> ' + junk.map(function(it){ return X.esc(X.tx(it.t)) + (it.k ? ': ' + X.esc(X.tx(it.k)) : ''); }).join('; ') + '</p>' : '') + '</div>'; }
    else h += '<div class="gact"><button type="button" class="btn pri" data-f>' + X.esc(X.tx(c.btn || {sv:'Packa klart', en:'Done packing'})) + '</button></div>';
    el.innerHTML = h;
  }
  function toggle(i, into){ if(fin) return; if(into == null) into = !inb[i]; if(into){ if(inb[i]) return; if(used() + c.items[i].w > c.cap){ X.say(S(X, 'tooMuch'), 'shock'); return; } inb[i] = 1; } else delete inb[i]; draw(); }
  el.onclick = function(e){ var b = e.target.closest('[data-i]'); if(b){ toggle(+b.dataset.i); return; }
    if(!fin && e.target.closest('[data-f]')){ fin = true; draw(); var nd = c.items.filter(function(it){ return it.need; }).length, got = c.items.filter(function(it, i){ return it.need && inb[i]; }).length; if(got === nd) X.confetti(el); done('<p class="big2">' + got + ' / ' + nd + '</p><p>' + S(X, 'essentials', [got, nd]) + '</p>'); } };
  el._dnd = {src:'.pki[data-i]', dst:'.pkbag, .pkshelf', drop:function(s, d){ toggle(+s.dataset.i, d.classList.contains('pkbag')); }};
  draw();
};
/* ---------- query: filter a register until exactly the right rows are left ---------- */
G.query = function(el, c, X, done){
  var f = {}, fin = false;
  function match(r){ return c.fields.every(function(F){ var v = f[F.k]; if(v == null) return true; var rv = r.f[F.k]; return Array.isArray(rv) ? rv.indexOf(v) >= 0 : rv === v; }); }
  function draw(){
    var rows = c.rows.filter(match), names = rows.map(function(r){ return r.n; }).sort().join('|'), ok = names === c.ans.slice().sort().join('|');
    var h = '<div class="qyg"><p class="qygoal"><b>' + X.icon('flag') + S(X, 'task') + ':</b> ' + X.esc(X.tx(c.goal)) + '</p><div class="qyf">' + c.fields.map(function(F){
      return '<div class="qyrow"><span class="lab">' + X.esc(X.tx(F.n)) + '</span><div class="chips">' + [{v:null, n:{sv:'Alla', en:'Any'}}].concat(F.opts).map(function(o){ return '<button type="button" class="chip pk' + (f[F.k] === o.v ? ' on' : '') + '" data-k="' + F.k + '" data-v="' + (o.v == null ? '' : o.v) + '"' + (fin ? ' disabled' : '') + '>' + X.esc(X.tx(o.n)) + '</button>'; }).join('') + '</div></div>'; }).join('') + '</div>';
    h += '<div class="qyres"><div class="qyc"><b>' + S(X, 'hits', rows.length) + '</b> <small class="muted">' + S(X, 'rowsOf', [rows.length, c.rows.length]) + '</small>' + (ok ? ' <span class="chip st y">' + X.icon('check') + S(X, 'gotIt') + '</span>' : '') + '</div><table class="qyt"><thead><tr><th>' + X.esc(X.tx(c.nameCol)) + '</th>' + c.fields.map(function(F){ return '<th>' + X.esc(X.tx(F.n)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      c.rows.map(function(r){ var m = match(r); return '<tr class="' + (m ? 'm' : 'x') + (fin && c.ans.indexOf(r.n) >= 0 ? ' tgt' : '') + '"><td>' + X.esc(r.n) + '</td>' + c.fields.map(function(F){ var rv = r.f[F.k], lab = function(v){ var o = F.opts.filter(function(z){ return z.v === v; })[0]; return o ? X.tx(o.n) : v; }; return '<td>' + X.esc(Array.isArray(rv) ? rv.map(lab).join(', ') : lab(rv)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn' + (ok ? ' pri' : '') + '" data-f>' + S(X, 'doneBtn') + '</button></div>';
    el.innerHTML = h + '</div>'; return ok;
  }
  el.onclick = function(e){
    if(fin) return;
    var b = e.target.closest('[data-k]'); if(b){ var v = b.dataset.v; f[b.dataset.k] = v === '' ? null : v; var ok = draw(); if(ok){ X.say(S(X, 'gotIt'), 'happy'); } return; }
    if(e.target.closest('[data-f]')){ var ok2 = draw(); fin = true; draw(); if(ok2) X.confetti(el); done('<p class="big2">' + (ok2 ? '✓' : '≈') + '</p><p>' + S(X, ok2 ? 'gotIt' : 'close') + '</p>'); }
  };
  draw();
};
/* ---------- wire: connect each plug on the left to the right spot on the right ---------- */
G.wire = function(el, c, X, done){
  var con = {}, sel = null, fin = false;
  function lines(){
    var wrap = el.querySelector('.wrg'), svg = el.querySelector('.wrsvg'); if(!wrap || !svg) return;
    var R = wrap.getBoundingClientRect(), p = '';
    svg.setAttribute('viewBox', '0 0 ' + R.width + ' ' + R.height); svg.setAttribute('width', R.width); svg.setAttribute('height', R.height);
    Object.keys(con).forEach(function(l){ var a = el.querySelector('.wl[data-l="' + l + '"] .wd'), b = el.querySelector('.wr[data-r="' + con[l] + '"] .wd'); if(!a || !b) return;
      var A1 = a.getBoundingClientRect(), B1 = b.getBoundingClientRect(), x1 = A1.left + A1.width / 2 - R.left, y1 = A1.top + A1.height / 2 - R.top, x2 = B1.left + B1.width / 2 - R.left, y2 = B1.top + B1.height / 2 - R.top, L = c.left.filter(function(z){ return z.id === l; })[0];
      var col = fin ? (c.ans[l] === con[l] ? '#14b37d' : '#ef5f50') : L.c, dx = (x2 - x1) * .45;
      p += '<path d="M' + x1 + ' ' + y1 + ' C' + (x1 + dx) + ' ' + y1 + ' ' + (x2 - dx) + ' ' + y2 + ' ' + x2 + ' ' + y2 + '" stroke="' + col + '" stroke-width="7" fill="none" stroke-linecap="round"/>'; });
    svg.innerHTML = p;
  }
  function draw(){
    var h = '<div class="wrg' + (c.theme ? ' wr-' + c.theme : '') + '"><svg class="wrsvg" aria-hidden="true"></svg><div class="wrc">' + c.left.map(function(L){
      return '<button type="button" class="wl' + (sel === L.id ? ' sel' : '') + (con[L.id] ? ' on' : '') + '" data-l="' + L.id + '" style="--wc:' + L.c + '"' + (fin ? ' disabled' : '') + '><span>' + X.esc(X.tx(L.n)) + '</span><i class="wd"></i></button>'; }).join('') + '</div><div class="wrmid">' + (c.mid ? X.esc(X.tx(c.mid)) : '') + '</div><div class="wrc">' + c.right.map(function(Rr){
      var used = Object.keys(con).filter(function(l){ return con[l] === Rr.id; })[0], ok = fin && used && c.ans[used] === Rr.id;
      return '<button type="button" class="wr' + (used ? ' on' : '') + (fin ? (ok ? ' ok' : used || Object.keys(c.ans).some(function(l){ return c.ans[l] === Rr.id; }) ? ' df' : '') : '') + '" data-r="' + Rr.id + '"' + (fin ? ' disabled' : '') + '><i class="wd"></i><span>' + X.esc(X.tx(Rr.n)) + '</span></button>'; }).join('') + '</div></div>';
    if(fin && c.k) h += '<div class="pro2">' + c.left.map(function(L){ return '<p>' + (c.ans[L.id] === con[L.id] ? '✓ ' : '✗ ') + '<b>' + X.esc(X.tx(L.n)) + '</b>: ' + X.esc(X.tx(c.right.filter(function(r){ return r.id === c.ans[L.id]; })[0].n)) + (c.k[L.id] ? ': ' + X.esc(X.tx(c.k[L.id])) : '') + '</p>'; }).join('') + '</div>';
    else if(!fin) h += '<p class="muted small center">' + S(X, 'wireHint') + '</p><div class="gact">' + (Object.keys(con).length ? '<button type="button" class="btn" data-u>' + X.icon('undo') + S(X, 'reset') + '</button>' : '') + (Object.keys(con).length === c.left.length ? '<button type="button" class="btn pri" data-t>' + X.icon('bolt') + X.esc(X.tx(c.btn || {sv:'Testa', en:'Test it'})) + '</button>' : '') + '</div>';
    el.innerHTML = h; requestAnimationFrame(lines);
  }
  function link(l, r){ Object.keys(con).forEach(function(k){ if(con[k] === r && !c.multi) delete con[k]; }); con[l] = r; sel = null; draw(); }
  el.onclick = function(e){
    if(fin) return;
    var l = e.target.closest('[data-l]'); if(l){ sel = sel === l.dataset.l ? null : l.dataset.l; draw(); return; }
    var r = e.target.closest('[data-r]'); if(r){ if(sel){ link(sel, r.dataset.r); } else { var k = Object.keys(con).filter(function(q){ return con[q] === r.dataset.r; })[0]; if(k){ delete con[k]; draw(); } } return; }
    if(e.target.closest('[data-u]')){ con = {}; sel = null; draw(); return; }
    if(e.target.closest('[data-t]')){ fin = true; draw(); var ok = c.left.filter(function(L){ return c.ans[L.id] === con[L.id]; }).length; if(ok === c.left.length) X.confetti(el); done('<p class="big2">' + ok + ' / ' + c.left.length + '</p><p>' + S(X, 'wired', [ok, c.left.length]) + '</p>'); }
  };
  el._dnd = {src:'.wl[data-l]', dst:'.wr[data-r]', drop:function(s, d){ if(!fin) link(s.dataset.l, d.dataset.r); }};
  window.addEventListener('resize', function(){ if(el.isConnected) lines(); });
  draw();
};
/* ---------- pickup: parents arrive at the door; hand over the right child and the right message ---------- */
G.pickup = function(el, c, X, done){
  var arrived = 1, served = 0, gone = {}, ok = 0, msgOk = 0, sel = null, ask = null, flash = '', nMsg = c.parents.filter(function(p){ return p.note; }).length;
  function draw(){
    var P = served < arrived ? c.parents[served] : null, waiting = Math.max(0, arrived - served - 1);
    var h = '<div class="pug"><div class="pudoor" data-door>' + '<div class="lqh">' + X.icon('home') + S(X, 'atDoor') + (waiting ? ' <b class="pill">+' + waiting + '</b>' : '') + '</div>';
    if(ask){ var Q = c.parents[ask.p];
      h += '<p class="pusay">' + X.esc(X.tx(Q.thanks || {sv:'Tack! Något jag behöver veta?', en:'Thanks! Anything I need to know?'})) + '</p><p class="small muted">' + S(X, 'tell') + '</p><div class="opts2">' + ask.o.map(function(o, i){ return '<button type="button" class="opt" data-m="' + i + '">' + X.esc(X.tx(o)) + '</button>'; }).join('') + '</div>'; }
    else if(P) h += '<div class="puparent' + (served + 1 === arrived ? ' pop' : '') + '"><span class="puav" style="--pc:' + (P.c || '#7b56e2') + '">' + X.icon('user') + '</span><p class="pusay">' + X.esc(X.tx(P.say)) + '</p></div>' + (flash ? '<p class="fbk bad">' + flash + '</p>' : '') + '<p class="small muted">' + X.esc(X.tx(c.dropHint || {sv:'Dra rätt barn hit (eller tryck på barnet och sen här).', en:'Drag the right child here (or tap the child, then here).'})) + '</p>';
    else h += '<p class="muted small">' + S(X, 'nobodyDoor') + '</p>';
    h += '</div><div class="pukids"><div class="lqh">' + X.icon('people') + S(X, 'kids') + '</div><div class="pukc">' + c.kids.map(function(k){ if(gone[k.id]) return '';
      return '<button type="button" class="pukid' + (sel === k.id ? ' sel' : '') + '" data-k="' + k.id + '" style="--kc:' + k.c + '"><b>' + X.esc(k.n) + '</b><small>' + X.esc(X.tx(k.look)) + '</small></button>'; }).join('') + '</div></div></div>';
    el.innerHTML = h;
  }
  function give(kid){
    var P = c.parents[served]; if(!P || ask) return;
    if(kid !== P.kid){ flash = S(X, 'notMine'); sel = null; X.say(S(X, 'notMine'), 'shock'); draw(); flash = ''; return; }
    ok++; gone[kid] = 1; sel = null;
    if(P.note){ ask = {p:served, o:shuffle([P.note].concat(P.wrong), served + 3)}; draw(); return; }
    next();
  }
  function next(){ served++; ask = null; if(served < arrived) X.say(S(X, 'bye'), 'happy'); if(served >= c.parents.length){ finish(); return; } if(served >= arrived) arrived = served + 1; draw(); }
  function finish(){ el.innerHTML = '<div class="pug"><div class="pudoor"><p class="pusay">' + S(X, 'handed', [ok, c.parents.length]) + '</p></div></div>'; if(ok === c.parents.length && msgOk === nMsg) X.confetti(el); done('<p class="big2">' + ok + ' / ' + c.parents.length + '</p><p>' + S(X, 'handed', [ok, c.parents.length]) + '</p><p>' + S(X, 'msgs', [msgOk, nMsg]) + '</p>'); }
  X.every(function(){ if(arrived < c.parents.length){ arrived++; draw(); } }, c.every || 7000);
  el.onclick = function(e){
    var m = e.target.closest('[data-m]'); if(m && ask){ var Q = c.parents[ask.p]; if(ask.o[+m.dataset.m] === Q.note) msgOk++; next(); return; }
    var k = e.target.closest('[data-k]'); if(k){ sel = sel === k.dataset.k ? null : k.dataset.k; draw(); return; }
    if(e.target.closest('[data-door]') && sel) give(sel);
  };
  el._dnd = {src:'.pukid[data-k]', dst:'.pudoor', drop:function(s){ give(s.dataset.k); }};
  draw();
};
/* ---------- stamp: one case at a time, decide by the rulebook ---------- */
G.stamp = function(el, c, X, done){
  var i = 0, dec = [], anim = null;
  function draw(){
    var h = '<div class="stg"><aside class="strules"><div class="lqh">' + X.icon('list') + S(X, 'rules') + '</div><ol>' + c.rules.map(function(r){ return '<li>' + X.esc(X.tx(r)) + '</li>'; }).join('') + '</ol></aside><div class="stdesk">';
    if(i < c.cases.length){ var K = c.cases[i];
      h += '<p class="small muted">' + S(X, 'caseN', [i + 1, c.cases.length]) + '</p><div class="stdoc' + (anim ? ' out' : '') + '"><h4>' + X.esc(X.tx(K.t)) + '</h4><ul>' + K.lines.map(function(l){ return '<li>' + X.esc(X.tx(l)) + '</li>'; }).join('') + '</ul>' + (anim ? '<span class="ststamp" style="--sc:' + anim.c + '">' + X.esc(X.tx(anim.n)) + '</span>' : '') + '</div>';
      h += '<div class="stbtns">' + c.btns.map(function(b){ return '<button type="button" class="stbtn" data-d="' + b.id + '" style="--sc:' + b.c + '"' + (anim ? ' disabled' : '') + '>' + X.esc(X.tx(b.n)) + '</button>'; }).join('') + '</div>'; }
    else h += '<div class="pro2">' + c.cases.map(function(K, k){ var b = c.btns.filter(function(x){ return x.id === K.a; })[0], mine = c.btns.filter(function(x){ return x.id === dec[k]; })[0];
      return '<p>' + (dec[k] === K.a ? '✓ ' : '✗ ') + '<b>' + X.esc(X.tx(K.t)) + '</b>: ' + X.esc(X.tx(mine.n)) + (dec[k] === K.a ? '' : '. ' + S(X, 'pro') + ': ' + X.esc(X.tx(b.n))) + '<br><small>' + X.esc(X.tx(K.k)) + '</small></p>'; }).join('') + '</div>';
    el.innerHTML = h + '</div></div>';
  }
  function decide(d){ if(anim || i >= c.cases.length) return; dec[i] = d; anim = c.btns.filter(function(b){ return b.id === d; })[0]; draw();
    X.after(function(){ anim = null; i++; draw(); if(i >= c.cases.length){ var ok = c.cases.filter(function(K, k){ return dec[k] === K.a; }).length; if(ok === c.cases.length) X.confetti(el); done('<p class="big2">' + ok + ' / ' + c.cases.length + '</p><p>' + S(X, 'stampSum', [ok, c.cases.length]) + '</p>'); } }, 650); }
  el.onclick = function(e){ var b = e.target.closest('[data-d]'); if(b && !b.disabled) decide(b.dataset.d); };
  el._dnd = {src:'.stdoc', dst:'.stbtn[data-d]', drop:function(s, d){ decide(d.dataset.d); }};
  draw();
};
/* ---------- gauges: keep everything in the green while things drift ---------- */
G.gauges = function(el, c, X, done){
  var v = c.gg.map(function(g){ return g.start; }), tr = c.gg.map(function(g){ return g.drift; }), t = 0, run = false, fin = false, inG = 0, ticks = 0, alarm = '', TICK = 400;
  function green(k){ return v[k] >= c.gg[k].lo && v[k] <= c.gg[k].hi; }
  function draw(){
    var left = Math.max(0, c.secs - t), pct = ticks ? Math.round(inG / ticks * 100) : 100;
    var h = '<div class="gag' + (c.theme ? ' ga-' + c.theme : '') + '"><div class="gatop"><span>' + X.icon('clock') + S(X, 'timeLeft') + ' <b>' + Math.ceil(left) + ' s</b></span><span>' + S(X, 'inGreen', pct) + '</span></div>' + (alarm ? '<p class="gaal">' + X.icon('bolt') + X.esc(alarm) + '</p>' : '') + '<div class="garow">';
    h += c.gg.map(function(g, k){ var span = g.max - g.min, p = (v[k] - g.min) / span * 100, lo = (g.lo - g.min) / span * 100, hi = (g.hi - g.min) / span * 100;
      return '<div class="ga' + (green(k) ? '' : ' warn') + '"><b>' + X.esc(X.tx(g.n)) + '</b><div class="gabar"><span class="gaz" style="bottom:' + lo + '%;height:' + (hi - lo) + '%"></span><i style="bottom:calc(' + Math.max(0, Math.min(100, p)) + '% - 3px)"></i></div><span class="gav">' + fmt(X, v[k], g.d || 0) + ' ' + X.esc(g.unit || '') + '</span><div class="gab"><button type="button" class="btn sm" data-a="' + k + '" data-s="1"' + (fin ? ' disabled' : '') + '>' + X.esc(X.tx(g.up)) + '</button><button type="button" class="btn sm" data-a="' + k + '" data-s="-1"' + (fin ? ' disabled' : '') + '>' + X.esc(X.tx(g.dn)) + '</button></div></div>'; }).join('') + '</div>';
    if(!run && !fin) h += '<div class="gact"><button type="button" class="btn pri" data-go>' + X.icon('play') + S(X, 'startG') + '</button></div>';
    el.innerHTML = h + '</div>';
  }
  function step(){
    if(!run) return; t += TICK / 1000; ticks++;
    c.gg.forEach(function(g, k){ if(ticks % 15 === (k * 6) % 15){ var q = Math.sin(ticks * 12.9898 + k * 78.233) * 43758.5453; q = q - Math.floor(q); tr[k] = (tr[k] > 0 ? -1 : 1) * Math.abs(g.drift) * (.6 + q * .8); } });
    (c.events || []).forEach(function(ev){ if(!ev.done && t >= ev.at){ ev.done = 1; tr[ev.gi] += ev.kick; alarm = X.tx(ev.msg); X.say(X.tx(ev.msg), 'shock'); } });
    c.gg.forEach(function(g, k){ var noise = (Math.sin(t * 1.7 + k * 2) + Math.sin(t * .9 + k)) * g.drift * .35; v[k] = Math.max(g.min, Math.min(g.max, v[k] + tr[k] * TICK / 1000 + noise * TICK / 1000)); });
    if(c.gg.every(function(g, k){ return green(k); })){ inG++; if(alarm && ticks % 8 === 0) alarm = ''; }
    if(t >= c.secs){ run = false; fin = true; draw(); var pct = Math.round(inG / ticks * 100); if(pct >= 80) X.confetti(el); done('<p class="big2">' + pct + ' %</p><p>' + S(X, 'inGreen', pct) + '</p>'); return; }
    draw();
  }
  X.every(step, TICK);
  el.onclick = function(e){
    if(e.target.closest('[data-go]')){ c.events && c.events.forEach(function(ev){ ev.done = 0; }); run = true; draw(); return; }
    var b = e.target.closest('[data-a]'); if(!b || fin) return; var k = +b.dataset.a, g = c.gg[k], s = +b.dataset.s;
    v[k] = Math.max(g.min, Math.min(g.max, v[k] + s * g.step)); draw();
  };
  draw();
};
/* ---------- breakers: flip fuses, watch which rooms go dark, label them ---------- */
G.breakers = function(el, c, X, done){
  var on = c.rooms.map(function(){ return 1; }).slice(0, c.nb).map(function(){ return 1; }), lab = {}, sel = null, fin = false;
  while(on.length < c.nb) on.push(1);
  function lit(r){ return on[r.b] === 1; }
  function draw(){
    var h = '<div class="bkg"><div class="bkhouse"><div class="lqh">' + X.icon('home') + S(X, 'rooms') + '</div><div class="bkr">' + c.rooms.map(function(r, i){
      var used = Object.keys(lab).filter(function(b){ return lab[b] === i; }).length;
      return '<button type="button" class="bkroom' + (lit(r) ? ' lit' : '') + (sel === i ? ' sel' : '') + (used ? ' used' : '') + '" data-r="' + i + '"' + (fin ? ' disabled' : '') + '>' + X.icon(r.ic || 'sun') + '<span>' + X.esc(X.tx(r.n)) + '</span></button>'; }).join('') + '</div></div>';
    h += '<div class="bkbox"><div class="lqh">' + X.icon('bolt') + S(X, 'breakers') + '</div><div class="bkbs">' + on.map(function(o, b){
      var L = lab[b], ok = fin && L != null && c.rooms[L].b === b;
      return '<div class="bkb' + (fin ? (ok ? ' ok' : ' df') : '') + '" data-b="' + b + '"><span class="bkn">' + (b + 1) + '</span><button type="button" class="bksw' + (o ? ' on' : '') + '" data-sw="' + b + '" aria-pressed="' + !!o + '"' + (fin ? ' disabled' : '') + '><i></i></button><span class="bkl">' + (L != null ? X.esc(X.tx(c.rooms[L].n)) : '...') + '</span></div>'; }).join('') + '</div></div></div>';
    if(!fin) h += '<p class="muted small center">' + X.esc(X.tx(c.hint)) + '</p><div class="gact">' + (Object.keys(lab).length === c.nb ? '<button type="button" class="btn pri" data-f>' + S(X, 'doneBtn') + '</button>' : '') + '</div>';
    el.innerHTML = h;
  }
  function label(b, r){ Object.keys(lab).forEach(function(k){ if(lab[k] === r) delete lab[k]; }); lab[b] = r; sel = null; draw(); }
  el.onclick = function(e){
    if(fin) return;
    var sw = e.target.closest('[data-sw]'); if(sw){ var b = +sw.dataset.sw; on[b] = on[b] ? 0 : 1; draw(); return; }
    var r = e.target.closest('[data-r]'); if(r){ sel = sel === +r.dataset.r ? null : +r.dataset.r; draw(); return; }
    var bb = e.target.closest('[data-b]'); if(bb && sel != null){ label(+bb.dataset.b, sel); return; }
    if(e.target.closest('[data-f]')){ fin = true; draw(); var ok = Object.keys(lab).filter(function(b){ return c.rooms[lab[b]].b === +b; }).length; if(ok === c.nb) X.confetti(el); done('<p class="big2">' + ok + ' / ' + c.nb + '</p><p>' + S(X, 'labelsOk', [ok, c.nb]) + '</p>'); }
  };
  el._dnd = {src:'.bkroom[data-r]', dst:'.bkb[data-b]', drop:function(s, d){ if(!fin) label(+d.dataset.b, +s.dataset.r); }};
  draw();
};
/* ---------- gantt: drag tasks into weeks, respect what has to happen first ---------- */
G.gantt = function(el, c, X, done){
  var st = {}, sel = null, fin = false, W = c.weeks, byId = {};
  c.tasks.forEach(function(tk){ byId[tk.id] = tk; });
  function end(id){ return st[id] == null ? null : st[id] + byId[id].len - 1; }
  function bad(id){ if(st[id] == null) return null; var b = (byId[id].dep || []).filter(function(d){ return st[d] == null || end(d) >= st[id]; }); return b.length ? b : null; }
  function finishW(){ var m = 0; c.tasks.forEach(function(tk){ if(st[tk.id] != null) m = Math.max(m, end(tk.id)); }); return m; }
  function draw(){
    var all = c.tasks.every(function(tk){ return st[tk.id] != null; }), fw = finishW(), late = fw - c.deadline;
    var h = '<div class="gng"><div class="gnstat"><span>' + X.icon('flag') + S(X, 'deadline', c.deadline) + '</span>' + (all ? '<b class="' + (late > 0 ? 'bad' : 'good') + '">' + S(X, 'ends', fw) + ' · ' + (late > 0 ? S(X, 'late', late) : S(X, 'onTime')) + '</b>' : '<span class="muted">' + S(X, 'unplaced') + ': ' + c.tasks.filter(function(tk){ return st[tk.id] == null; }).length + '</span>') + '</div>';
    h += '<div class="gnw"><div class="gn" style="--w:' + W + '"><div class="gnh"><span></span>' + Array.apply(null, {length:W}).map(function(_, w){ return '<span class="' + (w + 1 === c.deadline ? 'dl' : '') + '">' + S(X, 'week', w + 1) + '</span>'; }).join('') + '</div>';
    h += c.tasks.map(function(tk){ var b = bad(tk.id);
      var row = '<div class="gnr"><span class="gnl">' + X.esc(X.tx(tk.n)) + '</span>' + Array.apply(null, {length:W}).map(function(_, w){ return '<span class="gnc' + (w + 1 === c.deadline ? ' dl' : '') + '" data-w="' + (w + 1) + '" data-t="' + tk.id + '"></span>'; }).join('');
      if(st[tk.id] != null) row += '<button type="button" class="gnb' + (b ? ' bad' : '') + (sel === tk.id ? ' sel' : '') + '" data-tk="' + tk.id + '" style="grid-column:' + (st[tk.id] + 1) + ' / span ' + Math.min(tk.len, W - st[tk.id] + 1) + ';--tc:' + (tk.c || '#2c62e3') + '"' + (fin ? ' disabled' : '') + '>' + tk.len + (X.lang === 'en' ? ' wk' : ' v') + (b ? ' · ' + X.esc(S(X, 'conflict', b.map(function(d){ return X.tx(byId[d].n); }).join(', '))) : '') + '</button>';
      return row + '</div>'; }).join('') + '</div></div>';
    var todo = c.tasks.filter(function(tk){ return st[tk.id] == null; });
    h += '<div class="gntodo"><div class="lqh">' + X.icon('list') + S(X, 'tasks') + '</div>' + (todo.length ? todo.map(function(tk){ return '<button type="button" class="gnt' + (sel === tk.id ? ' sel' : '') + '" data-tk="' + tk.id + '" style="--tc:' + (tk.c || '#2c62e3') + '"><b>' + X.esc(X.tx(tk.n)) + '</b><small>' + tk.len + (X.lang === 'en' ? ' wk' : ' v') + ((tk.dep || []).length ? ' · ' + (X.lang === 'en' ? 'after ' : 'efter ') + tk.dep.map(function(d){ return X.tx(byId[d].n); }).join(', ') : '') + '</small></button>'; }).join('') : '<p class="muted small">✓</p>') + '</div>';
    if(!fin && all) h += '<div class="gact"><button type="button" class="btn pri" data-f>' + S(X, 'doneBtn') + '</button></div>';
    el.innerHTML = h + '</div>';
  }
  function place(id, w){ st[id] = Math.max(1, Math.min(W - byId[id].len + 1, w)); sel = null; draw(); }
  el.onclick = function(e){
    if(fin) return;
    var b = e.target.closest('[data-tk]'); if(b){ sel = sel === b.dataset.tk ? null : b.dataset.tk; draw(); return; }
    var cell = e.target.closest('.gnc'); if(cell && sel){ place(sel, +cell.dataset.w); return; }
    if(e.target.closest('[data-f]')){ fin = true; draw(); var fw = finishW(), nb = c.tasks.filter(function(tk){ return bad(tk.id); }).length; if(fw <= c.deadline && !nb) X.confetti(el); done('<p class="big2">' + S(X, 'week', fw) + '</p><p>' + S(X, 'ends', fw) + (nb ? ' · ' + nb + ' ⚠' : '') + '</p>'); }
  };
  el._dnd = {src:'.gnt[data-tk], .gnb[data-tk]', dst:'.gnc, .gntodo', drop:function(s, d, p){ if(fin) return; var id = s.dataset.tk;
    if(d.classList.contains('gntodo')){ delete st[id]; sel = null; draw(); return; }
    var off = 0; if(s.classList.contains('gnb')){ var r = s.getBoundingClientRect(), cw = r.width / Math.max(1, Math.min(byId[id].len, W - st[id] + 1)); off = 0; }
    place(id, +d.dataset.w - off); }};
  draw();
};
/* ---------- haggle: offers back and forth on a few terms; push too hard and they walk ---------- */
G.haggle = function(el, c, X, done){
  var their = c.items.map(function(it){ return it.open; }), mine = c.items.map(function(it){ var v = it.limit + (it.limit - it.open) * .3; return Math.max(it.min, Math.min(it.max, Math.round(v / it.step) * it.step)); }), mood = 100, r = 1, fin = false, log = [], first = their.slice();
  function better(k, a, b){ return c.items[k].better === 'low' ? a < b : a > b; }
  function total(arr){ return c.items.reduce(function(s, it, k){ return s + (it.value ? it.value(arr[k]) : 0); }, 0); }
  function val(k, x){ var it = c.items[k]; return fmt(X, x, it.d || 0) + ' ' + X.tx(x === 1 && it.unit1 ? it.unit1 : it.unit); }
  function draw(){
    var h = '<div class="hgg"><div class="hgtop"><div class="hgface" style="--m:' + mood + '">' + (mood > 66 ? '🙂' : mood > 33 ? '😐' : '😤') + '</div><div><span class="muted small">' + S(X, 'mood') + '</span><div class="mbar"><i style="width:' + mood + '%;background:' + (mood > 66 ? '#14b37d' : mood > 33 ? '#f5c842' : '#ef5f50') + '"></i></div></div><span class="pill">' + S(X, 'round', [Math.min(r, c.rounds), c.rounds]) + '</span></div>';
    h += '<div class="chat">' + log.map(function(x){ return '<p class="b ' + x[0] + '">' + X.esc(x[1]) + '</p>'; }).join('') + (fin ? '' : '<p class="b them">' + X.esc(X.tx(r === 1 ? c.hello : c.counter)) + '</p>') + '</div>';
    h += '<table class="hgt"><thead><tr><th></th><th>' + S(X, 'their') + '</th><th>' + S(X, 'yours') + '</th></tr></thead><tbody>' + c.items.map(function(it, k){
      return '<tr><th>' + X.esc(X.tx(it.n)) + '</th><td><b>' + val(k, their[k]) + '</b></td><td><input type="range" min="' + it.min + '" max="' + it.max + '" step="' + it.step + '" value="' + mine[k] + '" data-k="' + k + '"' + (fin ? ' disabled' : '') + ' aria-label="' + X.esc(X.tx(it.n)) + '"><output>' + val(k, mine[k]) + '</output></td></tr>'; }).join('') + '</tbody></table>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn" data-acc>' + S(X, 'accept') + '</button><button type="button" class="btn pri" data-bid>' + S(X, 'bid') + '</button></div>';
    el.innerHTML = h + '</div>'; var ch = el.querySelector('.chat'); if(ch) ch.scrollTop = ch.scrollHeight;
  }
  function end(terms, walked){
    fin = true; draw();
    var sav = Math.round((1 - terms[0] / first[0]) * 100);
    var sum = walked ? '<p class="big2">✗</p><p>' + S(X, 'walked') + '</p>' : '<p class="big2">' + val(0, terms[0]) + '</p><p>' + S(X, 'deal') + ' ' + c.items.map(function(it, k){ return X.esc(X.tx(it.n)) + ': ' + val(k, terms[k]); }).join(' · ') + '</p><p>' + S(X, 'saved', Math.max(0, sav)) + '</p>';
    if(!walked && sav >= c.goodSave) X.confetti(el); done(sum);
  }
  el.oninput = function(e){ var k = e.target.dataset && e.target.dataset.k; if(k == null) return; mine[+k] = +e.target.value; var o = e.target.parentNode.querySelector('output'); if(o) o.textContent = val(+k, mine[+k]); };
  el.onclick = function(e){
    if(fin) return;
    if(e.target.closest('[data-acc]')){ log.push(['me', X.tx(c.yes)]); end(their.slice(), false); return; }
    if(!e.target.closest('[data-bid]')) return;
    log.push(['me', c.items.map(function(it, k){ return X.tx(it.n) + ' ' + val(k, mine[k]); }).join(', ')]);
    var greed = 0, allIn = true;
    c.items.forEach(function(it, k){ var span = Math.abs(it.open - it.limit) || 1, over = better(k, mine[k], it.limit) ? Math.abs(mine[k] - it.limit) / span : 0; if(over > 0) allIn = false; greed += over; });
    if(allIn){ log.push(['them', X.tx(c.ok)]); end(mine.slice(), false); return; }
    mood = Math.max(0, mood - Math.round(10 + greed * 45));
    if(mood <= 0 || r >= c.rounds){ if(mood <= 0){ log.push(['them', X.tx(c.bye)]); end(null, true); } else { log.push(['them', X.tx(c.last)]); end(their.slice(), false); } return; }
    c.items.forEach(function(it, k){ var target = better(k, mine[k], it.limit) ? it.limit : mine[k]; their[k] = Math.round((their[k] + (target - their[k]) * (.35 + mood / 400)) / it.step) * it.step; });
    r++; draw();
  };
  draw();
};
/* ---------- weigh: decide what matters, see which option wins, then choose ---------- */
G.weigh = function(el, c, X, done){
  var w = c.crit.map(function(){ return 3; }), fin = false, pick = null;
  function score(o){ return c.crit.reduce(function(s, cr, k){ return s + w[k] * o.v[cr.k]; }, 0); }
  function draw(){
    var sc = c.opts.map(score), mx = Math.max.apply(null, sc.concat([1])), best = sc.indexOf(Math.max.apply(null, sc));
    var h = '<div class="wgg"><div class="wgw"><div class="lqh">' + X.icon('chart') + S(X, 'weights') + '</div>' + c.crit.map(function(cr, k){ return '<label class="wgl"><span>' + X.esc(X.tx(cr.n)) + '</span><input type="range" min="0" max="5" step="1" value="' + w[k] + '" data-k="' + k + '"' + (fin ? ' disabled' : '') + '><b>' + w[k] + '</b></label>'; }).join('') + '</div>';
    h += '<div class="wgo">' + c.opts.map(function(o, i){ return '<div class="wgc' + (i === best ? ' best' : '') + (fin && pick === i ? (o.fail ? ' df' : ' ok') : '') + '"><div class="wgct"><b>' + X.esc(X.tx(o.n)) + '</b><span>' + Math.round(sc[i]) + '</span></div><div class="mbar"><i style="width:' + (sc[i] / mx * 100) + '%"></i></div><ul>' + c.crit.map(function(cr){ return '<li>' + X.esc(X.tx(cr.n)) + ': ' + '★'.repeat(o.v[cr.k]) + '<span class="off">' + '★'.repeat(5 - o.v[cr.k]) + '</span></li>'; }).join('') + '</ul>' + (o.tag ? '<small class="muted">' + X.esc(X.tx(o.tag)) + '</small>' : '') + (!fin ? '<button type="button" class="btn sm' + (i === best ? ' pri' : '') + '" data-p="' + i + '">' + S(X, 'choose', X.esc(X.tx(o.n))) + '</button>' : fin && pick === i ? '<p class="fbk' + (o.fail ? ' bad' : '') + '">' + X.esc(X.tx(o.after)) + '</p>' : '') + '</div>'; }).join('') + '</div></div>';
    el.innerHTML = h;
  }
  el.oninput = function(e){ var k = e.target.dataset && e.target.dataset.k; if(k == null) return; w[+k] = +e.target.value; draw(); var r = el.querySelector('[data-k="' + k + '"]'); if(r) r.focus(); };
  el.onclick = function(e){ var b = e.target.closest('[data-p]'); if(!b || fin) return; pick = +b.dataset.p; fin = true; draw(); var o = c.opts[pick]; if(!o.fail) X.confetti(el); done('<p class="big2">' + X.esc(X.tx(o.n)) + '</p><p>' + S(X, 'picked', X.esc(X.tx(o.n))) + '</p>'); };
  draw();
};
/* ---------- dose: mix stock and water to hit a concentration ---------- */
G.dose = function(el, c, X, done){
  var a = 0, b = 0, fin = false;
  function cc(){ return a + b ? a * c.stock / (a + b) : 0; }
  function draw(){
    var conc = cc(), vol = a + b, ok = Math.abs(conc - c.target) <= c.tol && vol >= c.minV, fill = Math.min(100, vol / c.maxV * 100), shade = Math.min(1, conc / c.stock);
    var h = '<div class="dsg"><div class="dsbk"><div class="dsliq" style="height:' + fill + '%;--o:' + (.15 + shade * .85) + ';--lc:' + (c.color || '#8b4dff') + '"></div><span class="dsml">' + vol + ' ml</span></div><div class="dsctl"><p class="qygoal"><b>' + X.icon('flag') + '</b> ' + S(X, 'target', [fmt(X, c.target, 1), fmt(X, c.tol, 1), c.minV]) + '</p>';
    h += '<label class="lab">' + S(X, 'stockL', fmt(X, c.stock)) + ' <b>' + a + ' ml</b></label><input type="range" min="0" max="' + c.maxA + '" step="5" value="' + a + '" data-v="a"' + (fin ? ' disabled' : '') + '>';
    h += '<label class="lab">' + S(X, 'waterL') + ' <b>' + b + ' ml</b></label><input type="range" min="0" max="' + c.maxB + '" step="5" value="' + b + '" data-v="b"' + (fin ? ' disabled' : '') + '>';
    h += '<div class="cnums"><span><small>' + S(X, 'conc') + '</small><b class="' + (ok ? 'good' : '') + '">' + fmt(X, conc, 2) + ' %</b></span><span><small>' + S(X, 'vol') + '</small><b>' + vol + ' ml</b></span><span><small>' + (ok ? S(X, 'inSpec') : S(X, 'outSpec')) + '</small><b>' + (ok ? '✓' : '–') + '</b></span></div>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn' + (ok ? ' pri' : '') + '" data-f>' + S(X, 'sendLab') + '</button></div>';
    el.innerHTML = h + '</div></div>'; return ok;
  }
  el.oninput = function(e){ var k = e.target.dataset && e.target.dataset.v; if(!k) return; if(k === 'a') a = +e.target.value; else b = +e.target.value; draw(); var r = el.querySelector('[data-v="' + k + '"]'); if(r) r.focus(); };
  el.onclick = function(e){ if(fin || !e.target.closest('[data-f]')) return; var ok = draw(); fin = true; draw(); if(ok) X.confetti(el); done('<p class="big2">' + fmt(X, cc(), 2) + ' %</p><p>' + S(X, ok ? 'inSpec' : 'outSpec') + '</p>'); };
  draw();
};

/* ---------- drag and drop for every "move it somewhere" game (tap-to-place stays as the fallback) ---------- */
(function(){
  var D = null, swallow = false, LX = 0, LY = 0;
  function over(){ if(!D || !D.on) return; var t = hit(LX, LY, D.spec.dst); if(t && !D.h.contains(t)) t = null; if(t !== D.over){ if(D.over) D.over.classList.remove('dnd-over'); if(t) t.classList.add('dnd-over'); D.over = t; } }
  function tick(){ if(!D || !D.on) return; var H = window.innerHeight, v = 0; if(LY < 110 && LY < D.y - 20) v = -Math.ceil((110 - LY) / 6); else if(LY > H - 70 && LY > D.y + 20) v = Math.ceil((LY - (H - 70)) / 6); if(v){ window.scrollBy(0, v); over(); } requestAnimationFrame(tick); }
  function host(n){ while(n && n !== document){ if(n._dnd) return n; n = n.parentNode; } return null; }
  function hit(x, y, sel){ var e = document.elementFromPoint(x, y); return e && e.closest ? e.closest(sel) : null; }
  document.addEventListener('pointerdown', function(e){
    if(e.button > 0 || D || (e.pointerType === 'touch' && PH())) return;
    var h = host(e.target); if(!h) return;
    var s = e.target.closest(h._dnd.src); if(!s || !h.contains(s) || s.disabled) return;
    D = {h:h, spec:h._dnd, s:s, x:e.clientX, y:e.clientY, id:e.pointerId, on:false, g:null, over:null};
  });
  window.addEventListener('pointermove', function(e){
    if(!D || e.pointerId !== D.id) return;
    if(!D.on){
      if(Math.abs(e.clientX - D.x) + Math.abs(e.clientY - D.y) < 7) return;
      D.on = true; var r = D.s.getBoundingClientRect();
      D.ox = D.x - r.left; D.oy = D.y - r.top; D.r = r;
      var c = D.s.cloneNode(true); c.classList.remove('sel'); c.removeAttribute('id'); c.style.width = r.width + 'px'; c.style.height = r.height + 'px'; c.style.margin = '0';
      var inner = c, a, w;
      for(a = D.s.parentNode; a && a !== document.body && a.nodeType === 1; a = a.parentNode){ w = document.createElement(a.tagName); w.className = a.className; if(a.getAttribute('style')) w.setAttribute('style', a.getAttribute('style')); w.style.display = 'contents'; w.appendChild(inner); inner = w; }
      var g = document.createElement('div'); g.className = 'dnd-ghost'; g.appendChild(inner);
      document.body.appendChild(g); D.g = g; D.s.classList.add('dnd-src'); document.body.classList.add('dnd-on'); D.h.classList.add('dnd-live');
      requestAnimationFrame(tick);
    }
    e.preventDefault();
    D.g.style.transform = 'translate(' + (e.clientX - D.ox) + 'px,' + (e.clientY - D.oy) + 'px) rotate(-2deg) scale(1.04)';
    LX = e.clientX; LY = e.clientY; over();
  }, {passive:false});
  function end(e){
    if(!D || e.pointerId !== D.id) return;
    var d = D; D = null;
    if(!d.on) return;
    document.body.classList.remove('dnd-on'); d.h.classList.remove('dnd-live');
    if(d.over) d.over.classList.remove('dnd-over');
    var x = e.clientX, y = e.clientY, g = d.g, t = hit(x, y, d.spec.dst);
    if(t && d.h.contains(t) && e.type !== 'pointercancel'){
      g.remove(); d.s.classList.remove('dnd-src');
      try { d.spec.drop(d.s, t, {x:x, y:y}); } catch(err){ console.error(err); }
      swallow = true; setTimeout(function(){ swallow = false; }, 0);
      var t2 = hit(x, y, d.spec.dst);
      if(t2){ t2.classList.remove('dnd-in'); void t2.offsetWidth; t2.classList.add('dnd-in'); setTimeout(function(){ t2.classList.remove('dnd-in'); }, 520); }
    } else {
      swallow = true; setTimeout(function(){ swallow = false; }, 0);
      g.style.transition = 'transform .22s ease, opacity .22s ease';
      g.style.transform = 'translate(' + d.r.left + 'px,' + d.r.top + 'px)'; g.style.opacity = '.3';
      setTimeout(function(){ g.remove(); d.s.classList.remove('dnd-src'); }, 230);
    }
  }
  window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  document.addEventListener('click', function(e){ if(swallow){ e.stopPropagation(); e.preventDefault(); swallow = false; } }, true);
})();
})();
