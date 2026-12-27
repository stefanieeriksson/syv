// js/merit.js: the Meritvärde page (#merit): works out the merit rating from subject grades (Gy25) or course grades (Gy11).
// Subjects and courses per programme: content/admissions/gy25.json and gy11.json. Rules: högskoleförordningen bilaga 3, UHR and antagning.se. app.js calls window.meritView(ctx).
// Saved in S.gy (Gy25) and S.gy11 {prog, inr, rows: [{s subject or course, p points, g grade}], ma, sp}, and S.gys: '25' or '11'; "Använd i Vägen dit" copies the result to S.mv.
(function () {
  let C = null, FAIL = false, LOADING = false, MSG = false; const DATA = {};
  const V = { A: 20, B: 17.5, C: 15, D: 12.5, E: 10, F: 0 }, G = Object.keys(V);
  const URL = { 25: 'https://www.antagning.se/sv/betyg-och-behorighet/amnesbetyg-pa-gymnasieniva-gy25/rakna-ut-ditt-meritvarde-i-gy25/', 11: 'https://www.antagning.se/sv/betyg-och-behorighet/gymnasieskolan/gymnasieexamen-2014-och-framat/rakna-ut-ditt-meritvarde/' };
  const EN = 'Engelska', MA = 'Matematik', MF = 'Matematik – fortsättning', MD = 'Matematik – fördjupning', MB = 'Matematik – specialisering B', MC = 'Matematik – specialisering C';
  const LF = 'Moderna språk – fortsättning', LD = 'Moderna språk – fördjupning', L2 = 'Ett språk till: Moderna språk – grund', L211 = 'Ett språk till: Moderna språk 2';
  const LANGS = { 11: [1, 2, 3, 4, 5, 6, 7].map(n => 'Moderna språk ' + n), 25: ['Moderna språk – nybörjare', 'Moderna språk – grund', LF, LD] };
  // Levels that can give merit points: subject, the points you have read when you reach it, and the text.
  const LEVELS = { 25: [[EN, 300, 'Engelska nivå 3'], [MA, 200, 'Matematik nivå 2'], [MF, 100, 'Matematik – fortsättning nivå 1'], [MF, 200, 'Matematik – fortsättning nivå 2'], [MD, 100, 'Matematik – fördjupning nivå 1'], [MB, 100, 'Matematik – specialisering B'], [MC, 100, 'Matematik – specialisering C'],
    [LF, 100, 'Moderna språk – fortsättning nivå 1'], [LF, 200, 'Moderna språk – fortsättning nivå 2'], [LD, 100, 'Moderna språk – fördjupning nivå 1'], [L2, 100, 'Ett språk till: grund nivå 1']],
    11: ['Engelska 7', 'Matematik 2', 'Matematik 3', 'Matematik 4', 'Matematik 5', 'Matematik – specialisering', 'Moderna språk 3', 'Moderna språk 4', 'Moderna språk 5', L211].map(n => [n, 100, n]) };
  const same = (a, b) => a === b || (/^Matematik [23]$/.test(b) && a.replace(/[abc]$/, '') === b); // Matematik 2a, 2b and 2c are all Matematik 2
  const STR = {
    t: ['Räkna ut ditt meritvärde', 'Work out your merit rating'], l: ['Betyg plus meritpoäng: siffran du söker till högskolan med.', 'Grades plus merit points: the number you apply to university with.'],
    when: ['När började du gymnasiet?', 'When did you start upper secondary school?'], y25: ['Hösten 2025 eller senare', 'Autumn 2025 or later'], y11: ['Hösten 2024 eller tidigare', 'Autumn 2024 or earlier'], n25: ['Du får ämnesbetyg (Gy25).', 'You get subject grades (Gy25).'], n11: ['Du har kursbetyg och gymnasieexamen (Gy11).', 'You have course grades and a gymnasieexamen (Gy11).'],
    old: ['Har du både kurser och ämnen i ditt betyg? <a href="{0}" target="_blank" rel="noopener">Räkna blandbetyg hos antagning.se</a>.', 'Both courses and subjects in your grades? <a href="{0}" target="_blank" rel="noopener">Use the calculator for mixed grades at antagning.se</a> (in Swedish).'],
    prog: ['Program', 'Programme'], pick: ['Välj program', 'Pick your programme'], inr: ['Inriktning', 'Orientation'], pickI: ['Välj inriktning', 'Pick your orientation'], start: ['Välj program så fyller vi i ämnena som alla på programmet läser.', 'Pick a programme and we fill in the subjects everyone on it takes.'],
    part: ['Här finns bara kurserna som alla läser. Lägg till resten från ditt betyg eller din studieplan.', 'Only the courses everyone takes are here. Add the rest from your grades or your study plan.'], voc11: ['Ta bort kurser du inte har läst. Började du 2022 eller tidigare gäller det ofta Engelska 6 och Svenska 2 och 3.', 'Remove courses you haven\'t taken. If you started in 2022 or earlier, that is often Engelska 6 and Svenska 2 and 3.'], voc: ['Har du valt bort svenska eller engelska? Ändra poängen eller ta bort raden.', 'Opted out of Swedish or English? Change the points or remove the row.'],
    pts: ['Poäng', 'Points'], grade: ['Betyg', 'Grade'], rm: ['Ta bort {0}', 'Remove {0}'], up: ['Ett steg upp: +{0}', 'One step up: +{0}'], clear: ['Nollställ betygen', 'Clear the grades'], fill: ['Fyll tomma med {0}', 'Fill empty with {0}'],
    add: ['Lägg till ämne', 'Add a subject'], add11: ['Lägg till kurs', 'Add a course'], addPh11: ['Skriv eller välj kurs', 'Type or pick a course'], addN: ['Programfördjupning och individuellt val', 'Specialisation and individual options'], addB: ['Lägg till', 'Add'], addPh: ['Skriv eller välj ämne', 'Type or pick a subject'],
    res: ['Ditt meritvärde', 'Your merit rating'], avg: ['Jämförelsetal', 'Grade average'], mp: ['Meritpoäng', 'Merit points'], none: ['Sätt betyg så räknar vi.', 'Set some grades and we do the maths.'],
    have: ['{0} av {1} poäng har betyg', '{0} of {1} points have a grade'], prel: ['Preliminärt: fler betyg kan ändra det.', 'Preliminary: more grades can change it.'],
    use: ['Använd i Vägen dit', 'Use in The way there'], used: ['Klart: {0} används i Vägen dit.', 'Done: {0} is used in The way there.'], go: ['Se var du kommer in', 'See where you get in'],
    req: ['Vad kräver utbildningen du vill till?', 'What does the programme you want ask for?'], reqN: ['Nivåer som krävs ger inga meritpoäng.', 'Levels that are required give no merit points.'], ma: ['Matte', 'Maths'], sp: ['Språk', 'Languages'],
    m1_11: ['Matematik 2', 'Matematik 2'], m2_11: ['Matematik 3', 'Matematik 3'], m3_11: ['Matematik 4', 'Matematik 4'], s1_11: ['Moderna språk 3', 'Moderna språk 3'], reqN11: ['Kurser som krävs, och kurserna under dem, ger inga meritpoäng.', 'Required courses, and the ones below them, give no merit points.'], lift11: ['Kurser som kan ge meritpoäng', 'Courses that can give merit points'],
    m0: ['Bara det vanliga', 'Only the basics'], m1: ['Matematik nivå 2 (Matematik 2)', 'Matematik nivå 2 (Matematik 2)'], m2: ['Matematik – fortsättning nivå 1 (Matematik 3)', 'Matematik – fortsättning nivå 1 (Matematik 3)'], m3: ['Matematik – fortsättning nivå 2 (Matematik 4)', 'Matematik – fortsättning nivå 2 (Matematik 4)'], s0: ['Inget språk', 'No language'], s1: ['Moderna språk – fortsättning nivå 1 (språk 3)', 'Moderna språk – fortsättning nivå 1 (språk 3)'],
    lift: ['Nivåer som kan ge meritpoäng', 'Levels that can give merit points'], liftN: ['Lägg till en och sätt betyg, så ser du vad som händer. Högst 1,5 för matte, 1,5 för språk, 1,0 för engelska och 2,5 totalt.', 'Add one and set a grade to see what happens. At most 1.5 for maths, 1.5 for languages, 1.0 for English and 2.5 in total.'], got: ['Har', 'Have'], need: ['Sätt betyg', 'Set a grade'],
    how: ['Så räknar vi', 'How we work it out'], howT: ['Ett betyg gäller hela ämnet: klarar du en högre nivå ersätter det betyget nivåerna under. A är 20, B 17,5, C 15, D 12,5, E 10 och F 0. Varje betyg gånger ämnets poäng, delat med alla poäng. Gymnasiearbetet räknas inte. Fick du F på den senaste nivån? Sänk ämnets poäng till det du klarade, och lägg till ämnet en gång till med F.', 'One grade covers the whole subject: pass a higher level and that grade replaces the ones below. A is 20, B 17.5, C 15, D 12.5, E 10 and F 0. Each grade times the subject\'s points, divided by all points. The diploma project does not count. Got an F on the latest level? Lower the subject\'s points to what you passed, and add the subject once more with the F.'],
    howT11: ['A är 20, B 17,5, C 15, D 12,5, E 10 och F 0. Varje betyg gånger kursens poäng, delat med alla poäng. Gymnasiearbetet räknas inte. Har du läst upp ett betyg i samma kurs? Ta bara med det högsta. Utökade kurser räknas bara om de krävs eller ger meritpoäng.', 'A is 20, B 17.5, C 15, D 12.5, E 10 and F 0. Each grade times the course\'s points, divided by all points. The diploma project does not count. Raised a grade in the same course? Only include the highest. Extra courses only count if they are required or give merit points.'],
    est: ['Det här är en uppskattning, och meritvärdet kan skilja sig mellan utbildningar. Kolla mot <a href="{0}" target="_blank" rel="noopener">antagning.se</a> innan du söker. Källor: högskoleförordningen, UHR, antagning.se och Skolverket ({1}).', 'This is an estimate, and the merit rating can differ between programmes. Check with <a href="{0}" target="_blank" rel="noopener">antagning.se</a> before you apply. Sources: högskoleförordningen, UHR, antagning.se and Skolverket ({1}).'],
    loading: ['Hämtar ämnena...', 'Loading the subjects...'], nodata: ['Ämnena gick inte att hämta. Ladda om sidan.', 'The subjects could not be loaded. Reload the page.']
  };
  const L = () => C.LANG === 'en' ? 1 : 0, E = x => C.esc(x), s = (k, a) => { let x = STR[k][L()]; if (a != null) [].concat(a).forEach((v, i) => { x = x.split('{' + i + '}').join(v); }); return x; };
  const fmt = (v, d) => L() ? v.toFixed(d) : v.toFixed(d).replace('.', ','), round2 = v => Math.round((v + 1e-9) * 100) / 100;
  const sys = () => C.S.gys === '11' ? '11' : '25', D = () => DATA[sys()], by = k => sys() === '11' && STR[k + '11'] ? k + '11' : sys() === '11' && STR[k + '_11'] ? k + '_11' : k;
  const st = () => { const k = sys() === '11' ? 'gy11' : 'gy'; return C.S[k] || (C.S[k] = { prog: '', inr: '', rows: [], ma: 0, sp: 0 }); }, here = () => C && location.hash === '#merit';

  // The rules, on their own. rows [{s, p, g}], ma = maths required (0 basic, 1 nivå 2, 2 fortsättning nivå 1, 3 fortsättning nivå 2), sp = 1 when
  // Moderna språk fortsättning nivå 1 is required. Merit points need a pass; a required level, and those below it, give none.
  function calc(rows, ma, sp, y) {
    if (y === '11') return calc11(rows, ma, sp);
    const on = rows.filter(r => r.g), pts = on.reduce((a, r) => a + r.p, 0), sum = on.reduce((a, r) => a + V[r.g] * r.p, 0);
    const has = n => on.filter(r => r.s === n && r.g !== 'F').reduce((a, r) => a + r.p, 0), f = has(MF), l = has(LF);
    const en = has(EN) >= 300 ? 1 : 0;
    const m = Math.min(1.5, (has(MA) >= 200 && ma < 1 ? .5 : 0) + (f >= 200 ? (ma < 2 ? 1 : ma < 3 ? .5 : 0) : f >= 100 && ma < 2 ? .5 : 0) + (has(MD) >= 100 ? 1 : 0) + (has(MB) >= 100 && ma < 3 ? .5 : 0) + (has(MC) >= 100 ? .5 : 0));
    const la = Math.min(1.5, (l >= 200 ? (sp ? 1 : 1.5) : l >= 100 && !sp ? .5 : 0) + (has(LD) >= 100 ? .5 : 0) + (has(L2) >= 100 && l >= 200 ? .5 : 0));
    return result(pts, sum, en, m, la);
  }
  // Gy11: one grade per course. ma 1-3 = Matematik 2, 3 or 4 is required (it and the ones below give none), sp 1 = Moderna språk 3 is.
  function calc11(rows, ma, sp) {
    const on = rows.filter(r => r.g), pts = on.reduce((a, r) => a + r.p, 0), sum = on.reduce((a, r) => a + V[r.g] * r.p, 0), has = n => on.some(r => r.g !== 'F' && same(r.s, n));
    const spec = on.filter(r => r.g !== 'F' && r.s === 'Matematik – specialisering').reduce((a, r) => a + r.p / 100, 0);
    const m = Math.min(1.5, (has('Matematik 2') && ma < 1 ? .5 : 0) + (has('Matematik 3') && ma < 2 ? .5 : 0) + (has('Matematik 4') && ma < 3 ? .5 : 0) + (has('Matematik 5') ? 1 : 0) + spec * .5);
    const l4 = has('Moderna språk 4'), l5 = has('Moderna språk 5'), la = Math.min(1.5, (has('Moderna språk 3') && !sp ? .5 : 0) + (l4 ? 1 : 0) + (l5 ? .5 : 0) + (l4 && !l5 && has(L211) ? .5 : 0));
    return result(pts, sum, has('Engelska 7') ? 1 : 0, m, la);
  }
  function result(pts, sum, en, m, la) {
    const avg = pts ? round2(sum / pts) : 0, merit = Math.min(2.5, en + m + la);
    return { pts, avg, en, m, la, merit, total: round2(avg + merit) };
  }
  window.meritCalc = calc;

  function load() {
    if (LOADING) return; LOADING = true;
    const get = y => fetch('content/admissions/gy' + y + '.json').then(r => { if (!r.ok) throw new Error('gy' + y + '.json ' + r.status); return r.json(); }).then(d => { DATA[y] = d; });
    Promise.all([get('25'), get('11')]).catch(e => { FAIL = true; console.error(e); }).finally(() => { LOADING = false; if (here()) redraw(); });
  }
  const prog = () => D().programs.find(p => p.id === st().prog);
  function fillRows() { // the programme's subjects; the grades already set are kept
    const S = st(), p = prog(), i = p && p.inr && p.inr.find(x => x.n === S.inr), sum = {}, old = {};
    S.rows.forEach(r => { if (r.g) old[r.s] = r.g; });
    [p && p.s, i && i.s].filter(Boolean).forEach(o => Object.keys(o).forEach(k => { sum[k] = (sum[k] || 0) + o[k]; }));
    S.rows = Object.keys(sum).map(k => ({ s: k, p: sum[k], g: old[k] || '' }));
  }
  const opt = (v, cur, label) => '<option value="' + E(v) + '"' + (String(cur) === String(v) ? ' selected' : '') + '>' + label + '</option>';
  function rowHTML(r, i, c) {
    const P = []; for (let x = 50; x <= Math.max(500, r.p); x += 50) P.push(x);
    const name = LANGS[sys()].includes(r.s) ? '<select class="mrn" data-mlang="' + i + '" aria-label="' + s('sp') + '">' + LANGS[sys()].map(x => opt(x, r.s, x)).join('') + '</select>' : '<b class="mrn">' + E(r.s) + '</b>';
    const next = r.g && r.g !== 'A' && c.pts ? (V[G[G.indexOf(r.g) - 1]] - V[r.g]) * r.p / c.pts : 0;
    return '<li class="mrow">' + name + '<select data-mpts="' + i + '" aria-label="' + s('pts') + ': ' + E(r.s) + '">' + P.map(x => opt(x, r.p, x + ' p')).join('') + '</select><div class="mrg" role="group" aria-label="' + s('grade') + ': ' + E(r.s) + '">' +
      G.map(g => '<button type="button" data-mg="' + i + ':' + g + '" aria-pressed="' + (r.g === g) + '">' + g + '</button>').join('') + '</div><small class="mru">' + (next ? s('up', fmt(next, 2)) : '') + '</small><button type="button" class="mrx" data-mrm="' + i + '" aria-label="' + E(s('rm', r.s)) + '">×</button></li>';
  }
  function view() {
    let h = '<header class="ptitle"><h2 class="h2">' + s('t') + '</h2><p>' + s('l') + '</p></header><div class="mwhen"><span class="lab">' + s('when') + '</span><div class="seg">' + ['25', '11'].map(y => '<button type="button" data-msys="' + y + '" aria-pressed="' + (sys() === y) + '">' + s('y' + y) + '</button>').join('') + '</div><p class="note">' + s('n' + sys()) + ' ' + s('old', URL[25]) + '</p></div>';
    if (!D()) { if (!FAIL) load(); return h + '<p class="muted">' + s(FAIL ? 'nodata' : 'loading') + '</p>'; }
    const S = st(), p = prog(), y = sys(), LV = LEVELS[y], c = calc(S.rows, S.ma, S.sp, y), all = S.rows.reduce((a, r) => a + r.p, 0), wait = p && p.inr && !S.inr;
    h += '<div class="mpick"><label><span class="lab">' + s('prog') + '</span><select data-mprog>' + opt('', S.prog, s('pick')) + D().programs.map(x => opt(x.id, S.prog, E(x.n))).join('') + '</select></label>' +
      (p && p.inr ? '<label><span class="lab">' + s('inr') + '</span><select data-minr>' + opt('', S.inr, s('pickI')) + p.inr.map(x => opt(x.n, S.inr, E(x.n))).join('') + '</select></label>' : '') + '</div>';
    if (!p) return h + '<p class="panel mstart">' + s('start') + '</p>';
    if (wait) return h;
    const names = [...new Set(D().add.concat(LV.map(x => x[0]).filter(n => !/^Matematik [23]$/.test(n))))].sort((a, b) => a.localeCompare(b, 'sv'));
    h += '<div class="mgrid"><section>' + (p.part || p.voc ? '<p class="note">' + [p.part && s('part'), p.voc && s(by('voc'))].filter(Boolean).join(' ') + '</p>' : '') + '<ul class="mlist">' + S.rows.map((r, i) => rowHTML(r, i, c)).join('') + '</ul>' +
      '<div class="cta">' + (S.rows.some(r => !r.g) ? ['C', 'B', 'A'].map(g => '<button type="button" class="btn sm" data-mfill="' + g + '">' + s('fill', g) + '</button>').join('') : '') + (S.rows.some(r => r.g) ? '<button type="button" class="btn sm" data-mclear>' + s('clear') + '</button>' : '') + '</div>' +
      '<form class="madd panel" data-madd><h3 class="h4">' + s(by('add')) + '</h3><p class="note">' + s('addN') + (all < p.total ? ': ' + (p.total - all) + ' p' : '') + '</p><div><input name="s" list="mnames" aria-label="' + s(by('add')) + '" placeholder="' + s(by('addPh')) + '" autocomplete="off" required><datalist id="mnames">' + names.map(n => '<option value="' + E(n) + '">').join('') + '</datalist><select name="p" aria-label="' + s('pts') + '">' + [50, 100, 150, 200, 300, 400, 500].map(x => opt(x, 100, x + ' p')).join('') + '</select><button type="submit" class="btn">' + s('addB') + '</button></div></form></section>';
    const lift = LV.map((x, i) => { const got = S.rows.filter(r => same(r.s, x[0])).reduce((a, r) => a + r.p, 0) >= x[1], ok = S.rows.some(r => same(r.s, x[0]) && r.g && r.g !== 'F'); return '<li><span>' + x[2] + '</span>' + (got ? '<b class="' + (ok ? 'ok' : '') + '">' + s(ok ? 'got' : 'need') + '</b>' : '<button type="button" class="btn sm" data-mlift="' + i + '">' + s('addB') + '</button>') + '</li>'; }).join('');
    h += '<aside><div class="panel mres" aria-live="polite"><span class="lab">' + s('res') + '</span>' + (c.pts ? '<b class="mbig">' + fmt(c.total, 2) + '</b><dl><dt>' + s('avg') + '</dt><dd>' + fmt(c.avg, 2) + '</dd><dt>' + s('mp') + '</dt><dd>+' + fmt(c.merit, 1) + '</dd></dl>' : '<p>' + s('none') + '</p>') +
      '<div class="mbar"><i style="width:' + Math.min(100, c.pts / p.total * 100) + '%"></i></div><small>' + s('have', [c.pts, p.total]) + '. ' + (c.pts && c.pts < p.total ? s('prel') : '') + '</small>' +
      (c.pts ? '<div class="cta"><button type="button" class="btn pri" data-muse>' + s('use') + '</button></div>' : '') + (MSG && c.pts ? '<p class="mdone">' + s('used', fmt(C.S.mv, 2)) + ' <a href="#vagen">' + s('go') + '</a></p>' : '') + '</div>' +
      '<div class="panel mreq"><h3 class="h4">' + s('req') + '</h3><p class="note">' + s(by('reqN')) + '</p><label><span class="lab">' + s('ma') + '</span><select data-mreq="ma">' + [0, 1, 2, 3].map(k => opt(k, S.ma, s(by('m' + k)))).join('') + '</select></label><label><span class="lab">' + s('sp') + '</span><select data-mreq="sp">' + [0, 1].map(k => opt(k, S.sp, s(by('s' + k)))).join('') + '</select></label></div>' +
      '<div class="panel mlift"><h3 class="h4">' + s(by('lift')) + '</h3><p class="note">' + s('liftN') + '</p><ul>' + lift + '</ul></div></aside></div>';
    return h + '<details class="mhow"><summary class="h4">' + s('how') + '</summary><p>' + s(by('howT')) + '</p></details><p class="note">' + s('est', [URL[y], D().fetched]) + '</p>';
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
    if (r) r.p += p; else S.rows.push({ s: D().add.concat(LEVELS[sys()].map(x => x[0])).find(x => x.toLowerCase() === n.toLowerCase()) || n, p, g: '' }); // more points in a subject without a grade; with a grade it gets a row of its own (an F on the latest level)
    done(); const i = document.querySelector('[data-madd] input'); if (i) i.focus({ preventScroll: true });
  });
  document.addEventListener('click', e => {
    if (!here()) return; const b = e.target.closest('button'); if (!b) return; const d = b.dataset, S = st();
    if (d.msys) C.S.gys = d.msys;
    else if (d.mg) { const [i, g] = d.mg.split(':'), r = S.rows[+i]; r.g = r.g === g ? '' : g; }
    else if (d.mrm != null) S.rows.splice(+d.mrm, 1);
    else if (d.mfill) S.rows.forEach(r => { if (!r.g) r.g = d.mfill; });
    else if ('mclear' in d) S.rows.forEach(r => { r.g = ''; });
    else if (d.mlift != null) { const [n, p] = LEVELS[sys()][+d.mlift], r = S.rows.find(x => x.s === n); if (r) r.p = Math.max(r.p, p); else S.rows.push({ s: n, p, g: '' }); }
    else if ('muse' in d) { C.S.mv = Math.max(10, calc(S.rows, S.ma, S.sp, sys()).total); MSG = true; done(); return; }
    else return;
    MSG = false; done();
  });
})();
