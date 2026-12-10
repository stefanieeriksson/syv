// js/art/art2.js: drawings, round 6: new job and branch stickers, gull gear, scenes and buildings
/* Nästa Hållplats, round 6 drawings: new job stickers, branch stickers, gull gear, scenes and buildings. */
(function(){
var A = window.ART, J = A._J, S = A._S, T = A._T, Y = '#ffd23f', T2 = 'rgba(255,255,255,.45)';
var SH = '<ellipse cx="50" cy="90" rx="30" ry="4" fill="currentColor" opacity=".28"/>';
function gear(cx, cy, r, n, hole){
  var p = '', i, a, r2 = r * .78;
  for(i = 0; i < n * 2; i++){ a = Math.PI * i / n; var rr = i % 2 ? r2 : r, a1 = a - Math.PI / n / 2.4, a2 = a + Math.PI / n / 2.4;
    p += (i ? 'L' : 'M') + (cx + rr * Math.cos(a1)).toFixed(1) + ' ' + (cy + rr * Math.sin(a1)).toFixed(1) + 'L' + (cx + rr * Math.cos(a2)).toFixed(1) + ' ' + (cy + rr * Math.sin(a2)).toFixed(1); }
  return p + 'Z' + (hole ? 'M' + (cx + hole) + ' ' + cy + 'a' + hole + ' ' + hole + ' 0 1 0 ' + (-2 * hole) + ' 0a' + hole + ' ' + hole + ' 0 1 0 ' + (2 * hole) + ' 0Z' : '');
}

/* ---------- job stickers (100 x 100) ---------- */
J.jurist = SH + '<rect x="46" y="16" width="8" height="64" rx="3" fill="#fff"/><rect x="30" y="80" width="40" height="8" rx="3" fill="#fff"/><path d="M18 30 H82" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="16" r="6" fill="' + Y + '"/>' +
 '<path d="M22 31 L12 56 M22 31 L32 56 M78 31 L68 56 M78 31 L88 56" stroke="#fff" stroke-width="2.5"/><path d="M8 56 H36 a14 10 0 0 1 -28 0Z" fill="' + Y + '"/><path d="M64 56 H92 a14 10 0 0 1 -28 0Z" fill="#fff"/>';
J.barnskot = SH + '<rect x="14" y="56" width="28" height="28" rx="4" fill="#fff"/><text x="28" y="78" text-anchor="middle" font-size="20" font-weight="800" font-family="Bricolage Grotesque,sans-serif" fill="currentColor">A</text>' +
 '<rect x="46" y="56" width="28" height="28" rx="4" fill="' + Y + '"/><text x="60" y="78" text-anchor="middle" font-size="20" font-weight="800" font-family="Bricolage Grotesque,sans-serif" fill="currentColor">B</text>' +
 '<rect x="30" y="26" width="28" height="28" rx="4" fill="#fff" transform="rotate(-8 44 40)"/><text x="44" y="48" text-anchor="middle" font-size="20" font-weight="800" font-family="Bricolage Grotesque,sans-serif" fill="currentColor" transform="rotate(-8 44 40)">C</text>' +
 '<path d="M80 30 c-3 -5 -10 -2 -8 3 l8 8 l8 -8 c2 -5 -5 -8 -8 -3Z" fill="#ff5a4e"/>';
J.systemvet = SH + '<rect x="10" y="14" width="30" height="20" rx="4" fill="#fff"/><rect x="60" y="14" width="30" height="20" rx="4" fill="#fff"/><path d="M50 46 L66 58 L50 70 L34 58Z" fill="' + Y + '"/><rect x="35" y="76" width="30" height="14" rx="4" fill="#fff"/>' +
 '<path d="M25 34 V58 H34 M75 34 V58 H66 M50 70 V76" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><path d="M17 24 h16 M67 24 h16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';
J.hr = SH + '<circle cx="32" cy="34" r="12" fill="#fff"/><path d="M12 80 q0 -28 20 -28 q20 0 20 28Z" fill="#fff"/><circle cx="68" cy="34" r="12" fill="' + Y + '"/><path d="M48 80 q0 -28 20 -28 q20 0 20 28Z" fill="' + Y + '"/>' +
 '<path d="M50 16 c-3 -5 -10 -2 -8 3 l8 8 l8 -8 c2 -5 -5 -8 -8 -3Z" fill="#ff5a4e"/>';
J.handlagg = SH + '<path d="M14 26 H40 L46 32 H86 V84 H14Z" fill="' + T2 + '"/><rect x="20" y="20" width="52" height="64" rx="4" fill="#fff"/><path d="M28 34 h36 M28 44 h36 M28 54 h24" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>' +
 '<g transform="rotate(-14 66 70)"><rect x="50" y="60" width="34" height="20" rx="4" fill="none" stroke="#ff3b30" stroke-width="4"/><text x="67" y="75" text-anchor="middle" font-size="12" font-weight="800" font-family="Bricolage Grotesque,sans-serif" fill="#ff3b30">OK</text></g>';
J.projled = SH + '<path d="M14 16 V86" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="18" y="20" width="34" height="11" rx="5" fill="#fff"/><rect x="34" y="37" width="30" height="11" rx="5" fill="#fff"/><rect x="48" y="54" width="34" height="11" rx="5" fill="' + Y + '"/><rect x="26" y="71" width="26" height="11" rx="5" fill="#fff" opacity=".7"/>' +
 '<path d="M84 14 V40" stroke="#fff" stroke-width="3"/><path d="M84 14 H96 L92 20 L96 26 H84Z" fill="#ff3b30"/>';
J.ingmaskin = SH + '<circle cx="46" cy="48" r="30" fill="#fff"/><circle cx="46" cy="48" r="17" fill="currentColor"/><circle cx="46" cy="48" r="9" fill="#fff"/>' +
 [0, 1, 2, 3, 4, 5, 6, 7].map(function(i){ var a = i * Math.PI / 4; return '<circle cx="' + (46 + 23.5 * Math.cos(a)).toFixed(1) + '" cy="' + (48 + 23.5 * Math.sin(a)).toFixed(1) + '" r="4.6" fill="' + Y + '"/>'; }).join('') +
 '<g transform="rotate(40 80 74)"><rect x="76" y="56" width="8" height="34" rx="3" fill="#fff"/><path d="M71 52 a9 9 0 1 0 18 0 l-4 5 h-10z" fill="#fff"/></g>';
J.ingbygg = SH + '<path d="M6 78 H94" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M14 78 Q50 30 86 78" fill="none" stroke="#fff" stroke-width="7"/><path d="M26 58 V78 M38 46 V78 M50 42 V78 M62 46 V78 M74 58 V78" stroke="#fff" stroke-width="3"/>' +
 '<path d="M80 12 V50 M62 14 H96" stroke="' + Y + '" stroke-width="4" stroke-linecap="round"/><path d="M90 14 V30" stroke="' + Y + '" stroke-width="2"/><rect x="86" y="30" width="8" height="7" fill="' + Y + '"/>';
J.ingkemi = SH + '<path d="M40 12 H60 M44 12 V38 L22 80 a6 6 0 0 0 5 8 H73 a6 6 0 0 0 5 -8 L56 38 V12" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M33 62 H67 L76 80 a4 4 0 0 1 -4 5 H28 a4 4 0 0 1 -4 -5Z" fill="' + Y + '"/>' +
 '<circle cx="42" cy="74" r="4" fill="#fff"/><circle cx="56" cy="70" r="3" fill="#fff"/><circle cx="76" cy="26" r="5" fill="#fff" opacity=".8"/><circle cx="84" cy="14" r="3.5" fill="#fff" opacity=".6"/>';
J.ingel = SH + '<rect x="24" y="22" width="52" height="52" rx="6" fill="#fff"/>' + [30, 42, 54, 66].map(function(x){ return '<path d="M' + x + ' 12 V22 M' + x + ' 74 V84" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'; }).join('') +
 '<path d="M54 28 L38 52 H50 L44 70 L62 44 H50Z" fill="' + Y + '"/>';
J.ingdata = SH + '<rect x="10" y="16" width="80" height="58" rx="6" fill="#fff"/><rect x="10" y="16" width="80" height="12" rx="6" fill="' + T2 + '"/><circle cx="18" cy="22" r="2.5" fill="#ff5a4e"/><circle cx="26" cy="22" r="2.5" fill="' + Y + '"/>' +
 '<path d="M32 40 L22 50 L32 60 M68 40 L78 50 L68 60 M56 36 L44 64" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="40" y="80" width="20" height="6" rx="2" fill="' + Y + '"/>';
J.indek = SH + '<path d="' + gear(36, 56, 24, 9, 9) + '" fill="#fff" fill-rule="evenodd"/><path d="M48 52 L62 38 L72 46 L90 22" fill="none" stroke="' + Y + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 20 H92 V32" fill="none" stroke="' + Y + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
J.ingenergi = SH + '<circle cx="74" cy="22" r="12" fill="' + Y + '"/><g stroke="' + Y + '" stroke-width="3" stroke-linecap="round"><path d="M74 4 v-2 M92 22 h2 M88 9 l2 -2"/></g>' +
 '<path d="M10 72 L28 38 H78 L60 72Z" fill="#fff"/><path d="M22 52 H72 M17 62 H66 M36 38 L28 72 M53 38 L44 72" stroke="currentColor" stroke-width="2.5"/><path d="M40 72 V86 M30 86 H52" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';

/* ---------- gull gear ---------- */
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

/* ---------- scenes (400 x 220) ---------- */
var sky = A._sky, win = A._win, floor = A._floor;
S.court = function(t){ return '<rect width="400" height="220" fill="#ead9c2"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function(i){ return '<rect x="' + (i * 50) + '" y="0" width="46" height="176" fill="#d9bf9c"/>'; }).join('') + floor('#8a5a34') +
 '<circle cx="200" cy="122" r="13" fill="#ffd23f" stroke="#b8860b" stroke-width="2.5"/><path d="M200 113 V131 M192 117 H208 M192 117 L189 124 M192 117 L195 124 M208 117 L205 124 M208 117 L211 124" stroke="#7a4f00" stroke-width="1.6"/>' +
 '<circle cx="165" cy="148" r="8" fill="#3a3f5c"/><circle cx="200" cy="146" r="9" fill="#3a3f5c"/><circle cx="235" cy="148" r="8" fill="#3a3f5c"/>' +
 '<rect x="110" y="152" width="180" height="24" fill="#7a4520"/><rect x="104" y="148" width="192" height="8" rx="2" fill="#5c3316"/><rect x="16" y="156" width="58" height="20" fill="#a0612d"/><rect x="326" y="156" width="58" height="20" fill="#a0612d"/>' +
 '<rect x="40" y="146" width="10" height="10" rx="2" fill="#fff"/><rect x="350" y="146" width="10" height="10" rx="2" fill="#fff"/>'; };
S.preschool = function(t){ return '<rect width="400" height="220" fill="#fff1c9"/>' + win(24, 112, 100, 56, t) + floor('#9fd8a8') +
 '<path d="M150 116 h240" stroke="#ff8a1f" stroke-width="2.5"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function(i){ return '<path d="M' + (156 + i * 29) + ' 117 l9 15 l9 -15Z" fill="' + ['#ff5a4e', '#2f6bff', '#14b37d', '#ffd23f', '#ff4fa3', '#8b4dff', '#ff8a1f', '#14b37d'][i] + '"/>'; }).join('') +
 '<rect x="160" y="138" width="56" height="34" rx="3" fill="#fff" stroke="#c9b27a" stroke-width="2.5"/><circle cx="176" cy="152" r="7" fill="#ffd23f"/><path d="M190 168 l8 -16 l10 16Z" fill="#14b37d"/>' +
 '<rect x="232" y="154" width="70" height="7" rx="2" fill="#ff8a1f"/><path d="M240 161 v15 M294 161 v15" stroke="#8f4300" stroke-width="4"/>' +
 '<rect x="320" y="158" width="18" height="18" rx="2" fill="#2f6bff"/><rect x="340" y="158" width="18" height="18" rx="2" fill="#ff5a4e"/><rect x="330" y="140" width="18" height="18" rx="2" fill="#ffd23f"/>' +
 '<circle cx="140" cy="168" r="8" fill="#ff4fa3"/>'; };
S.engine = function(t){ return '<rect width="400" height="220" fill="#2b3446"/>' + floor('#556070') +
 '<path d="M0 116 H400 M0 126 H400" stroke="#8b98a3" stroke-width="6"/><path d="M0 116 H400" stroke="#ff8a1f" stroke-width="2.5" stroke-dasharray="10 14"/><path d="M70 126 V176 M330 126 V150" stroke="#8b98a3" stroke-width="6"/>' +
 '<rect x="110" y="136" width="180" height="40" rx="5" fill="#6b7a8c"/><rect x="118" y="130" width="164" height="10" rx="3" fill="#8b98a3"/>' + [0, 1, 2, 3, 4].map(function(i){ return '<rect x="' + (126 + i * 32) + '" y="144" width="22" height="26" rx="3" fill="#4a5566"/>'; }).join('') +
 [36, 364].map(function(x){ return '<circle cx="' + x + '" cy="150" r="15" fill="#e6edf3" stroke="#3a3f5c" stroke-width="3.5"/><path d="M' + x + ' 150 l8 -7" stroke="#ff3b30" stroke-width="2.5" stroke-linecap="round"/>'; }).join('') +
 '<circle cx="300" cy="122" r="5" fill="#ff3b30"/>'; };
S.site = function(t){ var k = A.sky(t); return sky(0, 0, 400, 220, t) + '<rect x="0" y="176" width="400" height="44" fill="#b98a55"/><rect x="0" y="171" width="400" height="7" fill="#8a6338"/>' +
 '<path d="M320 176 V90 M320 92 H170 M320 92 H360" stroke="#ffc400" stroke-width="6" stroke-linecap="square"/><path d="M320 92 L344 106 L320 120 L344 134 L320 148 L344 162 L320 176" stroke="#ffc400" stroke-width="2" fill="none"/>' +
 '<path d="M200 92 V128" stroke="#333" stroke-width="1.6"/><rect x="188" y="128" width="24" height="12" fill="' + (k.night ? '#555' : '#888') + '"/>' +
 '<rect x="30" y="120" width="130" height="56" fill="none" stroke="#e2e6ea" stroke-width="4"/><path d="M30 148 H160 M73 120 V176 M117 120 V176" stroke="#e2e6ea" stroke-width="3.5"/>' +
 '<path d="M226 176 L236 156 H262 L272 176Z" fill="#ff8a1f"/><rect x="200" y="162" width="18" height="14" fill="#fff"/>'; };
S.lab = function(t){ return '<rect width="400" height="220" fill="#e8f4f2"/>' + win(296, 108, 90, 56, t) + floor('#bcd9d4') +
 '<rect x="18" y="108" width="120" height="52" rx="4" fill="#fff" stroke="#9fb0bc" stroke-width="3.5"/><rect x="24" y="130" width="108" height="26" fill="#d8eef0"/>' +
 '<rect x="0" y="160" width="400" height="10" rx="2" fill="#3a3f5c"/><rect x="18" y="170" width="364" height="6" fill="#cfd8dc"/>' +
 '<path d="M190 160 V146 L181 132 V122 H199 V132 L208 146 V160Z" fill="#fff" stroke="#8b4dff" stroke-width="2.5"/><path d="M186 148 H204 L208 160 H182Z" fill="#8b4dff" opacity=".6"/>' +
 '<rect x="228" y="128" width="9" height="32" rx="4" fill="#fff" stroke="#14b37d" stroke-width="2"/><rect x="229" y="144" width="7" height="15" rx="3" fill="#14b37d"/>' +
 '<rect x="246" y="128" width="9" height="32" rx="4" fill="#fff" stroke="#ff5a4e" stroke-width="2"/><rect x="247" y="150" width="7" height="9" rx="3" fill="#ff5a4e"/>' +
 '<rect x="60" y="138" width="40" height="22" rx="3" fill="#6b7a8c"/><rect x="65" y="142" width="30" height="9" fill="#b8f0c8"/>'; };
S.deck = function(t){ var k = A.sky(t); return sky(0, 0, 400, 150, t) + '<rect x="0" y="128" width="400" height="30" fill="' + (k.night ? '#1a2a6a' : '#2f6bff') + '"/>' +
 '<path d="M0 138 q20 -5 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>' +
 '<rect x="0" y="168" width="400" height="52" fill="#c9d1d9"/><path d="M0 168 H400" stroke="#fff" stroke-width="5"/>' + [20, 80, 140, 200, 260].map(function(x){ return '<path d="M' + x + ' 168 V146" stroke="#fff" stroke-width="3.5"/>'; }).join('') + '<path d="M0 148 H280" stroke="#fff" stroke-width="3.5"/>' +
 '<rect x="290" y="100" width="80" height="68" fill="#fff"/><rect x="300" y="110" width="60" height="12" fill="' + (k.night ? '#ffd23f' : '#5c7896') + '"/><rect x="312" y="76" width="22" height="24" fill="#ff3b30"/>'; };

/* ---------- buildings (60 x 60) ---------- */
var BW = 'var(--bw)';
T.law = function(c, d){ return '<path d="M6 22 L30 8 L54 22Z" fill="' + c + '"/><rect x="6" y="22" width="48" height="4" fill="' + d + '"/>' + [10, 21, 33, 44].map(function(x){ return '<rect x="' + x + '" y="27" width="6" height="25" fill="' + BW + '"/>'; }).join('') + '<rect x="4" y="52" width="52" height="4" fill="' + d + '"/>' +
 '<path d="M30 11 V19 M25 13 H35 M25 13 L23 17 M25 13 L27 17 M35 13 L33 17 M35 13 L37 17" stroke="#fff" stroke-width="1.2"/>'; };
T.preschool = function(c, d){ return '<rect x="10" y="28" width="40" height="28" fill="' + BW + '"/><path d="M5 30 L30 10 L55 30Z" fill="' + c + '"/><rect x="25" y="42" width="10" height="14" rx="5" fill="' + d + '"/>' +
 '<rect x="14" y="34" width="8" height="7" rx="1" fill="#ffd23f"/><rect x="38" y="34" width="8" height="7" rx="1" fill="#ff5a4e"/><circle cx="30" cy="22" r="4" fill="#ffd23f" stroke="#fff" stroke-width="1"/>' +
 '<path d="M50 56 V44 M50 44 l5 -4" stroke="' + d + '" stroke-width="2"/><circle cx="56" cy="38" r="3" fill="#14b37d"/>'; };
T.site = function(c, d){ return '<path d="M42 56 V6 M42 8 H10 M42 8 H54" stroke="#ffc400" stroke-width="3"/><path d="M42 8 L48 14 L42 20 L48 26 L42 32 L48 38 L42 44 L48 50" stroke="#ffc400" stroke-width="1.2" fill="none"/><path d="M16 8 V20" stroke="#555" stroke-width="1"/><rect x="12" y="20" width="8" height="5" fill="' + c + '"/>' +
 '<rect x="6" y="30" width="30" height="26" fill="none" stroke="' + d + '" stroke-width="2.4"/><path d="M6 43 H36 M16 30 V56 M26 30 V56" stroke="' + d + '" stroke-width="1.8"/><rect x="6" y="43" width="30" height="13" fill="' + BW + '" opacity=".7"/>'; };
})();
