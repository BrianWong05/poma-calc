/* 莎莉娜（2021春季）＆風妖精 — 來源：brybry 遊戲資料表（trainerId 10130400000，2026-12-14 取得，首次推出 2021-01-29）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10130400000",
    "releaseDate": "2021-01-29",
    "name": "莎莉娜（2021春季）＆風妖精",
    "short": "莎莉娜（2021春季）",
    "mon": "風妖精",
    "type": "fairy",
    "weak": "poison",
    "role": "tech",
    "exRole": "support",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "妖精",
      "卡洛斯",
      "季節服裝",
      "甜點愛好者",
      "烹飪"
    ],
    "themeSkills": [
      {
        "tag": "妖精",
        "type": "fairy",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "卡洛斯",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "甜點愛好者",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "烹飪",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        104,
        173,
        239,
        503,
        559,
        615,
        783
      ],
      "atk": [
        12,
        52,
        91,
        245,
        277,
        309,
        405
      ],
      "def": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spa": [
        19,
        68,
        113,
        300,
        340,
        380,
        500
      ],
      "spd": [
        11,
        34,
        55,
        143,
        159,
        175,
        223
      ],
      "spe": [
        22,
        71,
        116,
        303,
        343,
        383,
        503
      ]
    },
    "moves": [
      {
        "id": 585,
        "name": "月亮之力",
        "desc": "有３０％的機率會降低對手的特攻１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 98,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1,
            "chance": 0.3
          }
        ]
      },
      {
        "id": 78,
        "name": "麻痺粉",
        "desc": "讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "grass",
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
        "id": 178,
        "name": "棉孢子",
        "desc": "降低對手的速度２階段。",
        "group": "move",
        "type": "grass",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -2
          }
        ]
      },
      {
        "id": 11304,
        "name": "敬請享用！",
        "desc": "提高自己的特攻１階段。提高我方全體拍組的速度２階段。讓自己變成下次計量槽消耗０狀態。",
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
            "who": "self",
            "stat": "spa",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 2
          },
          {
            "op": "freeNext",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 82900,
      "name": "微苦香甜之妖精光線",
      "desc": "當對手陷入麻痺狀態時，威力會提高。",
      "group": "sync",
      "type": "fairy",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "targetStatusKind",
            "kind": "paralysis"
          },
          "mult": 2,
          "label": "對手麻痺"
        }
      ],
      "notes": "「當對手陷入麻痺狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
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
      },
      {
        "id": 13012301,
        "name": "依速度升幅威力提升",
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。",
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
      {
        "id": 17041109,
        "name": "變化招式賦予異常狀態Ｇ９",
        "desc": "使出變化招式讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 78,
            "if": {
              "k": "inflictedOnTarget",
              "kind": "paralysis"
            },
            "do": [
              {
                "op": "status",
                "who": "opps",
                "kind": "paralysis"
              }
            ]
          }
        ],
        "notes": "莎莉娜唯一會讓對手陷入異常狀態的變化招式是麻痺粉（麻痺），所以編成麻痺粉成功讓目標新陷入麻痺時，才向其他對手擴散（沿用既有拍組檔對同一被動的編法）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1013040000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013040001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013040002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013040003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013040004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013040005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013040006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013040007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013040008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013040009,
        "x": 3, "y": 1, "z": -4,
        "energy": 6,
        "orbs": 72,
        "name": "中毒無效",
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
        "cell": 1013040010,
        "x": 2, "y": 2, "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "月亮之力：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 585,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 585,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1013040011,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "月亮之力：威力+3",
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1013040012,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "月亮之力：威力+3",
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1013040013,
        "x": 2, "y": 3, "z": -5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1013040014,
        "x": 1, "y": 4, "z": -5,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 3,
        "name": "HP+30",
        "kind": "stat",
        "stat": "hp",
        "value": 30
      },
      {
        "cell": 1013040015,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "月亮之力：威力+3",
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1013040016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特攻降幅威力↑",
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
        "cell": 1013040017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013040018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013040019,
        "x": -2, "y": 0, "z": 2,
        "energy": 7,
        "orbs": 84,
        "name": "敬請享用！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11304,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11304,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11304,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1013040020,
        "x": -3, "y": 0, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "上場時速度提升１",
        "kind": "passive",
        "effect": {
          "id": 18041801,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會提高自己的速度１階段。"
      },
      {
        "cell": 1013040021,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013040022,
        "x": -2, "y": -1, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1013040023,
        "x": -3, "y": -1, "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1013040024,
        "x": -1, "y": -2, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "速度下降無效",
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
        "cell": 1013040025,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手麻痺時威力提升５",
        "kind": "passive",
        "effect": {
          "id": 13011205,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 5 → 招式威力 +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1013040026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013040027,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013040028,
        "x": 2, "y": -2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "棉孢子：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 178,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 178,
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
        "cell": 1013040029,
        "x": 1, "y": -2, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "月亮之力：威力+3",
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1013040030,
        "x": 3, "y": -3, "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時招式計量槽加速３",
        "kind": "passive",
        "effect": {
          "id": 12010203,
          "gaugeAccel": [
            {
              "n": 3,
              "cond": "sunny"
            }
          ],
          "notes": "晴天時招式計量槽加速３（沿用其他拍組對同類被動的編碼：加速值 = 等級）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1013040031,
        "x": 2, "y": -3, "z": 1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1013040032,
        "x": 1, "y": -3, "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "晴天時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "晴天時回復自己的 HP 只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1013040033,
        "x": 3, "y": -4, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時異常無效",
        "kind": "passive",
        "effect": {
          "id": 17011001,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": "sunny"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，不會陷入異常狀態。"
      },
      {
        "cell": 1013040034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "敬請享用！：招式後計數加速２",
        "kind": "passive",
        "moveId": 11304,
        "effect": {
          "id": 15010602,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11304,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率發動拍組招式所需的行動數 −1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1013040035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013040036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013040037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013040038,
        "x": -3, "y": 4, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013040039,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "麻痺粉：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 78,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 78,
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
        "cell": 1013040040,
        "x": -3, "y": 5, "z": -2,
        "energy": 4,
        "orbs": 48,
        "name": "特攻下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1013040041,
        "x": -1, "y": 4, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "麻痺粉：異常狀態命中率提升１",
        "kind": "passive",
        "moveId": 78,
        "effect": {
          "id": 18050301,
          "notes": "「提高賦予異常狀態的變化招式的成功率」：官方效果資料 18050301 是 ×２，但引擎沒有變化招式命中率的設定（引擎一律當作命中），未模擬。"
        },
        "encoded": false,
        "desc": "提高賦予異常狀態的變化招式的成功率。"
      },
      {
        "cell": 1013040042,
        "x": -2, "y": 5, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1013040043,
        "x": -3, "y": 6, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "依速度升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16010501,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "value": 0
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010501），速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1013040044,
        "x": -1, "y": 5, "z": -4,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 3,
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
        "cell": 1013040045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "月亮之力：場地貫通攻擊",
        "kind": "passive",
        "moveId": 585,
        "effect": {
          "id": 19010101,
          "ignoreFoeFieldDR": true,
          "notes": "「攻擊時不會因對手場地的效果而減輕傷害」用 ignoreFoeFieldDR 表示，只對月亮之力：對手場地的減輕特殊傷害（道館娜姿第 3 輪起、帕希歐塔部分關卡）不再 ×2/3。"
        },
        "encoded": true,
        "desc": "攻擊時不會因對手場地的效果而減輕傷害。"
      },
      {
        "cell": 1013040046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "微苦香甜之妖精光線：威力+25",
        "kind": "power",
        "moveId": 82900,
        "value": 25
      },
      {
        "cell": 1013040047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "微苦香甜之妖精光線：威力+25",
        "kind": "power",
        "moveId": 82900,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        ]
      },
      {
        "key": "ex17085605",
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
        ]
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 技術型（Trainer.role 3）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 輔助型取自 PoMaTools（meta.exRole 2，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2021-01-29 取自 PoMaTools 的 _startDate（1611900000000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null。",
      "「敬請享用！」是訓練家招式，不耗計量槽（gauge 0），使用次數 2 次，對象是我方全體；石盤上掛在它身上的「招式後招式次數回復２」「招式後計數加速２」依規則用 afterTrainer 加 moveId。",
      "沒有模擬的被動：晴天時 HP 回復、異常狀態命中率提升（變化招式成功率，引擎一律當作命中）。這些都不影響這個計算器的輸出或引擎沒有對應設定。石盤「月亮之力：場地貫通攻擊」用 ignoreFoeFieldDR，月亮之力不受對手場地的減輕特殊傷害影響。",
      "「月亮之力」降特攻 30%、「招式後招式計量槽增加３」40%、「招式後招式計量槽增加２」30%、「招式後招式次數回復２」30%、「招式後計數加速２」30% 都依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "「依對手特攻降幅威力↑」「依速度升幅威力提升」「依對手速度降幅威力提升」依官方效果資料 13011901、13012301、13013201，招式每階 +5%、最多 +30%；「對手麻痺時威力提升５」用階級 × 10% = +50%（FORMAT.md 的規則）；「晴天時招式計量槽加速３」的加速值 3 沿用等級 = 加速值的既有寫法。「依速度升幅拍組招式↑」依官方效果資料 16010501 逐階計算。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000289，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
