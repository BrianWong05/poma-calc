/* 聶凱＆敗露球菇 — 來源：brybry 遊戲資料表（trainerId 10358000000，2026-12-14 取得，首次推出 2025-06-13）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10358000000",
    "releaseDate": "2025-06-13",
    "name": "聶凱＆敗露球菇",
    "short": "聶凱",
    "mon": "敗露球菇",
    "type": "poison",
    "weak": "flying",
    "role": "tech",
    "rarity": 5,
    "category": "special",
    "exRole": "support",
    "tags": [
      "毒",
      "帕底亞",
      "特別服裝",
      "太陽眼鏡",
      "知識豐富"
    ],
    "themeSkills": [
      {"tag": "毒", "hp": 24, "type": "poison", "atk": 24},
      {"tag": "帕底亞", "hp": 7, "atk": 4},
      {"tag": "特別服裝", "hp": 8, "atk": 5},
      {"tag": "太陽眼鏡", "hp": 8, "atk": 5},
      {"tag": "知識豐富", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        99,
        171,
        240,
        515,
        575,
        635,
        815
      ],
      "atk": [
        11,
        66,
        117,
        326,
        370,
        414,
        546
      ],
      "def": [
        14,
        38,
        59,
        147,
        167,
        187,
        247
      ],
      "spa": [
        16,
        75,
        132,
        352,
        400,
        448,
        592
      ],
      "spd": [
        14,
        38,
        59,
        147,
        167,
        187,
        247
      ],
      "spe": [
        9,
        40,
        70,
        191,
        215,
        239,
        311
      ]
    },
    "moves": [
      {
        "id": 188,
        "name": "污泥炸彈",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 92,
        "acc": 100,
        "gauge": 3,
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
        "id": 6129,
        "name": "魅惑的甜甜香氣",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無招式必定會命中。降低對手全體拍組的閃避率２階段。讓對手全體拍組陷入畏縮、混亂或束縛中的任一狀態。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。回復自己的ＨＰ，約為自己最大ＨＰ的１０％。讓對手的目標暫時集中於自己。",
        "group": "buddy",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "requires": "ownMoveUsed",
        "requiresLabel": "自己使出１次招式時",
        "onUse": [
          {
            "op": "stat",
            "who": "opps",
            "stat": "eva",
            "n": -2
          },
          {
            "op": "status",
            "who": "opps",
            "randomKind": [
              "flinch",
              "confusion",
              "trap"
            ]
          },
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
          },
          {
            "op": "healMaxHp",
            "percent": 10
          }
        ],
        "notes": "「讓對手全體拍組陷入畏縮、混亂或束縛中的任一狀態」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。「讓對手的目標暫時集中於自己」引擎沒有嘲諷／集中目標，未編碼。回復約 10% HP 用 healMaxHp 表示。開放條件「自己使出１次招式時」以 requires: ownMoveUsed 表示。變化招式的效果放在 onUse。"
      },
      {
        "id": 13580,
        "name": "小心點啊",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的閃避率６階段。讓自己變成挺住狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyField",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 6
          }
        ],
        "notes": "「讓自己變成挺住狀態」引擎沒有挺住，未編碼。"
      }
    ],
    "sync": {
      "id": 119500,
      "name": "嘴巴拉上拉鍊不講真實身分之毒之光線",
      "desc": "當對手陷入畏縮、混亂或束縛狀態時，威力會提高。",
      "group": "sync",
      "type": "poison",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": "targetInterference",
          "mult": 2,
          "label": "對手畏縮、混亂或束縛"
        }
      ],
      "notes": "「當對手陷入畏縮、混亂或束縛狀態時，威力會提高」遊戲資料沒有倍率數字，依通用規則（未指定的條件式拍組威力）×2；對手要先有妨害狀態（可在傷害計算器手動設定）。"
    },
    "max": null,
    "passives": [
      {
        "id": 17083609,
        "name": "我方攻擊畏縮中的對手時賦予物理／特殊增強(１)9",
        "desc": "當對手陷入畏縮狀態且我方使出招式攻擊成功時，會分別提高該我方拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamAttackHit",
            "if": "targetFlinched",
            "do": [
              {
                "op": "upNext",
                "who": "actingAlly",
                "cat": "phys",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "actingAlly",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 12022609,
        "name": "我方攻擊混亂中的對手時計量槽２↑9",
        "desc": "當對手陷入混亂狀態且我方使出招式攻擊成功時，會幫該我方拍組增加２條招式計量槽。",
        "triggers": [
          {
            "on": "teamAttackHit",
            "if": "targetConfused",
            "do": [
              {
                "op": "gauge",
                "n": 2
              }
            ]
          }
        ]
      },
      {
        "id": 11015409,
        "name": "我方攻擊束縛中的對手時ＨＰ回復9",
        "desc": "當對手陷入束縛狀態且我方使出招式攻擊成功時，會回復該我方拍組的ＨＰ，約為最大ＨＰ的１０％。",
        "triggers": [
          {
            "on": "teamAttackHit",
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "trap"
            },
            "do": [
              {
                "op": "healMaxHp",
                "who": "actingAlly",
                "percent": 10
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800102256,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102257,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800102258,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102259,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800102260,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102261,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800102262,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800102263,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102264,
        "x": 1, "y": 2, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102265,
        "x": 3, "y": 1, "z": -4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102266,
        "x": 2, "y": 2, "z": -4,
        "name": "污泥炸彈：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 188,
        "value": 3
      },
      {
        "cell": 1800102267,
        "x": 1, "y": 3, "z": -4,
        "name": "污泥炸彈：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 188,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 188,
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
        "cell": 1800102268,
        "x": 3, "y": 2, "z": -5,
        "name": "污泥炸彈：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 188,
        "value": 3
      },
      {
        "cell": 1800102269,
        "x": 2, "y": 3, "z": -5,
        "name": "對手束縛傷害增加２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050202,
          "notes": "增加對手受到的束縛傷害：引擎不模擬束縛的持續傷害，未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的束縛傷害。"
      },
      {
        "cell": 1800102270,
        "x": 1, "y": 4, "z": -5,
        "name": "對手束縛時威力提升Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13019702,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              },
              "who": "allies"
            }
          ],
          "notes": "等級 2 → 我方全體拍組招式威力 +20%（Ｇ系列的基本倍率：等級 × 10%）。對手要先有束縛狀態（可在傷害計算器手動設定）。"
        },
        "encoded": true,
        "desc": "當攻擊對象陷入束縛狀態時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1800102271,
        "x": 3, "y": 3, "z": -6,
        "name": "污泥炸彈：異常機率提升２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 188,
        "effect": {
          "id": 22010102,
          "statusChanceMultiplier": 3,
          "statusFamily": "abnormal",
          "notes": "異常機率提升２：沿用引擎和其他拍組石盤的讀法，成功率倍率 ＝ 階級＋１（２階 ×３，污泥炸彈的中毒 30% 變 90%）；遊戲資料沒有直接寫倍率，這是比照既有編碼的推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800102272,
        "x": 2, "y": 4, "z": -6,
        "name": "我方攻擊束縛中的對手時能力↑9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18122809,
          "triggers": [
            {
              "on": "teamAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "trap"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "actingAlly",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態且我方使出招式攻擊成功時，會提高該我方拍組的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力１階段。"
      },
      {
        "cell": 1800102273,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102274,
        "x": -3, "y": 1, "z": 2,
        "name": "睡眠無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010601,
          "immune": [
            "sleep"
          ]
        },
        "encoded": true,
        "desc": "不會陷入睡眠狀態。"
      },
      {
        "cell": 1800102275,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102276,
        "x": -3, "y": 0, "z": 3,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19083,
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
        "cell": 1800102277,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102278,
        "x": -2, "y": -1, "z": 3,
        "name": "魅惑的甜甜香氣：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6129,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6129,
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
        "cell": 1800102279,
        "x": -3, "y": -1, "z": 4,
        "name": "魅惑的甜甜香氣：寶可夢出招後防禦特防提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6129,
        "effect": {
          "id": 18107509,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 6129,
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
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的防禦和特防１階段。"
      },
      {
        "cell": 1800102280,
        "x": -1, "y": -2, "z": 3,
        "name": "我方攻擊畏縮中的對手時賦予拍組招式增強(２)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17084509,
          "triggers": [
            {
              "on": "teamAttackHit",
              "if": "targetFlinched",
              "do": [
                {
                  "op": "upNext",
                  "who": "actingAlly",
                  "cat": "sync",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入畏縮狀態且我方使出招式攻擊成功時，會提高該我方拍組的下次拍組招式威力增強２階段。"
      },
      {
        "cell": 1800102281,
        "x": -2, "y": -2, "z": 4,
        "name": "對手中寶可夢招式後特攻↓9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18122909,
          "triggers": [
            {
              "on": "afterMove",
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
          "notes": "「以對手為對象的寶可夢招式」：afterMove 的 hitTargets 只有以對手為對象的招式才有目標，對自己和我方的招式不會觸發。"
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1800102282,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800102283,
        "x": 3, "y": -2, "z": -1,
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
        "cell": 1800102284,
        "x": 2, "y": -2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102285,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102286,
        "x": 3, "y": -3, "z": 0,
        "name": "小心點啊：招式後附帶回復9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13580,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1800102287,
        "x": 2, "y": -3, "z": 1,
        "name": "小心點啊：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13580,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13580,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13580,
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
        "cell": 1800102288,
        "x": 1, "y": -3, "z": 2,
        "name": "對手妨害狀態時拍組招式提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014509,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "targetInterference"
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；對手陷入畏縮、混亂或束縛時。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1800102289,
        "x": 3, "y": -4, "z": 1,
        "name": "對手失敗時招式計量槽↑１",
        "energy": 9,
        "orbs": 108,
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
        "cell": 1800102290,
        "x": 2, "y": -4, "z": 2,
        "name": "對手中寶可夢招式後攻擊下降9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18109209,
          "triggers": [
            {
              "on": "afterMove",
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
          "notes": "「以對手為對象的寶可夢招式」：afterMove 的 hitTargets 只有以對手為對象的招式才有目標，對自己和我方的招式不會觸發。"
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1800102291,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102292,
        "x": -2, "y": 3, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800102293,
        "x": -1, "y": 3, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102294,
        "x": -3, "y": 4, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102295,
        "x": -2, "y": 4, "z": -2,
        "name": "污泥炸彈：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 188,
        "value": 3
      },
      {
        "cell": 1800102296,
        "x": -3, "y": 5, "z": -2,
        "name": "污泥炸彈：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 188,
        "value": 3
      },
      {
        "cell": 1800102297,
        "x": -1, "y": 4, "z": -3,
        "name": "污泥炸彈：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 188,
        "value": 3
      },
      {
        "cell": 1800102298,
        "x": -2, "y": 5, "z": -3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1800102299,
        "x": -3, "y": 6, "z": -3,
        "name": "污泥炸彈：對手混亂時威力提升5",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 188,
        "effect": {
          "id": 13011805,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "targetConfused",
              "moveId": 188
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1800102300,
        "x": -1, "y": 5, "z": -4,
        "name": "污泥炸彈：攻擊時命中率３↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 188,
        "effect": {
          "id": 18123009,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 188,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的命中率３階段。"
      },
      {
        "cell": 1800102301,
        "x": -2, "y": 6, "z": -4,
        "name": "我方攻擊混亂中的對手時計量槽↑9",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12022709,
          "triggers": [
            {
              "on": "teamAttackHit",
              "if": "targetConfused",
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
        "desc": "當對手陷入混亂狀態且我方使出招式攻擊成功時，會幫該我方拍組增加１條招式計量槽。"
      },
      {
        "cell": 1800102302,
        "x": 0, "y": 3, "z": -3,
        "name": "嘴巴拉上拉鍊不講真實身分之毒之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 119500,
        "value": 25
      },
      {
        "cell": 1800102303,
        "x": 0, "y": -3, "z": 3,
        "name": "嘴巴拉上拉鍊不講真實身分之毒之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 119500,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 17046901,
        "name": "首次拍組招式後下次傷害防禦",
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。",
        "key": "ex17046901",
        "notes": "專屬幸運餅乾（itemId 540000000124，PotentialLot 60140，只有這一個技能）。讓自己變成下次傷害防禦狀態，只影響我方受到的傷害，未模擬。"
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "ex13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "專屬幸運餅乾（itemId 540000000561，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "key": "ex16010305",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運餅乾（三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強5",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "key": "ex17085605",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ],
        "notes": "專屬幸運餅乾（三選一之一）。"
      }
    ],
    "notes": [
      "分類：Trainer exclusivity 4（特別服裝，scoutMethod 1），category special。體系以 PoMaTools 為準：role 3（tech），exRole 2（support）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。訓練家名稱「聶凱」取自 lsd trainer_name（ch0358），這組沒有服裝括號。",
      "單一形態，沒有超級進化、極巨化、太晶化或超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。",
      "要害攻擊Ｇ＋（我方全體要害率＋２）是 Pokémon 招式、u3 = 2、不消耗計量槽，依 FORMAT.md 歸為道具類招式（group item，只會觸發 afterTrainer）。",
      "魅惑的甜甜香氣是變化招式，效果放在 onUse：降低對手全體閃避率２階段、我方全體下次物理和特殊招式威力增強各＋１、回復自己約 10% HP（healMaxHp）。「讓對手全體陷入畏縮、混亂或束縛中的任一狀態」是三種狀態隨機一種，依「隨機抽選的效果」設定（預設當作沒發生）；「讓對手的目標暫時集中於自己」引擎沒有，未編碼。開放條件「自己使出１次招式時」以 requires: ownMoveUsed 表示。",
      "小心點啊（訓練家招式）：我方場地變成招式計量槽加速狀態（gaugeAccelField）、自己閃避率＋６；「讓自己變成挺住狀態」引擎沒有，未編碼。",
      "拍組招式「嘴巴拉上拉鍊不講真實身分之毒之光線」的「對手畏縮、混亂或束縛時威力提高」沒有倍率數字，依通用規則（未指定的條件式拍組威力）×2，條件用 targetInterference。魅惑的甜甜香氣的隨機狀態依「隨機抽選的效果」設定（預設當作沒發生），預設下要觸發這些條件需在傷害計算器手動設定對手狀態；石盤「對手妨害狀態時拍組招式提升９」（+90%）、「對手混亂時威力提升５」（污泥炸彈 +50%）、「對手束縛時威力提升Ｇ２」（我方全體招式 +20%）依等級 × 10% 估算。",
      "污泥炸彈的中毒 30%、石盤「異常機率提升２」（中毒機率 ×3，沿用 statusChanceMultiplier＝階級＋１的慣例，是推測）、「招式後招式計量槽增加３」（40%）、「招式後招式次數回復２」（30%）都屬於有機率的追加效果，依進階設定「有機率的追加效果」處理（預設當作沒發生）。",
      "被動「我方攻擊畏縮中的對手時賦予物理／特殊增強」「我方攻擊混亂中的對手時計量槽２↑」（及石盤同系列）用 teamAttackHit 加上 targetFlinched／targetConfused 條件，增強給出手的拍組（actingAlly）。",
      "石盤「對手中寶可夢招式後特攻↓９」「對手中寶可夢招式後攻擊下降９」以 afterMove 加 hitTargets 編碼（只有以對手為對象的招式才有目標）；「攻擊時命中率３↓９」污泥炸彈命中降低對手命中率 3 階。",
      "石盤「我方攻擊束縛中的對手時能力↑９」提高的是隨機一項能力，依「隨機抽選的效果」設定（預設當作沒發生）。石盤未編碼：「對手束縛傷害增加２」引擎不模擬束縛持續傷害；「招式後附帶回復９」只影響 HP；「睡眠無效」「中毒無效」以 immune 表示，只影響我方受到的狀態。",
      "專屬幸運技能：「首次拍組招式後下次傷害防禦」（PotentialItem 540000000124，PotentialLot 60140）；「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」（PotentialItem 540000000561，三選一，PotentialLot 707006）；數值依通用規則（等級 × 10%）估算。",
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10358000000.json）核對：體系 tech、EX 體系 support、★5、格子 48 格。首次推出日期核對 PoMaTools 的 _startDate（1749794400000 = 2025-06-13T06:00:00Z）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
