/* 青木＆土龍節節（二節形態） — 來源：brybry 遊戲資料表（trainerId 10304000000，2026-12-14 取得，首次推出 2024-06-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10304000000",
    "releaseDate": "2024-06-14",
    "name": "青木＆土龍節節（二節形態）",
    "short": "青木",
    "mon": "土龍節節（二節形態）",
    "type": "normal",
    "weak": "fighting",
    "role": "sprint",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "一般",
      "帕底亞",
      "道館館主",
      "四天王",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "一般", "type": "normal", "atk": 24, "spe": 24},
      {"tag": "帕底亞", "atk": 4, "spe": 7},
      {"tag": "道館館主", "atk": 4, "spe": 7},
      {"tag": "四天王", "atk": 4, "spe": 7},
      {"tag": "我行我素", "atk": 5, "spe": 8}
    ],
    "stats": {
      "hp": [
        127,
        212,
        293,
        612,
        680,
        748,
        952
      ],
      "atk": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        13,
        36,
        57,
        134,
        150,
        166,
        214
      ],
      "spa": [
        10,
        50,
        89,
        243,
        275,
        307,
        403
      ],
      "spd": [
        13,
        36,
        57,
        134,
        150,
        166,
        214
      ],
      "spe": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 887,
        "name": "強力鑽",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 200,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19083,
        "name": "要害攻擊Ｇ＋",
        "desc": "提高我方全體拍組的擊中要害率２階段。",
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
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 6064,
        "name": "高速強力鑽",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時攻擊必定會命中。降低對手的防禦２階段。降低對手的一般屬性抵抗１階段。讓自己變成下次計量槽消耗０狀態。",
        "group": "buddy",
        "type": "normal",
        "cat": "phys",
        "power": 250,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "opp1",
        "lockedUntilOwnMove": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2
          },
          {
            "op": "rebuff",
            "who": "hitTargets",
            "type": "normal",
            "n": -1
          },
          {
            "op": "freeNext",
            "who": "self"
          }
        ],
        "notes": "開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示；攻擊必定會命中（引擎本來就當作命中）。"
      },
      {
        "id": 13040,
        "name": "普通就很好",
        "desc": "讓我方場地變成招式計量槽加速狀態。自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的速度２階段。",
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
    "sync": {
      "id": 105100,
      "name": "超凡脫俗上班族之強力鑽",
      "desc": "當對手的屬性抵抗降低時，威力會提高。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "targetRebuff"
          },
          "mult": 2,
          "label": "對手屬性抵抗降低"
        }
      ],
      "notes": "「當對手的屬性抵抗降低時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 99017201,
        "name": "社會人的技巧",
        "desc": "上場時，會提高自己的攻擊４階段。攻擊時將會發揮下列所有效果。無視對手可減輕傷害的被動技能。無視對手可避免被攻擊擊中要害的被動技能。無視對手的挺住狀態。",
        "ignoreFoePassiveDR": true,
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 4
              }
            ]
          }
        ],
        "notes": "「上場時提高自己的攻擊４階段」已編碼。「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。"
      },
      {
        "id": 16017702,
        "name": "對手抵抗↓時威力提升Ｇ２",
        "desc": "當攻擊對象的屬性抵抗降低時，會提高我方全體拍組的招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.2,
            "cond": {
              "k": "targetRebuff"
            },
            "who": "allies"
          }
        ],
        "notes": "等級 2 → 我方全體招式威力 +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字，估算值）；條件「攻擊對象的屬性抵抗降低」以 targetRebuff 表示。"
      },
      {
        "id": 17063101,
        "name": "首次攻擊時弱點屬性抵抗↓",
        "desc": "首次使出招式攻擊成功時，會降低對手的弱點屬性的屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "weak",
                "n": -1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32018501,
      "name": "超凡脫俗上班族",
      "desc": "首次上場時，會將領域變成淨空領域。首次使出拍組招式時，會將領域變成淨空領域。（淨空領域會提高一般屬性的攻擊的威力。）領域變成淨空領域的瞬間在場上時，會延長淨空領域的持續時間。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "zone",
              "type": "normal",
              "ex": false
            }
          ]
        },
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "zone",
              "type": "normal",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "normal",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：19053201 首次上場時變成淨空領域、19026701 首次拍組招式後變成淨空領域、19051003 淨空領域時間延長３（延長 3×10 = 30 秒，沿用其他拍組檔的 extends 編碼）。淨空領域 = 一般屬性領域（zone normal）。"
    },
    "grid": [
      {
        "cell": 1030400000,
        "x": -1, "y": 1, "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030400001,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030400002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1030400003,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030400004,
        "x": 1, "y": 0, "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030400005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030400006,
        "x": 0, "y": 2, "z": -2,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1030400007,
        "x": 0, "y": 4, "z": -4,
        "name": "上場時防禦下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18051102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "def",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的防禦２階段。"
      },
      {
        "cell": 1030400008,
        "x": 1, "y": 3, "z": -4,
        "name": "拍組招式後ＨＰ中回復２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 11010602,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 40
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1030400009,
        "x": 0, "y": -2, "z": 2,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010901,
          "immune": [
            "trap"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1030400010,
        "x": 0, "y": -4, "z": 4,
        "name": "上場時速度提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
        "cell": 1030400011,
        "x": -1, "y": -3, "z": 4,
        "name": "要害攻擊Ｇ＋：招式後賦予物理增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 17064309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1030400012,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030400013,
        "x": 3, "y": -1, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030400014,
        "x": 2, "y": 0, "z": -2,
        "name": "強力鑽：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 887,
        "value": 2
      },
      {
        "cell": 1030400015,
        "x": 1, "y": 1, "z": -2,
        "name": "強力鑽：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 887,
        "value": 2
      },
      {
        "cell": 1030400016,
        "x": 3, "y": 0, "z": -3,
        "name": "強力鑽：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 887,
        "value": 2
      },
      {
        "cell": 1030400017,
        "x": 2, "y": 1, "z": -3,
        "name": "強力鑽：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 887,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 887,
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
        "cell": 1030400018,
        "x": 1, "y": 2, "z": -3,
        "name": "攻擊時賦予麻痺４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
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
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入麻痺狀態。"
      },
      {
        "cell": 1030400019,
        "x": 3, "y": 1, "z": -4,
        "name": "強力鑽：招式後招式計量槽增加９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 887,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 887,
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
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1030400020,
        "x": 2, "y": 2, "z": -4,
        "name": "依速度升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
          "notes": "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1030400021,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1030400022,
        "x": -3, "y": 1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030400023,
        "x": -2, "y": 0, "z": 2,
        "name": "高速強力鑽：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6064,
        "value": 2
      },
      {
        "cell": 1030400024,
        "x": -1, "y": -1, "z": 2,
        "name": "高速強力鑽：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6064,
        "value": 2
      },
      {
        "cell": 1030400025,
        "x": -3, "y": 0, "z": 3,
        "name": "高速強力鑽：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6064,
        "value": 2
      },
      {
        "cell": 1030400026,
        "x": -2, "y": -1, "z": 3,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19083,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1030400027,
        "x": -1, "y": -2, "z": 3,
        "name": "攻擊時賦予束縛４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17061704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1030400028,
        "x": -3, "y": -1, "z": 4,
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
        "cell": 1030400029,
        "x": -2, "y": -2, "z": 4,
        "name": "無傷上場時挺住",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在 HP 全滿狀態上場時變成挺住狀態：只影響我方生存，引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1030400030,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030400031,
        "x": 2, "y": -3, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030400032,
        "x": 3, "y": -4, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030400033,
        "x": 1, "y": -3, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1030400034,
        "x": 2, "y": -4, "z": 2,
        "name": "高速強力鑽：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6064,
        "value": 2
      },
      {
        "cell": 1030400035,
        "x": 3, "y": -5, "z": 2,
        "name": "高速強力鑽：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6064,
        "value": 2
      },
      {
        "cell": 1030400036,
        "x": 1, "y": -4, "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030400037,
        "x": 2, "y": -5, "z": 3,
        "name": "普通就很好：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13040,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13040,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13040,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1030400038,
        "x": 3, "y": -6, "z": 3,
        "name": "HP+40",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1030400039,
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
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010501），速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1030400040,
        "x": 2, "y": -6, "z": 4,
        "name": "訓練家出招後賦予物理增強(１)９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17045609,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1030400041,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1030400042,
        "x": -2, "y": 3, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1030400043,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1030400044,
        "x": -1, "y": 3, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1030400045,
        "x": -2, "y": 4, "z": -2,
        "name": "強力鑽：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 887,
        "value": 2
      },
      {
        "cell": 1030400046,
        "x": -3, "y": 5, "z": -2,
        "name": "強力鑽：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 887,
        "value": 2
      },
      {
        "cell": 1030400047,
        "x": -1, "y": 4, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1030400048,
        "x": -2, "y": 5, "z": -3,
        "name": "攻擊時攻擊提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18040609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的攻擊１階段。"
      },
      {
        "cell": 1030400049,
        "x": -3, "y": 6, "z": -3,
        "name": "幽靈屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24011401,
          "notes": "可減輕受到幽靈屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到幽靈屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1030400050,
        "x": -1, "y": 5, "z": -4,
        "name": "對手中拍組招式後攻擊特攻下降２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18115602,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -2
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「以對手為對象的拍組招式成功時」依既有編碼用 afterSync；拍組招式的目標是單一對手。"
        },
        "encoded": true,
        "desc": "當以對手為對象的拍組招式成功時，會降低對手的攻擊和特攻２階段。"
      },
      {
        "cell": 1030400051,
        "x": -2, "y": 6, "z": -4,
        "name": "攻擊抵抗↓的對手時下次不消耗計量槽４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17070204,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetRebuff"
              },
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。條件「對手的屬性抵抗降低」以 targetRebuff 表示。"
        },
        "encoded": true,
        "desc": "當對手的屬性抵抗降低且使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1030400052,
        "x": 0, "y": 3, "z": -3,
        "name": "超凡脫俗上班族之強力鑽：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 105100,
        "value": 25
      },
      {
        "cell": 1030400053,
        "x": 0, "y": -3, "z": 3,
        "name": "超凡脫俗上班族之強力鑽：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 105100,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 17011701,
        "name": "異常無效",
        "desc": "不會陷入異常狀態。",
        "key": "ex17011701",
        "immune": [
          "paralysis",
          "poison",
          "toxic",
          "burn",
          "sleep",
          "freeze"
        ],
        "notes": "青木專用潛能餅乾１（itemId 540000000048）。不會陷入異常狀態（麻痺、中毒、劇毒、灼傷、睡眠、冰凍）；對手的招式或被動造成這個效果時會擋下來。"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "key": "ex12020109",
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
        "notes": "塔專用潛能餅乾（itemId 540000000495，PotentialLot 707007 三選一之一）。"
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "ex13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "等級 3 → +30%（通用規則：等級 × 10%）。塔專用潛能餅乾（itemId 540000000495，PotentialLot 707007 三選一之一）。"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "key": "ex15014501",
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
        "notes": "塔專用潛能餅乾（itemId 540000000495，PotentialLot 707007 三選一之一）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-06-14 核對 PoMaTools 的 _startDate（2024-06-14T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 sprint、EX 體系 tech（2024-06-14 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "寶可夢形態：MonsterBase formId 90001「二節形態」（lsd monster_form），名稱依 monsterNameId 2009821100 取 lsd monster_name「土龍節節」；MonsterVariation 沒有這組的額外形態，沒有超級進化、極巨化，所以沒有 megaScale 和 max（null）。",
      "被動「社會人的技巧」（99017201）：「上場時提高自己的攻擊４階段」和無視對手減傷被動（ignoreFoePassiveDR）已編碼；無視要害無效被動、挺住狀態，引擎沒有這些對手被動，未模擬。",
      "被動「首次攻擊時弱點屬性抵抗↓」（17063101）：降低「對手的弱點屬性」的屬性抵抗，用 rebuff 的 type: weak（各個對手自己的弱點屬性）表示。高速強力鑽的「降低對手的一般屬性抵抗１階段」是固定屬性，已編碼。",
      "高速強力鑽（6064）開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示；使出後讓自己變成下次計量槽消耗０狀態以 freeNext 表示。",
      "拍組招式「超凡脫俗上班族之強力鑽」：「對手的屬性抵抗降低時威力提高」遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）估算。",
      "超覺醒被動「超凡脫俗上班族」（TrainerSpecialAwaking 32018501，2025-01-01 開放，超覺醒 5 解鎖）：首次上場時、首次使出拍組招式時把領域變成淨空領域（一般屬性領域），並延長淨空領域 30 秒。",
      "石盤有機率的效果（強力鑽招式計量槽增加３ 40%、招式次數回復２ 30%、麻痺／束縛 50%、不消耗計量槽４ 50%）依「有機率的追加效果」設定（預設當作沒發生）；「上場時防禦下降Ｇ２」「攻擊時攻擊提升９」「對手中拍組招式後攻擊特攻下降２」說明沒有機率，編成 100%。",
      "石盤「依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%。「依速度升幅拍組招式↑」依官方效果資料 16010501 逐階計算。",
      "未編碼：石盤「無傷上場時挺住」（引擎沒有追蹤挺住狀態）只影響我方生存；「幽靈屬性防守」只影響我方受到的傷害。「畏縮無效」「束縛無效」用引擎的 immune 表示；要害攻擊Ｇ＋、普通就很好是道具／訓練家招式，只會觸發 afterTrainer，掛在它們上面的石盤依規則用 afterTrainer 加 moveId。",
      "專屬幸運技能：青木專用潛能餅乾１（itemId 540000000048，PotentialLot 60064）「異常無效」；塔專用潛能餅乾（itemId 540000000495，PotentialLot 707007）三選一：招式後招式計量槽增加９、擊中要害時威力提升３（等級 3 → +30%）、首次上場時＆首次拍組招式後計數加速１。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
