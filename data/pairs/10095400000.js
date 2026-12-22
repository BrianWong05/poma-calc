/* 嘉德麗雅（2021秋季）＆勾魂眼 — 來源：brybry 遊戲資料表（trainerId 10095400000，2026-12-14 取得，首次推出 2021-10-16）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10095400000",
    "releaseDate": "2021-10-16",
    "name": "嘉德麗雅（2021秋季）＆勾魂眼",
    "short": "嘉德麗雅（2021秋季）",
    "mon": "勾魂眼",
    "type": "dark",
    "weak": "fairy",
    "role": "support",
    "exRole": "field",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "惡",
      "合眾",
      "季節服裝",
      "漣漪鎮",
      "合眾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "hp": 60
      },
      {
        "tag": "合眾",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "漣漪鎮",
        "hp": 15
      },
      {
        "tag": "合眾的冒險",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        82,
        151,
        217,
        481,
        537,
        593,
        761
      ],
      "atk": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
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
        12,
        35,
        56,
        144,
        160,
        176,
        224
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
        17,
        53,
        86,
        218,
        246,
        274,
        358
      ]
    },
    "megaScale": {
      "atk": 100,
      "def": 120,
      "spa": 100,
      "spd": 120,
      "spe": 100
    },
    "moves": [
      {
        "id": 185,
        "name": "出奇一擊",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 45,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19021,
        "name": "防禦強化Ｇ",
        "desc": "提高我方全體拍組的防禦２階段。",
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
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          }
        ]
      },
      {
        "id": 19041,
        "name": "特防強化Ｇ",
        "desc": "提高我方全體拍組的特防２階段。",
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
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          }
        ]
      },
      {
        "id": 10954,
        "name": "我要惡作劇了呢",
        "desc": "提高我方全體拍組的攻擊２階段。提高我方全體拍組的速度和命中率１階段。當勾魂眼已經變成超級勾魂眼時，還會讓我方全體拍組變成異常狀態妨害賦予無效狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "acc",
            "n": 1
          },
          {
            "op": "note",
            "if": "mega",
            "text": "超級勾魂眼：我方全體拍組變成異常狀態妨害賦予無效狀態（未模擬）"
          }
        ],
        "notes": "「當勾魂眼已經變成超級勾魂眼時，還會讓我方全體拍組變成異常狀態妨害賦予無效狀態」：引擎沒有異常狀態妨害賦予無效狀態，只在紀錄裡記一行。"
      }
    ],
    "sync": {
      "id": 62500,
      "name": "在黑夜發出詭異光芒之惡之衝擊",
      "desc": "變成超級勾魂眼直到對戰結束。",
      "group": "sync",
      "type": "dark",
      "cat": "phys",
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
      "notes": "變成超級勾魂眼：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。"
    },
    "max": null,
    "passives": [
      {
        "id": 12010801,
        "name": "首次上場時場地招式計量槽加速",
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。",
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
      {
        "id": 11010701,
        "name": "拍組招式後ＨＰ中回復Ｇ１",
        "desc": "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 20
              }
            ]
          }
        ]
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
      },
      {
        "id": 19021401,
        "name": "首次上場時減輕場地物理＆特殊傷害",
        "desc": "首次上場時，會讓我方場地變成減輕物理傷害狀態和減輕特殊傷害狀態。",
        "notes": "MonsterVariation form 1 的型態被動（passive1Id），超級進化後才有，所以加上 if: mega，開場不會發動。超級進化時重新觸發的「上場時」不含「首次上場時」，目前超級進化後也不會發動；遊戲裡超級進化後會不會發動還沒有確認。",
        "triggers": [
          {
            "on": "battleStart",
            "if": "mega",
            "do": [
              {
                "op": "reductionField",
                "cat": "phys"
              },
              {
                "op": "reductionField",
                "cat": "spec"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009540000,
        "x": 1,
        "y": 0,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009540001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009540002,
        "x": 0,
        "y": -1,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009540003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009540004,
        "x": -1,
        "y": 1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009540005,
        "x": 0,
        "y": 1,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009540006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009540007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "出奇一擊：威力+3",
        "kind": "power",
        "moveId": 185,
        "value": 3
      },
      {
        "cell": 1009540008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "出奇一擊：威力+3",
        "kind": "power",
        "moveId": 185,
        "value": 3
      },
      {
        "cell": 1009540009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1009540010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009540011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "出奇一擊：威力+3",
        "kind": "power",
        "moveId": 185,
        "value": 3
      },
      {
        "cell": 1009540012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 2,
        "orbs": 24,
        "name": "出奇一擊：威力+3",
        "kind": "power",
        "moveId": 185,
        "value": 3
      },
      {
        "cell": 1009540013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "出奇一擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 185,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 185,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009540014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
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
        "cell": 1009540015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "被攻擊時招式計量槽增加３",
        "kind": "passive",
        "effect": {
          "id": 12020403,
          "triggers": [
            {
              "on": "hitByMove",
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
        "desc": "受到招式攻擊時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009540016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "name": "出奇一擊：對手中招後賦予混亂４",
        "kind": "passive",
        "moveId": 185,
        "effect": {
          "id": 17040704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 185,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率混亂（MoveAndPassiveSkillDigit），依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1009540017,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009540018,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 4,
        "orbs": 48,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1009540019,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009540020,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "name": "特防強化Ｇ：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 19041,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19041,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。「防禦強化Ｇ」「特防強化Ｇ」是道具類招式（Move.user Pokemon、u3=2，group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009540021,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "在黑夜發出詭異光芒之惡之衝擊：威力+25",
        "kind": "power",
        "moveId": 62500,
        "value": 25
      },
      {
        "cell": 1009540022,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "畏縮無效",
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1009540023,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特防強化Ｇ：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 19041,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19041,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19041,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。「防禦強化Ｇ」「特防強化Ｇ」是道具類招式（Move.user Pokemon、u3=2，group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009540024,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 8,
        "orbs": 96,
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
        "cell": 1009540025,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後解除異常狀態Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17031009,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "cure",
                  "who": "allies",
                  "kinds": [
                    "paralysis",
                    "poison",
                    "toxic",
                    "burn",
                    "sleep",
                    "freeze"
                  ]
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會解除我方全體拍組的異常狀態。"
      },
      {
        "cell": 1009540026,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009540027,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009540028,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009540029,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009540030,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "出奇一擊：威力+3",
        "kind": "power",
        "moveId": 185,
        "value": 3
      },
      {
        "cell": 1009540031,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "出奇一擊：威力+3",
        "kind": "power",
        "moveId": 185,
        "value": 3
      },
      {
        "cell": 1009540032,
        "x": 3,
        "y": -5,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "出奇一擊：威力+3",
        "kind": "power",
        "moveId": 185,
        "value": 3
      },
      {
        "cell": 1009540033,
        "x": 2,
        "y": -5,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "我要惡作劇了呢：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10954,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10954,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10954,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009540034,
        "x": 1,
        "y": -5,
        "z": 4,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "特防下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1009540035,
        "x": 3,
        "y": -6,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "我要惡作劇了呢：招式後速度提升Ｇ１",
        "kind": "passive",
        "moveId": 10954,
        "effect": {
          "id": 18044101,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10954,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "限定訓練家招式「我要惡作劇了呢」（afterTrainer）。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1009540036,
        "x": 2,
        "y": -6,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "瀕死時我方ＨＰ中回復１",
        "kind": "passive",
        "effect": {
          "id": 11010501,
          "triggers": [
            {
              "on": "beforeFaint",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "otherAllies",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "陷入瀕死狀態前，會回復自己以外的我方全體拍組的ＨＰ，各自回復對象拍組約最大ＨＰ的２０％。"
      },
      {
        "cell": 1009540037,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009540038,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009540039,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 4,
        "orbs": 48,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1009540040,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 7,
        "orbs": 84,
        "name": "防禦強化Ｇ：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 19021,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。「防禦強化Ｇ」「特防強化Ｇ」是道具類招式（Move.user Pokemon、u3=2，group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009540041,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "首次拍組招式後場地要害防禦",
        "kind": "passive",
        "effect": {
          "id": 19021601,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "guardField",
                  "kind": "crit"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成要害防禦狀態。"
      },
      {
        "cell": 1009540042,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "防禦下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ]
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1009540043,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "防禦強化Ｇ：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 19021,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19021,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。「防禦強化Ｇ」「特防強化Ｇ」是道具類招式（Move.user Pokemon、u3=2，group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009540044,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿時上場會變成挺住狀態：只影響我方 HP，引擎沒有對應條件，未編碼。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1009540045,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "在黑夜發出詭異光芒之惡之衝擊：威力+25",
        "kind": "power",
        "moveId": 62500,
        "value": 25
      },
      {
        "cell": 1009540046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "在黑夜發出詭異光芒之惡之衝擊：威力+25",
        "kind": "power",
        "moveId": 62500,
        "value": 25
      },
      {
        "cell": 1009540047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "在黑夜發出詭異光芒之惡之衝擊：威力+25",
        "kind": "power",
        "moveId": 62500,
        "value": 25
      },
      {
        "cell": 1800102750,
        "x": -4,
        "y": 3,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "在黑夜發出詭異光芒之惡之衝擊：威力+30",
        "kind": "power",
        "moveId": 62500,
        "value": 30
      },
      {
        "cell": 1800102751,
        "x": -4,
        "y": 2,
        "z": 2,
        "energy": 0,
        "orbs": 5,
        "name": "在黑夜發出詭異光芒之惡之衝擊：威力+30",
        "kind": "power",
        "moveId": 62500,
        "value": 30
      },
      {
        "cell": 1800102752,
        "x": -4,
        "y": 1,
        "z": 3,
        "energy": 0,
        "orbs": 5,
        "name": "在黑夜發出詭異光芒之惡之衝擊：威力+30",
        "kind": "power",
        "moveId": 62500,
        "value": 30
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex18102809",
        "id": 18102809,
        "name": "訓練家出招後擊中要害率提升Ｇ９",
        "desc": "在訓練家使出招式時，會提高我方全體拍組的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 1
              }
            ]
          }
        ],
        "notes": "嘉德麗雅（２０２１秋季）專用潛能餅乾１（PotentialItem 540000000077，PotentialLot 60093）。「在訓練家使出招式時」沒有指名招式，訓練家招式和道具類招式都算（官方效果資料 8／u6=2，對應 Move 表 u3=2）。等級 9 的機率依說明文沒有寫機率，當作 100%。"
      },
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（PotentialItem 540000000330，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（PotentialItem 540000000330，PotentialLot 707005 三選一之一）。"
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（PotentialItem 540000000330，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 輔助型（Trainer.role 2）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 場地型取自 PoMaTools（meta.exRole 5，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2021-10-16 取自 PoMaTools 的 _startDate（1634364000000，UTC 06:00），資料版本 brybry 2.75。",
      "超級進化：拍組招式「在黑夜發出詭異光芒之惡之衝擊」讓勾魂眼超級進化，引擎在第一次拍組招式之前套用 megaScale（MonsterVariation form 1：防禦、特防 ×1.2，其餘 ×1）；超級進化後「上場時」類的石盤會再觸發一次，「首次上場時」類不會。型態的招式、屬性和弱點欄都是 -1（不變），只多一個型態被動（首次上場時減輕場地物理＆特殊傷害；開場不會發動，超級進化後會不會發動見該被動的 notes）。",
      "沒有極巨化、超覺醒（TrainerSpecialAwaking 沒有這組拍組）、太晶化資料，所以 max、saPassive 為 null。",
      "「我要惡作劇了呢」是訓練家招式（gauge 0，使用 2 次）；「防禦強化Ｇ」「特防強化Ｇ」是道具類招式（Move.user Pokemon、u3=2，group item）。掛在它們身上的石盤「招式後…」依規則用 afterTrainer 加 moveId。「我要惡作劇了呢」超級進化後附加的異常狀態妨害賦予無效狀態引擎沒有對應狀態，只記在紀錄裡。",
      "沒有模擬的被動／石盤：無傷上場時附帶回復和挺住、擊中要害無效，都只影響我方受傷或沒有對應機制，未編碼。拍組招式後解除異常狀態用引擎的 cure 表示。畏縮無效、防禦／特防下降無效以免疫表示。",
      "「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30%、「招式後招式次數回復３」40%、「對手中招後賦予混亂４」50% 都是有機率的追加效果，依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能：「訓練家出招後擊中要害率提升Ｇ９」為嘉德麗雅（２０２１秋季）專用潛能餅乾１（itemId 540000000077，PotentialLot 60093）；「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」為塔專用潛能餅乾１（itemId 540000000330，PotentialLot 707005 三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
