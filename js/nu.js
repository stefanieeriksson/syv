// js/nu.js: the Kompass page (route #nu) drawn as "your wall": display alternatives 3d, 3e, 3f (0, the original, is in app.js).
// Answer on the left, a board on the right. 3d: the polished wall. 3e: 3d step by step (the next step and its tab only show
// when you are ready, free-time and curious-about options stay and light up, the notes on the board keep the colour you
// clicked). 3f: 3e with the board as a profile of you so far (interest mix split by step, curious about, what matters),
// without jobs. Dropped: 1 Wrapped, 2 chat, 3a, 3b, 3c walls, 4a to 4d characters.
// app.js calls window.nuView(variant, ctx) to draw it and window.nuAfter / window.nuSay (no-ops here). Every variant uses
// the same state and buttons as the original (data-sc answers the open situation, data-scq opens an earlier one, data-h
// toggles a hobby, data-lt a topic, data-none says "none of these", data-fut / data-fv answer a "later on" question,
// data-nus opens a step, #rescen starts the situations over), so app.js does all the saving and matching.
(function () {
  const STR = {
    done: ['Klart! Det här är du:', 'Done! This is you:'],
    w_wall: ['Min vägg', 'My wall'],
    w_tray: ['Tryck för att sätta upp på väggen', 'Tap to put it up on the wall'],
    w_pick: ['Tryck på allt som stämmer', 'Tap everything that fits'],
    w_empty: ['Väggen är tom än så länge. Sätt upp det du gör på fritiden.', 'The wall is empty so far. Put up what you do in your free time.'],
    w_says: ['Väggen säger', 'The wall says'], w_ans: ['Mina svar', 'My answers'], w_cur: ['Nyfiken på', 'Curious about'],
    // 3f: the profile
    p_t: ['Det här är du hittills', 'This is you so far'],
    p_start: ['Svara på några lägen så börjar bilden synas här.', 'Answer a few situations and the picture starts to show here.'],
    p_mix: ['Din intressemix', 'Your interest mix'],
    p_most: ['Mest {0} och {1}.', 'Mostly {0} and {1}.'],
    p_s0: ['Lägen', 'Situations'], p_s1: ['Fritid', 'Free time'], p_s2: ['Nyfiken på', 'Curious about'],
    p_matter: ['Viktigt för dig', 'What matters to you'],
    m_home: ['Bor', 'Lives in'], m_move: ['Flytta för att plugga', 'Move to study'], m_study: ['Plugga efter gymnasiet', 'Study after school'],
    m_pay: ['Lön', 'Pay'], m_life: ['Om tio år', 'In ten years']
  };
  const GE = { screen: '📱', body: '⚽', people: '🤝', make: '🛠️', misc: '✨' };
  const FE = ['🏠', '🧳', '🎓', '💰', '✨'];
  const TYPES = ['R', 'I', 'A', 'S', 'E', 'C'];
  let C, L;

  const s = (k, a) => { let x = STR[k][L]; if (a != null) [].concat(a).forEach((v, i) => { x = x.split('{' + i + '}').join(v); }); return x; };
  const e = x => C.esc(x);
  const tname = k => e(C.tx(C.N.riasec[k].n));
  const hobE = h => h.e || '★';
  const groups = () => C.N.hobbyGroups.map(g => ({ id: g.id, n: C.tx(g.n), items: C.N.hobbies.filter(h => h.g === g.id) }));
  const topics = () => C.N.topics || [];
  const futQs = () => {
    const q = [['home', C.t('f.home'), (C.N.regions || []).map(r => [r.id, C.tx(r.n)]), false]];
    C.FUT.forEach(f => q.push([f[0], C.t('f.' + f[0]), Array.from({ length: f[1] }, (_, i) => [i, C.t('f.' + f[0] + i)]), false]));
    q.push(['life', C.t('f.life'), [0, 1, 2, 3, 4].map(i => [i, C.t('f.life' + i)]), true]);
    return q;
  };
  const futOn = (k, v, multi) => { const f = C.S.fut || {}; return multi ? (f[k] || []).includes(v) : f[k] === v; };
  const futChosen = q => { const f = C.S.fut || {}; if (q[3]) return q[2].filter(o => (f[q[0]] || []).includes(o[0])).map(o => o[1]); const o = q[2].find(o => o[0] === f[q[0]]); return o ? [o[1]] : []; };
  const futOpts = q => q[2].map(o => '<button type="button" data-fut="' + q[0] + '" data-fv="' + o[0] + '" aria-pressed="' + futOn(q[0], o[0], q[3]) + '">' + e(o[1]) + '</button>').join('');
  const jobLinks = (n, cls) => C.topJobs(n).map(id => '<a class="' + cls + '" href="#job-' + id + '">' + C.thumb(id, 'xs') + '<b>' + e(C.tx(C.ALL[id].t)) + '</b></a>').join('');
  const last = () => C.steps.length - 1;
  // gated (3e/3f): the forward button only once this step is ready
  const stepNav = (cls, gated) => {
    const i = C.NUS;
    const back = i > 0 ? '<button type="button" class="' + cls + ' bk" data-nus="' + (i - 1) + '">' + C.ic('back') + '<span>' + C.t(C.steps[i - 1][0]) + '</span></button>' : '<span></span>';
    const fwd = i < last() ? (gated && !C.ready[i] ? '<span></span>' : '<button type="button" class="' + cls + ' fw" data-nus="' + (i + 1) + '">' + C.t('nu.next' + (i + 1)) + '</button>') : '<a class="' + cls + ' fw" href="#overview">' + C.t('nu.next') + '</a>';
    return back + fwd;
  };

  // 3f: where the interest mix comes from, per step (situations, free time, curious about), from the answers themselves
  function profile() {
    const { S, N } = C, P = [{}, {}, {}];
    P.forEach(o => TYPES.forEach(k => { o[k] = 0; }));
    const add = (o, letters, w) => [...(letters || '')].forEach((x, i) => { if (o[x] != null) o[x] += w * C.W3(i); });
    Object.keys(S.sc).forEach(k => { const sc = N.scenarios[k]; if (sc && sc.o[S.sc[k]]) add(P[0], sc.o[S.sc[k]][1], 2); });
    N.hobbies.filter(h => S.hob.includes(h.id)).forEach(h => add(P[1], h.r, 1.5));
    topics().filter(x => (S.learn || []).includes(x.id)).forEach(x => add(P[2], x.r, 1.5));
    return P;
  }
  function profileWall() {
    const { S } = C, P = profile(), tot = k => P[0][k] + P[1][k] + P[2][k];
    const any = TYPES.some(k => tot(k) > 0), order = TYPES.slice().sort((a, b) => tot(b) - tot(a)), mx = Math.max(4, ...TYPES.map(tot));
    let h = '<h2>' + s('p_t') + '</h2>';
    if (!any) h += '<p class="v3pnone">' + s('p_start') + '</p>';
    else {
      h += '<div class="v3pcard"><h3>' + s('p_mix') + '</h3><p class="v3most">' + s('p_most', [tname(order[0]).toLowerCase(), tname(order[1]).toLowerCase()]) + ' ' + e((d => d.charAt(0).toUpperCase() + d.slice(1))(C.tx(C.N.riasec[order[0]].d))) + '</p>'
        + '<ul class="v3mix">' + order.map(k => '<li style="--c:' + C.N.riasec[k].c + '"><span class="nm">' + tname(k) + '</span><span class="tr">' + [0, 1, 2].map(j => P[j][k] > 0 ? '<i class="s' + j + '" style="width:' + (P[j][k] / mx * 100).toFixed(1) + '%"></i>' : '').join('') + '</span><b>' + Math.round(tot(k)) + '</b></li>').join('') + '</ul>'
        + '<div class="v3leg">' + [0, 1, 2].map(j => '<span><i class="s' + j + '"></i>' + s('p_s' + j) + '</span>').join('') + '</div></div>';
    }
    const cur = topics().filter(x => (S.learn || []).includes(x.id));
    if (cur.length) h += '<div class="v3pcard"><h3>' + s('w_cur') + '</h3><div class="v3cur">' + cur.map(x => '<span>' + x.e + ' ' + e(C.tx(x.n)) + '</span>').join('') + '</div></div>';
    const Q = futQs(), M = ['m_home', 'm_move', 'm_study', 'm_pay', 'm_life'], rows = Q.map((q, k) => [k, futChosen(q)]).filter(x => x[1].length);
    if (rows.length) h += '<div class="v3pcard"><h3>' + s('p_matter') + '</h3><ul class="v3matter">' + rows.map(x => '<li><span>' + FE[x[0]] + '</span><b>' + s(M[x[0]]) + ':</b> ' + x[1].map(e).join(', ') + '</li>').join('') + '</ul></div>';
    return h;
  }

  function wall(v) {
    const { S, N, n, all } = C, i = C.NUS, cur = C.cur, d3 = v === '3d', gated = !d3, stay = !d3;
    // tabs: in 3e/3f only the steps you can reach so far (up to the first one that is not ready yet)
    const firstOpen = C.ready.findIndex(r => !r), reach = k => !gated || firstOpen < 0 || k <= firstOpen;
    const tabs = '<div class="v3tabs">' + C.steps.map((st, k) => reach(k) ? '<button type="button" data-nus="' + k + '"' + (k === i ? ' aria-current="step"' : '') + '><b>' + (k + 1) + '</b> ' + C.t(st[0]) + (st[2] ? ' ✓' : '') + '</button>' : '').join('') + '</div>';
    let work = '';
    if (i === 0) {
      work = C.scDots('v3dots');
      if (cur < all) {
        const q = N.scenarios[cur];
        work += '<div class="v3card"><span class="pin"></span><small>' + C.t('s.of', [cur + 1, all]) + '</small><p>' + e(C.tx(q.q)) + '</p></div><div class="v3notes">' + q.o.map((o, k) => '<button type="button" class="v3note c' + k + (S.sc[cur] === k ? ' was' : '') + '" data-sc="' + k + '">' + e(C.tx(o[0])) + '</button>').join('') + '</div>';
      } else work += '<div class="v3card"><span class="pin"></span><p>' + s('done') + '</p><button type="button" class="v3link" id="rescen">' + C.t('s.redo') + '</button></div>';
      work += '<div class="v3back">' + C.scBack('v3link') + '</div>';
    } else if (i === 1 || i === 2) {
      // free time (hobbies in groups) or curious about (topics); 3d moves picked ones to the board, 3e/3f keep them lit
      const list = i === 1 ? groups().map(g => [GE[g.id] + ' ' + g.n, g.items]) : [[null, topics()]];
      const picked = i === 1 ? S.hob : (S.learn || []), attr = i === 1 ? 'data-h' : 'data-lt';
      work = '<p class="v3hint">' + (stay ? s('w_pick') : s('w_tray')) + '</p>' + (i === 2 ? '<p class="v3sub">' + C.t('nu.ltL') + '</p>' : '') + list.map(g => {
        const items = stay ? g[1] : g[1].filter(x => !picked.includes(x.id));
        return items.length ? (g[0] ? '<h3 class="v3gh">' + e(g[0]) + '</h3>' : '') + '<div class="v3tray">' + items.map(x => '<button type="button" class="v3stk" ' + attr + '="' + x.id + '"' + (stay ? ' aria-pressed="' + picked.includes(x.id) + '"' : '') + '>' + e(C.tx(x.n)) + '</button>').join('') + '</div>' : '';
      }).join('');
      if (gated && !picked.length && !(S.none || {})[i === 1 ? 'hob' : 'learn']) work += '<div class="v3none">' + '<button type="button" class="v3link" data-none="' + (i === 1 ? 'hob' : 'learn') + '">' + C.t('nu.none') + '</button></div>';
    } else {
      work = '<div class="v3cards">' + futQs().map((q, k) => '<div class="v3post p' + k + '"><span class="stamp">' + FE[k] + '</span><h3>' + e(q[1]) + '</h3><div class="v3opts">' + futOpts(q) + '</div></div>').join('') + '</div>';
    }
    let board;
    if (v === '3f') board = profileWall();
    else {
      const on = N.hobbies.filter(x => S.hob.includes(x.id)), cu = topics().filter(x => (S.learn || []).includes(x.id));
      board = '<h2>' + s('w_wall') + '</h2>';
      if (on.length) board += '<div class="v3pola">' + on.map(x => '<button type="button" class="v3pol" data-h="' + x.id + '" title="×"><span>' + hobE(x) + '</span>' + e(C.tx(x.n)) + '</button>').join('') + '</div>';
      else if (d3) board += '<p class="v3empty">' + s('w_empty') + '</p>';
      if (cu.length) board += '<h3 class="v3h">' + s('w_cur') + '</h3><div class="v3cur">' + cu.map(x => '<span>' + x.e + ' ' + e(C.tx(x.n)) + '</span>').join('') + '</div>';
      if (n) board += '<h3 class="v3h">' + s('w_ans') + '</h3><div class="v3ans">' + Object.keys(S.sc).map(k => '<span class="c' + (stay ? S.sc[k] : k % 3) + '">' + e(C.tx(N.scenarios[k].o[S.sc[k]][0])) + '</span>').join('') + '</div>';
      const life = futChosen(futQs()[4]);
      if (life.length) board += '<div class="v3dream">✨ ' + life.map(e).join(' · ') + '</div>';
      if (C.evidence() >= 3) { const t = TYPES.slice().sort((a, b) => S.r[b] - S.r[a]); board += '<div class="v3says"><span class="pin"></span><b>' + s('w_says') + ':</b> ' + tname(t[0]) + ' + ' + tname(t[1]) + '<div class="v3jobs">' + jobLinks(3, 'v3j') + '</div></div>'; }
    }
    return '<div class="nuv3 w3d' + (v === '3d' ? '' : ' w3e') + (v === '3f' ? ' w3f' : '') + '">' + tabs + '<div class="v3grid"><section class="v3work">' + work + '<div class="v3nav">' + stepNav('v3btn', gated) + '</div></section><section class="v3board">' + board + '</section></div></div>';
  }

  window.nuView = function (v, ctx) {
    C = ctx; L = ctx.LANG === 'en' ? 1 : 0;
    return wall(v);
  };
  window.nuAfter = function () {};
  window.nuSay = function () { return false; };
})();
