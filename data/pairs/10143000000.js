/* 拉姆達＆雙彈瓦斯 — 來源：brybry 遊戲資料表（trainerId 10143000000，2026-12-14 取得，首次推出 2023-09-06）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10143000000",
    "releaseDate": "2023-09-06",
    "name": "拉姆達＆雙彈瓦斯",
    "short": "拉姆達",
    "mon": "雙彈瓦斯",
    "type": "poison",
    "weak": "psychic",
    "role": "strikeS",
    "exRole": "support",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "毒",
      "城都",
      "邪惡組織"
    ],
    "themeSkills": [
      {
        "tag": "毒",
        "type": "poison",
        "atk": 30
      },
      {
        "tag": "城都",
        "atk": 8
      },
      {
        "tag": "邪惡組織",
        "atk": 8
      }
    ],
    "stats": {
      "hp": [
        96,
        168,
        237,
        512,
        572,
        632,
        812
      ],
      "atk": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
      ],
      "def": [
        11,
        29,
        47,
        113,
        125,
        137,
        173
      ],
      "spa": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
      ],
      "spd": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spe": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ]
    },
    "moves": [
      {
        "id": 499,
        "name": "清除之煙",
        "desc": "攻擊必定會命中。讓對手提高的能力回到初始狀態。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 63,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "onHit": [
          {
            "op": "resetRaises",
            "who": "target"
          }
        ],
        "notes": "Move 標籤 SureHit：攻擊必定會命中（引擎本來就當作命中）。「讓對手提高的能力回到初始狀態」：resetRaises，放在 onHit（說明沒有「後攻擊」，當作打中之後）。"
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
        "notes": "Move 表 user 是寶可夢、計量槽消耗 0，歸類為道具（group item），綁在它上面的石盤用 afterTrainer。",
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
        "id": 188,
        "name": "污泥炸彈",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 92,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "poison",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 11430,
        "name": "呵呵呵",
        "desc": "提高自己的防禦２階段。提高自己的擊中要害率３階段。讓自己變成下次效果絕佳威力提升狀態。讓自己變成挺住狀態。",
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
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "seNext",
            "who": "self"
          }
        ],
        "notes": "「讓自己變成挺住狀態」只影響我方生存，未模擬。"
      }
    ],
    "sync": {
      "id": 100900,
      "name": "以假亂真之毒之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "poison",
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
        "id": 99013501,
        "name": "拉姆達的策略",
        "desc": "使出招式攻擊成功時，有３０％的機率會降低對手的特防１階段。使出招式攻擊成功時，有３０％的機率會讓對手陷入畏縮狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1,
                "chance": 0.3
              },
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "flinch",
                "chance": 0.3
              }
            ]
          }
        ]
      },
      {
        "id": 99010501,
        "name": "傷害貫通攻擊",
        "desc": "攻擊時將會發揮下列所有效果。無視對手可減輕傷害的被動技能。無視對手可避免被攻擊擊中要害的被動技能。無視對手的挺住狀態。",
        "ignoreFoePassiveDR": true,
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR 表示：引擎裡對手的減傷被動只有道館夏伯第 3 輪起的「晴天時攻擊招式威力↓５」，這組拍組的寶可夢招式不受它影響。對手場地的減輕物理／特殊傷害是場地效果、不是被動，照算。對手避免被擊中要害的被動、挺住狀態引擎不模擬，這兩部分未編碼。"
      },
      {
        "id": 14010101,
        "name": "瀕死時爆炸",
        "desc": "陷入瀕死狀態前會使出大爆炸。",
        "notes": "大爆炸（遊戲表 Move 153：一般屬性物理、威力 350、打全體）照一般招式計算，吃得到招式等級、能力階段和下次物理招式威力增強；這些細節遊戲資料沒有寫，是推測。",
        "triggers": [
          {
            "on": "beforeFaint",
            "do": [
              {
                "op": "explosion"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1014300000,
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
        "cell": 1014300001,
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
        "cell": 1014300002,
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
        "cell": 1014300003,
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
        "cell": 1014300004,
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
        "cell": 1014300005,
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
        "cell": 1014300006,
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
        "cell": 1014300007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1014300008,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "moveId": 188,
        "kind": "power",
        "value": 3,
        "name": "污泥炸彈：威力+3"
      },
      {
        "cell": 1014300009,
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
        "cell": 1014300010,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "moveId": 188,
        "kind": "power",
        "value": 3,
        "name": "污泥炸彈：威力+3"
      },
      {
        "cell": 1014300011,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "passive",
        "moveId": 188,
        "name": "污泥炸彈：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 188,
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
        "cell": 1014300012,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "moveId": 188,
        "kind": "power",
        "value": 3,
        "name": "污泥炸彈：威力+3"
      },
      {
        "cell": 1014300013,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "異常機率提升１",
        "effect": {
          "statusChanceMultiplier": 2,
          "statusFamily": "abnormal",
          "notes": "異常機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：污泥炸彈的中毒 30% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1014300014,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1014300015,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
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
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1014300016,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時特攻提升２",
        "effect": {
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
        "cell": 1014300017,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1014300018,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1014300019,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1014300020,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1014300021,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "moveId": 499,
        "kind": "power",
        "value": 4,
        "name": "清除之煙：威力+4"
      },
      {
        "cell": 1014300022,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "moveId": 499,
        "kind": "power",
        "value": 4,
        "name": "清除之煙：威力+4"
      },
      {
        "cell": 1014300023,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "moveId": 499,
        "kind": "power",
        "value": 4,
        "name": "清除之煙：威力+4"
      },
      {
        "cell": 1014300024,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 499,
        "name": "清除之煙：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 499,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 499,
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
        "cell": 1014300025,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "地面屬性防守",
        "effect": {
          "notes": "可減輕受到地面屬性招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到地面屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1014300026,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 499,
        "name": "清除之煙：攻擊時特防下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 499,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1014300027,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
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
        "cell": 1014300028,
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
        "cell": 1014300029,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "moveId": 499,
        "kind": "power",
        "value": 4,
        "name": "清除之煙：威力+4"
      },
      {
        "cell": 1014300030,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "moveId": 499,
        "kind": "power",
        "value": 4,
        "name": "清除之煙：威力+4"
      },
      {
        "cell": 1014300031,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1014300032,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11430,
        "name": "呵呵呵：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11430,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11430,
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
        "cell": 1014300033,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 499,
        "name": "清除之煙：招式後招式計量槽增加４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 499,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1014300034,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "moveId": 100900,
        "kind": "power",
        "value": 25,
        "name": "以假亂真之毒之光線：威力+25"
      },
      {
        "cell": 1014300035,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手能力非提升時拍組招式↑５",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "targetNotRaised"
            }
          ],
          "notes": "等級 5 → 拍組招式 +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
        },
        "encoded": true,
        "desc": "當對手沒有處於提高狀態的能力時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1014300036,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊能力非提升的對手時下次不消耗計量槽４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "targetNotRaised",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
        },
        "encoded": true,
        "desc": "當對手沒有處於提高狀態的能力且使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1014300037,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1014300038,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1014300039,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "passive",
        "moveId": 19030,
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
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014300040,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "moveId": 188,
        "kind": "power",
        "value": 3,
        "name": "污泥炸彈：威力+3"
      },
      {
        "cell": 1014300041,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 188,
        "kind": "power",
        "value": 3,
        "name": "污泥炸彈：威力+3"
      },
      {
        "cell": 1014300042,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手中毒時拍組招式↑３",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1014300043,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "moveId": 100900,
        "kind": "power",
        "value": 25,
        "name": "以假亂真之毒之光線：威力+25"
      },
      {
        "cell": 1014300044,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊中毒中的對手時能力下降２階段９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "poison"
              },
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
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。"
      },
      {
        "cell": 1014300045,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19030,
        "name": "特攻強化：招式後賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19030,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1014300046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "moveId": 100900,
        "kind": "power",
        "value": 25,
        "name": "以假亂真之毒之光線：威力+25"
      },
      {
        "cell": 1014300047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "moveId": 100900,
        "kind": "power",
        "value": 25,
        "name": "以假亂真之毒之光線：威力+25"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000446，PotentialLot 707004，三選一之一）。等級 5 → 寶可夢招式效果絕佳時威力 +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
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
                "who": "self",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000446，PotentialLot 707004，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 攻擊型（特殊）、EX體系 輔助型（PoMaTools meta.role 1、exRole 2）。首次推出日期 2023-09-06 取自 PoMaTools 的 _startDate（1693980000000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "「傷害貫通攻擊」用 ignoreFoePassiveDR：不受道館夏伯「晴天時攻擊招式威力↓５」影響；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。",
      "「特攻強化」是 group item 的寶可夢招式（計量槽消耗 0），綁在它上面的石盤用 afterTrainer 觸發；「呵呵呵」的「挺住狀態」未模擬。",
      "拉姆達的策略的兩項 30％ 效果（降低特防、畏縮）依「有機率的追加效果」設定（預設當作沒發生）。",
      "「依特攻升幅威力提升」遊戲資料沒有倍率數字，依引擎對這類格子既有的估算：招式威力每階 +5%（最多 +30%）。「對手中毒時拍組招式↑３」依通用規則：階級 × 10%（+30%）。",
      "「對手能力非提升時拍組招式↑５」「攻擊能力非提升的對手時下次不消耗計量槽」用條件 targetNotRaised 表示（目標現在沒有任何一項能力階級是正的），拍組招式 +50% 依通用規則（等級 × 10%）；「攻擊中毒中的對手時能力下降」降低的是隨機一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "拍組招式威力 250 為 Move 表等級 1 的原始值。",
      "沒有綁在招式上的「異常機率提升」「妨害機率提升」格子依「等級＋1」約定編碼，套用到所有寶可夢招式對應種類的追加效果，是推測。",
      "石盤未編碼的格子另有：只影響我方受傷、HP 回復、挺住或條件引擎無法判斷的效果，皆不影響輸出或引擎沒有對應效果。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得一種（三選一的塔專用餅乾）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
