/* 婉龍（2024秋季）＆雪妖女 — 來源：brybry 遊戲資料表（trainerId 10024400000，2026-12-14 取得，首次推出 2024-10-17）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10024400000",
    "releaseDate": "2024-10-17",
    "name": "婉龍（2024秋季）＆雪妖女",
    "short": "婉龍（2024秋季）",
    "mon": "雪妖女",
    "type": "ice",
    "weak": "rock",
    "role": "tech",
    "exRole": "sprint",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "冰",
      "合眾",
      "四天王",
      "季節服裝",
      "眼鏡"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "type": "ice",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "合眾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "四天王",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "眼鏡",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        108,
        184,
        256,
        542,
        602,
        662,
        842
      ],
      "atk": [
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "def": [
        14,
        37,
        58,
        146,
        162,
        178,
        226
      ],
      "spa": [
        16,
        75,
        132,
        352,
        400,
        448,
        592
      ],
      "spd": [
        14,
        37,
        58,
        146,
        162,
        178,
        226
      ],
      "spe": [
        14,
        50,
        83,
        215,
        243,
        271,
        355
      ]
    },
    "moves": [
      {
        "id": 181,
        "name": "細雪",
        "desc": "有１０％的機率會讓對手陷入冰凍狀態。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 16,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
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
        "id": 258,
        "name": "冰雹",
        "desc": "會將天氣變成冰雹。",
        "group": "move",
        "type": "ice",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "hail",
            "ex": false
          }
        ]
      },
      {
        "id": 6085,
        "name": "咒冰之暴風雪",
        "desc": "【開放條件】天氣變成冰雹時【封印條件】冰雹被解除時當對手的能力處於降低狀態時，還會再讓該能力降低的幅度變成２倍。讓對手陷入冰凍狀態。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "ice",
        "cat": "spec",
        "power": 300,
        "acc": 100,
        "gauge": 4,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "doubleStages",
            "who": "hitTargets"
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze"
          }
        ],
        "requires": {
          "k": "weather",
          "key": "hail"
        },
        "requiresLabel": "天氣變成冰雹時",
        "notes": "開放條件「天氣變成冰雹時」、封印條件「冰雹被解除時」以「需要冰雹天氣」表示：場上有冰雹才能使出，封印後再開放的循環未模擬。攻擊必定會命中（引擎本來就當作命中）。「當對手的能力處於降低狀態時，還會再讓該能力降低的幅度變成２倍」用 doubleStages 表示，在這一招的傷害之後才加倍（最多 −6）；「讓對手陷入冰凍狀態」遊戲資料沒有機率數字，編成必定冰凍。"
      },
      {
        "id": 10249,
        "name": "請接受我的採訪",
        "desc": "提高自己的特攻４階段。提高自己的擊中要害率２階段。讓自己變成附帶回復狀態。",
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
            "stat": "crit",
            "n": 2
          }
        ],
        "notes": "「讓自己變成附帶回復狀態」只影響我方 HP，未模擬。"
      }
    ],
    "sync": {
      "id": 111200,
      "name": "記敘雪山遊魂之冰之光線",
      "desc": "對手的能力降低得越多，威力就越大。",
      "group": "sync",
      "type": "ice",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "atk",
        "def",
        "spa",
        "spd",
        "spe",
        "acc",
        "eva"
      ],
      "notes": "「對手的能力降低得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops 計算（所有降低的階數合計，每階約加 1/(6×7)，最多 ×2），沿用既有拍組檔對同一招式效果的寫法。"
    },
    "max": null,
    "passives": [
      {
        "id": 99019201,
        "name": "小說家聊怪談",
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的閃避率２階段。在寶可夢首次使出變化招式時，會降低對手全體拍組的命中率２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "eva",
                "n": 2
              },
              {
                "op": "stat",
                "who": "opps",
                "stat": "acc",
                "n": -2
              }
            ]
          }
        ],
        "notes": "「在寶可夢首次使出變化招式時」編成寶可夢第一次使出變化招式（只有冰雹；細雪、咒冰之暴風雪是攻擊招式，訓練家招式不算）。"
      },
      {
        "id": 18117309,
        "name": "攻擊時能力下降３次９",
        "desc": "使出招式攻擊成功時會發揮下列效果３次。降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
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
                "n": -1,
                "times": 3
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 17013901,
        "name": "冰雹無效Ｇ",
        "desc": "我方全體拍組不會受到冰雹所造成的傷害。",
        "notes": "我方全體拍組不會受到冰雹的傷害：只影響我方 HP，未模擬。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1002440000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002440001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002440002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002440003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002440004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002440005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002440006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002440007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002440008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002440009,
        "x": 3, "y": 1, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "細雪：威力+2",
        "kind": "power",
        "moveId": 181,
        "value": 2
      },
      {
        "cell": 1002440010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "細雪：威力+2",
        "kind": "power",
        "moveId": 181,
        "value": 2
      },
      {
        "cell": 1002440011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "細雪：威力+2",
        "kind": "power",
        "moveId": 181,
        "value": 2
      },
      {
        "cell": 1002440012,
        "x": 3, "y": 2, "z": -5,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002440013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "細雪：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 181,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 181,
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
        "cell": 1002440014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後命中閃避下降Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 18118202,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "acc",
                  "n": -2
                },
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "eva",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會降低對手全體拍組的命中率和閃避率２階段。"
      },
      {
        "cell": 1002440015,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "首次危機時ＨＰ回復２",
        "kind": "passive",
        "effect": {
          "id": 11010102,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1002440016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次上場時７種能力下降Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18118001,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "def",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spa",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spd",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spe",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "acc",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "eva",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "首次上場時降低對手全體拍組攻擊、防禦、特攻、特防、速度、命中率和閃避率各 1 階段。"
        },
        "encoded": true,
        "desc": "首次上場時，會降低對手全體拍組的攻擊、防禦、特攻、特防、速度、命中率和閃避率１階段。"
      },
      {
        "cell": 1002440017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002440018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002440019,
        "x": -2, "y": 0, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "咒冰之暴風雪：威力+2",
        "kind": "power",
        "moveId": 6085,
        "value": 2
      },
      {
        "cell": 1002440020,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "咒冰之暴風雪：威力+2",
        "kind": "power",
        "moveId": 6085,
        "value": 2
      },
      {
        "cell": 1002440021,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "咒冰之暴風雪：威力+2",
        "kind": "power",
        "moveId": 6085,
        "value": 2
      },
      {
        "cell": 1002440022,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "請接受我的採訪：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10249,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10249,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10249,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002440023,
        "x": -3, "y": -1, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "請接受我的採訪：招式後要害率提升１",
        "kind": "passive",
        "moveId": 10249,
        "effect": {
          "id": 18094401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10249,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1002440024,
        "x": -1, "y": -2, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依特攻升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16014401,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲表沒有給數字。依 PoMaTools 規則（16014401 屬於單一能力拍組招式系列，上限 +100%）和既有拍組檔的寫法：每提高 1 階特攻，拍組招式威力 +16.7%，最多 +100%；這是推測。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1002440025,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後同步招式回復１",
        "kind": "passive",
        "effect": {
          "id": 13061101,
          "restoreFirstBuddy": true
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。"
      },
      {
        "cell": 1002440026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002440027,
        "x": 3, "y": -2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "咒冰之暴風雪：威力+2",
        "kind": "power",
        "moveId": 6085,
        "value": 2
      },
      {
        "cell": 1002440028,
        "x": 2, "y": -2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "咒冰之暴風雪：威力+2",
        "kind": "power",
        "moveId": 6085,
        "value": 2
      },
      {
        "cell": 1002440029,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002440030,
        "x": 3, "y": -3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "冰雹：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 258,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 258,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 258,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。冰雹是寶可夢的變化招式，用 afterMove。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002440031,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "冰雹時妨害狀態無效",
        "kind": "passive",
        "effect": {
          "id": 17014401,
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": { "k": "weather", "key": "hail" }
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1002440032,
        "x": 1, "y": -3, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰雹時攻擊時特防下降９",
        "kind": "passive",
        "effect": {
          "id": 18118109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "weather",
                "key": "hail"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹且使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1002440033,
        "x": 3, "y": -4, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "冰雹時異常無效",
        "kind": "passive",
        "effect": {
          "id": 17013001,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": { "k": "weather", "key": "hail" }
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，不會陷入異常狀態。"
      },
      {
        "cell": 1002440034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰雹：招式後賦予拍組招式增強(４)９",
        "kind": "passive",
        "moveId": 258,
        "effect": {
          "id": 17073309,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 258,
              "do": [
                {
                  "op": "upNext",
                  "n": 4,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。冰雹是寶可夢的變化招式，用 afterMove。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次拍組招式威力增強４階段。"
      },
      {
        "cell": 1002440035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002440036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002440037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002440038,
        "x": -3, "y": 4, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "細雪：威力+2",
        "kind": "power",
        "moveId": 181,
        "value": 2
      },
      {
        "cell": 1002440039,
        "x": -2, "y": 4, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "細雪：威力+2",
        "kind": "power",
        "moveId": 181,
        "value": 2
      },
      {
        "cell": 1002440040,
        "x": -3, "y": 5, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002440041,
        "x": -1, "y": 4, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1002440042,
        "x": -2, "y": 5, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "冰雹時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040301,
          "notes": "冰雹時每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為冰雹時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1002440043,
        "x": -3, "y": 6, "z": -3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "冰雹時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010502,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002440044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰雹時間延長５",
        "kind": "passive",
        "effect": {
          "id": 19025205,
          "extends": [
            {
              "field": "weather",
              "key": "hail",
              "sec": 50
            }
          ],
          "notes": "延長 N × 10 秒（等級 5 → 50 秒）。"
        },
        "encoded": true,
        "desc": "天氣變成冰雹的瞬間在場上時，會延長冰雹的持續時間。"
      },
      {
        "cell": 1002440045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰雹時威力提升Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 13080702,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "weather",
                "key": "hail"
              },
              "who": "allies"
            }
          ],
          "notes": "等級 2 → 我方全體拍組招式威力 +20%（Ｇ系列的基本倍率：等級 × 10%，沿用既有拍組檔的編碼；遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1002440046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "記敘雪山遊魂之冰之光線：威力+25",
        "kind": "power",
        "moveId": 111200,
        "value": 25
      },
      {
        "cell": 1002440047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "記敘雪山遊魂之冰之光線：威力+25",
        "kind": "power",
        "moveId": 111200,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex16010904",
        "id": 16010904,
        "name": "冰雹時拍組招式威力提升４",
        "desc": "當天氣為冰雹時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "weather",
              "key": "hail"
            }
          }
        ],
        "notes": "婉龍（２０２４秋季）專用潛能餅乾１（itemId 540000000076，PotentialLot 60092）。冰雹時拍組招式威力提升４ = 階級 4 × 10%（引擎通用規則）。"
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
        "notes": "專用潛能餅乾（itemId 540000000516，PotentialLot 707006 三選一之一）。擊中要害時威力提升３ = 階級 3 × 10%。"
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
        "notes": "專用潛能餅乾（itemId 540000000516，PotentialLot 707006 三選一之一）。拍組招式效果絕佳時威力↑５ = 階級 5 × 10%。"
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
        ],
        "notes": "專用潛能餅乾（itemId 540000000516，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 技術型（Trainer.role 3，引擎 tech）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 衝刺型取自 PoMaTools（meta.exRole 4，v2.70 之後才開放）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2024-10-17 取自 PoMaTools 的 _startDate（UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null，也沒有 megaScale／teraScale。",
      "「請接受我的採訪」是訓練家招式，不耗計量槽（gauge 0），使用次數 1 次；石盤上掛在它身上的被動（招式後招式次數回復２、招式後要害率提升１）依規則用 afterTrainer 加 moveId。「冰雹」是寶可夢的變化招式（耗 2 條計量槽，使用次數 2 次），掛在它身上的被動用 afterMove。",
      "「咒冰之暴風雪」是同步招式：開放條件「天氣變成冰雹時」、封印條件「冰雹被解除時」以 requires（需要冰雹天氣）表示，使用次數 1 次、消耗 4 條計量槽；「當對手的能力處於降低狀態時，還會再讓該能力降低的幅度變成２倍」用 doubleStages 表示；「讓對手陷入冰凍狀態」遊戲資料沒有機率數字，編成必定冰凍。",
      "沒有模擬的被動：冰雹時 HP 回復、我方全體不會受到冰雹傷害（只影響我方 HP）。「攻擊時能力下降３次９」是遊戲隨機抽一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "「細雪」冰凍 10%、「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30% 依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "「依特攻升幅拍組招式↑」每階 16.7%、最多 100% 沿用其他拍組檔對同一被動的寫法（遊戲表沒有直接給倍率，PoMaTools 規則該被動上限 +100%）；「冰雹時威力提升Ｇ２」用等級 × 10% = +20%（FORMAT.md 的規則）；「冰雹時招式計量槽加速２」的加速值 2 沿用等級 = 加速值的既有寫法；「冰雹時間延長５」延長 N × 10 秒 = 50 秒。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能共兩種餅乾：婉龍（２０２４秋季）專用潛能餅乾１（PotentialItem 540000000076，PotentialLot 60092，冰雹時拍組招式威力提升４）和專用潛能餅乾（PotentialItem 540000000516，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
