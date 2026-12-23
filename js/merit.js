// js/merit.js: the Meritvärde page (#merit): works out the merit rating from subject grades (Gy25). Subjects per programme:
// content/admissions/gy25.json. Rules: högskoleförordningen bilaga 3 and antagning.se. app.js calls window.meritView(ctx).
// Saved in S.gy {prog, inr, rows: [{s subject, p points, g grade}], ma, sp}; "Använd i Vägen dit" copies the result to S.mv.
(function () {
  let C = null, D = null, FAIL = false, LOADING = false, MSG = false;
  const V = { A: 20, B: 17.5, C: 15, D: 12.5, E: 10, F: 0 }, G = Object.keys(V), URL0 = 'https://www.antagning.se/sv/betyg-och-behorighet/amnesbetyg-pa-gymnasieniva-gy25/';
  const EN = 'Engelska', MA = 'Matematik', MF = 'Matematik – fortsättning', MD = 'Matematik – fördjupning', MB = 'Matematik – specialisering B', MC = 'Matematik – specialisering C';
  const LF = 'Moderna språk – fortsättning', LD = 'Moderna språk – fördjupning', L2 = 'Ett språk till: Moderna språk – grund', LANGS = ['Moderna språk – nybörjare', 'Moderna språk – grund', LF, LD];
  // Levels that can give merit points: subject, the points you have read when you reach it, and the text.
  const LEVELS = [[EN, 300, 'Engelska nivå 3'], [MA, 200, 'Matematik nivå 2'], [MF, 100, 'Matematik – fortsättning nivå 1'], [MF, 200, 'Matematik – fortsättning nivå 2'], [MD, 100, 'Matematik – fördjupning nivå 1'], [MB, 100, 'Matematik – specialisering B'], [MC, 100, 'Matematik – specialisering C'],
    [LF, 100, 'Moderna språk – fortsättning nivå 1'], [LF, 200, 'Moderna språk – fortsättning nivå 2'], [LD, 100, 'Moderna språk – fördjupning nivå 1'], [L2, 100, 'Ett språk till: grund nivå 1']];
  const STR = {
    t: ['Räkna ut ditt meritvärde', 'Work out your merit rating'], l: ['För dig med ämnesbetyg (Gy25), alltså dig som började gymnasiet hösten 2025 eller senare.', 'For subject grades (Gy25): you started upper secondary school in autumn 2025 or later.'],
    old: ['Har du kursbetyg (Gy11)? <a href="{0}" target="_blank" rel="noopener">Räkna hos antagning.se</a>.', 'Course grades (Gy11)? <a href="{0}" target="_blank" rel="noopener">Use the calculator at antagning.se</a> (in Swedish).'],
    prog: ['Program', 'Programme'], pick: ['Välj program', 'Pick your programme'], inr: ['Inriktning', 'Orientation'], pickI: ['Välj inriktning', 'Pick your orientation'], start: ['Välj program så fyller vi i ämnena som alla på programmet läser.', 'Pick a programme and we fill in the subjects everyone on it takes.'],
    part: ['Här finns bara ämnena som alla på programmet läser. Lägg till dina yrkesämnen själv: de står i din studieplan. Har du valt bort nivåer i svenska eller engelska, ändra poängen.', 'Only the subjects everyone on the programme takes are here. Add your vocational subjects yourself: they are in your study plan. If you opted out of levels in Swedish or English, change the points.'],
    pts: ['Poäng', 'Points'], grade: ['Betyg', 'Grade'], rm: ['Ta bort {0}', 'Remove {0}'], up: ['Ett steg upp: +{0}', 'One step up: +{0}'], clear: ['Nollställ betygen', 'Clear the grades'], fill: ['Fyll tomma med {0}', 'Fill empty with {0}'],
    add: ['Lägg till ämne', 'Add a subject'], addN: ['Programfördjupning och individuellt val', 'Specialisation and individual options'], addB: ['Lägg till', 'Add'], addPh: ['Skriv eller välj ämne', 'Type or pick a subject'],
    res: ['Ditt meritvärde', 'Your merit rating'], avg: ['Jämförelsetal', 'Grade average'], mp: ['Meritpoäng', 'Merit points'], none: ['Sätt betyg så räknar vi.', 'Set some grades and we do the maths.'],
    have: ['{0} av {1} poäng har betyg', '{0} of {1} points have a grade'], prel: ['Preliminärt: fler betyg kan ändra det.', 'Preliminary: more grades can change it.'], over: ['Du har fler poäng än programmet. Utökade nivåer räknas bara om de krävs eller ger meritpoäng, så ta bort andra extra ämnen.', 'You have more points than the programme. Extra levels only count if they are required or give merit points, so remove other extra subjects.'],
    use: ['Använd i Vägen dit', 'Use in The way there'], used: ['Klart: {0} används i Vägen dit.', 'Done: {0} is used in The way there.'], go: ['Se var du kommer in', 'See where you get in'],
    req: ['Vad kräver utbildningen du vill till?', 'What does the programme you want ask for?'], reqN: ['Nivåer som krävs ger inga meritpoäng.', 'Levels that are required give no merit points.'], ma: ['Matte', 'Maths'], sp: ['Språk', 'Languages'],
    m0: ['Bara det vanliga', 'Only the basics'], m1: ['Matematik nivå 2 (Matematik 2)', 'Matematik nivå 2 (Matematik 2)'], m2: ['Matematik – fortsättning nivå 1 (Matematik 3)', 'Matematik – fortsättning nivå 1 (Matematik 3)'], m3: ['Matematik – fortsättning nivå 2 (Matematik 4)', 'Matematik – fortsättning nivå 2 (Matematik 4)'], s0: ['Inget språk', 'No language'], s1: ['Moderna språk – fortsättning nivå 1 (språk 3)', 'Moderna språk – fortsättning nivå 1 (språk 3)'],
    lift: ['Nivåer som kan ge meritpoäng', 'Levels that can give merit points'], liftN: ['Lägg till en och sätt betyg, så ser du vad som händer. Högst 1,5 för matte, 1,5 för språk, 1,0 för engelska och 2,5 totalt.', 'Add one and set a grade to see what happens. At most 1.5 for maths, 1.5 for languages, 1.0 for English and 2.5 in total.'], got: ['Har', 'Have'], need: ['Sätt betyg', 'Set a grade'],
    how: ['Så räknar vi', 'How we work it out'], howT: ['Ett betyg gäller hela ämnet: klarar du en högre nivå ersätter det betyget nivåerna under. A är 20, B 17,5, C 15, D 12,5, E 10 och F 0. Varje betyg gånger ämnets poäng, delat med alla poäng. Gymnasiearbetet räknas inte. Fick du F på den senaste nivån? Sänk ämnets poäng till det du klarade, och lägg till ämnet en gång till med F.', 'One grade covers the whole subject: pass a higher level and that grade replaces the ones below. A is 20, B 17.5, C 15, D 12.5, E 10 and F 0. Each grade times the subject\'s points, divided by all points. The diploma project does not count. Got an F on the latest level? Lower the subject\'s points to what you passed, and add the subject once more with the F.'],
    est: ['Det här är en uppskattning, och meritvärdet kan skilja sig mellan utbildningar. Kolla mot <a href="{0}rakna-ut-ditt-meritvarde-i-gy25/" target="_blank" rel="noopener">antagning.se</a> innan du söker. Källor: högskoleförordningen, antagning.se och Skolverket ({1}).', 'This is an estimate, and the merit rating can differ between programmes. Check with <a href="{0}rakna-ut-ditt-meritvarde-i-gy25/" target="_blank" rel="noopener">antagning.se</a> before you apply. Sources: högskoleförordningen, antagning.se and Skolverket ({1}).'],
    loading: ['Hämtar ämnena...', 'Loading the subjects...'], nodata: ['Ämnena gick inte att hämta. Ladda om sidan.', 'The subjects could not be loaded. Reload the page.']
  };
  const L = () => C.LANG === 'en' ? 1 : 0, E = x => C.esc(x), s = (k, a) => { let x = STR[k][L()]; if (a != null) [].concat(a).forEach((v, i) => { x = x.split('{' + i + '}').join(v); }); return x; };
  const fmt = (v, d) => L() ? v.toFixed(d) : v.toFixed(d).replace('.', ','), round2 = v => Math.round((v + 1e-9) * 100) / 100;
  const st = () => C.S.gy || (C.S.gy = { prog: '', inr: '', rows: [], ma: 0, sp: 0 }), here = () => C && location.hash === '#merit';

  // The rules, on their own. rows [{s, p, g}], ma = maths required (0 basic, 1 nivå 2, 2 fortsättning nivå 1, 3 fortsättning nivå 2), sp = 1 when
  // Moderna språk fortsättning nivå 1 is required. Merit points need a pass; a required level, and those below it, give none.
  function calc(rows, ma, sp) {
    const on = rows.filter(r => r.g), pts = on.reduce((a, r) => a + r.p, 0), sum = on.reduce((a, r) => a + V[r.g] * r.p, 0);
    const has = n => on.filter(r => r.s === n && r.g !== 'F').reduce((a, r) => a + r.p, 0), f = has(MF), l = has(LF);
    const en = has(EN) >= 300 ? 1 : 0;
    const m = Math.min(1.5, (has(MA) >= 200 && ma < 1 ? .5 : 0) + (f >= 200 ? (ma < 2 ? 1 : ma < 3 ? .5 : 0) : f >= 100 && ma < 2 ? .5 : 0) + (has(MD) >= 100 ? 1 : 0) + (has(MB) >= 100 && ma < 3 ? .5 : 0) + (has(MC) >= 100 ? .5 : 0));
    const la = Math.min(1.5, (l >= 200 ? (sp ? 1 : 1.5) : l >= 100 && !sp ? .5 : 0) + (has(LD) >= 100 ? .5 : 0) + (has(L2) >= 100 && l >= 200 ? .5 : 0));
    const avg = pts ? round2(sum / pts) : 0, merit = Math.min(2.5, en + m + la);
    return { pts, avg, en, m, la, merit, total: round2(avg + merit) };
  }
  window.meritCalc = calc;

  function load() {
    if (D || LOADING) return; LOADING = true;
    fetch('content/admissions/gy25.json').then(r => { if (!r.ok) throw new Error('gy25.json ' + r.status); return r.json(); }).then(d => { D = d; }).catch(e => { FAIL = true; console.error(e); }).finally(() => { LOADING = false; if (here()) redraw(); });
  }
  const prog = () => D.programs.find(p => p.id === st().prog);
  function fillRows() { // the programme's subjects; the grades already set are kept
    const S = st(), p = prog(), i = p && p.inr && p.inr.find(x => x.n === S.inr), sum = {}, old = {};
    S.rows.forEach(r => { if (r.g) old[r.s] = r.g; });
    [p && p.s, i && i.s].filter(Boolean).forEach(o => Object.keys(o).forEach(k => { sum[k] = (sum[k] || 0) + o[k]; }));
    S.rows = Object.keys(sum).map(k => ({ s: k, p: sum[k], g: old[k] || '' }));
  }
  const opt = (v, cur, label) => '<option value="' + E(v) + '"' + (String(cur) === String(v) ? ' selected' : '') + '>' + label + '</option>';
  function rowHTML(r, i, c) {
    const P = []; for (let x = 50; x <= Math.max(500, r.p); x += 50) P.push(x);
    const name = LANGS.includes(r.s) ? '<select class="mrn" data-mlang="' + i + '" aria-label="' + s('sp') + '">' + LANGS.map(x => opt(x, r.s, x)).join('') + '</select>' : '<b class="mrn">' + E(r.s) + '</b>';
    const next = r.g && r.g !== 'A' && c.pts ? (V[G[G.indexOf(r.g) - 1]] - V[r.g]) * r.p / c.pts : 0;
    return '<li class="mrow">' + name + '<select data-mpts="' + i + '" aria-label="' + s('pts') + ': ' + E(r.s) + '">' + P.map(x => opt(x, r.p, x + ' p')).join('') + '</select><div class="mrg" role="group" aria-label="' + s('grade') + ': ' + E(r.s) + '">' +
      G.map(g => '<button type="button" data-mg="' + i + ':' + g + '" aria-pressed="' + (r.g === g) + '">' + g + '</button>').join('') + '</div><small class="mru">' + (next ? s('up', fmt(next, 2)) : '') + '</small><button type="button" class="mrx" data-mrm="' + i + '" aria-label="' + E(s('rm', r.s)) + '">×</button></li>';
  }
  function view() {
    let h = '<header class="ptitle"><h2 class="h2">' + s('t') + '</h2><p>' + s('l') + '</p></header><p class="note mold">' + s('old', 'https://www.antagning.se/sv/betyg-och-behorighet/gymnasieskolan/gymnasieexamen-2014-och-framat/rakna-ut-ditt-meritvarde/') + '</p>';
    if (!D) { if (!FAIL) load(); return h + '<p class="muted">' + s(FAIL ? 'nodata' : 'loading') + '</p>'; }
    const S = st(), p = prog(), c = calc(S.rows, S.ma, S.sp), all = S.rows.reduce((a, r) => a + r.p, 0), wait = p && p.inr && !S.inr;
    h += '<div class="mpick"><label><span class="lab">' + s('prog') + '</span><select data-mprog>' + opt('', S.prog, s('pick')) + D.programs.map(x => opt(x.id, S.prog, E(x.n))).join('') + '</select></label>' +
      (p && p.inr ? '<label><span class="lab">' + s('inr') + '</span><select data-minr>' + opt('', S.inr, s('pickI')) + p.inr.map(x => opt(x.n, S.inr, E(x.n))).join('') + '</select></label>' : '') + '</div>';
    if (!p) return h + '<p class="panel mstart">' + s('start') + '</p>';
    if (wait) return h;
    const names = [...new Set(D.add.concat(LEVELS.map(x => x[0])))].sort((a, b) => a.localeCompare(b, 'sv'));
    h += '<div class="mgrid"><section>' + (p.part ? '<p class="note">' + s('part') + '</p>' : '') + '<ul class="mlist">' + S.rows.map((r, i) => rowHTML(r, i, c)).join('') + '</ul>' +
      '<div class="cta">' + (S.rows.some(r => !r.g) ? ['C', 'B', 'A'].map(g => '<button type="button" class="btn sm" data-mfill="' + g + '">' + s('fill', g) + '</button>').join('') : '') + (S.rows.some(r => r.g) ? '<button type="button" class="btn sm" data-mclear>' + s('clear') + '</button>' : '') + '</div>' +
      '<form class="madd panel" data-madd><h3 class="h4">' + s('add') + '</h3><p class="note">' + s('addN') + (all < p.total ? ': ' + (p.total - all) + ' p' : '') + '</p><div><input name="s" list="mnames" aria-label="' + s('add') + '" placeholder="' + s('addPh') + '" autocomplete="off" required><datalist id="mnames">' + names.map(n => '<option value="' + E(n) + '">').join('') + '</datalist><select name="p" aria-label="' + s('pts') + '">' + [50, 100, 150, 200, 300, 400, 500].map(x => opt(x, 100, x + ' p')).join('') + '</select><button type="submit" class="btn">' + s('addB') + '</button></div></form></section>';
    const lift = LEVELS.map((x, i) => { const got = S.rows.filter(r => r.s === x[0]).reduce((a, r) => a + r.p, 0) >= x[1], ok = S.rows.some(r => r.s === x[0] && r.g && r.g !== 'F'); return '<li><span>' + x[2] + '</span>' + (got ? '<b class="' + (ok ? 'ok' : '') + '">' + s(ok ? 'got' : 'need') + '</b>' : '<button type="button" class="btn sm" data-mlift="' + i + '">' + s('addB') + '</button>') + '</li>'; }).join('');
    h += '<aside><div class="panel mres" aria-live="polite"><span class="lab">' + s('res') + '</span>' + (c.pts ? '<b class="mbig">' + fmt(c.total, 2) + '</b><dl><dt>' + s('avg') + '</dt><dd>' + fmt(c.avg, 2) + '</dd><dt>' + s('mp') + '</dt><dd>+' + fmt(c.merit, 1) + '</dd></dl>' : '<p>' + s('none') + '</p>') +
      '<div class="mbar"><i style="width:' + Math.min(100, c.pts / p.total * 100) + '%"></i></div><small>' + s('have', [c.pts, p.total]) + '. ' + (c.pts && c.pts < p.total ? s('prel') : '') + '</small>' + (all > p.total ? '<p class="note">' + s('over') + '</p>' : '') +
      (c.pts ? '<div class="cta"><button type="button" class="btn pri" data-muse>' + s('use') + '</button></div>' : '') + (MSG && c.pts ? '<p class="mdone">' + s('used', fmt(C.S.mv, 2)) + ' <a href="#vagen">' + s('go') + '</a></p>' : '') + '</div>' +
      '<div class="panel mreq"><h3 class="h4">' + s('req') + '</h3><p class="note">' + s('reqN') + '</p><label><span class="lab">' + s('ma') + '</span><select data-mreq="ma">' + [0, 1, 2, 3].map(k => opt(k, S.ma, s('m' + k))).join('') + '</select></label><label><span class="lab">' + s('sp') + '</span><select data-mreq="sp">' + [0, 1].map(k => opt(k, S.sp, s('s' + k))).join('') + '</select></label></div>' +
      '<div class="panel mlift"><h3 class="h4">' + s('lift') + '</h3><p class="note">' + s('liftN') + '</p><ul>' + lift + '</ul></div></aside></div>';
    return h + '<details class="mhow"><summary class="h4">' + s('how') + '</summary><p>' + s('howT') + '</p></details><p class="note">' + s('est', [URL0, D.fetched]) + '</p>';
  }
  function redraw() {
    const v = document.getElementById('view'), y = window.scrollY, a = document.activeElement, key = a && a.getAttributeNames && a.getAttributeNames().find(n => n.startsWith('data-m')), val = key && a.getAttribute(key);
    v.innerHTML = view(); window.scrollTo(0, y);
    if (key) { const e = [...v.querySelectorAll('[' + key + ']')].find(x => x.getAttribute(key) === val); if (e) e.focus({ preventScroll: true }); }
  }
  const done = () => { C.save(); redraw(); };
  window.meritView = ctx => { C = ctx; MSG = false; return view(); };
  document.addEventListener('change', e => {
    if (!here()) return; const x = e.target, d = x.dataset, S = st(); MSG = false;
    if ('mprog' in d) { S.prog = x.value; S.inr = ''; fillRows(); done(); }
    else if ('minr' in d) { S.inr = x.value; fillRows(); done(); }
    else if (d.mpts != null) { S.rows[+d.mpts].p = +x.value; done(); }
    else if (d.mlang != null) { S.rows[+d.mlang].s = x.value; done(); }
    else if (d.mreq) { S[d.mreq] = +x.value; done(); }
  });
  document.addEventListener('submit', e => {
    if (!here() || !e.target.matches('[data-madd]')) return; e.preventDefault(); const n = e.target.elements.s.value.trim().slice(0, 80), p = +e.target.elements.p.value; if (!n) return;
    const S = st(), r = S.rows.find(x => !x.g && x.s.toLowerCase() === n.toLowerCase()); MSG = false;
    if (r) r.p += p; else S.rows.push({ s: D.add.concat(LEVELS.map(x => x[0])).find(x => x.toLowerCase() === n.toLowerCase()) || n, p, g: '' }); // more points in a subject without a grade; with a grade it gets a row of its own (an F on the latest level)
    done(); const i = document.querySelector('[data-madd] input'); if (i) i.focus({ preventScroll: true });
  });
  document.addEventListener('click', e => {
    if (!here()) return; const b = e.target.closest('button'); if (!b) return; const d = b.dataset, S = st();
    if (d.mg) { const [i, g] = d.mg.split(':'), r = S.rows[+i]; r.g = r.g === g ? '' : g; }
    else if (d.mrm != null) S.rows.splice(+d.mrm, 1);
    else if (d.mfill) S.rows.forEach(r => { if (!r.g) r.g = d.mfill; });
    else if ('mclear' in d) S.rows.forEach(r => { r.g = ''; });
    else if (d.mlift != null) { const [n, p] = LEVELS[+d.mlift], r = S.rows.find(x => x.s === n); if (r) r.p = Math.max(r.p, p); else S.rows.push({ s: n, p, g: '' }); }
    else if ('muse' in d) { C.S.mv = Math.max(10, calc(S.rows, S.ma, S.sp).total); MSG = true; done(); return; }
    else return;
    MSG = false; done();
  });
})();
