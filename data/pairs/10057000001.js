/* 希巴＆大岩蛇 — 來源：brybry 遊戲資料表（trainerId 10057000001，2026-12-14 取得，首次推出 2023-04-22）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10057000001",
    "releaseDate": "2023-04-22",
    "name": "希巴＆大岩蛇",
    "short": "希巴",
    "mon": "大岩蛇",
    "type": "rock",
    "weak": "grass",
    "role": "support",
    "rarity": 5,
    "category": "variety",
    "exRole": null,
    "tags": [
      "岩石",
      "關都",
      "四天王",
      "鍛鍊精壯的身體",
      "甜點愛好者"
    ],
    "themeSkills": [
      {
        "tag": "岩石",
        "hp": 60
      },
      {
        "tag": "關都",
        "hp": 13
      },
      {
        "tag": "四天王",
        "hp": 13
      },
      {
        "tag": "鍛鍊精壯的身體",
        "hp": 15
      },
      {
        "tag": "甜點愛好者",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        97,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        7,
        30,
        51,
        139,
        155,
        171,
        219
      ],
      "def": [
        15,
        52,
        88,
        231,
        259,
        287,
        371
      ],
      "spa": [
        5,
        22,
        37,
        103,
        115,
        127,
        163
      ],
      "spd": [
        13,
        50,
        83,
        215,
        243,
        271,
        355
      ],
      "spe": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ]
    },
    "moves": [
      {
        "id": 88,
        "name": "落石",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 23,
        "acc": 90,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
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
        "id": 103,
        "name": "刺耳聲",
        "desc": "降低對手的防禦２階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2
          }
        ]
      },
      {
        "id": 10579,
        "name": "實力突破極限",
        "desc": "提高我方全體拍組的攻擊２階段。提高我方全體拍組的防禦６階段。提高我方全體拍組的下次物理招式威力增強１階段。",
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
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 6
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
    "sync": {
      "id": 97500,
      "name": "強大力量之岩石衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "rock",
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
        "id": 17040201,
        "name": "無傷上場時挺住",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。",
        "notCounted": "挺住狀態：不計算我方受到的傷害。"
      },
      {
        "id": 18096909,
        "name": "被攻擊時速度提升Ｇ９",
        "desc": "受到招式攻擊時，會提高我方全體拍組的速度１階段。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 13020102,
        "name": "減輕物理傷害２",
        "desc": "可減輕受到物理招式攻擊時的傷害。",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1005700100,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1005700101,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1005700102,
        "x": 0,
        "y": -1,
        "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1005700103,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1005700104,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1005700105,
        "x": 0,
        "y": 1,
        "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1005700106,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1005700107,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1005700108,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1005700109,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "落石：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 88,
        "value": 4
      },
      {
        "cell": 1005700110,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "落石：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 88,
        "value": 4
      },
      {
        "cell": 1005700111,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "落石：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 88,
        "value": 4
      },
      {
        "cell": 1005700112,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "落石：命中率+10",
        "energy": 5,
        "orbs": 60,
        "kind": "accuracy",
        "moveId": 88,
        "value": 10
      },
      {
        "cell": 1005700113,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "落石：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 88,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 88,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1005700114,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "落石：寶可夢出招後攻擊↑Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 88,
        "effect": {
          "id": 18043009,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 88,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1005700115,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "防禦+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1005700116,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "再次挺住２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040402,
          "notes": "挺住的效果使 HP 剩下 1 時有 30％ 機率再次挺住：只影響我方生存，未模擬。"
        },
        "encoded": false,
        "desc": "除了特定情況之外，當挺住的效果使ＨＰ剩下１時，有３０％的機率會讓自己再次變成挺住狀態。"
      },
      {
        "cell": 1005700117,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1005700118,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1005700119,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1005700120,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1005700121,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "電屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010401,
          "notes": "可減輕受到電屬性招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到電屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1005700122,
        "x": -1,
        "y": -2,
        "z": 3,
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
        "cell": 1005700123,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1005700124,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "刺耳聲：寶可夢使出變化招式時招式計量槽增加２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 103,
        "effect": {
          "id": 12021502,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 103,
              "cat": "status",
              "do": [
                {
                  "op": "gauge",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "只算寶可夢的變化招式（刺耳聲）；道具類招式不會觸發。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1005700125,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1005700126,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1005700127,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1005700128,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1005700129,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1005700130,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1005700131,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1005700132,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "實力突破極限：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 10579,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10579,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10579,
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
        "cell": 1005700133,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "實力突破極限：招式後速度提升Ｇ１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10579,
        "effect": {
          "id": 18044101,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10579,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1005700134,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "首次拍組招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010301,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1005700135,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "特防+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1005700136,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "實力突破極限：招式後附帶回復Ｇ",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10579,
        "effect": {
          "id": 17043001,
          "notes": "招式成功時讓我方全體變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1005700137,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1005700138,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1005700139,
        "x": -3,
        "y": 3,
        "z": 0,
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
        "cell": 1005700140,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "落石：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 88,
        "value": 4
      },
      {
        "cell": 1005700141,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "落石：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 88,
        "value": 4
      },
      {
        "cell": 1005700142,
        "x": -3,
        "y": 4,
        "z": -1,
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
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1005700143,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "上場時速度提升Ｇ１",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18090301,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1005700144,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "首次危機時場地招式計量槽加速",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19022301,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1005700145,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "拍組招式後賦予至多一次物理增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17061009,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「此效果在對戰中僅會發揮１次」以首次拍組招式表示。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高我方全體拍組的下次物理招式威力增強１階段。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1005700146,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "強大力量之岩石衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 97500,
        "value": 25
      },
      {
        "cell": 1005700147,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "強大力量之岩石衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 97500,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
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
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
        ]
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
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
        ]
      }
    ],
    "notes": [
      "被動「無傷上場時挺住」、「減輕物理傷害２」和石盤「再次挺住２」、「沙暴無效」、「電屬性防守」、「首次拍組招式後下次傷害防禦」、「招式後附帶回復Ｇ」只影響我方受到的效果，未編碼。",
      "石盤「解除異常狀態」、「解除妨害狀態」、「麻痺無效」、「防禦下降無效」用引擎的 cureFirst／immune／statImmune 表示。",
      "石盤有機率的效果（招式後招式計量槽增加３、招式後招式次數回復２）依設定「有機率的追加效果」當作沒發生或發生。",
      "要害攻擊Ｇ＋是寶可夢的道具類招式、實力突破極限是訓練家招式，綁在它們身上的石盤效果用 afterTrainer 觸發。",
      "石盤「上場時速度提升Ｇ１」用 battleStart 表示（和「首次上場時」不同，超級進化等重新上場時也會再發動；這組不會超級進化）。",
      "專屬幸運技能三選一（被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３）依既有格式編碼。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
