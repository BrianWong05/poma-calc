/* 赤紅＆妙蛙花 — 來源：brybry 2.75 遊戲資料表（trainerId 10000800001，初登場 v2.38.0） */
(function (root) {
  const PAIR = {
    "id": "10000800001",
    "releaseDate": "2023-11-01",
    "name": "赤紅＆妙蛙花",
    "short": "赤紅",
    "mon": "妙蛙花",
    "type": "grass",
    "weak": "fire",
    "role": "field",
    "rarity": 5,
    "exRole": "strikeS",
    "tags": [
      "草",
      "關都",
      "主角",
      "真新鎮",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "關都",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "主角",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "真新鎮",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "鬥志昂揚",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        100,
        179,
        254,
        551,
        615,
        679,
        871
      ],
      "atk": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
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
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        14,
        38,
        59,
        147,
        167,
        187,
        247
      ],
      "spe": [
        13,
        50,
        86,
        229,
        257,
        285,
        369
      ]
    },
    "moves": [
      {
        "id": 75,
        "name": "飛葉快刀",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 43,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "critStage": 1
      },
      {
        "id": 19001,
        "name": "迷你傷藥Ｇ",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          }
        ]
      },
      {
        "id": 10007,
        "name": "邁向勝利的韌性",
        "desc": "提高我方的防禦和特防２階段。讓我方變成附帶回復狀態。",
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
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spd",
            "n": 2
          }
        ]
      },
      {
        "id": 6038,
        "name": "終極瘋狂植物",
        "desc": "【開放條件】場地變成青草場地時【封印條件】青草場地被解除時降低對手的特防２階段。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "grass",
        "cat": "spec",
        "power": 180,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          }
        ],
        "requires": {
          "k": "terrain",
          "type": "grass"
        },
        "requiresLabel": "場地變成青草場地時"
      }
    ],
    "sync": {
      "id": 103600,
      "name": "靜靜茂盛的深綠之草之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7025,
      "name": "極巨草原",
      "desc": "將場地變成青草場地。",
      "group": "max",
      "type": "grass",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "terrain",
          "type": "grass",
          "ex": false
        }
      ]
    },
    "otherMax": [
      {
        "id": 7026,
        "name": "極巨草原",
        "desc": "將場地變成青草場地。",
        "group": "max",
        "type": "grass",
        "cat": "spec",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "terrain",
            "type": "grass",
            "ex": false
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 99014201,
        "name": "關都冒險的收穫",
        "desc": "招式必定會命中。除了特定情況之外，只要寶可夢招式、拍組招式或拍組極巨化招式的攻擊命中就必定會擊中要害。",
        "sureHit": true,
        "alwaysCritScope": "all"
      },
      {
        "id": 18093304,
        "name": "上場時攻擊特攻提升４",
        "desc": "上場時，會提高自己的攻擊和特攻４階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 4,
                "chance": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 4,
                "chance": 1
              }
            ]
          }
        ]
      },
      {
        "id": 18111809,
        "name": "對手中招後攻擊特攻下降９",
        "desc": "當以對手為對象的招式成功時，會降低對手的攻擊或特攻１階段，或是兩種皆會降低１階段。",
        "notes": "「攻擊或特攻，或是兩種皆會降低」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時兩種都降低。「以對手為對象的招式」也包括變化招式，但這組沒有以對手為對象的變化招式，不需要另外加變化招式的觸發。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "randomOne",
                "of": [
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "atk",
                      "n": -1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "spa",
                      "n": -1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "atk",
                      "n": -1
                    },
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "spa",
                      "n": -1
                    }
                  ]
                ],
                "best": 2
              }
            ]
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "randomOne",
                "of": [
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "atk",
                      "n": -1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "spa",
                      "n": -1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "atk",
                      "n": -1
                    },
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "spa",
                      "n": -1
                    }
                  ]
                ],
                "best": 2
              }
            ]
          },
          {
            "on": "afterMax",
            "do": [
              {
                "op": "randomOne",
                "of": [
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "atk",
                      "n": -1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "spa",
                      "n": -1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "atk",
                      "n": -1
                    },
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "spa",
                      "n": -1
                    }
                  ]
                ],
                "best": 2
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000080100,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1000080101,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1000080102,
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
        "cell": 1000080103,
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
        "cell": 1000080104,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000080105,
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
        "cell": 1000080106,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000080107,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 75,
        "value": 3,
        "name": "飛葉快刀：威力+3"
      },
      {
        "cell": 1000080108,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 75,
        "value": 3,
        "name": "飛葉快刀：威力+3"
      },
      {
        "cell": 1000080109,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 75,
        "value": 3,
        "name": "飛葉快刀：威力+3"
      },
      {
        "cell": 1000080110,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "moveId": 75,
        "kind": "passive",
        "name": "飛葉快刀：對手中招後賦予中毒４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 75,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "poison",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入中毒狀態。"
      },
      {
        "cell": 1000080111,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 75,
        "kind": "passive",
        "name": "飛葉快刀：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 75,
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
        "cell": 1000080112,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "moveId": 75,
        "kind": "passive",
        "name": "飛葉快刀：效果絕佳時威力提升９",
        "effect": {
          "power": [{ "scope": "move", "value": 0.9, "cond": "superEffective", "moveId": 75 }]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1000080113,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手異常時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "targetAilment"
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入異常狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1000080114,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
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
        "cell": 1000080115,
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
        "cell": 1000080116,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1000080117,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000080118,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6038,
        "value": 3,
        "name": "終極瘋狂植物：威力+3"
      },
      {
        "cell": 1000080119,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6038,
        "value": 3,
        "name": "終極瘋狂植物：威力+3"
      },
      {
        "cell": 1000080120,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6038,
        "value": 3,
        "name": "終極瘋狂植物：威力+3"
      },
      {
        "cell": 1000080121,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時特攻提升４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會提高自己的特攻１階段。"
      },
      {
        "cell": 1000080122,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 6038,
        "kind": "passive",
        "name": "終極瘋狂植物：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6038,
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
        "cell": 1000080123,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次危機時賦予特殊增強２",
        "effect": {
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1000080124,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手特防降幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spd",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1000080125,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組極巨化招式後計數加速２",
        "effect": {
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1000080126,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000080127,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000080128,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1000080129,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "麻痺無效",
        "effect": {
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1000080130,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6038,
        "value": 3,
        "name": "終極瘋狂植物：威力+3"
      },
      {
        "cell": 1000080131,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6038,
        "value": 3,
        "name": "終極瘋狂植物：威力+3"
      },
      {
        "cell": 1000080132,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "青草場地時妨害狀態無效",
        "effect": {
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": { "k": "terrain", "type": "grass" }
        },
        "encoded": true,
        "desc": "當場地為青草場地時，不會陷入畏縮、混亂或束縛狀態。"
      },
      {
        "cell": 1000080133,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 10007,
        "kind": "passive",
        "name": "邁向勝利的韌性：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10007,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10007,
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
        "cell": 1000080134,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "青草場地時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1000080135,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "moveId": 10007,
        "kind": "passive",
        "name": "邁向勝利的韌性：我方中招後賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10007,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "allyTarget"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1000080136,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "青草場地時拍組招式威力提升５",
        "effect": {
          "power": [{ "scope": "sync", "value": 0.5, "cond": { "k": "terrain", "type": "grass" } }]
        },
        "encoded": true,
        "desc": "當場地為青草場地時，會提高拍組招式的威力。"
      },
      {
        "cell": 1000080137,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1000080138,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "中毒無效",
        "effect": {
          "immune": [
            "poison"
          ]
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1000080139,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 75,
        "value": 3,
        "name": "飛葉快刀：威力+3"
      },
      {
        "cell": 1000080140,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 75,
        "value": 3,
        "name": "飛葉快刀：威力+3"
      },
      {
        "cell": 1000080141,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20,
        "name": "特攻+20"
      },
      {
        "cell": 1000080142,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 19001,
        "kind": "passive",
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1000080143,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "晴天時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1000080144,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "moveId": 19001,
        "kind": "passive",
        "name": "迷你傷藥Ｇ：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19001,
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
        "cell": 1000080145,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組極巨化招式效果絕佳時威力提升３",
        "effect": {
          "power": [{ "scope": "max", "value": 0.3, "cond": "superEffective" }]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組極巨化招式的威力。"
      },
      {
        "cell": 1000080146,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 103600,
        "value": 25,
        "name": "靜靜茂盛的深綠之草之光線：威力+25"
      },
      {
        "cell": 1000080147,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 103600,
        "value": 25,
        "name": "靜靜茂盛的深綠之草之光線：威力+25"
      }
    ],
    "luckyExclusive": [
      {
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
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。",
        "key": "arcLucky12012502"
      },
      {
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
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。",
        "key": "arcLucky16030702"
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "mix"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
