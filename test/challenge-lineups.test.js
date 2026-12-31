const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const E = require('../src/engine');
const M = require('../src/calc/calc-model')(E);
const lineups = require('../data/challenge-lineups');

function check(stage, challenge, mode) {
  const lineup = lineups[challenge.weak + challenge.count];
  assert.equal(Object.keys(lineup).length, challenge.count);
  if (stage) assert.equal(lineup.center.mon, challenge.mon);
  const result = M.run({ mode, challenge, sparringStage: stage, challengeLineup: lineup,
    gym: require('../data/gym5'), pairs: {}, team: [null, null, null], actions: [], config: {} });
  for (const pos of M.POS) {
    assert.equal(result.foes[pos].present, !!lineup[pos]);
    if (!lineup[pos]) continue;
    const { mon, portraits } = lineup[pos];
    assert.equal(result.foes[pos].mon, mon);
    assert.equal(portraits.length, 2);
    for (const id of portraits) fs.accessSync(path.join(__dirname, '../data/foes', id + '.png'));
  }
}
for (const weak of E.TYPE_KEYS.slice(2)) {
  for (const count of [1, 3]) check(null, { weak, count, def: 83, spd: 83 }, 'challenge');
}
for (const [stage, challenge] of Object.entries(M.SPARRING)) check(stage, challenge, 'sparring');
console.log('Challenge and sparring lineups passed');
