// js/games/more.js: the taster engines added with the new professions (Dec 2026): check, body, rehab, floorplan, data, post, source, ecg ...
/* Same contract as js/games/games.js: GAMES[g](el, cfg, ctx, done), ctx = {lang, tx, esc, icon, gull, every, after, say,
   confetti}; done(summaryHTML) once. Strings for these engines live in T below (not in games.js's STR).
   check     Stop or OK: compare a card with what it should say and stop the wrong ones (medication round, prescriptions, claims)
   body      Where does it come from? Pick tests, then tap the body where the problem starts (physiotherapy)
   rehab     The rehab plan: choose the load week by week; too much hurts, too little does nothing (physiotherapy)
   floorplan Lay out a flat on a grid so the rooms meet the client's wishes (architecture)
   data      Find the pattern: switch between views of a dataset and answer questions about it (criminology, comms)
   post      Publish: build a post from parts, publish, see reach, engagement and clicks, adjust (communications)
   treaty    The joint statement: pick the wording sentence by sentence so every party signs and it still says something (diplomacy)
   booking   The booking schedule: fit patients into an afternoon, respect who can't wait, move the rest to tomorrow (healthcare admin)
   teeth     Teeth on an X-ray (or with pocket depths): pick a tooth, choose what to do with it (dentistry, dental hygiene)
   threshold Set the line for a model's score: catch the right ones without hitting the innocent (data science)
   gel       Read a DNA gel: which lane matches the reference? (molecular biology)
   signal    Share the green time at a junction between trams, buses, bikes and cars (traffic planning)
   curve     The difficulty curve: set how hard each level is so players stay in flow, playtest, adjust (game design)
   lens      One or two? Find the right lens by asking which is sharper, without giving too much (optician)
   source    Does the post hold up? Judge posts against a source text and tap the sentence that gives the twisted ones away (journalism)
   ecg       Read an ECG: measure the gaps between beats, compare the shape with a normal one, say what you see (medicine)
   register  Dig in a messy list of reports: filter, sort, find the duplicate, count, compare with other tables (criminology) */
(function(){
var G = window.GAMES;
var T = {
 n:['{0} av {1}','{0} of {1}'], next:['Nästa','Next'], fin:['Klart','Done'],
 ok:['Ser rätt ut','Looks right'], stop:['Stopp, något är fel','Stop, something is wrong'], tapRow:['Tryck på raden som är fel.','Tap the line that is wrong.'],
 should:['Så ska det vara','What it should be'], hand:['Det du har framför dig','What is in front of you'], good:['Rätt!','Right!'], miss:['Inte riktigt.','Not quite.'],
 caught:['{0} av {1} rätt','{0} of {1} right'], slipped:['Det här hade gått fel:','This would have gone wrong:'],
 tests:['Undersök','Examine'], left:['{0} kvar','{0} left'], where:['Var sitter felet? Tryck på kroppen.','Where does it come from? Tap the body.'], caseN:['Patient {0} av {1}','Patient {0} of {1}'], found:['Rätt ställe!','Right place!'], wasAt:['Det satt i: {0}','It came from: {0}'],
 week:['Vecka {0}','Week {0}'], run:['Kör veckan','Run the week'], pain:['Smärta','Pain'], strength:['Styrka','Strength'], goalR:['Mål: styrka {0} innan vecka {1}, smärtan under {2}','Goal: strength {0} by week {1}, pain under {2}'], reachedR:['Hon är tillbaka!','She is back!'], notYet:['Inte riktigt framme än.','Not quite there yet.'],
 rooms:['Rummen','The rooms'], rotate:['Vrid','Rotate'], remove:['Ta bort','Remove'], street:['Gatan (bullrigt, norr)','The street (noisy, north)'], yard:['Gården (tyst, söder, sol)','The courtyard (quiet, south, sun)'], door:['Entré','Entrance'], wishes:['Kundens önskemål','The client\'s wishes'], placeFirst:['Dra in ett rum i planen, eller tryck på ett rum först.','Drag a room into the plan, or tap a room first.'], fpPut:['{0}: tryck i planen där det ska ligga.','{0}: tap the plan where it goes.'], fpMove:['{0}: dra det, eller tryck på en ledig ruta för att flytta det.','{0}: drag it, or tap a free square to move it.'], fpClash:['Krockar med: {0}. Flytta det rummet först.','In the way: {0}. Move that room first.'], fpNoTurn:['Det finns inte plats att vrida här.','There is no space to rotate here.'], fpNoFitTurn:['Får inte plats där. Prova att vrida rummet.','Doesn\'t fit there. Try rotating the room.'], fpAllIn:['Alla rum ligger i planen.','Every room is in the plan.'], fpCell:['Rad {0}, ruta {1}','Row {0}, square {1}'], noFit:['Får inte plats där.','Doesn\'t fit there.'], met:['{0} av {1} önskemål uppfyllda','{0} of {1} wishes met'],
 tStatement:['Uttalandet','The statement'], tSend:['Lägg fram förslaget','Put the draft on the table'], tAgain:['Ändra och lägg fram igen','Revise and table it again'], tSubst:['Säger något','Says something'], tNeed:['Alla måste ligga över {0}, och uttalandet måste säga något.','Everyone has to be above {0}, and the statement has to say something.'], tDeal:['Alla skriver under!','Everyone signs!'], tHollow:['Alla skriver under, men det säger ingenting.','Everyone signs, but it says nothing.'], tNoDeal:['Ingen överenskommelse den här gången.','No agreement this time.'], tPick:['Välj en formulering i varje mening.','Pick a wording for every sentence.'],
 bkPts:['Patienterna','The patients'], bkPick:['Välj en patient och tryck sen på en tid.','Pick a patient, then tap a time.'], bkTom:['Flytta till imorgon','Move to tomorrow'], bkTomBox:['Imorgon','Tomorrow'], bkRules:['Det här måste stämma','What has to work'], bkNoFit:['Krockar eller går över tiden.','Clashes or runs past closing.'], bkMet:['{0} av {1} uppfyllt','{0} of {1} met'], bkMin:['{0} min','{0} min'], bkUnplaced:['Inte bokad än','Not booked yet'],
 thTry:['Lås gränsen','Lock the threshold'], thLine:['Gräns: {0}','Threshold: {0}'], thTP:['Rätt fångade','Correctly caught'], thFP:['Oskyldiga som fastnar','Innocent people flagged'], thFN:['Missade','Missed'], thBad:['Fuskare','Cheaters'], thGood:['Ärliga','Honest'], thRound:['Läge {0} av {1}','Situation {0} of {1}'], thHit:['Det funkar!','That works!'], thMiss:['Inte riktigt. Kolla målet.','Not quite. Check the goal.'], thLow:['lägre poäng','lower score'], thHigh:['högre poäng','higher score'],
 gelQ:['Tryck på brunnen som matchar.','Tap the lane that matches.'], gelRef:['Referens','Reference'], gelLad:['Stege','Ladder'], gelN:['Prov {0} av {1}','Sample {0} of {1}'],
 tePick:['Tryck på en tand.','Tap a tooth.'], teDo:['Vad gör du med tand {0}?','What do you do with tooth {0}?'], teDone:['{0} av {1} tänder rätt','{0} of {1} teeth right'], teUpper:['Överkäken','Upper jaw'], teLower:['Underkäken','Lower jaw'],
 sgCycle:['Ett varv i korsningen: {0} sekunder','One cycle at the junction: {0} seconds'], sgRun:['Kör en timme','Run an hour'], sgLeft:['{0} s kvar att fördela','{0} s left to share'], sgOver:['{0} s för mycket','{0} s too many'], sgOk:['Hinner över','Gets through'], sgQueue:['Kön växer','Queue grows'], sgWait:['Snittväntan per person: {0} s','Average wait per person: {0} s'], sgGoal:['Mål: ingen kö som växer, och snittväntan under {0} s','Goal: no growing queue, and average wait under {0} s'],
 cvLvl:['Bana {0}','Level {0}'], cvTest:['Speltesta','Playtest'], cvAgain:['Justera och testa igen','Adjust and test again'], cvLeft:['{0} % av spelarna klarar sista banan','{0}% of players finish the last level'], cvGoal:['Mål: minst {0} % ska nå sista banan','Goal: at least {0}% should reach the last level'], cvFlow:['Lagom','Just right'], cvEasy:['Tråkigt','Boring'], cvHard:['För svårt','Too hard'], cvSkill:['Spelarnas skicklighet','Players\' skill'], cvDiff:['Svårighet','Difficulty'],
 lnNow:['Glaset nu: {0}','Lens now: {0}'], lnAsk:['Ettan eller tvåan?','One or two?'], lnGive:['Det här blir glasögonen','These are the glasses'], lnOne:['Ettan: {0}','One: {0}'], lnTwo:['Tvåan: {0}','Two: {0}'], lnCase:['Patient {0} av {1}','Patient {0} of {1}'], lnRows:['Ser {0} av 10 rader','Reads {0} of 10 rows'], lnPerfect:['Precis rätt.','Exactly right.'], lnOver:['För starkt: skarpt, men ögonen jobbar hela tiden. Huvudvärk.','Too strong: sharp, but the eyes strain all the time. Headaches.'], lnUnder:['För svagt: fortfarande suddigt.','Too weak: still blurry.'], lnWas:['Rätt styrka var {0}.','The right strength was {0}.'],
 soPost:['Inlägg {0} av {1}','Post {0} of {1}'], soOk:['Håller','Holds up'], soBad:['Vilseleder','Misleading'], soTap:['Vilken mening i källan avslöjar det? Tryck på den.','Which sentence in the source gives it away? Tap it.'], soSum:['{0} av {1} rätt bedömda','{0} of {1} judged correctly'], soSlip:['De här lurade dig:','These fooled you:'],
 rgList:['Anmälningar','Reports'], rgNr:['Nr','No.'], rgP:['Plats','Place'], rgY:['Typ','Type'], rgA:['Senast sedd','Last seen'], rgB:['Upptäckt','Discovered'], rgF:['Ramnummer','Frame number'], rgSort:['Sortera','Sort by'], rgClear:['Rensa filter','Clear filters'], rgN:['{0} av {1} anmälningar visas','{0} of {1} reports shown'], rgNone:['Ingen anmälan matchar.','No report matches.'], rgHits:['Raderna som räknas','The rows that count'], rgHint:['Ledtråd','Hint'], rgSame:['Det här är samma cykel','These are the same bike'], rgDup:['dubblett','duplicate'],
 ekN:['Patient {0} av {1}','Patient {0} of {1}'], ekRef:['Så här ser ett normalt EKG ut','This is a normal ECG'], ekPat:['Patientens EKG','The patient\'s ECG'], ekTap:['Tryck mellan två taggar för att mäta (sekunder).','Tap between two spikes to measure (seconds).'], ekGap:['Mät mellan slag {0} och {1}','Measure between beats {0} and {1}'], ekSee:['Vad ser du?','What do you see?'], ekSum:['{0} av {1} hjärtan rätt lästa','{0} of {1} hearts read correctly'],
 q:['Fråga {0} av {1}','Question {0} of {1}'], answered:['{0} av {1} rätt','{0} of {1} right'],
 publish:['Publicera','Publish'], again:['Justera och publicera igen','Adjust and publish again'], reach:['Räckvidd','Reach'], eng:['Engagemang','Engagement'], click:['Klick','Clicks'], comments:['Kommentarer','Comments'], goalP:['Mål: {0}','Goal: {0}'], hitGoal:['Målet nått!','Goal reached!'], tries:['Försök {0} av {1}','Try {0} of {1}'], best:['Bästa försöket: {0}','Best try: {0}'], pickAll:['Välj en sak i varje rad.','Pick one thing in each row.']
};
function S(X, k, a){ var s = (T[k] || [k, k])[X.lang === 'en' ? 1 : 0]; if(a != null) [].concat(a).forEach(function(v, i){ s = s.split('{' + i + '}').join(v); }); return s; }
function e(X, v){ return X.esc(X.tx(v)); }

/* ---------- check: stop or OK, card by card ---------- */
G.check = function(el, c, X, done){
  var i = 0, mode = 0, res = [], picked = null; // mode 0 decide, 1 tap the wrong row, 2 feedback
  function card(){ return c.cards[i]; }
  function rows(list, tappable, mark){ return '<table class="ckt">' + list.map(function(r, k){ var cls = mark && mark[k] ? ' ' + mark[k] : '';
    return '<tr class="' + (tappable ? 'tap' : '') + cls + '"' + (tappable ? ' data-r="' + k + '" tabindex="0" role="button"' : '') + '><th>' + e(X, r.k) + '</th><td>' + e(X, r.v) + '</td></tr>'; }).join('') + '</table>'; }
  function draw(){
    var cd = card(), bad = cd.rows.map(function(r, k){ return r.bad ? k : -1; }).filter(function(k){ return k >= 0; });
    var mark = null;
    if(mode === 2){ mark = {}; bad.forEach(function(k){ mark[k] = 'bad'; }); if(picked != null && bad.indexOf(picked) < 0) mark[picked] = 'wrong'; }
    var h = '<div class="ckg"><div class="ckh"><span>' + S(X, 'n', [i + 1, c.cards.length]) + '</span><b>' + e(X, cd.title) + '</b></div><div class="ckp' + (cd.ref ? ' two' : '') + '">';
    if(cd.ref) h += '<div class="ckc ref"><h5>' + (c.refN ? e(X, c.refN) : S(X, 'should')) + '</h5>' + rows(cd.ref, false) + '</div>';
    h += '<div class="ckc"><h5>' + (c.cardN ? e(X, c.cardN) : S(X, 'hand')) + '</h5>' + rows(cd.rows, mode === 1, mark) + '</div></div>';
    if(mode === 0) h += '<div class="gact two"><button type="button" class="btn" data-ok>' + X.icon('check') + (c.okN ? e(X, c.okN) : S(X, 'ok')) + '</button><button type="button" class="btn danger" data-stop>' + X.icon('x') + (c.stopN ? e(X, c.stopN) : S(X, 'stop')) + '</button></div>';
    else if(mode === 1) h += '<p class="fbk">' + S(X, 'tapRow') + '</p>';
    else h += '<p class="fbk ' + (res[i] ? 'good' : 'bad') + '">' + (res[i] ? S(X, 'good') : S(X, 'miss')) + ' ' + e(X, cd.why) + '</p><div class="gact"><button type="button" class="btn pri" data-n>' + (i + 1 < c.cards.length ? S(X, 'next') : S(X, 'fin')) + '</button></div>';
    el.innerHTML = h + '</div>';
  }
  function judge(ok){ var cd = card(), anyBad = cd.rows.some(function(r){ return r.bad; }); res[i] = ok; mode = 2; draw(); if(anyBad && ok) X.say(X.lang === 'en' ? 'Phew. Glad someone checks.' : 'Puh. Skönt att någon kollar.', 'happy'); }
  el.onclick = function(ev){
    var cd = card(), anyBad = cd.rows.some(function(r){ return r.bad; });
    if(mode === 0 && ev.target.closest('[data-ok]')){ picked = null; judge(!anyBad); return; }
    if(mode === 0 && ev.target.closest('[data-stop]')){ if(!anyBad){ picked = null; judge(false); } else { mode = 1; draw(); } return; }
    var r = ev.target.closest('[data-r]'); if(mode === 1 && r){ picked = +r.dataset.r; judge(!!cd.rows[picked].bad); return; }
    if(mode === 2 && ev.target.closest('[data-n]')){
      if(i + 1 < c.cards.length){ i++; mode = 0; picked = null; draw(); return; }
      var got = res.filter(Boolean).length, miss = c.cards.filter(function(k, j){ return !res[j] && k.rows.some(function(r){ return r.bad; }); });
      if(got === c.cards.length) X.confetti(el);
      el.innerHTML = '<div class="ckg"><p class="big2">' + got + ' / ' + c.cards.length + '</p></div>';
      done('<p class="big2">' + got + ' / ' + c.cards.length + '</p><p>' + S(X, 'caught', [got, c.cards.length]) + '</p>' + (miss.length ? '<p><b>' + S(X, 'slipped') + '</b> ' + miss.map(function(k){ return e(X, k.title); }).join(', ') + '</p>' : ''));
    }
  };
  el.onkeydown = function(ev){ var r = ev.target.closest && ev.target.closest('[data-r]'); if(r && (ev.key === 'Enter' || ev.key === ' ')){ ev.preventDefault(); r.click(); } };
  draw();
};

/* ---------- source: judge posts against a source text, tap the sentence that gives the twisted ones away ---------- */
G.source = function(el, c, X, done){
  var i = 0, mode = 0, res = [], picked = null; // mode 0 decide, 1 tap the sentence, 2 feedback
  function draw(){
    var p = c.posts[i], h = '<div class="ckg"><div class="ckp two"><div class="ckc ref"><h5>' + e(X, c.srcN) + '</h5>';
    h += c.src.map(function(s, k){ var cls = mode === 1 ? ' tap' : mode === 2 && p.bad === k ? ' hit' : mode === 2 && picked === k ? ' wrong' : '';
      return '<p class="sos' + cls + '"' + (mode === 1 ? ' data-s="' + k + '" tabindex="0" role="button"' : '') + '>' + e(X, s) + '</p>'; }).join('') + '</div>';
    h += '<div><div class="ckh"><span>' + S(X, 'soPost', [i + 1, c.posts.length]) + '</span></div><div class="ckc sop"><h5>' + e(X, p.by) + '</h5><p>' + e(X, p.t) + '</p></div>';
    if(mode === 0) h += '<div class="gact two"><button type="button" class="btn" data-ok>' + X.icon('check') + S(X, 'soOk') + '</button><button type="button" class="btn danger" data-stop>' + X.icon('x') + S(X, 'soBad') + '</button></div>';
    else if(mode === 1) h += '<p class="fbk">' + S(X, 'soTap') + '</p>';
    else h += '<p class="fbk ' + (res[i] ? 'good' : 'bad') + '">' + (res[i] ? S(X, 'good') : S(X, 'miss')) + ' ' + e(X, p.why) + '</p><div class="gact"><button type="button" class="btn pri" data-n>' + (i + 1 < c.posts.length ? S(X, 'next') : S(X, 'fin')) + '</button></div>';
    el.innerHTML = h + '</div></div></div>';
  }
  function judge(ok){ res[i] = ok; mode = 2; draw(); }
  el.onclick = function(ev){
    var bad = c.posts[i].bad != null;
    if(mode === 0 && ev.target.closest('[data-ok]')){ judge(!bad); return; }
    if(mode === 0 && ev.target.closest('[data-stop]')){ if(bad){ mode = 1; draw(); } else judge(false); return; }
    var s = ev.target.closest('[data-s]'); if(mode === 1 && s){ picked = +s.dataset.s; judge(picked === c.posts[i].bad); return; }
    if(mode === 2 && ev.target.closest('[data-n]')){
      if(i + 1 < c.posts.length){ i++; mode = 0; picked = null; draw(); return; }
      var n = c.posts.length, got = res.filter(Boolean).length, miss = c.posts.filter(function(p, j){ return !res[j]; });
      if(got === n) X.confetti(el);
      el.innerHTML = '';
      done('<p class="big2">' + got + ' / ' + n + '</p><p>' + S(X, 'soSum', [got, n]) + '</p>' + (miss.length ? '<p><b>' + S(X, 'soSlip') + '</b></p><ul>' + miss.map(function(p){ return '<li>' + e(X, p.t) + '</li>'; }).join('') + '</ul>' : ''));
    }
  };
  el.onkeydown = function(ev){ var s = ev.target.closest && ev.target.closest('[data-s]'); if(s && (ev.key === 'Enter' || ev.key === ' ')){ ev.preventDefault(); s.click(); } };
  draw();
};

/* ---------- ecg: measure the gaps between beats, compare the shape, say what you see ----------
   A case: gaps (seconds between beats), a (the right option's id), and what is unusual: st (raised line after the spike),
   nop (no bump before the spike, wavy line), pp (bumps keep coming at this interval even when a beat is missing). */
var ECG_T0 = 0.4, ECG_SEC = 6; // first beat, strip length in seconds; 100 units per second
function ecgBeats(k){ var t = ECG_T0; return [t].concat(k.gaps.map(function(g){ return t += g; })); }
function ecgPath(k){
  var w = [], beats = ecgBeats(k), d = '', t, i, y; // w: waves as [centre, height, width]
  if(k.pp) for(t = ECG_T0; t < ECG_SEC; t += k.pp) w.push([t - .16, 8, .026]);
  beats.forEach(function(b){
    if(!k.pp && !k.nop) w.push([b - .16, 8, .026]);
    w.push([b - .034, -6, .01], [b, 60, .011]);
    if(k.st) w.push([b + .12, 24, .05], [b + .25, 26, .06]); else w.push([b + .034, -13, .011], [b + .28, 13, .048]);
  });
  for(i = 0; i <= ECG_SEC * 200; i++){
    t = i / 200; y = 92;
    if(k.nop) y -= 2.2 * Math.sin(t * 38) + 1.6 * Math.sin(t * 49 + 1);
    w.forEach(function(p){ var x = (t - p[0]) / p[2]; if(x > -4 && x < 4) y -= p[1] * Math.exp(-x * x / 2); });
    d += (i ? 'L' : 'M') + (t * 100).toFixed(1) + ' ' + y.toFixed(1);
  }
  return d;
}
function ecgSVG(k, inner, fresh){
  var g = '', x, W = ECG_SEC * 100;
  for(x = 20; x < W; x += 20) g += 'M' + x + ' 0V120';
  for(x = 20; x < 120; x += 20) g += 'M0 ' + x + 'H' + W;
  return '<svg viewBox="0 0 ' + W + ' 120" class="ecgs"><rect width="' + W + '" height="120" fill="#fff6f4"/><path d="' + g + '" stroke="#f3c6c0" stroke-width="1" fill="none"/>' +
    '<path d="' + ecgPath(k) + '" pathLength="1" class="' + (fresh ? 'ecgl' : '') + '" fill="none" stroke="#1d2b5a" stroke-width="2.5" stroke-linejoin="round"/>' + (inner || '') + '</svg>';
}
G.ecg = function(el, c, X, done){
  var i = 0, seen = [], pick = null, got = 0, NORMAL = {gaps:[.8, .8, .8, .8, .8, .8]};
  function gaps(k){
    var b = ecgBeats(k);
    return k.gaps.map(function(g, j){ var x1 = b[j] * 100, x2 = b[j + 1] * 100, on = seen.indexOf(j) >= 0;
      return '<g class="ecgg' + (on ? ' on' : '') + '" data-g="' + j + '" tabindex="0" role="button" aria-label="' + S(X, 'ekGap', [j + 1, j + 2]) + '"><rect x="' + (x1 + 1) + '" y="0" width="' + (x2 - x1 - 2) + '" height="120"/>' +
        (on ? '<path d="M' + (x1 + 4) + ' 30H' + (x2 - 4) + 'M' + (x1 + 4) + ' 25V35M' + (x2 - 4) + ' 25V35"/><text x="' + (x1 + x2) / 2 + '" y="21" text-anchor="middle">' + (X.lang === 'en' ? g.toFixed(2) : g.toFixed(2).replace('.', ',')) + '</text>' : '') + '</g>'; }).join('');
  }
  function draw(fresh){
    var k = c.cases[i], fin = pick != null;
    var h = '<div class="ecg"><h5>' + S(X, 'ekRef') + '</h5>' + ecgSVG(NORMAL) + '<div class="ckh"><span>' + S(X, 'ekN', [i + 1, c.cases.length]) + '</span></div><p class="bdst"><b>' + e(X, k.who) + '</b></p>';
    h += '<h5>' + S(X, 'ekPat') + '</h5>' + ecgSVG(k, gaps(k), fresh) + '<p class="muted small">' + S(X, 'ekTap') + '</p><h4 class="gh">' + S(X, 'ekSee') + '</h4><div class="opts2 ecgo">';
    h += c.opts.map(function(o){ var cls = !fin ? '' : o.id === k.a ? ' ok' : o.id === pick ? ' df' : ' dim';
      return '<button type="button" class="opt' + cls + '" data-o="' + o.id + '"' + (fin ? ' disabled' : '') + '>' + e(X, o.n) + '</button>'; }).join('') + '</div>';
    if(fin) h += '<p class="fbk ' + (pick === k.a ? 'good' : 'bad') + '">' + S(X, pick === k.a ? 'good' : 'miss') + ' ' + e(X, k.why) + '</p><div class="gact"><button type="button" class="btn pri" data-n>' + S(X, i + 1 < c.cases.length ? 'next' : 'fin') + '</button></div>';
    el.innerHTML = h + '</div>';
  }
  el.onclick = function(ev){
    var g = ev.target.closest('[data-g]'), o = ev.target.closest('[data-o]'), n = c.cases.length;
    if(g){ var j = +g.dataset.g, at = seen.indexOf(j); if(at < 0) seen.push(j); else seen.splice(at, 1); draw(); return; }
    if(o && pick == null){ pick = o.dataset.o; if(pick === c.cases[i].a) got++; draw(); return; }
    if(pick != null && ev.target.closest('[data-n]')){
      if(i + 1 < n){ i++; seen = []; pick = null; draw(true); return; }
      if(got === n) X.confetti(el);
      el.innerHTML = '';
      done('<p class="big2">' + got + ' / ' + n + '</p><p>' + S(X, 'ekSum', [got, n]) + '</p>');
    }
  };
  el.onkeydown = function(ev){ var g = ev.target.closest && ev.target.closest('[data-g]'); if(g && (ev.key === 'Enter' || ev.key === ' ')){ ev.preventDefault(); g.dispatchEvent(new MouseEvent('click', {bubbles:true})); } };
  draw(true);
};

/* ---------- register: dig in a messy list of reports ----------
   rows: p place id, y type id, a last seen, b discovered, f frame number. qs: either pair (the two rows to tap) or o (answers);
   rows = the ones that count, shown afterwards. The second row of the pair is crossed out once it is found or shown. */
G.register = function(el, c, X, done){
  var tab = 0, qi = 0, ans = null, score = 0, hint = false, fp = [], fy = [], sort = 'nr', sel = [], dup = null, top = 0;
  var DAYS = X.lang === 'en' ? ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'] : ['sön','mån','tis','ons','tor','fre','lör'];
  function when(s){ var d = new Date(s); return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + (X.lang === 'en' ? 'Oct' : 'okt') + ' <b>' + s.slice(11).replace(':', X.lang === 'en' ? ':' : '.') + '</b>'; }
  function tog(a, v){ var i = a.indexOf(v); if(i < 0) a.push(v); else a.splice(i, 1); }
  function chips(set, on, at){ return Object.keys(set).map(function(k){ var o = on.indexOf(k) >= 0; return '<button type="button" class="chip pk' + (o ? ' on' : '') + '" aria-pressed="' + o + '" data-' + at + '="' + k + '">' + e(X, set[k]) + '</button>'; }).join(''); }
  function list(q){
    var over = ans != null, hits = over ? (q.pair || q.rows) : null, tap = q.pair && !over, live = c.rows.length - (dup == null ? 0 : 1);
    var ids = c.rows.map(function(_, i){ return i; }).filter(function(i){ var r = c.rows[i]; return hits ? hits.indexOf(i) >= 0 : (!fp.length || fp.indexOf(r.p) >= 0) && (!fy.length || fy.indexOf(r.y) >= 0); });
    var key = {p:function(r){ return X.tx(c.places[r.p]); }, y:function(r){ return X.tx(c.types[r.y]); }, a:function(r){ return r.a; }, b:function(r){ return r.b; }, f:function(r){ return r.f; }}[sort];
    if(key) ids.sort(function(i, j){ return key(c.rows[i]).localeCompare(key(c.rows[j]), 'sv') || i - j; });
    var h = '';
    if(over) h += '<p class="rgn">' + S(X, 'rgHits') + '</p>';
    else {
      h += '<div class="rgf"><div class="chips">' + chips(c.places, fp, 'p') + '</div><div class="chips">' + chips(c.types, fy, 'y') + '</div><div class="rgs"><label>' + S(X, 'rgSort') + ' <select data-sort>' + [['nr','rgNr'],['p','rgP'],['y','rgY'],['a','rgA'],['b','rgB'],['f','rgF']].map(function(o){ return '<option value="' + o[0] + '"' + (sort === o[0] ? ' selected' : '') + '>' + S(X, o[1]) + '</option>'; }).join('') + '</select></label>' + (fp.length || fy.length ? '<button type="button" class="btn sm" data-clear>' + S(X, 'rgClear') + '</button>' : '') + '</div></div>';
      h += '<p class="rgn" aria-live="polite">' + S(X, 'rgN', [ids.filter(function(i){ return i !== dup; }).length, live]) + '</p>';
    }
    h += '<div class="rgl"><table class="rgt"><thead><tr>' + ['rgNr','rgP','rgY','rgA','rgB','rgF'].map(function(k){ return '<th>' + S(X, k) + '</th>'; }).join('') + '</tr></thead><tbody>' + ids.map(function(i){ var r = c.rows[i], on = sel.indexOf(i) >= 0;
      return '<tr class="' + (tap ? 'tap' : '') + (on && tap ? ' on' : '') + (i === dup ? ' dup' : '') + '"' + (tap ? ' data-r="' + i + '" tabindex="0" role="button" aria-pressed="' + on + '"' : '') + '><td class="nr">' + (i + 1) + '</td><td class="rgpl">' + e(X, c.places[r.p]) + '</td><td class="ty">' + e(X, c.types[r.y]) + '</td><td class="t1" data-l="' + S(X, 'rgA') + '">' + when(r.a) + '</td><td class="t2" data-l="' + S(X, 'rgB') + '">' + when(r.b) + '</td><td class="fr">' + X.esc(r.f) + (i === dup ? ' <em>' + S(X, 'rgDup') + '</em>' : '') + '</td></tr>'; }).join('') + '</tbody></table>' + (ids.length ? '' : '<p class="muted">' + S(X, 'rgNone') + '</p>') + '</div>';
    return h;
  }
  function other(t){ return '<p class="note">' + e(X, t.note) + '</p><table class="rgo"><thead><tr>' + t.head.map(function(x){ return '<th>' + e(X, x) + '</th>'; }).join('') + '</tr></thead><tbody>' + t.rows.map(function(r){ return '<tr>' + r.map(function(x, k){ return k ? '<td>' + fmtN(X, x) + '</td>' : '<th>' + e(X, x) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>'; }
  function draw(){
    var q = c.qs[qi], over = ans != null, old = el.querySelector('.rgl'); if(old) top = old.scrollTop;
    var h = '<div class="rgg"><div class="rgq"><span class="ckh"><span>' + S(X, 'q', [qi + 1, c.qs.length]) + '</span></span>' + (q.claim ? '<blockquote class="dtclaim">' + e(X, q.claim) + '</blockquote>' : '') + '<p class="gh">' + e(X, q.q) + '</p>';
    if(q.o) h += '<div class="opts2">' + q.o.map(function(o, k){ var cls = !over ? '' : o.ok ? ' ok' : ans === k ? ' df' : ' dim'; return '<button type="button" class="opt' + cls + '" data-a="' + k + '"' + (over ? ' disabled' : '') + '>' + e(X, o.t) + '</button>'; }).join('') + '</div>';
    else if(!over) h += '<div class="gact"><button type="button" class="btn' + (sel.length === 2 ? ' pri' : '') + '" data-same' + (sel.length === 2 ? '' : ' disabled') + '>' + S(X, 'rgSame') + ' (' + sel.length + '/2)</button></div>';
    if(!over) h += hint ? '<p class="rgh"><b>' + S(X, 'rgHint') + ':</b> ' + e(X, q.hint) + '</p>' : '<button type="button" class="btn sm" data-hint>' + S(X, 'rgHint') + '</button>';
    else { var good = q.o ? q.o[ans].ok : ans; h += '<p class="fbk ' + (good ? 'good' : 'bad') + '">' + S(X, good ? 'good' : 'miss') + ' ' + e(X, q.why) + '</p><div class="gact"><button type="button" class="btn pri" data-n>' + S(X, qi + 1 < c.qs.length ? 'next' : 'fin') + '</button></div>'; }
    h += '</div><div class="rgd"><h5>' + e(X, c.title) + '</h5><div class="seg dtt">' + [S(X, 'rgList')].concat(c.tables.map(function(t){ return e(X, t.n); })).map(function(n, k){ return '<button type="button" data-tab="' + k + '" aria-pressed="' + (k === tab) + '">' + n + '</button>'; }).join('') + '</div>' + (tab ? other(c.tables[tab - 1]) : list(q)) + '</div></div>';
    el.innerHTML = h;
    var l = el.querySelector('.rgl'); if(l) l.scrollTop = top;
  }
  function answer(a, ok){ ans = a; if(ok) score++; tab = 0; top = 0; var l = el.querySelector('.rgl'); if(l) l.scrollTop = 0; if(c.qs[qi].pair) dup = c.qs[qi].pair[1]; draw(); }
  el.onclick = function(ev){
    var t = ev.target, q = c.qs[qi], b;
    if(b = t.closest('[data-tab]')){ tab = +b.dataset.tab; draw(); return; }
    if(ans != null){
      if(!t.closest('[data-n]')) return;
      if(qi + 1 < c.qs.length){ qi++; ans = null; hint = false; fp = []; fy = []; sel = []; sort = 'nr'; tab = 0; draw(); return; }
      if(score === c.qs.length) X.confetti(el);
      el.innerHTML = '';
      done('<p class="big2">' + score + ' / ' + c.qs.length + '</p><p>' + S(X, 'answered', [score, c.qs.length]) + '</p>'); return;
    }
    if(b = t.closest('[data-p]')){ tog(fp, b.dataset.p); draw(); return; }
    if(b = t.closest('[data-y]')){ tog(fy, b.dataset.y); draw(); return; }
    if(t.closest('[data-clear]')){ fp = []; fy = []; draw(); return; }
    if(t.closest('[data-hint]')){ hint = true; draw(); return; }
    if(b = t.closest('[data-r]')){ var i = +b.dataset.r; if(sel.indexOf(i) < 0 && sel.length === 2) sel.shift(); tog(sel, i); draw(); return; }
    if(t.closest('[data-same]') && sel.length === 2){ var ok = q.pair.every(function(i){ return sel.indexOf(i) >= 0; }); answer(ok, ok); return; }
    if((b = t.closest('[data-a]')) && q.o) answer(+b.dataset.a, q.o[+b.dataset.a].ok);
  };
  el.onchange = function(ev){ if(ev.target.matches('select[data-sort]')){ sort = ev.target.value; draw(); } };
  el.onkeydown = function(ev){ var r = ev.target.closest && ev.target.closest('[data-r]'); if(r && (ev.key === 'Enter' || ev.key === ' ')){ ev.preventDefault(); r.click(); } };
  draw();
};

/* ---------- body: pick tests, then tap where the problem starts ---------- */
var ZONES = {head:[100, 30], neck:[100, 62], shoulderL:[70, 78], shoulderR:[130, 78], upperback:[100, 100], elbowL:[56, 128], elbowR:[144, 128], wristL:[48, 168], wristR:[152, 168], lowback:[100, 150], hipL:[84, 182], hipR:[116, 182], kneeL:[86, 250], kneeR:[114, 250], ankleL:[88, 318], ankleR:[112, 318], footL:[84, 340], footR:[116, 340]};
var ZN = {head:['Huvudet','Head'], neck:['Nacken','Neck'], shoulderL:['Höger axel','Right shoulder'], shoulderR:['Vänster axel','Left shoulder'], upperback:['Övre ryggen','Upper back'], elbowL:['Höger armbåge','Right elbow'], elbowR:['Vänster armbåge','Left elbow'], wristL:['Höger handled','Right wrist'], wristR:['Vänster handled','Left wrist'], lowback:['Ländryggen','Lower back'], hipL:['Höger höft','Right hip'], hipR:['Vänster höft','Left hip'], kneeL:['Höger knä','Right knee'], kneeR:['Vänster knä','Left knee'], ankleL:['Höger fotled','Right ankle'], ankleR:['Vänster fotled','Left ankle'], footL:['Höger fot','Right foot'], footR:['Vänster fot','Left foot']};
function zn(X, z){ return ZN[z][X.lang === 'en' ? 1 : 0]; }
function bodySVG(hurt, pick, ans, fin){
  var s = '<svg viewBox="0 0 200 360" class="bodyf" aria-hidden="false"><g fill="#ffd8bf" stroke="#c98d6a" stroke-width="2">' +
    '<circle cx="100" cy="30" r="22"/><rect x="90" y="50" width="20" height="16" rx="6"/><path d="M64 70 Q100 60 136 70 L132 170 Q100 182 68 170 Z"/>' +
    '<path d="M66 74 L44 172 L56 176 L78 92 Z"/><path d="M134 74 L156 172 L144 176 L122 92 Z"/><path d="M70 168 L80 340 L96 340 L100 190 Z"/><path d="M130 168 L120 340 L104 340 L100 190 Z"/></g>';
  if(hurt) s += '<g class="hurt">' + hurt.map(function(z){ var p = ZONES[z]; return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="13" fill="#ef5f50" opacity=".28"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#ef5f50" opacity=".5"/>'; }).join('') + '</g>';
  Object.keys(ZONES).forEach(function(z){ var p = ZONES[z], cls = fin ? (z === ans ? ' ans' : z === pick ? ' no' : '') : '';
    s += '<g class="bz' + cls + '" data-z="' + z + '" tabindex="0" role="button"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="11"/><title>' + z + '</title></g>'; });
  return s + '</svg>';
}
G.body = function(el, c, X, done){
  var i = 0, seen = [], pick = null, fin = false, score = 0;
  function cs(){ return c.cases[i]; }
  function draw(){
    var k = cs(), left = k.picks - seen.length;
    var h = '<div class="bdyg"><div class="bdl">' + bodySVG(k.hurt, pick, k.a, fin) + (fin ? '' : '<p class="muted small center">' + S(X, 'where') + '</p>') + '</div><div class="bdr"><span class="ckh"><span>' + S(X, 'caseN', [i + 1, c.cases.length]) + '</span></span><p class="bdst"><b>' + e(X, k.who) + '</b> ' + e(X, k.story) + '</p>';
    h += '<h5>' + S(X, 'tests') + ' <small class="muted">' + S(X, 'left', Math.max(0, left)) + '</small></h5><div class="bdt">' + k.tests.map(function(t, j){ var on = seen.indexOf(j) >= 0;
      return '<button type="button" class="clue' + (on ? ' on' : '') + '" data-t="' + j + '"' + (!on && (left <= 0 || fin) ? ' disabled' : '') + '>' + X.icon(t.ic || 'eye') + '<b>' + e(X, t.t) + '</b>' + (on ? '<span>' + e(X, t.k) + '</span>' : '') + '</button>'; }).join('') + '</div>';
    if(fin) h += '<p class="fbk ' + (pick === k.a ? 'good' : 'bad') + '">' + (pick === k.a ? S(X, 'found') : S(X, 'wasAt', zn(X, k.a))) + ' ' + e(X, k.why) + '</p><div class="gact"><button type="button" class="btn pri" data-n>' + (i + 1 < c.cases.length ? S(X, 'next') : S(X, 'fin')) + '</button></div>';
    el.innerHTML = h + '</div></div>';
  }
  el.onclick = function(ev){
    var t = ev.target.closest('[data-t]'); if(t && !t.disabled && !fin){ var j = +t.dataset.t; if(seen.indexOf(j) < 0 && seen.length < cs().picks) seen.push(j); draw(); return; }
    var z = ev.target.closest('[data-z]'); if(z && !fin){ pick = z.dataset.z; fin = true; if(pick === cs().a) score++; draw(); return; }
    if(fin && ev.target.closest('[data-n]')){
      if(i + 1 < c.cases.length){ i++; seen = []; pick = null; fin = false; draw(); return; }
      if(score === c.cases.length) X.confetti(el);
      done('<p class="big2">' + score + ' / ' + c.cases.length + '</p><p>' + S(X, 'caught', [score, c.cases.length]) + '</p>');
    }
  };
  el.onkeydown = function(ev){ var z = ev.target.closest && ev.target.closest('[data-z]'); if(z && (ev.key === 'Enter' || ev.key === ' ')){ ev.preventDefault(); z.dispatchEvent(new MouseEvent('click', {bubbles:true})); } };
  draw();
};

/* ---------- rehab: choose the load week by week ---------- */
G.rehab = function(el, c, X, done){
  var w = 0, cap = c.cap0 || 1, st = c.str0 || 20, pain = c.pain0 || 40, hist = [], lv = 1, fin = false, say = '';
  function step(L){
    var out;
    if(L === 0){ st = Math.max(0, st - 4); pain = Math.max(0, pain - 15); out = 'rest'; }
    else if(L > cap + 1){ pain = Math.min(100, pain + 35); st = Math.max(0, st - 2); out = 'over'; }
    else if(L === cap + 1){ st += 6 + L * 4; pain = Math.max(0, pain - 5); cap++; out = 'push'; }
    else { st += 2 + L * 2; pain = Math.max(0, pain - 12); out = L === cap ? 'easy' : 'under'; }
    hist.push({L:L, st:Math.round(st), pain:Math.round(pain)}); say = c.say[out] ? X.tx(c.say[out]) : '';
  }
  function chart(){
    var W = 300, H = 120, n = c.weeks, bw = W / n;
    var s = '<svg viewBox="0 0 ' + W + ' ' + (H + 18) + '" class="rhc"><line x1="0" x2="' + W + '" y1="' + (H - c.goal / 100 * H) + '" y2="' + (H - c.goal / 100 * H) + '" class="gl"/>';
    hist.forEach(function(h, k){ var bh = Math.min(100, h.st) / 100 * H; s += '<rect x="' + (k * bw + 6) + '" y="' + (H - bh) + '" width="' + (bw - 12) + '" height="' + bh + '" rx="3" class="sb"/>'; });
    if(hist.length) s += '<polyline points="' + hist.map(function(h, k){ return (k * bw + bw / 2) + ',' + (H - h.pain / 100 * H); }).join(' ') + '" class="pl"/>' + hist.map(function(h, k){ return '<circle cx="' + (k * bw + bw / 2) + '" cy="' + (H - h.pain / 100 * H) + '" r="3.5" class="pd"/>'; }).join('');
    for(var k = 0; k < n; k++) s += '<text x="' + (k * bw + bw / 2) + '" y="' + (H + 14) + '" text-anchor="middle">' + (k + 1) + '</text>';
    return s + '</svg>';
  }
  function draw(){
    var h = '<div class="rhg"><p class="muted small">' + S(X, 'goalR', [c.goal, c.weeks, c.maxPain]) + '</p><div class="rhm"><span><i class="sb"></i>' + S(X, 'strength') + ' <b>' + Math.round(st) + '</b></span><span><i class="pd"></i>' + S(X, 'pain') + ' <b>' + Math.round(pain) + '</b></span></div>' + chart();
    if(say) h += '<p class="rhsay">' + X.esc(say) + '</p>';
    if(!fin){ h += '<h5>' + S(X, 'week', w + 1) + '</h5><div class="seg rhl">' + c.levels.map(function(l, k){ return '<button type="button" data-l="' + k + '" aria-pressed="' + (lv === k) + '"><b>' + e(X, l.n) + '</b><small>' + e(X, l.d) + '</small></button>'; }).join('') + '</div><div class="gact"><button type="button" class="btn pri" data-run>' + S(X, 'run') + '</button></div>'; }
    el.innerHTML = h + '</div>';
  }
  el.onclick = function(ev){
    var b = ev.target.closest('[data-l]'); if(b && !fin){ lv = +b.dataset.l; draw(); return; }
    if(ev.target.closest('[data-run]') && !fin){ step(lv); w++;
      var ok = st >= c.goal && pain < c.maxPain;
      if(ok || w >= c.weeks){ fin = true; draw(); if(ok) X.confetti(el);
        done('<p class="big2">' + (ok ? S(X, 'reachedR') : S(X, 'notYet')) + '</p><p>' + S(X, 'strength') + ' ' + Math.round(st) + ' · ' + S(X, 'pain') + ' ' + Math.round(pain) + '</p>'); return; }
      draw(); }
  };
  draw();
};

/* ---------- floorplan: place rooms on a grid to meet the wishes ----------
   Drag a room into the plan, around in it or out of it; or tap a room, then tap where it goes. A preview shows where it
   lands. Dragging is done here (not el._dnd): the room has to show at its real size and snap to the squares. */
G.floorplan = function(el, c, X, done){
  var W = c.w, H = c.h, at = {}, rot = {}, sel = null, fin = false, msg = '', bad = false, D = null, swallow = false;
  function R(id){ return c.rooms.filter(function(r){ return r.id === id; })[0]; }
  function dims(r){ return rot[r.id] ? [r.hh, r.ww] : [r.ww, r.hh]; }
  function cells(r, p){ var d = dims(r), out = []; for(var y = 0; y < d[1]; y++) for(var x = 0; x < d[0]; x++) out.push([p[0] + x, p[1] + y]); return out; }
  function roomAt(x, y, skip){ return c.rooms.filter(function(r){ return r.id !== skip && at[r.id] && cells(r, at[r.id]).some(function(q){ return q[0] === x && q[1] === y; }); })[0]; }
  function inside(r, p){ var d = dims(r); return p[0] >= 0 && p[1] >= 0 && p[0] + d[0] <= W && p[1] + d[1] <= H; }
  function clash(r, p){ var hit = null; cells(r, p).forEach(function(q){ hit = hit || roomAt(q[0], q[1], r.id); }); return hit; }
  function fits(r, p){ return inside(r, p) && !clash(r, p); }
  // The free spot nearest to a wanted top-left corner (which may be a fraction), no further away than max squares.
  function near(r, fx, fy, max, need){
    var best = null, bd = 1e9;
    for(var y = 0; y < H; y++) for(var x = 0; x < W; x++){ var p = [x, y], dx = x - fx, dy = y - fy, d = dx * dx + dy * dy;
      if(Math.abs(dx) <= max && Math.abs(dy) <= max && d < bd && fits(r, p) && (!need || cells(r, p).some(function(q){ return q[0] === need[0] && q[1] === need[1]; }))){ best = p; bd = d; } }
    return best;
  }
  // Tapping a square puts the room over that square, as centred on it as the free space allows.
  function forTap(r, q){ var d = dims(r); return near(r, q[0] - (d[0] - 1) / 2, q[1] - (d[1] - 1) / 2, 9, q); }
  function touches(r, edge){ return cells(r, at[r.id]).some(function(q){ return (edge === 'top' && q[1] === 0) || (edge === 'bottom' && q[1] === H - 1) || (edge === 'left' && q[0] === 0) || (edge === 'right' && q[0] === W - 1); }); }
  function adj(a, b){ var B = {}; cells(b, at[b.id]).forEach(function(q){ B[q[0] + ',' + q[1]] = 1; });
    return cells(a, at[a.id]).some(function(q){ return B[(q[0] + 1) + ',' + q[1]] || B[(q[0] - 1) + ',' + q[1]] || B[q[0] + ',' + (q[1] + 1)] || B[q[0] + ',' + (q[1] - 1)]; }); }
  function open(u){ return u.t === 'all' ? !c.rooms.every(function(r){ return at[r.id]; }) : !at[u.a] || (u.b && !at[u.b]); } // its rooms aren't in the plan yet
  function rule(u){
    if(open(u)) return false;
    if(u.t === 'edge') return touches(R(u.a), u.e);
    if(u.t === 'noedge') return !touches(R(u.a), u.e);
    if(u.t === 'adj') return adj(R(u.a), R(u.b));
    if(u.t === 'apart') return !adj(R(u.a), R(u.b));
    if(u.t === 'door') return cells(R(u.a), at[u.a]).some(function(q){ return q[0] === c.door[0] && q[1] === c.door[1]; });
    return u.t === 'all';
  }
  function area(p, d){ return 'grid-column:' + (p[0] + 1) + ' / span ' + d[0] + ';grid-row:' + (p[1] + 1) + ' / span ' + d[1]; }
  function say(k, a){ msg = S(X, k, a); bad = true; }
  function draw(){
    var h = '<div class="fpg"><div class="fplan"><div class="fpedge street">' + S(X, 'street') + '</div><div class="fpgrid" style="grid-template-columns:repeat(' + W + ',minmax(0,1fr));grid-template-rows:repeat(' + H + ',minmax(0,1fr));aspect-ratio:' + W + '/' + H + '">';
    // every square has its own fixed place: without it, the grid would push the squares aside when a room lands
    for(var y = 0; y < H; y++) for(var x = 0; x < W; x++){ var isDoor = c.door[0] === x && c.door[1] === y;
      h += '<button type="button" class="fpc" data-x="' + x + '" data-y="' + y + '" style="' + area([x, y], [1, 1]) + '" aria-label="' + S(X, 'fpCell', [y + 1, x + 1]) + '"' + (fin || roomAt(x, y) ? ' disabled' : '') + '>' + (isDoor ? '<small>' + S(X, 'door') + '</small>' : '') + '</button>'; }
    c.rooms.forEach(function(r){ if(at[r.id]) h += '<button type="button" class="fpr' + (sel === r.id ? ' on' : '') + '" data-room="' + r.id + '" aria-pressed="' + (sel === r.id) + '" style="' + area(at[r.id], dims(r)) + ';--rc:' + r.c + '"' + (fin ? ' disabled' : '') + '>' + e(X, r.n) + '</button>'; });
    h += '<i class="fpdoor" style="' + area(c.door, [1, 1]) + '"></i><i class="fpshow" hidden></i></div><div class="fpedge bottom">' + S(X, 'yard') + '</div>';
    if(!fin){
      var r0 = sel && R(sel);
      h += '<p class="fphint' + (bad ? ' bad' : '') + '" aria-live="polite">' + (msg || (r0 ? S(X, at[sel] ? 'fpMove' : 'fpPut', e(X, r0.n)) : S(X, 'placeFirst'))) + '</p>';
      h += '<div class="fpact"><button type="button" class="btn sm" data-rot' + (r0 && r0.ww !== r0.hh ? '' : ' disabled') + '>' + S(X, 'rotate') + '</button><button type="button" class="btn sm" data-rm' + (r0 && at[sel] ? '' : ' disabled') + '>' + S(X, 'remove') + '</button></div>';
    }
    h += '</div><div class="fpr2">';
    if(!fin){
      var left = c.rooms.filter(function(r){ return !at[r.id]; });
      h += '<h5>' + S(X, 'rooms') + '</h5><div class="fptray">' + (left.length ? left.map(function(r){ var d = dims(r);
        return '<button type="button" class="fpchip' + (sel === r.id ? ' on' : '') + '" data-room="' + r.id + '" aria-pressed="' + (sel === r.id) + '" style="--rc:' + r.c + '"><i style="width:' + d[0] * 12 + 'px;height:' + d[1] * 12 + 'px"></i>' + e(X, r.n) + '</button>'; }).join('') : '<span class="muted small">' + S(X, 'fpAllIn') + '</span>') + '</div>';
    }
    var met = c.rules.filter(rule).length;
    h += '<h5>' + S(X, 'wishes') + ' <small class="muted">' + S(X, 'met', [met, c.rules.length]) + '</small></h5><ul class="fpw">' + c.rules.map(function(u){ var ok = rule(u), wait = !fin && open(u);
      return '<li class="' + (ok ? 'ok' : wait ? 'wait' : '') + '">' + (wait ? '<i class="fpo"></i>' : X.icon(ok ? 'check' : 'x')) + e(X, u.n) + '</li>'; }).join('') + '</ul>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn' + (met === c.rules.length ? ' pri' : '') + '" data-f>' + S(X, 'fin') + '</button></div>';
    el.innerHTML = h + '</div></div>';
    msg = ''; bad = false;
  }
  // The preview: the squares the room would take, green if it fits, red if not.
  function show(r, p, ok){ var g = el.querySelector('.fpshow'); if(!g) return; if(!p){ g.hidden = true; return; } g.hidden = false; g.className = 'fpshow' + (ok ? '' : ' no'); g.style.cssText = area(p, dims(r)); }
  function put(r, p){ at[r.id] = p; sel = r.id; }
  function turn(){
    var r = R(sel), p = at[sel], d = dims(r); rot[sel] = !rot[sel];
    if(!p) return;
    var n = dims(r), q = near(r, p[0] + (d[0] - n[0]) / 2, p[1] + (d[1] - n[1]) / 2, 1.5);
    if(q) at[sel] = q; else { rot[sel] = !rot[sel]; say('fpNoTurn'); }
  }
  function finish(){ fin = true; sel = null; var met = c.rules.filter(rule).length; if(met === c.rules.length) X.confetti(el); draw(); done('<p class="big2">' + met + ' / ' + c.rules.length + '</p><p>' + S(X, 'met', [met, c.rules.length]) + '</p>'); }
  el.onclick = function(ev){
    if(swallow){ swallow = false; return; }
    if(fin) return;
    var b = ev.target.closest('[data-room]'); if(b){ sel = sel === b.dataset.room ? null : b.dataset.room; draw(); return; }
    if(ev.target.closest('[data-rot]') && sel){ turn(); draw(); return; }
    if(ev.target.closest('[data-rm]') && sel){ delete at[sel]; draw(); return; }
    if(ev.target.closest('[data-f]')){ finish(); return; }
    var q = ev.target.closest('[data-x]'); if(!q) return;
    if(!sel){ say('placeFirst'); draw(); return; }
    var r = R(sel), p = forTap(r, [+q.dataset.x, +q.dataset.y]);
    if(p) put(r, p); else say(r.ww === r.hh ? 'noFit' : 'fpNoFitTurn');
    draw();
  };
  // Where the dragged room would land: its top-left corner in squares, null when it is held outside the plan.
  function aim(ev){
    var g = el.querySelector('.fpgrid'), b = g.getBoundingClientRect(), cw = g.clientWidth / W, d = dims(D.r);
    var fx = (ev.clientX - D.ox * cw - b.left - g.clientLeft) / cw, fy = (ev.clientY - D.oy * cw - b.top - g.clientTop) / cw, mx = fx + d[0] / 2, my = fy + d[1] / 2;
    if(mx < 0 || my < 0 || mx > W || my > H) return null;
    fx = Math.max(0, Math.min(W - d[0], fx)); fy = Math.max(0, Math.min(H - d[1], fy));
    var p = near(D.r, fx, fy, .95);
    return p ? {p:p, ok:true} : {p:[Math.round(fx), Math.round(fy)], ok:false};
  }
  function drop(){ if(D && D.g) D.g.remove(); D = null; document.body.classList.remove('dnd-on'); }
  el.onpointerdown = function(ev){
    swallow = false;
    if(fin || D || ev.button > 0) return;
    var b = ev.target.closest('.fpg [data-room]'); if(b) D = {r:R(b.dataset.room), b:b, id:ev.pointerId, x:ev.clientX, y:ev.clientY};
  };
  el.onpointermove = function(ev){
    if(!D){ // a mouse over the plan with a room picked: show where a click would put it
      if(!sel || fin || ev.pointerType !== 'mouse') return;
      var q = ev.target.closest('.fpg [data-x]'), r = R(sel), p = q && forTap(r, [+q.dataset.x, +q.dataset.y]);
      show(r, p, true); return; }
    if(ev.pointerId !== D.id) return;
    var g = el.querySelector('.fpgrid'); if(!g){ drop(); return; }
    if(!D.g){
      if(Math.abs(ev.clientX - D.x) + Math.abs(ev.clientY - D.y) < 6) return;
      var cw = g.clientWidth / W, d = dims(D.r), b = D.b.getBoundingClientRect(), placed = D.b.classList.contains('fpr');
      D.ox = placed ? (D.x - b.left) / cw : d[0] / 2; D.oy = placed ? (D.y - b.top) / cw : d[1] / 2; D.cw = cw;
      D.g = document.createElement('div'); D.g.className = 'fpr fpdrag'; D.g.textContent = X.tx(D.r.n);
      D.g.style.cssText = '--rc:' + D.r.c + ';width:' + d[0] * cw + 'px;height:' + d[1] * cw + 'px';
      document.body.appendChild(D.g); D.b.classList.add('fpsrc'); document.body.classList.add('dnd-on');
      try { el.setPointerCapture(D.id); } catch(err){}
    }
    ev.preventDefault();
    D.g.style.transform = 'translate(' + (ev.clientX - D.ox * D.cw) + 'px,' + (ev.clientY - D.oy * D.cw) + 'px)';
    var a = aim(ev); show(D.r, a && a.p, a && a.ok);
  };
  el.onpointerup = function(ev){
    if(!D || ev.pointerId !== D.id) return;
    if(!D.g){ D = null; return; } // a plain tap: onclick takes it
    var a = aim(ev), r = D.r, hit; drop(); swallow = true;
    if(!a) { if(at[r.id]) delete at[r.id]; sel = null; }
    else if(a.ok) put(r, a.p);
    else { sel = r.id; hit = clash(r, a.p); if(hit) say('fpClash', e(X, hit.n)); else say('noFit'); }
    draw();
  };
  el.onpointercancel = function(ev){ if(D && ev.pointerId === D.id){ var g = D.g; drop(); if(g) draw(); } };
  el.onpointerleave = function(){ if(!D && sel && !fin) show(null, null); };
  draw();
};

/* ---------- data: switch views of a dataset, answer questions ---------- */
G.data = function(el, c, X, done){
  var v = 0, qi = 0, ans = null, score = 0;
  function chart(view){ var mx = Math.max.apply(null, view.bars.map(function(b){ return b.v; })) || 1;
    return '<div class="dtc">' + view.bars.map(function(b){ return '<div class="dtb' + (b.hi ? ' hi' : '') + '"><span class="dtv">' + fmtN(X, b.v) + (view.unit ? ' ' + e(X, view.unit) : '') + '</span><i style="height:' + Math.max(2, b.v / mx * 100) + '%"></i><span class="dtl">' + e(X, b.l) + '</span></div>'; }).join('') + '</div>'; }
  function draw(){
    var q = c.qs[qi], view = c.views[v];
    var h = '<div class="dtg">' + (c.title ? '<h5>' + e(X, c.title) + '</h5>' : '') + '<div class="seg dtt">' + c.views.map(function(w, k){ return '<button type="button" data-v="' + k + '" aria-pressed="' + (k === v) + '">' + e(X, w.n) + '</button>'; }).join('') + '</div>' + chart(view) + (view.note ? '<p class="note">' + e(X, view.note) + '</p>' : '');
    h += '<div class="dtq"><span class="ckh"><span>' + S(X, 'q', [qi + 1, c.qs.length]) + '</span></span>' + (q.claim ? '<blockquote class="dtclaim">' + e(X, q.claim) + '</blockquote>' : '') + '<p class="gh">' + e(X, q.q) + '</p><div class="opts2">' + q.o.map(function(o, k){ var cls = ans == null ? '' : o.ok ? ' ok' : ans === k ? ' df' : ' dim';
      return '<button type="button" class="opt' + cls + '" data-a="' + k + '"' + (ans != null ? ' disabled' : '') + '>' + e(X, o.t) + '</button>'; }).join('') + '</div>';
    if(ans != null) h += '<p class="fbk">' + e(X, q.why) + '</p><div class="gact"><button type="button" class="btn pri" data-n>' + (qi + 1 < c.qs.length ? S(X, 'next') : S(X, 'fin')) + '</button></div>';
    el.innerHTML = h + '</div></div>';
  }
  el.onclick = function(ev){
    var b = ev.target.closest('[data-v]'); if(b){ v = +b.dataset.v; draw(); return; }
    b = ev.target.closest('[data-a]'); if(b && ans == null){ ans = +b.dataset.a; if(c.qs[qi].o[ans].ok) score++; draw(); return; }
    if(ans != null && ev.target.closest('[data-n]')){
      if(qi + 1 < c.qs.length){ qi++; ans = null; if(c.qs[qi].view != null) v = c.qs[qi].view; draw(); return; }
      if(score === c.qs.length) X.confetti(el);
      done('<p class="big2">' + score + ' / ' + c.qs.length + '</p><p>' + S(X, 'answered', [score, c.qs.length]) + '</p>');
    }
  };
  if(c.qs[0].view != null) v = c.qs[0].view;
  draw();
};
function fmtN(X, v){ return (+v).toLocaleString(X.lang === 'en' ? 'en-GB' : 'sv-SE'); }

/* ---------- post: build a post, publish, see the result, adjust ---------- */
G.post = function(el, c, X, done){
  var pick = {}, tries = 0, last = null, best = null, fin = false, maxT = c.tries || 2;
  function calc(){ var r = c.base.reach, en = c.base.eng, cl = c.base.click, com = [];
    c.slots.forEach(function(s){ var o = s.o[pick[s.id]]; r *= o.r || 1; en *= o.e || 1; cl *= o.c || 1; if(o.say) com.push(X.tx(o.say)); });
    var reach = Math.round(r), eng = Math.round(reach * en / 100), click = Math.round(reach * cl / 100);
    return {reach:reach, eng:eng, click:click, com:com}; }
  function val(res){ return res[c.goal.k]; }
  function meter(n, v, mx, goal){ return '<div class="pmet"><span>' + n + '</span><b>' + fmtN(X, v) + '</b><div class="mbar"><i style="width:' + Math.min(100, v / mx * 100) + '%"></i>' + (goal ? '<u style="left:' + Math.min(100, goal / mx * 100) + '%"></u>' : '') + '</div></div>'; }
  function draw(){
    var all = c.slots.every(function(s){ return pick[s.id] != null; });
    var h = '<div class="psg"><div class="psb">' + e(X, c.brief) + '</div><p class="muted small">' + S(X, 'goalP', e(X, c.goal.n)) + ' · ' + S(X, 'tries', [Math.min(tries + 1, maxT), maxT]) + '</p>';
    h += c.slots.map(function(s){ return '<div class="psl"><h5>' + e(X, s.n) + '</h5><div class="opts2 row">' + s.o.map(function(o, k){ return '<button type="button" class="opt' + (pick[s.id] === k ? ' sel' : '') + '" data-s="' + s.id + '" data-o="' + k + '"' + (fin ? ' disabled' : '') + '>' + e(X, o.t) + '</button>'; }).join('') + '</div></div>'; }).join('');
    if(last){ var mx = c.scale || {}; h += '<div class="pres">' + meter(S(X, 'reach'), last.reach, mx.reach || 20000) + meter(S(X, 'eng'), last.eng, mx.eng || 2000, c.goal.k === 'eng' ? c.goal.v : 0) + meter(S(X, 'click'), last.click, mx.click || 800, c.goal.k === 'click' ? c.goal.v : 0) + (last.com.length ? '<h5>' + S(X, 'comments') + '</h5><ul class="pcom">' + last.com.map(function(t){ return '<li>' + X.esc(t) + '</li>'; }).join('') + '</ul>' : '') + '</div>'; }
    if(!fin) h += '<div class="gact"><button type="button" class="btn pri" data-pub' + (all ? '' : ' disabled') + '>' + (tries ? S(X, 'again') : S(X, 'publish')) + '</button></div>' + (all ? '' : '<p class="muted small center">' + S(X, 'pickAll') + '</p>');
    el.innerHTML = h + '</div>';
  }
  el.onclick = function(ev){
    if(fin) return;
    var b = ev.target.closest('[data-o]'); if(b){ pick[b.dataset.s] = +b.dataset.o; draw(); return; }
    if(ev.target.closest('[data-pub]')){ last = calc(); tries++; if(!best || val(last) > val(best)) best = last;
      var hit = val(last) >= c.goal.v;
      if(hit || tries >= maxT){ fin = true; draw(); if(hit) X.confetti(el); else X.say(X.lang === 'en' ? 'The algorithm is a fickle bird. Like me.' : 'Algoritmen är en nyckfull fågel. Som jag.', 'smug');
        done('<p class="big2">' + (val(best) >= c.goal.v ? S(X, 'hitGoal') : S(X, 'best', fmtN(X, val(best)))) + '</p><p>' + S(X, 'reach') + ' ' + fmtN(X, best.reach) + ' · ' + S(X, 'eng') + ' ' + fmtN(X, best.eng) + ' · ' + S(X, 'click') + ' ' + fmtN(X, best.click) + '</p>'); return; }
      draw(); }
  };
  draw();
};
/* ---------- treaty: the joint statement ---------- */
G.treaty = function(el, c, X, done){
  var pick = {}, tries = 0, last = null, fin = false, maxT = c.tries || 3, need = c.need || 60, needS = c.needS || 50;
  var maxS = c.slots.reduce(function(a, s){ return a + Math.max.apply(null, s.o.map(function(o){ return o.s || 0; })); }, 0) || 1;
  function calc(){ var v = c.parties.map(function(p){ return p.start != null ? p.start : 50; }), sub = 0, say = [];
    c.slots.forEach(function(sl){ var o = sl.o[pick[sl.id]]; (o.v || []).forEach(function(d, k){ v[k] += d; }); sub += o.s || 0; if(o.say) say.push(X.tx(o.say)); });
    return {v: v.map(function(x){ return Math.max(0, Math.min(100, x)); }), s: Math.round(sub / maxS * 100), say: say}; }
  function signs(r){ return r.v.every(function(x){ return x >= need; }); }
  function meter(n, v, goal, col){ return '<div class="pmet"><span>' + n + '</span><b>' + v + '</b><div class="mbar"><i style="width:' + v + '%' + (col ? ';background:' + col : '') + '"></i><u style="left:' + goal + '%"></u></div></div>'; }
  function draw(){
    var all = c.slots.every(function(s){ return pick[s.id] != null; });
    var h = '<div class="trg"><div class="psb">' + e(X, c.brief) + '</div><p class="muted small">' + S(X, 'tNeed', need) + ' · ' + S(X, 'tries', [Math.min(tries + 1, maxT), maxT]) + '</p><div class="trcols"><div>';
    h += c.slots.map(function(s){ return '<div class="psl"><h5>' + e(X, s.n) + '</h5><div class="opts2">' + s.o.map(function(o, k){ return '<button type="button" class="opt' + (pick[s.id] === k ? ' sel' : '') + '" data-s="' + s.id + '" data-o="' + k + '"' + (fin ? ' disabled' : '') + '>' + e(X, o.t) + '</button>'; }).join('') + '</div></div>'; }).join('');
    h += '</div><div class="trside"><div class="trdoc"><h5>' + S(X, 'tStatement') + '</h5><p>' + c.slots.map(function(s){ return pick[s.id] != null ? e(X, s.o[pick[s.id]].t) : '<span class="trgap">...</span>'; }).join(' ') + '</p></div>';
    if(last){ h += '<div class="pres">' + c.parties.map(function(p, k){ return meter(e(X, p.n), last.v[k], need, p.c); }).join('') + meter(S(X, 'tSubst'), last.s, needS) + (last.say.length ? '<ul class="pcom">' + last.say.map(function(t){ return '<li>' + X.esc(t) + '</li>'; }).join('') + '</ul>' : '') + '</div>'; }
    h += '</div></div>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn pri" data-send' + (all ? '' : ' disabled') + '>' + (tries ? S(X, 'tAgain') : S(X, 'tSend')) + '</button></div>' + (all ? '' : '<p class="muted small center">' + S(X, 'tPick') + '</p>');
    el.innerHTML = h + '</div>';
  }
  el.onclick = function(ev){
    if(fin) return;
    var b = ev.target.closest('[data-o]'); if(b){ pick[b.dataset.s] = +b.dataset.o; draw(); return; }
    if(ev.target.closest('[data-send]')){ last = calc(); tries++;
      var deal = signs(last) && last.s >= needS;
      if(deal || tries >= maxT){ fin = true; draw();
        if(deal){ X.confetti(el); done('<p class="big2">' + S(X, 'tDeal') + '</p>'); }
        else { X.say(X.lang === 'en' ? 'Diplomacy. Like sharing a chip with another gull.' : 'Diplomati. Som att dela en pommes med en annan trut.', 'smug');
          done('<p class="big2">' + (signs(last) ? S(X, 'tHollow') : S(X, 'tNoDeal')) + '</p>'); }
        return; }
      draw(); }
  };
  draw();
};

/* ---------- booking: fit patients into the afternoon ---------- */
G.booking = function(el, c, X, done){
  var N = c.slots, at = {}, tom = {}, sel = null, fin = false, msg = '';
  var st = c.start.split(':'), m0 = (+st[0]) * 60 + (+st[1]), step = c.step || 15;
  function tl(k){ var m = m0 + k * step; return (m / 60 | 0) + ':' + ('0' + m % 60).slice(-2); }
  function P(id){ return c.pts.filter(function(p){ return p.id === id; })[0]; }
  function busy(skip){ var o = {}; (c.blocked || []).forEach(function(b){ for(var k = 0; k < b.len; k++) o[b.at + k] = 'x'; });
    Object.keys(at).forEach(function(id){ if(id === skip) return; for(var k = 0; k < P(id).len; k++) o[at[id] + k] = id; }); return o; }
  function fits(p, t){ if(t + p.len > N) return false; var o = busy(p.id); for(var k = 0; k < p.len; k++) if(o[t + k]) return false; return true; }
  function okP(p){ if(tom[p.id]) return !p.stay; if(at[p.id] == null) return false; var t = at[p.id];
    return (p.at == null || t === p.at) && (p.before == null || t < p.before) && (p.after == null || t >= p.after); }
  function draw(){
    var met = c.pts.filter(okP).length, rh = 30;
    var h = '<div class="bog"><div class="bkcal" style="grid-template-rows:repeat(' + N + ',' + rh + 'px)">';
    for(var k = 0; k < N; k++) h += '<span class="bkt" style="grid-row:' + (k + 1) + '">' + (k % 2 ? '' : tl(k)) + '</span><button type="button" class="bkc" style="grid-row:' + (k + 1) + '" data-t="' + k + '" aria-label="' + tl(k) + '"' + (fin ? ' disabled' : '') + '></button>';
    (c.blocked || []).forEach(function(b){ h += '<div class="bob boblk" style="grid-row:' + (b.at + 1) + '/span ' + b.len + '">' + e(X, b.n) + '</div>'; });
    Object.keys(at).forEach(function(id){ var p = P(id); h += '<button type="button" class="bob' + (okP(p) ? '' : ' bad') + '" style="grid-row:' + (at[id] + 1) + '/span ' + p.len + ';--rc:' + (p.c || '#9fc2ff') + '" data-un="' + id + '"' + (fin ? ' disabled' : '') + '><b>' + tl(at[id]) + '</b> ' + e(X, p.n) + '</button>'; });
    h += '</div><div class="bor"><h5>' + S(X, 'bkPts') + '</h5><div class="fptray">';
    c.pts.forEach(function(p){ var where = at[p.id] != null ? tl(at[p.id]) : tom[p.id] ? S(X, 'bkTomBox') : '';
      h += '<button type="button" class="fpchip bkchip' + (sel === p.id ? ' on' : '') + (where ? ' placed' : '') + '" style="--rc:' + (p.c || '#9fc2ff') + '" data-p="' + p.id + '"' + (fin ? ' disabled' : '') + '><i style="width:10px;height:' + (8 + p.len * 5) + 'px"></i><span>' + e(X, p.n) + '<small>' + S(X, 'bkMin', p.len * step) + (where ? ' · ' + where : '') + '</small></span></button>'; });
    h += '</div>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn" data-tom' + (sel ? '' : ' disabled') + '>' + X.icon('next') + S(X, 'bkTom') + '</button></div><p class="fbk">' + (msg || S(X, 'bkPick')) + '</p>';
    h += '<h5>' + S(X, 'bkRules') + ' <span class="muted small">' + S(X, 'bkMet', [met, c.pts.length]) + '</span></h5><ul class="fpw">' + c.pts.map(function(p){ var ok = okP(p);
      return '<li class="' + (ok ? 'ok' : '') + '">' + X.icon(ok ? 'check' : 'x') + '<span><b>' + e(X, p.n) + ':</b> ' + e(X, p.rule) + (fin && !ok && p.why ? '<br><i class="muted">' + e(X, p.why) + '</i>' : '') + '</span></li>'; }).join('') + '</ul>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn pri" data-f>' + S(X, 'fin') + '</button></div>';
    el.innerHTML = h + '</div></div>';
  }
  el.onclick = function(ev){
    if(fin) return; msg = '';
    var b;
    if((b = ev.target.closest('[data-p]'))){ sel = sel === b.dataset.p ? null : b.dataset.p; draw(); return; }
    if((b = ev.target.closest('[data-un]'))){ delete at[b.dataset.un]; sel = b.dataset.un; draw(); return; }
    if(ev.target.closest('[data-tom]') && sel){ delete at[sel]; tom[sel] = 1; sel = null; draw(); return; }
    if((b = ev.target.closest('[data-t]'))){ if(!sel){ msg = S(X, 'bkPick'); draw(); return; } var p = P(sel), t = +b.dataset.t;
      if(!fits(p, t)){ msg = S(X, 'bkNoFit'); draw(); return; } delete tom[sel]; at[sel] = t; sel = null; draw(); return; }
    if(ev.target.closest('[data-f]')){ fin = true; var met = c.pts.filter(okP).length; draw();
      if(met === c.pts.length) X.confetti(el); else X.say(X.lang === 'en' ? 'A full diary. Mine is: eat, sleep, steal a bun.' : 'Full kalender. Min är: äta, sova, sno en bulle.', 'smug');
      done('<p class="big2">' + S(X, 'bkMet', [met, c.pts.length]) + '</p>'); }
  };
  draw();
};
/* ---------- teeth: choose a treatment per tooth ---------- */
G.teeth = function(el, c, X, done){
  var sel = null, pick = {}, fin = false, acts = c.actions, def = c.def || acts[0].id;
  function tooth(t, k, row){ var x = 14 + (k % 8) * 46, y = row ? 122 : 22, up = !row, lv = t.lv || 0, mine = pick[t.id] || def, a = acts.filter(function(q){ return q.id === mine; })[0];
    var body = up ? 'M' + x + ' ' + (y + 70) + ' q0 -50 8 -66 q12 -10 24 0 q8 16 8 66 z' : 'M' + x + ' ' + y + ' q0 50 8 66 q12 10 24 0 q8 -16 8 -66 z';
    var cy = up ? y + 52 : y + 18, spot = lv ? '<circle cx="' + (x + 20 + (k % 2 ? 5 : -5)) + '" cy="' + cy + '" r="' + (2 + lv * 3) + '" fill="#26324a" opacity="' + (0.35 + lv * 0.15) + '"/>' : '';
    var ok = fin ? (mine === t.a) : null;
    return '<g class="tooth' + (sel === t.id ? ' on' : '') + (ok === true ? ' ok' : ok === false ? ' no' : '') + '" data-tooth="' + t.id + '" tabindex="0" role="button"><path d="' + body + '" class="tb"/>' + spot +
      (c.mode === 'probe' ? '<text x="' + (x + 20) + '" y="' + (up ? y + 86 : y - 6) + '" text-anchor="middle" class="tzn">' + (t.d != null ? t.d + ' mm' : '') + '</text>' : '') +
      '<text x="' + (x + 20) + '" y="' + (up ? y - 8 : y + 88) + '" text-anchor="middle" class="tzl">' + X.esc(t.id) + '</text>' + (mine !== def || fin ? '<circle cx="' + (x + 34) + '" cy="' + (up ? y + 60 : y + 10) + '" r="7" fill="' + (a.c || '#ffd23f') + '" stroke="#fff" stroke-width="2"/>' : '') + '</g>'; }
  function draw(){
    var h = '<div class="teg"><svg viewBox="0 0 390 218" class="tesvg' + (c.mode === 'probe' ? ' probe' : '') + '">' + c.teeth.slice(0, 8).map(function(t, k){ return tooth(t, k, 0); }).join('') + c.teeth.slice(8, 16).map(function(t, k){ return tooth(t, k, 1); }).join('') + '</svg>';
    h += '<div class="tekey">' + acts.map(function(a){ return '<span><i style="background:' + (a.c || '#ffd23f') + '"></i>' + e(X, a.n) + '</span>'; }).join('') + '</div>';
    if(!fin){ if(sel){ h += '<p class="fbk">' + S(X, 'teDo', X.esc(sel)) + '</p><div class="opts2 row">' + acts.map(function(a){ return '<button type="button" class="opt' + ((pick[sel] || def) === a.id ? ' sel' : '') + '" data-act="' + a.id + '">' + e(X, a.n) + '</button>'; }).join('') + '</div>'; } else h += '<p class="fbk">' + S(X, 'tePick') + '</p>';
      h += '<div class="gact"><button type="button" class="btn pri" data-f>' + S(X, 'fin') + '</button></div>'; }
    else h += '<ul class="fpw">' + c.teeth.filter(function(t){ return t.k; }).map(function(t){ var ok = (pick[t.id] || def) === t.a; return '<li class="' + (ok ? 'ok' : '') + '">' + X.icon(ok ? 'check' : 'x') + '<span><b>' + X.esc(t.id) + ':</b> ' + e(X, t.k) + '</span></li>'; }).join('') + '</ul>';
    el.innerHTML = h + '</div>';
  }
  el.onclick = function(ev){ if(fin) return; var b;
    if((b = ev.target.closest('[data-tooth]'))){ sel = b.dataset.tooth; draw(); return; }
    if((b = ev.target.closest('[data-act]')) && sel){ pick[sel] = b.dataset.act; draw(); return; }
    if(ev.target.closest('[data-f]')){ fin = true; sel = null; var n = c.teeth.filter(function(t){ return (pick[t.id] || def) === t.a; }).length; draw();
      if(n === c.teeth.length) X.confetti(el); done('<p class="big2">' + S(X, 'teDone', [n, c.teeth.length]) + '</p>'); }
  };
  draw();
};

/* ---------- threshold: where do you draw the line? ---------- */
G.threshold = function(el, c, X, done){
  var r = 0, line = c.start || 50, fin = false, res = [], said = '';
  function count(rd){ var tp = 0, fp = 0, fn = 0, pos = 0; rd.items.forEach(function(it){ if(it[1]) pos++; if(it[0] >= line){ if(it[1]) tp++; else fp++; } else if(it[1]) fn++; }); return {tp: tp, fp: fp, fn: fn, pos: pos}; }
  function meets(rd, k){ return (rd.maxFP == null || k.fp <= rd.maxFP) && (rd.minTP == null || k.tp >= rd.minTP) && (rd.maxFN == null || k.fn <= rd.maxFN); }
  function view(){
    var rd = c.rounds[r], k = count(rd), w = 380, col = {};
    var dots = rd.items.map(function(it){ var x = 10 + it[0] / 100 * (w - 20), key = Math.round(it[0] / 3); col[key] = (col[key] || 0) + 1; var y = 120 - col[key] * 11;
      return '<circle cx="' + x.toFixed(1) + '" cy="' + y + '" r="5" class="' + (it[1] ? 'thb' : 'thg') + (it[0] >= line ? ' fl' : '') + '"/>'; }).join('');
    var lx = 10 + line / 100 * (w - 20);
    return '<svg viewBox="0 0 ' + w + ' 150" class="thsvg"><rect x="' + lx + '" y="0" width="' + (w - lx) + '" height="128" class="thzone"/>' + dots + '<path d="M10 126 H' + (w - 10) + '" stroke="var(--ink)" stroke-width="2"/><path d="M' + lx + ' 0 V128" stroke="var(--coral)" stroke-width="3" stroke-dasharray="5 4"/><text x="10" y="145" class="tzl">0 · ' + S(X, 'thLow') + '</text><text x="' + (w - 10) + '" y="145" text-anchor="end" class="tzl">' + S(X, 'thHigh') + ' · 100</text></svg>' +
      '<div class="tekey"><span><i class="thb"></i>' + (c.badN ? e(X, c.badN) : S(X, 'thBad')) + '</span><span><i class="thg"></i>' + (c.goodN ? e(X, c.goodN) : S(X, 'thGood')) + '</span></div>' +
      '<p class="thlab">' + S(X, 'thLine', line) + '</p>' +
      '<div class="thnum"><div><b>' + k.tp + '</b> / ' + k.pos + '<span>' + S(X, 'thTP') + '</span></div><div class="bad"><b>' + k.fp + '</b><span>' + S(X, 'thFP') + '</span></div><div><b>' + k.fn + '</b><span>' + S(X, 'thFN') + '</span></div></div>';
  }
  function draw(){
    var rd = c.rounds[r];
    var h = '<div class="thg2"><p class="muted small">' + S(X, 'thRound', [r + 1, c.rounds.length]) + '</p><div class="psb"><b>' + e(X, rd.n) + '</b> ' + e(X, rd.goal) + '</div>';
    h += '<div class="thview">' + view() + '</div><input class="thsl" type="range" min="0" max="100" step="1" value="' + line + '" data-th aria-label="' + S(X, 'thLine', '') + '"' + (fin ? ' disabled' : '') + '>';
    h += '<p class="fbk thsaid">' + said + '</p>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn pri" data-lock>' + S(X, 'thTry') + '</button></div>';
    el.innerHTML = h + '</div>';
  }
  el.oninput = function(ev){ if(ev.target.matches('[data-th]') && !fin){ line = +ev.target.value; said = ''; el.querySelector('.thview').innerHTML = view(); el.querySelector('.thsaid').innerHTML = ''; } };
  el.onclick = function(ev){ if(fin || !ev.target.closest('[data-lock]')) return; var rd = c.rounds[r], k = count(rd), ok = meets(rd, k);
    said = (ok ? '<b class="good">' + S(X, 'thHit') + '</b> ' : '<b class="bad">' + S(X, 'thMiss') + '</b> ') + e(X, ok ? rd.yes : rd.no);
    if(ok || (res[r] = (res[r] || 0) + 1) >= 2){ res[r] = ok ? 'ok' : 'miss';
      if(r < c.rounds.length - 1){ draw(); el.querySelector('.gact').innerHTML = '<button type="button" class="btn" data-nxt>' + S(X, 'next') + X.icon('next') + '</button>'; el.querySelector('[data-nxt]').onclick = function(e2){ e2.stopPropagation(); r++; line = c.rounds[r].start || 50; said = ''; draw(); }; return; }
      fin = true; draw(); var n = c.rounds.filter(function(q, i){ return res[i] === 'ok'; }).length; if(n === c.rounds.length) X.confetti(el);
      done('<p class="big2">' + S(X, 'caught', [n, c.rounds.length]) + '</p>'); return; }
    draw(); };
  draw();
};

/* ---------- gel: which lane matches? ---------- */
G.gel = function(el, c, X, done){
  var i = 0, got = 0, ans = null;
  function lane(x, bands, cls, lab, k){ return '<g class="gl ' + cls + '"' + (k != null && ans == null ? ' data-lane="' + k + '" role="button" tabindex="0"' : '') + '><rect x="' + (x - 18) + '" y="14" width="36" height="196" rx="4" class="glw"/>' + bands.map(function(b){ var y = 30 + (100 - b) * 1.7; return '<rect x="' + (x - 14) + '" y="' + y.toFixed(1) + '" width="28" height="5" rx="2" class="gb"/>'; }).join('') + '<text x="' + x + '" y="226" text-anchor="middle" class="tzl">' + lab + '</text></g>'; }
  function draw(){
    var p = c.puzzles[i], n = p.lanes.length + 2, w = 60 + n * 50, x = 40;
    var h = '<div class="gelg"><p class="muted small">' + S(X, 'gelN', [i + 1, c.puzzles.length]) + '</p><div class="psb">' + e(X, p.q) + '</div><svg viewBox="0 0 ' + w + ' 236" class="gelsvg"><rect width="' + w + '" height="236" rx="10" class="gelbg"/>';
    h += lane(x, c.ladder || [10, 25, 40, 55, 70, 85], 'lad', S(X, 'gelLad')); x += 50;
    h += lane(x, p.ref.bands, 'ref', e(X, p.ref.n)); x += 60;
    p.lanes.forEach(function(l, k){ var cls = ans != null ? (k === p.a ? 'ok' : k === ans ? 'no' : '') : ''; h += lane(x, l.bands, cls, e(X, l.n), k); x += 50; });
    h += '</svg>';
    if(ans == null) h += '<p class="fbk">' + S(X, 'gelQ') + '</p>';
    else h += '<p class="fbk ' + (ans === p.a ? 'good' : 'bad') + '"><b>' + S(X, ans === p.a ? 'good' : 'miss') + '</b> ' + e(X, p.why) + '</p><div class="gact"><button type="button" class="btn pri" data-n>' + (i < c.puzzles.length - 1 ? S(X, 'next') : S(X, 'fin')) + '</button></div>';
    el.innerHTML = h + '</div>';
  }
  el.onclick = function(ev){ var b;
    if(ans == null && (b = ev.target.closest('[data-lane]'))){ ans = +b.dataset.lane; if(ans === c.puzzles[i].a) got++; draw(); return; }
    if(ans != null && ev.target.closest('[data-n]')){ if(i < c.puzzles.length - 1){ i++; ans = null; draw(); } else { el.onclick = null; if(got === c.puzzles.length) X.confetti(el); done('<p class="big2">' + S(X, 'answered', [got, c.puzzles.length]) + '</p>'); } }
  };
  draw();
};

/* ---------- signal: share the green time ---------- */
G.signal = function(el, c, X, done){
  var r = 0, g = {}, tries = 0, last = null, fin = false, won = 0, step = c.step || 5;
  function rd(){ return c.rounds[r]; }
  function init(){ g = {}; c.flows.forEach(function(f){ g[f.id] = f.g0 || 10; }); last = null; tries = 0; }
  function used(){ var s = c.lost || 0; c.flows.forEach(function(f){ s += g[f.id]; }); return s; }
  function calc(){ var R = rd(), C = c.cycle, tot = 0, ppl = 0, rows = [];
    c.flows.forEach(function(f){ var dem = R.dem[f.id] || 0, cap = g[f.id] / C * f.sat, ok = cap >= dem, red = C - g[f.id];
      var wait = ok ? red * red / (2 * C) : red / 2 + 60 * (1 - cap / Math.max(dem, 1)) * 3;
      var people = dem * (f.ppl || 1); tot += wait * people; ppl += people; rows.push({f: f, ok: ok, wait: Math.round(wait), dem: dem, cap: Math.round(cap)}); });
    var avg = Math.round(tot / Math.max(ppl, 1)); return {rows: rows, avg: avg, ok: rows.every(function(x){ return x.ok; }) && avg <= R.maxWait}; }
  function draw(){
    var R = rd(), left = c.cycle - used();
    var h = '<div class="sgg"><p class="muted small">' + S(X, 'thRound', [r + 1, c.rounds.length]) + ' · ' + S(X, 'sgCycle', c.cycle) + '</p><div class="psb"><b>' + e(X, R.n) + '</b> ' + e(X, R.d) + '<br><span class="muted small">' + S(X, 'sgGoal', R.maxWait) + '</span></div>';
    h += '<div class="sgbar">' + c.flows.map(function(f){ return '<i style="flex:' + g[f.id] + ';background:' + f.c + '" title="' + e(X, f.n) + '"></i>'; }).join('') + (c.lost ? '<i style="flex:' + c.lost + '" class="lost"></i>' : '') + (left > 0 ? '<i style="flex:' + left + '" class="sgfree"></i>' : '') + '</div>';
    h += '<p class="small ' + (left < 0 ? 'bad' : 'muted') + '">' + (left >= 0 ? S(X, 'sgLeft', left) : S(X, 'sgOver', -left)) + '</p><div class="sgrows">';
    c.flows.forEach(function(f){ var row = last && last.rows.filter(function(x){ return x.f.id === f.id; })[0];
      h += '<div class="sgrow"><span class="sgn"><i style="background:' + f.c + '"></i>' + e(X, f.n) + '<small>' + (R.dem[f.id] || 0) + ' ' + e(X, f.u) + '</small></span><span class="sgst"><button type="button" class="btn sm" data-dn="' + f.id + '"' + (fin ? ' disabled' : '') + '>−</button><b>' + g[f.id] + ' s</b><button type="button" class="btn sm" data-up="' + f.id + '"' + (fin ? ' disabled' : '') + '>+</button></span>' +
        (row ? '<span class="sgres ' + (row.ok ? 'ok' : 'no') + '">' + S(X, row.ok ? 'sgOk' : 'sgQueue') + '</span>' : '<span></span>') + '</div>'; });
    h += '</div>';
    if(last) h += '<p class="fbk ' + (last.ok ? 'good' : '') + '">' + S(X, 'sgWait', last.avg) + (last.ok ? ' · <b>' + S(X, 'thHit') + '</b> ' + e(X, R.yes) : '') + '</p>';
    if(!fin){ if(last && last.ok) h += '<div class="gact"><button type="button" class="btn pri" data-nxt>' + (r < c.rounds.length - 1 ? S(X, 'next') : S(X, 'fin')) + '</button></div>';
      else h += '<div class="gact"><button type="button" class="btn pri" data-go' + (left < 0 ? ' disabled' : '') + '>' + S(X, 'sgRun') + '</button></div>'; }
    el.innerHTML = h + '</div>';
  }
  function next(){ if(r < c.rounds.length - 1){ r++; last = null; tries = 0; draw(); } else { fin = true; draw(); if(won === c.rounds.length) X.confetti(el); done('<p class="big2">' + S(X, 'caught', [won, c.rounds.length]) + '</p>'); } }
  el.onclick = function(ev){ if(fin) return; var b;
    if((b = ev.target.closest('[data-up]'))){ g[b.dataset.up] += step; last = null; draw(); return; }
    if((b = ev.target.closest('[data-dn]'))){ var f = c.flows.filter(function(q){ return q.id === b.dataset.dn; })[0]; g[f.id] = Math.max(f.min || 5, g[f.id] - step); last = null; draw(); return; }
    if(ev.target.closest('[data-nxt]')){ next(); return; }
    if(ev.target.closest('[data-go]')){ last = calc(); tries++; if(last.ok) won++;
      else if(tries >= 3){ draw(); X.say(X.lang === 'en' ? 'Traffic. I just fly over it.' : 'Trafik. Jag flyger bara över den.', 'smug'); el.querySelector('.gact').innerHTML = '<button type="button" class="btn" data-nxt>' + (r < c.rounds.length - 1 ? S(X, 'next') : S(X, 'fin')) + '</button>'; return; }
      draw(); }
  };
  init(); draw();
};
/* ---------- curve: the difficulty curve ---------- */
G.curve = function(el, c, X, done){
  var r = 0, d = [], tries = 0, last = null, fin = false, won = 0;
  function R(){ return c.rounds[r]; }
  function init(){ d = R().skill.map(function(){ return R().start || 3; }); last = null; tries = 0; }
  function test(){ var Rd = R(), left = 100, rows = [];
    d.forEach(function(v, i){ var gap = v - Rd.skill[i], st = gap > Rd.band[1] ? 'hard' : gap < Rd.band[0] ? 'easy' : 'flow', q = st === 'hard' ? Rd.qHard : st === 'easy' ? Rd.qEasy : Rd.qFlow;
      left = left * (1 - q / 100); rows.push({st: st, left: Math.round(left)}); });
    return {rows: rows, left: Math.round(left), ok: left >= Rd.goal}; }
  function draw(){
    var Rd = R(), n = d.length, w = 40 + n * 52, H = 170, top = 10;
    var h = '<div class="cvg"><p class="muted small">' + S(X, 'thRound', [r + 1, c.rounds.length]) + '</p><div class="psb"><b>' + e(X, Rd.n) + '</b> ' + e(X, Rd.d) + '<br><span class="muted small">' + S(X, 'cvGoal', Rd.goal) + '</span></div>';
    h += '<svg viewBox="0 0 ' + w + ' ' + (H + 40) + '" class="cvsvg">';
    for(var k = 0; k <= 10; k += 2) h += '<path d="M30 ' + (top + H - k * H / 10) + ' H' + (w - 6) + '" class="cvgrid"/><text x="24" y="' + (top + H - k * H / 10 + 4) + '" text-anchor="end" class="tzl">' + k + '</text>';
    d.forEach(function(v, i){ var x = 40 + i * 52, st = last ? last.rows[i].st : ''; h += '<rect x="' + x + '" y="' + (top + H - v * H / 10) + '" width="34" height="' + (v * H / 10) + '" rx="4" class="cvb ' + st + '"/><text x="' + (x + 17) + '" y="' + (top + H + 16) + '" text-anchor="middle" class="tzl">' + (i + 1) + '</text>' + (last ? '<text x="' + (x + 17) + '" y="' + (top + H + 32) + '" text-anchor="middle" class="tzl">' + last.rows[i].left + '%</text>' : ''); });
    h += '<path d="' + Rd.skill.map(function(v, i){ return (i ? 'L' : 'M') + (40 + i * 52 + 17) + ' ' + (top + H - v * H / 10); }).join(' ') + '" class="cvline"/>' + Rd.skill.map(function(v, i){ return '<circle cx="' + (40 + i * 52 + 17) + '" cy="' + (top + H - v * H / 10) + '" r="4" class="cvdot"/>'; }).join('') + '</svg>';
    h += '<div class="tekey"><span><i class="cvk"></i>' + S(X, 'cvDiff') + '</span><span><i class="cvk2"></i>' + S(X, 'cvSkill') + '</span>' + (last ? '<span><i class="cvk flow"></i>' + S(X, 'cvFlow') + '</span><span><i class="cvk easy"></i>' + S(X, 'cvEasy') + '</span><span><i class="cvk hard"></i>' + S(X, 'cvHard') + '</span>' : '') + '</div>';
    if(!fin) h += '<div class="cvbtns">' + d.map(function(v, i){ return '<div><button type="button" class="btn sm" data-cu="' + i + '" aria-label="+">+</button><b>' + v + '</b><button type="button" class="btn sm" data-cd="' + i + '" aria-label="−">−</button></div>'; }).join('') + '</div>';
    if(last) h += '<p class="fbk ' + (last.ok ? 'good' : '') + '">' + S(X, 'cvLeft', last.left) + (last.ok ? ' <b>' + S(X, 'thHit') + '</b> ' + e(X, Rd.yes) : '') + '</p>';
    if(!fin){ if(last && (last.ok || tries >= 3)) h += '<div class="gact"><button type="button" class="btn pri" data-nxt>' + (r < c.rounds.length - 1 ? S(X, 'next') : S(X, 'fin')) + '</button></div>';
      else h += '<div class="gact"><button type="button" class="btn pri" data-go>' + (tries ? S(X, 'cvAgain') : S(X, 'cvTest')) + '</button></div>'; }
    el.innerHTML = h + '</div>';
  }
  el.onclick = function(ev){ if(fin) return; var b;
    if((b = ev.target.closest('[data-cu]'))){ var i = +b.dataset.cu; d[i] = Math.min(10, d[i] + 1); last = null; draw(); return; }
    if((b = ev.target.closest('[data-cd]'))){ var j = +b.dataset.cd; d[j] = Math.max(1, d[j] - 1); last = null; draw(); return; }
    if(ev.target.closest('[data-go]')){ last = test(); tries++; if(last.ok) won++; else if(tries >= 3) X.say(X.lang === 'en' ? 'Game over. I lose at every game. Except finding chips.' : 'Game over. Jag förlorar i alla spel. Utom att hitta pommes.', 'smug'); draw(); return; }
    if(ev.target.closest('[data-nxt]')){ if(r < c.rounds.length - 1){ r++; init(); draw(); } else { fin = true; draw(); if(won === c.rounds.length) X.confetti(el); done('<p class="big2">' + S(X, 'caught', [won, c.rounds.length]) + '</p>'); } }
  };
  init(); draw();
};

/* ---------- lens: one or two? ---------- */
G.lens = function(el, c, X, done){
  var i = 0, L = 0, said = '', res = [], fin = false, step = 0.25;
  function P(){ return c.cases[i]; }
  function fmt(v){ var s = (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(v).toFixed(2); return X.lang === 'en' ? s : s.replace('.', ','); }
  function rows(v){ var err = v - P().rx; return err > 0 ? Math.max(1, Math.round(10 - err * 8)) : 10; }
  function blur(v){ var err = v - P().rx; return err > 0 ? Math.min(6, err * 4) : 0; }
  function start(){ L = P().start; said = ''; }
  function draw(){
    var p = P(), letters = ['E', 'F P', 'T O Z', 'L P E D', 'P E C F D', 'E D F C Z P', 'F E L O P Z D', 'D E F P O T E C', 'L E F O D P C T', 'F D P L T C E O'], seen = rows(L);
    var h = '<div class="lng"><p class="muted small">' + S(X, 'lnCase', [i + 1, c.cases.length]) + '</p><div class="psb"><b>' + e(X, p.who) + '</b> ' + e(X, p.story) + '</div><div class="lncols"><div class="lnchart" style="filter:blur(' + blur(L).toFixed(1) + 'px)">';
    letters.forEach(function(t, k){ h += '<div style="font-size:' + (34 - k * 3) + 'px"' + (L < p.rx && k > 5 ? ' class="lnsmall"' : '') + '>' + t + '</div>'; });
    h += '</div><div class="lnside"><p class="lnval">' + S(X, 'lnNow', fmt(L)) + '</p><p class="muted small">' + S(X, 'lnRows', seen) + '</p>';
    if(!fin && res[i] == null) h += '<div class="lnbtns">' + [-1, -0.25, 0.25, 1].map(function(v){ return '<button type="button" class="btn sm" data-ld="' + v + '">' + fmt(v) + '</button>'; }).join('') + '</div><button type="button" class="btn" data-ask>' + X.icon('eye') + S(X, 'lnAsk') + '</button><p class="muted small">' + S(X, 'lnOne', fmt(L)) + ' · ' + S(X, 'lnTwo', fmt(L - step)) + '</p>';
    h += (said ? '<p class="lnsay">' + said + '</p>' : '') + '</div></div>';
    if(res[i] != null){ var err = L - p.rx; h += '<p class="fbk ' + (err === 0 ? 'good' : 'bad') + '"><b>' + (err === 0 ? S(X, 'lnPerfect') : err < 0 ? S(X, 'lnOver') : S(X, 'lnUnder')) + '</b> ' + S(X, 'lnWas', fmt(p.rx)) + ' ' + e(X, p.why) + '</p><div class="gact"><button type="button" class="btn pri" data-n>' + (i < c.cases.length - 1 ? S(X, 'next') : S(X, 'fin')) + '</button></div>'; }
    else if(!fin) h += '<div class="gact"><button type="button" class="btn pri" data-give>' + S(X, 'lnGive') + '</button></div>';
    el.innerHTML = h + '</div>';
  }
  function answer(){ var p = P(), a = L, b = L - step, ra = rows(a), rb = rows(b), en = X.lang === 'en';
    if(rb > ra) return en ? '“Two is sharper.”' : '”Tvåan är skarpare.”';
    if(b < p.rx) return en ? '“The same... but two looks smaller and darker.”' : '”Samma... men tvåan ser mindre och mörkare ut.”';
    return en ? '“About the same.”' : '”Ungefär samma.”'; }
  el.onclick = function(ev){ if(fin) return; var b;
    if((b = ev.target.closest('[data-ld]'))){ L = Math.round((L + +b.dataset.ld) * 100) / 100; L = Math.max(-10, Math.min(6, L)); said = ''; draw(); return; }
    if(ev.target.closest('[data-ask]')){ said = answer(); draw(); return; }
    if(ev.target.closest('[data-give]')){ res[i] = L === P().rx ? 1 : 0; draw(); return; }
    if(ev.target.closest('[data-n]')){ if(i < c.cases.length - 1){ i++; start(); draw(); } else { fin = true; var n = res.filter(function(x){ return x; }).length; if(n === c.cases.length) X.confetti(el); done('<p class="big2">' + S(X, 'answered', [n, c.cases.length]) + '</p>'); } }
  };
  start(); draw();
};
})();
