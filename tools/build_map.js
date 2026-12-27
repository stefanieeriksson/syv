// tools/build_map.js: makes content/admissions/map.json for the map mode in Vägen dit: Sweden's outline as one SVG path
// and an x,y position for every study town in content/admissions/programs.json.
// Sources (open data, via npm, only when building): world-atlas (Natural Earth, 1:50m) for the outline and cities.json
// (GeoNames) for town positions. Usage: npm i world-atlas topojson-client cities.json (anywhere), then
//   NODE_PATH=<that folder>/node_modules node tools/build_map.js
const fs = require('fs'), path = require('path');
const topo = require('topojson-client'), world = require('world-atlas/countries-50m.json'), cities = require('cities.json');
const ROOT = path.join(__dirname, '..');
const se = topo.feature(world, world.objects.countries).features.find(f => f.id === '752');
// a simple projection that keeps Sweden's shape: longitude squeezed by cos(62°)
const K = 46, LON0 = 10.6, LAT0 = 69.2, C = Math.cos(62 * Math.PI / 180);
const P = (lon, lat) => [+((lon - LON0) * C * K).toFixed(1), +((LAT0 - lat) * K).toFixed(1)];
const polys = se.geometry.type === 'Polygon' ? [se.geometry.coordinates] : se.geometry.coordinates;
const d = polys.map(poly => poly.map(ring => 'M' + ring.map(p => P(p[0], p[1]).join(',')).join('L') + 'Z').join('')).join('');
const xs = [], ys = []; polys.forEach(poly => poly[0].forEach(p => { const q = P(p[0], p[1]); xs.push(q[0]); ys.push(q[1]); }));
// towns: GeoNames first; a few places UHR names that are not towns there get a position by hand (lon, lat)
const HAND = {'stockholms län': [18.07, 59.33], 'gotland': [18.29, 57.64], 'härjedalen': [13.9, 62.3], 'berg': [14.4, 62.95],
  'ås': [14.55, 63.25], 'wången': [13.1, 63.5], 'bispgården': [16.67, 63.03], 'jälla': [17.7, 59.83], 'flyinge': [13.33, 55.75],
  'bäckefors': [12.16, 58.8], 'bäckerfors': [12.16, 58.8], 'alnarp': [13.08, 55.66], 'hammarö': [13.52, 59.33], 'flemingsberg': [17.95, 59.22],
  'reftele': [13.59, 57.18], 'göteborg': [11.97, 57.71], 'grythyttan': [14.53, 59.71], 'orust': [11.7, 58.2], 'sveg': [14.36, 62.03]};
const progs = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/admissions/programs.json'))).p;
const want = [...new Set(progs.map(p => p.o).filter(o => o && o !== 'Distans'))];
const se2 = cities.filter(c => c.country === 'SE');
const town = {}, miss = [];
want.forEach(name => {
  const k = name.toLowerCase(), h = HAND[k];
  const g = !h && se2.filter(c => c.name.toLowerCase() === k).sort((a, b) => (b.pop || 0) - (a.pop || 0))[0];
  const ll = h || (g && [+g.lng, +g.lat]);
  if (ll) town[name] = P(ll[0], ll[1]); else miss.push(name);
});
const out = {w: Math.ceil(Math.max(...xs)) + 4, h: Math.ceil(Math.max(...ys)) + 4, d, town};
fs.writeFileSync(path.join(ROOT, 'content/admissions/map.json'), JSON.stringify(out));
console.log('size', out.w, 'x', out.h, '| path', d.length, 'chars | towns', Object.keys(town).length, '| not placed:', miss.join(', ') || 'none');
