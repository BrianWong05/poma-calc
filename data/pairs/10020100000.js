/* 美極套裝鬥也＆蓋諾賽克特 — 來源：brybry 2.75 遊戲資料表（trainerId 10020100000，初登場 v2.26.0） */
(function (root) {
  const PAIR = {
    "id": "10020100000",
    "releaseDate": "2022-11-02",
    "name": "美極套裝鬥也＆蓋諾賽克特",
    "short": "美極套裝鬥也",
    "mon": "蓋諾賽克特",
    "type": "bug",
    "weak": "fire",
    "role": "tech",
    "rarity": 5,
    "exRole": "strikeS",
    "tags": [
      "蟲",
      "合眾",
      "主角",
      "美極套裝",
      "合眾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "蟲",
        "hp": 24,
        "atk": 24,
        "type": "bug"
      },
      {
        "tag": "合眾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "美極套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "合眾的冒險",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        103,
        176,
        245,
        520,
        580,
        640,
        820
      ],
      "atk": [
        12,
        49,
        85,
        228,
        256,
        284,
        368
      ],
      "def": [
        15,
        37,
        58,
        135,
        151,
        167,
        215
      ],
      "spa": [
        19,
        68,
        113,
        300,
        340,
        380,
        500
      ],
      "spd": [
        15,
        37,
        58,
        135,
        151,
        167,
        215
      ],
      "spe": [
        14,
        57,
        96,
        261,
        297,
        333,
        441
      ]
    },
    "moves": [
      {
        "id": 319,
        "name": "金屬音",
        "desc": "降低對手的特防２階段。",
        "group": "move",
        "type": "steel",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          }
        ]
      },
      {
        "id": 19082,
        "name": "要害攻擊＋",
        "desc": "提高自己的擊中要害率２階段。",
        "group": "move",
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
            "stat": "crit",
            "n": 2,
            "chance": 1
          }
        ]
      },
      {
        "id": 546,
        "name": "高科技光炮",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "bug",
        "cat": "spec",
        "power": 200,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "對手的弱點是火、水、電、冰時，被動「鬥也的策略」會把屬性變成對手的弱點屬性。"
      },
      {
        "id": 10201,
        "name": "目標精確！",
        "desc": "提高自己的特攻３階段。讓自己變成下次效果絕佳威力提升狀態。",
        "group": "trainer",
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
            "stat": "spa",
            "n": 3,
            "chance": 1
          },
          {
            "op": "seNext",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 90700,
      "name": "朝勝利的所在擊出之蟲鳴",
      "desc": "對手的特防降低得越多，威力就越大。",
      "group": "sync",
      "type": "bug",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "spd"
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 13051001,
        "name": "蟲屬性替換",
        "desc": "一般屬性的招式會變成蟲屬性。",
        "notes": "「一般屬性的招式會變成蟲屬性」已直接寫在招式的屬性上（高科技光炮）。"
      },
      {
        "id": 99011701,
        "name": "鬥也的目的",
        "desc": "目標對手的弱點屬性為火、水、電、冰、蟲中任一屬性時，在使出招式攻擊成功時，會降低對手的弱點屬性的屬性抵抗１階段。此效果針對各個對手僅會發揮１次。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetWeakTo",
              "types": [
                "fire",
                "water",
                "electric",
                "ice",
                "bug"
              ]
            },
            "oncePerTarget": true,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "weak",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 99011801,
        "name": "鬥也的策略",
        "desc": "攻擊弱點屬性為火、水、電、冰中任一屬性的對手時，會將攻擊招式的屬性變更成對手的弱點屬性後進行攻擊。",
        "typeToFoeWeakness": [
          "fire",
          "water",
          "electric",
          "ice"
        ],
        "notes": "說明寫的是「攻擊招式」，所以只改寶可夢招式（高科技光炮），拍組招式維持蟲屬性。"
      }
    ],
    "saPassive": {
      "id": 32015301,
      "name": "古代的狩獵技巧",
      "desc": "當攻擊對象的屬性抵抗降低時，會提高我方全體拍組的招式的威力。上場時，會提高自己的特攻３階段。當招式的效果絕佳時，會讓自己變成下次計量槽消耗０狀態。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "stat",
              "who": "self",
              "stat": "spa",
              "n": 3,
              "chance": 1
            }
          ]
        },
        {
          "on": "afterAttackHit",
          "if": "superEffective",
          "do": [
            {
              "op": "freeNext",
              "who": "self"
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "targetRebuff"
          }
        }
      ],
      "notes": "PassiveSkillChild：16017702 對手抵抗↓時威力提升Ｇ２（+20%）。威力依通用規則：等級 × 10%，遊戲資料沒有倍率數字。"
    },
    "grid": [
      {
        "cell": 1002010000,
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
        "cell": 1002010001,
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
        "cell": 1002010002,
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
        "cell": 1002010003,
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
        "cell": 1002010004,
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
        "cell": 1002010005,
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
        "cell": 1002010006,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "效果絕佳時威力提升１",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "superEffective"
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1002010007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "上場時擊中要害率提升Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1002010008,
        "energy": 12,
        "orbs": 144,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "鬥也的目的",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetWeakTo",
                "types": [
                  "fire",
                  "water",
                  "electric",
                  "ice",
                  "bug"
                ]
              },
              "oncePerTarget": true,
              "do": [
                {
                  "op": "rebuff",
                  "who": "hitTargets",
                  "type": "weak",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "遊戲資料裡這一格和本體的被動是同一個技能（99011701），各有一份：當作兩個各自發揮，每個對手共降低 2 階段（推測，和其他重複的石盤被動一樣）。"
        },
        "encoded": true,
        "desc": "目標對手的弱點屬性為火、水、電、冰、蟲中任一屬性時，在使出招式攻擊成功時，會降低對手的弱點屬性的屬性抵抗１階段。此效果針對各個對手僅會發揮１次。"
      },
      {
        "cell": 1002010009,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": -2,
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
        "cell": 1002010010,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "效果絕佳時速度下降２階段９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "superEffective",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當招式的效果絕佳時，會降低對手的速度２階段。"
      },
      {
        "cell": 1002010011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "依對手速度降幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1002010012,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1002010013,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 546,
        "value": 2,
        "name": "高科技光炮：威力+2"
      },
      {
        "cell": 1002010014,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1002010015,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 546,
        "value": 2,
        "name": "高科技光炮：威力+2"
      },
      {
        "cell": 1002010016,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 546,
        "value": 2,
        "name": "高科技光炮：威力+2"
      },
      {
        "cell": 1002010017,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "蟲屬性攻擊時特攻下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveType": "bug",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出蟲屬性的招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1002010018,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1002010019,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 546,
        "kind": "passive",
        "name": "高科技光炮：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 546,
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
        "cell": 1002010020,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "蟲屬性攻擊時特防下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveType": "bug",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出蟲屬性的招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1002010021,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "水屬性攻擊時防禦下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveType": "water",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出水屬性的招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1002010022,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "效果絕佳時下次不消耗計量槽２",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "superEffective",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當招式的效果絕佳時，有３０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1002010023,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "麻痺無效",
        "effect": {
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1002010024,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1002010025,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1002010026,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10,
        "name": "防禦+10"
      },
      {
        "cell": 1002010027,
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
        "cell": 1002010028,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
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
        "cell": 1002010029,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "moveId": 319,
        "kind": "passive",
        "name": "金屬音：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 319,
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
        "cell": 1002010030,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "moveId": 319,
        "kind": "passive",
        "name": "金屬音：寶可夢使出變化招式時招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 319,
              "do": [
                {
                  "op": "gauge",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1002010031,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "moveId": 319,
        "kind": "passive",
        "name": "金屬音：寶可夢招式下降Ｇ９",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在寶可夢使出招式降低對手的能力時，會讓降低能力的對象變成對手全體拍組。"
      },
      {
        "cell": 1002010032,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "束縛無效",
        "effect": {
          "immune": [
            "trap"
          ]
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1002010033,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "moveId": 10201,
        "kind": "passive",
        "name": "目標精確！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 10201,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10201,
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
        "cell": 1002010034,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1002010035,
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
        "cell": 1002010036,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "玉蟲領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "bug"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為玉蟲領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002010037,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1002010038,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手特防降幅威力↑",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spd",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1002010039,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "玉蟲領域時威力提升１",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "zone",
                "type": "bug"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為玉蟲領域時，會提高招式的威力。"
      },
      {
        "cell": 1002010040,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "電屬性攻擊時賦予麻痺９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveType": "electric",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "paralysis"
                }
              ]
            }
          ],
          "notes": "說明沒有寫機率，編成 100%。對手的弱點是電時，高科技光炮會變成電屬性而發動。"
        },
        "encoded": true,
        "desc": "使出電屬性的招式攻擊成功時，會讓對手陷入麻痺狀態。"
      },
      {
        "cell": 1002010041,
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
        "cell": 1002010042,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 546,
        "value": 2,
        "name": "高科技光炮：威力+2"
      },
      {
        "cell": 1002010043,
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
        "cell": 1002010044,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1002010045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 546,
        "value": 2,
        "name": "高科技光炮：威力+2"
      },
      {
        "cell": 1002010046,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1002010047,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "火屬性攻擊時攻擊下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveType": "fire",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出火屬性的招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1002010048,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1002010049,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 19082,
        "kind": "passive",
        "name": "要害攻擊＋：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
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
        "cell": 1002010050,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "冰屬性攻擊時賦予冰凍２",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveType": "ice",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "freeze",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。對手的弱點是冰時，高科技光炮會變成冰屬性而發動。"
        },
        "encoded": true,
        "desc": "使出冰屬性的招式攻擊成功時，有３０％的機率會讓對手陷入冰凍狀態。"
      },
      {
        "cell": 1002010051,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1002010052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 90700,
        "value": 25,
        "name": "朝勝利的所在擊出之蟲鳴：威力+25"
      },
      {
        "cell": 1002010053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 90700,
        "value": 25,
        "name": "朝勝利的所在擊出之蟲鳴：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。",
        "key": "arcLucky16010305"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 5,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17085605"
      },
      {
        "id": 17046404,
        "name": "效果絕佳時下次效果絕佳威力提升４",
        "desc": "當招式的效果絕佳時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "superEffective",
            "do": [
              {
                "op": "seNext",
                "who": "self",
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。",
        "key": "arcLucky17046404"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ],
    "category": "pokefair"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
