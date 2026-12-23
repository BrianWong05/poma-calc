/* 亞洛＆白蓬蓬 — 來源：brybry 遊戲資料表（trainerId 10248000000，2026-12-14 取得，首次推出 2024-12-05）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10248000000",
    "releaseDate": "2024-12-05",
    "name": "亞洛＆白蓬蓬",
    "short": "亞洛",
    "mon": "白蓬蓬",
    "type": "grass",
    "weak": "bug",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "草",
      "伽勒爾",
      "道館館主",
      "愛好自然之人",
      "鍛鍊精壯的身體"
    ],
    "themeSkills": [
      {"tag": "草", "hp": 60},
      {"tag": "伽勒爾", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "愛好自然之人", "hp": 15},
      {"tag": "鍛鍊精壯的身體", "hp": 15}
    ],
    "stats": {
      "hp": [
        100,
        166,
        229,
        482,
        534,
        586,
        742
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
        19,
        59,
        95,
        238,
        270,
        302,
        398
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
        "id": 75,
        "name": "飛葉快刀",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 43,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "critStage": 1
      },
      {
        "id": 19001,
        "name": "迷你傷藥Ｇ",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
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
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          }
        ],
        "notes": "道具類招式（group item，計量槽 ０）。回復我方全體約最大 HP 的 20%（healMaxHp）。"
      },
      {
        "id": 6100,
        "name": "豐饒之棉孢子",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時招式必定會命中。降低對手全體拍組的速度２階段。讓我方全體拍組變成下次效果絕佳威力提升狀態。提高我方全體拍組的下次物理招式威力增強２階段。",
        "group": "buddy",
        "type": "grass",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "lockedUntilOwnMove": true,
        "onUse": [
          {
            "op": "stat",
            "who": "opps",
            "stat": "spe",
            "n": -2
          },
          {
            "op": "seNext",
            "who": "allies"
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 2
          }
        ],
        "notes": "開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示（訓練家招式也算）。招式必定會命中（acc 0）。"
      },
      {
        "id": 12480,
        "name": "斬草除根！",
        "desc": "提高我方全體拍組的攻擊４階段。提高我方全體拍組的命中率和擊中要害率２階段",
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
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "acc",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          }
        ],
        "notes": "命中率本身不影響傷害（引擎預設全部命中），但算一次能力提高（allyStatUp）。"
      }
    ],
    "sync": {
      "id": 114500,
      "name": "農家鬥士之草之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7025,
      "name": "極巨草原",
      "desc": "將場地變成青草場地。",
      "group": "max",
      "type": "grass",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "terrain",
          "type": "grass",
          "ex": false
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「極巨草原」（草、物理，7025，將場地變成青草場地）、moveDynamax3Id 是「極巨防壁」（一般、變化，7039，讓我方變成下次傷害防禦狀態），第 2、4 招沒有對應的極巨化招式。max 取第 1 招、和拍組同屬性的極巨草原，極巨防壁在 otherMax；極巨防壁的效果未編碼（只影響我方生存）。"
    },
    "otherMax": [
      {
        "id": 7039,
        "name": "極巨防壁",
        "desc": "讓我方變成下次傷害防禦狀態。",
        "group": "max",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "ally1",
        "notes": "「讓我方變成下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
      }
    ],
    "passives": [
      {
        "id": 99021201,
        "name": "毅力對決",
        "desc": "我方隊伍 使出拍組極巨化招式後， 會讓自己發動拍組招式所需的行動數 減少１次。我方隊伍使出拍組極巨化招式後，會提高我方全體拍組的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "teamMax",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 2
              }
            ]
          }
        ],
        "notes": "「我方隊伍使出拍組極巨化招式後」以 teamMax 表示：我方任一組（包括亞洛自己）使出拍組極巨化招式後發動。PoMaTools 和 PasioNavi（actor all_allies；超覺醒被動農家鬥士是 self）一致（2026-12-19 核對）：有超覺醒時亞洛自己極巨化是倒數 −2、全隊下次物理 +3，隊友極巨化時亞洛這邊給倒數 −1、+2。"
      },
      {
        "id": 13082702,
        "name": "對手速度↓時寶可夢／拍組／拍組極巨化招式↑Ｇ２",
        "desc": "當對手的速度降低時，會提高我方全體拍組的招式、拍組招式或拍組極巨化招式的威力。",
        "power": [
          {
            "scope": "all",
            "who": "allies",
            "value": 0.2,
            "cond": {
              "k": "targetStatDown",
              "stat": "spe"
            }
          }
        ],
        "notes": "等級 2 → 我方全體拍組的招式、拍組招式和拍組極巨化招式 +20%（官方效果資料 13082702）；條件是目標對手的速度階段小於 0。"
      },
      {
        "id": 18119109,
        "name": "被攻擊時對手速度２↓９",
        "desc": "受到招式攻擊時，會降低剛才來攻擊自己的對手的速度２階段。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spe",
                "n": -2
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32018901,
      "name": "農家鬥士",
      "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少１次。使出拍組極巨化招式後，會提高我方全體拍組的下次物理招式威力增強１階段。首次上場時，會將場地變成青草場地。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "terrain",
              "type": "grass",
              "ex": false
            }
          ]
        },
        {
          "on": "afterMax",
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
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15011701 拍組極巨化招式後計數加速１、17078301 拍組極巨化招式後物理增強Ｇ１、19029801 首次上場時變成青草場地。「使出拍組極巨化招式後」（沒有「我方隊伍」）是自己極巨化時（afterMax）。"
    },
    "grid": [
      {
        "cell": 1024800000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024800001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024800002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024800003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024800004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024800005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024800006,
        "x": 0, "y": 2, "z": -2,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1024800007,
        "x": 0, "y": 4, "z": -4,
        "name": "攻擊時特防提升Ｇ９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18094709,
          "triggers": [
            {
              "on": "afterAttackHit",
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
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的特防１階段。"
      },
      {
        "cell": 1024800008,
        "x": -2, "y": 5, "z": -3,
        "name": "首次拍組招式後招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 16020101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1024800009,
        "x": 0, "y": -2, "z": 2,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1024800010,
        "x": 0, "y": -4, "z": 4,
        "name": "攻擊時防禦提升Ｇ９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18094609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的防禦１階段。"
      },
      {
        "cell": 1024800011,
        "x": -2, "y": -3, "z": 5,
        "name": "上場時擊中要害率提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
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
        "cell": 1024800012,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024800013,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024800014,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024800015,
        "x": 3, "y": 1, "z": -4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024800016,
        "x": 2, "y": 2, "z": -4,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1024800017,
        "x": 1, "y": 3, "z": -4,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1024800018,
        "x": 3, "y": 2, "z": -5,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1024800019,
        "x": 2, "y": 3, "z": -5,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1024800020,
        "x": 1, "y": 4, "z": -5,
        "name": "飛葉快刀：招式後招式計量槽增加９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 75,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 75,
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
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024800021,
        "x": 3, "y": 3, "z": -6,
        "name": "飛葉快刀：命中率+5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 75,
        "value": 5
      },
      {
        "cell": 1024800022,
        "x": 2, "y": 4, "z": -6,
        "name": "飛葉快刀：攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 75,
        "effect": {
          "id": 18040709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 75,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1024800023,
        "x": -2, "y": 0, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024800024,
        "x": -3, "y": 0, "z": 3,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1024800025,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024800026,
        "x": -2, "y": -1, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024800027,
        "x": -3, "y": -1, "z": 4,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1024800028,
        "x": -1, "y": -2, "z": 3,
        "name": "被攻擊時賦予對手麻痺２",
        "energy": 9,
        "orbs": 108,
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
        "cell": 1024800029,
        "x": -2, "y": -2, "z": 4,
        "name": "斬草除根！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12480,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12480,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12480,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024800030,
        "x": -3, "y": -2, "z": 5,
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1024800031,
        "x": -1, "y": -3, "z": 4,
        "name": "迷你傷藥Ｇ：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19001,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024800032,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024800033,
        "x": 2, "y": -3, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024800034,
        "x": 1, "y": -3, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024800035,
        "x": 3, "y": -4, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024800036,
        "x": 2, "y": -4, "z": 2,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1024800037,
        "x": 1, "y": -4, "z": 3,
        "name": "青草場地時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ],
          "notes": "青草場地時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1024800038,
        "x": 3, "y": -5, "z": 2,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1024800039,
        "x": 2, "y": -5, "z": 3,
        "name": "青草場地時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17048901,
          "notes": "青草場地時每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1024800040,
        "x": 1, "y": -5, "z": 4,
        "name": "拍組極巨化招式後下次傷害防禦",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17044501,
          "notes": "使出拍組極巨化招式後變成下次傷害防禦狀態：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組極巨化招式後，會讓自己變成下次傷害防禦狀態。（在下次傷害防禦狀態時，會讓受到的攻擊的傷害變成０，　讓拍組招式等部分攻擊的傷害減半。發揮效果後，便會解除此狀態。）"
      },
      {
        "cell": 1024800041,
        "x": 3, "y": -6, "z": 3,
        "name": "極巨草原：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 7025,
        "value": 100
      },
      {
        "cell": 1024800042,
        "x": 2, "y": -6, "z": 4,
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
        "cell": 1024800043,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024800044,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024800045,
        "x": -3, "y": 3, "z": 0,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1024800046,
        "x": -2, "y": 3, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024800047,
        "x": -1, "y": 3, "z": -2,
        "name": "被攻擊時賦予對手中毒２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17066202,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "poison",
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有３０％的機率會讓剛才來攻擊自己的對手陷入中毒狀態。"
      },
      {
        "cell": 1024800048,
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
        "cell": 1024800049,
        "x": -2, "y": 4, "z": -2,
        "name": "寶可夢使出變化招式時招式計量槽增加１",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12021501,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「寶可夢使出變化招式時」以 afterMove（寶可夢招式、同步招式）＋變化招式表示；迷你傷藥Ｇ是道具類招式（group item），引擎只會觸發 afterTrainer、不會觸發 afterMove，所以只有豐饒之棉孢子（變化招式）會觸發，是下限估計。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024800050,
        "x": -1, "y": 4, "z": -3,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1024800051,
        "x": -3, "y": 5, "z": -2,
        "name": "青草場地時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19027403,
          "extends": [
            {
              "field": "terrain",
              "key": "grass",
              "sec": 30
            }
          ],
          "notes": "青草場地的持續時間延長 ３ × 10 秒 = 30 秒（沿用其他拍組檔的寫法）。"
        },
        "encoded": true,
        "desc": "場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。"
      },
      {
        "cell": 1024800052,
        "x": 0, "y": 3, "z": -3,
        "name": "農家鬥士之草之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 114500,
        "value": 25
      },
      {
        "cell": 1024800053,
        "x": 0, "y": -3, "z": 3,
        "name": "農家鬥士之草之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 114500,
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
        "notes": "塔專用潛能餅乾（itemId 540000000527，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000527，PotentialLot 707005 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000527，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-12-05 核對 PoMaTools 的 _startDate（2024-12-05T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 sprint（2024-12-05 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱依 lsd trainer_name「亞洛」（ch0248）、寶可夢依 monster_name「白蓬蓬」（monsterNameId 2008300000）。主題技能全是 40010001（我方全體拍組最大 HP 提升），所以 themeSkills 只有 hp。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式取第 1 招「極巨草原」（moveDynamax1Id 7025，將場地變成青草場地）；極巨防壁（7039）在 otherMax，效果未編碼。引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。",
      "超覺醒被動「農家鬥士」（TrainerSpecialAwaking 32018901，超覺醒 5 解鎖）寫「使出拍組極巨化招式後」，是自己極巨化時（afterMax）；被動「毅力對決」寫「我方隊伍使出拍組極巨化招式後」，我方任一組極巨化都發動（teamMax）；首次上場時變成青草場地已編碼。",
      "豐饒之棉孢子（拍組同步招式）：開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示；效果編成 onUse（變化招式引擎不觸發 onHit）。迷你傷藥Ｇ、斬草除根！是道具／訓練家招式，石盤依規則用 afterTrainer 加 moveId。",
      "「對手速度↓時寶可夢／拍組／拍組極巨化招式↑Ｇ２」依官方效果資料是 +20%，條件為對手速度階段 < 0；被動「毅力對決」的階段數、計數數字皆為資料明寫。「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式（迷你傷藥Ｇ、豐饒之棉孢子、斬草除根！）各回復 1 次（和 PasioNavi 一樣）。",
      "石盤有機率的效果（斬草除根！、迷你傷藥Ｇ：招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；「飛葉快刀：招式後招式計量槽增加９」為 100%。飛葉快刀命中率 95%、石盤「命中率+５」以 accuracy 格子表示。",
      "「寶可夢使出變化招式時招式計量槽增加１」以 afterMove＋變化招式表示，迷你傷藥Ｇ是道具類招式（只觸發 afterTrainer），所以只有豐饒之棉孢子會觸發，是下限估計。",
      "未編碼：石盤「迷你傷藥Ｇ：ＨＰ回復招式回復量增加１」「青草場地時ＨＰ回復１」只影響我方 HP；「拍組極巨化招式後下次傷害防禦」只影響受到的傷害。「束縛／畏縮／異常無效」用 immune、「防禦／特防下降無效」用 statImmune 表示。",
      "專屬幸運技能：塔專用潛能餅乾（itemId 540000000527，PotentialLot 707005）三選一為被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
