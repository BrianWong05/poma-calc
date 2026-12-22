/* 鳴依（學院）＆四季鹿（春天的樣子） — 來源：brybry 遊戲資料表（trainerId 10101420000，2026-12-14 取得，首次推出 2025-03-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10101420000",
    "releaseDate": "2025-03-31",
    "name": "鳴依（學院）＆四季鹿（春天的樣子）",
    "short": "鳴依（春天）",
    "mon": "四季鹿（春天的樣子）",
    "type": "grass",
    "weak": "flying",
    "role": "field",
    "rarity": 5,
    "category": "academy",
    "exRole": "sprint",
    "tags": [
      "草",
      "合眾",
      "主角",
      "雙馬尾",
      "帕希歐學院"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "合眾",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "主角",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "雙馬尾",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "帕希歐學院",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        27,
        51,
        72,
        160,
        180,
        200,
        260
      ],
      "atk": [
        18,
        35,
        50,
        116,
        128,
        140,
        176
      ],
      "def": [
        13,
        18,
        21,
        32,
        36,
        40,
        52
      ],
      "spa": [
        18,
        35,
        50,
        116,
        128,
        140,
        176
      ],
      "spd": [
        13,
        18,
        21,
        32,
        36,
        40,
        52
      ],
      "spe": [
        18,
        57,
        93,
        236,
        268,
        300,
        396
      ]
    },
    "moves": [
      {
        "id": 412,
        "name": "能量球",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 49,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.1
          }
        ]
      }
    ],
    "learnable": [
      {
        "id": 19080,
        "name": "要害攻擊",
        "desc": "提高自己的擊中要害率１階段。",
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
            "stat": "crit",
            "n": 1
          }
        ]
      },
      {
        "id": 402,
        "name": "種子炸彈",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 331,
        "name": "種子機關槍",
        "desc": "連續攻擊對手２～５次。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 15,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hitRange": [2, 5],
        "notes": "連續攻擊２～５次的實際次數是隨機的，以 hitRange 表示，傷害用平均 3.5 次（PasioNavi 在 2～5 次之間平均抽）；開了石盤「連續招式次數最大化」時固定 5 次。"
      },
      {
        "id": 17500,
        "name": "複習攻擊科目",
        "desc": "提高自己的攻擊２階段。提高自己的擊中要害率１階段。",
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
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1
          }
        ]
      },
      {
        "id": 19050,
        "name": "速度強化",
        "desc": "提高自己的速度２階段。",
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
            "stat": "spe",
            "n": 2
          }
        ],
        "anim": 0.95,
        "animTotal": 4.8
      },
      {
        "id": 202,
        "name": "終極吸取",
        "desc": "給予對手的傷害越多，自己的ＨＰ就回復得越多。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 91,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "給予對手的傷害越多，自己的 HP 就回復得越多：沒有公布回復量，未編碼。"
      },
      {
        "id": 241,
        "name": "大晴天",
        "desc": "會將天氣變成日照強烈的狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ]
      },
      {
        "id": 17501,
        "name": "複習特攻科目",
        "desc": "提高自己的特攻２階段。提高自己的擊中要害率１階段。",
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
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1
          }
        ]
      }
    ],
    "defaultMoves": [
      412,
      402,
      19050,
      17501
    ],
    "sync": {
      "id": 119300,
      "name": "昭示季節更迭之草之光線",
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
    "passives": [],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800101982,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "麻痺無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1800101983,
        "x": 0,
        "y": 1,
        "z": -1,
        "name": "速度下降無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1800101984,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "混亂無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 17010701,
          "immune": [
            "confusion"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1800101985,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "攻擊+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1800101986,
        "x": 0,
        "y": -1,
        "z": 1,
        "name": "HP+20",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800101987,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "特攻+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1800101988,
        "x": 2,
        "y": -1,
        "z": -1,
        "name": "攻擊+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1800101989,
        "x": 2,
        "y": 0,
        "z": -2,
        "name": "要害攻擊：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 19080
      },
      {
        "cell": 1800101990,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "要害攻擊：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19080,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19080,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19080,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800101991,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "要害攻擊：招式後要害率提升２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19080,
        "effect": {
          "id": 18094402,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19080,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的擊中要害率２階段。"
      },
      {
        "cell": 1800101992,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "要害攻擊：招式後賦予物理／特殊增強(１)９",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "moveId": 19080,
        "effect": {
          "id": 17049209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19080,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                },
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800101993,
        "x": 4,
        "y": 2,
        "z": -6,
        "name": "要害攻擊：招式後下次效果絕佳威力提升９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19080,
        "effect": {
          "id": 17043509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19080,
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
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1800101994,
        "x": 5,
        "y": 2,
        "z": -7,
        "name": "要害攻擊：招式後賦予物理／特殊增強(２)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19080,
        "effect": {
          "id": 17083009,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19080,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                },
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1800101995,
        "x": 3,
        "y": -1,
        "z": -2,
        "name": "種子炸彈：學習招式",
        "energy": 0,
        "orbs": 5,
        "kind": "learn",
        "moveId": 402
      },
      {
        "cell": 1800101996,
        "x": 4,
        "y": -1,
        "z": -3,
        "name": "種子炸彈：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 402,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 402,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800101997,
        "x": 5,
        "y": -1,
        "z": -4,
        "name": "種子炸彈：依速度升幅威力提升",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 402,
        "effect": {
          "id": 13012301,
          "power": [
            {
              "scope": "move",
              "moveId": 402,
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，種子炸彈威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1800101998,
        "x": 6,
        "y": -1,
        "z": -5,
        "name": "上場時物理招式增強２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17069802,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1800101999,
        "x": 7,
        "y": -1,
        "z": -6,
        "name": "種子炸彈：威力+100",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 402,
        "value": 100
      },
      {
        "cell": 1800102000,
        "x": 8,
        "y": -1,
        "z": -7,
        "name": "種子炸彈：攻擊時防禦下降２階段９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 402,
        "effect": {
          "id": 18100509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 402,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦２階段。"
      },
      {
        "cell": 1800102001,
        "x": 4,
        "y": 0,
        "z": -4,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1800102002,
        "x": 5,
        "y": 0,
        "z": -5,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1800102003,
        "x": 6,
        "y": 0,
        "z": -6,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1800102004,
        "x": 7,
        "y": 0,
        "z": -7,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1800102005,
        "x": 8,
        "y": 0,
        "z": -8,
        "name": "攻擊+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1800102006,
        "x": 3,
        "y": -2,
        "z": -1,
        "name": "種子機關槍：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 331
      },
      {
        "cell": 1800102007,
        "x": 4,
        "y": -3,
        "z": -1,
        "name": "命中時招式計量槽增加１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 12021901,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.2,
                  "perHit": true
                }
              ]
            }
          ],
          "notes": "20% 機率，依「有機率的追加效果」設定。種子機關槍每次命中各判定一次（perHit）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有２０％的機率會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都有２０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800102008,
        "x": 5,
        "y": -4,
        "z": -1,
        "name": "種子機關槍：威力+5",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 331,
        "value": 5
      },
      {
        "cell": 1800102009,
        "x": 6,
        "y": -5,
        "z": -1,
        "name": "種子機關槍：命中時能力下降３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 331,
        "effect": {
          "id": 18102203,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 331,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": -1,
                  "chance": 0.4,
                  "perHit": true
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。40% 機率依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有４０％的機率會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有４０％的機率會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1800102010,
        "x": 7,
        "y": -6,
        "z": -1,
        "name": "種子機關槍：命中時賦予畏縮１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 331,
        "effect": {
          "id": 17070301,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 331,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.2,
                  "perHit": true
                }
              ]
            }
          ],
          "notes": "20% 機率，依「有機率的追加效果」設定。每次命中各判定一次（perHit）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有２０％的機率會讓對手陷入畏縮狀態。若使出有連續效果的招式，則在每次攻擊命中時，有２０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1800102011,
        "x": 8,
        "y": -7,
        "z": -1,
        "name": "種子機關槍：連續招式次數最大化",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 331,
        "effect": {
          "id": 13030201,
          "maxHits": { "moveId": 331, "n": 5 },
          "notes": "種子機關槍固定連續攻擊 5 次（２～５次的最大值），以 maxHits 表示。"
        },
        "encoded": true,
        "desc": "當自己使出有連續效果的招式且招式成功時，連續攻擊的次數會達到最大。"
      },
      {
        "cell": 1800102012,
        "x": 5,
        "y": -3,
        "z": -2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1800102013,
        "x": 6,
        "y": -4,
        "z": -2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1800102014,
        "x": 7,
        "y": -5,
        "z": -2,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1800102015,
        "x": 8,
        "y": -6,
        "z": -2,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1800102016,
        "x": 9,
        "y": -7,
        "z": -2,
        "name": "攻擊+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1800102017,
        "x": 2,
        "y": -2,
        "z": 0,
        "name": "複習攻擊科目：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 17500
      },
      {
        "cell": 1800102018,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "複習攻擊科目：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17500,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17500,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17500,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800102019,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "複習攻擊科目：招式後攻擊提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17500,
        "effect": {
          "id": 18045301,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17500,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊１階段。"
      },
      {
        "cell": 1800102020,
        "x": 4,
        "y": -5,
        "z": 1,
        "name": "複習攻擊科目：招式後要害率提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17500,
        "effect": {
          "id": 18094401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17500,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1800102021,
        "x": 5,
        "y": -6,
        "z": 1,
        "name": "複習攻擊科目：招式後攻擊提升３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17500,
        "effect": {
          "id": 18045303,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17500,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊３階段。"
      },
      {
        "cell": 1800102022,
        "x": 6,
        "y": -7,
        "z": 1,
        "name": "複習攻擊科目：招式後賦予物理增強(２)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17500,
        "effect": {
          "id": 17060309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17500,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1800102023,
        "x": -2,
        "y": 1,
        "z": 1,
        "name": "特攻+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1800102024,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "速度強化：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 19050
      },
      {
        "cell": 1800102025,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "速度強化：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19050,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19050,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19050,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800102026,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "速度強化：招式後速度提升２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19050,
        "effect": {
          "id": 18046202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19050,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的速度２階段。"
      },
      {
        "cell": 1800102027,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "速度強化：招式後賦予物理／特殊增強(１)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19050,
        "effect": {
          "id": 17049209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19050,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                },
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800102028,
        "x": -4,
        "y": 6,
        "z": -2,
        "name": "依速度升幅拍組招式↑",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 16010501,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "value": 0
            }
          ]
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1800102029,
        "x": -5,
        "y": 7,
        "z": -2,
        "name": "速度強化：首次招式後計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19050,
        "effect": {
          "id": 15012401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19050,
              "first": true,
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
        "desc": "首次招式成功時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1800102030,
        "x": -3,
        "y": 2,
        "z": 1,
        "name": "終極吸取：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 202
      },
      {
        "cell": 1800102031,
        "x": -4,
        "y": 3,
        "z": 1,
        "name": "終極吸取：招式後速度提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 202,
        "effect": {
          "id": 18046201,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 202,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的速度１階段。"
      },
      {
        "cell": 1800102032,
        "x": -5,
        "y": 4,
        "z": 1,
        "name": "終極吸取：威力+20",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 202,
        "value": 20
      },
      {
        "cell": 1800102033,
        "x": -6,
        "y": 5,
        "z": 1,
        "name": "終極吸取：攻擊時賦予束縛９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 202,
        "effect": {
          "id": 17061709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 202,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1800102034,
        "x": -7,
        "y": 6,
        "z": 1,
        "name": "終極吸取：ＨＰ回復招式回復量增加１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 202,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800102035,
        "x": -8,
        "y": 7,
        "z": 1,
        "name": "終極吸取：招式後下次不消耗計量槽９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 202,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 202,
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
        "cell": 1800102036,
        "x": -4,
        "y": 4,
        "z": 0,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1800102037,
        "x": -5,
        "y": 5,
        "z": 0,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1800102038,
        "x": -6,
        "y": 6,
        "z": 0,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1800102039,
        "x": -7,
        "y": 7,
        "z": 0,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1800102040,
        "x": -8,
        "y": 8,
        "z": 0,
        "name": "特攻+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1800102041,
        "x": -3,
        "y": 1,
        "z": 2,
        "name": "大晴天：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 241
      },
      {
        "cell": 1800102042,
        "x": -4,
        "y": 1,
        "z": 3,
        "name": "晴天時招式計量槽加速２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 12010202,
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
        "cell": 1800102043,
        "x": -5,
        "y": 1,
        "z": 4,
        "name": "晴天時ＨＰ回復１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "晴天時回復自己的 HP 只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1800102044,
        "x": -6,
        "y": 1,
        "z": 5,
        "name": "晴天時拍組招式威力提升５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 16010405,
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
        "cell": 1800102045,
        "x": -7,
        "y": 1,
        "z": 6,
        "name": "晴天時間延長３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19020803,
          "extends": [
            {
              "field": "weather",
              "key": "sunny",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。"
      },
      {
        "cell": 1800102046,
        "x": -8,
        "y": 1,
        "z": 7,
        "name": "大晴天：寶可夢首次使出變化招式時計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 241,
        "effect": {
          "id": 15012001,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 241,
              "firstMoveUse": true,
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
        "desc": "在寶可夢首次使出變化招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1800102047,
        "x": -5,
        "y": 2,
        "z": 3,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1800102048,
        "x": -6,
        "y": 2,
        "z": 4,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1800102049,
        "x": -7,
        "y": 2,
        "z": 5,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1800102050,
        "x": -8,
        "y": 2,
        "z": 6,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1800102051,
        "x": -9,
        "y": 2,
        "z": 7,
        "name": "特攻+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1800102052,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "複習特攻科目：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 17501
      },
      {
        "cell": 1800102053,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "複習特攻科目：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17501,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17501,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17501,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800102054,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "複習特攻科目：招式後特攻提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17501,
        "effect": {
          "id": 18044001,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17501,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1800102055,
        "x": -4,
        "y": -1,
        "z": 5,
        "name": "複習特攻科目：招式後要害率提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17501,
        "effect": {
          "id": 18094401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17501,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1800102056,
        "x": -5,
        "y": -1,
        "z": 6,
        "name": "複習特攻科目：招式後特攻提升３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17501,
        "effect": {
          "id": 18044003,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17501,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻３階段。"
      },
      {
        "cell": 1800102057,
        "x": -6,
        "y": -1,
        "z": 7,
        "name": "複習特攻科目：招式後賦予特殊增強(２)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17501,
        "effect": {
          "id": 17066409,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17501,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1800102058,
        "x": 0,
        "y": 2,
        "z": -2,
        "name": "能量球：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 412,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 412,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800102059,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "解除異常狀態",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1800102060,
        "x": 0,
        "y": 4,
        "z": -4,
        "name": "攻擊時賦予束縛４",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17061704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1800102061,
        "x": 0,
        "y": 5,
        "z": -5,
        "name": "能量球：下降機率提升９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 412,
        "effect": {
          "id": 22010309,
          "statDropChanceMultiplier": 10,
          "notes": "下降機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０），這是推測。只提高能量球本身的追加效果：能量球的特防−1 10% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800102062,
        "x": 0,
        "y": 6,
        "z": -6,
        "name": "青草場地時招式計量槽加速３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 12011603,
          "gaugeAccel": [
            {
              "n": 3,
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
        "cell": 1800102063,
        "x": 0,
        "y": 7,
        "z": -7,
        "name": "青草場地時ＨＰ回復１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17048901,
          "notes": "青草場地時回復自己的 HP 只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1800102064,
        "x": 0,
        "y": 8,
        "z": -8,
        "name": "能量球：攻擊時防禦特防下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 412,
        "effect": {
          "id": 18113609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 412,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                },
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
        "desc": "使出招式攻擊成功時，會降低對手的防禦和特防１階段。"
      },
      {
        "cell": 1800102065,
        "x": 0,
        "y": 9,
        "z": -9,
        "name": "青草場地時拍組招式威力提升９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 16016909,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ],
          "notes": "階級 9 × 10% 估算為 +90%，遊戲表沒有給數字（沿用其他拍組檔的既有慣例）。"
        },
        "encoded": true,
        "desc": "當場地為青草場地時，會提高拍組招式的威力。"
      },
      {
        "cell": 1800102066,
        "x": 0,
        "y": 10,
        "z": -10,
        "name": "萌芽季節之初",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 99029001,
          "name": "萌芽季節之初",
          "desc": "首次上場時，會將場地變成青草場地。場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "terrain",
                  "type": "grass",
                  "ex": false
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "terrain",
              "key": "grass",
              "sec": 50
            }
          ],
          "notes": "青草場地的持續時間延長 50 秒（官方效果資料 99029001）。"
        },
        "encoded": true,
        "desc": "首次上場時，會將場地變成青草場地。場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。"
      },
      {
        "cell": 1800102067,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "被攻擊時閃避率提升３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 18041203,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有４０％的機率會提高自己的閃避率１階段。"
      },
      {
        "cell": 1800102068,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "拍組招式後賦予物理／特殊增強(２)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17070509,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                },
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1800102069,
        "x": 3,
        "y": 4,
        "z": -7,
        "name": "昭示季節更迭之草之光線：威力+25",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 119300,
        "value": 25
      },
      {
        "cell": 1800102070,
        "x": 3,
        "y": 5,
        "z": -8,
        "name": "合眾鬥陣（防禦）時拍組招式威力↑５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 16017605,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "circle",
                "key": "unova_def"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為合眾鬥陣（防禦）時，會提高拍組招式的威力。"
      },
      {
        "cell": 1800102071,
        "x": 4,
        "y": 4,
        "z": -8,
        "name": "首次危機時ＨＰ回復４",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 11010104,
          "triggers": [
            {
              "on": "firstPinch",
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
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1800102072,
        "x": 3,
        "y": 6,
        "z": -9,
        "name": "首次上場時場地變成合眾鬥陣（防禦）",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19056201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "circle",
                  "key": "unova_def",
                  "name": "合眾鬥陣（防禦）",
                  "cat": "def",
                  "tag": "合眾"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成合眾鬥陣（防禦）。"
      },
      {
        "cell": 1800102073,
        "x": 5,
        "y": 4,
        "z": -9,
        "name": "首次上場時計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 15010101,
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
        "cell": 1800102074,
        "x": -1,
        "y": 5,
        "z": -4,
        "name": "無傷上場時附帶回復",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17041601,
          "notes": "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1800102075,
        "x": -2,
        "y": 6,
        "z": -4,
        "name": "拍組招式後招式計量槽增加６",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 12020206,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "gauge",
                  "n": 6
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己增加６條招式計量槽。"
      },
      {
        "cell": 1800102076,
        "x": -3,
        "y": 7,
        "z": -4,
        "name": "昭示季節更迭之草之光線：威力+25",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 119300,
        "value": 25
      },
      {
        "cell": 1800102077,
        "x": -3,
        "y": 8,
        "z": -5,
        "name": "首次拍組招式後計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 15010301,
          "triggers": [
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
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1800102078,
        "x": -4,
        "y": 8,
        "z": -4,
        "name": "鬥陣時攻擊招式威力↓２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "鬥陣時減輕受到招式攻擊時的傷害：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1800102079,
        "x": -3,
        "y": 9,
        "z": -6,
        "name": "合眾鬥陣（防禦）時間延長３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19028503,
          "extends": [
            {
              "field": "circle",
              "key": "unova_def",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成合眾鬥陣（防禦）的瞬間在場上時，會延長合眾鬥陣（防禦）的持續時間。"
      },
      {
        "cell": 1800102080,
        "x": -5,
        "y": 9,
        "z": -4,
        "name": "首次拍組招式後場地變成合眾鬥陣（防禦）",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19056301,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "circle",
                  "key": "unova_def",
                  "name": "合眾鬥陣（防禦）",
                  "cat": "def",
                  "tag": "合眾"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成合眾鬥陣（防禦）。"
      },
      {
        "cell": 1800102081,
        "x": 0,
        "y": -2,
        "z": 2,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800102082,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800102083,
        "x": 0,
        "y": -4,
        "z": 4,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800102084,
        "x": 0,
        "y": -5,
        "z": 5,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800102085,
        "x": 0,
        "y": -6,
        "z": 6,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1800102086,
        "x": -1,
        "y": -6,
        "z": 7,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1800102087,
        "x": 1,
        "y": -7,
        "z": 6,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1800102088,
        "x": 0,
        "y": -7,
        "z": 7,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1800102089,
        "x": -1,
        "y": -7,
        "z": 8,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1800102090,
        "x": 1,
        "y": -8,
        "z": 7,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1800102091,
        "x": 0,
        "y": -8,
        "z": 8,
        "name": "HP+80",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 80
      },
      {
        "cell": 1800102092,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102093,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "防禦+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800102094,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "防禦+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800102095,
        "x": 3,
        "y": -7,
        "z": 4,
        "name": "防禦+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1800102096,
        "x": 4,
        "y": -7,
        "z": 3,
        "name": "防禦+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1800102097,
        "x": 3,
        "y": -8,
        "z": 5,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1800102098,
        "x": 4,
        "y": -8,
        "z": 4,
        "name": "防禦+25",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 25
      },
      {
        "cell": 1800102099,
        "x": 5,
        "y": -8,
        "z": 3,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1800102100,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "特防+5",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102101,
        "x": -2,
        "y": -3,
        "z": 5,
        "name": "特防+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1800102102,
        "x": -3,
        "y": -3,
        "z": 6,
        "name": "特防+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1800102103,
        "x": -3,
        "y": -4,
        "z": 7,
        "name": "特防+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1800102104,
        "x": -4,
        "y": -3,
        "z": 7,
        "name": "特防+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1800102105,
        "x": -3,
        "y": -5,
        "z": 8,
        "name": "特防+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1800102106,
        "x": -4,
        "y": -4,
        "z": 8,
        "name": "特防+25",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 25
      },
      {
        "cell": 1800102107,
        "x": -5,
        "y": -3,
        "z": 8,
        "name": "特防+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 academy（Trainer 表 exclusivity 1、scoutMethod 5；PoMaTools meta.exclusivity 997）。體系 場地型（Trainer.role 5，引擎 field）。這個拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 衝刺型（引擎 sprint）取自 PoMaTools（meta.exRole 4，數字 4 直接對應引擎 role 編號）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools features 都是 false），所以 max、saPassive 為 null。Trainer 表的 passive1–5 全是 0、Monster 沒有 formPassiveId，所以 passives 是空的；被動都來自石盤。",
      "學院拍組：Trainer 表只填 move1（能量球），其他招式由石盤學習（學習招式 8 格：要害攻擊、種子炸彈、種子機關槍、複習攻擊科目、速度強化、終極吸取、大晴天、複習特攻科目），所以用 learnable。可裝備招式數遊戲表沒有直接寫，引擎一律帶 4 招；能量球沒有對應的「學習招式」格子，視為固有招式，能不能卸下查不到。預設帶 能量球／種子炸彈／速度強化／複習特攻科目 是沒有實際配招資料下的推測（物理、特殊兩種攻擊招各一，加兩個不耗計量槽的強化）。",
      "要害攻擊、速度強化在 Move 表是 user=Pokemon、u3=2（和訓練家招式同一類），編成 group \"item\"；複習攻擊科目、複習特攻科目是 user=Trainer，編成 group \"trainer\"。兩類都不耗計量槽、只觸發 afterTrainer，所以附在它們身上的石盤被動都用 afterTrainer。種子炸彈、種子機關槍、終極吸取、大晴天是一般寶可夢招式，附在它們身上的被動用 afterMove（requireHit）或 afterAttackHit。",
      "沒有模擬的效果：終極吸取回復自己 HP、各種 HP 回復被動（晴天時／青草場地時ＨＰ回復、無傷上場時附帶回復、解除異常以外的回復量增加）、「鬥陣時攻擊招式威力↓２」（只影響我方受到的傷害）。種子機關槍「命中時能力下降３」（隨機降一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。能量球「下降機率提升９」依「等級＋1」約定編成 ×１０（能量球降低特防 10% → 100%），是推測。",
      "有機率的追加效果（能量球特防下降 10%、招式後招式計量槽增加３ 40%、命中時招式計量槽增加１ 20%、命中時賦予畏縮１ 20%、攻擊時賦予束縛４ 50%、招式次數回復 30%）依引擎「有機率的追加效果」設定表示，預設當作沒發生。階級 9 的被動視為必定發動／固定數值；「種子炸彈：依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%。種子機關槍的傷害用平均 3.5 次，「命中時」的效果每次命中各判定一次（perHit，平均次數無條件捨去）。「依速度升幅拍組招式↑」依官方效果資料 16010501 逐階計算。",
      "場地／天氣：「萌芽季節之初」（99029001，首次上場時將場地變成青草場地並延長持續時間）的延長是 50 秒（官方效果資料 99029001）；「首次上場時場地變成合眾鬥陣（防禦）」「首次拍組招式後場地變成合眾鬥陣（防禦）」用 circle（key unova_def、cat def、tag 合眾），時間延長３＝30 秒；「晴天時拍組招式威力提升５」「青草場地時拍組招式威力提升９」「合眾鬥陣（防禦）時拍組招式威力↑５」依階級 × 10% 估算為 +50%／+90%／+50%（沒有給倍率數字）。拍組招式本身沒有條件威力（昭示季節更迭之草之光線「沒有追加效果」）。",
      "主題技能：這組拍組的 TeamSkillEffect 是 40010001（最大 HP 提升）和 40040001（速度提升），所以每個主題都填 hp 和 spe（沒有攻擊／特攻加成）；數值取等級 4：草 24／24、合眾 7／7、主角 7／7、雙馬尾 8／8、帕希歐學院 8／8，與 PoMaTools 一致。這對拍組沒有專屬幸運技能（PotentialItem 沒有這組拍組的列）。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1），不是招式等級條件（type 6/7），所以沒有 moveLevel；能量消耗都是 0，中央 6 格滴晶 5，其餘 0（學院拍組用活動道具開格）。石盤 126 格；格子 1800102046（大晴天的計數加速）在 AbilityPanel 有兩個版本（version 0「首次招式後計數加速１」限時 END、version 1「寶可夢首次使出變化招式時計數加速１」FOREVER），依指南取最高版本 version 1。PoMaTools 的 grid 陣列把兩個版本都列進去（127 項，該格之後的索引多 1），本檔的 grid 只收 126 格。",
      "和 10101420001（夏天的樣子，2025-09-22 推出）是同一組拍組的兩個樣子：Trainer 表兩列除了 trainerId、monsterId、number、scheduleId 外完全相同，Monster 表六項能力值、拍組招式（119300）、石盤（座標、能量、滴晶、能力都相同，只有 cellId 不同）也都相同，差別只有寶可夢的型態：本檔是 MonsterBase 20058511（formId 50007，monster_form 官方字串「春天的樣子」），另一組是 20058512（formId 50008，「夏天的樣子」）。monster_name 兩者都只是「四季鹿」，型態名取自 monster_form_zh-TW，加在 mon／name 上（precedent：鬃岩狼人（黑夜的樣子））。引擎沒有型態變化機制，也沒有任何被動依型態不同。",
      "首次推出日期 2025-03-31 取自 PoMaTools 的 _startDate（1743400800000，UTC 06:00）；PoMaTools 另有 _extendGridDate 2025-04-04（石盤追加格子的日期，不影響本檔）。資料版本 brybry（2026-12-14 取得）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
