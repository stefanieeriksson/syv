// js/gap.js: Vägen dit: your meritvärde and högskoleprov result against real admission cut-offs (UHR, autumn terms,
// urval 2) for the programmes that lead to our professions. Data: content/admissions/programs.json, made by
// tools/build_admissions.py from UHR's statistics; loaded the first time the page opens.
// app.js calls window.gapView(ctx) to draw the page and window.bindGap() after it is on the page.
(function () {
  let DATA = null, LOADING = false, FAIL = '';
  const F = { reg: null, sec: '', job: '', q: '', sort: 'job' }; // filters; reg null = from the player's answers in Nu
  const STR = {
    t: ['Vägen dit', 'The way there'],
    l: ['Dina betyg mot förra hösten. Var kommer du in, och vad saknas?', 'Your grades against last autumn. Where do you get in, and what is missing?'],
    mv: ['Ditt meritvärde', 'Your merit rating'], mvN: ['Max 22,5: 20 från betygen plus upp till 2,5 meritpoäng.', 'Max 22.5: 20 from your grades plus up to 2.5 merit points.'],
    hp: ['Högskoleprovet', 'The SweSAT (högskoleprovet)'], hpN: ['0–2,0. Har du inte skrivit det? Lämna det på 0.', '0–2.0. Not taken it? Leave it at 0.'],
    reg: ['Var', 'Where'], all: ['Hela Sverige', 'All of Sweden'], dist: ['Distans', 'Distance'], sec: ['Område', 'Area'], job: ['Yrke', 'Job'], anyJob: ['Alla yrken', 'All jobs'], q: ['Sök program eller skola', 'Search programme or school'],
    sortJ: ['Per yrke', 'By job'], sortM: ['Närmast att komma in', 'Closest to getting in'],
    safe: ['Säker', 'Safe'], edge: ['På gränsen', 'On the edge'], under: ['Under', 'Below'], allIn: ['Alla behöriga kom in', 'All eligible got in'], none: ['Inga siffror', 'No figures'],
    last: ['Förra hösten', 'Last autumn'], range3: ['3 år', '3 yrs'], trend: ['7 år', '7 yrs'],
    harder: ['svårare', 'harder'], easier: ['lättare', 'easier'], same: ['ungefär samma', 'about the same'],
    via: ['via', 'via'], miss: ['saknar {0}', 'missing {0}'],
    help: ['<b>Säker</b> = över det högsta antagningspoänget de senaste tre höstarna. <b>På gränsen</b> = inom spannet: det kan gå, och står många på exakt samma poäng lottas platserna. <b>Under</b> = då finns andra vägar: högskoleprovet, komvux för att höja betyg, basår, eller ett liknande program någon annanstans.',
      '<b>Safe</b> = above the highest cut-off of the last three autumns. <b>On the edge</b> = inside the range: it can work, and when many have exactly the same score the places are drawn by lot. <b>Under</b> = then there are other ways: the SweSAT, komvux to raise grades, a foundation year, or a similar programme somewhere else.'],
    src: ['Källa: UHR:s antagningsstatistik, urval 2, höstterminerna {0}. Siffrorna ändras varje år: kolla alltid antagning.se innan du söker.', 'Source: UHR admission statistics, urval 2, autumn terms {0}. The figures change every year: always check antagning.se before you apply.'],
    loading: ['Hämtar antagningssiffror…', 'Loading admission figures…'],
    nodata: ['Antagningssiffrorna är inte inlagda än. De kommer från UHR:s statistik och läggs in här när de är hämtade.', 'The admission figures are not in yet. They come from UHR’s statistics and show up here once fetched.'],
    count: ['{0} program', '{0} programmes'], empty: ['Inget program matchar filtren.', 'No programme matches the filters.'], more: ['Visa {0} till', 'Show {0} more'],
    other: ['Övriga program', 'Other programmes']
  };
  let C = null; // the context from app.js
  const L = () => C.LANG === 'en' ? 1 : 0;
  const s = (k, a) => { let x = (STR[k] || [k, k])[L()]; if (a != null) [].concat(a).forEach((v, i) => { x = x.split('{' + i + '}').join(v); }); return x; };
  const num = v => typeof v === 'number' ? v : null;
  const fmt = (v, d) => v == null ? '–' : (C.LANG === 'sv' ? v.toFixed(d).replace('.', ',') : v.toFixed(d));
  const ALLIN = v => v === 'AA' || v === '*';

  function load() {
    if (DATA || LOADING) return;
    LOADING = true;
    fetch('content/admissions/programs.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(d => { DATA = d; }).catch(e => { FAIL = String(e); }).finally(() => { LOADING = false; if (window.location.hash === '#vagen') redraw(); });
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
  function spark(p) {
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
    return '<li class="gp"><div class="gpn"><b>' + C.esc(p.n) + '</b><small>' + C.esc(p.s) + (p.o ? ' · ' + C.esc(p.o) : '') + '</small></div><div class="gpf">' + fig('BI', 2) + fig('HP', 2) + '</div><div class="gpt">' + spark(p) + (tr ? '<small>' + s('trend') + ': ' + s(tr) + '</small>' : '') + '</div>' + pill + '</li>';
  }
  function list() {
    const regs = F.reg || defaultRegions(), q = F.q.trim().toLowerCase();
    let ps = DATA.p.filter(p => (!regs.length || regs.includes(regionOf(p))) && (!F.job || (p.j || []).includes(F.job)) &&
      (!F.sec || (p.j || []).some(j => C.ALL[j] && C.ALL[j].sec === F.sec)) && (!q || (p.n + ' ' + p.s + ' ' + (p.o || '')).toLowerCase().includes(q)));
    let h = '<p class="gcount">' + s('count', ps.length) + '</p>';
    if (!ps.length) return h + '<p class="muted">' + s('empty') + '</p>';
    if (F.sort === 'close') {
      ps = ps.map(p => [p, best(p).top]).sort((a, b) => (a[1] ? RANK[a[1].st] : 9) - (b[1] ? RANK[b[1].st] : 9) || ((a[1] && a[1].gap) || 0) - ((b[1] && b[1].gap) || 0)).map(x => x[0]);
      return h + '<ul class="glist">' + ps.slice(0, 200).map(row).join('') + '</ul>';
    }
    const by = {}; ps.forEach(p => { const js = (p.j && p.j.length ? p.j : ['']); js.forEach(j => { if (F.job && j !== F.job) return; (by[j] = by[j] || []).push(p); }); });
    const order = Object.keys(C.ALL).filter(j => by[j]).sort((a, b) => C.fit(b) - C.fit(a)).concat(by[''] ? [''] : []); // best fit first
    return h + order.map(j => '<section class="gjob"><h3 class="h4">' + (j ? C.thumb(j, 'xs') + '<a href="#job-' + j + '">' + C.esc(C.ALL[j].t) + '</a>' : s('other')) + ' <small class="muted">' + by[j].length + '</small></h3><ul class="glist">' + by[j].slice(0, 60).map(row).join('') + '</ul></section>').join('');
  }
  function view() {
    const S = C.S;
    if (S.mv == null) S.mv = 17.5;
    if (S.hp == null) S.hp = 0;
    let h = '<header class="ptitle"><h2 class="h2">' + s('t') + '</h2><p>' + s('l') + '</p></header>';
    h += '<div class="gin panel"><div><label class="lab" for="gmv">' + s('mv') + '</label><div class="gbig"><output id="gmvv">' + fmt(S.mv, 1) + '</output></div><input type="range" id="gmv" min="10" max="22.5" step="0.1" value="' + S.mv + '"><p class="note">' + s('mvN') + '</p></div>' +
      '<div><label class="lab" for="ghp">' + s('hp') + '</label><div class="gbig"><output id="ghpv">' + fmt(S.hp, 2) + '</output></div><input type="range" id="ghp" min="0" max="2" step="0.05" value="' + S.hp + '"><p class="note">' + s('hpN') + '</p></div></div>';
    if (!DATA) { load(); return h + '<p class="muted gload">' + (FAIL ? s('nodata') : s('loading')) + '</p>'; }
    const regs = F.reg || defaultRegions();
    h += '<div class="gfil"><div><span class="lab">' + s('reg') + '</span><div class="chips"><button type="button" class="chip pk' + (!regs.length ? ' on' : '') + '" data-greg="">' + s('all') + '</button>' + (C.N.regions || []).map(r => '<button type="button" class="chip pk' + (regs.includes(r.id) ? ' on' : '') + '" data-greg="' + r.id + '">' + C.esc(C.tx(r.n)) + '</button>').join('') + '<button type="button" class="chip pk' + (regs.includes('dist') ? ' on' : '') + '" data-greg="dist">' + s('dist') + '</button></div></div>';
    const jobsWith = Object.keys(C.ALL).filter(j => DATA.p.some(p => (p.j || []).includes(j)));
    h += '<div class="gsel"><label><span class="lab">' + s('sec') + '</span><select data-gf="sec"><option value="">–</option>' + Object.keys(C.N.sectors).map(k => '<option value="' + k + '"' + (F.sec === k ? ' selected' : '') + '>' + C.esc(C.tx(C.N.sectors[k].n)) + '</option>').join('') + '</select></label>' +
      '<label><span class="lab">' + s('job') + '</span><select data-gf="job"><option value="">' + s('anyJob') + '</option>' + jobsWith.map(j => '<option value="' + j + '"' + (F.job === j ? ' selected' : '') + '>' + C.esc(C.ALL[j].t) + '</option>').join('') + '</select></label>' +
      '<label class="gq"><span class="lab">' + s('q') + '</span><input type="search" data-gf="q" value="' + C.esc(F.q) + '"></label>' +
      '<div class="seg"><button type="button" data-gsort="job" aria-pressed="' + (F.sort === 'job') + '">' + s('sortJ') + '</button><button type="button" data-gsort="close" aria-pressed="' + (F.sort === 'close') + '">' + s('sortM') + '</button></div></div></div>';
    h += '<p class="ghelp">' + s('help') + '</p><div id="glist">' + list() + '</div>';
    h += '<p class="note">' + s('src', DATA.terms[0].slice(2) + '–' + DATA.latest.slice(2)) + '</p>';
    return h;
  }
  function redraw(keepList) {
    const v = document.getElementById('view'); if (!v || !C) return;
    if (keepList && DATA) { const g = document.getElementById('glist'); if (g) { g.innerHTML = list(); return; } }
    const y = window.scrollY; v.innerHTML = view(); window.scrollTo(0, y);
  }
  window.gapView = ctx => { C = ctx; return view(); };
  window.bindGap = () => {};
  document.addEventListener('input', e => {
    if (!C || location.hash !== '#vagen') return;
    if (e.target.id === 'gmv') { C.S.mv = +e.target.value; document.getElementById('gmvv').textContent = fmt(C.S.mv, 1); C.save(); redraw(true); }
    if (e.target.id === 'ghp') { C.S.hp = +e.target.value; document.getElementById('ghpv').textContent = fmt(C.S.hp, 2); C.save(); redraw(true); }
    if (e.target.matches('[data-gf=q]')) { F.q = e.target.value; redraw(true); }
  });
  document.addEventListener('change', e => {
    if (!C || location.hash !== '#vagen' || !e.target.matches('select[data-gf]')) return;
    F[e.target.dataset.gf] = e.target.value; redraw(true);
  });
  document.addEventListener('click', e => {
    if (!C || location.hash !== '#vagen') return;
    const r = e.target.closest('[data-greg]');
    if (r) { const id = r.dataset.greg; const cur = (F.reg || defaultRegions()).slice(); F.reg = !id ? [] : cur.includes(id) ? cur.filter(x => x !== id) : cur.concat(id); redraw(); return; }
    const so = e.target.closest('[data-gsort]'); if (so) { F.sort = so.dataset.gsort; redraw(); }
  });
})();
