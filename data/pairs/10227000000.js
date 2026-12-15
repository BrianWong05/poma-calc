/* 鎮星＆毒骷蛙 — 來源：brybry 2.75 遊戲資料表（trainerId 10227000000）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10227000000",
    "releaseDate": "2026-09-16",
    "name": "鎮星＆毒骷蛙",
    "short": "鎮星",
    "mon": "毒骷蛙",
    "type": "fighting",
    "weak": "psychic",
    "role": "tech",
    "rarity": 5,
    "category": "variety",
    "exRole": "support",
    "tags": [
      "格鬥",
      "神奧",
      "邪惡組織",
      "知識豐富"
    ],
    "themeSkills": [
      {"tag": "格鬥", "hp": 24, "type": "fighting", "atk": 24},
      {"tag": "神奧", "hp": 7, "atk": 4},
      {"tag": "邪惡組織", "hp": 7, "atk": 4},
      {"tag": "知識豐富", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        95,
        170,
        242,
        528,
        588,
        648,
        828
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
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spa": [
        27,
        83,
        137,
        346,
        390,
        434,
        566
      ],
      "spd": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spe": [
        12,
        49,
        85,
        228,
        256,
        284,
        368
      ]
    },
    "moves": [
      {
        "id": 410,
        "name": "真空波",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "fighting",
        "cat": "spec",
        "power": 20,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19041,
        "name": "特防強化Ｇ",
        "desc": "提高我方全體拍組的特防２階段。",
        "group": "move",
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
            "stat": "spd",
            "n": 2
          }
        ]
      },
      {
        "id": 92,
        "name": "劇毒",
        "desc": "讓對手陷入劇毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic"
          }
        ]
      },
      {
        "id": 12279,
        "name": "……原來如此，你還真強！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的特攻４階段。提高自己的擊中要害率３階段。提高自己的下次拍組招式威力增強５階段。",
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
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "sync",
            "n": 5
          }
        ]
      }
    ],
    "sync": {
      "id": 129500,
      "name": "看清老大的幹部之格鬥光線",
      "desc": "對手的特防降低得越多，威力就越大。",
      "group": "sync",
      "type": "fighting",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "spd"
      ],
      "notes": "「對手的特防降低得越多，威力就越大」依引擎的 powerByTargetDrops（只算特防降低的階數）編碼；遊戲資料沒有倍率數字。"
    },
    "max": null,
    "passives": [
      {
        "id": 99049901,
        "name": "帶有劇毒的爪子",
        "desc": "使出變化招式讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。在寶可夢使出變化招式時，會降低對手全體拍組的特防３階段。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 92,
            "if": {
              "k": "inflictedOnTarget",
              "kind": "toxic"
            },
            "do": [
              {
                "op": "status",
                "who": "opps",
                "kind": "toxic"
              }
            ]
          },
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "spd",
                "n": -3
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：18130209、17041109。「讓對手全體拍組陷入相同的異常狀態」只有劇毒（鎮星唯一會造成異常狀態的變化招式）會動到，所以只在劇毒成功讓目標新陷入劇毒時，才向其他對手擴散；「在寶可夢使出變化招式時降低對手全體拍組的特防３階段」在特防強化Ｇ和劇毒使出後各觸發一次（訓練家招式不算）。"
      },
      {
        "id": 12023009,
        "name": "攻擊中毒中的對手時賦予拍組招式增強(３)９",
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會提高自己的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "poison"
            },
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ],
        "notes": "「對手陷入中毒或劇毒狀態」以 targetStatusKind poison 判斷（引擎把劇毒也算中毒）。"
      },
      {
        "id": 13025103,
        "name": "對手中毒時拍組招式↑Ｇ３",
        "desc": "當攻擊對象陷入中毒或劇毒狀態時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "who": "allies",
            "value": 0.3,
            "cond": {
              "k": "targetStatusKind",
              "kind": "poison"
            }
          }
        ],
        "notes": "等級 3 → 我方全體拍組的拍組招式威力 +30%（遊戲資料沒有明列數字，依通用的 等級×10% 規則）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1022700000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022700001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022700002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022700003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022700004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022700005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022700006,
        "x": 1, "y": 1, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022700007,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022700008,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022700009,
        "x": 3, "y": 1, "z": -4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022700010,
        "x": 2, "y": 2, "z": -4,
        "name": "真空波：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 410,
        "value": 4
      },
      {
        "cell": 1022700011,
        "x": 1, "y": 3, "z": -4,
        "name": "真空波：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 410,
        "value": 4
      },
      {
        "cell": 1022700012,
        "x": 3, "y": 2, "z": -5,
        "name": "真空波：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 410,
        "value": 4
      },
      {
        "cell": 1022700013,
        "x": 2, "y": 3, "z": -5,
        "name": "水屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010301,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到水屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1022700014,
        "x": 1, "y": 4, "z": -5,
        "name": "真空波：招式後招式計量槽增加９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 410,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 410,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1022700015,
        "x": 3, "y": 3, "z": -6,
        "name": "對手中毒時威力↑３",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13012703,
          "power": [
            {
              "scope": "move",
              "value": 0.7,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1022700016,
        "x": 2, "y": 4, "z": -6,
        "name": "看清老大的幹部之格鬥光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 129500,
        "value": 25
      },
      {
        "cell": 1022700017,
        "x": -2, "y": 1, "z": 1,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010101,
          "immune": [
            "poison",
            "toxic"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1022700018,
        "x": -3, "y": 1, "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022700019,
        "x": -2, "y": 0, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022700020,
        "x": -3, "y": 0, "z": 3,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1022700021,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022700022,
        "x": -2, "y": -1, "z": 3,
        "name": "劇毒：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 92,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 92,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → ４０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1022700023,
        "x": -3, "y": -1, "z": 4,
        "name": "對手中毒傷害增加２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050302,
          "notes": "增加對手受到的中毒及劇毒傷害：持續傷害不在引擎模擬範圍內，未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的中毒及劇毒傷害。"
      },
      {
        "cell": 1022700024,
        "x": -1, "y": -2, "z": 3,
        "name": "攻擊中毒中的對手時ＨＰ回復９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11014709,
          "notes": "回復自己的ＨＰ不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1022700025,
        "x": -2, "y": -2, "z": 4,
        "name": "看清老大的幹部之格鬥光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 129500,
        "value": 25
      },
      {
        "cell": 1022700026,
        "x": 2, "y": -1, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022700027,
        "x": 3, "y": -2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022700028,
        "x": 2, "y": -2, "z": 0,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022700029,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022700030,
        "x": 3, "y": -3, "z": 0,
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
        "cell": 1022700031,
        "x": 2, "y": -3, "z": 1,
        "name": "劇毒：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 92,
        "value": 10
      },
      {
        "cell": 1022700032,
        "x": 1, "y": -3, "z": 2,
        "name": "對手中毒時拍組招式↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16013509,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1022700033,
        "x": 3, "y": -4, "z": 1,
        "name": "特防強化Ｇ：招式後特防提升Ｇ１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19041,
        "effect": {
          "id": 18048701,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19041,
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
        "cell": 1022700034,
        "x": 2, "y": -4, "z": 2,
        "name": "攻擊中毒中的對手時能力下降２階段９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18106609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "poison"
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
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。"
      },
      {
        "cell": 1022700035,
        "x": -1, "y": 2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022700036,
        "x": -2, "y": 3, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022700037,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022700038,
        "x": -3, "y": 4, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022700039,
        "x": -2, "y": 4, "z": -2,
        "name": "真空波：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 410,
        "value": 4
      },
      {
        "cell": 1022700040,
        "x": -3, "y": 5, "z": -2,
        "name": "真空波：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 410,
        "value": 4
      },
      {
        "cell": 1022700041,
        "x": -1, "y": 4, "z": -3,
        "name": "首次拍組招式後場地招式計量槽加速",
        "energy": 8,
        "orbs": 96,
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
        "cell": 1022700042,
        "x": -2, "y": 5, "z": -3,
        "name": "……原來如此，你還真強！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12279,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 12279,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12279,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式「……原來如此，你還真強！」上，依規則用 afterTrainer 加 moveId。等級 2 → ３０％ 機率。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1022700043,
        "x": -3, "y": 6, "z": -3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1022700044,
        "x": -1, "y": 5, "z": -4,
        "name": "……原來如此，你還真強！：招式後特攻提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12279,
        "effect": {
          "id": 18044002,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 12279,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式「……原來如此，你還真強！」上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1022700045,
        "x": -2, "y": 6, "z": -4,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1022700046,
        "x": 0, "y": 3, "z": -3,
        "name": "看清老大的幹部之格鬥光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 129500,
        "value": 25
      },
      {
        "cell": 1022700047,
        "x": 0, "y": -3, "z": 3,
        "name": "看清老大的幹部之格鬥光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 129500,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        ]
      },
      {
        "key": "ex16010305",
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "key": "ex17085605",
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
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
        ]
      }
    ],
    "notes": [
      "遊戲資料沒有鎮星的超覺醒被動（TrainerSpecialAwaking 無此拍組），也沒有超級進化或極巨化招式。",
      "被動「帶有劇毒的爪子」：讓對手全體拍組陷入相同的異常狀態只編碼劇毒（鎮星唯一會造成異常狀態的變化招式）；降低對手特防３階段在每次寶可夢使出變化招式（特防強化Ｇ、劇毒）時觸發，訓練家招式不觸發。",
      "看清老大的幹部之格鬥光線「對手的特防降低得越多，威力就越大」：遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops 計算。",
      "石盤「水屬性防守」：受到水屬性招式攻擊時的傷害減輕，不影響輸出，未編碼。",
      "石盤「對手中毒傷害增加２」：中毒持續傷害不在引擎模擬範圍內，未編碼。",
      "石盤「攻擊中毒中的對手時ＨＰ回復９」：回復 HP，不影響輸出，未編碼。",
      "石盤「攻擊中毒中的對手時能力下降２階段９」：隨機降低對手七種能力中的一種，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "「對手陷入中毒或劇毒狀態」的條件用 targetStatusKind poison 判斷，引擎把劇毒也當作中毒。",
      "「拍組招式效果絕佳時威力↑５」「擊中要害時威力提升３」「首次上場時拍組招式增強５」為專屬幸運技能（itemId 542000000095，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
