const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../src/engine');
const M = require('../src/calc/calc-model')(E);
const { forLeader } = require('../data/gym-events');
const gym = forLeader('gym6-fighting');

test('第 6 次的八個弱點均可試算所有輪次，不帶入第 5 次的對手或規則', () => {
  assert.deepEqual(gym.leaders.map(l => l.weak), ['草', '冰', '格鬥', '毒', '飛行', '岩石', '鋼', '妖精']);
  assert.deepEqual(gym.rounds.slice(14).map(r => r.stage), [
    '額外對戰 12、15、18…', '額外對戰 13、16、19…', '額外對戰 14、17、20…',
  ]);
  const rotations = ['ABCABC', 'BCABCA', 'CABCAB', 'ABCABC', 'BCABCA', 'CABCAB', 'ABCABC', 'BCABCA'];
  const codes = { A: 'B', B: 'P', C: 'D' };
  for (const [index, leader] of gym.leaders.entries()) {
    assert.equal(forLeader(leader.key), gym);
    for (const { n } of gym.rounds) {
      const st = E.createBattle({ gym, leader: leader.key, round: n, team: [], pairs: {} });
      const letter = rotations[index][(n - 4) % 6];
      const expected = n < 4 ? [] : [codes[letter], ...(n >= 7 ? ['E'] : [])];
      assert.deepEqual([...st.rules], expected, leader.weak + '・第 ' + n + ' 輪');
      if (n >= 4) assert.equal(gym.ruleName({ leader: leader.key, round: n })[0], letter);
      assert.deepEqual(st.mech, {});
      for (const foe of Object.values(st.enemies)) {
        assert.equal(foe.weak, leader.weakKey);
        assert.equal(foe.trainer, undefined);
        assert.deepEqual(foe.moves, []);
        assert.equal(foe.def, 83);
        assert.equal(foe.spd, 83);
      }
    }
  }
});

test('公告的三種特殊規則均可獨立試算，額外對戰 4 起一律追加效果絕佳限制', () => {
  const codes = ['B', 'P', 'D', ''];
  for (const leader of gym.leaders) {
    for (const [index, code] of codes.entries()) {
      const i = index + 1;
      const selected = code ? [code] : [];
      assert.deepEqual(E.rulesFor(gym, leader, 4, i), selected);
      assert.deepEqual(E.rulesFor(gym, leader, 6, i), selected);
      assert.deepEqual(E.rulesFor(gym, leader, 7, i), [...selected, 'E']);
      assert.deepEqual(E.rulesFor(gym, leader, 15, i), [...selected, 'E']);
    }
  }
});

test('額外對戰 4 起暫用第 4 次 HP，舊存檔仍用第 5 次的數值和規則', () => {
  const previous = forLeader('brock');
  assert.equal(previous.number, 5);
  assert.equal(previous.rounds[6].center.hp, 22453200);
  assert.deepEqual(E.rulesFor(previous, previous.leaders[0], 7), ['A', 'N', 'S']);
  assert.equal(gym.rounds[6].center.hp, 17962560);
  assert.equal(gym.rounds[6].side.hp, 8981280);
  for (const r of gym.rounds.slice(14)) {
    assert.equal(r.center.hp, 64088640);
    assert.equal(E.scoreOf(gym, r.n, r.center.hp * 2), 450000);
  }
  assert.equal(E.scoreOf(gym, 7, 17962560), 87500);
});

test('第 6 次額外對戰的共通規則與自選規則分別生效', () => {
  const pairId = '10250800000';
  const damage = (over = {}) => M.run({
    gym, leader: 'gym6-fighting', round: 7,
    pairs: { [pairId]: require('../data/pairs/10250800000') }, team: [null, { pairId }, null],
    actions: [{ slot: 1, key: 'm223', target: 'center' }], ...over,
  }).total;
  const hit = damage();
  assert.ok(hit > 0);
  assert.equal(damage({ round: 8 }), 0);   // 格鬥第 5 回合輪到 A
  assert.equal(damage({ round: 8, foes: { center: { ailment: 'poison' } } }), hit);
  assert.equal(damage({ round: 9 }), 0);   // 第 6 回合輪到 B
  assert.equal(damage({ round: 10 }), hit); // 第 7 回合輪到 C
  assert.ok(damage({ leader: 'gym6-grass', round: 6 }) > 0);
  assert.equal(damage({ leader: 'gym6-grass', round: 9 }), 0);
  assert.equal(damage({ leader: 'gym6-ice' }), 0);
  assert.equal(damage({ ruleSet: 1 }), 0);
  assert.equal(damage({ ruleSet: 1, foes: { center: { ailment: 'poison' } } }), hit);
  assert.equal(damage({ ruleSet: 2 }), 0);
  assert.equal(damage({ ruleSet: 3 }), hit);
  for (const [i] of gym.ruleOptions) {
    assert.deepEqual(E.rulesFor(gym, gym.leaders[0], 3, i), []);
    assert.equal(damage({ leader: 'gym6-ice', ruleSet: i }), 0);
  }
});
