/* 小光（冠軍）＆帕路奇亞（起源形態） — 來源：brybry 遊戲資料表（trainerId 10116900000，初登場 v2.72.0） */
(function (root) {
  const PAIR = {
    "id": "10116900000",
    "releaseDate": "2026-09-12",
    "name": "小光（冠軍）＆帕路奇亞（起源形態）",
    "short": "小光（冠軍）",
    "mon": "帕路奇亞（起源形態）",
    "type": "dragon",
    "weak": "fairy",
    "role": "strikeS",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "field",
    "tags": [
      "龍",
      "神奧",
      "主角",
      "冠軍",
      "華麗大賽"
    ],
    "themeSkills": [
      {
        "tag": "龍",
        "atk": 30,
        "type": "dragon"
      },
      {
        "tag": "神奧",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "冠軍",
        "atk": 8
      },
      {
        "tag": "華麗大賽",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        104,
        182,
        257,
        543,
        607,
        671,
        863
      ],
      "atk": [
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "def": [
        14,
        34,
        52,
        118,
        134,
        150,
        198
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
        16,
        36,
        54,
        131,
        147,
        163,
        211
      ],
      "spe": [
        16,
        60,
        102,
        267,
        303,
        339,
        447
      ]
    },
    "moves": [
      {
        "id": 6221,
        "name": "龍之波動・珠光",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】無攻擊必定會命中。降低對手的特防２階段。",
        "group": "buddy",
        "type": "dragon",
        "cat": "spec",
        "power": 350,
        "acc": 0,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          }
        ],
        "opensOnceStatRaised": "spa"
      },
      {
        "id": 18501,
        "name": "木子果",
        "desc": "解除我方的異常狀態。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 3,
        "target": "ally1",
        "onUse": [
          {
            "op": "cure",
            "who": "allyTarget",
            "kinds": [
              "paralysis",
              "poison",
              "toxic",
              "burn",
              "sleep",
              "freeze"
            ]
          }
        ]
      },
      {
        "id": 6222,
        "name": "亞空裂斬・珍界",
        "desc": "【開放條件】自己使出１次拍組招式時【封印條件】使出此招式時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。首次使出此招式攻擊成功時，會讓自己發動拍組招式所需的行動數減少９次。提高自己的下次拍組招式威力增強１０階段。",
        "group": "buddy",
        "type": "dragon",
        "cat": "spec",
        "power": 600,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "opp1",
        "alwaysCrit": true,
        "onHit": [
          {
            "op": "upNext",
            "n": 10,
            "cat": "sync",
            "who": "self"
          }
        ],
        "lockedUntilOwnSync": true,
        "onFirstHit": [
          {
            "op": "syncCd",
            "n": -9
          }
        ]
      },
      {
        "id": 11166,
        "name": "掌管空間的榮耀",
        "desc": "讓自己變成下次效果絕佳威力提升狀態。提高自己的下次特殊招式威力增強３階段。讓自己變成挺住狀態。",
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
            "op": "seNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 3,
            "cat": "spec",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 124800,
      "name": "創造燦耀空間之亞空裂斬",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dragon",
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
        "id": 28041401,
        "name": "神奧的明亮花珠",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）當我方將我方場地變成任一鬥陣時，會提高自己的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "teamSetCircle",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "神奧",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 99046501,
        "name": "自由操縱空間的力量",
        "desc": "首次上場時，將會發揮下列所有效果。將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）讓我方場地變成神奧鬥陣（特殊）。提高自己的特攻６階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "zone",
                "type": "dragon",
                "ex": false
              },
              {
                "op": "circle",
                "key": "sinnoh_spec",
                "name": "神奧鬥陣（特殊）",
                "cat": "spec",
                "tag": "神奧"
              },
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
        "id": 99046601,
        "name": "安定的空間",
        "desc": "領域變成龍之領域的瞬間在場上時，會延長龍之領域的持續時間。我方場地變成神奧鬥陣（特殊）的瞬間在場上時，會延長神奧鬥陣（特殊）的持續時間。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "extends": [
          {
            "field": "zone",
            "key": "dragon",
            "sec": 50
          },
          {
            "field": "circle",
            "key": "sinnoh_spec",
            "sec": 50
          }
        ]
      },
      {
        "id": 99046701,
        "name": "分送活力",
        "desc": "使出拍組招式時，會減少自己的「木子果」的使用次數１次並提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 2,
            "cond": {
              "k": "hasUse",
              "moveId": 18501
            }
          }
        ],
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "spendUse",
                "moveId": 18501,
                "effects": []
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011690000,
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
        "cell": 1011690001,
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
        "cell": 1011690002,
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
        "cell": 1011690003,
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
        "cell": 1011690004,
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
        "cell": 1011690005,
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
        "cell": 1011690006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "不可能會輸！",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 5,
                  "cat": "sync",
                  "who": "self"
                },
                {
                  "op": "syncCd",
                  "n": -3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少３次。首次上場時，會提高自己的下次拍組招式威力增強５階段。"
      },
      {
        "cell": 1011690007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "moveId": 11166,
        "kind": "passive",
        "name": "掌管空間的榮耀：招式後變成龍之領域＆場地變成神奧鬥陣（特殊）",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11166,
              "do": [
                {
                  "op": "zone",
                  "type": "dragon",
                  "ex": false
                },
                {
                  "op": "circle",
                  "key": "sinnoh_spec",
                  "name": "神奧鬥陣（特殊）",
                  "cat": "spec",
                  "tag": "神奧"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）招式成功時，會讓我方場地變成神奧鬥陣（特殊）。"
      },
      {
        "cell": 1011690008,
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
        "cell": 1011690009,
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
        "cell": 1011690010,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": 1,
        "z": -4,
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
        "cell": 1011690011,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011690012,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6221,
        "value": 3,
        "name": "龍之波動・珠光：威力+3"
      },
      {
        "cell": 1011690013,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6221,
        "value": 3,
        "name": "龍之波動・珠光：威力+3"
      },
      {
        "cell": 1011690014,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6221,
        "value": 3,
        "name": "龍之波動・珠光：威力+3"
      },
      {
        "cell": 1011690015,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時拍組招式威力提升４",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.4,
              "cond": {
                "k": "zone",
                "type": "dragon"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，會提高拍組招式的威力。"
      },
      {
        "cell": 1011690016,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1011690017,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 6221,
        "kind": "passive",
        "name": "龍之波動・珠光：招式後招式計量槽２↑９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6221,
              "do": [
                {
                  "op": "gauge",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1011690018,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "moveId": 6222,
        "kind": "passive",
        "name": "亞空裂斬・珍界：首次攻擊時場地變成神奧鬥陣（特殊）",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 6222,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "circle",
                  "key": "sinnoh_spec",
                  "name": "神奧鬥陣（特殊）",
                  "cat": "spec",
                  "tag": "神奧"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會讓我方場地變成神奧鬥陣（特殊）。"
      },
      {
        "cell": 1011690019,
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
        "cell": 1011690020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1011690021,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "passive",
        "name": "畏縮無效",
        "effect": {
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1011690022,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011690023,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011690024,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6222,
        "value": 3,
        "name": "亞空裂斬・珍界：威力+3"
      },
      {
        "cell": 1011690025,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6222,
        "value": 3,
        "name": "亞空裂斬・珍界：威力+3"
      },
      {
        "cell": 1011690026,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1011690027,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次上場時拍組招式增強３",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 3,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強３階段。"
      },
      {
        "cell": 1011690028,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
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
        "cell": 1011690029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "moveId": 6222,
        "kind": "passive",
        "name": "亞空裂斬・珍界：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "firstMoveUse": true,
              "requireHit": true,
              "moveId": 6222,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 6222,
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011690030,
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
        "cell": 1011690031,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011690032,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011690033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6221,
        "value": 3,
        "name": "龍之波動・珠光：威力+3"
      },
      {
        "cell": 1011690034,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6221,
        "value": 3,
        "name": "龍之波動・珠光：威力+3"
      },
      {
        "cell": 1011690035,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1011690036,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -3,
        "z": 2,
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
        "cell": 1011690037,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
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
        "cell": 1011690038,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次樹果次數為０時樹果次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 18501,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 18501,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當自己有樹果效果的招式的使用次數首次變成０時，會幫此種招式的使用次數回復１次。"
      },
      {
        "cell": 1011690039,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011690040,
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
        "cell": 1011690041,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1011690042,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6222,
        "value": 3,
        "name": "亞空裂斬・珍界：威力+3"
      },
      {
        "cell": 1011690043,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6222,
        "value": 3,
        "name": "亞空裂斬・珍界：威力+3"
      },
      {
        "cell": 1011690044,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6222,
        "value": 3,
        "name": "亞空裂斬・珍界：威力+3"
      },
      {
        "cell": 1011690045,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "dragon"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1011690046,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "moveId": 6222,
        "kind": "passive",
        "name": "亞空裂斬・珍界：首次攻擊時變成龍之領域",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 6222,
              "firstMoveUse": true,
              "do": [
                {
                  "op": "zone",
                  "type": "dragon",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）"
      },
      {
        "cell": 1011690047,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "龍之領域時寶可夢招式及拍組招式↑３",
        "effect": {
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.3,
              "cond": {
                "k": "zone",
                "type": "dragon"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，會提高自己的招式和拍組招式的威力。"
      },
      {
        "cell": 1011690048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 124800,
        "value": 25,
        "name": "創造燦耀空間之亞空裂斬：威力+25"
      },
      {
        "cell": 1011690049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 124800,
        "value": 25,
        "name": "創造燦耀空間之亞空裂斬：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16010304,
        "name": "拍組招式效果絕佳時威力↑４",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky16010304"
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
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
