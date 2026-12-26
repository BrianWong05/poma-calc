/* 美極套裝茉莉＆卡璞・鰭鰭 — 來源：brybry 遊戲資料表（trainerId 10034100000，2026-12-14 取得，首次推出 2023-04-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10034100000",
    "releaseDate": "2023-04-30",
    "name": "美極套裝茉莉＆卡璞・鰭鰭",
    "short": "美極套裝茉莉",
    "mon": "卡璞・鰭鰭",
    "type": "fairy",
    "weak": "poison",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "妖精",
      "阿羅拉",
      "給予考驗之人",
      "美極套裝",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "妖精", "hp": 60},
      {"tag": "阿羅拉", "hp": 13},
      {"tag": "給予考驗之人", "hp": 13},
      {"tag": "美極套裝", "hp": 15},
      {"tag": "我行我素", "hp": 15}
    ],
    "stats": {
      "hp": [
        100,
        169,
        235,
        499,
        555,
        611,
        779
      ],
      "atk": [
        6,
        24,
        42,
        108,
        120,
        132,
        168
      ],
      "def": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "spa": [
        7,
        31,
        52,
        140,
        160,
        180,
        240
      ],
      "spd": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "spe": [
        13,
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
        "id": 577,
        "name": "吸取之吻",
        "desc": "給予對手的傷害越多，自己的ＨＰ就回復得越多。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 46,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "notes": "給予對手的傷害越多，自己的 HP 回復得越多：只影響 HP，未模擬。"
      },
      {
        "id": 240,
        "name": "求雨",
        "desc": "會將天氣變成下雨。",
        "group": "move",
        "type": "water",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "rain",
            "ex": false
          }
        ]
      },
      {
        "id": 6016,
        "name": "海神之守住",
        "desc": "【開放條件】天氣、場地或領域其中之一生效時【封印條件】天氣、場地和領域全部解除時讓我方全體拍組變成下次傷害防禦狀態。回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。當領域為妖精領域時，回復約３０％。當天氣為下雨時，會讓我方全體拍組降低的能力回到初始狀態。",
        "group": "buddy",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20,
            "if": {
              "k": "not",
              "of": {
                "k": "zone",
                "type": "fairy"
              }
            }
          },
          {
            "op": "healMaxHp",
            "who": "allies",
            "percent": 30,
            "if": {
              "k": "zone",
              "type": "fairy"
            }
          },
          {
            "op": "clearDrops",
            "who": "allies",
            "if": "rain"
          }
        ],
        "requires": {
          "k": "anyField"
        },
        "requiresLabel": "天氣、場地或領域其中之一要生效",
        "notes": "開放條件「天氣、場地或領域其中之一生效時」用 requires（anyField）表示，封印條件即全部解除時。回復我方全體約 20% HP（妖精領域時約 30%），用 healMaxHp 表示；「下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
      },
      {
        "id": 10341,
        "name": "就像一幅畫呢！",
        "desc": "讓我方場地變成要害防禦狀態。提高我方全體拍組的特攻４階段。讓我方全體拍組變成附帶回復狀態。當天氣為下雨時，還會再提高我方全體拍組的特攻２階段。",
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
            "op": "guardField",
            "kind": "crit"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2,
            "if": "rain"
          }
        ],
        "notes": "「讓我方全體拍組變成附帶回復狀態」只影響我方 HP，不影響輸出，未編碼。"
      }
    ],
    "sync": {
      "id": 51802,
      "name": "畫下大海的顏色之可愛星星飛天撞",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fairy",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "notes": "沒有追加效果。"
    },
    "max": null,
    "passives": [
      {
        "id": 19024305,
        "name": "首次上場時變成妖精領域＆妖精領域時間延長５",
        "desc": "首次上場時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）領域變成妖精領域的瞬間在場上時，會延長妖精領域的持續時間。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "zone",
                "type": "fairy",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "zone",
            "key": "fairy",
            "sec": 50
          }
        ],
        "notes": "PassiveSkillChild：首次上場時變成妖精領域、妖精領域時間延長５（等級 5 → +50 秒）。"
      },
      {
        "id": 13021803,
        "name": "妖精領域時減輕特殊傷害Ｇ３",
        "desc": "當領域為妖精領域時，會減輕我方受到特殊招式攻擊時的傷害。",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 18107309,
        "name": "波尼的海風",
        "desc": "當我方使天氣、場地或領域生效時，會提高我方全體拍組的防禦和特防１階段。",
        "triggers": [
          {
            "on": "teamSetWeather",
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
          },
          {
            "on": "teamSetTerrain",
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
          },
          {
            "on": "teamSetZone",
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
        "notes": "「當我方使天氣、場地或領域生效時」用 teamSetWeather／teamSetTerrain／teamSetZone 三個觸發表示（包含自己首次上場時設的妖精領域）。"
      }
    ],
    "saPassive": {
      "id": 32010401,
      "name": "題名：彼岸降雨",
      "desc": "當天氣為下雨時，對手的攻擊不會擊中我方全體拍組的要害。天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。首次使出「求雨」時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）",
      "triggers": [
        {
          "on": "afterMove",
          "moveId": 240,
          "firstMoveUse": true,
          "do": [
            {
              "op": "zone",
              "type": "fairy",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "weather",
          "key": "rain",
          "sec": 30
        }
      ],
      "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。",
      "notes": "PassiveSkillChild：21010201 下雨時對手的攻擊不會擊中我方要害、19020903 下雨時間延長３（等級 3 → +30 秒）、19050101 首次使出求雨時變成妖精領域（afterMove 加 moveId 240、firstMoveUse）。"
    },
    "grid": [
      {
        "cell": 1003410000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003410001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003410002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003410003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003410004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1003410005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003410006,
        "x": 0, "y": 2, "z": -2,
        "name": "下雨時攻擊招式威力↓１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13020301,
          "notes": "下雨時減輕受到招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1003410007,
        "x": 0, "y": 4, "z": -4,
        "name": "求雨：招式後場地招式計量槽加速９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 240,
        "effect": {
          "id": 19023709,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 240,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1003410008,
        "x": -2, "y": 5, "z": -3,
        "name": "吸取之吻：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 577,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1003410009,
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
        "cell": 1003410010,
        "x": 0, "y": -4, "z": 4,
        "name": "首次拍組招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
        "cell": 1003410011,
        "x": -2, "y": -3, "z": 5,
        "name": "拍組招式後ＨＰ中回復Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 11010701,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      },
      {
        "cell": 1003410012,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003410013,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1003410014,
        "x": 1, "y": 2, "z": -3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003410015,
        "x": 3, "y": 1, "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003410016,
        "x": 2, "y": 2, "z": -4,
        "name": "吸取之吻：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 577,
        "value": 3
      },
      {
        "cell": 1003410017,
        "x": 1, "y": 3, "z": -4,
        "name": "吸取之吻：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 577,
        "value": 3
      },
      {
        "cell": 1003410018,
        "x": 3, "y": 2, "z": -5,
        "name": "吸取之吻：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 577,
        "value": 3
      },
      {
        "cell": 1003410019,
        "x": 2, "y": 3, "z": -5,
        "name": "吸取之吻：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 577,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 577,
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
        "cell": 1003410020,
        "x": 1, "y": 4, "z": -5,
        "name": "上場時擊中要害率提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18096101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1003410021,
        "x": 3, "y": 3, "z": -6,
        "name": "吸取之吻：對手中招後賦予混亂４",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 577,
        "effect": {
          "id": 17040704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 577,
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
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1003410022,
        "x": 2, "y": 4, "z": -6,
        "name": "HP+40",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1003410023,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003410024,
        "x": -3, "y": 0, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003410025,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1003410026,
        "x": -2, "y": -1, "z": 3,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1003410027,
        "x": -3, "y": -1, "z": 4,
        "name": "就像一幅畫呢！：訓練家出招後防禦特防提升９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10341,
        "effect": {
          "id": 18102609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10341,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的防禦和特防１階段。"
      },
      {
        "cell": 1003410028,
        "x": -1, "y": -2, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003410029,
        "x": -2, "y": -2, "z": 4,
        "name": "就像一幅畫呢！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10341,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10341,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10341,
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
        "cell": 1003410030,
        "x": -3, "y": -2, "z": 5,
        "name": "上場時賦予特殊增強Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17049301,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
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
        "desc": "上場時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1003410031,
        "x": -1, "y": -3, "z": 4,
        "name": "首次拍組招式後場地要害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19021601,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "guardField",
                  "kind": "crit"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成要害防禦狀態。"
      },
      {
        "cell": 1003410032,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1003410033,
        "x": 2, "y": -3, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003410034,
        "x": 1, "y": -3, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003410035,
        "x": 3, "y": -4, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003410036,
        "x": 2, "y": -4, "z": 2,
        "name": "吸取之吻：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 577,
        "value": 3
      },
      {
        "cell": 1003410037,
        "x": 1, "y": -4, "z": 3,
        "name": "妖精領域時招式計量槽加速２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011802,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "fairy"
              }
            }
          ],
          "notes": "妖精領域時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25%，官方效果資料 12011802 也是 +50%）。"
        },
        "encoded": true,
        "desc": "當領域為妖精領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1003410038,
        "x": 3, "y": -5, "z": 2,
        "name": "吸取之吻：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 577,
        "value": 3
      },
      {
        "cell": 1003410039,
        "x": 2, "y": -5, "z": 3,
        "name": "特防+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1003410040,
        "x": 1, "y": -5, "z": 4,
        "name": "妖精領域時異常無效Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17012901,
          "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": { "k": "zone", "type": "fairy" }
        },
        "encoded": true,
        "desc": "當領域為妖精領域時，我方全體拍組不會陷入異常狀態。"
      },
      {
        "cell": 1003410041,
        "x": 3, "y": -6, "z": 3,
        "name": "龍屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24011501,
          "notes": "減輕受到龍屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到龍屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1003410042,
        "x": 2, "y": -6, "z": 4,
        "name": "拍組招式後變成妖精領域",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19025001,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "zone",
                  "type": "fairy",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）"
      },
      {
        "cell": 1003410043,
        "x": -2, "y": 2, "z": 0,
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
        "cell": 1003410044,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003410045,
        "x": -3, "y": 3, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003410046,
        "x": -2, "y": 3, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1003410047,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003410048,
        "x": -3, "y": 4, "z": -1,
        "name": "下雨時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010102,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "rain"
            }
          ],
          "notes": "下雨時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25%，官方效果資料 12010102 也是 +50%）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1003410049,
        "x": -2, "y": 4, "z": -2,
        "name": "求雨：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 240,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 240,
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
        "cell": 1003410050,
        "x": -1, "y": 4, "z": -3,
        "name": "求雨：招式後特防提升Ｇ１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 240,
        "effect": {
          "id": 18048701,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 240,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特防１階段。"
      },
      {
        "cell": 1003410051,
        "x": -3, "y": 5, "z": -2,
        "name": "下雨時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17041501,
          "notes": "下雨時寶可夢每次行動後回復自己的 HP：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1003410052,
        "x": 0, "y": 3, "z": -3,
        "name": "畫下大海的顏色之可愛星星飛天撞：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 51802,
        "value": 25
      },
      {
        "cell": 1003410053,
        "x": 0, "y": -3, "z": 3,
        "name": "畫下大海的顏色之可愛星星飛天撞：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 51802,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "ex11011109",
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
        "notes": "專屬幸運技能（PotentialItem 540000000416，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "ex17087201",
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
        "notes": "專屬幸運技能（PotentialItem 540000000416，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "ex17087303",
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
        "notes": "專屬幸運技能（PotentialItem 540000000416，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-04-30 核對 PoMaTools 的 _startDate（2023-04-30T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 sprint、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "海神之守住（buddy）的開放條件用 requires（anyField：天氣、場地或領域其中之一生效）表示；回復 HP 編成 healMaxHp；下次傷害防禦狀態未編碼。",
      "就像一幅畫呢！（訓練家招式）：特攻＋４為我方全體；下雨時再＋２（條件 rain）。附帶回復狀態只影響我方 HP，未編碼。",
      "「當我方使天氣、場地或領域生效時」類被動用 teamSetWeather／teamSetTerrain／teamSetZone 三個觸發表示。",
      "有機率的效果（吸取之吻的混亂 50%、招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "未編碼（只影響我方受到的傷害／HP，不影響輸出）：被動「妖精領域時減輕特殊傷害Ｇ３」、石盤「下雨時攻擊招式威力↓１」「龍屬性防守」「ＨＰ回復招式回復量增加１」「下雨時ＨＰ回復１」。「灼傷無效」「特防下降無效」「解除妨害狀態」用引擎的 immune／statImmune／cureFirst 表示。",
      "超覺醒被動「題名：彼岸降雨」：下雨時間延長３（30 秒）、首次使出求雨時將領域變成妖精領域已編碼；下雨時對手的攻擊不會擊中我方要害只影響我方，未編碼。",
      "專屬幸運技能（PotentialItem 540000000416，PotentialLot 707005）三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
