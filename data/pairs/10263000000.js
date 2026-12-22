/* 奧利薇＆灰塵山 — 來源：brybry 遊戲資料表（trainerId 10263000000，2026-12-14 取得，首次推出 2023-07-16）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10263000000",
    "releaseDate": "2023-07-16",
    "name": "奧利薇＆灰塵山",
    "short": "奧利薇",
    "mon": "灰塵山",
    "type": "poison",
    "weak": "ground",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "毒",
      "伽勒爾",
      "邪惡組織",
      "研究者",
      "大姐姐"
    ],
    "themeSkills": [
      {"tag": "毒", "hp": 24, "type": "poison", "atk": 24},
      {"tag": "伽勒爾", "hp": 7, "atk": 4},
      {"tag": "邪惡組織", "hp": 7, "atk": 4},
      {"tag": "研究者", "hp": 8, "atk": 5},
      {"tag": "大姐姐", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        97,
        172,
        244,
        530,
        590,
        650,
        830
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
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spa": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spd": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spe": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ]
    },
    "moves": [
      {
        "id": 441,
        "name": "垃圾射擊",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "phys",
        "power": 194,
        "acc": 80,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic",
            "chance": 0.3
          }
        ],
        "notes": "有３０％的機率讓對手陷入中毒狀態；被動「賦予對手中毒時賦予劇毒」（17064601，常駐）：我方讓對手陷入中毒時變成劇毒，所以直接編成劇毒（toxic）；引擎的「對手中毒」條件也包含劇毒。機率依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 19100,
        "name": "招式計量槽填充",
        "desc": "幫自己增加３條招式計量槽。",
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
            "op": "gauge",
            "n": 3
          }
        ]
      },
      {
        "id": 599,
        "name": "毒液陷阱",
        "desc": "當對手陷入中毒或劇毒狀態時，會降低對手的攻擊、特攻和速度１階段。當對手未陷入中毒或劇毒狀態時，則會失敗。",
        "group": "move",
        "type": "poison",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -3,
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "poison"
            }
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -3,
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "poison"
            }
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -3,
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "poison"
            }
          }
        ],
        "notes": "「當對手陷入中毒或劇毒狀態時，會降低對手的攻擊、特攻和速度１階段；未陷入中毒狀態時會失敗」：條件用 targetStatusKind: poison（含劇毒），逐個對手判斷，只降低中毒中的對手。被動「寶可夢對中毒中的對手使出變化招式時能力下降效果３倍」（18108102）讓降低的階段變成３倍，所以直接編成各 −3。"
      },
      {
        "id": 12630,
        "name": "請離開！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊４階段。提高自己的命中率２階段。提高自己的擊中要害率３階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 98500,
      "name": "從改頭換面之前就很拿手之毒之衝擊",
      "desc": "對手的能力降低得越多，威力就越大。",
      "group": "sync",
      "type": "poison",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "enemy",
      "notes": "「對手的能力降低得越多，威力就越大」遊戲資料沒有倍率數字，依 Pasionavi 和 ScipocketEX，目標能力降幅合計每階 +120% ÷ 18，18 階達到 ×2.2。"
    },
    "max": {
      "id": 7048,
      "name": "超極巨臭氣沖天",
      "desc": "讓對手全體拍組陷入中毒狀態。",
      "group": "max",
      "type": "poison",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "status",
          "who": "opps",
          "kind": "toxic"
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「超極巨臭氣沖天」（毒、物理，7048，讓對手全體拍組陷入中毒狀態）、moveDynamax3Id 是「極巨防壁」（一般、變化，7039，讓我方變成下次傷害防禦狀態），第 2 招沒有招式。max 取第 1 招、和拍組同屬性的超極巨臭氣沖天，極巨防壁在 otherMax；極巨防壁的效果未編碼。被動「賦予對手中毒時賦予劇毒」（17064601，常駐）：我方讓對手陷入中毒時變成劇毒，所以直接編成劇毒（toxic）；引擎的「對手中毒」條件也包含劇毒。"
    },
    "otherMax": [
      {
        "id": 7039,
        "name": "極巨防壁",
        "desc": "讓我方變成下次傷害防禦狀態。",
        "group": "max",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "ally1",
        "notes": "「讓我方變成下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
      }
    ],
    "passives": [
      {
        "id": 18108102,
        "name": "寶可夢對中毒中的對手使出變化招式時能力下降效果３倍",
        "desc": "在寶可夢使出變化招式降低陷入中毒或劇毒狀態的對手的能力時，會讓該能力降低的階段變成３倍。",
        "notes": "「在寶可夢使出變化招式降低陷入中毒或劇毒狀態的對手的能力時，讓降低的階段變成３倍」：本組只有毒液陷阱符合，已直接編成毒液陷阱各項能力 −3（見該招式）。"
      },
      {
        "id": 17064501,
        "name": "對手中拍組極巨化招式後毒屬性抵抗↓Ｇ１",
        "desc": "當以對手為對象的拍組極巨化招式成功時，會降低對手全體拍組的毒屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterMax",
            "moveId": 7048,
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "poison",
                "n": -1
              }
            ]
          }
        ],
        "notes": "以對手為對象的拍組極巨化招式成功時，降低對手全體拍組的毒屬性抵抗１階段：afterMax 加 moveId 7048（超極巨臭氣沖天），極巨防壁（7039）是對我方用的，不發動。"
      },
      {
        "id": 17064601,
        "name": "賦予對手中毒時賦予劇毒",
        "desc": "除了特定情況之外，當我方讓對手陷入中毒狀態時，會變成讓對手陷入劇毒狀態。",
        "notes": "我方讓對手陷入中毒時變成劇毒：已直接把垃圾射擊的中毒、超極巨臭氣沖天的中毒編成劇毒（toxic）。"
      }
    ],
    "saPassive": {
      "id": 32010601,
      "name": "馬洛科蒙的優秀秘書",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。使出拍組極巨化招式後，會提高自己的下次物理招式威力增強２階段。",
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
          "on": "afterMax",
          "do": [
            {
              "op": "syncCd",
              "n": -2
            },
            {
              "op": "upNext",
              "who": "self",
              "cat": "phys",
              "n": 2
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、15011702 拍組極巨化招式後計數加速２、17074702 拍組極巨化招式後賦予物理增強２。"
    },
    "grid": [
      {
        "cell": 1026300000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026300001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1026300002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026300003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1026300004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026300005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1026300006,
        "x": 0, "y": 2, "z": -2,
        "name": "對手中毒時威力↑２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13012702,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1026300007,
        "x": 0, "y": 4, "z": -4,
        "name": "垃圾射擊：攻擊中毒中的對手時能力下降２階段９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 441,
        "effect": {
          "id": 18106609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "poison"
              },
              "moveId": 441,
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
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。"
      },
      {
        "cell": 1026300008,
        "x": 0, "y": 5, "z": -5,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
        "cell": 1026300009,
        "x": 0, "y": -2, "z": 2,
        "name": "對手中毒時拍組招式↑２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16013502,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1026300010,
        "x": -1, "y": -3, "z": 4,
        "name": "拍組極巨化招式後防禦下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18109502,
          "triggers": [
            {
              "on": "afterMax",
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
        "desc": "使出拍組極巨化招式後，會降低對手全體拍組的防禦２階段。"
      },
      {
        "cell": 1026300011,
        "x": 1, "y": -4, "z": 3,
        "name": "毒液陷阱：寶可夢出招後下次不消耗計量槽９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 599,
        "effect": {
          "id": 17044109,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 599,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1026300012,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1026300013,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026300014,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1026300015,
        "x": 3, "y": 1, "z": -4,
        "name": "垃圾射擊：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 441,
        "value": 1
      },
      {
        "cell": 1026300016,
        "x": 2, "y": 2, "z": -4,
        "name": "垃圾射擊：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 441,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 441,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1026300017,
        "x": 1, "y": 3, "z": -4,
        "name": "垃圾射擊：威力+1",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 441,
        "value": 1
      },
      {
        "cell": 1026300018,
        "x": 3, "y": 2, "z": -5,
        "name": "垃圾射擊：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 441,
        "value": 1
      },
      {
        "cell": 1026300019,
        "x": 2, "y": 3, "z": -5,
        "name": "垃圾射擊：招式後招式計量槽增加４",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 441,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 441,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1026300020,
        "x": 1, "y": 4, "z": -5,
        "name": "對手中毒時拍組招式↑５",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16013505,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1026300021,
        "x": 3, "y": 3, "z": -6,
        "name": "垃圾射擊：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 441,
        "value": 10
      },
      {
        "cell": 1026300022,
        "x": 2, "y": 4, "z": -6,
        "name": "對手中毒時威力↑３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012703,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1026300023,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026300024,
        "x": -3, "y": 1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026300025,
        "x": -2, "y": 0, "z": 2,
        "name": "垃圾射擊：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 441,
        "value": 1
      },
      {
        "cell": 1026300026,
        "x": -3, "y": 0, "z": 3,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1026300027,
        "x": -1, "y": -1, "z": 2,
        "name": "垃圾射擊：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 441,
        "value": 1
      },
      {
        "cell": 1026300028,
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
        "cell": 1026300029,
        "x": -3, "y": -1, "z": 4,
        "name": "招式計量槽填充：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19100,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1026300030,
        "x": -1, "y": -2, "z": 3,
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
        "cell": 1026300031,
        "x": -2, "y": -2, "z": 4,
        "name": "招式計量槽填充：招式後速度提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 18044102,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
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
        "desc": "招式成功時，會提高我方全體拍組的速度２階段。"
      },
      {
        "cell": 1026300032,
        "x": 2, "y": -1, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026300033,
        "x": 3, "y": -2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026300034,
        "x": 2, "y": -2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026300035,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1026300036,
        "x": 3, "y": -3, "z": 0,
        "name": "請離開！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12630,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12630,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12630,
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
        "cell": 1026300037,
        "x": 2, "y": -3, "z": 1,
        "name": "請離開！：招式後附帶回復９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12630,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1026300038,
        "x": 1, "y": -3, "z": 2,
        "name": "請離開！：招式後攻擊提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12630,
        "effect": {
          "id": 18045302,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12630,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1026300039,
        "x": 3, "y": -4, "z": 1,
        "name": "對手中毒傷害增加２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050302,
          "notes": "增加對手受到的中毒及劇毒傷害：持續傷害不在引擎模擬範圍內，未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的中毒及劇毒傷害。"
      },
      {
        "cell": 1026300040,
        "x": 2, "y": -4, "z": 2,
        "name": "極巨防壁：拍組極巨化招式後防禦提升Ｇ２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 7039,
        "effect": {
          "id": 18106502,
          "triggers": [
            {
              "on": "afterMax",
              "moveId": 7039,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "這格掛在極巨防壁（7039）上，只有使出極巨防壁當拍組極巨化招式時才會發動（我方全體防禦 +2）。"
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會提高我方全體拍組的防禦２階段。"
      },
      {
        "cell": 1026300041,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1026300042,
        "x": -2, "y": 3, "z": -1,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010101,
          "immune": [
            "poison",
            "toxic"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1026300043,
        "x": -1, "y": 3, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026300044,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026300045,
        "x": -2, "y": 4, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026300046,
        "x": -3, "y": 5, "z": -2,
        "name": "毒液陷阱：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 599,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 599,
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
        "cell": 1026300047,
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
        "cell": 1026300048,
        "x": -2, "y": 5, "z": -3,
        "name": "垃圾射擊：攻擊時賦予畏縮１",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 441,
        "effect": {
          "id": 17041301,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 441,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率畏縮，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有２０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1026300049,
        "x": -3, "y": 6, "z": -3,
        "name": "被攻擊時速度提升２階段９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18041309,
          "triggers": [
            {
              "on": "hitByMove",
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
        "desc": "受到招式攻擊時，會提高自己的速度２階段。"
      },
      {
        "cell": 1026300050,
        "x": -1, "y": 5, "z": -4,
        "name": "依對手能力降幅拍組招式威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014201,
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.067,
              "cap": 1.2,
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料 16014201：把這個目標對手所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）降低的階數加總，每階 +6.7%，最多 +120%；上升的不算。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1026300051,
        "x": -2, "y": 6, "z": -4,
        "name": "超極巨臭氣沖天：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7048,
        "value": 100
      },
      {
        "cell": 1026300052,
        "x": 0, "y": 3, "z": -3,
        "name": "從改頭換面之前就很拿手之毒之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98500,
        "value": 25
      },
      {
        "cell": 1026300053,
        "x": 0, "y": -3, "z": 3,
        "name": "從改頭換面之前就很拿手之毒之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98500,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        "notes": "塔專用潛能餅乾１（itemId 540000000428，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "key": "ex16010305",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000428，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "key": "ex17085605",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000428，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-07-16 核對 PoMaTools 的 _startDate（2023-07-16T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 support（2024-03-19 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "寶可夢名稱：Monster 表的 monsterBaseId 是 20056901，名稱表要用 MonsterBase 的 monsterNameId 20056900（灰塵山）查。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式取第 1 招「超極巨臭氣沖天」（moveDynamax1Id 7048）；引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。第 3 招「極巨防壁」（7039）在 otherMax，效果未編碼。",
      "被動「賦予對手中毒時賦予劇毒」：垃圾射擊（30%）與超極巨臭氣沖天的中毒都直接編成劇毒（toxic）；「對手中毒」類條件（targetStatusKind: poison）也包含劇毒。劇毒的持續傷害與「對手中毒傷害增加２」不模擬。",
      "毒液陷阱：只有對手中毒或劇毒時才有效，條件用 targetStatusKind: poison 逐個對手判斷；中毒中的對手攻擊、特攻、速度各 −3（被動「寶可夢對中毒中的對手使出變化招式時能力下降效果３倍」把 1 階變成 3 階）。",
      "被動「對手中拍組極巨化招式後毒屬性抵抗↓Ｇ１」編成超極巨臭氣沖天後降低對手全體毒屬性抵抗１階段（rebuff，afterMax 加 moveId 7048；極巨防壁不發動）。",
      "超覺醒被動「馬洛科蒙的優秀秘書」（TrainerSpecialAwaking 32010601，超覺醒 5 解鎖）：首次上場時拍組倒數 −1、使出拍組極巨化招式後倒數 −2、下次物理招式威力增強 +2。",
      "請離開！：拍組倒數 −1、自己攻擊 +4、命中率 +2、擊中要害率 +3。招式計量槽填充：增加 3 條計量槽。",
      "「對手中毒時威力↑」「對手中毒時拍組招式↑」依通用規則等級 × 10%（遊戲資料沒有倍率數字）；「依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%；「依對手能力降幅拍組招式威力提升」依官方效果資料 16014201：每階 +6.7%，最多 +120%；從改頭換面之前就很拿手之毒之衝擊的對手能力降幅用 syncByTotalStages。",
      "石盤有機率的效果（招式後招式計量槽增加２／３／４ 30%／40%／50%、招式後招式次數回復２ 30%、垃圾射擊攻擊時賦予畏縮１ 20%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "石盤「垃圾射擊：攻擊中毒中的對手時能力下降２階段９」為隨機降低七項能力之一，依「隨機抽選的效果」設定（預設當作沒發生）。未編碼：石盤「請離開！：招式後附帶回復９」「對手中毒傷害增加２」不影響輸出或引擎沒有對應機制。「極巨防壁：拍組極巨化招式後防禦提升Ｇ２」編成 afterMax 加 moveId 7039，選極巨防壁時我方全體防禦 +2。",
      "專屬幸運技能：塔專用潛能餅乾１三選一（擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５，itemId 540000000428，PotentialLot 707006）；數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
