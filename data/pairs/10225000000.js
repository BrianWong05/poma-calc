/* 夥星＆東施喵 — 來源：brybry 2.75 遊戲資料表（trainerId 10225000000，初登場 v2.72.0） */
(function (root) {
  const PAIR = {
    "id": "10225000000",
    "releaseDate": "2026-09-16",
    "name": "夥星＆東施喵",
    "short": "夥星",
    "mon": "東施喵",
    "type": "normal",
    "weak": "fighting",
    "role": "sprint",
    "rarity": 5,
    "category": "variety",
    "exRole": "tech",
    "tags": [
      "一般",
      "神奧",
      "邪惡組織",
      "組隊對戰"
    ],
    "themeSkills": [
      {
        "tag": "一般",
        "type": "normal",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "神奧",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "邪惡組織",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "組隊對戰",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        93,
        166,
        235,
        510,
        570,
        630,
        810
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
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spa": [
        27,
        83,
        137,
        346,
        390,
        434,
        566
      ],
      "spd": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spe": [
        20,
        68,
        113,
        289,
        329,
        369,
        489
      ]
    },
    "moves": [
      {
        "id": 129,
        "name": "高速星星",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "normal",
        "cat": "spec",
        "power": 57,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "notes": "Move 標籤 SureHit：攻擊必定會命中（引擎本來就當作命中）。"
      },
      {
        "id": 19058,
        "name": "ＥＸ速度強化",
        "desc": "提高自己的速度６階段。",
        "group": "item",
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
            "stat": "spe",
            "n": 6
          }
        ]
      },
      {
        "id": 92,
        "name": "劇毒",
        "desc": "讓對手陷入劇毒狀態。",
        "group": "move",
        "type": "poison",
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
            "kind": "toxic"
          }
        ]
      },
      {
        "id": 12259,
        "name": "不可饒恕！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的特攻４階段。提高自己的擊中要害率３階段。讓自己變成附帶回復狀態。",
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
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "「讓自己變成附帶回復狀態」是回復 HP，不影響輸出，未編碼。"
      }
    ],
    "sync": {
      "id": 129700,
      "name": "又強又美麗的幹部之一般光線",
      "desc": "自己的速度提高得越多，威力就越大。",
      "group": "sync",
      "type": "normal",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerBySpeedStage": true
    },
    "max": null,
    "passives": [
      {
        "id": 99050101,
        "name": "厚顏無恥的美麗",
        "desc": "在寶可夢首次使出變化招式時，會讓發動拍組招式所需的行動數減少２次。使出變化招式讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          },
          {
            "on": "afterMove",
            "moveId": 92,
            "if": {
              "k": "inflictedOnTarget",
              "kind": "toxic"
            },
            "do": [
              {
                "op": "status",
                "who": "opps",
                "kind": "toxic"
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：15012002 寶可夢首次使出變化招式時計數加速2、17041109 變化招式賦予異常狀態Ｇ９。「變化招式賦予異常狀態」只有劇毒會讓對手陷入異常狀態，所以編成劇毒成功讓目標新陷入劇毒時，才向其他對手擴散；「寶可夢首次使出變化招式」只算引擎裡的寶可夢變化招式（劇毒），ＥＸ速度強化在引擎裡算道具類招式，不會觸發。"
      },
      {
        "id": 18106609,
        "name": "攻擊中毒中的對手時能力下降２階段９",
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "poison"
            },
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": -2
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 13025103,
        "name": "對手中毒時拍組招式↑Ｇ３",
        "desc": "當攻擊對象陷入中毒或劇毒狀態時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.3,
            "cond": {
              "k": "targetStatusKind",
              "kind": "poison"
            },
            "who": "allies"
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1022500000,
        "x": -1, "y": 1, "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022500001,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022500002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022500003,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022500004,
        "x": 1, "y": 0, "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022500005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022500006,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022500007,
        "x": 3, "y": -1, "z": -2,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": null,
          "immune": [
            "poison",
            "toxic"
          ]
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1022500008,
        "x": 2, "y": 0, "z": -2,
        "name": "高速星星：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 129,
        "value": 2
      },
      {
        "cell": 1022500009,
        "x": 1, "y": 1, "z": -2,
        "name": "高速星星：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 129,
        "value": 2
      },
      {
        "cell": 1022500010,
        "x": 3, "y": 0, "z": -3,
        "name": "高速星星：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 129,
        "value": 2
      },
      {
        "cell": 1022500011,
        "x": 2, "y": 1, "z": -3,
        "name": "不可饒恕！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "moveId": 12259,
        "kind": "passive",
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12259,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12259,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1022500012,
        "x": 1, "y": 2, "z": -3,
        "name": "高速星星：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "moveId": 129,
        "kind": "passive",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 129,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1022500013,
        "x": 3, "y": 1, "z": -4,
        "name": "依速度升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012301,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1022500014,
        "x": 2, "y": 2, "z": -4,
        "name": "不可饒恕！：招式後特攻提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "moveId": 12259,
        "kind": "passive",
        "effect": {
          "id": 18044002,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12259,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1022500015,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022500016,
        "x": -3, "y": 1, "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022500017,
        "x": -2, "y": 0, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022500018,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022500019,
        "x": -3, "y": 0, "z": 3,
        "name": "對手中毒時威力↑３",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13012703,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1022500020,
        "x": -2, "y": -1, "z": 3,
        "name": "劇毒：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "moveId": 92,
        "kind": "passive",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 92,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1022500021,
        "x": -1, "y": -2, "z": 3,
        "name": "火屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010201,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到火屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1022500022,
        "x": -3, "y": -1, "z": 4,
        "name": "攻擊時特防下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1022500023,
        "x": -2, "y": -2, "z": 4,
        "name": "對手特防↓時拍組招式↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16018109,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatDown",
                "stat": "spd"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手的特防降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1022500024,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022500025,
        "x": 2, "y": -3, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022500026,
        "x": 3, "y": -4, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022500027,
        "x": 1, "y": -3, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022500028,
        "x": 2, "y": -4, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022500029,
        "x": 3, "y": -5, "z": 2,
        "name": "混亂無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": null,
          "immune": [
            "confusion"
          ]
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1022500030,
        "x": 1, "y": -4, "z": 3,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1022500031,
        "x": 2, "y": -5, "z": 3,
        "name": "劇毒：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 92,
        "value": 10
      },
      {
        "cell": 1022500032,
        "x": 3, "y": -6, "z": 3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1022500033,
        "x": 1, "y": -5, "z": 4,
        "name": "不可饒恕！：招式後閃避率提升４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "moveId": 12259,
        "kind": "passive",
        "effect": {
          "id": 18046804,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12259,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的閃避率４階段。"
      },
      {
        "cell": 1022500034,
        "x": 2, "y": -6, "z": 4,
        "name": "攻擊時能力下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18041609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1022500035,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022500036,
        "x": -2, "y": 3, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022500037,
        "x": -3, "y": 4, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022500038,
        "x": -1, "y": 3, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022500039,
        "x": -2, "y": 4, "z": -2,
        "name": "高速星星：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 129,
        "value": 2
      },
      {
        "cell": 1022500040,
        "x": -3, "y": 5, "z": -2,
        "name": "高速星星：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 129,
        "value": 2
      },
      {
        "cell": 1022500041,
        "x": -1, "y": 4, "z": -3,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1022500042,
        "x": -2, "y": 5, "z": -3,
        "name": "對手中毒傷害增加２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050302,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的中毒及劇毒傷害。"
      },
      {
        "cell": 1022500043,
        "x": -3, "y": 6, "z": -3,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1022500044,
        "x": -1, "y": 5, "z": -4,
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
        "cell": 1022500045,
        "x": -2, "y": 6, "z": -4,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18050901,
          "critStage": [
            {
              "scope": "sync",
              "n": 1
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1022500046,
        "x": 0, "y": 3, "z": -3,
        "name": "又強又美麗的幹部之一般光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 129700,
        "value": 25
      },
      {
        "cell": 1022500047,
        "x": 0, "y": -3, "z": 3,
        "name": "又強又美麗的幹部之一般光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 129700,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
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
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          },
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
        ],
        "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速1。"
      }
    ],
    "notes": [
      "厚顏無恥的美麗：「寶可夢首次使出變化招式時」只算引擎裡的寶可夢變化招式（劇毒）；ＥＸ速度強化在引擎裡是道具類招式（Move.user 為寶可夢、u3=2），不會觸發。劇毒命中時對手全體拍組一起陷入劇毒（子被動 17041109 變化招式賦予異常狀態Ｇ９）。",
      "攻擊中毒中的對手時能力下降２階段９、攻擊時能力下降９：降低對手的是隨機一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "不可饒恕！的「附帶回復狀態」、被動「對手中毒傷害增加２」（增加中毒傷害）和石盤「火屬性防守」都不影響輸出，未編碼。",
      "「依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%。又強又美麗的幹部之一般光線「自己的速度提高得越多，威力就越大」：引擎以速度每提高１階段的比例計算，倍率不在遊戲資料裡。",
      "石盤 13060202／12020103 等有機率的效果依設定當作沒發生或發生。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
