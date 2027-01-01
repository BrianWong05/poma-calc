/* 古茲馬（鎧甲）＆爆肌蚊 — 來源：brybry 遊戲資料表（trainerId 10125400000，2026-12-14 取得，首次推出 2021-11-11）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10125400000",
    "releaseDate": "2021-11-11",
    "name": "古茲馬（鎧甲）＆爆肌蚊",
    "short": "古茲馬（鎧甲）",
    "mon": "爆肌蚊",
    "type": "fighting",
    "weak": "fairy",
    "role": "strikeP",
    "rarity": 5,
    "category": "special",
    "exRole": null,
    "tags": [
      "格鬥",
      "阿羅拉",
      "邪惡組織",
      "鬥志昂揚",
      "特別服裝"
    ],
    "themeSkills": [
      {"tag": "格鬥", "type": "fighting", "atk": 30},
      {"tag": "阿羅拉", "atk": 8},
      {"tag": "邪惡組織", "atk": 8},
      {"tag": "鬥志昂揚", "atk": 9},
      {"tag": "特別服裝", "atk": 9}
    ],
    "stats": {
      "hp": [
        92,
        160,
        223,
        476,
        532,
        588,
        756
      ],
      "atk": [
        20,
        66,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        16,
        34,
        52,
        118,
        130,
        142,
        178
      ],
      "spa": [
        12,
        26,
        38,
        93,
        105,
        117,
        153
      ],
      "spd": [
        10,
        28,
        46,
        112,
        124,
        136,
        172
      ],
      "spe": [
        16,
        49,
        79,
        200,
        224,
        248,
        320
      ]
    },
    "moves": [
      {
        "id": 223,
        "name": "爆裂拳",
        "desc": "讓對手陷入混亂狀態。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 198,
        "acc": 50,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion"
          }
        ]
      },
      {
        "id": 19140,
        "name": "必中鎖定",
        "desc": "讓自己變成下次必中狀態。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "sureNext",
            "who": "self"
          }
        ]
      },
      {
        "id": 359,
        "name": "臂錘",
        "desc": "降低自己的速度１階段。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 124,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": -1
          }
        ]
      },
      {
        "id": 11254,
        "name": "從不手軟！",
        "desc": "提高自己的攻擊６階段。提高自己的擊中要害率３階段。降低自己的防禦和特防１階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1
          }
        ]
      }
    ],
    "sync": {
      "id": 84900,
      "name": "盡情攻擊大搞破壞之格鬥衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fighting",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 12021602,
        "name": "打倒對手時招式計量槽增加2",
        "desc": "使出招式打倒對手時，會幫自己增加２條招式計量槽。",
        "triggers": [
          {
            "on": "afterKO",
            "do": [
              {
                "op": "gauge",
                "n": 2
              }
            ]
          }
        ],
        "notes": "「使出招式打倒對手時」以 afterKO 觸發（這次行動打倒至少一個對手）；拍組招式、拍組極巨化招式打倒的不算：遊戲資料的條件是招式（elementType=67 param4=2；拍組招式是 param4=3，拍組極巨化招式是 param4=4）。"
      },
      {
        "id": 17045101,
        "name": "首次拍組招式後下次效果絕佳威力提升",
        "desc": "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "seNext",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 17045203,
        "name": "失敗時物理招式增強3",
        "desc": "當攻擊招式失敗時，會提高自己的下次物理招式威力增強３階段。",
        "triggers": [
          {
            "on": "ownMiss",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 3
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1012540000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012540001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1012540002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012540003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1012540004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012540005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012540006, 1, -2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012540007, 2, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012540008, 3, -4, 3, 36, { name: "爆裂拳：威力+2", kind: "power", moveId: 223, value: 2 }),
      tile(1012540009, 1, -3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012540010, 2, -4, 3, 36, { name: "爆裂拳：威力+2", kind: "power", moveId: 223, value: 2 }),
      tile(1012540011, 3, -5, 4, 48, { name: "攻擊+10", kind: "stat", stat: "atk", value: 10 }),
      tile(1012540012, 1, -4, 3, 36, { name: "爆裂拳：威力+2", moveLevel: 2, kind: "power", moveId: 223, value: 2 }),
      tile(1012540013, 2, -5, 7, 84, {
        name: "爆裂拳：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 223,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 223, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1012540014, 3, -6, 8, 96, {
        name: "爆裂拳：失敗時招式計量槽增加1", moveLevel: 2, kind: "passive", moveId: 223,
        effect: { id: 12021701, triggers: [{ on: "ownMiss", moveId: 223, do: [{ op: "gauge", n: 1 }] }] },
        encoded: true, desc: "當攻擊招式失敗時，會幫自己增加１條招式計量槽。"
      }),
      tile(1012540015, 1, -5, 8, 96, {
        name: "對手混亂時拍組招式↑5", moveLevel: 3, kind: "passive",
        effect: {
          id: 16011105, power: [{ scope: "sync", value: 0.5, cond: "targetConfused" }],
          notes: "等級 5 → +50%（通用規則：等級 × 10%）。"
        },
        encoded: true, desc: "當對手陷入混亂狀態時，會提高自己的拍組招式的威力。"
      }),
      tile(1012540016, 2, -6, 10, 120, {
        name: "爆裂拳：對手混亂時威力提升1", moveLevel: 3, kind: "passive", moveId: 223,
        effect: {
          id: 13011801, power: [{ scope: "move", value: 0.1, cond: "targetConfused", moveId: 223 }],
          notes: "等級 1 → +10%（通用規則：等級 × 10%）。"
        },
        encoded: true, desc: "當對手陷入混亂狀態時，會提高自己的招式的威力。"
      }),
      tile(1012540017, -1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012540018, -2, 3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012540019, -3, 4, 5, 60, { name: "臂錘：命中率+10", kind: "accuracy", moveId: 359, value: 10 }),
      tile(1012540020, -1, 3, 3, 36, { name: "臂錘：威力+3", kind: "power", moveId: 359, value: 3 }),
      tile(1012540021, -2, 4, 3, 36, { name: "臂錘：威力+3", kind: "power", moveId: 359, value: 3 }),
      tile(1012540022, -3, 5, 3, 36, { name: "臂錘：威力+3", kind: "power", moveId: 359, value: 3 }),
      tile(1012540023, -1, 4, 2, 24, { name: "攻擊+5", moveLevel: 2, kind: "stat", stat: "atk", value: 5 }),
      tile(1012540024, -2, 5, 7, 84, {
        name: "臂錘：招式後招式計量槽增加2", moveLevel: 2, kind: "passive", moveId: 359,
        effect: {
          id: 12020102,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 359, do: [{ op: "gauge", n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1012540025, -3, 6, 4, 48, { name: "速度+10", moveLevel: 2, kind: "stat", stat: "spe", value: 10 }),
      tile(1012540026, -1, 5, 10, 120, {
        name: "打倒對手時下次效果絕佳威力提升", moveLevel: 3, kind: "passive",
        effect: {
          id: 17045801, triggers: [{ on: "afterKO", do: [{ op: "seNext", who: "self" }] }],
          notes: "「使出招式打倒對手時」以 afterKO 觸發（這次行動打倒至少一個對手）；拍組招式、拍組極巨化招式打倒的不算：遊戲資料的條件是招式（elementType=67 param4=2；拍組招式是 param4=3，拍組極巨化招式是 param4=4）。"
        },
        encoded: true, desc: "使出招式打倒對手時，會讓自己變成下次效果絕佳威力提升狀態。"
      }),
      tile(1012540027, -2, 6, 10, 120, {
        name: "效果絕佳時威力提升１", moveLevel: 3, kind: "passive",
        effect: {
          id: 13010401, power: [{ scope: "move", value: 0.1, cond: "superEffective" }],
          notes: "等級 1 → +10%（官方效果資料 13010401）。"
        },
        encoded: true, desc: "當效果絕佳時，會提高該招式的威力。"
      }),
      tile(1012540028, 2, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012540029, 3, -1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012540030, 2, 0, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012540031, 1, 1, 3, 36, { name: "爆裂拳：威力+2", kind: "power", moveId: 223, value: 2 }),
      tile(1012540032, 3, 0, 3, 36, { name: "爆裂拳：威力+2", moveLevel: 2, kind: "power", moveId: 223, value: 2 }),
      tile(1012540033, 2, 1, 7, 84, {
        name: "從不手軟！：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 11254,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 11254, do: [{ op: "restoreUse", moveId: 11254, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012540034, 1, 2, 5, 60, {
        name: "攻擊下降無效", moveLevel: 2, kind: "passive",
        effect: { id: 18020101, statImmune: ["atk"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true, desc: "攻擊不會降低。"
      }),
      tile(1012540035, 3, 1, 4, 48, { name: "HP+20", moveLevel: 3, kind: "stat", stat: "hp", value: 20 }),
      tile(1012540036, 2, 2, 10, 120, {
        name: "依攻擊升幅拍組招式↑", moveLevel: 3, kind: "passive",
        effect: {
          id: 16010601, power: [{ scope: "sync", stat: "atk", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }],
          notes: "依官方效果資料（PassiveSkillElement 16010601），攻擊 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        encoded: true, desc: "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1012540037, -2, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012540038, -3, 1, 5, 60, { name: "命中率提升無效", kind: "passive", effect: { id: 18021201, noRaise: ["acc"] }, encoded: true, desc: "無法提高命中率。" }),
      tile(1012540039, -2, 0, 7, 84, {
        name: "必中鎖定：招式後招式次數回復1", kind: "passive", moveId: 19140,
        effect: {
          id: 13060201,
          triggers: [{ on: "afterTrainer", moveId: 19140, do: [{ op: "restoreUse", moveId: 19140, n: 1, chance: 0.2 }] }],
          notes: "20% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012540040, -1, -1, 3, 36, { name: "臂錘：威力+3", kind: "power", moveId: 359, value: 3 }),
      tile(1012540041, -3, 0, 3, 36, { name: "臂錘：威力+3", moveLevel: 2, kind: "power", moveId: 359, value: 3 }),
      tile(1012540042, -2, -1, 7, 84, {
        name: "必中鎖定：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 19140,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19140, do: [{ op: "restoreUse", moveId: 19140, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012540043, -1, -2, 7, 84, {
        name: "上場時下次必中", moveLevel: 2, kind: "passive",
        effect: { id: 17042001, triggers: [{ on: "battleStart", do: [{ op: "sureNext", who: "self" }] }] },
        encoded: true, desc: "上場時，會讓自己變成下次必中狀態。"
      }),
      tile(1012540044, -3, -1, 8, 96, {
        name: "拍組招式後下次計量槽消耗０", moveLevel: 3, kind: "passive",
        effect: { id: 17043201, triggers: [{ on: "afterSync", do: [{ op: "freeNext", who: "self" }] }] },
        encoded: true, desc: "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。"
      }),
      tile(1012540045, -2, -2, 10, 120, {
        name: "失敗時物理招式增強1", moveLevel: 3, kind: "passive",
        effect: { id: 17045201, triggers: [{ on: "ownMiss", do: [{ op: "upNext", who: "self", cat: "phys", n: 1 }] }] },
        encoded: true, desc: "當攻擊招式失敗時，會提高自己的下次物理招式威力增強１階段。"
      }),
      tile(1012540046, 0, -3, 5, 60, { name: "盡情攻擊大搞破壞之格鬥衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 84900, value: 25 }),
      tile(1012540047, 0, 3, 5, 60, { name: "盡情攻擊大搞破壞之格鬥衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 84900, value: 25 })
    ],
    "luckyExclusive": [
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "ex13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運餅乾（itemId 540000000331，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "ex13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "專屬幸運餅乾（三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強2",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "ex17047302",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "專屬幸運餅乾（三選一之一）。"
      }
    ],
    "notes": [
      "分類：Trainer exclusivity 4（特別服裝），category special。體系以 PoMaTools 為準：role 0（strikeP），exRole −1（沒有 EX 體系，所以 exRole 為 null）；PoMaTools 標示有 EX 立繪。",
      "單一形態，沒有超級進化、極巨化、太晶化或超覺醒。",
      "爆裂拳讓對手混亂（命中率 50%）依既有爆裂拳的編碼：打中就混亂；石盤「對手混亂時威力提升１」（招式 +10%）與「對手混亂時拍組招式↑５」（拍組招式 +50%）的倍率依官方效果資料。",
      "「依攻擊升幅拍組招式↑」依官方效果資料 16010601 逐階計算；從不手軟！攻擊 +6 時可滿額。",
      "石盤「招式後招式計量槽增加」「招式後招式次數回復」的 20%／30%／40% 機率依進階設定「有機率的追加效果」處理（預設當作沒發生）。必中鎖定是道具招式、從不手軟！是訓練家招式，掛在它們上的石盤被動依規則用 afterTrainer 加 moveId。",
      "必中鎖定和「上場時下次必中」的下次必中狀態用 sureNext 表示：下一個以對手為對象的寶可夢招式一定命中並用掉，訓練家招式、道具和拍組招式不用掉（照 PasioNavi，說明沒有寫）。",
      "專屬幸運技能的數值依官方效果資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
