// tools/check.js: checks the game's content for broken links between things. Run: node tools/check.js
// Loads the content, art and game files the way the page does (in boot.js order, with a tiny window/document
// stand-in), then checks that every id one thing points to exists: sectors, stations, jobs, days, tasters,
// game engines, scenes, icons, gear, building types … and that every {sv, en} text has both languages.
// Prints "ok" (plus any warnings) and exits 0, or lists the errors and exits 1.
// Errors break something a player sees. Warnings are allowed but worth fixing (e.g. a job with no sticker yet).
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const FILES = [
  'content/data.js',
  'content/data2.js',
  'content/days.js',
  'content/days2.js',
  'art/art.js',
  'art/art2.js',
  'games/games.js',
  'games/games2.js'
];

// ---------- load ----------
const noop = () => {};
global.window = global;
global.addEventListener = global.removeEventListener = noop;
global.document = { addEventListener: noop, removeEventListener: noop, createElement: () => ({ style: {} }) };
for (const f of FILES) {
  try {
    (0, eval)(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'));
  } catch (e) {
    console.log('ERROR could not load js/' + f + ': ' + e.message);
    process.exit(1);
  }
}
const N = global.NS, A = global.ART, G = global.GAMES;

const errors = [], warnings = [];
const err = m => errors.push(m);
const warn = m => warnings.push(m);
const keys = o => (Array.isArray(o) ? o.map(x => x.id) : Object.keys(o || {}));
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

// ---------- lookups ----------
const sectors = new Set(keys(N.sectors));
const stations = new Set(keys(N.stations));
const jobs = new Set(keys(N.jobs));
const more = new Set(keys(N.more));
const dayJobs = new Set(keys(N.dayJob));
const branches = new Set(keys(N.engBranches));
const wpJobs = new Set((N.workplaces || []).flatMap(w => w.j || []));
const anyJob = id => jobs.has(id) || more.has(id) || dayJobs.has(id) || branches.has(id);
const riasec = new Set(keys(N.riasec));
const styles = new Set(keys(N.styleNames));
const gear = new Set(keys(N.gear));
const routeTypes = new Set(keys(N.routeTypes));
const wpTypes = new Set(N.wpTypes);
const hobbyGroups = new Set(keys(N.hobbyGroups));
const scenes = new Set(keys(A._S));
const buildings = new Set(keys(A._T));
const stickers = new Set(keys(A._J));
const fc = new Set(keys(A.fc));
const engines = new Set(Object.keys(G).filter(k => k[0] !== '_'));
// A.icon falls back to the star for unknown names, so an icon exists if it draws something else (or is 'star').
const STAR = A.icon('star');
const iconOk = k => k === 'star' || A.icon(k) !== STAR;

for (const id of jobs) if (more.has(id)) err(`job ${id} is both a playable job (NS.jobs) and a neighbour (NS.more)`);
for (const id of dayJobs) if (jobs.has(id) || more.has(id)) err(`dayJob ${id} clashes with a job id`);

const riasecOk = (where, r) => {
  if (r == null) return;
  if (typeof r !== 'string' || ![...r].every(c => riasec.has(c))) err(`${where}: RIASEC code "${r}" has letters outside ${[...riasec].join('')}`);
};

// ---------- jobs (playable) and neighbours ----------
const checkJob = (id, j, kind) => {
  const w = `${kind} ${id}`;
  if (!sectors.has(j.sec)) err(`${w}: unknown sector "${j.sec}"`);
  riasecOk(w, j.r);
  (j.s || []).forEach(s => styles.has(s) || err(`${w}: unknown work style "${s}"`));
  if (j.fc != null && !fc.has(j.fc)) err(`${w}: unknown forecast "${j.fc}"`);
  for (const f of ['at', 'emp']) if (f in j) err(`${w}: has "${f}", but jobs are no longer linked to tram stops (list the job in a workplace's j instead)`);
  if (!wpJobs.has(id)) err(`${w}: no workplace lists this job (add it to a workplace's j in NS.workplaces); the job page needs at least one`);
  if (!stickers.has(j.art || id)) warn(`${w}: no sticker drawn yet (ART job "${j.art || id}"); it shows the engineer's gear`);
};
for (const id of jobs) {
  const j = N.jobs[id];
  checkJob(id, j, 'job');
  if (j.gear != null && !gear.has(j.gear)) err(`job ${id}: unknown gear "${j.gear}"`);
  (j.routes || []).forEach(r => routeTypes.has(r.k) || err(`job ${id}: unknown route type "${r.k}"`));
  (j.nb || []).forEach(n => anyJob(n) || err(`job ${id}: neighbour "${n}" in nb is not a job`));
  if (j.piv) (j.piv.p || []).forEach(p => !p.to || anyJob(p.to) || err(`job ${id}: pivot to "${p.to}" is not a job`));
  if (!N.days[id]) err(`job ${id}: playable job has no day in NS.days`);
}
for (const id of more) {
  const j = N.more[id];
  checkJob(id, j, 'neighbour');
  if (j.p != null && j.p !== '' && !jobs.has(j.p)) err(`neighbour ${id}: parent job "${j.p}" is not a playable job`);
}
for (const id of dayJobs) {
  const d = N.dayJob[id];
  if (!jobs.has(d.base)) err(`dayJob ${id}: base "${d.base}" is not a playable job`);
  if (d.gear != null && !gear.has(d.gear)) err(`dayJob ${id}: unknown gear "${d.gear}"`);
  riasecOk(`dayJob ${id}`, d.r);
  if (!stickers.has(d.art || id)) warn(`dayJob ${id}: no sticker drawn yet`);
  if (!N.days[id]) err(`dayJob ${id}: has no day in NS.days`);
}
(N.engBranches || []).forEach(b => {
  if (b.sec && !sectors.has(b.sec)) err(`branch ${b.id}: unknown sector "${b.sec}"`);
  if (b.day && !N.days[b.day]) err(`branch ${b.id}: day "${b.day}" does not exist`);
  if (!stickers.has(b.art || b.id)) warn(`branch ${b.id}: no sticker drawn yet`);
});

// ---------- map: stations, lines, workplaces ----------
(N.stations || []).forEach(s => 'emp' in s && err(`station ${s.id}: has "emp", but stops are only drawn on the map now (remove it)`));
(N.lines || []).forEach((l, i) => (l.p || []).forEach(s => stations.has(s) || err(`line ${l.n || i}: unknown station "${s}"`)));
(N.workplaces || []).forEach(w => {
  const x = `workplace ${w.id}`;
  // NS.wpTypes is only a reference list (the app draws from ART building types), so this is a warning.
  if (!wpTypes.has(w.ty)) warn(`${x}: type "${w.ty}" is missing from the NS.wpTypes list`);
  if (!buildings.has(w.ty)) err(`${x}: no building drawing for type "${w.ty}"`);
  if (w.sec && !sectors.has(w.sec)) err(`${x}: unknown sector "${w.sec}"`);
  if ('near' in w) err(`${x}: has "near", but tram stops are only drawn on the map now (remove it)`);
  (w.j || []).forEach(k => anyJob(k) || err(`${x}: job "${k}" does not exist`));
});
const wpIds = keys(N.workplaces);
wpIds.forEach((id, i) => wpIds.indexOf(id) !== i && err(`workplace id "${id}" is used twice`));

// ---------- hobbies, scenarios, badges ----------
(N.hobbies || []).forEach(h => {
  if (!hobbyGroups.has(h.g)) err(`hobby ${h.id}: unknown group "${h.g}"`);
  (h.jobs || []).forEach(k => anyJob(k) || err(`hobby ${h.id}: job "${k}" does not exist`));
  riasecOk(`hobby ${h.id}`, h.r);
  if (h.gear != null && !gear.has(h.gear)) err(`hobby ${h.id}: unknown gear "${h.gear}"`);
});
(N.scenarios || []).forEach((s, i) => {
  if (s.ic && !iconOk(s.ic)) err(`scenario ${i + 1}: unknown icon "${s.ic}"`);
  (s.o || []).forEach(o => {
    riasecOk(`scenario ${i + 1}`, o[1]);
    if (o[2] && !iconOk(o[2])) err(`scenario ${i + 1}: unknown icon "${o[2]}"`);
  });
});

// ---------- days and tasters ----------
const usedTasters = new Set();
for (const [id, day] of Object.entries(N.days)) {
  if (!jobs.has(id) && !dayJobs.has(id)) err(`day ${id}: belongs to no playable job or dayJob`);
  (day.steps || []).forEach((s, i) => {
    const w = `day ${id} step ${i + 1}`;
    if (s.tsr) {
      usedTasters.add(s.tsr);
      if (!N.tasters[s.tsr]) err(`${w}: taster "${s.tsr}" does not exist`);
      return;
    }
    if (!scenes.has(s.sc)) err(`${w}: unknown scene "${s.sc}" (it would quietly show the office)`);
    (s.c || []).forEach((c, k) => {
      if (!iconOk(c[1])) err(`${w} choice ${k + 1}: unknown icon "${c[1]}"`);
      riasecOk(`${w} choice ${k + 1}`, c[3]);
    });
  });
}
for (const [id, t] of Object.entries(N.tasters)) {
  if (!engines.has(t.g)) err(`taster ${id}: game engine "${t.g}" does not exist in GAMES`);
  if (!usedTasters.has(id)) warn(`taster ${id}: not used in any day`);
}

// ---------- every {sv, en} text has both languages ----------
const seen = new Set();
const walk = (v, where) => {
  if (!v || typeof v !== 'object' || seen.has(v)) return;
  seen.add(v);
  if (!Array.isArray(v) && (has(v, 'sv') || has(v, 'en'))) {
    const empty = x => x == null || x === '' || (Array.isArray(x) && !x.length);
    if (empty(v.sv) || empty(v.en)) err(`${where}: text is missing ${empty(v.sv) ? 'Swedish' : 'English'}`);
    else if (Array.isArray(v.sv) !== Array.isArray(v.en)) err(`${where}: Swedish and English are not the same shape`);
    return;
  }
  for (const [k, x] of Object.entries(v)) walk(x, where + (Array.isArray(v) ? `[${k}]` : `.${k}`));
};
walk(N, 'NS');

// ---------- report ----------
warnings.forEach(m => console.log('warning: ' + m));
if (errors.length) {
  errors.forEach(m => console.log('ERROR ' + m));
  console.log(`${errors.length} error(s)`);
  process.exit(1);
}
console.log(
  `ok: ${jobs.size} playable jobs, ${more.size} neighbours, ${Object.keys(N.days).length} days, ` +
    `${Object.keys(N.tasters).length} tasters, ${engines.size} game engines` +
    (warnings.length ? `, ${warnings.length} warning(s)` : '')
);
