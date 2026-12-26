/* 火夏（２０２６夏季）＆幽尾玄魚 — 來源：brybry 2.75 遊戲資料表（trainerId 10312400000，初登場 v2.70.0） */
(function (root) {
  const PAIR = {
    "id": "10312400000",
    "releaseDate": "2026-07-02",
    "name": "火夏（２０２６夏季）＆幽尾玄魚",
    "short": "火夏",
    "mon": "幽尾玄魚",
    "type": "ghost",
    "weak": "dark",
    "role": "tech",
    "rarity": 5,
    "exRole": "strikeP",
    "tags": [
      "幽靈",
      "神奧",
      "季節服裝",
      "愛好自然之人",
      "表演家"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "hp": 24,
        "atk": 24,
        "type": "ghost"
      },
      {
        "tag": "神奧",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "愛好自然之人",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "表演家",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        98,
        174,
        246,
        532,
        592,
        652,
        832
      ],
      "atk": [
        21,
        76,
        127,
        336,
        380,
        424,
        556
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
        17,
        73,
        127,
        336,
        380,
        424,
        556
      ],
      "spd": [
        13,
        38,
        62,
        150,
        170,
        190,
        250
      ],
      "spe": [
        14,
        54,
        93,
        247,
        279,
        311,
        407
      ]
    },
    "moves": [
      {
        "id": 247,
        "name": "暗影球",
        "desc": "有２０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.2
          }
        ]
      },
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
        "id": 6210,
        "name": "鎮魂之掃墓",
        "desc": "【開放條件】自己使出１次訓練家招式時【封印條件】無攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。我方隊伍中陷入瀕死狀態的寶可夢越多，威力就越大。降低對手的防禦２階段。即使對象為複數，招式的威力也不會降低。我方隊伍中的寶可夢有２隻以上時，會幫此招式的使用次數回復１次。",
        "group": "buddy",
        "type": "ghost",
        "cat": "phys",
        "power": 150,
        "acc": 0,
        "gauge": 3,
        "uses": 3,
        "target": "oppAll",
        "alwaysCrit": true,
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2,
            "chance": 1
          }
        ],
        "requires": {
          "k": "cast",
          "moveId": 13124,
          "min": 1
        },
        "requiresLabel": "須先使出超強！爆強！",
        "restoreUseIf": "multipleAllies",
        "powerIf": [
          {
            "cond": {
              "k": "faintedAllies",
              "n": 1
            },
            "mult": 1.5,
            "label": "我方1隻瀕死"
          },
          {
            "cond": {
              "k": "faintedAllies",
              "n": 2
            },
            "mult": 2.0,
            "label": "我方2隻瀕死"
          }
        ]
      },
      {
        "id": 13124,
        "name": "超強！爆強！",
        "desc": "自己發動拍組招式所需的行動數會減少２次。提高自己的攻擊和特攻６階段。提高自己的擊中要害率３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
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
            "stat": "atk",
            "n": 6,
            "chance": 1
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
          }
        ]
      }
    ],
    "sync": {
      "id": 126800,
      "name": "承載了狂猛靈魂之幽靈衝擊",
      "desc": "自己的攻擊提高得越多，威力就越大。",
      "group": "sync",
      "type": "ghost",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "atk"
    },
    "max": null,
    "passives": [
      {
        "id": 99044601,
        "name": "靈魂纏繞其身的怒氣",
        "desc": "我方隊伍中的寶可夢只有１隻時，攻擊、防禦、特攻、特防和速度會變成１．５倍。我方隊伍中的寶可夢只有１隻時，會提高招式和拍組招式的威力。",
        "notCounted": "防禦和特防變成１．５倍：不計算我方受到的傷害。",
        "lastSurvivorStatScale": 1.5,
        "power": [
          {
            "scope": "moveAndSync",
            "value": 0.9,
            "cond": "lastSurvivor"
          }
        ]
      },
      {
        "id": 17095901,
        "name": "我方隊伍瀕死時物理／特殊增強１０",
        "desc": "當我方隊伍的成員陷入瀕死狀態時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１０階段。",
        "triggers": [
          {
            "on": "allyFainted",
            "do": [
              {
                "op": "upNext",
                "cat": "phys",
                "n": 10,
                "who": "self"
              },
              {
                "op": "upNext",
                "cat": "spec",
                "n": 10,
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 15016209,
        "name": "我方隊伍瀕死時最多２次計數加速９",
        "desc": "當我方隊伍的成員陷入瀕死狀態時，會讓發動拍組招式所需的行動數減少９次。（多隊模式且自己陷入瀕死狀態時，會讓自己以外的任一玩家發動拍組招式所需的行動數減少９次。）此效果在對戰中最多發揮２次。",
        "triggers": [
          {
            "on": "allyFainted",
            "maxTimes": 2,
            "do": [
              {
                "op": "syncCd",
                "n": -9
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1031240000,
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
        "cell": 1031240001,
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
        "cell": 1031240002,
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
        "cell": 1031240003,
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
        "cell": 1031240004,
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
        "cell": 1031240005,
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
        "cell": 1031240006,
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
        "cell": 1031240007,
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
        "cell": 1031240008,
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
        "cell": 1031240009,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "passive",
        "name": "一般屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到一般屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1031240010,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 247,
        "value": 3,
        "name": "暗影球：威力+3"
      },
      {
        "cell": 1031240011,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 247,
        "value": 3,
        "name": "暗影球：威力+3"
      },
      {
        "cell": 1031240012,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 247,
        "value": 3,
        "name": "暗影球：威力+3"
      },
      {
        "cell": 1031240013,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 182,
        "kind": "passive",
        "name": "守住：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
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
        "cell": 1031240014,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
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
        "cell": 1031240015,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 3,
        "z": -6,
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
        "cell": 1031240016,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "我方隊伍瀕死時拍組招式增強１０",
        "effect": {
          "triggers": [
            {
              "on": "allyFainted",
              "do": [
                {
                  "op": "upNext",
                  "cat": "sync",
                  "n": 10,
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當我方隊伍的成員陷入瀕死狀態時，會提高自己的下次拍組招式威力增強１０階段。"
      },
      {
        "cell": 1031240017,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1031240018,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1031240019,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1031240020,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6210,
        "value": 2,
        "name": "鎮魂之掃墓：威力+2"
      },
      {
        "cell": 1031240021,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6210,
        "value": 2,
        "name": "鎮魂之掃墓：威力+2"
      },
      {
        "cell": 1031240022,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6210,
        "kind": "passive",
        "name": "鎮魂之掃墓：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6210,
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
        "cell": 1031240023,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "moveId": 13124,
        "kind": "passive",
        "name": "超強！爆強！：招式後場地招式計量槽加速９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13124,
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
        "cell": 1031240024,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -2,
        "z": 3,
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
        "cell": 1031240025,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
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
        "cell": 1031240026,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1031240027,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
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
        "cell": 1031240028,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6210,
        "value": 2,
        "name": "鎮魂之掃墓：威力+2"
      },
      {
        "cell": 1031240029,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6210,
        "value": 2,
        "name": "鎮魂之掃墓：威力+2"
      },
      {
        "cell": 1031240030,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6210,
        "value": 2,
        "name": "鎮魂之掃墓：威力+2"
      },
      {
        "cell": 1031240031,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "妨害狀態無效",
        "effect": {
          "immune": ["flinch", "confusion", "trap"]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1031240032,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -3,
        "z": 2,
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
        "cell": 1031240033,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "無傷上場時附帶回復",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1031240034,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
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
        "cell": 1031240035,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1031240036,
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
        "cell": 1031240037,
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
        "cell": 1031240038,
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
        "cell": 1031240039,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1031240040,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 247,
        "value": 3,
        "name": "暗影球：威力+3"
      },
      {
        "cell": 1031240041,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 247,
        "value": 3,
        "name": "暗影球：威力+3"
      },
      {
        "cell": 1031240042,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 247,
        "kind": "passive",
        "name": "暗影球：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 247,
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
        "cell": 1031240043,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 247,
        "kind": "passive",
        "name": "暗影球：下降機率提升４",
        "effect": {
          "statDropChanceMultiplier": 5,
          "notes": "下降機率提升４：依官方效果資料 22010304，成功率變成 5 倍。只提高暗影球本身的追加效果：暗影球的特防−1 20% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1031240044,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "moveId": 247,
        "kind": "passive",
        "name": "暗影球：攻擊時特防下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 247,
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
        "cell": 1031240045,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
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
        "cell": 1031240046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 126800,
        "value": 25,
        "name": "承載了狂猛靈魂之幽靈衝擊：威力+25"
      },
      {
        "cell": 1031240047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 126800,
        "value": 25,
        "name": "承載了狂猛靈魂之幽靈衝擊：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 19022101,
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。",
        "key": "lucky19022101",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 182,
            "firstMoveUse": true,
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ]
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "key": "lucky16010305",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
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
        "key": "lucky17085605"
      }
    ],
    "notes": [
      "隊友瀕死後僅剩火夏才發動靈魂纏繞其身的怒氣。",
      "道館模擬使用預設招式時間。"
    ],
    "category": "seasonal"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
