/* 格拉吉歐（學院）＆多邊獸Ｚ — 來源：brybry 遊戲資料表（trainerId 10119400000，2026-12-14 取得，首次推出 2025-08-05）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10119400000",
    "releaseDate": "2025-08-05",
    "name": "格拉吉歐（學院）＆多邊獸Ｚ",
    "short": "格拉吉歐（學院）",
    "mon": "多邊獸Ｚ",
    "type": "normal",
    "weak": "fighting",
    "role": "strikeS",
    "rarity": 5,
    "category": "special",
    "exRole": "tech",
    "tags": [
      "一般",
      "阿羅拉",
      "勁敵",
      "特別服裝",
      "帕希歐學院"
    ],
    "themeSkills": [
      {"tag": "一般", "type": "normal", "atk": 30},
      {"tag": "阿羅拉", "atk": 8},
      {"tag": "勁敵", "atk": 8},
      {"tag": "特別服裝", "atk": 9},
      {"tag": "帕希歐學院", "atk": 9}
    ],
    "stats": {
      "hp": [
        102,
        180,
        255,
        541,
        605,
        669,
        861
      ],
      "atk": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "def": [
        12,
        30,
        48,
        114,
        126,
        138,
        174
      ],
      "spa": [
        21,
        76,
        127,
        336,
        380,
        424,
        556
      ],
      "spd": [
        12,
        32,
        50,
        116,
        132,
        148,
        196
      ],
      "spe": [
        18,
        60,
        99,
        253,
        285,
        317,
        413
      ]
    },
    "moves": [
      {
        "id": 63,
        "name": "破壞光線",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "normal",
        "cat": "spec",
        "power": 223,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 105,
        "name": "自我再生",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的５０％。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "healMaxHp",
            "percent": 50
          }
        ]
      },
      {
        "id": 6141,
        "name": "破壞光線・Ｚ",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時攻擊必定會命中。即使對象為複數，招式的威力也不會降低。自己發動拍組招式所需的行動數會減少１次。讓自己變成下次計量槽消耗０狀態。提高自己的下次特殊招式威力增強２階段。",
        "group": "buddy",
        "type": "normal",
        "cat": "spec",
        "power": 300,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "lockedUntilTeamSync": true,
        "onUse": [
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "spec",
            "n": 2
          }
        ],
        "notes": "開放條件「我方隊伍使出１次拍組招式時」、封印條件「使出此招式時」用 lockedUntilTeamSync；Move 標籤 SureHit：攻擊必定命中（引擎本來就當作命中）。"
      },
      {
        "id": 11194,
        "name": "我要的是滿分……",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的特攻４階段。提高自己的擊中要害率３階段。",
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
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 50102,
      "name": "全力邊試邊改進之究極無敵大衝撞",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "normal",
      "cat": "spec",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 99029801,
        "name": "記憶模擬器",
        "desc": "使出「破壞光線・Ｚ」攻擊時，會將招式的屬性變更成目標對手１隻寶可夢的弱點屬性後進行攻擊。",
        "notes": "說明寫的是「目標對手１隻寶可夢的弱點屬性」：破壞光線・Ｚ打全體時，屬性看所選的目標，其他對手也用同一個屬性（推測）。",
        "typeToFoeWeakness": "any",
        "moveId": 6141
      },
      {
        "id": 99029301,
        "name": "攻擊程式",
        "desc": "提高自己的「破壞光線」的威力。自己的「破壞光線」必定會命中。",
        "sureHit": true,
        "power": [
          {
            "scope": "move",
            "moveId": 63,
            "value": 0.5
          }
        ],
        "notes": "PassiveSkillChild：13083805 破壞光線威力↑５、13030601 破壞光線必中化。必中以 sureHit 表示（這組拍組唯一有命中率的招式是破壞光線 90%，所以和「只限破壞光線」等效）；威力提升 +50%，依官方效果資料 13083805。"
      },
      {
        "id": 99029401,
        "name": "回復程式",
        "desc": "在自己的ＨＰ剩下一半以上時，會提高拍組招式的威力。在自己的ＨＰ剩下一半以下時，會減少自己的「自我再生」的使用次數１次並回復自己的ＨＰ，約為自己最大ＨＰ的５０％。",
        "power": [
          {
            "scope": "sync",
            "value": 0.9,
            "cond": "hpAtLeastHalf"
          }
        ],
        "triggers": [
          {
            "on": "hpDrop",
            "if": {
              "k": "hpAtMost",
              "n": 50
            },
            "do": [
              {
                "op": "spendUse",
                "moveId": 105,
                "effects": [
                  {
                    "op": "healMaxHp",
                    "percent": 50
                  }
                ]
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：13083909 ＨＰ一半以上時拍組招式↑９、11015601 ＨＰ減半時消耗自我再生次數＆ＨＰ回復５。「ＨＰ剩下一半以上時拍組招式威力提高」：依官方效果資料 13083909，+90%，以 hpAtLeastHalf 條件編碼。「自我再生」還有使用次數時才發動，並扣掉 1 次。官方資料沒有「只發動一次」的標記（說明也沒寫「首次」），所以還有次數就每次都發動。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011940000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011940001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011940002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011940003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011940004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011940005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011940006,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011940007,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011940008,
        "x": 3, "y": 1, "z": -4,
        "name": "特攻下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1011940009,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011940010,
        "x": 2, "y": 2, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011940011,
        "x": 3, "y": 2, "z": -5,
        "name": "破壞光線・Ｚ：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6141,
        "value": 2
      },
      {
        "cell": 1011940012,
        "x": 1, "y": 3, "z": -4,
        "name": "破壞光線・Ｚ：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6141,
        "value": 2
      },
      {
        "cell": 1011940013,
        "x": 2, "y": 3, "z": -5,
        "name": "破壞光線・Ｚ：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6141,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6141,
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
        "cell": 1011940014,
        "x": 3, "y": 3, "z": -6,
        "name": "我要的是滿分……：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11194,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11194,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11194,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011940015,
        "x": 1, "y": 4, "z": -5,
        "name": "依特攻升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13014901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13014901）：自己的特攻每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1011940016,
        "x": 2, "y": 4, "z": -6,
        "name": "我要的是滿分……：招式後特攻提升2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11194,
        "effect": {
          "id": 18044002,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11194,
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
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1011940017,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011940018,
        "x": -2, "y": -1, "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011940019,
        "x": -3, "y": -1, "z": 4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011940020,
        "x": -1, "y": -2, "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011940021,
        "x": -2, "y": -2, "z": 4,
        "name": "破壞光線：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1011940022,
        "x": -3, "y": -2, "z": 5,
        "name": "破壞光線：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1011940023,
        "x": -1, "y": -3, "z": 4,
        "name": "破壞光線：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1011940024,
        "x": -2, "y": -3, "z": 5,
        "name": "破壞光線：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 63,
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
        "cell": 1011940025,
        "x": -3, "y": -3, "z": 6,
        "name": "破壞光線：攻擊時下次不消耗計量槽4",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 17044804,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 63,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1011940026,
        "x": -1, "y": -4, "z": 5,
        "name": "破壞光線：威力+50",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 63,
        "value": 50
      },
      {
        "cell": 1011940027,
        "x": -2, "y": -4, "z": 6,
        "name": "拍組招式後賦予特殊增強(２)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17072009,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1011940028,
        "x": 2, "y": -1, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011940029,
        "x": 3, "y": -2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011940030,
        "x": 2, "y": -2, "z": 0,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011940031,
        "x": 1, "y": -2, "z": 1,
        "name": "破壞光線：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1011940032,
        "x": 3, "y": -3, "z": 0,
        "name": "破壞光線：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1011940033,
        "x": 2, "y": -3, "z": 1,
        "name": "破壞光線：攻擊時賦予混亂4",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 17047404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 63,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1011940034,
        "x": 1, "y": -3, "z": 2,
        "name": "我要的是滿分……：招式後場地招式計量槽加速9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11194,
        "effect": {
          "id": 19023709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11194,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1011940035,
        "x": 3, "y": -4, "z": 1,
        "name": "破壞光線：攻擊時特防下降２階段9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 18118509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 63,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防２階段。"
      },
      {
        "cell": 1011940036,
        "x": 2, "y": -4, "z": 2,
        "name": "對手特防↓時拍組招式↑5",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16018105,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatDown",
                "stat": "spd"
              }
            }
          ],
          "notes": "等級 5 → +50%（官方效果資料 16018105）。"
        },
        "encoded": true,
        "desc": "當對手的特防降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1011940037,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011940038,
        "x": -3, "y": 2, "z": 1,
        "name": "破壞光線・Ｚ：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6141,
        "value": 2
      },
      {
        "cell": 1011940039,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011940040,
        "x": -1, "y": 2, "z": -1,
        "name": "破壞光線・Ｚ：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6141,
        "value": 2
      },
      {
        "cell": 1011940041,
        "x": -3, "y": 3, "z": 0,
        "name": "破壞光線・Ｚ：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6141,
        "value": 2
      },
      {
        "cell": 1011940042,
        "x": -2, "y": 3, "z": -1,
        "name": "自我再生：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 105,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 105,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 105,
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
        "cell": 1011940043,
        "x": -1, "y": 3, "z": -2,
        "name": "自我再生：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 105,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1011940044,
        "x": -3, "y": 4, "z": -1,
        "name": "效果絕佳時威力提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13010403,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "superEffective"
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1011940045,
        "x": -2, "y": 4, "z": -2,
        "name": "效果絕佳時賦予１種妨害狀態9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17087709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "superEffective"
              },
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "randomKind": [
                    "flinch",
                    "confusion",
                    "trap"
                  ]
                }
              ]
            }
          ],
          "notes": "「畏縮、混亂或束縛中的任一狀態」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當招式的效果絕佳時，會讓對手陷入畏縮、混亂或束縛中的任一狀態。"
      },
      {
        "cell": 1011940046,
        "x": 0, "y": 3, "z": -3,
        "name": "全力邊試邊改進之究極無敵大衝撞：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 50102,
        "value": 25
      },
      {
        "cell": 1011940047,
        "x": 0, "y": -3, "z": 3,
        "name": "全力邊試邊改進之究極無敵大衝撞：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 50102,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。",
        "key": "arcLucky13010405"
      },
      {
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
        "key": "arcLucky13010603"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強2",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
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
        "key": "arcLucky17047302"
      }
    ],
    "notes": [
      "分類 special（Trainer 表 exclusivity 4）。體系 strikeS、EX 體系 tech、★5、格子 48 格依 PoMaTools（sync_meta_list 與 pairs/10119400000.json）核對；PoMaTools 標記有 EX 立繪（hasEX），EX 立繪只記在這裡。首次推出日期核對 PoMaTools 的 _startDate（1754373600000 = 2025-08-05T06:00:00Z）。",
      "遊戲資料沒有這組的超覺醒被動、超級進化或極巨化招式，也沒有形態切換（formPassiveId 0、Monster 招式替換欄位皆為 −1）。名稱取 trainer_verbose_name「格拉吉歐（學院）」與 monster_name「多邊獸Ｚ」。",
      "「破壞光線・Ｚ」開放條件為我方隊伍使出拍組招式（lockedUntilTeamSync）。被動「記憶模擬器」（使出破壞光線・Ｚ攻擊時把招式屬性變更成目標對手的弱點屬性）以 typeToFoeWeakness 編碼，只限這一招。",
      "被動「攻擊程式」的必中以 sureHit 表示（只有破壞光線有命中率，等效），「破壞光線威力↑５」+50% 與「回復程式」的「ＨＰ一半以上時拍組招式威力↑９」+90% 皆依官方效果資料；「回復程式」HP 剩下一半以下時消耗自我再生的次數並回復 50%，以 hpDrop 加 spendUse 編碼。",
      "石盤未編碼：「ＨＰ回復招式回復量增加１」（引擎沒有這個加成）。「效果絕佳時賦予１種妨害狀態」（畏縮、混亂、束縛隨機三選一）依「隨機抽選的效果」設定（預設當作沒發生）。「依特攻升幅威力提升」依官方效果資料 13014901，招式每階 +5%、最多 +30%。「對手特防↓時拍組招式↑５」依官方效果資料是 +50%。「招式後招式計量槽增加３」40％、「招式後招式次數回復２」30％、「攻擊時下次不消耗計量槽４」「攻擊時賦予混亂４」50％ 依「有機率的追加效果」設定（預設當作沒發生）。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」（PotentialItem 542000000003，PotentialLot 707004，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
