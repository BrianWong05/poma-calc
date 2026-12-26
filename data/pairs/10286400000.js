/* 小春（2026週年慶）＆厄鬼椪（碧草面具） — 來源：brybry 遊戲資料表（trainerId 10286400000，初登場 v2.66.0） */
(function (root) {
  const PAIR = {
    "id": "10286400000",
    "releaseDate": "2026-02-28",
    "name": "小春（2026週年慶）＆厄鬼椪（碧草面具）",
    "short": "小春（2026週年慶）",
    "mon": "厄鬼椪（碧草面具）",
    "type": "grass",
    "weak": "fire",
    "role": "strikeP",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "support",
    "tags": [
      "草",
      "帕底亞",
      "主角",
      "季節服裝",
      "知識豐富"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "atk": 30,
        "type": "grass"
      },
      {
        "tag": "帕底亞",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "知識豐富",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        105,
        183,
        258,
        555,
        619,
        683,
        875
      ],
      "atk": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        13,
        31,
        49,
        115,
        127,
        139,
        175
      ],
      "spa": [
        11,
        48,
        84,
        227,
        255,
        283,
        367
      ],
      "spd": [
        14,
        34,
        52,
        129,
        145,
        161,
        209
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
        "id": 904,
        "name": "棘藤棒",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 128,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 580,
        "name": "青草場地",
        "desc": "將場地變成青草場地。",
        "group": "move",
        "type": "grass",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "grass",
            "ex": false
          }
        ]
      },
      {
        "id": 6183,
        "name": "蒼翠萬頃之棘藤棒",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。即使對象為複數，招式的威力也不會降低。自己的草屬性抵抗提高得越多，威力就越大。首次使出此招式攻擊成功時，會讓自己發動拍組招式所需的行動數減少３次。提高自己的草屬性抵抗１階段。",
        "group": "buddy",
        "type": "grass",
        "cat": "phys",
        "power": 100,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "alwaysCrit": true,
        "noSpread": true,
        "onHit": [
          {
            "op": "resistance",
            "type": "grass",
            "n": 1
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式",
        "powerByResistance": "grass",
        "onFirstHit": [
          {
            "op": "syncCd",
            "n": -3
          }
        ]
      },
      {
        "id": 12864,
        "name": "欣欣向榮吧，綠面具！",
        "desc": "將場地變成青草場地。提高自己的攻擊６階段。提高自己的下次物理招式威力增強２階段。",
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
            "op": "terrain",
            "type": "grass",
            "ex": false
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 6
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "phys",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 200503,
      "name": "流傳鄉里的碧之假面之太晶爆發",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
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
        "id": 28040901,
        "name": "帕底亞的頑皮好奇心",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "帕底亞",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 33011901,
        "name": "首次拍組招式時草屬性拍組太晶化",
        "desc": "首次使出拍組招式時，會讓自己拍組太晶化，太晶屬性為草屬性。",
        "triggers": [
          {
            "on": "beforeSync",
            "first": true,
            "do": [
              {
                "op": "tera"
              }
            ]
          }
        ]
      },
      {
        "id": 99039301,
        "name": "來吧！慶典時間到！",
        "desc": "我方隊伍使出拍組招式後，會幫自己的同步招式的使用次數回復１次。我方隊伍使出拍組招式後，會減少自己的「青草場地」的使用次數１次並發揮下列所有效果。讓發動拍組招式所需的行動數減少３次。將場地變成青草場地。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 6183,
                "n": 1
              },
              {
                "op": "spendUse",
                "moveId": 580,
                "effects": [
                  {
                    "op": "syncCd",
                    "n": -3
                  },
                  {
                    "op": "terrain",
                    "type": "grass",
                    "ex": false
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": 17092101,
        "name": "我方攻擊時自身物理增強１／拍組招式增強２",
        "desc": "當我方使出招式攻擊成功時，會提高自己的下次物理招式威力增強１階段。當我方使出招式攻擊成功時，會提高自己的下次拍組招式威力增強２階段。",
        "triggers": [
          {
            "on": "teamAttackHit",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 23012301,
        "name": "拍組太晶化中５種能力↑１",
        "desc": "拍組太晶化時，攻擊、防禦、特攻、特防和速度會變成１．１倍。",
        "notCounted": "防禦和特防變成１．１倍：不計算我方受到的傷害。",
        "notes": "由 teraScale 套用：太晶化不改基礎能力值，×1.1 乘在加總後的攻擊、特攻和速度上。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1028640000,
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
        "cell": 1028640001,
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
        "cell": 1028640002,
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
        "cell": 1028640003,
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
        "cell": 1028640004,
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
        "cell": 1028640005,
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
        "cell": 1028640006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "moveId": 4051,
        "kind": "passive",
        "name": "太晶爆發・碧玉：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "firstMoveUse": true,
              "requireHit": true,
              "moveId": 4051,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 4051,
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028640007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "碧草面具潛藏的力量",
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
                },
                {
                  "op": "resistance",
                  "type": "grass",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。首次上場時，會提高自己的草屬性抵抗１階段。"
      },
      {
        "cell": 1028640008,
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
        "cell": 1028640009,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1028640010,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": 1,
        "z": -4,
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
        "cell": 1028640011,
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
        "cell": 1028640012,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 904,
        "value": 2,
        "name": "棘藤棒：威力+2"
      },
      {
        "cell": 1028640013,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 904,
        "value": 2,
        "name": "棘藤棒：威力+2"
      },
      {
        "cell": 1028640014,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 904,
        "value": 2,
        "name": "棘藤棒：威力+2"
      },
      {
        "cell": 1028640015,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 904,
        "kind": "passive",
        "name": "棘藤棒：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 904,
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
        "cell": 1028640016,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "moveId": 904,
        "kind": "passive",
        "name": "棘藤棒：攻擊時賦予混亂９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 904,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1028640017,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 904,
        "kind": "passive",
        "name": "棘藤棒：攻擊時能力２↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 904,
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
        "cell": 1028640018,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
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
        "cell": 1028640019,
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
        "cell": 1028640020,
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
        "cell": 1028640021,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1028640022,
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
        "cell": 1028640023,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6183,
        "value": 2,
        "name": "蒼翠萬頃之棘藤棒：威力+2"
      },
      {
        "cell": 1028640024,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6183,
        "value": 2,
        "name": "蒼翠萬頃之棘藤棒：威力+2"
      },
      {
        "cell": 1028640025,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6183,
        "value": 2,
        "name": "蒼翠萬頃之棘藤棒：威力+2"
      },
      {
        "cell": 1028640026,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 6183,
        "kind": "passive",
        "name": "蒼翠萬頃之棘藤棒：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6183,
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
        "cell": 1028640027,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "青草場地時攻擊時下次不消耗計量槽４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "terrain",
                "type": "grass"
              },
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為青草場地且使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1028640028,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "青草場地時威力提升５",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為青草場地時，會提高招式的威力。"
      },
      {
        "cell": 1028640029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "自身引發青草場地時下次效果絕佳威力↑",
        "effect": {
          "triggers": [
            {
              "on": "selfSetTerrain",
              "if": {
                "k": "setField",
                "key": "grass"
              },
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當自己使場地變成青草場地時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1028640030,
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
        "cell": 1028640031,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1028640032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4051,
        "value": 2,
        "name": "太晶爆發・碧玉：威力+2"
      },
      {
        "cell": 1028640033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4051,
        "value": 2,
        "name": "太晶爆發・碧玉：威力+2"
      },
      {
        "cell": 1028640034,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4051,
        "value": 2,
        "name": "太晶爆發・碧玉：威力+2"
      },
      {
        "cell": 1028640035,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "moveId": 4051,
        "kind": "passive",
        "name": "太晶爆發・碧玉：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4051,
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
        "cell": 1028640036,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "青草場地時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1028640037,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "全種類下降無效",
        "effect": {
          "statImmune": [
            "atk",
            "def",
            "spa",
            "spd",
            "spe",
            "acc",
            "eva",
            "crit"
          ]
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1028640038,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "moveId": 12864,
        "kind": "passive",
        "name": "欣欣向榮吧，綠面具！：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "firstMoveUse": true,
              "moveId": 12864,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12864,
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028640039,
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
        "cell": 1028640040,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1028640041,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 904,
        "value": 2,
        "name": "棘藤棒：威力+2"
      },
      {
        "cell": 1028640042,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4051,
        "value": 2,
        "name": "太晶爆發・碧玉：威力+2"
      },
      {
        "cell": 1028640043,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6183,
        "value": 2,
        "name": "蒼翠萬頃之棘藤棒：威力+2"
      },
      {
        "cell": 1028640044,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 12864,
        "kind": "passive",
        "name": "欣欣向榮吧，綠面具！：招式後賦予物理增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12864,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1028640045,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "青草場地時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1028640046,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "隊伍使出拍組招式後賦予物理增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "teamSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "我方隊伍使出拍組招式後，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1028640047,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "moveId": 12864,
        "kind": "passive",
        "name": "欣欣向榮吧，綠面具！：招式後挺住９",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1028640048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200503,
        "value": 25,
        "name": "流傳鄉里的碧之假面之太晶爆發：威力+25"
      },
      {
        "cell": 1028640049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200503,
        "value": 25,
        "name": "流傳鄉里的碧之假面之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16016904,
        "name": "青草場地時拍組招式威力提升４",
        "desc": "當場地為青草場地時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "terrain",
              "type": "grass"
            }
          }
        ],
        "key": "arcLucky16016904"
      },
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
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ],
    "teraMove": {
      "id": 4051,
      "name": "太晶爆發・碧玉",
      "desc": "攻擊必定會命中。降低對手的防禦６階段。首次使出此招式攻擊成功時，會讓對手陷入物理招式爆擊狀態。即使對象為複數，招式的威力也不會降低。",
      "group": "move",
      "type": "grass",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 2,
      "uses": 1,
      "target": "oppAll",
      "noSpread": true,
      "onHit": [
        {
          "op": "stat",
          "who": "hitTargets",
          "stat": "def",
          "n": -6,
          "chance": 1
        }
      ],
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要先拍組太晶化",
      "onFirstHit": [
        {
          "op": "break",
          "who": "hitTargets",
          "cat": "phys"
        }
      ]
    },
    "teraScale": 110
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
