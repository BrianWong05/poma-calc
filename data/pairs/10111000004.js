/* 阿渡＆化石翼龍 — 來源：brybry 2.75 遊戲資料表（trainerId 10111000004，初登場 v2.74.0） */
(function (root) {
  const PAIR = {
    "id": "10111000004",
    "releaseDate": "2026-11-01",
    "name": "阿渡＆化石翼龍",
    "short": "阿渡",
    "mon": "化石翼龍",
    "type": "rock",
    "weak": "electric",
    "role": "sprint",
    "rarity": 5,
    "exRole": "field",
    "tags": [
      "岩石",
      "關都",
      "冠軍",
      "披風"
    ],
    "themeSkills": [
      {
        "tag": "岩石",
        "atk": 24,
        "type": "rock",
        "spe": 24
      },
      {
        "tag": "關都",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "冠軍",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "披風",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        102,
        177,
        249,
        535,
        595,
        655,
        835
      ],
      "atk": [
        16,
        75,
        132,
        352,
        400,
        448,
        592
      ],
      "def": [
        14,
        37,
        58,
        135,
        151,
        167,
        215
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
        14,
        37,
        58,
        135,
        151,
        167,
        215
      ],
      "spe": [
        15,
        65,
        113,
        300,
        340,
        380,
        500
      ]
    },
    "moves": [
      {
        "id": 63,
        "name": "破壞光線",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "rock",
        "cat": "spec",
        "power": 223,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 8201,
        "name": "關都的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成關都鬥陣（特殊）。關都鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有關都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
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
            "key": "kanto_spec",
            "name": "關都鬥陣（特殊）",
            "cat": "spec",
            "tag": "關都"
          }
        ]
      },
      {
        "id": 6252,
        "name": "原始之力・古翼",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無即使對象為複數，招式的威力也不會降低。將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）提高我方全體拍組的攻擊、防禦、特攻、特防和速度１階段。提高我方全體拍組的下次特殊招式威力增強２階段。",
        "group": "buddy",
        "type": "rock",
        "cat": "spec",
        "power": 300,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "noSpread": true,
        "onUse": [
          {
            "op": "upNext",
            "n": 2,
            "cat": "spec",
            "who": "allies"
          },
          {
            "op": "zone",
            "type": "rock",
            "ex": false
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 1
          }
        ],
        "requires": "ownMoveUsed",
        "requiresLabel": "自己使出１次招式時"
      },
      {
        "id": 11115,
        "name": "很好，很好！",
        "desc": "自己發動拍組招式所需的行動數會減少２次。提高自己的特攻６階段。提高自己的擊中要害率３階段。受到自己所剩ＨＰ的２０％的傷害。",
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
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3,
            "chance": 1
          },
          {
            "op": "loseCurrentHp",
            "percent": 20
          }
        ]
      }
    ],
    "sync": {
      "id": 131500,
      "name": "自琥珀中復活的天空王者之岩石光線",
      "desc": "自己的特攻提高得越多，威力就越大。",
      "group": "sync",
      "type": "rock",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spa",
      "statStageDivisor": 6,
      "notes": "依 Pasionavi，每階增加六分之一，6 階達到 ×2。"
    },
    "max": null,
    "passives": [
      {
        "id": 99053601,
        "name": "稱霸古代天空的龍",
        "desc": "首次上場時，會讓我方場地變成關都鬥陣（特殊）。首次使出拍組招式時，會讓我方場地變成關都鬥陣（特殊）。當我方場地為任一鬥陣且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "circle",
                "key": "kanto_spec",
                "name": "關都鬥陣（特殊）",
                "cat": "spec",
                "tag": "關都"
              }
            ]
          },
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "circle",
                "key": "kanto_spec",
                "name": "關都鬥陣（特殊）",
                "cat": "spec",
                "tag": "關都"
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "if": {
              "k": "anyCircle"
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
      {
        "id": 17099109,
        "name": "我方引發鬥陣時賦予特殊增強(１)Ｇ９",
        "desc": "當我方將我方場地變成任一鬥陣時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSetCircle",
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
      {
        "id": 13050701,
        "name": "岩石屬性替換",
        "desc": "一般屬性的招式會變成岩石屬性。",
        "notes": "「一般屬性的招式會變成岩石屬性」已直接寫在招式的屬性上（破壞光線）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011100400,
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
        "cell": 1011100401,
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
        "cell": 1011100402,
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
        "cell": 1011100403,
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
        "cell": 1011100404,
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
        "cell": 1011100405,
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
        "cell": 1011100406,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011100407,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1011100408,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 63,
        "value": 2,
        "name": "破壞光線：威力+2"
      },
      {
        "cell": 1011100409,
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
        "cell": 1011100410,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 63,
        "value": 2,
        "name": "破壞光線：威力+2"
      },
      {
        "cell": 1011100411,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 1,
        "z": -3,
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
        "cell": 1011100412,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 2,
        "z": -3,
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
        "cell": 1011100413,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "關都鬥陣（特殊）時間延長３",
        "effect": {
          "extends": [
            {
              "field": "circle",
              "key": "kanto_spec",
              "sec": 30
            }
          ],
          "notes": "關都鬥陣（特殊）時間延長３以 30 秒表示（等級 ３ × 10 秒）。"
        },
        "encoded": true,
        "desc": "我方場地變成關都鬥陣（特殊）的瞬間在場上時，會延長關都鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1011100414,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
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
        "cell": 1011100415,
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
        "cell": 1011100416,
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
        "cell": 1011100417,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6252,
        "value": 3,
        "name": "原始之力・古翼：威力+3"
      },
      {
        "cell": 1011100418,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6252,
        "value": 3,
        "name": "原始之力・古翼：威力+3"
      },
      {
        "cell": 1011100419,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "岩石領域時異常無效",
        "effect": {
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": { "k": "zone", "type": "rock" }
        },
        "encoded": true,
        "desc": "當領域為岩石領域時，不會陷入異常狀態。"
      },
      {
        "cell": 1011100420,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "岩石領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "rock"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為岩石領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1011100421,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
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
        "cell": 1011100422,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "岩石領域時拍組招式威力提升９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "zone",
                "type": "rock"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為岩石領域時，會提高拍組招式的威力。"
      },
      {
        "cell": 1011100423,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "moveId": 8201,
        "kind": "passive",
        "name": "關都的分析：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 8201,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8201,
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
        "cell": 1011100424,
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
        "cell": 1011100425,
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
        "cell": 1011100426,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "沙暴無效",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1011100427,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011100428,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6252,
        "value": 3,
        "name": "原始之力・古翼：威力+3"
      },
      {
        "cell": 1011100429,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6252,
        "value": 3,
        "name": "原始之力・古翼：威力+3"
      },
      {
        "cell": 1011100430,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6252,
        "value": 3,
        "name": "原始之力・古翼：威力+3"
      },
      {
        "cell": 1011100431,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6252,
        "kind": "passive",
        "name": "原始之力・古翼：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6252,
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
        "cell": 1011100432,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "moveId": 11115,
        "kind": "passive",
        "name": "很好，很好！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11115,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11115,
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
        "cell": 1011100433,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後計數加速１",
        "effect": {
          "triggers": [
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
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1011100434,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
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
        "cell": 1011100435,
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
        "cell": 1011100436,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011100437,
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
        "cell": 1011100438,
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
        "cell": 1011100439,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 63,
        "value": 2,
        "name": "破壞光線：威力+2"
      },
      {
        "cell": 1011100440,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 63,
        "value": 2,
        "name": "破壞光線：威力+2"
      },
      {
        "cell": 1011100441,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 63,
        "value": 2,
        "name": "破壞光線：威力+2"
      },
      {
        "cell": 1011100442,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 63,
        "kind": "passive",
        "name": "破壞光線：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 63,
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
        "cell": 1011100443,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1011100444,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "必中化",
        "effect": {
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1011100445,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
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
        "cell": 1011100446,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 131500,
        "value": 25,
        "name": "自琥珀中復活的天空王者之岩石光線：威力+25"
      },
      {
        "cell": 1011100447,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 131500,
        "value": 25,
        "name": "自琥珀中復活的天空王者之岩石光線：威力+25"
      }
    ],
    "luckyExclusive": [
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
    "category": "mix"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
