/* 紫羅蘭（2023冬季）＆彩粉蝶 — 來源：brybry 遊戲資料表（trainerId 10039400000，2026-12-14 取得，首次推出 2023-12-12）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10039400000",
    "releaseDate": "2023-12-12",
    "name": "紫羅蘭（2023冬季）＆彩粉蝶",
    "short": "紫羅蘭（2023冬季）",
    "mon": "彩粉蝶",
    "type": "bug",
    "weak": "rock",
    "role": "field",
    "exRole": "tech",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "蟲",
      "卡洛斯",
      "道館館主",
      "季節服裝",
      "表演家"
    ],
    "themeSkills": [
      {
        "tag": "蟲",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "卡洛斯",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "道館館主",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "表演家",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        99,
        177,
        252,
        549,
        613,
        677,
        869
      ],
      "atk": [
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "def": [
        15,
        37,
        58,
        135,
        151,
        167,
        215
      ],
      "spa": [
        17,
        69,
        117,
        315,
        355,
        395,
        515
      ],
      "spd": [
        15,
        37,
        58,
        135,
        151,
        167,
        215
      ],
      "spe": [
        13,
        56,
        95,
        260,
        296,
        332,
        440
      ]
    },
    "moves": [
      {
        "id": 522,
        "name": "蟲之抵抗",
        "desc": "降低對手的特攻１階段。",
        "group": "move",
        "type": "bug",
        "cat": "spec",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1
          }
        ]
      },
      {
        "id": 19620,
        "name": "玉蟲祈願",
        "desc": "將領域變成玉蟲領域。（玉蟲領域會提高蟲屬性的攻擊的威力。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "zone",
            "type": "bug",
            "ex": false
          }
        ],
        "notes": "「玉蟲祈願」雖然是道具類（Move.user 為寶可夢、u3=2，group item）但耗 2 條計量槽，沿用其他拍組檔「妖怪祈願」的寫法：group item、gauge 2，石盤上掛在它身上的被動依規則用 afterTrainer。"
      },
      {
        "id": 6041,
        "name": "凍蝶之麻痺粉",
        "desc": "【開放條件】領域變成玉蟲領域時【封印條件】玉蟲領域被解除時招式必定會命中。讓對手陷入麻痺狀態。讓對手陷入混亂狀態。降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率１階段。",
        "group": "buddy",
        "type": "grass",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "oppAll",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis"
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion"
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "eva",
            "n": -1
          }
        ],
        "requires": {
          "k": "zone",
          "type": "bug"
        },
        "requiresLabel": "領域變成玉蟲領域時",
        "notes": "開放條件「領域變成玉蟲領域時」、封印條件「玉蟲領域被解除時」用 requires（目前領域是蟲領域時才能使用）表示；使用次數 1 次。"
      },
      {
        "id": 10399,
        "name": "對準焦點",
        "desc": "提高我方的特攻和擊中要害率２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 104500,
      "name": "飛舞冰雪奇幻之蟲之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "bug",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 18112509,
        "name": "攻擊異常中的對手時能力下降２階段９",
        "desc": "當對手陷入異常狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "hitTargetIf": {
              "k": "targetAilment"
            },
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": -2
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 13022202,
        "name": "玉蟲領域時攻擊招式威力↓Ｇ２",
        "desc": "當領域為玉蟲領域時，會減輕我方受到招式攻擊時的傷害。",
        "notes": "玉蟲領域時減輕我方受到招式攻擊的傷害：引擎不計我方受到的傷害，未編碼。"
      },
      {
        "id": 17050605,
        "name": "麻痺中的對手失敗率提升５",
        "desc": "增加對手因陷入麻痺狀態而導致招式失敗的機率。",
        "notes": "增加對手因麻痺而行動失敗的機率：引擎不模擬對手的行動失敗，未編碼。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1003940000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003940001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003940002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003940003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003940004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1003940005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003940006,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003940007,
        "x": 3, "y": -1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003940008,
        "x": 2, "y": 0, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003940009,
        "x": 1, "y": 1, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "蟲之抵抗：威力+3",
        "kind": "power",
        "moveId": 522,
        "value": 3
      },
      {
        "cell": 1003940010,
        "x": 1, "y": 2, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "蟲之抵抗：威力+3",
        "kind": "power",
        "moveId": 522,
        "value": 3
      },
      {
        "cell": 1003940011,
        "x": 2, "y": 1, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "蟲之抵抗：威力+3",
        "kind": "power",
        "moveId": 522,
        "value": 3
      },
      {
        "cell": 1003940012,
        "x": 3, "y": 0, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "蟲之抵抗：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 522,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 522,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1003940013,
        "x": 2, "y": 2, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手麻痺時威力提升Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 13080302,
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 2 → 我方全體招式威力 +20%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當攻擊對象陷入麻痺狀態時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1003940014,
        "x": 3, "y": 1, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式瞄準要害１",
        "kind": "passive",
        "effect": {
          "id": 18050901,
          "critStage": [
            {
              "scope": "sync",
              "n": 1
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1003940015,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003940016,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003940017,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1003940018,
        "x": -3, "y": -1, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "蟲之抵抗：威力+3",
        "kind": "power",
        "moveId": 522,
        "value": 3
      },
      {
        "cell": 1003940019,
        "x": -2, "y": -2, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "蟲之抵抗：威力+3",
        "kind": "power",
        "moveId": 522,
        "value": 3
      },
      {
        "cell": 1003940020,
        "x": -1, "y": -3, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003940021,
        "x": -3, "y": -2, "z": 5,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "玉蟲領域時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12011502,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "bug"
              }
            }
          ],
          "notes": "玉蟲領域時招式計量槽加速２（沿用其他拍組檔對同類被動的編碼：加速值 = 等級）。"
        },
        "encoded": true,
        "desc": "當領域為玉蟲領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1003940022,
        "x": -2, "y": -3, "z": 5,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "玉蟲領域時威力提升１",
        "kind": "passive",
        "effect": {
          "id": 13018101,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "zone",
                "type": "bug"
              }
            }
          ],
          "notes": "等級 1 → 玉蟲領域時招式威力 +10%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當領域為玉蟲領域時，會提高招式的威力。"
      },
      {
        "cell": 1003940023,
        "x": -1, "y": -4, "z": 5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "玉蟲領域時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17048301,
          "notes": "玉蟲領域時每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為玉蟲領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1003940024,
        "x": -3, "y": -3, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次上場時計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15010101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1003940025,
        "x": -2, "y": -4, "z": 6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "玉蟲祈願：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19620,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19620,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19620,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1003940026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003940027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003940028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003940029,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003940030,
        "x": 2, "y": -4, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1003940031,
        "x": 1, "y": -4, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003940032,
        "x": 3, "y": -5, "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "對手失敗時招式計量槽↑１",
        "kind": "passive",
        "effect": {
          "id": 12020901,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1003940033,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "無傷上場時附帶回復",
        "kind": "passive",
        "effect": {
          "id": 17041601,
          "notes": "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1003940034,
        "x": 1, "y": -5, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "對手麻痺時威力提升５",
        "kind": "passive",
        "effect": {
          "id": 13011205,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 5 → 招式威力 +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1003940035,
        "x": 3, "y": -6, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊麻痺中的對手時速度下降９",
        "kind": "passive",
        "effect": {
          "id": 18101909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1003940036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手麻痺時拍組招式↑５",
        "kind": "passive",
        "effect": {
          "id": 16011005,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 5 → 拍組招式威力 +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1003940037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003940038,
        "x": -3, "y": 2, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "速度下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1003940039,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003940040,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003940041,
        "x": -3, "y": 3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "混亂中的對手攻擊自身的機率↑５",
        "kind": "passive",
        "effect": {
          "id": 17050405,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "增加對手因陷入混亂狀態而攻擊自身的機率。"
      },
      {
        "cell": 1003940042,
        "x": -2, "y": 3, "z": -1,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "對手中拍組招式後賦予麻痺",
        "kind": "passive",
        "effect": {
          "id": 17068601,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "paralysis"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當以對手為對象的拍組招式成功時，會讓對手陷入麻痺狀態。"
      },
      {
        "cell": 1003940043,
        "x": -1, "y": 3, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "對準焦點：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10399,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10399,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10399,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1003940044,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手能力降幅拍組招式威力提升",
        "kind": "passive",
        "effect": {
          "id": 16014201,
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.06666666666666667,
              "cap": 1.2,
              "target": "enemy"
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依「依能力降幅」的既有編碼：對手每降低 1 階能力（各項加總），拍組招式威力 +6.7％，最多 +120％。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1003940045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時特攻提升２",
        "kind": "passive",
        "effect": {
          "id": 18045102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1003940046,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "飛舞冰雪奇幻之蟲之光線：威力+25",
        "kind": "power",
        "moveId": 104500,
        "value": 25
      },
      {
        "cell": 1003940047,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "飛舞冰雪奇幻之蟲之光線：威力+25",
        "kind": "power",
        "moveId": 104500,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12012502",
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。"
      },
      {
        "key": "ex13010603",
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ]
      },
      {
        "key": "ex16030702",
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 場地型（Trainer.role 5）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 技術型取自 PoMaTools（meta.exRole 3，2023-12-12 的 _exRoleDate 與 _startDate 相同，v2.70 才補上）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2023-12-12 取自 PoMaTools 的 _startDate（1702360800000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null。",
      "「玉蟲祈願」「對準焦點」是 Move 表裡的道具招式與訓練家招式：玉蟲祈願（group item，耗 2 條計量槽、2 次）把領域變成玉蟲領域（蟲領域，非 EX）；對準焦點（訓練家招式，不耗計量槽、2 次）提高我方指定一組的特攻和擊中要害率各 2 階段。石盤上掛在它們身上的「招式後招式次數回復２」依規則用 afterTrainer 加 moveId，30% 機率依「有機率的追加效果」設定（預設當作沒發生）。",
      "「凍蝶之麻痺粉」是同步招式（Move.group Buddy，使用次數 1 次、不耗計量槽、必定命中）：開放條件「領域變成玉蟲領域時」、封印條件「玉蟲領域被解除時」；用 requires（zone bug）表示，只檢查目前領域。效果：對手全體麻痺、混亂，並降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率各 1 階段。",
      "「攻擊異常中的對手時能力下降２階段９」（隨機降低一種能力２階段）依「隨機抽選的效果」設定（預設當作沒發生）。沒有模擬的被動：玉蟲領域時我方受到招式攻擊的傷害減輕（引擎不計我方受傷）、麻痺中的對手失敗率提升、玉蟲領域時每次行動後 HP 回復、HP 全滿上場時附帶回復、增加對手混亂攻擊自身的機率、對手的能力降低得越多拍組招式威力越高（引擎的 perStage 只能指定單一能力）。",
      "沒有遊戲數字、依既有拍組檔的寫法估算：「對手麻痺時威力提升５」「對手麻痺時拍組招式威力」等級 × 10%（+50%）；「對手麻痺時威力提升Ｇ２」等級 2 → 我方全體招式威力 +20%；「玉蟲領域時威力提升１」等級 1 → +10%；「玉蟲領域時招式計量槽加速２」加速值 = 等級 2；「對手中拍組招式後賦予麻痺」編成拍組招式成功後對手麻痺（沿用「對手中拍組招式後賦予睡眠」的寫法）。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件（conditionId 12 = 招式等級 2、13 = 招式等級 3），已填 moveLevel。專屬幸運技能（PotentialItem 540000000466，PotentialLot 707008 三選一）：天氣場地領域變化時計量槽加速２（未模擬）、擊中要害時威力提升３、天氣場地領域變化時拍組招式↑Ｇ２（未模擬）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
