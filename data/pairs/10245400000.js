/* 瑪俐（2021夏季）＆長毛巨魔 — 來源：brybry 遊戲資料表（trainerId 10245400000，2026-12-14 取得，首次推出 2021-07-17）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10245400000",
    "releaseDate": "2021-07-17",
    "name": "瑪俐（2021夏季）＆長毛巨魔",
    "short": "瑪俐（2021夏季）",
    "mon": "長毛巨魔",
    "type": "fairy",
    "weak": "fairy",
    "role": "tech",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "strikeP",
    "tags": [
      "妖精",
      "伽勒爾",
      "勁敵",
      "季節服裝",
      "伽勒爾的冒險"
    ],
    "themeSkills": [
      {"tag": "妖精", "type": "fairy", "hp": 24, "atk": 24},
      {"tag": "伽勒爾", "hp": 7, "atk": 4},
      {"tag": "勁敵", "hp": 7, "atk": 4},
      {"tag": "季節服裝", "hp": 8, "atk": 5},
      {"tag": "伽勒爾的冒險", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        98,
        179,
        257,
        565,
        629,
        693,
        885
      ],
      "atk": [
        22,
        74,
        122,
        320,
        360,
        400,
        520
      ],
      "def": [
        15,
        38,
        59,
        147,
        163,
        179,
        227
      ],
      "spa": [
        14,
        53,
        89,
        232,
        264,
        296,
        392
      ],
      "spd": [
        16,
        40,
        61,
        149,
        169,
        189,
        249
      ],
      "spe": [
        17,
        54,
        90,
        233,
        261,
        289,
        373
      ]
    },
    "moves": [
      {
        "id": 789,
        "name": "靈魂衝擊",
        "desc": "降低對手的特攻１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "phys",
        "power": 140,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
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
        "id": 242,
        "name": "咬碎",
        "desc": "有２０％的機率會降低對手的防禦１階段。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 0.2
          }
        ]
      },
      {
        "id": 339,
        "name": "健美",
        "desc": "提高自己的攻擊和防禦１階段。",
        "group": "move",
        "type": "fighting",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 1
          }
        ]
      },
      {
        "id": 12454,
        "name": "怎麼能輸吶！",
        "desc": "讓自己變成附帶回復狀態。讓自己變成挺住狀態。當自己的防禦處於提高狀態時，會讓特防也同等提高。當自己的攻擊處於提高狀態時，會讓速度也同等提高。",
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
            "stat": "spd",
            "scale": "def",
            "cap": 6,
            "if": {
              "k": "selfStatUp",
              "stat": "def"
            }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "scale": "atk",
            "cap": 6,
            "if": {
              "k": "selfStatUp",
              "stat": "atk"
            }
          }
        ],
        "notes": "「當自己的防禦處於提高狀態時，會讓特防也同等提高」「當自己的攻擊處於提高狀態時，會讓速度也同等提高」：解讀為特防／速度額外提高與目前防禦／攻擊提升階級相同的階數（用 scale，上限 6），沿用「勝利的V！」（10004100000）、「揭開序幕吧！」（10158100000）的編碼。「讓自己變成附帶回復狀態」「讓自己變成挺住狀態」只影響我方 HP，未模擬。"
      }
    ],
    "sync": {
      "id": 84700,
      "name": "又酷又帶勁兒之妖精衝擊",
      "desc": "自己的能力提高得越多，威力就越大。",
      "group": "sync",
      "type": "fairy",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "self",
      "notes": "「自己的能力提高得越多，威力就越大」：遊戲資料沒有倍率數字，依 ScipocketEX，自己能力升幅（含要害率）合計每階 +1/15，18 階達到 ×2.2。"
    },
    "max": null,
    "passives": [
      {
        "id": 18094209,
        "name": "寶可夢使出變化招式時擊中要害率提升９",
        "desc": "在寶可夢使出變化招式時，會提高自己的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 1
              }
            ]
          }
        ],
        "notes": "在寶可夢使出變化招式時，擊中要害率 +1 階段（階級 9 = 必定發動）。"
      },
      {
        "id": 17044204,
        "name": "寶可夢使出變化招式時下次效果絕佳威力提升４",
        "desc": "在寶可夢使出變化招式時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "seNext",
                "who": "self",
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "等級 4 → ５０％機率（說明寫明 50%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 18094301,
        "name": "寶可夢變化招式能力提升效果２倍",
        "desc": "在寶可夢使出變化招式提高我方的能力時，會讓該能力提高的階段變成２倍。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 339,
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "def",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「寶可夢使出變化招式提高我方的能力時，提高的階段變成２倍」：引擎沒有倍增階段的效果，這組拍組唯一提高我方能力的寶可夢變化招式是健美（攻擊和防禦各 +1），所以在健美之後再各 +1（合計 +2）表示。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1024540000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024540001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024540002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024540003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024540004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024540005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024540006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024540007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024540008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024540009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024540010,
        "x": 2, "y": 2, "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "靈魂衝擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 789,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 789,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024540011,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "靈魂衝擊：威力+3",
        "kind": "power",
        "moveId": 789,
        "value": 3
      },
      {
        "cell": 1024540012,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "靈魂衝擊：威力+3",
        "kind": "power",
        "moveId": 789,
        "value": 3
      },
      {
        "cell": 1024540013,
        "x": 2, "y": 3, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "靈魂衝擊：寶可夢招式下降Ｇ４",
        "kind": "passive",
        "moveId": 789,
        "effect": {
          "id": 18091704,
          "spreadMoveDrop": { "chance": 0.5 }
        },
        "encoded": true,
        "desc": "在寶可夢使出招式降低對手的能力時，有５０％的機率會讓降低能力的對象變成對手全體拍組。"
      },
      {
        "cell": 1024540014,
        "x": 1, "y": 4, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "靈魂衝擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 789,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 789,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024540015,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1024540016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特攻降幅威力↑",
        "kind": "passive",
        "effect": {
          "id": 13011901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13011901）：對手特攻每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1024540017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024540018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024540019,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024540020,
        "x": -3, "y": 0, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "靈魂衝擊：威力+3",
        "kind": "power",
        "moveId": 789,
        "value": 3
      },
      {
        "cell": 1024540021,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024540022,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "怎麼能輸吶！：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 12454,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12454,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率計量槽 +1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024540023,
        "x": -3, "y": -1, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "上場時下次必中要害",
        "kind": "passive",
        "effect": {
          "id": 17041201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "critNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會讓自己變成下次必中要害狀態。"
      },
      {
        "cell": 1024540024,
        "x": -1, "y": -2, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "效果絕佳時威力提升２",
        "kind": "passive",
        "effect": {
          "id": 13010402,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1024540025,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次上場時場地招式計量槽加速",
        "kind": "passive",
        "effect": {
          "id": 12010801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1024540026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024540027,
        "x": 3, "y": -2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "咬碎：威力+4",
        "kind": "power",
        "moveId": 242,
        "value": 4
      },
      {
        "cell": 1024540028,
        "x": 2, "y": -2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "健美：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 339,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 339,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024540029,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024540030,
        "x": 3, "y": -3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "靈魂衝擊：威力+3",
        "kind": "power",
        "moveId": 789,
        "value": 3
      },
      {
        "cell": 1024540031,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "健美：招式後招式計量槽增加９",
        "kind": "passive",
        "moveId": 339,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 339,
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
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024540032,
        "x": 1, "y": -3, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次危機時ＨＰ回復４",
        "kind": "passive",
        "effect": {
          "id": 11010104,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 40
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1024540033,
        "x": 3, "y": -4, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1024540034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "全種類下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020901,
          "statImmune": [
            "atk",
            "def",
            "spa",
            "spd",
            "spe",
            "acc",
            "eva",
            "crit"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1024540035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024540036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024540037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024540038,
        "x": -3, "y": 4, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024540039,
        "x": -2, "y": 4, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "咬碎：威力+4",
        "kind": "power",
        "moveId": 242,
        "value": 4
      },
      {
        "cell": 1024540040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "咬碎：威力+4",
        "kind": "power",
        "moveId": 242,
        "value": 4
      },
      {
        "cell": 1024540041,
        "x": -1, "y": 4, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "咬碎：下降機率提升１",
        "kind": "passive",
        "moveId": 242,
        "effect": {
          "id": 22010301,
          "statDropChanceMultiplier": 2,
          "notes": "下降機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。只提高咬碎本身的追加效果：咬碎的防禦−1 20% → 40%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1024540042,
        "x": -2, "y": 5, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "咬碎：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 242,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 242,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024540043,
        "x": -3, "y": 6, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "對手妨害狀態時威力↑３",
        "kind": "passive",
        "effect": {
          "id": 13012203,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "targetInterference"
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛時招式威力 +30%（階級 3 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1024540044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特攻降幅拍組招式威力↑",
        "kind": "passive",
        "effect": {
          "id": 16012801,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16012801），對手特攻 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024540045,
        "x": -2, "y": 6, "z": -4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "咬碎：攻擊時賦予畏縮１",
        "kind": "passive",
        "moveId": 242,
        "effect": {
          "id": 17041301,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 242,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "說明寫明 20％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有２０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1024540046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "又酷又帶勁兒之妖精衝擊：威力+25",
        "kind": "power",
        "moveId": 84700,
        "value": 25
      },
      {
        "cell": 1024540047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "又酷又帶勁兒之妖精衝擊：威力+25",
        "kind": "power",
        "moveId": 84700,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000313，PotentialLot 707006，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
      },
      {
        "key": "ex16010305",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000313，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "key": "ex17085605",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000313，三選一之一）。"
      },
      {
        "key": "ex15014501",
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
        "notes": "瑪俐（２０２１夏季）專用潛能餅乾（itemId 540000000652，PotentialLot 804001，只有這一個選項；lsd 沒有它的名稱）。"
      }
    ],
    "notes": [
      "Trainer 表 role 3、exRole：Trainer 表沒有 exRole／EX 欄位，採 PoMaTools meta.exRole 0（這組拍組的 EX 體系在 v2.70 才開放，_exRoleDate 1777615200000）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role tech、exRole strikeP。",
      "分類 seasonal（PoMaTools meta.exclusivity 3）：Trainer 表 exclusivity 是 3、scoutMethod 是 1。首次推出日期 2021-07-17 取自 PoMaTools sync_meta_list 的 meta._startDate（1626501600000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有極巨化、超級進化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有資料、MonsterVariation 沒有型態，PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false），所以 max、saPassive 為 null。",
      "「怎麼能輸吶！」是訓練家招式，不耗計量槽（gauge 0），使用次數 1 次；「防禦提高時特防同等提高」「攻擊提高時速度同等提高」用 scale 加 selfStatUp 編入 onUse（沿用 10004100000 的解讀），附帶回復、挺住只影響我方 HP，未模擬；石盤上掛在它身上的「招式後招式計量槽增加３」依規則用 afterTrainer 加 moveId。",
      "「招式後招式計量槽增加３」（40％）、咬碎防禦下降 20%、「攻擊時賦予畏縮１」（20％）、「寶可夢使出變化招式時下次效果絕佳威力提升４」（50％）都是機率效果，依「有機率的追加效果」設定（預設當作沒發生）。",
      "「依對手特攻降幅威力↑」依官方效果資料 13011901，招式每階 +5%、最多 +30%；「效果絕佳時威力提升２」＝ +20%、「對手妨害狀態時威力↑３」＝ +30%，是階級 × 10%（遊戲資料沒有直接寫數字）；又酷又帶勁兒之妖精衝擊的「能力提高越多威力越大」計算所有能力的升幅（見招式 notes）。「依對手特攻降幅拍組招式威力↑」依官方效果資料 16012801 逐階計算。",
      "「下降機率提升１」以 statDropChanceMultiplier 編碼（咬碎降防禦 20% → 40%，是推測）；「全種類下降無效」以 statImmune 編碼。「寶可夢變化招式能力提升效果２倍」以健美後再各 +1 表示（見被動的 notes）。",
      "專屬幸運技能：「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」為塔專用潛能餅乾１（itemId 540000000313，PotentialLot 707006，三選一；PoMaTools 顯示的塔餅乾名稱是 540000000139，這裡以遊戲資料的 PotentialItem 為準）；「首次上場時＆首次拍組招式後計數加速１」為瑪俐專用潛能餅乾（itemId 540000000652，PotentialLot 804001，PoMaTools 的 luckCookies 也列出）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
