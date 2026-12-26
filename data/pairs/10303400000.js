/* 波琵（2025新春）＆大鋼蛇 — 來源：brybry 遊戲資料表（trainerId 10303400000，2026-12-14 取得，首次推出 2025-01-05）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10303400000",
    "releaseDate": "2025-01-05",
    "name": "波琵（2025新春）＆大鋼蛇",
    "short": "波琵（2025新春）",
    "mon": "大鋼蛇",
    "type": "steel",
    "weak": "fire",
    "role": "field",
    "exRole": "support",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "鋼",
      "帕底亞",
      "四天王",
      "季節服裝",
      "大小姐"
    ],
    "themeSkills": [
      {
        "tag": "鋼",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "四天王",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "大小姐",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        94,
        169,
        241,
        527,
        587,
        647,
        827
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
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spa": [
        8,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spd": [
        7,
        30,
        51,
        139,
        155,
        171,
        219
      ],
      "spe": [
        9,
        40,
        70,
        191,
        215,
        239,
        311
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 120,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "moves": [
      {
        "id": 231,
        "name": "鐵尾",
        "desc": "有３０％的機率會降低對手的防禦１階段。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 132,
        "acc": 75,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 0.3
          }
        ]
      },
      {
        "id": 18500,
        "name": "文柚果",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的２０％。",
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
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 20
          }
        ],
        "notes": "Move 表 u3 = 2、使用者是寶可夢、消耗計量槽 0、使用次數 3，編成道具類招式（group item）；對象是我方單一拍組，回復量用 healMaxHp 表示。被動「攻擊時消耗樹果次數＆賦予物理增強(１)Ｇ９」「首次樹果次數為０時變成鋼鐵領域」都以這個招式為「有樹果效果的招式」。"
      },
      {
        "id": 6099,
        "name": "金剛之鐵頭",
        "desc": "【開放條件】領域變成鋼鐵領域時【封印條件】鋼鐵領域被解除時降低對手的攻擊和特攻１階段。有３０％的機率會讓對手陷入畏縮狀態。當大鋼蛇已經變成超級大鋼蛇時，還會再降低對手的速度１階段。提高我方全體拍組的防禦和特防１階段。當大鋼蛇已經變成超級大鋼蛇時，還會再提高我方全體拍組的速度１階段。",
        "group": "buddy",
        "type": "steel",
        "cat": "phys",
        "power": 200,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1,
            "if": "mega"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 1,
            "if": "mega"
          }
        ],
        "requires": {
          "k": "zone",
          "type": "steel"
        },
        "requiresLabel": "領域變成鋼鐵領域時",
        "notes": "開放條件「領域變成鋼鐵領域時」、封印條件「鋼鐵領域被解除時」以 requires（目前領域是鋼鐵領域時才能使用）表示，使用當下檢查，所以鋼鐵領域解除後也會封印。攻擊必定會命中（accuracy 100，引擎本來就假設命中）。「當大鋼蛇已經變成超級大鋼蛇時，還會再…速度」編成 if: mega。畏縮 30% 依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 13034,
        "name": "硬梆梆的～！",
        "desc": "提高我方的攻擊４階段。提高我方的擊中要害率３階段。讓我方變成附帶回復狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "「讓我方變成附帶回復狀態」是持續回復 HP，引擎沒有這個狀態，未編碼。對象是我方單一拍組（Move 表 target AllySingle），編成 ally1，效果落在被選的我方拍組（allyTarget）。"
      }
    ],
    "sync": {
      "id": 64600,
      "name": "金閃閃又硬梆梆之鋼之衝擊",
      "desc": "變成超級大鋼蛇直到對戰結束。",
      "group": "sync",
      "type": "steel",
      "cat": "phys",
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
      "notes": "變成超級大鋼蛇：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。招式本身沒有條件威力（Move 表 power 160）。"
    },
    "max": null,
    "passives": [
      {
        "id": 99020901,
        "name": "硬梆梆的喔～！",
        "desc": "首次上場時，會將領域變成鋼鐵領域。（鋼鐵領域會提高鋼屬性的攻擊的威力。）領域變成鋼鐵領域的瞬間在場上時，會延長鋼鐵領域的持續時間。當領域為鋼鐵領域且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "zone",
                "type": "steel",
                "ex": false
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "if": {
              "k": "zone",
              "type": "steel"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "zone",
            "key": "steel",
            "sec": 30
          }
        ],
        "notes": "PassiveSkillChild：19023001 首次上場時領域變成鋼鐵領域、19027803 鋼鐵領域時間延長３（延長 30 秒）、17076309 鋼鐵領域時攻擊時下次不消耗計量槽９（階級 9 = 必定發動；「使出招式攻擊成功時」用 afterAttackHit）。"
      },
      {
        "id": 17076109,
        "name": "攻擊時消耗樹果次數＆賦予物理增強(１)Ｇ９",
        "desc": "使出招式攻擊成功時，會讓自己有樹果效果的招式的使用次數減少１次，並且提高我方全體拍組的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "spendUse",
                "moveId": 18500,
                "effects": [
                  {
                    "op": "upNext",
                    "n": 1,
                    "cat": "phys",
                    "who": "allies"
                  }
                ]
              }
            ]
          }
        ],
        "notes": "階級 9 = 必定發動。使出招式攻擊成功時，減少自己「文柚果」的使用次數 1 次，並提高我方全體拍組的下次物理招式威力增強 1 階；官方效果資料 17076109 以文柚果剩餘次數 1 以上為條件，用完後兩者都不發動（spendUse）。"
      },
      {
        "id": 19052101,
        "name": "首次樹果次數為０時變成鋼鐵領域",
        "desc": "當自己有樹果效果的招式的使用次數首次變成０時，會將領域變成鋼鐵領域。（鋼鐵領域會提高鋼屬性的攻擊的威力。）",
        "triggers": [
          {
            "on": "firstDepleteMove",
            "moveId": 18500,
            "do": [
              {
                "op": "zone",
                "type": "steel",
                "ex": false
              }
            ]
          }
        ],
        "notes": "「有樹果效果的招式」＝文柚果；它的使用次數首次變成 0 時（使用它或「攻擊時消耗樹果次數」都算）把領域變成鋼鐵領域。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1030340000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030340001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030340002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1030340003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030340004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030340005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030340006,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030340007,
        "x": 3, "y": -1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1030340008,
        "x": 2, "y": 0, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "鐵尾：威力+3",
        "kind": "power",
        "moveId": 231,
        "value": 3
      },
      {
        "cell": 1030340009,
        "x": 1, "y": 1, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "鐵尾：威力+3",
        "kind": "power",
        "moveId": 231,
        "value": 3
      },
      {
        "cell": 1030340010,
        "x": 1, "y": 2, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "鐵尾：命中率+15",
        "kind": "accuracy",
        "moveId": 231,
        "value": 15
      },
      {
        "cell": 1030340011,
        "x": 2, "y": 1, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "鐵尾：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 231,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 231,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1030340012,
        "x": 3, "y": 0, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "攻擊提升時拍組招式威力提升３",
        "kind": "passive",
        "effect": {
          "id": 16014803,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "atk"
              }
            }
          ],
          "notes": "等級 3 → 拍組招式威力 +30%（官方效果資料 16014803）；條件是自己的攻擊處於提高狀態。"
        },
        "encoded": true,
        "desc": "當自己的攻擊提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1030340013,
        "x": 2, "y": 2, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時能力下降９",
        "kind": "passive",
        "effect": {
          "id": 18041609,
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
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1030340014,
        "x": 3, "y": 1, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊提升時威力提升５",
        "kind": "passive",
        "effect": {
          "id": 13018305,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "selfStatUp",
                "stat": "atk"
              }
            }
          ],
          "notes": "等級 5 → 招式威力 +50%（官方效果資料 13018305）；條件是自己的攻擊處於提高狀態。"
        },
        "encoded": true,
        "desc": "當自己的攻擊提高時，會提高招式的威力。"
      },
      {
        "cell": 1030340015,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030340016,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030340017,
        "x": -1, "y": -2, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "金剛之鐵頭：威力+2",
        "kind": "power",
        "moveId": 6099,
        "value": 2
      },
      {
        "cell": 1030340018,
        "x": -3, "y": -1, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "金剛之鐵頭：威力+2",
        "kind": "power",
        "moveId": 6099,
        "value": 2
      },
      {
        "cell": 1030340019,
        "x": -2, "y": -2, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030340020,
        "x": -1, "y": -3, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030340021,
        "x": -3, "y": -2, "z": 5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1030340022,
        "x": -2, "y": -3, "z": 5,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "鋼鐵領域時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12011302,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "steel"
              }
            }
          ],
          "notes": "鋼鐵領域時招式計量槽累積 ×[1＋2×25%÷拍組數]（沿用其他拍組對同類被動的編碼：加速值 = 等級）。"
        },
        "encoded": true,
        "desc": "當領域為鋼鐵領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1030340023,
        "x": -1, "y": -4, "z": 5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "鋼鐵領域時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17060801,
          "notes": "鋼鐵領域時每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為鋼鐵領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1030340024,
        "x": -3, "y": -3, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "鋼鐵領域時拍組招式威力提升９",
        "kind": "passive",
        "effect": {
          "id": 16014309,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "zone",
                "type": "steel"
              }
            }
          ],
          "notes": "階級 9 × 10% = +90%（官方效果資料 16014309）。"
        },
        "encoded": true,
        "desc": "當領域為鋼鐵領域時，會提高拍組招式的威力。"
      },
      {
        "cell": 1030340025,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後計數加速１",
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
        "cell": 1030340026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030340027,
        "x": 2, "y": -3, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "沙暴無效",
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1030340028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030340029,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030340030,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "金剛之鐵頭：威力+2",
        "kind": "power",
        "moveId": 6099,
        "value": 2
      },
      {
        "cell": 1030340031,
        "x": 1, "y": -4, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "金剛之鐵頭：威力+2",
        "kind": "power",
        "moveId": 6099,
        "value": 2
      },
      {
        "cell": 1030340032,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "金剛之鐵頭：威力+2",
        "kind": "power",
        "moveId": 6099,
        "value": 2
      },
      {
        "cell": 1030340033,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "金剛之鐵頭：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 6099,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6099,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1030340034,
        "x": 1, "y": -5, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1030340035,
        "x": 3, "y": -6, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後樹果次數回復１",
        "kind": "passive",
        "effect": {
          "id": 13061701,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 18500,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「有樹果效果的招式」是文柚果（唯一的道具類招式），回復其使用次數 1 次。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己有樹果效果的招式的使用次數回復１次。"
      },
      {
        "cell": 1030340036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "必中化",
        "kind": "passive",
        "effect": {
          "id": 13030101,
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1030340037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030340038,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030340039,
        "x": -2, "y": 2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "鐵尾：威力+3",
        "kind": "power",
        "moveId": 231,
        "value": 3
      },
      {
        "cell": 1030340040,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "鐵尾：威力+3",
        "kind": "power",
        "moveId": 231,
        "value": 3
      },
      {
        "cell": 1030340041,
        "x": -3, "y": 3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1030340042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "鐵尾：下降機率提升３",
        "kind": "passive",
        "moveId": 231,
        "effect": {
          "id": 22010303,
          "statDropChanceMultiplier": 4,
          "notes": "下降機率提升３：依官方效果資料 22010303，成功率變成 4 倍。只提高鐵尾本身的追加效果：鐵尾的防禦−1 30% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1030340043,
        "x": -1, "y": 3, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "硬梆梆的～！：我方中招後下次效果絕佳威力↑９",
        "kind": "passive",
        "moveId": 13034,
        "effect": {
          "id": 17078909,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13034,
              "do": [
                {
                  "op": "seNext",
                  "who": "allyTarget"
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動。對象是受到「硬梆梆的～！」效果影響的我方拍組（allyTarget）；訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會讓受到該招式效果影響的我方拍組變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1030340044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "硬梆梆的～！：我方中招後攻擊↑２",
        "kind": "passive",
        "moveId": 13034,
        "effect": {
          "id": 18120102,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13034,
              "do": [
                {
                  "op": "stat",
                  "who": "allyTarget",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "提高受到「硬梆梆的～！」效果影響的我方拍組的攻擊 2 階（allyTarget）；訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的攻擊２階段。"
      },
      {
        "cell": 1030340045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "妨害機率提升１",
        "kind": "passive",
        "effect": {
          "id": 22010201,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：金剛之鐵頭的畏縮 30% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1030340046,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "金閃閃又硬梆梆之鋼之衝擊：威力+25",
        "kind": "power",
        "moveId": 64600,
        "value": 25
      },
      {
        "cell": 1030340047,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "金閃閃又硬梆梆之鋼之衝擊：威力+25",
        "kind": "power",
        "moveId": 64600,
        "value": 25
      },
      {
        "cell": 1800102792,
        "x": -4, "y": 2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "name": "金閃閃又硬梆梆之鋼之衝擊：威力+30",
        "kind": "power",
        "moveId": 64600,
        "value": 30
      },
      {
        "cell": 1800102793,
        "x": -4, "y": 1, "z": 3,
        "energy": 0,
        "orbs": 5,
        "name": "金閃閃又硬梆梆之鋼之衝擊：威力+30",
        "kind": "power",
        "moveId": 64600,
        "value": 30
      },
      {
        "cell": 1800102794,
        "x": -4, "y": 0, "z": 4,
        "energy": 0,
        "orbs": 5,
        "name": "金閃閃又硬梆梆之鋼之衝擊：威力+30",
        "kind": "power",
        "moveId": 64600,
        "value": 30
      },
      {
        "cell": 1030340051,
        "x": 0, "y": -2, "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1030340052,
        "x": 0, "y": -4, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "上場時物理增強Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 17100102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1030340053,
        "x": 0, "y": -5, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "首次樹果次數為０時計數加速２",
        "kind": "passive",
        "effect": {
          "id": 15013302,
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 18500,
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「有樹果效果的招式」＝文柚果；它的使用次數首次變成 0 時（使用它或「攻擊時消耗樹果次數」都算）發動。"
        },
        "encoded": true,
        "desc": "當自己有樹果效果的招式的使用次數首次變成０時，會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1030340054,
        "x": 0, "y": 2, "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1030340055,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "首次攻擊時變成鋼鐵領域",
        "kind": "passive",
        "effect": {
          "id": 19075001,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "steel",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成鋼鐵領域。（鋼鐵領域會提高鋼屬性的攻擊的威力。）"
      },
      {
        "cell": 1030340056,
        "x": 1, "y": 3, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "攻擊時防禦下降２階段９",
        "kind": "passive",
        "effect": {
          "id": 18100509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -2
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦２階段。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex17040201",
        "id": 17040201,
        "name": "無傷上場時挺住",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。",
        "notCounted": "挺住狀態：不計算我方受到的傷害。",
        "notes": "波琵（２０２５新春）專用潛能餅乾（itemId 540000000094，PotentialLot 60110）。"
      },
      {
        "key": "ex12012502",
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "專用潛能餅乾（itemId 540000000535，PotentialLot 707008 三選一之一）。「天氣、場地或領域變化時」依官方日文「変化しているときだけ」編成「目前有任一天氣、場地或領域」（anyField）；加速值 2 = 等級。"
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
        "notes": "專用潛能餅乾（itemId 540000000535，PotentialLot 707008 三選一之一）。擊中要害時威力提升３ = 階級 3 × 10%。"
      },
      {
        "key": "ex16030702",
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "notes": "專用潛能餅乾（itemId 540000000535，PotentialLot 707008 三選一之一）。「天氣、場地或領域變化時」編成 anyField；階級 2 × 10% = +20%，對我方全體拍組的拍組招式生效。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 場地型（Trainer.role 5，引擎 field）。這個拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 輔助型取自 PoMaTools（meta.exRole 2，v2.70 才開放）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2025-01-05 取自 PoMaTools 的 _startDate（1736056800000，UTC 06:00），資料版本 brybry 2.75。",
      "超級進化：拍組招式「金閃閃又硬梆梆之鋼之衝擊」讓大鋼蛇超級進化，引擎在第一次拍組招式之前套用 megaScale（MonsterVariation form 1：攻擊、防禦 ×1.2，其餘 ×1）；超級進化後「上場時」類的被動會再觸發一次，「首次上場時」類不會。MonsterVariation 的招式、屬性和被動欄都是 -1，超級進化沒有改變招式或屬性。沒有極巨化、太晶化或超覺醒資料（MonsterVariation 沒有 form 4，TrainerSpecialAwaking 沒有這組拍組），所以 max、saPassive 為 null。",
      "「金剛之鐵頭」是同步招式（buddy），開放條件「領域變成鋼鐵領域時」、封印條件「鋼鐵領域被解除時」以 requires 表示：目前領域是鋼鐵領域才能使出，鋼鐵領域解除後也會封印。「當大鋼蛇已經變成超級大鋼蛇時，還會再…」的追加降速、追加我方速度提升用 if: mega 表示。",
      "「文柚果」（Move 表 u3 = 2、使用次數 3、不耗計量槽）編成道具類招式；它在遊戲裡的「樹果次數」由被動 17076109（攻擊時消耗）、19052101（首次用完時鋼鐵領域）、石盤 13061701（首次拍組招式後回復 1 次）操作，已用 spendUse／firstDepleteMove／restoreUse 表示。「硬梆梆的～！」是訓練家招式（不耗計量槽，使用次數 1 次），石盤上綁在它身上的被動（我方中招後下次效果絕佳威力↑９、攻擊↑２）依規則用 afterTrainer 加 moveId。",
      "沒有模擬的效果：「讓我方變成附帶回復狀態」（硬梆梆的～！）、鋼鐵領域時 HP 回復、沙暴無效、無傷上場時挺住（專屬幸運技能）只影響我方 HP 或生存。「攻擊時能力下降９」是七種能力隨機選一種，依「隨機抽選的效果」設定（預設當作沒發生）。「鐵尾：下降機率提升３」依官方效果資料編成 ×４（鐵尾降低防禦 30% → 100%）。",
      "「妨害機率提升１」（石盤，不綁招式）依官方效果資料（×２，金剛之鐵頭畏縮 30% → 60%），套用到所有寶可夢招式的妨害追加效果。「招式後招式計量槽增加３」（40%）、鐵尾降防（30%）、金剛之鐵頭畏縮（30%）都依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "依官方效果資料：攻擊提升時拍組招式威力提升３ = +30%（16014803）、攻擊提升時威力提升５ = +50%（13018305）、鋼鐵領域時拍組招式威力提升９ = +90%（16014309）、鋼鐵領域時招式計量槽加速２ = +50%（12011302，加速值 2）；「硬梆梆的喔～！」的鋼鐵領域時間延長３ = 30 秒。",
      "石盤最外側三格（cellId 1800102792–1800102794，座標 x = −4，0 能量、5 寶數）是延伸石盤，拍組招式威力 +30，已一併收錄。其餘每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。石盤 cell 1030340010 是「鐵尾：命中率+15」（Ability.type 10），以 kind accuracy 表示。",
      "專屬幸運技能：波琵（２０２５新春）專用潛能餅乾（PotentialItem 540000000094，PotentialLot 60110）無傷上場時挺住；專用潛能餅乾（PotentialItem 540000000535，PotentialLot 707008 三選一）天氣場地領域變化時計量槽加速２、擊中要害時威力提升３、天氣場地領域變化時拍組招式↑Ｇ２。",
      "石盤 cellId 1030340051–1030340056 這 6 格取自遊戲 2.76（AbilityPanel 的時程 chara_8120_0108_FOREVER，2027-01-08 06:00 UTC 開放）。資料表把它們排在 1800102792–1800102794 前面，這裡接在最後，以前匯出的隊伍代碼才會對到同一格；PoMaTools 連結也是用順序記格子，它的順序要等開放後拿實際連結核對。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
