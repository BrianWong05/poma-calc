/* 訓練家＆勾帕路翁 — 來源：brybry 遊戲資料表（trainerId 18000020531，2026-12-14 取得，首次推出 2021-05-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "18000020531",
    "releaseDate": "2021-05-31",
    "name": "訓練家＆勾帕路翁",
    "short": "訓練家（勾帕路翁）",
    "mon": "勾帕路翁",
    "type": "fighting",
    "weak": "fire",
    "role": "support",
    "exRole": null,
    "rarity": 5,
    "category": "bpMaster",
    "tags": [
      "格鬥",
      "主角",
      "帕希歐"
    ],
    "themeSkills": [
      {
        "tag": "格鬥",
        "hp": 60
      },
      {
        "tag": "主角",
        "hp": 13
      },
      {
        "tag": "帕希歐",
        "hp": 13
      }
    ],
    "stats": {
      "hp": [
        96,
        169,
        238,
        513,
        573,
        633,
        813
      ],
      "atk": [
        13,
        39,
        63,
        162,
        182,
        202,
        262
      ],
      "def": [
        19,
        52,
        82,
        203,
        227,
        251,
        323
      ],
      "spa": [
        7,
        24,
        39,
        105,
        117,
        129,
        165
      ],
      "spd": [
        17,
        47,
        74,
        184,
        208,
        232,
        304
      ],
      "spe": [
        12,
        48,
        81,
        213,
        241,
        269,
        353
      ]
    },
    "moves": [
      {
        "id": 249,
        "name": "碎岩",
        "desc": "有５０％的機率會降低對手的防禦１階段。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 46,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 0.5
          }
        ],
        "notes": "50% 降低防禦，依「有機率的追加效果」設定（預設當作沒發生）；被動「下降機率提升１」（×２）讓它變成 100%（見被動）。"
      },
      {
        "id": 19083,
        "name": "要害攻擊Ｇ＋",
        "desc": "提高我方全體拍組的擊中要害率２階段。",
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
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 533,
        "name": "聖劍",
        "desc": "就算對手的能力處於提高狀態，也不影響此攻擊的威力。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 90,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "「就算對手的能力處於提高狀態，也不影響此攻擊的威力」尚未模擬（引擎沒有無視對手能力提升的機制，沿用 10102900000 的作法）。"
      },
      {
        "id": 17013,
        "name": "鐵紺色正義",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方全體拍組的防禦２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 86200,
      "name": "用鋼鐵正義貫徹之格鬥衝擊",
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
        "id": 28020201,
        "name": "格鬥領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有格鬥標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "格鬥",
            "cap": 0.2
          }
        ],
        "notes": "提高我方全體拍組的招式威力 +10%，我方隊伍每多 1 對格鬥標籤拍組 +5%（最多 +20%，數值來自被動說明）；「減輕我方受到招式攻擊時的傷害」不影響輸出，未編碼。"
      },
      {
        "id": 18093604,
        "name": "寶可夢出招後速度↑Ｇ４",
        "desc": "在寶可夢使出招式時，有５０％的機率會提高我方全體拍組的速度１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 1,
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "階級 4 = 50% 機率（遊戲說明），依「有機率的追加效果」設定表示（預設當作沒發生）；「寶可夢使出招式」編成寶可夢招式（afterMove），不含訓練家／道具招式。"
      },
      {
        "id": 11010104,
        "name": "首次危機時ＨＰ回復４",
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。",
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
      {
        "id": 22010301,
        "name": "下降機率提升１",
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。",
        "statDropChanceMultiplier": 2,
        "notes": "下降機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：碎岩的防禦−1 50% → 100%。依「有機率的追加效果」設定。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800091000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800091001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800091002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800091003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800091004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800091005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800091006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800091007,
        "x": 2, "y": 1, "z": -3,
        "energy": 4,
        "orbs": 48,
        "name": "聖劍：威力+3",
        "kind": "power",
        "moveId": 533,
        "value": 3
      },
      {
        "cell": 1800091008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800091009,
        "x": 3, "y": 1, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "聖劍：威力+3",
        "kind": "power",
        "moveId": 533,
        "value": 3
      },
      {
        "cell": 1800091010,
        "x": 2, "y": 2, "z": -4,
        "energy": 5,
        "orbs": 60,
        "name": "聖劍：招式後招式計量槽增加１",
        "kind": "passive",
        "moveId": 533,
        "effect": {
          "id": 12020101,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 533,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "等級 1 → 20％機率，20%機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800091011,
        "x": 1, "y": 3, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿的狀態上場時變成挺住狀態：引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1800091012,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "聖劍：威力+3",
        "kind": "power",
        "moveId": 533,
        "value": 3
      },
      {
        "cell": 1800091013,
        "x": 2, "y": 3, "z": -5,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "聖劍：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 533,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 533,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40%機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800091014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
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
        "cell": 1800091015,
        "x": 3, "y": 3, "z": -6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "被攻擊時防禦提升１",
        "kind": "passive",
        "effect": {
          "id": 18043201,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有２０％的機率會提高自己的防禦１階段。"
      },
      {
        "cell": 1800091016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後ＨＰ中回復Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 11010701,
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
        "encoded": true,
        "desc": "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      },
      {
        "cell": 1800091017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800091018,
        "x": -3, "y": 0, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800091019,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800091020,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800091021,
        "x": -3, "y": -1, "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800091022,
        "x": -1, "y": -2, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "特防下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ]
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1800091023,
        "x": -2, "y": -2, "z": 4,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "要害攻擊Ｇ＋：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40%機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。道具／訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800091024,
        "x": -3, "y": -2, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19083,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40%機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具／訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800091025,
        "x": -1, "y": -3, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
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
        "cell": 1800091026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800091027,
        "x": 2, "y": -3, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "碎岩：威力+3",
        "kind": "power",
        "moveId": 249,
        "value": 3
      },
      {
        "cell": 1800091028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800091029,
        "x": 3, "y": -4, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "碎岩：威力+3",
        "kind": "power",
        "moveId": 249,
        "value": 3
      },
      {
        "cell": 1800091030,
        "x": 2, "y": -4, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800091031,
        "x": 1, "y": -4, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1800091032,
        "x": 3, "y": -5, "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "碎岩：威力+3",
        "kind": "power",
        "moveId": 249,
        "value": 3
      },
      {
        "cell": 1800091033,
        "x": 2, "y": -5, "z": 3,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "碎岩：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 249,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 249,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40%機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800091034,
        "x": 1, "y": -5, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "拍組招式後解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030601,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "cure",
                  "who": "self",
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
        "desc": "使出拍組招式後，會解除自己的異常狀態。"
      },
      {
        "cell": 1800091035,
        "x": 3, "y": -6, "z": 3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "被攻擊時特防提升１",
        "kind": "passive",
        "effect": {
          "id": 18043301,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有２０％的機率會提高自己的特防１階段。"
      },
      {
        "cell": 1800091036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "碎岩：寶可夢招式下降Ｇ４",
        "kind": "passive",
        "moveId": 249,
        "effect": {
          "id": 18091704,
          "notes": "「在寶可夢使出招式降低對手的能力時，有 50% 的機率讓降低能力的對象變成對手全體拍組」：引擎只模擬招式命中的那個對手，沒有把能力下降擴及全體的效果（沿用其他拍組對同類被動「寶可夢招式下降Ｇ」的作法），未模擬。"
        },
        "encoded": false,
        "desc": "在寶可夢使出招式降低對手的能力時，有５０％的機率會讓降低能力的對象變成對手全體拍組。"
      },
      {
        "cell": 1800091037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800091038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800091039,
        "x": -3, "y": 3, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800091040,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800091041,
        "x": -1, "y": 3, "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1800091042,
        "x": -3, "y": 4, "z": -1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1800091043,
        "x": -2, "y": 4, "z": -2,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "鐵紺色正義：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 17013,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17013,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40%機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。道具／訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800091044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "鐵紺色正義：招式後防禦提升Ｇ１",
        "kind": "passive",
        "moveId": 17013,
        "effect": {
          "id": 18045801,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17013,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "鐵紺色正義是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的防禦１階段。"
      },
      {
        "cell": 1800091045,
        "x": -3, "y": 5, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "鐵紺色正義：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 17013,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17013,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17013,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40%機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具／訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800091046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "用鋼鐵正義貫徹之格鬥衝擊：威力+25",
        "kind": "power",
        "moveId": 86200,
        "value": 25
      },
      {
        "cell": 1800091047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "用鋼鐵正義貫徹之格鬥衝擊：威力+25",
        "kind": "power",
        "moveId": 86200,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 bpMaster（Trainer 表 exclusivity 1、scoutMethod 2；PoMaTools meta.exclusivity 994）。體系 輔助型（Trainer.role 2，引擎 support），沒有 EX 體系（PoMaTools meta.exRole −1）→ exRole null。首次推出日期 2021-05-31 取自 PoMaTools 的 _startDate（1622440800000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "訓練家名稱：這是 trainerId 18000020xxx 的「主角」通用拍組（Trainer.trainerBaseId 10700000，PoMaTools 的 actor 為 ch8000／hero）。brybry 的 trainer_name、trainer_verbose_name 沒有 ch8000 的字串，沿用 PoMaTools（SyncPairsTracker 資料）的 cnName「訓練家」，PoMaTools 顯示為「訓練家&勾帕路翁」；寶可夢名勾帕路翁取自 monster_name。選單把 ＆ 前後分成兩行，所以不同的主角拍組靠寶可夢名區分；short 加上寶可夢名，隊伍裡才分得出來。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null，也沒有 megaScale／teraScale；也沒有專屬幸運技能（PotentialItem 沒有這組拍組的列）。",
      "「要害攻擊Ｇ＋」在 Move 表是 user=Pokemon、u3=2、不耗計量槽、使用次數 2，編成 group \"item\"（引擎當訓練家招式，觸發 afterTrainer）；「鐵紺色正義」是訓練家招式（user=Trainer，使用次數 2），石盤上綁在這兩招的被動都用 afterTrainer。",
      "「聖劍」無視對手能力提升的效果、「碎岩」之外的招式沒有追加效果；被動「寶可夢出招後速度↑Ｇ４」（50%）、石盤「招式後招式計量槽增加」（20%／40%）、「招式後招式次數回復３」（40%）都依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "沒有模擬的效果（只影響我方 HP 或狀態，或引擎沒有對應效果）：無傷上場時挺住／附帶回復、碎岩的「寶可夢招式下降Ｇ４」（降能力擴及對手全體）。拍組招式後解除異常狀態用引擎的 cure 表示。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。這組拍組的 AbilityPanel 沒有延伸石盤。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
