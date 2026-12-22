/* 梅洛可＆紅蓮鎧騎 — 來源：brybry 遊戲資料表（trainerId 10320000000，2026-12-14 取得，首次推出 2025-01-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10320000000",
    "releaseDate": "2025-01-15",
    "name": "梅洛可＆紅蓮鎧騎",
    "short": "梅洛可",
    "mon": "紅蓮鎧騎",
    "type": "fire",
    "weak": "ghost",
    "role": "sprint",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "strikeS",
    "tags": [
      "火",
      "帕底亞",
      "天星隊",
      "鬥志昂揚",
      "表演家"
    ],
    "themeSkills": [
      {"tag": "火", "type": "fire", "atk": 24, "spe": 24},
      {"tag": "帕底亞", "atk": 4, "spe": 7},
      {"tag": "天星隊", "atk": 4, "spe": 7},
      {"tag": "鬥志昂揚", "atk": 5, "spe": 8},
      {"tag": "表演家", "atk": 5, "spe": 8}
    ],
    "stats": {
      "hp": [
        93,
        171,
        246,
        543,
        607,
        671,
        863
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
        36,
        57,
        145,
        165,
        185,
        245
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
        8,
        31,
        52,
        140,
        156,
        172,
        220
      ],
      "spe": [
        19,
        63,
        105,
        270,
        306,
        342,
        450
      ]
    },
    "moves": [
      {
        "id": 890,
        "name": "鎧農炮",
        "desc": "降低自己的防禦和特防１階段。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 192,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1
          }
        ]
      },
      {
        "id": 53,
        "name": "噴射火焰",
        "desc": "有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 47,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ],
        "notes": "10% 灼傷依「有機率的追加效果」設定（預設當作沒發生）；石盤「異常機率提升９」會把機率提高（見石盤）。"
      },
      {
        "id": 6096,
        "name": "爆炎之魔法火焰",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】自己的特攻未處於提高狀態時攻擊必定會命中。自己的防禦降低得越多，威力就越大。降低對手的特攻２階段。即使對象為複數，招式的威力也不會降低。自己的防禦降低得越多，自己發動拍組招式所需的行動數就減少得越多。最多可減少３次。讓自己處於降低狀態的能力之負值轉為正值。",
        "group": "buddy",
        "type": "fire",
        "cat": "spec",
        "power": 250,
        "acc": 0,
        "gauge": 4,
        "uses": 2,
        "target": "oppAll",
        "noSpread": true,
        "requiresRaisedStat": "spa",
        "powerByOwnDrop": {
          "stat": "def",
          "bonus": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
        },
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -2
          }
        ],
        "onUse": [
          {
            "op": "syncCd",
            "byOwnDrop": {
              "stat": "def",
              "amounts": [0, -1, -1, -2, -2, -3, -3]
            }
          },
          {
            "op": "invertDrops"
          }
        ],
        "notes": "開放條件「自己的特攻處於提高狀態時」、封印條件「自己的特攻未處於提高狀態時」用 requiresRaisedStat: spa 表示。「自己的防禦降低得越多，自己發動拍組招式所需的行動數就減少得越多（最多３次）」以 syncCd byOwnDrop 表示，防禦 −1～−6 依序減少 1、1、2、2、3、3 次（照 PasioNavi 的對照表）；「讓自己處於降低狀態的能力之負值轉為正值」以 invertDrops 表示，排在減少行動數之後。「自己的防禦降低得越多，威力就越大」以 powerByOwnDrop 表示，防禦 −1～−6 依序 ×1.17、×1.33、×1.5、×1.67、×1.84、×2（PoMaTools 的倍率；遊戲資料和 PasioNavi 都沒有）。傷害先算，用的是這一招效果發揮之前的防禦階段，之後才減少行動數、負值轉為正值。"
      },
      {
        "id": 13200,
        "name": "變成灰燼吧",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的特攻４階段。提高自己的擊中要害率３階段。",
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
            "op": "syncCd",
            "n": -1
          },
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
    "sync": {
      "id": 108600,
      "name": "猛燃爆裂的萬事通之鎧農炮",
      "desc": "自己的特攻提高得越多，威力就越大。",
      "group": "sync",
      "type": "fire",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spa",
      "notes": "「自己的特攻提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByStatStage 計算（每階 +16.7%、最多 +100%，沿用既有編碼）。"
    },
    "max": null,
    "passives": [
      {
        "id": 99020401,
        "name": "爆炸的藝術性",
        "desc": "使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。使出招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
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
        "notes": "「使出招式攻擊成功時」用 afterAttackHit（寶可夢招式與同步招式攻擊成功時各觸發一次）。"
      },
      {
        "id": 99020601,
        "name": "……讓我們燃燒吧",
        "desc": "當「[Name:MoveId Idx=\"6096\" ]」的使用次數為０時，所有的能力都不會降低。",
        "statImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
        "immuneIf": { "k": "usesLeft", "moveId": 6096, "n": 0 }
      },
      {
        "id": 18111909,
        "name": "攻擊時閃避率提升９",
        "desc": "使出招式攻擊成功時，會提高自己的閃避率１階段。",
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
          }
        ],
        "notes": "閃避率只影響對手命中我方，不影響輸出（引擎只記在紀錄裡）。"
      }
    ],
    "saPassive": {
      "id": 32019001,
      "name": "天星隊的萬事通",
      "desc": "首次上場時，會讓我方場地變成帕底亞鬥陣（特殊）。首次使出拍組招式時，會讓我方場地變成帕底亞鬥陣（特殊）。當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "circle",
              "key": "paldea_spec",
              "name": "帕底亞鬥陣（特殊）",
              "cat": "spec",
              "tag": "帕底亞"
            }
          ]
        },
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "circle",
              "key": "paldea_spec",
              "name": "帕底亞鬥陣（特殊）",
              "cat": "spec",
              "tag": "帕底亞"
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：19054001 首次上場時場地變成帕底亞鬥陣（特殊）、19054101 首次拍組招式後場地變成帕底亞鬥陣（特殊）、11014401 鬥陣時 HP 回復１（鬥陣時每次行動後回復自己的 HP，不影響輸出，未編碼）。"
    },
    "grid": [
      {
        "cell": 1032000000,
        "x": -1, "y": 1, "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1032000001,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1032000002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1032000003,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1032000004,
        "x": 1, "y": 0, "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1032000005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1032000006,
        "x": 0, "y": 2, "z": -2,
        "name": "防禦下降抗性５",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18010205,
          "notes": "防禦下降時減低下降率：引擎沒有「能力下降幅度減輕」的機制，遊戲資料也沒有減輕比例，只影響我方防禦，未編碼。"
        },
        "encoded": false,
        "desc": "當防禦降低時，會減低防禦的下降率。"
      },
      {
        "cell": 1032000007,
        "x": 0, "y": 4, "z": -4,
        "name": "首次拍組招式後特殊增強３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17078703,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高自己的下次特殊招式威力增強３階段。"
      },
      {
        "cell": 1032000008,
        "x": 1, "y": 3, "z": -4,
        "name": "必中化",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 13030101,
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1032000009,
        "x": 0, "y": -2, "z": 2,
        "name": "特防下降抗性５",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18010405,
          "notes": "特防下降時減低下降率：引擎沒有「能力下降幅度減輕」的機制，遊戲資料也沒有減輕比例，只影響我方特防，未編碼。"
        },
        "encoded": false,
        "desc": "當特防降低時，會減低特防的下降率。"
      },
      {
        "cell": 1032000010,
        "x": 0, "y": -4, "z": 4,
        "name": "拍組招式後自身防禦特防↓４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18119504,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": -4
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": -4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會降低自己的防禦和特防４階段。"
      },
      {
        "cell": 1032000011,
        "x": -1, "y": -3, "z": 4,
        "name": "同步招式次數為０時非同步招式攻擊時賦予特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17078809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 890,
              "if": {
                "k": "usesLeft",
                "moveId": 6096,
                "n": 0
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
              "on": "afterAttackHit",
              "moveId": 53,
              "if": {
                "k": "usesLeft",
                "moveId": 6096,
                "n": 0
              },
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
          "notes": "「同步招式」指同步招式（buddy move，爆炎之魔法火焰），次數為０用 usesLeft n 0；「同步招式外的招式」用兩個非同步的攻擊招式（鎧農炮、噴射火焰）各自的 moveId 觸發表示（afterAttackHit 只在寶可夢招式攻擊成功時觸發一次，不含拍組招式）。"
        },
        "encoded": true,
        "desc": "當同步招式的使用次數為０且使出同步招式外的招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1032000012,
        "x": 2, "y": -1, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1032000013,
        "x": 3, "y": -1, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1032000014,
        "x": 2, "y": 0, "z": -2,
        "name": "鎧農炮：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 890,
        "value": 2
      },
      {
        "cell": 1032000015,
        "x": 1, "y": 1, "z": -2,
        "name": "鎧農炮：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 890,
        "value": 2
      },
      {
        "cell": 1032000016,
        "x": 3, "y": 0, "z": -3,
        "name": "鎧農炮：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 890,
        "value": 2
      },
      {
        "cell": 1032000017,
        "x": 2, "y": 1, "z": -3,
        "name": "鎧農炮：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 890,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 890,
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
        "cell": 1032000018,
        "x": 1, "y": 2, "z": -3,
        "name": "攻擊時速度下降９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18049709,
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
            }
          ],
          "notes": "說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1032000019,
        "x": 3, "y": 1, "z": -4,
        "name": "上場時閃避率提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18041703,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 3
                }
              ]
            }
          ],
          "notes": "閃避率只影響對手命中我方，不影響輸出（引擎只記在紀錄裡）。"
        },
        "encoded": true,
        "desc": "上場時，會提高自己的閃避率３階段。"
      },
      {
        "cell": 1032000020,
        "x": 2, "y": 2, "z": -4,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1032000021,
        "x": -2, "y": 1, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1032000022,
        "x": -3, "y": 1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1032000023,
        "x": -2, "y": 0, "z": 2,
        "name": "噴射火焰：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 53,
        "value": 4
      },
      {
        "cell": 1032000024,
        "x": -1, "y": -1, "z": 2,
        "name": "噴射火焰：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 53,
        "value": 4
      },
      {
        "cell": 1032000025,
        "x": -3, "y": 0, "z": 3,
        "name": "噴射火焰：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 53,
        "value": 4
      },
      {
        "cell": 1032000026,
        "x": -2, "y": -1, "z": 3,
        "name": "噴射火焰：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 53,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 53,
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
        "cell": 1032000027,
        "x": -1, "y": -2, "z": 3,
        "name": "噴射火焰：異常機率提升９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 53,
        "effect": {
          "id": 22010109,
          "moveId": 53,
          "statusChanceMultiplier": 10,
          "statusFamily": "abnormal",
          "notes": "異常機率提升９：資料表沒有給倍率，沿用本專案其他拍組石盤既有的「階級＋1」約定（９階 ×１０，噴射火焰的灼傷 10% 變 100%，引擎會把機率上限壓在 100%）；這是推測。引擎的 statusChanceMultiplier 會套用在使用噴射火焰時所有賦予狀態的效果。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1032000028,
        "x": -3, "y": -1, "z": 4,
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
        "cell": 1032000029,
        "x": -2, "y": -2, "z": 4,
        "name": "攻擊灼傷中的對手時特攻特防↓９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18119709,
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
                  "stat": "spa",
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
          "notes": "「對手陷入灼傷狀態」在這次攻擊的追加效果（例如噴射火焰的灼傷）結算之後才判斷。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的特攻和特防１階段。"
      },
      {
        "cell": 1032000030,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1032000031,
        "x": 2, "y": -3, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1032000032,
        "x": 3, "y": -4, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1032000033,
        "x": 1, "y": -3, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1032000034,
        "x": 2, "y": -4, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1032000035,
        "x": 3, "y": -5, "z": 2,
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
        "cell": 1032000036,
        "x": 1, "y": -4, "z": 3,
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
        "cell": 1032000037,
        "x": 2, "y": -5, "z": 3,
        "name": "變成灰燼吧：招式後下次效果絕佳威力提升９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13200,
        "effect": {
          "id": 17043509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13200,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1032000038,
        "x": 3, "y": -6, "z": 3,
        "name": "變成灰燼吧：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13200,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13200,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13200,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1032000039,
        "x": 1, "y": -5, "z": 4,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在 HP 全滿狀態上場時變成挺住狀態：只影響我方生存，引擎沒有追蹤挺住狀態，未編碼。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1032000040,
        "x": 2, "y": -6, "z": 4,
        "name": "依特攻升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014401,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16014401），特攻 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1032000041,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1032000042,
        "x": -2, "y": 3, "z": -1,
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
        "cell": 1032000043,
        "x": -3, "y": 4, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1032000044,
        "x": -1, "y": 3, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1032000045,
        "x": -2, "y": 4, "z": -2,
        "name": "爆炎之魔法火焰：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6096,
        "value": 2
      },
      {
        "cell": 1032000046,
        "x": -3, "y": 5, "z": -2,
        "name": "爆炎之魔法火焰：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6096,
        "value": 2
      },
      {
        "cell": 1032000047,
        "x": -1, "y": 4, "z": -3,
        "name": "爆炎之魔法火焰：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6096,
        "value": 2
      },
      {
        "cell": 1032000048,
        "x": -2, "y": 5, "z": -3,
        "name": "爆炎之魔法火焰：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6096,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6096,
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
        "cell": 1032000049,
        "x": -3, "y": 6, "z": -3,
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
        "cell": 1032000050,
        "x": -1, "y": 5, "z": -4,
        "name": "鎧農炮：招式後自身防禦特防↓９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 890,
        "effect": {
          "id": 18119609,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 890,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會降低自己的防禦和特防１階段。"
      },
      {
        "cell": 1032000051,
        "x": -2, "y": 6, "z": -4,
        "name": "首次ＨＰ減半時下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17045001,
          "notes": "首次 HP 剩下一半以下時變成下次傷害防禦狀態：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1032000052,
        "x": 0, "y": 3, "z": -3,
        "name": "猛燃爆裂的萬事通之鎧農炮：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 108600,
        "value": 25
      },
      {
        "cell": 1032000053,
        "x": 0, "y": -3, "z": 3,
        "name": "猛燃爆裂的萬事通之鎧農炮：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 108600,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 18045102,
        "name": "上場時特攻提升２",
        "desc": "上場時，會提高自己的特攻２階段。",
        "key": "ex18045102",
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
        ],
        "notes": "梅洛可專用潛能餅乾１（itemId 540000000096，PotentialLot 60112，單一選項 100%）。"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "key": "ex12020109",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000532，PotentialLot 707007 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000532，PotentialLot 707007 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000532，PotentialLot 707007 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2025-01-15 核對 PoMaTools 的 _startDate（2025-01-15T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 sprint、EX 體系 strikeS（2025-01-15 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱依 lsd trainer_name（ch0320）「梅洛可」、寶可夢名稱依 monster_name「紅蓮鎧騎」；沒有極巨化、超級進化資料（MonsterVariation 沒有這隻），也沒有 EX 形態轉換。屬性火、弱點幽靈。",
      "超覺醒被動「天星隊的萬事通」（TrainerSpecialAwaking 32019001，超覺醒 5 解鎖）：首次上場時與首次拍組招式後各讓我方場地變成帕底亞鬥陣（特殊）；鬥陣時每次行動後回復 HP 未編碼（只影響我方 HP）。",
      "石盤「防禦／特防下降抗性５」引擎沒有對應機制，未編碼；爆炎之魔法火焰的「防禦降低得越多威力越大」（PoMaTools 的倍率）、「拍組倒數減少得越多」與「負值轉為正值」已編碼，詳見各招式／被動的 notes。",
      "石盤「同步招式次數為０時非同步招式攻擊時賦予特殊增強」：同步招式指爆炎之魔法火焰（buddy move），用 usesLeft n 0 加上鎧農炮／噴射火焰各自的 moveId 觸發，不含拍組招式與訓練家招式。",
      "估算值：噴射火焰的「異常機率提升９」依「階級＋1」約定 ×１０（灼傷 10% → 100%）；專屬幸運技能「擊中要害時威力提升３」依等級 × 10% 估 +30%。「依特攻升幅威力提升」依官方效果資料 13014901，招式每階 +5%、最多 +30%。「依特攻升幅拍組招式↑」依官方效果資料 16014401 逐階計算。",
      "石盤有機率的效果（招式後招式計量槽增加３ 40%、變成灰燼吧：招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）。未編碼：「無傷上場時挺住」「首次ＨＰ減半時下次傷害防禦」「首次危機時ＨＰ回復４」只影響我方生存；「解除妨害狀態」「解除異常狀態」用引擎的 cureFirst 表示。",
      "專屬幸運技能：梅洛可專用潛能餅乾１（itemId 540000000096，PotentialLot 60112）為上場時特攻提升２；塔專用潛能餅乾（itemId 540000000532，PotentialLot 707007）三選一為招式後招式計量槽增加９、擊中要害時威力提升３、首次上場時＆首次拍組招式後計數加速１。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
