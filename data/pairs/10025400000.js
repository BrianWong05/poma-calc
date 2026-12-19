/* 小菘（2024春季）＆達摩狒狒 — 來源：brybry 遊戲資料表（trainerId 10025400000，2026-12-14 取得，首次推出 2024-02-11）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10025400000",
    "releaseDate": "2024-02-11",
    "name": "小菘（2024春季）＆達摩狒狒",
    "short": "小菘（2024春季）",
    "mon": "達摩狒狒",
    "type": "ice",
    "weak": "rock",
    "role": "strikeP",
    "exRole": "tech",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "冰",
      "神奧",
      "道館館主",
      "季節服裝",
      "烹飪"
    ],
    "themeSkills": [
      {"tag": "冰", "type": "ice", "atk": 30},
      {"tag": "神奧", "atk": 8},
      {"tag": "道館館主", "atk": 8},
      {"tag": "季節服裝", "atk": 9},
      {"tag": "烹飪", "atk": 9}
    ],
    "stats": {
      "hp": [
        114,
        196,
        274,
        582,
        650,
        718,
        922
      ],
      "atk": [
        21,
        76,
        127,
        336,
        380,
        424,
        556
      ],
      "def": [
        10,
        30,
        48,
        125,
        141,
        157,
        205
      ],
      "spa": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        10,
        30,
        48,
        125,
        141,
        157,
        205
      ],
      "spe": [
        12,
        59,
        104,
        280,
        316,
        352,
        460
      ]
    },
    "moves": [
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
        "id": 6047,
        "name": "鬥魂冰柱墜擊",
        "desc": "【開放條件】自己的寶可夢使出１次招式時【封印條件】使出此招式時使出此招式前，使用「冰柱墜擊」的次數越多，威力就提高得越多。（最多對應４次）（每使出１次威力提升＋５０％）（威力最多可提升２００％）在使出招式後，威力會恢復原狀。讓對手陷入畏縮狀態。",
        "group": "buddy",
        "type": "ice",
        "cat": "phys",
        "power": 120,
        "acc": 100,
        "gauge": 0,
        "uses": 2,
        "target": "opp1",
        "lockedUntilOwnMove": "move",
        "requiresLabel": "自己的寶可夢使出１次招式時",
        "resetsCast": 556,
        "powerIf": [
          {
            "cond": {
              "k": "cast",
              "moveId": 556,
              "min": 1
            },
            "mult": 1.5,
            "label": "冰柱墜擊使用過1次以上"
          },
          {
            "cond": {
              "k": "cast",
              "moveId": 556,
              "min": 2
            },
            "mult": 1.3333333333333333,
            "label": "冰柱墜擊使用過2次以上"
          },
          {
            "cond": {
              "k": "cast",
              "moveId": 556,
              "min": 3
            },
            "mult": 1.25,
            "label": "冰柱墜擊使用過3次以上"
          },
          {
            "cond": {
              "k": "cast",
              "moveId": 556,
              "min": 4
            },
            "mult": 1.2,
            "label": "冰柱墜擊使用過4次以上"
          }
        ],
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch"
          }
        ],
        "notes": "開放條件「自己的寶可夢使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove: 'move' 表示（訓練家招式和道具不算）。「使出此招式前，使用「冰柱墜擊」的次數越多，威力就提高得越多（每次 +50%，最多 4 次、+200%）」以四個 cast 條件的乘數表示（×1.5、×2、×2.5、×3）；「在使出招式後，威力會恢復原狀」以 resetsCast 556 表示：使出此招式後冰柱墜擊的次數從 0 重新算。倍率和重新算的方式與 PoMaTools、PasioNavi 一致（2026-12-19 核對）；PasioNavi 從招式使用紀錄算上一次鬥魂冰柱墜擊之後的冰柱墜擊次數，不看有沒有命中，所以沒打中也重新算。Move 表 tags 是 QuickMove（快攻），引擎沒有對應欄位，未編碼。"
      },
      {
        "id": 10254,
        "name": "要俐落地上囉！",
        "desc": "提高自己的攻擊４階段。提高自己的擊中要害率３階段。讓自己變成附帶回復狀態。",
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
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "「讓自己變成附帶回復狀態」是持續回復 HP，不影響輸出，未編碼。"
      }
    ],
    "startForm": "normal",
    "forms": {
      "normal": {
        "name": "普通模式"
      },
      "zen": {
        "name": "達摩模式"
      }
    },
    "sync": {
      "id": 105300,
      "name": "重現回憶中的味道之冰之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 99015801,
        "name": "是在這邊點餐嗎？",
        "desc": "在自己的ＨＰ剩下約５０％以下時，會變成伽勒爾的樣子／達摩模式。在自己的ＨＰ剩下約５０％以上時，會變成伽勒爾的樣子／普通模式。在場上且改變形態時，會提高自己的下次物理招式威力增強２階段。",
        "notes": "剛好 50% 當作達摩模式。開場就把 HP 設成一半以下，也算在場上改變形態（推測）。",
        "triggers": [
          {
            "on": "crossHalfHp",
            "do": [
              {
                "op": "form",
                "form": "zen",
                "if": {
                  "k": "form",
                  "form": "normal"
                }
              },
              {
                "op": "form",
                "form": "normal",
                "if": {
                  "k": "form",
                  "form": "zen"
                }
              },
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
      {
        "id": 13014505,
        "name": "計量槽消耗增加威力提升５",
        "desc": "使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力。",
        "gaugeCostDown": -1,
        "power": [
          {
            "scope": "move",
            "value": 0.5
          }
        ],
        "notes": "「使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力」：多用的計量槽以 gaugeCostDown: −1 表示（只對攻擊招式，同引擎對這類被動的既有寫法）。威力提升的數字遊戲資料沒有給，依通用規則階級 5 × 10% = +50%，編為寶可夢招式（scope move，不含拍組招式）。"
      },
      {
        "id": 18050901,
        "name": "拍組招式瞄準要害１",
        "desc": "使出拍組招式攻擊時，容易擊中要害。",
        "critStage": [
          {
            "scope": "sync",
            "n": 1
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1002540000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002540001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1002540002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002540003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1002540004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002540005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002540006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1002540007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002540008,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002540009,
        "x": 1, "y": 2, "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1002540010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1002540011,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1002540012,
        "x": 1, "y": 3, "z": -4,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "冰柱墜擊：命中率+10",
        "kind": "accuracy",
        "moveId": 556,
        "value": 10
      },
      {
        "cell": 1002540013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002540014,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "上場時下次計量槽消耗０",
        "kind": "passive",
        "effect": {
          "id": 17043101,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1002540015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰柱墜擊：妨害機率提升１",
        "kind": "passive",
        "moveId": 556,
        "effect": {
          "id": 22010201,
          "moveId": 556,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（階級 1 → ×２，冰柱墜擊的畏縮 30% 變 60%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1002540016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時下次不消耗計量槽３",
        "kind": "passive",
        "effect": {
          "id": 17044803,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → ４０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1002540017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002540018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1002540019,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002540020,
        "x": -1, "y": -2, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1002540021,
        "x": -2, "y": -2, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 556,
        "value": 3
      },
      {
        "cell": 1002540022,
        "x": -3, "y": -2, "z": 5,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002540023,
        "x": -1, "y": -3, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "傷藥：招式後招式次數回復２",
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
          "notes": "等級 2 → 30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002540024,
        "x": -2, "y": -3, "z": 5,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "攻擊下降無效",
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
        "cell": 1002540025,
        "x": -3, "y": -3, "z": 6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1002540026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時攻擊提升２",
        "kind": "passive",
        "effect": {
          "id": 18045902,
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
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1002540027,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依攻擊升幅威力提升",
        "kind": "passive",
        "effect": {
          "id": 13013401,
          "power": [
            {
              "scope": "move",
              "stat": "atk",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「自己的能力提高得越多，招式的威力就提高得越多」既有的編碼：每提高 1 階攻擊，招式威力 +5%，最多 +30%（攻擊 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1002540028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002540029,
        "x": 3, "y": -2, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "冰雹無效",
        "kind": "passive",
        "effect": {
          "id": 17010501,
          "notes": "不會受到冰雹所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1002540030,
        "x": 2, "y": -2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "鬥魂冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 6047,
        "value": 3
      },
      {
        "cell": 1002540031,
        "x": 1, "y": -2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "鬥魂冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 6047,
        "value": 3
      },
      {
        "cell": 1002540032,
        "x": 3, "y": -3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "鬥魂冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 6047,
        "value": 3
      },
      {
        "cell": 1002540033,
        "x": 2, "y": -3, "z": 1,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "冰雹時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010502,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ],
          "notes": "冰雹時計量槽累積 ×[1＋2×25%÷拍組數]。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002540034,
        "x": 1, "y": -3, "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "冰雹時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040301,
          "notes": "冰雹時每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為冰雹時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1002540035,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時防禦下降９",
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
        "cell": 1002540036,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時賦予物理增強(１)３",
        "kind": "passive",
        "effect": {
          "id": 17069003,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → ４０％機率（資料 40）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1002540037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002540038,
        "x": -3, "y": 2, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "畏縮無效",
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
        "cell": 1002540039,
        "x": -2, "y": 2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "鬥魂冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 6047,
        "value": 3
      },
      {
        "cell": 1002540040,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "鬥魂冰柱墜擊：威力+3",
        "kind": "power",
        "moveId": 6047,
        "value": 3
      },
      {
        "cell": 1002540041,
        "x": -3, "y": 3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "拍組招式效果絕佳時威力↑３",
        "kind": "passive",
        "effect": {
          "id": 16010303,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": "superEffective"
            }
          ],
          "notes": "階級 3 × 10% = +30%（引擎通用規則，遊戲資料沒有給百分比）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組招式的威力。"
      },
      {
        "cell": 1002540042,
        "x": -2, "y": 3, "z": -1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1002540043,
        "x": -1, "y": 3, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "要俐落地上囉！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10254,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10254,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10254,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級 2 → 30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002540044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依攻擊升幅拍組招式↑",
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
        "cell": 1002540045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "擊中要害無效",
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1002540046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "重現回憶中的味道之冰之衝擊：威力+25",
        "kind": "power",
        "moveId": 105300,
        "value": 25
      },
      {
        "cell": 1002540047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "重現回憶中的味道之冰之衝擊：威力+25",
        "kind": "power",
        "moveId": 105300,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        "notes": "塔專用潛能餅乾（itemId 540000000474，PotentialLot 707004，三選一之一；PoMaTools 顯示的塔餅乾 itemId 是 540000000139，這裡以遊戲資料的 PotentialItem 為準）。效果絕佳時威力提升５ = 階級 5 × 10%。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000474，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10%。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000474，三選一之一）。"
      }
    ],
    "notes": [
      "分類 seasonal（Trainer 表 exclusivity 3、scoutMethod 1；PoMaTools meta.exclusivity 3）。首次推出日期 2024-02-11 取自 PoMaTools sync_meta_list 的 meta._startDate（1707631200000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "體系 Trainer 表 role 0（引擎 strikeP）。exRole：Trainer 表沒有 exRole／EX 欄位，採 PoMaTools（meta.exRole 3，hasEX true，_exRoleDate 與 _startDate 相同），依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 exRole tech。",
      "沒有極巨化、超級進化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有這組、PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false），所以 max、saPassive 為 null。",
      "寶可夢是達摩狒狒（伽勒爾的樣子，MonsterBase formId 80014「普通模式」）。MonsterVariation 有一筆 form 2（formId 80015「達摩模式」，actorId pm0555_12_31）：能力倍率全部 100、招式／被動／屬性／弱點都沒有改變，所以不需要 megaScale。兩種模式只差在改變形態時的下次物理招式威力增強２階段，每次 HP 跨過一半都會發動。Trainer 表與 PoMaTools 的屬性（冰）、弱點（岩石）一致。",
      "傷藥（19000）是 Move.user 為寶可夢、u3 為 2 的道具招式（group item，不耗計量槽，使用次數 2 次，回復約 40% 最大 HP，以 healMaxHp 表示）；要俐落地上囉！（10254）是訓練家招式（使用次數 1 次，對象自己）。石盤掛在它們上面的「招式後招式次數回復２」用 afterTrainer 觸發，30% 機率依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "冰柱墜擊的畏縮 30% 與「攻擊時賦予…」類被動、「招式後招式計量槽增加３」（40%）、「攻擊時下次不消耗計量槽３」（40%）、「攻擊時賦予物理增強(１)３」（40%）都依「有機率的追加效果」設定表示（預設當作沒發生）；石盤「妨害機率提升１」沿用既有的「階級＋1」倍率約定（畏縮 30% → 60%），是推測。",
      "「依攻擊升幅威力提升」每階 5%（招式，上限 30%）、「依攻擊升幅拍組招式↑」每階 16.7%（拍組招式，上限 100%）沿用其他拍組檔對同一類被動的寫法，遊戲表沒有直接給倍率；「拍組招式效果絕佳時威力↑３」為階級 × 10% = +30%。「冰雹時招式計量槽加速２」以 gaugeAccel 表示（加速值沿用階級 = 加速值的既有寫法）。",
      "沒有模擬的效果：「冰雹無效」「冰雹時ＨＰ回復１」「擊中要害無效」（只影響我方受傷或回復）、要俐落地上囉！的附帶回復狀態。這組沒有自己變天氣的招式，「冰雹時…」的石盤被動要由隊友造成冰雹才會成立。",
      "「攻擊下降無效」以 statImmune atk、「畏縮無效」以 immune flinch、「解除異常狀態」以 cureFirst abnormal 表示；只在模擬器的對手對我方施加效果時有作用。「上場時下次計量槽消耗０」「上場時攻擊提升２」以 battleStart 觸發。石盤「冰柱墜擊：命中率+10」為 Ability type 10（命中率加成，kind accuracy）。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000474，PotentialLot 707004 三選一）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時物理／特殊增強２。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
