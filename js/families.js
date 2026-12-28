// js/families.js: window.famVer: the versions of Yrkesfamiljer we are trying out for phones, each on its own address: /familjer/v2, v4, v5, v6.
/* v2 areas that unfold; v4 one job at a time with its closest jobs around it; v5 a list of areas, then a small map of the
   one you pick; v6 the same maps, but it starts with a map of the areas. (v3, a sticker wall, was dropped 29 Dec 2026.)
   /familjer (and v1) is the graph in app.js. app.js calls view(version, ctx) for the HTML and bind(version, ctx, redraw) after it
   is on the page. Links to a job (#job-<id>) open app.js's pop-up. The area shown in v5 and v6 is in the address
   (#familjer-<area>), so the phone's back button goes back to the areas. Styles: css/families.css. */
(function () {
  const STR = {
    l2: ['Välj ett område så ser du jobben i det.', 'Pick an area to see its jobs.'],
    l4: ['Tryck på ett jobb runt om, så hamnar det i mitten.', 'Tap a job around the edge and it moves to the middle.'],
    l5: ['Välj ett område så ser du hur jobben hänger ihop.', 'Pick an area to see how its jobs hang together.'],
    l6: ['Tryck på ett område så ser du jobben i det.', 'Tap an area to see its jobs.'],
    thick: ['Större bubbla: fler jobb. Tjockare streck: fler jobb som hänger ihop.', 'Bigger bubble: more jobs. Thicker line: more jobs that hang together.'],
    jobs: ['{0} jobb', '{0} jobs'], play: ['Dag att spela', 'Day to play'], done: ['Dagen är spelad', 'Day played'],
    open: ['Läs om jobbet', 'Read about the job'], rnd: ['Överraska mig', 'Surprise me'], trail: ['Din väg hit', 'Your way here'],
    more: ['Fler nära jobb', 'More close jobs'], work: ['Liknande jobb', 'Similar work'], edu: ['Närliggande utbildning', 'Related training'],
    none: ['Vi har inga nära jobb till det här än. Här är andra i samma område.', 'We have no close jobs for this one yet. Here are others in the same area.'],
    all: ['Alla områden', 'All areas'], tap: ['Tryck på ett jobb för att öppna det.', 'Tap a job to open it.'], areas: ['Områden', 'Areas']
  };
  let C, OPENA = [], MID = null, TRAIL = []; // v2: open areas; v4: the job in the middle and the ones before it
  const s = (k, a) => STR[k][C.LANG === 'sv' ? 0 : 1].replace('{0}', a);
  const name = id => C.esc(C.tx(C.ALL[id].t));
  const col = sc => '--sc:' + C.N.sectors[sc].c + ';--sd:' + C.N.sectors[sc].d;
  const secs = () => Object.keys(C.N.sectors).filter(sc => inA(sc).length);
  const inA = sc => Object.keys(C.ALL).filter(id => C.ALL[id].sec === sc && (!C.only || C.N.jobs[id]));
  const badge = id => !C.N.jobs[id] ? '' : C.doneOf(id) ? '<em class="fvb dn">' + C.ic('check') + '<span class="sr">' + s('done') + '</span></em>' : '<em class="fvb">' + C.ic('play') + '<span class="sr">' + s('play') + '</span></em>';
  const area = () => { const m = /^#familjer-([a-z]+)$/.exec(location.hash); return m && C.N.sectors[m[1]] ? m[1] : null; }; // v5, v6: the area shown
  const aname = sc => C.esc(C.tx(C.N.sectors[sc].n));
  const row = (sc, attr) => '<button type="button" class="fvrow" ' + attr + '><span class="fvpeek">' + inA(sc).slice(0, 3).map(id => C.thumb(id, 'xs')).join('') + '</span><span class="fvn"><b>' + aname(sc) + '</b><small>' + s('jobs', inA(sc).length) + '</small></span><i class="fvar" aria-hidden="true"></i></button>';
  const key = () => '<p class="fvkey"><span><em class="fvb">' + C.ic('play') + '</em>' + s('play') + '</span><span><em class="fvb dn">' + C.ic('check') + '</em>' + s('done') + '</span></p>';
  /* v2: areas that unfold */
  function v2() {
    return C.only_ + '<div class="fv2">' + secs().map(sc => {
      const js = inA(sc), on = OPENA.includes(sc);
      return '<section class="' + (on ? 'on' : '') + '" style="' + col(sc) + '">' + row(sc, 'data-fvo="' + sc + '" aria-expanded="' + on + '"') +
        (on ? '<ul>' + js.map(id => '<li><a href="#job-' + id + '">' + C.thumb(id, 'xs') + '<span><b>' + name(id) + '</b><small>' + C.esc(C.tx(C.ALL[id].sub)) + '</small></span>' + badge(id) + '</a></li>').join('') + '</ul>' : '') + '</section>';
    }).join('') + '</div>' + key();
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

  /* Puts things in staggered rows of 'wide' and one less, so every name has room, and works out which goes where: linked ones
     end up close, and few lines cross or run through something else. The same picture every time.
     n: how many; E: links [i, j, weight]; o: {wide, top, gap (between rows), hit (how near a line may pass)}. Width 360. */
  function arrange(n, E, o) {
    const pt = []; for (let r = 0; pt.length < n; r++) for (let i = 0, k = o.wide - r % 2; i < k; i++) pt.push([360 * (r % 2 ? (i + 1) / o.wide : (i + .5) / o.wide), o.top + r * o.gap]);
    let seed = 11; const rnd = m => { seed = seed * 16807 % 2147483647; return seed % m; };
    const at = pt.map((x, i) => i < n ? i : -1), w = []; // at: who sits in each seat (-1 nobody); w: where each one is
    const side = (p, q, z) => (q[0] - p[0]) * (z[1] - p[1]) - (q[1] - p[1]) * (z[0] - p[0]), cross = (a, b, c, d) => side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
    const cost = () => { let c = 0; at.forEach((j, i) => { if (j >= 0) w[j] = pt[i]; });
      for (let e = 0; e < E.length; e++) { const i = E[e][0], j = E[e][1], a = w[i], b = w[j], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); c += l * E[e][2];
        for (let k = 0; k < n; k++) { if (k === i || k === j) continue; const u = ((w[k][0] - a[0]) * dx + (w[k][1] - a[1]) * dy) / (l * l); if (u > 0 && u < 1 && Math.hypot(a[0] + dx * u - w[k][0], a[1] + dy * u - w[k][1]) < o.hit) c += 200; }
        for (let m = e + 1; m < E.length; m++) if (cross(a, b, w[E[m][0]], w[E[m][1]])) c += 90; }
      return c; };
    const swap = (x, y) => { const t = at[x]; at[x] = at[y]; at[y] = t; };
    let now = cost(), best = now, keep = at.slice();
    for (let i = 0; i < 4000; i++) { const x = rnd(at.length), y = rnd(at.length); if (x === y) continue; swap(x, y); const c = cost(), heat = 60 * (1 - i / 4000) + .01;
      if (c <= now || rnd(1000) / 1000 < Math.exp((now - c) / heat)) { now = c; if (c < best) { best = c; keep = at.slice(); } } else swap(x, y); }
    const P = []; keep.forEach((j, i) => { if (j >= 0) P[j] = pt[i]; }); return P;
  }
  const lines = (E, P, H, cls) => '<svg viewBox="0 0 360 ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + E.map(e => '<line' + (cls ? cls(e) : '') + ' x1="' + P[e[0]][0] + '" y1="' + P[e[0]][1] + '" x2="' + P[e[1]][0] + '" y2="' + P[e[1]][1] + '"/>').join('') + '</svg>';
  const spot = p => 'left:' + (p[0] / 3.6).toFixed(1) + '%;top:' + p[1].toFixed(0) + 'px';

  /* v5 and v6: the map of one area. Always the same height, with every area at a fixed place above or below it, so
     nothing jumps when you go from area to area. */
  const H = 488, SEAT = {};
  function seats(sc) {
    if (SEAT[sc]) return SEAT[sc];
    const ids = inA(sc), at = {}, E = []; ids.forEach((id, i) => { at[id] = i; });
    C.lines().forEach(k => { const p = k.split('|'); if (at[p[0]] != null && at[p[1]] != null) E.push([at[p[0]], at[p[1]], 1]); });
    const wide = ids.length > 10 ? 4 : 3; let rows = 0; for (let n = 0; n < ids.length; rows++) n += wide - rows % 2;
    const gap = Math.min(124, (H - 96) / (rows - 1)), P = arrange(ids.length, E, { wide, top: (H - gap * (rows - 1) - 34) / 2, gap, hit: 30 });
    return SEAT[sc] = { ids, P, E };
  }
  const dots = (list, on) => '<nav class="fvdots" aria-label="' + s('areas') + '">' + list.map(sc => '<button type="button" data-fva="' + sc + '" style="' + col(sc) + '"' + (sc === on ? ' aria-current="true"' : '') + '><i>' + C.thumb(inA(sc)[0], 'xs') + '</i><b>' + aname(sc) + '</b></button>').join('') + '</nav>';
  function areaMap(sc) {
    const G = seats(sc), all = secs();
    return '<header class="fvhead" style="' + col(sc) + '"><button type="button" class="btn sm" data-fvback aria-label="' + s('all') + '">' + C.ic('back') + '</button><h2 class="h2">' + aname(sc) + '</h2></header>' + dots(all.slice(0, 5), sc) +
      '<div class="fvmap" style="height:' + H + 'px;' + col(sc) + '">' + lines(G.E, G.P, H) + G.ids.map((id, i) => '<a class="fvsat" href="#job-' + id + '" style="' + spot(G.P[i]) + '"><span class="fvst">' + C.thumb(id) + badge(id) + '</span><b>' + name(id) + '</b></a>').join('') + '</div>' +
      dots(all.slice(5), sc) + key();
  }
  const v5 = () => '<div class="fv2 go">' + secs().map(sc => '<section style="' + col(sc) + '">' + row(sc, 'data-fva="' + sc + '"') + '</section>').join('') + '</div>';

  /* v6: the areas as a map. A line's width is how many pairs of jobs link the two areas; only pairs of areas with at least 4
     get one (and every area its strongest), so the picture stays readable. */
  let AMAP;
  function areas() {
    if (AMAP) return AMAP;
    const ids = secs(), n = {}; C.pairs().forEach(k => { const p = k.split('|').map(id => ids.indexOf(C.ALL[id].sec)).sort((a, b) => a - b); if (p[0] !== p[1]) n[p.join('|')] = (n[p.join('|')] || 0) + 1; });
    const ks = Object.keys(n).sort((a, b) => n[b] - n[a]), keep = new Set(ks.filter(k => n[k] >= 4));
    ids.forEach((x, i) => { const mine = k => k.split('|').includes(String(i)); if (![...keep].some(mine)) { const b = ks.find(mine); if (b) keep.add(b); } });
    const E = [...keep].map(k => k.split('|').map(Number).concat(n[k]));
    return AMAP = { ids, E, P: arrange(ids.length, E.map(e => [e[0], e[1], e[2] / 4]), { wide: 3, top: 56, gap: 134, hit: 56 }) };
  }
  function v6() {
    const M = areas(), max = Math.max(...M.ids.map(sc => inA(sc).length));
    return '<div class="fvmap big" style="height:520px">' + lines(M.E, M.P, 520, e => ' style="stroke-width:' + (1 + e[2] * .95).toFixed(1) + '"') + M.ids.map((sc, i) => '<button type="button" class="fvsat" data-fva="' + sc + '" style="' + spot(M.P[i]) + ';' + col(sc) + ';--d:' + (78 + 24 * Math.sqrt(inA(sc).length / max)).toFixed(0) + 'px"><span class="fvst">' + C.thumb(inA(sc)[0], 'xs') + '</span><b>' + aname(sc) + '</b></button>').join('') + '</div><p class="fvnote">' + s('thick') + '</p>';
  }

  const VIEW = { 2: v2, 4: v4, 5: v5, 6: v6 };
  const inner = v => v > 4 && area() ? '<div class="fv">' + areaMap(area()) + '</div>' : C.title(s('l' + v)) + '<div class="fv">' + VIEW[v]() + '</div>';
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  // the jobs grow out of the area you tapped
  function grow(root, from) {
    if (calm() || !from) return;
    root.querySelectorAll('.fvmap .fvsat').forEach((n, i) => { const b = n.querySelector('.fvst').getBoundingClientRect(), dx = from.x - b.x - b.width / 2, dy = from.y - b.y - b.height / 2;
      n.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.3)', opacity: 0 }, { opacity: 1, offset: .5 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: i * 10, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); });
    root.querySelectorAll('.fvmap svg').forEach(x => x.animate([{ opacity: 0 }, { opacity: 0, offset: .55 }, { opacity: 1 }], { duration: 620 }));
  }
  window.famVer = {
    has: v => !!VIEW[v],
    view(v, ctx) { C = ctx; return '<div class="fvw">' + inner(v) + '</div>'; },
    bind(v, ctx, redraw) {
      C = ctx; const root = document.querySelector('.fvw'); if (!root) return;
      // v5, v6: only this part changes, not the whole page. From the areas to a map is a step you can go back from; from map to map is not.
      const go = (sc, from) => { const first = !area(); history[first ? 'pushState' : 'replaceState'](first ? { fv: 1 } : history.state, '', '#familjer' + (sc ? '-' + sc : '')); root.innerHTML = inner(v); if (first || !sc) window.scrollTo(0, 0); grow(root, from); const n = root.querySelector(sc ? '[aria-current]' : '.fv button'); if (n) n.focus({ preventScroll: true }); };
      root.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
        if (d.fvo) { const on = OPENA.includes(d.fvo); OPENA = on ? OPENA.filter(x => x !== d.fvo) : OPENA.concat(d.fvo); redraw(); const n = document.querySelector('[data-fvo="' + d.fvo + '"]'); if (n) n.focus({ preventScroll: true }); }
        else if (d.fvm) { if (d.back) TRAIL = TRAIL.slice(0, TRAIL.lastIndexOf(d.fvm)); else TRAIL.push(MID); MID = d.fvm; redraw(); }
        else if ('fvrnd' in d) { const ids = Object.keys(C.ALL).filter(id => id !== MID); TRAIL.push(MID); MID = ids[Math.floor(Math.random() * ids.length)]; redraw(); }
        else if (d.fva) { if (d.fva === area()) return; const x = (b.querySelector('.fvst, .fvpeek, i') || b).getBoundingClientRect(); go(d.fva, { x: x.x + x.width / 2, y: x.y + x.height / 2 }); }
        else if ('fvback' in d) { if (history.state && history.state.fv) history.back(); else go(''); }
      });
      if (v > 4) secs().forEach((sc, i) => setTimeout(() => seats(sc), 300 + i * 60)); // work the maps out ahead, so a tap answers at once
    }
  };
})();
