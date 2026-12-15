/* 美月＆月亮伊布 — 來源：brybry 遊戲資料表（trainerId 10123000001，2026-12-14 取得，首次推出 2023-11-21）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10123000001",
    "releaseDate": "2023-11-21",
    "name": "美月＆月亮伊布",
    "short": "美月（月亮伊布）",
    "mon": "月亮伊布",
    "type": "dark",
    "weak": "fighting",
    "role": "tech",
    "exRole": "support",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "惡",
      "阿羅拉",
      "主角",
      "愛好自然之人",
      "阿羅拉的冒險"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "hp": 24,
        "type": "dark",
        "atk": 24
      },
      {
        "tag": "阿羅拉",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "愛好自然之人",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "阿羅拉的冒險",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        96,
        174,
        249,
        546,
        610,
        674,
        866
      ],
      "atk": [
        16,
        71,
        122,
        331,
        375,
        419,
        551
      ],
      "def": [
        16,
        40,
        61,
        149,
        165,
        181,
        229
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        17,
        41,
        62,
        150,
        170,
        190,
        250
      ],
      "spe": [
        10,
        49,
        85,
        228,
        260,
        292,
        388
      ]
    },
    "moves": [
      {
        "id": 44,
        "name": "咬住",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 42,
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
        "id": 236,
        "name": "月光",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的５０％。當天氣為日照強烈時，回復約６０％。當天氣為下雨、冰雹或沙暴時，回復約４０％。",
        "group": "move",
        "type": "fairy",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "healMaxHp",
            "percent": 50,
            "if": "noWeather"
          },
          {
            "op": "healMaxHp",
            "percent": 60,
            "if": {
              "k": "sunny"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "weather",
              "key": "rain"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "weather",
              "key": "hail"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ]
      },
      {
        "id": 242,
        "name": "咬碎",
        "desc": "有２０％的機率會降低對手的防禦１階段。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 0.2
          }
        ]
      },
      {
        "id": 11239,
        "name": "活力充沛！",
        "desc": "提高自己的攻擊２階段。提高我方全體拍組的特防２階段。",
        "group": "trainer",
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
            "who": "self",
            "stat": "atk",
            "n": 2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 51602,
      "name": "在夜空中飄浮之黑洞吞噬萬物滅",
      "desc": "對手的防禦降低得越多，威力就越大。",
      "group": "sync",
      "type": "dark",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "def"
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 19025901,
        "name": "拍組招式後變成惡顏領域",
        "desc": "使出拍組招式後，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "zone",
                "type": "dark",
                "ex": false
              }
            ]
          }
        ]
      },
      {
        "id": 21010301,
        "name": "惡顏領域時擊中要害無效Ｇ",
        "desc": "當領域為惡顏領域時，對手的攻擊不會擊中我方全體拍組的要害。",
        "notes": "當領域為惡顏領域時對手的攻擊不會擊中我方全體拍組的要害：只影響我方受到的傷害，不影響輸出，未編碼。"
      },
      {
        "id": 18110909,
        "name": "對手中寶可夢招式及拍組招式後防禦下降２階段９",
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的防禦２階段。在使出以對手為對象的拍組招式後，會降低對手的防禦２階段。",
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
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -2
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1012300100,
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
        "cell": 1012300101,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1012300102,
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
        "cell": 1012300103,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1012300104,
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
        "cell": 1012300105,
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
        "cell": 1012300106,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1012300107,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1012300108,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1012300109,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1012300110,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "passive",
        "name": "畏縮無效",
        "effect": {
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1012300111,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "moveId": 44,
        "kind": "power",
        "value": 3,
        "name": "咬住：威力+3"
      },
      {
        "cell": 1012300112,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "moveId": 44,
        "kind": "power",
        "value": 3,
        "name": "咬住：威力+3"
      },
      {
        "cell": 1012300113,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 236,
        "kind": "passive",
        "name": "月光：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 236,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012300114,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 236,
        "kind": "passive",
        "name": "月光：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 236,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 236,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012300115,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次拍組招式後挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1012300116,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "moveId": 236,
        "kind": "passive",
        "name": "月光：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1012300117,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1012300118,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "moveId": 242,
        "kind": "power",
        "value": 3,
        "name": "咬碎：威力+3"
      },
      {
        "cell": 1012300119,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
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
        "cell": 1012300120,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "惡顏領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為惡顏領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1012300121,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "moveId": 242,
        "kind": "power",
        "value": 3,
        "name": "咬碎：威力+3"
      },
      {
        "cell": 1012300122,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "moveId": 11239,
        "kind": "passive",
        "name": "活力充沛！：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11239,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11239,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012300123,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "惡顏領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "dark"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1012300124,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "moveId": 11239,
        "kind": "passive",
        "name": "活力充沛！：招式後要害率提升１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11239,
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
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1012300125,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手中寶可夢招式及拍組招式後特攻下降２階段９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -2
                }
              ]
            },
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的特攻２階段。在使出以對手為對象的拍組招式後，會降低對手的特攻２階段。"
      },
      {
        "cell": 1012300126,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1012300127,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1012300128,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "moveId": 242,
        "kind": "power",
        "value": 3,
        "name": "咬碎：威力+3"
      },
      {
        "cell": 1012300129,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "moveId": 242,
        "kind": "power",
        "value": 3,
        "name": "咬碎：威力+3"
      },
      {
        "cell": 1012300130,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 242,
        "kind": "power",
        "value": 3,
        "name": "咬碎：威力+3"
      },
      {
        "cell": 1012300131,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "moveId": 242,
        "kind": "passive",
        "name": "咬碎：下降機率提升１",
        "effect": {
          "id": 22010301,
          "statDropChanceMultiplier": 2,
          "notes": "下降機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。只提高咬碎本身的追加效果：咬碎的防禦−1 20% → 40%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1012300132,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 3,
        "moveId": 242,
        "kind": "passive",
        "name": "咬碎：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 242,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012300133,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1012300134,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手防禦降幅威力↑",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "def",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1012300135,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1012300136,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1012300137,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1012300138,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1012300139,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "moveId": 44,
        "kind": "power",
        "value": 3,
        "name": "咬住：威力+3"
      },
      {
        "cell": 1012300140,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "moveId": 44,
        "kind": "power",
        "value": 3,
        "name": "咬住：威力+3"
      },
      {
        "cell": 1012300141,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "moveId": 44,
        "kind": "power",
        "value": 3,
        "name": "咬住：威力+3"
      },
      {
        "cell": 1012300142,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 44,
        "kind": "passive",
        "name": "咬住：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 44,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012300143,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時閃避率提升２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的閃避率２階段。"
      },
      {
        "cell": 1012300144,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "moveId": 44,
        "kind": "passive",
        "name": "咬住：妨害機率提升１",
        "effect": {
          "moveId": 44,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "資料表未提供倍率，沿用本專案「階級＋1」的推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1012300145,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手防禦降幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "def",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1012300146,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "moveId": 51602,
        "kind": "power",
        "value": 25,
        "name": "在夜空中飄浮之黑洞吞噬萬物滅：威力+25"
      },
      {
        "cell": 1012300147,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "moveId": 51602,
        "kind": "power",
        "value": 25,
        "name": "在夜空中飄浮之黑洞吞噬萬物滅：威力+25"
      },
      {
        "cell": 1012300148,
        "energy": 0,
        "orbs": 5,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 20,
        "name": "防禦+20"
      },
      {
        "cell": 1012300149,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時能力下降９",
        "effect": {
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
        "cell": 1012300150,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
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
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1012300151,
        "energy": 0,
        "orbs": 5,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 20,
        "name": "特防+20"
      },
      {
        "cell": 1012300152,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時物理／特殊增強Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 2
                },
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1012300153,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時變成惡顏領域",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "zone",
                  "type": "dark",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）"
      }
    ],
    "luckyExclusive": [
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
        "notes": "塔專用潛能餅乾１（itemId 540000000459，PotentialLot 707006，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000459，PotentialLot 707006，三選一之一）。"
      },
      {
        "key": "ex17091001",
        "id": 17091001,
        "name": "首次拍組招式後惡屬性抵抗↓Ｇ１",
        "desc": "首次使出拍組招式時，會降低對手全體拍組的惡屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "dark",
                "n": -1
              }
            ]
          }
        ],
        "notes": "拍組專用潛能餅乾（itemId 540000000613，PotentialLot 710008）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 技術型、EX體系 輔助型（PoMaTools meta.role／exRole）。首次推出日期 2023-11-21 取自 PoMaTools 的 _startDate（1700546400000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "在夜空中飄浮之黑洞吞噬萬物滅「對手的防禦降低得越多，威力就越大」依引擎既有的 powerByTargetDrops 計算（降滿 6 階 ×2）。",
      "活力充沛！的「提高自己的攻擊２階段」「提高我方全體拍組的特防２階段」用官方文本的字面對象：自己＝使用此招的拍組，全體＝我方全體拍組。",
      "「依對手防禦降幅」等格子與被動的每階加成，遊戲資料沒有倍率數字，依引擎對這類格子既有的估算：招式威力每階 +5%（最多 +30%）、拍組招式威力每階 +16.7%（最多 +100%）。",
      "「咬住：妨害機率提升１」依本專案既有約定：倍率 = 等級 + 1（×2），咬住的畏縮機率 30% 變成 60%。咬碎「下降機率提升１」同樣依約定編成 ×２（20% → 40%），是推測。",
      "「惡顏領域時擊中要害無效Ｇ」只影響我方受到的傷害；石盤未編碼的格子：惡顏領域時回復 HP、首次拍組招式後挺住、回復量增加，皆不影響輸出或引擎沒有對應效果。石盤「攻擊時能力下降９」（隨機降低對手一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得兩種（三選一的塔專用餅乾，PotentialLot 707006；拍組專用餅乾，PotentialLot 710008）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
