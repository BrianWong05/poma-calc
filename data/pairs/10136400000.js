/* 布拉塔諾（2023冬季）＆坐騎山羊 — 來源：brybry 遊戲資料表（trainerId 10136400000，2026-12-14 取得，首次推出 2023-12-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10136400000",
    "releaseDate": "2023-12-14",
    "name": "布拉塔諾（2023冬季）＆坐騎山羊",
    "short": "布拉塔諾（2023冬季）",
    "mon": "坐騎山羊",
    "type": "grass",
    "weak": "fire",
    "role": "support",
    "exRole": "strikeP",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "草",
      "卡洛斯",
      "季節服裝",
      "知識豐富",
      "研究者"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 60
      },
      {
        "tag": "卡洛斯",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "知識豐富",
        "hp": 15
      },
      {
        "tag": "研究者",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        116,
        195,
        270,
        567,
        631,
        695,
        887
      ],
      "atk": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        12,
        48,
        81,
        213,
        241,
        269,
        353
      ],
      "spa": [
        7,
        31,
        52,
        140,
        160,
        180,
        240
      ],
      "spd": [
        17,
        56,
        92,
        235,
        267,
        299,
        395
      ],
      "spe": [
        11,
        40,
        67,
        177,
        201,
        225,
        297
      ]
    },
    "moves": [
      {
        "id": 75,
        "name": "飛葉快刀",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 43,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "critStage": 1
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
        "notes": "道具招式（group item）：回復我方一組約最大 HP 的 40%（healMaxHp）。"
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
        "id": 11364,
        "name": "大家一起來對戰",
        "desc": "提高我方全體拍組的防禦和特防４階段。提高我方全體拍組的速度２階段。",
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
            "stat": "def",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 104400,
      "name": "乘載幸福奔馳之草之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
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
        "id": 99014701,
        "name": "草屬性的研究成果",
        "desc": "首次使出招式攻擊成功時，會降低對手的草屬性抵抗１階段。首次使出招式攻擊成功時，會提高我方全體拍組的草屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "grass",
                "n": -1
              },
              {
                "op": "resistance",
                "who": "allies",
                "type": "grass",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「提高我方全體拍組的草屬性抵抗１階段」會影響同隊的小春（２０２６週年慶）：蒼翠萬頃之棘藤棒依自己的草屬性抵抗提高威力。我方受到的傷害引擎不計。"
      },
      {
        "id": 11013909,
        "name": "攻擊時ＨＰ回復９",
        "desc": "使出招式攻擊成功時，會回復自己的ＨＰ。",
        "notes": "使出招式攻擊成功時回復自己的 HP：沒有公布回復量，未編碼。"
      },
      {
        "id": 24012401,
        "name": "草屬性防守Ｇ",
        "desc": "可減輕我方受到草屬性招式攻擊時的傷害。",
        "notes": "減輕我方受到草屬性招式攻擊時的傷害：引擎不計我方受到的傷害，未編碼。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1013640000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013640001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013640002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013640003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013640004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013640005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013640006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013640007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013640008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013640009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013640010,
        "x": 2, "y": 2, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013640011,
        "x": 1, "y": 3, "z": -4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復２",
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
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1013640012,
        "x": 3, "y": 2, "z": -5,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013640013,
        "x": 2, "y": 3, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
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
        "cell": 1013640014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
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
        "cell": 1013640015,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1013640016,
        "x": 2, "y": 4, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "傷藥：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1013640017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013640018,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "飛葉快刀：命中率+5",
        "kind": "accuracy",
        "moveId": 75,
        "value": 5
      },
      {
        "cell": 1013640019,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "飛葉快刀：威力+3",
        "kind": "power",
        "moveId": 75,
        "value": 3
      },
      {
        "cell": 1013640020,
        "x": -2, "y": -1, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "飛葉快刀：威力+3",
        "kind": "power",
        "moveId": 75,
        "value": 3
      },
      {
        "cell": 1013640021,
        "x": -3, "y": -1, "z": 4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "青草場地時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12011602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ],
          "notes": "青草場地時招式計量槽加速２（沿用其他拍組檔對同類被動的編碼：加速值 = 等級）。"
        },
        "encoded": true,
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1013640022,
        "x": -1, "y": -2, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "攻擊時速度提升Ｇ５",
        "kind": "passive",
        "effect": {
          "id": 18093805,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1,
                  "chance": 0.6
                }
              ]
            }
          ],
          "notes": "60% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有６０％的機率會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1013640023,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "青草場地時攻擊招式威力↓２",
        "kind": "passive",
        "effect": {
          "id": 13021402,
          "notes": "青草場地時減輕我方受到招式攻擊的傷害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1013640024,
        "x": -3, "y": -2, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次上場時草屬性抵抗↑１",
        "kind": "passive",
        "effect": {
          "id": 17068501,
          "notes": "首次上場時提高自己的草屬性抵抗：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "首次上場時，會提高自己的草屬性抵抗１階段。"
      },
      {
        "cell": 1013640025,
        "x": -1, "y": -3, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時招式計量槽增加９",
        "kind": "passive",
        "effect": {
          "id": 12020409,
          "triggers": [
            {
              "on": "hitByMove",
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
        "desc": "受到招式攻擊時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1013640026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013640027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013640028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013640029,
        "x": 3, "y": -4, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "飛葉快刀：威力+3",
        "kind": "power",
        "moveId": 75,
        "value": 3
      },
      {
        "cell": 1013640030,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "飛葉快刀：威力+3",
        "kind": "power",
        "moveId": 75,
        "value": 3
      },
      {
        "cell": 1013640031,
        "x": 1, "y": -4, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "飛葉快刀：對手中招後賦予混亂５",
        "kind": "passive",
        "moveId": 75,
        "effect": {
          "id": 17040705,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 75,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.6
                }
              ]
            }
          ],
          "notes": "60% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有６０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1013640032,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "飛葉快刀：威力+3",
        "kind": "power",
        "moveId": 75,
        "value": 3
      },
      {
        "cell": 1013640033,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "飛葉快刀：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 75,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 75,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1013640034,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時ＨＰ回復９",
        "kind": "passive",
        "effect": {
          "id": 11012909,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "self",
                  "percent": 6.25
                }
              ]
            }
          ],
          "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1013640035,
        "x": 3, "y": -6, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "草屬性防守",
        "kind": "passive",
        "effect": {
          "id": 24010501,
          "notes": "減輕我方受到草屬性招式攻擊時的傷害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到草屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1013640036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次上場時減輕場地物理＆特殊傷害",
        "kind": "passive",
        "effect": {
          "id": 19021401,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "reductionField",
                  "cat": "phys"
                },
                {
                  "op": "reductionField",
                  "cat": "spec"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成減輕物理傷害狀態和減輕特殊傷害狀態。"
      },
      {
        "cell": 1013640037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013640038,
        "x": -1, "y": 2, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "麻痺無效",
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1013640039,
        "x": -3, "y": 3, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013640040,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013640041,
        "x": -1, "y": 3, "z": -2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "防禦下降無效",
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
        "cell": 1013640042,
        "x": -3, "y": 4, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "拍組招式後附帶回復Ｇ",
        "kind": "passive",
        "effect": {
          "id": 17043301,
          "notes": "「使出拍組招式後讓我方全體附帶回復狀態」只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1013640043,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "大家一起來對戰：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11364,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11364,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11364,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1013640044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1013640045,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "大家一起來對戰：招式後場地要害防禦９",
        "kind": "passive",
        "moveId": 11364,
        "effect": {
          "id": 19026309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11364,
              "do": [
                {
                  "op": "guardField",
                  "kind": "crit"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成要害防禦狀態。"
      },
      {
        "cell": 1013640046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "乘載幸福奔馳之草之衝擊：威力+25",
        "kind": "power",
        "moveId": 104400,
        "value": 25
      },
      {
        "cell": 1013640047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "乘載幸福奔馳之草之衝擊：威力+25",
        "kind": "power",
        "moveId": 104400,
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        ]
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
        ]
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 輔助型（Trainer.role 2）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 物理攻擊型（strikeP，exRole 0）取自 PoMaTools（meta.exRole 0，_exRoleDate 與 _startDate 相同，v2.70 才補上）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi，exRole 0 是有效值（strikeP），不是「沒有」。首次推出日期 2023-12-14 取自 PoMaTools 的 _startDate（1702533600000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null。",
      "主題技能：Trainer 表五個 teamSkillId 都只有 40010001（最大 HP）一種效果（等級 4：草 60、卡洛斯 13、季節服裝 15、知識豐富 15、研究者 15），沒有攻擊或速度加成，與 PoMaTools 的 themes 相同。",
      "「傷藥」「要害攻擊Ｇ＋」是 Move 表裡的道具招式（user 為寶可夢、u3=2，不耗計量槽），「大家一起來對戰」是訓練家招式（不耗計量槽、1 次，提高我方全體拍組的防禦和特防４階段、速度２階段）。石盤上掛在它們身上的「招式後招式次數回復」依規則用 afterTrainer 加 moveId，機率依「有機率的追加效果」設定（預設當作沒發生）。",
      "沒有模擬的被動：減輕我方受到招式／草屬性招式／青草場地時的傷害、「首次上場時草屬性抵抗↑１」（只提高自己）、HP 回復（攻擊時、使出回復招式時提高回復量）、無傷上場時挺住、拍組招式後附帶回復。",
      "「青草場地時招式計量槽加速２」加速值 = 等級 2；「招式後招式次數回復」「攻擊時速度提升Ｇ５」「對手中招後賦予混亂５」的機率（30%／40%／60%／60%）來自被動說明文字。",
      "「草屬性的研究成果」首次攻擊成功時，被打中的對手草屬性抵抗降低 1 階段（rebuff），我方全體拍組草屬性抵抗提高 1 階段（resistance）。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件（conditionId 12 = 招式等級 2、13 = 招式等級 3），已填 moveLevel。石盤有一格「飛葉快刀：命中率+5」（Ability.type 10，kind accuracy）。專屬幸運技能（PotentialItem 540000000465，PotentialLot 707005 三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
