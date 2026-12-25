const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../engine');
const M = require('../calc-model')(E);
const { forLeader } = require('../data/gym-events');
const gym = forLeader('gym6-fighting');

test('第 6 次的八個弱點均可試算所有輪次，不帶入第 5 次的對手或規則', () => {
  assert.deepEqual(gym.leaders.map(l => l.weak), ['草', '冰', '格鬥', '毒', '飛行', '岩石', '鋼', '妖精']);
  assert.equal(gym.rounds.length, 15);
  for (const leader of gym.leaders) {
    assert.equal(forLeader(leader.key), gym);
    for (const { n } of gym.rounds) {
      const st = E.createBattle({ gym, leader: leader.key, round: n, team: [], pairs: {} });
      assert.deepEqual([...st.rules], n >= 7 ? ['E'] : []);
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
  const codes = ['', 'B', 'P', 'D'];
  assert.deepEqual(gym.ruleOptions.map(([, text]) => text), ['不另加規則', E.RULE_ZH.B, E.RULE_ZH.P, E.RULE_ZH.D]);
  for (const leader of gym.leaders) {
    for (const [i, code] of codes.entries()) {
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
  assert.equal(gym.rounds[14].center.hp, 64088640);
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
  assert.ok(damage({ leader: 'gym6-ice', round: 6 }) > 0);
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
