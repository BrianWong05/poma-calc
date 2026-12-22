/* 露璃娜（2021冬季）＆冰砌鵝 — 來源：brybry 遊戲資料表（trainerId 10249400000，2026-12-14 取得，首次推出 2021-12-18）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10249400000",
    "releaseDate": "2021-12-18",
    "name": "露璃娜（2021冬季）＆冰砌鵝",
    "short": "露璃娜（2021冬季）",
    "mon": "冰砌鵝",
    "type": "ice",
    "weak": "fire",
    "role": "tech",
    "exRole": "strikeP",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "冰",
      "伽勒爾",
      "季節服裝",
      "表演家",
      "大姐姐"
    ],
    "themeSkills": [
      {"tag": "冰", "type": "ice", "hp": 24, "atk": 24},
      {"tag": "伽勒爾", "hp": 7, "atk": 4},
      {"tag": "季節服裝", "hp": 8, "atk": 5},
      {"tag": "表演家", "hp": 8, "atk": 5},
      {"tag": "大姐姐", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        89,
        176,
        257,
        587,
        659,
        731,
        947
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
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        12,
        33,
        51,
        128,
        144,
        160,
        208
      ],
      "spe": [
        10,
        43,
        73,
        194,
        218,
        242,
        314
      ]
    },
    "moves": [
      {
        "id": 181,
        "name": "細雪",
        "desc": "有１０％的機率會讓對手陷入冰凍狀態。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 16,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 258,
        "name": "冰雹",
        "desc": "會將天氣變成冰雹。",
        "group": "move",
        "type": "ice",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "hail",
            "ex": false
          }
        ]
      },
      {
        "id": 556,
        "name": "冰柱墜擊",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "ice",
        "cat": "phys",
        "power": 105,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 12494,
        "name": "收下禮物吧！",
        "desc": "提高自己的攻擊２階段。提高自己的擊中要害率１階段。當天氣為冰雹時，還會讓我方全體拍組變成附帶回復狀態。",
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
        ],
        "notes": "「當天氣為冰雹時，還會讓我方全體拍組變成附帶回復狀態」：附帶回復狀態尚未模擬。"
      }
    ],
    "startForm": "ice",
    "forms": {
      "ice": {
        "name": "結凍頭"
      },
      "noice": {
        "name": "解凍頭",
        "byFoe": true,
        "scale": {
          "hp": 100,
          "atk": 100,
          "def": 90,
          "spa": 110,
          "spd": 90,
          "spe": 150
        }
      }
    },
    "sync": {
      "id": 87800,
      "name": "迎頭沖垮之冰之衝擊",
      "desc": "當天氣為冰雹時，威力會提高。",
      "group": "sync",
      "type": "ice",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "weather",
            "key": "hail"
          },
          "mult": 2,
          "label": "冰雹天氣"
        }
      ],
      "notes": "「當天氣為冰雹時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼，同其他拍組既有的做法；這是推測。"
    },
    "max": null,
    "passives": [
      {
        "id": 17010501,
        "name": "冰雹無效",
        "desc": "不會受到冰雹所造成的傷害。",
        "notes": "我方不會受到冰雹傷害：只影響我方受傷，不影響輸出，未模擬。"
      },
      {
        "id": 12010503,
        "name": "冰雹時招式計量槽加速３",
        "desc": "當天氣為冰雹時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 3,
            "cond": {
              "k": "weather",
              "key": "hail"
            }
          }
        ]
      },
      {
        "id": 99010701,
        "name": "結凍頭",
        "desc": "當自己為「結凍頭」時僅限１次，在受到物理招式攻擊時不會產生傷害。該效果發動時，寶可夢將從「結凍頭」變成「解凍頭」。當自己為「解凍頭」 且使出「冰雹」時， 會變成「結凍頭」。",
        "notes": "形態被動（MonsterBase.formPassiveId）。受到物理招式攻擊就變成解凍頭，計算頁也可以手動變；「受到物理招式攻擊時不會產生傷害」不影響輸出，未模擬。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 258,
            "requireHit": true,
            "do": [
              {
                "op": "form",
                "form": "ice"
              }
            ]
          },
          {
            "on": "hitByMove",
            "foeMoveCat": "phys",
            "if": {
              "k": "form",
              "form": "ice"
            },
            "do": [
              {
                "op": "form",
                "form": "noice"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1024940000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024940001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024940002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024940003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024940004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024940005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024940006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024940007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024940008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024940009,
        "x": 3, "y": 1, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "細雪：威力+4",
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1024940010,
        "x": 2, "y": 2, "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "細雪：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 181,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 181,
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
        "cell": 1024940011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "細雪：威力+4",
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1024940012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "細雪：威力+4",
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1024940013,
        "x": 2, "y": 3, "z": -5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "結凍頭時攻擊時速度提升４",
        "kind": "passive",
        "effect": {
          "id": 18097504,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1,
                  "chance": 0.5
                }
              ],
              "if": {
                "k": "form",
                "form": "ice"
              }
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當自己為結凍頭且使出招式攻擊成功時，有５０％的機率會提高自己的速度１階段。"
      },
      {
        "cell": 1024940014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依速度升幅威力提升",
        "kind": "passive",
        "effect": {
          "id": 13012301,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1024940015,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "細雪：異常機率提升１",
        "kind": "passive",
        "moveId": 181,
        "effect": {
          "id": 22010101,
          "moveId": 181,
          "statusChanceMultiplier": 2,
          "statusFamily": "abnormal",
          "notes": "異常機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２，細雪的冰凍 10% 變 20%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1024940016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "結凍頭時效果絕佳時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13016003,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "and",
                "of": [
                  "superEffective",
                  {
                    "k": "form",
                    "form": "ice"
                  }
                ]
              }
            }
          ],
          "notes": "階級 3 × 10% = +30%（引擎通用規則，遊戲資料沒有給百分比）。"
        },
        "encoded": true,
        "desc": "當自己為結凍頭且招式的效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1024940017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024940018,
        "x": -3, "y": 1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1024940019,
        "x": -2, "y": 0, "z": 2,
        "energy": 5,
        "orbs": 60,
        "name": "冰柱墜擊：命中率+10",
        "kind": "accuracy",
        "moveId": 556,
        "value": 10
      },
      {
        "cell": 1024940020,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1024940021,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024940022,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "冰雹時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040301,
          "notes": "冰雹時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為冰雹時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1024940023,
        "x": -3, "y": -1, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "冰雹：招式後招式次數回復４",
        "kind": "passive",
        "moveId": 258,
        "effect": {
          "id": 13060204,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 258,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 258,
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。冰雹要消耗計量槽，是一般的寶可夢招式，所以用 afterMove（不是 afterTrainer）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024940024,
        "x": -1, "y": -2, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式瞄準要害１",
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
        "cell": 1024940025,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰雹時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13011403,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ],
          "notes": "階級 3 × 10% = +30%（引擎通用規則，遊戲資料沒有給百分比）。範圍編為寶可夢招式（scope move，不含拍組招式），同其他拍組的天氣威力被動。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，會提高招式的威力。"
      },
      {
        "cell": 1024940026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024940027,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024940028,
        "x": 2, "y": -2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024940029,
        "x": 1, "y": -2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "細雪：威力+4",
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1024940030,
        "x": 3, "y": -3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "細雪：威力+4",
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1024940031,
        "x": 2, "y": -3, "z": 1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1024940032,
        "x": 1, "y": -3, "z": 2,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "冰雹：寶可夢使出變化招式時攻擊提升Ｇ４",
        "kind": "passive",
        "moveId": 258,
        "effect": {
          "id": 18097604,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 258,
              "cat": "status",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，有５０％的機率會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1024940033,
        "x": 3, "y": -4, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "收下禮物吧！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12494,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12494,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12494,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式或道具，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024940034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時擊中要害率提升１",
        "kind": "passive",
        "effect": {
          "id": 18041901,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1024940035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024940036,
        "x": -2, "y": 3, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "冰柱墜擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 556,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 556,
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
        "cell": 1024940037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024940038,
        "x": -3, "y": 4, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1024940039,
        "x": -2, "y": 4, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1024940040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1024940041,
        "x": -1, "y": 4, "z": -3,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024940042,
        "x": -2, "y": 5, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1024940043,
        "x": -3, "y": 6, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "冰雹：招式後速度提升Ｇ１",
        "kind": "passive",
        "moveId": 258,
        "effect": {
          "id": 18044101,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 258,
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
        "cell": 1024940044,
        "x": -1, "y": 5, "z": -4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "冰柱墜擊：妨害機率提升１",
        "kind": "passive",
        "moveId": 556,
        "effect": {
          "id": 22010201,
          "moveId": 556,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２，冰柱墜擊的畏縮 30% 變 60%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1024940045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰雹：招式後下次效果絕佳威力提升９",
        "kind": "passive",
        "moveId": 258,
        "effect": {
          "id": 17043509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 258,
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
        "cell": 1024940046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "迎頭沖垮之冰之衝擊：威力+25",
        "kind": "power",
        "moveId": 87800,
        "value": 25
      },
      {
        "cell": 1024940047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "迎頭沖垮之冰之衝擊：威力+25",
        "kind": "power",
        "moveId": 87800,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        "notes": "塔專用潛能餅乾（itemId 540000000338，PotentialLot 707006 三選一之一）。擊中要害時威力提升３ = 階級 3 × 10%。"
      },
      {
        "key": "ex16010305",
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000338，PotentialLot 707006 三選一之一）。拍組招式效果絕佳時威力↑５ = 階級 5 × 10%。"
      },
      {
        "key": "ex17085605",
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 5,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000338，PotentialLot 707006 三選一之一）。說明文字的「下次拍組招式威力增強」在資料表以訊息標籤顯示，依同名被動補上。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（季節）：Trainer 表 exclusivity 3、PoMaTools meta.exclusivity 3。首次推出日期 2021-12-18 取自 PoMaTools meta._startDate 1639807200000（UTC 06:00），資料版本 brybry 2.75。",
      "體系 戰術型（Trainer.role 3）／EX體系 strikeP（exRole 0，0 是有效值，不是「沒有」）：這個版本的 Trainer 表沒有 exRole／EX 欄位（舊拍組在 v2.70 才補上 EX 體系，見 PoMaTools date.exRoleDate 2026/07/07），exRole 取自 PoMaTools（meta.exRole 0）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。",
      "冰砌鵝的形態（遊戲表 MonsterVariation form 2）：開場是結凍頭，受到物理招式攻擊時變成解凍頭（能力值倍率 攻擊 100%、防禦 90%、特攻 110%、特防 90%、速度 150%，乘在等級能力值＋潛力＋EX 體系＋裝備上，跟超級進化同一個位置；遊戲內沒有實測過），解凍頭使出冰雹會變回結凍頭。「結凍頭時…」的兩個石盤被動在解凍頭時不會作用。計算頁可以加一筆對手行動，也可以手動選。",
      "收下禮物吧！「當天氣為冰雹時，還會讓我方全體拍組變成附帶回復狀態」：附帶回復只影響我方 HP，未模擬，因此這招只編碼攻擊提升２階段和擊中要害率提升１階段。",
      "迎頭沖垮之冰之衝擊「當天氣為冰雹時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼，同其他拍組既有的做法；這是推測。",
      "沒有模擬的效果：冰雹無效、冰雹時 HP 回復（只影響我方 HP）。「冰雹時招式計量槽加速３」用引擎的 gaugeAccel（n 3）；「冰雹時威力提升３」依通用規則階級 × 10% = +30%，範圍編為寶可夢招式。",
      "「異常機率提升１」（細雪的冰凍 10%）和「妨害機率提升１」（冰柱墜擊的畏縮 30%）沿用本專案既有的「等級 + 1」約定，倍率 ×2；這是推測。",
      "「招式後招式計量槽增加３」（40%）、「招式後招式次數回復２／４」（30%／50%）、「結凍頭時攻擊時速度提升４」（50%）、「寶可夢使出變化招式時攻擊提升Ｇ４」（50%）依 MoveAndPassiveSkillDigit 的機率，以「有機率的追加效果」設定表示；細雪的冰凍 10%、冰柱墜擊的畏縮 30% 同理。",
      "冰雹（258）要消耗招式計量槽（2），是一般的寶可夢招式，石盤「冰雹：招式後招式次數回復４」因此用 afterMove；收下禮物吧！（12494）是訓練家招式，石盤「招式後招式次數回復２」用 afterTrainer。",
      "「依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000338，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。",
      "沒有極巨化、超級進化、太晶化或超覺醒資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
