// js/look.js: the display alternatives of the Kompass page; and which version of a page the address asks for.
// Runs first (js/boot.js), before the content loads, so a hidden picker never flashes. Fills window.LOOK.
// Saved in localStorage: nh.alts ('1' / '0' = the 1 2 3 pickers are shown / hidden; not set: shown on the preview and locally, hidden on the live site),
// nh.nuv (Kompass page variant), nh.wbg (the colour behind the gull on the welcome screen). What is picked always applies; hiding the pickers keeps it.
// (nh.test, the old Test mode switch, nh.famv, the Yrkesfamiljer version, nh.jobv, the job page layout, nh.topv, the Översikt version, nh.wel, the welcome page, nh.wayv, the Vägen dit version, and nh.skin, the look, are retired: nothing reads them.)
(function () {
  // Kompass page (js/nu.js): 0 the step-by-step original; your wall 3d (polished), 3e (step by step), 3f (3e with the board
  // as a profile). Dropped versions keep their number free (1, 2, 3a, 3b, 3c, 4, 4a to 4d); a saved dropped one falls back.
  const NUVS = ['0', '3d', '3e', '3f'];
  const NUOLD = { '1': '0', '2': '0', '3': '3d', '3a': '3d', '3b': '3d', '3c': '3d', '4': '0', '4a': '0', '4b': '0', '4c': '0', '4d': '0' };
  const WBGS = ['0', '1', '2', '3']; // behind the gull on the welcome screen (css/welcome.css): 0 yellow, 1 blue, 2 green, 3 blue with a yellow floor
  const get = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
  const put = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  const apply = () => {
    const root = document.documentElement;
    if (L.alts) delete root.dataset.noalts; else root.dataset.noalts = '';
  };
  const PREVIEW = /^(preview--|localhost$|127\.0\.0\.1$)/.test(location.hostname); // the preview site or a local copy, not the live site
  // A version of a page has its own address, /<page>/v<number> (/familjer/v2). Only on the preview and locally: the live site shows the default.
  // A letter after the number (/jobb/v2g, the styles we tried) is ignored.
  // Vägen dit (/vagen): 0 University only, 1 University and YH in two tabs, 2 one combined list, 3 combined with entry requirements, 4 3 with a sort per score and YH by what it asks for, 5 4 with the YH filter folded
  const DEF = { jobb: 4, vagen: 5 }; // the version on the plain address and on the live site, when it is not 1
  // The address always names the page you are on and its version: /overview/v1, /familjer/v2, /jobb/v4, /vagen/v5, never a #. So a version is one digit to
  // change. Links still use #: take() swaps it for the page's address and keeps the # in the history entry (h), where back, forward and reload find it.
  // Each page remembers its own version in the tab (nh.ver) while you click around; the address without a number goes back to the default.
  // The last job opened is kept too (nh.at), so /jobb/v2 typed over /jobb/v4 shows the same job. Pages without versions (Kompass, Svep, a day) keep their #.
  const at = () => PREVIEW && /^\/([a-z]+)(?:\/v(\d+)[a-z]?)?\/?$/.exec(location.pathname);
  const AT = at(); // the address the site was opened with
  const VER = (() => { try { return JSON.parse(sessionStorage.getItem('nh.ver')) || {}; } catch (e) { return {}; } })();
  if (AT) { if (AT[2]) VER[AT[1]] = +AT[2]; else delete VER[AT[1]]; try { sessionStorage.setItem('nh.ver', JSON.stringify(VER)); } catch (e) {} }
  const pageOf = h => /^#job(b$|-)/.test(h) ? 'jobb' : (/^#(familjer|overview|vagen)(-|$)/.exec(h) || [])[1];
  const url = h => { const p = PREVIEW && pageOf(h); return p ? '/' + p + '/v' + L.version(p) : PREVIEW ? '/' + h : h; };
  let cur = '';
  const hash = () => { if (location.hash) return location.hash; const a = at(); return a ? (history.state && history.state.h) || (a[1] === 'jobb' && get('nh.at', '')) || '#' + a[1] : ''; };
  const L = {
    hash,
    take() { // called first in route(): puts the page's address in place and returns the # of the page before
      const was = cur; cur = hash() || '#nu';
      if (PREVIEW && hash()) history.replaceState(Object.assign({}, history.state, { h: cur }), '', url(cur));
      if (PREVIEW && /^#job-/.test(cur)) put('nh.at', cur);
      return was;
    },
    setHash(push, state, h) { cur = h; history[push ? 'pushState' : 'replaceState'](PREVIEW ? Object.assign({}, state, { h }) : state, '', url(h)); }, // a new place without drawing the page again
    onMove(fn) { // a link, back or forward. On the preview both events can come for one move, or only popstate (no # in the address): the page is drawn once
      if (!PREVIEW) { window.addEventListener('hashchange', fn); return; }
      const go = () => { if ((hash() || '#nu') !== cur) fn(); else if (location.hash) history.replaceState({ h: cur }, '', url(cur)); };
      window.addEventListener('hashchange', go); window.addEventListener('popstate', go);
    },
    preview: PREVIEW,
    page: AT ? AT[1] : '', // the page the address names; opened when there is no #
    version(page) { return page in VER ? VER[page] : DEF[page] || 1; },
    nuvs: NUVS,
    nuv: (v => NUVS.includes(v) ? v : NUOLD[v] || '0')(get('nh.nuv', '')),
    setNuv(id) { if (!NUVS.includes(id)) return; L.nuv = id; put('nh.nuv', id); },
    wbgs: WBGS,
    wbg: (v => WBGS.includes(v) ? v : '0')(get('nh.wbg', '')),
    setWbg(id) { if (!WBGS.includes(id)) return; L.wbg = id; put('nh.wbg', id); },
    get wayv() { const v = L.version('vagen'); return String(v <= 5 ? v : 5); }, // as text: js/way.js and js/gap.js compare it that way
    alts: (get('nh.alts', '') || (PREVIEW ? '1' : '0')) === '1',
    setAlts(on) { L.alts = !!on; put('nh.alts', on ? '1' : '0'); apply(); }
  };
  window.LOOK = L;
  apply();
})();
