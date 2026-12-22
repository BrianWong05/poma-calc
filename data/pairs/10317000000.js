/* 派帕＆獒教父 — 來源：brybry 遊戲資料表（trainerId 10317000000，2026-12-14 取得，首次推出 2024-08-10）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10317000000",
    "releaseDate": "2024-08-10",
    "name": "派帕＆獒教父",
    "short": "派帕",
    "mon": "獒教父",
    "type": "dark",
    "weak": "bug",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "惡",
      "帕底亞",
      "勁敵",
      "烹飪",
      "知識豐富"
    ],
    "themeSkills": [
      {"tag": "惡", "hp": 60},
      {"tag": "帕底亞", "hp": 13},
      {"tag": "勁敵", "hp": 13},
      {"tag": "烹飪", "hp": 15},
      {"tag": "知識豐富", "hp": 15}
    ],
    "stats": {
      "hp": [
        108,
        186,
        261,
        558,
        622,
        686,
        878
      ],
      "atk": [
        18,
        39,
        57,
        134,
        150,
        166,
        214
      ],
      "def": [
        19,
        59,
        95,
        238,
        270,
        302,
        398
      ],
      "spa": [
        12,
        33,
        51,
        128,
        144,
        160,
        208
      ],
      "spd": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "spe": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ]
    },
    "moves": [
      {
        "id": 44,
        "name": "咬住",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 42,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 18500,
        "name": "文柚果",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的２０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 3,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 20
          }
        ],
        "notes": "Move 標籤為樹果（遊戲資料的樹果效果招式），寶可夢的道具類招式（group item，計量槽 ０）。回復量約 20% 最大 HP（healMaxHp）。被動「派帕老哥的活力象徵」「秘傳調味料的功效」的「有樹果效果的招式」就是這一招。"
      },
      {
        "id": 6072,
        "name": "重振旗鼓之緊咬不放",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。讓對手和自己陷入禁止替換狀態。使出此招式攻擊且自己的「文柚果」的剩餘次數為１以上時，會減少該使用次數１次並提高我方全體拍組的下次物理招式威力增強２階段。使出此招式攻擊且自己的「文柚果」的剩餘次數為０時，會回復自己的ＨＰ，約為自己最大ＨＰ的１０％。",
        "group": "buddy",
        "type": "dark",
        "cat": "phys",
        "power": 150,
        "acc": 0,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "restrained"
          },
          {
            "op": "status",
            "who": "self",
            "kind": "restrained"
          },
          {
            "op": "healMaxHp",
            "percent": 10,
            "if": {
              "k": "usesLeft",
              "moveId": 18500,
              "n": 0
            }
          },
          {
            "op": "spendUse",
            "moveId": 18500,
            "effects": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 2
              }
            ]
          }
        ],
        "notes": "開放條件「自己使出１次招式時」、封印條件「無」，比照 10002900000.js 用 requires ownMoveUsed。「讓對手和自己陷入禁止替換狀態」用 status restrained（命中的對手和自己）表示。「文柚果的剩餘次數為１以上時減少１次並提高我方全體拍組的下次物理招式威力增強２階段」用 spendUse 表示；「文柚果的剩餘次數為０時回復自己約 10% HP」排在前面，這次才用完的不算。"
      },
      {
        "id": 13170,
        "name": "可以開動囉！",
        "desc": "提高我方全體拍組的攻擊和擊中要害率２階段。當自己陷入禁止替換狀態時，還會再提高我方全體拍組的攻擊和防禦２階段。",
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
            "who": "allies",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2,
            "if": {
              "k": "selfStatusKind",
              "kind": "restrained"
            }
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2,
            "if": {
              "k": "selfStatusKind",
              "kind": "restrained"
            }
          }
        ],
        "notes": "「當自己陷入禁止替換狀態時，還會再提高我方全體拍組的攻擊和防禦２階段」用 if selfStatusKind restrained 表示（重振旗鼓之緊咬不放會讓自己陷入）。"
      }
    ],
    "sync": {
      "id": 105700,
      "name": "辛香熱情廚師之復仇",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dark",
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
        "id": 99017701,
        "name": "派帕老哥的活力象徵",
        "desc": "受到招式或拍組招式攻擊後，在自己的ＨＰ剩下一半以下時，會讓自己有樹果效果的招式的使用次數減少１次並且發揮下列所有效果。回復我方全體拍組的ＨＰ，約為最大ＨＰ的３０％。還會再回復自己的ＨＰ，約為自己最大ＨＰ的２０％。",
        "triggers": [
          {
            "on": "hpDrop",
            "if": {
              "k": "hpAtMost",
              "n": 50
            },
            "do": [
              {
                "op": "spendUse",
                "moveId": 18500,
                "effects": [
                  {
                    "op": "healMaxHp",
                    "who": "allies",
                    "percent": 30
                  },
                  {
                    "op": "healMaxHp",
                    "percent": 20
                  }
                ]
              }
            ]
          }
        ],
        "notes": "「文柚果」還有使用次數時才發動，並扣掉 1 次。官方資料沒有「只發動一次」的標記（說明也沒寫「首次」），所以還有次數就每次都發動。受到攻擊後的 HP 由使用者輸入，所以 HP 降到一半以下就當作受到攻擊。"
      },
      {
        "id": 99017801,
        "name": "秘傳調味料的功效",
        "desc": "除了特定情況之外，當自己有樹果效果的招式的使用次數為０時，會減輕受到招式攻擊時的傷害。",
        "notes": "文柚果的使用次數為０時減輕受到招式攻擊的傷害：只影響我方受到的傷害，未編碼。"
      },
      {
        "id": 18115809,
        "name": "攻擊禁止替換中的對手時５種能力中其中１種↑Ｇ９",
        "desc": "當對手陷入禁止替換狀態且使出招式攻擊成功時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度中的一種能力１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "restrained"
            },
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe"
                ],
                "n": 1
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。「當對手陷入禁止替換狀態」看攻擊的目標（targetStatusKind restrained）。"
      }
    ],
    "saPassive": {
      "id": 32018801,
      "name": "活力充沛派",
      "desc": "當對手陷入禁止替換狀態時，會提高我方全體拍組的招式和拍組招式的威力。使出招式攻擊成功時，會降低對手的防禦１階段。",
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "targetStatusKind",
            "kind": "restrained"
          }
        },
        {
          "scope": "sync",
          "who": "allies",
          "value": 0.3,
          "cond": {
            "k": "targetStatusKind",
            "kind": "restrained"
          }
        }
      ],
      "notes": "PassiveSkillChild：18040709 攻擊時防禦下降９（說明沒有寫機率，編成 100%）。16019103 對手禁止替換時拍組招式↑Ｇ３、16019202 對手禁止替換時威力↑Ｇ２：我方全體拍組的拍組招式 +30%、招式 +20%，條件看攻擊的目標（和 PoMaTools 相同）。",
      "triggers": [
        {
          "on": "afterAttackHit",
          "do": [
            {
              "op": "stat",
              "who": "hitTargets",
              "stat": "def",
              "n": -1
            }
          ]
        }
      ]
    },
    "grid": [
      {
        "cell": 1031700000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1031700001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1031700002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1031700003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1031700004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1031700005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1031700006,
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
        "cell": 1031700007,
        "x": 0, "y": 4, "z": -4,
        "name": "首次上場時防禦提升Ｇ２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18101202,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的防禦２階段。"
      },
      {
        "cell": 1031700008,
        "x": -2, "y": 5, "z": -3,
        "name": "無傷時攻擊招式威力↓５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 13020705,
          "notes": "HP 全滿時減輕受到招式攻擊的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1031700009,
        "x": 0, "y": -2, "z": 2,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1031700010,
        "x": 0, "y": -4, "z": 4,
        "name": "攻擊禁止替換中的對手時命中率↓５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18107605,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "restrained"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1,
                  "chance": 0.6
                }
              ]
            }
          ],
          "notes": "「當對手陷入禁止替換狀態」看每個被打中的對手（hitTargetIf targetStatusKind restrained）。60% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入禁止替換狀態且使出招式攻擊成功時，有６０％的機率會降低對手的命中率１階段。"
      },
      {
        "cell": 1031700011,
        "x": -2, "y": -3, "z": 5,
        "name": "攻擊禁止替換中的對手時攻擊特攻下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18117009,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "restrained"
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
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「當對手陷入禁止替換狀態」看每個被打中的對手（hitTargetIf targetStatusKind restrained）。"
        },
        "encoded": true,
        "desc": "當對手陷入禁止替換狀態且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1031700012,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1031700013,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1031700014,
        "x": 1, "y": 2, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1031700015,
        "x": 3, "y": 1, "z": -4,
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
        "cell": 1031700016,
        "x": 2, "y": 2, "z": -4,
        "name": "咬住：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 44,
        "value": 4
      },
      {
        "cell": 1031700017,
        "x": 1, "y": 3, "z": -4,
        "name": "咬住：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 44,
        "value": 4
      },
      {
        "cell": 1031700018,
        "x": 3, "y": 2, "z": -5,
        "name": "咬住：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 44,
        "value": 4
      },
      {
        "cell": 1031700019,
        "x": 2, "y": 3, "z": -5,
        "name": "可以開動囉！：招式後附帶回復Ｇ",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13170,
        "effect": {
          "id": 17043001,
          "notes": "招式成功時讓我方全體拍組變成附帶回復狀態：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1031700020,
        "x": 1, "y": 4, "z": -5,
        "name": "首次拍組招式後物理增強Ｇ２",
        "energy": 10,
        "orbs": 120,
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
        "cell": 1031700021,
        "x": 3, "y": 3, "z": -6,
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
        "cell": 1031700022,
        "x": 2, "y": 4, "z": -6,
        "name": "咬住：妨害機率提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 44,
        "effect": {
          "id": 22010201,
          "moveId": 44,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍（30% 畏縮變成 60%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1031700023,
        "x": -2, "y": 0, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1031700024,
        "x": -3, "y": 0, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1031700025,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1031700026,
        "x": -2, "y": -1, "z": 3,
        "name": "咬住：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 44,
        "value": 4
      },
      {
        "cell": 1031700027,
        "x": -3, "y": -1, "z": 4,
        "name": "咬住：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 44,
        "value": 4
      },
      {
        "cell": 1031700028,
        "x": -1, "y": -2, "z": 3,
        "name": "咬住：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 44,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 44,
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
        "cell": 1031700029,
        "x": -2, "y": -2, "z": 4,
        "name": "可以開動囉！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13170,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13170,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13170,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1031700030,
        "x": -3, "y": -2, "z": 5,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "首次使出拍組招式時自己變成下次傷害防禦狀態：只影響我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1031700031,
        "x": -1, "y": -3, "z": 4,
        "name": "拍組招式後解除異常狀態Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17031009,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "cure",
                  "who": "allies",
                  "kinds": [
                    "paralysis",
                    "poison",
                    "toxic",
                    "burn",
                    "sleep",
                    "freeze"
                  ]
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會解除我方全體拍組的異常狀態。"
      },
      {
        "cell": 1031700032,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1031700033,
        "x": 2, "y": -3, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1031700034,
        "x": 1, "y": -3, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1031700035,
        "x": 3, "y": -4, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1031700036,
        "x": 2, "y": -4, "z": 2,
        "name": "重振旗鼓之緊咬不放：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6072,
        "value": 4
      },
      {
        "cell": 1031700037,
        "x": 1, "y": -4, "z": 3,
        "name": "重振旗鼓之緊咬不放：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6072,
        "value": 4
      },
      {
        "cell": 1031700038,
        "x": 3, "y": -5, "z": 2,
        "name": "重振旗鼓之緊咬不放：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6072,
        "value": 4
      },
      {
        "cell": 1031700039,
        "x": 2, "y": -5, "z": 3,
        "name": "咬住：寶可夢出招後速度↑９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 44,
        "effect": {
          "id": 18040509,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 44,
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
        "desc": "在寶可夢使出招式時，會提高自己的速度１階段。"
      },
      {
        "cell": 1031700040,
        "x": 1, "y": -5, "z": 4,
        "name": "攻擊禁止替換中的對手時５種能力中其中１種↑Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18115809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "restrained"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe"
                  ],
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。「當對手陷入禁止替換狀態」看攻擊的目標（targetStatusKind restrained）。遊戲資料裡這一格和本體的被動是同一個技能（18115809），各有一份：當作兩個各自發揮（推測，和其他重複的石盤被動一樣）。"
        },
        "encoded": true,
        "desc": "當對手陷入禁止替換狀態且使出招式攻擊成功時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度中的一種能力１階段。"
      },
      {
        "cell": 1031700041,
        "x": 3, "y": -6, "z": 3,
        "name": "重振旗鼓之緊咬不放：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6072,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6072,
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
        "cell": 1031700042,
        "x": 2, "y": -6, "z": 4,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1031700043,
        "x": -2, "y": 2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1031700044,
        "x": -1, "y": 2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1031700045,
        "x": -3, "y": 3, "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1031700046,
        "x": -2, "y": 3, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1031700047,
        "x": -1, "y": 3, "z": -2,
        "name": "重振旗鼓之緊咬不放：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6072,
        "value": 4
      },
      {
        "cell": 1031700048,
        "x": -3, "y": 4, "z": -1,
        "name": "重振旗鼓之緊咬不放：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6072,
        "value": 4
      },
      {
        "cell": 1031700049,
        "x": -2, "y": 4, "z": -2,
        "name": "文柚果：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 18500,
        "effect": {
          "id": 11010201,
          "notes": "HP 回復招式的回復量增加：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1031700050,
        "x": -1, "y": 4, "z": -3,
        "name": "首次拍組招式後挺住Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17042101,
          "notes": "首次使出拍組招式時我方全體拍組變成挺住狀態：只影響我方生存，未編碼。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成挺住狀態。"
      },
      {
        "cell": 1031700051,
        "x": -3, "y": 5, "z": -2,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1031700052,
        "x": 0, "y": 3, "z": -3,
        "name": "辛香熱情廚師之復仇：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 105700,
        "value": 25
      },
      {
        "cell": 1031700053,
        "x": 0, "y": -3, "z": 3,
        "name": "辛香熱情廚師之復仇：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 105700,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 18041402,
        "name": "首次ＨＰ減半時閃避率提升２",
        "desc": "在自己的ＨＰ首次剩下一半以下時，會提高自己的閃避率２階段。",
        "key": "ex18041402",
        "triggers": [
          {
            "on": "firstHalfHp",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "eva",
                "n": 2
              }
            ]
          }
        ],
        "notes": "派帕專用潛能餅乾１（itemId 540000000061，PotentialLot 60077，單一選項 100%）。"
      },
      {
        "id": 99033201,
        "name": "派帕的全心全意",
        "desc": "首次上場時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）領域變成惡顏領域的瞬間在場上時，會延長惡顏領域的持續時間。",
        "key": "ex99033201",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "zone",
                "type": "dark",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "zone",
            "key": "dark",
            "sec": 50
          }
        ],
        "notes": "派帕的全心全意（itemId 540000000155，PotentialLot 707026，單一選項 100%）。PassiveSkillChild：19028701 首次上場時變成惡顏領域、19029205 惡顏領域時間延長５（5 × 10 秒 = 50 秒，沿用其他拍組檔的寫法）。"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "ex11011109",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000504，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "ex17087201",
        "triggers": [
          {
            "on": "battleStart",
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
        "notes": "塔專用潛能餅乾（itemId 540000000504，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "ex17087303",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000504，PotentialLot 707005 三選一之一）。"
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
        "notes": "寶可夢３０週年派帕專用潛能餅乾（itemId 540000000651，PotentialLot 803001，單一選項 100%）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-08-10 核對 PoMaTools 的 _startDate（2024-08-10T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 tech（2024-08-10 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱依 lsd trainer_name「派帕」（這組沒有 trainer_verbose_name，PoMaTools 的 cnName 也是「派帕」）。獒教父的屬性是惡、弱點是蟲。沒有極巨化、超級進化資料（MonsterVariation 沒有這隻）。",
      "超覺醒被動「活力充沛派」（TrainerSpecialAwaking 32018801，2025-01-01 開放，超覺醒 5 解鎖）：攻擊時降低對手防禦１階段；對手禁止替換時我方全體拍組的招式 +20%、拍組招式 +30%。",
      "禁止替換狀態：重振旗鼓之緊咬不放讓命中的對手和自己陷入禁止替換狀態（到陷入的那一方使出寶可夢招式 5 次，派帕自己那一次緊咬不放就算第 1 次，訓練家招式不算；PasioNavi 的值，遊戲資料沒寫，對戰設定可以改）。訓練家招式「可以開動囉！」的額外攻擊／防禦提升看自己是否禁止替換；被動「攻擊禁止替換中的對手時５種能力中其中１種↑Ｇ９」、石盤「攻擊禁止替換中的對手時命中率↓５」「…攻擊特攻下降９」和超覺醒的兩項威力提升看對手。",
      "重振旗鼓之緊咬不放的「文柚果」連動：用 spendUse 編碼（文柚果剩餘次數 ≥ 1 時消耗 1 次並提高我方全體拍組下次物理招式威力增強２階段）；剩餘 0 次時回復 10% HP。",
      "未編碼：被動「秘傳調味料的功效」、石盤「無傷時攻擊招式威力↓５」「首次拍組招式後下次傷害防禦」「首次拍組招式後挺住Ｇ」「可以開動囉！：招式後附帶回復Ｇ」「文柚果：ＨＰ回復招式回復量增加１」「擊中要害無效」只影響我方 HP 或受到的傷害，不影響輸出。「拍組招式後解除異常狀態Ｇ９」用引擎的 cure 表示。「畏縮無效」「麻痺無效」用 immune，「防禦下降無效」「全種類下降無效」用 statImmune，「解除妨害狀態」用 cureFirst 表示。",
      "咬住的「妨害機率提升１」依官方效果資料編成 statusChanceMultiplier 2（30% 畏縮變 60%）；有機率的石盤效果（咬住／重振旗鼓之緊咬不放：招式後招式計量槽增加３ 40%、可以開動囉！：招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）。",
      "專屬幸運技能：派帕專用潛能餅乾１（itemId 540000000061，PotentialLot 60077）為首次 HP 減半時閃避率提升２；派帕的全心全意（itemId 540000000155，PotentialLot 707026）為首次上場時惡顏領域＋延長；塔專用潛能餅乾（itemId 540000000504，PotentialLot 707005）三選一為被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３；寶可夢３０週年派帕專用潛能餅乾（itemId 540000000651，PotentialLot 803001）為首次上場時＆首次拍組招式後計數加速１。沒有「天氣場地領域變化時」類的幸運技能。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
