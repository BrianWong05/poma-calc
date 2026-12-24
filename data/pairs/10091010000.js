/* 美極套裝竹蘭＆杖尾鱗甲龍 — 來源：brybry 遊戲資料表（trainerId 10091010000，2026-12-14 取得，首次推出 2020-08-17）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10091010000",
    "releaseDate": "2020-08-17",
    "name": "美極套裝竹蘭＆杖尾鱗甲龍",
    "short": "美極套裝竹蘭",
    "mon": "杖尾鱗甲龍",
    "type": "dragon",
    "weak": "fairy",
    "role": "strikeS",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "龍",
      "神奧",
      "對戰設施的強者",
      "美極套裝",
      "研究者"
    ],
    "themeSkills": [
      {"tag": "龍", "atk": 30, "type": "dragon"},
      {"tag": "神奧", "atk": 8},
      {"tag": "對戰設施的強者", "atk": 8},
      {"tag": "美極套裝", "atk": 9},
      {"tag": "研究者", "atk": 9}
    ],
    "stats": {
      "hp": [
        84,
        144,
        201,
        432,
        480,
        528,
        672
      ],
      "atk": [
        22,
        74,
        122,
        320,
        360,
        400,
        520
      ],
      "def": [
        12,
        34,
        55,
        132,
        148,
        164,
        212
      ],
      "spa": [
        24,
        77,
        128,
        326,
        370,
        414,
        546
      ],
      "spd": [
        12,
        34,
        55,
        132,
        148,
        164,
        212
      ],
      "spe": [
        16,
        42,
        66,
        165,
        185,
        205,
        265
      ]
    },
    "moves": [
      {
        "id": 225,
        "name": "龍息",
        "desc": "有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 42,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 19030,
        "name": "特攻強化",
        "desc": "提高自己的特攻２階段。",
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
            "stat": "spa",
            "n": 2
          }
        ]
      },
      {
        "id": 653,
        "name": "鱗片噪音",
        "desc": "降低自己的防禦１階段。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 176,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1
          }
        ]
      },
      {
        "id": 10911,
        "name": "我心激昂！",
        "desc": "自己所剩ＨＰ的比例越低，自己發動拍組招式所需的行動數就減少得越多。最多可減少３次。自己所剩ＨＰ的比例越低，自己的擊中要害率就提高得越多。最多可提高３階段。",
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
            "byOwnHpSteps": [[51, -1], [34, -2], [0, -3]]
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "byOwnHpSteps": [[51, 1], [34, 2], [0, 3]]
          }
        ],
        "notes": "「自己所剩ＨＰ的比例越低，發動拍組招式所需的行動數就減少得越多（最多３次）、擊中要害率就提高得越多（最多３階段）」遊戲資料沒有 HP 比例對照，以 byOwnHpSteps 表示：HP 全滿就有 1、50% 以下 2、33% 以下 3，HP% 取整數。滿血有 1 是使用者提供的；50% 和 33% 這兩個門檻是使用者的估計，剛好 50%、33% 時算哪一段沒有核對過（PasioNavi 的暫定表是滿血 0，不採用）。"
      }
    ],
    "sync": {
      "id": 78700,
      "name": "名震歷史之鱗片噪音",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dragon",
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
        "id": 18045501,
        "name": "拍組招式後５種能力提升１",
        "desc": "使出拍組招式後，會提高自己的攻擊、防禦、特攻、特防和速度１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "def",
                "n": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spd",
                "n": 1
              },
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
      {
        "id": 15010101,
        "name": "首次上場時計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。",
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
      {
        "id": 12020306,
        "name": "首次危機時招式計量槽增加６",
        "desc": "首次陷入危機時，會幫自己增加６條招式計量槽。",
        "triggers": [
          {
            "on": "firstPinch",
            "do": [
              {
                "op": "gauge",
                "n": 6
              }
            ]
          }
        ],
        "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
      }
    ],
    "saPassive": {
      "id": 32014301,
      "name": "激昂的心跳",
      "desc": "首次上場時，會將領域變成龍之領域。首次使出拍組招式時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）在訓練家使出招式時，會提高自己的下次特殊招式威力增強１階段。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "zone",
              "type": "dragon",
              "ex": false
            }
          ]
        },
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "zone",
              "type": "dragon",
              "ex": false
            }
          ]
        },
        {
          "on": "afterTrainer",
          "do": [
            {
              "op": "upNext",
              "n": 1,
              "cat": "spec",
              "who": "self"
            }
          ]
        }
      ],
      "notes": "「在訓練家使出招式時」沒有指名招式，訓練家招式和道具類招式都算（官方效果資料 8／u6=2，對應 Move 表 u3=2）。"
    },
    "grid": [
      {
        "cell": 1009101000,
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
        "cell": 1009101001,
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
        "cell": 1009101002,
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
        "cell": 1009101003,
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
        "cell": 1009101004,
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
        "cell": 1009101005,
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
        "cell": 1009101006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1009101007,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 653,
        "value": 2,
        "name": "鱗片噪音：威力+2"
      },
      {
        "cell": 1009101008,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 10,
        "name": "防禦+10"
      },
      {
        "cell": 1009101009,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1009101010,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 653,
        "value": 2,
        "name": "鱗片噪音：威力+2"
      },
      {
        "cell": 1009101011,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1009101012,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 653,
        "value": 2,
        "name": "鱗片噪音：威力+2"
      },
      {
        "cell": 1009101013,
        "energy": 6,
        "orbs": 72,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 653,
        "kind": "passive",
        "name": "鱗片噪音：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 653,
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
        "cell": 1009101014,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 20,
        "name": "速度+20"
      },
      {
        "cell": 1009101015,
        "energy": 6,
        "orbs": 72,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 653,
        "kind": "passive",
        "name": "鱗片噪音：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 653,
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
        "cell": 1009101016,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "moveId": 653,
        "kind": "passive",
        "name": "鱗片噪音：場地貫通攻擊",
        "effect": {
          "ignoreFoeFieldDR": true,
          "notes": "「攻擊時不會因對手場地的效果而減輕傷害」用 ignoreFoeFieldDR 表示，只對鱗片噪音：對手場地的減輕特殊傷害（道館娜姿第 3 輪起、帕希歐塔部分關卡）不再 ×2/3。"
        },
        "encoded": true,
        "desc": "攻擊時不會因對手場地的效果而減輕傷害。"
      },
      {
        "cell": 1009101017,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1009101018,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 225,
        "value": 4,
        "name": "龍息：威力+4"
      },
      {
        "cell": 1009101019,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1009101020,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1009101021,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "passive",
        "name": "沙暴無效",
        "effect": {
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1009101022,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1009101023,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 225,
        "value": 4,
        "name": "龍息：威力+4"
      },
      {
        "cell": 1009101024,
        "energy": 6,
        "orbs": 72,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 225,
        "kind": "passive",
        "name": "龍息：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 225,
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
        "cell": 1009101025,
        "energy": 6,
        "orbs": 72,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "moveId": 225,
        "kind": "passive",
        "name": "龍息：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 225,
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
        "cell": 1009101026,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "moveId": 225,
        "kind": "passive",
        "name": "龍息：依攻擊升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "perStage": 0.05,
              "stat": "atk",
              "cap": 0.3,
              "value": 0,
              "moveId": 225
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013401）：自己的攻擊每提高 1 階，龍息威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1009101027,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後５種能力提升１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1
                },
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
        "desc": "使出拍組招式後，會提高自己的攻擊、防禦、特攻、特防和速度１階段。"
      },
      {
        "cell": 1009101028,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1009101029,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 653,
        "value": 2,
        "name": "鱗片噪音：威力+2"
      },
      {
        "cell": 1009101030,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "passive",
        "name": "冰雹無效",
        "effect": {
          "notes": "不會受到冰雹所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1009101031,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 653,
        "value": 2,
        "name": "鱗片噪音：威力+2"
      },
      {
        "cell": 1009101032,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1009101033,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手麻痺時拍組招式↑５",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 5 → 拍組招式威力 +50％（通用規則：等級 × 10％）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1009101034,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次危機時速度提升４",
        "effect": {
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 4
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會提高自己的速度４階段。"
      },
      {
        "cell": 1009101035,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "危機時減輕物理傷害５",
        "effect": {
          "notes": "危機時減輕受到物理招式攻擊的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "在陷入危機時，會減輕受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1009101036,
        "energy": 12,
        "orbs": 144,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "moveId": 10911,
        "kind": "passive",
        "name": "我心激昂！：招式後招式次數回復４",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10911,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10911,
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50％機率該招式的使用次數回復１，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009101037,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1009101038,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 225,
        "value": 4,
        "name": "龍息：威力+4"
      },
      {
        "cell": 1009101039,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "moveId": 19030,
        "kind": "passive",
        "name": "特攻強化：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19030,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19030,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復１，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009101040,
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
        "cell": 1009101041,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 225,
        "value": 4,
        "name": "龍息：威力+4"
      },
      {
        "cell": 1009101042,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 19030,
        "kind": "passive",
        "name": "特攻強化：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19030,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19030,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復１，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009101043,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "moveId": 225,
        "kind": "passive",
        "name": "龍息：異常機率提升１",
        "effect": {
          "moveId": 225,
          "statusChanceMultiplier": 2,
          "statusFamily": "abnormal",
          "notes": "異常機率提升１：依官方效果資料 22010101，成功率變成 2 倍（龍息的麻痺 30％ 變 60％）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1009101044,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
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
        "cell": 1009101045,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手麻痺時威力提升２",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 2 → 招式威力 +20％（通用規則：等級 × 10％）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1009101046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 78700,
        "value": 25,
        "name": "名震歷史之鱗片噪音：威力+25"
      },
      {
        "cell": 1009101047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 78700,
        "value": 25,
        "name": "名震歷史之鱗片噪音：威力+25"
      },
      {
        "cell": 1009101048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "防禦下降無效",
        "effect": {
          "statImmune": [
            "def"
          ]
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1009101049,
        "energy": 9,
        "orbs": 108,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "moveId": 225,
        "kind": "passive",
        "name": "龍息：異常機率提升２",
        "effect": {
          "moveId": 225,
          "statusChanceMultiplier": 3,
          "statusFamily": "abnormal",
          "notes": "異常機率提升２：依官方效果資料 22010102，成功率變成 3 倍（龍息的麻痺 30％ 變 90％）。同時解放１階和２階時倍率的增加量相加（×４），遊戲內是否疊加沒有資料，這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1009101050,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "攻擊麻痺中的對手時下次不消耗計量槽９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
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
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1009101051,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "特攻下降無效",
        "effect": {
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1009101052,
        "energy": 9,
        "orbs": 108,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "拍組招式後賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1009101053,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "拍組招式瞄準要害１",
        "effect": {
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
        "cell": 1009101054,
        "energy": 0,
        "orbs": 5,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 40,
        "name": "HP+40"
      },
      {
        "cell": 1009101055,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時擊中要害率提升２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的擊中要害率２階段。"
      },
      {
        "cell": 1009101056,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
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
        "cell": 1009101057,
        "energy": 0,
        "orbs": 5,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 20,
        "name": "特攻+20"
      },
      {
        "cell": 1009101058,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "moveId": 19030,
        "kind": "passive",
        "name": "特攻強化：招式後特攻提升１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19030,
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
        "desc": "招式成功時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1009101059,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅威力提升",
        "effect": {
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
      }
    ],
    "luckyExclusive": [
      {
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
        "key": "arcLucky13010405"
      },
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
        "key": "arcLucky13010603"
      },
      {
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
        "key": "arcLucky17047302"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "role／exRole／rarity 以 PoMaTools 為準（體系 strikeS、EX 體系 sprint、★5）；PoMaTools 標示有 EX 立繪（EX 於 2021-02-22 推出），立繪不影響計算。",
      "龍息「有３０％的機率會讓對手陷入麻痺狀態」編碼為命中時 30％ 麻痺（status chance，預設當作沒發生）；「對手麻痺時…」的拍組招式／招式威力、「攻擊麻痺中的對手時下次不消耗計量槽」要在對手麻痺（設定當作發生）時才會生效。",
      "石盤「龍息：異常機率提升１／２」依官方效果資料（１階 ×２＝60％、２階 ×３＝90％）；同時解放兩格時倍率的增加量相加（×４，龍息的麻痺變成 100%），遊戲內是否疊加沒有資料，是推測。",
      "鱗片噪音「降低自己的防禦１階段」編碼為命中後自己防禦 −1。",
      "我心激昂！依 HP 比例變動的減拍和要害率用 byOwnHpSteps 表示，門檻是估算（見該招式 notes）。",
      "超覺醒被動「激昂的心跳」：首次上場時龍之領域、首次拍組招式時龍之領域、在訓練家使出招式時自己的下次特殊招式威力增強１階（我心激昂！和道具類招式特攻強化都算）。",
      "有機率的效果（招式後招式計量槽增加、招式後招式次數回復、招式後計數加速、攻擊時能力下降等）依設定「有機率的追加效果」當作沒發生或發生；機率數字取自說明文字，等級 9 的「…９」為 100％。",
      "「首次陷入危機時」類效果以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。",
      "石盤、被動中只影響我方受到的傷害或狀態（沙暴／冰雹無效、減輕傷害、挺住、HP 回復）引擎不模擬，記在 notes 或未編碼；「異常無效」「下降無效」「解除異常／妨害狀態」用引擎的 immune／statImmune／cureFirst 表示。",
      "石盤「鱗片噪音：場地貫通攻擊」用 ignoreFoeFieldDR，鱗片噪音不受對手場地的減輕特殊傷害影響；「龍息：依攻擊升幅威力提升」「依特攻升幅威力提升」依官方效果資料 13013401、13014901，招式每階 +5%、最多 +30%；「依特攻升幅拍組招式↑」依官方效果資料 16014401 逐階計算。",
      "專屬幸運技能（三選一 13010405、13010603、17047302）：專屬幸運技能依 PotentialItem／PotentialLot 收錄，三選一各自成一筆，key 用 arcLucky＋被動編號。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
