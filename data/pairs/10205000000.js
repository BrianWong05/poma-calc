/* 夕絲＆炎帝 — 來源：brybry 遊戲資料表（trainerId 10205000000，2026-12-14 取得，首次推出 2021-07-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10205000000",
    "releaseDate": "2021-07-28",
    "name": "夕絲＆炎帝",
    "short": "夕絲",
    "mon": "炎帝",
    "type": "fire",
    "weak": "water",
    "role": "support",
    "exRole": null,
    "rarity": 5,
    "category": "bpMaster",
    "tags": [
      "火",
      "卡洛斯",
      "對戰設施的強者",
      "組隊對戰",
      "大小姐"
    ],
    "themeSkills": [
      {
        "tag": "火",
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
        "tag": "大小姐",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        98,
        169,
        235,
        499,
        555,
        611,
        779
      ],
      "atk": [
        13,
        40,
        64,
        163,
        183,
        203,
        263
      ],
      "def": [
        14,
        43,
        70,
        180,
        204,
        228,
        300
      ],
      "spa": [
        8,
        32,
        53,
        141,
        161,
        181,
        241
      ],
      "spd": [
        14,
        43,
        70,
        180,
        204,
        228,
        300
      ],
      "spe": [
        13,
        52,
        88,
        231,
        263,
        295,
        391
      ]
    },
    "moves": [
      {
        "id": 172,
        "name": "火焰輪",
        "desc": "解除自己的冰凍狀態。有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 42,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "thawsUser": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 19111,
        "name": "慢性回復Ｇ",
        "desc": "讓我方全體拍組變成附帶回復狀態。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "notes": "「附帶回復狀態」只影響我方 HP，引擎不模擬，未編碼。"
      },
      {
        "id": 221,
        "name": "神聖之火",
        "desc": "解除自己的冰凍狀態。有５０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 87,
        "acc": 95,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "thawsUser": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.5
          }
        ]
      },
      {
        "id": 12050,
        "name": "別客氣喲",
        "desc": "提高我方全體拍組的防禦和特防４階段。",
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
            "stat": "def",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 4
          }
        ]
      }
    ],
    "sync": {
      "id": 87200,
      "name": "內向的三女兒之火之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fire",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 28020301,
        "name": "火之領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有火標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "火",
            "cap": 0.2
          }
        ],
        "notes": "提高我方全體拍組的招式威力 +10%，我方隊伍每多 1 對火標籤拍組 +5%（最多 +20%，數值來自被動說明）；「減輕我方受到招式攻擊時的傷害」不影響輸出，未編碼。"
      },
      {
        "id": 12020409,
        "name": "被攻擊時招式計量槽增加９",
        "desc": "受到招式攻擊時，會幫自己增加１條招式計量槽。",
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
      {
        "id": 11011003,
        "name": "攻擊時ＨＰ回復Ｇ３",
        "desc": "使出招式攻擊成功時，有４０％的機率會回復我方全體拍組的ＨＰ。",
        "notes": "使出招式攻擊成功時有４０％機率回復我方全體拍組的 HP：沒有公布回復量，未編碼。"
      },
      {
        "id": 17030301,
        "name": "解除妨害狀態",
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。",
        "cureFirst": "interference"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1020500000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020500001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1020500002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020500003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1020500004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020500005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020500006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020500007,
        "x": 2, "y": 1, "z": -3,
        "energy": 4,
        "orbs": 48,
        "name": "神聖之火：威力+3",
        "kind": "power",
        "moveId": 221,
        "value": 3
      },
      {
        "cell": 1020500008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020500009,
        "x": 3, "y": 1, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "神聖之火：威力+3",
        "kind": "power",
        "moveId": 221,
        "value": 3
      },
      {
        "cell": 1020500010,
        "x": 2, "y": 2, "z": -4,
        "energy": 5,
        "orbs": 60,
        "name": "神聖之火：招式後招式計量槽增加１",
        "kind": "passive",
        "moveId": 221,
        "effect": {
          "id": 12020101,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 221,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "等級 1 → 20％機率，20%機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020500011,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1020500012,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "神聖之火：威力+3",
        "kind": "power",
        "moveId": 221,
        "value": 3
      },
      {
        "cell": 1020500013,
        "x": 2, "y": 3, "z": -5,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "神聖之火：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 221,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 221,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40%機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020500014,
        "x": 1, "y": 4, "z": -5,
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
        "cell": 1020500015,
        "x": 3, "y": 3, "z": -6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "被攻擊時防禦提升１",
        "kind": "passive",
        "effect": {
          "id": 18043201,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有２０％的機率會提高自己的防禦１階段。"
      },
      {
        "cell": 1020500016,
        "x": 2, "y": 4, "z": -6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "首次上場時場地招式計量槽加速",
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
        "cell": 1020500017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020500018,
        "x": -3, "y": 0, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020500019,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020500020,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1020500021,
        "x": -3, "y": -1, "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1020500022,
        "x": -1, "y": -2, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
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
        "cell": 1020500023,
        "x": -2, "y": -2, "z": 4,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "慢性回復Ｇ：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 19111,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19111,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40%機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。道具／訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020500024,
        "x": -3, "y": -2, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "慢性回復Ｇ：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 19111,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19111,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19111,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40%機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具／訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1020500025,
        "x": -1, "y": -3, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "防禦下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ]
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1020500026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020500027,
        "x": 2, "y": -3, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "火焰輪：威力+3",
        "kind": "power",
        "moveId": 172,
        "value": 3
      },
      {
        "cell": 1020500028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020500029,
        "x": 3, "y": -4, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "火焰輪：威力+3",
        "kind": "power",
        "moveId": 172,
        "value": 3
      },
      {
        "cell": 1020500030,
        "x": 2, "y": -4, "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1020500031,
        "x": 1, "y": -4, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿的狀態上場時變成挺住狀態：引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1020500032,
        "x": 3, "y": -5, "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "火焰輪：威力+3",
        "kind": "power",
        "moveId": 172,
        "value": 3
      },
      {
        "cell": 1020500033,
        "x": 2, "y": -5, "z": 3,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "火焰輪：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 172,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 172,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40%機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020500034,
        "x": 1, "y": -5, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "拍組招式後解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030601,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "cure",
                  "who": "self",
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
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會解除自己的異常狀態。"
      },
      {
        "cell": 1020500035,
        "x": 3, "y": -6, "z": 3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "被攻擊時特防提升１",
        "kind": "passive",
        "effect": {
          "id": 18043301,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有２０％的機率會提高自己的特防１階段。"
      },
      {
        "cell": 1020500036,
        "x": 2, "y": -6, "z": 4,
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
        "cell": 1020500037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020500038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020500039,
        "x": -3, "y": 3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1020500040,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020500041,
        "x": -1, "y": 3, "z": -2,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "對手異常時威力提升２",
        "kind": "passive",
        "effect": {
          "id": 13012102,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "targetAilment"
            }
          ],
          "notes": "階級 2 × 10% = +20%（引擎通用規則，遊戲資料沒有給百分比）；「對手陷入異常狀態」用 targetAilment，只算自己的寶可夢招式（含同步招式），不含拍組招式。"
        },
        "encoded": true,
        "desc": "當對手陷入異常狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1020500042,
        "x": -3, "y": 4, "z": -1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時異常無效",
        "kind": "passive",
        "effect": {
          "id": 17011001,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": "sunny"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，不會陷入異常狀態。"
      },
      {
        "cell": 1020500043,
        "x": -2, "y": 4, "z": -2,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "別客氣喲：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 12050,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12050,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40%機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。道具／訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020500044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時命中率提升Ｇ１",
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
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的命中率１階段。"
      },
      {
        "cell": 1020500045,
        "x": -3, "y": 5, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "別客氣喲：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 12050,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12050,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12050,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40%機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具／訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1020500046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "內向的三女兒之火之衝擊：威力+25",
        "kind": "power",
        "moveId": 87200,
        "value": 25
      },
      {
        "cell": 1020500047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "內向的三女兒之火之衝擊：威力+25",
        "kind": "power",
        "moveId": 87200,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 bpMaster（Trainer 表 exclusivity 1、scoutMethod 2；PoMaTools meta.exclusivity 994）。體系 輔助型（Trainer.role 2，引擎 support），沒有 EX 體系（PoMaTools meta.exRole −1）→ exRole null。首次推出日期 2021-07-28 取自 PoMaTools 的 _startDate（1627452000000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "這組有 EX 立繪／姿勢（PoMaTools features.ex = true，_exStartDate 1724824800000 = 2024-08-28；Trainer.exScheduleId chara_6080_0828_FOREVER）。EX 開放只影響外觀和 6★EX 的培養上限，沒有獨立的招式或被動資料，引擎的拍組資料也沒有 EX 外觀欄位（已併入的 bpMaster 拍組也沒有），所以沒有編碼；EX 體系（exRole）沒有（meta.exRole −1）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null，也沒有 megaScale／teraScale；也沒有專屬幸運技能（PotentialItem 沒有這組拍組的列）。",
      "「慢性回復Ｇ」在 Move 表是 user=Pokemon、u3=2、不耗計量槽、使用次數 2，編成 group \"item\"（引擎當訓練家招式，觸發 afterTrainer）；「別客氣喲」是訓練家招式（user=Trainer，使用次數 1），石盤上綁在這兩招的被動都用 afterTrainer。「慢性回復Ｇ」的附帶回復只影響 HP，未模擬。",
      "「火焰輪」10%、「神聖之火」50% 灼傷是有機率的追加效果；被動／石盤的「招式後招式計量槽增加」（20%／40%）、「招式後招式次數回復３」（40%）也一樣，都依「有機率的追加效果」設定表示（預設當作沒發生）。火焰輪、神聖之火的「解除自己的冰凍狀態」用引擎的 thawsUser 表示。",
      "「對手異常時威力提升２」用階級 × 10% = +20% 的通用規則，條件 targetAilment（引擎的「對手有異常狀態」）。",
      "沒有模擬的效果（只影響我方 HP 或狀態，不影響輸出）：攻擊時ＨＰ回復Ｇ３、無傷上場時挺住、「慢性回復Ｇ」的附帶回復。拍組招式後解除異常狀態用引擎的 cure 表示。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。這組拍組的 AbilityPanel 沒有延伸石盤。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
