/* 米莫莎＆超壞星 — 來源：brybry 2.75 遊戲資料表（trainerId 10336000000，初登場 v2.62.0） */
(function (root) {
  const PAIR = {
    "id": "10336000000",
    "releaseDate": "2025-11-08",
    "name": "米莫莎＆超壞星",
    "short": "米莫莎",
    "mon": "超壞星",
    "type": "poison",
    "weak": "psychic",
    "role": "support",
    "rarity": 5,
    "exRole": "field",
    "tags": [
      "毒",
      "帕底亞",
      "甜點愛好者",
      "大姐姐"
    ],
    "themeSkills": [
      {
        "tag": "毒",
        "hp": 60
      },
      {
        "tag": "帕底亞",
        "hp": 13
      },
      {
        "tag": "甜點愛好者",
        "hp": 15
      },
      {
        "tag": "大姐姐",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        110,
        188,
        263,
        560,
        624,
        688,
        880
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
        20,
        61,
        100,
        254,
        286,
        318,
        414
      ],
      "spa": [
        8,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "spd": [
        20,
        60,
        99,
        242,
        274,
        306,
        402
      ],
      "spe": [
        6,
        42,
        75,
        207,
        235,
        263,
        347
      ]
    },
    "moves": [
      {
        "id": 40,
        "name": "毒針",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "phys",
        "power": 12,
        "acc": 100,
        "gauge": 1,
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
        "id": 623,
        "name": "碉堡",
        "desc": "變成防禦狀態。再次使用此招式時，將會解除防禦狀態。在防禦狀態時，無法做出其他行動。在防禦狀態時，若遭對手使出招式，將會使該招式無效，並且解除防禦狀態。在防禦狀態時，若受到物理招式攻擊，將會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "self",
        "protect": "all",
        "onGuard": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "poison",
            "if": {
              "k": "foeMoveCat",
              "cat": "phys"
            }
          }
        ],
        "notes": "protect all：進入防禦狀態，擋下打到自己的對手物理／特殊寶可夢招式（拍組招式、變化招式擋不下，照 PasioNavi）後解除；擋下物理招式時讓那個對手陷入中毒（onGuard）。防禦中不能做其他行動，再次使用只解除，不耗計量槽和次數。"
      },
      {
        "id": 469,
        "name": "廣域防守",
        "desc": "變成防禦狀態。再次使用此招式時，將會解除防禦狀態。在防禦狀態時，無法做出其他行動。在防禦狀態時，若對手使出以我方全體為對象的招式，將會使該招式無效，並且解除防禦狀態。",
        "group": "move",
        "type": "rock",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 1,
        "target": "self",
        "protect": "spread",
        "notes": "protect spread：進入防禦狀態，只擋以我方全體為對象的對手物理／特殊寶可夢招式，擋下時我方全體都不受這一招影響，之後解除（照 PasioNavi）。防禦中不能做其他行動，再次使用只解除，不耗計量槽和次數。"
      },
      {
        "id": 13360,
        "name": "好好休息別勉強～",
        "desc": "提高我方全體拍組的防禦和特防４階段。提高我方全體拍組的擊中要害率２階段。",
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
            "stat": "def",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 200802,
      "name": "醫務室天使給你好看之太晶爆發",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "poison",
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
        "id": 29030901,
        "name": "帕底亞的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有帕底亞標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "paldeaRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "帕底亞",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ]
      },
      {
        "id": 33010801,
        "name": "首次上場時拍組毒太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為毒屬性。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "tera"
              }
            ]
          }
        ]
      },
      {
        "id": 11016003,
        "name": "隊伍使出拍組招式後ＨＰ回復３",
        "desc": "我方隊伍使出拍組招式後，會回復自己的ＨＰ，約為最大ＨＰ的３０％。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "healMaxHp",
                "percent": 30
              }
            ]
          }
        ]
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      },
      {
        "id": 99035301,
        "name": "毒刺的表演時刻",
        "desc": "藉由防禦狀態使對手的招式無效時，會幫自己的「太晶爆發・紫黃」的使用次數回復１次。",
        "triggers": [
          {
            "on": "protectGuard",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 4047,
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32021301,
      "name": "醫務室天使",
      "desc": "當領域為劇毒領域時，會提高我方全體拍組的招式的威力。首次使出招式攻擊成功時，會將領域變成劇毒領域。（劇毒領域會提高毒屬性的攻擊的威力。）領域變成劇毒領域的瞬間在場上時，會延長劇毒領域的持續時間。",
      "triggers": [
        {
          "on": "afterAttackHit",
          "first": true,
          "do": [
            {
              "op": "zone",
              "type": "poison",
              "ex": false
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "zone",
            "type": "poison"
          }
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "poison",
          "sec": 30
        }
      ]
    },
    "grid": [
      {
        "cell": 1033600000,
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
        "cell": 1033600001,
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
        "cell": 1033600002,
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
        "cell": 1033600003,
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
        "cell": 1033600004,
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
        "cell": 1033600005,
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
        "cell": 1033600006,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": 2,
        "z": -2,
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
        "cell": 1033600007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "防禦成功時防禦４↓Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "protectGuard",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "def",
                  "n": -4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "藉由防禦狀態使對手的招式無效時，會降低對手全體拍組的防禦４階段。"
      },
      {
        "cell": 1033600008,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "隊伍使出拍組招式後廣域防守次數回復９",
        "effect": {
          "triggers": [
            {
              "on": "teamSync",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 469,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "我方隊伍使出拍組招式後，會幫自己的「廣域防守」的使用次數回復１次。"
      },
      {
        "cell": 1033600009,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "毒屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到毒屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1033600010,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "防禦成功時特防４↓Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "protectGuard",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spd",
                  "n": -4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "藉由防禦狀態使對手的招式無效時，會降低對手全體拍組的特防４階段。"
      },
      {
        "cell": 1033600011,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 5,
        "moveId": 623,
        "kind": "passive",
        "name": "碉堡：寶可夢首次使出變化招式時碉堡次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "moveId": 623,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 623,
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會幫自己的「碉堡」的使用次數回復１次。"
      },
      {
        "cell": 1033600012,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1033600013,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1033600014,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1033600015,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1033600016,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 40,
        "value": 4,
        "name": "毒針：威力+4"
      },
      {
        "cell": 1033600017,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 40,
        "value": 4,
        "name": "毒針：威力+4"
      },
      {
        "cell": 1033600018,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 40,
        "value": 4,
        "name": "毒針：威力+4"
      },
      {
        "cell": 1033600019,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 13360,
        "kind": "passive",
        "name": "好好休息別勉強～：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13360,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13360,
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
        "cell": 1033600020,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "防禦成功時賦予物理增強(１)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "protectGuard",
              "do": [
                {
                  "op": "upNext",
                  "cat": "phys",
                  "who": "allies",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "藉由防禦狀態使對手的招式無效時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1033600021,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "moveId": 13360,
        "kind": "passive",
        "name": "好好休息別勉強～：招式後場地招式計量槽加速９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13360,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1033600022,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時攻擊提升Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的攻擊２階段。"
      },
      {
        "cell": 1033600023,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1033600024,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4047,
        "value": 2,
        "name": "太晶爆發・紫黃：威力+2"
      },
      {
        "cell": 1033600025,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1033600026,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1033600027,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4047,
        "value": 2,
        "name": "太晶爆發・紫黃：威力+2"
      },
      {
        "cell": 1033600028,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4047,
        "value": 2,
        "name": "太晶爆發・紫黃：威力+2"
      },
      {
        "cell": 1033600029,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "moveId": 623,
        "kind": "passive",
        "name": "碉堡：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 623,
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
        "cell": 1033600030,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "防禦成功時ＨＰ回復９",
        "effect": {
          "triggers": [
            {
              "on": "protectGuard",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "self",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "藉由防禦狀態使對手的招式無效時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1033600031,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次危機時ＨＰ回復４",
        "effect": {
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
        "cell": 1033600032,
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
        "cell": 1033600033,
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
        "cell": 1033600034,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1033600035,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "特防下降無效",
        "effect": {
          "statImmune": [
            "spd"
          ]
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1033600036,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1033600037,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 40,
        "value": 4,
        "name": "毒針：威力+4"
      },
      {
        "cell": 1033600038,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 40,
        "value": 4,
        "name": "毒針：威力+4"
      },
      {
        "cell": 1033600039,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 40,
        "kind": "passive",
        "name": "毒針：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 40,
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
        "cell": 1033600040,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "防禦成功時賦予特殊增強(１)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "protectGuard",
              "do": [
                {
                  "op": "upNext",
                  "cat": "spec",
                  "who": "allies",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "藉由防禦狀態使對手的招式無效時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1033600041,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "moveId": 40,
        "kind": "passive",
        "name": "毒針：異常機率提升１",
        "effect": {
          "moveId": 40,
          "statusChanceMultiplier": 2,
          "statusFamily": "abnormal",
          "notes": "依官方效果資料 22010101，成功率變成 2 倍。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1033600042,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時特攻提升Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的特攻２階段。"
      },
      {
        "cell": 1033600043,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1033600044,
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
        "cell": 1033600045,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "passive",
        "name": "防禦下降無效",
        "effect": {
          "statImmune": [
            "def"
          ]
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1033600046,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4047,
        "value": 2,
        "name": "太晶爆發・紫黃：威力+2"
      },
      {
        "cell": 1033600047,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "moveId": 469,
        "kind": "passive",
        "name": "廣域防守：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 469,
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
        "cell": 1033600048,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4047,
        "value": 2,
        "name": "太晶爆發・紫黃：威力+2"
      },
      {
        "cell": 1033600049,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "moveId": 4047,
        "kind": "passive",
        "name": "太晶爆發・紫黃：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4047,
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
        "cell": 1033600050,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "防禦成功時計數加速９",
        "effect": {
          "triggers": [
            {
              "on": "protectGuard",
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
        "desc": "藉由防禦狀態使對手的招式無效時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1033600051,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "moveId": 469,
        "kind": "passive",
        "name": "廣域防守：招式後招式次數回復４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 469,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 469,
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1033600052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200802,
        "value": 25,
        "name": "醫務室天使給你好看之太晶爆發：威力+25"
      },
      {
        "cell": 1033600053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200802,
        "value": 25,
        "name": "醫務室天使給你好看之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 19022101,
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。",
        "key": "arcLucky19022101",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ]
      },
      {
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。",
        "key": "arcLucky11011109"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087201"
      },
      {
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
        ],
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "pokefairEx",
    "teraMove": {
      "id": 4047,
      "name": "太晶爆發・紫黃",
      "desc": "除了特定情況之外，只要攻擊命中就必定會擊中要害。自己發動拍組招式所需的行動數會減少１次。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強３階段。",
      "group": "move",
      "type": "poison",
      "cat": "phys",
      "power": 150,
      "acc": 100,
      "gauge": 2,
      "uses": 1,
      "target": "opp1",
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "alwaysCrit": true,
      "onUse": [
        {
          "op": "syncCd",
          "n": -1
        },
        {
          "op": "upNext",
          "n": 3,
          "cat": "phys",
          "who": "allies"
        },
        {
          "op": "upNext",
          "n": 3,
          "cat": "spec",
          "who": "allies"
        }
      ]
    }
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
