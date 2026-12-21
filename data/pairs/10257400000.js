/* 奇巴納（2022週年慶）＆沙漠蜻蜓 — 來源：brybry 遊戲資料表（trainerId 10257400000，2026-12-14 取得，首次推出 2022-03-04）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10257400000",
    "releaseDate": "2022-03-04",
    "name": "奇巴納（2022週年慶）＆沙漠蜻蜓",
    "short": "奇巴納（2022週年慶）",
    "mon": "沙漠蜻蜓",
    "type": "dragon",
    "weak": "fairy",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "龍",
      "伽勒爾",
      "季節服裝",
      "太陽眼鏡",
      "機械愛好者"
    ],
    "themeSkills": [
      {"tag": "龍", "type": "dragon", "hp": 24, "atk": 24},
      {"tag": "伽勒爾", "hp": 7, "atk": 4},
      {"tag": "季節服裝", "hp": 8, "atk": 5},
      {"tag": "太陽眼鏡", "hp": 8, "atk": 5},
      {"tag": "機械愛好者", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        99,
        177,
        252,
        549,
        613,
        677,
        869
      ],
      "atk": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        11,
        32,
        53,
        130,
        146,
        162,
        210
      ],
      "spa": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        11,
        32,
        53,
        130,
        146,
        162,
        210
      ],
      "spe": [
        15,
        64,
        109,
        296,
        336,
        376,
        496
      ]
    },
    "moves": [
      {
        "id": 239,
        "name": "龍捲風",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 45,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
          }
        ]
      },
      {
        "id": 83,
        "name": "火焰旋渦",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 38,
        "acc": 85,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap"
          }
        ]
      },
      {
        "id": 201,
        "name": "沙暴",
        "desc": "會將天氣變成沙暴。",
        "group": "move",
        "type": "rock",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "sandstorm",
            "ex": false
          }
        ]
      },
      {
        "id": 12574,
        "name": "讓你知道我的厲害！",
        "desc": "提高自己的特攻４階段。提高自己的擊中要害率２階段。只有在天氣變化時，會讓我方全體拍組變成下次效果絕佳威力提升狀態。",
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
            "stat": "crit",
            "n": 2
          },
          {
            "op": "seNext",
            "who": "allies",
            "if": {
              "k": "weather"
            }
          }
        ],
        "notes": "「只有在天氣變化時，會讓我方全體拍組變成下次效果絕佳威力提升狀態」：依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間（cond weather）。"
      }
    ],
    "sync": {
      "id": 89000,
      "name": "與沙漠精靈聯手釋放之龍之光線",
      "desc": "只有在天氣變化時，會提高威力。",
      "group": "sync",
      "type": "dragon",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "weather"
          },
          "mult": 2,
          "label": "天氣變化"
        }
      ],
      "notes": "「只有在天氣變化時，會提高威力」：依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間（cond weather，不限種類）；遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": {
      "id": 7034,
      "name": "極巨龍騎",
      "desc": "降低對手全體拍組的攻擊２階段。",
      "group": "max",
      "type": "dragon",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "stat",
          "who": "opps",
          "stat": "atk",
          "n": -2
        }
      ],
      "notes": "MonsterVariation form 4（moveDynamax1Id）：極巨龍騎（龍、特殊，7034，降低對手全體拍組的攻擊２階段）；moveDynamax2Id 是極巨火爆（火、特殊，7022，將天氣變成日照強烈）、moveDynamax3Id 是極巨防壁（7039，讓我方變成下次傷害防禦狀態）。max 取和拍組同屬性的極巨龍騎，極巨火爆和極巨防壁在 otherMax；極巨防壁的下次傷害防禦未編碼。"
    },
    "otherMax": [
      {
        "id": 7022,
        "name": "極巨火爆",
        "desc": "會將天氣變成日照強烈的狀態。",
        "group": "max",
        "type": "fire",
        "cat": "spec",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ]
      },
      {
        "id": 7039,
        "name": "極巨防壁",
        "desc": "讓我方變成下次傷害防禦狀態。",
        "group": "max",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "ally1",
        "notes": "「讓我方變成下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
      }
    ],
    "passives": [
      {
        "id": 23011101,
        "name": "天氣變化時５種能力提升",
        "desc": "只有在天氣變化時，攻擊、防禦、特攻、特防和速度會變成１．３倍。",
        "statMultiplier": {
          "stat": [
            "spa",
            "spe"
          ],
          "cond": {
            "k": "weather"
          },
          "value": 1.3,
          "label": "天氣變化時特攻"
        },
        "notes": "「只有在天氣變化時，攻擊、防禦、特攻、特防和速度會變成１．３倍」：依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間（cond weather）；以 statMultiplier 乘在加總後的特攻和速度上（速度影響計量槽累積的速度）。沙漠蜻蜓的攻擊招式（龍捲風、火焰旋渦、龍之光線、極巨龍騎）全是特殊招式，所以不編攻擊；防禦、特防的倍率只影響我方受到的傷害，未編碼。"
      },
      {
        "id": 12011102,
        "name": "天氣變化時招式計量槽加速2",
        "desc": "只有在天氣變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "weather"
            }
          }
        ],
        "notes": "「只有在天氣變化時，招式計量槽會累積得較快」：依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間（cond weather）；依引擎的 gaugeAccel（Σ N × 25% ÷ 我方拍組數）。"
      },
      {
        "id": 17047509,
        "name": "寶可夢使出變化招式時賦予物理／特殊增強(１)Ｇ9",
        "desc": "在寶可夢使出變化招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「在寶可夢使出變化招式時」：afterMove 加 cat status（沙暴是寶可夢的變化招式；訓練家招式「讓你知道我的厲害！」不算）；９ → 100%。"
      }
    ],
    "saPassive": {
      "id": 32012701,
      "name": "沙塵滿天飛的自拍",
      "desc": "只有在天氣變化時，會提高我方全體拍組的招式的威力。使出招式攻擊成功時，會回復自己的ＨＰ。當我方使天氣、場地或領域生效時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "weather"
          }
        }
      ],
      "triggers": [
        {
          "on": "teamSetZone",
          "do": [
            {
              "op": "upNext",
              "who": "allies",
              "cat": "spec",
              "n": 1
            }
          ]
        },
        {
          "on": "teamSetTerrain",
          "do": [
            {
              "op": "upNext",
              "who": "allies",
              "cat": "spec",
              "n": 1
            }
          ]
        },
        {
          "on": "teamSetWeather",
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
      "notes": "PassiveSkillChild：13081602 天氣變化時威力提升Ｇ２（我方全體招式 +20%，等級 × 10%，遊戲資料沒有直接寫數字；「只有在天氣變化時」依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間，cond weather）、11013909 攻擊時ＨＰ回復９（只回復 HP，未模擬）、17063609 美樂美樂的海風（當我方使天氣、場地或領域生效時，我方全體下次特殊招式威力增強 +1，以 teamSetWeather／teamSetTerrain／teamSetZone 表示）。"
    },
    "grid": [
      {
        "cell": 1025740000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025740001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025740002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025740003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025740004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025740005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025740006,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025740007,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025740008,
        "x": 1, "y": 2, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025740009,
        "x": 3, "y": 1, "z": -4,
        "name": "火焰旋渦：命中率+5",
        "energy": 3,
        "orbs": 36,
        "kind": "accuracy",
        "moveId": 83,
        "value": 5
      },
      {
        "cell": 1025740010,
        "x": 2, "y": 2, "z": -4,
        "name": "火焰旋渦：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 83,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 83,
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
        "cell": 1025740011,
        "x": 1, "y": 3, "z": -4,
        "name": "火焰旋渦：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 83,
        "value": 10
      },
      {
        "cell": 1025740012,
        "x": 3, "y": 2, "z": -5,
        "name": "火焰旋渦：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 83,
        "value": 4
      },
      {
        "cell": 1025740013,
        "x": 2, "y": 3, "z": -5,
        "name": "對手束縛傷害增加３",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050203,
          "notes": "「增加對手受到的束縛傷害」引擎不模擬束縛的持續傷害，未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的束縛傷害。"
      },
      {
        "cell": 1025740014,
        "x": 1, "y": 4, "z": -5,
        "name": "首次拍組招式後變成晴天",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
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
        "cell": 1025740015,
        "x": 3, "y": 3, "z": -6,
        "name": "攻擊妨害狀態對手時特防↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18098509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetInterference"
              },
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
          "notes": "對手陷入畏縮、混亂或束縛（targetInterference）且攻擊成功時，降低命中對象的特防 1 階；招式自己造成的束縛（火焰旋渦）會在 afterAttackHit 之前先生效，所以算成立。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1025740016,
        "x": 2, "y": 4, "z": -6,
        "name": "極巨火爆：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7022,
        "value": 100
      },
      {
        "cell": 1025740017,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025740018,
        "x": -3, "y": 1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025740019,
        "x": -2, "y": 0, "z": 2,
        "name": "龍捲風：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 239,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 239,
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
        "cell": 1025740020,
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
        "cell": 1025740021,
        "x": -1, "y": -1, "z": 2,
        "name": "龍捲風：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 239,
        "value": 4
      },
      {
        "cell": 1025740022,
        "x": -2, "y": -1, "z": 3,
        "name": "龍捲風：妨害機率提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 239,
        "effect": {
          "id": 22010202,
          "moveId": 239,
          "statusChanceMultiplier": 3,
          "statusFamily": "interference",
          "notes": "妨害機率提升２：資料表沒有給倍率，沿用本專案其他拍組石盤既有的「階級＋1」約定（２階 ×３，龍捲風的畏縮 20% 變 60%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1025740023,
        "x": -3, "y": -1, "z": 4,
        "name": "上場時命中率提升Ｇ１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18093001,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的命中率１階段。"
      },
      {
        "cell": 1025740024,
        "x": -1, "y": -2, "z": 3,
        "name": "對手妨害狀態時拍組招式提升5",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014505,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "targetInterference"
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛時拍組招式威力 +50%（階級 5 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1025740025,
        "x": -2, "y": -2, "z": 4,
        "name": "極巨龍騎：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7034,
        "value": 100
      },
      {
        "cell": 1025740026,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025740027,
        "x": 3, "y": -2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025740028,
        "x": 2, "y": -2, "z": 0,
        "name": "火焰旋渦：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 83,
        "value": 4
      },
      {
        "cell": 1025740029,
        "x": 1, "y": -2, "z": 1,
        "name": "火焰旋渦：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 83,
        "value": 4
      },
      {
        "cell": 1025740030,
        "x": 3, "y": -3, "z": 0,
        "name": "火焰旋渦：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 83,
        "value": 4
      },
      {
        "cell": 1025740031,
        "x": 2, "y": -3, "z": 1,
        "name": "讓你知道我的厲害！：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12574,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12574,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12574,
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
        "cell": 1025740032,
        "x": 1, "y": -3, "z": 2,
        "name": "天氣變化時拍組招式威力↑５",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16013105,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "weather"
              }
            }
          ],
          "notes": "「只有在天氣變化時，會提高拍組招式的威力」：依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間（cond weather）；５ → +50%（階級 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "只有在天氣變化時，會提高拍組招式的威力。"
      },
      {
        "cell": 1025740033,
        "x": 3, "y": -4, "z": 1,
        "name": "上場時擊中要害率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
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
        "cell": 1025740034,
        "x": 2, "y": -4, "z": 2,
        "name": "拍組極巨化招式後賦予特殊增強(１)Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17047809,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1025740035,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025740036,
        "x": -2, "y": 3, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025740037,
        "x": -1, "y": 3, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025740038,
        "x": -3, "y": 4, "z": -1,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1025740039,
        "x": -2, "y": 4, "z": -2,
        "name": "龍捲風：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 239,
        "value": 4
      },
      {
        "cell": 1025740040,
        "x": -3, "y": 5, "z": -2,
        "name": "龍捲風：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 239,
        "value": 4
      },
      {
        "cell": 1025740041,
        "x": -1, "y": 4, "z": -3,
        "name": "龍捲風：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 239,
        "value": 4
      },
      {
        "cell": 1025740042,
        "x": -2, "y": 5, "z": -3,
        "name": "沙暴：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 201,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 201,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 201,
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
        "cell": 1025740043,
        "x": -3, "y": 6, "z": -3,
        "name": "沙暴：招式後閃避率提升Ｇ1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 201,
        "effect": {
          "id": 18047301,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 201,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的閃避率１階段。"
      },
      {
        "cell": 1025740044,
        "x": -1, "y": 5, "z": -4,
        "name": "沙暴時間延長5",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19021905,
          "extends": [
            {
              "field": "weather",
              "key": "sandstorm",
              "sec": 50
            }
          ],
          "notes": "沙暴時間延長５（階級 × 10 秒＝50 秒）。"
        },
        "encoded": true,
        "desc": "天氣變成沙暴的瞬間在場上時，會延長沙暴的持續時間。"
      },
      {
        "cell": 1025740045,
        "x": -2, "y": 6, "z": -4,
        "name": "沙暴：招式後計數加速9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 201,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 201,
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
        "cell": 1025740046,
        "x": 0, "y": 3, "z": -3,
        "name": "與沙漠精靈聯手釋放之龍之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 89000,
        "value": 25
      },
      {
        "cell": 1025740047,
        "x": 0, "y": -3, "z": 3,
        "name": "與沙漠精靈聯手釋放之龍之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 89000,
        "value": 25
      },
      {
        "cell": 1025740048,
        "x": 0, "y": 2, "z": -2,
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
        "cell": 1025740049,
        "x": 0, "y": 4, "z": -4,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "「首次使出拍組招式時，讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1025740050,
        "x": 0, "y": 5, "z": -5,
        "name": "晴天時間延長3",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 19020803,
          "extends": [
            {
              "field": "weather",
              "key": "sunny",
              "sec": 30
            }
          ],
          "notes": "晴天時間延長３（階級 × 10 秒＝30 秒）。"
        },
        "encoded": true,
        "desc": "天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。"
      },
      {
        "cell": 1025740051,
        "x": 0, "y": -2, "z": 2,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1025740052,
        "x": -1, "y": -3, "z": 4,
        "name": "攻擊妨害狀態對手時攻擊特攻↓9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18098609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetInterference"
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
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛（targetInterference）且攻擊成功時，降低命中對象的攻擊和特攻各 1 階；招式自己造成的畏縮、束縛會在 afterAttackHit 之前先生效，所以算成立。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1025740053,
        "x": 1, "y": -4, "z": 3,
        "name": "拍組極巨化招式後計數加速2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 15011702,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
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
        "notes": "專屬幸運技能：塔專用潛能餅乾（itemId 540000000351，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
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
        "notes": "專屬幸運技能：塔專用潛能餅乾（itemId 540000000351，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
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
        "notes": "專屬幸運技能：塔專用潛能餅乾（itemId 540000000351，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2022-03-04 取自 PoMaTools 的 _startDate（UTC，2022-03-04T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 support（2024-09-10 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。",
      "「天氣變化時」類效果（被動「天氣變化時５種能力提升」「天氣變化時招式計量槽加速２」、拍組招式、訓練家招式、超覺醒被動、石盤「天氣變化時拍組招式威力↑５」）：官方日文都是「天気が変化しているときだけ」（英文 「when weather conditions are in effect」），指有任一天氣生效的期間（cond weather，不限種類）；超覺醒被動 32012701 的說明裡另有「天気やフィールドやゾーンを発生させたとき」，那才是生效當下的寫法。",
      "被動「天氣變化時５種能力提升」（攻擊、防禦、特攻、特防、速度 ×1.3）編特攻和速度（statMultiplier）：沙漠蜻蜓的攻擊招式全是特殊招式，所以不編攻擊；防禦、特防只影響受到的傷害，未編碼。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式取和拍組同屬性的「極巨龍騎」（moveDynamax1Id 7034，降低對手全體拍組的攻擊 2 階段）；引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。其他兩招（極巨火爆 7022、極巨防壁 7039）在 otherMax，石盤「極巨火爆：威力+100」套用在極巨火爆上；極巨防壁的效果未編碼。",
      "龍捲風 20% 畏縮、火焰旋渦束縛（100%）照說明編碼；火焰旋渦命中率 85%、龍捲風 100%（Move 表）。沙暴編成 weather sandstorm。",
      "「讓你知道我的厲害！」：自己特攻 +4、擊中要害率 +2，並在天氣變化時讓我方全體下次效果絕佳威力提升。",
      "機率類石盤依「有機率的追加效果」設定（預設當作沒發生）：招式後招式計量槽增加３（40%）、招式後招式次數回復３（40%）。石盤「妨害機率提升２」沿用「階級＋1」約定（×3，龍捲風的畏縮 20% → 60%），這是推測。",
      "估算值：石盤「對手妨害狀態時拍組招式提升５」+50%、「天氣變化時拍組招式威力↑５」+50%、超覺醒被動「天氣變化時威力提升Ｇ２」我方全體招式 +20%，依通用規則（等級 × 10%），遊戲資料沒有直接寫倍率。",
      "超覺醒被動「沙塵滿天飛的自拍」（TrainerSpecialAwaking 32012701，超覺醒 5 解鎖）：天氣變化時我方全體招式威力 +20%、使出招式攻擊成功時回復 HP（未模擬）、我方使天氣／場地／領域生效時我方全體下次特殊招式威力增強 +1。",
      "未編碼（只影響我方受到的傷害／HP）：石盤「沙暴無效」「首次拍組招式後下次傷害防禦」「對手束縛傷害增加３」（束縛的持續傷害引擎不模擬）；「命中率下降無效」「灼傷無效」編成免疫。",
      "專屬幸運技能：「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」（itemId 540000000351，PotentialLot 707006 三選一）；數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
