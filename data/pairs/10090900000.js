/* 阿爾套裝大吾＆巨金怪 — 來源：brybry 遊戲資料表（trainerId 10090900000，初登場 v2.48.0） */
(function (root) {
  const PAIR = {
    "id": "10090900000",
    "releaseDate": "2024-08-30",
    "name": "阿爾套裝大吾＆巨金怪",
    "short": "阿爾套裝大吾",
    "mon": "巨金怪",
    "type": "steel",
    "weak": "ghost",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "support",
    "tags": [
      "鋼",
      "豐緣",
      "冠軍",
      "阿爾套裝",
      "石頭愛好者"
    ],
    "themeSkills": [
      {
        "tag": "鋼",
        "hp": 24,
        "atk": 24,
        "type": "steel"
      },
      {
        "tag": "豐緣",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "冠軍",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "阿爾套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "石頭愛好者",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        106,
        182,
        254,
        540,
        600,
        660,
        840
      ],
      "atk": [
        10,
        56,
        98,
        274,
        310,
        346,
        454
      ],
      "def": [
        20,
        62,
        101,
        255,
        287,
        319,
        415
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
        20,
        62,
        101,
        255,
        287,
        319,
        415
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
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ]
      },
      {
        "id": 6077,
        "name": "子彈拳・瞬天",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時攻擊必定會命中。降低對手的防禦和特防２階段。提高我方全體拍組的防禦和特防２階段。",
        "group": "buddy",
        "type": "steel",
        "cat": "phys",
        "power": 120,
        "acc": 0,
        "gauge": 0,
        "uses": 3,
        "target": "oppAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2,
            "chance": 1
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          }
        ],
        "lockedUntilOwnMove": true
      },
      {
        "id": 10902,
        "name": "誰叫我們是最強的呢",
        "desc": "提高我方全體拍組的攻擊６階段。使用最多３條自己的招式計量槽。使用的量越多，我方全體拍組的擊中要害率就提高得越多。可提高０～３階段。提高我方全體拍組的下次拍組招式威力增強３階段。",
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
            "n": 6
          },
          {
            "op": "gaugeToCrit",
            "max": 3
          },
          {
            "op": "upNext",
            "n": 3,
            "cat": "sync",
            "who": "allies"
          }
        ]
      }
    ],
    "sync": {
      "id": 64500,
      "name": "百鍊成鋼的神招之彗星拳",
      "desc": "變成超級巨金怪直到對戰結束。容易擊中要害。回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
      "group": "sync",
      "type": "steel",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "critStage": 1,
      "onUse": [
        {
          "op": "mega"
        },
        {
          "op": "healMaxHp",
          "who": "allies",
          "percent": 20
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 29010101,
        "name": "鋼鐵神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有鋼標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "鋼",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 29020101,
        "name": "鋼鐵制裁",
        "desc": "首次上場時，會提高我方全體拍組的鋼屬性抵抗１階段。首次上場時，會降低對手全體拍組的鋼屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "steel",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "提高我方的屬性抵抗：不計算我方受到的傷害。"
      },
      {
        "id": 99018201,
        "name": "歷經冒險後的收穫",
        "desc": "首次上場時，會讓我方全體拍組變成挺住狀態。使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。使出招式攻擊成功時，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              }
            ]
          }
        ],
        "notCounted": "挺住狀態：不計算我方受到的傷害。"
      },
      {
        "id": 99018301,
        "name": "漂泊愛石家",
        "desc": "對手的攻擊不會擊中要害。不會受到沙暴所造成的傷害。當自己的能力降低時，不但不會降低反而等量提高該能力。",
        "reverseStatDrop": true,
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。不會受到沙暴的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 11012909,
        "name": "被攻擊時ＨＰ回復９",
        "desc": "受到招式攻擊時，會回復自己的ＨＰ。",
        "triggers": [
          {
            "on": "hitByMove",
            "if": "notMega",
            "do": [
              {
                "op": "healMaxHp",
                "who": "self",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。超級進化後換成「被攻擊時ＨＰ回復Ｇ９」，所以只在超級進化前有效。"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "triggers": [
          {
            "on": "hitByMove",
            "if": "mega",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "只有超級進化後才有（MonsterVariation form 1 的 passive5Id）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009090000,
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
        "cell": 1009090001,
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
        "cell": 1009090002,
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
        "cell": 1009090003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1009090004,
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
        "cell": 1009090005,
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
        "cell": 1009090006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 40,
        "name": "HP+40"
      },
      {
        "cell": 1009090007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 64500,
        "value": 50,
        "name": "百鍊成鋼的神招之彗星拳：威力+50"
      },
      {
        "cell": 1009090008,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "攻擊時攻擊特攻下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1009090009,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1009090010,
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
        "cell": 1009090011,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1009090012,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1009090013,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 442,
        "value": 3,
        "name": "鐵頭：威力+3"
      },
      {
        "cell": 1009090014,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 442,
        "value": 3,
        "name": "鐵頭：威力+3"
      },
      {
        "cell": 1009090015,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 442,
        "value": 3,
        "name": "鐵頭：威力+3"
      },
      {
        "cell": 1009090016,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 20,
        "name": "防禦+20"
      },
      {
        "cell": 1009090017,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "減輕物理傷害２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1009090018,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "異常無效",
        "effect": {
          "immune": [
            "paralysis",
            "poison",
            "toxic",
            "burn",
            "sleep",
            "freeze"
          ]
        },
        "encoded": true,
        "desc": "不會陷入異常狀態。"
      },
      {
        "cell": 1009090019,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1009090020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1009090021,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1009090022,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6077,
        "value": 3,
        "name": "子彈拳・瞬天：威力+3"
      },
      {
        "cell": 1009090023,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "passive",
        "name": "中毒無效",
        "effect": {
          "immune": [
            "poison",
            "toxic"
          ]
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1009090024,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6077,
        "value": 3,
        "name": "子彈拳・瞬天：威力+3"
      },
      {
        "cell": 1009090025,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1009090026,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "moveId": 10902,
        "kind": "passive",
        "name": "誰叫我們是最強的呢：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10902,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10902,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009090027,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6077,
        "value": 3,
        "name": "子彈拳・瞬天：威力+3"
      },
      {
        "cell": 1009090028,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "僅限一次再次挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "除了特定情況之外，首次以挺住的效果使ＨＰ剩下１時，會讓自己再次變成挺住狀態。"
      },
      {
        "cell": 1009090029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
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
        "cell": 1009090030,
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
        "cell": 1009090031,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1009090032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 442,
        "value": 3,
        "name": "鐵頭：威力+3"
      },
      {
        "cell": 1009090033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 442,
        "value": 3,
        "name": "鐵頭：威力+3"
      },
      {
        "cell": 1009090034,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "moveId": 442,
        "kind": "passive",
        "name": "鐵頭：招式後招式計量槽增加３",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009090035,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1009090036,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "被攻擊時招式計量槽增加４",
        "effect": {
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009090037,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1009090038,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "atk",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1009090039,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 3,
        "moveId": 442,
        "kind": "passive",
        "name": "鐵頭：妨害機率提升１",
        "effect": {
          "moveId": 442,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "依官方效果資料 22010201，成功率變成 2 倍。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1009090040,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1009090041,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1009090042,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1009090043,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6077,
        "value": 3,
        "name": "子彈拳・瞬天：威力+3"
      },
      {
        "cell": 1009090044,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6077,
        "value": 3,
        "name": "子彈拳・瞬天：威力+3"
      },
      {
        "cell": 1009090045,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 20,
        "name": "特防+20"
      },
      {
        "cell": 1009090046,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1009090047,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 2,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009090048,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009090049,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 3,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1009090050,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 64500,
        "value": 25,
        "name": "百鍊成鋼的神招之彗星拳：威力+25"
      },
      {
        "cell": 1009090051,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 64500,
        "value": 25,
        "name": "百鍊成鋼的神招之彗星拳：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 17063001,
        "name": "上場時附帶回復Ｇ",
        "desc": "上場時，會讓我方全體拍組變成附帶回復狀態。",
        "notCounted": "附帶回復狀態：模擬器沒有這個狀態。",
        "key": "arcLucky17063001"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "sync",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      }
    ],
    "megaScale": {
      "atk": 110,
      "def": 110,
      "spa": 110,
      "spd": 110,
      "spe": 110
    },
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
