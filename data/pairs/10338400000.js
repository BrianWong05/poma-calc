/* 沙儷（學院）＆貓頭夜鷹 — 來源：brybry 遊戲資料表（trainerId 10338400000，2026-12-14 取得，首次推出 2026-04-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10338400000",
    "releaseDate": "2026-04-14",
    "name": "沙儷（學院）＆貓頭夜鷹",
    "short": "沙儷（學院）",
    "mon": "貓頭夜鷹",
    "type": "flying",
    "weak": "rock",
    "role": "sprint",
    "rarity": 5,
    "category": "special",
    "exRole": "support",
    "tags": [
      "飛行",
      "帕底亞",
      "特別服裝",
      "表演家",
      "帕希歐學院"
    ],
    "themeSkills": [
      {"tag": "飛行", "type": "flying", "atk": 24, "spe": 24},
      {"tag": "帕底亞", "atk": 4, "spe": 7},
      {"tag": "特別服裝", "atk": 5, "spe": 8},
      {"tag": "表演家", "atk": 5, "spe": 8},
      {"tag": "帕希歐學院", "atk": 5, "spe": 8}
    ],
    "stats": {
      "hp": [116, 191, 263, 549, 609, 669, 849],
      "atk": [10, 68, 122, 342, 390, 438, 582],
      "def": [6, 29, 50, 138, 154, 170, 218],
      "spa": [10, 68, 122, 342, 390, 438, 582],
      "spd": [16, 40, 61, 149, 169, 189, 249],
      "spe": [16, 66, 114, 301, 341, 381, 501]
    },
    "moves": [
      {
        "id": 332,
        "name": "燕返",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "flying",
        "cat": "phys",
        "power": 45,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "notes": "Move 標籤 SureHit：攻擊必定會命中（引擎本來就當作命中）。"
      },
      {
        "id": 8224,
        "name": "帕底亞的熱情",
        "desc": "提高我方全體拍組的下次物理招式威力增強１階段。讓我方場地變成帕底亞鬥陣（物理）。帕底亞鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "move",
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
            "cat": "phys",
            "n": 1
          },
          {
            "op": "circle",
            "key": "paldea_phys",
            "name": "帕底亞鬥陣（物理）",
            "cat": "phys",
            "tag": "帕底亞"
          }
        ],
        "notes": "帕底亞鬥陣（物理）的「減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依帕底亞標籤數量計算（基本 10%，我方每有 1 對帕底亞標籤拍組再 +10%，最多 40%）。"
      },
      {
        "id": 6189,
        "name": "意念頭錘・慧眼",
        "desc": "【開放條件】我方場地變成任一鬥陣時【封印條件】我方場地的所有鬥陣都被解除時攻擊必定會命中。讓對手陷入畏縮狀態。提高自己的下次拍組招式威力增強５階段。",
        "group": "buddy",
        "type": "psychic",
        "cat": "phys",
        "power": 300,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "requires": "anyCircle",
        "requiresLabel": "我方場地變成任一鬥陣時",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch"
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "sync",
            "n": 5
          }
        ],
        "notes": "Move 標籤 SureHit：攻擊必定會命中（引擎本來就當作命中）。開放條件「我方場地變成任一鬥陣時」、封印條件「我方場地的所有鬥陣都被解除時」：引擎在使用當下檢查我方場地有沒有鬥陣（anyCircle）。"
      },
      {
        "id": 13384,
        "name": "厲害吧！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊３階段。提高自己的擊中要害率２階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 125800,
      "name": "擷下精彩瞬間之飛行衝擊",
      "desc": "自己的攻擊提高得越多，威力就越大。",
      "group": "sync",
      "type": "flying",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "atk",
      "notes": "「自己的攻擊提高得越多，威力就越大」遊戲資料沒有倍率數字，引擎的 powerByStatStage 依既有估算（每階 +16.7%，上限 ×2），是推測。"
    },
    "max": null,
    "passives": [
      {
        "id": 99040901,
        "name": "閃光燈要閃囉！",
        "desc": "使出招式攻擊成功時，會降低對手的防禦和速度２階段。使出招式攻擊成功時，有３０％的機率會讓對手陷入畏縮狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -2
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spe",
                "n": -2
              },
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "flinch",
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：18100509 攻擊時防禦下降２階段9（100%）、18102909 攻擊時速度下降２階段9（100%）、17041302 攻擊時賦予畏縮２（30%，依「有機率的追加效果」設定，預設當作沒發生）。"
      },
      {
        "id": 99041001,
        "name": "調高快門速度！",
        "desc": "當自己將我方場地變成任一鬥陣時，會讓發動拍組招式所需的行動數減少１次。我方場地變成帕底亞鬥陣（物理）的瞬間在場上時，會延長帕底亞鬥陣（物理）的持續時間。當自己將我方場地變成任一鬥陣時，會提高我方全體拍組的速度２階段。",
        "triggers": [
          {
            "on": "selfSetCircle",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 2
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "circle",
            "key": "paldea_phys",
            "sec": 30
          }
        ],
        "notes": "PassiveSkillChild：15015901 自身引發鬥陣時計數加速１、18127909 自身引發鬥陣時速度２↑Ｇ9、19064903 帕底亞鬥陣（物理）時間延長３（等級 3 → 延長 30 秒）。「自己將我方場地變成任一鬥陣時」用 selfSetCircle（不限鬥陣種類）。"
      },
      {
        "id": 13085303,
        "name": "首次使出拍組招式時威力４倍",
        "desc": "首次使出拍組招式時，會讓拍組招式的威力變成４倍。",
        "power": [
          {
            "scope": "sync",
            "value": 3,
            "cond": "firstUse"
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1033840000,
        "x": -1,
        "y": 1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1033840001,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1033840002,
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
        "cell": 1033840003,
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
        "cell": 1033840004,
        "x": 1,
        "y": 0,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1033840005,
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
        "cell": 1033840006,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1033840007,
        "x": 3,
        "y": -1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1033840008,
        "x": 2,
        "y": 0,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "燕返：威力+4",
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1033840009,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "燕返：威力+4",
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1033840010,
        "x": 3,
        "y": 0,
        "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "燕返：威力+4",
        "moveLevel": 2,
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1033840011,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "name": "燕返：招式後招式計量槽增加3",
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 332,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 332,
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
        "cell": 1033840012,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "name": "解除異常狀態",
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
        "cell": 1033840013,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 8,
        "orbs": 96,
        "name": "擷下精彩瞬間之飛行衝擊：威力+50",
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125800,
        "value": 50
      },
      {
        "cell": 1033840014,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "name": "首次攻擊時變成藍天領域",
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19067901,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "flying",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成藍天領域。（藍天領域會提高飛行屬性的攻擊的威力。）"
      },
      {
        "cell": 1033840015,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1033840016,
        "x": -3,
        "y": 1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1033840017,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "意念頭錘・慧眼：威力+2",
        "kind": "power",
        "moveId": 6189,
        "value": 2
      },
      {
        "cell": 1033840018,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "意念頭錘・慧眼：威力+2",
        "kind": "power",
        "moveId": 6189,
        "value": 2
      },
      {
        "cell": 1033840019,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "意念頭錘・慧眼：威力+2",
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6189,
        "value": 2
      },
      {
        "cell": 1033840020,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "name": "意念頭錘・慧眼：招式後招式計量槽增加3",
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6189,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6189,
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
        "cell": 1033840021,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "name": "解除妨害狀態",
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
        "cell": 1033840022,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 8,
        "orbs": 96,
        "name": "擷下精彩瞬間之飛行衝擊：威力+50",
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125800,
        "value": 50
      },
      {
        "cell": 1033840023,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "name": "首次拍組招式後物理增強Ｇ2",
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17072402,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1033840024,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1033840025,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1033840026,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1033840027,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1033840028,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "意念頭錘・慧眼：威力+2",
        "kind": "power",
        "moveId": 6189,
        "value": 2
      },
      {
        "cell": 1033840029,
        "x": 3,
        "y": -5,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "意念頭錘・慧眼：威力+2",
        "kind": "power",
        "moveId": 6189,
        "value": 2
      },
      {
        "cell": 1033840030,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 4,
        "orbs": 48,
        "name": "攻擊+10",
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1033840031,
        "x": 2,
        "y": -5,
        "z": 3,
        "energy": 9,
        "orbs": 108,
        "name": "鬥陣時招式計量槽加速2",
        "moveLevel": 2,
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
        "cell": 1033840032,
        "x": 3,
        "y": -6,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "name": "厲害吧！：招式後招式次數回復2",
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13384,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13384,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13384,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1033840033,
        "x": 1,
        "y": -5,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "name": "厲害吧！：首次招式後計數加速2",
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 13384,
        "effect": {
          "id": 15012402,
          "triggers": [
            {
              "on": "afterTrainer",
              "firstMoveUse": true,
              "moveId": 13384,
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
        "desc": "首次招式成功時，會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1033840034,
        "x": 2,
        "y": -6,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "name": "帕底亞鬥陣（物理）時威力↑Ｇ2",
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16031802,
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "circle",
                "key": "paldea_phys"
              }
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件是我方場地為帕底亞鬥陣（物理），套用在我方全體的寶可夢招式。"
        },
        "encoded": true,
        "desc": "當我方場地為帕底亞鬥陣（物理）時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1033840035,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1033840036,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "睡眠無效",
        "kind": "passive",
        "effect": {
          "id": 17010601,
          "immune": [
            "sleep"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入睡眠狀態。"
      },
      {
        "cell": 1033840037,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1033840038,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1033840039,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "燕返：威力+4",
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1033840040,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "燕返：威力+4",
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1033840041,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "name": "燕返：攻擊時速度下降9",
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 332,
        "effect": {
          "id": 18049709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 332,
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
        "cell": 1033840042,
        "x": -2,
        "y": 5,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "name": "上場時速度提升２",
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18041802,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的速度２階段。"
      },
      {
        "cell": 1033840043,
        "x": -3,
        "y": 6,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "name": "首次拍組招式後場地招式計量槽加速",
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 19020501,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1033840044,
        "x": -1,
        "y": 5,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "name": "對手速度下降時拍組招式威力提升9",
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16016209,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatDown",
                "stat": "spe"
              }
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件是目標對手的速度階段小於 0。"
        },
        "encoded": true,
        "desc": "當對手的速度降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1033840045,
        "x": -2,
        "y": 6,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "name": "拍組招式瞄準要害１",
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18050901,
          "critStage": [
            {
              "scope": "sync",
              "n": 1
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1033840046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "name": "擷下精彩瞬間之飛行衝擊：威力+25",
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125800,
        "value": 25
      },
      {
        "cell": 1033840047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "name": "擷下精彩瞬間之飛行衝擊：威力+25",
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125800,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加9",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "專屬幸運餅乾（三選一之一）。"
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
        "notes": "專屬幸運餅乾（三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "key": "ex15014501",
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
            "on": "teamSync",
            "first": true,
            "moveId": 125800,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "專屬幸運餅乾（三選一之一）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。第二段用 teamSync（拍組倒數重設之後才觸發）並限定自己的拍組招式 125800，這樣 −1 才不會被倒數重設蓋掉。"
      }
    ],
    "notes": [
      "分類：Trainer exclusivity 4（特別服裝，scoutMethod 1），category special。體系以 PoMaTools 為準：role 4（sprint），exRole 2（support）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。",
      "單一形態，沒有超級進化、極巨化、太晶化或超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。",
      "帕底亞的熱情在 Move 表是 Pokémon 招式（u3 = 2）但消耗計量槽 2，依慣例歸為 group move；鬥陣等級依隊伍裡的帕底亞標籤數量，由引擎計算。",
      "意念頭錘・慧眼的開放條件「我方場地變成任一鬥陣時」以 requires anyCircle 表示；畏縮 100%、提高自己的下次拍組招式威力增強５階段放在 onHit。",
      "擷下精彩瞬間之飛行衝擊「自己的攻擊提高得越多，威力就越大」沒有倍率數字，依引擎既有的 powerByStatStage 估算（每階 +16.7%，上限 ×2）；被動「首次使出拍組招式時威力４倍」編成 power sync value 3（cond firstUse）。",
      "被動「閃光燈要閃囉！」的畏縮 30% 和石盤「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30% 依「有機率的追加效果」設定（預設當作沒發生）；石盤「帕底亞鬥陣（物理）時威力↑Ｇ2」+20%、「對手速度下降時拍組招式威力提升９」+90% 依通用規則（等級 × 10%），「鬥陣時招式計量槽加速２」沿用引擎的 N × 25% 算法，遊戲資料沒有直接給這些倍率數字，屬估算。",
      "石盤「睡眠無效」「解除異常狀態」「解除妨害狀態」已用 immune／cureFirst 編碼；「首次攻擊時變成藍天領域」編成首次使出招式攻擊成功時設定飛行領域。",
      "專屬幸運技能：「招式後招式計量槽增加９」「擊中要害時威力提升３」「首次上場時＆首次拍組招式後計數加速１」（PotentialItem 542000000045，名稱 540000000139，PotentialLot 707007，三選一）；PoMaTools 的 luckCookies 同為這三項。",
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10338400000.json）核對：體系 sprint、EX 體系 support、★5、格子 48 格。首次推出日期核對 PoMaTools 的 _startDate（2026-04-14T06:00:00Z）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
