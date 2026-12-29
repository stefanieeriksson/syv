// js/summary.js: window.overSum: "Du, så här långt" at the top of Översikt 2: what the game has picked up about the player, five parts.
/* app.js (vTop1) calls overSum(ctx). Each part shows only when there is enough to go on, otherwise one line on how to get it. Styles: css/summary.css.
   You are: the three highest interests (S.r). You like working with: the work styles, for and against, from swiping (S.lk, S.nk). You are drawn to: the job
   areas, a score made here (areas()). Matters to you: "Sen då?" in Kompass (S.fut). You have tried: the days played and their stars (S.days, S.rate). */
(function () {
  const STR = {
    t: ['Du, så här långt', 'You, so far'], l: ['Ändras när du gör mer. Inget här är ett facit.', 'It changes as you do more. Nothing here is a verdict.'],
    is: ['Du är', 'You are'], like: ['Du gillar att jobba med', 'You like working with'], not: ['Mindre av', 'Less of'], area: ['Du dras till', 'You are drawn to'], fut: ['Viktigt för dig', 'Matters to you'], day: ['Du har testat', 'You have tried'],
    study: ['Plugga', 'Study'], move: ['Flytta', 'Move'], pay: ['Lönen', 'Pay'], more: ['och {0} till', 'and {0} more'],
    noIs: ['Svara på några situationer i Kompass.', 'Answer a few situations in Compass.'], noLike: ['Svep {0} jobb till så ser du det här.', 'Swipe {0} more jobs to see this.'], noLike1: ['Svep 1 jobb till så ser du det här.', 'Swipe 1 more job to see this.'], even: ['Inget sticker ut än. Svep lite till.', 'Nothing stands out yet. Swipe some more.'],
    noArea: ['Välj något du är nyfiken på, eller gilla några jobb.', 'Pick something you are curious about, or like a few jobs.'], noFut: ['Svara på Sen då? i Kompass.', 'Answer Later on in Compass.'], noDay: ['Spela en dag på jobbet: {0}?', 'Play a day at work: {0}?']
  };
  let C;
  const s = (k, a) => { const x = STR[k][C.LANG === 'sv' ? 0 : 1]; return a == null ? x : x.replace('{0}', a); };
  const E = x => C.esc(x), nudge = (txt, href) => '<p class="osn"><a href="' + href + '">' + E(txt) + '</a></p>';
  const list = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + (C.LANG === 'sv' ? ' och ' : ' and ') + xs[xs.length - 1];

  function is() {
    const S = C.S, top = Object.keys(S.r).filter(k => S.r[k] > 0).sort((a, b) => S.r[b] - S.r[a]).slice(0, 3);
    if (!C.enough || !top.length) return nudge(s('noIs'), '#nu');
    const mx = S.r[top[0]];
    return '<ul class="osr">' + top.map(k => { const x = C.N.riasec[k]; return '<li><b>' + E(C.tx(x.n)) + '</b><small>' + E(C.tx(x.d)) + '</small><i style="--w:' + Math.round(S.r[k] / mx * 100) + '%;--c:' + x.c + '"></i></li>'; }).join('') + '</ul>';
  }
  // a style stands out when it gets a yes clearly more (or less) often than this player's jobs do on the whole
  const NEED = 10;
  function like() {
    const S = C.S, n = Object.keys(S.sw).length, ks = Object.keys(C.N.styleNames), L = k => S.lk[k] || 0, D = k => S.nk[k] || 0, sum = f => ks.reduce((a, k) => a + f(k), 0);
    if (n < NEED && sum(L) + sum(D) < NEED * 2.5) return nudge(NEED - n === 1 ? s('noLike1') : s('noLike', NEED - n), '#swipe');
    const rate = sum(L) / Math.max(1, sum(L) + sum(D)), v = k => (L(k) + 2 * rate) / (L(k) + D(k) + 2) - rate, by = ks.slice().sort((a, b) => v(b) - v(a)), nm = k => E(C.tx(C.N.styleNames[k]));
    const up = by.filter(k => L(k) >= 2 && v(k) >= .05).slice(0, 3), no = by.filter(k => D(k) >= 3 && v(k) <= -.1 && !up.includes(k)).slice(-1);
    if (!up.length) return nudge(s('even'), '#swipe');
    const txt = list(up.map(nm)); return '<p class="osb">' + txt.charAt(0).toUpperCase() + txt.slice(1) + '</p>' + (no.length ? '<p class="oss">' + s('not') + ' ' + nm(no[0]) + '</p>' : '');
  }
  // the score per area: topics and stars 1.5 each, the share of its jobs that got a yes (up to 3, needs a few swipes to count fully),
  // and the day ratings, from -2 (one star) to +2 (five)
  function areas() {
    const S = C.S, sc = {}, add = (k, n) => { sc[k] = (sc[k] || 0) + n; }, sw = {};
    (C.N.topics || []).filter(x => (S.learn || []).includes(x.id)).forEach(x => (x.sec || []).forEach(k => add(k, 1.5)));
    Object.keys(S.pin).forEach(id => { if (C.ALL[id]) add(C.ALL[id].sec, 1.5); });
    Object.keys(S.sw).forEach(id => { if (!C.ALL[id]) return; const x = sw[C.ALL[id].sec] = sw[C.ALL[id].sec] || [0, 0]; x[0] += S.sw[id]; x[1]++; });
    Object.keys(sw).forEach(k => add(k, 3 * sw[k][0] / (sw[k][1] + 2)));
    Object.keys(C.N.jobs).forEach(id => { const r = C.rateOf(id); if (r) add(C.N.jobs[id].sec, r - 3); });
    return Object.keys(sc).filter(k => sc[k] >= 1).sort((a, b) => sc[b] - sc[a]).slice(0, 3);
  }
  function area() {
    const a = areas(); if (!a.length) return nudge(s('noArea'), '#nu');
    return '<ul class="osa">' + a.map(k => '<li><i style="--c:' + C.N.sectors[k].c + '"></i>' + E(C.tx(C.N.sectors[k].n)) + '</li>').join('') + '</ul>';
  }
  function fut() {
    const f = C.S.fut || {}, life = (f.life || []).map(i => C.t('f.life' + i)), rows = [];
    if (f.study != null) rows.push(s('study') + ': ' + C.t('f.study' + f.study)); if (f.move != null) rows.push(s('move') + ': ' + C.t('f.move' + f.move)); if (f.pay != null) rows.push(s('pay') + ': ' + C.t('f.pay' + f.pay));
    if (!life.length && !rows.length) return nudge(s('noFut'), '#nu');
    return life.map(x => '<p class="osb">' + E(x) + '</p>').join('') + rows.map(x => '<p class="oss">' + E(x) + '</p>').join('');
  }
  function day() {
    const ds = Object.keys(C.N.jobs).filter(C.doneOf).sort((a, b) => C.rateOf(b) - C.rateOf(a)), n = 4;
    if (!ds.length) { const id = C.next; return nudge(s('noDay', C.tx(C.ALL[id].t)), '#job-' + id); }
    return '<ul class="osd">' + ds.slice(0, n).map(id => '<li><a href="#job-' + id + '">' + E(C.tx(C.ALL[id].t)) + '</a>' + C.stars(id) + '</li>').join('') + '</ul>' + (ds.length > n ? '<p class="oss">' + s('more', ds.length - n) + '</p>' : '');
  }
  window.overSum = ctx => {
    C = ctx; const part = (k, body) => '<section><h3>' + s(k) + '</h3>' + body + '</section>';
    return '<section class="osum"><header><h2 class="h2">' + s('t') + '</h2><p>' + s('l') + '</p></header><div class="osi">' + part('is', is()) + '</div><div class="osg">' + part('like', like()) + part('area', area()) + part('fut', fut()) + part('day', day()) + '</div></section>';
  };
})();
