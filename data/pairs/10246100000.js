/* 美極套裝彼特＆鐵武者 — 來源：brybry 2.75 遊戲資料表（trainerId 10246100000，初登場 v2.56.0） */
(function (root) {
  const PAIR = {
    "id": "10246100000",
    "releaseDate": "2025-05-15",
    "name": "美極套裝彼特＆鐵武者",
    "short": "美極套裝彼特",
    "mon": "鐵武者",
    "type": "fighting",
    "weak": "poison",
    "role": "sprint",
    "rarity": 5,
    "exRole": "strikeS",
    "tags": [
      "格鬥",
      "伽勒爾",
      "勁敵",
      "美極套裝",
      "太陽眼鏡"
    ],
    "themeSkills": [
      {
        "tag": "格鬥",
        "atk": 24,
        "type": "fighting",
        "spe": 24
      },
      {
        "tag": "伽勒爾",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "勁敵",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "美極套裝",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "太陽眼鏡",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        95,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        17,
        51,
        81,
        202,
        230,
        258,
        342
      ],
      "def": [
        15,
        39,
        60,
        148,
        168,
        188,
        248
      ],
      "spa": [
        17,
        51,
        81,
        202,
        230,
        258,
        342
      ],
      "spd": [
        13,
        34,
        52,
        129,
        145,
        161,
        209
      ],
      "spe": [
        16,
        65,
        110,
        297,
        337,
        377,
        497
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
        "target": "oppAll",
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
        ],
        "noSpread": true
      },
      {
        "id": 19170,
        "name": "驅勁能量",
        "desc": "分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "self"
          }
        ]
      },
      {
        "id": 6125,
        "name": "真氣彈・練氣",
        "desc": "【開放條件】使出「驅勁能量」時【封印條件】無降低對手的特防１階段。",
        "group": "buddy",
        "type": "fighting",
        "cat": "spec",
        "power": 150,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 1
          }
        ],
        "requires": {
          "k": "cast",
          "moveId": 19170
        },
        "requiresLabel": "需要使出驅勁能量",
        "noSpread": true
      },
      {
        "id": 12467,
        "name": "非獲勝不可！！",
        "desc": "提高自己的攻擊和特攻４階段。提高自己的擊中要害率３階段。",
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
            "stat": "atk",
            "n": 4,
            "chance": 1
          },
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
            "stat": "crit",
            "n": 3,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 113700,
      "name": "肩負未來的精英之真氣彈",
      "desc": "自己的特攻提高得越多，威力就越大。",
      "group": "sync",
      "type": "fighting",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spa"
    },
    "max": null,
    "passives": [
      {
        "id": 99025901,
        "name": "未來的鋼刃",
        "desc": "當自己使出「驅勁能量」或我方使場地變成電氣場地時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 19170,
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
          },
          {
            "on": "teamSetTerrain",
            "if": {
              "k": "setField",
              "key": "electric"
            },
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
        ]
      },
      {
        "id": 99026001,
        "name": "無法摧毀的精英態度",
        "desc": "所有的能力都不會降低。當使出對象為自己或１隻寶可夢的寶可夢攻擊招式成功時，該攻擊對象會變成全體。受到此被動技能效果影響的招式， 即使對象為複數， 招式的威力與追加效果的成功率也不會降低。使出招式攻擊命中時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "statImmune": [
          "atk",
          "spa",
          "spe",
          "def",
          "spd",
          "acc",
          "eva",
          "crit"
        ],
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 99026101,
        "name": "銘刻歷史的名字",
        "desc": "在自己的下次物理招式威力增強首次變成６階段以上時，發動拍組招式所需的行動數會減少３次。在自己的下次特殊招式威力增強首次變成６階段以上時，會提高自己的下次特殊招式威力增強３階段。",
        "triggers": [
          {
            "on": "boostReached",
            "boost": "phys",
            "reach": 6,
            "firstForTrigger": true,
            "do": [
              {
                "op": "syncCd",
                "n": -3
              }
            ]
          },
          {
            "on": "boostReached",
            "boost": "spec",
            "reach": 6,
            "firstForTrigger": true,
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 3
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32019801,
      "name": "來自未來的搗亂者",
      "desc": "首次使出拍組招式時，會將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）領域變成拳頭領域的瞬間在場上時，會延長拳頭領域的持續時間。首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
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
        },
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "zone",
              "type": "fighting",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "fighting",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：19056503 拳頭領域時間延長３（30 秒）。"
    },
    "grid": [
      {
        "cell": 1800101536,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800101537,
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
        "cell": 1800101538,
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
        "cell": 1800101539,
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
        "cell": 1800101540,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800101541,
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
        "cell": 1800101542,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到龍屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1800101543,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "對手場上１隻寶可夢時攻擊時下次不消耗計量槽９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "enemyCount",
                "n": 1
              },
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手的場地上只有１隻寶可夢且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1800101544,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1800101545,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "畏縮無效",
        "effect": {
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1800101546,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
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
        "cell": 1800101547,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 5,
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
        "cell": 1800101548,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800101549,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800101550,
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
        "cell": 1800101551,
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
        "cell": 1800101552,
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
        "cell": 1800101553,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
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
        "cell": 1800101554,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "moveId": 19170,
        "kind": "passive",
        "name": "驅勁能量：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19170,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19170,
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
        "cell": 1800101555,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "moveId": 19170,
        "kind": "passive",
        "name": "驅勁能量：招式後下次不消耗計量槽９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19170,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1800101556,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手場上１隻寶可夢時攻擊時賦予物理／特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "enemyCount",
                "n": 1
              },
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                },
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手的場地上只有１隻寶可夢且使出招式攻擊成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800101557,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800101558,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1800101559,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 370,
        "value": 3,
        "name": "近身戰：威力+3"
      },
      {
        "cell": 1800101560,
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
        "cell": 1800101561,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 370,
        "value": 3,
        "name": "近身戰：威力+3"
      },
      {
        "cell": 1800101562,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 20,
        "name": "攻擊+20"
      },
      {
        "cell": 1800101563,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "電氣場地時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1800101564,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1800101565,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 113700,
        "value": 50,
        "name": "肩負未來的精英之真氣彈：威力+50"
      },
      {
        "cell": 1800101566,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1800101567,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800101568,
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
        "cell": 1800101569,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800101570,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6125,
        "value": 3,
        "name": "真氣彈・練氣：威力+3"
      },
      {
        "cell": 1800101571,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6125,
        "value": 3,
        "name": "真氣彈・練氣：威力+3"
      },
      {
        "cell": 1800101572,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6125,
        "value": 3,
        "name": "真氣彈・練氣：威力+3"
      },
      {
        "cell": 1800101573,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20,
        "name": "特攻+20"
      },
      {
        "cell": 1800101574,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "電氣場地時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1800101575,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手特防↓時拍組招式↑９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatDown",
                "stat": "spd"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手的特防降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1800101576,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "特攻提升時威力提升５",
        "effect": {
          "power": [{ "scope": "move", "value": 0.5, "cond": { "k": "selfStatUp", "stat": "spa" } }]
        },
        "encoded": true,
        "desc": "當自己的特攻提高時，會提高招式的威力。"
      },
      {
        "cell": 1800101577,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800101578,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800101579,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800101580,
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
        "cell": 1800101581,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6125,
        "value": 3,
        "name": "真氣彈・練氣：威力+3"
      },
      {
        "cell": 1800101582,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6125,
        "value": 3,
        "name": "真氣彈・練氣：威力+3"
      },
      {
        "cell": 1800101583,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "moveId": 12467,
        "kind": "passive",
        "name": "非獲勝不可！！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12467,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12467,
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
        "cell": 1800101584,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 6125,
        "kind": "passive",
        "name": "真氣彈・練氣：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6125,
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
        "cell": 1800101585,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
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
        "cell": 1800101586,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "訓練家招式後攻擊特攻提升９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1,
                  "chance": 1
                },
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
        "desc": "在訓練家使出招式時，會提高自己的攻擊和特攻１階段。"
      },
      {
        "cell": 1800101587,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "訓練家出招後賦予物理／特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                },
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800101588,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 113700,
        "value": 25,
        "name": "肩負未來的精英之真氣彈：威力+25"
      },
      {
        "cell": 1800101589,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 113700,
        "value": 25,
        "name": "肩負未來的精英之真氣彈：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。",
        "key": "arcLucky21010101"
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
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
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
