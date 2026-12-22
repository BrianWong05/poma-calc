/* 德克希歐＆太陽伊布 — 來源：brybry 遊戲資料表（trainerId 10188000000，2026-12-14 取得，首次推出 2024-11-17）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10188000000",
    "releaseDate": "2024-11-17",
    "name": "德克希歐＆太陽伊布",
    "short": "德克希歐",
    "mon": "太陽伊布",
    "type": "psychic",
    "weak": "dark",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "超能力",
      "卡洛斯",
      "對戰設施的強者",
      "知識豐富"
    ],
    "themeSkills": [
      {"tag": "超能力", "hp": 24, "type": "psychic", "atk": 24},
      {"tag": "卡洛斯", "hp": 7, "atk": 4},
      {"tag": "對戰設施的強者", "hp": 7, "atk": 4},
      {"tag": "知識豐富", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        92,
        167,
        239,
        525,
        585,
        645,
        825
      ],
      "atk": [
        11,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        12,
        33,
        51,
        128,
        144,
        160,
        208
      ],
      "spa": [
        21,
        76,
        127,
        336,
        380,
        424,
        556
      ],
      "spd": [
        14,
        37,
        58,
        146,
        162,
        178,
        226
      ],
      "spe": [
        17,
        62,
        104,
        269,
        305,
        341,
        449
      ]
    },
    "moves": [
      {
        "id": 94,
        "name": "精神強念",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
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
        ],
        "notes": "Move 標籤 33554432＝樹果（lsd move_tag）；這是這組唯一有樹果效果的招式，被動、石盤的「有樹果效果的招式」都用 moveId 18501 表示。寶可夢的道具類招式（group item，計量槽 ０）。"
      },
      {
        "id": 6089,
        "name": "精神強念・曙光",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】自己的特攻未處於提高狀態時攻擊必定會命中。降低對手的特防２階段。讓自己變成下次計量槽消耗０狀態。提高自己的下次特殊招式威力增強１階段。使出此招式攻擊且自己的「木子果」的剩餘次數為１以上時，會減少該使用次數１次並幫自己的同步招式的使用次數回復１次。",
        "group": "buddy",
        "type": "psychic",
        "cat": "spec",
        "power": 200,
        "acc": 0,
        "gauge": 3,
        "uses": 1,
        "target": "opp1",
        "requiresRaisedStat": "spa",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          },
          {
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "spec",
            "n": 1
          },
          {
            "op": "spendUse",
            "moveId": 18501,
            "effects": []
          }
        ],
        "restoreUseIf": {
          "k": "hasUse",
          "moveId": 18501
        },
        "notes": "開放條件「自己的特攻處於提高狀態時」、封印條件「自己的特攻未處於提高狀態時」用 requiresRaisedStat: spa 表示（每次使用都要特攻在提高狀態）。說明裡引用的招式名稱（資料表是 MoveId 參照）是木子果（18501）：「使出此招式攻擊且木子果剩餘次數為１以上時，減少木子果使用次數１次並幫自己的同步招式（精神強念・曙光本身，使用次數 1）回復１次」用 onHit 的 spendUse（木子果還有次數才減少）加 restoreUseIf（引擎在這招用完次數之後才判斷、條件 hasUse＝木子果還有剩餘次數）表示。因為引擎是在木子果次數用掉之後才判斷，木子果只剩最後 1 次時（用掉後剩 0）不會回復這招的次數，比遊戲少回復一次，是已知的低估。攻擊必定會命中（acc 0）。"
      },
      {
        "id": 11880,
        "name": "就展示給你看看吧！",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的５０％。解除自己的異常狀態。讓自己變成下次傷害防禦狀態。",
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
            "op": "healMaxHp",
            "percent": 50
          },
          {
            "op": "cure",
            "who": "self",
            "kinds": [
              "paralysis",
              "poison",
              "toxic",
              "burn",
              "sleep",
              "freeze"
            ]
          }
        ],
        "notes": "回復自己約 50% 最大 HP 用 healMaxHp 表示；「讓自己變成下次傷害防禦狀態」只影響受到的傷害，未編碼。"
      }
    ],
    "sync": {
      "id": 51103,
      "name": "換句話說就是前輩之至高精神破壞波",
      "desc": "自己的特攻提高得越多，威力就越大。",
      "group": "sync",
      "type": "psychic",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spa",
      "notes": "「自己的特攻提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByStatStage 估算（每階 +16.7%，最多 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 99020301,
        "name": "百聞不如一見",
        "desc": "使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力。上場時，會提高自己的特攻４階段。上場時，會提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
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
        "gaugeCostDown": -1,
        "power": [
          {
            "scope": "move",
            "value": 0.5
          }
        ],
        "notes": "「使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力」遊戲資料沒有倍率數字（這個 99 開頭的獨有被動沒有 PassiveSkillChild），沿用 10122900000.js 對同句說明的估算：額外消耗 1 條計量槽（gaugeCostDown: -1，只對攻擊招式）、招式威力 +50%（估算值）。上場時特攻 +4、擊中要害率 +3 為資料明寫。"
      },
      {
        "id": 13061509,
        "name": "隊伍使出拍組招式後同步招式次數回復９",
        "desc": "我方隊伍使出拍組招式後，會幫自己的同步招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 6089,
                "n": 1
              }
            ]
          }
        ],
        "notes": "「幫自己的同步招式的使用次數回復１次」：同步招式是精神強念・曙光（6089）。"
      },
      {
        "id": 17074503,
        "name": "首次樹果次數為０時特殊增強３",
        "desc": "當自己有樹果效果的招式的使用次數首次變成０時，會提高自己的下次特殊招式威力增強３階段。",
        "triggers": [
          {
            "on": "firstDepleteMove",
            "moveId": 18501,
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 3
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32016001,
      "name": "就讓我和你比試一下吧",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。首次上場時，會將場地變成精神場地。首次上場時，會提高自己的下次特殊招式威力增強３階段。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "terrain",
              "type": "psychic",
              "ex": false
            },
            {
              "op": "upNext",
              "who": "self",
              "cat": "spec",
              "n": 3
            }
          ]
        },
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
      ],
      "notes": "PassiveSkillChild：15010302 首次拍組招式後計數加速２、19051301 首次上場時變成精神場地、17071903 首次上場時特殊增強３。"
    },
    "grid": [
      {
        "cell": 1018800000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1018800001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1018800002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1018800003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1018800004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1018800005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1018800006,
        "x": 0, "y": 2, "z": -2,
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
        "cell": 1018800007,
        "x": 0, "y": 4, "z": -4,
        "name": "精神強念：攻擊時賦予特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 94,
        "effect": {
          "id": 17069509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 94,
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
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1018800008,
        "x": 0, "y": 5, "z": -5,
        "name": "寶可夢招式及拍組招式擊中要害化",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18051501,
          "alwaysCritScope": "moveAndSync"
        },
        "encoded": true,
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。"
      },
      {
        "cell": 1018800009,
        "x": 0, "y": -2, "z": 2,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1018800010,
        "x": -1, "y": -3, "z": 4,
        "name": "拍組招式後下次效果絕佳威力提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
        "cell": 1018800011,
        "x": 1, "y": -4, "z": 3,
        "name": "拍組招式後賦予特殊增強(２)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17072009,
          "triggers": [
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
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1018800012,
        "x": 1, "y": 1, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1018800013,
        "x": 2, "y": 1, "z": -3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1018800014,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1018800015,
        "x": 3, "y": 1, "z": -4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1018800016,
        "x": 2, "y": 2, "z": -4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1018800017,
        "x": 1, "y": 3, "z": -4,
        "name": "精神強念：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 94,
        "value": 3
      },
      {
        "cell": 1018800018,
        "x": 3, "y": 2, "z": -5,
        "name": "精神強念：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 94,
        "value": 3
      },
      {
        "cell": 1018800019,
        "x": 2, "y": 3, "z": -5,
        "name": "精神強念：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 94,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 94,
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
        "cell": 1018800020,
        "x": 1, "y": 4, "z": -5,
        "name": "攻擊時特防下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18046409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1018800021,
        "x": 3, "y": 3, "z": -6,
        "name": "精神強念：下降機率提升９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 94,
        "effect": {
          "id": 22010309,
          "statDropChanceMultiplier": 10,
          "notes": "下降機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０），這是推測。只提高精神強念本身的追加效果：精神強念的特防−1 10% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1018800022,
        "x": 2, "y": 4, "z": -6,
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
          "notes": "官方效果資料（PassiveSkillElement 13013901）：對手特防每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1018800023,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1018800024,
        "x": -3, "y": 1, "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1018800025,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1018800026,
        "x": -3, "y": 0, "z": 3,
        "name": "精神強念：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 94,
        "value": 3
      },
      {
        "cell": 1018800027,
        "x": -1, "y": -1, "z": 2,
        "name": "精神強念：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 94,
        "value": 3
      },
      {
        "cell": 1018800028,
        "x": -2, "y": -1, "z": 3,
        "name": "精神強念：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 94,
        "value": 3
      },
      {
        "cell": 1018800029,
        "x": -3, "y": -1, "z": 4,
        "name": "寶可夢出招後速度↑９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18040509,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的速度１階段。"
      },
      {
        "cell": 1018800030,
        "x": -1, "y": -2, "z": 3,
        "name": "樹果次數為０時拍組招式↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16018709,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "usesLeft",
                "moveId": 18501,
                "n": 0
              }
            }
          ],
          "notes": "等級 9 → 拍組招式 +90%（家族 160187 的規則：等級 × 10%，遊戲資料沒有倍率數字）。條件「有樹果效果的招式的使用次數為０」用 usesLeft（木子果剩餘次數 0）表示。"
        },
        "encoded": true,
        "desc": "當自己有樹果效果的招式的使用次數為０時，會提高拍組招式的威力。"
      },
      {
        "cell": 1018800031,
        "x": -2, "y": -2, "z": 4,
        "name": "依速度升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1018800032,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1018800033,
        "x": 3, "y": -2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1018800034,
        "x": 2, "y": -2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1018800035,
        "x": 1, "y": -2, "z": 1,
        "name": "精神強念・曙光：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6089,
        "value": 3
      },
      {
        "cell": 1018800036,
        "x": 3, "y": -3, "z": 0,
        "name": "精神強念・曙光：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6089,
        "value": 3
      },
      {
        "cell": 1018800037,
        "x": 2, "y": -3, "z": 1,
        "name": "精神強念・曙光：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6089,
        "value": 3
      },
      {
        "cell": 1018800038,
        "x": 1, "y": -3, "z": 2,
        "name": "HP+40",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1018800039,
        "x": 3, "y": -4, "z": 1,
        "name": "首次拍組招式後場地招式計量槽加速",
        "energy": 8,
        "orbs": 96,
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
        "cell": 1018800040,
        "x": 2, "y": -4, "z": 2,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010101,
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
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1018800041,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1018800042,
        "x": -2, "y": 3, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1018800043,
        "x": -1, "y": 3, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1018800044,
        "x": -3, "y": 4, "z": -1,
        "name": "特攻下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1018800045,
        "x": -2, "y": 4, "z": -2,
        "name": "精神強念・曙光：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6089,
        "value": 3
      },
      {
        "cell": 1018800046,
        "x": -3, "y": 5, "z": -2,
        "name": "精神強念・曙光：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6089,
        "value": 3
      },
      {
        "cell": 1018800047,
        "x": -1, "y": 4, "z": -3,
        "name": "精神強念・曙光：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6089,
        "value": 3
      },
      {
        "cell": 1018800048,
        "x": -2, "y": 5, "z": -3,
        "name": "就展示給你看看吧！：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11880,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1018800049,
        "x": -3, "y": 6, "z": -3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1018800050,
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
        "cell": 1018800051,
        "x": -2, "y": 6, "z": -4,
        "name": "上場時特攻提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1018800052,
        "x": 0, "y": 3, "z": -3,
        "name": "換句話說就是前輩之至高精神破壞波：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 51103,
        "value": 25
      },
      {
        "cell": 1018800053,
        "x": 0, "y": -3, "z": 3,
        "name": "換句話說就是前輩之至高精神破壞波：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 51103,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 17043101,
        "name": "上場時下次計量槽消耗０",
        "desc": "上場時，會讓自己變成下次計量槽消耗０狀態。",
        "key": "ex17043101",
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
        ],
        "notes": "德克希歐專用潛能餅乾１（itemId 540000000084，PotentialLot 60100，單一選項 100%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000521，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000521，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000521，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-11-17 核對 PoMaTools 的 _startDate（2024-11-17T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 support（2024-11-17 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱依 lsd trainer_name「德克希歐」（ch0188）、寶可夢依 monster_name「太陽伊布」（monsterNameId 20019600）。沒有形態變化、沒有極巨化或超級進化資料。",
      "樹果：Move 標籤 33554432＝樹果，這組只有木子果（18501）。被動「首次樹果次數為０時特殊增強３」用 firstDepleteMove；石盤「樹果次數為０時拍組招式↑９」用 usesLeft（剩餘次數 0）條件。精神強念・曙光的「減少木子果次數並讓同步招式使用次數回復」用 spendUse＋restoreUseIf 表示（木子果只剩最後 1 次時引擎少回復一次，見該招式的 notes）。",
      "精神強念・曙光（拍組同步招式）：開放條件／封印條件「自己的特攻處於提高狀態／未處於提高狀態時」以 requiresRaisedStat: spa 表示。換句話說就是前輩之至高精神破壞波「自己的特攻提高得越多，威力就越大」依引擎的 powerByStatStage 估算（每階 +16.7%，最多 ×2）。",
      "被動「百聞不如一見」（99020301）：額外消耗 1 條計量槽並提高招式威力，遊戲資料沒有倍率數字，沿用 10122900000.js 的估算（gaugeCostDown -1、招式 +50%）；上場時特攻 +4、擊中要害率 +3 為資料明寫。",
      "超覺醒被動「就讓我和你比試一下吧」（TrainerSpecialAwaking 32016001，超覺醒 5 解鎖）：首次拍組招式後計數 −2、首次上場時變成精神場地與下次特殊招式威力增強３階段，皆已編碼。",
      "估算值：「樹果次數為０時拍組招式↑９」依家族規則等級 × 10% = +90%；「拍組招式後下次效果絕佳威力提升９」「拍組招式後賦予特殊增強(２)９」依文字編碼。「依速度升幅威力提升」「依對手特防降幅威力↑」依官方效果資料 13012301、13013901，招式每階 +5%、最多 +30%。「依對手特防降幅拍組招式↑」依官方效果資料 16011601 逐階計算。",
      "石盤有機率的效果（精神強念：招式後招式計量槽增加３ 40%）依「有機率的追加效果」設定（預設當作沒發生）；精神強念的特防下降 10% 同樣依設定。",
      "石盤「精神強念：下降機率提升９」依「等級＋1」約定編成 ×１０（精神強念降特防 10% → 100%），是推測。未編碼：「就展示給你看看吧！：ＨＰ回復招式回復量增加１」只影響我方 HP；就展示給你看看吧！的下次傷害防禦只影響受到的傷害。「解除異常狀態」「解除妨害狀態」用 cureFirst 表示，「特攻下降無效」用 statImmune。",
      "專屬幸運技能：德克希歐專用潛能餅乾１（itemId 540000000084，PotentialLot 60100）為上場時下次計量槽消耗０；塔專用潛能餅乾（itemId 540000000521，PotentialLot 707006）三選一為擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
