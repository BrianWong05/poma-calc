/* 瑪琪艾兒＆叉字蝠 — 來源：brybry 遊戲資料表（trainerId 10220000000，2026-12-14 取得，首次推出 2023-02-17）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10220000000",
    "releaseDate": "2023-02-17",
    "name": "瑪琪艾兒＆叉字蝠",
    "short": "瑪琪艾兒",
    "mon": "叉字蝠",
    "type": "poison",
    "weak": "psychic",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "毒",
      "卡洛斯",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "毒", "type": "poison", "atk": 30},
      {"tag": "卡洛斯", "atk": 8},
      {"tag": "鬥志昂揚", "atk": 9}
    ],
    "stats": {
      "hp": [
        93,
        166,
        235,
        510,
        570,
        630,
        810
      ],
      "atk": [
        21,
        76,
        127,
        336,
        380,
        424,
        556
      ],
      "def": [
        12,
        29,
        44,
        110,
        122,
        134,
        170
      ],
      "spa": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ],
      "spd": [
        12,
        29,
        44,
        110,
        122,
        134,
        170
      ],
      "spe": [
        25,
        77,
        125,
        323,
        363,
        403,
        523
      ]
    },
    "moves": [
      {
        "id": 305,
        "name": "劇毒牙",
        "desc": "有５０％的機率會讓對手陷入劇毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "phys",
        "power": 34,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic",
            "chance": 0.5
          }
        ],
        "notes": "50% 機率劇毒，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ]
      },
      {
        "id": 6009,
        "name": "毒十字毒刃",
        "desc": "【開放條件】對手的場地上有陷入中毒或劇毒狀態的寶可夢時【封印條件】對手的場地上變為沒有陷入中毒或劇毒狀態的寶可夢時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。有１０％的機率會讓對手陷入劇毒狀態。",
        "group": "buddy",
        "type": "poison",
        "cat": "phys",
        "power": 230,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "alwaysCrit": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic",
            "chance": 0.1
          }
        ],
        "requires": {
          "k": "enemyStatus",
          "kind": "poison"
        },
        "requiresLabel": "對手場上要有中毒或劇毒的寶可夢",
        "notes": "開放條件「對手的場地上有陷入中毒或劇毒狀態的寶可夢時」用 requires（enemyStatus poison，引擎把劇毒也算中毒）表示，封印條件即條件不成立時；Move 標籤 SureHit：攻擊必定會命中（引擎本來就當作命中）；「除了特定情況之外，只要攻擊命中就必定會擊中要害」編成 alwaysCrit。10% 機率劇毒，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 12200,
        "name": "那要上囉！",
        "desc": "提高自己的攻擊４階段。提高我方全體拍組的速度４階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 4
          }
        ]
      }
    ],
    "sync": {
      "id": 94200,
      "name": "靠我來破案之十字毒刃",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "poison",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "notes": "沒有追加效果。"
    },
    "max": null,
    "passives": [
      {
        "id": 15010102,
        "name": "首次上場時計數加速２",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          }
        ]
      },
      {
        "id": 17061404,
        "name": "攻擊中毒中的對手時下次不消耗計量槽４",
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "poison"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self",
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。「對手陷入中毒或劇毒狀態」以 targetStatusKind poison 判斷（引擎把劇毒也算中毒）。"
      },
      {
        "id": 16015101,
        "name": "拍組招式擊中要害化",
        "desc": "除了特定情況之外，拍組招式必定會擊中要害。",
        "alwaysCritScope": "sync"
      }
    ],
    "saPassive": {
      "id": 32010301,
      "name": "密阿雷市的名偵探",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。首次使出招式攻擊成功時，會降低對手的毒屬性抵抗１階段。使出招式攻擊成功時，會降低對手的防禦１階段。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            }
          ]
        },
        {
          "on": "afterAttackHit",
          "first": true,
          "do": [
            {
              "op": "rebuff",
              "who": "hitTargets",
              "type": "poison",
              "n": -1
            }
          ]
        },
        {
          "on": "afterAttackHit",
          "do": [
            {
              "op": "stat",
              "who": "hitTargets",
              "stat": "def",
              "n": -1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010301 首次拍組招式後計數加速１、17074601 首次攻擊時毒屬性抵抗↓、18040709 攻擊時防禦下降９。「使出招式攻擊成功時」只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
    },
    "grid": [
      tile(1022000000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1022000001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1022000002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1022000003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1022000004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1022000005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1022000006, 0, -2, 8, 96, {
        name: "對手中毒時拍組招式↑２", moveLevel: 2, kind: "passive",
        effect: {
          id: 16013502, power: [{ scope: "sync", value: 0.2, cond: { k: "targetStatusKind", kind: "poison" } }],
          notes: "等級 2 → +20%（官方效果資料 16013502）。「對手中毒」以 targetStatusKind poison 判斷（引擎把劇毒也算中毒）。"
        },
        encoded: true, desc: "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。"
      }),
      tile(1022000007, 0, -4, 10, 120, {
        name: "攻擊中毒中的對手時能力下降２階段９", moveLevel: 4, kind: "passive",
        effect: {
          id: 18106609,
          triggers: [
            {
              on: "afterAttackHit", if: { k: "targetStatusKind", kind: "poison" },
              do: [{ op: "stat", who: "hitTargets", randomStat: ["atk", "def", "spa", "spd", "spe", "acc", "eva"], n: -2 }]
            }
          ],
          notes: "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        encoded: true,
        desc: "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。"
      }),
      tile(1022000008, -1, -3, 10, 120, {
        name: "拍組招式後賦予劇毒Ｇ９", moveLevel: 5, kind: "passive",
        effect: {
          id: 17062309, triggers: [{ on: "afterSync", do: [{ op: "status", who: "opps", kind: "toxic" }] }],
          notes: "使出拍組招式後讓對手全體拍組陷入劇毒狀態。"
        },
        encoded: true, desc: "使出拍組招式後，會讓對手全體拍組陷入劇毒狀態。"
      }),
      tile(1022000009, 0, 2, 5, 60, {
        name: "對手中毒時威力↑１", moveLevel: 2, kind: "passive",
        effect: {
          id: 13012701, power: [{ scope: "move", value: 0.1, cond: { k: "targetStatusKind", kind: "poison" } }],
          notes: "等級 1 → +10%（官方效果資料 13012701）。"
        },
        encoded: true, desc: "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      }),
      tile(1022000010, 0, 4, 10, 120, {
        name: "那要上囉！：招式後場地招式計量槽加速９", moveLevel: 4, kind: "passive", moveId: 12200,
        effect: {
          id: 19023709, triggers: [{ on: "afterTrainer", moveId: 12200, do: [{ op: "gaugeAccelField" }] }],
          notes: "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1022000011, 1, 3, 10, 120, {
        name: "攻擊時閃避率提升Ｇ４", moveLevel: 5, kind: "passive",
        effect: {
          id: 18106704,
          triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "allies", stat: "eva", n: 1, chance: 0.5 }] }],
          notes: "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會提高我方全體拍組的閃避率１階段。"
      }),
      tile(1022000012, 1, -2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1022000013, 2, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1022000014, 3, -4, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1022000015, 1, -3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1022000016, 2, -4, 3, 36, { name: "劇毒牙：威力+4", kind: "power", moveId: 305, value: 4 }),
      tile(1022000017, 3, -5, 3, 36, { name: "劇毒牙：威力+4", kind: "power", moveId: 305, value: 4 }),
      tile(1022000018, 1, -4, 3, 36, { name: "劇毒牙：威力+4", moveLevel: 2, kind: "power", moveId: 305, value: 4 }),
      tile(1022000019, 2, -5, 7, 84, {
        name: "劇毒牙：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 305,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 305, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1022000020, 3, -6, 7, 84, { name: "攻擊+20", moveLevel: 2, kind: "stat", stat: "atk", value: 20 }),
      tile(1022000021, 1, -5, 10, 120, {
        name: "對手中毒時威力↑３", moveLevel: 3, kind: "passive",
        effect: {
          id: 13012703, power: [{ scope: "move", value: 0.3, cond: { k: "targetStatusKind", kind: "poison" } }],
          notes: "等級 3 → +30%（官方效果資料 13012703）。"
        },
        encoded: true, desc: "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      }),
      tile(1022000022, 2, -6, 10, 120, {
        name: "攻擊中毒中的對手時下次效果絕佳威力提升４", moveLevel: 3, kind: "passive",
        effect: {
          id: 17062404,
          triggers: [
            {
              on: "afterAttackHit", if: { k: "targetStatusKind", kind: "poison" },
              do: [{ op: "seNext", who: "self", chance: 0.5 }]
            }
          ],
          notes: "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true,
        desc: "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。"
      }),
      tile(1022000023, -1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1022000024, -2, 3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1022000025, -3, 4, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1022000026, -1, 3, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1022000027, -2, 4, 3, 36, { name: "毒十字毒刃：威力+2", kind: "power", moveId: 6009, value: 2 }),
      tile(1022000028, -3, 5, 3, 36, { name: "毒十字毒刃：威力+2", kind: "power", moveId: 6009, value: 2 }),
      tile(1022000029, -1, 4, 3, 36, { name: "毒十字毒刃：威力+2", moveLevel: 2, kind: "power", moveId: 6009, value: 2 }),
      tile(1022000030, -2, 5, 8, 96, {
        name: "攻擊中毒中的對手時攻擊提升４", moveLevel: 2, kind: "passive",
        effect: {
          id: 18106804,
          triggers: [
            {
              on: "afterAttackHit", if: { k: "targetStatusKind", kind: "poison" },
              do: [{ op: "stat", who: "self", stat: "atk", n: 1, chance: 0.5 }]
            }
          ],
          notes: "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true,
        desc: "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，有５０％的機率會提高自己的攻擊１階段。"
      }),
      tile(1022000031, -3, 6, 9, 108, {
        name: "攻擊中毒中的對手時速度提升９", moveLevel: 2, kind: "passive",
        effect: {
          id: 18106909,
          triggers: [
            {
              on: "afterAttackHit", if: { k: "targetStatusKind", kind: "poison" },
              do: [{ op: "stat", who: "self", stat: "spe", n: 1 }]
            }
          ]
        },
        encoded: true, desc: "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會提高自己的速度１階段。"
      }),
      tile(1022000032, -1, 5, 10, 120, {
        name: "依速度升幅拍組招式↑", moveLevel: 3, kind: "passive",
        effect: {
          id: 16010501, power: [{ scope: "sync", stat: "spe", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }],
          notes: "依官方效果資料（PassiveSkillElement 16010501），速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        encoded: true, desc: "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1022000033, -2, 6, 10, 120, {
        name: "依速度升幅威力提升", moveLevel: 3, kind: "passive",
        effect: {
          id: 13012301, power: [{ scope: "move", stat: "spe", perStage: 0.05, cap: 0.3 }],
          notes: "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        encoded: true, desc: "自己的速度提高得越多，招式的威力就提高得越多。"
      }),
      tile(1022000034, 2, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1022000035, 3, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1022000036, 2, 0, 5, 60, {
        name: "畏縮無效", kind: "passive", effect: { id: 17010801, immune: ["flinch"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "不會陷入畏縮狀態。"
      }),
      tile(1022000037, 1, 1, 3, 36, { name: "劇毒牙：威力+4", kind: "power", moveId: 305, value: 4 }),
      tile(1022000038, 3, 0, 3, 36, { name: "劇毒牙：威力+4", moveLevel: 2, kind: "power", moveId: 305, value: 4 }),
      tile(1022000039, 2, 1, 7, 84, {
        name: "那要上囉！：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 12200,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 12200, do: [{ op: "restoreUse", moveId: 12200, n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1022000040, 1, 2, 8, 96, {
        name: "那要上囉！：招式後閃避率提升１", moveLevel: 2, kind: "passive", moveId: 12200,
        effect: {
          id: 18046801,
          triggers: [{ on: "afterTrainer", moveId: 12200, do: [{ op: "stat", who: "self", stat: "eva", n: 1 }] }],
          notes: "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會提高自己的閃避率１階段。"
      }),
      tile(1022000041, 3, 1, 8, 96, {
        name: "劇毒領域時招式計量槽加速２", moveLevel: 3, kind: "passive",
        effect: {
          id: 12011902, gaugeAccel: [{ n: 2, cond: { k: "zone", type: "poison" } }],
          notes: "劇毒領域時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25%，官方效果資料 12011902 也是 +50%）。"
        },
        encoded: true, desc: "當領域為劇毒領域時，招式計量槽會累積得較快。"
      }),
      tile(1022000042, 2, 2, 10, 120, {
        name: "拍組招式後招式計量槽增加６", moveLevel: 3, kind: "passive",
        effect: { id: 12020206, triggers: [{ on: "afterSync", do: [{ op: "gauge", n: 6 }] }] }, encoded: true,
        desc: "使出拍組招式後，會幫自己增加６條招式計量槽。"
      }),
      tile(1022000043, -2, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1022000044, -3, 1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1022000045, -2, 0, 5, 60, {
        name: "中毒無效", kind: "passive",
        effect: { id: 17010101, immune: ["poison", "toxic"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true,
        desc: "不會陷入中毒狀態和劇毒狀態。"
      }),
      tile(1022000046, -1, -1, 3, 36, { name: "毒十字毒刃：威力+2", kind: "power", moveId: 6009, value: 2 }),
      tile(1022000047, -3, 0, 3, 36, { name: "毒十字毒刃：威力+2", moveLevel: 2, kind: "power", moveId: 6009, value: 2 }),
      tile(1022000048, -2, -1, 10, 120, {
        name: "ＨＰ回復招式回復量增加１", moveLevel: 2, kind: "passive",
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1022000049, -1, -2, 10, 120, {
        name: "對手中招後賦予中毒３", moveLevel: 2, kind: "passive",
        effect: {
          id: 17041003,
          triggers: [{ on: "afterAttackHit", do: [{ op: "status", who: "hitTargets", kind: "poison", chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。以對手為對象的寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式；傷藥以我方為對象，不會觸發。"
        },
        encoded: true, desc: "當以對手為對象的招式成功時，有４０％的機率會讓對手陷入中毒狀態。"
      }),
      tile(1022000050, -3, -1, 10, 120, {
        name: "首次拍組招式後計數加速１", moveLevel: 3, kind: "passive",
        effect: { id: 15010301, triggers: [{ on: "afterSync", first: true, do: [{ op: "syncCd", n: -1 }] }] },
        encoded: true, desc: "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1022000051, -2, -2, 7, 84, {
        name: "傷藥：招式後招式次數回復２", moveLevel: 3, kind: "passive", moveId: 19000,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1022000052, 0, -3, 5, 60, { name: "靠我來破案之十字毒刃：威力+25", moveLevel: 3, kind: "power", moveId: 94200, value: 25 }),
      tile(1022000053, 0, 3, 5, 60, { name: "靠我來破案之十字毒刃：威力+25", moveLevel: 3, kind: "power", moveId: 94200, value: 25 })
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
        "notes": "專屬幸運技能（PotentialItem 540000000404，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（PotentialItem 540000000404，PotentialLot 707004 三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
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
        "notes": "專屬幸運技能（PotentialItem 540000000404，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-02-17 核對 PoMaTools 的 _startDate（2023-02-17T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeP、EX 體系 support（2024-04-03 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "毒十字毒刃（buddy）的開放條件用 requires（對手場上有中毒或劇毒的寶可夢）表示，需先讓對手中毒（例如劇毒牙的 50% 劇毒，設定當作發生時）才可使用。",
      "那要上囉！（訓練家招式）：攻擊＋４限自己、速度＋４為我方全體（含自己）。傷藥回復約 40% HP，用 healMaxHp 表示；石盤「ＨＰ回復招式回復量增加１」只影響 HP，未模擬。",
      "「對手中毒」類條件以 targetStatusKind poison 判斷（引擎把劇毒也算中毒）；「對手中毒時拍組招式↑２」「對手中毒時威力↑１／３」的百分比依官方效果資料。",
      "有機率的效果（劇毒牙／毒十字毒刃的劇毒、攻擊時閃避率提升Ｇ４ 50%、攻擊中毒中的對手時下次不消耗計量槽／下次效果絕佳威力提升／攻擊提升 50%、招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%、對手中招後賦予中毒３ 40%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式和道具的石盤依規則用 afterTrainer 加 moveId。",
      "石盤「攻擊中毒中的對手時能力下降２階段９」（隨機降低七種能力中的一種）依「隨機抽選的效果」設定（預設當作沒發生）。未編碼：石盤「ＨＰ回復招式回復量增加１」（只影響 HP）。「畏縮無效」「中毒無效」用引擎的 immune 表示。",
      "石盤「依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%。「依速度升幅拍組招式↑」依官方效果資料 16010501 逐階計算。",
      "超覺醒被動「密阿雷市的名偵探」：首次使出拍組招式時計數加速１、首次使出招式攻擊成功時降低對手毒屬性抵抗１階段、使出招式攻擊成功時降低對手防禦１階段（afterAttackHit，只在寶可夢招式含同步招式攻擊成功時觸發，不含拍組招式）。",
      "專屬幸運技能（PotentialItem 540000000404，PotentialLot 707004）三選一：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２，皆已編碼。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
