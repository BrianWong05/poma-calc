/* 派帕（2025冬季）＆狠辣椒 — 來源：brybry 遊戲資料表（trainerId 10317400000，2026-12-14 取得，首次推出 2025-12-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10317400000",
    "releaseDate": "2025-12-15",
    "name": "派帕（2025冬季）＆狠辣椒",
    "short": "派帕（2025冬季）",
    "mon": "狠辣椒",
    "type": "fire",
    "weak": "rock",
    "role": "tech",
    "exRole": "support",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "火",
      "帕底亞",
      "勁敵",
      "季節服裝",
      "烹飪"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "type": "fire",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "烹飪",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        112,
        190,
        265,
        562,
        626,
        690,
        882
      ],
      "atk": [
        13,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "def": [
        15,
        39,
        60,
        148,
        168,
        188,
        248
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
        15,
        39,
        60,
        148,
        168,
        188,
        248
      ],
      "spe": [
        9,
        51,
        90,
        244,
        276,
        308,
        404
      ]
    },
    "moves": [
      {
        "id": 126,
        "name": "大字爆炎",
        "desc": "有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 116,
        "acc": 85,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ]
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
        "id": 6165,
        "name": "辣到爆炸之過熱",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時攻擊必定會命中。使我方全體拍組的下次特殊招式威力增強從１～４提高任一階段。（我方全體拍組皆提高相同階段。）",
        "group": "buddy",
        "type": "fire",
        "cat": "spec",
        "power": 250,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "lockedUntilOwnMove": true,
        "onHit": [
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "nRange": [1, 4]
          }
        ],
        "notes": "開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示；攻擊必定會命中（引擎本來就當作命中）。「使我方全體拍組的下次特殊招式威力增強從１～４提高任一階段（我方全體拍組皆提高相同階段）」是隨機階段，以 nRange 表示，依「隨機抽選的效果」設定（當作沒發生時只算一定會有的下限 1 階，當作最有利時 4 階；擲骰時每一階機率相同，遊戲資料沒有機率，是假設）。"
      },
      {
        "id": 13174,
        "name": "看我大展廚藝！",
        "desc": "提高自己的特攻４階段。提高自己的命中率１階段。提高自己的擊中要害率３階段。提高自己的下次特殊招式威力增強１階段。",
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
            "n": 4
          },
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
            "op": "upNext",
            "who": "self",
            "cat": "spec",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 123800,
      "name": "勁辣灼熱的調味之火之光線",
      "desc": "自己的特攻提高得越多，威力就越大。",
      "group": "sync",
      "type": "fire",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spa"
    },
    "max": null,
    "passives": [
      {
        "id": 99036101,
        "name": "令人食指大動的爆辣料理",
        "desc": "我方隊伍使出拍組招式後，會讓自己有樹果效果的招式的使用次數減少１次，並且讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "spendUse",
                "moveId": 18501,
                "effects": []
              },
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "我方隊伍使出拍組招式後，自己的「木子果」（18501）剩餘次數減少１次（沒有使出效果，以 spendUse 搭配空的效果表示；次數已用完時引擎不再扣），並讓發動拍組招式所需的行動數減少１次。「並且」以兩個互不依賴的效果編碼，所以木子果用完後仍會 −1 倒數（資料表沒有說明用完後是否仍發動）。"
      },
      {
        "id": 99036201,
        "name": "派帕特製之灼熱辣醬",
        "desc": "當自己有樹果效果的招式的使用次數為１次以上且使出拍組招式後，會讓發動拍組招式所需的行動數減少２次。",
        "triggers": [
          {
            "on": "afterSync",
            "if": {
              "k": "hasUse",
              "moveId": 18501
            },
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          }
        ],
        "notes": "「自己有樹果效果的招式（木子果 18501）的使用次數為１次以上」以 hasUse 表示（剩餘次數不為０；MoveAndPassiveSkillDigit 的門檻 1、減少 2 次）。「使出拍組招式後」這條沒有寫「我方隊伍」，編為自己使出拍組招式後（afterSync）；引擎先處理 afterSync、再處理 teamSync，所以同一次拍組招式是先看剩餘次數、再由「令人食指大動的爆辣料理」扣次數。"
      },
      {
        "id": 17046509,
        "name": "招式後下次不消耗計量槽９",
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "階級 9 = 必定發動。「招式成功時」編為寶可夢招式（含同步招式）成功後；道具招式（木子果）和訓練家招式在引擎裡只觸發 afterTrainer，不會觸發這個被動。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1031740000,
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
        "cell": 1031740001,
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
        "cell": 1031740002,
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
        "cell": 1031740003,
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
        "cell": 1031740004,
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
        "cell": 1031740005,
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
        "cell": 1031740006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1031740007,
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
        "cell": 1031740008,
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
        "cell": 1031740009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1031740010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "大字爆炎：威力+4",
        "kind": "power",
        "moveId": 126,
        "value": 4
      },
      {
        "cell": 1031740011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "大字爆炎：威力+4",
        "kind": "power",
        "moveId": 126,
        "value": 4
      },
      {
        "cell": 1031740012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "大字爆炎：威力+4",
        "kind": "power",
        "moveId": 126,
        "value": 4
      },
      {
        "cell": 1031740013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "拍組招式後附帶回復",
        "kind": "passive",
        "effect": {
          "id": 17045501,
          "notes": "附帶回復的持續 HP 效果不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1031740014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手灼傷時拍組招式↑９",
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
        "cell": 1031740015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "大字爆炎：命中率+10",
        "kind": "accuracy",
        "moveId": 126,
        "value": 10
      },
      {
        "cell": 1031740016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "大字爆炎：異常機率提升９",
        "kind": "passive",
        "moveId": 126,
        "effect": {
          "id": 22010109,
          "moveId": 126,
          "statusChanceMultiplier": 10,
          "statusFamily": "abnormal",
          "notes": "異常機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０，大字爆炎的灼傷 10% 變 100%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1031740017,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1031740018,
        "x": -3,
        "y": 1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1031740019,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "辣到爆炸之過熱：威力+4",
        "kind": "power",
        "moveId": 6165,
        "value": 4
      },
      {
        "cell": 1031740020,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "辣到爆炸之過熱：威力+4",
        "kind": "power",
        "moveId": 6165,
        "value": 4
      },
      {
        "cell": 1031740021,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "辣到爆炸之過熱：威力+4",
        "kind": "power",
        "moveId": 6165,
        "value": 4
      },
      {
        "cell": 1031740022,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "上場時特攻提升２",
        "kind": "passive",
        "effect": {
          "id": 18045102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1031740023,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "首次上場時特殊增強１",
        "kind": "passive",
        "effect": {
          "id": 17071901,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1031740024,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "特攻提升時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13018403,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "spa"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；以自己的特攻階段 > 0 為條件。"
        },
        "encoded": true,
        "desc": "當自己的特攻提高時，會提高招式的威力。"
      },
      {
        "cell": 1031740025,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時賦予畏縮４",
        "kind": "passive",
        "effect": {
          "id": 17041304,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1031740026,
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
        "cell": 1031740027,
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
        "cell": 1031740028,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "辣到爆炸之過熱：威力+4",
        "kind": "power",
        "moveId": 6165,
        "value": 4
      },
      {
        "cell": 1031740029,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "辣到爆炸之過熱：威力+4",
        "kind": "power",
        "moveId": 6165,
        "value": 4
      },
      {
        "cell": 1031740030,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "辣到爆炸之過熱：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 6165,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6165,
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
        "cell": 1031740031,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1031740032,
        "x": 1,
        "y": -3,
        "z": 2,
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
        "cell": 1031740033,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "拍組招式後場地招式計量槽加速",
        "kind": "passive",
        "effect": {
          "id": 19023901,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1031740034,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依特攻升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16014401,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲表沒有給數字。依 PoMaTools 規則（16014401 屬於單一能力拍組招式系列，上限 +100%）和既有拍組檔的寫法：每提高 1 階特攻，拍組招式威力 +16.7%，最多 +100%；這是推測。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1031740035,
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
        "cell": 1031740036,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "睡眠無效",
        "kind": "passive",
        "effect": {
          "id": 17010601,
          "immune": [
            "sleep"
          ]
        },
        "encoded": true,
        "desc": "不會陷入睡眠狀態。"
      },
      {
        "cell": 1031740037,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1031740038,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1031740039,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "大字爆炎：威力+4",
        "kind": "power",
        "moveId": 126,
        "value": 4
      },
      {
        "cell": 1031740040,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "大字爆炎：威力+4",
        "kind": "power",
        "moveId": 126,
        "value": 4
      },
      {
        "cell": 1031740041,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "大字爆炎：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 126,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 126,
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
        "cell": 1031740042,
        "x": -2,
        "y": 5,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "看我大展廚藝！：招式後賦予拍組招式增強(１)Ｇ９",
        "kind": "passive",
        "moveId": 13174,
        "effect": {
          "id": 17078609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13174,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "sync",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動。「招式成功時」的招式是訓練家招式「看我大展廚藝！」，訓練家招式只觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的下次拍組招式威力增強１階段。"
      },
      {
        "cell": 1031740043,
        "x": -3,
        "y": 6,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "看我大展廚藝！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 13174,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13174,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13174,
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
        "cell": 1031740044,
        "x": -1,
        "y": 5,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後變成晴天",
        "kind": "passive",
        "effect": {
          "id": 19021101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "sunny",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將天氣變成日照強烈的狀態。"
      },
      {
        "cell": 1031740045,
        "x": -2,
        "y": 6,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後統一賦予特殊增強(１～４)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17091809,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "nRange": [1, 4]
                }
              ]
            }
          ],
          "notes": "「從１～４提高任一階段（我方全體拍組皆提高相同階段）」是隨機階段，以 nRange 表示，依「隨機抽選的效果」設定（當作沒發生時只算一定會有的下限 1 階，當作最有利時 4 階；擲骰時每一階機率相同，遊戲資料沒有機率，是假設）。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會使我方全體拍組的下次特殊招式威力增強從１～４提高任一階段。（我方全體拍組皆提高相同階段。）"
      },
      {
        "cell": 1031740046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "勁辣灼熱的調味之火之光線：威力+25",
        "kind": "power",
        "moveId": 123800,
        "value": 25
      },
      {
        "cell": 1031740047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "勁辣灼熱的調味之火之光線：威力+25",
        "kind": "power",
        "moveId": 123800,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex17049301",
        "id": 17049301,
        "name": "上場時賦予特殊增強Ｇ１",
        "desc": "上場時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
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
        "notes": "派帕（2025冬季）專用潛能餅乾１（itemId 540000000627，PotentialLot 711010）。"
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
        "notes": "塔專用潛能餅乾１（itemId 542000000027，PotentialLot 707006，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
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
        "notes": "塔專用潛能餅乾１（itemId 542000000027，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾１（itemId 542000000027，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 戰術型（Trainer.role 3 = tech）。Trainer 表沒有 exRole／EX 欄位（和其他拍組一樣）；EX 體系 輔助型（support，編號 2）取自 PoMaTools（meta.exRole 2，hasEX 為 true），引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2025-12-15 取自 PoMaTools 的 _startDate（1765778400000，UTC 06:00），資料版本 brybry（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組，PoMaTools features 也都是 false），max 與 saPassive 皆為 null。",
      "「木子果」（18501）是有樹果效果的道具招式（Move.user Pokemon、u3 = 2，group item），使用次數 3、不耗計量槽，效果解除我方異常狀態，沿用 10116900000 的 cure 寫法。「看我大展廚藝！」是訓練家招式（對象自己、使用次數 1、不耗計量槽）：特攻＋４、命中率＋１、擊中要害率＋３、自己的下次特殊招式威力增強＋１。",
      "「辣到爆炸之過熱」是 buddy 招式（開放條件「自己使出１次招式時」、封印條件「使出此招式時」），以 lockedUntilOwnMove 表示（沿用 10014900000 的寫法）；它「使我方全體拍組的下次特殊招式威力增強從１～４提高任一階段」和石盤的「拍組招式後統一賦予特殊增強(１～４)Ｇ９」是隨機階段，以 nRange 表示，依「隨機抽選的效果」設定。",
      "被動「令人食指大動的爆辣料理」（我方隊伍使出拍組招式後，木子果次數 −1、拍組倒數 −1）以 teamSync 觸發：spendUse 搭配空的效果表示扣次數、syncCd −1 不依賴剩餘次數；「派帕特製之灼熱辣醬」（木子果剩餘次數 ≥ 1 且自己使出拍組招式後倒數 −2）以 afterSync 搭配 hasUse 表示。兩個被動的數字都來自 MoveAndPassiveSkillDigit（1／1 與 1／2）。木子果次數只會被這個被動或自己使出而減少，引擎模擬的是「剩餘次數」。",
      "「招式後下次不消耗計量槽９」階級 9 = 必定發動，編為寶可夢招式成功後讓自己下次計量槽消耗 0（afterMove，requireHit）；道具招式（木子果）和訓練家招式不觸發 afterMove，所以不計入。",
      "「招式後招式計量槽增加３」的 40%、「招式後招式次數回復２」30%、「攻擊時賦予畏縮４」50%、大字爆炎的灼傷 10% 都依「有機率的追加效果」設定表示（預設當作沒發生）。「異常機率提升９」沿用「等級＋1」約定（×10，大字爆炎的灼傷 10% 變 100%），「對手灼傷時拍組招式↑９」用階級 × 10% = +90%，「特攻提升時威力提升３」+30%，「依特攻升幅拍組招式↑」依引擎既有估值（每階 +16.7%，上限 +100%）；這些都是推測，不是資料表給的倍率。",
      "沒有模擬的被動：拍組招式後附帶回復（只影響 HP）。睡眠無效、首次拍組招式後變成晴天、拍組招式後場地招式計量槽加速、拍組招式瞄準要害等都以引擎現有設定表示。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件（參數 2、3），已填 moveLevel。專屬幸運技能：專用潛能餅乾１（itemId 540000000627，PotentialLot 711010）上場時賦予特殊增強Ｇ１；塔專用潛能餅乾１（itemId 542000000027，PotentialLot 707006）三選一：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
