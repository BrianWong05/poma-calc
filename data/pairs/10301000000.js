/* 哈奇酷俠＆索羅亞克 — 來源：brybry 遊戲資料表（trainerId 10301000000，2026-12-14 取得，首次推出 2024-04-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10301000000",
    "releaseDate": "2024-04-30",
    "name": "哈奇酷俠＆索羅亞克",
    "short": "哈奇酷俠",
    "mon": "索羅亞克",
    "type": "dark",
    "weak": "fighting",
    "role": "tech",
    "rarity": 5,
    "category": "special",
    "exRole": "strikeS",
    "tags": [
      "惡",
      "合眾",
      "特別服裝",
      "表演家",
      "面罩"
    ],
    "themeSkills": [
      {"tag": "惡", "hp": 24, "type": "dark", "atk": 24},
      {"tag": "合眾", "hp": 7, "atk": 4},
      {"tag": "特別服裝", "hp": 8, "atk": 5},
      {"tag": "表演家", "hp": 8, "atk": 5},
      {"tag": "面罩", "hp": 8, "atk": 5}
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
        14,
        55,
        94,
        248,
        280,
        312,
        408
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
        17,
        60,
        99,
        264,
        300,
        336,
        444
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
        18,
        65,
        110,
        286,
        322,
        358,
        466
      ]
    },
    "moves": [
      {
        "id": 539,
        "name": "暗黑爆破",
        "desc": "有４０％的機率會降低對手的命中率１階段。",
        "group": "move",
        "type": "dark",
        "cat": "spec",
        "power": 166,
        "acc": 95,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1,
            "chance": 0.4
          }
        ],
        "notes": "「有４０％的機率會降低對手的命中率１階段」依進階設定「有機率的追加效果」處理（預設當作沒發生）；被動「下降機率提升２」（×３，推測）讓它變成 100%（見被動）。"
      },
      {
        "id": 19800,
        "name": "能力防守",
        "desc": "讓我方場地變成能力下降防禦狀態。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "statGuardField"
          }
        ]
      },
      {
        "id": 6059,
        "name": "詭怪演技之假哭",
        "desc": "【開放條件】自己使出１次訓練家招式時【封印條件】使出此招式時招式必定會命中。降低對手的特攻和特防２階段。降低對手的惡屬性抵抗１階段。",
        "group": "buddy",
        "type": "dark",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 2,
        "target": "oppAll",
        "lockedUntilOwnMove": "trainer",
        "requiresLabel": "自己使出１次訓練家招式時",
        "onUse": [
          {
            "op": "stat",
            "who": "opps",
            "stat": "spa",
            "n": -2
          },
          {
            "op": "stat",
            "who": "opps",
            "stat": "spd",
            "n": -2
          },
          {
            "op": "rebuff",
            "who": "opps",
            "type": "dark",
            "n": -1
          }
        ],
        "notes": "開放條件「自己使出１次訓練家招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove: 'trainer' 表示，道具「能力防守」也算訓練家招式；招式必定會命中（SureHit）。變化招式的效果放在 onUse。"
      },
      {
        "id": 13010,
        "name": "惡之精髓！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的特攻４階段。提高自己的擊中要害率２階段。",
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
            "op": "gaugeAccelField"
          },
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
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 107300,
      "name": "讓世界染上邪惡之惡之光線",
      "desc": "對手的特防降低得越多，威力就越大。",
      "group": "sync",
      "type": "dark",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "spd"
      ],
      "notes": "「對手的特防降低得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops 計算（降低階數 ÷ 6，最多 ×2），是推測。"
    },
    "max": null,
    "passives": [
      {
        "id": 17070209,
        "name": "攻擊抵抗↓的對手時下次不消耗計量槽9",
        "desc": "當對手的屬性抵抗降低且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "targetRebuff",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「對手的屬性抵抗降低」以引擎的 targetRebuff（目標有任一屬性抵抗降低）表示。"
      },
      {
        "id": 18114601,
        "name": "對手首次中拍組招式後能力下降２倍",
        "desc": "首次使出以對手為對象的拍組招式成功時，當對手的能力處於降低狀態，還會再讓該能力降低的幅度變成２倍。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "doubleStages",
                "who": "hitTargets"
              }
            ]
          }
        ],
        "notes": "只加倍攻擊、防禦、特攻、特防、速度、命中率、閃避率中已經降低的能力（最多 −6）。同一次拍組招式還有其他降低能力的被動時，依被動順序先降低再加倍（推測）。"
      },
      {
        "id": 22010302,
        "name": "下降機率提升２",
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。",
        "statDropChanceMultiplier": 3,
        "notes": "下降機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：暗黑爆破的命中率−1 40% → 100%。依「有機率的追加效果」設定。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1030100000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030100001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1030100002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1030100003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1030100004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030100005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030100006,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1030100007,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030100008,
        "x": 1, "y": 2, "z": -3,
        "name": "暗黑爆破：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 539,
        "value": 2
      },
      {
        "cell": 1030100009,
        "x": 3, "y": 1, "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030100010,
        "x": 2, "y": 2, "z": -4,
        "name": "暗黑爆破：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 539,
        "value": 2
      },
      {
        "cell": 1030100011,
        "x": 1, "y": 3, "z": -4,
        "name": "暗黑爆破：命中率+5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 539,
        "value": 5
      },
      {
        "cell": 1030100012,
        "x": 3, "y": 2, "z": -5,
        "name": "暗黑爆破：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 539,
        "value": 2
      },
      {
        "cell": 1030100013,
        "x": 2, "y": 3, "z": -5,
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
        "cell": 1030100014,
        "x": 1, "y": 4, "z": -5,
        "name": "攻擊時特攻下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18105909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "對手的特攻不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1030100015,
        "x": 3, "y": 3, "z": -6,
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
        "cell": 1030100016,
        "x": 2, "y": 4, "z": -6,
        "name": "依對手特攻降幅威力↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13011901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13011901）：對手特攻每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1030100017,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030100018,
        "x": -3, "y": 1, "z": 2,
        "name": "暗黑爆破：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 539,
        "value": 2
      },
      {
        "cell": 1030100019,
        "x": -2, "y": 0, "z": 2,
        "name": "暗黑爆破：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 539,
        "value": 2
      },
      {
        "cell": 1030100020,
        "x": -3, "y": 0, "z": 3,
        "name": "能力防守：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19800,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19800,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19800,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具類招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1030100021,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030100022,
        "x": -2, "y": -1, "z": 3,
        "name": "能力防守：招式後特防提升1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19800,
        "effect": {
          "id": 18045401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19800,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特防１階段。"
      },
      {
        "cell": 1030100023,
        "x": -3, "y": -1, "z": 4,
        "name": "攻擊時賦予混亂4",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
        "cell": 1030100024,
        "x": -1, "y": -2, "z": 3,
        "name": "惡之精髓！：招式後場地能力無法提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 13010,
        "effect": {
          "id": 19028309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13010,
              "do": [
                {
                  "op": "noRaiseField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓對手場地變成能力無法提升狀態。"
      },
      {
        "cell": 1030100025,
        "x": -2, "y": -2, "z": 4,
        "name": "攻擊妨害狀態對手時特防↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18098509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "targetInterference",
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
          "notes": "「對手陷入畏縮、混亂或束縛狀態」以引擎的 targetInterference 判斷。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1030100026,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030100027,
        "x": 3, "y": -2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1030100028,
        "x": 2, "y": -2, "z": 0,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1030100029,
        "x": 1, "y": -2, "z": 1,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1030100030,
        "x": 3, "y": -3, "z": 0,
        "name": "惡之精髓！：招式後附帶回復9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13010,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1030100031,
        "x": 2, "y": -3, "z": 1,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1030100032,
        "x": 1, "y": -3, "z": 2,
        "name": "上場時特攻提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18045102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1030100033,
        "x": 3, "y": -4, "z": 1,
        "name": "惡之精髓！：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13010,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13010,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13010,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具類招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1030100034,
        "x": 2, "y": -4, "z": 2,
        "name": "惡之精髓！：招式後要害率提升1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 13010,
        "effect": {
          "id": 18094401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13010,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1030100035,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1030100036,
        "x": -2, "y": 3, "z": -1,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010901,
          "immune": [
            "trap"
          ]
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1030100037,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030100038,
        "x": -3, "y": 4, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030100039,
        "x": -2, "y": 4, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030100040,
        "x": -3, "y": 5, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1030100041,
        "x": -1, "y": 4, "z": -3,
        "name": "攻擊時速度下降9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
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
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1030100042,
        "x": -2, "y": 5, "z": -3,
        "name": "對手失敗時招式計量槽↑１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12020901,
          "triggers": [
            {
              "on": "foeMiss",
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
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1030100043,
        "x": -3, "y": 6, "z": -3,
        "name": "暗黑爆破：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 539,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 539,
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
        "cell": 1030100044,
        "x": -1, "y": 5, "z": -4,
        "name": "對手命中率下降時拍組招式威力提升5",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16015205,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatDown",
                "stat": "acc"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手的命中率降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1030100045,
        "x": -2, "y": 6, "z": -4,
        "name": "拍組招式後賦予特殊增強(１)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17048609,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1030100046,
        "x": 0, "y": 3, "z": -3,
        "name": "讓世界染上邪惡之惡之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 107300,
        "value": 25
      },
      {
        "cell": 1030100047,
        "x": 0, "y": -3, "z": 3,
        "name": "讓世界染上邪惡之惡之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 107300,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex18049104",
        "id": 18049104,
        "name": "攻擊時命中率下降4",
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的命中率１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "acc",
                "n": -1,
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "哈奇酷俠專用潛能餅乾（itemId 540000000040，PotentialLot 60056）。50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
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
        "notes": "專屬幸運餅乾（itemId 540000000488，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運餅乾（itemId 540000000488，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "key": "ex17085605",
        "id": 17085605,
        "name": "首次上場時拍組招式增強5",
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
        "notes": "專屬幸運餅乾（itemId 540000000488，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 special（Trainer 表 exclusivity 4、scoutMethod 1；PoMaTools meta.exclusivity 4）。訓練家名取自 lsd trainer_name（ch0301，沒有 trainer_verbose_name），所以是「哈奇酷俠」。體系以 PoMaTools 為準：role 3（tech），exRole 1（strikeS）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪。首次推出日期 2024-04-30 取自 PoMaTools 的 _startDate（UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools features 的 megaEvolution 等都是 false），所以沒有 megaScale，max、saPassive 為 null。",
      "詭怪演技之假哭的開放條件「自己使出１次訓練家招式時」以 lockedUntilOwnMove: 'trainer' 表示；是變化招式，效果放在 onUse：降低對手特攻、特防２階段與惡屬性抵抗１階段，只編 opps。能力防守在遊戲資料裡是消耗計量槽 0 的道具類招式（Move.user Pokemon、u3=2、gaugeDrain 0），group 為 item，綁在它身上的石盤用 afterTrainer 加 moveId。",
      "被動「攻擊抵抗↓的對手時下次不消耗計量槽」用 afterAttackHit 加 targetRebuff 條件表示；「對手首次中拍組招式後能力下降２倍」用 afterSync（first）加 doubleStages 表示；「下降機率提升２」依「等級＋1」約定編成 ×３（暗黑爆破降命中率 40% → 100%），是推測。",
      "有機率的效果（暗黑爆破降低命中率 40%、石盤攻擊時賦予混亂４ 50%、招式後招式次數回復２ 30%／３ 40%、招式後招式計量槽增加３ 40%）依進階設定「有機率的追加效果」處理（預設當作沒發生）。石盤「對手命中率下降時拍組招式威力提升５」依通用規則等級 × 10% = +50%，遊戲資料沒有直接寫數字，是推測。「依對手特攻降幅威力↑」依官方效果資料 13011901，招式每階 +5%、最多 +30%。",
      "沒有模擬的石盤效果：「招式後附帶回復」；解除異常／妨害狀態以 cureFirst 表示，畏縮無效、束縛無效以 immune 表示。",
      "專屬幸運技能：攻擊時命中率下降４（專用潛能餅乾，itemId 540000000040）、專屬幸運餅乾（itemId 540000000488，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。數值依通用規則估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
