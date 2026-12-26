/* 珠貝＆冰伊布 — 來源：brybry 遊戲資料表（trainerId 10285000000，2026-12-13 取得，首次推出 2023-06-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10285000000",
    "releaseDate": "2023-06-02",
    "name": "珠貝＆冰伊布",
    "short": "珠貝",
    "mon": "冰伊布",
    "type": "ice",
    "weak": "steel",
    "role": "tech",
    "rarity": 5,
    "category": "master",
    "exRole": "support",
    "tags": [
      "冰",
      "神奧",
      "愛好自然之人",
      "表演家",
      "洗翠的冒險"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "type": "ice",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "神奧",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "愛好自然之人",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "表演家",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "洗翠的冒險",
        "hp": 8,
        "atk": 5
      }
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
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "def": [
        16,
        43,
        67,
        166,
        186,
        206,
        266
      ],
      "spa": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
      ],
      "spd": [
        16,
        43,
        67,
        166,
        186,
        206,
        266
      ],
      "spe": [
        14,
        50,
        83,
        215,
        243,
        271,
        355
      ]
    },
    "moves": [
      {
        "id": 196,
        "name": "冰凍之風",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 92,
        "acc": 95,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          }
        ]
      },
      {
        "id": 19560,
        "name": "冰柱祈願",
        "desc": "將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "zone",
            "type": "ice",
            "ex": false
          }
        ]
      },
      {
        "id": 6020,
        "name": "冰凍光束・冰舞",
        "desc": "【開放條件】天氣變成冰雹時【封印條件】冰雹被解除時攻擊必定會命中。有１０％的機率會讓對手陷入冰凍狀態。降低對手的特防４階段。讓我方場地變成招式計量槽加速狀態。讓自己變成下次計量槽消耗０狀態。",
        "group": "buddy",
        "type": "ice",
        "cat": "spec",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 0.1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -4
          },
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "freeNext",
            "who": "self"
          }
        ],
        "requires": {
          "k": "weather",
          "key": "hail"
        },
        "requiresLabel": "天氣變成冰雹時",
        "notes": "開放條件「天氣變成冰雹時」、封印條件「冰雹被解除時」以「需要冰雹天氣」表示：場上有冰雹才能使出，使用當下檢查，所以冰雹解除後也會封印。攻擊必定會命中（accuracy 0，引擎本來就當作命中）。"
      },
      {
        "id": 12850,
        "name": "顫抖吧！！",
        "desc": "提高自己的特攻４階段。提高自己的擊中要害率３階段。當天氣為冰雹時，讓我方全體拍組變成附帶回復狀態。",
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
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "「當天氣為冰雹時，讓我方全體拍組變成附帶回復狀態」只影響我方 HP，未模擬。"
      }
    ],
    "sync": {
      "id": 96500,
      "name": "踏入廣闊的世界之冰凍光束",
      "desc": "當天氣為冰雹時，威力會提高。",
      "group": "sync",
      "type": "ice",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "weather",
            "key": "hail"
          },
          "mult": 2,
          "label": "冰雹天氣"
        }
      ],
      "notes": "「當天氣為冰雹時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼，同其他拍組既有的做法；這是推測。"
    },
    "max": null,
    "passives": [
      {
        "id": 28011901,
        "name": "神奧的信念",
        "desc": "提高我方全體拍組的特殊招式威力２０％。減輕我方全體拍組受到特殊招式攻擊時的傷害２５％。當我方隊伍中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "神奧",
            "cap": 0.5,
            "cat": "spec"
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 13019301,
        "name": "洗翠廣闊的空間",
        "desc": "我方全體拍組不會受到冰雹所造成的傷害。當天氣為冰雹時，會提高我方全體拍組的招式的威力。當天氣為冰雹時，招式計量槽會累積得較快。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "cond": {
              "k": "weather",
              "key": "hail"
            }
          }
        ],
        "gaugeAccel": [
          {
            "n": 3,
            "cond": {
              "k": "weather",
              "key": "hail"
            }
          }
        ],
        "notCounted": "不會受到冰雹的傷害：不計算我方受到的傷害。",
        "notes": "三段效果：①我方全體不會受到冰雹傷害。②冰雹時我方全體拍組的招式威力提高：官方效果資料（PassiveSkillElement 13019301）是 ×1.2，即 +20%，只算招式，不算拍組招式。③冰雹時招式計量槽累積較快：同一份資料的數值是 175，和「招式計量槽加速３」相同。"
      },
      {
        "id": 19024801,
        "name": "自身引發冰柱領域時變成冰雹",
        "desc": "當自己使冰柱領域生效時，會將天氣變成冰雹。",
        "triggers": [
          {
            "on": "selfSetZone",
            "zoneType": "ice",
            "do": [
              {
                "op": "weather",
                "key": "hail",
                "ex": false
              }
            ]
          }
        ],
        "notes": "自己使冰柱領域生效時（冰柱祈願，或石盤「首次上場時變成冰柱領域」）將天氣變成冰雹；冰雹的持續時間由引擎設定決定。"
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1028500000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028500001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1028500002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028500003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1028500004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028500005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028500006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028500007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1028500008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028500009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028500010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "冰凍之風：威力+3",
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1028500011,
        "x": 1, "y": 3, "z": -4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "冰凍之風：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 196,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 196,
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
        "cell": 1028500012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "冰凍之風：威力+3",
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1028500013,
        "x": 2, "y": 3, "z": -5,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "冰凍之風：威力+3",
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1028500014,
        "x": 1, "y": 4, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "對手中招後特攻下降９",
        "kind": "passive",
        "effect": {
          "id": 18042209,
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
          ]
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1028500015,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "首次上場時場地招式計量槽加速",
        "kind": "passive",
        "effect": {
          "id": 12010801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1028500016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰柱祈願：招式後下次不消耗計量槽９",
        "kind": "passive",
        "moveId": 19560,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19560,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1028500017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028500018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028500019,
        "x": -2, "y": 0, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "冰凍之風：威力+3",
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1028500020,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "冰凍之風：命中率+5",
        "kind": "accuracy",
        "moveId": 196,
        "value": 5
      },
      {
        "cell": 1028500021,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "冰凍之風：威力+3",
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1028500022,
        "x": -2, "y": -1, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "首次危機時ＨＰ回復２",
        "kind": "passive",
        "effect": {
          "id": 11010102,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1028500023,
        "x": -3, "y": -1, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "上場時特防提升２",
        "kind": "passive",
        "effect": {
          "id": 18046602,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特防２階段。"
      },
      {
        "cell": 1028500024,
        "x": -1, "y": -2, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時特防下降９",
        "kind": "passive",
        "effect": {
          "id": 18046409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1028500025,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次上場時變成冰柱領域",
        "kind": "passive",
        "effect": {
          "id": 19025101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "zone",
                  "type": "ice",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）"
      },
      {
        "cell": 1028500026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028500027,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028500028,
        "x": 2, "y": -2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028500029,
        "x": 1, "y": -2, "z": 1,
        "energy": 10,
        "orbs": 120,
        "name": "冰雹時威力提升５",
        "kind": "passive",
        "effect": {
          "id": 13011405,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ],
          "notes": "等級 5 → 招式威力 +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，會提高招式的威力。"
      },
      {
        "cell": 1028500030,
        "x": 3, "y": -3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "冰雹時攻擊招式威力↓２",
        "kind": "passive",
        "effect": {
          "id": 13022002,
          "notes": "冰雹時減輕受到招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為冰雹時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1028500031,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "冰雹時異常無效",
        "kind": "passive",
        "effect": {
          "id": 17013001,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": { "k": "weather", "key": "hail" }
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，不會陷入異常狀態。"
      },
      {
        "cell": 1028500032,
        "x": 1, "y": -3, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰柱領域時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19025303,
          "extends": [
            {
              "field": "zone",
              "key": "ice",
              "sec": 30
            }
          ],
          "notes": "延長 N × 10 秒（等級 3 → 30 秒）。"
        },
        "encoded": true,
        "desc": "領域變成冰柱領域的瞬間在場上時,會延長冰柱領域的持續時間。"
      },
      {
        "cell": 1028500033,
        "x": 3, "y": -4, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1028500034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰雹時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19025203,
          "extends": [
            {
              "field": "weather",
              "key": "hail",
              "sec": 30
            }
          ],
          "notes": "延長 N × 10 秒（等級 3 → 30 秒）。"
        },
        "encoded": true,
        "desc": "天氣變成冰雹的瞬間在場上時，會延長冰雹的持續時間。"
      },
      {
        "cell": 1028500035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028500036,
        "x": -2, "y": 3, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "畏縮無效",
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
        "cell": 1028500037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028500038,
        "x": -3, "y": 4, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "冰凍光束・冰舞：威力+3",
        "kind": "power",
        "moveId": 6020,
        "value": 3
      },
      {
        "cell": 1028500039,
        "x": -2, "y": 4, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "冰凍光束・冰舞：威力+3",
        "kind": "power",
        "moveId": 6020,
        "value": 3
      },
      {
        "cell": 1028500040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "冰凍光束・冰舞：威力+3",
        "kind": "power",
        "moveId": 6020,
        "value": 3
      },
      {
        "cell": 1028500041,
        "x": -1, "y": 4, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1028500042,
        "x": -2, "y": 5, "z": -3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "拍組招式後下次計量槽消耗０",
        "kind": "passive",
        "effect": {
          "id": 17043201,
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
        "encoded": true,
        "desc": "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1028500043,
        "x": -3, "y": 6, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "顫抖吧！！：招式後特攻提升２",
        "kind": "passive",
        "moveId": 12850,
        "effect": {
          "id": 18044002,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12850,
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
        "cell": 1028500044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手速度降幅威力提升",
        "kind": "passive",
        "effect": {
          "id": 13013201,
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
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1028500045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依特攻升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16014401,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16014401），特攻 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1028500046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "踏入廣闊的世界之冰凍光束：威力+25",
        "kind": "power",
        "moveId": 96500,
        "value": 25
      },
      {
        "cell": 1028500047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "踏入廣闊的世界之冰凍光束：威力+25",
        "kind": "power",
        "moveId": 96500,
        "value": 25
      },
      {
        "cell": 1028500048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "我方引發天氣／場地／領域時賦予特殊增強(１)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17081709,
          "triggers": [
            {
              "on": "teamSetWeather",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "allies"
                }
              ]
            },
            {
              "on": "teamSetTerrain",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "allies"
                }
              ]
            },
            {
              "on": "teamSetZone",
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
        },
        "encoded": true,
        "desc": "當我方使天氣、場地或領域生效時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1028500049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "首次拍組招式後招式次數回復１",
        "kind": "passive",
        "effect": {
          "id": 16020101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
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
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000422，PotentialLot 707006 三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000422，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
                "who": "self",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000422，三選一之一）。"
      },
      {
        "key": "ex11016201",
        "id": 11016201,
        "name": "冰柱領域時ＨＰ回復１",
        "desc": "當領域為冰柱領域時，寶可夢每次行動後都會回復自己的ＨＰ。",
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。",
        "notes": "珠貝專用潛能餅乾１（itemId 540000000682，PotentialLot 808024）。"
      }
    ],
    "notes": [
      "Trainer 表 role 3、PoMaTools meta.exRole 2：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role tech、exRole support。",
      "分類 master（PoMaTools meta.exclusivity 999）：Trainer 表 exclusivity 是 2，ScoutPickup 把這組拍組列為精選的搜尋（9 個 scoutId）的 includePairTypes 都只有 MasterFair 一種。 首次推出日期 2023-06-02 取自 PoMaTools sync_meta_list 的 meta._startDate（1685685600000，UTC 06:00），資料版本 brybry（2026-12-13 取得）。",
      "沒有極巨化、超級進化、太晶化或超覺醒資料（PoMaTools features 都是 false）。",
      "冰柱祈願要消耗 2 格計量槽（Move 表 gaugeDrain 2、使用次數 2），是道具類招式（group item）；綁在它上面的石盤「招式後下次不消耗計量槽９」用 afterTrainer。",
      "冰凍光束・冰舞的開放條件「天氣變成冰雹時」以 requires 表示（場上有冰雹天氣才能使出），冰雹解除後也會封印；「冰雹時威力提高」的拍組招式沒有倍率數字，依通用規則 ×2，是推測。",
      "被動「洗翠廣闊的空間」依官方效果資料：冰雹時我方全體的招式威力 +20%、招式計量槽加速３；冰雹無效不影響輸出。",
      "「自身引發冰柱領域時變成冰雹」以 selfSetZone（zoneType ice）編碼，冰柱祈願和石盤「首次上場時變成冰柱領域」都會觸發。",
      "石盤「冰柱領域時間延長３」「冰雹時間延長３」依 N × 10 秒（30 秒）編成 extends；「冰雹時威力提升５」依通用規則階級 × 10% = +50%。",
      "石盤「依對手速度降幅威力提升」（招式每階 +5%、最多 +30%）和「依特攻升幅拍組招式↑」（按特攻階段查表）的數值取自官方效果資料（見各格備註）。",
      "石盤「招式後招式計量槽增加３」是 40％ 機率，依「有機率的追加效果」設定（預設當作沒發生）。",
      "擊中要害無效、冰雹時受招式傷害減輕、顫抖吧！！的附帶回復狀態只影響我方受到的傷害或 HP，未模擬；冰雹時異常無效、畏縮無效用引擎的 immune 表示。",
      "石盤「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）；沒有綁定招式的石盤「我方引發天氣／場地／領域時賦予特殊增強(１)Ｇ９」以 teamSetWeather／teamSetTerrain／teamSetZone 編碼（我方全體下次特殊招式威力增強 +1）。",
      "專屬幸運技能：「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」為塔專用潛能餅乾１（itemId 540000000422，三選一）；「冰柱領域時ＨＰ回復１」為珠貝專用潛能餅乾１（itemId 540000000682）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
