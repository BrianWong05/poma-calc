/* 八朔＆戟脊龍 — 來源：brybry 2.75 遊戲資料表（trainerId 10335000000，初登場 v2.64.0） */
(function (root) {
  const PAIR = {
    "id": "10335000000",
    "releaseDate": "2026-01-16",
    "name": "八朔＆戟脊龍",
    "short": "八朔",
    "mon": "戟脊龍",
    "type": "dragon",
    "weak": "fighting",
    "role": "field",
    "rarity": 5,
    "exRole": "strikeP",
    "tags": [
      "龍",
      "帕底亞",
      "四天王",
      "披風",
      "老手"
    ],
    "themeSkills": [
      {
        "tag": "龍",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "四天王",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "披風",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "老手",
        "hp": 8,
        "spe": 8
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
        21,
        69,
        114,
        290,
        330,
        370,
        490
      ],
      "def": [
        16,
        41,
        65,
        153,
        173,
        193,
        253
      ],
      "spa": [
        14,
        48,
        81,
        213,
        241,
        269,
        353
      ],
      "spd": [
        15,
        40,
        64,
        152,
        172,
        192,
        252
      ],
      "spe": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ]
    },
    "moves": [
      {
        "id": 784,
        "name": "廣域破壞",
        "desc": "降低對手的攻擊１階段。",
        "group": "move",
        "type": "dragon",
        "cat": "phys",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1,
            "chance": 1
          }
        ]
      },
      {
        "id": 43,
        "name": "瞪眼",
        "desc": "降低對手的防禦１階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 1
          }
        ]
      },
      {
        "id": 6167,
        "name": "巨劍突擊・頂",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。即使對象為複數，招式的威力也不會降低。讓自己變成挺住狀態。讓自己陷入物理招式爆擊狀態和特殊招式爆擊狀態。首次使出此招式攻擊成功時，視目標對手的能力降低的程度，使自己發動拍組招式所需的行動數減少０～４的任一次數。",
        "group": "buddy",
        "type": "dragon",
        "cat": "phys",
        "power": 350,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式",
        "notes": "挺住、自身爆擊狀態及依降階數縮短倒數尚未模擬。"
      },
      {
        "id": 13350,
        "name": "預備，龍龍龍！",
        "desc": "將領域變成ＥＸ龍之領域。（ＥＸ龍之領域會提高龍屬性的攻擊的威力。）讓我方變成下次計量槽消耗０狀態。提高我方的下次物理招式威力增強３階段。",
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
            "op": "zone",
            "type": "dragon",
            "ex": true
          },
          {
            "op": "freeNext",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "n": 3,
            "cat": "phys",
            "who": "allyTarget"
          }
        ]
      }
    ],
    "sync": {
      "id": 119900,
      "name": "咆哮巨龍之巨劍突擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dragon",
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
        "id": 99037201,
        "name": "堅守最終堡壘之龍",
        "desc": "我方全體拍組不會陷入灼傷狀態。上場時，會提高自己的攻擊４階段。上場時，會提高自己的擊中要害率３階段。",
        "teamImmune": ["burn"],
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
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
        ]
      },
      {
        "id": 18126509,
        "name": "對手中招後同一能力２↓９",
        "desc": "當以對手為對象的招式成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。（當對象為複數的招式成功時，會降低該對象全體的相同能力。）",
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
                "n": -2,
                "sameStat": true
              }
            ]
          },
          {
            "on": "afterMove",
            "cat": "status",
            "requireHit": true,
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
                "n": -2,
                "sameStat": true
              }
            ]
          },
          {
            "on": "afterSync",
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
                "n": -2,
                "sameStat": true
              }
            ]
          },
          {
            "on": "afterMax",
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
                "n": -2,
                "sameStat": true
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。變化招式（瞪眼）也算。"
      },
      {
        "id": 18114601,
        "name": "對手首次中拍組招式後能力下降２倍",
        "desc": "首次使出以對手為對象的拍組招式成功時，當對手的能力處於降低狀態，還會再讓該能力降低的幅度變成２倍。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "doubleStages",
                "who": "hitTargets"
              }
            ]
          }
        ],
        "notes": "只加倍攻擊、防禦、特攻、特防、速度、命中率、閃避率中已經降低的能力（最多 −6）。同一次拍組招式還有其他降低能力的被動時，依被動順序先降低再加倍（推測）。"
      }
    ],
    "saPassive": {
      "id": 32021501,
      "name": "咆哮吧巨龍",
      "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。當領域為龍之領域時，會提高我方全體拍組的招式的威力。上場時，會降低對手全體拍組的防禦３階段。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "stat",
              "who": "opps",
              "stat": "def",
              "n": -3
            }
          ]
        },
        {
          "on": "afterTrainer",
          "firstForTrigger": true,
          "do": [
            {
              "op": "syncCd",
              "n": -1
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
            "type": "dragon"
          }
        }
      ]
    },
    "grid": [
      {
        "cell": 1033500000,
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
        "cell": 1033500001,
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
        "cell": 1033500002,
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
        "cell": 1033500003,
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
        "cell": 1033500004,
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
        "cell": 1033500005,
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
        "cell": 1033500006,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為龍之領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1033500007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "moveId": 784,
        "kind": "passive",
        "name": "廣域破壞：攻擊時賦予１種妨害狀態９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 784,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "randomKind": [
                    "flinch",
                    "confusion",
                    "trap"
                  ]
                }
              ]
            }
          ],
          "notes": "「畏縮、混亂或束縛中的任一狀態」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入畏縮、混亂或束縛中的任一狀態。"
      },
      {
        "cell": 1033500008,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -5,
        "z": 5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "龍之領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "dragon",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成龍之領域的瞬間在場上時，會延長龍之領域的持續時間。"
      },
      {
        "cell": 1033500009,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時妨害狀態無效",
        "effect": {
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": { "k": "zone", "type": "dragon" }
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，不會陷入畏縮、混亂或束縛狀態。"
      },
      {
        "cell": 1033500010,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 4,
        "moveId": 43,
        "kind": "passive",
        "name": "瞪眼：寶可夢出招後賦予拍組招式增強(１)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 43,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "sync",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的下次拍組招式威力增強１階段。"
      },
      {
        "cell": 1033500011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 5,
        "moveId": 6167,
        "kind": "passive",
        "name": "巨劍突擊・頂：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6167,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 6167,
                  "n": 1,
                  "chance": 1
                }
              ],
              "firstMoveUse": true
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1033500012,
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
        "cell": 1033500013,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 784,
        "value": 4,
        "name": "廣域破壞：威力+4"
      },
      {
        "cell": 1033500014,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1033500015,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 784,
        "value": 4,
        "name": "廣域破壞：威力+4"
      },
      {
        "cell": 1033500016,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "moveId": 784,
        "kind": "passive",
        "name": "廣域破壞：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 784,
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
        "cell": 1033500017,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 43,
        "kind": "passive",
        "name": "瞪眼：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 43,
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
        "cell": 1033500018,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "effect": {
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
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1033500019,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時攻擊下降Ｇ３",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的攻擊３階段。"
      },
      {
        "cell": 1033500020,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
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
        "cell": 1033500021,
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
        "cell": 1033500022,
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
        "cell": 1033500023,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1033500024,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1033500025,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 784,
        "value": 4,
        "name": "廣域破壞：威力+4"
      },
      {
        "cell": 1033500026,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 784,
        "value": 4,
        "name": "廣域破壞：威力+4"
      },
      {
        "cell": 1033500027,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 784,
        "value": 4,
        "name": "廣域破壞：威力+4"
      },
      {
        "cell": 1033500028,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 13350,
        "kind": "passive",
        "name": "預備，龍龍龍！：我方中招後下次效果絕佳威力↑９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13350,
              "do": [
                {
                  "op": "seNext",
                  "who": "allyTarget"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會讓受到該招式效果影響的我方拍組變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1033500029,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1033500030,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "moveId": 13350,
        "kind": "passive",
        "name": "預備，龍龍龍！：我方中招後下次傷害防禦９",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會讓受到該招式效果影響的我方拍組變成下次傷害防禦狀態。"
      },
      {
        "cell": 1033500031,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手能力降幅拍組招式威力提升",
        "effect": {
          "power": [{ "scope": "sync", "perTotalStage": 0.06666666666666667, "cap": 1.2, "target": "enemy" }],
          "notes": "遊戲資料沒有倍率數字。每階 +6.67%、上限 +120%（降低 18 階）是兩個來源一致的估值：Bulbapedia 的 Power Play 技能頁摘要（尚未直接核對原頁），和 PoMaTools 網頁程式碼裡拍組招式「所有能力加總」的倍率表。把這個目標對手所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）降低的階數加總，上升的不算。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1033500032,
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
        "cell": 1033500033,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1033500034,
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
        "cell": 1033500035,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1033500036,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6167,
        "value": 3,
        "name": "巨劍突擊・頂：威力+3"
      },
      {
        "cell": 1033500037,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6167,
        "value": 3,
        "name": "巨劍突擊・頂：威力+3"
      },
      {
        "cell": 1033500038,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "moveId": 6167,
        "kind": "passive",
        "name": "巨劍突擊・頂：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6167,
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
        "cell": 1033500039,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "無傷上場時附帶回復",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1033500040,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1033500041,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1033500042,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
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
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1033500043,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1033500044,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1033500045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6167,
        "value": 3,
        "name": "巨劍突擊・頂：威力+3"
      },
      {
        "cell": 1033500046,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6167,
        "value": 3,
        "name": "巨劍突擊・頂：威力+3"
      },
      {
        "cell": 1033500047,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6167,
        "value": 3,
        "name": "巨劍突擊・頂：威力+3"
      },
      {
        "cell": 1033500048,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "dragon"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1033500049,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為龍之領域時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1033500050,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後賦予物理增強(２)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "phys",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高我方全體拍組的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1033500051,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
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
        "cell": 1033500052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 119900,
        "value": 25,
        "name": "咆哮巨龍之巨劍突擊：威力+25"
      },
      {
        "cell": 1033500053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 119900,
        "value": 25,
        "name": "咆哮巨龍之巨劍突擊：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "key": "arcLucky12012502",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ]
      },
      {
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "key": "arcLucky16030702",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ]
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "pokefairEx"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
