// review/review.js: the review page (/review): every profession with its facts, and every relation between them, with a status and a comment on each.
/* Reads the same content/ files as the game (js/content.js) and changes none of them. What you write is saved in this
   browser (nh.review) and moves between people as one JSON file (Export / Import). The file holds only what was touched:
     jobs:  {jobId: {status, comment, at}}
     pairs: {"idA|idB": {status, comment, at}}            two linked jobs, ids in alphabetical order
     links: {key: {action, type, from, to, note, at}}     action: add, remove, change, or keep (an edit that was undone)
   A link's key is "<type>:<from>><to>" as it is in the content files (as it was added, for a new one). */
(function () {
  'use strict';
  const KEY = 'nh.review', KIND = 'truten-review';
  const TYPES = { // c: colour, say: the sentence, {a} is the job it is written on
    nb: { n: 'Neighbour', c: 'var(--t-nb)', say: '{a} lists {b} as a neighbour' },
    par: { n: 'Parent', c: 'var(--t-par)', say: '{a} is placed under {b}' },
    piv0: { n: 'Same training', c: 'var(--t-piv0)', say: 'With the training for {a} you can also be {b}, nothing extra' },
    piv1: { n: 'Training + a course', c: 'var(--t-piv1)', dk: 1, say: 'With the training for {a} you can be {b} after a course or two' },
    piv2: { n: 'Training + top-up', c: 'var(--t-piv2)', dk: 1, say: 'With the training for {a} you can be {b} after a longer top-up' },
    grow: { n: 'Common way here', c: 'var(--t-grow)', dk: 1, say: '{a} is a common way to become {b}' }
  };
  const SHARED = { sec: 'Same area', prog: 'Same programme', yb: 'Same occupation', r: 'Same interests', hob: 'Same hobby', wp: 'Same workplace' };
  const STAT = { ok: 'OK', todo: 'Not yet', change: 'Change' };
  const STATL = { ok: 'OK', todo: 'Not reviewed', change: 'Change needed' };
  const VIEWS = [['professions', 'Professions'], ['job', 'By job'], ['table', 'Table'], ['matrix', 'Matrix']];

  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast('Could not save in this browser. Export now so nothing is lost.'); return false; } } };
  const empty = () => ({ jobs: {}, pairs: {}, links: {} });
  let R = empty(); // what you have written
  const P = Object.assign({ lang: 'en', cols: ['does', 'sec', 'int', 'hob', 'req', 'out', 'prog'], q: '', sec: [], st: [], miss: false,
    types: Object.keys(TYPES), shared: [], chk: [], tq: '', tsec: [], tst: [], sort: 'a', job: '', jq: '', jsec: [], msec: [], mb: [], fold: false }, store.get('nh.review.view', {}));
  ['sec', 'st', 'chk', 'tsec', 'tst', 'jsec', 'msec', 'mb'].forEach(k => { if (!Array.isArray(P[k])) P[k] = P[k] ? [P[k]] : []; });
  const any = (list, v) => !list.length || list.includes(v); // toggles in one row: any of the picked ones
  const saveP = () => { try { localStorage.setItem('nh.review.view', JSON.stringify(P)); } catch (e) {} };
  const tx = o => o == null ? '' : typeof o === 'string' ? o : o[P.lang] || o.sv || '';
  const now = () => new Date().toISOString();

  let N, ST, IDS, J = {}, BASE = [], LINKS = [], PAIRS = {}, FACT = {}, VF = null, OPEN = null, LIMIT = 200;
  const pk = (a, b) => a < b ? a + '|' + b : b + '|' + a;

  /* ---------- data ---------- */
  function build(progs, yh) {
    IDS = Object.keys(N.jobs).concat(Object.keys(N.more));
    IDS.forEach(id => { const p = N.jobs[id] || N.more[id]; J[id] = { id, p, play: !!N.jobs[id], sec: p.sec, hob: [], uni: [], yh: [] }; });
    N.hobbies.forEach(h => h.jobs.forEach(id => J[id].hob.push(h.id)));
    [['uni', progs], ['yh', yh]].forEach(x => x[1].forEach(q => (q.j || []).forEach(id => J[id] && J[id][x[0]].push(q))));
    // the links, in the order the game reads them (the graph's choices depend on it)
    const add = (type, from, to, note, as) => { if (J[from] && J[to]) BASE.push({ key: type + ':' + from + '>' + to, type, from, to, note, as }); };
    IDS.filter(id => J[id].play).forEach(id => { const p = J[id].p; (p.nb || []).forEach(n => add('nb', id, n)); if (p.piv) p.piv.p.forEach(d => { if (d.to) add('piv' + d.e, id, d.to, d.x, d.t); }); });
    IDS.forEach(id => { if (!J[id].play && J[id].p.p) add('par', id, J[id].p.p); });
    IDS.forEach(id => { const g = J[id].p.grow; if (g) g.p.forEach(x => { if (x.to) add('grow', x.to, id, { sv: tx2(x, 'sv'), en: tx2(x, 'en') }, x.f); }); });
    IDS.forEach((a, i) => IDS.slice(i + 1).forEach(b => { FACT[pk(a, b)] = facts(J[a], J[b]); }));
    derive();
  }
  const tx2 = (x, l) => x.y[l] + ': ' + x.w[l];
  function facts(a, b) {
    const f = {}, both = (x, y) => (x || []).filter(v => (y || []).includes(v));
    if (a.sec === b.sec) f.sec = [a.sec];
    const pr = both(a.uni, b.uni).concat(both(a.yh, b.yh)); if (pr.length) f.prog = pr;
    const yb = both(a.p.yb, b.p.yb); if (yb.length) f.yb = yb;
    if (a.p.r === b.p.r) f.r = [a.p.r];
    const h = both(a.hob, b.hob); if (h.length) f.hob = h;
    const w = both(a.p.workplaces, b.p.workplaces); if (w.length) f.wp = w;
    return f;
  }
  // the content's links with your edits on top; a removed one stays in the list, marked
  function derive() {
    LINKS = BASE.map(l => { const e = R.links[l.key]; return !e || e.action === 'keep' ? Object.assign({ action: 'keep' }, l) : Object.assign({}, l, { action: e.action, type: e.type, from: e.from, to: e.to, note: e.note != null && e.note !== '' ? e.note : l.note, was: l }); });
    const known = new Set(BASE.map(l => l.key));
    Object.keys(R.links).forEach(k => { const e = R.links[k]; if (!known.has(k) && e.action === 'add') LINKS.push({ key: k, action: 'add', type: e.type, from: e.from, to: e.to, note: e.note }); });
    PAIRS = {};
    LINKS.forEach(l => { (PAIRS[pk(l.from, l.to)] = PAIRS[pk(l.from, l.to)] || []).push(l); });
    graph();
  }
  // Which pairs get a line in the game's job graph. The same rule as famGraph() in js/app.js: change both together.
  let LINE = new Set();
  function graph() {
    const sc = {}, pts = { nb: 2, piv0: 2, piv1: 1, piv2: 1, par: 3, grow: 0 };
    live().forEach(l => { if (!pts[l.type]) return; const k = pk(l.from, l.to); sc[k] = (sc[k] || 0) + pts[l.type]; });
    LINE = new Set(Object.keys(sc).filter(k => sc[k] >= 3)); const has = new Set([...LINE].join('|').split('|'));
    IDS.forEach(id => { if (has.has(id)) return; const b = Object.keys(sc).filter(k => k.split('|').includes(id)).sort((x, y) => sc[y] - sc[x])[0]; if (b) LINE.add(b); });
  }
  const live = () => LINKS.filter(l => l.action !== 'remove');
  const linksOf = k => PAIRS[k] || [];
  const oneSided = k => { const n = linksOf(k).filter(l => l.type === 'nb' && l.action !== 'remove'), p = k.split('|'); return n.length === 1 && J[p[0]].play && J[p[1]].play; };
  const stOf = (kind, k) => (R[kind][k] || {}).status || 'todo';

  /* ---------- saving ---------- */
  let timer;
  const save = () => { clearTimeout(timer); store.set(KEY, R); };
  function put(kind, k, o) { R[kind][k] = Object.assign({ status: 'todo', comment: '' }, R[kind][k], o, { at: now() }); clearTimeout(timer); timer = setTimeout(save, 250); progress(); }
  window.addEventListener('pagehide', save);
  window.addEventListener('storage', e => { if (e.key === KEY) { R = Object.assign(empty(), store.get(KEY, empty())); derive(); draw(true); } }); // the page is open in two tabs
  let tt;
  function toast(m, undo) { const t = $('#toast'); t.innerHTML = '<span>' + esc(m) + '</span>' + (undo ? '<button type="button" class="link" data-undo>Undo</button>' : ''); t.hidden = false; clearTimeout(tt); tt = setTimeout(() => { t.hidden = true; }, undo ? 12000 : 5000); }

  /* ---------- small pieces ---------- */
  const name = id => tx(J[id].p.t);
  const thumb = (id, c) => { const s = N.sectors[J[id].sec], d = ST[J[id].p.art || id]; return '<span class="th ' + (c || '') + '" style="--sc:' + s.c + ';--sd:' + s.d + '">' + (d ? '<svg viewBox="0 0 100 100" style="color:' + s.d + '" aria-hidden="true">' + d + '</svg>' : esc(name(id).slice(0, 2))) + '</span>'; };
  const jobCell = (id, sub, attr) => '<button type="button" class="jn" ' + (attr || 'data-go="' + id + '"') + ' title="See its relations">' + thumb(id) + '<span><b>' + esc(name(id)) + '</b><small>' + esc(sub == null ? tx(N.sectors[J[id].sec].n) : sub) + '</small></span></button>';
  const status = (kind, k) => '<div class="st" role="group" aria-label="Status">' + Object.keys(STAT).map(s => '<button type="button" data-st="' + kind + '" data-k="' + esc(k) + '" data-s="' + s + '" aria-pressed="' + (stOf(kind, k) === s) + '" title="' + STATL[s] + '">' + STAT[s] + '</button>').join('') + '</div>';
  const comment = (kind, k) => '<textarea data-cm="' + kind + '" data-k="' + esc(k) + '" aria-label="Comment" placeholder="Comment">' + esc((R[kind][k] || {}).comment) + '</textarea>';
  const tog = (attr, v, on, label, c) => '<button type="button" class="tog" ' + attr + '="' + v + '" aria-pressed="' + on + '"' + (c ? ' style="--c:' + c + '"' : '') + '>' + (c ? '<i></i>' : '') + esc(label) + '</button>';
  const frow = (k, label, vals) => '<div class="brow"><span class="lab">' + label + '</span>' + vals.map(v => tog('data-f="' + k + '" data-v', v[0], P[k].includes(v[0]), v[1], v[2])).join('') + '</div>';
  const secRow = k => frow(k, 'Areas', Object.keys(N.sectors).map(s => [s, tx(N.sectors[s].n), N.sectors[s].c]));
  const stTogs = k => Object.keys(STATL).map(s => tog('data-f="' + k + '" data-v', s, P[k].includes(s), STATL[s], { ok: 'var(--ok)', todo: '#b9bfd4', change: 'var(--chg)' }[s])).join('');
  // the first row is always there; the toggle rows below it can be hidden
  const FILT = { professions: ['sec', 'st', 'miss'], job: ['jsec'], table: ['tsec', 'tst', 'chk', 'shared'], matrix: ['msec', 'mb'] };
  const nOn = () => FILT[view()].reduce((n, k) => n + (Array.isArray(P[k]) ? P[k].length : P[k] ? 1 : 0), 0);
  const bar = (first, rows) => '<div class="bar"><div class="brow">' + first + (nOn() ? '<button type="button" class="link" data-clear>Clear ' + nOn() + (nOn() > 1 ? ' filters' : ' filter') + '</button>' : '') + '<button type="button" class="link" data-fold aria-expanded="' + !P.fold + '">' + (P.fold ? 'Show filters' : 'Hide filters') + '</button>' + progBar() + '</div>' + (P.fold ? '' : rows) + '</div>';
  const search = (k, ph) => '<input type="search" data-p="' + k + '" value="' + esc(P[k]) + '" placeholder="' + ph + '" aria-label="' + ph + '">';
  const hits = (id, q) => !q || (J[id].p.t.sv + ' ' + J[id].p.t.en).toLowerCase().includes(q.trim().toLowerCase());
  const progBar = () => '<div class="prog" id="prog"></div>';
  function progress() {
    const el = $('#prog'); if (!el) return;
    const kind = view() === 'professions' ? 'jobs' : 'pairs', ks = kind === 'jobs' ? IDS : Object.keys(PAIRS);
    const ok = ks.filter(k => stOf(kind, k) === 'ok').length, ch = ks.filter(k => stOf(kind, k) === 'change').length;
    el.innerHTML = '<span>' + (ok + ch) + ' of ' + ks.length + ' reviewed' + (ch ? ', ' + ch + ' to change' : '') + '</span><i style="--o:' + (ok / ks.length * 100) + '%;--c:' + ((ok + ch) / ks.length * 100) + '%"></i>';
  }
  const ARR = { out: 'M2 8h11M9 4l4 4-4 4', in: 'M14 8H3M7 4L3 8l4 4', both: 'M2 8h12M5 5L2 8l3 3M11 5l3 3-3 3' };
  const arrow = d => '<svg class="ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + ARR[d] + '"/></svg>';
  const say = l => TYPES[l.type].say.replace('{a}', name(l.from)).replace('{b}', name(l.to));
  function chips(k, a) { // seen from job a: out = written on a, in = written on the other one
    const ls = linksOf(k), used = new Set();
    return '<div class="chips">' + ls.map((l, i) => {
      if (used.has(i)) return '';
      const m = ls.findIndex((x, n) => n > i && x.type === l.type && x.from === l.to && x.action === l.action); if (m > 0) used.add(m);
      const T = TYPES[l.type];
      return '<span class="lc ' + (T.dk ? 'dk ' : '') + l.action + '" style="--c:' + T.c + '" title="' + esc(say(l) + (m > 0 ? '. ' + say(ls[m]) : '') + (l.action !== 'keep' ? ' (' + { add: 'added', remove: 'removed', change: 'changed' }[l.action] + ' by you)' : '')) + '">' + T.n + arrow(m > 0 ? 'both' : l.from === a ? 'out' : 'in') + '</span>';
    }).join('') + '</div>' + ls.filter(l => tx(l.note)).map(l => '<p class="nt">' + esc((l.as ? tx(l.as) + ': ' : '') + tx(l.note)) + '</p>').join('');
  }
  const shareText = (t, v) => ({ sec: () => 'Same area: ' + tx(N.sectors[v[0]].n), prog: () => v.length + (v.length > 1 ? ' programmes in common, like ' : ' programme in common: ') + v[0].n, yb: () => 'Same occupation: ' + v.join(', '),
    r: () => 'Same interests: ' + v[0].split('').map(c => tx(N.riasec[c].n)).join(', '), hob: () => (v.length > 1 ? v.length + ' hobbies: ' : 'Hobby: ') + v.map(h => tx(N.hobbies.find(x => x.id === h).n)).join(', '),
    wp: () => (v.length > 1 ? v.length + ' workplaces: ' : 'Workplace: ') + v.map(w => tx(N.workplaces.find(x => x.id === w).n)).join(', ') })[t]();
  const SHORT = (t, v) => ({ sec: 'Area', prog: v.length + (v.length > 1 ? ' programmes' : ' programme'), yb: 'Occupation', r: 'Interests', hob: v.length + (v.length > 1 ? ' hobbies' : ' hobby'), wp: v.length + (v.length > 1 ? ' workplaces' : ' workplace') })[t];
  const shares = k => { const f = FACT[k], ts = Object.keys(f); return '<div class="rf">' + (ts.length ? ts.map(t => '<span class="v" title="' + esc(shareText(t, f[t])) + '">' + SHORT(t, f[t]) + '</span>').join('') : '<span class="muted">Nothing</span>') + '</div>'; };

  /* ---------- tab 1: professions ---------- */
  const val = (k, v, label, sc) => '<button type="button" class="v" data-vf="' + k + '" data-v="' + esc(v) + '" title="Show every job with this"' + (sc ? ' style="--sc:' + sc + '"' : '') + '>' + (sc ? '<i></i>' : '') + esc(label) + '</button>';
  const VAL = { sec: (j, v) => j.sec === v, r: (j, v) => (j.p.r || '').includes(v), s: (j, v) => (j.p.s || []).includes(v), hob: (j, v) => j.hob.includes(v), yb: (j, v) => (j.p.yb || []).includes(v), out: (j, v) => !!j.p.outlook && j.p.outlook.o === v, wp: (j, v) => (j.p.workplaces || []).includes(v), play: (j, v) => String(j.play) === v, gem: j => !!j.p.gem };
  const OUT = { stora: 'Good prospects', medelstora: 'Fair prospects', 'små': 'Poor prospects' }, FUT = { 'öka': 'demand grows', 'vara oförändrad': 'demand stays the same', minska: 'demand shrinks' };
  const plist = (qs, label) => qs.length ? '<p><b>' + qs.length + ' ' + label + '</b><br><small>' + esc([...new Set(qs.map(q => q.n))].slice(0, 3).join(', ')) + (new Set(qs.map(q => q.n)).size > 3 ? ' ...' : '') + '</small></p>' : '';
  const COLS = { // n: heading, w: wide, h: the cell; an empty cell counts as missing
    does: { n: 'What you do', w: 1, h: j => '<p>' + esc(tx(j.p.does)) + '</p>' },
    sec: { n: 'Area', h: j => val('sec', j.sec, tx(N.sectors[j.sec].n), N.sectors[j.sec].c) + val('play', j.play, j.play ? 'Has a day to play' : 'No day to play') + (j.p.gem ? val('gem', 1, 'Hidden gem') : '') },
    int: { n: 'Interests and style', h: j => '<div>' + (j.p.r || '').split('').map(c => val('r', c, tx(N.riasec[c].n))).join('') + '</div><small>' + (j.p.s || []).map(s => val('s', s, tx(N.styleNames[s]))).join('') + '</small>' },
    hob: { n: 'Hobbies', w: 1, h: j => j.hob.map(h => val('hob', h, tx(N.hobbies.find(x => x.id === h).n))).join('') },
    req: { n: 'What it takes', w: 1, h: j => { const x = tx(j.p.req) || tx(j.p.route); return x && '<p>' + esc(x) + '</p>'; } },
    ways: { n: 'Ways in', w: 1, h: j => (j.p.routes || []).map(r => '<p><b>' + esc(tx(N.routeTypes[r.k].n)) + '</b><br><small>' + r.stops.concat(r.endB || []).map(s => esc(s && s.l ? tx(s.l) : tx(s))).filter(Boolean).join(', then ') + '</small></p>').join(''), skip: j => !j.play },
    pay: { n: 'Pay and hours', w: 1, h: j => j.play ? '<p>' + esc(tx(j.p.pay)) + ' <small>(placeholder)</small></p><p><small>' + esc(tx(j.p.hours)) + '</small></p>' : '', skip: j => !j.play },
    out: { n: 'Job outlook', h: j => (j.p.yb || []).map(y => val('yb', y, y)).join('') + (j.p.outlook ? '<div>' + val('out', j.p.outlook.o, OUT[j.p.outlook.o]) + '<small>' + FUT[j.p.outlook.f] + '</small></div>' : '') },
    prog: { n: 'Real programmes', w: 1, h: j => plist(j.uni, 'at university') + plist(j.yh, 'at YH') },
    wp: { n: 'Workplaces', w: 1, h: j => (j.p.workplaces || []).map(w => val('wp', w, tx(N.workplaces.find(x => x.id === w).n))).join('') },
    day: { n: 'Day in the life', w: 1, h: j => { const d = N.days[j.id]; return d ? '<p>' + esc(tx(d.who)) + '</p><p><small>' + d.steps.length + ' steps. Games: ' + d.steps.filter(s => s.tsr).map(s => esc(tx(N.tasters[s.tsr].n))).join(', ') + '</small></p>' : ''; }, skip: j => !j.play },
    links: { n: 'Relations', h: j => { const c = {}; let n = 0; Object.keys(PAIRS).forEach(k => { if (!k.split('|').includes(j.id)) return; const l = linksOf(k).filter(x => x.action !== 'remove'); if (l.length) n++; new Set(l.map(x => x.type)).forEach(t => { c[t] = (c[t] || 0) + 1; }); }); return n ? '<p><button type="button" class="link" data-go="' + j.id + '">' + n + (n > 1 ? ' linked jobs' : ' linked job') + '</button></p><p><small>' + Object.keys(TYPES).filter(t => c[t]).map(t => TYPES[t].n + ' ' + c[t]).join('<br>') + '</small></p>' : ''; } },
    doors: { n: 'Doors outside the game', w: 1, h: j => doors(j).map(d => '<span class="v">' + esc(d) + '</span>').join(''), skip: j => true }
  };
  const doors = j => j.p.piv ? j.p.piv.p.filter(d => !d.to).map(d => tx(d.t) + ' (' + tx(d.x) + ')') : [];
  function vProfessions() {
    const cols = Object.keys(COLS).filter(c => P.cols.includes(c));
    const lacks = id => cols.some(c => !COLS[c].h(J[id]) && !(COLS[c].skip && COLS[c].skip(J[id])));
    const ids = IDS.filter(id => hits(id, P.q) && any(P.sec, J[id].sec) && any(P.st, stOf('jobs', id)) && (!VF || VAL[VF.k](J[id], VF.v)) && (!P.miss || lacks(id)));
    let h = bar(search('q', 'Find a job') + stTogs('st') + tog('data-miss', 1, P.miss, 'Something missing') + (VF ? '<button type="button" class="vf" data-vf="">' + esc(VF.label) + ' ×</button>' : '') + '<span class="muted">' + ids.length + ' jobs</span>',
      secRow('sec') + '<div class="brow"><span class="lab">Facts</span>' + Object.keys(COLS).map(c => tog('data-col', c, P.cols.includes(c), COLS[c].n)).join('') + '<button type="button" class="link" data-cols="all">All</button><button type="button" class="link" data-cols="none">None</button></div>');
    if (!ids.length) return h + '<p class="none">No job matches. Clear a filter to see more.</p>';
    h += '<div class="scroll" data-keep="grid"><table class="g"><thead><tr><th class="c1">Job and status</th><th class="c2">Comment</th>' + cols.map(c => '<th>' + COLS[c].n + '</th>').join('') + (cols.length ? '' : '<th>Pick a fact above to see it here</th>') + '</tr></thead><tbody>';
    h += ids.map(id => '<tr><td class="c1">' + jobCell(id, tx(J[id].p.sub)) + status('jobs', id) + '</td><td class="c2">' + comment('jobs', id) + '</td>' + cols.map(c => '<td><div class="fc' + (COLS[c].w ? ' w' : '') + '">' + (COLS[c].h(J[id]) || (COLS[c].skip && COLS[c].skip(J[id]) ? '<span class="muted">None</span>' : '<span class="miss">Missing</span>')) + '</div></td>').join('') + (cols.length ? '' : '<td></td>') + '</tr>').join('');
    return h + '</tbody></table></div>';
  }

  /* ---------- the relation rows (by job, table) ---------- */
  const row = (k, a, first) => { const p = k.split('|'), b = p[0] === a ? p[1] : p[0];
    return '<tr>' + (first ? '<td class="c1">' + jobCell(a) + '</td>' : '') + '<td class="' + (first ? 'cb' : 'c1') + '">' + jobCell(b) + '</td><td>' + (linksOf(k).length ? chips(k, a) : '<span class="muted">Not linked</span>') + '</td><td>' + shares(k) + '</td><td class="cs">' + status('pairs', k) + '</td><td class="cc">' + comment('pairs', k) + '</td><td class="ce"><button type="button" class="btn sm" data-open="' + k + '" data-a="' + a + '">Edit</button></td></tr>'; };
  const thead = first => '<thead><tr>' + (first ? '<th class="c1">Job</th><th>Linked to</th>' : '<th class="c1">Job</th>') + '<th>How they are linked</th><th>What they share</th><th>Status</th><th>Comment</th><th></th></tr></thead>';

  function vJob() {
    if (!J[P.job]) P.job = IDS[0];
    const mine = id => Object.keys(PAIRS).filter(k => k.split('|').includes(id));
    const ids = IDS.filter(id => hits(id, P.jq) && any(P.jsec, J[id].sec)).sort((a, b) => name(a).localeCompare(name(b), P.lang));
    let h = bar('<span class="muted">Pick a job to see everything it is linked to. An arrow pointing right means it is written on this job, left means on the other one.</span>', secRow('jsec')) + '<div class="two"><div class="side"><div class="sf">' + search('jq', 'Find a job') + '</div><ul class="jl" data-keep="side">';
    h += ids.map(id => { const m = mine(id), d = m.filter(k => stOf('pairs', k) !== 'todo').length; return '<li><button type="button" data-job="' + id + '" aria-current="' + (id === P.job) + '">' + thumb(id, 'xs') + '<span>' + esc(name(id)) + '</span><em class="' + (m.length && d === m.length ? 'full' : '') + '" title="Reviewed links">' + d + '/' + m.length + '</em></button></li>'; }).join('') + '</ul></div>';
    const a = P.job, ks = mine(a), s = N.sectors[J[a].sec];
    h += '<div class="jv" data-keep="jv-' + a + '"><div class="jh">' + thumb(a) + '<div><h1>' + esc(name(a)) + '</h1><p>' + esc(tx(s.n)) + '. ' + esc(tx(J[a].p.does)) + '</p></div><button type="button" class="btn" data-add="' + a + '">Add a relation</button></div>';
    h += ks.length ? '<table class="g rt">' + thead(false) + '<tbody>' + ks.map(k => row(k, a)).join('') + '</tbody></table>' : '<p class="muted">This job has no relations yet.</p>';
    const like = IDS.filter(b => b !== a && !PAIRS[pk(a, b)]).map(b => { const f = FACT[pk(a, b)]; return [b, f.yb || f.prog ? (f.yb ? 4 : 0) + (f.prog ? 3 + Math.min(2, f.prog.length / 20) : 0) + (f.sec ? 1 : 0) + (f.r ? 1 : 0) : 0]; }).filter(x => x[1]).sort((x, y) => y[1] - x[1]).slice(0, 8);
    if (like.length) h += '<h2>Not linked, but maybe they should be</h2><p>These share a real education programme or an occupation with ' + esc(name(a)) + '. Press Edit to add a relation.</p><table class="g rt">' + thead(false) + '<tbody>' + like.map(x => row(pk(a, x[0]), a)).join('') + '</tbody></table>';
    const d = doors(J[a]); if (d.length) h += '<h2>Doors to jobs outside the game</h2><p>Shown on the job page under "Same training, other doors". To change one, comment on the job in Professions.</p>' + d.map(x => '<span class="v">' + esc(x) + '</span>').join('');
    return h + '</div></div>';
  }

  const CHK = { one: 'Neighbour from one side only', noline: 'No line in the game\'s graph', line: 'Has a line in the graph', cross: 'Between different areas', nofact: 'No shared area, programme or occupation', edit: 'Changed by you' };
  const ofTypes = k => linksOf(k).some(l => P.types.includes(l.type)) || P.shared.some(t => FACT[k][t]);
  const check = k => { const f = FACT[k], n = linksOf(k).filter(l => l.action !== 'remove').length; const is = { one: oneSided(k), noline: n > 0 && !LINE.has(k), line: LINE.has(k), cross: !f.sec, nofact: !f.sec && !f.prog && !f.yb, edit: linksOf(k).some(l => l.action !== 'keep') }; return !P.chk.length || P.chk.some(c => is[c]); };
  const typeRow = () => '<div class="brow"><span class="lab">Relations</span>' + Object.keys(TYPES).map(t => tog('data-type', t, P.types.includes(t), TYPES[t].n, TYPES[t].c)).join('') + '</div>';
  function vTable() {
    let ks = (P.shared.length ? Object.keys(FACT) : Object.keys(PAIRS)).filter(k => { const p = k.split('|'); return ofTypes(k) && check(k) && p.some(x => any(P.tsec, J[x].sec)) && any(P.tst, stOf('pairs', k)) && p.some(x => hits(x, P.tq)); });
    // the job a link is written on comes first; a search or an area puts the job you asked for first
    const rows = ks.map(k => { const p = k.split('|'), want = x => (P.tq && hits(x, P.tq) ? 2 : 0) + (P.tsec.includes(J[x].sec) ? 1 : 0), l = linksOf(k)[0], f = want(p[0]) !== want(p[1]) ? (want(p[0]) > want(p[1]) ? p[0] : p[1]) : l ? l.from : p[0]; return [k, f, f === p[0] ? p[1] : p[0]]; });
    const by = (x, y) => name(x).localeCompare(name(y), P.lang), si = x => Object.keys(N.sectors).indexOf(J[x].sec), rank = k => { const f = FACT[k]; return (f.yb ? 40 : 0) + (f.prog ? 30 + Math.min(20, f.prog.length) : 0) + (f.sec ? 5 : 0) + (f.r ? 4 : 0) + (f.hob || []).length + (f.wp || []).length; };
    rows.sort({ a: (x, y) => by(x[1], y[1]) || by(x[2], y[2]), sec: (x, y) => si(x[1]) - si(y[1]) || by(x[1], y[1]) || by(x[2], y[2]), most: (x, y) => rank(y[0]) - rank(x[0]), least: (x, y) => rank(x[0]) - rank(y[0]) }[P.sort]);
    let h = bar(search('tq', 'Find a job') + stTogs('tst') + '<span class="muted">' + rows.length + ' pairs</span><button type="button" class="btn sm" data-add="">Add a relation</button><span class="lab nar">Sort</span><span class="seg lt">' + [['a', 'A to Z'], ['sec', 'Area'], ['least', 'Least in common'], ['most', 'Most in common']].map(s => '<button type="button" data-sort="' + s[0] + '" aria-pressed="' + (P.sort === s[0]) + '">' + s[1] + '</button>').join('') + '</span>',
      secRow('tsec') + frow('chk', 'Look for', Object.keys(CHK).map(c => [c, CHK[c]])) + typeRow() + '<div class="brow"><span class="lab">Also show</span>' + Object.keys(SHARED).map(t => tog('data-sh', t, P.shared.includes(t), SHARED[t])).join('') + '</div>');
    if (!rows.length) return h + '<p class="none">No pair matches. Turn on a relation type or clear a filter.</p>';
    return h + '<div class="scroll" data-keep="table"><table class="g rt">' + thead(true) + '<tbody>' + rows.slice(0, LIMIT).map(r => row(r[0], r[1], true)).join('') + '</tbody></table>' + (rows.length > LIMIT ? '<button type="button" class="btn more" data-more>Show ' + Math.min(200, rows.length - LIMIT) + ' more</button>' : '') + '</div>';
  }

  function vMatrix() {
    const order = Object.keys(N.sectors).flatMap(s => IDS.filter(id => J[id].sec === s).sort((a, b) => name(a).localeCompare(name(b), P.lang)));
    const rows = order.filter(id => any(P.msec, J[id].sec)), at = {};
    live().forEach(l => { if (P.types.includes(l.type)) (at[l.from + '>' + l.to] = at[l.from + '>' + l.to] || []).push(l.type); });
    const last = (id, list) => { const i = list.indexOf(id); return i < list.length - 1 && J[list[i + 1]].sec !== J[id].sec; };
    let h = bar('<span class="mxr" id="mxr"><span class="muted">Point at a square to read it, click to edit.</span></span>', secRow('msec') + typeRow() + frow('mb', 'Shade', Object.keys(SHARED).map(t => [t, SHARED[t]])));
    h += '<div class="scroll" data-keep="matrix"><table class="mx"><thead><tr><th>Written on the job to the left, about the job above</th>' + order.map(b => '<th data-c="' + b + '" style="--sc:' + N.sectors[J[b].sec].c + '"><span>' + esc(name(b)) + '</span></th>').join('') + '</tr></thead><tbody>';
    h += rows.map(a => '<tr class="' + (last(a, rows) ? 'gy' : '') + '"><th data-r="' + a + '" style="--sc:' + N.sectors[J[a].sec].c + '">' + esc(name(a)) + '</th>' + order.map(b => {
      const g = last(b, order) ? ' gx' : ''; if (a === b) return '<td class="self' + g + '"></td>';
      const k = pk(a, b), t = Object.keys(TYPES).filter(x => (at[a + '>' + b] || []).includes(x)), c = t.map(x => TYPES[x].c), st = t.length ? stOf('pairs', k) : 'todo';
      return '<td class="' + (P.mb.some(t => FACT[k][t]) ? 'sh' : '') + g + '"><u data-a="' + a + '" data-b="' + b + '"' + (st !== 'todo' ? ' class="k-' + st + '"' : '') + (c.length ? ' style="background:' + (c.length > 1 ? 'linear-gradient(135deg,' + c[0] + ' 50%,' + c[1] + ' 50%)' : c[0]) + '"' : '') + '></u></td>'; }).join('') + '</tr>').join('');
    return h + '</tbody></table></div>';
  }
  document.addEventListener('mouseover', e => {
    const u = e.target.closest('.mx u'); if (!u) return;
    const a = u.dataset.a, b = u.dataset.b, k = pk(a, b), l = linksOf(k).filter(x => x.from === a && x.action !== 'remove');
    $$('.mx .hot').forEach(x => x.classList.remove('hot')); $('.mx [data-r="' + a + '"]').classList.add('hot'); $('.mx [data-c="' + b + '"]').classList.add('hot');
    $('#mxr').textContent = name(a) + ' and ' + name(b) + ': ' + (l.length ? l.map(x => TYPES[x.type].n).join(', ') : 'nothing written on ' + name(a)) + P.mb.filter(t => FACT[k][t]).map(t => '. ' + shareText(t, FACT[k][t])).join('');
  });

  /* ---------- the panel: one pair ---------- */
  function panel() {
    const el = $('#panel'); if (!OPEN) { el.hidden = true; return; }
    const a = OPEN.a, b = OPEN.b, k = pk(a, b), ls = linksOf(k), f = FACT[k], top = el.scrollTop;
    const has = (t, x, y) => ls.some(l => l.type === t && l.from === x && l.to === y && l.action !== 'remove');
    let h = '<button type="button" class="px" data-close aria-label="Close">×</button><div class="ph">' + jobCell(a) + jobCell(b) + '</div>' + status('pairs', k) + '<div style="margin-top:8px">' + comment('pairs', k) + '</div>';
    h += '<h3>How they are linked</h3>' + (ls.length ? ls.map(l => { const off = l.action === 'remove';
      return '<div class="lk ' + l.action + '" style="--c:' + TYPES[l.type].c + '"><span class="say">' + esc(say(l)) + '</span>' + (l.as ? '<small class="muted">Shown as: ' + esc(tx(l.as)) + '</small>' : '') + (off ? '<span class="was">Removed by you</span>' : l.action === 'add' ? '<span class="was">Added by you</span>' : l.action === 'change' ? '<span class="was">Changed by you. Before: ' + esc(say(l.was)) + '</span>' : '') +
        (off ? '' : '<input data-note="' + esc(l.key) + '" value="' + esc(tx(l.note)) + '" placeholder="Note, for example what it takes" aria-label="Note">') +
        '<div class="r">' + (off ? '' : '<span class="types" role="group" aria-label="Type">' + Object.keys(TYPES).map(t => '<button type="button" class="tog" style="--c:' + TYPES[t].c + '" data-ltype="' + esc(l.key) + '" data-t="' + t + '" aria-pressed="' + (t === l.type) + '"' + (t !== l.type && has(t, l.from, l.to) ? ' disabled title="They already have this one"' : '') + '><i></i>' + TYPES[t].n + '</button>').join('') + '</span><button type="button" class="btn sm" data-swap="' + esc(l.key) + '"' + (has(l.type, l.to, l.from) ? ' disabled title="It is already written on both jobs"' : '') + '>Swap direction</button>') +
        (off || l.action === 'change' ? '<button type="button" class="btn sm" data-restore="' + esc(l.key) + '">Undo</button>' : '') + (off ? '' : '<button type="button" class="btn sm red" data-del="' + esc(l.key) + '">Remove</button>') + '</div></div>'; }).join('') : '<p class="muted">They are not linked.</p>');
    h += '<h3>Add a relation</h3><div class="adds">' + Object.keys(TYPES).map(t => { const d = !has(t, a, b) ? [a, b] : !has(t, b, a) ? [b, a] : null; return d ? '<button type="button" class="btn sm" data-new="' + t + '" data-from="' + d[0] + '" data-to="' + d[1] + '" title="' + esc(say({ type: t, from: d[0], to: d[1] })) + '">' + TYPES[t].n + '</button>' : ''; }).join('') + '</div>';
    h += '<h3>What they share</h3>' + (Object.keys(f).length ? '<ul class="ev">' + Object.keys(f).map(t => '<li>' + esc(shareText(t, f[t])) + '</li>').join('') + '</ul>' : '<p class="muted">Nothing in our data.</p>');
    h += '<p class="muted">' + (LINE.has(k) ? 'They have a line between them in the game\'s graph.' : 'They have no line between them in the game\'s graph.') + '</p>';
    el.innerHTML = h; el.hidden = false; el.scrollTop = top;
  }
  // An edited link; back to how it was in the content = "keep" (kept in the file, so an undo also reaches the other person)
  function edit(key, o) {
    const l = LINKS.find(x => x.key === key), base = BASE.find(x => x.key === key); if (!l && !o.type) return;
    const e = Object.assign({ action: 'change', type: l && l.type, from: l && l.from, to: l && l.to, note: (R.links[key] || {}).note || '' }, o, { at: now() });
    if (base && e.action === 'add') e.action = 'change';
    if (!base && e.action === 'change') e.action = 'add';
    if (!base && e.action === 'remove') e.action = 'keep';
    if (base && e.action === 'change' && e.type === base.type && e.from === base.from && e.to === base.to && !e.note) e.action = 'keep';
    R.links[key] = e;
    const k = pk(e.from, e.to); if (e.action !== 'keep' && stOf('pairs', k) !== 'change') put('pairs', k, { status: 'change' });
    save(); derive(); draw(true);
  }

  /* ---------- drawing ---------- */
  const view = () => { const v = location.hash.slice(1).split('-')[0]; return VIEWS.some(x => x[0] === v) ? v : 'professions'; };
  function draw(keep) {
    const pos = {}, v = view(), ae = document.activeElement, foc = keep && ae && ae.dataset && ae.dataset.p ? [ae.dataset.p, ae.selectionStart] : null,
      fb = keep && !foc && ae && ae.closest && ae.closest('.bar, #panel') && ae.tagName === 'BUTTON' ? Object.keys(ae.dataset).map(k => '[data-' + k + '=' + JSON.stringify(ae.dataset[k]) + ']').join('') : '';
    if (keep) $$('[data-keep]').forEach(x => { pos[x.dataset.keep] = [x.scrollTop, x.scrollLeft]; });
    $('#tabs').innerHTML = VIEWS.map((x, i) => (i === 1 ? '<span>Relations</span>' : '') + '<a href="#' + x[0] + '"' + (x[0] === v ? ' aria-current="page"' : '') + '>' + x[1] + '</a>').join('');
    $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === P.lang));
    $('#view').innerHTML = { professions: vProfessions, job: vJob, table: vTable, matrix: vMatrix }[v]();
    $$('[data-keep]').forEach(x => { const p = pos[x.dataset.keep]; if (p) { x.scrollTop = p[0]; x.scrollLeft = p[1]; } });
    if (foc) { const i = $('#view [data-p="' + foc[0] + '"]'); if (i) { i.focus(); if (foc[1] != null && i.setSelectionRange) i.setSelectionRange(foc[1], foc[1]); } }
    if (!keep && v === 'job') { const c = $('.jl [aria-current=true]'); if (c) c.scrollIntoView({ block: 'nearest' }); }
    progress(); panel(); saveP();
    if (fb) { const x = $(fb); if (x) x.focus({ preventScroll: true }); }
  }
  const flip = (list, v) => list.includes(v) ? list.filter(x => x !== v) : list.concat(v);

  document.addEventListener('click', e => {
    const q = s => e.target.closest(s); let b;
    if ((b = q('[data-st]'))) {
      const d = b.dataset; put(d.st, d.k, { status: d.s });
      $$('[data-st="' + d.st + '"]').filter(x => x.dataset.k === d.k).forEach(x => x.setAttribute('aria-pressed', x.dataset.s === d.s)); return;
    }
    if ((b = q('[data-lang]'))) { P.lang = b.dataset.lang; draw(true); return; }
    if ((b = q('[data-col]'))) { P.cols = flip(P.cols, b.dataset.col); draw(true); return; }
    if ((b = q('[data-cols]'))) { P.cols = b.dataset.cols === 'all' ? Object.keys(COLS) : []; draw(true); return; }
    if ((b = q('[data-f]'))) { P[b.dataset.f] = flip(P[b.dataset.f], b.dataset.v); LIMIT = 200; draw(true); return; }
    if ((b = q('[data-sort]'))) { P.sort = b.dataset.sort; LIMIT = 200; draw(true); return; }
    if (q('[data-fold]')) { P.fold = !P.fold; draw(true); return; }
    if (q('[data-clear]')) { FILT[view()].forEach(k => { P[k] = Array.isArray(P[k]) ? [] : false; }); LIMIT = 200; draw(true); return; }
    if ((b = q('[data-ltype]'))) { if (b.getAttribute('aria-pressed') !== 'true') edit(b.dataset.ltype, { type: b.dataset.t }); return; }
    if (q('[data-miss]')) { P.miss = !P.miss; draw(true); return; }
    if ((b = q('[data-vf]'))) { VF = b.dataset.vf ? { k: b.dataset.vf, v: b.dataset.v, label: b.textContent } : null; draw(); return; }
    if ((b = q('[data-type]'))) { P.types = flip(P.types, b.dataset.type); draw(true); return; }
    if ((b = q('[data-sh]'))) { P.shared = flip(P.shared, b.dataset.sh); LIMIT = 200; draw(true); return; }
    if (q('[data-more]')) { LIMIT += 200; draw(true); return; }
    if ((b = q('[data-job]'))) { P.job = b.dataset.job; OPEN = null; draw(true); return; }
    if ((b = q('[data-go]'))) { P.job = b.dataset.go; P.jq = ''; P.jsec = []; OPEN = null; if (view() === 'job') draw(); else location.hash = '#job'; return; }
    if ((b = q('[data-open]'))) { const k = b.dataset.open.split('|'), a = b.dataset.a; OPEN = { a, b: k[0] === a ? k[1] : k[0] }; $('#panel').scrollTop = 0; panel(); return; }
    if ((b = q('.mx u'))) { OPEN = { a: b.dataset.a, b: b.dataset.b }; $('#panel').scrollTop = 0; panel(); return; }
    if (q('[data-close]')) { OPEN = null; panel(); if (view() !== 'professions') draw(true); return; }
    if ((b = q('[data-del]'))) { edit(b.dataset.del, { action: 'remove' }); return; }
    if ((b = q('[data-restore]'))) { const l = BASE.find(x => x.key === b.dataset.restore); edit(l.key, { action: 'keep', type: l.type, from: l.from, to: l.to, note: '' }); return; }
    if ((b = q('[data-swap]'))) { const l = LINKS.find(x => x.key === b.dataset.swap); edit(l.key, { from: l.to, to: l.from }); return; }
    if ((b = q('[data-new]'))) { addLink(b.dataset.new, b.dataset.from, b.dataset.to); return; }
    if ((b = q('[data-add]'))) { pickPair(b.dataset.add); return; }
    if (q('#exp')) { exportFile(); return; }
    if (q('#imp')) { $('#file').click(); return; }
    if (q('[data-undo]')) { R = Object.assign(empty(), store.get(KEY + '.prev', empty())); save(); derive(); draw(true); toast('The import was undone.'); }
  });
  function addLink(t, from, to) {
    const key = t + ':' + from + '>' + to, base = BASE.find(l => l.key === key), cur = LINKS.find(l => l.key === key);
    if (base && cur.action === 'remove') edit(key, { action: 'keep', type: t, from, to, note: '' }); // adding back what you removed
    else if (cur) edit(key + '+', { action: 'add', type: t, from, to, note: '' }); // that name is taken by a link you changed into something else
    else edit(key, { action: 'add', type: t, from, to, note: '' });
  }
  document.addEventListener('input', e => {
    const d = e.target.dataset;
    if (d.cm) { put(d.cm, d.k, { comment: e.target.value }); $$('[data-cm="' + d.cm + '"]').forEach(x => { if (x !== e.target && x.dataset.k === d.k) x.value = e.target.value; }); }
    else if (d.p && e.target.type === 'search') { P[d.p] = e.target.value; LIMIT = 200; draw(true); }
  });
  document.addEventListener('change', e => {
    const d = e.target.dataset;
    if (d.note) { const b = BASE.find(l => l.key === d.note); edit(d.note, { note: b && e.target.value === tx(b.note) ? '' : e.target.value }); }
    else if (e.target.id === 'file' && e.target.files[0]) { const f = e.target.files[0]; f.text().then(importText); e.target.value = ''; }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && OPEN && !$('#dlg').open) { OPEN = null; draw(true); } });
  window.addEventListener('hashchange', () => { OPEN = null; draw(); });

  function pickPair(a) { // two toggles on = the pair
    let on = a ? [a] : [];
    const list = f => [...IDS].filter(id => on.includes(id) || hits(id, f)).sort((x, y) => name(x).localeCompare(name(y), P.lang)).map(id => tog('data-pj', id, on.includes(id), name(id), N.sectors[J[id].sec].c)).join('');
    ask('<h2>Add a relation</h2><p>Pick two jobs. You choose the type of relation in the next step.</p><input type="search" id="pf" placeholder="Find a job" aria-label="Find a job"><div class="pjs"></div>', [['go', 'Next', 1], ['', 'Cancel']], () => { OPEN = { a: on[0], b: on[1] }; panel(); });
    const d = $('#dlg'), show = () => { d.querySelector('.pjs').innerHTML = list($('#pf').value); d.querySelector('[data-ans=go]').disabled = on.length !== 2; };
    $('#pf').oninput = show;
    d.querySelector('.pjs').onclick = e => { const b = e.target.closest('[data-pj]'); if (!b) return; const id = b.dataset.pj; on = on.includes(id) ? on.filter(x => x !== id) : on.slice(-1).concat(id); show(); };
    show(); $('#pf').focus();
  }
  function ask(html, btns, fn) {
    const d = $('#dlg'); d.innerHTML = html + '<div class="r">' + btns.map(b => '<button type="button" class="btn' + (b[2] ? ' pri' : '') + '" data-ans="' + b[0] + '">' + b[1] + '</button>').join('') + '</div>';
    d.onclick = e => { const b = e.target.closest('[data-ans]'); if (!b) return; d.close(); if (b.dataset.ans) fn(b.dataset.ans); }; d.showModal();
  }

  /* ---------- export and import: one file for the whole page ---------- */
  function exportFile() {
    save();
    const jobs = {}, pairs = {}, links = {}, en = id => J[id].p.t.en;
    Object.keys(R.jobs).forEach(k => { jobs[k] = Object.assign({ name: en(k) }, R.jobs[k]); });
    Object.keys(R.pairs).forEach(k => { pairs[k] = Object.assign({ name: k.split('|').map(en).join(' + ') }, R.pairs[k]); });
    Object.keys(R.links).forEach(k => { const e = R.links[k], b = BASE.find(l => l.key === k); links[k] = Object.assign({ name: en(e.from) + ' > ' + en(e.to) }, e, b && e.action !== 'keep' ? { was: { type: b.type, from: b.from, to: b.to, note: b.note || null } } : {}); });
    const u = URL.createObjectURL(new Blob([JSON.stringify({ kind: KIND, version: 1, exported: now(), jobs, pairs, links }, null, 1)], { type: 'application/json' }));
    const a = document.createElement('a'), d = new Date(), z = n => String(n).padStart(2, '0'); a.href = u; a.download = 'truten-review-' + d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + '-' + z(d.getHours()) + z(d.getMinutes()) + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000);
    toast('Exported ' + Object.keys(jobs).length + ' jobs, ' + Object.keys(pairs).length + ' pairs and ' + Object.keys(links).filter(k => links[k].action !== 'keep').length + ' changed relations.');
  }
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  function clean(x) { // only what this page writes, and only ids that exist
    const o = empty(), at = v => typeof v === 'string' && !isNaN(Date.parse(v)) ? v : '1970-01-01T00:00:00.000Z'; let skipped = 0;
    const entry = e => e && typeof e === 'object' && has(STAT, e.status) ? { status: e.status, comment: String(e.comment || ''), at: at(e.at) } : null;
    [['jobs', k => has(J, k)], ['pairs', k => has(FACT, k)]].forEach(s => Object.keys(x[s[0]] || {}).forEach(k => { const e = entry(x[s[0]][k]); if (e && s[1](k)) o[s[0]][k] = e; else skipped++; }));
    Object.keys(x.links || {}).forEach(k => { const e = x.links[k]; if (e && ['add', 'remove', 'change', 'keep'].includes(e.action) && has(TYPES, e.type) && has(J, e.from) && has(J, e.to) && e.from !== e.to && /^[a-z0-9]+:[a-z0-9]+>[a-z0-9]+\+*$/.test(k)) o.links[k] = { action: e.action, type: e.type, from: e.from, to: e.to, note: String(e.note || ''), at: at(e.at) }; else skipped++; });
    return { o, skipped };
  }
  const size = r => Object.keys(r.jobs).length + Object.keys(r.pairs).length + Object.keys(r.links).length;
  const same = (a, b) => ['status', 'comment', 'action', 'type', 'from', 'to', 'note'].every(k => (a[k] || '') === (b[k] || ''));
  function importText(txt) {
    let x; try { x = JSON.parse(txt); } catch (e) { toast('That file is not JSON. Nothing was imported.'); return; }
    if (!x || x.kind !== KIND) { toast('That file was not exported from this page. Nothing was imported.'); return; }
    const c = clean(x), take = how => {
      store.set(KEY + '.prev', R); let diff = 0;
      if (how === 'replace') R = c.o;
      else ['jobs', 'pairs', 'links'].forEach(s => Object.keys(c.o[s]).forEach(k => { const m = R[s][k], y = c.o[s][k]; if (m && !same(m, y)) diff++; if (!m || y.at > m.at) R[s][k] = y; }));
      save(); derive(); draw(true);
      toast('Imported ' + size(c.o) + ' entries.' + (diff ? ' You both had ' + diff + ' of them, with different answers: the newest was kept.' : '') + (c.skipped ? ' ' + c.skipped + ' could not be read and were skipped.' : ''), true);
    };
    if (!size(R)) { take('replace'); return; }
    ask('<h2>Import this review</h2><p>You already have ' + size(R) + ' entries here. The file has ' + size(c.o) + '.</p><p>Combine keeps both. Where you both wrote about the same thing, the newest one stays. Replace throws away what is here.</p>', [['merge', 'Combine', 1], ['replace', 'Replace'], ['', 'Cancel']], take);
  }

  /* ---------- start ---------- */
  const read = p => fetch('/content/' + p).then(r => { if (!r.ok) throw new Error('content/' + p + ': ' + r.status); return p.endsWith('.json') ? r.json() : r.text(); });
  Promise.all([window.NH_CONTENT.build(read), read('admissions/programs.json'), read('admissions/yh.json')]).then(r => {
    N = r[0].NS; ST = r[0].stickers; R = Object.assign(empty(), store.get(KEY, empty()));
    P.cols = P.cols.filter(c => COLS[c]); build(r[1].p, r[2].p); draw();
  }).catch(e => { console.error(e); $('#view').innerHTML = '<p class="load">Could not load the content: ' + esc(e.message) + '</p>'; });
})();
