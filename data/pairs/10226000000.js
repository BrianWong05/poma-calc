/* 歲星＆坦克臭鼬 — 來源：brybry 2.75 遊戲資料表（trainerId 10226000000，初登場 v2.72.0） */
(function (root) {
  const PAIR = {
    "id": "10226000000",
    "releaseDate": "2026-09-16",
    "name": "歲星＆坦克臭鼬",
    "short": "歲星",
    "mon": "坦克臭鼬",
    "type": "poison",
    "weak": "ground",
    "role": "support",
    "rarity": 5,
    "category": "variety",
    "exRole": "field",
    "tags": [
      "毒",
      "神奧",
      "邪惡組織",
      "組隊對戰"
    ],
    "themeSkills": [
      {
        "tag": "毒",
        "hp": 60
      },
      {
        "tag": "神奧",
        "hp": 13
      },
      {
        "tag": "邪惡組織",
        "hp": 13
      },
      {
        "tag": "組隊對戰",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        98,
        176,
        251,
        548,
        612,
        676,
        868
      ],
      "atk": [
        13,
        36,
        57,
        134,
        150,
        166,
        214
      ],
      "def": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "spa": [
        13,
        38,
        62,
        150,
        170,
        190,
        250
      ],
      "spd": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "spe": [
        12,
        49,
        85,
        228,
        256,
        284,
        368
      ]
    },
    "moves": [
      {
        "id": 474,
        "name": "毒液衝擊",
        "desc": "當對手陷入中毒或劇毒狀態時，威力會變成２倍。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 42,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "powerIf": [
          {
            "cond": {
              "k": "targetStatusKind",
              "kind": "poison"
            },
            "mult": 2,
            "label": "對手中毒或劇毒"
          }
        ],
        "notes": "威力變成２倍：中毒和劇毒都算。"
      },
      {
        "id": 19031,
        "name": "特攻強化Ｇ",
        "desc": "提高我方全體拍組的特攻２階段。",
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
            "stat": "spa",
            "n": 2
          }
        ]
      },
      {
        "id": 92,
        "name": "劇毒",
        "desc": "讓對手陷入劇毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic"
          }
        ]
      },
      {
        "id": 12269,
        "name": "哦～你挺強的嘛",
        "desc": "提高我方全體拍組的防禦和特防４階段。讓自己變成附帶回復狀態。",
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
          }
        ],
        "notes": "「讓自己變成附帶回復狀態」是回復 HP，不影響輸出，未編碼。"
      }
    ],
    "sync": {
      "id": 129600,
      "name": "又酷又熱情的幹部之毒之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "poison",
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
        "id": 99050001,
        "name": "瀰漫四周的毒液的臭氣",
        "desc": "在寶可夢首次使出變化招式時，會將領域變成劇毒領域。使出變化招式讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "zone",
                "type": "poison"
              }
            ]
          },
          {
            "on": "afterMove",
            "moveId": 92,
            "if": {
              "k": "inflictedOnTarget",
              "kind": "toxic"
            },
            "do": [
              {
                "op": "status",
                "who": "opps",
                "kind": "toxic"
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：19070901 寶可夢首次使出變化招式時變成劇毒領域、17041109 變化招式賦予異常狀態Ｇ９。「寶可夢首次使出變化招式」只算引擎裡的寶可夢變化招式（劇毒）；特攻強化Ｇ在引擎裡算道具類招式，不會觸發。劇毒成功讓目標新陷入劇毒時，才向其他對手擴散。"
      },
      {
        "id": 11016809,
        "name": "攻擊中毒中的對手時ＨＰ回復Ｇ９",
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會回復我方全體拍組的ＨＰ。",
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。"
      },
      {
        "id": 13025103,
        "name": "對手中毒時拍組招式↑Ｇ３",
        "desc": "當攻擊對象陷入中毒或劇毒狀態時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.3,
            "cond": {
              "k": "targetStatusKind",
              "kind": "poison"
            },
            "who": "allies"
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1022600000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022600001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022600002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022600003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022600004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022600005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022600006,
        "x": 1, "y": 1, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022600007,
        "x": 2, "y": 1, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022600008,
        "x": 1, "y": 2, "z": -3,
        "name": "毒液衝擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 474,
        "value": 4
      },
      {
        "cell": 1022600009,
        "x": 3, "y": 1, "z": -4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022600010,
        "x": 2, "y": 2, "z": -4,
        "name": "毒液衝擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 474,
        "value": 4
      },
      {
        "cell": 1022600011,
        "x": 1, "y": 3, "z": -4,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1022600012,
        "x": 3, "y": 2, "z": -5,
        "name": "毒液衝擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 474,
        "value": 4
      },
      {
        "cell": 1022600013,
        "x": 2, "y": 3, "z": -5,
        "name": "特攻強化Ｇ：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "moveId": 19031,
        "kind": "passive",
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19031,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19031,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。特攻強化Ｇ在引擎裡是道具類招式，所以用 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1022600014,
        "x": 1, "y": 4, "z": -5,
        "name": "攻擊中毒中的對手時能力下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18110409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "poison"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力１階段。"
      },
      {
        "cell": 1022600015,
        "x": 3, "y": 3, "z": -6,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1022600016,
        "x": 2, "y": 4, "z": -6,
        "name": "特攻強化Ｇ：招式後特攻提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "moveId": 19031,
        "kind": "passive",
        "effect": {
          "id": 18048601,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19031,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1022600017,
        "x": -2, "y": 0, "z": 2,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": null,
          "statImmune": [
            "spd"
          ]
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1022600018,
        "x": -3, "y": 0, "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022600019,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022600020,
        "x": -2, "y": -1, "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022600021,
        "x": -3, "y": -1, "z": 4,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1022600022,
        "x": -1, "y": -2, "z": 3,
        "name": "超能力屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24011101,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到超能力屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1022600023,
        "x": -2, "y": -2, "z": 4,
        "name": "劇毒領域時招式計量槽加速２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011902,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "poison"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為劇毒領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1022600024,
        "x": -3, "y": -2, "z": 5,
        "name": "劇毒領域時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19026403,
          "extends": [
            {
              "field": "zone",
              "key": "poison",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成劇毒領域的瞬間在場上時，會延長劇毒領域的持續時間。"
      },
      {
        "cell": 1022600025,
        "x": -1, "y": -3, "z": 4,
        "name": "拍組招式後ＨＰ中回復Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11010701,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      },
      {
        "cell": 1022600026,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022600027,
        "x": 2, "y": -3, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022600028,
        "x": 1, "y": -3, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022600029,
        "x": 3, "y": -4, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022600030,
        "x": 2, "y": -4, "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022600031,
        "x": 1, "y": -4, "z": 3,
        "name": "劇毒：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 92,
        "value": 10
      },
      {
        "cell": 1022600032,
        "x": 3, "y": -5, "z": 2,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": null,
          "immune": [
            "poison",
            "toxic"
          ]
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1022600033,
        "x": 2, "y": -5, "z": 3,
        "name": "劇毒：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "moveId": 92,
        "kind": "passive",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 92,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1022600034,
        "x": 1, "y": -5, "z": 4,
        "name": "攻擊中毒中的對手時計量槽↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12022909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "poison"
              },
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
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1022600035,
        "x": 3, "y": -6, "z": 3,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1022600036,
        "x": 2, "y": -6, "z": 4,
        "name": "哦～你挺強的嘛：訓練家出招後賦予特殊增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "moveId": 12269,
        "kind": "passive",
        "effect": {
          "id": 17046209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12269,
              "do": [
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
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1022600037,
        "x": -2, "y": 2, "z": 0,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022600038,
        "x": -1, "y": 2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022600039,
        "x": -3, "y": 3, "z": 0,
        "name": "毒液衝擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 474,
        "value": 4
      },
      {
        "cell": 1022600040,
        "x": -2, "y": 3, "z": -1,
        "name": "毒液衝擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 474,
        "value": 4
      },
      {
        "cell": 1022600041,
        "x": -1, "y": 3, "z": -2,
        "name": "對手中毒傷害增加２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050302,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的中毒及劇毒傷害。"
      },
      {
        "cell": 1022600042,
        "x": -3, "y": 4, "z": -1,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1022600043,
        "x": -2, "y": 4, "z": -2,
        "name": "毒液衝擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "moveId": 474,
        "kind": "passive",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 474,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1022600044,
        "x": -1, "y": 4, "z": -3,
        "name": "首次拍組招式後挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17043401,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1022600045,
        "x": -3, "y": 5, "z": -2,
        "name": "首次拍組招式後賦予特殊增強Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17069101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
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
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1022600046,
        "x": 0, "y": 3, "z": -3,
        "name": "又酷又熱情的幹部之毒之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 129600,
        "value": 25
      },
      {
        "cell": 1022600047,
        "x": 0, "y": -3, "z": 3,
        "name": "又酷又熱情的幹部之毒之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 129600,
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
      "瀰漫四周的毒液的臭氣：「寶可夢首次使出變化招式」只算引擎裡的寶可夢變化招式（劇毒）；特攻強化Ｇ在引擎裡是道具類招式（Move.user 為寶可夢、u3=2），不會觸發。劇毒成功讓目標新陷入劇毒時，才向其他對手擴散（子被動 17041109 變化招式賦予異常狀態Ｇ９）。",
      "攻擊中毒中的對手時能力下降９：降低對手的是隨機一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "哦～你挺強的嘛的「附帶回復狀態」、被動「攻擊中毒中的對手時ＨＰ回復Ｇ９」、「對手中毒傷害增加２」（增加中毒傷害）、「首次拍組招式後挺住」和「超能力屬性防守」都不影響輸出，未編碼。",
      "毒之光線：「沒有追加效果。」",
      "石盤 13060202／12020103 等有機率的效果依設定當作沒發生或發生。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
