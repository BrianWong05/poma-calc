/* 歐尼奧（2022秋季）＆南瓜怪人 — 來源：brybry 遊戲資料表（trainerId 10251400000，2026-12-14 取得，首次推出 2022-10-19）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10251400000",
    "releaseDate": "2022-10-19",
    "name": "歐尼奧（2022秋季）＆南瓜怪人",
    "short": "歐尼奧（2022秋季）",
    "mon": "南瓜怪人",
    "type": "ghost",
    "weak": "fire",
    "role": "support",
    "exRole": "field",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "幽靈",
      "伽勒爾",
      "季節服裝",
      "面罩",
      "披風"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "hp": 60
      },
      {
        "tag": "伽勒爾",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "面罩",
        "hp": 15
      },
      {
        "tag": "披風",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        100,
        184,
        262,
        581,
        649,
        717,
        921
      ],
      "atk": [
        6,
        32,
        56,
        155,
        175,
        195,
        255
      ],
      "def": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "spa": [
        6,
        32,
        56,
        155,
        175,
        195,
        255
      ],
      "spd": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spe": [
        11,
        40,
        67,
        177,
        201,
        225,
        297
      ]
    },
    "moves": [
      {
        "id": 506,
        "name": "禍不單行",
        "desc": "當對手陷入異常狀態時，威力會變成２倍。",
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 38,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "powerIf": [
          {
            "cond": "targetAilment",
            "mult": 2,
            "label": "對手異常狀態"
          }
        ],
        "notes": "「當對手陷入異常狀態時，威力會變成２倍」以 powerIf ×2 表示；異常狀態只有麻痺、中毒、劇毒、灼傷、睡眠、冰凍（targetAilment），畏縮、混亂、束縛不算。"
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
        "id": 567,
        "name": "萬聖夜",
        "desc": "降低對手的幽靈屬性抵抗１階段。",
        "group": "move",
        "type": "ghost",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "onUse": [
          {
            "op": "rebuff",
            "who": "hitTargets",
            "type": "ghost",
            "n": -1
          }
        ]
      },
      {
        "id": 12514,
        "name": "敬請期待……！",
        "desc": "從各種追加效果當中，隨機發動０～５種追加效果。提高我方全體拍組的擊中要害率３階段。",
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
            "stat": "crit",
            "n": 3
          },
          { "op": "healMaxHp", "who": "allies", "percent": 20, "chance": 0.2 },
          { "op": "gauge", "n": 6, "chance": 0.2 },
          { "op": "freeNext", "who": "allies", "chance": 0.2 },
          { "op": "upNext", "who": "allies", "cat": "spec", "n": 1, "chance": 0.2 },
          { "op": "syncCd", "n": -1, "chance": 0.2 }
        ],
        "notes": "「從各種追加效果當中，隨機發動０～５種追加效果」：遊戲資料沒有列出效果和機率。五種效果和「各 20%」依トウコのケツ Wiki「オニオン（２２シーズン）＆パンプジン」：我方全體回復最大 HP 約 20%、自己的招式計量槽 +6、我方全體下次計量槽消耗０、我方全體下次特殊招式威力增強 +1、自己的拍組倒數 −1，各自獨立判定，依「有機率的追加效果」設定（預設當作沒發生）。PasioNavi 的拍組資料也是這五個效果，各自 20%、分開擲骰；PoMaTools、ScipocketEX 只有招式說明。"
      }
    ],
    "sync": {
      "id": 93300,
      "name": "同款面具嚇你一跳之幽靈光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ghost",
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
        "id": 12020409,
        "name": "被攻擊時招式計量槽增加９",
        "desc": "受到招式攻擊時，會幫自己增加１條招式計量槽。",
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
      {
        "id": 17030501,
        "name": "解除異常狀態",
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。",
        "cureFirst": "abnormal",
        "notes": "對手的招式或被動造成這個效果時會擋下來。"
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1025140000,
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
        "cell": 1025140001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025140002,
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
        "cell": 1025140003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025140004,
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
        "cell": 1025140005,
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
        "cell": 1025140006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025140007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025140008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025140009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "禍不單行：威力+4",
        "kind": "power",
        "moveId": 506,
        "value": 4
      },
      {
        "cell": 1025140010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "禍不單行：威力+4",
        "kind": "power",
        "moveId": 506,
        "value": 4
      },
      {
        "cell": 1025140011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "禍不單行：對手中招後賦予混亂２",
        "kind": "passive",
        "moveId": 506,
        "effect": {
          "id": 17040702,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 506,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有３０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1025140012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "禍不單行：威力+4",
        "kind": "power",
        "moveId": 506,
        "value": 4
      },
      {
        "cell": 1025140013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "禍不單行：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 506,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 506,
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
        "cell": 1025140014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢出招後解除異常狀態Ｇ４",
        "kind": "passive",
        "effect": {
          "id": 17030204,
          "triggers": [
            {
              "on": "afterMove",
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
                  ],
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "「在寶可夢使出招式時，有５０％的機率會解除我方全體拍組的異常狀態」依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有５０％的機率會解除我方全體拍組的異常狀態。"
      },
      {
        "cell": 1025140015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1025140016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "使出招式時ＨＰ回復９",
        "kind": "passive",
        "effect": {
          "id": 11012009,
          "notes": "使出招式時回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當使出招式時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1025140017,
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
        "cell": 1025140018,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025140019,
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
        "cell": 1025140020,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "name": "防禦強化Ｇ：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19021,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19021,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。防禦強化Ｇ是道具類招式（group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1025140021,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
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
        "cell": 1025140022,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "防禦下降無效",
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
        "cell": 1025140023,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "減輕物理傷害２",
        "kind": "passive",
        "effect": {
          "id": 13020102,
          "notes": "減輕受到物理招式攻擊時的傷害：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1025140024,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "防禦+30",
        "kind": "stat",
        "stat": "def",
        "value": 30
      },
      {
        "cell": 1025140025,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在 HP 全滿時上場會變成挺住狀態：引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1025140026,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025140027,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025140028,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025140029,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "混亂無效",
        "kind": "passive",
        "effect": {
          "id": 17010701,
          "immune": [
            "confusion"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1025140030,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025140031,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 5,
        "orbs": 60,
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
        "cell": 1025140032,
        "x": 3,
        "y": -5,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025140033,
        "x": 2,
        "y": -5,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "敬請期待……！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12514,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12514,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12514,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。敬請期待……！是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1025140034,
        "x": 1,
        "y": -5,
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
        "cell": 1025140035,
        "x": 3,
        "y": -6,
        "z": 3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "首次拍組招式後場地招式計量槽加速",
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
        "cell": 1025140036,
        "x": 2,
        "y": -6,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時賦予麻痺９",
        "kind": "passive",
        "effect": {
          "id": 17049709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "paralysis"
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動（說明沒有機率）；「使出招式攻擊成功時」編為寶可夢招式命中（afterAttackHit），拍組招式命中時的追加麻痺未編碼（沿用其他拍組檔對同類被動的寫法）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入麻痺狀態。"
      },
      {
        "cell": 1025140037,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025140038,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025140039,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "禍不單行：威力+4",
        "kind": "power",
        "moveId": 506,
        "value": 4
      },
      {
        "cell": 1025140040,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "禍不單行：威力+4",
        "kind": "power",
        "moveId": 506,
        "value": 4
      },
      {
        "cell": 1025140041,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025140042,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "被攻擊時招式計量槽增加２",
        "kind": "passive",
        "effect": {
          "id": 12020402,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025140043,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "萬聖夜：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 567,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 567,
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
        "cell": 1025140044,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "禍不單行：招式後特攻提升Ｇ１",
        "kind": "passive",
        "moveId": 506,
        "effect": {
          "id": 18048601,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 506,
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
          "notes": "禍不單行是一般的寶可夢招式（消耗 2 格計量槽），所以用 afterMove。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1025140045,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "訓練家出招後賦予特殊增強(１)Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 17046202,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。引擎的 afterTrainer 包含訓練家招式和道具類招式（防禦強化Ｇ）。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，有３０％的機率會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1025140046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "同款面具嚇你一跳之幽靈光線：威力+25",
        "kind": "power",
        "moveId": 93300,
        "value": 25
      },
      {
        "cell": 1025140047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "同款面具嚇你一跳之幽靈光線：威力+25",
        "kind": "power",
        "moveId": 93300,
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
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 輔助型（Trainer.role 2）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 場地型（引擎 field）取自 PoMaTools（meta.exRole 5，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2022-10-19 取自 PoMaTools 的 _startDate（UTC 06:00），資料版本 brybry（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools features 都是 false），所以 max、saPassive 為 null。拍組招式「同款面具嚇你一跳之幽靈光線」沒有追加效果，只有威力 250。",
      "「防禦強化Ｇ」在遊戲資料裡是寶可夢使用的道具類招式（Move.user Pokemon、u3=2，不耗計量槽，使用次數 2 次），引擎歸為 item：石盤上掛在它身上的「招式後招式次數回復２」依規則用 afterTrainer 加 moveId。「禍不單行」「萬聖夜」是一般寶可夢招式（各耗 2 條計量槽，萬聖夜使用次數 2 次）。「敬請期待……！」是訓練家招式（不耗計量槽，使用次數 1 次，對象我方全體）：擊中要害率 +3 必定發生；「從各種追加效果當中，隨機發動０～５種追加效果」依日文 Wiki 編成五個各 20% 的獨立效果（見招式 notes）。",
      "「萬聖夜」降低對手的幽靈屬性抵抗１階段，以 rebuff（ghost, −1）編碼。「禍不單行」對手異常狀態時威力 ×2 以 powerIf（targetAilment）編碼。",
      "沒有模擬的效果：使出招式時 HP 回復、無傷上場時附帶回復／挺住、減輕物理傷害２。這些都只影響我方 HP 或生存，不影響這個計算器的輸出。",
      "「對手中招後賦予混亂２」30%、「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30%、「寶可夢出招後解除異常狀態Ｇ４」50%、「訓練家出招後賦予特殊增強(１)Ｇ２」30%、「敬請期待……！」的五個追加效果各 20% 都依「有機率的追加效果」設定表示（預設當作沒發生）；「攻擊時賦予麻痺９」視為必定發動。「在訓練家使出招式時」依既有編碼視為本拍組的訓練家招式和道具類招式（afterTrainer），遊戲是否把道具類招式算進去這裡沒有驗證。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。主題技能只有 HP 加成（TeamSkillEffect 40010001）。專屬幸運技能（PotentialItem 540000000381，PotentialLot 707005 三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
