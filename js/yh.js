// js/yh.js: the YH tab in Vägen dit, version 1 (js/way.js draws the box around it): yrkeshögskola programmes, what each one asks for, where, how long and when it starts.
// YH has no national cut-offs, so nothing is compared with grades here (that is Vägen dit, js/gap.js). Data:
// content/admissions/yh.json, made by tools/build_yh.py from Skolverket's Susa-navet; loaded the first time the page opens.
// js/way.js calls window.yhView(ctx) to draw it, and reads the programmes through window.yhApi.
(function () {
  let DATA = null, LOADING = false, FAIL = false, WAIT = [], C = null; // C: the context from app.js
  const F = { reg: null, sec: '', job: '', q: '', basic: false, sort: 'job', more: {} }; // filters; reg null = from the player's answers in Kompass; more = groups shown in full
  const CAP = 12, CAPS = 60; // programmes shown per group, and in the by-start list, before "show all"
  const STR = {
    t: ['YH', 'YH'],
    l: ['Yrkeshögskolan: utbildningar på ett till tre år som leder till ett bestämt yrke.', 'Yrkeshögskolan (higher vocational education): programmes of one to three years that lead to a specific job.'],
    f1: ['Inga antagningspoäng', 'No cut-off scores'], f1x: ['Du behöver vara behörig. Är ni fler än platserna väljer skolan själv: betyg, prov, tidigare utbildning eller jobb.', 'You need to be eligible. If there are more of you than places, the school chooses its own way: grades, a test, earlier studies or work.'],
    f2: ['Yrkesprogram räcker', 'A vocational diploma counts'], f2x: ['Med gymnasieexamen har du grundläggande behörighet, oavsett program. Många utbildningar vill dessutom ha vissa kurser.', 'Any upper secondary diploma gives you basic eligibility, whichever programme you took. Many programmes also want certain courses.'],
    f3: ['Praktik ingår oftast', 'Work placement usually included'], f3x: ['Den heter LIA, lärande i arbete, och är ofta vägen till första jobbet.', 'It is called LIA, learning at work, and is often the way to a first job.'],
    reg: ['Var', 'Where'], all: ['Hela Sverige', 'All of Sweden'], dist: ['Distans', 'Distance'], sec: ['Område', 'Area'], job: ['Yrke', 'Job'], anyJob: ['Alla yrken', 'All jobs'], q: ['Sök utbildning, skola eller ort', 'Search programme, school or town'],
    onlyB: ['Gymnasieexamen räcker', 'A diploma is enough'],
    sortJ: ['Per yrke', 'By job'], sortS: ['Närmast start', 'Starting soonest'],
    basic: ['Gymnasieexamen räcker', 'A diploma is enough'], courses: ['Vissa kurser krävs', 'Certain courses needed'], work: ['Erfarenhet krävs', 'Experience needed'], other: ['Andra krav', 'Other requirements'],
    count: ['{0} utbildningar', '{0} programmes'], empty: ['Ingen utbildning matchar filtren.', 'No programme matches the filters.'], more: ['Visa alla {0}', 'Show all {0}'],
    rest: ['Fler utbildningar: {0}', 'More programmes: {0}'], restX: ['Fler utbildningar', 'More programmes'],
    pts: ['{0} poäng', '{0} points'], yrs: ['ca {0} år', 'about {0} years'], yr1: ['ca 1 år', 'about 1 year'], full: ['heltid', 'full time'], part: ['{0} % fart', '{0}% pace'],
    start: ['Start', 'Starts'], starts: ['Alla starter', 'All starts'], last: ['Sista ansökningsdag', 'Last day to apply'], lastNo: ['Sista ansökningsdag: se skolans sida.', 'Last day to apply: see the school\'s page.'],
    needB: ['Grundläggande behörighet: gymnasieexamen eller motsvarande. Inget mer.', 'Basic eligibility: an upper secondary diploma or equivalent. Nothing more.'], needX: ['Grundläggande behörighet, och dessutom:', 'Basic eligibility, plus:'],
    needSv: ['', 'The requirements are quoted as written, in Swedish.'],
    fee: ['Kostar pengar: kolla avgiften hos skolan.', 'There is a fee: check it with the school.'],
    school: ['Till skolan', 'To the school'], off: ['Se på yrkeshogskolan.se', 'See it on yrkeshogskolan.se'],
    help: ['Har du inte alla kurser? Du kan läsa in dem på komvux, och skolan kan också bedöma det du kan på andra sätt (reell kompetens). Fråga skolan.', 'Missing a course? You can take it at komvux, and the school can also assess what you know in other ways (reell kompetens). Ask the school.'],
    src: ['Källa: Skolverkets Susa-navet, hämtat {0}. Bara hela program, inte korta kurser. Kolla alltid skolans sida innan du söker.', 'Source: Skolverket\'s Susa-navet, fetched {0}. Full programmes only, no short courses. Always check the school\'s page before you apply.'],
    loading: ['Hämtar utbildningar...', 'Loading programmes...'], nodata: ['Utbildningarna gick inte att hämta. Ladda om sidan.', 'The programmes could not be loaded. Reload the page.']
  };
  const MON = [['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'],
    ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']];
  const L = () => C.LANG === 'en' ? 1 : 0;
  const s = (k, a) => { let x = (STR[k] || [k, k])[L()]; if (a != null) [].concat(a).forEach((v, i) => { x = x.split('{' + i + '}').join(v); }); return x; };
  const E = x => C.esc(x);
  const month = ym => MON[L()][+ym.slice(5, 7) - 1] + ' ' + ym.slice(0, 4);
  const day = d => +d.slice(8, 10) + ' ' + month(d);
  const today = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); };
  const ahead = p => p.t.filter(x => x >= today().slice(0, 7)); // starts that are not over yet

  function load(then) {
    if (then && !DATA) WAIT.push(then);
    if (DATA || LOADING) return;
    LOADING = true;
    fetch('/content/admissions/yh.json').then(r => { if (!r.ok) throw new Error('yh.json ' + r.status); return r.json(); })
      .then(d => { DATA = d; }).catch(e => { FAIL = true; console.error(e); }).finally(() => { LOADING = false; const w = WAIT; WAIT = []; w.forEach(f => f()); if (here()) redraw(); });
  }
  function regions() {
    if (F.reg) return F.reg;
    const f = C.S.fut || {};
    return f.home && (f.move === 0 || f.move === 1) ? [f.home] : [];
  }
  function length(p) {
    if (p.c < 100) return ''; // the fire service and chimney sweeps count points another way
    const y = Math.round(p.c / 2 / p.v * 2) / 2; // 200 points = a year of full-time study
    return s('pts', p.c) + ', ' + (y === 1 ? s('yr1') : s('yrs', L() ? y : String(y).replace('.', ','))) + ', ';
  }
  function row(p) {
    const st = ahead(p), where = p.o.map(E).concat(p.r.includes('dist') ? [s('dist')] : []).join(', ');
    const last = (p.l || []).find(d => d >= today());
    let need = p.e === 'basic' ? '<p>' + s('needB') + '</p>' : '<p>' + s('needX') + '</p>';
    if (p.q || p.x) need += '<ul>' + (p.q || []).concat(p.x || []).map(x => '<li>' + E(x) + '</li>').join('') + '</ul>';
    if ((p.q || p.x) && L()) need += '<p class="note">' + s('needSv') + '</p>';
    return '<li><details class="yp"><summary><span class="ypn"><b>' + E(p.n) + '</b><small>' + E(p.s) + (where ? ' · ' + where : '') + '</small></span>' +
      '<span class="ypf">' + length(p) + (p.v === 100 ? s('full') : s('part', p.v)) + '<small>' + (st.length ? s('start') + ' ' + month(st[0]) : '') + '</small></span>' +
      '<span class="yst ' + p.e + '">' + s(p.e) + '</span></summary><div class="ypx">' + need +
      (st.length > 1 ? '<p><b>' + s('starts') + ':</b> ' + st.map(month).join(', ') + '</p>' : '') +
      '<p>' + (last ? '<b>' + s('last') + ':</b> ' + day(last) : s('lastNo')) + '</p>' + (p.f ? '<p>' + s('fee') + '</p>' : '') +
      '<div class="cta">' + (p.u ? '<a class="btn sm" href="' + E(p.u) + '" target="_blank" rel="noopener">' + s('school') + '</a>' : '') +
      (p.y ? '<a class="btn sm" href="https://www.yrkeshogskolan.se/program?s=' + E(p.y) + '" target="_blank" rel="noopener">' + s('off') + '</a>' : '') + '</div></div></details></li>';
  }
  function group(key, head, ps, cap) {
    const all = F.more[key] || ps.length <= cap + 3;
    return '<section class="gjob">' + (head ? '<h3 class="h4">' + head + ' <small class="muted">' + ps.length + '</small></h3>' : '') + '<ul class="glist">' + (all ? ps : ps.slice(0, cap)).map(row).join('') + '</ul>' +
      (all ? '' : '<button type="button" class="btn sm ymore" data-ymore="' + key + '">' + s('more', ps.length) + '</button>') + '</section>';
  }
  function list() {
    const regs = regions(), q = F.q.trim().toLowerCase(), A = C.ALL;
    const ps = DATA.p.filter(p => ahead(p).length && (!regs.length || p.r.some(r => regs.includes(r))) && (!F.basic || p.e === 'basic') && (!F.job || p.j.includes(F.job)) &&
      (!F.sec || p.a === F.sec || p.j.some(j => A[j] && A[j].sec === F.sec)) && (!q || (p.n + ' ' + p.s + ' ' + p.o.join(' ')).toLowerCase().includes(q)));
    const h = '<p class="gcount">' + s('count', ps.length) + '</p>';
    if (!ps.length) return h + '<p class="muted">' + s('empty') + '</p>';
    if (F.sort === 'start') return h + group('start', '', ps.slice().sort((a, b) => ahead(a)[0] < ahead(b)[0] ? -1 : ahead(a)[0] > ahead(b)[0] ? 1 : 0), CAPS);
    const job = {}, area = {};
    ps.forEach(p => {
      const js = p.j.filter(j => A[j] && (!F.job || j === F.job));
      js.forEach(j => { (job[j] = job[j] || []).push(p); });
      if (!js.length) (area[p.a] = area[p.a] || []).push(p);
    });
    const jobs = Object.keys(A).filter(j => job[j]).sort((a, b) => C.fit(b) - C.fit(a)); // best fit first
    return h + jobs.map(j => group('j-' + j, C.thumb(j, 'xs') + '<a href="#job-' + j + '">' + E(C.tx(A[j].t)) + '</a>', job[j], CAP)).join('') +
      Object.keys(C.N.sectors).concat('').filter(k => area[k]).map(k => group('a-' + k, k ? s('rest', E(C.tx(C.N.sectors[k].n))) : s('restX'), area[k], CAP)).join('');
  }
  function view() {
    let h = '<header class="ptitle"><h2 class="h2">' + s('t') + '</h2><p>' + s('l') + '</p></header>';
    h += '<div class="yfacts panel">' + ['f1', 'f2', 'f3'].map(k => '<div><b>' + s(k) + '</b><p>' + s(k + 'x') + '</p></div>').join('') + '</div>';
    if (!DATA) { if (!FAIL) load(); return h + '<p class="muted gload">' + s(FAIL ? 'nodata' : 'loading') + '</p>'; }
    const regs = regions(), chip = (on, attr, label) => '<button type="button" class="chip pk' + (on ? ' on' : '') + '" aria-pressed="' + !!on + '" ' + attr + '>' + label + '</button>';
    const opt = (v, cur, label) => '<option value="' + v + '"' + (cur === v ? ' selected' : '') + '>' + label + '</option>';
    h += '<div class="gfil"><div><span class="lab">' + s('reg') + '</span><div class="chips">' + chip(!regs.length, 'data-yreg=""', s('all')) + (C.N.regions || []).map(r => chip(regs.includes(r.id), 'data-yreg="' + r.id + '"', E(C.tx(r.n)))).join('') + chip(regs.includes('dist'), 'data-yreg="dist"', s('dist')) + '</div></div>';
    h += '<div>' + chip(F.basic, 'data-ybasic', s('onlyB')) + '</div>';
    const jobs = Object.keys(C.ALL).filter(j => DATA.p.some(p => p.j.includes(j)));
    h += '<div class="gsel"><label><span class="lab">' + s('sec') + '</span><select data-yf="sec">' + opt('', F.sec, '–') + Object.keys(C.N.sectors).map(k => opt(k, F.sec, E(C.tx(C.N.sectors[k].n)))).join('') + '</select></label>' +
      '<label><span class="lab">' + s('job') + '</span><select data-yf="job">' + opt('', F.job, s('anyJob')) + jobs.map(j => opt(j, F.job, E(C.tx(C.ALL[j].t)))).join('') + '</select></label>' +
      '<label class="gq"><span class="lab">' + s('q') + '</span><input type="search" data-yf="q" value="' + E(F.q) + '"></label>' +
      '<div class="seg"><button type="button" data-ysort="job" aria-pressed="' + (F.sort === 'job') + '">' + s('sortJ') + '</button><button type="button" data-ysort="start" aria-pressed="' + (F.sort === 'start') + '">' + s('sortS') + '</button></div></div></div>';
    return h + '<p class="ghelp">' + s('help') + '</p><div id="ylist">' + list() + '</div><p class="note">' + s('src', day(DATA.fetched)) + '</p>';
  }
  function redraw(onlyList) {
    const g = onlyList && DATA && document.getElementById('ylist');
    if (g) { g.innerHTML = list(); return; }
    const v = document.getElementById('yhbox'); if (!v || !C) return;
    const y = window.scrollY; v.innerHTML = view(); window.scrollTo(0, y);
  }
  const here = () => C && !!document.getElementById('yhbox');
  window.yhApi = { data: () => DATA, fail: () => FAIL, load, ahead, today, month, day, length: p => length(p).replace(/, $/, ''), ctx: c => { C = c; } };
  window.yhView = ctx => { C = ctx; return view(); };
  document.addEventListener('input', e => { if (here() && e.target.matches('input[data-yf=q]')) { F.q = e.target.value; redraw(true); } });
  document.addEventListener('change', e => { if (here() && e.target.matches('select[data-yf]')) { F[e.target.dataset.yf] = e.target.value; redraw(true); } });
  document.addEventListener('click', e => {
    if (!here()) return;
    const r = e.target.closest('[data-yreg]'), so = e.target.closest('[data-ysort]'), m = e.target.closest('[data-ymore]');
    if (r) { const id = r.dataset.yreg, cur = regions(); F.reg = !id ? [] : cur.includes(id) ? cur.filter(x => x !== id) : cur.concat(id); redraw(); }
    else if (e.target.closest('[data-ybasic]')) { F.basic = !F.basic; redraw(); }
    else if (so) { F.sort = so.dataset.ysort; redraw(); }
    else if (m) { F.more[m.dataset.ymore] = 1; redraw(true); }
  });
})();
