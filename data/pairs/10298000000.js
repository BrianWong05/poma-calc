/* 吉尼亞＆奇麒麟 — 來源：brybry 遊戲資料表（trainerId 10298000000，2026-12-14 取得，首次推出 2024-03-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10298000000",
    "releaseDate": "2024-03-31",
    "name": "吉尼亞＆奇麒麟",
    "short": "吉尼亞",
    "mon": "奇麒麟",
    "type": "psychic",
    "weak": "bug",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "超能力",
      "帕底亞",
      "知識豐富",
      "機械愛好者",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "超能力", "hp": 24, "type": "psychic", "atk": 24},
      {"tag": "帕底亞", "hp": 7, "atk": 4},
      {"tag": "知識豐富", "hp": 8, "atk": 5},
      {"tag": "機械愛好者", "hp": 8, "atk": 5},
      {"tag": "我行我素", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        115,
        196,
        274,
        582,
        646,
        710,
        902
      ],
      "atk": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "def": [
        8,
        31,
        52,
        140,
        156,
        172,
        220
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
        8,
        31,
        52,
        140,
        156,
        172,
        220
      ],
      "spe": [
        13,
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
        "id": 888,
        "name": "雙光束",
        "desc": "連續攻擊２次。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 25,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hits": 2,
        "notes": "連續攻擊２次，power 25 是每一擊的威力。"
      },
      {
        "id": 18501,
        "name": "木子果",
        "desc": "解除我方的異常狀態。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 3,
        "target": "ally1",
        "onUse": [
          {
            "op": "cure",
            "who": "allyTarget",
            "kinds": [
              "paralysis",
              "poison",
              "toxic",
              "burn",
              "sleep",
              "freeze"
            ]
          }
        ],
        "notes": "Move 標籤 33554432＝樹果（lsd move_tag）；這是這組唯一有樹果效果的招式，被動、石盤的「有樹果效果的招式」都用 moveId 18501 表示。寶可夢的道具類招式（group item，計量槽 ０）。"
      },
      {
        "id": 6054,
        "name": "原型輔助力量",
        "desc": "【開放條件】自己提高的能力總計為１０階段以上時【封印條件】自己提高的能力總計為９階段以下時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。自己的能力提高得越多，威力就越大。消耗自己提高的所有能力。",
        "group": "buddy",
        "type": "psychic",
        "cat": "spec",
        "power": 150,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "requires": {
          "k": "statUpTotal",
          "n": 10
        },
        "requiresLabel": "自己提高的能力總計為１０階段以上時",
        "alwaysCrit": true,
        "powerByTotalStages": {
          "perStage": 0.1
        },
        "onUse": [
          {
            "op": "clearPositiveStat",
            "stat": "atk"
          },
          {
            "op": "clearPositiveStat",
            "stat": "def"
          },
          {
            "op": "clearPositiveStat",
            "stat": "spa"
          },
          {
            "op": "clearPositiveStat",
            "stat": "spd"
          },
          {
            "op": "clearPositiveStat",
            "stat": "spe"
          },
          {
            "op": "clearPositiveStat",
            "stat": "acc"
          },
          {
            "op": "clearPositiveStat",
            "stat": "eva"
          },
          {
            "op": "clearPositiveStat",
            "stat": "crit"
          }
        ],
        "notes": "「除了特定情況之外，只要攻擊命中就必定會擊中要害」用 alwaysCrit，「消耗自己提高的所有能力」用 clearPositiveStat（攻擊、防禦、特攻、特防、速度、命中率、閃避率、擊中要害率）。「自己的能力提高得越多，威力就越大」：遊戲資料沒有倍率數字，依 PoMaTools 和 ScipocketEX，自己能力升幅（含要害率）合計每階 +10%，先算傷害再消耗。開放條件「自己提高的能力總計為１０階段以上」、封印條件「９階段以下」以 statUpTotal 表示：攻擊、防禦、特攻、特防、速度、命中率、閃避率、擊中要害率提高的階段加總，降低的不算。擊中要害率算進條件、用完也會消耗，是在遊戲裡看過的（2026-12-24：擊中要害率 +3、其他能力合計 +7～9 時會開放，用完後擊中要害率不在了）。"
      },
      {
        "id": 12980,
        "name": "我將注入能量～",
        "desc": "當自己的能力處於提高狀態時，還會再讓該能力提高的幅度變成２倍。讓自己變成附帶回復狀態。讓自己變成下次效果絕佳威力提升狀態。",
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
            "scale": "atk",
            "cap": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "scale": "def",
            "cap": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "scale": "spa",
            "cap": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "scale": "spd",
            "cap": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "scale": "spe",
            "cap": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "scale": "acc",
            "cap": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "scale": "eva",
            "cap": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "scale": "crit",
            "cap": 3
          },
          {
            "op": "seNext",
            "who": "self"
          }
        ],
        "notes": "「當自己的能力處於提高狀態時，還會再讓該能力提高的幅度變成２倍」依 scale 解讀為各能力額外提高與目前相同的階數（攻擊、防禦、特攻、特防、速度、命中率、閃避率各自判斷，上限 6 階；沿用 10245000000 的「配合人家的節奏吧！」寫法）。擊中要害率也會加倍（上限 3 階），是在遊戲裡看過的（2026-12-24）。附帶回復狀態不影響輸出，未編碼。"
      }
    ],
    "sync": {
      "id": 103000,
      "name": "我行我素的生物老師之雙光束",
      "desc": "自己的能力提高得越多，威力就越大。",
      "group": "sync",
      "type": "psychic",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "self",
      "notes": "「自己的能力提高得越多，威力就越大」：遊戲資料沒有倍率數字，依 ScipocketEX，自己能力升幅（含要害率）合計每階 +1/15，18 階達到 ×2.2；石盤「依能力升幅拍組招式↑」有另外編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 99016601,
        "name": "吉尼亞老師的課程",
        "desc": "使出招式攻擊成功時，會讓自己有樹果效果的招式的使用次數減少１次，並且提高自己的特攻和特防２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "spendUse",
                "moveId": 18501,
                "effects": [
                  {
                    "op": "stat",
                    "who": "self",
                    "stat": "spa",
                    "n": 2
                  },
                  {
                    "op": "stat",
                    "who": "self",
                    "stat": "spd",
                    "n": 2
                  }
                ]
              }
            ]
          }
        ],
        "notes": "「使出招式攻擊成功時，讓有樹果效果的招式（木子果 18501）使用次數減少１次，並提高自己的特攻和特防２階段」用 spendUse，只在木子果還有次數時才發動 effects（官方效果資料 99016601 以木子果剩餘次數 1 以上為條件）。afterAttackHit 只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
      },
      {
        "id": 13061403,
        "name": "拍組招式後樹果次數回復３",
        "desc": "使出拍組招式後，會幫自己有樹果效果的招式的使用次數回復３次。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 18501,
                "n": 3
              }
            ]
          }
        ],
        "notes": "「有樹果效果的招式」只有木子果（18501）。"
      },
      {
        "id": 18114109,
        "name": "命中時能力提升２階段９",
        "desc": "使出招式攻擊命中時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。若使出有連續效果的招式，則在每次攻擊命中時，都會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": 2
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 888,
            "do": [
              {
                "op": "stat",
                "who": "self",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": 2,
                "times": 1
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。連續攻擊的招式（雙光束）每次命中都會發動，另外加一個觸發補上多出來的次數。"
      }
    ],
    "saPassive": {
      "id": 32018301,
      "name": "曾任研究者之人的技巧",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次上場時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率１階段。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "syncCd",
              "n": -1
            },
            {
              "op": "stat",
              "who": "self",
              "stat": "atk",
              "n": 1
            },
            {
              "op": "stat",
              "who": "self",
              "stat": "def",
              "n": 1
            },
            {
              "op": "stat",
              "who": "self",
              "stat": "spa",
              "n": 1
            },
            {
              "op": "stat",
              "who": "self",
              "stat": "spd",
              "n": 1
            },
            {
              "op": "stat",
              "who": "self",
              "stat": "spe",
              "n": 1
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
              "stat": "eva",
              "n": 1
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
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、18119001 首次上場時７種能力↑１、15010301 首次拍組招式後計數加速１。"
    },
    "grid": [
      {
        "cell": 1029800000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029800001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029800002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029800003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029800004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029800005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029800006,
        "x": 0, "y": 2, "z": -2,
        "name": "幽靈屬性防守",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24011401,
          "notes": "可減輕受到特定屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到幽靈屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1029800007,
        "x": 0, "y": 4, "z": -4,
        "name": "我將注入能量～：招式後賦予特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 12980,
        "effect": {
          "id": 17048709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12980,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1029800008,
        "x": 0, "y": 5, "z": -5,
        "name": "命中時特防下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18114809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 888,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "說明沒有寫機率，編成 100%。連續攻擊的雙光束每次命中都降低，另加一筆 moveId 888 的觸發。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會降低對手的特防１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的特防１階段。"
      },
      {
        "cell": 1029800009,
        "x": 0, "y": -2, "z": 2,
        "name": "草屬性防守",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010501,
          "notes": "可減輕受到特定屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到草屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1029800010,
        "x": -1, "y": -3, "z": 4,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
        "cell": 1029800011,
        "x": 1, "y": -4, "z": 3,
        "name": "拍組招式後７種能力提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18114901,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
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
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率１階段。"
      },
      {
        "cell": 1029800012,
        "x": 1, "y": 1, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029800013,
        "x": 2, "y": 1, "z": -3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029800014,
        "x": 1, "y": 2, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029800015,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029800016,
        "x": 2, "y": 2, "z": -4,
        "name": "雙光束：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 888,
        "value": 3
      },
      {
        "cell": 1029800017,
        "x": 1, "y": 3, "z": -4,
        "name": "雙光束：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 888,
        "value": 3
      },
      {
        "cell": 1029800018,
        "x": 3, "y": 2, "z": -5,
        "name": "雙光束：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 888,
        "value": 3
      },
      {
        "cell": 1029800019,
        "x": 2, "y": 3, "z": -5,
        "name": "雙光束：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 888,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 888,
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
        "cell": 1029800020,
        "x": 1, "y": 4, "z": -5,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1029800021,
        "x": 3, "y": 3, "z": -6,
        "name": "雙光束：效果絕佳時威力提升９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 888,
        "effect": {
          "id": 13010409,
          "power": [
            {
              "scope": "move",
              "value": 0.9,
              "cond": "superEffective",
              "moveId": 888
            }
          ],
          "notes": "等級 9 → +90%（官方效果資料 13010409）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1029800022,
        "x": 2, "y": 4, "z": -6,
        "name": "命中時能力下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18102209,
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
                  "n": -1
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 888,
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
                  "n": -1,
                  "times": 1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。連續攻擊的招式（雙光束）每次命中都會發動，另外加一個觸發補上多出來的次數。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1029800023,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029800024,
        "x": -3, "y": 1, "z": 2,
        "name": "雙光束：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 888,
        "value": 3
      },
      {
        "cell": 1029800025,
        "x": -2, "y": 0, "z": 2,
        "name": "雙光束：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 888,
        "value": 3
      },
      {
        "cell": 1029800026,
        "x": -3, "y": 0, "z": 3,
        "name": "首次危機時閃避率提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18042601,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1029800027,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029800028,
        "x": -2, "y": -1, "z": 3,
        "name": "效果絕佳時威力提升３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13010403,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 3 → +30%（官方效果資料 13010403）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1029800029,
        "x": -3, "y": -1, "z": 4,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1029800030,
        "x": -1, "y": -2, "z": 3,
        "name": "雙光束：命中時賦予畏縮１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 888,
        "effect": {
          "id": 17070301,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 888,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.2
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 888,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率，依「有機率的追加效果」設定（預設當作沒發生）。連續攻擊２次的雙光束每次命中都判定，所以編兩筆觸發。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有２０％的機率會讓對手陷入畏縮狀態。若使出有連續效果的招式，則在每次攻擊命中時，有２０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1029800031,
        "x": -2, "y": -2, "z": 4,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "首次使出拍組招式時變成下次傷害防禦狀態：只影響受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1029800032,
        "x": 2, "y": -1, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029800033,
        "x": 3, "y": -2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029800034,
        "x": 2, "y": -2, "z": 0,
        "name": "原型輔助力量：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6054,
        "value": 3
      },
      {
        "cell": 1029800035,
        "x": 1, "y": -2, "z": 1,
        "name": "原型輔助力量：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6054,
        "value": 3
      },
      {
        "cell": 1029800036,
        "x": 3, "y": -3, "z": 0,
        "name": "原型輔助力量：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6054,
        "value": 3
      },
      {
        "cell": 1029800037,
        "x": 2, "y": -3, "z": 1,
        "name": "我將注入能量～：招式後命中率提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12980,
        "effect": {
          "id": 18106401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12980,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的命中率１階段。"
      },
      {
        "cell": 1029800038,
        "x": 1, "y": -3, "z": 2,
        "name": "首次拍組招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010301,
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
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1029800039,
        "x": 3, "y": -4, "z": 1,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1029800040,
        "x": 2, "y": -4, "z": 2,
        "name": "首次拍組招式後訓練家招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16020601,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12980,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "moveId": 18501,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      },
      {
        "cell": 1029800041,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029800042,
        "x": -2, "y": 3, "z": -1,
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
        "cell": 1029800043,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029800044,
        "x": -3, "y": 4, "z": -1,
        "name": "原型輔助力量：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6054,
        "value": 3
      },
      {
        "cell": 1029800045,
        "x": -2, "y": 4, "z": -2,
        "name": "原型輔助力量：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6054,
        "value": 3
      },
      {
        "cell": 1029800046,
        "x": -3, "y": 5, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029800047,
        "x": -1, "y": 4, "z": -3,
        "name": "原型輔助力量：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6054,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6054,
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
        "cell": 1029800048,
        "x": -2, "y": 5, "z": -3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1029800049,
        "x": -3, "y": 6, "z": -3,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1029800050,
        "x": -1, "y": 5, "z": -4,
        "name": "依能力升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012401,
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.067,
              "includeCrit": true,
              "cap": 1.2
            }
          ],
          "notes": "依官方效果資料 16012401：把自己所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率、要害率）提升的階數加總，每階 +6.7%，最多 +120%；降低的不算。"
        },
        "encoded": true,
        "desc": "自己的能力提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1029800051,
        "x": -2, "y": 6, "z": -4,
        "name": "命中時擊中要害率提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18100809,
          "triggers": [
            {
              "on": "afterAttackHit",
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
              "on": "afterAttackHit",
              "moveId": 888,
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
          "critPerHit": 1,
          "notes": "連續攻擊的雙光束每次命中都提高 1 階，另加一筆 moveId 888 的觸發（擊中要害率最多 3 階）。雙光束的第 2 次攻擊照第 1 次提高後的擊中要害率判定（critPerHit）：說明寫「每次攻擊命中時」，所以當作下一次攻擊就生效；PasioNavi 兩次都用使出前的擊中要害率，還沒有在遊戲裡確認。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會提高自己的擊中要害率１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1029800052,
        "x": 0, "y": 3, "z": -3,
        "name": "我行我素的生物老師之雙光束：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 103000,
        "value": 25
      },
      {
        "cell": 1029800053,
        "x": 0, "y": -3, "z": 3,
        "name": "我行我素的生物老師之雙光束：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 103000,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 18090102,
        "name": "上場時命中率提升２",
        "desc": "上場時，會提高自己的命中率２階段。",
        "key": "ex18090102",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "acc",
                "n": 2
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000033「吉尼亞專用潛能餅乾１」，PotentialLot 60049，單一選項 100%）。"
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
        "notes": "專屬幸運技能（itemId 540000000483，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（itemId 540000000483，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（itemId 540000000483，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-03-31 核對 PoMaTools 的 _startDate（2024-03-31T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 support（與首次推出同日 2024-03-31 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。這組沒有形態變化。",
      "樹果：Move 標籤 33554432＝樹果，這組只有木子果（18501）。被動「吉尼亞老師的課程」用 spendUse（只在木子果還有次數時發動特攻特防 +2，依官方效果資料 99016601）；「拍組招式後樹果次數回復３」用 afterSync 的 restoreUse。",
      "原型輔助力量（拍組同步招式）：必中的屬性、必定擊中要害（alwaysCrit）、消耗自己提高的所有能力（clearPositiveStat）已編碼；開放／封印條件（提高的能力總計 10／9 階段）以 statUpTotal 表示；「能力提高得越多威力越大」以 powerByTotalStages 表示。拍組招式「我行我素的生物老師之雙光束」的威力隨能力提高以 syncByTotalStages 表示。",
      "「我將注入能量～」的「提高的幅度變成２倍」依 scale 解讀為各能力額外提高與目前相同的階數（上限 6 階，估算），擊中要害率也算（上限 3 階）；附帶回復不影響輸出。",
      "雙光束連續攻擊２次（hits 2）；「命中時」類被動（命中時特防下降９、命中時擊中要害率提升９、命中時賦予畏縮１）依規則另加一筆 moveId 888 的觸發重複一次；命中時賦予畏縮１ 20% 依「有機率的追加效果」設定（預設當作沒發生）。",
      "效果絕佳時威力提升依官方效果資料（３＝+30%、９＝+90%）；依能力升幅拍組招式↑依官方效果資料 16012401，每階 +6.7%，最多 +120%；招式後招式計量槽增加３ 40%、招式後招式次數回復 30% 依「有機率的追加效果」設定。",
      "超覺醒被動「曾任研究者之人的技巧」（TrainerSpecialAwaking 32018301，超覺醒 5 解鎖）：首次上場時計數 −1 與７種能力 +1、首次拍組招式後計數 −1 已編碼。",
      "未編碼：幽靈／草屬性防守、擊中要害無效、首次拍組招式後下次傷害防禦（只影響受到的傷害）；首次危機時閃避率提升１用 firstPinch 編碼；命中時能力提升２階段９／命中時能力下降９ 為隨機選能力，依「隨機抽選的效果」設定（預設當作沒發生）；解除異常／妨害狀態與畏縮無效用 cureFirst／immune 表示。",
      "專屬幸運技能：PotentialItem 540000000033（PotentialLot 60049，吉尼亞專用潛能餅乾１）為上場時命中率提升２；PotentialItem 540000000483（PotentialLot 707006）三選一為擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。數值依官方效果資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
