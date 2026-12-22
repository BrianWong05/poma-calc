/* 卡奇＆風速狗 — 來源：brybry 遊戲資料表（trainerId 10149000001，2026-12-14 取得，首次推出 2023-07-21）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10149000001",
    "releaseDate": "2023-07-21",
    "name": "卡奇＆風速狗",
    "short": "卡奇",
    "mon": "風速狗",
    "type": "fire",
    "weak": "rock",
    "role": "tech",
    "rarity": 5,
    "category": "variety",
    "exRole": null,
    "tags": [
      "火",
      "阿羅拉",
      "給予考驗之人",
      "鍛鍊精壯的身體",
      "表演家"
    ],
    "themeSkills": [
      {"tag":"火","hp":24,"type":"fire","atk":24},
      {"tag":"阿羅拉","hp":7,"atk":4},
      {"tag":"給予考驗之人","hp":7,"atk":4},
      {"tag":"鍛鍊精壯的身體","hp":8,"atk":5},
      {"tag":"表演家","hp":8,"atk":5}
    ],
    "stats": {
      "hp": [
        110,
        189,
        264,
        561,
        625,
        689,
        881
      ],
      "atk": [
        15,
        65,
        113,
        300,
        340,
        380,
        500
      ],
      "def": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spa": [
        15,
        65,
        113,
        300,
        340,
        380,
        500
      ],
      "spd": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ]
    },
    "moves": [
      {
        "id": 52,
        "name": "火花",
        "desc": "有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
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
            "kind": "burn",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 261,
        "name": "鬼火",
        "desc": "讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn"
          }
        ]
      },
      {
        "id": 83,
        "name": "火焰旋渦",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 38,
        "acc": 85,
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
        "id": 11499,
        "name": "過來吧！",
        "desc": "提高自己的特攻４階段。提高自己的命中率和擊中要害率２階段。",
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
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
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
      "id": 50202,
      "name": "一起徹夜跳舞之超強極限爆焰彈",
      "desc": "當對手陷入灼傷狀態時，威力會提高。",
      "type": "fire",
      "cat": "spec",
      "power": 200,
      "powerIf": [
        {
          "cond": {
            "k": "targetStatusKind",
            "kind": "burn"
          },
          "mult": 2,
          "label": "對手灼傷"
        }
      ],
      "notes": "「當對手陷入灼傷狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 23010601,
        "name": "寶可夢招式全體化",
        "desc": "當使出對象為自己或１隻寶可夢的寶可夢招式成功時，該招式的對象會變成全體。受到此被動技能效果影響的招式，即使對象為複數，招式的威力與追加效果的成功率也不會降低。",
        "targetsAllScope": "move"
      },
      {
        "id": 18108809,
        "name": "攻擊灼傷中的對手時特攻下降９",
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的特攻１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "burn"
            },
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 18108909,
        "name": "攻擊束縛中的對手時特防下降９",
        "desc": "當對手陷入束縛狀態且使出招式攻擊成功時，會降低對手的特防１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "trap"
            },
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1014900100,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014900101,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1014900102,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014900103,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1014900104,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014900105,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014900106,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1014900107,
        "x": 2, "y": 1, "z": -3,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1014900108,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014900109,
        "x": 3, "y": 1, "z": -4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014900110,
        "x": 2, "y": 2, "z": -4,
        "name": "火花：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 52,
        "value": 4
      },
      {
        "cell": 1014900111,
        "x": 1, "y": 3, "z": -4,
        "name": "火花：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 52,
        "value": 4
      },
      {
        "cell": 1014900112,
        "x": 3, "y": 2, "z": -5,
        "name": "火花：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 52,
        "value": 4
      },
      {
        "cell": 1014900113,
        "x": 2, "y": 3, "z": -5,
        "name": "火花：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 52,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 52,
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
        "cell": 1014900114,
        "x": 1, "y": 4, "z": -5,
        "name": "攻擊灼傷中的對手時攻擊下降９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18109609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "burn"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1014900115,
        "x": 3, "y": 3, "z": -6,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1014900116,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "依對手能力降幅拍組招式威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014201,
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.067,
              "cap": 1.2,
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料 16014201：把這個目標對手所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）降低的階數加總，每階 +6.7%，最多 +120%；上升的不算。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1014900117,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014900118,
        "x": -3, "y": 1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014900119,
        "x": -2, "y": 0, "z": 2,
        "name": "火花：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 52,
        "value": 4
      },
      {
        "cell": 1014900120,
        "x": -3, "y": 0, "z": 3,
        "name": "鬼火：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 261,
        "value": 10
      },
      {
        "cell": 1014900121,
        "x": -1, "y": -1, "z": 2,
        "name": "火花：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 52,
        "value": 4
      },
      {
        "cell": 1014900122,
        "x": -2, "y": -1, "z": 3,
        "name": "鬼火：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 261,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 261,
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
        "cell": 1014900123,
        "x": -3, "y": -1, "z": 4,
        "name": "對手灼傷傷害提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050102,
          "notes": "增加灼傷持續傷害，不在引擎模擬範圍內，未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的灼傷傷害。"
      },
      {
        "cell": 1014900124,
        "x": -1, "y": -2, "z": 3,
        "name": "招式後招式計量槽增加９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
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
        "cell": 1014900125,
        "x": -2, "y": -2, "z": 4,
        "name": "上場時攻擊下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18040102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的攻擊２階段。"
      },
      {
        "cell": 1014900126,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014900127,
        "x": 3, "y": -2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014900128,
        "x": 2, "y": -2, "z": 0,
        "name": "火焰旋渦：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 83,
        "value": 3
      },
      {
        "cell": 1014900129,
        "x": 1, "y": -2, "z": 1,
        "name": "火焰旋渦：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 83,
        "value": 3
      },
      {
        "cell": 1014900130,
        "x": 3, "y": -3, "z": 0,
        "name": "過來吧！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11499,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11499,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11499,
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
        "cell": 1014900131,
        "x": 2, "y": -3, "z": 1,
        "name": "對手束縛時威力提升３",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13012803,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              }
            }
          ],
          "notes": "等級 3 → 招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1014900132,
        "x": 1, "y": -3, "z": 2,
        "name": "過來吧！：招式後計數加速９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11499,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11499,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1014900133,
        "x": 3, "y": -4, "z": 1,
        "name": "對手束縛傷害增加５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050205,
          "notes": "增加束縛持續傷害，不在引擎模擬範圍內，未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的束縛傷害。"
      },
      {
        "cell": 1014900134,
        "x": 2, "y": -4, "z": 2,
        "name": "拍組招式後附帶回復Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17043301,
          "notes": "拍組招式後讓我方全體附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1014900135,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1014900136,
        "x": -2, "y": 3, "z": -1,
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
        "cell": 1014900137,
        "x": -1, "y": 3, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014900138,
        "x": -3, "y": 4, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1014900139,
        "x": -2, "y": 4, "z": -2,
        "name": "火焰旋渦：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 83,
        "value": 3
      },
      {
        "cell": 1014900140,
        "x": -3, "y": 5, "z": -2,
        "name": "火焰旋渦：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 83,
        "value": 3
      },
      {
        "cell": 1014900141,
        "x": -1, "y": 4, "z": -3,
        "name": "火焰旋渦：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 83,
        "value": 3
      },
      {
        "cell": 1014900142,
        "x": -2, "y": 5, "z": -3,
        "name": "火焰旋渦：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 83,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 83,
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
        "cell": 1014900143,
        "x": -3, "y": 6, "z": -3,
        "name": "火焰旋渦：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 83,
        "value": 10
      },
      {
        "cell": 1014900144,
        "x": -1, "y": 5, "z": -4,
        "name": "攻擊束縛中的對手時速度下降９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18109709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "trap"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態且使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1014900145,
        "x": -2, "y": 6, "z": -4,
        "name": "對手妨害狀態時拍組招式提升５",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014505,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "targetInterference"
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛時拍組招式威力 +50%（階級 5 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1014900146,
        "x": 0, "y": 3, "z": -3,
        "name": "一起徹夜跳舞之超強極限爆焰彈：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 50202,
        "value": 25
      },
      {
        "cell": 1014900147,
        "x": 0, "y": -3, "z": 3,
        "name": "一起徹夜跳舞之超強極限爆焰彈：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 50202,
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
        ]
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
        ]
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
                "who": "self",
                "cat": "sync",
                "n": 5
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
      "「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」為專屬幸運技能（itemId 540000000429，三選一）。",
      "被動「寶可夢招式全體化」以 targetsAllScope: move 編碼：火花、鬼火、火焰旋渦在遊戲資料裡是單體，會被改成全體且威力與追加效果成功率不降低；招式本身仍記為單體。",
      "一起徹夜跳舞之超強極限爆焰彈「當對手陷入灼傷狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）估算。",
      "石盤「依對手能力降幅拍組招式威力提升」依官方效果資料 16014201：每階 +6.7%，最多 +120%；「對手妨害狀態時拍組招式提升５」依既有拍組的寫法編碼為拍組招式 +50%。",
      "石盤「對手灼傷傷害提升２」「對手束縛傷害增加５」為持續傷害，「拍組招式後附帶回復Ｇ」為回復 HP，不影響輸出，未編碼；「灼傷無效」「束縛無效」用引擎的 immune 表示。",
      "石盤「招式後招式計量槽增加９」不限招式：寶可夢招式、訓練家招式和道具成功後計量槽 +1（afterMoveOrTrainer，９階為 100％）。",
      "有機率的效果（火花的灼傷 10％、石盤的計量槽增加與次數回復）依「有機率的追加效果」設定。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
