/* 竹蘭＆花岩怪 — 來源：brybry 遊戲資料表（trainerId 10091000002，2026-12-14 取得，首次推出 2025-04-10）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10091000002",
    "releaseDate": "2025-04-10",
    "name": "竹蘭＆花岩怪",
    "short": "竹蘭（花岩怪）",
    "mon": "花岩怪",
    "type": "ghost",
    "weak": "fairy",
    "role": "sprint",
    "exRole": "support",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "幽靈",
      "神奧",
      "冠軍",
      "漣漪鎮",
      "研究者"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "type": "ghost",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "神奧",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "冠軍",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "漣漪鎮",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "研究者",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        96,
        171,
        243,
        529,
        589,
        649,
        829
      ],
      "atk": [
        19,
        49,
        76,
        186,
        210,
        234,
        306
      ],
      "def": [
        18,
        42,
        63,
        151,
        171,
        191,
        251
      ],
      "spa": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        14,
        36,
        57,
        134,
        150,
        166,
        214
      ],
      "spe": [
        14,
        59,
        101,
        266,
        302,
        338,
        446
      ]
    },
    "moves": [
      {
        "id": 506,
        "name": "禍不單行",
        "desc": "當對手陷入異常狀態時，威力會變成２倍。",
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 38,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "powerIf": [
          {
            "cond": {
              "k": "targetAilment"
            },
            "mult": 2,
            "label": "對手陷入異常狀態"
          }
        ]
      },
      {
        "id": 261,
        "name": "鬼火",
        "desc": "讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn"
          }
        ]
      },
      {
        "id": 6120,
        "name": "邪惡靈魂暗影球",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。減少此招式的所有次數。減少的次數越多，威力就越大。有２０％的機率會降低對手的特防１階段。在１次的攻擊中剩餘次數減少１０８次時，會讓對手陷入畏縮、混亂和束縛狀態。",
        "group": "buddy",
        "type": "ghost",
        "cat": "spec",
        "power": 90,
        "acc": 0,
        "gauge": 2,
        "uses": 108,
        "target": "opp1",
        "requires": "ownMoveUsed",
        "requiresLabel": "自己使出１次招式時",
        "spendsAllUses": true,
        "powerByUsesSpent": 0.05,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.2
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "if": { "k": "usesLeft", "moveId": 6120, "n": 108 }
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "if": { "k": "usesLeft", "moveId": 6120, "n": 108 }
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap",
            "if": { "k": "usesLeft", "moveId": 6120, "n": 108 }
          }
        ],
        "notes": "攻擊必定會命中（Move 表 SureHit，命中率 0）。「減少此招式的所有次數」以 spendsAllUses 表示。「減少的次數越多，威力就越大」遊戲資料沒有倍率，照 PoMaTools：×(1 + 減少的次數 × 5%)，減少 108 次是 ×6.4（powerByUsesSpent）；減少的次數 = 出招前剩下的次數。「在１次的攻擊中剩餘次數減少１０８次時」= 出招前剩 108 次（onHit 在扣次數之前，所以用 usesLeft 108），讓命中的對手陷入畏縮、混亂和束縛。降低特防 20% 的追加效果依「有機率的追加效果」設定。"
      },
      {
        "id": 10916,
        "name": "還沒完喔！",
        "desc": "自己發動拍組招式所需的行動數會減少２次。提高自己的特攻４階段。讓我方全體拍組變成下次效果絕佳威力提升狀態。",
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
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "seNext",
            "who": "allies"
          }
        ],
        "notes": "「自己發動拍組招式所需的行動數減少２次」「提高自己的特攻４階段」用文字的字面對象（自己）；「讓我方全體拍組變成下次效果絕佳威力提升狀態」為我方全體。"
      }
    ],
    "sync": {
      "id": 117700,
      "name": "一百零八個靈魂共響之幽靈光線",
      "desc": "當對手陷入異常狀態時，威力會提高。",
      "group": "sync",
      "type": "ghost",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "targetAilment"
          },
          "mult": 2,
          "label": "對手陷入異常狀態"
        }
      ],
      "notes": "「當對手陷入異常狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）估算。"
    },
    "max": null,
    "passives": [
      {
        "id": 99024701,
        "name": "被封印的邪惡念想",
        "desc": "減輕自己受到效果絕佳之招式或效果絕佳之拍組招式攻擊時的傷害。當使出對象為自己或１隻寶可夢的寶可夢招式成功時，該招式的對象會變成全體。拍組招式的攻擊對象會變成全體。受到此被動技能效果影響的招式或拍組招式的攻擊，即使對象為複數，威力與追加效果的成功率也不會降低。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "targetsAllScope": "moveAndSync",
        "alwaysCritScope": "moveAndSync",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "notes": "子技能：被攻擊效果絕佳時寶可夢／拍組招式↓５ 13024105、寶可夢招式及拍組招式全體化 23012101（原本打單體的招式和拍組招式改打對手全體，威力不分攤；targetsAllScope: moveAndSync）、寶可夢招式及拍組招式擊中要害化 18051501（alwaysCritScope: moveAndSync）。「除了特定情況之外」的例外說明沒有寫，當作沒有例外。"
      },
      {
        "id": 99024801,
        "name": "雪上加霜，禍不單行",
        "desc": "當對手陷入異常狀態時，會讓自己的「禍不單行」的威力變成２倍。使出「禍不單行」成功時，會幫自己的同步招式的使用次數回復３２次。",
        "power": [
          {
            "scope": "move",
            "moveId": 506,
            "value": 1,
            "cond": {
              "k": "targetAilment"
            }
          }
        ],
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "moveId": 506,
            "do": [
              {
                "op": "restoreUse",
                "moveId": 6120,
                "n": 32
              }
            ]
          }
        ],
        "notes": "子技能：對手異常時禍不單行威力２倍 13083301（依 FORMAT.md 的做法，「威力變成２倍」放進加算區 value: 1，只作用在禍不單行；它和招式本身「對手陷入異常狀態時威力變成２倍」（powerIf ×2）是兩個獨立的效果，所以兩者同時成立時合計 ×4，這是對遊戲文字的字面解讀）、禍不單行後同步招式次數回復３２次 13062401（回復邪惡靈魂暗影球的使用次數，引擎裡該招式一次用掉所有次數，回復後才能再用）。"
      },
      {
        "id": 99024901,
        "name": "聚集的靈魂",
        "desc": "使出拍組招式後，會幫自己增加６條招式計量槽。使出拍組招式後，會幫自己的同步招式的使用次數回復５０次。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "gauge",
                "n": 6
              },
              {
                "op": "restoreUse",
                "moveId": 6120,
                "n": 50
              }
            ]
          }
        ],
        "notes": "子技能：拍組招式後招式計量槽增加６ 12020206、拍組招式後同步招式次數回復５０次９ 13062509（尾碼 9 視為 100%）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800100964,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100965,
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
        "cell": 1800100966,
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
        "cell": 1800100967,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100968,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100969,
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
        "cell": 1800100970,
        "x": 2,
        "y": -1,
        "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100971,
        "x": 3,
        "y": -1,
        "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100972,
        "x": 2,
        "y": 0,
        "z": -2,
        "name": "邪惡靈魂暗影球：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6120,
        "value": 2
      },
      {
        "cell": 1800100973,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "邪惡靈魂暗影球：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6120,
        "value": 2
      },
      {
        "cell": 1800100974,
        "x": 3,
        "y": 0,
        "z": -3,
        "name": "邪惡靈魂暗影球：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6120,
        "value": 2
      },
      {
        "cell": 1800100975,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "邪惡靈魂暗影球：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6120,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6120,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "尾碼 3 → 40% 機率計量槽 +1（說明寫明 40%），依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800100976,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "攻擊妨害狀態對手時ＨＰ回復9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014509,
          "notes": "對手陷入畏縮、混亂或束縛時使出招式攻擊成功會回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1800100977,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "對手妨害狀態時拍組招式提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014509,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "targetInterference"
            }
          ],
          "notes": "等級 9 → +90%（官方效果資料 16014509）；對手陷入畏縮、混亂或束縛時。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1800100978,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "對手妨害狀態時威力↑Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13081502,
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": "targetInterference"
            }
          ],
          "notes": "威力提升２ = 階級 2 × 10% = +20%（通用規則）；套用到我方全體的寶可夢招式（含同步招式），不含拍組招式；條件是攻擊對象陷入畏縮、混亂或束縛。"
        },
        "encoded": true,
        "desc": "當攻擊對象陷入畏縮、混亂或束縛狀態時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1800100979,
        "x": -2,
        "y": 1,
        "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100980,
        "x": -3,
        "y": 1,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100981,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "禍不單行：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 506,
        "value": 2
      },
      {
        "cell": 1800100982,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "禍不單行：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 506,
        "value": 2
      },
      {
        "cell": 1800100983,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "禍不單行：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 506,
        "value": 2
      },
      {
        "cell": 1800100984,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "禍不單行：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 506,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 506,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "尾碼 3 → 40% 機率計量槽 +1（說明寫明 40%），依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800100985,
        "x": -1,
        "y": -2,
        "z": 3,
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
        "cell": 1800100986,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "禍不單行：攻擊時同步招式次數回復３２次5",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 506,
        "effect": {
          "id": 13062605,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 506,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 6120,
                  "n": 32,
                  "chance": 0.6
                }
              ]
            }
          ],
          "notes": "60% 機率（文字寫明），依「有機率的追加效果」設定；回復的是同步招式（邪惡靈魂暗影球）的使用次數。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有６０％的機率會幫自己的同步招式的使用次數回復３２次。"
      },
      {
        "cell": 1800100987,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "上場時特攻提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18045102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1800100988,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100989,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100990,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100991,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100992,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "禍不單行：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 506,
        "value": 2
      },
      {
        "cell": 1800100993,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "禍不單行：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 506,
        "value": 2
      },
      {
        "cell": 1800100994,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "鬼火：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 261,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 261,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "尾碼 3 → 40% 機率計量槽 +1（說明寫明 40%），依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800100995,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "鬼火：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 261,
        "value": 10
      },
      {
        "cell": 1800100996,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "寶可夢使出變化招式時速度提升Ｇ9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18099309,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「在寶可夢使出變化招式時」依 afterMove cat status 編碼（寶可夢的變化招式只有鬼火；訓練家招式不算）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1800100997,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "鬼火：首次使出招式時特殊增強Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 261,
        "effect": {
          "id": 17082801,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 261,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格綁在鬼火上：鬼火首次使出時，我方全體下次特殊招式威力增強 +1 階。"
        },
        "encoded": true,
        "desc": "首次使出招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800100998,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "攻擊灼傷中的對手時特攻特防↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18119709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "burn"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "尾碼 9 視為 100%。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的特攻和特防１階段。"
      },
      {
        "cell": 1800100999,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800101000,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1800101001,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800101002,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800101003,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "邪惡靈魂暗影球：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6120,
        "value": 2
      },
      {
        "cell": 1800101004,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "邪惡靈魂暗影球：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6120,
        "value": 2
      },
      {
        "cell": 1800101005,
        "x": -1,
        "y": 4,
        "z": -3,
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
        "cell": 1800101006,
        "x": -2,
        "y": 5,
        "z": -3,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800101007,
        "x": -3,
        "y": 6,
        "z": -3,
        "name": "還沒完喔！：招式後附帶回復9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10916,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1800101008,
        "x": -1,
        "y": 5,
        "z": -4,
        "name": "特攻提升時威力提升3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13018403,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "spa"
              }
            }
          ],
          "notes": "等級 3 → +30%（官方效果資料 13018403）；只加寶可夢招式（含同步招式），條件是自己的特攻處於提高狀態。"
        },
        "encoded": true,
        "desc": "當自己的特攻提高時，會提高招式的威力。"
      },
      {
        "cell": 1800101009,
        "x": -2,
        "y": 6,
        "z": -4,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1800101010,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "一百零八個靈魂共響之 幽靈光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 117700,
        "value": 25
      },
      {
        "cell": 1800101011,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "一百零八個靈魂共響之 幽靈光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 117700,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "三選一的塔專用潛能餅乾（itemId 540000000550，PotentialLot 707007）。"
      },
      {
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "三選一的塔專用潛能餅乾（itemId 540000000550，PotentialLot 707007）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 衝刺型、EX體系 輔助型（PoMaTools trainer.role 4、exRole 2）。首次推出日期 2025-04-10 取自 PoMaTools 的 _startDate（1744264800000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "邪惡靈魂暗影球（同步招式）：一次使出會用掉剩餘的全部次數（spendsAllUses）；用掉越多威力越大，遊戲資料沒有倍率數字，照 PoMaTools ×(1 + 用掉的次數 × 5%)（powerByUsesSpent）；一次用掉 108 次時讓命中的對手陷入畏縮、混亂和束縛（onHit 的 usesLeft 108）；降低特防 20% 照編。詳見該招式備註。",
      "禍不單行：招式本身「當對手陷入異常狀態時，威力變成２倍」以 powerIf ×2 編碼（異常狀態＝燒傷、麻痺、中毒、劇毒、睡眠、冰凍，不含畏縮、混亂、束縛）；被動「雪上加霜，禍不單行」再加 +100%（加算區）。",
      "一百零八個靈魂共響之幽靈光線（拍組招式）「當對手陷入異常狀態時，威力會提高」遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）估算。石盤「對手妨害狀態時拍組招式提升９」（+90%）、「對手妨害狀態時威力↑Ｇ２」（+20%，我方全體的寶可夢招式）、「特攻提升時威力提升３」（+30%）依官方效果資料。",
      "石盤「攻擊灼傷中的對手時特攻特防↓９」「寶可夢使出變化招式時速度提升Ｇ９」的尾碼 9 視為 100%；「禍不單行：攻擊時同步招式次數回復３２次」寫明 60%，「邪惡靈魂暗影球／禍不單行／鬼火：招式後招式計量槽增加３」各 40%，依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "石盤未編碼的格子：攻擊妨害狀態對手時 HP 回復、還沒完喔！的附帶回復狀態只影響我方 HP。解除異常／妨害狀態、畏縮無效用引擎的 cureFirst／immune 表示。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得一種（三選一的塔專用潛能餅乾，PotentialLot 707007：招式後招式計量槽增加９、擊中要害時威力提升３、首次上場時＆首次拍組招式後計數加速１）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換；道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
