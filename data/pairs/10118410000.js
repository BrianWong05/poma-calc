/* 莉莉艾（洋裝）＆怖思壺（真品形態） — 來源：brybry 遊戲資料表（trainerId 10118410000，2026-12-14 取得，首次推出 2022-03-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10118410000",
    "releaseDate": "2022-03-31",
    "name": "莉莉艾（洋裝）＆怖思壺（真品形態）",
    "short": "莉莉艾（洋裝）",
    "mon": "怖思壺（真品形態）",
    "type": "ghost",
    "weak": "dark",
    "role": "support",
    "rarity": 5,
    "category": "special",
    "exRole": null,
    "tags": [
      "幽靈",
      "阿羅拉",
      "特別服裝",
      "大小姐"
    ],
    "themeSkills": [
      {"tag": "幽靈", "hp": 60},
      {"tag": "阿羅拉", "hp": 13},
      {"tag": "特別服裝", "hp": 15},
      {"tag": "大小姐", "hp": 15}
    ],
    "stats": {
      "hp": [
        89,
        152,
        212,
        454,
        506,
        558,
        714
      ],
      "atk": [
        6,
        43,
        79,
        222,
        250,
        278,
        362
      ],
      "def": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spa": [
        10,
        31,
        49,
        126,
        142,
        158,
        206
      ],
      "spd": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "spe": [
        13,
        50,
        86,
        229,
        257,
        285,
        369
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
        "id": 19041,
        "name": "特防強化Ｇ",
        "desc": "提高我方全體拍組的特防２階段。",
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
            "stat": "spd",
            "n": 2
          }
        ]
      },
      {
        "id": 11189,
        "name": "茶會時間！",
        "desc": "從各種追加效果當中，隨機發動其中一種追加效果。提高我方全體拍組的特攻２階段。讓我方全體拍組變成附帶回復狀態。",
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
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "randomOne",
            "best": 3,
            "odds": [
              19,
              19,
              19,
              19,
              19,
              5
            ],
            "of": [
              [
                {
                  "op": "note",
                  "text": "我方場地變成異常狀態防禦狀態（未模擬）"
                }
              ],
              [
                {
                  "op": "note",
                  "text": "我方場地變成減輕特殊傷害狀態（未模擬）"
                }
              ],
              [
                {
                  "op": "note",
                  "text": "我方場地變成減輕物理傷害狀態（未模擬）"
                }
              ],
              [
                {
                  "op": "gaugeAccelField"
                }
              ],
              [
                {
                  "op": "note",
                  "text": "我方場地變成要害防禦狀態（未模擬）"
                }
              ],
              [
                {
                  "op": "zone",
                  "type": "ghost",
                  "ex": false
                }
              ]
            ]
          }
        ],
        "notes": "說明列出的兩個效果（我方全體特攻提高２階段、附帶回復狀態）一定會發動；附帶回復狀態是持續回復 HP，未模擬。「從各種追加效果當中，隨機發動其中一種」是另外的一個效果，說明沒有列出：種類和機率取自 Serebii（異常狀態防禦、減輕特殊傷害、減輕物理傷害、招式計量槽加速、要害防禦各１９％，幽靈領域５％），沒有在遊戲裡實測，用 randomOne 的 odds 表示。依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時取招式計量槽加速，不取幽靈領域，因為會換掉隊伍原本的領域，而且只有幽靈屬性的攻擊有用（這是判斷）。"
      }
    ],
    "sync": {
      "id": 89300,
      "name": "風味獨特之幽靈光線",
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
        "id": 18043109,
        "name": "寶可夢出招後要害率↑Ｇ９",
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterMove",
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
      {
        "id": 11011001,
        "name": "攻擊時ＨＰ回復Ｇ1",
        "desc": "使出招式攻擊成功時，有２０％的機率會回復我方全體拍組的ＨＰ。",
        "notes": "使出招式攻擊成功時有 20% 機率回復我方全體拍組 HP：沒有公布回復量，未編碼。"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011841000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011841001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011841002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011841003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011841004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011841005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011841006,
        "x": 1, "y": 1, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011841007,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011841008,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011841009,
        "x": 3, "y": 1, "z": -4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011841010,
        "x": 2, "y": 2, "z": -4,
        "name": "驚嚇：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 310,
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
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011841011,
        "x": 1, "y": 3, "z": -4,
        "name": "驚嚇：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1011841012,
        "x": 3, "y": 2, "z": -5,
        "name": "驚嚇：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1011841013,
        "x": 2, "y": 3, "z": -5,
        "name": "驚嚇：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1011841014,
        "x": 1, "y": 4, "z": -5,
        "name": "茶會時間！：招式後要害率提升Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11189,
        "effect": {
          "id": 18043901,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11189,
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
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1011841015,
        "x": 3, "y": 3, "z": -6,
        "name": "妨害狀態無效",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17011201,
          "immune": [
            "flinch",
            "confusion",
            "trap"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1011841016,
        "x": 2, "y": 4, "z": -6,
        "name": "驚嚇：妨害機率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 310,
        "effect": {
          "id": 22010201,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：沿用引擎和其他拍組石盤的讀法，成功率倍率 ＝ 階級＋１（１階 ×２）；遊戲資料沒有直接寫倍率，這是比照既有編碼的推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1011841017,
        "x": -2, "y": 0, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011841018,
        "x": -3, "y": 0, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011841019,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011841020,
        "x": -2, "y": -1, "z": 3,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1011841021,
        "x": -3, "y": -1, "z": 4,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ]
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1011841022,
        "x": -1, "y": -2, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011841023,
        "x": -2, "y": -2, "z": 4,
        "name": "特防強化Ｇ：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19041,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19041,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19041,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011841024,
        "x": -3, "y": -2, "z": 5,
        "name": "特防強化Ｇ：招式後特防提升Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19041,
        "effect": {
          "id": 18048701,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 19041,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在道具類招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特防１階段。"
      },
      {
        "cell": 1011841025,
        "x": -1, "y": -3, "z": 4,
        "name": "傷藥：招式後招式次數回復2",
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011841026,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011841027,
        "x": 2, "y": -3, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011841028,
        "x": 1, "y": -3, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011841029,
        "x": 3, "y": -4, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011841030,
        "x": 2, "y": -4, "z": 2,
        "name": "被攻擊時速度提升２階段4",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18041304,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 2,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會提高自己的速度２階段。"
      },
      {
        "cell": 1011841031,
        "x": 1, "y": -4, "z": 3,
        "name": "被攻擊時賦予對手麻痺2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17048002,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "paralysis",
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有３０％的機率會讓剛才來攻擊自己的對手陷入麻痺狀態。"
      },
      {
        "cell": 1011841032,
        "x": 3, "y": -5, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011841033,
        "x": 2, "y": -5, "z": 3,
        "name": "傷藥：招式後招式次數回復2",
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011841034,
        "x": 1, "y": -5, "z": 4,
        "name": "被攻擊時招式計量槽增加9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12020409,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011841035,
        "x": 3, "y": -6, "z": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1011841036,
        "x": 2, "y": -6, "z": 4,
        "name": "傷藥：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1011841037,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1011841038,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011841039,
        "x": -3, "y": 3, "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011841040,
        "x": -2, "y": 3, "z": -1,
        "name": "驚嚇：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1011841041,
        "x": -1, "y": 3, "z": -2,
        "name": "驚嚇：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1011841042,
        "x": -3, "y": 4, "z": -1,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1011841043,
        "x": -2, "y": 4, "z": -2,
        "name": "茶會時間！：招式後招式次數回復2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11189,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11189,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11189,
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
        "cell": 1011841044,
        "x": -1, "y": 4, "z": -3,
        "name": "茶會時間！：招式後特攻提升Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11189,
        "effect": {
          "id": 18048601,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11189,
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
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1011841045,
        "x": -3, "y": 5, "z": -2,
        "name": "茶會時間！：招式後計數加速4",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11189,
        "effect": {
          "id": 15010604,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11189,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId；50％ 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1011841046,
        "x": 0, "y": 3, "z": -3,
        "name": "風味獨特之幽靈光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 89300,
        "value": 25
      },
      {
        "cell": 1011841047,
        "x": 0, "y": -3, "z": 3,
        "name": "風味獨特之幽靈光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 89300,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。",
        "key": "arcLucky11011109"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ1",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087201"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ3",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "sync",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "寶可夢形態：MonsterBase.formId 80007（monster_form「真品形態」），名稱寫進 name 和 mon；這組拍組在遊戲資料裡沒有形態切換。",
      "傷藥（回復我方 HP）和特防強化Ｇ在 Move 表是 Pokémon 招式、u3 = 2、不消耗計量槽，依 FORMAT.md 歸為道具類招式（group item，只會觸發 afterTrainer）；傷藥的回復量用 healMaxHp 表示。",
      "驚嚇「有 30% 機率讓對手畏縮」依「有機率的追加效果」設定（預設當作沒發生）。",
      "茶會時間！：我方全體特攻提高２階段和附帶回復狀態一定會發動（附帶回復狀態未模擬）；「隨機發動其中一種追加效果」是另外的一個效果，種類和機率取自 Serebii，沒有在遊戲裡實測，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "被動「攻擊時ＨＰ回復Ｇ１」是回復 HP，不影響輸出，未模擬；「寶可夢出招後要害率↑Ｇ９」編碼為每次寶可夢使出招式後（afterMove）我方全體要害率 +1。",
      "石盤「妨害機率提升１」（驚嚇）：依先例倍率 ＝ 階級＋１（×２），遊戲資料沒有直接寫倍率，這是估算。",
      "石盤未編碼：「ＨＰ回復招式回復量增加１」沒有公布提高多少。",
      "石盤「招式後計數加速４」掛在茶會時間！上，50% 機率讓拍組倒數 −1，依「有機率的追加效果」設定（預設當作沒發生）。",
      "拍組招式「風味獨特之幽靈光線」沒有追加效果。遊戲資料沒有這組的超覺醒被動、超級進化或極巨化招式。",
      "專屬幸運技能：「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」（PotentialItem 540000000353，三選一，PotentialLot 707005）。",
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10118410000.json）核對：體系 support、EX 體系無（exRole −1）、★5、格子 48 格；PoMaTools 標記有 EX 立繪（hasEX），EX 立繪只記在這裡，沒有 EX 體系。首次推出日期核對 PoMaTools 的 _startDate（1648706400000 = 2022-03-31T06:00:00Z）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
