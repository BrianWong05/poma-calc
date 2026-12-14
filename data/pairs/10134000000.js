/* 桄榔＆雷吉奇卡斯 — 來源：brybry 遊戲資料表（trainerId 10134000000，2026-12-14 取得，首次推出 2023-09-16）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10134000000",
    "releaseDate": "2023-09-16",
    "name": "桄榔＆雷吉奇卡斯",
    "short": "桄榔",
    "mon": "雷吉奇卡斯",
    "type": "normal",
    "weak": "fighting",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "一般",
      "神奧",
      "對戰設施的強者",
      "鬥志昂揚",
      "老手"
    ],
    "themeSkills": [
      {"tag": "一般", "type": "normal", "atk": 30},
      {"tag": "神奧", "atk": 8},
      {"tag": "對戰設施的強者", "atk": 8},
      {"tag": "鬥志昂揚", "atk": 9},
      {"tag": "老手", "atk": 9}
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
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        13,
        34,
        52,
        129,
        145,
        161,
        209
      ],
      "spa": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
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
        14,
        54,
        90,
        233,
        265,
        297,
        393
      ]
    },
    "moves": [
      {
        "id": 462,
        "name": "捏碎",
        "desc": "對手所剩ＨＰ的比例越低，威力就降低得越多。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 260,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "powerByHp": {
          "who": "target",
          "steps": [
            [
              100,
              1
            ],
            [
              50,
              0.7
            ],
            [
              33,
              0.4
            ],
            [
              0,
              0.2
            ]
          ]
        },
        "notes": "「對手所剩ＨＰ的比例越低，威力就降低得越多」：對手 HP 全滿 ×1，50% 以上 ×0.7，33% 以上 ×0.4，不到 33% ×0.2。數字來自 PoMaTools 的招式表，遊戲資料沒有。"
      },
      {
        "id": 19510,
        "name": "淨空祈願",
        "desc": "將領域變成淨空領域。（淨空領域會提高一般屬性的攻擊的威力。）",
        "group": "move",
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
            "type": "normal",
            "ex": false
          }
        ],
        "notes": "資料表 Move.u3 為 2，但消耗 2 條計量槽、使用次數 2，所以和其他拍組檔（10311000000）一樣當作一般寶可夢招式（group move），不當作 item。"
      },
      {
        "id": 6028,
        "name": "Ｇ・終極衝擊",
        "desc": "【開放條件】自己使出招式、拍組招式或拍組極巨化招式共５次時【封印條件】使出此招式時降低對手的防禦６階段。回復自己的ＨＰ，約為自己最大ＨＰ的５０％。",
        "group": "buddy",
        "type": "normal",
        "cat": "phys",
        "power": 400,
        "acc": 100,
        "gauge": 4,
        "uses": 1,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -6
          },
          {
            "op": "heal",
            "who": "self"
          }
        ],
        "notes": "開放條件「自己使出招式、拍組招式或拍組極巨化招式共５次時」：引擎沒有「自己行動共 N 次」的條件（只有 teamMoves 隊伍寶可夢招式數、ownMoveUsed），不自創近似，一律當作已開放；封印條件「使出此招式時」，用完即封印（次數 1）。回復自己約 50% 最大 HP：引擎只追蹤「HP 全滿」，這裡只記為回復（heal）。"
      },
      {
        "id": 11340,
        "name": "居然來到這裡啦！",
        "desc": "提高自己的攻擊３階段。提高自己的擊中要害率２階段。提高自己的下次物理招式威力增強１階段。",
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
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 100000,
      "name": "聳立高塔的大君之一般衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7003,
      "name": "極巨攻擊",
      "desc": "降低對手全體拍組的速度２階段。",
      "group": "max",
      "type": "normal",
      "cat": "phys",
      "power": 450,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "stat",
          "who": "opps",
          "stat": "spe",
          "n": -2
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 與 moveDynamax3Id 都是此招式（極巨攻擊，7003；第 2、4 招沒有對應的極巨化招式）。「降低對手全體拍組的速度２階段」用 who: opps。"
    },
    "passives": [
      {
        "id": 17065209,
        "name": "氣魄提升時攻擊時賦予物理增強(３)９",
        "desc": "當自己的氣魄提高且使出招式攻擊成功時，會提高自己的下次物理招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "hasSyncBuff",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 3
              }
            ]
          }
        ],
        "notes": "「自己的氣魄提高且使出招式攻擊成功時」：氣魄提高 = 氣魄 1 以上（引擎的 hasSyncBuff 條件，和「當自己的氣魄為１以上時」開放條件同一個判斷）；只在寶可夢招式（含同步招式）攻擊成功時觸發。"
      },
      {
        "id": 17043201,
        "name": "拍組招式後下次計量槽消耗０",
        "desc": "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 17065301,
        "name": "拍組極巨化招式後下次不消耗計量槽",
        "desc": "使出拍組極巨化招式後，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32013401,
      "name": "對戰塔大君的箴言",
      "desc": "當領域為淨空領域時，會提高拍組招式的威力。使出拍組極巨化招式後，會將領域變成淨空領域。（淨空領域會提高一般屬性的攻擊的威力。）領域變成淨空領域的瞬間在場上時，會延長淨空領域的持續時間。",
      "power": [
        {
          "scope": "sync",
          "value": 0.9,
          "cond": {
            "k": "zone",
            "type": "normal"
          }
        }
      ],
      "triggers": [
        {
          "on": "afterMax",
          "do": [
            {
              "op": "zone",
              "type": "normal",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "normal",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：16018409 淨空領域時拍組招式↑９（等級 9 → +90%，通用規則：等級 × 10%，遊戲資料沒有倍率數字，估算值；條件是領域為淨空領域 = 一般領域）、19050901 拍組極巨化招式後變成淨空領域、19051003 淨空領域時間延長３（延長 3×10 = 30 秒，沿用其他拍組檔的 extends 編碼）。"
    },
    "grid": [
      {
        "cell": 1013400000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013400001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013400002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013400003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013400004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013400005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013400006,
        "x": 0, "y": 2, "z": -2,
        "name": "對手速度下降時威力提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13017401,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "targetStatDown",
                "stat": "spe"
              }
            }
          ],
          "notes": "對手速度降低時招式威力 +10%（等級 1 → +10%，通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手的速度降低時，會提高自己的招式的威力。"
      },
      {
        "cell": 1013400007,
        "x": 0, "y": 4, "z": -4,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18020901,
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
        "cell": 1013400008,
        "x": -1, "y": 4, "z": -3,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
        "cell": 1013400009,
        "x": 0, "y": -2, "z": 2,
        "name": "對手速度下降時拍組招式威力提升２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16016202,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": {
                "k": "targetStatDown",
                "stat": "spe"
              }
            }
          ],
          "notes": "對手速度降低時拍組招式威力 +20%（等級 2 → +20%，通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手的速度降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1013400010,
        "x": 0, "y": -4, "z": 4,
        "name": "訓練家出招後賦予物理增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17045609,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1013400011,
        "x": 1, "y": -4, "z": 3,
        "name": "拍組招式後防禦下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18107702,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "def",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會降低對手全體拍組的防禦２階段。"
      },
      {
        "cell": 1013400012,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013400013,
        "x": 2, "y": 1, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013400014,
        "x": 3, "y": 1, "z": -4,
        "name": "捏碎：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 462,
        "value": 2
      },
      {
        "cell": 1013400015,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013400016,
        "x": 2, "y": 2, "z": -4,
        "name": "捏碎：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 462,
        "value": 2
      },
      {
        "cell": 1013400017,
        "x": 3, "y": 2, "z": -5,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013400018,
        "x": 1, "y": 3, "z": -4,
        "name": "捏碎：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 462,
        "value": 2
      },
      {
        "cell": 1013400019,
        "x": 2, "y": 3, "z": -5,
        "name": "捏碎：招式後招式計量槽增加２",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 462,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 462,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1013400020,
        "x": 3, "y": 3, "z": -6,
        "name": "聳立高塔的大君之一般衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 100000,
        "value": 25
      },
      {
        "cell": 1013400021,
        "x": 1, "y": 4, "z": -5,
        "name": "依攻擊升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013401,
          "power": [
            {
              "scope": "move",
              "perStage": 0.05,
              "stat": "atk",
              "cap": 0.3
            }
          ],
          "notes": "每提高 1 階攻擊，招式威力 +5%，最多 +30%（攻擊 +6 時滿額）；遊戲資料沒有倍率數字，沿用引擎既有編碼。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1013400022,
        "x": 2, "y": 4, "z": -6,
        "name": "捏碎：招式後招式計量槽增加４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 462,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 462,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1013400023,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013400024,
        "x": -2, "y": -1, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013400025,
        "x": -3, "y": -1, "z": 4,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1013400026,
        "x": -1, "y": -2, "z": 3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013400027,
        "x": -2, "y": -2, "z": 4,
        "name": "捏碎：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 462,
        "value": 2
      },
      {
        "cell": 1013400028,
        "x": -3, "y": -2, "z": 5,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013400029,
        "x": -1, "y": -3, "z": 4,
        "name": "捏碎：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 462,
        "value": 2
      },
      {
        "cell": 1013400030,
        "x": -2, "y": -3, "z": 5,
        "name": "首次拍組招式後場地招式計量槽加速",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 19020501,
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
        "cell": 1013400031,
        "x": -3, "y": -3, "z": 6,
        "name": "聳立高塔的大君之一般衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 100000,
        "value": 25
      },
      {
        "cell": 1013400032,
        "x": -1, "y": -4, "z": 5,
        "name": "攻擊時下次不消耗計量槽２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17044802,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。只在寶可夢招式（含同步招式）攻擊成功時觸發。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有３０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1013400033,
        "x": -2, "y": -4, "z": 6,
        "name": "依攻擊升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010601,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅拍組招式↑」既有的編碼：每提高 1 階攻擊，拍組招式威力 +16.7%，最多 +100%（攻擊 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1013400034,
        "x": 2, "y": -1, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013400035,
        "x": 3, "y": -2, "z": -1,
        "name": "Ｇ・終極衝擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6028,
        "value": 2
      },
      {
        "cell": 1013400036,
        "x": 2, "y": -2, "z": 0,
        "name": "Ｇ・終極衝擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6028,
        "value": 2
      },
      {
        "cell": 1013400037,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013400038,
        "x": 3, "y": -3, "z": 0,
        "name": "淨空領域時ＨＰ回復１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11013701,
          "notes": "淨空領域時寶可夢每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為淨空領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1013400039,
        "x": 2, "y": -3, "z": 1,
        "name": "淨空祈願：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19510,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19510,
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
        "cell": 1013400040,
        "x": 1, "y": -3, "z": 2,
        "name": "淨空領域時招式計量槽加速２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12012202,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "normal"
              }
            }
          ],
          "notes": "淨空領域時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25% 的既有算法，不是遊戲資料裡的百分比）。"
        },
        "encoded": true,
        "desc": "當領域為淨空領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1013400041,
        "x": 3, "y": -4, "z": 1,
        "name": "拍組極巨化招式後計數加速２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1013400042,
        "x": 2, "y": -4, "z": 2,
        "name": "淨空祈願：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19510,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19510,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19510,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1013400043,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013400044,
        "x": -3, "y": 2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013400045,
        "x": -2, "y": 2, "z": 0,
        "name": "Ｇ・終極衝擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6028,
        "value": 2
      },
      {
        "cell": 1013400046,
        "x": -1, "y": 2, "z": -1,
        "name": "Ｇ・終極衝擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6028,
        "value": 2
      },
      {
        "cell": 1013400047,
        "x": -3, "y": 3, "z": 0,
        "name": "Ｇ・終極衝擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6028,
        "value": 2
      },
      {
        "cell": 1013400048,
        "x": -2, "y": 3, "z": -1,
        "name": "居然來到這裡啦！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11340,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11340,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11340,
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
        "cell": 1013400049,
        "x": -1, "y": 3, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013400050,
        "x": -3, "y": 4, "z": -1,
        "name": "極巨攻擊：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7003,
        "value": 100
      },
      {
        "cell": 1013400051,
        "x": -2, "y": 4, "z": -2,
        "name": "拍組極巨化招式後速度下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18095502,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spe",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會降低對手全體拍組的速度２階段。"
      },
      {
        "cell": 1013400052,
        "x": 0, "y": 3, "z": -3,
        "name": "聳立高塔的大君之一般衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100000,
        "value": 25
      },
      {
        "cell": 1013400053,
        "x": 0, "y": -3, "z": 3,
        "name": "聳立高塔的大君之一般衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100000,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "ex13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000439，PotentialLot 707004 三選一之一）。數值依通用規則（等級 × 10%）估算。"
      },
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
        "notes": "塔專用潛能餅乾（itemId 540000000439，PotentialLot 707004 三選一之一）。數值依通用規則（等級 × 10%）估算。"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "ex17047302",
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
        "notes": "塔專用潛能餅乾（itemId 540000000439，PotentialLot 707004 三選一之一）。"
      },
      {
        "id": 99054501,
        "name": "心靈共鳴的無限牽絆",
        "desc": "自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）擊中對手要害時，會提高當下該攻擊的威力。使出拍組極巨化招式後，會提高自己的下次物理招式威力增強３階段。",
        "key": "ex99054501",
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
            "on": "afterMax",
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "phys",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 543000000023，PotentialLot 809012，必得；道館對戰專用潛能餅乾）。PassiveSkillChild：13086001 氣魄越多招式威力越高（最多 +50%，每個氣魄 +10%，依既有編碼）、13010602 擊中要害時威力提升２（+20%，等級 × 10%）、17074703 拍組極巨化招式後物理增強３。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-09-16 核對 PoMaTools 的 _startDate（2023-09-16T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeP、EX 體系 tech（2023-09-16 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "雷吉奇卡斯的 MonsterBase.monsterBaseId 是 2004860000，名稱依 monsterNameId 20048600 取 lsd monster_name。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式「極巨攻擊」（moveDynamax1Id／moveDynamax3Id 7003）；引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。石盤「極巨攻擊：威力+100」套用在這個極巨化招式。",
      "超覺醒被動「對戰塔大君的箴言」（TrainerSpecialAwaking 32013401，2024-12-01 開放，超覺醒 5 解鎖）：淨空領域（領域 normal）時拍組招式威力 +90%（估算，遊戲資料沒有倍率數字）、拍組極巨化招式後把領域變成淨空領域、淨空領域持續時間 +30 秒。",
      "捏碎（462）「對手所剩ＨＰ的比例越低，威力就降低得越多」照 PoMaTools 的分段編碼（對手 HP 全滿 ×1 到不到 33% ×0.2），遊戲資料沒有數字；Ｇ・終極衝擊（6028）的開放條件「自己行動共５次」引擎沒有對應條件，不自創近似，一律當作已開放，回復約 50% HP 只記為回復（heal）。",
      "被動「氣魄提升時攻擊時賦予物理增強(３)９」用 hasSyncBuff（氣魄 1 以上）當條件；專屬幸運技能「心靈共鳴的無限牽絆」依既有編碼用 perSyncBuff 0.1（上限 +50%）。",
      "石盤有機率的效果（攻擊時下次不消耗計量槽２ 30%、招式後招式計量槽增加２／３／４ 30%／40%／50%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "「對手速度下降時威力提升１」「對手速度下降時拍組招式威力提升２」「依攻擊升幅威力提升」「依攻擊升幅拍組招式↑」遊戲資料沒有倍率數字，沿用引擎既有的估算：等級 × 10%（招式 +10%、拍組招式 +20%）、招式每階 +5%（最多 +30%）、拍組招式每階 +16.7%（最多 +100%）。",
      "未編碼：石盤「淨空領域時ＨＰ回復１」只影響我方 HP；「畏縮無效」「全種類下降無效」用引擎的 immune／statImmune 表示。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」（塔專用潛能餅乾，itemId 540000000439，PotentialLot 707004 三選一）；數值依通用規則（等級 × 10%）估算；另有「心靈共鳴的無限牽絆」（道館對戰專用潛能餅乾，itemId 543000000023，PotentialLot 809012，必得）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
