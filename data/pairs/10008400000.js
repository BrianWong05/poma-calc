/* 莉佳（2020冬季）＆花療環環 — 來源：brybry 遊戲資料表（trainerId 10008400000，2026-12-14 取得，首次推出 2020-12-10）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10008400000",
    "releaseDate": "2020-12-10",
    "name": "莉佳（2020冬季）＆花療環環",
    "short": "莉佳（2020冬季）",
    "mon": "花療環環",
    "type": "fairy",
    "weak": "steel",
    "role": "support",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "sprint",
    "tags": [
      "妖精",
      "關都",
      "季節服裝",
      "我行我素",
      "大小姐"
    ],
    "themeSkills": [
      {
        "tag": "妖精",
        "hp": 60
      },
      {
        "tag": "關都",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "我行我素",
        "hp": 15
      },
      {
        "tag": "大小姐",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        124,
        196,
        265,
        540,
        600,
        660,
        840
      ],
      "atk": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "def": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "spa": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "spd": [
        16,
        47,
        77,
        198,
        222,
        246,
        318
      ],
      "spe": [
        9,
        46,
        82,
        225,
        253,
        281,
        365
      ]
    },
    "moves": [
      {
        "id": 22,
        "name": "藤鞭",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 20,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19111,
        "name": "慢性回復Ｇ",
        "desc": "讓我方全體拍組變成附帶回復狀態。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "notes": "「附帶回復狀態」是持續回復 HP，不影響輸出，未模擬。Move 表 user 是寶可夢、計量槽消耗 0，歸類為道具（group item），綁在它上面的石盤用 afterTrainer。"
      },
      {
        "id": 577,
        "name": "吸取之吻",
        "desc": "給予對手的傷害越多，自己的ＨＰ就回復得越多。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 46,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "notes": "Move 標籤 Absorbs：回復自己的 HP，不影響輸出，未模擬。"
      },
      {
        "id": 10084,
        "name": "一起來插花吧",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的４０％。讓我方全體拍組降低的能力回到初始狀態。提高我方全體拍組的防禦１階段。",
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
            "op": "healMaxHp",
            "who": "allies",
            "percent": 40
          },
          {
            "op": "clearDrops",
            "who": "allies"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 1
          }
        ],
        "notes": "回復我方全體約 40% 最大 HP 以 healMaxHp 表示。"
      }
    ],
    "sync": {
      "id": 81100,
      "name": "綻放幸福花朵之魔法閃耀",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fairy",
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
        "id": 17030202,
        "name": "寶可夢出招後解除異常狀態Ｇ２",
        "desc": "在寶可夢使出招式時，有３０％的機率會解除我方全體拍組的異常狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "cure",
                "who": "allies",
                "kinds": [
                  "paralysis",
                  "poison",
                  "toxic",
                  "burn",
                  "sleep",
                  "freeze"
                ],
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 12020306,
        "name": "首次危機時招式計量槽增加６",
        "desc": "首次陷入危機時，會幫自己增加６條招式計量槽。",
        "triggers": [
          {
            "on": "firstPinch",
            "do": [
              {
                "op": "gauge",
                "n": 6
              }
            ]
          }
        ],
        "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
      },
      {
        "id": 17030301,
        "name": "解除妨害狀態",
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。",
        "cureFirst": "interference",
        "notes": "對手的招式或被動造成這個效果時會擋下來。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000840000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000840001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000840002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000840003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000840004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000840005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000840006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000840007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000840008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000840009,
        "x": 3, "y": 1, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "吸取之吻：威力+4",
        "kind": "power",
        "moveId": 577,
        "value": 4
      },
      {
        "cell": 1000840010,
        "x": 2, "y": 2, "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "吸取之吻：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 577,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 577,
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
        "cell": 1000840011,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "吸取之吻：威力+4",
        "kind": "power",
        "moveId": 577,
        "value": 4
      },
      {
        "cell": 1000840012,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "吸取之吻：威力+4",
        "kind": "power",
        "moveId": 577,
        "value": 4
      },
      {
        "cell": 1000840013,
        "x": 2, "y": 3, "z": -5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "吸取之吻：威力+4",
        "kind": "power",
        "moveId": 577,
        "value": 4
      },
      {
        "cell": 1000840014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢出招後解除異常狀態Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 17030202,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "cure",
                  "who": "allies",
                  "kinds": [
                    "paralysis",
                    "poison",
                    "toxic",
                    "burn",
                    "sleep",
                    "freeze"
                  ],
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會解除我方全體拍組的異常狀態。"
      },
      {
        "cell": 1000840015,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1000840016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時特防提升４",
        "kind": "passive",
        "effect": {
          "id": 18043304,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會提高自己的特防１階段。"
      },
      {
        "cell": 1000840017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000840018,
        "x": -3, "y": 0, "z": 3,
        "energy": 4,
        "orbs": 48,
        "name": "藤鞭：威力+4",
        "kind": "power",
        "moveId": 22,
        "value": 4
      },
      {
        "cell": 1000840019,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000840020,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "name": "慢性回復Ｇ：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19111,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19111,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19111,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000840021,
        "x": -3, "y": -1, "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1000840022,
        "x": -1, "y": -2, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "藤鞭：威力+4",
        "kind": "power",
        "moveId": 22,
        "value": 4
      },
      {
        "cell": 1000840023,
        "x": -2, "y": -2, "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1000840024,
        "x": -3, "y": -2, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時攻擊提升４",
        "kind": "passive",
        "effect": {
          "id": 18040604,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率提高自己的攻擊 1 階段。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會提高自己的攻擊１階段。"
      },
      {
        "cell": 1000840025,
        "x": -1, "y": -3, "z": 4,
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "name": "一起來插花吧：招式後能力提升Ｇ２",
        "kind": "passive",
        "moveId": 10084,
        "effect": {
          "id": 18090502,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10084,
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": 2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1000840026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000840027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000840028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000840029,
        "x": 3, "y": -4, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "藤鞭：威力+4",
        "kind": "power",
        "moveId": 22,
        "value": 4
      },
      {
        "cell": 1000840030,
        "x": 2, "y": -4, "z": 2,
        "energy": 6,
        "orbs": 72,
        "name": "藤鞭：招式後招式計量槽增加１",
        "kind": "passive",
        "moveId": 22,
        "effect": {
          "id": 12020101,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 22,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "等級 1 → 20％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000840031,
        "x": 1, "y": -4, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "藤鞭：威力+4",
        "kind": "power",
        "moveId": 22,
        "value": 4
      },
      {
        "cell": 1000840032,
        "x": 3, "y": -5, "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "藤鞭：威力+4",
        "kind": "power",
        "moveId": 22,
        "value": 4
      },
      {
        "cell": 1000840033,
        "x": 2, "y": -5, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "藤鞭：威力+4",
        "kind": "power",
        "moveId": 22,
        "value": 4
      },
      {
        "cell": 1000840034,
        "x": 1, "y": -5, "z": 4,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 3,
        "name": "藤鞭：招式後招式計量槽增加１",
        "kind": "passive",
        "moveId": 22,
        "effect": {
          "id": 12020101,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 22,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "等級 1 → 20％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000840035,
        "x": 3, "y": -6, "z": 3,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "藤鞭：招式後招式計量槽增加１",
        "kind": "passive",
        "moveId": 22,
        "effect": {
          "id": 12020101,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 22,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "等級 1 → 20％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000840036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "威力隨ＨＰ提升５",
        "kind": "passive",
        "effect": {
          "id": 13011005,
          "power": [
            {
              "scope": "move",
              "value": 0.25,
              "byOwnHp": true
            }
          ],
          "notes": "「自己所剩ＨＰ的比例越高，招式的威力就提高得越多」：HP 全滿時 +25%（等級 ５ × 5%），HP 超過 50% 加一半，34%～50% 加四分之一，不到 34% 不加。依據：Bulbapedia（HP Advantage）、brybry-pokemas-enhancer 和 PoMaTools 一致；官方效果資料 13011005 三段是 +25%／+13%／+7%，引擎在 34%～50% 算成 +6%（6.25% 取整），比官方少 1 個百分點。只加寶可夢招式（含同步招式）。"
        },
        "encoded": true,
        "desc": "自己所剩ＨＰ的比例越高，招式的威力就提高得越多。"
      },
      {
        "cell": 1000840037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000840038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000840039,
        "x": -3, "y": 3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "name": "吸取之吻：威力+4",
        "kind": "power",
        "moveId": 577,
        "value": 4
      },
      {
        "cell": 1000840040,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "name": "一起來插花吧：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10084,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10084,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10084,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000840041,
        "x": -1, "y": 3, "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "吸取之吻：威力+4",
        "kind": "power",
        "moveId": 577,
        "value": 4
      },
      {
        "cell": 1000840042,
        "x": -3, "y": 4, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特防+20",
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1000840043,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "吸取之吻：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 577,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1000840044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後挺住",
        "kind": "passive",
        "effect": {
          "id": 17043401,
          "notes": "首次使出拍組招式時變成挺住狀態只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1000840045,
        "x": -3, "y": 5, "z": -2,
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "name": "被攻擊時計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15010701,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1000840046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "綻放幸福花朵之魔法閃耀：威力+25",
        "kind": "power",
        "moveId": 81100,
        "value": 25
      },
      {
        "cell": 1000840047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "綻放幸福花朵之魔法閃耀：威力+25",
        "kind": "power",
        "moveId": 81100,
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000282，PotentialLot 707005，三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000282，PotentialLot 707005，三選一之一）。"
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000282，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 2，沒有 exRole 欄位（這些早期拍組在 v2.70 才加入 EX 體系，PoMaTools _exRoleDate 2026-07-07）；exRole 4 取自 PoMaTools meta.exRole：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role support、exRole sprint。",
      "分類 seasonal：Trainer 表 exclusivity 3（季節），PoMaTools meta.exclusivity 也是 3。 首次推出日期取自 PoMaTools sync_meta_list 的 meta._startDate（1607580000000，UTC 2020-12-10 06:00），與 pomatools.site/data/pairs 的 date.startDate 一致。",
      "沒有超覺醒（TrainerSpecialAwaking 無資料）、極巨化、超級進化、太晶化或其他型態（PoMaTools features 全為 false），所以 saPassive、max 都是 null。",
      "一起來插花吧是訓練家招式（Move 表 user Trainer），慢性回復Ｇ是 0 格的道具式招式（group item）：綁在它們上面的石盤「招式後招式次數回復２」（30％）用 afterTrainer 編碼；機率依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤「招式後招式計量槽增加３」（40％）、「招式後招式計量槽增加１」（20％）、「攻擊時攻擊提升４」（50％）都是機率效果，依「有機率的追加效果」設定。",
      "石盤「威力隨ＨＰ提升５」依 Bulbapedia（HP Advantage）、brybry-pokemas-enhancer 和 PoMaTools 的規則編碼：HP 全滿 +25%，依剩餘 HP 分段遞減（官方效果資料 13011005 三段是 +25%／+13%／+7%；引擎在 34%～50% 算成 +6%，比官方少 1 個百分點）。",
      "石盤「招式後能力提升Ｇ２」（一起來插花吧）提高的是隨機一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "石盤「首次拍組招式後挺住」引擎沒有追蹤挺住狀態；HP 回復量增加、附帶回復、吸取之吻的吸收只影響 HP，不影響輸出；這些都未模擬。",
      "「解除妨害狀態」以 cureFirst 表示（首次陷入畏縮、混亂或束縛時馬上解除）。",
      "專屬幸運技能：這組只有塔潛能餅乾（itemId 540000000282，PotentialLot 707005，三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
