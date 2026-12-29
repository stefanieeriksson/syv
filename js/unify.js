// js/unify.js: the brand board's choices (/brand): one look per kind of element across the whole game. Preview and local copies only, never the live site.
// Loaded in the <head> of index.html and brand/index.html (not through js/boot.js), so a unified look is there from the first paint.
// Saved per browser in localStorage nh.brand: { format, types: { <type id>: { on, values, me } } }.
//   on: null (each page keeps its own look), a variant id from brand/brand.js (that page's look, everywhere), or 'me' (Design me).
//   values: what is applied while on is set. me: the Design me values, kept even when not applied.
// Value keys: r corners in px (999 = fully round), bw border in px, colours as #rrggbb or 'transparent' ('area' and 'tint' = the area's own colour, full or light, on area filters):
//   bg background, fg text, bd border, pbg / pfg / pbd the same when picked, tr track or empty, mk marker (underline, done, on, fill, arrow), cu current step, kn knob or thumb.
// Fills window.UNIFY. Sizes, spacing and type stay as each page has them.
(function () {
  const PREVIEW = /^(preview--|localhost$|127\.0\.0\.1$)/.test(location.hostname);
  const KEY = 'nh.brand', FORMAT = 'truten-brand/1';

  // The parts each kind of element has, in the order Design me shows them.
  const PARTS = {
    box: ['r', 'bw', 'bg', 'fg', 'bd'],
    pick: ['r', 'bw', 'bg', 'fg', 'bd', 'pbg', 'pfg', 'pbd'],
    tab: ['r', 'bw', 'bg', 'fg', 'pbg', 'pfg', 'mk'],
    seg: ['r', 'bw', 'tr', 'bd', 'fg', 'pbg', 'pfg'],
    bar: ['r', 'bw', 'bd', 'tr', 'mk', 'cu'],
    sw: ['r', 'bw', 'bd', 'tr', 'mk', 'kn'],
    range: ['r', 'bw', 'bd', 'tr', 'mk', 'kn'],
    link: ['bw', 'fg', 'mk'],
    fold: ['r', 'bw', 'bg', 'fg', 'bd', 'mk']
  };

  // Every kind of interactive element that shows up on more than one page (or could), and the selectors it has across the game.
  // n: the element, p: the element when picked, c: a container (segmented), e/d/c for bars: empty, done, current; k: knob.
  const TYPES = [
    { id: 'tabs', name: 'Sub-tabs', kind: 'tab', n: ['.xtabs a', '.xtabs button'], p: ['.xtabs a[aria-current=page]', '.xtabs button[aria-selected=true]'] },
    { id: 'steps', name: 'Step navigation', kind: 'tab', n: ['.nusteps button', '.v3tabs button'], p: ['.nusteps button[aria-current=step]', '.v3tabs button[aria-current]'] },
    { id: 'progress', name: 'Progress indicator', kind: 'bar', e: ['.prog i', '.prog button', '.scdots button', '.scdots i', '.xp'], d: ['.prog .d', '.scdots .d', '.xp i'], c: ['.prog .c', '.scdots .c'] },
    { id: 'primary', name: 'Primary button', kind: 'box', n: ['.btn.pri', '.btn.yel', '.v3btn:not(.bk)'] },
    { id: 'secondary', name: 'Secondary button', kind: 'box', n: ['.btn:not(.pri,.yel,.big,.no,.yes):not(.nunav .btn,.scback .btn)'] },
    { id: 'back', name: 'Back button', kind: 'box', n: ['.back', '.nunav .btn:not(.pri)', '.scback .btn', '.v3btn.bk', '.v3back .v3link'] },
    { id: 'answer', name: 'Answer cards', kind: 'pick', n: ['.ch .fr', '.wcard'], p: ['.ch .bk'] },
    { id: 'several', name: 'Pick several', kind: 'pick', n: ['.hchip', '.v3stk'], p: ['.hchip[aria-pressed=true]', '.v3stk[aria-pressed=true]'] },
    { id: 'one', name: 'Pick one (chips)', kind: 'pick', n: ['.nufut .chip.pk', '.v3opts button', '.ward button'], p: ['.nufut .chip.pk.on', '.v3opts button[aria-pressed=true]', '.ward button[aria-pressed=true]'] },
    { id: 'status', name: 'Status filters', kind: 'pick', n: ['.t1bar .chip.pk', '.gfil .chip.pk', '.nxf button'], p: ['.t1bar .chip.pk.on', '.gfil .chip.pk.on', '.nxf button[aria-pressed=true]'] },
    { id: 'area', name: 'Area filters', kind: 'pick', area: true, n: ['.t1areas button', '.farea > button'], p: ['.t1areas button[aria-pressed=true]', '.farea.on > button'] },
    { id: 'seg', name: 'Segmented choice', kind: 'seg', c: ['.seg'], n: ['.seg button'], p: ['.seg button[aria-pressed=true]'] },
    { id: 'dropdown', name: 'Dropdown', kind: 'box', n: ['select'] },
    { id: 'search', name: 'Search field', kind: 'box', n: ['.gq input', 'input[type=search]'] },
    { id: 'text', name: 'Text field', kind: 'box', n: ['.modal input:not([type=checkbox],[type=range],[type=radio])'] },
    { id: 'range', name: 'Range slider', kind: 'range', n: ['input[type=range]'] },
    { id: 'switch', name: 'Switch', kind: 'sw', off: ['.fpl input[type=checkbox]', '.tmode .sw'], on: ['.fpl input[type=checkbox]:checked', '.tmode input:checked+.sw'], k: ['.fpl input[type=checkbox]::after', '.tmode .sw::after'] },
    { id: 'star', name: 'Star', kind: 'pick', n: ['.pinb'], p: ['.pinb[aria-pressed=true]'] },
    { id: 'rows', name: 'Job rows', kind: 'box', n: ['.orow', '.nxl a', 'a.pv', '.nujobs a', '.toplist a', '.farea li a'] },
    { id: 'fold', name: 'Unfold', kind: 'fold', n: ['details > summary'], m: ['.wyr summary::after', '.yp summary::after'] },
    { id: 'links', name: 'Text links', kind: 'link', n: ['.famall', '.wskip', '.jvs a', '.v3link:not(.v3back .v3link)'] },
    { id: 'close', name: 'Close', kind: 'box', n: ['.wx'] }
  ];
  const BY = {}; TYPES.forEach(t => { BY[t.id] = t; });

  const px = n => (n == null || n === '' || isNaN(+n)) ? null : (+n >= 999 ? '999px' : +n + 'px');
  const col = c => c == null || c === '' ? null : c === 'area' ? 'var(--sc,#151a3d)' : c === 'tint' ? 'color-mix(in srgb,var(--sc,#151a3d) 16%,#fff)' : c;
  const decl = o => Object.keys(o).filter(k => o[k] != null).map(k => k + ':' + o[k] + '!important').join(';');
  // One selector with the prefix (Design me's sample) or the exclusion (the app): the brand board's own samples (.bv) and controls (.bx) are left alone.
  const one = (s, pre, ex) => {
    const i = s.indexOf('::'), base = i < 0 ? s : s.slice(0, i), pseudo = i < 0 ? '' : s.slice(i);
    return (pre ? pre + ' ' : '') + base + (ex || '') + pseudo;
  };
  const rule = (sels, o, pre, ex) => { const d = decl(o); return sels && sels.length && d ? sels.map(s => one(s, pre, ex)).join(',') + '{' + d + '}\n' : ''; };

  // The CSS for one type with these values. pre: a scope for Design me's sample; without it the rules go everywhere except the board's samples.
  const css = (id, v, pre) => {
    const t = BY[id]; if (!t || !v) return '';
    const ex = pre ? '' : ':not(.bv *):not(.bx)', R = (s, o) => rule(s, o, pre, ex);
    const r = px(v.r), bw = px(v.bw);
    switch (t.kind) {
      case 'box': case 'pick': {
        let out = R(t.n, { 'border-radius': r, 'border-style': bw ? 'solid' : null, 'border-width': bw, 'border-color': col(v.bd), background: col(v.bg), color: col(v.fg), 'box-shadow': 'none' });
        if (t.p) out += R(t.p, { background: col(v.pbg), color: col(v.pfg), 'border-color': col(v.pbd), 'box-shadow': 'none' });
        return out;
      }
      case 'tab':
        return R(t.n, { 'border-radius': r, background: col(v.bg), color: col(v.fg), border: '0', 'border-bottom': (bw || '0px') + ' solid transparent', 'box-shadow': 'none' }) +
          R(t.p, { background: col(v.pbg), color: col(v.pfg), 'border-bottom-color': col(v.mk) });
      case 'seg':
        return R(t.c, { background: col(v.tr), border: (bw || '0px') + ' solid ' + (col(v.bd) || 'transparent'), 'border-radius': v.r == null ? null : (+v.r >= 999 ? '999px' : (+v.r + 4) + 'px') }) +
          R(t.n, { 'border-radius': r, color: col(v.fg), background: 'transparent', border: '0', 'box-shadow': 'none' }) +
          R(t.p, { background: col(v.pbg), color: col(v.pfg) });
      case 'bar': {
        const ring = bw && v.bd ? 'inset 0 0 0 ' + bw + ' ' + col(v.bd) : 'none';
        return R(t.e, { background: col(v.tr), 'border-radius': r, 'box-shadow': ring, outline: 'none' }) +
          R(t.d, { background: col(v.mk), 'border-radius': r }) +
          R(t.c, { background: col(v.cu), 'box-shadow': ring });
      }
      case 'sw': {
        const ring = bw && v.bd ? 'inset 0 0 0 ' + bw + ' ' + col(v.bd) : 'none';
        return R(t.off, { background: col(v.tr), 'border-radius': r, 'box-shadow': ring }) +
          R(t.on, { background: col(v.mk) }) +
          R(t.k, { background: col(v.kn), 'border-radius': r });
      }
      case 'range': {
        const S = t.n, at = suf => S.map(s => s + suf);
        const track = { height: '6px', 'border-radius': r, background: 'linear-gradient(to right,' + col(v.mk) + ' 0 var(--p,0%),' + col(v.tr) + ' 0)', 'box-shadow': bw && v.bd ? 'inset 0 0 0 ' + bw + ' ' + col(v.bd) : 'none' };
        const thumb = { width: '20px', height: '20px', 'border-radius': r, background: col(v.kn), border: (bw || '0px') + ' solid ' + (col(v.bd) || 'transparent'), 'box-sizing': 'border-box' };
        return R(S, { '-webkit-appearance': 'none', appearance: 'none', background: 'transparent' }) +
          R(at('::-webkit-slider-runnable-track'), track) +
          R(at('::-webkit-slider-thumb'), Object.assign({ '-webkit-appearance': 'none', 'margin-top': '-7px' }, thumb)) +
          R(at('::-moz-range-track'), Object.assign({}, track, { background: col(v.tr) })) +
          R(at('::-moz-range-progress'), { height: '6px', 'border-radius': r, background: col(v.mk) }) +
          R(at('::-moz-range-thumb'), thumb);
      }
      case 'link':
        return R(t.n, { color: col(v.fg), 'text-decoration-line': bw === '0px' ? 'none' : 'underline', 'text-decoration-color': col(v.mk), 'text-decoration-thickness': bw === '0px' ? null : bw });
      case 'fold':
        return R(t.n, { 'border-radius': r, 'border-style': bw ? 'solid' : null, 'border-width': bw, 'border-color': col(v.bd), background: col(v.bg), color: col(v.fg) }) +
          R(t.n.map(s => s + '::marker'), { color: col(v.mk) }) +
          R(t.m, { 'border-color': col(v.mk) });
    }
    return '';
  };

  const empty = () => ({ format: FORMAT, types: {} });
  const load = () => {
    try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); return s && s.types ? s : empty(); } catch (e) { return empty(); }
  };
  const save = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} apply(st); };

  // Range sliders fill up to the thumb (--p), kept up to date while a unified slider is on the page.
  const fill = el => { const a = +el.min || 0, b = +el.max || 100; el.style.setProperty('--p', ((+el.value - a) / ((b - a) || 1) * 100) + '%'); };
  let mo = null;
  const fillAll = () => document.querySelectorAll('input[type=range]').forEach(fill);
  document.addEventListener('input', e => { if (e.target.matches && e.target.matches('input[type=range]')) fill(e.target); }, true);

  const apply = st => {
    if (!PREVIEW) return;
    st = st || load();
    let out = '';
    Object.keys(st.types).forEach(id => { const x = st.types[id]; if (x && x.on && x.values) out += '/* ' + id + ' on ' + x.on + ' */\n' + css(id, x.values); });
    let el = document.getElementById('unify');
    if (!el) { el = document.createElement('style'); el.id = 'unify'; (document.head || document.documentElement).appendChild(el); }
    el.textContent = out;
    const ranged = !!(st.types.range && st.types.range.on);
    if (ranged && !mo && document.body) { mo = new MutationObserver(() => requestAnimationFrame(fillAll)); mo.observe(document.body, { childList: true, subtree: true }); }
    if (ranged) fillAll();
  };

  window.UNIFY = { PREVIEW, KEY, FORMAT, PARTS, TYPES, BY, css, load, save, apply, empty };
  apply();
  document.addEventListener('DOMContentLoaded', () => apply());
  // A choice made on /brand in another tab shows here at once.
  window.addEventListener('storage', e => { if (e.key === KEY) apply(); });
})();
