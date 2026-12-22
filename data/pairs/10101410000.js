/* 鳴依（觀光大使）＆謝米（天空形態） — 來源：brybry 遊戲資料表（trainerId 10101410000，2026-12-14 取得，首次推出 2022-09-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10101410000",
    "releaseDate": "2022-09-15",
    "name": "鳴依（觀光大使）＆謝米（天空形態）",
    "short": "鳴依（觀光大使）",
    "mon": "謝米（天空形態）",
    "type": "grass",
    "weak": "poison",
    "role": "tech",
    "exRole": null,
    "rarity": 5,
    "category": "special",
    "tags": [
      "草",
      "合眾",
      "主角",
      "特別服裝"
    ],
    "themeSkills": [
      {"tag": "草", "hp": 24, "type": "grass", "atk": 24},
      {"tag": "合眾", "hp": 7, "atk": 4},
      {"tag": "主角", "hp": 7, "atk": 4},
      {"tag": "特別服裝", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        95,
        174,
        249,
        546,
        610,
        674,
        866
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
        14,
        39,
        63,
        151,
        171,
        191,
        251
      ],
      "spa": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "spd": [
        14,
        39,
        63,
        151,
        171,
        191,
        251
      ],
      "spe": [
        30,
        92,
        149,
        380,
        428,
        476,
        620
      ]
    },
    "moves": [
      {
        "id": 230,
        "name": "甜甜香氣",
        "desc": "降低對手的閃避率２階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "eva",
            "n": -2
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
        "id": 465,
        "name": "種子閃光",
        "desc": "有４０％的機率會降低對手的特防２階段。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 185,
        "acc": 85,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 0.4
          }
        ],
        "notes": "40% 機率降低特防，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 11014,
        "name": "這是我的一點謝意！",
        "desc": "提高自己的特攻４階段。提高自己的命中率和擊中要害率２階段。提高我方全體拍組的擊中要害率１階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "allyAll",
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
            "stat": "acc",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 91100,
      "name": "依鳴驚人的感謝之草之光線",
      "desc": "對手的特防降低得越多，威力就越大。",
      "group": "sync",
      "type": "grass",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "spd"
      ],
      "notes": "「對手的特防降低得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops 計算（降低階數 ÷ 6，最多 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 22010301,
        "name": "下降機率提升１",
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。",
        "statDropChanceMultiplier": 2,
        "notes": "下降機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：種子閃光的特防−2 40% → 80%。依「有機率的追加效果」設定。"
      },
      {
        "id": 18101009,
        "name": "對手中寶可夢招式後特攻下降２階段９",
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的特攻２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -2
              }
            ]
          }
        ],
        "notes": "「以對手為對象的寶可夢招式」：甜甜香氣和種子閃光都會觸發；傷藥是道具招式（afterTrainer），不算。等級 9 沒有機率字樣，編成 100%。"
      },
      {
        "id": 13014201,
        "name": "依對手能力降幅威力↑",
        "desc": "對手的能力降低得越多，自己的招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "perTotalStage": 0.025714285714285717,
            "cap": 1.08,
            "target": "enemy"
          }
        ],
        "notes": "「對手的能力降低得越多，自己的招式的威力就提高得越多」遊戲資料沒有倍率數字。依 Pasionavi，對手七項能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）的降幅合計，每階 +108% ÷ 42，最多 +108%；上升的不算。PoMaTools 同一個被動的表是每階 2.6%（捨去小數）、最多 +110%，最多差 1 個百分點。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1010141000,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "x": 1, "y": 0, "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010141001,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "x": 1, "y": -1, "z": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010141002,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "x": 0, "y": -1, "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010141003,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "x": -1, "y": 0, "z": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010141004,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "x": -1, "y": 1, "z": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010141005,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "x": 0, "y": 1, "z": -1,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010141006,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": 1, "z": -2,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010141007,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": 1, "z": -3,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010141008,
        "name": "種子閃光：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": 1, "y": 2, "z": -3,
        "kind": "power",
        "moveId": 465,
        "value": 2
      },
      {
        "cell": 1010141009,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": 3, "y": 1, "z": -4,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010141010,
        "name": "種子閃光：命中率+5",
        "energy": 3,
        "orbs": 36,
        "x": 2, "y": 2, "z": -4,
        "kind": "accuracy",
        "moveId": 465,
        "value": 5
      },
      {
        "cell": 1010141011,
        "name": "種子閃光：命中率+10",
        "energy": 5,
        "orbs": 60,
        "x": 1, "y": 3, "z": -4,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 465,
        "value": 10
      },
      {
        "cell": 1010141012,
        "name": "種子閃光：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": 3, "y": 2, "z": -5,
        "kind": "power",
        "moveId": 465,
        "value": 2
      },
      {
        "cell": 1010141013,
        "name": "種子閃光：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "x": 2, "y": 3, "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 465,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 465,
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
        "cell": 1010141014,
        "name": "效果絕佳時威力提升３",
        "energy": 10,
        "orbs": 120,
        "x": 1, "y": 4, "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13010403,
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
        "cell": 1010141015,
        "name": "種子閃光：下降機率提升１",
        "energy": 8,
        "orbs": 96,
        "x": 3, "y": 3, "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 465,
        "effect": {
          "id": 22010301,
          "statDropChanceMultiplier": 2,
          "notes": "下降機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。只提高種子閃光本身的追加效果：種子閃光的特防−2 40% → 80%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1010141016,
        "name": "種子閃光：攻擊時特防下降９",
        "energy": 9,
        "orbs": 108,
        "x": 2, "y": 4, "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 465,
        "effect": {
          "id": 18046409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 465,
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
          "notes": "等級 9 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1010141017,
        "name": "種子閃光：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": -2, "y": 1, "z": 1,
        "kind": "power",
        "moveId": 465,
        "value": 2
      },
      {
        "cell": 1010141018,
        "name": "特攻下降無效",
        "energy": 5,
        "orbs": 60,
        "x": -3, "y": 1, "z": 2,
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1010141019,
        "name": "種子閃光：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": -2, "y": 0, "z": 2,
        "kind": "power",
        "moveId": 465,
        "value": 2
      },
      {
        "cell": 1010141020,
        "name": "種子閃光：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": -3, "y": 0, "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 465,
        "value": 2
      },
      {
        "cell": 1010141021,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": -1, "z": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010141022,
        "name": "青草場地時攻擊招式威力↓２",
        "energy": 9,
        "orbs": 108,
        "x": -2, "y": -1, "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13021402,
          "notes": "當場地為青草場地時減輕受到招式攻擊時的傷害：只影響我方受到的傷害，引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1010141023,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "x": -3, "y": -1, "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1010141024,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "x": -1, "y": -2, "z": 3,
        "moveLevel": 3,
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
        "cell": 1010141025,
        "name": "傷藥：招式後招式次數回復３",
        "energy": 7,
        "orbs": 84,
        "x": -2, "y": -2, "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。這個招式是道具／訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010141026,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": -1, "z": -1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010141027,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "x": 3, "y": -2, "z": -1,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1010141028,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": -2, "z": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010141029,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": -2, "z": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010141030,
        "name": "青草場地時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "x": 3, "y": -3, "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ],
          "notes": "青草場地時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1010141031,
        "name": "這是我的一點謝意！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "x": 2, "y": -3, "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11014,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11014,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11014,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級 2 → 30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。這個招式是道具／訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010141032,
        "name": "依對手特攻降幅拍組招式威力↑",
        "energy": 10,
        "orbs": 120,
        "x": 1, "y": -3, "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012801,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16012801），對手特攻 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1010141033,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "x": 3, "y": -4, "z": 1,
        "moveLevel": 2,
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
        "cell": 1010141034,
        "name": "傷藥：我方中招後解除異常狀態９",
        "energy": 8,
        "orbs": 96,
        "x": 2, "y": -4, "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 17030909,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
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
              ]
            }
          ],
          "notes": "傷藥成功時解除受到回復的我方拍組的異常狀態；道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會解除受到該招式效果影響的我方拍組的異常狀態。"
      },
      {
        "cell": 1010141035,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": 2, "z": -1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010141036,
        "name": "命中率下降無效",
        "energy": 5,
        "orbs": 60,
        "x": -2, "y": 3, "z": -1,
        "kind": "passive",
        "effect": {
          "id": 18020601,
          "statImmune": [
            "acc"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "命中率不會降低。"
      },
      {
        "cell": 1010141037,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": 3, "z": -2,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010141038,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "x": -3, "y": 4, "z": -1,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010141039,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "x": -2, "y": 4, "z": -2,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010141040,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "x": -3, "y": 5, "z": -2,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010141041,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "x": -1, "y": 4, "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1010141042,
        "name": "甜甜香氣：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "x": -2, "y": 5, "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 230,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 230,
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
        "cell": 1010141043,
        "name": "寶可夢出招後特攻↑２",
        "energy": 8,
        "orbs": 96,
        "x": -3, "y": 6, "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18042902,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "「在寶可夢使出招式時」：甜甜香氣和種子閃光都會觸發，傷藥（道具招式）不算；30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會提高自己的特攻１階段。"
      },
      {
        "cell": 1010141044,
        "name": "依對手閃避率降幅拍組招式威力提升",
        "energy": 10,
        "orbs": 120,
        "x": -1, "y": 5, "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16013601,
          "power": [
            {
              "scope": "sync",
              "stat": "eva",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16013601），對手閃避率 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的閃避率降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1010141045,
        "name": "甜甜香氣：寶可夢出招後下次不消耗計量槽９",
        "energy": 10,
        "orbs": 120,
        "x": -2, "y": 6, "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 230,
        "effect": {
          "id": 17044109,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 230,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "「在寶可夢使出招式時」綁在這招，等級 9 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1010141046,
        "name": "依鳴驚人的感謝之草之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "x": 0, "y": 3, "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 91100,
        "value": 25
      },
      {
        "cell": 1010141047,
        "name": "依鳴驚人的感謝之草之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "x": 0, "y": -3, "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 91100,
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
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000377，PotentialLot 707006，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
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
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000377，PotentialLot 707006，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000377，PotentialLot 707006，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 special（Trainer 表 exclusivity 4、scoutMethod 1，特別服裝；PoMaTools meta.exclusivity 4）。體系 技巧型（Trainer.role 3）；Trainer 表沒有 EX 欄位，PoMaTools exRole -1，所以 exRole 為 null。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2022-09-15 取自 PoMaTools 的 _startDate（1663221600000，UTC 06:00），資料版本 brybry 遊戲資料表（2026-12-14 取得）。",
      "主題技能 tags／themeSkills 依 Trainer.teamSkill1Id～5Id 的 TeamSkill、TeamSkillEffect、TeamSkillGrowth（等級 4）逐筆查得，並與 PoMaTools 的 themes 數值核對一致。",
      "這組拍組有 EX 造型（Trainer.exScheduleId 與 PoMaTools features.ex = true），但沒有 EX 體系；引擎沒有 EX 造型欄位，不影響數值，只記在這裡。",
      "沒有超級進化、極巨化、太晶化、超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。 專屬幸運技能為塔專用潛能餅乾（PotentialItem 540000000377，PotentialLot 707006）三選一。",
      "寶可夢為謝米（天空形態）：Monster 對應的 MonsterBase 20049212 formId 40002，monster_form 查得形態名「天空形態」，寫進 name 和 mon。這組沒有形態切換機制。",
      "「傷藥」是道具招式（Move.user Pokemon、u3 = 2，group item，不耗計量槽），「這是我的一點謝意！」是訓練家招式（Move.user Trainer，消耗２條計量槽，group trainer）；兩者都只觸發 afterTrainer，綁在它們的石盤被動（招式次數回復）用 afterTrainer。",
      "估算：被動「依對手能力降幅威力↑」依對手七項能力的降幅合計，每階 +108% ÷ 42，最多 +108%；種子閃光降低特防的 40%、「寶可夢出招後特攻↑２」的 30% 是有機率的追加效果，引擎依「有機率的追加效果」設定（預設當作沒發生）。石盤「招式後招式計量槽增加３」40%、「招式後招式次數回復２／３」30%／40% 同理。「依對手特攻降幅拍組招式威力↑」「依對手閃避率降幅拍組招式威力提升」依官方效果資料 16012801、16013601 逐階計算。",
      "沒有模擬的被動／石盤：青草場地減傷、HP 回復量增加。解除異常狀態用引擎的 cure 表示。「特攻下降無效」「命中率下降無效」以 statImmune 表示，「灼傷無效」以 immune 表示。被動「下降機率提升１」和石盤「種子閃光：下降機率提升１」依「等級＋1」約定編成各 ×２，兩個都有時增加量相加（種子閃光降低特防 40% → 100%），是推測。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
