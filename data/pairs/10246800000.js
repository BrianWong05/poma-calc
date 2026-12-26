/* 彼特（競技服）＆烈焰馬（伽勒爾的樣子） — 來源：brybry 2.75 遊戲資料表（trainerId 10246800000，初登場 v2.66.0） */
(function (root) {
  const PAIR = {
    "id": "10246800000",
    "releaseDate": "2026-03-16",
    "name": "彼特（競技服）＆烈焰馬（伽勒爾的樣子）",
    "short": "彼特（競技服）",
    "mon": "烈焰馬（伽勒爾的樣子）",
    "type": "fairy",
    "weak": "steel",
    "role": "support",
    "rarity": 5,
    "exRole": "sprint",
    "tags": [
      "妖精",
      "伽勒爾",
      "勁敵",
      "伽勒爾的冒險",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "妖精",
        "hp": 60
      },
      {
        "tag": "伽勒爾",
        "hp": 13
      },
      {
        "tag": "勁敵",
        "hp": 13
      },
      {
        "tag": "伽勒爾的冒險",
        "hp": 15
      },
      {
        "tag": "鬥志昂揚",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        98,
        179,
        257,
        565,
        629,
        693,
        885
      ],
      "atk": [
        12,
        29,
        44,
        110,
        122,
        134,
        170
      ],
      "def": [
        14,
        54,
        93,
        236,
        268,
        300,
        396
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
        15,
        55,
        94,
        248,
        280,
        312,
        408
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
        "id": 605,
        "name": "魔法閃耀",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 50,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 19001,
        "name": "迷你傷藥Ｇ",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          }
        ]
      },
      {
        "id": 6182,
        "name": "桃源之冥想",
        "desc": "【開放條件】自己沒有陷入危機時【封印條件】自己陷入危機時首次使出此招式時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的攻擊、防禦、特攻和特防２階段。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "psychic",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 3,
        "target": "allyAll",
        "requires": { "k": "not", "of": "pinch" },
        "requiresLabel": "自己沒有陷入危機時",
        "onUse": [
          {
            "op": "zone",
            "type": "fairy",
            "ex": false,
            "if": {
              "k": "cast",
              "moveId": 6182,
              "max": 0
            }
          },
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 1
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 1
          }
        ],
        "notes": "開放和封印條件以 requires 表示：使出的當下檢查自己的 HP。"
      },
      {
        "id": 12465,
        "name": "見識至高無上的粉紅吧",
        "desc": "將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）讓我方全體拍組變成挺住狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "field",
        "onUse": [
          {
            "op": "zone",
            "type": "fairy",
            "ex": false
          }
        ],
        "notes": "挺住尚未模擬。"
      }
    ],
    "sync": {
      "id": 125500,
      "name": "繼承粉紅意志之妖精光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fairy",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7038,
      "name": "極巨妖精",
      "desc": "將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）",
      "group": "max",
      "type": "fairy",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "zone",
          "type": "fairy",
          "ex": false
        }
      ]
    },
    "otherMax": [
      {
        "id": 7039,
        "name": "極巨防壁",
        "desc": "讓我方變成下次傷害防禦狀態。",
        "group": "max",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "ally1",
        "notes": "「讓我方變成下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
      }
    ],
    "passives": [
      {
        "id": 29030801,
        "name": "伽勒爾的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有伽勒爾標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "galarRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "伽勒爾",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ],
        "notes": "多隊模式的說明與道館無關。"
      },
      {
        "id": 99039601,
        "name": "我就給點面子吧",
        "desc": "我方陷入危機時，會減少自己的「迷你傷藥Ｇ」的使用次數１次並回復我方全體拍組的ＨＰ，約為最大ＨＰ的４０％。（即使有多項條件同時達成，此效果僅會發揮１次。）",
        "triggers": [
          {
            "on": "teamPinch",
            "do": [
              {
                "op": "spendUse",
                "moveId": 19001,
                "effects": [
                  {
                    "op": "healMaxHp",
                    "who": "allies",
                    "percent": 40
                  }
                ]
              }
            ]
          }
        ],
        "notes": "「迷你傷藥Ｇ」還有使用次數時才發動，並扣掉 1 次。一次輸入好幾組的 HP 時，同時陷入危機只發動一次。"
      },
      {
        "id": 17015101,
        "name": "妖精領域時異常狀態妨害無效Ｇ",
        "desc": "當領域為妖精領域時，我方全體拍組不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。",
        "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"],
        "immuneIf": { "k": "zone", "type": "fairy" }
      },
      {
        "id": 18116209,
        "name": "攻擊時攻擊特攻下降９",
        "desc": "使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "atk",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32022101,
      "name": "既率真又彆扭的人",
      "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。當領域為妖精領域時，會提高我方全體拍組的招式的威力。當領域為妖精領域時，我方全體拍組所有的能力都不會降低。",
      "teamStatImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
      "immuneIf": { "k": "zone", "type": "fairy" },
      "triggers": [
        {
          "on": "afterTrainer",
          "firstForTrigger": true,
          "do": [
            {
              "op": "syncCd",
              "n": -1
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
            "k": "zone",
            "type": "fairy"
          }
        }
      ]
    },
    "grid": [
      {
        "cell": 1024680000,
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
        "cell": 1024680001,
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
        "cell": 1024680002,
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
        "cell": 1024680003,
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
        "cell": 1024680004,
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
        "cell": 1024680005,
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
        "cell": 1024680006,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "妖精領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為妖精領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1024680007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "寶可夢使出變化招式時賦予物理／特殊增強(１)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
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
        "desc": "在寶可夢使出變化招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1024680008,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次迷你傷藥Ｇ次數為０時招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 19001,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19001,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當「迷你傷藥Ｇ」的使用次數首次變成０時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024680009,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "妖精領域時攻擊招式↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為妖精領域時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1024680010,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "僅限一次再次挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "除了特定情況之外，首次以挺住的效果使ＨＰ剩下１時，會讓自己再次變成挺住狀態。"
      },
      {
        "cell": 1024680011,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "拍組／拍組極巨化招式後賦予物理／特殊增強(１)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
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
            },
            {
              "on": "afterMax",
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
        "desc": "使出拍組招式或拍組極巨化招式後，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1024680012,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1024680013,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1024680014,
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
        "cell": 1024680015,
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
        "cell": 1024680016,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 605,
        "value": 3,
        "name": "魔法閃耀：威力+3"
      },
      {
        "cell": 1024680017,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 605,
        "value": 3,
        "name": "魔法閃耀：威力+3"
      },
      {
        "cell": 1024680018,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 605,
        "value": 3,
        "name": "魔法閃耀：威力+3"
      },
      {
        "cell": 1024680019,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": 3,
        "z": -5,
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
        "cell": 1024680020,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組極巨化招式後ＨＰ回復４",
        "effect": {
          "triggers": [
            {
              "on": "afterMax",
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
        "desc": "使出拍組極巨化招式後，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1024680021,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1024680022,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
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
        "cell": 1024680023,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1024680024,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 0,
        "z": 3,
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
        "cell": 1024680025,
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
        "cell": 1024680026,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1024680027,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "moveId": 6182,
        "kind": "passive",
        "name": "桃源之冥想：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6182,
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
        "cell": 1024680028,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1024680029,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10,
        "name": "防禦+10"
      },
      {
        "cell": 1024680030,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時防禦特防下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "desc": "使出招式攻擊成功時，會降低對手的防禦和特防１階段。"
      },
      {
        "cell": 1024680031,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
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
        "cell": 1024680032,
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
        "cell": 1024680033,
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
        "cell": 1024680034,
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
        "cell": 1024680035,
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
        "cell": 1024680036,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 605,
        "value": 3,
        "name": "魔法閃耀：威力+3"
      },
      {
        "cell": 1024680037,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "moveId": 19001,
        "kind": "passive",
        "name": "迷你傷藥Ｇ：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19001,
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
        "cell": 1024680038,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 605,
        "value": 3,
        "name": "魔法閃耀：威力+3"
      },
      {
        "cell": 1024680039,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": -5,
        "z": 3,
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
        "cell": 1024680040,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "moveId": 12465,
        "kind": "passive",
        "name": "見識至高無上的粉紅吧：招式後下次不消耗計量槽Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12465,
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
        "desc": "招式成功時，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1024680041,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 7038,
        "value": 100,
        "name": "極巨妖精：威力+100"
      },
      {
        "cell": 1024680042,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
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
        "cell": 1024680043,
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
        "cell": 1024680044,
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
        "cell": 1024680045,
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
        "cell": 1024680046,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1024680047,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "moveId": 605,
        "kind": "passive",
        "name": "魔法閃耀：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 605,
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
        "cell": 1024680048,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "moveId": 605,
        "kind": "passive",
        "name": "魔法閃耀：招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 605,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024680049,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "moveId": 12465,
        "kind": "passive",
        "name": "見識至高無上的粉紅吧：招式後附帶回復Ｇ",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1024680050,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後變成妖精領域",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "fairy",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）"
      },
      {
        "cell": 1024680051,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時防禦特防↑Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 2,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高我方全體拍組的防禦和特防２階段。"
      },
      {
        "cell": 1024680052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125500,
        "value": 25,
        "name": "繼承粉紅意志之妖精光線：威力+25"
      },
      {
        "cell": 1024680053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125500,
        "value": 25,
        "name": "繼承粉紅意志之妖精光線：威力+25"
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
        "id": 99043901,
        "name": "彼特不屈的才能",
        "desc": "自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）對手的攻擊不會擊中要害。首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
        "key": "arcLucky99043901",
        "power": [
          {
            "scope": "move",
            "perSyncBuff": 0.1,
            "cap": 0.5
          }
        ],
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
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
      "道館模擬使用預設招式時間。",
      "極巨防壁尚未模擬。"
    ],
    "category": "pokefairEx"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
