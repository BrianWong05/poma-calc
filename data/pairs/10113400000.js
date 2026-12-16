/* 阿蜜（禮服）＆鐵火輝夜 — 來源：brybry 遊戲資料表（trainerId 10113400000，2026-12-14 取得，首次推出 2021-11-18）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10113400000",
    "releaseDate": "2021-11-18",
    "name": "阿蜜（禮服）＆鐵火輝夜",
    "short": "阿蜜（禮服）",
    "mon": "鐵火輝夜",
    "type": "steel",
    "weak": "electric",
    "role": "support",
    "rarity": 5,
    "category": "special",
    "exRole": null,
    "tags": [
      "鋼",
      "城都",
      "寶可全能競技賽",
      "華麗大賽",
      "特別服裝"
    ],
    "themeSkills": [
      {"tag": "鋼", "hp": 60},
      {"tag": "城都", "hp": 13},
      {"tag": "寶可全能競技賽", "hp": 15},
      {"tag": "華麗大賽", "hp": 15},
      {"tag": "特別服裝", "hp": 15}
    ],
    "stats": {
      "hp": [
        101,
        172,
        238,
        502,
        558,
        614,
        782
      ],
      "atk": [
        12,
        26,
        38,
        93,
        105,
        117,
        153
      ],
      "def": [
        13,
        39,
        63,
        162,
        182,
        202,
        262
      ],
      "spa": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spd": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "spe": [
        9,
        40,
        70,
        191,
        215,
        239,
        311
      ]
    },
    "moves": [
      {
        "id": 71,
        "name": "吸取",
        "desc": "給予對手的傷害越多，自己的ＨＰ就回復得越多。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 19,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "notes": "依傷害回復ＨＰ不影響輸出，未模擬。"
      },
      {
        "id": 19111,
        "name": "慢性回復Ｇ",
        "desc": "讓我方全體拍組變成附帶回復狀態。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "notes": "「附帶回復狀態」是持續回復 HP，引擎沒有這個狀態，未編碼。"
      },
      {
        "id": 430,
        "name": "加農光炮",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "steel",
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
            "chance": 0.1
          }
        ]
      },
      {
        "id": 11134,
        "name": "銅牆鐵壁！",
        "desc": "提高我方全體拍組的特防３階段。提高我方全體拍組的擊中要害率１階段。",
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
            "stat": "spd",
            "n": 3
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
      "id": 85000,
      "name": "公主的心決不放棄之鋼之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "steel",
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
        "id": 18096101,
        "name": "上場時擊中要害率提升Ｇ1",
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 18096209,
        "name": "訓練家出招後特攻提升Ｇ9",
        "desc": "在訓練家使出招式時，會提高我方全體拍組的特攻１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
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
      {
        "id": 17042101,
        "name": "首次拍組招式後挺住Ｇ",
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成挺住狀態。",
        "notes": "首次使出拍組招式時讓我方全體拍組變成挺住狀態：引擎不模擬挺住，未編碼。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011340000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011340001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011340002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011340003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011340004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011340005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011340006,
        "x": 1, "y": 1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011340007,
        "x": 2, "y": 1, "z": -3,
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
        "cell": 1011340008,
        "x": 1, "y": 2, "z": -3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011340009,
        "x": 3, "y": 1, "z": -4,
        "name": "吸取：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 71,
        "value": 2
      },
      {
        "cell": 1011340010,
        "x": 2, "y": 2, "z": -4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011340011,
        "x": 1, "y": 3, "z": -4,
        "name": "吸取：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 71,
        "value": 2
      },
      {
        "cell": 1011340012,
        "x": 3, "y": 2, "z": -5,
        "name": "中毒無效",
        "energy": 6,
        "orbs": 72,
        "kind": "passive",
        "effect": {
          "id": 17010101,
          "immune": [
            "poison",
            "toxic"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1011340013,
        "x": 2, "y": 3, "z": -5,
        "name": "吸取：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 71,
        "value": 2
      },
      {
        "cell": 1011340014,
        "x": 1, "y": 4, "z": -5,
        "name": "吸取：招式後招式計量槽增加9",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 71,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 71,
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
        "cell": 1011340015,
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
        "cell": 1011340016,
        "x": 2, "y": 4, "z": -6,
        "name": "吸取：攻擊時特防下降４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 71,
        "effect": {
          "id": 18046404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 71,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的特防１階段。"
      },
      {
        "cell": 1011340017,
        "x": -2, "y": 0, "z": 2,
        "name": "吸取：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 71,
        "value": 2
      },
      {
        "cell": 1011340018,
        "x": -3, "y": 0, "z": 3,
        "name": "吸取：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 71,
        "value": 2
      },
      {
        "cell": 1011340019,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011340020,
        "x": -2, "y": -1, "z": 3,
        "name": "銅牆鐵壁！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 11134,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11134,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11134,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011340021,
        "x": -3, "y": -1, "z": 4,
        "name": "吸取：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 71,
        "value": 2
      },
      {
        "cell": 1011340022,
        "x": -1, "y": -2, "z": 3,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1011340023,
        "x": -2, "y": -2, "z": 4,
        "name": "危機時減輕特殊傷害2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13020902,
          "notes": "陷入危機時減輕受到特殊招式攻擊的傷害：只影響我方受到的傷害，引擎不模擬，未編碼。"
        },
        "encoded": false,
        "desc": "在陷入危機時，會減輕受到特殊招式攻擊時的傷害。"
      },
      {
        "cell": 1011340024,
        "x": -3, "y": -2, "z": 5,
        "name": "首次拍組招式後場地招式計量槽加速",
        "energy": 9,
        "orbs": 108,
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
        "cell": 1011340025,
        "x": -1, "y": -3, "z": 4,
        "name": "銅牆鐵壁！：招式後特攻提升Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11134,
        "effect": {
          "id": 18048601,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11134,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1011340026,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011340027,
        "x": 2, "y": -3, "z": 1,
        "name": "加農光炮：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1011340028,
        "x": 1, "y": -3, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011340029,
        "x": 3, "y": -4, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011340030,
        "x": 2, "y": -4, "z": 2,
        "name": "加農光炮：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 430,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 430,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011340031,
        "x": 1, "y": -4, "z": 3,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ]
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1011340032,
        "x": 3, "y": -5, "z": 2,
        "name": "加農光炮：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1011340033,
        "x": 2, "y": -5, "z": 3,
        "name": "加農光炮：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 430,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 430,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011340034,
        "x": 1, "y": -5, "z": 4,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1011340035,
        "x": 3, "y": -6, "z": 3,
        "name": "加農光炮：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1011340036,
        "x": 2, "y": -6, "z": 4,
        "name": "加農光炮：下降機率提升９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 430,
        "effect": {
          "id": 22010309,
          "statDropChanceMultiplier": 10,
          "notes": "下降機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０），這是推測。只提高加農光炮本身的追加效果：加農光炮的特防−1 10% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1011340037,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011340038,
        "x": -1, "y": 2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011340039,
        "x": -3, "y": 3, "z": 0,
        "name": "加農光炮：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1011340040,
        "x": -2, "y": 3, "z": -1,
        "name": "慢性回復Ｇ：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 19111,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19111,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19111,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011340041,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1011340042,
        "x": -3, "y": 4, "z": -1,
        "name": "加農光炮：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1011340043,
        "x": -2, "y": 4, "z": -2,
        "name": "擊中要害無效",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1011340044,
        "x": -1, "y": 4, "z": -3,
        "name": "被攻擊時ＨＰ回復Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11011102,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 6.25,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有３０％的機率會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1011340045,
        "x": -3, "y": 5, "z": -2,
        "name": "再次挺住２",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040402,
          "notes": "挺住的效果使 HP 剩下 1 時再次變成挺住狀態：引擎不模擬挺住，未編碼。"
        },
        "encoded": false,
        "desc": "除了特定情況之外，當挺住的效果使ＨＰ剩下１時，有３０％的機率會讓自己再次變成挺住狀態。"
      },
      {
        "cell": 1011340046,
        "x": 0, "y": 3, "z": -3,
        "name": "公主的心決不放棄之鋼之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 85000,
        "value": 25
      },
      {
        "cell": 1011340047,
        "x": 0, "y": -3, "z": 3,
        "name": "公主的心決不放棄之鋼之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 85000,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。",
        "key": "arcLucky11011109"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ1",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087201"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ3",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "sync",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "吸取「給予對手的傷害越多，自己的ＨＰ就回復得越多」不影響輸出，未模擬。",
      "慢性回復Ｇ「讓我方全體拍組變成附帶回復狀態」是持續回復 HP，引擎不模擬，沒有編碼任何效果（只消耗使用次數）；它在 Move 表是 Pokémon 招式、u3 = 2、不消耗計量槽，依 FORMAT.md 歸為道具類招式（group item，只會觸發 afterTrainer）。",
      "加農光炮「有 10% 機率降低對手特防」依「有機率的追加效果」設定（預設當作沒發生）。",
      "被動「首次拍組招式後挺住Ｇ」引擎不模擬挺住，未編碼。「訓練家出招後特攻提升Ｇ９」見被動說明：引擎把道具類招式也算成 afterTrainer。",
      "石盤未編碼：「沙暴無效」「危機時減輕特殊傷害２」「擊中要害無效」「再次挺住２」只影響我方受到的傷害或 HP，不影響輸出。「加農光炮：下降機率提升９」依「等級＋1」約定編成 ×１０（加農光炮降特防 10% → 100%），是推測。",
      "石盤「首次拍組招式後場地招式計量槽加速」編碼為首次使出拍組招式後讓我方場地計量槽加速（gaugeAccelField）。",
      "拍組招式「公主的心決不放棄之鋼之光線」沒有追加效果。遊戲資料沒有這組的超覺醒被動、超級進化或極巨化招式。",
      "專屬幸運技能：「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」（PotentialItem 540000000333，三選一，PotentialLot 707005）。",
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10113400000.json）核對：體系 support、EX 體系無（exRole −1）、★5、格子 48 格；PoMaTools 標記有 EX 立繪（hasEX），EX 立繪只記在這裡，沒有 EX 體系。首次推出日期核對 PoMaTools 的 _startDate（1637215200000 = 2021-11-18T06:00:00Z）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
