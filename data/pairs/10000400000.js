/* 赤紅（2025週年慶）＆噴火龍 — 來源：brybry 遊戲資料表（trainerId 10000400000，初登場 v2.60.0） */
(function (root) {
  const PAIR = {
    "id": "10000400000",
    "releaseDate": "2025-08-28",
    "name": "赤紅（2025週年慶）＆噴火龍",
    "short": "赤紅（2025週年慶）",
    "mon": "噴火龍",
    "type": "dragon",
    "weak": "ice",
    "role": "strikeP",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "tech",
    "tags": [
      "龍",
      "關都",
      "主角",
      "季節服裝",
      "真新鎮"
    ],
    "themeSkills": [
      {
        "tag": "龍",
        "atk": 30,
        "type": "dragon"
      },
      {
        "tag": "關都",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "真新鎮",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        110,
        189,
        264,
        561,
        625,
        689,
        881
      ],
      "atk": [
        16,
        71,
        122,
        331,
        375,
        419,
        551
      ],
      "def": [
        15,
        36,
        54,
        131,
        147,
        163,
        211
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
        15,
        36,
        54,
        131,
        147,
        163,
        211
      ],
      "spe": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 6142,
        "name": "輝爪之龍爪",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】自己的攻擊未處於提高狀態時攻擊必定會命中。讓對手陷入物理招式爆擊狀態。當自己的氣魄沒有提高時，威力會變成２倍。當自己的氣魄沒有提高時，會降低對手的防禦６階段。",
        "group": "buddy",
        "type": "dragon",
        "cat": "phys",
        "power": 100,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "opp1",
        "onHit": [
          {
            "op": "break",
            "who": "hitTargets",
            "cat": "phys"
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -6,
            "if": {
              "k": "noSyncBuff"
            }
          }
        ],
        "requiresRaisedStat": "atk",
        "powerIf": [
          {
            "cond": {
              "k": "noSyncBuff"
            },
            "mult": 2,
            "label": "氣魄尚未提升"
          }
        ]
      },
      {
        "id": 182,
        "name": "守住",
        "desc": "讓自己變成下次傷害防禦狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "self"
      },
      {
        "id": 6143,
        "name": "寶鱗之逆鱗",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】自己的攻擊未處於提高狀態時攻擊必定會命中。自己的下次特殊招式威力增強提高得越多，威力就越大。消耗自己的所有下次特殊招式威力增強。",
        "group": "buddy",
        "type": "dragon",
        "cat": "phys",
        "power": 66,
        "acc": 0,
        "gauge": 4,
        "uses": 1,
        "target": "opp1",
        "onHit": [
          {
            "op": "clearBoost",
            "cat": "spec"
          }
        ],
        "requiresRaisedStat": "atk",
        "powerByBoost": "spec"
      },
      {
        "id": 10004,
        "name": "獻給勝利的光輝",
        "desc": "自己發動拍組招式所需的行動數會減少２次。讓自己變成下次效果絕佳威力提升狀態。提高自己的下次物理招式威力增強３階段。提高自己的下次拍組招式威力增強５階段。",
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
            "op": "seNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 3,
            "cat": "phys",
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
      "id": 201501,
      "name": "在最強頂點閃耀光輝之太晶爆發",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dragon",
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
        "id": 28040201,
        "name": "關都的耀眼傳說",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有關都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）使出拍組招式後，會提高自己的下次物理招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "phys",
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
            "tag": "關都",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 33011501,
        "name": "首次上場時拍組龍太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為龍屬性。",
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
        "id": 99030301,
        "name": "四溢而出的龍之氣場",
        "desc": "首次使出招式攻擊成功時，會將領域變成龍之領域。首次使出拍組招式時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）領域變成龍之領域的瞬間在場上時，會延長龍之領域的持續時間。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "zone",
                "type": "dragon",
                "ex": false
              }
            ]
          },
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "zone",
                "type": "dragon",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "zone",
            "key": "dragon",
            "sec": 50
          }
        ]
      },
      {
        "id": 99030401,
        "name": "活生生的傳奇之直覺",
        "desc": "首次使出拍組招式時，會讓我方場地變成關都鬥陣（物理）。首次使出拍組招式時，會提高我方隊伍的氣魄１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "circle",
                "key": "kanto_phys",
                "name": "關都鬥陣（物理）",
                "cat": "phys",
                "tag": "關都"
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
        "id": 99030201,
        "name": "靜默無聲的鬥志之光輝",
        "desc": "拍組太晶化時，會提高自己的攻擊６階段。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。使出招式攻擊命中時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "onTera",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6
              }
            ]
          },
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000040000,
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
        "cell": 1000040001,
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
        "cell": 1000040002,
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
        "cell": 1000040003,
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
        "cell": 1000040004,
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
        "cell": 1000040005,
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
        "cell": 1000040006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時同步招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 6142,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "moveId": 6143,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會幫自己的同步招式的使用次數回復１次。"
      },
      {
        "cell": 1000040007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次上場時場地變成關都鬥陣（物理）＆時間延長５",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "circle",
                  "key": "kanto_phys",
                  "name": "關都鬥陣（物理）",
                  "cat": "phys",
                  "tag": "關都"
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "circle",
              "key": "kanto_phys",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成關都鬥陣（物理）。我方場地變成關都鬥陣（物理）的瞬間在場上時，會延長關都鬥陣（物理）的持續時間。"
      },
      {
        "cell": 1000040008,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1000040009,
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
        "cell": 1000040010,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000040011,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1000040012,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4043,
        "value": 2,
        "name": "太晶爆發・天藍：威力+2"
      },
      {
        "cell": 1000040013,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4043,
        "value": 2,
        "name": "太晶爆發・天藍：威力+2"
      },
      {
        "cell": 1000040014,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4043,
        "value": 2,
        "name": "太晶爆發・天藍：威力+2"
      },
      {
        "cell": 1000040015,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 4043,
        "kind": "passive",
        "name": "太晶爆發・天藍：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4043,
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
        "cell": 1000040016,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1000040017,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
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
        "cell": 1000040018,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "命中時賦予拍組招式增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會提高自己的下次拍組招式威力增強１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會提高自己的下次拍組招式威力增強１階段。"
      },
      {
        "cell": 1000040019,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000040020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1000040021,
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
        "cell": 1000040022,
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
        "cell": 1000040023,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6142,
        "value": 3,
        "name": "輝爪之龍爪：威力+3"
      },
      {
        "cell": 1000040024,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6142,
        "value": 3,
        "name": "輝爪之龍爪：威力+3"
      },
      {
        "cell": 1000040025,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6142,
        "value": 3,
        "name": "輝爪之龍爪：威力+3"
      },
      {
        "cell": 1000040026,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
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
        "cell": 1000040027,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "moveId": 10004,
        "kind": "passive",
        "name": "獻給勝利的光輝：招式後賦予特殊增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10004,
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
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1000040028,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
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
        "cell": 1000040029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "我方引發鬥陣時賦予物理增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "teamSetCircle",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當我方將我方場地變成任一鬥陣時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1000040030,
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
        "cell": 1000040031,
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
        "cell": 1000040032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6142,
        "value": 3,
        "name": "輝爪之龍爪：威力+3"
      },
      {
        "cell": 1000040033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6142,
        "value": 3,
        "name": "輝爪之龍爪：威力+3"
      },
      {
        "cell": 1000040034,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 6142,
        "kind": "passive",
        "name": "輝爪之龍爪：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6142,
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
        "cell": 1000040035,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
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
        "cell": 1000040036,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次拍組招式後挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1000040037,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次攻擊時物理／特殊增強３",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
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
        "desc": "首次使出招式攻擊成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強３階段。"
      },
      {
        "cell": 1000040038,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。"
      },
      {
        "cell": 1000040039,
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
        "cell": 1000040040,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4043,
        "value": 2,
        "name": "太晶爆發・天藍：威力+2"
      },
      {
        "cell": 1000040041,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4043,
        "value": 2,
        "name": "太晶爆發・天藍：威力+2"
      },
      {
        "cell": 1000040042,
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
        "cell": 1000040043,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 182,
        "kind": "passive",
        "name": "守住：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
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
        "cell": 1000040044,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 3,
        "z": -1,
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
        "cell": 1000040045,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為龍之領域時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1000040046,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時變成龍之領域",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）"
      },
      {
        "cell": 1000040047,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "龍之領域時寶可夢招式及拍組招式↑５",
        "effect": {
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.5,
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
        "cell": 1000040048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 201501,
        "value": 25,
        "name": "在最強頂點閃耀光輝之太晶爆發：威力+25"
      },
      {
        "cell": 1000040049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 201501,
        "value": 25,
        "name": "在最強頂點閃耀光輝之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16014104,
        "name": "龍之領域時拍組招式威力提升４",
        "desc": "當領域為龍之領域時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "zone",
              "type": "dragon"
            }
          }
        ],
        "key": "arcLucky16014104"
      },
      {
        "id": 17013501,
        "name": "異常狀態妨害無效",
        "desc": "不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。",
        "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"],
        "key": "arcLucky17013501"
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
      "id": 4043,
      "name": "太晶爆發・天藍",
      "desc": "攻擊必定會命中。每次攻擊命中時，都會幫自己增加１條招式計量槽。每次攻擊命中時，都會提高自己的下次拍組招式威力增強１階段。",
      "group": "move",
      "type": "dragon",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 3,
      "uses": 0,
      "target": "oppAll",
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "onHit": [
        {
          "op": "gauge",
          "scale": "hitTargets",
          "cap": 3,
          "sign": 1
        },
        {
          "op": "upNext",
          "cat": "sync",
          "who": "self",
          "scale": "hitTargets",
          "cap": 3,
          "sign": 1
        }
      ]
    }
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
