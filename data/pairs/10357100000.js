/* 美極套裝烏栗＆大尾立 — 來源：brybry 遊戲資料表（trainerId 10357100000，初登場 v2.68.0） */
(function (root) {
  const PAIR = {
    "id": "10357100000",
    "releaseDate": "2026-05-01",
    "name": "美極套裝烏栗＆大尾立",
    "short": "美極套裝烏栗",
    "mon": "大尾立",
    "type": "ice",
    "weak": "fighting",
    "role": "strikeS",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "sprint",
    "tags": [
      "冰",
      "帕底亞",
      "勁敵",
      "美極套裝",
      "藍莓學園"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "atk": 30,
        "type": "ice"
      },
      {
        "tag": "帕底亞",
        "atk": 8
      },
      {
        "tag": "勁敵",
        "atk": 8
      },
      {
        "tag": "美極套裝",
        "atk": 9
      },
      {
        "tag": "藍莓學園",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        105,
        183,
        258,
        544,
        608,
        672,
        864
      ],
      "atk": [
        13,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "def": [
        12,
        33,
        51,
        128,
        144,
        160,
        208
      ],
      "spa": [
        10,
        68,
        122,
        342,
        390,
        438,
        582
      ],
      "spd": [
        11,
        30,
        48,
        114,
        130,
        146,
        194
      ],
      "spe": [
        20,
        63,
        102,
        267,
        303,
        339,
        447
      ]
    },
    "moves": [
      {
        "id": 6192,
        "name": "奮起之冰凍光束",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時有１０％的機率會讓對手陷入冰凍狀態。提高自己的下次拍組招式威力增強３階段。",
        "group": "buddy",
        "type": "ice",
        "cat": "spec",
        "power": 300,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 0.1
          },
          {
            "op": "upNext",
            "n": 3,
            "cat": "sync",
            "who": "self"
          }
        ],
        "lockedUntilTeamSync": true
      },
      {
        "id": 8225,
        "name": "帕底亞的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成帕底亞鬥陣（特殊）。帕底亞鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "allies"
          },
          {
            "op": "circle",
            "key": "paldea_spec",
            "name": "帕底亞鬥陣（特殊）",
            "cat": "spec",
            "tag": "帕底亞"
          }
        ]
      },
      {
        "id": 6215,
        "name": "躍進之暴風雪",
        "desc": "【開放條件】自己使出１次拍組招式時【封印條件】無當天氣為冰雹時，攻擊必定會命中。讓對手陷入冰凍狀態。即使對象為複數，招式的威力也不會降低。首次使出此招式攻擊成功時，會讓對手陷入特殊招式爆擊狀態。",
        "group": "buddy",
        "type": "ice",
        "cat": "spec",
        "power": 200,
        "acc": 100,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 1
          }
        ],
        "requires": {
          "k": "ownSyncUsed"
        },
        "requiresLabel": "自己要先使出拍組招式",
        "onFirstHit": [
          {
            "op": "break",
            "who": "hitTargets",
            "cat": "spec"
          }
        ],
        "sureHitIf": {
          "k": "weather",
          "key": "hail"
        }
      },
      {
        "id": 13571,
        "name": "我要盡全力拼沖天！",
        "desc": "提高自己的下次特殊招式威力增強３階段。提高自己的下次拍組招式威力增強５階段。讓自己變成挺住狀態。",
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
            "op": "upNext",
            "n": 3,
            "cat": "spec",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 5,
            "cat": "sync",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 200601,
      "name": "靈活追逼之太晶爆發",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 28041301,
        "name": "帕底亞的自制力",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）招式必定會命中。",
        "sureHit": true,
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "帕底亞",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 33010601,
        "name": "首次上場時拍組冰太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為冰屬性。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "tera"
              }
            ]
          }
        ]
      },
      {
        "id": 99041401,
        "name": "使勁撞上去！",
        "desc": "我方隊伍使出拍組招式後，會減少自己的「帕底亞的分析」的使用次數１次並發揮下列所有效果。讓我方場地變成帕底亞鬥陣（特殊）。提高自己的下次特殊招式威力增強１階段。提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "spendUse",
                "moveId": 8225,
                "effects": [
                  {
                    "op": "circle",
                    "key": "paldea_spec",
                    "name": "帕底亞鬥陣（特殊）",
                    "cat": "spec",
                    "tag": "帕底亞"
                  },
                  {
                    "op": "upNext",
                    "n": 1,
                    "cat": "spec",
                    "who": "self"
                  },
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
        ]
      },
      {
        "id": 99045201,
        "name": "在雪原的樹木間穿梭的身影",
        "desc": "當自己將我方場地變成帕底亞鬥陣（特殊）時，將會發揮下列所有效果。將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）讓發動拍組招式所需的行動數減少２次。提高自己的下次拍組招式威力增強２階段。",
        "triggers": [
          {
            "on": "selfSetCircle",
            "if": {
              "k": "setField",
              "key": "paldea_spec"
            },
            "do": [
              {
                "op": "zone",
                "type": "ice",
                "ex": false
              },
              {
                "op": "syncCd",
                "n": -2
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 99041301,
        "name": "永不改變的心情",
        "desc": "拍組太晶化時，會發揮下列所有效果。讓我方場地變成帕底亞鬥陣（特殊）。提高自己的特攻６階段。提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "onTera",
            "do": [
              {
                "op": "circle",
                "key": "paldea_spec",
                "name": "帕底亞鬥陣（特殊）",
                "cat": "spec",
                "tag": "帕底亞"
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 3
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1035710000,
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
        "cell": 1035710001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1035710002,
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
        "cell": 1035710003,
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
        "cell": 1035710004,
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
        "cell": 1035710005,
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
        "cell": 1035710006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次訓練家招式後招式次數回復１",
        "effect": {
          "id": 13063501,
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「在訓練家首次使出招式時」：這格沒有綁招式，訓練家招式和道具（帕底亞的分析）都算，只發揮一次。「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1035710007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "冰柱領域＆帕底亞鬥陣（特殊）時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "ice",
              "sec": 30
            },
            {
              "field": "circle",
              "key": "paldea_spec",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成冰柱領域的瞬間在場上時,會延長冰柱領域的持續時間。我方場地變成帕底亞鬥陣（特殊）的瞬間在場上時，會延長帕底亞鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1035710008,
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
        "cell": 1035710009,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1035710010,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1035710011,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "passive",
        "name": "特攻下降無效",
        "effect": {
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1035710012,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4053,
        "value": 4,
        "name": "太晶爆發・冰晶：威力+4"
      },
      {
        "cell": 1035710013,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4053,
        "value": 4,
        "name": "太晶爆發・冰晶：威力+4"
      },
      {
        "cell": 1035710014,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4053,
        "value": 4,
        "name": "太晶爆發・冰晶：威力+4"
      },
      {
        "cell": 1035710015,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 4053,
        "kind": "passive",
        "name": "太晶爆發・冰晶：招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4053,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1035710016,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次危機時ＨＰ回復４",
        "effect": {
          "triggers": [
            {
              "on": "firstPinch",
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
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1035710017,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1035710018,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "擊中要害無效",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1035710019,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1035710020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1035710021,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "passive",
        "name": "冰雹無效",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1035710022,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1035710023,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6192,
        "value": 4,
        "name": "奮起之冰凍光束：威力+4"
      },
      {
        "cell": 1035710024,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6192,
        "value": 4,
        "name": "奮起之冰凍光束：威力+4"
      },
      {
        "cell": 1035710025,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時賦予混亂４",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1035710026,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 6192,
        "kind": "passive",
        "name": "奮起之冰凍光束：招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6192,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1035710027,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6192,
        "value": 4,
        "name": "奮起之冰凍光束：威力+4"
      },
      {
        "cell": 1035710028,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "命中時招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1035710029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1035710030,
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
        "cell": 1035710031,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1035710032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6215,
        "value": 4,
        "name": "躍進之暴風雪：威力+4"
      },
      {
        "cell": 1035710033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6215,
        "value": 4,
        "name": "躍進之暴風雪：威力+4"
      },
      {
        "cell": 1035710034,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6215,
        "value": 4,
        "name": "躍進之暴風雪：威力+4"
      },
      {
        "cell": 1035710035,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "moveId": 6215,
        "kind": "passive",
        "name": "躍進之暴風雪：招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6215,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1035710036,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "無傷上場時附帶回復",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1035710037,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "我方引發鬥陣時賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "teamSetCircle",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當我方將我方場地變成任一鬥陣時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1035710038,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1035710039,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1035710040,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "冰凍無效",
        "effect": {
          "immune": [
            "freeze"
          ]
        },
        "encoded": true,
        "desc": "不會陷入冰凍狀態。"
      },
      {
        "cell": 1035710041,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1035710042,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1035710043,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "冰柱領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為冰柱領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1035710044,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 13571,
        "kind": "passive",
        "name": "我要盡全力拼沖天！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13571,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13571,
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
        "cell": 1035710045,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "冰柱領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "ice"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為冰柱領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1035710046,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時特攻下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1035710047,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "寶可夢招式及拍組招式擊中要害化",
        "effect": {
          "alwaysCritScope": "moveAndSync"
        },
        "encoded": true,
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。"
      },
      {
        "cell": 1035710048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200601,
        "value": 25,
        "name": "靈活追逼之太晶爆發：威力+25"
      },
      {
        "cell": 1035710049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200601,
        "value": 25,
        "name": "靈活追逼之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 13022402,
        "name": "鬥陣時攻擊招式威力↓２",
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "key": "arcLucky13022402"
      },
      {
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
        "key": "arcLucky13010405"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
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
        "key": "arcLucky17047302"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ],
    "teraMove": {
      "id": 4053,
      "name": "太晶爆發・冰晶",
      "desc": "降低對手的特防１階段。即使對象為複數，招式的威力也不會降低。",
      "group": "move",
      "type": "ice",
      "cat": "spec",
      "power": 200,
      "acc": 100,
      "gauge": 4,
      "uses": 0,
      "target": "oppAll",
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "noSpread": true,
      "onHit": [
        {
          "op": "stat",
          "who": "hitTargets",
          "stat": "spd",
          "n": -1,
          "chance": 1
        }
      ]
    }
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
