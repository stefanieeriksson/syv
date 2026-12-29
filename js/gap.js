// js/gap.js: Vägen dit: your meritvärde and högskoleprov result against real admission cut-offs (UHR, autumn terms,
// urval 2) for the programmes that lead to our professions. Data: content/admissions/programs.json, made by
// tools/build_admissions.py from UHR's statistics; loaded the first time the page opens.
// app.js calls window.gapView(ctx) to draw the page and window.bindGap() after it is on the page.
(function () {
  let DATA = null, MAP = null, LOADING = false, FAIL = '', WAIT = []; // WAIT: who else wants the data (js/way.js)
  const F = { reg: null, sec: '', job: '', q: '', sort: 'job', town: '', star: false }; // filters; reg null = from the player's answers in Kompass; star = only starred programmes
  // Starred programmes are saved in S.pinp ({programme code: 1})
  const pinned = p => !!(C.S.pinp && C.S.pinp[p.c]);
  const STR = {
    t: ['Vägen dit', 'The way there'],
    l: ['Dina betyg mot förra hösten. Var kommer du in, och vad saknas?', 'Your grades against last autumn. Where do you get in, and what is missing?'],
    mv: ['Ditt meritvärde', 'Your merit rating'], mvQ: ['Vet du inte ditt meritvärde?', 'Don\'t know your merit rating?'], mvC: ['Räkna ut det på meritvarde.nu', 'Work it out at meritvarde.nu'], mvNew: ['öppnas i ny flik', 'opens in a new tab'],
    mvN: ['Max 22,5: 20 från betygen plus upp till 2,5 meritpoäng.', 'Max 22.5: 20 from your grades plus up to 2.5 merit points.'],
    hp: ['Högskoleprovet', 'The SweSAT (högskoleprovet)'], hpN: ['0–2,0. Har du inte skrivit det? Lämna det på 0.', '0–2.0. Not taken it? Leave it at 0.'],
    reg: ['Var', 'Where'], all: ['Hela Sverige', 'All of Sweden'], dist: ['Distans', 'Distance'], sec: ['Område', 'Area'], job: ['Yrke', 'Job'], anyJob: ['Alla yrken', 'All jobs'], q: ['Sök program eller skola', 'Search programme or school'],
    sortJ: ['Per yrke', 'By job'], sortM: ['Närmast att komma in', 'Closest to getting in'], sortK: ['Karta', 'Map'],
    towns: ['Studieorter', 'Study towns'], pickT: ['Klicka på en ort på kartan eller i listan.', 'Click a town on the map or in the list.'], back: ['Alla orter', 'All towns'], prog: ['program', 'programmes'],
    safe: ['Säker', 'Safe'], edge: ['På gränsen', 'On the edge'], under: ['Under', 'Below'], allIn: ['Alla behöriga kom in', 'All eligible got in'], none: ['Inga siffror', 'No figures'],
    last: ['Förra hösten', 'Last autumn'], range3: ['3 år', '3 yrs'], trend: ['7 år', '7 yrs'],
    harder: ['svårare', 'harder'], easier: ['lättare', 'easier'], same: ['ungefär samma', 'about the same'],
    via: ['via', 'via'], miss: ['saknar {0}', 'missing {0}'],
    help: ['<b>Säker</b> = över det högsta antagningspoänget de senaste tre höstarna. <b>På gränsen</b> = inom spannet: det kan gå, och står många på exakt samma poäng lottas platserna. <b>Under</b> = då finns andra vägar: högskoleprovet, komvux för att höja betyg, basår, eller ett liknande program någon annanstans.',
      '<b>Safe</b> = above the highest cut-off of the last three autumns. <b>On the edge</b> = inside the range: it can work, and when many have exactly the same score the places are drawn by lot. <b>Under</b> = then there are other ways: the SweSAT, komvux to raise grades, a foundation year, or a similar programme somewhere else.'],
    src: ['Källa: UHR:s antagningsstatistik, urval 2, höstterminerna {0}. Siffrorna ändras varje år: kolla alltid antagning.se innan du söker.', 'Source: UHR admission statistics, urval 2, autumn terms {0}. The figures change every year: always check antagning.se before you apply.'],
    loading: ['Hämtar antagningssiffror...', 'Loading admission figures...'],
    nodata: ['Antagningssiffrorna är inte inlagda än. De kommer från UHR:s statistik och läggs in här när de är hämtade.', 'The admission figures are not in yet. They come from UHR\'s statistics and show up here once fetched.'],
    count: ['{0} program', '{0} programmes'], empty: ['Inget program matchar filtren.', 'No programme matches the filters.'], more: ['Visa {0} till', 'Show {0} more'],
    other: ['Övriga program', 'Other programmes'],
    star: ['Stjärnmärkta', 'Starred'], pin: ['Stjärnmärk programmet', 'Star this programme'], pinned: ['Stjärnmärkt', 'Starred'],
    basar: ['Basår: ett extra år som ger dig behörigheten', 'Foundation year: one extra year that makes you eligible'],
    jT: ['Komma in', 'Getting in'], jNone: ['Inga högskoleprogram i antagningsstatistiken leder direkt hit. Vägen in går på annat sätt: se vägarna nedan.', 'No university programme in the admission statistics leads straight here. The way in is different: see the routes below.'],
    jN: ['{0} program på {1} orter leder hit. Förra hösten (urval 2):', '{0} programmes in {1} towns lead here. Last autumn (urval 2):'],
    jRange: ['Meritvärde (BI): från {0} till {1}, mitten {2}', 'Merit rating (BI): from {0} to {1}, middle {2}'], jAll: ['På {0} av dem kom alla behöriga in.', 'At {0} of them, every eligible applicant got in.'], jAllAll: ['Alla behöriga kom in på alla program.', 'Every eligible applicant got in everywhere.'],
    jHp: ['Högskoleprovet: mitten {0}', 'The SweSAT: middle {0}'], jYou: ['Med {0} i meritvärde är du säker på {1}, på gränsen på {2} och under på {3} av dem.', 'With a merit rating of {0} you are safe at {1}, on the edge at {2} and below at {3} of them.'],
    jNear: ['{0} av dem ligger i {1}.', '{0} of them are in {1}.'], jSee: ['Se alla program i Vägen dit', 'See every programme in The way there'], jMe: ['Du', 'You']
  };
  let C = null; // the context from app.js
  const L = () => C.LANG === 'en' ? 1 : 0;
  const s = (k, a) => { let x = (STR[k] || [k, k])[L()]; if (a != null) [].concat(a).forEach((v, i) => { x = x.split('{' + i + '}').join(v); }); return x; };
  const num = v => typeof v === 'number' ? v : null;
  const fmt = (v, d) => v == null ? '–' : (C.LANG === 'sv' ? v.toFixed(d).replace('.', ',') : v.toFixed(d));
  const ALLIN = v => v === 'AA' || v === '*';

  function load(then) {
    if (then && !DATA) WAIT.push(then);
    if (DATA || LOADING) return;
    LOADING = true;
    const get = f => fetch('/content/admissions/' + f).then(r => { if (!r.ok) throw new Error(f + ' ' + r.status); return r.json(); });
    Promise.all([get('programs.json'), get('map.json')])
      .then(d => { DATA = d[0]; MAP = d[1]; }).catch(e => { FAIL = String(e); }).finally(() => { LOADING = false; const w = WAIT; WAIT = []; w.forEach(f => f()); if (here()) redraw(); const g = document.getElementById('gjsum'); if (g && DATA) g.innerHTML = jobBox(g.dataset.job); });
  }
  // One group's verdict (BI with the meritvärde, HP with the högskoleprov result) for one programme.
  function verdict(p, g, mine) {
    const terms = DATA.terms, last = p.k[DATA.latest] && p.k[DATA.latest][g];
    if (ALLIN(last)) return { st: 'allIn', g };
    const recent = terms.slice(-3).map(tm => p.k[tm] && num(p.k[tm][g])).filter(v => v != null);
    if (num(last) == null && !recent.length) return null;
    if (!mine) return { st: 'none', g, last: num(last), lo: Math.min(...recent), hi: Math.max(...recent) };
    const lo = Math.min(...recent), hi = Math.max(...recent);
    const st = mine > hi ? 'safe' : mine >= lo ? 'edge' : 'under';
    return { st, g, last: num(last), lo, hi, gap: st === 'under' ? lo - mine : 0 };
  }
  const RANK = { allIn: 0, safe: 1, edge: 2, under: 3, none: 4 };
  function best(p) {
    const a = verdict(p, 'BI', C.S.mv), b = verdict(p, 'HP', C.S.hp > 0 ? C.S.hp : null);
    const v = [a, b].filter(Boolean).sort((x, y) => RANK[x.st] - RANK[y.st] || (x.gap || 0) / (x.g === 'HP' ? 2 : 22.5) - (y.gap || 0) / (y.g === 'HP' ? 2 : 22.5));
    return { a, b, top: v[0] || null };
  }
  function trend(p) {
    const xs = DATA.terms.map(tm => p.k[tm] && num(p.k[tm].BI)).filter(v => v != null);
    if (xs.length < 3) return null;
    const d = xs[xs.length - 1] - xs[0];
    return Math.abs(d) < 0.5 ? 'same' : d > 0 ? 'harder' : 'easier';
  }
  function spark(p) { // the last autumns as a small line
    const ys = DATA.terms.map(tm => p.k[tm] && num(p.k[tm].BI));
    const pts = ys.map((v, i) => v == null ? null : [i, v]).filter(Boolean);
    if (pts.length < 2) return '';
    const lo = Math.min(...pts.map(q => q[1])) - .3, hi = Math.max(...pts.map(q => q[1])) + .3, W = 70, H = 22;
    const xy = q => (q[0] / (ys.length - 1) * W).toFixed(1) + ',' + (H - (q[1] - lo) / (hi - lo) * H).toFixed(1);
    const mv = C.S.mv && C.S.mv >= lo && C.S.mv <= hi ? '<line x1="0" x2="' + W + '" y1="' + (H - (C.S.mv - lo) / (hi - lo) * H).toFixed(1) + '" y2="' + (H - (C.S.mv - lo) / (hi - lo) * H).toFixed(1) + '" class="me"/>' : '';
    return '<svg class="gsp" viewBox="-2 -2 ' + (W + 4) + ' ' + (H + 4) + '" aria-hidden="true">' + mv + '<polyline points="' + pts.map(xy).join(' ') + '"/>' + '<circle r="2.4" cx="' + xy(pts[pts.length - 1]).split(',')[0] + '" cy="' + xy(pts[pts.length - 1]).split(',')[1] + '"/></svg>';
  }
  function regionOf(p) { return p.r || ''; }
  function defaultRegions() {
    const f = C.S.fut || {};
    if (f.home && f.move === 0) return [f.home];
    if (f.home && f.move === 1) return [f.home];
    return [];
  }
  function row(p) {
    const b = best(p), v = b.top, tr = trend(p);
    const pill = v ? '<span class="gst ' + v.st + '">' + s(v.st) + (v.st !== 'allIn' && v.st !== 'none' ? ' <small>' + s('via') + ' ' + (v.g === 'HP' ? 'HP' : 'BI') + '</small>' : '') + (v.st === 'under' ? ' <small>' + s('miss', fmt(v.gap, v.g === 'HP' ? 2 : 2)) + '</small>' : '') + '</span>' : '<span class="gst none">' + s('none') + '</span>';
    const fig = (g, d) => { const x = g === 'BI' ? b.a : b.b; if (!x) return ''; if (x.st === 'allIn') return '<span><b>' + g + '</b> ' + s('allIn') + '</span>'; return '<span><b>' + g + '</b> ' + fmt(x.last, d) + ' <small>(' + s('range3') + ' ' + fmt(x.lo, d) + '–' + fmt(x.hi, d) + ')</small></span>'; };
    return '<li class="gp' + (pinned(p) ? ' pinned' : '') + '"><button type="button" class="pinb gpin" data-gpin="' + E(p.c) + '" aria-pressed="' + pinned(p) + '" title="' + s(pinned(p) ? 'pinned' : 'pin') + '">' + (pinned(p) ? '★' : '☆') + '</button><div class="gpn"><b>' + C.esc(p.n) + '</b>' + (/basår/i.test(p.n) ? '<span class="gtag">' + s('basar') + '</span>' : '') + '<small>' + C.esc(p.s) + (p.o ? ' · ' + C.esc(p.o) : '') + '</small></div><div class="gpf">' + fig('BI', 2) + fig('HP', 2) + '</div><div class="gpt">' + spark(p) + (tr ? '<small>' + s('trend') + ': ' + s(tr) + '</small>' : '') + '</div>' + pill + '</li>';
  }
  // Map mode: every study town as a ring split by the same verdicts as the list (safe, on the edge, below ...),
  // sized by how many programmes match the filters there. Click a town to list its programmes beside the map.
  const ST = ['safe', 'allIn', 'edge', 'under', 'none'];
  const E = x => C.esc(x);
  function mapView(ps) {
    const by = {}; ps.forEach(p => { (by[p.o] = by[p.o] || []).push(p); });
    const st = p => { const v = best(p).top; return v ? v.st : 'none'; };
    const count = list => list.reduce((c, p) => { const x = st(p); c[x] = (c[x] || 0) + 1; return c; }, {});
    const towns = Object.keys(by).filter(o => MAP.town[o]).map(o => ({ o, n: by[o].length, c: count(by[o]) })).sort((a, b) => b.n - a.n);
    const mx = Math.max(1, ...towns.map(t => t.n)), R = n => 4.5 + 10 * Math.sqrt(n / mx);
    let svg = '<svg class="gmap" viewBox="-6 -6 ' + (MAP.w + 12) + ' ' + (MAP.h + 12) + '" role="img" aria-label="' + s('sortK') + '"><path class="land" d="' + MAP.d + '"/>';
    towns.forEach((t, i) => {
      const xy = MAP.town[t.o], r = R(t.n), L = 2 * Math.PI * r; let off = 0;
      const segs = ST.filter(k => t.c[k]).map(k => { const len = t.c[k] / t.n * L, c = '<circle r="' + r.toFixed(1) + '" class="sg ' + k + '" stroke-dasharray="' + len.toFixed(2) + ' ' + (L - len).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '"/>'; off += len; return c; }).join('');
      const lab = i < 9 || F.town === t.o ? '<text x="' + (r + 3).toFixed(1) + '" y="3.5">' + E(t.o) + '</text>' : '';
      svg += '<g class="gm' + (F.town === t.o ? ' on' : '') + '" data-gtown="' + E(t.o) + '" tabindex="0" role="button" transform="translate(' + xy[0] + ',' + xy[1] + ')"><circle class="hit" r="' + (r + 3).toFixed(1) + '"/><g transform="rotate(-90)">' + segs + '</g>' + lab + '<title>' + E(t.o) + ': ' + t.n + ' ' + s('prog') + '</title></g>';
    });
    svg += '</svg>';
    const leg = '<div class="gleg">' + ST.map(k => '<span><i class="' + k + '"></i>' + s(k) + '</span>').join('') + '</div>';
    let side;
    if (F.town && by[F.town]) {
      const rows = by[F.town].map(p => [p, best(p).top]).sort((a, b) => (a[1] ? RANK[a[1].st] : 9) - (b[1] ? RANK[b[1].st] : 9)).map(x => x[0]);
      side = '<div class="gside"><button type="button" class="btn sm" data-gtown="' + E(F.town) + '">' + s('back') + '</button><h3 class="h3">' + E(F.town === 'Distans' ? s('dist') : F.town) + ' <small class="muted">' + rows.length + ' ' + s('prog') + '</small></h3><ul class="glist">' + rows.slice(0, 120).map(row).join('') + '</ul></div>';
    } else {
      const all = towns.concat(by.Distans ? [{ o: 'Distans', n: by.Distans.length, c: count(by.Distans) }] : []).sort((a, b) => b.n - a.n);
      side = '<div class="gside"><h3 class="h4">' + s('towns') + '</h3><p class="note">' + s('pickT') + '</p><ul class="gtowns">' + all.map(t => '<li><button type="button" data-gtown="' + E(t.o) + '"><b>' + E(t.o === 'Distans' ? s('dist') : t.o) + '</b><span class="gbar">' + ST.filter(k => t.c[k]).map(k => '<i class="' + k + '" style="flex:' + t.c[k] + '"></i>').join('') + '</span><small>' + t.n + '</small></button></li>').join('') + '</ul></div>';
    }
    return '<div class="gmapw"><div class="gmapc">' + svg + leg + '</div>' + side + '</div>';
  }
  function list() {
    const regs = F.reg || defaultRegions(), q = F.q.trim().toLowerCase();
    let ps = DATA.p.filter(p => (!F.star || pinned(p)) && (!regs.length || regs.includes(regionOf(p))) && (!F.job || (p.j || []).includes(F.job)) &&
      (!F.sec || (p.j || []).some(j => C.ALL[j] && C.ALL[j].sec === F.sec)) && (!q || (p.n + ' ' + p.s + ' ' + (p.o || '')).toLowerCase().includes(q)));
    let h = '<p class="gcount">' + s('count', ps.length) + '</p>';
    if (!ps.length) return h + '<p class="muted">' + s('empty') + '</p>';
    if (F.sort === 'map') return h + mapView(ps);
    if (F.sort === 'close') {
      ps = ps.map(p => [p, best(p).top]).sort((a, b) => (a[1] ? RANK[a[1].st] : 9) - (b[1] ? RANK[b[1].st] : 9) || ((a[1] && a[1].gap) || 0) - ((b[1] && b[1].gap) || 0)).map(x => x[0]);
      return h + '<ul class="glist">' + ps.slice(0, 200).map(row).join('') + '</ul>';
    }
    const by = {}; ps.forEach(p => { const js = (p.j && p.j.length ? p.j : ['']); js.forEach(j => { if (F.job && j !== F.job) return; (by[j] = by[j] || []).push(p); }); });
    const order = Object.keys(C.ALL).filter(j => by[j]).sort((a, b) => C.fit(b) - C.fit(a)).concat(by[''] ? [''] : []); // best fit first
    return h + order.map(j => '<section class="gjob"><h3 class="h4">' + (j ? C.thumb(j, 'xs') + '<a href="#job-' + j + '">' + C.esc(C.tx(C.ALL[j].t)) + '</a>' : s('other')) + ' <small class="muted">' + by[j].length + '</small></h3><ul class="glist">' + by[j].slice(0, 60).map(row).join('') + '</ul></section>').join('');
  }
  // the way to the calculator, in the meritvärde box of every version of Vägen dit (also js/way.js)
  const mvLink = () => '<a class="btn yel mvlink" href="https://meritvarde.nu" target="_blank" rel="noopener"><span><small>' + s('mvQ') + '</small><b>' + s('mvC') + '</b></span>' + C.ic('next') + '<span class="sr"> (' + s('mvNew') + ')</span></a>';
  function view() {
    const S = C.S;
    if (S.mv == null) S.mv = 17.5;
    if (S.hp == null) S.hp = 0;
    let h = '<header class="ptitle"><h2 class="h2">' + s('t') + '</h2><p>' + s('l') + '</p>' + (C.dots || '') + '</header>';
    h += '<div class="gin panel"><div><label class="lab" for="gmv">' + s('mv') + '</label><div class="gbig"><output id="gmvv">' + fmt(S.mv, 1) + '</output></div><input type="range" id="gmv" min="10" max="22.5" step="0.1" value="' + S.mv + '"><p class="note">' + s('mvN') + '</p>' + mvLink() + '</div>' +
      '<div><label class="lab" for="ghp">' + s('hp') + '</label><div class="gbig"><output id="ghpv">' + fmt(S.hp, 2) + '</output></div><input type="range" id="ghp" min="0" max="2" step="0.05" value="' + S.hp + '"><p class="note">' + s('hpN') + '</p></div></div>';
    if (!DATA) { load(); return h + '<p class="muted gload">' + (FAIL ? s('nodata') : s('loading')) + '</p>'; }
    const regs = F.reg || defaultRegions();
    h += '<div class="gfil"><div><span class="lab">' + s('reg') + '</span><div class="chips"><button type="button" class="chip pk' + (!regs.length ? ' on' : '') + '" data-greg="">' + s('all') + '</button>' + (C.N.regions || []).map(r => '<button type="button" class="chip pk' + (regs.includes(r.id) ? ' on' : '') + '" data-greg="' + r.id + '">' + C.esc(C.tx(r.n)) + '</button>').join('') + '<button type="button" class="chip pk' + (regs.includes('dist') ? ' on' : '') + '" data-greg="dist">' + s('dist') + '</button></div></div>';
    const nStar = DATA.p.filter(pinned).length;
    h += '<div class="gstar"><button type="button" class="chip pk' + (F.star ? ' on' : '') + '" data-gstar>★ ' + s('star') + ' <small>' + nStar + '</small></button></div>';
    const jobsWith = Object.keys(C.ALL).filter(j => DATA.p.some(p => (p.j || []).includes(j)));
    h += '<div class="gsel"><label><span class="lab">' + s('sec') + '</span><select data-gf="sec"><option value="">–</option>' + Object.keys(C.N.sectors).map(k => '<option value="' + k + '"' + (F.sec === k ? ' selected' : '') + '>' + C.esc(C.tx(C.N.sectors[k].n)) + '</option>').join('') + '</select></label>' +
      '<label><span class="lab">' + s('job') + '</span><select data-gf="job"><option value="">' + s('anyJob') + '</option>' + jobsWith.map(j => '<option value="' + j + '"' + (F.job === j ? ' selected' : '') + '>' + C.esc(C.tx(C.ALL[j].t)) + '</option>').join('') + '</select></label>' +
      '<label class="gq"><span class="lab">' + s('q') + '</span><input type="search" data-gf="q" value="' + C.esc(F.q) + '"></label>' +
      '<div class="seg"><button type="button" data-gsort="job" aria-pressed="' + (F.sort === 'job') + '">' + s('sortJ') + '</button><button type="button" data-gsort="close" aria-pressed="' + (F.sort === 'close') + '">' + s('sortM') + '</button><button type="button" data-gsort="map" aria-pressed="' + (F.sort === 'map') + '">' + s('sortK') + '</button></div></div></div>';
    h += '<p class="ghelp">' + s('help') + '</p><div id="glist">' + list() + '</div>';
    h += '<p class="note">' + s('src', DATA.terms[0].slice(2) + '–' + DATA.latest.slice(2)) + '</p>';
    return h;
  }
  // The page is on screen: on its own (version 0) or in the University tab (version 1, js/way.js draws the box around it).
  const box = () => document.getElementById('gapbox') || (document.getElementById('gmv') || document.querySelector('.gload') ? document.getElementById('view') : null);
  const here = () => window.location.hash === '#vagen' && !!box() && !(window.LOOK && window.LOOK.wayv > '1') && !document.getElementById('yhbox');
  function redraw(keepList) {
    const v = box(); if (!v || !C) return;
    if (keepList && DATA) { const g = document.getElementById('glist'); if (g) { g.innerHTML = list(); return; } }
    const y = window.scrollY; v.innerHTML = view(); window.scrollTo(0, y);
  }
  // The "getting in" box on a job page: the real cut-offs for the programmes that lead to this job.
  function jobBox(id) {
    const ps = DATA.p.filter(p => (p.j || []).includes(id)), L = DATA.latest;
    let h = '<h2 class="h2">' + s('jT') + '</h2>';
    if (!ps.length) return h + '<p class="muted">' + s('jNone') + '</p>';
    const bi = ps.map(p => p.k[L] && p.k[L].BI).filter(v => typeof v === 'number').sort((a, b) => a - b);
    const hp = ps.map(p => p.k[L] && p.k[L].HP).filter(v => typeof v === 'number').sort((a, b) => a - b);
    const aa = ps.filter(p => p.k[L] && ALLIN(p.k[L].BI)).length, towns = new Set(ps.map(p => p.o)).size;
    const med = a => a[Math.floor(a.length / 2)];
    h += '<p>' + s('jN', [ps.length, towns]) + '</p>';
    if (bi.length) {
      const X = v => ((v - 10) / 12.5 * 100).toFixed(1) + '%';
      h += '<div class="gjsc" aria-hidden="true"><span class="band" style="left:' + X(bi[0]) + ';width:calc(' + X(bi[bi.length - 1]) + ' - ' + X(bi[0]) + ')"></span><i class="md" style="left:' + X(med(bi)) + '"></i>' + (C.S.mv ? '<b class="me" style="left:' + X(Math.min(22.5, Math.max(10, C.S.mv))) + '">' + s('jMe') + '</b>' : '') + '<small style="left:0">10</small><small style="left:100%">22,5</small></div>';
      h += '<ul class="gjl"><li>' + s('jRange', [fmt(bi[0], 2), fmt(bi[bi.length - 1], 2), fmt(med(bi), 2)]) + '</li>';
      if (hp.length) h += '<li>' + s('jHp', fmt(med(hp), 2)) + '</li>';
      if (aa) h += '<li>' + s('jAll', aa) + '</li>';
      h += '</ul>';
    } else h += '<p>' + s('jAllAll') + '</p>';
    if (C.S.mv) { const c = { safe: 0, edge: 0, under: 0 }; ps.forEach(p => { const v = best(p).top; if (!v) return; if (v.st === 'safe' || v.st === 'allIn') c.safe++; else if (v.st === 'edge') c.edge++; else if (v.st === 'under') c.under++; });
      h += '<p>' + s('jYou', [fmt(C.S.mv, 1), c.safe, c.edge, c.under]) + '</p>'; }
    const home = C.S.fut && C.S.fut.home, reg = home && (C.N.regions || []).find(r => r.id === home);
    if (reg) h += '<p class="muted">' + s('jNear', [ps.filter(p => p.r === home).length, C.esc(C.tx(reg.n))]) + '</p>';
    return h + '<a class="btn sm" href="#vagen" data-gapjob="' + id + '">' + s('jSee') + '</a>';
  }
  // the same figures for the job page's other versions (js/jobtop.js): null when no programme leads to the job
  function jobNums(id) {
    const ps = DATA.p.filter(p => (p.j || []).includes(id)), L = DATA.latest; if (!ps.length) return null;
    const of = g => ps.map(p => p.k[L] && p.k[L][g]).filter(v => typeof v === 'number').sort((a, b) => a - b), bi = of('BI'), hp = of('HP'), med = a => a.length ? a[Math.floor(a.length / 2)] : null;
    const c = { safe: 0, edge: 0, under: 0 }; ps.forEach(p => { const v = best(p).top; if (v) { const k = v.st === 'allIn' ? 'safe' : v.st; if (k in c) c[k]++; } });
    const home = C.S.fut && C.S.fut.home, reg = home && (C.N.regions || []).find(r => r.id === home);
    return { n: ps.length, towns: new Set(ps.map(p => p.o)).size, lo: bi[0] || null, mid: med(bi), hi: bi[bi.length - 1] || null, hp: med(hp), aa: ps.filter(p => p.k[L] && ALLIN(p.k[L].BI)).length, c, near: reg ? [ps.filter(p => p.r === home).length, C.tx(reg.n)] : null };
  }
  window.gapJob = (id, ctx) => { C = ctx; if (DATA) return '<section class="sec gjsum panel">' + jobBox(id) + '</section>'; load(); return '<section class="sec gjsum panel" id="gjsum" data-job="' + id + '"><p class="muted">' + s('loading') + '</p></section>'; };
  window.gapApi = { mvLink, data: () => DATA, fail: () => FAIL, load, best, spark, job: jobNums, ctx: c => { C = c; } };
  window.gapView = ctx => { C = ctx; return view(); };
  window.bindGap = () => {};
  document.addEventListener('input', e => {
    if (!C || !here()) return;
    if (e.target.id === 'gmv') { C.S.mv = +e.target.value; document.getElementById('gmvv').textContent = fmt(C.S.mv, 1); C.save(); redraw(true); }
    if (e.target.id === 'ghp') { C.S.hp = +e.target.value; document.getElementById('ghpv').textContent = fmt(C.S.hp, 2); C.save(); redraw(true); }
    if (e.target.matches('[data-gf=q]')) { F.q = e.target.value; redraw(true); }
  });
  document.addEventListener('keydown', e => {
    if (!C || !here() || (e.key !== 'Enter' && e.key !== ' ')) return;
    const tw = e.target.closest && e.target.closest('g[data-gtown]'); if (tw) { e.preventDefault(); F.town = F.town === tw.dataset.gtown ? '' : tw.dataset.gtown; redraw(true); }
  });
  document.addEventListener('change', e => {
    if (!C || !here() || !e.target.matches('select[data-gf]')) return;
    F[e.target.dataset.gf] = e.target.value; redraw(true);
  });
  // A job page's "see every programme" link opens The way there filtered to that job.
  document.addEventListener('click', e => { const j = e.target.closest('[data-gapjob]'); if (j) { F.job = j.dataset.gapjob; F.sec = ''; F.q = ''; F.reg = []; F.sort = 'close'; } }, true);
  document.addEventListener('click', e => {
    if (!C || !here()) return;
    const r = e.target.closest('[data-greg]');
    if (r) { const id = r.dataset.greg; const cur = (F.reg || defaultRegions()).slice(); F.reg = !id ? [] : cur.includes(id) ? cur.filter(x => x !== id) : cur.concat(id); redraw(); return; }
    const so = e.target.closest('[data-gsort]'); if (so) { F.sort = so.dataset.gsort; redraw(); return; }
    if (e.target.closest('[data-gstar]')) { F.star = !F.star; redraw(); return; }
    const pn = e.target.closest('[data-gpin]'); if (pn) { const S = C.S; S.pinp = S.pinp || {}; const c = pn.dataset.gpin; if (S.pinp[c]) delete S.pinp[c]; else S.pinp[c] = 1; C.save(); redraw(); return; }
    const tw = e.target.closest('[data-gtown]'); if (tw) { F.town = F.town === tw.dataset.gtown ? '' : tw.dataset.gtown; redraw(true); }
  });
})();
