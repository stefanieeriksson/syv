// js/look.js: Test mode and the things it lets us try: the look (skin, css/themes.css) and the welcome page variant.
// Runs first (js/boot.js), before the content loads, so the skin is on the page from the start. Fills window.LOOK.
// Saved in localStorage: nh.test ('1' = Test mode on), nh.skin (skin id), nh.wel (welcome variant id), nh.jobv (job page layout).
// A skin is only applied while Test mode is on; with it off everyone sees the original look.
(function () {
  const SKINS = ['original', 'tidtabell', 'nord', 'kvall'];
  const WELCOMES = ['steg', 'gosta', 'fraga', 'bro'];
  const JOBVS = ['a', 'b', 'c']; // job page layouts: original, compact (facts in a side column), story (a peek at the day first, long parts folded)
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
    const sk = L.test && L.skin !== 'original' ? L.skin : null;
    if (sk) root.dataset.skin = sk; else delete root.dataset.skin;
    if (sk && FONTS[sk]) {
      let ln = document.getElementById('skinfont');
      if (!ln) { ln = document.createElement('link'); ln.id = 'skinfont'; ln.rel = 'stylesheet'; document.head.appendChild(ln); }
      const href = 'https://fonts.googleapis.com/css2?' + FONTS[sk] + '&display=swap';
      if (ln.href !== href) ln.href = href;
    }
  };
  const L = {
    skins: SKINS,
    welcomes: WELCOMES,
    jobvs: JOBVS,
    jobv: JOBVS.includes(get('nh.jobv', '')) ? get('nh.jobv', '') : 'a',
    setJobv(id) { if (!JOBVS.includes(id)) return; L.jobv = id; put('nh.jobv', id); },
    shownJobv() { return L.test ? L.jobv : 'a'; },
    test: get('nh.test', '') === '1',
    skin: SKINS.includes(get('nh.skin', '')) ? get('nh.skin', '') : 'original',
    welcome: WELCOMES.includes(get('nh.wel', '')) ? get('nh.wel', '') : 'steg',
    setTest(on) { L.test = !!on; put('nh.test', on ? '1' : null); apply(); },
    setSkin(id) { if (!SKINS.includes(id)) return; L.skin = id; put('nh.skin', id); apply(); },
    setWelcome(id) { if (!WELCOMES.includes(id)) return; L.welcome = id; put('nh.wel', id); },
    // The welcome variant players see: the picked one in Test mode, otherwise the first.
    shownWelcome() { return L.test ? L.welcome : WELCOMES[0]; }
  };
  window.LOOK = L;
  apply();
})();
