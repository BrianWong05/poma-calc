/* 阿蜜（2022冬季）＆電龍 — 來源：brybry 遊戲資料表（trainerId 10113410000，2026-12-14 取得，首次推出 2022-12-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10113410000",
    "releaseDate": "2022-12-14",
    "name": "阿蜜（2022冬季）＆電龍",
    "short": "阿蜜（2022冬季）",
    "mon": "電龍",
    "type": "electric",
    "weak": "ground",
    "role": "support",
    "exRole": "field",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "電",
      "城都",
      "道館館主",
      "季節服裝",
      "寶可全能競技賽"
    ],
    "themeSkills": [
      {
        "tag": "電",
        "hp": 60
      },
      {
        "tag": "城都",
        "hp": 13
      },
      {
        "tag": "道館館主",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "寶可全能競技賽",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        101,
        179,
        254,
        551,
        615,
        679,
        871
      ],
      "atk": [
        6,
        24,
        42,
        108,
        120,
        132,
        168
      ],
      "def": [
        21,
        57,
        90,
        222,
        250,
        278,
        362
      ],
      "spa": [
        7,
        30,
        51,
        139,
        155,
        171,
        219
      ],
      "spd": [
        21,
        57,
        90,
        222,
        250,
        278,
        362
      ],
      "spe": [
        11,
        48,
        84,
        227,
        255,
        283,
        367
      ]
    },
    "megaScale": {
      "atk": 100,
      "def": 120,
      "spa": 100,
      "spd": 120,
      "spe": 100
    },
    "moves": [
      {
        "id": 84,
        "name": "電擊",
        "desc": "有１０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 17,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 19160,
        "name": "絕佳強化",
        "desc": "讓我方變成下次效果絕佳威力提升狀態。",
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
            "op": "seNext",
            "who": "allyTarget"
          }
        ]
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
        "id": 11139,
        "name": "照射溫柔之光",
        "desc": "提高我方的防禦和特防３階段。讓我方變成附帶回復狀態。讓我方變成挺住狀態。",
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
            "stat": "def",
            "n": 3
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spd",
            "n": 3
          }
        ],
        "notes": "「讓我方變成附帶回復狀態」「讓我方變成挺住狀態」引擎沒有對應機制，未模擬（只編了防禦、特防提高３階段）。"
      }
    ],
    "sync": {
      "id": 63900,
      "name": "雪夜中的指引之電之光線",
      "desc": "變成超級電龍直到對戰結束。",
      "group": "sync",
      "type": "electric",
      "cat": "spec",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "notes": "變成超級電龍：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。"
    },
    "max": null,
    "passives": [
      {
        "id": 17040201,
        "name": "無傷上場時挺住",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。",
        "notCounted": "挺住狀態：不計算我方受到的傷害。",
        "notes": "超級進化後被動 1 換成 17049901「首次上場時附帶回復」，見下方。"
      },
      {
        "id": 18102609,
        "name": "訓練家出招後防禦特防提升９",
        "desc": "在訓練家使出招式時，會提高自己的防禦和特防１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "if": "notMega",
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
        "notes": "「在訓練家使出招式時」依自己的訓練家招式解讀（afterTrainer）。超級進化後這個被動換成 18102709（提高２階段），所以此觸發限定 if: notMega。"
      },
      {
        "id": 18102809,
        "name": "訓練家出招後擊中要害率提升Ｇ９",
        "desc": "在訓練家使出招式時，會提高我方全體拍組的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「在訓練家使出招式時，提高我方全體拍組的擊中要害率１階段」以 afterTrainer 編碼；擊中要害率階數（遊戲資料 MoveAndPassiveSkillDigit 為 1）以 crit 階級表示。"
      },
      {
        "id": 17049901,
        "name": "首次上場時附帶回復",
        "desc": "首次上場時，會讓自己變成附帶回復狀態。",
        "notCounted": "附帶回復狀態：模擬器沒有這個狀態。",
        "notes": "超級電龍型態的被動（MonsterVariation form 1 passive1Id，取代 17040201）。"
      },
      {
        "id": 18102709,
        "name": "訓練家出招後防禦特防提升２階段９",
        "desc": "在訓練家使出招式時，會提高自己的防禦和特防２階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "if": "mega",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "def",
                "n": 2
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spd",
                "n": 2
              }
            ]
          }
        ],
        "notes": "超級電龍型態的被動（MonsterVariation form 1 passive2Id，取代 18102609）：訓練家出招後自己的防禦和特防提高２階段，以 if: mega 編碼；超級進化前仍是 18102609 的１階段。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011341000,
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
        "cell": 1011341001,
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
        "cell": 1011341002,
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
        "cell": 1011341003,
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
        "cell": 1011341004,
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
        "cell": 1011341005,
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
        "cell": 1011341006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011341007,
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
        "cell": 1011341008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1011341009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011341010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "電擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 84,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 84,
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
        "cell": 1011341011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "電氣場地時招式計量槽加速２",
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
          ]
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1011341012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1011341013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "電擊：異常機率提升２",
        "kind": "passive",
        "moveId": 84,
        "effect": {
          "id": 22010102,
          "moveId": 84,
          "statusChanceMultiplier": 3,
          "statusFamily": "abnormal",
          "notes": "依官方效果資料 22010102，成功率變成 3 倍（電擊麻痺 10% 變 30%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1011341014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時賦予對手麻痺９",
        "kind": "passive",
        "effect": {
          "id": 17048009,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "paralysis"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會讓剛才來攻擊自己的對手陷入麻痺狀態。"
      },
      {
        "cell": 1011341015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "電氣場地時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17042801,
          "notes": "電氣場地時寶可夢每次行動後回復自己的 HP：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1011341016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時攻擊特攻提升Ｇ４",
        "kind": "passive",
        "effect": {
          "id": 18091004,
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
                        "stat": "atk",
                        "n": 1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "spa",
                        "n": 1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "atk",
                        "n": 1
                      },
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "spa",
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
        "desc": "受到招式攻擊時，有５０％的機率會提高我方全體拍組的攻擊或特攻１階段，或是兩種皆會提高１階段。"
      },
      {
        "cell": 1011341017,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011341018,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011341019,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011341020,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1011341021,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "防禦下降無效",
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
        "cell": 1011341022,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "特防下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1011341023,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "絕佳強化：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19160,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011341024,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15010301,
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
        "cell": 1011341025,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後場地招式計量槽加速",
        "kind": "passive",
        "effect": {
          "id": 19020501,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1011341026,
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
        "cell": 1011341027,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011341028,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011341029,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "麻痺無效",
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
        "cell": 1011341030,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1011341031,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1011341032,
        "x": 3,
        "y": -5,
        "z": 2,
        "energy": 7,
        "orbs": 84,
        "name": "HP+40",
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1011341033,
        "x": 2,
        "y": -5,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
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
        "cell": 1011341034,
        "x": 1,
        "y": -5,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "傷藥：招式後招式次數回復２",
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011341035,
        "x": 3,
        "y": -6,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "傷藥：招式後招式次數回復２",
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011341036,
        "x": 2,
        "y": -6,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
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
        "cell": 1011341037,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011341038,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011341039,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011341040,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1011341041,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "上場時攻擊提升Ｇ１",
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
        "cell": 1011341042,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "上場時特攻提升Ｇ１",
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
        "cell": 1011341043,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "照射溫柔之光：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11139,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11139,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11139,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011341044,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "照射溫柔之光：我方中招後賦予物理增強(１)９",
        "kind": "passive",
        "moveId": 11139,
        "effect": {
          "id": 17048809,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11139,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1011341045,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "照射溫柔之光：我方中招後賦予特殊增強(１)９",
        "kind": "passive",
        "moveId": 11139,
        "effect": {
          "id": 17061309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11139,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1011341046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "雪夜中的指引之電之光線：威力+25",
        "kind": "power",
        "moveId": 63900,
        "value": 25
      },
      {
        "cell": 1011341047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "雪夜中的指引之電之光線：威力+25",
        "kind": "power",
        "moveId": 63900,
        "value": 25
      },
      {
        "cell": 1800102777,
        "x": -4,
        "y": 3,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "雪夜中的指引之電之光線：威力+30",
        "kind": "power",
        "moveId": 63900,
        "value": 30
      },
      {
        "cell": 1800102778,
        "x": -4,
        "y": 2,
        "z": 2,
        "energy": 0,
        "orbs": 5,
        "name": "雪夜中的指引之電之光線：威力+30",
        "kind": "power",
        "moveId": 63900,
        "value": 30
      },
      {
        "cell": 1800102779,
        "x": -4,
        "y": 1,
        "z": 3,
        "energy": 0,
        "orbs": 5,
        "name": "雪夜中的指引之電之光線：威力+30",
        "kind": "power",
        "moveId": 63900,
        "value": 30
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
        "notes": "阿蜜（２０２２冬季）專用的塔專用潛能餅乾（itemId 540000000392，PotentialLot 707005，三選一之一；PoMaTools 顯示的餅乾名稱 ID 是 540000000139）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        ],
        "notes": "阿蜜（２０２２冬季）專用的塔專用潛能餅乾（itemId 540000000392，PotentialLot 707005，三選一之一；PoMaTools 顯示的餅乾名稱 ID 是 540000000139）。"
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
        ],
        "notes": "阿蜜（２０２２冬季）專用的塔專用潛能餅乾（itemId 540000000392，PotentialLot 707005，三選一之一；PoMaTools 顯示的餅乾名稱 ID 是 540000000139）。"
      }
    ],
    "notes": [
      "Trainer 表 role 2、exRole：Trainer 表沒有 exRole／EX 欄位，採 PoMaTools meta.exRole 5（這組拍組在 v2.70 之後才有 EX 體系；exRoleDate 2026-07-07）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role support、exRole field。",
      "分類 seasonal：Trainer 表 exclusivity 是 3、scoutMethod 是 1，和 PoMaTools meta.exclusivity 3 一致。首次推出日期 2022-12-14 取自 PoMaTools sync_meta_list 的 meta._startDate（UTC 06:00，2022-12-14 06:00:00Z），資料版本 brybry 2.75。",
      "沒有極巨化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有這組拍組、MonsterVariation 只有 form 1），所以 max、saPassive 為 null。",
      "超級進化：MonsterVariation 有 form 1（超級電龍：防禦、特防 ×1.2，攻擊、特攻、速度 ×1；招式、屬性、弱點、拍組招式欄都是 -1，沒有改變；被動 17040201 換成 17049901「首次上場時附帶回復」、18102609 換成 18102709「訓練家出招後防禦特防提升２階段」）。拍組招式「雪夜中的指引之電之光線」讓電龍超級進化，megaScale 依 form 1 的倍率編碼（引擎在第一次拍組招式之前套用）；超級進化後「上場時」類的石盤（上場時攻擊提升Ｇ１、上場時特攻提升Ｇ１）會再觸發一次，「首次上場時」類不會。",
      "超級進化換被動以 if: mega／notMega 編碼：18102609 限定超級進化前、18102709 限定超級進化後，兩者放在 passives（18102709、17049901 是型態被動，附在 passives 尾端）；挺住（17040201）和附帶回復（17049901）引擎沒有對應機制，未模擬。",
      "絕佳強化、傷藥是 Move.user 為寶可夢、u3 為 2 的道具招式（group item），照射溫柔之光是訓練家招式：石盤「招式後招式次數回復２」「我方中招後賦予物理／特殊增強(１)９」掛在它們身上，因此用 afterTrainer 加 moveId（機率效果依「有機率的追加效果」設定）。照射溫柔之光的「附帶回復」「挺住」狀態未模擬。",
      "機率效果：電擊麻痺（10%）、石盤「招式後招式計量槽增加３」（40%）、「招式後招式次數回復２」（30%）都依「有機率的追加效果」設定（預設當作沒發生）。「異常機率提升２」依官方效果資料（statusChanceMultiplier 3，電擊麻痺 10% 變 30%）。",
      "沒有模擬的被動：電氣場地時ＨＰ回復１、ＨＰ回復招式回復量增加（HP 回復不影響輸出）。石盤「解除妨害狀態」以 cureFirst、麻痺無效以 immune、防禦／特防下降無效以 statImmune 編碼。",
      "石盤共 51 格，其中 1800102777～1800102779 是之後追加的拍組招式威力 +30 格（scheduleId chara_7040_0520_FOREVER），已一併收錄。",
      "專屬幸運技能（PotentialItem 540000000392，PotentialLot 707005，三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３；PoMaTools 顯示的塔餅乾名稱 ID 是 540000000139，這裡以遊戲資料的 PotentialItem 為準。",
      "主題技能數值（電 HP+60、城都 +13、道館館主 +13、季節服裝 +15、寶可全能競技賽 +15）和 PoMaTools 的 themes 一致。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
