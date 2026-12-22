/* 瑪俐＆莫魯貝可（滿腹花紋） — 來源：brybry 遊戲資料表（trainerId 10245000000，2026-12-14 取得，首次推出 2021-02-26）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10245000000",
    "releaseDate": "2021-02-26",
    "name": "瑪俐＆莫魯貝可（滿腹花紋）",
    "short": "瑪俐",
    "mon": "莫魯貝可（滿腹花紋）",
    "type": "electric",
    "weak": "bug",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "電",
      "伽勒爾",
      "勁敵",
      "雙馬尾",
      "大小姐"
    ],
    "themeSkills": [
      {"tag": "電", "type": "electric", "hp": 24, "atk": 24},
      {"tag": "伽勒爾", "hp": 7, "atk": 4},
      {"tag": "勁敵", "hp": 7, "atk": 4},
      {"tag": "雙馬尾", "hp": 8, "atk": 5},
      {"tag": "大小姐", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        114,
        186,
        255,
        530,
        590,
        650,
        830
      ],
      "atk": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        14,
        37,
        58,
        146,
        162,
        178,
        226
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        14,
        37,
        58,
        146,
        162,
        178,
        226
      ],
      "spe": [
        22,
        72,
        120,
        307,
        347,
        387,
        507
      ]
    },
    "moves": [
      {
        "id": 84,
        "name": "電擊",
        "desc": "有１０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 17,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "paralysis",
            "chance": 0.1
          }
        ],
        "notes": "10% 麻痺：機率依進階設定「有機率的追加效果」處理（預設當作沒發生）。被動「異常機率提升５」見 passives。"
      },
      {
        "id": 643,
        "name": "囂張",
        "desc": "自己的能力提高得越多，威力就越大。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 13,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "powerByTotalStages": {
          "perStage": 1,
          "cap": 11
        },
        "notes": "「自己的能力提高得越多，威力就越大」：遊戲資料沒有倍率數字，依 PoMaTools 和 ScipocketEX，自己能力升幅（含要害率）合計每階 +100%，最多 +1100%（×12）。"
      },
      {
        "id": 783,
        "name": "氣場輪",
        "desc": "提高自己的速度１階段。當自己為滿腹花紋時，會以電屬性進行攻擊。當自己為空腹花紋時，會以惡屬性進行攻擊。",
        "group": "move",
        "type": "electric",
        "cat": "phys",
        "power": 80,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 1
          }
        ],
        "notes": "空腹花紋時的惡屬性寫在 overrideIf。",
        "overrideIf": {
          "cond": {
            "k": "form",
            "form": "hangry"
          },
          "set": {
            "type": "dark"
          }
        }
      },
      {
        "id": 12450,
        "name": "配合人家的節奏吧！",
        "desc": "提高自己的攻擊１階段。當自己的速度處於提高狀態時，還會讓攻擊也同等提高。當自己為滿腹花紋時，會讓自己變成附帶回復狀態。當自己為空腹花紋時，會提高自己的擊中要害率１階段。",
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
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "scale": "spe",
            "cap": 6,
            "if": {
              "k": "selfStatUp",
              "stat": "spe"
            }
          },
          {
            "op": "note",
            "text": "自己變成附帶回復狀態（未模擬）",
            "if": {
              "k": "form",
              "form": "full"
            }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1,
            "if": {
              "k": "form",
              "form": "hangry"
            }
          }
        ],
        "notes": "「當自己的速度處於提高狀態時，還會讓攻擊也同等提高」：解讀為攻擊額外提高與目前速度提升階級相同的階數（用 scale:spe，上限 6），先加 1 階再加這一段。滿腹花紋時的附帶回復只影響 HP，不影響輸出，只記在紀錄裡。"
      }
    ],
    "startForm": "full",
    "forms": {
      "full": {
        "name": "滿腹花紋"
      },
      "hangry": {
        "name": "空腹花紋"
      }
    },
    "sync": {
      "id": 81900,
      "name": "我要讓你舒舒服服地躺平之瘋狂伏特",
      "desc": "當自己為空腹花紋時，會變成滿腹花紋。當對手陷入麻痺狀態時，威力會提高。",
      "group": "sync",
      "type": "electric",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "targetStatusKind",
            "kind": "paralysis"
          },
          "mult": 2,
          "label": "對手麻痺"
        }
      ],
      "notes": "「當對手陷入麻痺狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。",
      "onUse": [
        {
          "op": "form",
          "form": "full"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 13014701,
        "name": "依花紋不同威力提升",
        "desc": "當自己為滿腹花紋時，會提高自己電屬性招式的威力。當自己為空腹花紋時，會提高自己惡屬性招式的威力。",
        "power": [
          {
            "scope": "move",
            "type": "electric",
            "value": 0.5,
            "cond": {
              "k": "form",
              "form": "full"
            }
          },
          {
            "scope": "move",
            "type": "dark",
            "value": 0.5,
            "cond": {
              "k": "form",
              "form": "hangry"
            }
          }
        ],
        "notes": "遊戲資料沒有倍率數字，照 PoMaTools 和 PasioNavi（兩邊都是 +50%，使用者 2026-12-20 核對）。"
      },
      {
        "id": 22010105,
        "name": "異常機率提升５",
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 6,
        "statusFamily": "abnormal",
        "notes": "異常機率提升５：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（５階 ×６），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：電擊的麻痺 10% → 60%。依「有機率的追加效果」設定。"
      },
      {
        "id": 99010601,
        "name": "飽了又餓",
        "desc": "在寶可夢使出招式後，會切換滿腹花紋及空腹花紋。",
        "notes": "攻擊招式和變化招式都算，沒命中也算；訓練家招式和拍組招式不會切換（推測）。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "form",
                "form": "hangry",
                "if": {
                  "k": "form",
                  "form": "full"
                }
              },
              {
                "op": "form",
                "form": "full",
                "if": {
                  "k": "form",
                  "form": "hangry"
                }
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32014501,
      "name": "尖釘鎮的新星",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。提高我方全體拍組的電屬性招式威力。提高我方全體拍組的惡屬性招式威力。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "syncCd",
              "n": -2
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "move",
          "type": "electric",
          "who": "allies",
          "value": 0.2
        },
        {
          "scope": "move",
          "type": "dark",
          "who": "allies",
          "value": 0.2
        }
      ],
      "notes": "PassiveSkillChild：15010102 首次上場時計數加速２、17076402 電屬性威力↑Ｇ２、17074902 惡屬性威力↑Ｇ２。屬性威力↑Ｇ依通用規則（等級 2 → ×10%）估算為我方全體拍組該屬性的寶可夢招式 +20%（遊戲說明沒有數字）。"
    },
    "grid": [
      {
        "cell": 1024500000,
        "x": 1,
        "y": 0,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024500001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024500002,
        "x": 0,
        "y": -1,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024500003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024500004,
        "x": -1,
        "y": 1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024500005,
        "x": 0,
        "y": 1,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024500006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024500007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024500008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024500009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "氣場輪：威力+3",
        "kind": "power",
        "moveId": 783,
        "value": 3
      },
      {
        "cell": 1024500010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "氣場輪：威力+3",
        "kind": "power",
        "moveId": 783,
        "value": 3
      },
      {
        "cell": 1024500011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "氣場輪：威力+3",
        "kind": "power",
        "moveId": 783,
        "value": 3
      },
      {
        "cell": 1024500012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 5,
        "orbs": 60,
        "name": "麻痺無效",
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1024500013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1024500014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "氣場輪：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 783,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 783,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024500015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "氣場輪：威力+3",
        "kind": "power",
        "moveId": 783,
        "value": 3
      },
      {
        "cell": 1024500016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "氣場輪：依速度升幅威力提升",
        "kind": "passive",
        "moveId": 783,
        "effect": {
          "id": 13012301,
          "power": [
            {
              "scope": "move",
              "moveId": 783,
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，氣場輪威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1024500017,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024500018,
        "x": -3,
        "y": 1,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1024500019,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 7,
        "orbs": 84,
        "name": "電擊：招式後招式計量槽增加４",
        "kind": "passive",
        "moveId": 84,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 84,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024500020,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1024500021,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1024500022,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1024500023,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "電擊：攻擊時賦予畏縮２",
        "kind": "passive",
        "moveId": 84,
        "effect": {
          "id": 17041302,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 84,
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
        "cell": 1024500024,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 3,
        "name": "配合人家的節奏吧！：招式後下次效果絕佳威力提升４",
        "kind": "passive",
        "moveId": 12450,
        "effect": {
          "id": 17043504,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12450,
              "do": [
                {
                  "op": "seNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1024500025,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依速度升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16010501,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010501），速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024500026,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024500027,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024500028,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024500029,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1024500030,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "上場時速度提升１",
        "kind": "passive",
        "effect": {
          "id": 18041801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的速度１階段。"
      },
      {
        "cell": 1024500031,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "配合人家的節奏吧！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12450,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12450,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12450,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024500032,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "配合人家的節奏吧！：招式後計數加速４",
        "kind": "passive",
        "moveId": 12450,
        "effect": {
          "id": 15010604,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12450,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024500033,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1024500034,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢出招後招式次數回復２",
        "kind": "passive",
        "effect": {
          "id": 13060402,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。這組有次數的只有訓練家招式「配合人家的節奏吧！」。30% 機率依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1024500035,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024500036,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024500037,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024500038,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "囂張：威力+1",
        "kind": "power",
        "moveId": 643,
        "value": 1
      },
      {
        "cell": 1024500039,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 5,
        "orbs": 60,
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
        "cell": 1024500040,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 4,
        "orbs": 48,
        "name": "囂張：威力+1",
        "kind": "power",
        "moveId": 643,
        "value": 1
      },
      {
        "cell": 1024500041,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "囂張：威力+1",
        "kind": "power",
        "moveId": 643,
        "value": 1
      },
      {
        "cell": 1024500042,
        "x": -2,
        "y": 5,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "囂張：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 643,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 643,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024500043,
        "x": -3,
        "y": 6,
        "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "囂張：威力+1",
        "kind": "power",
        "moveId": 643,
        "value": 1
      },
      {
        "cell": 1024500044,
        "x": -1,
        "y": 5,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "name": "囂張：威力+1",
        "kind": "power",
        "moveId": 643,
        "value": 1
      },
      {
        "cell": 1024500045,
        "x": -2,
        "y": 6,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手麻痺時拍組招式↑３",
        "kind": "passive",
        "effect": {
          "id": 16011003,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 3 → 拍組招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1024500046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "我要讓你舒舒服服地躺平之瘋狂伏特：威力+25",
        "kind": "power",
        "moveId": 81900,
        "value": 25
      },
      {
        "cell": 1024500047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "我要讓你舒舒服服地躺平之瘋狂伏特：威力+25",
        "kind": "power",
        "moveId": 81900,
        "value": 25
      },
      {
        "cell": 1024500048,
        "x": 0,
        "y": 2,
        "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "效果絕佳時威力提升１",
        "kind": "passive",
        "effect": {
          "id": 13010401,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1024500049,
        "x": 0,
        "y": 4,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "攻擊時賦予麻痺４",
        "kind": "passive",
        "effect": {
          "id": 17049704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "paralysis",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入麻痺狀態。"
      },
      {
        "cell": 1024500050,
        "x": 0,
        "y": 5,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "攻擊麻痺中的對手時攻擊防禦下降９",
        "kind": "passive",
        "effect": {
          "id": 18105709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會降低對手的攻擊和防禦１階段。"
      },
      {
        "cell": 1024500051,
        "x": 0,
        "y": -2,
        "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "上場時能力提升２",
        "kind": "passive",
        "effect": {
          "id": 18090602,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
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
        "desc": "上場時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1024500052,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "配合人家的節奏吧！：招式後要害率提升１",
        "kind": "passive",
        "moveId": 12450,
        "effect": {
          "id": 18094401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12450,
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
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1024500053,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "攻擊時速度提升Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 18093809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。"
      }
    ],
    "luckyExclusive": [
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
        "notes": "專屬幸運技能（PotentialItem 540000000293，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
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
        "notes": "專屬幸運技能（PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類：Trainer exclusivity 2，category pokefair（群星）。體系以 PoMaTools 為準：role 3（tech）、exRole 2（support）、rarity 5；Trainer 表沒有 EX 欄位。",
      "寶可夢是莫魯貝可，開場是「滿腹花紋」（MonsterBase formId 70023），每次使出寶可夢招式後在「滿腹花紋」和「空腹花紋」（70024）之間切換；拍組招式會變回滿腹花紋。氣場輪的屬性、依花紋不同威力提升、配合人家的節奏吧！看使出招式當下的花紋。兩種花紋的能力值倍率都是 100%。",
      "「囂張」「自己的能力提高得越多，威力就越大」以 powerByTotalStages 表示（見招式 notes）。",
      "「配合人家的節奏吧！」的「速度處於提高狀態時，攻擊也同等提高」依 scale:spe 解讀為額外提高與目前速度階級相同的階數；附帶回復狀態不影響輸出，只記在紀錄裡。",
      "「瘋狂伏特」對手麻痺時威力提高的倍率不在遊戲資料裡，依通用規則 ×2。",
      "被動「依花紋不同威力提升」的倍率不在遊戲資料裡，照 PoMaTools 和 PasioNavi（+50%）；超覺醒被動的電／惡屬性威力↑Ｇ（等級 2）的倍率也不在遊戲資料裡，依通用規則（等級 × 10%）估算；「氣場輪：依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%。「依速度升幅拍組招式↑」依官方效果資料 16010501 逐階計算。",
      "石盤「招式後招式計量槽增加」「招式後招式次數回復」「招式後計數加速」「招式後下次效果絕佳威力提升」「攻擊時賦予畏縮／麻痺」等機率類被動依進階設定「有機率的追加效果」處理（預設當作沒發生）。訓練家招式上的石盤被動依規則用 afterTrainer 加 moveId。",
      "專屬幸運技能：PotentialLot 707006 為三選一（擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５）；擊中要害時威力提升３是通用幸運技能，依其他拍組慣例不列入專屬清單，只列另外兩個。",
      "未模擬：附帶回復（只影響我方 HP）。石盤「寶可夢出招後招式次數回復２」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（這組只有訓練家招式）。麻痺無效、速度下降無效用引擎的 immune／statImmune 表示。「上場時能力提升２」（隨機一種能力提升）依「隨機抽選的效果」設定（預設當作沒發生）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
