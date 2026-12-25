/* 弗拉達利＆伊裴爾塔爾 — 來源：brybry 遊戲資料表（trainerId 10196000000，2026-12-14 取得，首次推出 2021-02-11）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10196000000",
    "releaseDate": "2021-02-11",
    "name": "弗拉達利＆伊裴爾塔爾",
    "short": "弗拉達利",
    "mon": "伊裴爾塔爾",
    "type": "flying",
    "weak": "fairy",
    "role": "strikeS",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "飛行",
      "卡洛斯",
      "邪惡組織",
      "機械愛好者",
      "過去的朋友"
    ],
    "themeSkills": [
      {"tag": "飛行", "type": "flying", "atk": 30},
      {"tag": "卡洛斯", "atk": 8},
      {"tag": "邪惡組織", "atk": 8},
      {"tag": "機械愛好者", "atk": 9},
      {"tag": "過去的朋友", "atk": 9}
    ],
    "stats": {
      "hp": [
        130,
        221,
        308,
        649,
        721,
        793,
        1009
      ],
      "atk": [
        18,
        58,
        97,
        251,
        283,
        315,
        411
      ],
      "def": [
        13,
        28,
        43,
        98,
        110,
        122,
        158
      ],
      "spa": [
        24,
        75,
        123,
        310,
        350,
        390,
        510
      ],
      "spd": [
        13,
        28,
        43,
        98,
        110,
        122,
        158
      ],
      "spe": [
        20,
        59,
        95,
        238,
        270,
        302,
        398
      ]
    },
    "moves": [
      {
        "id": 613,
        "name": "死亡之翼",
        "desc": "給予對手的傷害越多，自己的ＨＰ就回復得越多。１次的ＨＰ回復量，最高約為自己最大ＨＰ的５０％。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 146,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "「給予對手的傷害越多，自己的ＨＰ就回復得越多」依傷害回復ＨＰ不影響輸出，未模擬。"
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
        "id": 11960,
        "name": "破壞世界！",
        "desc": "幫自己增加２條招式計量槽。自己發動拍組招式所需的行動數會減少１次。提高自己的擊中要害率２階段。降低自己的防禦和特防１階段。",
        "group": "trainer",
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
            "n": 2
          },
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2
          },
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
    ],
    "sync": {
      "id": 79500,
      "name": "革新醜惡世界之死亡之翼",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "flying",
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
        "id": 11010601,
        "name": "拍組招式後ＨＰ中回復１",
        "desc": "使出拍組招式後，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "healMaxHp",
                "percent": 20
              }
            ]
          }
        ]
      },
      {
        "id": 17041601,
        "name": "無傷上場時附帶回復",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。",
        "notes": "附帶回復狀態（持續回復 HP）：引擎沒有這個狀態，未編碼。"
      },
      {
        "id": 13014305,
        "name": "惡屬性威力提升５",
        "desc": "提高自己的惡屬性招式威力。",
        "power": [
          {
            "scope": "move",
            "type": "dark",
            "value": 0.5
          }
        ],
        "notes": "等級 5 → +50%（官方效果資料 13014305），只算寶可夢招式。"
      }
    ],
    "saPassive": {
      "id": 32014401,
      "name": "流淚的掠奪者",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。提高我方全體拍組的飛行屬性招式威力。提高我方全體拍組的惡屬性招式威力。",
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "type": "flying",
          "value": 0.2
        },
        {
          "scope": "move",
          "who": "allies",
          "type": "dark",
          "value": 0.2
        }
      ],
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "syncCd",
              "n": -2
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010102 首次上場時計數加速２、17074902 惡屬性威力↑Ｇ２、17075002 飛行屬性威力↑Ｇ２。威力 +20% 依官方效果資料，範圍依說明只算寶可夢招式，不含拍組招式，是推測。"
    },
    "grid": [
      {
        "cell": 1019600000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019600001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019600002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019600003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019600004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019600005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019600006,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019600007,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019600008,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019600009,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019600010,
        "x": 2, "y": 2, "z": -4,
        "name": "死亡之翼：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 613,
        "value": 2
      },
      {
        "cell": 1019600011,
        "x": 3, "y": 2, "z": -5,
        "name": "死亡之翼：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 613,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 613,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019600012,
        "x": 1, "y": 3, "z": -4,
        "name": "死亡之翼：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 613,
        "value": 3
      },
      {
        "cell": 1019600013,
        "x": 2, "y": 3, "z": -5,
        "name": "死亡之翼：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 613,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 613,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019600014,
        "x": 3, "y": 3, "z": -6,
        "name": "死亡之翼：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 613,
        "value": 3
      },
      {
        "cell": 1019600015,
        "x": 1, "y": 4, "z": -5,
        "name": "威力隨ＨＰ提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13011002,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "byOwnHp": true
            }
          ],
          "notes": "「自己所剩ＨＰ的比例越高，招式的威力就提高得越多」：HP 全滿時 +10%（等級 ２ × 5%），HP 超過 50% 加一半，34%～50% 加四分之一，不到 34% 不加。依據：Bulbapedia（HP Advantage）、brybry-pokemas-enhancer 和 PoMaTools 一致；官方效果資料 13011002 三段是 +10%／+5%／+3%。只加寶可夢招式（含同步招式）。"
        },
        "encoded": true,
        "desc": "自己所剩ＨＰ的比例越高，招式的威力就提高得越多。"
      },
      {
        "cell": 1019600016,
        "x": 2, "y": 4, "z": -6,
        "name": "上場時擊中要害率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1019600017,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019600018,
        "x": -2, "y": -1, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019600019,
        "x": -3, "y": -1, "z": 4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019600020,
        "x": -1, "y": -2, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019600021,
        "x": -2, "y": -2, "z": 4,
        "name": "惡之波動：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 399,
        "value": 3
      },
      {
        "cell": 1019600022,
        "x": -3, "y": -2, "z": 5,
        "name": "惡之波動：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 399,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019600023,
        "x": -1, "y": -3, "z": 4,
        "name": "惡之波動：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 399,
        "value": 3
      },
      {
        "cell": 1019600024,
        "x": -2, "y": -3, "z": 5,
        "name": "惡之波動：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 399,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019600025,
        "x": -3, "y": -3, "z": 6,
        "name": "惡之波動：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 399,
        "value": 3
      },
      {
        "cell": 1019600026,
        "x": -1, "y": -4, "z": 5,
        "name": "惡之波動：妨害機率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": 22010201,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1019600027,
        "x": -2, "y": -4, "z": 6,
        "name": "對手畏縮時威力提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012502,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "targetFlinched"
            }
          ],
          "notes": "等級 2 → 招式威力 +20%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1019600028,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019600029,
        "x": 3, "y": -2, "z": -1,
        "name": "惡之波動：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 399,
        "value": 3
      },
      {
        "cell": 1019600030,
        "x": 2, "y": -2, "z": 0,
        "name": "破壞世界！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 11960,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11960,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11960,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率回復該招式的使用次數 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1019600031,
        "x": 1, "y": -2, "z": 1,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1019600032,
        "x": 3, "y": -3, "z": 0,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1019600033,
        "x": 2, "y": -3, "z": 1,
        "name": "惡之波動：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 399,
        "value": 3
      },
      {
        "cell": 1019600034,
        "x": 1, "y": -3, "z": 2,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1019600035,
        "x": 3, "y": -4, "z": 1,
        "name": "惡之波動：妨害機率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 399,
        "effect": {
          "id": 22010201,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1019600036,
        "x": 2, "y": -4, "z": 2,
        "name": "危機時解除能力下降至多一次４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "triggers": [
            {
              "on": "hpDrop",
              "if": { "k": "and", "of": ["pinch", "selfStatDown"] },
              "firstForTrigger": true,
              "do": [
                {
                  "op": "clearDrops",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "官方效果資料 18080204 除了危機和 50%，還要自己有被降低的能力，沒有的話不算用掉（18080209「至多一次９」沒有這個條件），所以用 hpDrop 加 firstForTrigger，不用 firstPinch。已經在危機中、再扣 HP 時也會判定是推測。沒抽中也算用掉是引擎的簡化：說明只寫「僅會發揮１次」，遊戲裡可能還會再抽。"
        },
        "encoded": true,
        "desc": "在陷入危機時，有５０％的機率會讓自己被降低的能力回到初始狀態。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1019600037,
        "x": -2, "y": 1, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019600038,
        "x": -3, "y": 2, "z": 1,
        "name": "死亡之翼：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 613,
        "value": 2
      },
      {
        "cell": 1019600039,
        "x": -2, "y": 2, "z": 0,
        "name": "特攻強化：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 19030,
        "effect": {
          "id": 13060202,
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
          "notes": "30% 機率回復該招式的使用次數 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1019600040,
        "x": -1, "y": 2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019600041,
        "x": -3, "y": 3, "z": 0,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1019600042,
        "x": -2, "y": 3, "z": -1,
        "name": "死亡之翼：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 613,
        "value": 3
      },
      {
        "cell": 1019600043,
        "x": -1, "y": 3, "z": -2,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1019600044,
        "x": -3, "y": 4, "z": -1,
        "name": "無傷時攻擊招式威力↓５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "在ＨＰ全滿時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1019600045,
        "x": -2, "y": 4, "z": -2,
        "name": "拍組招式後招式計量槽增加６",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12020206,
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
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己增加６條招式計量槽。"
      },
      {
        "cell": 1019600046,
        "x": 0, "y": 3, "z": -3,
        "name": "革新醜惡世界之死亡之翼：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 79500,
        "value": 25
      },
      {
        "cell": 1019600047,
        "x": 0, "y": -3, "z": 3,
        "name": "革新醜惡世界之死亡之翼：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 79500,
        "value": 25
      },
      {
        "cell": 1019600048,
        "x": 0, "y": 2, "z": -2,
        "name": "上場時特攻提升２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
        "cell": 1019600049,
        "x": 0, "y": 4, "z": -4,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1019600050,
        "x": -1, "y": 4, "z": -3,
        "name": "能力下降反轉",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18095201,
          "reverseStatDrop": true,
          "notes": "對手和自己的招式（例如破壞世界！）造成的能力降低，都由引擎的 reverseStatDrop 改成等量提高。"
        },
        "encoded": true,
        "desc": "當自己的能力降低時，不但不會降低反而等量提高該能力。"
      },
      {
        "cell": 1019600051,
        "x": 0, "y": -2, "z": 2,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1019600052,
        "x": 0, "y": -4, "z": 4,
        "name": "擊中要害時威力提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 13010603,
          "power": [
            {
              "scope": "all",
              "value": 0.3,
              "cond": "crit"
            }
          ],
          "notes": "等級 3 → +30%（官方效果資料 13010603）。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1019600053,
        "x": 1, "y": -4, "z": 3,
        "name": "依特攻升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "arcLucky13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "arcLucky13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ]
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "arcLucky17047302",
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
        ]
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "key": "arcLucky15014501",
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
        ]
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "死亡之翼「給予對手的傷害越多，自己的ＨＰ就回復得越多」依傷害回復ＨＰ不影響輸出，未模擬。",
      "惡之波動的畏縮機率 20% 照說明編碼；妨害機率提升１依官方效果資料成功率 ×２。",
      "破壞世界！自己降低防禦和特防照說明編碼；點了石盤「能力下降反轉」時改成等量提高。",
      "role／exRole／rarity 以 PoMaTools 為準（體系 strikeS、EX 體系 sprint、★5）；PoMaTools 標示有 EX 立繪，立繪不影響計算。",
      "石盤「威力隨ＨＰ提升２」依 Bulbapedia（HP Advantage）的規則編碼：HP 全滿 +10%，依剩餘 HP 分段遞減（官方效果資料 13011002 三段是 +10%／+5%／+3%）。",
      "石盤未編碼「無傷時攻擊招式威力↓５」：減輕受到的傷害，不影響輸出。",
      "被動「無傷上場時附帶回復」：還沒編碼。",
      "石盤未編碼「首次拍組招式後下次傷害防禦」：只影響受到的傷害，不影響輸出。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
