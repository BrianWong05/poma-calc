/* 阿渡＆噴火龍 — 來源：brybry 遊戲資料表（trainerId 10111000003，2026-12-14 取得，首次推出 2025-12-09）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10111000003",
    "releaseDate": "2025-12-09",
    "name": "阿渡＆噴火龍",
    "short": "阿渡（噴火龍）",
    "mon": "噴火龍",
    "type": "flying",
    "weak": "rock",
    "role": "strikeP",
    "exRole": "field",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "飛行",
      "關都",
      "冠軍",
      "披風"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "type": "flying",
        "atk": 30
      },
      {
        "tag": "關都",
        "atk": 8
      },
      {
        "tag": "冠軍",
        "atk": 8
      },
      {
        "tag": "披風",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        103,
        179,
        251,
        537,
        597,
        657,
        837
      ],
      "atk": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        7,
        27,
        45,
        122,
        138,
        154,
        202
      ],
      "spa": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spd": [
        10,
        31,
        49,
        126,
        142,
        158,
        206
      ],
      "spe": [
        12,
        56,
        98,
        263,
        299,
        335,
        443
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 120
    },
    "moves": [
      {
        "id": 416,
        "name": "終極衝擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "flying",
        "cat": "phys",
        "power": 223,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "一般屬性招式變成飛行屬性（被動「龍之飛翔」）：引擎沒有屬性替換機制，已直接把終極衝擊編為飛行屬性（原本是一般屬性）。"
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
        "notes": "「讓自己變成下次傷害防禦狀態」只影響我方受傷，未模擬；守住是變化招式，被動「龍之飛翔」把它的一般屬性換成飛行屬性不影響輸出，type 維持資料表的 normal。"
      },
      {
        "id": 6171,
        "name": "王龍之劈開",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時容易擊中要害。降低對手的防禦２階段。即使對象為複數，招式的威力也不會降低。當噴火龍已經變成超級噴火龍Y時，還會再提高自己的下次物理招式威力增強２階段。",
        "group": "buddy",
        "type": "flying",
        "cat": "phys",
        "power": 250,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "critStage": 1,
        "lockedUntilOwnMove": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2
          }
        ],
        "onUse": [
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "n": 2,
            "if": "mega"
          }
        ],
        "notes": "一般屬性招式變成飛行屬性（被動「龍之飛翔」）：已直接編為飛行屬性（原本是一般屬性）。開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示。「當噴火龍已經變成超級噴火龍Y時，還會再提高自己的下次物理招式威力增強２階段」以 if: mega 表示。"
      },
      {
        "id": 11116,
        "name": "看來你有相當的實力",
        "desc": "自己發動拍組招式所需的行動數會減少２次。提高自己的下次物理招式威力增強３階段。提高自己的下次拍組招式威力增強５階段。受到自己所剩ＨＰ的２０％的傷害。",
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
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "n": 3
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "sync",
            "n": 5
          },
          {
            "op": "loseCurrentHp",
            "percent": 20
          }
        ]
      }
    ],
    "sync": {
      "id": 65200,
      "name": "飛在漫長險峻的路之飛行衝擊",
      "desc": "變成超級噴火龍Y直到對戰結束。",
      "group": "sync",
      "type": "flying",
      "cat": "phys",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "notes": "變成超級噴火龍Y：引擎在第一次拍組招式「之前」就讓有 megaScale 的拍組超級進化（MonsterVariation form 1：攻擊、速度 ×1.2，其餘 ×1），onUse 的 mega 只是對應招式說明，不會重複生效。"
    },
    "max": null,
    "passives": [
      {
        "id": 99038501,
        "name": "披著披風的王者的氣魄",
        "desc": "上場時，將會發揮下列所有效果。提高自己的攻擊６階段。提高自己的擊中要害率３階段。提高自己的下次物理招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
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
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 3
              }
            ]
          }
        ],
        "notes": "這個效果寫「上場時」，超級進化後引擎會再發揮一次。"
      },
      {
        "id": 99038601,
        "name": "龍之飛翔",
        "desc": "一般屬性的招式會變成飛行屬性。招式必定會命中。對手的攻擊不會擊中要害。",
        "sureHit": true,
        "notes": "一般屬性的招式變成飛行屬性：引擎沒有屬性替換機制，已直接把終極衝擊、王龍之劈開編為飛行屬性（守住是變化招式，不影響輸出）。「招式必定會命中」以 sureHit 表示；「對手的攻擊不會擊中要害」只影響我方受到的傷害，未編碼。"
      },
      {
        "id": 11010104,
        "name": "首次危機時ＨＰ回復4",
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011100300,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011100301,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011100302,
        "x": 0,
        "y": -1,
        "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011100303,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011100304,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011100305,
        "x": 0,
        "y": 1,
        "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011100306,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011100307,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011100308,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011100309,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "終極衝擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 416,
        "value": 2
      },
      {
        "cell": 1011100310,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "終極衝擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 416,
        "value": 2
      },
      {
        "cell": 1011100311,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "終極衝擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 416,
        "value": 2
      },
      {
        "cell": 1011100312,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "終極衝擊：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 416,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 416,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "尾碼 3 → 40% 機率計量槽 +1（說明寫明 40%），依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011100313,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1011100314,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1011100315,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "上場時物理招式增強3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17069803,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的下次物理招式威力增強３階段。"
      },
      {
        "cell": 1011100316,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18040709,
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "cell": 1011100317,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011100318,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011100319,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011100320,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "王龍之劈開：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6171,
        "value": 2
      },
      {
        "cell": 1011100321,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "王龍之劈開：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6171,
        "value": 2
      },
      {
        "cell": 1011100322,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "王龍之劈開：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6171,
        "value": 2
      },
      {
        "cell": 1011100323,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "王龍之劈開：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6171,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6171,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "尾碼 3 → 40% 機率計量槽 +1（說明寫明 40%），依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011100324,
        "x": -2,
        "y": -3,
        "z": 5,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1011100325,
        "x": -3,
        "y": -3,
        "z": 6,
        "name": "守住：招式後速度提升2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 18046202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "「守住」是寶可夢的變化招式（group move），用 afterMove；招式成功時提高自己的速度２階段。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的速度２階段。"
      },
      {
        "cell": 1011100326,
        "x": -1,
        "y": -4,
        "z": 5,
        "name": "登場時計數加速1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15015201,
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
        "desc": "上場時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1011100327,
        "x": -2,
        "y": -4,
        "z": 6,
        "name": "上場時拍組招式增強5",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17074105,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "sync",
                  "n": 5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的下次拍組招式威力增強５階段。"
      },
      {
        "cell": 1011100328,
        "x": 2,
        "y": -1,
        "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011100329,
        "x": 3,
        "y": -2,
        "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011100330,
        "x": 2,
        "y": -2,
        "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011100331,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "王龍之劈開：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6171,
        "value": 2
      },
      {
        "cell": 1011100332,
        "x": 3,
        "y": -3,
        "z": 0,
        "name": "王龍之劈開：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6171,
        "value": 2
      },
      {
        "cell": 1011100333,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "藍天領域時招式計量槽加速2",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011002,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "flying"
              }
            }
          ],
          "notes": "藍天領域時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當領域為藍天領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1011100334,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "看來你有相當的實力：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11116,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11116,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11116,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011100335,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "訓練家出招後下次不消耗計量槽9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17046309,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "「在訓練家使出招式時」：這組拍組只有一個訓練家招式「看來你有相當的實力」，不綁 moveId。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1011100336,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "首次訓練家招式後變成藍天領域",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19063301,
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "zone",
                  "type": "flying",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會將領域變成藍天領域。（藍天領域會提高飛行屬性的攻擊的威力。）"
      },
      {
        "cell": 1011100337,
        "x": -2,
        "y": 1,
        "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011100338,
        "x": -3,
        "y": 2,
        "z": 1,
        "name": "攻擊下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020101,
          "statImmune": [
            "atk"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1011100339,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011100340,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "終極衝擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 416,
        "value": 2
      },
      {
        "cell": 1011100341,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "終極衝擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 416,
        "value": 2
      },
      {
        "cell": 1011100342,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "拍組招式後附帶回復",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17045501,
          "notes": "附帶回復的持續 HP 效果不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1011100343,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1011100344,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "依攻擊升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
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
        "cell": 1011100345,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18050901,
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
        "cell": 1011100346,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "飛在漫長險峻的路之 飛行衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65200,
        "value": 25
      },
      {
        "cell": 1011100347,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "飛在漫長險峻的路之 飛行衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65200,
        "value": 25
      },
      {
        "cell": 1011100348,
        "x": -4,
        "y": 2,
        "z": 2,
        "name": "飛在漫長險峻的路之 飛行衝擊：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 65200,
        "value": 30
      },
      {
        "cell": 1011100349,
        "x": -4,
        "y": 1,
        "z": 3,
        "name": "飛在漫長險峻的路之 飛行衝擊：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 65200,
        "value": 30
      },
      {
        "cell": 1011100350,
        "x": -4,
        "y": 0,
        "z": 4,
        "name": "飛在漫長險峻的路之 飛行衝擊：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 65200,
        "value": 30
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12020109",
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
        "notes": "拍組專用潛能餅乾（itemId 540000000626，PotentialLot 711009）。"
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
        "notes": "塔專用潛能餅乾（itemId 542000000028，PotentialLot 707004，三選一之一）。等級 5 → 寶可夢招式效果絕佳時威力 +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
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
        ],
        "notes": "塔專用潛能餅乾（itemId 542000000028，PotentialLot 707004，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 攻擊型（物理）、EX體系 場地型（PoMaTools meta.role 0、exRole 5）。首次推出日期 2025-12-09 取自 PoMaTools 的 _startDate（1765260000000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "超級進化：拍組招式「飛在漫長險峻的路之飛行衝擊」讓噴火龍變成超級噴火龍Y，引擎在第一次拍組招式之前套用 megaScale（MonsterVariation form 1：攻擊、速度 ×1.2，其餘 ×1），超級進化後「上場時」類的被動會再觸發一次，「首次上場時」類不會。MonsterVariation 沒有給超級進化後的招式或被動變更（move1Id～move4Id 皆 −1、passive 皆 0）；屬性維持拍組本身的飛行（MonsterVariation type −1）。",
      "被動「龍之飛翔」的「一般屬性的招式會變成飛行屬性」：引擎沒有屬性替換機制，已直接把終極衝擊（Move 表 normal）與王龍之劈開（Move 表 normal）編為飛行屬性；守住是變化招式，維持 normal，不影響輸出。「招式必定會命中」以被動 sureHit 表示。",
      "王龍之劈開的開放條件「自己使出１次招式時」以 lockedUntilOwnMove 表示；「容易擊中要害」以 critStage 1 表示；「即使對象為複數，招式的威力也不會降低」以 noSpread 表示；「當噴火龍已經變成超級噴火龍Y時，還會再提高自己的下次物理招式威力增強２階段」以 onUse 的 if: mega 表示。",
      "「看來你有相當的實力」的「受到自己所剩ＨＰ的２０％的傷害」以 loseCurrentHp 20% 表示。",
      "「依攻擊升幅拍組招式↑」遊戲資料沒有倍率數字，依引擎對這類被動既有的估算：每階 +16.7%、最多 +100%。",
      "「首次訓練家招式後變成藍天領域」依官方文本「在訓練家首次使出招式時」編為 afterTrainer firstForTrigger 設定藍天（flying）領域（非 EX）；「訓練家出招後下次不消耗計量槽」編為 afterTrainer 下次計量槽消耗０。",
      "石盤未編碼的格子：附帶回復、藍天領域時攻擊招式威力↓之類只影響我方生存的效果；「招式後招式計量槽增加３」各 40%、「招式後招式次數回復２」30%，依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得兩種（拍組專用潛能餅乾，itemId 540000000626，PotentialLot 711009：招式後招式計量槽增加９；三選一的塔專用潛能餅乾，itemId 542000000028，PotentialLot 707004：效果絕佳時威力提升５／擊中要害時威力提升３／首次上場時賦予物理／特殊增強２）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "沒有極巨化、太晶化或拍組招式後形態轉換。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
