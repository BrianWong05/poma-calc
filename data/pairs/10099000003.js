/* 阿馴＆烈焰猴 — 來源：brybry 2.75 遊戲資料表（trainerId 10099000003，初登場 v2.60.0） */
(function (root) {
  const PAIR = {
    "id": "10099000003",
    "releaseDate": "2025-09-01",
    "name": "阿馴＆烈焰猴",
    "short": "阿馴",
    "mon": "烈焰猴",
    "type": "fighting",
    "weak": "water",
    "role": "field",
    "rarity": 5,
    "exRole": "sprint",
    "tags": [
      "格鬥",
      "神奧",
      "勁敵",
      "圍巾",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "格鬥",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "神奧",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "圍巾",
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
        101,
        179,
        254,
        551,
        615,
        679,
        871
      ],
      "atk": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spa": [
        6,
        43,
        79,
        222,
        250,
        278,
        362
      ],
      "spd": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        12,
        55,
        94,
        259,
        295,
        331,
        439
      ]
    },
    "moves": [
      {
        "id": 370,
        "name": "近身戰",
        "desc": "降低自己的防禦和特防１階段。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 124,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1,
            "chance": 1
          }
        ]
      },
      {
        "id": 19570,
        "name": "拳頭祈願",
        "desc": "將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）",
        "group": "move",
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
            "type": "fighting",
            "ex": false
          }
        ]
      },
      {
        "id": 6151,
        "name": "火焰纏繞之碎岩",
        "desc": "【開放條件】領域變成拳頭領域時【封印條件】拳頭領域被解除時攻擊必定會命中。降低對手的防禦４階段。首次使出此招式攻擊成功時，會降低對手的格鬥屬性抵抗１階段。",
        "group": "buddy",
        "type": "fighting",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -4,
            "chance": 1
          }
        ],
        "requires": {
          "k": "zone",
          "type": "fighting"
        },
        "requiresLabel": "領域變成拳頭領域時",
        "onFirstHit": [
          {
            "op": "rebuff",
            "who": "hitTargets",
            "type": "fighting",
            "n": -1
          }
        ]
      },
      {
        "id": 10997,
        "name": "我相信這傢伙！",
        "desc": "提高我方的攻擊４階段。提高我方的擊中要害率３階段。讓我方變成下次效果絕佳威力提升狀態。",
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
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "seNext",
            "who": "allyTarget"
          }
        ]
      }
    ],
    "sync": {
      "id": 122200,
      "name": "才沒有極限之格鬥衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fighting",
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
        "id": 99033301,
        "name": "哪裡還有時間慢慢數啊！",
        "desc": "當使出「拳頭祈願」時，會讓發動拍組招式所需的行動數減少１次。當使出「拳頭祈願」時，會提高自己的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 19570,
            "do": [
              {
                "op": "syncCd",
                "n": -1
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
      },
      {
        "id": 99033401,
        "name": "莽撞又衝動",
        "desc": "提高自己的「近身戰」的威力。所有的能力都不會降低。使出「近身戰」成功時，會降低對手的攻擊和特攻１階段。",
        "power": [
          {
            "scope": "move",
            "moveId": 370,
            "value": 0.5
          }
        ],
        "statImmune": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva",
          "crit"
        ],
        "triggers": [
          {
            "on": "afterAttackHit",
            "moveId": 370,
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
        ],
        "notes": "PassiveSkillChild：13084105 近身戰威力↑５（遊戲資料沒有倍率數字，依通用規則 等級 × 10% = +50%）、18020901 全種類下降無效（包含近身戰造成的自身防禦和特防下降）、18123701 近身戰後攻擊特攻↓１（近身戰攻擊成功時降低被打中的對手攻擊和特攻１階段）。"
      },
      {
        "id": 17087509,
        "name": "拳頭領域時攻擊時下次不消耗計量槽９",
        "desc": "當領域為拳頭領域且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "zone",
              "type": "fighting"
            },
            "do": [
              {
                "op": "freeNext",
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
        "cell": 1009900300,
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
        "cell": 1009900301,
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
        "cell": 1009900302,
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
        "cell": 1009900303,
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
        "cell": 1009900304,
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
        "cell": 1009900305,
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
        "cell": 1009900306,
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
        "cell": 1009900307,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "passive",
        "name": "灼傷無效",
        "effect": {
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1009900308,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 370,
        "value": 3,
        "name": "近身戰：威力+3"
      },
      {
        "cell": 1009900309,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 370,
        "value": 3,
        "name": "近身戰：威力+3"
      },
      {
        "cell": 1009900310,
        "energy": 9,
        "orbs": 108,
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
        "cell": 1009900311,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1009900312,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 370,
        "value": 3,
        "name": "近身戰：威力+3"
      },
      {
        "cell": 1009900313,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "atk",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1009900314,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "moveId": 370,
        "kind": "passive",
        "name": "近身戰：攻擊時賦予拍組招式增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 370,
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
        "desc": "使出招式攻擊成功時，會提高自己的下次拍組招式威力增強１階段。"
      },
      {
        "cell": 1009900315,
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
        "cell": 1009900316,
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
        "cell": 1009900317,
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
        "cell": 1009900318,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1009900319,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6151,
        "value": 2,
        "name": "火焰纏繞之碎岩：威力+2"
      },
      {
        "cell": 1009900320,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6151,
        "value": 2,
        "name": "火焰纏繞之碎岩：威力+2"
      },
      {
        "cell": 1009900321,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6151,
        "value": 2,
        "name": "火焰纏繞之碎岩：威力+2"
      },
      {
        "cell": 1009900322,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "拳頭領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為拳頭領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1009900323,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "拳頭領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "fighting"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為拳頭領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1009900324,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時攻擊提升２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1009900325,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拳頭領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "fighting",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成拳頭領域的瞬間在場上時，會延長拳頭領域的持續時間。"
      },
      {
        "cell": 1009900326,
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
        "cell": 1009900327,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1009900328,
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
        "cell": 1009900329,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1009900330,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6151,
        "value": 2,
        "name": "火焰纏繞之碎岩：威力+2"
      },
      {
        "cell": 1009900331,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6151,
        "value": 2,
        "name": "火焰纏繞之碎岩：威力+2"
      },
      {
        "cell": 1009900332,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "moveId": 6151,
        "kind": "passive",
        "name": "火焰纏繞之碎岩：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6151,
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
        "cell": 1009900333,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 10997,
        "kind": "passive",
        "name": "我相信這傢伙！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 10997,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10997,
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
        "cell": 1009900334,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -5,
        "z": 4,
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
        "cell": 1009900335,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "moveId": 10997,
        "kind": "passive",
        "name": "我相信這傢伙！：招式後賦予物理增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 10997,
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
        "cell": 1009900336,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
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
        "cell": 1009900337,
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
        "cell": 1009900338,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1009900339,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "moveId": 370,
        "kind": "passive",
        "name": "近身戰：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 370,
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
        "cell": 1009900340,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 370,
        "value": 3,
        "name": "近身戰：威力+3"
      },
      {
        "cell": 1009900341,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 370,
        "value": 3,
        "name": "近身戰：威力+3"
      },
      {
        "cell": 1009900342,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時速度下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1009900343,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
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
        "cell": 1009900344,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拳頭領域時拍組招式↑９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "zone",
                "type": "fighting"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為拳頭領域時，會提高拍組招式的威力。"
      },
      {
        "cell": 1009900345,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式瞄準要害１",
        "effect": {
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
        "cell": 1009900346,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 122200,
        "value": 25,
        "name": "才沒有極限之格鬥衝擊：威力+25"
      },
      {
        "cell": 1009900347,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 122200,
        "value": 25,
        "name": "才沒有極限之格鬥衝擊：威力+25"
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
