/* 奇樹（2024秋季）＆振翼髮 — 來源：brybry 遊戲資料表（trainerId 10296400000，2026-12-14 取得，首次推出 2024-10-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10296400000",
    "releaseDate": "2024-10-15",
    "name": "奇樹（2024秋季）＆振翼髮",
    "short": "奇樹（2024秋季）",
    "mon": "振翼髮",
    "type": "ghost",
    "weak": "steel",
    "role": "strikeS",
    "exRole": "support",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "幽靈",
      "帕底亞",
      "道館館主",
      "季節服裝",
      "表演家"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "type": "ghost",
        "atk": 30
      },
      {
        "tag": "帕底亞",
        "atk": 8
      },
      {
        "tag": "道館館主",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "表演家",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        98,
        175,
        247,
        533,
        597,
        661,
        853
      ],
      "atk": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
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
        32,
        50,
        127,
        143,
        159,
        207
      ],
      "spe": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 247,
        "name": "暗影球",
        "desc": "有２０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.2
          }
        ]
      },
      {
        "id": 19170,
        "name": "驅勁能量",
        "desc": "分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "self"
          }
        ]
      },
      {
        "id": 6084,
        "name": "恐怖暗影球",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時攻擊必定會命中。降低對手的特防２階段。首次使出此招式攻擊成功時，會降低對手的幽靈屬性抵抗１階段。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "ghost",
        "cat": "spec",
        "power": 100,
        "acc": 0,
        "gauge": 3,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          }
        ],
        "onFirstHit": [
          {
            "op": "rebuff",
            "who": "hitTargets",
            "type": "ghost",
            "n": -1
          }
        ],
        "lockedUntilOwnMove": true,
        "notes": "開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示；攻擊必定會命中（引擎本來就當作命中）。"
      },
      {
        "id": 12968,
        "name": "正在直播喔～！",
        "desc": "提高自己的特攻４階段。提高自己的擊中要害率３階段。讓自己變成下次效果絕佳威力提升狀態。",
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
          }
        ]
      }
    ],
    "sync": {
      "id": 111100,
      "name": "追蹤當紅的離奇現象之幽靈光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ghost",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 25010201,
        "name": "古代振翼",
        "desc": "當自己使出「驅勁能量」或我方將天氣變成日照強烈時，會發揮下列所有效果。提高自己的下次特殊招式威力增強１階段。會幫自己的同步招式的使用次數回復 １ 次。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 19170,
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "self"
              },
              {
                "op": "restoreUse",
                "moveId": 6084,
                "n": 1
              }
            ]
          },
          {
            "on": "teamSetWeather",
            "if": {
              "k": "setField",
              "key": "sunny"
            },
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "self"
              },
              {
                "op": "restoreUse",
                "moveId": 6084,
                "n": 1
              }
            ]
          }
        ],
        "notes": "「自己使出驅勁能量」編成 afterTrainer（驅勁能量在引擎裡是道具類招式），「我方將天氣變成日照強烈時」編成 teamSetWeather 加 setField sunny。「同步招式」是同步招式（恐怖暗影球）的使用次數回復 1 次。"
      },
      {
        "id": 13014505,
        "name": "計量槽消耗增加威力提升５",
        "desc": "使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力。",
        "gaugeCostDown": -1,
        "powerMultiplier": {
          "value": 1.5
        },
        "notes": "「使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力」：多用的計量槽以 gaugeCostDown: −1 表示（只算攻擊招式）。威力依官方效果資料（PassiveSkillExtra 的 moveOverrideParams，150）以 powerMultiplier 表示：招式本身的威力 ×1.5（寶可夢招式和同步招式），石盤的「威力+N」之後才加。"
      },
      {
        "id": 16020909,
        "name": "拍組招式後訓練家招式次數回復９",
        "desc": "使出拍組招式後，會幫自己的訓練家招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 12968,
                "n": 1
              },
              {
                "op": "restoreUse",
                "moveId": 19170,
                "n": 1
              }
            ]
          }
        ],
        "notes": "階級 9 → 必定發動。「訓練家招式」是「正在直播喔～！」和「驅勁能量」（道具也算訓練家招式：Move 表 u3 都是 2）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1029640000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029640001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029640002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029640003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029640004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029640005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029640006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029640007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029640008,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029640009,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029640010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "暗影球：威力+4",
        "kind": "power",
        "moveId": 247,
        "value": 4
      },
      {
        "cell": 1029640011,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "暗影球：威力+4",
        "kind": "power",
        "moveId": 247,
        "value": 4
      },
      {
        "cell": 1029640012,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "暗影球：威力+4",
        "kind": "power",
        "moveId": 247,
        "value": 4
      },
      {
        "cell": 1029640013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "暗影球：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 247,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 247,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1029640014,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "攻擊時賦予混亂４",
        "kind": "passive",
        "effect": {
          "id": 17047404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1029640015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特防降幅威力↑",
        "kind": "passive",
        "effect": {
          "id": 13013901,
          "power": [
            {
              "scope": "move",
              "stat": "spd",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013901）：對手特防每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1029640016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後計數加速１",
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
        "cell": 1029640017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029640018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029640019,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029640020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029640021,
        "x": -2, "y": -2, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "恐怖暗影球：威力+2",
        "kind": "power",
        "moveId": 6084,
        "value": 2
      },
      {
        "cell": 1029640022,
        "x": -3, "y": -2, "z": 5,
        "energy": 3,
        "orbs": 36,
        "name": "恐怖暗影球：威力+2",
        "kind": "power",
        "moveId": 6084,
        "value": 2
      },
      {
        "cell": 1029640023,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "恐怖暗影球：威力+2",
        "kind": "power",
        "moveId": 6084,
        "value": 2
      },
      {
        "cell": 1029640024,
        "x": -2, "y": -3, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1029640025,
        "x": -3, "y": -3, "z": 6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "首次拍組招式後下次效果絕佳威力提升",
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
        "cell": 1029640026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手抵抗↓時拍組招式↑９",
        "kind": "passive",
        "effect": {
          "id": 16016709,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetRebuff"
              }
            }
          ],
          "notes": "階級 9 × 10% = +90%（官方效果資料 16016709）。"
        },
        "encoded": true,
        "desc": "當對手的屬性抵抗降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1029640027,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後賦予特殊增強(２)９",
        "kind": "passive",
        "effect": {
          "id": 17072009,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1029640028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029640029,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029640030,
        "x": 2, "y": -2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "恐怖暗影球：威力+2",
        "kind": "power",
        "moveId": 6084,
        "value": 2
      },
      {
        "cell": 1029640031,
        "x": 1, "y": -2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "恐怖暗影球：威力+2",
        "kind": "power",
        "moveId": 6084,
        "value": 2
      },
      {
        "cell": 1029640032,
        "x": 3, "y": -3, "z": 0,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "晴天時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010202,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "sunny"
              }
            }
          ],
          "notes": "晴天時計量槽累積 ×[1＋2×25%÷拍組數]（沿用既有拍組檔的寫法）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1029640033,
        "x": 2, "y": -3, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "晴天時每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1029640034,
        "x": 1, "y": -3, "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "寶可夢出招後速度↑９",
        "kind": "passive",
        "effect": {
          "id": 18040509,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動；「在寶可夢使出招式時」只算寶可夢招式（暗影球、恐怖暗影球），不含驅勁能量和訓練家招式。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的速度１階段。"
      },
      {
        "cell": 1029640035,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "驅勁能量：招式後下次不消耗計量槽９",
        "kind": "passive",
        "moveId": 19170,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19170,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動。驅勁能量是道具類招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1029640036,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13011103,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "sunny"
            }
          ],
          "notes": "等級 3 → +30%（官方效果資料 13011103）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高招式的威力。"
      },
      {
        "cell": 1029640037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029640038,
        "x": -3, "y": 2, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "畏縮無效",
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1029640039,
        "x": -2, "y": 2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "暗影球：威力+4",
        "kind": "power",
        "moveId": 247,
        "value": 4
      },
      {
        "cell": 1029640040,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "暗影球：威力+4",
        "kind": "power",
        "moveId": 247,
        "value": 4
      },
      {
        "cell": 1029640041,
        "x": -3, "y": 3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "無傷上場時附帶回復",
        "kind": "passive",
        "effect": {
          "id": 17041601,
          "notes": "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1029640042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1029640043,
        "x": -1, "y": 3, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "正在直播喔～！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12968,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12968,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12968,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029640044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "訓練家出招後特攻提升９",
        "kind": "passive",
        "effect": {
          "id": 18098709,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。「在訓練家使出招式時」編成任何訓練家招式或道具（afterTrainer，驅勁能量也算）。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1029640045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "驅勁能量：招式後賦予特殊增強(１)９",
        "kind": "passive",
        "moveId": 19170,
        "effect": {
          "id": 17048709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19170,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。驅勁能量是道具類招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1029640046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "追蹤當紅的離奇現象之幽靈光線：威力+25",
        "kind": "power",
        "moveId": 111100,
        "value": 25
      },
      {
        "cell": 1029640047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "追蹤當紅的離奇現象之幽靈光線：威力+25",
        "kind": "power",
        "moveId": 111100,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12010801",
        "id": 12010801,
        "name": "首次上場時場地招式計量槽加速",
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ],
        "notes": "奇樹（２０２４秋季）專用潛能餅乾１（itemId 540000000075，PotentialLot 60091）。"
      },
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
        "notes": "專用潛能餅乾（itemId 540000000515，PotentialLot 707004 三選一之一）。效果絕佳時威力提升５ = 階級 5 × 10%。"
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
        "notes": "專用潛能餅乾（itemId 540000000515，PotentialLot 707004 三選一之一）。擊中要害時威力提升３ = 階級 3 × 10%。"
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
        "notes": "專用潛能餅乾（itemId 540000000515，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 特殊型（Trainer.role 1，引擎 strikeS）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 輔助型取自 PoMaTools（meta.exRole 2，v2.70 之後才開放）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2024-10-15 取自 PoMaTools 的 _startDate（UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null，也沒有 megaScale／teraScale。",
      "「驅勁能量」是寶可夢使用的道具類招式（Move.user Pokemon、u3 2，group item），「正在直播喔～！」是訓練家招式；兩者不耗計量槽，石盤上掛在它們身上的被動（招式後下次不消耗計量槽、招式後賦予特殊增強、招式後招式次數回復）依規則用 afterTrainer 加 moveId。",
      "「恐怖暗影球」是同步招式：開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示；使用次數 1 次、消耗 3 條計量槽。「首次使出此招式攻擊成功時，會降低對手的幽靈屬性抵抗１階段」編成 onFirstHit 的 rebuff。",
      "被動「計量槽消耗增加威力提升５」：招式本身的威力 ×1.5（官方效果資料）、攻擊招式多用 1 條計量槽（gaugeCostDown −1）。",
      "沒有模擬的被動：晴天時 HP 回復、在 HP 全滿狀態上場時附帶回復（只影響我方 HP）。",
      "「暗影球」降特防 20%、「招式後招式計量槽增加３」40%、「攻擊時賦予混亂４」50%、「招式後招式次數回復２」30% 依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "「依對手特防降幅威力↑」依官方效果資料 13013901，招式每階 +5%、最多 +30%；「對手抵抗↓時拍組招式↑９」+90%、「晴天時威力提升３」+30% 依官方效果資料 16016709、13011103；「晴天時招式計量槽加速２」的加速值 2 沿用等級 = 加速值的既有寫法。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能共兩種餅乾：奇樹（２０２４秋季）專用潛能餅乾１（PotentialItem 540000000075，PotentialLot 60091，首次上場時場地招式計量槽加速）和專用潛能餅乾（PotentialItem 540000000515，PotentialLot 707004 三選一）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
