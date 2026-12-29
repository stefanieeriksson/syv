// js/jobtop.js: window.jobVer: the middle of the job page (pay, hours, outlook, what you need, getting in, ways in) drawn other ways, each on its own address: /jobb/v2 to v6.
/* v2 two halves (the job, the way in), v3 the way there as steps, v4 rows like "Samma utbildning, andra dörrar", v5 questions with a short answer that open,
   v6 big figures. Every other address: the boxes in app.js (vJob), which calls view(version, id, ctx). The top, the pills, "Samma utbildning" and
   "Grannar till" are the same in all of them. Styles: css/jobtop.css. */
(function () {
  const STR = {
    job: ['Jobbet', 'The job'], way: ['Vägen in', 'The way in'], pay: ['Lön (ungefär)', 'Pay (approx.)'], hours: ['Arbetstider', 'Hours'], out: ['Jobbutsikter', 'Job outlook'], need: ['Du behöver', 'You need'], in: ['Komma in', 'Getting in'], ways: ['Vägar in', 'Ways in'],
    month: ['kr i månaden', 'kr a month'], check: ['Kolla programmet på antagning.se', 'Check the programme on antagning.se'],
    progs: ['{0} program på {1} orter', '{0} programmes in {1} towns'], prog1: ['1 program', '1 programme'], term: ['Meritvärde som krävdes förra hösten (urval 2)', 'Merit rating needed last autumn (urval 2)'], lo: ['Lägst', 'Lowest'], mid: ['Mitten', 'Middle'], hi: ['Högst', 'Highest'], hp: ['Högskoleprovet, mitten', 'The SweSAT, middle'],
    all: ['På {0} av dem kom alla behöriga in.', 'At {0} of them, every eligible applicant got in.'], allAll: ['Alla behöriga kom in på alla program.', 'Every eligible applicant got in everywhere.'], me: ['Du', 'You'], with: ['Med {0} i meritvärde', 'With a merit rating of {0}'],
    safe: ['säker', 'safe'], edge: ['på gränsen', 'on the edge'], under: ['under', 'below'], near: ['{0} av dem ligger i {1}.', '{0} of them are in {1}.'], see: ['Se alla program', 'See every programme'], fill: ['Jämför med dina betyg', 'Compare with your grades'],
    src: ['Om siffrorna', 'About the figures'], yr: ['år', 'years'], about: ['ca', 'about'], work: ['Jobba', 'Work'], study: ['Utbilda dig', 'Train'],
    qPay: ['Vad tjänar man?', 'What does it pay?'], qHours: ['När jobbar man?', 'When do you work?'], qOut: ['Finns det jobb?', 'Are there jobs?'], qNeed: ['Vad krävs?', 'What do I need?'], qWays: ['Hur lång tid tar det?', 'How long does it take?'], qIn: ['Kommer jag in?', 'Can I get in?'],
    aIn: ['Säker på {0} av {1} program', 'Safe at {0} of {1} programmes'], aMid: ['{0} program, mitten {1}', '{0} programmes, middle {1}'], route: ['Så tar du dig dit', 'How you get there'], or: ['eller', 'or']
  };
  let C;
  const s = (k, a) => { let x = STR[k][C.LANG === 'sv' ? 0 : 1]; if (a != null) [].concat(a).forEach((v, i) => { x = x.replace('{' + i + '}', v); }); return x; };
  const E = x => C.esc(x), up = x => x.charAt(0).toUpperCase() + x.slice(1), fmt = (v, d) => { const x = v.toFixed(d); return C.LANG === 'sv' ? x.replace('.', ',') : x; };

  /* ---------- the facts, taken apart ---------- */
  // "Runt 37 000 kr som ny, 44 000–50 000 kr med erfarenhet. Natt ger tillägg." gives two steps and a rest; a text that does not split that way is shown whole
  function pay(txt) {
    const re = /(?:runt |around |about )?(\d+[ ,\u00a0]\d{3}(?:–\d+[ ,\u00a0]\d{3})?) kr([^,.]*)[,.]?/gi, st = [...txt.matchAll(re)].map(m => ({ v: m[1].replace(/ /g, '\u00a0'), l: up(m[2].trim()) }));
    return st.length && st.every(x => x.l) ? { st, rest: up(txt.replace(re, '').trim()) } : { st: [], rest: txt };
  }
  const split = txt => { const m = /^(.+?(?<!t\.ex|e\.g)[.!?])\s+(?=[A-ZÅÄÖ])(.+)$/.exec(txt); return m ? [m[1], m[2]] : [txt, '']; }; // the first sentence, and the rest
  const CHECK = /\s*(Kolla programmet på antagning\.se|Check the programme on antagning\.se)\.?/;
  function facts(id) {
    const j = C.ALL[id], x = k => j[k] ? C.tx(j[k]) : '', req = x('req'), g = window.gapApi && window.gapApi.data() ? window.gapApi.job(id) : null;
    return { id, j, pay: x('pay') ? pay(x('pay')) : null, hours: x('hours') ? split(x('hours')) : null, need: req ? split(req.replace(CHECK, '')) : null, check: CHECK.test(req), route: j.routes ? '' : x('route'), routes: j.routes || [], out: j.outlook, gi: g };
  }

  /* ---------- the pieces the versions share ---------- */
  const two = a => '<p class="jv1">' + E(a[0]) + '</p>' + (a[1] ? '<p class="jvs">' + E(a[1]) + '</p>' : '');
  const payB = f => (f.pay.st.length ? '<dl class="jvpay">' + f.pay.st.map(x => '<div><dt>' + E(x.l) + '</dt><dd>' + x.v + ' <small>kr</small></dd></div>').join('') + '</dl>' + (f.pay.rest ? '<p class="jvs">' + E(f.pay.rest) + '</p>' : '') : '<p class="jv1">' + E(f.pay.rest) + '</p>');
  const outB = f => f.out ? '<p class="jv1 jvout">' + C.sun(f.out) + C.t('fc.' + f.out.o) + '</p><p class="jvs">' + C.t('j.f.' + f.out.f) + '</p>' : '<p class="jvs">' + C.t('j.outNo') + '</p>';
  const checkP = () => '<p class="jvs"><a href="https://www.antagning.se" target="_blank" rel="noopener">' + s('check') + '</a></p>';
  const needB = f => two(f.need) + (f.check ? checkP() : '');
  const total = r => r.stops[r.stops.length - 1].y, pol = f => f.routes.some(r => r.note === 'pol') ? '<p class="jvs">' + C.t('j.pol') + '</p>' : '';
  const waysB = f => f.route ? '<p class="jv1">' + E(f.route) + '</p>' : pol(f) + '<ul class="jvways">' + f.routes.map(r => '<li><header><b>' + E(C.tx(C.N.routeTypes[r.k].n)) + '</b><span>' + C.t('rp.ca', C.yrs(total(r))) + '</span></header><ol>' + r.stops.map((x, i) => '<li class="' + (i === r.stops.length - 1 ? 'dest' : x.ty) + '">' + E(C.tx(x.l)) + '</li>').join('') + '</ol></li>').join('') + '</ul>';
  // the scale: from the lowest to the highest cut-off, the middle, and you
  function meter(g) {
    const X = v => ((Math.min(22.5, Math.max(10, v)) - 10) / 12.5 * 100).toFixed(1) + '%';
    return '<div class="jvm' + (C.S.mv ? ' has' : '') + '" aria-hidden="true"><span style="left:' + X(g.lo) + ';right:calc(100% - ' + X(g.hi) + ')"></span><i style="left:' + X(g.mid) + '"></i>' + (C.S.mv ? '<b style="left:' + X(C.S.mv) + '">' + s('me') + '</b>' : '') + '</div>';
  }
  const nums = g => '<dl class="jvn">' + [['lo', g.lo], ['mid', g.mid], ['hi', g.hi]].map(x => '<div><dt>' + s(x[0]) + '</dt><dd>' + fmt(x[1], 2) + '</dd></div>').join('') + '</dl>';
  const you = g => !C.S.mv ? '' : '<div class="jvy"><p>' + s('with', fmt(C.S.mv, 1)) + '</p><div class="jvyb" aria-hidden="true">' + ['safe', 'edge', 'under'].map(k => g.c[k] ? '<i class="' + k + '" style="flex:' + g.c[k] + '"></i>' : '').join('') + '</div><p class="jvyl">' + ['safe', 'edge', 'under'].map(k => '<span><i class="' + k + '"></i><b>' + g.c[k] + '</b> ' + s(k) + '</span>').join('') + '</p></div>';
  const count = g => g.n === 1 ? s('prog1') : s('progs', [g.n, g.towns]);
  const see = f => '<a class="btn sm" href="#vagen" data-gapjob="' + f.id + '">' + s(C.S.mv ? 'see' : 'fill') + '</a>';
  function inB(f) {
    const g = f.gi, more = [g.hp ? s('hp') + ': ' + fmt(g.hp, 2) + '.' : '', g.aa && g.lo ? s('all', g.aa) : '', g.near ? s('near', g.near.map(E)) : ''].filter(Boolean).join(' ');
    return '<p class="jv1">' + count(g) + '</p>' + (g.lo ? '<p class="jvs">' + s('term') + '</p>' + meter(g) + nums(g) : '<p class="jvs">' + s('allAll') + '</p>') + you(g) + (more ? '<p class="jvs">' + more + '</p>' : '') + see(f);
  }
  const src = f => '<details class="jvsrc"><summary>' + s('src') + '</summary>' + (f.pay ? '<p>' + C.t('j.payN') + '</p>' : '') + (f.out ? '<p>' + C.t('j.outS', [C.outWhen(), E(f.j.yb.join(', '))]) + '</p>' : '') + (f.routes.length ? '<p>' + C.t('rp.from') + '</p>' : '') + '</details>';
  const near = f => f.j.p && !f.pay ? '<p class="jvs jvclose">' + C.t('j.close') + ' <a href="#job-' + f.j.p + '">' + E(C.tx(C.N.jobs[f.j.p].t)) + '</a>, ' + C.t('j.closeP') + '</p>' : '';
  const block = (k, ic, body, cls) => '<section class="jvb ' + (cls || '') + '"><h3>' + (ic ? C.ic(ic) : '') + s(k) + '</h3>' + body + '</section>';

  /* ---------- v2: two halves ---------- */
  const halves = f => '<div class="j2"><div class="j2p"><h2 class="h2">' + s('job') + '</h2>' + (f.pay ? block('pay', '', payB(f)) : '') + (f.hours ? block('hours', '', two(f.hours)) : '') + block('out', '', outB(f)) + near(f) + '</div><div class="j2p way"><h2 class="h2">' + s('way') + '</h2>' + block(f.route ? 'route' : 'ways', '', waysB(f)) + (f.need ? block('need', '', needB(f)) : '') + (f.gi ? block('in', '', inB(f)) : '') + '</div></div>' + src(f);

  /* ---------- v3: the way there, step by step ---------- */
  function road(f) {
    const st = [f.need ? ['need', needB(f)] : 0, f.gi ? ['in', inB(f)] : 0, [f.route ? 'route' : 'study', waysB(f)], ['work', (f.pay ? '<h4>' + s('pay') + '</h4>' + payB(f) : '') + (f.hours ? '<h4>' + s('hours') + '</h4>' + two(f.hours) : '') + '<h4>' + s('out') + '</h4>' + outB(f) + near(f)]].filter(Boolean);
    return '<h2 class="h2">' + s('way') + '</h2><ol class="j3" style="--n:' + st.length + '">' + st.map((x, i) => '<li><span class="j3n">' + (i + 1) + '</span><h3>' + s(x[0]) + '</h3>' + x[1] + '</li>').join('') + '</ol>' + src(f);
  }

  /* ---------- v4: rows, like "Samma utbildning, andra dörrar" ---------- */
  function rows(f) {
    const r = (k, ic, body) => '<section><header>' + C.ic(ic) + '<h3>' + s(k) + '</h3></header><div>' + body + '</div></section>';
    return '<div class="j4">' + (f.pay ? r('pay', 'chart', payB(f)) : '') + (f.hours ? r('hours', 'clock', two(f.hours)) : '') + r('out', 'user', outB(f) + near(f)) + r(f.route ? 'route' : 'ways', 'next', waysB(f)) + (f.need ? r('need', 'doc', needB(f)) : '') + (f.gi ? r('in', 'check', '<div class="j4in">' + inB(f) + '</div>') : '') + '</div>' + src(f);
  }

  /* ---------- v5: questions; the short answer shows, the rest opens ---------- */
  function asks(f) {
    const row = (k, a) => '<b>' + s(k) + '</b><span>' + a + '</span>', rest = x => x ? '<p class="jv1">' + x + '</p>' : ''; // what opens never repeats the short answer; nothing more to say: a plain row
    const q = (k, a, body) => !body ? '<div class="j5q flat">' + row(k, a) + '</div>' : '<details class="j5q"><summary>' + row(k, a) + C.ic('next') + '</summary><div>' + body + '</div></details>', g = f.gi, ps = f.pay && f.pay.st, ys = [...new Set(f.routes.map(total))].sort((a, b) => a - b);
    const span = ps && ps.length ? ps[0].v.split('–')[0] + (ps.length > 1 ? '–' + ps[ps.length - 1].v.split('–').pop() : '') + ' ' + s('month') : '';
    return '<div class="j5">' + (f.pay ? q('qPay', span || E(split(f.pay.rest)[0]), span ? payB(f) : rest(E(split(f.pay.rest)[1]))) : '') + (f.hours ? q('qHours', E(f.hours[0]), rest(E(f.hours[1]))) : '') + q('qOut', f.out ? C.sun(f.out) + C.t('fc.' + f.out.o) : C.t('j.outNo'), f.out ? rest(C.t('j.f.' + f.out.f)) : '') +
      q(f.route ? 'route' : 'qWays', f.route ? E(split(f.route)[0]) : C.t('rp.ca', ys.length > 1 ? C.yrs(ys[0]) + '–' + C.yrs(ys[ys.length - 1]) : C.yrs(ys[0])), f.route ? rest(E(split(f.route)[1])) : waysB(f)) + (f.need ? q('qNeed', E(f.need[0]), rest(E(f.need[1])) + (f.check ? checkP() : '')) : '') +
      (g ? q('qIn', C.S.mv ? s('aIn', [g.c.safe, g.n]) : g.mid ? s('aMid', [g.n, fmt(g.mid, 2)]) : count(g), inB(f)) : '') + '</div>' + near(f) + src(f);
  }

  /* ---------- v6: big figures ---------- */
  function big(f) {
    const ys = f.routes.map(total), y = ys.length ? Math.min(...ys) : null, tile = (cls, k, body) => '<section class="' + cls + '"><h3>' + s(k) + '</h3>' + body + '</section>';
    return '<div class="j6' + (f.pay ? '' : ' few') + '">' + (f.pay ? tile('tint pay', 'pay', payB(f)) : '') + tile('sun', 'out', (f.out ? C.sun(f.out) : '') + '<p class="jv1">' + (f.out ? C.t('fc.' + f.out.o) : '') + '</p><p class="jvs">' + (f.out ? C.t('j.f.' + f.out.f) : C.t('j.outNo')) + '</p>') +
      tile('yrs', f.route ? 'route' : 'ways', (y != null ? '<p class="j6b"><small>' + s('about') + '</small> ' + C.yrs(y) + ' <small>' + s('yr') + '</small></p>' : '') + waysB(f)) + (f.gi ? tile('in', 'in', inB(f)) : '') + (f.need ? tile('', 'need', needB(f)) : '') + (f.hours ? tile('', 'hours', two(f.hours)) : '') + '</div>' + near(f) + src(f);
  }

  const VIEW = { 2: halves, 3: road, 4: rows, 5: asks, 6: big };
  const box = (v, id) => { const c = C.N.sectors[C.ALL[id].sec]; return '<section class="sec jv jv-' + v + '" id="jv" data-job="' + id + '" style="--sc:' + c.c + ';--sd:' + c.d + '">' + VIEW[v](facts(id)) + '</section>'; };
  window.jobVer = {
    has: v => !!VIEW[v],
    view(v, id, ctx) {
      C = ctx; const G = window.gapApi;
      if (G) { G.ctx(C); if (!G.data()) G.load(() => { const b = document.getElementById('jv'); if (b && b.dataset.job === id && G.data()) b.outerHTML = box(v, id); }); } // the admission figures come a moment later
      return box(v, id);
    }
  };
})();
