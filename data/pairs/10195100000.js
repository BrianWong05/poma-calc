/* 美極套裝魁奇思＆古劍豹 — 來源：brybry 2.75 遊戲資料表（trainerId 10195100000，初登場 v2.73.0） */
(function (root) {
  const PAIR = {
    "id": "10195100000",
    "releaseDate": "2026-09-30",
    "name": "美極套裝魁奇思＆古劍豹",
    "short": "美極套裝魁奇思",
    "mon": "古劍豹",
    "type": "ice",
    "weak": "fighting",
    "role": "strikeP",
    "rarity": 5,
    "exRole": "tech",
    "tags": [
      "冰",
      "合眾",
      "邪惡組織",
      "美極套裝",
      "披風"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "atk": 30,
        "type": "ice"
      },
      {
        "tag": "合眾",
        "atk": 8
      },
      {
        "tag": "邪惡組織",
        "atk": 8
      },
      {
        "tag": "美極套裝",
        "atk": 9
      },
      {
        "tag": "披風",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        102,
        180,
        255,
        552,
        616,
        680,
        872
      ],
      "atk": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
      ],
      "def": [
        15,
        35,
        53,
        130,
        146,
        162,
        210
      ],
      "spa": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spd": [
        9,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "spe": [
        18,
        65,
        110,
        286,
        322,
        358,
        466
      ]
    },
    "moves": [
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
        "target": "self",
        "notes": "下次傷害防禦尚未模擬。"
      },
      {
        "id": 19070,
        "name": "閃避強化",
        "desc": "提高自己的閃避率２階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 2
          }
        ]
      },
      {
        "id": 6233,
        "name": "凍裂之冰柱墜擊",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時攻擊必定會命中。讓對手陷入畏縮狀態。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "ice",
        "cat": "phys",
        "power": 270,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 1
          }
        ],
        "lockedUntilTeamSync": true
      },
      {
        "id": 11951,
        "name": "我早就預料到了",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊６階段。提高自己的擊中要害率３階段。",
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
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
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
    ],
    "sync": {
      "id": 200602,
      "name": "用鋒銳的憎恨使其凍結之太晶爆發",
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
        "id": 29030501,
        "name": "合眾的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有合眾標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "unovaRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "合眾",
                "perTagN": -1,
                "cap": 3
              }
            ]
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
        "id": 99049201,
        "name": "冷酷敗者的怨念",
        "desc": "我方隊伍使出拍組招式後，會減少自己的「閃避強化」的使用次數１次並發揮下列所有效果。提高自己的閃避率２階段。提高自己的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "spendUse",
                "moveId": 19070,
                "effects": [
                  {
                    "op": "stat",
                    "who": "self",
                    "stat": "eva",
                    "n": 2
                  },
                  {
                    "op": "upNext",
                    "n": 2,
                    "cat": "phys",
                    "who": "self"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": 17097101,
        "name": "首次拍組招式後賦予物理爆擊Ｇ",
        "desc": "首次使出拍組招式時，會讓對手全體拍組陷入物理招式爆擊狀態。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "break",
                "who": "opps",
                "cat": "phys"
              }
            ]
          }
        ]
      },
      {
        "id": 99049101,
        "name": "纏繞了憎恨與雪的劍",
        "desc": "增加對手受到物理招式、物理拍組招式或物理拍組極巨化招式攻擊時造成的傷害。拍組太晶化時，會降低對手全體拍組的防禦４階段。",
        "triggers": [
          {
            "on": "onTera",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "def",
                "n": -4
              }
            ]
          }
        ],
        "damageMultiplier": { "cat": "phys", "value": 1.2 },
        "notes": "「增加對手受到物理招式、物理拍組招式或物理拍組極巨化招式攻擊時造成的傷害」：官方效果資料 13086401 是 +20%。PoMaTools（DamageMultiplier 0.2，套用全隊）和 PasioNavi 線上拍組資料（independent_damage_multiplier，all_allies，給予傷害，寶可夢／拍組／拍組極巨化招式 ×1.2）一致（2026-12-19 核對）：自己在場上時，我方全體的物理攻擊傷害另外 ×1.2，不和威力加成相加。被動的物理追加傷害也乘：PasioNavi 把追加傷害當寶可夢招式（p）算，所以也套上；沒有實機驗證。"
      }
    ],
    "saPassive": {
      "id": 32023001,
      "name": "將世界變為凍土的號令",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）領域變成冰柱領域的瞬間在場上時,會延長冰柱領域的持續時間。",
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
              "op": "zone",
              "type": "ice",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "ice",
          "sec": 30
        }
      ]
    },
    "grid": [
      {
        "cell": 1019510000,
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
        "cell": 1019510001,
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
        "cell": 1019510002,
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
        "cell": 1019510003,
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
        "cell": 1019510004,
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
        "cell": 1019510005,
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
        "cell": 1019510006,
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
        "cell": 1019510007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "攻擊時命中率下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "cell": 1019510008,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "寶可夢招式及拍組招式擊中要害化",
        "effect": {
          "alwaysCritScope": "moveAndSync"
        },
        "encoded": true,
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。"
      },
      {
        "cell": 1019510009,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": -2,
        "z": 2,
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
        "cell": 1019510010,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "隊伍使出拍組招式後賦予物理增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "teamSync",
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
        "desc": "我方隊伍使出拍組招式後，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1019510011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後計數加速２",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1019510012,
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
        "cell": 1019510013,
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
        "cell": 1019510014,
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
        "cell": 1019510015,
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
        "cell": 1019510016,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6233,
        "value": 2,
        "name": "凍裂之冰柱墜擊：威力+2"
      },
      {
        "cell": 1019510017,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6233,
        "value": 2,
        "name": "凍裂之冰柱墜擊：威力+2"
      },
      {
        "cell": 1019510018,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6233,
        "value": 2,
        "name": "凍裂之冰柱墜擊：威力+2"
      },
      {
        "cell": 1019510019,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 6233,
        "kind": "passive",
        "name": "凍裂之冰柱墜擊：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6233,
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
        "cell": 1019510020,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時賦予束縛９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap",
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1019510021,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時防禦下降Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "def",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的防禦２階段。"
      },
      {
        "cell": 1019510022,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊提升時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "atk"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當自己的攻擊提高時，會提高招式的威力。"
      },
      {
        "cell": 1019510023,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1019510024,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1019510025,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1019510026,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1019510027,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4058,
        "value": 2,
        "name": "太晶爆發・玉髓：威力+2"
      },
      {
        "cell": 1019510028,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4058,
        "value": 2,
        "name": "太晶爆發・玉髓：威力+2"
      },
      {
        "cell": 1019510029,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4058,
        "value": 2,
        "name": "太晶爆發・玉髓：威力+2"
      },
      {
        "cell": 1019510030,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 182,
        "kind": "passive",
        "name": "守住：招式後場地招式計量槽加速９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1019510031,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手失敗時賦予物理增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1019510032,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "moveId": 182,
        "kind": "passive",
        "name": "守住：招式後賦予物理增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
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
        "desc": "招式成功時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1019510033,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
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
        "cell": 1019510034,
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
        "cell": 1019510035,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1019510036,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4058,
        "value": 2,
        "name": "太晶爆發・玉髓：威力+2"
      },
      {
        "cell": 1019510037,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4058,
        "value": 2,
        "name": "太晶爆發・玉髓：威力+2"
      },
      {
        "cell": 1019510038,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "拍組招式後附帶回復",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1019510039,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次拍組招式後下次效果絕佳威力提升",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1019510040,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "moveId": 4058,
        "kind": "passive",
        "name": "太晶爆發・玉髓：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4058,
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
        "cell": 1019510041,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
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
        "cell": 1019510042,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "閃避率提升時拍組招式威力提升９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "selfStatUp",
                "stat": "eva"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當自己的閃避率提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1019510043,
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
        "cell": 1019510044,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
        "z": 1,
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
        "cell": 1019510045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6233,
        "value": 2,
        "name": "凍裂之冰柱墜擊：威力+2"
      },
      {
        "cell": 1019510046,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6233,
        "value": 2,
        "name": "凍裂之冰柱墜擊：威力+2"
      },
      {
        "cell": 1019510047,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1019510048,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 11951,
        "kind": "passive",
        "name": "我早就預料到了：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11951,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11951,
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
        "cell": 1019510049,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時閃避率提升１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1019510050,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "招式後招式計量槽２↑９",
        "effect": {
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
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
        "cell": 1019510051,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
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
        "cell": 1019510052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200602,
        "value": 25,
        "name": "用鋒銳的憎恨使其凍結之太晶爆發：威力+25"
      },
      {
        "cell": 1019510053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200602,
        "value": 25,
        "name": "用鋒銳的憎恨使其凍結之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16031904,
        "name": "對手防禦↓時拍組招式↑４",
        "desc": "當對手的防禦降低時，會提高自己的拍組招式的威力。",
        "key": "arcLucky16031904",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "targetStatDown",
              "stat": "def"
            }
          }
        ]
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
      "道館模擬使用預設招式時間。"
    ],
    "category": "pokefairEx",
    "teraMove": {
      "id": 4058,
      "name": "太晶爆發・玉髓",
      "desc": "降低對手的攻擊２階段。即使對象為複數，招式的威力也不會降低。",
      "group": "move",
      "type": "ice",
      "cat": "phys",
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
          "stat": "atk",
          "n": -2,
          "chance": 1
        }
      ]
    }
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
