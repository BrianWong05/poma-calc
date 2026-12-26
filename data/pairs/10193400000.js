/* 水梧桐（2026秋季）＆古簡蝸 — 來源：brybry 2.75 遊戲資料表（trainerId 10193400000，初登場 v2.73.0） */
(function (root) {
  const PAIR = {
    "id": "10193400000",
    "releaseDate": "2026-10-14",
    "name": "水梧桐（2026秋季）＆古簡蝸",
    "short": "水梧桐（2026秋季）",
    "mon": "古簡蝸",
    "type": "grass",
    "weak": "bug",
    "role": "support",
    "rarity": 5,
    "exRole": "field",
    "tags": [
      "草",
      "豐緣",
      "邪惡組織",
      "季節服裝",
      "鍛鍊精壯的身體"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 60
      },
      {
        "tag": "豐緣",
        "hp": 13
      },
      {
        "tag": "邪惡組織",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "鍛鍊精壯的身體",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        96,
        177,
        255,
        563,
        627,
        691,
        883
      ],
      "atk": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        10,
        50,
        89,
        243,
        275,
        307,
        403
      ],
      "spa": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        18,
        60,
        99,
        253,
        285,
        317,
        413
      ],
      "spe": [
        13,
        50,
        86,
        229,
        257,
        285,
        369
      ]
    },
    "moves": [
      {
        "id": 189,
        "name": "擲泥",
        "desc": "降低對手的命中率１階段。",
        "group": "move",
        "type": "ground",
        "cat": "spec",
        "power": 13,
        "acc": 90,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1,
            "chance": 1
          }
        ]
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ]
      },
      {
        "id": 6235,
        "name": "朽木之強力鞭打",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無降低對手的防禦１階段。即使對象為複數，招式的威力也不會降低。提高我方全體拍組的下次物理招式威力增強１階段。",
        "group": "buddy",
        "type": "grass",
        "cat": "phys",
        "power": 120,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onUse": [
          {
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "allies"
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 1
          }
        ],
        "requires": "ownMoveUsed",
        "requiresLabel": "自己使出１次招式時"
      },
      {
        "id": 11934,
        "name": "真是有趣！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的防禦和特防４階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 4,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 200504,
      "name": "將經年累月的恨意一同抹去之太晶爆發",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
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
        "id": 33010501,
        "name": "首次上場時草屬性拍組太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為草屬性。",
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
        "id": 19071001,
        "name": "首次上場時變成ＥＸ青草場地",
        "desc": "首次上場時，會將場地變成ＥＸ青草場地。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "terrain",
                "type": "grass",
                "ex": true
              }
            ]
          }
        ]
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      },
      {
        "id": 99049601,
        "name": "堆積了罪人恨意的木簡",
        "desc": "減少對手使用物理招式、物理拍組招式或物理拍組極巨化招式攻擊時造成的傷害。拍組太晶化時，會降低對手全體拍組的攻擊４階段。",
        "triggers": [
          {
            "on": "onTera",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "atk",
                "n": -4
              }
            ]
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "notes": "PassiveSkillChild：13086801 被攻擊時物理寶可夢／拍組／拍組極巨化招式減少Ｇ、18130304 拍組太晶化時攻擊↓Ｇ４（以 onTera 觸發）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1019340000,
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
        "cell": 1019340001,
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
        "cell": 1019340002,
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
        "cell": 1019340003,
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
        "cell": 1019340004,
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
        "cell": 1019340005,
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
        "cell": 1019340006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1019340007,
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
        "cell": 1019340008,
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
        "cell": 1019340009,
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
        "cell": 1019340010,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6235,
        "value": 2,
        "name": "朽木之強力鞭打：威力+2"
      },
      {
        "cell": 1019340011,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6235,
        "value": 2,
        "name": "朽木之強力鞭打：威力+2"
      },
      {
        "cell": 1019340012,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6235,
        "value": 2,
        "name": "朽木之強力鞭打：威力+2"
      },
      {
        "cell": 1019340013,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次拍組招式後物理增強Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1019340014,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時攻擊下降Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的攻擊２階段。"
      },
      {
        "cell": 1019340015,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10,
        "name": "防禦+10"
      },
      {
        "cell": 1019340016,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "moveId": 4060,
        "kind": "passive",
        "name": "太晶爆發・榍石：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4060,
              "firstMoveUse": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 4060,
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
        "cell": 1019340017,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1019340018,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1019340019,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 189,
        "value": 4,
        "name": "擲泥：威力+4"
      },
      {
        "cell": 1019340020,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 189,
        "value": 4,
        "name": "擲泥：威力+4"
      },
      {
        "cell": 1019340021,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 189,
        "value": 4,
        "name": "擲泥：威力+4"
      },
      {
        "cell": 1019340022,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 189,
        "value": 10,
        "name": "擲泥：命中率+10"
      },
      {
        "cell": 1019340023,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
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
        "cell": 1019340024,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時能力２↓９",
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
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1019340025,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "moveId": 189,
        "kind": "passive",
        "name": "擲泥：攻擊時命中率下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 189,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。"
      },
      {
        "cell": 1019340026,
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
        "cell": 1019340027,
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
        "cell": 1019340028,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1019340029,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 189,
        "value": 4,
        "name": "擲泥：威力+4"
      },
      {
        "cell": 1019340030,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 189,
        "value": 4,
        "name": "擲泥：威力+4"
      },
      {
        "cell": 1019340031,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "moveId": 189,
        "kind": "passive",
        "name": "擲泥：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 189,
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
        "cell": 1019340032,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1019340033,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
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
        "cell": 1019340034,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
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
        "cell": 1019340035,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -6,
        "z": 3,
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
        "cell": 1019340036,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "青草場地時間延長３",
        "effect": {
          "extends": [
            {
              "field": "terrain",
              "key": "grass",
              "sec": 30
            }
          ],
          "notes": "青草場地時間延長３以 30 秒表示（等級 ３ × 10 秒）。"
        },
        "encoded": true,
        "desc": "場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。"
      },
      {
        "cell": 1019340037,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1019340038,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "防禦下降無效",
        "effect": {
          "statImmune": [
            "def"
          ]
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1019340039,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6235,
        "value": 2,
        "name": "朽木之強力鞭打：威力+2"
      },
      {
        "cell": 1019340040,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6235,
        "value": 2,
        "name": "朽木之強力鞭打：威力+2"
      },
      {
        "cell": 1019340041,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "moveId": 6235,
        "kind": "passive",
        "name": "朽木之強力鞭打：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6235,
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
        "cell": 1019340042,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1019340043,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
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
        "cell": 1019340044,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1019340045,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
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
        "cell": 1019340046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200504,
        "value": 25,
        "name": "將經年累月的恨意一同抹去之太晶爆發：威力+25"
      },
      {
        "cell": 1019340047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200504,
        "value": 25,
        "name": "將經年累月的恨意一同抹去之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 17048901,
        "name": "青草場地時ＨＰ回復１",
        "desc": "當場地為青草場地時，寶可夢每次行動後都會回復自己的ＨＰ。",
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。",
        "key": "arcLucky17048901"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。",
        "key": "arcLucky11011109"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087201"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "seasonal",
    "teraMove": {
      "id": 4060,
      "name": "太晶爆發・榍石",
      "desc": "攻擊必定會命中。提高我方全體拍組的下次物理招式威力增強２階段。提高我方全體拍組的下次拍組招式威力增強３階段。",
      "group": "move",
      "type": "grass",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 2,
      "uses": 1,
      "target": "opp1",
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "onUse": [
        {
          "op": "upNext",
          "n": 2,
          "cat": "phys",
          "who": "allies"
        },
        {
          "op": "upNext",
          "n": 3,
          "cat": "sync",
          "who": "allies"
        }
      ]
    }
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
