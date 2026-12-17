/* 小優＆蒼響 — 來源：brybry 2.75 遊戲資料表（trainerId 10243000000，初登場 v2.3.0） */
(function (root) {
  const PAIR = {
    "id": "10243000000",
    "releaseDate": "2020-11-30",
    "name": "小優＆蒼響",
    "short": "小優",
    "mon": "蒼響",
    "type": "steel",
    "weak": "fire",
    "role": "strikeP",
    "rarity": 5,
    "exRole": "tech",
    "tags": [
      "鋼",
      "伽勒爾",
      "主角",
      "烹飪",
      "伽勒爾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "鋼",
        "atk": 30,
        "type": "steel"
      },
      {
        "tag": "伽勒爾",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "烹飪",
        "atk": 9
      },
      {
        "tag": "伽勒爾的冒險",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        92,
        161,
        227,
        491,
        547,
        603,
        771
      ],
      "atk": [
        20,
        75,
        126,
        335,
        379,
        423,
        555
      ],
      "def": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spa": [
        18,
        52,
        85,
        217,
        245,
        273,
        357
      ],
      "spd": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spe": [
        20,
        76,
        130,
        339,
        383,
        427,
        559
      ]
    },
    "moves": [
      {
        "id": 781,
        "name": "巨獸斬",
        "desc": "當對手的氣魄提高時，威力會變成１．５倍。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 144,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "powerIf": [
          {
            "cond": {
              "k": "foeSyncBuff"
            },
            "mult": 1.5,
            "label": "對手的氣魄提高"
          }
        ]
      },
      {
        "id": 19100,
        "name": "招式計量槽填充",
        "desc": "幫自己增加３條招式計量槽。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "gauge",
            "n": 3
          }
        ]
      },
      {
        "id": 583,
        "name": "嬉鬧",
        "desc": "有１０％的機率會降低對手的攻擊１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "phys",
        "power": 111,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1,
            "chance": 0.1
          }
        ]
      },
      {
        "id": 12430,
        "name": "全神貫注！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊２階段。讓自己變成下次必中要害狀態。",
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
            "stat": "atk",
            "n": 2,
            "chance": 1
          },
          {
            "op": "critNext",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 81000,
      "name": "掌握明日迎向勝利之巨獸斬",
      "desc": "當對手的氣魄提高時，威力會提高。",
      "group": "sync",
      "type": "steel",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "foeSyncBuff"
          },
          "mult": 2,
          "label": "對手的氣魄提高"
        }
      ],
      "notes": "「當對手的氣魄提高時，威力會提高」：遊戲資料沒有倍率數字，依 PoMaTools 是 ×2，和其他「符合條件時威力提高」的拍組招式相同。"
    },
    "max": null,
    "passives": [
      {
        "id": 18045902,
        "name": "上場時攻擊提升２",
        "desc": "上場時，會提高自己的攻擊２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 2,
                "chance": 1
              }
            ]
          }
        ]
      },
      {
        "id": 12020104,
        "name": "招式後招式計量槽增加４",
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.5
              }
            ]
          }
        ]
      },
      {
        "id": 16020101,
        "name": "首次拍組招式後招式次數回復１",
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。",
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
        "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。這組是招式計量槽填充和全神貫注！各回復 1 次。"
      }
    ],
    "saPassive": {
      "id": 32016101,
      "name": "妖精王之劍",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。使出拍組招式攻擊時，容易擊中要害。在訓練家使出招式時，會提高自己的下次物理招式威力增強３階段。",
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
              "n": 3,
              "cat": "phys",
              "who": "self"
            }
          ]
        }
      ],
      "critStage": [
        {
          "scope": "sync",
          "n": 1
        }
      ]
    },
    "grid": [
      {
        "cell": 1024300000,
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
        "cell": 1024300001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024300002,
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
        "cell": 1024300003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024300004,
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
        "cell": 1024300005,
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
        "cell": 1024300006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024300007,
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
        "cell": 1024300008,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 781,
        "value": 1,
        "name": "巨獸斬：威力+1"
      },
      {
        "cell": 1024300009,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1024300010,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "moveId": 781,
        "kind": "passive",
        "name": "巨獸斬：招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 781,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024300011,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1024300012,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 781,
        "value": 1,
        "name": "巨獸斬：威力+1"
      },
      {
        "cell": 1024300013,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1024300014,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 781,
        "value": 1,
        "name": "巨獸斬：威力+1"
      },
      {
        "cell": 1024300015,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 781,
        "kind": "passive",
        "name": "巨獸斬：招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 781,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024300016,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 781,
        "value": 2,
        "name": "巨獸斬：威力+2"
      },
      {
        "cell": 1024300017,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024300018,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1024300019,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 583,
        "value": 3,
        "name": "嬉鬧：威力+3"
      },
      {
        "cell": 1024300020,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1024300021,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "moveId": 583,
        "kind": "passive",
        "name": "嬉鬧：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 583,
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
        "cell": 1024300022,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 583,
        "value": 3,
        "name": "嬉鬧：威力+3"
      },
      {
        "cell": 1024300023,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 583,
        "value": 3,
        "name": "嬉鬧：威力+3"
      },
      {
        "cell": 1024300024,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10,
        "name": "防禦+10"
      },
      {
        "cell": 1024300025,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "moveId": 583,
        "kind": "passive",
        "name": "嬉鬧：下降機率提升２",
        "effect": {
          "statDropChanceMultiplier": 3,
          "notes": "下降機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３），這是推測。只提高嬉鬧本身的追加效果：嬉鬧的攻擊−1 10% → 30%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1024300026,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊下降無效",
        "effect": {
          "statImmune": [
            "atk"
          ]
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1024300027,
        "energy": 12,
        "orbs": 144,
        "x": -2,
        "y": -4,
        "z": 6,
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
        "cell": 1024300028,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1024300029,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1024300030,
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
        "cell": 1024300031,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 583,
        "value": 3,
        "name": "嬉鬧：威力+3"
      },
      {
        "cell": 1024300032,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 583,
        "value": 3,
        "name": "嬉鬧：威力+3"
      },
      {
        "cell": 1024300033,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "moveId": 12430,
        "kind": "passive",
        "name": "全神貫注！：招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12430,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12430,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024300034,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "moveId": 583,
        "kind": "passive",
        "name": "嬉鬧：效果絕佳時威力提升１",
        "effect": {
          "power": [{ "scope": "move", "value": 0.1, "cond": "superEffective", "moveId": 583 }]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1024300035,
        "energy": 12,
        "orbs": 144,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後計數加速１",
        "effect": {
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
        "cell": 1024300036,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時下次必中要害",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "critNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會讓自己變成下次必中要害狀態。"
      },
      {
        "cell": 1024300037,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1024300038,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024300039,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "moveId": 19100,
        "kind": "passive",
        "name": "招式計量槽填充：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19100,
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
        "cell": 1024300040,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024300041,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "招式擊中要害時攻擊提升２",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "crit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式擊中對手要害時，有３０％的機率會提高自己的攻擊１階段。"
      },
      {
        "cell": 1024300042,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 781,
        "value": 1,
        "name": "巨獸斬：威力+1"
      },
      {
        "cell": 1024300043,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 20,
        "name": "速度+20"
      },
      {
        "cell": 1024300044,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "moveId": 19100,
        "kind": "passive",
        "name": "招式計量槽填充：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024300045,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 781,
        "value": 2,
        "name": "巨獸斬：威力+2"
      },
      {
        "cell": 1024300046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 81000,
        "value": 25,
        "name": "掌握明日迎向勝利之巨獸斬：威力+25"
      },
      {
        "cell": 1024300047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 81000,
        "value": 25,
        "name": "掌握明日迎向勝利之巨獸斬：威力+25"
      },
      {
        "cell": 1024300048,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "擊中要害時威力提升２",
        "effect": {
          "power": [{ "scope": "all", "value": 0.2, "cond": "crit" }]
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1024300049,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024300050,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次攻擊時鋼屬性抵抗↓",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "rebuff",
                  "who": "hitTargets",
                  "type": "steel",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「首次使出招式攻擊成功時」：這對拍組第一次用寶可夢招式攻擊成功時，降低被打中的對手鋼屬性抵抗１階段。"
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會降低對手的鋼屬性抵抗１階段。"
      },
      {
        "cell": 1024300051,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時擊中要害率提升１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1024300052,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "攻擊時防禦下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1024300053,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "moveId": 12430,
        "kind": "passive",
        "name": "全神貫注！：招式後下次效果絕佳威力提升９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12430,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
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
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17047302"
      },
      {
        "id": 99043701,
        "name": "小優的全力對戰",
        "desc": "自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）擊中對手要害時，會提高當下該攻擊的威力。當自己的攻擊提高時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "move",
            "perSyncBuff": 0.1,
            "cap": 0.5
          },
          {
            "scope": "all",
            "value": 0.2,
            "cond": "crit"
          },
          {
            "scope": "sync",
            "value": 0.5,
            "cond": {
              "k": "selfStatUp",
              "stat": "atk"
            }
          }
        ],
        "notes": "PassiveSkillChild：13086001 依氣魄升幅威力↑（說明寫最多 +50%；每層氣魄 +10% 沿用本專案「依氣魄升幅」的既有編碼）、13010602 擊中要害時威力提升２（+20%）、16014805 攻擊提升時拍組招式威力提升５（等級 × 10% = +50%）。",
        "key": "arcLucky99043701"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "「巨獸斬」和拍組招式「掌握明日迎向勝利之巨獸斬」的氣魄條件用 foeSyncBuff：對手使出過拍組招式就成立；計算頁可以加一筆對手的拍組招式，或手動打開「對手氣魄提高」。"
    ],
    "category": "pokefair"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
