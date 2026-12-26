/* 吉娜＆冰伊布 — 來源：brybry 遊戲資料表（trainerId 10187000000，2026-12-14 取得，首次推出 2024-11-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10187000000",
    "releaseDate": "2024-11-15",
    "name": "吉娜＆冰伊布",
    "short": "吉娜",
    "mon": "冰伊布",
    "type": "ice",
    "weak": "rock",
    "role": "sprint",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "strikeS",
    "tags": [
      "冰",
      "卡洛斯",
      "對戰設施的強者",
      "知識豐富"
    ],
    "themeSkills": [
      {"tag": "冰", "type": "ice", "atk": 24, "spe": 24},
      {"tag": "卡洛斯", "atk": 4, "spe": 7},
      {"tag": "對戰設施的強者", "atk": 4, "spe": 7},
      {"tag": "知識豐富", "atk": 5, "spe": 8}
    ],
    "stats": {
      "hp": [
        92,
        171,
        246,
        543,
        607,
        671,
        863
      ],
      "atk": [
        9,
        52,
        94,
        259,
        295,
        331,
        439
      ],
      "def": [
        16,
        39,
        60,
        148,
        164,
        180,
        228
      ],
      "spa": [
        23,
        75,
        123,
        310,
        350,
        390,
        510
      ],
      "spd": [
        12,
        35,
        56,
        133,
        149,
        165,
        213
      ],
      "spe": [
        14,
        60,
        102,
        278,
        314,
        350,
        458
      ]
    },
    "moves": [
      {
        "id": 58,
        "name": "冰凍光束",
        "desc": "有１０％的機率會讓對手陷入冰凍狀態。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 46,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 18500,
        "name": "文柚果",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的２０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 3,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 20
          }
        ],
        "notes": "Move 標籤 33554688 含 33554432（樹果，lsd move_tag）；這是這組唯一有樹果效果的招式，被動、石盤的「有樹果效果的招式」都用 moveId 18500 表示。寶可夢的道具類招式（group item，計量槽 ０）。回復約最大 HP 的 20%（healMaxHp）。"
      },
      {
        "id": 6088,
        "name": "冰凍之風・麗冰",
        "desc": "【開放條件】自己的閃避率處於提高狀態時【封印條件】無攻擊必定會命中。無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。降低對手的速度和命中率１階段。即使對象為複數，招式的威力也不會降低。",
        "ignoreFoePassiveDR": true,
        "group": "buddy",
        "type": "ice",
        "cat": "spec",
        "power": 150,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "opensOnceStatRaised": "eva",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1
          }
        ],
        "notes": "開放條件「自己的閃避率處於提高狀態時」、封印條件「無」：用 opensOnceStatRaised: eva 表示（閃避率提高過一次就開放）。攻擊必定會命中（acc 0）。「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。"
      },
      {
        "id": 11870,
        "name": "Au revoir！再會！",
        "desc": "自己發動拍組招式所需的行動數會減少２次。提高自己的擊中要害率３階段。提高自己的下次特殊招式威力增強２階段。",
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
            "n": -2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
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
    "sync": {
      "id": 50601,
      "name": "美上加美之激狂大地萬里冰",
      "desc": "自己的特攻提高得越多，威力就越大。",
      "group": "sync",
      "type": "ice",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spa",
      "notes": "「自己的特攻提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByStatStage 估算（每階 +16.7%，最多 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 18117704,
        "name": "上場時特攻閃避提升４",
        "desc": "上場時，會提高自己的特攻和閃避率４階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 4
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "eva",
                "n": 4
              }
            ]
          }
        ],
        "notes": "閃避率本身不影響傷害，但算一次能力提高（allyStatUp）；「自己的閃避率處於提高狀態」會開放冰凍之風・麗冰、並影響「依閃避率升幅拍組招式↑」。"
      },
      {
        "id": 17073109,
        "name": "攻擊時消耗樹果次數＆賦予特殊增強(３)９",
        "desc": "使出招式攻擊成功時，會讓自己有樹果效果的招式的使用次數減少１次，並且提高自己的下次特殊招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "spendUse",
                "moveId": 18500,
                "effects": [
                  {
                    "op": "upNext",
                    "who": "self",
                    "cat": "spec",
                    "n": 3
                  }
                ]
              }
            ]
          }
        ],
        "notes": "「使出招式攻擊成功時，讓有樹果效果的招式（文柚果 18500）使用次數減少１次，並提高自己的下次特殊招式威力增強３階段」用 spendUse，只在文柚果還有次數時才發動 effects（官方效果資料 17073109 以文柚果剩餘次數 1 以上為條件）。afterAttackHit 只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
      },
      {
        "id": 15013303,
        "name": "首次樹果次數為０時計數加速３",
        "desc": "當自己有樹果效果的招式的使用次數首次變成０時，會讓發動拍組招式所需的行動數減少３次。",
        "triggers": [
          {
            "on": "firstDepleteMove",
            "moveId": 18500,
            "do": [
              {
                "op": "syncCd",
                "n": -3
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32015901,
      "name": "請等一下！",
      "desc": "首次上場時，會將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）首次上場時，會提高自己的下次特殊招式威力增強３階段。在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "zone",
              "type": "ice",
              "ex": false
            },
            {
              "op": "upNext",
              "who": "self",
              "cat": "spec",
              "n": 3
            }
          ]
        }
      ],
      "notCounted": "挺住狀態：不計算我方受到的傷害。",
      "notes": "PassiveSkillChild：19025101 首次上場時變成冰柱領域、17071903 首次上場時特殊增強３、17040201 無傷上場時挺住。"
    },
    "grid": [
      {
        "cell": 1018700000,
        "x": -1, "y": 1, "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1018700001,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1018700002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1018700003,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1018700004,
        "x": 1, "y": 0, "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1018700005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1018700006,
        "x": 0, "y": 2, "z": -2,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1018700007,
        "x": 0, "y": 4, "z": -4,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
        "cell": 1018700008,
        "x": 1, "y": 3, "z": -4,
        "name": "攻擊時特防下降２階段９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18118509,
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
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防２階段。"
      },
      {
        "cell": 1018700009,
        "x": 0, "y": -2, "z": 2,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1018700010,
        "x": 0, "y": -4, "z": 4,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
        "cell": 1018700011,
        "x": -1, "y": -3, "z": 4,
        "name": "首次拍組招式後樹果次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 13061701,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 18500,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「有樹果效果的招式」只有一個（moveId 18500）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己有樹果效果的招式的使用次數回復１次。"
      },
      {
        "cell": 1018700012,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1018700013,
        "x": 3, "y": -1, "z": -2,
        "name": "特攻下降無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1018700014,
        "x": 2, "y": 0, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1018700015,
        "x": 1, "y": 1, "z": -2,
        "name": "冰凍光束：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 58,
        "value": 4
      },
      {
        "cell": 1018700016,
        "x": 3, "y": 0, "z": -3,
        "name": "冰凍光束：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 58,
        "value": 4
      },
      {
        "cell": 1018700017,
        "x": 2, "y": 1, "z": -3,
        "name": "冰凍光束：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 58,
        "value": 4
      },
      {
        "cell": 1018700018,
        "x": 1, "y": 2, "z": -3,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1018700019,
        "x": 3, "y": 1, "z": -4,
        "name": "冰凍光束：異常機率提升４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 58,
        "effect": {
          "id": 22010104,
          "moveId": 58,
          "statusChanceMultiplier": 5,
          "statusFamily": "abnormal",
          "notes": "異常機率提升４：依官方效果資料 22010104，成功率變成 5 倍（冰凍光束的冰凍 10% 變 50%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1018700020,
        "x": 2, "y": 2, "z": -4,
        "name": "上場時特攻提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1018700021,
        "x": -2, "y": 1, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1018700022,
        "x": -3, "y": 1, "z": 2,
        "name": "冰雹無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010501,
          "notes": "不會受到冰雹所造成的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1018700023,
        "x": -2, "y": 0, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1018700024,
        "x": -1, "y": -1, "z": 2,
        "name": "冰凍光束：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 58,
        "value": 4
      },
      {
        "cell": 1018700025,
        "x": -3, "y": 0, "z": 3,
        "name": "冰凍光束：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 58,
        "value": 4
      },
      {
        "cell": 1018700026,
        "x": -2, "y": -1, "z": 3,
        "name": "文柚果：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 18500,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1018700027,
        "x": -1, "y": -2, "z": 3,
        "name": "冰凍光束：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 58,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 58,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1018700028,
        "x": -3, "y": -1, "z": 4,
        "name": "首次拍組招式後下次效果絕佳威力↑Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17062801,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "seNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1018700029,
        "x": -2, "y": -2, "z": 4,
        "name": "美上加美之激狂大地萬里冰：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 50601,
        "value": 25
      },
      {
        "cell": 1018700030,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1018700031,
        "x": 2, "y": -3, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1018700032,
        "x": 3, "y": -4, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1018700033,
        "x": 1, "y": -3, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1018700034,
        "x": 2, "y": -4, "z": 2,
        "name": "冰凍之風・麗冰：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6088,
        "value": 4
      },
      {
        "cell": 1018700035,
        "x": 3, "y": -5, "z": 2,
        "name": "冰凍之風・麗冰：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6088,
        "value": 4
      },
      {
        "cell": 1018700036,
        "x": 1, "y": -4, "z": 3,
        "name": "冰凍之風・麗冰：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6088,
        "value": 4
      },
      {
        "cell": 1018700037,
        "x": 2, "y": -5, "z": 3,
        "name": "Au revoir！再會！：招式後賦予特殊增強(１)９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11870,
        "effect": {
          "id": 17048709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11870,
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
          "notes": "這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1018700038,
        "x": 3, "y": -6, "z": 3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1018700039,
        "x": 1, "y": -5, "z": 4,
        "name": "依閃避率升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010701,
          "power": [
            {
              "scope": "sync",
              "stat": "eva",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010701），閃避率 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的閃避率提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1018700040,
        "x": 2, "y": -6, "z": 4,
        "name": "上場時閃避率提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18115702,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "eva",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "算一次能力提高（allyStatUp）；也會開放冰凍之風・麗冰、並影響「依閃避率升幅拍組招式↑」。"
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的閃避率２階段。"
      },
      {
        "cell": 1018700041,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1018700042,
        "x": -2, "y": 3, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1018700043,
        "x": -3, "y": 4, "z": -1,
        "name": "閃避率下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020701,
          "statImmune": [
            "eva"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "閃避率不會降低。"
      },
      {
        "cell": 1018700044,
        "x": -1, "y": 3, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1018700045,
        "x": -2, "y": 4, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1018700046,
        "x": -3, "y": 5, "z": -2,
        "name": "冰凍之風・麗冰：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6088,
        "value": 4
      },
      {
        "cell": 1018700047,
        "x": -1, "y": 4, "z": -3,
        "name": "冰凍之風・麗冰：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6088,
        "value": 4
      },
      {
        "cell": 1018700048,
        "x": -2, "y": 5, "z": -3,
        "name": "攻擊時速度下降９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18049709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1018700049,
        "x": -3, "y": 6, "z": -3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1018700050,
        "x": -1, "y": 5, "z": -4,
        "name": "依對手速度降幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013201,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013201）：對手速度每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1018700051,
        "x": -2, "y": 6, "z": -4,
        "name": "美上加美之激狂大地萬里冰：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 50601,
        "value": 25
      },
      {
        "cell": 1018700052,
        "x": 0, "y": 3, "z": -3,
        "name": "美上加美之激狂大地萬里冰：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 50601,
        "value": 25
      },
      {
        "cell": 1018700053,
        "x": 0, "y": -3, "z": 3,
        "name": "美上加美之激狂大地萬里冰：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 50601,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 18020901,
        "name": "全種類下降無效",
        "desc": "所有的能力都不會降低。",
        "key": "ex18020901",
        "statImmune": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva",
          "crit"
        ],
        "notes": "吉娜專用潛能餅乾１（itemId 540000000083，PotentialLot 60099，單一選項 100%）。對手的招式或被動造成這個效果時會擋下來。"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "key": "ex12020109",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000520，PotentialLot 707007 三選一之一）。等級 9 → 100%（官方效果資料 12020109）。"
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "ex13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000520，PotentialLot 707007 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "key": "ex15014501",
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
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000520，PotentialLot 707007 三選一之一）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-11-15 核對 PoMaTools 的 _startDate（2024-11-15T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 sprint、EX 體系 strikeS（2024-11-15 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱依 lsd trainer_name「吉娜」（ch0187）；冰伊布的 MonsterBase.monsterBaseId 是 20047101，名稱依 monsterNameId 20047100 取 lsd monster_name。沒有形態變化、沒有極巨化或超級進化資料。",
      "樹果：Move 標籤 33554432＝樹果，這組只有文柚果（18500）。被動「攻擊時消耗樹果次數＆賦予特殊增強(３)９」用 spendUse（只在文柚果還有次數時發動，依官方效果資料 17073109）；「首次樹果次數為０時計數加速３」用 firstDepleteMove；石盤「首次拍組招式後樹果次數回復１」用 afterSync 的 restoreUse。",
      "冰凍之風・麗冰（拍組同步招式）：開放條件「自己的閃避率處於提高狀態時」用 opensOnceStatRaised: eva 表示；無視對手減傷被動用 ignoreFoePassiveDR，「要害防護、挺住」未模擬。美上加美之激狂大地萬里冰「自己的特攻提高得越多，威力就越大」依引擎的 powerByStatStage 估算（每階 +16.7%，最多 ×2）。",
      "超覺醒被動「請等一下！」（TrainerSpecialAwaking 32015901，超覺醒 5 解鎖）：首次上場時變成冰柱領域與下次特殊招式威力增強３階段已編碼；無傷上場時挺住只影響我方生存，未編碼。",
      "專屬幸運技能「擊中要害時威力提升３」依官方效果資料 13010603 是 +30%。石盤「異常機率提升４」依官方效果資料（×５，冰凍光束的冰凍 10% 變 50%）。「依對手速度降幅威力提升」依官方效果資料 13013201，招式每階 +5%、最多 +30%。「依閃避率升幅拍組招式↑」依官方效果資料 16010701 逐階計算。",
      "石盤有機率的效果（冰凍光束：招式後招式計量槽增加３ 40%）依「有機率的追加效果」設定（預設當作沒發生）；冰凍光束的冰凍 10% 同樣依設定。",
      "未編碼：石盤「文柚果：ＨＰ回復招式回復量增加１」只影響我方 HP；「冰雹無效」只影響我方受到的傷害；被動 17040201 無傷上場時挺住只影響我方生存。「解除異常狀態」「解除妨害狀態」「畏縮無效」用引擎的 cureFirst／immune 表示，「特攻／閃避率下降無效」用 statImmune。",
      "專屬幸運技能：吉娜專用潛能餅乾１（itemId 540000000083，PotentialLot 60099）為全種類下降無效；塔專用潛能餅乾（itemId 540000000520，PotentialLot 707007）三選一為招式後招式計量槽增加９、擊中要害時威力提升３、首次上場時＆首次拍組招式後計數加速１。數值依官方效果資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
