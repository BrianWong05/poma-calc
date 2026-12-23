/* 琉琪亞（2023新春）＆烈焰馬 — 來源：brybry 遊戲資料表（trainerId 10215400000，2026-12-14 取得，首次推出 2023-01-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10215400000",
    "releaseDate": "2023-01-01",
    "name": "琉琪亞（2023新春）＆烈焰馬",
    "short": "琉琪亞（2023新春）",
    "mon": "烈焰馬",
    "type": "fairy",
    "weak": "ghost",
    "role": "strikeP",
    "exRole": "field",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "妖精",
      "豐緣",
      "季節服裝",
      "表演家",
      "華麗大賽"
    ],
    "themeSkills": [
      {
        "tag": "妖精",
        "type": "fairy",
        "atk": 30
      },
      {
        "tag": "豐緣",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "表演家",
        "atk": 9
      },
      {
        "tag": "華麗大賽",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        86,
        158,
        227,
        502,
        562,
        622,
        802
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
        29,
        44,
        110,
        122,
        134,
        170
      ],
      "spa": [
        11,
        60,
        105,
        292,
        332,
        372,
        492
      ],
      "spd": [
        13,
        30,
        45,
        111,
        123,
        135,
        171
      ],
      "spe": [
        18,
        61,
        100,
        265,
        301,
        337,
        445
      ]
    },
    "moves": [
      {
        "id": 98,
        "name": "電光一閃",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "fairy",
        "cat": "phys",
        "power": 94,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "notes": "Move 標籤 QuickMove（快攻）：「快攻招式後…」類被動只對這個招式發動，這組拍組的石盤和被動沒有這類效果（石盤上掛在它身上的是一般的招式後效果）。Move 表屬性為一般（1），被動「妖精屬性替換」會把它變成妖精屬性，引擎沒有屬性替換機制，所以直接以妖精屬性編碼。"
      },
      {
        "id": 19082,
        "name": "要害攻擊＋",
        "desc": "提高自己的擊中要害率２階段。",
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
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 416,
        "name": "終極衝擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "fairy",
        "cat": "phys",
        "power": 223,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "Move 表屬性為一般（1），被動「妖精屬性替換」會把它變成妖精屬性，引擎沒有屬性替換機制，所以直接以妖精屬性編碼。"
      },
      {
        "id": 12154,
        "name": "舞台就是我的擂台！",
        "desc": "提高自己的攻擊和速度４階段。使自己的下次物理招式威力增強從０～３提高任一階段。",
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
            "stat": "spe",
            "n": 4
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "nRange": [0, 3]
          }
        ],
        "notes": "「使自己的下次物理招式威力增強從０～３提高任一階段」是隨機階段，以 nRange 表示，依「隨機抽選的效果」設定（預設當作沒發生，當作最有利時 3 階；擲骰時每一階機率相同，遊戲資料沒有機率，是假設）。訓練家招式不耗計量槽，使用次數 1 次。"
      }
    ],
    "sync": {
      "id": 95200,
      "name": "心跳不已☆美夢成真之妖精衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fairy",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "notes": "心跳不已☆美夢成真之妖精衝擊沒有追加效果，只有威力 250。"
    },
    "max": null,
    "passives": [
      {
        "id": 13050101,
        "name": "妖精屬性替換",
        "desc": "一般屬性的招式會變成妖精屬性。",
        "notes": "「一般屬性的招式會變成妖精屬性」：引擎沒有屬性替換機制，已直接把電光一閃和終極衝擊（Move 表屬性一般，1）編為妖精屬性。"
      },
      {
        "id": 17048509,
        "name": "拍組招式後下次效果絕佳威力提升９",
        "desc": "使出拍組招式後，會讓自己變成下次效果絕佳威力提升狀態。",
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
        ],
        "notes": "階級 9 → 必定發動；「使出拍組招式後」是自己的拍組招式（afterSync）。"
      },
      {
        "id": 17012401,
        "name": "中毒無效Ｇ",
        "desc": "我方全體拍組不會陷入中毒狀態和劇毒狀態。",
        "teamImmune": ["poison", "toxic"]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1021540000,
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
        "cell": 1021540001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1021540002,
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
        "cell": 1021540003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1021540004,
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
        "cell": 1021540005,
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
        "cell": 1021540006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1021540007,
        "x": 2,
        "y": 1,
        "z": -3,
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
        "cell": 1021540008,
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
        "cell": 1021540009,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "終極衝擊：威力+2",
        "kind": "power",
        "moveId": 416,
        "value": 2
      },
      {
        "cell": 1021540010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "終極衝擊：威力+2",
        "kind": "power",
        "moveId": 416,
        "value": 2
      },
      {
        "cell": 1021540011,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "終極衝擊：威力+2",
        "kind": "power",
        "moveId": 416,
        "value": 2
      },
      {
        "cell": 1021540012,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "終極衝擊：命中率+5",
        "kind": "accuracy",
        "moveId": 416,
        "value": 5
      },
      {
        "cell": 1021540013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "終極衝擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 416,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 416,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1021540014,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "龍屬性防守",
        "kind": "passive",
        "effect": {
          "id": 24011501,
          "notes": "可減輕受到龍屬性招式攻擊時的傷害：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到龍屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1021540015,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 3,
        "name": "終極衝擊：命中率+5",
        "kind": "accuracy",
        "moveId": 416,
        "value": 5
      },
      {
        "cell": 1021540016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依速度升幅威力提升",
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
        "cell": 1021540017,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1021540018,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1021540019,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "電光一閃：威力+3",
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1021540020,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1021540021,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "電光一閃：威力+3",
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1021540022,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 3,
        "orbs": 36,
        "name": "電光一閃：威力+3",
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1021540023,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "電光一閃：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 98,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 98,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 98,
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
        "cell": 1021540024,
        "x": -2,
        "y": -3,
        "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "電光一閃：寶可夢出招後速度↑９",
        "kind": "passive",
        "moveId": 98,
        "effect": {
          "id": 18040509,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 98,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動；說明寫「在寶可夢使出招式時」，這格掛在電光一閃上，只算電光一閃。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的速度１階段。"
      },
      {
        "cell": 1021540025,
        "x": -3,
        "y": -3,
        "z": 6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "電光一閃：效果絕佳時威力提升３",
        "kind": "passive",
        "moveId": 98,
        "effect": {
          "id": 13010403,
          "power": [
            {
              "scope": "move",
              "moveId": 98,
              "value": 0.3,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 3 → 招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1021540026,
        "x": -1,
        "y": -4,
        "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "妖精領域時全種類下降無效",
        "kind": "passive",
        "effect": {
          "id": 18021401,
          "statImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
          "immuneIf": { "k": "zone", "type": "fairy" }
        },
        "encoded": true,
        "desc": "當領域為妖精領域時，所有的能力都不會降低。"
      },
      {
        "cell": 1021540027,
        "x": -2,
        "y": -4,
        "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "電光一閃：攻擊時防禦下降９",
        "kind": "passive",
        "moveId": 98,
        "effect": {
          "id": 18040709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 98,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1021540028,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1021540029,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1021540030,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "終極衝擊：威力+2",
        "kind": "power",
        "moveId": 416,
        "value": 2
      },
      {
        "cell": 1021540031,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1021540032,
        "x": 3,
        "y": -3,
        "z": 0,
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
        "cell": 1021540033,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "舞台就是我的擂台！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12154,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12154,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12154,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。舞台就是我的擂台！是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1021540034,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "妖精領域時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12011802,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "fairy"
              }
            }
          ],
          "notes": "妖精領域時招式計量槽加速２（沿用其他拍組對同類被動的編碼：加速值 = 階級）。"
        },
        "encoded": true,
        "desc": "當領域為妖精領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1021540035,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "舞台就是我的擂台！：招式後下次效果絕佳威力提升９",
        "kind": "passive",
        "moveId": 12154,
        "effect": {
          "id": 17043509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12154,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動；訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1021540036,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "舞台就是我的擂台！：招式後要害率提升１",
        "kind": "passive",
        "moveId": 12154,
        "effect": {
          "id": 18094401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12154,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1021540037,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 5,
        "orbs": 60,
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
        "cell": 1021540038,
        "x": -3,
        "y": 2,
        "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "電光一閃：威力+3",
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1021540039,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "電光一閃：威力+3",
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1021540040,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 7,
        "orbs": 84,
        "name": "要害攻擊＋：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。要害攻擊＋是道具類招式（group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1021540041,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1021540042,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "精神場地時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010702,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "psychic"
              }
            }
          ],
          "notes": "精神場地時招式計量槽加速２（沿用其他拍組對同類被動的編碼：加速值 = 階級）。"
        },
        "encoded": true,
        "desc": "當場地為精神場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1021540043,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "精神場地時威力提升１",
        "kind": "passive",
        "effect": {
          "id": 13016101,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "terrain",
                "type": "psychic"
              }
            }
          ],
          "notes": "等級 1 → 招式威力 +10%（官方效果資料 13016101）。"
        },
        "encoded": true,
        "desc": "當場地為精神場地時，會提高招式的威力。"
      },
      {
        "cell": 1021540044,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後下次計量槽消耗０",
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
        "cell": 1021540045,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依速度升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16010501,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "value": 0
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010501），速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1021540046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "心跳不已☆美夢成真之妖精衝擊：威力+25",
        "kind": "power",
        "moveId": 95200,
        "value": 25
      },
      {
        "cell": 1021540047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "心跳不已☆美夢成真之妖精衝擊：威力+25",
        "kind": "power",
        "moveId": 95200,
        "value": 25
      },
      {
        "cell": 1021540048,
        "x": 0,
        "y": 2,
        "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1021540049,
        "x": 0,
        "y": 4,
        "z": -4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 4,
        "name": "心跳不已☆美夢成真之妖精衝擊：威力+50",
        "kind": "power",
        "moveId": 95200,
        "value": 50
      },
      {
        "cell": 1021540050,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "首次攻擊時變成妖精領域",
        "kind": "passive",
        "effect": {
          "id": 19063701,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "fairy",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）"
      },
      {
        "cell": 1021540051,
        "x": 0,
        "y": -2,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1021540052,
        "x": 0,
        "y": -4,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 4,
        "name": "終極衝擊：威力+25",
        "kind": "power",
        "moveId": 416,
        "value": 25
      },
      {
        "cell": 1021540053,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "攻擊時賦予物理增強(１)９",
        "kind": "passive",
        "effect": {
          "id": 17069009,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的下次物理招式威力增強１階段。"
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
        "notes": "階級 5 × 10% = +50%（通用規則）。"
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
        "notes": "階級 3 × 10% = +30%（通用規則）。"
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
        ]
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 物理攻擊型（Trainer.role 0，引擎 strikeP）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 場地型（引擎 field，exRole 值 5）取自 PoMaTools（meta.exRole 5，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2023-01-01 取自 PoMaTools 的 _startDate（UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools 也沒有），所以 max、saPassive 為 null。Trainer 表與 PoMaTools 的屬性（妖精）、弱點（幽靈）一致。",
      "被動「一般屬性的招式會變成妖精屬性」：引擎沒有屬性替換，已直接把電光一閃和終極衝擊編為妖精屬性。",
      "沒有模擬的效果：可減輕受到龍屬性招式的傷害。",
      "「電光一閃」「要害攻擊＋」是 Move 表的限次招式：電光一閃（QuickMove，快攻，使用次數 3 次，不耗計量槽），要害攻擊＋是寶可夢使用的道具類招式（Move.user Pokemon、u3=2，不耗計量槽，使用次數 2 次，引擎歸為 item）；「舞台就是我的擂台！」是訓練家招式（使用次數 1 次，對象自己）。石盤上掛在道具類招式和訓練家招式上的招式後效果依規則用 afterTrainer 加 moveId。",
      "「招式後招式計量槽增加３」40%、「招式後次數回復２」30% 依「有機率的追加效果」設定表示（預設當作沒發生）；「在寶可夢使出招式時速度提升９」「使出招式攻擊成功時降低防禦９」「招式成功時下次效果絕佳威力提升９」視為必定發動；「依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%；「妖精領域時招式計量槽加速２」「精神場地時招式計量槽加速２」的加速值沿用階級 = 加速值的既有寫法；精神場地時招式威力 +10%、效果絕佳時威力 +30%、攻擊提高時拍組招式威力 +30% 為階級 × 10%。「依速度升幅拍組招式↑」依官方效果資料 16010501 逐階計算。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000397，PotentialLot 707004 三選一）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時物理／特殊增強２。",
      "石盤 cellId 1021540048–1021540053 這 6 格取自遊戲 2.76（AbilityPanel 的時程 chara_8120_0108_FOREVER，2027-01-08 06:00 UTC 開放）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
