/* 訓練家＆毒貝比 — 來源：brybry 遊戲資料表（trainerId 18000021021，2026-12-14 取得，首次推出 2026-08-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "18000021021",
    "releaseDate": "2026-08-28",
    "name": "訓練家＆毒貝比",
    "short": "訓練家（毒貝比）",
    "mon": "毒貝比",
    "type": "poison",
    "weak": "ground",
    "role": "support",
    "rarity": 5,
    "category": "bpMaster",
    "exRole": null,
    "tags": [
      "毒",
      "帕希歐",
      "主角"
    ],
    "themeSkills": [
      {
        "tag": "毒",
        "hp": 60
      },
      {
        "tag": "帕希歐",
        "hp": 13
      },
      {
        "tag": "主角",
        "hp": 13
      }
    ],
    "stats": {
      "hp": [
        100,
        176,
        248,
        534,
        594,
        654,
        834
      ],
      "atk": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        17,
        50,
        80,
        201,
        225,
        249,
        321
      ],
      "spa": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        17,
        50,
        80,
        201,
        225,
        249,
        321
      ],
      "spe": [
        12,
        48,
        81,
        213,
        241,
        269,
        353
      ]
    },
    "moves": [
      {
        "id": 51,
        "name": "溶解液",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 19,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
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
        "id": 19021,
        "name": "防禦強化Ｇ",
        "desc": "提高我方全體拍組的防禦２階段。",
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
            "stat": "def",
            "n": 2,
            "chance": 1
          }
        ]
      },
      {
        "id": 92,
        "name": "劇毒",
        "desc": "讓對手陷入劇毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic"
          }
        ]
      },
      {
        "id": 17019,
        "name": "大家準備好！",
        "desc": "提高我方全體拍組的特攻和特防２階段。提高我方全體拍組的下次拍組招式威力增強３階段。",
        "group": "trainer",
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
            "stat": "spa",
            "n": 2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2,
            "chance": 1
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "sync",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 127600,
      "name": "踏上異世界旅程之毒之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "poison",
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
        "id": 28021301,
        "name": "毒之領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有毒標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "毒",
            "cap": 0.2
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 22010309,
        "name": "下降機率提升９",
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。",
        "statDropChanceMultiplier": 10,
        "notes": "下降機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：溶解液的特防−1 10% → 100%。依「有機率的追加效果」設定。"
      },
      {
        "id": 11011009,
        "name": "攻擊時ＨＰ回復Ｇ９",
        "desc": "使出招式攻擊成功時，會回復我方全體拍組的ＨＰ。",
        "notes": "此效果尚未模擬：回復我方 HP，不影響輸出。"
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notes": "此效果尚未模擬：對手的攻擊不會擊中要害，不影響輸出。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800105000,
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
        "cell": 1800105001,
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
        "cell": 1800105002,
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
        "cell": 1800105003,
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
        "cell": 1800105004,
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
        "cell": 1800105005,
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
        "cell": 1800105006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800105007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800105008,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 51,
        "value": 2,
        "name": "溶解液：威力+2"
      },
      {
        "cell": 1800105009,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800105010,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 51,
        "value": 2,
        "name": "溶解液：威力+2"
      },
      {
        "cell": 1800105011,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "moveId": 51,
        "kind": "passive",
        "name": "溶解液：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 51,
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
        "cell": 1800105012,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 51,
        "value": 2,
        "name": "溶解液：威力+2"
      },
      {
        "cell": 1800105013,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10,
        "name": "防禦+10"
      },
      {
        "cell": 1800105014,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時特防下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1800105015,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次拍組招式後場地招式計量槽加速",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1800105016,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手中毒傷害增加２",
        "effect": {
          "notes": "增加對手受到的中毒及劇毒傷害：引擎不模擬中毒的持續傷害，未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的中毒及劇毒傷害。"
      },
      {
        "cell": 1800105017,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800105018,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 0,
        "z": 3,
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
        "cell": 1800105019,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800105020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800105021,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1800105022,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "moveId": 92,
        "kind": "passive",
        "name": "劇毒：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 92,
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
        "cell": 1800105023,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "moveId": 19021,
        "kind": "passive",
        "name": "防禦強化Ｇ：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19021,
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
        "cell": 1800105024,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "moveId": 19021,
        "kind": "passive",
        "name": "防禦強化Ｇ：招式後防禦提升Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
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
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的防禦１階段。"
      },
      {
        "cell": 1800105025,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時擊中要害率提升Ｇ１",
        "effect": {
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
        "cell": 1800105026,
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
        "cell": 1800105027,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800105028,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800105029,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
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
        "cell": 1800105030,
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
        "cell": 1800105031,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 92,
        "value": 10,
        "name": "劇毒：命中率+10"
      },
      {
        "cell": 1800105032,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800105033,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10,
        "name": "特防+10"
      },
      {
        "cell": 1800105034,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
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
        "cell": 1800105035,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -6,
        "z": 3,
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
        "cell": 1800105036,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後ＨＰ中回復Ｇ１",
        "effect": {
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
        "cell": 1800105037,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800105038,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800105039,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800105040,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 51,
        "value": 2,
        "name": "溶解液：威力+2"
      },
      {
        "cell": 1800105041,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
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
        "cell": 1800105042,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 51,
        "value": 2,
        "name": "溶解液：威力+2"
      },
      {
        "cell": 1800105043,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "moveId": 17019,
        "kind": "passive",
        "name": "大家準備好！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17019,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17019,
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
        "cell": 1800105044,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "moveId": 17019,
        "kind": "passive",
        "name": "大家準備好！：招式後特防提升Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17019,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特防１階段。"
      },
      {
        "cell": 1800105045,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後賦予特殊增強Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800105046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 127600,
        "value": 25,
        "name": "踏上異世界旅程之毒之光線：威力+25"
      },
      {
        "cell": 1800105047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 127600,
        "value": 25,
        "name": "踏上異世界旅程之毒之光線：威力+25"
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "訓練家（trainerId 以 18000 開頭的「主角」拍組）沒有官方角色名：lsd 的 trainer_name 沒有 ch8000，名稱「訓練家」取自 PoMaTools 的 cnName；為了在選擇拍組中分辨，名稱寫成「訓練家＆寶可夢名」。",
      "道館模擬使用預設招式時間。",
      "依對戰點數兌換（PoMaTools exclusivity 994）歸類為 bpMaster；沒有 EX 體系、超級進化、極巨化或超覺醒被動。",
      "傷藥、防禦強化Ｇ等道具和訓練家招式只會觸發 afterTrainer，綁在這些招式上的石盤被動依此寫成 afterTrainer。",
      "「機率」類效果（計量槽增加、招式次數回復）依引擎「有機率的追加效果」設定，預設當作沒有發生；機率取自說明文字。",
      "我方受到的傷害、HP 回復量、持續傷害、挺住等不影響輸出的效果未模擬，石盤保留原始說明。",
      "「毒之領袖」的受傷減輕（１０％，每對＋２％，最多１４％）只影響我方受到的傷害，未模擬；威力部分已編碼（１０％，每多１對毒標籤拍組＋５％，最多２０％）。",
      "被動「下降機率提升９」沒有編碼：溶解液的降特防 10% 機率維持原值（引擎預設機率效果不發生；若依「等級＋1」約定應必定發動，這是推測）。",
      "中毒傷害增加不影響輸出，未模擬；中毒無效、畏縮無效、解除異常、解除妨害已編碼為免疫或解除。",
      "劇毒的持續傷害不在引擎模擬範圍內。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
