/* 成也・大木＆椰蛋樹（阿羅拉的樣子） — 來源：brybry 遊戲資料表（trainerId 10138000000，2026-12-14 取得，首次推出 2025-06-17）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10138000000",
    "releaseDate": "2025-06-17",
    "name": "成也・大木＆椰蛋樹（阿羅拉的樣子）",
    "short": "成也・大木",
    "mon": "椰蛋樹（阿羅拉的樣子）",
    "type": "dragon",
    "weak": "poison",
    "role": "support",
    "exRole": "field",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "龍",
      "阿羅拉",
      "太陽眼鏡",
      "研究者",
      "愛好自然之人"
    ],
    "themeSkills": [
      {
        "tag": "龍",
        "hp": 60
      },
      {
        "tag": "阿羅拉",
        "hp": 13
      },
      {
        "tag": "太陽眼鏡",
        "hp": 15
      },
      {
        "tag": "研究者",
        "hp": 15
      },
      {
        "tag": "愛好自然之人",
        "hp": 15
      }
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
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "spa": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spd": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "spe": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ]
    },
    "moves": [
      {
        "id": 331,
        "name": "種子機關槍",
        "desc": "連續攻擊對手２～５次。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 15,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hitRange": [2, 5],
        "notes": "連續攻擊對手２～５次（隨機），以 hitRange 表示，傷害用平均 3.5 次（PasioNavi 在 2～5 次之間平均抽）。"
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
        "notes": "文柚果是寶可夢的道具類招式（Move.user 為寶可夢、u3=2），綁在它身上的被動與石盤效果用 afterTrainer 觸發。回復量用 healMaxHp 表示。"
      },
      {
        "id": 6130,
        "name": "高高長長龍錘",
        "desc": "【開放條件】自己的下次物理招式威力增強為２階段以上時【封印條件】自己的下次物理招式威力增強為１階段以下時讓對手陷入混亂狀態。讓對手陷入麻痺狀態。",
        "group": "buddy",
        "type": "dragon",
        "cat": "phys",
        "power": 200,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "requires": {
          "k": "physBoost",
          "n": 2
        },
        "requiresLabel": "自己的下次物理招式威力增強為２階段以上時",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "confusion"
          },
          {
            "op": "status",
            "who": "target",
            "kind": "paralysis"
          }
        ]
      },
      {
        "id": 11380,
        "name": "很有意思呢！",
        "desc": "提高我方全體拍組的攻擊和特攻２階段。提高我方全體拍組的擊中要害率３階段。",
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
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 119600,
      "name": "乘上巨浪的研究家之龍之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dragon",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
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
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「極巨草原」（7025）、moveDynamax3Id 是「極巨龍騎」（7033），第 2、4 招沒有極巨化招式。max 取和拍組同屬性的極巨龍騎，極巨草原（威力同為 400，將場地變成青草場地）在 otherMax。"
    },
    "otherMax": [
      {
        "id": 7025,
        "name": "極巨草原",
        "desc": "將場地變成青草場地。",
        "group": "max",
        "type": "grass",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "terrain",
            "type": "grass",
            "ex": false
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 99027101,
        "name": "強烈日照造成的變化",
        "desc": "當天氣為日照強烈且使出「文柚果」時，會幫自己有樹果效果的招式的使用次數回復１次。當天氣不為日照強烈且使出「文柚果」時，有５０％的機率會幫自己有樹果效果的招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 18500,
            "if": "sunny",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 18500,
                "n": 1
              }
            ]
          },
          {
            "on": "afterTrainer",
            "moveId": 18500,
            "if": {
              "k": "not",
              "of": "sunny"
            },
            "do": [
              {
                "op": "restoreUse",
                "moveId": 18500,
                "n": 1,
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "天氣不為日照強烈時的 50% 機率依「有機率的追加效果」設定（預設當作沒發生）。文柚果是這組唯一有樹果效果的招式。"
      },
      {
        "id": 99027201,
        "name": "豐沛恩惠的活用方法",
        "desc": "當使出「文柚果」時，將會發揮下列所有效果。讓對手的目標暫時集中於自己。讓自己變成下次吸引全體招式狀態。提高自己的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 18500,
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              }
            ]
          }
        ],
        "notes": "使出文柚果時：提高自己的下次物理招式威力增強２階段（已編碼）。「讓對手的目標暫時集中於自己」「讓自己變成下次吸引全體招式狀態」影響對手的選目標，引擎沒有，未模擬。"
      },
      {
        "id": 19056401,
        "name": "拍組極巨化招式後變成龍之領域",
        "desc": "使出拍組極巨化招式後，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "zone",
                "type": "dragon"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800102304,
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
        "cell": 1800102305,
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
        "cell": 1800102306,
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
        "cell": 1800102307,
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
        "cell": 1800102308,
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
        "cell": 1800102309,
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
        "cell": 1800102310,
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
        "cell": 1800102311,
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
        "cell": 1800102312,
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
        "cell": 1800102313,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "種子機關槍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1800102314,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "種子機關槍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1800102315,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "青草場地時異常無效",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17011901,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": { "k": "terrain", "type": "grass" }
        },
        "encoded": true,
        "desc": "當場地為青草場地時，不會陷入異常狀態。"
      },
      {
        "cell": 1800102316,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "種子機關槍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1800102317,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "種子機關槍：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 331,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 331,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 2 → 40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800102318,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "種子機關槍：寶可夢出招後攻擊↑Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 331,
        "effect": {
          "id": 18043009,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 331,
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
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1800102319,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "極巨草原：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 7025,
        "value": 100
      },
      {
        "cell": 1800102320,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "命中時防禦下降2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18044202,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 331,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 331,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。種子機關槍是連續攻擊，遊戲裡每次命中都有 30%，所以對種子機關槍再重複 2 筆，固定以 3 次命中計。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有３０％的機率會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會降低對手的防禦１階段。"
      },
      {
        "cell": 1800102321,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102322,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "高高長長龍錘：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6130,
        "value": 2
      },
      {
        "cell": 1800102323,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102324,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "高高長長龍錘：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6130,
        "value": 2
      },
      {
        "cell": 1800102325,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1800102326,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "高高長長龍錘：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6130,
        "value": 2
      },
      {
        "cell": 1800102327,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "文柚果：招式後速度提升Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 18500,
        "effect": {
          "id": 18044101,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 18500,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1800102328,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "首次拍組招式後變成晴天",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19021101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "sunny",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將天氣變成日照強烈的狀態。"
      },
      {
        "cell": 1800102329,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "被攻擊時樹果次數回復2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13062802,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 18500,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有３０％的機率會幫自己有樹果效果的招式的使用次數回復１次。"
      },
      {
        "cell": 1800102330,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102331,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1800102332,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102333,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800102334,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "高高長長龍錘：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6130,
        "value": 2
      },
      {
        "cell": 1800102335,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "龍之領域時招式計量槽加速2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010902,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "dragon"
              }
            }
          ],
          "notes": "龍之領域時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1800102336,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "高高長長龍錘：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6130,
        "value": 2
      },
      {
        "cell": 1800102337,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "龍之領域時拍組招式威力提升5",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16014105,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "zone",
                "type": "dragon"
              }
            }
          ],
          "notes": "等級 5 → +50%（段位×10%，遊戲資料表沒有給明確倍率）。"
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，會提高拍組招式的威力。"
      },
      {
        "cell": 1800102338,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "龍之領域時威力↑Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13083702,
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "zone",
                "type": "dragon"
              }
            }
          ],
          "notes": "等級 2 → +20%（段位×10%，遊戲資料表沒有給明確倍率）；套用到我方全體的寶可夢招式（含同步招式），不含拍組招式與拍組極巨化招式。"
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1800102339,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "極巨龍騎：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 7033,
        "value": 100
      },
      {
        "cell": 1800102340,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "龍之領域時間延長3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19025803,
          "extends": [
            {
              "field": "zone",
              "key": "dragon",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成龍之領域的瞬間在場上時，會延長龍之領域的持續時間。"
      },
      {
        "cell": 1800102341,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102342,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102343,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "種子機關槍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1800102344,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "種子機關槍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1800102345,
        "x": -1,
        "y": 3,
        "z": -2,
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
        "cell": 1800102346,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800102347,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "很有意思呢！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11380,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11380,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11380,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800102348,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "拍組極巨化招式後防禦特防↑3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18123103,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 3
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會提高自己的防禦和特防３階段。"
      },
      {
        "cell": 1800102349,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "拍組極巨化招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17044501,
          "notes": "使出拍組極巨化招式後讓自己變成下次傷害防禦狀態：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組極巨化招式後，會讓自己變成下次傷害防禦狀態。（在下次傷害防禦狀態時，會讓受到的攻擊的傷害變成０，　讓拍組招式等部分攻擊的傷害減半。發揮效果後，便會解除此狀態。）"
      },
      {
        "cell": 1800102350,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "乘上巨浪的研究家之 龍之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 119600,
        "value": 25
      },
      {
        "cell": 1800102351,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "乘上巨浪的研究家之 龍之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 119600,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12020103",
        "id": 12020103,
        "name": "招式後招式計量槽增加3",
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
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
        "notes": "拍組專用潛能餅乾（itemId 540000000126，PotentialLot 60142）。40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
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
        "notes": "塔專用潛能餅乾（itemId 540000000562，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000562，PotentialLot 707005 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000562，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 輔助型、EX體系 場地型（PoMaTools meta.role 2、exRole 5）。首次推出日期 2025-06-17 取自 PoMaTools 的 _startDate（1750140000000，UTC）。EX 立繪只有圖片，不影響計算。",
      "形態：Monster 表形態 70001（阿羅拉的樣子）；short「大木」沒有同訓練家的既有慣例可循，取官方名稱「成也・大木」的姓。",
      "極巨化：Monster 的極巨化形態（MonsterVariation form 4）第 1 招位置是「極巨草原」（草、物理，7025，將場地變成青草場地）、第 3 招是「極巨龍騎」（龍、物理，7033，降低對手全體拍組的攻擊２階段）。引擎把極巨化當成每場一次的單一行動，兩招都可以選：max 是和拍組同屬性的極巨龍騎，極巨草原（威力同為 400）在 otherMax，石盤「極巨草原：威力+100」套用在它上面。",
      "被動「拍組極巨化招式後變成龍之領域」編為 afterMax 設定龍之領域（龍屬性威力 ×1.5，持續時間由引擎設定決定）；石盤的龍之領域類被動（時間延長、計量槽加速、拍組招式威力提升、我方全體招式威力提升）已編碼，威力數值依段位 ×10% 估算，遊戲資料沒有直接寫百分比。",
      "種子機關槍是連續攻擊２～５次，以 hits: 3 計算；石盤「命中時防禦下降2」依 FORMAT 對該招式再重複 2 筆，每筆 30%。",
      "石盤「拍組極巨化招式後下次傷害防禦」等只影響我方受到的傷害的格子未編碼，石盤保留原始說明；「解除妨害狀態」用引擎的 cureFirst 表示。",
      "石盤有機率的效果（種子機關槍：招式後招式計量槽增加３ 40%、很有意思呢！：招式後招式次數回復２ 30%、命中時防禦下降２ 30%）依設定「有機率的追加效果」當作沒發生或發生。",
      "專屬幸運技能：拍組專用潛能餅乾（PotentialLot 60142）為「招式後招式計量槽增加3」，塔專用潛能餅乾（PotentialLot 707005）三選一為被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。",
      "沒有超級進化、太晶化或拍組招式後形態轉換。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
