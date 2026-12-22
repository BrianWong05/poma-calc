/* 小春＆密勒頓 — 來源：brybry 遊戲資料表（trainerId 10286000000，2026-12-13 取得，首次推出 2025-02-19）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10286000000",
    "releaseDate": "2025-02-19",
    "name": "小春＆密勒頓",
    "short": "小春",
    "mon": "密勒頓",
    "type": "electric",
    "weak": "fairy",
    "role": "strikeS",
    "rarity": 5,
    "category": "master",
    "exRole": "tech",
    "tags": [
      "電",
      "帕底亞",
      "主角",
      "烹飪",
      "知識豐富"
    ],
    "themeSkills": [
      {
        "tag": "電",
        "type": "electric",
        "atk": 30
      },
      {
        "tag": "帕底亞",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "烹飪",
        "atk": 9
      },
      {
        "tag": "知識豐富",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        110,
        187,
        259,
        545,
        605,
        665,
        845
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
        11,
        29,
        44,
        110,
        122,
        134,
        170
      ],
      "spa": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        13,
        33,
        51,
        128,
        144,
        160,
        208
      ],
      "spe": [
        16,
        62,
        104,
        280,
        316,
        352,
        460
      ]
    },
    "moves": [
      {
        "id": 879,
        "name": "閃電猛衝",
        "desc": "當效果絕佳時，威力會變成１．３倍。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 152,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "powerIf": [
          {
            "cond": "superEffective",
            "mult": 1.3,
            "label": "效果絕佳"
          }
        ],
        "notes": "「當效果絕佳時，威力會變成１．３倍」以 powerIf superEffective ×1.3 表示（倍數取自遊戲說明）。"
      },
      {
        "id": 604,
        "name": "電氣場地",
        "desc": "將場地變成電氣場地。",
        "group": "move",
        "type": "electric",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "electric",
            "ex": false
          }
        ]
      },
      {
        "id": 6105,
        "name": "Ｖ・閃電猛衝",
        "desc": "【開放條件】場地變成電氣場地時【封印條件】電氣場地被解除時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。當效果絕佳時，威力會變成１．３倍。即使對象為複數，招式的威力也不會降低。提高自己的下次拍組招式威力增強１０階段。",
        "group": "buddy",
        "type": "electric",
        "cat": "spec",
        "power": 350,
        "acc": 0,
        "gauge": 4,
        "uses": 1,
        "target": "oppAll",
        "alwaysCrit": true,
        "noSpread": true,
        "requires": {
          "k": "terrain",
          "type": "electric"
        },
        "requiresLabel": "場地要是電氣場地",
        "onHit": [
          {
            "op": "upNext",
            "who": "self",
            "cat": "sync",
            "n": 10
          }
        ],
        "powerIf": [
          {
            "cond": "superEffective",
            "mult": 1.3,
            "label": "效果絕佳"
          }
        ],
        "notes": "開放條件「場地變成電氣場地時」、封印條件「電氣場地被解除時」：引擎在使用當下檢查場地是否為電氣場地。「當效果絕佳時，威力會變成１．３倍」以 powerIf superEffective ×1.3 表示。"
      },
      {
        "id": 12860,
        "name": "出發尋寶！",
        "desc": "提高自己的特攻６階段。提高自己的擊中要害率３階段。當場地為電氣場地時，還會再提高自己的速度６階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 6,
            "if": {
              "k": "terrain",
              "type": "electric"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 111400,
      "name": "葡萄碩果芬芳的未來之閃電猛衝",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "electric",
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
        "id": 28012601,
        "name": "帕底亞的信念",
        "desc": "提高我方全體拍組的特殊招式威力２０％。減輕我方全體拍組受到特殊招式攻擊時的傷害２５％。當我方隊伍中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "帕底亞",
            "cat": "spec",
            "cap": 0.5
          }
        ],
        "notes": "我方受特殊招式攻擊時的減傷尚未模擬。"
      },
      {
        "id": 99021801,
        "name": "貪吃鬼引擎",
        "desc": "當場地為電氣場地時，特攻會變成１．３倍。首次上場時，會將場地變成電氣場地。場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "terrain",
                "type": "electric",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "terrain",
            "key": "electric",
            "sec": 50
          }
        ],
        "statMultiplier": {
          "stat": "spa",
          "cond": {
            "k": "terrain",
            "type": "electric"
          },
          "value": 1.3,
          "label": "電氣場地時特攻"
        },
        "notes": "PassiveSkillChild：23012003 電氣場地時特攻變成１．３倍（statMultiplier，和冠軍瑪俐「ＨＰ減少時特攻提升４」同樣乘在加總後的特攻上）、19028001 首次上場時變成電氣場地、19026605 電氣場地時間延長５（以 50 秒表示，階級 ５ × 10 秒）。"
      },
      {
        "id": 99021901,
        "name": "止不住的好奇心",
        "desc": "首次使出「電氣場地」時，會讓發動拍組招式所需的行動數減少３次。首次使出「電氣場地」時，會幫自己的同步招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 604,
            "firstMoveUse": true,
            "do": [
              {
                "op": "syncCd",
                "n": -3
              },
              {
                "op": "restoreUse",
                "moveId": 6105,
                "n": 1
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：15013903 首次使出電氣場地時計數加速３、13061901 首次使出電氣場地時同步招式次數回復１（同步招式＝Ｖ・閃電猛衝）。"
      },
      {
        "id": 13015902,
        "name": "寶可夢招式計量槽消耗量減少２",
        "desc": "使出寶可夢招式時，會減少使用２條招式計量槽。",
        "gaugeCostDown": 2
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1028600000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028600001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1028600002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028600003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1028600004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028600005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028600006,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "首次寶可夢變化招式次數為０時計數加速３",
        "kind": "passive",
        "effect": {
          "id": 15014203,
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 604,
              "do": [
                {
                  "op": "syncCd",
                  "n": -3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當寶可夢的變化招式的使用次數首次變成０時，會讓發動拍組招式所需的行動數減少３次。"
      },
      {
        "cell": 1028600007,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "電氣場地：使出招式後賦予特殊增強(１)Ｇ９",
        "kind": "passive",
        "moveId": 604,
        "effect": {
          "id": 17049809,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 604,
              "requireHit": true,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1028600008,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1028600009,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028600010,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028600011,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028600012,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "閃電猛衝：威力+2",
        "kind": "power",
        "moveId": 879,
        "value": 2
      },
      {
        "cell": 1028600013,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "閃電猛衝：威力+2",
        "kind": "power",
        "moveId": 879,
        "value": 2
      },
      {
        "cell": 1028600014,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "閃電猛衝：威力+2",
        "kind": "power",
        "moveId": 879,
        "value": 2
      },
      {
        "cell": 1028600015,
        "x": 2, "y": 3, "z": -5,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "電氣場地時妨害狀態無效",
        "kind": "passive",
        "effect": {
          "id": 17012001,
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": { "k": "terrain", "type": "electric" }
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，不會陷入畏縮、混亂或束縛狀態。"
      },
      {
        "cell": 1028600016,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1028600017,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "閃電猛衝：電氣場地時攻擊時賦予特殊增強(１)４",
        "kind": "passive",
        "moveId": 879,
        "effect": {
          "id": 17080304,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 879,
              "if": {
                "k": "terrain",
                "type": "electric"
              },
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當場地為電氣場地且使出招式攻擊成功時，有５０％的機率會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1028600018,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "閃電猛衝：攻擊時特防下降２階段９",
        "kind": "passive",
        "moveId": 879,
        "effect": {
          "id": 18118509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 879,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防２階段。"
      },
      {
        "cell": 1028600019,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028600020,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028600021,
        "x": -3, "y": -1, "z": 4,
        "energy": 5,
        "orbs": 60,
        "name": "速度下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ]
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1028600022,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028600023,
        "x": -2, "y": -2, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028600024,
        "x": -3, "y": -2, "z": 5,
        "energy": 3,
        "orbs": 36,
        "name": "閃電猛衝：威力+2",
        "kind": "power",
        "moveId": 879,
        "value": 2
      },
      {
        "cell": 1028600025,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "閃電猛衝：威力+2",
        "kind": "power",
        "moveId": 879,
        "value": 2
      },
      {
        "cell": 1028600026,
        "x": -2, "y": -3, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "閃電猛衝：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 879,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 879,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028600027,
        "x": -3, "y": -3, "z": 6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1028600028,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "閃電猛衝：依速度升幅威力提升",
        "kind": "passive",
        "moveId": 879,
        "effect": {
          "id": 13012301,
          "power": [
            {
              "scope": "move",
              "moveId": 879,
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，閃電猛衝威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1028600029,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後寶可夢變化招式次數回復１",
        "kind": "passive",
        "effect": {
          "id": 13061801,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 604,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的寶可夢的變化招式的使用次數回復１次。"
      },
      {
        "cell": 1028600030,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028600031,
        "x": 3, "y": -2, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "特攻下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1028600032,
        "x": 2, "y": -2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028600033,
        "x": 1, "y": -2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "Ｖ・閃電猛衝：威力+2",
        "kind": "power",
        "moveId": 6105,
        "value": 2
      },
      {
        "cell": 1028600034,
        "x": 3, "y": -3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "Ｖ・閃電猛衝：威力+2",
        "kind": "power",
        "moveId": 6105,
        "value": 2
      },
      {
        "cell": 1028600035,
        "x": 2, "y": -3, "z": 1,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "Ｖ・閃電猛衝：威力+2",
        "kind": "power",
        "moveId": 6105,
        "value": 2
      },
      {
        "cell": 1028600036,
        "x": 1, "y": -3, "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "電氣場地時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17042801,
          "notes": "電氣場地時寶可夢每次行動後回復自己的 HP：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1028600037,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "電氣場地時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13013703,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，會提高招式的威力。"
      },
      {
        "cell": 1028600038,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依特攻升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16014401,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16014401），特攻 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1028600039,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028600040,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1028600041,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028600042,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "Ｖ・閃電猛衝：威力+2",
        "kind": "power",
        "moveId": 6105,
        "value": 2
      },
      {
        "cell": 1028600043,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "Ｖ・閃電猛衝：威力+2",
        "kind": "power",
        "moveId": 6105,
        "value": 2
      },
      {
        "cell": 1028600044,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "出發尋寶！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12860,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12860,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12860,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028600045,
        "x": -1, "y": 3, "z": -2,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "電氣場地時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ],
          "notes": "電氣場地時計量槽累積 ×[1＋2×25%÷拍組數]。"
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1028600046,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式瞄準要害１",
        "kind": "passive",
        "effect": {
          "id": 18050901,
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
        "cell": 1028600047,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "電氣場地時拍組招式威力提升５",
        "kind": "passive",
        "effect": {
          "id": 16012305,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，會提高拍組招式的威力。"
      },
      {
        "cell": 1028600048,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "葡萄碩果芬芳的未來之閃電猛衝：威力+25",
        "kind": "power",
        "moveId": 111400,
        "value": 25
      },
      {
        "cell": 1028600049,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "葡萄碩果芬芳的未來之閃電猛衝：威力+25",
        "kind": "power",
        "moveId": 111400,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex17046901",
        "id": 17046901,
        "name": "首次拍組招式後下次傷害防禦",
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。",
        "notes": "首次使出拍組招式時讓自己變成下次傷害防禦狀態：只影響我方受傷，未模擬。專屬潛能餅乾（itemId 540000000103，PotentialLot 60119）。"
      },
      {
        "key": "ex13010405",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000538，PotentialLot 707004，三選一之一）。"
      },
      {
        "key": "ex13010603",
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000538，PotentialLot 707004，三選一之一）。"
      },
      {
        "key": "ex17047302",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000538，PotentialLot 707004，三選一之一）。"
      },
      {
        "key": "ex99048901",
        "id": 99048901,
        "name": "強子力量",
        "desc": "當場地為電氣場地時，會提高我方全體拍組的招式的威力。當場地為電氣場地且使出招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "cond": {
              "k": "terrain",
              "type": "electric"
            }
          }
        ],
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "terrain",
              "type": "electric"
            },
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：13018902 電氣場地時威力提升Ｇ２（我方全體招式 +20%，階級 2 × 10%）、17080309 電氣場地時攻擊時賦予特殊增強(１)９。塔專用潛能餅乾２（itemId 541000000017，PotentialLot 808017）。"
      }
    ],
    "notes": [
      "Trainer 表 role 1、PoMaTools exRole 3：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeS、exRole tech。這個版本的 Trainer 表沒有 EX 體系欄位，exRole 取自 PoMaTools。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，這組拍組在 ScoutPickup 裡只出現在 includePairTypes 只有 MasterFair 的搜尋（大師精選），所以歸類為大師；首次推出日期 2025-02-19 取自 PoMaTools 的 _startDate（UTC），與遊戲內 14:00 開放（UTC+8）相符。",
      "「帕底亞的信念」減輕我方全體受到特殊招式攻擊時的傷害（含帕底亞標籤加成）只影響我方受傷，未模擬。",
      "閃電猛衝、Ｖ・閃電猛衝「當效果絕佳時，威力會變成１．３倍」以招式的 powerIf（superEffective ×1.3）表示，倍數取自遊戲說明。",
      "Ｖ・閃電猛衝的開放條件／封印條件（電氣場地）用 requires 在使用當下檢查場地；「攻擊必定會命中，只要命中就必定擊中要害」以 acc 0、alwaysCrit 編碼。",
      "貪吃鬼引擎「當場地為電氣場地時，特攻會變成１．３倍」以 statMultiplier（條件：電氣場地）表示，乘在加總後的特攻上。電氣場地時間延長５依「階級 × 10 秒」以 50 秒表示。",
      "止不住的好奇心：首次使出電氣場地時計數加速３、同步招式次數回復１，用 afterMove＋moveId 604＋firstMoveUse 編碼；寶可夢招式計量槽消耗量減少２用 gaugeCostDown 編碼（只減攻擊招式，變化招式不減）。",
      "出發尋寶！的「當場地為電氣場地時，還會再提高自己的速度６階段」以 if 條件編碼（使用當下場地為電氣場地）。",
      "石盤「電氣場地時ＨＰ回復１」只影響我方，未模擬；「速度下降無效」「特攻下降無效」用 statImmune。",
      "石盤「電氣場地時威力提升３」「電氣場地時拍組招式威力提升５」遊戲資料沒有倍率數字，依「階級 × 10%」通用規則估算，詳見各格 notes；「閃電猛衝：依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%；「依特攻升幅拍組招式↑」依官方效果資料 16014401 逐階計算。",
      "石盤「招式後招式計量槽增加２」「招式後招式次數回復２」30％、「電氣場地時攻擊時賦予特殊增強(１)４」50％，依「有機率的追加效果」設定。",
      "石盤「電氣場地時攻擊時賦予特殊增強(１)４」「攻擊時特防下降２階段９」「閃電猛衝：招式後計量槽增加」掛在閃電猛衝上，依規則帶 moveId。",
      "專屬幸運技能：「首次拍組招式後下次傷害防禦」為小春專用潛能餅乾（itemId 540000000103）；「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾１（itemId 540000000538，三選一）；「強子力量」為塔專用潛能餅乾２（itemId 541000000017）。與 PoMaTools 的 luckCookies 一致。",
      "沒有極巨化、超級進化、太晶化或超覺醒資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
