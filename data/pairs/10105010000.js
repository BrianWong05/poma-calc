/* 俐卡＆火伊布 — 來源：brybry 遊戲資料表（trainerId 10105010000，2026-12-14 取得，首次推出 2023-09-04）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10105010000",
    "releaseDate": "2023-09-04",
    "name": "俐卡＆火伊布",
    "short": "俐卡",
    "mon": "火伊布",
    "type": "fire",
    "weak": "ground",
    "role": "support",
    "rarity": 4,
    "category": "pokefair",
    "exRole": null,
    "tags": [
      "火",
      "我行我素",
      "鬥志昂揚",
      "帕希歐"
    ],
    "themeSkills": [
      {"tag": "火", "hp": 60},
      {"tag": "我行我素", "hp": 15},
      {"tag": "鬥志昂揚", "hp": 15},
      {"tag": "帕希歐", "hp": 13}
    ],
    "stats": {
      "hp": [
        95,
        164,
        230,
        494,
        550,
        606,
        774
      ],
      "atk": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "def": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spa": [
        7,
        21,
        33,
        88,
        100,
        112,
        148
      ],
      "spd": [
        14,
        44,
        71,
        181,
        205,
        229,
        301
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
        "id": 488,
        "name": "蓄能焰襲",
        "desc": "提高自己的速度１階段。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 1
          }
        ]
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
        "id": 204,
        "name": "撒嬌",
        "desc": "降低對手的攻擊２階段。",
        "group": "move",
        "type": "fairy",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -2
          }
        ]
      },
      {
        "id": 11050,
        "name": "我們也上吧！",
        "desc": "提高我方全體拍組的攻擊、防禦、特防和速度１階段。",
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
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 100300,
      "name": "燃起溫暖心意之火之衝擊",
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
        "id": 19022101,
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ],
        "notes": "「寶可夢首次使出變化招式時」：只有寶可夢的變化招式（撒嬌）算；要害攻擊Ｇ＋在引擎裡是 group item（當訓練家招式處理，只觸發 afterTrainer），不會觸發這個被動。"
      },
      {
        "id": 18099802,
        "name": "寶可夢首次使出變化招式時特防提升Ｇ２",
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的特防２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 2
              }
            ]
          }
        ],
        "notes": "同「寶可夢首次使出變化招式時場地招式計量槽加速」，要害攻擊Ｇ＋（group item）不會觸發。"
      },
      {
        "id": 17040201,
        "name": "無傷上場時挺住",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。",
        "notes": "在 HP 全滿狀態上場時變成挺住狀態：只影響我方生存，引擎沒有追蹤挺住狀態，未模擬。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1010501000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010501001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010501002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010501003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010501004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010501005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010501006,
        "x": 1, "y": 1, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010501007,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010501008,
        "x": 1, "y": 2, "z": -3,
        "name": "蓄能焰襲：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 488,
        "value": 4
      },
      {
        "cell": 1010501009,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010501010,
        "x": 2, "y": 2, "z": -4,
        "name": "蓄能焰襲：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 488,
        "value": 4
      },
      {
        "cell": 1010501011,
        "x": 1, "y": 3, "z": -4,
        "name": "蓄能焰襲：攻擊時賦予灼傷４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 488,
        "effect": {
          "id": 17061204,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 488,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "burn",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入灼傷狀態。"
      },
      {
        "cell": 1010501012,
        "x": 3, "y": 2, "z": -5,
        "name": "蓄能焰襲：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 488,
        "value": 4
      },
      {
        "cell": 1010501013,
        "x": 2, "y": 3, "z": -5,
        "name": "蓄能焰襲：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 488,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 488,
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
        "cell": 1010501014,
        "x": 1, "y": 4, "z": -5,
        "name": "攻擊時速度下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18049709,
          "triggers": [
            {
              "on": "afterAttackHit",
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
          "notes": "說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1010501015,
        "x": 3, "y": 3, "z": -6,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1010501016,
        "x": 2, "y": 4, "z": -6,
        "name": "火屬性防守",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 24010201,
          "notes": "可減輕受到特定屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到火屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1010501017,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010501018,
        "x": -3, "y": 0, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010501019,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010501020,
        "x": -2, "y": -1, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010501021,
        "x": -3, "y": -1, "z": 4,
        "name": "首次上場時特防提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18101301,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會提高我方全體拍組的特防１階段。"
      },
      {
        "cell": 1010501022,
        "x": -1, "y": -2, "z": 3,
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
        "cell": 1010501023,
        "x": -2, "y": -2, "z": 4,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010501024,
        "x": -3, "y": -2, "z": 5,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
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
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1010501025,
        "x": -1, "y": -3, "z": 4,
        "name": "首次拍組招式後場地招式計量槽加速",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1010501026,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010501027,
        "x": 2, "y": -3, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010501028,
        "x": 1, "y": -3, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010501029,
        "x": 3, "y": -4, "z": 1,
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
        "cell": 1010501030,
        "x": 2, "y": -4, "z": 2,
        "name": "蓄能焰襲：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 488,
        "value": 4
      },
      {
        "cell": 1010501031,
        "x": 1, "y": -4, "z": 3,
        "name": "蓄能焰襲：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 488,
        "value": 4
      },
      {
        "cell": 1010501032,
        "x": 3, "y": -5, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010501033,
        "x": 2, "y": -5, "z": 3,
        "name": "撒嬌：對手中招後賦予混亂２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": 17040702,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 204,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率讓對手混亂，依「有機率的追加效果」設定（預設當作沒發生）；撒嬌是變化招式，所以用 afterMove 而不是 afterAttackHit。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有３０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1010501034,
        "x": 1, "y": -5, "z": 4,
        "name": "寶可夢變化招式後ＨＰ回復Ｇ３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18092903,
          "notes": "機率回復我方全體拍組 HP（40%）：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "在寶可夢使出的變化招式成功時，有４０％的機率會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1010501035,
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
        "cell": 1010501036,
        "x": 2, "y": -6, "z": 4,
        "name": "撒嬌：招式後招式計量槽增加９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 204,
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
        "cell": 1010501037,
        "x": -2, "y": 2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010501038,
        "x": -1, "y": 2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010501039,
        "x": -3, "y": 3, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010501040,
        "x": -2, "y": 3, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010501041,
        "x": -1, "y": 3, "z": -2,
        "name": "晴天時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010202,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "sunny"
            }
          ],
          "notes": "晴天時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25%，官方效果資料 12010202 也是 +50%）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1010501042,
        "x": -3, "y": 4, "z": -1,
        "name": "首次上場時防禦提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18101201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的防禦１階段。"
      },
      {
        "cell": 1010501043,
        "x": -2, "y": 4, "z": -2,
        "name": "我們也上吧！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11050,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11050,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11050,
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
        "cell": 1010501044,
        "x": -1, "y": 4, "z": -3,
        "name": "晴天時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "日照強烈時寶可夢每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1010501045,
        "x": -3, "y": 5, "z": -2,
        "name": "拍組招式後附帶回復Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17043301,
          "notes": "拍組招式後讓我方全體附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1010501046,
        "x": 0, "y": 3, "z": -3,
        "name": "燃起溫暖心意之火之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100300,
        "value": 25
      },
      {
        "cell": 1010501047,
        "x": 0, "y": -3, "z": 3,
        "name": "燃起溫暖心意之火之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100300,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "ex11011109",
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
        "notes": "塔專用潛能餅乾（itemId 540000000442，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "ex17087201",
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
        "notes": "塔專用潛能餅乾（itemId 540000000442，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "ex17087303",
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
        "notes": "塔專用潛能餅乾（itemId 540000000442，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-09-04 核對 PoMaTools 的 _startDate（2023-09-04T06:00:00Z）。",
      "role／rarity 以 PoMaTools 為準：體系 support、沒有 EX 體系（exRole -1）、★4（Trainer 表 rarity 也是 4）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。沒有超級進化、極巨化、超覺醒資料。",
      "要害攻擊Ｇ＋（19083）和我們也上吧！（11050）在引擎裡是 group item／trainer，只會觸發 afterTrainer，所以掛在它們上面的石盤「招式後招式次數回復２」依規則用 afterTrainer 加 moveId；被動「寶可夢首次使出變化招式時…」只有撒嬌（204）會觸發。要害攻擊Ｇ＋不算寶可夢的變化招式：proto Move 表的 u3 在寶可夢招式都是 1，在訓練家招式和道具招式（包括 19083）都是 2，石盤上掛在 u3=2 招式、有寫使用者的格子都寫「訓練家」（見 FORMAT.md）；ScipocketEX 也把它當訓練家招式，トウコのケツ Wiki「リッカ＆ブースター」也只把「初Ｐ變化技」的兩個被動歸給撒嬌。所以維持不觸發。",
      "石盤有機率的效果（蓄能焰襲的灼傷 50%、撒嬌的混亂 30%、招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；「攻擊時速度下降９」說明沒有機率，編成 100%。",
      "晴天時招式計量槽加速２用 gaugeAccel（日照強烈時）表示，數值依階級 N×25％的既有算法，官方效果資料 12010202 也是 +50%。",
      "未編碼：被動「無傷上場時挺住」（引擎沒有追蹤挺住狀態）；石盤「火屬性防守」、「寶可夢變化招式後ＨＰ回復Ｇ３」、「晴天時ＨＰ回復１」、「拍組招式後附帶回復Ｇ」只影響我方 HP 或受到的傷害，不影響輸出。「灼傷無效」「解除妨害狀態」用引擎的 immune／cureFirst 表示。",
      "專屬幸運技能（塔專用潛能餅乾，itemId 540000000442，PotentialLot 707005）三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
