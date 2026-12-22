/* 美極套裝聶梓＆顫弦蠑螈（低調的樣子） — 來源：brybry 遊戲資料表（trainerId 10256100000，2026-12-14 取得，首次推出 2023-11-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10256100000",
    "releaseDate": "2023-11-02",
    "name": "美極套裝聶梓＆顫弦蠑螈（低調的樣子）",
    "short": "美極套裝聶梓",
    "mon": "顫弦蠑螈（低調的樣子）",
    "type": "electric",
    "weak": "psychic",
    "role": "strikeS",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "電",
      "伽勒爾",
      "道館館主",
      "美極套裝",
      "表演家"
    ],
    "themeSkills": [
      {"tag": "電", "atk": 30, "type": "electric"},
      {"tag": "伽勒爾", "atk": 8},
      {"tag": "道館館主", "atk": 8},
      {"tag": "美極套裝", "atk": 9},
      {"tag": "表演家", "atk": 9}
    ],
    "stats": {
      "hp": [
        96,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        10,
        50,
        89,
        243,
        275,
        307,
        403
      ],
      "def": [
        9,
        27,
        45,
        111,
        123,
        135,
        171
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
        9,
        27,
        45,
        111,
        123,
        135,
        171
      ],
      "spe": [
        15,
        61,
        103,
        279,
        315,
        351,
        459
      ]
    },
    "moves": [
      {
        "id": 87,
        "name": "打雷",
        "desc": "當天氣為下雨時，攻擊必定會命中。有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 124,
        "acc": 70,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.3
          }
        ],
        "sureHitIf": {
          "k": "weather",
          "key": "rain"
        },
        "notes": "「當天氣為下雨時，攻擊必定會命中」以 sureHitIf weather rain 表示。「有３０％的機率會讓對手陷入麻痺狀態」依「有機率的追加效果」設定（預設當作沒發生）。"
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
        ],
        "notes": "「有３０％的機率會讓對手陷入中毒狀態」依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 6036,
        "name": "哀響破音",
        "desc": "【開放條件】天氣、場地或領域其中之一生效時【封印條件】天氣、場地和領域全部解除時即使對象為複數，招式的威力也不會降低。當領域為劇毒領域時，會減少使用２條招式計量槽。當對手陷入異常狀態時，威力會變成１．２倍。",
        "group": "buddy",
        "type": "electric",
        "cat": "spec",
        "power": 180,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "powerIf": [
          {
            "cond": "targetAilment",
            "mult": 1.2,
            "label": "對手陷入異常狀態"
          }
        ],
        "requires": "anyField",
        "requiresLabel": "天氣、場地或領域其中之一生效時",
        "gaugeCostDownIf": {
          "cond": {
            "k": "zone",
            "type": "poison"
          },
          "n": 2
        },
        "notes": "開放條件「天氣、場地或領域其中之一生效時」、封印條件「天氣、場地和領域全部解除時」以 requires: anyField 表示（場上有任一天氣、場地或領域才能使出）。「當領域為劇毒領域時，會減少使用２條招式計量槽」以 gaugeCostDownIf（zone poison，n 2）表示：劇毒領域時用 2 條，其他時候 4 條（和 10160100000 的新精神利刃同一種寫法）。「當對手陷入異常狀態時，威力會變成１．２倍」以 powerIf targetAilment ×1.2 表示。"
      },
      {
        "id": 12561,
        "name": "演唱會開始！",
        "desc": "將領域變成劇毒領域。（劇毒領域會提高毒屬性的攻擊的威力。）提高自己的特攻和擊中要害率２階段。",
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
            "op": "zone",
            "type": "poison",
            "ex": false
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 99700,
      "name": "藍光電擊奏響多愁善感之破音",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "electric",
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
        "id": 99014101,
        "name": "哀愁低調的歌聲",
        "desc": "首次使出招式攻擊成功時，會將場地變成電氣場地。場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "terrain",
                "type": "electric",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "terrain",
            "key": "electric",
            "sec": 30
          }
        ],
        "notes": "「首次使出招式攻擊成功時，會將場地變成電氣場地」以 afterAttackHit first 表示。「場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間」：延長 30 秒（官方效果資料 99014101）。"
      },
      {
        "id": 12011903,
        "name": "劇毒領域時招式計量槽加速3",
        "desc": "當領域為劇毒領域時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 3,
            "cond": {
              "k": "zone",
              "type": "poison"
            }
          }
        ],
        "notes": "劇毒領域時計量槽累積 ×[1＋3×25%÷拍組數]（等級 N × 25% 的既有算法，不是遊戲資料裡的百分比）。"
      },
      {
        "id": 99010501,
        "name": "傷害貫通攻擊",
        "desc": "攻擊時將會發揮下列所有效果。無視對手可減輕傷害的被動技能。無視對手可避免被攻擊擊中要害的被動技能。無視對手的挺住狀態。",
        "ignoreFoePassiveDR": true,
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR 表示：引擎裡對手的減傷被動只有道館夏伯第 3 輪起的「晴天時攻擊招式威力↓５」，這組拍組的寶可夢招式不受它影響。對手場地的減輕物理／特殊傷害是場地效果、不是被動，照算。對手避免被擊中要害的被動、挺住狀態引擎不模擬，這兩部分未編碼。"
      }
    ],
    "saPassive": {
      "id": 32013601,
      "name": "從前的尖釘鎮",
      "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少２次。當場地為電氣場地時，會提高拍組招式的威力。首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。",
      "triggers": [
        {
          "on": "afterTrainer",
          "firstForTrigger": true,
          "do": [
            {
              "op": "syncCd",
              "n": -2
            }
          ]
        },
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
      "power": [
        {
          "scope": "sync",
          "value": 0.5,
          "cond": {
            "k": "terrain",
            "type": "electric"
          }
        }
      ],
      "notes": "PassiveSkillChild：15013602 首次訓練家招式後計數加速２（afterTrainer firstForTrigger，比照 10296100000）、16012305 電氣場地時拍組招式威力提升５（拍組招式 +50%，等級 5 × 10%）、11010104 首次危機時ＨＰ回復４（firstPinch 觸發，回復最大 HP 的 40%）。"
    },
    "grid": [
      {
        "cell": 1025610000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025610001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025610002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025610003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025610004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025610005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025610006,
        "x": 0, "y": 2, "z": -2,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1025610007,
        "x": 0, "y": 4, "z": -4,
        "name": "演唱會開始！：招式後下次效果絕佳威力提升9",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 12561,
        "effect": {
          "id": 17043509,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ],
              "moveId": 12561
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1025610008,
        "x": -1, "y": 4, "z": -3,
        "name": "我方引發天氣／場地／領域時賦予特殊增強(１)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17067709,
          "triggers": [
            {
              "on": "teamSetWeather",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            },
            {
              "on": "teamSetTerrain",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            },
            {
              "on": "teamSetZone",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「當我方使天氣、場地或領域生效時」用 teamSetWeather／teamSetTerrain／teamSetZone 三個觸發表示（比照 10098100000）。"
        },
        "encoded": true,
        "desc": "當我方使天氣、場地或領域生效時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1025610009,
        "x": 0, "y": -2, "z": 2,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010101,
          "immune": [
            "poison",
            "toxic"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1025610010,
        "x": 0, "y": -4, "z": 4,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 15010101,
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
        "cell": 1025610011,
        "x": 1, "y": -4, "z": 3,
        "name": "對手異常時拍組招式威力提升6",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 16015606,
          "power": [
            {
              "scope": "sync",
              "value": 0.6,
              "cond": "targetAilment"
            }
          ],
          "notes": "等級 6 → 拍組招式威力 +60%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；「對手陷入異常狀態」以 targetAilment 判斷。"
        },
        "encoded": true,
        "desc": "當對手陷入異常狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1025610012,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025610013,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025610014,
        "x": 3, "y": 1, "z": -4,
        "name": "特攻下降無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1025610015,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025610016,
        "x": 2, "y": 2, "z": -4,
        "name": "哀響破音：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6036,
        "value": 3
      },
      {
        "cell": 1025610017,
        "x": 3, "y": 2, "z": -5,
        "name": "哀響破音：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6036,
        "value": 3
      },
      {
        "cell": 1025610018,
        "x": 1, "y": 3, "z": -4,
        "name": "哀響破音：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6036,
        "value": 3
      },
      {
        "cell": 1025610019,
        "x": 2, "y": 3, "z": -5,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1025610020,
        "x": 3, "y": 3, "z": -6,
        "name": "劇毒領域時ＨＰ回復1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014101,
          "notes": "劇毒領域時寶可夢每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為劇毒領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1025610021,
        "x": 1, "y": 4, "z": -5,
        "name": "劇毒領域時拍組招式威力提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16017009,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "zone",
                "type": "poison"
              }
            }
          ],
          "notes": "等級 9 → 拍組招式威力 +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當領域為劇毒領域時，會提高拍組招式的威力。"
      },
      {
        "cell": 1025610022,
        "x": 2, "y": 4, "z": -6,
        "name": "劇毒領域時威力提升3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13080103,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "zone",
                "type": "poison"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當領域為劇毒領域時，會提高招式的威力。"
      },
      {
        "cell": 1025610023,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025610024,
        "x": -2, "y": -1, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025610025,
        "x": -3, "y": -1, "z": 4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025610026,
        "x": -1, "y": -2, "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025610027,
        "x": -2, "y": -2, "z": 4,
        "name": "污泥炸彈：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 188,
        "value": 3
      },
      {
        "cell": 1025610028,
        "x": -3, "y": -2, "z": 5,
        "name": "污泥炸彈：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 188,
        "value": 3
      },
      {
        "cell": 1025610029,
        "x": -1, "y": -3, "z": 4,
        "name": "污泥炸彈：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 188,
        "value": 3
      },
      {
        "cell": 1025610030,
        "x": -2, "y": -3, "z": 5,
        "name": "污泥炸彈：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 188,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ],
              "requireHit": true,
              "moveId": 188
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025610031,
        "x": -3, "y": -3, "z": 6,
        "name": "污泥炸彈：電氣場地時威力提升5",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 188,
        "effect": {
          "id": 13013705,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "terrain",
                "type": "electric"
              },
              "moveId": 188
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，會提高招式的威力。"
      },
      {
        "cell": 1025610032,
        "x": -1, "y": -4, "z": 5,
        "name": "異常機率提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 22010102,
          "statusChanceMultiplier": 3,
          "statusFamily": "abnormal",
          "notes": "異常機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：打雷的麻痺 30% → 90%、污泥炸彈的中毒 30% → 90%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1025610033,
        "x": -2, "y": -4, "z": 6,
        "name": "攻擊異常中的對手時下次不消耗計量槽4",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17067804,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ],
              "if": "targetAilment"
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。「對手陷入異常狀態」以 targetAilment 判斷。"
        },
        "encoded": true,
        "desc": "當對手陷入異常狀態且使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1025610034,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025610035,
        "x": 3, "y": -2, "z": -1,
        "name": "打雷：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 87,
        "value": 3
      },
      {
        "cell": 1025610036,
        "x": 2, "y": -2, "z": 0,
        "name": "打雷：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 87,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ],
              "requireHit": true,
              "moveId": 87
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025610037,
        "x": 1, "y": -2, "z": 1,
        "name": "打雷：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 87,
        "value": 3
      },
      {
        "cell": 1025610038,
        "x": 3, "y": -3, "z": 0,
        "name": "電氣場地時攻擊招式威力↓3",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13020603,
          "notes": "電氣場地時減輕受到招式攻擊時的傷害：只影響我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為電氣場地時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1025610039,
        "x": 2, "y": -3, "z": 1,
        "name": "電氣場地時招式計量槽加速2",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ],
          "notes": "電氣場地時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25% 的既有算法，不是遊戲資料裡的百分比）。"
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1025610040,
        "x": 1, "y": -3, "z": 2,
        "name": "藍光電擊奏響多愁善感之破音：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 99700,
        "value": 25
      },
      {
        "cell": 1025610041,
        "x": 3, "y": -4, "z": 1,
        "name": "電氣場地時間延長2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19026602,
          "extends": [
            {
              "field": "terrain",
              "key": "electric",
              "sec": 20
            }
          ],
          "notes": "電氣場地時間延長２：以 20 秒表示（階級 ２ × 10 秒，比照既有檔）。"
        },
        "encoded": true,
        "desc": "場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。"
      },
      {
        "cell": 1025610042,
        "x": 2, "y": -4, "z": 2,
        "name": "首次拍組招式後變成電氣場地",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19021801,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "terrain",
                  "type": "electric",
                  "ex": false
                }
              ],
              "first": true
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將場地變成電氣場地。"
      },
      {
        "cell": 1025610043,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025610044,
        "x": -3, "y": 2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025610045,
        "x": -2, "y": 2, "z": 0,
        "name": "打雷：命中率+10",
        "energy": 5,
        "orbs": 60,
        "kind": "accuracy",
        "moveId": 87,
        "value": 10
      },
      {
        "cell": 1025610046,
        "x": -1, "y": 2, "z": -1,
        "name": "打雷：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 87,
        "value": 3
      },
      {
        "cell": 1025610047,
        "x": -3, "y": 3, "z": 0,
        "name": "打雷：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 87,
        "value": 3
      },
      {
        "cell": 1025610048,
        "x": -2, "y": 3, "z": -1,
        "name": "演唱會開始！：招式後命中率提升1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12561,
        "effect": {
          "id": 18106401,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 1
                }
              ],
              "moveId": 12561
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的命中率１階段。"
      },
      {
        "cell": 1025610049,
        "x": -1, "y": 3, "z": -2,
        "name": "藍光電擊奏響多愁善感之破音：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 99700,
        "value": 25
      },
      {
        "cell": 1025610050,
        "x": -3, "y": 4, "z": -1,
        "name": "演唱會開始！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12561,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12561,
                  "n": 1,
                  "chance": 0.3
                }
              ],
              "moveId": 12561
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1025610051,
        "x": -2, "y": 4, "z": -2,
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
        "cell": 1025610052,
        "x": 0, "y": 3, "z": -3,
        "name": "藍光電擊奏響多愁善感之破音：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 99700,
        "value": 25
      },
      {
        "cell": 1025610053,
        "x": 0, "y": -3, "z": 3,
        "name": "藍光電擊奏響多愁善感之破音：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 99700,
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。塔專用潛能餅乾１（itemId 540000000456，PotentialLot 707004 三選一之一）。"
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
        "notes": "等級 3 → +30%（通用規則：等級 × 10%）。塔專用潛能餅乾１（itemId 540000000456，PotentialLot 707004 三選一之一）。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強2",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000456，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-11-02 核對 PoMaTools 的 _startDate（2023-11-02T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeS、EX 體系 support（2023-11-02 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "寶可夢名稱：Monster 表的 monsterBaseId 是 2008491200，MonsterBase 的 formId 80013（monster_form：低調的樣子），名稱用 monsterNameId 2008491200（顫弦蠑螈）查。訓練家名稱用 trainer_verbose_name（美極套裝聶梓）。",
      "主題技能：「電」是電屬性攻擊主題（40020004，電屬性攻擊的攻擊／特攻 30），其餘四個主題是攻擊／特攻（40030001）；等級 4 的數值與 PoMaTools 的 themes 相同。沒有極巨化形態（MonsterVariation 沒有這組的列）。",
      "被動「哀愁低調的歌聲」：首次使出招式攻擊成功時把場地變成電氣場地，以 afterAttackHit first 表示；電氣場地延長 30 秒（官方效果資料 99014101）。",
      "哀響破音：開放條件以 requires: anyField 表示；「當對手陷入異常狀態時，威力會變成１．２倍」以 powerIf targetAilment ×1.2 表示；「當領域為劇毒領域時，會減少使用２條招式計量槽」以 gaugeCostDownIf 表示（劇毒領域時 2 條，其他時候 4 條）。",
      "演唱會開始！：把領域變成劇毒領域、自己特攻和擊中要害率各＋２。",
      "超覺醒被動「從前的尖釘鎮」（TrainerSpecialAwaking 32013601，超覺醒 5 解鎖）：訓練家首次出招後拍組倒數 −２（afterTrainer firstForTrigger）、電氣場地時拍組招式威力 +50%（等級 5 × 10%）、首次危機時回復最大 HP 的 40%（firstPinch）。",
      "估算值（遊戲資料沒有倍率數字，依專案通用規則）：對手異常時拍組招式威力提升６ +60%、劇毒領域時拍組招式威力提升９ +90%、劇毒領域時威力提升３ +30%、電氣場地時威力提升５ +50%；「招式後招式計量槽增加」40%、「招式後招式次數回復」30%、「攻擊異常中的對手時下次不消耗計量槽」50% 依「有機率的追加效果」設定（預設當作沒發生）；「對手異常」以 targetAilment 判斷。",
      "石盤「異常機率提升２」沒有綁招式，依「階級＋1」約定編成 ×３，套用到所有寶可夢招式（打雷的麻痺、污泥炸彈的中毒 30% → 90%），是推測。未編碼：「電氣場地時攻擊招式威力↓３」（只影響我方受到的傷害）、「劇毒領域時ＨＰ回復１」（沒有公布回復量）。被動「傷害貫通攻擊」用 ignoreFoePassiveDR：不受道館夏伯「晴天時攻擊招式威力↓５」影響；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。",
      "專屬幸運技能：塔專用潛能餅乾１三選一（效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２，itemId 540000000456，PotentialLot 707004，與洛茲的塔潛能餅乾相同）；數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
