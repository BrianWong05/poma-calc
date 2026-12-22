/* 彩豆（2022春季）＆雙倍多多冰 — 來源：brybry 遊戲資料表（trainerId 10250400000，2026-12-14 取得，首次推出 2022-02-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10250400000",
    "releaseDate": "2022-02-02",
    "name": "彩豆（2022春季）＆雙倍多多冰",
    "short": "彩豆（2022春季）",
    "mon": "雙倍多多冰",
    "type": "ice",
    "weak": "rock",
    "role": "support",
    "exRole": "field",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "冰",
      "伽勒爾",
      "季節服裝",
      "圍巾",
      "甜點愛好者"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "hp": 60
      },
      {
        "tag": "伽勒爾",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "圍巾",
        "hp": 15
      },
      {
        "tag": "甜點愛好者",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        83,
        151,
        214,
        467,
        523,
        579,
        747
      ],
      "atk": [
        11,
        33,
        54,
        131,
        147,
        163,
        211
      ],
      "def": [
        16,
        46,
        73,
        183,
        207,
        231,
        303
      ],
      "spa": [
        11,
        33,
        54,
        131,
        147,
        163,
        211
      ],
      "spd": [
        17,
        48,
        78,
        199,
        223,
        247,
        319
      ],
      "spe": [
        14,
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
        "id": 310,
        "name": "驚嚇",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "ghost",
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
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ],
        "notes": "Move 表 user 是寶可夢、u3 = 2、不耗計量槽，依 FORMAT.md 編成道具（group item，沿用 10002410001 的傷藥）；石盤上附在它身上的被動用 afterTrainer 觸發。回復量用 healMaxHp 表示。"
      },
      {
        "id": 333,
        "name": "冰錐",
        "desc": "連續攻擊對手２～５次。",
        "group": "move",
        "type": "ice",
        "cat": "phys",
        "power": 15,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hitRange": [2, 5],
        "notes": "連續攻擊２～５次的實際次數是隨機的，以 hitRange 表示，傷害用平均 3.5 次（PasioNavi 在 2～5 次之間平均抽）。"
      },
      {
        "id": 12504,
        "name": "有福同享",
        "desc": "提高我方全體拍組的攻擊和特攻４階段。當天氣為冰雹時，還會再提高我方全體拍組的下次物理招式威力增強１階段。",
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
            "stat": "spa",
            "n": 4
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 1,
            "if": {
              "k": "weather",
              "key": "hail"
            }
          }
        ],
        "notes": "「當天氣為冰雹時，還會再提高我方全體拍組的下次物理招式威力增強１階段」以條件 weather hail 表示。"
      }
    ],
    "sync": {
      "id": 88900,
      "name": "戰勝甜蜜誘惑之冰之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 19020301,
        "name": "首次上場時變成冰雹",
        "desc": "首次上場時，會將天氣變成冰雹。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "weather",
                "key": "hail",
                "ex": false
              }
            ]
          }
        ],
        "notes": "「首次上場時」以 battleStart 編碼；冰雹的持續時間由引擎設定決定。"
      },
      {
        "id": 23011001,
        "name": "冰雹時防禦特防提升",
        "desc": "當天氣為冰雹時，防禦和特防會變成１．３倍。",
        "notes": "冰雹時防禦和特防變成 1.3 倍：引擎不計我方受到的傷害，未模擬。"
      },
      {
        "id": 17010501,
        "name": "冰雹無效",
        "desc": "不會受到冰雹所造成的傷害。",
        "notes": "不會受到冰雹所造成的傷害：只影響我方受傷，不影響輸出，未模擬。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1025040000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025040001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025040002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025040003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025040004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025040005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025040006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025040007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025040008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025040009,
        "x": 3, "y": 1, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "驚嚇：威力+4",
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1025040010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "驚嚇：威力+4",
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1025040011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "驚嚇：威力+4",
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1025040012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "驚嚇：威力+4",
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1025040013,
        "x": 2, "y": 3, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "驚嚇：妨害機率提升１",
        "kind": "passive",
        "moveId": 310,
        "effect": {
          "id": 22010201,
          "moveId": 310,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍（驚嚇的畏縮 30% 變 60%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1025040014,
        "x": 1, "y": 4, "z": -5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "擊中要害無效",
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：只影響我方受傷，不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1025040015,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "驚嚇：寶可夢出招後攻擊↑Ｇ２",
        "kind": "passive",
        "moveId": 310,
        "effect": {
          "id": 18043002,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 310,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1025040016,
        "x": 2, "y": 4, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "驚嚇：招式後招式計量槽增加９",
        "kind": "passive",
        "moveId": 310,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 310,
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
        "cell": 1025040017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025040018,
        "x": -3, "y": 0, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025040019,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025040020,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025040021,
        "x": -3, "y": -1, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "傷藥：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。 傷藥是道具（group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1025040022,
        "x": -1, "y": -2, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1025040023,
        "x": -2, "y": -2, "z": 4,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "特防下降無效",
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
        "cell": 1025040024,
        "x": -3, "y": -2, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "傷藥：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。 傷藥是道具（group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1025040025,
        "x": -1, "y": -3, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1025040026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025040027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025040028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025040029,
        "x": 3, "y": -4, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "冰凍無效",
        "kind": "passive",
        "effect": {
          "id": 17010401,
          "immune": [
            "freeze"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入冰凍狀態。"
      },
      {
        "cell": 1025040030,
        "x": 2, "y": -4, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025040031,
        "x": 1, "y": -4, "z": 3,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025040032,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "冰錐：威力+1",
        "kind": "power",
        "moveId": 333,
        "value": 1
      },
      {
        "cell": 1025040033,
        "x": 2, "y": -5, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "冰錐：威力+1",
        "kind": "power",
        "moveId": 333,
        "value": 1
      },
      {
        "cell": 1025040034,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後變成冰雹",
        "kind": "passive",
        "effect": {
          "id": 16011401,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "weather",
                  "key": "hail",
                  "ex": false
                }
              ]
            }
          ],
          "notes": "冰雹的持續時間由引擎設定決定。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會將天氣變成冰雹。"
      },
      {
        "cell": 1025040035,
        "x": 3, "y": -6, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "冰雹時招式計量槽加速３",
        "kind": "passive",
        "effect": {
          "id": 12010503,
          "gaugeAccel": [
            {
              "n": 3,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ],
          "notes": "冰雹時招式計量槽累積 ×[1＋3×25%÷拍組數]（沿用其他拍組對同類被動的編碼：加速值 = 等級）。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1025040036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰雹時ＨＰ回復２",
        "kind": "passive",
        "effect": {
          "id": 17040302,
          "notes": "冰雹時每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為冰雹時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1025040037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025040038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025040039,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "冰錐：威力+1",
        "kind": "power",
        "moveId": 333,
        "value": 1
      },
      {
        "cell": 1025040040,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "冰錐：威力+1",
        "kind": "power",
        "moveId": 333,
        "value": 1
      },
      {
        "cell": 1025040041,
        "x": -1, "y": 3, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "冰錐：招式後招式計量槽增加４",
        "kind": "passive",
        "moveId": 333,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 333,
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
        "cell": 1025040042,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "有福同享：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12504,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12504,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12504,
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
        "cell": 1025040043,
        "x": -2, "y": 4, "z": -2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "防禦下降無效",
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
        "cell": 1025040044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "冰雹時寶可夢出招後防禦特防提升９",
        "kind": "passive",
        "effect": {
          "id": 18098109,
          "triggers": [
            {
              "on": "afterMove",
              "if": {
                "k": "weather",
                "key": "hail"
              },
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
          "notes": "「當天氣為冰雹且在寶可夢使出招式時」：afterMove（寶可夢招式，不含道具和訓練家招式）加條件 weather hail；不要求命中。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹且在寶可夢使出招式時，會提高自己的防禦和特防１階段。"
      },
      {
        "cell": 1025040045,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時擊中要害率提升Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18096101,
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
        "cell": 1025040046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "戰勝甜蜜誘惑之冰之衝擊：威力+25",
        "kind": "power",
        "moveId": 88900,
        "value": 25
      },
      {
        "cell": 1025040047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "戰勝甜蜜誘惑之冰之衝擊：威力+25",
        "kind": "power",
        "moveId": 88900,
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000348，PotentialLot 707005，三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        ],
        "notes": "專用的塔潛能餅乾１（itemId 540000000348，PotentialLot 707005，三選一之一）。說明文字的「下次物理招式威力增強」「下次特殊招式威力增強」在資料表以訊息標籤顯示，依同名被動補上。"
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
        ],
        "notes": "專用的塔潛能餅乾１（itemId 540000000348，PotentialLot 707005，三選一之一）。說明文字的「下次拍組招式威力增強」在資料表以訊息標籤顯示，依同名被動補上。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 輔助型（Trainer.role 2）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 場地型取自 PoMaTools（meta.exRole 5，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2022-02-02 取自 PoMaTools 的 _startDate（1643781600000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以沒有 megaScale，max、saPassive 為 null。",
      "冰錐「連續攻擊對手２～５次」的次數是隨機的，傷害用平均 3.5 次；沒有「連續招式次數最大化」類石盤。",
      "傷藥（Move 表 user 是寶可夢、u3 = 2、不耗計量槽）依 FORMAT.md 編成道具（group item），有福同享是訓練家招式（使用次數 1 次）；石盤上掛在它們身上的「招式後招式次數回復２」依規則用 afterTrainer 加 moveId。傷藥的回復量用 healMaxHp 表示。",
      "沒有模擬的被動：冰雹時防禦特防提升（防禦、特防變 1.3 倍，只影響我方受傷）、冰雹無效、擊中要害無效、冰雹時 HP 回復、HP 回復招式回復量增加（都只影響我方受傷或 HP）；",
      "「招式後招式計量槽增加４」是 50% 機率（冰錐）、「寶可夢出招後攻擊↑Ｇ２」是 30% 機率、「招式後招式次數回復２」是 30% 機率、驚嚇的畏縮是 30% 機率，都依「有機率的追加效果」設定表示（預設當作沒發生）。「妨害機率提升１」以 statusChanceMultiplier 處理驚嚇的畏縮（30% → 60%，依官方效果資料 ×２）。",
      "「冰雹時招式計量槽加速３」的加速值 3 沿用等級 = 加速值的既有寫法；「冰雹時寶可夢出招後防禦特防提升９」以 afterMove 加條件 weather hail 表示。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1），中心六格沒有條件；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000348，PotentialLot 707005 三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
