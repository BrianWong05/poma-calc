/* 珠貝（2025週年慶）＆火爆獸（洗翠的樣子） — 來源：brybry 遊戲資料表（trainerId 10285410000，初登場 v2.60.0） */
(function (root) {
  const PAIR = {
    "id": "10285410000",
    "releaseDate": "2025-08-28",
    "name": "珠貝（2025週年慶）＆火爆獸（洗翠的樣子）",
    "short": "珠貝（2025週年慶）",
    "mon": "火爆獸（洗翠的樣子）",
    "type": "poison",
    "weak": "ground",
    "role": "field",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "strikeS",
    "tags": [
      "毒",
      "神奧",
      "季節服裝",
      "愛好自然之人",
      "洗翠的冒險"
    ],
    "themeSkills": [
      {
        "tag": "毒",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "神奧",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "愛好自然之人",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "洗翠的冒險",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        96,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        6,
        43,
        79,
        222,
        250,
        278,
        362
      ],
      "def": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spe": [
        14,
        55,
        94,
        248,
        280,
        312,
        408
      ]
    },
    "moves": [
      {
        "id": 6145,
        "name": "幻光之禍不單行",
        "desc": "【開放條件】對手的場地上有陷入異常狀態的寶可夢時【封印條件】無當對手陷入異常狀態時，威力會變成２倍。降低對手的命中率３階段。讓對手陷入特殊招式爆擊狀態。",
        "group": "buddy",
        "type": "ghost",
        "cat": "spec",
        "power": 150,
        "acc": 100,
        "gauge": 1,
        "uses": 1,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -3
          },
          {
            "op": "break",
            "who": "hitTargets",
            "cat": "spec"
          }
        ],
        "requires": {
          "k": "enemyStatus"
        },
        "requiresLabel": "對手的場地上有陷入異常狀態的寶可夢時",
        "opensOnce": true,
        "powerIf": [
          {
            "cond": "targetAilment",
            "mult": 2,
            "label": "對手陷入異常"
          }
        ]
      },
      {
        "id": 19002,
        "name": "好傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的６０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 60
          }
        ]
      },
      {
        "id": 6146,
        "name": "絢麗之破壞光線",
        "desc": "【開放條件】對手的場地上有陷入異常狀態的寶可夢時【封印條件】無即使對象為複數，招式的威力也不會降低。當對手陷入異常狀態時，威力會變成２倍。當自己的氣魄沒有提高時，會讓自己變成下次效果絕佳威力提升狀態。當自己的氣魄沒有提高時，會提高自己的下次拍組招式威力增強５階段。當自己的氣魄提高時，會讓自己發動拍組招式所需的行動數減少２次。",
        "group": "buddy",
        "type": "poison",
        "cat": "spec",
        "power": 100,
        "acc": 100,
        "gauge": 4,
        "uses": 2,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "seNext",
            "who": "self",
            "if": {
              "k": "noSyncBuff"
            }
          },
          {
            "op": "upNext",
            "n": 5,
            "cat": "sync",
            "who": "self",
            "if": {
              "k": "noSyncBuff"
            }
          },
          {
            "op": "syncCd",
            "n": -2,
            "if": {
              "k": "hasSyncBuff"
            }
          }
        ],
        "requires": {
          "k": "enemyStatus"
        },
        "requiresLabel": "對手的場地上有陷入異常狀態的寶可夢時",
        "opensOnce": true,
        "powerIf": [
          {
            "cond": "targetAilment",
            "mult": 2,
            "label": "對手陷入異常"
          }
        ]
      },
      {
        "id": 12855,
        "name": "數大就是強！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。提高我方的特攻６階段。提高我方的擊中要害率３階段。",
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
            "n": 6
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
      "id": 200801,
      "name": "大家的空間綻放光輝之太晶爆發",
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
        "id": 28040301,
        "name": "洗翠的耀眼珍珠",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 20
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
        "id": 33010801,
        "name": "首次上場時拍組毒太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為毒屬性。",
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
        "id": 99030601,
        "name": "侵蝕靈魂的空間",
        "desc": "一般屬性的招式會變成毒屬性。首次使出招式攻擊成功時，會將領域變成ＥＸ劇毒領域。（ＥＸ劇毒領域會提高毒屬性的攻擊的威力。）",
        "triggers": [
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "zone",
                "type": "poison",
                "ex": true
              }
            ]
          }
        ]
      },
      {
        "id": 99030701,
        "name": "深謀遠慮的首領的決斷",
        "desc": "首次使出拍組招式時，會讓我方場地變成神奧鬥陣（特殊）。首次使出拍組招式時，會提高我方隊伍的氣魄１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "circle",
                "key": "sinnoh_spec",
                "name": "神奧鬥陣（特殊）",
                "cat": "spec",
                "tag": "神奧"
              },
              {
                "op": "syncBuff",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 99030501,
        "name": "平息對戰的幫手",
        "desc": "當對手陷入異常狀態且我方使出招式攻擊成功時，會分別提高該我方拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。當對手陷入異常狀態且我方使出招式攻擊成功時，會提高該我方拍組的下次拍組招式威力增強２階段。",
        "triggers": [
          {
            "on": "teamAttackHit",
            "if": {
              "k": "targetAilment"
            },
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "actingAlly"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "actingAlly"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "sync",
                "who": "actingAlly"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1028541000,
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
        "cell": 1028541001,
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
        "cell": 1028541002,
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
        "cell": 1028541003,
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
        "cell": 1028541004,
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
        "cell": 1028541005,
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
        "cell": 1028541006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "再獲鎮撫之力",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6145,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 6145,
                  "n": 1
                }
              ]
            },
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6146,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 6146,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出「幻光之禍不單行」時，會幫該招式的使用次數回復１次。首次使出「絢麗之破壞光線」時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028541007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次上場時場地變成神奧鬥陣（特殊）＆時間延長５",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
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
          ],
          "extends": [
            {
              "field": "circle",
              "key": "sinnoh_spec",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成神奧鬥陣（特殊）。我方場地變成神奧鬥陣（特殊）的瞬間在場上時，會延長神奧鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1028541008,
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
        "cell": 1028541009,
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
        "cell": 1028541010,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4045,
        "value": 2,
        "name": "太晶爆發・紫晶：威力+2"
      },
      {
        "cell": 1028541011,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4045,
        "value": 2,
        "name": "太晶爆發・紫晶：威力+2"
      },
      {
        "cell": 1028541012,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手中毒時拍組招式↑３",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1028541013,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 12855,
        "kind": "passive",
        "name": "數大就是強！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12855,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12855,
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
        "cell": 1028541014,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4045,
        "value": 2,
        "name": "太晶爆發・紫晶：威力+2"
      },
      {
        "cell": 1028541015,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手中毒時威力↑５",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1028541016,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時賦予劇毒Ｇ",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "toxic"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓對手全體拍組陷入劇毒狀態。"
      },
      {
        "cell": 1028541017,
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
        "cell": 1028541018,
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
        "cell": 1028541019,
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
        "cell": 1028541020,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "passive",
        "name": "中毒無效",
        "effect": {
          "immune": [
            "poison",
            "toxic"
          ]
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1028541021,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6146,
        "value": 4,
        "name": "絢麗之破壞光線：威力+4"
      },
      {
        "cell": 1028541022,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6146,
        "value": 4,
        "name": "絢麗之破壞光線：威力+4"
      },
      {
        "cell": 1028541023,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手中毒傷害增加２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的中毒及劇毒傷害。"
      },
      {
        "cell": 1028541024,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 6146,
        "kind": "passive",
        "name": "絢麗之破壞光線：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6146,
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
        "cell": 1028541025,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1028541026,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊中毒中的對手時防禦特防↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "poison"
              },
              "do": [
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
                  "stat": "spd",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的防禦和特防１階段。"
      },
      {
        "cell": 1028541027,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後特殊增強３",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高自己的下次特殊招式威力增強３階段。"
      },
      {
        "cell": 1028541028,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1028541029,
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
        "cell": 1028541030,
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
        "cell": 1028541031,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1028541032,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "moveId": 4045,
        "kind": "passive",
        "name": "太晶爆發・紫晶：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4045,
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
        "cell": 1028541033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4045,
        "value": 2,
        "name": "太晶爆發・紫晶：威力+2"
      },
      {
        "cell": 1028541034,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4045,
        "value": 2,
        "name": "太晶爆發・紫晶：威力+2"
      },
      {
        "cell": 1028541035,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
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
        "cell": 1028541036,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": -5,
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
        "cell": 1028541037,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式瞄準要害１",
        "effect": {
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
        "cell": 1028541038,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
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
        "cell": 1028541039,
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
        "cell": 1028541040,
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
        "cell": 1028541041,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6145,
        "value": 5,
        "name": "幻光之禍不單行：威力+5"
      },
      {
        "cell": 1028541042,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6145,
        "value": 5,
        "name": "幻光之禍不單行：威力+5"
      },
      {
        "cell": 1028541043,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "劇毒領域時招式計量槽加速２",
        "effect": {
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
        "cell": 1028541044,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "劇毒領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為劇毒領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1028541045,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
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
        "cell": 1028541046,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "劇毒領域時間延長３",
        "effect": {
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
        "cell": 1028541047,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "moveId": 19002,
        "kind": "passive",
        "name": "好傷藥：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19002,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19002,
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
        "cell": 1028541048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200801,
        "value": 25,
        "name": "大家的空間綻放光輝之太晶爆發：威力+25"
      },
      {
        "cell": 1028541049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200801,
        "value": 25,
        "name": "大家的空間綻放光輝之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16013504,
        "name": "對手中毒時拍組招式↑４",
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "targetStatusKind",
              "kind": "poison"
            }
          }
        ],
        "key": "arcLucky16013504"
      },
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
        "key": "arcLucky16030702"
      },
      {
        "id": 99054601,
        "name": "淨化靈魂的火焰",
        "desc": "自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）擊中對手要害時，會提高當下該攻擊的威力。使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "power": [
          {
            "scope": "move",
            "perSyncBuff": 0.1,
            "cap": 0.5
          },
          {
            "scope": "all",
            "value": 0.2,
            "cond": "crit"
          }
        ],
        "key": "arcLucky99054601"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ],
    "teraMove": {
      "id": 4045,
      "name": "太晶爆發・紫晶",
      "desc": "降低對手的防禦和特防１階段。讓對手陷入劇毒狀態。即使對象為複數，招式的威力也不會降低。",
      "group": "move",
      "type": "poison",
      "cat": "spec",
      "power": 100,
      "acc": 100,
      "gauge": 1,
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
          "stat": "def",
          "n": -1,
          "chance": 1
        },
        {
          "op": "stat",
          "who": "hitTargets",
          "stat": "spd",
          "n": -1,
          "chance": 1
        },
        {
          "op": "status",
          "who": "hitTargets",
          "kind": "toxic",
          "chance": 1
        }
      ]
    }
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
