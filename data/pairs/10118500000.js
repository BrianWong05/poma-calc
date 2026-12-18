/* 莉莉艾（2021週年慶）＆露奈雅拉 — 來源：brybry 遊戲資料表（trainerId 10118500000，2026-12-13 取得，首次推出 2021-08-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10118500000",
    "releaseDate": "2021-08-28",
    "name": "莉莉艾（2021週年慶）＆露奈雅拉",
    "short": "莉莉艾（2021週年慶）",
    "mon": "露奈雅拉",
    "type": "ghost",
    "weak": "dark",
    "role": "strikeS",
    "rarity": 5,
    "category": "master",
    "exRole": "tech",
    "tags": [
      "幽靈",
      "阿羅拉",
      "季節服裝",
      "雙馬尾",
      "阿羅拉的冒險"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "type": "ghost",
        "atk": 30
      },
      {
        "tag": "阿羅拉",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "雙馬尾",
        "atk": 9
      },
      {
        "tag": "阿羅拉的冒險",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        97,
        179,
        257,
        565,
        633,
        701,
        905
      ],
      "atk": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        15,
        32,
        47,
        113,
        125,
        137,
        173
      ],
      "spa": [
        22,
        74,
        122,
        320,
        360,
        400,
        520
      ],
      "spd": [
        15,
        32,
        47,
        113,
        125,
        137,
        173
      ],
      "spe": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 666,
        "name": "暗影之光",
        "desc": "無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。",
        "ignoreFoePassiveDR": true,
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 160,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。"
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ]
      },
      {
        "id": 585,
        "name": "月亮之力",
        "desc": "有３０％的機率會降低對手的特攻１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 98,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1,
            "chance": 0.3
          }
        ]
      },
      {
        "id": 11185,
        "name": "月亮的光輝！",
        "desc": "提高自己的特攻６階段。提高自己的擊中要害率３階段。",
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
            "n": 6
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
      "id": 83500,
      "name": "映照耀眼心願之暗影之光",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ghost",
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
        "id": 28010601,
        "name": "阿羅拉的先驅",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有阿羅拉標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "阿羅拉",
            "cap": 0.3
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 13020805,
        "name": "無傷時寶可夢招式及拍組招式傷害↓５",
        "desc": "在ＨＰ全滿時，會減輕受到招式或拍組招式攻擊時的傷害。",
        "notes": "在 HP 全滿時減輕受到招式或拍組招式攻擊的傷害：只影響我方受到的傷害，未模擬。"
      },
      {
        "id": 17043504,
        "name": "招式後下次效果絕佳威力提升４",
        "desc": "招式成功時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "seNext",
                "who": "self",
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 12020206,
        "name": "拍組招式後招式計量槽增加６",
        "desc": "使出拍組招式後，會幫自己增加６條招式計量槽。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "gauge",
                "n": 6
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011850000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011850001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011850002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011850003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011850004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011850005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011850006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011850007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011850008,
        "x": 3, "y": 1, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "暗影之光：威力+2",
        "kind": "power",
        "moveId": 666,
        "value": 2
      },
      {
        "cell": 1011850009,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011850010,
        "x": 2, "y": 2, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "暗影之光：威力+2",
        "kind": "power",
        "moveId": 666,
        "value": 2
      },
      {
        "cell": 1011850011,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "暗影之光：威力+2",
        "kind": "power",
        "moveId": 666,
        "value": 2
      },
      {
        "cell": 1011850012,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "暗影之光：威力+2",
        "kind": "power",
        "moveId": 666,
        "value": 2
      },
      {
        "cell": 1011850013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "暗影之光：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 666,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 666,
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
        "cell": 1011850014,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "首次上場時場地招式計量槽加速",
        "kind": "passive",
        "effect": {
          "id": 12010801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1011850015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "招式後計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15010601,
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率，依「有機率的追加效果」設定（預設當作沒發生）。寶可夢招式、訓練家招式和道具招式成功時皆可觸發。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1011850016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "暗影之光：威力隨招式計量槽提升３",
        "kind": "passive",
        "moveId": 666,
        "effect": {
          "id": 13010503,
          "power": [
            {
              "scope": "move",
              "perGauge": 0.03,
              "moveId": 666
            }
          ],
          "notes": "「選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多」：選擇暗影之光時每有 1 格計量槽 +3%（等級 ３），6 格 +18%；只算整格，看付出招式消耗前的格數。依據：Bulbapedia（Power Flux：格數 × 等級 ÷ 100）和 brybry-pokemas-enhancer（每級最多 +6%）一致，遊戲資料沒有數字。只加暗影之光。"
        },
        "encoded": true,
        "desc": "選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1011850017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011850018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011850019,
        "x": -3, "y": -1, "z": 4,
        "energy": 4,
        "orbs": 48,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1011850020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011850021,
        "x": -2, "y": -2, "z": 4,
        "energy": 4,
        "orbs": 48,
        "name": "月亮之力：威力+3",
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1011850022,
        "x": -3, "y": -2, "z": 5,
        "energy": 4,
        "orbs": 48,
        "name": "月亮之力：威力+3",
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1011850023,
        "x": -1, "y": -3, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "拍組招式效果絕佳時威力↑２",
        "kind": "passive",
        "effect": {
          "id": 16010302,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組招式的威力。"
      },
      {
        "cell": 1011850024,
        "x": -2, "y": -3, "z": 5,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "無傷時威力提升１",
        "kind": "passive",
        "effect": {
          "id": 13015401,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "unscathed"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%），條件是 HP 全滿。"
        },
        "encoded": true,
        "desc": "在ＨＰ全滿時，會提高招式的威力。"
      },
      {
        "cell": 1011850025,
        "x": -3, "y": -3, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1011850026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷上場時附帶回復",
        "kind": "passive",
        "effect": {
          "id": 17041601,
          "notes": "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1011850027,
        "x": -2, "y": -4, "z": 6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "傷藥：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。傷藥、訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011850028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011850029,
        "x": 3, "y": -2, "z": -1,
        "energy": 7,
        "orbs": 84,
        "name": "特攻下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1011850030,
        "x": 2, "y": -2, "z": 0,
        "energy": 4,
        "orbs": 48,
        "name": "月亮之力：威力+3",
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1011850031,
        "x": 1, "y": -2, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1011850032,
        "x": 3, "y": -3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "月亮之力：威力+3",
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1011850033,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "月亮之力：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 585,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 585,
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
        "cell": 1011850034,
        "x": 1, "y": -3, "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "月亮之力：下降機率提升１",
        "kind": "passive",
        "moveId": 585,
        "effect": {
          "id": 22010301,
          "statDropChanceMultiplier": 2,
          "notes": "下降機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。只提高月亮之力本身的追加效果：月亮之力的特攻−1 30% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1011850035,
        "x": 3, "y": -4, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "拍組招式後解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030601,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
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
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會解除自己的異常狀態。"
      },
      {
        "cell": 1011850036,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "月亮之力：擊中要害時威力提升１",
        "kind": "passive",
        "moveId": 585,
        "effect": {
          "id": 13010601,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "crit",
              "moveId": 585
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1011850037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011850038,
        "x": -3, "y": 2, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1011850039,
        "x": -2, "y": 2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "月亮的光輝！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11185,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11185,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11185,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。傷藥、訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011850040,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011850041,
        "x": -3, "y": 3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "暗影之光：威力+2",
        "kind": "power",
        "moveId": 666,
        "value": 2
      },
      {
        "cell": 1011850042,
        "x": -2, "y": 3, "z": -1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "暗影之光：威力+2",
        "kind": "power",
        "moveId": 666,
        "value": 2
      },
      {
        "cell": 1011850043,
        "x": -1, "y": 3, "z": -2,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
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
        "cell": 1011850044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "特攻提升時拍組招式威力提升３",
        "kind": "passive",
        "effect": {
          "id": 16013303,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "spa"
              }
            }
          ],
          "notes": "特攻提升時拍組招式威力提升３：+30%（每階 10%），條件是自己的特攻階段大於 0。"
        },
        "encoded": true,
        "desc": "當自己的特攻提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1011850045,
        "x": -2, "y": 4, "z": -2,
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "name": "首次ＨＰ減半時下次傷害防禦",
        "kind": "passive",
        "effect": {
          "id": 17045001,
          "notes": "首次 HP 剩下一半以下時變成下次傷害防禦狀態：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1011850046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "映照耀眼心願之暗影之光：威力+25",
        "kind": "power",
        "moveId": 83500,
        "value": 25
      },
      {
        "cell": 1011850047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "映照耀眼心願之暗影之光：威力+25",
        "kind": "power",
        "moveId": 83500,
        "value": 25
      },
      {
        "cell": 1800100048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "寶可夢招式及拍組招式效果絕佳時威力↑９",
        "kind": "passive",
        "effect": {
          "id": 13016409,
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.9,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。當效果絕佳時，會提高該拍組招式的威力。"
      },
      {
        "cell": 1800100049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "暗影之光：攻擊時下次不消耗計量槽９",
        "kind": "passive",
        "moveId": 666,
        "effect": {
          "id": 17044809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 666,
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
        "desc": "使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000321，PotentialLot 707004，三選一之一）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000321，PotentialLot 707004，三選一之一）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000321，PotentialLot 707004，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 1、PoMaTools exRole 3（Trainer 表沒有 exRole 欄位）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeS、exRole tech。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，ScoutPickup 把這組拍組列為精選的 6 個搜尋，includePairTypes 都只有 MasterFair 一種；首次推出日期 2021-08-28 取自 PoMaTools 的 _startDate（UTC）。",
      "這組是較早期的拍組：Trainer 表沒有超覺醒（TrainerSpecialAwaking 沒有資料），也沒有極巨化或其他型態，所以 saPassive、max 都是 null。",
      "「阿羅拉的先驅」減輕我方全體受到招式攻擊時的傷害（含阿羅拉標籤加成）只影響我方受傷，未模擬。",
      "暗影之光的「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。",
      "「月亮之力」降低特攻的 30% 追加效果以 onHit 的 chance 表示，依「有機率的追加效果」設定；石盤「月亮之力：下降機率提升１」依「等級＋1」約定編成 ×２（30% → 60%），是推測。",
      "「無傷時寶可夢招式及拍組招式傷害↓５」「無傷上場時附帶回復」「ＨＰ回復招式回復量增加１」「首次ＨＰ減半時下次傷害防禦」都只影響我方 HP 或受傷，未模擬。「拍組招式後解除異常狀態」用引擎的 cure 表示。",
      "石盤「暗影之光：威力隨招式計量槽提升３」遊戲資料沒有數字，依 Bulbapedia（Power Flux）的規則編碼：選擇暗影之光時每格計量槽 +3%。",
      "「招式後招式計量槽增加３」是 40％ 機率、「招式後招式次數回復２」是 30％ 機率、「招式後下次效果絕佳威力提升４」是 50％ 機率，都依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤「擊中要害時威力提升１」「無傷時威力提升１」「拍組招式效果絕佳時威力↑２」「特攻提升時拍組招式威力提升３」「寶可夢招式及拍組招式效果絕佳時威力↑９」的百分比依通用規則階級 × 10%（見 FORMAT.md），遊戲資料沒有直接給百分比；「無傷時」條件看實際的 HP。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾１（itemId 540000000321，PotentialLot 707004，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
