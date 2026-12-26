/* 奇樹＆電肚蛙 — 來源：brybry 遊戲資料表（trainerId 10296000000，2026-12-14 取得，首次推出 2024-01-12）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10296000000",
    "releaseDate": "2024-01-12",
    "name": "奇樹＆電肚蛙",
    "short": "奇樹",
    "mon": "電肚蛙",
    "type": "electric",
    "weak": "ground",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "strikeS",
    "tags": [
      "電",
      "帕底亞",
      "道館館主",
      "表演家",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "電", "hp": 60},
      {"tag": "帕底亞", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "表演家", "hp": 15},
      {"tag": "我行我素", "hp": 15}
    ],
    "stats": {
      "hp": [
        106,
        182,
        254,
        540,
        600,
        660,
        840
      ],
      "atk": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "def": [
        16,
        56,
        95,
        238,
        270,
        302,
        398
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        16,
        56,
        95,
        238,
        270,
        302,
        398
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
    "moves": [
      {
        "id": 598,
        "name": "怪異電波",
        "desc": "降低對手的特攻２階段。",
        "group": "move",
        "type": "electric",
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
            "stat": "spa",
            "n": -2
          }
        ],
        "notes": "對手的特攻不影響我方輸出，只記在紀錄裡。"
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
        "id": 6044,
        "name": "超光★電磁炮",
        "desc": "【開放條件】自己的下次特殊招式威力增強為３階段以上時【封印條件】自己的下次特殊招式威力增強為２階段以下時降低對手的特防２階段。有５０％的機率會讓對手陷入畏縮狀態。讓對手陷入麻痺狀態。",
        "group": "buddy",
        "type": "electric",
        "cat": "spec",
        "power": 200,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "requires": {
          "k": "specialBoost",
          "n": 3
        },
        "requiresLabel": "自己的下次特殊招式威力增強為３階段以上時",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.5
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis"
          }
        ],
        "notes": "開放條件「自己的下次特殊招式威力增強為３階段以上時」、封印條件「為２階段以下時」以 specialBoost（n: 3）表示。50% 畏縮依「有機率的追加效果」設定（預設當作沒發生）；麻痺為 100%。"
      },
      {
        "id": 12960,
        "name": "人氣上升如麻麻鰻魚王",
        "desc": "提高我方全體拍組的擊中要害率３階段。提高我方全體拍組的下次特殊招式威力增強２階段。讓我方全體拍組變成挺住狀態。",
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
            "stat": "crit",
            "n": 3
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 2
          },
          {
            "op": "note",
            "text": "我方全體拍組變成挺住狀態（未模擬）"
          }
        ],
        "notes": "挺住狀態只影響我方生存，不影響輸出，只記在紀錄裡。"
      }
    ],
    "sync": {
      "id": 101800,
      "name": "電電★直播主之電磁炮",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "electric",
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
        "id": 99015001,
        "name": "快為我加油打打氣～！",
        "desc": "受到招式攻擊時，會讓我方全體拍組變成下次計量槽消耗０狀態。受到招式攻擊時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "freeNext",
                "who": "allies"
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
        "id": 18112604,
        "name": "首次訓練家招式後特攻提升Ｇ４",
        "desc": "在訓練家首次使出招式時，會提高我方全體拍組的特攻４階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "firstForTrigger": true,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spa",
                "n": 4
              }
            ]
          }
        ],
        "notes": "「在訓練家首次使出招式時」用 afterTrainer + firstForTrigger（整場只觸發一次；這組有傷藥與訓練家招式兩個訓練家類招式，引擎的 first 會對每個招式各算一次）。"
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": {
      "id": 32018101,
      "name": "電電★直播主",
      "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。對手的攻擊不會擊中我方全體拍組的要害。受到招式攻擊時，會提高自己的下次特殊招式威力增強１階段。",
      "power": [
        {
          "scope": "sync",
          "stat": "spa",
          "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
        }
      ],
      "triggers": [
        {
          "on": "hitByMove",
          "do": [
            {
              "op": "upNext",
              "who": "self",
              "cat": "spec",
              "n": 1
            }
          ]
        }
      ],
      "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。",
      "notes": "PassiveSkillChild：16014401 依特攻升幅拍組招式↑（官方效果資料 PassiveSkillElement：特攻 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%）、21010701 擊中要害無效Ｇ、17077509 被攻擊時賦予特殊增強(１)９。"
    },
    "grid": [
      {
        "cell": 1029600000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029600001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029600002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029600003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029600004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029600005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029600006,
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
        "cell": 1029600007,
        "x": 0, "y": 4, "z": -4,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "首次使出拍組招式時讓自己變成下次傷害防禦狀態：只影響我方受到的傷害，引擎不模擬，未編碼。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1029600008,
        "x": -2, "y": 5, "z": -3,
        "name": "僅限一次再次挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17062701,
          "notes": "首次以挺住的效果使 HP 剩下 1 時再次變成挺住狀態：只影響我方生存，未模擬。"
        },
        "encoded": false,
        "desc": "除了特定情況之外，首次以挺住的效果使ＨＰ剩下１時，會讓自己再次變成挺住狀態。"
      },
      {
        "cell": 1029600009,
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
        "cell": 1029600010,
        "x": 0, "y": -4, "z": 4,
        "name": "怪異電波：寶可夢出招後防禦特防提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 598,
        "effect": {
          "id": 18107509,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 598,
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
          "notes": "「在寶可夢使出招式時」不限成功與否，用 afterMove 加 moveId（不加 requireHit）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的防禦和特防１階段。"
      },
      {
        "cell": 1029600011,
        "x": -2, "y": -3, "z": 5,
        "name": "對手中寶可夢招式及拍組招式後特防↓９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18104409,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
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
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「以對手為對象的寶可夢招式時」編成寶可夢招式成功後（afterMove + requireHit，變化招式怪異電波也算）降低命中對象的特防 1 階；「以對手為對象的拍組招式後」編成 afterSync。"
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的特防１階段。在使出以對手為對象的拍組招式後，會降低對手的特防１階段。"
      },
      {
        "cell": 1029600012,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029600013,
        "x": 2, "y": 1, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029600014,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029600015,
        "x": 3, "y": 1, "z": -4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029600016,
        "x": 2, "y": 2, "z": -4,
        "name": "超光★電磁炮：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6044,
        "value": 2
      },
      {
        "cell": 1029600017,
        "x": 1, "y": 3, "z": -4,
        "name": "超光★電磁炮：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6044,
        "value": 2
      },
      {
        "cell": 1029600018,
        "x": 3, "y": 2, "z": -5,
        "name": "超光★電磁炮：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6044,
        "value": 2
      },
      {
        "cell": 1029600019,
        "x": 2, "y": 3, "z": -5,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1029600020,
        "x": 1, "y": 4, "z": -5,
        "name": "被攻擊時ＨＰ回復９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11012909,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "self",
                  "percent": 6.25
                }
              ]
            }
          ],
          "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1029600021,
        "x": 3, "y": 3, "z": -6,
        "name": "依特攻升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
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
        "cell": 1029600022,
        "x": 2, "y": 4, "z": -6,
        "name": "上場時賦予特殊增強Ｇ１",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17049301,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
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
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1029600023,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029600024,
        "x": -3, "y": 0, "z": 3,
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
        "cell": 1029600025,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029600026,
        "x": -2, "y": -1, "z": 3,
        "name": "怪異電波：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 598,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 598,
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
        "cell": 1029600027,
        "x": -3, "y": -1, "z": 4,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1029600028,
        "x": -1, "y": -2, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029600029,
        "x": -2, "y": -2, "z": 4,
        "name": "減輕特殊傷害２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13020502,
          "notes": "可減輕受到特殊招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到特殊招式攻擊時的傷害。"
      },
      {
        "cell": 1029600030,
        "x": -3, "y": -2, "z": 5,
        "name": "怪異電波：寶可夢使出變化招式時招式計量槽增加２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 598,
        "effect": {
          "id": 12021502,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 598,
              "cat": "status",
              "do": [
                {
                  "op": "gauge",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "只算寶可夢的變化招式；訓練家招式和道具不會觸發。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1029600031,
        "x": -1, "y": -3, "z": 4,
        "name": "怪異電波：招式後賦予特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 598,
        "effect": {
          "id": 17048709,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 598,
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
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1029600032,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029600033,
        "x": 2, "y": -3, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029600034,
        "x": 1, "y": -3, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029600035,
        "x": 3, "y": -4, "z": 1,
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
        "cell": 1029600036,
        "x": 2, "y": -4, "z": 2,
        "name": "超光★電磁炮：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 6044,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6044,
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
        "cell": 1029600037,
        "x": 1, "y": -4, "z": 3,
        "name": "超光★電磁炮：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6044,
        "value": 2
      },
      {
        "cell": 1029600038,
        "x": 3, "y": -5, "z": 2,
        "name": "超光★電磁炮：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6044,
        "value": 2
      },
      {
        "cell": 1029600039,
        "x": 2, "y": -5, "z": 3,
        "name": "傷藥：招式後招式次數回復２",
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
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029600040,
        "x": 1, "y": -5, "z": 4,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1029600041,
        "x": 3, "y": -6, "z": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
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
        "cell": 1029600042,
        "x": 2, "y": -6, "z": 4,
        "name": "傷藥：招式後招式次數回復２",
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
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029600043,
        "x": -2, "y": 2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029600044,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029600045,
        "x": -3, "y": 3, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029600046,
        "x": -2, "y": 3, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029600047,
        "x": -1, "y": 3, "z": -2,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1029600048,
        "x": -3, "y": 4, "z": -1,
        "name": "人氣上升如麻麻鰻魚王：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12960,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12960,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12960,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029600049,
        "x": -2, "y": 4, "z": -2,
        "name": "減輕物理傷害２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13020102,
          "notes": "可減輕受到物理招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1029600050,
        "x": -1, "y": 4, "z": -3,
        "name": "拍組招式後賦予至多一次特殊增強(２)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17066809,
          "triggers": [
            {
              "on": "afterSync",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "「此效果在對戰中僅會發揮１次」用 firstForTrigger 表示（只觸發一次）。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高我方全體拍組的下次特殊招式威力增強２階段。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1029600051,
        "x": -3, "y": 5, "z": -2,
        "name": "首次訓練家招式後特攻提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18112602,
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "「在訓練家首次使出招式時」：不限定招式，用 firstForTrigger 表示整場只觸發一次（這組有傷藥與訓練家招式兩個訓練家類招式，引擎的 first 會對每個招式各算一次，所以不用 first）。"
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會提高我方全體拍組的特攻２階段。"
      },
      {
        "cell": 1029600052,
        "x": 0, "y": 3, "z": -3,
        "name": "電電★直播主之電磁炮：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 101800,
        "value": 25
      },
      {
        "cell": 1029600053,
        "x": 0, "y": -3, "z": 3,
        "name": "電電★直播主之電磁炮：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 101800,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 99033101,
        "name": "奇樹的全神貫注",
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的下次拍組招式威力增強１階段。受到招式攻擊時，會提高我方全體拍組的下次拍組招式威力增強１階段。",
        "key": "ex99033101",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 1
              }
            ]
          },
          {
            "on": "hitByMove",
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
        "notes": "專屬幸運技能「奇樹的全神貫注」（itemId 540000000154，PotentialLot 707025，單一技能）。PassiveSkillChild：17087009 寶可夢出招後賦予拍組招式增強(１)Ｇ９（在寶可夢使出招式時，我方全體下次拍組招式威力增強 +1：用 afterMove，不要求成功，訓練家招式和道具不會觸發）、17081509 被攻擊時賦予拍組招式增強(１)Ｇ９。"
      },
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
        "notes": "專屬幸運技能（itemId 540000000470，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "專屬幸運技能（itemId 540000000470，PotentialLot 707005 三選一之一）。"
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
        "notes": "專屬幸運技能（itemId 540000000470，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-01-12 核對 PoMaTools 的 _startDate（2024-01-12T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 strikeS（2024-01-12 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "沒有超級進化、極巨化、太晶化等形態；這組拍組沒有 max 招式。",
      "超光★電磁炮（buddy 招式）的開放條件「自己的下次特殊招式威力增強為３階段以上時」、封印條件「為２階段以下時」以 specialBoost（n: 3）表示。降低對手特防２階段、麻痺（100%）、50% 畏縮（依「有機率的追加效果」，預設當作沒發生）。",
      "怪異電波（變化招式）降低對手特攻 2 階段，效果放 onUse；傷藥是道具類招式（2 次），onUse 為 healMaxHp；「人氣上升如麻麻鰻魚王」（訓練家招式，1 次）：擊中要害率 +3、我方全體下次特殊招式威力增強 +2，挺住狀態只影響我方生存，只記在紀錄裡。",
      "被動「擊中要害無效」只影響我方受到的傷害，未編碼；「首次訓練家招式後特攻提升Ｇ４」在自己第一次使出訓練家類招式（傷藥或人氣上升如麻麻鰻魚王）時，我方全體特攻 +4（firstForTrigger，整場一次）；石盤「首次訓練家招式後特攻提升Ｇ２」同理，特攻 +2。",
      "超覺醒被動「電電★直播主」（TrainerSpecialAwaking 32018101，超覺醒 5 解鎖）：依特攻升幅拍組招式↑（依官方效果資料 16014401 逐階計算）；被攻擊時自己的下次特殊招式威力增強 +1；擊中要害無效Ｇ只影響我方受到的要害，未編碼。",
      "石盤有機率的效果（怪異電波、超光★電磁炮招式後招式計量槽增加３ 40%、傷藥與人氣上升如麻麻鰻魚王招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；道具與訓練家招式的石盤依規則用 afterTrainer 加 moveId。「依特攻升幅拍組招式↑」依官方效果資料 16014401 逐階計算。「拍組招式後賦予至多一次特殊增強(２)Ｇ９」用 firstForTrigger 表示整場只發揮一次。",
      "未編碼：石盤「首次拍組招式後下次傷害防禦」「僅限一次再次挺住」「減輕特殊／物理傷害２」「傷藥：ＨＰ回復招式回復量增加１」只影響我方生存、受到的傷害或 HP。",
      "專屬幸運技能：itemId 540000000154（PotentialLot 707025）單一技能 奇樹的全神貫注（寶可夢出招後、被攻擊時，我方全體下次拍組招式增強各 +1）；itemId 540000000470（PotentialLot 707005）三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
