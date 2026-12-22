/* 鬥子＆龍捲雲（化身形態） — 來源：brybry 遊戲資料表（trainerId 10004000001，2026-12-14 取得，首次推出 2025-09-05）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10004000001",
    "releaseDate": "2025-09-05",
    "name": "鬥子＆龍捲雲（化身形態）",
    "short": "鬥子（龍捲雲）",
    "mon": "龍捲雲（化身形態）",
    "type": "flying",
    "weak": "ice",
    "role": "field",
    "exRole": "support",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "飛行",
      "合眾",
      "主角",
      "合眾的冒險",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "合眾",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "主角",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "合眾的冒險",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "鬥志昂揚",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        96,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        10,
        60,
        108,
        295,
        335,
        375,
        495
      ],
      "def": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spa": [
        17,
        69,
        117,
        315,
        355,
        395,
        515
      ],
      "spd": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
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
        "id": 846,
        "name": "枯葉風暴",
        "desc": "當天氣為下雨時，攻擊必定會命中。有３０％的機率會降低對手的速度１階段。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 179,
        "acc": 80,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "sureHitIf": "rain",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1,
            "chance": 0.3
          }
        ],
        "notes": "「當天氣為下雨時，攻擊必定會命中」以 sureHitIf 表示；30% 的速度降低依「有機率的追加效果」設定決定當作沒發生（預設）或發生。"
      },
      {
        "id": 19160,
        "name": "絕佳強化",
        "desc": "讓我方變成下次效果絕佳威力提升狀態。",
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
            "op": "seNext",
            "who": "allyTarget"
          }
        ]
      },
      {
        "id": 6148,
        "name": "枯葉風暴・嚴冬",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】自己的特攻未處於提高狀態時當天氣為下雨時，攻擊必定會命中。降低對手的速度３階段。讓對手陷入混亂狀態。即使對象為複數，招式的威力也不會降低。讓我方場地變成要害防禦狀態。",
        "group": "buddy",
        "type": "flying",
        "cat": "spec",
        "power": 250,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "noSpread": true,
        "sureHitIf": "rain",
        "requiresRaisedStat": "spa",
        "onUse": [
          {
            "op": "guardField",
            "kind": "crit"
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -3
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion"
          }
        ],
        "notes": "開放條件「自己的特攻處於提高狀態時」、封印條件「自己的特攻未處於提高狀態時」以 requiresRaisedStat: spa 表示（特攻階段大於 0 才能使用）。「當天氣為下雨時，攻擊必定會命中」以 sureHitIf 表示。「讓我方場地變成要害防禦狀態」放在 onUse，沒打中也會設定（判斷，見 FORMAT.md 的 reductionField）。"
      },
      {
        "id": 10048,
        "name": "把你吹飛！",
        "desc": "提高我方的特攻４階段。提高我方的擊中要害率３階段。讓我方變成下次計量槽消耗０狀態。提高我方的下次特殊招式威力增強２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "freeNext",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "who": "allyTarget",
            "cat": "spec",
            "n": 2
          }
        ],
        "notes": "目標是我方單體：以 allyTarget 表示（特攻＋４、擊中要害率＋３、下次計量槽消耗０、下次特殊招式威力增強＋２）。"
      }
    ],
    "sync": {
      "id": 121900,
      "name": "不亞於雷鳴的暴風之飛行光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "flying",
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
        "id": 99031101,
        "name": "對戰愛好者掀起的旋風",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。首次使出招式攻擊成功時，會將領域變成ＥＸ藍天領域。（ＥＸ藍天領域會提高飛行屬性的攻擊的威力。）",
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
          },
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "zone",
                "type": "flying",
                "ex": true
              }
            ]
          }
        ]
      },
      {
        "id": 99031401,
        "name": "更迭季節的化身",
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的特防１階段。使出招式攻擊成功時，會降低對手的特防１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 12021909,
        "name": "命中時招式計量槽增加9",
        "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。",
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000400100,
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
        "cell": 1000400101,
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
        "cell": 1000400102,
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
        "cell": 1000400103,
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
        "cell": 1000400104,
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
        "cell": 1000400105,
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
        "cell": 1000400106,
        "x": 2,
        "y": -1,
        "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000400107,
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
        "cell": 1000400108,
        "x": 2,
        "y": 0,
        "z": -2,
        "name": "枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 846,
        "value": 2
      },
      {
        "cell": 1000400109,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 846,
        "value": 2
      },
      {
        "cell": 1000400110,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1000400111,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "枯葉風暴：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 846,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 846,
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
        "cell": 1000400112,
        "x": 3,
        "y": 0,
        "z": -3,
        "name": "枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 846,
        "value": 2
      },
      {
        "cell": 1000400113,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "攻擊時速度提升Ｇ9",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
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
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1000400114,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "依特攻升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13014901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13014901）：自己的特攻每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1000400115,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000400116,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000400117,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000400118,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "特攻下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1000400119,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "枯葉風暴・嚴冬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6148,
        "value": 2
      },
      {
        "cell": 1000400120,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "枯葉風暴・嚴冬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6148,
        "value": 2
      },
      {
        "cell": 1000400121,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "枯葉風暴・嚴冬：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6148,
        "value": 2
      },
      {
        "cell": 1000400122,
        "x": -2,
        "y": -3,
        "z": 5,
        "name": "藍天領域時攻擊招式威力↓2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13021102,
          "notes": "當領域為藍天領域時減輕受到招式攻擊的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為藍天領域時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1000400123,
        "x": -1,
        "y": -4,
        "z": 5,
        "name": "藍天領域時招式計量槽加速2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011002,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "flying"
              }
            }
          ],
          "notes": "藍天領域時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當領域為藍天領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1000400124,
        "x": -3,
        "y": -3,
        "z": 6,
        "name": "藍天領域時間延長3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19027003,
          "extends": [
            {
              "field": "zone",
              "key": "flying",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成藍天領域的瞬間在場上時，會延長藍天領域的持續時間。"
      },
      {
        "cell": 1000400125,
        "x": -2,
        "y": -4,
        "z": 6,
        "name": "必中化",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13030101,
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1000400126,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000400127,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000400128,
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
        "cell": 1000400129,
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
        "cell": 1000400130,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "枯葉風暴・嚴冬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6148,
        "value": 2
      },
      {
        "cell": 1000400131,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "枯葉風暴・嚴冬：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 6148,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6148,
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
        "cell": 1000400132,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "枯葉風暴・嚴冬：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6148,
        "value": 2
      },
      {
        "cell": 1000400133,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "絕佳強化：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19160,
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
        "cell": 1000400134,
        "x": 1,
        "y": -5,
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
        "cell": 1000400135,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "首次拍組招式後賦予特殊增強Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17069102,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1000400136,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "依對手速度降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011301,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011301），對手速度 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1000400137,
        "x": -2,
        "y": 1,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000400138,
        "x": -3,
        "y": 2,
        "z": 1,
        "name": "枯葉風暴：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveId": 846,
        "kind": "accuracy",
        "value": 10
      },
      {
        "cell": 1000400139,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 846,
        "value": 2
      },
      {
        "cell": 1000400140,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "枯葉風暴：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 846,
        "value": 2
      },
      {
        "cell": 1000400141,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "枯葉風暴：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "moveId": 846,
        "kind": "accuracy",
        "value": 10
      },
      {
        "cell": 1000400142,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "枯葉風暴：下降機率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 846,
        "effect": {
          "id": 22010301,
          "statDropChanceMultiplier": 2,
          "notes": "下降機率提升１：依官方效果資料 22010301，成功率變成 2 倍。只提高枯葉風暴本身的追加效果：枯葉風暴的速度−1 30% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1000400143,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "把你吹飛！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10048,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10048,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10048,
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
        "cell": 1000400144,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "上場時特攻提升２",
        "energy": 9,
        "orbs": 108,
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
        "cell": 1000400145,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "異常無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17011701,
          "immune": [
            "paralysis",
            "poison",
            "toxic",
            "burn",
            "sleep",
            "freeze"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入異常狀態。"
      },
      {
        "cell": 1000400146,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "不亞於雷鳴的暴風之 飛行光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 121900,
        "value": 25
      },
      {
        "cell": 1000400147,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "不亞於雷鳴的暴風之 飛行光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 121900,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12012502",
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 542000000008，PotentialLot 707008，三選一之一）。「只有在天氣、場地或領域變化時」依官方日文「変化しているときだけ」指場上有天氣、場地或領域的期間（anyField）。"
      },
      {
        "key": "ex16030702",
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 542000000008，PotentialLot 707008，三選一之一）。等級 2 → 我方全體拍組招式威力 +20%（官方效果資料 16030702）；「只有在天氣、場地或領域變化時」依官方日文「変化しているときだけ」指場上有天氣、場地或領域的期間（anyField）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 場地型、EX體系 輔助型（PoMaTools meta.role 5、exRole 2）。首次推出日期 2025-09-05 取自 PoMaTools 的 _startDate（1757052000000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "形態：Monster 的 MonsterBase 形態 50003（化身形態）；MonsterVariation 沒有這隻的形態變化資料，formPassiveId 為 0，引擎只有起始形態可編碼。",
      "「把你吹飛！」的目標是我方單體（AllySingle），各效果的對象依官方文本「我方」編成 allyTarget。「絕佳強化」是 Move.user 為 Pokemon、u3＝2 的道具（group item）。",
      "「枯葉風暴・嚴冬」的開放條件「自己的特攻處於提高狀態時」以 requiresRaisedStat 表示。",
      "被動「對戰愛好者掀起的旋風」的「首次使出招式攻擊成功時變成ＥＸ藍天領域」編為 afterAttackHit first 設定 flying 的 EX 領域（EX 領域 ×3 的威力加成由引擎決定）。「命中時招式計量槽增加９」依引擎既有慣例編為 afterAttackHit 計量槽 +1。",
      "「依特攻升幅威力提升」依官方效果資料 13014901，招式每階 +5%、最多 +30%。「依對手速度降幅拍組招式↑」依官方效果資料 16011301 逐階計算。",
      "「枯葉風暴：下降機率提升１」依官方效果資料編成 ×２（枯葉風暴降低速度 30% → 60%）。",
      "石盤未編碼的格子：藍天領域時攻擊招式威力↓（只影響我方受到的傷害）；「解除妨害狀態」「異常無效」用引擎的 cureFirst／immune 表示；「招式後招式計量槽增加３」各 40%、「招式後招式次數回復２」30%，依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得一種（三選一的塔專用潛能餅乾，itemId 542000000008，PotentialLot 707008：天氣場地領域變化時計量槽加速２／擊中要害時威力提升３／天氣場地領域變化時拍組招式↑Ｇ２）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
