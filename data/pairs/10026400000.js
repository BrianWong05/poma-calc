/* 小茜（2022冬季）＆萌芽鹿 — 來源：brybry 遊戲資料表（trainerId 10026400000，2026-12-14 取得，首次推出 2022-12-16）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10026400000",
    "releaseDate": "2022-12-16",
    "name": "小茜（2022冬季）＆萌芽鹿",
    "short": "小茜（2022冬季）",
    "mon": "萌芽鹿",
    "type": "normal",
    "weak": "fighting",
    "role": "tech",
    "exRole": "support",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "一般",
      "城都",
      "道館館主",
      "季節服裝",
      "寶可全能競技賽"
    ],
    "themeSkills": [
      {
        "tag": "一般",
        "hp": 24,
        "type": "normal",
        "atk": 24
      },
      {
        "tag": "城都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "道館館主",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "寶可全能競技賽",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        100,
        176,
        248,
        534,
        594,
        654,
        834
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
        9,
        31,
        52,
        129,
        145,
        161,
        209
      ],
      "spa": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spd": [
        9,
        31,
        52,
        129,
        145,
        161,
        209
      ],
      "spe": [
        15,
        61,
        103,
        279,
        315,
        351,
        459
      ]
    },
    "moves": [
      {
        "id": 29,
        "name": "頭錘",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 53,
        "acc": 100,
        "gauge": 2,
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
        "id": 19100,
        "name": "招式計量槽填充",
        "desc": "幫自己增加３條招式計量槽。",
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
            "op": "gauge",
            "n": 3
          }
        ]
      },
      {
        "id": 532,
        "name": "木角",
        "desc": "給予對手的傷害越多，自己的ＨＰ就回復得越多。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 91,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "「給予對手的傷害越多，自己的ＨＰ就回復得越多」：吸取 HP 不影響輸出，未模擬。"
      },
      {
        "id": 10264,
        "name": "要嗨翻天囉！",
        "desc": "讓我方場地變成要害防禦狀態。讓我方場地變成招式計量槽加速狀態。選擇此招式時，當自己的「招式計量槽填充」的剩餘次數為２，會將場地變成青草場地。選擇此招式時，當自己的「招式計量槽填充」的剩餘次數為１，會將場地變成精神場地。選擇此招式時，當自己的「招式計量槽填充」的剩餘次數為０，會將場地變成電氣場地。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "terrain",
            "type": "grass",
            "ex": false,
            "if": {
              "k": "usesLeft",
              "moveId": 19100,
              "n": 2
            }
          },
          {
            "op": "terrain",
            "type": "psychic",
            "ex": false,
            "if": {
              "k": "usesLeft",
              "moveId": 19100,
              "n": 1
            }
          },
          {
            "op": "terrain",
            "type": "electric",
            "ex": false,
            "if": {
              "k": "usesLeft",
              "moveId": 19100,
              "n": 0
            }
          }
        ],
        "notes": "「讓我方場地變成要害防禦狀態」引擎沒有對應機制，未模擬。選擇此招式時依自己的「招式計量槽填充」剩餘次數換場地：剩２次青草場地、剩１次精神場地、剩０次電氣場地，以 usesLeft 條件編碼；場地持續時間用引擎預設。"
      }
    ],
    "sync": {
      "id": 94100,
      "name": "讓你幸福個夠之一般衝擊",
      "desc": "只有在場地變化時，會提高威力。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": "anyTerrain",
          "mult": 2,
          "label": "場地變化"
        }
      ],
      "notes": "「只有在場地變化時，會提高威力」：資料表沒有倍率，「場地變化」依官方日文「フィールドが変化しているときだけ」（英文 「when a terrain is in effect」）指場上有任一場地的期間（anyTerrain），並沿用既有拍組檔對「條件成立時威力提高、無明確倍率」的慣例 ×2（推測）。"
    },
    "max": null,
    "passives": [
      {
        "id": 18102309,
        "name": "青草場地時攻擊時防禦↑Ｇ＆防禦↓Ｇ９",
        "desc": "當場地為青草場地且使出招式攻擊成功時，會發揮下列所有效果。提高我方全體拍組的防禦１階段。降低對手全體拍組的防禦１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "terrain",
              "type": "grass"
            },
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "def",
                "n": 1
              },
              {
                "op": "stat",
                "who": "opps",
                "stat": "def",
                "n": -1
              }
            ]
          }
        ],
        "notes": "「當場地為青草場地且使出招式攻擊成功時」提高我方全體拍組的防禦１階段並降低對手全體拍組的防禦１階段（遊戲資料 MoveAndPassiveSkillDigit：場地 40000323、能力 11000002、階段 1）。"
      },
      {
        "id": 18102409,
        "name": "精神場地時攻擊時特防↑Ｇ＆特防↓Ｇ９",
        "desc": "當場地為精神場地且使出招式攻擊成功時，會發揮下列所有效果。提高我方全體拍組的特防１階段。降低對手全體拍組的特防１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "terrain",
              "type": "psychic"
            },
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 1
              },
              {
                "op": "stat",
                "who": "opps",
                "stat": "spd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "精神場地（40000324）、特防（11000004）、１階段。"
      },
      {
        "id": 18102509,
        "name": "電氣場地時攻擊時速度↑Ｇ＆速度↓Ｇ９",
        "desc": "當場地為電氣場地且使出招式攻擊成功時，會發揮下列所有效果。提高我方全體拍組的速度１階段。降低對手全體拍組的速度１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "terrain",
              "type": "electric"
            },
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 1
              },
              {
                "op": "stat",
                "who": "opps",
                "stat": "spe",
                "n": -1
              }
            ]
          }
        ],
        "notes": "電氣場地（40000322）、速度（11000005）、１階段。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1002640000,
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
        "cell": 1002640001,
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
        "cell": 1002640002,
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
        "cell": 1002640003,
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
        "cell": 1002640004,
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
        "cell": 1002640005,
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
        "cell": 1002640006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1002640007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002640008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002640009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "頭錘：威力+3",
        "kind": "power",
        "moveId": 29,
        "value": 3
      },
      {
        "cell": 1002640010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "頭錘：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 29,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 29,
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
        "cell": 1002640011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "頭錘：威力+3",
        "kind": "power",
        "moveId": 29,
        "value": 3
      },
      {
        "cell": 1002640012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "頭錘：威力+3",
        "kind": "power",
        "moveId": 29,
        "value": 3
      },
      {
        "cell": 1002640013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "攻擊時攻擊提升９",
        "kind": "passive",
        "effect": {
          "id": 18040609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "說明文沒有機率，當作 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的攻擊１階段。"
      },
      {
        "cell": 1002640014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "場地變化時拍組招式威力提升９",
        "kind": "passive",
        "effect": {
          "id": 16015709,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "anyTerrain"
            }
          ],
          "notes": "「只有在場地變化時」依官方日文「フィールドが変化しているときだけ」指場上有任一場地的期間（anyTerrain）；階級 9 × 10% = +90%（通用規則，資料表沒有直接給數字）。"
        },
        "encoded": true,
        "desc": "只有在場地變化時，會提高拍組招式的威力。"
      },
      {
        "cell": 1002640015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1002640016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "頭錘：妨害機率提升１",
        "kind": "passive",
        "moveId": 29,
        "effect": {
          "id": 22010201,
          "moveId": 29,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "資料表沒有倍率，沿用本專案其他拍組既有的「等級＋1」約定（階級 1 → ×２，頭錘畏縮 30% 變 60%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1002640017,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002640018,
        "x": -3,
        "y": 1,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "木角：威力+3",
        "kind": "power",
        "moveId": 532,
        "value": 3
      },
      {
        "cell": 1002640019,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 7,
        "orbs": 84,
        "name": "木角：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 532,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 532,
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
        "cell": 1002640020,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "木角：威力+3",
        "kind": "power",
        "moveId": 532,
        "value": 3
      },
      {
        "cell": 1002640021,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "木角：威力+3",
        "kind": "power",
        "moveId": 532,
        "value": 3
      },
      {
        "cell": 1002640022,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "青草場地時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12011602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002640023,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "青草場地時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17048901,
          "notes": "青草場地時寶可夢每次行動後回復自己的 HP：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1002640024,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時擊中要害率提升１",
        "kind": "passive",
        "effect": {
          "id": 18041901,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1002640025,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "青草場地時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13018503,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ],
          "notes": "階級 3 × 10% = +30%（通用規則）。"
        },
        "encoded": true,
        "desc": "當場地為青草場地時，會提高招式的威力。"
      },
      {
        "cell": 1002640026,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002640027,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002640028,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "木角：威力+3",
        "kind": "power",
        "moveId": 532,
        "value": 3
      },
      {
        "cell": 1002640029,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002640030,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "精神場地時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17042901,
          "notes": "精神場地時寶可夢每次行動後回復自己的 HP：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為精神場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1002640031,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 7,
        "orbs": 84,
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
          "notes": "精神場地時招式計量槽加速２（沿用其他拍組檔對同類被動的編碼：加速值 = 階級）。"
        },
        "encoded": true,
        "desc": "當場地為精神場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002640032,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手妨害狀態時拍組招式提升９",
        "kind": "passive",
        "effect": {
          "id": 16014509,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "targetInterference"
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛時拍組招式威力 +90%（階級 9 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1002640033,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "對手中招後賦予混亂４",
        "kind": "passive",
        "effect": {
          "id": 17040704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            },
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率混亂（MoveAndPassiveSkillDigit），依「有機率的追加效果」設定。「以對手為對象的招式成功時」在遊戲資料是不限使用者的招式條件（PassiveSkillElement 8、u6 −1），所以拍組招式命中時也會觸發（afterSync），和「對手中招後防禦特防↓９」等同類被動相同。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1002640034,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊妨害狀態對手時特防↓９",
        "kind": "passive",
        "effect": {
          "id": 18098509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "targetInterference",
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
          "notes": "「對手陷入畏縮、混亂或束縛狀態」依 targetInterference 判斷；若同一次攻擊才讓對手混亂，是否算數取決於觸發順序，這裡以攻擊後的狀態判斷。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1002640035,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002640036,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002640037,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002640038,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002640039,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "頭錘：威力+3",
        "kind": "power",
        "moveId": 29,
        "value": 3
      },
      {
        "cell": 1002640040,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "招式計量槽填充：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19100,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002640041,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "電氣場地時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17042801,
          "notes": "電氣場地時寶可夢每次行動後回復自己的 HP：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1002640042,
        "x": -2,
        "y": 5,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "電氣場地時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002640043,
        "x": -3,
        "y": 6,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "招式計量槽填充：招式後速度提升Ｇ１",
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 18044101,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "招式計量槽填充是道具招式，「招式成功時」只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1002640044,
        "x": -1,
        "y": 5,
        "z": -4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "電氣場地時攻擊時速度下降Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 18105609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "terrain",
                "type": "electric"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為電氣場地且使出招式攻擊成功時，會降低對手全體拍組的速度１階段。"
      },
      {
        "cell": 1002640045,
        "x": -2,
        "y": 6,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後招式次數回復１",
        "kind": "passive",
        "effect": {
          "id": 16020101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1002640046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "讓你幸福個夠之一般衝擊：威力+25",
        "kind": "power",
        "moveId": 94100,
        "value": 25
      },
      {
        "cell": 1002640047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "讓你幸福個夠之一般衝擊：威力+25",
        "kind": "power",
        "moveId": 94100,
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
        "notes": "小茜（２０２２冬季）專用的塔專用潛能餅乾（itemId 540000000391，PotentialLot 707006，三選一之一；PoMaTools 顯示的餅乾名稱 ID 是 540000000139）。"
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
        "notes": "小茜（２０２２冬季）專用的塔專用潛能餅乾（itemId 540000000391，PotentialLot 707006，三選一之一；PoMaTools 顯示的餅乾名稱 ID 是 540000000139）。"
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
        "notes": "小茜（２０２２冬季）專用的塔專用潛能餅乾（itemId 540000000391，PotentialLot 707006，三選一之一；PoMaTools 顯示的餅乾名稱 ID 是 540000000139）。"
      }
    ],
    "notes": [
      "Trainer 表 role 3、exRole：Trainer 表沒有 exRole／EX 欄位，採 PoMaTools meta.exRole 2（這組拍組在 v2.70 之後才有 EX 體系；exRoleDate 2026-07-07）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role tech、exRole support。",
      "分類 seasonal：Trainer 表 exclusivity 是 3、scoutMethod 是 1，和 PoMaTools meta.exclusivity 3 一致。首次推出日期 2022-12-16 取自 PoMaTools sync_meta_list 的 meta._startDate（UTC 06:00，2022-12-16 06:00:00Z），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化或超覺醒資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive、megaScale 皆無。",
      "要嗨翻天囉！：選擇此招式時依「招式計量槽填充」的剩餘次數換場地（２次青草、１次精神、０次電氣），並讓場地變成招式計量槽加速狀態（gaugeAccelField）；「要害防禦狀態」引擎沒有對應機制，未模擬。",
      "拍組招式「讓你幸福個夠之一般衝擊」只有在場地變化時提高威力，資料表沒有倍率：以 anyTerrain 條件、×2（既有拍組檔對無明確倍率的條件威力的慣例）編成 powerIf，這是推測。石盤「場地變化時拍組招式威力提升９」同樣依 anyTerrain，階級 9 × 10% = +90%。兩者的官方日文都是「フィールドが変化しているときだけ」（英文 「when a terrain is in effect」），指場上有場地的期間，包含已經存在的場地。",
      "機率效果：頭錘畏縮（30%）、石盤「招式後招式計量槽增加３」（40%）、「對手中招後賦予混亂４」（50%）、「招式後招式次數回復２」（30%）都依「有機率的追加效果」設定（預設當作沒發生）。「妨害機率提升１」資料表沒有倍率，沿用既有拍組檔的「等級＋1」約定（statusChanceMultiplier = 2，頭錘畏縮 30% 變 60%），這是推測。",
      "沒有模擬的被動：青草／精神／電氣場地時ＨＰ回復１（HP 回復不影響輸出）、木角的吸取 HP。石盤「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）。",
      "被動 18102309／18102409／18102509 在對應場地且使出招式攻擊成功時，提高我方全體並降低對手全體的防禦／特防／速度各１階段，以 afterAttackHit + terrain 條件編碼（對手側用 who: opps）。",
      "專屬幸運技能（PotentialItem 540000000391，PotentialLot 707006，三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５；PoMaTools 顯示的塔餅乾名稱 ID 是 540000000139，這裡以遊戲資料的 PotentialItem 為準。",
      "主題技能數值（一般 HP+24／攻擊+24、城都 HP+7／攻擊+4、道館館主 HP+7／攻擊+4、季節服裝 HP+8／攻擊+5、寶可全能競技賽 HP+8／攻擊+5）和 PoMaTools 的 themes 一致。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
