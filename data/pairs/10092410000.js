/* 艾莉絲（學院）＆拉普拉斯 — 來源：brybry 遊戲資料表（trainerId 10092410000，2026-12-14 取得，首次推出 2025-08-05）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10092410000",
    "releaseDate": "2025-08-05",
    "name": "艾莉絲（學院）＆拉普拉斯",
    "short": "艾莉絲（學院）",
    "mon": "拉普拉斯",
    "type": "ice",
    "weak": "rock",
    "role": "support",
    "rarity": 5,
    "category": "special",
    "exRole": "field",
    "tags": [
      "冰",
      "合眾",
      "特別服裝",
      "漣漪鎮",
      "帕希歐學院"
    ],
    "themeSkills": [
      {"tag": "冰", "hp": 60},
      {"tag": "合眾", "hp": 13},
      {"tag": "特別服裝", "hp": 15},
      {"tag": "漣漪鎮", "hp": 15},
      {"tag": "帕希歐學院", "hp": 15}
    ],
    "stats": {
      "hp": [
        108,
        186,
        261,
        547,
        611,
        675,
        867
      ],
      "atk": [
        16,
        34,
        52,
        118,
        130,
        142,
        178
      ],
      "def": [
        19,
        59,
        95,
        238,
        270,
        302,
        398
      ],
      "spa": [
        17,
        39,
        60,
        137,
        153,
        169,
        217
      ],
      "spd": [
        20,
        60,
        99,
        253,
        285,
        317,
        413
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
        "id": 8213,
        "name": "合眾的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成合眾鬥陣（特殊）。合眾鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 1
          },
          {
            "op": "circle",
            "key": "unova_spec",
            "name": "合眾鬥陣（特殊）",
            "cat": "spec",
            "tag": "合眾"
          }
        ],
        "notes": "合眾鬥陣（特殊）的「減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依合眾標籤數量計算。"
      },
      {
        "id": 6140,
        "name": "涼風之暴風雪",
        "desc": "【開放條件】我方場地變成任一鬥陣時【封印條件】我方場地的所有鬥陣都被解除時攻擊必定會命中。有５０％的機率會讓對手陷入冰凍狀態。即使對象為複數，招式的威力與追加效果的成功率也不會降低。讓我方全體拍組變成下次效果絕佳威力提升狀態。提高我方全體拍組的下次特殊招式威力增強２階段。",
        "group": "buddy",
        "type": "ice",
        "cat": "spec",
        "power": 150,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "oppAll",
        "noSpread": true,
        "onUse": [
          {
            "op": "seNext",
            "who": "allies"
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 2
          }
        ],
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 0.5
          }
        ],
        "requires": "anyCircle",
        "requiresLabel": "需要任一鬥陣",
        "notes": "開放條件「我方場地變成任一鬥陣時」、封印條件「我方場地的所有鬥陣都被解除時」用 requires: anyCircle（場上有任一鬥陣才能使出）表示；Move 標籤 SureHit：攻擊必定命中（引擎本來就當作命中）。「即使對象為複數，威力與追加效果成功率也不會降低」用 noSpread。凍結 50% 依「有機率的追加效果」設定處理。"
      },
      {
        "id": 10925,
        "name": "我才不會輸！",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的４０％。解除我方全體拍組的異常狀態與畏縮、混亂和束縛狀態。讓我方全體拍組變成附帶回復狀態。提高我方全體拍組的水屬性抵抗２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allies",
            "percent": 40
          },
          {
            "op": "cure",
            "who": "allies"
          }
        ],
        "notes": "回復我方全體拍組的ＨＰ（40%）以 healMaxHp 表示、解除異常與妨害狀態以 cure 表示；「附帶回復狀態」是持續回復 HP，「提高我方全體拍組的水屬性抵抗２階段」只影響我方受到的傷害，引擎不計我方受傷，皆未編碼。"
      }
    ],
    "sync": {
      "id": 120700,
      "name": "跟大家一起上了課之冰之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 99029201,
        "name": "自然以及人類共存的心願",
        "desc": "首次上場時，會讓我方場地變成合眾鬥陣（特殊）。當自己將我方場地變成合眾鬥陣（特殊）時，會提高我方全體拍組的防禦和特防２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "circle",
                "key": "unova_spec",
                "name": "合眾鬥陣（特殊）",
                "cat": "spec",
                "tag": "合眾"
              }
            ]
          },
          {
            "on": "selfSetCircle",
            "if": {
              "k": "setField",
              "key": "unova_spec"
            },
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "def",
                "n": 2
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 2
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：19057901 首次上場時場地變成合眾鬥陣（特殊）、18123409 自身引發合眾鬥陣（特殊）時防禦特防２↑Ｇ。「當自己將我方場地變成合眾鬥陣（特殊）時」用 selfSetCircle 加 setField（unova_spec）；上場時和合眾的分析兩處設定鬥陣都會觸發。"
      },
      {
        "id": 21011001,
        "name": "合眾鬥陣（特殊）時擊中要害無效Ｇ",
        "desc": "當我方場地為合眾鬥陣（特殊）時，對手的攻擊不會擊中我方全體拍組的要害。",
        "notes": "合眾鬥陣（特殊）時對手的攻擊不會擊中要害：只影響我方受到的攻擊，引擎不計我方受傷，未編碼。"
      },
      {
        "id": 13062701,
        "name": "使出合眾的分析時同步招式次數回復1",
        "desc": "當使出「合眾的分析」時，會幫自己的同步招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 8213,
            "do": [
              {
                "op": "restoreUse",
                "moveId": 6140,
                "n": 1
              }
            ]
          }
        ],
        "notes": "「同步招式」是 Move 表 group Buddy 的涼風之暴風雪（6140，使用次數 ２）；使出合眾的分析（道具類招式，觸發 afterTrainer）時回復它的使用次數 １ 次。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009241000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009241001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009241002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009241003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009241004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009241005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009241006,
        "x": 1, "y": 1, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009241007,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009241008,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009241009,
        "x": 3, "y": 1, "z": -4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009241010,
        "x": 2, "y": 2, "z": -4,
        "name": "冰凍光束：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 58,
        "value": 4
      },
      {
        "cell": 1009241011,
        "x": 1, "y": 3, "z": -4,
        "name": "冰凍光束：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 58,
        "value": 4
      },
      {
        "cell": 1009241012,
        "x": 3, "y": 2, "z": -5,
        "name": "冰凍光束：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 58,
        "value": 4
      },
      {
        "cell": 1009241013,
        "x": 2, "y": 3, "z": -5,
        "name": "冰凍光束：招式後招式計量槽增加3",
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
        "cell": 1009241014,
        "x": 1, "y": 4, "z": -5,
        "name": "首次拍組招式後訓練家招式次數回復1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16020601,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 10925,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 8213,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式是我才不會輸！（10925）和道具合眾的分析（8213）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      },
      {
        "cell": 1009241015,
        "x": 3, "y": 3, "z": -6,
        "name": "自身引發合眾鬥陣（特殊）時攻擊２↑Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18123909,
          "triggers": [
            {
              "on": "selfSetCircle",
              "if": {
                "k": "setField",
                "key": "unova_spec"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當自己將我方場地變成合眾鬥陣（特殊）時，會提高我方全體拍組的攻擊２階段。"
      },
      {
        "cell": 1009241016,
        "x": 2, "y": 4, "z": -6,
        "name": "自身引發合眾鬥陣（特殊）時特攻２↑Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18124009,
          "triggers": [
            {
              "on": "selfSetCircle",
              "if": {
                "k": "setField",
                "key": "unova_spec"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當自己將我方場地變成合眾鬥陣（特殊）時，會提高我方全體拍組的特攻２階段。"
      },
      {
        "cell": 1009241017,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009241018,
        "x": -3, "y": 0, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009241019,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009241020,
        "x": -2, "y": -1, "z": 3,
        "name": "冰凍光束：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 58,
        "value": 4
      },
      {
        "cell": 1009241021,
        "x": -3, "y": -1, "z": 4,
        "name": "冰凍光束：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 58,
        "value": 4
      },
      {
        "cell": 1009241022,
        "x": -1, "y": -2, "z": 3,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1009241023,
        "x": -2, "y": -2, "z": 4,
        "name": "冰凍光束：異常機率提升４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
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
        "cell": 1009241024,
        "x": -3, "y": -2, "z": 5,
        "name": "冰凍光束：鬥陣時攻擊時下次不消耗計量槽9",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 58,
        "effect": {
          "id": 17073209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 58,
              "if": "anyCircle",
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
        "desc": "當我方場地為任一鬥陣且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1009241025,
        "x": -1, "y": -3, "z": 4,
        "name": "攻擊異常中的對手時能力下降２階段9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18112509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetAilment"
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
        "desc": "當對手陷入異常狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。"
      },
      {
        "cell": 1009241026,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009241027,
        "x": 2, "y": -3, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009241028,
        "x": 1, "y": -3, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009241029,
        "x": 3, "y": -4, "z": 1,
        "name": "冰雹無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010501,
          "notes": "不會受到冰雹所造成的傷害：只影響我方受到的傷害，引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1009241030,
        "x": 2, "y": -4, "z": 2,
        "name": "涼風之暴風雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6140,
        "value": 4
      },
      {
        "cell": 1009241031,
        "x": 1, "y": -4, "z": 3,
        "name": "涼風之暴風雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6140,
        "value": 4
      },
      {
        "cell": 1009241032,
        "x": 3, "y": -5, "z": 2,
        "name": "涼風之暴風雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6140,
        "value": 4
      },
      {
        "cell": 1009241033,
        "x": 2, "y": -5, "z": 3,
        "name": "鬥陣時ＨＰ回復1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "回復自己的ＨＰ不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1009241034,
        "x": 1, "y": -5, "z": 4,
        "name": "攻擊異常中的對手時ＨＰ回復Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11013209,
          "notes": "回復我方全體拍組的ＨＰ：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當對手陷入異常狀態且使出招式攻擊成功時，會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1009241035,
        "x": 3, "y": -6, "z": 3,
        "name": "鬥陣時攻擊招式威力↓2",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "此效果尚未模擬（減輕我方受到的傷害，不影響輸出）。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1009241036,
        "x": 2, "y": -6, "z": 4,
        "name": "合眾鬥陣（特殊）時間延長3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19059703,
          "extends": [
            {
              "field": "circle",
              "key": "unova_spec",
              "sec": 30
            }
          ],
          "notes": "延長合眾鬥陣（特殊）的持續時間：延長 N × 10 秒，N = 3。"
        },
        "encoded": true,
        "desc": "我方場地變成合眾鬥陣（特殊）的瞬間在場上時，會延長合眾鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1009241037,
        "x": -2, "y": 2, "z": 0,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009241038,
        "x": -1, "y": 2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009241039,
        "x": -3, "y": 3, "z": 0,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009241040,
        "x": -2, "y": 3, "z": -1,
        "name": "涼風之暴風雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6140,
        "value": 4
      },
      {
        "cell": 1009241041,
        "x": -1, "y": 3, "z": -2,
        "name": "涼風之暴風雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6140,
        "value": 4
      },
      {
        "cell": 1009241042,
        "x": -3, "y": 4, "z": -1,
        "name": "涼風之暴風雪：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6140,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6140,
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
        "cell": 1009241043,
        "x": -2, "y": 4, "z": -2,
        "name": "鬥陣時招式計量槽加速2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12012402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ],
          "notes": "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1009241044,
        "x": -1, "y": 4, "z": -3,
        "name": "合眾鬥陣（特殊）時威力↑Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13084202,
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "circle",
                "key": "unova_spec"
              }
            }
          ],
          "notes": "等級 2 → 我方全體拍組招式威力 +20%（官方效果資料 13084202），條件為我方場地是合眾鬥陣（特殊）。"
        },
        "encoded": true,
        "desc": "當我方場地為合眾鬥陣（特殊）時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1009241045,
        "x": -3, "y": 5, "z": -2,
        "name": "合眾的分析：首次訓練家招式後計數加速1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 8213,
        "effect": {
          "id": 15013601,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 8213,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「訓練家首次使出招式時」：這格掛在合眾的分析上，所以只算這個招式首次使出（推測）。"
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1009241046,
        "x": 0, "y": 3, "z": -3,
        "name": "跟大家一起上了課之冰之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120700,
        "value": 25
      },
      {
        "cell": 1009241047,
        "x": 0, "y": -3, "z": 3,
        "name": "跟大家一起上了課之冰之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120700,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。",
        "key": "arcLucky11011109"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ1",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "key": "arcLucky17087201"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ3",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "分類 special（Trainer 表 exclusivity 4）。體系 support、EX 體系 field、★5、格子 48 格依 PoMaTools（sync_meta_list 與 pairs/10092410000.json）核對；PoMaTools 標記有 EX 立繪（hasEX），EX 立繪只記在這裡。首次推出日期核對 PoMaTools 的 _startDate（1754373600000 = 2025-08-05T06:00:00Z）。",
      "遊戲資料沒有這組的超覺醒被動、超級進化或極巨化招式，也沒有形態切換（formPassiveId 0、Monster 招式替換欄位皆為 −1）。名稱取 trainer_verbose_name「艾莉絲（學院）」與 monster_name「拉普拉斯」。",
      "「合眾的分析」編碼為 unova_spec 鬥陣（合眾標籤），傷害減輕部分未模擬。「涼風之暴風雪」開放條件改用 requires: anyCircle，見該招式的 notes。「我才不會輸！」的附帶回復狀態、水屬性抵抗只影響我方，未編碼。",
      "被動「合眾鬥陣（特殊）時擊中要害無效Ｇ」只影響我方受到的攻擊，未模擬。石盤「攻擊異常中的對手時能力下降２階段」（降低隨機一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。石盤未編碼：「冰雹無效」「鬥陣時ＨＰ回復１」「攻擊異常中的對手時ＨＰ回復Ｇ」「鬥陣時攻擊招式威力↓２」（只影響我方 HP 或受傷）。",
      "石盤「合眾鬥陣（特殊）時威力↑Ｇ２」的 +20% 依官方效果資料；「異常機率提升４」依官方效果資料成功率 ×５（冰凍光束 10% 變 50%）；「招式後招式計量槽增加３」40％ 依「有機率的追加效果」設定（預設當作沒發生）。「首次訓練家招式後計數加速１」掛在合眾的分析上，只算這個招式首次使出，是推測。",
      "專屬幸運技能：「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」（PotentialItem 542000000002，PotentialLot 707005，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
