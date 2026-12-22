/* 志米（2019冬季）＆章魚桶 — 來源：brybry 遊戲資料表（trainerId 10096100000，2026-12-14 取得，首次推出 2019-12-12）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10096100000",
    "releaseDate": "2019-12-12",
    "name": "志米（2019冬季）＆章魚桶",
    "short": "志米（2019冬季）",
    "mon": "章魚桶",
    "type": "water",
    "weak": "electric",
    "role": "tech",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "strikeS",
    "tags": [
      "水",
      "卡洛斯",
      "季節服裝",
      "烹飪",
      "表演家"
    ],
    "themeSkills": [
      {"tag": "水", "type": "water", "hp": 24, "atk": 24},
      {"tag": "卡洛斯", "hp": 7, "atk": 4},
      {"tag": "季節服裝", "hp": 8, "atk": 5},
      {"tag": "烹飪", "hp": 8, "atk": 5},
      {"tag": "表演家", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        101,
        169,
        232,
        485,
        541,
        597,
        765
      ],
      "atk": [
        8,
        28,
        46,
        123,
        139,
        155,
        203
      ],
      "def": [
        16,
        44,
        71,
        170,
        190,
        210,
        270
      ],
      "spa": [
        15,
        49,
        82,
        203,
        231,
        259,
        343
      ],
      "spd": [
        16,
        44,
        71,
        170,
        190,
        210,
        270
      ],
      "spe": [
        9,
        35,
        59,
        158,
        178,
        198,
        258
      ]
    },
    "moves": [
      {
        "id": 190,
        "name": "章魚桶炮",
        "desc": "有５０％的機率會降低對手的命中率１階段。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 56,
        "acc": 85,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1,
            "chance": 0.5
          }
        ]
      },
      {
        "id": 19040,
        "name": "特防強化",
        "desc": "提高自己的特防２階段。",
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
            "stat": "spd",
            "n": 2
          }
        ]
      },
      {
        "id": 503,
        "name": "熱水",
        "desc": "解除自己的冰凍狀態。有３０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 87,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "thawsUser": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 10961,
        "name": "決不妥協！",
        "desc": "提高自己的防禦和特攻２階段。",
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
            "stat": "spa",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 77500,
      "name": "本日主餐之章魚桶炮",
      "desc": "當對手陷入灼傷狀態時，威力會提高。",
      "group": "sync",
      "type": "water",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "targetStatusKind",
            "kind": "burn"
          },
          "mult": 2,
          "label": "對手灼傷"
        }
      ],
      "notes": "「當對手陷入灼傷狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼，同其他拍組既有的做法；這是推測。"
    },
    "max": null,
    "passives": [
      {
        "id": 22010101,
        "name": "異常機率提升１",
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 2,
        "statusFamily": "abnormal",
        "notes": "異常機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：熱水的灼傷 30% → 60%。依「有機率的追加效果」設定。"
      },
      {
        "id": 18040904,
        "name": "攻擊時能力提升４",
        "desc": "使出招式攻擊成功時，有５０％的機率會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": 1,
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。50% 機率依「有機率的追加效果」設定。"
      },
      {
        "id": 13030101,
        "name": "必中化",
        "desc": "招式必定會命中。",
        "sureHit": true
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009610000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009610001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009610002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009610003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009610004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009610005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009610006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009610007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009610008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009610009,
        "x": 3, "y": 1, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "章魚桶炮：威力+4",
        "kind": "power",
        "moveId": 190,
        "value": 4
      },
      {
        "cell": 1009610010,
        "x": 2, "y": 2, "z": -4,
        "energy": 6,
        "orbs": 72,
        "name": "章魚桶炮：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 190,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 190,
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
        "cell": 1009610011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "章魚桶炮：威力+4",
        "kind": "power",
        "moveId": 190,
        "value": 4
      },
      {
        "cell": 1009610012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "章魚桶炮：威力+4",
        "kind": "power",
        "moveId": 190,
        "value": 4
      },
      {
        "cell": 1009610013,
        "x": 2, "y": 3, "z": -5,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009610014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時能力提升４",
        "kind": "passive",
        "effect": {
          "id": 18040904,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。50% 機率依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1009610015,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "拍組招式後要害率提升１",
        "kind": "passive",
        "effect": {
          "id": 18047601,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1009610016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "依能力升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16012401,
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.06666666666666667,
              "includeCrit": true,
              "cap": 1.2
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依能力升幅」類被動既有的估值（FORMAT.md）：自己七項能力和要害率的提高階數合計，每階 +6.67%、最多 +120%。"
        },
        "encoded": true,
        "desc": "自己的能力提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1009610017,
        "x": -2, "y": 1, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "擊中要害率下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020801,
          "statImmune": [
            "crit"
          ]
        },
        "encoded": true,
        "desc": "擊中要害率不會降低。"
      },
      {
        "cell": 1009610018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009610019,
        "x": -2, "y": 0, "z": 2,
        "energy": 6,
        "orbs": 72,
        "name": "熱水：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 503,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 503,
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
        "cell": 1009610020,
        "x": -3, "y": 0, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "對手灼傷時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13011303,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 3 → 招式威力 +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1009610021,
        "x": -1, "y": -1, "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "熱水：威力+3",
        "kind": "power",
        "moveId": 503,
        "value": 3
      },
      {
        "cell": 1009610022,
        "x": -2, "y": -1, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "熱水：威力+3",
        "kind": "power",
        "moveId": 503,
        "value": 3
      },
      {
        "cell": 1009610023,
        "x": -3, "y": -1, "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1009610024,
        "x": -1, "y": -2, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "防禦+20",
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1009610025,
        "x": -2, "y": -2, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "依對手命中率降幅威力↑",
        "kind": "passive",
        "effect": {
          "id": 13013001,
          "power": [
            {
              "scope": "move",
              "stat": "acc",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013001）：對手命中率每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的命中率降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1009610026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009610027,
        "x": 3, "y": -2, "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "熱水：威力+3",
        "kind": "power",
        "moveId": 503,
        "value": 3
      },
      {
        "cell": 1009610028,
        "x": 2, "y": -2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "特防強化：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 19040,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19040,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19040,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009610029,
        "x": 1, "y": -2, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "熱水：威力+3",
        "kind": "power",
        "moveId": 503,
        "value": 3
      },
      {
        "cell": 1009610030,
        "x": 3, "y": -3, "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "章魚桶炮：寶可夢出招後要害率↑４",
        "kind": "passive",
        "moveId": 190,
        "effect": {
          "id": 18043604,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 190,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有５０％的機率會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1009610031,
        "x": 2, "y": -3, "z": 1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "熱水：威力+3",
        "kind": "power",
        "moveId": 503,
        "value": 3
      },
      {
        "cell": 1009610032,
        "x": 1, "y": -3, "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "HP+30",
        "kind": "stat",
        "stat": "hp",
        "value": 30
      },
      {
        "cell": 1009610033,
        "x": 3, "y": -4, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "危機時減輕物理傷害３",
        "kind": "passive",
        "effect": {
          "id": 13020203,
          "notes": "危機時減輕受到物理招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "在陷入危機時，會減輕受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1009610034,
        "x": 2, "y": -4, "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "章魚桶炮：攻擊時命中率下降４",
        "kind": "passive",
        "moveId": 190,
        "effect": {
          "id": 18049104,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 190,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的命中率１階段。"
      },
      {
        "cell": 1009610035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009610036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009610037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009610038,
        "x": -3, "y": 4, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "章魚桶炮：威力+4",
        "kind": "power",
        "moveId": 190,
        "value": 4
      },
      {
        "cell": 1009610039,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "決不妥協！：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 10961,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10961,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10961,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009610040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "章魚桶炮：威力+4",
        "kind": "power",
        "moveId": 190,
        "value": 4
      },
      {
        "cell": 1009610041,
        "x": -1, "y": 4, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "章魚桶炮：威力+4",
        "kind": "power",
        "moveId": 190,
        "value": 4
      },
      {
        "cell": 1009610042,
        "x": -2, "y": 5, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1009610043,
        "x": -3, "y": 6, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "對手灼傷傷害提升２",
        "kind": "passive",
        "effect": {
          "id": 17050102,
          "notes": "增加對手受到的灼傷傷害：引擎不模擬灼傷的持續傷害，未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的灼傷傷害。"
      },
      {
        "cell": 1009610044,
        "x": -1, "y": 5, "z": -4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1009610045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "擊中要害時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13010603,
          "power": [
            {
              "scope": "all",
              "value": 0.3,
              "cond": "crit"
            }
          ],
          "notes": "擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1009610046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "本日主餐之章魚桶炮：威力+25",
        "kind": "power",
        "moveId": 77500,
        "value": 25
      },
      {
        "cell": 1009610047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "本日主餐之章魚桶炮：威力+25",
        "kind": "power",
        "moveId": 77500,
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
        "notes": "塔專用潛能餅乾１（itemId 540000000245，PotentialLot 707006，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000245，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000245，三選一之一）。"
      },
      {
        "key": "ex18049104",
        "id": 18049104,
        "name": "攻擊時命中率下降４",
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的命中率１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "acc",
                "n": -1,
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "志米（2019冬季）專用潛能餅乾１（itemId 540000000628，PotentialLot 711011）。等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
      }
    ],
    "notes": [
      "Trainer 表 role 3、exRole：Trainer 表沒有 exRole／EX 欄位，採 PoMaTools meta.exRole 1（這組拍組在 v2.70 之後才有 EX 體系；_exRoleDate 1783404000000）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role tech、exRole strikeS。",
      "分類 seasonal（PoMaTools meta.exclusivity 3）：Trainer 表 exclusivity 是 3、scoutMethod 是 1。首次推出日期 2019-12-12 取自 PoMaTools sync_meta_list 的 meta._startDate（1576130400000，UTC 06:00）。",
      "沒有極巨化、超級進化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有資料、MonsterVariation 沒有型態，PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false）。",
      "被動「攻擊時能力提升４」（含石盤同名格）是 50% 機率隨機提高七種能力之一 1 階段，機率依「有機率的追加效果」設定，抽到哪一項依「隨機抽選的效果」設定（預設都當作沒發生）；「依能力升幅拍組招式↑」沒有倍率數字，依自己七項能力和要害率的提高階數合計，每階 +6.67%、最多 +120%。",
      "「異常機率提升１」依既有編碼把成功率倍率當作 階級＋１（×２），熱水的灼傷 30% 變 60%；遊戲資料沒有直接寫倍率，這是推測；套用到所有寶可夢招式的異常狀態追加效果（這組只有熱水）。",
      "特防強化是 Move.user 為寶可夢、u3 為 2 的道具招式（group item），決不妥協！是訓練家招式：石盤「招式後招式次數回復３」掛在它們上面，因此用 afterTrainer 觸發（40％機率，依「有機率的追加效果」設定）；熱水「解除自己的冰凍狀態」以 thawsUser 編碼。",
      "本日主餐之章魚桶炮「對手灼傷時威力提高」沒有倍率數字，依通用規則 ×2，是推測；石盤「對手灼傷時威力提升３」依通用規則階級 × 10% = +30%；「依對手命中率降幅威力↑」依官方效果資料 13013001，招式每階 +5%、最多 +30%。",
      "「招式後招式計量槽增加３」（40％）、「寶可夢出招後要害率↑４」「攻擊時命中率下降４」（50％）、章魚桶炮降命中率（50％）、熱水灼傷（30％）都是機率效果，依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤「拍組招式後要害率提升１」編為拍組招式後自己擊中要害階段 +1；「擊中要害率下降無效」以 statImmune crit 編碼。「危機時減輕物理傷害３」只影響我方受傷、「對手灼傷傷害提升２」是灼傷持續傷害，引擎不模擬，未編碼。",
      "專屬幸運技能：「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」為塔專用潛能餅乾１（itemId 540000000245，PotentialLot 707006，三選一；PoMaTools 顯示的塔餅乾 itemId 是 540000000139，這裡以遊戲資料的 PotentialItem 為準）；「攻擊時命中率下降４」為志米（2019冬季）專用潛能餅乾１（itemId 540000000628，PotentialLot 711011）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
