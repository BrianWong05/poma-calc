/* 妮莫＆巴布土撥 — 來源：brybry 遊戲資料表（trainerId 10289000000，2026-12-14 取得，首次推出 2023-08-08）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10289000000",
    "releaseDate": "2023-08-08",
    "name": "妮莫＆巴布土撥",
    "short": "妮莫",
    "mon": "巴布土撥",
    "type": "electric",
    "weak": "psychic",
    "role": "sprint",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "field",
    "tags": [
      "電",
      "帕底亞",
      "勁敵",
      "冠軍",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "電", "type": "electric", "atk": 24, "spe": 24},
      {"tag": "帕底亞", "atk": 4, "spe": 7},
      {"tag": "勁敵", "atk": 4, "spe": 7},
      {"tag": "冠軍", "atk": 4, "spe": 7},
      {"tag": "鬥志昂揚", "atk": 5, "spe": 8}
    ],
    "stats": {
      "hp": [
        98,
        171,
        240,
        515,
        575,
        635,
        815
      ],
      "atk": [
        24,
        84,
        141,
        372,
        420,
        468,
        612
      ],
      "def": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spa": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        10,
        30,
        48,
        125,
        141,
        157,
        205
      ],
      "spe": [
        16,
        75,
        132,
        352,
        400,
        448,
        592
      ]
    },
    "moves": [
      {
        "id": 9,
        "name": "雷電拳",
        "desc": "有１０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "phys",
        "power": 47,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.1
          }
        ],
        "notes": "10% 麻痺，依「有機率的追加效果」設定（預設當作沒發生）；石盤「雷電拳：異常機率提升９」會讓機率變成 100%。"
      },
      {
        "id": 19058,
        "name": "ＥＸ速度強化",
        "desc": "提高自己的速度６階段。",
        "group": "item",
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
            "stat": "spe",
            "n": 6
          }
        ]
      },
      {
        "id": 6024,
        "name": "電光雙擊・迅",
        "desc": "【開放條件】自己的速度處於提高狀態時【封印條件】自己的速度未處於提高狀態時自己的速度提高得越多，威力就越大。讓我方全體拍組變成下次計量槽消耗０狀態。",
        "group": "buddy",
        "type": "electric",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 0,
        "uses": 1,
        "target": "opp1",
        "onHit": [
          {
            "op": "freeNext",
            "who": "allies"
          }
        ],
        "requiresRaisedStat": "spe",
        "powerBySpeedStage": true,
        "statStageTable": [1, 1.5, 2, 2.5, 3, 3.5, 4],
        "notes": "開放條件「自己的速度處於提高狀態時」、封印條件「自己的速度未處於提高狀態時」用 requiresRaisedStat: spe 表示（速度提高中才能用）。「自己的速度提高得越多，威力就越大」遊戲資料沒有倍率數字，照 PoMaTools 的公式（使用者 2026-12-20 在 PoMaTools 核對；PasioNavi 沒有這招的數字）：速度每提高 1 階威力 +50%（+6 階 ×4，statStageTable）。Move 標籤 QuickMove（快攻），這組沒有快攻類被動。"
      },
      {
        "id": 12890,
        "name": "使出全力對戰吧！",
        "desc": "我方發動拍組招式所需的行動數會減少２次。提高我方的攻擊２階段。讓我方變成附帶回復狀態。讓我方變成下次傷害防禦狀態。讓我方變成挺住狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 2
          }
        ],
        "notes": "「讓我方變成附帶回復狀態」「下次傷害防禦狀態」「挺住狀態」只影響我方 HP／受到的傷害，不影響輸出，未編碼。"
      }
    ],
    "sync": {
      "id": 98200,
      "name": "越來越成熟之電光雙擊",
      "desc": "自己的速度提高得越多，威力就越大。",
      "group": "sync",
      "type": "electric",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerBySpeedStage": true,
      "notes": "「自己的速度提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerBySpeedStage 估算（每階 +16.7%，最多 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 18103609,
        "name": "招式後攻擊２擊中要害率１↑９",
        "desc": "招式成功時，將會發揮下列所有效果。提高自己的攻擊２階段。提高自己的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 2
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「招式成功時」編成寶可夢招式（含同步招式）、訓練家招式和道具成功後（afterMoveOrTrainer）；拍組招式不算。"
      },
      {
        "id": 18050901,
        "name": "拍組招式瞄準要害１",
        "desc": "使出拍組招式攻擊時，容易擊中要害。",
        "critStage": [
          {
            "scope": "sync",
            "n": 1
          }
        ]
      },
      {
        "id": 13061101,
        "name": "首次拍組招式後同步招式回復１",
        "desc": "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。",
        "restoreFirstBuddy": true,
        "notes": "首次使出拍組招式時，幫自己的同步招式（電光雙擊・迅）的使用次數回復１次。"
      }
    ],
    "saPassive": {
      "id": 32010801,
      "name": "執著於對戰的無盡能量",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。使出招式攻擊成功時，會提高自己的下次物理招式威力增強１階段。使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。",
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
          "on": "afterAttackHit",
          "do": [
            {
              "op": "upNext",
              "who": "self",
              "cat": "phys",
              "n": 1
            }
          ]
        },
        {
          "on": "afterAttackHit",
          "do": [
            {
              "op": "status",
              "who": "target",
              "kind": "flinch",
              "chance": 0.4
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、17069009 攻擊時賦予物理增強(１)９（使出招式攻擊成功時，自己下次物理招式威力增強 +1）、17041303 攻擊時賦予畏縮３（40% 畏縮，依「有機率的追加效果」設定，預設當作沒發生）。「使出招式攻擊成功時」編成寶可夢招式（不含拍組招式）命中後。說明含「首次上場時」。"
    },
    "grid": [
      {
        "cell": 1028900000,
        "x": -1, "y": 1, "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028900001,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028900002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028900003,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028900004,
        "x": 1, "y": 0, "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028900005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028900006,
        "x": 0, "y": 2, "z": -2,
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
        "cell": 1028900007,
        "x": 0, "y": 4, "z": -4,
        "name": "攻擊時閃避率提升Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18106709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "說明沒有寫機率，編成 100%。閃避率不影響傷害，只記在紀錄裡。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的閃避率１階段。"
      },
      {
        "cell": 1028900008,
        "x": 1, "y": 3, "z": -4,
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
        "cell": 1028900009,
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
        "cell": 1028900010,
        "x": 0, "y": -4, "z": 4,
        "name": "上場時防禦下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
        "cell": 1028900011,
        "x": -1, "y": -3, "z": 4,
        "name": "攻擊麻痺中的對手時防禦特防下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18110209,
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
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "說明沒有寫機率，編成 100%；「使出招式攻擊成功時」編成寶可夢招式（不含拍組招式）命中麻痺中的對手後。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會降低對手的防禦和特防１階段。"
      },
      {
        "cell": 1028900012,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028900013,
        "x": -2, "y": 3, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028900014,
        "x": -3, "y": 4, "z": -1,
        "name": "雷電拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 9,
        "value": 3
      },
      {
        "cell": 1028900015,
        "x": -1, "y": 3, "z": -2,
        "name": "雷電拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 9,
        "value": 3
      },
      {
        "cell": 1028900016,
        "x": -2, "y": 4, "z": -2,
        "name": "雷電拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 9,
        "value": 3
      },
      {
        "cell": 1028900017,
        "x": -3, "y": 5, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028900018,
        "x": -1, "y": 4, "z": -3,
        "name": "雷電拳：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 9,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 9,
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
        "cell": 1028900019,
        "x": -2, "y": 5, "z": -3,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1028900020,
        "x": -3, "y": 6, "z": -3,
        "name": "雷電拳：效果絕佳時威力提升５",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 9,
        "effect": {
          "id": 13010405,
          "power": [
            {
              "scope": "move",
              "moveId": 9,
              "value": 0.5,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1028900021,
        "x": -1, "y": 5, "z": -4,
        "name": "雷電拳：異常機率提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 9,
        "effect": {
          "id": 22010109,
          "moveId": 9,
          "statusChanceMultiplier": 10,
          "statusFamily": "abnormal",
          "notes": "異常機率提升９：資料表沒有給倍率，沿用本專案其他拍組石盤既有的「階級＋1」約定（９階 ×１０，雷電拳的麻痺 10% 變 100%，引擎會把機率上限壓在 100%）；這是推測。引擎的 statusChanceMultiplier 會套用在使用雷電拳時所有賦予狀態的效果，包含超覺醒被動的畏縮（遊戲裡只提升招式自己的追加效果），這是引擎的限制。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1028900022,
        "x": -2, "y": 6, "z": -4,
        "name": "雷電拳：速度提升時威力提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 9,
        "effect": {
          "id": 13019409,
          "power": [
            {
              "scope": "move",
              "moveId": 9,
              "value": 0.9,
              "cond": {
                "k": "selfStatUp",
                "stat": "spe"
              }
            }
          ],
          "notes": "等級 9 → +90%（brybry-pokemas-enhancer 的 power-multipliers 規則：族 130194 為等級 × 10%，遊戲資料沒有倍率數字）。「自己的速度提高時」用自己速度階段 > 0 判斷。"
        },
        "encoded": true,
        "desc": "當自己的速度提高時，會提高招式的威力。"
      },
      {
        "cell": 1028900023,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028900024,
        "x": 2, "y": -3, "z": 1,
        "name": "速度下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1028900025,
        "x": 3, "y": -4, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028900026,
        "x": 1, "y": -3, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028900027,
        "x": 2, "y": -4, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028900028,
        "x": 3, "y": -5, "z": 2,
        "name": "雷電拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 9,
        "value": 3
      },
      {
        "cell": 1028900029,
        "x": 1, "y": -4, "z": 3,
        "name": "雷電拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 9,
        "value": 3
      },
      {
        "cell": 1028900030,
        "x": 2, "y": -5, "z": 3,
        "name": "使出全力對戰吧！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12890,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12890,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12890,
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
        "cell": 1028900031,
        "x": 3, "y": -6, "z": 3,
        "name": "ＥＸ速度強化：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19058,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19058,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19058,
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
        "cell": 1028900032,
        "x": 1, "y": -5, "z": 4,
        "name": "使出全力對戰吧！：招式後場地招式計量槽加速９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12890,
        "effect": {
          "id": 19023709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12890,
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
        "cell": 1028900033,
        "x": 2, "y": -6, "z": 4,
        "name": "攻擊時賦予畏縮３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17041303,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "target",
                  "kind": "flinch",
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1028900034,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028900035,
        "x": -3, "y": 1, "z": 2,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1028900036,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028900037,
        "x": -1, "y": -1, "z": 2,
        "name": "電光雙擊・迅：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6024,
        "value": 3
      },
      {
        "cell": 1028900038,
        "x": -3, "y": 0, "z": 3,
        "name": "電光雙擊・迅：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6024,
        "value": 3
      },
      {
        "cell": 1028900039,
        "x": -2, "y": -1, "z": 3,
        "name": "電光雙擊・迅：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6024,
        "value": 3
      },
      {
        "cell": 1028900040,
        "x": -1, "y": -2, "z": 3,
        "name": "電氣場地時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ],
          "notes": "電氣場地時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25% 的既有算法，不是遊戲資料裡的百分比）。"
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1028900041,
        "x": -3, "y": -1, "z": 4,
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
        "cell": 1028900042,
        "x": -2, "y": -2, "z": 4,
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
          "notes": "說明沒有寫機率，編成 100%。對手速度不影響傷害。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1028900043,
        "x": 2, "y": -1, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028900044,
        "x": 3, "y": -1, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028900045,
        "x": 2, "y": 0, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028900046,
        "x": 1, "y": 1, "z": -2,
        "name": "電光雙擊・迅：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6024,
        "value": 3
      },
      {
        "cell": 1028900047,
        "x": 3, "y": 0, "z": -3,
        "name": "電氣場地時威力提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13013701,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，會提高招式的威力。"
      },
      {
        "cell": 1028900048,
        "x": 2, "y": 1, "z": -3,
        "name": "電光雙擊・迅：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6024,
        "value": 3
      },
      {
        "cell": 1028900049,
        "x": 1, "y": 2, "z": -3,
        "name": "電氣場地時妨害狀態無效",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17012001,
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": { "k": "terrain", "type": "electric" }
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，不會陷入畏縮、混亂或束縛狀態。"
      },
      {
        "cell": 1028900050,
        "x": 3, "y": 1, "z": -4,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1028900051,
        "x": 2, "y": 2, "z": -4,
        "name": "對手麻痺時拍組招式↑５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011005,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1028900052,
        "x": 0, "y": 3, "z": -3,
        "name": "越來越成熟之電光雙擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98200,
        "value": 25
      },
      {
        "cell": 1028900053,
        "x": 0, "y": -3, "z": 3,
        "name": "越來越成熟之電光雙擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98200,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        "notes": "專屬幸運技能（itemId 540000000433，PotentialLot 707007 三選一之一）。等級 9 → 100%（招式後招式計量槽增加1–9 = 20%–100%，沿用既有編碼）。"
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
        "notes": "專屬幸運技能（itemId 540000000433，PotentialLot 707007 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（itemId 540000000433，PotentialLot 707007 三選一之一）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。"
      },
      {
        "id": 13010403,
        "name": "效果絕佳時威力提升３",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "ex13010403",
        "power": [
          {
            "scope": "move",
            "value": 0.3,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000685「妮莫專用潛能餅乾１」，PotentialLot 809003，單一選項 100%）。等級 3 → +30%（通用規則：等級 × 10%）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-08-08 核對 PoMaTools 的 _startDate（2023-08-08T13:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 sprint、EX 體系 field（2025-02-21 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "「電光雙擊・迅」開放條件「自己的速度處於提高狀態時」、封印條件「自己的速度未處於提高狀態時」用 requiresRaisedStat: spe；威力「自己的速度提高得越多，威力就越大」沒有倍率資料，照 PoMaTools：速度每階 +50%（+6 階 ×4）；拍組招式「越來越成熟之電光雙擊」寫法相同，仍用引擎估算（每階 +16.7%，最多 ×2）。",
      "「ＥＸ速度強化」是寶可夢的道具型招式（Move.user Pokemon、u3=2、計量槽 0），編成 group item，只會觸發 afterTrainer；石盤「ＥＸ速度強化：招式後招式次數回復２」因此用 afterTrainer。",
      "「使出全力對戰吧！」只編碼「發動拍組招式所需行動數 −２」「攻擊 +２」；附帶回復、下次傷害防禦、挺住只影響我方 HP／受到的傷害，未編碼。",
      "超覺醒被動「執著於對戰的無盡能量」（TrainerSpecialAwaking 32010801，超覺醒 5 解鎖）：首次上場時計數 −1、使出招式攻擊成功時自己下次物理招式威力增強 +1、40% 機率畏縮（依「有機率的追加效果」設定，預設當作沒發生）。",
      "石盤有機率的效果（招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%、攻擊時賦予畏縮３ 40%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式與道具招式的石盤依規則用 afterTrainer 加 moveId。「雷電拳：異常機率提升９」依「階級＋1」約定 ×10，麻痺 10% 變 100%。",
      "「雷電拳：速度提升時威力提升９」依 brybry-pokemas-enhancer 的 power-multipliers 規則（族 130194，等級 × 10%）+90%；「對手麻痺時拍組招式↑５」「電氣場地時威力提升１」沿用通用規則（等級 × 10%）；「依攻擊升幅拍組招式↑」每階 +16.7%、最多 +100%。",
      "未編碼：石盤「擊中要害無效」只影響我方受到的傷害，引擎無對應。「畏縮無效」「麻痺無效」「速度下降無效」「解除異常狀態」用引擎的 immune／statImmune／cureFirst 表示。",
      "專屬幸運技能：PotentialItem 540000000433（PotentialLot 707007）三選一為招式後招式計量槽增加９（100%）、擊中要害時威力提升３、首次上場時＆首次拍組招式後計數加速１；PotentialItem 540000000685（PotentialLot 809003，妮莫專用潛能餅乾１）為效果絕佳時威力提升３。數值依通用規則（等級 × 10%）估算，「該招式」不指定招式，編成全部寶可夢招式。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
