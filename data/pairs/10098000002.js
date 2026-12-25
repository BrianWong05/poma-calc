/* 哈烏＆熾焰咆哮虎 — 來源：brybry 2.75 遊戲資料表（trainerId 10098000002，初登場 v2.68.0） */
(function (root) {
  const PAIR = {
    "id": "10098000002",
    "releaseDate": "2026-05-01",
    "name": "哈烏＆熾焰咆哮虎",
    "short": "哈烏",
    "mon": "熾焰咆哮虎",
    "type": "dark",
    "weak": "fighting",
    "role": "field",
    "rarity": 5,
    "exRole": "strikeP",
    "tags": [
      "惡",
      "阿羅拉",
      "勁敵",
      "我行我素"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "阿羅拉",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "我行我素",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        100,
        175,
        247,
        533,
        593,
        653,
        833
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
        12,
        37,
        61,
        149,
        169,
        189,
        249
      ],
      "spa": [
        13,
        50,
        86,
        229,
        257,
        285,
        369
      ],
      "spd": [
        13,
        36,
        57,
        134,
        150,
        166,
        214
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
        "id": 655,
        "name": "狂舞揮打",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 50,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 19660,
        "name": "惡顏祈願",
        "desc": "將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）",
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
            "type": "dark",
            "ex": false
          }
        ]
      },
      {
        "id": 6195,
        "name": "超旋風ＤＤ金勾臂",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無就算對手的能力處於提高狀態，也不影響此攻擊的威力。降低對手的防禦和速度１階段。即使對象為複數，招式的威力也不會降低。使出此招式攻擊且自己的「惡顏祈願」的剩餘次數為１以上時，會減少該使用次數１次並發揮下列所有效果。將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）自己發動拍組招式所需的行動數會減少２次。",
        "ignoreRaisedDefense": true,
        "group": "buddy",
        "type": "dark",
        "cat": "phys",
        "power": 200,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1,
            "chance": 1
          },
          {
            "op": "spendUse",
            "moveId": 19660,
            "effects": [
              {
                "op": "zone",
                "type": "dark",
                "ex": false
              },
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          }
        ],
        "requires": "ownMoveUsed",
        "requiresLabel": "自己使出１次招式時"
      },
      {
        "id": 10988,
        "name": "我要徹底追求樂趣！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。讓我方變成下次效果絕佳威力提升狀態。讓我方變成下次傷害防禦狀態。",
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
            "op": "seNext",
            "who": "allyTarget"
          }
        ]
      }
    ],
    "sync": {
      "id": 126100,
      "name": "把優勢發揮出來之惡之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dark",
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
        "id": 18126803,
        "name": "上場時攻擊６擊中要害率３↑",
        "desc": "上場時，會提高自己的攻擊６階段。上場時，會提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6,
                "chance": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 3,
                "chance": 1
              }
            ]
          }
        ]
      },
      {
        "id": 17093401,
        "name": "首次惡顏祈願次數為０時拍組招式增強１０",
        "desc": "當「惡顏祈願」的使用次數首次變成０時，會提高自己的下次拍組招式威力增強１０階段。",
        "triggers": [
          {
            "on": "firstDepleteMove",
            "moveId": 19660,
            "do": [
              {
                "op": "upNext",
                "n": 10,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 17093509,
        "name": "自身引發惡顏領域時賦予物理增強(１)Ｇ９",
        "desc": "當自己使惡顏領域生效時，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "selfSetZone",
            "zoneType": "dark",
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009800200,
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
        "cell": 1009800201,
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
        "cell": 1009800202,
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
        "cell": 1009800203,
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
        "cell": 1009800204,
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
        "cell": 1009800205,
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
        "cell": 1009800206,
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
        "cell": 1009800207,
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
        "cell": 1009800208,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1009800209,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 655,
        "value": 4,
        "name": "狂舞揮打：威力+4"
      },
      {
        "cell": 1009800210,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 655,
        "value": 4,
        "name": "狂舞揮打：威力+4"
      },
      {
        "cell": 1009800211,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 655,
        "kind": "passive",
        "name": "狂舞揮打：攻擊時賦予麻痺４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 655,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "paralysis",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入麻痺狀態。"
      },
      {
        "cell": 1009800212,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "moveId": 655,
        "kind": "passive",
        "name": "狂舞揮打：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 655,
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
        "cell": 1009800213,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次惡顏祈願次數為０時物理增強３",
        "effect": {
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 19660,
              "do": [
                {
                  "op": "upNext",
                  "n": 3,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當「惡顏祈願」的使用次數首次變成０時，會提高自己的下次物理招式威力增強３階段。"
      },
      {
        "cell": 1009800214,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "我方引發天氣／場地／領域時賦予物理增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "teamSetWeather",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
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
                  "who": "self"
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
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當我方使天氣、場地或領域生效時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1009800215,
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
        "cell": 1009800216,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1009800217,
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
        "cell": 1009800218,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": -1,
        "z": 4,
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
        "cell": 1009800219,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 655,
        "value": 4,
        "name": "狂舞揮打：威力+4"
      },
      {
        "cell": 1009800220,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 655,
        "value": 4,
        "name": "狂舞揮打：威力+4"
      },
      {
        "cell": 1009800221,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 655,
        "value": 4,
        "name": "狂舞揮打：威力+4"
      },
      {
        "cell": 1009800222,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 10988,
        "kind": "passive",
        "name": "我要徹底追求樂趣！：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10988,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10988,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009800223,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "moveId": 10988,
        "kind": "passive",
        "name": "我要徹底追求樂趣！：我方中招後賦予物理增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10988,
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
        "cell": 1009800224,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時賦予拍組招式增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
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
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的下次拍組招式威力增強２階段。"
      },
      {
        "cell": 1009800225,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1009800226,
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
        "cell": 1009800227,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1009800228,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1009800229,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "超能力屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到超能力屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1009800230,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6195,
        "value": 3,
        "name": "超旋風ＤＤ金勾臂：威力+3"
      },
      {
        "cell": 1009800231,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6195,
        "value": 3,
        "name": "超旋風ＤＤ金勾臂：威力+3"
      },
      {
        "cell": 1009800232,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6195,
        "value": 3,
        "name": "超旋風ＤＤ金勾臂：威力+3"
      },
      {
        "cell": 1009800233,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 19660,
        "kind": "passive",
        "name": "惡顏祈願：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19660,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19660,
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
        "cell": 1009800234,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "惡顏領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "dark"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1009800235,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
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
        "cell": 1009800236,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "惡顏領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "dark",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成惡顏領域的瞬間在場上時，會延長惡顏領域的持續時間。"
      },
      {
        "cell": 1009800237,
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
        "cell": 1009800238,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1009800239,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1009800240,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6195,
        "value": 3,
        "name": "超旋風ＤＤ金勾臂：威力+3"
      },
      {
        "cell": 1009800241,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6195,
        "value": 3,
        "name": "超旋風ＤＤ金勾臂：威力+3"
      },
      {
        "cell": 1009800242,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 6195,
        "kind": "passive",
        "name": "超旋風ＤＤ金勾臂：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6195,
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
        "cell": 1009800243,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "moveId": 6195,
        "kind": "passive",
        "name": "超旋風ＤＤ金勾臂：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6195,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009800244,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後訓練家招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10988,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "moveId": 19660,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這組的訓練家招式是「我要徹底追求樂趣！」（10988）和道具「惡顏祈願」（19660）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      },
      {
        "cell": 1009800245,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手速度降幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1009800246,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 126100,
        "value": 25,
        "name": "把優勢發揮出來之惡之衝擊：威力+25"
      },
      {
        "cell": 1009800247,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 126100,
        "value": 25,
        "name": "把優勢發揮出來之惡之衝擊：威力+25"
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
    "category": "mix"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
