/* 瑪瓜＆龜足巨鎧 — 來源：brybry 遊戲資料表（trainerId 10254000001，2026-12-14 取得，首次推出 2025-06-23）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10254000001",
    "releaseDate": "2025-06-23",
    "name": "瑪瓜＆龜足巨鎧",
    "short": "瑪瓜",
    "mon": "龜足巨鎧",
    "type": "rock",
    "weak": "grass",
    "role": "support",
    "exRole": "tech",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "岩石",
      "伽勒爾",
      "道館館主",
      "太陽眼鏡"
    ],
    "themeSkills": [
      {
        "tag": "岩石",
        "hp": 60
      },
      {
        "tag": "伽勒爾",
        "hp": 13
      },
      {
        "tag": "道館館主",
        "hp": 13
      },
      {
        "tag": "太陽眼鏡",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        97,
        175,
        250,
        547,
        611,
        675,
        867
      ],
      "atk": [
        7,
        31,
        52,
        140,
        160,
        180,
        240
      ],
      "def": [
        18,
        58,
        94,
        237,
        269,
        301,
        397
      ],
      "spa": [
        6,
        24,
        42,
        108,
        120,
        132,
        168
      ],
      "spd": [
        18,
        58,
        94,
        237,
        269,
        301,
        397
      ],
      "spe": [
        13,
        56,
        95,
        260,
        296,
        332,
        440
      ]
    },
    "moves": [
      {
        "id": 317,
        "name": "岩石封鎖",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 39,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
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
        ],
        "notes": "傷藥是寶可夢的道具類招式（Move.user 為寶可夢、u3=2），綁在它身上的石盤效果用 afterTrainer 觸發。回復量用 healMaxHp 表示。"
      },
      {
        "id": 6138,
        "name": "巨岩鐵壁",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時提高我方全體拍組的防禦和特防２階段。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "steel",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 3,
        "target": "allyAll",
        "lockedUntilOwnMove": true,
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          },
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
        ],
        "notes": "【開放條件】自己使出１次招式時【封印條件】使出此招式時：以 lockedUntilOwnMove 表示。Move 表的使用次數為 3。"
      },
      {
        "id": 12549,
        "name": "讓我們堅若磐石吧！",
        "desc": "提高我方全體拍組的攻擊和特攻２階段。提高我方全體拍組的擊中要害率３階段。",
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
            "who": "allies",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 120600,
      "name": "堅硬粉碎之岩石衝擊",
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
        "id": 13083601,
        "name": "我方擊中要害時威力↑1",
        "desc": "我方的攻擊擊中對手要害時，會提高該我方拍組的攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "who": "allies",
            "value": 0.1,
            "cond": "crit"
          }
        ],
        "notes": "等級 1 → +10%（官方效果資料 13083601）；我方任一拍組的攻擊擊中要害時，提高該拍組的攻擊威力，寶可夢招式、拍組招式和極巨化招式都適用。"
      },
      {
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
        ]
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800102400,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102401,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800102402,
        "x": 0,
        "y": -1,
        "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102403,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800102404,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102405,
        "x": 0,
        "y": 1,
        "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800102406,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102407,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102408,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102409,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "岩石封鎖：命中率+5",
        "energy": 3,
        "orbs": 36,
        "kind": "accuracy",
        "moveId": 317,
        "value": 5
      },
      {
        "cell": 1800102410,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "岩石封鎖：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 317,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 317,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 2 → 40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800102411,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 317,
        "value": 4
      },
      {
        "cell": 1800102412,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 317,
        "value": 4
      },
      {
        "cell": 1800102413,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "岩石封鎖：攻擊時速度下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 317,
        "effect": {
          "id": 18049709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 317,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1800102414,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "岩石封鎖：攻擊時攻擊下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 317,
        "effect": {
          "id": 18048309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 317,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "對手的攻擊不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1800102415,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800102416,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18020901,
          "statImmune": [
            "atk",
            "def",
            "spa",
            "spd",
            "spe",
            "acc",
            "eva",
            "crit"
          ]
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1800102417,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1800102418,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800102419,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102420,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102421,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "傷藥：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800102422,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800102423,
        "x": -2,
        "y": -2,
        "z": 4,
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
        "cell": 1800102424,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "傷藥：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800102425,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "傷藥：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800102426,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102427,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102428,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102429,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800102430,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 317,
        "value": 4
      },
      {
        "cell": 1800102431,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 317,
        "value": 4
      },
      {
        "cell": 1800102432,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 317,
        "value": 4
      },
      {
        "cell": 1800102433,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "巨岩鐵壁：招式後招式計量槽增加4",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6138,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6138,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → 50% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800102434,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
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
        "cell": 1800102435,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800102436,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "拍組招式後ＨＰ中回復Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11010701,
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
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      },
      {
        "cell": 1800102437,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102438,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102439,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102440,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800102441,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "讓我們堅若磐石吧！：訓練家出招後特攻提升Ｇ9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12549,
        "effect": {
          "id": 18096209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12549,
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
        "desc": "在訓練家使出招式時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1800102442,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "讓我們堅若磐石吧！：訓練家出招後攻擊提升Ｇ9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12549,
        "effect": {
          "id": 18098009,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12549,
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
        "desc": "在訓練家使出招式時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1800102443,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "讓我們堅若磐石吧！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12549,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12549,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12549,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800102444,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "上場時下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17049501,
          "notes": "上場時讓自己變成下次傷害防禦狀態：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "上場時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1800102445,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "讓我們堅若磐石吧！：訓練家出招後賦予物理／特殊增強(１)Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12549,
        "effect": {
          "id": 17077209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12549,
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
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800102446,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "堅硬粉碎之 岩石衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120600,
        "value": 25
      },
      {
        "cell": 1800102447,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "堅硬粉碎之 岩石衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120600,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex17041601",
        "id": 17041601,
        "name": "無傷上場時附帶回復",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。",
        "notCounted": "附帶回復狀態：模擬器沒有這個狀態。",
        "notes": "拍組專用潛能餅乾（itemId 540000000127，PotentialLot 60143）。"
      },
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
        "notes": "塔專用潛能餅乾（itemId 540000000564，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000564，PotentialLot 707005 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000564，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 輔助型、EX體系 技術型（PoMaTools meta.role 2、exRole 3）。首次推出日期 2025-06-23 取自 PoMaTools 的 _startDate（1750658400000，UTC）。EX 立繪只有圖片，不影響計算。",
      "被動「我方擊中要害時威力↑1」依官方效果資料是 +10%；「擊中要害無效」只影響我方受到的攻擊，未模擬。",
      "巨岩鐵壁（同步招式）的開放條件「自己使出１次招式時」以 lockedUntilOwnMove 表示（使出寶可夢招式或訓練家招式後開放，使出後再度封印）。",
      "石盤「沙暴無效」「上場時下次傷害防禦」只影響我方受到的傷害，「傷藥：ＨＰ回復招式回復量增加」只影響 HP，都不影響輸出，未編碼，石盤保留原始說明。",
      "石盤有機率的效果（岩石封鎖：招式後招式計量槽增加３ 40%、傷藥：招式後招式次數回復２ 30%、巨岩鐵壁：招式後招式計量槽增加４ 50%、讓我們堅若磐石吧！：招式後招式次數回復２ 30%）依設定「有機率的追加效果」當作沒發生或發生。",
      "專屬幸運技能：拍組專用潛能餅乾（PotentialLot 60143）為「無傷上場時附帶回復」，不影響輸出；塔專用潛能餅乾（PotentialLot 707005）三選一為被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
