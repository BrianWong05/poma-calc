/* 美極套裝鬥子＆比克提尼 — 來源：brybry 遊戲資料表（trainerId 10004100000，2026-12-14 取得，首次推出 2022-10-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10004100000",
    "releaseDate": "2022-10-31",
    "name": "美極套裝鬥子＆比克提尼",
    "short": "美極套裝鬥子",
    "mon": "比克提尼",
    "type": "fire",
    "weak": "dark",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "火",
      "合眾",
      "主角",
      "美極套裝",
      "合眾的冒險"
    ],
    "themeSkills": [
      {"tag": "火", "type": "fire", "atk": 30},
      {"tag": "合眾", "atk": 8},
      {"tag": "主角", "atk": 8},
      {"tag": "美極套裝", "atk": 9},
      {"tag": "合眾的冒險", "atk": 9}
    ],
    "stats": {
      "hp": [
        96,
        164,
        227,
        480,
        536,
        592,
        760
      ],
      "atk": [
        16,
        82,
        145,
        398,
        450,
        502,
        658
      ],
      "def": [
        12,
        28,
        43,
        98,
        110,
        122,
        158
      ],
      "spa": [
        16,
        82,
        145,
        398,
        450,
        502,
        658
      ],
      "spd": [
        12,
        28,
        43,
        98,
        110,
        122,
        158
      ],
      "spe": [
        15,
        64,
        109,
        296,
        336,
        376,
        496
      ]
    },
    "moves": [
      {
        "id": 545,
        "name": "火焰彈",
        "desc": "有３０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 152,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.3
          }
        ],
        "notes": "30% 灼傷，依「有機率的追加效果」設定（預設當作沒發生）；石盤「異常機率提升３」見該格 notes。"
      },
      {
        "id": 93,
        "name": "念力",
        "desc": "有１０％的機率會讓對手陷入混亂狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 18,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 0.1
          }
        ],
        "notes": "10% 混亂，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 557,
        "name": "Ｖ熱焰",
        "desc": "降低自己的防禦、特防和速度１階段。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 200,
        "acc": 95,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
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
          }
        ],
        "notes": "遊戲說明是「降低自己的防禦、特防和速度１階段」，但這組有常駐被動「能力下降反轉」（自己的能力降低時，改成等量提高），所以編成提高防禦、特防和速度各１階段（依淨效果編碼，比照 10090500000 對自降能力的處理）。"
      },
      {
        "id": 10041,
        "name": "勝利的V！",
        "desc": "提高自己的擊中要害率３階段。當自己的攻擊處於提高狀態時，會讓特攻也同等提高。提高我方全體拍組的命中率１階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "scale": "atk",
            "cap": 6,
            "if": {
              "k": "selfStatUp",
              "stat": "atk"
            }
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "acc",
            "n": 1
          }
        ],
        "notes": "「當自己的攻擊處於提高狀態時，會讓特攻也同等提高」：解讀為特攻額外提高與目前攻擊提升階級相同的階數（用 scale:atk，上限 6），沿用「配合人家的節奏吧！」（10245000000）的編碼。"
      }
    ],
    "sync": {
      "id": 90800,
      "name": "源源不絕的鬥魂之V熱焰",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fire",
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
        "id": 18045906,
        "name": "上場時攻擊提升６",
        "desc": "上場時，會提高自己的攻擊６階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6
              }
            ]
          }
        ]
      },
      {
        "id": 12021909,
        "name": "命中時招式計量槽增加９",
        "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "這組的寶可夢招式都不是連續攻擊，所以只算每次命中 +1 條。"
      },
      {
        "id": 18095201,
        "name": "能力下降反轉",
        "desc": "當自己的能力降低時，不但不會降低反而等量提高該能力。",
        "reverseStatDrop": true,
        "notes": "能力降低由引擎的 reverseStatDrop 改成等量提高；自己的招式造成的自降（Ｖ熱焰）已在招式裡直接依淨效果編成提高。"
      }
    ],
    "saPassive": {
      "id": 32017301,
      "name": "帶來勝利的鬥志",
      "desc": "首次使出拍組招式時，會將天氣變成日照強烈的狀態。在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。使出招式攻擊成功時，會降低對手的防禦和特防１階段。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "weather",
              "key": "sunny",
              "ex": false
            }
          ]
        },
        {
          "on": "afterAttackHit",
          "do": [
            {
              "op": "stat",
              "who": "hitTargets",
              "stat": "def",
              "n": -1
            },
            {
              "op": "stat",
              "who": "hitTargets",
              "stat": "spd",
              "n": -1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：19021101 首次拍組招式後變成晴天（首次使出拍組招式時將天氣變成日照強烈）、17040201 無傷上場時挺住（引擎沒有追蹤挺住狀態，未編碼）、18113609 攻擊時防禦特防下降９（只在寶可夢招式含同步招式攻擊成功時觸發，不含拍組招式；對手的防禦特防降低會影響我方傷害）。"
    },
    "grid": [
      {
        "cell": 1000410000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000410001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000410002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000410003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000410004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000410005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000410006,
        "x": 0, "y": 2, "z": -2,
        "name": "對手灼傷時威力提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13011301,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1000410007,
        "x": 0, "y": 4, "z": -4,
        "name": "異常機率提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 22010103,
          "statusChanceMultiplier": 4,
          "statusFamily": "abnormal",
          "notes": "異常機率提升３：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（３階 ×４），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：火焰彈的灼傷 30% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1000410008,
        "x": -1, "y": 4, "z": -3,
        "name": "灼傷中的對手中招後防禦特防↓９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18103509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "burn"
              },
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "spd",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      },
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "spd",
                        "n": -1
                      }
                    ]
                  ],
                  "best": 2
                }
              ]
            },
            {
              "on": "afterSync",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "burn"
              },
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "spd",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      },
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "spd",
                        "n": -1
                      }
                    ]
                  ],
                  "best": 2
                }
              ]
            },
            {
              "on": "afterMax",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "burn"
              },
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "spd",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      },
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "spd",
                        "n": -1
                      }
                    ]
                  ],
                  "best": 2
                }
              ]
            }
          ],
          "notes": "對手灼傷時才發動。「防禦或特防，或是兩種皆會降低」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時兩種都降低。「以對手為對象的招式」也包括變化招式，但這組沒有以對手為對象的變化招式，所以只編攻擊命中後、拍組招式後和拍組極巨化招式後三種觸發。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態且以該對手為對象的招式成功時，會降低對手的防禦或特防１階段，或是兩種皆會降低１階段。"
      },
      {
        "cell": 1000410009,
        "x": 0, "y": -2, "z": 2,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1000410010,
        "x": 0, "y": -4, "z": 4,
        "name": "攻擊時命中率提升Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18104109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式；命中率階級引擎只用在非必中招式的命中判定（有 acc 的寶可夢招式）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的命中率１階段。"
      },
      {
        "cell": 1000410011,
        "x": 1, "y": -4, "z": 3,
        "name": "勝利的V！：招式後計數加速９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 10041,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10041,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1000410012,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000410013,
        "x": 2, "y": 1, "z": -3,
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
        "cell": 1000410014,
        "x": 3, "y": 1, "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000410015,
        "x": 1, "y": 2, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000410016,
        "x": 2, "y": 2, "z": -4,
        "name": "火焰彈：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 545,
        "value": 2
      },
      {
        "cell": 1000410017,
        "x": 3, "y": 2, "z": -5,
        "name": "火焰彈：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 545,
        "value": 2
      },
      {
        "cell": 1000410018,
        "x": 1, "y": 3, "z": -4,
        "name": "火焰彈：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 545,
        "value": 2
      },
      {
        "cell": 1000410019,
        "x": 2, "y": 3, "z": -5,
        "name": "火焰彈：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 545,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 545,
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
        "cell": 1000410020,
        "x": 3, "y": 3, "z": -6,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1000410021,
        "x": 1, "y": 4, "z": -5,
        "name": "火焰彈：效果絕佳時威力提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 545,
        "effect": {
          "id": 13010403,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "superEffective",
              "moveId": 545
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1000410022,
        "x": 2, "y": 4, "z": -6,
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
              "perTotalStage": 0.06666666666666667,
              "includeCrit": true,
              "cap": 1.2
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依能力升幅」類被動既有的估值（FORMAT.md）：自己七項能力和要害率的提高階數合計，每階 +6.67%、最多 +120%。"
        },
        "encoded": true,
        "desc": "自己的能力提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1000410023,
        "x": -1, "y": -1, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000410024,
        "x": -2, "y": -1, "z": 3,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1000410025,
        "x": -3, "y": -1, "z": 4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000410026,
        "x": -1, "y": -2, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000410027,
        "x": -2, "y": -2, "z": 4,
        "name": "Ｖ熱焰：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 557,
        "value": 2
      },
      {
        "cell": 1000410028,
        "x": -3, "y": -2, "z": 5,
        "name": "Ｖ熱焰：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 557,
        "value": 2
      },
      {
        "cell": 1000410029,
        "x": -1, "y": -3, "z": 4,
        "name": "Ｖ熱焰：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 557,
        "value": 2
      },
      {
        "cell": 1000410030,
        "x": -2, "y": -3, "z": 5,
        "name": "Ｖ熱焰：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 557,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 557,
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
        "cell": 1000410031,
        "x": -3, "y": -3, "z": 6,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1000410032,
        "x": -1, "y": -4, "z": 5,
        "name": "拍組招式後下次效果絕佳威力提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17048509,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1000410033,
        "x": -2, "y": -4, "z": 6,
        "name": "對手灼傷時拍組招式↑５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012905,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1000410034,
        "x": 2, "y": -1, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000410035,
        "x": 3, "y": -2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000410036,
        "x": 2, "y": -2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000410037,
        "x": 1, "y": -2, "z": 1,
        "name": "Ｖ熱焰：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 557,
        "value": 2
      },
      {
        "cell": 1000410038,
        "x": 3, "y": -3, "z": 0,
        "name": "火焰彈：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 545,
        "value": 2
      },
      {
        "cell": 1000410039,
        "x": 2, "y": -3, "z": 1,
        "name": "勝利的V！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10041,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10041,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10041,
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
        "cell": 1000410040,
        "x": 1, "y": -3, "z": 2,
        "name": "勝利的V！：招式後附帶回復９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10041,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1000410041,
        "x": 3, "y": -4, "z": 1,
        "name": "源源不絕的鬥魂之V熱焰：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 90800,
        "value": 25
      },
      {
        "cell": 1000410042,
        "x": 2, "y": -4, "z": 2,
        "name": "勝利的V！：訓練家出招後賦予物理／特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10041,
        "effect": {
          "id": 17060509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10041,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                },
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
        "desc": "在訓練家使出招式時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1000410043,
        "x": -2, "y": 1, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000410044,
        "x": -3, "y": 2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000410045,
        "x": -2, "y": 2, "z": 0,
        "name": "念力：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1000410046,
        "x": -1, "y": 2, "z": -1,
        "name": "念力：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1000410047,
        "x": -3, "y": 3, "z": 0,
        "name": "念力：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1000410048,
        "x": -2, "y": 3, "z": -1,
        "name": "念力：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 93,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 93,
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
        "cell": 1000410049,
        "x": -1, "y": 3, "z": -2,
        "name": "源源不絕的鬥魂之V熱焰：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 90800,
        "value": 25
      },
      {
        "cell": 1000410050,
        "x": -3, "y": 4, "z": -1,
        "name": "對手混亂時威力提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13011802,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "targetConfused"
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1000410051,
        "x": -2, "y": 4, "z": -2,
        "name": "念力：妨害機率提升９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 93,
        "effect": {
          "id": 22010209,
          "statusChanceMultiplier": 10,
          "statusFamily": "interference",
          "notes": "妨害機率提升９：資料表沒有給倍率，沿用本專案其他拍組石盤既有的「階級＋1」約定（９階 ×１０，念力的混亂 10% 變 100%，引擎會把機率上限壓在 100%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1000410052,
        "x": 0, "y": 3, "z": -3,
        "name": "源源不絕的鬥魂之V熱焰：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 90800,
        "value": 25
      },
      {
        "cell": 1000410053,
        "x": 0, "y": -3, "z": 3,
        "name": "源源不絕的鬥魂之V熱焰：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 90800,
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
        "notes": "塔專用潛能餅乾（itemId 540000000385，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000385，PotentialLot 707004 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000385，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2022-10-31 核對 PoMaTools 的 _startDate（2022-10-31T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeP、EX 體系 support（2024-04-05 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "被動「能力下降反轉」常駐：Ｖ熱焰的「降低自己的防禦、特防和速度１階段」已直接編成提高各１階段；對手造成的降低用 reverseStatDrop 處理。",
      "勝利的V！：「當自己的攻擊處於提高狀態時，會讓特攻也同等提高」解讀為特攻額外提高與目前攻擊提升階級相同的階數（用 scale:atk，上限 6，沿用 10245000000 的編碼）；提高我方全體命中率１階段、擊中要害率３階段照編；被動「上場時攻擊提升６」編成 battleStart 自己攻擊 +6。",
      "「依能力升幅拍組招式↑」遊戲資料沒有倍率數字，依 FORMAT.md 的既有估算：自己七項能力和要害率的提高階數合計，每階 +6.67%、最多 +120%；「對手灼傷時威力提升１」「對手混亂時威力提升２」「對手灼傷時拍組招式↑５」「效果絕佳時威力提升３」依通用規則等級 × 10%。",
      "石盤有機率的效果（招式後招式計量槽增加２ 30%、招式後招式次數回復２ 30%、火焰彈的灼傷 30%、念力的混亂 10%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "石盤「異常機率提升３」沒有綁招式，依「等級＋1」約定編成 ×４，套用到所有寶可夢招式的異常狀態追加效果（火焰彈的灼傷 30% → 100%），是推測；「妨害機率提升９」綁在念力上，依「階級＋1」約定編成 ×１０（念力的混亂 10% 變 100%），是推測。",
      "石盤「灼傷中的對手中招後防禦特防↓９」降低哪一種（防禦、特防或兩者）是隨機的，依「隨機抽選的效果」設定（預設當作沒發生），當作最有利時兩種都降低。",
      "未編碼：被動／石盤的 HP 回復與附帶回復（勝利的V！：招式後附帶回復９）、「無傷上場時挺住」（引擎沒有追蹤挺住狀態）；「畏縮無效」「混亂無效」「灼傷無效」用引擎的 immune 表示。",
      "專屬幸運技能（塔專用潛能餅乾，itemId 540000000385，PotentialLot 707004）三選一：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２，數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
