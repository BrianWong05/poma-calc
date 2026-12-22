/* N（2021週年慶）＆萊希拉姆 — 來源：brybry 遊戲資料表（trainerId 10089400000，2026-12-13 取得，首次推出 2021-08-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10089400000",
    "releaseDate": "2021-08-30",
    "name": "N（2021週年慶）＆萊希拉姆",
    "short": "N（2021週年慶）",
    "mon": "萊希拉姆",
    "type": "fire",
    "weak": "dragon",
    "role": "tech",
    "rarity": 5,
    "category": "master",
    "exRole": "strikeS",
    "tags": [
      "火",
      "合眾",
      "勁敵",
      "季節服裝",
      "不可思議的力量"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "type": "fire",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "合眾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "不可思議的力量",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        93,
        164,
        230,
        494,
        550,
        606,
        774
      ],
      "atk": [
        22,
        55,
        85,
        206,
        230,
        254,
        326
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
        22,
        55,
        85,
        206,
        230,
        254,
        326
      ],
      "spd": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        18,
        60,
        99,
        253,
        285,
        317,
        413
      ]
    },
    "moves": [
      {
        "id": 551,
        "name": "青焰",
        "desc": "有２０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 184,
        "acc": 85,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.2
          }
        ]
      },
      {
        "id": 19082,
        "name": "要害攻擊＋",
        "desc": "提高自己的擊中要害率２階段。",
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
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 568,
        "name": "戰吼",
        "desc": "降低對手的攻擊和特攻１階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1
          }
        ]
      },
      {
        "id": 10894,
        "name": "真正的愛！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的特攻３階段。提高自己的命中率１階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 83400,
      "name": "撼動世界的愛之青焰",
      "desc": "對手的能力降低得越多，威力就越大。",
      "group": "sync",
      "type": "fire",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "enemy",
      "notes": "依 Pasionavi，目標能力降幅合計每階 +120% ÷ 18，18 階達到 ×2.2。"
    },
    "max": null,
    "passives": [
      {
        "id": 28010401,
        "name": "合眾的先驅",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "合眾",
            "cap": 0.3
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 23010601,
        "name": "寶可夢招式全體化",
        "desc": "當使出對象為自己或１隻寶可夢的寶可夢招式成功時，該招式的對象會變成全體。受到此被動技能效果影響的招式，即使對象為複數，招式的威力與追加效果的成功率也不會降低。",
        "targetsAllScope": "move"
      },
      {
        "id": 99010501,
        "name": "傷害貫通攻擊",
        "desc": "攻擊時將會發揮下列所有效果。無視對手可減輕傷害的被動技能。無視對手可避免被攻擊擊中要害的被動技能。無視對手的挺住狀態。",
        "ignoreFoePassiveDR": true,
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR 表示：引擎裡對手的減傷被動只有道館夏伯第 3 輪起的「晴天時攻擊招式威力↓５」，這組拍組的寶可夢招式不受它影響。對手場地的減輕物理／特殊傷害是場地效果、不是被動，照算。對手避免被擊中要害的被動、挺住狀態引擎不模擬，這兩部分未編碼。"
      },
      {
        "id": 18046409,
        "name": "攻擊時特防下降９",
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1008940000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1008940001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1008940002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1008940003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1008940004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1008940005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008940006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1008940007,
        "x": 2, "y": 1, "z": -3,
        "energy": 5,
        "orbs": 60,
        "name": "青焰：命中率+10",
        "kind": "accuracy",
        "moveId": 551,
        "value": 10
      },
      {
        "cell": 1008940008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1008940009,
        "x": 3, "y": 1, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1008940010,
        "x": 2, "y": 2, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "青焰：威力+2",
        "kind": "power",
        "moveId": 551,
        "value": 2
      },
      {
        "cell": 1008940011,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "青焰：威力+2",
        "kind": "power",
        "moveId": 551,
        "value": 2
      },
      {
        "cell": 1008940012,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "青焰：威力+2",
        "kind": "power",
        "moveId": 551,
        "value": 2
      },
      {
        "cell": 1008940013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "青焰：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 551,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 551,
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
        "cell": 1008940014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1008940015,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "青焰：異常機率提升１",
        "kind": "passive",
        "moveId": 551,
        "effect": {
          "id": 22010101,
          "moveId": 551,
          "statusChanceMultiplier": 2,
          "statusFamily": "abnormal",
          "notes": "異常機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２，青焰的灼傷 20% 變 40%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1008940016,
        "x": 2, "y": 4, "z": -6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "青焰：招式後速度提升Ｇ１",
        "kind": "passive",
        "moveId": 551,
        "effect": {
          "id": 18044101,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 551,
              "requireHit": true,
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
        "desc": "招式成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1008940017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1008940018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1008940019,
        "x": -2, "y": 0, "z": 2,
        "energy": 7,
        "orbs": 84,
        "name": "真正的愛！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10894,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10894,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10894,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。傷藥、訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1008940020,
        "x": -3, "y": 0, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "青焰：威力+2",
        "kind": "power",
        "moveId": 551,
        "value": 2
      },
      {
        "cell": 1008940021,
        "x": -1, "y": -1, "z": 2,
        "energy": 9,
        "orbs": 108,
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
        "cell": 1008940022,
        "x": -2, "y": -1, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "青焰：威力+2",
        "kind": "power",
        "moveId": 551,
        "value": 2
      },
      {
        "cell": 1008940023,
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
        "cell": 1008940024,
        "x": -1, "y": -2, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15010301,
          "triggers": [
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
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1008940025,
        "x": -2, "y": -2, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "無傷上場時下次效果絕佳威力提升",
        "kind": "passive",
        "effect": {
          "id": 13015001,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ],
              "if": "unscathed"
            }
          ],
          "notes": "「HP 全滿的狀態上場時」引擎的 unscathed 條件（預設 HP 全滿）。"
        },
        "encoded": true,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1008940026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008940027,
        "x": 3, "y": -2, "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1008940028,
        "x": 2, "y": -2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1008940029,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1008940030,
        "x": 3, "y": -3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1008940031,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "要害攻擊＋：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。傷藥、訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1008940032,
        "x": 1, "y": -3, "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "依對手特攻降幅拍組招式威力↑",
        "kind": "passive",
        "effect": {
          "id": 16012801,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16012801），對手特攻 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1008940033,
        "x": 3, "y": -4, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "依對手攻擊降幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16011501,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011501），對手攻擊 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的攻擊降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1008940034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "必中化",
        "kind": "passive",
        "effect": {
          "id": 13030101,
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1008940035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1008940036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1008940037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1008940038,
        "x": -3, "y": 4, "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1008940039,
        "x": -2, "y": 4, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1008940040,
        "x": -3, "y": 5, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1008940041,
        "x": -1, "y": 4, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1008940042,
        "x": -2, "y": 5, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "戰吼：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 568,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 568,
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
        "cell": 1008940043,
        "x": -3, "y": 6, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
        "cell": 1008940044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "戰吼：寶可夢變化招式後特攻下降Ｇ４",
        "kind": "passive",
        "moveId": 568,
        "effect": {
          "id": 18095904,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 568,
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spa",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率降低對手全體拍組的特攻 1 階段。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出的變化招式成功時，有５０％的機率會降低對手全體拍組的特攻１階段。"
      },
      {
        "cell": 1008940045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "戰吼：寶可夢變化招式後攻擊下降Ｇ４",
        "kind": "passive",
        "moveId": 568,
        "effect": {
          "id": 18095804,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 568,
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率降低對手全體拍組的攻擊 1 階段。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出的變化招式成功時，有５０％的機率會降低對手全體拍組的攻擊１階段。"
      },
      {
        "cell": 1008940046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "撼動世界的愛之青焰：威力+25",
        "kind": "power",
        "moveId": 83400,
        "value": 25
      },
      {
        "cell": 1008940047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "撼動世界的愛之青焰：威力+25",
        "kind": "power",
        "moveId": 83400,
        "value": 25
      },
      {
        "cell": 1008940048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "首次訓練家招式後計數加速２",
        "kind": "passive",
        "effect": {
          "id": 15013602,
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1008940049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "青焰：命中時招式計量槽增加９",
        "kind": "passive",
        "moveId": 551,
        "effect": {
          "id": 12021909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 551,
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
        "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex18045103",
        "id": 18045103,
        "name": "上場時特攻提升３",
        "desc": "上場時，會提高自己的特攻３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 3
              }
            ]
          }
        ],
        "notes": "N（２０２１週年慶）專用潛能餅乾１（itemId 540000000109，PotentialLot 60125）。"
      },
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
        "notes": "塔專用潛能餅乾１（itemId 540000000320，PotentialLot 707006，三選一之一）。"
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。塔專用潛能餅乾１（itemId 540000000320，PotentialLot 707006，三選一之一）。"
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
                "n": 5,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000320，PotentialLot 707006，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 3、PoMaTools exRole 1（Trainer 表沒有 exRole 欄位）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role tech、exRole strikeS。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，ScoutPickup 把這組拍組列為精選的 6 個搜尋，includePairTypes 都只有 MasterFair 一種；首次推出日期 2021-08-30 取自 PoMaTools 的 _startDate（UTC）。",
      "這組是較早期的拍組：Trainer 表沒有超覺醒（TrainerSpecialAwaking 沒有資料），也沒有極巨化或其他型態，所以 saPassive、max 都是 null。",
      "「合眾的先驅」減輕我方全體受到招式攻擊時的傷害（含合眾標籤加成）只影響我方受傷，未模擬。",
      "「傷害貫通攻擊」用 ignoreFoePassiveDR：不受道館夏伯「晴天時攻擊招式威力↓５」影響；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。",
      "「寶可夢招式全體化」用 targetsAllScope: move：青焰、戰吼改打對手全體，威力和追加效果的成功率不減。",
      "「真正的愛！」讓我方場地變成招式計量槽加速狀態，編成 gaugeAccelField，並提高自己特攻３階段、命中率１階段。",
      "「解除異常狀態」「解除妨害狀態」以 cureFirst 表示（首次陷入時馬上解除）。",
      "石盤「招式後招式計量槽增加３」是 40％ 機率、「招式後招式次數回復２」是 30％ 機率、「寶可夢變化招式後特攻／攻擊下降Ｇ４」是 50％ 機率，青焰的灼傷 20% 也是機率效果，都依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤「異常機率提升１」依既有編碼把成功率倍率當作 階級＋１（×２），青焰的灼傷 20% 變 40%；遊戲資料沒有直接寫倍率，這是推測。",
      "石盤「效果絕佳時威力提升１」依通用規則 +10%。「依對手攻擊降幅拍組招式↑」「依對手特攻降幅拍組招式威力↑」依官方效果資料 16011501、16012801 逐階計算。",
      "專屬幸運技能：「上場時特攻提升３」為 N（２０２１週年慶）專用潛能餅乾１（itemId 540000000109，PotentialLot 60125）；「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」為塔專用潛能餅乾１（itemId 540000000320，PotentialLot 707006，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
