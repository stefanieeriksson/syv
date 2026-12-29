// js/look.js: the display alternatives we are trying out: the welcome page, Kompass, Översikt and Vägen dit; and which version of a page the address asks for.
// Runs first (js/boot.js), before the content loads, so a hidden picker never flashes. Fills window.LOOK.
// Saved in localStorage: nh.alts ('1' / '0' = the 1 2 3 pickers are shown / hidden; not set: shown on the preview and locally, hidden on the live site),
// nh.wel (welcome variant id), nh.nuv (Kompass page variant), nh.topv (Översikt), nh.wayv (Vägen dit). What is picked always applies; hiding the pickers keeps it.
// (nh.test, the old Test mode switch, nh.famv, the Yrkesfamiljer version, nh.jobv, the job page layout, and nh.skin, the look, are retired: nothing reads them.)
(function () {
  // welcome page: shown as 1 3a 3b 3c 4 (WELLAB). 2 (gosta, the gull talks) was dropped; 3a/3b/3c are the one-question page as
  // cards: plain cards, with the gull, and a fanned hand of cards.
  const WELCOMES = ['steg', 'fraga', 'fragb', 'fragc', 'bro'];
  const WELLAB = { steg: '1', fraga: '3a', fragb: '3b', fragc: '3c', bro: '4' };
  // Kompass page (js/nu.js): 0 the step-by-step original; your wall 3d (polished), 3e (step by step), 3f (3e with the board
  // as a profile). Dropped versions keep their number free (1, 2, 3a, 3b, 3c, 4, 4a to 4d); a saved dropped one falls back.
  const NUVS = ['0', '3d', '3e', '3f'];
  const NUOLD = { '1': '0', '2': '0', '3': '3d', '3a': '3d', '3b': '3d', '3c': '3d', '4': '0', '4a': '0', '4b': '0', '4c': '0', '4d': '0' };
  const WAYVS = ['0', '1', '2', '3', '4', '5']; // Vägen dit: 0 University only, 1 University and YH in two tabs, 2 one combined list, 3 combined with entry requirements, 4 3 with a sort per score and YH by what it asks for, 5 (default) 4 with the YH filter folded
  const TOPVS = ['0', '1']; // Översikt (was Topplistan): 0 the old list, 1 grouped, with area toggles and stars
  const get = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
  const put = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  const apply = () => {
    const root = document.documentElement;
    if (L.alts) delete root.dataset.noalts; else root.dataset.noalts = '';
  };
  const PREVIEW = /^(preview--|localhost$|127\.0\.0\.1$)/.test(location.hostname); // the preview site or a local copy, not the live site
  // A version of a page has its own address, /<page>/v<number> (/familjer/v2). Only on the preview and locally: the live site shows version 1.
  const AT = PREVIEW && /^\/([a-z]+)(?:\/v(\d+)([bdefg])?)?\/?$/.exec(location.pathname);
  // On a version's address the # never shows (/jobb/v2, not /jobb/v2#job-lakare), so the number is quick to change. Links still use #:
  // take() moves it into the history entry, where back, forward and reload find it. The last job opened is kept too (nh.at),
  // so /jobb/v3 typed over /jobb/v2 shows the same job. Everywhere else the # stays in the address as usual.
  let cur = '';
  const hash = () => location.hash || (AT && ((history.state && history.state.h) || (AT[1] === 'jobb' && get('nh.at', '')) || '#' + AT[1])) || '';
  const L = {
    hash,
    take() { // called first in route(): hides the # and returns the one before
      const was = cur; cur = hash();
      if (AT && (location.hash || !history.state || !history.state.h)) history.replaceState({ h: cur }, '', location.pathname);
      if (PREVIEW && /^#job-/.test(cur)) put('nh.at', cur);
      return was;
    },
    setHash(push, state, h) { cur = h; history[push ? 'pushState' : 'replaceState'](AT ? Object.assign({}, state, { h }) : state, '', AT ? location.pathname : h); }, // a new place without drawing the page again
    onBack(fn) { if (AT) window.addEventListener('popstate', () => { if (!location.hash) fn(); }); }, // back and forward give no hashchange when the # is hidden
    preview: PREVIEW,
    page: AT ? AT[1] : '', // the page the address names; opened when there is no #
    style(page) { return AT && AT[1] === page && AT[3] || ''; }, // /jobb/v2b: version 2 in style b
    version(page) { return AT && AT[1] === page ? +(AT[2] || 1) : 1; },
    welcomes: WELCOMES,
    welLab: WELLAB,
    nuvs: NUVS,
    nuv: (v => NUVS.includes(v) ? v : NUOLD[v] || '0')(get('nh.nuv', '')),
    setNuv(id) { if (!NUVS.includes(id)) return; L.nuv = id; put('nh.nuv', id); },
    wayvs: WAYVS,
    wayv: WAYVS.includes(get('nh.wayv', '')) ? get('nh.wayv', '') : '5',
    setWayv(id) { if (!WAYVS.includes(id)) return; L.wayv = id; put('nh.wayv', id); },
    topvs: TOPVS,
    topv: TOPVS.includes(get('nh.topv', '')) ? get('nh.topv', '') : '1',
    setTopv(id) { if (!TOPVS.includes(id)) return; L.topv = id; put('nh.topv', id); },
    alts: (get('nh.alts', '') || (PREVIEW ? '1' : '0')) === '1',
    welcome: WELCOMES.includes(get('nh.wel', '')) ? get('nh.wel', '') : 'steg',
    setAlts(on) { L.alts = !!on; put('nh.alts', on ? '1' : '0'); apply(); },
    setWelcome(id) { if (!WELCOMES.includes(id)) return; L.welcome = id; put('nh.wel', id); },
    shownWelcome() { return L.welcome; }
  };
  window.LOOK = L;
  // a style on trial brings its own stylesheet, b and d their own typeface, only on its own address
  const FONT = { b: 'Archivo:wdth,wght@62..125,400..900', d: 'Schibsted+Grotesk:wght@400..900' }, st = L.style('jobb');
  if (st) ['/css/jobstyles.css'].concat(FONT[st] ? 'https://fonts.googleapis.com/css2?family=' + FONT[st] + '&display=swap' : []).forEach(h => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = h; document.head.append(l); });
  apply();
})();
