// tools/load.js: loads the game the way the page does, but in node: content/ via js/content.js, then art and games.
// Used by tools/check.js and tests/smoke.py. load(root) resolves to {NS, STICKERS, ART, GAMES, read}.
'use strict';
const fs = require('fs');
const path = require('path');

async function load(root) {
  root = path.resolve(root);
  const read = p => {
    const f = path.join(root, 'content', p);
    const t = fs.readFileSync(f, 'utf8');
    if (!p.endsWith('.json')) return Promise.resolve(t);
    try {
      return Promise.resolve(JSON.parse(t));
    } catch (e) {
      return Promise.reject(new Error('content/' + p + ' is not valid JSON: ' + e.message));
    }
  };
  const C = require(path.join(root, 'js', 'content.js'));
  const { NS, stickers } = await C.build(read);
  const noop = () => {};
  global.window = global;
  global.addEventListener = global.removeEventListener = noop;
  global.document = { addEventListener: noop, removeEventListener: noop, createElement: () => ({ style: {} }) };
  global.NS = NS;
  global.STICKERS = stickers;
  for (const f of ['art/art.js', 'games/games.js', 'games/more.js']) (0, eval)(fs.readFileSync(path.join(root, 'js', f), 'utf8'));
  return { NS, STICKERS: stickers, ART: global.ART, GAMES: global.GAMES, read };
}
module.exports = { load };
