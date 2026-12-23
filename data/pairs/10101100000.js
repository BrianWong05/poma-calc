/* 鳴依（2019冬季）＆信使鳥 — 來源：brybry 遊戲資料表（trainerId 10101100000，2026-12-14 取得，首次推出 2019-12-12）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10101100000",
    "releaseDate": "2019-12-12",
    "name": "鳴依（2019冬季）＆信使鳥",
    "short": "鳴依（2019冬季）",
    "mon": "信使鳥",
    "type": "flying",
    "weak": "steel",
    "role": "support",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "field",
    "tags": [
      "飛行",
      "合眾",
      "披風",
      "季節服裝",
      "烹飪"
    ],
    "themeSkills": [
      {"tag": "飛行", "hp": 60},
      {"tag": "合眾", "hp": 13},
      {"tag": "披風", "hp": 15},
      {"tag": "季節服裝", "hp": 15},
      {"tag": "烹飪", "hp": 15}
    ],
    "stats": {
      "hp": [
        80,
        154,
        223,
        498,
        558,
        618,
        798
      ],
      "atk": [
        9,
        34,
        58,
        146,
        166,
        186,
        246
      ],
      "def": [
        13,
        44,
        74,
        184,
        208,
        232,
        304
      ],
      "spa": [
        7,
        23,
        38,
        93,
        105,
        117,
        153
      ],
      "spd": [
        13,
        40,
        64,
        163,
        183,
        203,
        263
      ],
      "spe": [
        13,
        46,
        76,
        197,
        221,
        245,
        317
      ]
    },
    "moves": [
      {
        "id": 332,
        "name": "燕返",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "flying",
        "cat": "phys",
        "power": 45,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19011,
        "name": "力量強化Ｇ",
        "desc": "提高我方全體拍組的攻擊２階段。",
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
            "stat": "atk",
            "n": 2
          }
        ]
      },
      {
        "id": 11011,
        "name": "鳴依送大禮",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方全體拍組的速度１階段。提高我方全體拍組的攻擊、防禦、特攻、特防、命中率、閃避率中的一種能力２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "randomStat": [
              "atk",
              "def",
              "spa",
              "spd",
              "acc",
              "eva"
            ],
            "n": 2
          }
        ],
        "notes": "「提高我方全體拍組的攻擊、防禦、特攻、特防、命中率、閃避率中的一種能力２階段」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；說明沒寫「相同能力」，當作最有利時各自提高攻擊或特攻，沒有幫助時改提高其他會讓傷害變高的能力。"
      },
      {
        "id": 65,
        "name": "啄鑽",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "flying",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1"
      }
    ],
    "sync": {
      "id": 77400,
      "name": "鳴依送大禮之啄鑽",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "flying",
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
        "id": 17010601,
        "name": "睡眠無效",
        "desc": "不會陷入睡眠狀態。",
        "immune": [
          "sleep"
        ]
      },
      {
        "id": 17010501,
        "name": "冰雹無效",
        "desc": "不會受到冰雹所造成的傷害。",
        "notes": "不會受到冰雹所造成的傷害：只影響我方受到的傷害，未模擬。"
      },
      {
        "id": 17040301,
        "name": "冰雹時ＨＰ回復１",
        "desc": "當天氣為冰雹時，寶可夢每次行動後都會回復自己的ＨＰ。",
        "notes": "冰雹時每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1010110000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010110001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010110002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010110003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010110004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010110005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010110006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010110007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010110008,
        "x": 1, "y": 2, "z": -3,
        "energy": 4,
        "orbs": 48,
        "name": "啄鑽：威力+3",
        "kind": "power",
        "moveId": 65,
        "value": 3
      },
      {
        "cell": 1010110009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010110010,
        "x": 2, "y": 2, "z": -4,
        "energy": 6,
        "orbs": 72,
        "name": "啄鑽：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 65,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 65,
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
        "cell": 1010110011,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "啄鑽：威力+3",
        "kind": "power",
        "moveId": 65,
        "value": 3
      },
      {
        "cell": 1010110012,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "啄鑽：威力+3",
        "kind": "power",
        "moveId": 65,
        "value": 3
      },
      {
        "cell": 1010110013,
        "x": 2, "y": 3, "z": -5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1010110014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰雹時寶可夢出招後要害率↑G１",
        "kind": "passive",
        "effect": {
          "id": 18090401,
          "triggers": [
            {
              "on": "afterMove",
              "if": {
                "k": "weather",
                "key": "hail"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "等級 1 → ２０％機率；冰雹天氣且使出寶可夢招式時。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹且在寶可夢使出招式時，有２０％的機率會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1010110015,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "寶可夢出招後防禦↑４",
        "kind": "passive",
        "effect": {
          "id": 18040804,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有５０％的機率會提高自己的防禦１階段。"
      },
      {
        "cell": 1010110016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "HP+50",
        "kind": "stat",
        "stat": "hp",
        "value": 50
      },
      {
        "cell": 1010110017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010110018,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "燕返：威力+4",
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1010110019,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "燕返：威力+4",
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1010110020,
        "x": -2, "y": -1, "z": 3,
        "energy": 6,
        "orbs": 72,
        "name": "燕返：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 332,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 332,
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
        "cell": 1010110021,
        "x": -3, "y": -1, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "威力隨招式計量槽提升３",
        "kind": "passive",
        "effect": {
          "id": 13010503,
          "power": [
            {
              "scope": "move",
              "perGauge": 0.03
            }
          ],
          "notes": "「選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多」：選擇招式時每有 1 格計量槽 +3%（等級 ３），6 格 +18%；只算整格，看付出招式消耗前的格數。依據：Bulbapedia（Power Flux：格數 × 等級 ÷ 100）和 brybry-pokemas-enhancer（每級最多 +6%）一致，官方效果資料 13010503 也是每格 +3%。只加寶可夢招式（含同步招式）。"
        },
        "encoded": true,
        "desc": "選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1010110022,
        "x": -1, "y": -2, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "燕返：威力+4",
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1010110023,
        "x": -2, "y": -2, "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1010110024,
        "x": -3, "y": -2, "z": 5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "鳴依送大禮：招式後能力提升Ｇ２",
        "kind": "passive",
        "moveId": 11011,
        "effect": {
          "id": 18090502,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11011,
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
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
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1010110025,
        "x": -1, "y": -3, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "燕返：攻擊時攻擊提升４",
        "kind": "passive",
        "moveId": 332,
        "effect": {
          "id": 18040604,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 332,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會提高自己的攻擊１階段。"
      },
      {
        "cell": 1010110026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010110027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010110028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010110029,
        "x": 3, "y": -4, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "燕返：威力+4",
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1010110030,
        "x": 2, "y": -4, "z": 2,
        "energy": 7,
        "orbs": 84,
        "name": "力量強化Ｇ：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 19011,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19011,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19011,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010110031,
        "x": 1, "y": -4, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "冰雹時防禦提升",
        "kind": "passive",
        "effect": {
          "id": 23010201,
          "notes": "冰雹時防禦變成 1.5 倍：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為冰雹時，防禦會變成１．５倍。"
      },
      {
        "cell": 1010110032,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "燕返：威力+4",
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1010110033,
        "x": 2, "y": -5, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1010110034,
        "x": 1, "y": -5, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1010110035,
        "x": 3, "y": -6, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "上場時速度提升Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18090301,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1010110036,
        "x": 2, "y": -6, "z": 4,
        "energy": 15,
        "orbs": 180,
        "moveLevel": 3,
        "name": "首次上場時變成冰雹",
        "kind": "passive",
        "effect": {
          "id": 19020301,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "weather",
                  "key": "hail",
                  "ex": false
                }
              ]
            }
          ],
          "notes": "「首次上場時」以 battleStart 編碼；冰雹的持續時間由引擎設定決定。"
        },
        "encoded": true,
        "desc": "首次上場時，會將天氣變成冰雹。"
      },
      {
        "cell": 1010110037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010110038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010110039,
        "x": -3, "y": 3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "name": "啄鑽：威力+3",
        "kind": "power",
        "moveId": 65,
        "value": 3
      },
      {
        "cell": 1010110040,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "name": "鳴依送大禮：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 11011,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11011,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11011,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010110041,
        "x": -1, "y": 3, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "冰雹時招式計量槽加速２",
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
          ],
          "notes": "冰雹時計量槽累積 ×[1＋2×25%÷拍組數]。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1010110042,
        "x": -3, "y": 4, "z": -1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1010110043,
        "x": -2, "y": 4, "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1010110044,
        "x": -1, "y": 4, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1010110045,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時招式計量槽增加４",
        "kind": "passive",
        "effect": {
          "id": 12020404,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010110046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "鳴依送大禮之啄鑽：威力+25",
        "kind": "power",
        "moveId": 77400,
        "value": 25
      },
      {
        "cell": 1010110047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "鳴依送大禮之啄鑽：威力+25",
        "kind": "power",
        "moveId": 77400,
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
        "notes": "塔專用潛能餅乾１（itemId 540000000244，PotentialLot 707005，三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000244，三選一之一）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000244，三選一之一）。"
      },
      {
        "key": "ex11010701",
        "id": 11010701,
        "name": "拍組招式後ＨＰ中回復Ｇ１",
        "desc": "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 20
              }
            ]
          }
        ],
        "notes": "鳴依（2019冬季）專用潛能餅乾１（itemId 540000000701，PotentialLot 811006）。"
      }
    ],
    "notes": [
      "Trainer 表 role 2、exRole：Trainer 表沒有 exRole／EX 欄位，採 PoMaTools meta.exRole 5（這組拍組在 v2.70 之後才有 EX 體系；_exRoleDate 1783404000000）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role support、exRole field。",
      "分類 seasonal（PoMaTools meta.exclusivity 3）：Trainer 表 exclusivity 是 3、scoutMethod 是 1。首次推出日期 2019-12-12 取自 PoMaTools sync_meta_list 的 meta._startDate（1576130400000，UTC 06:00）。",
      "沒有極巨化、超級進化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有資料、MonsterVariation 沒有型態，PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false）。",
      "鳴依送大禮是訓練家招式、力量強化Ｇ是道具招式（Move.user 寶可夢、u3 為 2），都在石盤「招式後招式次數回復３」（40％，依「有機率的追加效果」設定）裡用 afterTrainer 觸發；鳴依送大禮「讓我方場地變成招式計量槽加速狀態」編為 gaugeAccelField，並提高我方全體速度 1 階段。",
      "鳴依送大禮和石盤「招式後能力提升Ｇ２」都是隨機提高我方全體一種能力 2 階段，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "「首次上場時變成冰雹」以 battleStart 設定冰雹天氣；「冰雹時招式計量槽加速２」編為 gaugeAccel（冰雹天氣時 ×[1＋2×25%÷拍組數]）；冰雹無效、冰雹時 HP 回復、冰雹時防禦變 1.5 倍都不影響輸出，未編碼。",
      "「冰雹時寶可夢出招後要害率↑Ｇ１」（20％）、「寶可夢出招後防禦↑４」「攻擊時攻擊提升４」（50％）、「招式後招式計量槽增加３」（40％）都是機率效果，依「有機率的追加效果」設定（預設當作沒發生）。",
      "PoMaTools 的 capabilityKeys 有 field.zone.flying_zone.set：招式和被動資料裡沒有設定飛行領域的效果，推測來自 EX 體系 field（首次拍組招式設定自身屬性的領域），由引擎依 exRole field 處理，沒有另外編碼。",
      "專屬幸運技能：「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」為塔專用潛能餅乾１（itemId 540000000244，PotentialLot 707005，三選一；PoMaTools 顯示的塔餅乾 itemId 是 540000000139，這裡以遊戲資料的 PotentialItem 為準）；「拍組招式後ＨＰ中回復Ｇ１」為鳴依（2019冬季）專用潛能餅乾１（itemId 540000000701，PotentialLot 811006）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
