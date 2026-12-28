// js/families.js: window.famVer: the versions of Yrkesfamiljer we are trying out for phones, each on its own address: /familjer/v2 to /familjer/v5.
/* v2 areas that unfold, v3 every job as a sticker wall, v4 one job at a time with its closest jobs around it,
   v5 one area at a time as a small graph. /familjer (and v1) is the graph in app.js. app.js calls view(version, ctx) for the
   HTML and bind(version, ctx, redraw) after it is on the page. Links to a job (#job-<id>) open app.js's pop-up.
   Styles: css/families.css. */
(function () {
  const STR = {
    l2: ['Välj ett område så ser du jobben i det.', 'Pick an area to see its jobs.'],
    l3: ['Alla jobb på en gång. Tryck på ett för att öppna det.', 'Every job at once. Tap one to open it.'],
    l4: ['Tryck på ett jobb runt om, så hamnar det i mitten.', 'Tap a job around the edge and it moves to the middle.'],
    l5: ['Välj ett område så ser du hur jobben hänger ihop.', 'Pick an area to see how its jobs hang together.'],
    jobs: ['{0} jobb', '{0} jobs'], play: ['Dag att spela', 'Day to play'], done: ['Dagen är spelad', 'Day played'],
    open: ['Läs om jobbet', 'Read about the job'], rnd: ['Överraska mig', 'Surprise me'], trail: ['Din väg hit', 'Your way here'],
    more: ['Fler nära jobb', 'More close jobs'], work: ['Liknande jobb', 'Similar work'], edu: ['Närliggande utbildning', 'Related training'],
    none: ['Vi har inga nära jobb till det här än. Här är andra i samma område.', 'We have no close jobs for this one yet. Here are others in the same area.'],
    all: ['Alla områden', 'All areas'], tap: ['Tryck på ett jobb för att öppna det.', 'Tap a job to open it.'], areas: ['Områden', 'Areas']
  };
  let C, OPENA = [], MID = null, TRAIL = [], AREA = null; // v2: open areas; v4: the job in the middle and the ones before it; v5: the area shown
  const s = (k, a) => STR[k][C.LANG === 'sv' ? 0 : 1].replace('{0}', a);
  const name = id => C.esc(C.tx(C.ALL[id].t));
  const col = sc => '--sc:' + C.N.sectors[sc].c + ';--sd:' + C.N.sectors[sc].d;
  const secs = () => Object.keys(C.N.sectors).filter(sc => inA(sc).length);
  const inA = sc => Object.keys(C.ALL).filter(id => C.ALL[id].sec === sc && (!C.only || C.N.jobs[id]));
  const badge = id => !C.N.jobs[id] ? '' : C.doneOf(id) ? '<em class="fvb dn">' + C.ic('check') + '<span class="sr">' + s('done') + '</span></em>' : '<em class="fvb">' + C.ic('play') + '<span class="sr">' + s('play') + '</span></em>';
  const key = () => '<p class="fvkey"><span><em class="fvb">' + C.ic('play') + '</em>' + s('play') + '</span><span><em class="fvb dn">' + C.ic('check') + '</em>' + s('done') + '</span></p>';
  const chips = (on, attr) => '<nav class="fvchips" aria-label="' + s('areas') + '">' + secs().map(sc => '<button type="button" ' + attr + '="' + sc + '" style="' + col(sc) + '"' + (sc === on ? ' aria-current="true"' : '') + '><i></i>' + C.esc(C.tx(C.N.sectors[sc].n)) + '</button>').join('') + '</nav>';

  /* v2: areas that unfold */
  function v2() {
    return C.only_ + '<div class="fv2">' + secs().map(sc => {
      const js = inA(sc), on = OPENA.includes(sc);
      return '<section class="' + (on ? 'on' : '') + '" style="' + col(sc) + '"><button type="button" class="fvrow" data-fvo="' + sc + '" aria-expanded="' + on + '"><span class="fvpeek">' + js.slice(0, 3).map(id => C.thumb(id, 'xs')).join('') + '</span><span class="fvn"><b>' + C.esc(C.tx(C.N.sectors[sc].n)) + '</b><small>' + s('jobs', js.length) + '</small></span><i class="fvar" aria-hidden="true"></i></button>' +
        (on ? '<ul>' + js.map(id => '<li><a href="#job-' + id + '">' + C.thumb(id, 'xs') + '<span><b>' + name(id) + '</b><small>' + C.esc(C.tx(C.ALL[id].sub)) + '</small></span>' + badge(id) + '</a></li>').join('') + '</ul>' : '') + '</section>';
    }).join('') + '</div>' + key();
  }

  /* v3: the sticker wall */
  function v3() {
    return C.only_ + chips(secs()[0], 'data-fvj') + '<div class="fv3">' + secs().map(sc => '<section id="fv-' + sc + '" data-sec="' + sc + '" style="' + col(sc) + '"><h3>' + C.esc(C.tx(C.N.sectors[sc].n)) + ' <small>' + inA(sc).length + '</small></h3><div class="fvwall">' +
      inA(sc).map(id => '<a href="#job-' + id + '"><span class="fvst">' + C.thumb(id) + badge(id) + '</span><b>' + name(id) + '</b></a>').join('') + '</div></section>').join('') + '</div>' + key();
  }

  /* v4: one job in the middle, its closest jobs around it (the strongest links first, at most 8; the rest as a list) */
  function v4() {
    if (!MID || !C.ALL[MID]) MID = C.topJobs(1)[0];
    const near = C.near(MID), alone = !near.length;
    const all = alone ? Object.keys(C.ALL).filter(id => id !== MID && C.ALL[id].sec === C.ALL[MID].sec).map(id => ({ id, k: 'area' })) : near, ring = all.slice(0, 8), rest = alone ? [] : all.slice(8);
    const pos = ring.map((x, i) => { const a = -Math.PI / 2 + i / ring.length * Math.PI * 2; return [50 + Math.cos(a) * 36, 44 + Math.sin(a) * 35]; });
    let h = '<div class="fvtop">' + (TRAIL.length ? '<span class="fvtrail" aria-label="' + s('trail') + '">' + TRAIL.slice(-5).map(id => '<button type="button" data-fvm="' + id + '" data-back="1" aria-label="' + name(id) + '">' + C.thumb(id, 'xs') + '</button>').join('') + '</span>' : '') + '<button type="button" class="btn sm" data-fvrnd>' + s('rnd') + '</button></div>';
    h += '<div class="fv4"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + (alone ? '' : pos.map((p, i) => '<line class="' + ring[i].k + '" x1="50" y1="44" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '"/>').join('')) + '</svg>';
    h += '<a class="fvmid" href="#job-' + MID + '" style="' + col(C.ALL[MID].sec) + '">' + C.thumb(MID) + '<b>' + name(MID) + '</b></a>';
    h += ring.map((x, i) => '<button type="button" class="fvsat" data-fvm="' + x.id + '" style="left:' + pos[i][0].toFixed(1) + '%;top:' + pos[i][1].toFixed(1) + '%;--i:' + i + '"><span class="fvst">' + C.thumb(x.id) + '</span><b>' + name(x.id) + '</b></button>').join('') + '</div>';
    if (alone) h += '<p class="fvnote">' + s('none') + '</p>';
    h += '<a class="btn pri big fvgo" href="#job-' + MID + '">' + s('open') + '</a>';
    if (!alone) h += '<p class="fvkey"><span><i class="ln"></i>' + s('work') + '</span><span><i class="ln edu"></i>' + s('edu') + '</span></p>';
    if (rest.length) h += '<h3 class="h4">' + s('more') + '</h3><div class="fvrest">' + rest.map(x => '<button type="button" data-fvm="' + x.id + '">' + C.thumb(x.id, 'xs') + name(x.id) + '</button>').join('') + '</div>';
    return h;
  }

  /* v5: one area at a time. The jobs sit in staggered rows of 4 and 3, so every name has room; which job goes where is
     worked out so that linked jobs end up close and few lines cross or run through another job. Same picture every time. */
  const SEAT = {};
  function seats(sc) {
    if (SEAT[sc]) return SEAT[sc];
    const ids = inA(sc), at = {}, E = [], W = 360, RH = 98; ids.forEach((id, i) => { at[id] = i; });
    C.lines().forEach(k => { const p = k.split('|'); if (at[p[0]] != null && at[p[1]] != null) E.push([at[p[0]], at[p[1]]]); });
    const pt = []; let r = 0; while (pt.length < ids.length) { const n = r % 2 ? 3 : 4; for (let i = 0; i < n; i++) pt.push([W * (r % 2 ? (i + 1) / 4 : (i + .5) / 4), 34 + r * RH]); r++; }
    let seed = 11; const rnd = n => { seed = seed * 16807 % 2147483647; return seed % n; };
    const o = pt.map((x, i) => i < ids.length ? i : -1), where = []; // o: which job sits in each seat (-1 empty)
    const cross = (a, b, c, d) => { const t = (p, q, z) => (q[0] - p[0]) * (z[1] - p[1]) - (q[1] - p[1]) * (z[0] - p[0]); return t(a, b, c) * t(a, b, d) < 0 && t(c, d, a) * t(c, d, b) < 0; };
    const cost = () => { let c = 0; o.forEach((j, i) => { if (j >= 0) where[j] = pt[i]; });
      E.forEach((e, n) => { const a = where[e[0]], b = where[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); c += l;
        where.forEach((p, j) => { if (j === e[0] || j === e[1]) return; const u = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (l * l); if (u > 0 && u < 1 && Math.hypot(a[0] + dx * u - p[0], a[1] + dy * u - p[1]) < 30) c += 160; });
        for (let m = n + 1; m < E.length; m++) if (cross(a, b, where[E[m][0]], where[E[m][1]])) c += 70; });
      return c; };
    let now = cost(), best = now, keep = o.slice();
    for (let i = 0; i < 5000; i++) { const x = rnd(o.length), y = rnd(o.length); if (x === y) continue; [o[x], o[y]] = [o[y], o[x]]; const c = cost(), heat = 60 * (1 - i / 5000);
      if (c <= now || rnd(1000) / 1000 < Math.exp((now - c) / (heat + .01))) { now = c; if (c < best) { best = c; keep = o.slice(); } } else [o[x], o[y]] = [o[y], o[x]]; }
    const P = {}; keep.forEach((j, i) => { if (j >= 0) P[ids[j]] = pt[i]; });
    return SEAT[sc] = { P, E: E.map(e => [ids[e[0]], ids[e[1]]]), h: Math.max(...Object.values(P).map(p => p[1])) + 66 };
  }
  function v5() {
    if (!AREA) { const max = Math.max(...secs().map(sc => inA(sc).length)); return '<div class="fv5">' + secs().map(sc => { const n = inA(sc).length, d = 58 + 42 * Math.sqrt(n / max); return '<button type="button" data-fva="' + sc + '" style="' + col(sc) + ';--d:' + d.toFixed(0) + '%"><span><i>' + n + '</i></span><b>' + C.esc(C.tx(C.N.sectors[sc].n)) + '</b></button>'; }).join('') + '</div>'; }
    const G = seats(AREA);
    return '<div class="fvtop l"><button type="button" class="btn sm" data-fva="">' + C.ic('back') + s('all') + '</button></div>' + chips(AREA, 'data-fva') +
      '<div class="fv5g" style="height:' + G.h + 'px;' + col(AREA) + '"><svg viewBox="0 0 360 ' + G.h + '" preserveAspectRatio="none" aria-hidden="true">' + G.E.map(e => { const a = G.P[e[0]], b = G.P[e[1]]; return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>'; }).join('') + '</svg>' +
      Object.keys(G.P).map(id => '<a class="fvsat" href="#job-' + id + '" style="left:' + (G.P[id][0] / 3.6).toFixed(1) + '%;top:' + G.P[id][1] + 'px"><span class="fvst">' + C.thumb(id) + badge(id) + '</span><b>' + name(id) + '</b></a>').join('') + '</div><p class="fvnote">' + s('tap') + '</p>' + key();
  }

  const VIEW = { 2: v2, 3: v3, 4: v4, 5: v5 };
  window.famVer = {
    has: v => !!VIEW[v],
    view(v, ctx) { C = ctx; return C.title(s('l' + v)) + '<div class="fv">' + VIEW[v]() + '</div>'; },
    bind(v, ctx, redraw) {
      C = ctx; const root = document.querySelector('.fv'), hd = document.querySelector('header.top'); if (!root) return;
      root.style.setProperty('--hh', (hd ? hd.offsetHeight : 0) + 'px');
      const cur = root.querySelector('.fvchips [aria-current]'), bar = root.querySelector('.fvchips');
      const show = b => { if (b) bar.scrollTo({ left: b.offsetLeft - bar.clientWidth / 2 + b.offsetWidth / 2 }); }; show(cur);
      root.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
        if (d.fvo) { const on = OPENA.includes(d.fvo); OPENA = on ? OPENA.filter(x => x !== d.fvo) : OPENA.concat(d.fvo); redraw(); const n = document.querySelector('[data-fvo="' + d.fvo + '"]'); if (n) n.focus({ preventScroll: true }); }
        else if (d.fvj) { const el = document.getElementById('fv-' + d.fvj); window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (hd ? hd.offsetHeight : 0) - bar.offsetHeight - 6, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
        else if (d.fvm) { if (d.back) TRAIL = TRAIL.slice(0, TRAIL.lastIndexOf(d.fvm)); else TRAIL.push(MID); MID = d.fvm; redraw(); }
        else if ('fvrnd' in d) { const ids = Object.keys(C.ALL).filter(id => id !== MID); TRAIL.push(MID); MID = ids[Math.floor(Math.random() * ids.length)]; redraw(); }
        else if ('fva' in d) { AREA = d.fva || null; redraw(); }
      });
      if (v === 3) { // the area button follows the scroll
        const ss = [...root.querySelectorAll('section')], spy = () => {
          if (!root.isConnected) { window.removeEventListener('scroll', spy); return; }
          const y = (hd ? hd.offsetHeight : 0) + bar.offsetHeight + 60, end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
          const sc = (end ? ss[ss.length - 1] : ss.filter(x => x.getBoundingClientRect().top <= y).pop() || ss[0]).dataset.sec, b = bar.querySelector('[data-fvj="' + sc + '"]');
          if (b.hasAttribute('aria-current')) return; bar.querySelectorAll('[aria-current]').forEach(x => x.removeAttribute('aria-current')); b.setAttribute('aria-current', 'true'); show(b); };
        window.addEventListener('scroll', spy, { passive: true });
      }
    }
  };
})();
