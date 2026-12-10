// js/boot.js: starts Nästa Hållplats by loading the scripts below, in this order (later files use earlier ones).
// Classic scripts, no modules, no build step: every file's top-level names (window.NS, window.ART, window.GAMES, B …)
// are shared. A new script goes in SCRIPTS at the right place, and in ARCHITECTURE.md.
(function () {
  const SCRIPTS = [
    'content/data.js', // window.NS and B(sv, en): sectors, stations, jobs, neighbours, hobbies, workplaces …
    'content/days.js', // NS.days and NS.tasters
    'art/art.js', // window.ART: stickers, scenes, icons, gull, buildings
    'games/games.js', // window.GAMES: taster engines
    'app.js' // the app itself; starts as soon as it runs
  ];
  // async = false: the browser downloads them in parallel but runs them strictly in list order.
  SCRIPTS.forEach(p => {
    const s = document.createElement('script');
    s.src = 'js/' + p;
    s.async = false;
    s.onerror = () => console.error('Could not load js/' + p);
    document.body.appendChild(s);
  });
})();
