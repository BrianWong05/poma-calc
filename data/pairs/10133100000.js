/* 美極套裝小銀＆狃拉 — 來源：brybry 遊戲資料表（trainerId 10133100000，2026-12-14 取得，首次推出 2023-06-17）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10133100000",
    "releaseDate": "2023-06-17",
    "name": "美極套裝小銀＆狃拉",
    "short": "美極套裝小銀",
    "mon": "狃拉",
    "type": "ice",
    "weak": "fighting",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "冰",
      "城都",
      "勁敵",
      "美極套裝",
      "組隊對戰"
    ],
    "themeSkills": [
      {"tag": "冰", "hp": 24, "type": "ice", "atk": 24},
      {"tag": "城都", "hp": 7, "atk": 4},
      {"tag": "勁敵", "hp": 7, "atk": 4},
      {"tag": "美極套裝", "hp": 8, "atk": 5},
      {"tag": "組隊對戰", "hp": 8, "atk": 5}
    ],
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
        14,
        67,
        118,
        316,
        360,
        404,
        536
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
        10,
        49,
        85,
        228,
        260,
        292,
        388
      ],
      "spd": [
        17,
        41,
        62,
        150,
        170,
        190,
        250
      ],
      "spe": [
        22,
        74,
        122,
        320,
        360,
        400,
        520
      ]
    },
    "moves": [
      {
        "id": 813,
        "name": "三旋擊",
        "desc": "最多連續攻擊３次。每次攻擊命中時，威力都會提高。（第２次的威力是第１次的２倍，第３次的威力是第１次的３倍）在使出招式後，威力會恢復原狀。",
        "group": "move",
        "type": "ice",
        "cat": "phys",
        "power": 20,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hits": 3,
        "powerMultiplier": 2,
        "notes": "三旋擊類招式連續攻擊 3 次，第 1、2、3 次的威力是第 1 次的 1、2、3 倍（平均 2 倍）：引擎的 hits 是固定次數、每次威力相同，所以編成 hits: 3、powerMultiplier: 2（威力 20×2×3＝120，等於 20＋40＋60）。石盤「威力+N」加在乘上 2 倍之後，是否也隨第 2、3 次放大遊戲資料沒有說明，照引擎規則處理；沒有模擬「其中一次沒命中就中斷」。"
      },
      {
        "id": 19052,
        "name": "速度強化＋",
        "desc": "提高自己的速度３階段。",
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
            "n": 3
          }
        ]
      },
      {
        "id": 6022,
        "name": "三旋擊・碎",
        "desc": "【開放條件】自己的ＨＰ全滿時【封印條件】自己的ＨＰ不是全滿時最多連續攻擊３次。每次攻擊命中時，威力都會提高。（第２次的威力是第１次的２倍，第３次的威力是第１次的３倍）每次攻擊命中時，自己發動拍組招式所需的行動數都會減少１次。每次攻擊命中時，都會提高自己的擊中要害率１階段。在使出招式後，威力會恢復原狀。",
        "group": "buddy",
        "type": "ice",
        "cat": "phys",
        "power": 40,
        "acc": 90,
        "gauge": 2,
        "uses": 1,
        "target": "opp1",
        "requires": "unscathed",
        "requiresLabel": "自己的ＨＰ全滿時",
        "hits": 3,
        "powerMultiplier": 2,
        "onHit": [
          {
            "op": "syncCd",
            "n": -3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "三旋擊類招式連續攻擊 3 次，第 1、2、3 次的威力是第 1 次的 1、2、3 倍（平均 2 倍）：引擎的 hits 是固定次數、每次威力相同，所以編成 hits: 3、powerMultiplier: 2（威力 20×2×3＝120，等於 20＋40＋60）。石盤「威力+N」加在乘上 2 倍之後，是否也隨第 2、3 次放大遊戲資料沒有說明，照引擎規則處理；沒有模擬「其中一次沒命中就中斷」。「每次攻擊命中時，自己發動拍組招式所需的行動數減少１次、擊中要害率提高１階段」連續攻擊 3 次，編成 3 次合計（倒數 −3、擊中要害率 +3，假設 3 次都命中；實際上第 2、3 次的擊中要害率會比第 1 次高，未模擬）。開放和封印條件以 requires 表示：使出的當下檢查自己的 HP。"
      },
      {
        "id": 11331,
        "name": "我可不能置之不顧",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的攻擊３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 95500,
      "name": "為了你立志成為最強之三旋擊",
      "desc": "對手的速度降低得越多，威力就越大。",
      "group": "sync",
      "type": "ice",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "spe"
      ],
      "notes": "「對手的速度降低得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops 計算（只看速度，每降低 1 階威力 +1/6，降低 6 階時 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 15010302,
        "name": "首次拍組招式後計數加速２",
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          }
        ]
      },
      {
        "id": 18100909,
        "name": "命中時速度下降９",
        "desc": "使出招式攻擊命中時，會降低對手的速度１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的速度１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spe",
                "n": -1
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 813,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spe",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spe",
                "n": -1
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 6022,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spe",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spe",
                "n": -1
              }
            ]
          }
        ],
        "notes": "三旋擊、三旋擊・碎連續攻擊 3 次，每次命中都降低速度 1 階段，所以這兩招共 −3（基本觸發 1 次再加 2 次）。只在寶可夢招式（含同步招式）攻擊命中時觸發，不含拍組招式。"
      },
      {
        "id": 16010501,
        "name": "依速度升幅拍組招式↑",
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。",
        "power": [
          {
            "scope": "sync",
            "stat": "spe",
            "perStage": 0.16666666666666666,
            "cap": 1
          }
        ],
        "notes": "遊戲資料沒有倍率數字，沿用引擎既有編碼：每提高自己 1 階速度，拍組招式威力 +16.7%，最多 +100%。"
      }
    ],
    "saPassive": {
      "id": 32017701,
      "name": "對寶可夢的愛與信賴",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。在訓練家使出招式時，會提高自己的下次物理招式威力增強１階段。使出招式攻擊命中時，會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的防禦１階段。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "syncCd",
              "n": -2
            }
          ]
        },
        {
          "on": "afterTrainer",
          "do": [
            {
              "op": "upNext",
              "who": "self",
              "cat": "phys",
              "n": 1
            }
          ]
        },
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
        },
        {
          "on": "afterAttackHit",
          "moveId": 813,
          "do": [
            {
              "op": "stat",
              "who": "hitTargets",
              "stat": "def",
              "n": -1
            },
            {
              "op": "stat",
              "who": "hitTargets",
              "stat": "def",
              "n": -1
            }
          ]
        },
        {
          "on": "afterAttackHit",
          "moveId": 6022,
          "do": [
            {
              "op": "stat",
              "who": "hitTargets",
              "stat": "def",
              "n": -1
            },
            {
              "op": "stat",
              "who": "hitTargets",
              "stat": "def",
              "n": -1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010302 首次拍組招式後計數加速２、17045609 訓練家出招後賦予物理增強(１)９（afterTrainer）、18044209 命中時防禦下降９。三旋擊、三旋擊・碎連續攻擊 3 次，每次命中都降低防禦 1 階段，所以這兩招共 −3；只在寶可夢招式攻擊命中時觸發，不含拍組招式。與被動「首次拍組招式後計數加速２」同 ID 的效果各自獨立，兩個都會觸發。"
    },
    "grid": [
      {
        "cell": 1013310000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013310001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013310002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013310003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013310004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013310005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013310006,
        "x": 0, "y": 2, "z": -2,
        "name": "速度下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1013310007,
        "x": 0, "y": 4, "z": -4,
        "name": "三旋擊：命中時防禦下降４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 813,
        "effect": {
          "id": 18044204,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 813,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.5
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.5
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）；三旋擊連續攻擊 3 次，每次命中都有 50% 機率，所以編成 3 個獨立的 50% 效果。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有５０％的機率會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有５０％的機率會降低對手的防禦１階段。"
      },
      {
        "cell": 1013310008,
        "x": 0, "y": 5, "z": -5,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
        "cell": 1013310009,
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
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "命中率不會降低。"
      },
      {
        "cell": 1013310010,
        "x": -1, "y": -3, "z": 4,
        "name": "命中時閃避率提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18108409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 813,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 2
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 6022,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "三旋擊、三旋擊・碎連續攻擊 3 次，每次命中都提高閃避率 1 階段，所以這兩招共 +3；閃避率只影響我方被攻擊時的命中，不影響輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會提高自己的閃避率１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會提高自己的閃避率１階段。"
      },
      {
        "cell": 1013310011,
        "x": 1, "y": -4, "z": 3,
        "name": "命中時能力下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18102209,
          "triggers": [
            {
              "on": "afterAttackHit",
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
                  "n": -1
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 813,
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
                  "n": -1,
                  "times": 2
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 6022,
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
                  "n": -1,
                  "times": 2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。連續攻擊的招式（三旋擊、三旋擊・碎）每次命中都會發動，另外加一個觸發補上多出來的次數。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1013310012,
        "x": 1, "y": 1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013310013,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013310014,
        "x": 1, "y": 2, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013310015,
        "x": 3, "y": 1, "z": -4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013310016,
        "x": 2, "y": 2, "z": -4,
        "name": "三旋擊：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 813,
        "value": 1
      },
      {
        "cell": 1013310017,
        "x": 1, "y": 3, "z": -4,
        "name": "三旋擊：威力+1",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 813,
        "value": 1
      },
      {
        "cell": 1013310018,
        "x": 3, "y": 2, "z": -5,
        "name": "三旋擊：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 813,
        "value": 1
      },
      {
        "cell": 1013310019,
        "x": 2, "y": 3, "z": -5,
        "name": "三旋擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 813,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 813,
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
        "cell": 1013310020,
        "x": 1, "y": 4, "z": -5,
        "name": "冰雹時威力提升５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13011405,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ],
          "notes": "等級 5 → 招式威力 +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。需要冰雹天氣。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，會提高招式的威力。"
      },
      {
        "cell": 1013310021,
        "x": 3, "y": 3, "z": -6,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1013310022,
        "x": 2, "y": 4, "z": -6,
        "name": "冰雹時拍組招式威力提升５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010905,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ],
          "notes": "等級 5 → 拍組招式威力 +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。需要冰雹天氣。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，會提高拍組招式的威力。"
      },
      {
        "cell": 1013310023,
        "x": -2, "y": 1, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013310024,
        "x": -3, "y": 1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013310025,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013310026,
        "x": -3, "y": 0, "z": 3,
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
        "cell": 1013310027,
        "x": -1, "y": -1, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013310028,
        "x": -2, "y": -1, "z": 3,
        "name": "速度強化＋：招式後閃避率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19052,
        "effect": {
          "id": 18046801,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19052,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "閃避率只影響我方被攻擊時的命中，不影響輸出。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1013310029,
        "x": -3, "y": -1, "z": 4,
        "name": "速度強化＋：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19052,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19052,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19052,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1013310030,
        "x": -1, "y": -2, "z": 3,
        "name": "依對手速度降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011301,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依能力階段」類被動的既有估值：每降低 1 階對手速度，拍組招式威力 +16.7%，最多 +100%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1013310031,
        "x": -2, "y": -2, "z": 4,
        "name": "三旋擊：命中時ＨＰ回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 813,
        "effect": {
          "id": 11012201,
          "notes": "沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "使出招式攻擊命中時，有２０％的機率會回復自己的ＨＰ。若使出有連續效果的招式，則在每次攻擊命中時，都有２０％的機率會回復自己的ＨＰ。"
      },
      {
        "cell": 1013310032,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013310033,
        "x": 3, "y": -2, "z": -1,
        "name": "冰雹無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010501,
          "notes": "不會受到冰雹所造成的傷害：只影響我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1013310034,
        "x": 2, "y": -2, "z": 0,
        "name": "三旋擊：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 813,
        "value": 1
      },
      {
        "cell": 1013310035,
        "x": 1, "y": -2, "z": 1,
        "name": "三旋擊：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 813,
        "value": 1
      },
      {
        "cell": 1013310036,
        "x": 3, "y": -3, "z": 0,
        "name": "三旋擊：命中率+5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 813,
        "value": 5
      },
      {
        "cell": 1013310037,
        "x": 2, "y": -3, "z": 1,
        "name": "上場時下次必中要害",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17041201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "critNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會讓自己變成下次必中要害狀態。"
      },
      {
        "cell": 1013310038,
        "x": 1, "y": -3, "z": 2,
        "name": "拍組招式後賦予物理增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17046609,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1013310039,
        "x": 3, "y": -4, "z": 1,
        "name": "無傷上場時挺住",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在 HP 全滿狀態上場時變成挺住狀態：只影響我方生存，引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1013310040,
        "x": 2, "y": -4, "z": 2,
        "name": "訓練家出招後下次效果絕佳威力提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17047109,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1013310041,
        "x": -1, "y": 2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013310042,
        "x": -2, "y": 3, "z": -1,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1013310043,
        "x": -1, "y": 3, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013310044,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013310045,
        "x": -2, "y": 4, "z": -2,
        "name": "三旋擊・碎：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6022,
        "value": 1
      },
      {
        "cell": 1013310046,
        "x": -3, "y": 5, "z": -2,
        "name": "三旋擊・碎：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6022,
        "value": 1
      },
      {
        "cell": 1013310047,
        "x": -1, "y": 4, "z": -3,
        "name": "三旋擊・碎：威力+1",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6022,
        "value": 1
      },
      {
        "cell": 1013310048,
        "x": -2, "y": 5, "z": -3,
        "name": "三旋擊・碎：命中率+5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 6022,
        "value": 5
      },
      {
        "cell": 1013310049,
        "x": -3, "y": 6, "z": -3,
        "name": "我可不能置之不顧：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11331,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11331,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11331,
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
        "cell": 1013310050,
        "x": -1, "y": 5, "z": -4,
        "name": "依對手速度降幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013201,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "遊戲資料沒有倍率數字，沿用引擎既有的「依對手能力降幅威力提升」編碼：每降低 1 階對手速度，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1013310051,
        "x": -2, "y": 6, "z": -4,
        "name": "上場時命中率提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18090102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的命中率２階段。"
      },
      {
        "cell": 1013310052,
        "x": 0, "y": 3, "z": -3,
        "name": "為了你立志成為最強之三旋擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 95500,
        "value": 25
      },
      {
        "cell": 1013310053,
        "x": 0, "y": -3, "z": 3,
        "name": "為了你立志成為最強之三旋擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 95500,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 99031701,
        "name": "美極套裝小銀的全心全意",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。招式必定會命中。首次上場時，會讓自己變成下次傷害防禦狀態。",
        "key": "ex99031701",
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
        "sureHit": true,
        "notes": "塔專用的潛能餅乾２（itemId 540000000140，PotentialLot 707011，單一效果）。首次上場時拍組倒數 −1、招式必定會命中（sureHit）；「首次上場時下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000424，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "key": "ex16010305",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000424，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "key": "ex17085605",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000424，PotentialLot 707006 三選一之一）。"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "key": "ex15014501",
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
        "notes": "寶可夢３０週年美極套裝小銀專用潛能餅乾（itemId 540000000692，PotentialLot 810001，單一效果）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-06-17 核對 PoMaTools 的 _startDate（2023-06-17T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 support（2024-05-20 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "三旋擊、三旋擊・碎：連續攻擊 3 次，第 2、3 次的威力是第 1 次的 2、3 倍。引擎沒有逐次遞增的威力，編成 hits: 3、powerMultiplier: 2（威力 ×2 是 1、2、3 倍的平均，總傷害等價）。三旋擊・碎的「每次攻擊命中時拍組倒數 −1、擊中要害率提高１階段」以 3 次合計編碼（倒數 −3、擊中要害率 +3）；它要自己的ＨＰ全滿才開放。",
      "對寶可夢的愛與信賴（超覺醒被動，TrainerSpecialAwaking 32017701，超覺醒 5 解鎖）與被動「首次拍組招式後計數加速２」是同一個效果，各自編碼、兩者都會觸發（首次拍組招式後共 −4）；這是依兩者各自獨立生效的解讀，遊戲內是否疊加未驗證。",
      "「依速度升幅拍組招式↑」「依對手速度降幅（拍組招式）」「依對手速度降幅威力提升」遊戲資料沒有倍率數字，沿用引擎既有的估算：招式每階 +5%（最多 +30%）、拍組招式每階 +16.7%（最多 +100%）；「為了你立志成為最強之三旋擊」的對手速度降幅用 powerByTargetDrops（只看速度）。",
      "「冰雹時威力提升５」「冰雹時拍組招式威力提升５」依通用規則等級 × 10% = +50%，需要冰雹天氣（本組沒有造成冰雹的招式，由計算器手動設定）。",
      "石盤有機率的效果（三旋擊命中時防禦下降４ 50%、招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；「命中時能力下降９」為隨機降低七項能力之一，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "未編碼：被動／石盤的 HP 回復（三旋擊：命中時ＨＰ回復１）、「無傷上場時挺住」、「冰雹無效」只影響我方生存或受到的傷害，不影響輸出；閃避率提升只影響我方被攻擊時的命中，已編碼但不影響輸出。",
      "「速度下降無效」「命中率下降無效」用 statImmune、「畏縮無效」用 immune、「解除異常狀態」用 cureFirst 表示。",
      "專屬幸運技能共三種潛能餅乾：美極套裝小銀的全心全意（itemId 540000000140，PotentialLot 707011）、塔專用潛能餅乾１三選一（itemId 540000000424，PotentialLot 707006：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５）、寶可夢３０週年美極套裝小銀專用潛能餅乾（itemId 540000000692，PotentialLot 810001：首次上場時＆首次拍組招式後計數加速１）；數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
