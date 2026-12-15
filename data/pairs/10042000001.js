/* 娜琪＆七夕青鳥 — 來源：brybry 遊戲資料表（trainerId 10042000001，2026-12-14 取得，首次推出 2025-01-29）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10042000001",
    "releaseDate": "2025-01-29",
    "name": "娜琪＆七夕青鳥",
    "short": "娜琪",
    "mon": "七夕青鳥",
    "type": "flying",
    "weak": "ice",
    "role": "support",
    "rarity": 5,
    "category": "gym",
    "exRole": "field",
    "tags": [
      "飛行",
      "豐緣",
      "道館館主",
      "愛好自然之人",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "飛行", "hp": 60},
      {"tag": "豐緣", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "愛好自然之人", "hp": 15},
      {"tag": "我行我素", "hp": 15}
    ],
    "stats": {
      "hp": [
        91,
        169,
        244,
        530,
        594,
        658,
        850
      ],
      "atk": [
        13,
        33,
        51,
        117,
        133,
        149,
        197
      ],
      "def": [
        14,
        47,
        77,
        198,
        222,
        246,
        318
      ],
      "spa": [
        13,
        33,
        51,
        117,
        133,
        149,
        197
      ],
      "spd": [
        18,
        52,
        85,
        206,
        234,
        262,
        346
      ],
      "spe": [
        13,
        50,
        86,
        229,
        257,
        285,
        369
      ]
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
        "id": 8208,
        "name": "豐緣的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成豐緣鬥陣（防禦）。豐緣鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有豐緣標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 1
          },
          {
            "op": "circle",
            "key": "hoenn_def",
            "name": "豐緣鬥陣（防禦）",
            "cat": "def",
            "tag": "豐緣"
          }
        ],
        "notes": "豐緣鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依豐緣標籤數量計算（基本 5%，我方每有 1 對豐緣標籤拍組再 +5%，最多 20%）。"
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
        ]
      },
      {
        "id": 10421,
        "name": "我會優雅地取勝……",
        "desc": "提高我方全體拍組的防禦和閃避率２階段。提高我方全體拍組的特防４階段。",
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
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "eva",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 4
          }
        ]
      }
    ],
    "sync": {
      "id": 116100,
      "name": "心靈相通飛舞於空之飛行衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "flying",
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
        "id": 99023501,
        "name": "高峰上感受到的風",
        "desc": "提高我方全體拍組的飛行屬性招式威力。當自己將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "type": "flying",
            "value": 0.2
          }
        ],
        "triggers": [
          {
            "on": "selfSetCircle",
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
        "notes": "PassiveSkillChild：17075002 飛行屬性威力↑Ｇ2、17073809 自身引發鬥陣時賦予物理／特殊增強(１)Ｇ9。「飛行屬性威力↑Ｇ2」遊戲資料沒有數字（MoveAndPassiveSkillDigit 只有屬性參數），依段位×10% 估算為 +20%；範圍依說明只算寶可夢招式（含同步招式），不含拍組招式與極巨化招式，是推測。"
      },
      {
        "id": 15010301,
        "name": "首次拍組招式後計數加速1",
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
        ],
        "notes": "首次使出拍組招式時倒數 −1（＝第二次拍組招式少 1 次行動）。引擎在拍組招式後先把倒數重設成起始值，再觸發 afterSync，所以這個 −1 會保留。"
      },
      {
        "id": 11010104,
        "name": "首次危機時ＨＰ回復4",
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。",
        "triggers": [
          {
            "on": "firstPinch",
            "do": [
              {
                "op": "healMaxHp",
                "percent": 40
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32019301,
      "name": "翱翔在世界的鳥寶可夢訓練家",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓我方場地變成豐緣鬥陣（防禦）。我方場地變成豐緣鬥陣（防禦）的瞬間在場上時，會延長豐緣鬥陣（防禦）的持續時間。",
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
              "op": "circle",
              "key": "hoenn_def",
              "name": "豐緣鬥陣（防禦）",
              "cat": "def",
              "tag": "豐緣"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "circle",
          "key": "hoenn_def",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15010101、19055101、19054903（首次上場時計數加速１、首次拍組招式後場地變成豐緣鬥陣（防禦）、豐緣鬥陣（防禦）時間延長3；等級 3 → +30 秒）。"
    },
    "grid": [
      {
        "cell": 1004200100,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1004200101,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1004200102,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1004200103,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1004200104,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1004200105,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1004200106,
        "x": 1, "y": 1, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1004200107,
        "x": 2, "y": 1, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1004200108,
        "x": 1, "y": 2, "z": -3,
        "name": "燕返：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1004200109,
        "x": 3, "y": 1, "z": -4,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1004200110,
        "x": 2, "y": 2, "z": -4,
        "name": "燕返：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1004200111,
        "x": 1, "y": 3, "z": -4,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1004200112,
        "x": 3, "y": 2, "z": -5,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1004200113,
        "x": 2, "y": 3, "z": -5,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
        "cell": 1004200114,
        "x": 1, "y": 4, "z": -5,
        "name": "傷藥：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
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
          "notes": "這格掛在道具類招式「傷藥」上，依規則用 afterTrainer 加 moveId。等級對應 ３０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1004200115,
        "x": 3, "y": 3, "z": -6,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1004200116,
        "x": 2, "y": 4, "z": -6,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1004200117,
        "x": -2, "y": 0, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1004200118,
        "x": -3, "y": 0, "z": 3,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1004200119,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1004200120,
        "x": -2, "y": -1, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1004200121,
        "x": -3, "y": -1, "z": 4,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1004200122,
        "x": -1, "y": -2, "z": 3,
        "name": "鬥陣時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "回復自己的ＨＰ不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1004200123,
        "x": -2, "y": -2, "z": 4,
        "name": "我會優雅地取勝……：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10421,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 10421,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10421,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式「我會優雅地取勝……」上，依規則用 afterTrainer 加 moveId。等級對應 ３０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1004200124,
        "x": -3, "y": -2, "z": 5,
        "name": "HP+40",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1004200125,
        "x": -1, "y": -3, "z": 4,
        "name": "首次拍組招式後ＨＰ中回復Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11012701,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      },
      {
        "cell": 1004200126,
        "x": 1, "y": -2, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1004200127,
        "x": 2, "y": -3, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1004200128,
        "x": 1, "y": -3, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1004200129,
        "x": 3, "y": -4, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1004200130,
        "x": 2, "y": -4, "z": 2,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1004200131,
        "x": 1, "y": -4, "z": 3,
        "name": "速度下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1004200132,
        "x": 3, "y": -5, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1004200133,
        "x": 2, "y": -5, "z": 3,
        "name": "鬥陣時招式計量槽加速２",
        "energy": 8,
        "orbs": 96,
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
        "cell": 1004200134,
        "x": 1, "y": -5, "z": 4,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "「首次使出拍組招式時，讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1004200135,
        "x": 3, "y": -6, "z": 3,
        "name": "鬥陣時攻擊招式威力↓２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "此效果尚未模擬（減輕我方受到的傷害，不影響輸出）。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1004200136,
        "x": 2, "y": -6, "z": 4,
        "name": "豐緣的團結：招式後招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 8208,
        "effect": {
          "id": 13060201,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 8208,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8208,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "等級對應 ２０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1004200137,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1004200138,
        "x": -1, "y": 2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1004200139,
        "x": -3, "y": 3, "z": 0,
        "name": "燕返：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1004200140,
        "x": -2, "y": 3, "z": -1,
        "name": "燕返：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 332,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 332,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級對應 ３０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1004200141,
        "x": -1, "y": 3, "z": -2,
        "name": "燕返：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 332,
        "value": 4
      },
      {
        "cell": 1004200142,
        "x": -3, "y": 4, "z": -1,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1004200143,
        "x": -2, "y": 4, "z": -2,
        "name": "燕返：攻擊時賦予混亂４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 332,
        "effect": {
          "id": 17047404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 332,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1004200144,
        "x": -1, "y": 4, "z": -3,
        "name": "燕返：攻擊時特攻下降９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 332,
        "effect": {
          "id": 18105909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 332,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "對手的特攻不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1004200145,
        "x": -3, "y": 5, "z": -2,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1004200146,
        "x": 0, "y": 3, "z": -3,
        "name": "心靈相通飛舞於空之飛行衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 116100,
        "value": 25
      },
      {
        "cell": 1004200147,
        "x": 0, "y": -3, "z": 3,
        "name": "心靈相通飛舞於空之飛行衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 116100,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 gym：Trainer 表 exclusivity 1、scoutMethod 4（PoMaTools meta.exclusivity 995）。體系 輔助型／EX體系 場地型（Trainer.role 2、PoMaTools meta.exRole 5；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi）。這是舊 3★ 訓練家（trainerId 10042000000）的 5★ 版本（trainerId 10042000001）。",
      "首次推出日期 2025-01-29 取自 PoMaTools 的 _startDate（1738130400000，UTC 06:00）；格子數量與位置已和 PoMaTools 的 grid 逐格核對（48 格）。資料版本：brybry 遊戲資料表，2026-12-14 取得。",
      "傷藥類招式在 Move 表是 user=Pokemon、u3=2（和訓練家招式同一類），編成 group \"item\"，引擎當訓練家招式（不耗計量槽，觸發 afterTrainer）。回復量用 healMaxHp 表示。",
      "豐緣的團結的鬥陣「減輕傷害」部分不影響輸出，未編碼；鬥陣威力加成由引擎依豐緣標籤數量計算（基本 5%，每有 1 對豐緣標籤拍組再 +5%，最多 20%）。這招在 Move 表是 user=Pokemon、group Regular、target AllyField，編成 group \"move\"。",
      "領導被動「高峰上感受到的風」：飛行屬性威力↑Ｇ2 沒有明確數字，依段位×10% 估算為 +20%（範圍：寶可夢招式，不含拍組招式）；自身引發鬥陣時賦予物理／特殊增強各 1 階依說明編碼。",
      "超覺醒被動「翱翔在世界的鳥寶可夢訓練家」：首次上場時計數 −1、首次拍組招式後場地變成豐緣鬥陣（防禦）、時間延長 +30 秒（等級 3）。",
      "沒有模擬的石盤被動都只影響我方受到的傷害或回復 HP（解除狀態／狀態無效以 cureFirst／immune／statImmune 表示，減傷、回復、挺住、傷害防禦、擊中要害無效等未編碼）。",
      "「招式後招式次數回復」「招式後招式計量槽增加」是機率效果（20%／30%），依「有機率的追加效果」設定表示。石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。",
      "這組拍組沒有專屬幸運技能（PotentialItem 沒有 trainerId 為此拍組的列，PoMaTools luckCookies 為空），也沒有極巨化、超級進化或太晶化資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
