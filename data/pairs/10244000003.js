/* 赫普＆蒼響（劍之王） — 來源：brybry 遊戲資料表（trainerId 10244000003，2026-12-14 取得，首次推出 2025-02-26）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10244000003",
    "releaseDate": "2025-02-26",
    "name": "赫普＆蒼響（劍之王）",
    "short": "赫普（蒼響）",
    "mon": "蒼響（劍之王）",
    "type": "steel",
    "weak": "ground",
    "role": "sprint",
    "exRole": "tech",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "鋼",
      "伽勒爾",
      "勁敵",
      "伽勒爾的冒險",
      "研究者"
    ],
    "themeSkills": [
      {
        "tag": "鋼",
        "type": "steel",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "伽勒爾",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "勁敵",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "伽勒爾的冒險",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "研究者",
        "atk": 5,
        "spe": 8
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
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spa": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spd": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        25,
        75,
        123,
        310,
        350,
        390,
        510
      ]
    },
    "moves": [
      {
        "id": 781,
        "name": "巨獸斬",
        "desc": "當對手的氣魄提高時，威力會變成１．５倍。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 144,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "powerIf": [
          {
            "cond": {
              "k": "foeSyncBuff"
            },
            "mult": 1.5,
            "label": "對手的氣魄提高"
          }
        ]
      },
      {
        "id": 583,
        "name": "嬉鬧",
        "desc": "有１０％的機率會降低對手的攻擊１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "phys",
        "power": 111,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1,
            "chance": 0.1
          }
        ]
      },
      {
        "id": 6113,
        "name": "巨獸斬・蒼牙",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】自己的攻擊未處於提高狀態時當對手的氣魄沒有提高時，會幫自己的同步招式的使用次數回復１次。當對手的氣魄提高時，威力會變成２倍。當對手的氣魄提高時，會讓自己發動拍組招式所需的行動數減少２次。",
        "group": "buddy",
        "type": "steel",
        "cat": "phys",
        "power": 280,
        "acc": 100,
        "gauge": 2,
        "uses": 1,
        "target": "opp1",
        "requiresRaisedStat": "atk",
        "powerIf": [
          {
            "cond": {
              "k": "foeSyncBuff"
            },
            "mult": 2,
            "label": "對手的氣魄提高"
          }
        ],
        "onHit": [
          {
            "op": "syncCd",
            "n": -2,
            "if": {
              "k": "foeSyncBuff"
            }
          }
        ],
        "restoreUseIf": {
          "k": "not",
          "of": {
            "k": "foeSyncBuff"
          }
        },
        "notes": "開放條件「自己的攻擊處於提高狀態時」、封印條件「自己的攻擊未處於提高狀態時」以 requiresRaisedStat atk 表示。「自己的同步招式的使用次數回復１次」：這組只有這一招同步招式，用 restoreUseIf 回復自己。"
      },
      {
        "id": 12446,
        "name": "能量百分百！",
        "desc": "讓我方場地變成招式計量槽加速狀態。自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的速度３階段。",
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
            "op": "gaugeAccelField"
          },
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 116300,
      "name": "妖精王之劍所揮出之鋼之衝擊",
      "desc": "對手的防禦降低得越多，威力就越大。",
      "group": "sync",
      "type": "steel",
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
        "id": 99023701,
        "name": "拯救伽勒爾的劍",
        "desc": "對手的攻擊不會擊中要害。當使出對象為自己或１隻寶可夢的寶可夢攻擊招式成功時，該攻擊對象會變成全體。拍組招式的攻擊對象會變成全體。受到此被動技能效果影響的招式或拍組招式的攻擊，即使對象為複數，威力與追加效果的成功率也不會降低。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "targetsAllScope": "moveAndSync",
        "alwaysCritScope": "moveAndSync",
        "notes": "「對手的攻擊不會擊中要害」只影響我方受到的傷害，未編碼。「寶可夢攻擊招式及拍組招式全體化」（威力不分攤）與「必定擊中要害」以 targetsAllScope、alwaysCritScope 的 moveAndSync 編碼；「除了特定情況之外」的例外不模擬。PassiveSkillChild：21010101、23012101、18051501。"
      },
      {
        "id": 18045906,
        "name": "上場時攻擊提升６",
        "desc": "上場時，會提高自己的攻擊６階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6
              }
            ]
          }
        ]
      },
      {
        "id": 18100509,
        "name": "攻擊時防禦下降２階段９",
        "desc": "使出招式攻擊成功時，會降低對手的防禦２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -2,
                "chance": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800100256,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800100257,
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
        "cell": 1800100258,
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
        "cell": 1800100259,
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
        "cell": 1800100260,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800100261,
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
        "cell": 1800100262,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1800100263,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "moveId": 781,
        "kind": "power",
        "value": 2,
        "name": "巨獸斬：威力+2"
      },
      {
        "cell": 1800100264,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "moveId": 781,
        "kind": "power",
        "value": 2,
        "name": "巨獸斬：威力+2"
      },
      {
        "cell": 1800100265,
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
        "cell": 1800100266,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時招式計量槽增加５",
        "effect": {
          "id": 12021005,
          "notes": "60％機率，依「有機率的追加效果」設定（預設當作沒發生）。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.6
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有６０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800100267,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1800100268,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次上場時場地招式計量槽加速",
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
        "cell": 1800100269,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時物理招式增強２",
        "effect": {
          "id": 17069802,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1800100270,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手防禦降幅威力↑",
        "effect": {
          "id": 13013801,
          "notes": "官方效果資料（PassiveSkillElement 13013801）：對手防禦每降低 1 階，招式威力 +5%，最多 +30%。",
          "power": [
            {
              "cap": 0.3,
              "perStage": 0.05,
              "scope": "move",
              "stat": "def",
              "value": 0,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1800100271,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800100272,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "moveId": 583,
        "kind": "power",
        "value": 4,
        "name": "嬉鬧：威力+4"
      },
      {
        "cell": 1800100273,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "moveId": 583,
        "kind": "power",
        "value": 4,
        "name": "嬉鬧：威力+4"
      },
      {
        "cell": 1800100274,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "moveId": 583,
        "kind": "power",
        "value": 4,
        "name": "嬉鬧：威力+4"
      },
      {
        "cell": 1800100275,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "moveId": 583,
        "kind": "passive",
        "name": "嬉鬧：招式後招式計量槽增加３",
        "effect": {
          "id": 12020103,
          "notes": "40％機率，依「有機率的追加效果」設定（預設當作沒發生）。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 583,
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
        "cell": 1800100276,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "moveId": 583,
        "kind": "accuracy",
        "value": 10,
        "name": "嬉鬧：命中率+10"
      },
      {
        "cell": 1800100277,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "moveId": 583,
        "kind": "passive",
        "name": "嬉鬧：下降機率提升４",
        "effect": {
          "id": 22010304,
          "statDropChanceMultiplier": 5,
          "notes": "下降機率提升４：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（４階 ×５），這是推測。只提高嬉鬧本身的追加效果：嬉鬧的攻擊−1 10% → 50%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800100278,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 3,
        "moveId": 583,
        "kind": "passive",
        "name": "嬉鬧：效果絕佳時威力提升５",
        "effect": {
          "id": 13010405,
          "notes": "等級 5 → +50%（段位×10%，遊戲資料表沒有給明確倍率）。",
          "power": [
            {
              "cond": "superEffective",
              "scope": "move",
              "value": 0.5,
              "moveId": 583
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1800100279,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "moveId": 583,
        "kind": "passive",
        "name": "嬉鬧：攻擊時攻擊下降９",
        "effect": {
          "id": 18048309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 583,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1800100280,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800100281,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800100282,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "攻擊下降無效",
        "effect": {
          "id": 18020101,
          "notes": "對手的招式或被動造成這個效果時會擋下來。",
          "statImmune": [
            "atk"
          ]
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1800100283,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800100284,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "moveId": 6113,
        "kind": "power",
        "value": 4,
        "name": "巨獸斬・蒼牙：威力+4"
      },
      {
        "cell": 1800100285,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "moveId": 6113,
        "kind": "power",
        "value": 4,
        "name": "巨獸斬・蒼牙：威力+4"
      },
      {
        "cell": 1800100286,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6113,
        "kind": "power",
        "value": 4,
        "name": "巨獸斬・蒼牙：威力+4"
      },
      {
        "cell": 1800100287,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "打倒對手時下次效果絕佳威力提升",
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
          "notes": "「使出招式打倒對手時」以 afterKO 觸發（這次行動打倒至少一個對手）；拍組招式、拍組極巨化招式打倒的不算：遊戲資料的條件是招式（u4=67 u8=2；拍組招式是 u8=3，拍組極巨化招式是 u8=4）。"
        },
        "encoded": true,
        "desc": "使出招式打倒對手時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1800100288,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "moveId": 12446,
        "kind": "passive",
        "name": "能量百分百！：招式後招式次數回復２",
        "effect": {
          "id": 13060202,
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12446,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12446,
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
        "cell": 1800100289,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後下次傷害防禦",
        "effect": {
          "id": 17046901,
          "notes": "「首次使出拍組招式時，讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1800100290,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依速度升幅拍組招式↑",
        "effect": {
          "id": 16010501,
          "notes": "依官方效果資料（PassiveSkillElement 16010501），速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。",
          "power": [
            {
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "scope": "sync",
              "stat": "spe",
              "value": 0
            }
          ]
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1800100291,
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
        "cell": 1800100292,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800100293,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "沙暴無效",
        "effect": {
          "id": 20010101,
          "notes": "不受沙暴傷害：引擎不模擬沙暴對我方的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1800100294,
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
        "cell": 1800100295,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "moveId": 781,
        "kind": "power",
        "value": 2,
        "name": "巨獸斬：威力+2"
      },
      {
        "cell": 1800100296,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "moveId": 781,
        "kind": "passive",
        "name": "巨獸斬：招式後招式計量槽增加３",
        "effect": {
          "id": 12020103,
          "notes": "40％機率，依「有機率的追加效果」設定（預設當作沒發生）。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 781,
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
        "cell": 1800100297,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "moveId": 781,
        "kind": "power",
        "value": 2,
        "name": "巨獸斬：威力+2"
      },
      {
        "cell": 1800100298,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 781,
        "kind": "power",
        "value": 2,
        "name": "巨獸斬：威力+2"
      },
      {
        "cell": 1800100299,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "寶可夢出招後速度↑Ｇ９",
        "effect": {
          "id": 18093609,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1800100300,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "atk",
        "value": 30,
        "name": "攻擊+30"
      },
      {
        "cell": 1800100301,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "被拍組招式攻擊時賦予物理增強(２)９",
        "effect": {
          "id": 17081309,
          "triggers": [
            {
              "on": "hitBySync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到拍組招式攻擊時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1800100302,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "moveId": 116300,
        "kind": "power",
        "value": 25,
        "name": "妖精王之劍所揮出之鋼之衝擊：威力+25"
      },
      {
        "cell": 1800100303,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "moveId": 116300,
        "kind": "power",
        "value": 25,
        "name": "妖精王之劍所揮出之鋼之衝擊：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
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
        "notes": "專屬幸運技能餅乾（itemId 540000000544，PotentialLot 707007，三選一之一）。"
      },
      {
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
        "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。專屬幸運技能餅乾（itemId 540000000544，PotentialLot 707007，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 速戰型、EX體系 技術型（PoMaTools trainer.role 4、exRole 3）。首次推出日期 2025-02-26 取自 PoMaTools 的 _startDate（1740549600000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "Monster 20244000004 的 MonsterBase 形態 80001（monster_form「劍之王」），所以名稱寫成「蒼響（劍之王）」；同訓練家另有 10244000001（Trainer 表另一組，這裡不收）。MonsterVariation 沒有這組的超級進化、極巨化或太晶化資料，max 為 null。",
      "「妖精王之劍所揮出之鋼之衝擊」的「對手的防禦降低得越多，威力就越大」依引擎既有的 powerByTargetDrops 計算（降滿 6 階 ×2）。",
      "「巨獸斬」「巨獸斬・蒼牙」的氣魄條件用 foeSyncBuff：對手使出過拍組招式就成立；計算頁可以加一筆對手的拍組招式，或手動打開「對手氣魄提高」。",
      "「效果絕佳時威力提升５」等沒有倍率數字的石盤，依先例估算：段位 × 10%（５ → +50%）。「依對手防禦降幅威力↑」依官方效果資料 13013801，招式每階 +5%、最多 +30%。「依速度升幅拍組招式↑」依官方效果資料 16010501 逐階計算。",
      "「招式後招式計量槽增加」（40％）、「攻擊時招式計量槽增加」（60％）、「招式後招式次數回復」（30％）依「有機率的追加效果」設定，預設當作沒發生。",
      "石盤「嬉鬧：下降機率提升４」依「等級＋1」約定編成 ×５（嬉鬧降攻擊 10% → 50%），是推測。石盤未編碼：首次拍組招式後下次傷害防禦、沙暴無效。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得 1 種（itemId 540000000544，PotentialLot 707007，三選一）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
