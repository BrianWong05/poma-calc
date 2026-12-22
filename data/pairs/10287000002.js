/* 小青＆風鈴鈴 — 來源：brybry 遊戲資料表（trainerId 10287000002，2026-12-14 取得，首次推出 2026-07-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10287000002",
    "releaseDate": "2026-07-31",
    "name": "小青＆風鈴鈴",
    "short": "小青（學院）",
    "mon": "風鈴鈴",
    "type": "psychic",
    "weak": "ghost",
    "role": "tech",
    "rarity": 5,
    "category": "academy",
    "exRole": "sprint",
    "tags": [
      "超能力",
      "帕底亞",
      "主角",
      "烹飪",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "超能力", "hp": 24, "type": "psychic", "atk": 24},
      {"tag": "帕底亞", "hp": 7, "atk": 4},
      {"tag": "主角", "hp": 7, "atk": 4},
      {"tag": "烹飪", "hp": 8, "atk": 5},
      {"tag": "我行我素", "hp": 8, "atk": 5}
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
        "id": 60,
        "name": "幻象光線",
        "desc": "有１０％的機率會讓對手陷入混亂狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 48,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 0.1
          }
        ]
      }
    ],
    "learnable": [
      {
        "id": 19120,
        "name": "要害直擊",
        "desc": "讓自己變成下次必中要害狀態。",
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
            "op": "critNext",
            "who": "self"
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
        "id": 204,
        "name": "撒嬌",
        "desc": "降低對手的攻擊２階段。",
        "group": "move",
        "type": "fairy",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -2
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
        "notes": "對象是我方１對拍組（Move.target AllySingle）；出招時用 allyTarget 指定隊友，沒指定時引擎給自己。"
      },
      {
        "id": 94,
        "name": "精神強念",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "psychic",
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
            "chance": 0.1
          }
        ]
      },
      {
        "id": 313,
        "name": "假哭",
        "desc": "降低對手的特防２階段。",
        "group": "move",
        "type": "dark",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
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
        ],
        "notes": "說明文字的能力名稱在 lsd 表裡是引用訊息（ReferencedMessageTag），查不到文字；依 MoveAndPassiveSkillDigit（11000003／11000008）和其他招式說明的對照補成「特攻２階段」「擊中要害率１階段」。"
      }
    ],
    "defaultMoves": [
      94,
      17501,
      19160,
      60
    ],
    "sync": {
      "id": 128900,
      "name": "迴盪出美麗風聲之超能力光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "psychic",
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
        "cell": 1028700200,
        "x": -1, "y": 1, "z": 0,
        "name": "特攻下降無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "name": "特攻下降無效",
          "desc": "特攻不會降低。",
          "statImmune": [
            "spa"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1028700201,
        "x": 0, "y": 1, "z": -1,
        "name": "地面屬性防守",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 24010901,
          "name": "地面屬性防守",
          "desc": "可減輕受到地面屬性招式攻擊時的傷害。",
          "notes": "可減輕受到地面屬性招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到地面屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1028700202,
        "x": 1, "y": 0, "z": -1,
        "name": "攻擊下降無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 18020101,
          "name": "攻擊下降無效",
          "desc": "攻擊不會降低。",
          "statImmune": [
            "atk"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1028700203,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1028700204,
        "x": 0, "y": -1, "z": 1,
        "name": "HP+20",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1028700205,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1028700206,
        "x": 2, "y": -1, "z": -1,
        "name": "攻擊+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1028700207,
        "x": 2, "y": 0, "z": -2,
        "name": "要害直擊：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 19120
      },
      {
        "cell": 1028700208,
        "x": 2, "y": 1, "z": -3,
        "name": "要害直擊：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19120,
        "effect": {
          "id": 13060202,
          "name": "招式後招式次數回復２",
          "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19120,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19120,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028700209,
        "x": 2, "y": 2, "z": -4,
        "name": "要害直擊：招式後賦予拍組招式增強(４)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19120,
        "effect": {
          "id": 17073309,
          "name": "招式後賦予拍組招式增強(４)９",
          "desc": "招式成功時，會提高自己的下次拍組招式威力增強４階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19120,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "sync",
                  "n": 4
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次拍組招式威力增強４階段。"
      },
      {
        "cell": 1028700210,
        "x": 3, "y": 2, "z": -5,
        "name": "要害直擊：招式後下次不消耗計量槽９",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "moveId": 19120,
        "effect": {
          "id": 17046509,
          "name": "招式後下次不消耗計量槽９",
          "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19120,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1028700211,
        "x": 4, "y": 2, "z": -6,
        "name": "要害直擊：招式後賦予拍組招式增強(４)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19120,
        "effect": {
          "id": 17073309,
          "name": "招式後賦予拍組招式增強(４)９",
          "desc": "招式成功時，會提高自己的下次拍組招式威力增強４階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19120,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "sync",
                  "n": 4
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次拍組招式威力增強４階段。"
      },
      {
        "cell": 1028700212,
        "x": 5, "y": 2, "z": -7,
        "name": "要害直擊：訓練家出招後賦予物理／特殊增強(１)Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19120,
        "effect": {
          "id": 17077209,
          "name": "訓練家出招後賦予物理／特殊增強(１)Ｇ９",
          "desc": "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19120,
              "do": [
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
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則限定這個招式（使出時才發動）。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1028700213,
        "x": 3, "y": -1, "z": -2,
        "name": "意念頭錘：學習招式",
        "energy": 0,
        "orbs": 5,
        "kind": "learn",
        "moveId": 428
      },
      {
        "cell": 1028700214,
        "x": 4, "y": -1, "z": -3,
        "name": "意念頭錘：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 428,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 428,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028700215,
        "x": 5, "y": -1, "z": -4,
        "name": "意念頭錘：攻擊時賦予束縛９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 428,
        "effect": {
          "id": 17061709,
          "name": "攻擊時賦予束縛９",
          "desc": "使出招式攻擊成功時，會讓對手陷入束縛狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 428,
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
        "cell": 1028700216,
        "x": 6, "y": -1, "z": -5,
        "name": "意念頭錘：威力+50",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 428,
        "value": 50
      },
      {
        "cell": 1028700217,
        "x": 7, "y": -1, "z": -6,
        "name": "意念頭錘：攻擊時命中率下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 428,
        "effect": {
          "id": 18049109,
          "name": "攻擊時命中率下降９",
          "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 428,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動；降低對手命中率 1 階。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。"
      },
      {
        "cell": 1028700218,
        "x": 8, "y": -1, "z": -7,
        "name": "意念頭錘：妨害機率提升２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 428,
        "effect": {
          "id": 22010202,
          "name": "妨害機率提升２",
          "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。",
          "statusChanceMultiplier": 3,
          "statusFamily": "interference",
          "notes": "妨害機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３，意念頭錘的畏縮 20% 變 60%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1028700219,
        "x": 4, "y": 0, "z": -4,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1028700220,
        "x": 5, "y": 0, "z": -5,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1028700221,
        "x": 6, "y": 0, "z": -6,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1028700222,
        "x": 7, "y": 0, "z": -7,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1028700223,
        "x": 8, "y": 0, "z": -8,
        "name": "攻擊+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1028700224,
        "x": 3, "y": -2, "z": -1,
        "name": "撒嬌：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 204
      },
      {
        "cell": 1028700225,
        "x": 4, "y": -3, "z": -1,
        "name": "撒嬌：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 204,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028700226,
        "x": 5, "y": -4, "z": -1,
        "name": "撒嬌：寶可夢使出變化招式時招式計量槽增加１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": 12021501,
          "name": "寶可夢使出變化招式時招式計量槽增加１",
          "desc": "在寶可夢使出變化招式時，會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 204,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「在寶可夢使出變化招式時」以這個變化招式的 afterMove 表示，不要求命中。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028700227,
        "x": 6, "y": -5, "z": -1,
        "name": "撒嬌：寶可夢使出變化招式時賦予物理增強(１)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": 17047909,
          "name": "寶可夢使出變化招式時賦予物理增強(１)９",
          "desc": "在寶可夢使出變化招式時，會提高自己的下次物理招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 204,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動；「在寶可夢使出變化招式時」以這個變化招式的 afterMove 表示，不要求命中。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1028700228,
        "x": 7, "y": -6, "z": -1,
        "name": "撒嬌：寶可夢首次使出變化招式時防禦提升Ｇ２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": 18099702,
          "name": "寶可夢首次使出變化招式時防禦提升Ｇ２",
          "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的防禦２階段。",
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 204,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "「在寶可夢首次使出變化招式時」以這個變化招式的第一次使用表示（moveId + firstForTrigger，第一次沒命中也算用掉）。"
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的防禦２階段。"
      },
      {
        "cell": 1028700229,
        "x": 8, "y": -7, "z": -1,
        "name": "撒嬌：對手中寶可夢變化招式時特攻２↓９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": 18129709,
          "name": "對手中寶可夢變化招式時特攻２↓９",
          "desc": "當使出以對手為對象的寶可夢的變化招式時，會降低對手的特攻２階段。",
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 204,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -2
                }
              ]
            }
          ],
          "notes": "對手的特攻不影響我方輸出。"
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢的變化招式時，會降低對手的特攻２階段。"
      },
      {
        "cell": 1028700230,
        "x": 5, "y": -3, "z": -2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1028700231,
        "x": 6, "y": -4, "z": -2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1028700232,
        "x": 7, "y": -5, "z": -2,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1028700233,
        "x": 8, "y": -6, "z": -2,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1028700234,
        "x": 9, "y": -7, "z": -2,
        "name": "攻擊+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1028700235,
        "x": 2, "y": -2, "z": 0,
        "name": "複習防守學科：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 17502
      },
      {
        "cell": 1028700236,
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
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028700237,
        "x": 3, "y": -4, "z": 1,
        "name": "複習防守學科：招式後速度提升Ｇ１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 18044101,
          "name": "招式後速度提升Ｇ１",
          "desc": "招式成功時，會提高我方全體拍組的速度１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17502,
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
        "cell": 1028700238,
        "x": 4, "y": -5, "z": 1,
        "name": "複習防守學科：出招後防禦特防提升Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 18112809,
          "name": "出招後防禦特防提升Ｇ９",
          "desc": "招式成功時，會提高我方全體拍組的防禦和特防１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17502,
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
        "cell": 1028700239,
        "x": 5, "y": -6, "z": 1,
        "name": "複習防守學科：招式後挺住９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 17040609,
          "name": "招式後挺住９",
          "desc": "招式成功時，會讓自己變成挺住狀態。",
          "notes": "挺住狀態只影響我方生存，不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1028700240,
        "x": 6, "y": -7, "z": 1,
        "name": "複習防守學科：首次招式後計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 15012401,
          "name": "首次招式後計數加速１",
          "desc": "首次招式成功時，會讓發動拍組招式所需的行動數減少１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17502,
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
        "cell": 1028700241,
        "x": -2, "y": 1, "z": 1,
        "name": "特攻+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1028700242,
        "x": -2, "y": 2, "z": 0,
        "name": "絕佳強化：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 19160
      },
      {
        "cell": 1028700243,
        "x": -2, "y": 3, "z": -1,
        "name": "絕佳強化：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 13060202,
          "name": "招式後招式次數回復２",
          "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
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
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028700244,
        "x": -2, "y": 4, "z": -2,
        "name": "絕佳強化：我方中招後賦予物理／特殊增強(１)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17070409,
          "name": "我方中招後賦予物理／特殊增強(１)９",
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
        "cell": 1028700245,
        "x": -3, "y": 5, "z": -2,
        "name": "絕佳強化：我方中招後賦予拍組招式增強(２)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17075609,
          "name": "我方中招後賦予拍組招式增強(２)９",
          "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次拍組招式威力增強２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "sync",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次拍組招式威力增強２階段。"
      },
      {
        "cell": 1028700246,
        "x": -4, "y": 6, "z": -2,
        "name": "絕佳強化：我方中招後賦予物理／特殊增強(１)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17070409,
          "name": "我方中招後賦予物理／特殊增強(１)９",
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
        "cell": 1028700247,
        "x": -5, "y": 7, "z": -2,
        "name": "絕佳強化：首次訓練家招式後計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 15013601,
          "name": "首次訓練家招式後計數加速１",
          "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「在訓練家首次使出招式時」：這格掛在訓練家招式上，依規則限定這個招式，並只觸發第一次。"
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1028700248,
        "x": -3, "y": 2, "z": 1,
        "name": "精神強念：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 94
      },
      {
        "cell": 1028700249,
        "x": -4, "y": 3, "z": 1,
        "name": "精神強念：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 94,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 94,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028700250,
        "x": -5, "y": 4, "z": 1,
        "name": "精神強念：下降機率提升９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 94,
        "effect": {
          "id": 22010309,
          "name": "下降機率提升９",
          "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。",
          "statDropChanceMultiplier": 10,
          "notes": "下降機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０），這是推測。只提高精神強念本身的追加效果：精神強念的特防−1 10% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1028700251,
        "x": -6, "y": 5, "z": 1,
        "name": "精神強念：威力+100",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 94,
        "value": 100
      },
      {
        "cell": 1028700252,
        "x": -7, "y": 6, "z": 1,
        "name": "精神強念：攻擊時賦予特殊增強(１)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 94,
        "effect": {
          "id": 17069509,
          "name": "攻擊時賦予特殊增強(１)９",
          "desc": "使出招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 94,
              "do": [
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
        "desc": "使出招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1028700253,
        "x": -8, "y": 7, "z": 1,
        "name": "精神強念：攻擊時下次不消耗計量槽９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 94,
        "effect": {
          "id": 17044809,
          "name": "攻擊時下次不消耗計量槽９",
          "desc": "使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 94,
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
        "cell": 1028700254,
        "x": -4, "y": 4, "z": 0,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1028700255,
        "x": -5, "y": 5, "z": 0,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1028700256,
        "x": -6, "y": 6, "z": 0,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1028700257,
        "x": -7, "y": 7, "z": 0,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1028700258,
        "x": -8, "y": 8, "z": 0,
        "name": "特攻+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1028700259,
        "x": -3, "y": 1, "z": 2,
        "name": "假哭：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 313
      },
      {
        "cell": 1028700260,
        "x": -4, "y": 1, "z": 3,
        "name": "假哭：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 313,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 313,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028700261,
        "x": -5, "y": 1, "z": 4,
        "name": "假哭：寶可夢使出變化招式時招式計量槽增加１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 313,
        "effect": {
          "id": 12021501,
          "name": "寶可夢使出變化招式時招式計量槽增加１",
          "desc": "在寶可夢使出變化招式時，會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 313,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「在寶可夢使出變化招式時」以這個變化招式的 afterMove 表示，不要求命中。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028700262,
        "x": -6, "y": 1, "z": 5,
        "name": "假哭：寶可夢使出變化招式時賦予特殊增強(１)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 313,
        "effect": {
          "id": 17071709,
          "name": "寶可夢使出變化招式時賦予特殊增強(１)９",
          "desc": "在寶可夢使出變化招式時，會提高自己的下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 313,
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
          "notes": "階級 9 = 必定發動；「在寶可夢使出變化招式時」以這個變化招式的 afterMove 表示，不要求命中。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1028700263,
        "x": -7, "y": 1, "z": 6,
        "name": "假哭：寶可夢首次使出變化招式時特防提升Ｇ２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 313,
        "effect": {
          "id": 18099802,
          "name": "寶可夢首次使出變化招式時特防提升Ｇ２",
          "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的特防２階段。",
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 313,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "「在寶可夢首次使出變化招式時」以這個變化招式的第一次使用表示（moveId + firstForTrigger，第一次沒命中也算用掉）。"
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的特防２階段。"
      },
      {
        "cell": 1028700264,
        "x": -8, "y": 1, "z": 7,
        "name": "假哭：對手中寶可夢變化招式時防禦下降２階段９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 313,
        "effect": {
          "id": 18114309,
          "name": "對手中寶可夢變化招式時防禦下降２階段９",
          "desc": "當使出以對手為對象的寶可夢的變化招式時，會降低對手的防禦２階段。",
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 313,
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
        "desc": "當使出以對手為對象的寶可夢的變化招式時，會降低對手的防禦２階段。"
      },
      {
        "cell": 1028700265,
        "x": -5, "y": 2, "z": 3,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1028700266,
        "x": -6, "y": 2, "z": 4,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1028700267,
        "x": -7, "y": 2, "z": 5,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1028700268,
        "x": -8, "y": 2, "z": 6,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1028700269,
        "x": -9, "y": 2, "z": 7,
        "name": "特攻+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1028700270,
        "x": -2, "y": 0, "z": 2,
        "name": "複習特攻科目：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 17501
      },
      {
        "cell": 1028700271,
        "x": -2, "y": -1, "z": 3,
        "name": "複習特攻科目：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17501,
        "effect": {
          "id": 13060202,
          "name": "招式後招式次數回復２",
          "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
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
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028700272,
        "x": -3, "y": -1, "z": 4,
        "name": "複習特攻科目：招式後特攻提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17501,
        "effect": {
          "id": 18044001,
          "name": "招式後特攻提升１",
          "desc": "招式成功時，會提高自己的特攻１階段。",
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
        "cell": 1028700273,
        "x": -4, "y": -1, "z": 5,
        "name": "複習特攻科目：招式後攻擊提升３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17501,
        "effect": {
          "id": 18045303,
          "name": "招式後攻擊提升３",
          "desc": "招式成功時，會提高自己的攻擊３階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17501,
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
        "cell": 1028700274,
        "x": -5, "y": -1, "z": 6,
        "name": "複習特攻科目：招式後要害率提升２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17501,
        "effect": {
          "id": 18094402,
          "name": "招式後要害率提升２",
          "desc": "招式成功時，會提高自己的擊中要害率２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17501,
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
        "cell": 1028700275,
        "x": -6, "y": -1, "z": 7,
        "name": "複習特攻科目：招式後賦予物理／特殊增強(２)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17501,
        "effect": {
          "id": 17083009,
          "name": "招式後賦予物理／特殊增強(２)９",
          "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17501,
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
        "cell": 1028700276,
        "x": 0, "y": 2, "z": -2,
        "name": "幻象光線：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 60,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 60,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028700277,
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
        "cell": 1028700278,
        "x": 0, "y": 4, "z": -4,
        "name": "幻象光線：妨害機率提升９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 60,
        "effect": {
          "id": 22010209,
          "name": "妨害機率提升９",
          "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。",
          "statusChanceMultiplier": 10,
          "statusFamily": "interference",
          "notes": "妨害機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０，幻象光線的混亂 10% 變 100%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1028700279,
        "x": 0, "y": 5, "z": -5,
        "name": "精神場地時招式計量槽加速２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 12010702,
          "name": "精神場地時招式計量槽加速２",
          "desc": "當場地為精神場地時，招式計量槽會累積得較快。",
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "psychic"
              }
            }
          ],
          "notes": "精神場地時招式計量槽加速２（沿用其他拍組檔對同類被動的編碼：加速值 = 階級）。"
        },
        "encoded": true,
        "desc": "當場地為精神場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1028700280,
        "x": 0, "y": 6, "z": -6,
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
        "cell": 1028700281,
        "x": 0, "y": 7, "z": -7,
        "name": "擊中要害時威力提升２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 13010602,
          "name": "擊中要害時威力提升２",
          "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
          "power": [
            {
              "scope": "all",
              "value": 0.2,
              "cond": "crit"
            }
          ],
          "notes": "擊中要害時威力提升２：+20%（通用規則：等級 × 10%）。這格是不綁招式的獨立被動，所以對招式、拍組招式、極巨化招式都算。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1028700282,
        "x": 0, "y": 8, "z": -8,
        "name": "幻象光線：攻擊妨害狀態對手時能力下降２階段９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 60,
        "effect": {
          "id": 18099509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetInterference"
              },
              "moveId": 60,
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
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1028700283,
        "x": 0, "y": 9, "z": -9,
        "name": "首次上場時變成精神場地",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19051301,
          "name": "首次上場時變成精神場地",
          "desc": "首次上場時，會將場地變成精神場地。",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "terrain",
                  "type": "psychic",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會將場地變成精神場地。"
      },
      {
        "cell": 1028700284,
        "x": 0, "y": 10, "z": -10,
        "name": "首次拍組招式後變成精神場地＆精神場地時間延長５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19070505,
          "name": "首次拍組招式後變成精神場地＆精神場地時間延長５",
          "desc": "首次使出拍組招式時，會將場地變成精神場地。場地變成精神場地的瞬間在場上時，會延長精神場地的持續時間。",
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "terrain",
                  "type": "psychic",
                  "ex": false
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "terrain",
              "key": "psychic",
              "sec": 50
            }
          ],
          "notes": "精神場地時間延長５：以 50 秒表示（階級 ５ × 10 秒）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將場地變成精神場地。場地變成精神場地的瞬間在場上時，會延長精神場地的持續時間。"
      },
      {
        "cell": 1028700285,
        "x": 1, "y": 4, "z": -5,
        "name": "解除異常狀態",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "name": "解除異常狀態",
          "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。",
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1028700286,
        "x": 2, "y": 4, "z": -6,
        "name": "上場時特殊增強１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17074001,
          "name": "上場時特殊增強１",
          "desc": "上場時，會提高自己的下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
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
        "desc": "上場時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1028700287,
        "x": 3, "y": 4, "z": -7,
        "name": "迴盪出美麗風聲之超能力光線：威力+25",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 128900,
        "value": 25
      },
      {
        "cell": 1028700288,
        "x": 3, "y": 5, "z": -8,
        "name": "鬥陣時招式計量槽加速２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 12012402,
          "name": "鬥陣時招式計量槽加速２",
          "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。",
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ],
          "notes": "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1028700289,
        "x": 4, "y": 4, "z": -8,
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
        "cell": 1028700290,
        "x": 3, "y": 6, "z": -9,
        "name": "帕底亞鬥陣（防禦）時間延長５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19051105,
          "name": "帕底亞鬥陣（防禦）時間延長５",
          "desc": "我方場地變成帕底亞鬥陣（防禦）的瞬間在場上時，會延長帕底亞鬥陣（防禦）的持續時間。",
          "extends": [
            {
              "field": "circle",
              "key": "paldea_def",
              "sec": 50
            }
          ],
          "notes": "帕底亞鬥陣（防禦）時間延長５：以 50 秒表示（階級 ５ × 10 秒）。"
        },
        "encoded": true,
        "desc": "我方場地變成帕底亞鬥陣（防禦）的瞬間在場上時，會延長帕底亞鬥陣（防禦）的持續時間。"
      },
      {
        "cell": 1028700291,
        "x": 5, "y": 4, "z": -9,
        "name": "首次拍組招式後場地變成帕底亞鬥陣（防禦）",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19055201,
          "name": "首次拍組招式後場地變成帕底亞鬥陣（防禦）",
          "desc": "首次使出拍組招式時，會讓我方場地變成帕底亞鬥陣（防禦）。",
          "triggers": [
            {
              "on": "afterSync",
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
          ],
          "notes": "鬥陣等級依隊伍裡帕底亞標籤的拍組數計算。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成帕底亞鬥陣（防禦）。"
      },
      {
        "cell": 1028700292,
        "x": -1, "y": 5, "z": -4,
        "name": "解除妨害狀態",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "name": "解除妨害狀態",
          "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。",
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1028700293,
        "x": -2, "y": 6, "z": -4,
        "name": "上場時物理招式增強１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17069801,
          "name": "上場時物理招式增強１",
          "desc": "上場時，會提高自己的下次物理招式威力增強１階段。",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1028700294,
        "x": -3, "y": 7, "z": -4,
        "name": "迴盪出美麗風聲之超能力光線：威力+25",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 128900,
        "value": 25
      },
      {
        "cell": 1028700295,
        "x": -3, "y": 8, "z": -5,
        "name": "首次拍組招式後場地招式計量槽加速",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19020501,
          "name": "首次拍組招式後場地招式計量槽加速",
          "desc": "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。",
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1028700296,
        "x": -4, "y": 8, "z": -4,
        "name": "首次拍組招式後物理／特殊增強２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17094902,
          "name": "首次拍組招式後物理／特殊增強２",
          "desc": "首次使出拍組招式時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1028700297,
        "x": -3,
        "y": 9,
        "z": -6,
        "name": "依對手能力降幅拍組招式威力提升",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 16014201,
          "name": "依對手能力降幅拍組招式威力提升",
          "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。",
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.067,
              "cap": 1.2,
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料 16014201：把這個目標對手所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）降低的階數加總，每階 +6.7%，最多 +120%；上升的不算。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1028700298,
        "x": -5, "y": 9, "z": -4,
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
        "cell": 1028700299,
        "x": 0, "y": -2, "z": 2,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1697067508,
        "x": 0, "y": -3, "z": 3,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1697067509,
        "x": 0, "y": -4, "z": 4,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1697067510,
        "x": 0, "y": -5, "z": 5,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1697067511,
        "x": 0, "y": -6, "z": 6,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1697067512,
        "x": -1, "y": -6, "z": 7,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1697067513,
        "x": 1, "y": -7, "z": 6,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1697067514,
        "x": 0, "y": -7, "z": 7,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1697067515,
        "x": -1, "y": -7, "z": 8,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1697067516,
        "x": 1, "y": -8, "z": 7,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1697067517,
        "x": 0, "y": -8, "z": 8,
        "name": "HP+80",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 80
      },
      {
        "cell": 1697067518,
        "x": 1, "y": -4, "z": 3,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1697067519,
        "x": 2, "y": -5, "z": 3,
        "name": "防禦+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1697067520,
        "x": 3, "y": -6, "z": 3,
        "name": "防禦+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1697067521,
        "x": 3, "y": -7, "z": 4,
        "name": "防禦+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1697067522,
        "x": 4, "y": -7, "z": 3,
        "name": "防禦+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1697067523,
        "x": 3, "y": -8, "z": 5,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1697067524,
        "x": 4, "y": -8, "z": 4,
        "name": "防禦+25",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 25
      },
      {
        "cell": 1697067525,
        "x": 5, "y": -8, "z": 3,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1697067526,
        "x": -1, "y": -3, "z": 4,
        "name": "特防+5",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1697067527,
        "x": -2, "y": -3, "z": 5,
        "name": "特防+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1697067528,
        "x": -3, "y": -3, "z": 6,
        "name": "特防+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1697067529,
        "x": -3, "y": -4, "z": 7,
        "name": "特防+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1697067530,
        "x": -4, "y": -3, "z": 7,
        "name": "特防+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1697067531,
        "x": -3, "y": -5, "z": 8,
        "name": "特防+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1697067532,
        "x": -4, "y": -4, "z": 8,
        "name": "特防+25",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 25
      },
      {
        "cell": 1697067533,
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
      "學院拍組。Trainer 表 exclusivity 1、scoutMethod 5，依 ADDING-A-PAIR.md 的分類表是 academy（PoMaTools meta.exclusivity 也是 997）。體系 技巧型（tech）（Trainer.role，meta.role 相同）。Trainer 表沒有 EX 體系欄位（u27／u28 都是 0），EX體系 速戰型（sprint） 取自 PoMaTools meta.exRole = 4（與任務給的表值相同）。首次推出日期 2026-07-31 取自 PoMaTools 的 _startDate（1785477600000），資料版本 brybry 2026-12-14 取得。",
      "MonsterVariation、TrainerSpecialAwaking、PotentialItem／PotentialLot 都沒有這組拍組的資料：沒有超級進化、極巨化、太晶化、超覺醒被動，也沒有專屬幸運技能。Trainer 表沒有任何被動（passive1Id–passive5Id 都是 0），所以 passives 是空的，被動全部來自石盤。",
      "名稱：lsd 的 trainer_verbose_name 沒有這個 trainerId，所以 name 用 trainer_name（沒有服裝後綴），short 另加「（學院）」以和同一訓練家的其他拍組區分，寶可夢名稱來自 monster_name；PoMaTools 的 cnName 也沒有後綴。",
      "六項能力值是 Monster 表的數字，和其他學院拍組一樣（學院拍組共用同一組數值）。",
      "可裝備招式數：遊戲表沒有直接寫。Trainer 表有 move1–move4 四個欄位，學院拍組只填 move1，石盤可學 8 招；引擎一律帶 4 招。固有招式沒有對應的「學習招式」格子，它能不能卸下，表裡查不到。defaultMoves 的配招是照 10242410000 的做法自己選的，沒有實際配招資料，是猜測。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1），不是招式等級條件（type 6／7），所以沒有 moveLevel；能量消耗都是 0，中央 6 格滴晶 5、另有 2 格學習招式／被動滴晶 5，其餘 0（學院拍組用活動道具開格）。命中率+10 格（Ability.type 10）以 kind \"accuracy\" 表示。",
      "招式分組：Move 表 user=Pokemon 且 u3=2 的（要害攻擊＋、閃避強化、要害直擊、絕佳強化）編成 group \"item\"，user=Trainer 的（複習…科目）編成 group \"trainer\"。它們依規則用 afterTrainer 觸發、不耗計量槽；石盤上掛在它們身上的「招式成功時」被動都用 afterTrainer 加 moveId。",
      "機率效果（畏縮、混亂、麻痺、計量槽增加、招式次數回復）依「有機率的追加效果」設定表示（預設當作沒發生）。「異常機率提升」「妨害機率提升」資料表沒有倍率，沿用既有拍組檔的「等級＋1」約定（statusChanceMultiplier = 階級＋1），這是推測。",
      "「首次訓練家招式後計數加速」「首次招式後計數加速」掛在訓練家招式上：依規則限定該招式，並只觸發第一次（15013601 用 firstForTrigger、15012401 用 first）。實際上遊戲說的是「訓練家首次使出任一招式」，這裡只算該招式自己。",
      "擊中要害時威力提升、攻擊提升時拍組招式威力提升、對手麻痺時威力提升的倍率，依通用規則為「階級 × 10%」（遊戲資料沒有倍率數字）；攻擊提升時拍組招式威力提升５比照既有拍組檔 10290000000 的編碼（selfStatUp atk +50%）。",
      "主題技能：數值取自 TeamSkillGrowth level 4，並與 PoMaTools 的 themes 數值核對過（屬性主題只在使出該屬性攻擊時加攻擊／特攻）。",
      "複習特攻科目（17501）的說明文字在 lsd 裡的能力名稱是引用訊息，查不到文字；依 MoveAndPassiveSkillDigit（11000003 特攻 ×2、11000008 擊中要害率 ×1）和其他招式說明的對照寫成「提高自己的特攻２階段。提高自己的擊中要害率１階段。」，這是由對照表推得的。",
      "幻象光線的「攻擊妨害狀態對手時能力下降２階段９」降低哪一項由遊戲抽選，依「隨機抽選的效果」設定（預設當作沒發生）。沒有模擬的石盤被動：地面屬性防守（只影響我方受傷）、鬥陣時ＨＰ回復１。「依對手能力降幅拍組招式威力提升」依官方效果資料 16014201，每階 +6.7%，最多 +120%。精神強念的「下降機率提升９」依「等級＋1」約定編成 ×１０（精神強念降低特防 10% → 100%），是推測。",
      "精神場地：首次上場時變成精神場地（19051301）、首次拍組招式後變成精神場地並延長５（19070505，以 50 秒表示）、精神場地時招式計量槽加速２（12010702，加速值 = 階級，沿用其他拍組檔）都已編碼。",
      "幻象光線的混亂機率 10%，石盤「妨害機率提升９」依「等級＋1」約定是 ×10（100%）；意念頭錘的畏縮 20%，「妨害機率提升２」是 ×3（60%）。",
      "「在寶可夢使出變化招式時」「對手中寶可夢變化招式時」的被動掛在撒嬌／假哭上，用該招式自己的 afterMove 表示（不要求命中，首次用 firstForTrigger）；撒嬌（降低攻擊２階段）、假哭（降低特防２階段）的降階用 onUse 的 hitTargets 表示。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
