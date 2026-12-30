'use strict';
// 傷害計算頁左邊的設定：對手一欄（foeSection）和我方一欄（allySection）。

const SPARRING_PERIODS = {
  '2026/12/12': { number: 27, stages: ['hop', 'n', 'nemona'] },
  '2026/11/19': { number: 26, stages: ['tierno', 'cheren', 'marnie'] },
};
// 「我的隊伍」在 teams.html 管理，另外存，全部重設不會刪掉：[{ id, name, team: [培養|null ×3] }]。這一頁只讀，用來套用
const TEAMS_KEY = 'gym5-calc-teams-v1';
const savedTeams = () => arr(readJSON(TEAMS_KEY)).filter(x => x && typeof x.id === 'string' && typeof x.name === 'string' && Array.isArray(x.team));

function foePortrait(position, name) {
  const portraits = S.mode === 'tower' && typeof TowerPortraits !== 'undefined'
    ? TowerPortraits[PasioTowers.types[S.tower.type][S.tower.floor - 1]]?.[position]
    : S.mode === 'gym' && typeof Gym5Portraits !== 'undefined'
      ? Gym5Portraits[S.leader]?.[name]
      : challengeLineup(S)?.[position]?.portraits;
  return portraits && h('span', { class: 'foe-portraits', 'aria-hidden': 'true' },
    portraits.map((actor, i) => h('img', { class: i ? 'pokemon' : 'trainer', src: 'data/foes/' + actor + '.png', alt: '', onerror: e => e.currentTarget.remove() })));
}
function unitHead(kind, id, pos, name, sum, open, form) {
  const icons = kind === 'foe' && foePortrait(id, name);
  const kids = [h('span', { class: 'pos' }, pos), icons, h('span', { class: 'nm' }, name), formBadge(form), sum ? h('span', { class: 'sum num' }, sum) : null];
  return h('button', { type: 'button', class: 'unit-h', 'aria-expanded': String(open), 'data-fk': `head:${kind}:${id}`, onclick: e => {
    // 同時只開一張：上面那張收起來，下面的會整個往上移。把捲動位置補回來，剛按的標題才會留在原處
    const top = e.currentTarget.getBoundingClientRect().top;
    S.open[kind] = open ? null : id;
    render();
    const moved = (app.querySelector(`[data-fk="head:${kind}:${id}"]`)?.getBoundingClientRect().top ?? top) - top;
    if (compact.matches) window.scrollBy({ top: moved, behavior: 'instant' });
    else app.querySelector('.settings').scrollTop += moved;
  } },
    kids, h('span', { class: 'chev', 'aria-hidden': 'true' }));
}

// ── 特殊規則 ──
// 「效果絕佳＋50%」併進威力的加成一起加，還是另外乘 1.5，還沒有定論，兩種都能算。道館對戰和傷害挑戰共用同一個選擇
function seModePick() {
  return seg('rules:seMode', '效果絕佳＋50% 怎麼算', S.seMode || 'additive', [['additive', '加算'], ['multiply', '乘算']], v => { S.seMode = v === 'additive' ? null : v; });
}
function battlePicker(fk, label, value, options, on) {
  // 門票等資料的編號可能是字串，和原生選單一樣以字串比對及回傳。
  return actionPicker(fk, label, String(value), options.map(([v, name]) => ({ value: String(v), name })), on, label);
}
function selectGymStage(key) {
  S.leader = key;
  S.round = Math.min(S.round, gyms.forLeader(key).rounds.length);
  S.ruleSet = 0;
  S.rules = null;
  S.foes = blankFoes();
}
// 預設是這一輪的規則，可以拿掉或另外加
function rulesLine(R, G) {
  const sets = G.leaders.find(l => l.key === S.leader).rules[S.round - 1] || [];
  const b = RULE_ORDER.filter(c => R.base.rules.includes(c)), cur = S.rules || b, zh = c => E.RULE_ZH[c] || c;
  const set = list => { S.rules = list.length === b.length && list.every(c => b.includes(c)) ? null : RULE_ORDER.filter(c => list.includes(c)); };
  const rest = RULE_ORDER.filter(c => !cur.includes(c) && (c !== 'D' || G.preview));
  return more('gym:rules', G.preview ? '自訂規則' : '特殊規則', (S.rules ? '自訂・' : '') + '已套用 ' + cur.length + ' 項', () =>
    h('div', { class: 'rules' },
    sets.length > 1 && !G.ruleOptions ? sel('battle:ruleSet', '這一輪的規則是哪一組', Math.min(S.ruleSet, sets.length - 1), sets.map((s, i) => [i, `第 ${i + 1} 組`]), v => { S.ruleSet = Number(v); S.rules = null; }, true) : null,
    cur.length ? cur.map(c => {
      const del = h('button', { type: 'button', class: 'btn', 'aria-label': `移除規則：${zh(c)}`, 'data-fk': `rules:del:${c}`,
        onclick: () => { set(cur.filter(x => x !== c)); focusNext = 'rules:add'; render(); } }, zh(c), h('span', { 'aria-hidden': 'true' }, '✕'));
      return c !== 'S' ? del : h('span', { class: 'rule-s' }, del, seModePick());
    }) : h('span', null, '無'),
    rest.length ? sel('rules:add', '加一條特殊規則', '', [['', '加一條規則'], ...rest.map(c => [c, zh(c)])], v => { if (v) set([...cur, v]); }, true) : null,
    S.rules ? h('small', null, `這一輪原本是 ${b.length ? b.map(zh).join('、') : '無'}`) : null,
    cur.includes('C') ? h('span', null, '這一頁每次行動前計量槽都是滿的，有這條規則時少 2 格，只影響看計量槽格數的威力和效果。') : null));
}

// ── 對手一欄 ──
function stageRules(label, notes, ...details) {
  return h('section', { class: 'tower-rules', 'aria-label': label },
    notes.length ? more(S.mode + ':rules', '特殊規則', '已套用 ' + notes.length + ' 項',
      () => h('ul', null, notes.map(note => h('li', null, note)))) : h('h3', null, '無特殊規則'),
    details);
}

function towerRules(R) {
  const floor = S.tower.floor;
  const notes = R.base.rules.map(c => E.RULE_ZH[c]);
  if (floor === 34 || floor === 35) notes.push('對手未陷入異常或妨害狀態時，其拍組招式傷害為 3 倍');
  if (floor === 36 || floor === 37) notes.push('對手能力下降總計未達 16 階時，其拍組招式傷害為 3 倍');
  if (floor === 38 || floor === 39) notes.push('我方目標未受我方場地專屬效果影響時，對手拍組招式傷害為 3 倍');
  const type = E.TYPE_ZH[S.tower.type];
  const eligible = u => (u.pair.themeSkills || []).some(s => s.type === S.tower.type) || u.pair.type === S.tower.type;
  return stageRules('樓層規則', notes,
    h('p', null, '限' + type + '屬性主題的拍組'),
    R.units.some(u => u && !eligible(u)) ? h('p', { role: 'status' }, '目前隊伍有未符合入場條件的拍組。') : null);
}
function foeCard(R, p) {
  const f = R.foes[p], o = currentFoes(S)[p], b = R.base.foes[p], { cats, defs, dropStats } = R.profile;
  const open = S.open.foe === p;
  const body = [h('strong', { class: 'setting-label' }, '常用設定'), h('div', { class: 'line' }, S.mode === 'gym' && chk(`foe:${p}:present`, '在場', f.present, v => { o.present = v; }),
    h('span', { class: 'facts' }, 'HP ', h('b', null, f.maxHp === Infinity ? '∞' : fmt(f.maxHp)), '　弱點 ', h('b', null, typeLabel(f.weak))))];
  if (open && f.present) {
    if (S.mode === 'tower' || S.mode === 'sparring') body.push(h('div', { class: 'facts' }, '防禦 ' + f.def + '　特防 ' + f.spd));
    // 對手退場由「在場」控制，手動輸入的百分比和滑桿一樣以 0.1% 為單位。
    if (Number.isFinite(f.maxHp)) body.push(hpField(`foe:${p}:hp`, POS_ZH[p], '開場時的 HP %', o.hpPct ?? 100,
      v => { o.hpPct = Math.round(v * 10) / 10; }, 1));
    const quick = new Set([...defs, ...dropStats]);
    const own = key => (o[key] < foeStatRange(f, key)[0] ? null : o[key]);   // 換成不會降防禦的對手（小剛）之後，留著的負數不算
    for (const key of quick) {
      const label = stageLabels[key];
      const [min] = foeStatRange(f, key);
      const hint = min === 0 ? '不會下降' : dropStats.includes(key) ? '降低時增傷' : null;
      const value = own(key) ?? b[key];
      const title = h('span', { class: 'type-label stage-label' }, stageIcon(key, value),
        h('span', null, label, h('span', { class: 'stage-suffix' }, '階段')));
      body.push(ovRow(title, own(key) != null, sgn(b[key]),
        stageControl(`foe:${p}:${key}`, `對手${POS_ZH[p]}・${label}階段`, value, min, v => ovSet(o, key, v, b[key])), hint));
    }
    // 換隊後仍保留已改過的抵抗，讓使用者能調回開場值。
    const reb = o.rebuff;
    for (const t of new Set([...R.profile.types, ...Object.keys(reb)])) {
      const bv = b.rebuff[t] || 0;
      const current = reb[t] ?? bv;
      body.push(ovRow(typeLabel(t, '抵抗', current), reb[t] != null, sgn(bv),
        stepper(`foe:${p}:reb:${t}`, `${POS_ZH[p]}・${E.TYPE_ZH[t]}抵抗`, current, -3, 3, v => ovSet(reb, t, v, bv), { signed: true })));
    }
    const immune = R.base.rules.includes('I');
    const common = [];
    if (!immune) {
      const ailment = b.status.find(k => M.AILMENTS.includes(k)) || '';
      common.push(grp('異常狀態',
        ailmentPicker(`foe:${p}:ailment`, `${POS_ZH[p]}・異常狀態`, o.ailment ?? ailment, [['', '無']], v => ovSet(o, 'ailment', v, ailment)),
        o.ailment != null ? h('small', null, changedDot(true), `開場是 ${E.STATUS_ZH[ailment] || '無'}`) : null));
    }
    const breaks = [];
    for (const [cat, key] of [['phys', 'brkPhys'], ['spec', 'brkSpec']]) {
      if (!cats.includes(cat) && o[key] == null) continue;
      const active = o[key] ?? b[key];
      breaks.push(statusButton(`foe:${p}:${key}`, BREAKS[key], active, () => ovSet(o, key, !active, b[key]), key, false, false, o[key] != null));
    }
    if (breaks.length) common.push(grp('爆擊狀態', h('div', { class: 'status-options', role: 'group', 'aria-label': `${POS_ZH[p]}・爆擊狀態` }, breaks)));
    if (common.length) body.push(h('div', { class: 'foe-conditions' }, common));

    const stats = Object.entries(stageLabels).filter(([key]) => !quick.has(key));
    const edits = stats.filter(([key]) => own(key) != null).map(([key, label]) => label + ' ' + sgn(own(key)));
    const changed = edits.length + [...(immune ? [] : E.INTERFERENCE), ...M.STATES].filter(k => o[k] != null).length;
    const summary = changed ? `改了 ${changed} 項` + (edits.length ? ' · ' + edits.join('、') : '') : '照開場';
    body.push(more(`foe:${p}:start`, '進階設定・狀態與能力', summary, () => {
      const abilities = h('div', { class: 'foe-fields', role: 'group', 'aria-label': `${POS_ZH[p]}・其他能力階段` }, stats.map(([key, label]) => {
        const value = own(key) ?? b[key];
        return statField([label, own(key) != null ? h('small', null, changedDot(true), `開場是 ${sgn(b[key])}`) : null], stageIcon(key, value),
          sel(`foe:${p}:${key}`, `對手${POS_ZH[p]}・${label}`, value, stageOptions(...foeStatRange(f, key)), v => ovSet(o, key, Number(v), b[key])));
      }));
      const conditions = [];
      if (!immune) {
        conditions.push(grp('妨害狀態', h('div', { class: 'status-options', role: 'group', 'aria-label': `${POS_ZH[p]}・妨害狀態` }, E.INTERFERENCE.map(k => {
          const base = b.status.includes(k);
          const active = o[k] ?? base;
          return statusButton(`foe:${p}:${k}`, E.STATUS_ZH[k], active, () => ovSet(o, k, !active, base), k, false, false, o[k] != null);
        }))));
      }
      // 禁止替換、無法閃避不是異常／妨害狀態：規則「異常／妨害無效」時也能設
      conditions.push(grp('其他狀態', h('div', { class: 'status-options', role: 'group', 'aria-label': `${POS_ZH[p]}・其他狀態` }, M.STATES.map(k => {
        const base = b.states.includes(k);
        const active = o[k] ?? base;
        return statusButton(`foe:${p}:${k}`, E.OTHER_STATES[k], active, () => ovSet(o, k, !active, base), STATE_ICONS[k], false, false, o[k] != null);
      }))));
      return [h('div', { class: 'foe-conditions' }, conditions), abilities];
    }));
  }
  return h('article', { class: 'unit card' + (f.present ? '' : ' is-out'), 'aria-label': `${POS_ZH[p]}的對手` },
    unitHead('foe', p, POS_ZH[p], f.mon, f.present ? `HP ${f.maxHp === Infinity ? '∞' : wan(f.maxHp)}` : '不在場', open), open ? h('div', { class: 'unit-b foe-start' }, body) : null);
}
function foeSection(R, resetButton) {
  const G = gyms.forLeader(S.leader);
  const period = Object.keys(SPARRING_PERIODS).find(date => SPARRING_PERIODS[date].stages.includes(S.sparring.stage));
  return h('section', { class: 'sec', 'aria-label': '對手' },
      h('div', { class: 'sec-h battle-pickers' }, h('h2', null, '對手'),
        battlePicker('battle:mode', '對戰模式', S.mode, Object.entries(MODE_ZH), v => { S.mode = v; }),
        S.mode === 'challenge' ? [
          actionPicker('challenge:weak', '關卡弱點', S.challenge.weak,
            E.TYPE_KEYS.slice(2).map(t => ({ value: t, name: E.TYPE_ZH[t] + '弱點', icon: () => typeIcon(t) })),
            v => { S.challenge.weak = v; }, '選擇弱點', 2),
          battlePicker('challenge:count', '對手數量', S.challenge.count, [[1, '單體'], [3, '三體']], v => { S.challenge.count = Number(v); }),
          battlePicker('challenge:rule', '傷害激鬥規則', S.challenge.rule, [['', '無特殊規則'], ...CHALLENGE_RULES.map(c => [c, E.RULE_ZH[c]])], v => { S.challenge.rule = v; }),
        ] : S.mode === 'sparring' ? [
          battlePicker('sparring:period', '激鬥訓練期數', period, Object.entries(SPARRING_PERIODS).map(([date, { number }]) => [date, `第 ${number} 次（${date}）`]),
            date => { S.sparring.stage = SPARRING_PERIODS[date].stages[0]; S.sparring.foes = blankFoes(); }),
          battlePicker('sparring:stage', '激鬥訓練關卡', S.sparring.stage,
            SPARRING_PERIODS[period].stages.map(key => [key, M.SPARRING[key].trainer + '＆' + M.SPARRING[key].mon]),
            v => { S.sparring.stage = v; S.sparring.foes = blankFoes(); }),
        ] : S.mode === 'tower' ? [
          actionPicker('tower:type', '屬性塔', S.tower.type,
            E.TYPE_KEYS.filter(t => Object.hasOwn(PasioTowers.types, t)).map(t => ({
              value: t, name: E.TYPE_ZH[t] + '塔', icon: () => typeIcon(t),
            })), v => { S.tower.type = v; S.tower.foes = blankFoes(); }, '選擇屬性塔', 2),
          battlePicker('tower:floor', '樓層', S.tower.floor, PasioTowers.types[S.tower.type].map((_, i) => [i + 1, '第 ' + (i + 1) + ' 層']), v => { S.tower.floor = Number(v); S.tower.foes = blankFoes(); }),
        ] : [
        battlePicker('battle:period', '道館對戰期數', G.number, gyms.events.map(g => [g.number, g.label]),
          v => selectGymStage(gyms.events.find(g => g.number === Number(v)).leaders[0].key)),
        actionPicker('battle:leader', G.preview ? '關卡弱點' : '館主', S.leader,
          G.leaders.map(l => ({
            value: l.key, name: l.name, icon: () => typeIcon(l.weakKey),
            detail: G.preview ? null : () => '弱' + l.weak,
            triggerName: G.preview ? l.name : l.name + '・弱' + l.weak,
          })), selectGymStage, G.preview ? '選擇弱點' : '選擇館主', 2),
        battlePicker('battle:round', '輪數', S.round, G.rounds.map(r => [r.n, r.stage]), v => { S.round = Number(v); S.ruleSet = 0; S.rules = null; }),
        S.round >= 4 ? battlePicker('battle:tickets', '門票', S.tickets, G.tickets.map(t => [t.n, `${t.n} 張券・氣魄 +${t.buff}`]), v => { S.tickets = Number(v); }) : null], compact.matches ? null : resetButton),
      S.mode === 'challenge' ? [h('p', { class: 'sec-note' }, '只有命中弱點才會造成傷害。防禦和特防被降時的下降抗性是 5。'),
        h('div', { class: 'rules' }, chk('challenge:seRule', E.RULE_ZH.S, S.challenge.seRule, v => { S.challenge.seRule = v; }), S.challenge.seRule && seModePick(),
          h('span', null, S.challenge.seRule ? '加算／乘算的選擇和道館對戰共用' : '第 5 次道館從額外對戰 4 起有這條規則'))] : S.mode === 'sparring' ? stageRules('激鬥訓練規則',
        R.base.rules.filter(c => c !== 'E').map(c => E.RULE_ZH[c]), h('p', null, E.RULE_ZH.E)) : S.mode === 'tower' ? towerRules(R) : [
        G.note && h('p', { class: 'sec-note' }, G.dates + '・' + G.note),
        G.ruleOptions && S.round >= 4 && [
          h('p', { class: 'sec-note' }, G.ruleHint(S)),
          h('div', { class: 'rules', role: 'group', 'aria-label': '額外對戰特殊規則' },
            G.ruleOptions.map(([i, text]) => {
              const active = !S.rules && S.ruleSet === i;
              return h('button', { type: 'button', class: active ? 'btn is-main' : 'btn', 'aria-pressed': String(active),
                'data-fk': 'battle:ruleSet:' + i, onclick: () => { S.ruleSet = i; S.rules = null; render(); } }, text);
            })),
          (S.rules || R.base.rules).includes('E') && h('p', { class: 'sec-note' }, S.round >= 7 ? G.commonRule : E.RULE_ZH.E),
          (S.rules || R.base.rules).includes('D') && h('p', { class: 'sec-note' }, '對手招式傷害增加只影響我方承傷，試算不計入。')],
        rulesLine(R, G)],
      S.mode === 'challenge' && more('challenge:defenses', '防禦／特防（估值）', S.challenge.def + '／' + S.challenge.spd,
        () => h('div', { class: 'line' }, [['def', '防禦'], ['spd', '特防']].map(([k, label]) =>
          fld(label, numIn('challenge:' + k, label, S.challenge[k], 1, 9999, v => { S.challenge[k] = v; }))))),
      h('div', { class: 'trio' }, POS.filter(p => S.mode === 'gym' || R.foes[p].present).map(p => foeCard(R, p))));
}

// ── 我方一欄 ──
// 換拍組時，原本那一組的培養設定先留著，換回來還在；build＝指定要用的培養（套用隊伍時）
function replaceSlot(i, id, build) {
  const old = S.team[i];
  if (old) S.bench[old.pairId] = old;
  S.team[i] = id ? (build || S.bench[id] || blankSlot(id)) : null;
  delete S.bench[id];
  S.allies[i] = {};
  for (const a of S.actions) if (a.slot === i) {
    delete a.boosts;
    delete a.actor;
  }
  return old?.pairId !== S.team[i]?.pairId;
}
function setPair(i, id) {
  if (replaceSlot(i, id)) refreshTeamCircles();
}
function refreshTeamCircles() {
  if (S.field.circles?.length || S.actions.some(a => a.field?.circles?.length)) runPlan(S, { refreshCircles: true });
}
// 套用一整隊：只換三格的拍組和培養。哪一格的拍組沒換，那一格的開場狀態和行動的增強設定照留
function useTeam(team, text, where = 'team') {
  undoable(where, text, () => {
    let changed = false;
    team.forEach((t, i) => {
      if (t && S.team[i] && S.team[i].pairId === t.pairId) S.team[i] = t;
      else if (replaceSlot(i, t ? t.pairId : '', t)) changed = true;
    });
    for (const t of S.team) if (t) delete S.bench[t.pairId];
    if (changed) refreshTeamCircles();
  });
}
// 套用存起來的一隊（我方的選單，或從隊伍頁按「套用到計算器」過來）；找不到就回傳 false
function useSaved(id, where) {
  const x = savedTeams().find(t => t.id === id);
  if (x) useTeam([0, 1, 2].map(i => readSlot(x.team[i])), () => {
    let n = 0;
    try { n = runPlan(S).steps.filter(s => s.repick).length; } catch {}
    return `已套用「${x.name}」。${n ? `有 ${n} 筆行動的招式要重選。` : ''}`;
  }, where);
  return !!x;
}
function teamPicker() {
  const list = savedTeams();
  return [list.length ? sel('team:pick', '套用我的隊伍', '', [['', '套用我的隊伍'], ...list.map(x => [x.id, x.name])], id => { if (id) useSaved(id, 'pick'); }, true) : null,
    h('a', { class: 'lnk', href: 'teams.html', 'data-fk': 'teams:edit' }, list.length ? '編輯隊伍' : '新增我的隊伍')];
}

function allyCard(R, i) {
  const slot = S.team[i], pair = slot && PAIRS[slot.pairId], u = R.units[i], o = S.allies[i], b = R.base.allies[i];
  const open = S.open.ally === i;
  const remove = () => {
    const n = S.actions.filter(a => a.slot === i && !a.foe).length;
    undoable('ally', `已移除「${u.name}」，培養仍保留。${n ? `有 ${n} 筆行動沒有拍組。` : ''}`, () => setPair(i, ''), i);
  };
  const picker = (fk, button) => PairPicker.create(h, {
    fk, position: SLOT_ZH[i], team: S.team, slot: i, pairs: PAIRS, types: E.TYPE_ZH, roles: E.ROLE_ZH, button,
    onSelect: id => { if (!id) return remove(); setPair(i, id); focusNext = fk; render(); },
  });
  const pairSel = open ? grp('拍組', picker(`ally:${i}:pair`)) : null;
  // 標題右邊的兩顆按鈕：不用打開卡片就能換拍組、移除
  const tool = (icon, fk, title, onclick) => withIcon(h('button', { type: 'button', class: `btn is-icon unit-tool is-${icon}`, 'data-fk': fk, title, 'aria-label': `${title}：${SLOT_ZH[i]}・${u ? u.name : '空位'}`, onclick }), icon);
  const swapFk = `ally:${i}:swap`, swap = tool(u ? 'swap' : 'insert', swapFk, u ? '更換拍組' : '選擇拍組');
  swap.setAttribute('aria-haspopup', 'dialog');
  const head = (...args) => h('div', { class: 'unit-top' }, unitHead('ally', i, SLOT_ZH[i], ...args), picker(swapFk, swap), u && tool('del', `ally:${i}:remove`, '移除拍組', remove));
  if (!u) return h('article', { class: 'unit card is-out', 'aria-label': `我方${SLOT_ZH[i]}` }, head('空位', '', open), open ? h('div', { class: 'unit-b' }, pairSel) : null);
  // 卡片顯示遊戲「隊伍裝備」畫面的數值（Lv＋潛力＋EX 體系＋裝備）：石盤和主題技能不算（算式的「攻擊方」會列出來），
  // 行動中才退場造成的「只剩自己」加成也不算進來
  const stat = k => R.startStats[i][k];
  const { cats } = M.profileOf([u]);
  const phys = cats.includes('phys'), spec = cats.includes('spec');
  const set = (k, v) => { slot[k] = v; };
  const n = (k, label, min, max) => fld(label, numIn(`ally:${i}:${k}`, `${SLOT_ZH[i]}・${label}`, slot[k] || 0, min, max, v => set(k, v)));
  const ex = slot.extra, potMax = E.potentialMax(pair, slot);
  const cells = pair.grid || [], on = new Set(slot.grid);
  const lucky = [['', '（無）'], ...E.luckyMenu(pair)];
  const hpPassives = on => u.passives.filter(p => p.triggers?.some(t => t.on === on)).map(p => `「${p.name}」`).join('');
  const repick = R.steps.filter(s => s.repick && s.action.slot === i);
  const body = [
    h('strong', { class: 'setting-label' }, '常用設定'),
    pairSel,
    repick.length ? h('p', { class: 'notice is-warn', role: 'status' }, `有 ${repick.length} 筆行動的招式要到行動清單重選，現在先用別的招式計算。`) : null,
    hpField(`ally:${i}:hp`, SLOT_ZH[i], '開場剩餘 HP %', o.ko ? 0 : (o.hpPct ?? 100), v => { o.hpPct = v; delete o.ko; }),
    // 「我方陷入危機時」和消耗次數的「剩下一半以下時」沒有寫首次，還有次數就會再發動，所以是整場關掉
    [['hpDropUsed', 'hpDrop', u.passives.some(p => p.triggers?.some(t => t.on === 'hpDrop' && !t.firstForTrigger)) ? '不要發動' : '開場前已觸發'], ['halfHpUsed', 'firstHalfHp', '開場前已觸發'], ['pinchUsed', 'firstPinch', '開場前已觸發'], ['teamPinchOff', 'teamPinch', '不要發動']].map(([k, on, label]) => {
      const names = hpPassives(on);
      return names ? chk(`ally:${i}:${k}`, [changedDot(!!o[k]), label + names], !!o[k], v => { o[k] = v; }) : null;
    }),
    b.hpResult
      ? h('small', null, '被動發動後 ', hpBadge(b.hpResult.hp), [['phys', '物理'], ['spec', '特殊']].map(([k, t]) => b.hpResult[k] ? `，下次${t}招式威力增強 +${b.hpResult[k]} 階` : null)) : null,
    chk(`ally:${i}:ko`, [changedDot(!!o.ko || o.hpPct === 0), '行動前已瀕死'], !!o.ko || o.hpPct === 0, v => { o.ko = v; if (!v && o.hpPct === 0) delete o.hpPct; }),
    h('div', { class: 'chips' }, h('span', { class: 'chip' }, typeLabel(pair.type)), h('span', { class: 'chip' }, PairPicker.roleIcon(h, pair.role, E.ROLE_ZH[pair.role])), pair.exRole ? h('span', { class: 'chip' }, 'EX', PairPicker.exRoleIcon(h, pair.exRole, E.ROLE_ZH[pair.exRole])) : null),
    h('div', { class: 'stats' }, [['hp', 'HP'], ['atk', '攻擊'], ['spa', '特攻'], ['spe', '速度']].map(([k, t]) => h('span', null, t + ' ', h('b', null, fmt(stat(k)))))),
  ];
  const keys = [phys && ['atk', '攻擊階段'], spec && ['spa', '特攻階段']].filter(Boolean);
  // 拍組招式後才太晶化、超級進化的拍組（開場還沒變）：可以手動當作已經太晶化、超級進化
  const canTera = b.canTera && !b.tera, canMega = b.canMega && !b.mega, foeForm = b.foeForm;
  const changed = keys.filter(([k]) => o[k] != null).length + (o.tera ? 1 : 0) + (o.mega ? 1 : 0) + (o.form ? 1 : 0);
  // 開場就超級進化、輸入的 HP 都可能讓被動再加階段：寫出實際從幾階開始，收合時也看得到
  const start = R.opening.units[i], after = keys.filter(([k]) => start.stages[k] !== (o[k] ?? b[k]));
  const summary = (changed ? `改了 ${changed} 項` : '照開場') + (after.length ? ' · 被動發動後' + after.map(([k, label]) => label.slice(0, 2) + ' ' + sgn(start.stages[k])).join('、') : '');
  if (keys.length || canTera || canMega || foeForm) body.push(more(`ally:${i}:start`, '開場狀態', summary, () => [
    ...keys.map(([k, label]) => {
      const value = o[k] ?? b[k];
      const title = h('span', { class: 'type-label stage-label' }, statusIcon(`${k}-${value < 0 ? 'lower' : 'raise'}`), label);
      return ovRow(title, o[k] != null, sgn(b[k]),
        stageControl(`ally:${i}:${k}`, `我方${SLOT_ZH[i]}・${label}`, value, -6, v => ovSet(o, k, v, b[k])));
    }),
    canTera ? h('div', { class: 'line' }, changedDot(!!o.tera), statusButton(`ally:${i}:tera`, '開場就太晶化', !!o.tera, () => { if (o.tera) delete o.tera; else o.tera = true; })) : null,
    canTera ? h('p', { class: 'note' }, '遊戲裡要先使出拍組招式才會太晶化。按下去就當作一開始已經太晶化，不用先排拍組招式。') : null,
    canMega ? h('div', { class: 'line' }, changedDot(!!o.mega), statusButton(`ally:${i}:mega`, '開場就超級進化', !!o.mega, () => { if (o.mega) delete o.mega; else o.mega = true; })) : null,
    canMega ? h('p', { class: 'note' }, '遊戲裡要先使出拍組招式才會超級進化。按下去就當作一開始已經超級進化，不用先排拍組招式；和遊戲裡一樣，超級進化時自己「上場時」的效果會再發揮一次（開場發揮過的「首次上場時」不會）。') : null,
    foeForm ? h('div', { class: 'line' }, changedDot(!!o.form), statusButton(`ally:${i}:form`, `開場就是${foeForm.name}`, !!o.form, () => { if (o.form) delete o.form; else o.form = true; })) : null,
    foeForm ? h('p', { class: 'note' }, `遊戲裡要被對手的${foeForm.by}打到才會變成${foeForm.name}。可以加一筆打這一組的對手行動，也可以按這裡，當作一開始就變了。`) : null,
  ]));
  const moveLevel = slot.moveLevel || 1;
  body.push(more(`ally:${i}:build`, '培養', [
    `Lv ${slot.level}・`,
    h('img', { class: 'move-level-badge', src: `data/status/move-level-${moveLevel}.png`, alt: `招式等級 ${moveLevel}` }),
    pair.saPassive && h('img', { class: 'move-level-badge', src: awakeningLevelImage(Number(slot.sa)), alt: awakeningLevelLabel(Number(slot.sa)) }),
    slot.ex6 ? '・6★EX' : '', slot.exRole ? '・EX 體系' : '',
  ], () => [
    moveLevelPicker(h, `ally-move-level-${i}`, slot.moveLevel, SLOT_ZH[i], v => { set('moveLevel', v); render(); }),
    pair.saPassive && awakeningLevelPicker(h, `ally-awakening-level-${i}`, slot.sa, SLOT_ZH[i], v => { set('sa', v); render(); }),
    h('div', { class: 'g2 build-fields' }, n('level', '等級', 1, 200),
      potentialPicker(h, 'fld', `ally:${i}:potential`, SLOT_ZH[i], slot.potential, potMax, v => { set('potential', v); render(); })),
    h('div', { class: 'line' }, chk(`ally:${i}:ex6`, '6★EX', !!slot.ex6, v => set('ex6', v)), pair.exRole ? chk(`ally:${i}:exRole`, 'EX 體系', !!slot.exRole, v => set('exRole', v)) : null),
    fld('幸運技能', sel(`ally:${i}:lucky`, `${SLOT_ZH[i]}・幸運技能`, typeof slot.lucky === 'string' ? slot.lucky : '', lucky, v => set('lucky', v))),
    h('p', { class: 'note' }, slot.ex6 ? '潛力是遊戲裡的「成長潛力」。6★EX 要先把 ★5 的 20 個用滿，所以已經算滿；6★EX 之後不能再用，這一欄固定是 0。' : `潛力是遊戲裡的「成長潛力」，這裡填 6★EX 以前總共用了幾個（0–${potMax}）。`),
  ]));
  const energy = cells.reduce((sum, c) => sum + (on.has(c.cell) ? c.energy || 0 : 0), 0);
  const budget = gridBudget(slot);
  const usage = gridEnergyStatus(h, energy, budget, on.size);
  body.push(more(`ally:${i}:grid`, '石盤', usage.hint, () => {
    const grid = GridBoard.create(h, pair, slot.grid, { key: `${i}:${pair.id}`, fk: `ally:${i}`, onPick: cells => { slot.grid = cells; render(); } });
    return [grp('能量預算（自訂）', budgetControl(h, slot, `ally:${i}:budget`, `${SLOT_ZH[i]}・能量預算`, render, renderTyped)),
      h('div', { class: 'line' },
      h('button', { type: 'button', class: 'btn', 'data-fk': `ally:${i}:grid:all`, onclick: () => { slot.grid = cells.map(c => c.cell); render(); } }, '全選'),
      h('button', { type: 'button', class: 'btn', 'data-fk': `ally:${i}:grid:none`, onclick: () => { slot.grid = []; render(); } }, '清除'),
      grid.zoom),
    usage.meter(), grid.board, grid.info, grid.legend];
  }));
  const overrides = [slot.gearPct, slot.gearSyncPct, ex.atk, ex.spa, ex.spe].filter(Boolean).length;
  body.push(more(`ally:${i}:advanced`, '裝備', slot.gearSet ? '已套用推薦裝備' : overrides ? `已修改 ${overrides} 項` : '招式加成與額外能力值', () => [
    slot.gearSet && h('div', { class: 'line' }, '已套用：' + Object.values(slot.gearSet.pick).filter(Boolean).map(g => g.name).join('／'),
      h('button', { type: 'button', class: 'btn', onclick: () => { delete slot.gearSet; render(); } }, '改用手動加成')),
    gearImport(h, gearLabels, result => {
      if (S.team[i] === slot) undoable('team', '已套用裝備至' + SLOT_ZH[i] + '。', () => { delete slot.gearSet; Object.assign(slot, result); });
    }),
    !slot.gearSet && h('div', { class: 'g2' }, n('gearPct', '招式裝備加成 %', 0, 60), n('gearSyncPct', '拍組招式裝備加成 %', 0, 60)),
    h('div', { class: 'g3' }, [['atk', '攻擊'], ['spa', '特攻'], ['spe', '速度']].map(([k, t]) => fld('額外' + t, numIn(`ally:${i}:ex:${k}`, `${SLOT_ZH[i]}・額外${t}`, ex[k] || 0, -999, 9999, v => { ex[k] = v; })))),
    h('p', { class: 'note' }, '額外能力值是裝備等另外加上去的數值。主題技能會自動計算，不用填在這裡。'),
  ]));
  return h('article', { class: 'unit card', 'aria-label': `我方${SLOT_ZH[i]}` },
    head(u.name, `${phys || !spec ? '攻擊' : '特攻'} ${fmt(stat(phys || !spec ? 'atk' : 'spa'))}`, open, formOf(R.startForms[i])), open ? h('div', { class: 'unit-b' }, body) : null);
}

// 主題技能：隊伍裡 2 對以上同主題就發動，引擎自動算，這裡只列出加了什麼
function themeNote(R) {
  if (R.units.filter(Boolean).length < 2) return null;
  const list = R.theme.active.map(a => `${a.tag}（${a.pairs} 對）` + [
    a.atk ? `${a.type ? E.TYPE_ZH[a.type] + '屬性攻擊時' : ''}攻擊和特攻 +${a.atk}` : '', a.spe ? `速度 +${a.spe}` : '', a.hp ? `HP +${a.hp}` : '',
  ].filter(Boolean).join('、'));
  return h('p', { class: 'note' }, h('b', null, '主題技能'), '　', list.length ? list.join('；') + '。上面的能力值跟遊戲隊伍裝備畫面一樣，不含主題技能和石盤，計算時會自動加上。' : '這一隊沒有 2 對以上相同的主題。');
}

// 氣魄是我方三組共用的，不屬於哪一組，也不是場上狀態（只是和場上的設定一起存在 field）
function spiritRow(R) {
  const o = S.field, base = R.base.syncBuff;
  return h('div', { class: 'spirit card' }, ovRow(h('span', { class: 'type-label stage-label' }, statusIcon('sync-move'), '氣魄'), o.syncBuff != null, base,
    stepper('field:syncBuff', '我方氣魄', o.syncBuff ?? base, 0, 20, v => ovSet(o, 'syncBuff', v, base)), '我方全體共用'));
}
function allySection(R) {
  return h('section', { class: 'sec', 'aria-label': '我方' },
      h('div', { class: 'sec-h' }, h('h2', null, '我方'), teamPicker()),
      undoNote('pick'),
      h('div', { class: 'trio' }, [0, 1, 2].map(i => [allyCard(R, i), S.undo?.at === i && undoNote('ally')])),
      spiritRow(R),
      themeNote(R),
      fieldStrip(R));
}
