// js/look.js: the display alternatives we are trying out: the look (skin, css/themes.css), the welcome page variant and the job page layout.
// Runs first (js/boot.js), before the content loads, so the skin is on the page from the start. Fills window.LOOK.
// Saved in localStorage: nh.alts ('1' / '0' = the A B C D / 1 2 3 pickers are shown / hidden; not set: shown on the preview and locally, hidden on the live site), nh.skin (skin id),
// nh.wel (welcome variant id), nh.jobv (job page layout), nh.nuv (Kompass page variant), nh.topv (Översikt), nh.wayv (Vägen dit). What is picked always applies; hiding the pickers keeps it.
// (nh.test, the old Test mode switch, and nh.famv, the Yrkesfamiljer version, are retired: nothing reads them.)
(function () {
  const SKINS = ['original', 'tidtabell', 'nord', 'kvall'];
  // welcome page: shown as 1 3a 3b 3c 4 (WELLAB). 2 (gosta, the gull talks) was dropped; 3a/3b/3c are the one-question page as
  // cards: plain cards, with the gull, and a fanned hand of cards.
  const WELCOMES = ['steg', 'fraga', 'fragb', 'fragc', 'bro'];
  const WELLAB = { steg: '1', fraga: '3a', fragb: '3b', fragc: '3c', bro: '4' };
  const JOBVS = ['a', 'b', 'c']; // job page layouts: original, compact (facts in a side column), story (a peek at the day first, long parts folded)
  // Kompass page (js/nu.js): 0 the step-by-step original; your wall 3d (polished), 3e (step by step), 3f (3e with the board
  // as a profile). Dropped versions keep their number free (1, 2, 3a, 3b, 3c, 4, 4a to 4d); a saved dropped one falls back.
  const NUVS = ['0', '3d', '3e', '3f'];
  const NUOLD = { '1': '0', '2': '0', '3': '3d', '3a': '3d', '3b': '3d', '3c': '3d', '4': '0', '4a': '0', '4b': '0', '4c': '0', '4d': '0' };
  const WAYVS = ['0', '1', '2', '3', '4', '5']; // Vägen dit: 0 University only, 1 University and YH in two tabs, 2 one combined list, 3 combined with entry requirements, 4 3 with a sort per score and YH by what it asks for, 5 (default) 4 with the YH filter folded
  const TOPVS = ['0', '1']; // Översikt (was Topplistan): 0 the old list, 1 grouped, with area toggles and stars
  // Each skin's fonts (Google Fonts), loaded only when the skin is picked.
  const FONTS = {
    tidtabell: 'family=Schibsted+Grotesk:wght@400..800',
    nord: 'family=Familjen+Grotesk:wght@500..700&family=Hanken+Grotesk:wght@400..700',
    kvall: 'family=Albert+Sans:wght@400..800'
  };
  const get = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
  const put = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  const apply = () => {
    const root = document.documentElement;
    const sk = L.skin !== 'original' ? L.skin : null;
    if (sk) root.dataset.skin = sk; else delete root.dataset.skin;
    if (L.alts) delete root.dataset.noalts; else root.dataset.noalts = '';
    if (sk && FONTS[sk]) {
      let ln = document.getElementById('skinfont');
      if (!ln) { ln = document.createElement('link'); ln.id = 'skinfont'; ln.rel = 'stylesheet'; document.head.appendChild(ln); }
      const href = 'https://fonts.googleapis.com/css2?' + FONTS[sk] + '&display=swap';
      if (ln.href !== href) ln.href = href;
    }
  };
  const PREVIEW = /^(preview--|localhost$|127\.0\.0\.1$)/.test(location.hostname); // the preview site or a local copy, not the live site
  // A version of a page has its own address, /<page>/v<number> (/familjer/v2). Only on the preview and locally: the live site shows version 1.
  const AT = PREVIEW && /^\/([a-z]+)(?:\/v(\d+))?\/?$/.exec(location.pathname);
  const L = {
    preview: PREVIEW,
    page: AT ? AT[1] : '', // the page the address names; opened when there is no #
    version(page) { return AT && AT[1] === page ? +(AT[2] || 1) : 1; },
    skins: SKINS,
    welcomes: WELCOMES,
    welLab: WELLAB,
    jobvs: JOBVS,
    jobv: JOBVS.includes(get('nh.jobv', '')) ? get('nh.jobv', '') : 'a',
    setJobv(id) { if (!JOBVS.includes(id)) return; L.jobv = id; put('nh.jobv', id); },
    shownJobv() { return L.jobv; },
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
    skin: SKINS.includes(get('nh.skin', '')) ? get('nh.skin', '') : 'original',
    welcome: WELCOMES.includes(get('nh.wel', '')) ? get('nh.wel', '') : 'steg',
    setAlts(on) { L.alts = !!on; put('nh.alts', on ? '1' : '0'); apply(); },
    setSkin(id) { if (!SKINS.includes(id)) return; L.skin = id; put('nh.skin', id); apply(); },
    setWelcome(id) { if (!WELCOMES.includes(id)) return; L.welcome = id; put('nh.wel', id); },
    shownWelcome() { return L.welcome; }
  };
  window.LOOK = L;
  apply();
})();
