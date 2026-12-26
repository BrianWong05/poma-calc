/* 赤紅（１９９６）＆皮卡丘 — 來源：brybry 遊戲資料表（trainerId 10365000000，初登場 v2.66.0） */
(function (root) {
  const PAIR = {
    "id": "10365000000",
    "releaseDate": "2026-02-27",
    "name": "赤紅（１９９６）＆皮卡丘",
    "short": "赤紅（１９９６）",
    "mon": "皮卡丘",
    "type": "electric",
    "weak": "ground",
    "role": "tech",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "support",
    "tags": [
      "電",
      "關都",
      "主角",
      "真新鎮",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "電",
        "hp": 24,
        "atk": 24,
        "type": "electric"
      },
      {
        "tag": "關都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "真新鎮",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "鬥志昂揚",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        108,
        185,
        257,
        543,
        607,
        671,
        863
      ],
      "atk": [
        13,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "def": [
        10,
        30,
        48,
        114,
        130,
        146,
        194
      ],
      "spa": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        11,
        31,
        49,
        115,
        131,
        147,
        195
      ],
      "spe": [
        16,
        59,
        98,
        263,
        299,
        335,
        443
      ]
    },
    "moves": [
      {
        "id": 6178,
        "name": "永遠的十萬伏特",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】無攻擊必定會命中。降低對手的速度２階段。有３０％的機率會讓對手陷入畏縮狀態。讓對手陷入麻痺狀態。",
        "group": "buddy",
        "type": "electric",
        "cat": "spec",
        "power": 250,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "opensOnceStatRaised": "spa",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -2
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis"
          }
        ]
      },
      {
        "id": 13650,
        "name": "……！",
        "desc": "回復自己的ＨＰ，為最大ＨＰ的１００％。解除自己的異常狀態與畏縮、混亂和束縛狀態。",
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
            "op": "healMaxHp",
            "percent": 100
          },
          {
            "op": "cure",
            "who": "self"
          }
        ]
      },
      {
        "id": 6179,
        "name": "起始之打雷",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】無攻擊必定會命中。降低對手的特防６階段。讓對手陷入麻痺狀態。首次使出此招式攻擊成功時，會將場地變成電氣場地。首次使出此招式攻擊成功時，會讓自己發動拍組招式所需的行動數減少３次。讓此招式變化成「榮耀之打雷」。",
        "group": "buddy",
        "type": "electric",
        "cat": "spec",
        "power": 500,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "opensOnceStatRaised": "spa",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -6
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis"
          }
        ],
        "onFirstHit": [
          {
            "op": "terrain",
            "type": "electric"
          },
          {
            "op": "syncCd",
            "n": -3
          }
        ]
      },
      {
        "id": 13659,
        "name": "該走了！",
        "desc": "讓我方場地變成關都鬥陣（物理）、關都鬥陣（特殊）和關都鬥陣（防禦）。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyField",
        "onUse": [
          {
            "op": "circle",
            "key": "kanto_phys",
            "name": "關都鬥陣（物理）",
            "cat": "phys",
            "tag": "關都"
          },
          {
            "op": "circle",
            "key": "kanto_spec",
            "name": "關都鬥陣（特殊）",
            "cat": "spec",
            "tag": "關都"
          },
          {
            "op": "circle",
            "key": "kanto_def",
            "name": "關都鬥陣（防禦）",
            "cat": "def",
            "tag": "關都"
          }
        ]
      }
    ],
    "followUpMove": {
      "id": 6180,
      "name": "榮耀之打雷",
      "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】無攻擊必定會命中。讓對手陷入麻痺狀態。",
      "group": "buddy",
      "type": "electric",
      "cat": "spec",
      "power": 1000,
      "acc": 0,
      "gauge": 2,
      "uses": 1,
      "target": "oppAll",
      "replaces": 6179,
      "opensOnceStatRaised": "spa",
      "noSpread": true,
      "onHit": [
        {
          "op": "status",
          "who": "hitTargets",
          "kind": "paralysis"
        }
      ]
    },
    "sync": {
      "id": 123700,
      "name": "有所成長之十萬伏特",
      "desc": "自己的特攻提高得越多，威力就越大。",
      "group": "sync",
      "type": "electric",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "oppAll",
      "powerByStatStage": "spa",
      "noSpread": true
    },
    "max": null,
    "passives": [
      {
        "id": 28040801,
        "name": "關都的另一個起始",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有關都的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "關都",
            "cap": 0.5
          }
        ],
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
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 99039001,
        "name": "臉頰之放電",
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。當使出對象為自己或１隻寶可夢的寶可夢招式成功時，該招式的對象會變成全體。拍組招式的攻擊對象會變成全體。受到此被動技能效果影響的招式或拍組招式的攻擊，即使對象為複數，威力與追加效果的成功率也不會降低。首次使出拍組招式時，將會發揮下列所有效果。讓發動拍組招式所需的行動數減少３次。將場地變成電氣場地。提高我方隊伍的氣魄１階段。",
        "power": [
          {
            "scope": "sync",
            "stat": "spa",
            "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
          }
        ],
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -3
              },
              {
                "op": "terrain",
                "type": "electric"
              },
              {
                "op": "syncBuff",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 99039101,
        "name": "真新鎮的少年",
        "desc": "首次上場時，會提高自己的特攻６階段。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
              }
            ]
          }
        ]
      },
      {
        "id": 99039201,
        "name": "寡言的訓練家",
        "desc": "對手的攻擊不會擊中要害。所有的能力都不會降低。",
        "statImmune": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva",
          "crit"
        ],
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1036500000,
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
        "cell": 1036500001,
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
        "cell": 1036500002,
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
        "cell": 1036500003,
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
        "cell": 1036500004,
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
        "cell": 1036500005,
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
        "cell": 1036500006,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1036500007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1036500008,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1036500009,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6179,
        "value": 5,
        "name": "起始之打雷：威力+5"
      },
      {
        "cell": 1036500010,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6179,
        "value": 5,
        "name": "起始之打雷：威力+5"
      },
      {
        "cell": 1036500011,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036500012,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "passive",
        "name": "束縛無效",
        "effect": {
          "immune": [
            "trap"
          ]
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1036500013,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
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
        "cell": 1036500014,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1036500015,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時能力下降４",
        "effect": {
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
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。50% 機率依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1036500016,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時攻擊招式威力↓２",
        "effect": {
          "notes": "受到的傷害減輕尚未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1036500017,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10,
        "name": "防禦+10"
      },
      {
        "cell": 1036500018,
        "energy": 6,
        "orbs": 72,
        "x": -4,
        "y": 4,
        "z": 0,
        "moveLevel": 3,
        "kind": "passive",
        "name": "鬥陣時拍組招式威力↑５",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "anyCircle"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，會提高拍組招式的威力。"
      },
      {
        "cell": 1036500019,
        "energy": 5,
        "orbs": 60,
        "x": -4,
        "y": 3,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時場地變成關都鬥陣（特殊）",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "circle",
                  "key": "kanto_spec",
                  "name": "關都鬥陣（特殊）",
                  "cat": "spec",
                  "tag": "關都"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成關都鬥陣（特殊）。"
      },
      {
        "cell": 1036500020,
        "energy": 5,
        "orbs": 60,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時場地變成關都鬥陣（物理）",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "circle",
                  "key": "kanto_phys",
                  "name": "關都鬥陣（物理）",
                  "cat": "phys",
                  "tag": "關都"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成關都鬥陣（物理）。"
      },
      {
        "cell": 1036500021,
        "energy": 5,
        "orbs": 60,
        "x": -4,
        "y": 1,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時場地變成關都鬥陣（防禦）",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "circle",
                  "key": "kanto_def",
                  "name": "關都鬥陣（防禦）",
                  "cat": "def",
                  "tag": "關都"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成關都鬥陣（防禦）。"
      },
      {
        "cell": 1036500022,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6180,
        "value": 5,
        "name": "榮耀之打雷：威力+5"
      },
      {
        "cell": 1036500023,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6180,
        "value": 5,
        "name": "榮耀之打雷：威力+5"
      },
      {
        "cell": 1036500024,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036500025,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "混亂無效",
        "effect": {
          "immune": [
            "confusion"
          ]
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1036500026,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "電氣場地時招式計量槽加速２",
        "effect": {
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
        "cell": 1036500027,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1036500028,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "電氣場地時ＨＰ回復１",
        "effect": {
          "notes": "個人週期 HP 回復尚未模擬。"
        },
        "encoded": false,
        "desc": "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1036500029,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "電氣場地時威力提升１",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，會提高招式的威力。"
      },
      {
        "cell": 1036500030,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10,
        "name": "特防+10"
      },
      {
        "cell": 1036500031,
        "energy": 6,
        "orbs": 72,
        "x": 4,
        "y": 0,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "電氣場地時間延長３",
        "effect": {
          "extends": [
            {
              "field": "terrain",
              "key": "electric",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。"
      },
      {
        "cell": 1036500032,
        "energy": 5,
        "orbs": 60,
        "x": 4,
        "y": -1,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "電氣場地時異常無效",
        "effect": {
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": { "k": "terrain", "type": "electric" }
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，不會陷入異常狀態。"
      },
      {
        "cell": 1036500033,
        "energy": 5,
        "orbs": 60,
        "x": 4,
        "y": -2,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "電氣場地時攻擊時能力↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "terrain",
                "type": "electric"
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
        "desc": "當場地為電氣場地且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1036500034,
        "energy": 6,
        "orbs": 72,
        "x": 4,
        "y": -3,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "永遠的十萬伏特：首次攻擊時變成電氣場地",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 6178,
              "firstMoveUse": true,
              "do": [
                {
                  "op": "terrain",
                  "type": "electric"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將場地變成電氣場地。",
        "moveId": 6178
      },
      {
        "cell": 1036500035,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1036500036,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036500037,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1036500038,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1036500039,
        "energy": 2,
        "orbs": 24,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1036500040,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1036500041,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036500042,
        "energy": 4,
        "orbs": 48,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 1,
        "kind": "passive",
        "name": "永遠的十萬伏特：招式後招式計量槽增加５",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6178,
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
        "desc": "招式成功時，有６０％的機率會幫自己增加１條招式計量槽。",
        "moveId": 6178
      },
      {
        "cell": 1036500043,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036500044,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 7,
        "z": -5,
        "moveLevel": 1,
        "kind": "passive",
        "name": "畏縮無效",
        "effect": {
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1036500045,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6178,
        "value": 4,
        "name": "永遠的十萬伏特：威力+4"
      },
      {
        "cell": 1036500046,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1036500047,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 8,
        "z": -5,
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
        "cell": 1036500048,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 7,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6178,
        "value": 4,
        "name": "永遠的十萬伏特：威力+4"
      },
      {
        "cell": 1036500049,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036500050,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6179,
        "value": 5,
        "name": "起始之打雷：威力+5"
      },
      {
        "cell": 1036500051,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6179,
        "value": 5,
        "name": "起始之打雷：威力+5"
      },
      {
        "cell": 1036500052,
        "energy": 2,
        "orbs": 24,
        "x": -4,
        "y": 9,
        "z": -5,
        "moveLevel": 1,
        "kind": "passive",
        "name": "灼傷無效",
        "effect": {
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1036500053,
        "energy": 2,
        "orbs": 24,
        "x": -4,
        "y": 8,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6178,
        "value": 4,
        "name": "永遠的十萬伏特：威力+4"
      },
      {
        "cell": 1036500054,
        "energy": 3,
        "orbs": 36,
        "x": -5,
        "y": 11,
        "z": -6,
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
        "cell": 1036500055,
        "energy": 3,
        "orbs": 36,
        "x": -5,
        "y": 10,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時速度下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1036500056,
        "energy": 4,
        "orbs": 48,
        "x": -5,
        "y": 9,
        "z": -4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時ＨＰ回復１",
        "effect": {
          "notes": "個人週期 HP 回復尚未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1036500057,
        "energy": 4,
        "orbs": 48,
        "x": -5,
        "y": 8,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1036500058,
        "energy": 4,
        "orbs": 48,
        "x": -4,
        "y": 7,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1036500059,
        "energy": 4,
        "orbs": 48,
        "x": -4,
        "y": 6,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1036500060,
        "energy": 6,
        "orbs": 72,
        "x": -6,
        "y": 12,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "該走了！：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13659,
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13659,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。",
        "moveId": 13659
      },
      {
        "cell": 1036500061,
        "energy": 6,
        "orbs": 72,
        "x": -6,
        "y": 11,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1036500062,
        "energy": 6,
        "orbs": 72,
        "x": -6,
        "y": 10,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "永遠的十萬伏特：對手速度下降時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatDown",
                "stat": "spe"
              },
              "moveId": 6178
            }
          ]
        },
        "encoded": true,
        "desc": "當對手的速度降低時，會提高自己的招式的威力。",
        "moveId": 6178
      },
      {
        "cell": 1036500063,
        "energy": 6,
        "orbs": 72,
        "x": -6,
        "y": 9,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "鬥陣時拍組招式↑Ｇ２",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "who": "allies",
              "value": 0.2,
              "cond": "anyCircle"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1036500064,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 5,
        "z": -7,
        "moveLevel": 1,
        "kind": "passive",
        "name": "麻痺無效",
        "effect": {
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1036500065,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6178,
        "value": 4,
        "name": "永遠的十萬伏特：威力+4"
      },
      {
        "cell": 1036500066,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1036500067,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 5,
        "z": -8,
        "moveLevel": 1,
        "kind": "passive",
        "name": "睡眠無效",
        "effect": {
          "immune": [
            "sleep"
          ]
        },
        "encoded": true,
        "desc": "不會陷入睡眠狀態。"
      },
      {
        "cell": 1036500068,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 4,
        "z": -7,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6178,
        "value": 4,
        "name": "永遠的十萬伏特：威力+4"
      },
      {
        "cell": 1036500069,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036500070,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6180,
        "value": 5,
        "name": "榮耀之打雷：威力+5"
      },
      {
        "cell": 1036500071,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6180,
        "value": 5,
        "name": "榮耀之打雷：威力+5"
      },
      {
        "cell": 1036500072,
        "energy": 2,
        "orbs": 24,
        "x": 4,
        "y": 5,
        "z": -9,
        "moveLevel": 1,
        "kind": "passive",
        "name": "冰凍無效",
        "effect": {
          "immune": [
            "freeze"
          ]
        },
        "encoded": true,
        "desc": "不會陷入冰凍狀態。"
      },
      {
        "cell": 1036500073,
        "energy": 2,
        "orbs": 24,
        "x": 4,
        "y": 4,
        "z": -8,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6178,
        "value": 4,
        "name": "永遠的十萬伏特：威力+4"
      },
      {
        "cell": 1036500074,
        "energy": 3,
        "orbs": 36,
        "x": 5,
        "y": 6,
        "z": -11,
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
        "cell": 1036500075,
        "energy": 4,
        "orbs": 48,
        "x": 5,
        "y": 5,
        "z": -10,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1036500076,
        "energy": 3,
        "orbs": 36,
        "x": 5,
        "y": 4,
        "z": -9,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次上場時附帶回復",
        "effect": {
          "notes": "附帶回復的持續 HP 效果尚未模擬。"
        },
        "encoded": false,
        "desc": "首次上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1036500077,
        "energy": 4,
        "orbs": 48,
        "x": 5,
        "y": 3,
        "z": -8,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次上場時特殊增強１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1036500078,
        "energy": 4,
        "orbs": 48,
        "x": 4,
        "y": 3,
        "z": -7,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1036500079,
        "energy": 4,
        "orbs": 48,
        "x": 4,
        "y": 2,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1036500080,
        "energy": 7,
        "orbs": 84,
        "x": 6,
        "y": 6,
        "z": -12,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。"
      },
      {
        "cell": 1036500081,
        "energy": 5,
        "orbs": 60,
        "x": 6,
        "y": 5,
        "z": -11,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1036500082,
        "energy": 5,
        "orbs": 60,
        "x": 6,
        "y": 4,
        "z": -10,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次危機時ＨＰ回復４",
        "effect": {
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
        "cell": 1036500083,
        "energy": 5,
        "orbs": 60,
        "x": 6,
        "y": 3,
        "z": -9,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1036500084,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 5,
        "z": -1,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後場地變成３種關都鬥陣＆時間延長３",
        "effect": {
          "extends": [
            {
              "field": "circle",
              "key": "kanto_phys",
              "sec": 30
            },
            {
              "field": "circle",
              "key": "kanto_spec",
              "sec": 30
            },
            {
              "field": "circle",
              "key": "kanto_def",
              "sec": 30
            }
          ],
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "circle",
                  "key": "kanto_phys",
                  "name": "關都鬥陣（物理）",
                  "cat": "phys",
                  "tag": "關都"
                },
                {
                  "op": "circle",
                  "key": "kanto_spec",
                  "name": "關都鬥陣（特殊）",
                  "cat": "spec",
                  "tag": "關都"
                },
                {
                  "op": "circle",
                  "key": "kanto_def",
                  "name": "關都鬥陣（防禦）",
                  "cat": "def",
                  "tag": "關都"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成關都鬥陣（物理）、關都鬥陣（特殊）和關都鬥陣（防禦）。我方場地變成下列場地效果的瞬間在場上時，會延長該場地效果的持續時間。・關都鬥陣（物理）・關都鬥陣（特殊）・關都鬥陣（防禦）"
      },
      {
        "cell": 1036500085,
        "energy": 0,
        "orbs": 5,
        "x": 4,
        "y": 1,
        "z": -5,
        "moveLevel": 4,
        "kind": "power",
        "moveId": 6180,
        "value": 500,
        "name": "榮耀之打雷：威力+500"
      },
      {
        "cell": 1036500086,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 6,
        "z": -5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 123700,
        "value": 25,
        "name": "有所成長之十萬伏特：威力+25"
      },
      {
        "cell": 1036500087,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 6,
        "z": -6,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 123700,
        "value": 25,
        "name": "有所成長之十萬伏特：威力+25"
      },
      {
        "cell": 1036500088,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": 5,
        "z": -6,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 123700,
        "value": 25,
        "name": "有所成長之十萬伏特：威力+25"
      },
      {
        "cell": 1036500089,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 123700,
        "value": 25,
        "name": "有所成長之十萬伏特：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 18046409,
        "name": "攻擊時特防下降９",
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。",
        "key": "red96MindGames",
        "triggers": [
          {
            "on": "afterAttackHit",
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
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "red96CriticalStrike3",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ]
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "key": "red96SuperSync5",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "key": "red96DebutSyncBoost",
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
      "起始之打雷使出後會被榮耀之打雷取代。",
      "沒有公布回復量的 HP 回復、受到的傷害減輕或要害傷害未模擬。隨機下降的能力依「隨機抽選的效果」設定（預設當作沒發生）。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
