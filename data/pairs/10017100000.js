/* 美極套裝葉子＆妙蛙花 — 來源：brybry 遊戲資料表（trainerId 10017100000，2026-12-14 取得，首次推出 2020-08-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10017100000",
    "releaseDate": "2020-08-28",
    "name": "美極套裝葉子＆妙蛙花",
    "short": "美極套裝葉子",
    "mon": "妙蛙花",
    "type": "grass",
    "weak": "psychic",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "草",
      "關都",
      "美極套裝",
      "真新鎮"
    ],
    "themeSkills": [
      {"tag": "草", "hp": 24, "atk": 24, "type": "grass"},
      {"tag": "關都", "hp": 7, "atk": 4},
      {"tag": "美極套裝", "hp": 8, "atk": 5},
      {"tag": "真新鎮", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        111,
        195,
        273,
        592,
        660,
        728,
        932
      ],
      "atk": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "def": [
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "spa": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spd": [
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "spe": [
        14,
        36,
        57,
        134,
        150,
        166,
        214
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
        "id": 10171,
        "name": "我來保護大家！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。當妙蛙花已經變成超級妙蛙花時會減少２次。（多隊模式時，會讓我方全體玩家發動拍組招式所需的行動數減少。）讓我方全體拍組變成附帶回復狀態。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "syncCd",
            "n": -1,
            "if": "mega"
          }
        ],
        "notes": "「當妙蛙花已經變成超級妙蛙花時會減少２次」編碼為減１次，已超級進化時再額外減１次；「讓我方全體拍組變成附帶回復狀態」只影響我方 HP，未模擬；多隊模式的減拍不在引擎範圍。"
      },
      {
        "id": 338,
        "name": "瘋狂植物",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 178,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      }
    ],
    "sync": {
      "id": 61700,
      "name": "治癒與戰鬥之瘋狂植物",
      "desc": "變成超級妙蛙花直到對戰結束。當對手陷入中毒或劇毒狀態時，威力會提高。",
      "group": "sync",
      "type": "grass",
      "cat": "spec",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "powerIf": [
        {
          "cond": {
            "k": "targetStatusKind",
            "kind": "poison"
          },
          "mult": 2,
          "label": "對手中毒"
        }
      ],
      "notes": "「當對手陷入中毒或劇毒狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 17042204,
        "name": "對手中招後賦予劇毒４",
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入劇毒狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "notMega"
            },
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "toxic",
                "chance": 0.5
              }
            ]
          },
          {
            "on": "afterSync",
            "if": {
              "k": "notMega"
            },
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "toxic",
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "50％機率讓對手陷入劇毒，依「有機率的追加效果」設定（預設當作沒發生）。超級進化後這個被動被「對手中毒傷害增加２」取代（MonsterVariation 的 passive1Id），所以只在還沒超級進化時觸發。"
      },
      {
        "id": 18047809,
        "name": "對手中招後防禦特防↓９",
        "desc": "當以對手為對象的招式成功時，會降低對手的防禦或特防１階段，或是兩種皆會降低１階段。",
        "notes": "「防禦或特防，或是兩種皆會降低」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時兩種都降低。「以對手為對象的招式」也包括變化招式，但這組沒有以對手為對象的變化招式，不需要另外加變化招式的觸發。",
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
                      "stat": "def",
                      "n": -1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "spd",
                      "n": -1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "def",
                      "n": -1
                    },
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "spd",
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
                      "stat": "def",
                      "n": -1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "spd",
                      "n": -1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "def",
                      "n": -1
                    },
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "spd",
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
                      "stat": "def",
                      "n": -1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "spd",
                      "n": -1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "def",
                      "n": -1
                    },
                    {
                      "op": "stat",
                      "who": "hitTargets",
                      "stat": "spd",
                      "n": -1
                    }
                  ]
                ],
                "best": 2
              }
            ]
          }
        ]
      },
      {
        "id": 15010302,
        "name": "首次拍組招式後計數加速２",
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32012101,
      "name": "起始的綠色旅途",
      "desc": "當攻擊對象陷入中毒或劇毒狀態時，會提高我方全體拍組的招式的威力。招式必定會命中。首次使出招式攻擊成功時，會降低對手的草屬性抵抗１階段。",
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "targetStatusKind",
            "kind": "poison"
          }
        }
      ],
      "sureHit": true,
      "triggers": [
        {
          "on": "afterAttackHit",
          "first": true,
          "do": [
            {
              "op": "rebuff",
              "who": "hitTargets",
              "type": "grass",
              "n": -1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：13081402 對手中毒時威力提升Ｇ2（我方全體拍組的招式 +20％，等級 2 × 10％）、13030101 必中化、17074201 首次攻擊時草屬性抵抗↓。"
    },
    "grid": [
      {
        "cell": 1001710000,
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
        "cell": 1001710001,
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
        "cell": 1001710002,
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
        "cell": 1001710003,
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
        "cell": 1001710004,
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
        "cell": 1001710005,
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
        "cell": 1001710006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1001710007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1001710008,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1001710009,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1001710010,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 338,
        "value": 10,
        "name": "瘋狂植物：命中率+10"
      },
      {
        "cell": 1001710011,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 338,
        "value": 3,
        "name": "瘋狂植物：威力+3"
      },
      {
        "cell": 1001710012,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 338,
        "value": 3,
        "name": "瘋狂植物：威力+3"
      },
      {
        "cell": 1001710013,
        "energy": 6,
        "orbs": 72,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 338,
        "kind": "passive",
        "name": "瘋狂植物：招式後招式計量槽增加４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 338,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50％機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001710014,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：ＨＰ回復招式回復量增加２",
        "effect": {
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1001710015,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手中毒傷害增加２",
        "effect": {
          "notes": "增加對手受到的中毒及劇毒傷害：引擎不模擬持續傷害，未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的中毒及劇毒傷害。"
      },
      {
        "cell": 1001710016,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手中毒時威力↑５",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "等級 5 → 招式威力 +50％（通用規則：等級 × 10％）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1001710017,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 75,
        "value": 3,
        "name": "飛葉快刀：威力+3"
      },
      {
        "cell": 1001710018,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1001710019,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 75,
        "value": 3,
        "name": "飛葉快刀：威力+3"
      },
      {
        "cell": 1001710020,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10,
        "name": "防禦+10"
      },
      {
        "cell": 1001710021,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 75,
        "value": 3,
        "name": "飛葉快刀：威力+3"
      },
      {
        "cell": 1001710022,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "moveId": 10171,
        "kind": "passive",
        "name": "我來保護大家！：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10171,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10171,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率該招式的使用次數回復１，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001710023,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10,
        "name": "特防+10"
      },
      {
        "cell": 1001710024,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時特攻下降Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的特攻１階段。"
      },
      {
        "cell": 1001710025,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手防禦降幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "def",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依同類格子的既有編碼：對手每降低 1 階防禦，拍組招式威力 +16.7％，最多 +100％。"
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1001710026,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1001710027,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 75,
        "value": 3,
        "name": "飛葉快刀：威力+3"
      },
      {
        "cell": 1001710028,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 75,
        "value": 3,
        "name": "飛葉快刀：威力+3"
      },
      {
        "cell": 1001710029,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 75,
        "value": 3,
        "name": "飛葉快刀：威力+3"
      },
      {
        "cell": 1001710030,
        "energy": 6,
        "orbs": 72,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 75,
        "kind": "passive",
        "name": "飛葉快刀：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 75,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001710031,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "moveId": 75,
        "kind": "passive",
        "name": "飛葉快刀：擊中要害時威力提升２",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "crit",
              "moveId": 75
            }
          ],
          "notes": "等級 2 → +20％（通用規則：等級 × 10％）。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1001710032,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時閃避率下降２",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "eva",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有３０％的機率會降低對手的閃避率１階段。"
      },
      {
        "cell": 1001710033,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20,
        "name": "特攻+20"
      },
      {
        "cell": 1001710034,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "威力隨ＨＰ提升４",
        "effect": {
          "id": 13011004,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "byOwnHp": true
            }
          ],
          "notes": "「自己所剩ＨＰ的比例越高，招式的威力就提高得越多」：HP 全滿時 +20%（等級 ４ × 5%），HP 超過 50% 加一半，34%～50% 加四分之一，不到 34% 不加。依據：Bulbapedia（HP Advantage）、brybry-pokemas-enhancer 和 PoMaTools 一致，遊戲資料沒有數字。只加寶可夢招式（含同步招式）。"
        },
        "encoded": true,
        "desc": "自己所剩ＨＰ的比例越高，招式的威力就提高得越多。"
      },
      {
        "cell": 1001710035,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1001710036,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1001710037,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1001710038,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1001710039,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率該招式的使用次數回復１，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001710040,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 338,
        "value": 3,
        "name": "瘋狂植物：威力+3"
      },
      {
        "cell": 1001710041,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 338,
        "value": 3,
        "name": "瘋狂植物：威力+3"
      },
      {
        "cell": 1001710042,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 338,
        "value": 3,
        "name": "瘋狂植物：威力+3"
      },
      {
        "cell": 1001710043,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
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
        "cell": 1001710044,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "晴天時ＨＰ回復１",
        "effect": {
          "notes": "晴天時寶可夢每次行動後回復自己的 HP：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1001710045,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "moveId": 338,
        "kind": "passive",
        "name": "瘋狂植物：攻擊時命中率下降４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 338,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50％機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的命中率１階段。"
      },
      {
        "cell": 1001710046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 61700,
        "value": 25,
        "name": "治癒與戰鬥之瘋狂植物：威力+25"
      },
      {
        "cell": 1001710047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 61700,
        "value": 25,
        "name": "治癒與戰鬥之瘋狂植物：威力+25"
      },
      {
        "cell": 1001710048,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手中毒時威力↑１",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "等級 1 → 招式威力 +10％（通用規則：等級 × 10％）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1001710049,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "攻擊中毒中的對手時下次不消耗計量槽４",
        "effect": {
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
          "notes": "50％機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1001710050,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "攻擊中毒中的對手時攻擊特攻下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "poison"
              },
              "do": [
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
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1001710051,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時命中率提升１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的命中率１階段。"
      },
      {
        "cell": 1001710052,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "對手中招後賦予劇毒２",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "toxic",
                  "chance": 0.3
                }
              ]
            },
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "toxic",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率讓對手陷入劇毒，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有３０％的機率會讓對手陷入劇毒狀態。"
      },
      {
        "cell": 1001710053,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "依對手能力降幅拍組招式威力提升",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.06666666666666667,
              "cap": 1.2,
              "target": "enemy",
              "value": 0
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依「依能力降幅」的既有編碼：對手每降低 1 階能力（各項加總），拍組招式威力 +6.7％，最多 +120％。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1800102723,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 4,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 61700,
        "value": 30,
        "name": "治癒與戰鬥之瘋狂植物：威力+30"
      },
      {
        "cell": 1800102724,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 3,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 61700,
        "value": 30,
        "name": "治癒與戰鬥之瘋狂植物：威力+30"
      },
      {
        "cell": 1800102725,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 61700,
        "value": 30,
        "name": "治癒與戰鬥之瘋狂植物：威力+30"
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "key": "arcLucky13010603"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky16010305"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 5,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17085605"
      }
    ],
    "megaScale": {
      "atk": 100,
      "def": 100,
      "spa": 120,
      "spd": 120,
      "spe": 100
    },
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "role／exRole／rarity 以 PoMaTools 為準（體系 tech、EX 體系 support、★5）；PoMaTools 標示有 EX 立繪（EX 與首次推出同日），立繪不影響計算。",
      "超級進化：megaScale 取自 MonsterVariation form 1（特攻、特防 ×1.2，其他 ×1）；拍組招式「治癒與戰鬥之瘋狂植物」會讓超級進化，引擎在算拍組招式傷害前就套用超級進化後的能力值，超級進化時「上場時…」類被動會再發揮一次（「首次上場時」不會）。",
      "超級進化時被動１「對手中招後賦予劇毒４」被「對手中毒傷害增加２」取代（MonsterVariation 的 passive1Id 17050302，PoMaTools 的超級進化形態也是如此），所以「賦予劇毒」的觸發加上 notMega 條件；「對手中毒傷害增加２」增加持續傷害，引擎不模擬。",
      "依「有機率的追加效果」處理的有：對手中招後賦予劇毒（50％／30％）、招式後招式計量槽增加／次數回復／計數加速、攻擊時閃避率與命中率下降、攻擊中毒中的對手時下次不消耗計量槽等；預設當作沒發生，所以「對手中毒時…」的威力、拍組招式「治癒與戰鬥之瘋狂植物」的倍率要在對手中毒（設定當作發生）時才會生效。",
      "被動「對手中招後防禦特防↓９」會隨機降低對手的防禦、特防或兩者，依「隨機抽選的效果」設定（預設當作沒發生），當作最有利時兩種都降低。",
      "超覺醒被動「起始的綠色旅途」：對手中毒或劇毒時我方全體招式威力 +20％（Ｇ２，等級 × 10％，只算寶可夢招式）、招式必定會命中（sureHit）、首次使出招式攻擊成功時降低對手草屬性抵抗１階段。",
      "我來保護大家！「自己發動拍組招式所需的行動數會減少１次，已超級進化時減少２次」編碼為減１次，已超級進化時再減１次。",
      "「威力隨ＨＰ提升４」遊戲資料沒有數字，依 Bulbapedia（HP Advantage）的規則編碼：HP 全滿 +20%，依剩餘 HP 分段遞減。",
      "晴天、下雨時的石盤要在對應天氣下才會生效。",
      "「首次陷入危機時」類效果以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。",
      "石盤中只影響我方 HP 的效果（晴天時ＨＰ回復１、傷藥的 HP 回復量增加）未編碼；「異常無效」「下降無效」「解除異常／妨害狀態」用引擎的 immune／statImmune／cureFirst 表示。",
      "石盤「依對手防禦降幅拍組招式↑」「依對手能力降幅拍組招式威力提升」遊戲資料沒有數字，依既有慣例（單項每階 16.7％上限 100％；各項加總每階 1／15 上限 120％）估算。",
      "專屬幸運技能（三選一 13010603、16010305、17085605）：專屬幸運技能依 PotentialItem／PotentialLot 收錄，三選一各自成一筆，key 用 arcLucky＋被動編號。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
