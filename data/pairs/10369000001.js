/* 烏羽＆灰塵山 — 來源：brybry 遊戲資料表（trainerId 10369000001，2026-12-23 取得，v2.76.0 新增，首次推出 2026-12-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10369000001",
    "releaseDate": "2026-12-31",
    "name": "烏羽＆灰塵山",
    "short": "烏羽（灰塵山）",
    "mon": "灰塵山",
    "type": "poison",
    "weak": "ground",
    "role": "tech",
    "rarity": 4,
    "category": "regular",
    "exRole": null,
    "tags": [
      "毒",
      "卡洛斯",
      "眼鏡"
    ],
    "themeSkills": [
      {"tag": "毒", "hp": 24, "type": "poison", "atk": 24},
      {"tag": "卡洛斯", "hp": 7, "atk": 4},
      {"tag": "眼鏡", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        97,
        165,
        231,
        484,
        540,
        596,
        764
      ],
      "atk": [
        11,
        66,
        117,
        326,
        370,
        414,
        546
      ],
      "def": [
        9,
        29,
        47,
        113,
        129,
        145,
        193
      ],
      "spa": [
        9,
        58,
        103,
        290,
        330,
        370,
        490
      ],
      "spd": [
        9,
        29,
        47,
        113,
        129,
        145,
        193
      ],
      "spe": [
        13,
        52,
        88,
        231,
        263,
        295,
        391
      ]
    },
    "moves": [
      {
        "id": 441,
        "name": "垃圾射擊",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "phys",
        "power": 194,
        "acc": 80,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "poison",
            "chance": 0.3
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
        "notes": "「讓自己變成下次傷害防禦狀態」只影響我方受到的傷害，未模擬。"
      },
      {
        "id": 13699,
        "name": "就讓我好好享受！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的攻擊４階段。提高自己的擊中要害率３階段。",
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
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 132700,
      "name": "不怕弄髒雙手的人不可或缺之毒之衝擊",
      "desc": "對手的能力降低得越多，威力就越大。",
      "group": "sync",
      "type": "poison",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "enemy",
      "notes": "「對手的能力降低得越多，威力就越大」遊戲資料沒有倍率數字，依 Pasionavi 和 ScipocketEX，目標能力降幅合計每階 +120% ÷ 18，18 階達到 ×2.2。"
    },
    "max": null,
    "passives": [
      {
        "id": 22010103,
        "name": "異常機率提升３",
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 4,
        "statusFamily": "abnormal",
        "notes": "異常機率提升３：依官方效果資料 22010103，成功率變成 4 倍（垃圾射擊的中毒 30% → 100%）。"
      },
      {
        "id": 18106609,
        "name": "攻擊中毒中的對手時能力下降２階段９",
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "poison"
            },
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
      {
        "id": 14010101,
        "name": "瀕死時爆炸",
        "desc": "陷入瀕死狀態前會使出大爆炸。",
        "triggers": [
          {
            "on": "beforeFaint",
            "do": [
              {
                "op": "explosion"
              }
            ]
          }
        ],
        "notes": "大爆炸（遊戲表 Move 153：一般屬性物理、威力 350、打全體）照一般招式計算，吃得到招式等級、能力階段和下次物理招式威力增強；這些細節遊戲資料沒有寫，是推測。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1036900100,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1036900101,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1036900102,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1036900103,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1036900104,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1036900105,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1036900106,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1036900107,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1036900108,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1036900109,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1036900110,
        "x": 2, "y": 2, "z": -4,
        "name": "垃圾射擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 441,
        "value": 2
      },
      {
        "cell": 1036900111,
        "x": 1, "y": 3, "z": -4,
        "name": "垃圾射擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 441,
        "value": 2
      },
      {
        "cell": 1036900112,
        "x": 3, "y": 2, "z": -5,
        "name": "垃圾射擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 441,
        "value": 2
      },
      {
        "cell": 1036900113,
        "x": 2, "y": 3, "z": -5,
        "name": "對手中毒傷害增加２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050302,
          "notes": "增加對手受到的中毒及劇毒傷害：持續傷害不在引擎模擬範圍內，未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的中毒及劇毒傷害。"
      },
      {
        "cell": 1036900114,
        "x": 1, "y": 4, "z": -5,
        "name": "對手中毒時拍組招式↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16013509,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1036900115,
        "x": 3, "y": 3, "z": -6,
        "name": "首次上場時拍組招式增強２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17085602,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "sync",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強２階段。"
      },
      {
        "cell": 1036900116,
        "x": 2, "y": 4, "z": -6,
        "name": "首次上場時攻擊↑２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18120402,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1036900117,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1036900118,
        "x": -3, "y": 1, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1036900119,
        "x": -2, "y": 0, "z": 2,
        "name": "垃圾射擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 441,
        "value": 2
      },
      {
        "cell": 1036900120,
        "x": -3, "y": 0, "z": 3,
        "name": "垃圾射擊：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 441,
        "value": 10
      },
      {
        "cell": 1036900121,
        "x": -1, "y": -1, "z": 2,
        "name": "垃圾射擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 441,
        "value": 2
      },
      {
        "cell": 1036900122,
        "x": -2, "y": -1, "z": 3,
        "name": "垃圾射擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 441,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 441,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1036900123,
        "x": -3, "y": -1, "z": 4,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1036900124,
        "x": -1, "y": -2, "z": 3,
        "name": "垃圾射擊：招式後招式計量槽增加９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 441,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 441,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1036900125,
        "x": -2, "y": -2, "z": 4,
        "name": "對手中毒時威力↑３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012703,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "等級 3 → +30%（官方效果資料 13012703）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1036900126,
        "x": 2, "y": -1, "z": -1,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010101,
          "immune": [
            "poison",
            "toxic"
          ]
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1036900127,
        "x": 3, "y": -2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1036900128,
        "x": 2, "y": -2, "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1036900129,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1036900130,
        "x": 3, "y": -3, "z": 0,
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
        "cell": 1036900131,
        "x": 2, "y": -3, "z": 1,
        "name": "速度強化：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1036900132,
        "x": 1, "y": -3, "z": 2,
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
        "cell": 1036900133,
        "x": 3, "y": -4, "z": 1,
        "name": "守住：招式後附帶回復９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復的持續 HP 效果不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1036900134,
        "x": 2, "y": -4, "z": 2,
        "name": "速度強化：招式後速度提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19050,
        "effect": {
          "id": 18044101,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19050,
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
        "cell": 1036900135,
        "x": -1, "y": 2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1036900136,
        "x": -2, "y": 3, "z": -1,
        "name": "速度下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ]
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1036900137,
        "x": -1, "y": 3, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1036900138,
        "x": -3, "y": 4, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1036900139,
        "x": -2, "y": 4, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1036900140,
        "x": -3, "y": 5, "z": -2,
        "name": "垃圾射擊：命中率+10",
        "energy": 5,
        "orbs": 60,
        "kind": "accuracy",
        "moveId": 441,
        "value": 10
      },
      {
        "cell": 1036900141,
        "x": -1, "y": 4, "z": -3,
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
        "cell": 1036900142,
        "x": -2, "y": 5, "z": -3,
        "name": "守住：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 12020103,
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
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1036900143,
        "x": -3, "y": 6, "z": -3,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1036900144,
        "x": -1, "y": 5, "z": -4,
        "name": "瀕死時計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15015001,
          "triggers": [
            {
              "on": "beforeFaint",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「多隊模式時…」的部分這裡用不到，未編碼。"
        },
        "encoded": true,
        "desc": "陷入瀕死狀態前，會讓發動拍組招式所需的行動數減少１次。（多隊模式時，會讓自己以外的任一玩家發動拍組招式所需的行動數減少１次。）"
      },
      {
        "cell": 1036900145,
        "x": -2, "y": 6, "z": -4,
        "name": "首次拍組招式後物理增強２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17074302,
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
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1036900146,
        "x": 0, "y": 3, "z": -3,
        "name": "不怕弄髒雙手的人不可或缺之毒之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 132700,
        "value": 25
      },
      {
        "cell": 1036900147,
        "x": 0, "y": -3, "z": 3,
        "name": "不怕弄髒雙手的人不可或缺之毒之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 132700,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "沒有模擬的部分：守住的下次傷害防禦狀態、附帶回復狀態、對手中毒的持續傷害；石盤保留了這些格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
