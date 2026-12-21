# Pair data format for the gym simulator

The engine is `/Users/brianwong/Documents/PoMa/gym-sim/engine.js`. Read it: it is the ground truth for what each field means. This file summarises it.

Source data: pokemon.brybry.ch `/masters/data/proto/<Table>.json` and `/masters/data/lsd/<table>_zh-TW.json` (official zh-TW strings). Add the new id at the end of `data/pairs/order.json` and run `node scripts/build-pairs.cjs`: the pages load `data/pairs-all.js`, built from these files in that order. Rebuild after every change to a pair file (`node --test` fails when the bundle is stale).

Each pair is one file `/Users/brianwong/Documents/PoMa/gym-sim/data/pairs/<trainerId>.js`:

```js
/* <pair name> — source: brybry 2.75 tables (trainerId <id>) */
(function (root) {
  const PAIR = { /* ... */ };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
```

All names and descriptions must be the official zh-TW strings from the brybry lsd tables (strip the `\n` line breaks the game inserts; keep full-width digits as the game writes them).

## Pair

```js
{
  id: '10250800000',                 // trainerId (string)
  releaseDate: '2026-11-12',         // first in-game availability (YYYY-MM-DD in UTC); see ADDING-A-PAIR.md for the source and verification
  name: '彩豆（制服）＆怪力',          // trainer_verbose_name (or trainer_name) + '＆' + monster_name
  short: '彩豆',                      // short label for the UI
  mon: '怪力',
  type: 'fighting', weak: 'fairy',    // type keys: normal fire water electric grass ice fighting poison ground flying psychic bug rock ghost dragon dark steel fairy (game ids 1..18 in that order)
  role: 'sprint', exRole: 'field',    // role ids 0..6 = strikeP strikeS support tech sprint field multi; exRole null if none
  rarity: 5,                          // natural star rating (Trainer.rarity: 3, 4 or 5); decides the potential (潛力) stat per level before 6★EX
  category: 'pokefairEx',             // 拍組分類, one of regular pokefair seasonal special variety mix pokefairEx gym bpMaster masterEx academy arcsuit master (labels in pair-picker.js); how to derive it: ADDING-A-PAIR.md
  tags: ['格鬥', '伽勒爾', ...],       // theme-skill tags (TeamSkill propNum 1 → lsd team_skill_tag), used for circles and "per extra pair with tag X" effects
  themeSkills: [                      // one per tag, same order as tags: this pair's own theme-skill values at level 4 (Trainer.teamSkill1Id..5Id → TeamSkillEffect → TeamSkillGrowth level 4)
    { tag: '格鬥', type: 'fighting', atk: 24, spe: 24 },   // effect 4002xxxx: atk = Attack and Sp. Atk, only for attacks of `type` (last two digits = type id)
    { tag: '伽勒爾', atk: 4, spe: 7 },                     // effect 40030001 atk (Attack and Sp. Atk, always), 40040001 spe, 40010001 hp
  ],
  stats: { hp: [7], atk: [7], def: [7], spa: [7], spd: [7], spe: [7] },   // Monster *Values arrays (levels 1,30,45,100,120,140,200)
  megaScale: { atk: 110, def: 110, spa: 110, spd: 110, spe: 110 },      // only if the pair can mega evolve (MonsterVariation form 1); multiplies level stat + potential + EX role + gear (slot.extra); after the mega sync, the pair's 上場時 triggers fire again (not 首次上場時 ones; see `refireOnMega`)
  teraScale: 110,                                                       // only for a passive like 「拍組太晶化中５種能力↑１」 (stats ×1.1 while terastallized); multiplies the summed stat
  moves: [Move, Move, Move, Move],    // in-game slot order
  startForm: 'song',                  // ONLY with forms: the key of the form the pair starts the battle in (omit if the starting form has no effect text of its own: 美極套裝大吾)
  formMoves: [Move, ...],             // ONLY with forms: the moves that only its other forms have
  forms: {                            // ONLY for a pair that changes form during battle without mega evolution or terastallization (MonsterVariation form 2 or 3 rows). Entered with the `form` effect
    song: { name: '歌聲形態' },        // one entry per form, the starting one included. Anything a form leaves out stays as it is at the start of the battle
    dance: {
      name: '舞步形態',                // omit only if the text does not name the form
      moves: [moveId x4],             // all four moves in order, ids from formMoves or moves
      sync: Move,                     // its own sync move (syncMoveId)
      passives: { 99014501: Passive },   // id of a passive it removes → the one that takes its place (grid and lucky skills are never replaced)
      scale: { hp: 100, atk: 200, def: 70, spa: 200, spd: 70, spe: 100 },   // omit if all 100; multiplies the same stats as megaScale
      byFoe: true,                    // only entered when a foe's attack hits this pair (解凍頭, 現形的樣子), by a `hitByMove` trigger with the `form` effect. The calculator page also shows a button for it, so the user does not have to add a foe action
    },
  },
  learnable: [Move, ...],             // ONLY for pairs that learn moves from the grid (Academy pairs): every learnable move
  defaultMoves: [moveId x4],          // ONLY with learnable: the 4 moves to equip by default
  sync: Move,                         // group 'sync'
  max: Move | null,                   // Dynamax move (MonsterVariation form 4 moveDynamax*), group 'max'; the one the calculator uses for an action list saved with the key 'max'
  otherMax: [Move, ...],              // ONLY when form 4 has more Dynamax moves: the rest, in slot order, without repeats (極巨防壁 included). Any one of them can be the pair's Dynamax of the battle; a passive or grid cell for one of them names its `moveId` (使出「極巨岩石」後: `on: 'afterMax', moveId: 7013`)
  passives: [Passive, ...],           // passive1..5 in order (plus MonsterBase.formPassiveId if any)
  saPassive: Passive | null,          // TrainerSpecialAwaking passive (unlocked at superawakening 5)
  grid: [GridCell, ...],              // every sync-grid cell (AbilityPanel rows for this trainerId, highest version per cellId)
  luckyExclusive: [Passive & {key}],  // pair-exclusive lucky skills (PotentialItem → PotentialLot), each with a unique `key`
  notes: ['...'],                     // effects the engine cannot represent, in plain zh-TW
}
```

## Move

```js
{
  id: 6244, name: '剛強破壞之十字劈', desc: '<official zh-TW description, all lines>',
  group: 'move' | 'buddy' | 'sync' | 'max' | 'trainer' | 'item',   // 'item' = Move.user Pokemon with u3=2 (X Speed, ○○的分析, ○○祈願 etc., with or without a gauge cost); handled like trainer   // Move.group Regular→'move' (or 'trainer' when Move.user is Trainer), Buddy→'buddy', Sync→'sync', Maxmove→'max'
  type: 'fighting' | null,          // null for status/trainer moves with type 0
  cat: 'phys' | 'spec' | 'status',
  power: 400,                       // level-1 power from Move.power (engine applies move level and superawakening)
  acc: 0,                           // 0 = sure hit
  gauge: 2,                         // Move.gaugeDrain
  uses: 0,                          // 0 = unlimited
  spendsAllUses: true,              // optional: 「減少此招式的所有次數」: one use spends every use that is left
  powerByUsesSpent: 0.05,           // with spendsAllUses: 「減少的次數越多，威力就越大」: × (1 + uses spent × 0.05). Uses spent = the uses left before this use (PoMaTools)
  powerByGaugeSpent: 0.25,          // with variableGauge: 6 (「使用最多６條自己的招式計量槽」: after its own cost the move also spends up to 6 more bars, as many as there are): 「使用的量越多，威力就越大」: power × (1 + bars spent × 0.25). PoMaTools (power % = bars × 25 + 100) and PasioNavi both give 友情十萬伏特 (power 400) 500 → 1000 for 1 → 6 bars; PoMaTools gives 破壞光線・陽天 the same formula. Without it the old estimate × (1 + bars spent ÷ variableGauge) applies (×2 when full)
  resetsCast: 556,                  // optional: 「在使出招式後，威力會恢復原狀」 for power that grows with the times another move was used (`cast` conditions): after this move is used, `cast` conditions on that move count again from 0. Only `cast` sees this: ownActions, `replaces` and animTotal keep counting every use
  target: 'opp1' | 'oppAll' | 'self' | 'ally1' | 'allyAll' | 'allyField',
  critStage: 1,                     // only if the text says 容易擊中要害 (+1 crit stage)
  alwaysCrit: true,                 // only if the text says it always lands a critical hit
  thawsUser: true,                  // 「解除自己的冰凍狀態」: usable while frozen, and thaws the user
  noSpread: true,                   // only if the text says power is not lowered with multiple targets
  ignoreRaisedDefense: true,        // Treat positive defensive stages as zero for this attack only.
  ignoreFoePassiveDR: true,         // 「無視對手可減輕傷害的被動技能進行攻擊」: this move only; same meaning as the passive field of that name. Sync and max moves take it too for consistency, but Blaine's passive only lowers Pokémon moves, so there it changes nothing
  hitRange: [2, 5],                 // 「連續攻擊對手２～５次」: a random number of strikes. Damage uses the average (2～5 → 3.5; PasioNavi draws evenly in the range, the game data gives no odds); where a whole number is needed (`perHit`, `ownHits` / `teamHits`) the average is rounded down (3). Use hits for a fixed number
  hits: 3,                          // only for multi-hit moves (連續攻擊ｎ次)
  defStat: 'def',                   // 「不根據對手的特防，而根據對手的防禦給予傷害」: the target's stat used for the damage; omit when it follows `cat` (phys → def, spec → spd)
  lockedUntilTeamSync: true,        // buddy moves whose open condition is 我方隊伍使出１次拍組招式時 and close condition is 使出此招式時; 'max' when the open condition is 我方隊伍使出１次拍組極巨化招式時
  powerIf: [{ cond: 'targetConfused', mult: 2, label: '對手混亂' }],   // the move's own conditional power (yes/no conditions are ×2; cond can be superEffective, e.g. 「當效果絕佳時，威力會變成１．３倍」 is mult 1.3)
  chanceBonus: { chance: 0.5, powerMult: 2, onHit: [Effect] },   // 「有５０％的機率還會再發揮下列所有效果。威力會變成２倍。…」: one roll per use (chanceAssume setting), before damage; when it happens, power × powerMult and onHit runs after the move's own onHit. Skipped when the move misses. Chance-raising passives are not applied
  powerBySpeedStage: true,          // sync moves "自己的速度提高得越多，威力就越大"
  statStageTable: [1, 1, 1, 2, 2, 3, 3],   // with powerByStatStage / powerBySpeedStage: the multiplier is table[raised stages] (last entry for more) instead of the linear 1 + stages/6 up to ×2. 阿爾套裝小剛 6173 uses PoMaTools' steps; buddy moves 6024 / 6030 / 6083 / 6095 / 6245 and 凰檗's tera move 4062 use tables built from PoMaTools' per-stage formulas
  powerByStatStage: ['def', 'spd'],   // a list of stats adds up each stat's raised stages (lowered ones count as 0) before the table lookup: 咬碎・暴食 6095 is +25% per stage of def + spd, a 13-entry table up to ×4
  powerByBoost: 'phys', powerByBoostPer: 0.05,   // 「自己的下次物理招式威力增強提高得越多，威力就越大」: × (1 + boost ranks before this hit × powerByBoostPer); without powerByBoostPer each rank adds 100% (寶鱗之逆鱗 6143, PoMaTools). 黑風・枯葉風暴 6062 is 0.05 (PoMaTools)
  powerByHp: { who: 'self' | 'target', steps: [[100, 1], [75, 1.1], [0, 1.5]] },   // 「所剩ＨＰ的比例越低，威力就越大／降低得越多」: [min HP %, multiplier], the first step with HP ≥ min applies
  powerByTotalStages: { perStage: 1, cap: 11 },   // Pokémon / buddy moves 「自己的能力提高得越多，威力就越大」: × (1 + raised stages of all stats incl. critical-hit rate × perStage, at most cap; no cap when omitted). Sync moves use syncByTotalStages
  powerByStreak: { per: 0.2, cap: 0.6 },   // 「此招式連續成功時，威力會提高（每使出１次＋２０％，最多６０％）…寶可夢使出其他招式時，威力會恢復原狀」: × (1 + earlier successes in a row × per, at most cap), so the first use is plain (as in PasioNavi). Another Pokémon move (buddy moves included) or a miss of this one starts over; sync moves, Dynamax moves, trainer moves, items and entering 等待攻擊 neither count nor break the row. PasioNavi differs here: any action with a move name, and entering a waiting state, restarts it
  powerByOwnDrop: { stat: 'def', bonus: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] },   // 「自己的防禦降低得越多，威力就越大」: power × (1 + bonus[n]), n = how far the user's own stat is lowered (0–6). The table is PoMaTools' (its SINGLE_STAT_SYNC_MULTIPLIERS, used for 梅洛可 6096); the game data and PasioNavi give none. Uses the stage at the moment of the hit, before the move's own `onUse`
  powerByFoeHits: { perHit: 1, cap: 6 },   // 「每受到１次攻擊威力提升＋１００％，最多可提升６００％」: × (1 + hits taken × perHit, at most cap). Needs `requires: { k: 'foeHits', n }`: it counts at least n hits, because the move cannot be used before that (also when foes do not act: the simulator setting, or the calculator page until the user adds a foe action)
  onUse: [Effect],                  // applied every time the move is used (status/trainer moves: put their effects here)
  onHit: [Effect],                  // applied after an attack move hits; a status move applies it unless marked as missed (same rule as requireHit)
  beforeHit: [Effect],              // 「…後攻擊」: applied before the damage, so this hit already counts the result (暗影偷盜 steals the target's raised stats, then attacks). It runs even when the move is marked as missed, so aim foe effects at `hitTargets` (the targets not marked as missed), not `target`
  onFirstHit: [Effect],             // only the first successful use of this move in the battle (首次使出此招式攻擊成功時)
  charges: true,                    // 「變成等待攻擊狀態。再次使用此招式時，將會解除等待攻擊狀態並且攻擊對手」: the first use only enters 等待攻擊 and pays the gauge; using it again attacks and costs no gauge. Nothing else can be used while waiting. The waiting use does not cut the sync countdown or set off 「招式後」 effects, but it does count toward 禁止替換 and 混亂 like any Pokémon move (untested in game)
  chargeUnless: 'sunny',            // the same, but while this Cond holds the move skips the waiting and attacks at once (「當天氣為日照強烈時，會跳過等待攻擊狀態直接使出攻擊」); needs no `charges`. 「當天氣為日照強烈或…已經變成超級…時」 is `{ k: 'or', of: ['sunny', 'mega'] }`
  onCharge: [Effect],               // 「變成等待攻擊狀態時，會…」: applied when the move enters 等待攻擊, not when it skips the waiting
  freeIf: { k: 'terrain', type: 'grass' },   // 「當場地為青草場地時，不會消耗招式計量槽」: costs no gauge while this Cond holds, checked when the move is used. Only Conds about the field or the pair itself work (there is no target yet). 下次計量槽消耗０狀態 is still used up, as when a waiting move is released (a guess)
  gaugeCostDownIf: { cond: { k: 'terrain', type: 'psychic' }, n: 2 },   // 「當場地為精神場地時，會減少使用２條招式計量槽」: costs n fewer bars while the Cond holds, checked like `freeIf`. Adds to passive gaugeCostDown and megaGaugeReduction; the cost never goes below 0
  protect: 'all' | 'spread',        // 「變成防禦狀態。再次使用此招式時，將會解除防禦狀態。在防禦狀態時，無法做出其他行動」: the pair enters 防禦狀態 (uses and gauge are paid here). While in it, every other action of the pair (sync move included) is blocked; using the move again only ends it, free and without spending a use; like the waiting use of `charges`, that release does not cut the sync countdown, set off 「招式後」 effects or give the foes a turn, but counts toward 禁止替換 and 混亂 (untested in game). It is decided after any flinch wait, so a state a foe broke during the wait makes the move a fresh use. A foe's physical / special Pokémon move that would hit the pair is nullified and the state ends; foe sync moves and status moves are not stopped (PasioNavi). 'all' (若遭對手使出招式) guards the pair itself; 'spread' (廣域防守, 若對手使出以我方全體為對象的招式) only stops moves aimed at our whole side, and then the move does nothing to any of our pairs. A move that every target stopped also loses its effects on the foes' own side. The guard is checked before accuracy, so a move marked as missed still ends the state (a guess)
  releaseAttacks: true,             // with `protect` on an attack move (「再次使用此招式時，將會解除防禦狀態並且攻擊對手」): entering does no damage (uses, gauge and the sync countdown are counted there, as for any protect move); using it again ends the state and attacks like a normal use, with 「攻擊成功時」/「招式後」 effects, but spends no use and does not cut the sync countdown (PasioNavi: 技の回数・BCは状態に入った行で数えている)
  counter: { powerMult: 2, onHit: [Effect] },   // with `protect` (「若受到…攻擊，將會使該攻擊無效，並且解除防禦狀態，再以２倍的威力攻擊對手」): when the state nullifies a foe move, the pair hits that foe with this move at power × powerMult (damage goes to that action's res.extra, named 「<move>（反擊）」), then runs onHit on it (hitTargets = that foe) and fires 「攻擊成功時」 (afterAttackHit, teamAttackHit) and afterKO when it knocks the foe out. A landed counter uses up next-move boosts (下次物理／特殊招式威力增強, 必中要害, 下次效果絕佳) like any landed attack. Not 「招式後」, no use, no sync countdown, ownHits/teamHits unchanged (PasioNavi re-runs the entry row against the attacker; whether 招式後 fires and boosts are used up there is unconfirmed). Releasing ignores `requiresRaisedStat`, as it ignores used-up uses, so a pair whose def drops while protecting is not stuck (game behaviour unconfirmed)
  onGuard: [Effect],                // effects of the protect move itself when it nullifies a foe move (「在防禦狀態時，若受到物理招式攻擊，將會讓對手陷入中毒狀態」: `{ op: 'status', who: 'hitTargets', kind: 'poison', if: { k: 'foeMoveCat', cat: 'phys' } }`; `hitTargets` is the foe that attacked)
  restoreUseIf: Cond,               // gives this limited move 1 use back when Cond holds (會幫此招式／自己的同步招式的使用次數回復１次). Checked after the use is spent, only when the move hits; a `restoreUse` in onHit would run before the use is spent
  onCrit: [Effect],                 // when the attack lands a critical hit (擊中對手要害時)
  requires: { k: 'not', of: 'pinch' }, requiresLabel: '自己沒有陷入危機時',   // 【開放條件】 (see Open conditions below): sealed while this Cond is false (with `opensOnce: true`, only until it has held once). The label is shown as 「尚未開放（…）」; use the official text. The calculator page still works out the damage of a sealed buddy move and adds that label as a warning; other moves and the simulator are blocked
  overrideIf: { cond: { k: 'form', form: 'dance' }, set: { type: 'fighting' } },   // fields that change while `cond` holds, decided when the move is chosen. `cond` may only look at the pair itself: form, mega, physBoostHigher, physBoost, specialBoost, hasUse (「「文柚果」的剩餘次數為１以上時…攻擊的次數會達到最大」: `set: { hits: 5, hitRange: null }`). When a mega form has another move in that slot (MonsterVariation move1Id–move4Id), put that move in `set` with its own `id`, so the grid cells of that id apply. The same goes for `sync` when form 1 has another `syncMoveId` (小遙（2021春季）): the pair mega evolves just before its first sync move, after that move has been chosen, so the first sync move keeps its own form and only later ones change. What is decided when the move is chosen holds for the whole action, damage included. Set a field the other move does not have to `null` (`onHit: null`). Older files list both moves in `moves` instead, with `requires: 'notMega'` / `'mega'` and `hideWhenUnavailable: true`; that works too, but such a move cannot have an open condition of its own without being hidden
  anim: 5.94,                       // optional: measured base animation in battle-timer seconds (effect pop-ups are added on top)
  animTotal: 9.3 | [19.0, 13.8],    // optional: measured WHOLE time of the move incl. the pop-ups it always shows;
                                    // an array is [1st use, 2nd use, …], the last value repeats. Pop-ups are NOT added on top.
                                    // Use the median of several players' recordings; for sync/max this is the tail after the timer restarts.
  notes: '...'                      // optional: parts of the text not modelled
}
```

Open conditions (【開放條件】…【封印條件】…): the field depends on the seal condition.
- The seal is the exact opposite (自己沒有陷入危機時 / 自己陷入危機時): `requires`, checked each time the move is chosen, and again before it is used when the pair first had to wait (flinch, freeze or move gauge). If it stopped holding while waiting (the last weather, terrain or zone ended), the move is not used and no gauge is spent; for a buddy move the calculator page only adds a warning, as it does for one sealed from the start. For a status on the foes use `{ k: 'enemyStatus' }`; the `target…` conditions never hold here, because no target is passed.
- The seal is 無 and the condition can stop holding (我方場地變成任一鬥陣時, 天氣變成沙暴時, 對手的場地上有陷入異常狀態的寶可夢時, 當自己的氣魄為１以上時…): `requires` with `opensOnce: true`. Once the condition has held, whoever caused it, the move stays open. Leave it out when the condition cannot stop holding (moves used, mega evolution).
- A raised stat: `requiresRaisedStat: 'atk'` when the seal is the opposite, `opensOnceStatRaised: 'atk'` when it is 無.
- 自己使出１次招式時 with the seal 無: `requires: 'ownMoveUsed'`.
- 自己使出Ｎ次招式時 with the seal 無: `requires: { k: 'ownMoves', n: N }` (the user's Pokémon moves, trainer moves and items).
- 自己使出１次訓練家招式時 with the seal 無: `requires` with a `cast` for each of the pair's trainer moves and items, joined by `or`.
- 自己使出１次拍組招式時 with the seal 無: `requires: 'ownSyncUsed'`.
- 自己使出招式、拍組招式或拍組極巨化招式共Ｎ次時: `requires: { k: 'ownActions', n: N }`. Using the move does not start the count again, so with the seal 使出此招式時 it only fits a move with `uses: 1`.
- 封印狀態下自己／我方使出招式攻擊命中Ｎ次時 with the seal 使出此招式時: `requires: { k: 'ownHits', n: N }` / `{ k: 'teamHits', n: N }`. Using the move starts the count again. Every hit of a 連續 move counts, and a move that hits several foes counts once for each foe. The move itself does not count towards the next time, because it is used before it seals. The game data does not say this; a player confirmed all three (2026-12-16).
- 我方的寶可夢使出Ｎ次招式時: `requires: { k: 'teamMoves', n: N }`. Without 「寶可夢」 (我方使出Ｎ次招式時) add `trainer: true`, so trainer moves and items count too. With the seal 使出此招式時 add `reseal: true`: the count starts again after the move is used (the move itself does not count).
- The seal is 使出此招式時: `lockedUntilTeamSync` (我方隊伍使出１次拍組招式時: `true`; 我方隊伍使出１次拍組極巨化招式時: `'max'`), `lockedUntilOwnSync: true` (自己使出１次拍組招式時) or `lockedUntilOwnMove` (自己使出１次招式時: `true`; 自己的寶可夢使出１次招式時: `'move'`; 自己使出１次訓練家招式時: `'trainer'`, items count too; 使出「X」時: the id of X). For `'move'`, `'trainer'` and an id also give `requiresLabel`.
- 封印狀態下自己的隊伍發動拍組招式所需的行動數減少Ｎ次時 with the seal 使出此招式時: `requires: { k: 'syncCuts', n: N }`. It adds up what the countdown really lost: one per action of any pair, plus 計數加速 (counting entry acceleration is an unconfirmed assumption), nothing once it is 0. Using the move starts the count again and its own action does not count. While the move has no uses left nothing is added (彼特).
- 受到Ｎ次招式攻擊時: `requires: { k: 'foeHits', n: N }`, with `reseal: true` when the seal is 使出此招式時. The engine counts attacks targeting this pair (on the calculator page: the foe actions the user adds). Excluding enemy sync moves is an unconfirmed assumption. When the foes do not act by themselves (the calculator page, or the simulator setting) the engine cannot check it, so it counts as open.
- 變成等待攻擊狀態時: `lockedUntilOwnMove` with the id of the 等待攻擊 move, because nothing else can be used while waiting.
- What the engine cannot check is treated as open; say so in `notes`.

While a pair is terastallized the engine multiplies its Pokémon moves and buddy moves of the pair's `type` (the Tera Type) by 1.5 on its own; the tera move and sync moves are not boosted. Do not put this ×1.5 on the moves. A Stellar form's ×2 is the move's own `teraOverride.powerMultiplier`. The engine applies this form multiplier to the move's own power before the grid's 「威力+N」 is added (220×2＋2, checked against in-game damage).

## Effect

Every effect may carry `if: Cond` to apply only when the condition holds.

| op | fields | meaning |
|---|---|---|
| `stat` | `who`, `stat` (atk def spa spd spe acc eva crit), `n`, `chance` (0..1, omit if 100%); `randomStat`, `sameStat`, `times`, `gain` for 「…中的一種能力」 (see Random effects) | raise/lower stat stages. `who`: self, allies (whole team incl. self), otherAllies, allyTarget (the ally chosen when the move targets one ally), target (the enemy hit), opps (all live enemies), hitTargets |
| `doubleStages` | `who` | 「當能力處於降低／提高狀態時，還會再讓該能力降低／提高的幅度變成２倍」: enemies' lowered stats or our raised stats × 2 (−6..6); the 7 stats, not `crit` |
| `invertDrops` | `who` (default self) | 「讓自己處於降低狀態的能力之負值轉為正值」: each lowered stat of the 7 goes from −N to +N; raised stats stay. Counts as one stat raise for `allyStatUp`, however many stats it turns |
| `clearDrops` | `who` (default self), `chance` (0..1, omit if 100%) | 「讓自己被降低的能力回到初始狀態」: lowered stats (the 7 stats) go back to 0; raised stats stay |
| `invertRaises` | `who` (target/opps) | Flip positive stages except critical-hit rate to their negative values |
| `resetRaises` | `who` (target/opps/hitTargets) | 「讓對手提高的能力回到初始狀態」: the foes' raised stats go back to 0; lowered stats stay |
| `stealRaises` | `who` (target/opps/hitTargets) | 「當對手的能力處於提高狀態時，會讓自己的能力也同等提高，並讓對手的能力回到初始狀態」: each foe's raised stages are added to the user (capped at +6), then go back to 0 on the foe; with several foes the stages add up. As in PasioNavi it is not an ordinary raise: `doublesOwnRaises` does not double it. With 「…後攻擊」 put it in `beforeHit` with `who: 'hitTargets'` |
| `doubleUpNext` | `who`, `cat` | 「下次…威力增強的階段數變成２倍」 (cap 10) |
| `upNext` | `who`, `cat` (phys spec sync), `n`; `randomCat` for 「物理…或特殊…」 (see Random effects) | 下次物理／特殊／拍組招式威力增強 ranks |
| `critNext` | `who` | 下次必中要害狀態 |
| `seNext` | `who` | 下次效果絕佳威力提升狀態 |
| `freeNext` | `who` | 下次計量槽消耗０狀態 |
| `syncCd` | `n` (negative = reduce) | 發動拍組招式所需的行動數 |
| `gauge` | `n` | add move-gauge bars |
| `restoreUse` | `moveId`, `n`, `who` | give back uses of a limited move (招式次數回復). Moves are taken in their current form, so a slot replaced by `overrideIf` answers to the new move's `id` and use limit. Without `moveId` (「會幫自己的招式的使用次數回復」, no move named): every move of the pair that has a use limit gets `n` back, trainer moves and items included, as in PasioNavi (Japanese 「自分の技」, apart from 「自分のポケモンの技」 and 「自分のトレーナーの技」). For 「寶可夢的招式」 (group `move` only: no items, no 同步招式, which Japanese writes apart as 「シンクロわざ」), 「訓練家招式」 and 「有快攻效果的招式」 list the matching moves by `moveId` (快攻 = tag bit 4 in the Move table) |
| `gaugeAccelField` | — | 我方場地變成招式計量槽加速狀態 (gauge refill ×1.5 for the field duration) |
| `noRaiseField` | — | 讓對手場地變成能力無法提升狀態: for the field duration (`fieldSec`, 50 s like PasioNavi; plus `extends` with `field: 'oppNoRaise'`), the foes' stats cannot go up: their 強化Ｇ items and raises from our side are blocked, drops still land. Setting it again keeps the longer remaining time (PasioNavi). On the calculator page it is the 場上 toggle 「對手能力無法提升」 |
| `statGuardField` | — | 我方場地變成能力下降防禦狀態: for the field duration, foes cannot lower our side's stats. Drops from our own moves still land (a guess, from 白霧 in the main games); `reverseStatDrop` comes first |
| `statusReflectField` | — | 讓我方場地變成異常狀態反彈狀態: for the field duration (`fieldSec`, like the other states of our field), an 異常狀態 (paralysis poison toxic burn sleep freeze, not 畏縮、混亂、束縛) that a foe's move or passive gives a pair on our side does not land; the foe who caused it gets it instead (unless that foe is immune, in 無效化狀態 or already has an 異常狀態). Only a status the pair could get is reflected: none when the pair is immune (`immune` / `teamImmune`) or already has an 異常狀態, so a spread move is judged pair by pair (the user's decision, 2026-12-20). Both sites have the state (PasioNavi 100%); the 50 s, the pair-by-pair rule and the immune / already-statused cases are not confirmed (PasioNavi keeps the state and its elapsed time, but no reflect logic was found; no game data). A reflected status never reaches the pair, so its `cureFirst` and `syncStatus` do not fire |
| `reductionField` | `cat` (`phys` `spec`) | 讓我方場地變成減輕物理／特殊傷害狀態: for the field duration (`fieldSec`, 50 s like PasioNavi; plus `extends` with `field: 'physDR'` / `'specDR'`). The engine does not count damage our side takes, so the state only feeds the conditions `physDR` / `specDR`. Setting it again keeps the longer remaining time (PasioNavi). On an attack move put it in `onUse`: it is our side's field, so it is set whether or not the attack hits (a judgement: the move texts do not say, PasioNavi's move data is not in its local script, and the existing data puts other field effects of attack moves in both `onUse` and `onHit`; untested in game) |
| `syncBuff` | `n` | add sync buffs (氣魄) |
| `circle` | `key`, `name`, `cat` (phys spec def), `tag` | set a circle; level = number of team pairs with `tag` (engine caps 1..4). Damage: a `phys`/`spec` circle multiplies moves and sync moves of that category by (11+level)/10, a `def` circle multiplies both categories by (21+level)/20; max moves get neither. key = `<region>_<cat>`, region one of kanto johto hoenn sinnoh unova kalos alola galar paldea pasio (e.g. `galar_phys`, `kalos_spec`); `tag` = the region's zh name (伽勒爾). Same key replaces, different keys (also same cat, other region) coexist and multiply; calc.html's manual circles use the same keys |
| `zone` | `type`, `ex` | set a zone (EX zone = ×3) |
| `weather` | `key` (sunny rain sandstorm hail), `ex` | |
| `clearField` | `fields`: any of `weather`, `terrain`, `zone`, `hazard`, `oppPhysDR`, `oppSpecDR` (not `circles`: it is an object, and null breaks the damage calculation) | removes those field states. `oppPhysDR` / `oppSpecDR`: 「解除對手場地的減輕物理傷害狀態和減輕特殊傷害狀態」 (劈瓦), put in `onHit`: the move's own hit still takes the reduction, later attacks do not (hit first, then clear, is a guess) |
| `break` | `who`, `cat` | 物理／特殊招式爆擊狀態 on enemies |
| `status` | `who` (`self` = 「讓自己陷入…狀態」, blocked by this pair's own immunities and its team's `teamImmune`; it takes `kind` only, not `chance` or `randomKind`), `kind` (confusion flinch trap poison toxic burn paralysis sleep freeze; restrained noEvade, see below the table), `chance` (0..1, omit if 100%); `randomKind` (list, replaces `kind`) for 「隨機陷入…其中一種狀態」 (see Random effects) | |
| `rebuff` | `who` (target/opps/hitTargets), `type` (`'weak'` = each enemy's own weakness type, 「對手的弱點屬性的屬性抵抗」), `n` (negative lowers the enemy's resistance); a Stellar attack also takes the target's lowered Normal resistance, and the two bonuses add (−3 and −3 = ×2.2) | 屬性抵抗 |
| `mega` | — | mega evolve the user |
| `form` | `form` (key in the pair's `forms`) | 「變成攻擊形態直到對戰結束」「讓自己的招式變化成其他招式」「會切換歌聲形態及舞步形態」: the user takes that form; nothing happens if it is already in it. To toggle, write one `form` effect per direction, each with `if: { k: 'form', form: <the other one> }` |
| `explosion` | — | 「陷入瀕死狀態前會使出大爆炸」 (with `on: 'beforeFaint'`): the user hits every foe with 大爆炸 (Move 153, defined in engine.js); the damage belongs to the action that made it faint. A pair that has fainted before the first action deals none |
| `extraDamage` | `who` (`target` = the target of the move that set it off, `opps` = every live foe), `type`, `cat`, `power`, `name` (default 追加傷害), `foeIf` (cond checked for each foe, with that foe as the target) | 「給予…追加傷害。（屬性：…　分類：…）此傷害不受一部分狀態變化的效果影響。」: a passive's own hit, calculated with this pair's stats. `power` is the move level 1 value; it rises 5% per level, rounded down, like a move (PoMaTools and PasioNavi agree, level by level, for 小光（2023新春） and 小楓（2023夏季）), with no 超覺醒 bonus. The game data has no power, so name the source in `notes`. Passive power bonuses whose filters match (`scope` `move` or `all`, `cat`, `type`, `cond`) add up with the other bonuses as for a move, but a bonus tied to a move (`moveId`) and a grid cell's flat 「威力+N」 do not apply, not even for the move that set it off (the extra damage has its own id), and neither does 下次物理／特殊招式威力增強 (PoMaTools, checked for 小光（2023新春） and 小楓（2023夏季）, 2026-12-19). As in PasioNavi it takes no stat multiplier (also not the last-survivor one), no 下次必中要害, no sure-crit passive and no 太晶化 ×1.5 (its `group` is `extra`); gear, stat stages, crit-rate passives, weakness, 氣魄, weather, terrain, zone, circles, 屬性抵抗, 爆擊狀態, a `damageMultiplier` passive of its category and the foe field's reduction apply. Hitting several foes splits the power like a spread move (a guess; PasioNavi always splits by the number of live foes). It does not count as a hit for other triggers. The calculator page lists it after the move's own damage (`res.extra`), and the 要害 box covers it too |
| `healMaxHp` | `percent`, `who` (default `self`; `allyTarget`, `allies`, `otherAllies`, `actingAlly`), `chance` (0..1, omit if 100%), `perMoveLevel` | 「回復我方的ＨＰ，約為最大ＨＰ的４０％」: adds `percent` points to the HP%, never above 100; a fainted pair is not healed. One effect per part (全體 30% and 自己再 30% are two). When the amount depends on the weather or zone (光合作用, 海神之守住), write one effect per amount with `if`, so that only one applies. `perMoveLevel: 5` adds 5 points for each sync move level above 1 (「每提高１招式等級，ＨＰ回復量＋５％」). When the text gives no amount (命中時ＨＰ回復９), write a `note` instead and do not guess; if another source gives the amount, use it and name the source in `notes` (天翻地覆的紀念自拍, 被攻擊時ＨＰ回復Ｇ９: 6.25%) |
| `cure` | `who` (required), `kinds`, `chance` (0..1, omit if 100%) | 「解除…的異常狀態」: removes these statuses from our pairs. 異常狀態 only: `kinds` = paralysis poison toxic burn sleep freeze; without `kinds` it also removes 畏縮、混亂、束縛. Skipped, without rolling the chance, when there is nothing to remove |
| `spendUse` | `moveId`, `effects` | 「會減少自己的「傷藥」的使用次數１次並發揮下列所有效果」: uses up one use of that move, then applies `effects`; nothing happens when it has no uses left |
| `note` | `text` | anything else worth showing in the log |
| `randomOne` | `of` ([[Effect], …]), `best` (index), `odds` (optional list of weights, one per group; omit when no source gives them) | 「從下列任一追加效果中，隨機發揮１次」: one of the listed effect groups; `best` is the group the encoder judged best for damage (see Random effects). When that group sets a zone, give a list such as `[5, 3]` that ends with a group without a zone: the first one that does not replace a different zone on the field is used |
| `hazard` | `type` | 讓對手場地變成某屬性的傷害場地（隱形岩）。只記種類，持續傷害和時間不模擬，設定後一直存在 |

禁止替換 (`restrained`) and 無法閃避 (`noEvade`) are neither 異常 nor 妨害. They are kept apart from the other statuses, so rule 異常／妨害無效 and the null period after a status ends do not block them, and `targetStatus`, `selfAilment`, `enemyStatus` without `kind` and the 「未陷入異常或妨害狀態」 rules (B, B80) ignore them. Only `targetStatusKind`, `selfStatusKind` and `enemyStatus` that name the kind see them. They take no `chance` and no `randomKind`; getting one again starts it over. Durations and the sure hit follow PasioNavi (the game data has none):
- 無法閃避: attacks on that foe always hit, for `noEvadeSec` seconds (48). Each target is checked on its own: a spread move marked as missed still hits the foes that have it and misses the others. A status move aimed at such a foe works too.
- 禁止替換: nothing switches in the engine, so it only matters to conditions. It ends after `restrainedActs` (5) Pokémon moves of whoever has it, counted once the move's effects and triggers are done, so the move that inflicted it on its own user counts as the first. Sync moves, max moves, trainer moves and items do not count; for a foe, a turn lost to flinching and a foe action added on the calculator page do not count either. `who: 'self'` works (派帕's 重振旗鼓之緊咬不放); it is not checked against the pair's own immunities, since no pair is immune to it.

Random effects (the 「隨機抽選的效果」 setting `randomAssume`: `skip` = 當作沒發生, the default; `best` = 當作抽到對傷害最有利的; `roll` = 擲骰抽. Only the calculator page sets `roll`: it sets `chanceAssume: 'roll'` with it and passes `randomSeed`, and each action draws from its own seed. In `roll` mode every listed option is equally likely, since the game data gives no weights, except in a `randomOne` with `odds`):
- 「…中的一種能力Ｎ階段」: a `stat` effect with `randomStat: ['atk', 'def', 'spa', 'spd', 'spe', 'acc', 'eva']` (the listed stats, in that order) instead of `stat`. Add `sameStat: true` for 「（提高我方全體拍組的相同能力。）」「（降低全體的相同能力。）」, `times: N` for 「發揮下列效果Ｎ次」, `gain: 'self' | 'allies'` for 「並且等量提高自己／我方全體拍組的能力」 (it raises by the stages the targets actually lost, so nothing when the drop is blocked or the stat is already at −6). In `best` mode a drop on enemies is decided for each target and each of the `times` (each stage with `byTargetDrop`) in turn: def if the team's main attacker (highest base Attack or Sp. Atk) is physical, spd if special (or the `defStat` of its sync move); when that stat is already at −6 or cannot be lowered, a listed stat that the team's conditions check ({k:'targetStatDown', stat}) and the target does not have lowered yet; then the other of def/spd if a teammate has an attack that uses it (the main attacker's own moves count too when its sync move has `defStat`); otherwise nothing is applied. With `sameStat` each of the `times` is decided once for all targets: a stat counts as long as one of them can still lose it (and, for a stat the team's conditions check, as long as one of them does not have it lowered yet). A raise gives each recipient its own higher attacking stat, or the main attacker's with `sameStat`, and is skipped when that stat is already at +6. In `roll` mode each of the `times` and each target draws separately (one draw per stage with `byTargetDrop`); with `sameStat` or `who: 'self'` one draw is shared.
- 「讓對手陷入畏縮、混亂或束縛中的任一狀態」, 「讓對手陷入灼傷、麻痺或冰凍狀態」: a `status` effect with `randomKind` (the listed kinds, in order) instead of `kind`. In `best` mode the engine skips kinds no target can get (immune, nullified, or it already has that status or, for an ailment, another ailment) and applies nothing when none is left; otherwise it picks the kind the team's conditions use most (targetConfused, targetFlinched, {k:'targetStatusKind', kind}…); when none, confusion, flinch, trap, then the list order. Its `chance` is checked for each target first, and the targets that pass share one pick.
- 「下次物理招式威力增強或下次特殊招式威力增強」: an `upNext` effect with `randomCat: ['phys', 'spec']` instead of `cat`. In `best` mode it takes the team's main attacker's category.
- 「A或B，或是兩種皆會…」: `randomOne` with `of: [[A], [B], [A, B]]`, `best: 2`. 「A，或B」 (only one of them): `of: [[A], [B]]`.
- 「從Ｎ～Ｍ提高任一階段」: `nRange: [N, M]` instead of `n` on a `stat` or `upNext` effect. The lower bound is certain, so `skip` mode still applies N stages (nothing when N is 0); `best` applies M; `roll` draws one value, each stage equally likely by default, shared by all recipients. For unequal probabilities, supply one weight per stage in ascending order via `odds`. 怪炎驚爆大頭 uses the [Bulbapedia distribution](https://bulbapedia.bulbagarden.net/wiki/Mind_Blown#Pokémon_Masters_EX) in parts per thousand.
- 「從各種追加效果當中，隨機發動其中一種追加效果」: the random effect is an extra one that the text does not list. The effects written after this sentence always happen: encode them as usual, outside `randomOne`. Encode the random one as `randomOne` only when another source lists the candidates (加油加油啊球！: Serebii and a Japanese wiki; 茶會時間！, 妙技・揮指: Serebii; all with `odds`; write a candidate the engine has no mechanism for as a `note`), and name the source in `notes`; otherwise (驚爆幻影！, 敬請期待……！) do not encode it and say so in `notes`.
- 「從各種招式當中，使用其中一種招式」 (揮指 118, 妙技・揮指 6053): keep the move as the game table has it (a status move); the moves it can call are in the engine's `METRONOME`, keyed by move id. `skip` deals no damage; `best` uses the one with the highest total damage (when every one deals 0, the first one without an additional effect); `roll` draws one, each equally likely. The called move is used like an attack of that type and category but keeps the id of 揮指, so cells with that `moveId` count for it and `afterAttackHit` fires when it hits. Gauge, uses, open conditions, 「使出變化招式時」 and the move's own `onUse` still follow 揮指. Every called move is an attack on a foe, so do not add the `afterMove` trigger of 「以對手為對象的招式成功時」 for it: the effect would run twice.
- A `chance` on a random effect is checked first (「有機率的追加效果」 setting; rolled in `roll` mode).

Per-tag scaling: any effect with `n` may add `perTag: '伽勒爾', perTagN: -1, cap: 3` meaning n + perTagN × (number of team pairs with that tag − 1), absolute value capped. Circles are different: their level counts the setter (1 pair ×1.2, max ×1.4). Example Galar Rush: `{ op: 'syncCd', n: -1, perTag: '伽勒爾', perTagN: -1, cap: 3 }`.

Scaled amount: an effect may use `scale: <source>, cap, sign, mul` instead of `n`: amount = sign × mul × clamp(source, 0, cap). With `table: [...]` instead of `cap`, amount = sign × mul × table[clamp(source, 0, table.length − 1)] (PasioNavi's step tables: 「自己的速度提高得越多，…最多可減少３次」 is `{ op: 'syncCd', scale: 'spe', table: [0, 1, 1, 2, 2, 3, 3], sign: -1 }`). Sources: a stat key (own stage), `syncBoost`, `syncBuff`, `hitTargets`, `spentGauge` (with the move's `variableGauge`), `spentBoost` (下次物理／特殊增強 consumed by this attack), `burnedFoes` (live foes that are burned when the effect applies; for `onUse` that is after the attack, so a foe this hit knocks out does not count: 「會幫自己提高和對手的場地上陷入灼傷狀態的寶可夢相同數量的下次特殊招式威力增強」 is `{ op: 'upNext', cat: 'spec', who: 'self', scale: 'burnedFoes', cap: 3 }`), `allyPairs` (our pairs still on the field, this one included: 「場上的我方拍組每１對會幫自己增加２條招式計量槽」 is `{ op: 'gauge', scale: 'allyPairs', mul: 2, cap: 3 }`; PasioNavi's label has the same wording, 「場にいる味方1組につき」, but its bundle does not show how it counts; leaving out fainted pairs is our reading of 場上). Example 「提高的階段數為消耗量的２倍」: `{ op: 'upNext', cat: 'phys', who: 'self', scale: 'spentBoost', cap: 5, mul: 2 }`.

Amount by own drop: `byOwnDrop: { stat, amounts }` instead of `n` reads `amounts[k]` when the pair's own stat is at −k (index 0 = not lowered); an amount of 0 skips the effect, with no log line or animation. 「自己的防禦降低得越多，自己發動拍組招式所需的行動數就減少得越多。最多可減少３次。」 is `{ op: 'syncCd', byOwnDrop: { stat: 'def', amounts: [0, -1, -1, -2, -2, -3, -3] } }` (PasioNavi's table).

Amount by own HP: `byOwnHpSteps: [[min, amount], …]` instead of `n` reads the amount of the first step whose min ≤ the pair's own HP % (rounded down, as in PasioNavi). Not the PowerUp flag `byOwnHp: true`. 「自己所剩ＨＰ的比例越低，自己發動拍組招式所需的行動數就減少得越多。最多可減少４次。」 is `{ op: 'syncCd', byOwnHpSteps: [[71, -1], [41, -2], [11, -3], [0, -4]] }` (PasioNavi's table).

## Passive

```js
{
  id: 99051001, name: '震撼心靈的拳頭', desc: '<official zh-TW>',
  power: [PowerUp],                 // additive move-power bonuses (the +N×10% bucket)
  triggers: [Trigger],
  extends: [{ field: 'circle' | 'zone' | 'weather' | 'oppNoRaise' | 'physDR' | 'specDR', key: 'galar_phys' | 'fighting' | 'sunny', sec: 30 }],   // "延長…的持續時間" while this pair is on the field; extension N = N×10 s (use the PassiveSkillChild rank); 'oppNoRaise' (能力無法提升時間延長), 'physDR' and 'specDR' (減輕物理／特殊傷害時間延長) take no key
  teamOnce: 'galarRush',            // same-name passives on several team members do not stack
  gaugeAccel: [{ n: 2, cond: { k: 'zone', type: 'fighting' } }],   // "…時招式計量槽加速Ｎ": gauge × [1 + ΣN×25% / team size] while cond holds
  critStage: [{ scope: 'sync', n: 1 }],   // "使出拍組招式攻擊時，容易擊中要害" = +1 crit stage for that scope (optional moveId, cond)
  targetsAllScope: 'moveAndSync',   // 「攻擊對象會變成全體」：這個範圍內原本打單體的攻擊改打全體，威力不分攤
  gaugeCostDown: 1,                 // 「寶可夢招式計量槽消耗量減少Ｎ」 (attack moves only; status moves keep their cost). Negative = costs more: 「計量槽消耗增加威力提升Ｎ」 is -1 plus `power: [{ scope: 'move', value: N × 0.1 }]`
  typeToFoeWeakness: ['fire', 'water', 'electric', 'ice'],   // 「攻擊弱點屬性為…中任一屬性的對手時，會將攻擊招式的屬性變更成對手的弱點屬性後進行攻擊」: this pair's attack moves (not sync moves) take the target's weakness type when it is in the list ('any' = every type; optional moveId = only that move); a spread move uses the selected target's weakness for everyone it hits; `moveType` triggers see the new type
  maxHits: { moveId: 333, n: 5 },   // 「連續招式次數最大化」: that `hitRange` move always hits n times (optional cond, e.g. 'mega')
  minHits: { moveId: 331, n: 3 },   // 「連續招式次數３次以上化」: that `hitRange` move hits at least n times (2～5 → 3～5, average 4; rounded down 4). maxHits wins when both hold
  reverseStatDrop: true,            // 「當自己的能力降低時，不但不會降低反而等量提高該能力」: drops from foes and from this pair's own moves. It comes before any `statImmune` / `teamStatImmune` (a guess: no pair has both itself)
  ignoreBurn: true,                 // 「無視灼傷狀態所造成的攻擊下降」: this pair's own burn does not lower its physical attack
  ignoreFoePassiveDR: true,         // 「傷害貫通攻擊」（無視對手可減輕傷害的被動技能）: this pair's attacks ignore the foes' damage-reducing passives. The only one the engine has is gym 5 Blaine's 「晴天時攻擊招式威力↓５」 (`sunscreen`). The foe field's 減輕物理／特殊傷害 is a field effect, not a passive, so it still applies. The other two parts (foe crit-immunity passives, endure) are not modelled for foes. Any passive, compound passive or move whose desc has 「無視對手可減輕傷害的被動技能」 needs it (a data test in test/engine.test.js checks this). With a `moveId` on the passive it applies to that move only. The 倍率 line shows the skipped part as ×1 with the source's name
  ignoreFoeFieldDR: true,           // 「場地貫通攻擊」（攻擊時不會因對手場地的效果而減輕傷害）: ignores the foe field's 減輕物理／特殊傷害 (`oppPhysDR` / `oppSpecDR`). On a grid tile bound to a move (`moveId`), only that move. Every tile whose desc has 「攻擊時不會因對手場地的效果而減輕傷害」 needs it in `effect` with `encoded: true`, and the move at its `moveId` must have the name before 「：」 in the tile name (the same data test checks this)
  immune: ['poison', 'toxic'],      // 「不會陷入中毒狀態和劇毒狀態」: this pair never gets these statuses, from foes or from its own moves. 異常狀態 = paralysis poison toxic burn sleep freeze; 畏縮、混亂、束縛 = flinch confusion trap
  teamImmune: ['burn'],             // 「我方全體拍組不會陷入灼傷狀態」: the same for every pair on the team (this one too) while this pair is on the field
  statImmune: ['def', 'spd'],       // 「防禦和特防都不會降低」: drops from foes and from this pair's own moves. 所有的能力 = atk def spa spd spe acc eva crit
  teamStatImmune: ['def'],          // 「我方全體拍組的防禦不會降低」: the same for every pair on the team (this one too) while this pair is on the field
  cureFirst: 'abnormal',            // 「當自己首次陷入異常狀態時，會解除自己的異常狀態」: cancels the first one. 'interference' = 畏縮、混亂、束縛
  reflectStatDrop: true,            // 「被對手降低能力時，會反彈該能力下降的效果」: a drop from a foe's move or passive does not land on this pair; the foe who caused it loses the same stages instead (a foe with 防禦下降無效 still blocks a def drop). PoMaTools and PasioNavi's online pair data (`mode: reflect`, `target_scope: inflicting_enemy`) agree that the drop goes back to the foe who caused it (checked 2026-12-20). It comes before 能力下降防禦狀態 and `statImmune` / `teamStatImmune`, like `reverseStatDrop` (a guess: neither site shows the order, no game data). Drops from our own moves are not reflected
  syncStatus: ['poison', 'toxic', 'paralysis', 'burn'],   // 「當自己陷入…狀態時，會讓賦予自己異常狀態的對手陷入相同的異常狀態。若是因我方而陷入…則除外」: when a foe's move or passive gives this pair one of these statuses, that foe gets the same one (unless it is immune, in 無效化狀態 or already has an 異常狀態). PoMaTools and PasioNavi's online pair data (`mirrors_trigger_status`, 100%) agree on the four statuses, the same status for the foe and leaving out our own side (checked 2026-12-20). A status cancelled at once by `cureFirst` still counts (a guess: neither site shows it)
  immuneIf: 'sunny',                // 「當天氣為日照強烈時，…不會陷入…／…不會降低」: Cond for this passive's `immune` / `teamImmune` / `statImmune` / `teamStatImmune`, checked when the status or drop would land; a status the pair already has and stages already lost stay
  statMultiplier: { stat: 'atk' | 'spa' | 'spe' | [stat, …], cond: 'sunny', value: 1.3, label: '日照強烈時攻擊' },   // 「…時，攻擊／特攻／速度會變成Ｎ倍」: multiplies the summed stat while cond holds, before stages (a list gives every stat in it the same value). Attack and Sp. Atk feed the damage; speed feeds how fast the move gauge fills. label shows in the damage breakdown (without it the line shows the remaining HP); with a list, name the attack stat in it
  damageMultiplier: { cat: 'phys', value: 1.2 },   // 「增加對手受到物理招式、物理拍組招式或物理拍組極巨化招式攻擊時造成的傷害」: while this pair is on the field, the damage of every pair on the team (this one too) with attacks of `cat` (moves, sync moves, Dynamax moves and passive extra damage) is multiplied by `value`, separately from the power bonuses. The game data gives no number: ×1.2 and the whole party come from PoMaTools (DamageMultiplier 0.2, applyToParty) and PasioNavi's online pair data (independent_damage_multiplier, target_scope all_allies, direction dealt, move_slot p/b/bd, multiplier 1.2), which agree (checked 2026-12-19). Passive extra damage is included because PasioNavi counts it as a Pokémon move (slot p); not tested in game
  maxTargetsAll: true,              // makes this pair's Max move hit all opponents
  maxHitsAllNoSpread: true,         // ...without the multi-target power reduction
  statusChanceMultiplier: 2,        // 「異常／妨害／異常狀態妨害機率提升Ｎ」: chance of a move's own status effects × this (see below)
  statusFamily: 'abnormal',         // with statusChanceMultiplier: 'abnormal' (異常) or 'interference' (妨害); omit for 異常狀態妨害 (both)
  spreadMoveDrop: { chance: 0.5 }, // 寶可夢招式下降Ｇ: on hit, roll once per single-target Pokémon move before its own drop chance. Spread drops to all live foes even if the hit KO'd the original target. Optional statusOnly: true for 變化招式. Honors moveId.
  statDropChanceMultiplier: 2,      // 「下降機率提升Ｎ」: chance of a move's own enemy stat drops × this
  statUpChanceMultiplier: 2,        // 「提升機率提升Ｎ」: chance of a move's own stat raises on its side × this
  doublesOwnRaises: true,           // 「當自己的能力提高時，會讓該能力提高的階段變成２倍」: every raise this pair gets, also from allies (not crit)
  doublesFoeDrops: true,            // 「降低對手的能力時，降低階段會變成２倍」: every drop this pair causes (moves, passives, grid). Encode the effects with the text's own number
  notes: '...'
}
```

Chance-up passives (`statusChanceMultiplier`, `statDropChanceMultiplier`, `statUpChanceMultiplier`):
- The game data gives no multiplier. Use rank + 1 (rank = last digit of the passive id 2201FFRR, or the PassiveSkillChild rank: 1 → ×2, 3 → ×4); say in `notes` that it is a guess.
- With `moveId` (a grid tile bound to one move, or a passive that names a move) it applies to that move only. Without `moveId` it applies to every Pokémon move of the pair.
- Only the move's own effects with a `chance` (its `onHit`/`onUse`): not effects fired by a passive trigger, not sync, Max or trainer moves.
- 異常 = paralysis poison toxic burn sleep freeze; 妨害 = confusion flinch trap. 下降 covers `stat` with negative `n` on target/opps/hitTargets; 提升 covers positive `n` on the user's side.
- Several sources add their increases (×2 and ×3 = ×4), including two tiles with the same name. The final chance is capped at 100%; below 100% the 「有機率的追加效果」 setting decides.

PowerUp: `{ scope, value, cond, who, cat, type, moveId, perTag, perTagN?, tag, cap, perSyncBuff, perStage, stat, target, byOwnHp, perGauge, syncPowerFlux, perBoost, boost }`
- per-stage scaling: `perStage: 0.05, stat: 'atk', cap: 0.3` (own raised stages) or `target: 'enemy'` to count the target's lowered stages
- Pasionavi sync scaling: `syncByTotalStages: "self"` sums positive ranks including critical-hit rate. `"enemy"` sums the current target’s drops. Both use `1 + min(total, 18) / 15`. For one stat, `powerByStatStage` with `statStageDivisor: 6` adds exactly one sixth per raised rank up to ×2.
- Move power uses `powerByTargetDrops` to sum the listed stat drops on each target. By default, dropping all listed stats by six stages doubles power. A move can override this with `targetDropBonus: { perStage: 0.1, cap: 3 }` for a multiplier of `1 + min(3, drops × 0.1)` (精神強念・神識; 幽魂流星光束 6074 is `{ perStage: 0.05, cap: 0.3 }`, PoMaTools).
- per-stage scaling over all stats: `perTotalStage: 1 / 15, cap: 1.2` adds the stages of atk, def, spa, spd, spe, acc and eva together. Set `includeCrit: true` to include critical-hit rate, which every 「依能力升幅」 sync passive does (PoMaTools and Pasionavi agree; Anniversary Steven and Arc Suit Korrina use 1.1 / 45 per rank). Without `target` it sums the passive owner's raised stages (lowered ones count as 0); with `target: 'enemy'` it sums the current target's lowered stages. Used by 「依能力升幅／依對手能力降幅」: sync moves 1 / 15 per stage, cap 1.2 (Bulbapedia Rising Tide / Power Play and the PoMaTools table agree); Pokémon moves under passive 13014201 「依對手能力降幅威力↑」 1.08 / 42 per stage, cap 1.08 (Pasionavi; the PoMaTools table is within one percentage point); 水蓮's 「依能力升幅威力↑Ｇ」 is `scope: 'move'`, 0.01 per stage, cap 0.3, `who: 'allies'`.
- `scope`: move (Pokémon moves incl. buddy moves), sync, max, all (moves+sync+max, i.e. text says 攻擊), moveAndSync, syncAndMax
- `value`: fraction, e.g. 0.3 for +30%. Generic ranked passives are rank × 10% (Super Powered 3 = 0.3).
- A passive that says 「威力變成Ｎ倍」 is `value: N − 1` in this additive bucket (３倍 = `value: 2`, with `moveId` when it names a move), not a move `powerMultiplier`.
- `who`: self (default), allies (bonus applies to every team member's attacks), otherAllies
- `cat` / `type` / `moveId`: optional filters
- per-tag team passives: `perTag: 0.1, tag: '格鬥', cap: 0.3` → value + 0.1 × (tag count − 1), capped
- sync-buff scaling: `perSyncBuff: 0.1, cap: 0.5` (「自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）」, child skill 13086001: +10% per sync buff, at most +50%)
- next-move boost scaling: `perBoost: 0.1, boost: 'phys'` (`'phys' | 'spec' | 'sync'`) adds perBoost × the passive owner's 下次…威力增強 stages, with no cap (PoMaTools BoostScaling). It reads the stages before this attack uses them up. 「自己的下次物理招式威力增強提高得越多，拍組招式的威力就提高得越多」
- `cond`: see Cond
- 「威力隨ＨＰ提升Ｎ」 (passive 130110RR): `value: N × 0.05, byOwnHp: true`. `value` is the bonus at full HP; above 50% HP counts half, 34–50% a quarter, below 34% nothing (the passive owner's HP; Bulbapedia HP Advantage, PoMaTools).
- 「威力隨招式計量槽提升Ｎ」 (130105RR): `perGauge: N × 0.01`, bonus = perGauge × whole gauge bars when the move is chosen, before its cost is paid (Bulbapedia Power Flux). 「拍組招式威力隨招式計量槽提升」 (16013701): `scope: 'sync', syncPowerFlux: true` (Pasionavi). Add one sixth per whole bar (up to six) to the rounded percentage from other bonuses. Round the gauge percentage only for display.

Trigger: `{ on, do: [Effect], first, moveId, group, cat, moveType, if, hitTargetIf, requireHit, every }`
- `on`: battleStart (首次上場時 / 上場時), afterSync (this pair used its sync move; add `first: true` for 首次使出拍組招式時), beforeSync (before this pair's sync move deals damage, with `first: true`: 小春（2026）'s 首次使出拍組招式時拍組太晶化, so the first sync move already has her tera stat boost; do not put sync-countdown or field effects here, the countdown is reset after the hit), allyAfterSync (another pair used a sync move), teamSync (any pair incl. self used a sync move), afterMax (使出拍組極巨化招式後), teamMax (any pair incl. self used a Dynamax move), afterTrainer (this pair's trainer move), allyTrainer (another pair's trainer move), afterAttackHit (this pair's Pokémon move / buddy move hit; 使出招式攻擊成功時), afterMove (any Pokémon move by this pair), selfSetCircle (當自己將我方場地變成任一鬥陣時), selfSetStatGuard (自己使我方場地變成能力下降防禦狀態時), charge (變成等待出招狀態或等待攻擊狀態時: a move of this pair entered 等待攻擊 (`charges` / `chargeUnless`); the engine has no 等待出招)
- `moveId` / `group` / `cat`: restrict to a specific move (grid passives attached to one move), to buddy moves (`group: 'buddy'` for 同步招式), or to a category
- `moveType` (「X屬性攻擊時…」): only when the move used is of that type (`ctx.move.type`, e.g. `'bug'`). Pair with `on: 'afterAttackHit'` and `who: 'hitTargets'`.
- 「效果絕佳時…」 on a trigger is `if: 'superEffective'`: at least one target hit is weak to the move's type. When the effect is on the foe and the pair can hit all foes, use `hitTargetIf: 'superEffective'`: only the foes weak to the move's type.
- `afterMoveOrTrainer` matches either `afterMove` or `afterTrainer` for the user, including items. Use with `requireHit: true` for 「招式成功時」 with no move named (招式後計數加速１), also with a condition in front (「當天氣為日照強烈且招式成功時」: add `if`); plain `afterMove` would miss trainer moves and items (PasioNavi's 「技後」 is also Pokémon + trainer moves; a data test checks this). Sync and max moves are excluded.
- Trainer moves and items (`group: 'trainer'` / `'item'`) fire `afterTrainer`, never `afterMove`: a grid passive attached to one of them (「招式後…」) must use `on: 'afterTrainer'` with its `moveId`. The game text agrees: most cells attached to one move do not name the user, but those that do say 「訓練家」 on every u3=2 move and 「寶可夢」 on every u3=1 move. 「在訓練家使出招式時」 with no move named counts items too.
- `hitTargetIf` evaluates a condition for each hit enemy independently. Only matching enemies remain in `hitTargets` for this trigger. If none match, the trigger is skipped. 「當對手陷入…且攻擊成功時，降低對手的…」 of a pair that can hit all foes (spread move, spread tera move, `targetsAllScope`, or any `teamAttackHit` trigger) must use it with `who: 'hitTargets'`, not `if`. An effect in a move's `onUse` / `onHit` can have `hitTargetIf` too, for 「當對手陷入…時，會降低對手的…」 of a spread move.
- `requireHit` (招式成功時): an attack must hit a target; a status move counts unless it was marked as missed.
- 「以對手為對象的招式成功時」 counts status moves aimed at a foe too: next to `afterAttackHit`, add `{ on: 'afterMove', cat: 'status', requireHit: true }` with the same `do` when the pair has such a move. If the pair also has a Pokémon status move aimed at its own side, give the trigger the `moveId` of the move aimed at a foe instead of `cat`. It (and 「以該對手為對象的招式」) does not count sync or Dynamax moves, so add no `afterSync` / `afterMax`: in game data these skills have only the move condition (PassiveSkillElement 8, whose u6 says who uses the move), while skills that count sync or Dynamax moves have their own condition (114 / 144) and say 拍組招式 / 拍組極巨化招式 in the text (「對手中寶可夢招式及拍組招式後…」). A data test checks this.
- `refireOnMega: true` on a `battleStart` trigger: after mega evolution the 上場時 triggers fire again, but a passive whose `desc` contains 首次上場時 is skipped whole. In a passive that has both (美極套裝小悠 溫柔之心的湛藍雙翼: 首次上場時計數加速２ and 上場時防禦／速度提升Ｇ２), mark the 上場時 triggers so they fire again.
- `oncePerTarget: true` (此效果針對各個對手僅會發揮１次): each enemy gets this trigger once; use with `who: 'hitTargets'`.
- `every: N` (「每使出２次招式時」): the trigger fires on the Nth, 2Nth… time all its other filters match. Two passives that hang on the same count (小楓（2023夏季）'s 破滅之願 and 「使出破滅之願時…」) each get their own trigger with the same `on`, `every` and filters: every trigger keeps its own count, so they stay in step only while their filters match the same actions.
- `firstMoveUse: true` (首次招式成功時): only the first successful use of that move. 「首次使出…時」 (the first use, even one marked as missed) is `firstForTrigger` instead: `firstMoveUse` without `requireHit` fires on a missed first use and again on the next hit.
- `firstDepleteMove` with `moveId` (當「X」的使用次數首次變成０時): fires once, when that move's uses first run out.
- `afterKO` (使出招式打倒對手時): this pair's action knocked out at least one foe. Fires once per action, even if a spread move knocks out several. Not for 「對手失敗時」, which means a foe's attack on this pair missed: use `foeMiss`.
- `boostReached` with `boost` (phys spec sync) and `reach` (在自己的下次物理招式威力增強首次變成６階段以上時): one raise took that 下次…威力增強 from below `reach` to `reach` or more, whoever raised it. Add `firstForTrigger: true` for 首次. Boosts typed in by hand on the calculator page do not fire it.
- `firstForTrigger: true` (首次…時): this trigger fires once per battle. Give several triggers the same string (`firstForTrigger: 'song'`) when any one of them uses up the 「首次」.
- `beforeMove` (在使出水屬性的招式前), with `moveType` or `moveId`: before a Pokémon move or buddy move deals damage, so a form change already counts for that move. Also used for 「變成暗影潛襲狀態時」 on a two-stage move: the engine does the state and the attack in one action, so these effects come first and the attack itself gets them.
- `crossHalfHp` (在自己的ＨＰ剩下一半以下時變成…，一半以上時變回…): every time this pair's HP goes from above 50% to 50% or below, or back.
- `beforeFaint` (陷入瀕死狀態前): just before this pair faints, while its own stages and boosts still count. `allyFainted` (當我方隊伍的成員陷入瀕死狀態時) fires for the pairs still standing.
- `firstHalfHp` (在自己的ＨＰ首次剩下一半以下時) and `firstPinch` (首次陷入危機時): fire once, when this pair's HP first drops to 50% / one third or below (including the opening HP set in the calculator).
- `hpDrop` (在自己的ＨＰ首次剩下６０％以下時): every time this pair's HP goes down. Give the threshold with `if: { k: 'hpAtMost', n: 60 }`, and add `firstForTrigger: true` for 首次. For half and one third use `firstHalfHp` / `firstPinch`. When the HP of several pairs is set at once, these triggers look at the HP as it was set, before any passive heals.
- 「在自己的ＨＰ剩下一半以下時，會減少自己的「X」的使用次數１次並…」 is `firstHalfHp` with `spendUse`. The text has no 首次, but only the first time is counted, so the calculator can still show a pair at 50% or below (「開場前已觸發」). The same goes for 「受到招式或拍組招式攻擊後，在自己的ＨＰ剩下一半以下時」: the HP drops are typed in by hand and stand for foes' attacks.
- `hitByMove` (受到招式攻擊時): a foe's attack move hit this pair. Once per foe action (also for moves that strike several times, which is a guess), after the move's own effects, for each pair it hit; status and trainer moves do not count. `hitBySync` (受到拍組招式攻擊時): the same for a foe's sync move, which never fires `hitByMove`. Text that names both (招式或拍組招式) needs both triggers. 「剛才來攻擊自己的對手」 is `who: 'hitTargets'`. The simulator fires them when the foes act; on the calculator page the user adds a foe action (`kind: 'foe'`) and picks the foe, its move and the pair it hits. A foe action takes no time and does not count down the foe's 爆擊狀態, confusion, trap or 禁止替換. Damage taken is not modelled, so a heal on being hit only raises the HP%.
- `foeMoveType` on those two (受到火屬性的招式攻擊時): only when the foe's move is of that type. On the calculator page the type comes from the chosen gym leader's move; in the modes without move data there is a checkbox for it.
- `foeMoveCat: 'phys' | 'spec'` on `hitByMove` (受到物理招式攻擊時): only when the foe's move is physical / special. In the modes without move data there is a checkbox 「物理招式」, off by default.
- `foeMiss` (當對手使出以自己為對象的攻擊招式失敗時; the English text says "misses"): a foe's attack move aimed at this pair missed. Fires for each pair the move was aimed at (that a 全體 move misses everyone at once is a guess); the move's own effects and `hitByMove` do not happen. Sync moves, moves without an accuracy and moves that the weather makes sure to hit (`sureHitIf` on the foe's move in `gym5.js`) never miss. Only the calculator page can make a foe miss (the 「沒命中」 checkbox of a foe action); in the simulator foes always hit. `ownMiss` (當攻擊招式失敗時): this pair's own attack move was marked as missed; works with `moveId`.
- `protectGuard` (藉由防禦狀態使對手的招式無效時): this pair's 防禦狀態 (a `protect` move) nullified a foe move. Once per foe action, after the state ends and the move's own `onGuard`; `hitTargets` is the attacking foe, and `foeMoveType` / `foeMoveCat` are set as for `hitByMove`. When 廣域防守 shields the whole team, only the pair that used it fires.
- `teamHit` (我方受到來自對手的傷害時): any pair of the team, including this one, was hit by a foe's move or sync move. Fires once for each pair that was hit, so 「和受到傷害的寶可夢相同數量」 is `n: 1`.
- `ownStatDrop` (當自己的某項能力降低時): one of this pair's stats went down, whoever lowered it. Fires once for each stat (a guess for moves that lower several). A drop turned into a raise by `reverseStatDrop` counts; one that was blocked, or a stat already at −6, does not.
- `allyStatUp` (當我方的某項能力提高時，會提高該我方拍組的…): one of the 7 stats of any pair on the team (this one included) went up. The pair that went up is the actor, so give the effect `who: 'actingAlly'`. Fires once for each pair and each effect: a trainer move that raises def, spd and acc is 3 effects, `doubleStages` and `invertDrops` are one each (how the game counts several stats in one move is a guess). A raise blocked at +6, 要害等級 and stolen raises (`stealRaises`, as in PasioNavi) do not count; a drop that `reverseStatDrop` turns into a raise counts when our own effect caused it (a foe's drop turned into a raise is not counted yet).
- `teamPinch` (我方陷入危機時): any pair on the team drops to one third or below. Pairs that drop at the same time (the opening HP) count once. There is no 首次, so it fires again on the next drop; the calculator has a checkbox that turns it off.
- `teamSetCircle` (當我方將我方場地變成任一鬥陣時): any pair on the team, including this one, sets a circle.
- 「我方隊伍使出拍組招式後」 is `teamSync` (any pair's sync move), not `afterSync` (this pair's own).
- 「我方隊伍使出拍組極巨化招式後」 is `teamMax` (any pair's Dynamax move, this one's too), not `afterMax` (this pair's own).
- On a grid passive bound to one move (type 8), 「首次使出招式攻擊成功時」 means that move's first hit: use `moveId` + `firstMoveUse`, not `first` (which means the pair's first hit with any move).
- Enemy-directed effects on triggers that are not an attack (battleStart, afterTrainer, team/field triggers) must use `who: 'opps'`: `hitTargets` and `target` are empty there, so the effect would silently do nothing.
- 「若使出有連續效果的招式，則在每次攻擊命中時…」: `afterAttackHit` fires once per action. Set `perHit: true` on the effect (gauge, stat, upNext…) to apply it once for each strike, each with its own chance, using the resolved move’s number of strikes: `hits`, or the `hitRange` average rounded down (3, or 4 with `minHits`, n with `maxHits`; default 1). The count follows the pair that used the move, also when the trigger belongs to a teammate. Do not also add a second trigger for extra strikes.

Move conditions include `{k:'hasUse', moveId}` (at least one use left), `{k:'statSum', stats:['def','spd'], n:6}` (sum of the specified stages ≥ 6), and `{k:'enemyRebuff', type:'dark'}` (any living opponent with reduced Dark resistance, omit type for any resistance). The condition `{k:'hitCount', n}` counts distinct targets hit, not strikes.

Cond (string or object): always, superEffective, crit, anyCircle, rain, sunny, {k:'weather', key}, {k:'usesLeft', moveId, n, max} (the move has exactly n uses left; with `max` instead of `n`, max or fewer. Uses spent by a passive without using the move count too), {k:'circle', key}, targetStatus, targetConfused, targetFlinched, {k:'targetBreak', cat}, unscathed (the pair's HP is at 100%), mega, lastMoveFailed (「當自己上次使出的招式失敗時」: this pair's last Pokémon move, buddy moves included, hit nothing (marked as missed, or no target was hit); sync moves, Dynamax moves, trainer moves, items and entering 等待攻擊 do not change it), {k:'foeMoveCat', cat} (the foe move that set off the effect is physical / special: `onGuard`, `hitByMove`), teamMega (any pair of the team has mega evolved), {k:'selfStatUp', stat, n} (own stat at stage n or above, default 1; 「提高至最高階段時」 is n: 6), {k:'statUpTotal', n} (「自己提高的能力總計為Ｎ階段以上時」: the raised stages of the 7 stats added up, lowered stats and 要害等級 do not count), firstUse, {k:'zone', type}, sunny,
{k:'weather', key, ex: true} (EX weather only), noWeather (天氣正常時: no weather on the field), pinch (HP one third or below), {k:'hpAtMost', n} (own HP n% or below; on `hpDrop` the HP it dropped to, on a move the HP when the move was used, so a heal in the same action does not count), hpAtLeastHalf (own HP 50% or above), {k:'hpAtLeast', n} (own HP n% or above), targetHpHalf (the target's remaining HP is half or below), gaugeAccel (我方招式計量槽加速狀態, excludes passive gauge speed bonuses), physDR / specDR (我方場地為減輕物理／特殊傷害狀態), allyFieldEffect (「僅影響我方場地的效果發揮時」, PasioNavi 味方の場効果対象: our side's 招式計量槽加速, 能力下降防禦, 異常狀態反彈 or 減輕物理／特殊傷害 state is on; circles, weather, terrain and zones do not count. PasioNavi also counts 要害防禦, 異常狀態防禦, 變化招式防禦, 能力下降反彈, 天氣變化防禦, 能力無法提升 on our side and 屬性傷害場地 (its `uv` list and `dv`); the engine does not keep these, so a team that only has those reads as false), anyField (any weather, terrain or zone; this is 「天氣、場地或領域變化時」, a lasting state like its opposite 天氣正常時 = 「天氣沒有變化時」, not only the moment it changes), physBoost / specialBoost (own 下次物理／特殊增強 > 0; both accept n for the minimum stage), physBoostHigher (own 下次物理增強 is higher than 下次特殊增強),
{k:'and', of: [Cond, ...]}, {k:'or', of: [Cond, ...]}, {k:'not', of: Cond}, {k:'form', form} (the pair is in that form; effects of an action look at the form it was used in, even if the action itself changes it), {k:'cast', moveId, min, max} (times this pair used the move before, since the last use of a move whose `resetsCast` is this move; min defaults to 1; with only max the floor is 0),
{k:'targetWeakTo', types: [...]} (「目標對手的弱點屬性為…中任一屬性時」), {k:'targetStatDown', stat} (target's stat stage below 0), targetNotRaised (「對手沒有處於提高狀態的能力」「對手的任一能力未提高時」: none of the target's stat stages is above 0; do not encode it as always true, because some gym leaders raise Sp. Def on entry and the calculator can set raised stages), foeSyncBuff (「當對手的氣魄提高時」: the foes have used a sync move; use {k:'not', of:{k:'foeSyncBuff'}} for 「沒有提高時」. On the calculator page it holds after a foe action that uses the sync move, or when the user turns the switch on; with the simulator setting off, on gear.html and in the simulator's 傷害試算 tab it stays false), tera (this pair is terastallized), {k:'enemyCount', n} (live enemies), {k:'hitCount', n} (targets hit by this action; for triggers), {k:'spentGauge', n} (「當使用３條自己的招式計量槽時」: this action spent at least n extra bars through the move's `variableGauge`), {k:'hazard', type},
{k:'inflictedOnTarget', kind} (this action newly inflicted that exact status on the selected target, excluding misses, blocked attempts and pre-existing statuses). 「讓對手陷入…狀態時，會讓對手全體拍組陷入相同的…狀態」 always uses it: keep the move on its own target and put `{ op: 'status', who: 'opps', kind }` in the passive
{k:'enemyStatus', kind} (any live enemy has that status; no kind = any 異常狀態), {k:'targetStatusKind', kind} (the target has that status); kind 'poison' also matches 劇毒 (toxic); these and `selfStatusKind` also take 'restrained' and 'noEvade'; selfAilment (當自己陷入異常狀態時: this pair has any 異常狀態; 混亂, 畏縮 and 束縛 do not count), {k:'selfStatusKind', kind} (this pair has exactly that status, 當自己陷入睡眠狀態時)

For an action that hits all opponents, `target` (in `target…` conditions and in `who: 'target'`) is the opponent the player selected, not every opponent hit.

If a passive needs a condition or trigger that is not in this list, do NOT invent one: encode what you can, and describe the rest in the passive's `notes` and the pair's `notes`.

## GridCell

```js
{
  cell: 1025080020, name: '<lsd ability_name, template filled>', energy: 10, orbs: 120,
  x: -1, y: 1, z: 0,                // AbilityPanel x/y/z (cube coordinates, x+y+z = 0, centre 0,0,0 is the Pokémon). calc.html draws the board from them:
                                    // x = column (negative = left), row inside a column = z + x/2 (larger = lower), flat-top hexagons
  moveLevel: 3,                     // required sync move level (AbilityReleaseCondition types 6/7), omit if none
  kind: 'stat' | 'power' | 'passive' | 'learn' | 'other',
  stat: 'atk', value: 5,            // kind stat (Ability.type 1-6 = hp atk def spa spd spe)
  moveId: 6244, value: 25,          // kind power (Ability.type 9) — flat power added to that move
  moveId: 6244,                     // kind passive attached to a move (Ability.type 8) or learn (type 11)
  effect: Passive | null,           // kind passive: encoded behaviour; null if not representable
  encoded: true | false,            // false when the effect is not (fully) modelled
  desc: '<passive description zh-TW>'   // for passive tiles
}
```

Passive tiles attached to a move (Ability.type 8) must restrict themselves to that move: power entries get `moveId`, triggers get `moveId`.

## Magnitudes

- Generic ranked power passives: rank × 10% (rank = last digit of the passive id; PassiveSkillName digit). Examples: 擊中要害時威力提升２ = +20% on crit; 效果絕佳時威力提升３ = +30% when super effective.
- `passive_skill_and_move_number` / MoveAndPassiveSkillDigit give explicit numbers where the text has them.
- PassiveSkillChild decomposes many unique passives into generic children with ranks; use it.
- The MIT-licensed rules in github.com/charlie5188/brybry-pokemas-enhancer (src/data/power-multipliers.js) give rank → magnitude by passive-id family.
- pomatools.site: checking a single value against it is fine (a release date, one passive's magnitude); do not bulk-copy its data into pair files. Its robots.txt blocks AI training crawlers and marks content `ai-train=no, use=reference`. When a number comes from it rather than from game data, say so in the entry's `notes`. brybry, the enhancer repo, Bulbapedia and the Japanese wiki are fine.
