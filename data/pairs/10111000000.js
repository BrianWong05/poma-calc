/* 阿渡＆快龍 — 來源：brybry 遊戲資料表（trainerId 10111000000，2026-12-14 取得，首次推出 2019-12-26）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10111000000",
    "releaseDate": "2019-12-26",
    "name": "阿渡＆快龍",
    "short": "阿渡（快龍）",
    "mon": "快龍",
    "type": "dragon",
    "weak": "ice",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "龍",
      "關都",
      "冠軍",
      "披風",
      "龍之使者的親戚"
    ],
    "themeSkills": [
      {"tag": "龍", "type": "dragon", "atk": 30},
      {"tag": "關都", "atk": 8},
      {"tag": "冠軍", "atk": 8},
      {"tag": "披風", "atk": 9},
      {"tag": "龍之使者的親戚", "atk": 9}
    ],
    "stats": {
      "hp": [
        98,
        162,
        222,
        464,
        516,
        568,
        724
      ],
      "atk": [
        23,
        81,
        135,
        355,
        403,
        451,
        595
      ],
      "def": [
        11,
        34,
        55,
        143,
        159,
        175,
        223
      ],
      "spa": [
        22,
        80,
        134,
        354,
        402,
        450,
        594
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
        12,
        48,
        81,
        213,
        241,
        269,
        353
      ]
    },
    "moves": [
      {
        "id": 337,
        "name": "龍爪",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "dragon",
        "cat": "phys",
        "power": 50,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1"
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
        ]
      },
      {
        "id": 63,
        "name": "破壞光線",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 223,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "破壞光線本來是一般屬性，被動「龍屬性替換」讓一般屬性的招式變成龍屬性，已直接編成龍屬性（引擎沒有屬性替換機制；固定生效，所以結果等價）。"
      },
      {
        "id": 11110,
        "name": "接我一招！",
        "desc": "幫自己增加６條招式計量槽。受到自己所剩ＨＰ的５０％的傷害。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "gauge",
            "n": 6
          },
          {
            "op": "loseCurrentHp",
            "percent": 50
          }
        ],
        "notes": "「受到自己所剩ＨＰ的５０％的傷害」以 loseCurrentHp（消耗目前 HP 的 50%）表示。"
      }
    ],
    "sync": {
      "id": 77200,
      "name": "天下第一強之逆鱗",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dragon",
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
        "id": 13051701,
        "name": "龍屬性替換",
        "desc": "一般屬性的招式會變成龍屬性。",
        "notes": "一般屬性的招式變成龍屬性：已直接編在破壞光線的屬性上，引擎沒有屬性替換機制。"
      },
      {
        "id": 17010301,
        "name": "麻痺無效",
        "desc": "不會陷入麻痺狀態。",
        "immune": [
          "paralysis"
        ]
      },
      {
        "id": 17010801,
        "name": "畏縮無效",
        "desc": "不會陷入畏縮狀態。",
        "immune": [
          "flinch"
        ]
      }
    ],
    "saPassive": {
      "id": 32011601,
      "name": "冠絕天下的剛正不阿之心",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。當自己的特攻提高時，會提高拍組招式的威力。",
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
      "power": [
        {
          "scope": "sync",
          "value": 0.5,
          "cond": {
            "k": "selfStatUp",
            "stat": "spa"
          }
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１、16013305 特攻提升時拍組招式威力提升５（等級 5 → 拍組招式威力 +50%，遊戲資料沒有直接給百分比，依通用規則等級 × 10%）。"
    },
    "grid": [
      {
        "cell": 1011100000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011100001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011100002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011100003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011100004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011100005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011100006,
        "x": 1, "y": 1, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011100007,
        "x": 2, "y": 1, "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011100008,
        "x": 3, "y": 1, "z": -4,
        "name": "破壞光線：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 63,
        "value": 3
      },
      {
        "cell": 1011100009,
        "x": 1, "y": 2, "z": -3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011100010,
        "x": 2, "y": 2, "z": -4,
        "name": "解除異常狀態",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1011100011,
        "x": 3, "y": 2, "z": -5,
        "name": "破壞光線：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 63,
        "value": 3
      },
      {
        "cell": 1011100012,
        "x": 1, "y": 3, "z": -4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011100013,
        "x": 2, "y": 3, "z": -5,
        "name": "破壞光線：招式後招式計量槽增加4",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 63,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011100014,
        "x": 3, "y": 3, "z": -6,
        "name": "被攻擊時招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "triggers": [
            {
              "on": "hitByMove",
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
        "desc": "受到招式攻擊時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011100015,
        "x": 1, "y": 4, "z": -5,
        "name": "破壞光線：命中率+10",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "accuracy",
        "moveId": 63,
        "value": 10
      },
      {
        "cell": 1011100016,
        "x": 2, "y": 4, "z": -6,
        "name": "天下第一強之逆鱗：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 77200,
        "value": 25
      },
      {
        "cell": 1011100017,
        "x": -1, "y": -1, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011100018,
        "x": -2, "y": -1, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011100019,
        "x": -3, "y": -1, "z": 4,
        "name": "龍爪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 337,
        "value": 4
      },
      {
        "cell": 1011100020,
        "x": -1, "y": -2, "z": 3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011100021,
        "x": -2, "y": -2, "z": 4,
        "name": "龍爪：招式後招式計量槽增加3",
        "energy": 6,
        "orbs": 72,
        "kind": "passive",
        "moveId": 337,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 337,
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
        "cell": 1011100022,
        "x": -3, "y": -2, "z": 5,
        "name": "龍爪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 337,
        "value": 4
      },
      {
        "cell": 1011100023,
        "x": -1, "y": -3, "z": 4,
        "name": "龍爪：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 337,
        "value": 4
      },
      {
        "cell": 1011100024,
        "x": -2, "y": -3, "z": 5,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1011100025,
        "x": -3, "y": -3, "z": 6,
        "name": "龍爪：攻擊時攻擊提升２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 337,
        "effect": {
          "id": 18040602,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 337,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有３０％的機率會提高自己的攻擊１階段。"
      },
      {
        "cell": 1011100026,
        "x": -1, "y": -4, "z": 5,
        "name": "上場時下次必中要害",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17041201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "critNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會讓自己變成下次必中要害狀態。"
      },
      {
        "cell": 1011100027,
        "x": -2, "y": -4, "z": 6,
        "name": "天下第一強之逆鱗：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 77200,
        "value": 25
      },
      {
        "cell": 1011100028,
        "x": 2, "y": -1, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011100029,
        "x": 3, "y": -2, "z": -1,
        "name": "龍爪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 337,
        "value": 4
      },
      {
        "cell": 1011100030,
        "x": 2, "y": -2, "z": 0,
        "name": "接我一招！：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 11110,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11110,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11110,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011100031,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1011100032,
        "x": 3, "y": -3, "z": 0,
        "name": "特攻+20",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1011100033,
        "x": 2, "y": -3, "z": 1,
        "name": "天下第一強之逆鱗：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 77200,
        "value": 25
      },
      {
        "cell": 1011100034,
        "x": 1, "y": -3, "z": 2,
        "name": "龍爪：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 337,
        "value": 4
      },
      {
        "cell": 1011100035,
        "x": 3, "y": -4, "z": 1,
        "name": "首次危機時特攻提升3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18042003,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 3
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會提高自己的特攻３階段。"
      },
      {
        "cell": 1011100036,
        "x": 2, "y": -4, "z": 2,
        "name": "拍組招式後下次必中要害",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17041401,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "critNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓自己變成下次必中要害狀態。"
      },
      {
        "cell": 1011100037,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011100038,
        "x": -3, "y": 2, "z": 1,
        "name": "破壞光線：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 63,
        "value": 3
      },
      {
        "cell": 1011100039,
        "x": -2, "y": 2, "z": 0,
        "name": "傷藥：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011100040,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011100041,
        "x": -3, "y": 3, "z": 0,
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011100042,
        "x": -2, "y": 3, "z": -1,
        "name": "天下第一強之逆鱗：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 77200,
        "value": 25
      },
      {
        "cell": 1011100043,
        "x": -1, "y": 3, "z": -2,
        "name": "破壞光線：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 63,
        "value": 3
      },
      {
        "cell": 1011100044,
        "x": -3, "y": 4, "z": -1,
        "name": "無傷上場時附帶回復",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1011100045,
        "x": -2, "y": 4, "z": -2,
        "name": "拍組招式後招式計量槽增加6",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12020206,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "gauge",
                  "n": 6
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己增加６條招式計量槽。"
      },
      {
        "cell": 1011100046,
        "x": 0, "y": 3, "z": -3,
        "name": "天下第一強之逆鱗：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 77200,
        "value": 25
      },
      {
        "cell": 1011100047,
        "x": 0, "y": -3, "z": 3,
        "name": "天下第一強之逆鱗：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 77200,
        "value": 25
      },
      {
        "cell": 1011100048,
        "x": 0, "y": 2, "z": -2,
        "name": "上場時擊中要害率提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
        "cell": 1011100049,
        "x": 0, "y": 4, "z": -4,
        "name": "首次ＨＰ６０％時下次傷害防禦",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 4,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "在自己的ＨＰ首次剩下６０％以下時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1011100050,
        "x": -1, "y": 4, "z": -3,
        "name": "ＨＰ６０％時計數加速至多一次9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "triggers": [
            {
              "on": "hpDrop",
              "if": {
                "k": "hpAtMost",
                "n": 60
              },
              "firstForTrigger": true,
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
        "desc": "在自己的ＨＰ剩下６０％以下時，會讓發動拍組招式所需的行動數減少１次。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1011100051,
        "x": 0, "y": -2, "z": 2,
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
        "cell": 1011100052,
        "x": 0, "y": -4, "z": 4,
        "name": "首次ＨＰ６０％時ＨＰ回復4",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "triggers": [
            {
              "on": "hpDrop",
              "if": {
                "k": "hpAtMost",
                "n": 60
              },
              "firstForTrigger": true,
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
        "desc": "在自己的ＨＰ首次剩下６０％以下時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1011100053,
        "x": 1, "y": -4, "z": 3,
        "name": "首次ＨＰ６０％時攻擊特攻提升6",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "triggers": [
            {
              "on": "hpDrop",
              "if": {
                "k": "hpAtMost",
                "n": 60
              },
              "firstForTrigger": true,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 6
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 6
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在自己的ＨＰ首次剩下６０％以下時，會提高自己的攻擊和特攻６階段。"
      },
      {
        "cell": 1011100054,
        "x": -2, "y": 0, "z": 2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1011100055,
        "x": -3, "y": 1, "z": 2,
        "name": "依特攻升幅威力提升",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13014901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "依特攻提高的階數加成，數值（每階 5%、最多 30%）沿用同類格子在其他拍組檔的寫法，遊戲表沒有直接給數字。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1011100056,
        "x": -3, "y": 0, "z": 3,
        "name": "依攻擊升幅拍組招式↑",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1011100057,
        "x": 2, "y": 0, "z": -2,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1011100058,
        "x": 3, "y": 0, "z": -3,
        "name": "接我一招！：招式後特攻提升2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11110,
        "effect": {
          "id": 18044002,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11110,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1011100059,
        "x": 3, "y": -1, "z": -2,
        "name": "招式後要害率提升1",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18094401,
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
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
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex13018803",
        "id": 13018803,
        "name": "ＨＰ減少時威力提升3",
        "desc": "當自己的ＨＰ非全滿狀態時，會提高招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.3,
            "cond": "hpReduced"
          }
        ],
        "notes": "等級 3 → +30%（通用規則：等級 × 10%），條件「自己的ＨＰ非全滿」以 hpReduced 表示。阿渡專用潛能餅乾（itemId 540000000028，PotentialLot 60044）。"
      },
      {
        "key": "ex13010405",
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000242，PotentialLot 707004 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000242，PotentialLot 707004 三選一之一）。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強2",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000242，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 0；這是舊拍組，Trainer 表沒有 EX 體系欄位，exRole 取 PoMaTools 的 2（hasEX true）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeP、exRole support。",
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2019-12-26 取自 PoMaTools 的 _startDate（UTC，2019-12-26T06:00:00Z）。",
      "被動「龍屬性替換」：一般屬性的招式變成龍屬性。破壞光線（一般屬性）已直接編成龍屬性，所以會吃到龍屬性的本屬性加成和屬性相剋；引擎沒有屬性替換機制，因為這是固定生效，這樣編碼等價。",
      "接我一招！：增加 6 條招式計量槽（gauge 6），並受到自己所剩ＨＰ的 50% 傷害（loseCurrentHp）。傷藥回復約 40% 的 HP（healMaxHp）。",
      "「首次ＨＰ６０％時攻擊特攻提升６」（18108506）、「首次ＨＰ６０％時ＨＰ回復４」（11013404）、「ＨＰ６０％時計數加速至多一次９」（15012909）用 hpDrop 加 hpAtMost 編碼。還沒編碼：「首次ＨＰ６０％時下次傷害防禦」（17064801，只影響我方受到的傷害）。",
      "未編碼：石盤「無傷上場時附帶回復」（只影響我方 HP）。",
      "石盤「解除異常狀態」「解除妨害狀態」依引擎的 cureFirst 編碼；「首次危機時特攻提升３」以 firstPinch（HP 不超過最大值的三分之一）觸發。",
      "石盤「招式後招式計量槽增加」（40%、50%）、「攻擊時攻擊提升２」（30%）、「招式後招式次數回復」（30%、40%）都是有機率的效果，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具的石盤依規則用 afterTrainer 加 moveId。",
      "石盤「招式後要害率提升１」（18094401）沒有綁定招式，寶可夢招式、訓練家招式和道具成功時都觸發（afterMoveOrTrainer）。",
      "石盤「依特攻升幅威力提升」「依攻擊升幅拍組招式↑」遊戲資料沒有倍率數字，沿用引擎既有的估算：招式每階 +5%（最多 +30%）、拍組招式每階 +16.7%（最多 +100%）。",
      "超覺醒被動「冠絕天下的剛正不阿之心」的威力加成「特攻提升時拍組招式威力提升５」依通用規則等級 × 10% 估為 +50%。",
      "專屬幸運技能：「ＨＰ減少時威力提升3」（阿渡專用潛能餅乾，itemId 540000000028）條件是自己的ＨＰ非全滿，用 hpReduced 編碼；「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾（itemId 540000000242，PotentialLot 707004 三選一）。",
      "沒有極巨化、超級進化或太晶化資料（PoMaTools features 都是 false）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
