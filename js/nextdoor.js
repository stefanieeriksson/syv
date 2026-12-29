// js/nextdoor.js: window.nextVer: "Grannar till ..." on the job page, drawn other ways, each on its own address: /jobb/v2 to /jobb/v4.
/* v2 small quiet tiles, v3 what is the same and what there is more of, v4 a street of houses.
   Every other address: the cards in app.js (nextHTML), which picks the jobs and calls view(version, id, ids, ctx). Styles: css/nextdoor.css. */
(function () {
  const STR = {
    both: ['Båda', 'Both'], more: ['Mer av', 'More of'], alike: ['Väldigt likt', 'Very similar'], here: ['Här är du', 'You are here'], play: ['Dag att spela', 'Day to play']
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

  const house = (id, me) => { const inner = '<span class="roof"></span><span class="wall">' + C.thumb(id) + '<b>' + name(id) + '</b><small>' + (me ? s('here') : sub(id)) + '</small></span>'; return me ? '<div class="nxh me" style="' + col(id) + '">' + inner + '</div>' : '<a class="nxh" href="#job-' + id + '" style="' + col(id) + '">' + inner + '</a>'; };
  const street = (id, ids) => '<div class="nx4">' + house(id, true) + ids.map(k => house(k)).join('') + '</div>';

  const VIEW = { 2: tiles, 3: compare, 4: street };
  window.nextVer = { has: v => !!VIEW[v], view(v, id, ids, ctx) { C = ctx; return VIEW[v](id, ids); } };
})();
