/* 梅麗莎＆黑夜魔靈 — 來源：brybry 遊戲資料表（trainerId 10151000001，2026-12-14 取得，首次推出 2025-08-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10151000001",
    "releaseDate": "2025-08-01",
    "name": "梅麗莎＆黑夜魔靈",
    "short": "梅麗莎",
    "mon": "黑夜魔靈",
    "type": "ghost",
    "weak": "dark",
    "role": "support",
    "rarity": 5,
    "category": "gym",
    "exRole": "field",
    "tags": [
      "幽靈",
      "神奧",
      "道館館主",
      "表演家",
      "華麗大賽"
    ],
    "themeSkills": [
      {"tag": "幽靈", "hp": 60},
      {"tag": "神奧", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "表演家", "hp": 15},
      {"tag": "華麗大賽", "hp": 15}
    ],
    "stats": {
      "hp": [
        90,
        164,
        233,
        508,
        568,
        628,
        808
      ],
      "atk": [
        16,
        39,
        60,
        148,
        164,
        180,
        228
      ],
      "def": [
        18,
        52,
        82,
        203,
        231,
        259,
        343
      ],
      "spa": [
        12,
        29,
        44,
        110,
        122,
        134,
        170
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
        9,
        45,
        78,
        210,
        238,
        266,
        350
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
        "id": 8211,
        "name": "神奧的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成神奧鬥陣（防禦）。神奧鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "key": "sinnoh_def",
            "name": "神奧鬥陣（防禦）",
            "cat": "def",
            "tag": "神奧"
          }
        ],
        "notes": "神奧鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依神奧標籤數量計算（基本 5%，我方每有 1 對神奧標籤拍組再 +5%，最多 20%）。"
      },
      {
        "id": 19001,
        "name": "迷你傷藥Ｇ",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          }
        ]
      },
      {
        "id": 11519,
        "name": "加油、加油！",
        "desc": "提高我方全體拍組的攻擊、防禦、特攻和特防２階段。讓我方全體拍組變成下次效果絕佳威力提升狀態。",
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
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          },
          {
            "op": "seNext",
            "who": "allies"
          }
        ]
      }
    ],
    "sync": {
      "id": 120900,
      "name": "在華麗大賽也很厲害之幽靈衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ghost",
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
        "id": 99029501,
        "name": "幽靈們的輪舞曲",
        "desc": "提高我方全體拍組的幽靈屬性招式威力。當自己將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "type": "ghost",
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
        "notes": "PassiveSkillChild：17085202 幽靈屬性威力↑Ｇ2、17073809 自身引發鬥陣時賦予物理／特殊增強(１)Ｇ9。屬性威力↑Ｇ2 的數值資料表沒有給，依通用規則（等級 2 × 10%）估為我方全體拍組的幽靈屬性招式威力 +20%（只算寶可夢招式，不含拍組招式）；這是推測。"
      },
      {
        "id": 15010301,
        "name": "首次拍組招式後計數加速１",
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
        "name": "首次危機時ＨＰ回復４",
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
      "id": 32020601,
      "name": "魅惑的靈魂舞者",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓我方場地變成神奧鬥陣（防禦）。我方場地變成神奧鬥陣（防禦）的瞬間在場上時，會延長神奧鬥陣（防禦）的持續時間。",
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
              "key": "sinnoh_def",
              "name": "神奧鬥陣（防禦）",
              "cat": "def",
              "tag": "神奧"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "circle",
          "key": "sinnoh_def",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、19059201 首次拍組招式後場地變成神奧鬥陣（防禦）、19027903 神奧鬥陣（防禦）時間延長3。鬥陣時間延長3 等級 3 → +30 秒。"
    },
    "grid": [
      {
        "cell": 1015100100,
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
        "cell": 1015100101,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1015100102,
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
        "cell": 1015100103,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1015100104,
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
        "cell": 1015100105,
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
        "cell": 1015100106,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015100107,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015100108,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "驚嚇：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1015100109,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015100110,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "驚嚇：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1015100111,
        "x": 1,
        "y": 3,
        "z": -4,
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
        "cell": 1015100112,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ]
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1015100113,
        "x": 2,
        "y": 3,
        "z": -5,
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
        "cell": 1015100114,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "迷你傷藥Ｇ：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19001,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1015100115,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1015100116,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1015100117,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015100118,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015100119,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015100120,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015100121,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "鬥陣時異常無效",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17014001,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": "anyCircle"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，不會陷入異常狀態。"
      },
      {
        "cell": 1015100122,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "妖怪領域時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17047001,
          "notes": "寶可夢每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為妖怪領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1015100123,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "加油、加油！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11519,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11519,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11519,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1015100124,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1015100125,
        "x": -1,
        "y": -3,
        "z": 4,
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
        "cell": 1015100126,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015100127,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1015100128,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015100129,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015100130,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015100131,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "格鬥屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010701,
          "notes": "可減輕受到某屬性招式攻擊時的傷害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到格鬥屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1015100132,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ]
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1015100133,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "鬥陣時攻擊招式威力↓２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "「我方場地為任一鬥陣時，減輕受到招式攻擊時的傷害」只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1015100134,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "首次拍組招式後挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17043401,
          "notes": "挺住狀態不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1015100135,
        "x": 3,
        "y": -6,
        "z": 3,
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
        "cell": 1015100136,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "神奧的團結：招式後招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 8211,
        "effect": {
          "id": 13060201,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 8211,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8211,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20％機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1015100137,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1015100138,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015100139,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "驚嚇：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1015100140,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "驚嚇：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 310,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 310,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率增加 1 條計量槽，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1015100141,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "驚嚇：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 310,
        "value": 4
      },
      {
        "cell": 1015100142,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "一般屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010101,
          "notes": "可減輕受到某屬性招式攻擊時的傷害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到一般屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1015100143,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1015100144,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "驚嚇：妨害機率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 310,
        "effect": {
          "id": 22010201,
          "moveId": 310,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×2）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1015100145,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "首次拍組招式後下次效果絕佳威力↑Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17062801,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "seNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1015100146,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "在華麗大賽也很厲害之幽靈衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120900,
        "value": 25
      },
      {
        "cell": 1015100147,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "在華麗大賽也很厲害之幽靈衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120900,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "道館模擬使用預設招式時間。",
      "神奧鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。",
      "主被動「幽靈們的輪舞曲」的幽靈屬性威力↑Ｇ2 為估算（+20%），見該被動的備註。",
      "「驚嚇」畏縮 30％ 與妨害機率提升（×２）的倍率為依既有約定的估算；有機率的效果預設當作沒發生。",
      "「加油、加油！」讓我方全體拍組變成下次效果絕佳威力提升狀態，以 seNext 表示。",
      "超覺醒被動「魅惑的靈魂舞者」：首次使出拍組招式時讓場地變成神奧鬥陣（防禦），以 afterSync + first 表示；鬥陣時間延長 +30 秒。",
      "附帶回復、ＨＰ回復量增加、挺住、傷害防禦、屬性防守、擊中要害無效等只影響我方生存的效果未模擬；石盤保留原始說明。",
      "首次推出日期與 EX 體系（場地）核對自 PoMaTools（sync_meta_list.json、pairs/<id>.json）；石盤格數與座標與 PoMaTools 一致。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
