/* 亞堤（2021春季）＆波克比 — 來源：brybry 遊戲資料表（trainerId 10170400000，2026-12-14 取得，首次推出 2021-04-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10170400000",
    "releaseDate": "2021-04-02",
    "name": "亞堤（2021春季）＆波克比",
    "short": "亞堤（2021春季）",
    "mon": "波克比",
    "type": "fairy",
    "weak": "poison",
    "role": "support",
    "exRole": "sprint",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "妖精",
      "合眾",
      "季節服裝",
      "表演家",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "妖精", "hp": 60},
      {"tag": "合眾", "hp": 13},
      {"tag": "季節服裝", "hp": 15},
      {"tag": "表演家", "hp": 15},
      {"tag": "我行我素", "hp": 15}
    ],
    "stats": {
      "hp": [
        115,
        194,
        269,
        566,
        630,
        694,
        886
      ],
      "atk": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        19,
        49,
        76,
        186,
        210,
        234,
        306
      ],
      "spa": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        19,
        49,
        76,
        186,
        210,
        234,
        306
      ],
      "spe": [
        12,
        43,
        73,
        194,
        218,
        242,
        314
      ]
    },
    "moves": [
      {
        "id": 118,
        "name": "揮指",
        "desc": "從各種招式當中，使用其中一種招式。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "note",
            "text": "揮指：隨機使用一種招式（未模擬）"
          }
        ],
        "notes": "「從各種招式當中，使用其中一種招式」是隨機招式，遊戲資料沒有候選招式清單，未模擬；只照資料表當作一般屬性的變化招式（計量槽 1、不造成傷害），不影響輸出。"
      },
      {
        "id": 19083,
        "name": "要害攻擊Ｇ＋",
        "desc": "提高我方全體拍組的擊中要害率２階段。",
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
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ]
      },
      {
        "id": 11704,
        "name": "描繪幸福！",
        "desc": "提高我方全體拍組的命中率１階段。使我方全體拍組的防禦和特防從１～３提高任一階段。",
        "group": "trainer",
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
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "nRange": [1, 3]
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "nRange": [1, 3]
          }
        ],
        "notes": "「使我方全體拍組的防禦和特防從１～３提高任一階段」是隨機階段，以 nRange 表示，依「隨機抽選的效果」設定（當作沒發生時只算一定會有的下限 1 階，當作最有利時 3 階；擲骰時每一階機率相同，遊戲資料沒有機率，是假設）。擲骰時防禦和特防各抽一次，三個拍組共用同一個結果（遊戲說明沒有寫是否各自抽）。"
      }
    ],
    "sync": {
      "id": 84000,
      "name": "渲染出幸福的色彩之妖精衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fairy",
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
        "id": 18092605,
        "name": "對手中招後攻擊特攻↑Ｇ５",
        "desc": "當以對手為對象的招式成功時，有６０％的機率會提高我方全體拍組的攻擊或特攻１階段，或是兩種皆會提高１階段。",
        "notes": "60% 機率先看「有機率的追加效果」設定。「攻擊或特攻，或是兩種皆會提高」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時兩種都提高。變化招式（揮指）也算：揮指抽到的 19 種都是打對手的攻擊招式（Serebii 的清單），未模擬，一律當作成功。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "randomOne",
                "of": [
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "atk",
                      "n": 1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "spa",
                      "n": 1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "atk",
                      "n": 1
                    },
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "spa",
                      "n": 1
                    }
                  ]
                ],
                "best": 2,
                "chance": 0.6
              }
            ]
          },
          {
            "on": "afterMove",
            "cat": "status",
            "requireHit": true,
            "do": [
              {
                "op": "randomOne",
                "of": [
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "atk",
                      "n": 1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "spa",
                      "n": 1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "atk",
                      "n": 1
                    },
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "spa",
                      "n": 1
                    }
                  ]
                ],
                "best": 2,
                "chance": 0.6
              }
            ]
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "randomOne",
                "of": [
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "atk",
                      "n": 1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "spa",
                      "n": 1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "atk",
                      "n": 1
                    },
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "spa",
                      "n": 1
                    }
                  ]
                ],
                "best": 2,
                "chance": 0.6
              }
            ]
          },
          {
            "on": "afterMax",
            "do": [
              {
                "op": "randomOne",
                "of": [
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "atk",
                      "n": 1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "spa",
                      "n": 1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "atk",
                      "n": 1
                    },
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "spa",
                      "n": 1
                    }
                  ]
                ],
                "best": 2,
                "chance": 0.6
              }
            ]
          }
        ]
      },
      {
        "id": 19020501,
        "name": "首次拍組招式後場地招式計量槽加速",
        "desc": "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。",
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
      {
        "id": 11011209,
        "name": "效果絕佳時ＨＰ回復９",
        "desc": "當招式的效果絕佳時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "superEffective",
            "do": [
              {
                "op": "healMaxHp",
                "percent": 20
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1017040000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1017040001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1017040002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1017040003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1017040004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1017040005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1017040006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1017040007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1017040008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1017040009,
        "x": 3, "y": 1, "z": -4,
        "energy": 5,
        "orbs": 60,
        "name": "混亂無效",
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
        "cell": 1017040010,
        "x": 2, "y": 2, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1017040011,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1017040012,
        "x": 3, "y": 2, "z": -5,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1017040013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "揮指：招式後招式計量槽增加１",
        "kind": "passive",
        "moveId": 118,
        "effect": {
          "id": 12020101,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 118,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1017040014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時特攻提升Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18093201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1017040015,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "被攻擊時特攻提升４",
        "kind": "passive",
        "effect": {
          "id": 18048804,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會提高自己的特攻１階段。"
      },
      {
        "cell": 1017040016,
        "x": 2, "y": 4, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "效果絕佳時威力提升３",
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
          "notes": "階級 3 → +30%（通用規則：階級 × 10%）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1017040017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1017040018,
        "x": -3, "y": 0, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1017040019,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1017040020,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19083,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1017040021,
        "x": -3, "y": -1, "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1017040022,
        "x": -1, "y": -2, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1017040023,
        "x": -2, "y": -2, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "擊中要害時威力提升１",
        "kind": "passive",
        "effect": {
          "id": 13010601,
          "power": [
            {
              "scope": "all",
              "value": 0.1,
              "cond": "crit"
            }
          ],
          "notes": "階級 1 → +10%（通用規則：階級 × 10%）。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1017040024,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "效果絕佳時計數加速９",
        "kind": "passive",
        "effect": {
          "id": 15011309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "superEffective",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「當招式的效果絕佳時」以 afterAttackHit 加 if: superEffective 表示（至少一個被打中的對手弱點是這招的屬性）。"
        },
        "encoded": true,
        "desc": "當招式的效果絕佳時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1017040025,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "首次危機時招式計量槽增加６",
        "kind": "passive",
        "effect": {
          "id": 12020306,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "gauge",
                  "n": 6
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會幫自己增加６條招式計量槽。"
      },
      {
        "cell": 1017040026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1017040027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1017040028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1017040029,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1017040030,
        "x": 2, "y": -4, "z": 2,
        "energy": 5,
        "orbs": 60,
        "name": "防禦下降無效",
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
        "cell": 1017040031,
        "x": 1, "y": -4, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1017040032,
        "x": 3, "y": -5, "z": 2,
        "energy": 5,
        "orbs": 60,
        "name": "特防下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1017040033,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "描繪幸福！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11704,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11704,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11704,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1017040034,
        "x": 1, "y": -5, "z": 4,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "效果絕佳時威力提升２",
        "kind": "passive",
        "effect": {
          "id": 13010402,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "superEffective"
            }
          ],
          "notes": "階級 2 → +20%（通用規則：階級 × 10%）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1017040035,
        "x": 3, "y": -6, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "效果絕佳時ＨＰ回復Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 11011409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "superEffective",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當招式的效果絕佳時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      },
      {
        "cell": 1017040036,
        "x": 2, "y": -6, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "傷藥：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1017040037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1017040038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1017040039,
        "x": -3, "y": 3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "name": "擊中要害率下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020801,
          "statImmune": [
            "crit"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "擊中要害率不會降低。"
      },
      {
        "cell": 1017040040,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1017040041,
        "x": -1, "y": 3, "z": -2,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "擊中要害無效",
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1017040042,
        "x": -3, "y": 4, "z": -1,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1017040043,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "傷藥：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1017040044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時攻擊提升Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18093101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1017040045,
        "x": -3, "y": 5, "z": -2,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1017040046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "渲染出幸福的色彩之妖精衝擊：威力+25",
        "kind": "power",
        "moveId": 84000,
        "value": 25
      },
      {
        "cell": 1017040047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "渲染出幸福的色彩之妖精衝擊：威力+25",
        "kind": "power",
        "moveId": 84000,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000298，PotentialLot 707005，三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000298，三選一之一）。"
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000298，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 2、exRole：Trainer 表沒有 exRole／EX 欄位，採 PoMaTools meta.exRole 4（這組拍組在 v2.70 之後才有 EX 體系；_exRoleDate 1783404000000）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role support、exRole sprint。",
      "分類 seasonal：Trainer 表 exclusivity 是 3、scoutMethod 是 1，和 PoMaTools meta.exclusivity 3 一致。首次推出日期 2021-04-02 取自 PoMaTools sync_meta_list 的 meta._startDate（1617343200000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有這組拍組、MonsterVariation 沒有波克比的型態；PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false），所以 max、saPassive 為 null。",
      "揮指（118）是寶可夢招式（Move.user 寶可夢、u3 為 1），一般屬性的變化招式、計量槽 1，效果是「從各種招式當中，使用其中一種招式」：隨機招式，遊戲資料沒有候選招式清單，不模擬；石盤「招式後招式計量槽增加１」掛在它上面（20%），仍以 afterMove 加 moveId 編碼（變化招式只要沒被標為落空就算成功）。",
      "要害攻擊Ｇ＋、傷藥是 Move.user 為寶可夢、u3 為 2 的道具招式（group item），描繪幸福！是訓練家招式：石盤「招式後招式次數回復２」掛在它們上面，因此用 afterTrainer 加 moveId（30% 機率，依「有機率的追加效果」設定）。",
      "描繪幸福！「防禦和特防從１～３提高任一階段」是隨機階段，以 nRange 表示，依「隨機抽選的效果」設定。被動「對手中招後攻擊特攻↑Ｇ５」是 60% 機率隨機提高我方全體攻擊、特攻或兩者，先看「有機率的追加效果」設定，再依「隨機抽選的效果」設定（預設當作沒發生）。",
      "石盤「效果絕佳時計數加速９」（效果絕佳時拍組倒數 −1）以 afterAttackHit 加 if: superEffective 編碼，但波克比沒有攻擊招式，不會發動；「效果絕佳時威力提升２／３」「擊中要害時威力提升１」依階級 × 10%（FORMAT.md 的規則）。「上場時特攻提升Ｇ１」「上場時攻擊提升Ｇ１」編為上場時我方全體對應能力 +1。",
      "沒有模擬的被動：ＨＰ回復招式回復量增加、擊中要害無效，都是 HP／我方受傷相關，引擎不模擬；「首次危機時招式計量槽增加６」以 firstPinch 編碼；「防禦／特防／擊中要害率下降無效」以 statImmune 編碼，「混亂無效」以 immune 編碼。",
      "「首次拍組招式後場地招式計量槽加速」以 afterSync first 加 gaugeAccelField 編碼（沿用既有拍組檔）。",
      "專屬幸運技能（PotentialItem 540000000298，PotentialLot 707005，三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３；PoMaTools 顯示的塔餅乾 itemId 是 540000000139，這裡以遊戲資料的 PotentialItem 為準。這組拍組沒有另外的專用潛能餅乾。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
