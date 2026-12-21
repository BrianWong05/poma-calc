/* 大麗＆樂天河童 — 來源：brybry 遊戲資料表（trainerId 10202000000，2026-12-14 取得，首次推出 2024-03-22）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10202000000",
    "releaseDate": "2024-03-22",
    "name": "大麗＆樂天河童",
    "short": "大麗",
    "mon": "樂天河童",
    "type": "water",
    "weak": "bug",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "strikeS",
    "tags": [
      "水",
      "神奧",
      "對戰設施的強者",
      "表演家",
      "大姐姐"
    ],
    "themeSkills": [
      {"tag": "水", "hp": 24, "type": "water", "atk": 24},
      {"tag": "神奧", "hp": 7, "atk": 4},
      {"tag": "對戰設施的強者", "hp": 7, "atk": 4},
      {"tag": "表演家", "hp": 8, "atk": 5},
      {"tag": "大姐姐", "hp": 8, "atk": 5}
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
        35,
        56,
        144,
        160,
        176,
        224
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
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        11,
        48,
        84,
        227,
        255,
        283,
        367
      ]
    },
    "moves": [
      {
        "id": 330,
        "name": "濁流",
        "desc": "有３０％的機率會降低對手的命中率１階段。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 116,
        "acc": 85,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1,
            "chance": 0.3
          }
        ],
        "notes": "30% 機率降低命中率，依「有機率的追加效果」設定（預設當作沒發生）。命中率 85%（遊戲的 acc 欄位）。"
      },
      {
        "id": 298,
        "name": "搖晃舞",
        "desc": "讓對手陷入混亂狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion"
          }
        ]
      },
      {
        "id": 75,
        "name": "飛葉快刀",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 43,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "critStage": 1
      },
      {
        "id": 12020,
        "name": "順其自然就好啦♪",
        "desc": "提高自己的攻擊和特攻２階段。提高自己的命中率和擊中要害率１階段。",
        "group": "trainer",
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
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 106700,
      "name": "輪盤女神展露微笑之水之光線",
      "desc": "只有在天氣、場地或領域變化時，會提高威力。",
      "group": "sync",
      "type": "water",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": "anyField",
          "mult": 2,
          "label": "天氣、場地或領域變化時"
        }
      ],
      "notes": "「只有在天氣、場地或領域變化時，會提高威力」遊戲資料沒有倍率數字，依先例（未指定的條件式拍組威力 ×２）用 powerIf anyField ×２，是估算值；條件依官方日文「天気やフィールドやゾーンが変化しているときだけ」（英文 「in effect」）指場上有天氣、場地或領域的期間。"
    },
    "max": {
      "id": 7024,
      "name": "極巨水流",
      "desc": "會將天氣變成下雨。",
      "group": "max",
      "type": "water",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "weather",
          "key": "rain",
          "ex": false
        }
      ],
      "notes": "MonsterVariation form 4（極巨化）：moveDynamax1Id 是極巨水流（水、特殊，7024，會將天氣變成下雨）、moveDynamax2Id 是極巨防壁（7039，讓我方變成下次傷害防禦狀態）、moveDynamax3Id 是極巨草原（草、物理，7025，將場地變成青草場地）。max 取和拍組同屬性的極巨水流，極巨防壁和極巨草原在 otherMax，石盤「極巨草原：威力+100」套用在極巨草原上；極巨防壁的下次傷害防禦只影響受到的傷害，未編碼。石盤「極巨水流：威力+100」會生效。"
    },
    "otherMax": [
      {
        "id": 7039,
        "name": "極巨防壁",
        "desc": "讓我方變成下次傷害防禦狀態。",
        "group": "max",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "ally1",
        "notes": "「讓我方變成下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
      },
      {
        "id": 7025,
        "name": "極巨草原",
        "desc": "將場地變成青草場地。",
        "group": "max",
        "type": "grass",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "terrain",
            "type": "grass",
            "ex": false
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 17068901,
        "name": "對手中拍組極巨化招式後同屬性抵抗↓Ｇ１",
        "desc": "當以對手為對象的拍組極巨化招式成功時，會降低對手全體拍組的屬性抵抗１階段，降低的屬性抵抗與使出的拍組極巨化招式的屬性相同。",
        "triggers": [
          {
            "on": "afterMax",
            "moveId": 7024,
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "water",
                "n": -1
              }
            ]
          },
          {
            "on": "afterMax",
            "moveId": 7025,
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "grass",
                "n": -1
              }
            ]
          }
        ],
        "notes": "以對手為對象的拍組極巨化招式成功時，降低對手全體拍組與該招式同屬性的屬性抵抗１階段：極巨水流（7024）降低水屬性抵抗、極巨草原（7025）降低草屬性抵抗，各一個 trigger 加 moveId；極巨防壁（7039）是對我方用的，不發動。"
      },
      {
        "id": 18113209,
        "name": "物理攻擊時防禦下降２階段９",
        "desc": "使出物理招式攻擊成功時，會降低對手的防禦２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "cat": "phys",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -2
              }
            ]
          }
        ],
        "notes": "「使出物理招式攻擊成功時」編成寶可夢招式（不含拍組招式）命中後；說明沒有寫機率，編成 100%。"
      },
      {
        "id": 18113309,
        "name": "特殊攻擊時特防下降２階段９",
        "desc": "使出特殊招式攻擊成功時，會降低對手的特防２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "cat": "spec",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -2
              }
            ]
          }
        ],
        "notes": "「使出特殊招式攻擊成功時」編成寶可夢招式（不含拍組招式）命中後；說明沒有寫機率，編成 100%。"
      }
    ],
    "saPassive": {
      "id": 32018201,
      "name": "輪盤女神的笑容",
      "desc": "當自己的特攻提高時，會提高拍組極巨化招式的威力。首次使出拍組招式時，會將天氣變成下雨。首次使出拍組招式時，會將場地變成青草場地。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "weather",
              "key": "rain",
              "ex": false
            },
            {
              "op": "terrain",
              "type": "grass",
              "ex": false
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "max",
          "value": 0.5,
          "cond": {
            "k": "selfStatUp",
            "stat": "spa"
          }
        }
      ],
      "notes": "PassiveSkillChild：16019005 特攻↑時拍組極巨化招式威力↑５（等級 5 → 拍組極巨化招式威力 +50%，條件是自己的特攻階段大於 0；遊戲資料沒有直接給百分比，依通用規則等級 × 10%）、19021201 首次拍組招式後變成下雨、19053101 首次拍組招式後變成青草場地（說明文字的場地名稱 tag 在 MoveAndPassiveSkillDigit 是 40000323，對到 tag_name_with_prepositions 的「青草場地」）。"
    },
    "grid": [
      {
        "cell": 1020200000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020200001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1020200002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020200003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1020200004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020200005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020200006,
        "x": 0, "y": 2, "z": -2,
        "name": "下雨時招式計量槽加速２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010102,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "rain"
            }
          ],
          "notes": "下雨時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25% 的既有算法，不是遊戲資料裡的百分比）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1020200007,
        "x": 0, "y": 4, "z": -4,
        "name": "拍組極巨化招式後計數加速２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 15011702,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1020200008,
        "x": 0, "y": 5, "z": -5,
        "name": "攻擊時命中率下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18049109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "等級 9 的「攻擊時…」說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。"
      },
      {
        "cell": 1020200009,
        "x": 0, "y": -2, "z": 2,
        "name": "青草場地時招式計量槽加速２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ],
          "notes": "青草場地時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25% 的既有算法，不是遊戲資料裡的百分比）。"
        },
        "encoded": true,
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1020200010,
        "x": -1, "y": -3, "z": 4,
        "name": "攻擊混亂中的對手時能力下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18100209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetConfused"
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
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1020200011,
        "x": 1, "y": -4, "z": 3,
        "name": "必中化",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 13030101,
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1020200012,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1020200013,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020200014,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020200015,
        "x": 3, "y": 1, "z": -4,
        "name": "濁流：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 330,
        "value": 3
      },
      {
        "cell": 1020200016,
        "x": 2, "y": 2, "z": -4,
        "name": "濁流：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 330,
        "value": 3
      },
      {
        "cell": 1020200017,
        "x": 1, "y": 3, "z": -4,
        "name": "濁流：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 330,
        "value": 3
      },
      {
        "cell": 1020200018,
        "x": 3, "y": 2, "z": -5,
        "name": "濁流：命中率+10",
        "energy": 5,
        "orbs": 60,
        "kind": "accuracy",
        "moveId": 330,
        "value": 10
      },
      {
        "cell": 1020200019,
        "x": 2, "y": 3, "z": -5,
        "name": "濁流：下降機率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 330,
        "effect": {
          "id": 22010301,
          "statDropChanceMultiplier": 2,
          "notes": "下降機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。只提高濁流本身的追加效果：濁流的命中率−1 30% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1020200020,
        "x": 1, "y": 4, "z": -5,
        "name": "拍組極巨化招式後物理／特殊增強Ｇ１",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17069901,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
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
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1020200021,
        "x": 3, "y": 3, "z": -6,
        "name": "順其自然就好啦♪：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12020,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12020,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12020,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1020200022,
        "x": 2, "y": 4, "z": -6,
        "name": "上場時擊中要害率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18041901,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1020200023,
        "x": -2, "y": 1, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1020200024,
        "x": -3, "y": 1, "z": 2,
        "name": "混亂無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010701,
          "immune": [
            "confusion"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1020200025,
        "x": -2, "y": 0, "z": 2,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1020200026,
        "x": -3, "y": 0, "z": 3,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1020200027,
        "x": -1, "y": -1, "z": 2,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1020200028,
        "x": -2, "y": -1, "z": 3,
        "name": "飛葉快刀：命中率+5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 75,
        "value": 5
      },
      {
        "cell": 1020200029,
        "x": -3, "y": -1, "z": 4,
        "name": "搖晃舞：招式後招式計量槽增加９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 298,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 298,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "等級 9 的說明沒有寫機率，編成 100%；搖晃舞是變化招式，成功（沒有標示沒命中）即觸發。"
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020200030,
        "x": -1, "y": -2, "z": 3,
        "name": "對手妨害狀態時拍組招式提升９",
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
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件「對手陷入畏縮、混亂或束縛」用引擎的 targetInterference。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1020200031,
        "x": -2, "y": -2, "z": 4,
        "name": "飛葉快刀：對手混亂時威力提升９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 75,
        "effect": {
          "id": 13011809,
          "power": [
            {
              "scope": "move",
              "moveId": 75,
              "value": 0.9,
              "cond": "targetConfused"
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1020200032,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020200033,
        "x": 3, "y": -2, "z": -1,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1020200034,
        "x": 2, "y": -2, "z": 0,
        "name": "飛葉快刀：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 75,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 75,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020200035,
        "x": 1, "y": -2, "z": 1,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1020200036,
        "x": 3, "y": -3, "z": 0,
        "name": "青草場地時威力提升５",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13018505,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當場地為青草場地時，會提高招式的威力。"
      },
      {
        "cell": 1020200037,
        "x": 2, "y": -3, "z": 1,
        "name": "青草場地時攻擊招式威力↓２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13021402,
          "notes": "青草場地時減輕受到招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1020200038,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "效果絕佳時下次效果絕佳威力提升４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17046404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "superEffective",
              "do": [
                {
                  "op": "seNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當招式的效果絕佳時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1020200039,
        "x": 3, "y": -4, "z": 1,
        "name": "極巨草原：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 7025,
        "value": 100
      },
      {
        "cell": 1020200040,
        "x": 2, "y": -4, "z": 2,
        "name": "青草場地時間延長５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19027405,
          "extends": [
            {
              "field": "terrain",
              "key": "grass",
              "sec": 50
            }
          ],
          "notes": "延長 N × 10 秒（等級 5 → 50 秒）。"
        },
        "encoded": true,
        "desc": "場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。"
      },
      {
        "cell": 1020200041,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1020200042,
        "x": -2, "y": 3, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020200043,
        "x": -1, "y": 3, "z": -2,
        "name": "濁流：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 330,
        "value": 3
      },
      {
        "cell": 1020200044,
        "x": -3, "y": 4, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020200045,
        "x": -2, "y": 4, "z": -2,
        "name": "濁流：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 330,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 330,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020200046,
        "x": -3, "y": 5, "z": -2,
        "name": "濁流：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 330,
        "value": 3
      },
      {
        "cell": 1020200047,
        "x": -1, "y": 4, "z": -3,
        "name": "下雨時異常無效",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17012501,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": "rain"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，不會陷入異常狀態。"
      },
      {
        "cell": 1020200048,
        "x": -2, "y": 5, "z": -3,
        "name": "下雨時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17041501,
          "notes": "下雨時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1020200049,
        "x": -3, "y": 6, "z": -3,
        "name": "極巨水流：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 7024,
        "value": 100
      },
      {
        "cell": 1020200050,
        "x": -1, "y": 5, "z": -4,
        "name": "下雨時威力提升５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13011605,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "rain"
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高招式的威力。"
      },
      {
        "cell": 1020200051,
        "x": -2, "y": 6, "z": -4,
        "name": "下雨時間延長５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19020905,
          "extends": [
            {
              "field": "weather",
              "key": "rain",
              "sec": 50
            }
          ],
          "notes": "延長 N × 10 秒（等級 5 → 50 秒）。"
        },
        "encoded": true,
        "desc": "天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。"
      },
      {
        "cell": 1020200052,
        "x": 0, "y": 3, "z": -3,
        "name": "輪盤女神展露微笑之水之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106700,
        "value": 25
      },
      {
        "cell": 1020200053,
        "x": 0, "y": -3, "z": 3,
        "name": "輪盤女神展露微笑之水之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106700,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        "notes": "專屬幸運技能（itemId 540000000479，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（itemId 540000000479，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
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
        "notes": "專屬幸運技能（itemId 540000000479，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-03-22 核對 PoMaTools 的 _startDate（2024-03-22T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 strikeS（與首次推出同日開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱：lsd trainer_name 以 PoMaTools 的 trainerName ch0202 查得「大麗」；寶可夢名稱 MonsterBase monsterNameId 20027201 查得「樂天河童」。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式取極巨水流（moveDynamax1Id 7024，會將天氣變成下雨）；引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。第 2 招極巨防壁（7039）、第 3 招極巨草原（7025）在 otherMax，石盤「極巨草原：威力+100」套用在極巨草原上；極巨防壁的效果未編碼。",
      "拍組招式「輪盤女神展露微笑之水之光線」：「只有在天氣、場地或領域變化時，會提高威力」遊戲資料沒有倍率數字，依先例（未指定的條件式拍組威力 ×２）用 powerIf anyField ×２，是估算值。",
      "超覺醒被動「輪盤女神的笑容」（TrainerSpecialAwaking 32018201，超覺醒 5 解鎖）：特攻提高時拍組極巨化招式威力 +50%（估算）、首次使出拍組招式時天氣變成下雨並將場地變成青草場地。",
      "被動「物理攻擊時防禦下降２階段９」「特殊攻擊時特防下降２階段９」編成寶可夢招式（不含拍組招式）命中後降低命中對象的防禦／特防 2 階段（trigger cat phys／spec）；「對手中拍組極巨化招式後同屬性抵抗↓Ｇ１」編成極巨水流後降低對手全體水屬性抵抗、極巨草原後降低草屬性抵抗 1 階段（rebuff，afterMax 加 moveId）。",
      "順其自然就好啦♪（12020，訓練家招式）：自己攻擊和特攻 +2、命中率和擊中要害率 +1。搖晃舞的混亂沒有寫機率，編成 100%（命中率 100%）。",
      "「對手混亂時威力提升９」「對手妨害狀態時拍組招式提升９」（+90%）、「青草場地時威力提升５」「下雨時威力提升５」（+50%）依通用規則（等級 × 10%，遊戲資料沒有倍率數字）估算；「下雨時／青草場地時招式計量槽加速２」依既有算法（等級 N × 25% ÷ 拍組數）；「下雨時間延長５」「青草場地時間延長５」編成 extends 50 秒（N × 10 秒）。",
      "石盤有機率的效果（濁流降低命中率 30%、招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "石盤「攻擊混亂中的對手時能力下降９」隨機降低一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。「效果絕佳時下次效果絕佳威力提升４」以 afterAttackHit 加 if: superEffective 編碼；青草場地時減輕傷害、下雨時 HP 回復只影響我方受到的傷害／HP，未模擬。「濁流：下降機率提升１」依「等級＋1」約定編成 ×２（濁流降命中率 30% → 60%），是推測。「必中化」編成 sureHit，「混亂無效」「下雨時異常無效」用引擎的 immune 表示。",
      "專屬幸運技能：塔專用潛能餅乾１三選一（擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５，itemId 540000000479，PotentialLot 707006）；數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
