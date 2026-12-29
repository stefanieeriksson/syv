// brand/brand.js: the brand board (/brand): every kind of interactive element, how each page draws it, and one look to unify on (a page's, Design me or none).
// The samples are the game's own markup with the game's own CSS, so they look exactly as on the page. The choices live in js/unify.js (window.UNIFY), saved per browser.
(function () {
  const U = window.UNIFY;
  const $ = (s, el) => (el || document).querySelector(s), $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const svg = d => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHECK = svg('M5 12.5l4.5 4.5L19 7.5'), PLUS = svg('M12 5v14M5 12h14'), LEFT = svg('M15 5l-7 7 7 7'), RIGHT = svg('M9 5l7 7-7 7'), STAR = svg('M12 4l2.4 5 5.4.7-4 3.8 1 5.4L12 16.3 7.2 18.9l1-5.4-4-3.8 5.4-.7z');
  const TH = (c, s, xs) => '<span class="th' + (xs ? ' xs' : '') + '" style="--sc:' + c + '"><b style="color:#fff;font:800 ' + (xs ? 11 : 15) + 'px Figtree">' + s + '</b></span>';
  const RED = '#ff5a4e', BLUE = '#2f6bff', GREEN = '#14b37d';
  const APP = '#f3f5fa', JOB = '#ececee', WHITE = '#ffffff';
  const MODAL = 'position:static;inset:auto;display:block;background:none;padding:0;z-index:auto';

  // Each page's version of each element. id: used in the JSON; page: where it is; wrap: the classes the page's CSS needs around it; bg: the page behind it.
  // data-n marks the element, data-p the element when picked (data-c container, data-e/d/c empty/done/current, data-off/on switch tracks). fix: values the page sets that can't be read.
  const V = {
    tabs: [
      { id: 'explore', page: 'Utforska', what: 'Job families / Swipe', html: '<nav class="xtabs"><a data-p aria-current="page">Job families</a><a data-n>Swipe (Yes or no)</a></nav>' }
    ],
    steps: [
      { id: 'kompass0', page: 'Kompass 0', what: 'The four steps', html: '<ol class="nusteps"><li><button type="button" data-p aria-current="step"><span class="nn">1</span><span class="nt"><b>How you think</b><small>4 of 8</small></span></button></li><li><button type="button" class="done" data-n><span class="nn">' + CHECK + '</span><span class="nt"><b>Free time</b><small>7 picked</small></span></button></li><li><button type="button"><span class="nn">3</span><span class="nt"><b>Curious about</b><small>0 picked</small></span></button></li></ol>' },
      { id: 'kompass3', page: 'Kompass 3', what: 'Tabs on the wall', wrap: 'nuv3', bg: WHITE, html: '<div class="v3tabs"><button type="button" data-p aria-current="step">1 How you think</button><button type="button" data-n>2 Free time</button><button type="button">3 Curious about</button></div>' }
    ],
    progress: [
      { id: 'dots', page: 'Kompass 0, Kompass 3, Day', what: 'Questions and day steps', html: '<div class="prog scdots" style="width:280px"><button type="button" class="d" data-d></button><button type="button" class="d"></button><button type="button" class="c" data-c></button><i data-e></i><i></i><i></i></div>' },
      { id: 'gull', page: 'Your gull', what: 'Points to the next level', html: '<div class="xp" data-e style="width:280px"><i data-d style="width:45%"></i></div>' }
    ],
    primary: [
      { id: 'blue', page: 'Kompass 0, Day', what: 'Next', html: '<button type="button" class="btn pri" data-n>Next: free time</button>' },
      { id: 'job', page: 'Job page', what: 'Play a day', wrap: 'jp', bg: JOB, html: '<div class="jhero" style="background:none;padding:0;box-shadow:none"><div class="jtxt"><div class="cta" style="margin:0"><a class="btn big yel" data-n>Play a day as a Nurse</a></div></div></div>' },
      { id: 'yellow', page: 'Vägen dit, Name box', what: 'Yellow call to action', html: '<a class="btn yel" data-n>Don\'t know your merit rating?</a>' },
      { id: 'kompass3', page: 'Kompass 3', what: 'Next', wrap: 'nuv3', bg: WHITE, html: '<button type="button" class="v3btn" data-n>Next ' + RIGHT + '</button>' }
    ],
    secondary: [
      { id: 'white', page: 'Översikt, Vägen dit, Kompass 0, Gull, Settings', what: 'Small buttons', html: '<button type="button" class="btn sm" data-n>Rename</button> <button type="button" class="btn sm">Show all 51</button>' },
      { id: 'job', page: 'Job page', what: 'Small buttons', wrap: 'jp', bg: JOB, html: '<a class="btn sm" data-n>See every programme</a>' }
    ],
    back: [
      { id: 'kompass0', page: 'Kompass 0', what: 'Previous step', html: '<div class="nunav" style="margin:0;padding:0;border:0"><button type="button" class="btn" data-n>' + LEFT + 'How you think</button></div>' },
      { id: 'day', page: 'Day', what: 'Back to the job', html: '<a class="back" data-n>' + LEFT + 'Nurse</a>' },
      { id: 'job', page: 'Job page', what: 'Back to where you came from', wrap: 'jp', bg: JOB, html: '<a class="back" data-n>' + LEFT + 'Explore</a>' },
      { id: 'kompass3', page: 'Kompass 3', what: 'Previous question', wrap: 'nuv3', bg: WHITE, html: '<div class="v3back"><button type="button" class="v3link" data-n style="margin:0">Previous</button></div>' }
    ],
    answer: [
      { id: 'cards', page: 'Kompass 0, Day', what: 'An answer, and one picked (it turns over)', html: '<div class="choices" style="display:grid;grid-template-columns:repeat(2,minmax(0,220px));gap:10px"><button type="button" class="ch"><span class="in"><span class="fr" data-n><span class="cic">' + STAR + '</span><b>Spreadsheet every cost</b></span><span class="bk"><span class="cic">' + STAR + '</span>Order it is.</span></span></button><button type="button" class="ch picked"><span class="in"><span class="fr"><span class="cic">' + STAR + '</span><b>Run a campaign</b></span><span class="bk" data-p><span class="cic">' + STAR + '</span>You like getting people going.</span></span></button></div>' },
      { id: 'welcome', page: 'Welcome', what: 'Three answers as rows', bg: WHITE, html: '<div class="wcards" style="max-width:420px"><button type="button" class="wcard" data-n><span class="wci">' + STAR + '</span><b>No idea, honestly</b><span class="wct">We start with how you think.</span>' + RIGHT + '</button></div>' }
    ],
    several: [
      { id: 'kompass0', page: 'Kompass 0', what: 'Hobbies and topics, a tick box each', wrap: 'nuhob', ws: 'columns:auto', html: '<div class="hchips" style="max-width:260px"><button type="button" class="hchip" data-p aria-pressed="true">' + CHECK + '<span>Watching YouTube</span></button><button type="button" class="hchip" data-n aria-pressed="false">' + PLUS + '<span>Gaming</span></button></div>' },
      { id: 'kompass3', page: 'Kompass 3', what: 'Stickers', wrap: 'nuv3', bg: WHITE, html: '<div class="v3tray" style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="v3stk" data-p aria-pressed="true">Watching YouTube</button><button type="button" class="v3stk" data-n aria-pressed="false">Gaming</button></div>' }
    ],
    one: [
      { id: 'kompass0', page: 'Kompass 0', what: 'Later on', wrap: 'nufut', html: '<div class="chips"><button type="button" class="chip pk on" data-p>Northern Sweden</button><button type="button" class="chip pk" data-n>Stockholm</button></div>' },
      { id: 'kompass3', page: 'Kompass 3', what: 'Later on', wrap: 'nuv3', bg: WHITE, html: '<div class="v3opts"><button type="button" data-p aria-pressed="true">Close to home</button><button type="button" data-n aria-pressed="false">Anywhere</button></div>' },
      { id: 'gull', page: 'Your gull', what: 'What the gull wears', html: '<div class="ward"><button type="button" data-p aria-pressed="true">Stolen prawn sandwich</button><button type="button" data-n aria-pressed="false">Sunglasses</button></div>' }
    ],
    status: [
      { id: 'blue', page: 'Översikt, Vägen dit', what: 'Status and region', wrap: 't1bar', ws: 'margin:0', html: '<div class="chips"><button type="button" class="chip pk on" data-p>All <small>86</small></button><button type="button" class="chip pk" data-n>★ Starred <small>3</small></button></div>' },
      { id: 'job', page: 'Job page', what: 'What the neighbours share', wrap: 'jp', bg: JOB, html: '<div class="nxf" style="margin:0"><span>Shared</span><button type="button" data-p aria-pressed="true">Any 8</button><button type="button" data-n aria-pressed="false">Training 3</button></div>' }
    ],
    area: [
      { id: 'pills', page: 'Översikt', what: 'Areas, picked in the area\'s colour', fix: { pbg: 'area', pbd: 'area' }, html: '<div class="t1areas"><button type="button" data-n aria-pressed="false" style="--sc:' + BLUE + '"><i></i>Tech and engineering</button><button type="button" data-p aria-pressed="true" style="--sc:' + RED + '"><i></i>Health and care</button></div>' },
      { id: 'families', page: 'Job families', what: 'Areas that unfold, open in a light area colour', fix: { pbg: 'tint' }, html: '<div class="famleg" style="max-width:300px;max-height:none;overflow:visible"><div class="farea" style="--sc:' + BLUE + '"><button type="button" data-n aria-expanded="false"><i></i><b>Tech and engineering</b><small>2/7</small></button></div><div class="farea on" style="--sc:' + RED + '"><button type="button" data-p aria-expanded="true"><i></i><b>Health and care</b><small>0/9</small></button></div></div>' }
    ],
    seg: [
      { id: 'blue', page: 'Översikt, Vägen dit, Settings', what: 'Sort, view, language', html: '<div class="seg" data-c style="display:inline-flex"><button type="button" data-p aria-pressed="true">Interest</button><button type="button" data-n aria-pressed="false">Area</button><button type="button" aria-pressed="false">Education</button></div>' }
    ],
    dropdown: [
      { id: 'vagen', page: 'Vägen dit', what: 'Area and job', wrap: 'gsel', html: '<select data-n><option>All areas</option><option>Health and care</option></select>' }
    ],
    search: [
      { id: 'vagen', page: 'Vägen dit', what: 'Find a job or programme', wrap: 'gsel', html: '<div class="gq" style="max-width:320px"><input data-n type="text" placeholder="Search a job or programme"></div>' }
    ],
    text: [
      { id: 'name', page: 'Name box', what: 'The gull\'s name', wrap: 'modal', ws: MODAL, bg: WHITE, html: '<input data-n type="text" value="Gösta" style="max-width:320px">' }
    ],
    range: [
      { id: 'vagen', page: 'Vägen dit', what: 'Merit rating and entrance exam (the browser draws it)', fix: { r: 999, bw: 0, bd: 'transparent', tr: '#d6d9e1', mk: '#2c62e3', kn: '#2c62e3' }, html: '<input type="range" data-n min="10" max="22.5" step="0.1" value="17.5" style="width:280px">' }
    ],
    switch: [
      { id: 'families', page: 'Job families', what: 'Only playable ones', html: '<label class="fpl"><input type="checkbox" checked data-on> Only playable ones</label> &nbsp; <label class="fpl"><input type="checkbox" data-off> Off</label>' },
      { id: 'settings', page: 'Settings', what: 'Show display alternatives', html: '<label class="tmode" style="margin:0;max-width:340px"><input type="checkbox" checked><span class="sw" data-on></span><span><b>Show display alternatives</b><small>On</small></span></label><label class="tmode" style="margin:8px 0 0;max-width:340px"><input type="checkbox"><span class="sw" data-off></span><span><b>Off</b></span></label>' }
    ],
    star: [
      { id: 'round', page: 'Översikt, Vägen dit', what: 'Star a job or programme', html: '<button type="button" class="pinb" data-p aria-pressed="true">★</button> <button type="button" class="pinb" data-n aria-pressed="false">☆</button>' },
      { id: 'job', page: 'Job page', what: 'Star it, in the hero', wrap: 'jp', bg: JOB, html: '<div class="jhero" style="background:none;padding:0;box-shadow:none"><div class="chips" style="margin:0"><button type="button" class="pinb lab" data-p aria-pressed="true">★<span>Starred</span></button><button type="button" class="pinb lab" data-n aria-pressed="false">☆<span>Star it</span></button></div></div>' }
    ],
    rows: [
      { id: 'overview', page: 'Översikt', what: 'Your matches', html: '<ul class="t1list" style="list-style:none;margin:0;padding:0;display:block;max-width:420px"><li class="t1row" style="display:block;--sc:' + RED + '"><a class="orow" data-n>' + TH(RED, 'DR', 1) + '<span class="ot"><b>Doctor</b><small>Physician</small></span><span class="ofit"><b>64%</b><span class="tr"><i style="width:64%"></i></span></span></a></li></ul>' },
      { id: 'neighbours', page: 'Job page, neighbours', what: 'Next door to', wrap: 'jp', bg: JOB, html: '<div class="nxl" style="max-width:520px"><a data-n>' + TH(RED, 'RN') + '<span><b>Radiography nurse</b><small>Pictures of the inside</small></span></a></div>' },
      { id: 'pivots', page: 'Job page, other doors', what: 'Same training, other doors', wrap: 'jp', bg: JOB, html: '<div class="pvrows" style="background:#fff;padding:6px;max-width:360px"><a class="pv" data-n>' + TH(RED, 'AN') + '<span class="pvt"><b>Ambulance nurse</b><small>One year extra</small></span></a></div>' },
      { id: 'kompass0', page: 'Kompass 0', what: 'Best jobs so far, at the side', html: '<ol class="nujobs" style="max-width:300px"><li><a data-n>' + TH(BLUE, 'UX', 1) + '<span>UX researcher</span><small>68%</small></a></li></ol>' },
      { id: 'gull', page: 'Your gull', what: 'Top list', html: '<ul class="toplist" style="max-width:300px"><li><a data-n>' + TH(BLUE, 'UX', 1) + '<b>UX researcher</b><small>68%</small></a></li></ul>' },
      { id: 'families', page: 'Job families', what: 'Jobs in an open area', html: '<div class="farea on" style="--sc:' + GREEN + ';max-width:280px"><ul style="margin:0"><li><a data-n>' + TH(GREEN, 'TE', 1) + '<span>Teacher</span></a></li></ul></div>' }
    ],
    fold: [
      { id: 'programme', page: 'Vägen dit, programmes', what: 'A programme row', html: '<div class="wyr" style="grid-template-columns:minmax(0,1fr);max-width:460px"><details><summary data-n style="grid-template-columns:minmax(0,1fr) 12px"><span class="wyn"><b>Digital design</b><small>Malmö universitet</small></span></summary></details></div>' },
      { id: 'yh', page: 'Vägen dit, YH', what: 'What does YH ask for?', wrap: 'gfil', html: '<details class="wyfold"><summary data-n>What does YH ask for?</summary></details>' },
      { id: 'job', page: 'Job page', what: 'About the figures', wrap: 'jp', bg: JOB, html: '<details class="jvsrc" style="margin:0"><summary data-n>About the figures</summary></details>' }
    ],
    links: [
      { id: 'families', page: 'Job families', what: 'Unfold all', html: '<button type="button" class="famall" data-n style="margin:0">Unfold all</button>' },
      { id: 'welcome', page: 'Welcome', what: 'I will look around myself', bg: WHITE, html: '<button type="button" class="wskip" data-n style="margin:0">I will look around myself</button>' },
      { id: 'job', page: 'Job page', what: 'A source', wrap: 'jp', bg: JOB, html: '<p class="jvs" style="margin:0">Check the programme on <a data-n>Studera.nu</a></p>' }
    ],
    close: [
      { id: 'welcome', page: 'Welcome', what: 'Close the welcome screen', wrap: 'modal wel', ws: MODAL, bg: WHITE, html: '<button type="button" class="wx" data-n style="position:static">×</button>' }
    ]
  };

  // Categories, for the filter at the top and the headings in the list. Every type is in exactly one.
  const CATS = [
    { id: 'buttons', name: 'Buttons', types: ['primary', 'secondary', 'back', 'close'] },
    { id: 'pills', name: 'Pills and filters', types: ['status', 'area', 'one', 'several'] },
    { id: 'choices', name: 'Choices', types: ['answer', 'seg', 'star'] },
    { id: 'nav', name: 'Navigation', types: ['tabs', 'steps', 'progress'] },
    { id: 'fields', name: 'Fields', types: ['dropdown', 'search', 'text', 'range', 'switch'] },
    { id: 'lists', name: 'Lists and links', types: ['rows', 'fold', 'links'] }
  ];
  // Filters: categories (several at a time), and the state of a type (several designs, unified). Nothing on = everything.
  const F = { cat: new Set(), state: new Set() };
  const DESIGNS = {};

  // Design me starts from one of these. Values for every part; a few kinds adjust them (see preset()).
  const PRESETS = {
    'Sharp black': { r: 6, bw: 0, bg: '#f4f4f5', fg: '#000000', bd: 'transparent', pbg: '#000000', pfg: '#ffffff', pbd: '#000000', tr: '#e4e4e7', mk: '#000000', cu: '#f5c842', kn: '#ffffff' },
    'Brand blue': { r: 10, bw: 1.5, bg: '#ffffff', fg: '#151a3d', bd: '#dde2ee', pbg: '#2c62e3', pfg: '#ffffff', pbd: '#2c62e3', tr: '#dde2ee', mk: '#2c62e3', cu: '#f5c842', kn: '#ffffff' },
    'Yellow mark': { r: 8, bw: 0, bg: '#ffffff', fg: '#000000', bd: 'transparent', pbg: '#f5c842', pfg: '#000000', pbd: '#f5c842', tr: '#e4e4e7', mk: '#f5c842', cu: '#000000', kn: '#ffffff' },
    'Soft pill': { r: 999, bw: 1, bg: '#ffffff', fg: '#151a3d', bd: '#d4d8e3', pbg: '#151a3d', pfg: '#ffffff', pbd: '#151a3d', tr: '#e6e8ef', mk: '#151a3d', cu: '#2c62e3', kn: '#ffffff' },
    'Quiet line': { r: 4, bw: 1, bg: 'transparent', fg: '#151a3d', bd: '#c3c8d4', pbg: '#ffffff', pfg: '#2c62e3', pbd: '#2c62e3', tr: '#e6e8ef', mk: '#2c62e3', cu: '#151a3d', kn: '#ffffff' }
  };
  const preset = (t, name) => {
    const p = Object.assign({}, PRESETS[name]), v = {};
    if (t.id === 'primary') { p.bg = p.pbg; p.fg = p.pfg; p.bd = p.pbd; }
    if (t.kind === 'tab') { p.bg = 'transparent'; p.pbg = name === 'Yellow mark' ? '#f5c842' : 'transparent'; p.bw = name === 'Yellow mark' ? 0 : 3; p.fg = '#55555a'; p.pfg = '#000000'; if (name === 'Brand blue' || name === 'Quiet line') p.fg = '#555e88'; }
    if (t.kind === 'seg') p.tr = name === 'Quiet line' ? 'transparent' : p.tr;
    if (t.kind === 'bar') { p.bw = 0; p.bd = 'transparent'; }
    if (t.kind === 'range') { p.kn = p.mk; p.bw = 0; }
    if (t.kind === 'link') { p.fg = name === 'Brand blue' || name === 'Quiet line' ? p.mk : '#000000'; p.bw = name === 'Yellow mark' ? 3 : 1.5; }
    if (t.kind === 'fold') { p.bg = 'transparent'; p.bw = name === 'Quiet line' ? 1 : 0; p.mk = p.fg; }
    if (t.area) { p.pbg = 'area'; p.pbd = 'area'; p.pfg = '#ffffff'; }
    U.PARTS[t.kind].forEach(k => { v[k] = p[k]; });
    return v;
  };

  const LABEL = {
    r: 'Corners', bw: 'Border', bg: 'Background', fg: 'Text', bd: 'Border colour', pbg: 'Picked background', pfg: 'Picked text', pbd: 'Picked border',
    tr: 'Track', mk: 'Marker', cu: 'Current', kn: 'Knob'
  };
  const KIND_LABEL = {
    tab: { bw: 'Underline', mk: 'Underline colour (picked)' }, seg: { tr: 'Background', bd: 'Border colour', fg: 'Text' },
    bar: { tr: 'Empty', mk: 'Done', cu: 'Current', bd: 'Outline colour', bw: 'Outline' }, sw: { tr: 'Off', mk: 'On', kn: 'Knob', bw: 'Outline', bd: 'Outline colour' },
    range: { tr: 'Track', mk: 'Filled part', kn: 'Thumb', bd: 'Thumb border' }, link: { bw: 'Underline', fg: 'Text', mk: 'Underline colour' }, fold: { mk: 'Arrow' }
  };
  const lab = (t, k) => (KIND_LABEL[t.kind] || {})[k] || LABEL[k];
  const NUM = { r: 1, bw: 1 };

  // Reading a sample's real look from the page's CSS.
  const hex = c => {
    if (!c) return null;
    let m = /rgba?\(([^)]+)\)/.exec(c), p;
    if (m) p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    else if ((m = /color\(srgb ([^)]+)\)/.exec(c))) p = m[1].split(/[ /]+/).filter(Boolean).map((x, i) => i < 3 ? Math.round(+x * 255) : +x);
    else return null;
    if (p.length > 3 && p[3] < 0.1) return 'transparent';
    return '#' + p.slice(0, 3).map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('');
  };
  const rad = s => { if (!s) return 0; if (/%/.test(s)) return parseFloat(s) >= 50 ? 999 : parseFloat(s); const n = parseFloat(s) || 0; return n >= 100 ? 999 : Math.round(n * 10) / 10; };
  const wid = s => Math.round((parseFloat(s) || 0) * 10) / 10;
  const read = (t, root) => {
    const g = (sel, pseudo) => { const el = $(sel, root); return el ? getComputedStyle(el, pseudo || null) : null; };
    const n = g('[data-n]'), p = g('[data-p]'), v = {};
    const box = (s, pre) => { if (!s) return; v[pre + 'bg'] = hex(s.backgroundColor); v[pre + 'fg'] = hex(s.color); v[pre + 'bd'] = parseFloat(s.borderTopWidth) ? hex(s.borderTopColor) : 'transparent'; };
    switch (t.kind) {
      case 'box': case 'pick':
        if (n) { v.r = rad(n.borderTopLeftRadius); v.bw = wid(n.borderTopWidth); box(n, ''); }
        if (t.kind === 'pick') box(p, 'p');
        break;
      case 'tab':
        if (n) { v.r = rad(n.borderTopLeftRadius); v.bg = hex(n.backgroundColor); v.fg = hex(n.color); }
        if (p) { v.pbg = hex(p.backgroundColor); v.pfg = hex(p.color); v.bw = wid(p.borderBottomWidth); v.mk = hex(p.borderBottomColor); }
        break;
      case 'seg': { const c = g('[data-c]'); if (c) { v.tr = hex(c.backgroundColor); v.bw = wid(c.borderTopWidth); v.bd = hex(c.borderTopColor); } if (n) { v.r = rad(n.borderTopLeftRadius); v.fg = hex(n.color); } if (p) { v.pbg = hex(p.backgroundColor); v.pfg = hex(p.color); } break; }
      case 'bar': { const e = g('[data-e]'), d = g('[data-d]'), c = g('[data-c]'); v.r = e ? rad(e.borderTopLeftRadius) : 0; v.bw = 0; v.bd = 'transparent'; v.tr = e && hex(e.backgroundColor); v.mk = d && hex(d.backgroundColor); v.cu = c ? hex(c.backgroundColor) : null; break; }
      case 'sw': { const off = g('[data-off]'), on = g('[data-on]'), k = g('[data-on]', '::after'); v.r = off ? rad(off.borderTopLeftRadius) : 999; v.bw = 0; v.bd = 'transparent'; v.tr = off && hex(off.backgroundColor); v.mk = on && hex(on.backgroundColor); v.kn = k && hex(k.backgroundColor); break; }
      case 'link': if (n) { v.fg = hex(n.color); const none = !/underline/.test(n.textDecorationLine); v.mk = hex(n.textDecorationColor) || v.fg; v.bw = none ? 0 : (parseFloat(n.textDecorationThickness) || 1); } break;
      case 'fold': if (n) { v.r = rad(n.borderTopLeftRadius); v.bw = wid(n.borderTopWidth); box(n, ''); const a = g('[data-n]', '::after'); v.mk = a && a.content !== 'none' && parseFloat(a.borderRightWidth) ? hex(a.borderRightColor) : v.fg; } break;
    }
    return v;
  };

  // State: the saved choices, plus what each variant reads as.
  let st = U.load();
  const READ = {};
  const T = id => U.BY[id];
  const ent = id => (st.types[id] = st.types[id] || { on: null, values: null, me: null });
  const varOf = (id, vid) => (V[id] || []).find(x => x.id === vid);
  const valsOf = (id, vid) => {
    const x = varOf(id, vid); if (!x) return null;
    const out = {};
    U.PARTS[T(id).kind].forEach(k => { const a = (x.fix || {})[k], b = (READ[id] || {})[vid] && READ[id][vid][k]; out[k] = a != null ? a : b != null ? b : null; });
    return out;
  };
  const persist = () => { U.save(st); paintMe(); };

  // Markup
  const sample = (x, attrs) => '<div class="b-p"' + (attrs || '') + (x.ws ? '' : '') + '>' + (x.wrap ? '<div class="' + x.wrap + '"' + (x.ws ? ' style="' + x.ws + '"' : '') + '>' + x.html + '</div>' : x.html) + '</div>';
  const swatches = (t, v) => U.PARTS[t.kind].map(k => {
    const val = v[k];
    if (NUM[k]) return '<span class="b-num" title="' + esc(lab(t, k)) + '">' + (k === 'r' ? (val >= 999 ? 'round' : (val == null ? 'not set' : val + 'px')) + ' corners' : (val == null ? 'not set' : val + 'px') + ' ' + (t.kind === 'tab' || t.kind === 'link' ? 'underline' : 'border')) + '</span>';
    const c = val == null ? null : val === 'transparent' ? 'none' : val;
    return '<span class="b-sw' + (c === 'none' ? ' no' : '') + '" title="' + esc(lab(t, k) + ': ' + (val == null ? 'not set on this page' : val)) + '" style="--c:' + (c && c !== 'none' ? (c === 'area' ? '#ff5a4e' : c === 'tint' ? '#ffe3e1' : c) : 'transparent') + '"></span>';
  }).join('');
  const status = id => { const e = st.types[id]; if (!e || !e.on) return 'Each page as it is'; if (e.on === 'me') return 'Unified on Design me'; const x = varOf(id, e.on); return 'Unified on ' + (x ? x.page : e.on); };

  const colourRow = (t, k) => '<div class="b-crow" data-k="' + k + '"><span>' + esc(lab(t, k)) + '</span><input class="bx" type="color" aria-label="' + esc(lab(t, k)) + '"><input class="bx b-hex" type="text" maxlength="7" spellcheck="false" autocomplete="off" aria-label="' + esc(lab(t, k)) + ', hex"><button type="button" class="b-t" data-none aria-pressed="false">None</button>' + (t.area && /^(pbg|pbd|bg|bd)$/.test(k) ? '<button type="button" class="b-t" data-area="area" aria-pressed="false">Area colour</button><button type="button" class="b-t" data-area="tint" aria-pressed="false">Light area</button>' : '') + '</div>';
  const numRow = (t, k) => '<div class="b-nrow" data-k="' + k + '"><span>' + esc(lab(t, k)) + '</span><input class="bx" type="range" min="0" max="' + (k === 'r' ? 24 : 6) + '" step="' + (k === 'r' ? 1 : 0.5) + '" aria-label="' + esc(lab(t, k)) + '"><output></output>' + (k === 'r' ? '<button type="button" class="b-t" data-round aria-pressed="false">Round</button>' : '') + '</div>';

  const fold = t => {
    const vs = V[t.id] || [];
    return '<details class="b-f" data-t="' + t.id + '" id="t-' + t.id + '"><summary class="bx"><b>' + esc(t.name) + '</b><span class="b-st"></span><span class="b-pg"></span></summary><div class="b-body">' +
      '<div class="b-on" role="group" aria-label="Unify ' + esc(t.name) + ' on"><span class="b-lab">Unify on</span><button type="button" data-on="">None, each page as it is</button>' + vs.map(x => '<button type="button" data-on="' + x.id + '">' + esc(x.page) + '</button>').join('') + '<button type="button" data-on="me">Design me</button></div>' +
      '<h3 class="b-h">How each page draws it</h3><div class="b-vars">' + vs.map(x => '<figure class="b-v" data-v="' + x.id + '"><figcaption><b>' + esc(x.page) + '</b><small>' + esc(x.what) + '</small></figcaption><div class="b-s bv" style="background:' + (x.bg || APP) + '">' + sample(x) + '</div><div class="b-vf"><span class="b-sws"></span><button type="button" class="b-l" data-edit="' + x.id + '">Start Design me from this</button></div></figure>').join('') + '</div>' +
      '<section class="b-me"><h3 class="b-h">Design me</h3><div class="b-mg"><div class="b-ctl"><div class="b-pre"><span class="b-lab">Presets</span>' + Object.keys(PRESETS).map(n => '<button type="button" class="b-t" data-pre="' + esc(n) + '">' + esc(n) + '</button>').join('') + '</div>' +
      U.PARTS[t.kind].map(k => NUM[k] ? numRow(t, k) : colourRow(t, k)).join('') + '<button type="button" class="b-go" data-on="me">Unify on Design me</button></div>' +
      '<div class="b-mes bv bme" data-t="' + t.id + '">' + vs.map(x => '<div class="b-ms" style="background:' + (x.bg || APP) + '"><small>' + esc(x.page) + '</small>' + sample(x) + '</div>').join('') + '</div></div></section>' +
      '</div></details>';
  };

  const fmtNote = () => {
    const kinds = {};
    U.TYPES.forEach(t => { (kinds[t.kind] = kinds[t.kind] || []).push(t.id); });
    return '<details class="b-fmt"><summary class="bx">The JSON format (for Gemini, or anyone writing a file to import)</summary><div class="b-fb">' +
      '<p>Export gives a file like this; Import takes the same shape. Only <code>types</code> is read; <code>variants</code> in an export is there to show what each page uses now.</p>' +
      '<pre>{\n  "format": "' + U.FORMAT + '",\n  "types": {\n    "primary": { "on": "me", "me": { "r": 10, "bw": 0, "bg": "#000000", "fg": "#ffffff", "bd": "transparent" } },\n    "status":  { "on": "job" },\n    "tabs":    { "on": null }\n  }\n}</pre>' +
      '<p><b>on</b>: <code>null</code> keeps each page as it is, a page\'s id (listed below) unifies on that page\'s look, <code>"me"</code> unifies on the <b>me</b> values. <b>values</b> is optional: if it is there it is what gets applied.</p>' +
      '<p><b>Values</b>: <code>r</code> corners in px (999 = fully round), <code>bw</code> border or underline in px, colours as <code>"#rrggbb"</code> or <code>"transparent"</code>; on area filters also <code>"area"</code> (the area\'s colour) and <code>"tint"</code> (a light area colour). ' +
      'bg background, fg text, bd border, pbg / pfg / pbd the same when picked, tr track or empty, mk marker (underline, done, on, filled part, arrow), cu current step, kn knob or thumb.</p>' +
      '<table><thead><tr><th>Type</th><th>Values it takes</th><th>Page ids for "on"</th></tr></thead><tbody>' +
      U.TYPES.map(t => '<tr><td><code>' + t.id + '</code> ' + esc(t.name) + '</td><td><code>' + U.PARTS[t.kind].join(' ') + '</code></td><td>' + (V[t.id] || []).map(x => '<code>' + x.id + '</code> ' + esc(x.page)).join('<br>') + '</td></tr>').join('') + '</tbody></table></div></details>';
  };

  // Paint state into the page
  const paintFold = id => {
    const t = T(id), f = $('#t-' + id), e = ent(id); if (!f) return;
    $('.b-st', f).textContent = status(id);
    const n = DESIGNS[id] || 0, pg = (V[id] || []).length;
    $('.b-pg', f).textContent = n + (n === 1 ? ' design' : ' different designs') + (pg > n ? ' in ' + pg + ' places' : '');
    f.classList.toggle('many', n > 1);
    f.classList.toggle('uni', !!e.on);
    $$('.b-on [data-on]', f).forEach(b => b.setAttribute('aria-pressed', String((b.dataset.on || null) === (e.on || null))));
    $$('.b-v', f).forEach(card => { card.classList.toggle('on', e.on === card.dataset.v); $('.b-sws', card).innerHTML = swatches(t, valsOf(id, card.dataset.v) || {}); });
    $('.b-go', f).setAttribute('aria-pressed', String(e.on === 'me'));
    const me = e.me || {};
    $$('.b-crow', f).forEach(row => {
      const k = row.dataset.k, v = me[k];
      const inp = $('input[type=color]', row), hx = $('.b-hex', row), isHex = /^#[0-9a-f]{6}$/i.test(v || '');
      if (isHex) inp.value = v;
      if (hx !== document.activeElement) { hx.value = isHex ? v : ''; hx.placeholder = v === 'transparent' ? 'none' : v === 'area' ? 'area' : v === 'tint' ? 'light area' : ''; }
      hx.classList.remove('bad');
      row.classList.toggle('off', v === 'transparent' || v === 'area' || v === 'tint');
      $('[data-none]', row).setAttribute('aria-pressed', String(v === 'transparent'));
      $$('[data-area]', row).forEach(b => b.setAttribute('aria-pressed', String(v === b.dataset.area)));
    });
    $$('.b-nrow', f).forEach(row => {
      const k = row.dataset.k, v = me[k], inp = $('input', row);
      inp.value = v >= 999 ? 24 : (v == null ? 0 : v);
      $('output', row).textContent = v >= 999 ? 'round' : (v == null ? 'not set' : v + 'px');
      const rb = $('[data-round]', row); if (rb) rb.setAttribute('aria-pressed', String(v >= 999));
    });
  };
  const paintMe = () => {
    let css = '';
    U.TYPES.forEach(t => { const e = st.types[t.id]; if (e && e.me) css += U.css(t.id, e.me, '.bme[data-t=' + t.id + ']'); });
    $('#bme').textContent = css;
    $('#count').textContent = Object.values(st.types).filter(e => e && e.on).length + ' of ' + U.TYPES.length + ' unified';
  };
  const paintAll = () => { U.TYPES.forEach(t => paintFold(t.id)); paintMe(); filter(); };
  // Show the folds that pass the filters; a category heading only when something in it shows.
  const filter = () => {
    $$('.b-cat').forEach(sec => {
      let shown = 0;
      $$('.b-f', sec).forEach(f => {
        const e = st.types[f.dataset.t], states = [];
        if ((DESIGNS[f.dataset.t] || 0) > 1) states.push('many');
        if (e && e.on) states.push('uni');
        const ok = (!F.cat.size || F.cat.has(sec.dataset.c)) && (!F.state.size || states.some(x => F.state.has(x)));
        f.hidden = !ok; if (ok) shown++;
      });
      sec.hidden = !shown;
      $('.b-cn', sec).textContent = shown + (shown === 1 ? ' type' : ' types');
    });
    $$('#filt [data-fc]').forEach(b => b.setAttribute('aria-pressed', String(F.cat.has(b.dataset.fc))));
    $$('#filt [data-fs]').forEach(b => b.setAttribute('aria-pressed', String(F.state.has(b.dataset.fs))));
    $('#fnone').hidden = !F.cat.size && !F.state.size;
    const vis = $$('.b-f').filter(f => !f.hidden);
    $('#fcount').textContent = 'Showing ' + vis.length + ' of ' + U.TYPES.length;
    $('#empty').hidden = !!vis.length;
  };
  const filterBar = () => '<div class="b-fg"><span class="b-lab">Category</span>' + CATS.map(c => '<button type="button" class="b-t" data-fc="' + c.id + '" aria-pressed="false">' + esc(c.name) + ' <small>' + c.types.length + '</small></button>').join('') + '</div>' +
    '<div class="b-fg"><span class="b-lab">Styling</span><button type="button" class="b-t" data-fs="many" aria-pressed="false">Several designs</button><button type="button" class="b-t" data-fs="uni" aria-pressed="false">Unified</button>' +
    '<button type="button" class="b-l" id="fnone" hidden>Clear filters</button><span class="b-fcount" id="fcount"></span></div>';

  const readAll = () => U.TYPES.forEach(t => { READ[t.id] = {}; $$('#t-' + t.id + ' .b-v').forEach(card => { READ[t.id][card.dataset.v] = read(t, $('.b-s', card)); }); });

  // Actions
  const setOn = (id, on) => {
    const e = ent(id);
    e.on = on || null;
    if (!e.on) e.values = null;
    else if (e.on === 'me') { if (!e.me) e.me = valsOf(id, V[id][0].id); e.values = Object.assign({}, e.me); }
    else e.values = valsOf(id, e.on);
    persist(); paintFold(id);
  };
  const setMe = (id, k, val) => {
    const e = ent(id);
    if (!e.me) e.me = valsOf(id, V[id][0].id);
    e.me[k] = val;
    if (e.on === 'me') e.values = Object.assign({}, e.me);
    persist(); paintFold(id);
  };

  document.addEventListener('click', ev => {
    const f = ev.target.closest('.b-f'), id = f && f.dataset.t;
    const on = ev.target.closest('[data-on]');
    if (on && f) { setOn(id, on.dataset.on); return; }
    const ed = ev.target.closest('[data-edit]');
    if (ed && f) { const e = ent(id); e.me = valsOf(id, ed.dataset.edit); if (e.on === 'me') e.values = Object.assign({}, e.me); persist(); paintFold(id); $('.b-me', f).scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return; }
    const pr = ev.target.closest('[data-pre]');
    if (pr && f) { const e = ent(id); e.me = preset(T(id), pr.dataset.pre); if (e.on === 'me') e.values = Object.assign({}, e.me); persist(); paintFold(id); return; }
    const row = ev.target.closest('.b-crow, .b-nrow');
    if (row && f) {
      const k = row.dataset.k, cur = (ent(id).me || {})[k];
      if (ev.target.closest('[data-none]')) setMe(id, k, cur === 'transparent' ? ($('input[type=color]', row).value || '#ffffff') : 'transparent');
      else if (ev.target.closest('[data-area]')) { const a = ev.target.closest('[data-area]').dataset.area; setMe(id, k, cur === a ? ($('input[type=color]', row).value || '#ffffff') : a); }
      else if (ev.target.closest('[data-round]')) setMe(id, k, cur >= 999 ? 12 : 999);
      return;
    }
    if (ev.target.closest('#exp')) exportJSON();
    else if (ev.target.closest('#imp')) { $('#dlg').showModal(); $('#ijson').focus(); }
    else if (ev.target.closest('#reset')) { if (confirm('Put every element back to each page as it is, and clear Design me?')) { st = U.empty(); persist(); paintAll(); } }
    else if (ev.target.closest('#iclose')) $('#dlg').close();
    else if (ev.target.closest('#igo')) importJSON($('#ijson').value);
    else if (ev.target.closest('[data-fc]')) { const c = ev.target.closest('[data-fc]').dataset.fc; F.cat.has(c) ? F.cat.delete(c) : F.cat.add(c); filter(); }
    else if (ev.target.closest('[data-fs]')) { const c = ev.target.closest('[data-fs]').dataset.fs; F.state.has(c) ? F.state.delete(c) : F.state.add(c); filter(); }
    else if (ev.target.closest('#fnone')) { F.cat.clear(); F.state.clear(); filter(); }
    else if (ev.target.closest('#all')) { const vis = $$('.b-f').filter(d => !d.hidden), open = !vis.every(d => d.open); vis.forEach(d => { d.open = open; }); ev.target.textContent = open ? 'Fold all' : 'Unfold all'; }
  });
  document.addEventListener('input', ev => {
    const row = ev.target.closest('.b-crow, .b-nrow'), f = ev.target.closest('.b-f');
    if (!row || !f) return;
    const k = row.dataset.k;
    if (row.classList.contains('b-nrow')) setMe(f.dataset.t, k, +ev.target.value);
    else if (ev.target.classList.contains('b-hex')) {
      // Typed or pasted hex: #rgb or #rrggbb, with or without the #. Saved as soon as it is a whole colour.
      const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(ev.target.value.trim());
      ev.target.classList.toggle('bad', !m && ev.target.value.trim() !== '');
      if (m) setMe(f.dataset.t, k, '#' + (m[1].length === 3 ? m[1].split('').map(c => c + c).join('') : m[1]).toLowerCase());
    }
    else setMe(f.dataset.t, k, ev.target.value);
  });
  document.addEventListener('focusout', ev => { if (ev.target.classList && ev.target.classList.contains('b-hex')) { const f = ev.target.closest('.b-f'); if (f) setTimeout(() => paintFold(f.dataset.t)); } });
  document.addEventListener('focusin', ev => { if (ev.target.classList && ev.target.classList.contains('b-hex')) ev.target.select(); });
  $('#ifile').addEventListener('change', ev => { const file = ev.target.files[0]; if (!file) return; file.text().then(s => { $('#ijson').value = s; }); });

  const exportJSON = () => {
    const out = { format: U.FORMAT, exported: new Date().toISOString().slice(0, 16).replace('T', ' '), types: {}, variants: {} };
    U.TYPES.forEach(t => {
      const e = st.types[t.id] || {};
      out.types[t.id] = { on: e.on || null };
      if (e.values) out.types[t.id].values = e.values;
      if (e.me) out.types[t.id].me = e.me;
      out.variants[t.id] = {};
      (V[t.id] || []).forEach(x => { out.variants[t.id][x.id] = { page: x.page, what: x.what, values: valsOf(t.id, x.id) }; });
    });
    const blob = new Blob([JSON.stringify(out, null, 2) + '\n'], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'truten-brand.json'; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Exported truten-brand.json');
  };

  const okCol = c => typeof c === 'string' && (/^#[0-9a-f]{6}$/i.test(c) || c === 'transparent' || c === 'area' || c === 'tint');
  const fixCol = c => typeof c === 'string' && /^#[0-9a-f]{3}$/i.test(c) ? '#' + c.slice(1).split('').map(x => x + x).join('') : (typeof c === 'string' ? c.toLowerCase() : c);
  const clean = (t, o, bad) => {
    if (!o || typeof o !== 'object') return null;
    const v = {};
    U.PARTS[t.kind].forEach(k => {
      if (o[k] == null) return;
      if (NUM[k]) { const n = +o[k]; if (isNaN(n) || n < 0) bad.push(t.id + '.' + k); else v[k] = n >= 999 ? 999 : n; }
      else { const c = fixCol(o[k]); if (okCol(c) && ((c !== 'area' && c !== 'tint') || t.area)) v[k] = c; else bad.push(t.id + '.' + k); }
    });
    Object.keys(o).forEach(k => { if (!U.PARTS[t.kind].includes(k)) bad.push(t.id + '.' + k + ' (not a value this type takes)'); });
    return v;
  };
  const importJSON = text => {
    let j; try { j = JSON.parse(text); } catch (e) { $('#imsg').textContent = 'That is not valid JSON: ' + e.message; return; }
    const types = j && (j.types || (j.format ? null : j));
    if (!types || typeof types !== 'object') { $('#imsg').textContent = 'No "types" in the file. See the JSON format note on the page.'; return; }
    const bad = [], unknown = [], done = [];
    Object.keys(types).forEach(id => {
      const t = T(id), x = types[id];
      if (!t) { unknown.push(id); return; }
      if (!x || typeof x !== 'object') { bad.push(id); return; }
      const e = ent(id);
      const me = clean(t, x.me, bad); if (me && Object.keys(me).length) e.me = Object.assign(e.me || valsOf(id, V[id][0].id), me);
      const on = x.on == null || x.on === '' ? null : String(x.on);
      if (on && on !== 'me' && !varOf(id, on)) { bad.push(id + '.on "' + on + '" (not a page id)'); return; }
      e.on = on;
      const vals = clean(t, x.values, bad);
      if (!on) e.values = null;
      else if (vals && Object.keys(vals).length) e.values = Object.assign(on === 'me' ? Object.assign({}, e.me || {}) : (valsOf(id, on) || {}), vals);
      else if (on === 'me') { if (!e.me) e.me = valsOf(id, V[id][0].id); e.values = Object.assign({}, e.me); }
      else e.values = valsOf(id, on);
      done.push(id);
    });
    persist(); paintAll();
    const msg = 'Imported ' + done.length + (done.length === 1 ? ' type' : ' types') + '.' + (unknown.length ? ' Unknown types left out: ' + unknown.join(', ') + '.' : '') + (bad.length ? ' Values left out: ' + bad.join(', ') + '.' : '');
    $('#imsg').textContent = msg;
    if (!unknown.length && !bad.length) { $('#dlg').close(); toast(msg); }
  };

  let tt;
  const toast = s => { const el = $('#btoast'); el.textContent = s; el.hidden = false; clearTimeout(tt); tt = setTimeout(() => { el.hidden = true; }, 3200); };

  // Start
  $('#fmt').innerHTML = fmtNote();
  $('#filt').innerHTML = filterBar();
  $('#list').innerHTML = CATS.map(c => '<section class="b-cat" data-c="' + c.id + '"><h2 class="b-ch">' + esc(c.name) + ' <span class="b-cn"></span></h2><div class="b-cl">' + c.types.map(id => fold(T(id))).join('') + '</div></section>').join('');
  if (!U.PREVIEW) $('#live').hidden = false;
  readAll();
  // How many different designs a type has: pages whose looks read the same count once.
  U.TYPES.forEach(t => { DESIGNS[t.id] = new Set((V[t.id] || []).map(x => JSON.stringify(valsOf(t.id, x.id)))).size; });
  document.querySelectorAll('.b-p input[type=range]').forEach(el => el.dispatchEvent(new Event('input', { bubbles: true })));
  U.TYPES.forEach(t => { const e = st.types[t.id]; if (!e || !e.me) ent(t.id).me = valsOf(t.id, V[t.id][0].id); });
  paintAll();
  if (location.hash && $(location.hash)) $(location.hash).open = true;
  window.addEventListener('storage', e => { if (e.key === U.KEY) { st = U.load(); paintAll(); } });
  window.BRAND = { V, read, READ, valsOf };
})();
