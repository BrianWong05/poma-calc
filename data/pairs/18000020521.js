/* 訓練家＆雷吉洛克 — 來源：brybry 遊戲資料表（trainerId 18000020521，2026-12-14 取得，首次推出 2023-08-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "18000020521",
    "releaseDate": "2023-08-28",
    "name": "訓練家＆雷吉洛克",
    "short": "訓練家（雷吉洛克）",
    "mon": "雷吉洛克",
    "type": "rock",
    "weak": "fighting",
    "role": "support",
    "exRole": null,
    "rarity": 5,
    "category": "bpMaster",
    "tags": [
      "岩石",
      "主角",
      "帕希歐"
    ],
    "themeSkills": [
      {
        "tag": "岩石",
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
        102,
        183,
        261,
        569,
        633,
        697,
        889
      ],
      "atk": [
        12,
        51,
        87,
        230,
        262,
        294,
        390
      ],
      "def": [
        18,
        47,
        74,
        184,
        208,
        232,
        304
      ],
      "spa": [
        8,
        26,
        44,
        110,
        122,
        134,
        170
      ],
      "spd": [
        16,
        43,
        67,
        166,
        186,
        206,
        266
      ],
      "spe": [
        10,
        41,
        71,
        192,
        216,
        240,
        312
      ]
    },
    "moves": [
      {
        "id": 88,
        "name": "落石",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 23,
        "acc": 90,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19011,
        "name": "力量強化Ｇ",
        "desc": "提高我方全體拍組的攻擊２階段。",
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
            "stat": "atk",
            "n": 2
          }
        ]
      },
      {
        "id": 317,
        "name": "岩石封鎖",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 39,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1,
            "chance": 1
          }
        ]
      },
      {
        "id": 17012,
        "name": "巨石守護",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。提高我方的防禦２階段。讓我方變成附帶回復狀態。",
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
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "def",
            "n": 2
          }
        ],
        "notes": "回復約 40% ＨＰ用 healMaxHp 表示；「讓我方變成附帶回復狀態」是持續回復，引擎不模擬回復量，未編碼。"
      }
    ],
    "sync": {
      "id": 86100,
      "name": "太古巨石釋放之岩石衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "rock",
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
        "id": 28020101,
        "name": "岩石領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有岩石標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "岩石",
            "cap": 0.2
          }
        ],
        "notes": "提高我方全體拍組的招式威力 +10%，我方隊伍每多 1 對岩石標籤拍組 +5%（最多 +20%，數值來自被動說明）；「減輕我方受到招式攻擊時的傷害」不影響輸出，未編碼。"
      },
      {
        "id": 14010101,
        "name": "瀕死時爆炸",
        "desc": "陷入瀕死狀態前會使出大爆炸。",
        "notes": "大爆炸（遊戲表 Move 153：一般屬性物理、威力 350、打全體）照一般招式計算，吃得到招式等級、能力階段和下次物理招式威力增強；這些細節遊戲資料沒有寫，是推測。",
        "triggers": [
          {
            "on": "beforeFaint",
            "do": [
              {
                "op": "explosion"
              }
            ]
          }
        ]
      },
      {
        "id": 18020901,
        "name": "全種類下降無效",
        "desc": "所有的能力都不會降低。",
        "statImmune": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva",
          "crit"
        ]
      },
      {
        "id": 17040201,
        "name": "無傷上場時挺住",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。",
        "notes": "在ＨＰ全滿的狀態上場時變成挺住狀態：引擎沒有追蹤挺住狀態，未模擬。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800090000,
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
        "cell": 1800090001,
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
        "cell": 1800090002,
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
        "cell": 1800090003,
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
        "cell": 1800090004,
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
        "cell": 1800090005,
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
        "cell": 1800090006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800090007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 4,
        "orbs": 48,
        "name": "岩石封鎖：威力+3",
        "kind": "power",
        "moveId": 317,
        "value": 3
      },
      {
        "cell": 1800090008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800090009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "岩石封鎖：威力+3",
        "kind": "power",
        "moveId": 317,
        "value": 3
      },
      {
        "cell": 1800090010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "岩石封鎖：命中率+5",
        "kind": "accuracy",
        "moveId": 317,
        "value": 5
      },
      {
        "cell": 1800090011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "危機時威力提升５",
        "kind": "passive",
        "effect": {
          "id": 13010105,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "pinch"
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%），條件 pinch（HP 不超過最大值的三分之一）。"
        },
        "encoded": true,
        "desc": "在陷入危機時，會提高招式的威力。"
      },
      {
        "cell": 1800090012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "岩石封鎖：威力+3",
        "kind": "power",
        "moveId": 317,
        "value": 3
      },
      {
        "cell": 1800090013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "moveId": 317,
        "name": "岩石封鎖：招式後招式計量槽增加３",
        "kind": "passive",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 317,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率計量槽 +1，依「有機率的追加效果」設定表示（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800090014,
        "x": 1,
        "y": 4,
        "z": -5,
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
        "cell": 1800090015,
        "x": 3,
        "y": 3,
        "z": -6,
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
        "cell": 1800090016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "moveId": 317,
        "name": "岩石封鎖：寶可夢招式下降Ｇ４",
        "kind": "passive",
        "effect": {
          "id": 18091704,
          "notes": "「寶可夢使出招式降低對手的能力時，有 50％機率讓降低能力的對象變成對手全體拍組」：引擎沒有把單體降能力擴及全體的效果，未模擬（沿用 10020100000 的作法）。"
        },
        "encoded": false,
        "desc": "在寶可夢使出招式降低對手的能力時，有５０％的機率會讓降低能力的對象變成對手全體拍組。"
      },
      {
        "cell": 1800090017,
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
        "cell": 1800090018,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800090019,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800090020,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800090021,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800090022,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "再次挺住２",
        "kind": "passive",
        "effect": {
          "id": 17040402,
          "notes": "挺住的效果使ＨＰ剩下 1 時有 30％機率再次變成挺住：引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "除了特定情況之外，當挺住的效果使ＨＰ剩下１時，有３０％的機率會讓自己再次變成挺住狀態。"
      },
      {
        "cell": 1800090023,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "moveId": 19011,
        "name": "力量強化Ｇ：招式後招式計量槽增加３",
        "kind": "passive",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 19011,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率計量槽 +1，依「有機率的追加效果」設定表示（預設當作沒發生）。這個招式是道具／訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800090024,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "moveId": 19011,
        "name": "力量強化Ｇ：招式後招式次數回復３",
        "kind": "passive",
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 19011,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19011,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定表示（預設當作沒發生）。這個招式是道具／訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800090025,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "沙暴無效",
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1800090026,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800090027,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "落石：威力+3",
        "kind": "power",
        "moveId": 88,
        "value": 3
      },
      {
        "cell": 1800090028,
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
        "cell": 1800090029,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "落石：威力+3",
        "kind": "power",
        "moveId": 88,
        "value": 3
      },
      {
        "cell": 1800090030,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800090031,
        "x": 1,
        "y": -4,
        "z": 3,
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
        "cell": 1800090032,
        "x": 3,
        "y": -5,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "落石：威力+3",
        "kind": "power",
        "moveId": 88,
        "value": 3
      },
      {
        "cell": 1800090033,
        "x": 2,
        "y": -5,
        "z": 3,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "moveId": 88,
        "name": "落石：招式後招式計量槽增加３",
        "kind": "passive",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 88,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率計量槽 +1，依「有機率的追加效果」設定表示（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800090034,
        "x": 1,
        "y": -5,
        "z": 4,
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
        "cell": 1800090035,
        "x": 3,
        "y": -6,
        "z": 3,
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
        "cell": 1800090036,
        "x": 2,
        "y": -6,
        "z": 4,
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
        "cell": 1800090037,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800090038,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800090039,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800090040,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 6,
        "orbs": 72,
        "moveId": 17012,
        "name": "巨石守護：招式後招式計量槽增加３",
        "kind": "passive",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 17012,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率計量槽 +1，依「有機率的追加效果」設定表示（預設當作沒發生）。這個招式是道具／訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800090041,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800090042,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1800090043,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "moveId": 17012,
        "name": "巨石守護：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800090044,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "moveId": 17012,
        "name": "巨石守護：招式後招式次數回復３",
        "kind": "passive",
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 17012,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17012,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定表示（預設當作沒發生）。這個招式是道具／訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800090045,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "moveId": 17012,
        "name": "巨石守護：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800090046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "太古巨石釋放之岩石衝擊：威力+25",
        "kind": "power",
        "moveId": 86100,
        "value": 25
      },
      {
        "cell": 1800090047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "太古巨石釋放之岩石衝擊：威力+25",
        "kind": "power",
        "moveId": 86100,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 bpMaster（Trainer 表 exclusivity 1、scoutMethod 2；PoMaTools meta.exclusivity 994）。體系 輔助型（Trainer.role 2，引擎 support），沒有 EX 體系（PoMaTools meta.exRole −1）→ exRole null；也沒有 EX 立繪（meta.hasEX false）。首次推出日期 2023-08-28 取自 PoMaTools 的 _startDate（1693202400000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "訓練家名稱：這是 trainerId 18000020xxx 的「主角」通用拍組（Trainer.trainerBaseId 10700000，PoMaTools 的 actor 為 ch8000／hero）。brybry 的 trainer_name、trainer_verbose_name 沒有 ch8000 的字串，沿用 PoMaTools（SyncPairsTracker 資料）的 cnName「訓練家」，PoMaTools 顯示為「訓練家&雷吉洛克」；寶可夢名雷吉洛克取自 monster_name。選單把 ＆ 前後分成兩行，所以不同的主角拍組靠寶可夢名區分；short 加上寶可夢名，隊伍裡才分得出來（和已收錄的 18000020531 一致）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null，也沒有 megaScale／teraScale；也沒有專屬幸運技能（PotentialItem 沒有這組拍組的列）。",
      "「力量強化Ｇ」（19011）在 Move 表是 user=Pokemon、u3=2、不耗計量槽，編成 group \"item\"（引擎當訓練家招式，觸發 afterTrainer）；「巨石守護」是訓練家招式（user=Trainer，使用次數 2），石盤上綁在這兩招的被動都用 afterTrainer。",
      "「岩石封鎖」降低對手速度 1 階段是 100% 的追加效果（遊戲說明沒有機率），編成每次命中降速。石盤招式後招式計量槽增加３、招式後招式次數回復３（都是 40％）依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "沒有模擬的效果（只影響我方 HP 或狀態，或引擎沒有對應效果）：無傷上場時挺住、再次挺住、ＨＰ回復招式回復量增加、沙暴無效、岩石封鎖的「寶可夢招式下降Ｇ４」（降能力擴及對手全體）、領袖的傷害減輕。拍組招式後解除異常狀態用引擎的 cure 表示。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。這組拍組的 AbilityPanel 只有一個版本（version 0，scheduleId FOREVER），沒有延伸石盤。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
