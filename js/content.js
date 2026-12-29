// js/content.js: reads content/ (JSON + SVG files) and builds window.NS and window.STICKERS, the shapes the rest of the app uses.
/* The content lives in plain files so it can be edited without touching code:
     content/world/<key>.json                     one file per NS key (sectors, stations, workplaces, hobbies ...)
     content/professions/index.json               every profession id, in order (playable ones first, then neighbours)
     content/professions/<id>/profession.json     everything about one profession
     content/professions/<id>/day.json            playable only: the day in the life
     content/professions/<id>/day-<branch>.json   a branch day (Ingenjör's Byggingenjör/Kemiingenjör days)
     content/professions/<id>/tasters.json        playable only: the tasters its days use
     content/professions/<id>/<sticker>.svg       the drawing, only when profession.json names it in "sticker"
   Only files that profession.json declares are fetched, so nothing is probed and nothing 404s.
   The reverse links are built here: a profession lists its workplaces and hobbies, and each workplace's `j` and
   each hobby's `jobs` are filled in from those lists, in profession order.
   Works in the browser (fetch, see js/boot.js) and in node (tools/check.js, tests), given a read(path) function. */
(function (root) {
  'use strict';
  // NS keys that come from content/world/<key>.json. Order is the order of window.NS.
  var WORLD = ['sectors', 'stations', 'lines', 'routeTypes', 'styleNames', 'riasec', 'hobbyGroups', 'hobbies', 'topics',
    'scenarios', 'gear', 'levels', 'badges', 'petLines', 'workplaces', 'regions', 'outlook', 'educations'];
  // Fields in profession.json that the loader reads itself and does not pass on to NS.jobs / NS.more.
  var OWN = ['playable', 'hobbies', 'sticker', 'branches', 'branchDays'];

  // Takes the inner drawing out of a sticker file: everything between <svg ...> and </svg>.
  function svgInner(text, where) {
    var m = /<svg\b[^>]*>([\s\S]*)<\/svg>\s*$/.exec(text);
    if (!m) throw new Error(where + ': not an <svg>...</svg> file');
    return m[1];
  }

  // read(path) returns a Promise of the parsed JSON (for .json) or the text (for anything else); path is relative to content/.
  function build(read) {
    var dir = function (id) { return 'professions/' + id + '/'; };
    var world = Promise.all(WORLD.map(function (k) { return read('world/' + k + '.json'); }));
    var profs = read('professions/index.json').then(function (ids) {
      return Promise.all(ids.map(function (id) {
        return read(dir(id) + 'profession.json').then(function (p) {
          var days = p.playable ? [id].concat(Object.keys(p.branchDays || {})) : [];
          var svgs = [];
          if (p.sticker) svgs.push([p.art || id, p.sticker]);
          (p.branches || []).forEach(function (b) { if (b.sticker) svgs.push([b.art || b.id, b.sticker]); });
          return Promise.all([
            Promise.all(days.map(function (d) { return read(dir(id) + (d === id ? 'day.json' : 'day-' + d + '.json')); })),
            p.playable ? read(dir(id) + 'tasters.json') : {},
            Promise.all(svgs.map(function (s) { return read(dir(id) + s[1]); }))
          ]).then(function (r) {
            return { id: id, p: p, days: days, dayFiles: r[0], tasters: r[1], svgs: svgs, svgFiles: r[2] };
          });
        });
      }));
    });
    return Promise.all([world, profs]).then(function (r) { return assemble(r[0], r[1]); });
  }

  function assemble(worldFiles, profs) {
    var W = {};
    WORLD.forEach(function (k, i) { W[k] = worldFiles[i]; });
    var jobs = {}, more = {}, engBranches = [], dayJob = {}, mainDays = {}, branchDays = {}, tasters = {}, stickers = {};
    profs.forEach(function (x) {
      var p = x.p, entry = {};
      Object.keys(p).forEach(function (k) { if (OWN.indexOf(k) < 0) entry[k] = p[k]; });
      if (W.outlook.jobs[x.id]) entry.outlook = W.outlook.jobs[x.id]; // the job outlook, from content/world/outlook.json
      (p.playable ? jobs : more)[x.id] = entry;
      (p.branches || []).forEach(function (b) {
        var c = {};
        Object.keys(b).forEach(function (k) { if (k !== 'sticker') c[k] = b[k]; });
        engBranches.push(c);
      });
      Object.keys(p.branchDays || {}).forEach(function (d) {
        dayJob[d] = Object.assign({ base: x.id }, p.branchDays[d]);
      });
      x.days.forEach(function (d, i) { (d === x.id ? mainDays : branchDays)[d] = x.dayFiles[i]; });
      Object.keys(x.tasters).forEach(function (t) { tasters[t] = x.tasters[t]; });
      x.svgs.forEach(function (s, i) { stickers[s[0]] = svgInner(x.svgFiles[i], dir0(x.id) + s[1]); });
    });
    // reverse links: workplace -> jobs, hobby -> jobs, in profession order
    var wp = {}, hob = {};
    W.workplaces.forEach(function (w) { w.j = []; wp[w.id] = w; });
    W.hobbies.forEach(function (h) { h.jobs = []; hob[h.id] = h; });
    profs.forEach(function (x) {
      (x.p.workplaces || []).forEach(function (w) { if (wp[w]) wp[w].j.push(x.id); });
      (x.p.hobbies || []).forEach(function (h) { if (hob[h]) hob[h].jobs.push(x.id); });
    });
    var NS = {
      sectors: W.sectors, stations: W.stations, lines: W.lines, routeTypes: W.routeTypes,
      jobs: jobs, engBranches: engBranches, dayJob: dayJob, more: more,
      styleNames: W.styleNames, riasec: W.riasec, hobbyGroups: W.hobbyGroups, hobbies: W.hobbies, topics: W.topics,
      scenarios: W.scenarios, gear: W.gear, levels: W.levels, badges: W.badges, petLines: W.petLines,
      workplaces: W.workplaces, regions: W.regions, outlook: W.outlook, educations: W.educations,
      days: Object.assign(mainDays, branchDays), // every main day first, then the branch days (as before)
      tasters: tasters
    };
    return { NS: NS, stickers: stickers };
  }
  function dir0(id) { return 'content/professions/' + id + '/'; }

  var api = { build: build, WORLD: WORLD, OWN: OWN, svgInner: svgInner };
  root.NH_CONTENT = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
