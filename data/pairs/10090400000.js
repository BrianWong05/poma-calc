/* 大吾（2020夏季）＆穿山王（阿羅拉的樣子） — 來源：brybry 遊戲資料表（trainerId 10090400000，2026-12-14 取得，首次推出 2020-07-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10090400000",
    "releaseDate": "2020-07-31",
    "name": "大吾（2020夏季）＆穿山王（阿羅拉的樣子）",
    "short": "大吾（2020夏季）",
    "mon": "穿山王（阿羅拉的樣子）",
    "type": "ice",
    "weak": "fighting",
    "role": "strikeP",
    "exRole": "sprint",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "冰",
      "豐緣",
      "季節服裝",
      "太陽眼鏡",
      "石頭愛好者"
    ],
    "themeSkills": [
      {"tag": "冰", "type": "ice", "atk": 30},
      {"tag": "豐緣", "atk": 8},
      {"tag": "季節服裝", "atk": 9},
      {"tag": "太陽眼鏡", "atk": 9},
      {"tag": "石頭愛好者", "atk": 9}
    ],
    "stats": {
      "hp": [
        94,
        166,
        235,
        510,
        570,
        630,
        810
      ],
      "atk": [
        21,
        76,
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
        10,
        24,
        36,
        91,
        103,
        115,
        151
      ],
      "spd": [
        12,
        31,
        49,
        115,
        131,
        147,
        195
      ],
      "spe": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ]
    },
    "moves": [
      {
        "id": 333,
        "name": "冰錐",
        "desc": "連續攻擊對手２～５次。",
        "group": "move",
        "type": "ice",
        "cat": "phys",
        "power": 15,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hitRange": [2, 5],
        "notes": "連續攻擊２～５次的實際次數是隨機的，以 hitRange 表示，傷害用平均 3.5 次（PasioNavi 在 2～5 次之間平均抽）。"
      },
      {
        "id": 19010,
        "name": "力量強化",
        "desc": "提高自己的攻擊２階段。",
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
            "stat": "atk",
            "n": 2
          }
        ]
      },
      {
        "id": 556,
        "name": "冰柱墜擊",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "ice",
        "cat": "phys",
        "power": 105,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 10904,
        "name": "沉著冷靜！",
        "desc": "提高自己的命中率和擊中要害率１階段。當天氣為冰雹時，還會再提高自己的擊中要害率２階段。",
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
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2,
            "if": {
              "k": "weather",
              "key": "hail"
            }
          }
        ],
        "notes": "「當天氣為冰雹時，還會再提高自己的擊中要害率２階段」以條件 weather hail 表示。Move 表的 gaugeDrain 是 0。"
      }
    ],
    "sync": {
      "id": 79800,
      "name": "最酷最強之冰柱墜擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 16011401,
        "name": "拍組招式後變成冰雹",
        "desc": "使出拍組招式後，會將天氣變成冰雹。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "weather",
                "key": "hail",
                "ex": false
              }
            ]
          }
        ],
        "notes": "冰雹的持續時間由引擎設定決定。"
      },
      {
        "id": 17010501,
        "name": "冰雹無效",
        "desc": "不會受到冰雹所造成的傷害。",
        "notes": "我方不會受到冰雹傷害：只影響我方受傷，不影響輸出，未模擬。"
      },
      {
        "id": 13011405,
        "name": "冰雹時威力提升５",
        "desc": "當天氣為冰雹時，會提高招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": {
              "k": "weather",
              "key": "hail"
            }
          }
        ],
        "notes": "冰雹時威力提升５ = 階級 5 × 10% = +50%（引擎通用規則，遊戲資料沒有給百分比）；範圍編為寶可夢招式（scope move，不含拍組招式），同其他拍組的天氣威力被動。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009040000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009040001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009040002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009040003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009040004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009040005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009040006,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009040007,
        "x": 2, "y": 1, "z": -3,
        "name": "冰錐：招式後招式計量槽增加３",
        "energy": 6,
        "orbs": 72,
        "kind": "passive",
        "moveId": 333,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 333,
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
        "cell": 1009040008,
        "x": 3, "y": 1, "z": -4,
        "name": "冰錐：威力+1",
        "energy": 2,
        "orbs": 24,
        "kind": "power",
        "moveId": 333,
        "value": 1
      },
      {
        "cell": 1009040009,
        "x": 1, "y": 2, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009040010,
        "x": 2, "y": 2, "z": -4,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1009040011,
        "x": 3, "y": 2, "z": -5,
        "name": "冰錐：威力+1",
        "energy": 2,
        "orbs": 24,
        "kind": "power",
        "moveId": 333,
        "value": 1
      },
      {
        "cell": 1009040012,
        "x": 1, "y": 3, "z": -4,
        "name": "冰錐：威力+1",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 333,
        "value": 1
      },
      {
        "cell": 1009040013,
        "x": 2, "y": 3, "z": -5,
        "name": "冰錐：招式後招式計量槽增加３",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 333,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 333,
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
        "cell": 1009040014,
        "x": 3, "y": 3, "z": -6,
        "name": "速度+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1009040015,
        "x": 1, "y": 4, "z": -5,
        "name": "寶可夢出招後防禦↑２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18040802,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會提高自己的防禦１階段。"
      },
      {
        "cell": 1009040016,
        "x": 2, "y": 4, "z": -6,
        "name": "連續招式次數最大化",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13030201,
          "maxHits": { "moveId": 333, "n": 5 },
          "notes": "冰錐固定連續攻擊 5 次（２～５次的最大值），以 maxHits 表示。"
        },
        "encoded": true,
        "desc": "當自己使出有連續效果的招式且招式成功時，連續攻擊的次數會達到最大。"
      },
      {
        "cell": 1009040017,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009040018,
        "x": -2, "y": -1, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009040019,
        "x": -3, "y": -1, "z": 4,
        "name": "冰柱墜擊：招式後招式計量槽增加３",
        "energy": 6,
        "orbs": 72,
        "kind": "passive",
        "moveId": 556,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 556,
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
        "cell": 1009040020,
        "x": -1, "y": -2, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009040021,
        "x": -2, "y": -2, "z": 4,
        "name": "冰柱墜擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1009040022,
        "x": -3, "y": -2, "z": 5,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1009040023,
        "x": -1, "y": -3, "z": 4,
        "name": "冰柱墜擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1009040024,
        "x": -2, "y": -3, "z": 5,
        "name": "冰柱墜擊：招式後招式計量槽增加３",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 556,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 556,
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
        "cell": 1009040025,
        "x": -3, "y": -3, "z": 6,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1009040026,
        "x": -1, "y": -4, "z": 5,
        "name": "拍組招式效果絕佳時威力↑３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010303,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": "superEffective"
            }
          ],
          "notes": "階級 3 × 10% = +30%（引擎通用規則，遊戲資料沒有給百分比）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組招式的威力。"
      },
      {
        "cell": 1009040027,
        "x": -2, "y": -4, "z": 6,
        "name": "冰柱墜擊：對手冰凍時威力提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 556,
        "effect": {
          "id": 13011503,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "freeze"
              },
              "moveId": 556
            }
          ],
          "notes": "階級 3 × 10% = +30%（引擎通用規則，遊戲資料沒有給百分比）。"
        },
        "encoded": true,
        "desc": "當對手陷入冰凍狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1009040028,
        "x": 2, "y": -1, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009040029,
        "x": 3, "y": -2, "z": -1,
        "name": "冰錐：威力+1",
        "energy": 2,
        "orbs": 24,
        "kind": "power",
        "moveId": 333,
        "value": 1
      },
      {
        "cell": 1009040030,
        "x": 2, "y": -2, "z": 0,
        "name": "冰雹時ＨＰ回復１",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "effect": {
          "id": 17040301,
          "notes": "冰雹時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為冰雹時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1009040031,
        "x": 1, "y": -2, "z": 1,
        "name": "冰錐：威力+1",
        "energy": 2,
        "orbs": 24,
        "kind": "power",
        "moveId": 333,
        "value": 1
      },
      {
        "cell": 1009040032,
        "x": 3, "y": -3, "z": 0,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1009040033,
        "x": 2, "y": -3, "z": 1,
        "name": "力量強化：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19010,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19010,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19010,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式或道具，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009040034,
        "x": 1, "y": -3, "z": 2,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1009040035,
        "x": 3, "y": -4, "z": 1,
        "name": "冰雹時招式計量槽加速２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12010502,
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
        "cell": 1009040036,
        "x": 2, "y": -4, "z": 2,
        "name": "冰錐：對手中招後賦予冰凍２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 333,
        "effect": {
          "id": 17041902,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 333,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "freeze",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。冰錐連續攻擊，這裡只算整個招式成功一次（「招式成功時」）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有３０％的機率會讓對手陷入冰凍狀態。"
      },
      {
        "cell": 1009040037,
        "x": -2, "y": 1, "z": 1,
        "name": "冰柱墜擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1009040038,
        "x": -3, "y": 2, "z": 1,
        "name": "沉著冷靜！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 10904,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10904,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10904,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式或道具，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009040039,
        "x": -2, "y": 2, "z": 0,
        "name": "冰柱墜擊：對手畏縮時威力提升２",
        "energy": 10,
        "orbs": 120,
        "kind": "passive",
        "moveId": 556,
        "effect": {
          "id": 13012502,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "targetFlinched",
              "moveId": 556
            }
          ],
          "notes": "階級 2 × 10% = +20%（引擎通用規則，遊戲資料沒有給百分比）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1009040040,
        "x": -1, "y": 2, "z": -1,
        "name": "冰柱墜擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1009040041,
        "x": -3, "y": 3, "z": 0,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009040042,
        "x": -2, "y": 3, "z": -1,
        "name": "冰柱墜擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1009040043,
        "x": -1, "y": 3, "z": -2,
        "name": "對手畏縮時拍組招式↑５",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16012105,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "targetFlinched"
            }
          ],
          "notes": "階級 5 × 10% = +50%（引擎通用規則，遊戲資料沒有給百分比）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1009040044,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1009040045,
        "x": -2, "y": 4, "z": -2,
        "name": "對手冰凍時拍組招式↑５",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012005,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "freeze"
              }
            }
          ],
          "notes": "階級 5 × 10% = +50%（引擎通用規則，遊戲資料沒有給百分比）。"
        },
        "encoded": true,
        "desc": "當對手陷入冰凍狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1009040046,
        "x": 0, "y": 3, "z": -3,
        "name": "最酷最強之冰柱墜擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 79800,
        "value": 25
      },
      {
        "cell": 1009040047,
        "x": 0, "y": -3, "z": 3,
        "name": "最酷最強之冰柱墜擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 79800,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex13010405",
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
        "notes": "塔專用潛能餅乾（itemId 依 PotentialItem 的 540000000264／540000000263，PotentialLot 707004 三選一之一）。效果絕佳時威力提升５ = 階級 5 × 10%。"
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
        ],
        "notes": "塔專用潛能餅乾（PotentialLot 707004 三選一之一）。擊中要害時威力提升３ = 階級 3 × 10%。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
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
        ],
        "notes": "塔專用潛能餅乾（PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。首次推出日期 2020-07-31 取自 PoMaTools 的 _startDate（1596175200000，UTC 06:00），資料版本 brybry 2.75。",
      "體系 物理攻擊型（Trainer.role 0）／EX體系 sprint（exRole 4）：這個版本的 Trainer 表沒有 exRole／EX 欄位（舊拍組在 v2.70 才補上 EX 體系，見 PoMaTools date.exRoleDate 2026/07/07），exRole 取自 PoMaTools（meta.exRole 4）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。",
      "寶可夢是穿山王（阿羅拉的樣子）（MonsterBase formId 70001）。沒有極巨化、超級進化或超覺醒資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組）。",
      "冰錐「連續攻擊對手２～５次」的次數是隨機的，傷害用平均 3.5 次；開了石盤「連續招式次數最大化」時固定 5 次（maxHits）。",
      "沒有模擬的石盤被動：冰雹時 HP 回復（只影響我方 HP）。冰雹無效只影響我方受傷。「冰雹時威力提升５」「對手冰凍時威力提升３」「對手畏縮時威力提升２」「拍組招式效果絕佳時威力↑３」「對手畏縮時拍組招式↑５」「對手冰凍時拍組招式↑５」依通用規則階級 × 10%，遊戲資料沒有直接給百分比；「冰雹時招式計量槽加速２」用引擎的 gaugeAccel。",
      "「招式後招式計量槽增加３」是 40% 機率、「招式後招式次數回復２」是 30% 機率、「寶可夢出招後防禦↑２」「對手中招後賦予冰凍２」是 30% 機率（MoveAndPassiveSkillDigit），都依「有機率的追加效果」設定表示；冰柱墜擊的 30% 畏縮同理。",
      "力量強化（19010）、沉著冷靜！（10904）屬於道具／訓練家招式，石盤上附在它們身上的被動（招式次數回復）用 afterTrainer 觸發。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000263，PotentialLot 707004 三選一）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
