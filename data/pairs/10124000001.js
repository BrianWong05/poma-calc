/* 瑪奧＆燈罩夜菇 — 來源：brybry 遊戲資料表（trainerId 10124000001，2026-12-14 取得，首次推出 2023-07-23）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10124000001",
    "releaseDate": "2023-07-23",
    "name": "瑪奧＆燈罩夜菇",
    "short": "瑪奧",
    "mon": "燈罩夜菇",
    "type": "grass",
    "weak": "poison",
    "role": "support",
    "exRole": null,
    "rarity": 5,
    "category": "variety",
    "tags": [
      "草",
      "阿羅拉",
      "給予考驗之人",
      "烹飪"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 60
      },
      {
        "tag": "阿羅拉",
        "hp": 13
      },
      {
        "tag": "給予考驗之人",
        "hp": 13
      },
      {
        "tag": "烹飪",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        94,
        166,
        235,
        510,
        570,
        630,
        810
      ],
      "atk": [
        8,
        19,
        28,
        72,
        80,
        88,
        112
      ],
      "def": [
        12,
        49,
        85,
        217,
        245,
        273,
        357
      ],
      "spa": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spd": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "spe": [
        10,
        44,
        74,
        195,
        223,
        251,
        335
      ]
    },
    "moves": [
      {
        "id": 202,
        "name": "終極吸取",
        "desc": "給予對手的傷害越多，自己的ＨＰ就回復得越多。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 91,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "吸收效果（依造成的傷害回復自己的 HP）不影響輸出，未編碼。"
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
        "id": 78,
        "name": "麻痺粉",
        "desc": "讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "grass",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis"
          }
        ]
      },
      {
        "id": 11249,
        "name": "請用本日特餐！",
        "desc": "提高我方全體拍組的特攻４階段。提高我方全體拍組的命中率１階段。提高我方全體拍組的擊中要害率２階段。",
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
            "who": "allies",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 50503,
      "name": "超有個人風格之絢爛繽紛花怒放",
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
    "max": null,
    "passives": [
      {
        "id": 18109009,
        "name": "使用吸收招式攻擊時攻擊↓9",
        "desc": "當使出有吸收效果的招式攻擊成功時，會降低對手的攻擊１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "moveId": 202,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "atk",
                "n": -1
              }
            ]
          }
        ],
        "notes": "只有「終極吸取」是吸收招式，所以限定 moveId 202。"
      },
      {
        "id": 11013509,
        "name": "攻擊麻痺中的對手時ＨＰ回復9",
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會回復自己的ＨＰ。",
        "notes": "對手麻痺且攻擊成功時回復自己的 HP：不影響輸出，未編碼。"
      },
      {
        "id": 17011701,
        "name": "異常無效",
        "desc": "不會陷入異常狀態。",
        "immune": [
          "paralysis",
          "poison",
          "toxic",
          "burn",
          "sleep",
          "freeze"
        ],
        "notes": "對手的招式或被動造成這個效果時會擋下來。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1012400100,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012400101,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012400102,
        "x": 0,
        "y": -1,
        "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012400103,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012400104,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012400105,
        "x": 0,
        "y": 1,
        "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012400106,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012400107,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012400108,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012400109,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012400110,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "終極吸取：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 202,
        "value": 3
      },
      {
        "cell": 1012400111,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "終極吸取：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 202,
        "value": 3
      },
      {
        "cell": 1012400112,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "終極吸取：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 202,
        "value": 3
      },
      {
        "cell": 1012400113,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1012400114,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "終極吸取：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 202,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1012400115,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "首次拍組招式後場地招式計量槽加速",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 19020501,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1012400116,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "終極吸取：招式後招式計量槽增加9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 202,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 202,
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
        "cell": 1012400117,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012400118,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012400119,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012400120,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "下雨時招式計量槽加速2",
        "energy": 9,
        "orbs": 108,
        "kind": "passive",
        "effect": {
          "id": 12010102,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "rain"
            }
          ],
          "notes": "下雨時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1012400121,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "下雨時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17041501,
          "notes": "下雨時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1012400122,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "特防強化Ｇ：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19041,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19041,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19041,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012400123,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "特防強化Ｇ：招式後防禦提升Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19041,
        "effect": {
          "id": 18045801,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19041,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的防禦１階段。"
      },
      {
        "cell": 1012400124,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿的狀態上場時會變成挺住狀態：只影響我方 HP，引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1012400125,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "被攻擊時招式計量槽增加9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12020409,
          "triggers": [
            {
              "on": "hitByMove",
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
        "desc": "受到招式攻擊時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012400126,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012400127,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012400128,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012400129,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012400130,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "終極吸取：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 202,
        "value": 3
      },
      {
        "cell": 1012400131,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "請用本日特餐！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11249,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11249,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11249,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012400132,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "終極吸取：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 202,
        "value": 3
      },
      {
        "cell": 1012400133,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "請用本日特餐！：招式後附帶回復9",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11249,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1012400134,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "使用吸收招式攻擊時特攻↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18109809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 202,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "只有「終極吸取」是吸收招式，所以限定 moveId 202。"
        },
        "encoded": true,
        "desc": "當使出有吸收效果的招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1012400135,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "請用本日特餐！：招式後速度提升Ｇ1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11249,
        "effect": {
          "id": 18044101,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11249,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1012400136,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "上場時擊中要害率提升Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18096101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1012400137,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012400138,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012400139,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1012400140,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "麻痺粉：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 78,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 78,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 2 → 40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012400141,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1012400142,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1012400143,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "麻痺粉：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 78,
        "value": 10
      },
      {
        "cell": 1012400144,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "攻擊麻痺中的對手時ＨＰ回復4",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11013504,
          "notes": "攻擊麻痺中的對手時回復自己的 HP（50%）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，有５０％的機率會回復自己的ＨＰ。"
      },
      {
        "cell": 1012400145,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "拍組招式後ＨＰ中回復Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1012400146,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "超有個人風格之 絢爛繽紛花怒放：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 50503,
        "value": 25
      },
      {
        "cell": 1012400147,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "超有個人風格之 絢爛繽紛花怒放：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 50503,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ1",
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
        ]
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ3",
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
        ]
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 輔助型，EX體系：PoMaTools 的 meta.exRole 為 -1（hasEX 為 true 但沒有 EX 體系），故 exRole 為 null；EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準，首次推出日期 2023-07-23 取自 PoMaTools 的 _startDate（1690092000000，UTC）。",
      "被動「使用吸收招式攻擊時攻擊↓９」（18109009）與石盤 18109809：這組拍組唯一的吸收招式是「終極吸取」，編成該招式命中時降低對手攻擊（特攻）１階段。",
      "「終極吸取」的吸收回復、「攻擊麻痺中的對手時ＨＰ回復」、石盤的 HP 回復、附帶回復、無傷上場時挺住等效果不影響輸出，未編碼，石盤保留原始說明。",
      "被動「異常無效」編成對麻痺、中毒、劇毒、灼傷、睡眠、冰凍無效；畏縮、混亂、束縛不在其內（由石盤「解除妨害狀態」處理）。",
      "石盤「特防強化Ｇ／請用本日特餐！：招式後招式次數回復」機率 30%、「麻痺粉：招式後招式計量槽增加」機率 40%，依「有機率的追加效果」設定決定當作沒發生（預設）或發生。「特防強化Ｇ」在引擎裡是道具類招式（Move.user 為寶可夢、u3=2，不耗計量槽），訓練家招式和道具只會觸發 afterTrainer，所以石盤和專屬幸運技能都用 afterTrainer 加 moveId。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
