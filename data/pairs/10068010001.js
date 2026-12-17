/* 螺伯＆索財靈（寶箱形態） — 來源：brybry 遊戲資料表（trainerId 10068010001，2026-12-14 取得，首次推出 2024-09-17）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10068010001",
    "releaseDate": "2024-09-17",
    "name": "螺伯＆索財靈（寶箱形態）",
    "short": "螺伯",
    "mon": "索財靈（寶箱形態）",
    "type": "ghost",
    "weak": "dark",
    "role": "support",
    "exRole": "sprint",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "幽靈",
      "帕希歐",
      "太陽眼鏡",
      "鍛鍊精壯的身體"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "hp": 60
      },
      {
        "tag": "帕希歐",
        "hp": 13
      },
      {
        "tag": "太陽眼鏡",
        "hp": 15
      },
      {
        "tag": "鍛鍊精壯的身體",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        92,
        167,
        239,
        525,
        585,
        645,
        825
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
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "spa": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "spe": [
        6,
        42,
        75,
        207,
        235,
        263,
        347
      ]
    },
    "moves": [
      {
        "id": 310,
        "name": "驚嚇",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "ghost",
        "cat": "phys",
        "power": 12,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 109,
        "name": "奇異之光",
        "desc": "讓對手陷入混亂狀態。",
        "group": "move",
        "type": "ghost",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 1
          }
        ]
      },
      {
        "id": 247,
        "name": "暗影球",
        "desc": "有２０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.2
          }
        ]
      },
      {
        "id": 10689,
        "name": "一根寒毛都別想動！",
        "desc": "讓我方場地變成減輕物理傷害狀態。讓我方場地變成減輕特殊傷害狀態。提高我方全體拍組的防禦和特防２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 3,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "reductionField",
            "cat": "phys"
          },
          {
            "op": "reductionField",
            "cat": "spec"
          },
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
    "sync": {
      "id": 111900,
      "name": "傳家寶刀之幽靈光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ghost",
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
        "id": 99019401,
        "name": "支持未來王者的力量",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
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
        "id": 11013101,
        "name": "攻擊混亂中的對手時ＨＰ回復1",
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會回復自己的ＨＰ。",
        "notes": "對手混亂且使出招式攻擊成功時回復自己的 HP，不影響輸出，未編碼。"
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notes": "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1006801100,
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
        "cell": 1006801101,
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
        "cell": 1006801102,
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
        "cell": 1006801103,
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
        "cell": 1006801104,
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
        "cell": 1006801105,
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
        "cell": 1006801106,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1006801107,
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
        "cell": 1006801108,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1006801109,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1006801110,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 247,
        "value": 3,
        "name": "暗影球：威力+3"
      },
      {
        "cell": 1006801111,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 247,
        "value": 3,
        "name": "暗影球：威力+3"
      },
      {
        "cell": 1006801112,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 247,
        "value": 3,
        "name": "暗影球：威力+3"
      },
      {
        "cell": 1006801113,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 247,
        "name": "暗影球：招式後招式計量槽增加3",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 247,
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
        "cell": 1006801114,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時下次不消耗計量槽4",
        "effect": {
          "id": 17044804,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "說明寫明 50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1006801115,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 247,
        "name": "暗影球：下降機率提升２",
        "effect": {
          "id": 22010302,
          "statDropChanceMultiplier": 3,
          "notes": "下降機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３），這是推測。只提高暗影球本身的追加效果：暗影球的特防−1 20% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1006801116,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 247,
        "name": "暗影球：攻擊時特攻下降9",
        "effect": {
          "id": 18105909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 247,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "對手的特攻不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1006801117,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1006801118,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 310,
        "value": 4,
        "name": "驚嚇：威力+4"
      },
      {
        "cell": 1006801119,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1006801120,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 310,
        "value": 4,
        "name": "驚嚇：威力+4"
      },
      {
        "cell": 1006801121,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10,
        "name": "特防+10"
      },
      {
        "cell": 1006801122,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 109,
        "name": "奇異之光：招式後招式計量槽增加3",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 109,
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
        "cell": 1006801123,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "混亂中的對手攻擊自身的機率↑5",
        "effect": {
          "id": 17050405,
          "notes": "增加對手因混亂而攻擊自身的機率：引擎沒有混亂自傷機率，未模擬。"
        },
        "encoded": false,
        "desc": "增加對手因陷入混亂狀態而攻擊自身的機率。"
      },
      {
        "cell": 1006801124,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時擊中要害率提升Ｇ1",
        "effect": {
          "id": 18096101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1006801125,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊混亂中的對手時能力下降9",
        "effect": {
          "id": 18100209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetConfused"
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
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1006801126,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1006801127,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1006801128,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1006801129,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1006801130,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 310,
        "value": 4,
        "name": "驚嚇：威力+4"
      },
      {
        "cell": 1006801131,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 310,
        "value": 4,
        "name": "驚嚇：威力+4"
      },
      {
        "cell": 1006801132,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 310,
        "value": 4,
        "name": "驚嚇：威力+4"
      },
      {
        "cell": 1006801133,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 310,
        "name": "驚嚇：招式後招式計量槽增加3",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 310,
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
        "cell": 1006801134,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "無傷上場時挺住",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿時上場會變成挺住狀態：只影響我方 HP，引擎沒有對應條件，未編碼。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1006801135,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "一般屬性防守",
        "effect": {
          "id": 24010101,
          "notes": "可減輕受到一般屬性招式攻擊時的傷害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到一般屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1006801136,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 310,
        "name": "驚嚇：妨害機率提升１",
        "effect": {
          "id": 22010201,
          "moveId": 310,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２，驚嚇的畏縮 30% 變 60%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1006801137,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1006801138,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1006801139,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 247,
        "value": 3,
        "name": "暗影球：威力+3"
      },
      {
        "cell": 1006801140,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 247,
        "value": 3,
        "name": "暗影球：威力+3"
      },
      {
        "cell": 1006801141,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10,
        "name": "防禦+10"
      },
      {
        "cell": 1006801142,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 4,
        "z": -1,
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
        "cell": 1006801143,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10689,
        "name": "一根寒毛都別想動！：招式後招式次數回復2",
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10689,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10689,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1006801144,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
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
        "cell": 1006801145,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10689,
        "name": "一根寒毛都別想動！：招式後附帶回復Ｇ",
        "effect": {
          "id": 17043001,
          "notes": "招式成功時讓我方全體變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1006801146,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 111900,
        "value": 25,
        "name": "傳家寶刀之 幽靈光線：威力+25"
      },
      {
        "cell": 1006801147,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 111900,
        "value": 25,
        "name": "傳家寶刀之 幽靈光線：威力+25"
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
        "notes": "塔專用潛能餅乾（itemId 540000000511，PotentialLot 707005，三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000511，PotentialLot 707005，三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000511，PotentialLot 707005，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 輔助型、EX體系 速戰型（PoMaTools meta.role 2、exRole 4）。首次推出日期 2024-09-17 取自 PoMaTools 的 _startDate（1726552800000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "索財靈（形態 90002 寶箱形態）：MonsterVariation 沒有這隻的形態變化資料，MonsterBase 的 formPassiveId 為 0，引擎只有起始形態可編碼。",
      "「一根寒毛都別想動！」讓我方場地變成減輕物理／特殊傷害狀態（引擎不計我方受到的傷害，只給條件用）；防禦和特防 +2 編成我方全體拍組（官方文本字面對象）。",
      "「妨害機率提升１」依通用規則「等級＋1」：驚嚇的畏縮 30% ×2＝60%，遊戲資料沒有倍率數字，這是推測；「攻擊時下次不消耗計量槽４」依說明寫明的 50% 機率編碼，有機率的效果依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。",
      "「暗影球：下降機率提升２」依「等級＋1」約定編成 ×３（暗影球降低特防 20% → 60%），是推測；「混亂中的對手攻擊自身的機率↑５」引擎沒有對應效果，未模擬；「攻擊混亂中的對手時能力下降９」（隨機一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。",
      "石盤未編碼的格子：一般屬性防守、無傷上場時挺住、首次拍組招式後下次傷害防禦、附帶回復、回復 HP 等只影響我方生存，不影響輸出。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得一種（塔專用潛能餅乾，PotentialLot 707005，三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３）。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
