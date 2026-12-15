/* 小陽＆太陽伊布 — 來源：brybry 遊戲資料表（trainerId 10122000001，2026-12-14 取得，首次推出 2023-11-21）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10122000001",
    "releaseDate": "2023-11-21",
    "name": "小陽＆太陽伊布",
    "short": "小陽（太陽伊布）",
    "mon": "太陽伊布",
    "type": "psychic",
    "weak": "bug",
    "role": "tech",
    "exRole": "support",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "超能力",
      "阿羅拉",
      "主角",
      "愛好自然之人",
      "阿羅拉的冒險"
    ],
    "themeSkills": [
      {
        "tag": "超能力",
        "hp": 24,
        "type": "psychic",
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
        97,
        172,
        244,
        530,
        590,
        650,
        830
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
        14,
        36,
        57,
        134,
        150,
        166,
        214
      ],
      "spa": [
        16,
        71,
        122,
        331,
        375,
        419,
        551
      ],
      "spd": [
        15,
        38,
        59,
        147,
        163,
        179,
        227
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
        "id": 93,
        "name": "念力",
        "desc": "有１０％的機率會讓對手陷入混亂狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 18,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 234,
        "name": "晨光",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的５０％。當天氣為日照強烈時，回復約６０％。當天氣為下雨、冰雹或沙暴時，回復約４０％。",
        "group": "move",
        "type": "normal",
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
        "id": 94,
        "name": "精神強念",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.1
          }
        ]
      },
      {
        "id": 11229,
        "name": "好神奇的力量！",
        "desc": "提高自己的特攻２階段。提高我方全體拍組的擊中要害率１階段。",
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
            "stat": "spa",
            "n": 2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 1,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 51102,
      "name": "在高空中閃耀之至高精神破壞波",
      "desc": "對手的特防降低得越多，威力就越大。",
      "group": "sync",
      "type": "psychic",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "spd"
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 19024901,
        "name": "拍組招式後變成精神場地",
        "desc": "使出拍組招式後，會將場地變成精神場地。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "terrain",
                "type": "psychic",
                "ex": false
              }
            ]
          }
        ]
      },
      {
        "id": 17013201,
        "name": "精神場地時異常狀態妨害無效Ｇ",
        "desc": "當場地為精神場地時，我方全體拍組不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。",
        "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"],
        "immuneIf": { "k": "terrain", "type": "psychic" }
      },
      {
        "id": 18111209,
        "name": "對手中寶可夢招式及拍組招式後特防下降２階段９",
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的特防２階段。在使出以對手為對象的拍組招式後，會降低對手的特防２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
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
                "stat": "spd",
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
        "cell": 1012200100,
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
        "cell": 1012200101,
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
        "cell": 1012200102,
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
        "cell": 1012200103,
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
        "cell": 1012200104,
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
        "cell": 1012200105,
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
        "cell": 1012200106,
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
        "cell": 1012200107,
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
        "cell": 1012200108,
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
        "cell": 1012200109,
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
        "cell": 1012200110,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "moveId": 93,
        "kind": "power",
        "value": 4,
        "name": "念力：威力+4"
      },
      {
        "cell": 1012200111,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "moveId": 93,
        "kind": "power",
        "value": 4,
        "name": "念力：威力+4"
      },
      {
        "cell": 1012200112,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "moveId": 93,
        "kind": "power",
        "value": 4,
        "name": "念力：威力+4"
      },
      {
        "cell": 1012200113,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 93,
        "kind": "passive",
        "name": "念力：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 93,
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
        "cell": 1012200114,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 93,
        "kind": "passive",
        "name": "念力：妨害機率提升９",
        "effect": {
          "moveId": 93,
          "statusChanceMultiplier": 10,
          "statusFamily": "interference",
          "notes": "資料表未提供倍率，沿用本專案「階級＋1」的推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1012200115,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "混亂中的對手攻擊自身的機率↑５",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "增加對手因陷入混亂狀態而攻擊自身的機率。"
      },
      {
        "cell": 1012200116,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手特防降幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spd",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1012200117,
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
        "cell": 1012200118,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1012200119,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "moveId": 94,
        "kind": "power",
        "value": 3,
        "name": "精神強念：威力+3"
      },
      {
        "cell": 1012200120,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "moveId": 94,
        "kind": "power",
        "value": 3,
        "name": "精神強念：威力+3"
      },
      {
        "cell": 1012200121,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "moveId": 94,
        "kind": "power",
        "value": 3,
        "name": "精神強念：威力+3"
      },
      {
        "cell": 1012200122,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "moveId": 94,
        "kind": "passive",
        "name": "精神強念：下降機率提升２",
        "effect": {
          "id": 22010302,
          "statDropChanceMultiplier": 3,
          "notes": "下降機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３），這是推測。只提高精神強念本身的追加效果：精神強念的特防−1 10% → 30%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1012200123,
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
        "cell": 1012200124,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "moveId": 94,
        "kind": "passive",
        "name": "精神強念：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 94,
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
        "cell": 1012200125,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手特防降幅威力↑",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spd",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1012200126,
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
        "cell": 1012200127,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "moveId": 94,
        "kind": "power",
        "value": 3,
        "name": "精神強念：威力+3"
      },
      {
        "cell": 1012200128,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "passive",
        "name": "特防下降無效",
        "effect": {
          "statImmune": [
            "spd"
          ]
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1012200129,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "moveId": 94,
        "kind": "power",
        "value": 3,
        "name": "精神強念：威力+3"
      },
      {
        "cell": 1012200130,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "精神場地時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當場地為精神場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1012200131,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "moveId": 11229,
        "kind": "passive",
        "name": "好神奇的力量！：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11229,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11229,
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
        "cell": 1012200132,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 3,
        "moveId": 11229,
        "kind": "passive",
        "name": "好神奇的力量！：訓練家出招後防禦特防提升９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11229,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的防禦和特防１階段。"
      },
      {
        "cell": 1012200133,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "精神場地時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "psychic"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為精神場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1012200134,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手中寶可夢招式及拍組招式後攻擊下降２階段９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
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
                  "stat": "atk",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的攻擊２階段。在使出以對手為對象的拍組招式後，會降低對手的攻擊２階段。"
      },
      {
        "cell": 1012200135,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1012200136,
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
        "cell": 1012200137,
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
        "cell": 1012200138,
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
        "cell": 1012200139,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "passive",
        "name": "混亂無效",
        "effect": {
          "immune": [
            "confusion"
          ]
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1012200140,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "moveId": 93,
        "kind": "power",
        "value": 4,
        "name": "念力：威力+4"
      },
      {
        "cell": 1012200141,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "moveId": 93,
        "kind": "power",
        "value": 4,
        "name": "念力：威力+4"
      },
      {
        "cell": 1012200142,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 234,
        "kind": "passive",
        "name": "晨光：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 234,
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
        "cell": 1012200143,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 6,
        "z": -3,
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
        "cell": 1012200144,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "moveId": 234,
        "kind": "passive",
        "name": "晨光：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 234,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 234,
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
        "cell": 1012200145,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "moveId": 234,
        "kind": "passive",
        "name": "晨光：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1012200146,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "moveId": 51102,
        "kind": "power",
        "value": 25,
        "name": "在高空中閃耀之至高精神破壞波：威力+25"
      },
      {
        "cell": 1012200147,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "moveId": 51102,
        "kind": "power",
        "value": 25,
        "name": "在高空中閃耀之至高精神破壞波：威力+25"
      },
      {
        "cell": 1012200148,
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
        "cell": 1012200149,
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
        "cell": 1012200150,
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
        "cell": 1012200151,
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
        "cell": 1012200152,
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
        "cell": 1012200153,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時變成精神場地",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "terrain",
                  "type": "psychic",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會將場地變成精神場地。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000458，PotentialLot 707006，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000458，PotentialLot 707006，三選一之一）。"
      },
      {
        "key": "ex17090901",
        "id": 17090901,
        "name": "首次拍組招式後超能力屬性抵抗↓Ｇ１",
        "desc": "首次使出拍組招式時，會降低對手全體拍組的超能力屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "psychic",
                "n": -1
              }
            ]
          }
        ],
        "notes": "拍組專用潛能餅乾（itemId 540000000614，PotentialLot 710009）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 技術型、EX體系 輔助型（PoMaTools meta.role／exRole）。首次推出日期 2023-11-21 取自 PoMaTools 的 _startDate（1700546400000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "在高空中閃耀之至高精神破壞波「對手的特防降低得越多，威力就越大」依引擎既有的 powerByTargetDrops 計算（降滿 6 階 ×2）。",
      "好神奇的力量！的「提高自己的特攻２階段」「提高我方全體拍組的擊中要害率１階段」用官方文本的字面對象：自己＝使用此招的拍組，全體＝我方全體拍組。",
      "「依對手特防降幅」等格子與被動的每階加成，遊戲資料沒有倍率數字，依引擎對這類格子既有的估算：招式威力每階 +5%（最多 +30%）、拍組招式威力每階 +16.7%（最多 +100%）。",
      "「念力：妨害機率提升９」依本專案既有約定：倍率 = 等級 + 1（×10），念力的混亂機率 10% 因此變成 100%。精神強念「下降機率提升２」同樣依約定編成 ×３（10% → 30%），是推測。",
      "石盤未編碼的格子：混亂中的對手攻擊自身的機率提升、精神場地時回復 HP、首次拍組招式後挺住、回復量增加，皆不影響輸出或引擎沒有對應效果。石盤「攻擊時能力下降９」（隨機降低對手一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得兩種（三選一的塔專用餅乾，PotentialLot 707006；拍組專用餅乾，PotentialLot 710009）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
