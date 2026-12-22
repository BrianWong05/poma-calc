/* 美極套裝青綠＆水箭龜 — 來源：brybry 遊戲資料表（trainerId 10021010000，2026-12-14 取得，首次推出 2020-08-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10021010000",
    "releaseDate": "2020-08-28",
    "name": "美極套裝青綠＆水箭龜",
    "short": "美極套裝青綠",
    "mon": "水箭龜",
    "type": "water",
    "weak": "electric",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "水",
      "關都",
      "勁敵",
      "美極套裝",
      "真新鎮"
    ],
    "themeSkills": [
      {"tag": "水", "hp": 60},
      {"tag": "關都", "hp": 13},
      {"tag": "勁敵", "hp": 13},
      {"tag": "美極套裝", "hp": 15},
      {"tag": "真新鎮", "hp": 15}
    ],
    "stats": {
      "hp": [
        89,
        170,
        248,
        556,
        620,
        684,
        876
      ],
      "atk": [
        14,
        36,
        57,
        134,
        150,
        166,
        214
      ],
      "def": [
        25,
        63,
        99,
        242,
        270,
        298,
        382
      ],
      "spa": [
        13,
        38,
        62,
        150,
        170,
        190,
        250
      ],
      "spd": [
        25,
        63,
        99,
        242,
        270,
        298,
        382
      ],
      "spe": [
        14,
        36,
        57,
        134,
        150,
        166,
        214
      ]
    },
    "moves": [
      {
        "id": 352,
        "name": "水之波動",
        "desc": "有２０％的機率會讓對手陷入混亂狀態。",
        "group": "move",
        "type": "water",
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
            "kind": "confusion",
            "chance": 0.2
          }
        ]
      },
      {
        "id": 19021,
        "name": "防禦強化Ｇ",
        "desc": "提高我方全體拍組的防禦２階段。",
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
            "stat": "def",
            "n": 2
          }
        ]
      },
      {
        "id": 10211,
        "name": "站上頂點！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方全體拍組的擊中要害率１階段。",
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
            "who": "allies",
            "stat": "crit",
            "n": 1
          }
        ]
      },
      {
        "id": 308,
        "name": "加農水炮",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 178,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      }
    ],
    "sync": {
      "id": 61600,
      "name": "飛越巔峰之加農水炮",
      "desc": "變成超級水箭龜直到對戰結束。自己的防禦提高得越多，威力就越大。",
      "group": "sync",
      "type": "water",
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
      "powerByStatStage": "def",
      "notes": "「自己的防禦提高得越多，威力就越大」：遊戲資料沒有倍率數字，依引擎既有的 powerByStatStage 編碼（每提高 1 階防禦威力 ×(1＋0.167)，上限 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 18043704,
        "name": "寶可夢出招後特防↑Ｇ４",
        "desc": "在寶可夢使出招式時，有５０％的機率會提高我方全體拍組的特防１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 1,
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "「在寶可夢使出招式時，有５０％的機率…」：50％機率，依「有機率的追加效果」設定（預設當作沒發生）。道具類招式（Move.user 為寶可夢、u3=2）在引擎裡只觸發 afterTrainer，不算在內。"
      },
      {
        "id": 18091009,
        "name": "被攻擊時攻擊特攻提升Ｇ９",
        "desc": "受到招式攻擊時，會提高我方全體拍組的攻擊或特攻１階段，或是兩種皆會提高１階段。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "randomOne",
                "of": [
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "atk",
                      "n": 1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "spa",
                      "n": 1
                    }
                  ],
                  [
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "atk",
                      "n": 1
                    },
                    {
                      "op": "stat",
                      "who": "allies",
                      "stat": "spa",
                      "n": 1
                    }
                  ]
                ],
                "best": 2
              }
            ]
          }
        ]
      },
      {
        "id": 17042101,
        "name": "首次拍組招式後挺住Ｇ",
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成挺住狀態。",
        "notes": "首次使出拍組招式時讓我方全體拍組變成挺住狀態：只影響我方生存，未模擬。"
      }
    ],
    "saPassive": {
      "id": 32012001,
      "name": "起始的藍色旅途",
      "desc": "受到招式攻擊時，會讓自己變成下次計量槽消耗０狀態。在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
      "triggers": [
        {
          "on": "afterTrainer",
          "moveId": 10211,
          "do": [
            {
              "op": "upNext",
              "n": 1,
              "cat": "phys",
              "who": "allies"
            },
            {
              "op": "upNext",
              "n": 1,
              "cat": "spec",
              "who": "allies"
            }
          ]
        },
        {
          "on": "hitByMove",
          "do": [
            {
              "op": "freeNext",
              "who": "self"
            }
          ]
        }
      ],
      "notes": "「在訓練家使出招式時」只有訓練家招式「站上頂點！」；道具類招式（防禦強化Ｇ）在引擎裡也觸發 afterTrainer，所以用 moveId 限定。"
    },
    "grid": [
      {
        "cell": 1002101000,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1002101001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1002101002,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1002101003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1002101004,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1002101005,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002101006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1002101007,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 352,
        "value": 5,
        "name": "水之波動：威力+5"
      },
      {
        "cell": 1002101008,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002101009,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 352,
        "value": 5,
        "name": "水之波動：威力+5"
      },
      {
        "cell": 1002101010,
        "energy": 6,
        "orbs": 72,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "moveId": 352,
        "kind": "passive",
        "name": "水之波動：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 352,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002101011,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 352,
        "value": 5,
        "name": "水之波動：威力+5"
      },
      {
        "cell": 1002101012,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 352,
        "value": 5,
        "name": "水之波動：威力+5"
      },
      {
        "cell": 1002101013,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 352,
        "value": 5,
        "name": "水之波動：威力+5"
      },
      {
        "cell": 1002101014,
        "energy": 15,
        "orbs": 180,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時下次必中要害Ｇ",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "critNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方全體拍組變成下次必中要害狀態。"
      },
      {
        "cell": 1002101015,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002101016,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "無傷上場時挺住",
        "effect": {
          "notes": "在ＨＰ全滿的狀態上場時變成挺住狀態：只影響我方生存，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1002101017,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002101018,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002101019,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1002101020,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1002101021,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1002101022,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "moveId": 10211,
        "kind": "passive",
        "name": "站上頂點！：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10211,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10211,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率該招式的使用次數回復１，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002101023,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "下雨時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "rain"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002101024,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "moveId": 10211,
        "kind": "passive",
        "name": "站上頂點！：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10211,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002101025,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "下雨時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "rain"
            }
          ],
          "notes": "等級 3 → 招式威力 +30％（通用規則：等級 × 10％）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高招式的威力。"
      },
      {
        "cell": 1002101026,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002101027,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 308,
        "value": 3,
        "name": "加農水炮：威力+3"
      },
      {
        "cell": 1002101028,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1002101029,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 308,
        "value": 3,
        "name": "加農水炮：威力+3"
      },
      {
        "cell": 1002101030,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 308,
        "value": 10,
        "name": "加農水炮：命中率+10"
      },
      {
        "cell": 1002101031,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 308,
        "value": 3,
        "name": "加農水炮：威力+3"
      },
      {
        "cell": 1002101032,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 308,
        "value": 3,
        "name": "加農水炮：威力+3"
      },
      {
        "cell": 1002101033,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 308,
        "value": 3,
        "name": "加農水炮：威力+3"
      },
      {
        "cell": 1002101034,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "下雨時ＨＰ回復１",
        "effect": {
          "notes": "下雨時寶可夢每次行動後回復自己的 HP：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1002101035,
        "energy": 6,
        "orbs": 72,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "moveId": 308,
        "kind": "passive",
        "name": "加農水炮：招式後招式計量槽增加４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 308,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50％機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002101036,
        "energy": 15,
        "orbs": 180,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "moveId": 308,
        "kind": "passive",
        "name": "加農水炮：招式後計數加速２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 308,
              "requireHit": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率讓拍組倒數減少１次，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1002101037,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002101038,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1002101039,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "moveId": 19021,
        "kind": "passive",
        "name": "防禦強化Ｇ：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19021,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率該招式的使用次數回復１，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002101040,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1002101041,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002101042,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10,
        "name": "特防+10"
      },
      {
        "cell": 1002101043,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "依特防升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spd",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013101）：自己的特防每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的特防提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1002101044,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時特防提升２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特防２階段。"
      },
      {
        "cell": 1002101045,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "全種類下降無效",
        "effect": {
          "statImmune": [
            "atk",
            "def",
            "spa",
            "spd",
            "spe",
            "acc",
            "eva",
            "crit"
          ]
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1002101046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 61600,
        "value": 25,
        "name": "飛越巔峰之加農水炮：威力+25"
      },
      {
        "cell": 1002101047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 61600,
        "value": 25,
        "name": "飛越巔峰之加農水炮：威力+25"
      },
      {
        "cell": 1002101048,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1002101049,
        "energy": 6,
        "orbs": 72,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 3,
        "moveId": 352,
        "kind": "passive",
        "name": "水之波動：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 352,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002101050,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次拍組招式後計數加速１",
        "effect": {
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
        "cell": 1002101051,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時ＨＰ回復Ｇ２",
        "effect": {
          "notes": "使出招式攻擊成功時有 30％ 機率回復我方全體拍組的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "使出招式攻擊成功時，有３０％的機率會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1002101052,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "被攻擊時ＨＰ回復Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 6.25,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有３０％的機率會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1002101053,
        "energy": 6,
        "orbs": 72,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "moveId": 10211,
        "kind": "passive",
        "name": "站上頂點！：招式後速度提升Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10211,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1002101054,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時攻擊提升Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1002101055,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次危機時ＨＰ回復４",
        "effect": {
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 40
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發，回復最大 HP 的 40％（遊戲說明「約為最大ＨＰ的４０％」）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1002101056,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "被攻擊時下次不消耗計量槽４",
        "effect": {
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1002101057,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時特攻提升Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1002101058,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "異常無效",
        "effect": {
          "immune": [
            "paralysis",
            "poison",
            "burn",
            "sleep",
            "freeze"
          ]
        },
        "encoded": true,
        "desc": "不會陷入異常狀態。"
      },
      {
        "cell": 1002101059,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "下雨時擊中要害無效Ｇ",
        "effect": {
          "notes": "下雨時對手的攻擊不會擊中我方全體拍組的要害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，對手的攻擊不會擊中我方全體拍組的要害。"
      },
      {
        "cell": 1800102720,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 3,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 61600,
        "value": 30,
        "name": "飛越巔峰之加農水炮：威力+30"
      },
      {
        "cell": 1800102721,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 61600,
        "value": 30,
        "name": "飛越巔峰之加農水炮：威力+30"
      },
      {
        "cell": 1800102722,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 61600,
        "value": 30,
        "name": "飛越巔峰之加農水炮：威力+30"
      }
    ],
    "luckyExclusive": [
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。",
        "key": "arcLucky11011109"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087201"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "sync",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      },
      {
        "id": 99047301,
        "name": "頂級噴射水流",
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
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
            "on": "afterSync",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 20
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：15010302 首次拍組招式後計數加速２、11010701 拍組招式後ＨＰ中回復Ｇ１。",
        "key": "arcLucky99047301"
      }
    ],
    "megaScale": {
      "atk": 100,
      "def": 120,
      "spa": 100,
      "spd": 120,
      "spe": 100
    },
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "role／exRole／rarity 以 PoMaTools 為準（體系 support、EX 體系 sprint、★5）；PoMaTools 標示有 EX 立繪（EX 與首次推出同日），立繪不影響計算。",
      "超級進化：megaScale 取自 MonsterVariation form 1（防禦、特防 ×1.2，其他 ×1）；拍組招式「飛越巔峰之加農水炮」會讓超級進化，引擎在算拍組招式傷害前就套用超級進化後的能力值，超級進化時「上場時…」類被動會再發揮一次（「首次上場時」不會）。超級進化時沒有換招式或被動（MonsterVariation 的招式與被動欄位皆為空）。",
      "水之波動「有２０％的機率會讓對手陷入混亂狀態」編碼為命中時 20％ 混亂（status chance，預設當作沒發生）。",
      "站上頂點！（訓練家招式，Move 表 gaugeDrain 為 0）：我方場地招式計量槽加速＋我方全體擊中要害率 +1。",
      "被動「寶可夢出招後特防↑Ｇ４」的 50％ 機率依「有機率的追加效果」處理（預設當作沒發生）；「被攻擊時攻擊特攻提升Ｇ９」提升的是攻擊、特攻或兩者（隨機），依「隨機抽選的效果」設定；「首次拍組招式後挺住Ｇ」只影響我方生存，未模擬。",
      "超覺醒被動「起始的藍色旅途」：在訓練家使出招式時，我方全體下次物理／特殊招式威力增強各１階（只限訓練家招式「站上頂點！」，用 moveId 限定，道具類招式防禦強化Ｇ不算）；受到招式攻擊時下次計量槽消耗０。",
      "下雨時的石盤（招式計量槽加速、威力提升）要在天氣為下雨時才會生效。",
      "有機率的效果（招式後招式計量槽增加、招式後招式次數回復、招式後計數加速、攻擊時能力下降等）依設定「有機率的追加效果」當作沒發生或發生；機率數字取自說明文字，等級 9 的「…９」為 100％。",
      "「首次陷入危機時」類效果以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。",
      "石盤、被動中只影響我方受到的傷害或狀態（沙暴／冰雹無效、減輕傷害、挺住、HP 回復）引擎不模擬，記在 notes 或未編碼；「異常無效」「下降無效」「解除異常／妨害狀態」用引擎的 immune／statImmune／cureFirst 表示。",
      "「依特防升幅威力提升」依官方效果資料 13013101，招式每階 +5%、最多 +30%。",
      "專屬幸運技能（99047301 頂級噴射水流，另有三選一 11011109、17087201、17087303）：專屬幸運技能依 PotentialItem／PotentialLot 收錄，三選一各自成一筆，key 用 arcLucky＋被動編號。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
