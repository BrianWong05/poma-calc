/* N（2022夏季）＆索羅亞克 — 來源：brybry 遊戲資料表（trainerId 10089410000，2026-12-14 取得，首次推出 2022-06-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10089410000",
    "releaseDate": "2022-06-30",
    "name": "N（2022夏季）＆索羅亞克",
    "short": "N（2022夏季）",
    "mon": "索羅亞克",
    "type": "dark",
    "weak": "fighting",
    "role": "strikeS",
    "exRole": "tech",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "惡",
      "合眾",
      "季節服裝",
      "不可思議的力量",
      "合眾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "type": "dark",
        "atk": 30
      },
      {
        "tag": "合眾",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "不可思議的力量",
        "atk": 9
      },
      {
        "tag": "合眾的冒險",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        85,
        153,
        216,
        469,
        525,
        581,
        749
      ],
      "atk": [
        14,
        63,
        108,
        295,
        335,
        375,
        495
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
        20,
        78,
        132,
        352,
        400,
        448,
        592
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
        18,
        65,
        110,
        286,
        322,
        358,
        466
      ]
    },
    "moves": [
      {
        "id": 539,
        "name": "暗黑爆破",
        "desc": "有４０％的機率會降低對手的命中率１階段。",
        "group": "move",
        "type": "dark",
        "cat": "spec",
        "power": 166,
        "acc": 95,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1,
            "chance": 0.4
          }
        ],
        "notes": "降低對手命中率的 40％ 機率依「有機率的追加效果」設定（預設當作沒發生）。"
      },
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
        "id": 555,
        "name": "大聲咆哮",
        "desc": "降低對手的特攻１階段。",
        "group": "move",
        "type": "dark",
        "cat": "spec",
        "power": 39,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1
          }
        ]
      },
      {
        "id": 10899,
        "name": "沉浸幻影裡吧……！",
        "desc": "提高自己的特攻６階段。提高自己的閃避率２階段。",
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
            "stat": "spa",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 90400,
      "name": "守護夢想的願景之惡之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dark",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "notes": "「沒有追加效果」，威力 250。EX 體系技術型（tech）的拍組招式威力 ×1.5 由引擎依 exRole 套用。"
    },
    "max": null,
    "passives": [
      {
        "id": 13015001,
        "name": "無傷上場時下次效果絕佳威力提升",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "seNext",
                "who": "self"
              }
            ],
            "if": "unscathed"
          }
        ],
        "notes": "「ＨＰ全滿的狀態上場時」：引擎假設拍組 HP 全滿（unscathed 條件），上場時一律發動。"
      },
      {
        "id": 17048509,
        "name": "拍組招式後下次效果絕佳威力提升９",
        "desc": "使出拍組招式後，會讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "seNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "名稱尾數９只是等級標記，說明文字沒有數值。"
      },
      {
        "id": 17043201,
        "name": "拍組招式後下次計量槽消耗０",
        "desc": "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterSync",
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
        "cell": 1008941000,
        "x": 1,
        "y": 0,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1008941001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1008941002,
        "x": 0,
        "y": -1,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1008941003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1008941004,
        "x": -1,
        "y": 1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1008941005,
        "x": 0,
        "y": 1,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008941006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1008941007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1008941008,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "暗黑爆破：命中率+5",
        "kind": "accuracy",
        "moveId": 539,
        "value": 5
      },
      {
        "cell": 1008941009,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1008941010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "暗黑爆破：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 539,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 539,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1008941011,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "暗黑爆破：威力+2",
        "kind": "power",
        "moveId": 539,
        "value": 2
      },
      {
        "cell": 1008941012,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "暗黑爆破：威力+2",
        "kind": "power",
        "moveId": 539,
        "value": 2
      },
      {
        "cell": 1008941013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "暗黑爆破：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 539,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 539,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1008941014,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1008941015,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手命中率下降時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13017503,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatDown",
                "stat": "acc"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件是目標對手的命中率階段小於 0。"
        },
        "encoded": true,
        "desc": "當對手的命中率降低時，會提高自己的招式的威力。"
      },
      {
        "cell": 1008941016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "暗黑爆破：下降機率提升１",
        "kind": "passive",
        "moveId": 539,
        "effect": {
          "id": 22010301,
          "statDropChanceMultiplier": 2,
          "notes": "下降機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。只提高暗黑爆破本身的追加效果：暗黑爆破的命中率−1 40% → 80%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1008941017,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008941018,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "大聲咆哮：命中率+5",
        "kind": "accuracy",
        "moveId": 555,
        "value": 5
      },
      {
        "cell": 1008941019,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1008941020,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1008941021,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "name": "大聲咆哮：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 555,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 555,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1008941022,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 3,
        "orbs": 36,
        "name": "大聲咆哮：威力+4",
        "kind": "power",
        "moveId": 555,
        "value": 4
      },
      {
        "cell": 1008941023,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "大聲咆哮：威力+4",
        "kind": "power",
        "moveId": 555,
        "value": 4
      },
      {
        "cell": 1008941024,
        "x": -2,
        "y": -3,
        "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "大聲咆哮：對手中招後特攻下降４",
        "kind": "passive",
        "moveId": 555,
        "effect": {
          "id": 18042204,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 555,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → 50％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會降低對手的特攻１階段。"
      },
      {
        "cell": 1008941025,
        "x": -3,
        "y": -3,
        "z": 6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "大聲咆哮：效果絕佳時威力提升９",
        "kind": "passive",
        "moveId": 555,
        "effect": {
          "id": 13010409,
          "power": [
            {
              "scope": "move",
              "value": 0.9,
              "cond": "superEffective",
              "moveId": 555
            }
          ],
          "notes": "效果絕佳時威力提升９ = 階級 9 × 10% = +90%。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1008941026,
        "x": -1,
        "y": -4,
        "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特攻降幅拍組招式威力↑",
        "kind": "passive",
        "effect": {
          "id": 16012801,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16012801），對手特攻 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1008941027,
        "x": -2,
        "y": -4,
        "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後計數加速１",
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
        "cell": 1008941028,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "特攻下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1008941029,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008941030,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "大聲咆哮：威力+4",
        "kind": "power",
        "moveId": 555,
        "value": 4
      },
      {
        "cell": 1008941031,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "大聲咆哮：威力+4",
        "kind": "power",
        "moveId": 555,
        "value": 4
      },
      {
        "cell": 1008941032,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "要害攻擊＋：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 13060202,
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
        "cell": 1008941033,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "大聲咆哮：威力+4",
        "kind": "power",
        "moveId": 555,
        "value": 4
      },
      {
        "cell": 1008941034,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "首次拍組招式後場地招式計量槽加速",
        "kind": "passive",
        "effect": {
          "id": 19020501,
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
        "cell": 1008941035,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手失敗時計數加速２",
        "kind": "passive",
        "effect": {
          "id": 15010902,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，有３０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1008941036,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手命中率下降時拍組招式威力提升５",
        "kind": "passive",
        "effect": {
          "id": 16015205,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatDown",
                "stat": "acc"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件是目標對手的命中率階段小於 0。"
        },
        "encoded": true,
        "desc": "當對手的命中率降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1008941037,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1008941038,
        "x": -3,
        "y": 2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008941039,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "暗黑爆破：威力+2",
        "kind": "power",
        "moveId": 539,
        "value": 2
      },
      {
        "cell": 1008941040,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "暗黑爆破：威力+2",
        "kind": "power",
        "moveId": 539,
        "value": 2
      },
      {
        "cell": 1008941041,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "暗黑爆破：威力+2",
        "kind": "power",
        "moveId": 539,
        "value": 2
      },
      {
        "cell": 1008941042,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1008941043,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "沉浸幻影裡吧……！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10899,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10899,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10899,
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
        "cell": 1008941044,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時命中率下降Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18046101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "acc",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的命中率１階段。"
      },
      {
        "cell": 1008941045,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依特攻升幅威力提升",
        "kind": "passive",
        "effect": {
          "id": 13014901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13014901）：自己的特攻每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1008941046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "守護夢想的願景之惡之光線：威力+25",
        "kind": "power",
        "moveId": 90400,
        "value": 25
      },
      {
        "cell": 1008941047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "守護夢想的願景之惡之光線：威力+25",
        "kind": "power",
        "moveId": 90400,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12010801",
        "id": 12010801,
        "name": "首次上場時場地招式計量槽加速",
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ],
        "notes": "Ｎ（２０２２夏季）專用潛能餅乾１（itemId 540000000062，PotentialLot 60078）。"
      },
      {
        "key": "ex99032401",
        "id": 99032401,
        "name": "Ｎ（２０２２夏季）的全力以赴",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。當效果絕佳時，會提高該招式或拍組招式的威力。",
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
        ],
        "power": [
          {
            "scope": "moveAndSync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾２（itemId 540000000147，PotentialLot 707018）。PassiveSkillChild：15010101 首次上場時計數加速１、13016405 寶可夢招式及拍組招式效果絕佳時威力↑５；效果絕佳 +50% 用階級 × 10%（通用規則），範圍 moveAndSync。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000366，PotentialLot 707004 三選一之一）。效果絕佳時威力提升５ = 階級 5 × 10%。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000366，PotentialLot 707004 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000366，PotentialLot 707004 三選一之一）。"
      },
      {
        "key": "ex15014501",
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
        "notes": "寶可夢３０週年Ｎ（２０２２夏季）專用潛能餅乾（itemId 540000000673，PotentialLot 807001）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。Trainer.role 1（引擎 strikeS）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系取自 PoMaTools（meta.exRole 3 = tech，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2022-06-30 取自 PoMaTools 的 _startDate（1656568800000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null。",
      "「要害攻擊＋」是道具類招式（Move 表 user Pokemon、u3 = 2，group item，使用次數 2，不耗計量槽）；「沉浸幻影裡吧……！」是訓練家招式（使用次數 1，不耗計量槽）。石盤上掛在它們身上的「招式後招式次數回復２」依規則用 afterTrainer 加 moveId。",
      "暗黑爆破降低對手命中率的 40％ 機率、石盤「招式後招式計量槽增加３」（40％）、「招式後招式次數回復２」（30％）、「對手中招後特攻下降４」（50％）都依「有機率的追加效果」設定表示（預設當作沒發生）。暗黑爆破上有兩格「招式後招式計量槽增加３」（cellId 1008941010、1008941013），都依資料編碼；兩格同時選取時，引擎會各自判定一次，遊戲內是否疊加沒有資料可證。",
      "石盤「下降機率提升１」：依「等級＋1」約定編成 ×２（暗黑爆破降低命中率 40% → 80%），是推測。",
      "「解除異常狀態」以 cureFirst 表示（首次陷入時馬上解除）；「特攻下降無效」以 statImmune 表示。",
      "「對手命中率下降時威力提升３」用階級 × 10% = +30%、「對手命中率下降時拍組招式威力提升５」用 +50%（FORMAT.md 的規則），條件是目標的命中率階段小於 0；「依特攻升幅威力提升」依官方效果資料 13014901，招式每階 +5%、最多 +30%；「效果絕佳時威力提升９」用 +90%。「依對手特攻降幅拍組招式威力↑」依官方效果資料 16012801 逐階計算。",
      "「上場時命中率下降Ｇ１」編成上場時降低對手全體命中率 1 階；「首次上場時」「上場時」都用 battleStart 表示。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）（中心六格沒有）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。這組沒有延伸石盤（PoMaTools 也是 48 格）。",
      "專屬幸運技能：Ｎ（２０２２夏季）專用潛能餅乾１（PotentialItem 540000000062，PotentialLot 60078）：首次上場時場地招式計量槽加速；塔專用潛能餅乾２（540000000147，PotentialLot 707018）：Ｎ（２０２２夏季）的全力以赴（首次上場時計數加速１＋效果絕佳時招式與拍組招式威力↑５）；塔專用潛能餅乾１（540000000366，PotentialLot 707004 三選一）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２；寶可夢３０週年Ｎ（２０２２夏季）專用潛能餅乾（540000000673，PotentialLot 807001）：首次上場時＆首次拍組招式後計數加速１。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
