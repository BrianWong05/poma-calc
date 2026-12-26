/* 美月（冠軍）＆奈克洛茲瑪（拂曉之翼） — 來源：brybry 遊戲資料表（trainerId 10123900000，初登場 v2.57.0） */
(function (root) {
  const PAIR = {
    "id": "10123900000",
    "releaseDate": "2025-06-01",
    "name": "美月（冠軍）＆奈克洛茲瑪（拂曉之翼）",
    "short": "美月（冠軍）",
    "mon": "奈克洛茲瑪（拂曉之翼）",
    "type": "ghost",
    "weak": "dark",
    "role": "sprint",
    "exRole": "field",
    "rarity": 5,
    "category": "master",
    "tags": [
      "幽靈",
      "阿羅拉",
      "主角",
      "冠軍",
      "愛好自然之人"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "atk": 24,
        "type": "ghost",
        "spe": 24
      },
      {
        "tag": "阿羅拉",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "主角",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "冠軍",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "愛好自然之人",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        100,
        179,
        254,
        551,
        615,
        679,
        871
      ],
      "atk": [
        11,
        66,
        117,
        326,
        370,
        414,
        546
      ],
      "def": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spa": [
        16,
        75,
        132,
        352,
        400,
        448,
        592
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
        15,
        61,
        103,
        279,
        315,
        351,
        459
      ]
    },
    "moves": [
      {
        "id": 666,
        "name": "暗影之光",
        "desc": "無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。",
        "ignoreFoePassiveDR": true,
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 160,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。"
      },
      {
        "id": 236,
        "name": "月光",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的５０％。當天氣為日照強烈時，回復約６０％。當天氣為下雨、冰雹或沙暴時，回復約４０％。",
        "group": "move",
        "type": "fairy",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "healMaxHp",
            "percent": 50,
            "if": "noWeather"
          },
          {
            "op": "healMaxHp",
            "percent": 60,
            "if": {
              "k": "sunny"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "weather",
              "key": "rain"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "weather",
              "key": "hail"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ]
      },
      {
        "id": 6127,
        "name": "月輪暗影之光",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。降低對手的特防３階段。使出此招式攻擊時，自己的「月光」的剩餘次數越多，自己發動拍組招式所需的行動數就減少得越多。最多可減少３次。",
        "ignoreFoePassiveDR": true,
        "group": "buddy",
        "type": "ghost",
        "cat": "spec",
        "power": 430,
        "acc": 100,
        "gauge": 2,
        "uses": 1,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -3
          },
          {
            "op": "syncCd",
            "n": -1,
            "if": {
              "k": "usesLeft",
              "moveId": 236,
              "n": 1
            }
          },
          {
            "op": "syncCd",
            "n": -2,
            "if": {
              "k": "usesLeft",
              "moveId": 236,
              "n": 2
            }
          },
          {
            "op": "syncCd",
            "n": -3,
            "if": {
              "k": "usesLeft",
              "moveId": 236,
              "n": 3
            }
          }
        ],
        "lockedUntilOwnMove": true,
        "notes": "依「月光」剩餘次數減拍（剩 ｎ 次減 ｎ 次）。「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。"
      },
      {
        "id": 11237,
        "name": "月亮照映的榮耀",
        "desc": "自己發動拍組招式所需的行動數會減少２次。讓自己變成下次效果絕佳威力提升狀態。提高自己的下次特殊招式威力增強３階段。讓我方場地變成阿羅拉鬥陣（特殊）。阿羅拉鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有阿羅拉標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyField",
        "onUse": [
          {
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "seNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 3,
            "cat": "spec",
            "who": "self"
          },
          {
            "op": "circle",
            "key": "alola_spec",
            "name": "阿羅拉鬥陣（特殊）",
            "cat": "spec",
            "tag": "阿羅拉"
          }
        ]
      }
    ],
    "sync": {
      "id": 113900,
      "name": "高掛拂曉天空的月蝕之暗影之光",
      "desc": "自己的特攻提高得越多，威力就越大。無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。",
      "ignoreFoePassiveDR": true,
      "group": "sync",
      "type": "ghost",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spa",
      "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（拍組招式本來就不受道館夏伯「晴天時攻擊招式威力↓５」影響，目前沒有作用，只為資料一致）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 28010701,
        "name": "阿羅拉的信念",
        "desc": "提高我方全體拍組的特殊招式威力２０％。減輕我方全體拍組受到特殊招式攻擊時的傷害２５％。當我方隊伍中擁有阿羅拉標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "阿羅拉",
            "cap": 0.5,
            "cat": "spec"
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 99026801,
        "name": "邀引月亮之獸",
        "desc": "我方場地變成阿羅拉鬥陣（特殊）的瞬間在場上時，會延長阿羅拉鬥陣（特殊）的持續時間。當使出對象為自己或１隻寶可夢的寶可夢攻擊招式成功時，該攻擊對象會變成全體。拍組招式的攻擊對象會變成全體。受到此被動技能效果影響的招式或拍組招式的攻擊，即使對象為複數，威力與追加效果的成功率也不會降低。上場時，會提高自己的特攻６階段。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "extends": [
          {
            "field": "circle",
            "key": "alola_spec",
            "sec": 50
          }
        ],
        "targetsAllScope": "moveAndSync",
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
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
      {
        "id": 99026901,
        "name": "不斷釋放的力量",
        "desc": "使出拍組招式後，會根據命中的對手寶可夢的數量發揮下列效果。命中３隻時，會讓自己變成下次計量槽消耗０狀態。命中２隻時，會幫自己增加２條招式計量槽並提高自己的下次特殊招式威力增強１階段。命中１隻時，會提高自己的下次特殊招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterSync",
            "if": {
              "k": "hitCount",
              "n": 3
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          },
          {
            "on": "afterSync",
            "if": {
              "k": "hitCount",
              "n": 2
            },
            "do": [
              {
                "op": "gauge",
                "n": 2
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "self"
              }
            ]
          },
          {
            "on": "afterSync",
            "if": {
              "k": "hitCount",
              "n": 1
            },
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 99027001,
        "name": "溫煦月光",
        "desc": "在自己的ＨＰ剩下一半以下時，會減少自己的「月光」的使用次數１次並發揮下列所有效果。回復自己的ＨＰ，約為自己最大ＨＰ的５０％。提高自己的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "hpDrop",
            "if": {
              "k": "hpAtMost",
              "n": 50
            },
            "do": [
              {
                "op": "spendUse",
                "moveId": 236,
                "effects": [
                  {
                    "op": "healMaxHp",
                    "percent": 50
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
        "notes": "「月光」還有使用次數時才發動，並扣掉 1 次。官方資料沒有「只發動一次」的標記（說明也沒寫「首次」），所以還有次數就每次都發動。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800102158,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800102159,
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
        "cell": 1800102160,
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
        "cell": 1800102161,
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
        "cell": 1800102162,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800102163,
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
        "cell": 1800102164,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次攻擊時變成妖怪領域＆妖怪領域時間延長３",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "ghost",
                  "ex": false
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "zone",
              "key": "ghost",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成妖怪領域。（妖怪領域會提高幽靈屬性的攻擊的威力。）領域變成妖怪領域的瞬間在場上時，會延長妖怪領域的持續時間。"
      },
      {
        "cell": 1800102165,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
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
                  "moveId": 11237,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      },
      {
        "cell": 1800102166,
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
        "cell": 1800102167,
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
        "cell": 1800102168,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 666,
        "value": 2,
        "name": "暗影之光：威力+2"
      },
      {
        "cell": 1800102169,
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
        "cell": 1800102170,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "moveId": 236,
        "kind": "passive",
        "name": "月光：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 236,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 236,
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
        "cell": 1800102171,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 236,
        "kind": "passive",
        "name": "月光：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800102172,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 666,
        "value": 2,
        "name": "暗影之光：威力+2"
      },
      {
        "cell": 1800102173,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手場上１隻寶可夢時攻擊時下次不消耗計量槽９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "enemyCount",
                "n": 1
              },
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
        "desc": "當對手的場地上只有１隻寶可夢且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1800102174,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手場上１隻寶可夢時攻擊時賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "enemyCount",
                "n": 1
              },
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
        "desc": "當對手的場地上只有１隻寶可夢且使出招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800102175,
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
        "cell": 1800102176,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800102177,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6127,
        "value": 2,
        "name": "月輪暗影之光：威力+2"
      },
      {
        "cell": 1800102178,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6127,
        "value": 2,
        "name": "月輪暗影之光：威力+2"
      },
      {
        "cell": 1800102179,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6127,
        "value": 2,
        "name": "月輪暗影之光：威力+2"
      },
      {
        "cell": 1800102180,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1800102181,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1800102182,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "鬥陣時拍組招式威力↑９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "anyCircle"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，會提高拍組招式的威力。"
      },
      {
        "cell": 1800102183,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後賦予特殊增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1800102184,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800102185,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800102186,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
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
        "cell": 1800102187,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800102188,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6127,
        "value": 2,
        "name": "月輪暗影之光：威力+2"
      },
      {
        "cell": 1800102189,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6127,
        "value": 2,
        "name": "月輪暗影之光：威力+2"
      },
      {
        "cell": 1800102190,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "被攻擊效果絕佳時寶可夢／拍組招式↓３",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "減輕自己受到效果絕佳之招式或效果絕佳之拍組招式攻擊時的傷害。"
      },
      {
        "cell": 1800102191,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1800102192,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "moveId": 11237,
        "kind": "passive",
        "name": "月亮照映的榮耀：訓練家招式後賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11237,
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
        "desc": "在訓練家使出招式時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800102193,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "無傷上場時挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1800102194,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時能力下降９",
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
        "cell": 1800102195,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800102196,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800102197,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800102198,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800102199,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 666,
        "value": 2,
        "name": "暗影之光：威力+2"
      },
      {
        "cell": 1800102200,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 666,
        "value": 2,
        "name": "暗影之光：威力+2"
      },
      {
        "cell": 1800102201,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 666,
        "value": 2,
        "name": "暗影之光：威力+2"
      },
      {
        "cell": 1800102202,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 666,
        "kind": "passive",
        "name": "暗影之光：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 666,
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
        "cell": 1800102203,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 666,
        "kind": "passive",
        "name": "暗影之光：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 666,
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
        "cell": 1800102204,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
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
        "cell": 1800102205,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "異常無效",
        "effect": {
          "immune": [
            "paralysis",
            "poison",
            "toxic",
            "burn",
            "sleep",
            "freeze"
          ]
        },
        "encoded": true,
        "desc": "不會陷入異常狀態。"
      },
      {
        "cell": 1800102206,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 113900,
        "value": 25,
        "name": "高掛拂曉天空的月蝕之暗影之光：威力+25"
      },
      {
        "cell": 1800102207,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 113900,
        "value": 25,
        "name": "高掛拂曉天空的月蝕之暗影之光：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16030504,
        "name": "鬥陣時拍組招式威力↑４",
        "desc": "當我方場地為任一鬥陣時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": "anyCircle"
          }
        ],
        "key": "arcLucky16030504"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
        "key": "arcLucky15014501"
      },
      {
        "id": 99048601,
        "name": "在黑夜中散發光芒的存在",
        "desc": "首次上場時，會將領域變成妖怪領域。（妖怪領域會提高幽靈屬性的攻擊的威力。）領域變成妖怪領域的瞬間在場上時，會延長妖怪領域的持續時間。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "zone",
                "type": "ghost",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "zone",
            "key": "ghost",
            "sec": 20
          }
        ],
        "key": "arcLucky99048601"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
