/* 瑪俐（2022春季）＆大嘴娃 — 來源：brybry 遊戲資料表（trainerId 10245410000，2026-12-14 取得，首次推出 2022-01-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10245410000",
    "releaseDate": "2022-01-31",
    "name": "瑪俐（2022春季）＆大嘴娃",
    "short": "瑪俐（2022春季）",
    "mon": "大嘴娃",
    "type": "steel",
    "weak": "fire",
    "role": "tech",
    "exRole": "field",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "鋼",
      "伽勒爾",
      "季節服裝",
      "雙馬尾",
      "烹飪"
    ],
    "themeSkills": [
      {
        "tag": "鋼",
        "hp": 24,
        "type": "steel",
        "atk": 24
      },
      {
        "tag": "伽勒爾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "雙馬尾",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "烹飪",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        85,
        153,
        216,
        469,
        525,
        581,
        749
      ],
      "atk": [
        19,
        70,
        118,
        305,
        345,
        385,
        505
      ],
      "def": [
        14,
        38,
        59,
        147,
        167,
        187,
        247
      ],
      "spa": [
        13,
        36,
        57,
        145,
        161,
        177,
        225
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
        12,
        45,
        75,
        196,
        220,
        244,
        316
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 120,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "moves": [
      {
        "id": 45,
        "name": "叫聲",
        "desc": "降低對手的攻擊１階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          }
        ]
      },
      {
        "id": 19670,
        "name": "鋼鐵祈願",
        "desc": "將領域變成鋼鐵領域。（鋼鐵領域會提高鋼屬性的攻擊的威力。）",
        "group": "move",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "zone",
            "type": "steel",
            "ex": false
          }
        ],
        "notes": "Move 表 u3 = 2、使用次數 2 次，但要消耗 2 條計量槽，所以編成一般招式（group move），不是道具／訓練家招式；石盤上附在它身上的被動因此用 afterMove 觸發（沿用 10116000002 的寫法）。"
      },
      {
        "id": 442,
        "name": "鐵頭",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 92,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 12459,
        "name": "接下我的心意！",
        "desc": "提高自己的攻擊２階段。提高自己的防禦和特防１階段。",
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
            "stat": "atk",
            "n": 2
          },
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
    "sync": {
      "id": 63000,
      "name": "將甜蜜思念化為有形之鋼之衝擊",
      "desc": "變成超級大嘴娃直到對戰結束。當領域為鋼鐵領域時，威力會提高。",
      "group": "sync",
      "type": "steel",
      "cat": "phys",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "zone",
            "type": "steel"
          },
          "mult": 2,
          "label": "鋼鐵領域"
        }
      ],
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "notes": "變成超級大嘴娃：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。「當領域為鋼鐵領域時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 18040102,
        "name": "上場時攻擊下降Ｇ２",
        "desc": "上場時，會降低對手全體拍組的攻擊２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "atk",
                "n": -2
              }
            ]
          }
        ]
      },
      {
        "id": 18051102,
        "name": "上場時防禦下降Ｇ２",
        "desc": "上場時，會降低對手全體拍組的防禦２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "def",
                "n": -2
              }
            ]
          }
        ]
      },
      {
        "id": 18096101,
        "name": "上場時擊中要害率提升Ｇ１",
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。",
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1024541000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024541001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024541002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024541003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024541004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024541005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024541006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024541007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024541008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024541009,
        "x": 3, "y": 1, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "鐵頭：威力+3",
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1024541010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "鐵頭：威力+3",
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1024541011,
        "x": 1, "y": 3, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "鐵頭：妨害機率提升１",
        "kind": "passive",
        "moveId": 442,
        "effect": {
          "id": 22010201,
          "moveId": 442,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２，鐵頭的畏縮 30% 變 60%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1024541012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "鐵頭：威力+3",
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1024541013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "鐵頭：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 442,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 442,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024541014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "鐵頭：效果絕佳時威力提升３",
        "kind": "passive",
        "moveId": 442,
        "effect": {
          "id": 13010403,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "superEffective",
              "moveId": 442
            }
          ],
          "notes": "等級 3 → 招式威力 +30%（通用規則：等級 × 10%），只對這個招式生效。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1024541015,
        "x": 3, "y": 3, "z": -6,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "將甜蜜思念化為有形之鋼之衝擊：威力+25",
        "kind": "power",
        "moveId": 63000,
        "value": 25
      },
      {
        "cell": 1024541016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時攻擊提升２",
        "kind": "passive",
        "effect": {
          "id": 18045902,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1024541017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024541018,
        "x": -3, "y": 1, "z": 2,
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
        "cell": 1024541019,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024541020,
        "x": -3, "y": 0, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "鋼鐵祈願：招式後要害率提升１",
        "kind": "passive",
        "moveId": 19670,
        "effect": {
          "id": 18094401,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 19670,
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "鋼鐵祈願是寶可夢招式（消耗計量槽），所以用 afterMove 觸發。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1024541021,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024541022,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "鋼鐵領域時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12011302,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "steel"
              }
            }
          ],
          "notes": "鋼鐵領域時招式計量槽累積 ×[1＋2×25%÷拍組數]（沿用其他拍組對同類被動的編碼：加速值 = 等級）。"
        },
        "encoded": true,
        "desc": "當領域為鋼鐵領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1024541023,
        "x": -3, "y": -1, "z": 4,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "將甜蜜思念化為有形之鋼之衝擊：威力+25",
        "kind": "power",
        "moveId": 63000,
        "value": 25
      },
      {
        "cell": 1024541024,
        "x": -1, "y": -2, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "鋼鐵領域時拍組招式威力提升５",
        "kind": "passive",
        "effect": {
          "id": 16014305,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "zone",
                "type": "steel"
              }
            }
          ],
          "notes": "等級 5 → 拍組招式威力 +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當領域為鋼鐵領域時，會提高拍組招式的威力。"
      },
      {
        "cell": 1024541025,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "鋼鐵祈願：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19670,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 19670,
              "requireHit": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19670,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。 鋼鐵祈願是寶可夢招式，所以用 afterMove 觸發。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024541026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024541027,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024541028,
        "x": 2, "y": -2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "叫聲：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 45,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 45,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024541029,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024541030,
        "x": 3, "y": -3, "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "首次拍組招式後下次效果絕佳威力提升",
        "kind": "passive",
        "effect": {
          "id": 17045101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1024541031,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "叫聲：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 45,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 45,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024541032,
        "x": 1, "y": -3, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手攻擊降幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16011501,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "每降低 1 階對手攻擊，拍組招式威力 +16.7%，最多 +100%（遊戲資料沒有倍率數字，沿用既有編碼）。"
        },
        "encoded": true,
        "desc": "對手的攻擊降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024541033,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "依對手攻擊降幅威力↑",
        "kind": "passive",
        "effect": {
          "id": 13014101,
          "power": [
            {
              "scope": "move",
              "stat": "atk",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "每降低 1 階對手攻擊，招式威力 +5%，最多 +30%（引擎對這類被動的既有編碼，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "對手的攻擊降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1024541034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "叫聲：寶可夢變化招式後攻擊下降Ｇ９",
        "kind": "passive",
        "moveId": 45,
        "effect": {
          "id": 18095809,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 45,
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出的變化招式成功時，會降低對手全體拍組的攻擊１階段。"
      },
      {
        "cell": 1024541035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024541036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024541037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024541038,
        "x": -3, "y": 4, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024541039,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "接下我的心意！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12459,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12459,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12459,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。 訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024541040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "鐵頭：威力+3",
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1024541041,
        "x": -1, "y": 4, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "鐵頭：威力+3",
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1024541042,
        "x": -2, "y": 5, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "鐵頭：威力+3",
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1024541043,
        "x": -3, "y": 6, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "無傷上場時挺住：引擎沒有挺住狀態，只影響我方生存，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1024541044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次上場時計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15010101,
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
        "cell": 1024541045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時防禦下降Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18051101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的防禦１階段。"
      },
      {
        "cell": 1024541046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "將甜蜜思念化為有形之鋼之衝擊：威力+25",
        "kind": "power",
        "moveId": 63000,
        "value": 25
      },
      {
        "cell": 1024541047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "將甜蜜思念化為有形之鋼之衝擊：威力+25",
        "kind": "power",
        "moveId": 63000,
        "value": 25
      },
      {
        "cell": 1800102756,
        "x": -4, "y": 4, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "將甜蜜思念化為有形之鋼之衝擊：威力+30",
        "kind": "power",
        "moveId": 63000,
        "value": 30
      },
      {
        "cell": 1800102757,
        "x": -4, "y": 3, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "將甜蜜思念化為有形之鋼之衝擊：威力+30",
        "kind": "power",
        "moveId": 63000,
        "value": 30
      },
      {
        "cell": 1800102758,
        "x": -4, "y": 2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "name": "將甜蜜思念化為有形之鋼之衝擊：威力+30",
        "kind": "power",
        "moveId": 63000,
        "value": 30
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex13010603",
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "專用的塔潛能餅乾１（itemId 540000000347，PotentialLot 707006，三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "key": "ex16010305",
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專用的塔潛能餅乾１（itemId 540000000347，PotentialLot 707006，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "key": "ex17085605",
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000347，PotentialLot 707006，三選一之一）。說明文字的「下次拍組招式威力增強」在資料表以訊息標籤顯示，依同名被動補上。"
      },
      {
        "key": "ex99048801",
        "id": 99048801,
        "name": "等不及想要傳達這份心情",
        "desc": "上場時，會讓發動拍組招式所需的行動數減少１次。在寶可夢使出變化招式時，會提高我方全體拍組的下次物理招式威力增強１階段。",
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
            "on": "afterMove",
            "cat": "status",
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
        "notes": "專用的塔潛能餅乾２（itemId 541000000016，PotentialLot 808016）。PassiveSkillChild：15015201 登場時計數加速１、17065409 寶可夢使出變化招式時賦予物理增強(１)Ｇ９；說明文字的「下次物理招式威力增強」在資料表以訊息標籤顯示，依同名被動補上。變化招式用 afterMove 加 cat status 表示（叫聲、鋼鐵祈願；不要求命中）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 技術型（Trainer.role 3）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 場地型取自 PoMaTools（meta.exRole 5，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2022-01-31 取自 PoMaTools 的 _startDate（1643608800000，UTC 06:00），資料版本 brybry 2.75。",
      "超級進化：拍組招式「將甜蜜思念化為有形之鋼之衝擊」讓大嘴娃超級進化，引擎在第一次拍組招式之前套用 megaScale（MonsterVariation form 1：攻擊、防禦 ×1.2，其餘 ×1）；超級進化後「上場時」類的石盤（上場時攻擊提升２）會再觸發一次，「首次上場時」類不會。MonsterVariation 的招式、屬性和被動欄都是 -1，超級進化沒有改變招式或屬性。沒有極巨化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有這組拍組），所以 max、saPassive 為 null。",
      "拍組招式「當領域為鋼鐵領域時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編成 powerIf。鋼鐵領域由鋼鐵祈願（鋼鐵領域）設定；超級進化前後都適用。",
      "鋼鐵祈願（Move 表 u3 = 2、使用次數 2、消耗計量槽 2）編成一般招式（group move），石盤上的「招式後要害率提升１」「招式後招式次數回復２」用 afterMove；「接下我的心意！」是訓練家招式（不耗計量槽，使用次數 2 次），石盤上的「招式後招式次數回復２」依規則用 afterTrainer 加 moveId。",
      "沒有模擬的石盤被動：沙暴無效、無傷上場時挺住（挺住狀態）只影響我方受傷或生存，未模擬。「妨害機率提升１」以 statusChanceMultiplier 處理鐵頭的畏縮（30% → 60%，「等級＋1」約定，推測）。",
      "「招式後招式計量槽增加３」是 40% 機率、「招式後招式次數回復２」是 30% 機率、鐵頭的畏縮是 30% 機率，都依「有機率的追加效果」設定表示（預設當作沒發生）。「寶可夢變化招式後攻擊下降Ｇ９」綁在叫聲上，成功時降低對手全體攻擊 1 階（100%）。",
      "「依對手攻擊降幅威力↑」每階 5%、最多 30%，「依對手攻擊降幅拍組招式↑」每階 16.7%、最多 100%，都沿用其他拍組檔對同一類被動的寫法，遊戲表沒有直接給倍率；「鋼鐵領域時拍組招式威力提升５」用階級 × 10% = +50%、「效果絕佳時威力提升３」用 +30%（FORMAT.md 的規則）；「鋼鐵領域時招式計量槽加速２」的加速值 2 沿用等級 = 加速值的既有寫法。",
      "石盤最外側三格（cellId 1800102756–1800102758，座標 x = −4，0 能量、5 寶數）是延伸石盤，拍組招式威力 +30，已一併收錄（PoMaTools 也有這三格）。其餘每格都附條件 AbilityReleaseCondition type 1（參數 1），中心六格沒有條件；需要招式等級的格子另有 type 6 條件，已填 moveLevel。",
      "專屬幸運技能：塔專用潛能餅乾１（PotentialItem 540000000347，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５；塔專用潛能餅乾２（PotentialItem 541000000016，PotentialLot 808016）：等不及想要傳達這份心情（登場時計數加速１＋寶可夢使出變化招式時賦予物理增強(１)Ｇ９）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
