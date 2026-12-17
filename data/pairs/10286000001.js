/* 小春＆愛吃豚 — 來源：brybry 遊戲資料表（trainerId 10286000001，2026-12-14 取得，首次推出 2025-04-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10286000001",
    "releaseDate": "2025-04-15",
    "name": "小春＆愛吃豚",
    "short": "小春（學院）",
    "mon": "愛吃豚",
    "type": "normal",
    "weak": "fighting",
    "role": "tech",
    "rarity": 5,
    "category": "academy",
    "exRole": "support",
    "tags": [
      "一般",
      "帕底亞",
      "主角",
      "烹飪",
      "知識豐富"
    ],
    "themeSkills": [
      {
        "tag": "一般",
        "type": "normal",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "烹飪",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "知識豐富",
        "hp": 8,
        "atk": 5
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
        "id": 33,
        "name": "撞擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 25,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
      }
    ],
    "learnable": [
      {
        "id": 19011,
        "name": "力量強化Ｇ",
        "desc": "提高我方全體拍組的攻擊２階段。",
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
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          }
        ]
      },
      {
        "id": 583,
        "name": "嬉鬧",
        "desc": "有１０％的機率會降低對手的攻擊１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "phys",
        "power": 111,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1,
            "chance": 0.1
          }
        ]
      },
      {
        "id": 428,
        "name": "意念頭錘",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "phys",
        "power": 51,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
          }
        ]
      },
      {
        "id": 17502,
        "name": "複習防守學科",
        "desc": "提高自己的防禦和特防２階段。",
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
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": 2
          }
        ]
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ]
      },
      {
        "id": 304,
        "name": "巨聲",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "normal",
        "cat": "spec",
        "power": 63,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 341,
        "name": "泥巴射擊",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "ground",
        "cat": "spec",
        "power": 39,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "target",
            "stat": "spe",
            "n": -1
          }
        ]
      },
      {
        "id": 17503,
        "name": "複習輔助學科",
        "desc": "提高我方全體拍組的防禦２階段。提高我方全體拍組的速度１階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 1
          }
        ]
      }
    ],
    "defaultMoves": [
      583,
      19011,
      17503,
      33
    ],
    "sync": {
      "id": 119200,
      "name": "探尋帕希歐神秘現象之一般衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 300,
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
        "cell": 1800102552,
        "x": -1, "y": 1, "z": 0,
        "name": "灼傷無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "name": "灼傷無效",
          "desc": "不會陷入灼傷狀態。",
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1800102553,
        "x": 0, "y": 1, "z": -1,
        "name": "防禦下降無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "name": "防禦下降無效",
          "desc": "防禦不會降低。",
          "statImmune": [
            "def"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1800102554,
        "x": 1, "y": 0, "z": -1,
        "name": "束縛無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 17010901,
          "name": "束縛無效",
          "desc": "不會陷入束縛狀態。",
          "immune": [
            "trap"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1800102555,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1800102556,
        "x": 0, "y": -1, "z": 1,
        "name": "HP+20",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800102557,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1800102558,
        "x": 2, "y": -1, "z": -1,
        "name": "攻擊+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1800102559,
        "x": 2, "y": 0, "z": -2,
        "name": "力量強化Ｇ：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 19011
      },
      {
        "cell": 1800102560,
        "x": 2, "y": 1, "z": -3,
        "name": "力量強化Ｇ：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19011,
        "effect": {
          "id": 13060202,
          "name": "招式後招式次數回復２",
          "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19011,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19011,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800102561,
        "x": 2, "y": 2, "z": -4,
        "name": "力量強化Ｇ：招式後防禦提升Ｇ１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19011,
        "effect": {
          "id": 18045801,
          "name": "招式後防禦提升Ｇ１",
          "desc": "招式成功時，會提高我方全體拍組的防禦１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19011,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的防禦１階段。"
      },
      {
        "cell": 1800102562,
        "x": 3, "y": 2, "z": -5,
        "name": "力量強化Ｇ：招式後攻擊提升Ｇ１",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "moveId": 19011,
        "effect": {
          "id": 18045701,
          "name": "招式後攻擊提升Ｇ１",
          "desc": "招式成功時，會提高我方全體拍組的攻擊１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19011,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1800102563,
        "x": 4, "y": 2, "z": -6,
        "name": "力量強化Ｇ：招式後賦予物理增強(１)Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19011,
        "effect": {
          "id": 17064309,
          "name": "招式後賦予物理增強(１)Ｇ９",
          "desc": "招式成功時，會提高我方全體拍組的下次物理招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19011,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1800102564,
        "x": 5, "y": 2, "z": -7,
        "name": "力量強化Ｇ：招式後要害率提升Ｇ２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19011,
        "effect": {
          "id": 18043902,
          "name": "招式後要害率提升Ｇ２",
          "desc": "招式成功時，會提高我方全體拍組的擊中要害率２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19011,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的擊中要害率２階段。"
      },
      {
        "cell": 1800102565,
        "x": 3, "y": -1, "z": -2,
        "name": "嬉鬧：學習招式",
        "energy": 0,
        "orbs": 5,
        "kind": "learn",
        "moveId": 583
      },
      {
        "cell": 1800102566,
        "x": 4, "y": -1, "z": -3,
        "name": "嬉鬧：招式後招式計量槽增加２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 583,
        "effect": {
          "id": 12020102,
          "name": "招式後招式計量槽增加２",
          "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 583,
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
        "cell": 1800102567,
        "x": 5, "y": -1, "z": -4,
        "name": "嬉鬧：攻擊時賦予混亂２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 583,
        "effect": {
          "id": 17047402,
          "name": "攻擊時賦予混亂２",
          "desc": "使出招式攻擊成功時，有３０％的機率會讓對手陷入混亂狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 583,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有３０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1800102568,
        "x": 6, "y": -1, "z": -5,
        "name": "嬉鬧：威力+50",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 583,
        "value": 50
      },
      {
        "cell": 1800102569,
        "x": 7, "y": -1, "z": -6,
        "name": "嬉鬧：下降機率提升９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 583,
        "effect": {
          "id": 22010309,
          "name": "下降機率提升９",
          "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。",
          "statDropChanceMultiplier": 10,
          "notes": "下降機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０），這是推測。只提高嬉鬧本身的追加效果：嬉鬧的攻擊−1 10% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800102570,
        "x": 8, "y": -1, "z": -7,
        "name": "嬉鬧：寶可夢出招後下次不消耗計量槽９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 583,
        "effect": {
          "id": 17044109,
          "name": "寶可夢出招後下次不消耗計量槽９",
          "desc": "在寶可夢使出招式時，會讓自己變成下次計量槽消耗０狀態。",
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 583,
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
        "desc": "在寶可夢使出招式時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1800102571,
        "x": 4, "y": 0, "z": -4,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1800102572,
        "x": 5, "y": 0, "z": -5,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1800102573,
        "x": 6, "y": 0, "z": -6,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1800102574,
        "x": 7, "y": 0, "z": -7,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1800102575,
        "x": 8, "y": 0, "z": -8,
        "name": "攻擊+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1800102576,
        "x": 3, "y": -2, "z": -1,
        "name": "意念頭錘：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 428
      },
      {
        "cell": 1800102577,
        "x": 4, "y": -3, "z": -1,
        "name": "意念頭錘：招式後招式計量槽增加２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 428,
        "effect": {
          "id": 12020102,
          "name": "招式後招式計量槽增加２",
          "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 428,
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
        "cell": 1800102578,
        "x": 5, "y": -4, "z": -1,
        "name": "意念頭錘：攻擊時防禦下降２ ",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 428,
        "effect": {
          "id": 18040702,
          "name": "攻擊時防禦下降２ ",
          "desc": "使出招式攻擊成功時，有３０％的機率會降低對手的防禦１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 428,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有３０％的機率會降低對手的防禦１階段。"
      },
      {
        "cell": 1800102579,
        "x": 6, "y": -5, "z": -1,
        "name": "意念頭錘：攻擊時速度下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 428,
        "effect": {
          "id": 18049709,
          "name": "攻擊時速度下降９",
          "desc": "使出招式攻擊成功時，會降低對手的速度１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 428,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1800102580,
        "x": 7, "y": -6, "z": -1,
        "name": "意念頭錘：妨害機率提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 428,
        "effect": {
          "id": 22010201,
          "name": "妨害機率提升１",
          "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。",
          "moveId": 428,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（階級 1 → ×２），意念頭錘的畏縮機率乘上這個倍率；這是推測。同一招有兩格同名格子，兩格都拿時倍率的增加量相加（×３），遊戲內是否疊加沒有資料，這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800102581,
        "x": 8, "y": -7, "z": -1,
        "name": "意念頭錘：妨害機率提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 428,
        "effect": {
          "id": 22010201,
          "name": "妨害機率提升１",
          "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。",
          "moveId": 428,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（階級 1 → ×２），意念頭錘的畏縮機率乘上這個倍率；這是推測。同一招有兩格同名格子，兩格都拿時倍率的增加量相加（×３），遊戲內是否疊加沒有資料，這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800102582,
        "x": 5, "y": -3, "z": -2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1800102583,
        "x": 6, "y": -4, "z": -2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1800102584,
        "x": 7, "y": -5, "z": -2,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1800102585,
        "x": 8, "y": -6, "z": -2,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1800102586,
        "x": 9, "y": -7, "z": -2,
        "name": "攻擊+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1800102587,
        "x": 2, "y": -2, "z": 0,
        "name": "複習防守學科：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 17502
      },
      {
        "cell": 1800102588,
        "x": 2, "y": -3, "z": 1,
        "name": "複習防守學科：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 13060202,
          "name": "招式後招式次數回復２",
          "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17502,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17502,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800102589,
        "x": 3, "y": -4, "z": 1,
        "name": "複習防守學科：招式後防禦提升Ｇ１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 18045801,
          "name": "招式後防禦提升Ｇ１",
          "desc": "招式成功時，會提高我方全體拍組的防禦１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17502,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的防禦１階段。"
      },
      {
        "cell": 1800102590,
        "x": 4, "y": -5, "z": 1,
        "name": "複習防守學科：招式後特防提升Ｇ１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 18048701,
          "name": "招式後特防提升Ｇ１",
          "desc": "招式成功時，會提高我方全體拍組的特防１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 17502,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特防１階段。"
      },
      {
        "cell": 1800102591,
        "x": 5, "y": -6, "z": 1,
        "name": "複習防守學科：招式後附帶回復９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 17042609,
          "name": "招式後附帶回復９",
          "desc": "招式成功時，會讓自己變成附帶回復狀態。",
          "notes": "附帶回復的持續 HP 效果不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1800102592,
        "x": 6, "y": -7, "z": 1,
        "name": "複習防守學科：首次訓練家招式後計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 15013601,
          "name": "首次訓練家招式後計數加速１",
          "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
              "moveId": 17502,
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
        "cell": 1800102593,
        "x": -2, "y": 1, "z": 1,
        "name": "特攻+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1800102594,
        "x": -2, "y": 2, "z": 0,
        "name": "傷藥：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 19000
      },
      {
        "cell": 1800102595,
        "x": -2, "y": 3, "z": -1,
        "name": "傷藥：我方中招後解除異常狀態９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 17030909,
          "name": "我方中招後解除異常狀態９",
          "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會解除受到該招式效果影響的我方拍組的異常狀態。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "cure",
                  "who": "allyTarget",
                  "kinds": [
                    "paralysis",
                    "poison",
                    "toxic",
                    "burn",
                    "sleep",
                    "freeze"
                  ]
                }
              ]
            }
          ],
          "notes": "傷藥成功時解除受到回復的我方拍組的異常狀態；道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會解除受到該招式效果影響的我方拍組的異常狀態。"
      },
      {
        "cell": 1800102596,
        "x": -2, "y": 4, "z": -2,
        "name": "傷藥：我方中招後特防提升２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 18116402,
          "name": "我方中招後特防提升２",
          "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的特防２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "stat",
                  "who": "allyTarget",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "對象是傷藥選定的我方拍組（allyTarget；沒指定時引擎給自己）。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的特防２階段。"
      },
      {
        "cell": 1800102597,
        "x": -3, "y": 5, "z": -2,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "name": "ＨＰ回復招式回復量增加１",
          "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。",
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800102598,
        "x": -4, "y": 6, "z": -2,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "name": "ＨＰ回復招式回復量增加１",
          "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。",
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800102599,
        "x": -5, "y": 7, "z": -2,
        "name": "傷藥：招式後招式次數回復３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060203,
          "name": "招式後招式次數回復３",
          "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800102600,
        "x": -3, "y": 2, "z": 1,
        "name": "巨聲：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 304
      },
      {
        "cell": 1800102601,
        "x": -4, "y": 3, "z": 1,
        "name": "巨聲：寶可夢出招後防禦↑９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 304,
        "effect": {
          "id": 18040809,
          "name": "寶可夢出招後防禦↑９",
          "desc": "在寶可夢使出招式時，會提高自己的防禦１階段。",
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 304,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的防禦１階段。"
      },
      {
        "cell": 1800102602,
        "x": -5, "y": 4, "z": 1,
        "name": "巨聲：攻擊時特攻下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 304,
        "effect": {
          "id": 18105909,
          "name": "攻擊時特攻下降９",
          "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 304,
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
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1800102603,
        "x": -6, "y": 5, "z": 1,
        "name": "巨聲：威力+50",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 304,
        "value": 50
      },
      {
        "cell": 1800102604,
        "x": -7, "y": 6, "z": 1,
        "name": "巨聲：攻擊時攻擊２↓９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 304,
        "effect": {
          "id": 18121609,
          "name": "攻擊時攻擊２↓９",
          "desc": "使出招式攻擊成功時，會降低對手的攻擊２階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 304,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊２階段。"
      },
      {
        "cell": 1800102605,
        "x": -8, "y": 7, "z": 1,
        "name": "巨聲：命中時招式計量槽增加９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 304,
        "effect": {
          "id": 12021909,
          "name": "命中時招式計量槽增加９",
          "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 304,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "巨聲沒有連續攻擊效果，每次行動只算 1 條。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800102606,
        "x": -4, "y": 4, "z": 0,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1800102607,
        "x": -5, "y": 5, "z": 0,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1800102608,
        "x": -6, "y": 6, "z": 0,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1800102609,
        "x": -7, "y": 7, "z": 0,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1800102610,
        "x": -8, "y": 8, "z": 0,
        "name": "特攻+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1800102611,
        "x": -3, "y": 1, "z": 2,
        "name": "泥巴射擊：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 341
      },
      {
        "cell": 1800102612,
        "x": -4, "y": 1, "z": 3,
        "name": "泥巴射擊：招式後招式計量槽增加２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 341,
        "effect": {
          "id": 12020102,
          "name": "招式後招式計量槽增加２",
          "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 341,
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
        "cell": 1800102613,
        "x": -5, "y": 1, "z": 4,
        "name": "泥巴射擊：攻擊時速度下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 341,
        "effect": {
          "id": 18049709,
          "name": "攻擊時速度下降９",
          "desc": "使出招式攻擊成功時，會降低對手的速度１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 341,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1800102614,
        "x": -6, "y": 1, "z": 5,
        "name": "泥巴射擊：威力+50",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 341,
        "value": 50
      },
      {
        "cell": 1800102615,
        "x": -7, "y": 1, "z": 6,
        "name": "泥巴射擊：攻擊時命中率下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 341,
        "effect": {
          "id": 18049109,
          "name": "攻擊時命中率下降９",
          "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 341,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。"
      },
      {
        "cell": 1800102616,
        "x": -8, "y": 1, "z": 7,
        "name": "泥巴射擊：攻擊時特防下降２階段９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 341,
        "effect": {
          "id": 18118509,
          "name": "攻擊時特防下降２階段９",
          "desc": "使出招式攻擊成功時，會降低對手的特防２階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 341,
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
        "cell": 1800102617,
        "x": -5, "y": 2, "z": 3,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1800102618,
        "x": -6, "y": 2, "z": 4,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1800102619,
        "x": -7, "y": 2, "z": 5,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1800102620,
        "x": -8, "y": 2, "z": 6,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1800102621,
        "x": -9, "y": 2, "z": 7,
        "name": "特攻+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1800102622,
        "x": -2, "y": 0, "z": 2,
        "name": "複習輔助學科：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 17503
      },
      {
        "cell": 1800102623,
        "x": -2, "y": -1, "z": 3,
        "name": "複習輔助學科：招式後特攻提升Ｇ１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17503,
        "effect": {
          "id": 18048601,
          "name": "招式後特攻提升Ｇ１",
          "desc": "招式成功時，會提高我方全體拍組的特攻１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17503,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1800102624,
        "x": -3, "y": -1, "z": 4,
        "name": "複習輔助學科：招式後速度提升Ｇ１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17503,
        "effect": {
          "id": 18044101,
          "name": "招式後速度提升Ｇ１",
          "desc": "招式成功時，會提高我方全體拍組的速度１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17503,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1800102625,
        "x": -4, "y": -1, "z": 5,
        "name": "複習輔助學科：招式後攻擊提升Ｇ１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17503,
        "effect": {
          "id": 18045701,
          "name": "招式後攻擊提升Ｇ１",
          "desc": "招式成功時，會提高我方全體拍組的攻擊１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17503,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1800102626,
        "x": -5, "y": -1, "z": 6,
        "name": "複習輔助學科：招式後特防提升Ｇ２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17503,
        "effect": {
          "id": 18048702,
          "name": "招式後特防提升Ｇ２",
          "desc": "招式成功時，會提高我方全體拍組的特防２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17503,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特防２階段。"
      },
      {
        "cell": 1800102627,
        "x": -6, "y": -1, "z": 7,
        "name": "複習輔助學科：訓練家出招後賦予物理／特殊增強(１)Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17503,
        "effect": {
          "id": 17077209,
          "name": "訓練家出招後賦予物理／特殊增強(１)Ｇ９",
          "desc": "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17503,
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
        "desc": "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800102628,
        "x": 0, "y": 2, "z": -2,
        "name": "撞擊：招式後招式計量槽增加４",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 33,
        "effect": {
          "id": 12020104,
          "name": "招式後招式計量槽增加４",
          "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 33,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800102629,
        "x": 0, "y": 3, "z": -3,
        "name": "首次上場時速度提升Ｇ１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 18101101,
          "name": "首次上場時速度提升Ｇ１",
          "desc": "首次上場時，會提高我方全體拍組的速度１階段。",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1800102630,
        "x": 0, "y": 4, "z": -4,
        "name": "撞擊：對手中招後賦予混亂４",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 33,
        "effect": {
          "id": 17040704,
          "name": "對手中招後賦予混亂４",
          "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 33,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1800102631,
        "x": 0, "y": 5, "z": -5,
        "name": "上場時攻擊下降Ｇ２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 18040102,
          "name": "上場時攻擊下降Ｇ２",
          "desc": "上場時，會降低對手全體拍組的攻擊２階段。",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的攻擊２階段。"
      },
      {
        "cell": 1800102632,
        "x": 0, "y": 6, "z": -6,
        "name": "鬥陣時ＨＰ回復１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "name": "鬥陣時ＨＰ回復１",
          "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。",
          "notes": "鬥陣時每次行動後回復自己的ＨＰ不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1800102633,
        "x": 0, "y": 7, "z": -7,
        "name": "首次危機時ＨＰ回復４",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 11010104,
          "name": "首次危機時ＨＰ回復４",
          "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。",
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
        "cell": 1800102634,
        "x": 0, "y": 8, "z": -8,
        "name": "撞擊：攻擊時賦予畏縮３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 33,
        "effect": {
          "id": 17041303,
          "name": "攻擊時賦予畏縮３",
          "desc": "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 33,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1800102635,
        "x": 0, "y": 9, "z": -9,
        "name": "帕底亞鬥陣（防禦）時拍組招式↑Ｇ４",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 16018604,
          "name": "帕底亞鬥陣（防禦）時拍組招式↑Ｇ４",
          "desc": "當我方場地為帕底亞鬥陣（防禦）時，會提高我方全體拍組的拍組招式的威力。",
          "power": [
            {
              "scope": "sync",
              "value": 0.4,
              "cond": {
                "k": "circle",
                "key": "paldea_def"
              },
              "who": "allies"
            }
          ],
          "notes": "等級 4 → 場地為帕底亞鬥陣（防禦）時我方全體拍組的拍組招式威力 +40%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當我方場地為帕底亞鬥陣（防禦）時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1800102636,
        "x": 0, "y": 10, "z": -10,
        "name": "超自然研究社的社長",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 99029101,
          "name": "超自然研究社的社長",
          "desc": "首次上場時，會讓我方場地變成帕底亞鬥陣（防禦）。我方場地變成帕底亞鬥陣（防禦）的瞬間在場上時，會延長帕底亞鬥陣（防禦）的持續時間。",
          "triggers": [
            {
              "on": "battleStart",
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
          ],
          "extends": [
            {
              "field": "circle",
              "key": "paldea_def",
              "sec": 50
            }
          ],
          "notes": "PassiveSkillChild：19057801 首次上場時場地變成帕底亞鬥陣（防禦）、19051105 帕底亞鬥陣（防禦）時間延長５（延長 5 ＝ 50 秒）。"
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成帕底亞鬥陣（防禦）。我方場地變成帕底亞鬥陣（防禦）的瞬間在場上時，會延長帕底亞鬥陣（防禦）的持續時間。"
      },
      {
        "cell": 1800102637,
        "x": 1, "y": 4, "z": -5,
        "name": "解除異常狀態",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "name": "解除異常狀態",
          "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。",
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1800102638,
        "x": 2, "y": 4, "z": -6,
        "name": "減輕物理傷害２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 13020102,
          "name": "減輕物理傷害２",
          "desc": "可減輕受到物理招式攻擊時的傷害。",
          "notes": "減輕受到物理招式攻擊時的傷害（等級 2，遊戲資料沒有倍率數字）：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1800102639,
        "x": 3, "y": 4, "z": -7,
        "name": "探尋帕希歐神秘現象之一般衝擊：威力+25",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 119200,
        "value": 25
      },
      {
        "cell": 1800102640,
        "x": 3, "y": 5, "z": -8,
        "name": "首次上場時減輕場地物理傷害",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19024001,
          "name": "首次上場時減輕場地物理傷害",
          "desc": "首次上場時，會讓我方場地變成減輕物理傷害狀態。",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "reductionField",
                  "cat": "phys"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成減輕物理傷害狀態。"
      },
      {
        "cell": 1800102641,
        "x": 4, "y": 4, "z": -8,
        "name": "全種類下降無效",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 18020901,
          "name": "全種類下降無效",
          "desc": "所有的能力都不會降低。",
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
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1800102642,
        "x": 3, "y": 6, "z": -9,
        "name": "首次訓練家招式後場地變成帕底亞鬥陣（防禦）",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19056101,
          "name": "首次訓練家招式後場地變成帕底亞鬥陣（防禦）",
          "desc": "在訓練家首次使出招式時，會讓我方場地變成帕底亞鬥陣（防禦）。",
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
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
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會讓我方場地變成帕底亞鬥陣（防禦）。"
      },
      {
        "cell": 1800102643,
        "x": 5, "y": 4, "z": -9,
        "name": "撞擊：攻擊時ＨＰ回復Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 33,
        "effect": {
          "id": 11011009,
          "name": "攻擊時ＨＰ回復Ｇ９",
          "desc": "使出招式攻擊成功時，會回復我方全體拍組的ＨＰ。",
          "notes": "使出招式攻擊成功時回復我方全體拍組的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "使出招式攻擊成功時，會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1800102644,
        "x": -1, "y": 5, "z": -4,
        "name": "解除妨害狀態",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "name": "解除妨害狀態",
          "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。",
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1800102645,
        "x": -2, "y": 6, "z": -4,
        "name": "減輕特殊傷害２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 13020502,
          "name": "減輕特殊傷害２",
          "desc": "可減輕受到特殊招式攻擊時的傷害。",
          "notes": "減輕受到特殊招式攻擊時的傷害（等級 2，遊戲資料沒有倍率數字）：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到特殊招式攻擊時的傷害。"
      },
      {
        "cell": 1800102646,
        "x": -3, "y": 7, "z": -4,
        "name": "探尋帕希歐神秘現象之一般衝擊：威力+25",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 119200,
        "value": 25
      },
      {
        "cell": 1800102647,
        "x": -3, "y": 8, "z": -5,
        "name": "首次上場時減輕場地特殊傷害",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19025601,
          "name": "首次上場時減輕場地特殊傷害",
          "desc": "首次上場時，會讓我方場地變成減輕特殊傷害狀態。",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "reductionField",
                  "cat": "spec"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成減輕特殊傷害狀態。"
      },
      {
        "cell": 1800102648,
        "x": -4, "y": 8, "z": -4,
        "name": "擊中要害無效",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "name": "擊中要害無效",
          "desc": "對手的攻擊不會擊中要害。",
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1800102649,
        "x": -3, "y": 9, "z": -6,
        "name": "首次上場時挺住Ｇ",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17061101,
          "name": "首次上場時挺住Ｇ",
          "desc": "首次上場時，會讓我方全體拍組變成挺住狀態。",
          "notes": "首次上場時讓我方全體變成挺住狀態，引擎不模擬挺住，未編碼。"
        },
        "encoded": false,
        "desc": "首次上場時，會讓我方全體拍組變成挺住狀態。"
      },
      {
        "cell": 1800102650,
        "x": -5, "y": 9, "z": -4,
        "name": "撞擊：首次攻擊時一般屬性抵抗↓",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 33,
        "effect": {
          "id": 17082901,
          "name": "首次攻擊時一般屬性抵抗↓",
          "desc": "首次使出招式攻擊成功時，會降低對手的一般屬性抵抗１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 33,
              "firstMoveUse": true,
              "do": [
                {
                  "op": "rebuff",
                  "who": "target",
                  "type": "normal",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會降低對手的一般屬性抵抗１階段。"
      },
      {
        "cell": 1800102651,
        "x": 0, "y": -2, "z": 2,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800102652,
        "x": 0, "y": -3, "z": 3,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800102653,
        "x": 0, "y": -4, "z": 4,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800102654,
        "x": 0, "y": -5, "z": 5,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800102655,
        "x": 0, "y": -6, "z": 6,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1800102656,
        "x": -1, "y": -6, "z": 7,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1800102657,
        "x": 1, "y": -7, "z": 6,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1800102658,
        "x": 0, "y": -7, "z": 7,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1800102659,
        "x": -1, "y": -7, "z": 8,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1800102660,
        "x": 1, "y": -8, "z": 7,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1800102661,
        "x": 0, "y": -8, "z": 8,
        "name": "HP+80",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 80
      },
      {
        "cell": 1800102662,
        "x": 1, "y": -4, "z": 3,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102663,
        "x": 2, "y": -5, "z": 3,
        "name": "防禦+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800102664,
        "x": 3, "y": -6, "z": 3,
        "name": "防禦+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800102665,
        "x": 3, "y": -7, "z": 4,
        "name": "防禦+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1800102666,
        "x": 4, "y": -7, "z": 3,
        "name": "防禦+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1800102667,
        "x": 3, "y": -8, "z": 5,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1800102668,
        "x": 4, "y": -8, "z": 4,
        "name": "防禦+25",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 25
      },
      {
        "cell": 1800102669,
        "x": 5, "y": -8, "z": 3,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1800102670,
        "x": -1, "y": -3, "z": 4,
        "name": "特防+5",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102671,
        "x": -2, "y": -3, "z": 5,
        "name": "特防+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1800102672,
        "x": -3, "y": -3, "z": 6,
        "name": "特防+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1800102673,
        "x": -3, "y": -4, "z": 7,
        "name": "特防+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1800102674,
        "x": -4, "y": -3, "z": 7,
        "name": "特防+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1800102675,
        "x": -3, "y": -5, "z": 8,
        "name": "特防+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1800102676,
        "x": -4, "y": -4, "z": 8,
        "name": "特防+25",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 25
      },
      {
        "cell": 1800102677,
        "x": -5, "y": -3, "z": 8,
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
      "學院集訓拍組：Trainer 表只填 move1（固有招式），沒有被動技能（passive1–5 全 0）、沒有專屬幸運技能（PotentialItem 沒有這個 trainerId）、沒有超級進化／極巨化／太晶化／超覺醒（MonsterVariation 和 TrainerSpecialAwaking 都沒有這組的資料列），所以 max 和 saPassive 為空。其他招式、被動都來自石盤：學習招式 8 格、附在招式上的被動、獨立被動。",
      "可裝備招式數：遊戲表沒有直接寫。學院拍組只填 move1，石盤可學 8 招；引擎一律帶 4 招。固有招式沒有對應的「學習招式」格子，能不能卸下表裡查不到。defaultMoves 是推測的預設配招（沒有實際配招資料）。",
      "Move 表 user=Pokemon、u3=2 的招式（和訓練家招式、傷藥等道具同一類）編成 group \"item\"，user=Trainer 的複習學科招式編成 group \"trainer\"；兩者不耗計量槽，石盤上掛在它們身上的「招式後…」依規則用 afterTrainer 加 moveId。",
      "石盤上同一招式有兩格同名被動時兩格都編碼，同時開放會疊加兩次（遊戲內是否疊加沒有資料，沿用既有拍組檔的做法）。有機率的效果（例如 30%）依引擎「有機率的追加效果」設定，預設當作沒發生；說明沒有寫倍率的「機率提升」類格子沿用既有檔的「階級＋1」約定，是推測。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1），不是招式等級條件（type 6/7），所以沒有 moveLevel；能量消耗都是 0，只有 8 格需要滴晶（5）。",
      "主題技能：TeamSkillEffect 40010001 是最大 HP、4002xxxx 是屬性攻擊／特攻（只在使出該屬性攻擊時加）、40030001 是攻擊／特攻，已依各組自己的數值（等級 4）填入 hp 和 atk，和 PoMaTools 的 themes 數值一致。",
      "名稱：trainer_verbose_name 沒有這組（10286000001）的列，name 用 trainer_name 的「小春」，short 加上「（學院）」以和 10286000000（小春＆密勒頓）的 short 區分。",
      "拍組分類 academy（Trainer exclusivity 1、scoutMethod 5；PoMaTools meta.exclusivity 997），體系 輔助型（role 3 → tech）。Trainer 表沒有 EX 欄位；EX 體系 exRole 取 PoMaTools 的 meta.exRole 2（support，hasEX true）。首次推出日期 2025-04-15 取自 PoMaTools 的 _startDate（2025-04-15T06:00:00Z）。",
      "複習輔助學科（17503）的說明在 lsd 是模板，數值取自 MoveAndPassiveSkillDigit：防禦 +2、速度 +1（提高我方全體拍組），已編碼。",
      "傷藥：我方中招後特防提升２ 用 allyTarget（傷藥選定的隊友）編碼；回復量增加、減輕傷害、挺住、HP 回復等不影響輸出的格子只寫 notes，encoded 為 false。我方中招後解除異常狀態用引擎的 cure 表示。",
      "帕底亞鬥陣（防禦）時拍組招式↑Ｇ４：遊戲資料沒有倍率數字，依通用規則等級 × 10% 取 +40%（我方全體的拍組招式，場地為帕底亞鬥陣（防禦）時）。超自然研究社的社長（99029101）由 PassiveSkillChild 拆成 19057801（首次上場時場地變成帕底亞鬥陣（防禦））和 19051105（時間延長５＝50 秒）。",
      "首次攻擊時一般屬性抵抗↓（17082901）：撞擊本身是一般屬性，降低的是對手的一般屬性抵抗，以 rebuff n −1 編碼並限定撞擊首次使出。",
      "嬉鬧的「下降機率提升９」依「等級＋1」約定編成 ×１０（嬉鬧降攻擊 10% → 100%），是推測；意念頭錘的「妨害機率提升１」有兩格同名，兩格都拿時倍率的增加量相加（×３），遊戲內是否疊加沒有資料，是推測。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
