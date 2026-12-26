/* 小勝（學院）＆武道熊師（一擊流） — 來源：brybry 2.75 遊戲資料表（trainerId 10242410000）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10242410000",
    "releaseDate": "2026-11-12",
    "name": "小勝（學院）＆武道熊師（一擊流）",
    "short": "小勝（一擊流）",
    "mon": "武道熊師",
    "type": "dark",
    "weak": "flying",
    "role": "strikeP",
    "rarity": 5,
    "category": "academy",
    "exRole": "support",
    "tags": [
      "惡",
      "伽勒爾",
      "主角",
      "伽勒爾的冒險",
      "帕希歐學院"
    ],
    "themeSkills": [
      {"tag": "惡", "type": "dark", "atk": 30},
      {"tag": "伽勒爾", "atk": 8},
      {"tag": "主角", "atk": 8},
      {"tag": "伽勒爾的冒險", "atk": 9},
      {"tag": "帕希歐學院", "atk": 9}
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
        "id": 817,
        "name": "暗冥強擊",
        "desc": "除了特定情況之外，只要攻擊命中就必定會擊中要害。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 120,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "alwaysCrit": true
      }
    ],
    "learnable": [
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
        "id": 249,
        "name": "碎岩",
        "desc": "有５０％的機率會降低對手的防禦１階段。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 46,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 0.5
          }
        ],
        "notes": "50% 降低防禦，依「有機率的追加效果」設定（預設當作沒發生）。",
        "anim": 3.55,
        "animTotal": 5.6
      },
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
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1
          }
        ]
      },
      {
        "id": 17504,
        "name": "複習進攻學科",
        "desc": "提高自己的攻擊和特攻２階段。",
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
            "stat": "spa",
            "n": 2
          }
        ]
      },
      {
        "id": 19160,
        "name": "絕佳強化",
        "desc": "讓我方變成下次效果絕佳威力提升狀態。",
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
            "op": "seNext",
            "who": "allyTarget"
          }
        ],
        "notes": "對象是我方１對拍組（Move.target AllySingle）；出招時用 allyTarget 指定隊友，沒指定時引擎給自己。",
        "anim": 0.94,
        "animTotal": 5.6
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
        "onUse": [
          {
            "op": "note",
            "text": "自己變成下次傷害防禦狀態"
          }
        ],
        "notes": "下次傷害防禦狀態不影響我方輸出，只記錄。"
      },
      {
        "id": 399,
        "name": "惡之波動",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dark",
        "cat": "spec",
        "power": 95,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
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
      }
    ],
    "defaultMoves": [
      249,
      19050,
      19160,
      817
    ],
    "sync": {
      "id": 130800,
      "name": "一擊必殺的精髓之惡之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dark",
      "cat": "phys",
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
        "cell": 1024241000,
        "x": -1, "y": 1, "z": 0,
        "name": "特攻下降無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": null,
          "statImmune": [
            "spa"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1024241001,
        "x": 0, "y": 1, "z": -1,
        "name": "畏縮無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": null,
          "immune": [
            "flinch"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1024241002,
        "x": 1, "y": 0, "z": -1,
        "name": "攻擊下降無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": null,
          "statImmune": [
            "atk"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1024241003,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1024241004,
        "x": 0, "y": -1, "z": 1,
        "name": "HP+20",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1024241005,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1024241006,
        "x": 2, "y": -1, "z": -1,
        "name": "攻擊+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1024241007,
        "x": 2, "y": 0, "z": -2,
        "name": "速度強化：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 19050
      },
      {
        "cell": 1024241008,
        "x": 2, "y": 1, "z": -3,
        "name": "速度強化：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19050,
        "effect": {
          "id": null,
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
          "notes": "30% 機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024241009,
        "x": 2, "y": 2, "z": -4,
        "name": "速度強化：招式後閃避率提升２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19050,
        "effect": {
          "id": 18046802,
          "name": "招式後閃避率提升2",
          "desc": "招式成功時，會提高自己的閃避率２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19050,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的閃避率２階段。"
      },
      {
        "cell": 1024241010,
        "x": 3, "y": 2, "z": -5,
        "name": "速度強化：招式後速度提升２",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "moveId": 19050,
        "effect": {
          "id": 18046202,
          "name": "招式後速度提升2",
          "desc": "招式成功時，會提高自己的速度２階段。",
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
        "cell": 1024241011,
        "x": 4, "y": 2, "z": -6,
        "name": "速度強化：首次招式後計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19050,
        "effect": {
          "id": 15012401,
          "name": "首次招式後計數加速1",
          "desc": "首次招式成功時，會讓發動拍組招式所需的行動數減少１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19050,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ],
              "first": true
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024241012,
        "x": 5, "y": 2, "z": -7,
        "name": "速度強化：首次招式後計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19050,
        "effect": {
          "id": 15012401,
          "name": "首次招式後計數加速1",
          "desc": "首次招式成功時，會讓發動拍組招式所需的行動數減少１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19050,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ],
              "first": true
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024241013,
        "x": 3, "y": -1, "z": -2,
        "name": "碎岩：學習招式",
        "energy": 0,
        "orbs": 5,
        "kind": "learn",
        "moveId": 249
      },
      {
        "cell": 1024241014,
        "x": 4, "y": -1, "z": -3,
        "name": "碎岩：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 249,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 249,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024241015,
        "x": 5, "y": -1, "z": -4,
        "name": "碎岩：攻擊時防禦下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 249,
        "effect": {
          "id": 18040709,
          "name": "攻擊時防禦下降９",
          "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 249,
              "do": [
                {
                  "op": "stat",
                  "who": "target",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1024241016,
        "x": 6, "y": -1, "z": -5,
        "name": "碎岩：威力+50",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 249,
        "value": 50
      },
      {
        "cell": 1024241017,
        "x": 7, "y": -1, "z": -6,
        "name": "碎岩：攻擊時防禦下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 249,
        "effect": {
          "id": 18040709,
          "name": "攻擊時防禦下降９",
          "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 249,
              "do": [
                {
                  "op": "stat",
                  "who": "target",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1024241018,
        "x": 8, "y": -1, "z": -7,
        "name": "碎岩：攻擊時賦予畏縮９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 249,
        "effect": {
          "id": 17041309,
          "name": "攻擊時賦予畏縮９",
          "desc": "使出招式攻擊成功時，會讓對手陷入畏縮狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 249,
              "do": [
                {
                  "op": "status",
                  "who": "target",
                  "kind": "flinch"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1024241019,
        "x": 4, "y": 0, "z": -4,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1024241020,
        "x": 5, "y": 0, "z": -5,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1024241021,
        "x": 6, "y": 0, "z": -6,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1024241022,
        "x": 7, "y": 0, "z": -7,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1024241023,
        "x": 8, "y": 0, "z": -8,
        "name": "攻擊+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1024241024,
        "x": 3, "y": -2, "z": -1,
        "name": "近身戰：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 370
      },
      {
        "cell": 1024241025,
        "x": 4, "y": -3, "z": -1,
        "name": "近身戰：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 370,
        "effect": {
          "id": null,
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
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024241026,
        "x": 5, "y": -4, "z": -1,
        "name": "近身戰：攻擊時賦予畏縮３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 370,
        "effect": {
          "id": 17041303,
          "name": "攻擊時賦予畏縮３",
          "desc": "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 370,
              "do": [
                {
                  "op": "status",
                  "who": "target",
                  "kind": "flinch",
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1024241027,
        "x": 6, "y": -5, "z": -1,
        "name": "近身戰：威力+100",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 370,
        "value": 100
      },
      {
        "cell": 1024241028,
        "x": 7, "y": -6, "z": -1,
        "name": "近身戰：招式後解除能力下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 370,
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 370,
              "do": [
                {
                  "op": "clearDrops"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己被降低的能力回到初始狀態。"
      },
      {
        "cell": 1024241029,
        "x": 8, "y": -7, "z": -1,
        "name": "近身戰：效果絕佳時威力提升５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 370,
        "effect": {
          "id": 13010405,
          "name": "效果絕佳時威力提升５",
          "desc": "當效果絕佳時，會提高該招式的威力。",
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "superEffective",
              "moveId": 370
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1024241030,
        "x": 5, "y": -3, "z": -2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1024241031,
        "x": 6, "y": -4, "z": -2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1024241032,
        "x": 7, "y": -5, "z": -2,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1024241033,
        "x": 8, "y": -6, "z": -2,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1024241034,
        "x": 9, "y": -7, "z": -2,
        "name": "攻擊+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1024241035,
        "x": 2, "y": -2, "z": 0,
        "name": "複習進攻學科：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 17504
      },
      {
        "cell": 1024241036,
        "x": 2, "y": -3, "z": 1,
        "name": "複習進攻學科：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17504,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17504,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024241037,
        "x": 3, "y": -4, "z": 1,
        "name": "複習進攻學科：招式後要害率提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 18094401,
          "name": "招式後要害率提升1",
          "desc": "招式成功時，會提高自己的擊中要害率１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17504,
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
        "cell": 1024241038,
        "x": 4, "y": -5, "z": 1,
        "name": "複習進攻學科：招式後攻擊特攻提升２階段９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 18113009,
          "name": "招式後攻擊特攻提升２階段9",
          "desc": "招式成功時，會提高自己的攻擊和特攻２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17504,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊和特攻２階段。"
      },
      {
        "cell": 1024241039,
        "x": 5, "y": -6, "z": 1,
        "name": "複習進攻學科：招式後要害率提升２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 18094402,
          "name": "招式後要害率提升2",
          "desc": "招式成功時，會提高自己的擊中要害率２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17504,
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
        "cell": 1024241040,
        "x": 6, "y": -7, "z": 1,
        "name": "複習進攻學科：招式後賦予物理／特殊增強(２)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 17083009,
          "name": "招式後賦予物理／特殊增強(２)9",
          "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17504,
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
        "cell": 1024241041,
        "x": -2, "y": 1, "z": 1,
        "name": "特攻+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1024241042,
        "x": -2, "y": 2, "z": 0,
        "name": "絕佳強化：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 19160
      },
      {
        "cell": 1024241043,
        "x": -2, "y": 3, "z": -1,
        "name": "絕佳強化：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19160,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024241044,
        "x": -2, "y": 4, "z": -2,
        "name": "絕佳強化：我方中招後賦予物理／特殊增強(１)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17070409,
          "name": "我方中招後賦予物理／特殊增強(１)9",
          "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會分別提高受到該招式效果影響的我方拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "phys",
                  "n": 1
                },
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會分別提高受到該招式效果影響的我方拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1024241045,
        "x": -3, "y": 5, "z": -2,
        "name": "絕佳強化：我方中招後下次不消耗計量槽９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17092409,
          "name": "我方中招後下次不消耗計量槽9",
          "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會讓受到該招式效果影響的我方拍組變成下次計量槽消耗０狀態。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "freeNext",
                  "who": "allyTarget"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會讓受到該招式效果影響的我方拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1024241046,
        "x": -4, "y": 6, "z": -2,
        "name": "絕佳強化：我方中招後賦予拍組招式增強(４)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17078509,
          "name": "我方中招後賦予拍組招式增強(４)9",
          "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次拍組招式威力增強４階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "sync",
                  "n": 4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次拍組招式威力增強４階段。"
      },
      {
        "cell": 1024241047,
        "x": -5, "y": 7, "z": -2,
        "name": "絕佳強化：我方中招後賦予物理／特殊增強(２)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17099409,
          "name": "我方中招後賦予物理／特殊增強(２)9",
          "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會分別提高受到該招式效果影響的我方拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "phys",
                  "n": 2
                },
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會分別提高受到該招式效果影響的我方拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1024241048,
        "x": -3, "y": 2, "z": 1,
        "name": "守住：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 182
      },
      {
        "cell": 1024241049,
        "x": -4, "y": 3, "z": 1,
        "name": "守住：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": null,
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
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024241050,
        "x": -5, "y": 4, "z": 1,
        "name": "守住：招式後攻擊特攻提升Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 18112009,
          "name": "招式後攻擊特攻提升Ｇ9",
          "desc": "招式成功時，會提高我方全體拍組的攻擊和特攻１階段。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                },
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
        "desc": "招式成功時，會提高我方全體拍組的攻擊和特攻１階段。"
      },
      {
        "cell": 1024241051,
        "x": -6, "y": 5, "z": 1,
        "name": "守住：出招後防禦特防提升Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 18112809,
          "name": "出招後防禦特防提升Ｇ9",
          "desc": "招式成功時，會提高我方全體拍組的防禦和特防１階段。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                },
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
        "desc": "招式成功時，會提高我方全體拍組的防禦和特防１階段。"
      },
      {
        "cell": 1024241052,
        "x": -7, "y": 6, "z": 1,
        "name": "守住：招式後賦予物理／特殊增強(２)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 17083009,
          "name": "招式後賦予物理／特殊增強(２)9",
          "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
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
        "cell": 1024241053,
        "x": -8, "y": 7, "z": 1,
        "name": "守住：首次招式後計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 15012401,
          "name": "首次招式後計數加速1",
          "desc": "首次招式成功時，會讓發動拍組招式所需的行動數減少１次。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ],
              "first": true
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024241054,
        "x": -4, "y": 4, "z": 0,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1024241055,
        "x": -5, "y": 5, "z": 0,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1024241056,
        "x": -6, "y": 6, "z": 0,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1024241057,
        "x": -7, "y": 7, "z": 0,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1024241058,
        "x": -8, "y": 8, "z": 0,
        "name": "特攻+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1024241059,
        "x": -3, "y": 1, "z": 2,
        "name": "惡之波動：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 399
      },
      {
        "cell": 1024241060,
        "x": -4, "y": 1, "z": 3,
        "name": "惡之波動：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 399,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024241061,
        "x": -5, "y": 1, "z": 4,
        "name": "惡之波動：對手中招後特防下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": 18099209,
          "name": "對手中招後特防下降９",
          "desc": "當以對手為對象的招式成功時，會降低對手的特防１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 399,
              "do": [
                {
                  "op": "stat",
                  "who": "target",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1024241062,
        "x": -6, "y": 1, "z": 5,
        "name": "惡之波動：威力+50",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 399,
        "value": 50
      },
      {
        "cell": 1024241063,
        "x": -7, "y": 1, "z": 6,
        "name": "惡之波動：妨害機率提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": 22010201,
          "name": "妨害機率提升１",
          "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。",
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍。只提高惡之波動本身的追加效果：惡之波動的畏縮 20% → 40%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1024241064,
        "x": -8, "y": 1, "z": 7,
        "name": "惡之波動：攻擊時下次不消耗計量槽９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": 17044809,
          "name": "攻擊時下次不消耗計量槽９",
          "desc": "使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 399,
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
        "desc": "使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1024241065,
        "x": -5, "y": 2, "z": 3,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1024241066,
        "x": -6, "y": 2, "z": 4,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1024241067,
        "x": -7, "y": 2, "z": 5,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1024241068,
        "x": -8, "y": 2, "z": 6,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1024241069,
        "x": -9, "y": 2, "z": 7,
        "name": "特攻+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1024241070,
        "x": -2, "y": 0, "z": 2,
        "name": "複習防守學科：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 17502
      },
      {
        "cell": 1024241071,
        "x": -2, "y": -1, "z": 3,
        "name": "複習防守學科：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": null,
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
          "notes": "30% 機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024241072,
        "x": -3, "y": -1, "z": 4,
        "name": "複習防守學科：招式後速度提升２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 18046202,
          "name": "招式後速度提升2",
          "desc": "招式成功時，會提高自己的速度２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17502,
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
        "cell": 1024241073,
        "x": -4, "y": -1, "z": 5,
        "name": "複習防守學科：訓練家出招後防禦特防提升２階段９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 18102709,
          "name": "訓練家出招後防禦特防提升２階段9",
          "desc": "在訓練家使出招式時，會提高自己的防禦和特防２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17502,
              "do": [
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
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的防禦和特防２階段。"
      },
      {
        "cell": 1024241074,
        "x": -5, "y": -1, "z": 6,
        "name": "複習防守學科：招式後附帶回復９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": null,
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。",
        "notes": "附帶回復狀態：引擎沒有這個狀態，未編碼。"
      },
      {
        "cell": 1024241075,
        "x": -6, "y": -1, "z": 7,
        "name": "複習防守學科：招式後挺住９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": null,
        "encoded": false,
        "desc": "招式成功時，會讓自己變成挺住狀態。",
        "notes": "挺住狀態：引擎不計我方受到的傷害，未編碼。"
      },
      {
        "cell": 1024241076,
        "x": 0, "y": 2, "z": -2,
        "name": "暗冥強擊：招式後招式計量槽２↑９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 817,
        "effect": {
          "id": 18117209,
          "name": "招式後招式計量槽２↑９",
          "desc": "招式成功時，會幫自己增加２條招式計量槽。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 817,
              "do": [
                {
                  "op": "gauge",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1024241077,
        "x": 0, "y": 3, "z": -3,
        "name": "上場時速度下降Ｇ２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 18040202,
          "name": "上場時速度下降Ｇ２",
          "desc": "上場時，會降低對手全體拍組的速度２階段。",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spe",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的速度２階段。"
      },
      {
        "cell": 1024241078,
        "x": 0, "y": 4, "z": -4,
        "name": "暗冥強擊：攻擊時賦予混亂９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 817,
        "effect": {
          "id": 17047409,
          "name": "攻擊時賦予混亂９",
          "desc": "使出招式攻擊成功時，會讓對手陷入混亂狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 817,
              "do": [
                {
                  "op": "status",
                  "who": "target",
                  "kind": "confusion"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1024241079,
        "x": 0, "y": 5, "z": -5,
        "name": "首次上場時賦予物理／特殊增強１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17047301,
          "name": "首次上場時賦予物理／特殊增強1",
          "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1024241080,
        "x": 0, "y": 6, "z": -6,
        "name": "首次上場時計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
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
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1024241081,
        "x": 0, "y": 7, "z": -7,
        "name": "拍組招式瞄準要害１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 18050901,
          "name": "拍組招式瞄準要害１",
          "desc": "使出拍組招式攻擊時，容易擊中要害。",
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
        "cell": 1024241082,
        "x": 0, "y": 8, "z": -8,
        "name": "暗冥強擊：首次攻擊時惡屬性抵抗↓",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 817,
        "effect": {
          "id": 17099501,
          "name": "首次攻擊時惡屬性抵抗↓",
          "desc": "首次使出招式攻擊成功時，會降低對手的惡屬性抵抗１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 817,
              "do": [
                {
                  "op": "rebuff",
                  "who": "target",
                  "type": "dark",
                  "n": -1
                }
              ],
              "firstMoveUse": true
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會降低對手的惡屬性抵抗１階段。"
      },
      {
        "cell": 1024241083,
        "x": 0, "y": 9, "z": -9,
        "name": "首次使出拍組招式時威力３倍",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 13085302,
          "name": "首次使出拍組招式時威力３倍",
          "desc": "首次使出拍組招式時，會讓拍組招式的威力變成３倍。",
          "power": [
            {
              "scope": "sync",
              "value": 2,
              "cond": "firstUse"
            }
          ],
          "notes": "「威力變成３倍」照 PoMaTools／enhancer 對同系列 13085301（２倍＝加算區 +100%）的做法，當作加算區 +200%。注意：引擎 calcDamage 算加算區時 ctx 沒有 notFirst，firstUse 永遠成立，第二次以後的拍組招式也會被算進去，需要修引擎。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓拍組招式的威力變成３倍。"
      },
      {
        "cell": 1024241084,
        "x": 0, "y": 10, "z": -10,
        "name": "首次拍組招式後變成惡顏領域＆惡顏領域時間延長３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19072903,
          "name": "首次拍組招式後變成惡顏領域＆惡顏領域時間延長３",
          "desc": "首次使出拍組招式時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）領域變成惡顏領域的瞬間在場上時，會延長惡顏領域的持續時間。",
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "dark",
                  "ex": false
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "zone",
              "key": "dark",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）領域變成惡顏領域的瞬間在場上時，會延長惡顏領域的持續時間。"
      },
      {
        "cell": 1024241085,
        "x": 1, "y": 4, "z": -5,
        "name": "解除妨害狀態",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": null,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1024241086,
        "x": 2, "y": 4, "z": -6,
        "name": "暗冥強擊：擊中要害時威力提升５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 817,
        "effect": {
          "id": 13010605,
          "name": "擊中要害時威力提升５",
          "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "crit",
              "moveId": 817
            }
          ]
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1024241087,
        "x": 3, "y": 4, "z": -7,
        "name": "一擊必殺的精髓之惡之衝擊：威力+25",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 130800,
        "value": 25
      },
      {
        "cell": 1024241088,
        "x": 3, "y": 5, "z": -8,
        "name": "惡顏領域時拍組招式威力提升５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": null,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "zone",
                "type": "dark"
              }
            }
          ],
          "notes": "惡顏領域時拍組招式威力 +50%。"
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，會提高拍組招式的威力。"
      },
      {
        "cell": 1024241089,
        "x": 4, "y": 4, "z": -8,
        "name": "惡顏領域時招式計量槽加速２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": null,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "dark"
              }
            }
          ],
          "notes": "惡顏領域時計量槽累積 ×[1＋2×25%÷拍組數]。"
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1024241090,
        "x": 3, "y": 6, "z": -9,
        "name": "首次拍組招式後計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 15010301,
          "name": "首次拍組招式後計數加速1",
          "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
          ],
          "notes": "首次使出拍組招式時倒數 −1（＝第二次拍組招式少 1 次行動）。引擎先把倒數重設成起始值，再觸發 afterSync，所以這個 −1 會保留。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024241091,
        "x": 5, "y": 4, "z": -9,
        "name": "暗冥強擊：首次攻擊時變成惡顏領域",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 817,
        "effect": {
          "id": 19069801,
          "name": "首次攻擊時變成惡顏領域",
          "desc": "首次使出招式攻擊成功時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 817,
              "do": [
                {
                  "op": "zone",
                  "type": "dark",
                  "ex": false
                }
              ],
              "firstMoveUse": true
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）"
      },
      {
        "cell": 1024241092,
        "x": -1, "y": 5, "z": -4,
        "name": "解除異常狀態",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": null,
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1024241093,
        "x": -2, "y": 6, "z": -4,
        "name": "首次危機時ＨＰ回復４",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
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
        "cell": 1024241094,
        "x": -3, "y": 7, "z": -4,
        "name": "一擊必殺的精髓之惡之衝擊：威力+25",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 130800,
        "value": 25
      },
      {
        "cell": 1024241095,
        "x": -3, "y": 8, "z": -5,
        "name": "鬥陣時拍組招式↑Ｇ２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 16017302,
          "name": "鬥陣時拍組招式↑Ｇ2",
          "desc": "當我方場地為任一鬥陣時，會提高我方全體拍組的拍組招式的威力。",
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": "anyCircle",
              "who": "allies"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1024241096,
        "x": -4, "y": 8, "z": -4,
        "name": "鬥陣時攻擊時攻擊特攻下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 18115509,
          "name": "鬥陣時攻擊時攻擊特攻下降9",
          "desc": "當我方場地為任一鬥陣且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "anyCircle",
              "do": [
                {
                  "op": "stat",
                  "who": "target",
                  "stat": "atk",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "target",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1024241097,
        "x": -3, "y": 9, "z": -6,
        "name": "伽勒爾鬥陣（防禦）時間延長３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19057003,
          "name": "伽勒爾鬥陣（防禦）時間延長3",
          "desc": "我方場地變成伽勒爾鬥陣（防禦）的瞬間在場上時，會延長伽勒爾鬥陣（防禦）的持續時間。",
          "extends": [
            {
              "field": "circle",
              "key": "galar_def",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成伽勒爾鬥陣（防禦）的瞬間在場上時，會延長伽勒爾鬥陣（防禦）的持續時間。"
      },
      {
        "cell": 1024241098,
        "x": -5, "y": 9, "z": -4,
        "name": "首次拍組招式後場地變成伽勒爾鬥陣（防禦）",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19056801,
          "name": "首次拍組招式後場地變成伽勒爾鬥陣（防禦）",
          "desc": "首次使出拍組招式時，會讓我方場地變成伽勒爾鬥陣（防禦）。",
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "circle",
                  "key": "galar_def",
                  "name": "伽勒爾鬥陣（防禦）",
                  "cat": "def",
                  "tag": "伽勒爾"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成伽勒爾鬥陣（防禦）。"
      },
      {
        "cell": 1024241099,
        "x": 0, "y": -2, "z": 2,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1652475508,
        "x": 0, "y": -3, "z": 3,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1652475509,
        "x": 0, "y": -4, "z": 4,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1652475510,
        "x": 0, "y": -5, "z": 5,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1652475511,
        "x": 0, "y": -6, "z": 6,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1652475512,
        "x": -1, "y": -6, "z": 7,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1652475513,
        "x": 1, "y": -7, "z": 6,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1652475514,
        "x": 0, "y": -7, "z": 7,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1652475515,
        "x": -1, "y": -7, "z": 8,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1652475516,
        "x": 1, "y": -8, "z": 7,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1652475517,
        "x": 0, "y": -8, "z": 8,
        "name": "HP+80",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 80
      },
      {
        "cell": 1652475518,
        "x": 1, "y": -4, "z": 3,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1652475519,
        "x": 2, "y": -5, "z": 3,
        "name": "防禦+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1652475520,
        "x": 3, "y": -6, "z": 3,
        "name": "防禦+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1652475521,
        "x": 3, "y": -7, "z": 4,
        "name": "防禦+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1652475522,
        "x": 4, "y": -7, "z": 3,
        "name": "防禦+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1652475523,
        "x": 3, "y": -8, "z": 5,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1652475524,
        "x": 4, "y": -8, "z": 4,
        "name": "防禦+25",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 25
      },
      {
        "cell": 1652475525,
        "x": 5, "y": -8, "z": 3,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1652475526,
        "x": -1, "y": -3, "z": 4,
        "name": "特防+5",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1652475527,
        "x": -2, "y": -3, "z": 5,
        "name": "特防+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1652475528,
        "x": -3, "y": -3, "z": 6,
        "name": "特防+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1652475529,
        "x": -3, "y": -4, "z": 7,
        "name": "特防+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1652475530,
        "x": -4, "y": -3, "z": 7,
        "name": "特防+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1652475531,
        "x": -3, "y": -5, "z": 8,
        "name": "特防+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1652475532,
        "x": -4, "y": -4, "z": 8,
        "name": "特防+25",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 25
      },
      {
        "cell": 1652475533,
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
      "學院集訓拍組，和連擊流（10242410001）是同一組的兩個樣子：Trainer 表有完整的一列（move1 暗冥強擊、沒有被動技能、屬性惡、弱點飛行），Monster 表的六項能力值與連擊流完全相同，所以不是占位資料。其他招式和被動都來自石盤（學習招式 8 格、附在招式上的被動、獨立被動）。",
      "可裝備招式數：遊戲表沒有直接寫。Trainer 表有 move1–move4 四個欄位，學院拍組只填 move1，石盤可學 8 招；引擎一律帶 4 招。暗冥強擊沒有對應的「學習招式」格子，是固有招式；它能不能卸下，表裡查不到。預設帶 碎岩／速度強化／絕佳強化／暗冥強擊，是照連擊流（參考隊伍的配招）把水流連打換成暗冥強擊類推，沒有一擊流的實際配招資料。",
      "速度強化、絕佳強化在 Move 表是 user=Pokemon、u3=2（和訓練家招式、傷藥等道具同一類），編成 group \"item\"，引擎當訓練家招式（不耗計量槽，觸發 afterTrainer）。複習進攻學科／複習防守學科是 user=Trainer，編成 group \"trainer\"。",
      "石盤上同一招式有兩格同名被動（速度強化的「首次招式後計數加速1」×2、碎岩的「攻擊時防禦下降９」×2），兩格都編碼，同時開放會疊加兩次。速度強化那條分支的第二格在死路末端，推測遊戲設計上是會疊加的；這是推測。",
      "和連擊流的石盤相比，座標、能量、滴晶完全相同；差別是把水屬性換成惡屬性：學習招式用惡之波動（399）取代熱水（503）、水流連打的被動改附在暗冥強擊上、水之衝擊的威力+25 改附在惡之衝擊（130800）上，下雨相關的四格換成惡顏領域：「首次拍組招式後變成惡顏領域＆惡顏領域時間延長３」「首次攻擊時變成惡顏領域」「惡顏領域時拍組招式威力提升５」「惡顏領域時招式計量槽加速２」都已編碼（領域時間延長以 30 秒表示）。",
      "惡之波動的「妨害機率提升１」依官方效果資料成功率 ×２，畏縮 20% 變成 40%，見該格的 notes。",
      "主題技能：「惡」是屬性主題（只在使出惡屬性攻擊時加攻擊／特攻），數值 +30；其他四個主題和連擊流相同（伽勒爾 +8、主角 +8、伽勒爾的冒險 +9、帕希歐學院 +9）。",
      "參考隊伍在連擊流帶的幸運技能 Adrenaline 1（首次拍組招式後計數加速1）：石盤也有同一個被動（1024241090），兩者同時帶會各 −1。這對拍組沒有專屬幸運技能（PotentialItem 沒有 trainerId=10242410000 的列）。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1），不是招式等級條件（type 6/7），所以沒有 moveLevel；能量消耗都是 0，中央 6 格滴晶 5，其餘 0（學院拍組用活動道具開格）。",
      "拍組分類 academy（PoMaTools meta.exclusivity 997），體系 攻擊型（物理）／EX體系 輔助型（meta.role 0、exRole 2）。首次推出日期 2026-11-12 取自 PoMaTools 的 _startDate（1794463200000），資料版本 brybry 2.75。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
