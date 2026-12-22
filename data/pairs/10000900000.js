/* 赤紅（冠軍）＆急凍鳥 — 來源：brybry 遊戲資料表（trainerId 10000900000，2026-12-13 取得，首次推出 2023-08-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10000900000",
    "releaseDate": "2023-08-28",
    "name": "赤紅（冠軍）＆急凍鳥",
    "short": "赤紅",
    "mon": "急凍鳥",
    "type": "ice",
    "weak": "rock",
    "role": "strikeS",
    "rarity": 5,
    "category": "master",
    "exRole": "tech",
    "tags": [
      "冰",
      "關都",
      "主角",
      "冠軍",
      "真新鎮"
    ],
    "themeSkills": [
      {"tag": "冰", "type": "ice", "atk": 30},
      {"tag": "關都", "atk": 8},
      {"tag": "主角", "atk": 8},
      {"tag": "冠軍", "atk": 8},
      {"tag": "真新鎮", "atk": 9}
    ],
    "stats": {
      "hp": [
        101,
        179,
        254,
        551,
        615,
        679,
        871
      ],
      "atk": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        11,
        31,
        49,
        126,
        142,
        158,
        206
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        13,
        34,
        52,
        129,
        145,
        161,
        209
      ],
      "spe": [
        11,
        51,
        90,
        244,
        276,
        308,
        404
      ]
    },
    "moves": [
      {
        "id": 59,
        "name": "暴風雪",
        "desc": "當天氣為冰雹時，攻擊必定會命中。有１０％的機率會讓對手陷入冰凍狀態。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 126,
        "acc": 70,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 0.1
          }
        ],
        "sureHitIf": {
          "k": "weather",
          "key": "hail"
        }
      },
      {
        "id": 182,
        "name": "守住",
        "desc": "讓自己變成下次傷害防禦狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "self"
      },
      {
        "id": 6025,
        "name": "冰翼之冰凍光束",
        "desc": "【開放條件】對手的場地上有屬性抵抗降低的寶可夢時【封印條件】對手的場地上變為沒有屬性抵抗降低的寶可夢時無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。讓對手陷入冰凍狀態。",
        "ignoreFoePassiveDR": true,
        "group": "buddy",
        "type": "ice",
        "cat": "spec",
        "power": 150,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 1
          }
        ],
        "requires": {
          "k": "enemyRebuff"
        },
        "requiresLabel": "對手要有屬性抵抗降低",
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。"
      },
      {
        "id": 10009,
        "name": "邁向榮耀的勝算",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的特攻６階段。提高自己的下次特殊招式威力增強２階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "spec",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 97100,
      "name": "席捲寂靜之暴風雪",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 28011301,
        "name": "關都的信念",
        "desc": "提高我方全體拍組的特殊招式威力２０％。減輕我方全體拍組受到特殊招式攻擊時的傷害２５％。當我方隊伍中擁有關都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "關都",
            "cap": 0.5,
            "cat": "spec"
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 99012601,
        "name": "真新的啟程",
        "desc": "招式必定會命中。使出招式攻擊命中時，會提高自己的下次特殊招式威力增強１階段。自己的下次特殊招式威力增強提高得越多，拍組招式的威力就提高得越多。",
        "sureHit": true,
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "power": [{ "scope": "sync", "perBoost": 0.1, "boost": "spec" }],
        "notes": "「下次特殊招式威力增強提高得越多，拍組招式的威力就提高得越多」資料表沒有給倍率，照 PoMaTools：下次特殊招式威力增強每 1 階，拍組招式威力 +10%，沒有上限（perBoost，加算區）。"
      },
      {
        "id": 99012701,
        "name": "閃耀飛舞的白雪",
        "desc": "首次使出招式攻擊成功時，會降低對手的冰屬性抵抗１階段。首次使出以對手為對象的拍組招式成功時，會降低對手的冰屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "ice",
                "n": -1
              }
            ]
          },
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "ice",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 18051501,
        "name": "寶可夢招式及拍組招式擊中要害化",
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000090000,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1000090001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000090002,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1000090003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000090004,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000090005,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1000090006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000090007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1000090008,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 59,
        "value": 3,
        "name": "暴風雪：威力+3"
      },
      {
        "cell": 1000090009,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1000090010,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "moveId": 59,
        "kind": "passive",
        "name": "暴風雪：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 59,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000090011,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 59,
        "value": 3,
        "name": "暴風雪：威力+3"
      },
      {
        "cell": 1000090012,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 59,
        "value": 3,
        "name": "暴風雪：威力+3"
      },
      {
        "cell": 1000090013,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20,
        "name": "特攻+20"
      },
      {
        "cell": 1000090014,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "moveId": 59,
        "kind": "passive",
        "name": "暴風雪：異常機率提升２",
        "effect": {
          "moveId": 59,
          "statusChanceMultiplier": 3,
          "statusFamily": "abnormal",
          "notes": "資料表未提供倍率，沿用本專案「階級＋1」的推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1000090015,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1000090016,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "命中時招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000090017,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1000090018,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1000090019,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "passive",
        "name": "特攻下降無效",
        "effect": {
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1000090020,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000090021,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6025,
        "value": 4,
        "name": "冰翼之冰凍光束：威力+4"
      },
      {
        "cell": 1000090022,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "moveId": 10009,
        "kind": "passive",
        "name": "邁向榮耀的勝算：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10009,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10009,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000090023,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6025,
        "value": 4,
        "name": "冰翼之冰凍光束：威力+4"
      },
      {
        "cell": 1000090024,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊冰凍中的對手時賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "freeze"
              },
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入冰凍狀態且使出招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1000090025,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次拍組招式後場地招式計量槽加速",
        "effect": {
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
        "cell": 1000090026,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "moveId": 10009,
        "kind": "passive",
        "name": "邁向榮耀的勝算：招式後賦予特殊增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10009,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1000090027,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時命中率下降４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的命中率１階段。"
      },
      {
        "cell": 1000090028,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1000090029,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "moveId": 182,
        "kind": "passive",
        "name": "守住：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000090030,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6025,
        "value": 4,
        "name": "冰翼之冰凍光束：威力+4"
      },
      {
        "cell": 1000090031,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6025,
        "value": 4,
        "name": "冰翼之冰凍光束：威力+4"
      },
      {
        "cell": 1000090032,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "無傷上場時挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1000090033,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "依特攻升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1000090034,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6025,
        "value": 4,
        "name": "冰翼之冰凍光束：威力+4"
      },
      {
        "cell": 1000090035,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "moveId": 182,
        "kind": "passive",
        "name": "守住：招式後賦予特殊增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1000090036,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手抵抗↓時拍組招式↑９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetRebuff"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手的屬性抵抗降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1000090037,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "冰雹無效",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1000090038,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1000090039,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1000090040,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 59,
        "value": 3,
        "name": "暴風雪：威力+3"
      },
      {
        "cell": 1000090041,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "冰雹時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1000090042,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "冰雹時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為冰雹時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1000090043,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 59,
        "value": 3,
        "name": "暴風雪：威力+3"
      },
      {
        "cell": 1000090044,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後變成冰雹",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "hail",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將天氣變成冰雹。"
      },
      {
        "cell": 1000090045,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "冰雹時寶可夢招式及拍組招式↑５",
        "effect": {
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.5,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，會提高自己的招式和拍組招式的威力。"
      },
      {
        "cell": 1000090046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 97100,
        "value": 25,
        "name": "席捲寂靜之暴風雪：威力+25"
      },
      {
        "cell": 1000090047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 97100,
        "value": 25,
        "name": "席捲寂靜之暴風雪：威力+25"
      },
      {
        "cell": 1000090048,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "雙子島的原始風景",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "ice",
                  "ex": false
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "zone",
              "key": "ice",
              "sec": 30
            }
          ],
          "notes": "PassiveSkillChild：19063101 首次攻擊成功時領域變成冰柱領域、19025303 冰柱領域時間延長３（30 秒）。"
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）領域變成冰柱領域的瞬間在場上時,會延長冰柱領域的持續時間。"
      },
      {
        "cell": 1000090049,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次拍組招式後計數加速３",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少３次。"
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky13010405"
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "key": "arcLucky13010603"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17047302"
      },
      {
        "id": 99043301,
        "name": "赤紅的無聲鬥志",
        "desc": "自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）擊中對手要害時，會提高當下該攻擊的威力。首次上場時，發動拍組招式所需的行動數會減少１次。",
        "power": [
          {
            "scope": "move",
            "perSyncBuff": 0.1,
            "cap": 0.5
          },
          {
            "scope": "all",
            "value": 0.2,
            "cond": "crit"
          }
        ],
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "key": "arcLucky99043301",
        "notes": "PassiveSkillChild：13086001 氣魄越多招式威力越高（最多 +50%，每個氣魄 +10%，依既有編碼）、13010602 擊中要害時威力提升２、15010101 首次上場時計數加速１。"
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。",
      "暴風雪「當天氣為冰雹時必定命中」以 sureHitIf 表示；冰翼之冰凍光束要有屬性抵抗降低的對手才能使出；無視對手減傷被動的部分用 ignoreFoePassiveDR，避免要害的被動和挺住引擎沒有，未模擬。",
      "真新的啟程「下次特殊招式威力增強提高得越多，拍組招式的威力就提高得越多」資料表沒有給倍率，照 PoMaTools：每 1 階拍組招式威力 +10%，沒有上限（perBoost，見該被動備註）。",
      "雙子島的原始風景的冰柱領域延長 30 秒（子技能 19025303）。",
      "異常機率提升格子的倍率沿用本專案其他拍組既有的「等級＋1」約定（資料表沒有給倍率）。",
      "關都的信念的「減輕我方全體拍組受到特殊招式攻擊時的傷害」不影響輸出，未編碼；冰雹無效、冰雹時ＨＰ回復、無傷上場時挺住等不影響輸出的效果未模擬；石盤保留原始說明。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
