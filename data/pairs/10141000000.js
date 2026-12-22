/* 阿波羅＆黑魯加 — 來源：brybry 遊戲資料表（trainerId 10141000000，2026-12-14 取得，首次推出 2023-09-06）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10141000000",
    "releaseDate": "2023-09-06",
    "name": "阿波羅＆黑魯加",
    "short": "阿波羅",
    "mon": "黑魯加",
    "type": "dark",
    "weak": "fighting",
    "role": "sprint",
    "exRole": "tech",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "惡",
      "城都",
      "邪惡組織"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "type": "dark",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "城都",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "邪惡組織",
        "atk": 4,
        "spe": 7
      }
    ],
    "stats": {
      "hp": [
        97,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        17,
        73,
        127,
        336,
        380,
        424,
        556
      ],
      "def": [
        9,
        31,
        52,
        129,
        145,
        161,
        209
      ],
      "spa": [
        17,
        73,
        127,
        336,
        380,
        424,
        556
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
        17,
        69,
        117,
        315,
        355,
        395,
        515
      ]
    },
    "moves": [
      {
        "id": 44,
        "name": "咬住",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 42,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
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
        "id": 19010,
        "name": "力量強化",
        "desc": "提高自己的攻擊２階段。",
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
            "stat": "atk",
            "n": 2
          }
        ]
      },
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
        "id": 11410,
        "name": "真令人不順眼",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的速度和閃避率３階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 3
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "eva",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 100700,
      "name": "奪回邪惡榮耀之惡之衝擊",
      "desc": "對手的速度降低得越多，威力就越大。",
      "group": "sync",
      "type": "dark",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "spe"
      ],
      "notes": "「對手的速度降低得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops 計算（對手速度降低 1 階約 +1/6，最多 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 99013301,
        "name": "阿波羅的提案",
        "desc": "使出招式攻擊成功時，會降低對手全體拍組的速度１階段。使出拍組招式後，會降低對手全體拍組的速度２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "spe",
                "n": -1
              }
            ]
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "spe",
                "n": -2
              }
            ]
          }
        ]
      },
      {
        "id": 15010101,
        "name": "首次上場時計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。",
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
      {
        "id": 13013201,
        "name": "依對手速度降幅威力提升",
        "desc": "對手的速度降低得越多，自己的招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "stat": "spe",
            "perStage": 0.05,
            "cap": 0.3,
            "target": "enemy"
          }
        ],
        "notes": "官方效果資料（PassiveSkillElement 13013201）：對手速度每降低 1 階，招式威力 +5%，最多 +30%。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1014100000,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014100001,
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
        "cell": 1014100002,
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
        "cell": 1014100003,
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
        "cell": 1014100004,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014100005,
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
        "cell": 1014100006,
        "x": 2,
        "y": -1,
        "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014100007,
        "x": 3,
        "y": -1,
        "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014100008,
        "x": 2,
        "y": 0,
        "z": -2,
        "name": "咬住：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 44,
        "value": 3
      },
      {
        "cell": 1014100009,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "咬住：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 44,
        "value": 3
      },
      {
        "cell": 1014100010,
        "x": 3,
        "y": 0,
        "z": -3,
        "name": "力量強化：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19010,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19010,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19010,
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
        "cell": 1014100011,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "攻擊時賦予混亂4",
        "energy": 8,
        "orbs": 96,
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
          "notes": "等級 4 → 說明寫 50%，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1014100012,
        "x": 1,
        "y": 2,
        "z": -3,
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
        "cell": 1014100013,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "依對手速度降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011301,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011301），對手速度 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1014100014,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "攻擊時速度下降9",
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
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1014100015,
        "x": -2,
        "y": 1,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014100016,
        "x": -3,
        "y": 1,
        "z": 2,
        "name": "蓄能焰襲：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 488,
        "value": 3
      },
      {
        "cell": 1014100017,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "蓄能焰襲：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 488,
        "value": 3
      },
      {
        "cell": 1014100018,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014100019,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "蓄能焰襲：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 488,
        "value": 3
      },
      {
        "cell": 1014100020,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "真令人不順眼：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11410,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11410,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11410,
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
        "cell": 1014100021,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "首次拍組招式後挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17043401,
          "notes": "首次使出拍組招式時變成挺住狀態：只影響我方 HP，引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1014100022,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "對手速度下降時威力提升5",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13017405,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "targetStatDown",
                "stat": "spe"
              }
            }
          ],
          "notes": "等級 5 → +50%（段位×10%，遊戲資料表沒有給明確倍率）；條件是目標的速度處於降低狀態。"
        },
        "encoded": true,
        "desc": "當對手的速度降低時，會提高自己的招式的威力。"
      },
      {
        "cell": 1014100023,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "真令人不順眼：招式後計數加速9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11410,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11410,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1014100024,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014100025,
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
        "cell": 1014100026,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014100027,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014100028,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "蓄能焰襲：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 488,
        "value": 3
      },
      {
        "cell": 1014100029,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "蓄能焰襲：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 488,
        "value": 3
      },
      {
        "cell": 1014100030,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "蓄能焰襲：攻擊時賦予灼傷4",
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
          "notes": "等級 4 → 說明寫 50%；以「命中時 50% 灼傷」表示，依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入灼傷狀態。"
      },
      {
        "cell": 1014100031,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "蓄能焰襲：招式後招式計量槽增加3",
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
          "notes": "等級 2 → 40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1014100032,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "首次拍組招式後場地招式計量槽加速",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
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
        "cell": 1014100033,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "速度提升時拍組招式威力提升5",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16015805,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "selfStatUp",
                "stat": "spe"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件是自己的速度處於提高狀態。"
        },
        "encoded": true,
        "desc": "當自己的速度提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1014100034,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "上場時速度下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18040202,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spe",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的速度２階段。"
      },
      {
        "cell": 1014100035,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014100036,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014100037,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "咬住：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 44,
        "value": 3
      },
      {
        "cell": 1014100038,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014100039,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "咬住：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 44,
        "value": 3
      },
      {
        "cell": 1014100040,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014100041,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "咬住：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 44,
        "value": 3
      },
      {
        "cell": 1014100042,
        "x": -2,
        "y": 5,
        "z": -3,
        "name": "咬住：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 44,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 44,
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
        "cell": 1014100043,
        "x": -3,
        "y": 6,
        "z": -3,
        "name": "效果絕佳時威力提升５",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13010405,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 5 → +50%（段位×10%，遊戲資料表沒有給明確倍率）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1014100044,
        "x": -1,
        "y": 5,
        "z": -4,
        "name": "妨害機率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 22010201,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：咬住的畏縮 30% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1014100045,
        "x": -2,
        "y": 6,
        "z": -4,
        "name": "上場時擊中要害率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18041901,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1014100046,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "奪回邪惡榮耀之 惡之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100700,
        "value": 25
      },
      {
        "cell": 1014100047,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "奪回邪惡榮耀之 惡之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100700,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加9",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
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
        ]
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
        ]
      },
      {
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速1",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
        "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速1。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 速戰型、EX體系 技術型（PoMaTools meta.role 4、exRole 3）。首次推出日期 2023-09-06 取自 PoMaTools 的 _startDate（1693980000000，UTC）。EX 立繪只有圖片，不影響計算。",
      "拍組招式的速度降幅倍率，遊戲資料沒有數字，依引擎既有的編碼估算：每階 +16.7%（最多 +100%）。「依對手速度降幅威力提升」依官方效果資料 13013201，招式每階 +5%、最多 +30%。「依對手速度降幅拍組招式↑」依官方效果資料 16011301 逐階計算。",
      "「對手速度下降時威力提升５」（13017405）估算為 +50%，「速度提升時拍組招式威力提升５」（16015805）估算為 +50%。",
      "石盤「妨害機率提升１」（22010201）沒有綁招式，依「等級＋1」約定編成 ×２，套用到所有寶可夢招式的妨害追加效果（咬住的畏縮 30% → 60%），是推測；咬住的畏縮 30%、石盤混亂／灼傷 50% 依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "石盤「力量強化／真令人不順眼：招式後招式次數回復」30%、「咬住／蓄能焰襲：招式後招式計量槽增加」40%，同樣依該設定。「力量強化」在引擎裡是道具類招式（不耗計量槽），所以用 afterTrainer 加 moveId。",
      "首次拍組招式後挺住只影響我方 HP，未編碼；解除異常狀態用引擎的 cureFirst 表示。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
