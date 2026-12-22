/* 火夏＆裙兒小姐（洗翠的樣子） — 來源：brybry 2.75 遊戲資料表（trainerId 10312000000，初登場 v2.61.0） */
(function (root) {
  const PAIR = {
    "id": "10312000000",
    "releaseDate": "2025-09-30",
    "name": "火夏＆裙兒小姐（洗翠的樣子）",
    "short": "火夏",
    "mon": "裙兒小姐（洗翠的樣子）",
    "type": "grass",
    "weak": "flying",
    "role": "sprint",
    "rarity": 5,
    "exRole": "strikeS",
    "tags": [
      "草",
      "神奧",
      "愛好自然之人",
      "表演家"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "atk": 24,
        "type": "grass",
        "spe": 24
      },
      {
        "tag": "神奧",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "愛好自然之人",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "表演家",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        98,
        173,
        245,
        531,
        591,
        651,
        831
      ],
      "atk": [
        15,
        65,
        113,
        300,
        340,
        380,
        500
      ],
      "def": [
        9,
        33,
        54,
        142,
        162,
        182,
        242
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
        8,
        32,
        53,
        141,
        161,
        181,
        241
      ],
      "spe": [
        14,
        60,
        102,
        278,
        314,
        350,
        458
      ]
    },
    "moves": [
      {
        "id": 437,
        "name": "飛葉風暴",
        "desc": "降低自己的特攻２階段。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 136,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "自身特攻下降會被被動「全種類↓無效」擋下，因此不列入效果。"
      },
      {
        "id": 402,
        "name": "種子炸彈",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 6153,
        "name": "勝利之舞・榮華",
        "desc": "【開放條件】當自己的氣魄為０時【封印條件】當自己的氣魄為１以上時提高自己的攻擊、防禦、特攻和速度６階段。",
        "group": "buddy",
        "type": "fighting",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "self",
        "requires": {
          "k": "noSyncBuff"
        },
        "requiresLabel": "需要氣魄為０",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 6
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
            "stat": "spe",
            "n": 6
          }
        ]
      },
      {
        "id": 13120,
        "name": "我想到了！",
        "desc": "自己發動拍組招式所需的行動數會減少２次。自己的下次物理招式威力增強處於提高狀態時，會提高自己的下次物理招式威力增強１０階段。自己的下次特殊招式威力增強處於提高狀態時，會提高自己的下次特殊招式威力增強１０階段。",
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
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "upNext",
            "n": 10,
            "cat": "phys",
            "who": "self",
            "if": "physBoost"
          },
          {
            "op": "upNext",
            "n": 10,
            "cat": "spec",
            "who": "self",
            "if": "specialBoost"
          }
        ]
      }
    ],
    "sync": {
      "id": 116900,
      "name": "梳得很強又爆強的造型之花瓣舞",
      "desc": "自己的速度提高得越多，威力就越大。",
      "group": "sync",
      "type": "grass",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spe"
    },
    "max": null,
    "passives": [
      {
        "id": 29030401,
        "name": "神奧的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有神奧標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "sinnohRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "神奧",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ]
      },
      {
        "id": 99034101,
        "name": "黃音色之舞",
        "desc": "使出物理招式攻擊成功時，會讓對手陷入物理招式爆擊狀態。使出特殊招式攻擊成功時，會讓對手陷入特殊招式爆擊狀態。此效果在對戰中僅會擇一發揮１次。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "cat": "phys",
            "do": [
              {
                "op": "break",
                "who": "hitTargets",
                "cat": "phys"
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "cat": "spec",
            "do": [
              {
                "op": "break",
                "who": "hitTargets",
                "cat": "spec"
              }
            ]
          }
        ],
        "teamOnce": "arezuYellowDance"
      },
      {
        "id": 99034201,
        "name": "綠音色之舞",
        "desc": "使出物理招式攻擊成功時，會降低對手的防禦２階段。使出物理招式攻擊成功時，會提高自己的下次物理招式威力增強３階段。使出特殊招式攻擊成功時，會降低對手的特防２階段。使出特殊招式攻擊成功時，會提高自己的下次特殊招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "cat": "phys",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -2
              },
              {
                "op": "upNext",
                "n": 3,
                "cat": "phys",
                "who": "self"
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "cat": "spec",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -2
              },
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
        "id": 18022601,
        "name": "全種類↓無效＆寶可夢招式及拍組招式擊中要害化",
        "desc": "所有的能力都不會降低。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "statImmune": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva",
          "crit"
        ],
        "alwaysCritScope": "moveAndSync"
      }
    ],
    "saPassive": {
      "id": 32021101,
      "name": "梳得強韌又美麗的造型",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次上場時，會讓我方場地變成神奧鬥陣（防禦）。我方場地變成神奧鬥陣（防禦）的瞬間在場上時，會延長神奧鬥陣（防禦）的持續時間。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "syncCd",
              "n": -1
            },
            {
              "op": "circle",
              "key": "sinnoh_def",
              "name": "神奧鬥陣（防禦）",
              "cat": "def",
              "tag": "神奧"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "circle",
          "key": "sinnoh_def",
          "sec": 30
        }
      ]
    },
    "grid": [
      {
        "cell": 1031200000,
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
        "cell": 1031200001,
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
        "cell": 1031200002,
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
        "cell": 1031200003,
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
        "cell": 1031200004,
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
        "cell": 1031200005,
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
        "cell": 1031200006,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": 2,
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
        "cell": 1031200007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次拍組招式後賦予特殊增強Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1031200008,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 5,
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
                  "moveId": 13120,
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
        "cell": 1031200009,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時速度下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1031200010,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次拍組招式後物理增強Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "phys",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1031200011,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 5,
        "kind": "passive",
        "name": "攻擊時賦予物理／特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                },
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
        "desc": "使出招式攻擊成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1031200012,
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
        "cell": 1031200013,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1031200014,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 437,
        "value": 3,
        "name": "飛葉風暴：威力+3"
      },
      {
        "cell": 1031200015,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 437,
        "value": 3,
        "name": "飛葉風暴：威力+3"
      },
      {
        "cell": 1031200016,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "moveId": 437,
        "kind": "passive",
        "name": "飛葉風暴：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 437,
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
        "cell": 1031200017,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時賦予混亂９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1031200018,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1031200019,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依速度升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1031200020,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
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
        "cell": 1031200021,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1031200022,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1031200023,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 402,
        "value": 3,
        "name": "種子炸彈：威力+3"
      },
      {
        "cell": 1031200024,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 402,
        "value": 3,
        "name": "種子炸彈：威力+3"
      },
      {
        "cell": 1031200025,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 402,
        "value": 3,
        "name": "種子炸彈：威力+3"
      },
      {
        "cell": 1031200026,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1031200027,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "moveId": 13120,
        "kind": "passive",
        "name": "我想到了！：招式後附帶回復９",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1031200028,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 3,
        "moveId": 13120,
        "kind": "passive",
        "name": "我想到了！：訓練家招式後下次不消耗計量槽Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13120,
              "do": [
                {
                  "op": "freeNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1031200029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "moveId": 402,
        "kind": "passive",
        "name": "種子炸彈：攻擊時攻擊２↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 402,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊２階段。"
      },
      {
        "cell": 1031200030,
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
        "cell": 1031200031,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1031200032,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1031200033,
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
        "cell": 1031200034,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 402,
        "value": 3,
        "name": "種子炸彈：威力+3"
      },
      {
        "cell": 1031200035,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 402,
        "value": 3,
        "name": "種子炸彈：威力+3"
      },
      {
        "cell": 1031200036,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "moveId": 402,
        "kind": "passive",
        "name": "種子炸彈：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 402,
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
        "cell": 1031200037,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "訓練家出招後場地招式計量槽加速９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1031200038,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -6,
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
        "cell": 1031200039,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時賦予物理／特殊增強３",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 3,
                  "cat": "phys",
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
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強３階段。"
      },
      {
        "cell": 1031200040,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 116900,
        "value": 50,
        "name": "梳得很強又爆強的造型之花瓣舞：威力+50"
      },
      {
        "cell": 1031200041,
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
        "cell": 1031200042,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 3,
        "z": -1,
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
        "cell": 1031200043,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1031200044,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1031200045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 437,
        "value": 3,
        "name": "飛葉風暴：威力+3"
      },
      {
        "cell": 1031200046,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 437,
        "value": 3,
        "name": "飛葉風暴：威力+3"
      },
      {
        "cell": 1031200047,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 437,
        "value": 3,
        "name": "飛葉風暴：威力+3"
      },
      {
        "cell": 1031200048,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 437,
        "value": 10,
        "name": "飛葉風暴：命中率+10"
      },
      {
        "cell": 1031200049,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "晴天時異常無效",
        "effect": {
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": "sunny"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，不會陷入異常狀態。"
      },
      {
        "cell": 1031200050,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "moveId": 437,
        "kind": "passive",
        "name": "飛葉風暴：攻擊時特攻２↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 437,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻２階段。"
      },
      {
        "cell": 1031200051,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 6,
        "z": -4,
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
        "cell": 1031200052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 116900,
        "value": 25,
        "name": "梳得很強又爆強的造型之花瓣舞：威力+25"
      },
      {
        "cell": 1031200053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 116900,
        "value": 25,
        "name": "梳得很強又爆強的造型之花瓣舞：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010403,
        "name": "效果絕佳時威力提升３",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.3,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky13010403"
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
                "n": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "pokefairEx"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
