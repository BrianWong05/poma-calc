/* 莎娜（偵探）＆鑰圈兒 — 來源：brybry 遊戲資料表（trainerId 10139400000，2026-12-14 取得，首次推出 2023-04-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10139400000",
    "releaseDate": "2023-04-02",
    "name": "莎娜（偵探）＆鑰圈兒",
    "short": "莎娜（偵探）",
    "mon": "鑰圈兒",
    "type": "steel",
    "weak": "ground",
    "role": "support",
    "rarity": 5,
    "category": "special",
    "exRole": null,
    "tags": [
      "鋼",
      "卡洛斯",
      "特別服裝",
      "雙馬尾"
    ],
    "themeSkills": [
      {
        "tag": "鋼",
        "hp": 60
      },
      {
        "tag": "卡洛斯",
        "hp": 13
      },
      {
        "tag": "特別服裝",
        "hp": 15
      },
      {
        "tag": "雙馬尾",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        89,
        157,
        220,
        473,
        529,
        585,
        753
      ],
      "atk": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        12,
        49,
        85,
        228,
        256,
        284,
        368
      ],
      "spa": [
        20,
        47,
        71,
        170,
        190,
        210,
        270
      ],
      "spd": [
        19,
        55,
        88,
        220,
        248,
        276,
        360
      ],
      "spe": [
        13,
        49,
        82,
        214,
        242,
        270,
        354
      ]
    },
    "moves": [
      {
        "id": 33,
        "name": "撞擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 25,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ]
      },
      {
        "id": 429,
        "name": "鏡光射擊",
        "desc": "有３０％的機率會降低對手的命中率１階段。",
        "group": "move",
        "type": "steel",
        "cat": "spec",
        "power": 57,
        "acc": 85,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1,
            "chance": 0.3
          }
        ]
      },
      {
        "id": 11399,
        "name": "好像解開了耶？",
        "desc": "讓我方場地變成變化招式防禦狀態。讓我方場地變成能力下降防禦狀態。提高我方全體拍組的擊中要害率２階段。",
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
            "op": "statGuardField"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          }
        ],
        "notes": "「讓我方場地變成變化招式防禦狀態」只影響我方受到的效果，未模擬。"
      }
    ],
    "sync": {
      "id": 96700,
      "name": "線索已湊齊之鋼之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "steel",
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
        "id": 18070609,
        "name": "攻擊時吸收５種能力中其中１種Ｇ９",
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度中的一種能力１階段，並且等量提高我方全體拍組的能力。",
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
                  "spe"
                ],
                "n": -1,
                "gain": "allies"
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 18070709,
        "name": "被攻擊時吸收５種能力中其中１種９",
        "desc": "受到招式攻擊時，會降低剛才來攻擊自己的對手的攻擊、防禦、特攻、特防、速度中的一種能力１階段，並且等量提高自己的能力。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe"
                ],
                "n": -1,
                "gain": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 18102609,
        "name": "訓練家出招後防禦特防提升９",
        "desc": "在訓練家使出招式時，會提高自己的防禦和特防１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "def",
                "n": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spd",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「在訓練家使出招式時」依自己的訓練家招式解讀（afterTrainer）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1013940000,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013940001,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013940002,
        "x": 0,
        "y": -1,
        "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013940003,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013940004,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013940005,
        "x": 0,
        "y": 1,
        "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013940006,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013940007,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013940008,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013940009,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "撞擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 33,
        "value": 4
      },
      {
        "cell": 1013940010,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "撞擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 33,
        "value": 4
      },
      {
        "cell": 1013940011,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "撞擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 33,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 33,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1013940012,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "撞擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 33,
        "value": 4
      },
      {
        "cell": 1013940013,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "攻擊時賦予束縛４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17061704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50％機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1013940014,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "攻擊時吸收５種能力中其中１種Ｇ４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18070604,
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
                    "spe"
                  ],
                  "n": -1,
                  "gain": "allies",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。50% 機率依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的攻擊、防禦、特攻、特防、速度中的一種能力１階段，並且等量提高我方全體拍組的能力。"
      },
      {
        "cell": 1013940015,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "上場時特攻提升Ｇ１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18093201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1013940016,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿的狀態上場時變成挺住狀態：只影響我方生存，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1013940017,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013940018,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013940019,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013940020,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "撞擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 33,
        "value": 4
      },
      {
        "cell": 1013940021,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "傷藥：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1013940022,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "撞擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 33,
        "value": 4
      },
      {
        "cell": 1013940023,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1013940024,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "傷藥：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1013940025,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1013940026,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013940027,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ]
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1013940028,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013940029,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "鏡光射擊：命中率+5",
        "energy": 3,
        "orbs": 36,
        "kind": "accuracy",
        "moveId": 429,
        "value": 5
      },
      {
        "cell": 1013940030,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "鏡光射擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 429,
        "value": 4
      },
      {
        "cell": 1013940031,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "鏡光射擊：下降機率提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 429,
        "effect": {
          "id": 22010301,
          "statDropChanceMultiplier": 2,
          "notes": "下降機率提升１：依官方效果資料 22010301，成功率變成 2 倍。只提高鏡光射擊本身的追加效果：鏡光射擊的命中率−1 30% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1013940032,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "鏡光射擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 429,
        "value": 4
      },
      {
        "cell": 1013940033,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "鏡光射擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 429,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 429,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1013940034,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "首次拍組招式後５種能力提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18100101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                },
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
        "desc": "首次使出拍組招式時，會提高我方全體拍組的攻擊、防禦、特攻、特防和速度１階段。"
      },
      {
        "cell": 1013940035,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "鏡光射擊：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 429,
        "value": 10
      },
      {
        "cell": 1013940036,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "HP+40",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1013940037,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1013940038,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "鏡光射擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 429,
        "value": 4
      },
      {
        "cell": 1013940039,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "鏡光射擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 429,
        "value": 4
      },
      {
        "cell": 1013940040,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "鏡光射擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 429,
        "value": 4
      },
      {
        "cell": 1013940041,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "首次上場時附帶回復",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17049901,
          "notes": "首次上場時變成附帶回復狀態（持續回復 HP）：不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "首次上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1013940042,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "上場時攻擊提升Ｇ１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18093101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1013940043,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "好像解開了耶？：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11399,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11399,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11399,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1013940044,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "被攻擊時吸收５種能力中其中１種９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18070709,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe"
                  ],
                  "n": -1,
                  "gain": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會降低剛才來攻擊自己的對手的攻擊、防禦、特攻、特防、速度中的一種能力１階段，並且等量提高自己的能力。"
      },
      {
        "cell": 1013940045,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "好像解開了耶？：招式後減輕場地物理傷害９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11399,
        "effect": {
          "id": 19024709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11399,
              "do": [
                {
                  "op": "reductionField",
                  "cat": "phys"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成減輕物理傷害狀態。"
      },
      {
        "cell": 1013940046,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "線索已湊齊之鋼之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 96700,
        "value": 25
      },
      {
        "cell": 1013940047,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "線索已湊齊之鋼之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 96700,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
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
        ]
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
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
        ]
      }
    ],
    "notes": [
      "分類 special（Trainer 表 exclusivity 4、scoutMethod 1；PoMaTools meta.exclusivity 4）。體系 輔助型（Trainer.role 2，引擎 support）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；PoMaTools meta.exRole 為 −1（還沒有 EX 體系），所以 exRole 是 null；PoMaTools 的 hasEX 為 true（有 EX 立繪）。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2023-04-02 取自 PoMaTools 的 _startDate（1680415200000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools 的 specialAwakening／megaEvolution／dynamax／tera 都是 false），所以 max、saPassive 為 null。Trainer 表與 PoMaTools 的屬性（鋼）、弱點（地面）一致。拍組招式「線索已湊齊之鋼之光線」沒有追加效果，威力 250。PoMaTools features.syncMove 為 false，但 Monster 表有拍組招式 96700，這裡照 Monster 表編碼。",
      "「攻擊時吸收５種能力中其中１種」（含石盤的 50％版本）降低的是隨機一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。「被攻擊時吸收５種能力中其中１種」也一樣。沒有模擬的被動：無傷上場時挺住、首次上場時附帶回復只影響我方生存；ＨＰ回復招式回復量增加、好像解開了耶？的變化招式防禦狀態只影響我方受到的效果或 HP。「鏡光射擊：下降機率提升１」依官方效果資料編成 ×２（鏡光射擊降低命中率 30％ → 60％）。",
      "傷藥是寶可夢的道具類招式（Move.user 為寶可夢、u3=2，回復約 40％ HP，用 healMaxHp 表示）、好像解開了耶？是訓練家招式（對象我方場地，使用次數 2 次，不耗計量槽），綁在它們身上的石盤效果用 afterTrainer 加 moveId。",
      "石盤有機率的效果（招式後招式計量槽增加３ 40％、招式後招式次數回復２ 30％、攻擊時賦予束縛４ 50％）和鏡光射擊降低命中率 30％依設定「有機率的追加效果」當作沒發生或發生。石盤未編碼：沙暴無效；「防禦下降無效」用引擎的 statImmune 表示。",
      "專屬幸運技能（塔專用潛能餅乾，道具 540000000410，PotentialLot 707005 三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
