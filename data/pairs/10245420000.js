/* 瑪俐（學院）＆摩托蜥 — 來源：brybry 遊戲資料表（trainerId 10245420000，2026-12-14 取得，首次推出 2025-04-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10245420000",
    "releaseDate": "2025-04-15",
    "name": "瑪俐（學院）＆摩托蜥",
    "short": "瑪俐（學院）",
    "mon": "摩托蜥",
    "type": "dragon",
    "weak": "fighting",
    "role": "sprint",
    "rarity": 5,
    "category": "special",
    "exRole": "tech",
    "tags": [
      "龍",
      "伽勒爾",
      "勁敵",
      "特別服裝",
      "帕希歐學院"
    ],
    "themeSkills": [
      {"tag": "龍", "type": "dragon", "atk": 24, "spe": 24},
      {"tag": "伽勒爾", "atk": 4, "spe": 7},
      {"tag": "勁敵", "atk": 4, "spe": 7},
      {"tag": "特別服裝", "atk": 5, "spe": 8},
      {"tag": "帕希歐學院", "atk": 5, "spe": 8}
    ],
    "stats": {
      "hp": [
        100,
        176,
        248,
        534,
        594,
        654,
        834
      ],
      "atk": [
        22,
        74,
        122,
        320,
        360,
        400,
        520
      ],
      "def": [
        16,
        39,
        60,
        137,
        153,
        169,
        217
      ],
      "spa": [
        12,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "spd": [
        16,
        39,
        60,
        137,
        153,
        169,
        217
      ],
      "spe": [
        17,
        69,
        117,
        315,
        355,
        395,
        515
      ]
    },
    "moves": [
      {
        "id": 784,
        "name": "廣域破壞",
        "desc": "降低對手的攻擊１階段。",
        "group": "move",
        "type": "dragon",
        "cat": "phys",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          }
        ]
      },
      {
        "id": 18500,
        "name": "文柚果",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的２０％。",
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
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 20
          }
        ]
      },
      {
        "id": 6117,
        "name": "春風之鱗射",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】自己的攻擊未處於提高狀態時攻擊必定會命中。提高自己的速度１階段。連續攻擊對手２～５次。連續攻擊３次以上時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。連續攻擊４次以上時，會讓自己變成下次計量槽消耗０狀態。連續攻擊５次時，會提高自己的下次物理招式威力增強３階段。使出此招式攻擊且自己的「文柚果」的剩餘次數為１以上時，會減少該使用次數１次並發揮下列所有效果。攻擊的次數會達到最大。自己發動拍組招式所需的行動數會減少１次。",
        "group": "buddy",
        "type": "dragon",
        "cat": "phys",
        "power": 50,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "opensOnceStatRaised": "atk",
        "hitCount": 3,
        "powerIf": [
          {
            "cond": {
              "k": "hasUse",
              "moveId": 18500
            },
            "mult": 1.667,
            "label": "文柚果次數 1 以上：連續攻擊 5 次（估算 3 次 → 5 次）"
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 1
          },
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
            "n": 1
          },
          {
            "op": "spendUse",
            "moveId": 18500,
            "effects": [
              {
                "op": "freeNext",
                "who": "self"
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 3
              },
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "「連續攻擊對手２～５次」次數是隨機的，遊戲資料沒有機率，依既有慣例以 hitCount 3 估算（石盤「連續招式次數３次以上化」的下限）。自己的文柚果剩餘次數 1 以上時，會消耗 1 次並讓連續攻擊達到最大 5 次：用 powerIf（hasUse 文柚果）把估算次數 3 補到 5（×1.667，約 5/3），並以 spendUse 套用其效果（下次計量槽消耗０狀態＝連續 4 次以上、下次物理威力增強＋３＝連續 5 次、自己拍組倒數 −1）；沒有文柚果時只算 3 次，不發動 4 次、5 次的效果。「連續攻擊３次以上時提高自己七項能力中的一種能力１階段」估算次數 3 次時成立，隨機抽選的能力依「隨機抽選的效果」設定（預設當作沒發生）。開放條件「自己的攻擊處於提高狀態」以 opensOnceStatRaised 表示。攻擊必定會命中（引擎本來就當作命中）。"
      },
      {
        "id": 12452,
        "name": "馬力全開！",
        "desc": "提高自己的攻擊４階段。提高自己的速度２階段。提高自己的擊中要害率３階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 117400,
      "name": "在操場上奔馳的小姐之龍之衝擊",
      "desc": "自己的攻擊提高得越多，威力就越大。",
      "group": "sync",
      "type": "dragon",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "atk",
      "notes": "「自己的攻擊提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎既有的估算（powerByStatStage：每階 +16.7%，上限 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 99024101,
        "name": "貪吃鬼搭檔",
        "desc": "當自己有樹果效果的招式的使用次數首次變成０時，會讓發動拍組招式所需的行動數減少１次。當自己有樹果效果的招式的使用次數首次變成０時，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "firstDepleteMove",
            "moveId": 18500,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：15013301 首次樹果次數為０時計數加速1、17080801 首次樹果次數為０時物理增強Ｇ1。樹果效果的招式只有文柚果（使用次數 3）。"
      },
      {
        "id": 99024201,
        "name": "小姐的騎術",
        "desc": "使出招式攻擊命中時，有３０％的機率會回復自己的ＨＰ。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會回復自己的ＨＰ。使出招式攻擊命中時，有３０％的機率會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.3
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 6117,
            "do": [
              {
                "op": "gauge",
                "n": 2,
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：11012202 命中時ＨＰ回復2、12021902 命中時招式計量槽增加2。回復 HP 不影響輸出，未模擬；30% 機率增加 1 條計量槽依「有機率的追加效果」設定（預設當作沒發生）。連續攻擊每次命中都會判定：春風之鱗射以 3 次估算，第二段 +2 是另外 2 次命中的合計。"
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800100868,
        "x": -1, "y": 1, "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100869,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800100870,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100871,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800100872,
        "x": 1, "y": 0, "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100873,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100874,
        "x": 2, "y": -1, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800100875,
        "x": 3, "y": -1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100876,
        "x": 2, "y": 0, "z": -2,
        "name": "春風之鱗射：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6117,
        "value": 1
      },
      {
        "cell": 1800100877,
        "x": 1, "y": 1, "z": -2,
        "name": "春風之鱗射：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6117,
        "value": 1
      },
      {
        "cell": 1800100878,
        "x": 3, "y": 0, "z": -3,
        "name": "春風之鱗射：威力+1",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6117,
        "value": 1
      },
      {
        "cell": 1800100879,
        "x": 2, "y": 1, "z": -3,
        "name": "首次危機時ＨＰ回復2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11010102,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1800100880,
        "x": 1, "y": 2, "z": -3,
        "name": "春風之鱗射：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6117,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6117,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800100881,
        "x": 3, "y": 1, "z": -4,
        "name": "連續招式次數３次以上化",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13030401,
          "notes": "連續招式次數３次以上化：春風之鱗射本來就以 3 次估算（hitCount 3），這格不另外編碼。"
        },
        "encoded": false,
        "desc": "當自己使出有連續效果的招式且招式成功時，連續攻擊的次數會達到３次以上。"
      },
      {
        "cell": 1800100882,
        "x": 2, "y": 2, "z": -4,
        "name": "命中時招式計量槽增加2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12021902,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 6117,
              "do": [
                {
                  "op": "gauge",
                  "n": 2,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率增加 1 條招式計量槽，依「有機率的追加效果」設定（預設當作沒發生）。連續攻擊每次命中都會判定：春風之鱗射以 3 次估算，第二段 +2 是另外 2 次命中的合計。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有３０％的機率會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800100883,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100884,
        "x": -3, "y": 1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100885,
        "x": -2, "y": 0, "z": 2,
        "name": "廣域破壞：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 784,
        "value": 3
      },
      {
        "cell": 1800100886,
        "x": -1, "y": -1, "z": 2,
        "name": "廣域破壞：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 784,
        "value": 3
      },
      {
        "cell": 1800100887,
        "x": -3, "y": 0, "z": 3,
        "name": "廣域破壞：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 784,
        "value": 3
      },
      {
        "cell": 1800100888,
        "x": -2, "y": -1, "z": 3,
        "name": "廣域破壞：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 784,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 784,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800100889,
        "x": -1, "y": -2, "z": 3,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1800100890,
        "x": -3, "y": -1, "z": 4,
        "name": "拍組招式後樹果次數回復1",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13061401,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 18500,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己有樹果效果的招式的使用次數回復１次。"
      },
      {
        "cell": 1800100891,
        "x": -2, "y": -2, "z": 4,
        "name": "廣域破壞：攻擊時能力２↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 784,
        "effect": {
          "id": 18121409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 784,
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
        "cell": 1800100892,
        "x": 1, "y": -2, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100893,
        "x": 2, "y": -3, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100894,
        "x": 3, "y": -4, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800100895,
        "x": 1, "y": -3, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100896,
        "x": 2, "y": -4, "z": 2,
        "name": "廣域破壞：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 784,
        "value": 3
      },
      {
        "cell": 1800100897,
        "x": 3, "y": -5, "z": 2,
        "name": "廣域破壞：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 784,
        "value": 3
      },
      {
        "cell": 1800100898,
        "x": 1, "y": -4, "z": 3,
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
        "cell": 1800100899,
        "x": 2, "y": -5, "z": 3,
        "name": "無傷上場時附帶回復",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17041601,
          "notes": "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1800100900,
        "x": 3, "y": -6, "z": 3,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800100901,
        "x": 1, "y": -5, "z": 4,
        "name": "速度提升時拍組招式威力提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16015809,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "selfStatUp",
                "stat": "spe"
              }
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件是自己的速度處於提高狀態。"
        },
        "encoded": true,
        "desc": "當自己的速度提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1800100902,
        "x": 2, "y": -6, "z": 4,
        "name": "命中時能力下降3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18102203,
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
                  "n": -1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。40% 機率依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有４０％的機率會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有４０％的機率會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1800100903,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800100904,
        "x": -2, "y": 3, "z": -1,
        "name": "攻擊下降無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1800100905,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100906,
        "x": -1, "y": 3, "z": -2,
        "name": "春風之鱗射：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6117,
        "value": 1
      },
      {
        "cell": 1800100907,
        "x": -2, "y": 4, "z": -2,
        "name": "春風之鱗射：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6117,
        "value": 1
      },
      {
        "cell": 1800100908,
        "x": -3, "y": 5, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100909,
        "x": -1, "y": 4, "z": -3,
        "name": "馬力全開！：招式後下次效果絕佳威力提升9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12452,
        "effect": {
          "id": 17043509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12452,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "馬力全開！是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1800100910,
        "x": -2, "y": 5, "z": -3,
        "name": "馬力全開！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12452,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12452,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12452,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800100911,
        "x": -3, "y": 6, "z": -3,
        "name": "上場時攻擊提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18045902,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1800100912,
        "x": -1, "y": 5, "z": -4,
        "name": "首次樹果次數為０時物理增強Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17080801,
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 18500,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當自己有樹果效果的招式的使用次數首次變成０時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1800100913,
        "x": -2, "y": 6, "z": -4,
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
              "cap": 0.3,
              "value": 0
            }
          ],
          "notes": "每提高 1 階攻擊，招式威力 +5%，最多 +30%（攻擊 +6 時滿額）。遊戲資料沒有倍率數字，依引擎既有的估算。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1800100914,
        "x": 0, "y": 3, "z": -3,
        "name": "在操場上奔馳的小姐之龍之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 117400,
        "value": 25
      },
      {
        "cell": 1800100915,
        "x": 0, "y": -3, "z": 3,
        "name": "在操場上奔馳的小姐之龍之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 117400,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加9",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "key": "ex12020109",
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "專屬幸運餅乾（itemId 540000000548，PotentialLot 707007 三選一之一）。"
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
        "notes": "專屬幸運餅乾（三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速1",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "key": "ex15014501",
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
            "on": "teamSync",
            "first": true,
            "moveId": 117400,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "專屬幸運餅乾（三選一之一）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速1。第二段用 teamSync（拍組倒數重設之後才觸發）並限定自己的拍組招式 117400，這樣 −1 才不會被倒數重設蓋掉。"
      }
    ],
    "notes": [
      "分類：Trainer exclusivity 4（特別服裝，scoutMethod 1），category special。體系以 PoMaTools 為準：role 4（sprint），exRole 3（tech）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。",
      "單一形態，沒有超級進化、極巨化、太晶化或超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。",
      "春風之鱗射：連續攻擊 2～5 次的次數是隨機的，以 hitCount 3 估算；自己的文柚果剩餘次數 1 以上時連續攻擊達到最大 5 次，以 powerIf（×1.667，約 5/3）補到 5 次並由 spendUse 套用文柚果的效果（下次計量槽消耗０、下次物理威力增強＋３、拍組倒數 −1）。「連續攻擊３次以上時隨機提高一項能力」依「隨機抽選的效果」設定（預設當作沒發生）。",
      "文柚果（回復約 20% HP）是 Pokémon 招式、u3 = 2、不消耗計量槽，依 FORMAT.md 歸為道具類招式（group item，只會觸發 afterTrainer）；回復量用 healMaxHp 表示。",
      "被動「小姐的騎術」和石盤「命中時招式計量槽增加２」的 30% 機率、「招式後招式計量槽增加３」的 40% 機率、「招式後招式次數回復２」的 30% 機率，都屬於有機率的追加效果，依進階設定「有機率的追加效果」處理（預設當作沒發生）；回復 HP 不影響輸出，未模擬。",
      "拍組招式「在操場上奔馳的小姐之龍之衝擊」的「自己的攻擊提高得越多，威力就越大」沒有倍率數字，依引擎既有的 powerByStatStage 估算（每階 +16.7%，上限 ×2）；石盤「依攻擊升幅威力提升」每階 +5% 上限 +30%、「速度提升時拍組招式威力提升９」依等級 × 10% 取 +90%，都是估算。",
      "石盤「攻擊時能力２↓９」「命中時能力下降３」降低的是隨機一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。石盤未編碼：「無傷上場時附帶回復」只影響我方 HP；「連續招式次數３次以上化」春風之鱗射本來就以 3 次估算。",
      "石盤「解除異常狀態」以 cureFirst 表示；「攻擊下降無效」以 statImmune 表示，只擋對手造成的能力下降。",
      "專屬幸運技能：「招式後招式計量槽增加９」「擊中要害時威力提升３」「首次上場時＆首次拍組招式後計數加速１」（PotentialItem 540000000548，三選一，PotentialLot 707007）；數值依通用規則（等級 × 10%）估算。",
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10245420000.json）核對：體系 sprint、EX 體系 tech、★5、格子 48 格。首次推出日期核對 PoMaTools 的 _startDate（1744696800000 = 2025-04-15T06:00:00Z）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
