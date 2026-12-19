// js/look.js: the display alternatives we are trying out: the look (skin, css/themes.css), the welcome page variant and the job page layout.
// Runs first (js/boot.js), before the content loads, so the skin is on the page from the start. Fills window.LOOK.
// Saved in localStorage: nh.alts ('0' = the A B C D / 1 2 3 pickers are hidden; shown by default), nh.skin (skin id),
// nh.wel (welcome variant id), nh.jobv (job page layout), nh.nuv (Kompass page variant). What is picked always applies; hiding the pickers keeps it.
// (nh.test, the old Test mode switch, is retired: nothing reads it.)
(function () {
  const SKINS = ['original', 'tidtabell', 'nord', 'kvall'];
  const WELCOMES = ['steg', 'gosta', 'fraga', 'bro'];
  const JOBVS = ['a', 'b', 'c']; // job page layouts: original, compact (facts in a side column), story (a peek at the day first, long parts folded)
  const NUVS = ['0', '1', '2', '3', '4']; // Kompass page: 0 the step-by-step original, 1 Wrapped, 2 chat with the gull, 3 your wall, 4 character builder (js/nu.js)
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
  const L = {
    skins: SKINS,
    welcomes: WELCOMES,
    jobvs: JOBVS,
    jobv: JOBVS.includes(get('nh.jobv', '')) ? get('nh.jobv', '') : 'a',
    setJobv(id) { if (!JOBVS.includes(id)) return; L.jobv = id; put('nh.jobv', id); },
    shownJobv() { return L.jobv; },
    nuvs: NUVS,
    nuv: NUVS.includes(get('nh.nuv', '')) ? get('nh.nuv', '') : '0',
    setNuv(id) { if (!NUVS.includes(id)) return; L.nuv = id; put('nh.nuv', id); },
    alts: get('nh.alts', '') !== '0',
    skin: SKINS.includes(get('nh.skin', '')) ? get('nh.skin', '') : 'original',
    welcome: WELCOMES.includes(get('nh.wel', '')) ? get('nh.wel', '') : 'steg',
    setAlts(on) { L.alts = !!on; put('nh.alts', on ? null : '0'); apply(); },
    setSkin(id) { if (!SKINS.includes(id)) return; L.skin = id; put('nh.skin', id); apply(); },
    setWelcome(id) { if (!WELCOMES.includes(id)) return; L.welcome = id; put('nh.wel', id); },
    shownWelcome() { return L.welcome; }
  };
  window.LOOK = L;
  apply();
})();
