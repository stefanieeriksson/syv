// js/nu.js: Kompass (route #nu) drawn as "your wall": answer on the left, a board on the right with a profile of you so far.
// Versions by address: /nu/v3 the wall (was 3f), and the same wall restyled, layout untouched (css/nu3.css): 3a the profession page's pinboard,
// 3b black ink and a yellow highlighter, 3c the cork wall without the pastels; 3d a gallery wall, 3e concrete and tape, 3f acoustic felt (css/nu3d.css),
// these three with the brand signature: the gull as a sticker on the board and the compass hexagon by the interest mix. The restyles show line icons where 3 has emoji.
// /nu/v999: an old try (the page in the colour of your strongest interest, css/nu999.css), kept only as a reference.
// 0, 0a, 0b, 0c are drawn by app.js; 0d, 0e, 0f by js/nu0.js (through window.nuView). app.js calls window.nuView(version, ctx) and window.nuAfter(version) when it is on the page.
// Every version uses the same state and buttons as the original (data-sc answers the open situation, data-scq opens an earlier one, data-h toggles
// a hobby, data-lt a topic, data-none says "none of these", data-fut / data-fv answer a "later on" question, data-nus opens a step, #rescen starts
// the situations over), so app.js does all the saving and matching.
(function () {
  const STR = {
    done: ['Klart! Det här är du:', 'Done! This is you:'],
    w_pick: ['Tryck på allt som stämmer', 'Tap everything that fits'],
    w_cur: ['Nyfiken på', 'Curious about'],
    p_t: ['Det här är du hittills', 'This is you so far'],
    p_start: ['Svara på några lägen så börjar bilden synas här.', 'Answer a few situations and the picture starts to show here.'],
    p_mix: ['Din intressemix', 'Your interest mix'],
    p_most: ['Mest {0} och {1}.', 'Mostly {0} and {1}.'],
    p_two: ['{0} och {1}', '{0} and {1}'],
    p_s0: ['Lägen', 'Situations'], p_s1: ['Fritid', 'Free time'], p_s2: ['Nyfiken på', 'Curious about'],
    p_matter: ['Viktigt för dig', 'What matters to you'],
    m_home: ['Bor', 'Lives in'], m_move: ['Flytta för att plugga', 'Move to study'], m_study: ['Plugga efter gymnasiet', 'Study after school'],
    m_pay: ['Lön', 'Pay'], m_life: ['Om tio år', 'In ten years']
  };
  const FE = ['🏠', '🧳', '🎓', '💰', '✨']; // version 3
  const FI = ['home', 'map', 'doc', 'chart', 'heart']; // the new ones
  const MK = ['m_home', 'm_move', 'm_study', 'm_pay', 'm_life'];
  const TYPES = ['R', 'I', 'A', 'S', 'E', 'C'];
  let C, L;

  const s = (k, a) => { let x = STR[k][L]; if (a != null) [].concat(a).forEach((v, i) => { x = x.split('{' + i + '}').join(v); }); return x; };
  const e = x => C.esc(x);
  const cap = d => d.charAt(0).toUpperCase() + d.slice(1);
  const tname = k => e(C.tx(C.N.riasec[k].n));
  const col = k => C.N.riasec[k].c;
  const on = k => k === 'I' || k === 'C' ? '#fff' : '#000'; // text on an interest's colour
  const groups = () => C.N.hobbyGroups.map(g => ({ id: g.id, n: C.tx(g.n), items: C.N.hobbies.filter(h => h.g === g.id) }));
  const topics = () => C.N.topics || [];
  const picked = i => i === 1 ? C.S.hob : (C.S.learn || []);
  const futQs = () => {
    const q = [['home', C.t('f.home'), (C.N.regions || []).map(r => [r.id, C.tx(r.n)]), false]];
    C.FUT.forEach(f => q.push([f[0], C.t('f.' + f[0]), Array.from({ length: f[1] }, (_, i) => [i, C.t('f.' + f[0] + i)]), false]));
    q.push(['life', C.t('f.life'), [0, 1, 2, 3, 4].map(i => [i, C.t('f.life' + i)]), true]);
    return q;
  };
  const futOn = (k, v, multi) => { const f = C.S.fut || {}; return multi ? (f[k] || []).includes(v) : f[k] === v; };
  const futChosen = q => { const f = C.S.fut || {}; if (q[3]) return q[2].filter(o => (f[q[0]] || []).includes(o[0])).map(o => o[1]); const o = q[2].find(o => o[0] === f[q[0]]); return o ? [o[1]] : []; };
  const futOpts = q => q[2].map(o => '<button type="button" data-fut="' + q[0] + '" data-fv="' + o[0] + '" aria-pressed="' + futOn(q[0], o[0], q[3]) + '">' + e(o[1]) + '</button>').join('');
  const last = () => C.steps.length - 1;
  // gated (the walls): the forward button only once this step is ready
  const stepNav = (cls, gated) => {
    const i = C.NUS;
    const back = i > 0 ? '<button type="button" class="' + cls + ' bk" data-nus="' + (i - 1) + '" aria-label="' + C.t(C.steps[i - 1][0]) + '">' + C.ic('back') + '<span>' + C.t(C.steps[i - 1][0]) + '</span></button>' : '<span></span>';
    const fwd = i < last() ? (gated && !C.ready[i] ? '<span></span>' : '<button type="button" class="' + cls + ' fw" data-nus="' + (i + 1) + '">' + C.t('nu.next' + (i + 1)) + '</button>') : '<a class="' + cls + ' fw" href="#overview">' + C.t('nu.next') + '</a>';
    return back + fwd;
  };
  // the walls: only the steps you can reach so far (up to the first one that is not ready yet)
  const reach = k => { const f = C.ready.findIndex(r => !r); return f < 0 || k <= f; };

  // Where the interest mix comes from, per step (situations, free time, curious about), from the answers themselves
  function profile() {
    const { S, N } = C, P = [{}, {}, {}];
    P.forEach(o => TYPES.forEach(k => { o[k] = 0; }));
    const add = (o, letters, w) => [...(letters || '')].forEach((x, i) => { if (o[x] != null) o[x] += w * C.W3(i); });
    Object.keys(S.sc).forEach(k => { const sc = N.scenarios[k]; if (sc && sc.o[S.sc[k]]) add(P[0], sc.o[S.sc[k]][1], 2); });
    N.hobbies.filter(h => S.hob.includes(h.id)).forEach(h => add(P[1], h.r, 1.5));
    topics().filter(x => (S.learn || []).includes(x.id)).forEach(x => add(P[2], x.r, 1.5));
    const tot = k => P[0][k] + P[1][k] + P[2][k];
    return { P, tot, any: TYPES.some(k => tot(k) > 0), order: TYPES.slice().sort((a, b) => tot(b) - tot(a)), mx: Math.max(4, ...TYPES.map(tot)) };
  }
  const chosenRows = () => futQs().map((q, k) => [k, futChosen(q)]).filter(x => x[1].length);

  /* ---------- 3: the wall we had ---------- */
  function board3(re, sig) {
    const { P, tot, any, order, mx } = profile();
    let h = (sig ? '<div class="v3gull">' + C.gullSVG(any ? 'happy' : 'think') + '</div>' : '') + '<h2>' + s('p_t') + '</h2>';
    if (!any) h += '<p class="v3pnone">' + s('p_start') + '</p>';
    else {
      h += '<div class="v3pcard">' + (sig && window.nu0Hex ? window.nu0Hex('mini', C) : '') + '<h3>' + s('p_mix') + '</h3><p class="v3most">' + s('p_most', [tname(order[0]).toLowerCase(), tname(order[1]).toLowerCase()]) + ' ' + e(cap(C.tx(C.N.riasec[order[0]].d))) + '</p>'
        + '<ul class="v3mix">' + order.map(k => '<li style="--c:' + col(k) + '"><span class="nm">' + tname(k) + '</span><span class="tr">' + [0, 1, 2].map(j => P[j][k] > 0 ? '<i class="s' + j + '" style="width:' + (P[j][k] / mx * 100).toFixed(1) + '%"></i>' : '').join('') + '</span><b>' + Math.round(tot(k)) + '</b></li>').join('') + '</ul>'
        + '<div class="v3leg">' + [0, 1, 2].map(j => '<span><i class="s' + j + '"></i>' + s('p_s' + j) + '</span>').join('') + '</div></div>';
    }
    const cur = topics().filter(x => (C.S.learn || []).includes(x.id)), rows = chosenRows();
    if (cur.length) h += '<div class="v3pcard"><h3>' + s('w_cur') + '</h3><div class="v3cur">' + cur.map(x => '<span>' + (re ? '' : x.e + ' ') + e(C.tx(x.n)) + '</span>').join('') + '</div></div>';
    if (rows.length) h += '<div class="v3pcard"><h3>' + s('p_matter') + '</h3><ul class="v3matter">' + rows.map(x => '<li><span>' + (re ? C.ic(FI[x[0]]) : FE[x[0]]) + '</span><b>' + s(MK[x[0]]) + ':</b> ' + x[1].map(e).join(', ') + '</li>').join('') + '</ul></div>';
    return h;
  }
  function wall3(v) {
    const { S, N, all } = C, i = C.NUS, cur = C.cur, re = v !== '3', sig = /^3[d-f]$/.test(v);
    const tabs = '<div class="v3tabs">' + C.steps.map((st, k) => reach(k) ? '<button type="button" data-nus="' + k + '"' + (k === i ? ' aria-current="step"' : '') + '><b>' + (k + 1) + '</b> ' + C.t(st[0]) + (st[2] ? ' ✓' : '') + '</button>' : '').join('') + '</div>';
    const GE = { screen: '📱', body: '⚽', people: '🤝', make: '🛠️', misc: '✨' };
    let work = '';
    if (i === 0) {
      work = C.scDots('v3dots');
      if (cur < all) {
        const q = N.scenarios[cur];
        work += '<div class="v3card"><span class="pin"></span><small>' + C.t('s.of', [cur + 1, all]) + '</small><p>' + e(C.tx(q.q)) + '</p></div><div class="v3notes">' + q.o.map((o, k) => '<button type="button" class="v3note c' + k + (S.sc[cur] === k ? ' was' : '') + '" data-sc="' + k + '">' + e(C.tx(o[0])) + '</button>').join('') + '</div>';
      } else work += '<div class="v3card"><span class="pin"></span><p>' + s('done') + '</p><button type="button" class="v3link" id="rescen">' + C.t('s.redo') + '</button></div>';
      work += '<div class="v3back">' + C.scBack('v3link') + '</div>';
    } else if (i === 1 || i === 2) {
      const list = i === 1 ? groups().map(g => [(re ? '' : GE[g.id] + ' ') + g.n, g.items]) : [[null, topics()]], P = picked(i), attr = i === 1 ? 'data-h' : 'data-lt';
      work = '<p class="v3hint">' + s('w_pick') + '</p>' + (i === 2 ? '<p class="v3sub">' + C.t('nu.ltL') + '</p>' : '') + list.map(g => (g[0] ? '<h3 class="v3gh">' + e(g[0]) + '</h3>' : '') + '<div class="v3tray">' + g[1].map(x => '<button type="button" class="v3stk" ' + attr + '="' + x.id + '" aria-pressed="' + P.includes(x.id) + '">' + e(C.tx(x.n)) + '</button>').join('') + '</div>').join('');
      if (!P.length && !(S.none || {})[i === 1 ? 'hob' : 'learn']) work += '<div class="v3none"><button type="button" class="v3link" data-none="' + (i === 1 ? 'hob' : 'learn') + '">' + C.t('nu.none') + '</button></div>';
    } else work = '<div class="v3cards">' + futQs().map((q, k) => '<div class="v3post p' + k + '"><span class="stamp">' + (re ? C.ic(FI[k]) : FE[k]) + '</span><h3>' + e(q[1]) + '</h3><div class="v3opts">' + futOpts(q) + '</div></div>').join('') + '</div>';
    const page = C.ptitle(C.t('nu.t'), C.t('nu.l')) + '<div class="nuv3">' + tabs + '<div class="v3grid"><section class="v3work">' + work + '<div class="v3nav">' + stepNav('v3btn', true) + '</div></section><section class="v3board">' + board3(re, sig) + '</section></div></div>';
    return re ? '<div class="w3 w' + v + (sig ? ' w3x' : '') + '">' + page + '</div>' : page;
  }

  /* ---------- 999: an old try, kept as a reference (css/nu999.css) ---------- */
  const toggle = (attr, x, isOn, cls) => '<button type="button" class="' + cls + '" ' + attr + '="' + x.id + '" aria-pressed="' + isOn + '">' + C.ic(isOn ? 'check' : 'plus') + '<span>' + e(C.tx(x.n)) + '</span></button>';
  function boardK(v) {
    const { P, tot, any, order, mx } = profile(), a = order[0], b = order[1];
    const two = any ? s('p_two', [tname(a), tname(b).toLowerCase()]) : '';
    let h = '<header><h2>' + s('p_t') + '</h2>' + (any && v === '3c' ? '<p class="kbig">' + two + '</p><p class="kwhat">' + e(cap(C.tx(C.N.riasec[a].d))) + '</p>' : '') + '</header>';
    h += '<div class="kcard">' + (any ? '<h3>' + s('p_mix') + '</h3>' : '<p class="kstart">' + s('p_start') + '</p>') + (v === '3c' || !any ? '' : '<p class="kbig">' + two + '</p><p class="kwhat">' + e(cap(C.tx(C.N.riasec[a].d))) + '</p>')
      + '<ul class="kmix">' + order.map(k => '<li style="--c:' + col(k) + '"><span>' + tname(k) + '</span><span class="tr">' + [0, 1, 2].map(j => '<i class="s' + j + '" data-an="m' + j + k + '" style="--v:' + (P[j][k] / mx * 100).toFixed(1) + '"></i>').join('') + '</span><b>' + Math.round(tot(k)) + '</b></li>').join('') + '</ul>'
      + (any ? '<p class="kleg">' + [0, 1, 2].map(j => '<span><i class="s' + j + '"></i>' + s('p_s' + j) + '</span>').join('') + '</p>' : '') + '</div>';
    if (!any) h += '<div class="kgull">' + C.gullSVG('think') + '</div>';
    const cur = topics().filter(x => (C.S.learn || []).includes(x.id)), rows = chosenRows();
    if (cur.length) h += '<div class="kcard"><h3>' + s('w_cur') + '</h3><p class="kcur">' + cur.map(x => '<span>' + e(C.tx(x.n)) + '</span>').join('') + '</p></div>';
    if (rows.length) h += '<div class="kcard"><h3>' + s('p_matter') + '</h3><dl class="kmat">' + rows.map(x => '<div><dt>' + s(MK[x[0]]) + '</dt><dd>' + x[1].map(e).join(', ') + '</dd></div>').join('') + '</dl></div>';
    return h;
  }
  function wallK(v) {
    const { S, N, all } = C, i = C.NUS, cur = C.cur, p = profile(), top = p.any ? p.order[0] : 'I';
    const tabs = '<nav class="ktabs">' + C.steps.map((st, k) => reach(k) ? '<button type="button" data-nus="' + k + '"' + (k === i ? ' aria-current="step"' : '') + '><span class="kno">' + (st[2] ? C.ic('check') : k + 1) + '</span>' + C.t(st[0]) + '</button>' : '').join('') + '</nav>';
    let w = '';
    if (i === 0) {
      w = C.scDots('kdots');
      if (cur < all) {
        const q = N.scenarios[cur];
        w += '<div class="kq"><small>' + C.t('s.of', [cur + 1, all]) + '</small><p>' + e(C.tx(q.q)) + '</p></div><div class="knotes">' + q.o.map((o, k) => '<button type="button" class="knote c' + k + (S.sc[cur] === k ? ' was' : '') + '" data-sc="' + k + '"><i>' + C.ic(o[2]) + '</i><b>' + e(C.tx(o[0])) + '</b></button>').join('') + '</div>';
      } else w += '<div class="kq"><p>' + s('done') + ' ' + s('p_two', [tname(top).toLowerCase(), tname(p.order[1]).toLowerCase()]) + '.</p><button type="button" class="klink" id="rescen">' + C.t('s.redo') + '</button></div>';
      w += '<div class="kback">' + C.scBack('klink') + '</div>';
    } else if (i === 1 || i === 2) {
      const list = i === 1 ? groups().map(g => [g.n, g.items]) : topicGroups(), P = picked(i), attr = i === 1 ? 'data-h' : 'data-lt';
      w = '<p class="khint">' + C.t(i === 1 ? 'nu.hobL' : 'nu.ltL') + '</p>' + list.map(g => '<section class="kgrp"><h3>' + e(g[0]) + '</h3><div>' + g[1].map(x => toggle(attr, x, P.includes(x.id), 'kpick')).join('') + '</div></section>').join('');
      if (!P.length && !(S.none || {})[i === 1 ? 'hob' : 'learn']) w += '<div class="kback"><button type="button" class="klink" data-none="' + (i === 1 ? 'hob' : 'learn') + '">' + C.t('nu.none') + '</button></div>';
    } else w = '<p class="khint">' + C.t('nu.futL') + '</p><div class="kfut">' + futQs().map((q, k) => '<section><i>' + C.ic(FI[k]) + '</i><h3>' + e(q[1]) + '</h3><div>' + futOpts(q) + '</div></section>').join('') + '</div>';
    return '<div class="kw k' + v + '" style="--top:' + col(top) + ';--ton:' + on(top) + '">' + C.ptitle(C.t('nu.t'), C.t('nu.l')) + tabs + '<div class="kgrid"><section class="kwork' + (i === 0 && cur >= all ? ' kend' : '') + '">' + w + '<div class="knav">' + stepNav('kbtn', true) + '</div></section><section class="kboard">' + boardK(v) + '</section></div></div>';
  }

  // The topics in four groups, only for showing them; a topic that is in none of them goes last.
  const TG = [
    [['Människor och samhälle', 'People and society'], ['psykologi', 'samhalle', 'historia', 'sprak', 'filosofi']],
    [['Natur och kropp', 'Nature and body'], ['natur', 'klimat', 'nv', 'halsa', 'idrott', 'mat']],
    [['Teknik och siffror', 'Tech and numbers'], ['teknik', 'data', 'matte', 'ekonomi']],
    [['Skapa', 'Creating'], ['design', 'media', 'hantverk']]
  ];
  function topicGroups() {
    const T = topics(), known = [].concat(...TG.map(g => g[1]));
    return TG.map((g, i) => [g[0][L], g[1].map(id => T.find(x => x.id === id)).filter(Boolean).concat(i === TG.length - 1 ? T.filter(x => !known.includes(x.id)) : [])]);
  }

  window.nuView = function (v, ctx) {
    C = ctx; L = ctx.LANG === 'en' ? 1 : 0;
    return v === '999' ? wallK('3c') : v[0] === '0' ? window.nu0View(v, ctx) : wall3(v);
  };

  // The page is drawn again after each answer. So bars and switches still move: an element with data-an and --v starts from the value it had
  // last time. The button you just used keeps the keyboard focus, and a new step starts at the top.
  let was = {}, used = '', step = null;
  document.addEventListener('click', ev => {
    const b = ev.target.closest('#view :is([data-h],[data-lt],[data-fut],[data-scq])'); used = '';
    if (b) used = b.dataset.fut ? '[data-fut="' + b.dataset.fut + '"][data-fv="' + b.dataset.fv + '"]' : b.dataset.h ? '[data-h="' + b.dataset.h + '"]' : b.dataset.lt ? '[data-lt="' + b.dataset.lt + '"]' : '';
  }, true);
  window.nuAfter = function (v) {
    const view = document.getElementById('view'), now = {}, move = [];
    view.querySelectorAll('[data-an]').forEach(x => { const k = x.dataset.an, n = x.getAttribute('style') || ''; now[k] = n; if (was[k] != null && was[k] !== n) { x.setAttribute('style', was[k]); move.push([x, n]); } });
    if (move.length) { void view.offsetWidth; requestAnimationFrame(() => move.forEach(m => m[0].setAttribute('style', m[1]))); }
    was = now;
    const f = used && document.activeElement === document.body && view.querySelector(used); if (f) f.focus({ preventScroll: true }); used = '';
    const box = view.firstElementChild;
    if (v.length > 1 && step != null && C && step !== C.NUS && box && box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start' });
    step = C ? C.NUS : null;
  };
  window.nuSay = function () { return false; };
})();
