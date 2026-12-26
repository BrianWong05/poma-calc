/* 小驅＆皮卡丘 — 來源：brybry 遊戲資料表（trainerId 10279000000，2026-12-14 取得，首次推出 2024-01-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10279000000",
    "releaseDate": "2024-01-31",
    "name": "小驅＆皮卡丘",
    "short": "小驅（皮卡丘）",
    "mon": "皮卡丘",
    "type": "electric",
    "weak": "ground",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "電",
      "關都",
      "主角",
      "真新鎮"
    ],
    "themeSkills": [
      {"tag": "電", "hp": 60},
      {"tag": "關都", "hp": 13},
      {"tag": "主角", "hp": 13},
      {"tag": "真新鎮", "hp": 15}
    ],
    "stats": {
      "hp": [
        108,
        186,
        261,
        558,
        622,
        686,
        878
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
        10,
        50,
        89,
        243,
        275,
        307,
        403
      ],
      "spa": [
        17,
        51,
        81,
        202,
        230,
        258,
        342
      ],
      "spd": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "spe": [
        14,
        58,
        100,
        265,
        301,
        337,
        445
      ]
    },
    "moves": [
      {
        "id": 84,
        "name": "電擊",
        "desc": "有１０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 17,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.1
          }
        ],
        "notes": "10% 麻痺，依「有機率的追加效果」設定（預設當作沒發生）；石盤「電擊：異常機率提升９」會讓機率變成 100%。"
      },
      {
        "id": 8201,
        "name": "關都的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成關都鬥陣（特殊）。關都鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有關都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "allies"
          },
          {
            "op": "circle",
            "key": "kanto_spec",
            "name": "關都鬥陣（特殊）",
            "cat": "spec",
            "tag": "關都"
          }
        ],
        "notes": "關都鬥陣的減輕傷害效果不影響輸出，未模擬。"
      },
      {
        "id": 19031,
        "name": "特攻強化Ｇ",
        "desc": "提高我方全體拍組的特攻２階段。",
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
            "stat": "spa",
            "n": 2
          }
        ]
      },
      {
        "id": 12790,
        "name": "Let's 前進！",
        "desc": "讓我方場地變成招式計量槽加速狀態。自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的擊中要害率２階段。",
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
            "op": "syncCd",
            "n": -1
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
      "id": 101900,
      "name": "與要好的搭檔共馳之閃閃雷光",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "electric",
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
        "id": 99015301,
        "name": "電電滋啪衝衝衝",
        "desc": "受到招式攻擊時，會讓剛才來攻擊自己的對手陷入麻痺狀態。受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "paralysis"
              },
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "受到招式攻擊時的回復沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
      },
      {
        "id": 18112909,
        "name": "訓練家出招後速度閃避率提升Ｇ９",
        "desc": "在訓練家使出招式時，會提高我方全體拍組的速度和閃避率１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "eva",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「在訓練家使出招式時」依自己的訓練家招式解讀（afterTrainer，含道具類招式特攻強化Ｇ）。速度、閃避率各算一次能力提高（allyStatUp）。"
      },
      {
        "id": 18102609,
        "name": "訓練家出招後防禦特防提升９",
        "desc": "在訓練家使出招式時，會提高自己的防禦和特防１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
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
        "notes": "「在訓練家使出招式時」依自己的訓練家招式解讀（afterTrainer）。"
      }
    ],
    "saPassive": {
      "id": 32013701,
      "name": "Let's Go！皮卡丘！",
      "desc": "當我方場地為任一鬥陣時，我方全體拍組所有的能力都不會降低。首次上場時，會讓我方全體拍組變成挺住狀態。在訓練家使出招式時，會提高我方全體拍組的下次拍組招式威力增強１階段。",
      "teamStatImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
      "immuneIf": "anyCircle",
      "triggers": [
        {
          "on": "afterTrainer",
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
      "notCounted": "挺住狀態：不計算我方受到的傷害。",
      "notes": "PassiveSkillChild：18022101 鬥陣時全種類↓無效Ｇ（我方全體在任一鬥陣時所有能力都不會降低，以 teamStatImmune 表示）、17061101 首次上場時挺住Ｇ、17074809 訓練家出招後賦予拍組招式增強(１)Ｇ９（在訓練家使出招式時我方全體下次拍組招式威力增強 +1，依自己的訓練家招式解讀為 afterTrainer）。"
    },
    "grid": [
      {
        "cell": 1027900000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1027900001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1027900002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1027900003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1027900004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1027900005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027900006,
        "x": 0, "y": 2, "z": -2,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1027900007,
        "x": 0, "y": 4, "z": -4,
        "name": "關都的分析：訓練家出招後場地要害防禦９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 8201,
        "effect": {
          "id": 19027209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 8201,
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
        "desc": "在訓練家使出招式時，會讓我方場地變成要害防禦狀態。"
      },
      {
        "cell": 1027900008,
        "x": -2, "y": 5, "z": -3,
        "name": "首次拍組招式後招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
        "cell": 1027900009,
        "x": 0, "y": -2, "z": 2,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1027900010,
        "x": 0, "y": -4, "z": 4,
        "name": "攻擊時賦予畏縮４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17041304,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → 50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1027900011,
        "x": -2, "y": -3, "z": 5,
        "name": "攻擊時特防下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18046409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "等級 9 的「攻擊時…」說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1027900012,
        "x": 1, "y": 1, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1027900013,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1027900014,
        "x": 1, "y": 2, "z": -3,
        "name": "電擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 84,
        "value": 3
      },
      {
        "cell": 1027900015,
        "x": 3, "y": 1, "z": -4,
        "name": "電擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 84,
        "value": 3
      },
      {
        "cell": 1027900016,
        "x": 2, "y": 2, "z": -4,
        "name": "電擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 84,
        "value": 3
      },
      {
        "cell": 1027900017,
        "x": 1, "y": 3, "z": -4,
        "name": "鬥陣時招式計量槽加速２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12012402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ],
          "notes": "有鬥陣時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25%，官方效果資料 12012402 也是 +50%）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1027900018,
        "x": 3, "y": 2, "z": -5,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1027900019,
        "x": 2, "y": 3, "z": -5,
        "name": "鬥陣時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "鬥陣時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1027900020,
        "x": 1, "y": 4, "z": -5,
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
        "cell": 1027900021,
        "x": 3, "y": 3, "z": -6,
        "name": "鬥陣時攻擊招式威力↓２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "鬥陣時減輕受到的招式傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1027900022,
        "x": 2, "y": 4, "z": -6,
        "name": "關都鬥陣（特殊）時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19027103,
          "extends": [
            {
              "field": "circle",
              "key": "kanto_spec",
              "sec": 30
            }
          ],
          "notes": "延長 N × 10 秒（等級 3 → 30 秒）。"
        },
        "encoded": true,
        "desc": "我方場地變成關都鬥陣（特殊）的瞬間在場上時，會延長關都鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1027900023,
        "x": -2, "y": 0, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027900024,
        "x": -3, "y": 0, "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1027900025,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1027900026,
        "x": -2, "y": -1, "z": 3,
        "name": "電擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 84,
        "value": 3
      },
      {
        "cell": 1027900027,
        "x": -3, "y": -1, "z": 4,
        "name": "電擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 84,
        "value": 3
      },
      {
        "cell": 1027900028,
        "x": -1, "y": -2, "z": 3,
        "name": "電擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 84,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 84,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1027900029,
        "x": -2, "y": -2, "z": 4,
        "name": "電擊：異常機率提升９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 84,
        "effect": {
          "id": 22010109,
          "moveId": 84,
          "statusChanceMultiplier": 10,
          "statusFamily": "abnormal",
          "notes": "異常機率提升９：依官方效果資料 22010109，成功率變成 10 倍（電擊的麻痺 10% 變 100%）。只提高招式自己的異常狀態。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1027900030,
        "x": -3, "y": -2, "z": 5,
        "name": "攻擊時ＨＰ回復Ｇ３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11011003,
          "notes": "使出招式攻擊成功時 40% 機率回復我方全體 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "使出招式攻擊成功時，有４０％的機率會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1027900031,
        "x": -1, "y": -3, "z": 4,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在 HP 全滿狀態上場時變成挺住狀態：只影響我方生存，引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1027900032,
        "x": 1, "y": -2, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1027900033,
        "x": 2, "y": -3, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1027900034,
        "x": 1, "y": -3, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1027900035,
        "x": 3, "y": -4, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027900036,
        "x": 2, "y": -4, "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1027900037,
        "x": 1, "y": -4, "z": 3,
        "name": "Let's 前進！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12790,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12790,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12790,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1027900038,
        "x": 3, "y": -5, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1027900039,
        "x": 2, "y": -5, "z": 3,
        "name": "對手失敗時招式計量槽↑１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12020901,
          "triggers": [
            {
              "on": "foeMiss",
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
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1027900040,
        "x": 1, "y": -5, "z": 4,
        "name": "首次拍組招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010301,
          "triggers": [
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
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1027900041,
        "x": 3, "y": -6, "z": 3,
        "name": "拍組招式後附帶回復Ｇ",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17043301,
          "notes": "拍組招式後讓我方全體附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1027900042,
        "x": 2, "y": -6, "z": 4,
        "name": "對手失敗時ＨＰ回復３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11010303,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "self",
                  "percent": 20,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，有４０％的機率會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1027900043,
        "x": -2, "y": 2, "z": 0,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1027900044,
        "x": -1, "y": 2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027900045,
        "x": -3, "y": 3, "z": 0,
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
        "cell": 1027900046,
        "x": -2, "y": 3, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1027900047,
        "x": -1, "y": 3, "z": -2,
        "name": "電屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010401,
          "notes": "可減輕受到特定屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到電屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1027900048,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1027900049,
        "x": -2, "y": 4, "z": -2,
        "name": "特攻強化Ｇ：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19031,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19031,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19031,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1027900050,
        "x": -1, "y": 4, "z": -3,
        "name": "上場時特攻提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18093202,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的特攻２階段。"
      },
      {
        "cell": 1027900051,
        "x": -3, "y": 5, "z": -2,
        "name": "特攻強化Ｇ：訓練家出招後賦予特殊增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19031,
        "effect": {
          "id": 17046209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19031,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "特攻強化Ｇ在引擎裡是道具類招式（group item），只會觸發 afterTrainer，所以用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1027900052,
        "x": 0, "y": 3, "z": -3,
        "name": "與要好的搭檔共馳之閃閃雷光：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 101900,
        "value": 25
      },
      {
        "cell": 1027900053,
        "x": 0, "y": -3, "z": 3,
        "name": "與要好的搭檔共馳之閃閃雷光：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 101900,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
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
        "notes": "專屬幸運技能（itemId 540000000472，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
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
        "notes": "專屬幸運技能（itemId 540000000472，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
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
        "notes": "專屬幸運技能（itemId 540000000472，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 18094801,
        "name": "上場時防禦特防提升１",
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
        "notes": "專屬幸運技能（小驅專用潛能餅乾１，itemId 540000000607，PotentialLot 710002，單一技能）。"
      },
      {
        "id": 99043101,
        "name": "小驅的全力衝刺",
        "desc": "自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）對手的攻擊不會擊中要害。在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。",
        "key": "ex99043101",
        "power": [
          {
            "scope": "move",
            "perSyncBuff": 0.1,
            "cap": 0.5
          }
        ],
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。附帶回復狀態：模擬器沒有這個狀態。",
        "notes": "專屬幸運技能（道館對戰專用潛能餅乾１，itemId 543000000002，PotentialLot 801008，必得）。PassiveSkillChild：13086001 依氣魄升幅威力↑（最多 +50%，每個氣魄 +10%，依官方效果資料）、21010101 擊中要害無效、17041601 無傷上場時附帶回復。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-01-31 核對 PoMaTools 的 _startDate（2024-01-31T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 sprint（與首次推出同日開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱：lsd trainer_name 以 PoMaTools 的 trainerName ch0279 查得「小驅」；寶可夢名稱 MonsterBase monsterNameId 20002500 查得「皮卡丘」。",
      "關都的分析（8201）：下次特殊招式威力增強 +1 並讓我方場地變成關都鬥陣（特殊）（circle kanto_spec，標籤 關都；等級 = 隊伍中關都標籤拍組數）。它和特攻強化Ｇ（19031）都是道具類招式（group item）。",
      "Let's 前進！（12790，訓練家招式）：我方場地變成招式計量槽加速狀態（gaugeAccelField）、拍組倒數 −1、我方全體擊中要害率 +2。",
      "「訓練家出招後速度閃避率提升Ｇ９」「訓練家出招後防禦特防提升９」依自己的訓練家招式（含道具類招式）解讀為 afterTrainer。",
      "超覺醒被動「Let's Go！皮卡丘！」（TrainerSpecialAwaking 32013701，超覺醒 5 解鎖）：訓練家出招後我方全體下次拍組招式威力增強 +1；鬥陣時我方全體所有能力都不會降低；首次上場時挺住Ｇ未編碼。",
      "「異常機率提升９」依官方效果資料（×１０），電擊的麻痺 10% 變 100%；有機率的效果（電擊麻痺 10%、攻擊時賦予畏縮４ 50%、攻擊時招式計量槽增加３ 40%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）。「鬥陣時招式計量槽加速２」依既有算法（等級 N × 25% ÷ 拍組數）。",
      "關都鬥陣（特殊）時間延長３ 編成 extends circle kanto_spec 30 秒（N × 10 秒）。",
      "未編碼（只影響我方受到的傷害、HP、對手的行動或引擎沒有對應機制）：鬥陣時 HP 回復、鬥陣時攻擊招式威力↓、攻擊時 HP 回復、無傷上場時挺住、拍組招式後附帶回復、電屬性防守。「麻痺無效」「特防下降無效」「防禦下降無效」「解除異常／妨害狀態」用引擎的 immune／statImmune／cureFirst 表示。石盤「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）。",
      "專屬幸運技能共三項：塔專用潛能餅乾三選一（被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３，itemId 540000000472，PotentialLot 707005）、小驅專用潛能餅乾１（上場時防禦特防提升１，itemId 540000000607，PotentialLot 710002）、道館對戰專用潛能餅乾１（小驅的全力衝刺，itemId 543000000002，PotentialLot 801008，必得）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
