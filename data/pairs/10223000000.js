/* 阿潮＆巨牙鯊 — 來源：brybry 遊戲資料表（trainerId 10223000000，首次推出 2026-10-21）；格式見 ADDING-A-PAIR.md */
(function (root) {
  const PAIR = {
    "id": "10223000000",
    "releaseDate": "2026-10-21",
    "name": "阿潮＆巨牙鯊",
    "short": "阿潮",
    "mon": "巨牙鯊",
    "type": "water",
    "weak": "grass",
    "role": "support",
    "rarity": 5,
    "category": "regular",
    "exRole": "sprint",
    "tags": [
      "水",
      "豐緣",
      "邪惡組織",
      "組隊對戰"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "hp": 60
      },
      {
        "tag": "豐緣",
        "hp": 13
      },
      {
        "tag": "邪惡組織",
        "hp": 13
      },
      {
        "tag": "組隊對戰",
        "hp": 15
      }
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
        17,
        41,
        62,
        150,
        170,
        190,
        250
      ],
      "def": [
        8,
        44,
        77,
        209,
        237,
        265,
        349
      ],
      "spa": [
        17,
        41,
        62,
        150,
        170,
        190,
        250
      ],
      "spd": [
        6,
        46,
        85,
        239,
        271,
        303,
        399
      ],
      "spe": [
        15,
        57,
        96,
        250,
        282,
        314,
        410
      ]
    },
    "megaScale": {
      "atk": 100,
      "def": 120,
      "spa": 100,
      "spd": 100,
      "spe": 120
    },
    "moves": [
      {
        "id": 250,
        "name": "潮旋",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 38,
        "acc": 85,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "trap"
          }
        ]
      },
      {
        "id": 8207,
        "name": "豐緣的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成豐緣鬥陣（特殊）。豐緣鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有豐緣標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 1
          },
          {
            "op": "circle",
            "key": "hoenn_spec",
            "name": "豐緣鬥陣（特殊）",
            "cat": "spec",
            "tag": "豐緣"
          }
        ],
        "notes": "豐緣鬥陣（特殊）的「減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依豐緣標籤數量計算（基本 10%，我方每有 1 對豐緣標籤拍組再 +10%，最多 40%；阿潮自己也算 1 對，所以只有他 1 對時是 +20%）。"
      },
      {
        "id": 555,
        "name": "大聲咆哮",
        "desc": "降低對手的特攻１階段。",
        "group": "move",
        "type": "dark",
        "cat": "spec",
        "power": 39,
        "acc": 95,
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
        "id": 12239,
        "name": "開始沸騰起來啦！",
        "desc": "提高我方全體拍組的特攻和速度４階段。",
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
            "stat": "spa",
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
      "id": 66800,
      "name": "強悍的海洋隊幹部之水之光線",
      "desc": "變成超級巨牙鯊直到對戰結束。",
      "group": "sync",
      "type": "water",
      "cat": "spec",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "notes": "變成超級巨牙鯊：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。"
    },
    "max": null,
    "passives": [
      {
        "id": 17098509,
        "name": "自身引發鬥陣時賦予特殊增強(１)Ｇ9",
        "desc": "當自己將我方場地變成任一鬥陣時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "selfSetCircle",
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
      {
        "id": 16017302,
        "name": "鬥陣時拍組招式↑Ｇ2",
        "desc": "當我方場地為任一鬥陣時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": "anyCircle",
            "who": "allies"
          }
        ]
      },
      {
        "id": 11013909,
        "name": "攻擊時ＨＰ回復9",
        "desc": "使出招式攻擊成功時，會回復自己的ＨＰ。",
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1022300000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022300001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022300002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022300003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022300004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022300005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022300006,
        "x": -4, "y": 3, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "強悍的海洋隊幹部之水之光線：威力+30",
        "kind": "power",
        "moveId": 66800,
        "value": 30
      },
      {
        "cell": 1022300007,
        "x": -4, "y": 2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "name": "強悍的海洋隊幹部之水之光線：威力+30",
        "kind": "power",
        "moveId": 66800,
        "value": 30
      },
      {
        "cell": 1022300008,
        "x": -4, "y": 1, "z": 3,
        "energy": 0,
        "orbs": 5,
        "name": "強悍的海洋隊幹部之水之光線：威力+30",
        "kind": "power",
        "moveId": 66800,
        "value": 30
      },
      {
        "cell": 1022300009,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022300010,
        "x": 2, "y": 1, "z": -3,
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
        "cell": 1022300011,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022300012,
        "x": 3, "y": 1, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "潮旋：威力+4",
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1022300013,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "潮旋：威力+4",
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1022300014,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "潮旋：威力+4",
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1022300015,
        "x": 3, "y": 2, "z": -5,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022300016,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "潮旋：招式後招式計量槽增加3",
        "kind": "passive",
        "moveId": 250,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 250,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → ４０％ 機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1022300017,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊束縛中的對手時攻擊下降9",
        "kind": "passive",
        "effect": {
          "id": 18111709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "trap"
              },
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
          "notes": "「對手陷入束縛狀態」引擎在招式命中之後才判定，所以潮旋自己造成的束縛也會算進去。"
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態且使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1022300018,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "對手束縛傷害增加２",
        "kind": "passive",
        "effect": {
          "id": 17050202,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的束縛傷害。"
      },
      {
        "cell": 1022300019,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手束縛時威力提升Ｇ2",
        "kind": "passive",
        "effect": {
          "id": 13019702,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              },
              "who": "allies"
            }
          ],
          "notes": "等級 2 → 我方全體拍組招式威力 +20%（Ｇ系列的基本倍率：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當攻擊對象陷入束縛狀態時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1022300020,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022300021,
        "x": -3, "y": 0, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022300022,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "大聲咆哮：威力+2",
        "kind": "power",
        "moveId": 555,
        "value": 2
      },
      {
        "cell": 1022300023,
        "x": -2, "y": -1, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "大聲咆哮：威力+2",
        "kind": "power",
        "moveId": 555,
        "value": 2
      },
      {
        "cell": 1022300024,
        "x": -3, "y": -1, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "大聲咆哮：威力+2",
        "kind": "power",
        "moveId": 555,
        "value": 2
      },
      {
        "cell": 1022300025,
        "x": -1, "y": -2, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "鬥陣時招式計量槽加速2",
        "kind": "passive",
        "effect": {
          "id": 12012402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ],
          "notes": "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1022300026,
        "x": -2, "y": -2, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "鬥陣時ＨＰ回復1",
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1022300027,
        "x": -3, "y": -2, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "豐緣鬥陣（特殊）時間延長3",
        "kind": "passive",
        "effect": {
          "id": 19072203,
          "extends": [
            {
              "field": "circle",
              "key": "hoenn_spec",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成豐緣鬥陣（特殊）的瞬間在場上時，會延長豐緣鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1022300028,
        "x": -1, "y": -3, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時招式計量槽增加9",
        "kind": "passive",
        "effect": {
          "id": 12021009,
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "desc": "使出招式攻擊成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1022300029,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022300030,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022300031,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022300032,
        "x": 3, "y": -4, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "大聲咆哮：威力+2",
        "kind": "power",
        "moveId": 555,
        "value": 2
      },
      {
        "cell": 1022300033,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "大聲咆哮：威力+2",
        "kind": "power",
        "moveId": 555,
        "value": 2
      },
      {
        "cell": 1022300034,
        "x": 1, "y": -4, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "大聲咆哮：招式後招式計量槽增加3",
        "kind": "passive",
        "moveId": 555,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 555,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → ４０％ 機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1022300035,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "大聲咆哮：命中率+5",
        "kind": "accuracy",
        "moveId": 555,
        "value": 5
      },
      {
        "cell": 1022300036,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "豐緣的分析：招式後招式次數回復2",
        "kind": "passive",
        "moveId": 8207,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 8207,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8207,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1022300037,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後賦予特殊增強Ｇ1",
        "kind": "passive",
        "effect": {
          "id": 17069101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1022300038,
        "x": 3, "y": -6, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1022300039,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1022300040,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022300041,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022300042,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "潮旋：威力+4",
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1022300043,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "潮旋：威力+4",
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1022300044,
        "x": -1, "y": 3, "z": -2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "潮旋：命中率+15",
        "kind": "accuracy",
        "moveId": 250,
        "value": 15
      },
      {
        "cell": 1022300045,
        "x": -3, "y": 4, "z": -1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1022300046,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "開始沸騰起來啦！：招式後招式次數回復2",
        "kind": "passive",
        "moveId": 12239,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12239,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12239,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1022300047,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "訓練家出招後防禦特防提升9",
        "kind": "passive",
        "effect": {
          "id": 18102609,
          "triggers": [
            {
              "on": "afterTrainer",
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
          "notes": "「在訓練家使出招式時」依自己的訓練家招式解讀（afterTrainer）。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的防禦和特防１階段。"
      },
      {
        "cell": 1022300048,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "開始沸騰起來啦！：使出招式後賦予特殊增強(１)Ｇ9",
        "kind": "passive",
        "moveId": 12239,
        "effect": {
          "id": 17049809,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12239,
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
        "cell": 1022300049,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "強悍的海洋隊幹部之水之光線：威力+25",
        "kind": "power",
        "moveId": 66800,
        "value": 25
      },
      {
        "cell": 1022300050,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "強悍的海洋隊幹部之水之光線：威力+25",
        "kind": "power",
        "moveId": 66800,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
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
        "name": "首次上場時物理／特殊增強Ｇ1",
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
        "name": "首次上場時拍組招式增強Ｇ3",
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
      "豐緣的分析的鬥陣「減輕傷害」部分不影響輸出，未編碼。",
      "超級進化：拍組招式「強悍的海洋隊幹部之水之光線」會讓巨牙鯊超級進化，引擎在第一次拍組招式之前套用 megaScale（防禦、速度 ×1.2，其餘 ×1）。",
      "被動「攻擊時ＨＰ回復9」和石盤「鬥陣時ＨＰ回復1」回復 HP，不影響輸出，未模擬。",
      "石盤未編碼「對手束縛傷害增加２」：束縛傷害不在引擎的模擬範圍內。",
      "石盤未編碼「無傷上場時挺住」：引擎沒有追蹤挺住狀態。",
      "石盤「攻擊束縛中的對手時攻擊下降9」：潮旋自己造成的束縛也會算進條件，引擎沒有分辨命中前後。",
      "石盤「豐緣的分析：招式後招式次數回復2」和「開始沸騰起來啦！：招式後招式次數回復2」都是 30% 機率，依「有機率的追加效果」設定。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
