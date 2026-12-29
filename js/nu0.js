// js/nu0.js: Kompass versions 0a, 0b, 0c (/nu/v0a ...): new takes on the step-by-step original (0, in app.js), no checkboxes anywhere.
// 0a the profession page's form: a hero in the step's colour with the gull, then rows with a coloured label and toggles.
// 0b one question at a time on a stage in full colour, answers as big blocks, a black bar below with what we see so far.
// 0c a control panel: pick a corner, flip switches, slide, and see your mix move beside it.
// js/nu.js calls window.nu0View(version, ctx) and shares its helpers in window.nuKit. Same state and buttons as every other version
// (see js/nu.js), so app.js saves and matches. Only which "later on" question is open in 0b (FQ) lives here.
(function () {
  const STR = {
    n: ['{0} valda', '{0} picked'],
    of: ['{0} av {1}', '{0} of {1}'],
    two: ['{0} och {1}', '{0} and {1}'],
    mostly: ['Mest {0} och {1}', 'Mostly {0} and {1}'],
    done: ['Klart! Du är mest {0} och {1}.', 'Done! You are mostly {0} and {1}.'],
    mix: ['Din mix just nu', 'Your mix right now'],
    empty: ['Svara på några frågor så börjar din bild synas här.', 'Answer a few questions and your picture starts to show here.']
  };
  // the colours of the steps and of the questions in 0b: background and text
  const STEP = [['#2f6bff', '#fff'], ['#ff5a4e', '#000'], ['#14b37d', '#000'], ['#7b56e2', '#fff']];
  const ROWS = [['#14b37d', '#000'], ['#f0b400', '#000'], ['#7b56e2', '#fff'], ['#f08a2c', '#000'], ['#ff5a4e', '#000']];
  const STAGE = [['#2f6bff', '#fff'], ['#ff5a4e', '#000'], ['#14b37d', '#000'], ['#7b56e2', '#fff'], ['#f5c842', '#000'], ['#ff4fa3', '#000'], ['#00a6b8', '#000'], ['#ff8a1f', '#000']];
  const MOOD = ['think', 'happy', 'shock', 'smug'];
  let C, K, L, FQ = null;

  const s = (k, a) => { let x = STR[k][L]; [].concat(a == null ? [] : a).forEach((v, i) => { x = x.split('{' + i + '}').join(v); }); return x; };
  const e = x => C.esc(x);
  const vars = c => '--c:' + c[0] + ';--o:' + c[1];
  const order = () => K.TYPES.slice().sort((a, b) => C.S.r[b] - C.S.r[a]);
  const val = k => Math.max(0, C.S.r[k]);
  const pct = k => (val(k) / Math.max(4, ...K.TYPES.map(val)) * 100).toFixed(1);
  const enough = () => C.evidence() >= 3;
  const two = k => { const o = order(); return s(k, [K.tname(o[0]).toLowerCase(), K.tname(o[1]).toLowerCase()]); };
  const lists = i => i === 1 ? K.groups().map(g => [g.n, g.items]) : K.topicGroups();
  const attr = i => i === 1 ? 'data-h' : 'data-lt';
  const say = i => C.t(['nu.scL', 'nu.hobL', 'nu.ltL', 'nu.futL'][i]);
  const scen = () => C.cur < C.all ? C.N.scenarios[C.cur] : null;
  const redo = cls => '<button type="button" class="' + cls + '" id="rescen">' + C.ic('undo') + C.t('s.redo') + '</button>';
  const jobs = (n, cls) => C.topJobs(n).map(id => '<a class="' + cls + '" href="#job-' + id + '">' + C.thumb(id, 'xs') + '<span><b>' + e(C.tx(C.ALL[id].t)) + '</b><small>' + Math.round(C.fit(id) * 100) + '%</small></span></a>').join('');
  const steps = cls => '<nav class="' + cls + '">' + C.steps.map((x, i) => '<button type="button" data-nus="' + i + '" style="' + vars(STEP[i]) + '"' + (C.NUS === i ? ' aria-current="step"' : '') + '><i>' + (x[2] ? C.ic('check') : i + 1) + '</i><span><b>' + C.t(x[0]) + '</b><small>' + x[1] + '</small></span></button>').join('') + '</nav>';
  const title = () => C.ptitle(C.t('nu.t'), C.t('nu.l'));

  /* ---------- 0a: like a profession page ---------- */
  function va() {
    const i = C.NUS, q = i === 0 && scen(), P = K.picked(i), st = C.steps[i];
    const gull = '<div class="ahg">' + C.gullSVG(i === 0 && !q ? 'proud' : MOOD[i]) + '</div>';
    const head = i === 0
      ? (q ? '<span class="achip">' + C.t('s.of', [C.cur + 1, C.all]) + '</span><h2 class="aq">' + e(C.tx(q.q)) + '</h2>' : '<h2 class="aq">' + two('done') + '</h2>' + redo('alink')) + C.scDots('ndots') + '<div class="aback">' + C.scBack('alink') + '</div>'
      : '<span class="achip">' + st[1] + '</span><h2>' + C.t(st[0]) + '</h2><p>' + say(i) + '</p>';
    let body = '';
    if (q) body = '<div class="aans">' + q.o.map((o, k) => '<button type="button" data-sc="' + k + '"' + (C.S.sc[C.cur] === k ? ' class="was"' : '') + ' style="' + vars(ROWS[k]) + '"><i>' + C.ic(o[2]) + '</i><b>' + e(C.tx(o[0])) + '</b></button>').join('') + '</div>';
    else if (i === 1 || i === 2) body = '<div class="arows">' + lists(i).map((g, k) => { const n = g[1].filter(x => P.includes(x.id)).length;
      return '<section style="' + vars(ROWS[k % 5]) + '"><header><h3>' + e(g[0]) + '</h3><p>' + s('n', n) + '</p></header><div>' + g[1].map(x => K.toggle(attr(i), x, P.includes(x.id), 'apick')).join('') + '</div></section>'; }).join('') + '</div>';
    else if (i === 3) body = '<div class="arows afut" style="' + vars(STEP[3]) + '">' + K.futQs().map((f, k) => '<section><header>' + C.ic(K.FI[k]) + '<h3>' + e(f[1]) + '</h3></header><div>' + f[2].map(o => '<button type="button" class="apick" data-fut="' + f[0] + '" data-fv="' + o[0] + '" aria-pressed="' + K.futOn(f[0], o[0], f[3]) + '">' + e(o[1]) + '</button>').join('') + '</div></section>').join('') + '</div>';
    const o = order();
    const so = '<section class="aso"><h2>' + C.t('nu.so') + '</h2>' + (!enough() ? '<p class="amute">' + C.t('nu.soN') + '</p>' : '<ul class="amix">' + o.slice(0, 3).map(k => '<li style="--c:' + K.col(k) + '"><b>' + K.tname(k) + '</b><small>' + e(K.cap(C.tx(C.N.riasec[k].d))) + '</small><span><i data-an="a' + k + '" style="--v:' + pct(k) + '"></i></span></li>').join('') + '</ul><h3>' + C.t('nu.jobs') + '</h3><div class="ajobs">' + jobs(4, 'ajob') + '</div><a class="alink" href="#overview">' + C.t('nu.all') + '</a>') + '</section>';
    return '<div class="n0 n0a" style="' + vars(STEP[i]) + '">' + title() + steps('asteps') + '<article class="ahero">' + gull + '<div class="aht">' + head + '</div></article>' + body + '<div class="anav">' + K.stepNav('abtn') + '</div>' + so + '</div>';
  }

  /* ---------- 0b: one question at a time, on a stage in full colour ---------- */
  function vb() {
    const i = C.NUS, q = i === 0 && scen(), Q = K.futQs();
    if (i !== 3) FQ = null; else if (FQ == null) { const f = Q.findIndex(x => !K.futChosen(x).length); FQ = f < 0 ? 0 : f; }
    const top = order()[0];
    const c = i === 0 ? (q ? STAGE[C.cur % 8] : [K.col(top), K.on(top)]) : i === 1 ? ['#7b56e2', '#fff'] : i === 2 ? ['#14b37d', '#000'] : STAGE[(FQ + 5) % 8];
    let main = '', dots = '';
    const big = (small, text, extra) => '<div class="bq"><small>' + small + '</small><h2>' + text + '</h2>' + (extra || '') + '</div>';
    if (i === 0) {
      dots = C.scDots('ndots');
      main = q ? big(C.t('s.of', [C.cur + 1, C.all]), e(C.tx(q.q))) + '<div class="bans n4">' + q.o.map((o, k) => '<button type="button" data-sc="' + k + '"' + (C.S.sc[C.cur] === k ? ' class="was"' : '') + '><i>' + C.ic(o[2]) + '</i><b>' + e(C.tx(o[0])) + '</b></button>').join('') + '</div><div class="bback">' + C.scBack('blink') + '</div>'
        : big(C.t('s.of', [C.n, C.all]), two('done'), '<p>' + e(K.cap(C.tx(C.N.riasec[top].d))) + '.</p>') + '<div class="bback">' + redo('blink') + C.scBack('blink') + '</div>';
    } else if (i === 3) {
      const f = Q[FQ];
      dots = '<div class="prog scdots ndots">' + Q.map((x, k) => '<button type="button" class="' + (k === FQ ? 'c' : K.futChosen(x).length ? 'd' : '') + '" data-fq="' + k + '" aria-label="' + s('of', [k + 1, Q.length]) + '"></button>').join('') + '</div>';
      main = big(s('of', [FQ + 1, Q.length]), e(f[1])) + '<div class="bans n' + (f[2].length > 4 ? 3 : f[2].length) + ' low">' + f[2].map(o => '<button type="button" data-fut="' + f[0] + '" data-fv="' + o[0] + '" aria-pressed="' + K.futOn(f[0], o[0], f[3]) + '"><b>' + e(o[1]) + '</b></button>').join('') + '</div>'
        + '<div class="bback">' + (FQ > 0 ? '<button type="button" class="blink" data-fq="' + (FQ - 1) + '">' + C.ic('back') + C.t('s.prev') + '</button>' : '') + '</div>';
    } else {
      const P = K.picked(i);
      main = big(s('n', P.length), C.t(C.steps[i][0]), '<p>' + say(i) + '</p>') + '<div class="bwall">' + lists(i).map(g => '<section><h3>' + e(g[0]) + '</h3><div>' + g[1].map(x => K.toggle(attr(i), x, P.includes(x.id), 'bpick')).join('') + '</div></section>').join('') + '</div>';
    }
    const all = K.TYPES.map(val).reduce((a, b) => a + b, 0) || 1;
    const bar = enough() ? '<div class="bso"><b>' + two('mostly') + '</b><span class="bmix">' + order().map(k => '<i title="' + K.tname(k) + '" data-an="b' + k + '" style="--c:' + K.col(k) + ';--v:' + (val(k) / all * 100).toFixed(1) + '"></i>').join('') + '</span></div><div class="bjobs">' + jobs(3, 'bjob') + '</div>' : '<div class="bso"><b>' + s('empty') + '</b></div>';
    return '<div class="n0 n0b" style="' + vars(c) + '">' + title() + '<section class="bstage"><header>' + steps('bsteps') + dots + '</header>' + main + '<footer>' + bar + '<div class="bnav">' + K.stepNav('bbtn') + '</div></footer></section></div>';
  }

  /* ---------- 0c: a control panel, and your mix that moves beside it ---------- */
  const sw = (at, id, name, isOn, c) => '<button type="button" class="csw" role="switch" ' + at + ' aria-checked="' + isOn + '" style="--c:' + c + '"><span>' + e(name) + '</span><i data-an="s' + id + '" style="--v:' + (isOn ? 1 : 0) + '"></i></button>';
  function vc() {
    const i = C.NUS, q = i === 0 && scen();
    let main = '';
    if (i === 0) {
      main = C.scDots('ndots');
      if (q) main += '<div class="ccorner">' + q.o.map((o, k) => { const t = o[1][0]; return '<button type="button" class="p' + k + (C.S.sc[C.cur] === k ? ' was' : '') + '" data-sc="' + k + '" style="--c:' + K.col(t) + ';--o:' + K.on(t) + '"><i>' + C.ic(o[2]) + '</i><b>' + e(C.tx(o[0])) + '</b></button>'; }).join('') + '<div class="cmid"><small>' + C.t('s.of', [C.cur + 1, C.all]) + '</small><h2>' + e(C.tx(q.q)) + '</h2></div></div><div class="cback">' + C.scBack('alink') + '</div>';
      else main += '<div class="cdone"><h2>' + two('done') + '</h2>' + redo('alink') + C.scBack('alink') + '</div>';
    } else if (i < 3) {
      const P = K.picked(i);
      main = '<p class="csay">' + say(i) + '</p><div class="cgroups">' + lists(i).map(g => '<section><h3>' + e(g[0]) + '</h3>' + g[1].map(x => sw(attr(i) + '="' + x.id + '"', x.id, C.tx(x.n), P.includes(x.id), K.col(x.r[0]))).join('') + '</section>').join('') + '</div>';
    } else {
      const f = C.S.fut || {};
      main = '<p class="csay">' + say(3) + '</p><div class="cfut">' + K.futQs().map(x => {
        const at = o => 'data-fut="' + x[0] + '" data-fv="' + o[0] + '"';
        let h = '<section' + (x[3] || x[0] === 'home' ? ' class="wide"' : '') + '><h3>' + e(x[1]) + '</h3>';
        if (x[3]) h += '<div class="clife">' + x[2].map(o => sw(at(o), 'l' + o[0], o[1], K.futOn('life', o[0], true), '#000')).join('') + '</div>';
        else if (x[0] === 'home') h += '<div class="chome">' + x[2].map(o => '<button type="button" ' + at(o) + ' aria-pressed="' + K.futOn('home', o[0]) + '">' + e(o[1]) + '</button>').join('') + '</div>';
        else { const v = f[x[0]], n = x[2].length; h += '<div class="cslide' + (v == null ? ' none' : '') + '" style="--n:' + n + '"><span class="ctr"><i data-an="k' + x[0] + '" style="--v:' + (v == null ? 0 : v) + '"></i></span>' + x[2].map(o => '<button type="button" ' + at(o) + ' aria-pressed="' + (v === o[0]) + '">' + e(o[1]) + '</button>').join('') + '</div>'; }
        return h + '</section>'; }).join('') + '</div>';
    }
    const eq = '<aside class="ceq"><h2>' + s('mix') + '</h2><p>' + (enough() ? two('mostly') + '.' : s('empty')) + '</p><div class="cbars">' + K.TYPES.map(k => '<div style="--c:' + K.col(k) + ';--o:' + K.on(k) + '"><i data-an="e' + k + '" style="--v:' + pct(k) + '"></i><b>' + K.tname(k) + '</b></div>').join('') + '</div>' + (enough() ? '<h3>' + C.t('nu.jobs') + '</h3><div class="cjobs">' + jobs(4, 'cjob') + '</div><a class="alink" href="#overview">' + C.t('nu.all') + '</a>' : '') + '</aside>';
    return '<div class="n0 n0c">' + title() + steps('csteps') + '<div class="cgrid"><section class="cmain">' + main + '<div class="anav">' + K.stepNav('abtn') + '</div></section>' + eq + '</div></div>';
  }

  // 0b: which "later on" question is open; a picked answer goes on to the next one by itself (not where you can pick several)
  document.addEventListener('click', ev => {
    if (!document.querySelector('.n0b')) return;
    const f = ev.target.closest('[data-fq]'); if (f) { FQ = +f.dataset.fq; C.re(); return; }
    const a = ev.target.closest('.n0b [data-fut]');
    if (a && a.dataset.fut !== 'life' && a.getAttribute('aria-pressed') !== 'true') { const k = FQ; setTimeout(() => { if (FQ === k && C.NUS === 3 && document.querySelector('.n0b')) { FQ = k + 1; C.re(); } }, 380); }
  }, true);

  window.nu0View = function (v, ctx) {
    C = ctx; K = window.nuKit; L = ctx.LANG === 'en' ? 1 : 0;
    return v === '0a' ? va() : v === '0b' ? vb() : vc();
  };
})();
