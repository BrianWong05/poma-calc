/* 布拉塔諾＆小火龍 — 來源：brybry 遊戲資料表（trainerId 10136000003，2026-12-13 取得，v2.75.0 新增，首次推出 2026-12-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10136000003",
    "releaseDate": "2026-12-01",
    "name": "布拉塔諾＆小火龍",
    "short": "布拉塔諾",
    "mon": "小火龍",
    "type": "fire",
    "weak": "rock",
    "role": "field",
    "rarity": 5,
    "category": "bpMaster",
    "exRole": "support",
    "tags": [
      "火",
      "卡洛斯",
      "知識豐富",
      "研究者"
    ],
    "themeSkills": [
      {"tag": "火", "hp": 24, "spe": 24},
      {"tag": "卡洛斯", "hp": 7, "spe": 7},
      {"tag": "知識豐富", "hp": 8, "spe": 8},
      {"tag": "研究者", "hp": 8, "spe": 8}
    ],
    "stats": {
      "hp": [
        110,
        185,
        257,
        543,
        603,
        663,
        843
      ],
      "atk": [
        14,
        67,
        118,
        316,
        360,
        404,
        536
      ],
      "def": [
        13,
        36,
        57,
        145,
        161,
        177,
        225
      ],
      "spa": [
        16,
        73,
        127,
        336,
        380,
        424,
        556
      ],
      "spd": [
        16,
        39,
        60,
        148,
        164,
        180,
        228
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
        "id": 83,
        "name": "火焰旋渦",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 38,
        "acc": 85,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap"
          }
        ]
      },
      {
        "id": 19160,
        "name": "絕佳強化",
        "desc": "讓我方變成下次效果絕佳威力提升狀態。",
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
            "op": "seNext",
            "who": "allyTarget"
          }
        ]
      },
      {
        "id": 241,
        "name": "大晴天",
        "desc": "會將天氣變成日照強烈的狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ]
      },
      {
        "id": 11368,
        "name": "要好好享受喔！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。提高我方的特攻４階段。提高我方的命中率１階段。提高我方的擊中要害率２階段。",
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
            "n": -1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 132200,
      "name": "驗證光彩之火之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fire",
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
        "id": 28020301,
        "name": "火之領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有火標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "火",
            "cap": 0.2
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 18118509,
        "name": "攻擊時特防下降２階段９",
        "desc": "使出招式攻擊成功時，會降低對手的特防２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -2
              }
            ]
          }
        ]
      },
      {
        "id": 17078409,
        "name": "晴天時攻擊時下次不消耗計量槽９",
        "desc": "當天氣為日照強烈且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "sunny",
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
        "id": 17085701,
        "name": "寶可夢首次使出變化招式時特殊增強Ｇ１",
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1013600300,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013600301,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013600302,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013600303,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013600304,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013600305,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013600306,
        "x": 2, "y": -1, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013600307,
        "x": 3, "y": -1, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013600308,
        "x": 2, "y": 0, "z": -2,
        "name": "火焰旋渦：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 83,
        "value": 4
      },
      {
        "cell": 1013600309,
        "x": 1, "y": 1, "z": -2,
        "name": "火焰旋渦：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 83,
        "value": 4
      },
      {
        "cell": 1013600310,
        "x": 1, "y": 2, "z": -3,
        "name": "火焰旋渦：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 83,
        "value": 4
      },
      {
        "cell": 1013600311,
        "x": 2, "y": 1, "z": -3,
        "name": "攻擊束縛中的對手時速度下降9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18109709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "trap"
              },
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
        "desc": "當對手陷入束縛狀態且使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1013600312,
        "x": 3, "y": 0, "z": -3,
        "name": "要好好享受喔！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11368,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11368,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11368,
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
        "cell": 1013600313,
        "x": 2, "y": 2, "z": -4,
        "name": "對手束縛時威力提升3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012803,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1013600314,
        "x": 3, "y": 1, "z": -4,
        "name": "上場時擊中要害率提升1",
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
        "cell": 1013600315,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013600316,
        "x": -2, "y": -1, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013600317,
        "x": -1, "y": -2, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013600318,
        "x": -3, "y": -1, "z": 4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013600319,
        "x": -2, "y": -2, "z": 4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013600320,
        "x": -1, "y": -3, "z": 4,
        "name": "火焰旋渦：命中率+5",
        "energy": 3,
        "orbs": 36,
        "kind": "accuracy",
        "moveId": 83,
        "value": 5
      },
      {
        "cell": 1013600321,
        "x": -3, "y": -2, "z": 5,
        "name": "晴天時攻擊招式威力↓2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當天氣為日照強烈時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1013600322,
        "x": -2, "y": -3, "z": 5,
        "name": "火焰旋渦：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 83,
        "value": 10
      },
      {
        "cell": 1013600323,
        "x": -1, "y": -4, "z": 5,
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
        "cell": 1013600324,
        "x": -3, "y": -3, "z": 6,
        "name": "對手束縛時拍組招式↑9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16015009,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1013600325,
        "x": -2, "y": -4, "z": 6,
        "name": "攻擊時能力下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1013600326,
        "x": 1, "y": -2, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013600327,
        "x": 2, "y": -3, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013600328,
        "x": 1, "y": -3, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013600329,
        "x": 3, "y": -4, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013600330,
        "x": 2, "y": -4, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013600331,
        "x": 1, "y": -4, "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013600332,
        "x": 3, "y": -5, "z": 2,
        "name": "晴天時ＨＰ回復1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1013600333,
        "x": 2, "y": -5, "z": 3,
        "name": "晴天時招式計量槽加速2",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010202,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1013600334,
        "x": 1, "y": -5, "z": 4,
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
        "cell": 1013600335,
        "x": 3, "y": -6, "z": 3,
        "name": "絕佳強化：我方中招後賦予拍組招式增強(２)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17075609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "sync",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次拍組招式威力增強２階段。"
      },
      {
        "cell": 1013600336,
        "x": 2, "y": -6, "z": 4,
        "name": "大晴天：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 241,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 241,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 241,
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
        "cell": 1013600337,
        "x": -2, "y": 1, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013600338,
        "x": -3, "y": 2, "z": 1,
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
        "cell": 1013600339,
        "x": -2, "y": 2, "z": 0,
        "name": "火焰旋渦：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 83,
        "value": 4
      },
      {
        "cell": 1013600340,
        "x": -1, "y": 2, "z": -1,
        "name": "火焰旋渦：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 83,
        "value": 4
      },
      {
        "cell": 1013600341,
        "x": -3, "y": 3, "z": 0,
        "name": "火焰旋渦：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 83,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 83,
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
        "cell": 1013600342,
        "x": -2, "y": 3, "z": -1,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1013600343,
        "x": -1, "y": 3, "z": -2,
        "name": "絕佳強化：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19160,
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
        "cell": 1013600344,
        "x": -3, "y": 4, "z": -1,
        "name": "絕佳強化：我方中招後賦予特殊增強(１)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17061309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1013600345,
        "x": -2, "y": 4, "z": -2,
        "name": "首次訓練家招式後計數加速1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15013601,
          "triggers": [
            {
              "on": "afterTrainer",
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
        "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1013600346,
        "x": 0, "y": -3, "z": 3,
        "name": "驗證光彩之火之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 132200,
        "value": 25
      },
      {
        "cell": 1013600347,
        "x": 0, "y": 3, "z": -3,
        "name": "驗證光彩之火之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 132200,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "火之領袖：我方全體拍組的招式威力 +10%，我方每多 1 對火標籤拍組 +5%（最多 +20%）；「減輕我方受到招式攻擊時的傷害」不影響輸出，未編碼。",
      "要好好享受喔！：對象是我方 1 對拍組，特攻、命中率、擊中要害率只加在被選中的那一對，發動拍組招式所需的行動數 −1 是全隊共用的倒數。",
      "絕佳強化：讓被選中的我方拍組變成下次效果絕佳威力提升狀態。",
      "石盤未編碼「晴天時攻擊招式威力↓２」（減輕受到的傷害）、「晴天時ＨＰ回復１」（行動後回復 HP）：不影響我方輸出。「攻擊時能力下降９」（隨機降低對手 1 種能力）依「隨機抽選的效果」設定（預設當作沒發生）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
