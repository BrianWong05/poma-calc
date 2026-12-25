// 第 6 次預告 https://pokemonmasters-game.com/ja-JP/announcements/Notice_8110_2W_1
// 期數由關卡 key 判斷，讓舊存檔、分享連結和 A/B 方案各自載入正確的道館。
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./gym5'), require('../engine'));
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
  // 官方尚未公布各關的輪替順序。預設只套用已知的共通規則，另外三條供試算。
  const choices = ['', 'B', 'P', 'D'];
  const rules = rounds.map(r => r.n <= 3 ? [] : choices.map(c => [
    ...(c ? [c] : []), ...(r.n >= 7 ? ['E'] : []),
  ]));
  const leaders = ['grass', 'ice', 'fighting', 'poison', 'flying', 'rock', 'steel', 'fairy'].map(weakKey => {
    const weak = E.TYPE_ZH[weakKey];
    return {
      key: 'gym6-' + weakKey, name: '弱' + weak, weak, weakKey, rules,
      npcs: { left: { mon: '左側對手' }, center: { mon: '中央對手' }, right: { mon: '右側對手' } },
    };
  });
  const preview = {
    number: 6, preview: true, label: '第 6 次（預覽）', dates: '2027/02/03–02/10',
    leaders, rounds, tickets: gym5.tickets,
    ruleOptions: choices.map((c, i) => [i, c ? E.RULE_ZH[c] : '不另加規則']),
    ruleHint: '已公布三種特殊規則，各關的適用回合尚未公布。可選一項試算。',
    commonRule: '額外對戰 4 起，只有效果絕佳的攻擊能造成傷害。',
    note: '對手數值與分數暫用第 4 次，未計入館主被動與招式。',
  };
  const events = [preview, previous];
  const forLeader = key => events.find(g => g.leaders.some(l => l.key === key)) || previous;
  return { events, forLeader };
});
