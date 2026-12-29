// js/nextdoor.js: window.nextDoor: the list under "Grannar till ..." on the job page: what the jobs share is a filter, the rows say what there is more of.
/* app.js (nextHTML) picks the jobs and calls nextDoor(id, ids, ctx). Styles: css/nextdoor.css. */
(function () {
  const STR = { more: ['Mer av', 'More of'], alike: ['Väldigt likt', 'Very similar'], same: ['Gemensamt med', 'In common with'], any: ['Alla', 'Any'] };
  let C;
  const s = k => STR[k][C.LANG === 'sv' ? 0 : 1];
  const J = id => C.ALL[id], name = id => C.esc(C.tx(J(id).t)), sub = id => C.esc(C.tx(J(id).sub));
  // interests and work style in one list, so two jobs can be compared word by word
  const words = id => [...(J(id).r || '')].map(L => C.tx(C.N.riasec[L].n).toLowerCase()).concat((J(id).s || []).map(k => C.tx(C.N.styleNames[k])));

  window.nextDoor = function (id, ids, ctx) {
    C = ctx;
    const all = ids.map(words), mine = words(id), has = mine.map(w => all.filter(x => x.includes(w)).length);
    const btn = (key, label, n, on) => '<button type="button" data-nxw="' + key + '" aria-pressed="' + on + '">' + C.esc(label) + ' <small>' + n + '</small></button>';
    const bar = ids.length < 2 || !has.some(n => n) ? '' : '<div class="nxf" role="group" aria-label="' + s('same') + ' ' + name(id) + '"><span>' + s('same') + ' ' + name(id) + ':</span>' + btn('any', s('any'), ids.length, true) + mine.map((w, i) => has[i] ? btn(i, w, has[i], false) : '').join('') + '</div>';
    return '<div class="nxw">' + bar + '<div class="nxl">' + ids.map((k, n) => { const more = all[n].filter(x => !mine.includes(x)), own = mine.map((w, i) => all[n].includes(w) ? i : -1).filter(i => i >= 0);
      return '<a href="#job-' + k + '" data-has="' + own.join(' ') + '">' + C.thumb(k) + '<span class="nxn"><b>' + name(k) + '</b><small>' + sub(k) + '</small></span><span class="nxc">' + (more.length ? '<u>' + s('more') + '</u>' + more.map(w => '<i>' + C.esc(w) + '</i>').join('') : '<u>' + s('alike') + '</u>') + '</span></a>'; }).join('') + '</div></div>';
  };

  // pick several: a neighbour has to share all of them, and a pick that would leave nothing is switched off.
  // "Any" clears the others, and comes back by itself when the last one is taken off.
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-nxw]'); if (!b) return;
    const box = b.closest('.nxw'), any = box.querySelector('[data-nxw=any]'), bs = [...box.querySelectorAll('[data-nxw]')].filter(x => x !== any);
    const isOn = x => x.getAttribute('aria-pressed') === 'true', set = (x, v) => x.setAttribute('aria-pressed', v);
    if (b === any) bs.forEach(x => set(x, false)); else set(b, !isOn(b));
    const on = bs.filter(isOn).map(x => x.dataset.nxw); set(any, !on.length);
    const rows = [...box.querySelectorAll('[data-has]')].map(a => [a, a.dataset.has.split(' ')]), fits = want => rows.filter(r => want.every(w => r[1].includes(w)));
    const left = fits(on); rows.forEach(r => { r[0].hidden = !left.includes(r); });
    bs.forEach(x => { const n = fits([...new Set(on.concat(x.dataset.nxw))]).length; x.disabled = !n; x.querySelector('small').textContent = n; });
  });
})();
