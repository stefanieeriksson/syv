// js/art/art.js: drawings: scene backdrops, icons, the gull, and A.job (the job stickers, read from content/ into window.STICKERS)
/* Framtidskompassen: drawings. Scene backdrops (400x220), icons (24x24) and the gull. (The workplace buildings were removed with the map, Dec 2026.) Job stickers (100x100) are SVG files in content/professions/. */
(function(){
var A = window.ART = {};
function star(cx, cy, r, n){
  var p = '', i; n = n || 5;
  for(i = 0; i < n * 2; i++){ var a = -Math.PI / 2 + Math.PI * i / n, rr = i % 2 ? r * .45 : r; p += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1); }
  return p + 'Z';
}
A.star = star;

/* ---------- job stickers (100 x 100): drawn in content/professions/<id>/*.svg, read by js/content.js into window.STICKERS ---------- */
var J = window.STICKERS || {};
A._J = J;
/* A profession without a drawing gets a placeholder on purpose: its initials on a white disc, in the sticker style
   (white on the sector colour, sector ink, soft shadow), with a small yellow star. tools/check.js warns about it. */
function titleOf(id){
  var N = window.NS, b, j = N.jobs[id] || N.more[id] || N.dayJob[id];
  if(!j) (N.engBranches || []).forEach(function(x){ if(!b && (x.art === id || x.id === id)) b = x; });
  var t = j ? j.t : b ? b.t : id;
  return typeof t === 'object' && t ? t.sv : String(t);
}
function initials(t){
  var w = String(t).split(/\s+/).map(function(x){ return x.replace(/[^A-Za-zÅÄÖåäöÉéÜü]/g, ''); }).filter(Boolean);
  if(!w.length) return '?';
  return w.length > 1 ? (w[0][0] + w[1][0]).toUpperCase() : w[0][0].toUpperCase() + (w[0][1] || '').toLowerCase();
}
A.placeholder = function(id){
  return '<ellipse cx="50" cy="90" rx="30" ry="4" fill="currentColor" opacity=".28"/>' +
    '<circle cx="50" cy="47" r="35" fill="#fff"/>' +
    '<circle cx="50" cy="47" r="28" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 4" opacity=".3"/>' +
    '<text x="50" y="48" text-anchor="middle" dominant-baseline="central" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="29" fill="currentColor">' + initials(titleOf(id)) + '</text>' +
    '<path d="' + star(80, 18, 11) + '" fill="#ffd23f"/>';
};
A.job = function(id, sec){
  var s = window.NS.sectors[sec] || window.NS.sectors.teknik;
  return '<svg viewBox="0 0 100 100" aria-hidden="true" style="color:' + s.d + '">' + (J[id] || A.placeholder(id)) + '</svg>';
};
A.jobIds = Object.keys(J);

/* ---------- sky by clock time ---------- */
function sky(tm){
  var h = +tm.slice(0, 2) + (+tm.slice(3, 5)) / 60;
  if(h < 5 || h >= 21.5) return {a:'#0b1240',b:'#2a2f7a',sun:0,night:1};
  if(h < 8) return {a:'#ff9a76',b:'#ffe0b2',sun:.15};
  if(h < 11) return {a:'#5cb6ff',b:'#d4efff',sun:.35};
  if(h < 15.5) return {a:'#3d9cff',b:'#bfe4ff',sun:.55};
  if(h < 18.5) return {a:'#ff9f43',b:'#ffe1a8',sun:.8};
  return {a:'#5b3cc4',b:'#ff7aa8',sun:.92};
}
A.sky = sky;
var uid = 0;
function skyRect(x, y, w, h, tm){
  var k = sky(tm), id = 'sk' + (++uid);
  var g = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + k.a + '"/><stop offset="1" stop-color="' + k.b + '"/></linearGradient><clipPath id="c' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/></clipPath></defs>';
  g += '<g clip-path="url(#c' + id + ')"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#' + id + ')"/>';
  if(k.night){ for(var i = 0; i < 9; i++){ g += '<circle cx="' + (x + (i * 37 % w)) + '" cy="' + (y + (i * 23 % (h * .7))) + '" r="1.4" fill="#fff" opacity=".8"/>'; } g += '<circle cx="' + (x + w * .72) + '" cy="' + (y + h * .3) + '" r="' + Math.min(10, h * .14) + '" fill="#fff4c2"/><circle cx="' + (x + w * .72 + 4) + '" cy="' + (y + h * .3 - 3) + '" r="' + Math.min(10, h * .14) + '" fill="' + k.a + '"/>'; }
  else { var sx = x + w * k.sun, sy = y + h * (.75 - Math.sin(Math.PI * k.sun) * .5); g += '<circle cx="' + sx + '" cy="' + sy + '" r="' + Math.min(14, h * .18) + '" fill="#fff6c9"/><circle cx="' + sx + '" cy="' + sy + '" r="' + Math.min(22, h * .28) + '" fill="#fff6c9" opacity=".35"/>'; }
  g += '<path d="M' + x + ' ' + (y + h) + ' l' + (w * .2) + ' -' + (h * .22) + ' l' + (w * .15) + ' ' + (h * .1) + ' l' + (w * .25) + ' -' + (h * .18) + ' l' + (w * .4) + ' ' + (h * .3) + 'Z" fill="' + (k.night ? '#1a1f55' : 'rgba(255,255,255,.45)') + '"/></g>';
  return g;
}
function win(x, y, w, h, tm){ return skyRect(x, y, w, h, tm) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="none" stroke="#fff" stroke-width="6"/><path d="M' + (x + w / 2) + ' ' + y + 'V' + (y + h) + '" stroke="#fff" stroke-width="4"/>'; }
function floor(c){ return '<rect x="0" y="176" width="400" height="44" fill="' + c + '"/><rect x="0" y="176" width="400" height="5" fill="rgba(0,0,0,.08)"/>'; }

/* ---------- scene backdrops (400 x 220) ---------- */
var S = {
 staff:function(t){ return '<rect width="400" height="220" fill="#ffd9b8"/>' + win(30, 30, 110, 90, t) + floor('#e8a87c') + '<rect x="170" y="120" width="220" height="56" fill="#fff"/><rect x="170" y="116" width="220" height="10" rx="3" fill="#c98a5c"/><rect x="200" y="74" width="46" height="46" rx="6" fill="#3a3f5c"/><rect x="208" y="82" width="30" height="14" rx="3" fill="#ff5a4e"/><path d="M216 85 l14 8 M230 85 l-14 8" stroke="#fff" stroke-width="3"/><rect x="216" y="104" width="14" height="12" fill="#ccc"/><rect x="270" y="98" width="18" height="18" rx="4" fill="#2f6bff"/><rect x="296" y="98" width="18" height="18" rx="4" fill="#ffd23f"/><rect x="322" y="98" width="18" height="18" rx="4" fill="#14b37d"/><rect x="180" y="30" width="200" height="34" rx="6" fill="#fff" opacity=".7"/><path d="M196 44 h60 M196 52 h90" stroke="#c98a5c" stroke-width="4" stroke-linecap="round"/>'; },
 class:function(t){ return '<rect width="400" height="220" fill="#cfe6ff"/>' + win(290, 26, 90, 96, t) + floor('#9ab9e6') + '<rect x="30" y="26" width="220" height="100" rx="6" fill="#fff" stroke="#6b7a8c" stroke-width="5"/><path d="M50 50 h90 M50 66 h130 M50 82 h70" stroke="#2f6bff" stroke-width="5" stroke-linecap="round"/><circle cx="210" cy="86" r="16" fill="none" stroke="#ff5a4e" stroke-width="4"/><circle cx="270" cy="20" r="0"/>' + [40, 140, 240].map(function(x){ return '<rect x="' + x + '" y="150" width="90" height="12" rx="3" fill="#ff8a1f"/><path d="M' + (x + 10) + ' 162 v20 M' + (x + 80) + ' 162 v20" stroke="#8f4300" stroke-width="4"/><circle cx="' + (x + 30) + '" cy="140" r="11" fill="#3a3f5c"/><circle cx="' + (x + 62) + '" cy="138" r="11" fill="#8f4300"/>'; }).join(''); },
 canteen:function(t){ return '<rect width="400" height="220" fill="#c9f2e2"/>' + win(24, 24, 140, 86, t) + win(236, 24, 140, 86, t) + floor('#7fcfb0') + '<rect x="20" y="140" width="360" height="14" rx="4" fill="#fff"/><path d="M40 154 v24 M360 154 v24" stroke="#06613f" stroke-width="5"/>' + [50, 120, 190, 260, 320].map(function(x, i){ return '<rect x="' + x + '" y="128" width="40" height="12" rx="3" fill="' + ['#ff5a4e', '#ffd23f', '#2f6bff', '#ff4fa3', '#ff8a1f'][i] + '"/>'; }).join('') + '<rect x="170" y="40" width="56" height="40" rx="5" fill="#3a3f5c"/><rect x="176" y="46" width="34" height="26" rx="3" fill="#ffd23f" opacity=".6"/>'; },
 meeting:function(t){ return '<rect width="400" height="220" fill="#e3d9ff"/>' + win(300, 24, 80, 92, t) + floor('#b8a6f0') + '<rect x="30" y="24" width="160" height="96" rx="6" fill="#3a3f5c"/><rect x="40" y="34" width="140" height="76" rx="3" fill="#fff"/><rect x="52" y="78" width="18" height="24" fill="#2f6bff"/><rect x="78" y="64" width="18" height="38" fill="#ff4fa3"/><rect x="104" y="50" width="18" height="52" fill="#14b37d"/><rect x="130" y="70" width="18" height="32" fill="#ffd23f"/><ellipse cx="220" cy="170" rx="160" ry="20" fill="#8b4dff"/>' + [90, 160, 230, 300].map(function(x){ return '<circle cx="' + x + '" cy="142" r="13" fill="#3f1a8f"/><path d="M' + (x - 18) + ' 166 q18 -28 36 0" fill="#3f1a8f"/>'; }).join(''); },
 office:function(t){ return '<rect width="400" height="220" fill="#ffe9a8"/>' + win(250, 24, 130, 96, t) + floor('#e3c66b') + '<rect x="30" y="140" width="210" height="12" rx="3" fill="#fff"/><path d="M44 152 v26 M226 152 v26" stroke="#7a4f00" stroke-width="5"/><rect x="70" y="84" width="96" height="58" rx="6" fill="#3a3f5c"/><rect x="76" y="90" width="84" height="44" rx="3" fill="#5cb6ff"/><path d="M84 104 h40 M84 114 h60 M84 124 h30" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="190" y="118" width="22" height="22" rx="4" fill="#ff5a4e"/><path d="M201 118 v-16" stroke="#14b37d" stroke-width="4"/><circle cx="201" cy="96" r="10" fill="#14b37d"/><rect x="30" y="30" width="80" height="40" rx="4" fill="#fff" opacity=".7"/><rect x="40" y="38" width="14" height="26" fill="#2f6bff"/><rect x="58" y="38" width="14" height="26" fill="#ff4fa3"/><rect x="76" y="38" width="14" height="26" fill="#14b37d"/>'; },
 home:function(t){ return '<rect width="400" height="220" fill="#ffd0e0"/>' + win(40, 26, 120, 100, t) + floor('#e89ab5') + '<path d="M290 0 v40" stroke="#8f0f4f" stroke-width="3"/><path d="M266 40 h48 l-8 24 h-32Z" fill="#ffd23f"/><ellipse cx="290" cy="80" rx="60" ry="14" fill="#fff6c9" opacity=".5"/><rect x="190" y="140" width="200" height="12" rx="3" fill="#fff"/><path d="M206 152 v26 M374 152 v26" stroke="#8f0f4f" stroke-width="5"/>' + [0, 1, 2, 3, 4].map(function(i){ return '<rect x="' + (226 + i * 2) + '" y="' + (128 - i * 6) + '" width="56" height="7" rx="1" fill="' + (i % 2 ? '#fff' : '#ffe9a8') + '" stroke="#e89ab5"/>'; }).join('') + '<rect x="310" y="118" width="22" height="22" rx="5" fill="#2f6bff"/><path d="M332 124 h6 v10 h-6" fill="none" stroke="#2f6bff" stroke-width="3"/>'; },
 ward:function(t){ return '<rect width="400" height="220" fill="#d9f1ff"/>' + win(24, 26, 110, 90, t) + floor('#a9d6f0') + '<path d="M150 20 V176" stroke="#ff9ab5" stroke-width="0"/><rect x="150" y="18" width="70" height="140" fill="#9fe0d2" opacity=".7"/><path d="M160 18 v140 M180 18 v140 M200 18 v140" stroke="#fff" stroke-width="3" opacity=".6"/><rect x="230" y="120" width="150" height="26" rx="6" fill="#fff"/><rect x="230" y="104" width="44" height="22" rx="8" fill="#fff" stroke="#a9d6f0" stroke-width="3"/><rect x="240" y="146" width="10" height="30" fill="#6b7a8c"/><rect x="360" y="146" width="10" height="30" fill="#6b7a8c"/><rect x="276" y="112" width="100" height="14" rx="5" fill="#5cb6ff"/><path d="M372 30 V170" stroke="#6b7a8c" stroke-width="4"/><rect x="360" y="34" width="22" height="30" rx="6" fill="#fff" stroke="#6b7a8c" stroke-width="3"/><rect x="320" y="36" width="34" height="26" rx="4" fill="#3a3f5c"/><path d="M324 50 h6 l3 -6 l4 12 l3 -6 h8" stroke="#14b37d" stroke-width="2.5" fill="none"/>'; },
 testhall:function(){ return '<rect width="400" height="220" fill="#c7ccd6"/>' + [60, 160, 260, 360].map(function(x){ return '<rect x="' + (x - 30) + '" y="10" width="60" height="8" rx="3" fill="#fff"/><path d="M' + (x - 30) + ' 18 L' + (x - 50) + ' 120 H' + (x + 50) + ' L' + (x + 30) + ' 18Z" fill="#fff" opacity=".18"/>'; }).join('') + floor('#8f96a6') + '<path d="M60 150 q10 -40 60 -44 h120 q40 4 60 44Z" fill="#2f6bff"/><rect x="50" y="146" width="260" height="20" rx="8" fill="#2f6bff"/><path d="M126 112 h110 l24 34 h-150Z" fill="#9fd4ff"/><circle cx="110" cy="168" r="18" fill="#22253a"/><circle cx="110" cy="168" r="7" fill="#c7ccd6"/><circle cx="258" cy="168" r="18" fill="#22253a"/><circle cx="258" cy="168" r="7" fill="#c7ccd6"/><path d="M340 176 l10 -30 l10 30Z" fill="#ff8a1f"/><path d="M344 166 h12" stroke="#fff" stroke-width="3"/>'; },
 factory:function(t){ return '<rect width="400" height="220" fill="#d6dbe4"/>' + win(30, 18, 80, 50, t) + win(160, 18, 80, 50, t) + win(290, 18, 80, 50, t) + floor('#a3abba') + '<rect x="0" y="138" width="400" height="16" fill="#3a3f5c"/>' + [20, 70, 120, 170, 220, 270, 320, 370].map(function(x){ return '<circle cx="' + x + '" cy="154" r="6" fill="#22253a"/>'; }).join('') + [40, 150, 260].map(function(x, i){ return '<rect x="' + x + '" y="112" width="60" height="26" rx="4" fill="' + ['#ffd23f', '#ff5a4e', '#14b37d'][i] + '"/>'; }).join('') + '<path d="M330 138 L320 96 L352 82" fill="none" stroke="#ff8a1f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><circle cx="320" cy="96" r="6" fill="#3a3f5c"/>'; },
 street:function(t){ var k = sky(t); return skyRect(0, 0, 400, 220, t) + '<rect x="0" y="60" width="70" height="140" fill="' + (k.night ? '#2c2a5a' : '#e8b07c') + '"/><rect x="70" y="80" width="80" height="120" fill="' + (k.night ? '#3a2f6e' : '#c9786a') + '"/><rect x="150" y="50" width="70" height="150" fill="' + (k.night ? '#2c2a5a' : '#f0c98a') + '"/><rect x="290" y="70" width="110" height="130" fill="' + (k.night ? '#3a2f6e' : '#b8c7d6') + '"/>' + [12, 36, 88, 116, 164, 192, 306, 336, 366].map(function(x, i){ return '<rect x="' + x + '" y="' + (90 + (i % 2) * 34) + '" width="16" height="20" rx="2" fill="' + (k.night ? '#ffd23f' : '#fff') + '" opacity="' + (k.night ? '.85' : '.7') + '"/>'; }).join('') + '<rect x="0" y="176" width="400" height="44" fill="' + (k.night ? '#1a1d3a' : '#6b7a8c') + '"/><path d="M0 196 H400" stroke="#ffd23f" stroke-width="3" stroke-dasharray="20 14"/><path d="M246 176 V90" stroke="#3a3f5c" stroke-width="5"/><rect x="232" y="76" width="30" height="20" rx="4" fill="#2f6bff"/><text x="247" y="91" text-anchor="middle" font-size="13" font-weight="700" font-family="Bricolage Grotesque,sans-serif" fill="#fff">H</text><path d="M270 176 V100 q0 -10 10 -10 h12" fill="none" stroke="#3a3f5c" stroke-width="4"/>' + (k.night ? '<circle cx="294" cy="92" r="6" fill="#ffd23f"/><path d="M294 96 L276 176 H312Z" fill="#ffd23f" opacity=".2"/>' : '<circle cx="294" cy="92" r="5" fill="#fff"/>'); },
 car:function(t){ var k = sky(t); return skyRect(0, 0, 400, 150, t) + '<rect x="40" y="70" width="80" height="80" fill="' + (k.night ? '#2c2a5a' : '#c9786a') + '"/><rect x="280" y="60" width="90" height="90" fill="' + (k.night ? '#3a2f6e' : '#b8c7d6') + '"/>' + (k.night ? '<rect x="56" y="90" width="12" height="14" fill="#ffd23f"/><rect x="300" y="80" width="12" height="14" fill="#ffd23f"/>' : '') + '<path d="M0 0 H400 V30 Q200 6 0 30Z" fill="#22253a"/><path d="M0 120 Q200 100 400 120 V220 H0Z" fill="#22253a"/><rect x="0" y="130" width="400" height="90" fill="#2e3350"/><circle cx="110" cy="190" r="44" fill="none" stroke="#11131f" stroke-width="12"/><path d="M70 190 H150 M110 190 V230" stroke="#11131f" stroke-width="8"/><rect x="230" y="150" width="100" height="40" rx="6" fill="#11131f"/><rect x="240" y="158" width="44" height="16" rx="3" fill="#14b37d" opacity=".8"/><circle cx="306" cy="170" r="8" fill="#ff5a4e"/><rect x="186" y="136" width="30" height="8" rx="3" fill="#2f6bff"/>'; },
 tram:function(t){ var k = sky(t); return '<rect width="400" height="220" fill="#2f6bff"/>' + [0, 1, 2].map(function(i){ return skyRect(20 + i * 128, 24, 112, 92, t) + '<rect x="' + (30 + i * 128) + '" y="' + (70 - i * 8) + '" width="40" height="46" fill="' + (k.night ? '#3a2f6e' : '#e8b07c') + '"/><rect x="' + (78 + i * 128) + '" y="' + (60 + i * 6) + '" width="36" height="56" fill="' + (k.night ? '#2c2a5a' : '#c9786a') + '"/><rect x="' + (20 + i * 128) + '" y="24" width="112" height="92" rx="8" fill="none" stroke="#1d4fd6" stroke-width="8"/>'; }).join('') + '<rect x="0" y="0" width="400" height="16" fill="#1d4fd6"/><path d="M60 16 V150 M200 16 V150 M340 16 V150" stroke="#ffd23f" stroke-width="7"/>' + [40, 120, 240, 320].map(function(x){ return '<rect x="' + x + '" y="140" width="60" height="44" rx="10" fill="#ff5a4e"/><rect x="' + x + '" y="128" width="60" height="18" rx="8" fill="#ff8a7f"/>'; }).join('') + '<rect x="0" y="184" width="400" height="36" fill="#3a3f5c"/>'; },
 court:function(t){ return '<rect width="400" height="220" fill="#ead9c2"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function(i){ return '<rect x="' + (i * 50) + '" y="0" width="46" height="176" fill="#d9bf9c"/>'; }).join('') + floor('#8a5a34') +
 '<circle cx="200" cy="122" r="13" fill="#ffd23f" stroke="#b8860b" stroke-width="2.5"/><path d="M200 113 V131 M192 117 H208 M192 117 L189 124 M192 117 L195 124 M208 117 L205 124 M208 117 L211 124" stroke="#7a4f00" stroke-width="1.6"/>' +
 '<circle cx="165" cy="148" r="8" fill="#3a3f5c"/><circle cx="200" cy="146" r="9" fill="#3a3f5c"/><circle cx="235" cy="148" r="8" fill="#3a3f5c"/>' +
 '<rect x="110" y="152" width="180" height="24" fill="#7a4520"/><rect x="104" y="148" width="192" height="8" rx="2" fill="#5c3316"/><rect x="16" y="156" width="58" height="20" fill="#a0612d"/><rect x="326" y="156" width="58" height="20" fill="#a0612d"/>' +
 '<rect x="40" y="146" width="10" height="10" rx="2" fill="#fff"/><rect x="350" y="146" width="10" height="10" rx="2" fill="#fff"/>'; },
 preschool:function(t){ return '<rect width="400" height="220" fill="#fff1c9"/>' + win(24, 112, 100, 56, t) + floor('#9fd8a8') +
 '<path d="M150 116 h240" stroke="#ff8a1f" stroke-width="2.5"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function(i){ return '<path d="M' + (156 + i * 29) + ' 117 l9 15 l9 -15Z" fill="' + ['#ff5a4e', '#2f6bff', '#14b37d', '#ffd23f', '#ff4fa3', '#8b4dff', '#ff8a1f', '#14b37d'][i] + '"/>'; }).join('') +
 '<rect x="160" y="138" width="56" height="34" rx="3" fill="#fff" stroke="#c9b27a" stroke-width="2.5"/><circle cx="176" cy="152" r="7" fill="#ffd23f"/><path d="M190 168 l8 -16 l10 16Z" fill="#14b37d"/>' +
 '<rect x="232" y="154" width="70" height="7" rx="2" fill="#ff8a1f"/><path d="M240 161 v15 M294 161 v15" stroke="#8f4300" stroke-width="4"/>' +
 '<rect x="320" y="158" width="18" height="18" rx="2" fill="#2f6bff"/><rect x="340" y="158" width="18" height="18" rx="2" fill="#ff5a4e"/><rect x="330" y="140" width="18" height="18" rx="2" fill="#ffd23f"/>' +
 '<circle cx="140" cy="168" r="8" fill="#ff4fa3"/>'; },
 engine:function(t){ return '<rect width="400" height="220" fill="#2b3446"/>' + floor('#556070') +
 '<path d="M0 116 H400 M0 126 H400" stroke="#8b98a3" stroke-width="6"/><path d="M0 116 H400" stroke="#ff8a1f" stroke-width="2.5" stroke-dasharray="10 14"/><path d="M70 126 V176 M330 126 V150" stroke="#8b98a3" stroke-width="6"/>' +
 '<rect x="110" y="136" width="180" height="40" rx="5" fill="#6b7a8c"/><rect x="118" y="130" width="164" height="10" rx="3" fill="#8b98a3"/>' + [0, 1, 2, 3, 4].map(function(i){ return '<rect x="' + (126 + i * 32) + '" y="144" width="22" height="26" rx="3" fill="#4a5566"/>'; }).join('') +
 [36, 364].map(function(x){ return '<circle cx="' + x + '" cy="150" r="15" fill="#e6edf3" stroke="#3a3f5c" stroke-width="3.5"/><path d="M' + x + ' 150 l8 -7" stroke="#ff3b30" stroke-width="2.5" stroke-linecap="round"/>'; }).join('') +
 '<circle cx="300" cy="122" r="5" fill="#ff3b30"/>'; },
 site:function(t){ var k = A.sky(t); return skyRect(0, 0, 400, 220, t) + '<rect x="0" y="176" width="400" height="44" fill="#b98a55"/><rect x="0" y="171" width="400" height="7" fill="#8a6338"/>' +
 '<path d="M320 176 V90 M320 92 H170 M320 92 H360" stroke="#ffc400" stroke-width="6" stroke-linecap="square"/><path d="M320 92 L344 106 L320 120 L344 134 L320 148 L344 162 L320 176" stroke="#ffc400" stroke-width="2" fill="none"/>' +
 '<path d="M200 92 V128" stroke="#333" stroke-width="1.6"/><rect x="188" y="128" width="24" height="12" fill="' + (k.night ? '#555' : '#888') + '"/>' +
 '<rect x="30" y="120" width="130" height="56" fill="none" stroke="#e2e6ea" stroke-width="4"/><path d="M30 148 H160 M73 120 V176 M117 120 V176" stroke="#e2e6ea" stroke-width="3.5"/>' +
 '<path d="M226 176 L236 156 H262 L272 176Z" fill="#ff8a1f"/><rect x="200" y="162" width="18" height="14" fill="#fff"/>'; },
 lab:function(t){ return '<rect width="400" height="220" fill="#e8f4f2"/>' + win(296, 108, 90, 56, t) + floor('#bcd9d4') +
 '<rect x="18" y="108" width="120" height="52" rx="4" fill="#fff" stroke="#9fb0bc" stroke-width="3.5"/><rect x="24" y="130" width="108" height="26" fill="#d8eef0"/>' +
 '<rect x="0" y="160" width="400" height="10" rx="2" fill="#3a3f5c"/><rect x="18" y="170" width="364" height="6" fill="#cfd8dc"/>' +
 '<path d="M190 160 V146 L181 132 V122 H199 V132 L208 146 V160Z" fill="#fff" stroke="#8b4dff" stroke-width="2.5"/><path d="M186 148 H204 L208 160 H182Z" fill="#8b4dff" opacity=".6"/>' +
 '<rect x="228" y="128" width="9" height="32" rx="4" fill="#fff" stroke="#14b37d" stroke-width="2"/><rect x="229" y="144" width="7" height="15" rx="3" fill="#14b37d"/>' +
 '<rect x="246" y="128" width="9" height="32" rx="4" fill="#fff" stroke="#ff5a4e" stroke-width="2"/><rect x="247" y="150" width="7" height="9" rx="3" fill="#ff5a4e"/>' +
 '<rect x="60" y="138" width="40" height="22" rx="3" fill="#6b7a8c"/><rect x="65" y="142" width="30" height="9" fill="#b8f0c8"/>'; },
 deck:function(t){ var k = A.sky(t); return skyRect(0, 0, 400, 150, t) + '<rect x="0" y="128" width="400" height="30" fill="' + (k.night ? '#1a2a6a' : '#2f6bff') + '"/>' +
 '<path d="M0 138 q20 -5 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>' +
 '<rect x="0" y="168" width="400" height="52" fill="#c9d1d9"/><path d="M0 168 H400" stroke="#fff" stroke-width="5"/>' + [20, 80, 140, 200, 260].map(function(x){ return '<path d="M' + x + ' 168 V146" stroke="#fff" stroke-width="3.5"/>'; }).join('') + '<path d="M0 148 H280" stroke="#fff" stroke-width="3.5"/>' +
 '<rect x="290" y="100" width="80" height="68" fill="#fff"/><rect x="300" y="110" width="60" height="12" fill="' + (k.night ? '#ffd23f' : '#5c7896') + '"/><rect x="312" y="76" width="22" height="24" fill="#ff3b30"/>'; },
 pharmacy:function(t){ return '<rect width="400" height="220" fill="#dff5ea"/>' + win(300, 24, 80, 70, t) + floor('#9fd8bd') +
   [20, 70, 120].map(function(y){ return '<rect x="20" y="' + y + '" width="250" height="8" rx="2" fill="#fff"/>' + [30, 62, 94, 126, 158, 190, 222].map(function(x, k){ var c = ['#ff5a4e', '#2f6bff', '#ffd23f', '#14b37d', '#8b4dff', '#ff8a1f', '#5cb6ff'][(k + y / 50) % 7 | 0]; return '<rect x="' + x + '" y="' + (y - 30) + '" width="24" height="30" rx="3" fill="#fff" stroke="' + c + '" stroke-width="3"/><rect x="' + (x + 4) + '" y="' + (y - 20) + '" width="16" height="7" rx="2" fill="' + c + '"/>'; }).join(''); }).join('') +
   '<rect x="0" y="136" width="400" height="14" rx="3" fill="#fff"/><rect x="0" y="150" width="400" height="26" fill="#14b37d"/><rect x="300" y="104" width="64" height="34" rx="5" fill="#3a3f5c"/><rect x="306" y="110" width="52" height="20" rx="3" fill="#5cb6ff"/><rect x="150" y="118" width="40" height="18" rx="4" fill="#fff" stroke="#14b37d" stroke-width="3"/><path d="M164 127 h12 M170 121 v12" stroke="#14b37d" stroke-width="3"/>'; },
 physio:function(t){ return '<rect width="400" height="220" fill="#fff1d6"/>' + win(24, 26, 120, 86, t) + floor('#e8cf9e') +
   '<rect x="180" y="124" width="190" height="18" rx="8" fill="#2f6bff"/><rect x="196" y="142" width="8" height="34" fill="#6b7a8c"/><rect x="346" y="142" width="8" height="34" fill="#6b7a8c"/><rect x="180" y="116" width="40" height="12" rx="6" fill="#fff"/>' +
   '<circle cx="60" cy="156" r="22" fill="#14b37d"/><path d="M44 148 q16 -10 32 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/><rect x="230" y="40" width="140" height="62" rx="6" fill="#fff"/><path d="M250 90 l16 -22 l14 12 l18 -26 l20 16 l20 -14" stroke="#ff5a4e" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
   '<rect x="100" y="164" width="44" height="10" rx="5" fill="#3a3f5c"/><rect x="96" y="158" width="10" height="22" rx="3" fill="#3a3f5c"/><rect x="138" y="158" width="10" height="22" rx="3" fill="#3a3f5c"/><path d="M160 60 v80" stroke="#ff8a1f" stroke-width="5"/><rect x="150" y="50" width="20" height="14" rx="4" fill="#ff8a1f"/>'; },
 dental:function(t){ return '<rect width="400" height="220" fill="#e6f6fb"/>' + win(300, 24, 84, 80, t) + floor('#b9dde8') +
   '<path d="M120 150 q10 -40 60 -40 h70 q14 0 14 12 v10 h-104 q-14 0 -20 18 z" fill="#14b3c9"/><rect x="250" y="96" width="38" height="20" rx="9" fill="#14b3c9"/><rect x="170" y="150" width="70" height="10" rx="4" fill="#6b7a8c"/><rect x="198" y="160" width="14" height="16" fill="#6b7a8c"/>' +
   '<path d="M90 30 q40 -6 70 30" stroke="#6b7a8c" stroke-width="5" fill="none"/><ellipse cx="164" cy="66" rx="22" ry="12" fill="#fff" stroke="#6b7a8c" stroke-width="4"/><ellipse cx="164" cy="68" rx="12" ry="5" fill="#ffd23f"/>' +
   '<rect x="40" y="110" width="60" height="44" rx="6" fill="#fff"/><path d="M50 124 h40 M50 136 h28" stroke="#b9dde8" stroke-width="4"/><rect x="230" y="34" width="56" height="44" rx="4" fill="#26324a"/><path d="M240 46 q6 -6 12 0 q6 -6 12 0 q6 -6 12 0 v20 q-6 4 -12 0 q-6 4 -12 0 q-6 4 -12 0 z" fill="#dfe8f0"/>'; },
 xray:function(t){ return '<rect width="400" height="220" fill="#eef1f8"/>' + floor('#c6cee0') +
   '<rect x="150" y="30" width="200" height="130" rx="40" fill="#fff" stroke="#c6cee0" stroke-width="4"/><circle cx="250" cy="96" r="40" fill="#26324a"/><circle cx="250" cy="96" r="30" fill="#3a4a6a"/><rect x="200" y="112" width="190" height="14" rx="6" fill="#5cb6ff"/><rect x="160" y="126" width="60" height="50" fill="#c6cee0"/>' +
   '<rect x="30" y="40" width="90" height="70" rx="6" fill="#26324a"/><path d="M60 52 q-8 18 0 46 M90 52 q8 18 0 46 M75 50 v52 M62 64 h26 M60 78 h30 M62 92 h26" stroke="#dfe8f0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M362 30 l10 0 l-5 9 z" fill="#ffd23f" stroke="#3a3f5c" stroke-width="1.5"/>'; },
 drafting:function(t){ return '<rect width="400" height="220" fill="#eef0f4"/>' + win(300, 24, 84, 96, t) + floor('#c9ced8') +
   '<path d="M40 148 L130 96 L260 96 L190 148 Z" fill="#fff" stroke="#3a3f5c" stroke-width="4" stroke-linejoin="round"/><path d="M80 136 L120 112 L180 112 L150 136 Z" fill="none" stroke="#2f6bff" stroke-width="2.5"/><path d="M120 112 L140 124 M150 112 L118 136" stroke="#2f6bff" stroke-width="2"/>' +
   '<path d="M60 148 V176 M240 148 V176" stroke="#3a3f5c" stroke-width="5"/><rect x="200" y="56" width="64" height="40" rx="3" fill="#fff" stroke="#3a3f5c" stroke-width="3"/><path d="M206 88 l14 -18 l10 10 l14 -16 l14 24 z" fill="#14b37d" opacity=".7"/>' +
   '<rect x="30" y="30" width="34" height="26" rx="2" fill="#ffd23f"/><rect x="70" y="34" width="30" height="22" rx="2" fill="#ff9ab5"/><rect x="106" y="28" width="30" height="28" rx="2" fill="#9fe0d2"/><path d="M228 96 L250 146" stroke="#ff5a4e" stroke-width="3"/><circle cx="252" cy="150" r="3" fill="#ff5a4e"/><rect x="310" y="132" width="50" height="34" rx="4" fill="#c98a5c"/><rect x="318" y="122" width="34" height="14" rx="3" fill="#fff"/>'; }
};
A._S = S; A._sky = skyRect; A._win = win; A._floor = floor;
A.scene = function(key, tm){ return '<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + (S[key] || S.office)(tm || '12:00') + '</svg>'; };

/* ---------- icons (24x24, stroke) ---------- */
var I = {
 mail:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 8l9 6 9-6"/>',
 tool:'<path d="M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3l9-9a4 4 0 0 0-2-2z"/>',
 talk:'<path d="M4 5h16v10H10l-5 4v-4H4z"/>',
 flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
 people:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20a6 6 0 0 1 12 0M14 20a4.5 4.5 0 0 1 8 0"/>',
 food:'<path d="M5 3v8a3 3 0 0 0 6 0V3M8 3v18M17 3c-2 2-2 7 0 9v9"/>',
 pen:'<path d="M15 4l5 5L9 20H4v-5z"/><path d="M13 6l5 5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
 laptop:'<rect x="5" y="5" width="14" height="10" rx="1"/><path d="M2 19h20l-2-4H4z"/>',
 sleep:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',
 heart:'<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.5M4 12h.5M4 18h.5"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
 doc:'<path d="M6 2h9l4 4v16H6z"/><path d="M14 2v5h5M9 12h7M9 16h7"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 run:'<circle cx="14" cy="4" r="2"/><path d="M6 21l3-6 3 2 1-5 4 3M9 9l4-2 3 3"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 car:'<path d="M3 16v-4l2-5h14l2 5v4H3z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
 game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15 12h.5M18 13h.5"/>',
 home:'<path d="M3 11l9-7 9 7v9H3z"/><path d="M10 20v-6h4v6"/>',
 drop:'<path d="M12 3s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12z"/>',
 leaf:'<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8"/>',
 apple:'<path d="M12 8c-3-2-8-1-8 5s4 8 8 7c4 1 8-1 8-7s-5-7-8-5zM12 8c0-2 1-4 3-5"/>',
 cookie:'<circle cx="12" cy="12" r="9"/><path d="M9 9h.5M14 8h.5M15 13h.5M9 15h.5M12 12h.5"/>',
 cup:'<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2"/>',
 ferry:'<path d="M3 15h18l-3 5H6zM6 15V9h12v6M10 9V5h4v4"/>',
 map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
 cards:'<rect x="4" y="3" width="12" height="17" rx="2"/><path d="M19 7l2 1-4 13-5-2"/>',
 star:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 pin:'<path d="M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 check:'<path d="M4 12l5 5L20 6"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 next:'<path d="M9 5l7 7-7 7"/>',
 undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 play:'<path d="M7 4l13 8-13 8z"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
};
A.icon = function(k, cls){ return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[k] || I.star) + '</svg>'; };

/* ---------- forecast weather icons ---------- */
A.fc = {
 sun:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="#ffd23f"/><g stroke="#f5a300" stroke-width="2" stroke-linecap="round"><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></g></svg>',
 cloud:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="9" r="4" fill="#ffd23f"/><path d="M7 19a4 4 0 0 1 .6-8 5 5 0 0 1 9.6 1.5A3.3 3.3 0 0 1 17 19z" fill="#9fb0bc"/></svg>',
 crowded:'<svg viewBox="0 0 24 24" fill="#8b4dff" aria-hidden="true"><circle cx="6" cy="8" r="2.6"/><circle cx="12" cy="7" r="2.6"/><circle cx="18" cy="8" r="2.6"/><path d="M1.5 19a4.5 4.5 0 0 1 9 0zM7.5 19a4.5 4.5 0 0 1 9 0zM13.5 19a4.5 4.5 0 0 1 9 0z"/></svg>'
};

/* ---------- the gull ---------- */
/* extra gear drawings by slot (A.gull draws these too) */
A.gx = {
 head:{earmuffs:'<path d="M142 64 Q162 30 184 60" fill="none" stroke="#333" stroke-width="5"/><circle cx="144" cy="68" r="9" fill="#ff5a4e" stroke="#a3231a" stroke-width="2"/><circle cx="182" cy="62" r="6" fill="#ff5a4e" stroke="#a3231a" stroke-width="2"/>'},
 face:{goggles:'<path d="M157 62 L144 58" stroke="#2f6bff" stroke-width="3"/><rect x="156" y="56" width="24" height="15" rx="6" fill="#bfe9ff" fill-opacity=".55" stroke="#2f6bff" stroke-width="2.6"/>'},
 neck:{},
 hold:{
  gavel:'<g transform="rotate(-30 60 152)"><rect x="57" y="140" width="6" height="34" rx="2" fill="#a0612d"/><rect x="44" y="130" width="32" height="14" rx="4" fill="#7a4520"/></g>',
  crayon:'<g transform="rotate(-20 52 160)">' + ['#ff5a4e', '#2f6bff', '#14b37d'].map(function(c, i){ return '<rect x="' + (40 + i * 9) + '" y="140" width="7" height="34" rx="2" fill="' + c + '"/><path d="M' + (40 + i * 9) + ' 140 L' + (43.5 + i * 9) + ' 132 L' + (47 + i * 9) + ' 140Z" fill="' + c + '"/>'; }).join('') + '</g>',
  clipboard:'<g transform="rotate(-10 52 160)"><rect x="34" y="138" width="34" height="42" rx="3" fill="#b07a3e"/><rect x="38" y="144" width="26" height="32" fill="#fff"/><rect x="44" y="134" width="14" height="8" rx="2" fill="#8b98a3"/><path d="M42 152 h18 M42 159 h18 M42 166 h12" stroke="#2f6bff" stroke-width="2"/></g>',
  stamp:'<g transform="rotate(-12 56 158)"><rect x="52" y="132" width="9" height="22" rx="4" fill="#7a4520"/><rect x="42" y="152" width="29" height="10" rx="2" fill="#333"/><rect x="42" y="162" width="29" height="4" fill="#ff3b30"/></g>',
  calc:'<g transform="rotate(-10 52 160)"><rect x="36" y="138" width="30" height="40" rx="4" fill="#3a3f5c"/><rect x="40" y="142" width="22" height="9" rx="1" fill="#b8f0c8"/>' + [0, 1, 2].map(function(r){ return [0, 1, 2].map(function(c){ return '<rect x="' + (40 + c * 8) + '" y="' + (155 + r * 7) + '" width="6" height="5" rx="1" fill="#fff"/>'; }).join(''); }).join('') + '</g>'}
};
A.gull = function(o){
  o = o || {};
  var adult = o.adult, eq = o.eq || {}, m = o.mood || 'smug', mini = o.mini;
  var C = adult ? {b:'#ffffff', w:'#a9b8c4', tip:'#1b1b1b', beak:'#ffc400', eye:'#f2e48e', ring:'#e2231a', leg:'#f0a0a0'} : {b:'#d9c3a5', w:'#a3876a', tip:'#4a3a2c', beak:'#3b3028', eye:'#2a211a', ring:'none', leg:'#c9a38a'};
  var vb = mini ? '120 30 100 100' : '0 0 220 200';
  var g = mini ? '' : '<ellipse cx="108" cy="190" rx="58" ry="6" fill="#000" opacity=".14"/>';
  g += '<path d="M100 156 L98 184 M118 156 L120 184" stroke="' + C.leg + '" stroke-width="5" stroke-linecap="round"/><path d="M90 185 h16 M112 185 h16" stroke="' + C.leg + '" stroke-width="5" stroke-linecap="round"/>';
  g += '<path d="M48 118 L18 112 L24 126 L46 128Z" fill="' + C.b + '"/>';
  g += '<path d="M166 102 C178 128 156 162 112 162 C80 162 56 146 44 122 C76 112 120 92 166 102Z" fill="' + C.b + '"/>';
  g += '<path d="M146 76 C140 92 140 104 150 114 L172 108 C180 96 182 86 180 76Z" fill="' + C.b + '"/>';
  g += '<circle cx="162" cy="70" r="22" fill="' + C.b + '"/>';
  if(!adult) g += '<g fill="#8a6b4d" opacity=".55"><circle cx="80" cy="140" r="2.6"/><circle cx="96" cy="150" r="2.2"/><circle cx="120" cy="150" r="2.6"/><circle cx="140" cy="140" r="2.2"/><circle cx="152" cy="62" r="2"/><circle cx="148" cy="76" r="2"/><circle cx="160" cy="52" r="1.8"/><circle cx="66" cy="132" r="2.2"/></g>';
  var wing = m === 'happy' || m === 'proud' ? ' transform="rotate(-10 148 100)"' : '';
  g += '<g' + wing + '><path d="M148 100 C124 92 84 96 52 104 L14 103 C30 112 62 126 102 132 C130 132 146 120 148 100Z" fill="' + C.w + '"/><path d="M66 106 C90 104 118 108 140 104" fill="none" stroke="' + (adult ? '#8d9ca8' : '#7d6650') + '" stroke-width="2"/><path d="M52 104 L14 103 C24 110 38 117 54 121Z" fill="' + C.tip + '"/><circle cx="26" cy="107" r="2.2" fill="#fff"/><circle cx="38" cy="111" r="2.2" fill="#fff"/></g>';
  if(m === 'shock' || m === 'talk') g += '<path d="M181 66 L208 70 Q213 73 206 75 L184 72Z" fill="' + C.beak + '"/><path d="M183 76 L202 84 Q204 88 198 88 L182 80Z" fill="' + C.beak + '"/><path d="M184 72 L202 80" stroke="#7a1010" stroke-width="3"/>';
  else g += '<path d="M181 66 L208 70 Q213 74 208 78 L198 82 Q192 80 183 78Z" fill="' + C.beak + '"/>' + (adult ? '<circle cx="201" cy="79" r="2.4" fill="#e2231a"/>' : '');
  if(m === 'happy' || m === 'proud') g += '<path d="M161 66 Q168 58 175 66" fill="none" stroke="#222" stroke-width="3.2" stroke-linecap="round"/>';
  else {
    var er = m === 'shock' ? 7 : 5.5;
    g += '<circle cx="168" cy="64" r="' + er + '" fill="' + C.eye + '" stroke="' + C.ring + '" stroke-width="1.6"/><circle cx="169.5" cy="64" r="' + (m === 'shock' ? 1.8 : 2.4) + '" fill="#111"/>';
    if(m === 'tired') g += '<path d="M158 57 Q166 54 176 58 L176 66 Q166 63 158 67Z" fill="' + C.b + '"/>';
    else if(m === 'smug') g += '<path d="M158 57 Q166 54 176 58 L176 62 Q166 60 158 63Z" fill="' + C.b + '"/>';
  }
  g += m === 'shock' ? '<path d="M156 50 L176 52" stroke="#2a2a2a" stroke-width="2.6" stroke-linecap="round"/>' : m === 'think' ? '<path d="M157 54 L177 58" stroke="#2a2a2a" stroke-width="2.6" stroke-linecap="round"/>' : '<path d="M157 56 L177 59" stroke="#2a2a2a" stroke-width="2.6" stroke-linecap="round"/>';
  if(m === 'happy' || m === 'proud') g += '<circle cx="160" cy="76" r="4" fill="#ff8fa3" opacity=".6"/>';
  var H = {hardhat:'<path d="M141 56 Q162 20 186 52Z" fill="#ffc400" stroke="#9c7600" stroke-width="2"/><rect x="136" y="50" width="56" height="7" rx="3" fill="#e5ae00"/>',
    cap:'<path d="M142 54 Q162 24 184 50 L186 56 L140 56Z" fill="#1d2b5a"/><path d="M178 53 Q194 52 200 58 L180 59Z" fill="#111a3a"/><circle cx="162" cy="43" r="4" fill="#ffc400"/>',
    headset:'<path d="M146 72 Q146 34 180 46" fill="none" stroke="#222" stroke-width="5"/><rect x="138" y="64" width="14" height="22" rx="6" fill="#ff4fa3"/>',
    beanie:'<path d="M141 56 Q162 18 186 54Z" fill="#14b37d"/><rect x="138" y="50" width="52" height="9" rx="4" fill="#06613f"/><circle cx="162" cy="27" r="6" fill="#ffc400"/>'};
  var F = {glasses:'<circle cx="168" cy="64" r="8.5" fill="none" stroke="#222" stroke-width="2.5"/><path d="M159.5 63 L146 60" stroke="#222" stroke-width="2.5"/>',
    shades:'<rect x="157" y="58" width="22" height="12" rx="5" fill="#111"/><path d="M157 62 L145 59" stroke="#111" stroke-width="3"/><path d="M162 61 l5 0" stroke="#fff" stroke-width="2" opacity=".6"/>'};
  var K = {stetho:'<path d="M146 92 Q160 120 176 90" fill="none" stroke="#555" stroke-width="3.5"/><circle cx="160" cy="112" r="6" fill="#cfd6dc" stroke="#555" stroke-width="2"/>',
    lanyard:'<path d="M146 92 L158 116 L174 90" fill="none" stroke="#2f6bff" stroke-width="4"/><rect x="150" y="114" width="18" height="22" rx="3" fill="#fff" stroke="#2f6bff" stroke-width="2"/><rect x="154" y="119" width="10" height="7" fill="#2f6bff"/>',
    tie:'<path d="M156 96 L168 96 L164 104 L170 132 L162 140 L154 132 L160 104Z" fill="#ff5a4e"/>',
    scarf:'<path d="M142 88 Q160 104 180 86 L182 96 Q160 116 140 98Z" fill="#2f6bff"/><path d="M150 100 L144 128 L156 128 L160 104" fill="#2f6bff"/><path d="M147 110 L157 110 M146 118 L156 118" stroke="#fff" stroke-width="3"/>',
    whistle:'<path d="M146 92 Q160 114 176 90" fill="none" stroke="#ff5a4e" stroke-width="2.5"/><rect x="152" y="106" width="16" height="9" rx="4" fill="#b8c2ca"/>'};
  var O = {rakmacka:'<g transform="rotate(-8 208 78)"><rect x="196" y="72" width="28" height="10" rx="3" fill="#d9a35b"/><path d="M198 72 q4 -7 8 0 q4 -7 8 0 q4 -7 8 0" fill="#ff8f7a" stroke="#e0624b" stroke-width="1.2"/></g>',
    wrench:'<g transform="rotate(35 70 150)"><rect x="66" y="124" width="9" height="46" rx="3" fill="#8b98a3"/><path d="M62 116 a10 10 0 1 0 17 0 l-4 6 h-9z" fill="#8b98a3"/></g>',
    notebook:'<g transform="rotate(-10 52 160)"><rect x="38" y="142" width="30" height="38" rx="3" fill="#ff8a1f"/><path d="M44 154 h18 M44 161 h18 M44 168 h12" stroke="#fff" stroke-width="2"/></g>'};
  var GX = A.gx || {}; ['head','face','neck','hold'].forEach(function(k, i){ var d = [H, F, K, O][i], x = GX[k] || {}; Object.keys(x).forEach(function(q){ d[q] = x[q]; }); });
  if(eq.neck && K[eq.neck]) g += K[eq.neck];
  if(eq.head && H[eq.head]) g += H[eq.head];
  if(eq.face && F[eq.face]) g += F[eq.face];
  if(eq.hold && O[eq.hold] && !(eq.hold === 'rakmacka' && (m === 'shock' || m === 'talk'))) g += O[eq.hold];
  var tilt = m === 'proud' ? ' transform="rotate(-4 110 150)"' : m === 'think' ? ' transform="rotate(3 110 150)"' : '';
  return '<svg class="gull" viewBox="' + vb + '" aria-hidden="true"><g class="gb"' + tilt + '>' + g + '</g></svg>';
};
})();

