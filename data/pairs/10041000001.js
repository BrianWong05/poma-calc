/* 捩木＆自爆磁怪 — 來源：brybry 遊戲資料表（trainerId 10041000001，2026-12-14 取得，首次推出 2023-10-05）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10041000001",
    "releaseDate": "2023-10-05",
    "name": "捩木＆自爆磁怪",
    "short": "捩木（自爆磁怪）",
    "mon": "自爆磁怪",
    "type": "steel",
    "weak": "fighting",
    "role": "field",
    "exRole": "support",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "鋼",
      "神奧",
      "對戰設施的強者",
      "知識豐富",
      "機械愛好者"
    ],
    "themeSkills": [
      {
        "tag": "鋼",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "神奧",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "對戰設施的強者",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "知識豐富",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "機械愛好者",
        "hp": 8,
        "spe": 8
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
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "def": [
        16,
        42,
        66,
        165,
        185,
        205,
        265
      ],
      "spa": [
        14,
        74,
        131,
        362,
        410,
        458,
        602
      ],
      "spd": [
        14,
        36,
        57,
        134,
        150,
        166,
        214
      ],
      "spe": [
        11,
        42,
        72,
        193,
        217,
        241,
        313
      ]
    },
    "moves": [
      {
        "id": 430,
        "name": "加農光炮",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "steel",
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
            "chance": 0.1
          }
        ]
      },
      {
        "id": 319,
        "name": "金屬音",
        "desc": "降低對手的特防２階段。",
        "group": "move",
        "type": "steel",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          }
        ]
      },
      {
        "id": 435,
        "name": "放電",
        "desc": "有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 92,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 10419,
        "name": "那麼我要上囉～！",
        "desc": "提高我方的攻擊和特攻２階段。提高我方的擊中要害率３階段。讓我方變成挺住狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "「讓我方變成挺住狀態」只影響我方生存，未模擬。"
      }
    ],
    "sync": {
      "id": 103100,
      "name": "百分之百之鋼之光線",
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
        "id": 99013901,
        "name": "工廠頭目的知識",
        "desc": "當攻擊對象陷入禁止替換狀態時，會提高我方全體拍組的招式的威力。使出招式攻擊成功時，會讓對手陷入禁止替換狀態。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "cond": {
              "k": "targetStatusKind",
              "kind": "restrained"
            }
          }
        ],
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "restrained"
              }
            ]
          }
        ],
        "notes": "「當攻擊對象陷入禁止替換狀態時，會提高我方全體拍組的招式的威力」：遊戲資料沒有數字，取 PoMaTools 的 +20%，條件看攻擊的目標（targetStatusKind restrained）。「使出招式攻擊成功時，會讓對手陷入禁止替換狀態」：命中後才讓被打中的對手陷入，所以讓對手陷入的那一下還不吃這個加成。"
      },
      {
        "id": 17066909,
        "name": "攻擊禁止替換中的對手時下次不消耗計量槽９",
        "desc": "當對手陷入禁止替換狀態且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "restrained"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「當對手陷入禁止替換狀態」看攻擊的目標（targetStatusKind restrained）。命中之後才判定；工廠頭目的知識排在被動的最前面，引擎照被動的順序處理，所以它在同一下讓對手陷入的也算（推測，遊戲內未確認）。"
      },
      {
        "id": 17067009,
        "name": "攻擊禁止替換中的對手時下次效果絕佳威力提升９",
        "desc": "當對手陷入禁止替換狀態且使出招式攻擊成功時，會讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "restrained"
            },
            "do": [
              {
                "op": "seNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「當對手陷入禁止替換狀態」看攻擊的目標（targetStatusKind restrained）。命中之後才判定；工廠頭目的知識排在被動的最前面，引擎照被動的順序處理，所以它在同一下讓對手陷入的也算（推測，遊戲內未確認）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1004100100,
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
        "cell": 1004100101,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1004100102,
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
        "cell": 1004100103,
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
        "cell": 1004100104,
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
        "cell": 1004100105,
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
        "cell": 1004100106,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1004100107,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1004100108,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "moveId": 430,
        "kind": "power",
        "value": 3,
        "name": "加農光炮：威力+3"
      },
      {
        "cell": 1004100109,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "moveId": 430,
        "kind": "power",
        "value": 3,
        "name": "加農光炮：威力+3"
      },
      {
        "cell": 1004100110,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "moveId": 430,
        "kind": "power",
        "value": 3,
        "name": "加農光炮：威力+3"
      },
      {
        "cell": 1004100111,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 430,
        "name": "加農光炮：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 430,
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
        "cell": 1004100112,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鋼鐵領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "steel"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為鋼鐵領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1004100113,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手禁止替換時寶可夢招式及拍組招式↑５",
        "effect": {
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "restrained"
              }
            }
          ],
          "notes": "等級 5 → 寶可夢招式和拍組招式威力 +50%（通用規則：等級 × 10%，和 PoMaTools 相同），條件看攻擊的目標。"
        },
        "encoded": true,
        "desc": "當對手陷入禁止替換狀態時，會提高自己的招式的威力。當對手陷入禁止替換狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1004100114,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 430,
        "name": "加農光炮：攻擊時賦予畏縮４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 430,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1004100115,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1004100116,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "passive",
        "name": "沙暴無效",
        "effect": {
          "notes": "不會受到沙暴所造成的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1004100117,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1004100118,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "moveId": 435,
        "kind": "power",
        "value": 3,
        "name": "放電：威力+3"
      },
      {
        "cell": 1004100119,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "moveId": 435,
        "kind": "power",
        "value": 3,
        "name": "放電：威力+3"
      },
      {
        "cell": 1004100120,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "moveId": 435,
        "kind": "power",
        "value": 3,
        "name": "放電：威力+3"
      },
      {
        "cell": 1004100121,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 435,
        "name": "放電：對手麻痺時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "moveId": 435,
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1004100122,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鋼鐵領域時ＨＰ回復１",
        "effect": {
          "notes": "鋼鐵領域時寶可夢每次行動後回復自己的 HP：不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為鋼鐵領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1004100123,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 435,
        "name": "放電：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 435,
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
        "cell": 1004100124,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手麻痺時拍組招式↑５",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1004100125,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "異常機率提升２",
        "effect": {
          "statusChanceMultiplier": 3,
          "statusFamily": "abnormal",
          "notes": "異常機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：放電的麻痺 30% → 90%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1004100126,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1004100127,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1004100128,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "moveId": 430,
        "kind": "power",
        "value": 3,
        "name": "加農光炮：威力+3"
      },
      {
        "cell": 1004100129,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "moveId": 430,
        "kind": "power",
        "value": 3,
        "name": "加農光炮：威力+3"
      },
      {
        "cell": 1004100130,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1004100131,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1004100132,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 319,
        "name": "金屬音：寶可夢出招後速度↑９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 319,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的速度１階段。"
      },
      {
        "cell": 1004100133,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 319,
        "name": "金屬音：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 319,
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
        "cell": 1004100134,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1004100135,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 319,
        "name": "金屬音：對手中招後特防下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 319,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1004100136,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手中招後特攻下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            },
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            },
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 319,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1004100137,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1004100138,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "中毒無效",
        "effect": {
          "immune": [
            "poison",
            "toxic"
          ]
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1004100139,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "moveId": 435,
        "kind": "power",
        "value": 3,
        "name": "放電：威力+3"
      },
      {
        "cell": 1004100140,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "moveId": 435,
        "kind": "power",
        "value": 3,
        "name": "放電：威力+3"
      },
      {
        "cell": 1004100141,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10419,
        "name": "那麼我要上囉～！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10419,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10419,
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
        "cell": 1004100142,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1004100143,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "效果絕佳時威力提升２",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "superEffective"
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1004100144,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊麻痺中的對手時賦予特殊增強(１)４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，有５０％的機率會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1004100145,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時特攻提升２",
        "effect": {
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
        "cell": 1004100146,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "moveId": 103100,
        "kind": "power",
        "value": 25,
        "name": "百分之百之鋼之光線：威力+25"
      },
      {
        "cell": 1004100147,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "moveId": 103100,
        "kind": "power",
        "value": 25,
        "name": "百分之百之鋼之光線：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12012502",
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000461，PotentialLot 707008，三選一之一）。「只有在天氣、場地或領域變化時」依官方日文「変化しているときだけ」指場上有天氣、場地或領域的期間（anyField）。"
      },
      {
        "key": "ex16030702",
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000461，PotentialLot 707008，三選一之一）。等級 2 → 我方全體拍組招式威力 +20%（通用規則：等級 × 10%），這是推測；「只有在天氣、場地或領域變化時」依官方日文「変化しているときだけ」指場上有天氣、場地或領域的期間（anyField）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 場地型、EX體系 輔助型（PoMaTools meta.role 5、exRole 2）。首次推出日期 2023-10-05 取自 PoMaTools 的 _startDate（1696485600000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "工廠頭目的知識讓命中的對手陷入禁止替換狀態（到該對手使出寶可夢招式 5 次；PasioNavi 的值，遊戲資料沒寫，對戰設定可以改），攻擊對象禁止替換時我方全體拍組的招式威力 +20%（PoMaTools）。被動「攻擊禁止替換中的對手時下次不消耗計量槽／效果絕佳威力提升」和石盤「對手禁止替換時寶可夢招式及拍組招式↑５」都看攻擊的目標。",
      "「那麼我要上囉～！」的「提高我方」依官方文字為單一我方拍組（target ally1，依選擇的我方目標），「讓我方變成挺住狀態」未模擬。",
      "「對手麻痺時威力提升３」「對手麻痺時拍組招式↑５」依通用規則：階級 × 10%（+30%、+50%）；「鋼鐵領域時招式計量槽加速２」依引擎既有的計量槽加速規則（以領域條件表示）。",
      "「攻擊麻痺中的對手時賦予特殊增強(１)４」是 50％ 機率的效果，依「有機率的追加效果」設定（預設當作沒發生）。",
      "「鋼鐵領域時ＨＰ回復」「沙暴無效」只影響我方 HP，未編碼；「中毒無效」用引擎的 immune 表示。",
      "拍組招式威力 250 為 Move 表等級 1 的原始值。",
      "沒有綁在招式上的「異常機率提升」「妨害機率提升」格子依「等級＋1」約定編碼，套用到所有寶可夢招式對應種類的追加效果，是推測。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得一種（三選一的塔專用餅乾）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
