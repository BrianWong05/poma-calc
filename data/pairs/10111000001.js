/* 阿渡＆哈克龍 — 來源：brybry 遊戲資料表（trainerId 10111000001，2026-12-14 取得，首次推出 2023-05-09）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10111000001",
    "releaseDate": "2023-05-09",
    "name": "阿渡＆哈克龍",
    "short": "阿渡（哈克龍）",
    "mon": "哈克龍",
    "type": "dragon",
    "weak": "fairy",
    "role": "tech",
    "rarity": 5,
    "category": "variety",
    "exRole": null,
    "tags": [
      "龍",
      "關都",
      "冠軍",
      "披風"
    ],
    "themeSkills": [
      {"tag":"龍","hp":24,"type":"dragon","atk":24},
      {"tag":"關都","hp":7,"atk":4},
      {"tag":"冠軍","hp":7,"atk":4},
      {"tag":"披風","hp":8,"atk":5}
    ],
    "stats": {
      "hp": [
        103,
        174,
        240,
        504,
        560,
        616,
        784
      ],
      "atk": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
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
        15,
        54,
        90,
        233,
        265,
        297,
        393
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
        18,
        58,
        97,
        251,
        283,
        315,
        411
      ]
    },
    "moves": [
      {
        "id": 86,
        "name": "電磁波",
        "desc": "讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 1
          }
        ]
      },
      {
        "id": 19083,
        "name": "要害攻擊Ｇ＋",
        "desc": "提高我方全體拍組的擊中要害率２階段。",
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
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 63,
        "name": "破壞光線",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 223,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "遊戲資料的屬性是一般；被動「龍屬性替換」會把一般屬性的招式變成龍屬性，引擎沒有屬性替換機制，所以直接以龍屬性編碼。"
      },
      {
        "id": 11119,
        "name": "剛正不阿之心！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的特攻４階段。提高我方全體拍組的速度２階段。提高我方全體拍組的命中率１階段。受到自己所剩ＨＰ的２０％的傷害。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "acc",
            "n": 1
          },
          {
            "op": "loseCurrentHp",
            "percent": 20
          }
        ]
      }
    ],
    "sync": {
      "group": "sync",
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "id": 97800,
      "name": "耍小聰明的防禦是白費力氣之龍之光線",
      "desc": "當對手陷入麻痺狀態時，威力會提高。",
      "type": "dragon",
      "cat": "spec",
      "power": 200,
      "powerIf": [
        {
          "cond": {
            "k": "targetStatusKind",
            "kind": "paralysis"
          },
          "mult": 2,
          "label": "對手麻痺"
        }
      ],
      "notes": "「當對手陷入麻痺狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 13051701,
        "name": "龍屬性替換",
        "desc": "一般屬性的招式會變成龍屬性。",
        "notes": "一般屬性的招式變成龍屬性：引擎沒有屬性替換機制，已直接把唯一的一般屬性招式破壞光線編為龍屬性。"
      },
      {
        "id": 17064004,
        "name": "攻擊麻痺中的對手時下次不消耗計量槽４",
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "paralysis"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self",
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "50％ 機率，依「有機率的追加效果」設定。"
      },
      {
        "id": 17064101,
        "name": "對手首次中寶可夢變化招式時龍屬性抵抗↓",
        "desc": "首次使出以對手為對象的寶可夢的變化招式時，會降低對手的龍屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterMoveAtFoe",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "rebuff",
                "who": "moveTargets",
                "type": "dragon",
                "n": -1
              }
            ]
          }
        ],
        "notes": "降低的是「龍屬性抵抗」１階段：說明文字裡的參照訊息 40000244，依相鄰編號（40000230 一般、40000234 草、40000236 格鬥）推得是龍。阿渡以對手為對象的寶可夢變化招式只有電磁波。第一次使出就算，沒命中也發動並用掉：技能名稱雖然是「對手首次中…」，說明寫的是「首次使出…時」，官方資料 PassiveSkillPiece 的 u6＝1（同樣標記的杜若 19065401 已在遊戲中確認，2026-12-29；這一組未實測）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011100100,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011100101,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011100102,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011100103,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011100104,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011100105,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011100106,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011100107,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011100108,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011100109,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011100110,
        "x": 2, "y": 2, "z": -4,
        "name": "破壞光線：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1011100111,
        "x": 1, "y": 3, "z": -4,
        "name": "破壞光線：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1011100112,
        "x": 3, "y": 2, "z": -5,
        "name": "破壞光線：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1011100113,
        "x": 2, "y": 3, "z": -5,
        "name": "破壞光線：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
          "notes": "30％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011100114,
        "x": 1, "y": 4, "z": -5,
        "name": "對手麻痺時威力提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13011203,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 3 → 招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1011100115,
        "x": 3, "y": 3, "z": -6,
        "name": "破壞光線：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 63,
        "value": 10
      },
      {
        "cell": 1011100116,
        "x": 2, "y": 4, "z": -6,
        "name": "破壞光線：招式後招式計量槽增加４",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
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
          "notes": "50％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011100117,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011100118,
        "x": -3, "y": 1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011100119,
        "x": -2, "y": 0, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011100120,
        "x": -3, "y": 0, "z": 3,
        "name": "破壞光線：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1011100121,
        "x": -1, "y": -1, "z": 2,
        "name": "破壞光線：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1011100122,
        "x": -2, "y": -1, "z": 3,
        "name": "對手麻痺時威力提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13011201,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 1 → 招式威力 +10%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1011100123,
        "x": -3, "y": -1, "z": 4,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1011100124,
        "x": -1, "y": -2, "z": 3,
        "name": "招式後賦予特殊增強(１)２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17048702,
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1011100125,
        "x": -2, "y": -2, "z": 4,
        "name": "首次上場時場地招式計量槽加速",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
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
        "cell": 1011100126,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011100127,
        "x": 3, "y": -2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011100128,
        "x": 2, "y": -2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011100129,
        "x": 1, "y": -2, "z": 1,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1011100130,
        "x": 3, "y": -3, "z": 0,
        "name": "天氣變化時招式計量槽加速２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011102,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather"
              }
            }
          ],
          "notes": "「只有在天氣變化時，招式計量槽會累積得較快」：官方效果資料（PassiveSkillElement 12011102）的數值是 150，即加速２；條件依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間（cond weather）。"
        },
        "encoded": true,
        "desc": "只有在天氣變化時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1011100131,
        "x": 2, "y": -3, "z": 1,
        "name": "剛正不阿之心！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11119,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11119,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11119,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011100132,
        "x": 1, "y": -3, "z": 2,
        "name": "依特攻升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014401,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16014401），特攻 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1011100133,
        "x": 3, "y": -4, "z": 1,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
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
        "cell": 1011100134,
        "x": 2, "y": -4, "z": 2,
        "name": "剛正不阿之心！：招式後特攻提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11119,
        "effect": {
          "id": 18044002,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11119,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1011100135,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011100136,
        "x": -2, "y": 3, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011100137,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011100138,
        "x": -3, "y": 4, "z": -1,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1011100139,
        "x": -2, "y": 4, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011100140,
        "x": -3, "y": 5, "z": -2,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1011100141,
        "x": -1, "y": 4, "z": -3,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1011100142,
        "x": -2, "y": 5, "z": -3,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19083,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011100143,
        "x": -3, "y": 6, "z": -3,
        "name": "電磁波：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 86,
        "value": 10
      },
      {
        "cell": 1011100144,
        "x": -1, "y": 5, "z": -4,
        "name": "對手麻痺時拍組招式↑５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011005,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 16011005）是拍組招式威力 ×1.5，即 +50%。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1011100145,
        "x": -2, "y": 6, "z": -4,
        "name": "電磁波：變化招式賦予異常狀態Ｇ４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 86,
        "effect": {
          "id": 17041104,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 86,
              "if": {
                "k": "inflictedOnTarget",
                "kind": "paralysis"
              },
              "do": [
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "paralysis",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "電磁波成功讓目標新陷入麻痺時，50％ 機率讓對手全體拍組陷入麻痺；依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出變化招式讓對手陷入異常狀態時，有５０％的機率會讓對手全體拍組陷入相同的異常狀態。"
      },
      {
        "cell": 1011100146,
        "x": 0, "y": 3, "z": -3,
        "name": "耍小聰明的防禦是白費力氣之龍之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 97800,
        "value": 25
      },
      {
        "cell": 1011100147,
        "x": 0, "y": -3, "z": 3,
        "name": "耍小聰明的防禦是白費力氣之龍之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 97800,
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
        ]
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
        ]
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
      "有 EX 立繪（PoMaTools hasEX），但 PoMaTools 的 exRole 為 −1、遊戲資料沒有 EX 體系，所以 exRole 為 null；EX 立繪不影響計算。",
      "遊戲資料沒有超覺醒被動（TrainerSpecialAwaking 無此拍組），也沒有超級進化或極巨化招式。",
      "role、exRole、石盤格數與座標、首次推出日期已與 PoMaTools（sync_meta_list.json、pairs/<id>.json）核對一致；數值本身以 brybry 遊戲資料表為準。",
      "「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」為專屬幸運技能（itemId 540000000420，三選一）。",
      "被動「龍屬性替換」：引擎沒有屬性替換機制，已直接把唯一的一般屬性招式破壞光線編為龍屬性（遊戲資料的屬性是一般）。",
      "被動「首次使出以對手為對象的寶可夢的變化招式時，降低對手的龍屬性抵抗」：參照訊息 40000244 依相鄰編號推得是龍屬性抵抗；阿渡以對手為對象的寶可夢變化招式只有電磁波。",
      "耍小聰明的防禦是白費力氣之龍之光線「當對手陷入麻痺狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）估算。",
      "石盤「對手麻痺時拍組招式↑５」（+50%）、「天氣變化時招式計量槽加速２」和「依特攻升幅拍組招式↑」（按特攻階段查表）的數值都取自官方效果資料（PassiveSkillElement，見各格備註）；「天氣變化時」的條件依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間。",
      "剛正不阿之心！「受到自己所剩ＨＰ的２０％的傷害」以 loseCurrentHp 編碼；訓練家招式的數值依 MoveAndPassiveSkillDigit 解讀（特攻 +4 自己、速度 +2 與命中率 +1 我方全體），並與 PoMaTools 的能力變化標籤（spa self、spe／acc all_allies）一致。",
      "「麻痺無效」「解除異常狀態」「解除妨害狀態」用引擎的 immune／cureFirst 表示。",
      "有機率的效果（招式後計量槽增加、次數回復、特殊增強、麻痺擴散、下次不消耗計量槽）依「有機率的追加效果」設定。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
