// js/nu.js: the Kompass page (route #nu) drawn other ways: display alternatives 2, 3a, 3b, 4a, 4b (0, the original, is in app.js).
// 2 chat with the gull (a phone-style chat that scrolls inside itself), 3a/3b your wall (calm / colourful),
// 4a/4b character builder (one thing at a time / all at once). Dropped: 1 (Wrapped).
// app.js calls window.nuView(variant, ctx) to draw it, window.nuAfter(variant) after it is on the page, and
// window.nuSay(variant, text) when the gull talks (return true = said here, no toast from the header). Every variant uses
// the same state and buttons as the original (data-sc answers the next situation, data-h toggles a hobby, data-fut /
// data-fv answer a "later on" question, data-nus opens a step, #rescen starts the situations over), so app.js does all
// the saving and matching. What is only about the look (which hobby group is open, which question …) lives in M below
// and is not saved.
(function () {
  const STR = {
    tap: ['Tryck på allt som stämmer.', 'Tap everything that fits.'],
    done: ['Klart! Det här är du:', 'Done! This is you:'],
    // 2 chat
    c_on: ['online, typ', 'online, kind of'],
    c_hi: ['Hej! Det är jag, {0}. Åtta snabba lägen nu. Välj det som låter mest som du, inget är fel.', 'Hi! It’s me, {0}. Eight quick situations. Pick what sounds most like you, nothing is wrong.'],
    c_hob: ['Okej, fritiden då. Jag tar en sak i taget.', 'OK, free time. One thing at a time.'],
    c_hq: ['{0}: vad av det här gör du?', '{0}: which of these do you do?'],
    c_send: ['Skicka', 'Send'], c_none0: ['Inget av dem', 'None of these'],
    c_hobDone: ['Snyggt. Nu vet jag vad du gör när ingen bestämmer.', 'Nice. Now I know what you do when nobody decides for you.'],
    c_hobEdit: ['Ändra fritiden', 'Change free time'],
    c_fut: ['Sista biten: sen då? Inga måsten, men det hjälper mig visa rätt saker i Vägen dit.', 'Last bit: and later? No musts, but it helps me show the right things in The way there.'],
    c_futDone: ['Klart! Tryck på ett svar om du vill ändra det.', 'Done! Tap an answer if you want to change it.'],
    c_done: ['Okej, nu har jag en bild. Du verkar mest {0} och {1}. Kolla in de här:', 'OK, now I have a picture. You seem mostly {0} and {1}. Check these out:'],
    // 3 wall
    w_wall: ['Min vägg', 'My wall'],
    w_tray: ['Tryck för att sätta upp på väggen', 'Tap to put it up on the wall'],
    w_empty: ['Väggen är tom än så länge. Sätt upp det du gör på fritiden.', 'The wall is empty so far. Put up what you do in your free time.'],
    w_says: ['Väggen säger', 'The wall says'], w_ans: ['Mina svar', 'My answers'],
    // 4 character
    g_hi: ['Gör uppdragen så levlar vi upp. Jag håller koll härifrån.', 'Do the quests and we level up. I’ll keep an eye on things from here.'],
    g_lvl: ['Nivå', 'Level'], g_cls: ['Klass', 'Class'], g_perks: ['Perks', 'Perks'], g_quest: ['Huvuduppdrag', 'Main quest'],
    g_fits: ['Passar för', 'Good for'], g_q: ['Uppdrag {0}', 'Quest {0}'], g_none: ['Inga än', 'None yet'], g_nocls: ['Okänd än', 'Unknown so far'],
    g_pick: ['Välj dina perks: det du gör på fritiden.', 'Pick your perks: what you do in your free time.'],
    g_done: ['Alla lägen klara. Din klass är satt.', 'All situations done. Your class is set.'],
    g_fut: ['Välj vart karaktären är på väg.', 'Choose where your character is heading.'],
    g_next: ['Klar med {0} →', 'Done with {0} →'], g_nothing: ['inget här', 'nothing here'], g_edit: ['Ändra', 'Change'],
    g_lock: ['kommer sen', 'coming up'], g_fqof: ['Fråga {0} av {1}', 'Question {0} of {1}'], g_fdone: ['Huvuduppdraget är satt. Tryck på ett svar för att ändra.', 'Main quest is set. Tap an answer to change it.'],
    g_picked: ['{0} valda', '{0} picked'], g_send: ['Klart →', 'Done →'], g_many: ['Välj gärna flera.', 'Pick as many as you like.'],
    st_R: ['Fixare', 'Fixer'], st_I: ['Grubblare', 'Thinker'], st_A: ['Skapare', 'Creator'], st_S: ['Hjälpare', 'Helper'], st_E: ['Ledare', 'Leader'], st_C: ['Ordnare', 'Organiser']
  };
  // the gull's comment after each hobby group in the chat: [some picked, none picked]
  const GC = {
    screen: [['Skärmtid räknas. Den som bygger playlists kan bygga annat också.', 'Ingen skärmtid? Respekt. Lite misstänkt, men respekt.'], ['Screen time counts. Whoever builds playlists can build other stuff too.', 'No screen time? Respect. Slightly suspicious, but respect.']],
    body: [['Kroppen med på tåget. Bra, många jobb är inte bara stol.', 'Ingen fara. Soffan är också en plats.'], ['Body on board. Good, lots of jobs aren’t just a chair.', 'No worries. The sofa is a place too.']],
    people: [['Folk litar på dig. Det är guld, fråga vilken chef som helst.', 'Okej, du kör ditt eget race. Funkar också.'], ['People trust you. That’s gold, ask any boss.', 'OK, you run your own race. That works too.']],
    make: [['Händer som gör saker! Det märks i massor av yrken.', 'Inget pyssel? Helt okej, alla är inte limpistolmänniskor.'], ['Hands that make things! That shows up in loads of jobs.', 'No crafting? Totally fine, not everyone is a glue-gun person.']],
    misc: [['Noterat. Det säger mer än du tror.', 'Inget mer? Då kör vi vidare.'], ['Noted. It says more than you think.', 'Nothing else? Then let’s move on.']]
  };
  const GE = { screen: '📱', body: '⚽', people: '🤝', make: '🛠️', misc: '✨' };
  const FE = ['🏠', '🧳', '🎓', '💰', '✨'];
  const TYPES = ['R', 'I', 'A', 'S', 'E', 'C'];
  let C, L;
  // look-only state: seen chat messages per step, open hobby group / question, extra gull lines, animation token
  const M = { seen: {}, hg2: null, fe2: null, life2: null, hg4: null, fq4: null, life4: null, prev: null, say: {}, tok: 0, av: '', last4: '' };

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
    const fwd = i < 2 ? '<button type="button" class="' + cls + ' fw" data-nus="' + (i + 1) + '">' + C.t('nu.next' + (i + 1)) + '</button>' : '<a class="' + cls + ' fw" href="#familjer">' + C.t('nu.next') + '</a>';
    return back + fwd;
  };

  /* ---------- 2 Chat with the gull: a phone-sized chat window. History scrolls inside it, the gull "types" before
     each new message, and your reply options sit in a tray at the bottom, like a real chat. ---------- */
  function chat() {
    const { S, N, n, all } = C, i = C.NUS, name = e(S.name || 'Gösta');
    M.av = '<span class="v2av">' + C.gullSVG('happy', true) + '</span>';
    const msgs = [];
    const g = h => msgs.push({ w: 'g', h }), me = (h, attr) => msgs.push({ w: 'm', h, attr });
    let tray = '';
    if (i === 0) {
      g(s('c_hi', name));
      for (let k = 0; k < n; k++) { const q = N.scenarios[k]; g(e(C.tx(q.q))); me(e(C.tx(q.o[S.sc[k]][0]))); }
      if (n < all) {
        const q = N.scenarios[n];
        g('<span class="v2n">' + C.t('s.of', [n + 1, all]) + '</span>' + e(C.tx(q.q)));
        tray = '<div class="v2opts col">' + q.o.map((o, k) => '<button type="button" data-sc="' + k + '">' + e(C.tx(o[0])) + '</button>').join('') + '</div>';
      } else {
        const t = sorted();
        g(s('c_done', [tname(t[0]).toLowerCase(), tname(t[1]).toLowerCase()]) + '<div class="v2jobs">' + jobLinks(3, 'v2j') + '</div>');
        tray = '<div class="v2opts"><button type="button" id="rescen">' + C.t('s.redo') + '</button><button type="button" class="go" data-nus="1">' + C.t('nu.next1') + '</button></div>';
      }
    } else if (i === 1) {
      const G = groups();
      if (M.hg2 == null) M.hg2 = S.hob.length ? G.length : 0;
      g(s('c_hob'));
      G.forEach((grp, k) => {
        if (k > M.hg2) return;
        g(GE[grp.id] + ' ' + s('c_hq', e(grp.n)));
        if (k < M.hg2) { const p = picked(grp); me(p.length ? p.map(x => hobE(x) + ' ' + e(C.tx(x.n))).join(', ') : s('c_none0'), 'data-v2hg="' + k + '"'); g(e((GC[grp.id] || GC.misc)[L][p.length ? 0 : 1])); }
      });
      if (M.hg2 < G.length) {
        const grp = G[M.hg2], p = picked(grp);
        tray = '<p class="v2hint">' + s('tap') + '</p><div class="v2opts">' + grp.items.map(x => '<button type="button" data-h="' + x.id + '" aria-pressed="' + S.hob.includes(x.id) + '">' + hobE(x) + ' ' + e(C.tx(x.n)) + '</button>').join('') + '</div><div class="v2send"><button type="button" class="go" data-v2hs>' + (p.length ? s('c_send') + ' (' + p.length + ')' : s('c_none0')) + '</button></div>';
      } else {
        g(s('c_hobDone'));
        tray = '<div class="v2opts"><button type="button" data-v2hg="0">' + s('c_hobEdit') + '</button><button type="button" class="go" data-nus="2">' + C.t('nu.next2') + '</button></div>';
      }
    } else {
      const Q = futQs();
      if (M.life2 == null) M.life2 = !!((S.fut || {}).life || []).length;
      const ans = k => Q[k][3] ? M.life2 : futChosen(Q[k]).length > 0;
      const cur = M.fe2 != null ? M.fe2 : Q.findIndex((q, k) => !ans(k));
      g(s('c_fut'));
      Q.forEach((q, k) => { if (k !== cur && ans(k)) { g(FE[k] + ' ' + e(q[1])); me(futChosen(q).map(e).join(', '), 'data-v2fe="' + k + '"'); } });
      if (cur >= 0) {
        const q = Q[cur];
        g(FE[cur] + ' ' + e(q[1]));
        tray = '<div class="v2opts">' + futOpts(q) + '</div>' + (q[3] ? '<div class="v2send"><button type="button" class="go" data-v2ls>' + s('c_send') + '</button></div>' : '');
      } else {
        g(s('c_futDone'));
        tray = '<div class="v2opts"><a class="go" href="#familjer">' + C.t('nu.next') + '</a></div>';
      }
    }
    // the gull's own lines (new gear, reactions …) go in right after your newest answer
    const key = '2-' + i, extra = M.say[key] || [];
    extra.forEach(x => {
      let at = Math.min(x.at, msgs.length);
      const mi = msgs.findIndex((m, k) => k >= at && m.w === 'm'); if (mi >= 0) at = mi + 1;
      msgs.splice(at, 0, { w: 'g', h: e(x.text) });
    });
    let seen = M.seen[key];
    if (seen == null) seen = msgs.some(m => m.w === 'm') ? msgs.length : 0;
    M.seen[key] = msgs.length;
    const log = msgs.map((m, k) => {
      const hold = m.w === 'g' && k >= seen ? ' hold' : '';
      return m.w === 'g' ? '<div class="v2row g' + hold + '">' + M.av + '<div class="v2b">' + m.h + '</div></div>'
        : '<div class="v2row m">' + (m.attr ? '<button type="button" ' + m.attr + ' class="v2b">' + m.h + '</button>' : '<div class="v2b">' + m.h + '</div>') + '</div>';
    }).join('');
    const anyHold = msgs.some((m, k) => m.w === 'g' && k >= seen);
    const top = '<div class="v2top">' + M.av + '<div><b>' + name + '</b><small>' + s('c_on') + '</small></div><nav class="v2topics">' + C.steps.map((st, k) => '<button type="button" data-nus="' + k + '"' + (k === i ? ' aria-current="step"' : '') + (st[2] ? ' class="done"' : '') + '>' + (st[2] ? C.ic('check') : '') + C.t(st[0]) + '</button>').join('') + '</nav></div>';
    return '<div class="nuv2"><div class="v2phone">' + top + '<div class="v2log" id="v2log">' + log + '</div><div class="v2tray' + (anyHold ? ' hold' : '') + '">' + tray + '</div></div></div>';
  }
  function chatAfter() {
    const log = document.getElementById('v2log'); if (!log) return;
    const tok = ++M.tok, holds = [...log.querySelectorAll('.v2row.hold')], tray = document.querySelector('.v2tray');
    log.scrollTop = log.scrollHeight;
    const next = () => {
      if (tok !== M.tok) return;
      const h = holds.shift();
      if (!h) { if (tray) tray.classList.remove('hold'); log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' }); return; }
      const ty = document.createElement('div'); ty.className = 'v2row g v2typing'; ty.innerHTML = M.av + '<div class="v2b"><i></i><i></i><i></i></div>';
      h.before(ty); log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
      setTimeout(() => { if (tok !== M.tok) return; ty.remove(); h.classList.remove('hold'); log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' }); setTimeout(next, 220); }, 420 + Math.min(600, h.textContent.length * 5));
    };
    next();
  }

  /* ---------- 3a / 3b Your wall: answer on the left, a board on the right that fills up. 3a calm (paper and cork),
     3b the same with colour. No handwriting font. ---------- */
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
      work = '<p class="v3hint">' + s('w_tray') + '</p>' + groups().map(grp => { const off = grp.items.filter(x => !S.hob.includes(x.id)); return off.length ? '<h3 class="v3gh">' + GE[grp.id] + ' ' + e(grp.n) + '</h3><div class="v3tray">' + off.map(x => '<button type="button" class="v3stk" data-h="' + x.id + '"><span>' + hobE(x) + '</span>' + e(C.tx(x.n)) + '</button>').join('') + '</div>' : ''; }).join('');
    } else {
      work = '<div class="v3cards">' + futQs().map((q, k) => '<div class="v3post p' + k + '"><span class="stamp">' + FE[k] + '</span><h3>' + e(q[1]) + '</h3><div class="v3opts">' + futOpts(q) + '</div></div>').join('') + '</div>';
    }
    const on = N.hobbies.filter(x => S.hob.includes(x.id));
    let board = on.length ? '<div class="v3pola">' + on.map(x => '<button type="button" class="v3pol" data-h="' + x.id + '" title="×"><span>' + hobE(x) + '</span>' + e(C.tx(x.n)) + '</button>').join('') + '</div>' : '<p class="v3empty">' + s('w_empty') + '</p>';
    if (n) board += '<h3 class="v3h">' + s('w_ans') + '</h3><div class="v3ans">' + Array.from({ length: n }, (_, k) => '<span>' + e(C.tx(N.scenarios[k].o[S.sc[k]][0])) + '</span>').join('') + '</div>';
    const life = futChosen(futQs()[4]);
    if (life.length) board += '<div class="v3dream">✨ ' + life.map(e).join(' · ') + '</div>';
    if (C.evidence() >= 3) { const t = sorted(); board += '<div class="v3says"><span class="pin"></span><b>' + s('w_says') + ':</b> ' + tname(t[0]) + ' + ' + tname(t[1]) + '<div class="v3jobs">' + jobLinks(3, 'v3j') + '</div></div>'; }
    return '<div class="nuv3' + (v === '3b' ? ' w3b' : '') + '">' + tabs + '<div class="v3grid"><section class="v3work">' + work + '<div class="v3nav">' + stepNav('v3btn') + '</div></section><section class="v3board"><h2>' + s('w_wall') + '</h2>' + board + '</section></div></div>';
  }

  /* ---------- 4a / 4b Character builder: a character card (the gull talks from it) whose stats grow with every
     answer. 4a: free time one group at a time and "later on" one question at a time; 4b: everything at once. ---------- */
  function character(v) {
    const { S, N, n, all } = C, i = C.NUS, one = v === '4a';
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
      + (ev >= 3 ? '<div class="v4sub v4fits"><small>' + s('g_fits') + '</small><div class="v4jobs">' + jobLinks(3, 'v4j') + '</div><a class="v4all" href="#overview">' + C.t('nu.all') + ' →</a></div>' : '') + '</aside>';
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
      if (one) {
        if (M.life4 == null) M.life4 = !!((S.fut || {}).life || []).length;
        const ans = k => Q[k][3] ? M.life4 : futChosen(Q[k]).length > 0;
        if (M.fq4 == null) { const f = Q.findIndex((x, k) => !ans(k)); M.fq4 = f < 0 ? Q.length : f; }
        q += '<div class="v4dots">' + Q.map((x, k) => '<button type="button" data-v4fq="' + k + '"' + (k === M.fq4 ? ' aria-current="step"' : '') + (ans(k) ? ' class="done"' : '') + ' title="' + e(x[1]) + '">' + FE[k] + '</button>').join('') + '</div>';
        if (M.fq4 < Q.length) {
          const x = Q[M.fq4];
          q += '<div class="v4one"><span class="v4n2">' + s('g_fqof', [M.fq4 + 1, Q.length]) + '</span><span class="v4big">' + FE[M.fq4] + '</span><h3>' + e(x[1]) + '</h3>' + (x[3] ? '<p class="v4many">' + s('g_many') + '</p>' : '') + '<div class="v4opts big">' + futOpts(x) + '</div>' + (x[3] ? '<div class="v4gnext"><button type="button" class="v4btn fw" data-v4ls>' + s('g_send') + '</button></div>' : '') + '</div>';
        } else {
          q += '<p class="v4many">' + s('g_fdone') + '</p><div class="v4sum">' + Q.map((x, k) => '<button type="button" data-v4fq="' + k + '"><span>' + FE[k] + '</span><small>' + e(x[1]) + '</small><b>' + (futChosen(x).map(e).join(', ') || '–') + '</b></button>').join('') + '</div>';
        }
      } else {
        q += '<div class="v4cards">' + Q.map((x, k) => '<div class="v4qc' + (futChosen(x).length ? ' done' : '') + '"><div class="v4qh"><span>' + FE[k] + '</span><b>' + e(x[1]) + '</b></div><div class="v4opts">' + futOpts(x) + '</div></div>').join('') + '</div>';
      }
    }
    return '<div class="nuv4' + (one ? ' g4a' : ' g4b') + '">' + card + '<section class="v4main">' + tabs + '<div class="v4panel">' + q + '<div class="v4nav">' + stepNav('v4btn') + '</div></div></section></div>';
  }

  // look-only buttons (nu.js loads before app.js, so these run before app.js's own click handlers)
  document.addEventListener('click', ev => {
    if (!C || document.body.dataset.view !== 'nu') return;
    const b = ev.target.closest('[data-v2hs],[data-v2hg],[data-v2fe],[data-v2ls],[data-v4hs],[data-v4hg],[data-v4fq],[data-v4ls],[data-fut]');
    if (!b) return;
    const d = b.dataset;
    if (d.v2hs != null) { M.hg2++; return C.re(); }
    if (d.v2hg != null) { M.hg2 = +d.v2hg; return C.re(); }
    if (d.v2fe != null) { M.fe2 = +d.v2fe; return C.re(); }
    if (d.v2ls != null) { M.life2 = true; M.fe2 = null; return C.re(); }
    if (d.v4hs != null) { M.hg4++; return C.re(); }
    if (d.v4hg != null) { M.hg4 = +d.v4hg; return C.re(); }
    if (d.v4fq != null) { M.fq4 = +d.v4fq; return C.re(); }
    if (d.v4ls != null) { M.life4 = true; M.fq4 = nextQ(M.fq4); return C.re(); }
    if (d.fut != null) { // a single-choice answer: the chat closes its edit, 4a moves on to the next open question
      const Q = futQs(), k = Q.findIndex(q => q[0] === d.fut); if (k < 0 || Q[k][3]) return;
      if (M.fe2 != null) M.fe2 = null;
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
    if (v === '2') return chat();
    if (v === '3a' || v === '3b') return wall(v);
    return character(v);
  };
  window.nuAfter = function (v) { if (v === '2') chatAfter(); };
  // The gull talks: in the chat it becomes a message after your newest answer, in 4a/4b it speaks from the card.
  window.nuSay = function (v, text) {
    if (!C) return false;
    if (v === '2') { const key = '2-' + C.NUS, a = M.say[key] || (M.say[key] = []); a.push({ at: M.seen[key] || 0, text }); if (a.length > 3) a.shift(); return true; }
    if (v === '4a' || v === '4b') { const b = document.querySelector('.v4say'); if (b) { b.textContent = text; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); M.last4 = text; } return true; }
    return false;
  };
})();
