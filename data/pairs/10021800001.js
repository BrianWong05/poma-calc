/* 青綠（關都）＆噴火龍 — 來源：brybry 2.75 遊戲資料表（trainerId 10021800001，初登場 v2.44.0） */
(function (root) {
  const PAIR = {
    "id": "10021800001",
    "releaseDate": "2024-05-01",
    "name": "青綠（關都）＆噴火龍",
    "short": "青綠（關都）",
    "mon": "噴火龍",
    "type": "fire",
    "weak": "water",
    "role": "field",
    "rarity": 5,
    "exRole": "strikeS",
    "tags": [
      "火",
      "關都",
      "勁敵",
      "真新鎮",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "關都",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "真新鎮",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "鬥志昂揚",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        99,
        177,
        252,
        549,
        613,
        677,
        869
      ],
      "atk": [
        20,
        66,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        13,
        36,
        57,
        134,
        150,
        166,
        214
      ],
      "spa": [
        20,
        66,
        108,
        284,
        320,
        356,
        464
      ],
      "spd": [
        13,
        36,
        57,
        134,
        150,
        166,
        214
      ],
      "spe": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ]
    },
    "moves": [
      {
        "id": 257,
        "name": "熱風",
        "desc": "有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 109,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 394,
        "name": "閃焰衝鋒",
        "desc": "解除自己的冰凍狀態。給予對手傷害後自己也會受到１／４的傷害。有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 123,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "thawsUser": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 6060,
        "name": "新爆炸烈焰",
        "desc": "【開放條件】天氣變成日照強烈的狀態時【封印條件】日照強烈被解除時降低對手的防禦和特防１階段。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "fire",
        "cat": "spec",
        "power": 180,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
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
        ],
        "requires": "sunny",
        "requiresLabel": "天氣變成日照強烈的狀態時"
      },
      {
        "id": 10215,
        "name": "你是騙不了我的！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。提高我方的攻擊４階段。讓我方變成下次效果絕佳威力提升狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "seNext",
            "who": "allyTarget"
          }
        ]
      }
    ],
    "sync": {
      "id": 107500,
      "name": "點燃勁敵意識之火之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fire",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7022,
      "name": "極巨火爆",
      "desc": "會將天氣變成日照強烈的狀態。",
      "group": "max",
      "type": "fire",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "weather",
          "key": "sunny",
          "ex": false
        }
      ]
    },
    "otherMax": [
      {
        "id": 7021,
        "name": "極巨火爆",
        "desc": "會將天氣變成日照強烈的狀態。",
        "group": "max",
        "type": "fire",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 99014201,
        "name": "關都冒險的收穫",
        "desc": "招式必定會命中。除了特定情況之外，只要寶可夢招式、拍組招式或拍組極巨化招式的攻擊命中就必定會擊中要害。",
        "sureHit": true,
        "alwaysCritScope": "all"
      },
      {
        "id": 18114704,
        "name": "上場時特攻速度提升４",
        "desc": "上場時，會提高自己的特攻和速度４階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 4,
                "chance": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spe",
                "n": 4,
                "chance": 1
              }
            ]
          }
        ]
      },
      {
        "id": 13070101,
        "name": "反衝傷害無效９",
        "desc": "當使出的招式有反衝效果時，不會受到反衝對自己所造成的傷害。",
        "notCounted": "不會受到反衝傷害：不計算反衝傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1002180100,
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
        "cell": 1002180101,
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
        "cell": 1002180102,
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
        "cell": 1002180103,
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
        "cell": 1002180104,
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
        "cell": 1002180105,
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
        "cell": 1002180106,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1002180107,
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
        "cell": 1002180108,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 394,
        "value": 3,
        "name": "閃焰衝鋒：威力+3"
      },
      {
        "cell": 1002180109,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 394,
        "value": 3,
        "name": "閃焰衝鋒：威力+3"
      },
      {
        "cell": 1002180110,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "moveId": 394,
        "kind": "passive",
        "name": "閃焰衝鋒：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 394,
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
        "cell": 1002180111,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時攻擊提升４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會提高自己的攻擊１階段。"
      },
      {
        "cell": 1002180112,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 394,
        "value": 3,
        "name": "閃焰衝鋒：威力+3"
      },
      {
        "cell": 1002180113,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後賦予物理／特殊增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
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
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1002180114,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組極巨化招式效果絕佳時威力提升３",
        "effect": {
          "power": [{ "scope": "max", "value": 0.3, "cond": "superEffective" }]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組極巨化招式的威力。"
      },
      {
        "cell": 1002180115,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002180116,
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
        "cell": 1002180117,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1002180118,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 257,
        "value": 3,
        "name": "熱風：威力+3"
      },
      {
        "cell": 1002180119,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 257,
        "value": 3,
        "name": "熱風：威力+3"
      },
      {
        "cell": 1002180120,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "moveId": 257,
        "kind": "passive",
        "name": "熱風：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 257,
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
        "cell": 1002180121,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 257,
        "value": 3,
        "name": "熱風：威力+3"
      },
      {
        "cell": 1002180122,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時特攻提升４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會提高自己的特攻１階段。"
      },
      {
        "cell": 1002180123,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1002180124,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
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
        "cell": 1002180125,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "晴天時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高招式的威力。"
      },
      {
        "cell": 1002180126,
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
        "cell": 1002180127,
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
        "cell": 1002180128,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1002180129,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6060,
        "value": 3,
        "name": "新爆炸烈焰：威力+3"
      },
      {
        "cell": 1002180130,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6060,
        "value": 3,
        "name": "新爆炸烈焰：威力+3"
      },
      {
        "cell": 1002180131,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6060,
        "value": 3,
        "name": "新爆炸烈焰：威力+3"
      },
      {
        "cell": 1002180132,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "moveId": 6060,
        "kind": "passive",
        "name": "新爆炸烈焰：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6060,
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
        "cell": 1002180133,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "晴天時妨害狀態無效",
        "effect": {
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": "sunny"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1002180134,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6060,
        "value": 3,
        "name": "新爆炸烈焰：威力+3"
      },
      {
        "cell": 1002180135,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組極巨化招式後賦予特殊增強(１)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterMax",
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
        "desc": "使出拍組極巨化招式後，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1002180136,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時特防下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1002180137,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1002180138,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1002180139,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 257,
        "value": 3,
        "name": "熱風：威力+3"
      },
      {
        "cell": 1002180140,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 394,
        "value": 3,
        "name": "閃焰衝鋒：威力+3"
      },
      {
        "cell": 1002180141,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 10215,
        "kind": "passive",
        "name": "你是騙不了我的！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10215,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10215,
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
        "cell": 1002180142,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "晴天時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002180143,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "晴天時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1002180144,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "晴天時拍組招式威力提升５",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高拍組招式的威力。"
      },
      {
        "cell": 1002180145,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組極巨化招式後計數加速２",
        "effect": {
          "triggers": [
            {
              "on": "afterMax",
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
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1002180146,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 107500,
        "value": 25,
        "name": "點燃勁敵意識之火之光線：威力+25"
      },
      {
        "cell": 1002180147,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 107500,
        "value": 25,
        "name": "點燃勁敵意識之火之光線：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。",
        "key": "arcLucky12012502"
      },
      {
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。",
        "key": "arcLucky16030702"
      },
      {
        "id": 17087103,
        "name": "拍組極巨化招式後物理／特殊增強３",
        "desc": "使出拍組極巨化招式後，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterMax",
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
        ],
        "key": "arcLucky17087103"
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
