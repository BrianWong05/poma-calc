/* 剛石（表演服）＆月月熊 — 來源：brybry 遊戲資料表（trainerId 10284400000，2026-12-14 取得，首次推出 2024-03-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10284400000",
    "releaseDate": "2024-03-14",
    "name": "剛石（表演服）＆月月熊",
    "short": "剛石（表演服）",
    "mon": "月月熊",
    "type": "ground",
    "weak": "water",
    "role": "strikeP",
    "exRole": "support",
    "rarity": 5,
    "category": "special",
    "tags": [
      "地面",
      "神奧",
      "特別服裝",
      "愛好自然之人",
      "表演家"
    ],
    "themeSkills": [
      {"tag": "地面", "type": "ground", "atk": 30},
      {"tag": "神奧", "atk": 8},
      {"tag": "特別服裝", "atk": 9},
      {"tag": "愛好自然之人", "atk": 9},
      {"tag": "表演家", "atk": 9}
    ],
    "stats": {
      "hp": [
        121,
        205,
        283,
        602,
        670,
        738,
        942
      ],
      "atk": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "def": [
        11,
        29,
        47,
        113,
        125,
        137,
        173
      ],
      "spa": [
        5,
        34,
        61,
        171,
        195,
        219,
        291
      ],
      "spd": [
        11,
        29,
        47,
        113,
        125,
        137,
        173
      ],
      "spe": [
        8,
        42,
        75,
        207,
        235,
        263,
        347
      ]
    },
    "moves": [
      {
        "id": 263,
        "name": "硬撐",
        "desc": "當自己陷入中毒、劇毒、麻痺或灼傷狀態時，威力會變成２倍。就算因灼傷造成攻擊降低，也不影響此招式威力。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 47,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "powerIf": [
          {
            "cond": {
              "k": "cast",
              "moveId": 12844
            },
            "mult": 2,
            "label": "自己陷入異常狀態"
          }
        ],
        "notes": "「自己陷入中毒、劇毒、麻痺或灼傷狀態時威力變成２倍」：引擎沒有自身異常狀態條件，以「已使出這就是時代的變化！」（讓自己陷入灼傷）代替；其他異常來源（對手造成的）不會觸發。「不受灼傷攻擊下降影響」：引擎不對這組拍組套用灼傷攻擊下降，所以沒有影響。"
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
        "id": 6051,
        "name": "突飛猛撲・朦朧",
        "desc": "【開放條件】自己陷入灼傷狀態時【封印條件】自己未陷入灼傷狀態時攻擊必定會命中。自己所剩ＨＰ的比例越低，威力就越大。",
        "group": "buddy",
        "type": "ground",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "requires": {
          "k": "cast",
          "moveId": 12844
        },
        "requiresLabel": "自己陷入灼傷狀態時",
        "powerByHp": {
          "who": "self",
          "steps": [
            [
              100,
              1
            ],
            [
              75,
              1.1
            ],
            [
              50,
              1.2
            ],
            [
              25,
              1.3
            ],
            [
              0,
              1.5
            ]
          ]
        },
        "notes": "開放條件「自己陷入灼傷狀態時」以「已使出這就是時代的變化！」表示；封印條件「自己未陷入灼傷狀態時」（灼傷解除就封印）引擎不模擬。攻擊必定會命中（引擎本來就當作命中）。「自己所剩ＨＰ的比例越低，威力就越大」：HP 全滿 ×1，75% 以上 ×1.1，50% 以上 ×1.2，25% 以上 ×1.3，不到 25% ×1.5。數字來自 PoMaTools 的招式表，遊戲資料沒有。"
      },
      {
        "id": 12844,
        "name": "這就是時代的變化！",
        "desc": "提高自己的攻擊６階段。提高自己的擊中要害率３階段。讓自己陷入灼傷狀態。",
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
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "note",
            "text": "自己陷入灼傷狀態（引擎不模擬，以「已使出這招」代替）"
          }
        ],
        "notes": "「讓自己陷入灼傷狀態」引擎沒有讓自己陷入異常狀態的效果；之後依賴自身異常狀態的條件改看「已使出這招」（見拍組 notes）。"
      }
    ],
    "sync": {
      "id": 106500,
      "name": "月光下起舞之地面衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ground",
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
        "id": 99015901,
        "name": "熾烈熱舞",
        "desc": "當自己陷入異常狀態時，會提高招式的威力。無視灼傷狀態所造成的攻擊下降。",
        "notes": "當自己陷入異常狀態時提高招式的威力：遊戲資料沒有倍率數字（Passive 99015901 沒有 PassiveSkillChild、MoveAndPassiveSkillDigit 也沒有這列），不編碼數值。「無視灼傷造成的攻擊下降」引擎不對這組拍組套用灼傷攻擊下降，所以沒有影響。"
      },
      {
        "id": 12010303,
        "name": "異常時招式計量槽加速３",
        "desc": "當自己陷入異常狀態時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 3,
            "cond": {
              "k": "cast",
              "moveId": 12844
            }
          }
        ],
        "notes": "計量槽累積 ×[1＋3×25%÷拍組數]（引擎的 gaugeAccel 公式）；「自己陷入異常狀態」以「已使出這就是時代的變化！」代替。"
      },
      {
        "id": 16017209,
        "name": "異常狀態時拍組招式威力提升９",
        "desc": "當自己陷入異常狀態時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.9,
            "cond": {
              "k": "cast",
              "moveId": 12844
            }
          }
        ],
        "notes": "異常狀態時拍組招式威力提升９ = 階級 9 × 10% = +90%；「自己陷入異常狀態」以「已使出這就是時代的變化！」代替。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1028440000,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "x": 1, "y": 0, "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028440001,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "x": 1, "y": -1, "z": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028440002,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "x": 0, "y": -1, "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028440003,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "x": -1, "y": 0, "z": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028440004,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "x": -1, "y": 1, "z": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028440005,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "x": 0, "y": 1, "z": -1,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028440006,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": 1, "z": -2,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028440007,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": 1, "z": -3,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028440008,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "x": 3, "y": 1, "z": -4,
        "kind": "passive",
        "effect": {
          "id": 17010101,
          "immune": [
            "poison",
            "toxic"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1028440009,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": 2, "z": -3,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028440010,
        "name": "突飛猛撲・朦朧：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": 2, "y": 2, "z": -4,
        "kind": "power",
        "moveId": 6051,
        "value": 4
      },
      {
        "cell": 1028440011,
        "name": "突飛猛撲・朦朧：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": 3, "y": 2, "z": -5,
        "kind": "power",
        "moveId": 6051,
        "value": 4
      },
      {
        "cell": 1028440012,
        "name": "突飛猛撲・朦朧：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": 1, "y": 3, "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6051,
        "value": 4
      },
      {
        "cell": 1028440013,
        "name": "突飛猛撲・朦朧：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "x": 2, "y": 3, "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6051,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6051,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028440014,
        "name": "灼傷抗性９",
        "energy": 5,
        "orbs": 60,
        "x": 3, "y": 3, "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17020409,
          "notes": "灼傷抗性：只影響我方受到的灼傷傷害和攻擊下降；引擎不對這組拍組套用灼傷，未編碼。"
        },
        "encoded": false,
        "desc": "減輕灼傷狀態所造成的傷害。減低灼傷狀態所造成的攻擊下降率。"
      },
      {
        "cell": 1028440015,
        "name": "依攻擊升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "x": 1, "y": 4, "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010601,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅拍組招式↑」既有的編碼：每提高 1 階攻擊，拍組招式威力 +16.7%，最多 +100%（攻擊 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1028440016,
        "name": "攻擊+30",
        "energy": 10,
        "orbs": 120,
        "x": 2, "y": 4, "z": -6,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "atk",
        "value": 30
      },
      {
        "cell": 1028440017,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": -1, "z": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028440018,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": -2, "y": -1, "z": 3,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028440019,
        "name": "硬撐：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": -3, "y": -1, "z": 4,
        "kind": "power",
        "moveId": 263,
        "value": 4
      },
      {
        "cell": 1028440020,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": -2, "z": 3,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028440021,
        "name": "硬撐：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "x": -2, "y": -2, "z": 4,
        "kind": "passive",
        "moveId": 263,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 263,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028440022,
        "name": "硬撐：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": -3, "y": -2, "z": 5,
        "kind": "power",
        "moveId": 263,
        "value": 4
      },
      {
        "cell": 1028440023,
        "name": "硬撐：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": -1, "y": -3, "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 263,
        "value": 4
      },
      {
        "cell": 1028440024,
        "name": "硬撐：對手中招後賦予混亂４",
        "energy": 8,
        "orbs": 96,
        "x": -2, "y": -3, "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 263,
        "effect": {
          "id": 17040704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 263,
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
          "notes": "50% 機率混亂（MoveAndPassiveSkillDigit），依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1028440025,
        "name": "這就是時代的變化！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "x": -3, "y": -3, "z": 6,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12844,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12844,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12844,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級 2 → 30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。這個招式是道具／訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028440026,
        "name": "灼傷時攻擊時招式計量槽２↑９",
        "energy": 10,
        "orbs": 120,
        "x": -1, "y": -4, "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12022309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "cast",
                "moveId": 12844
              },
              "do": [
                {
                  "op": "gauge",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "灼傷時使出招式攻擊成功：增加２條計量槽（階級 9 沒有機率字樣，編成 100%）；「自己陷入灼傷」以「已使出這就是時代的變化！」代替。"
        },
        "encoded": true,
        "desc": "當自己陷入灼傷狀態且使出招式攻擊成功時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1028440027,
        "name": "灼傷時攻擊時賦予物理增強(１)９",
        "energy": 10,
        "orbs": 120,
        "x": -2, "y": -4, "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17069309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "cast",
                "moveId": 12844
              },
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
          "notes": "灼傷時使出招式攻擊成功：提高自己的下次物理招式威力增強１階段（階級 9 沒有機率字樣，編成 100%）；「自己陷入灼傷」以「已使出這就是時代的變化！」代替。"
        },
        "encoded": true,
        "desc": "當自己陷入灼傷狀態且使出招式攻擊成功時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1028440028,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": -1, "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028440029,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "x": 3, "y": -2, "z": -1,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028440030,
        "name": "突飛猛撲・朦朧：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": 2, "y": -2, "z": 0,
        "kind": "power",
        "moveId": 6051,
        "value": 4
      },
      {
        "cell": 1028440031,
        "name": "突飛猛撲・朦朧：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": 1, "y": -2, "z": 1,
        "kind": "power",
        "moveId": 6051,
        "value": 4
      },
      {
        "cell": 1028440032,
        "name": "首次危機時物理招式增強３",
        "energy": 9,
        "orbs": 108,
        "x": 3, "y": -3, "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17060403,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 3
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到 25% 以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會提高自己的下次物理招式威力增強３階段。"
      },
      {
        "cell": 1028440033,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "x": 2, "y": -3, "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "HP 回復量不影響輸出（引擎只追蹤「HP 全滿」，不計回復量），未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1028440034,
        "name": "傷藥：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "x": 1, "y": -3, "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級 2 → 30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。這個招式是道具／訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028440035,
        "name": "首次危機時計數加速３",
        "energy": 10,
        "orbs": 120,
        "x": 3, "y": -4, "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15012103,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "syncCd",
                  "n": -3
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到 25% 以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會讓發動拍組招式所需的行動數減少３次。"
      },
      {
        "cell": 1028440036,
        "name": "首次ＨＰ減半時下次傷害防禦",
        "energy": 9,
        "orbs": 108,
        "x": 2, "y": -4, "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17045001,
          "notes": "首次 HP 剩下一半以下時變成下次傷害防禦狀態：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1028440037,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": -2, "y": 1, "z": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028440038,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "x": -3, "y": 2, "z": 1,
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
        "cell": 1028440039,
        "name": "硬撐：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": -2, "y": 2, "z": 0,
        "kind": "power",
        "moveId": 263,
        "value": 4
      },
      {
        "cell": 1028440040,
        "name": "硬撐：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": -1, "y": 2, "z": -1,
        "kind": "power",
        "moveId": 263,
        "value": 4
      },
      {
        "cell": 1028440041,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "x": -3, "y": 3, "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "HP 全滿上場時變成挺住狀態：引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1028440042,
        "name": "硬撐：攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "x": -2, "y": 3, "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 263,
        "effect": {
          "id": 18040709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 263,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "等級 9 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1028440043,
        "name": "危機時灼傷時攻擊時ＨＰ中回復９",
        "energy": 10,
        "orbs": 120,
        "x": -1, "y": 3, "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014609,
          "notes": "危機且灼傷時使出招式攻擊成功會回復自己的 HP，回復量遊戲資料沒有數字；只影響 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當自己陷入危機與灼傷狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1028440044,
        "name": "異常狀態時威力提升３",
        "energy": 10,
        "orbs": 120,
        "x": -3, "y": 4, "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13010303,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "cast",
                "moveId": 12844
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，資料表沒有倍率數字）；「自己陷入異常狀態」以「已使出這就是時代的變化！」代替。"
        },
        "encoded": true,
        "desc": "當自己陷入異常狀態時，會提高招式的威力。"
      },
      {
        "cell": 1028440045,
        "name": "ＨＰ減少時拍組招式威力提升９",
        "energy": 10,
        "orbs": 120,
        "x": -2, "y": 4, "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16016009,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "hpReduced"
            }
          ],
          "notes": "ＨＰ減少時拍組招式威力提升９ = 階級 9 × 10% = +90%（HP 非全滿時）。"
        },
        "encoded": true,
        "desc": "當自己的ＨＰ非全滿狀態時，會提高拍組招式的威力。"
      },
      {
        "cell": 1028440046,
        "name": "月光下起舞之地面衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "x": 0, "y": 3, "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106500,
        "value": 25
      },
      {
        "cell": 1028440047,
        "name": "月光下起舞之地面衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "x": 0, "y": -3, "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106500,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex17069801",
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
        ],
        "notes": "專屬潛能餅乾（itemId 540000000029，PotentialLot 60045）。"
      },
      {
        "key": "ex13010405",
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000477，PotentialLot 707004，三選一之一）。效果絕佳時威力提升５ = 階級 5 × 10% = +50%。"
      },
      {
        "key": "ex13010603",
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000477，PotentialLot 707004，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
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
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000477，PotentialLot 707004，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 special（Trainer 表 exclusivity 4、scoutMethod 1，特別服裝；PoMaTools meta.exclusivity 4）。體系 攻擊型・物理（Trainer.role 0）、EX體系 輔助型（PoMaTools meta.exRole 2）；Trainer 表沒有 EX 欄位，EX 體系以 PoMaTools 為準。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2024-03-14 取自 PoMaTools 的 _startDate（1710396000000，UTC 06:00），資料版本 brybry 遊戲資料表（2026-12-14 取得）。",
      "主題技能 tags／themeSkills 依 Trainer.teamSkill1Id～5Id 的 TeamSkill、TeamSkillEffect、TeamSkillGrowth（等級 4）逐筆查得，並與 PoMaTools 的 themes 數值核對一致。",
      "這組拍組有 EX 造型（Trainer.exScheduleId 與 PoMaTools features.ex = true）；引擎沒有 EX 造型欄位，不影響數值，只記在這裡。",
      "沒有超級進化、極巨化、太晶化、超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。專屬幸運技能：「上場時物理招式增強１」為專屬潛能餅乾（PotentialItem 540000000029，PotentialLot 60045）；塔專用潛能餅乾（PotentialItem 540000000477，PotentialLot 707004）三選一。",
      "這組拍組的核心是「自己陷入灼傷」：這就是時代的變化！（12844）讓自己陷入灼傷，引擎沒有讓自己陷入異常狀態的效果，也沒有「自己陷入異常狀態」條件（只有對手的異常條件）。因為灼傷不會自然解除，且只有這招能讓自己灼傷，所有「自己陷入異常／灼傷狀態」的條件（硬撐 ×２、突飛猛撲・朦朧的開放條件、異常時計量槽加速、異常時拍組招式威力提升、異常時威力提升、灼傷時攻擊後增加計量槽／物理增強）都用 {k:\"cast\", moveId:12844}（已使出這招）代替。這是代替做法：對手造成的異常、手動設定的自身異常狀態都不會觸發；灼傷造成的攻擊下降引擎也不套用（熾烈熱舞本來就無視）。",
      "熾烈熱舞（Passive 99015901）「自己陷入異常狀態時提高招式威力」遊戲資料沒有倍率數字（沒有 PassiveSkillChild 和 MoveAndPassiveSkillDigit 資料），不編碼數值；石盤「異常狀態時威力提升３」另外編成 +30%（等級 × 10%）。",
      "突飛猛撲・朦朧「自己所剩ＨＰ的比例越低，威力就越大」照 PoMaTools 的分段編碼（HP 全滿 ×1 到不到 25% ×1.5），遊戲資料沒有數字。封印條件（灼傷解除即封印）引擎不模擬。",
      "「ＨＰ減少時拍組招式威力提升９」以 hpReduced（HP 非全滿）表示，+90% 為階級 9 × 10%；「首次危機時物理招式增強３」「首次危機時計數加速３」以 firstPinch 觸發（HP 第一次降到 25% 以下）。",
      "依賴階級 × 10% 估算的數值：異常狀態時威力提升３（+30%）、異常狀態時拍組招式威力提升９（+90%）、ＨＰ減少時拍組招式威力提升９（+90%）；「依攻擊升幅拍組招式↑」每提高 1 階攻擊 +16.7%、最多 +100%，是引擎對這類被動的既有估值。",
      "石盤「招式後招式計量槽增加３」是 40％ 機率、「招式後招式次數回復２」是 30％ 機率、「對手中招後賦予混亂４」是 50％ 機率，都屬於有機率的追加效果，引擎依「有機率的追加效果」設定（預設當作沒發生）。",
      "沒有模擬的石盤被動：灼傷抗性、首次ＨＰ減半時下次傷害防禦、無傷上場時挺住、ＨＰ回復招式回復量增加１（傷藥）、危機與灼傷時攻擊後ＨＰ回復，只影響我方受到的傷害、挺住狀態或 HP 量，不影響輸出。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
