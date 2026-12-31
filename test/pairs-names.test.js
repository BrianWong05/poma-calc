// node test/pairs-names.test.js — 拍組資料用到的名稱，引擎都要認得。打錯字時引擎不會報錯，那個效果只是永遠不發生
// 名單直接從 engine.js 讀：引擎加了新的條件、效果或觸發時機，這裡不用跟著改
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const E = require(path.join(root, 'src/engine.js'));
const dir = path.join(root, 'data', 'pairs');
const pairs = fs.readdirSync(dir).filter(f => /^\d+\.js$/.test(f)).map(f => require(path.join(dir, f)));

const src = read('src/engine.js');
const casesIn = (from, to) => [...src.slice(src.indexOf(from), src.indexOf(to)).matchAll(/case '(\w+)'/g)].map(m => m[1]);
const NAMES = {
  條件: new Set([...casesIn('function checkCond', 'function needText'), 'always']),
  效果: new Set([...casesIn('function applyEffects', 'const STAT_KEYS'), 'randomOne']),
  觸發時機: new Set([...[...src.matchAll(/fire(?:All)?\(state,[^;]*?'(\w+)'/g)].map(m => m[1]), 'hitByMove', 'afterMoveOrTrainer']),
  who: new Set(['self', 'allies', 'otherAllies', 'actingAlly', 'allyTarget', 'target', 'opps', 'hitTargets', 'moveTargets']),   // unitsFor、enemiesFor
  scope: new Set(['all', 'move', 'sync', 'max', 'moveAndSync', 'syncAndMax']),   // scopeMatches
  stat: new Set(['hp', 'atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva', 'crit']),
};
// 其他欄位名稱和代號（屬性、異常狀態、體系…）只看程式裡有沒有這個字，註解不算
const words = new Set(['src/engine.js', 'src/calc/calc-model.js', 'src/team/pair-picker.js', 'teams.html'].map(read).join('\n').replace(/^\s*\/\/.*$/gm, '').match(/[a-z]\w*/gi));
const FREE = ['id', 'key', 'name', 'mon', 'target', 'teamOnce', 'y'];   // 自己取的，或只給人看的

// 走過一份資料，每個名稱交給 see(種類, 名稱, 位置)
function walk(x, at, see, cond) {
  if (cond && typeof x === 'string') see('條件', x, at);
  if (!x || typeof x !== 'object') return;
  if (cond && x.k) see('條件', x.k, at);
  if (typeof x.op === 'string') see('效果', x.op, at);
  if (typeof x.on === 'string') see('觸發時機', x.on, at);
  for (const k of ['who', 'scope', 'stat']) for (const v of [].concat(x[k] ?? [])) if (typeof v === 'string') see(k, v, at);
  for (const [k, v] of Object.entries(x)) {
    const list = Array.isArray(x), place = list ? at : at + '.' + k;
    if (!list && !FREE.includes(k)) see('欄位', k, at);
    if (typeof v === 'string' && !FREE.includes(k)) see('代號', v, place);
    const isCond = /^(cond|requires|failsUnless|foeIf|chargeUnless|if)$|If$/.test(k) && !['overrideIf', 'powerIf'].includes(k);
    walk(v, place, see, isCond || cond && (k === 'of' || list));
  }
}

test('拍組資料、幸運技能和揮指用到的名稱，引擎都認得', () => {
  const bad = [];
  for (const [at, data, forms] of [['引擎的幸運技能', Object.values(E.LUCKY), []], ['引擎的揮指', Object.values(E.METRONOME), []], ...pairs.map(p => [p.id, p, Object.keys(p.forms || {})])])
    walk(data, at, (kind, name, where) => {
      if (NAMES[kind] ? !NAMES[kind].has(name) : /^[a-z]\w*$/i.test(name) && !words.has(name) && !forms.includes(name)) bad.push(`${where}：${kind} ${name}`);
    });
  assert.deepStrictEqual(bad, []);
});

test('拍組資料用到的條件、效果和觸發時機，FORMAT.md 都有寫', () => {
  const guide = read('data/pairs/FORMAT.md'), told = new Set(guide.match(/\w+/g)), missing = new Set();
  // 效果要在表格裡有一列，或有 op: '…' 的例子；條件和觸發時機只看有沒有提到
  const has = { 條件: n => told.has(n), 觸發時機: n => told.has(n), 效果: n => guide.includes(`| \`${n}\` |`) || guide.includes(`op: '${n}'`) };
  walk(pairs, '', (kind, name) => { if (has[kind] && !has[kind](name)) missing.add(`${kind} ${name}`); });
  assert.deepStrictEqual([...missing], []);
});
