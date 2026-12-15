/* 南廈＆始祖大鳥 — 來源：brybry 遊戲資料表（trainerId 10109000000，2026-12-14 取得，首次推出 2021-06-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10109000000",
    "releaseDate": "2021-06-30",
    "name": "南廈＆始祖大鳥",
    "short": "南廈",
    "mon": "始祖大鳥",
    "type": "rock",
    "weak": "ice",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "岩石",
      "合眾",
      "對戰設施的強者",
      "組隊對戰"
    ],
    "themeSkills": [
      {"tag": "岩石", "type": "rock", "atk": 30},
      {"tag": "合眾", "atk": 8},
      {"tag": "對戰設施的強者", "atk": 8},
      {"tag": "組隊對戰", "atk": 9}
    ],
    "stats": {
      "hp": [
        86,
        164,
        239,
        536,
        600,
        664,
        856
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
        12,
        27,
        42,
        97,
        109,
        121,
        157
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
        12,
        27,
        42,
        97,
        109,
        121,
        157
      ],
      "spe": [
        19,
        68,
        113,
        300,
        340,
        380,
        500
      ]
    },
    "moves": [
      {
        "id": 444,
        "name": "尖石攻擊",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 100,
        "acc": 80,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 19082,
        "name": "要害攻擊＋",
        "desc": "提高自己的擊中要害率２階段。",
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
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 157,
        "name": "岩崩",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 105,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 11090,
        "name": "全速前進！",
        "desc": "提高自己的攻擊６階段。提高自己的命中率２階段。降低自己的防禦１階段。讓自己變成下次傷害防禦狀態。（在下次傷害防禦狀態時，會讓受到的攻擊的傷害變成０，讓拍組招式等部分攻擊的傷害減半。　發揮效果後，便會解除此狀態。）當天氣為沙暴時，會讓自己發動拍組招式所需的行動數減少１次。",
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
            "n": 6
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
            "stat": "def",
            "n": -1
          },
          {
            "op": "note",
            "text": "自己變成下次傷害防禦狀態（未模擬）"
          },
          {
            "op": "syncCd",
            "n": -1,
            "if": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 81600,
      "name": "朝勝利狂奔之尖石攻擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "rock",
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
        "id": 23010505,
        "name": "ＨＰ一半以上時攻擊提升５",
        "desc": "在自己的ＨＰ剩下一半以上時，攻擊會變成１．５倍。",
        "statMultiplier": {
          "stat": "atk",
          "cond": "hpAtLeastHalf",
          "value": 1.5,
          "label": "ＨＰ一半以上時攻擊"
        },
        "notes": "「在自己的ＨＰ剩下一半以上時，攻擊會變成１．５倍」以 statMultiplier（條件：HP 50% 以上）表示，乘在加總後的攻擊上；看的是實際的 HP。"
      },
      {
        "id": 13015603,
        "name": "沙暴無效＆威力提升３",
        "desc": "當天氣為沙暴時，會提高招式的威力。不會受到沙暴所造成的傷害。",
        "power": [
          {
            "scope": "move",
            "value": 0.3,
            "cond": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ],
        "notes": "沙暴時招式威力 +30%（等級 3 → 通用規則：等級 × 10%，遊戲資料沒有倍率數字）；沙暴無效只影響受到的傷害，未編碼。"
      },
      {
        "id": 13014505,
        "name": "計量槽消耗增加威力提升５",
        "desc": "使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力。",
        "gaugeCostDown": -1,
        "power": [
          {
            "scope": "move",
            "value": 0.5
          }
        ],
        "notes": "「使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力」：多用的計量槽以 gaugeCostDown: −1 表示（只算攻擊招式）。威力等級 5 → +50%，只算寶可夢招式；遊戲資料沒有倍率數字，和 PoMaTools 的數值一致。"
      }
    ],
    "saPassive": {
      "id": 32012501,
      "name": "白色的地下鐵總管",
      "desc": "當天氣為沙暴時，會提高拍組招式的威力。使出招式攻擊成功時，會回復自己的ＨＰ。使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。",
      "power": [
        {
          "scope": "sync",
          "value": 0.5,
          "cond": {
            "k": "weather",
            "key": "sandstorm"
          }
        }
      ],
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
      "notes": "PassiveSkillChild：16011805 沙暴時拍組招式提升５（+50%，通用規則：等級 × 10%）、12021909 命中時招式計量槽增加９（afterAttackHit 計量槽 +1；南廈的招式都不是連續攻擊，每次行動只算一次）、11013909 攻擊時ＨＰ回復９（HP 回復不影響輸出，未編碼）。"
    },
    "grid": [
      {
        "cell": 1010900000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010900001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010900002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010900003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010900004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010900005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010900006,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010900007,
        "x": 2, "y": 1, "z": -3,
        "name": "尖石攻擊：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 444,
        "value": 3
      },
      {
        "cell": 1010900008,
        "x": 3, "y": 1, "z": -4,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1010900009,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010900010,
        "x": 2, "y": 2, "z": -4,
        "name": "尖石攻擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 444,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 444,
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
        "cell": 1010900011,
        "x": 3, "y": 2, "z": -5,
        "name": "尖石攻擊：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 444,
        "value": 3
      },
      {
        "cell": 1010900012,
        "x": 1, "y": 3, "z": -4,
        "name": "尖石攻擊：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 444,
        "value": 3
      },
      {
        "cell": 1010900013,
        "x": 2, "y": 3, "z": -5,
        "name": "尖石攻擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 444,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 444,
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
        "cell": 1010900014,
        "x": 3, "y": 3, "z": -6,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11010104,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 40
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1010900015,
        "x": 1, "y": 4, "z": -5,
        "name": "無傷時威力提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13015401,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "unscathed"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%），條件是 HP 全滿。"
        },
        "encoded": true,
        "desc": "在ＨＰ全滿時，會提高招式的威力。"
      },
      {
        "cell": 1010900016,
        "x": 2, "y": 4, "z": -6,
        "name": "尖石攻擊：擊中要害時威力提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 444,
        "effect": {
          "id": 13010602,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "crit",
              "moveId": 444
            }
          ],
          "notes": "擊中要害時威力提升２：+20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1010900017,
        "x": -1, "y": -1, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010900018,
        "x": -2, "y": -1, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010900019,
        "x": -3, "y": -1, "z": 4,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1010900020,
        "x": -1, "y": -2, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010900021,
        "x": -2, "y": -2, "z": 4,
        "name": "尖石攻擊：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 444,
        "value": 3
      },
      {
        "cell": 1010900022,
        "x": -3, "y": -2, "z": 5,
        "name": "尖石攻擊：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 444,
        "value": 3
      },
      {
        "cell": 1010900023,
        "x": -1, "y": -3, "z": 4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010900024,
        "x": -2, "y": -3, "z": 5,
        "name": "全速前進！：招式後招式計量槽增加９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11090,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11090,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "等級 9 的「招式後招式計量槽增加」說明沒有寫機率，編成 100%。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010900025,
        "x": -3, "y": -3, "z": 6,
        "name": "沙暴時招式計量槽加速２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "沙暴時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1010900026,
        "x": -1, "y": -4, "z": 5,
        "name": "沙暴時拍組招式提升５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011805,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，會提高拍組招式的威力。"
      },
      {
        "cell": 1010900027,
        "x": -2, "y": -4, "z": 6,
        "name": "首次拍組招式後變成沙暴",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19021301,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "sandstorm",
                  "ex": false
                }
              ]
            }
          ],
          "notes": "首次使出拍組招式時把天氣變成沙暴（afterSync + first）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將天氣變成沙暴。"
      },
      {
        "cell": 1010900028,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010900029,
        "x": 3, "y": -2, "z": -1,
        "name": "岩崩：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 157,
        "value": 3
      },
      {
        "cell": 1010900030,
        "x": 2, "y": -2, "z": 0,
        "name": "岩崩：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 157,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 157,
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
        "cell": 1010900031,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010900032,
        "x": 3, "y": -3, "z": 0,
        "name": "岩崩：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 157,
        "value": 3
      },
      {
        "cell": 1010900033,
        "x": 2, "y": -3, "z": 1,
        "name": "岩崩：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 157,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 157,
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
        "cell": 1010900034,
        "x": 1, "y": -3, "z": 2,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1010900035,
        "x": 3, "y": -4, "z": 1,
        "name": "岩崩：妨害機率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 157,
        "effect": {
          "id": 22010201,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "moveId": 157,
          "notes": "妨害機率提升１：成功率倍率 ＝ 階級＋１（１階 ×２），沿用引擎和其他拍組石盤的讀法；遊戲資料沒有直接寫倍率，這是比照既有編碼的推測。只作用在「狀態」類追加效果（岩崩的畏縮）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1010900036,
        "x": 2, "y": -4, "z": 2,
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
        "cell": 1010900037,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010900038,
        "x": -3, "y": 2, "z": 1,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1010900039,
        "x": -2, "y": 2, "z": 0,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010900040,
        "x": -1, "y": 2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010900041,
        "x": -3, "y": 3, "z": 0,
        "name": "岩崩：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 157,
        "value": 3
      },
      {
        "cell": 1010900042,
        "x": -2, "y": 3, "z": -1,
        "name": "要害攻擊＋：招式後招式次數回復３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010900043,
        "x": -1, "y": 3, "z": -2,
        "name": "沙暴時全種類下降無效",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18021001,
          "statImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
          "immuneIf": { "k": "weather", "key": "sandstorm" }
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，所有的能力都不會降低。"
      },
      {
        "cell": 1010900044,
        "x": -3, "y": 4, "z": -1,
        "name": "首次上場時計數加速１",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010101,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1010900045,
        "x": -2, "y": 4, "z": -2,
        "name": "必中化",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13030101,
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1010900046,
        "x": 0, "y": 3, "z": -3,
        "name": "朝勝利狂奔之尖石攻擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 81600,
        "value": 25
      },
      {
        "cell": 1010900047,
        "x": 0, "y": -3, "z": 3,
        "name": "朝勝利狂奔之尖石攻擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 81600,
        "value": 25
      },
      {
        "cell": 1010900048,
        "x": 0, "y": 2, "z": -2,
        "name": "全速前進！：招式後附帶回復９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11090,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1010900049,
        "x": 0, "y": 4, "z": -4,
        "name": "擊中要害無效",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1010900050,
        "x": -1, "y": 4, "z": -3,
        "name": "攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18040709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "等級 9 的「攻擊時…」說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1010900051,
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
        "cell": 1010900052,
        "x": 0, "y": -4, "z": 4,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "「首次使出拍組招式時，讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1010900053,
        "x": 1, "y": -4, "z": 3,
        "name": "全速前進！：招式後賦予物理增強(２)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 11090,
        "effect": {
          "id": 17060309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11090,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "９ → 機率 100%。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次物理招式威力增強２階段。"
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "arcLucky13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "arcLucky13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ]
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "arcLucky17047302",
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
        ]
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2021-06-30 取自 PoMaTools 的 _startDate（UTC，2021-06-30T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準（體系 strikeP、EX 體系 support、★5）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪，立繪不影響計算。",
      "招式：要害攻擊＋（Move.user 為寶可夢、u3=2，沒有計量槽消耗）是道具招式，全速前進！是訓練家招式；掛在它們上的石盤被動依規則用 afterTrainer 加 moveId。全速前進！的「下次傷害防禦狀態」只影響受到的傷害，只記在紀錄裡；沙暴時拍組倒數 −1 用 if weather sandstorm 判斷。",
      "被動「ＨＰ一半以上時攻擊提升５」：攻擊×１．５以 statMultiplier（條件 hpAtLeastHalf）表示；「沙暴無效＆威力提升３」只編碼沙暴時威力 +30%，沙暴無效未編碼。",
      "被動「計量槽消耗增加威力提升５」：威力 +50%、攻擊招式多用 1 條計量槽（gaugeCostDown −1）；倍率和 PoMaTools 一致，遊戲資料沒有數字。",
      "估算值：沙暴時威力提升３、沙暴時拍組招式提升５、擊中要害時威力提升２、無傷時威力提升１等百分比依通用規則等級 × 10%（遊戲資料沒有倍率數字）；妨害機率提升１沿用既有「等級＋1」約定（×２，推測）；機率類被動（招式後招式計量槽增加３ 40%、招式後招式次數回復３ 40%）依進階設定「有機率的追加效果」處理（預設當作沒發生）。",
      "石盤「首次拍組招式後變成沙暴」以 afterSync + first 編碼，在第一次拍組招式之後才變成沙暴。",
      "未編碼（只影響我方 HP／受到的傷害，或引擎沒有對應機制）：招式後附帶回復９、擊中要害無效、首次拍組招式後下次傷害防禦、攻擊時ＨＰ回復９。",
      "「效果絕佳時威力提升５」「擊中要害時威力提升３」的百分比依通用規則等級 × 10%，遊戲資料沒有直接寫數字。專屬幸運技能來自 PotentialLot 707004 三選一（itemId 540000000311）。",
      "沒有超級進化、極巨化、太晶化等形態資料（PoMaTools features 全為 false）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
