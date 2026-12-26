/* 莉佳（2025春季）＆蘭螳花 — 來源：brybry 遊戲資料表（trainerId 10008410000，2026-12-14 取得，首次推出 2025-02-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10008410000",
    "releaseDate": "2025-02-02",
    "name": "莉佳（2025春季）＆蘭螳花",
    "short": "莉佳（2025春季）",
    "mon": "蘭螳花",
    "type": "grass",
    "weak": "flying",
    "role": "tech",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "strikeS",
    "tags": [
      "草",
      "關都",
      "道館館主",
      "季節服裝",
      "表演家"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 24,
        "type": "grass",
        "atk": 24
      },
      {
        "tag": "關都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "道館館主",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "表演家",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        98,
        170,
        239,
        514,
        574,
        634,
        814
      ],
      "atk": [
        14,
        54,
        93,
        247,
        279,
        311,
        407
      ],
      "def": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spa": [
        23,
        75,
        123,
        310,
        350,
        390,
        510
      ],
      "spd": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        10,
        50,
        89,
        243,
        275,
        307,
        403
      ]
    },
    "moves": [
      {
        "id": 437,
        "name": "飛葉風暴",
        "desc": "降低自己的特攻２階段。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 136,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": -2,
            "chance": 1
          }
        ],
        "notes": "「降低自己的特攻２階段」以 onHit 自身降階編碼；被動「愛的回禮」會把這次降低反過來，見該被動。"
      },
      {
        "id": 18501,
        "name": "木子果",
        "desc": "解除我方的異常狀態。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 3,
        "target": "ally1",
        "onUse": [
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
      },
      {
        "id": 6107,
        "name": "能量球・繚亂",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】無攻擊必定會命中。使出此招式攻擊且自己的「木子果」的剩餘次數為３時，會減少該使用次數３次並發揮下列３種效果。威力提高。（威力提升＋４００％。）降低對手的特攻和特防３階段。回復自己的ＨＰ，約為自己最大ＨＰ的３０％。使出此招式攻擊且自己的「木子果」的剩餘次數為２時，會減少該使用次數２次並發揮下列３種效果。威力提高。（威力提升＋２００％。）降低對手的特攻和特防２階段。回復自己的ＨＰ，約為自己最大ＨＰ的２０％。使出此招式攻擊且自己的「木子果」的剩餘次數為１時，會減少該使用次數１次並發揮下列３種效果。威力提高。（威力提升＋５０％。）降低對手的特攻和特防１階段。回復自己的ＨＰ，約為自己最大ＨＰ的１０％。使出此招式攻擊且自己的「木子果」的剩餘次數為０時，有１０％的機率會降低對手的特防１階段。",
        "group": "buddy",
        "type": "grass",
        "cat": "spec",
        "power": 100,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "opensOnceStatRaised": "spa",
        "powerIf": [
          {
            "cond": {
              "k": "usesLeft",
              "moveId": 18501,
              "n": 3
            },
            "mult": 5,
            "label": "木子果剩餘次數３（威力＋４００％）"
          },
          {
            "cond": {
              "k": "usesLeft",
              "moveId": 18501,
              "n": 2
            },
            "mult": 3,
            "label": "木子果剩餘次數２（威力＋２００％）"
          },
          {
            "cond": {
              "k": "usesLeft",
              "moveId": 18501,
              "n": 1
            },
            "mult": 1.5,
            "label": "木子果剩餘次數１（威力＋５０％）"
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.1,
            "if": {
              "k": "usesLeft",
              "moveId": 18501,
              "n": 0
            }
          },
          {
            "op": "spendUse",
            "moveId": 18501,
            "if": {
              "k": "usesLeft",
              "moveId": 18501,
              "n": 3
            },
            "effects": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -3,
                "chance": 1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -3,
                "chance": 1
              },
              {
                "op": "healMaxHp",
                "percent": 30
              },
              {
                "op": "spendUse",
                "moveId": 18501,
                "effects": [
                  {
                    "op": "spendUse",
                    "moveId": 18501,
                    "effects": []
                  }
                ]
              }
            ]
          },
          {
            "op": "spendUse",
            "moveId": 18501,
            "if": {
              "k": "usesLeft",
              "moveId": 18501,
              "n": 2
            },
            "effects": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -2,
                "chance": 1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -2,
                "chance": 1
              },
              {
                "op": "healMaxHp",
                "percent": 20
              },
              {
                "op": "spendUse",
                "moveId": 18501,
                "effects": []
              }
            ]
          },
          {
            "op": "spendUse",
            "moveId": 18501,
            "if": {
              "k": "usesLeft",
              "moveId": 18501,
              "n": 1
            },
            "effects": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1,
                "chance": 1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1,
                "chance": 1
              },
              {
                "op": "healMaxHp",
                "percent": 10
              }
            ]
          }
        ],
        "notes": "開放條件「自己的特攻處於提高狀態時」以 opensOnceStatRaised 表示（特攻提高過一次就開放）；封印條件為「無」。木子果（18501）剩餘次數為 3／2／1 時，這招會一次消耗 3／2／1 次並套用威力 +400%／+200%／+50%（以 powerIf 的 usesLeft 條件 ×5／×3／×1.5 表示）、降低對手特攻和特防 3／2／1 階段；剩餘次數為 0 時有 10% 機率降低對手特防 1 階段（依「有機率的追加效果」設定，預設當作沒發生）。引擎的 spendUse 一次只消耗 1 次，所以用巢狀 spendUse 消耗 3／2／1 次；onHit 的檢查順序是剩餘 0、3、2、1 次（先處理「不消耗」的 0 次，再由多到少），避免消耗後（或消耗到 0 次時「首次樹果次數為０時樹果次數回復３」補回 3 次後）被下一個檔位誤判而重複觸發。"
      },
      {
        "id": 10088,
        "name": "開花結果吧",
        "desc": "提高自己的特攻４階段。提高自己的命中率１階段。提高自己的擊中要害率３階段。",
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
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 115200,
      "name": "孕育色彩鮮艷的感謝之草之光線",
      "desc": "自己的特攻提高得越多，威力就越大。",
      "group": "sync",
      "type": "grass",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spa",
      "notes": "「自己的特攻提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎既有的 powerByStatStage（每階 +16.7%、最多 ×2）估算。"
    },
    "max": null,
    "passives": [
      {
        "id": 99021601,
        "name": "愛的回禮",
        "desc": "當自己的能力降低時，不但不會降低反而等量提高該能力，並提高自己的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "ownStatDrop",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "reverseStatDrop": true,
        "notes": "「當自己的能力降低時，不但不會降低反而等量提高該能力，並提高自己的下次特殊招式威力增強１階段」：能力降低由引擎的 reverseStatDrop 改成等量提高，下次特殊招式威力增強以 ownStatDrop 觸發。自己的招式（飛葉風暴的特攻 −2）和對手造成的降低都算。"
      },
      {
        "id": 99021701,
        "name": "贈送的花束",
        "desc": "當使出「飛葉風暴」攻擊成功時，會幫自己有樹果效果的招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "moveId": 437,
            "do": [
              {
                "op": "restoreUse",
                "moveId": 18501,
                "n": 1
              }
            ]
          }
        ],
        "notes": "「有樹果效果的招式」指木子果（18501）。"
      },
      {
        "id": 99010501,
        "name": "傷害貫通攻擊",
        "desc": "攻擊時將會發揮下列所有效果。無視對手可減輕傷害的被動技能。無視對手可避免被攻擊擊中要害的被動技能。無視對手的挺住狀態。",
        "ignoreFoePassiveDR": true,
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR 表示：引擎裡對手的減傷被動只有道館夏伯第 3 輪起的「晴天時攻擊招式威力↓５」，這組拍組的寶可夢招式不受它影響。對手場地的減輕物理／特殊傷害是場地效果、不是被動，照算。無視對手避免要害的被動和挺住的部分不用編碼：第 5 次道館的對手都沒有這兩種。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000841000,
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
        "cell": 1000841001,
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
        "cell": 1000841002,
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
        "cell": 1000841003,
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
        "cell": 1000841004,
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
        "cell": 1000841005,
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
        "cell": 1000841006,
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
        "cell": 1000841007,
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
        "cell": 1000841008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000841009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000841010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "飛葉風暴：威力+3",
        "kind": "power",
        "moveId": 437,
        "value": 3
      },
      {
        "cell": 1000841011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "飛葉風暴：威力+3",
        "kind": "power",
        "moveId": 437,
        "value": 3
      },
      {
        "cell": 1000841012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "飛葉風暴：威力+3",
        "kind": "power",
        "moveId": 437,
        "value": 3
      },
      {
        "cell": 1000841013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "飛葉風暴：攻擊時賦予麻痺４",
        "kind": "passive",
        "moveId": 437,
        "effect": {
          "id": 17049704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 437,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "paralysis",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入麻痺狀態。"
      },
      {
        "cell": 1000841014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "飛葉風暴：攻擊時下次不消耗計量槽或賦予特殊增強(１)",
        "kind": "passive",
        "moveId": 437,
        "effect": {
          "id": 17068801,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 437,
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "freeNext",
                        "who": "self"
                      }
                    ],
                    [
                      {
                        "op": "upNext",
                        "who": "self",
                        "cat": "spec",
                        "n": 1
                      }
                    ]
                  ],
                  "best": 1
                }
              ]
            }
          ],
          "notes": "「讓自己變成下次計量槽消耗０狀態，或提高自己的下次特殊招式威力增強１階段」是二選一，依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時取特殊增強，擲骰時各一半（遊戲資料沒有機率，是假設）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態，或提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1000841015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "開花結果吧：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10088,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10088,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10088,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000841016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "飛葉風暴：攻擊時賦予拍組招式增強(２)９",
        "kind": "passive",
        "moveId": 437,
        "effect": {
          "id": 17077809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 437,
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的下次拍組招式威力增強２階段。"
      },
      {
        "cell": 1000841017,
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
        "cell": 1000841018,
        "x": -3,
        "y": 1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000841019,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000841020,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "飛葉風暴：威力+3",
        "kind": "power",
        "moveId": 437,
        "value": 3
      },
      {
        "cell": 1000841021,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "飛葉風暴：威力+3",
        "kind": "power",
        "moveId": 437,
        "value": 3
      },
      {
        "cell": 1000841022,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1000841023,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "飛葉風暴：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 437,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 437,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000841024,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "飛葉風暴：攻擊時特攻特防↓９",
        "kind": "passive",
        "moveId": 437,
        "effect": {
          "id": 18120609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 437,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻和特防１階段。"
      },
      {
        "cell": 1000841025,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "飛葉風暴：攻擊時賦予畏縮３",
        "kind": "passive",
        "moveId": 437,
        "effect": {
          "id": 17041303,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 437,
              "do": [
                {
                  "op": "status",
                  "who": "target",
                  "kind": "flinch",
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1000841026,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000841027,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000841028,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000841029,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "能量球・繚亂：威力+4",
        "kind": "power",
        "moveId": 6107,
        "value": 4
      },
      {
        "cell": 1000841030,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "能量球・繚亂：威力+4",
        "kind": "power",
        "moveId": 6107,
        "value": 4
      },
      {
        "cell": 1000841031,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "開花結果吧：招式後賦予特殊增強(１)９",
        "kind": "passive",
        "moveId": 10088,
        "effect": {
          "id": 17048709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10088,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。開花結果吧是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1000841032,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次樹果次數為０時樹果次數回復３",
        "kind": "passive",
        "effect": {
          "id": 13062103,
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 18501,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 18501,
                  "n": 3
                }
              ]
            }
          ],
          "notes": "「有樹果效果的招式」指木子果（18501）。"
        },
        "encoded": true,
        "desc": "當自己有樹果效果的招式的使用次數首次變成０時，會幫此種招式的使用次數回復３次。"
      },
      {
        "cell": 1000841033,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1000841034,
        "x": 2,
        "y": -4,
        "z": 2,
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
        "cell": 1000841035,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000841036,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000841037,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000841038,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "混亂無效",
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
        "cell": 1000841039,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "能量球・繚亂：威力+4",
        "kind": "power",
        "moveId": 6107,
        "value": 4
      },
      {
        "cell": 1000841040,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "能量球・繚亂：威力+4",
        "kind": "power",
        "moveId": 6107,
        "value": 4
      },
      {
        "cell": 1000841041,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "能量球・繚亂：威力+4",
        "kind": "power",
        "moveId": 6107,
        "value": 4
      },
      {
        "cell": 1000841042,
        "x": -2,
        "y": 5,
        "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1000841043,
        "x": -3,
        "y": 6,
        "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時異常無效",
        "kind": "passive",
        "effect": {
          "id": 17011001,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": "sunny"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，不會陷入異常狀態。"
      },
      {
        "cell": 1000841044,
        "x": -1,
        "y": 5,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特防降幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16011601,
          "power": [
            {
              "scope": "sync",
              "stat": "spd",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011601），對手特防 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1000841045,
        "x": -2,
        "y": 6,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時樹果次數回復９",
        "kind": "passive",
        "effect": {
          "id": 13062209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 18501,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動；「有樹果效果的招式」指木子果（18501）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會幫自己有樹果效果的招式的使用次數回復１次。"
      },
      {
        "cell": 1000841046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "孕育色彩鮮艷的感謝之草之光線：威力+25",
        "kind": "power",
        "moveId": 115200,
        "value": 25
      },
      {
        "cell": 1000841047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "孕育色彩鮮艷的感謝之草之光線：威力+25",
        "kind": "power",
        "moveId": 115200,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex21010101",
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。",
        "notes": "專屬潛能餅乾 itemId 540000000100（PotentialLot 60116，單一技能）。"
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
        "notes": "專屬潛能餅乾 itemId 540000000540（PotentialLot 707006 三選一）；等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。"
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
                "who": "self",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ]
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 技術型（Trainer.role 3，引擎 tech）。這個拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 特殊攻擊型（引擎 strikeS）取自 PoMaTools（meta.exRole 1，_exRoleDate 與 _startDate 同為 2025-02-02，這組推出時就有 EX 體系；數字 1 直接對應引擎 role 編號）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2025-02-02 取自 PoMaTools 的 _startDate（1738476000000，UTC 06:00），資料版本 brybry（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools features 都是 false），所以 max、saPassive 為 null。",
      "招式：飛葉風暴（威力 136、命中 90、耗 3 條計量槽，使出後自己特攻 −2）、木子果（Move.user 寶可夢、u3=2、不耗計量槽、使用次數 3，歸類 item，解除我方異常狀態以 cure 編碼）、能量球・繚亂（夥伴招式，詳見該招式的 notes）、開花結果吧（訓練家招式，不耗計量槽、使用次數 1，自己特攻 +4、命中率 +1、擊中要害率 +3）。拍組招式「孕育色彩鮮艷的感謝之草之光線」威力 200，威力隨特攻提高階數上升（powerByStatStage 沿用既有估算）。",
      "被動「愛的回禮」（能力被降低時反而等量提高）用引擎的 reverseStatDrop 反轉（飛葉風暴的特攻 −2 變成 +2），下次特殊招式威力增強 +1 以 ownStatDrop 觸發；「贈送的花束」「首次樹果次數為０時樹果次數回復３」「攻擊時樹果次數回復９」把木子果的使用次數補回來，能讓能量球・繚亂再次吃到高階的消耗檔位。",
      "「傷害貫通攻擊」用 ignoreFoePassiveDR：不受道館夏伯「晴天時攻擊招式威力↓５」影響；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。專屬幸運技能「擊中要害無效」沒有模擬。",
      "「攻擊時賦予麻痺４」50%、「招式後招式次數回復２」30%、「招式後招式計量槽增加２」30%、「攻擊時賦予畏縮３」40% 都依「有機率的追加效果」設定表示（預設當作沒發生）；等級 9 的被動視為必定發動。「依特攻升幅威力提升」依官方效果資料 13014901，招式每階 +5%、最多 +30%。「依對手特防降幅拍組招式↑」依官方效果資料 16011601 逐階計算。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。主題技能（草、關都、道館館主、季節服裝、表演家）：草是 HP +24 與草屬性攻擊／特攻 +24（TeamSkillEffect 40010001 與 40020005），其餘四個是 HP 加成與攻擊／特攻（40010001、40030001）；數值取等級 4，與 PoMaTools 一致。專屬幸運技能：PotentialItem 540000000100（PotentialLot 60116，擊中要害無效）、540000000540（PotentialLot 707006，擊中要害時威力提升３／拍組招式效果絕佳時威力↑５／首次上場時拍組招式增強５ 三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
