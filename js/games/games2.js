// js/games/games2.js: taster mini-game engines, round 6: thirteen more engines
/* Nästa Hållplats, round 6: thirteen new taster engines. Same contract as games.js: GAMES[g](el, cfg, ctx, done).
   Anything that moves between places also gets el._dnd so it can be dragged (tap-to-place stays as the fallback). */
(function(){
var G = window.GAMES;
var STR = {
 compare:['Jämför med ett proffs','Compare with a pro'], same:['Samma som proffset','Same as a pro'], pro:['Proffset','A pro'], done:['Klar','Done'], reset:['Börja om','Start over'],
 pool:['Att sortera','To sort'], full:['Fullt där!','That one is full!'], tapFirst:['Tryck på ett kort först.','Tap a card first.'], left:['{0} kvar','{0} left'],
 found:['Hittade {0} av {1}','Found {0} of {1}'], okSeg:['Den där är faktiskt okej.','That one is actually fine.'], missed:['Du missade:','You missed:'], tapSus:['Tryck på det som verkar skumt.','Tap anything that looks dodgy.'],
 cap:['{0} av {1} {2}','{0} of {1} {2}'], bag:['Väskan','The bag'], packed:['Packa klart','Done packing'], tooMuch:['Får inte plats!','Doesn\'t fit!'], essentials:['Det viktiga: {0} av {1}','The essentials: {0} of {1}'], forgot:['Glömde:','Forgot:'], extra:['Onödigt:','Not needed:'], shelf:['Hyllan','The shelf'],
 any:['Alla','Any'], hits:['{0} träffar','{0} matches'], goal:['Uppdrag','Task'], gotIt:['Exakt rätt urval!','Exactly the right list!'], close:['Nära – men inte riktigt.','Close, but not quite.'], rowsOf:['{0} av {1} rader','{0} of {1} rows'],
 test:['Testa','Test it'], wired:['{0} av {1} kopplade rätt','{0} of {1} wired correctly'], wireHint:['Dra från en kontakt till vänster till rätt plats till höger.','Drag from a connector on the left to the right spot on the right.'],
 door:['Vid dörren','At the door'], kids:['Barnen','The kids'], nobody:['Ingen vid dörren just nu…','Nobody at the door right now…'], notMine:['Det där är inte mitt barn!','That\'s not my child!'], tell:['Vad säger du till föräldern?','What do you tell the parent?'], handed:['{0} av {1} barn till rätt förälder','{0} of {1} children to the right parent'], msgs:['{0} av {1} viktiga besked lämnade','{0} of {1} important messages passed on'], bye:['Hejdå!','Bye!'],
 rules:['Reglerna','The rules'], caseN:['Ärende {0} av {1}','Case {0} of {1}'], stampSum:['{0} av {1} som ett proffs','{0} of {1} like a pro'],
 inGreen:['I grönt {0} % av tiden','In the green {0}% of the time'], timeLeft:['Tid kvar','Time left'], startG:['Starta','Start'], alarm:['Larm!','Alarm!'],
 breakers:['Elcentralen','The fuse box'], rooms:['Rummen','The rooms'], labelIt:['Märk säkringarna','Label the fuses'], labelsOk:['{0} av {1} säkringar rätt märkta','{0} of {1} fuses labelled correctly'], on:['Till','On'], off:['Från','Off'],
 week:['v.{0}','wk {0}'], ends:['Projektet blir klart vecka {0}','The project finishes in week {0}'], deadline:['Deadline: vecka {0}','Deadline: week {0}'], late:['{0} veckor sent','{0} weeks late'], onTime:['I tid!','On time!'], conflict:['Börjar innan {0} är klar','Starts before {0} is done'], unplaced:['Inte inlagt än','Not scheduled yet'], tasks:['Uppgifter','Tasks'],
 their:['Deras bud','Their offer'], yours:['Ditt bud','Your offer'], bid:['Lägg bud','Make an offer'], accept:['Ta deras bud','Accept their offer'], mood:['Säljarens humör','Seller\'s mood'], deal:['Affär!','Deal!'], walked:['Säljaren reste sig och gick.','The seller got up and left.'], saved:['Du sparade {0} % mot första budet','You saved {0}% on their first offer'], round:['Runda {0} av {1}','Round {0} of {1}'],
 weights:['Hur viktigt är…','How important is…'], score:['Poäng','Score'], choose:['Välj {0}','Choose {0}'], picked:['Du valde: {0}','You picked: {0}'],
 conc:['Koncentration','Concentration'], vol:['Volym','Volume'], stockL:['Stamlösning ({0} %)','Stock solution ({0}%)'], waterL:['Vatten','Water'], send:['Skicka till analys','Send for analysis'], target:['Mål: {0} % ± {1}, minst {2} ml','Target: {0}% ± {1}, at least {2} ml'], inSpec:['Inom spec!','In spec!'], outSpec:['Utanför spec','Out of spec']
};
function S(X, k, a){ var s = (STR[k] || [k, k])[X.lang === 'en' ? 1 : 0]; if(a != null) [].concat(a).forEach(function(v, i){ s = s.split('{' + i + '}').join(v); }); return s; }
function shuffle(arr, seed){ var r = arr.slice(), s = seed || 7, i, k, t; for(i = r.length - 1; i > 0; i--){ s = s * 16807 % 2147483647; k = s % (i + 1); t = r[i]; r[i] = r[k]; r[k] = t; } return r; }
function fmt(X, v, d){ return (+v).toLocaleString(X.lang === 'en' ? 'en-GB' : 'sv-SE', {maximumFractionDigits:d == null ? 0 : d, minimumFractionDigits:d == null ? 0 : d}); }

/* ---------- bins: sort cards into labelled boxes (optional capacity), then compare ---------- */
G.bins = function(el, c, X, done){
  var n = c.items.length, at = {}, sel = null, rev = false, order = shuffle(c.items.map(function(_, i){ return i; }), c.seed || 11);
  function cnt(b){ return Object.keys(at).filter(function(k){ return at[k] === b; }).length; }
  function card(i, inBin){ var it = c.items[i], pro = rev && c.bins.filter(function(b){ return b.id === it.a; })[0];
    return '<button type="button" class="bnc' + (sel === i ? ' sel' : '') + (rev ? (at[i] === it.a ? ' ok' : ' df') : '') + '" data-i="' + i + '"' + (rev ? ' disabled' : '') + '>' + (it.ic ? X.icon(it.ic) : '') + '<span>' + X.esc(X.tx(it.t)) + '</span>' + (rev ? '<em>' + (at[i] === it.a ? S(X, 'same') : S(X, 'pro') + ': ' + X.esc(X.tx(pro.n))) + '</em>' + (it.k ? '<small>' + X.esc(X.tx(it.k)) + '</small>' : '') : '') + '</button>'; }
  function draw(){
    var pool = order.filter(function(i){ return at[i] == null; });
    var h = '<div class="bng"><div class="bnpool"><div class="lqh">' + X.icon('cards') + S(X, 'pool') + ' <b class="pill">' + pool.length + '</b></div><div class="bnpc">' + (pool.length ? pool.map(function(i){ return card(i); }).join('') : '<p class="muted small">✓</p>') + '</div></div>';
    h += '<div class="bnbins" style="--n:' + c.bins.length + '">' + c.bins.map(function(b){ var k = cnt(b.id);
      return '<div class="bnb" role="button" tabindex="0" data-b="' + b.id + '" style="--bc:' + b.c + '"><div class="bnh"><b>' + X.esc(X.tx(b.n)) + '</b>' + (b.cap ? '<span class="pill' + (k >= b.cap ? ' full' : '') + '">' + k + '/' + b.cap + '</span>' : '') + '</div>' + (b.d ? '<small class="muted">' + X.esc(X.tx(b.d)) + '</small>' : '') + Object.keys(at).filter(function(i){ return at[i] === b.id; }).map(function(i){ return card(+i, 1); }).join('') + '</div>'; }).join('') + '</div></div>';
    if(Object.keys(at).length === n && !rev) h += '<div class="gact"><button type="button" class="btn pri" data-cmp>' + S(X, 'compare') + '</button></div>';
    el.innerHTML = h;
  }
  function put(i, b){ var B0 = c.bins.filter(function(x){ return x.id === b; })[0]; if(B0.cap && cnt(b) >= B0.cap && at[i] !== b){ X.say(S(X, 'full'), 'shock'); return; } at[i] = b; sel = null; draw(); }
  el.onclick = function(e){
    if(rev) return;
    if(e.target.closest('[data-cmp]')){ rev = true; draw(); var same = c.items.filter(function(it, i){ return at[i] === it.a; }).length; if(same === n) X.confetti(el); done('<p class="big2">' + same + ' / ' + n + '</p><p>' + S(X, 'same') + '</p>'); return; }
    var b = e.target.closest('[data-i]'), bin = e.target.closest('[data-b]');
    if(b && !(bin && sel != null && +b.dataset.i !== sel)){ sel = sel === +b.dataset.i ? null : +b.dataset.i; draw(); return; }
    if(bin){ if(sel == null){ X.say(S(X, 'tapFirst'), 'think'); return; } put(sel, bin.dataset.b); }
  };
  el.onkeydown = function(e){ var bin = e.target.closest && e.target.closest('[data-b]'); if(bin && (e.key === 'Enter' || e.key === ' ') && sel != null){ e.preventDefault(); put(sel, bin.dataset.b); } };
  el._dnd = {src:'.bnc[data-i]', dst:'.bnb[data-b], .bnpool', drop:function(s, d){ if(rev) return; var i = +s.dataset.i; if(d.classList.contains('bnpool')){ delete at[i]; sel = null; draw(); return; } put(i, d.dataset.b); }};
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
    if(!fin) h += '<div class="gact"><button type="button" class="btn' + (got === bad.length ? ' pri' : '') + '" data-f>' + S(X, 'done') + '</button></div>';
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
      h += '<div class="pro2">' + (miss.length ? '<p><b>' + S(X, 'forgot') + '</b> ' + miss.map(function(it){ return X.esc(X.tx(it.t)) + (it.k ? ' – ' + X.esc(X.tx(it.k)) : ''); }).join('; ') + '</p>' : '') + (junk.length ? '<p><b>' + S(X, 'extra') + '</b> ' + junk.map(function(it){ return X.esc(X.tx(it.t)) + (it.k ? ' – ' + X.esc(X.tx(it.k)) : ''); }).join('; ') + '</p>' : '') + '</div>'; }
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
    var h = '<div class="qyg"><p class="qygoal"><b>' + X.icon('flag') + S(X, 'goal') + ':</b> ' + X.esc(X.tx(c.goal)) + '</p><div class="qyf">' + c.fields.map(function(F){
      return '<div class="qyrow"><span class="lab">' + X.esc(X.tx(F.n)) + '</span><div class="chips">' + [{v:null, n:{sv:'Alla', en:'Any'}}].concat(F.opts).map(function(o){ return '<button type="button" class="chip pk' + (f[F.k] === o.v ? ' on' : '') + '" data-k="' + F.k + '" data-v="' + (o.v == null ? '' : o.v) + '"' + (fin ? ' disabled' : '') + '>' + X.esc(X.tx(o.n)) + '</button>'; }).join('') + '</div></div>'; }).join('') + '</div>';
    h += '<div class="qyres"><div class="qyc"><b>' + S(X, 'hits', rows.length) + '</b> <small class="muted">' + S(X, 'rowsOf', [rows.length, c.rows.length]) + '</small>' + (ok ? ' <span class="chip st y">' + X.icon('check') + S(X, 'gotIt') + '</span>' : '') + '</div><table class="qyt"><thead><tr><th>' + X.esc(X.tx(c.nameCol)) + '</th>' + c.fields.map(function(F){ return '<th>' + X.esc(X.tx(F.n)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      c.rows.map(function(r){ var m = match(r); return '<tr class="' + (m ? 'm' : 'x') + (fin && c.ans.indexOf(r.n) >= 0 ? ' tgt' : '') + '"><td>' + X.esc(r.n) + '</td>' + c.fields.map(function(F){ var rv = r.f[F.k], lab = function(v){ var o = F.opts.filter(function(z){ return z.v === v; })[0]; return o ? X.tx(o.n) : v; }; return '<td>' + X.esc(Array.isArray(rv) ? rv.map(lab).join(', ') : lab(rv)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    if(!fin) h += '<div class="gact"><button type="button" class="btn' + (ok ? ' pri' : '') + '" data-f>' + S(X, 'done') + '</button></div>';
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
    if(fin && c.k) h += '<div class="pro2">' + c.left.map(function(L){ return '<p>' + (c.ans[L.id] === con[L.id] ? '✓ ' : '✗ ') + '<b>' + X.esc(X.tx(L.n)) + '</b> → ' + X.esc(X.tx(c.right.filter(function(r){ return r.id === c.ans[L.id]; })[0].n)) + (c.k[L.id] ? ': ' + X.esc(X.tx(c.k[L.id])) : '') + '</p>'; }).join('') + '</div>';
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
    var h = '<div class="pug"><div class="pudoor" data-door>' + '<div class="lqh">' + X.icon('home') + S(X, 'door') + (waiting ? ' <b class="pill">+' + waiting + '</b>' : '') + '</div>';
    if(ask){ var Q = c.parents[ask.p];
      h += '<p class="pusay">' + X.esc(X.tx(Q.thanks || {sv:'Tack! Något jag behöver veta?', en:'Thanks! Anything I need to know?'})) + '</p><p class="small muted">' + S(X, 'tell') + '</p><div class="opts2">' + ask.o.map(function(o, i){ return '<button type="button" class="opt" data-m="' + i + '">' + X.esc(X.tx(o)) + '</button>'; }).join('') + '</div>'; }
    else if(P) h += '<div class="puparent' + (served + 1 === arrived ? ' pop' : '') + '"><span class="puav" style="--pc:' + (P.c || '#7b56e2') + '">' + X.icon('user') + '</span><p class="pusay">' + X.esc(X.tx(P.say)) + '</p></div>' + (flash ? '<p class="fbk bad">' + flash + '</p>' : '') + '<p class="small muted">' + X.esc(X.tx(c.dropHint || {sv:'Dra rätt barn hit (eller tryck på barnet och sen här).', en:'Drag the right child here (or tap the child, then here).'})) + '</p>';
    else h += '<p class="muted small">' + S(X, 'nobody') + '</p>';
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
      return '<p>' + (dec[k] === K.a ? '✓ ' : '✗ ') + '<b>' + X.esc(X.tx(K.t)) + '</b>: ' + X.esc(X.tx(mine.n)) + (dec[k] === K.a ? '' : ' → ' + S(X, 'pro') + ': ' + X.esc(X.tx(b.n))) + '<br><small>' + X.esc(X.tx(K.k)) + '</small></p>'; }).join('') + '</div>';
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
      return '<div class="bkb' + (fin ? (ok ? ' ok' : ' df') : '') + '" data-b="' + b + '"><span class="bkn">' + (b + 1) + '</span><button type="button" class="bksw' + (o ? ' on' : '') + '" data-sw="' + b + '" aria-pressed="' + !!o + '"' + (fin ? ' disabled' : '') + '><i></i></button><span class="bkl">' + (L != null ? X.esc(X.tx(c.rooms[L].n)) : '…') + '</span></div>'; }).join('') + '</div></div></div>';
    if(!fin) h += '<p class="muted small center">' + X.esc(X.tx(c.hint)) + '</p><div class="gact">' + (Object.keys(lab).length === c.nb ? '<button type="button" class="btn pri" data-f>' + S(X, 'done') + '</button>' : '') + '</div>';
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
    if(!fin && all) h += '<div class="gact"><button type="button" class="btn pri" data-f>' + S(X, 'done') + '</button></div>';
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
    if(!fin) h += '<div class="gact"><button type="button" class="btn' + (ok ? ' pri' : '') + '" data-f>' + S(X, 'send') + '</button></div>';
    el.innerHTML = h + '</div></div>'; return ok;
  }
  el.oninput = function(e){ var k = e.target.dataset && e.target.dataset.v; if(!k) return; if(k === 'a') a = +e.target.value; else b = +e.target.value; draw(); var r = el.querySelector('[data-v="' + k + '"]'); if(r) r.focus(); };
  el.onclick = function(e){ if(fin || !e.target.closest('[data-f]')) return; var ok = draw(); fin = true; draw(); if(ok) X.confetti(el); done('<p class="big2">' + fmt(X, cc(), 2) + ' %</p><p>' + S(X, ok ? 'inSpec' : 'outSpec') + '</p>'); };
  draw();
};
})();
