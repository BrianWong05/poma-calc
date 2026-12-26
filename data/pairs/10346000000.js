/* 凰檗＆恰雷姆 — 來源：brybry 遊戲資料表（trainerId 10346000000，初登場 v2.74.0） */
(function (root) {
  const PAIR = {
    "id": "10346000000",
    "releaseDate": "2026-11-12",
    "name": "凰檗＆恰雷姆",
    "short": "凰檗",
    "mon": "恰雷姆",
    "type": "fighting",
    "weak": "flying",
    "role": "strikeS",
    "rarity": 5,
    "category": "pokefairEx",
    "exRole": "field",
    "tags": [
      "格鬥",
      "帕底亞",
      "鍛鍊精壯的身體",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "格鬥", "type": "fighting", "atk": 30},
      {"tag": "帕底亞", "atk": 8},
      {"tag": "鍛鍊精壯的身體", "atk": 9},
      {"tag": "鬥志昂揚", "atk": 9}
    ],
    "stats": {
      "hp": [
        99,
        174,
        246,
        532,
        592,
        652,
        832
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
        16,
        34,
        52,
        118,
        130,
        142,
        178
      ],
      "spa": [
        17,
        73,
        127,
        336,
        380,
        424,
        556
      ],
      "spd": [
        16,
        34,
        52,
        118,
        130,
        142,
        178
      ],
      "spe": [
        16,
        56,
        95,
        249,
        281,
        313,
        409
      ]
    },
    "moves": [
      {
        "id": 428,
        "name": "意念頭錘",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "phys",
        "power": 51,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
          }
        ]
      },
      {
        "id": 19570,
        "name": "拳頭祈願",
        "desc": "將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）",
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
            "op": "zone",
            "type": "fighting"
          }
        ]
      },
      {
        "id": 6245,
        "name": "熾熱靈魂之真氣彈",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】自己的特攻未處於提高狀態時攻擊必定會命中。自己的攻擊提高得越多，威力就越大。降低對手的特防２階段。",
        "group": "buddy",
        "type": "fighting",
        "cat": "spec",
        "power": 280,
        "acc": 0,
        "gauge": 4,
        "uses": 1,
        "target": "opp1",
        "powerByStatStage": "atk",
        "statStageTable": [1, 1.2, 1.4, 1.6, 1.8, 2, 2.2],
        "requiresRaisedStat": "spa",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          }
        ],
        "notes": "開放條件「自己的特攻處於提高狀態時」、封印條件「自己的特攻未處於提高狀態時」用 requiresRaisedStat: spa。「自己的攻擊提高得越多，威力就越大」遊戲資料沒有倍率數字，照 PoMaTools 的公式（使用者 2026-12-20 在 PoMaTools 核對；PasioNavi 的程式 damage.js 也是每階 +20%）：攻擊每提高 1 階威力 +20%（+6 階 ×2.2，statStageTable）。"
      },
      {
        "id": 13460,
        "name": "嘿呀！嘿呀！！",
        "desc": "提高自己的攻擊和特攻４階段。提高自己的擊中要害率３階段。",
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
            "stat": "atk",
            "n": 4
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
        ]
      }
    ],
    "teraMove": {
      "id": 4062,
      "name": "太晶爆發・琥珀",
      "desc": "自己的攻擊提高得越多，威力就越大。降低對手的特防２階段。即使對象為複數，招式的威力也不會降低。",
      "group": "move",
      "type": "fighting",
      "cat": "spec",
      "power": 120,
      "acc": 100,
      "gauge": 3,
      "uses": 0,
      "target": "oppAll",
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "powerByStatStage": "atk",
      "statStageTable": [1, 1.2, 1.4, 1.6, 1.8, 2, 2.2],
      "noSpread": true,
      "onHit": [
        {
          "op": "stat",
          "who": "hitTargets",
          "stat": "spd",
          "n": -2
        }
      ]
    },
    "sync": {
      "id": 200702,
      "name": "讓肌肉動起來的沸騰熱血之太晶爆發",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fighting",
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
        "id": 29030901,
        "name": "帕底亞的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有帕底亞的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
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
        "id": 33010701,
        "name": "首次上場時格鬥屬性拍組太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為格鬥屬性。",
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
        "id": 99051201,
        "name": "來做體操吧！",
        "desc": "當我方使拳頭領域生效時，會提高自己的下次特殊招式威力增強１階段。當我方使拳頭領域生效時，會幫自己的同步招式的使用次數回復 １ 次。",
        "triggers": [
          {
            "on": "teamSetZone",
            "zoneType": "fighting",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 1
              },
              {
                "op": "restoreUse",
                "moveId": 6245,
                "n": 1
              }
            ]
          }
        ],
        "notes": "太晶形態的被動技能：太晶化後取代「首次上場時格鬥屬性拍組太晶化」。「我方」包含自己，自己開的拳頭領域也會觸發。"
      },
      {
        "id": 99051301,
        "name": "向著夕陽，嘿呀！",
        "desc": "當自己使拳頭領域生效時，會讓發動拍組招式所需的行動數減少１次。當自己使拳頭領域生效時，會提高自己的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "selfSetZone",
            "zoneType": "fighting",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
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
      {
        "id": 99051401,
        "name": "戰勝乳酸堆積！",
        "desc": "領域變成拳頭領域的瞬間在場上時，會延長拳頭領域的持續時間。當領域為拳頭領域時，招式計量槽會累積得較快。",
        "extends": [
          {
            "field": "zone",
            "key": "fighting",
            "sec": 30
          }
        ],
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "zone",
              "type": "fighting"
            }
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32023401,
      "name": "熱血沸騰的對戰學",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。",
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
        },
        {
          "on": "afterSync",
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
    "grid": [
      {
        "cell": 1034600000,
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
        "cell": 1034600001,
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
        "cell": 1034600002,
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
        "cell": 1034600003,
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
        "cell": 1034600004,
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
        "cell": 1034600005,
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
        "cell": 1034600006,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "混亂無效",
        "effect": {
          "immune": [
            "confusion"
          ]
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1034600007,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "招式後招式計量槽增加９",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1034600008,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "我方引發拳頭領域時賦予特殊增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "teamSetZone",
              "zoneType": "fighting",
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
        "desc": "當我方使拳頭領域生效時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1034600009,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "束縛無效",
        "effect": {
          "immune": [
            "trap"
          ]
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1034600010,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "寶可夢招式及拍組招式擊中要害化",
        "effect": {
          "alwaysCritScope": "moveAndSync"
        },
        "encoded": true,
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。"
      },
      {
        "cell": 1034600011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "拳頭祈願：首次次數為０時招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 19570,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19570,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當招式的使用次數首次變成０時，會幫該招式的使用次數回復１次。",
        "moveId": 19570
      },
      {
        "cell": 1034600012,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1034600013,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1034600014,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": 1,
        "z": -4,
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
        "cell": 1034600015,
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
        "cell": 1034600016,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6245,
        "value": 4,
        "name": "熾熱靈魂之真氣彈：威力+4"
      },
      {
        "cell": 1034600017,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6245,
        "value": 4,
        "name": "熾熱靈魂之真氣彈：威力+4"
      },
      {
        "cell": 1034600018,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6245,
        "value": 4,
        "name": "熾熱靈魂之真氣彈：威力+4"
      },
      {
        "cell": 1034600019,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "熾熱靈魂之真氣彈：招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6245,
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
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。",
        "moveId": 6245
      },
      {
        "cell": 1034600020,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時特攻提升２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1034600021,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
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
        "cell": 1034600022,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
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
        "cell": 1034600023,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1034600024,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1034600025,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": -1,
        "z": 4,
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
        "cell": 1034600026,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 428,
        "value": 5,
        "name": "意念頭錘：威力+5"
      },
      {
        "cell": 1034600027,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 428,
        "value": 5,
        "name": "意念頭錘：威力+5"
      },
      {
        "cell": 1034600028,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 428,
        "value": 10,
        "name": "意念頭錘：命中率+10"
      },
      {
        "cell": 1034600029,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "意念頭錘：攻擊時賦予束縛９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 428,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入束縛狀態。",
        "moveId": 428
      },
      {
        "cell": 1034600030,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "意念頭錘：招式後招式計量槽增加４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 428,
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
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。",
        "moveId": 428
      },
      {
        "cell": 1034600031,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時攻擊提升２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1034600032,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "意念頭錘：妨害機率提升４",
        "effect": {
          "statusChanceMultiplier": 5,
          "statusFamily": "interference",
          "notes": "依官方效果資料 22010204，成功率變成 5 倍。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。",
        "moveId": 428
      },
      {
        "cell": 1034600033,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1034600034,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1034600035,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6245,
        "value": 4,
        "name": "熾熱靈魂之真氣彈：威力+4"
      },
      {
        "cell": 1034600036,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6245,
        "value": 4,
        "name": "熾熱靈魂之真氣彈：威力+4"
      },
      {
        "cell": 1034600037,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1034600038,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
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
        "cell": 1034600039,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "拳頭祈願：招式後招式計量槽增加４",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19570,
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
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。",
        "moveId": 19570
      },
      {
        "cell": 1034600040,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "拳頭領域時ＨＰ回復１",
        "effect": {
          "notes": "拳頭領域時的自身 HP 回復尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為拳頭領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1034600041,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時能力２↓９",
        "effect": {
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
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1034600042,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時賦予麻痺９",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入麻痺狀態。"
      },
      {
        "cell": 1034600043,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1034600044,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4062,
        "value": 5,
        "name": "太晶爆發・琥珀：威力+5"
      },
      {
        "cell": 1034600045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4062,
        "value": 5,
        "name": "太晶爆發・琥珀：威力+5"
      },
      {
        "cell": 1034600046,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1034600047,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 3,
        "z": 0,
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
        "cell": 1034600048,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "太晶爆發・琥珀：招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4062,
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
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。",
        "moveId": 4062
      },
      {
        "cell": 1034600049,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4062,
        "value": 5,
        "name": "太晶爆發・琥珀：威力+5"
      },
      {
        "cell": 1034600050,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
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
        "cell": 1034600051,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.049999999999999996,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1034600052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200702,
        "value": 25,
        "name": "讓肌肉動起來的沸騰熱血之太晶爆發：威力+25"
      },
      {
        "cell": 1034600053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200702,
        "value": 25,
        "name": "讓肌肉動起來的沸騰熱血之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "dendraSuperPowered5",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "dendraCriticalStrike3",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ]
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "dendraDebutMoveBoost",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ]
      }
    ],
    "notes": [
      "開場即格鬥太晶化。",
      "同步招式（熾熱靈魂之真氣彈 6245）和太晶招式（太晶爆發・琥珀 4062）的依攻擊升幅威力倍率，PoMaTools 和 PasioNavi（damage.js 把兩招都列為每階 +20%）一致：每階 +20%，最多 ×2.2（statStageTable）。",
      "「拳頭領域時ＨＰ回復１」沒有公布回復量，未編碼。隨機下降的能力依「隨機抽選的效果」設定（預設當作沒發生）。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
