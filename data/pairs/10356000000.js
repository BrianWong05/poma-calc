/* 丹瑜＆來悲粗茶 — 來源：brybry 2.75 遊戲資料表（trainerId 10356000000，初登場 v2.59.0） */
(function (root) {
  const PAIR = {
    "id": "10356000000",
    "releaseDate": "2025-07-29",
    "name": "丹瑜＆來悲粗茶",
    "short": "丹瑜",
    "mon": "來悲粗茶",
    "type": "grass",
    "weak": "fire",
    "role": "support",
    "rarity": 5,
    "exRole": "field",
    "tags": [
      "草",
      "帕底亞",
      "勁敵",
      "組隊對戰",
      "藍莓學園"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 60
      },
      {
        "tag": "帕底亞",
        "hp": 13
      },
      {
        "tag": "勁敵",
        "hp": 13
      },
      {
        "tag": "組隊對戰",
        "hp": 15
      },
      {
        "tag": "藍莓學園",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        95,
        164,
        230,
        494,
        550,
        606,
        774
      ],
      "atk": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "def": [
        22,
        62,
        101,
        244,
        276,
        308,
        404
      ],
      "spa": [
        21,
        57,
        90,
        222,
        250,
        278,
        362
      ],
      "spd": [
        20,
        60,
        99,
        242,
        274,
        306,
        402
      ],
      "spe": [
        15,
        55,
        91,
        234,
        266,
        298,
        394
      ]
    },
    "moves": [
      {
        "id": 310,
        "name": "驚嚇",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "ghost",
        "cat": "phys",
        "power": 12,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 580,
        "name": "青草場地",
        "desc": "將場地變成青草場地。",
        "group": "move",
        "type": "grass",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "grass",
            "ex": false
          }
        ]
      },
      {
        "id": 902,
        "name": "刷刷茶炮",
        "desc": "解除自己的冰凍狀態。有２０％的機率會讓對手陷入灼傷狀態。給予對手的傷害越多，自己的ＨＰ就回復得越多。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 94,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "thawsUser": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.2
          }
        ]
      },
      {
        "id": 13560,
        "name": "防守、防守！",
        "desc": "提高我方全體拍組的防禦和特防４階段。讓自己變成挺住狀態。",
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
      "id": 200501,
      "name": "不服輸地刷來刷去之太晶爆發",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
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
        "id": 99028901,
        "name": "爭強又好勝的姐姐",
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的攻擊和特攻１階段。使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "atk",
                "n": 1,
                "chance": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spa",
                "n": 1,
                "chance": 1
              },
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 11012209,
        "name": "命中時ＨＰ回復９",
        "desc": "使出招式攻擊命中時，會回復自己的ＨＰ。若使出有連續效果的招式，則在每次攻擊命中時，都會回復自己的ＨＰ。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "note",
                "text": "回復自己的 HP：沒有公布回復量，沒有加進 HP"
              }
            ]
          }
        ],
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。"
      },
      {
        "id": 99028801,
        "name": "北上風格的款待",
        "desc": "我方隊伍使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。我方隊伍使出拍組招式後，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSync",
            "if": {
              "k": "tera"
            },
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 20
              },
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
        ]
      }
    ],
    "saPassive": {
      "id": 32020501,
      "name": "夯到不行的潮女的美貌",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。首次使出拍組招式時，會讓我方場地變成帕底亞鬥陣（防禦）。首次使出招式攻擊成功時，會讓我方場地變成帕底亞鬥陣（防禦）。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            },
            {
              "op": "circle",
              "key": "paldea_def",
              "name": "帕底亞鬥陣（防禦）",
              "cat": "def",
              "tag": "帕底亞"
            }
          ]
        },
        {
          "on": "afterAttackHit",
          "first": true,
          "do": [
            {
              "op": "circle",
              "key": "paldea_def",
              "name": "帕底亞鬥陣（防禦）",
              "cat": "def",
              "tag": "帕底亞"
            }
          ]
        }
      ]
    },
    "grid": [
      {
        "cell": 1035600000,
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
        "cell": 1035600001,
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
        "cell": 1035600002,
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
        "cell": 1035600003,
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
        "cell": 1035600004,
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
        "cell": 1035600005,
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
        "cell": 1035600006,
        "energy": 9,
        "orbs": 108,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "青草場地時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1035600007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "隊伍使出拍組招式後ＨＰ回復Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "teamSync",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 10
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "我方隊伍使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的１０％。"
      },
      {
        "cell": 1035600008,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "我方引發青草場地時賦予物理／特殊增強(１)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "teamSetTerrain",
              "if": {
                "k": "setField",
                "key": "grass"
              },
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
          ]
        },
        "encoded": true,
        "desc": "當我方使場地變成青草場地時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1035600009,
        "energy": 9,
        "orbs": 108,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "青草場地時妨害狀態無效",
        "effect": {
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": { "k": "terrain", "type": "grass" }
        },
        "encoded": true,
        "desc": "當場地為青草場地時，不會陷入畏縮、混亂或束縛狀態。"
      },
      {
        "cell": 1035600010,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "攻擊灼傷中的對手時防禦特防↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "burn"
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
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的防禦和特防１階段。"
      },
      {
        "cell": 1035600011,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "隊伍使出拍組招式後賦予物理／特殊增強(１)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "teamSync",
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
          ]
        },
        "encoded": true,
        "desc": "我方隊伍使出拍組招式後，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1035600012,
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
        "cell": 1035600013,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1035600014,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1035600015,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": 1,
        "z": -4,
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
        "cell": 1035600016,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 310,
        "value": 4,
        "name": "驚嚇：威力+4"
      },
      {
        "cell": 1035600017,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "moveId": 310,
        "kind": "passive",
        "name": "驚嚇：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 310,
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
        "cell": 1035600018,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 310,
        "value": 4,
        "name": "驚嚇：威力+4"
      },
      {
        "cell": 1035600019,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 580,
        "kind": "passive",
        "name": "青草場地：招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 580,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 580,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1035600020,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 310,
        "kind": "passive",
        "name": "驚嚇：妨害機率提升１",
        "effect": {
          "moveId": 310,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "依官方效果資料 22010201，成功率變成 2 倍。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1035600021,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1035600022,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後寶可夢變化招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 580,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這組有使用次數限制的寶可夢變化招式只有青草場地（580）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的寶可夢的變化招式的使用次數回復１次。"
      },
      {
        "cell": 1035600023,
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
        "cell": 1035600024,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1035600025,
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
        "cell": 1035600026,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 902,
        "value": 3,
        "name": "刷刷茶炮：威力+3"
      },
      {
        "cell": 1035600027,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "moveId": 902,
        "kind": "passive",
        "name": "刷刷茶炮：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 902,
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
        "cell": 1035600028,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 902,
        "value": 3,
        "name": "刷刷茶炮：威力+3"
      },
      {
        "cell": 1035600029,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "moveId": 902,
        "kind": "passive",
        "name": "刷刷茶炮：異常機率提升４",
        "effect": {
          "statusChanceMultiplier": 5,
          "statusFamily": "abnormal",
          "notes": "異常機率提升４：依官方效果資料 22010104，成功率變成 5 倍（刷刷茶炮的灼傷 20% 變 100%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1035600030,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "僅限一次再次挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "除了特定情況之外，首次以挺住的效果使ＨＰ剩下１時，會讓自己再次變成挺住狀態。"
      },
      {
        "cell": 1035600031,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手灼傷時威力↑Ｇ２",
        "effect": {
          "power": [{ "scope": "move", "value": 0.2, "cond": { "k": "targetStatusKind", "kind": "burn" }, "who": "allies" }]
        },
        "encoded": true,
        "desc": "當攻擊對象陷入灼傷狀態時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1035600032,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1035600033,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1035600034,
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
        "cell": 1035600035,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "特防下降無效",
        "effect": {
          "statImmune": [
            "spd"
          ]
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1035600036,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4042,
        "value": 2,
        "name": "太晶爆發・翠玉：威力+2"
      },
      {
        "cell": 1035600037,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4042,
        "value": 2,
        "name": "太晶爆發・翠玉：威力+2"
      },
      {
        "cell": 1035600038,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4042,
        "value": 2,
        "name": "太晶爆發・翠玉：威力+2"
      },
      {
        "cell": 1035600039,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 4042,
        "kind": "passive",
        "name": "太晶爆發・翠玉：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4042,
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
        "cell": 1035600040,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "青草場地時使出招式時ＨＰ回復Ｇ９",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當場地為青草場地且使出招式時，會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1035600041,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "青草場地時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1035600042,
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
        "cell": 1035600043,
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
        "cell": 1035600044,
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
        "cell": 1035600045,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1035600046,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 310,
        "value": 4,
        "name": "驚嚇：威力+4"
      },
      {
        "cell": 1035600047,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 902,
        "value": 3,
        "name": "刷刷茶炮：威力+3"
      },
      {
        "cell": 1035600048,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "moveId": 13560,
        "kind": "passive",
        "name": "防守、防守！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13560,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13560,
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
        "cell": 1035600049,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 902,
        "value": 10,
        "name": "刷刷茶炮：命中率+10"
      },
      {
        "cell": 1035600050,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "寶可夢出招後要害率↑Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1035600051,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "moveId": 13560,
        "kind": "passive",
        "name": "防守、防守！：首次訓練家招式後計數加速１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
              "moveId": 13560,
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
        "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1035600052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200501,
        "value": 25,
        "name": "不服輸地刷來刷去之太晶爆發：威力+25"
      },
      {
        "cell": 1035600053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200501,
        "value": 25,
        "name": "不服輸地刷來刷去之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 17083801,
        "name": "寶可夢首次使出變化招式時下次傷害防禦",
        "desc": "在寶可夢首次使出變化招式時，會讓自己變成下次傷害防禦狀態。",
        "notCounted": "下次傷害防禦狀態：不計算我方受到的傷害。",
        "key": "arcLucky17083801"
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
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "被動「北上風格的款待」是太晶形態才有的被動；首次上場就太晶化，所以一直有效。"
    ],
    "category": "pokefair",
    "teraMove": {
      "id": 4042,
      "name": "太晶爆發・翠玉",
      "desc": "除了特定情況之外，只要攻擊命中就必定會擊中要害。首次使出此招式攻擊成功時，會將場地變成青草場地。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。",
      "group": "move",
      "type": "grass",
      "cat": "spec",
      "power": 400,
      "acc": 100,
      "gauge": 0,
      "uses": 1,
      "target": "opp1",
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "alwaysCrit": true,
      "onUse": [
        {
          "op": "upNext",
          "n": 2,
          "cat": "phys",
          "who": "allies"
        },
        {
          "op": "upNext",
          "n": 2,
          "cat": "spec",
          "who": "allies"
        }
      ],
      "onFirstHit": [
        {
          "op": "terrain",
          "type": "grass",
          "ex": false
        }
      ]
    }
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
