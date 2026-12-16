/* 菊子＆阿柏怪 — 來源：brybry 遊戲資料表（trainerId 10061000001，2026-12-14 取得，首次推出 2023-05-07）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10061000001",
    "releaseDate": "2023-05-07",
    "name": "菊子＆阿柏怪",
    "short": "菊子",
    "mon": "阿柏怪",
    "type": "poison",
    "weak": "psychic",
    "role": "support",
    "rarity": 5,
    "category": "variety",
    "exRole": null,
    "tags": [
      "毒",
      "關都",
      "四天王",
      "老手"
    ],
    "themeSkills": [
      {"tag":"毒","hp":60},
      {"tag":"關都","hp":13},
      {"tag":"四天王","hp":13},
      {"tag":"老手","hp":15}
    ],
    "stats": {
      "hp": [
        95,
        164,
        230,
        494,
        550,
        606,
        774
      ],
      "atk": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        13,
        50,
        86,
        229,
        257,
        285,
        369
      ],
      "spa": [
        9,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "spd": [
        15,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "spe": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ]
    },
    "moves": [
      {
        "id": 40,
        "name": "毒針",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "phys",
        "power": 12,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "poison",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 35,
        "name": "緊束",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 39,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap"
          }
        ]
      },
      {
        "id": 43,
        "name": "瞪眼",
        "desc": "降低對手的防禦１階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1
          }
        ]
      },
      {
        "id": 10619,
        "name": "好好表現啊",
        "desc": "提高我方全體拍組的攻擊、特攻和擊中要害率２階段。",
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
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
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
      "group": "sync",
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "id": 97700,
      "name": "發揮長年經驗之毒之衝擊",
      "desc": "沒有追加效果。",
      "type": "poison",
      "cat": "phys",
      "power": 250
    },
    "max": null,
    "passives": [
      {
        "id": 11013204,
        "name": "攻擊異常中的對手時ＨＰ回復Ｇ４",
        "desc": "當對手陷入異常狀態且使出招式攻擊成功時，有５０％的機率會回復我方全體拍組的ＨＰ。",
        "notes": "回復我方全體拍組的 HP（對手陷入異常狀態且攻擊成功時有 50％ 機率），不影響輸出，未編碼。"
      },
      {
        "id": 18107509,
        "name": "寶可夢出招後防禦特防提升９",
        "desc": "在寶可夢使出招式時，會提高自己的防禦和特防１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "def",
                "n": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spd",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「在寶可夢使出招式時」依 afterMove 編碼（訓練家招式和道具不算）。"
      },
      {
        "id": 22010101,
        "name": "異常機率提升１",
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 2,
        "statusFamily": "abnormal",
        "notes": "異常機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：毒針的中毒 30% → 60%。依「有機率的追加效果」設定。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1006100100,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1006100101,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1006100102,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1006100103,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1006100104,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1006100105,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1006100106,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1006100107,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1006100108,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1006100109,
        "x": 3, "y": 1, "z": -4,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010101,
          "immune": [
            "poison",
            "toxic"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1006100110,
        "x": 2, "y": 2, "z": -4,
        "name": "毒針：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 40,
        "value": 4
      },
      {
        "cell": 1006100111,
        "x": 1, "y": 3, "z": -4,
        "name": "毒針：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 40,
        "value": 4
      },
      {
        "cell": 1006100112,
        "x": 3, "y": 2, "z": -5,
        "name": "毒針：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 40,
        "value": 4
      },
      {
        "cell": 1006100113,
        "x": 2, "y": 3, "z": -5,
        "name": "毒針：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 40,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 40,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1006100114,
        "x": 1, "y": 4, "z": -5,
        "name": "毒針：異常機率提升２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 40,
        "effect": {
          "id": 22010102,
          "moveId": 40,
          "statusChanceMultiplier": 3,
          "statusFamily": "abnormal",
          "notes": "異常機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３，毒針的中毒 30% 變 90%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1006100115,
        "x": 3, "y": 3, "z": -6,
        "name": "對手中毒傷害增加２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050302,
          "notes": "增加中毒持續傷害，不在引擎模擬範圍內，未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的中毒及劇毒傷害。"
      },
      {
        "cell": 1006100116,
        "x": 2, "y": 4, "z": -6,
        "name": "上場時擊中要害率提升Ｇ１",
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
        "cell": 1006100117,
        "x": -2, "y": 0, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1006100118,
        "x": -3, "y": 0, "z": 3,
        "name": "緊束：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 35,
        "value": 4
      },
      {
        "cell": 1006100119,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1006100120,
        "x": -2, "y": -1, "z": 3,
        "name": "緊束：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 35,
        "value": 4
      },
      {
        "cell": 1006100121,
        "x": -3, "y": -1, "z": 4,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1006100122,
        "x": -1, "y": -2, "z": 3,
        "name": "好好表現啊：招式後附帶回復９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10619,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1006100123,
        "x": -2, "y": -2, "z": 4,
        "name": "好好表現啊：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10619,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10619,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10619,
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
        "cell": 1006100124,
        "x": -3, "y": -2, "z": 5,
        "name": "好好表現啊：招式後特攻提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10619,
        "effect": {
          "id": 18048601,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10619,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1006100125,
        "x": -1, "y": -3, "z": 4,
        "name": "好好表現啊：招式後攻擊提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10619,
        "effect": {
          "id": 18045701,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10619,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1006100126,
        "x": 1, "y": -2, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1006100127,
        "x": 2, "y": -3, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1006100128,
        "x": 1, "y": -3, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1006100129,
        "x": 3, "y": -4, "z": 1,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010901,
          "immune": [
            "trap"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1006100130,
        "x": 2, "y": -4, "z": 2,
        "name": "緊束：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 35,
        "value": 4
      },
      {
        "cell": 1006100131,
        "x": 1, "y": -4, "z": 3,
        "name": "緊束：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 35,
        "value": 4
      },
      {
        "cell": 1006100132,
        "x": 3, "y": -5, "z": 2,
        "name": "緊束：命中率+10",
        "energy": 5,
        "orbs": 60,
        "kind": "accuracy",
        "moveId": 35,
        "value": 10
      },
      {
        "cell": 1006100133,
        "x": 2, "y": -5, "z": 3,
        "name": "緊束：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 35,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 35,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1006100134,
        "x": 1, "y": -5, "z": 4,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1006100135,
        "x": 3, "y": -6, "z": 3,
        "name": "對手束縛傷害增加２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050202,
          "notes": "增加束縛持續傷害，不在引擎模擬範圍內，未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的束縛傷害。"
      },
      {
        "cell": 1006100136,
        "x": 2, "y": -6, "z": 4,
        "name": "異常無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17011701,
          "immune": [
            "paralysis",
            "poison",
            "toxic",
            "burn",
            "sleep",
            "freeze"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入異常狀態。"
      },
      {
        "cell": 1006100137,
        "x": -2, "y": 2, "z": 0,
        "name": "毒針：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 40,
        "value": 4
      },
      {
        "cell": 1006100138,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1006100139,
        "x": -3, "y": 3, "z": 0,
        "name": "毒針：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 40,
        "value": 4
      },
      {
        "cell": 1006100140,
        "x": -2, "y": 3, "z": -1,
        "name": "瞪眼：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 43,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 43,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1006100141,
        "x": -1, "y": 3, "z": -2,
        "name": "上場時攻擊下降Ｇ１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18040101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的攻擊１階段。"
      },
      {
        "cell": 1006100142,
        "x": -3, "y": 4, "z": -1,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1006100143,
        "x": -2, "y": 4, "z": -2,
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
        "cell": 1006100144,
        "x": -1, "y": 4, "z": -3,
        "name": "瞪眼：寶可夢首次使出變化招式時場地招式計量槽加速",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 43,
        "effect": {
          "id": 19022101,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 43,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ],
          "notes": "這格掛在瞪眼上，依規則限定 moveId；瞪眼是菊子唯一的寶可夢變化招式，所以「寶可夢首次使出變化招式時」就是瞪眼的首次使用。"
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1006100145,
        "x": -3, "y": 5, "z": -2,
        "name": "瞪眼：寶可夢變化招式後ＨＰ回復Ｇ３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 43,
        "effect": {
          "id": 18092903,
          "notes": "回復我方全體拍組的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "在寶可夢使出的變化招式成功時，有４０％的機率會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1006100146,
        "x": 0, "y": 3, "z": -3,
        "name": "發揮長年經驗之毒之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 97700,
        "value": 25
      },
      {
        "cell": 1006100147,
        "x": 0, "y": -3, "z": 3,
        "name": "發揮長年經驗之毒之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 97700,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        ]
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
        ]
      }
    ],
    "notes": [
      "有 EX 立繪（PoMaTools hasEX），但 PoMaTools 的 exRole 為 −1、遊戲資料沒有 EX 體系，所以 exRole 為 null；EX 立繪不影響計算。",
      "遊戲資料沒有超覺醒被動（TrainerSpecialAwaking 無此拍組），也沒有超級進化或極巨化招式。",
      "role、exRole、石盤格數與座標、首次推出日期已與 PoMaTools（sync_meta_list.json、pairs/<id>.json）核對一致；數值本身以 brybry 遊戲資料表為準。",
      "「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」為專屬幸運技能（itemId 540000000419，三選一）。",
      "被動「攻擊異常中的對手時ＨＰ回復Ｇ４」、石盤「好好表現啊：招式後附帶回復９」「瞪眼：寶可夢變化招式後ＨＰ回復Ｇ３」都是回復 HP，不影響輸出，未編碼。",
      "石盤「對手中毒傷害增加２」「對手束縛傷害增加２」：持續傷害不在引擎模擬範圍內，未編碼。",
      "被動「異常機率提升１」沒有指定招式，依「等級＋1」約定編成 ×２，套用到所有寶可夢招式（毒針的中毒 30% → 60%），是推測；石盤「毒針：異常機率提升２」沿用本專案「等級＋1」的約定（×３，毒針的中毒 30% 變 90%），是推測。有機率的追加效果依「有機率的追加效果」設定。",
      "石盤「異常無效」「中毒無效」「束縛無效」「解除妨害狀態」只影響我方受到的狀態，引擎不模擬我方受異常狀態，僅記錄。",
      "被動「寶可夢出招後防禦特防提升９」的「在寶可夢使出招式時」依 afterMove 編碼，訓練家招式和道具不觸發。石盤「瞪眼：寶可夢首次使出變化招式時場地招式計量槽加速」依規則限定瞪眼（菊子唯一的寶可夢變化招式）。",
      "「好好表現啊」只能使用１次，石盤「招式後招式次數回復２」為 30％ 機率回復１次，依「有機率的追加效果」設定。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
