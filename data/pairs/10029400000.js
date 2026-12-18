/* 亞莎（工作服）＆熔岩蝸牛 — 來源：brybry 遊戲資料表（trainerId 10029400000，初登場 v2.68.0） */
(function (root) {
  const PAIR = {
    "id": "10029400000",
    "releaseDate": "2026-05-15",
    "name": "亞莎（工作服）＆熔岩蝸牛",
    "short": "亞莎（工作服）",
    "mon": "熔岩蝸牛",
    "type": "fire",
    "weak": "ground",
    "role": "sprint",
    "exRole": "strikeS",
    "rarity": 5,
    "category": "special",
    "tags": [
      "火",
      "豐緣",
      "道館館主",
      "特別服裝",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "atk": 24,
        "type": "fire",
        "spe": 24
      },
      {
        "tag": "豐緣",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "道館館主",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "特別服裝",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "鬥志昂揚",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        96,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        12,
        48,
        81,
        213,
        241,
        269,
        353
      ],
      "def": [
        23,
        46,
        67,
        155,
        171,
        187,
        235
      ],
      "spa": [
        22,
        84,
        141,
        372,
        420,
        468,
        612
      ],
      "spd": [
        18,
        38,
        56,
        133,
        149,
        165,
        213
      ],
      "spe": [
        10,
        50,
        89,
        243,
        275,
        307,
        403
      ]
    },
    "moves": [
      {
        "id": 83,
        "name": "火焰旋渦",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 38,
        "acc": 85,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap",
            "chance": 1
          }
        ]
      },
      {
        "id": 19021,
        "name": "防禦強化Ｇ",
        "desc": "提高我方全體拍組的防禦２階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2,
            "chance": 1
          }
        ]
      },
      {
        "id": 6194,
        "name": "溫熱之煉獄",
        "desc": "【開放條件】當自己的氣魄為１以上時【封印條件】無攻擊必定會命中。讓對手陷入灼傷狀態。",
        "group": "buddy",
        "type": "fire",
        "cat": "spec",
        "power": 500,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 1
          }
        ],
        "requires": {
          "k": "hasSyncBuff"
        },
        "requiresLabel": "當自己的氣魄為１以上時",
        "opensOnce": true
      },
      {
        "id": 10294,
        "name": "溫度還可以嗎？",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。讓我方變成下次傷害防禦狀態。讓我方變成挺住狀態。",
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
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ],
        "notes": "下次傷害防禦狀態、挺住狀態尚未模擬。"
      }
    ],
    "sync": {
      "id": 200201,
      "name": "熱呼呼泉煙繚繞之太晶爆發",
      "desc": "自己的特攻提高得越多，威力就越大。",
      "group": "sync",
      "type": "fire",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spa"
    },
    "max": null,
    "teraMove": {
      "id": 4055,
      "name": "太晶爆發・赤銅",
      "desc": "攻擊必定會命中。即使對象為複數，招式的威力也不會降低。首次使出此招式攻擊成功時，會讓對手陷入特殊招式爆擊狀態。首次使出此招式攻擊成功時，會讓自己發動拍組招式所需的行動數減少３次。當自己的氣魄沒有提高且此招式的使用次數在２次以下（含２次）時，威力會變成１０倍。當自己的氣魄提高或此招式的使用次數在３次以上（含３次）時，會讓自己變成下次計量槽消耗０狀態。",
      "group": "move",
      "type": "fire",
      "cat": "spec",
      "power": 80,
      "acc": 0,
      "gauge": 2,
      "uses": 0,
      "target": "oppAll",
      "noSpread": true,
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "onFirstHit": [
        {
          "op": "break",
          "who": "hitTargets",
          "cat": "spec"
        },
        {
          "op": "syncCd",
          "n": -3
        }
      ],
      "powerIf": [
        {
          "cond": {
            "k": "and",
            "of": [
              {
                "k": "noSyncBuff"
              },
              {
                "k": "cast",
                "moveId": 4055,
                "max": 1
              }
            ]
          },
          "mult": 10,
          "label": "氣魄未提升且第１、２次使出"
        }
      ],
      "onHit": [
        {
          "op": "freeNext",
          "who": "self",
          "if": {
            "k": "hasSyncBuff"
          }
        },
        {
          "op": "freeNext",
          "who": "self",
          "if": {
            "k": "cast",
            "moveId": 4055,
            "min": 2
          }
        }
      ]
    },
    "passives": [
      {
        "id": 33010201,
        "name": "首次上場時拍組火太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為火屬性。",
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
        "id": 19065505,
        "name": "首次上場時變成晴天＆晴天時間延長５",
        "desc": "首次上場時，會將天氣變成日照強烈的狀態。天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "weather",
                "key": "sunny",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "weather",
            "key": "sunny",
            "sec": 50
          }
        ]
      },
      {
        "id": 18050901,
        "name": "拍組招式瞄準要害１",
        "desc": "使出拍組招式攻擊時，容易擊中要害。",
        "critStage": [
          {
            "scope": "sync",
            "n": 1
          }
        ]
      },
      {
        "id": 99041201,
        "name": "熱情的泉煙",
        "desc": "拍組太晶化時，會發揮下列所有效果。提高自己的特攻４階段。提高自己的擊中要害率３階段。讓自己變成下次效果絕佳威力提升狀態。提高自己的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "onTera",
            "do": [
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
              },
              {
                "op": "seNext",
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
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1002940000,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1002940001,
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
        "cell": 1002940002,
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
        "cell": 1002940003,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1002940004,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1002940005,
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
        "cell": 1002940006,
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
        "cell": 1002940007,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1002940008,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 83,
        "value": 4,
        "name": "火焰旋渦：威力+4"
      },
      {
        "cell": 1002940009,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 83,
        "value": 4,
        "name": "火焰旋渦：威力+4"
      },
      {
        "cell": 1002940010,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 83,
        "value": 4,
        "name": "火焰旋渦：威力+4"
      },
      {
        "cell": 1002940011,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 83,
        "kind": "passive",
        "name": "火焰旋渦：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 83,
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
        "cell": 1002940012,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "moveId": 83,
        "kind": "passive",
        "name": "火焰旋渦：攻擊時速度提升Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 83,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1002940013,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "moveId": 83,
        "kind": "passive",
        "name": "火焰旋渦：攻擊時賦予變化Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 83,
              "if": {
                "k": "inflictedOnTarget",
                "kind": "trap"
              },
              "do": [
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "trap"
                }
              ]
            }
          ],
          "notes": "火焰旋渦的束縛是 100%，成功讓目標新陷入束縛時，才向其他對手擴散。"
        },
        "encoded": true,
        "desc": "當招式的追加效果讓對手陷入狀態變化時，會讓對手全體拍組陷入相同的狀態變化。"
      },
      {
        "cell": 1002940014,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊妨害狀態對手時能力下降２階段９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetInterference"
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
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1002940015,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002940016,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1002940017,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6194,
        "value": 2,
        "name": "溫熱之煉獄：威力+2"
      },
      {
        "cell": 1002940018,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6194,
        "value": 2,
        "name": "溫熱之煉獄：威力+2"
      },
      {
        "cell": 1002940019,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6194,
        "value": 2,
        "name": "溫熱之煉獄：威力+2"
      },
      {
        "cell": 1002940020,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6194,
        "kind": "passive",
        "name": "溫熱之煉獄：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6194,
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
        "cell": 1002940021,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "效果絕佳時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "superEffective"
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1002940022,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "spa",
        "value": 20,
        "name": "特攻+20"
      },
      {
        "cell": 1002940023,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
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
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1002940024,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1002940025,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1002940026,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "冰凍無效",
        "effect": {
          "immune": [
            "freeze"
          ]
        },
        "encoded": true,
        "desc": "不會陷入冰凍狀態。"
      },
      {
        "cell": 1002940027,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1002940028,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6194,
        "value": 2,
        "name": "溫熱之煉獄：威力+2"
      },
      {
        "cell": 1002940029,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6194,
        "value": 2,
        "name": "溫熱之煉獄：威力+2"
      },
      {
        "cell": 1002940030,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1002940031,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 4055,
        "kind": "passive",
        "name": "太晶爆發・赤銅：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4055,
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
        "cell": 1002940032,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "晴天時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002940033,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時特殊增強２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1002940034,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "氣魄為０時招式後賦予特殊增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
              "if": {
                "k": "noSyncBuff"
              },
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當自己的氣魄沒有提高且招式成功時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1002940035,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1002940036,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002940037,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1002940038,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 83,
        "value": 4,
        "name": "火焰旋渦：威力+4"
      },
      {
        "cell": 1002940039,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 83,
        "value": 4,
        "name": "火焰旋渦：威力+4"
      },
      {
        "cell": 1002940040,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 83,
        "value": 15,
        "name": "火焰旋渦：命中率+15"
      },
      {
        "cell": 1002940041,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "moveId": 19021,
        "kind": "passive",
        "name": "防禦強化Ｇ：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19021,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002940042,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 10294,
        "kind": "passive",
        "name": "溫度還可以嗎？：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10294,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10294,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002940043,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "晴天時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1002940044,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後特殊增強３",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "n": 3,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高自己的下次特殊招式威力增強３階段。"
      },
      {
        "cell": 1002940045,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "晴天時拍組招式威力提升９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高拍組招式的威力。"
      },
      {
        "cell": 1002940046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200201,
        "value": 25,
        "name": "熱呼呼泉煙繚繞之太晶爆發：威力+25"
      },
      {
        "cell": 1002940047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200201,
        "value": 25,
        "name": "熱呼呼泉煙繚繞之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16010304,
        "name": "拍組招式效果絕佳時威力↑４",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky16010304"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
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
        ],
        "key": "arcLucky12020109"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          },
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "key": "arcLucky15014501"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
