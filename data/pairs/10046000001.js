/* 達拉＆鐵面忍者 — 來源：brybry 遊戲資料表（trainerId 10046000001，2026-12-14 取得，首次推出 2023-10-07）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10046000001",
    "releaseDate": "2023-10-07",
    "name": "達拉＆鐵面忍者",
    "short": "達拉",
    "mon": "鐵面忍者",
    "type": "bug",
    "weak": "electric",
    "role": "sprint",
    "exRole": "strikeP",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "蟲",
      "豐緣",
      "對戰設施的強者",
      "知識豐富"
    ],
    "themeSkills": [
      {
        "tag": "蟲",
        "type": "bug",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "豐緣",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "對戰設施的強者",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "知識豐富",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        91,
        160,
        226,
        490,
        546,
        602,
        770
      ],
      "atk": [
        17,
        73,
        127,
        336,
        380,
        424,
        556
      ],
      "def": [
        12,
        34,
        55,
        132,
        148,
        164,
        212
      ],
      "spa": [
        10,
        56,
        98,
        274,
        310,
        346,
        454
      ],
      "spd": [
        12,
        34,
        55,
        132,
        148,
        164,
        212
      ],
      "spe": [
        22,
        88,
        151,
        404,
        456,
        508,
        664
      ]
    },
    "moves": [
      {
        "id": 522,
        "name": "蟲之抵抗",
        "desc": "降低對手的特攻１階段。",
        "group": "move",
        "type": "bug",
        "cat": "spec",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1,
            "chance": 1
          }
        ]
      },
      {
        "id": 19082,
        "name": "要害攻擊＋",
        "desc": "提高自己的擊中要害率２階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2,
            "chance": 1
          }
        ]
      },
      {
        "id": 6037,
        "name": "極速十字剪",
        "desc": "【開放條件】自己的速度提高至最高階段時【封印條件】自己的速度未提高至最高階段時攻擊必定會命中。降低對手的命中率１階段。讓對手陷入混亂狀態。",
        "group": "buddy",
        "type": "bug",
        "cat": "phys",
        "power": 160,
        "acc": 0,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1,
            "chance": 1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 1
          }
        ],
        "requires": {
          "k": "selfStatUp",
          "stat": "spe",
          "n": 6
        },
        "requiresLabel": "自己的速度提高至最高階段時"
      },
      {
        "id": 10469,
        "name": "不錯唷～！",
        "desc": "自己發動拍組招式所需的行動數會減少３次。提高自己的攻擊和閃避率２階段。降低自己的防禦和特防３階段。",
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
            "n": -3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -3,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -3,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 103200,
      "name": "用身心吸收知識之蟲之衝擊",
      "desc": "自己的速度提高得越多，威力就越大。",
      "group": "sync",
      "type": "bug",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerBySpeedStage": true
    },
    "max": null,
    "passives": [
      {
        "id": 18111009,
        "name": "攻擊時速度提升２階段Ｇ９",
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的速度２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 2
              }
            ]
          }
        ]
      },
      {
        "id": 18048309,
        "name": "攻擊時攻擊下降９",
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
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
      {
        "id": 18020501,
        "name": "速度下降無效",
        "desc": "速度不會降低。",
        "statImmune": [
          "spe"
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1004600100,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1004600101,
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
        "cell": 1004600102,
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
        "cell": 1004600103,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1004600104,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1004600105,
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
        "cell": 1004600106,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1004600107,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1004600108,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "moveId": 522,
        "kind": "power",
        "value": 3,
        "name": "蟲之抵抗：威力+3"
      },
      {
        "cell": 1004600109,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "moveId": 522,
        "kind": "power",
        "value": 3,
        "name": "蟲之抵抗：威力+3"
      },
      {
        "cell": 1004600110,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "moveId": 522,
        "kind": "power",
        "value": 3,
        "name": "蟲之抵抗：威力+3"
      },
      {
        "cell": 1004600111,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 522,
        "kind": "passive",
        "name": "蟲之抵抗：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 522,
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
        "cell": 1004600112,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "效果絕佳時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "superEffective"
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1004600113,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手速度下降時拍組招式威力提升５",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatDown",
                "stat": "spe"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手的速度降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1004600114,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時速度下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1004600115,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1004600116,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1004600117,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "moveId": 522,
        "kind": "power",
        "value": 3,
        "name": "蟲之抵抗：威力+3"
      },
      {
        "cell": 1004600118,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "moveId": 522,
        "kind": "power",
        "value": 3,
        "name": "蟲之抵抗：威力+3"
      },
      {
        "cell": 1004600119,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手失敗時招式計量槽↑１",
        "effect": {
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
        "cell": 1004600120,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "混亂中的對手攻擊自身的機率↑５",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "增加對手因陷入混亂狀態而攻擊自身的機率。"
      },
      {
        "cell": 1004600121,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊混亂中的對手時ＨＰ回復１",
        "effect": null,
        "encoded": false,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1004600122,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "招式後要害率提升１",
        "effect": {
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1004600123,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依速度升幅威力提升",
        "effect": {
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
        "cell": 1004600124,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1004600125,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1004600126,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1004600127,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1004600128,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "moveId": 6037,
        "kind": "power",
        "value": 3,
        "name": "極速十字剪：威力+3"
      },
      {
        "cell": 1004600129,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "moveId": 6037,
        "kind": "power",
        "value": 3,
        "name": "極速十字剪：威力+3"
      },
      {
        "cell": 1004600130,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6037,
        "kind": "power",
        "value": 3,
        "name": "極速十字剪：威力+3"
      },
      {
        "cell": 1004600131,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "拍組招式後附帶回復",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1004600132,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1004600133,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時閃避率提升９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1004600134,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "moveId": 10469,
        "kind": "passive",
        "name": "不錯唷～！：招式後速度提升２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10469,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的速度２階段。"
      },
      {
        "cell": 1004600135,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1004600136,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "攻擊下降無效",
        "effect": {
          "statImmune": [
            "atk"
          ]
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1004600137,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1004600138,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1004600139,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1004600140,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1004600141,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 4,
        "z": -3,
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
        "cell": 1004600142,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1004600143,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 19082,
        "kind": "passive",
        "name": "要害攻擊＋：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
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
        "cell": 1004600144,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手攻擊降幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的攻擊降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1004600145,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "moveId": 10469,
        "kind": "passive",
        "name": "不錯唷～！：招式後攻擊提升２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10469,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1004600146,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "moveId": 103200,
        "kind": "power",
        "value": 25,
        "name": "用身心吸收知識之蟲之衝擊：威力+25"
      },
      {
        "cell": 1004600147,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "moveId": 103200,
        "kind": "power",
        "value": 25,
        "name": "用身心吸收知識之蟲之衝擊：威力+25"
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
                "n": 1,
                "chance": 1
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000462，PotentialLot 707007，三選一之一）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000462，PotentialLot 707007，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 速戰型、EX體系 攻擊型（物理）（PoMaTools meta.role／exRole）。首次推出日期 2023-10-07 取自 PoMaTools 的 _startDate（1696658400000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "用身心吸收知識之蟲之衝擊「自己的速度提高得越多，威力就越大」依引擎既有的 powerBySpeedStage 計算。",
      "極速十字剪的開放／封印條件是「自己的速度提高至最高階段」，以 selfStatUp n: 6 表示。",
      "不錯唷～！的「自己發動拍組招式所需的行動數會減少３次」「提高自己的攻擊和閃避率２階段」「降低自己的防禦和特防３階段」依 MoveAndPassiveSkillDigit 的數值編碼；使用次數 1。",
      "「依速度升幅威力提升」「依對手攻擊降幅拍組招式↑」等格子的每階加成，遊戲資料沒有倍率數字，依引擎對這類格子既有的估算：招式威力每階 +5%（最多 +30%）、拍組招式威力每階 +16.7%（最多 +100%）。",
      "「對手速度下降時拍組招式威力提升５」依通用規則：階級 × 10%（+50%）。「效果絕佳時威力提升３」依通用規則 +30%。",
      "石盤未編碼的格子：混亂中的對手攻擊自身機率提升、攻擊混亂中的對手時回復 HP、拍組招式後附帶回復，皆不影響輸出或引擎沒有對應效果；「攻擊時速度下降９」等級 9 僅依文字給的 1 階編碼。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得一種（三選一的塔專用餅乾，PotentialLot 707007）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
