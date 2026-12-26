/* 小勝（2024春季）＆藏飽栗鼠 — 來源：brybry 遊戲資料表（trainerId 10242400000，2026-12-14 取得，首次推出 2024-02-09）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10242400000",
    "releaseDate": "2024-02-09",
    "name": "小勝（2024春季）＆藏飽栗鼠",
    "short": "小勝（2024春季）",
    "mon": "藏飽栗鼠",
    "type": "normal",
    "weak": "fighting",
    "role": "support",
    "exRole": "tech",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "一般",
      "伽勒爾",
      "主角",
      "季節服裝",
      "烹飪"
    ],
    "themeSkills": [
      {"tag": "一般", "hp": 60},
      {"tag": "伽勒爾", "hp": 13},
      {"tag": "主角", "hp": 13},
      {"tag": "季節服裝", "hp": 15},
      {"tag": "烹飪", "hp": 15}
    ],
    "stats": {
      "hp": [
        106,
        185,
        260,
        557,
        621,
        685,
        877
      ],
      "atk": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "def": [
        14,
        52,
        88,
        231,
        259,
        287,
        371
      ],
      "spa": [
        21,
        57,
        90,
        222,
        250,
        278,
        362
      ],
      "spd": [
        12,
        49,
        85,
        228,
        256,
        284,
        368
      ],
      "spe": [
        10,
        41,
        71,
        192,
        216,
        240,
        312
      ]
    },
    "moves": [
      {
        "id": 33,
        "name": "撞擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 25,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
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
        ]
      },
      {
        "id": 6046,
        "name": "強力打嗝",
        "desc": "【開放條件】自己的「文柚果」的剩餘次數在２以下時【封印條件】自己的「文柚果」的剩餘次數為３時攻擊必定會命中。降低對手的攻擊、防禦、特攻和特防２階段。讓對手陷入劇毒狀態。",
        "group": "buddy",
        "type": "poison",
        "cat": "spec",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "requires": {
          "k": "usesLeft",
          "moveId": 18500,
          "max": 2
        },
        "requiresLabel": "自己的「文柚果」的剩餘次數在２以下時",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -2
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -2
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic"
          }
        ],
        "notes": "開放條件「自己的「文柚果」的剩餘次數在２以下時」以 requires 的 usesLeft max 2 表示，看剩下的次數，所以小小偷吃一下沒使出文柚果就扣掉的次數也算；封印條件（剩餘次數為 3 時）是同一條件的反面，次數被回復到 3 次時會再封印。PoMaTools 和 PasioNavi（move_uses_active，看剩餘次數）一致（2026-12-19 核對）。"
      },
      {
        "id": 12424,
        "name": "首先是備料！",
        "desc": "提高我方全體拍組的防禦和特防２階段。讓我方全體拍組變成附帶回復狀態。",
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
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          }
        ],
        "notes": "「讓我方全體拍組變成附帶回復狀態」是持續回復 HP，不影響輸出，未編碼。"
      }
    ],
    "sync": {
      "id": 105200,
      "name": "傳達料理樂趣之一般衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 99015401,
        "name": "小小偷吃一下",
        "desc": "受到招式或拍組招式攻擊後，在自己的ＨＰ剩下一半以下時，會讓自己有樹果效果的招式的使用次數減少１次並且發揮下列所有效果。回復自己的ＨＰ，約為自己最大ＨＰ的４０％。讓自己變成挺住狀態。",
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
                    "percent": 40
                  }
                ]
              }
            ]
          }
        ],
        "notCounted": "挺住狀態：不計算我方受到的傷害。",
        "notes": "「文柚果」還有使用次數時才發動，並扣掉 1 次。官方資料沒有「只發動一次」的標記（說明也沒寫「首次」），所以還有次數就每次都發動。受到攻擊後的 HP 由使用者輸入，所以 HP 降到一半以下就當作受到攻擊。"
      },
      {
        "id": 99015501,
        "name": "還有剩，儘管吃！",
        "desc": "當自己有樹果效果的招式的使用次數不為０且使出招式攻擊成功時，會提高我方全體拍組的攻擊、特攻、擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "hasUse",
              "moveId": 18500
            },
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "atk",
                "n": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spa",
                "n": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 1
              }
            ]
          }
        ],
        "notes": "條件「自己有樹果效果的招式（文柚果 18500）的使用次數不為０」以 hasUse 表示；「使出招式攻擊成功時」編為寶可夢招式／同步招式命中（afterAttackHit），拍組招式命中時不發動。"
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
        "cell": 1024240000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024240001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024240002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024240003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024240004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024240005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024240006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024240007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024240008,
        "x": 1, "y": 2, "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "撞擊：威力+3",
        "kind": "power",
        "moveId": 33,
        "value": 3
      },
      {
        "cell": 1024240009,
        "x": 3, "y": 1, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "撞擊：威力+3",
        "kind": "power",
        "moveId": 33,
        "value": 3
      },
      {
        "cell": 1024240010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "撞擊：威力+3",
        "kind": "power",
        "moveId": 33,
        "value": 3
      },
      {
        "cell": 1024240011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "撞擊：威力+3",
        "kind": "power",
        "moveId": 33,
        "value": 3
      },
      {
        "cell": 1024240012,
        "x": 3, "y": 2, "z": -5,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024240013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "首次ＨＰ減半時閃避率提升２",
        "kind": "passive",
        "effect": {
          "id": 18041402,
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
          "notes": "「在自己的ＨＰ首次剩下一半以下時」以 firstHalfHp 觸發（HP 第一次降到 50% 以下）。"
        },
        "encoded": true,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會提高自己的閃避率２階段。"
      },
      {
        "cell": 1024240014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時攻擊提升Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 18111509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1024240015,
        "x": 3, "y": 3, "z": -6,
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
        "cell": 1024240016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時特攻提升Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 18111609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1024240017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024240018,
        "x": -3, "y": 0, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024240019,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "撞擊：威力+3",
        "kind": "power",
        "moveId": 33,
        "value": 3
      },
      {
        "cell": 1024240020,
        "x": -2, "y": -1, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "撞擊：威力+3",
        "kind": "power",
        "moveId": 33,
        "value": 3
      },
      {
        "cell": 1024240021,
        "x": -3, "y": -1, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "撞擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 33,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 33,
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
        "cell": 1024240022,
        "x": -1, "y": -2, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1024240023,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "危機時減輕物理傷害２",
        "kind": "passive",
        "effect": {
          "id": 13020202,
          "notes": "危機時減輕受到物理招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "在陷入危機時，會減輕受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1024240024,
        "x": -3, "y": -2, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時命中率下降４",
        "kind": "passive",
        "effect": {
          "id": 18049104,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的命中率１階段。"
      },
      {
        "cell": 1024240025,
        "x": -1, "y": -3, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "文柚果：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 18500,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1024240026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024240027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024240028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024240029,
        "x": 3, "y": -4, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "強力打嗝：威力+3",
        "kind": "power",
        "moveId": 6046,
        "value": 3
      },
      {
        "cell": 1024240030,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "強力打嗝：威力+3",
        "kind": "power",
        "moveId": 6046,
        "value": 3
      },
      {
        "cell": 1024240031,
        "x": 1, "y": -4, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "強力打嗝：威力+3",
        "kind": "power",
        "moveId": 6046,
        "value": 3
      },
      {
        "cell": 1024240032,
        "x": 3, "y": -5, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024240033,
        "x": 2, "y": -5, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "攻擊時賦予混亂４",
        "kind": "passive",
        "effect": {
          "id": 17047404,
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "cell": 1024240034,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "異常無效",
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
          "notes": "對手的招式或被動造成異常狀態時會擋下來（麻痺、中毒、劇毒、灼傷、睡眠、冰凍）。"
        },
        "encoded": true,
        "desc": "不會陷入異常狀態。"
      },
      {
        "cell": 1024240035,
        "x": 3, "y": -6, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "攻擊時速度提升Ｇ５",
        "kind": "passive",
        "effect": {
          "id": 18093805,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1,
                  "chance": 0.6
                }
              ]
            }
          ],
          "notes": "等級 5 → ６０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有６０％的機率會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1024240036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時招式計量槽增加９",
        "kind": "passive",
        "effect": {
          "id": 12020409,
          "triggers": [
            {
              "on": "hitByMove",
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
        "desc": "受到招式攻擊時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024240037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024240038,
        "x": -1, "y": 2, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "防禦下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1024240039,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "強力打嗝：威力+3",
        "kind": "power",
        "moveId": 6046,
        "value": 3
      },
      {
        "cell": 1024240040,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "強力打嗝：威力+3",
        "kind": "power",
        "moveId": 6046,
        "value": 3
      },
      {
        "cell": 1024240041,
        "x": -1, "y": 3, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "強力打嗝：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 6046,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6046,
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
        "cell": 1024240042,
        "x": -3, "y": 4, "z": -1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "幽靈屬性防守",
        "kind": "passive",
        "effect": {
          "id": 24011401,
          "notes": "可減輕受到幽靈屬性招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到幽靈屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1024240043,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "首先是備料！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12424,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12424,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12424,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級 2 → 30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024240044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首先是備料！：出招後防禦特防提升Ｇ９",
        "kind": "passive",
        "moveId": 12424,
        "effect": {
          "id": 18112809,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 12424,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式「首先是備料！」上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的防禦和特防１階段。"
      },
      {
        "cell": 1024240045,
        "x": -3, "y": 5, "z": -2,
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
          ],
          "notes": "首次使出拍組招式時倒數 −1（＝第二次拍組招式少 1 次行動）。引擎先把倒數重設成起始值，再觸發 afterSync，所以這個 −1 會保留。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024240046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "傳達料理樂趣之一般衝擊：威力+25",
        "kind": "power",
        "moveId": 105200,
        "value": 25
      },
      {
        "cell": 1024240047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "傳達料理樂趣之一般衝擊：威力+25",
        "kind": "power",
        "moveId": 105200,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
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
        "notes": "塔專用潛能餅乾（itemId 540000000473，PotentialLot 707005，三選一之一；PoMaTools 顯示的塔餅乾 itemId 是 540000000139，這裡以遊戲資料的 PotentialItem 為準）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
        "notes": "塔專用潛能餅乾（itemId 540000000473，三選一之一）。"
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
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
        "notes": "塔專用潛能餅乾（itemId 540000000473，三選一之一）。"
      }
    ],
    "notes": [
      "分類 seasonal（Trainer 表 exclusivity 3、scoutMethod 1；PoMaTools meta.exclusivity 3）。首次推出日期 2024-02-09 取自 PoMaTools sync_meta_list 的 meta._startDate（1707458400000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "體系 Trainer 表 role 2（引擎 support）。exRole：Trainer 表沒有 exRole／EX 欄位，採 PoMaTools（meta.exRole 3，hasEX true，_exRoleDate 與 _startDate 相同），依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 exRole tech。",
      "沒有極巨化、超級進化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有這組、PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false），所以 max、saPassive 為 null。",
      "寶可夢是藏飽栗鼠（MonsterBase formId 0，沒有形態變化）。Trainer 表與 PoMaTools 的屬性（一般）、弱點（格鬥）一致。",
      "文柚果（18500）是 Move.user 為寶可夢、u3 為 2 的道具招式（group item，不耗計量槽，使用次數 3 次，回復約 20% 最大 HP，以 healMaxHp 表示）；首先是備料！（12424）是訓練家招式（使用次數 2 次）。石盤掛在首先是備料！上的「招式後招式次數回復２」「出招後防禦特防提升Ｇ９」依規則用 afterTrainer 觸發；「招式後招式次數回復２」為 30% 機率，依「有機率的追加效果」設定表示。",
      "強力打嗝是同步招式（buddy，使用次數 2 次，必中）：開放條件以 requires 表示（見該招式備註）；「降低對手的攻擊、防禦、特攻和特防２階段」「讓對手陷入劇毒狀態」都是 100% 效果。",
      "沒有模擬的效果：小小偷吃一下的挺住狀態、「危機時減輕物理傷害２」「幽靈屬性防守」「ＨＰ回復招式回復量增加１」（引擎不計我方受到的傷害，也沒有回復量增加的加成）、首先是備料！的附帶回復狀態。",
      "機率效果依「有機率的追加效果」設定表示（預設當作沒發生）：「招式後招式計量槽增加３」（40%）、「攻擊時命中率下降４」「攻擊時賦予混亂４」（50%）、「攻擊時速度提升Ｇ５」（60%）。「攻擊時攻擊／特攻提升Ｇ９」視為必定發動，編為使出招式攻擊成功時我方全體該能力 +1。",
      "「異常無效」以 immune（麻痺、中毒、劇毒、灼傷、睡眠、冰凍）表示，「解除妨害狀態」以 cureFirst interference 表示，「防禦下降無效」以 statImmune def 表示；這三項只在模擬器的對手對我方施加狀態時有作用。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000473，PotentialLot 707005 三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
