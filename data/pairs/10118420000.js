/* 莉莉艾（2024冬季）＆西獅海壬 — 來源：brybry 2.75 遊戲資料表（trainerId 10118420000，初登場 v2.51.0） */
(function (root) {
  const PAIR = {
    "id": "10118420000",
    "releaseDate": "2024-12-13",
    "name": "莉莉艾（2024冬季）＆西獅海壬",
    "short": "莉莉艾（2024冬季）",
    "mon": "西獅海壬",
    "type": "fairy",
    "weak": "poison",
    "role": "sprint",
    "rarity": 5,
    "exRole": "support",
    "tags": [
      "妖精",
      "阿羅拉",
      "季節服裝",
      "大小姐",
      "表演家"
    ],
    "themeSkills": [
      {
        "tag": "妖精",
        "atk": 24,
        "type": "fairy",
        "spe": 24
      },
      {
        "tag": "阿羅拉",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "季節服裝",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "大小姐",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "表演家",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        97,
        172,
        244,
        530,
        590,
        650,
        830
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
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spa": [
        21,
        76,
        127,
        336,
        380,
        424,
        556
      ],
      "spd": [
        17,
        41,
        62,
        150,
        170,
        190,
        250
      ],
      "spe": [
        21,
        68,
        113,
        289,
        325,
        361,
        469
      ]
    },
    "moves": [
      {
        "id": 585,
        "name": "月亮之力",
        "desc": "有３０％的機率會降低對手的特攻１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 98,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1,
            "chance": 0.3
          }
        ]
      },
      {
        "id": 47,
        "name": "唱歌",
        "desc": "讓對手陷入睡眠狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 45,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "sleep",
            "chance": 1
          }
        ]
      },
      {
        "id": 6092,
        "name": "星夜的魅惑之聲",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時攻擊必定會命中。自己發動拍組招式所需的行動數會減少１次。讓我方全體拍組變成下次效果絕佳威力提升狀態。讓我方全體拍組變成下次計量槽消耗０狀態。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "fairy",
        "cat": "spec",
        "power": 150,
        "acc": 0,
        "gauge": 1,
        "uses": 3,
        "target": "oppAll",
        "noSpread": true,
        "onUse": [
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "seNext",
            "who": "allies"
          },
          {
            "op": "freeNext",
            "who": "allies"
          }
        ],
        "requires": "ownMoveUsed",
        "requiresLabel": "自己使出１次招式時"
      },
      {
        "id": 11186,
        "name": "來演奏吧！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的特攻４階段。提高自己的擊中要害率３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyField",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 113300,
      "name": "華麗舞動的歌姬之妖精光線",
      "desc": "自己的速度提高得越多，威力就越大。",
      "group": "sync",
      "type": "fairy",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spe",
      "statStageDivisor": 6,
      "notes": "依 Pasionavi，每階增加六分之一，6 階達到 ×2。"
    },
    "max": null,
    "passives": [
      {
        "id": 13014509,
        "name": "計量槽消耗增加威力提升９",
        "desc": "使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力。",
        "gaugeCostDown": -1,
        "power": [
          {
            "scope": "move",
            "value": 0.9
          }
        ],
        "notes": "「使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力」：多用的計量槽以 gaugeCostDown: −1 表示（只算攻擊招式）。威力等級 9 → +90%，只算寶可夢招式；遊戲資料沒有倍率數字，和 PoMaTools 的數值一致。"
      },
      {
        "id": 18044102,
        "name": "招式後速度提升Ｇ２",
        "desc": "招式成功時，會提高我方全體拍組的速度２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 2,
                "chance": 1
              }
            ]
          }
        ]
      },
      {
        "id": 13081102,
        "name": "我方速度↑時威力↑２",
        "desc": "當我方的速度提高時，會提高該我方拍組的招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.2,
            "who": "allies",
            "cond": {
              "k": "selfStatUp",
              "stat": "spe"
            }
          }
        ],
        "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件看出招的那對拍組自己的速度是否處於提高狀態。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011842000,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1011842001,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011842002,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011842003,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011842004,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011842005,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011842006,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011842007,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 585,
        "value": 2,
        "name": "月亮之力：威力+2"
      },
      {
        "cell": 1011842008,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 585,
        "value": 2,
        "name": "月亮之力：威力+2"
      },
      {
        "cell": 1011842009,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1011842010,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 585,
        "value": 2,
        "name": "月亮之力：威力+2"
      },
      {
        "cell": 1011842011,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1011842012,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時賦予混亂４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1011842013,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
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
        "cell": 1011842014,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依速度升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1011842015,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011842016,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6092,
        "value": 3,
        "name": "星夜的魅惑之聲：威力+3"
      },
      {
        "cell": 1011842017,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6092,
        "value": 3,
        "name": "星夜的魅惑之聲：威力+3"
      },
      {
        "cell": 1011842018,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1011842019,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6092,
        "value": 3,
        "name": "星夜的魅惑之聲：威力+3"
      },
      {
        "cell": 1011842020,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10,
        "name": "特防+10"
      },
      {
        "cell": 1011842021,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1011842022,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時特攻提升２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1011842023,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1011842024,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011842025,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011842026,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "特攻下降無效",
        "effect": {
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1011842027,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011842028,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6092,
        "value": 3,
        "name": "星夜的魅惑之聲：威力+3"
      },
      {
        "cell": 1011842029,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "moveId": 47,
        "kind": "passive",
        "name": "唱歌：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 47,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011842030,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6092,
        "value": 3,
        "name": "星夜的魅惑之聲：威力+3"
      },
      {
        "cell": 1011842031,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 47,
        "kind": "passive",
        "name": "唱歌：異常狀態命中率提升１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "提高賦予異常狀態的變化招式的成功率。"
      },
      {
        "cell": 1011842032,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "moveId": 47,
        "kind": "passive",
        "name": "唱歌：寶可夢使出變化招式時能力提升４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 47,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。50% 機率依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，有５０％的機率會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1011842033,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後賦予特殊增強Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1011842034,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "moveId": 47,
        "kind": "passive",
        "name": "唱歌：寶可夢使出變化招式時賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 47,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1011842035,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011842036,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011842037,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 585,
        "value": 2,
        "name": "月亮之力：威力+2"
      },
      {
        "cell": 1011842038,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1011842039,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 585,
        "value": 2,
        "name": "月亮之力：威力+2"
      },
      {
        "cell": 1011842040,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "moveId": 585,
        "kind": "passive",
        "name": "月亮之力：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 585,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011842041,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011842042,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 585,
        "kind": "passive",
        "name": "月亮之力：下降機率提升２",
        "effect": {
          "statDropChanceMultiplier": 3,
          "notes": "下降機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３），這是推測。只提高月亮之力本身的追加效果：月亮之力的特攻−1 30% → 90%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1011842043,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 11186,
        "kind": "passive",
        "name": "來演奏吧！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11186,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11186,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011842044,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時能力下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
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
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1011842045,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時特攻下降Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spa",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的特攻２階段。"
      },
      {
        "cell": 1011842046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 113300,
        "value": 25,
        "name": "華麗舞動的歌姬之妖精光線：威力+25"
      },
      {
        "cell": 1011842047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 113300,
        "value": 25,
        "name": "華麗舞動的歌姬之妖精光線：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16015804,
        "name": "速度提升時拍組招式威力提升４",
        "desc": "當自己的速度提高時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "selfStatUp",
              "stat": "spe"
            }
          }
        ],
        "notes": "等級 4 → +40%（通用規則：等級 × 10%）。",
        "key": "arcLucky16015804"
      },
      {
        "id": 99032701,
        "name": "莉莉艾（２０２４冬季）的全力以赴",
        "desc": "當我方的速度提高時，會提高該我方拍組的拍組招式的威力。在寶可夢使出招式時，會提高我方全體拍組的下次拍組招式威力增強１階段。",
        "power": [
          {
            "scope": "sync",
            "value": 0.3,
            "who": "allies",
            "cond": {
              "k": "selfStatUp",
              "stat": "spe"
            }
          }
        ],
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 1
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：16030603 我方速度↑時拍組招式↑３（遊戲資料沒有倍率數字，依通用規則 等級 × 10% = +30%；條件看使出拍組招式的那對拍組自己的速度）、17087009 寶可夢出招後賦予拍組招式增強(１)Ｇ９（說明沒有寫機率，編成 100%）。",
        "key": "arcLucky99032701"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          },
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "key": "arcLucky15014501"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          },
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "key": "arcLucky15014501"
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "seasonal"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
