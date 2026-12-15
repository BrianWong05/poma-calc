/* 美極套裝赤紅＆噴火龍 — 來源：brybry 2.75 遊戲資料表（trainerId 10000000000，初登場 v1.7.0） */
(function (root) {
  const PAIR = {
    "id": "10000000000",
    "releaseDate": "2020-02-28",
    "name": "美極套裝赤紅＆噴火龍",
    "short": "美極套裝赤紅",
    "mon": "噴火龍",
    "type": "fire",
    "weak": "rock",
    "role": "strikeS",
    "rarity": 5,
    "exRole": "tech",
    "tags": [
      "火",
      "關都",
      "主角",
      "美極套裝",
      "真新鎮"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "atk": 30,
        "type": "fire"
      },
      {
        "tag": "關都",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "美極套裝",
        "atk": 9
      },
      {
        "tag": "真新鎮",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        90,
        177,
        258,
        588,
        660,
        732,
        948
      ],
      "atk": [
        21,
        76,
        127,
        336,
        380,
        424,
        556
      ],
      "def": [
        10,
        29,
        47,
        113,
        129,
        145,
        193
      ],
      "spa": [
        21,
        76,
        127,
        336,
        380,
        424,
        556
      ],
      "spd": [
        10,
        29,
        47,
        113,
        129,
        145,
        193
      ],
      "spe": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ]
    },
    "moves": [
      {
        "id": 257,
        "name": "熱風",
        "desc": "有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 109,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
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
        "id": 19082,
        "name": "要害攻擊＋",
        "desc": "提高自己的擊中要害率２階段。",
        "group": "move",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2,
            "chance": 1
          }
        ],
        "requires": "notMega",
        "requiresLabel": "超級進化前可用"
      },
      {
        "id": 307,
        "name": "爆炸烈焰",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 178,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 10000,
        "name": "對勝利的確信",
        "desc": "提高自己的特攻和速度３階段。降低自己的防禦和特防１階段。當噴火龍已經變成超級噴火龍Ｘ時，還會再提高自己的攻擊３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 3,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 3,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 3,
            "if": {
              "k": "mega"
            }
          }
        ]
      },
      {
        "id": 394,
        "name": "閃焰衝鋒",
        "desc": "解除自己的冰凍狀態。給予對手傷害後自己也會受到１／４的傷害。有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 123,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ],
        "requires": "mega",
        "requiresLabel": "需要超級進化"
      }
    ],
    "sync": {
      "id": 60900,
      "name": "活生生的傳奇之爆炸烈焰",
      "desc": "變成超級噴火龍Ｘ直到對戰結束。提高自己的擊中要害率１階段。",
      "group": "sync",
      "type": "fire",
      "cat": "spec",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        },
        {
          "op": "stat",
          "who": "self",
          "stat": "crit",
          "n": 1,
          "chance": 1
        },
        {
          "op": "mega"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 15010601,
        "name": "招式後計數加速１",
        "desc": "招式成功時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "chance": 0.2
              }
            ]
          }
        ],
        "notes": "20% 機率，依「有機率的追加效果」設定（預設當作沒發生）。寶可夢招式、訓練家招式和道具招式成功時皆可觸發。"
      },
      {
        "id": 13030101,
        "name": "必中化",
        "desc": "招式必定會命中。",
        "sureHit": true
      },
      {
        "id": 12020104,
        "name": "招式後招式計量槽增加４",
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMove",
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
      }
    ],
    "saPassive": {
      "id": 32011901,
      "name": "起始的紅色旅途",
      "desc": "首次使出拍組招式時，會將天氣變成日照強烈的狀態。上場時，會分別提高自己的下次特殊招式威力增強和下次拍組招式威力增強３階段。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "weather",
              "key": "sunny",
              "ex": false
            }
          ]
        },
        {
          "on": "battleStart",
          "do": [
            {
              "op": "upNext",
              "n": 3,
              "cat": "spec",
              "who": "self"
            },
            {
              "op": "upNext",
              "n": 3,
              "cat": "sync",
              "who": "self"
            }
          ]
        }
      ]
    },
    "grid": [
      {
        "cell": 1000000000,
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
        "cell": 1000000001,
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
        "cell": 1000000002,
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
        "cell": 1000000003,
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
        "cell": 1000000004,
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
        "cell": 1000000005,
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
        "cell": 1000000006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000000007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000000008,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1000000009,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 257,
        "value": 3,
        "name": "熱風：威力+3"
      },
      {
        "cell": 1000000010,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 20,
        "name": "攻擊+20"
      },
      {
        "cell": 1000000011,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 257,
        "value": 3,
        "name": "熱風：威力+3"
      },
      {
        "cell": 1000000012,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 257,
        "value": 3,
        "name": "熱風：威力+3"
      },
      {
        "cell": 1000000013,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 19082,
        "kind": "passive",
        "name": "要害攻擊＋：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000000014,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 257,
        "value": 3,
        "name": "熱風：威力+3"
      },
      {
        "cell": 1000000015,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 257,
        "value": 3,
        "name": "熱風：威力+3"
      },
      {
        "cell": 1000000016,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 257,
        "value": 3,
        "name": "熱風：威力+3"
      },
      {
        "cell": 1000000017,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1000000018,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 394,
        "value": 6,
        "name": "閃焰衝鋒：威力+6"
      },
      {
        "cell": 1000000019,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 394,
        "value": 6,
        "name": "閃焰衝鋒：威力+6"
      },
      {
        "cell": 1000000020,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 394,
        "value": 6,
        "name": "閃焰衝鋒：威力+6"
      },
      {
        "cell": 1000000021,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "moveId": 10000,
        "kind": "passive",
        "name": "對勝利的確信：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 10000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10000,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000000022,
        "energy": 6,
        "orbs": 72,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "passive",
        "name": "減輕反衝傷害５",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當使出的招式有反衝效果時，會減輕反衝對自己所造成的傷害。"
      },
      {
        "cell": 1000000023,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 394,
        "value": 6,
        "name": "閃焰衝鋒：威力+6"
      },
      {
        "cell": 1000000024,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1000000025,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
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
        "cell": 1000000026,
        "energy": 6,
        "orbs": 72,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "減輕反衝傷害５",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當使出的招式有反衝效果時，會減輕反衝對自己所造成的傷害。"
      },
      {
        "cell": 1000000027,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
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
        "cell": 1000000028,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1000000029,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 307,
        "value": 4,
        "name": "爆炸烈焰：威力+4"
      },
      {
        "cell": 1000000030,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1000000031,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1000000032,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 307,
        "value": 4,
        "name": "爆炸烈焰：威力+4"
      },
      {
        "cell": 1000000033,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "危機時威力提升２",
        "effect": {
          "power": [{ "scope": "move", "value": 0.2, "cond": "pinch" }]
        },
        "encoded": true,
        "desc": "在陷入危機時，會提高招式的威力。"
      },
      {
        "cell": 1000000034,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 307,
        "value": 4,
        "name": "爆炸烈焰：威力+4"
      },
      {
        "cell": 1000000035,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後招式計量槽增加６",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "gauge",
                  "n": 6,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己增加６條招式計量槽。"
      },
      {
        "cell": 1000000036,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 307,
        "value": 4,
        "name": "爆炸烈焰：威力+4"
      },
      {
        "cell": 1000000037,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000000038,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1000000039,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1000000040,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000000041,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000000042,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 10000,
        "kind": "passive",
        "name": "對勝利的確信：招式後解除能力下降４",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10000,
              "do": [
                {
                  "op": "clearDrops",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會讓自己被降低的能力回到初始狀態。"
      },
      {
        "cell": 1000000043,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000000044,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "晴天時拍組招式威力提升５",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高拍組招式的威力。"
      },
      {
        "cell": 1000000045,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "晴天時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1000000046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 60900,
        "value": 25,
        "name": "活生生的傳奇之爆炸烈焰：威力+25"
      },
      {
        "cell": 1000000047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 60900,
        "value": 25,
        "name": "活生生的傳奇之爆炸烈焰：威力+25"
      },
      {
        "cell": 1000000048,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "晴天時拍組招式威力提升２",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高拍組招式的威力。"
      },
      {
        "cell": 1000000049,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "拍組招式後賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1000000050,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "拍組招式瞄準要害１",
        "effect": {
          "critStage": [
            {
              "scope": "sync",
              "n": 1
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1000000051,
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
        "cell": 1000000052,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "減輕反衝傷害９",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當使出的招式有反衝效果時，會減輕反衝對自己所造成的傷害。"
      },
      {
        "cell": 1000000053,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "moveId": 10000,
        "kind": "passive",
        "name": "對勝利的確信：招式後計數加速９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 10000,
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
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1800102714,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 60900,
        "value": 30,
        "name": "活生生的傳奇之爆炸烈焰：威力+30"
      },
      {
        "cell": 1800102715,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 60900,
        "value": 30,
        "name": "活生生的傳奇之爆炸烈焰：威力+30"
      },
      {
        "cell": 1800102716,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 0,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 60900,
        "value": 30,
        "name": "活生生的傳奇之爆炸烈焰：威力+30"
      }
    ],
    "luckyExclusive": [
      {
        "id": 99031501,
        "name": "美極套裝赤紅的全力以赴",
        "desc": "首次上場時，會將天氣變成日照強烈的狀態。天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "weather",
                "key": "sunny",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "weather",
            "key": "sunny",
            "sec": 50
          }
        ],
        "notes": "PassiveSkillChild：19020601 首次上場時變成晴天、19020805 晴天時間延長５（以 50 秒表示，等級 ５ × 10 秒）。",
        "key": "arcLucky99031501"
      },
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
        "id": 16010409,
        "name": "晴天時拍組招式威力提升９",
        "desc": "當天氣為日照強烈時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.9,
            "cond": "sunny"
          }
        ],
        "key": "arcLucky16010409"
      }
    ],
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 120,
      "spd": 100,
      "spe": 100
    },
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ],
    "category": "pokefair"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
