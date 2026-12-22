/* 美極套裝弗拉達利＆波爾凱尼恩 — 來源：brybry 遊戲資料表（trainerId 10196100000，2026-12-14 取得，首次推出 2023-02-13）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10196100000",
    "releaseDate": "2023-02-13",
    "name": "美極套裝弗拉達利＆波爾凱尼恩",
    "short": "美極套裝弗拉達利",
    "mon": "波爾凱尼恩",
    "type": "water",
    "weak": "rock",
    "role": "strikeS",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "水",
      "卡洛斯",
      "邪惡組織",
      "美極套裝",
      "研究者"
    ],
    "themeSkills": [
      {"tag": "水", "type": "water", "atk": 30},
      {"tag": "卡洛斯", "atk": 8},
      {"tag": "邪惡組織", "atk": 8},
      {"tag": "美極套裝", "atk": 9},
      {"tag": "研究者", "atk": 9}
    ],
    "stats": {
      "hp": [
        111,
        187,
        259,
        545,
        605,
        665,
        845
      ],
      "atk": [
        15,
        65,
        113,
        300,
        340,
        380,
        500
      ],
      "def": [
        13,
        32,
        50,
        116,
        132,
        148,
        196
      ],
      "spa": [
        22,
        74,
        122,
        320,
        360,
        400,
        520
      ],
      "spd": [
        11,
        28,
        43,
        109,
        121,
        133,
        169
      ],
      "spe": [
        15,
        52,
        88,
        231,
        259,
        287,
        371
      ]
    },
    "moves": [
      {
        "id": 592,
        "name": "蒸汽爆炸",
        "desc": "解除自己的冰凍狀態。有３０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 157,
        "acc": 95,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "thawsUser": true,
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "burn",
            "chance": 0.3
          }
        ],
        "notes": "30% 灼傷，依「有機率的追加效果」設定（預設當作沒發生）；被動「異常機率提升３」（×４，30% → 100%）由引擎的 statusChanceMultiplier 處理（見被動）。「解除自己的冰凍狀態」（Move 標籤 OkWhileFrozen，冰凍時也能使用）用 thawsUser 表示。"
      },
      {
        "id": 257,
        "name": "熱風",
        "desc": "有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 109,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ],
        "notes": "10% 灼傷，依「有機率的追加效果」設定（預設當作沒發生）；被動「異常機率提升３」（×４，10% → 40%）由引擎的 statusChanceMultiplier 處理（見被動）。"
      },
      {
        "id": 6008,
        "name": "高溫水炮",
        "desc": "【開放條件】對手的場地上有陷入灼傷狀態的寶可夢時【封印條件】對手的場地上變為沒有陷入灼傷狀態的寶可夢時即使對象為複數，招式的威力也不會降低。讓自己變成下次效果絕佳威力提升狀態。讓自己變成下次計量槽消耗０狀態。會幫自己提高和對手的場地上陷入灼傷狀態的寶可夢相同數量的下次特殊招式威力增強。",
        "group": "buddy",
        "type": "water",
        "cat": "spec",
        "power": 250,
        "acc": 100,
        "gauge": 3,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "onUse": [
          {
            "op": "seNext",
            "who": "self"
          },
          {
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "cat": "spec",
            "who": "self",
            "scale": "burnedFoes",
            "cap": 3
          }
        ],
        "requires": {
          "k": "enemyStatus",
          "kind": "burn"
        },
        "requiresLabel": "對手的場地上有陷入灼傷狀態的寶可夢時",
        "notes": "開放條件「對手的場地上有陷入灼傷狀態的寶可夢時」、封印條件「變為沒有陷入灼傷狀態的寶可夢時」以 requires（有敵人灼傷）表示。「會幫自己提高和對手的場地上陷入灼傷狀態的寶可夢相同數量的下次特殊招式威力增強」以 upNext scale burnedFoes 表示：數招式打完後還在場上、陷入灼傷的對手。PoMaTools 和 PasioNavi（enemy_status_count，不算 HP ≤ 0 的對手）一致（2026-12-19 核對）；這一擊打倒的對手是不是馬上不算，兩站看不出計算時序，待實測。"
      },
      {
        "id": 11961,
        "name": "信念之炎！",
        "desc": "提高自己的命中率１階段。提高自己的擊中要害率３階段。讓自己變成下次計量槽消耗０狀態。",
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
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "freeNext",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 93800,
      "name": "建造美麗國度之水炮",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "water",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 18045104,
        "name": "上場時特攻提升４",
        "desc": "上場時，會提高自己的特攻４階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 4
              }
            ]
          }
        ]
      },
      {
        "id": 13018605,
        "name": "對手灼傷時寶可夢招式及拍組招式↑５",
        "desc": "當對手陷入灼傷狀態時，會提高自己的招式和拍組招式的威力。",
        "power": [
          {
            "scope": "moveAndSync",
            "value": 0.5,
            "cond": {
              "k": "targetStatusKind",
              "kind": "burn"
            }
          }
        ],
        "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字，這個編號系列不在公開的倍率表內，是估算值）。"
      },
      {
        "id": 22010103,
        "name": "異常機率提升３",
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 4,
        "statusFamily": "abnormal",
        "notes": "異常機率提升３：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（３階 ×４），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：蒸汽爆炸的灼傷 30% → 100%、熱風的灼傷 10% → 40%。依「有機率的追加效果」設定。"
      }
    ],
    "saPassive": {
      "id": 32015501,
      "name": "革新醜惡世界的力量",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。當攻擊對象陷入灼傷狀態時，會提高我方全體拍組的招式的威力。首次使出招式攻擊成功時，會將天氣變成下雨。",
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
          "on": "afterAttackHit",
          "first": true,
          "do": [
            {
              "op": "weather",
              "key": "rain",
              "ex": false
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "move",
          "value": 0.2,
          "cond": {
            "k": "targetStatusKind",
            "kind": "burn"
          },
          "who": "allies"
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、13082402 對手灼傷時威力↑Ｇ２（攻擊對象灼傷時我方全體招式威力 +20%，等級 2 × 10%，沿用 10356000000 的編碼）、19052001 首次攻擊時變成下雨（首次使出招式攻擊成功時將天氣變成下雨）。"
    },
    "grid": [
      {
        "cell": 1019610000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019610001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019610002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019610003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019610004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019610005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019610006,
        "x": 0, "y": 2, "z": -2,
        "name": "對手灼傷時威力提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13011301,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1019610007,
        "x": 0, "y": 4, "z": -4,
        "name": "必中化",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 13030101,
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1019610008,
        "x": -1, "y": 4, "z": -3,
        "name": "攻擊灼傷中的對手時攻擊特防下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18106309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "burn"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "等級 9 說明沒有寫機率，編成 100%。對手攻擊和特防不影響我方輸出，只記在紀錄裡。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的攻擊和特防１階段。"
      },
      {
        "cell": 1019610009,
        "x": 0, "y": -2, "z": 2,
        "name": "對手灼傷時拍組招式↑２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16012902,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1019610010,
        "x": 0, "y": -4, "z": 4,
        "name": "拍組招式後下次計量槽消耗０",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17043201,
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
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1019610011,
        "x": 1, "y": -4, "z": 3,
        "name": "拍組招式後下次效果絕佳威力提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17048509,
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
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1019610012,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019610013,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019610014,
        "x": 3, "y": 1, "z": -4,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1019610015,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019610016,
        "x": 2, "y": 2, "z": -4,
        "name": "蒸汽爆炸：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 592,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 592,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019610017,
        "x": 3, "y": 2, "z": -5,
        "name": "蒸汽爆炸：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 592,
        "value": 2
      },
      {
        "cell": 1019610018,
        "x": 1, "y": 3, "z": -4,
        "name": "蒸汽爆炸：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 592,
        "value": 2
      },
      {
        "cell": 1019610019,
        "x": 2, "y": 3, "z": -5,
        "name": "蒸汽爆炸：招式後招式計量槽增加４",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 592,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 592,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019610020,
        "x": 3, "y": 3, "z": -6,
        "name": "水屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010301,
          "notes": "可減輕受到特定屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到水屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1019610021,
        "x": 1, "y": 4, "z": -5,
        "name": "依特攻升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1019610022,
        "x": 2, "y": 4, "z": -6,
        "name": "首次拍組招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1019610023,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019610024,
        "x": -2, "y": -1, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019610025,
        "x": -3, "y": -1, "z": 4,
        "name": "熱風：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 257,
        "value": 3
      },
      {
        "cell": 1019610026,
        "x": -1, "y": -2, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019610027,
        "x": -2, "y": -2, "z": 4,
        "name": "熱風：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 257,
        "value": 3
      },
      {
        "cell": 1019610028,
        "x": -3, "y": -2, "z": 5,
        "name": "熱風：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 257,
        "value": 3
      },
      {
        "cell": 1019610029,
        "x": -1, "y": -3, "z": 4,
        "name": "熱風：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 257,
        "value": 3
      },
      {
        "cell": 1019610030,
        "x": -2, "y": -3, "z": 5,
        "name": "熱風：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 257,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 257,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019610031,
        "x": -3, "y": -3, "z": 6,
        "name": "熱風：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 257,
        "value": 10
      },
      {
        "cell": 1019610032,
        "x": -1, "y": -4, "z": 5,
        "name": "熱風：攻擊時賦予灼傷４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 257,
        "effect": {
          "id": 17061204,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 257,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "burn",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。「異常機率提升」是否也提高這個石盤效果的機率沒有資料，維持 50%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入灼傷狀態。"
      },
      {
        "cell": 1019610033,
        "x": -2, "y": -4, "z": 6,
        "name": "熱風：效果絕佳時威力提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 257,
        "effect": {
          "id": 13010409,
          "power": [
            {
              "scope": "move",
              "value": 0.9,
              "cond": "superEffective",
              "moveId": 257
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1019610034,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019610035,
        "x": 3, "y": -2, "z": -1,
        "name": "高溫水炮：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6008,
        "value": 3
      },
      {
        "cell": 1019610036,
        "x": 2, "y": -2, "z": 0,
        "name": "高溫水炮：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6008,
        "value": 3
      },
      {
        "cell": 1019610037,
        "x": 1, "y": -2, "z": 1,
        "name": "高溫水炮：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6008,
        "value": 3
      },
      {
        "cell": 1019610038,
        "x": 3, "y": -3, "z": 0,
        "name": "高溫水炮：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6008,
        "value": 3
      },
      {
        "cell": 1019610039,
        "x": 2, "y": -3, "z": 1,
        "name": "特攻+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1019610040,
        "x": 1, "y": -3, "z": 2,
        "name": "信念之炎！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11961,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11961,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11961,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1019610041,
        "x": 3, "y": -4, "z": 1,
        "name": "信念之炎！：招式後賦予特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11961,
        "effect": {
          "id": 17048709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11961,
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
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1019610042,
        "x": 2, "y": -4, "z": 2,
        "name": "信念之炎！：招式後特攻提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11961,
        "effect": {
          "id": 18044002,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11961,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1019610043,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019610044,
        "x": -3, "y": 2, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019610045,
        "x": -2, "y": 2, "z": 0,
        "name": "蒸汽爆炸：命中率+5",
        "energy": 3,
        "orbs": 36,
        "kind": "accuracy",
        "moveId": 592,
        "value": 5
      },
      {
        "cell": 1019610046,
        "x": -1, "y": 2, "z": -1,
        "name": "蒸汽爆炸：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 592,
        "value": 2
      },
      {
        "cell": 1019610047,
        "x": -3, "y": 3, "z": 0,
        "name": "蒸汽爆炸：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 592,
        "value": 2
      },
      {
        "cell": 1019610048,
        "x": -2, "y": 3, "z": -1,
        "name": "下雨時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010102,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "rain"
            }
          ],
          "notes": "下雨時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1019610049,
        "x": -1, "y": 3, "z": -2,
        "name": "下雨時威力提升２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13011602,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "rain"
            }
          ],
          "notes": "等級 2 → 招式威力 +20%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高招式的威力。"
      },
      {
        "cell": 1019610050,
        "x": -3, "y": 4, "z": -1,
        "name": "對手灼傷時拍組招式↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012909,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1019610051,
        "x": -2, "y": 4, "z": -2,
        "name": "攻擊灼傷中的對手時賦予特殊增強(１)２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17062102,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "burn"
              },
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，有３０％的機率會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1019610052,
        "x": 0, "y": 3, "z": -3,
        "name": "建造美麗國度之水炮：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 93800,
        "value": 25
      },
      {
        "cell": 1019610053,
        "x": 0, "y": -3, "z": 3,
        "name": "建造美麗國度之水炮：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 93800,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "ex13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000400，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "ex13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000400，PotentialLot 707004 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "ex17047302",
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
        "notes": "專屬幸運技能（itemId 540000000400，PotentialLot 707004 三選一之一）。"
      },
      {
        "id": 99048301,
        "name": "建國傳說",
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。",
        "key": "ex99048301",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "burn"
            },
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 1
              }
            ]
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 541000000011，單一技能（PotentialLot 808011））。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-02-13 核對 PoMaTools 的 _startDate（2023-02-13T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeS、EX 體系 tech（2024-04-27 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。這組沒有超級進化、極巨化等形態變化（MonsterVariation 沒有這組的資料）。",
      "高溫水炮：開放條件「對手的場地上有陷入灼傷狀態的寶可夢時」用 requires 表示；「幫自己提高和對手場地上灼傷寶可夢相同數量的下次特殊招式威力增強」以 upNext scale burnedFoes 表示（打完後還在場上的灼傷對手）；下次效果絕佳威力提升、下次計量槽消耗０照編。",
      "被動「異常機率提升３」：資料表沒有給倍率，沿用「等級＋1」約定 ×４（蒸汽爆炸 30% → 100%、熱風 10% → 40%），是推測，套用到所有寶可夢招式的異常狀態追加效果。石盤「熱風：攻擊時賦予灼傷４」（50%）不套用倍率。",
      "灼傷相關的被動／石盤（對手灼傷時威力提升、拍組招式↑、寶可夢招式及拍組招式↑５）依通用規則（等級 × 10%）估算，遊戲資料沒有倍率數字；「寶可夢招式及拍組招式↑５」所屬編號系列不在公開倍率表內，同樣是估算值。",
      "超覺醒被動「革新醜惡世界的力量」（TrainerSpecialAwaking 32015501，超覺醒 5 解鎖）：首次上場時計數 −1、攻擊對象灼傷時我方全體招式威力 +20%、首次使出招式攻擊成功時天氣變下雨。",
      "石盤有機率的效果（招式後招式計量槽增加２ 30%／４ 50%／３ 40%、招式後招式次數回復２ 30%、攻擊灼傷中的對手時賦予特殊增強 30%、攻擊時賦予灼傷４ 50%、蒸汽爆炸／熱風的灼傷）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "「依特攻升幅威力提升」依官方效果資料 13014901，招式每階 +5%、最多 +30%。",
      "未編碼：石盤「水屬性防守」只影響我方受到的傷害。「灼傷無效」用引擎的 immune 表示；「必中化」用 sureHit。",
      "專屬幸運技能：塔專用潛能餅乾（itemId 540000000400，PotentialLot 707004）三選一：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２；另有 itemId 541000000011 的單一技能「建國傳說」（灼傷時攻擊成功下次特殊招式威力增強 +1、使出拍組招式後 +2）。數值依通用規則估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
