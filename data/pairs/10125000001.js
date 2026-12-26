/* 古茲馬＆阿利多斯 — 來源：brybry 遊戲資料表（trainerId 10125000001，2026-12-14 取得，首次推出 2024-05-09）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10125000001",
    "releaseDate": "2024-05-09",
    "name": "古茲馬＆阿利多斯",
    "short": "古茲馬",
    "mon": "阿利多斯",
    "type": "bug",
    "weak": "fire",
    "role": "support",
    "exRole": "tech",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "蟲",
      "阿羅拉",
      "邪惡組織",
      "太陽眼鏡"
    ],
    "themeSkills": [
      {
        "tag": "蟲",
        "hp": 60
      },
      {
        "tag": "阿羅拉",
        "hp": 13
      },
      {
        "tag": "邪惡組織",
        "hp": 13
      },
      {
        "tag": "太陽眼鏡",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        101,
        178,
        250,
        536,
        600,
        664,
        856
      ],
      "atk": [
        13,
        38,
        62,
        150,
        170,
        190,
        250
      ],
      "def": [
        17,
        54,
        90,
        222,
        250,
        278,
        362
      ],
      "spa": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spd": [
        17,
        54,
        90,
        222,
        250,
        278,
        362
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
        "id": 40,
        "name": "毒針",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "phys",
        "power": 12,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "poison",
            "chance": 0.3
          }
        ]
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
        "id": 522,
        "name": "蟲之抵抗",
        "desc": "降低對手的特攻１階段。",
        "group": "move",
        "type": "bug",
        "cat": "spec",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1
          }
        ]
      },
      {
        "id": 11258,
        "name": "楞在那裡幹嘛！",
        "desc": "提高我方全體拍組的攻擊和特攻２階段。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
            "stat": "spa",
            "n": 2
          },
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
    "sync": {
      "id": 51202,
      "name": "做出改變之絕對捕食迴旋斬",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "bug",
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
        "id": 18048309,
        "name": "攻擊時攻擊下降9",
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "atk",
                "n": -1
              }
            ]
          }
        ],
        "notes": "對手的攻擊不影響我方輸出。"
      },
      {
        "id": 18049709,
        "name": "攻擊時速度下降9",
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spe",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 22010103,
        "name": "異常機率提升３",
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 4,
        "statusFamily": "abnormal",
        "notes": "異常機率提升３：依官方效果資料 22010103，成功率變成 4 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：毒針的中毒 30% → 100%。依「有機率的追加效果」設定。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1012500100,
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
        "cell": 1012500101,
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
        "cell": 1012500102,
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
        "cell": 1012500103,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012500104,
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
        "cell": 1012500105,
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
        "cell": 1012500106,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012500107,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012500108,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012500109,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012500110,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "毒針：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 40,
        "value": 4
      },
      {
        "cell": 1012500111,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "毒針：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 40,
        "value": 4
      },
      {
        "cell": 1012500112,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "毒針：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 40,
        "value": 4
      },
      {
        "cell": 1012500113,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "楞在那裡幹嘛！：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11258,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11258,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11258,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具類招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012500114,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "首次使出拍組招式時讓自己變成下次傷害防禦狀態，只影響受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1012500115,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "毒針：招式後招式計量槽增加2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 40,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 40,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012500116,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "拍組招式後ＨＰ中回復Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1012500117,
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
        "cell": 1012500118,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "毒針：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 40,
        "value": 4
      },
      {
        "cell": 1012500119,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012500120,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "毒針：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 40,
        "value": 4
      },
      {
        "cell": 1012500121,
        "x": -3,
        "y": -1,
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
        "cell": 1012500122,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "對手中毒傷害增加2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050302,
          "notes": "增加對手受到的中毒及劇毒持續傷害，不在引擎模擬範圍內，未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的中毒及劇毒傷害。"
      },
      {
        "cell": 1012500123,
        "x": -2,
        "y": -2,
        "z": 4,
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
        "cell": 1012500124,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1012500125,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "寶可夢出招後防禦特防提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18107509,
          "triggers": [
            {
              "on": "afterMove",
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
          "notes": "「在寶可夢使出招式時」依 afterMove 編碼（訓練家招式和道具不算）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的防禦和特防１階段。"
      },
      {
        "cell": 1012500126,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012500127,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012500128,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012500129,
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
        "cell": 1012500130,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "蟲之抵抗：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 522,
        "value": 4
      },
      {
        "cell": 1012500131,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "蟲之抵抗：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 522,
        "value": 4
      },
      {
        "cell": 1012500132,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "蟲之抵抗：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 522,
        "value": 4
      },
      {
        "cell": 1012500133,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "楞在那裡幹嘛！：招式後附帶回復9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11258,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1012500134,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "楞在那裡幹嘛！：使出招式後賦予特殊增強(１)Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11258,
        "effect": {
          "id": 17049809,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11258,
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
        "desc": "招式成功時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1012500135,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1012500136,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "蟲之抵抗：招式後招式計量槽增加9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 522,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 522,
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
        "cell": 1012500137,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012500138,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012500139,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "蟲之抵抗：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 522,
        "value": 4
      },
      {
        "cell": 1012500140,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012500141,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "蟲之抵抗：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 522,
        "value": 4
      },
      {
        "cell": 1012500142,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復2",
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012500143,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "上場時閃避率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18041701,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "閃避率本身不影響傷害，但算一次能力提高（allyStatUp）。"
        },
        "encoded": true,
        "desc": "上場時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1012500144,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "楞在那裡幹嘛！：招式後賦予物理增強(１)Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11258,
        "effect": {
          "id": 17064309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11258,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1012500145,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18020901,
          "statImmune": [
            "atk",
            "def",
            "spa",
            "spd",
            "spe",
            "acc",
            "eva",
            "crit"
          ]
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1012500146,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "做出改變之絕對捕食迴旋斬：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 51202,
        "value": 25
      },
      {
        "cell": 1012500147,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "做出改變之絕對捕食迴旋斬：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 51202,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex11014709",
        "id": 11014709,
        "name": "攻擊中毒中的對手時ＨＰ回復９",
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會回復自己的ＨＰ。",
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。",
        "notes": "古茲馬專用潛能餅乾１（itemId 540000000043，PotentialLot 60059）。"
      },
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
        "notes": "三選一的塔專用潛能餅乾（itemId 540000000491，PotentialLot 707005）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 輔助型、EX體系 技術型（PoMaTools meta.role 2、exRole 3）。首次推出日期 2024-05-09 取自 PoMaTools 的 _startDate（1715234400000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "毒針 30% 中毒、被動「異常機率提升３」依官方效果資料成功率 ×４：毒針的中毒機率變成 100%（上限 1），因此預設設定下也會中毒。",
      "「要害攻擊Ｇ＋」為道具類招式（group item），提高我方全體擊中要害率２階段；「楞在那裡幹嘛！」為訓練家招式。",
      "被動「攻擊時攻擊下降９」「攻擊時速度下降９」各降低命中的對手 1 階（無額外機率）。",
      "石盤 17046901（首次拍組招式後下次傷害防禦）、17050302（對手中毒傷害增加）、21010101（擊中要害無效）、17042609（楞在那裡幹嘛！：招式後附帶回復）不影響輸出，未編碼；「全種類下降無效」以 statImmune 記錄，「解除異常／妨害狀態」以 cureFirst 記錄。",
      "「招式後招式次數回復３」（40%，楞在那裡幹嘛！）、「招式後招式次數回復２」（30%，要害攻擊Ｇ＋）、「毒針：招式後招式計量槽增加２」（30%）依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得兩種（古茲馬專用潛能餅乾１，以及三選一的塔專用潛能餅乾）。",
      "PoMaTools 的 features.syncMove 為 false，但 Monster 表有拍組招式 51202「做出改變之絕對捕食迴旋斬」且石盤有「威力+25」格，依 Monster 表收錄。",
      "無超級進化、極巨化、太晶化或形態轉換；道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
