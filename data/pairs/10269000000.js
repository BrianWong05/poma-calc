/* 步美＆伊布 — 來源：brybry 遊戲資料表（trainerId 10269000000，2026-12-14 取得，首次推出 2023-11-17）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10269000000",
    "releaseDate": "2023-11-17",
    "name": "步美＆伊布",
    "short": "步美",
    "mon": "伊布",
    "type": "normal",
    "weak": "fighting",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "一般",
      "關都",
      "主角",
      "真新鎮"
    ],
    "themeSkills": [
      {"tag": "一般", "hp": 60},
      {"tag": "關都", "hp": 13},
      {"tag": "主角", "hp": 13},
      {"tag": "真新鎮", "hp": 15}
    ],
    "stats": {
      "hp": [
        101,
        178,
        250,
        536,
        600,
        664,
        856
      ],
      "atk": [
        9,
        31,
        52,
        129,
        145,
        161,
        209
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
        9,
        31,
        52,
        129,
        145,
        161,
        209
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
        12,
        49,
        85,
        228,
        256,
        284,
        368
      ]
    },
    "moves": [
      {
        "id": 129,
        "name": "高速星星",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "normal",
        "cat": "spec",
        "power": 57,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 182,
        "name": "守住",
        "desc": "讓自己變成下次傷害防禦狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "self",
        "onUse": [
          {
            "op": "note",
            "text": "自己變成下次傷害防禦狀態（未模擬）"
          }
        ],
        "notes": "下次傷害防禦只影響我方受到的傷害，引擎不模擬，只記在紀錄裡。"
      },
      {
        "id": 98,
        "name": "電光一閃",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 94,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "notes": "快攻招式（Move.tags QuickMove）：沒有追加效果；被動「快攻招式後訓練家招式次數回復９」與訓練家招式「大家一起Go！」的快攻回復用 moveId 98 表示。"
      },
      {
        "id": 12690,
        "name": "大家一起Go！",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的１０％。當自己的招式有快攻效果時，會幫該招式的使用次數回復１次。提高我方全體拍組的擊中要害率３階段。提高我方全體拍組的下次物理招式威力增強或下次特殊招式威力增強１階段。（提高我方全體拍組相同種類的增強效果。）",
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
            "op": "healMaxHp",
            "who": "allies",
            "percent": 10
          },
          {
            "op": "restoreUse",
            "moveId": 98,
            "n": 1,
            "who": "self"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "upNext",
            "who": "allies",
            "randomCat": [
              "phys",
              "spec"
            ],
            "n": 1
          }
        ],
        "notes": "「當自己的招式有快攻效果時，會幫該招式的使用次數回復１次」：這對的快攻招式只有電光一閃，編成回復電光一閃的使用次數。「下次物理招式威力增強或下次特殊招式威力增強１階段（全體相同種類）」是隨機抽選，用 randomCat，依「隨機抽選的效果」設定（預設當作沒發生），當作最有利時取隊伍主力的那一種。"
      }
    ],
    "sync": {
      "id": 99600,
      "name": "與最愛的搭檔同行之砰砰擊破",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 13061209,
        "name": "快攻招式後訓練家招式次數回復９",
        "desc": "當使出有快攻效果的招式時，會幫自己的訓練家招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 98,
            "do": [
              {
                "op": "restoreUse",
                "moveId": 12690,
                "n": 1,
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「當使出有快攻效果的招式時，會幫自己的訓練家招式的使用次數回復１次」：這對只有電光一閃（98）有快攻效果，用 afterMove 加 moveId 98，回復訓練家招式「大家一起Go！」（12690）的使用次數；不要求命中。"
      },
      {
        "id": 17066609,
        "name": "攻擊時賦予１種妨害狀態９",
        "desc": "使出招式攻擊成功時，會讓對手陷入畏縮、混亂或束縛中的任一狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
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
      {
        "id": 11013804,
        "name": "寶可夢首次使出變化招式時ＨＰ回復４",
        "desc": "在寶可夢首次使出變化招式時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "healMaxHp",
                "percent": 40
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32011101,
      "name": "Let's Go！伊布！",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。當攻擊對象陷入畏縮、混亂或束縛狀態時，會提高我方全體拍組的招式的威力。在訓練家使出招式時，會提高我方全體拍組的下次拍組招式威力增強１階段。",
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": "targetInterference"
        }
      ],
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "syncCd",
              "n": -1
            }
          ]
        },
        {
          "on": "afterTrainer",
          "do": [
            {
              "op": "upNext",
              "who": "allies",
              "cat": "sync",
              "n": 1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、13081502 對手妨害狀態時威力↑Ｇ２（攻擊對象陷入畏縮、混亂或束縛時，我方全體拍組的招式 +20%，依官方效果資料；文字只寫「招式」，編成 scope move，這是推測；條件用引擎的 targetInterference）、17074809 訓練家出招後賦予拍組招式增強(１)Ｇ９（我方全體下次拍組招式威力增強 +1）。這組拍組自己的「攻擊時賦予１種妨害狀態９」依「隨機抽選的效果」設定（預設當作沒發生）；沒發生時，對手要靠其他拍組或手動設定妨害狀態，這個加成才會成立。"
    },
    "grid": [
      {
        "cell": 1026900000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026900001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1026900002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026900003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1026900004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026900005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1026900006,
        "x": 0, "y": 2, "z": -2,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1026900007,
        "x": 0, "y": 4, "z": -4,
        "name": "攻擊時賦予１種妨害狀態９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17066609,
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "desc": "使出招式攻擊成功時，會讓對手陷入畏縮、混亂或束縛中的任一狀態。"
      },
      {
        "cell": 1026900008,
        "x": -2, "y": 5, "z": -3,
        "name": "首次拍組招式後挺住Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17042101,
          "notes": "首次使出拍組招式時讓我方全體拍組變成挺住狀態：只影響我方生存，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成挺住狀態。"
      },
      {
        "cell": 1026900009,
        "x": 0, "y": -2, "z": 2,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1026900010,
        "x": 0, "y": -4, "z": 4,
        "name": "拍組招式後賦予物理增強(２)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17067309,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高我方全體拍組的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1026900011,
        "x": -2, "y": -3, "z": 5,
        "name": "大家一起Go！：訓練家出招後ＨＰ中回復９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 12690,
        "effect": {
          "id": 11014009,
          "notes": "在訓練家使出招式時回復自己的 HP，沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "在訓練家使出招式時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1026900012,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026900013,
        "x": 2, "y": 1, "z": -3,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010901,
          "immune": [
            "trap"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1026900014,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026900015,
        "x": 3, "y": 1, "z": -4,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1026900016,
        "x": 2, "y": 2, "z": -4,
        "name": "高速星星：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 129,
        "value": 3
      },
      {
        "cell": 1026900017,
        "x": 1, "y": 3, "z": -4,
        "name": "高速星星：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 129,
        "value": 3
      },
      {
        "cell": 1026900018,
        "x": 3, "y": 2, "z": -5,
        "name": "高速星星：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 129,
        "value": 3
      },
      {
        "cell": 1026900019,
        "x": 2, "y": 3, "z": -5,
        "name": "高速星星：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 129,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 129,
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
        "cell": 1026900020,
        "x": 1, "y": 4, "z": -5,
        "name": "攻擊時攻擊下降９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18048309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式；對手的攻擊不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1026900021,
        "x": 3, "y": 3, "z": -6,
        "name": "上場時命中率提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18093001,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "命中率本身不影響傷害（引擎預設全部命中），但算一次能力提高（allyStatUp）。"
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的命中率１階段。"
      },
      {
        "cell": 1026900022,
        "x": 2, "y": 4, "z": -6,
        "name": "大家一起Go！：招式後附帶回復Ｇ",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12690,
        "effect": {
          "id": 17043001,
          "notes": "招式成功時讓我方全體變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1026900023,
        "x": -2, "y": 0, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026900024,
        "x": -3, "y": 0, "z": 3,
        "name": "電光一閃：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1026900025,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026900026,
        "x": -2, "y": -1, "z": 3,
        "name": "電光一閃：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1026900027,
        "x": -3, "y": -1, "z": 4,
        "name": "減輕特殊傷害２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13020502,
          "notes": "可減輕受到特殊招式攻擊時的傷害：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到特殊招式攻擊時的傷害。"
      },
      {
        "cell": 1026900028,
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
        "cell": 1026900029,
        "x": -2, "y": -2, "z": 4,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1026900030,
        "x": -3, "y": -2, "z": 5,
        "name": "異常無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17011701,
          "immune": [
            "paralysis",
            "poison",
            "toxic",
            "burn",
            "sleep",
            "freeze"
          ],
          "notes": "不會陷入異常狀態（麻痺、中毒、劇毒、灼傷、睡眠、冰凍）；對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入異常狀態。"
      },
      {
        "cell": 1026900031,
        "x": -1, "y": -3, "z": 4,
        "name": "大家一起Go！：招式後特防提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12690,
        "effect": {
          "id": 18048702,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12690,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特防２階段。"
      },
      {
        "cell": 1026900032,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026900033,
        "x": 2, "y": -3, "z": 1,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1026900034,
        "x": 1, "y": -3, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026900035,
        "x": 3, "y": -4, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1026900036,
        "x": 2, "y": -4, "z": 2,
        "name": "電光一閃：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1026900037,
        "x": 1, "y": -4, "z": 3,
        "name": "電光一閃：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1026900038,
        "x": 3, "y": -5, "z": 2,
        "name": "電光一閃：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1026900039,
        "x": 2, "y": -5, "z": 3,
        "name": "守住：招式後招式計量槽增加４",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1026900040,
        "x": 1, "y": -5, "z": 4,
        "name": "攻擊時特攻下降９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18105909,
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
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式；對手的特攻不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1026900041,
        "x": 3, "y": -6, "z": 3,
        "name": "大家一起Go！：招式後閃避率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12690,
        "effect": {
          "id": 18046801,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12690,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "閃避率本身不影響傷害，但算一次能力提高（allyStatUp）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1026900042,
        "x": 2, "y": -6, "z": 4,
        "name": "大家一起Go！：招式後攻擊特攻提升Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12690,
        "effect": {
          "id": 18112009,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12690,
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
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊和特攻１階段。"
      },
      {
        "cell": 1026900043,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026900044,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026900045,
        "x": -3, "y": 3, "z": 0,
        "name": "高速星星：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 129,
        "value": 3
      },
      {
        "cell": 1026900046,
        "x": -2, "y": 3, "z": -1,
        "name": "高速星星：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 129,
        "value": 3
      },
      {
        "cell": 1026900047,
        "x": -1, "y": 3, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026900048,
        "x": -3, "y": 4, "z": -1,
        "name": "減輕物理傷害２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13020102,
          "notes": "可減輕受到物理招式攻擊時的傷害：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1026900049,
        "x": -2, "y": 4, "z": -2,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1026900050,
        "x": -1, "y": 4, "z": -3,
        "name": "大家一起Go！：招式後防禦提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12690,
        "effect": {
          "id": 18045802,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12690,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的防禦２階段。"
      },
      {
        "cell": 1026900051,
        "x": -3, "y": 5, "z": -2,
        "name": "拍組招式後ＨＰ中回復Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11010701,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      },
      {
        "cell": 1026900052,
        "x": 0, "y": 3, "z": -3,
        "name": "與最愛的搭檔同行之砰砰擊破：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 99600,
        "value": 25
      },
      {
        "cell": 1026900053,
        "x": 0, "y": -3, "z": 3,
        "name": "與最愛的搭檔同行之砰砰擊破：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 99600,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "ex11011109",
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
        "notes": "專屬幸運技能（itemId 540000000453，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "ex17087201",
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
        "notes": "專屬幸運技能（itemId 540000000453，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "ex17087303",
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
        "notes": "專屬幸運技能（itemId 540000000453，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-11-17 核對 PoMaTools 的 _startDate（2023-11-17T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 tech（2023-11-17 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "沒有超級進化、極巨化、太晶化等形態；沒有 buddy（同步）招式，也沒有 max 招式。",
      "電光一閃是快攻招式（無追加效果）。被動「快攻招式後訓練家招式次數回復９」編成電光一閃（afterMove，moveId 98）後回復「大家一起Go！」的使用次數。「大家一起Go！」（訓練家招式，1 次）的快攻回復編成回復電光一閃的使用次數、擊中要害率 +3；「下次物理招式威力增強或下次特殊招式威力增強１階段」是隨機二選一，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "「守住」（變化招式，1 次）讓自己變成下次傷害防禦狀態，只影響我方受到的傷害，只記在紀錄裡。",
      "被動「攻擊時賦予１種妨害狀態９」隨機賦予畏縮、混亂或束縛的其中一種，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "超覺醒被動「Let's Go！伊布！」（TrainerSpecialAwaking 32011101，超覺醒 5 解鎖）：首次上場時計數 −1、攻擊對象陷入畏縮／混亂／束縛時我方全體拍組的招式威力 +20%（依官方效果資料；條件 targetInterference）、訓練家出招後我方全體下次拍組招式威力增強 +1。",
      "石盤有機率的效果（高速星星招式後招式計量槽增加３ 40%、守住招式後招式計量槽增加４ 50%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式「大家一起Go！」的石盤依規則用 afterTrainer 加 moveId。",
      "石盤「攻擊時賦予１種妨害狀態９」（隨機）依「隨機抽選的效果」設定（預設當作沒發生）。未編碼：石盤「首次拍組招式後挺住Ｇ」「大家一起Go！：訓練家出招後ＨＰ中回復９」「大家一起Go！：招式後附帶回復Ｇ」只影響我方生存或 HP；「減輕特殊傷害２」「減輕物理傷害２」只影響我方受到的傷害。「命中率提升Ｇ１」「招式後閃避率提升１」只記在紀錄裡（引擎預設命中，閃避率只影響我方被攻擊時）。",
      "專屬幸運技能（itemId 540000000453，PotentialLot 707005）三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
