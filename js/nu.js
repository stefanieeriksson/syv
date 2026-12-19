// js/nu.js: the Kompass page (route #nu) drawn other ways: display alternatives 3a, 3c, 4a, 4b, 4c (0, the original, is in app.js).
// 3a/3c your wall (calm / with more contrast on the cards), 4a/4b/4c character builder (one thing at a time / all at once /
// compact tiles with "later on" one at a time). Dropped: 1 (Wrapped), 2 (chat with the gull), 3b (colourful wall).
// app.js calls window.nuView(variant, ctx) to draw it, window.nuAfter(variant) after it is on the page, and
// window.nuSay(variant, text) when the gull talks (return true = said in the character card, no toast from the header). Every variant uses
// the same state and buttons as the original (data-sc answers the next situation, data-h toggles a hobby, data-fut /
// data-fv answer a "later on" question, data-nus opens a step, #rescen starts the situations over), so app.js does all
// the saving and matching. What is only about the look (which hobby group is open, which question ...) lives in M below
// and is not saved.
(function () {
  const STR = {
    tap: ['Tryck på allt som stämmer.', 'Tap everything that fits.'],
    done: ['Klart! Det här är du:', 'Done! This is you:'],
    // 3 wall
    w_wall: ['Min vägg', 'My wall'],
    w_tray: ['Tryck för att sätta upp på väggen', 'Tap to put it up on the wall'],
    w_empty: ['Väggen är tom än så länge. Sätt upp det du gör på fritiden.', 'The wall is empty so far. Put up what you do in your free time.'],
    w_says: ['Väggen säger', 'The wall says'], w_ans: ['Mina svar', 'My answers'],
    // 4 character
    g_hi: ['Gör uppdragen så levlar vi upp. Jag håller koll härifrån.', 'Do the quests and we level up. I will keep an eye on things from here.'],
    g_lvl: ['Nivå', 'Level'], g_cls: ['Klass', 'Class'], g_perks: ['Perks', 'Perks'], g_quest: ['Huvuduppdrag', 'Main quest'],
    g_fits: ['Passar för', 'Good for'], g_q: ['Uppdrag {0}', 'Quest {0}'], g_none: ['Inga än', 'None yet'], g_nocls: ['Okänd än', 'Unknown so far'],
    g_pick: ['Välj dina perks: det du gör på fritiden.', 'Pick your perks: what you do in your free time.'],
    g_done: ['Alla lägen klara. Din klass är satt.', 'All situations done. Your class is set.'],
    g_fut: ['Välj vart karaktären är på väg.', 'Choose where your character is heading.'],
    g_next: ['Klar med {0}', 'Done with {0}'], g_nothing: ['inget här', 'nothing here'], g_edit: ['Ändra', 'Change'],
    g_lock: ['kommer sen', 'coming up'], g_fqof: ['Fråga {0} av {1}', 'Question {0} of {1}'], g_fdone: ['Huvuduppdraget är satt. Tryck på ett svar för att ändra.', 'Main quest is set. Tap an answer to change it.'],
    g_picked: ['{0} valda', '{0} picked'], g_send: ['Klart', 'Done'], g_many: ['Välj gärna flera.', 'Pick as many as you like.'],
    st_R: ['Fixare', 'Fixer'], st_I: ['Grubblare', 'Thinker'], st_A: ['Skapare', 'Creator'], st_S: ['Hjälpare', 'Helper'], st_E: ['Ledare', 'Leader'], st_C: ['Ordnare', 'Organiser']
  };
  const GE = { screen: '📱', body: '⚽', people: '🤝', make: '🛠️', misc: '✨' };
  const FE = ['🏠', '🧳', '🎓', '💰', '✨'];
  const TYPES = ['R', 'I', 'A', 'S', 'E', 'C'];
  let C, L;
  // look-only state: the open hobby group and "later on" question in 4a/4c, the stats before the last answer, the last gull line
  const M = { hg4: null, fq4: null, life4: null, prev: null, last4: '' };

  const s = (k, a) => { let x = STR[k][L]; if (a != null) [].concat(a).forEach((v, i) => { x = x.split('{' + i + '}').join(v); }); return x; };
  const e = x => C.esc(x);
  const sorted = () => TYPES.slice().sort((a, b) => C.S.r[b] - C.S.r[a]);
  const tname = k => e(C.tx(C.N.riasec[k].n));
  const hobE = h => h.e || '★';
  const groups = () => C.N.hobbyGroups.map(g => ({ id: g.id, n: C.tx(g.n), items: C.N.hobbies.filter(h => h.g === g.id) }));
  const picked = g => g.items.filter(x => C.S.hob.includes(x.id));
  const futQs = () => {
    const q = [['home', C.t('f.home'), (C.N.regions || []).map(r => [r.id, C.tx(r.n)]), false]];
    C.FUT.forEach(f => q.push([f[0], C.t('f.' + f[0]), Array.from({ length: f[1] }, (_, i) => [i, C.t('f.' + f[0] + i)]), false]));
    q.push(['life', C.t('f.life'), [0, 1, 2, 3, 4].map(i => [i, C.t('f.life' + i)]), true]);
    return q;
  };
  const futOn = (k, v, multi) => { const f = C.S.fut || {}; return multi ? (f[k] || []).includes(v) : f[k] === v; };
  const futChosen = q => { const f = C.S.fut || {}; if (q[3]) return q[2].filter(o => (f[q[0]] || []).includes(o[0])).map(o => o[1]); const o = q[2].find(o => o[0] === f[q[0]]); return o ? [o[1]] : []; };
  const futOpts = (q, cls) => q[2].map(o => '<button type="button"' + (cls ? ' class="' + cls + '"' : '') + ' data-fut="' + q[0] + '" data-fv="' + o[0] + '" aria-pressed="' + futOn(q[0], o[0], q[3]) + '">' + e(o[1]) + '</button>').join('');
  const jobLinks = (n, cls) => C.topJobs(n).map(id => '<a class="' + cls + '" href="#job-' + id + '">' + C.thumb(id, 'xs') + '<b>' + e(C.ALL[id].t) + '</b></a>').join('');
  const stepNav = cls => {
    const i = C.NUS;
    const back = i > 0 ? '<button type="button" class="' + cls + ' bk" data-nus="' + (i - 1) + '">' + C.ic('back') + '<span>' + C.t(C.steps[i - 1][0]) + '</span></button>' : '<span></span>';
    const fwd = i < 2 ? '<button type="button" class="' + cls + ' fw" data-nus="' + (i + 1) + '">' + C.t('nu.next' + (i + 1)) + '</button>' : '<a class="' + cls + ' fw" href="#overview">' + C.t('nu.next') + '</a>';
    return back + fwd;
  };

  /* ---------- 3a / 3c Your wall: answer on the left, a board on the right that fills up. 3a calm (paper and cork),
     3c the same with more contrast on the cards (white cards with a coloured band). No handwriting font. ---------- */
  function wall(v) {
    const { S, N, n, all } = C, i = C.NUS;
    const tabs = '<div class="v3tabs">' + C.steps.map((st, k) => '<button type="button" data-nus="' + k + '"' + (k === i ? ' aria-current="step"' : '') + '><b>' + (k + 1) + '</b> ' + C.t(st[0]) + (st[2] ? ' ✓' : '') + '</button>').join('') + '</div>';
    let work = '';
    if (i === 0) {
      if (n < all) {
        const q = N.scenarios[n];
        work = '<div class="v3card"><span class="pin"></span><small>' + C.t('s.of', [n + 1, all]) + '</small><p>' + e(C.tx(q.q)) + '</p></div><div class="v3notes">' + q.o.map((o, k) => '<button type="button" class="v3note c' + k + '" data-sc="' + k + '">' + e(C.tx(o[0])) + '</button>').join('') + '</div>';
      } else work = '<div class="v3card"><span class="pin"></span><p>' + s('done') + ' <b>' + tname(sorted()[0]) + ' + ' + tname(sorted()[1]) + '</b></p><button type="button" class="v3link" id="rescen">' + C.t('s.redo') + '</button></div>';
    } else if (i === 1) {
      work = '<p class="v3hint">' + s('w_tray') + '</p>' + groups().map(grp => { const off = grp.items.filter(x => !S.hob.includes(x.id)); return off.length ? '<h3 class="v3gh g-' + grp.id + '">' + GE[grp.id] + ' ' + e(grp.n) + '</h3><div class="v3tray g-' + grp.id + '">' + off.map(x => '<button type="button" class="v3stk" data-h="' + x.id + '"><span>' + hobE(x) + '</span>' + e(C.tx(x.n)) + '</button>').join('') + '</div>' : ''; }).join('');
    } else {
      work = '<div class="v3cards">' + futQs().map((q, k) => '<div class="v3post p' + k + '"><span class="stamp">' + FE[k] + '</span><h3>' + e(q[1]) + '</h3><div class="v3opts">' + futOpts(q) + '</div></div>').join('') + '</div>';
    }
    const on = N.hobbies.filter(x => S.hob.includes(x.id));
    let board = on.length ? '<div class="v3pola">' + on.map(x => '<button type="button" class="v3pol" data-h="' + x.id + '" title="×"><span>' + hobE(x) + '</span>' + e(C.tx(x.n)) + '</button>').join('') + '</div>' : '<p class="v3empty">' + s('w_empty') + '</p>';
    if (n) board += '<h3 class="v3h">' + s('w_ans') + '</h3><div class="v3ans">' + Array.from({ length: n }, (_, k) => '<span>' + e(C.tx(N.scenarios[k].o[S.sc[k]][0])) + '</span>').join('') + '</div>';
    const life = futChosen(futQs()[4]);
    if (life.length) board += '<div class="v3dream">✨ ' + life.map(e).join(' · ') + '</div>';
    if (C.evidence() >= 3) { const t = sorted(); board += '<div class="v3says"><span class="pin"></span><b>' + s('w_says') + ':</b> ' + tname(t[0]) + ' + ' + tname(t[1]) + '<div class="v3jobs">' + jobLinks(3, 'v3j') + '</div></div>'; }
    return '<div class="nuv3' + (v === '3c' ? ' w3c' : '') + '">' + tabs + '<div class="v3grid"><section class="v3work">' + work + '<div class="v3nav">' + stepNav('v3btn') + '</div></section><section class="v3board"><h2>' + s('w_wall') + '</h2>' + board + '</section></div></div>';
  }

  /* ---------- 4a / 4b / 4c Character builder: a character card (the gull talks from it) whose stats grow with every
     answer. 4a: free time one group at a time and "later on" one question at a time; 4b: everything at once;
     4c: 4b's free time as low, wide tiles with big icons, and 4a's "later on" one at a time, left-aligned. ---------- */
  function character(v) {
    const { S, N, n, all } = C, i = C.NUS, one = v === '4a', oneQ = v !== '4b';
    const mx = Math.max(6, ...TYPES.map(k => S.r[k])), t = sorted(), ev = C.evidence();
    const stats = TYPES.map(k => {
      const val = Math.max(0, S.r[k]), d = M.prev ? val - Math.max(0, M.prev[k]) : 0, f = Math.round(val / mx * 10);
      return '<li' + (d > .05 ? ' class="up"' : '') + ' style="--c:' + N.riasec[k].c + '"><span>' + s('st_' + k) + '</span><span class="seg">' + Array.from({ length: 10 }, (_, j) => '<i' + (j < f ? ' class="on"' : '') + '></i>').join('') + '</span><b>' + Math.round(val) + '</b>' + (d > .05 ? '<em>+' + Math.max(1, Math.round(d)) + '</em>' : '') + '</li>';
    }).join('');
    M.prev = Object.assign({}, S.r);
    const perks = N.hobbies.filter(x => S.hob.includes(x.id)), life = futChosen(futQs()[4]);
    const line = S.last || s('g_hi'), fresh = line !== M.last4; M.last4 = line;
    const card = '<aside class="v4card"><div class="v4top"><div class="v4av">' + C.gullSVG('proud') + '</div><div class="v4say' + (fresh ? ' pop' : '') + '">' + e(line) + '</div></div>'
      + '<div class="v4id"><b>' + e(S.name || 'Gösta') + '</b><small>' + s('g_lvl') + ' ' + (C.lvl() + 1) + ' · ' + e(C.tx(N.levels[C.lvl()])) + '</small></div>'
      + '<div class="v4cls"><small>' + s('g_cls') + '</small><b>' + (ev >= 3 ? s('st_' + t[0]) + ' / ' + s('st_' + t[1]) : s('g_nocls')) + '</b></div>'
      + '<ul class="v4stats">' + stats + '</ul>'
      + '<div class="v4sub"><small>' + s('g_perks') + '</small><div class="v4perks">' + (perks.length ? perks.map(x => '<span title="' + e(C.tx(x.n)) + '">' + hobE(x) + '</span>').join('') : '<i>' + s('g_none') + '</i>') + '</div></div>'
      + '<div class="v4sub"><small>' + s('g_quest') + '</small><p>' + (life.length ? life.map(e).join(' · ') : '<i>' + s('g_none') + '</i>') + '</p></div>'
      + (ev >= 3 ? '<div class="v4sub v4fits"><small>' + s('g_fits') + '</small><div class="v4jobs">' + jobLinks(3, 'v4j') + '</div><a class="v4all" href="#overview">' + C.t('nu.all') + '</a></div>' : '') + '</aside>';
    const prog = [n / all, Math.min(1, S.hob.length / 5), C.futN() / 5];
    const tabs = '<div class="v4tabs">' + C.steps.map((st, k) => '<button type="button" class="v4tab' + (st[2] ? ' done' : '') + '" data-nus="' + k + '"' + (k === i ? ' aria-current="step"' : '') + '><span class="v4num">' + (st[2] ? '✓' : k + 1) + '</span><span class="v4tt"><small>' + s('g_q', k + 1) + '</small><b>' + C.t(st[0]) + '</b><i>' + st[1] + '</i></span><span class="v4bar"><i style="width:' + Math.round(prog[k] * 100) + '%"></i></span></button>').join('') + '</div>';
    let q = '';
    if (i === 0) {
      if (n < all) {
        const sc = N.scenarios[n];
        q = '<div class="v4box"><span class="v4n">' + C.t('s.of', [n + 1, all]) + '</span><span class="v4ic">' + C.ic(sc.ic) + '</span><p>' + e(C.tx(sc.q)) + '</p></div><div class="v4ch">' + sc.o.map((o, k) => '<button type="button" data-sc="' + k + '"><span class="k">' + 'ABCD'[k] + '</span>' + e(C.tx(o[0])) + '</button>').join('') + '</div>';
      } else q = '<div class="v4box"><p>' + s('g_done') + '</p></div><div class="v4ch one"><button type="button" id="rescen"><span class="k">↺</span>' + C.t('s.redo') + '</button></div>';
    } else if (i === 1) {
      const G = groups(), grid = grp => '<div class="v4grid">' + grp.items.map(x => '<button type="button" class="v4perk" data-h="' + x.id + '" aria-pressed="' + S.hob.includes(x.id) + '"><span>' + hobE(x) + '</span><b>' + e(C.tx(x.n)) + '</b></button>').join('') + '</div>';
      q = '<p class="v4lead">' + s('g_pick') + '</p>';
      if (one) {
        if (M.hg4 == null) M.hg4 = S.hob.length ? G.length : 0;
        q += G.map((grp, k) => {
          const p = picked(grp), head = '<span class="v4ge">' + GE[grp.id] + '</span><b>' + e(grp.n) + '</b>';
          if (k === M.hg4) return '<section class="v4grp open"><h3>' + head + '<small>' + s('g_picked', p.length) + '</small></h3>' + grid(grp) + '<div class="v4gnext"><button type="button" class="v4btn fw" data-v4hs>' + s('g_next', e(grp.n)) + '</button></div></section>';
          if (k < M.hg4) return '<button type="button" class="v4grp row" data-v4hg="' + k + '">' + head + '<span class="v4gp">' + (p.length ? p.map(hobE).join(' ') : '<i>' + s('g_nothing') + '</i>') + '</span><small>' + s('g_edit') + '</small></button>';
          return '<div class="v4grp row lock">' + head + '<small>' + s('g_lock') + '</small></div>';
        }).join('');
      } else {
        q += G.map(grp => '<section class="v4grp"><h3><span class="v4ge">' + GE[grp.id] + '</span><b>' + e(grp.n) + '</b><small>' + s('g_picked', picked(grp).length) + '</small></h3>' + grid(grp) + '</section>').join('');
      }
    } else {
      const Q = futQs();
      q = '<p class="v4lead">' + s('g_fut') + '</p>';
      if (oneQ) {
        if (M.life4 == null) M.life4 = !!((S.fut || {}).life || []).length;
        const ans = k => Q[k][3] ? M.life4 : futChosen(Q[k]).length > 0;
        if (M.fq4 == null) { const f = Q.findIndex((x, k) => !ans(k)); M.fq4 = f < 0 ? Q.length : f; }
        q += '<div class="v4dots' + (v === '4c' ? ' left' : '') + '">' + Q.map((x, k) => '<button type="button" data-v4fq="' + k + '"' + (k === M.fq4 ? ' aria-current="step"' : '') + (ans(k) ? ' class="done"' : '') + ' title="' + e(x[1]) + '">' + FE[k] + '</button>').join('') + '</div>';
        if (M.fq4 < Q.length) {
          const x = Q[M.fq4];
          q += '<div class="v4one' + (v === '4c' ? ' left' : '') + '"><span class="v4n2">' + s('g_fqof', [M.fq4 + 1, Q.length]) + '</span><span class="v4big">' + FE[M.fq4] + '</span><h3>' + e(x[1]) + '</h3>' + (x[3] ? '<p class="v4many">' + s('g_many') + '</p>' : '') + '<div class="v4opts big">' + futOpts(x) + '</div>' + (x[3] ? '<div class="v4gnext"><button type="button" class="v4btn fw" data-v4ls>' + s('g_send') + '</button></div>' : '') + '</div>';
        } else {
          q += '<p class="v4many">' + s('g_fdone') + '</p><div class="v4sum">' + Q.map((x, k) => '<button type="button" data-v4fq="' + k + '"><span>' + FE[k] + '</span><small>' + e(x[1]) + '</small><b>' + (futChosen(x).map(e).join(', ') || '–') + '</b></button>').join('') + '</div>';
        }
      } else {
        q += '<div class="v4cards">' + Q.map((x, k) => '<div class="v4qc' + (futChosen(x).length ? ' done' : '') + '"><div class="v4qh"><span>' + FE[k] + '</span><b>' + e(x[1]) + '</b></div><div class="v4opts">' + futOpts(x) + '</div></div>').join('') + '</div>';
      }
    }
    return '<div class="nuv4 g' + v + '">' + card + '<section class="v4main">' + tabs + '<div class="v4panel">' + q + '<div class="v4nav">' + stepNav('v4btn') + '</div></div></section></div>';
  }

  // look-only buttons (nu.js loads before app.js, so these run before app.js's own click handlers)
  document.addEventListener('click', ev => {
    if (!C || document.body.dataset.view !== 'nu') return;
    const b = ev.target.closest('[data-v4hs],[data-v4hg],[data-v4fq],[data-v4ls],[data-fut]');
    if (!b) return;
    const d = b.dataset;
    if (d.v4hs != null) { M.hg4++; return C.re(); }
    if (d.v4hg != null) { M.hg4 = +d.v4hg; return C.re(); }
    if (d.v4fq != null) { M.fq4 = +d.v4fq; return C.re(); }
    if (d.v4ls != null) { M.life4 = true; M.fq4 = nextQ(M.fq4); return C.re(); }
    if (d.fut != null) { // a single-choice answer: 4a and 4c move on to the next open question
      const Q = futQs(), k = Q.findIndex(q => q[0] === d.fut); if (k < 0 || Q[k][3]) return;
      if (M.fq4 === k) { const v = d.fut === 'home' ? d.fv : +d.fv; if (!futOn(d.fut, v, false)) M.fq4 = nextQ(k); }
    }
  });
  function nextQ(k) {
    const Q = futQs(), ans = j => j === k || (Q[j][3] ? M.life4 : futChosen(Q[j]).length > 0);
    for (let j = k + 1; j < Q.length; j++) if (!ans(j)) return j;
    for (let j = 0; j < k; j++) if (!ans(j)) return j;
    return Q.length;
  }

  window.nuView = function (v, ctx) {
    C = ctx; L = ctx.LANG === 'en' ? 1 : 0;
    if (v[0] !== '4') M.prev = null;
    if (v === '3a' || v === '3c') return wall(v);
    return character(v);
  };
  window.nuAfter = function () {};
  // The gull talks: in 4a/4b/4c it speaks from the character card instead of the header.
  window.nuSay = function (v, text) {
    if (!C) return false;
    if (v[0] === '4') { const b = document.querySelector('.v4say'); if (b) { b.textContent = text; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); M.last4 = text; } return true; }
    return false;
  };
})();
