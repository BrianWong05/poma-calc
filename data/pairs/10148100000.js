/* 美極套裝松葉＆鳳王 — 來源：brybry 遊戲資料表（trainerId 10148100000，2026-12-14 取得，首次推出 2022-04-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10148100000",
    "releaseDate": "2022-04-28",
    "name": "美極套裝松葉＆鳳王",
    "short": "美極套裝松葉",
    "mon": "鳳王",
    "type": "fire",
    "weak": "electric",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "field",
    "tags": [
      "火",
      "城都",
      "道館館主",
      "美極套裝",
      "不可思議的力量"
    ],
    "themeSkills": [
      {"tag": "火", "hp": 60},
      {"tag": "城都", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "美極套裝", "hp": 15},
      {"tag": "不可思議的力量", "hp": 15}
    ],
    "stats": {
      "hp": [
        110,
        189,
        264,
        561,
        625,
        689,
        881
      ],
      "atk": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        25,
        65,
        104,
        258,
        290,
        322,
        418
      ],
      "spa": [
        8,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "spd": [
        25,
        65,
        104,
        258,
        290,
        322,
        418
      ],
      "spe": [
        13,
        42,
        69,
        179,
        203,
        227,
        299
      ]
    },
    "moves": [
      {
        "id": 488,
        "name": "蓄能焰襲",
        "desc": "提高自己的速度１階段。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 1
          }
        ]
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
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
        "id": 241,
        "name": "大晴天",
        "desc": "會將天氣變成日照強烈的狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ]
      },
      {
        "id": 11481,
        "name": "我深信不疑！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方全體拍組的防禦、特防和速度１階段。當天氣為日照強烈時，還會再提高我方全體拍組的擊中要害率１階段。",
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
            "op": "gaugeAccelField"
          },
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
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 1,
            "if": "sunny"
          }
        ],
        "notes": "Move 表的 gaugeDrain 是 0。「當天氣為日照強烈時，還會再提高擊中要害率」以 if: sunny 編碼。"
      }
    ],
    "sync": {
      "id": 88100,
      "name": "新的未來降臨之神聖之火",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fire",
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
        "id": 18099101,
        "name": "寶可夢首次使出變化招式時５種能力↑Ｇ１",
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的攻擊、防禦、特攻、特防和速度１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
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
                "stat": "def",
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
                "stat": "spd",
                "n": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「寶可夢首次使出變化招式時」：這對唯一的寶可夢變化招式是大晴天（傷藥算道具、我深信不疑！是訓練家招式），以 afterMove + cat status + firstForTrigger 編碼。"
      },
      {
        "id": 11011709,
        "name": "晴天時使出招式時ＨＰ回復Ｇ９",
        "desc": "當天氣為日照強烈且使出招式時，會回復我方全體拍組的ＨＰ。",
        "notes": "日照強烈且使出招式時回復我方全體拍組的 HP：遊戲資料沒有回復量數字，只影響我方 HP，未編碼。"
      },
      {
        "id": 17046901,
        "name": "首次拍組招式後下次傷害防禦",
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。",
        "notes": "首次使出拍組招式時變成下次傷害防禦狀態：只影響我方受到的傷害，引擎不模擬，未編碼。"
      }
    ],
    "saPassive": {
      "id": 32012801,
      "name": "閃耀金黃光芒的未來",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。在寶可夢使出變化招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
          "on": "afterMove",
          "cat": "status",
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
      "extends": [
        {
          "field": "weather",
          "key": "sunny",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、19020803 晴天時間延長３（階級 × 10 秒＝30 秒）、17047509 寶可夢使出變化招式時賦予物理／特殊增強(１)Ｇ９（afterMove + cat status，我方全體；傷藥是道具、我深信不疑！是訓練家招式，都不算寶可夢的變化招式，只有大晴天會觸發）。"
    },
    "grid": [
      {
        "cell": 1014810000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014810001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014810002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014810003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014810004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014810005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014810006,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014810007,
        "x": 2, "y": 1, "z": -3,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1014810008,
        "x": 1, "y": 2, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014810009,
        "x": 3, "y": 1, "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014810010,
        "x": 2, "y": 2, "z": -4,
        "name": "蓄能焰襲：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 488,
        "value": 4
      },
      {
        "cell": 1014810011,
        "x": 1, "y": 3, "z": -4,
        "name": "蓄能焰襲：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 488,
        "value": 4
      },
      {
        "cell": 1014810012,
        "x": 3, "y": 2, "z": -5,
        "name": "蓄能焰襲：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 488,
        "value": 4
      },
      {
        "cell": 1014810013,
        "x": 2, "y": 3, "z": -5,
        "name": "蓄能焰襲：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 488,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 488,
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
        "cell": 1014810014,
        "x": 1, "y": 4, "z": -5,
        "name": "首次拍組招式後5種能力提升Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18100101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
                  "stat": "def",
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
                  "stat": "spd",
                  "n": 1
                },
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
        "desc": "首次使出拍組招式時，會提高我方全體拍組的攻擊、防禦、特攻、特防和速度１階段。"
      },
      {
        "cell": 1014810015,
        "x": 3, "y": 3, "z": -6,
        "name": "蓄能焰襲：攻擊時速度提升Ｇ9",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 488,
        "effect": {
          "id": 18093809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 488,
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
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1014810016,
        "x": 2, "y": 4, "z": -6,
        "name": "首次拍組招式後計數加速1",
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
        "cell": 1014810017,
        "x": -2, "y": 0, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014810018,
        "x": -3, "y": 0, "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014810019,
        "x": -1, "y": -1, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014810020,
        "x": -2, "y": -1, "z": 3,
        "name": "蓄能焰襲：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 488,
        "value": 4
      },
      {
        "cell": 1014810021,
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
        "cell": 1014810022,
        "x": -1, "y": -2, "z": 3,
        "name": "蓄能焰襲：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 488,
        "value": 4
      },
      {
        "cell": 1014810023,
        "x": -2, "y": -2, "z": 4,
        "name": "大晴天：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 241,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 241,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 241,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014810024,
        "x": -3, "y": -2, "z": 5,
        "name": "大晴天：寶可夢首次使出變化招式時防禦提升Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 241,
        "effect": {
          "id": 18099702,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 241,
              "firstForTrigger": true,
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
          "notes": "「寶可夢首次使出變化招式時」：大晴天是這對唯一的寶可夢變化招式（傷藥算道具、我深信不疑！是訓練家招式），以 afterMove + cat status + firstForTrigger 並限定該招式編碼。"
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的防禦２階段。"
      },
      {
        "cell": 1014810025,
        "x": -1, "y": -3, "z": 4,
        "name": "大晴天：寶可夢首次使出變化招式時特防提升Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 241,
        "effect": {
          "id": 18099802,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 241,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "同「大晴天：寶可夢首次使出變化招式時防禦提升Ｇ２」的編碼方式。"
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的特防２階段。"
      },
      {
        "cell": 1014810026,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014810027,
        "x": 2, "y": -3, "z": 1,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1014810028,
        "x": 1, "y": -3, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014810029,
        "x": 3, "y": -4, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014810030,
        "x": 2, "y": -4, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014810031,
        "x": 1, "y": -4, "z": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1014810032,
        "x": 3, "y": -5, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014810033,
        "x": 2, "y": -5, "z": 3,
        "name": "傷藥：我方中招後解除異常狀態9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 17030909,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "cure",
                  "who": "allyTarget",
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
          "notes": "傷藥成功時解除受到回復的我方拍組的異常狀態（麻痺、中毒、劇毒、灼傷、睡眠、冰凍）；道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會解除受到該招式效果影響的我方拍組的異常狀態。"
      },
      {
        "cell": 1014810034,
        "x": 1, "y": -5, "z": 4,
        "name": "傷藥：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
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
        "cell": 1014810035,
        "x": 3, "y": -6, "z": 3,
        "name": "傷藥：我方中招後解除妨害狀態9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 17031209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "cure",
                  "who": "allyTarget",
                  "kinds": [
                    "flinch",
                    "confusion",
                    "trap"
                  ]
                }
              ]
            }
          ],
          "notes": "傷藥成功時解除受到回復的我方拍組的畏縮、混亂和束縛狀態；道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會解除受到該招式效果影響的我方拍組的畏縮、混亂和束縛狀態。"
      },
      {
        "cell": 1014810036,
        "x": 2, "y": -6, "z": 4,
        "name": "傷藥：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1014810037,
        "x": -2, "y": 2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014810038,
        "x": -1, "y": 2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014810039,
        "x": -3, "y": 3, "z": 0,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014810040,
        "x": -2, "y": 3, "z": -1,
        "name": "我深信不疑！：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 11481,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11481,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11481,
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
        "cell": 1014810041,
        "x": -1, "y": 3, "z": -2,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1014810042,
        "x": -3, "y": 4, "z": -1,
        "name": "晴天時全種類下降無效",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18021101,
          "statImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
          "immuneIf": "sunny"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，所有的能力都不會降低。"
      },
      {
        "cell": 1014810043,
        "x": -2, "y": 4, "z": -2,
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
        "cell": 1014810044,
        "x": -1, "y": 4, "z": -3,
        "name": "晴天時使出招式時ＨＰ回復9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11011809,
          "notes": "日照強烈且使出招式時回復自己的 HP：遊戲資料沒有回復量數字，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈且使出招式時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1014810045,
        "x": -3, "y": 5, "z": -2,
        "name": "擊中要害無效",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：只影響我方受到的傷害，引擎不計，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1014810046,
        "x": 0, "y": 3, "z": -3,
        "name": "新的未來降臨之神聖之火：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 88100,
        "value": 25
      },
      {
        "cell": 1014810047,
        "x": 0, "y": -3, "z": 3,
        "name": "新的未來降臨之神聖之火：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 88100,
        "value": 25
      },
      {
        "cell": 1014810048,
        "x": 0, "y": 2, "z": -2,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1014810049,
        "x": 0, "y": 4, "z": -4,
        "name": "我深信不疑！：招式後要害率提升Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 11481,
        "effect": {
          "id": 18043901,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11481,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1014810050,
        "x": -2, "y": 5, "z": -3,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿時上場會變成挺住狀態：引擎沒有追蹤挺住狀態，未編碼。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1014810051,
        "x": 0, "y": -2, "z": 2,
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
        "cell": 1014810052,
        "x": 0, "y": -4, "z": 4,
        "name": "大晴天：招式後附帶回復Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 241,
        "effect": {
          "id": 17043001,
          "notes": "招式成功時讓我方全體變成附帶回復狀態：只影響我方 HP（回復量沒有數字），未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1014810053,
        "x": -2, "y": -3, "z": 5,
        "name": "首次上場時變成晴天",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 19020601,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，會將天氣變成日照強烈的狀態。"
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
        "notes": "專屬幸運餅乾（itemId 540000000357，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "專屬幸運餅乾（itemId 540000000357，PotentialLot 707005 三選一之一）。"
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
        "notes": "專屬幸運餅乾（itemId 540000000357，PotentialLot 707005 三選一之一）。"
      },
      {
        "key": "ex99046201",
        "id": 99046201,
        "name": "直到看見嶄新的未來",
        "desc": "自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）對手的攻擊不會擊中要害。首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "power": [
          {
            "scope": "move",
            "perSyncBuff": 0.1,
            "cap": 0.5
          }
        ],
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
        "notes": "專屬幸運技能（itemId 543000000013，PotentialLot 805010，必得）。PassiveSkillChild：13086001 依氣魄升幅威力↑（最多 +50%，每個氣魄 +10%，依官方效果資料）、21010101 擊中要害無效（只影響我方受到的傷害，未編碼）、17087201 首次上場時物理／特殊增強Ｇ１。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2022-04-28 核對 PoMaTools 的 _startDate（2022-04-28T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 field（2024-05-05 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。",
      "鳳王是閃光（色違）造型的鳳王（MonsterBase 21025000，isShiny），名稱照 monster_name 表是「鳳王」；形態沒有影響計算。沒有極巨化、超級進化或太晶化資料（PoMaTools features 的 dynamax、megaEvolution、tera 都是 false），max 為 null。",
      "超覺醒被動「閃耀金黃光芒的未來」（TrainerSpecialAwaking 32012801，超覺醒 5 解鎖）：首次上場時拍組倒數 −1、日照強烈延長 30 秒、寶可夢使出變化招式（只有大晴天）時我方全體下次物理／特殊招式威力增強各 +1。",
      "傷藥「回復約最大ＨＰ的４０％」：編成 healMaxHp。我深信不疑！：計量槽加速、我方全體防禦／特防／速度 +1，日照強烈時再追加擊中要害率 +1（以 if: sunny 編碼）。",
      "被動「寶可夢首次使出變化招式時５種能力↑Ｇ１」：大晴天是唯一的寶可夢變化招式，以 afterMove（cat status）+ firstForTrigger 編碼；石盤「大晴天：寶可夢首次使出變化招式時防禦／特防提升Ｇ２」同理並限定大晴天。",
      "石盤「蓄能焰襲：招式後招式計量槽增加３」「招式後招式次數回復３」40% 依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式和道具招式的石盤依規則用 afterTrainer 加 moveId。",
      "未編碼（只影響我方 HP／受到的傷害／異常狀態，或沒有數字）：被動「晴天時使出招式時ＨＰ回復Ｇ９」「首次拍組招式後下次傷害防禦」；石盤「傷藥：ＨＰ回復招式回復量增加１」「晴天時使出招式時ＨＰ回復９」「擊中要害無效」「無傷上場時挺住」「大晴天：招式後附帶回復Ｇ」。",
      "「傷藥：我方中招後解除異常狀態９／妨害狀態９」以 cure（who: allyTarget）在傷藥使出後編碼。",
      "專屬幸運技能：「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」（itemId 540000000357，PotentialLot 707005 三選一）；「直到看見嶄新的未來」（itemId 543000000013，PotentialLot 805010）依氣魄升幅 +10%／個（最多 +50%，官方效果資料 13086001），並於首次上場時我方全體下次物理／特殊招式威力增強各 +1。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
