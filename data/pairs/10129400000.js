/* 希嘉娜（怪盜）＆狐大盜 — 來源：brybry 遊戲資料表（trainerId 10129400000，2026-12-14 取得，首次推出 2023-04-13）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10129400000",
    "releaseDate": "2023-04-13",
    "name": "希嘉娜（怪盜）＆狐大盜",
    "short": "希嘉娜（怪盜）",
    "mon": "狐大盜",
    "type": "dark",
    "weak": "bug",
    "role": "tech",
    "rarity": 5,
    "category": "special",
    "exRole": null,
    "tags": [
      "惡",
      "豐緣",
      "特別服裝",
      "披風",
      "宇宙中心"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "type": "dark",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "豐緣",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "特別服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "披風",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "宇宙中心",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        98,
        171,
        240,
        515,
        575,
        635,
        815
      ],
      "atk": [
        17,
        73,
        127,
        336,
        380,
        424,
        556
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
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        14,
        38,
        59,
        147,
        167,
        187,
        247
      ],
      "spe": [
        15,
        52,
        88,
        231,
        259,
        287,
        371
      ]
    },
    "moves": [
      {
        "id": 242,
        "name": "咬碎",
        "desc": "有２０％的機率會降低對手的防禦１階段。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 0.2
          }
        ]
      },
      {
        "id": 19011,
        "name": "力量強化Ｇ",
        "desc": "提高我方全體拍組的攻擊２階段。",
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
            "stat": "atk",
            "n": 2
          }
        ]
      },
      {
        "id": 6014,
        "name": "強奪之暗襲要害",
        "desc": "【開放條件】對手的場地上有惡屬性抵抗降低的寶可夢時【封印條件】對手的場地上變為沒有惡屬性抵抗降低的寶可夢時攻擊必定會命中。當對手的能力處於提高狀態時，會讓自己的能力也同等提高，並讓對手的能力回到初始狀態後攻擊。除了特定情況之外，只要攻擊命中就必定會擊中要害。讓對手場地變成能力無法提升狀態。",
        "group": "buddy",
        "type": "dark",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "requires": {
          "k": "enemyRebuff",
          "type": "dark"
        },
        "requiresLabel": "對手的場地上有惡屬性抵抗降低的寶可夢時",
        "alwaysCrit": true,
        "beforeHit": [
          {
            "op": "stealRaises",
            "who": "hitTargets"
          }
        ],
        "onUse": [
          {
            "op": "noRaiseField"
          }
        ],
        "notes": "Move 標籤 SureHit：攻擊必定會命中（引擎本來就當作命中）。「只要攻擊命中就必定會擊中要害」（對手有擊中要害無效被動時除外）用 alwaysCrit 表示。「…並讓對手的能力回到初始狀態後攻擊」：stealRaises 放在 beforeHit，在傷害之前發揮；打到好幾隻時，每隻提高的能力都加到自己身上（照 PasioNavi）。「讓對手場地變成能力無法提升狀態」：noRaiseField。"
      },
      {
        "id": 11298,
        "name": "你抓得到我嗎？",
        "desc": "讓我方場地變成能力下降防禦狀態。提高自己的閃避率１階段。提高自己的擊中要害率２階段。",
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
            "op": "statGuardField"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 1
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
      "id": 96800,
      "name": "收下勝利之惡之衝擊",
      "desc": "自己的能力提高得越多，威力就越大。",
      "group": "sync",
      "type": "dark",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "self",
      "notes": "「自己的能力提高得越多，威力就越大」：遊戲資料沒有倍率數字，依 ScipocketEX，自己能力升幅（含要害率）合計每階 +1/15，18 階達到 ×2.2。"
    },
    "max": null,
    "passives": [
      {
        "id": 17063301,
        "name": "首次訓練家招式後賦予對手惡屬性抵抗↓Ｇ",
        "desc": "在訓練家首次使出招式時，會降低對手全體拍組的惡屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "firstForTrigger": true,
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "dark",
                "n": -1
              }
            ]
          }
        ],
        "notes": "「在訓練家首次使出招式時」依自己的訓練家招式解讀（afterTrainer，只發動第一次）。"
      },
      {
        "id": 17063409,
        "name": "攻擊能力非提升的對手時下次不消耗計量槽９",
        "desc": "當對手沒有處於提高狀態的能力且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "targetNotRaised",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1012940000,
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
        "cell": 1012940001,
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
        "cell": 1012940002,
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
        "cell": 1012940003,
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
        "cell": 1012940004,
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
        "cell": 1012940005,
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
        "cell": 1012940006,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012940007,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012940008,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012940009,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "咬碎：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 242,
        "value": 3
      },
      {
        "cell": 1012940010,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "咬碎：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 242,
        "value": 3
      },
      {
        "cell": 1012940011,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "咬碎：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 242,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 242,
              "requireHit": true,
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
        "cell": 1012940012,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012940013,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "咬碎：下降機率提升２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 242,
        "effect": {
          "id": 22010302,
          "statDropChanceMultiplier": 3,
          "notes": "下降機率提升２：依官方效果資料 22010302，成功率變成 3 倍。只提高咬碎本身的追加效果：咬碎的防禦−1 20% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1012940014,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "依對手防禦降幅威力↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013801,
          "power": [
            {
              "scope": "move",
              "stat": "def",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013801）：對手防禦每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1012940015,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "咬碎：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 242,
        "value": 3
      },
      {
        "cell": 1012940016,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "咬碎：攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 242,
        "effect": {
          "id": 18040709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 242,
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
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1012940017,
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
        "cell": 1012940018,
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
        "cell": 1012940019,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "咬碎：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 242,
        "value": 3
      },
      {
        "cell": 1012940020,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "力量強化Ｇ：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19011,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19011,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19011,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012940021,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "咬碎：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 242,
        "value": 3
      },
      {
        "cell": 1012940022,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "首次危機時下次效果絕佳威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17044901,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時， 會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1012940023,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "首次危機時閃避率提升３",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18042603,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 3
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）；閃避率不影響招式的傷害，但提高的階數算進自己的拍組招式（每階 +1/15）和「依能力升幅拍組招式↑」，也算一次能力提高（allyStatUp）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會提高自己的閃避率３階段。"
      },
      {
        "cell": 1012940024,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "對手非能力上昇時威力提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13017303,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "targetNotRaised"
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%）。條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
        },
        "encoded": true,
        "desc": "當對手沒有處於提高狀態的能力時，會提高自己的招式的威力。"
      },
      {
        "cell": 1012940025,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "攻擊能力非提升的對手時賦予畏縮６",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17063906,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": "targetNotRaised",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.7
                }
              ]
            }
          ],
          "notes": "70％機率畏縮，依「有機率的追加效果」設定（預設當作沒發生）。條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
        },
        "encoded": true,
        "desc": "當對手沒有處於提高狀態的能力且使出招式攻擊成功時，有７０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1012940026,
        "x": 2,
        "y": -1,
        "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012940027,
        "x": 3,
        "y": -2,
        "z": -1,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1012940028,
        "x": 2,
        "y": -2,
        "z": 0,
        "name": "強奪之暗襲要害：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6014,
        "value": 2
      },
      {
        "cell": 1012940029,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "強奪之暗襲要害：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6014,
        "value": 2
      },
      {
        "cell": 1012940030,
        "x": 3,
        "y": -3,
        "z": 0,
        "name": "攻擊下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020101,
          "statImmune": [
            "atk"
          ]
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1012940031,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "強奪之暗襲要害：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6014,
        "value": 2
      },
      {
        "cell": 1012940032,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "能力無法提升時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19024603,
          "extends": [
            {
              "field": "oppNoRaise",
              "sec": 30
            }
          ],
          "notes": "能力無法提升時間延長３以 30 秒表示（階級 ３ × 10 秒，和其他「時間延長」相同）。"
        },
        "encoded": true,
        "desc": "對手場地變成能力無法提升狀態的瞬間在場上時，會延長能力無法提升狀態的持續時間。"
      },
      {
        "cell": 1012940033,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "首次拍組招式後下次效果絕佳威力提升",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17045101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1012940034,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "依能力升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012401,
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.067,
              "includeCrit": true,
              "cap": 1.2
            }
          ],
          "notes": "依官方效果資料 16012401：把自己所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率、要害率）提升的階數加總，每階 +6.7%，最多 +120%；降低的不算。"
        },
        "encoded": true,
        "desc": "自己的能力提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1012940035,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012940036,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010901,
          "immune": [
            "trap"
          ]
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1012940037,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "強奪之暗襲要害：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6014,
        "value": 2
      },
      {
        "cell": 1012940038,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "強奪之暗襲要害：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6014,
        "value": 2
      },
      {
        "cell": 1012940039,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012940040,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012940041,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "你抓得到我嗎？：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11298,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11298,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11298,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012940042,
        "x": -2,
        "y": 5,
        "z": -3,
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
        "cell": 1012940043,
        "x": -3,
        "y": 6,
        "z": -3,
        "name": "你抓得到我嗎？：招式後５種能力中其中１種↑９",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11298,
        "effect": {
          "id": 18107409,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11298,
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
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
          "notes": "「攻擊、防禦、特攻、特防、速度中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊、防禦、特攻、特防、速度中的一種能力１階段。"
      },
      {
        "cell": 1012940044,
        "x": -1,
        "y": 5,
        "z": -4,
        "name": "拍組招式後場地招式計量槽加速",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19023901,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1012940045,
        "x": -2,
        "y": 6,
        "z": -4,
        "name": "對手能力非提升時拍組招式↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16016309,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "targetNotRaised"
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%）。條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
        },
        "encoded": true,
        "desc": "當對手沒有處於提高狀態的能力時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1012940046,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "收下勝利之惡之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 96800,
        "value": 25
      },
      {
        "cell": 1012940047,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "收下勝利之惡之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 96800,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        ]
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
        ]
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
                "who": "self",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ]
      }
    ],
    "notes": [
      "分類 special（Trainer 表 exclusivity 4、scoutMethod 1；PoMaTools meta.exclusivity 4）。體系 技術型（Trainer.role 3，引擎 tech）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；PoMaTools meta.exRole 為 −1（還沒有 EX 體系），所以 exRole 是 null；PoMaTools 的 hasEX 為 true（有 EX 立繪）。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2023-04-13 取自 PoMaTools 的 _startDate（1681365600000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false），所以 max、saPassive 為 null。Trainer 表與 PoMaTools 的屬性（惡）、弱點（蟲）一致。",
      "強奪之暗襲要害的開放條件「對手的場地上有惡屬性抵抗降低的寶可夢時」用 enemyRebuff 指定 dark；這組自己有被動「首次訓練家招式後賦予對手惡屬性抵抗↓Ｇ」：自己的訓練家招式（你抓得到我嗎？）第一次使出後降低對手全體的惡屬性抵抗１階段，剛好打開這一招。",
      "石盤「你抓得到我嗎？：招式後５種能力中其中１種↑９」提升的是隨機一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。沒有模擬的效果：擊中要害無效（只影響我方受到的傷害）。首次危機時閃避率提升３、解除異常狀態、攻擊下降無效、束縛無效用引擎的 firstPinch／cureFirst／statImmune／immune 表示。「咬碎：下降機率提升２」依官方效果資料編成 ×３（咬碎降低防禦 20％ → 60％）。",
      "「對手沒有處於提高狀態的能力」類的被動和石盤（攻擊能力非提升的對手時下次不消耗計量槽９、賦予畏縮６，對手非能力上昇時威力提升３，對手能力非提升時拍組招式↑９）用條件 targetNotRaised 表示（目標現在沒有任何一項能力階級是正的）；威力類依官方效果資料（威力提升３＝ +30％、拍組招式↑９＝ +90％）。「依對手防禦降幅威力↑」依官方效果資料 13013801，招式每階 +5%、最多 +30%。",
      "力量強化Ｇ是寶可夢的道具類招式、你抓得到我嗎？是訓練家招式，綁在它們身上的石盤效果用 afterTrainer 加 moveId。攻擊能力非提升的對手時賦予畏縮６的 70％、招式後招式計量槽增加３的 40％、招式後招式次數回復２的 30％和咬碎降低防禦 20％依設定「有機率的追加效果」當作沒發生或發生。",
      "專屬幸運技能（塔專用潛能餅乾，道具 540000000411，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
