// js/way.js: Vägen dit, versions 1 to 5 (nh.wayv). 1: two tabs, University (js/gap.js) and YH (js/yh.js) as they are.
// 2: both in one list per job, with the same filters. 3: 2 with what each programme asks for (behörighet) in every row;
// the university requirements are content/admissions/req.json, made by tools/build_req.py.
// 4: 3 with one sort for grades and one for the SweSAT, YH in its own section by what it asks for, and a filter on that. 5: 4 with that filter folded and a link to work out your merit rating.
// app.js calls window.wayView(ctx, version, dots) to draw the page. Version 0 is js/gap.js on its own.
(function () {
  let C = null, VER = '1', DOTS = '', TAB = 'uni', REQ = null, REQF = false, REQL = false;
  const F = { kind: '', reg: null, sec: '', job: '', q: '', star: false, basic: false, req: [], reqOpen: false, sort: 'job', more: {} }; // reg null = from the player's answers in Kompass
  const CAP = 6, CAPS = 15; // rows shown per job, and per step when sorted by chance, before "show all"
  const STR = {
    t: ['Vägen dit', 'The way there'], l: ['Högskola och yrkeshögskola på samma ställe: vad leder till jobbet, och vad krävs?', 'University and higher vocational education in one place: what leads to the job, and what does it take?'],
    tabU: ['Högskola och universitet', 'University'], tabY: ['Yrkeshögskola (YH)', 'Vocational (YH)'],
    kind: ['Utbildning', 'Education'], kAll: ['Alla', 'All'], uni: ['Högskola', 'University'], yh: ['YH', 'YH'],
    mv: ['Ditt meritvärde', 'Your merit rating'], hp: ['Högskoleprovet', 'The SweSAT (högskoleprovet)'], inN: ['Gäller högskolan. YH har inga antagningspoäng: där räknas behörigheten, och sen väljer skolan själv.', 'For university. YH has no cut-off scores: you need to be eligible, and then the school chooses its own way.'],
    reg: ['Var', 'Where'], all: ['Hela Sverige', 'All of Sweden'], dist: ['Distans', 'Distance'], sec: ['Område', 'Area'], job: ['Yrke', 'Job'], anyJob: ['Alla yrken', 'All jobs'], q: ['Sök utbildning, skola eller ort', 'Search programme, school or town'],
    star: ['Stjärnmärkta', 'Starred'], pin: ['Stjärnmärk', 'Star'], pinned: ['Stjärnmärkt', 'Starred'], onlyB: ['Gymnasieexamen räcker', 'A diploma is enough'],
    sortJ: ['Per yrke', 'By job'], sortC: ['Lättast att komma in', 'Easiest to get into'],
    count: ['{0} utbildningar: {1} på högskolan, {2} på YH', '{0} programmes: {1} at university, {2} YH'], empty: ['Ingen utbildning matchar filtren.', 'No programme matches the filters.'], more: ['Visa alla {0}', 'Show all {0}'], less: ['Visa färre', 'Show fewer'],
    rest: ['Fler utbildningar: {0}', 'More programmes: {0}'], restU: ['Fler program på högskolan', 'More university programmes'],
    safe: ['Säker', 'Safe'], edge: ['På gränsen', 'On the edge'], under: ['Under gränsen', 'Below the cut-off'], allIn: ['Alla behöriga kom in', 'All eligible got in'], none: ['Inga siffror', 'No figures'], miss: ['saknar {0}', 'missing {0}'],
    basic: ['Gymnasieexamen räcker', 'A diploma is enough'], courses: ['Vissa kurser krävs', 'Certain courses needed'], work: ['Erfarenhet krävs', 'Experience needed'], other: ['Andra krav', 'Other requirements'],
    s0: ['Här skulle du ha kommit in förra hösten', 'You would have got in here last autumn'], s1: ['YH där gymnasieexamen räcker', 'YH where a diploma is enough'], s2: ['På gränsen', 'On the edge'], s3: ['YH som kräver vissa kurser', 'YH that needs certain courses'], s4: ['Under förra höstens gräns', 'Below last autumn\'s cut-off'], s5: ['YH som kräver erfarenhet eller annat', 'YH that needs experience or something else'], s6: ['Högskola utan siffror', 'University without figures'],
    elig: ['om du är behörig', 'if you are eligible'],
    last: ['Förra hösten', 'Last autumn'], range: ['Lägst och högst de senaste tre höstarna', 'Lowest and highest over the last three autumns'], bi: ['Betyg (BI)', 'Grades (BI)'], hpS: ['Högskoleprovet (HP)', 'The SweSAT (HP)'],
    needs: ['Kräver', 'Needs'], needB: ['Grundläggande behörighet, inget mer', 'Basic eligibility, nothing more'], needPlus: ['Grundläggande behörighet, och dessutom:', 'Basic eligibility, plus:'], needNo: ['Kraven saknas i den nationella databasen. Kolla skolans sida.', 'The requirements are missing in the national database. Check the school\'s page.'], needSv: ['Kraven står som skolan har skrivit dem.', 'The requirements are quoted as written, in Swedish.'],
    school: ['Till skolan', 'To the school'], find: ['Sök på antagning.se', 'Search on antagning.se'], fee: ['Kostar pengar: kolla avgiften hos skolan.', 'There is a fee: check it with the school.'], lastD: ['Sista ansökningsdag', 'Last day to apply'], lastNo: ['Sista ansökningsdag: se skolans sida.', 'Last day to apply: see the school\'s page.'], starts: ['Starter', 'Starts'],
    help: ['<b>Säker</b> = över den högsta gränsen de senaste tre höstarna. <b>På gränsen</b> = mellan den lägsta och den högsta. Saknar du kurser? Dem kan du läsa in på komvux.', '<b>Safe</b> = above the highest cut-off of the last three autumns. <b>On the edge</b> = between the lowest and the highest. Missing courses? You can take them at komvux.'],
    src: ['Källor: UHR:s antagningsstatistik ({0}, urval 2) och Skolverkets Susa-navet ({1}). Siffror och krav ändras: kolla alltid antagning.se och skolans sida innan du söker.', 'Sources: UHR admission statistics ({0}, urval 2) and Skolverket\'s Susa-navet ({1}). Figures and requirements change: always check antagning.se and the school\'s page before you apply.'],
    // version 4
    sortB: ['Betyg', 'Grades'], sortH: ['Högskoleprovet', 'SweSAT'], sortM: ['Minst krav', 'Fewest requirements'],
    r0: ['Alla behöriga kom in förra hösten', 'All eligible got in last autumn'], r1: ['Här skulle du ha kommit in', 'You would have got in here'], r2: ['På gränsen', 'On the edge'], r3: ['Under gränsen', 'Below the cut-off'], r4: ['Inga siffror från förra hösten', 'No figures from last autumn'],
    n0: ['Gymnasieexamen räcker', 'A diploma is enough'], n1: ['Kurser i svenska, matte eller engelska', 'Swedish, maths or English courses'], n2: ['Ämneskurser, till exempel el, teknik eller IT', 'Subject courses, such as electricity, technology or IT'], n3: ['Arbetslivserfarenhet', 'Work experience'], n4: ['Annat: körkort, hälsokrav, prov', 'Other: driving licence, health checks, tests'],
    onlyU: ['Högskola där gymnasieexamen räcker', 'University where a diploma is enough'], left: ['{0} kvar', '{0} to go'], reqL: ['Vad krävs på YH?', 'What does YH ask for?'], reqN: ['{0} valda', '{0} picked'], toYh: ['Hoppa till YH ({0})', 'Jump to YH ({0})'],
    hpFirst: ['Dra i reglaget för högskoleprovet först, så sorteras programmen efter ditt resultat. Inte skrivit det? Sortera på betyg.', 'Set your SweSAT score with the slider first, and the programmes are sorted by it. Haven\'t taken it? Sort by grades.'],
    yhT: ['YH: här finns inga antagningspoäng', 'YH: no cut-off scores here'], yhP: ['Skolan väljer själv bland dem som är behöriga. Därför är YH sorterat efter vad som krävs, inte efter hur lätt det är att komma in.', 'The school chooses among those who are eligible. So YH is sorted by what it asks for, not by how easy it is to get in.'],
    help4: ['Siffran visar hur långt du är från förra höstens gräns.', 'The number shows how far you are from last autumn\'s cut-off.'],
    mvL: ['Räkna ut ditt meritvärde', 'Work out your merit rating'], mvN: ['för ämnesbetyg (Gy25)', 'for subject grades (Gy25)'], mvO: ['Har du kursbetyg (Gy11)? Räkna hos antagning.se', 'Course grades (Gy11)? Use antagning.se (in Swedish)'],
    helpY: ['<b>Kurser på YH:</b> oftast räcker det med godkänt (E). Började du gymnasiet 2025 eller senare heter kurserna nivåer: Svenska 2 är Svenska nivå 2, och Engelska 6 är Engelska nivå 2.', '<b>Courses for YH:</b> a pass (E) is usually enough. If you started gymnasiet in 2025 or later, courses are called levels: Svenska 2 is Svenska nivå 2, and Engelska 6 is Engelska nivå 2.'],
    loading: ['Hämtar utbildningar...', 'Loading programmes...'], nodata: ['Utbildningarna gick inte att hämta. Ladda om sidan.', 'The programmes could not be loaded. Reload the page.']
  };
  const L = () => C.LANG === 'en' ? 1 : 0, E = x => C.esc(x);
  const s = (k, a) => { let x = (STR[k] || [k, k])[L()]; if (a != null) [].concat(a).forEach((v, i) => { x = x.split('{' + i + '}').join(v); }); return x; };
  const fmt = (v, d) => v == null ? '–' : L() ? v.toFixed(d) : v.toFixed(d).replace('.', ',');
  const G = () => window.gapApi, Y = () => window.yhApi, ready = () => G().data() && Y().data() && (VER < '3' || REQ || REQF);
  const here = () => C && location.hash === '#vagen';

  function load() {
    G().load(ready2); Y().load(ready2);
    if (VER >= '3' && !REQ && !REQL && !REQF) { REQL = true;
      fetch('content/admissions/req.json').then(r => { if (!r.ok) throw new Error('req.json ' + r.status); return r.json(); }).then(d => { REQ = d; }).catch(e => { REQF = true; console.error(e); }).finally(() => { REQL = false; ready2(); }); }
  }
  function ready2() { if (here() && VER > '1' && (ready() || G().fail() || Y().fail())) redraw(); }

  // Version 4 sorts by job, by one of the two scores, or (YH only) by what it asks for; the older versions by job or chance.
  const sortNow = () => F.sort === 'job' ? 'job' : VER < '4' ? 'chance' : F.kind === 'yh' ? 'min' : F.sort === 'hp' ? 'hp' : 'bi';
  // What a YH programme asks for, 0-4 (the texts n0-n4): diploma, only Swedish/maths/English, subject courses, experience, other.
  const need4 = p => ({ basic: 0, work: 3, other: 4 }[p.e] ?? ((p.q || []).every(q => /^(svenska|matematik|engelska)/i.test(q)) ? 1 : 2));
  function items4() {
    const by = sortNow(), yhs = F.kind === 'uni' ? [] : Y().data().p.filter(p => Y().ahead(p).length);
    const U = F.kind === 'yh' ? [] : G().data().p.map(p => {
      const b = G().best(p), v = by === 'bi' ? b.a : by === 'hp' ? b.b : b.top, st = !v || (v.st !== 'allIn' && v.last == null) ? 'none' : v.st, scored = st === 'safe' || st === 'edge' || st === 'under';
      const d = scored ? (v.g === 'HP' ? C.S.hp : C.S.mv) - v.last : null; // from last autumn's cut-off, plus = above it
      return { k: 'uni', p, id: p.c, v, st, d, rk: { allIn: 0, safe: 1, edge: 2, under: 3, none: 4 }[st], gap: scored ? -d / (v.g === 'HP' ? 2 : 22.5) : 0, r: [p.r], o: p.o };
    });
    return U.concat(yhs.map(p => ({ k: 'yh', p, id: 'yh-' + p.i, st: p.e, rk: need4(p), gap: (p.q || []).length, r: p.r, o: p.o.join(' ') })).filter(x => !F.req.length || F.req.includes(x.rk)));
  }
  const dist = x => (sortNow() === 'job' ? (x.v.g === 'HP' ? 'HP ' : 'BI ') : '') + (x.d > -0.005 ? '+' + fmt(Math.abs(x.d), 2) : s('left', fmt(-x.d, 2)));
  // One shape for both kinds: k kind, p the programme, id for the star, rk 0-6 how easy it is to get in (the steps s0-s6), st the pill.
  function items() {
    const U = F.kind === 'yh' ? [] : G().data().p.map(p => { const v = G().best(p).top, st = v ? v.st : 'none'; return { k: 'uni', p, id: p.c, v, st, rk: { allIn: 0, safe: 0, edge: 2, under: 4, none: 6 }[st], gap: st === 'under' ? v.gap / (v.g === 'HP' ? 2 : 22.5) : st === 'allIn' ? -1 : 0, r: [p.r], o: p.o }; });
    const V = F.kind === 'uni' ? [] : Y().data().p.filter(p => Y().ahead(p).length).map(p => ({ k: 'yh', p, id: 'yh-' + p.i, st: p.e, rk: { basic: 1, courses: 3 }[p.e] || 5, gap: 0, r: p.r, o: p.o.join(' ') }));
    return U.concat(V);
  }
  const pinned = x => !!(C.S.pinp && C.S.pinp[x.id]);
  const regions = () => F.reg || (f => f.home && (f.move === 0 || f.move === 1) ? [f.home] : [])(C.S.fut || {});
  // What it asks for beyond basic eligibility: a list, [] when nothing more, null when unknown.
  function needs(x) {
    if (x.k === 'yh') return (x.p.q || []).concat(x.p.x || []);
    const q = REQ && REQ.p[x.p.c]; return q && q.q ? q.q : null;
  }
  const basicOnly = x => x.k === 'yh' ? x.st === 'basic' : (n => n && !n.length)(needs(x));
  function pick() {
    const regs = regions(), q = F.q.trim().toLowerCase(), A = C.ALL;
    return (VER >= '4' ? items4() : items()).filter(x => (!F.star || pinned(x)) && (!regs.length || x.r.some(r => regs.includes(r))) && (!F.basic || (VER >= '4' && x.k === 'yh') || basicOnly(x)) && (!F.job || x.p.j.includes(F.job)) &&
      (!F.sec || x.p.a === F.sec || x.p.j.some(j => A[j] && A[j].sec === F.sec)) && (!q || (x.p.n + ' ' + x.p.s + ' ' + x.o).toLowerCase().includes(q)));
  }
  const order = (a, b) => a.rk - b.rk || a.gap - b.gap || (a.p.n < b.p.n ? -1 : a.p.n > b.p.n ? 1 : 0);

  function row(x) {
    const p = x.p, on = pinned(x), uni = x.k === 'uni', n = VER >= '3' ? needs(x) : undefined;
    const where = uni ? (p.o === 'Distans' ? s('dist') : E(p.o)) : p.o.map(E).concat(p.r.includes('dist') ? [s('dist')] : []).join(', ');
    let facts = '', more = '', links = '';
    if (uni) {
      const b = G().best(p), f = (v, d) => v.st === 'allIn' ? s('allIn') : fmt(v.last, d);
      facts = b.a && b.a.st !== 'allIn' ? 'BI ' + f(b.a, 2) + (b.b && b.b.st !== 'allIn' ? '<small>HP ' + f(b.b, 2) + '</small>' : '') : '';
      const line = (v, k, d) => !v ? '' : '<li><b>' + s(k) + ':</b> ' + f(v, d) + (v.st === 'allIn' || v.lo === Infinity ? '' : ' <small>(' + fmt(v.lo, d) + '–' + fmt(v.hi, d) + ')</small>') + '</li>';
      more = '<p><b>' + s('last') + '</b> <small class="muted">' + s('range') + '</small></p><ul>' + line(b.a, 'bi', 2) + line(b.b, 'hpS', 2) + '</ul>' + G().spark(p);
      const u = REQ && REQ.p[p.c] && REQ.p[p.c].u; if (u) links += link(u, 'school');
      links += link('https://www.antagning.se', 'find');
    } else {
      const st = Y().ahead(p), last = (p.l || []).find(d => d >= Y().today());
      facts = Y().length(p) + '<small>' + Y().month(st[0]) + '</small>';
      more = (st.length > 1 ? '<p><b>' + s('starts') + ':</b> ' + st.map(Y().month).join(', ') + '</p>' : '') + '<p>' + (last ? '<b>' + s('lastD') + ':</b> ' + Y().day(last) : s('lastNo')) + '</p>' + (p.f ? '<p>' + s('fee') + '</p>' : '');
      if (p.u) links += link(p.u, 'school'); if (p.y) links += link('https://www.yrkeshogskolan.se/program?s=' + p.y, 'yh', 'yrkeshogskolan.se');
    }
    const full = VER >= '3' || !uni ? needBox(x) : '';
    const pill = '<span class="gst ' + (uni ? x.st : 'y-' + x.st) + '">' + s(x.st) + (VER >= '4' ? (x.d == null ? '' : ' <small>' + dist(x) + '</small>') : x.st === 'under' ? ' <small>' + s('miss', fmt(x.v.gap, 2)) + '</small>' : '') + '</span>';
    return '<li class="wyr' + (on ? ' pinned' : '') + '"><button type="button" class="pinb" data-wpin="' + E(x.id) + '" aria-pressed="' + on + '" title="' + s(on ? 'pinned' : 'pin') + '">' + (on ? '★' : '☆') + '</button><details><summary><span class="wytag ' + x.k + '">' + s(x.k) + '</span><span class="wyn"><b>' + E(p.n) + '</b><small>' + E(p.s) + (where ? ' · ' + where : '') + '</small>' +
      (n === undefined ? '' : '<span class="wyq">' + (n === null ? '<i>' + s('needNo') + '</i>' : n.length ? '<b>' + s('needs') + ':</b> ' + E(short(n)) : s('needB')) + '</span>') + '</span><span class="wyf">' + facts + '</span>' + pill + '</summary><div class="ypx">' + full + more + '<div class="cta">' + links + '</div></div></details></li>';
  }
  const short = n => { const t = n.join(', '); return t.length > 150 ? t.slice(0, 146).replace(/[ ,]+\S*$/, '') + ' ...' : t; };
  const link = (u, k, label) => '<a class="btn sm" href="' + E(u) + '" target="_blank" rel="noopener">' + (label || s(k)) + '</a>';
  function needBox(x) {
    const n = needs(x); if (n === null) return '<p>' + s('needNo') + '</p>';
    const w = x.k === 'uni' && REQ.p[x.p.c].x != null ? REQ.t[REQ.p[x.p.c].x] : '';
    if (w) return '<p><b>' + s('needs') + ':</b> ' + E(w) + '</p><p class="note">' + s('needSv') + '</p>';
    return n.length ? '<p>' + s('needPlus') + '</p><ul>' + n.map(q => '<li>' + E(q) + '</li>').join('') + '</ul><p class="note">' + s('needSv') + '</p>' : '<p>' + s('needB') + '.</p>';
  }
  function group(key, head, xs, cap) {
    const all = F.more[key] || xs.length <= cap + 2, u = xs.filter(x => x.k === 'uni').length, y = xs.length - u;
    return '<section class="gjob"><h3 class="h4">' + head + ' <small class="muted">' + [u && u + ' ' + s('uni').toLowerCase(), y && y + ' ' + s('yh')].filter(Boolean).join(' · ') + '</small></h3><ul class="glist">' + (all ? xs : xs.slice(0, cap)).map(row).join('') + '</ul>' +
      (xs.length <= cap + 2 ? '' : '<button type="button" class="btn sm ymore" data-wmore="' + key + '">' + (all ? s('less') : s('more', xs.length)) + '</button>') + '</section>';
  }
  // The first rows of a job show both kinds when it has both: they take turns, each kind easiest first.
  function weave(xs) {
    const u = xs.filter(x => x.k === 'uni').sort(order), y = xs.filter(x => x.k === 'yh').sort(order), out = [];
    while (u.length || y.length) { if (u.length) out.push(u.shift()); if (u.length && out.length < CAP * 2) out.push(u.shift()); if (y.length) out.push(y.shift()); }
    return out;
  }
  function list() {
    const xs = pick(), A = C.ALL, nu = xs.filter(x => x.k === 'uni').length;
    const h = '<p class="gcount">' + s('count', [xs.length, nu, xs.length - nu]) + '</p>';
    if (!xs.length) return h + '<p class="muted">' + s('empty') + '</p>';
    if (VER >= '4' && sortNow() !== 'job') return h + scored(xs);
    if (sortNow() === 'chance') return h + [0, 1, 2, 3, 4, 5, 6].map(k => { const g = xs.filter(x => x.rk === k).sort(order); return g.length ? group('s' + k, s('s' + k) + (k === 0 ? ' <small class="muted">(' + s('elig') + ')</small>' : ''), g, CAPS) : ''; }).join('');
    const job = {}, area = {}, rest = [];
    xs.forEach(x => { const js = x.p.j.filter(j => A[j] && (!F.job || j === F.job) && (!F.sec || F.job || A[j].sec === F.sec)); js.forEach(j => { (job[j] = job[j] || []).push(x); }); if (!js.length) { if (x.p.a) (area[x.p.a] = area[x.p.a] || []).push(x); else rest.push(x); } });
    return h + Object.keys(A).filter(j => job[j]).sort((a, b) => C.fit(b) - C.fit(a)).map(j => group('j-' + j, C.thumb(j, 'xs') + '<a href="#job-' + j + '">' + E(A[j].t) + '</a>', weave(job[j]), CAP)).join('') +
      Object.keys(C.N.sectors).filter(k => area[k]).map(k => group('a-' + k, s('rest', E(C.tx(C.N.sectors[k].n))), VER >= '4' ? weave(area[k]) : area[k].sort(order), CAP)).join('') + (rest.length ? group('rest', s('restU'), rest.sort(order), CAP) : '');
  }
  // Version 4 sorted by a score: the university steps, then YH on its own, by what it asks for. "Minst krav" is only the YH part.
  function scored(xs) {
    const by = sortNow(), uni = xs.filter(x => x.k === 'uni'), yh = xs.filter(x => x.k === 'yh');
    const steps = (ys, pre) => [0, 1, 2, 3, 4].map(k => { const g = ys.filter(x => x.rk === k).sort(order); return g.length ? group(by + pre + k, s(pre + k) + (pre === 'r' && k === 1 ? ' <small class="muted">(' + s('elig') + ')</small>' : ''), g, CAPS) : ''; }).join('');
    if (by === 'min') return steps(yh, 'n');
    return (uni.length && yh.length ? '<button type="button" class="btn sm wyjump" data-wjump>' + s('toYh', yh.length) + '</button>' : '') +
      (!uni.length ? '' : by === 'hp' && !(C.S.hp > 0) ? '<p class="panel wyhp">' + s('hpFirst') + '</p>' : steps(uni, 'r')) +
      (yh.length ? '<div class="wyyh" id="wyyh"><h3 class="h3">' + s('yhT') + '</h3><p>' + s('yhP') + '</p></div>' + steps(yh, 'n') : '');
  }
  const seg = (key, cur, opts) => '<div class="seg">' + opts.map(o => '<button type="button" data-' + key + '="' + o[0] + '" aria-pressed="' + (cur === o[0]) + '">' + s(o[1]) + '</button>').join('') + '</div>';
  function both() {
    const S = C.S; if (S.mv == null) S.mv = 17.5; if (S.hp == null) S.hp = 0;
    let h = '<header class="ptitle"><h2 class="h2">' + s('t') + '</h2><p>' + s('l') + '</p>' + DOTS + '</header>';
    if (!ready()) { const bad = G().fail() || Y().fail(); if (!bad) load(); return h + '<p class="muted gload">' + s(bad ? 'nodata' : 'loading') + '</p>'; }
    const regs = regions(), chip = (on, attr, label) => '<button type="button" class="chip pk' + (on ? ' on' : '') + '" aria-pressed="' + !!on + '" ' + attr + '>' + label + '</button>', opt = (v, cur, label) => '<option value="' + v + '"' + (cur === v ? ' selected' : '') + '>' + label + '</option>';
    h += '<div class="wytop"><span class="lab">' + s('kind') + '</span>' + seg('wkind', F.kind, [['', 'kAll'], ['uni', 'uni'], ['yh', 'yh']]) + '</div>';
    if (F.kind !== 'yh') h += '<div class="gin panel wyin"><div><label class="lab" for="wmv">' + s('mv') + ' <output id="wmvv">' + fmt(S.mv, 1) + '</output></label><input type="range" id="wmv" min="10" max="22.5" step="0.1" value="' + S.mv + '">' + (VER === '5' ? '<p class="wymv"><a href="#merit">' + s('mvL') + '</a> ' + s('mvN') + '<small><a href="https://www.antagning.se/sv/betyg-och-behorighet/gymnasieskolan/gymnasieexamen-2014-och-framat/rakna-ut-ditt-meritvarde/" target="_blank" rel="noopener">' + s('mvO') + '</a></small></p>' : '') + '</div><div><label class="lab" for="whp">' + s('hp') + ' <output id="whpv">' + fmt(S.hp, 2) + '</output></label><input type="range" id="whp" min="0" max="2" step="0.05" value="' + S.hp + '"></div><p class="note">' + s('inN') + '</p></div>';
    h += '<div class="gfil"><div><span class="lab">' + s('reg') + '</span><div class="chips">' + chip(!regs.length, 'data-wreg=""', s('all')) + (C.N.regions || []).map(r => chip(regs.includes(r.id), 'data-wreg="' + r.id + '"', E(C.tx(r.n)))).join('') + chip(regs.includes('dist'), 'data-wreg="dist"', s('dist')) + '</div></div>';
    h += '<div class="chips">' + chip(F.star, 'data-wstar', '★ ' + s('star')) + (VER === '3' ? chip(F.basic, 'data-wbasic', s('onlyB')) : VER >= '4' && F.kind !== 'yh' ? chip(F.basic, 'data-wbasic', s('onlyU')) : '') + '</div>';
    if (VER >= '4' && F.kind !== 'uni') {
      const chips = '<div class="chips">' + [0, 1, 2, 3, 4].map(k => chip(F.req.includes(k), 'data-wreq="' + k + '"', s('n' + k))).join('') + '</div>';
      h += VER === '4' ? '<div><span class="lab">' + s('reqL') + '</span>' + chips + '</div>' : '<details class="wyfold"' + (F.reqOpen ? ' open' : '') + '><summary><span class="lab">' + s('reqL') + '</span>' + (F.req.length ? '<small>' + s('reqN', F.req.length) + '</small>' : '') + '</summary>' + chips + '</details>';
    }
    const has = new Set(); G().data().p.concat(Y().data().p).forEach(p => p.j.forEach(j => has.add(j)));
    h += '<div class="gsel"><label><span class="lab">' + s('sec') + '</span><select data-wf="sec">' + opt('', F.sec, '–') + Object.keys(C.N.sectors).map(k => opt(k, F.sec, E(C.tx(C.N.sectors[k].n)))).join('') + '</select></label><label><span class="lab">' + s('job') + '</span><select data-wf="job">' + opt('', F.job, s('anyJob')) + Object.keys(C.ALL).filter(j => has.has(j)).map(j => opt(j, F.job, E(C.ALL[j].t))).join('') + '</select></label>' +
      '<label class="gq"><span class="lab">' + s('q') + '</span><input type="search" data-wf="q" value="' + E(F.q) + '"></label>' + seg('wsort', sortNow(), [['job', 'sortJ']].concat(VER < '4' ? [['chance', 'sortC']] : F.kind === 'yh' ? [['min', 'sortM']] : [['bi', 'sortB'], ['hp', 'sortH']])) + '</div></div>';
    return h + '<p class="ghelp">' + (VER < '4' ? s('help') : (F.kind === 'yh' ? '' : s('help') + ' ' + s('help4')) + (F.kind === '' ? '<br>' : '') + (F.kind === 'uni' ? '' : s('helpY'))) + '</p><div id="wlist">' + list() + '</div><p class="note">' + s('src', [G().data().latest, Y().data().fetched]) + '</p>';
  }
  function view() {
    if (VER > '1') return both();
    return '<div class="waytabs"><div class="xtabs" role="tablist">' + [['uni', 'tabU'], ['yh', 'tabY']].map(x => '<button type="button" role="tab" data-wtab="' + x[0] + '" aria-selected="' + (TAB === x[0]) + '">' + s(x[1]) + '</button>').join('') + '</div>' + DOTS + '</div><div id="' + (TAB === 'yh' ? 'yhbox' : 'gapbox') + '">' + (TAB === 'yh' ? window.yhView(C) : window.gapView(C)) + '</div>';
  }
  function redraw(onlyList) {
    const g = onlyList && ready() && document.getElementById('wlist'); if (g) { g.innerHTML = list(); return; }
    const v = document.getElementById('view'); if (!v || !C) return; const y = window.scrollY; v.innerHTML = view(); window.scrollTo(0, y);
  }
  window.wayView = (ctx, ver, dots) => { C = ctx; VER = ver; DOTS = dots; G().ctx(ctx); Y().ctx(ctx); return view(); };
  window.wayTab = t => { TAB = t; F.kind = t === 'yh' ? 'yh' : ''; }; // #yh: the YH tab, or only YH in the combined versions
  document.addEventListener('input', e => {
    if (!here() || VER < '2') return; const x = e.target, S = C.S;
    if (x.id === 'wmv') { S.mv = +x.value; document.getElementById('wmvv').textContent = fmt(S.mv, 1); C.save(); redraw(true); }
    if (x.id === 'whp') { S.hp = +x.value; document.getElementById('whpv').textContent = fmt(S.hp, 2); C.save(); redraw(true); }
    if (x.matches('input[data-wf=q]')) { F.q = x.value; redraw(true); }
  });
  document.addEventListener('change', e => { if (here() && e.target.matches('select[data-wf]')) { F[e.target.dataset.wf] = e.target.value; redraw(true); } });
  document.addEventListener('toggle', e => { if (e.target.matches && e.target.matches('.wyfold')) F.reqOpen = e.target.open; }, true);
  // A job page's "see every programme" opens the page on that job, in every version.
  document.addEventListener('click', e => { const j = e.target.closest('[data-gapjob]'); if (j) { TAB = 'uni'; Object.assign(F, { kind: '', job: j.dataset.gapjob, sec: '', q: '', reg: [], star: false, basic: false, req: [], sort: 'job' }); } }, true);
  document.addEventListener('click', e => {
    if (!here()) return; const at = k => { const x = e.target.closest('[data-' + k + ']'); return x ? x.getAttribute('data-' + k) : null; }; let v;
    if ((v = at('wtab')) != null) { TAB = v; redraw(); }
    else if ((v = at('wpin')) != null) { const S = C.S; S.pinp = S.pinp || {}; if (S.pinp[v]) delete S.pinp[v]; else S.pinp[v] = 1; C.save(); const b = e.target.closest('[data-wpin]'), on = !!S.pinp[v]; document.querySelectorAll('[data-wpin="' + v + '"]').forEach(q => { q.textContent = on ? '★' : '☆'; q.setAttribute('aria-pressed', on); q.closest('.wyr').classList.toggle('pinned', on); }); if (F.star) redraw(true); else b.focus(); }
    else if ((v = at('wkind')) != null) { F.kind = v; redraw(); }
    else if ((v = at('wsort')) != null) { F.sort = v; redraw(); }
    else if ((v = at('wreg')) != null) { const cur = regions(); F.reg = !v ? [] : cur.includes(v) ? cur.filter(x => x !== v) : cur.concat(v); redraw(); }
    else if (at('wstar') != null) { F.star = !F.star; redraw(); }
    else if (at('wbasic') != null) { F.basic = !F.basic; redraw(); }
    else if ((v = at('wreq')) != null) { F.req = F.req.includes(+v) ? F.req.filter(x => x !== +v) : F.req.concat(+v); redraw(); }
    else if (at('wjump') != null) document.getElementById('wyyh').scrollIntoView({ block: 'start' });
    else if ((v = at('wmore')) != null) { F.more[v] = !F.more[v]; redraw(true); }
  });
})();
