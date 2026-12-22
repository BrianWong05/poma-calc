/* 小優（修行套裝）＆武道熊師（連擊流） — 來源：brybry 遊戲資料表（trainerId 10243800000，2026-12-14 取得，首次推出 2022-07-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10243800000",
    "releaseDate": "2022-07-14",
    "name": "小優（修行套裝）＆武道熊師（連擊流）",
    "short": "小優（修行套裝）",
    "mon": "武道熊師",
    "type": "water",
    "weak": "electric",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "水",
      "伽勒爾",
      "主角",
      "鬥志昂揚",
      "伽勒爾的冒險"
    ],
    "themeSkills": [
      {"tag": "水", "type": "water", "hp": 24, "atk": 24},
      {"tag": "伽勒爾", "hp": 7, "atk": 4},
      {"tag": "主角", "hp": 7, "atk": 4},
      {"tag": "鬥志昂揚", "hp": 8, "atk": 5},
      {"tag": "伽勒爾的冒險", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        125,
        204,
        279,
        576,
        640,
        704,
        896
      ],
      "atk": [
        18,
        81,
        141,
        383,
        435,
        487,
        643
      ],
      "def": [
        15,
        38,
        59,
        147,
        163,
        179,
        227
      ],
      "spa": [
        16,
        52,
        85,
        217,
        245,
        273,
        357
      ],
      "spd": [
        12,
        33,
        51,
        128,
        144,
        160,
        208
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
        "id": 818,
        "name": "水流連打",
        "desc": "連續攻擊３次。除了特定情況之外，只要攻擊命中就必定會擊中要害。",
        "group": "move",
        "type": "water",
        "cat": "phys",
        "power": 40,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "hits": 3,
        "alwaysCrit": true
      },
      {
        "id": 442,
        "name": "鐵頭",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 92,
        "acc": 100,
        "gauge": 3,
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
        "id": 370,
        "name": "近身戰",
        "desc": "降低自己的防禦和特防１階段。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 124,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1
          }
        ]
      },
      {
        "id": 12438,
        "name": "水之精髓！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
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
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 90300,
      "name": "在對戰中成長之水之衝擊",
      "desc": "對手的防禦降低得越多，威力就越大。",
      "group": "sync",
      "type": "water",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "def"
      ],
      "notes": "「對手的防禦降低得越多，威力就越大」：遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops（只算防禦降低的階數）計算。"
    },
    "max": {
      "id": 7041,
      "name": "超極巨流水連擊",
      "desc": "除了特定情況之外，只要攻擊命中就必定會擊中要害。無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。無視對手的下次傷害防禦狀態進行攻擊。",
      "ignoreFoePassiveDR": true,
      "group": "max",
      "type": "water",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "alwaysCrit": true,
      "notes": "MonsterVariation form 4（moveDynamax1Id）。max 是第 1 招水流連打對應的「超極巨流水連擊」；第 2 招鐵頭的「極巨鋼鐵」（7019，提高我方全體拍組的防禦２階段）和第 3 招近身戰的「極巨拳鬥」（7005，提高我方全體拍組的攻擊２階段）在 otherMax。「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR；可避免要害的被動技能、挺住狀態、下次傷害防禦狀態引擎沒有，未模擬。"
    },
    "otherMax": [
      {
        "id": 7019,
        "name": "極巨鋼鐵",
        "desc": "提高我方全體拍組的防禦２階段。",
        "group": "max",
        "type": "steel",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          }
        ]
      },
      {
        "id": 7005,
        "name": "極巨拳鬥",
        "desc": "提高我方全體拍組的攻擊２階段。",
        "group": "max",
        "type": "fighting",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 18044209,
        "name": "命中時防禦下降９",
        "desc": "使出招式攻擊命中時，會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的防禦１階段。",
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
          },
          {
            "on": "afterAttackHit",
            "moveId": 818,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -2
              }
            ]
          }
        ],
        "notes": "連續攻擊的水流連打（３次）每次命中都降低 1 階，所以水流連打共降低 3 階（防禦最低 −6）。只在寶可夢招式（含同步招式以外的招式）攻擊命中時觸發。"
      },
      {
        "id": 12021904,
        "name": "命中時招式計量槽增加４",
        "desc": "使出招式攻擊命中時，有５０％的機率會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都有５０％的機率會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.5
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 818,
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.5
              },
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。水流連打每次命中各擲一次（共 3 次）。"
      },
      {
        "id": 16015101,
        "name": "拍組招式擊中要害化",
        "desc": "除了特定情況之外，拍組招式必定會擊中要害。",
        "alwaysCritScope": "sync"
      }
    ],
    "saPassive": {
      "id": 32017001,
      "name": "傳承的水之精髓",
      "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少１次。使出拍組極巨化招式後，會提高自己的下次物理招式威力增強３階段。當以對手為對象的拍組極巨化招式成功時，會降低對手的屬性抵抗１階段。降低的屬性抵抗與使出的拍組極巨化招式的屬性相同。",
      "triggers": [
        {
          "on": "afterMax",
          "do": [
            {
              "op": "syncCd",
              "n": -1
            },
            {
              "op": "upNext",
              "who": "self",
              "cat": "phys",
              "n": 3
            }
          ]
        },
        {
          "on": "afterMax",
          "moveId": 7041,
          "do": [
            {
              "op": "rebuff",
              "who": "hitTargets",
              "type": "water",
              "n": -1
            }
          ]
        },
        {
          "on": "afterMax",
          "moveId": 7019,
          "do": [
            {
              "op": "rebuff",
              "who": "hitTargets",
              "type": "steel",
              "n": -1
            }
          ]
        },
        {
          "on": "afterMax",
          "moveId": 7005,
          "do": [
            {
              "op": "rebuff",
              "who": "hitTargets",
              "type": "fighting",
              "n": -1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15011701 拍組極巨化招式後計數加速１、17074703 拍組極巨化招式後賦予物理增強３、17077601 拍組極巨化招式成功時降低對手同屬性的抵抗１階段。前兩項是任何極巨化招式後；抵抗降低照使出的那一招，各一個 trigger 加 moveId：超極巨流水連擊（7041）水、極巨鋼鐵（7019）鋼、極巨拳鬥（7005）格鬥。"
    },
    "grid": [
      {
        "cell": 1024380000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024380001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024380002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024380003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024380004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024380005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024380006,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024380007,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024380008,
        "x": 1, "y": 2, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024380009,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024380010,
        "x": 2, "y": 2, "z": -4,
        "name": "水流連打：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 818,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 818,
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
        "cell": 1024380011,
        "x": 1, "y": 3, "z": -4,
        "name": "水流連打：威力+1",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 818,
        "value": 1
      },
      {
        "cell": 1024380012,
        "x": 3, "y": 2, "z": -5,
        "name": "水流連打：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 818,
        "value": 1
      },
      {
        "cell": 1024380013,
        "x": 2, "y": 3, "z": -5,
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
        "cell": 1024380014,
        "x": 1, "y": 4, "z": -5,
        "name": "依對手防禦降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012201,
          "power": [
            {
              "scope": "sync",
              "stat": "def",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16012201），對手防禦 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024380015,
        "x": 3, "y": 3, "z": -6,
        "name": "攻擊+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1024380016,
        "x": 2, "y": 4, "z": -6,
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
        "cell": 1024380017,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024380018,
        "x": -3, "y": 1, "z": 2,
        "name": "近身戰：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 370,
        "value": 3
      },
      {
        "cell": 1024380019,
        "x": -2, "y": 0, "z": 2,
        "name": "近身戰：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 370,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 370,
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
        "cell": 1024380020,
        "x": -3, "y": 0, "z": 3,
        "name": "近身戰：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 370,
        "value": 3
      },
      {
        "cell": 1024380021,
        "x": -1, "y": -1, "z": 2,
        "name": "近身戰：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 370,
        "value": 3
      },
      {
        "cell": 1024380022,
        "x": -2, "y": -1, "z": 3,
        "name": "近身戰：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 370,
        "value": 3
      },
      {
        "cell": 1024380023,
        "x": -3, "y": -1, "z": 4,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1024380024,
        "x": -1, "y": -2, "z": 3,
        "name": "首次拍組招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024380025,
        "x": -2, "y": -2, "z": 4,
        "name": "命中時擊中要害率提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18100809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 818,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "連續攻擊的水流連打每次命中都提高 1 階（共 3 階，擊中要害率最多 3 階）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會提高自己的擊中要害率１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1024380026,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024380027,
        "x": 3, "y": -2, "z": -1,
        "name": "鐵頭：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1024380028,
        "x": 2, "y": -2, "z": 0,
        "name": "鐵頭：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 442,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 442,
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
        "cell": 1024380029,
        "x": 1, "y": -2, "z": 1,
        "name": "鐵頭：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1024380030,
        "x": 3, "y": -3, "z": 0,
        "name": "鐵頭：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1024380031,
        "x": 2, "y": -3, "z": 1,
        "name": "鐵頭：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1024380032,
        "x": 1, "y": -3, "z": 2,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在 HP 全滿的狀態上場時變成挺住狀態：只影響我方生存，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1024380033,
        "x": 3, "y": -4, "z": 1,
        "name": "鐵頭：妨害機率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 442,
        "effect": {
          "id": 22010201,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２）；這是推測。只作用在「狀態」類追加效果（鐵頭的 30% 畏縮）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1024380034,
        "x": 2, "y": -4, "z": 2,
        "name": "拍組極巨化招式效果絕佳時威力提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014603,
          "power": [
            {
              "scope": "max",
              "value": 0.3,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 3 → 拍組極巨化招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組極巨化招式的威力。"
      },
      {
        "cell": 1024380035,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024380036,
        "x": -2, "y": 3, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024380037,
        "x": -1, "y": 3, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024380038,
        "x": -3, "y": 4, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024380039,
        "x": -2, "y": 4, "z": -2,
        "name": "水流連打：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 818,
        "value": 1
      },
      {
        "cell": 1024380040,
        "x": -3, "y": 5, "z": -2,
        "name": "水流連打：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 818,
        "value": 1
      },
      {
        "cell": 1024380041,
        "x": -1, "y": 4, "z": -3,
        "name": "水流連打：威力+1",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 818,
        "value": 1
      },
      {
        "cell": 1024380042,
        "x": -2, "y": 5, "z": -3,
        "name": "下雨時招式計量槽加速２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010102,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "rain"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1024380043,
        "x": -3, "y": 6, "z": -3,
        "name": "水之精髓！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12438,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12438,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12438,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024380044,
        "x": -1, "y": 5, "z": -4,
        "name": "命中時速度下降９",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18100909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 818,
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
          "notes": "連續攻擊的水流連打每次命中都降低 1 階（共 3 階）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會降低對手的速度１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的速度１階段。"
      },
      {
        "cell": 1024380045,
        "x": -2, "y": 6, "z": -4,
        "name": "依對手速度降幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013201,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013201）：對手速度每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1024380046,
        "x": 0, "y": 3, "z": -3,
        "name": "在對戰中成長之水之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 90300,
        "value": 25
      },
      {
        "cell": 1024380047,
        "x": 0, "y": -3, "z": 3,
        "name": "在對戰中成長之水之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 90300,
        "value": 25
      },
      {
        "cell": 1024380048,
        "x": 0, "y": 2, "z": -2,
        "name": "效果絕佳時威力提升２",
        "energy": 8,
        "orbs": 96,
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
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1024380049,
        "x": 0, "y": 4, "z": -4,
        "name": "命中時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 11012204,
          "notes": "命中時有 50% 機率回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "使出招式攻擊命中時，有５０％的機率會回復自己的ＨＰ。若使出有連續效果的招式，則在每次攻擊命中時，都有５０％的機率會回復自己的ＨＰ。"
      },
      {
        "cell": 1024380050,
        "x": 0, "y": 5, "z": -5,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
        "cell": 1024380051,
        "x": 0, "y": -2, "z": 2,
        "name": "拍組招式效果絕佳時威力↑２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16010302,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組招式的威力。"
      },
      {
        "cell": 1024380052,
        "x": -1, "y": -3, "z": 4,
        "name": "妨害狀態無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17011201,
          "immune": [
            "flinch",
            "confusion",
            "trap"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1024380053,
        "x": 1, "y": -4, "z": 3,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex99032901",
        "id": 99032901,
        "name": "小優（修行套裝）的全心全意",
        "desc": "使出招式攻擊命中時，有５０％的機率會提高自己的下次物理招式威力增強１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有５０％的機率會提高自己的下次物理招式威力增強１階段。使出招式攻擊命中時，會提高自己的下次拍組招式威力增強１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會提高自己的下次拍組招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1,
                "chance": 0.5
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 1
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 818,
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1,
                "chance": 0.5
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1,
                "chance": 0.5
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 2
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（PotentialItem 540000000152，PotentialLot 707023）。PassiveSkillChild：17069604 命中時賦予物理增強(１)４（50%）、17076609 命中時賦予拍組招式增強(１)９（100%）；連續攻擊的水流連打每次命中都發動，所以水流連打共 3 次（物理增強的 50% 各擲一次，上限 10 階）。"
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
        "notes": "專屬幸運技能（PotentialItem 540000000369，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（PotentialItem 540000000369，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（PotentialItem 540000000369，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2022-07-14 取自 PoMaTools 的 _startDate（UTC，2022-07-14T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準（體系 tech、EX 體系 support、★5）；PoMaTools 標示有 EX 立繪，立繪不影響計算。石盤 54 格，座標、能量、寶數與 PoMaTools 的 grid 一致。",
      "寶可夢形態：MonsterBase formId 70027（連擊流），所以名稱寫成「武道熊師（連擊流）」。",
      "極巨化：MonsterVariation form 4（極巨化形態，能力倍率全部 100，不需 megaScale）。max 是「超極巨流水連擊」（第 1 招水流連打對應，水屬性、必定擊中要害），鐵頭對應的「極巨鋼鐵」（提高我方全體拍組的防禦２階段）和近身戰對應的「極巨拳鬥」（提高我方全體拍組的攻擊２階段）在 otherMax；引擎把極巨化當成每場一次的單一行動，不模擬極巨化期間每個招式欄位換成極巨招式。",
      "水流連打連續攻擊３次：被動、石盤、專屬幸運技能裡「使出招式攻擊命中時…，若使出有連續效果的招式，則在每次攻擊命中時」的效果，另外加一組限定水流連打的觸發補上多出來的 2 次命中（防禦下降共 −3 階、速度下降共 −3 階、擊中要害率共 +3 階）。「命中時招式計量槽增加４」是 50% 機率，水流連打每次命中各擲一次。",
      "近身戰「降低自己的防禦和特防１階段」依同系列既有寫法編在 onHit（命中後才降低）。",
      "「依對手速度降幅威力提升」「依對手防禦降幅威力↑」依官方效果資料 13013201、13013801，招式每階 +5%、最多 +30%。「依對手防禦降幅拍組招式↑」依官方效果資料 16012201 逐階計算。",
      "效果絕佳時威力提升２、拍組招式效果絕佳時威力↑２、拍組極巨化招式效果絕佳時威力提升３依通用規則等級 × 10%；鐵頭的「妨害機率提升１」沿用既有「等級＋1」約定（×２）。這幾項都是推測。",
      "拍組招式「在對戰中成長之水之衝擊」的「對手的防禦降低得越多，威力就越大」沒有倍率數字，依引擎的 powerByTargetDrops 計算。",
      "未編碼：被動／石盤「命中時ＨＰ回復４」（回復自己的 HP，不影響輸出）、「無傷上場時挺住」（只影響我方生存）；「解除妨害狀態」「妨害狀態無效」「全種類下降無效」用 cureFirst／immune／statImmune 表示。",
      "「水之精髓！」只能使用 2 次，石盤「水之精髓！：招式後招式次數回復２」是 30% 機率回復 1 次，依「有機率的追加效果」設定。",
      "石盤「首次上場時計數加速１」「下雨時招式計量槽加速２」依引擎既有寫法編碼；拍組招式的「首次拍組招式後計數加速１」依既有編碼（首次拍組招式後倒數 −1）。",
      "專屬幸運技能有兩個道具：「小優（修行套裝）的全心全意」（PotentialItem 540000000152）和三選一的塔專用潛能餅乾（540000000369：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
