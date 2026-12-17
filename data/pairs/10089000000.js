/* Ｎ＆捷克羅姆 — 來源：brybry 遊戲資料表（trainerId 10089000000，2026-12-14 取得，首次推出 2020-12-24）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10089000000",
    "releaseDate": "2020-12-24",
    "name": "Ｎ＆捷克羅姆",
    "short": "Ｎ（捷克羅姆）",
    "mon": "捷克羅姆",
    "type": "electric",
    "weak": "dragon",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "field",
    "tags": [
      "電",
      "合眾",
      "勁敵",
      "邪惡組織",
      "合眾的冒險"
    ],
    "themeSkills": [
      {"tag": "電", "type": "electric", "atk": 30},
      {"tag": "合眾", "atk": 8},
      {"tag": "勁敵", "atk": 8},
      {"tag": "邪惡組織", "atk": 8},
      {"tag": "合眾的冒險", "atk": 9}
    ],
    "stats": {
      "hp": [
        100,
        169,
        235,
        499,
        555,
        611,
        779
      ],
      "atk": [
        24,
        77,
        128,
        326,
        370,
        414,
        546
      ],
      "def": [
        10,
        30,
        48,
        125,
        141,
        157,
        205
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
        10,
        30,
        48,
        125,
        141,
        157,
        205
      ],
      "spe": [
        15,
        41,
        65,
        164,
        184,
        204,
        264
      ]
    },
    "moves": [
      {
        "id": 550,
        "name": "雷擊",
        "desc": "有２０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "phys",
        "power": 189,
        "acc": 85,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.2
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
        "id": 200,
        "name": "逆鱗",
        "desc": "讓自己陷入混亂狀態。",
        "group": "move",
        "type": "dragon",
        "cat": "phys",
        "power": 115,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "self",
            "kind": "confusion"
          }
        ]
      },
      {
        "id": 10890,
        "name": "追求理想！",
        "desc": "提高自己的速度２階段。提高自己的命中率１階段。降低自己的防禦１階段。當自己的氣魄沒有提高時，還會讓自己變成下次效果絕佳威力提升狀態。",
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
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1
          },
          {
            "op": "seNext",
            "who": "self",
            "if": {
              "k": "noSyncBuff"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 74800,
      "name": "連繫寶可夢與人類之雷擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "electric",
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
        "id": 17043101,
        "name": "上場時下次計量槽消耗０",
        "desc": "上場時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 17043201,
        "name": "拍組招式後下次計量槽消耗０",
        "desc": "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。",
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
      {
        "id": 99010501,
        "name": "傷害貫通攻擊",
        "desc": "攻擊時將會發揮下列所有效果。無視對手可減輕傷害的被動技能。無視對手可避免被攻擊擊中要害的被動技能。無視對手的挺住狀態。",
        "ignoreFoePassiveDR": true,
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR 表示：引擎裡對手的減傷被動只有道館夏伯第 3 輪起的「晴天時攻擊招式威力↓５」，這組拍組的寶可夢招式不受它影響。對手場地的減輕物理／特殊傷害是場地效果、不是被動，照算。對手避免被擊中要害的被動、挺住狀態引擎不模擬，這兩部分未編碼。"
      }
    ],
    "saPassive": {
      "id": 32012201,
      "name": "合眾的黑色英雄",
      "desc": "當自己的攻擊提高時，會提高拍組招式的威力。當效果絕佳時，會提高該拍組招式的威力。在訓練家使出招式時，會提高自己的下次物理招式威力增強１階段。",
      "power": [
        {
          "scope": "sync",
          "value": 0.9,
          "cond": {
            "k": "selfStatUp",
            "stat": "atk"
          }
        },
        {
          "scope": "sync",
          "value": 0.5,
          "cond": "superEffective"
        }
      ],
      "triggers": [
        {
          "on": "afterTrainer",
          "do": [
            {
              "op": "upNext",
              "who": "self",
              "cat": "phys",
              "n": 1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：16014809 攻擊提升時拍組招式威力提升９（+90%）、16010305 拍組招式效果絕佳時威力↑５（+50%）、17045609 訓練家出招後賦予物理增強(１)９。威力依通用規則：等級 × 10%，遊戲資料沒有倍率數字。"
    },
    "grid": [
      {
        "cell": 1008900000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1008900001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1008900002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1008900003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1008900004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1008900005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008900006,
        "x": 1, "y": 1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008900007,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1008900008,
        "x": 3, "y": 1, "z": -4,
        "name": "雷擊：威力+1",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 550,
        "value": 1
      },
      {
        "cell": 1008900009,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1008900010,
        "x": 2, "y": 2, "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008900011,
        "x": 3, "y": 2, "z": -5,
        "name": "雷擊：威力+1",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 550,
        "value": 1
      },
      {
        "cell": 1008900012,
        "x": 1, "y": 3, "z": -4,
        "name": "雷擊：命中率+5",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 550,
        "value": 5
      },
      {
        "cell": 1008900013,
        "x": 2, "y": 3, "z": -5,
        "name": "雷擊：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 550,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 550,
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
        "cell": 1008900014,
        "x": 3, "y": 3, "z": -6,
        "name": "雷擊：異常機率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 550,
        "effect": {
          "id": 22010101,
          "statusChanceMultiplier": 2,
          "statusFamily": "abnormal",
          "notes": "異常機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1008900015,
        "x": 1, "y": 4, "z": -5,
        "name": "雷擊：威力+2",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 550,
        "value": 2
      },
      {
        "cell": 1008900016,
        "x": 2, "y": 4, "z": -6,
        "name": "雷擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 550,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 550,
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
        "cell": 1008900017,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008900018,
        "x": -2, "y": -1, "z": 3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1008900019,
        "x": -3, "y": -1, "z": 4,
        "name": "逆鱗：威力+2",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 200,
        "value": 2
      },
      {
        "cell": 1008900020,
        "x": -1, "y": -2, "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1008900021,
        "x": -2, "y": -2, "z": 4,
        "name": "逆鱗：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 200,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 200,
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
        "cell": 1008900022,
        "x": -3, "y": -2, "z": 5,
        "name": "逆鱗：威力+2",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 200,
        "value": 2
      },
      {
        "cell": 1008900023,
        "x": -1, "y": -3, "z": 4,
        "name": "逆鱗：威力+2",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 200,
        "value": 2
      },
      {
        "cell": 1008900024,
        "x": -2, "y": -3, "z": 5,
        "name": "逆鱗：威力+2",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 200,
        "value": 2
      },
      {
        "cell": 1008900025,
        "x": -3, "y": -3, "z": 6,
        "name": "逆鱗：對手麻痺時威力提升３",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 200,
        "effect": {
          "id": 13011203,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "moveId": 200
            }
          ],
          "notes": "等級 3 → 招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1008900026,
        "x": -1, "y": -4, "z": 5,
        "name": "混亂無效",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17010701,
          "immune": [
            "confusion"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1008900027,
        "x": -2, "y": -4, "z": 6,
        "name": "HP+30",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "hp",
        "value": 30
      },
      {
        "cell": 1008900028,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008900029,
        "x": 3, "y": -2, "z": -1,
        "name": "麻痺無效",
        "energy": 4,
        "orbs": 48,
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
        "cell": 1008900030,
        "x": 2, "y": -2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1008900031,
        "x": 1, "y": -2, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1008900032,
        "x": 3, "y": -3, "z": 0,
        "name": "追求理想！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10890,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10890,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10890,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率回復該招式的使用次數 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1008900033,
        "x": 2, "y": -3, "z": 1,
        "name": "連繫寶可夢與人類之雷擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 74800,
        "value": 25
      },
      {
        "cell": 1008900034,
        "x": 1, "y": -3, "z": 2,
        "name": "逆鱗：威力+2",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 200,
        "value": 2
      },
      {
        "cell": 1008900035,
        "x": 3, "y": -4, "z": 1,
        "name": "首次拍組招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1008900036,
        "x": 2, "y": -4, "z": 2,
        "name": "連繫寶可夢與人類之雷擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 74800,
        "value": 25
      },
      {
        "cell": 1008900037,
        "x": -2, "y": 1, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1008900038,
        "x": -3, "y": 2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008900039,
        "x": -2, "y": 2, "z": 0,
        "name": "力量強化：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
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
          "notes": "30% 機率回復該招式的使用次數 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1008900040,
        "x": -1, "y": 2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1008900041,
        "x": -3, "y": 3, "z": 0,
        "name": "逆鱗：混亂時威力提升３",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 200,
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "selfStatusKind",
                "kind": "confusion"
              },
              "moveId": 200
            }
          ],
          "notes": "等級 3 → 招式威力 +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當自己陷入混亂狀態時，會提高招式的威力。"
      },
      {
        "cell": 1008900042,
        "x": -2, "y": 3, "z": -1,
        "name": "連繫寶可夢與人類之雷擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 74800,
        "value": 25
      },
      {
        "cell": 1008900043,
        "x": -1, "y": 3, "z": -2,
        "name": "雷擊：威力+1",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 550,
        "value": 1
      },
      {
        "cell": 1008900044,
        "x": -3, "y": 4, "z": -1,
        "name": "對手麻痺時拍組招式↑３",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011003,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 3 → 拍組招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1008900045,
        "x": -2, "y": 4, "z": -2,
        "name": "連繫寶可夢與人類之雷擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 74800,
        "value": 25
      },
      {
        "cell": 1008900046,
        "x": 0, "y": 3, "z": -3,
        "name": "連繫寶可夢與人類之雷擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 74800,
        "value": 25
      },
      {
        "cell": 1008900047,
        "x": 0, "y": -3, "z": 3,
        "name": "連繫寶可夢與人類之雷擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 74800,
        "value": 25
      },
      {
        "cell": 1008900048,
        "x": 0, "y": 2, "z": -2,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1008900049,
        "x": 0, "y": 4, "z": -4,
        "name": "異常機率提升４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "statusChanceMultiplier": 5,
          "statusFamily": "abnormal",
          "notes": "異常機率提升４：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（４階 ×５），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：雷擊的麻痺 20% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1008900050,
        "x": -1, "y": 4, "z": -3,
        "name": "對手麻痺時寶可夢招式及拍組招式↑３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 13018203,
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 3 → 招式及拍組招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式和拍組招式的威力。"
      },
      {
        "cell": 1008900051,
        "x": 0, "y": -2, "z": 2,
        "name": "追求理想！：招式後下次必中要害９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10890,
        "effect": {
          "id": 17042509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10890,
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
        "desc": "招式成功時，會讓自己變成下次必中要害狀態。"
      },
      {
        "cell": 1008900052,
        "x": 0, "y": -4, "z": 4,
        "name": "拍組招式後要害率提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18047603,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的擊中要害率３階段。"
      },
      {
        "cell": 1008900053,
        "x": 1, "y": -4, "z": 3,
        "name": "追求理想！：招式後攻擊提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 10890,
        "effect": {
          "id": 18045302,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10890,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊２階段。"
      }
    ],
    "luckyExclusive": [
      {
        "id": 18020901,
        "name": "全種類下降無效",
        "desc": "所有的能力都不會降低。",
        "key": "arcLucky18020901",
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
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "arcLucky13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "arcLucky13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ]
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "arcLucky17047302",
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
        ]
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "追求理想！「當自己的氣魄沒有提高時，還會讓自己變成下次效果絕佳威力提升狀態」以 noSyncBuff 條件編碼；速度／命中率提升與防禦下降照說明編碼。",
      "雷擊的麻痺機率 20% 照說明編碼；異常機率提升１用本專案既有的「等級＋1」約定（×２），是推測。",
      "role／exRole／rarity 以 PoMaTools 為準（體系 strikeP、EX 體系 field、★5）；PoMaTools 標示有 EX 立繪，立繪不影響計算。",
      "被動「傷害貫通攻擊」用 ignoreFoePassiveDR：不受道館夏伯「晴天時攻擊招式威力↓５」影響；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。",
      "石盤「異常機率提升４」沒有綁招式，依「等級＋1」約定編成 ×５，套用到所有寶可夢招式（雷擊的麻痺 20% → 100%），是推測。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
