// 第 6 次預告 https://pokemonmasters-game.com/ja-JP/announcements/Notice_8110_2W_1
// 期數由關卡 key 判斷，讓舊存檔、分享連結和 A/B 方案各自載入正確的道館。
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./gym5'), require('../src/engine'));
  else root.GymEvents = factory(root.GYM5, root.GymEngine);
})(typeof self !== 'undefined' ? self : this, function (gym5, E) {
  'use strict';

  const previous = { ...gym5, number: 5, label: '第 5 次', dates: '2026/12/03–12/10' };
  // 暫用第 4 次的數值（absolutelypm/pokemas-datamine 2.73）。第 5 次其餘數值相同，
  // 但額外對戰 4 起的 HP 多了 25%，和該期的「效果絕佳傷害＋50%」一起移除。
  const rounds = gym5.rounds.map(r => {
    const stats = s => ({ ...s, hp: r.n >= 7 ? s.hp / 1.25 : s.hp });
    return { ...r, center: stats(r.center), side: stats(r.side) };
  });
  // 公告順序 A、B、C 分別對應引擎的 B、P、D。每換一個弱點或前進一回合，往後移一格。
  const cycle = ['B', 'P', 'D'];
  // 額外對戰 12 起數值與分數不再變動，保留三個回合供選擇。
  const last = rounds.pop();
  for (let i = 0; i < cycle.length; i++) {
    const n = last.n + i;
    rounds.push({ ...last, n, stage: `額外對戰 ${n - 3}、${n}、${n + 3}…` });
  }
  const ruleOptions = [[0, '依輪次'], ...cycle.map((c, i) => [i + 1, 'ABC'[i] + '・' + E.RULE_ZH[c]]), [4, '不另加規則']];
  const leaders = ['grass', 'ice', 'fighting', 'poison', 'flying', 'rock', 'steel', 'fairy'].map((weakKey, index) => {
    const weak = E.TYPE_ZH[weakKey];
    const rules = rounds.map(r => {
      if (r.n <= 3) return [];
      const next = cycle[(index + r.n - 4) % cycle.length];
      // 第 0 組自動輪替，保留原有存檔的第 1–3 組手動選擇。
      return [next, ...cycle, ''].map(c => [...(c ? [c] : []), ...(r.n >= 7 ? ['E'] : [])]);
    });
    return {
      key: 'gym6-' + weakKey, name: '弱' + weak, weak, weakKey, rules,
      npcs: { left: { mon: '左側對手' }, center: { mon: '中央對手' }, right: { mon: '右側對手' } },
    };
  });
  const preview = {
    number: 6, preview: true, label: '第 6 次（預覽）', dates: '2027/02/03–02/10',
    leaders, rounds, tickets: gym5.tickets,
    ruleOptions,
    ruleName({ leader, round, ruleSet }) {
      if (round < 4) return '';
      const stage = leaders.find(l => l.key === leader);
      const [code] = E.rulesFor(this, stage, round, ruleSet);
      const index = cycle.indexOf(code);
      return index < 0 ? '不另加規則' : ruleOptions[index + 1][1];
    },
    ruleHint({ leader, round }) {
      return '本回合預設採用 ' + this.ruleName({ leader, round }) + '。';
    },
    commonRule: '額外對戰 4 起，只有效果絕佳的攻擊能造成傷害。',
    note: '對手數值與分數暫用第 4 次，未計入館主被動與招式。',
  };
  const events = [preview, previous];
  const forLeader = key => events.find(g => g.leaders.some(l => l.key === key)) || previous;
  return { events, forLeader };
});
