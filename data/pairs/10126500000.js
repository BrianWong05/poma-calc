/* 小遙（2022週年慶）＆拉帝亞斯 — 來源：brybry 遊戲資料表（trainerId 10126500000，2026-12-14 取得，首次推出 2022-02-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10126500000",
    "releaseDate": "2022-02-28",
    "name": "小遙（2022週年慶）＆拉帝亞斯",
    "short": "小遙（2022週年慶）",
    "mon": "拉帝亞斯",
    "type": "psychic",
    "weak": "ice",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "field",
    "tags": [
      "超能力",
      "豐緣",
      "季節服裝",
      "我行我素",
      "組隊對戰"
    ],
    "themeSkills": [
      {"tag": "超能力", "type": "psychic", "hp": 24, "atk": 24},
      {"tag": "豐緣", "hp": 7, "atk": 4},
      {"tag": "季節服裝", "hp": 8, "atk": 5},
      {"tag": "我行我素", "hp": 8, "atk": 5},
      {"tag": "組隊對戰", "hp": 8, "atk": 5}
    ],
    "megaScale": {
      "atk": 100,
      "def": 100,
      "spa": 120,
      "spd": 120,
      "spe": 100
    },
    "stats": {
      "hp": [
        88,
        157,
        223,
        487,
        543,
        599,
        767
      ],
      "atk": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "def": [
        12,
        35,
        56,
        133,
        149,
        165,
        213
      ],
      "spa": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ],
      "spd": [
        13,
        36,
        57,
        134,
        150,
        166,
        214
      ],
      "spe": [
        13,
        60,
        105,
        281,
        317,
        353,
        461
      ]
    },
    "moves": [
      {
        "id": 296,
        "name": "薄霧球",
        "desc": "有５０％的機率會降低對手的特攻１階段。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1,
            "chance": 0.5,
            "if": {
              "k": "notMega"
            }
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -2,
            "chance": 0.5,
            "if": {
              "k": "mega"
            }
          }
        ],
        "notes": "「有５０％的機率會降低對手的特攻１階段」：50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。超級進化後被動換成「下降機率＆效果２倍」（22010701），降低階段變 2 倍，所以超級進化後編成 −2；被動「下降機率提升１」把成功率提高為 ×２（推測），50% 變 100%，超級進化前後都適用（見被動）。"
      },
      {
        "id": 19720,
        "name": "精神祈禱",
        "desc": "將場地變成精神場地。",
        "group": "move",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "psychic",
            "ex": false
          }
        ]
      },
      {
        "id": 19031,
        "name": "特攻強化Ｇ",
        "desc": "提高我方全體拍組的特攻２階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          }
        ]
      },
      {
        "id": 11269,
        "name": "我們感情超好的！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的防禦和特防２階段。提高自己的擊中要害率３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyField",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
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
      "id": 62700,
      "name": "感情還能越來越好之薄霧球",
      "desc": "變成超級拉帝亞斯直到對戰結束。對手的特攻降低得越多，威力就越大。",
      "group": "sync",
      "type": "psychic",
      "cat": "spec",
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
      "powerByTargetDrops": [
        "spa"
      ],
      "notes": "變成超級拉帝亞斯：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。「對手的特攻降低得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops（只算特攻降低的階數）計算。"
    },
    "max": null,
    "passives": [
      {
        "id": 13016701,
        "name": "依對手特攻特防降幅威力↑",
        "desc": "對手的特攻和特防降低得越多，自己的招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "stat": "spa",
            "perStage": 0.05,
            "cap": 0.3,
            "target": "enemy"
          },
          {
            "scope": "move",
            "stat": "spd",
            "perStage": 0.05,
            "cap": 0.3,
            "target": "enemy"
          }
        ],
        "notes": "「對手的特攻和特防降低得越多，自己的招式的威力就提高得越多」遊戲資料沒有倍率數字：沿用引擎對單一能力「依對手能力降幅威力↑」既有的編碼（每降低 1 階 +5%、最多 +30%），特攻和特防各算一筆（合計最多 +60%）；這是估算。"
      },
      {
        "id": 17047609,
        "name": "精神場地時攻擊時下次不消耗計量槽9",
        "desc": "當場地為精神場地且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "terrain",
              "type": "psychic"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「當場地為精神場地且使出招式攻擊成功時，讓自己變成下次計量槽消耗０狀態」：afterAttackHit 加精神場地條件，９ → 100%。"
      },
      {
        "id": 22010301,
        "name": "下降機率提升１",
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。",
        "statDropChanceMultiplier": 2,
        "notes": "下降機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：薄霧球的特攻−1 50% → 100%、薄霧球的特攻−2 50% → 100%。依「有機率的追加效果」設定。超級進化後這個被動換成「下降機率＆效果２倍」（22010701），成功率倍率同樣當作 ×２，所以超級進化前後都用這個被動表示；降低階段變 2 倍已編在薄霧球。"
      }
    ],
    "saPassive": {
      "id": 32016801,
      "name": "率真之心的紅色翅膀",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。場地變成精神場地的瞬間在場上時，會延長精神場地的持續時間。當使出「精神祈禱」時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "syncCd",
              "n": -2
            }
          ]
        },
        {
          "on": "afterMove",
          "moveId": 19720,
          "do": [
            {
              "op": "upNext",
              "who": "allies",
              "cat": "spec",
              "n": 1
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "terrain",
          "key": "psychic",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15010102 首次上場時計數加速２、19051703 精神場地時間延長３（階級 × 10 秒＝30 秒）、17077409 使出精神祈禱時賦予特殊增強(１)Ｇ９（afterMove 加 moveId 19720，不要求命中；９ → 100%）。"
    },
    "grid": [
      {
        "cell": 1012650000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012650001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012650002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012650003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012650004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012650005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012650006,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012650007,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012650008,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012650009,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012650010,
        "x": 2, "y": 2, "z": -4,
        "name": "薄霧球：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 296,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 296,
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
        "cell": 1012650011,
        "x": 1, "y": 3, "z": -4,
        "name": "薄霧球：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 296,
        "value": 3
      },
      {
        "cell": 1012650012,
        "x": 3, "y": 2, "z": -5,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012650013,
        "x": 2, "y": 3, "z": -5,
        "name": "薄霧球：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 296,
        "value": 3
      },
      {
        "cell": 1012650014,
        "x": 1, "y": 4, "z": -5,
        "name": "依對手特攻降幅拍組招式威力↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012801,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "遊戲資料沒有倍率數字，沿用引擎既有編碼：每降低 1 階對手特攻，拍組招式威力 +16.7%，最多 +100%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1012650015,
        "x": 3, "y": 3, "z": -6,
        "name": "首次拍組招式後場地招式計量槽加速",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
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
        "cell": 1012650016,
        "x": 2, "y": 4, "z": -6,
        "name": "依對手特攻降幅威力↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13011901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "每降低 1 階對手特攻，招式威力 +5%，最多 +30%（引擎對這類被動的既有編碼，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1012650017,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012650018,
        "x": -3, "y": 1, "z": 2,
        "name": "特攻下降無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1012650019,
        "x": -2, "y": 0, "z": 2,
        "name": "薄霧球：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 296,
        "value": 3
      },
      {
        "cell": 1012650020,
        "x": -3, "y": 0, "z": 3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1012650021,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012650022,
        "x": -2, "y": -1, "z": 3,
        "name": "特攻強化Ｇ：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19031,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19031,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19031,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。 訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012650023,
        "x": -3, "y": -1, "z": 4,
        "name": "訓練家出招後特攻提升4",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18098704,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11269,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。「在訓練家使出招式時」依訓練家招式（我們感情超好的！）解讀；道具招式在引擎裡也觸發 afterTrainer，所以用 moveId 限定。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，有５０％的機率會提高自己的特攻１階段。"
      },
      {
        "cell": 1012650024,
        "x": -1, "y": -2, "z": 3,
        "name": "首次上場時特攻下降Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18098902,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spa",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會降低對手全體拍組的特攻２階段。"
      },
      {
        "cell": 1012650025,
        "x": -2, "y": -2, "z": 4,
        "name": "首次拍組招式後下次效果絕佳威力提升",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17045101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1012650026,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012650027,
        "x": 3, "y": -2, "z": -1,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ]
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1012650028,
        "x": 2, "y": -2, "z": 0,
        "name": "薄霧球：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 296,
        "value": 3
      },
      {
        "cell": 1012650029,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012650030,
        "x": 3, "y": -3, "z": 0,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1012650031,
        "x": 2, "y": -3, "z": 1,
        "name": "精神場地時異常無效",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17011801,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": { "k": "terrain", "type": "psychic" }
        },
        "encoded": true,
        "desc": "當場地為精神場地時，不會陷入異常狀態。"
      },
      {
        "cell": 1012650032,
        "x": 1, "y": -3, "z": 2,
        "name": "精神祈禱：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19720,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19720,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19720,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012650033,
        "x": 3, "y": -4, "z": 1,
        "name": "訓練家出招後特防提升4",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18098804,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11269,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。「在訓練家使出招式時」依訓練家招式（我們感情超好的！）解讀；道具招式在引擎裡也觸發 afterTrainer，所以用 moveId 限定。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，有５０％的機率會提高自己的特防１階段。"
      },
      {
        "cell": 1012650034,
        "x": 2, "y": -4, "z": 2,
        "name": "精神祈禱：招式後計數加速9",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19720,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19720,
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
        "cell": 1012650035,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012650036,
        "x": -2, "y": 3, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012650037,
        "x": -1, "y": 3, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012650038,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012650039,
        "x": -2, "y": 4, "z": -2,
        "name": "我們感情超好的！：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 11269,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11269,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。 訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012650040,
        "x": -3, "y": 5, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012650041,
        "x": -1, "y": 4, "z": -3,
        "name": "薄霧球：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 296,
        "value": 3
      },
      {
        "cell": 1012650042,
        "x": -2, "y": 5, "z": -3,
        "name": "薄霧球：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 296,
        "value": 3
      },
      {
        "cell": 1012650043,
        "x": -3, "y": 6, "z": -3,
        "name": "我們感情超好的！：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11269,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11269,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11269,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。 訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012650044,
        "x": -1, "y": 5, "z": -4,
        "name": "依對手特防降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011601,
          "power": [
            {
              "scope": "sync",
              "stat": "spd",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "每降低 1 階對手特防，拍組招式威力 +16.7%，最多 +100%（引擎對這類被動的既有編碼，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1012650045,
        "x": -2, "y": 6, "z": -4,
        "name": "依對手特防降幅威力↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013901,
          "power": [
            {
              "scope": "move",
              "stat": "spd",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "每降低 1 階對手特防，招式威力 +5%，最多 +30%（引擎對這類被動的既有編碼，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1012650046,
        "x": 0, "y": 3, "z": -3,
        "name": "感情還能越來越好之薄霧球：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 62700,
        "value": 25
      },
      {
        "cell": 1012650047,
        "x": 0, "y": -3, "z": 3,
        "name": "感情還能越來越好之薄霧球：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 62700,
        "value": 25
      },
      {
        "cell": 1012650048,
        "x": 0, "y": 2, "z": -2,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1012650049,
        "x": 0, "y": 4, "z": -4,
        "name": "上場時附帶回復Ｇ",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17063001,
          "notes": "「上場時讓我方全體變成附帶回復狀態」只影響 HP 回復，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "上場時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1012650050,
        "x": 0, "y": 5, "z": -5,
        "name": "上場時下次效果絕佳威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17043701,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1012650051,
        "x": 0, "y": -2, "z": 2,
        "name": "命中率下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020601,
          "statImmune": [
            "acc"
          ]
        },
        "encoded": true,
        "desc": "命中率不會降低。"
      },
      {
        "cell": 1012650052,
        "x": -1, "y": -3, "z": 4,
        "name": "上場時特防下降Ｇ１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18046701,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的特防１階段。"
      },
      {
        "cell": 1012650053,
        "x": 1, "y": -4, "z": 3,
        "name": "精神祈禱：招式後下次不消耗計量槽9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 19720,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19720,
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
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1800102759,
        "x": -4, "y": 4, "z": 0,
        "name": "感情還能越來越好之薄霧球：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 62700,
        "value": 30
      },
      {
        "cell": 1800102760,
        "x": -4, "y": 3, "z": 1,
        "name": "感情還能越來越好之薄霧球：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 62700,
        "value": 30
      },
      {
        "cell": 1800102761,
        "x": -4, "y": 2, "z": 2,
        "name": "感情還能越來越好之薄霧球：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 62700,
        "value": 30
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
        "notes": "專屬幸運技能：塔專用潛能餅乾（itemId 540000000350，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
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
        "notes": "專屬幸運技能：塔專用潛能餅乾（itemId 540000000350，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
      },
      {
        "key": "ex17085605",
        "id": 17085605,
        "name": "首次上場時拍組招式增強5",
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
        "notes": "專屬幸運技能：塔專用潛能餅乾（itemId 540000000350，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2022-02-28 取自 PoMaTools 的 _startDate（UTC，2022-02-28T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 field（2024-03-07 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。",
      "超級進化：拍組招式「感情還能越來越好之薄霧球」讓拉帝亞斯超級進化，引擎在第一次拍組招式之前套用 megaScale（MonsterVariation form 1：特攻、特防 ×1.2，其餘 ×1）；超級進化後「上場時」類的石盤（上場時下次效果絕佳威力提升、上場時特防下降Ｇ１）會再觸發一次，「首次上場時」類不會。超級進化沒有換招（MonsterVariation form 1 的 move1Id～move4Id 都是 −1）。",
      "超級進化後被動「下降機率提升１」（22010301）換成「下降機率＆效果２倍」（22010701，MonsterVariation form 1 的 passive3Id）：薄霧球的特攻降低階段超級進化後變 2 倍，已用 if notMega／mega 兩筆效果表示；成功率倍率遊戲資料沒有數字，兩個被動都依「等級＋1」約定當作 ×２（薄霧球 50% → 100%），編在「下降機率提升１」上，是推測。",
      "薄霧球「有５０％的機率降低對手的特攻」依進階設定「有機率的追加效果」處理（預設當作沒發生）；因此「依對手特攻特防降幅」類的威力加成預設不會觸發，除非隊友或石盤先降低對手能力。",
      "精神祈禱編成 terrain psychic（將場地變成精神場地）；「我們感情超好的！」讓我方場地變成招式計量槽加速狀態、自己防禦和特防 +2、擊中要害率 +3。",
      "估算值：被動「依對手特攻特防降幅威力↑」遊戲資料沒有倍率數字，特攻、特防各每階 +5%（最多 +30%）；石盤「依對手特攻／特防降幅威力↑」每階 +5%（最多 +30%）、「依對手特攻／特防降幅拍組招式威力↑」每階 +16.7%（最多 +100%），沿用引擎既有編碼。拍組招式「對手的特攻降低得越多，威力就越大」依 powerByTargetDrops 計算。",
      "機率類石盤／被動依「有機率的追加效果」設定（預設當作沒發生）：招式後招式計量槽增加３ 40%、招式後招式次數回復３ 40%、訓練家出招後特攻／特防提升４ 50%。訓練家招式和道具招式的石盤依規則用 afterTrainer 加 moveId。",
      "超覺醒被動「率真之心的紅色翅膀」（TrainerSpecialAwaking 32016801，超覺醒 5 解鎖）：首次上場時計數 −2、精神場地時間延長 30 秒、使出精神祈禱時我方全體下次特殊招式威力增強 +1。",
      "未編碼（只影響我方 HP）：石盤「上場時附帶回復Ｇ」；「特攻／特防／命中率下降無效」「畏縮無效」編成免疫。",
      "專屬幸運技能：「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」（itemId 540000000350，PotentialLot 707006 三選一）；數值依通用規則（等級 × 10%）估算。",
      "沒有極巨化或太晶化資料（PoMaTools features 的 dynamax、tera 都是 false）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
