/* 風露（2020冬季）＆波克基斯 — 來源：brybry 遊戲資料表（trainerId 10016400000，2026-12-14 取得，首次推出 2020-12-10）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10016400000",
    "releaseDate": "2020-12-10",
    "name": "風露（2020冬季）＆波克基斯",
    "short": "風露（2020冬季）",
    "mon": "波克基斯",
    "type": "flying",
    "weak": "electric",
    "role": "tech",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "strikeS",
    "tags": [
      "飛行",
      "合眾",
      "季節服裝",
      "漣漪鎮"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "type": "flying",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "合眾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "漣漪鎮",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        124,
        193,
        259,
        523,
        579,
        635,
        803
      ],
      "atk": [
        16,
        47,
        77,
        198,
        222,
        246,
        318
      ],
      "def": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spa": [
        21,
        58,
        94,
        237,
        265,
        293,
        377
      ],
      "spd": [
        14,
        40,
        64,
        163,
        183,
        203,
        263
      ],
      "spe": [
        18,
        51,
        81,
        202,
        226,
        250,
        322
      ]
    },
    "moves": [
      {
        "id": 403,
        "name": "空氣斬",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 45,
        "acc": 95,
        "gauge": 2,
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
        "id": 19030,
        "name": "特攻強化",
        "desc": "提高自己的特攻２階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2
          }
        ],
        "notes": "Move 表 user 是寶可夢、計量槽消耗 0，歸類為道具（group item），綁在它上面的石盤用 afterTrainer。"
      },
      {
        "id": 161,
        "name": "三重攻擊",
        "desc": "有２０％的機率會讓對手陷入灼傷、麻痺或冰凍狀態。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 117,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "randomKind": [
              "burn",
              "paralysis",
              "freeze"
            ],
            "chance": 0.2
          }
        ],
        "notes": "Move 表的屬性是一般（type 1），被動「飛行屬性替換」把一般屬性的招式變成飛行屬性，引擎沒有屬性替換機制，所以直接寫成飛行屬性（同其他拍組對起始型態的做法）。「灼傷、麻痺或冰凍」是隨機抽選：先看「有機率的追加效果」設定（20%），再依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 10164,
        "name": "你沒時間了呀！",
        "desc": "提高自己的速度和擊中要害率１階段。提高我方全體拍組的攻擊、防禦、特攻、特防、命中率、閃避率中的一種能力２階段。",
        "group": "trainer",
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
            "who": "self",
            "stat": "spe",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "randomStat": [
              "atk",
              "def",
              "spa",
              "spd",
              "acc",
              "eva"
            ],
            "n": 2
          }
        ],
        "notes": "「提高我方全體拍組的攻擊、防禦、特攻、特防、命中率、閃避率中的一種能力２階段」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；說明沒寫「相同能力」，當作最有利時各自提高攻擊或特攻。"
      }
    ],
    "sync": {
      "id": 81200,
      "name": "傳遞幸福之空氣斬",
      "desc": "當對手陷入異常狀態時，威力會提高。",
      "group": "sync",
      "type": "flying",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": "targetAilment",
          "mult": 2,
          "label": "對手異常狀態"
        }
      ],
      "notes": "「當對手陷入異常狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼，同其他拍組既有的做法；這是推測。"
    },
    "max": null,
    "passives": [
      {
        "id": 22010601,
        "name": "異常狀態妨害機率提升１",
        "desc": "當招式的追加效果可使對手陷入異常狀態，或畏縮、混亂、束縛的狀態變化時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 2,
        "notes": "異常狀態妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：空氣斬的畏縮 30% → 60%、三重攻擊的灼傷 20% → 40%、三重攻擊的麻痺 20% → 40%、三重攻擊的冰凍 20% → 40%。依「有機率的追加效果」設定。"
      },
      {
        "id": 13012205,
        "name": "對手妨害狀態時威力↑５",
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "targetInterference"
          }
        ],
        "notes": "威力提升５ = 階級 5 × 10% = +50%，對手陷入畏縮、混亂或束縛時。"
      },
      {
        "id": 13050201,
        "name": "飛行屬性替換",
        "desc": "一般屬性的招式會變成飛行屬性。",
        "notes": "一般屬性的招式變成飛行屬性：引擎沒有屬性替換機制，三重攻擊的 type 直接寫成 flying（見該招式的 notes）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1001640000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001640001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001640002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001640003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001640004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001640005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001640006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001640007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001640008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001640009,
        "x": 3, "y": 1, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "三重攻擊：威力+3",
        "kind": "power",
        "moveId": 161,
        "value": 3
      },
      {
        "cell": 1001640010,
        "x": 2, "y": 2, "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "三重攻擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 161,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 161,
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
        "cell": 1001640011,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "三重攻擊：威力+3",
        "kind": "power",
        "moveId": 161,
        "value": 3
      },
      {
        "cell": 1001640012,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "三重攻擊：威力+3",
        "kind": "power",
        "moveId": 161,
        "value": 3
      },
      {
        "cell": 1001640013,
        "x": 2, "y": 3, "z": -5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "三重攻擊：威力+3",
        "kind": "power",
        "moveId": 161,
        "value": 3
      },
      {
        "cell": 1001640014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依速度升幅威力提升",
        "kind": "passive",
        "effect": {
          "id": 13012301,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「自己的能力提高得越多，招式威力越高」既有的編碼：每提高 1 階速度，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1001640015,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1001640016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依能力升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16012401,
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.06666666666666667,
              "includeCrit": true,
              "cap": 1.2
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依能力升幅」類被動既有的估值（FORMAT.md）：自己七項能力和要害率的提高階數合計，每階 +6.67%、最多 +120%。"
        },
        "encoded": true,
        "desc": "自己的能力提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1001640017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001640018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001640019,
        "x": -2, "y": 0, "z": 2,
        "energy": 7,
        "orbs": 84,
        "name": "空氣斬：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 403,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 403,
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
        "cell": 1001640020,
        "x": -3, "y": 0, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "空氣斬：威力+4",
        "kind": "power",
        "moveId": 403,
        "value": 4
      },
      {
        "cell": 1001640021,
        "x": -1, "y": -1, "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "空氣斬：威力+4",
        "kind": "power",
        "moveId": 403,
        "value": 4
      },
      {
        "cell": 1001640022,
        "x": -2, "y": -1, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "空氣斬：威力+4",
        "kind": "power",
        "moveId": 403,
        "value": 4
      },
      {
        "cell": 1001640023,
        "x": -3, "y": -1, "z": 4,
        "energy": 5,
        "orbs": 60,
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
        "cell": 1001640024,
        "x": -1, "y": -2, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1001640025,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時能力提升Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18091401,
          "triggers": [
            {
              "on": "battleStart",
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
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1001640026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001640027,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001640028,
        "x": 2, "y": -2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "特攻強化：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19030,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19030,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19030,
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
        "cell": 1001640029,
        "x": 1, "y": -2, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "空氣斬：威力+4",
        "kind": "power",
        "moveId": 403,
        "value": 4
      },
      {
        "cell": 1001640030,
        "x": 3, "y": -3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "空氣斬：威力+4",
        "kind": "power",
        "moveId": 403,
        "value": 4
      },
      {
        "cell": 1001640031,
        "x": 2, "y": -3, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "對手畏縮時拍組招式↑５",
        "kind": "passive",
        "effect": {
          "id": 16012105,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "targetFlinched"
            }
          ],
          "notes": "等級 5 → 拍組招式威力 +50%（通用規則：等級 × 10%），對手畏縮時。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1001640032,
        "x": 1, "y": -3, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "全種類下降無效",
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
        "cell": 1001640033,
        "x": 3, "y": -4, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特防+20",
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1001640034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時擊中要害率提升１",
        "kind": "passive",
        "effect": {
          "id": 18041901,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1001640035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001640036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001640037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001640038,
        "x": -3, "y": 4, "z": -1,
        "energy": 7,
        "orbs": 84,
        "name": "對手冰凍時威力提升２",
        "kind": "passive",
        "effect": {
          "id": 13011502,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "freeze"
              }
            }
          ],
          "notes": "等級 2 → 招式威力 +20%（通用規則：等級 × 10%），對手冰凍時。"
        },
        "encoded": true,
        "desc": "當對手陷入冰凍狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1001640039,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "你沒時間了呀！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10164,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10164,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10164,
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
        "cell": 1001640040,
        "x": -3, "y": 5, "z": -2,
        "energy": 4,
        "orbs": 48,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1001640041,
        "x": -1, "y": 4, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "三重攻擊：威力+3",
        "kind": "power",
        "moveId": 161,
        "value": 3
      },
      {
        "cell": 1001640042,
        "x": -2, "y": 5, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1001640043,
        "x": -3, "y": 6, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "對手灼傷傷害提升２",
        "kind": "passive",
        "effect": {
          "id": 17050102,
          "notes": "增加對手受到的灼傷傷害：引擎不模擬灼傷的持續傷害，未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的灼傷傷害。"
      },
      {
        "cell": 1001640044,
        "x": -1, "y": 5, "z": -4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "被攻擊時特攻提升２",
        "kind": "passive",
        "effect": {
          "id": 18048802,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有３０％的機率會提高自己的特攻１階段。"
      },
      {
        "cell": 1001640045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手異常時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13012103,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "targetAilment"
            }
          ],
          "notes": "等級 3 → 招式威力 +30%（通用規則：等級 × 10%），對手陷入異常狀態（灼傷、麻痺、冰凍、睡眠、中毒）時。"
        },
        "encoded": true,
        "desc": "當對手陷入異常狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1001640046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "傳遞幸福之空氣斬：威力+25",
        "kind": "power",
        "moveId": 81200,
        "value": 25
      },
      {
        "cell": 1001640047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "傳遞幸福之空氣斬：威力+25",
        "kind": "power",
        "moveId": 81200,
        "value": 25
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000281，PotentialLot 707006，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000281，PotentialLot 707006，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000281，PotentialLot 707006，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 3，沒有 exRole 欄位（這些早期拍組在 v2.70 才加入 EX 體系，PoMaTools _exRoleDate 2026-07-07）；exRole 1 取自 PoMaTools meta.exRole：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role tech、exRole strikeS。",
      "分類 seasonal：Trainer 表 exclusivity 3（季節），PoMaTools meta.exclusivity 也是 3。 首次推出日期取自 PoMaTools sync_meta_list 的 meta._startDate（1607580000000，UTC 2020-12-10 06:00），與 pomatools.site/data/pairs 的 date.startDate 一致。",
      "沒有超覺醒（TrainerSpecialAwaking 無資料）、極巨化、超級進化、太晶化或其他型態（PoMaTools features 全為 false），所以 saPassive、max 都是 null。",
      "被動「飛行屬性替換」：三重攻擊（Move 表屬性一般）寫成飛行屬性，讓屬性一致加成和相剋計算符合遊戲；引擎本身沒有這個被動的機制。",
      "特攻強化是 0 格的道具式招式（group item）、你沒時間了呀！是訓練家招式：綁在它們上面的石盤「招式後招式次數回復２」（30％）用 afterTrainer 編碼；機率依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤「招式後招式計量槽增加３」（40％）是機率效果，依「有機率的追加效果」設定。「依速度升幅威力提升」資料表沒有倍率數字，依引擎既有的估值（每階 +5%，上限 +30%）。",
      "「依能力升幅拍組招式↑」遊戲資料沒有倍率數字，依自己七項能力和要害率的提高階數合計，每階 +6.67%、最多 +120%。",
      "「上場時能力提升Ｇ１」和你沒時間了呀！的「能力２階段」是隨機一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。「對手灼傷傷害提升２」（灼傷持續傷害）引擎沒有對應機制，未模擬。被動「異常狀態妨害機率提升１」依「等級＋1」約定編成 ×２，提高所有寶可夢招式的異常和妨害追加效果，是推測。",
      "「對手畏縮時拍組招式↑５」「對手冰凍時威力提升２」「對手異常時威力提升３」「對手妨害狀態時威力↑５」依通用規則：階級 × 10%（+50%／+20%／+30%／+50%）。",
      "專屬幸運技能：這組只有塔潛能餅乾（itemId 540000000281，PotentialLot 707006，三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
