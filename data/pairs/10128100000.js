/* 美極套裝滿充＆沙奈朵 — 來源：brybry 2.75 遊戲資料表（trainerId 10128100000，初登場 v2.25.0） */
(function (root) {
  const PAIR = {
    "id": "10128100000",
    "releaseDate": "2022-09-28",
    "name": "美極套裝滿充＆沙奈朵",
    "short": "美極套裝滿充",
    "mon": "沙奈朵",
    "type": "fairy",
    "weak": "ghost",
    "role": "tech",
    "rarity": 5,
    "exRole": "sprint",
    "tags": [
      "妖精",
      "豐緣",
      "勁敵",
      "美極套裝",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "妖精",
        "hp": 24,
        "atk": 24,
        "type": "fairy"
      },
      {
        "tag": "豐緣",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "美極套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "鬥志昂揚",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        92,
        167,
        239,
        525,
        585,
        645,
        825
      ],
      "atk": [
        10,
        49,
        85,
        228,
        260,
        292,
        388
      ],
      "def": [
        10,
        36,
        60,
        159,
        179,
        199,
        259
      ],
      "spa": [
        21,
        86,
        146,
        388,
        440,
        492,
        648
      ],
      "spd": [
        13,
        39,
        63,
        162,
        182,
        202,
        262
      ],
      "spe": [
        12,
        43,
        73,
        194,
        218,
        242,
        314
      ]
    },
    "moves": [
      {
        "id": 574,
        "name": "魅惑之聲",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 45,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 19680,
        "name": "妖精祈願",
        "desc": "將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）",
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
            "type": "fairy",
            "ex": false
          }
        ]
      },
      {
        "id": 6003,
        "name": "極魔法閃耀",
        "desc": "【開放條件】我方變成超級進化的樣子時【封印條件】無降低對手的攻擊和特攻４階段。降低對手的妖精屬性抵抗１階段。",
        "group": "buddy",
        "type": "fairy",
        "cat": "spec",
        "power": 100,
        "acc": 100,
        "gauge": 0,
        "uses": 1,
        "target": "oppAll",
        "requires": "teamMega",
        "requiresLabel": "我方變成超級進化的樣子時",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -4
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -4
          },
          {
            "op": "rebuff",
            "who": "hitTargets",
            "type": "fairy",
            "n": -1
          }
        ],
        "notes": "開放條件「我方變成超級進化的樣子時」以 teamMega 表示：我方其他拍組超級進化也能開放此招；封印條件為無。"
      },
      {
        "id": 11281,
        "name": "我會追上的！",
        "desc": "提高自己的特攻２階段。提高自己的特防和擊中要害率１階段。",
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
            "n": 2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": 1,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 63500,
      "name": "和大家攜手挑戰世界之魔法閃耀",
      "desc": "變成超級沙奈朵直到對戰結束。當領域為妖精領域時，威力會提高。",
      "group": "sync",
      "type": "fairy",
      "cat": "spec",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        },
        {
          "op": "mega"
        }
      ],
      "powerIf": [
        {
          "cond": {
            "k": "zone",
            "type": "fairy"
          },
          "mult": 2,
          "label": "妖精領域"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 15010101,
        "name": "首次上場時計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 17047404,
        "name": "攻擊時賦予混亂４",
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。",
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
      {
        "id": 18090302,
        "name": "上場時速度提升Ｇ２",
        "desc": "上場時，會提高我方全體拍組的速度２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 2,
                "chance": 1
              }
            ]
          }
        ]
      },
      {
        "id": 15010102,
        "name": "首次上場時計數加速２",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。",
        "triggers": [
          {
            "on": "battleStart",
            "if": "mega",
            "refireOnMega": true,
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32017201,
      "name": "綠髮貴公子",
      "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。當領域為妖精領域時，會提高我方全體拍組的招式的威力。首次上場時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "zone",
              "type": "fairy",
              "ex": false
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "move",
          "value": 0.9,
          "cond": {
            "k": "targetConfused"
          }
        },
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "zone",
            "type": "fairy"
          }
        }
      ],
      "notes": "PassiveSkillChild：13011809 對手混亂時威力提升９（+90%，只有自己）、13082502 妖精領域時威力↑Ｇ２（+20%，我方全體）。威力依官方效果資料。"
    },
    "grid": [
      {
        "cell": 1012810000,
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
        "cell": 1012810001,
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
        "cell": 1012810002,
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
        "cell": 1012810003,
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
        "cell": 1012810004,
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
        "cell": 1012810005,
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
        "cell": 1012810006,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "moveId": 574,
        "kind": "passive",
        "name": "魅惑之聲：效果絕佳時威力提升５",
        "effect": {
          "power": [{ "scope": "move", "value": 0.5, "cond": "superEffective", "moveId": 574 }]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1012810007,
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
        "cell": 1012810008,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "moveId": 19680,
        "kind": "passive",
        "name": "妖精祈願：使出招式後賦予特殊增強(１)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19680,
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
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1012810009,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次上場時場地招式計量槽加速",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1012810010,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1012810011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "妖精領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "fairy",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成妖精領域的瞬間在場上時，會延長妖精領域的持續時間。"
      },
      {
        "cell": 1012810012,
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
        "cell": 1012810013,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1012810014,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1012810015,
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
        "cell": 1012810016,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 574,
        "value": 4,
        "name": "魅惑之聲：威力+4"
      },
      {
        "cell": 1012810017,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 574,
        "value": 4,
        "name": "魅惑之聲：威力+4"
      },
      {
        "cell": 1012810018,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 574,
        "value": 4,
        "name": "魅惑之聲：威力+4"
      },
      {
        "cell": 1012810019,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 574,
        "kind": "passive",
        "name": "魅惑之聲：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 574,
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
        "cell": 1012810020,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手特攻降幅威力↑",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1012810021,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "moveId": 574,
        "kind": "passive",
        "name": "魅惑之聲：對手妨害狀態時威力↑５",
        "effect": {
          "power": [{ "scope": "move", "value": 0.5, "cond": "targetInterference", "moveId": 574 }]
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1012810022,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時擊中要害率提升１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1012810023,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1012810024,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1012810025,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6003,
        "value": 3,
        "name": "極魔法閃耀：威力+3"
      },
      {
        "cell": 1012810026,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "moveId": 11281,
        "kind": "passive",
        "name": "我會追上的！：招式後特攻提升１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11281,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1012810027,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "moveId": 11281,
        "kind": "passive",
        "name": "我會追上的！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11281,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11281,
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
        "cell": 1012810028,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6003,
        "value": 3,
        "name": "極魔法閃耀：威力+3"
      },
      {
        "cell": 1012810029,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時速度提升Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1012810030,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手特攻降幅拍組招式威力↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1012810031,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時特攻下降Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spa",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的特攻２階段。"
      },
      {
        "cell": 1012810032,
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
        "cell": 1012810033,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 574,
        "value": 4,
        "name": "魅惑之聲：威力+4"
      },
      {
        "cell": 1012810034,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "moveId": 19680,
        "kind": "passive",
        "name": "妖精祈願：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19680,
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
        "cell": 1012810035,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 10,
        "name": "特防+10"
      },
      {
        "cell": 1012810036,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 574,
        "value": 4,
        "name": "魅惑之聲：威力+4"
      },
      {
        "cell": 1012810037,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "妖精領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "fairy"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為妖精領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1012810038,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -3,
        "z": 2,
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
        "cell": 1012810039,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "妖精領域時全種類下降無效",
        "effect": {
          "statImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
          "immuneIf": { "k": "zone", "type": "fairy" }
        },
        "encoded": true,
        "desc": "當領域為妖精領域時，所有的能力都不會降低。"
      },
      {
        "cell": 1012810040,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "moveId": 19680,
        "kind": "passive",
        "name": "妖精祈願：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19680,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19680,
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
        "cell": 1012810041,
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
        "cell": 1012810042,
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
        "cell": 1012810043,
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
        "cell": 1012810044,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 4,
        "z": -1,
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
        "cell": 1012810045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6003,
        "value": 3,
        "name": "極魔法閃耀：威力+3"
      },
      {
        "cell": 1012810046,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6003,
        "value": 3,
        "name": "極魔法閃耀：威力+3"
      },
      {
        "cell": 1012810047,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6003,
        "value": 3,
        "name": "極魔法閃耀：威力+3"
      },
      {
        "cell": 1012810048,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時賦予混亂２",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有３０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1012810049,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20,
        "name": "特攻+20"
      },
      {
        "cell": 1012810050,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手妨害狀態時拍組招式提升５",
        "effect": {
          "power": [{ "scope": "sync", "value": 0.5, "cond": "targetInterference" }]
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1012810051,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊妨害狀態對手時特防↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetInterference"
              },
              "do": [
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
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1012810052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 63500,
        "value": 25,
        "name": "和大家攜手挑戰世界之魔法閃耀：威力+25"
      },
      {
        "cell": 1012810053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 63500,
        "value": 25,
        "name": "和大家攜手挑戰世界之魔法閃耀：威力+25"
      },
      {
        "cell": 1800102774,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 4,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 63500,
        "value": 30,
        "name": "和大家攜手挑戰世界之魔法閃耀：威力+30"
      },
      {
        "cell": 1800102775,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 3,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 63500,
        "value": 30,
        "name": "和大家攜手挑戰世界之魔法閃耀：威力+30"
      },
      {
        "cell": 1800102776,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 63500,
        "value": 30,
        "name": "和大家攜手挑戰世界之魔法閃耀：威力+30"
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
      }
    ],
    "megaScale": {
      "atk": 100,
      "def": 100,
      "spa": 120,
      "spd": 120,
      "spe": 100
    },
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "「首次上場時計數加速２」（15010102）是超級沙奈朵才有的被動（MonsterVariation form 1，取代「首次上場時計數加速１」）：官方效果資料裡這類被動在上場時和型態變化時都會發動，每場一次，所以超級進化時拍組倒數再 −2。小青（2026週年慶）星晶形態的 15015501 是同一種寫法，影片確認過會發動。"
    ],
    "category": "pokefair"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
