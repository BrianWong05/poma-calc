/* 夜妮＆土地雲（化身形態） — 來源：brybry 遊戲資料表（trainerId 10204000000，2026-12-14 取得，首次推出 2022-08-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10204000000",
    "releaseDate": "2022-08-28",
    "name": "夜妮＆土地雲（化身形態）",
    "short": "夜妮",
    "mon": "土地雲（化身形態）",
    "type": "ground",
    "weak": "ice",
    "role": "support",
    "rarity": 5,
    "category": "bpMaster",
    "exRole": null,
    "tags": [
      "地面",
      "卡洛斯",
      "對戰設施的強者",
      "組隊對戰",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "地面", "hp": 60},
      {"tag": "卡洛斯", "hp": 13},
      {"tag": "對戰設施的強者", "hp": 13},
      {"tag": "組隊對戰", "hp": 15},
      {"tag": "我行我素", "hp": 15}
    ],
    "stats": {
      "hp": [
        104,
        183,
        258,
        555,
        619,
        683,
        875
      ],
      "atk": [
        16,
        35,
        53,
        119,
        135,
        151,
        199
      ],
      "def": [
        21,
        52,
        82,
        203,
        227,
        251,
        323
      ],
      "spa": [
        16,
        35,
        53,
        119,
        135,
        151,
        199
      ],
      "spd": [
        16,
        45,
        72,
        182,
        206,
        230,
        302
      ],
      "spe": [
        14,
        50,
        83,
        215,
        243,
        271,
        355
      ]
    },
    "moves": [
      {
        "id": 19,
        "name": "飛翔",
        "desc": "變成飛翔狀態。變成飛翔狀態一段時間後，將會解除飛翔狀態並且攻擊對手。在飛翔狀態時，無法做出其他行動。在飛翔狀態時，對手絕大多數的招式不會命中。在飛翔狀態時，若受到拍組招式或拍組極巨化招式攻擊，將會解除飛翔狀態。",
        "group": "move",
        "type": "flying",
        "cat": "phys",
        "power": 169,
        "acc": 95,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "notes": "飛翔是兩段式招式（先變成飛翔狀態，一段時間後才攻擊），照使用者決定（2026-12-20）維持一個動作：當作一次攻擊、不算等待的時間（引擎有等待攻擊的機制，兩段式招式不用）；飛翔狀態中無法行動、對手大多數招式不會命中等也未模擬。"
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
        ]
      },
      {
        "id": 523,
        "name": "重踏",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 80,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          }
        ]
      },
      {
        "id": 12040,
        "name": "咧哩咧哩～啦！",
        "desc": "提高我方全體拍組的攻擊和速度４階段。",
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
            "stat": "spe",
            "n": 4
          }
        ]
      }
    ],
    "sync": {
      "id": 91600,
      "name": "活潑的四女之地面衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ground",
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
        "id": 28020501,
        "name": "地面領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有地面標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "地面",
            "cap": 0.2
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 11010301,
        "name": "對手失敗時ＨＰ回復１",
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，有２０％的機率會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。",
        "triggers": [
          {
            "on": "foeMiss",
            "do": [
              {
                "op": "healMaxHp",
                "who": "self",
                "percent": 20,
                "chance": 0.2
              }
            ]
          }
        ]
      },
      {
        "id": 13060303,
        "name": "攻擊時快攻次數回復３",
        "desc": "使出招式攻擊成功時，有４０％的機率會幫自己有快攻效果的招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 19,
                "n": 1,
                "chance": 0.4
              }
            ]
          }
        ],
        "notes": "「有快攻效果的招式」只有飛翔（19，Move 表 tags 含快攻 bit 4）。40% 機率依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 17030501,
        "name": "解除異常狀態",
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。",
        "cureFirst": "abnormal",
        "notes": "首次陷入異常狀態時解除；只影響我方受到的異常狀態。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1020400000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020400001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1020400002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020400003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1020400004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020400005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020400006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020400007,
        "x": 2, "y": 1, "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "飛翔：威力+2",
        "kind": "power",
        "moveId": 19,
        "value": 2
      },
      {
        "cell": 1020400008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020400009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020400010,
        "x": 2, "y": 2, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020400011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "飛翔：命中率+5",
        "kind": "accuracy",
        "moveId": 19,
        "value": 5
      },
      {
        "cell": 1020400012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "飛翔：威力+2",
        "kind": "power",
        "moveId": 19,
        "value": 2
      },
      {
        "cell": 1020400013,
        "x": 2, "y": 3, "z": -5,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "速度下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1020400014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手失敗時閃避率提升９",
        "kind": "passive",
        "effect": {
          "id": 18092309,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1020400015,
        "x": 3, "y": 3, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "上場時防禦提升１",
        "kind": "passive",
        "effect": {
          "id": 18045601,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的防禦１階段。"
      },
      {
        "cell": 1020400016,
        "x": 2, "y": 4, "z": -6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "對手失敗時招式計量槽↑１",
        "kind": "passive",
        "effect": {
          "id": 12020901,
          "triggers": [
            {
              "on": "foeMiss",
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
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020400017,
        "x": -2, "y": 0, "z": 2,
        "energy": 5,
        "orbs": 60,
        "name": "畏縮無效",
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1020400018,
        "x": -3, "y": 0, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020400019,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "重踏：威力+3",
        "kind": "power",
        "moveId": 523,
        "value": 3
      },
      {
        "cell": 1020400020,
        "x": -2, "y": -1, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "重踏：威力+3",
        "kind": "power",
        "moveId": 523,
        "value": 3
      },
      {
        "cell": 1020400021,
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
        "cell": 1020400022,
        "x": -1, "y": -2, "z": 3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "沙暴時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040901,
          "notes": "沙暴時每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為沙暴時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1020400023,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "重踏：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 523,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 523,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020400024,
        "x": -3, "y": -2, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "重踏：攻擊時賦予畏縮１",
        "kind": "passive",
        "moveId": 523,
        "effect": {
          "id": 17041301,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 523,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "說明寫明 20％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有２０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1020400025,
        "x": -1, "y": -3, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "重踏：招式後招式計量槽增加４",
        "kind": "passive",
        "moveId": 523,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 523,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020400026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020400027,
        "x": 2, "y": -3, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "沙暴無效",
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1020400028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020400029,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1020400030,
        "x": 2, "y": -4, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020400031,
        "x": 1, "y": -4, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "飛翔：威力+2",
        "kind": "power",
        "moveId": 19,
        "value": 2
      },
      {
        "cell": 1020400032,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "飛翔：威力+2",
        "kind": "power",
        "moveId": 19,
        "value": 2
      },
      {
        "cell": 1020400033,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "咧哩咧哩～啦！：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 12040,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12040,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12040,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式或道具，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1020400034,
        "x": 1, "y": -5, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "咧哩咧哩～啦！：招式後閃避率提升１",
        "kind": "passive",
        "moveId": 12040,
        "effect": {
          "id": 18046801,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12040,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1020400035,
        "x": 3, "y": -6, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "上場時特防提升１",
        "kind": "passive",
        "effect": {
          "id": 18046601,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特防１階段。"
      },
      {
        "cell": 1020400036,
        "x": 2, "y": -6, "z": 4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "首次拍組招式後挺住",
        "kind": "passive",
        "effect": {
          "id": 17043401,
          "notes": "首次使出拍組招式時變成挺住狀態只影響我方 HP，引擎沒有挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1020400037,
        "x": -2, "y": 2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "重踏：威力+3",
        "kind": "power",
        "moveId": 523,
        "value": 3
      },
      {
        "cell": 1020400038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020400039,
        "x": -3, "y": 3, "z": 0,
        "energy": 5,
        "orbs": 60,
        "name": "灼傷無效",
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1020400040,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "重踏：威力+3",
        "kind": "power",
        "moveId": 523,
        "value": 3
      },
      {
        "cell": 1020400041,
        "x": -1, "y": 3, "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "無傷上場時附帶回復",
        "kind": "passive",
        "effect": {
          "id": 17041601,
          "notes": "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1020400042,
        "x": -3, "y": 4, "z": -1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1020400043,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "拍組招式後快攻次數回復１",
        "kind": "passive",
        "effect": {
          "id": 16020201,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「有快攻效果的招式」只有飛翔（19，Move 表 tags 含快攻 bit 4），回復 1 次。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己有快攻效果的招式的使用次數回復１次。"
      },
      {
        "cell": 1020400044,
        "x": -1, "y": 4, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "迷你傷藥Ｇ：招式後招式次數回復２",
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式或道具，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1020400045,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１",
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
        "cell": 1020400046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "活潑的四女之地面衝擊：威力+25",
        "kind": "power",
        "moveId": 91600,
        "value": 25
      },
      {
        "cell": 1020400047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "活潑的四女之地面衝擊：威力+25",
        "kind": "power",
        "moveId": 91600,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 bpMaster（PoMaTools meta.exclusivity 994；Trainer 表 exclusivity 1、scoutMethod 2，不在任何 ScoutPickup 精選裡，和已收錄的 BP 大師拍組一致）。體系 輔助型（Trainer.role 2、PoMaTools meta.role 2）；沒有 EX 體系（PoMaTools meta.exRole -1），exRole 為 null。首次推出日期 2022-08-28 取自 PoMaTools 的 _startDate（1661666400000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。",
      "PoMaTools 標示這組拍組有 EX 形象（features.ex、hasEX true），但資料檔沒有 EX 形象的欄位，和已收錄的 BP 大師拍組（例如 10201000000）一樣不另外表示。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null；PotentialItem 沒有這組拍組的專屬幸運技能，luckyExclusive 為空。拍組招式沒有追加效果，只有威力 250。",
      "寶可夢形態：土地雲（化身形態）（MonsterBase formId 50003），沒有形態變化招式，引擎不需要特別處理。",
      "迷你傷藥Ｇ在 Move 表是 user=Pokemon、u3=2（和訓練家招式同一類），編成 group \"item\"，引擎當訓練家招式（不耗計量槽，觸發 afterTrainer）。回復量約最大ＨＰ的２０％，用 healMaxHp 表示。咧哩咧哩～啦！是訓練家招式（不耗計量槽，使用次數 1 次）。",
      "地面領袖：威力 +10%，每增加 1 對擁有地面標籤的拍組 +5%，最多 +20%（數值來自 MoveAndPassiveSkillDigit，說明文字也寫明）；「減輕我方全體拍組受到招式攻擊時的傷害」尚未模擬。",
      "「攻擊時快攻次數回復３」「拍組招式後快攻次數回復１」回復飛翔：Move 表的 tags 是位元組合，飛翔的 114692 含快攻（bit 4）。",
      "沒有模擬的被動／石盤：ＨＰ回復招式回復量增加１（傷藥）、沙暴時ＨＰ回復１、無傷上場時附帶回復、首次拍組招式後挺住、沙暴無效。沙暴時的回復沒有公布數字；引擎不模擬回復量增加、持續回復、挺住或天氣傷害。",
      "「招式後招式計量槽增加２／４」的機率是 30%／50%、「招式後招式次數回復２／３」是 30%／40%（傷藥為２、咧哩咧哩～啦！為３）、「攻擊時賦予畏縮１」是 20%，都依「有機率的追加效果」設定表示（預設當作沒發生）。「招式後閃避率提升１」依訓練家招式（afterTrainer）解讀。重踏的「降低對手的速度１階段」是 100%。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
