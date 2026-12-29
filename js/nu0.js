// js/nu0.js: Kompass 0d, 0e, 0f (/nu/v0d ...): new takes on 0 with the compass as the brand signature: your six interests as a hexagon
// that changes shape as you answer, and the gull reacting. 0d the classic page (answers left, your compass right), 0e one calm column with the
// compass in the top bar, 0f your card (the gull, your compass and your best jobs as a card you keep) beside the questions. Styles: css/nu0d.css.
// js/nu.js calls window.nu0View(version, ctx). Same state and buttons as every other version (see js/nu.js), so app.js saves and matches.
(function () {
  const STR = {
    step: ['Steg {0} av {1}', 'Step {0} of {1}'],
    so: ['Din kompass', 'Your compass'],
    card: ['Du, just nu', 'You, right now'],
    see: ['Jag börjar se ett mönster: {0} och {1}.', "I'm starting to see a pattern: {0} and {1}."],
    start: ['Svara på några lägen så börjar jag se ett mönster.', "Answer a few situations and I'll start to see a pattern."],
    done: ['Klart. Du lutar mest åt {0} och {1}.', 'Done. You lean most towards {0} and {1}.'],
    two: ['{0} och {1}', '{0} and {1}'],
    pick: ['Välj allt som stämmer', 'Pick everything that fits']
  };
  const ORDER = ['R', 'I', 'A', 'S', 'E', 'C']; // the RIASEC hexagon, clockwise from the top
  const FI = ['home', 'map', 'doc', 'chart', 'heart'];
  let C, L;
  const s = (k, a) => { let x = STR[k][L]; [].concat(a == null ? [] : a).forEach((v, i) => { x = x.split('{' + i + '}').join(v); }); return x; };
  const e = x => C.esc(x);
  const tname = k => e(C.tx(C.N.riasec[k].n));
  const val = k => Math.max(0, C.S.r[k] || 0);
  const order = () => ORDER.slice().sort((a, b) => val(b) - val(a));
  const enough = () => C.evidence() >= 3;
  const lower = k => tname(k).toLowerCase();
  const futQs = () => {
    const q = [['home', C.t('f.home'), (C.N.regions || []).map(r => [r.id, C.tx(r.n)]), false]];
    C.FUT.forEach(f => q.push([f[0], C.t('f.' + f[0]), Array.from({ length: f[1] }, (_, i) => [i, C.t('f.' + f[0] + i)]), false]));
    q.push(['life', C.t('f.life'), [0, 1, 2, 3, 4].map(i => [i, C.t('f.life' + i)]), true]);
    return q;
  };
  const futOn = (k, v, multi) => { const f = C.S.fut || {}; return multi ? (f[k] || []).includes(v) : f[k] === v; };

  /* ---------- the compass: the hexagon, the gull and what it says ---------- */
  function hex(size) {
    // the shape shows the differences: the weakest interest sits near the middle, the strongest at the edge
    const vs = ORDER.map(val), hi = Math.max(...vs), lo = Math.min(...vs), top = enough() ? order().slice(0, 2) : [];
    const r = v => !enough() ? .12 : hi - lo < .5 ? .6 : .2 + .8 * (v - lo) / (hi - lo);
    const vars = ORDER.map((k, i) => '--k' + i + ':' + r(val(k)).toFixed(3)).join(';');
    const rings = [1, .66, .33].map(r => '<polygon points="' + ORDER.map((k, i) => { const a = (i * 60 - 90) * Math.PI / 180; return (50 + Math.cos(a) * 50 * r).toFixed(2) + ',' + (50 + Math.sin(a) * 50 * r).toFixed(2); }).join(' ') + '"/>').join('');
    const spokes = ORDER.map((k, i) => { const a = (i * 60 - 90) * Math.PI / 180; return '<line x1="50" y1="50" x2="' + (50 + Math.cos(a) * 50).toFixed(2) + '" y2="' + (50 + Math.sin(a) * 50).toFixed(2) + '"/>'; }).join('');
    const dots = ORDER.map((k, i) => '<i class="kv v' + i + '" style="--c:' + C.N.riasec[k].c + '"></i>').join('');
    const legend = size === 'mini' ? '' : '<ul class="kleg">' + ORDER.map(k => '<li' + (top.includes(k) ? ' class="on"' : '') + ' style="--c:' + C.N.riasec[k].c + '"><i></i>' + tname(k) + '</li>').join('') + '</ul>';
    return '<div class="khex ' + size + '"><div class="kplot"><svg viewBox="0 0 100 100" aria-hidden="true">' + rings + spokes + '</svg><div class="kshape" data-an="hex" style="' + vars + '"><div class="kfill"></div>' + dots + '</div></div></div>' + legend;
  }
  function mood() { const r = C.ready; return r.every(Boolean) ? 'proud' : !enough() ? 'think' : C.NUS === 1 || C.NUS === 2 ? 'happy' : 'smug'; }
  function says() {
    const o = order(), P = C.NUS === 1 ? C.S.hob : C.NUS === 2 ? (C.S.learn || []) : null;
    if (P && P.length) { const l = C.tx(C.N.petLines.hobby); return e(l[P.length % l.length]); }
    if (!enough()) return s('start');
    if (C.NUS === 0 && C.n === C.all) return s('done', [lower(o[0]), lower(o[1])]);
    return s('see', [lower(o[0]), lower(o[1])]);
  }
  const gull = cls => '<div class="kgull ' + (cls || '') + '"><div class="kg">' + C.gullSVG(mood()) + '</div><p class="kbub">' + says() + '</p></div>';
  const jobs = n => C.topJobs(n).map(id => '<a class="kjob" href="#job-' + id + '">' + C.thumb(id, 'xs') + '<b>' + e(C.tx(C.ALL[id].t)) + '</b><small>' + Math.round(C.fit(id) * 100) + '%</small></a>').join('');
  function compass(cls) {
    const o = order();
    return '<aside class="kcomp ' + (cls || '') + '">' + gull() + hex('big') + (enough() ? '<p class="ktop">' + s('two', [tname(o[0]), lower(o[1])]) + '</p><p class="kdesc">' + e((d => d.charAt(0).toUpperCase() + d.slice(1))(C.tx(C.N.riasec[o[0]].d))) + '</p><h3>' + C.t('nu.jobs') + '</h3><div class="kjobs">' + jobs(3) + '</div><a class="klnk" href="#overview">' + C.t('nu.all') + '</a>' : '') + '</aside>';
  }

  /* ---------- the four steps ---------- */
  const steps = cls => '<nav class="' + cls + '">' + C.steps.map((x, i) => '<button type="button" data-nus="' + i + '"' + (C.NUS === i ? ' aria-current="step"' : '') + (x[2] ? ' class="done"' : '') + '><span class="sn">' + (x[2] ? C.ic('check') : i + 1) + '</span><span class="st"><b>' + C.t(x[0]) + '</b><small>' + x[1] + '</small></span><i class="sb"></i></button>').join('') + '</nav>';
  function work(v) {
    const i = C.NUS, S = C.S, N = C.N;
    let h = '';
    if (i === 0) {
      h += C.scDots('kdots');
      if (C.cur < C.all) {
        const q = N.scenarios[C.cur];
        h += '<p class="kcount">' + C.t('s.of', [C.cur + 1, C.all]) + '</p><h2 class="kq">' + e(C.tx(q.q)) + '</h2><div class="kans">' + q.o.map((o, k) => '<button type="button" data-sc="' + k + '"' + (S.sc[C.cur] === k ? ' class="was"' : '') + '><i>' + C.ic(o[2]) + '</i><b>' + e(C.tx(o[0])) + '</b></button>').join('') + '</div>';
      } else { const o = order(); h += '<p class="kcount">' + C.t('s.of', [C.n, C.all]) + '</p><h2 class="kq">' + s('done', [lower(o[0]), lower(o[1])]) + '</h2>' + (v === 'e' ? '<div class="kdone">' + hex('big') + '</div>' : '') + '<div class="kback"><button type="button" class="klnk" id="rescen">' + C.ic('undo') + C.t('s.redo') + '</button></div>'; }
      h += '<div class="kback">' + C.scBack('klnk') + '</div>';
    } else if (i === 1 || i === 2) {
      const P = i === 1 ? S.hob : (S.learn || []), at = i === 1 ? 'data-h' : 'data-lt';
      const pill = x => '<button type="button" class="kpill" ' + at + '="' + x.id + '" aria-pressed="' + P.includes(x.id) + '">' + e(C.tx(x.n)) + (x.joke ? ' <small>(' + C.t('h.joke') + ')</small>' : '') + '</button>';
      h += '<p class="kcount">' + C.t('nu.hobN', P.length) + '</p><h2 class="kq">' + C.t(C.steps[i][0]) + '</h2><p class="klead">' + C.t(i === 1 ? 'nu.hobL' : 'nu.ltL') + '</p>';
      h += i === 1 ? '<div class="kgroups">' + N.hobbyGroups.map(g => '<section><h3>' + e(C.tx(g.n)) + '</h3><div>' + N.hobbies.filter(x => x.g === g.id).map(pill).join('') + '</div></section>').join('') + '</div>'
        : '<div class="kcloud">' + (N.topics || []).map(pill).join('') + '</div>';
      if (!P.length && !(S.none || {})[i === 1 ? 'hob' : 'learn']) h += '<div class="kback"><button type="button" class="klnk" data-none="' + (i === 1 ? 'hob' : 'learn') + '">' + C.t('nu.none') + '</button></div>';
    } else {
      h += '<p class="kcount">' + C.t('s.of', [C.futN(), 5]) + '</p><h2 class="kq">' + C.t('nu.fut') + '</h2><p class="klead">' + C.t('nu.futL') + '</p><div class="kfut">' + futQs().map((q, k) => '<section><h3><i>' + C.ic(FI[k]) + '</i>' + e(q[1]) + '</h3><div>' + q[2].map(o => '<button type="button" class="kpill" data-fut="' + q[0] + '" data-fv="' + o[0] + '" aria-pressed="' + futOn(q[0], o[0], q[3]) + '">' + e(o[1]) + '</button>').join('') + '</div></section>').join('') + '</div>';
    }
    const back = i > 0 ? '<button type="button" class="kbtn bk" data-nus="' + (i - 1) + '">' + C.ic('back') + '<span>' + C.t(C.steps[i - 1][0]) + '</span></button>' : '<span></span>';
    const fwd = i < 3 ? '<button type="button" class="kbtn fw" data-nus="' + (i + 1) + '">' + C.t('nu.next' + (i + 1)) + '</button>' : '<a class="kbtn fw" href="#overview">' + C.t('nu.next') + '</a>';
    return h + '<div class="knav">' + back + fwd + '</div>';
  }

  /* ---------- the three versions ---------- */
  const head = () => '<header class="khead"><h1>' + C.t('nu.t') + '</h1><p>' + C.t('nu.l') + '</p></header>';
  function vd() { // the classic page: answers left, your compass right
    return '<div class="k0 k0d">' + head() + steps('ksteps') + '<div class="kgrid"><section class="kwork">' + work() + '</section>' + compass() + '</div></div>';
  }
  function ve() { // one calm column; the compass lives in the top bar
    const o = order();
    return '<div class="k0 k0e"><div class="ksheet"><div class="kbar"><div class="kbg">' + C.gullSVG(mood()) + '</div><div class="kbart"><b>' + (enough() ? s('two', [tname(o[0]), lower(o[1])]) : C.t('nu.t')) + '</b><small>' + says() + '</small></div>' + hex('mini') + steps('kdots4') + '</div><section class="kwork">' + work('e') + '</section></div></div>';
  }
  function vf() { // your card beside the questions
    const o = order();
    const card = '<aside class="kcard"><div class="kcardtop"><span>Truten.nu</span><span>' + s('card') + '</span></div><div class="kcg">' + C.gullSVG(mood()) + '</div><p class="kbub">' + says() + '</p>' + hex('big') + (enough() ? '<p class="ktop">' + s('two', [tname(o[0]), lower(o[1])]) + '</p><div class="kjobs">' + jobs(3) + '</div><a class="klnk" href="#overview">' + C.t('nu.all') + '</a>' : '') + '</aside>';
    return '<div class="k0 k0f">' + head() + '<div class="kgrid">' + card + '<section class="kwork">' + steps('ktabs') + work() + '</section></div></div>';
  }

  window.nu0Hex = function (size, ctx) { C = ctx; L = ctx.LANG === 'en' ? 1 : 0; return '<div class="k0 khexw">' + hex(size) + '</div>'; }; // the compass, for the walls 3d to 3f (its styles live under .k0)
  window.nu0View = function (v, ctx) {
    C = ctx; L = ctx.LANG === 'en' ? 1 : 0;
    return v === '0d' ? vd() : v === '0e' ? ve() : vf();
  };
})();
