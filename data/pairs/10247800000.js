/* 丹帝（對戰塔）＆多龍巴魯托 — 來源：brybry 遊戲資料表（trainerId 10247800000，2026-12-14 取得，首次推出 2023-07-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10247800000",
    "releaseDate": "2023-07-31",
    "name": "丹帝（對戰塔）＆多龍巴魯托",
    "short": "丹帝（對戰塔）",
    "mon": "多龍巴魯托",
    "type": "dragon",
    "weak": "dark",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "龍",
      "伽勒爾",
      "冠軍",
      "對戰設施的強者",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "龍", "hp": 24, "type": "dragon", "atk": 24},
      {"tag": "伽勒爾", "hp": 7, "atk": 4},
      {"tag": "冠軍", "hp": 7, "atk": 4},
      {"tag": "對戰設施的強者", "hp": 7, "atk": 4},
      {"tag": "鬥志昂揚", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        102,
        181,
        256,
        553,
        617,
        681,
        873
      ],
      "atk": [
        21,
        76,
        127,
        336,
        380,
        424,
        556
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
        17,
        60,
        99,
        264,
        300,
        336,
        444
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
        23,
        86,
        146,
        388,
        440,
        492,
        648
      ]
    },
    "moves": [
      {
        "id": 751,
        "name": "龍箭",
        "desc": "連續攻擊２次。",
        "group": "move",
        "type": "dragon",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "hits": 2
      },
      {
        "id": 261,
        "name": "鬼火",
        "desc": "讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn"
          }
        ],
        "notes": "命中率 90%（遊戲的 acc 欄位），引擎對變化招式當作成功。"
      },
      {
        "id": 6023,
        "name": "廣域破壞・斬",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無降低對手的攻擊、防禦和速度１階段。",
        "group": "buddy",
        "type": "dragon",
        "cat": "phys",
        "power": 120,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式",
        "notes": "開放條件「自己使出１次招式時」用 requires（自己用過一次招式）表示；封印條件為無，開放後不會再封印。說明「降低對手的攻擊、防禦和速度１階段」沒有寫機率，編成 100%。"
      },
      {
        "id": 12478,
        "name": "熱鬧起來吧！",
        "desc": "提高自己的攻擊４階段。提高自己的速度１階段。提高自己的擊中要害率３階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 1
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
      "id": 98700,
      "name": "衝上最高潮之龍之衝擊",
      "desc": "對手的能力降低得越多，威力就越大。",
      "group": "sync",
      "type": "dragon",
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
      "id": 7033,
      "name": "極巨龍騎",
      "desc": "降低對手全體拍組的攻擊２階段。",
      "group": "max",
      "type": "dragon",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "stat",
          "who": "opps",
          "stat": "atk",
          "n": -2
        }
      ],
      "notes": "MonsterVariation form 4（極巨化）：moveDynamax1Id 是極巨龍騎（龍、物理，7033，降低對手全體拍組的攻擊２階段）、moveDynamax2Id 是極巨防壁（7039，讓我方變成下次傷害防禦狀態）、moveDynamax3Id 同樣是極巨龍騎（7033）。max 取和拍組同屬性的極巨龍騎，極巨防壁在 otherMax；它的下次傷害防禦只影響受到的傷害，未編碼。石盤「極巨龍騎：威力+100」會生效。"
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
        "id": 99010501,
        "name": "傷害貫通攻擊",
        "desc": "攻擊時將會發揮下列所有效果。無視對手可減輕傷害的被動技能。無視對手可避免被攻擊擊中要害的被動技能。無視對手的挺住狀態。",
        "ignoreFoePassiveDR": true,
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR 表示：引擎裡對手的減傷被動只有道館夏伯第 3 輪起的「晴天時攻擊招式威力↓５」，這組拍組的寶可夢招式不受它影響。對手場地的減輕物理／特殊傷害是場地效果、不是被動，照算。對手避免被擊中要害的被動、挺住狀態引擎不模擬，這兩部分未編碼。"
      },
      {
        "id": 18102209,
        "name": "命中時能力下降９",
        "desc": "使出招式攻擊命中時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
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
          },
          {
            "on": "afterAttackHit",
            "moveId": 751,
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
                "n": -1,
                "times": 1
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。連續攻擊的招式（龍箭）每次命中都會發動，另外加一個觸發補上多出來的次數。"
      },
      {
        "id": 18020901,
        "name": "全種類下降無效",
        "desc": "所有的能力都不會降低。",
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
      }
    ],
    "saPassive": {
      "id": 32013301,
      "name": "突破層層關卡邁向高峰的王者",
      "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少３次。使出招式攻擊命中時，會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的防禦１階段。",
      "triggers": [
        {
          "on": "afterMax",
          "do": [
            {
              "op": "syncCd",
              "n": -3
            }
          ]
        },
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
        },
        {
          "on": "afterAttackHit",
          "moveId": 751,
          "do": [
            {
              "op": "stat",
              "who": "hitTargets",
              "stat": "def",
              "n": -1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15011703 拍組極巨化招式後計數加速３、18044209 命中時防禦下降９（降低對手的防禦１階段；連續招式每次命中都發動，所以龍箭的第二下用 moveId 751 的第二個 trigger 補上；沿用 10243800000 的編碼）。說明沒有寫機率，編成 100%。"
    },
    "grid": [
      {
        "cell": 1024780000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024780001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024780002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024780003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024780004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024780005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024780006,
        "x": 0, "y": 2, "z": -2,
        "name": "對手灼傷時威力提升１",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13011301,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1024780007,
        "x": 0, "y": 4, "z": -4,
        "name": "鬼火：變化招式賦予異常狀態Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 261,
        "effect": {
          "id": 17041109,
          "triggers": [
            {
              "on": "afterMove",
              "if": {
                "k": "inflictedOnTarget",
                "kind": "burn"
              },
              "moveId": 261,
              "do": [
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "burn"
                }
              ]
            }
          ],
          "notes": "丹帝唯一會讓對手陷入異常狀態的變化招式是鬼火（灼傷），所以編成鬼火成功讓目標新陷入灼傷時，才向其他對手擴散。"
        },
        "encoded": true,
        "desc": "使出變化招式讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。"
      },
      {
        "cell": 1024780008,
        "x": 0, "y": 5, "z": -5,
        "name": "龍箭：命中時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 751,
        "effect": {
          "id": 18044209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 751,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 751,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "龍箭連續攻擊２次，每次命中都降低 1 階（共 2 階）：afterAttackHit 一次行動只發動一次，所以重複寫一個 trigger 表示第二下。說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的防禦１階段。"
      },
      {
        "cell": 1024780009,
        "x": 0, "y": -2, "z": 2,
        "name": "首次拍組招式後場地招式計量槽加速",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1024780010,
        "x": -1, "y": -3, "z": 4,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
        "cell": 1024780011,
        "x": 1, "y": -4, "z": 3,
        "name": "廣域破壞・斬：招式後下次不消耗計量槽９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 6023,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6023,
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
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1024780012,
        "x": 1, "y": 1, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024780013,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024780014,
        "x": 1, "y": 2, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024780015,
        "x": 3, "y": 1, "z": -4,
        "name": "龍箭：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 751,
        "value": 1
      },
      {
        "cell": 1024780016,
        "x": 2, "y": 2, "z": -4,
        "name": "龍箭：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 751,
        "value": 1
      },
      {
        "cell": 1024780017,
        "x": 1, "y": 3, "z": -4,
        "name": "龍箭：威力+1",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 751,
        "value": 1
      },
      {
        "cell": 1024780018,
        "x": 3, "y": 2, "z": -5,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024780019,
        "x": 2, "y": 3, "z": -5,
        "name": "對手灼傷時威力提升３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13011303,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1024780020,
        "x": 1, "y": 4, "z": -5,
        "name": "攻擊提升時拍組招式威力提升５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014805,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "selfStatUp",
                "stat": "atk"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當自己的攻擊提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1024780021,
        "x": 3, "y": 3, "z": -6,
        "name": "拍組極巨化招式後附帶回復",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17044701,
          "notes": "使出拍組極巨化招式後變成附帶回復狀態（持續回復 HP）：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組極巨化招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1024780022,
        "x": 2, "y": 4, "z": -6,
        "name": "極巨龍騎：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7033,
        "value": 100
      },
      {
        "cell": 1024780023,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024780024,
        "x": -3, "y": 1, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024780025,
        "x": -2, "y": 0, "z": 2,
        "name": "廣域破壞・斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6023,
        "value": 2
      },
      {
        "cell": 1024780026,
        "x": -3, "y": 0, "z": 3,
        "name": "鬼火：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 261,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 261,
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
        "cell": 1024780027,
        "x": -1, "y": -1, "z": 2,
        "name": "廣域破壞・斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6023,
        "value": 2
      },
      {
        "cell": 1024780028,
        "x": -2, "y": -1, "z": 3,
        "name": "鬼火：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 261,
        "value": 10
      },
      {
        "cell": 1024780029,
        "x": -3, "y": -1, "z": 4,
        "name": "鬼火：對手中招後賦予混亂９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 261,
        "effect": {
          "id": 17040709,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 261,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion"
                }
              ]
            }
          ],
          "notes": "「當以對手為對象的招式成功時」：這格掛在鬼火上，鬼火命中後讓目標陷入混亂。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1024780030,
        "x": -1, "y": -2, "z": 3,
        "name": "攻擊灼傷中的對手時下次效果絕佳威力提升４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17065604,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "burn"
              },
              "do": [
                {
                  "op": "seNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。「使出招式攻擊成功時」編成寶可夢招式（不含拍組招式）命中灼傷中的對手後，afterAttackHit 不含拍組招式。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1024780031,
        "x": -2, "y": -2, "z": 4,
        "name": "對手灼傷時拍組招式↑５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012905,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1024780032,
        "x": 2, "y": -1, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024780033,
        "x": 3, "y": -2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024780034,
        "x": 2, "y": -2, "z": 0,
        "name": "廣域破壞・斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6023,
        "value": 2
      },
      {
        "cell": 1024780035,
        "x": 1, "y": -2, "z": 1,
        "name": "廣域破壞・斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6023,
        "value": 2
      },
      {
        "cell": 1024780036,
        "x": 3, "y": -3, "z": 0,
        "name": "對手混亂時威力提升１",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13011801,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "targetConfused"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1024780037,
        "x": 2, "y": -3, "z": 1,
        "name": "廣域破壞・斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6023,
        "value": 2
      },
      {
        "cell": 1024780038,
        "x": 1, "y": -3, "z": 2,
        "name": "廣域破壞・斬：攻擊灼傷中的對手時能力下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 6023,
        "effect": {
          "id": 18110109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "burn"
              },
              "moveId": 6023,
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
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力１階段。"
      },
      {
        "cell": 1024780039,
        "x": 3, "y": -4, "z": 1,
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
        "cell": 1024780040,
        "x": 2, "y": -4, "z": 2,
        "name": "異常無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
          "notes": "不會陷入異常狀態（麻痺、中毒、劇毒、灼傷、睡眠、冰凍）；對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入異常狀態。"
      },
      {
        "cell": 1024780041,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024780042,
        "x": -2, "y": 3, "z": -1,
        "name": "混亂無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010701,
          "immune": [
            "confusion"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1024780043,
        "x": -1, "y": 3, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024780044,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024780045,
        "x": -2, "y": 4, "z": -2,
        "name": "龍箭：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 751,
        "value": 1
      },
      {
        "cell": 1024780046,
        "x": -3, "y": 5, "z": -2,
        "name": "龍箭：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 751,
        "value": 1
      },
      {
        "cell": 1024780047,
        "x": -1, "y": 4, "z": -3,
        "name": "龍箭：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 751,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 751,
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
        "cell": 1024780048,
        "x": -2, "y": 5, "z": -3,
        "name": "熱鬧起來吧！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12478,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12478,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12478,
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
        "cell": 1024780049,
        "x": -3, "y": 6, "z": -3,
        "name": "拍組極巨化招式後下次傷害防禦",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17044501,
          "notes": "使出拍組極巨化招式後變成下次傷害防禦狀態：只影響我方受到的傷害，引擎不模擬，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組極巨化招式後，會讓自己變成下次傷害防禦狀態。（在下次傷害防禦狀態時，會讓受到的攻擊的傷害變成０，　讓拍組招式等部分攻擊的傷害減半。發揮效果後，便會解除此狀態。）"
      },
      {
        "cell": 1024780050,
        "x": -1, "y": 5, "z": -4,
        "name": "拍組極巨化招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15011701,
          "triggers": [
            {
              "on": "afterMax",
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
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024780051,
        "x": -2, "y": 6, "z": -4,
        "name": "熱鬧起來吧！：招式後攻擊提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12478,
        "effect": {
          "id": 18045302,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12478,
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
        "cell": 1024780052,
        "x": 0, "y": 3, "z": -3,
        "name": "衝上最高潮之龍之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98700,
        "value": 25
      },
      {
        "cell": 1024780053,
        "x": 0, "y": -3, "z": 3,
        "name": "衝上最高潮之龍之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98700,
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
        "notes": "專屬幸運技能（itemId 540000000431，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（itemId 540000000431，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（itemId 540000000431，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-07-31 核對 PoMaTools 的 _startDate（2023-07-31T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 sprint（2024-09-10 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "極巨化：拍組極巨化招式取極巨龍騎（MonsterVariation form 4 的 moveDynamax1Id／3Id，7033，降低對手全體攻擊２階段）；moveDynamax2Id 的極巨防壁（7039）在 otherMax，下次傷害防禦未編碼。引擎沒有極巨化形態切換的能力倍率（atkScale 等皆 100），不影響。",
      "「廣域破壞・斬」開放條件「自己使出１次招式時」用 requires: ownMoveUsed 表示，封印條件為無；說明中的降低效果沒有寫機率，編成 100%。",
      "「對手的能力降低得越多，威力就越大」（拍組招式）遊戲資料沒有倍率數字，用 syncByTotalStages 表示（每階 +6.67%，最多 ×2.2）。",
      "被動「命中時能力下降９」隨機降低對手一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。被動「傷害貫通攻擊」用 ignoreFoePassiveDR：不受道館夏伯「晴天時攻擊招式威力↓５」影響；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。「全種類下降無效」編成自己的 statImmune。",
      "超覺醒被動「突破層層關卡邁向高峰的王者」（TrainerSpecialAwaking 32013301，超覺醒 5 解鎖）：拍組極巨化招式後計數 −3、使出招式攻擊命中時降低對手防禦１階段（連續招式每次命中都發動）。",
      "石盤有機率的效果（招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%、攻擊灼傷中的對手時下次效果絕佳 50%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "「對手灼傷時…威力提升」「攻擊提升時拍組招式威力提升５」「對手灼傷時拍組招式↑５」「對手混亂時威力提升１」沿用通用規則（等級 × 10%）；「攻擊灼傷中的對手時下次效果絕佳」見上。",
      "未編碼：石盤「拍組極巨化招式後附帶回復」「拍組極巨化招式後下次傷害防禦」只影響我方 HP／受到的傷害。石盤「攻擊灼傷中的對手時能力下降９」隨機降低一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。「鬼火：變化招式賦予異常狀態Ｇ９」編成鬼火命中後對手全體灼傷。「解除妨害狀態」「異常無效」「混亂無效」用引擎的 cureFirst／immune 表示。",
      "專屬幸運技能（itemId 540000000431，PotentialLot 707006）三選一：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５，數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
