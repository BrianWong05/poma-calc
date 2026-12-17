/* 螺伯＆烏鴉頭頭 — 來源：brybry 遊戲資料表（trainerId 10068010000，2026-12-14 取得，首次推出 2021-07-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10068010000",
    "releaseDate": "2021-07-30",
    "name": "螺伯＆烏鴉頭頭",
    "short": "螺伯（烏鴉頭頭）",
    "mon": "烏鴉頭頭",
    "type": "dark",
    "weak": "electric",
    "role": "support",
    "rarity": 4,
    "category": "pokefair",
    "exRole": null,
    "tags": [
      "惡",
      "太陽眼鏡",
      "鍛鍊精壯的身體",
      "帕希歐"
    ],
    "themeSkills": [
      {"tag": "惡", "hp": 60},
      {"tag": "太陽眼鏡", "hp": 15},
      {"tag": "鍛鍊精壯的身體", "hp": 15},
      {"tag": "帕希歐", "hp": 13}
    ],
    "stats": {
      "hp": [
        95,
        154,
        211,
        431,
        479,
        527,
        671
      ],
      "atk": [
        8,
        37,
        64,
        174,
        198,
        222,
        294
      ],
      "def": [
        18,
        48,
        75,
        185,
        209,
        233,
        305
      ],
      "spa": [
        13,
        43,
        70,
        180,
        204,
        228,
        300
      ],
      "spd": [
        18,
        48,
        75,
        185,
        209,
        233,
        305
      ],
      "spe": [
        15,
        52,
        88,
        231,
        259,
        287,
        371
      ]
    },
    "moves": [
      {
        "id": 400,
        "name": "暗襲要害",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 40,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 19081,
        "name": "要害攻擊Ｇ",
        "desc": "提高我方全體拍組的擊中要害率１階段。",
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
            "n": 1
          }
        ]
      },
      {
        "id": 399,
        "name": "惡之波動",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dark",
        "cat": "spec",
        "power": 95,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
          }
        ],
        "notes": "20% 機率畏縮，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 10680,
        "name": "我們是非常團結的",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方全體拍組的攻擊和特攻２階段。提高我方全體拍組的防禦和特防１階段。",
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
            "op": "gaugeAccelField"
          },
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
            "stat": "def",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 83600,
      "name": "樸實剛毅之暗襲要害",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dark",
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
        "id": 18094602,
        "name": "攻擊時防禦提升Ｇ2",
        "desc": "使出招式攻擊成功時，有３０％的機率會提高我方全體拍組的防禦１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "def",
                "n": 1,
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 18094702,
        "name": "攻擊時特防提升Ｇ2",
        "desc": "使出招式攻擊成功時，有３０％的機率會提高我方全體拍組的特防１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 1,
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 17010601,
        "name": "睡眠無效",
        "desc": "不會陷入睡眠狀態。",
        "immune": [
          "sleep"
        ],
        "notes": "對手的招式或被動造成這個效果時會擋下來。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1006801000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1006801001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1006801002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1006801003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1006801004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1006801005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1006801006,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1006801007,
        "x": 2, "y": 1, "z": -3,
        "name": "惡之波動：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 399,
        "value": 2
      },
      {
        "cell": 1006801008,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1006801009,
        "x": 3, "y": 1, "z": -4,
        "name": "惡之波動：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 399,
        "value": 2
      },
      {
        "cell": 1006801010,
        "x": 2, "y": 2, "z": -4,
        "name": "惡之波動：招式後招式計量槽增加3",
        "energy": 6,
        "orbs": 72,
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 399,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1006801011,
        "x": 1, "y": 3, "z": -4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1006801012,
        "x": 3, "y": 2, "z": -5,
        "name": "惡之波動：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 399,
        "value": 2
      },
      {
        "cell": 1006801013,
        "x": 2, "y": 3, "z": -5,
        "name": "惡之波動：招式後招式計量槽增加3",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 399,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1006801014,
        "x": 1, "y": 4, "z": -5,
        "name": "惡之波動：妨害機率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": 22010201,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２）；這是推測。只作用在「狀態」類追加效果（惡之波動的 20% 畏縮）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1006801015,
        "x": 3, "y": 3, "z": -6,
        "name": "寶可夢出招後攻擊↑Ｇ１",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18043001,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20%機率，依「有機率的追加效果」設定（預設當作沒發生）。道具類招式和訓練家招式在引擎裡只觸發 afterTrainer，不算在內。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有２０％的機率會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1006801016,
        "x": 2, "y": 4, "z": -6,
        "name": "寶可夢出招後特攻↑Ｇ１",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18045201,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20%機率，依「有機率的追加效果」設定（預設當作沒發生）。道具類招式和訓練家招式在引擎裡只觸發 afterTrainer，不算在內。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有２０％的機率會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1006801017,
        "x": -2, "y": 0, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1006801018,
        "x": -3, "y": 0, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1006801019,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1006801020,
        "x": -2, "y": -1, "z": 3,
        "name": "要害攻擊Ｇ：招式後招式計量槽增加4",
        "energy": 6,
        "orbs": 72,
        "kind": "passive",
        "moveId": 19081,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 19081,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1006801021,
        "x": -3, "y": -1, "z": 4,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1006801022,
        "x": -1, "y": -2, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1006801023,
        "x": -2, "y": -2, "z": 4,
        "name": "要害攻擊Ｇ：招式後招式次數回復3",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19081,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19081,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19081,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1006801024,
        "x": -3, "y": -2, "z": 5,
        "name": "解除妨害狀態",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1006801025,
        "x": -1, "y": -3, "z": 4,
        "name": "首次拍組招式後招式次數回復1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16020101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1006801026,
        "x": 1, "y": -2, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1006801027,
        "x": 2, "y": -3, "z": 1,
        "name": "暗襲要害：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 400,
        "value": 3
      },
      {
        "cell": 1006801028,
        "x": 1, "y": -3, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1006801029,
        "x": 3, "y": -4, "z": 1,
        "name": "暗襲要害：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 400,
        "value": 3
      },
      {
        "cell": 1006801030,
        "x": 2, "y": -4, "z": 2,
        "name": "暗襲要害：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 400,
        "value": 3
      },
      {
        "cell": 1006801031,
        "x": 1, "y": -4, "z": 3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1006801032,
        "x": 3, "y": -5, "z": 2,
        "name": "暗襲要害：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 400,
        "value": 3
      },
      {
        "cell": 1006801033,
        "x": 2, "y": -5, "z": 3,
        "name": "暗襲要害：招式後招式計量槽增加3",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 400,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 400,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1006801034,
        "x": 1, "y": -5, "z": 4,
        "name": "拍組招式後解除異常狀態",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1006801035,
        "x": 3, "y": -6, "z": 3,
        "name": "無傷上場時挺住",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿時上場會變成挺住狀態：引擎沒有追蹤挺住狀態，未編碼。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1006801036,
        "x": 2, "y": -6, "z": 4,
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
        "cell": 1006801037,
        "x": -2, "y": 2, "z": 0,
        "name": "惡之波動：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 399,
        "value": 2
      },
      {
        "cell": 1006801038,
        "x": -1, "y": 2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1006801039,
        "x": -3, "y": 3, "z": 0,
        "name": "惡之波動：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 399,
        "value": 2
      },
      {
        "cell": 1006801040,
        "x": -2, "y": 3, "z": -1,
        "name": "我們是非常團結的：招式後招式計量槽增加4",
        "energy": 6,
        "orbs": 72,
        "kind": "passive",
        "moveId": 10680,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 10680,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1006801041,
        "x": -1, "y": 3, "z": -2,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1006801042,
        "x": -3, "y": 4, "z": -1,
        "name": "惡之波動：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 399,
        "value": 2
      },
      {
        "cell": 1006801043,
        "x": -2, "y": 4, "z": -2,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1006801044,
        "x": -1, "y": 4, "z": -3,
        "name": "無傷上場時附帶回復",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17041601,
          "notes": "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1006801045,
        "x": -3, "y": 5, "z": -2,
        "name": "我們是非常團結的：招式後招式次數回復2",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10680,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10680,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10680,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1006801046,
        "x": 0, "y": 3, "z": -3,
        "name": "樸實剛毅之暗襲要害：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 83600,
        "value": 25
      },
      {
        "cell": 1006801047,
        "x": 0, "y": -3, "z": 3,
        "name": "樸實剛毅之暗襲要害：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 83600,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 18096101,
        "name": "上場時擊中要害率提升Ｇ1",
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。",
        "key": "ex18096101",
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
        ],
        "notes": "專屬幸運餅乾（itemId 540000000071，單一技能）。"
      },
      {
        "id": 18094801,
        "name": "上場時防禦特防提升1",
        "desc": "上場時，會提高自己的防禦和特防１階段。",
        "key": "ex18094801",
        "triggers": [
          {
            "on": "battleStart",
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
        "notes": "專屬幸運餅乾（itemId 540000000630，PotentialLot 711013，單一技能）。"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "ex11011109",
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
        "notes": "專屬幸運餅乾（itemId 540000000316，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ1",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "ex17087201",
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
        "notes": "專屬幸運餅乾（三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ3",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "ex17087303",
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
        "notes": "專屬幸運餅乾（三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2021-07-30 核對 PoMaTools 的 _startDate（2021-07-30T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、沒有 EX 體系（exRole -1 → null）、★4；PoMaTools 標示有 EX 立繪（hasEX，2024-09-19 開放），EX 立繪只記在這裡。",
      "單一形態，沒有超級進化、極巨化、太晶化或超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。",
      "拍組招式「樸實剛毅之暗襲要害」沒有追加效果；格子 48 格，與 PoMaTools 的 grid 數量一致。",
      "暗襲要害「容易擊中要害」編成 critStage 1；惡之波動 20% 畏縮、被動和石盤的機率效果（攻擊時防禦／特防提升Ｇ 30%、寶可夢出招後攻擊／特攻↑Ｇ 20%、招式後招式計量槽增加 40%／50%、招式後招式次數回復 30%／40%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式和道具招式的石盤依規則用 afterTrainer 加 moveId。",
      "我們是非常團結的：場地變成招式計量槽加速（gaugeAccelField）、我方全體攻擊和特攻 +2、防禦和特防 +1。",
      "石盤「妨害機率提升１」依本專案既有約定編成 statusChanceMultiplier 2（階級＋1，資料表沒有給倍率，屬推測）。",
      "未編碼（只影響我方 HP／挺住／附帶回復，不影響輸出）：石盤「無傷上場時挺住」「無傷上場時附帶回復」。石盤「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）。石盤「拍組招式後解除異常狀態」用引擎的 cure 表示。",
      "石盤「解除妨害狀態」以 cureFirst、「睡眠無效」以 immune 表示，只擋對手造成的效果。",
      "專屬幸運技能：「上場時擊中要害率提升Ｇ１」（itemId 540000000071）、「上場時防禦特防提升１」（itemId 540000000630）；「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」（itemId 540000000316，PotentialLot 707005 三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
