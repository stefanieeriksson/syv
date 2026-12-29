// js/boot.js: starts Framtidskompassen: reads the content/ files (js/content.js), then loads the scripts below in order.
// Classic scripts, no modules, no build step: every file's top-level names (window.NS, window.ART, window.GAMES ...)
// are shared. A new script goes in SCRIPTS at the right place, and in ARCHITECTURE.md.
// Paths start with / because a version has a deeper address (/familjer/v2).
// The page must be served over http (tools/serve.sh locally, Netlify live): opened as file:// the browser refuses
// to fetch the content files.
(function () {
  const SCRIPTS = [
    'analytics.js', // window.pageView: every view, day and taster becomes a Google Analytics page view (live site only)
    'art/art.js', // window.ART: scenes, icons, gull, buildings, and the job stickers from window.STICKERS
    'games/games.js', // window.GAMES: taster engines
    'games/more.js', // more taster engines (check, body, rehab, floorplan, data, post), added to window.GAMES
    'gap.js', // window.gapView: Vägen dit (grades against real admission cut-offs); app.js draws it
    'yh.js', // window.yhView: the YH programmes, a tab in Vägen dit (version 1)
    'way.js', // window.wayView: Vägen dit versions 1 to 3 (tabs, one list, entry requirements); app.js draws it
    'nu0.js', // window.nu0View: Kompass 0d, 0e, 0f, new takes on 0 with the compass hexagon and the gull; called by nu.js
    'nu.js', // window.nuView: Kompass versions 3, 3a, 3b, 3c (your wall) and 999 (an old try, kept as a reference); app.js draws 0, 0a, 0b, 0c
    'summary.js', // window.overSum: "Du, så här långt" at the top of Översikt 2; app.js draws it
    'jobtop.js', // window.jobVer: the middle of the job page, three layouts (/jobb/v1, v2, v4; 4 is the default); app.js draws it
    'nextdoor.js', // window.nextDoor: the job page's neighbours, a filter and a list; app.js draws it
    'families.js', // window.famVer: Yrkesfamiljer for phones, versions on their own address (/familjer/v2, v4, v5, v6); app.js draws it
    'app.js' // the app itself; starts as soon as it runs
  ];
  const add = (src, onload) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = false; // downloaded in parallel, run strictly in list order
    if (onload) s.onload = onload;
    s.onerror = () => console.error('Could not load ' + src);
    document.body.appendChild(s);
  };
  // Reads one file under content/: parsed JSON for .json, text for anything else (the .svg stickers).
  const read = p =>
    fetch('/content/' + p).then(r => {
      if (!r.ok) throw new Error('content/' + p + ': ' + r.status + ' ' + r.statusText);
      return r.text().then(t => {
        if (!p.endsWith('.json')) return t;
        try { return JSON.parse(t); } catch (e) { throw new Error('content/' + p + ' is not valid JSON: ' + e.message); }
      });
    });
  const fail = e => {
    console.error(e);
    const v = document.getElementById('view');
    if (v) v.textContent = 'Could not load the content: ' + e.message;
  };
  add('/js/look.js'); // window.LOOK: the display alternatives and the versions by address; first, so hidden pickers never flash
  add('/js/content.js', () => {
    window.NH_CONTENT.build(read).then(c => {
      window.NS = c.NS;
      window.STICKERS = c.stickers;
      SCRIPTS.forEach(p => add('/js/' + p));
    }).catch(fail);
  });
})();
