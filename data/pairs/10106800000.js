/* 小菊兒（合眾）＆電飛鼠 — 來源：brybry 遊戲資料表（trainerId 10106800000，2026-12-14 取得，首次推出 2021-12-09）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10106800000",
    "releaseDate": "2021-12-09",
    "name": "小菊兒（合眾）＆電飛鼠",
    "short": "小菊兒（合眾）",
    "mon": "電飛鼠",
    "type": "electric",
    "weak": "ice",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "電",
      "合眾",
      "道館館主",
      "鬥志昂揚",
      "表演家"
    ],
    "themeSkills": [
      {"tag": "電", "hp": 24, "type": "electric", "atk": 24},
      {"tag": "合眾", "hp": 7, "atk": 4},
      {"tag": "道館館主", "hp": 7, "atk": 4},
      {"tag": "鬥志昂揚", "hp": 8, "atk": 5},
      {"tag": "表演家", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        88,
        172,
        250,
        569,
        637,
        705,
        909
      ],
      "atk": [
        20,
        69,
        114,
        290,
        330,
        370,
        490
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
        20,
        69,
        114,
        290,
        330,
        370,
        490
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
        12,
        55,
        94,
        259,
        295,
        331,
        439
      ]
    },
    "moves": [
      {
        "id": 84,
        "name": "電擊",
        "desc": "有１０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 17,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "paralysis",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 609,
        "name": "蹭蹭臉頰",
        "desc": "讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "phys",
        "power": 20,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "paralysis"
          }
        ]
      },
      {
        "id": 113,
        "name": "光牆",
        "desc": "讓我方場地變成減輕特殊傷害狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 3,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "reductionField",
            "cat": "spec"
          }
        ]
      },
      {
        "id": 11068,
        "name": "綻放耀眼光輝！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的特攻４階段。提高我方全體拍組的特防２階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          }
        ],
        "notes": "Move 表的對象是 AllyAll；說明的第一、二句是「自己」，編成自己。"
      }
    ],
    "sync": {
      "id": 88200,
      "name": "讓你神魂顛倒之電之光線",
      "desc": "對手的能力降低得越多，威力就越大。",
      "group": "sync",
      "type": "electric",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "enemy",
      "notes": "「對手的能力降低得越多，威力就越大」遊戲資料沒有倍率數字，依 Pasionavi 和 ScipocketEX，目標能力降幅合計每階 +120% ÷ 18，18 階達到 ×2.2。"
    },
    "max": {
      "id": 7028,
      "name": "極巨閃電",
      "desc": "將場地變成電氣場地。",
      "group": "max",
      "type": "electric",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "terrain",
          "type": "electric",
          "ex": false
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「極巨閃電」（電、特殊，7028）、moveDynamax2Id 是「極巨閃電」（電、物理，7027）、moveDynamax3Id 是「極巨防壁」（7039，讓我方變成下次傷害防禦狀態）。max 取第 1 招位置的特殊版，物理版（威力 400、將場地變成電氣場地）和極巨防壁在 otherMax；極巨防壁的下次傷害防禦未模擬。"
    },
    "otherMax": [
      {
        "id": 7027,
        "name": "極巨閃電",
        "desc": "將場地變成電氣場地。",
        "group": "max",
        "type": "electric",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "terrain",
            "type": "electric",
            "ex": false
          }
        ]
      },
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
      }
    ],
    "passives": [
      {
        "id": 18097109,
        "name": "攻擊麻痺中的對手時５種能力下降９",
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防和速度１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "paralysis"
            },
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "atk",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spe",
                "n": -1
              }
            ]
          }
        ],
        "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。條件在招式本身的追加效果（蹭蹭臉頰的麻痺）之後判斷。"
      },
      {
        "id": 17043101,
        "name": "上場時下次計量槽消耗０",
        "desc": "上場時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "battleStart",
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
        "id": 17045709,
        "name": "攻擊時賦予異常狀態Ｇ９",
        "desc": "當招式的追加效果讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "moveId": 609,
            "if": {
              "k": "inflictedOnTarget",
              "kind": "paralysis"
            },
            "do": [
              {
                "op": "status",
                "who": "opps",
                "kind": "paralysis"
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 84,
            "if": {
              "k": "inflictedOnTarget",
              "kind": "paralysis"
            },
            "do": [
              {
                "op": "status",
                "who": "opps",
                "kind": "paralysis"
              }
            ]
          }
        ],
        "notes": "招式的追加效果讓對手陷入麻痺時，對手全體拍組也陷入麻痺：本拍組只有蹭蹭臉頰（100%）和電擊（10%，依「有機率的追加效果」設定）會讓對手麻痺，所以編成這兩招成功讓目標新陷入麻痺時才向其他對手擴散。"
      }
    ],
    "saPassive": {
      "id": 32016601,
      "name": "閃耀大美女",
      "desc": "當對手陷入麻痺狀態時，會提高自己的拍組極巨化招式的威力。當場地為電氣場地時，會提高我方全體拍組的招式的威力。場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。",
      "power": [
        {
          "scope": "max",
          "value": 0.5,
          "cond": {
            "k": "targetStatusKind",
            "kind": "paralysis"
          }
        },
        {
          "scope": "move",
          "who": "allies",
          "value": 0.3,
          "cond": {
            "k": "terrain",
            "type": "electric"
          }
        }
      ],
      "extends": [
        {
          "field": "terrain",
          "key": "electric",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：16014005 對手麻痺時拍組極巨化招式提升５（+50%）、13018903 電氣場地時威力提升Ｇ３（我方全體招式 +30%）、19026603 電氣場地時間延長３（依規則延長 N×10 秒 = 30 秒）；百分比依官方效果資料。"
    },
    "grid": [
      {
        "cell": 1010680000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010680001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010680002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010680003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010680004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010680005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010680006,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010680007,
        "x": 2, "y": 1, "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010680008,
        "x": 1, "y": 2, "z": -3,
        "name": "蹭蹭臉頰：威力+5",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 609,
        "value": 5
      },
      {
        "cell": 1010680009,
        "x": 3, "y": 1, "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010680010,
        "x": 2, "y": 2, "z": -4,
        "name": "蹭蹭臉頰：威力+5",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 609,
        "value": 5
      },
      {
        "cell": 1010680011,
        "x": 1, "y": 3, "z": -4,
        "name": "蹭蹭臉頰：威力+5",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 609,
        "value": 5
      },
      {
        "cell": 1010680012,
        "x": 3, "y": 2, "z": -5,
        "name": "蹭蹭臉頰：威力+5",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 609,
        "value": 5
      },
      {
        "cell": 1010680013,
        "x": 2, "y": 3, "z": -5,
        "name": "蹭蹭臉頰：攻擊時攻擊提升3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 609,
        "effect": {
          "id": 18040603,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 609,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會提高自己的攻擊１階段。"
      },
      {
        "cell": 1010680014,
        "x": 1, "y": 4, "z": -5,
        "name": "蹭蹭臉頰：對手麻痺時威力提升4",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 609,
        "effect": {
          "id": 13011204,
          "power": [
            {
              "scope": "move",
              "moveId": 609,
              "value": 0.4,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 4 → 招式威力 +40%（通用規則：等級 × 10%）。條件在招式本身的麻痺追加效果之前判斷（對手原本就要處於麻痺狀態）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1010680015,
        "x": 3, "y": 3, "z": -6,
        "name": "蹭蹭臉頰：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 609,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 609,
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
        "cell": 1010680016,
        "x": 2, "y": 4, "z": -6,
        "name": "效果絕佳時威力提升4",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13010404,
          "power": [
            {
              "scope": "move",
              "value": 0.4,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 4 → +40%（官方效果資料 13010404）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1010680017,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010680018,
        "x": -3, "y": 1, "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010680019,
        "x": -2, "y": 0, "z": 2,
        "name": "電擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1010680020,
        "x": -3, "y": 0, "z": 3,
        "name": "電擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1010680021,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1010680022,
        "x": -2, "y": -1, "z": 3,
        "name": "綻放耀眼光輝！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11068,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11068,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11068,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010680023,
        "x": -3, "y": -1, "z": 4,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1010680024,
        "x": -1, "y": -2, "z": 3,
        "name": "拍組極巨化招式後防禦提升2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18096002,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會提高自己的防禦２階段。"
      },
      {
        "cell": 1010680025,
        "x": -2, "y": -2, "z": 4,
        "name": "對手麻痺時拍組極巨化招式提升3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014003,
          "power": [
            {
              "scope": "max",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 3 → 拍組極巨化招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組極巨化招式的威力。"
      },
      {
        "cell": 1010680026,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010680027,
        "x": 3, "y": -2, "z": -1,
        "name": "蹭蹭臉頰：威力+5",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 609,
        "value": 5
      },
      {
        "cell": 1010680028,
        "x": 2, "y": -2, "z": 0,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010680029,
        "x": 1, "y": -2, "z": 1,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1010680030,
        "x": 3, "y": -3, "z": 0,
        "name": "光牆：招式後招式計量槽增加3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 113,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 113,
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
        "cell": 1010680031,
        "x": 2, "y": -3, "z": 1,
        "name": "蹭蹭臉頰：威力+5",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 609,
        "value": 5
      },
      {
        "cell": 1010680032,
        "x": 1, "y": -3, "z": 2,
        "name": "光牆：招式後特防提升Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 113,
        "effect": {
          "id": 18048701,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 113,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特防１階段。"
      },
      {
        "cell": 1010680033,
        "x": 3, "y": -4, "z": 1,
        "name": "光牆：招式後招式次數回復2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 113,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 113,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 113,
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
        "cell": 1010680034,
        "x": 2, "y": -4, "z": 2,
        "name": "極巨防壁：拍組極巨化招式後特防提升Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 7039,
        "effect": {
          "id": 18097402,
          "triggers": [
            {
              "on": "afterMax",
              "moveId": 7039,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "這格掛在「極巨防壁」（7039）上，只有使出極巨防壁當拍組極巨化招式時才會發動。"
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會提高我方全體拍組的特防２階段。"
      },
      {
        "cell": 1010680035,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010680036,
        "x": -2, "y": 3, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010680037,
        "x": -1, "y": 3, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010680038,
        "x": -3, "y": 4, "z": -1,
        "name": "電擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1010680039,
        "x": -2, "y": 4, "z": -2,
        "name": "電擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1010680040,
        "x": -3, "y": 5, "z": -2,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1010680041,
        "x": -1, "y": 4, "z": -3,
        "name": "電擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1010680042,
        "x": -2, "y": 5, "z": -3,
        "name": "電擊：招式後招式計量槽增加3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 84,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 84,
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
        "cell": 1010680043,
        "x": -3, "y": 6, "z": -3,
        "name": "電擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1010680044,
        "x": -1, "y": 5, "z": -4,
        "name": "攻擊麻痺中的對手時5種能力下降1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18097101,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 0.2
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.2,
                  "sameRoll": true
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1,
                  "chance": 0.2,
                  "sameRoll": true
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 0.2,
                  "sameRoll": true
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1,
                  "chance": 0.2,
                  "sameRoll": true
                }
              ]
            }
          ],
          "notes": "20% 機率，依「有機率的追加效果」設定（預設當作沒發生）。只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，有２０％的機率會降低對手的攻擊、防禦、特攻、特防和速度１階段。"
      },
      {
        "cell": 1010680045,
        "x": -2, "y": 6, "z": -4,
        "name": "電擊：攻擊時賦予畏縮1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 84,
        "effect": {
          "id": 17041301,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 84,
              "do": [
                {
                  "op": "status",
                  "who": "target",
                  "kind": "flinch",
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率畏縮，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有２０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1010680046,
        "x": 0, "y": 3, "z": -3,
        "name": "讓你神魂顛倒之電之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 88200,
        "value": 25
      },
      {
        "cell": 1010680047,
        "x": 0, "y": -3, "z": 3,
        "name": "讓你神魂顛倒之電之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 88200,
        "value": 25
      },
      {
        "cell": 1010680048,
        "x": 0, "y": 2, "z": -2,
        "name": "對手麻痺時威力提升3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13011203,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 3 → 招式威力 +30%（通用規則：等級 × 10%）。條件在招式本身的麻痺追加效果之前判斷（對手原本就要處於麻痺狀態）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1010680049,
        "x": 0, "y": 4, "z": -4,
        "name": "寶可夢出招後要害率↑9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18043609,
          "triggers": [
            {
              "on": "afterMove",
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
          "notes": "只在寶可夢招式使出時觸發，訓練家招式和道具不算。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1010680050,
        "x": 0, "y": 5, "z": -5,
        "name": "首次拍組招式後變成電氣場地",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 19021801,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "terrain",
                  "type": "electric",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將場地變成電氣場地。"
      },
      {
        "cell": 1010680051,
        "x": 0, "y": -2, "z": 2,
        "name": "對手麻痺時拍組招式↑2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16011002,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 2 → 拍組招式威力 +20%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1010680052,
        "x": -1, "y": -3, "z": 4,
        "name": "拍組極巨化招式後計數加速2",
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
        "cell": 1010680053,
        "x": 1, "y": -4, "z": 3,
        "name": "依對手能力降幅拍組招式威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 16014201,
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.067,
              "cap": 1.2,
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料 16014201：把這個目標對手所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）降低的階數加總，每階 +6.7%，最多 +120%；上升的不算。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000335，PotentialLot 707006 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000335，PotentialLot 707006 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000335，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "role／exRole／rarity 以 PoMaTools 為準（體系 tech、EX 體系 sprint、★5）；Trainer 表 role 3，舊拍組的 Trainer 表沒有 EX 體系欄位。PoMaTools 標示有 EX 立繪（EX 與首次推出同日），立繪不影響計算。",
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2021-12-09 取自 PoMaTools 的 _startDate（UTC，2021-12-09T06:00:00Z）。",
      "極巨化：max 是第 1 招位置的「極巨閃電」（7028，特殊，將場地變成電氣場地），物理版極巨閃電（7027，威力與效果相同）和極巨防壁（7039）在 otherMax；極巨防壁的下次傷害防禦未模擬。極巨化形態（MonsterVariation form 4）能力倍率皆為 100%，沒有 megaScale。石盤「極巨防壁：拍組極巨化招式後特防提升Ｇ２」掛在極巨防壁上，編成 moveId 7039，只有選極巨防壁時發動。",
      "「光牆」讓我方場地變成減輕特殊傷害狀態（引擎不計我方受到的傷害，只給條件用）；「綻放耀眼光輝！」Move 表對象為 AllyAll，說明的第一、二句是「自己」，編成自己減少拍組招式所需行動數 1 次、特攻 +4，我方全體特防 +2。",
      "電擊 10% 麻痺、蹭蹭臉頰必定麻痺。被動「攻擊時賦予異常狀態Ｇ９」編成這兩招命中時對手全體麻痺（電擊依「有機率的追加效果」設定）；「對手麻痺時…」類威力加成以 targetStatusKind paralysis 判斷，招式本身的威力計算在麻痺追加效果之前，所以蹭蹭臉頰要先有一次麻痺才吃到加成。",
      "「攻擊麻痺中的對手時５種能力下降」（被動 100%、石盤 20%）只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式；條件在招式本身的追加效果之後判斷，所以蹭蹭臉頰把對手麻痺後同一次攻擊也會觸發。",
      "石盤「蹭蹭臉頰：攻擊時攻擊提升３」（40%）、「招式後招式計量槽增加３」（40%）、「招式後招式次數回復２」（30%）、「電擊：攻擊時賦予畏縮１」（20%）等機率效果依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具的石盤依規則用 afterTrainer 加 moveId。",
      "「依對手能力降幅拍組招式威力提升」依官方效果資料 16014201：每階 +6.7%，最多 +120%；其他各種威力提升百分比依官方效果資料。",
      "專屬幸運技能（塔專用潛能餅乾，itemId 540000000335，PotentialLot 707006）三選一：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
