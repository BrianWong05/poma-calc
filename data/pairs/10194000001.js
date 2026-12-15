/* 赤日＆瑪狃拉 — 來源：brybry 2.75 遊戲資料表（trainerId 10194000001，初登場 v2.72.0） */
(function (root) {
  const PAIR = {
    "id": "10194000001",
    "releaseDate": "2026-09-16",
    "name": "赤日＆瑪狃拉",
    "short": "赤日",
    "mon": "瑪狃拉",
    "type": "ice",
    "weak": "fighting",
    "role": "field",
    "rarity": 5,
    "exRole": "support",
    "tags": [
      "冰",
      "神奧",
      "邪惡組織",
      "機械愛好者"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "神奧",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "邪惡組織",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "機械愛好者",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        98,
        174,
        246,
        532,
        592,
        652,
        832
      ],
      "atk": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
      ],
      "def": [
        16,
        41,
        65,
        153,
        173,
        193,
        253
      ],
      "spa": [
        15,
        65,
        113,
        300,
        340,
        380,
        500
      ],
      "spd": [
        14,
        39,
        63,
        151,
        171,
        191,
        251
      ],
      "spe": [
        17,
        63,
        105,
        281,
        317,
        353,
        461
      ]
    },
    "moves": [
      {
        "id": 556,
        "name": "冰柱墜擊",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "ice",
        "cat": "phys",
        "power": 105,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 19560,
        "name": "冰柱祈願",
        "desc": "將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）",
        "group": "move",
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
        "id": 6232,
        "name": "冰雪風暴之冰凍拳",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】自己的攻擊未處於提高狀態時讓對手陷入冰凍狀態。即使對象為複數，招式的威力也不會降低。首次使出此招式攻擊成功時，會將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）",
        "group": "buddy",
        "type": "ice",
        "cat": "phys",
        "power": 400,
        "acc": 100,
        "gauge": 3,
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
        "requiresRaisedStat": "atk",
        "onUse": [
          {
            "op": "zone",
            "type": "ice",
            "ex": false
          }
        ]
      },
      {
        "id": 11949,
        "name": "不完美",
        "desc": "我方發動拍組招式所需的行動數會減少１次。提高我方的攻擊４階段。提高我方的擊中要害率３階段。",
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
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 129400,
      "name": "消除不完美的心之冰之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 99049801,
        "name": "精明又冷酷無情的判斷",
        "desc": "招式必定會命中。當領域為冰柱領域且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。當領域為冰柱領域且使出招式攻擊成功時，會提高自己的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "zone",
              "type": "ice"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              }
            ]
          }
        ],
        "sureHit": true
      },
      {
        "id": 17092509,
        "name": "我方引發天氣／場地／領域時賦予物理增強(１)Ｇ９",
        "desc": "當我方使天氣、場地或領域生效時，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSetWeather",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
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
                "cat": "phys",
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
                "cat": "phys",
                "who": "allies"
              }
            ]
          }
        ]
      },
      {
        "id": 19070801,
        "name": "自身引發冰柱領域時場地變成神奧鬥陣（物理）",
        "desc": "當自己使冰柱領域生效時，會讓我方場地變成神奧鬥陣（物理）。",
        "triggers": [
          {
            "on": "selfSetZone",
            "zoneType": "ice",
            "do": [
              {
                "op": "circle",
                "key": "sinnoh_phys",
                "name": "神奧鬥陣（物理）",
                "cat": "phys",
                "tag": "神奧"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1019400100,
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
        "cell": 1019400101,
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
        "cell": 1019400102,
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
        "cell": 1019400103,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1019400104,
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
        "cell": 1019400105,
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
        "cell": 1019400106,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1019400107,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1019400108,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 556,
        "value": 3,
        "name": "冰柱墜擊：威力+3"
      },
      {
        "cell": 1019400109,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 556,
        "value": 3,
        "name": "冰柱墜擊：威力+3"
      },
      {
        "cell": 1019400110,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1019400111,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 556,
        "kind": "passive",
        "name": "冰柱墜擊：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 556,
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
        "cell": 1019400112,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 556,
        "value": 3,
        "name": "冰柱墜擊：威力+3"
      },
      {
        "cell": 1019400113,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1019400114,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "妨害機率提升１",
        "effect": {
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：冰柱墜擊的畏縮 30% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1019400115,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1019400116,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "passive",
        "name": "攻擊下降無效",
        "effect": {
          "statImmune": [
            "atk"
          ]
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1019400117,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1019400118,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1019400119,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6232,
        "value": 2,
        "name": "冰雪風暴之冰凍拳：威力+2"
      },
      {
        "cell": 1019400120,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6232,
        "value": 2,
        "name": "冰雪風暴之冰凍拳：威力+2"
      },
      {
        "cell": 1019400121,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -2,
        "z": 5,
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
        "cell": 1019400122,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "冰柱領域時攻擊招式↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為冰柱領域時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1019400123,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "moveId": 11949,
        "kind": "passive",
        "name": "不完美：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 11949,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11949,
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
        "cell": 1019400124,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "冰柱領域時威力↑３",
        "effect": {
          "power": [{ "scope": "move", "value": 0.3, "cond": { "k": "zone", "type": "ice" } }]
        },
        "encoded": true,
        "desc": "當領域為冰柱領域時，會提高招式的威力。"
      },
      {
        "cell": 1019400125,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "moveId": 11949,
        "kind": "passive",
        "name": "不完美：我方中招後賦予物理增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11949,
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "phys",
                  "who": "allyTarget"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1019400126,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1019400127,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1019400128,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1019400129,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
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
        "cell": 1019400130,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6232,
        "value": 2,
        "name": "冰雪風暴之冰凍拳：威力+2"
      },
      {
        "cell": 1019400131,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6232,
        "value": 2,
        "name": "冰雪風暴之冰凍拳：威力+2"
      },
      {
        "cell": 1019400132,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6232,
        "value": 2,
        "name": "冰雪風暴之冰凍拳：威力+2"
      },
      {
        "cell": 1019400133,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6232,
        "kind": "passive",
        "name": "冰雪風暴之冰凍拳：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6232,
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
        "cell": 1019400134,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1019400135,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "冰柱領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "ice",
              "sec": 30
            }
          ],
          "notes": "冰柱領域時間延長３以 30 秒表示（等級 ３ × 10 秒）。"
        },
        "encoded": true,
        "desc": "領域變成冰柱領域的瞬間在場上時,會延長冰柱領域的持續時間。"
      },
      {
        "cell": 1019400136,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "神奧鬥陣（物理）時間延長３",
        "effect": {
          "extends": [
            {
              "field": "circle",
              "key": "sinnoh_phys",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成神奧鬥陣（物理）的瞬間在場上時，會延長神奧鬥陣（物理）的持續時間。"
      },
      {
        "cell": 1019400137,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1019400138,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1019400139,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 556,
        "value": 3,
        "name": "冰柱墜擊：威力+3"
      },
      {
        "cell": 1019400140,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 556,
        "value": 3,
        "name": "冰柱墜擊：威力+3"
      },
      {
        "cell": 1019400141,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1019400142,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 19560,
        "kind": "passive",
        "name": "冰柱祈願：招式後招式計量槽增加４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19560,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019400143,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 3,
        "z": -2,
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
        "cell": 1019400144,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後同步招式回復１",
        "effect": {
          "restoreFirstBuddy": true
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。"
      },
      {
        "cell": 1019400145,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "冰柱領域時拍組招式↑９",
        "effect": {
          "power": [{ "scope": "sync", "value": 0.9, "cond": { "k": "zone", "type": "ice" } }]
        },
        "encoded": true,
        "desc": "當領域為冰柱領域時，會提高拍組招式的威力。"
      },
      {
        "cell": 1019400146,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 129400,
        "value": 25,
        "name": "消除不完美的心之冰之衝擊：威力+25"
      },
      {
        "cell": 1019400147,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 129400,
        "value": 25,
        "name": "消除不完美的心之冰之衝擊：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。",
        "key": "arcLucky12012502"
      },
      {
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。",
        "key": "arcLucky16030702"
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
