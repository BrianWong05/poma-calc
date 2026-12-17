/* 波琵＆巨鍛匠 — 來源：brybry 遊戲資料表（trainerId 10303000000，2026-12-14 取得，首次推出 2024-05-16）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10303000000",
    "releaseDate": "2024-05-16",
    "name": "波琵＆巨鍛匠",
    "short": "波琵（巨鍛匠）",
    "mon": "巨鍛匠",
    "type": "steel",
    "weak": "fire",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "鋼",
      "帕底亞",
      "四天王",
      "大小姐",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "鋼", "type": "steel", "atk": 30},
      {"tag": "帕底亞", "atk": 8},
      {"tag": "四天王", "atk": 8},
      {"tag": "大小姐", "atk": 9},
      {"tag": "我行我素", "atk": 9}
    ],
    "stats": {
      "hp": [
        98,
        169,
        235,
        499,
        555,
        611,
        779
      ],
      "atk": [
        19,
        81,
        141,
        372,
        420,
        468,
        612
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
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spd": [
        12,
        31,
        49,
        115,
        131,
        147,
        195
      ],
      "spe": [
        13,
        55,
        94,
        248,
        280,
        312,
        408
      ]
    },
    "moves": [
      {
        "id": 583,
        "name": "嬉鬧",
        "desc": "有１０％的機率會降低對手的攻擊１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "phys",
        "power": 111,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "target",
            "stat": "atk",
            "n": -1,
            "chance": 0.1
          }
        ],
        "notes": "10% 降低對手的攻擊，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 86,
        "name": "電磁波",
        "desc": "讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis"
          }
        ]
      },
      {
        "id": 6058,
        "name": "硬梆梆巨力錘",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時沒有追加效果。",
        "group": "buddy",
        "type": "steel",
        "cat": "phys",
        "power": 450,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "lockedUntilOwnMove": true,
        "notes": "開放條件「自己使出１次招式時」用 lockedUntilOwnMove 表示，封印條件為使出此招式時。沒有追加效果。"
      },
      {
        "id": 13030,
        "name": "我是很厲害的喔！",
        "desc": "提高自己的攻擊６階段。讓自己變成下次計量槽消耗０狀態。提高自己的下次物理招式威力增強１階段。",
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
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 104100,
      "name": "硬梆梆超強的喔之巨力錘",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "steel",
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
        "id": 18114309,
        "name": "對手中寶可夢變化招式時防禦下降２階段９",
        "desc": "當使出以對手為對象的寶可夢的變化招式時，會降低對手的防禦２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "requireHit": true,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -2
              }
            ]
          }
        ],
        "notes": "「以對手為對象的寶可夢變化招式」：這組只有電磁波（86）符合（妙技類同步招式是攻擊招式、訓練家招式不算寶可夢的招式）。"
      },
      {
        "id": 18051501,
        "name": "寶可夢招式及拍組招式擊中要害化",
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync"
      },
      {
        "id": 18020901,
        "name": "全種類下降無效",
        "desc": "所有的能力都不會降低。",
        "statImmune": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva",
          "crit"
        ],
        "notes": "對手的招式或被動造成這個效果時會擋下來。"
      }
    ],
    "saPassive": {
      "id": 32011401,
      "name": "打起精神來，沒什麼大不了",
      "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少２次。招式必定會命中。對手的攻擊不會擊中要害。",
      "sureHit": true,
      "triggers": [
        {
          "on": "afterTrainer",
          "firstForTrigger": true,
          "do": [
            {
              "op": "syncCd",
              "n": -2
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15013602 首次訓練家招式後計數加速２、13030101 必中化（sureHit）、21010101 擊中要害無效（只影響受到的傷害，未編碼）。"
    },
    "grid": [
      {
        "cell": 1030300000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030300001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030300002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1030300003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030300004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030300005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030300006,
        "x": 0, "y": 2, "z": -2,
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
        "cell": 1030300007,
        "x": 0, "y": 4, "z": -4,
        "name": "攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
          "notes": "說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1030300008,
        "x": -1, "y": 4, "z": -3,
        "name": "首次拍組招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
        "cell": 1030300009,
        "x": 0, "y": -2, "z": 2,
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
        "cell": 1030300010,
        "x": 0, "y": -4, "z": 4,
        "name": "對手中寶可夢變化招式時攻擊下降２階段９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18115309,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「以對手為對象的寶可夢變化招式」：這組只有電磁波（86）符合。"
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢的變化招式時，會降低對手的攻擊２階段。"
      },
      {
        "cell": 1030300011,
        "x": 1, "y": -4, "z": 3,
        "name": "拍組招式後賦予物理增強(２)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17065709,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1030300012,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1030300013,
        "x": 2, "y": 1, "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030300014,
        "x": 3, "y": 1, "z": -4,
        "name": "硬梆梆巨力錘：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6058,
        "value": 2
      },
      {
        "cell": 1030300015,
        "x": 1, "y": 2, "z": -3,
        "name": "硬梆梆巨力錘：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6058,
        "value": 2
      },
      {
        "cell": 1030300016,
        "x": 2, "y": 2, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030300017,
        "x": 3, "y": 2, "z": -5,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1030300018,
        "x": 1, "y": 3, "z": -4,
        "name": "電磁波：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 86,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 86,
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
        "cell": 1030300019,
        "x": 2, "y": 3, "z": -5,
        "name": "電磁波：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 86,
        "value": 10
      },
      {
        "cell": 1030300020,
        "x": 3, "y": 3, "z": -6,
        "name": "寶可夢出招後速度↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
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
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的速度１階段。"
      },
      {
        "cell": 1030300021,
        "x": 1, "y": 4, "z": -5,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在 HP 全滿狀態上場時變成挺住狀態：引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1030300022,
        "x": 2, "y": 4, "z": -6,
        "name": "硬梆梆超強的喔之巨力錘：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 104100,
        "value": 25
      },
      {
        "cell": 1030300023,
        "x": -1, "y": -1, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030300024,
        "x": -2, "y": -1, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1030300025,
        "x": -3, "y": -1, "z": 4,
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
        "cell": 1030300026,
        "x": -1, "y": -2, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030300027,
        "x": -2, "y": -2, "z": 4,
        "name": "硬梆梆巨力錘：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6058,
        "value": 2
      },
      {
        "cell": 1030300028,
        "x": -3, "y": -2, "z": 5,
        "name": "硬梆梆巨力錘：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6058,
        "value": 2
      },
      {
        "cell": 1030300029,
        "x": -1, "y": -3, "z": 4,
        "name": "硬梆梆巨力錘：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6058,
        "value": 2
      },
      {
        "cell": 1030300030,
        "x": -2, "y": -3, "z": 5,
        "name": "我是很厲害的喔！：招式後場地招式計量槽加速９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13030,
        "effect": {
          "id": 19023709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13030,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1030300031,
        "x": -3, "y": -3, "z": 6,
        "name": "我是很厲害的喔！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13030,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13030,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13030,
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
        "cell": 1030300032,
        "x": -1, "y": -4, "z": 5,
        "name": "依攻擊升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010601,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅拍組招式↑」既有的編碼：每提高 1 階攻擊，拍組招式威力 +16.7%，最多 +100%（攻擊 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1030300033,
        "x": -2, "y": -4, "z": 6,
        "name": "硬梆梆超強的喔之巨力錘：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 104100,
        "value": 25
      },
      {
        "cell": 1030300034,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030300035,
        "x": 3, "y": -2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030300036,
        "x": 2, "y": -2, "z": 0,
        "name": "嬉鬧：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 583,
        "value": 3
      },
      {
        "cell": 1030300037,
        "x": 1, "y": -2, "z": 1,
        "name": "嬉鬧：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 583,
        "value": 3
      },
      {
        "cell": 1030300038,
        "x": 3, "y": -3, "z": 0,
        "name": "嬉鬧：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 583,
        "value": 3
      },
      {
        "cell": 1030300039,
        "x": 2, "y": -3, "z": 1,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1030300040,
        "x": 1, "y": -3, "z": 2,
        "name": "上場時命中率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18090101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的命中率１階段。"
      },
      {
        "cell": 1030300041,
        "x": 3, "y": -4, "z": 1,
        "name": "硬梆梆巨力錘：寶可夢出招後下次不消耗計量槽９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 6058,
        "effect": {
          "id": 17044109,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 6058,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1030300042,
        "x": 2, "y": -4, "z": 2,
        "name": "寶可夢使出變化招式時招式計量槽增加２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12021502,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "gauge",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "只算寶可夢的變化招式；訓練家招式和道具不會觸發。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1030300043,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030300044,
        "x": -3, "y": 2, "z": 1,
        "name": "嬉鬧：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 583,
        "value": 3
      },
      {
        "cell": 1030300045,
        "x": -2, "y": 2, "z": 0,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030300046,
        "x": -1, "y": 2, "z": -1,
        "name": "嬉鬧：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 583,
        "value": 3
      },
      {
        "cell": 1030300047,
        "x": -3, "y": 3, "z": 0,
        "name": "嬉鬧：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 583,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 583,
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
        "cell": 1030300048,
        "x": -2, "y": 3, "z": -1,
        "name": "嬉鬧：效果絕佳時威力提升５",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 583,
        "effect": {
          "id": 13010405,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "superEffective",
              "moveId": 583
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1030300049,
        "x": -1, "y": 3, "z": -2,
        "name": "嬉鬧：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 583,
        "value": 10
      },
      {
        "cell": 1030300050,
        "x": -3, "y": 4, "z": -1,
        "name": "拍組招式後下次計量槽消耗０",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17043201,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1030300051,
        "x": -2, "y": 4, "z": -2,
        "name": "嬉鬧：對手麻痺時威力提升５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 583,
        "effect": {
          "id": 13011205,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "moveId": 583
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1030300052,
        "x": 0, "y": 3, "z": -3,
        "name": "硬梆梆超強的喔之巨力錘：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 104100,
        "value": 25
      },
      {
        "cell": 1030300053,
        "x": 0, "y": -3, "z": 3,
        "name": "硬梆梆超強的喔之巨力錘：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 104100,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 18114409,
        "name": "攻擊麻痺中的對手時防禦下降９",
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會降低對手的防禦１階段。",
        "key": "ex18114409",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "paralysis"
            },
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
        "notes": "專屬幸運技能（itemId 540000000045「波琵專用潛能餅乾１」，PotentialLot 60061，單一選項 100%）。說明沒有寫機率，編成 100%；條件是對手處於麻痺狀態。"
      },
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "ex13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000487，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（itemId 540000000487，PotentialLot 707004 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "ex17047302",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000487，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-05-16 核對 PoMaTools 的 _startDate（2024-05-16T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeP、EX 體系 sprint（與首次推出同日 2024-05-16 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。這組沒有形態變化。",
      "被動「寶可夢招式及拍組招式擊中要害化」用 alwaysCritScope: moveAndSync；「對手中寶可夢變化招式時防禦下降２階段」只有電磁波（86）符合，用 afterMove＋cat status；「全種類下降無效」用 statImmune。",
      "硬梆梆巨力錘（同步招式）開放條件「自己使出１次招式時」用 lockedUntilOwnMove 表示；沒有追加效果。「我是很厲害的喔！」的攻擊 +6、下次計量槽消耗０、下次物理招式威力增強 +1 全部編碼。",
      "超覺醒被動「打起精神來，沒什麼大不了」（TrainerSpecialAwaking 32011401，超覺醒 5 解鎖）：首次訓練家招式後計數 −2、必中已編碼；擊中要害無效只影響受到的傷害，未編碼。",
      "估算值：效果絕佳時威力提升５ +50%、對手麻痺時威力提升５ +50%（等級 × 10%，遊戲資料沒有倍率數字）；依攻擊升幅拍組招式↑每階 +16.7% 上限 +100%（引擎既有編碼）；有機率的效果（嬉鬧降低攻擊 10%、招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤「電磁波：命中率+10」「嬉鬧：命中率+10」（Ability.type 10）編成 kind accuracy；訓練家招式（我是很厲害的喔！）上的石盤依規則用 afterTrainer 加 moveId。",
      "未編碼（不影響輸出或引擎沒有對應機制）：無傷上場時挺住、沙暴無效（只影響我方受到的傷害／HP）；解除異常／妨害狀態與畏縮無效用 cureFirst／immune 表示。",
      "專屬幸運技能：PotentialItem 540000000045（PotentialLot 60061，波琵專用潛能餅乾１）為攻擊麻痺中的對手時防禦下降９（編成 100%，條件對手麻痺）；PotentialItem 540000000487（PotentialLot 707004）三選一為效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２。數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
