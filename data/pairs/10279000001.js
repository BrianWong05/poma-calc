/* 小驅＆伊布 — 來源：brybry 遊戲資料表（trainerId 10279000001，2026-12-14 取得，首次推出 2025-11-21）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10279000001",
    "releaseDate": "2025-11-21",
    "name": "小驅＆伊布",
    "short": "小驅",
    "mon": "伊布",
    "type": "normal",
    "weak": "fighting",
    "role": "tech",
    "exRole": "support",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "一般",
      "關都",
      "主角",
      "真新鎮"
    ],
    "themeSkills": [
      {
        "tag": "一般",
        "hp": 24,
        "type": "normal",
        "atk": 24
      },
      {
        "tag": "關都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "真新鎮",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        96,
        172,
        244,
        530,
        590,
        650,
        830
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
        11,
        31,
        49,
        126,
        142,
        158,
        206
      ],
      "spa": [
        17,
        73,
        127,
        336,
        380,
        424,
        556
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
        10,
        49,
        85,
        228,
        260,
        292,
        388
      ]
    },
    "moves": [
      {
        "id": 29,
        "name": "頭錘",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 53,
        "acc": 100,
        "gauge": 2,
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
        "id": 45,
        "name": "叫聲",
        "desc": "降低對手的攻擊１階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          }
        ]
      },
      {
        "id": 129,
        "name": "高速星星",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "normal",
        "cat": "spec",
        "power": 57,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "notes": "Move 標籤 SureHit：攻擊必定會命中（引擎本來就當作命中）。"
      },
      {
        "id": 12798,
        "name": "全速衝刺Go！",
        "desc": "提高自己的攻擊和特攻３階段。提高我方全體拍組的擊中要害率２階段。提高我方全體拍組的下次物理招式威力增強２階段。",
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
            "who": "self",
            "stat": "atk",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 3
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 124200,
      "name": "寄望可能性之一般衝擊",
      "desc": "對手的防禦降低得越多，威力就越大。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "def"
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 99037101,
        "name": "九彩屬性齊聚頂",
        "desc": "首次使出拍組招式時，會分別降低對手全體拍組的下列所有屬性抵抗１階段。・一般・火・水・電・草・冰・超能力・惡・妖精",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "type": "normal",
                "who": "opps",
                "n": -1
              },
              {
                "op": "rebuff",
                "type": "fire",
                "who": "opps",
                "n": -1
              },
              {
                "op": "rebuff",
                "type": "water",
                "who": "opps",
                "n": -1
              },
              {
                "op": "rebuff",
                "type": "electric",
                "who": "opps",
                "n": -1
              },
              {
                "op": "rebuff",
                "type": "grass",
                "who": "opps",
                "n": -1
              },
              {
                "op": "rebuff",
                "type": "ice",
                "who": "opps",
                "n": -1
              },
              {
                "op": "rebuff",
                "type": "psychic",
                "who": "opps",
                "n": -1
              },
              {
                "op": "rebuff",
                "type": "dark",
                "who": "opps",
                "n": -1
              },
              {
                "op": "rebuff",
                "type": "fairy",
                "who": "opps",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 19061901,
        "name": "拍組招式後變成淨空領域",
        "desc": "使出拍組招式後，會將領域變成淨空領域。（淨空領域會提高一般屬性的攻擊的威力。）",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "zone",
                "type": "normal",
                "ex": false
              }
            ]
          }
        ]
      },
      {
        "id": 18126409,
        "name": "對手中寶可夢招式及拍組招式後防禦特防２↓９",
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的防禦和特防２階段。在使出以對手為對象的拍組招式後，會降低對手的防禦和特防２階段。",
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
                "stat": "spd",
                "n": -2
              }
            ]
          },
          {
            "on": "afterMove",
            "moveId": 45,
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
                "stat": "spd",
                "n": -2
              }
            ]
          },
          {
            "on": "afterSync",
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
                "stat": "spd",
                "n": -2
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1027900100,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1027900101,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1027900102,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1027900103,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1027900104,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1027900105,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1027900106,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1027900107,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1027900108,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1027900109,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "passive",
        "name": "混亂無效",
        "effect": {
          "id": 17010701,
          "immune": [
            "confusion"
          ]
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1027900110,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "moveId": 29,
        "kind": "power",
        "value": 4,
        "name": "頭錘：威力+4"
      },
      {
        "cell": 1027900111,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "moveId": 29,
        "kind": "power",
        "value": 4,
        "name": "頭錘：威力+4"
      },
      {
        "cell": 1027900112,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "moveId": 29,
        "kind": "power",
        "value": 4,
        "name": "頭錘：威力+4"
      },
      {
        "cell": 1027900113,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 12798,
        "kind": "passive",
        "name": "全速衝刺Go！：招式後要害率提升１",
        "effect": {
          "id": 18094401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12798,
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
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1027900114,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 29,
        "kind": "passive",
        "name": "頭錘：妨害機率提升１",
        "effect": {
          "id": 22010201,
          "moveId": 29,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２，頭錘的畏縮 30% 變 60%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1027900115,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "moveId": 12798,
        "kind": "passive",
        "name": "全速衝刺Go！：招式後招式次數回復３",
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12798,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12798,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1027900116,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "moveId": 29,
        "kind": "passive",
        "name": "頭錘：攻擊時速度下降２階段９",
        "effect": {
          "id": 18102909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 29,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -2
                }
              ]
            }
          ],
          "notes": "等級 9 的「攻擊時…」機率為 100%（說明文也沒有寫機率）。對手速度不影響傷害。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度２階段。"
      },
      {
        "cell": 1027900117,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1027900118,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1027900119,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1027900120,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "moveId": 29,
        "kind": "power",
        "value": 4,
        "name": "頭錘：威力+4"
      },
      {
        "cell": 1027900121,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "moveId": 29,
        "kind": "power",
        "value": 4,
        "name": "頭錘：威力+4"
      },
      {
        "cell": 1027900122,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "淨空領域時ＨＰ回復１",
        "effect": {
          "id": 11013701,
          "notes": "回復自己的ＨＰ不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為淨空領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1027900123,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "moveId": 29,
        "kind": "passive",
        "name": "頭錘：招式後招式計量槽增加３",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 29,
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
        "cell": 1027900124,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手抵抗↓時威力提升Ｇ２",
        "effect": {
          "id": 16017702,
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": "targetRebuff"
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；「攻擊對象的屬性抵抗降低」以對手有任一屬性抵抗被降低近似。"
        },
        "encoded": true,
        "desc": "當攻擊對象的屬性抵抗降低時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1027900125,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "淨空領域時擊中要害無效Ｇ",
        "effect": {
          "id": 21011301,
          "notes": "淨空領域時對手的攻擊不會擊中我方全體拍組的要害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為淨空領域時，對手的攻擊不會擊中我方全體拍組的要害。"
      },
      {
        "cell": 1027900126,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1027900127,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1027900128,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1027900129,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "moveId": 129,
        "kind": "power",
        "value": 4,
        "name": "高速星星：威力+4"
      },
      {
        "cell": 1027900130,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 129,
        "kind": "power",
        "value": 4,
        "name": "高速星星：威力+4"
      },
      {
        "cell": 1027900131,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "淨空領域時招式計量槽加速２",
        "effect": {
          "id": 12012202,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "normal"
              }
            }
          ],
          "notes": "淨空領域時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當領域為淨空領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1027900132,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "寶可夢變化招式後攻擊下降Ｇ９",
        "effect": {
          "id": 18095809,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「在寶可夢使出的變化招式成功時」依 afterMove cat status 編碼；小驅的寶可夢變化招式只有叫聲。"
        },
        "encoded": true,
        "desc": "在寶可夢使出的變化招式成功時，會降低對手全體拍組的攻擊１階段。"
      },
      {
        "cell": 1027900133,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "moveId": 45,
        "kind": "passive",
        "name": "叫聲：招式後招式計量槽增加３",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 45,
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
        "cell": 1027900134,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後賦予物理／特殊增強(１)Ｇ９",
        "effect": {
          "id": 17085509,
          "triggers": [
            {
              "on": "afterSync",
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
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1027900135,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1027900136,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1027900137,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1027900138,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "攻擊下降無效",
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
        "cell": 1027900139,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "moveId": 129,
        "kind": "power",
        "value": 4,
        "name": "高速星星：威力+4"
      },
      {
        "cell": 1027900140,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "moveId": 129,
        "kind": "power",
        "value": 4,
        "name": "高速星星：威力+4"
      },
      {
        "cell": 1027900141,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "moveId": 129,
        "kind": "power",
        "value": 4,
        "name": "高速星星：威力+4"
      },
      {
        "cell": 1027900142,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "依對手防禦降幅威力↑",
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
        "cell": 1027900143,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 129,
        "kind": "passive",
        "name": "高速星星：招式後招式計量槽增加３",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 129,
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
        "cell": 1027900144,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後計數加速１",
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
        "cell": 1027900145,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手特防降幅拍組招式↑",
        "effect": {
          "id": 16011601,
          "power": [
            {
              "scope": "sync",
              "stat": "spd",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011601），對手特防 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1027900146,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "moveId": 124200,
        "kind": "power",
        "value": 25,
        "name": "寄望可能性之一般衝擊：威力+25"
      },
      {
        "cell": 1027900147,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "moveId": 124200,
        "kind": "power",
        "value": 25,
        "name": "寄望可能性之一般衝擊：威力+25"
      },
      {
        "cell": 1027900148,
        "energy": 0,
        "orbs": 5,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 20,
        "name": "防禦+20"
      },
      {
        "cell": 1027900149,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時能力下降９",
        "effect": {
          "id": 18041609,
          "triggers": [
            {
              "on": "afterAttackHit",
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
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1027900150,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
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
        "cell": 1027900151,
        "energy": 0,
        "orbs": 5,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 20,
        "name": "特防+20"
      },
      {
        "cell": 1027900152,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時物理／特殊增強Ｇ２",
        "effect": {
          "id": 17100502,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 2
                },
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1027900153,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時變成淨空領域",
        "effect": {
          "id": 19053201,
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
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會將領域變成淨空領域。（淨空領域會提高一般屬性的攻擊的威力。）"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex17090301",
        "id": 17090301,
        "name": "首次拍組招式後一般屬性抵抗↓Ｇ１",
        "desc": "首次使出拍組招式時，會降低對手全體拍組的一般屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "type": "normal",
                "who": "opps",
                "n": -1
              }
            ]
          }
        ],
        "notes": "拍組專用潛能餅乾（itemId 540000000609，PotentialLot 710004）。"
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
        "notes": "塔專用潛能餅乾（itemId 542000000023，PotentialLot 707006，三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 542000000023，PotentialLot 707006，三選一之一）。"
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
        ],
        "notes": "塔專用潛能餅乾（itemId 542000000023，PotentialLot 707006，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 技術型、EX體系 輔助型（PoMaTools meta.role 3、exRole 2）。首次推出日期 2025-11-21 取自 PoMaTools 的 _startDate（1763704800000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "被動「九彩屬性齊聚頂」編為首次拍組招式後對手全體 9 種屬性（一般、火、水、電、草、冰、超能力、惡、妖精）抵抗各 −1 階（afterSync first）；「拍組招式後變成淨空領域」編為 afterSync 設定一般屬性領域；「對手中寶可夢招式及拍組招式後防禦特防２↓９」編為 afterAttackHit、叫聲 afterMove、afterSync 各降低對手防禦和特防 2 階。",
      "寄望可能性之一般衝擊「對手的防禦降低得越多，威力就越大」依引擎既有的 powerByTargetDrops 計算（降滿 6 階 ×2）。",
      "「依對手防禦降幅威力↑」依官方效果資料 13013801，招式每階 +5%、最多 +30%。「依對手特防降幅拍組招式↑」依官方效果資料 16011601 逐階計算。",
      "「對手抵抗↓時威力提升Ｇ２」估算為我方全體招式威力 +20%（階級 × 10%），「攻擊對象的屬性抵抗降低」以對手有任一屬性抵抗被降低近似；「妨害機率提升１」依「等級＋1」約定編為頭錘畏縮 ×2（30% 變 60%），這是推測。",
      "「淨空領域時招式計量槽加速２」依引擎既有 gaugeAccel 規則，條件為一般屬性領域。",
      "石盤有機率的效果（頭錘／叫聲／高速星星：招式後招式計量槽增加３ 40%、全速衝刺Go！：招式後招式次數回復３ 40%、頭錘畏縮 30%）依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "石盤「攻擊時能力下降９」（隨機降低對手一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。石盤未編碼的格子：淨空領域時ＨＰ回復、淨空領域時擊中要害無效Ｇ，皆不影響輸出或引擎沒有對應效果；混亂無效編為 immune、攻擊下降無效編為 statImmune。",
      "石盤的 6 格（cell 1027900148–153，scheduleId chara_8100_1121_FOREVER）為追加格子，PoMaTools 的 grid 同樣收錄，全部列入。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得兩種（拍組專用潛能餅乾 PotentialLot 710004「首次拍組招式後一般屬性抵抗↓Ｇ１」，塔專用潛能餅乾 PotentialLot 707006 三選一）；其中擊中要害時威力提升３與引擎內建的通用幸運技能重複，仍依資料表收錄。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
