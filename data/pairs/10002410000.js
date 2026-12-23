/* 琴音（隊員）＆小小象 — 來源：brybry 遊戲資料表（trainerId 10002410000，2026-12-14 取得，首次推出 2023-04-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10002410000",
    "releaseDate": "2023-04-15",
    "name": "琴音（隊員）＆小小象",
    "short": "琴音（隊員・小小象）",
    "mon": "小小象",
    "type": "ground",
    "weak": "water",
    "role": "support",
    "exRole": null,
    "rarity": 5,
    "category": "special",
    "tags": [
      "地面",
      "城都",
      "特別服裝",
      "雙馬尾",
      "寶可全能競技賽"
    ],
    "themeSkills": [
      {"tag": "地面", "hp": 60},
      {"tag": "城都", "hp": 13},
      {"tag": "特別服裝", "hp": 15},
      {"tag": "雙馬尾", "hp": 15},
      {"tag": "寶可全能競技賽", "hp": 15}
    ],
    "stats": {
      "hp": [
        117,
        202,
        283,
        602,
        670,
        738,
        942
      ],
      "atk": [
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "def": [
        18,
        57,
        93,
        236,
        268,
        300,
        396
      ],
      "spa": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spd": [
        12,
        49,
        85,
        228,
        256,
        284,
        368
      ],
      "spe": [
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ]
    },
    "moves": [
      {
        "id": 189,
        "name": "擲泥",
        "desc": "降低對手的命中率１階段。",
        "group": "move",
        "type": "ground",
        "cat": "spec",
        "power": 13,
        "acc": 90,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1
          }
        ]
      },
      {
        "id": 19001,
        "name": "迷你傷藥Ｇ",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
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
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          }
        ]
      },
      {
        "id": 89,
        "name": "地震",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 10028,
        "name": "開始潛入！",
        "desc": "提高我方全體拍組的攻擊１階段。提高我方全體拍組的防禦３階段。讓自己的抗性變成與最後受到的攻擊屬性相同。",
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
            "stat": "atk",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 3
          }
        ],
        "notes": "「讓自己的抗性變成與最後受到的攻擊屬性相同」引擎不模擬（沒有受到攻擊的屬性紀錄），未編碼。"
      }
    ],
    "sync": {
      "id": 96900,
      "name": "萌萌騙騙之地面衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ground",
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
        "id": 17062601,
        "name": "首次攻擊時地面屬性抵抗↓",
        "desc": "首次使出招式攻擊成功時，會降低對手的地面屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "ground",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 17061009,
        "name": "拍組招式後賦予至多一次物理增強(１)Ｇ９",
        "desc": "使出拍組招式後，會提高我方全體拍組的下次物理招式威力增強１階段。此效果在對戰中僅會發揮１次。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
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
        "notes": "「此效果在對戰中僅會發揮１次」以首次拍組招式表示。"
      },
      {
        "id": 18099609,
        "name": "被攻擊時攻擊提升Ｇ９",
        "desc": "受到招式攻擊時，會提高我方全體拍組的攻擊１階段。",
        "triggers": [
          {
            "on": "hitByMove",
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000241000,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "x": 1, "y": 0, "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000241001,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "x": 1, "y": -1, "z": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000241002,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "x": 0, "y": -1, "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000241003,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "x": -1, "y": 0, "z": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000241004,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "x": -1, "y": 1, "z": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000241005,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "x": 0, "y": 1, "z": -1,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000241006,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": 1, "z": -2,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000241007,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": 1, "z": -3,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000241008,
        "name": "擲泥：命中率+5",
        "energy": 3,
        "orbs": 36,
        "x": 1, "y": 2, "z": -3,
        "kind": "accuracy",
        "moveId": 189,
        "value": 5
      },
      {
        "cell": 1000241009,
        "name": "擲泥：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": 3, "y": 1, "z": -4,
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1000241010,
        "name": "擲泥：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "x": 2, "y": 2, "z": -4,
        "kind": "passive",
        "moveId": 189,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 189,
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
        "cell": 1000241011,
        "name": "擲泥：命中率+5",
        "energy": 3,
        "orbs": 36,
        "x": 1, "y": 3, "z": -4,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 189,
        "value": 5
      },
      {
        "cell": 1000241012,
        "name": "擲泥：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": 3, "y": 2, "z": -5,
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1000241013,
        "name": "沙暴時閃避率提升",
        "energy": 9,
        "orbs": 108,
        "x": 2, "y": 3, "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18050101,
          "notes": "沙暴時提高自己的閃避率１階段：還沒有在遊戲裡確認算不算一次能力提高（allyStatUp），未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為沙暴時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1000241014,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "x": 1, "y": 4, "z": -5,
        "moveLevel": 3,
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
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發，回復最大 HP 的 40%。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1000241015,
        "name": "沙暴時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "x": 3, "y": 3, "z": -6,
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
        "cell": 1000241016,
        "name": "寶可夢出招後要害率↑Ｇ９",
        "energy": 10,
        "orbs": 120,
        "x": 2, "y": 4, "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18043109,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "等級 9 沒有機率字樣，編成 100%；「寶可夢使出招式時」以 afterMove 表示（訓練家招式不算）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1000241017,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": -2, "y": 0, "z": 2,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000241018,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "x": -3, "y": 0, "z": 3,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1000241019,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": -1, "z": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000241020,
        "name": "擲泥：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": -2, "y": -1, "z": 3,
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1000241021,
        "name": "迷你傷藥Ｇ：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "x": -3, "y": -1, "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19001,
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
        "cell": 1000241022,
        "name": "擲泥：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": -1, "y": -2, "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1000241023,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "x": -2, "y": -2, "z": 4,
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
        "cell": 1000241024,
        "name": "迷你傷藥Ｇ：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "x": -3, "y": -2, "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19001,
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
        "cell": 1000241025,
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "x": -1, "y": -3, "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1000241026,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": -2, "z": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000241027,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": -3, "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000241028,
        "name": "地震：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": 1, "y": -3, "z": 2,
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1000241029,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "x": 3, "y": -4, "z": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000241030,
        "name": "地震：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": 2, "y": -4, "z": 2,
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1000241031,
        "name": "地震：攻擊時速度下降９",
        "energy": 9,
        "orbs": 108,
        "x": 1, "y": -4, "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 89,
        "effect": {
          "id": 18049709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 89,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "等級 9 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1000241032,
        "name": "地震：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": 3, "y": -5, "z": 2,
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1000241033,
        "name": "地震：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "x": 2, "y": -5, "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 89,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 89,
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
        "cell": 1000241034,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "x": 1, "y": -5, "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1000241035,
        "name": "開始潛入！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "x": 3, "y": -6, "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10028,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10028,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10028,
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
        "cell": 1000241036,
        "name": "首次上場時特防提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "x": 2, "y": -6, "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18101302,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的特防２階段。"
      },
      {
        "cell": 1000241037,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "x": -2, "y": 2, "z": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000241038,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": 2, "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000241039,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "x": -3, "y": 3, "z": 0,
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
        "cell": 1000241040,
        "name": "地震：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": -2, "y": 3, "z": -1,
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1000241041,
        "name": "地震：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": -1, "y": 3, "z": -2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1000241042,
        "name": "被攻擊時下次不消耗計量槽２",
        "energy": 7,
        "orbs": 84,
        "x": -3, "y": 4, "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17044602,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有３０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1000241043,
        "name": "減輕物理傷害２",
        "energy": 8,
        "orbs": 96,
        "x": -2, "y": 4, "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13020102,
          "notes": "減輕受到物理招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1000241044,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "x": -1, "y": 4, "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "首次使出拍組招式時讓自己變成下次傷害防禦狀態：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1000241045,
        "name": "開始潛入！：招式後攻擊提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "x": -3, "y": 5, "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10028,
        "effect": {
          "id": 18045701,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10028,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "開始潛入！是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1000241046,
        "name": "萌萌騙騙之地面衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "x": 0, "y": 3, "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 96900,
        "value": 25
      },
      {
        "cell": 1000241047,
        "name": "萌萌騙騙之地面衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "x": 0, "y": -3, "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 96900,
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
        "notes": "塔專用潛能餅乾（itemId 540000000412，PotentialLot 707005，三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000412，PotentialLot 707005，三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000412，PotentialLot 707005，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 special（Trainer 表 exclusivity 4、scoutMethod 1，特別服裝；PoMaTools meta.exclusivity 4）。體系 輔助型（Trainer.role 2、PoMaTools meta.role 2）；PoMaTools exRole -1，所以 exRole 為 null。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2023-04-15 取自 PoMaTools 的 _startDate（1681538400000，UTC 06:00），資料版本 brybry 遊戲資料表（2026-12-14 取得）。",
      "主題技能 tags／themeSkills 依 Trainer.teamSkill1Id～5Id 的 TeamSkill、TeamSkillEffect、TeamSkillGrowth（等級 4）逐筆查得，並與 PoMaTools 的 themes 數值核對一致。「地面」主題是 HP（effect 40010001），沒有屬性攻擊加成。",
      "這組拍組有 EX 造型（Trainer.exScheduleId 與 PoMaTools features.ex = true），但沒有 EX 體系；引擎沒有 EX 造型欄位，不影響數值，只記在這裡。同訓練家另有 10002410001 琴音（隊員）＆瑪力露（BP大師），所以 short 加上寶可夢名區分。",
      "沒有超級進化、極巨化、太晶化、超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。專屬幸運技能為塔專用潛能餅乾（PotentialItem 540000000412，PotentialLot 707005）三選一。",
      "迷你傷藥Ｇ在 Move 表是 user=Pokemon、u3=2、不消耗計量槽（類物品），編成 group \"item\"，引擎當訓練家招式（觸發 afterTrainer）；回復量約最大ＨＰ的２０％，用 healMaxHp 表示。開始潛入！是訓練家招式（group trainer）。",
      "開始潛入！「讓自己的抗性變成與最後受到的攻擊屬性相同」引擎沒有對應機制，未編碼。",
      "石盤「招式後招式計量槽增加３」是 40％ 機率、「招式後招式次數回復２」是 30％ 機率，都屬於有機率的追加效果，引擎依「有機率的追加效果」設定（預設當作沒發生）。",
      "沒有模擬的石盤被動：沙暴無效、擊中要害無效、減輕物理傷害、首次拍組招式後下次傷害防禦、ＨＰ回復招式回復量增加１（迷你傷藥Ｇ），都只影響我方受到的傷害或 HP 量，不影響輸出。沙暴時閃避率提升也還沒有編碼（見那一格的說明）。",
      "擲泥的 Move.power 為 13（表裡的原始值，等級 1），降低對手命中率的效果照 desc 編成 100%（desc 沒有機率字樣）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
