/* 艾莉絲（2022秋季）＆四顎針龍 — 來源：brybry 遊戲資料表（trainerId 10092400000，2026-12-14 取得，首次推出 2022-10-17）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10092400000",
    "releaseDate": "2022-10-17",
    "name": "艾莉絲（2022秋季）＆四顎針龍",
    "short": "艾莉絲（2022秋季）",
    "mon": "四顎針龍",
    "type": "poison",
    "weak": "psychic",
    "role": "tech",
    "exRole": "field",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "毒",
      "合眾",
      "季節服裝",
      "雙馬尾",
      "漣漪鎮"
    ],
    "themeSkills": [
      {
        "tag": "毒",
        "type": "poison",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "合眾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "雙馬尾",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "漣漪鎮",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        90,
        162,
        231,
        506,
        566,
        626,
        806
      ],
      "atk": [
        13,
        39,
        63,
        162,
        182,
        202,
        262
      ],
      "def": [
        13,
        39,
        63,
        162,
        182,
        202,
        262
      ],
      "spa": [
        16,
        52,
        85,
        217,
        245,
        273,
        357
      ],
      "spd": [
        13,
        39,
        63,
        162,
        182,
        202,
        262
      ],
      "spe": [
        26,
        79,
        130,
        328,
        372,
        416,
        548
      ]
    },
    "moves": [
      {
        "id": 51,
        "name": "溶解液",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 19,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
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
        "id": 19580,
        "name": "劇毒祈願",
        "desc": "將領域變成劇毒領域。（劇毒領域會提高毒屬性的攻擊的威力。）",
        "group": "move",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "zone",
            "type": "poison",
            "ex": false
          }
        ],
        "notes": "劇毒祈願在遊戲資料裡是寶可夢使出的招式（Move.user Pokemon、u3=2），但要消耗 2 條計量槽、使用次數 2 次，所以編成一般招式（group move），石盤上掛在它身上的效果用 afterMove（沿用冰柱祈願的寫法）。將領域變成劇毒領域，領域時間用引擎預設。"
      },
      {
        "id": 63,
        "name": "破壞光線",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "normal",
        "cat": "spec",
        "power": 223,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "資料表的招式屬性是一般；被動「毒屬性替換」會讓一般屬性的招式變成毒屬性，引擎沒有屬性替換機制，這裡維持資料表的一般屬性，未模擬。"
      },
      {
        "id": 10924,
        "name": "我要吃掉你～！",
        "desc": "提高自己的特攻４階段。提高自己的命中率１階段。提高自己的擊中要害率１階段。",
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
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 93200,
      "name": "打從心底互相了解之毒之光線",
      "desc": "當領域為劇毒領域時，威力會提高。",
      "group": "sync",
      "type": "poison",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "zone",
            "type": "poison"
          },
          "mult": 2,
          "label": "劇毒領域"
        }
      ],
      "notes": "「當領域為劇毒領域時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 13051501,
        "name": "毒屬性替換",
        "desc": "一般屬性的招式會變成毒屬性。",
        "notes": "「一般屬性的招式會變成毒屬性」：引擎沒有屬性替換機制，未模擬；破壞光線（資料表屬性一般）仍以一般屬性計算，因此沒有毒屬性一致加成，也不吃劇毒領域的威力提升，屬性相剋也和遊戲不同。"
      },
      {
        "id": 16013503,
        "name": "對手中毒時拍組招式↑３",
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.3,
            "cond": {
              "k": "targetStatusKind",
              "kind": "poison"
            }
          }
        ],
        "notes": "等級 3 → 拍組招式威力 +30%（通用規則：等級 × 10%）；引擎的 poison 條件也包含劇毒。"
      },
      {
        "id": 17041002,
        "name": "對手中招後賦予中毒２",
        "desc": "當以對手為對象的招式成功時，有３０％的機率會讓對手陷入中毒狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "poison",
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定。「以對手為對象的招式成功時」編為寶可夢招式命中（afterAttackHit），拍組招式命中時的追加中毒未編碼（沿用其他拍組檔對同類被動的寫法）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009240000,
        "x": 1,
        "y": 0,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009240001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009240002,
        "x": 0,
        "y": -1,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009240003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009240004,
        "x": -1,
        "y": 1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009240005,
        "x": 0,
        "y": 1,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009240006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009240007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009240008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009240009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009240010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "破壞光線：威力+2",
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1009240011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "破壞光線：威力+2",
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1009240012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "破壞光線：威力+2",
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1009240013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "破壞光線：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 63,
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
        "cell": 1009240014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特防降幅威力↑",
        "kind": "passive",
        "effect": {
          "id": 13013901,
          "power": [
            {
              "scope": "move",
              "stat": "spd",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "每降低 1 階對手特防，招式威力 +5%，最多 +30%（引擎對這類被動的既有編碼，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1009240015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "破壞光線：命中率+5",
        "kind": "accuracy",
        "moveId": 63,
        "value": 5
      },
      {
        "cell": 1009240016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "破壞光線：招式後招式計量槽增加４",
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 63,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009240017,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009240018,
        "x": -3,
        "y": 1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009240019,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 7,
        "orbs": 84,
        "name": "溶解液：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 51,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 51,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009240020,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "溶解液：威力+4",
        "kind": "power",
        "moveId": 51,
        "value": 4
      },
      {
        "cell": 1009240021,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "溶解液：威力+4",
        "kind": "power",
        "moveId": 51,
        "value": 4
      },
      {
        "cell": 1009240022,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "溶解液：威力+4",
        "kind": "power",
        "moveId": 51,
        "value": 4
      },
      {
        "cell": 1009240023,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "溶解液：對手中招後賦予中毒２",
        "kind": "passive",
        "moveId": 51,
        "effect": {
          "id": 17041002,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 51,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "poison",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有３０％的機率會讓對手陷入中毒狀態。"
      },
      {
        "cell": 1009240024,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "打倒對手時下次效果絕佳威力提升",
        "kind": "passive",
        "effect": {
          "id": 17045801,
          "triggers": [
            {
              "on": "afterKO",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "「使出招式打倒對手時」以 afterKO 觸發（這次行動打倒至少一個對手）。"
        },
        "encoded": true,
        "desc": "使出招式打倒對手時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1009240025,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "溶解液：下降機率提升９",
        "kind": "passive",
        "moveId": 51,
        "effect": {
          "id": 22010309,
          "statDropChanceMultiplier": 10,
          "notes": "下降機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０），這是推測。只提高溶解液本身的追加效果：溶解液的特防−1 10% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1009240026,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009240027,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009240028,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "劇毒祈願：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 19580,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19580,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009240029,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "溶解液：威力+4",
        "kind": "power",
        "moveId": 51,
        "value": 4
      },
      {
        "cell": 1009240030,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "溶解液：威力+4",
        "kind": "power",
        "moveId": 51,
        "value": 4
      },
      {
        "cell": 1009240031,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "劇毒領域時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12011902,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "poison"
              }
            }
          ],
          "notes": "劇毒領域時計量槽累積 ×[1＋2×25%÷拍組數]（沿用其他拍組對同類被動的編碼：加速值 = 階級）。"
        },
        "encoded": true,
        "desc": "當領域為劇毒領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1009240032,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "劇毒祈願：招式後下次不消耗計量槽９",
        "kind": "passive",
        "moveId": 19580,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19580,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "劇毒祈願要消耗 2 格計量槽，是一般的寶可夢招式（不是道具），所以用 afterMove。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1009240033,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1009240034,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "劇毒祈願：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19580,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19580,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19580,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。劇毒祈願要消耗 2 格計量槽，是一般的寶可夢招式，所以用 afterMove。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009240035,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009240036,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009240037,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009240038,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009240039,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "破壞光線：威力+2",
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1009240040,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "我要吃掉你～！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10924,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10924,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10924,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。我要吃掉你～！是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009240041,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "破壞光線：威力+2",
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1009240042,
        "x": -2,
        "y": 5,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "我要吃掉你～！：招式後特攻提升１",
        "kind": "passive",
        "moveId": 10924,
        "effect": {
          "id": 18044001,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10924,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "我要吃掉你～！是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1009240043,
        "x": -3,
        "y": 6,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "打倒對手時招式計量槽增加６",
        "kind": "passive",
        "effect": {
          "id": 12021606,
          "triggers": [
            {
              "on": "afterKO",
              "do": [
                {
                  "op": "gauge",
                  "n": 6
                }
              ]
            }
          ],
          "notes": "「使出招式打倒對手時」以 afterKO 觸發（這次行動打倒至少一個對手）。"
        },
        "encoded": true,
        "desc": "使出招式打倒對手時，會幫自己增加６條招式計量槽。"
      },
      {
        "cell": 1009240044,
        "x": -1,
        "y": 5,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特防降幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16011601,
          "power": [
            {
              "scope": "sync",
              "stat": "spd",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "每降低 1 階對手特防，拍組招式威力 +16.7%，最多 +100%（引擎對這類被動的既有編碼，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1009240045,
        "x": -2,
        "y": 6,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時擊中要害率提升１",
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
        "cell": 1009240046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "打從心底互相了解之毒之光線：威力+25",
        "kind": "power",
        "moveId": 93200,
        "value": 25
      },
      {
        "cell": 1009240047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "打從心底互相了解之毒之光線：威力+25",
        "kind": "power",
        "moveId": 93200,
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
        ],
        "notes": "階級 3 × 10% = +30%（通用規則）。"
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
        "notes": "階級 5 × 10% = +50%（通用規則）。"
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
        ]
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 技術型（Trainer.role 3）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 場地型（引擎 field）取自 PoMaTools（meta.exRole 5，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2022-10-17 取自 PoMaTools 的 _startDate（UTC 06:00），資料版本 brybry（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools features 都是 false），所以 max、saPassive 為 null。拍組招式「打從心底互相了解之毒之光線」只有「當領域為劇毒領域時威力提高」一項條件。",
      "被動「毒屬性替換」與破壞光線：Move 表的屬性是一般（type 1），被動把一般屬性的招式變成毒屬性；引擎沒有屬性替換，招式維持一般屬性，傷害與屬性相剋會和遊戲不同（少了毒屬性一致加成，也吃不到劇毒領域的威力提升）。",
      "「劇毒祈願」在遊戲資料裡是寶可夢使出的招式（Move.user Pokemon、u3=2，與道具類招式同旗標），但消耗 2 條計量槽、使用次數 2 次，所以編成一般招式（group move），石盤上掛在它身上的「招式後下次不消耗計量槽９」「招式後招式計量槽增加３」「招式後招式次數回復２」用 afterMove（沿用冰柱祈願的寫法）。「我要吃掉你～！」是訓練家招式（不耗計量槽、使用次數 1 次），其石盤效果用 afterTrainer。",
      "沒有模擬的效果：「打倒對手時下次效果絕佳威力提升」「打倒對手時招式計量槽增加６」（引擎沒有擊倒觸發）。石盤「溶解液：下降機率提升９」依「等級＋1」約定編成 ×１０（溶解液降特防 10% → 100%），是推測。",
      "「溶解液」降特防 10%、「對手中招後賦予中毒２」30%、「招式後招式計量槽增加２／３／４」30%／40%／50%、「招式後招式次數回復２」30% 都依「有機率的追加效果」設定表示（預設當作沒發生）。「依對手特防降幅威力↑」每階 5%、最多 30%，「依對手特防降幅拍組招式↑」每階 16.7%、最多 100%，沿用其他拍組檔對同一類被動的寫法，遊戲表沒有直接給倍率；「對手中毒時拍組招式↑３」用階級 × 10% = +30%（FORMAT.md 的規則）；「劇毒領域時招式計量槽加速２」的加速值 2 沿用階級 = 加速值的既有寫法；拍組招式「打從心底互相了解之毒之光線」劇毒領域時威力 ×2 是通用規則（是／否條件）的估計。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。石盤有兩格「破壞光線：命中率+5」（Ability.type 10，kind accuracy）。專屬幸運技能（PotentialItem 540000000380，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
