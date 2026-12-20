/* 克拉韋爾＆狂歡浪舞鴨 — 來源：brybry 遊戲資料表（trainerId 10318000000，2026-12-14 取得，首次推出 2024-10-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10318000000",
    "releaseDate": "2024-10-02",
    "name": "克拉韋爾＆狂歡浪舞鴨",
    "short": "克拉韋爾",
    "mon": "狂歡浪舞鴨",
    "type": "water",
    "weak": "flying",
    "role": "sprint",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "field",
    "tags": [
      "水",
      "帕底亞",
      "眼鏡",
      "知識豐富",
      "老手"
    ],
    "themeSkills": [
      {"tag": "水", "type": "water", "atk": 24, "spe": 24},
      {"tag": "帕底亞", "atk": 4, "spe": 7},
      {"tag": "眼鏡", "atk": 5, "spe": 8},
      {"tag": "知識豐富", "atk": 5, "spe": 8},
      {"tag": "老手", "atk": 5, "spe": 8}
    ],
    "stats": {
      "hp": [
        99,
        174,
        246,
        532,
        592,
        652,
        832
      ],
      "atk": [
        24,
        87,
        147,
        378,
        430,
        482,
        638
      ],
      "def": [
        14,
        37,
        58,
        146,
        162,
        178,
        226
      ],
      "spa": [
        10,
        49,
        85,
        228,
        260,
        292,
        388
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
        11,
        57,
        99,
        275,
        311,
        347,
        455
      ]
    },
    "moves": [
      {
        "id": 872,
        "name": "流水旋舞",
        "desc": "提高自己的速度１階段。",
        "group": "move",
        "type": "water",
        "cat": "phys",
        "power": 190,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 2
          }
        ],
        "notes": "「提高自己的速度１階段」：被動「寶可夢招式能力提升效果２倍」（18109101）常駐，讓該能力提高的階段變成２倍，所以直接編成速度 +２。"
      },
      {
        "id": 19070,
        "name": "閃避強化",
        "desc": "提高自己的閃避率２階段。",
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
            "stat": "eva",
            "n": 4
          }
        ],
        "notes": "「提高自己的閃避率２階段」：被動「寶可夢招式能力提升效果２倍」常駐，階段變成２倍，所以直接編成閃避率 +４。這招是 Move.user Pokemon 的道具類招式（u3=2、計量槽消耗 0），group item，石盤掛在它上面的效果依規則用 afterTrainer 加 moveId。"
      },
      {
        "id": 6083,
        "name": "水流裂破森巴",
        "desc": "【開放條件】自己的速度處於提高狀態時【封印條件】自己的速度未處於提高狀態時攻擊必定會命中。自己的速度提高得越多，威力就越大。降低對手的防禦２階段。即使對象為複數，招式的威力也不會降低。消耗自己提高的所有速度。",
        "group": "buddy",
        "type": "water",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "requiresRaisedStat": "spe",
        "powerBySpeedStage": true,
        "statStageTable": [1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2
          },
          {
            "op": "clearPositiveStat",
            "stat": "spe"
          }
        ],
        "notes": "開放條件「自己的速度處於提高狀態時」、封印條件「自己的速度未處於提高狀態時」用 requiresRaisedStat: spe 表示（速度提高中才能用），攻擊必定命中（acc 0）。「自己的速度提高得越多，威力就越大」遊戲資料沒有倍率數字，照 PoMaTools 的公式（使用者 2026-12-20 在 PoMaTools 核對；PasioNavi 沒有這招的數字）：速度每提高 1 階威力 +10%（+6 階 ×1.6，statStageTable）；「消耗自己提高的所有速度」用 clearPositiveStat（命中後把速度階段歸零，威力在歸零前計算）。"
      },
      {
        "id": 13180,
        "name": "找到只屬於自己的寶物！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊４階段。提高自己的擊中要害率３階段。",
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
            "stat": "atk",
            "n": 4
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
      "id": 106000,
      "name": "有時嚴格的學院校長之流水旋舞",
      "desc": "自己的攻擊提高得越多，威力就越大。",
      "group": "sync",
      "type": "water",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "atk",
      "notes": "「自己的攻擊提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByStatStage 估算（每階 +16.7%，最多 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 15010102,
        "name": "首次上場時計數加速２",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          }
        ]
      },
      {
        "id": 18109101,
        "name": "寶可夢招式能力提升效果２倍",
        "desc": "在寶可夢使出招式提高我方的能力時，會讓該能力提高的階段變成２倍。",
        "notes": "寶可夢使出招式提高我方的能力時，提高的階段變成２倍：已直接編入招式（流水旋舞速度 +２、閃避強化閃避率 +４）。這個被動不放大招式以外的來源（石盤「招式後速度提升Ｇ２」等被動觸發的升幅、訓練家招式），那些維持原數值；這是文字解讀，不是實測。"
      },
      {
        "id": 19029509,
        "name": "訓練家出招後場地招式計量槽加速９",
        "desc": "在訓練家使出招式時，會讓我方場地變成招式計量槽加速狀態。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 13180,
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ],
        "notes": "「在訓練家使出招式時」依訓練家招式（找到只屬於自己的寶物！）解讀；道具招式（閃避強化）在引擎裡也觸發 afterTrainer，所以用 moveId 限定。"
      }
    ],
    "saPassive": {
      "id": 32014201,
      "name": "肩負學院之人",
      "desc": "首次使出招式攻擊成功時，會將天氣變成下雨。上場時，會提高自己的速度４階段。使出拍組招式攻擊時，容易擊中要害。",
      "triggers": [
        {
          "on": "afterAttackHit",
          "first": true,
          "do": [
            {
              "op": "weather",
              "key": "rain"
            }
          ]
        },
        {
          "on": "battleStart",
          "do": [
            {
              "op": "stat",
              "who": "self",
              "stat": "spe",
              "n": 4
            }
          ]
        }
      ],
      "critStage": [
        {
          "scope": "sync",
          "n": 1
        }
      ],
      "notes": "PassiveSkillChild：19052001 首次攻擊時變成下雨（首次使出寶可夢招式攻擊成功時，以 afterAttackHit＋first 表示）、18041804 上場時速度提升４、18050901 拍組招式瞄準要害１（拍組招式容易擊中要害，critStage +1）。"
    },
    "grid": [
      {
        "cell": 1031800000,
        "x": -1, "y": 1, "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1031800001,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1031800002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1031800003,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1031800004,
        "x": 1, "y": 0, "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1031800005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1031800006,
        "x": 0, "y": 2, "z": -2,
        "name": "拍組招式後附帶回復",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17045501,
          "notes": "拍組招式後變成附帶回復狀態：附帶回復的持續 HP 效果不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1031800007,
        "x": 0, "y": 4, "z": -4,
        "name": "攻擊時攻擊特攻下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18116209,
          "triggers": [
            {
              "on": "afterAttackHit",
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
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1031800008,
        "x": 1, "y": 3, "z": -4,
        "name": "找到只屬於自己的寶物！：招式後速度提升４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 13180,
        "effect": {
          "id": 18046204,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13180,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 4
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的速度４階段。"
      },
      {
        "cell": 1031800009,
        "x": 0, "y": -2, "z": 2,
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
        "cell": 1031800010,
        "x": 0, "y": -4, "z": 4,
        "name": "閃避強化：招式後速度提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 19070,
        "effect": {
          "id": 18044102,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19070,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "這格掛在道具招式（閃避強化）上，道具招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度２階段。"
      },
      {
        "cell": 1031800011,
        "x": -1, "y": -3, "z": 4,
        "name": "訓練家出招後賦予物理增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17073709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13180,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「在訓練家使出招式時」依訓練家招式解讀；道具招式在引擎裡也觸發 afterTrainer，所以用 moveId 限定。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1031800012,
        "x": 2, "y": -1, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1031800013,
        "x": 3, "y": -1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1031800014,
        "x": 2, "y": 0, "z": -2,
        "name": "流水旋舞：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 872,
        "value": 2
      },
      {
        "cell": 1031800015,
        "x": 1, "y": 1, "z": -2,
        "name": "流水旋舞：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 872,
        "value": 2
      },
      {
        "cell": 1031800016,
        "x": 3, "y": 0, "z": -3,
        "name": "流水旋舞：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 872,
        "value": 2
      },
      {
        "cell": 1031800017,
        "x": 2, "y": 1, "z": -3,
        "name": "流水旋舞：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 872,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 872,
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
        "cell": 1031800018,
        "x": 1, "y": 2, "z": -3,
        "name": "對手失敗時賦予物理增強(２)９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17065809,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1031800019,
        "x": 3, "y": 1, "z": -4,
        "name": "上場時攻擊提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1031800020,
        "x": 2, "y": 2, "z": -4,
        "name": "流水旋舞：招式後招式計量槽增加９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 872,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 872,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "等級 9 的「招式後招式計量槽增加」說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1031800021,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1031800022,
        "x": -3, "y": 1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1031800023,
        "x": -2, "y": 0, "z": 2,
        "name": "水流裂破森巴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6083,
        "value": 2
      },
      {
        "cell": 1031800024,
        "x": -1, "y": -1, "z": 2,
        "name": "水流裂破森巴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6083,
        "value": 2
      },
      {
        "cell": 1031800025,
        "x": -3, "y": 0, "z": 3,
        "name": "下雨時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17041501,
          "notes": "下雨時寶可夢每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1031800026,
        "x": -2, "y": -1, "z": 3,
        "name": "下雨時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010102,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "rain"
            }
          ],
          "notes": "下雨時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25% 的既有算法，不是遊戲資料裡的百分比）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1031800027,
        "x": -1, "y": -2, "z": 3,
        "name": "下雨時威力提升２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13011602,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "rain"
            }
          ],
          "notes": "等級 2 → 招式威力 +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。需要下雨天氣。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高招式的威力。"
      },
      {
        "cell": 1031800028,
        "x": -3, "y": -1, "z": 4,
        "name": "首次拍組招式後下次不消耗計量槽Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17047201,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "freeNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1031800029,
        "x": -2, "y": -2, "z": 4,
        "name": "速度提升時拍組招式威力提升５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16015805,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "selfStatUp",
                "stat": "spe"
              }
            }
          ],
          "notes": "等級 5 → 拍組招式威力 +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。條件是自己的速度處於提高狀態。"
        },
        "encoded": true,
        "desc": "當自己的速度提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1031800030,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1031800031,
        "x": 2, "y": -3, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1031800032,
        "x": 3, "y": -4, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1031800033,
        "x": 1, "y": -3, "z": 2,
        "name": "流水旋舞：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 872,
        "value": 2
      },
      {
        "cell": 1031800034,
        "x": 2, "y": -4, "z": 2,
        "name": "流水旋舞：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 872,
        "value": 2
      },
      {
        "cell": 1031800035,
        "x": 3, "y": -5, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1031800036,
        "x": 1, "y": -4, "z": 3,
        "name": "閃避強化：招式後招式計量槽增加９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19070,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19070,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "等級 9 的「招式後招式計量槽增加」說明沒有寫機率，編成 100%。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1031800037,
        "x": 2, "y": -5, "z": 3,
        "name": "閃避強化：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19070,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19070,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19070,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1031800038,
        "x": 3, "y": -6, "z": 3,
        "name": "首次拍組招式後下次效果絕佳威力提升",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17045101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1031800039,
        "x": 1, "y": -5, "z": 4,
        "name": "上場時防禦下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18051102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "def",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的防禦２階段。"
      },
      {
        "cell": 1031800040,
        "x": 2, "y": -6, "z": 4,
        "name": "有時嚴格的學院校長之流水旋舞：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106000,
        "value": 25
      },
      {
        "cell": 1031800041,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1031800042,
        "x": -2, "y": 3, "z": -1,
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
        "cell": 1031800043,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1031800044,
        "x": -1, "y": 3, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1031800045,
        "x": -2, "y": 4, "z": -2,
        "name": "水流裂破森巴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6083,
        "value": 2
      },
      {
        "cell": 1031800046,
        "x": -3, "y": 5, "z": -2,
        "name": "水流裂破森巴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6083,
        "value": 2
      },
      {
        "cell": 1031800047,
        "x": -1, "y": 4, "z": -3,
        "name": "水流裂破森巴：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6083,
        "value": 2
      },
      {
        "cell": 1031800048,
        "x": -2, "y": 5, "z": -3,
        "name": "找到只屬於自己的寶物！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13180,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13180,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13180,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1031800049,
        "x": -3, "y": 6, "z": -3,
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
        "cell": 1031800050,
        "x": -1, "y": 5, "z": -4,
        "name": "首次ＨＰ減半時下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17045001,
          "notes": "首次 HP 剩下一半以下時變成下次傷害防禦狀態：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1031800051,
        "x": -2, "y": 6, "z": -4,
        "name": "有時嚴格的學院校長之流水旋舞：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106000,
        "value": 25
      },
      {
        "cell": 1031800052,
        "x": 0, "y": 3, "z": -3,
        "name": "有時嚴格的學院校長之流水旋舞：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106000,
        "value": 25
      },
      {
        "cell": 1031800053,
        "x": 0, "y": -3, "z": 3,
        "name": "有時嚴格的學院校長之流水旋舞：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106000,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 16011204,
        "name": "下雨時拍組招式提升４",
        "desc": "當天氣為下雨時，會提高拍組招式的威力。",
        "key": "ex16011204",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": "rain"
          }
        ],
        "notes": "克拉韋爾專用潛能餅乾１（itemId 540000000073，PotentialLot 60089，單一選項 100%）。下雨時拍組招式威力 +40%（等級 4 → 40%，通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "key": "ex12020109",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000514，PotentialLot 707007 三選一之一）。等級 9 的「招式後招式計量槽增加」說明沒有寫機率，編成 100%。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000514，PotentialLot 707007 三選一之一）。等級 3 → 擊中要害時威力 +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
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
        "notes": "塔專用潛能餅乾（itemId 540000000514，PotentialLot 707007 三選一之一）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-10-02 核對 PoMaTools 的 _startDate（2024-10-02T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 sprint、EX 體系 field（2024-10-02 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱依 lsd trainer_name（ch0318）「克拉韋爾」；寶可夢「狂歡浪舞鴨」依 monster_name。沒有形態變化（MonsterVariation 沒有這隻，PoMaTools variationTypes 為空），沒有極巨化、超級進化。",
      "超覺醒被動「肩負學院之人」（TrainerSpecialAwaking 32014201，2024-12-01 開放，超覺醒 5 解鎖）：首次使出招式攻擊成功時變成下雨天氣、上場時速度 +４、拍組招式容易擊中要害。",
      "被動「寶可夢招式能力提升效果２倍」（18109101）：常駐，直接把流水旋舞的速度升幅編成 +２、閃避強化的閃避率升幅編成 +４；訓練家招式與被動／石盤觸發的升幅不放大（文字解讀，未實測）。引擎的閃避率不影響輸出（預設全部命中）。",
      "水流裂破森巴：開放條件用 requiresRaisedStat: spe 表示；威力隨速度升幅照 PoMaTools（每階 +10%、最多 ×1.6）；拍組招式的攻擊升幅（有時嚴格的學院校長之流水旋舞）是估算值（遊戲資料沒有倍率數字）。",
      "閃避強化（19070）是道具類招式（u3=2、消耗 0 格），石盤「閃避強化：招式後招式計量槽增加９、招式後速度提升Ｇ２、招式後招式次數回復２」依規則用 afterTrainer 加 moveId；被動「訓練家出招後…」依訓練家招式（找到只屬於自己的寶物！）解讀，用 moveId 13180 限定。",
      "石盤有機率的效果（流水旋舞：招式後招式計量槽增加３ 40%、閃避強化／找到只屬於自己的寶物！：招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；招式後招式計量槽增加９、攻擊時攻擊特攻下降９ 的說明沒有機率，編成 100%。",
      "估算值（等級 × 10%）：下雨時威力提升２ +20%（招式）、速度提升時拍組招式威力提升５ +50%；下雨時招式計量槽加速２ 用 gaugeAccel（rain），數值依階級 N×25％的既有算法，不是遊戲資料裡的百分比。",
      "未編碼：石盤「拍組招式後附帶回復」「下雨時ＨＰ回復１」只影響我方 HP；「首次ＨＰ減半時下次傷害防禦」（引擎不計我方受到的傷害）；「灼傷無效」「解除異常狀態」「解除妨害狀態」用引擎的 immune／cureFirst 表示。",
      "專屬幸運技能：克拉韋爾專用潛能餅乾１（itemId 540000000073，PotentialLot 60089）為下雨時拍組招式提升４；塔專用潛能餅乾（itemId 540000000514，PotentialLot 707007）三選一為招式後招式計量槽增加９、擊中要害時威力提升３、首次上場時＆首次拍組招式後計數加速１。這組沒有「天氣場地領域變化時」的兩個幸運技能。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
