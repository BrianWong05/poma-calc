/* 小光（2021春季）＆霜奶仙 — 來源：brybry 遊戲資料表（trainerId 10116400000，2026-12-14 取得，首次推出 2021-02-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10116400000",
    "releaseDate": "2021-02-01",
    "name": "小光（2021春季）＆霜奶仙",
    "short": "小光（2021春季）",
    "mon": "霜奶仙",
    "type": "fairy",
    "weak": "steel",
    "role": "tech",
    "exRole": "sprint",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "妖精",
      "神奧",
      "季節服裝",
      "甜點愛好者",
      "烹飪"
    ],
    "themeSkills": [
      {
        "tag": "妖精",
        "type": "fairy",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "神奧",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "甜點愛好者",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "烹飪",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        124,
        196,
        265,
        540,
        600,
        660,
        840
      ],
      "atk": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        10,
        34,
        55,
        143,
        163,
        183,
        243
      ],
      "spa": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
      ],
      "spd": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spe": [
        15,
        52,
        88,
        231,
        259,
        287,
        371
      ]
    },
    "moves": [
      {
        "id": 605,
        "name": "魔法閃耀",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 50,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 204,
        "name": "撒嬌",
        "desc": "降低對手的攻擊２階段。",
        "group": "move",
        "type": "fairy",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -2
          }
        ]
      },
      {
        "id": 313,
        "name": "假哭",
        "desc": "降低對手的特防２階段。",
        "group": "move",
        "type": "dark",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          }
        ]
      },
      {
        "id": 11164,
        "name": "甜蜜聲援！",
        "desc": "提高我方的攻擊和特攻２階段。讓我方變成附帶回復狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 2
          }
        ],
        "notes": "「讓我方變成附帶回復狀態」是持續回復 HP，引擎沒有這個狀態，未編碼。"
      }
    ],
    "sync": {
      "id": 83000,
      "name": "香甜鬆軟之妖精光線",
      "desc": "對手的能力降低得越多，威力就越大。",
      "group": "sync",
      "type": "fairy",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "enemy",
      "notes": "「對手的能力降低得越多，威力就越大」遊戲資料沒有倍率數字，依 Pasionavi 和 ScipocketEX，目標能力降幅合計每階 +120% ÷ 18，18 階達到 ×2.2。"
    },
    "max": null,
    "passives": [
      {
        "id": 18091704,
        "name": "寶可夢招式下降Ｇ４",
        "desc": "在寶可夢使出招式降低對手的能力時，有５０％的機率會讓降低能力的對象變成對手全體拍組。",
        "notes": "「在寶可夢使出招式降低對手的能力時，有 50% 的機率讓降低能力的對象變成對手全體拍組」：引擎只模擬招式命中的那個對手，沒有「把能力下降擴及全體」的效果（沿用其他拍組對同類被動「寶可夢招式下降Ｇ」的作法），未模擬。"
      },
      {
        "id": 13014201,
        "name": "依對手能力降幅威力↑",
        "desc": "對手的能力降低得越多，自己的招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "perTotalStage": 0.025714285714285717,
            "cap": 1.08,
            "target": "enemy"
          }
        ],
        "notes": "「對手的能力降低得越多，自己的招式的威力就提高得越多」遊戲資料沒有倍率數字。依 Pasionavi，對手七項能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）的降幅合計，每階 +108% ÷ 42，最多 +108%；上升的不算。PoMaTools 同一個被動的表是每階 2.6%（捨去小數）、最多 +110%，最多差 1 個百分點。"
      },
      {
        "id": 17011101,
        "name": "睡眠無效Ｇ",
        "desc": "我方全體拍組不會陷入睡眠狀態。",
        "teamImmune": ["sleep"]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011640000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011640001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011640002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011640003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011640004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011640005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011640006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011640007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011640008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011640009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011640010,
        "x": 2, "y": 2, "z": -4,
        "energy": 6,
        "orbs": 72,
        "name": "魔法閃耀：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 605,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 605,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011640011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "魔法閃耀：威力+3",
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1011640012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "魔法閃耀：威力+3",
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1011640013,
        "x": 2, "y": 3, "z": -5,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "魔法閃耀：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 605,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 605,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011640014,
        "x": 1, "y": 4, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "防禦+20",
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1011640015,
        "x": 3, "y": 3, "z": -6,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "魔法閃耀：威力+3",
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1011640016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手攻擊降幅威力↑",
        "kind": "passive",
        "effect": {
          "id": 13014101,
          "power": [
            {
              "scope": "move",
              "stat": "atk",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "每降低 1 階對手攻擊，招式威力 +5%，最多 +30%（引擎對這類被動的既有編碼，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "對手的攻擊降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1011640017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011640018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011640019,
        "x": -2, "y": 0, "z": 2,
        "energy": 6,
        "orbs": 72,
        "name": "撒嬌：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 204,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011640020,
        "x": -3, "y": 0, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1011640021,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011640022,
        "x": -2, "y": -1, "z": 3,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "撒嬌：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 204,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011640023,
        "x": -3, "y": -1, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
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
        "cell": 1011640024,
        "x": -1, "y": -2, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "魔法閃耀：寶可夢出招後要害率↑１",
        "kind": "passive",
        "moveId": 605,
        "effect": {
          "id": 18043601,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 605,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率提高自己的擊中要害率 1 階段，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有２０％的機率會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1011640025,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "魔法閃耀：寶可夢出招後特攻↑２",
        "kind": "passive",
        "moveId": 605,
        "effect": {
          "id": 18042902,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 605,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率提高自己的特攻 1 階段，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會提高自己的特攻１階段。"
      },
      {
        "cell": 1011640026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011640027,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011640028,
        "x": 2, "y": -2, "z": 0,
        "energy": 6,
        "orbs": 72,
        "name": "假哭：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 313,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 313,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011640029,
        "x": 1, "y": -2, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "特攻下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1011640030,
        "x": 3, "y": -3, "z": 0,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011640031,
        "x": 2, "y": -3, "z": 1,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "假哭：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 313,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 313,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011640032,
        "x": 1, "y": -3, "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1011640033,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "被攻擊時防禦提升３",
        "kind": "passive",
        "effect": {
          "id": 18043203,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有４０％的機率會提高自己的防禦１階段。"
      },
      {
        "cell": 1011640034,
        "x": 2, "y": -4, "z": 2,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "上場時閃避率下降Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18050801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "eva",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的閃避率１階段。"
      },
      {
        "cell": 1011640035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011640036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011640037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011640038,
        "x": -3, "y": 4, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011640039,
        "x": -2, "y": 4, "z": -2,
        "energy": 6,
        "orbs": 72,
        "name": "甜蜜聲援！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11164,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11164,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11164,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011640040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "魔法閃耀：威力+3",
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1011640041,
        "x": -1, "y": 4, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "魔法閃耀：威力+3",
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1011640042,
        "x": -2, "y": 5, "z": -3,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "甜蜜聲援！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11164,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11164,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11164,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011640043,
        "x": -3, "y": 6, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "首次危機時ＨＰ回復４",
        "kind": "passive",
        "effect": {
          "id": 11010104,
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
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1011640044,
        "x": -1, "y": 5, "z": -4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1011640045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時招式計量槽增加３",
        "kind": "passive",
        "effect": {
          "id": 12020403,
          "triggers": [
            {
              "on": "hitByMove",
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
        "desc": "受到招式攻擊時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011640046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "香甜鬆軟之妖精光線：威力+25",
        "kind": "power",
        "moveId": 83000,
        "value": 25
      },
      {
        "cell": 1011640047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "香甜鬆軟之妖精光線：威力+25",
        "kind": "power",
        "moveId": 83000,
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
        ]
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
        ]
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
                "n": 5,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ]
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 技術型（Trainer.role 3）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 衝刺型（sprint）取自 PoMaTools（meta.exRole 4，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2021-02-01 取自 PoMaTools 的 _startDate（1612159200000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null。",
      "「甜蜜聲援！」是訓練家招式，不耗計量槽（gauge 0），使用次數 2 次，對象是我方一位；石盤上掛在它身上的「招式後招式次數回復２」依規則用 afterTrainer 加 moveId。「讓我方變成附帶回復狀態」未模擬。",
      "沒有模擬的被動：寶可夢招式下降Ｇ（把能力下降擴及對手全體）、無傷上場時附帶回復。",
      "「招式後招式計量槽增加２」30%、「招式後招式次數回復２」30%、「寶可夢出招後要害率↑１」20%、「寶可夢出招後特攻↑２」30% 都依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "「依對手攻擊降幅威力↑」每階 5%、最多 30% 沿用其他拍組檔對同類被動的寫法，遊戲表沒有直接給倍率。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000290，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
