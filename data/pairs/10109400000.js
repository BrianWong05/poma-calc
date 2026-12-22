/* 南廈（禮服）＆騎士蝸牛 — 來源：brybry 遊戲資料表（trainerId 10109400000，2026-12-14 取得，首次推出 2022-04-21）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10109400000",
    "releaseDate": "2022-04-21",
    "name": "南廈（禮服）＆騎士蝸牛",
    "short": "南廈（禮服）",
    "mon": "騎士蝸牛",
    "type": "bug",
    "weak": "fire",
    "role": "strikeP",
    "exRole": null,
    "rarity": 5,
    "category": "special",
    "tags": [
      "蟲",
      "合眾",
      "特別服裝",
      "眼鏡",
      "組隊對戰"
    ],
    "themeSkills": [
      {"tag": "蟲", "type": "bug", "atk": 30},
      {"tag": "合眾", "atk": 8},
      {"tag": "特別服裝", "atk": 9},
      {"tag": "眼鏡", "atk": 9},
      {"tag": "組隊對戰", "atk": 9}
    ],
    "stats": {
      "hp": [
        100,
        172,
        241,
        516,
        576,
        636,
        816
      ],
      "atk": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
      ],
      "def": [
        17,
        36,
        54,
        120,
        136,
        152,
        200
      ],
      "spa": [
        11,
        54,
        93,
        258,
        294,
        330,
        438
      ],
      "spd": [
        17,
        36,
        54,
        120,
        136,
        152,
        200
      ],
      "spe": [
        16,
        49,
        79,
        200,
        224,
        248,
        320
      ]
    },
    "moves": [
      {
        "id": 224,
        "name": "超級角擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "bug",
        "cat": "phys",
        "power": 189,
        "acc": 85,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 334,
        "name": "鐵壁",
        "desc": "提高自己的防禦２階段。",
        "group": "move",
        "type": "steel",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 2
          }
        ]
      },
      {
        "id": 14,
        "name": "劍舞",
        "desc": "提高自己的攻擊２階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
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
        "id": 11094,
        "name": "安全駕駛！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的命中率２階段。讓自己變成下次效果絕佳威力提升狀態。提高自己的下次物理招式威力增強１階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyField",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 2
          },
          {
            "op": "seNext",
            "who": "self"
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
      "id": 89600,
      "name": "朝勝利出發前進之蟲之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "bug",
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
        "id": 18098309,
        "name": "使出變化招式時擊中要害率提升９",
        "desc": "在寶可夢或訓練家使出變化招式時，會提高自己的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 1
              }
            ]
          },
          {
            "on": "afterTrainer",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「在寶可夢或訓練家使出變化招式時」：鐵壁、劍舞（寶可夢的變化招式，afterMove）和安全駕駛！（訓練家招式，afterTrainer）都會觸發；等級 9 沒有機率字樣，編成 100%。"
      },
      {
        "id": 17047902,
        "name": "寶可夢使出變化招式時賦予物理增強(１)２",
        "desc": "在寶可夢使出變化招式時，有３０％的機率會提高自己的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1,
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。只算寶可夢的變化招式（鐵壁、劍舞）；安全駕駛！是訓練家招式，不算。"
      },
      {
        "id": 16012401,
        "name": "依能力升幅拍組招式↑",
        "desc": "自己的能力提高得越多，拍組招式的威力就提高得越多。",
        "power": [
          {
            "scope": "sync",
            "perTotalStage": 0.06666666666666667,
            "includeCrit": true,
            "cap": 1.2
          }
        ],
        "notes": "「自己的能力提高得越多，拍組招式的威力就提高得越多」遊戲資料沒有倍率數字。依 Pasionavi 和 PoMaTools，七項能力和要害率的升幅合計，每階 +120% ÷ 18，最多 +120%；降低的不算。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1010940000,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "x": 1, "y": 0, "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010940001,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "x": 1, "y": -1, "z": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010940002,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "x": 0, "y": -1, "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010940003,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "x": -1, "y": 0, "z": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010940004,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "x": -1, "y": 1, "z": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010940005,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "x": 0, "y": 1, "z": -1,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010940006,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": 1, "z": -2,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010940007,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": 1, "z": -3,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010940008,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "x": 3, "y": 1, "z": -4,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010940009,
        "name": "超級角擊：命中率+5",
        "energy": 3,
        "orbs": 36,
        "x": 1, "y": 2, "z": -3,
        "kind": "accuracy",
        "moveId": 224,
        "value": 5
      },
      {
        "cell": 1010940010,
        "name": "超級角擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": 2, "y": 2, "z": -4,
        "kind": "power",
        "moveId": 224,
        "value": 2
      },
      {
        "cell": 1010940011,
        "name": "超級角擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": 3, "y": 2, "z": -5,
        "kind": "power",
        "moveId": 224,
        "value": 2
      },
      {
        "cell": 1010940012,
        "name": "超級角擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": 1, "y": 3, "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 224,
        "value": 2
      },
      {
        "cell": 1010940013,
        "name": "安全駕駛！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "x": 2, "y": 3, "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11094,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11094,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11094,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級 2 → 30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。這個招式是道具／訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010940014,
        "name": "超級角擊：命中率+10",
        "energy": 5,
        "orbs": 60,
        "x": 3, "y": 3, "z": -6,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 224,
        "value": 10
      },
      {
        "cell": 1010940015,
        "name": "攻擊+30",
        "energy": 10,
        "orbs": 120,
        "x": 1, "y": 4, "z": -5,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "atk",
        "value": 30
      },
      {
        "cell": 1010940016,
        "name": "寶可夢使出變化招式時招式計量槽增加１",
        "energy": 10,
        "orbs": 120,
        "x": 2, "y": 4, "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12021501,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "只算寶可夢的變化招式（鐵壁、劍舞）；安全駕駛！是訓練家招式，不觸發。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010940017,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": -1, "z": 2,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010940018,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": -2, "y": -1, "z": 3,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010940019,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "x": -3, "y": -1, "z": 4,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010940020,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": -2, "z": 3,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010940021,
        "name": "攻擊下降無效",
        "energy": 5,
        "orbs": 60,
        "x": -2, "y": -2, "z": 4,
        "kind": "passive",
        "effect": {
          "id": 18020101,
          "statImmune": [
            "atk"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1010940022,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "x": -3, "y": -2, "z": 5,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1010940023,
        "name": "劍舞：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "x": -1, "y": -3, "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 14,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 14,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010940024,
        "name": "上場時擊中要害率提升１",
        "energy": 10,
        "orbs": 120,
        "x": -2, "y": -3, "z": 5,
        "moveLevel": 2,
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
        "cell": 1010940025,
        "name": "防禦+20",
        "energy": 7,
        "orbs": 84,
        "x": -3, "y": -3, "z": 6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1010940026,
        "name": "劍舞：招式後攻擊提升１",
        "energy": 10,
        "orbs": 120,
        "x": -1, "y": -4, "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 14,
        "effect": {
          "id": 18045301,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 14,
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
          "notes": "等級 1 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊１階段。"
      },
      {
        "cell": 1010940027,
        "name": "劍舞：寶可夢使出變化招式時招式計量槽增加２",
        "energy": 10,
        "orbs": 120,
        "x": -2, "y": -4, "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 14,
        "effect": {
          "id": 12021502,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 14,
              "do": [
                {
                  "op": "gauge",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "綁在這招：這招（寶可夢的變化招式）使出時計量槽 +2。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1010940028,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": -1, "z": -1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010940029,
        "name": "冰雹無效",
        "energy": 5,
        "orbs": 60,
        "x": 3, "y": -2, "z": -1,
        "kind": "passive",
        "effect": {
          "id": 17010501,
          "notes": "不會受到冰雹所造成的傷害：只影響我方受到的傷害，引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1010940030,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "x": 2, "y": -2, "z": 0,
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1010940031,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": -2, "z": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010940032,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "x": 3, "y": -3, "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手攻擊不會擊中要害：只影響我方受到的傷害，引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1010940033,
        "name": "鐵壁：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "x": 2, "y": -3, "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 334,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 334,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010940034,
        "name": "鐵壁：招式後防禦提升１",
        "energy": 10,
        "orbs": 120,
        "x": 1, "y": -3, "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 334,
        "effect": {
          "id": 18046501,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 334,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "等級 1 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的防禦１階段。"
      },
      {
        "cell": 1010940035,
        "name": "依防禦升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "x": 3, "y": -4, "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012401,
          "power": [
            {
              "scope": "move",
              "stat": "def",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13012401）：自己的防禦每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的防禦提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1010940036,
        "name": "鐵壁：寶可夢使出變化招式時招式計量槽增加２",
        "energy": 10,
        "orbs": 120,
        "x": 2, "y": -4, "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 334,
        "effect": {
          "id": 12021502,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 334,
              "do": [
                {
                  "op": "gauge",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "綁在這招：這招（寶可夢的變化招式）使出時計量槽 +2。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1010940037,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "x": -2, "y": 1, "z": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010940038,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": -3, "y": 2, "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010940039,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "x": -2, "y": 2, "z": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010940040,
        "name": "超級角擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": -1, "y": 2, "z": -1,
        "kind": "power",
        "moveId": 224,
        "value": 2
      },
      {
        "cell": 1010940041,
        "name": "超級角擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": -3, "y": 3, "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 224,
        "value": 2
      },
      {
        "cell": 1010940042,
        "name": "超級角擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "x": -2, "y": 3, "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 224,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 224,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010940043,
        "name": "攻擊提升時拍組招式威力提升２",
        "energy": 10,
        "orbs": 120,
        "x": -1, "y": 3, "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16014802,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": {
                "k": "selfStatUp",
                "stat": "atk"
              }
            }
          ],
          "notes": "等級 2 → 拍組招式威力 +20%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當自己的攻擊提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1010940044,
        "name": "防禦提升時拍組招式威力提升３",
        "energy": 10,
        "orbs": 120,
        "x": -3, "y": 4, "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014903,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "def"
              }
            }
          ],
          "notes": "等級 3 → 拍組招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當自己的防禦提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1010940045,
        "name": "拍組招式後下次計量槽消耗０",
        "energy": 8,
        "orbs": 96,
        "x": -2, "y": 4, "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17043201,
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
        "encoded": true,
        "desc": "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1010940046,
        "name": "朝勝利出發前進之蟲之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "x": 0, "y": 3, "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 89600,
        "value": 25
      },
      {
        "cell": 1010940047,
        "name": "朝勝利出發前進之蟲之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "x": 0, "y": -3, "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 89600,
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
        "notes": "塔專用潛能餅乾（itemId 540000000356，PotentialLot 707004，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000356，PotentialLot 707004，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000356，PotentialLot 707004，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 special（Trainer 表 exclusivity 4、scoutMethod 1，特別服裝；PoMaTools meta.exclusivity 4）。體系 物理攻擊型（Trainer.role 0）；Trainer 表沒有 EX 欄位，PoMaTools exRole -1，所以 exRole 為 null。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2022-04-21 取自 PoMaTools 的 _startDate（1650520800000，UTC 06:00），資料版本 brybry 遊戲資料表（2026-12-14 取得）。",
      "主題技能 tags／themeSkills 依 Trainer.teamSkill1Id～5Id 的 TeamSkill、TeamSkillEffect、TeamSkillGrowth（等級 4）逐筆查得，並與 PoMaTools 的 themes 數值核對一致。",
      "這組拍組有 EX 造型（Trainer.exScheduleId 與 PoMaTools features.ex = true），但沒有 EX 體系；引擎沒有 EX 造型欄位，不影響數值，只記在這裡。",
      "沒有超級進化、極巨化、太晶化、超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。 專屬幸運技能為塔專用潛能餅乾（PotentialItem 540000000356，PotentialLot 707004）三選一。",
      "「安全駕駛！」是訓練家招式（Move.user Trainer，group trainer），綁在它的石盤被動用 afterTrainer；它讓我方場地變成招式計量槽加速狀態（gaugeAccelField）、自己的命中率＋２、下次效果絕佳威力提升、下次物理增強＋１。「鐵壁」「劍舞」是寶可夢的變化招式（afterMove）。",
      "被動「依能力升幅拍組招式↑」：資料表沒有倍率也沒有指定能力，依七項能力和要害率的升幅合計，每階 +120% ÷ 18，最多 +120%；石盤「攻擊提升時拍組招式威力提升２」「防禦提升時拍組招式威力提升３」依等級 × 10% 取 +20%、+30%，皆為估算。「依防禦升幅威力提升」依官方效果資料 13012401，招式每階 +5%、最多 +30%。",
      "石盤「招式後招式計量槽增加３」是 40％ 機率、「招式後招式次數回復２／３」是 30％／40％ 機率，都屬於有機率的追加效果，引擎依「有機率的追加效果」設定（預設當作沒發生）。",
      "沒有模擬的石盤被動：沙暴無效、冰雹無效、擊中要害無效只影響我方受到的傷害。「攻擊下降無效」「防禦下降無效」以 statImmune 表示。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
