/* 鬥也（2020秋季）＆大狼犬 — 來源：brybry 遊戲資料表（trainerId 10020400000，2026-12-14 取得，首次推出 2020-10-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10020400000",
    "releaseDate": "2020-10-15",
    "name": "鬥也（2020秋季）＆大狼犬",
    "short": "鬥也（2020秋季）",
    "mon": "大狼犬",
    "type": "dark",
    "weak": "fairy",
    "role": "strikeP",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "tech",
    "tags": [
      "惡",
      "合眾",
      "季節服裝",
      "甜點愛好者"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "type": "dark",
        "atk": 30
      },
      {
        "tag": "合眾",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "甜點愛好者",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        92,
        189,
        282,
        645,
        725,
        805,
        1045
      ],
      "atk": [
        19,
        68,
        113,
        300,
        340,
        380,
        500
      ],
      "def": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spa": [
        18,
        49,
        79,
        200,
        224,
        248,
        320
      ],
      "spd": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spe": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ]
    },
    "moves": [
      {
        "id": 242,
        "name": "咬碎",
        "desc": "有２０％的機率會降低對手的防禦１階段。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 0.2
          }
        ]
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
        "id": 38,
        "name": "捨身衝撞",
        "desc": "給予對手傷害後自己也會受到１／４的傷害。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 167,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "反衝（自己受到 1／4 傷害）未模擬。資料表的招式屬性是一般；被動「惡屬性替換」會把一般屬性的招式變成惡屬性，引擎沒有屬性替換機制，所以直接以惡屬性編碼（屬性相剋、領域和其他依屬性的加成都按惡屬性計算）。"
      },
      {
        "id": 10204,
        "name": "大嚇你一跳！",
        "desc": "提高自己的速度２階段。當自己陷入異常狀態時，則提高６階段。提高自己的擊中要害率２階段。降低自己的防禦和特防１階段。",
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
            "stat": "spe",
            "n": 2,
            "if": { "k": "not", "of": "selfAilment" }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 6,
            "if": "selfAilment"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1
          }
        ],
        "notes": "「當自己陷入異常狀態時，則提高６階段」：陷入異常時的 6 階段取代 2 階段，兩個階數用相反的條件分開寫，速度只算一次能力提高（allyStatUp）。"
      }
    ],
    "sync": {
      "id": 80800,
      "name": "享受夜晚之咬碎",
      "desc": "提高自己的擊中要害率１階段。",
      "group": "sync",
      "type": "dark",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "stat",
          "who": "self",
          "stat": "crit",
          "n": 1
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 18042101,
        "name": "其他拍組瀕死時攻擊↑１",
        "desc": "當自己以外的拍組陷入瀕死狀態時，會提高自己的攻擊１階段。",
        "triggers": [
          {
            "on": "otherFainted",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「自己以外的拍組」我方和對手都算，倒下一隻發動一次（otherFainted）：官方日文是「自分以外が」、英文是「another Pokémon on the field of play」，遊戲資料的條件值（u4=25 u5=4）也和「當我方陷入瀕死狀態時」（u5=2）不同。"
      },
      {
        "id": 12020804,
        "name": "其他拍組瀕死時招式計量槽增加４",
        "desc": "當自己以外的拍組陷入瀕死狀態時，會幫自己增加４條招式計量槽。",
        "triggers": [
          {
            "on": "otherFainted",
            "do": [
              {
                "op": "gauge",
                "n": 4
              }
            ]
          }
        ],
        "notes": "「自己以外的拍組」同上，我方和對手都算，倒下一隻發動一次。"
      },
      {
        "id": 13051201,
        "name": "惡屬性替換",
        "desc": "一般屬性的招式會變成惡屬性。",
        "notes": "一般屬性的招式變成惡屬性：引擎沒有屬性替換機制，已直接把唯一的一般屬性招式捨身衝撞編為惡屬性。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1002040000,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1002040001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1002040002,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1002040003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1002040004,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1002040005,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002040006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1002040007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002040008,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveId": 242,
        "kind": "power",
        "value": 3,
        "name": "咬碎：威力+3"
      },
      {
        "cell": 1002040009,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveId": 242,
        "kind": "power",
        "value": 3,
        "name": "咬碎：威力+3"
      },
      {
        "cell": 1002040010,
        "energy": 6,
        "orbs": 72,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveId": 242,
        "kind": "passive",
        "name": "咬碎：招式後招式計量槽增加２",
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 242,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002040011,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 2,
        "z": -5,
        "kind": "passive",
        "name": "依速度升幅威力提升",
        "effect": {
          "id": 13012301,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3,
              "value": 0
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1002040012,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "moveId": 242,
        "kind": "power",
        "value": 3,
        "name": "咬碎：威力+3"
      },
      {
        "cell": 1002040013,
        "energy": 6,
        "orbs": 72,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 20,
        "name": "防禦+20"
      },
      {
        "cell": 1002040014,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "id": 16010601,
          "power": [
            {
              "scope": "sync",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "stat": "atk",
              "value": 0
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010601），攻擊 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1002040015,
        "energy": 6,
        "orbs": 72,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 242,
        "kind": "passive",
        "name": "咬碎：招式後招式計量槽增加２",
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 242,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002040016,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "效果絕佳時威力提升１",
        "effect": {
          "id": 13010401,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "superEffective"
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1002040017,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1002040018,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveId": 38,
        "kind": "power",
        "value": 3,
        "name": "捨身衝撞：威力+3"
      },
      {
        "cell": 1002040019,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveId": 38,
        "kind": "power",
        "value": 3,
        "name": "捨身衝撞：威力+3"
      },
      {
        "cell": 1002040020,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002040021,
        "energy": 6,
        "orbs": 72,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveId": 38,
        "kind": "passive",
        "name": "捨身衝撞：招式後招式計量槽增加２",
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 38,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002040022,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -2,
        "z": 5,
        "kind": "passive",
        "name": "減輕反衝傷害５",
        "effect": {
          "id": 13020405,
          "notes": "減輕反衝傷害只影響自己的 HP，引擎沒有模擬反衝，未編碼。"
        },
        "encoded": false,
        "desc": "當使出的招式有反衝效果時，會減輕反衝對自己所造成的傷害。"
      },
      {
        "cell": 1002040023,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "moveId": 38,
        "kind": "power",
        "value": 3,
        "name": "捨身衝撞：威力+3"
      },
      {
        "cell": 1002040024,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "減輕反衝傷害５",
        "effect": {
          "id": 13020405,
          "notes": "減輕反衝傷害只影響自己的 HP，引擎沒有模擬反衝，未編碼。"
        },
        "encoded": false,
        "desc": "當使出的招式有反衝效果時，會減輕反衝對自己所造成的傷害。"
      },
      {
        "cell": 1002040025,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1002040026,
        "energy": 6,
        "orbs": 72,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "moveId": 38,
        "kind": "passive",
        "name": "捨身衝撞：招式後招式計量槽增加２",
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 38,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002040027,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時攻擊下降Ｇ１",
        "effect": {
          "id": 18040101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的攻擊１階段。"
      },
      {
        "cell": 1002040028,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1002040029,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveId": 38,
        "kind": "power",
        "value": 3,
        "name": "捨身衝撞：威力+3"
      },
      {
        "cell": 1002040030,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveId": 10204,
        "kind": "passive",
        "name": "大嚇你一跳！：招式後招式次數回復２",
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10204,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10204,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002040031,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": -2,
        "z": 1,
        "kind": "passive",
        "name": "速度下降無效",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1002040032,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1002040033,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "moveId": 38,
        "kind": "power",
        "value": 3,
        "name": "捨身衝撞：威力+3"
      },
      {
        "cell": 1002040034,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "異常狀態時威力提升５",
        "effect": {
          "id": 13010305,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "selfAilment"
            }
          ],
          "notes": "等級 5 → +50%（官方效果資料 13010305，PoMaTools 也是 +50%）。"
        },
        "encoded": true,
        "desc": "當自己陷入異常狀態時，會提高招式的威力。"
      },
      {
        "cell": 1002040035,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次危機時ＨＰ回復４",
        "effect": {
          "id": 11010104,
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
        "cell": 1002040036,
        "energy": 6,
        "orbs": 72,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "spd",
        "value": 20,
        "name": "特防+20"
      },
      {
        "cell": 1002040037,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1002040038,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveId": 242,
        "kind": "power",
        "value": 3,
        "name": "咬碎：威力+3"
      },
      {
        "cell": 1002040039,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveId": 19010,
        "kind": "passive",
        "name": "力量強化：招式後招式次數回復２",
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002040040,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 2,
        "z": -1,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1002040041,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "依對手防禦降幅威力↑",
        "effect": {
          "id": 13013801,
          "power": [
            {
              "scope": "move",
              "perStage": 0.05,
              "stat": "def",
              "target": "enemy",
              "cap": 0.3,
              "value": 0
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013801）：對手防禦每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1002040042,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 242,
        "kind": "power",
        "value": 3,
        "name": "咬碎：威力+3"
      },
      {
        "cell": 1002040043,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時速度提升１",
        "effect": {
          "id": 18041801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的速度１階段。"
      },
      {
        "cell": 1002040044,
        "energy": 6,
        "orbs": 72,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "atk",
        "value": 20,
        "name": "攻擊+20"
      },
      {
        "cell": 1002040045,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "moveId": 242,
        "kind": "passive",
        "name": "咬碎：下降機率提升１",
        "effect": {
          "id": 22010301,
          "statDropChanceMultiplier": 2,
          "notes": "下降機率提升１：依官方效果資料 22010301，成功率變成 2 倍。只提高咬碎本身的追加效果：咬碎的防禦−1 20% → 40%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1002040046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "moveId": 80800,
        "kind": "power",
        "value": 25,
        "name": "享受夜晚之咬碎：威力+25"
      },
      {
        "cell": 1002040047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "moveId": 80800,
        "kind": "power",
        "value": 25,
        "name": "享受夜晚之咬碎：威力+25"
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
        "notes": "塔專用潛能餅乾（itemId 540000000275，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000275，PotentialLot 707004 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000275，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表沒有 exRole 欄位（這組是 2.70 才補上 EX 體系的舊拍組）：Trainer 表 role 0；exRole 3 取自 PoMaTools（sync_meta_list／拍組頁，exRoleDate 2026/07/07）。依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeP、exRole tech。",
      "分類 seasonal（季節）：Trainer 表 exclusivity 3、PoMaTools exclusivity 3；首次推出日期取 PoMaTools meta._startDate 1602741600000 → 2020-10-15（UTC）。沒有超覺醒、超級進化、極巨化或太晶化資料。",
      "被動「惡屬性替換」：一般屬性招式（捨身衝撞）變成惡屬性。引擎沒有屬性替換機制，已直接把捨身衝撞編為惡屬性（Move 表是一般，type 1）。",
      "捨身衝撞的反衝傷害、石盤「減輕反衝傷害５」未模擬（只影響自己的 HP）。",
      "石盤「下降機率提升１」：咬碎降低防禦的機率 20%，依官方效果資料編成 ×２（20% → 40%）。咬碎的 20% 和其他降能力、計量槽、使用次數回復的機率都依「有機率的追加效果」設定（預設當作沒發生）。",
      "「依速度升幅威力提升」「依對手防禦降幅威力↑」依官方效果資料 13012301、13013801，招式每階 +5%、最多 +30%；「效果絕佳時威力提升１」依等級 × 10%。「依攻擊升幅拍組招式↑」依官方效果資料 16010601 逐階計算。",
      "石盤「招式後招式次數回復２」掛在道具力量強化和訓練家招式大嚇你一跳上，依規則用 afterTrainer 加 moveId。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾（itemId 540000000275，PotentialLot 707004 三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
