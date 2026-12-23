/* 電次（2022新春）＆電擊魔獸 — 來源：brybry 遊戲資料表（trainerId 10115400000，2026-12-14 取得，首次推出 2022-01-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10115400000",
    "releaseDate": "2022-01-01",
    "name": "電次（2022新春）＆電擊魔獸",
    "short": "電次（2022新春）",
    "mon": "電擊魔獸",
    "type": "electric",
    "weak": "ground",
    "role": "strikeS",
    "exRole": "tech",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "電",
      "神奧",
      "季節服裝",
      "機械愛好者",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "電",
        "type": "electric",
        "atk": 30
      },
      {
        "tag": "神奧",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "機械愛好者",
        "atk": 9
      },
      {
        "tag": "鬥志昂揚",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        87,
        153,
        216,
        469,
        521,
        573,
        729
      ],
      "atk": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        11,
        29,
        47,
        113,
        125,
        137,
        173
      ],
      "spa": [
        24,
        84,
        141,
        372,
        420,
        468,
        612
      ],
      "spd": [
        17,
        36,
        54,
        120,
        132,
        144,
        180
      ],
      "spe": [
        18,
        64,
        106,
        282,
        318,
        354,
        462
      ]
    },
    "moves": [
      {
        "id": 435,
        "name": "放電",
        "desc": "有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 92,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 19030,
        "name": "特攻強化",
        "desc": "提高自己的特攻２階段。",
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
            "stat": "spa",
            "n": 2
          }
        ]
      },
      {
        "id": 87,
        "name": "打雷",
        "desc": "當天氣為下雨時，攻擊必定會命中。有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 124,
        "acc": 70,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "sureHitIf": "rain",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.3
          }
        ],
        "notes": "「當天氣為下雨時，攻擊必定會命中」以 sureHitIf 表示。"
      },
      {
        "id": 11154,
        "name": "來場興奮的對戰！",
        "desc": "提高自己的速度２階段。提高自己的命中率和擊中要害率１階段。",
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
            "stat": "crit",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 86800,
      "name": "望來年精彩燦爛之電之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "electric",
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
        "id": 17046409,
        "name": "效果絕佳時下次效果絕佳威力提升９",
        "desc": "當招式的效果絕佳時，會讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "superEffective",
            "do": [
              {
                "op": "seNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「當招式的效果絕佳時」以 afterAttackHit 加 if: superEffective 表示（至少一個被打中的對手弱點是這招的屬性）。"
      },
      {
        "id": 17046002,
        "name": "效果絕佳時下次不消耗計量槽２",
        "desc": "當招式的效果絕佳時，有３０％的機率會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "superEffective",
            "do": [
              {
                "op": "freeNext",
                "who": "self",
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 19021801,
        "name": "首次拍組招式後變成電氣場地",
        "desc": "首次使出拍組招式時，會將場地變成電氣場地。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "terrain",
                "type": "electric",
                "ex": false
              }
            ]
          }
        ],
        "notes": "「首次使出拍組招式時」以首次拍組招式後（afterSync first）設定電氣場地表示。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011540000,
        "x": 1,
        "y": 0,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011540001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011540002,
        "x": 0,
        "y": -1,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011540003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011540004,
        "x": -1,
        "y": 1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011540005,
        "x": 0,
        "y": 1,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011540006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011540007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011540008,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1011540009,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 4,
        "orbs": 48,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1011540010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "放電：威力+3",
        "kind": "power",
        "moveId": 435,
        "value": 3
      },
      {
        "cell": 1011540011,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "放電：威力+3",
        "kind": "power",
        "moveId": 435,
        "value": 3
      },
      {
        "cell": 1011540012,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "放電：威力+3",
        "kind": "power",
        "moveId": 435,
        "value": 3
      },
      {
        "cell": 1011540013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "放電：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 435,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 435,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011540014,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "寶可夢出招後速度↑９",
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
          ],
          "notes": "階級 9 → 必定發動；說明寫「在寶可夢使出招式時」，只算寶可夢招式（afterMove）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的速度１階段。"
      },
      {
        "cell": 1011540015,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式瞄準要害１",
        "kind": "passive",
        "effect": {
          "id": 18050901,
          "critStage": [
            {
              "scope": "sync",
              "n": 1
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1011540016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依速度升幅威力提升",
        "kind": "passive",
        "effect": {
          "id": 13012301,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1011540017,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011540018,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "打雷：威力+3",
        "kind": "power",
        "moveId": 87,
        "value": 3
      },
      {
        "cell": 1011540019,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 4,
        "orbs": 48,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1011540020,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "打雷：威力+3",
        "kind": "power",
        "moveId": 87,
        "value": 3
      },
      {
        "cell": 1011540021,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "打雷：威力+3",
        "kind": "power",
        "moveId": 87,
        "value": 3
      },
      {
        "cell": 1011540022,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 4,
        "orbs": 48,
        "name": "打雷：命中率+10",
        "kind": "accuracy",
        "moveId": 87,
        "value": 10
      },
      {
        "cell": 1011540023,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "上場時命中率提升１",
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
        "cell": 1011540024,
        "x": -2,
        "y": -3,
        "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "打雷：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 87,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 87,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011540025,
        "x": -3,
        "y": -3,
        "z": 6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "打雷：命中率+10",
        "kind": "accuracy",
        "moveId": 87,
        "value": 10
      },
      {
        "cell": 1011540026,
        "x": -1,
        "y": -4,
        "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "打雷：對手麻痺時威力提升２",
        "kind": "passive",
        "moveId": 87,
        "effect": {
          "id": 13011202,
          "power": [
            {
              "scope": "move",
              "moveId": 87,
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 2 → 招式威力 +20%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1011540027,
        "x": -2,
        "y": -4,
        "z": 6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "打雷：效果絕佳時計數加速１",
        "kind": "passive",
        "moveId": 87,
        "effect": {
          "id": 15011301,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 87,
              "if": "superEffective",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的效果絕佳時，有２０％的機率會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1011540028,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011540029,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1011540030,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "放電：威力+3",
        "kind": "power",
        "moveId": 435,
        "value": 3
      },
      {
        "cell": 1011540031,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011540032,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "對手麻痺時拍組招式↑３",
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
        "cell": 1011540033,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特攻強化：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19030,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19030,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19030,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。特攻強化是道具類招式（group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011540034,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "放電：威力+3",
        "kind": "power",
        "moveId": 435,
        "value": 3
      },
      {
        "cell": 1011540035,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "對手麻痺時拍組招式↑５",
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
          "notes": "等級 5 → 拍組招式威力 +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1011540036,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "首次拍組招式後下次效果絕佳威力提升",
        "kind": "passive",
        "effect": {
          "id": 17045101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1011540037,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "麻痺無效",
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
        "cell": 1011540038,
        "x": -3,
        "y": 2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011540039,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "打雷：威力+3",
        "kind": "power",
        "moveId": 87,
        "value": 3
      },
      {
        "cell": 1011540040,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011540041,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "效果絕佳時擊中要害率提升９",
        "kind": "passive",
        "effect": {
          "id": 18051209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "superEffective",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「當招式的效果絕佳時」以 afterAttackHit 加 if: superEffective 表示（至少一個被打中的對手弱點是這招的屬性）。"
        },
        "encoded": true,
        "desc": "當招式的效果絕佳時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1011540042,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "來場興奮的對戰！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11154,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11154,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11154,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011540043,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "電氣場地時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17042801,
          "notes": "電氣場地時寶可夢每次行動後回復自己的 HP：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1011540044,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "效果絕佳時特攻提升９",
        "kind": "passive",
        "effect": {
          "id": 18051309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "superEffective",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「當招式的效果絕佳時」以 afterAttackHit 加 if: superEffective 表示（至少一個被打中的對手弱點是這招的屬性）。"
        },
        "encoded": true,
        "desc": "當招式的效果絕佳時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1011540045,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "拍組招式效果絕佳時威力↑３",
        "kind": "passive",
        "effect": {
          "id": 16010303,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": "superEffective"
            }
          ],
          "notes": "階級 3 × 10% = +30%（官方效果資料 16010303）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組招式的威力。"
      },
      {
        "cell": 1011540046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "望來年精彩燦爛之電之光線：威力+25",
        "kind": "power",
        "moveId": 86800,
        "value": 25
      },
      {
        "cell": 1011540047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "望來年精彩燦爛之電之光線：威力+25",
        "kind": "power",
        "moveId": 86800,
        "value": 25
      },
      {
        "cell": 1011540048,
        "x": 0,
        "y": 2,
        "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1011540049,
        "x": 0,
        "y": 4,
        "z": -4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "name": "首次攻擊時變成電氣場地",
        "kind": "passive",
        "effect": {
          "id": 19066401,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "terrain",
                  "type": "electric",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將場地變成電氣場地。"
      },
      {
        "cell": 1011540050,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 5,
        "name": "電氣場地時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19026603,
          "extends": [
            {
              "field": "terrain",
              "key": "electric",
              "sec": 30
            }
          ],
          "notes": "延長３ = 階級 3 × 10 秒。"
        },
        "encoded": true,
        "desc": "場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。"
      },
      {
        "cell": 1011540051,
        "x": 0,
        "y": -2,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1011540052,
        "x": 0,
        "y": -4,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "效果絕佳時威力提升５",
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
          "notes": "階級 5 × 10% = +50%（官方效果資料 13010405）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1011540053,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "拍組招式效果絕佳時威力↑９",
        "kind": "passive",
        "effect": {
          "id": 16010309,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "superEffective"
            }
          ],
          "notes": "階級 9 × 10% = +90%（官方效果資料 16010309）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組招式的威力。"
      }
    ],
    "luckyExclusive": [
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
        "notes": "階級 5 × 10% = +50%（通用規則）。"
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
        "notes": "階級 3 × 10% = +30%（通用規則）。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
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
        ]
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 特殊攻擊型（Trainer.role 1）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 技術型（引擎 tech）取自 PoMaTools（meta.exRole 3，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2022-01-01 取自 PoMaTools 的 _startDate（UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null。拍組招式「望來年精彩燦爛之電之光線」沒有追加效果，只有威力 250。",
      "「特攻強化」在遊戲資料裡是寶可夢使用的道具類招式（Move.user Pokemon、u3=2，不耗計量槽，使用次數 2 次），引擎歸為 item，石盤上掛在它身上的「招式後次數回復２」依規則用 afterTrainer 加 moveId。「來場興奮的對戰！」是訓練家招式（不耗計量槽，使用次數 2 次，對象自己）：提高自己的速度２階段、命中率１階段和擊中要害率１階段。",
      "沒有模擬的效果：電氣場地時 HP 回復。「當招式的效果絕佳時…」的被動和石盤以 afterAttackHit 加 if: superEffective 表示。",
      "「放電」「打雷」的麻痺 30%、「招式後招式計量槽增加２」30%、「招式後次數回復２」30% 都依「有機率的追加效果」設定表示（預設當作沒發生）。「招式後速度提升９」視為必定發動。「依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%；「對手麻痺時威力提升２」「對手麻痺時拍組招式威力」「拍組招式效果絕佳時威力↑３」用階級 × 10%（FORMAT.md 的規則）。「打雷」下雨時必中以 sureHitIf 表示。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。石盤有兩格「打雷：命中率+10」（Ability.type 10，kind accuracy）。專屬幸運技能（PotentialItem 540000000343，PotentialLot 707004 三選一）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２。",
      "石盤 cellId 1011540048–1011540053 這 6 格取自遊戲 2.76（AbilityPanel 的時程 chara_8120_0108_FOREVER，2027-01-08 06:00 UTC 開放）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
