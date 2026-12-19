// js/nu.js: the Kompass page (route #nu) drawn four other ways, display alternatives 1–4 (0, the original, stays in app.js).
// 1 Wrapped (one big thing at a time), 2 chat with the gull, 3 your wall (moodboard), 4 character builder.
// app.js calls window.nuView(variant, ctx) to draw it and window.nuAfter(variant) after a redraw. Every variant uses the
// same state and the same buttons as the original (data-sc answers the next situation, data-h toggles a hobby, data-fut /
// data-fv answer a "later on" question, data-nus opens a step, #rescen starts the situations over), so app.js does all
// the saving and matching and these only change how the page looks and feels.
(function () {
  const STR = {
    done: ['Klart! Det här är du:', 'Done! This is you:'],
    tap: ['Tryck på allt som stämmer.', 'Tap everything that fits.'],
    c_on: ['online, typ', 'online, kind of'],
    c_hi: ['Hej! Det är jag, {0}. Åtta snabba lägen nu. Välj det som låter mest som du, inget är fel.', 'Hi! It’s me, {0}. Eight quick situations. Pick what sounds most like you, nothing is wrong.'],
    c_hob: ['Okej, fritiden då. Vad gör du när ingen bestämmer åt dig?', 'OK, free time. What do you do when nobody decides for you?'],
    c_hobR: ['Noterat. Det där låter rätt {0}.', 'Noted. That sounds quite {0}.'],
    c_fut: ['Sista biten: sen då? Inga måsten, men det hjälper mig visa rätt saker i Vägen dit.', 'Last bit: and later? No musts, but it helps me show the right things in The way there.'],
    c_done: ['Okej, nu har jag en bild. Du verkar mest {0} och {1}. Kolla in de här:', 'OK, now I have a picture. You seem mostly {0} and {1}. Check these out:'],
    c_none: ['Inget än. Tryck på något!', 'Nothing yet. Tap something!'],
    w_wall: ['Min vägg', 'My wall'],
    w_tray: ['Tryck för att sätta upp på väggen', 'Tap to put it up on the wall'],
    w_empty: ['Väggen är tom än så länge. Sätt upp det du gör på fritiden.', 'The wall is empty so far. Put up what you do in your free time.'],
    w_says: ['Väggen säger', 'The wall says'],
    w_ans: ['Mina svar', 'My answers'],
    g_lvl: ['Nivå', 'Level'], g_cls: ['Klass', 'Class'], g_perks: ['Perks', 'Perks'], g_quest: ['Huvuduppdrag', 'Main quest'],
    g_fits: ['Passar för', 'Good for'], g_q: ['Uppdrag {0}', 'Quest {0}'], g_none: ['Inga än', 'None yet'], g_nocls: ['Okänd än', 'Unknown so far'],
    g_pick: ['Välj dina perks: det du gör på fritiden.', 'Pick your perks: what you do in your free time.'],
    g_done: ['Alla lägen klara. Din klass är satt.', 'All situations done. Your class is set.'],
    g_fut: ['Välj vart karaktären är på väg.', 'Choose where your character is heading.'],
    // character stats: the six interest types with game names
    st_R: ['Fixare', 'Fixer'], st_I: ['Grubblare', 'Thinker'], st_A: ['Skapare', 'Creator'], st_S: ['Hjälpare', 'Helper'], st_E: ['Ledare', 'Leader'], st_C: ['Ordnare', 'Organiser']
  };
  let C, L, PREV = null;
  const s = (k, a) => { let x = STR[k][L]; if (a != null) [].concat(a).forEach((v, i) => { x = x.split('{' + i + '}').join(v); }); return x; };
  const TYPES = ['R', 'I', 'A', 'S', 'E', 'C'];
  const sorted = () => TYPES.slice().sort((a, b) => C.S.r[b] - C.S.r[a]);
  const tname = k => C.esc(C.tx(C.N.riasec[k].n));
  const hobE = h => h.e || '★';
  const nextBtn = (cls) => {
    const i = C.NUS;
    const back = i > 0 ? '<button type="button" class="' + cls + ' bk" data-nus="' + (i - 1) + '">' + C.ic('back') + '<span>' + C.t(C.steps[i - 1][0]) + '</span></button>' : '<span></span>';
    const fwd = i < 2 ? '<button type="button" class="' + cls + ' fw" data-nus="' + (i + 1) + '">' + C.t('nu.next' + (i + 1)) + '</button>' : '<a class="' + cls + ' fw" href="#familjer">' + C.t('nu.next') + '</a>';
    return back + fwd;
  };
  // the "later on" questions as [key, label, [[value, text] …], multi]
  const futQs = () => {
    const q = [['home', C.t('f.home'), (C.N.regions || []).map(r => [r.id, C.tx(r.n)]), false]];
    C.FUT.forEach(f => q.push([f[0], C.t('f.' + f[0]), Array.from({ length: f[1] }, (_, i) => [i, C.t('f.' + f[0] + i)]), false]));
    q.push(['life', C.t('f.life'), [0, 1, 2, 3, 4].map(i => [i, C.t('f.life' + i)]), true]);
    return q;
  };
  const futOn = (k, v, multi) => { const f = C.S.fut || {}; return multi ? (f[k] || []).includes(v) : f[k] === v; };
  const futChosen = q => { const f = C.S.fut || {}; if (q[3]) return q[2].filter(o => (f[q[0]] || []).includes(o[0])).map(o => o[1]); const o = q[2].find(o => o[0] === f[q[0]]); return o ? [o[1]] : []; };
  const jobLinks = (n, cls) => C.topJobs(n).map(id => '<a class="' + cls + '" href="#job-' + id + '">' + C.thumb(id, 'xs') + '<b>' + C.esc(C.ALL[id].t) + '</b></a>').join('');

  /* ---------- 1 Wrapped: one big thing at a time, on bold colour ---------- */
  function wrapped() {
    const { S, N, n, all } = C, i = C.NUS;
    const bars = '<div class="v1bars">' + C.steps.map((st, k) => {
      const p = k === 0 ? n / all : k === 1 ? Math.min(1, S.hob.length / 5) : C.futN() / 5;
      return '<button type="button" data-nus="' + k + '"' + (k === i ? ' aria-current="step"' : '') + '><i style="width:' + Math.round(p * 100) + '%"></i><span>' + C.t(st[0]) + '</span></button>';
    }).join('') + '</div>';
    let body = '';
    if (i === 0) {
      if (n < all) {
        const q = N.scenarios[n];
        body = '<div class="v1count">' + C.t('s.of', [n + 1, all]) + '</div><p class="v1big">' + C.esc(C.tx(q.q)) + '</p><div class="v1ans">' + q.o.map((o, k) => '<button type="button" class="v1a" data-sc="' + k + '">' + C.ic(o[2]) + '<b>' + C.esc(C.tx(o[0])) + '</b></button>').join('') + '</div>';
      } else {
        const t = sorted();
        body = '<div class="v1count">' + s('done') + '</div><p class="v1big v1huge">' + tname(t[0]) + ' <span>+</span> ' + tname(t[1]) + '</p><p class="v1sub">' + C.esc(C.tx(N.riasec[t[0]].d)) + '</p><button type="button" class="v1ghost" id="rescen">' + C.ic('undo') + C.t('s.redo') + '</button>';
      }
    } else if (i === 1) {
      body = '<div class="v1count">' + C.t('nu.hobN', S.hob.length) + '</div><p class="v1big v1mid">' + C.esc(C.t('nu.hobL')) + '</p><div class="v1tiles">' + N.hobbies.map(h => '<button type="button" class="v1t" data-h="' + h.id + '" aria-pressed="' + S.hob.includes(h.id) + '"><span class="e">' + hobE(h) + '</span><b>' + C.esc(C.tx(h.n)) + '</b></button>').join('') + '</div>';
    } else {
      body = '<div class="v1count">' + C.t('s.of', [C.futN(), 5]) + '</div><p class="v1big v1mid">' + C.esc(C.t('nu.futL')) + '</p>' + futQs().map(q => '<div class="v1q"><h3>' + C.esc(q[1]) + '</h3><div class="v1opts">' + q[2].map(o => '<button type="button" data-fut="' + q[0] + '" data-fv="' + o[0] + '" aria-pressed="' + futOn(q[0], o[0], q[3]) + '">' + C.esc(o[1]) + '</button>').join('') + '</div></div>').join('');
    }
    const ev = C.evidence(), t = sorted();
    const strip = ev < 3 ? '<p>' + C.t('nu.soN') + '</p>' : '<p><b>' + C.t('nu.so') + ':</b> ' + tname(t[0]) + ' · ' + tname(t[1]) + ' · ' + tname(t[2]) + '</p><div class="v1jobs">' + jobLinks(3, 'v1j') + '<a class="v1j all" href="#overview">' + C.t('nu.all') + ' →</a></div>';
    return '<div class="nuv1 st' + i + '">' + bars + '<section class="v1card">' + body + '<div class="v1nav">' + nextBtn('v1btn') + '</div></section><div class="v1strip">' + strip + '</div></div>';
  }

  /* ---------- 2 Chat with the gull ---------- */
  function chat() {
    const { S, N, n, all } = C, i = C.NUS, name = C.esc(S.name || 'Gösta');
    const av = '<span class="v2av">' + C.gullSVG('happy', true) + '</span>';
    const gull = (txt, extra) => '<div class="v2row g">' + av + '<div class="v2b">' + txt + (extra || '') + '</div></div>';
    const me = txt => '<div class="v2row m"><div class="v2b">' + txt + '</div></div>';
    const react = (C.tx(N.petLines.scen) || []);
    let h = '';
    if (i === 0) {
      h += gull(s('c_hi', name));
      for (let k = 0; k < n; k++) {
        const q = N.scenarios[k], o = q.o[S.sc[k]];
        h += gull(C.esc(C.tx(q.q))) + me(C.esc(C.tx(o[0])));
        if (k % 3 === 2 && react.length) h += gull(C.esc(react[k % react.length]));
      }
      if (n < all) {
        const q = N.scenarios[n];
        h += gull('<span class="v2n">' + C.t('s.of', [n + 1, all]) + '</span>' + C.esc(C.tx(q.q)));
        h += '<div class="v2qr">' + q.o.map((o, k) => '<button type="button" data-sc="' + k + '">' + C.esc(C.tx(o[0])) + '</button>').join('') + '</div>';
      } else {
        const t = sorted();
        h += gull(s('c_done', [tname(t[0]).toLowerCase(), tname(t[1]).toLowerCase()]), '<div class="v2jobs">' + jobLinks(3, 'v2j') + '</div>');
        h += '<div class="v2qr"><button type="button" id="rescen">' + C.t('s.redo') + '</button></div>';
      }
    } else if (i === 1) {
      h += gull(s('c_hob') + ' <i>' + s('tap') + '</i>');
      h += '<div class="v2qr wrap">' + N.hobbies.map(x => '<button type="button" data-h="' + x.id + '" aria-pressed="' + S.hob.includes(x.id) + '">' + hobE(x) + ' ' + C.esc(C.tx(x.n)) + '</button>').join('') + '</div>';
      const sel = N.hobbies.filter(x => S.hob.includes(x.id));
      if (sel.length) {
        h += me(sel.map(x => hobE(x) + ' ' + C.esc(C.tx(x.n))).join(', '));
        if (C.evidence() >= 3) h += gull(s('c_hobR', tname(sorted()[0]).toLowerCase()));
      }
    } else {
      h += gull(s('c_fut'));
      futQs().forEach(q => {
        h += gull(C.esc(q[1]));
        const ch = futChosen(q);
        if (ch.length) h += me(ch.map(C.esc).join(', '));
        h += '<div class="v2qr' + (ch.length ? ' small' : '') + '">' + q[2].map(o => '<button type="button" data-fut="' + q[0] + '" data-fv="' + o[0] + '" aria-pressed="' + futOn(q[0], o[0], q[3]) + '">' + C.esc(o[1]) + '</button>').join('') + '</div>';
      });
    }
    const top = '<div class="v2top">' + av + '<div><b>' + name + '</b><small>' + s('c_on') + '</small></div><nav class="v2topics">' + C.steps.map((st, k) => '<button type="button" data-nus="' + k + '"' + (k === i ? ' aria-current="step"' : '') + (st[2] ? ' class="done"' : '') + '>' + (st[2] ? C.ic('check') : '') + C.t(st[0]) + '</button>').join('') + '</nav></div>';
    return '<div class="nuv2"><div class="v2phone">' + top + '<div class="v2log" id="v2log">' + h + '</div><div class="v2foot">' + nextBtn('v2nx') + '</div></div></div>';
  }

  /* ---------- 3 Your wall: a board that fills up as you go ---------- */
  function wall() {
    const { S, N, n, all } = C, i = C.NUS;
    if (!document.getElementById('nuhand')) { const l = document.createElement('link'); l.id = 'nuhand'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap'; document.head.appendChild(l); }
    const tabs = '<div class="v3tabs">' + C.steps.map((st, k) => '<button type="button" data-nus="' + k + '"' + (k === i ? ' aria-current="step"' : '') + '><b>' + (k + 1) + '</b> ' + C.t(st[0]) + (st[2] ? ' ✓' : '') + '</button>').join('') + '</div>';
    let work = '';
    if (i === 0) {
      if (n < all) {
        const q = N.scenarios[n];
        work = '<div class="v3card"><span class="pin"></span><small>' + C.t('s.of', [n + 1, all]) + '</small><p>' + C.esc(C.tx(q.q)) + '</p></div><div class="v3notes">' + q.o.map((o, k) => '<button type="button" class="v3note c' + k + '" data-sc="' + k + '">' + C.esc(C.tx(o[0])) + '</button>').join('') + '</div>';
      } else work = '<div class="v3card"><span class="pin"></span><p>' + s('done') + ' <b>' + tname(sorted()[0]) + ' + ' + tname(sorted()[1]) + '</b></p><button type="button" class="v3link" id="rescen">' + C.t('s.redo') + '</button></div>';
    } else if (i === 1) {
      const off = N.hobbies.filter(x => !S.hob.includes(x.id));
      work = '<p class="v3hand">' + s('w_tray') + '</p><div class="v3tray">' + off.map(x => '<button type="button" class="v3stk" data-h="' + x.id + '"><span>' + hobE(x) + '</span>' + C.esc(C.tx(x.n)) + '</button>').join('') + '</div>';
    } else {
      work = '<div class="v3cards">' + futQs().map((q, k) => '<div class="v3post p' + (k % 3) + '"><span class="stamp">' + ['🏠', '🧳', '🎓', '💰', '✨'][k] + '</span><h3>' + C.esc(q[1]) + '</h3><div class="v3opts">' + q[2].map(o => '<button type="button" data-fut="' + q[0] + '" data-fv="' + o[0] + '" aria-pressed="' + futOn(q[0], o[0], q[3]) + '">' + C.esc(o[1]) + '</button>').join('') + '</div></div>').join('') + '</div>';
    }
    // the wall itself: the hobbies you put up, your answers as notes, and what it adds up to
    const on = N.hobbies.filter(x => S.hob.includes(x.id));
    let board = on.length ? '<div class="v3pola">' + on.map(x => '<button type="button" class="v3pol" data-h="' + x.id + '" title="×"><span>' + hobE(x) + '</span>' + C.esc(C.tx(x.n)) + '</button>').join('') + '</div>' : '<p class="v3hand dim">' + s('w_empty') + '</p>';
    if (n) board += '<h3 class="v3h">' + s('w_ans') + '</h3><div class="v3ans">' + Array.from({ length: n }, (_, k) => '<span>' + C.esc(C.tx(N.scenarios[k].o[S.sc[k]][0])) + '</span>').join('') + '</div>';
    const life = futChosen(futQs()[4]);
    if (life.length) board += '<div class="v3dream">' + life.map(C.esc).join(' · ') + '</div>';
    if (C.evidence() >= 3) { const t = sorted(); board += '<div class="v3says"><span class="pin"></span><b>' + s('w_says') + ':</b> ' + tname(t[0]) + ' + ' + tname(t[1]) + '<div class="v3jobs">' + jobLinks(3, 'v3j') + '</div></div>'; }
    return '<div class="nuv3">' + tabs + '<div class="v3grid"><section class="v3work">' + work + '<div class="v3nav">' + nextBtn('v3btn') + '</div></section><section class="v3board"><h2>' + s('w_wall') + '</h2>' + board + '</section></div></div>';
  }

  /* ---------- 4 Character builder: a character card whose stats grow with every answer ---------- */
  function character() {
    const { S, N, n, all } = C, i = C.NUS;
    const mx = Math.max(6, ...TYPES.map(k => S.r[k]));
    const t = sorted(), ev = C.evidence();
    const stats = TYPES.map(k => {
      const v = Math.max(0, S.r[k]), d = PREV ? v - Math.max(0, PREV[k]) : 0, f = Math.round(v / mx * 10);
      return '<li' + (d > .05 ? ' class="up"' : '') + ' style="--c:' + N.riasec[k].c + '"><span>' + s('st_' + k) + '</span><span class="seg">' + Array.from({ length: 10 }, (_, j) => '<i' + (j < f ? ' class="on"' : '') + '></i>').join('') + '</span><b>' + Math.round(v) + '</b>' + (d > .05 ? '<em>+' + Math.max(1, Math.round(d)) + '</em>' : '') + '</li>';
    }).join('');
    PREV = Object.assign({}, S.r);
    const perks = N.hobbies.filter(x => S.hob.includes(x.id));
    const life = futChosen(futQs()[4]);
    const card = '<aside class="v4card"><div class="v4av">' + C.gullSVG('proud') + '</div><div class="v4id"><b>' + C.esc(S.name || 'Gösta') + '</b><small>' + s('g_lvl') + ' ' + (C.lvl() + 1) + ' · ' + C.esc(C.tx(N.levels[C.lvl()])) + '</small></div>'
      + '<div class="v4cls"><small>' + s('g_cls') + '</small><b>' + (ev >= 3 ? s('st_' + t[0]) + ' / ' + s('st_' + t[1]) : s('g_nocls')) + '</b></div>'
      + '<ul class="v4stats">' + stats + '</ul>'
      + '<div class="v4sub"><small>' + s('g_perks') + '</small><div class="v4perks">' + (perks.length ? perks.map(x => '<span title="' + C.esc(C.tx(x.n)) + '">' + hobE(x) + '</span>').join('') : '<i>' + s('g_none') + '</i>') + '</div></div>'
      + '<div class="v4sub"><small>' + s('g_quest') + '</small><p>' + (life.length ? life.map(C.esc).join(' · ') : '<i>' + s('g_none') + '</i>') + '</p></div>'
      + (ev >= 3 ? '<div class="v4sub"><small>' + s('g_fits') + '</small><div class="v4jobs">' + jobLinks(3, 'v4j') + '</div><a class="v4all" href="#overview">' + C.t('nu.all') + ' →</a></div>' : '') + '</aside>';
    const tabs = '<div class="v4tabs">' + C.steps.map((st, k) => '<button type="button" data-nus="' + k + '"' + (k === i ? ' aria-current="step"' : '') + (st[2] ? ' class="done"' : '') + '><small>' + s('g_q', k + 1) + (st[2] ? ' ✓' : '') + '</small><b>' + C.t(st[0]) + '</b><i>' + st[1] + '</i></button>').join('') + '</div>';
    let q = '';
    if (i === 0) {
      if (n < all) {
        const sc = N.scenarios[n];
        q = '<div class="v4box"><span class="v4n">' + C.t('s.of', [n + 1, all]) + '</span><span class="v4ic">' + C.ic(sc.ic) + '</span><p>' + C.esc(C.tx(sc.q)) + '</p></div><div class="v4ch">' + sc.o.map((o, k) => '<button type="button" data-sc="' + k + '"><span class="k">' + 'ABCD'[k] + '</span>' + C.esc(C.tx(o[0])) + '</button>').join('') + '</div>';
      } else q = '<div class="v4box"><p>' + s('g_done') + '</p></div><div class="v4ch"><button type="button" id="rescen"><span class="k">↺</span>' + C.t('s.redo') + '</button></div>';
    } else if (i === 1) {
      q = '<p class="v4lead">' + s('g_pick') + '</p><div class="v4grid">' + N.hobbies.map(x => '<button type="button" class="v4perk" data-h="' + x.id + '" aria-pressed="' + S.hob.includes(x.id) + '"><span>' + hobE(x) + '</span><b>' + C.esc(C.tx(x.n)) + '</b></button>').join('') + '</div>';
    } else {
      q = '<p class="v4lead">' + s('g_fut') + '</p>' + futQs().map(f => '<div class="v4fq"><h3>' + C.esc(f[1]) + '</h3><div class="v4opts">' + f[2].map(o => '<button type="button" data-fut="' + f[0] + '" data-fv="' + o[0] + '" aria-pressed="' + futOn(f[0], o[0], f[3]) + '">' + C.esc(o[1]) + '</button>').join('') + '</div></div>').join('');
    }
    return '<div class="nuv4">' + card + '<section class="v4main">' + tabs + '<div class="v4panel">' + q + '<div class="v4nav">' + nextBtn('v4btn') + '</div></div></section></div>';
  }

  window.nuView = function (v, ctx) {
    C = ctx; L = ctx.LANG === 'en' ? 1 : 0;
    if (v !== '4') PREV = null;
    if (v === '1') return wrapped();
    if (v === '2') return chat();
    if (v === '3') return wall();
    return character();
  };
  // After a redraw: in the situations step the chat keeps its newest message in view.
  window.nuAfter = function (v) {
    if (v !== '2' || !C || C.NUS !== 0) return;
    const all = document.querySelectorAll('.nuv2 .v2log > *'), q = all[all.length - 1];
    if (q && q.getBoundingClientRect().bottom > window.innerHeight) q.scrollIntoView({ block: 'end', behavior: 'smooth' });
  };
})();
