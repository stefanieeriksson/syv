// js/doors.js: window.doorVer: "Samma utbildning, andra dörrar" on the job page, drawn other ways, each on its own address: /jobb/v2 to /jobb/v4.
/* v2 a row per level (how much extra it takes), v3 rings: the further out, the more extra, v4 doors that are more or less open.
   /jobb/v1 and every other address: the cards in app.js (pivHTML), which calls view(version, list, ctx) for what goes under the title.
   list: [{e, name, x, to}], e = the level: 0 nothing, 1 a little extra, 3 work first, 2 further study (docs/profession-schema.md).
   Only levels that have a job are shown. Styles: css/doors.css. */
(function () {
  const LV = [0, 1, 3, 2]; // least extra first
  const STR = {
    s0: ['Du kan söka direkt', 'You can apply right away'], s1: ['En kurs, ett certifikat eller liknande', 'A course, a certificate or similar'],
    s3: ['Några års erfarenhet', 'A few years of experience'], s2: ['En utbildning till', 'More education'], here: ['Din utbildning', 'Your training']
  };
  let C;
  const s = k => STR[k][C.LANG === 'sv' ? 0 : 1];
  const art = (d, c) => d.to ? C.thumb(d.to, c) : '<span class="th ' + (c || '') + ' drx">' + C.ic('star') + '</span>';
  const wrap = (d, cls, inner, style) => d.to ? '<a class="' + cls + '" href="#job-' + d.to + '"' + (style || '') + '>' + inner + '</a>' : '<div class="' + cls + '"' + (style || '') + '>' + inner + '</div>';
  const levels = list => LV.map(e => [e, list.filter(d => d.e === e)]).filter(x => x[1].length);
  const text = d => '<span class="drt"><b>' + C.esc(d.name) + '</b>' + (d.x === C.t('pv.e' + d.e) ? '' : '<small>' + C.esc(d.x) + '</small>') + '</span>';
  const meter = e => '<span class="drm" aria-hidden="true">' + LV.map((x, i) => '<i' + (i <= LV.indexOf(e) ? ' class="on"' : '') + '></i>').join('') + '</span>';

  /* v2: one row per level */
  const rows = list => '<div class="dr2">' + levels(list).map(([e, ds]) => '<section class="drlv' + e + '"><header>' + meter(e) + '<h3>' + C.t('pv.e' + e) + '</h3><p>' + s('s' + e) + '</p></header><div class="dri">' + ds.map(d => wrap(d, 'drj', art(d) + text(d))).join('') + '</div></section>').join('') + '</div>';

  /* v3: rings around the training; the jobs go round in level order, so they never land on each other */
  function rings(list) {
    const L = levels(list), all = L.flatMap(x => x[1]), n = L.length, rad = k => n < 2 ? 33 : 24 + k * 17 / (n - 1), half = n < 2 ? 9 : 17 / (n - 1) / 2;
    const bands = L.map(([e], k) => '<i class="drring drlv' + e + '" style="--d:' + (2 * (rad(k) + Math.min(half, 7))).toFixed(1) + '%"></i>').reverse().join('');
    const dots = all.map((d, i) => { const a = -Math.PI / 2 + i / all.length * Math.PI * 2, r = rad(L.findIndex(x => x[0] === d.e)); return wrap(d, 'drn drlv' + d.e, art(d) + '<b>' + C.esc(d.name) + '</b>', ' style="left:' + (50 + Math.cos(a) * r).toFixed(1) + '%;top:' + (50 + Math.sin(a) * r).toFixed(1) + '%"'); }).join('');
    return '<div class="dr3"><div class="drr">' + bands + '<span class="drc">' + C.thumb(C.id) + '<b>' + s('here') + '</b></span>' + dots + '</div><div class="drl">' + L.map(([e, ds]) => '<section class="drlv' + e + '"><h3><i></i>' + C.t('pv.e' + e) + '</h3>' + ds.map(d => wrap(d, 'drk', text(d))).join('') + '</section>').join('') + '</div></div>';
  }

  /* v4: a door per job: wide open, ajar, barely open, closed */
  const doors = list => '<div class="dr4">' + levels(list).flatMap(x => x[1]).map(d => wrap(d, 'drd drlv' + d.e, '<span class="drf" aria-hidden="true"><span class="drleaf">' + (d.e === 2 ? C.ic('lock') : '') + '<i></i></span><span class="drsign">' + art(d) + '</span></span><em>' + C.t('pv.e' + d.e) + '</em>' + text(d))).join('') + '</div>';

  const VIEW = { 2: rows, 3: rings, 4: doors };
  window.doorVer = { has: v => !!VIEW[v], view(v, list, ctx) { C = ctx; return VIEW[v](list); } };
})();
