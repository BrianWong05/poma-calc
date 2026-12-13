/* 卡露妮（鎧甲）＆凱路迪歐（覺悟的樣子） — 來源：brybry 遊戲資料表（trainerId 10158400000，2026-12-14 取得，首次推出 2021-10-29）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10158400000",
    "releaseDate": "2021-10-29",
    "name": "卡露妮（鎧甲）＆凱路迪歐（覺悟的樣子）",
    "short": "卡露妮（鎧甲）",
    "mon": "凱路迪歐（覺悟的樣子）",
    "type": "fighting",
    "weak": "grass",
    "role": "tech",
    "rarity": 5,
    "category": "special",
    "exRole": null,
    "tags": [
      "格鬥",
      "卡洛斯",
      "表演家",
      "大姐姐",
      "特別服裝"
    ],
    "themeSkills": [
      {"tag": "格鬥", "hp": 24, "type": "fighting", "atk": 24},
      {"tag": "卡洛斯", "hp": 7, "atk": 4},
      {"tag": "表演家", "hp": 8, "atk": 5},
      {"tag": "大姐姐", "hp": 8, "atk": 5},
      {"tag": "特別服裝", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        88,
        160,
        229,
        504,
        564,
        624,
        804
      ],
      "atk": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "def": [
        13,
        36,
        57,
        145,
        161,
        177,
        225
      ],
      "spa": [
        26,
        83,
        137,
        346,
        390,
        434,
        566
      ],
      "spd": [
        13,
        36,
        57,
        145,
        161,
        177,
        225
      ],
      "spe": [
        15,
        61,
        103,
        279,
        315,
        351,
        459
      ]
    },
    "moves": [
      {
        "id": 548,
        "name": "神秘之劍",
        "desc": "不根據對手的特防，而根據對手的防禦給予傷害。",
        "group": "move",
        "type": "fighting",
        "cat": "spec",
        "power": 160,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "「不根據對手的特防，而根據對手的防禦給予傷害」：引擎特殊招式一律用對手特防計算，未模擬（這招實際用對手防禦）。"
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
        "id": 396,
        "name": "波導彈",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "fighting",
        "cat": "spec",
        "power": 45,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "notes": "Move 標籤 SureHit：攻擊必定會命中（引擎本來就當作命中）。"
      },
      {
        "id": 11584,
        "name": "高潔之魂！",
        "desc": "提高自己的特攻４階段。提高自己的擊中要害率３階段。讓自己變成附帶回復狀態。",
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
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "note",
            "text": "自己變成附帶回復狀態（未模擬）"
          }
        ],
        "notes": "附帶回復只影響 HP，不影響輸出，只記在紀錄裡。"
      }
    ],
    "sync": {
      "id": 85100,
      "name": "抓住未來與榮耀之格鬥光線",
      "desc": "不根據對手的特防，而根據對手的防禦給予傷害。自己的防禦提高得越多，威力就越大。",
      "group": "sync",
      "type": "fighting",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "def",
      "notes": "「不根據對手的特防，而根據對手的防禦給予傷害」：引擎特殊招式一律用對手特防計算，未模擬。「自己的防禦提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎既有的 powerByStatStage 編碼：每提高 1 階防禦威力 +16.7%，最多 +100%。"
    },
    "max": null,
    "passives": [
      {
        "id": 18070309,
        "name": "攻擊時防禦能力吸收9",
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段，並且等量提高自己的防禦。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "def",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「降低對手的防禦１階段，並且等量提高自己的防禦」：以降低 1 階、提高 1 階編碼；對手防禦已降到下限時提高量會變少，未模擬。只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
      },
      {
        "id": 18070409,
        "name": "攻擊時特防能力吸收9",
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段，並且等量提高自己的特防。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1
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
        "notes": "「降低對手的特防１階段，並且等量提高自己的特防」：以降低 1 階、提高 1 階編碼；對手特防已降到下限時提高量會變少，未模擬。"
      },
      {
        "id": 18070509,
        "name": "攻擊時速度能力吸收9",
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段，並且等量提高自己的速度。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spe",
                "n": -1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spe",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「降低對手的速度１階段，並且等量提高自己的速度」：以降低 1 階、提高 1 階編碼；對手速度已降到下限時提高量會變少，未模擬。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1015840000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015840001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1015840002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015840003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1015840004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015840005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015840006,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1015840007,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015840008,
        "x": 1, "y": 2, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015840009,
        "x": 3, "y": 1, "z": -4,
        "name": "神秘之劍：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 548,
        "value": 2
      },
      {
        "cell": 1015840010,
        "x": 2, "y": 2, "z": -4,
        "name": "神秘之劍：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 548,
        "value": 2
      },
      {
        "cell": 1015840011,
        "x": 1, "y": 3, "z": -4,
        "name": "神秘之劍：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 548,
        "value": 2
      },
      {
        "cell": 1015840012,
        "x": 3, "y": 2, "z": -5,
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
        "cell": 1015840013,
        "x": 2, "y": 3, "z": -5,
        "name": "神秘之劍：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 548,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 548,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1015840014,
        "x": 1, "y": 4, "z": -5,
        "name": "依防禦升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012401,
          "power": [
            {
              "scope": "move",
              "stat": "def",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「自己的能力提高得越多，招式威力越高」既有的編碼：每提高 1 階防禦，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的防禦提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1015840015,
        "x": 3, "y": 3, "z": -6,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1015840016,
        "x": 2, "y": 4, "z": -6,
        "name": "依速度升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010501,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅拍組招式↑」既有的編碼：每提高 1 階速度，拍組招式威力 +16.7%，最多 +100%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1015840017,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015840018,
        "x": -3, "y": 1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015840019,
        "x": -2, "y": 0, "z": 2,
        "name": "波導彈：招式後招式計量槽增加2",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 396,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 396,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1015840020,
        "x": -3, "y": 0, "z": 3,
        "name": "波導彈：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 396,
        "value": 4
      },
      {
        "cell": 1015840021,
        "x": -1, "y": -1, "z": 2,
        "name": "波導彈：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 396,
        "value": 4
      },
      {
        "cell": 1015840022,
        "x": -2, "y": -1, "z": 3,
        "name": "波導彈：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 396,
        "value": 4
      },
      {
        "cell": 1015840023,
        "x": -3, "y": -1, "z": 4,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1015840024,
        "x": -1, "y": -2, "z": 3,
        "name": "依特防升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16013901,
          "power": [
            {
              "scope": "sync",
              "stat": "spd",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅拍組招式↑」既有的編碼：每提高 1 階特防，拍組招式威力 +16.7%，最多 +100%。"
        },
        "encoded": true,
        "desc": "自己的特防提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1015840025,
        "x": -2, "y": -2, "z": 4,
        "name": "波導彈：招式後招式計量槽增加2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 396,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 396,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1015840026,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015840027,
        "x": 3, "y": -2, "z": -1,
        "name": "神秘之劍：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 548,
        "value": 2
      },
      {
        "cell": 1015840028,
        "x": 2, "y": -2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015840029,
        "x": 1, "y": -2, "z": 1,
        "name": "神秘之劍：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 548,
        "value": 2
      },
      {
        "cell": 1015840030,
        "x": 3, "y": -3, "z": 0,
        "name": "神秘之劍：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 548,
        "value": 2
      },
      {
        "cell": 1015840031,
        "x": 2, "y": -3, "z": 1,
        "name": "招式計量槽填充：招式後招式次數回復1",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 13060201,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19100,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1015840032,
        "x": 1, "y": -3, "z": 2,
        "name": "招式計量槽填充：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 13060202,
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
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1015840033,
        "x": 3, "y": -4, "z": 1,
        "name": "招式計量槽填充：招式後招式計量槽增加9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 19100,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1015840034,
        "x": 2, "y": -4, "z": 2,
        "name": "上場時特攻提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18045101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1015840035,
        "x": -1, "y": 2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015840036,
        "x": -2, "y": 3, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015840037,
        "x": -1, "y": 3, "z": -2,
        "name": "波導彈：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 396,
        "value": 4
      },
      {
        "cell": 1015840038,
        "x": -3, "y": 4, "z": -1,
        "name": "波導彈：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 396,
        "value": 4
      },
      {
        "cell": 1015840039,
        "x": -2, "y": 4, "z": -2,
        "name": "波導彈：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 396,
        "value": 4
      },
      {
        "cell": 1015840040,
        "x": -3, "y": 5, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015840041,
        "x": -1, "y": 4, "z": -3,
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
        "cell": 1015840042,
        "x": -2, "y": 5, "z": -3,
        "name": "高潔之魂！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11584,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11584,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11584,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1015840043,
        "x": -3, "y": 6, "z": -3,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1015840044,
        "x": -1, "y": 5, "z": -4,
        "name": "波導彈：攻擊時賦予畏縮２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 396,
        "effect": {
          "id": 17041302,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 396,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有３０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1015840045,
        "x": -2, "y": 6, "z": -4,
        "name": "高潔之魂！：招式後特攻提升1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11584,
        "effect": {
          "id": 18044001,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11584,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1015840046,
        "x": 0, "y": 3, "z": -3,
        "name": "抓住未來與榮耀之格鬥光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 85100,
        "value": 25
      },
      {
        "cell": 1015840047,
        "x": 0, "y": -3, "z": 3,
        "name": "抓住未來與榮耀之格鬥光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 85100,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "ex13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "專屬幸運餅乾（itemId 540000000332，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "key": "ex16010305",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運餅乾（三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強5",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "key": "ex17085605",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ],
        "notes": "專屬幸運餅乾（三選一之一）。"
      }
    ],
    "notes": [
      "分類：Trainer exclusivity 4（特別服裝），category special。體系以 PoMaTools 為準：role 3（tech），exRole −1（沒有 EX 體系，所以 exRole 為 null）；PoMaTools 標示有 EX 立繪。",
      "寶可夢是凱路迪歐「覺悟的樣子」（MonsterBase formId 50001），單一形態，沒有超級進化、極巨化、太晶化或超覺醒。",
      "神秘之劍、抓住未來與榮耀之格鬥光線「不根據對手的特防，而根據對手的防禦給予傷害」：引擎特殊招式一律用對手特防計算，未模擬。",
      "抓住未來與榮耀之格鬥光線「自己的防禦提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎既有的 powerByStatStage 編碼（每階 16.7%，最多 +100%）；搭配三個被動的攻擊時能力吸收，可把防禦疊高。",
      "被動「攻擊時防禦／特防／速度能力吸收」：降低對手 1 階並「等量」提高自己；引擎以固定 −1／+1 編碼，對手能力已到下限的情況未模擬；只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。",
      "「依防禦升幅威力提升」「依速度升幅拍組招式↑」「依特防升幅拍組招式↑」的倍率沿用引擎和其他拍組的既有編碼（招式每階 5% 最多 30%、拍組招式每階 16.7% 最多 100%），遊戲資料沒有直接寫數字。",
      "石盤「招式後招式計量槽增加」「招式後招式次數回復」「攻擊時賦予畏縮」的 20%／30%／40% 機率依進階設定「有機率的追加效果」處理（預設當作沒發生）。招式計量槽填充是道具招式、高潔之魂！是訓練家招式，掛在它們上的石盤被動依規則用 afterTrainer 加 moveId。",
      "高潔之魂！的附帶回復狀態、防禦／特防下降無效等防禦效果不影響輸出，未模擬或只記在紀錄裡。",
      "機率類被動技能、專屬幸運技能的數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
