/* 明耀（學院）＆勇士雄鷹（洗翠的樣子） — 來源：brybry 遊戲資料表（trainerId 10290400000，2026-12-14 取得，首次推出 2025-03-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10290400000",
    "releaseDate": "2025-03-31",
    "name": "明耀（學院）＆勇士雄鷹（洗翠的樣子）",
    "short": "明耀（學院）",
    "mon": "勇士雄鷹（洗翠的樣子）",
    "type": "psychic",
    "weak": "ice",
    "role": "sprint",
    "rarity": 5,
    "category": "special",
    "exRole": "field",
    "tags": [
      "超能力",
      "神奧",
      "主角",
      "特別服裝",
      "帕希歐學院"
    ],
    "themeSkills": [
      {"tag": "超能力", "type": "psychic", "atk": 24, "spe": 24},
      {"tag": "神奧", "atk": 4, "spe": 7},
      {"tag": "主角", "atk": 4, "spe": 7},
      {"tag": "特別服裝", "atk": 5, "spe": 8},
      {"tag": "帕希歐學院", "atk": 5, "spe": 8}
    ],
    "stats": {
      "hp": [
        102,
        187,
        268,
        587,
        655,
        723,
        927
      ],
      "atk": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        15,
        36,
        54,
        131,
        147,
        163,
        211
      ],
      "spa": [
        22,
        74,
        122,
        320,
        360,
        400,
        520
      ],
      "spd": [
        15,
        36,
        54,
        131,
        147,
        163,
        211
      ],
      "spe": [
        12,
        57,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 60,
        "name": "幻象光線",
        "desc": "有１０％的機率會讓對手陷入混亂狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 48,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 182,
        "name": "守住",
        "desc": "讓自己變成下次傷害防禦狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "self",
        "notes": "「下次傷害防禦狀態」只影響我方受到的傷害，未模擬。"
      },
      {
        "id": 6116,
        "name": "青嵐之氣場之翼",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】自己的特攻未處於提高狀態時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。提高我方全體拍組的速度２階段。使出此招式攻擊且自己的「還要再更快！」的剩餘次數為１以上時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "psychic",
        "cat": "spec",
        "power": 200,
        "acc": 0,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "alwaysCrit": true,
        "requiresRaisedStat": "spa",
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 1,
            "if": {
              "k": "hasUse",
              "moveId": 12904
            }
          }
        ],
        "notes": "開放條件「自己的特攻處於提高狀態」用 requiresRaisedStat（特攻階段大於 0 才開放）；Move 標籤 SureHit：攻擊必定命中（引擎本來就當作命中）。「除了特定情況之外，只要攻擊命中就必定會擊中要害」用 alwaysCrit 表示（對手有擊中要害無效被動時除外，未模擬）。「還要再更快！」剩餘次數為 1 以上時才提高下次特殊招式威力增強，用 hasUse 判斷。"
      },
      {
        "id": 12904,
        "name": "還要再更快！",
        "desc": "讓自己變成下次效果絕佳威力提升狀態。讓自己變成下次計量槽消耗０狀態。自己的速度提高得越多，自己發動拍組招式所需的行動數就減少得越多。最多可減少３次。自己的速度提高得越多，自己的下次特殊招式威力增強就提高得越多。最多可提高３階段。",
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
            "op": "seNext",
            "who": "self"
          },
          {
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "syncCd",
            "scale": "spe",
            "table": [0, 1, 1, 2, 2, 3, 3],
            "sign": -1
          },
          {
            "op": "upNext",
            "cat": "spec",
            "who": "self",
            "scale": "spe",
            "table": [0, 1, 1, 2, 2, 3, 3],
            "sign": 1
          }
        ],
        "notes": "「速度提高得越多，發動拍組招式所需的行動數減少得越多（最多 3 次）」「速度提高得越多，下次特殊招式威力增強提高得越多（最多 3 階段）」照 PasioNavi 的分段表（scale spe + table）：速度 +1～+6 依序 1、1、2、2、3、3。"
      }
    ],
    "sync": {
      "id": 117300,
      "name": "飛天上學之超能力光線",
      "desc": "自己的特攻提高得越多，威力就越大。",
      "group": "sync",
      "type": "psychic",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spa",
      "notes": "「自己的特攻提高得越多，威力就越大」遊戲資料沒有倍率數字，引擎的 powerByStatStage 依既有估算（每階 +16.7%，上限 ×2），是推測。"
    },
    "max": null,
    "passives": [
      {
        "id": 99024001,
        "name": "滿天星的成績",
        "desc": "上場時，會提高自己的特攻４階段。上場時，會提高自己的擊中要害率３階段。上場時，會提高自己的下次拍組招式威力增強４階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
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
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 4
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：18045104 上場時特攻提升４、18041903 上場時擊中要害率提升３、17074104 上場時拍組招式增強４。"
      },
      {
        "id": 17080509,
        "name": "訓練家招式次數為０時攻擊時下次不消耗計量槽9",
        "desc": "當自己的訓練家招式的使用次數為０且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "usesLeft",
              "moveId": 12904,
              "n": 0
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "訓練家招式「還要再更快！」只有 1 次，用完（剩餘次數 0）後才發動；用 usesLeft（n = 0）判斷。"
      },
      {
        "id": 17080609,
        "name": "訓練家招式次數為０時攻擊時賦予特殊增強(２)9",
        "desc": "當自己的訓練家招式的使用次數為０且使出招式攻擊成功時，會提高自己的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "usesLeft",
              "moveId": 12904,
              "n": 0
            },
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "訓練家招式「還要再更快！」用完（剩餘次數 0）後才發動；用 usesLeft（n = 0）判斷。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800100820,
        "x": -1, "y": 1, "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100821,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100822,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100823,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100824,
        "x": 1, "y": 0, "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100825,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100826,
        "x": 2, "y": -1, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100827,
        "x": 3, "y": -1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100828,
        "x": 2, "y": 0, "z": -2,
        "name": "幻象光線：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 60,
        "value": 4
      },
      {
        "cell": 1800100829,
        "x": 1, "y": 1, "z": -2,
        "name": "幻象光線：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 60,
        "value": 4
      },
      {
        "cell": 1800100830,
        "x": 3, "y": 0, "z": -3,
        "name": "幻象光線：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 60,
        "value": 4
      },
      {
        "cell": 1800100831,
        "x": 2, "y": 1, "z": -3,
        "name": "幻象光線：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 60,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 60,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800100832,
        "x": 1, "y": 2, "z": -3,
        "name": "上場時拍組招式增強2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17074102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "sync",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的下次拍組招式威力增強２階段。"
      },
      {
        "cell": 1800100833,
        "x": 3, "y": 1, "z": -4,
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
        "cell": 1800100834,
        "x": 2, "y": 2, "z": -4,
        "name": "訓練家招式次數為０時攻擊時能力２↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18121209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "usesLeft",
                "moveId": 12904,
                "n": 0
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當自己的訓練家招式的使用次數為０且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。"
      },
      {
        "cell": 1800100835,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100836,
        "x": -3, "y": 1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100837,
        "x": -2, "y": 0, "z": 2,
        "name": "青嵐之氣場之翼：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6116,
        "value": 3
      },
      {
        "cell": 1800100838,
        "x": -1, "y": -1, "z": 2,
        "name": "青嵐之氣場之翼：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6116,
        "value": 3
      },
      {
        "cell": 1800100839,
        "x": -3, "y": 0, "z": 3,
        "name": "青嵐之氣場之翼：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6116,
        "value": 3
      },
      {
        "cell": 1800100840,
        "x": -2, "y": -1, "z": 3,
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
        "cell": 1800100841,
        "x": -1, "y": -2, "z": 3,
        "name": "攻擊時速度下降9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18049709,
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
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1800100842,
        "x": -3, "y": -1, "z": 4,
        "name": "訓練家招式次數為１以上時攻擊時特防↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18121109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "hasUse",
                "moveId": 12904
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「訓練家招式次數為 1 以上」用 hasUse 判斷（還要再更快！只有 1 次）。"
        },
        "encoded": true,
        "desc": "當自己的訓練家招式的使用次數為１次以上且使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1800100843,
        "x": -2, "y": -2, "z": 4,
        "name": "上場時速度提升Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18090302,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的速度２階段。"
      },
      {
        "cell": 1800100844,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100845,
        "x": 2, "y": -3, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100846,
        "x": 3, "y": -4, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100847,
        "x": 1, "y": -3, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100848,
        "x": 2, "y": -4, "z": 2,
        "name": "青嵐之氣場之翼：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6116,
        "value": 3
      },
      {
        "cell": 1800100849,
        "x": 3, "y": -5, "z": 2,
        "name": "青嵐之氣場之翼：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6116,
        "value": 3
      },
      {
        "cell": 1800100850,
        "x": 1, "y": -4, "z": 3,
        "name": "青嵐之氣場之翼：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6116,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6116,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800100851,
        "x": 2, "y": -5, "z": 3,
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
        "cell": 1800100852,
        "x": 3, "y": -6, "z": 3,
        "name": "守住：招式後附帶回復9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1800100853,
        "x": 1, "y": -5, "z": 4,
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
              "cap": 1,
              "value": 0
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅拍組招式↑」既有的編碼：每提高 1 階速度，拍組招式威力 +16.7%，最多 +100%（速度 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1800100854,
        "x": 2, "y": -6, "z": 4,
        "name": "守住：招式後下次不消耗計量槽Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 17082709,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "freeNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1800100855,
        "x": -1, "y": 2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100856,
        "x": -2, "y": 3, "z": -1,
        "name": "命中率下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020601,
          "statImmune": [
            "acc"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "命中率不會降低。"
      },
      {
        "cell": 1800100857,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100858,
        "x": -1, "y": 3, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100859,
        "x": -2, "y": 4, "z": -2,
        "name": "幻象光線：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 60,
        "value": 4
      },
      {
        "cell": 1800100860,
        "x": -3, "y": 5, "z": -2,
        "name": "幻象光線：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 60,
        "value": 4
      },
      {
        "cell": 1800100861,
        "x": -1, "y": 4, "z": -3,
        "name": "幻象光線：妨害機率提升９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 60,
        "effect": {
          "id": 22010209,
          "moveId": 60,
          "statusChanceMultiplier": 10,
          "statusFamily": "interference",
          "notes": "妨害機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０，幻象光線的混亂 10% 變 100%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800100862,
        "x": -2, "y": 5, "z": -3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1800100863,
        "x": -3, "y": 6, "z": -3,
        "name": "還要再更快！：訓練家出招後場地招式計量槽加速9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12904,
        "effect": {
          "id": 19029509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12904,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1800100864,
        "x": -1, "y": 5, "z": -4,
        "name": "對手混亂時寶可夢招式及拍組招式↑3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13017003,
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.3,
              "cond": "targetConfused"
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字），套用在寶可夢招式和拍組招式。"
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。當對手陷入混亂狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1800100865,
        "x": -2, "y": 6, "z": -4,
        "name": "攻擊混亂中的對手時命中↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18121309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": "targetConfused",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會降低對手的命中率１階段。"
      },
      {
        "cell": 1800100866,
        "x": 0, "y": 3, "z": -3,
        "name": "飛天上學之超能力光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 117300,
        "value": 25
      },
      {
        "cell": 1800100867,
        "x": 0, "y": -3, "z": 3,
        "name": "飛天上學之超能力光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 117300,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加9",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
      },
      {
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
        "key": "arcLucky13010603"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速1",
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
        "key": "arcLucky15014501"
      },
      {
        "id": 17049301,
        "name": "上場時賦予特殊增強Ｇ1",
        "desc": "上場時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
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
        "key": "arcLucky17049301"
      }
    ],
    "notes": [
      "寶可夢形態：MonsterBase.formId 40004（monster_form「洗翠的樣子」），名稱寫進 name 和 mon；這組拍組在遊戲資料裡沒有形態切換（formPassiveId 0、Monster 招式替換欄位皆為 −1）。",
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10290400000.json）核對：體系 sprint、EX 體系 field、★5、格子 48 格；PoMaTools 標記有 EX 立繪（hasEX），EX 立繪只記在這裡。首次推出日期核對 PoMaTools 的 _startDate（1743400800000 = 2025-03-31T06:00:00Z）。",
      "遊戲資料沒有這組的超覺醒被動、超級進化或極巨化招式。守住在 Move 表是 Pokémon 招式（u3 = 1、消耗計量槽 2），維持 group move；「下次傷害防禦狀態」只影響我方受傷，未模擬。",
      "「青嵐之氣場之翼」開放條件「自己的特攻處於提高狀態」、封印條件「未處於提高狀態」編碼為 requiresRaisedStat: spa；「只要攻擊命中就必定會擊中要害」用 alwaysCrit。拍組招式「飛天上學之超能力光線」的威力依特攻提升幅度，用 powerByStatStage 依既有估算（每階 +16.7%，上限 ×2），遊戲資料沒有倍率數字，是推測。",
      "「還要再更快！」的減拍和下次特殊增強照 PasioNavi 的分段表（速度 +1～+6 依序 1、1、2、2、3、3）；下次效果絕佳威力提升、下次計量槽消耗 ０ 照文字編碼。",
      "被動「訓練家招式次數為０時攻擊時…」用 usesLeft（n = 0，還要再更快！用完才成立）；「訓練家招式次數為１以上」用 hasUse。石盤「訓練家招式次數為０時攻擊時能力２↓９」是隨機選一種能力降低，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "石盤「妨害機率提升９」（幻象光線）：依先例倍率 ＝ 階級＋１（×１０），遊戲資料沒有直接寫倍率，這是估算（混亂 10% 變 100%）。幻象光線的混亂和石盤的招式次數／計量槽機率類效果依「有機率的追加效果」設定（預設當作沒發生）。",
      "「對手混亂時寶可夢招式及拍組招式↑３」的 +30% 依通用規則階級 × 10%；「依速度升幅拍組招式↑」每階 16.7%、上限 100% 沿用其他拍組檔的寫法；兩者遊戲資料都沒有直接給數字，是估算。「攻擊混亂中的對手時命中↓９」編碼為每次命中混亂的對手降低命中 1 階。",
      "石盤未編碼：「招式後附帶回復９」是持續回復 HP，不影響輸出；其餘（解除異常狀態、解除妨害狀態、命中率下降無效、攻擊時速度下降９、上場時速度提升Ｇ２ 等）已編碼。",
      "專屬幸運技能：「招式後招式計量槽增加９」「擊中要害時威力提升３」「首次上場時＆首次拍組招式後計數加速１」（PotentialItem 540000000547，PotentialLot 707007，三選一）；「上場時賦予特殊增強Ｇ１」（PotentialItem 540000000665，PotentialLot 805007，單一選項）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
