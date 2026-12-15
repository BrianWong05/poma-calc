/* 小悠＆暴飛龍 — 來源：brybry 2.75 遊戲資料表（trainerId 10019000002，初登場 v2.72.0） */
(function (root) {
  const PAIR = {
    "id": "10019000002",
    "releaseDate": "2026-09-01",
    "name": "小悠＆暴飛龍",
    "short": "小悠",
    "mon": "暴飛龍",
    "type": "flying",
    "weak": "ice",
    "role": "field",
    "rarity": 5,
    "exRole": "support",
    "tags": [
      "飛行",
      "豐緣",
      "主角",
      "宇宙中心"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "豐緣",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "主角",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "宇宙中心",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        98,
        175,
        247,
        533,
        597,
        661,
        853
      ],
      "atk": [
        27,
        83,
        137,
        346,
        390,
        434,
        566
      ],
      "def": [
        14,
        36,
        57,
        134,
        150,
        166,
        214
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
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spe": [
        18,
        61,
        100,
        265,
        301,
        337,
        445
      ]
    },
    "moves": [
      {
        "id": 416,
        "name": "終極衝擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "flying",
        "cat": "phys",
        "power": 223,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19600,
        "name": "藍天祈願",
        "desc": "將領域變成藍天領域。（藍天領域會提高飛行屬性的攻擊的威力。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "zone",
            "type": "flying",
            "ex": false
          }
        ]
      },
      {
        "id": 6239,
        "name": "月劍之終極衝擊",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時首次使出此招式攻擊成功時，會降低對手的飛行屬性抵抗１階段。首次使出此招式攻擊成功時，會將領域變成藍天領域。（藍天領域會提高飛行屬性的攻擊的威力。）提高我方全體拍組的下次物理招式威力增強１階段。",
        "group": "buddy",
        "type": "flying",
        "cat": "phys",
        "power": 480,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "allies"
          }
        ],
        "lockedUntilOwnMove": true
      },
      {
        "id": 10197,
        "name": "要快速下降了！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。提高我方的攻擊４階段。提高我方的擊中要害率３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 66600,
      "name": "讓願望振翅高飛之飛行衝擊",
      "desc": "變成超級暴飛龍直到對戰結束。",
      "group": "sync",
      "type": "flying",
      "cat": "phys",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 99050401,
        "name": "翱翔於天空的新月",
        "desc": "一般屬性的招式會變成飛行屬性。當自己使藍天領域生效時，會讓我方場地變成豐緣鬥陣（物理）。當自己使藍天領域生效時，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "selfSetZone",
            "zoneType": "flying",
            "do": [
              {
                "op": "circle",
                "key": "hoenn_phys",
                "name": "豐緣鬥陣（物理）",
                "cat": "phys",
                "tag": "豐緣"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 6239,
            "firstForTrigger": true,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "flying",
                "n": -1
              },
              {
                "op": "zone",
                "type": "flying",
                "ex": false
              }
            ]
          }
        ]
      },
      {
        "id": 18130802,
        "name": "上場時攻擊特攻↓Ｇ２",
        "desc": "上場時，會降低對手全體拍組的攻擊和特攻２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "atk",
                "n": -2
              },
              {
                "op": "stat",
                "who": "opps",
                "stat": "spa",
                "n": -2
              }
            ]
          }
        ]
      },
      {
        "id": 13030101,
        "name": "必中化",
        "desc": "招式必定會命中。",
        "sureHit": true
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1001900200,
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
        "cell": 1001900201,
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
        "cell": 1001900202,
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
        "cell": 1001900203,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1001900204,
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
        "cell": 1001900205,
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
        "cell": 1001900206,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 66600,
        "value": 30,
        "name": "讓願望振翅高飛之飛行衝擊：威力+30"
      },
      {
        "cell": 1001900207,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 66600,
        "value": 30,
        "name": "讓願望振翅高飛之飛行衝擊：威力+30"
      },
      {
        "cell": 1001900208,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 0,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 66600,
        "value": 30,
        "name": "讓願望振翅高飛之飛行衝擊：威力+30"
      },
      {
        "cell": 1001900209,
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
        "cell": 1001900210,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1001900211,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6239,
        "value": 2,
        "name": "月劍之終極衝擊：威力+2"
      },
      {
        "cell": 1001900212,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6239,
        "value": 2,
        "name": "月劍之終極衝擊：威力+2"
      },
      {
        "cell": 1001900213,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時攻擊提升１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊１階段。"
      },
      {
        "cell": 1001900214,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 10197,
        "kind": "passive",
        "name": "要快速下降了！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10197,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10197,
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
        "cell": 1001900215,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6239,
        "value": 2,
        "name": "月劍之終極衝擊：威力+2"
      },
      {
        "cell": 1001900216,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時拍組招式增強５",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 5,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的下次拍組招式威力增強５階段。"
      },
      {
        "cell": 1001900217,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "moveId": 10197,
        "kind": "passive",
        "name": "要快速下降了！：我方中招後賦予物理增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10197,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1001900218,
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
        "cell": 1001900219,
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
        "cell": 1001900220,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1001900221,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 416,
        "value": 2,
        "name": "終極衝擊：威力+2"
      },
      {
        "cell": 1001900222,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 416,
        "value": 2,
        "name": "終極衝擊：威力+2"
      },
      {
        "cell": 1001900223,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 416,
        "value": 2,
        "name": "終極衝擊：威力+2"
      },
      {
        "cell": 1001900224,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -2,
        "z": 5,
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
        "cell": 1001900225,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 19600,
        "kind": "passive",
        "name": "藍天祈願：招式後招式計量槽增加４",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19600,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001900226,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "藍天領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為藍天領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1001900227,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "藍天領域時拍組招式威力提升９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "zone",
                "type": "flying"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為藍天領域時，會提高拍組招式的威力。"
      },
      {
        "cell": 1001900228,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時防禦下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1001900229,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1001900230,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1001900231,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1001900232,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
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
        "cell": 1001900233,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 416,
        "value": 2,
        "name": "終極衝擊：威力+2"
      },
      {
        "cell": 1001900234,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 416,
        "value": 2,
        "name": "終極衝擊：威力+2"
      },
      {
        "cell": 1001900235,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1001900236,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 416,
        "kind": "passive",
        "name": "終極衝擊：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 416,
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
        "cell": 1001900237,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1001900238,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "moveId": 416,
        "kind": "passive",
        "name": "終極衝擊：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 416,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001900239,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1001900240,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1001900241,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1001900242,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6239,
        "value": 2,
        "name": "月劍之終極衝擊：威力+2"
      },
      {
        "cell": 1001900243,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6239,
        "value": 2,
        "name": "月劍之終極衝擊：威力+2"
      },
      {
        "cell": 1001900244,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1001900245,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 6239,
        "kind": "passive",
        "name": "月劍之終極衝擊：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6239,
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
        "cell": 1001900246,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "藍天領域時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為藍天領域時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1001900247,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "藍天領域時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "zone",
                "type": "flying"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為藍天領域時，會提高招式的威力。"
      },
      {
        "cell": 1001900248,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19600,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "moveId": 10197,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1001900249,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 66600,
        "value": 25,
        "name": "讓願望振翅高飛之飛行衝擊：威力+25"
      },
      {
        "cell": 1001900250,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 66600,
        "value": 25,
        "name": "讓願望振翅高飛之飛行衝擊：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "key": "arcLucky12012502"
      },
      {
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "key": "arcLucky16030702"
      }
    ],
    "megaScale": {
      "atk": 120,
      "def": 120,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "variety"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
