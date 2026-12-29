// js/nextdoor.js: window.nextVer: "Grannar till ..." on the job page, drawn other ways, each on its own address: /jobb/v2, v3 and v5.
/* v2 small quiet tiles, v3 what is the same and what there is more of, v5 is v3 with what is the same as a filter.
   (v4, a street of houses, was dropped 29 Dec 2026.)
   Every other address: the cards in app.js (nextHTML), which picks the jobs and calls view(version, id, ids, ctx). Styles: css/nextdoor.css. */
(function () {
  const STR = {
    both: ['Båda', 'Both'], more: ['Mer av', 'More of'], alike: ['Väldigt likt', 'Very similar'], same: ['Gemensamt med', 'In common with'], play: ['Dag att spela', 'Day to play']
  };
  let C;
  const s = k => STR[k][C.LANG === 'sv' ? 0 : 1];
  const J = id => C.ALL[id], name = id => C.esc(C.tx(J(id).t)), sub = id => C.esc(C.tx(J(id).sub));
  const col = id => { const x = C.N.sectors[J(id).sec]; return '--sc:' + x.c + ';--sd:' + x.d; };
  const play = id => C.N.jobs[id] ? '<em class="nxp">' + C.ic('play') + '<span class="nxs">' + s('play') + '</span></em>' : '';

  const tiles = (id, ids) => '<div class="nx2">' + ids.map(k => '<a href="#job-' + k + '" style="' + col(k) + '">' + C.thumb(k) + '<span><b>' + name(k) + '</b><small>' + sub(k) + '</small></span>' + play(k) + '</a>').join('') + '</div>';

  // interests and work style in one list, so two jobs can be compared word by word
  const words = id => [...(J(id).r || '')].map(L => C.tx(C.N.riasec[L].n).toLowerCase()).concat((J(id).s || []).map(k => C.tx(C.N.styleNames[k])));
  function compare(id, ids) {
    const me = words(id), pills = (ws, cls) => ws.map(w => '<i class="' + cls + '">' + C.esc(w) + '</i>').join('');
    return '<div class="nx3">' + ids.map(k => { const w = words(k), both = w.filter(x => me.includes(x)), more = w.filter(x => !me.includes(x));
      return '<a href="#job-' + k + '">' + C.thumb(k) + '<span class="nxn"><b>' + name(k) + '</b><small>' + sub(k) + '</small></span><span class="nxc">' + (both.length ? '<span class="both"><u>' + s('both') + '</u>' + pills(both, 'b') + '</span>' : '') + '<span>' + (more.length ? '<u>' + s('more') + '</u>' + pills(more, 'm') : '<u>' + s('alike') + '</u>') + '</span></span></a>'; }).join('') + '</div>';
  }

  // v5: what this job shares with its neighbours is a filter above the list; the rows only say what there is more of
  function filter(id, ids) {
    const all = ids.map(words), mine = words(id), has = mine.map(w => all.filter(x => x.includes(w)).length);
    const bar = ids.length < 2 ? '' : '<div class="nxf" role="group" aria-label="' + s('same') + ' ' + name(id) + '"><span>' + s('same') + ' ' + name(id) + ':</span>' + mine.map((w, i) => has[i] ? '<button type="button" data-nxw="' + i + '" aria-pressed="false">' + C.esc(w) + ' <small>' + has[i] + '</small></button>' : '').join('') + '</div>';
    return '<div class="nxw">' + bar + '<div class="nx3 nx5">' + ids.map((k, n) => { const more = all[n].filter(x => !mine.includes(x)), own = mine.map((w, i) => all[n].includes(w) ? i : -1).filter(i => i >= 0);
      return '<a href="#job-' + k + '" data-has="' + own.join(' ') + '">' + C.thumb(k) + '<span class="nxn"><b>' + name(k) + '</b><small>' + sub(k) + '</small></span><span class="nxc"><span>' + (more.length ? '<u>' + s('more') + '</u>' + more.map(w => '<i class="m">' + C.esc(w) + '</i>').join('') : '<u>' + s('alike') + '</u>') + '</span></span></a>'; }).join('') + '</div></div>';
  }
  // pick several: a neighbour has to share all of them; a pick that would leave nothing is switched off
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-nxw]'); if (!b) return;
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    const box = b.closest('.nxw'), bs = [...box.querySelectorAll('[data-nxw]')], on = bs.filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.dataset.nxw);
    const rows = [...box.querySelectorAll('[data-has]')].map(a => [a, a.dataset.has.split(' ')]), fits = want => rows.filter(r => want.every(w => r[1].includes(w)));
    const left = fits(on); rows.forEach(r => { r[0].hidden = !left.includes(r); });
    bs.forEach(x => { const n = fits([...new Set(on.concat(x.dataset.nxw))]).length; x.disabled = !n; x.querySelector('small').textContent = n; });
  });

  const VIEW = { 2: tiles, 3: compare, 5: filter };
  window.nextVer = { has: v => !!VIEW[v], view(v, id, ids, ctx) { C = ctx; return VIEW[v](id, ids); } };
})();
