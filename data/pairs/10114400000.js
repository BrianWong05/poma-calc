/* 娜姿（2022新春）＆鈴鐺響 — 來源：brybry 遊戲資料表（trainerId 10114400000，2026-12-14 取得，首次推出 2022-01-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10114400000",
    "releaseDate": "2022-01-01",
    "name": "娜姿（2022新春）＆鈴鐺響",
    "short": "娜姿（2022新春）",
    "mon": "鈴鐺響",
    "type": "psychic",
    "weak": "bug",
    "role": "support",
    "exRole": "field",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "超能力",
      "關都",
      "季節服裝",
      "不可思議的力量"
    ],
    "themeSkills": [
      {
        "tag": "超能力",
        "hp": 60
      },
      {
        "tag": "關都",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "不可思議的力量",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        94,
        175,
        253,
        561,
        625,
        689,
        881
      ],
      "atk": [
        8,
        19,
        28,
        72,
        80,
        88,
        112
      ],
      "def": [
        20,
        50,
        77,
        187,
        211,
        235,
        307
      ],
      "spa": [
        13,
        28,
        43,
        98,
        110,
        122,
        158
      ],
      "spd": [
        20,
        50,
        77,
        187,
        211,
        235,
        307
      ],
      "spe": [
        17,
        59,
        98,
        252,
        284,
        316,
        412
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
        "id": 19031,
        "name": "特攻強化Ｇ",
        "desc": "提高我方全體拍組的特攻２階段。",
        "group": "item",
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
            "who": "allies",
            "stat": "spa",
            "n": 2
          }
        ]
      },
      {
        "id": 19870,
        "name": "神秘防守",
        "desc": "讓我方場地變成異常狀態防禦狀態。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "guardField",
            "kind": "status"
          }
        ]
      },
      {
        "id": 11144,
        "name": "沉澱心靈……",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。讓我方變成挺住狀態。",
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
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ],
        "notes": "回復我方 HP（約最大 HP 的 40%）用 healMaxHp 表示；「讓我方變成挺住狀態」引擎沒有挺住狀態，未模擬。"
      }
    ],
    "sync": {
      "id": 86700,
      "name": "願來年平穩寧靜之超能力光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "psychic",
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
        "id": 17046202,
        "name": "訓練家出招後賦予特殊增強(１)Ｇ２",
        "desc": "在訓練家使出招式時，有３０％的機率會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1,
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。引擎的 afterTrainer 包含訓練家招式和道具類招式（特攻強化Ｇ、神秘防守）。"
      },
      {
        "id": 18097202,
        "name": "攻擊時要害率提升Ｇ２",
        "desc": "使出招式攻擊成功時，有３０％的機率會提高我方全體拍組的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 1,
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 22010204,
        "name": "妨害機率提升４",
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 5,
        "statusFamily": "interference",
        "notes": "妨害機率提升４：依官方效果資料 22010204，成功率變成 5 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：念力的混亂 10% → 50%。依「有機率的追加效果」設定。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011440000,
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
        "cell": 1011440001,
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
        "cell": 1011440002,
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
        "cell": 1011440003,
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
        "cell": 1011440004,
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
        "cell": 1011440005,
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
        "cell": 1011440006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011440007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011440008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011440009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011440010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "念力：威力+4",
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1011440011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "念力：寶可夢出招後速度↑Ｇ２",
        "kind": "passive",
        "moveId": 93,
        "effect": {
          "id": 18093602,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 93,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1011440012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1011440013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "念力：招式後招式計量槽增加９",
        "kind": "passive",
        "moveId": 93,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 93,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動（官方效果資料 12020109 是 100%）。"
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011440014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "拍組招式後ＨＰ中回復２",
        "kind": "passive",
        "effect": {
          "id": 11010602,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1011440015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "念力：威力+4",
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1011440016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時防禦特防提升Ｇ４",
        "kind": "passive",
        "effect": {
          "id": 18097804,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "def",
                        "n": 1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "spd",
                        "n": 1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "def",
                        "n": 1
                      },
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "spd",
                        "n": 1
                      }
                    ]
                  ],
                  "best": 2,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會提高我方全體拍組的防禦或特防１階段，或是兩種皆會提高１階段。"
      },
      {
        "cell": 1011440017,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011440018,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "念力：威力+4",
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1011440019,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011440020,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "念力：威力+4",
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1011440021,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "沉澱心靈……：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 11144,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1011440022,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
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
        "cell": 1011440023,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1011440024,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "沉澱心靈……：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11144,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11144,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11144,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011440025,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "沉澱心靈……：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 11144,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1011440026,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011440027,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011440028,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011440029,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1011440030,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "念力：威力+4",
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1011440031,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "上場時防禦特防提升１",
        "kind": "passive",
        "effect": {
          "id": 18094801,
          "triggers": [
            {
              "on": "battleStart",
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
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的防禦和特防１階段。"
      },
      {
        "cell": 1011440032,
        "x": 3,
        "y": -5,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "念力：威力+4",
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1011440033,
        "x": 2,
        "y": -5,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "神秘防守：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19870,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19870,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19870,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。神秘防守是道具類招式（group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011440034,
        "x": 1,
        "y": -5,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "神秘防守：招式後解除異常狀態Ｇ",
        "kind": "passive",
        "moveId": 19870,
        "effect": {
          "id": 17030701,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19870,
              "do": [
                {
                  "op": "cure",
                  "who": "allies",
                  "kinds": [
                    "paralysis",
                    "poison",
                    "toxic",
                    "burn",
                    "sleep",
                    "freeze"
                  ]
                }
              ]
            }
          ],
          "notes": "神秘防守是道具類招式（group item），只會觸發 afterTrainer；以解除我方全體異常狀態表示。"
        },
        "encoded": true,
        "desc": "招式成功時，會解除我方全體拍組的異常狀態。"
      },
      {
        "cell": 1011440035,
        "x": 3,
        "y": -6,
        "z": 3,
        "energy": 8,
        "orbs": 96,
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
        "cell": 1011440036,
        "x": 2,
        "y": -6,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後下次不消耗計量槽Ｇ",
        "kind": "passive",
        "effect": {
          "id": 17047201,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "freeNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1011440037,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011440038,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011440039,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011440040,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 7,
        "orbs": 84,
        "name": "特攻強化Ｇ：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19031,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19031,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19031,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。特攻強化Ｇ是道具類招式（group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011440041,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1011440042,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "精神場地時招式計量槽加速１",
        "kind": "passive",
        "effect": {
          "id": 12010701,
          "gaugeAccel": [
            {
              "n": 1,
              "cond": {
                "k": "terrain",
                "type": "psychic"
              }
            }
          ],
          "notes": "精神場地時招式計量槽加速１（沿用其他拍組對同類被動的編碼：加速值 = 階級）。"
        },
        "encoded": true,
        "desc": "當場地為精神場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1011440043,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "精神場地時全種類下降無效",
        "kind": "passive",
        "effect": {
          "id": 18021301,
          "statImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
          "immuneIf": { "k": "terrain", "type": "psychic" }
        },
        "encoded": true,
        "desc": "當場地為精神場地時，所有的能力都不會降低。"
      },
      {
        "cell": 1011440044,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "特攻強化Ｇ：招式後特攻提升Ｇ１",
        "kind": "passive",
        "moveId": 19031,
        "effect": {
          "id": 18048601,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19031,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "特攻強化Ｇ是道具類招式（group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1011440045,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "精神場地時攻擊招式威力↓２",
        "kind": "passive",
        "effect": {
          "id": 13021002,
          "notes": "精神場地時減輕受到招式攻擊的傷害：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為精神場地時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1011440046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "願來年平穩寧靜之超能力光線：威力+25",
        "kind": "power",
        "moveId": 86700,
        "value": 25
      },
      {
        "cell": 1011440047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "願來年平穩寧靜之超能力光線：威力+25",
        "kind": "power",
        "moveId": 86700,
        "value": 25
      },
      {
        "cell": 1011440048,
        "x": 0,
        "y": 2,
        "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+20",
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1011440049,
        "x": 0,
        "y": 4,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "被攻擊時賦予特殊增強(１)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17079709,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。"
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1011440050,
        "x": -2,
        "y": 5,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "首次攻擊時變成精神場地",
        "kind": "passive",
        "effect": {
          "id": 19071201,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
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
        "desc": "首次使出招式攻擊成功時，會將場地變成精神場地。"
      },
      {
        "cell": 1011440051,
        "x": 0,
        "y": -2,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+40",
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1011440052,
        "x": 0,
        "y": -4,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "攻擊時攻擊特攻下降９",
        "kind": "passive",
        "effect": {
          "id": 18116209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1011440053,
        "x": -2,
        "y": -3,
        "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "首次上場時防禦特防↑Ｇ３",
        "kind": "passive",
        "effect": {
          "id": 18126703,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 3
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高我方全體拍組的防禦和特防３階段。"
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
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 輔助型（Trainer.role 2）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 場地型（引擎 field）取自 PoMaTools（meta.exRole 5，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2022-01-01 取自 PoMaTools 的 _startDate（UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null。拍組招式「願來年平穩寧靜之超能力光線」沒有追加效果，只有威力 250。",
      "「特攻強化Ｇ」「神秘防守」在遊戲資料裡是寶可夢使用的道具類招式（Move.user Pokemon、u3=2，不耗計量槽，使用次數各 2 次），引擎歸為 item：石盤上掛在它們身上的招式後效果依規則用 afterTrainer 加 moveId。「沉澱心靈……」是訓練家招式（不耗計量槽，使用次數 2 次），對象是我方單體。",
      "沒有模擬的效果：「沉澱心靈……」的挺住狀態、精神場地時減輕受到的傷害、HP 全滿上場時附帶回復、回復量提升只影響我方 HP 或受到的傷害。",
      "「訓練家出招後賦予特殊增強(１)Ｇ２」「攻擊時要害率提升Ｇ２」「念力：招式後我方全體速度提升」「招式後次數回復」等有機率的效果都依「有機率的追加效果」設定表示（預設當作沒發生）。「妨害機率提升４」依官方效果資料（×５）；「招式後招式計量槽增加９」視為必定發動。「精神場地時招式計量槽加速１」的加速值 1 沿用階級 = 加速值的既有寫法。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000342，PotentialLot 707005 三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。",
      "石盤 cellId 1011440048–1011440053 這 6 格取自遊戲 2.76（AbilityPanel 的時程 chara_8120_0108_FOREVER，2027-01-08 06:00 UTC 開放）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
