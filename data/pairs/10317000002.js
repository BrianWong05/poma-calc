/* 派帕＆貪心栗鼠 — 來源：brybry 遊戲資料表（trainerId 10317000002，2026-12-14 取得，首次推出 2026-04-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10317000002",
    "releaseDate": "2026-04-14",
    "name": "派帕＆貪心栗鼠",
    "short": "派帕（學院）",
    "mon": "貪心栗鼠",
    "type": "normal",
    "weak": "fighting",
    "role": "strikeP",
    "rarity": 5,
    "category": "academy",
    "exRole": "tech",
    "tags": [
      "一般",
      "帕底亞",
      "勁敵",
      "烹飪",
      "知識豐富"
    ],
    "themeSkills": [
      {"tag": "一般", "type": "normal", "atk": 30},
      {"tag": "帕底亞", "atk": 8},
      {"tag": "勁敵", "atk": 8},
      {"tag": "烹飪", "atk": 9},
      {"tag": "知識豐富", "atk": 9}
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
        "id": 34,
        "name": "泰山壓頂",
        "desc": "有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 53,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.3
          }
        ]
      }
    ],
    "learnable": [
      {
        "id": 19082,
        "name": "要害攻擊＋",
        "desc": "提高自己的擊中要害率２階段。",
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
            "n": 2
          }
        ]
      },
      {
        "id": 38,
        "name": "捨身衝撞",
        "desc": "給予對手傷害後自己也會受到１／４的傷害。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 167,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "反衝（自己受到 1／4 傷害）未模擬。"
      },
      {
        "id": 655,
        "name": "狂舞揮打",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 50,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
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
        "id": 19070,
        "name": "閃避強化",
        "desc": "提高自己的閃避率２階段。",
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
            "stat": "eva",
            "n": 2
          }
        ]
      },
      {
        "id": 189,
        "name": "擲泥",
        "desc": "降低對手的命中率１階段。",
        "group": "move",
        "type": "ground",
        "cat": "spec",
        "power": 13,
        "acc": 90,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1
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
      38,
      19082,
      17504,
      34
    ],
    "sync": {
      "id": 127000,
      "name": "一點不剩地通通接下之一般衝擊",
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
        "cell": 1031700200,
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
        "cell": 1031700201,
        "x": 0, "y": 1, "z": -1,
        "name": "幽靈屬性防守",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 24011401,
          "name": "幽靈屬性防守",
          "desc": "可減輕受到幽靈屬性招式攻擊時的傷害。",
          "notes": "可減輕受到幽靈屬性招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到幽靈屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1031700202,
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
        "cell": 1031700203,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1031700204,
        "x": 0, "y": -1, "z": 1,
        "name": "HP+20",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1031700205,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1031700206,
        "x": 2, "y": -1, "z": -1,
        "name": "攻擊+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1031700207,
        "x": 2, "y": 0, "z": -2,
        "name": "要害攻擊＋：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 19082
      },
      {
        "cell": 1031700208,
        "x": 2, "y": 1, "z": -3,
        "name": "要害攻擊＋：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 13060202,
          "name": "招式後招式次數回復２",
          "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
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
        "cell": 1031700209,
        "x": 2, "y": 2, "z": -4,
        "name": "要害攻擊＋：招式後賦予物理／特殊增強(１)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 17049209,
          "name": "招式後賦予物理／特殊增強(１)９",
          "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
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
        "cell": 1031700210,
        "x": 3, "y": 2, "z": -5,
        "name": "要害攻擊＋：招式後要害率提升１",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 18094401,
          "name": "招式後要害率提升１",
          "desc": "招式成功時，會提高自己的擊中要害率１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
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
        "cell": 1031700211,
        "x": 4, "y": 2, "z": -6,
        "name": "要害攻擊＋：招式後賦予物理／特殊增強(１)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 17049209,
          "name": "招式後賦予物理／特殊增強(１)９",
          "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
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
        "cell": 1031700212,
        "x": 5, "y": 2, "z": -7,
        "name": "要害攻擊＋：首次訓練家招式後計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 15013601,
          "name": "首次訓練家招式後計數加速１",
          "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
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
        "cell": 1031700213,
        "x": 3, "y": -1, "z": -2,
        "name": "捨身衝撞：學習招式",
        "energy": 0,
        "orbs": 5,
        "kind": "learn",
        "moveId": 38
      },
      {
        "cell": 1031700214,
        "x": 4, "y": -1, "z": -3,
        "name": "捨身衝撞：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 38,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 38,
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
        "cell": 1031700215,
        "x": 5, "y": -1, "z": -4,
        "name": "反衝傷害無效９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 13070101,
          "name": "反衝傷害無效９",
          "desc": "當使出的招式有反衝效果時，不會受到反衝對自己所造成的傷害。",
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當使出的招式有反衝效果時，不會受到反衝對自己所造成的傷害。"
      },
      {
        "cell": 1031700216,
        "x": 6, "y": -1, "z": -5,
        "name": "捨身衝撞：威力+100",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 38,
        "value": 100
      },
      {
        "cell": 1031700217,
        "x": 7, "y": -1, "z": -6,
        "name": "捨身衝撞：攻擊時賦予物理增強(１)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 38,
        "effect": {
          "id": 17069009,
          "name": "攻擊時賦予物理增強(１)９",
          "desc": "使出招式攻擊成功時，會提高自己的下次物理招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 38,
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
        "desc": "使出招式攻擊成功時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1031700218,
        "x": 8, "y": -1, "z": -7,
        "name": "捨身衝撞：攻擊時下次不消耗計量槽９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 38,
        "effect": {
          "id": 17044809,
          "name": "攻擊時下次不消耗計量槽９",
          "desc": "使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 38,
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
        "cell": 1031700219,
        "x": 4, "y": 0, "z": -4,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1031700220,
        "x": 5, "y": 0, "z": -5,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1031700221,
        "x": 6, "y": 0, "z": -6,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1031700222,
        "x": 7, "y": 0, "z": -7,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1031700223,
        "x": 8, "y": 0, "z": -8,
        "name": "攻擊+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1031700224,
        "x": 3, "y": -2, "z": -1,
        "name": "狂舞揮打：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 655
      },
      {
        "cell": 1031700225,
        "x": 4, "y": -3, "z": -1,
        "name": "狂舞揮打：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 655,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 655,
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
        "cell": 1031700226,
        "x": 5, "y": -4, "z": -1,
        "name": "狂舞揮打：攻擊時速度下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 655,
        "effect": {
          "id": 18049709,
          "name": "攻擊時速度下降９",
          "desc": "使出招式攻擊成功時，會降低對手的速度１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 655,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "等級 9 的「使出招式攻擊成功時」沒有寫機率，當作 100%。對手速度不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1031700227,
        "x": 6, "y": -5, "z": -1,
        "name": "狂舞揮打：威力+50",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 655,
        "value": 50
      },
      {
        "cell": 1031700228,
        "x": 7, "y": -6, "z": -1,
        "name": "狂舞揮打：攻擊時攻擊下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 655,
        "effect": {
          "id": 18048309,
          "name": "攻擊時攻擊下降９",
          "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 655,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "對手的攻擊不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1031700229,
        "x": 8, "y": -7, "z": -1,
        "name": "狂舞揮打：攻擊時防禦下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 655,
        "effect": {
          "id": 18040709,
          "name": "攻擊時防禦下降９",
          "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 655,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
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
        "cell": 1031700230,
        "x": 5, "y": -3, "z": -2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1031700231,
        "x": 6, "y": -4, "z": -2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1031700232,
        "x": 7, "y": -5, "z": -2,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1031700233,
        "x": 8, "y": -6, "z": -2,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1031700234,
        "x": 9, "y": -7, "z": -2,
        "name": "攻擊+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1031700235,
        "x": 2, "y": -2, "z": 0,
        "name": "複習進攻學科：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 17504
      },
      {
        "cell": 1031700236,
        "x": 2, "y": -3, "z": 1,
        "name": "複習進攻學科：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 13060202,
          "name": "招式後招式次數回復２",
          "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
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
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1031700237,
        "x": 3, "y": -4, "z": 1,
        "name": "複習進攻學科：招式後特攻提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 18044001,
          "name": "招式後特攻提升１",
          "desc": "招式成功時，會提高自己的特攻１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17504,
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
        "cell": 1031700238,
        "x": 4, "y": -5, "z": 1,
        "name": "複習進攻學科：招式後攻擊提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 18045301,
          "name": "招式後攻擊提升１",
          "desc": "招式成功時，會提高自己的攻擊１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17504,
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
        "cell": 1031700239,
        "x": 5, "y": -6, "z": 1,
        "name": "複習進攻學科：招式後要害率提升２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 18094402,
          "name": "招式後要害率提升２",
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
        "cell": 1031700240,
        "x": 6, "y": -7, "z": 1,
        "name": "複習進攻學科：招式後賦予物理／特殊增強(２)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 17083009,
          "name": "招式後賦予物理／特殊增強(２)９",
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
        "cell": 1031700241,
        "x": -2, "y": 1, "z": 1,
        "name": "特攻+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1031700242,
        "x": -2, "y": 2, "z": 0,
        "name": "閃避強化：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 19070
      },
      {
        "cell": 1031700243,
        "x": -2, "y": 3, "z": -1,
        "name": "閃避強化：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19070,
        "effect": {
          "id": 13060202,
          "name": "招式後招式次數回復２",
          "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19070,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19070,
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
        "cell": 1031700244,
        "x": -2, "y": 4, "z": -2,
        "name": "閃避強化：招式後速度提升Ｇ１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19070,
        "effect": {
          "id": 18044101,
          "name": "招式後速度提升Ｇ１",
          "desc": "招式成功時，會提高我方全體拍組的速度１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19070,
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
        "cell": 1031700245,
        "x": -3, "y": 5, "z": -2,
        "name": "閃避強化：招式後閃避率提升Ｇ１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19070,
        "effect": {
          "id": 18047301,
          "name": "招式後閃避率提升Ｇ１",
          "desc": "招式成功時，會提高我方全體拍組的閃避率１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19070,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的閃避率１階段。"
      },
      {
        "cell": 1031700246,
        "x": -4, "y": 6, "z": -2,
        "name": "閃避強化：招式後下次不消耗計量槽Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19070,
        "effect": {
          "id": 17082709,
          "name": "招式後下次不消耗計量槽Ｇ９",
          "desc": "招式成功時，會讓我方全體拍組變成下次計量槽消耗０狀態。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19070,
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
        "cell": 1031700247,
        "x": -5, "y": 7, "z": -2,
        "name": "對手失敗時ＨＰ回復４",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 11010304,
          "name": "對手失敗時ＨＰ回復４",
          "desc": "當對手使出以自己為對象的攻擊招式失敗時，有５０％的機率會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。",
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "self",
                  "percent": 20,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，有５０％的機率會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1031700248,
        "x": -3, "y": 2, "z": 1,
        "name": "擲泥：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 189
      },
      {
        "cell": 1031700249,
        "x": -4, "y": 3, "z": 1,
        "name": "擲泥：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 189,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 189,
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
        "cell": 1031700250,
        "x": -5, "y": 4, "z": 1,
        "name": "擲泥：命中率+10",
        "energy": 0,
        "orbs": 0,
        "kind": "accuracy",
        "moveId": 189,
        "value": 10
      },
      {
        "cell": 1031700251,
        "x": -6, "y": 5, "z": 1,
        "name": "擲泥：威力+50",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 189,
        "value": 50
      },
      {
        "cell": 1031700252,
        "x": -7, "y": 6, "z": 1,
        "name": "擲泥：攻擊時賦予畏縮４",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 189,
        "effect": {
          "id": 17041304,
          "name": "攻擊時賦予畏縮４",
          "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 189,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1031700253,
        "x": -8, "y": 7, "z": 1,
        "name": "擲泥：攻擊時特防下降２階段９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 189,
        "effect": {
          "id": 18118509,
          "name": "攻擊時特防下降２階段９",
          "desc": "使出招式攻擊成功時，會降低對手的特防２階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 189,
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
        "cell": 1031700254,
        "x": -4, "y": 4, "z": 0,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1031700255,
        "x": -5, "y": 5, "z": 0,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1031700256,
        "x": -6, "y": 6, "z": 0,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1031700257,
        "x": -7, "y": 7, "z": 0,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1031700258,
        "x": -8, "y": 8, "z": 0,
        "name": "特攻+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1031700259,
        "x": -3, "y": 1, "z": 2,
        "name": "巨聲：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 304
      },
      {
        "cell": 1031700260,
        "x": -4, "y": 1, "z": 3,
        "name": "巨聲：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 304,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 304,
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
        "cell": 1031700261,
        "x": -5, "y": 1, "z": 4,
        "name": "巨聲：攻擊時賦予束縛９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 304,
        "effect": {
          "id": 17061709,
          "name": "攻擊時賦予束縛９",
          "desc": "使出招式攻擊成功時，會讓對手陷入束縛狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 304,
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
        "cell": 1031700262,
        "x": -6, "y": 1, "z": 5,
        "name": "巨聲：威力+50",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 304,
        "value": 50
      },
      {
        "cell": 1031700263,
        "x": -7, "y": 1, "z": 6,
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
          ],
          "notes": "對手的特攻不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1031700264,
        "x": -8, "y": 1, "z": 7,
        "name": "巨聲：攻擊時命中率下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 304,
        "effect": {
          "id": 18049109,
          "name": "攻擊時命中率下降９",
          "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 304,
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
        "cell": 1031700265,
        "x": -5, "y": 2, "z": 3,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1031700266,
        "x": -6, "y": 2, "z": 4,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1031700267,
        "x": -7, "y": 2, "z": 5,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1031700268,
        "x": -8, "y": 2, "z": 6,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1031700269,
        "x": -9, "y": 2, "z": 7,
        "name": "特攻+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1031700270,
        "x": -2, "y": 0, "z": 2,
        "name": "複習防守學科：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 17502
      },
      {
        "cell": 1031700271,
        "x": -2, "y": -1, "z": 3,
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
        "cell": 1031700272,
        "x": -3, "y": -1, "z": 4,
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
        "cell": 1031700273,
        "x": -4, "y": -1, "z": 5,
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
        "cell": 1031700274,
        "x": -5, "y": -1, "z": 6,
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
        "cell": 1031700275,
        "x": -6, "y": -1, "z": 7,
        "name": "複習防守學科：招式後計數加速９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 15010609,
          "name": "招式後計數加速９",
          "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。",
          "triggers": [
            {
              "on": "afterTrainer",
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
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1031700276,
        "x": 0, "y": 2, "z": -2,
        "name": "泰山壓頂：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 34,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 34,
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
        "cell": 1031700277,
        "x": 0, "y": 3, "z": -3,
        "name": "上場時拍組招式增強４",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17074104,
          "name": "上場時拍組招式增強４",
          "desc": "上場時，會提高自己的下次拍組招式威力增強４階段。",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "sync",
                  "n": 4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的下次拍組招式威力增強４階段。"
      },
      {
        "cell": 1031700278,
        "x": 0, "y": 4, "z": -4,
        "name": "泰山壓頂：攻擊時賦予混亂４",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 34,
        "effect": {
          "id": 17047404,
          "name": "攻擊時賦予混亂４",
          "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 34,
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
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1031700279,
        "x": 0, "y": 5, "z": -5,
        "name": "淨空領域時招式計量槽加速２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 12012202,
          "name": "淨空領域時招式計量槽加速２",
          "desc": "當領域為淨空領域時，招式計量槽會累積得較快。",
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "normal"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為淨空領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1031700280,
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
        "cell": 1031700281,
        "x": 0, "y": 7, "z": -7,
        "name": "對手麻痺時寶可夢招式及拍組招式↑３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 13018203,
          "name": "對手麻痺時寶可夢招式及拍組招式↑３",
          "desc": "當對手陷入麻痺狀態時，會提高自己的招式和拍組招式的威力。",
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 3 → 招式和拍組招式威力 +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式和拍組招式的威力。"
      },
      {
        "cell": 1031700282,
        "x": 0, "y": 8, "z": -8,
        "name": "泰山壓頂：異常機率提升３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 34,
        "effect": {
          "id": 22010103,
          "name": "異常機率提升３",
          "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。",
          "statusChanceMultiplier": 4,
          "statusFamily": "abnormal",
          "notes": "異常機率提升３：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（３階 ×４，泰山壓頂的麻痺 30% 變 120%，以 100% 計）；這是推測。引擎只在被動帶有 moveId 時才套用 statusChanceMultiplier，所以掛在唯一有異常狀態機率的泰山壓頂（34）上。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1031700283,
        "x": 0, "y": 9, "z": -9,
        "name": "首次上場時變成淨空領域",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19053201,
          "name": "首次上場時變成淨空領域",
          "desc": "首次上場時，會將領域變成淨空領域。（淨空領域會提高一般屬性的攻擊的威力。）",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "zone",
                  "type": "normal",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會將領域變成淨空領域。（淨空領域會提高一般屬性的攻擊的威力。）"
      },
      {
        "cell": 1031700284,
        "x": 0, "y": 10, "z": -10,
        "name": "首次拍組招式後變成淨空領域＆淨空領域時間延長５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19068305,
          "name": "首次拍組招式後變成淨空領域＆淨空領域時間延長５",
          "desc": "首次使出拍組招式時，會將領域變成淨空領域。（淨空領域會提高一般屬性的攻擊的威力。）領域變成淨空領域的瞬間在場上時，會延長淨空領域的持續時間。",
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "normal",
                  "ex": false
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "zone",
              "key": "normal",
              "sec": 50
            }
          ],
          "notes": "淨空領域時間延長５：以 50 秒表示（階級 ５ × 10 秒）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將領域變成淨空領域。（淨空領域會提高一般屬性的攻擊的威力。）領域變成淨空領域的瞬間在場上時，會延長淨空領域的持續時間。"
      },
      {
        "cell": 1031700285,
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
        "cell": 1031700286,
        "x": 2, "y": 4, "z": -6,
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
        "cell": 1031700287,
        "x": 3, "y": 4, "z": -7,
        "name": "一點不剩地通通接下之一般衝擊：威力+25",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 127000,
        "value": 25
      },
      {
        "cell": 1031700288,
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
        "cell": 1031700289,
        "x": 4, "y": 4, "z": -8,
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
        "cell": 1031700290,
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
        "cell": 1031700291,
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
        "cell": 1031700292,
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
        "cell": 1031700293,
        "x": -2, "y": 6, "z": -4,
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
        "cell": 1031700294,
        "x": -3, "y": 7, "z": -4,
        "name": "一點不剩地通通接下之一般衝擊：威力+25",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 127000,
        "value": 25
      },
      {
        "cell": 1031700295,
        "x": -3, "y": 8, "z": -5,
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
        "cell": 1031700296,
        "x": -4, "y": 8, "z": -4,
        "name": "攻擊提升時拍組招式威力提升５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 16014805,
          "name": "攻擊提升時拍組招式威力提升５",
          "desc": "當自己的攻擊提高時，會提高拍組招式的威力。",
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "selfStatUp",
                "stat": "atk"
              }
            }
          ],
          "notes": "當自己的攻擊提高時拍組招式威力 +50%（通用規則：等級 5 × 10%，遊戲資料沒有倍率數字；比照既有拍組檔 10290000000 的編碼）。"
        },
        "encoded": true,
        "desc": "當自己的攻擊提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1031700297,
        "x": -3, "y": 9, "z": -6,
        "name": "首次上場時場地變成帕底亞鬥陣（防禦）",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19057801,
          "name": "首次上場時場地變成帕底亞鬥陣（防禦）",
          "desc": "首次上場時，會讓我方場地變成帕底亞鬥陣（防禦）。",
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
          "notes": "鬥陣等級依隊伍裡帕底亞標籤的拍組數計算。"
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成帕底亞鬥陣（防禦）。"
      },
      {
        "cell": 1031700298,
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
        "cell": 1031700299,
        "x": 0, "y": -2, "z": 2,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1727067508,
        "x": 0, "y": -3, "z": 3,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1727067509,
        "x": 0, "y": -4, "z": 4,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1727067510,
        "x": 0, "y": -5, "z": 5,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1727067511,
        "x": 0, "y": -6, "z": 6,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1727067512,
        "x": -1, "y": -6, "z": 7,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1727067513,
        "x": 1, "y": -7, "z": 6,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1727067514,
        "x": 0, "y": -7, "z": 7,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1727067515,
        "x": -1, "y": -7, "z": 8,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1727067516,
        "x": 1, "y": -8, "z": 7,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1727067517,
        "x": 0, "y": -8, "z": 8,
        "name": "HP+80",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 80
      },
      {
        "cell": 1727067518,
        "x": 1, "y": -4, "z": 3,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1727067519,
        "x": 2, "y": -5, "z": 3,
        "name": "防禦+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1727067520,
        "x": 3, "y": -6, "z": 3,
        "name": "防禦+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1727067521,
        "x": 3, "y": -7, "z": 4,
        "name": "防禦+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1727067522,
        "x": 4, "y": -7, "z": 3,
        "name": "防禦+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1727067523,
        "x": 3, "y": -8, "z": 5,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1727067524,
        "x": 4, "y": -8, "z": 4,
        "name": "防禦+25",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 25
      },
      {
        "cell": 1727067525,
        "x": 5, "y": -8, "z": 3,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1727067526,
        "x": -1, "y": -3, "z": 4,
        "name": "特防+5",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1727067527,
        "x": -2, "y": -3, "z": 5,
        "name": "特防+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1727067528,
        "x": -3, "y": -3, "z": 6,
        "name": "特防+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1727067529,
        "x": -3, "y": -4, "z": 7,
        "name": "特防+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1727067530,
        "x": -4, "y": -3, "z": 7,
        "name": "特防+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1727067531,
        "x": -3, "y": -5, "z": 8,
        "name": "特防+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1727067532,
        "x": -4, "y": -4, "z": 8,
        "name": "特防+25",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 25
      },
      {
        "cell": 1727067533,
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
      "學院拍組。Trainer 表 exclusivity 1、scoutMethod 5，依 ADDING-A-PAIR.md 的分類表是 academy（PoMaTools meta.exclusivity 也是 997）。體系 攻擊型（物理，strikeP）（Trainer.role，meta.role 相同）。Trainer 表沒有 EX 體系欄位（u27／u28 都是 0），EX體系 技巧型（tech） 取自 PoMaTools meta.exRole = 3（與任務給的表值相同）。首次推出日期 2026-04-14 取自 PoMaTools 的 _startDate（1776146400000），資料版本 brybry 2026-12-14 取得。",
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
      "沒有模擬的石盤被動：幽靈屬性防守、鬥陣時ＨＰ回復１、反衝傷害無效９、複習防守學科的「招式後挺住９」，只影響我方受傷、生存或回復，不影響輸出。捨身衝撞的反衝（自己受到 1／4 傷害）同樣未模擬。",
      "淨空領域是一般屬性領域：首次上場時變成淨空領域（19053201）、首次拍組招式後變成淨空領域並延長５（19068305，以 50 秒表示）、淨空領域時招式計量槽加速２（12012202）都已編碼。帕底亞鬥陣（防禦）的設定與延長（19057801、19055201、19051105）也已編碼，鬥陣等級依隊伍裡帕底亞標籤的拍組數計算。",
      "石盤上同一招式有兩格同名被動（要害攻擊＋的「招式後賦予物理／特殊增強(１)９」×2），兩格都編碼，同時開放會疊加兩次。",
      "泰山壓頂的麻痺機率 30%；石盤「異常機率提升３」依「等級＋1」約定是 ×4（120%，以 100% 計）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
