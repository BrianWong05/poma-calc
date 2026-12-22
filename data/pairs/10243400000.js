/* 小優（2021夏季）＆千面避役 — 來源：brybry 遊戲資料表（trainerId 10243400000，2026-12-14 取得，首次推出 2021-07-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10243400000",
    "releaseDate": "2021-07-15",
    "name": "小優（2021夏季）＆千面避役",
    "short": "小優（2021夏季）",
    "mon": "千面避役",
    "type": "water",
    "weak": "electric",
    "role": "strikeS",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "sprint",
    "tags": [
      "水",
      "伽勒爾",
      "主角",
      "季節服裝",
      "伽勒爾的冒險"
    ],
    "themeSkills": [
      {"tag": "水", "type": "water", "atk": 30},
      {"tag": "伽勒爾", "atk": 8},
      {"tag": "主角", "atk": 8},
      {"tag": "季節服裝", "atk": 9},
      {"tag": "伽勒爾的冒險", "atk": 9}
    ],
    "stats": {
      "hp": [
        99,
        181,
        259,
        567,
        635,
        703,
        907
      ],
      "atk": [
        14,
        41,
        65,
        164,
        184,
        204,
        264
      ],
      "def": [
        13,
        31,
        49,
        115,
        127,
        139,
        175
      ],
      "spa": [
        21,
        60,
        96,
        239,
        271,
        303,
        399
      ],
      "spd": [
        13,
        31,
        49,
        115,
        127,
        139,
        175
      ],
      "spe": [
        21,
        70,
        115,
        302,
        342,
        382,
        502
      ]
    },
    "moves": [
      {
        "id": 745,
        "name": "狙擊",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 128,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 403,
        "name": "空氣斬",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 45,
        "acc": 95,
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
        "id": 399,
        "name": "惡之波動",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dark",
        "cat": "spec",
        "power": 95,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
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
        "id": 12434,
        "name": "絕不失手！",
        "desc": "提高自己的特攻和速度１階段。讓自己變成下次必中要害狀態。讓自己變成下次效果絕佳威力提升狀態。",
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
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 1
          },
          {
            "op": "critNext",
            "who": "self"
          },
          {
            "op": "seNext",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 84800,
      "name": "正中你心之水之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "water",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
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
        "notes": "擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
      },
      {
        "id": 13060509,
        "name": "擊中要害時招式次數回復９",
        "desc": "擊中對手要害時，會幫自己的招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "crit",
            "do": [
              {
                "op": "restoreUse",
                "n": 1
              }
            ]
          },
          {
            "on": "afterSync",
            "if": "crit",
            "do": [
              {
                "op": "restoreUse",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。這組有次數的只有訓練家招式「絕不失手！」（1 次）。寶可夢招式和拍組招式擊中要害都算（比照阿塞蘿拉（2020秋季）的「擊中對手要害時」）。"
      },
      {
        "id": 17043904,
        "name": "擊中要害時下次不消耗計量槽４",
        "desc": "擊中對手要害時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "crit",
            "do": [
              {
                "op": "freeNext",
                "who": "self",
                "chance": 0.5
              }
            ]
          },
          {
            "on": "afterSync",
            "if": "crit",
            "do": [
              {
                "op": "freeNext",
                "who": "self",
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "等級 4 → ５０％機率（說明寫明 50%）。沿用同類被動「擊中要害時下次不消耗計量槽９」在攻擊、拍組招式後觸發的寫法（這組拍組沒有極巨化）；引擎依「有機率的追加效果」設定（預設當作沒發生）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1024340000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024340001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024340002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024340003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024340004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024340005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024340006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024340007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024340008,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024340009,
        "x": 1, "y": 2, "z": -3,
        "energy": 4,
        "orbs": 48,
        "name": "狙擊：威力+3",
        "kind": "power",
        "moveId": 745,
        "value": 3
      },
      {
        "cell": 1024340010,
        "x": 2, "y": 2, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "狙擊：威力+3",
        "kind": "power",
        "moveId": 745,
        "value": 3
      },
      {
        "cell": 1024340011,
        "x": 3, "y": 2, "z": -5,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024340012,
        "x": 1, "y": 3, "z": -4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "上場時特攻提升１",
        "kind": "passive",
        "effect": {
          "id": 18045101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1024340013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "狙擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 745,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 745,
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
        "cell": 1024340014,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1024340015,
        "x": 1, "y": 4, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "狙擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 745,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 745,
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
        "cell": 1024340016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "狙擊：擊中要害時計數加速１",
        "kind": "passive",
        "moveId": 745,
        "effect": {
          "id": 15011401,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 745,
              "if": "crit",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "擊中要害時有 20% 機率讓發動拍組招式所需的行動數減少 1 次，限這招。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，有２０％的機率會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024340017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024340018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024340019,
        "x": -3, "y": -1, "z": 4,
        "energy": 4,
        "orbs": 48,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1024340020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024340021,
        "x": -2, "y": -2, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024340022,
        "x": -3, "y": -2, "z": 5,
        "energy": 4,
        "orbs": 48,
        "name": "狙擊：威力+3",
        "kind": "power",
        "moveId": 745,
        "value": 3
      },
      {
        "cell": 1024340023,
        "x": -1, "y": -3, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "招式擊中要害時速度提升４",
        "kind": "passive",
        "effect": {
          "id": 18092804,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "crit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。說明寫「招式」，依名稱只算寶可夢招式和同步招式。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式擊中對手要害時，有５０％的機率會提高自己的速度１階段。"
      },
      {
        "cell": 1024340024,
        "x": -2, "y": -3, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "絕不失手！：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 12434,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12434,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率計量槽 +1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024340025,
        "x": -3, "y": -3, "z": 6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "狙擊：威力+3",
        "kind": "power",
        "moveId": 745,
        "value": 3
      },
      {
        "cell": 1024340026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "效果絕佳時威力提升２",
        "kind": "passive",
        "effect": {
          "id": 13010402,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1024340027,
        "x": -2, "y": -4, "z": 6,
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
        "cell": 1024340028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024340029,
        "x": 3, "y": -2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "惡之波動：威力+4",
        "kind": "power",
        "moveId": 399,
        "value": 4
      },
      {
        "cell": 1024340030,
        "x": 2, "y": -2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "惡之波動：威力+4",
        "kind": "power",
        "moveId": 399,
        "value": 4
      },
      {
        "cell": 1024340031,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024340032,
        "x": 3, "y": -3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "惡之波動：威力+4",
        "kind": "power",
        "moveId": 399,
        "value": 4
      },
      {
        "cell": 1024340033,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "惡之波動：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 399,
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
        "cell": 1024340034,
        "x": 1, "y": -3, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "惡之波動：擊中要害時妨害率提升１",
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": 22010401,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 399,
              "if": "crit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "「擊中對手要害且追加效果可使對手畏縮時，提高成功率」：資料表沒有倍率，沿用「等級＋1」約定（階級 1 → ×２，惡之波動的畏縮 20% 變 40%）；這是推測。引擎的 statusChanceMultiplier 不能限定「擊中要害時」，所以改用擊中要害時額外賦予 40% 畏縮的觸發（畏縮已存在時不會疊加；「當作發生」設定下與招式本身的 20% 畏縮結果相同）。"
        },
        "encoded": true,
        "desc": "擊中對手要害且攻擊的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1024340035,
        "x": 3, "y": -4, "z": 1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1024340036,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手妨害狀態時威力↑２",
        "kind": "passive",
        "effect": {
          "id": 13012202,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "targetInterference"
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛時招式威力 +20%（階級 2 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1024340037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024340038,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024340039,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "空氣斬：命中率+5",
        "kind": "accuracy",
        "moveId": 403,
        "value": 5
      },
      {
        "cell": 1024340040,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "空氣斬：威力+4",
        "kind": "power",
        "moveId": 403,
        "value": 4
      },
      {
        "cell": 1024340041,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "空氣斬：威力+4",
        "kind": "power",
        "moveId": 403,
        "value": 4
      },
      {
        "cell": 1024340042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "空氣斬：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 403,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 403,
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
        "cell": 1024340043,
        "x": -1, "y": 3, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "拍組招式擊中要害時威力↑２",
        "kind": "passive",
        "effect": {
          "id": 16010802,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": "crit"
            }
          ],
          "notes": "拍組招式擊中要害時威力 +20%（階級 2 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "拍組招式擊中對手要害時，會提高當下該拍組招式的威力。"
      },
      {
        "cell": 1024340044,
        "x": -3, "y": 4, "z": -1,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 3,
        "name": "空氣斬：威力+4",
        "kind": "power",
        "moveId": 403,
        "value": 4
      },
      {
        "cell": 1024340045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "空氣斬：對手妨害狀態時威力↑３",
        "kind": "passive",
        "moveId": 403,
        "effect": {
          "id": 13012203,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "targetInterference",
              "moveId": 403
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛時招式威力 +30%（階級 3 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1024340046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "正中你心之水之光線：威力+25",
        "kind": "power",
        "moveId": 84800,
        "value": 25
      },
      {
        "cell": 1024340047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "正中你心之水之光線：威力+25",
        "kind": "power",
        "moveId": 84800,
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
        "notes": "塔專用潛能餅乾１（itemId 540000000312，PotentialLot 707004，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000312，PotentialLot 707004，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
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
                "n": 2,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000312，PotentialLot 707004，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 1、exRole：Trainer 表沒有 exRole／EX 欄位，採 PoMaTools meta.exRole 4（這組拍組的 EX 體系在 v2.70 才開放，_exRoleDate 1783404000000）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeS、exRole sprint。",
      "分類 seasonal（PoMaTools meta.exclusivity 3）：Trainer 表 exclusivity 是 3、scoutMethod 是 1。首次推出日期 2021-07-15 取自 PoMaTools sync_meta_list 的 meta._startDate（1626328800000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有極巨化、超級進化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有資料、MonsterVariation 沒有型態，PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false），所以 max、saPassive 為 null。",
      "「絕不失手！」是訓練家招式，不耗計量槽（gauge 0），使用次數 1 次；石盤上掛在它身上的「招式後招式計量槽增加３」依規則用 afterTrainer 加 moveId。",
      "「招式後招式計量槽增加３」（40％）、空氣斬畏縮 30%、惡之波動畏縮 20%、「擊中要害時下次不消耗計量槽４」（50％）、「擊中要害時計數加速１」（20％）、「招式擊中要害時速度提升４」（50％）都是機率效果，依「有機率的追加效果」設定（預設當作沒發生）。",
      "「擊中要害時妨害率提升１」編為擊中要害時額外 40% 畏縮（20% × 階級＋１），是推測，細節見該石盤的 notes；「擊中要害時威力提升３」＝ +30%、「效果絕佳時威力提升２」＝ +20%、「對手妨害狀態時威力↑２／３」＝ +20%／+30%、「拍組招式擊中要害時威力↑２」＝ +20%，都是階級 × 10%（遊戲資料沒有倍率數字）；「依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%。",
      "被動「擊中要害時招式次數回復９」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（這組只有訓練家招式「絕不失手！」）。「正中你心之水之光線」沒有追加效果，威力 250。",
      "專屬幸運技能（PotentialItem 540000000312，PotentialLot 707004，三選一；PoMaTools 顯示的塔餅乾名稱是 540000000139，這裡以遊戲資料的 PotentialItem 為準）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
