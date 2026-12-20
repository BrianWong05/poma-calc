/* 彼特＆布莉姆溫 — 來源：brybry 遊戲資料表（trainerId 10246000000，2026-12-14 取得，首次推出 2022-06-16）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10246000000",
    "releaseDate": "2022-06-16",
    "name": "彼特＆布莉姆溫",
    "short": "彼特（布莉姆溫）",
    "mon": "布莉姆溫",
    "type": "fairy",
    "weak": "poison",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "field",
    "tags": [
      "妖精",
      "伽勒爾",
      "勁敵",
      "伽勒爾的冒險"
    ],
    "themeSkills": [
      {"tag": "妖精", "hp": 24, "type": "fairy", "atk": 24},
      {"tag": "伽勒爾", "hp": 7, "atk": 4},
      {"tag": "勁敵", "hp": 7, "atk": 4},
      {"tag": "伽勒爾的冒險", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        80,
        155,
        227,
        513,
        573,
        633,
        813
      ],
      "atk": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        13,
        37,
        58,
        146,
        166,
        186,
        246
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
        13,
        37,
        58,
        146,
        166,
        186,
        246
      ],
      "spe": [
        8,
        45,
        81,
        224,
        252,
        280,
        364
      ]
    },
    "moves": [
      {
        "id": 605,
        "name": "魔法閃耀",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 50,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 595,
        "name": "魔法火焰",
        "desc": "降低對手的特攻１階段。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1
          }
        ]
      },
      {
        "id": 60,
        "name": "幻象光線",
        "desc": "有１０％的機率會讓對手陷入混亂狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 48,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 12460,
        "name": "我了解了",
        "desc": "讓我方場地變成異常狀態反彈狀態。提高自己的特攻和擊中要害率２階段。降低自己的防禦１階段。",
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
            "op": "statusReflectField"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1
          }
        ],
        "notes": "「讓我方場地變成異常狀態反彈狀態」以 statusReflectField 表示：持續時間和其他我方場地狀態一樣（fieldSec），期間對手給我方的異常狀態反彈給出招的對手；拍組本來就中不了（免疫或已經有異常狀態）時不反彈（使用者決定）。兩站都有這個狀態（PasioNavi 100%）；50 秒、逐組判斷、免疫或已有異常狀態時不反彈都沒有確認。"
      }
    ],
    "sync": {
      "id": 90100,
      "name": "精英中的精英之妖精光線",
      "desc": "當對手陷入混亂狀態時，威力會提高。",
      "group": "sync",
      "type": "fairy",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": "targetConfused",
          "mult": 2,
          "label": "對手混亂"
        }
      ],
      "notes": "「當對手陷入混亂狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": {
      "id": 7040,
      "name": "超極巨天譴雷誅",
      "desc": "讓對手全體拍組陷入混亂狀態。",
      "group": "max",
      "type": "fairy",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "status",
          "who": "opps",
          "kind": "confusion"
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「超極巨天譴雷誅」（妖精、特殊，7040，讓對手全體拍組陷入混亂狀態）、moveDynamax2Id 是「極巨火爆」（火、特殊，7022，會將天氣變成日照強烈的狀態）、moveDynamax3Id 是「極巨超能」（超能力、特殊，7030，將場地變成精神場地），威力同為 400。max 取第 1 招位置、和拍組同屬性的超極巨天譴雷誅，其他兩招在 otherMax；石盤「極巨火爆／極巨超能：威力+100」套用在各自的招式上。「讓對手全體拍組陷入混亂狀態」用 who: opps。"
    },
    "otherMax": [
      {
        "id": 7022,
        "name": "極巨火爆",
        "desc": "會將天氣變成日照強烈的狀態。",
        "group": "max",
        "type": "fire",
        "cat": "spec",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ]
      },
      {
        "id": 7030,
        "name": "極巨超能",
        "desc": "將場地變成精神場地。",
        "group": "max",
        "type": "psychic",
        "cat": "spec",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "terrain",
            "type": "psychic",
            "ex": false
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 13017009,
        "name": "對手混亂時寶可夢招式及拍組招式↑９",
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。當對手陷入混亂狀態時，會提高自己的拍組招式的威力。",
        "power": [
          {
            "scope": "moveAndSync",
            "value": 0.9,
            "cond": "targetConfused"
          }
        ],
        "notes": "等級 9 → 招式及拍組招式威力 +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
      },
      {
        "id": 18101709,
        "name": "對手中寶可夢／拍組／拍組極巨化招式後特攻特防↓９",
        "desc": "當以對手為對象的寶可夢招式、拍組招式或拍組極巨化招式成功時，會降低對手的特攻和特防１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1
              }
            ]
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1
              }
            ]
          },
          {
            "on": "afterMax",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "以對手為對象的寶可夢招式、拍組招式、拍組極巨化招式成功時，降低對手的特攻和特防各１階段（９ → 說明沒有機率，編成 100%）。"
      },
      {
        "id": 13017105,
        "name": "寶可夢／拍組／拍組極巨化招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該招式的威力。當效果絕佳時，會提高該拍組招式的威力。當效果絕佳時，會提高該拍組極巨化招式的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；寶可夢招式、拍組招式、拍組極巨化招式都適用。"
      }
    ],
    "saPassive": {
      "id": 32015101,
      "name": "粉紅精英的執著",
      "desc": "當攻擊對象陷入混亂狀態時，會提高我方全體拍組的招式的威力。當使出「超極巨天譴雷誅」後，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）使出招式攻擊命中時，會提高自己的下次特殊招式威力增強１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會提高自己的下次特殊招式威力增強１階段。",
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": "targetConfused"
        }
      ],
      "triggers": [
        {
          "on": "afterMax",
          "moveId": 7040,
          "do": [
            {
              "op": "zone",
              "type": "fairy",
              "ex": false
            }
          ]
        },
        {
          "on": "afterAttackHit",
          "do": [
            {
              "op": "upNext",
              "who": "self",
              "cat": "spec",
              "n": 1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：13082302 對手混亂時威力↑Ｇ２（我方全體拍組的招式威力 +20%，等級 2 × 10%，遊戲資料沒有倍率數字；文字只寫「招式」，編成 scope move，這是推測）、19052301 超極巨天譴雷誅後變成妖精領域（afterMax + moveId 7040；妖精領域提高妖精屬性攻擊的威力，一般領域時間）、17076509 命中時賦予特殊增強(１)９（afterAttackHit；彼特的招式沒有連續效果的招式，不需要每次命中重複）。"
    },
    "grid": [
      {
        "cell": 1024600000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024600001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024600002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024600003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024600004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024600005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024600006,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024600007,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024600008,
        "x": 1, "y": 2, "z": -3,
        "name": "魔法閃耀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 605,
        "value": 4
      },
      {
        "cell": 1024600009,
        "x": 3, "y": 1, "z": -4,
        "name": "魔法閃耀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 605,
        "value": 4
      },
      {
        "cell": 1024600010,
        "x": 2, "y": 2, "z": -4,
        "name": "魔法閃耀：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 605,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 605,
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
        "cell": 1024600011,
        "x": 1, "y": 3, "z": -4,
        "name": "魔法閃耀：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 605,
        "value": 4
      },
      {
        "cell": 1024600012,
        "x": 3, "y": 2, "z": -5,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024600013,
        "x": 2, "y": 3, "z": -5,
        "name": "攻擊時賦予混亂4",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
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
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1024600014,
        "x": 1, "y": 4, "z": -5,
        "name": "對手混亂時威力提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13011809,
          "power": [
            {
              "scope": "move",
              "value": 0.9,
              "cond": "targetConfused"
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1024600015,
        "x": 3, "y": 3, "z": -6,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1024600016,
        "x": 2, "y": 4, "z": -6,
        "name": "超極巨天譴雷誅：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7040,
        "value": 100
      },
      {
        "cell": 1024600017,
        "x": -2, "y": 1, "z": 1,
        "name": "幻象光線：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 60,
        "value": 4
      },
      {
        "cell": 1024600018,
        "x": -3, "y": 1, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024600019,
        "x": -2, "y": 0, "z": 2,
        "name": "幻象光線：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 60,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 60,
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
        "cell": 1024600020,
        "x": -3, "y": 0, "z": 3,
        "name": "幻象光線：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 60,
        "value": 4
      },
      {
        "cell": 1024600021,
        "x": -1, "y": -1, "z": 2,
        "name": "幻象光線：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 60,
        "value": 4
      },
      {
        "cell": 1024600022,
        "x": -2, "y": -1, "z": 3,
        "name": "精神場地時招式計量槽加速2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010702,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "psychic"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為精神場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1024600023,
        "x": -3, "y": -1, "z": 4,
        "name": "精神場地時ＨＰ回復1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17042901,
          "notes": "精神場地時寶可夢每次行動後回復自己的 HP：遊戲資料沒有回復量數字，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為精神場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1024600024,
        "x": -1, "y": -2, "z": 3,
        "name": "對手中寶可夢／拍組／拍組極巨化招式後特防↓4",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18101604,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            },
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            },
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。以對手為對象的寶可夢招式、拍組招式、拍組極巨化招式成功時觸發。"
        },
        "encoded": true,
        "desc": "當以對手為對象的寶可夢招式、拍組招式或拍組極巨化招式成功時，有５０％的機率會降低對手的特防１階段。"
      },
      {
        "cell": 1024600025,
        "x": -2, "y": -2, "z": 4,
        "name": "極巨超能：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7030,
        "value": 100
      },
      {
        "cell": 1024600026,
        "x": 2, "y": -1, "z": -1,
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
        "cell": 1024600027,
        "x": 3, "y": -2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024600028,
        "x": 2, "y": -2, "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024600029,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024600030,
        "x": 3, "y": -3, "z": 0,
        "name": "我了解了：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12460,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12460,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12460,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024600031,
        "x": 2, "y": -3, "z": 1,
        "name": "效果絕佳時威力提升2",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13010402,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1024600032,
        "x": 1, "y": -3, "z": 2,
        "name": "我了解了：招式後特攻提升1",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12460,
        "effect": {
          "id": 18044001,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12460,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1024600033,
        "x": 3, "y": -4, "z": 1,
        "name": "我了解了：招式後解除異常狀態Ｇ",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12460,
        "effect": {
          "id": 17030701,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12460,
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
          ],
          "notes": "解除我方全體拍組的異常狀態（麻痺、中毒、劇毒、灼傷、睡眠、冰凍）；訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會解除我方全體拍組的異常狀態。"
      },
      {
        "cell": 1024600034,
        "x": 2, "y": -4, "z": 2,
        "name": "對手混亂時拍組招式↑5",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011105,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "targetConfused"
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1024600035,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024600036,
        "x": -2, "y": 3, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024600037,
        "x": -1, "y": 3, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024600038,
        "x": -3, "y": 4, "z": -1,
        "name": "魔法火焰：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 595,
        "value": 4
      },
      {
        "cell": 1024600039,
        "x": -2, "y": 4, "z": -2,
        "name": "魔法火焰：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 595,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 595,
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
        "cell": 1024600040,
        "x": -3, "y": 5, "z": -2,
        "name": "魔法火焰：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 595,
        "value": 4
      },
      {
        "cell": 1024600041,
        "x": -1, "y": 4, "z": -3,
        "name": "魔法火焰：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 595,
        "value": 4
      },
      {
        "cell": 1024600042,
        "x": -2, "y": 5, "z": -3,
        "name": "晴天時招式計量槽加速2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010202,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1024600043,
        "x": -3, "y": 6, "z": -3,
        "name": "晴天時ＨＰ回復1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "日照強烈時寶可夢每次行動後回復自己的 HP：遊戲資料沒有回復量數字，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1024600044,
        "x": -1, "y": 5, "z": -4,
        "name": "對手中寶可夢／拍組／拍組極巨化招式後能力↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18101809,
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
              "on": "afterSync",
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
              "on": "afterMax",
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
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。「以對手為對象的招式」也包括變化招式，但這組沒有以對手為對象的變化招式，不需要另外加變化招式的觸發。"
        },
        "encoded": true,
        "desc": "當以對手為對象的寶可夢招式、拍組招式或拍組極巨化招式成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1024600045,
        "x": -2, "y": 6, "z": -4,
        "name": "極巨火爆：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7022,
        "value": 100
      },
      {
        "cell": 1024600046,
        "x": 0, "y": 3, "z": -3,
        "name": "精英中的精英之妖精光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 90100,
        "value": 25
      },
      {
        "cell": 1024600047,
        "x": 0, "y": -3, "z": 3,
        "name": "精英中的精英之妖精光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 90100,
        "value": 25
      },
      {
        "cell": 1024600048,
        "x": 0, "y": 2, "z": -2,
        "name": "寶可夢／拍組／拍組極巨化招式效果絕佳時威力↑1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13017101,
          "power": [
            {
              "scope": "all",
              "value": 0.1,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；效果絕佳時寶可夢招式、拍組招式、拍組極巨化招式的威力都提高。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。當效果絕佳時，會提高該拍組招式的威力。當效果絕佳時，會提高該拍組極巨化招式的威力。"
      },
      {
        "cell": 1024600049,
        "x": 0, "y": 4, "z": -4,
        "name": "拍組極巨化招式後計數加速2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 15011702,
          "triggers": [
            {
              "on": "afterMax",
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
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1024600050,
        "x": 0, "y": 5, "z": -5,
        "name": "超極巨天譴雷誅：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 5,
        "kind": "power",
        "moveId": 7040,
        "value": 100
      },
      {
        "cell": 1024600051,
        "x": 0, "y": -2, "z": 2,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1024600052,
        "x": -1, "y": -3, "z": 4,
        "name": "拍組招式後ＨＰ中回復2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
          ],
          "notes": "回復自己最大 HP 的 40%，以 healMaxHp 表示。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1024600053,
        "x": 1, "y": -4, "z": 3,
        "name": "拍組極巨化招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17044501,
          "notes": "使出拍組極巨化招式後變成下次傷害防禦狀態：只影響我方受到的傷害，引擎不模擬，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組極巨化招式後，會讓自己變成下次傷害防禦狀態。（在下次傷害防禦狀態時，會讓受到的攻擊的傷害變成０，　讓拍組招式等部分攻擊的傷害減半。發揮效果後，便會解除此狀態。）"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex13017003",
        "id": 13017003,
        "name": "對手混亂時寶可夢招式及拍組招式↑３",
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。當對手陷入混亂狀態時，會提高自己的拍組招式的威力。",
        "power": [
          {
            "scope": "moveAndSync",
            "value": 0.3,
            "cond": "targetConfused"
          }
        ],
        "notes": "專屬潛能餅乾（彼特專用潛能餅乾１，itemId 540000000111，PotentialLot 60127，必得）。等級 3 → 招式及拍組招式威力 +30%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運餅乾（itemId 540000000365，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運餅乾（itemId 540000000365，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運餅乾（itemId 540000000365，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2022-06-16 核對 PoMaTools 的 _startDate（2022-06-16T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 field（2024-05-07 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。",
      "訓練家名稱：lsd 的 trainer_verbose_name 沒有這組，名稱取 trainer_name 的「彼特」（與「彼特（冠軍）＆急凍鳥」「彼特（競技服）＆烈焰馬（伽勒爾的樣子）」「美極套裝彼特＆鐵武者」是不同拍組）。",
      "極巨化：MonsterVariation form 4（極巨化形態），max 是第 1 招「超極巨天譴雷誅」（moveDynamax1Id 7040），極巨火爆、極巨超能在 otherMax；引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。",
      "超覺醒被動「粉紅精英的執著」（TrainerSpecialAwaking 32015101，超覺醒 5 解鎖）：攻擊對象混亂時我方全體招式威力 +20%（估算）、使出超極巨天譴雷誅後變成妖精領域、使出招式攻擊命中時自己下次特殊招式威力增強 +1。",
      "精英中的精英之妖精光線「當對手陷入混亂狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。",
      "我了解了：自己特攻 +2、擊中要害率 +2、防禦 −1；「讓我方場地變成異常狀態反彈狀態」以 statusReflectField 表示（見 FORMAT.md）。幻象光線「有１０％的機率會讓對手陷入混亂狀態」依「有機率的追加效果」設定（預設當作沒發生）。",
      "被動／石盤的「對手混亂時…」威力提升都以對手目前是否混亂（targetConfused）判斷；百分比依通用規則等級 × 10%，遊戲資料沒有直接寫數字。",
      "石盤「攻擊時賦予混亂４」「招式後招式計量槽增加３」「對手中寶可夢／拍組／拍組極巨化招式後特防↓４」50%／40% 依「有機率的追加效果」設定（預設當作沒發生）；「招式後招式次數回復３」40% 同理，訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "未編碼：被動／石盤「拍組極巨化招式後下次傷害防禦」「精神場地時ＨＰ回復１」「晴天時ＨＰ回復１」（沒有回復量數字）。「對手中…招式後能力↓９」（降低隨機一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。",
      "專屬幸運技能：「對手混亂時寶可夢招式及拍組招式↑３」（彼特專用潛能餅乾１，itemId 540000000111，PotentialLot 60127）；「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」（itemId 540000000365，PotentialLot 707006 三選一）；數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
