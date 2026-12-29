// tools/check.js: checks the game's content for mistakes before they reach a player. Run: node tools/check.js
// Part 1 reads the files in content/ one by one: valid JSON, every profession folder listed in
// content/professions/index.json (and the other way round), the fields each kind of profession needs, the files a
// profession declares (day, tasters, sticker) exist, and every {sv, en} text has both languages.
// Part 2 builds the game's content the way the page does (tools/load.js) and checks that every id one thing points to
// exists: sectors, workplaces, hobbies, jobs, days, tasters, game engines, scenes, icons, gear ...
// Prints "ok" (plus any warnings) and exits 0, or lists the errors and exits 1.
// Errors break something a player sees. Warnings are allowed but worth fixing (e.g. a profession with no sticker yet).
'use strict';
const fs = require('fs');
const path = require('path');
const { load } = require('./load');

const ROOT = path.join(__dirname, '..');
const CONTENT = path.join(ROOT, 'content');
const PROF = path.join(CONTENT, 'professions');

const errors = [], warnings = [];
const err = m => errors.push(m);
const warn = m => warnings.push(m);
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const rel = f => path.relative(ROOT, f);

// Fields every profession.json must have (beyond "playable" and "workplaces"), by kind.
const NEED = {
  playable: ['t', 'sec', 'sub', 'r', 's', 'gear', 'does', 'pay', 'hours', 'req', 'edu', 'routes', 'nb', 'cut', 'piv'],
  neighbour: ['t', 'sec', 'sub', 'r', 's', 'does', 'edu', 'route']
};

// ---------- part 1: the files ----------
const json = {}; // relative path -> parsed JSON
const readJSON = f => {
  try {
    const v = JSON.parse(fs.readFileSync(f, 'utf8'));
    json[rel(f)] = v;
    return v;
  } catch (e) {
    err(`${rel(f)}: ${fs.existsSync(f) ? 'not valid JSON: ' + e.message : 'file is missing'}`);
    return null;
  }
};

// every {sv, en} text has both languages
const walk = (v, where) => {
  if (!v || typeof v !== 'object') return;
  if (!Array.isArray(v) && (has(v, 'sv') || has(v, 'en'))) {
    const empty = x => x == null || x === '' || (Array.isArray(x) && !x.length);
    if (empty(v.sv) || empty(v.en)) err(`${where}: text is missing ${empty(v.sv) ? 'Swedish' : 'English'}`);
    else if (Array.isArray(v.sv) !== Array.isArray(v.en)) err(`${where}: Swedish and English are not the same shape`);
    return;
  }
  for (const [k, x] of Object.entries(v)) walk(x, where + (Array.isArray(v) ? `[${k}]` : `.${k}`));
};

for (const f of fs.readdirSync(path.join(CONTENT, 'world'))) {
  if (f.endsWith('.json')) readJSON(path.join(CONTENT, 'world', f));
  else warn(`content/world/${f}: not a .json file, so the game ignores it`);
}

const index = readJSON(path.join(PROF, 'index.json')) || [];
if (!Array.isArray(index)) err('content/professions/index.json: must be a list of profession ids ["larare", ...]');
const ids = Array.isArray(index) ? index : [];
ids.forEach((id, i) => {
  if (ids.indexOf(id) !== i) err(`content/professions/index.json: "${id}" is listed twice`);
  if (!/^[a-z][a-z0-9]*$/.test(id)) err(`content/professions/index.json: id "${id}" must be lower-case letters and digits only`);
  if (!fs.existsSync(path.join(PROF, id))) err(`content/professions/index.json: lists "${id}" but there is no folder content/professions/${id}/`);
});
for (const d of fs.readdirSync(PROF, { withFileTypes: true })) {
  if (d.isDirectory() && !ids.includes(d.name)) err(`content/professions/${d.name}/: folder is not listed in content/professions/index.json, so the game ignores it`);
}

const worldWP = new Set(((json['content/world/workplaces.json']) || []).map(w => w.id));
const worldHob = new Set(((json['content/world/hobbies.json']) || []).map(h => h.id));
const worldEdu = new Set(((json['content/world/educations.json']) || []).map(e => e.id));
const tasterHome = {}; // taster id -> folder

for (const id of ids) {
  const dir = path.join(PROF, id);
  if (!fs.existsSync(dir)) continue;
  const at = `content/professions/${id}/profession.json`;
  const p = readJSON(path.join(dir, 'profession.json'));
  if (!p) continue;
  if (typeof p.playable !== 'boolean') err(`${at}: "playable" must be true (has a day) or false (a neighbour job)`);
  const kind = p.playable ? 'playable' : 'neighbour';
  NEED[kind].forEach(k => has(p, k) || err(`${at}: a ${kind} profession needs "${k}" (see docs/profession-schema.md)`));
  // workplaces are kept in the data but no longer shown in the app (Dec 2026), so they are optional; if listed they must exist
  if (p.workplaces != null && !Array.isArray(p.workplaces)) err(`${at}: "workplaces" must be a list`);
  (p.workplaces || []).forEach((w, i, a) => {
    if (!worldWP.has(w)) err(`${at}: workplace "${w}" does not exist in content/world/workplaces.json`);
    if (a.indexOf(w) !== i) err(`${at}: workplace "${w}" is listed twice`);
  });
  if (has(p, 'edu') && !(Array.isArray(p.edu) && p.edu.length)) err(`${at}: "edu" must be a list with at least one education`);
  else (p.edu || []).forEach((x, i, l) => {
    if (!worldEdu.has(x.g)) err(`${at}: education "${x.g}" does not exist in content/world/educations.json`);
    if (l.findIndex(y => y.g === x.g) !== i) err(`${at}: education "${x.g}" is listed twice`);
  });
  if (p.hobbies != null && !Array.isArray(p.hobbies)) err(`${at}: "hobbies" must be a list`);
  (p.hobbies || []).forEach((h, i, a) => {
    if (!worldHob.has(h)) err(`${at}: hobby "${h}" does not exist in content/world/hobbies.json`);
    if (a.indexOf(h) !== i) err(`${at}: hobby "${h}" is listed twice`);
  });
  // titles are texts too: plain text would show Swedish to English players
  const title = (t, k) => (t && typeof t === 'object' && t.sv && t.en) || err(`${at}: ${k} must be {"sv": "...", "en": "..."}`);
  if (has(p, 't')) title(p.t, '"t"');
  Object.entries(p.branchDays || {}).forEach(([d, b]) => title(b.t, `branchDays.${d}.t`));
  walk(p, at);

  // the files this profession declares, and nothing else
  const expected = new Set(['profession.json']);
  if (p.sticker) expected.add(p.sticker);
  (p.branches || []).forEach(b => b.sticker && expected.add(b.sticker));
  const days = p.playable ? [id, ...Object.keys(p.branchDays || {})] : [];
  if (!p.playable && p.branchDays) err(`${at}: "branchDays" only work on a playable profession`);
  const dayFiles = days.map(d => (d === id ? 'day.json' : `day-${d}.json`));
  if (p.playable) dayFiles.concat('tasters.json').forEach(f => expected.add(f));
  for (const f of expected) if (!fs.existsSync(path.join(dir, f))) err(`content/professions/${id}/${f}: missing (${at} needs it)`);
  for (const f of fs.readdirSync(dir)) {
    if (expected.has(f)) continue;
    if (f.endsWith('.svg')) warn(`content/professions/${id}/${f}: not used (name it in "sticker" in profession.json to show it)`);
    else if (/^(day(-.*)?|tasters)\.json$/.test(f)) warn(`content/professions/${id}/${f}: not used (only read when "playable" is true${f.startsWith('day-') ? ' and the branch is in "branchDays"' : ''})`);
    else warn(`content/professions/${id}/${f}: the game doesn't read this file`);
  }
  if (!p.playable) continue;

  const tasters = readJSON(path.join(dir, 'tasters.json')) || {};
  walk(tasters, `content/professions/${id}/tasters.json`);
  for (const t of Object.keys(tasters)) {
    if (tasterHome[t]) err(`content/professions/${id}/tasters.json: taster id "${t}" is also used in content/professions/${tasterHome[t]}/tasters.json (ids must be unique)`);
    tasterHome[t] = id;
  }
  const used = new Set();
  dayFiles.forEach(f => {
    const day = readJSON(path.join(dir, f));
    if (!day) return;
    walk(day, `content/professions/${id}/${f}`);
    (day.steps || []).forEach((s, i) => {
      if (!s.tsr) return;
      used.add(s.tsr);
      if (!has(tasters, s.tsr)) err(`content/professions/${id}/${f} step ${i + 1}: taster "${s.tsr}" is not in content/professions/${id}/tasters.json`);
    });
  });
  Object.keys(tasters).forEach(t => used.has(t) || warn(`content/professions/${id}/tasters.json: taster "${t}" is not used by any of its days`));
}
for (const [f, v] of Object.entries(json)) if (f.startsWith('content/world/')) walk(v, f);

// ---------- part 2: the links, on the content as the game sees it ----------
function linkChecks(N, A, G) {
  const keys = o => (Array.isArray(o) ? o.map(x => x.id) : Object.keys(o || {}));
  const P = id => `content/professions/${id}/profession.json`;
  const sectors = new Set(keys(N.sectors));
  const stations = new Set(keys(N.stations));
  const jobs = new Set(keys(N.jobs));
  const more = new Set(keys(N.more));
  const dayJobs = new Set(keys(N.dayJob));
  const branches = new Set(keys(N.engBranches));
  const anyJob = id => jobs.has(id) || more.has(id) || dayJobs.has(id) || branches.has(id);
  const riasec = new Set(keys(N.riasec));
  const styles = new Set(keys(N.styleNames));
  const gear = new Set(keys(N.gear));
  const routeTypes = new Set(keys(N.routeTypes));
  const hobbyGroups = new Set(keys(N.hobbyGroups));
  const scenes = new Set(keys(A._S));
  const stickers = new Set(keys(A._J));
  const engines = new Set(Object.keys(G).filter(k => k[0] !== '_'));
  // A.icon falls back to the star for unknown names, so an icon exists if it draws something else (or is 'star').
  const STAR = A.icon('star');
  const iconOk = k => k === 'star' || A.icon(k) !== STAR;

  for (const id of dayJobs) if (jobs.has(id) || more.has(id)) err(`${P(N.dayJob[id].base)}: branch day "${id}" has the same id as a profession`);

  const riasecOk = (where, r) => {
    if (r == null) return;
    if (typeof r !== 'string' || ![...r].every(c => riasec.has(c))) err(`${where}: RIASEC code "${r}" has letters outside ${[...riasec].join('')}`);
  };

  const checkJob = (id, j) => {
    const w = P(id);
    if (!sectors.has(j.sec)) err(`${w}: unknown sector "${j.sec}" (see content/world/sectors.json)`);
    riasecOk(w, j.r);
    (j.s || []).forEach(s => styles.has(s) || err(`${w}: unknown work style "${s}" (see content/world/styleNames.json)`));
    if (j.outlook && !(['stora', 'medelstora', 'små'].includes(j.outlook.o) && ['öka', 'vara oförändrad', 'minska'].includes(j.outlook.f))) err(`content/world/outlook.json: unknown outlook for "${id}"`);
    if (j.outlook && !(j.yb || []).length) err(`${w}: has an outlook but no "yb" (run tools/build_outlook.py)`);
    for (const f of ['at', 'emp']) if (f in j) err(`${w}: has "${f}", but jobs are no longer linked to tram stops (list workplaces instead)`);
    (j.nb || []).forEach(n => anyJob(n) || err(`${w}: neighbour "${n}" in nb is not a profession`));
    if (j.piv) (j.piv.p || []).forEach(p => !p.to || anyJob(p.to) || err(`${w}: pivot to "${p.to}" is not a profession`));
    if (!stickers.has(j.art || id)) warn(`no sticker yet: ${id} (it shows a placeholder; add a sticker.svg and name it in "sticker")`);
  };
  for (const id of jobs) {
    const j = N.jobs[id];
    checkJob(id, j);
    if (j.gear != null && !gear.has(j.gear)) err(`${P(id)}: unknown gear "${j.gear}" (see content/world/gear.json)`);
    (j.routes || []).forEach(r => routeTypes.has(r.k) || err(`${P(id)}: unknown route type "${r.k}" (see content/world/routeTypes.json)`));
  }
  for (const id of more) {
    const j = N.more[id];
    checkJob(id, j);
    if (j.p != null && j.p !== '' && !jobs.has(j.p)) err(`${P(id)}: parent job "${j.p}" (in "p") is not a playable profession`);
  }
  for (const id of dayJobs) {
    const d = N.dayJob[id];
    if (d.gear != null && !gear.has(d.gear)) err(`${P(d.base)}: branch day ${id}: unknown gear "${d.gear}"`);
    riasecOk(`${P(d.base)}: branch day ${id}`, d.r);
    if (!stickers.has(d.art || id)) warn(`no sticker yet: branch day ${id} (in ${P(d.base)})`);
  }
  (N.engBranches || []).forEach(b => {
    const w = `${P('ingenjor')}: branch ${b.id}`;
    if (b.sec && !sectors.has(b.sec)) err(`${w}: unknown sector "${b.sec}"`);
    if (b.day && !N.days[b.day]) err(`${w}: day "${b.day}" does not exist`);
    if (b.job && !anyJob(b.job)) err(`${w}: job "${b.job}" is not a profession`);
    if (!b.job && !stickers.has(b.art || b.id)) warn(`no sticker yet: branch ${b.id}`);
  });

  // map data (stations, lines, workplaces): kept in content/ but no longer drawn in the app (Dec 2026)
  (N.stations || []).forEach(s => 'emp' in s && err(`content/world/stations.json: ${s.id} has "emp", but stops are only drawn on the map now`));
  (N.lines || []).forEach((l, i) => (l.p || []).forEach(s => stations.has(s) || err(`content/world/lines.json: line ${l.n || i}: unknown station "${s}"`)));
  (N.workplaces || []).forEach(w => {
    const x = `content/world/workplaces.json: ${w.id}`;
    if (w.sec && !sectors.has(w.sec)) err(`${x}: unknown sector "${w.sec}"`);
    if ('near' in w) err(`${x}: has "near", but tram stops are only drawn on the map now`);
  });
  const wpIds = keys(N.workplaces);
  wpIds.forEach((id, i) => wpIds.indexOf(id) !== i && err(`content/world/workplaces.json: id "${id}" is used twice`));

  // Nyfiken på (topics): what the player likes learning about, a step in Kompass
  (N.topics || []).forEach((tp, i, a) => {
    const x = `content/world/topics.json: ${tp.id}`;
    if (a.findIndex(o => o.id === tp.id) !== i) err(`${x}: id is used twice`);
    riasecOk(x, tp.r);
    (tp.sec || []).forEach(sc => sectors.has(sc) || err(`${x}: unknown sector "${sc}"`));
  });
  // hobbies, scenarios
  (N.hobbies || []).forEach(h => {
    const x = `content/world/hobbies.json: ${h.id}`;
    if (!hobbyGroups.has(h.g)) err(`${x}: unknown group "${h.g}"`);
    riasecOk(x, h.r);
    if (h.gear != null && !gear.has(h.gear)) err(`${x}: unknown gear "${h.gear}"`);
  });
  (N.scenarios || []).forEach((s, i) => {
    const x = `content/world/scenarios.json: scenario ${i + 1}`;
    if (s.ic && !iconOk(s.ic)) err(`${x}: unknown icon "${s.ic}"`);
    (s.o || []).forEach(o => {
      riasecOk(x, o[1]);
      if (o[2] && !iconOk(o[2])) err(`${x}: unknown icon "${o[2]}"`);
    });
  });

  // days and tasters
  for (const [id, day] of Object.entries(N.days)) {
    const base = N.dayJob[id] ? N.dayJob[id].base : id;
    const file = `content/professions/${base}/${base === id ? 'day.json' : 'day-' + id + '.json'}`;
    (day.steps || []).forEach((s, i) => {
      const w = `${file} step ${i + 1}`;
      if (s.tsr) return; // checked in part 1
      if (!scenes.has(s.sc)) err(`${w}: unknown scene "${s.sc}" (it would quietly show the office; one of ${[...scenes].join(', ')})`);
      (s.c || []).forEach((c, k) => {
        if (!iconOk(c[1])) err(`${w} choice ${k + 1}: unknown icon "${c[1]}"`);
        riasecOk(`${w} choice ${k + 1}`, c[3]);
      });
    });
  }
  for (const [id, t] of Object.entries(N.tasters)) {
    if (!engines.has(t.g)) err(`content/professions/${tasterHome[id] || '?'}/tasters.json: taster ${id}: game engine "${t.g}" does not exist (one of ${[...engines].join(', ')})`);
  }
  return { jobs: jobs.size, more: more.size, days: Object.keys(N.days).length, tasters: Object.keys(N.tasters).length, engines: engines.size };
}

// ---------- report ----------
function report(counts) {
  warnings.forEach(m => console.log('warning: ' + m));
  if (errors.length) {
    errors.forEach(m => console.log('ERROR ' + m));
    console.log(`${errors.length} error(s)`);
    process.exit(1);
  }
  console.log(
    `ok: ${counts.jobs} playable professions, ${counts.more} neighbours, ${counts.days} days, ` +
      `${counts.tasters} tasters, ${counts.engines} game engines` +
      (warnings.length ? `, ${warnings.length} warning(s)` : '')
  );
}

load(ROOT)
  .then(({ NS, ART, GAMES }) => report(linkChecks(NS, ART, GAMES)))
  .catch(e => {
    err('could not build the content: ' + e.message);
    report({});
  });
