/* 晝珠＆雷吉艾斯 — 來源：brybry 遊戲資料表（trainerId 10206000000，2026-12-14 取得，首次推出 2023-08-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10206000000",
    "releaseDate": "2023-08-28",
    "name": "晝珠＆雷吉艾斯",
    "short": "晝珠",
    "mon": "雷吉艾斯",
    "type": "ice",
    "weak": "fire",
    "role": "support",
    "exRole": null,
    "rarity": 5,
    "category": "bpMaster",
    "tags": [
      "冰",
      "卡洛斯",
      "對戰設施的強者",
      "組隊對戰",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "hp": 60
      },
      {
        "tag": "卡洛斯",
        "hp": 13
      },
      {
        "tag": "對戰設施的強者",
        "hp": 13
      },
      {
        "tag": "組隊對戰",
        "hp": 15
      },
      {
        "tag": "鬥志昂揚",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        102,
        183,
        261,
        569,
        633,
        697,
        889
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
        46,
        76,
        186,
        210,
        234,
        306
      ],
      "spa": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spd": [
        19,
        53,
        86,
        207,
        235,
        263,
        347
      ],
      "spe": [
        10,
        41,
        71,
        192,
        216,
        240,
        312
      ]
    },
    "moves": [
      {
        "id": 524,
        "name": "冰息",
        "desc": "除了特定情況之外，只要攻擊命中就必定會擊中要害。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 38,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "alwaysCrit": true,
        "notes": "「除了特定情況之外，只要攻擊命中就必定會擊中要害」編成 alwaysCrit；「特定情況」（例如對手有可避免被擊中要害的被動）引擎沒有對應，未模擬。"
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
        "id": 12060,
        "name": "我等不及了喲！",
        "desc": "回復我方的ＨＰ，為最大ＨＰ的１００％。讓我方變成下次傷害防禦狀態。",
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
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 100
          }
        ],
        "notes": "「讓我方變成下次傷害防禦狀態」只影響我方受到的傷害，引擎沒有對應，未編碼；回復 100% HP 用 healMaxHp 表示。"
      }
    ],
    "sync": {
      "id": 101100,
      "name": "好勝的二女兒之冰之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 28020701,
        "name": "冰之領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有冰標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "冰",
            "cap": 0.2
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "notes": "提高我方全體拍組的招式威力 +10%，我方隊伍每多 1 對冰標籤拍組 +5%（最多 +20%，數值來自被動說明與 MoveAndPassiveSkillDigit）。"
      },
      {
        "id": 14010101,
        "name": "瀕死時爆炸",
        "desc": "陷入瀕死狀態前會使出大爆炸。",
        "notes": "大爆炸（遊戲表 Move 153：一般屬性物理、威力 350、打全體）照一般招式計算，吃得到招式等級、能力階段和下次物理招式威力增強；這些細節遊戲資料沒有寫，是推測。",
        "triggers": [
          {
            "on": "beforeFaint",
            "do": [
              {
                "op": "explosion"
              }
            ]
          }
        ]
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      },
      {
        "id": 18048909,
        "name": "被攻擊時防禦提升Ｇ９",
        "desc": "受到招式攻擊時，會提高我方全體拍組的防禦１階段。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "def",
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1020600000,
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
        "cell": 1020600001,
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
        "cell": 1020600002,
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
        "cell": 1020600003,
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
        "cell": 1020600004,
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
        "cell": 1020600005,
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
        "cell": 1020600006,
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
        "cell": 1020600007,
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
        "cell": 1020600008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020600009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1020600010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "冰息：威力+4",
        "kind": "power",
        "moveId": 524,
        "value": 4
      },
      {
        "cell": 1020600011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "冰息：威力+4",
        "kind": "power",
        "moveId": 524,
        "value": 4
      },
      {
        "cell": 1020600012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "冰息：威力+4",
        "kind": "power",
        "moveId": 524,
        "value": 4
      },
      {
        "cell": 1020600013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "moveId": 524,
        "name": "冰息：招式後招式計量槽增加３",
        "kind": "passive",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 524,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率計量槽 +1，依「有機率的追加效果」設定表示（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020600014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次危機時ＨＰ回復４",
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
        "cell": 1020600015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "冰息：命中率+10",
        "kind": "accuracy",
        "moveId": 524,
        "value": 10
      },
      {
        "cell": 1020600016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "moveId": 524,
        "name": "冰息：寶可夢出招後特攻↑Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 18045209,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 524,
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
          "notes": "階級 9：每次使出這招都提高我方全體特攻 1 階段（遊戲說明沒有機率）；「寶可夢使出招式」編成寶可夢招式（afterMove）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1020600017,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 5,
        "orbs": 60,
        "name": "特防下降無效",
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
        "cell": 1020600018,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1020600019,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020600020,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020600021,
        "x": -3,
        "y": -1,
        "z": 4,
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
        "cell": 1020600022,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020600023,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "moveId": 19041,
        "name": "特防強化Ｇ：招式後招式次數回復２",
        "kind": "passive",
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 19041,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19041,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級 2 → 30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定表示（預設當作沒發生）。這個招式是道具招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1020600024,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "moveId": 12060,
        "name": "我等不及了喲！：我方中招後解除異常狀態９",
        "kind": "passive",
        "effect": {
          "id": 17030909,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12060,
              "do": [
                {
                  "op": "cure",
                  "who": "allyTarget",
                  "kinds": [
                    "paralysis",
                    "poison",
                    "toxic",
                    "burn",
                    "sleep",
                    "freeze"
                  ]
                }
              ]
            }
          ],
          "notes": "我等不及了喲！成功時解除受到回復的我方拍組的異常狀態。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會解除受到該招式效果影響的我方拍組的異常狀態。"
      },
      {
        "cell": 1020600025,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "moveId": 19041,
        "name": "特防強化Ｇ：招式後特防提升Ｇ１",
        "kind": "passive",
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
          "notes": "這個招式是道具招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特防１階段。"
      },
      {
        "cell": 1020600026,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020600027,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020600028,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020600029,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020600030,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 5,
        "orbs": 60,
        "name": "冰凍無效",
        "kind": "passive",
        "effect": {
          "id": 17010401,
          "immune": [
            "freeze"
          ]
        },
        "encoded": true,
        "desc": "不會陷入冰凍狀態。"
      },
      {
        "cell": 1020600031,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "冰息：威力+4",
        "kind": "power",
        "moveId": 524,
        "value": 4
      },
      {
        "cell": 1020600032,
        "x": 3,
        "y": -5,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "冰息：威力+4",
        "kind": "power",
        "moveId": 524,
        "value": 4
      },
      {
        "cell": 1020600033,
        "x": 2,
        "y": -5,
        "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1020600034,
        "x": 1,
        "y": -5,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時擊中要害率提升Ｇ１",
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
        "cell": 1020600035,
        "x": 3,
        "y": -6,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "moveId": 524,
        "name": "冰息：對手中招後賦予冰凍１",
        "kind": "passive",
        "effect": {
          "id": 17041901,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 524,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "freeze",
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "等級 1 → 20％機率（遊戲說明），依「有機率的追加效果」設定表示（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有２０％的機率會讓對手陷入冰凍狀態。"
      },
      {
        "cell": 1020600036,
        "x": 2,
        "y": -6,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後ＨＰ中回復Ｇ１",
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
        "cell": 1020600037,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 5,
        "orbs": 60,
        "name": "冰雹無效",
        "kind": "passive",
        "effect": {
          "id": 17010501,
          "notes": "不會受到冰雹所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1020600038,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020600039,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020600040,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020600041,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020600042,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "冰雹時攻擊招式威力↓２",
        "kind": "passive",
        "effect": {
          "id": 13022002,
          "notes": "冰雹時減輕受到招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為冰雹時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1020600043,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "冰雹時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010502,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1020600044,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "冰雹時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040301,
          "notes": "冰雹時每次行動後回復自己的ＨＰ：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為冰雹時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1020600045,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "moveId": 19160,
        "name": "絕佳強化：招式後招式次數回復２",
        "kind": "passive",
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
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
          "notes": "等級 2 → 30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定表示（預設當作沒發生）。這個招式是道具招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1020600046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "好勝的二女兒之冰之光線：威力+25",
        "kind": "power",
        "moveId": 101100,
        "value": 25
      },
      {
        "cell": 1020600047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "好勝的二女兒之冰之光線：威力+25",
        "kind": "power",
        "moveId": 101100,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 bpMaster（Trainer 表 exclusivity 1、scoutMethod 2；PoMaTools meta.exclusivity 994）。體系 輔助型（Trainer.role 2，引擎 support）；Trainer 表有 exScheduleId，PoMaTools meta 有 hasEX 與 EX 立繪日期，但 meta.exRole 為 −1 → exRole null（和已收錄的 10201000000 一樣不另外標記 EX 立繪）。首次推出日期 2023-08-28 取自 PoMaTools 的 _startDate（1693202400000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null，也沒有 megaScale／teraScale；也沒有專屬幸運技能（PotentialItem 沒有這組拍組的列）。",
      "「絕佳強化」（19160）、「特防強化Ｇ」（19041）在 Move 表是 user=Pokemon、u3=2、不耗計量槽，編成 group \"item\"（引擎當訓練家招式，觸發 afterTrainer）；「我等不及了喲！」是訓練家招式（user=Trainer，使用次數 1），石盤上綁在這三招的被動都用 afterTrainer。",
      "「冰息」必定擊中要害編成 alwaysCrit；「我等不及了喲！」的「下次傷害防禦狀態」未編碼。招式後招式計量槽增加３（40％）、招式後招式次數回復２（30％）、對手中招後賦予冰凍１（20％）都依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "沒有模擬的效果（只影響我方 HP、受到的傷害或狀態，不影響輸出）：擊中要害無效、冰雹無效、冰雹時攻擊招式威力↓、冰雹時ＨＰ回復、領袖的傷害減輕。我方中招後解除異常狀態用引擎的 cure 表示。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。這組拍組的 AbilityPanel 只有一個版本（version 0，scheduleId FOREVER），沒有延伸石盤。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
