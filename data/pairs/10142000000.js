/* 雅典娜＆阿柏怪 — 來源：brybry 2.75 遊戲資料表（trainerId 10142000000，初登場 v2.36.0） */
(function (root) {
  const PAIR = {
    "id": "10142000000",
    "releaseDate": "2023-09-06",
    "name": "雅典娜＆阿柏怪",
    "short": "雅典娜",
    "mon": "阿柏怪",
    "type": "poison",
    "weak": "ground",
    "role": "tech",
    "rarity": 5,
    "exRole": "strikeP",
    "tags": [
      "毒",
      "城都",
      "邪惡組織"
    ],
    "themeSkills": [
      {
        "tag": "毒",
        "hp": 24,
        "atk": 24,
        "type": "poison"
      },
      {
        "tag": "城都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "邪惡組織",
        "hp": 7,
        "atk": 4
      }
    ],
    "stats": {
      "hp": [
        95,
        166,
        235,
        499,
        555,
        611,
        779
      ],
      "atk": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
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
        9,
        58,
        103,
        290,
        330,
        370,
        490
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
        11,
        48,
        84,
        227,
        255,
        283,
        367
      ]
    },
    "moves": [
      {
        "id": 51,
        "name": "溶解液",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 19,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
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
        "id": 103,
        "name": "刺耳聲",
        "desc": "降低對手的防禦２階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2
          }
        ]
      },
      {
        "id": 305,
        "name": "劇毒牙",
        "desc": "有５０％的機率會讓對手陷入劇毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "phys",
        "power": 34,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic",
            "chance": 0.5
          }
        ]
      },
      {
        "id": 11420,
        "name": "真是囂張……",
        "desc": "提高自己的攻擊４階段。提高自己的擊中要害率３階段。讓自己變成附帶回復狀態。",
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
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 100800,
      "name": "教訓反抗者之毒之衝擊",
      "desc": "對手的能力降低得越多，威力就越大。",
      "group": "sync",
      "type": "poison",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "enemy",
      "notes": "依 Pasionavi，目標能力降幅合計每階 +120% ÷ 18，18 階達到 ×2.2。"
    },
    "max": null,
    "passives": [
      {
        "id": 99013401,
        "name": "雅典娜的威懾",
        "desc": "首次上場時，會降低對手全體拍組的攻擊和特攻２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "atk",
                "n": -2
              },
              {
                "op": "stat",
                "who": "opps",
                "stat": "spa",
                "n": -2
              }
            ]
          }
        ]
      },
      {
        "id": 22010309,
        "name": "下降機率提升９",
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。",
        "statDropChanceMultiplier": 10,
        "notes": "下降機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：溶解液的特防−1 10% → 100%。依「有機率的追加效果」設定。"
      },
      {
        "id": 17061704,
        "name": "攻擊時賦予束縛４",
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入束縛狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "trap",
                "chance": 0.5
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1014200000,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1014200001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1014200002,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1014200003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1014200004,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1014200005,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1014200006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1014200007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1014200008,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1014200009,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1014200010,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 51,
        "value": 4,
        "name": "溶解液：威力+4"
      },
      {
        "cell": 1014200011,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 51,
        "value": 4,
        "name": "溶解液：威力+4"
      },
      {
        "cell": 1014200012,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 51,
        "value": 4,
        "name": "溶解液：威力+4"
      },
      {
        "cell": 1014200013,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時攻擊下降Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的攻擊１階段。"
      },
      {
        "cell": 1014200014,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手妨害狀態時拍組招式提升５",
        "effect": {
          "power": [{ "scope": "sync", "value": 0.5, "cond": "targetInterference" }]
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1014200015,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "寶可夢出招後解除異常狀態Ｇ４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "cure",
                  "who": "allies",
                  "kinds": [
                    "paralysis",
                    "poison",
                    "toxic",
                    "burn",
                    "sleep",
                    "freeze"
                  ],
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有５０％的機率會解除我方全體拍組的異常狀態。"
      },
      {
        "cell": 1014200016,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "moveId": 51,
        "kind": "passive",
        "name": "溶解液：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 51,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1014200017,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1014200018,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1014200019,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 305,
        "value": 4,
        "name": "劇毒牙：威力+4"
      },
      {
        "cell": 1014200020,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 305,
        "value": 4,
        "name": "劇毒牙：威力+4"
      },
      {
        "cell": 1014200021,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 305,
        "value": 4,
        "name": "劇毒牙：威力+4"
      },
      {
        "cell": 1014200022,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "moveId": 305,
        "kind": "passive",
        "name": "劇毒牙：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 305,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1014200023,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "moveId": 11420,
        "kind": "passive",
        "name": "真是囂張……：招式後下次效果絕佳威力提升９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11420,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1014200024,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手防禦降幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "def",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1014200025,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時攻擊下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1014200026,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1014200027,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "中毒無效",
        "effect": {
          "immune": [
            "poison"
          ]
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1014200028,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1014200029,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 51,
        "value": 4,
        "name": "溶解液：威力+4"
      },
      {
        "cell": 1014200030,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 51,
        "value": 4,
        "name": "溶解液：威力+4"
      },
      {
        "cell": 1014200031,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1014200032,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 3,
        "moveId": 103,
        "kind": "passive",
        "name": "刺耳聲：對手中寶可夢招式後防禦下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 103,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1014200033,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1014200034,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "moveId": 103,
        "kind": "passive",
        "name": "刺耳聲：寶可夢出招後下次不消耗計量槽９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 103,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "只在使出刺耳聲（103）時發動。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1014200035,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1014200036,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1014200037,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1014200038,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "束縛無效",
        "effect": {
          "immune": [
            "trap"
          ]
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1014200039,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1014200040,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 305,
        "value": 4,
        "name": "劇毒牙：威力+4"
      },
      {
        "cell": 1014200041,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 305,
        "value": 4,
        "name": "劇毒牙：威力+4"
      },
      {
        "cell": 1014200042,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時特攻下降Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的特攻１階段。"
      },
      {
        "cell": 1014200043,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 11420,
        "kind": "passive",
        "name": "真是囂張……：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11420,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11420,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014200044,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手中毒時拍組招式↑５",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1014200045,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "異常機率提升１",
        "effect": {
          "statusChanceMultiplier": 2,
          "statusFamily": "abnormal",
          "notes": "異常機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：劇毒牙的劇毒 50% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1014200046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100800,
        "value": 25,
        "name": "教訓反抗者之毒之衝擊：威力+25"
      },
      {
        "cell": 1014200047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100800,
        "value": 25,
        "name": "教訓反抗者之毒之衝擊：威力+25"
      }
    ],
    "luckyExclusive": [
      {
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。",
        "key": "arcLucky16010305"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 5,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17085605"
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "variety"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
